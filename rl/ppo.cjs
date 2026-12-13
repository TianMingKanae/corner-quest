// Discrete PPO over the legal choices on each turn. One transition spans
// all opponents' replies until this player can act again.
const fs=require("node:fs");
const path=require("node:path");
const E=require("../docs/engine.js");
const base=require("../docs/policy.js");
const old=require("../docs/rl-model.js");
const arena=require("../docs/arena.js");
const generalFeatures=[...base.features,...arena.extras];
function random(seed){
  return ()=>{
    seed=(seed+0x6d2b79f5)|0;
    let t=Math.imul(seed^(seed>>>15),1|seed);
    t^=t+Math.imul(t^(t>>>7),61|t);
    return ((t^(t>>>14))>>>0)/4294967296;
  };
}
function dot(x,w){
  let score=0;
  for(let i=0;i<x.length;i++)score+=x[i]*w[i];
  return score;
}
function stateFeatures(s,p){
  const enemies=s.players.filter(q=>q.alive && q!==p);
  const hp=q=>q.hp+q.armor;
  const range=q=>Math.max(q.items.bomb?4:0,...q.weapons.map(key=>E.WEAPONS[key].range));
  const gap=Math.min(...enemies.map(q=>E.distance(p,q,s)));
  return [1,hp(p)/6,p.maxHp/6,Math.min(1,p.weapons.length/4),range(p)/6,
    Math.min(1,(p.items.medkit+p.items.potion)/3),Math.min(1,gap/10),enemies.length/7,
    Math.min(1,s.round/25),Math.max(...enemies.map(hp))/6,
    Number(enemies.some(q=>E.distance(p,q,s)<=range(q))),Number(gap<=range(p)),
    Number(E.zoneDistance(E.zone(s),p,s)>0)];
}
function distribution(rows,w){
  const logits=rows.map(r=>dot(r.x,w)),peak=Math.max(...logits);
  const mass=logits.map(v=>Math.exp(v-peak)),sum=mass.reduce((a,b)=>a+b,0);
  return mass.map(m=>m/sum);
}
function select(probs,rng){
  let n=rng();
  for(let j=0;j<probs.length-1;j++)if((n-=probs[j])<0)return j;
  return probs.length-1;
}
function opponent(E,s,key,rng){
  if(key==="classic")return E.aiAction(s,rng);
  if(key==="rl")return base.choose(E,s,old.weights,rng);
  return arena.choose(E,base,s,key.weights||key,rng,key.temperature);
}
function rollout(seed,kind,weights,critic,index,pool){
  const rnd=random(seed), actor=random(seed^0xa1870), enemies=random(seed^0x91111);
  const cube=kind.startsWith("cube");
  const count=cube?[2,4,2,4,2,3,6,8][index%8]:kind==="duel"?2:([2,2,2,3,4,4,2,6][index%8]);
  const compact=rnd()<.33 && count===2;
  const s=E.createGame(compact?11:null,compact?9:null,"local",rnd,count,cube?9:4+Math.floor(rnd()*6));
  E.randomizeMatch(s,rnd);
  const p=s.players[Math.floor(rnd()*count)];
  const rivals=s.players.map(()=>pool[Math.floor(rnd()*pool.length)]);
  const steps=[];
  function quality(){
    return p.hp+.91*p.armor+.32*p.maxHp+.1*Math.min(5,p.weapons.length+p.items.bomb);
  }
  while(!s.over && p.alive){
    if(s.steps>3000)throw Error("Unfinished match");
    if(s.turn!==p.id){
      const a=opponent(E,s,rivals[s.turn],enemies);
      if(!E.action(s,a,rnd).ok)throw Error("Illegal rival move");
      continue;
    }
    const x=stateFeatures(s,p);
    const rows=arena.choices(E,base,s,weights);
    const probs=distribution(rows,weights),pick=select(probs,actor);
    const before=quality(),kills=p.kills;
    const damage=rows[pick].x[0];
    if(!E.action(s,rows[pick].action,rnd).ok)throw Error("Illegal move");
    const reward=(["survival","cubeSafe"].includes(kind) ? .025 : .1)*damage+.09*(p.kills-kills)-.002;
    steps.push({x,rows,pick,before,reward,prob:probs[pick],v:dot(x,critic)});
  }
  let gae=0,nextValue=0,nextQuality=quality();
  const outcome=s.winner===p.id?1:s.over && s.winner===null?0:-1;
  for(let j=steps.length-1;j>=0;j--){
    const step=steps[j];
    const terminal=j===steps.length-1?outcome*2.5:0;
    const reward=step.reward+terminal+.15*(nextQuality-step.before);
    const delta=reward+.985*nextValue-step.v;
    gae=delta+.985*.92*gae;
    step.advantage=gae;step.target=step.v+gae;
    nextQuality=step.before;nextValue=step.v;
  }
  return steps;
}
function adam(weights){
  const m=new Float64Array(weights.length),v=new Float64Array(weights.length);
  let t=0;
  return (grad,rate)=>{
    t++;
    for(let i=0;i<weights.length;i++){
      const g=grad[i];
      m[i]=.9*m[i]+.1*g;v[i]=.999*v[i]+.001*g*g;
      weights[i]+=rate*(m[i]/(1-.9**t))/(Math.sqrt(v[i]/(1-.999**t))+1e-8);
    }
  };
}
function train(kind,episodes){
  const seed={duel:10000000,league:20000000,survival:30000000,cube:71000000,cubeSafe:72000000}[kind];
  if(!seed)throw Error("Expected duel, league, survival, cube or cubeSafe");
  const cube=kind.startsWith("cube");
  const features=cube?[...generalFeatures,...arena.surfaceFeatures]:generalFeatures;
  const rng=random(seed);
  const w=new Float64Array(features.length),critic=new Float64Array(13);
  if(cube){
    const start=require("./runs/"+(kind==="cube"?"league":"survival")+".json");
    w.set(start.checkpoints[8192].weights.map(v=>v*.72));
  }else if(kind!=="duel"){
    w.set(old.weights.map(v=>v*.58));
    const prior={nextLoot:2.3,lootRoute:1.2,firstStrike:1.2,shieldGain:1,lethalFog:-3,
      safeShot:2,healInPeace:.7,safeKill:1.3,crossfire:-.8,deepFog:-2};
    for(const [key,value] of Object.entries(prior))w[features.indexOf(key)]=value;
  }
  const actorStep=adam(w),criticStep=adam(critic);
  const pool=kind==="duel"?["classic","classic","rl"]:["classic","rl","rl"];
  if(cube)pool[2]=require("./runs/league.json").checkpoints[8192].weights;
  const checkpoints={};
  let decisions=0;
  for(let n=0;n<episodes;n+=32){
    const batch=[];
    for(let j=n;j<Math.min(episodes,n+32);j++)batch.push(...rollout(seed+j+1,kind,w,critic,j,pool));
    decisions+=batch.length;
    const mean=batch.reduce((v,t)=>v+t.advantage,0)/batch.length;
    const sd=Math.sqrt(batch.reduce((v,t)=>v+(t.advantage-mean)**2,0)/batch.length+1e-6);
    for(const t of batch)t.advantage=(t.advantage-mean)/sd;
    for(let epoch=0;epoch<4;epoch++){
      for(let i=batch.length-1;i>0;i--){
        const j=Math.floor(rng()*(i+1));[batch[j],batch[i]]=[batch[i],batch[j]];
      }
      for(let start=0;start<batch.length;start+=128){
        const grad=new Float64Array(w.length),cv=new Float64Array(critic.length);
        const end=Math.min(batch.length,start+128);
        for(let k=start;k<end;k++){
          const t=batch[k], probs=distribution(t.rows,w);
          const ratio=probs[t.pick]/t.prob;
          const clipped=t.advantage>0?ratio>1.2:ratio<.8;
          const gain=clipped?0:ratio*t.advantage;
          const entropy=-probs.reduce((a,v)=>a+v*Math.log(v+1e-15),0);
          for(let j=0;j<t.rows.length;j++){
            const f=t.rows[j].x;
            const scale=gain*(Number(j===t.pick)-probs[j])-.003*probs[j]*(Math.log(probs[j]+1e-15)+entropy);
            for(let i=0;i<w.length;i++)grad[i]+=scale*f[i]/128;
          }
          const error=t.target-dot(t.x,critic);
          for(let i=0;i<cv.length;i++)cv[i]+=error*t.x[i]/128;
        }
        actorStep(grad,.009*(1-.82*n/episodes));criticStep(cv,.01);
      }
    }
    const completed=Math.min(episodes,n+32);
    if(completed%512===0 && kind!=="duel"){
      if(pool.length===6)pool.splice(3,1);
      pool.push(Array.from(w));
    }
    if([64,256,1024,4096,episodes].includes(completed)){
      checkpoints[completed]={decisions,weights:Array.from(w,v=>+v.toFixed(7))};
      console.log(kind,completed,decisions);
      fs.mkdirSync(path.join(__dirname,"runs"),{recursive:true});
      fs.writeFileSync(path.join(__dirname,"runs",kind+".json"),JSON.stringify({kind,seed,features,checkpoints},null,2)+"\n");
    }
  }
}
if(require.main===module)train(process.argv[2],Number(process.argv[3]||8192));
module.exports={random,opponent};
