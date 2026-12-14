const {test}=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const E=require("../docs/engine.js");
const base=require("../docs/policy.js");
const old=require("../docs/rl-model.js");
const arena=require("../docs/arena.js");
const model=require("../docs/league-model.js");
const roomRules=require("../server/room-rules.cjs");
const {random}=require("../rl/ppo.cjs");
const levels=["easy","normal","hard","expert"];
const pick=(s,rng)=>arena.play(E,base,old,model,s,rng);

test("deployed policies match the selected checkpoints and use only visible terrain",()=>{
  const {entrants}=require("../rl/league.cjs");
  for(const level of levels){
    const run=entrants[model.levels[level]];
    assert.deepEqual(model.weights[level],run.weights||run);
    assert.equal(model.temperature[level],run.temperature||0);
  }
  const bestCube=require("../rl/cube-qualify.json").ranking[0].key;
  assert.equal(model.cubeLevels.expert,bestCube);
  const cube=require("../rl/runs/"+bestCube+".json");
  assert.deepEqual(cube.features,[...base.features,...arena.extras,...arena.surfaceFeatures]);
  assert.deepEqual(model.cubeExpert,cube.checkpoints[4096].weights);
  for(const shape of [4,5,6,7,8,9]){
    const s=E.createGame(null,null,"local",random(145+shape),8,shape);
    Object.assign(E.current(s).items,{teleport:1,bomb:1,jump:1,scan:1});
    const masked=structuredClone(s);
    for(const t of masked.tiles)if(!t.revealed)t.type="covered";
    for(const level of levels){
      E.current(masked).strategy=E.current(s).strategy=level;
      const w=shape===9 && level==="expert"?model.cubeExpert:model.weights[level];
      const rows=arena.choices(E,base,s,w);
      assert.deepEqual(rows,arena.choices(E,base,masked,w));
      assert.ok(rows.every(row=>Number.isFinite(row.score)&&row.x.length===w.length));
      const a=pick(s,random(71));
      assert.deepEqual(a,pick(masked,random(71)));
      assert.ok(E.action(structuredClone(s),a).ok);
    }
  }
});

test("cube policy considers movements across seams, including rotated edges",()=>{
  const s=E.createGame(null,null,"local",random(137),2,9);
  const p=E.current(s),n=s.width/3;
  for(const face of [0,1,2,3,4,5]){
    p.x=(face%3)*n;p.y=Math.floor(face/3)*n;
    for(const neighbor of E.neighbors(s,p))Object.assign(E.tileAt(s,neighbor.x,neighbor.y),{type:"empty",revealed:true});
    s.players[1].x=p.x+2;s.players[1].y=p.y+2;
    const rows=arena.choices(E,base,s,model.cubeExpert);
    const seam=base.features.length+arena.extras.length;
    const crossing=rows.filter(a=>a.x[seam]);
    assert.equal(crossing.length,2);
    for(const {action} of crossing){
      assert.equal(E.distance(p,action,s),1);
      assert.ok(E.action(structuredClone(s),action).ok);
    }
  }
});

test("room retains each difficulty, uses it on the server and supports old bots",()=>{
  let now=500000;
  const rooms=new Map(),called=[];
  const handle=roomRules(E,()=>.999,s=>{
    called.push(E.current(s).strategy);
    return pick(s,random(83));
  });
  const host=handle(rooms,{data:{shape:9},now}).data;
  const request=(op,data={})=>handle(rooms,{op,data,now,code:host.code,authorization:"Bearer "+host.token}).data;
  for(const strategy of levels)request("bot",{strategy});
  request("bot",{strategy:"invalid"});
  const match=request("start");
  assert.deepEqual(match.members.slice(1).map(m=>m.strategy),[...levels,"classic"]);
  request("action",{step:0,matchId:match.game.matchId,action:{type:"pass"}});
  for(let i=1;i<=5;i++){
    now+=901;
    assert.equal(request(null).game.steps,i+1);
  }
  assert.deepEqual(called,levels);
  const s=E.createGame(null,null,"solo",random(122),4,9);
  E.current(s).rl=true;
  assert.deepEqual(pick(s,random(49)),base.choose(E,s,old.weights,random(49)));
});

