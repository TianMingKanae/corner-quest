// Paired, seeded evaluation. Each map is identical for all entrants, including
// the permutations of spawn positions and turns. Random streams belong to seats.
const fs=require("node:fs"), path=require("node:path");
const {Worker,isMainThread,workerData,parentPort}=require("node:worker_threads");
const E=require("../docs/engine.js");
const arena=require("../docs/arena.js");
const base=require("../docs/policy.js");
const old=require("../docs/rl-model.js");
const {random,opponent}=require("./ppo.cjs");
const entrants={classic:"classic",rl:"rl"};
for(const id of ["duel","league","survival"]){
  const run=require("./runs/"+id+".json");
  if(id==="duel")for(const n of [64,256,1024])entrants["duel"+n]=run.checkpoints[n].weights;
  entrants[id]=run.checkpoints[8192].weights;
}
for(const [name,id,temperature] of [["novice","duel1024",2.5],["scout","duel1024",.85],["ranger","duel",1.35],["traveler","duel",2.25],["adept","duel",.75]]){
  entrants[name]={weights:entrants[id],temperature};
}
if(process.argv[2]?.startsWith("cube") || workerData?.cube){
  for(const kind of ["cube","cubeSafe"]){
    entrants[kind]=require("./runs/"+kind+".json").checkpoints[4096].weights;
  }
}
function game(keys,seed,shape,mode){
  // Use the actual deployed router on held-out matches. The extra "league"
  // control in the cube test must remain the non-specialized policy.
  const model=mode.endsWith("test")?require("../docs/league-model.js"):null;
  const ids=model && (mode==="cube-test"?model.cubeLevels:model.levels);
  const map=random(seed);
  const s=E.createGame(null,null,"local",map,keys.length,shape);
  E.randomizeMatch(s,map);
  if(ids)for(const p of s.players)p.strategy=Object.keys(ids).find(k=>ids[k]===keys[p.id]);
  const streams=keys.map((_,i)=>random(seed^Math.imul(i+1,0x69c5fb)));
  for(let i=0;!s.over;i++){
    const key=keys[s.turn];
    const action=E.current(s).strategy?arena.play(E,base,old,model,s,streams[s.turn])
      :opponent(E,s,entrants[key],streams[s.turn]);
    if(i>3500 || !E.action(s,action,map).ok)throw Error(JSON.stringify({keys,seed,shape,action}));
  }
  return s.winner;
}
function play({key,vs,seed,count,maps,start,cube,mode}){
  const tally={wins:0,losses:0,draws:0};
  for(let i=start;i<start+maps;i++)for(let seat=0;seat<count;seat++){
    const seats=Array(count).fill(vs);
    seats[seat]=key;
    const win=game(seats,seed+i,cube?9:4+i%6,mode);
    tally[win===null?"draws":win===seat?"wins":"losses"]++;
  }
  return tally;
}
async function tournament(mode){
  const cube=mode.startsWith("cube");
  const validate=mode==="qualify"||mode==="cube-qualify";
  if(!validate && !["test","cube-test"].includes(mode))throw Error("Expected qualify, cube-qualify, test or cube-test");
  const keys=cube?(validate?["league","duel","cube","cubeSafe","survival","rl"]:
    Object.values(require("../docs/league-model.js").cubeLevels)):validate?Object.keys(entrants):Object.values(require("../docs/league-model.js").levels);
  const seed=cube?(validate?81000000:91000000):validate?41000000:61000000;
  const maps=validate?96:180;
  const pairs=[],group=[],jobs=[];
  function schedule(table,key,vs,count,number,base){
    const result={key,vs,count,games:number*count,wins:0,draws:0,losses:0};
    table.push(result);
    for(let start=0;start<number;start+=12)jobs.push({
      result,params:{key,vs,count,cube,mode,seed:base,start,maps:Math.min(number-start,12)}
    });
  }
  for(const [i,key] of keys.entries()){
    for(const vs of keys.slice(i+1))schedule(pairs,key,vs,2,maps,seed);
  }
  for(const key of [...new Set([...keys,"rl",...(cube?["league"]:[])])].filter(k=>k!=="classic" && (!validate || !/duel\d/.test(k)))){
    for(const count of [2,4,8])schedule(group,key,"classic",count,validate?36:120,seed+count*10000);
  }
  await Promise.all(Array.from({length:6},()=>new Promise((resolve,reject)=>{
    const worker=new Worker(__filename,{workerData:{cube}});
    let current;
    function next(){
      current=jobs.shift();
      if(!current){worker.terminate().then(resolve,reject);return;}
      worker.postMessage(current.params);
    }
    worker.on("error",reject);
    worker.on("message",tally=>{
      for(const [k,n] of Object.entries(tally))current.result[k]+=n;
      next();
    });
    next();
  })));
  const ranking=keys.map(key=>{
    const matches=pairs.filter(p=>p.key===key||p.vs===key);
    const points=matches.reduce((v,p)=>v+(p.key===key?p.wins:p.losses)+p.draws/2,0);
    const games=matches.reduce((v,p)=>v+p.games,0);
    return {key,points,games,score:+(points/games).toFixed(4)};
  }).sort((a,b)=>b.points-a.points);
  console.table(ranking);
  console.table(group);
  fs.writeFileSync(path.join(__dirname,mode+".json"),JSON.stringify({seed,maps,ranking,pairs,group},null,2)+"\n");
}
if(!isMainThread && workerData)parentPort.on("message",params=>parentPort.postMessage(play(params)));
else if(require.main===module)tournament(process.argv[2]);
module.exports={entrants};
