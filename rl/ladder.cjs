// Continuous, mode-specific episodic policy search against the latest validated champion.
const {Worker,isMainThread,parentPort}=require("node:worker_threads");
const fs=require("node:fs"),path=require("node:path"),os=require("node:os");
const E=require("../docs/engine.js"),A=require("../docs/arena.js"),P=require("../docs/policy.js");
const L=require("../docs/league-model.js"),{random}=require("./ppo.cjs");
const modes=["smallFlat","duelCube","duelFlat","smallCube","largeFlat","teamFlat","teamCube","largeCube"];
const folder=path.resolve(process.env.CQ_TRAIN_DIR||path.join(__dirname,"../out/ladder"));
const S=require("./selfplay.cjs");
// Each cycle covers all modes in a seeded random order.
function modeAt(id){
  const order=modes.slice(),rng=random(379141+Math.floor(id/order.length));
  for(let i=order.length-1;i>0;i--){
    const j=Math.floor(rng()*(i+1));
    [order[i],order[j]]=[order[j],order[i]];
  }
  return order[id%order.length];
}
function same(a,b){return JSON.stringify(a)===JSON.stringify(b)}
function comparison(key,w,old){
  return require("node:crypto").createHash("sha256")
    .update(JSON.stringify([key,w,old])).digest("hex");
}
function shortlist(key,candidates,old,seen){
  return candidates.filter((w,i,all)=>!same(w,old)&&
    all.findIndex(other=>same(w,other))===i&&!seen.includes(comparison(key,w,old)));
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
function sample({key,seed,j,w,opponent,count,training,teams=2,sides:shape,width=null,height=null}){
  const {team}=config(key),sides=shape??(key.endsWith("Cube")?9:4+j%5),seats=team?teams:count;
  const model=x=>({...L,contenders:{[key]:x}});
  const contestant=model(w),champ=model(opponent);
  let wins=0,draws=0,rank=0;
  for(let seat=0;seat<seats;seat++){
    const map=random(seed),s=E.createGame(width,height,"local",map,count,sides);
    E.randomizeMatch(s,map);
    for(const p of s.players){p.strategy="expert";if(team)p.team=p.id%teams;}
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
  return {group:count+'x'+(team?teams:0),wins,draws,games:seats,score:(wins+draws/seats)/seats,rank:rank/seats};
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
// Published weights seed each mode once. A local succession chain then advances
// without scheduled chat turns, network requests, or changes to tracked files.
function incumbent(key,live,chain){
  const last=chain[0];
  if(!last)return {w:live,id:null};
  if(!chain.some(c=>same(c.old,live)||same(c.w,live)))throw Error("Published policy diverged from "+key+" lineage");
  return {w:last.w,id:last.id};
}
async function runRound(key,id,batch){
  const {init,scale,team,duel}=config(key),large=key.startsWith("large");
  const file="lineage-"+key+".json",chain=load(file,[]);
  const previous=load("latest-"+key+".json",{});
  if(chain[0]?.id===id)return load('qualified-'+key+'-'+id+'.json');
  if(previous.id===id && previous.version===3 && previous.finished)return previous;
  const live=L.contenders?.[key]??null;
  const {w:old,id:parent}=incumbent(key,live,chain);
  const seed=120000000+id*10000,name=key+"-"+id;
  const progress=load("partial.json",null);
  const resume=progress?.version===3&&progress.name===name&&same(old,progress.old);
  const streak=previous.version===3&&!previous.accept?previous.streak+1:0;
  const r=resume?progress:{version:3,key,id,name,old,parent,streak,history:[],games:0};
  const last=previous.history?.at(-1),start=old||init;
  const restart=streak>0 && streak%4===0;
  let mean=r.history.at(-1)?.mean??(streak&&!restart?start.map((v,i)=>.35*v+.65*last.mean[i]):start);
  let sigma=r.history.at(-1)?.sigma??(restart?scale.map(v=>v*1.8):
    streak?scale.map((v,i)=>Math.max(.2*v,last.sigma[i]*1.35)):scale);
  const contest=async (set,n,offset,opponent=old)=>{
    const fixtures=S.schedule(key,n,seed+offset);
    const tasks=set.flatMap(w=>fixtures.map(m=>({...m,w,opponent,key,training:offset<1000})));
    const rows=await batch(tasks);
    r.games+=rows.reduce((a,b)=>a+b.games,0);
    return set.map((_,i)=>S.mixedSummary(rows.slice(i*n,(i+1)*n)));
  };
  for(let g=r.history.length;g<4;g++){
    const rng=random(seed+g*100);
    const set=[mean,start];
    for(let i=0;i<3;i++){
      const delta=sigma.map(x=>x*(rng()+rng()+rng()-1.5)*2);
      for(const d of [1,-1])set.push(mean.map((v,k)=>+(v+d*delta[k]).toFixed(6)));
    }
    const scores=await contest(set,large?8:duel?14:team?15:10,g*100);
    const ranks=scores.map((m,i)=>({i,reward:m.score+(team||duel?0:.08*m.rank)})).sort((a,b)=>b.reward-a.reward);
    ({mean,sigma}=S.update(mean,sigma,set,ranks,scale));
    r.history.push({mean,sigma,elite:set[ranks[0].i],scores,ranks});save("partial.json",r);
    log(name,"generation",g+1,"games",r.games,"top",ranks[0].reward.toFixed(3));
  }
  const seen=previous.seen||[];
  if(previous.test)seen.push(comparison(key,previous.candidate,previous.old));
  const candidates=r.candidates??shortlist(key,[mean,r.history[1].mean,...r.history.map(h=>h.elite).reverse()],old,seen).slice(0,4);
  r.candidates=candidates;r.seen=seen;r.accept=false;
  if(candidates.length){
    r.qual??=await contest(candidates,large?16:duel?40:team?50:32,1000);
    const top=r.qual.reduce((best,row,i)=>row.score>r.qual[best].score?i:best,0);
    r.candidate=candidates[top];save("partial.json",r);
    const selected=r.qual[top];
    log(name,"selection",r.games,"score",selected.score.toFixed(3),"baseline",selected.baseline.toFixed(3));
    const maps=large?48:duel?160:team?100:96;
    if(selected.score>selected.baseline){
      for(const [stage,mult,offset,z] of [["test",1,2000,1.6],["confirm",2,4000,2.33],["audit",2,6000,1.96]]){
        r[stage]??=(await contest([r.candidate],maps*mult,offset))[0];
        save("partial.json",r);
        log(name,stage,r[stage].wins,r[stage].games);
        if(!S.passes(r[stage],z))break;
      }
      if(r.audit && S.passes(r.audit,1.96)){
        // A separate regression check against the original incumbent.
        if(chain.length){
          r.guard??=(await contest([r.candidate],maps,8000,chain.at(-1).old))[0];
          save("partial.json",r);
        }
        r.accept=S.contestWinner(r);
      }
    }
  }
  r.finished=new Date().toISOString();
  if(r.accept){
    save("qualified-"+name+".json",r);
    save(file,[{id,w:r.candidate,old},...chain]);
    log(name,"succeeds",parent??"released");
  }
  save("latest-"+key+".json",r);
  fs.appendFileSync(path.join(folder,"history.jsonl"),JSON.stringify({key,id,parent,streak,games:r.games,
    test:r.test,confirm:r.confirm,audit:r.audit,guard:r.guard,accept:r.accept,finished:r.finished})+"\n");
  log(name,r.games,"games, advanced",r.accept);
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
    console.log(JSON.stringify({active:alive(running?.pid),running,state,champions:Object.fromEntries(modes.map(k=>[k,load("lineage-"+k+".json",[])[0]?.id??"released"])),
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
      const key=mode||state.focus?.[0]||modeAt(state.id);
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
module.exports={summary,sample,modes,config,batcher,incumbent,modeAt,comparison,shortlist,runRound};