test("all bot levels can finish a mixed cube match, including teams",()=>{
  for(const teams of [true,false]){
    const rng=random(12+Number(teams));
    const s=E.createGame(null,null,"local",rng,8,9);
    E.randomizeMatch(s,rng);
    for(const p of s.players){
      p.strategy=levels[p.id%4];
      if(teams)p.team=p.id%2;
    }
    while(!s.over && s.steps<3500)assert.ok(E.action(s,pick(s,rng)).ok);
    assert.ok(s.over);
  }
});

test("score reports are consistent with the four released difficulty levels",()=>{
  for(const [name,ids] of [["test",model.levels],["cube-test",model.cubeLevels]]){
    const report=require("../rl/"+name+".json");
    assert.deepEqual(report.ranking.map(row=>row.key),Object.values(ids).reverse());
    for(const pair of report.pairs){
      assert.equal(pair.wins+pair.losses+pair.draws,360);
      assert.ok(pair.losses>pair.wins);
    }
  }
});

test("all catalog languages preserve every numbered placeholder",()=>{
  const source=fs.readFileSync(path.join(__dirname,"../docs/i18n.js"),"utf8");
  const lines=source.split("const catalog = `")[1].split("`")[0].trim().split("\n");
  for(const row of lines){
    const [key,...translations]=row.split("|");
    assert.equal(translations.length,4,key);
    const holes=s=>(s.match(/\{\d\}/g)||[]).sort();
    for(const text of translations){
      assert.ok(text.trim());
      assert.deepEqual(holes(text),holes(key),key);
    }
  }
});

test("expert duel simulation cannot peek at hidden cards or change the real match",()=>{
  for(const shape of [4,9]){
    const s=E.createGame(null,null,"local",random(77),2,shape);
    const [p,q]=s.players;
    Object.assign(p,{x:0,y:0,strategy:"expert",weapons:["bow"],weapon:"bow"});
    Object.assign(q,{x:2,y:0,hp:3});
    Object.assign(p.items,{bomb:1,teleport:1});
    for(const player of s.players)Object.assign(E.tileAt(s,player.x,player.y),{type:"empty",revealed:true});
    const original=structuredClone(s),masked=structuredClone(s);
    for(const t of masked.tiles)if(!t.revealed)t.type="trap";
    const action=pick(s,random(28));
    assert.deepEqual(action,pick(masked,random(28)));
    assert.deepEqual(s,original);
    assert.ok(E.action(original,action).ok);
    q.hp=1;
    const hit=pick(s,random(18));
    assert.ok(E.action(s,hit).ok);
    assert.equal(s.winner,p.id);
  }
});

test("team policy is the selected checkpoint and cannot read the hidden board",()=>{
  assert.deepEqual(model.expedition.team,require("../rl/expedition-train.json").history[10]);
  assert.deepEqual(model.expedition.cube.reply.values,require("../rl/expedition-rollout.json").generations[4].v);
  for(const shape of [4,6,8,9]){
    const rng=random(321+shape);
    const s=E.createGame(null,null,"local",rng,4,shape);
    E.randomizeMatch(s,rng);
    for(const p of s.players){
      p.team=p.id%2;
      p.strategy="expert";
      Object.assign(p.items,{bomb:1,scan:1,jump:1,teleport:1});
    }
    const copy=structuredClone(s),masked=structuredClone(s);
    for(const t of masked.tiles)if(!t.revealed)t.type="rock";
    const choice=pick(s,random(987));
    assert.deepEqual(choice,pick(masked,random(987)));
    assert.deepEqual(s,copy);
    assert.ok(E.action(s,choice,rng).ok);
    while(!s.over && s.steps<2000){
      const a=pick(s,rng);
      if(a.type==="attack")assert.ok(!E.allied(E.current(s),s.players[a.target]));
      assert.ok(E.action(s,a,rng).ok);
    }
    assert.ok(s.over);
  }
});

test("second-stage reports cover all match types with seats swapped",()=>{
  const prior=require("../rl/expedition-test.json");
  const final=require("../rl/expedition-check-small.json");
  const rows=[...prior.filter(r=>r.team||r.count!==4||r.cube),...final];
  assert.equal(new Set(rows.map(r=>[r.count,r.team,r.cube].join("/"))).size,10);
  for(const r of rows){
    assert.ok(r.games>0 && r.wins>=0 && r.draws>=0 && r.wins+r.draws<=r.games);
    assert.equal(r.games%(r.team?2:r.count),0);
  }
  assert.equal(rows.reduce((a,r)=>a+r.games,0),3408);
  assert.equal(require("../rl/expedition-train.json").games,23040);
});
