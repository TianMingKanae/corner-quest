// Continuous, mode-specific episodic policy search against the deployed expert.
const {Worker,isMainThread,parentPort}=require("node:worker_threads");
const fs=require("node:fs"),path=require("node:path"),os=require("node:os");
const E=require("../docs/engine.js"),A=require("../docs/arena.js"),P=require("../docs/policy.js");
const L=require("../docs/league-model.js"),{random}=require("./ppo.cjs");
const modes=["smallFlat","duelCube","duelFlat","smallCube","largeFlat","teamFlat","teamCube","largeCube"];
const folder=path.resolve(process.env.CQ_TRAIN_DIR||path.join(__dirname,"../out/ladder"));
// Only training and selection outcomes are allowed to change the sparring pool.
// Never choose parents or opponents using test, confirmation or audit results.
// Teams finish simulations faster than free-for-all. Give each surface
// three team rounds per cycle, with every other mode represented.
const cycle=["teamFlat","teamCube","smallCube","teamFlat","teamCube","largeCube",
  "duelFlat","teamFlat","teamCube","smallFlat","duelCube","largeFlat"];
function same(a,b){return JSON.stringify(a)===JSON.stringify(b)}
function roster(key,old,history){
  const {init}=config(key);
  const members=[];
  for(const w of [old,...history.map(h=>h.w),init,null]){
    if(!members.some(member=>same(member,w)))members.push(w);
  }
  return members;
}
function advance(history,w,match,id){
  // A child must beat the current internal leader on paired, unseen maps.
  // This is an internal training threshold, not approval for release.
  const chance=match.maps/match.games;
  if(match.score<=chance+match.se || match.wins<=match.maps)return history;
  return [{w,id,match},...history.filter(h=>!same(h.w,w))].slice(0,6);
}
function comparison(key,w,old){
  return require("node:crypto").createHash("sha256")
    .update(JSON.stringify([key,w,old])).digest("hex");
}
function shortlist(key,candidates,old,seen){
  return candidates.filter((w,i,all)=>!same(w,old)&&
    all.findIndex(other=>same(w,other))===i&&!seen.includes(comparison(key,w,old)));
}
function fixtures(pool,leader,mean,g,j){
  // All challengers face the same fixture at each seed. Interleave the deployed
  // policy, newest leader, current generation and older, frozen opponents.
  switch(j%4){
    case 0:return pool[0];
    case 1:return leader;
    case 2:return mean;
    default:return pool[(g+Math.floor(j/4)+1)%pool.length];
  }
}
function config(key){
  if(!modes.includes(key))throw Error("Unknown mode "+key);
  const team=key.startsWith("team"),duel=key.startsWith("duel");
  const init=team?squad(key):duel?
    [.2,1,.5,.1,1,-.4,1,0,0,-.5,-1,0,0,0,0,.4,.3,-.5]:
    [0,-1,0,3,1,0,4,0,29,0,-1,5,1.2,9,6,1,-.7,0,-2,-24,-7,3,0,-3];
  const scale=team?init.map((x,i)=>(i>=40?.5:.25)+.22*Math.abs(x)):duel?
    [.5,1,1,1,1,1,1.4,1,.8,1,2,1,1,1,.7,.6,.6,.9]:
    [1.8,2,1,1.5,1.5,1.8,2,1,5,1,1,1,.35,1.5,1.5,1,1,1,2,8,3,2,2,2];
  return {team,duel,init,scale};
}
// Development starts from two distinct styles. Flat boards favor closing
// distance, while on the cube several opponents can arrive across a seam.
function squad(key){
  const w=L.expedition.team.slice();
  if(key==="teamFlat"){
    Object.assign(w,{1:10,2:28,3:-1,4:0,6:2,7:2,9:4,10:2,11:6,13:-4,15:2,16:-3,17:0,23:12,34:1,37:-1});
    return [...w,9,2,4,-1,6,2,-5,1,0,-8,1,1,-1,0,0,-4];
  }
  return [...w,3,1,1,0,2,1,-3,0,0,-3,1,0,0,0,0,-1];
}
// One sample = one map rotated through every seat (or both team assignments).
function sample({key,seed,j,w,opponent,count,training}){
  const {team}=config(key),sides=key.endsWith("Cube")?9:4+j%5,seats=team?2:count;
  const model=x=>({...L,contenders:{[key]:x}});
  const contestant=model(w),champ=model(opponent);
  let wins=0,draws=0,rank=0;
  for(let seat=0;seat<seats;seat++){
    const map=random(seed),s=E.createGame(null,null,"local",map,count,sides);
    E.randomizeMatch(s,map);
    for(const p of s.players){p.strategy="expert";if(team)p.team=p.id%2;}
    if(A.policyKey(s)!==key)throw Error("Mode mismatch");
    const streams=s.players.map(p=>random(seed^Math.imul(p.id+1,0x69c5fb)));
    let place=1;
    while(!s.over){
      const p=E.current(s),mine=(team?p.team:p.id)===seat;
      const action=A.play(E,P,null,mine?contestant:champ,s,streams[p.id]);
      if(!E.action(s,action,map).ok||s.steps>4000)throw Error(JSON.stringify({seed,key,action}));
      if(!team&&place===1&&!s.players[seat].alive){
        place=1+s.players.filter(v=>v.alive).length;
        if(training&&!s.over)break; // the challenger has lost; all remaining places are irrelevant
      }
    }
    if(s.over&&s.winner===null)draws++;
    else if(s.over&&(team?s.players[s.winner].team:s.winner)===seat)wins++;
    rank+=(count-place)/(count-1);
  }
  return {wins,draws,games:seats,score:(wins+draws/seats)/seats,rank:rank/seats};
}
function summary(rows){
  const sum=k=>rows.reduce((a,r)=>a+r[k],0);
  const n=rows.length,score=sum("score")/n;
  const se=Math.sqrt(rows.reduce((a,r)=>a+(r.score-score)**2,0)/(n*(n-1)));
  return {maps:n,games:sum("games"),wins:sum("wins"),draws:sum("draws"),score,se,rank:sum("rank")/n};
}
function save(name,object){
  const dest=path.join(folder,name);
  fs.writeFileSync(dest+".tmp",JSON.stringify(object,null,2)+"\n");
  fs.renameSync(dest+".tmp",dest);
}
const load=(name,otherwise)=>fs.existsSync(path.join(folder,name))?JSON.parse(fs.readFileSync(path.join(folder,name))):otherwise;
const log=(...a)=>console.log(new Date().toISOString(),...a);
function batcher(pool){
  return async tasks=>{
    let index=0;const rows=[];
    await Promise.all(pool.map(async worker=>{
      while(index<tasks.length){
        const j=index++;
        rows[j]=await new Promise((resolve,reject)=>{
          const clean=()=>{worker.off("message",ok);worker.off("error",fail)};
          function ok(row){clean();resolve(row)}
          function fail(e){clean();reject(e)}
          worker.once("message",ok);worker.once("error",fail);worker.postMessage(tasks[j]);
        });
      }
    }));
    return rows;
  };
}
async function runRound(key,id,batch){
  const {init,scale,team,duel}=config(key);
  const count=duel?2:key.startsWith("large")?8:4;
  const old=L.contenders?.[key]??null;
  const seed=120000000+id*10000;
  const name=key+"-"+id;
  const progress=load("partial.json",null);
  const resume=progress?.version===2&&progress.name===name&&JSON.stringify(old)===JSON.stringify(progress.old);
  const bank="pool-"+key+".json";
  const r=resume?progress:{version:2,key,id,name,old,history:[],games:0,teachers:load(bank,[])};
  const pool=roster(key,old,r.teachers);
  const leader=r.teachers[0]?.w??old;
  const start=leader||init;
  // Periodic restarts from older strong policies limit collapse to one style.
  let branch=r.teachers.length>=2&&Math.floor(id/modes.length)%4===3?r.teachers[1].w:start;
  if(team && id%4===0){
    // Cross the two team styles. They share the same action features.
    const other=load("pool-"+(key==="teamCube"?"teamFlat":"teamCube")+".json",[])[0]?.w;
    if(other)branch=branch.map((v,i)=>(v*2+other[i])/3);
  }
  let mean=r.history.at(-1)?.mean??branch;
  const contest=async (set,n,offset,against=old)=>{
    const tasks=set.flatMap(w=>Array.from({length:n},(_,j)=>({w,opponent:typeof against==="function"?against(j):against,key,
      seed:seed+offset+j,j,training:offset<1000,count:team&&j%3===2?8:count})));
    const rows=await batch(tasks);
    r.games+=rows.reduce((a,b)=>a+b.games,0);
    return set.map((_,i)=>summary(rows.slice(i*n,(i+1)*n)));
  };
  for(let g=r.history.length;g<4;g++){
    const rng=random(seed+g*100);
    const set=[mean,g%2?start:init];
    for(let i=0;i<3;i++){
      const delta=scale.map(x=>x*(rng()+rng()+rng()-1.5)*2*.84**g);
      for(const d of [1,-1])set.push(mean.map((v,k)=>+(v+d*delta[k]).toFixed(5)));
    }
    const scores=await contest(set,count===8?4:duel?14:team?16:8,g*100,j=>fixtures(pool,leader,mean,g,j));
    const ranks=scores.map((m,i)=>({i,reward:m.score+(team||duel?0:.18*m.rank)})).sort((a,b)=>b.reward-a.reward);
    mean=mean.map((x,i)=>+((x+2*set[ranks[0].i][i]+set[ranks[1].i][i]+set[ranks[2].i][i])/5).toFixed(5));
    r.history.push({mean,scores,ranks});save("partial.json",r);
    log(name,"generation",g+1,"games",r.games,"top",ranks[0].reward.toFixed(3));
  }
  // Never re-enter a frozen policy against the same champion on fresh test
  // seeds. Store identities only; test outcomes cannot shape training.
  const previous=load("latest-"+key+".json",{});
  const seen=previous.seen||[];
  if(previous.test)seen.push(comparison(key,previous.candidate,previous.old));
  const candidates=r.candidates??shortlist(key,[init,start,r.history[1].mean,mean,...r.history.map(h=>h.mean)],old,seen).slice(0,4);
  r.candidates=candidates;r.seen=seen;
  if(!candidates.length){
    r.accept=false;r.finished=new Date().toISOString();
    save("latest-"+key+".json",r);
    fs.appendFileSync(path.join(folder,"history.jsonl"),JSON.stringify({key,id,games:r.games,accept:false,finished:r.finished})+"\n");
    return r;
  }
  const qual=r.qual??await contest(candidates,count===8?12:duel?40:team?56:24,1000,
    j=>j%2?pool[Math.floor(j/2)%pool.length]:old);
  let top=0;
  for(let i=1;i<qual.length;i++)if(qual[i].score>qual[top].score)top=i;
  r.qual=qual;r.candidate=candidates[top];save("partial.json",r);
  log(name,"selection",r.games,"games, top score",qual[top].score.toFixed(3));
  const chance=(team||duel) ? .5:1/count;
  r.accept=false;
  if(qual[top].score>chance && !same(r.candidate,old)){
    if(!same(r.candidate,leader)){
      r.match??=(await contest([r.candidate],team?80:duel?60:count===8?16:32,1500,leader))[0];
      save("partial.json",r);
      const next=advance(r.teachers,r.candidate,r.match,id);
      if(next!==r.teachers){
        save(bank,next);
        log(name,"new training leader, pool size",next.length);
      }
    }
    const test=r.test??(await contest([r.candidate],count===8?48:duel?160:96,2000))[0];
    r.test=test;save("partial.json",r);
    log(name,"blind test",r.games,"games, score",test.score.toFixed(3));
    if(test.score>chance+1.6*test.se){
      const [confirm]=await contest([r.candidate],count===8?96:duel?320:192,4000);
      r.confirm=confirm;
      r.accept=confirm.score>chance+2.33*confirm.se && confirm.wins/confirm.games>chance;
    }
  }
  r.finished=new Date().toISOString();
  save("latest-"+key+".json",r);
  if(r.accept)save("qualified-"+name+".json",r);
  fs.appendFileSync(path.join(folder,"history.jsonl"),JSON.stringify({key,id,games:r.games,leader:r.teachers[0]?.id,match:r.match,test:r.test,confirm:r.confirm,accept:r.accept,finished:r.finished})+"\n");
  log(name,r.games,JSON.stringify(r.test||qual[top]),"qualified",r.accept);
  return r;
}

