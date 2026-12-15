// Third, independent evaluation for a qualified checkpoint. One attempt per round.
const fs=require("node:fs"),path=require("node:path"),os=require("node:os");
const {verify}=require("./promote.cjs");
const {config,batcher,summary}=require("./ladder.cjs");
const {Worker}=require("node:worker_threads");
const folder=path.resolve(process.env.CQ_TRAIN_DIR||path.join(__dirname,"../out/ladder"));
async function check(name){
  if(!/^[a-zA-Z]+-\d+$/.test(name))throw Error("Expected mode-round, for example duelFlat-2");
  const file=path.join(folder,"qualified-"+name+".json");
  const r=JSON.parse(fs.readFileSync(file,"utf8"));
  verify(r,require("./champions.json"));
  const {key,id,candidate:w,old:opponent}=r;
  if(r.audit){console.log(r.audit);return;}
  const {team,duel}=config(key);
  const n=duel?320:key.startsWith("large")?96:192;
  const jobs=Array.from({length:n},(_,j)=>({key,j,w,opponent,seed:120000000+id*10000+6000+j,
    count:duel?2:key.startsWith("large")||team&&j%3===2?8:4}));
  if(process.platform==="win32")os.setPriority(os.constants.priority.PRIORITY_BELOW_NORMAL);
  const pool=Array.from({length:Math.min(6,Math.max(1,+process.env.CQ_WORKERS||2))},()=>new Worker(require.resolve("./ladder.cjs")));
  try{
    r.audit=summary(await batcher(pool)(jobs));
    fs.writeFileSync(file+".tmp",JSON.stringify(r,null,2)+"\n");
    fs.renameSync(file+".tmp",file);
    console.log(r.audit);
  }finally{await Promise.all(pool.map(w=>w.terminate()))}
}
check(process.argv[2]).catch(e=>{console.error(e);process.exitCode=1});
