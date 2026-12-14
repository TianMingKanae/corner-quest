// Evolutionary policy search on top of the frozen PPO experts.
// Train/selection/test maps do not overlap. Each contender plays all seats.
const {isMainThread,Worker,parentPort}=require("node:worker_threads");
const fs=require("node:fs"),path=require("node:path");
const E=require("../docs/engine.js"),A=require("../docs/arena.js"),P=require("../docs/policy.js"),L=require("../docs/league-model.js");
const {random}=require("./ppo.cjs");
const initial=[1,0,6,0,0,0,0,0,0,0,0,0,-3,-2,0,0,0,0,0,0,0,0,0,-.4,
-6,3,3,3,-3,-3,1,1,0,1,2,-1,2,0,0,1,1];
const sigma=[.08,.7,2,1,1,1,.8,.3,.5,.7,.6,.6,1,.6,3,1,.8,.65,.5,1,1,2,.6,.25,
3,3,2,2,2,2,2,1,1,1,1,1,2,1,1,1,2];
function trial({seed,count,weights,enemy,sides,n,test=false}){
  let wins=0,draws=0,rounds=0;
  for(let j=0;j<n;j++)for(let seat=0;seat<count;seat++){
    const shape=sides||(j%3===2?9:4+j%5);
    const rng=random(seed+j),s=E.createGame(null,null,"local",rng,count,shape);
    E.randomizeMatch(s,rng);
    if(test)s.players[seat].strategy="expert";
    const streams=s.players.map(p=>random((seed+j)^Math.imul(p.id+1,0x69c5fb)));
    const prior=shape===9?L.cubeExpert:L.weights.expert;
    while(!s.over){
      const w=s.turn===seat?weights:enemy,r=streams[s.turn];
      const a=test&&s.turn===seat?A.play(E,P,null,{...L,expedition:null},s,r):
        w?A.expert(E,P,s,prior,w,r):A.choose(E,P,s,prior,r);
      if(!E.action(s,a,rng).ok || s.steps>4000)throw Error(JSON.stringify(a));
    }
    rounds+=s.round;
    if(s.winner===seat)wins++;
    if(s.winner==null)draws++;
  }
  return {count,sides,games:n*count,wins,draws,rounds,rate:(wins+draws/count)/n/count};
}
if(!isMainThread)parentPort.on("message",q=>parentPort.postMessage(trial(q)));
else main().catch(e=>{console.error(e);process.exit(1)});
async function main(){
  const pool=Array.from({length:7},()=>new Worker(__filename));
  async function batch(tasks){
    const results=[];
    let head=0;
    await Promise.all(pool.map(async w=>{
      while(head<tasks.length){
        const i=head++;
        results[i]=await new Promise(resolve=>{w.once("message",resolve);w.postMessage(tasks[i])});
      }
    }));return results;
  }
  const rng=random(125731);
  let mean=initial,best=[mean],history=[];
  const file=path.join(__dirname,"tactics.json");
  if(process.argv.includes("--test"))mean=require(file).weights;
  else{
    for(let g=0;g<10;g++){
      const candidates=[mean,...Array.from({length:15},()=>mean.map((x,i)=>x+sigma[i]*Math.pow(.86,g)*(rng()+rng()+rng()-1.5)*2))];
      const tasks=candidates.flatMap(weights=>[
        {count:2,n:50,seed:1600000+g*1000,weights},
        {count:4,n:6,seed:1610000+g*1000,weights},
        {count:2,n:30,seed:1620000+g*1000,weights,enemy:mean}
      ]);
      const scores=await batch(tasks);
      const ranked=candidates.map((weights,i)=>({weights,score:scores[i*3].rate+0.45*scores[i*3+1].rate+scores[i*3+2].rate})).sort((a,b)=>b.score-a.score);
      mean=mean.map((x,i)=>+(.2*x+.2*ranked.slice(0,4).reduce((s,c)=>s+c.weights[i],0)).toFixed(5));
      mean[0]=Math.max(.08,mean[0]);mean[7]=Math.max(0,mean[7]);
      history.push({generation:g,mean,score:ranked[0].score});best.push(mean);
      console.log(g,ranked[0].score,mean);
    }
    const selection=await batch(best.flatMap(weights=>[{count:2,n:150,seed:1700000,weights},{count:4,n:24,seed:1710000,weights},{count:8,n:10,seed:1720000,weights}]));
    const values=best.map((w,i)=>selection[i*3].rate+selection[i*3+1].rate*.6+selection[i*3+2].rate*.6);
    mean=best[values.indexOf(Math.max(...values))];
    fs.writeFileSync(file,JSON.stringify({weights:mean,history,selection,trainingGames:29440},null,2)+"\n");
  }
  if(!process.argv.includes("--test"))return Promise.all(pool.map(w=>w.terminate()));
  if(JSON.stringify(mean)!==JSON.stringify(L.tactics))throw Error("Run node rl/export.cjs first.");
  const report=[];
  for(const count of [2,4,8]){
    const jobs=[4,5,6,7,8,9].flatMap(sides=>Array.from({length:sides===9?32:12},(_,j)=>({count,sides,n:count===8?3:6,seed:4100000+count*10000+sides*1000+j*6,test:true})));
    const results=await batch(jobs);
    for(const cube of [false,true]){
      const games=results.filter(r=>(r.sides===9)===cube);
      const sum=k=>games.reduce((v,r)=>v+r[k],0);
      const row={count,cube,games:sum("games"),wins:sum("wins"),draws:sum("draws"),avgRounds:sum("rounds")/sum("games")};
      console.log(row);report.push(row);
    }
  }
  fs.writeFileSync(path.join(__dirname,"tactics-test.json"),JSON.stringify(report,null,2)+"\n");
  await Promise.all(pool.map(w=>w.terminate()));
}