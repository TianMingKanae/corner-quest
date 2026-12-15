// Continuous, mode-specific episodic policy search against the deployed expert.
const {Worker,isMainThread,parentPort}=require("node:worker_threads");
const fs=require("node:fs"),path=require("node:path"),os=require("node:os");
const E=require("../docs/engine.js"),A=require("../docs/arena.js"),P=require("../docs/policy.js");
const L=require("../docs/league-model.js"),{random}=require("./ppo.cjs");
const modes=["smallFlat","duelCube","duelFlat","smallCube","largeFlat","largeCube","teamFlat","teamCube"];
const folder=path.resolve(process.env.CQ_TRAIN_DIR||path.join(__dirname,"../out/ladder"));
function config(key){
  if(!modes.includes(key))throw Error("Unknown mode "+key);
  const team=key.startsWith("team"),duel=key.startsWith("duel");
  const init=team?L.expedition.team:duel?
    [.2,1,.5,.1,1,-.4,1,0,0,-.5,-1,0,0,0,0,.4,.3,-.5]:
    [0,-1,0,3,1,0,4,0,29,0,-1,5,1.2,9,6,1,-.7,0,-2,-24,-7,3,0,-3];
  const scale=team?init.map(x=>.2+.18*Math.abs(x)):duel?
    [.5,1,1,1,1,1,1.4,1,.8,1,2,1,1,1,.7,.6,.6,.9]:
    [1.8,2,1,1.5,1.5,1.8,2,1,5,1,1,1,.35,1.5,1.5,1,1,1,2,8,3,2,2,2];
  return {team,duel,init,scale};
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
  const resume=progress?.name===name&&JSON.stringify(old)===JSON.stringify(progress.old);
  const r=resume?progress:{key,id,name,old,history:[],games:0};
  const recent=load("latest-"+key+".json",{});
  const parent=recent.candidate?.length===init.length?recent.candidate:null;
  let mean=r.history.at(-1)?.mean??(id%3!==0&&parent||old||init);
  const contest=async (set,n,offset,against=old)=>{
    const tasks=set.flatMap(w=>Array.from({length:n},(_,j)=>({w,opponent:against,key,
      seed:seed+offset+j,j,training:offset<1000,count:team&&j%3===2?8:count})));
    const rows=await batch(tasks);
    r.games+=rows.reduce((a,b)=>a+b.games,0);
    return set.map((_,i)=>summary(rows.slice(i*n,(i+1)*n)));
  };
  for(let g=r.history.length;g<4;g++){
    const rng=random(seed+g*100);
    const set=[mean,old||init];
    for(let i=0;i<3;i++){
      const delta=scale.map(x=>x*(rng()+rng()+rng()-1.5)*2*.84**g);
      for(const d of [1,-1])set.push(mean.map((v,k)=>+(v+d*delta[k]).toFixed(5)));
    }
    const scores=await contest(set,count===8?4:duel?14:8,g*100,g===2?mean:old);
    const ranks=scores.map((m,i)=>({i,reward:m.score+(team||duel?0:.18*m.rank)})).sort((a,b)=>b.reward-a.reward);
    mean=mean.map((x,i)=>+((x+2*set[ranks[0].i][i]+set[ranks[1].i][i]+set[ranks[2].i][i])/5).toFixed(5));
    r.history.push({mean,scores,ranks});save("partial.json",r);
    log(name,"generation",g+1,"games",r.games,"top",ranks[0].reward.toFixed(3));
  }
  const candidates=[init,r.history[1].mean,mean];
  const qual=r.qual??await contest(candidates,count===8?12:duel?40:24,1000);
  let top=0;
  for(let i=1;i<qual.length;i++)if(qual[i].score>qual[top].score)top=i;
  r.qual=qual;r.candidate=candidates[top];save("partial.json",r);
  log(name,"selection",r.games,"games, top score",qual[top].score.toFixed(3));
  const chance=(team||duel) ? .5:1/count;
  r.accept=false;
  if(qual[top].score>chance){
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
  fs.appendFileSync(path.join(folder,"history.jsonl"),JSON.stringify({key,id,games:r.games,test:r.test,confirm:r.confirm,accept:r.accept,finished:r.finished})+"\n");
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
    do{
      // Hot-load the exported champion between rounds; keep one fixed opponent
      // during all generations, selection and blind matches in a round.
      const file=require.resolve("../docs/league-model.js");
      delete require.cache[file];
      L.contenders=require(file).contenders;
      const key=mode||modes[state.id%modes.length];
      log("starting",key,state.id,"workers",workers);
      const result=await runRound(key,state.id,batch);
      state.id++;state.games+=result.games;state.updated=result.finished;save("state.json",state);
      if(op==="loop"&&!load("stop.json",false))await new Promise(resolve=>setTimeout(resolve,15000));
    }while(op==="loop"&&!load("stop.json",false));
  }finally{
    await Promise.all(pool.map(w=>w.terminate()));
    if(load("pid.json",null)?.pid===process.pid)fs.unlinkSync(pidFile);
  }
}
if(!isMainThread)parentPort.on("message",task=>parentPort.postMessage(sample(task)));
else if(require.main===module)main().catch(e=>{console.error(e);process.exitCode=1});
module.exports={summary,sample,modes,config,batcher};
