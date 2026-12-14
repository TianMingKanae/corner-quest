// Episodic policy search. New maps each generation; swap seats on each seed.
const {Worker,isMainThread,parentPort}=require("node:worker_threads");
const E=require("../docs/engine.js"),A=require("../docs/arena.js");
const P=require("../docs/policy.js"),L=require("../docs/league-model.js");
const {random}=require("./ppo.cjs"),fs=require("node:fs"),path=require("node:path");
const prior={...L,expedition:null};
const initial=[.36,2,14,-3,-1.8,2.6,5,2,1,4,1.4,1,-.4,-2,1,2,
  .4,.4,1,1,1,-1.5,-.9,6,1,0,1,-1,1,2,-.25,-1,1,5,1,0,1,-3,-1,2];
const noise=[.18,1.3,4,2,1,1.2,2,1,.5,1.2,.8,1,.8,.9,1,1,
  1,.8,.8,1,1,.7,.7,4,1,1,1,1,1,2,.45,1,1,2,.6,1,.8,2,1,1];
function trial({agent,rival=null,seed,count,team=false,n,shape}){
  let wins=0,draws=0,steps=0;
  const seats=team?2:count;
  for(let j=0;j<n;j++)for(let seat=0;seat<seats;seat++){
    const sides=shape||(j%3===1?9:4+(j+seed)%5);
    const rng=random(seed+j),s=E.createGame(null,null,"local",rng,count,sides);
    E.randomizeMatch(s,rng);
    for(const q of s.players){q.strategy="expert";if(team)q.team=q.id%2;}
    const streams=s.players.map(q=>random((seed+j)^Math.imul(q.id+1,0x69c5fb)));
    const weights=sides===9?L.cubeExpert:L.weights.expert;
    while(!s.over){
      const p=E.current(s),mine=(team?p.team:p.id)===seat;
      const w=mine?agent:rival,r=streams[p.id];
      const a=!w?A.play(E,P,null,prior,s,r):Array.isArray(w)?A.expedition(E,P,s,weights,w,r):A.play(E,P,null,{...L,expedition:w},s,r);
      if(!E.action(s,a,rng).ok||s.steps>4000)throw Error(JSON.stringify(a));
    }
    steps+=s.steps;
    if(s.winner===null)draws++;
    else if((team?s.players[s.winner].team:s.winner)===seat)wins++;
  }
  return {count,team,shape,games:n*seats,wins,draws,steps,score:(wins+draws/seats)/(n*seats)};
}
if(!isMainThread)parentPort.on("message",q=>parentPort.postMessage(trial(q)));
else main().catch(e=>{console.error(e);process.exit(1)});
async function main(){
  const pool=Array.from({length:8},()=>new Worker(__filename));
  async function batch(tasks){
    const results=[];let i=0;
    await Promise.all(pool.map(async w=>{while(i<tasks.length){
      const j=i++;
      results[j]=await new Promise(resolve=>{w.once("message",resolve);w.postMessage(tasks[j])});
    }}));return results;
  }
  const output=(k,v)=>fs.writeFileSync(path.join(__dirname,k+".json"),JSON.stringify(v,null,2)+"\n");
  const rng=random(72341);
  let mean=initial,history=[mean],scores=[];
  if(!process.argv[2]){
    for(let g=0;g<10;g++){
      const set=[mean,...Array.from({length:15},()=>mean.map((x,i)=>x+noise[i]*.9**g*2*(rng()+rng()+rng()-1.5)))];
      const tasks=set.flatMap(agent=>[
        {agent,count:2,n:24,seed:5120000+g*100},
        {agent,count:2,n:28,seed:5130000+g*100,rival:mean},
        {agent,count:4,n:5,seed:5140000+g*100},
        {agent,count:4,team:true,n:10,seed:5150000+g*100,rival:g%2?mean:null}
      ]);
      const v=await batch(tasks);
      const ranks=set.map((_,i)=>({i,score:v[4*i].score+v[4*i+1].score+.85*v[4*i+2].score+.7*v[4*i+3].score})).sort((a,b)=>b.score-a.score);
      scores.push(ranks);
      mean=mean.map((x,i)=>+(.2*x+.2*ranks.slice(0,4).reduce((a,b)=>a+set[b.i][i],0)).toFixed(5));
      history.push(mean);
      output("expedition-train",{history,scores,games:tasks.reduce((a,t)=>a+t.n*(t.team?2:t.count),0)*(g+1)});
      console.log(new Date().toISOString(),g,v.slice(0,4).map(r=>r.score.toFixed(3)),ranks[0]);
    }
  }
  const mode=process.argv[2];
  if(mode==="survival"){
    // Individual four-player flat boards. Only the challenger uses the new
    // positioning policy. Rotate through all four seats on each map.
    const generations=[];
    const scale=[2,2,2,1,1.5,3,1.2,1,1,1,3,2,1.5,1];
    let v=[3,3,1,1,0,-3,-1,1,1,1,3,1,1,1];
    for(let g=0;g<5;g++){
      const set=[v,...Array.from({length:11},()=>v.map((x,i)=>+(x+.89**g*scale[i]*2*(rng()+rng()+rng()-1.5)).toFixed(5)))];
      const tasks=set.flatMap(small=>Array.from({length:5},(_,k)=>({count:4,n:2,shape:k+4,seed:6710000+1000*g+k*5,agent:{...L.expedition,small}})));
      const scores=await batch(tasks);
      const rank=set.map((values,i)=>({values,points:scores.slice(i*5,i*5+5).reduce((z,q)=>z+q.wins+.25*q.draws,0)})).sort((a,b)=>b.points-a.points);
      v=v.map((x,i)=>+((x+rank.slice(0,3).reduce((a,b)=>a+b.values[i],0))/4).toFixed(5));
      generations.push({v,rank});
      output("expedition-survival",generations);
      console.log(g,rank[0].points,rank.at(-1).points,v);
    }
  }else if(mode==="rollout"){
    // Score candidate reply policies by wins against the frozen incumbent.
    const keys=[0,1,2,3,7,10,21,22,12,13,15,24,35,44,46];
    const scale=[1,3,1,.8,1,1,1,2,1,1,1,1,1,1,1];
    const generations=[];
    let v=[1,40,0,-1,.5,1.4,-1,-5,0,0,0,0,0,0,0];
    for(let g=0;g<5;g++){
      const set=[v,...Array.from({length:11},()=>v.map((x,i)=>+(x+.86**g*scale[i]*2*(rng()+rng()+rng()-1.5)).toFixed(5)))];
      const jobs=set.flatMap(values=>Array.from({length:6},(_,j)=>({agent:{reply:{keys,values}},seed:6450000+1000*g+10*j,count:2,n:4})));
      const scores=await batch(jobs);
      const rank=set.map((values,i)=>({values,points:scores.slice(i*6,i*6+6).reduce((z,q)=>z+q.wins+.5*q.draws,0)})).sort((a,b)=>b.points-a.points);
      v=v.map((x,i)=>+((x+rank.slice(0,3).reduce((a,b)=>a+b.values[i],0))/4).toFixed(5));
      generations.push({v,rank});
      output("expedition-rollout",{keys,generations});
      console.log(g,rank[0].points,rank.at(-1).points,v);
    }
  }else if(mode==="select-small"||mode==="check-small"){
    const check=mode==="check-small";
    const trained=require("./expedition-survival.json");
    const configs=check?[L.expedition]:[trained[1].v,trained[4].v,[0,0,0,0,0],[4,4,1,1,0]].map(small=>({...L.expedition,small}));
    const chunks=check?20:6;
    const jobs=configs.flatMap(agent=>[4,5,6,7,8].flatMap(shape=>Array.from({length:chunks},(_,j)=>({
      agent,shape,count:4,n:2,seed:(check?9900000:8700000)+shape*100+2*j}))));
    const games=await batch(jobs);
    const rows=configs.map((_,i)=>{
      const per=chunks*5,part=games.slice(i*per,(i+1)*per);
      const sum=k=>part.reduce((s,r)=>s+r[k],0);
      return {i,count:4,team:false,cube:false,games:sum("games"),wins:sum("wins"),draws:sum("draws")};
    });
    output("expedition-"+mode,rows);
    console.log(rows);
  }else if(mode){
    const test=mode==="test";
    if(!["test","qualify","teams","space"].includes(mode))throw Error("Unknown evaluation mode");
    const train=require("./expedition-train.json").history;
    const rollout=require("./expedition-rollout.json");
    const initialReply=[1,40,0,-1,.5,1.4,-1,-5,0,0,0,0,0,0,0];
    // Reproduce the first test before refining four-player flat matches.
    // check-small evaluates their replacement on a separate, unused set.
    const configs=test?[{...L.expedition,small:null}]:mode==="teams"?[10,7,0].map(i=>({team:train[i]})):
      mode==="space"?[[2.5,1,1,2,-2],[6,1,1,2,-2],[4,4,1,1,0],[.4,2,3,2,-1]].map(space=>({space})):
      [initialReply,rollout.generations[1].v,rollout.generations[4].v].map(values=>({reply:{keys:rollout.keys,values}}));
    if(!configs.every(Boolean))throw Error("Missing model");
    const schedule=test?[[2,false,64],[4,true,24],[4,false,20],[8,true,20],[8,false,10]]:
      mode==="space"?[[4,false,8]]:mode==="teams"?[[4,true,10]]:[[2,false,20]];
    const report=[];
    for(const [count,team,n] of schedule){
      const shapes=[4,5,6,7,8,9,9,9];
      const tasks=configs.flatMap(agent=>shapes.flatMap((shape,k)=>Array.from({length:n/2},(_,i)=>({
         agent,count,team,n:2,shape,seed:(test?9200000:mode==="qualify"?8400000:7200000)+count*10000+(team?5000:0)+k*100+2*i}))));
      const results=await batch(tasks);
      for(let i=0;i<configs.length;i++){
        const size=tasks.length/configs.length;
        for(const cube of [false,true]){
          const rows=results.slice(i*size,(i+1)*size).filter(r=>(r.shape===9)===cube);
          const sum=k=>rows.reduce((n,r)=>n+r[k],0);
          const row={i,count,team,cube,games:sum("games"),wins:sum("wins"),draws:sum("draws")};
          report.push(row);console.log(i,count,team,cube,row.wins,row.draws,row.games);
        }
      }
      output("expedition-"+mode,report);
    }
  }
  await Promise.all(pool.map(w=>w.terminate()));
}