function alive(pid){
  if(!Number.isSafeInteger(pid)||pid<1)return false;
  try{process.kill(pid,0);return true}catch(e){return e.code!=="ESRCH"}
}
async function main(){
  const [op,mode]=process.argv.slice(2);
  fs.mkdirSync(folder,{recursive:true});
  const running=load("pid.json",null);
  if(op==="status"){
    const state=load("state.json",{id:0,games:0}),part=load("partial.json",null);
    console.log(JSON.stringify({active:alive(running?.pid),running,state,
      partial:part?.id===state.id?{key:part.key,games:part.games,generation:part.history.length}:null,qualified:fs.readdirSync(folder).filter(f=>f.startsWith("qualified-"))}));
    return;
  }
  if(op==="stop"){save("stop.json",true);return;}
  if(!["once","loop"].includes(op)||mode&&!modes.includes(mode))throw Error("Use once [mode], loop, status or stop");
  if(alive(running?.pid)){log("Trainer already running",running.pid);return;}
  const pidFile=path.join(folder,"pid.json");
  if(running)fs.unlinkSync(pidFile);
  const workers=Math.min(8,Math.max(1,Math.floor(Number(process.env.CQ_WORKERS)||2)));
  fs.writeFileSync(pidFile,JSON.stringify({pid:process.pid,workers,start:new Date().toISOString()}),{flag:"wx"});
  const pool=[];
  try{
    if(process.platform==="win32")os.setPriority(os.constants.priority.PRIORITY_BELOW_NORMAL);
    save("stop.json",false);
    for(let i=0;i<workers;i++)pool.push(new Worker(__filename));
    const batch=batcher(pool);
    const state=load("state.json",{id:0,games:0});
    if(op==="loop" && process.env.CQ_TEAM_CAMP==="1" && !state.focus?.length){
      state.focus=Array.from({length:10},(_,i)=>i%2?"teamCube":"teamFlat");
      save("state.json",state);
    }
    do{
      // Hot-load the exported champion between rounds; keep one fixed opponent
      // during all generations, selection and blind matches in a round.
      const file=require.resolve("../docs/league-model.js");
      delete require.cache[file];
      L.contenders=require(file).contenders;
      const key=mode||state.focus?.[0]||cycle[state.id%cycle.length];
      log("starting",key,state.id,"workers",workers);
      const result=await runRound(key,state.id,batch);
      state.focus?.shift();state.id++;state.games+=result.games;state.updated=result.finished;save("state.json",state);
      if(op==="loop"&&!load("stop.json",false))await new Promise(resolve=>setTimeout(resolve,state.focus?.length?1000:15000));
    }while(op==="loop"&&!load("stop.json",false));
  }finally{
    await Promise.all(pool.map(w=>w.terminate()));
    if(load("pid.json",null)?.pid===process.pid)fs.unlinkSync(pidFile);
  }
}
if(!isMainThread)parentPort.on("message",task=>parentPort.postMessage(sample(task)));
else if(require.main===module)main().catch(e=>{console.error(e);process.exitCode=1});
module.exports={summary,sample,modes,config,batcher,advance,roster,fixtures,cycle,comparison,shortlist};
