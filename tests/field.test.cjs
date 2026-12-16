const {test}=require("node:test");
const assert=require("node:assert/strict");
const E=require("../docs/engine.js");
function seeded(n){
  return ()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296);
}
function setup(shape=4){
  const s=E.createGame(15,10,"local",seeded(17),4,shape);
  for(const t of s.tiles){t.type="empty";t.revealed=true;}
  const [a,b,c,d]=s.players;
  Object.assign(a,{x:1,y:3,weapons:["bow"],weapon:"bow"});
  Object.assign(b,{x:4,y:3,hp:1});
  Object.assign(c,{x:10,y:8});Object.assign(d,{x:11,y:9});
  b.items.potion=0;
  return s;
}
const attack=(s,n=14)=>assert.ok(E.action(s,{type:"attack",target:1},seeded(n)).ok);
const drops=s=>s.tiles.filter(t=>t.dropped);
const contents=t=>[t.type,...t.extra||[]];

test("all eight seats can wait through a full turn order without spending gear",()=>{
  for(const shape of [4,6,8,9]){
    const s=E.createGame(null,null,"local",seeded(12),8,shape);
    E.randomizeMatch(s,seeded(321));
    const players=structuredClone(s.players);
    for(const id of s.turnOrder){
      assert.equal(s.turn,id);
      assert.equal(E.action(s,{type:"pass"}).effect,"pass");
    }
    assert.equal(s.round,2);
    assert.deepEqual(s.players,players);
  }
});

test("sample nine distinct inventory entries and distribute over the whole 3x3",()=>{
  function run(seed){
    const s=setup(),p=s.players[1];
    p.weapons=Object.keys(E.WEAPONS);
    p.weapon=p.weapons[0];
    const pool=p.weapons.slice();
    attack(s,seed);
    const tiles=drops(s);
    assert.equal(tiles.length,9);
    assert.equal(new Set(tiles.map(t=>t.type)).size,9);
    for(const t of tiles){
      assert.ok(Math.abs(t.x-4)<=1 && Math.abs(t.y-3)<=1);
      assert.ok(t.revealed && pool.includes(t.type));
    }
    assert.deepEqual(p.weapons,[]);
    assert.equal(p.weapon,null);
    assert.ok(E.validSave(s));
    return tiles.map(t=>t.type).sort();
  }
  assert.deepEqual(run(1),run(1));
  assert.notDeepEqual(run(1),run(999));
});

test("blocked corner stacks duplicate supplies, preserves terrain and collects once",()=>{
  const s=setup(),[a,b,c,d]=s.players;
  Object.assign(a,{x:2,y:0});Object.assign(b,{x:0,y:0});
  Object.assign(c,{x:0,y:1});Object.assign(d,{x:1,y:1});
  E.tileAt(s,1,0).type="rock";
  Object.assign(b.items,{potion:3,jump:2,bomb:1});
  b.weapons=["sword","sword"];b.weapon="sword";
  attack(s);
  assert.equal(drops(s).length,1);
  assert.equal(contents(drops(s)[0]).length,8);
  assert.equal(E.tileAt(s,1,0).type,"rock");
  assert.equal(s.turn,c.id);
  assert.equal(E.action(s,{type:"move",x:0,y:0}).ok,true);
  assert.deepEqual(c.weapons,["sword","sword"]);
  assert.deepEqual([c.items.potion,c.items.jump,c.items.bomb],[4,2,1]);
  assert.equal(drops(s).length,0);
  assert.ok(E.validSave(s));
});

test("loot keeps existing supplies and a fatal self-blast never drops the used bomb",()=>{
  const s=setup(),[a,b]=s.players;
  a.hp=1;a.items.bomb=1;
  for(const t of s.tiles)if(t.type==="empty" && !E.occupant(s,t.x,t.y))t.type="heart";
  a.items.teleport=4;
  assert.ok(E.action(s,{type:"item",item:"bomb",x:1,y:3},seeded(22)).ok);
  const loot=drops(s).flatMap(contents);
  assert.equal(loot.filter(k=>k==="bomb").length,0);
  assert.equal(loot.filter(k=>k==="teleport").length,4);
  assert.ok(loot.includes("heart"));
  assert.equal(a.items.bomb,0);assert.ok(b.alive);
  assert.ok(E.validSave(s));
});

test("cube drops wrap along surface seams, never across the unfolded atlas",()=>{
  const s=setup(9),[a,b]=s.players;
  Object.assign(b,{x:2,y:0});Object.assign(a,{x:2,y:2});
  b.items.scan=9;
  attack(s);
  assert.equal(drops(s).length,9);
  assert.ok(drops(s).some(t=>t.y>=5));
  assert.ok(drops(s).every(t=>E.distance(t,b,s)<=2));
});

test("new flat and cube matches keep an opening grace period and accelerate late",()=>{
  for(const shape of [4,5,6,7,8,9]){
    const s=E.createGame(null,null,"local",seeded(73),6,shape);
    const plan=s.stormPlan;
    assert.equal(plan[1].round,11);
    const gaps=plan.slice(1).map((step,i)=>step.round-plan[i].round);
    assert.deepEqual(gaps,gaps.map((_,i)=>i===0?10:4-Math.floor(4*i/gaps.length)));
    for(let seed=0;seed<15;seed++){
      const stages=E.createGame(null,null,"local",seeded(seed+400),6,shape).stormPlan;
      assert.deepEqual(stages.slice(1).map((t,i)=>t.round-stages[i].round),
        stages.slice(1).map((_,i)=>i===0?10:4-Math.floor(4*i/(stages.length-1))));
    }
    const t=s.tiles.find(t=>t.type!=="void" && t.type!=="rock" && E.zoneDistance(plan.at(-1),t,s));
    Object.assign(s.players[0],{x:t.x,y:t.y,hp:1});
    s.turn=s.players.length-1;s.round=plan.at(-1).round-1;
    E.action(s,{type:"pass"},seeded(45));
    assert.ok(!s.players[0].alive && drops(s).length);
  }
});

test("only the latest resolved action supplies cues, with fog on actual advances",()=>{
  for(const [type,cue] of [["rock","rock"],["trap","trap"],["bow","weapon"],["potion","pickup"],["heart","heal"],["shield","shield"]]){
    const s=setup();
    Object.assign(E.tileAt(s,2,3),{type,revealed:false});
    assert.ok(E.action(s,{type:"move",x:2,y:3}).ok);
    assert.deepEqual(s.sounds,["flip",cue]);
    assert.ok(E.action(s,{type:"pass"}).ok);
    assert.deepEqual(s.sounds,["pass"]);
  }
  for(const item of ["jump","teleport","scan","bomb"]){
    const s=setup();
    s.players[0].items[item]=1;
    assert.ok(E.action(s,{type:"item",item,x:3,y:3}).ok);
    assert.deepEqual(s.sounds,[item]);
  }
  for(const shape of [4,9]){
    const s=E.createGame(null,null,"local",seeded(12),2,shape);
    while(s.round<12){
      const oldRound=s.round;
      assert.ok(E.action(s,{type:"pass"}).ok);
      assert.deepEqual(s.sounds,s.round===11 && oldRound===10?["pass","fog"]:["pass"]);
    }
  }
});

test("traps are scarce and outside every spawn's first step, including cube seams",()=>{
  for(const shape of [4,5,6,7,8,9])for(const n of [2,4,8]){
    const s=E.createGame(null,null,"local",seeded(120*shape+n),n,shape);
    const hidden=s.tiles.filter(t=>!t.revealed),traps=hidden.filter(t=>t.type==="trap");
    assert.equal(traps.length,Math.max(1,Math.round(hidden.length*.02)));
    for(const p of s.players)for(const t of traps)assert.ok(E.distance(p,t,s)>1);
  }
});

test("each attack publishes its own sound before the used item is consumed",()=>{
  for(const key of Object.keys(E.WEAPONS)){
    const s=setup(),p=s.players[0];
    p.weapon=key;p.weapons=[key];
    s.players[1].x=2;
    attack(s);
    assert.deepEqual(s.sounds,[key]);
    assert.equal(p.weapon,null);
  }
});
