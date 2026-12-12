const {test} = require("node:test");
const assert = require("node:assert/strict");
const E = require("../docs/engine.js");
const policy = require("../docs/policy.js");
const model = require("../docs/rl-model.js");
const roomRules = require("../server/room-rules.cjs");

function seeded(seed){
  return () => {
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    return seed/4294967296;
  };
}

test("agent weights and actions use only revealed cards on each shape",()=>{
  assert.deepEqual(model.features,policy.features);
  assert.equal(model.weights.length,model.features.length);
  assert.ok(model.weights.every(Number.isFinite));
  for(const shape of [4,5,6,7,8,9]){
    const rng=seeded(19+shape);
    const game=E.createGame(null,null,"solo",rng,4,shape);
    const p=E.current(game);
    Object.assign(p.items,{scan:1,bomb:1,jump:1,teleport:1});
    const covered=structuredClone(game);
    for(const t of covered.tiles)if(!t.revealed)t.type="covered";
    assert.deepEqual(policy.scoreActions(E,game,model.weights),policy.scoreActions(E,covered,model.weights));
    const action=policy.choose(E,game,model.weights,rng);
    assert.ok(E.action(game,action).ok);
  }
});

test("mixed team bots on the cube play a whole legal match and announce shrinking fog",()=>{
  const rng=seeded(31);
  const s=E.createGame(null,null,"local",rng,8,9);
  s.players.forEach(p=>p.team=p.id%2);
  E.randomizeMatch(s,rng);
  let fog=false;
  while(!s.over && s.steps<2500){
    const action=s.turn%2 ? E.aiAction(s,rng) : policy.choose(E,s,model.weights,rng);
    assert.ok(E.action(s,action).ok);
    fog ||= s.logs.some(row=>row.text==="安全區縮小了！");
  }
  assert.ok(s.over);
  assert.ok(fog);
});

test("RL bot plays on its deadline, old match input is rejected after rematch",()=>{
  const rooms=new Map();
  let calls=0, now=1000000;
  const handle=roomRules(E,()=>.999,s=>{
    calls++;
    return policy.choose(E,s,model.weights,seeded(77));
  });
  const host=handle(rooms,{data:{},now}).data;
  const run=(op,data={})=>handle(rooms,{code:host.code,op,data,now,authorization:"Bearer "+host.token}).data;
  run("bot",{strategy:"rl"});
  const first=run("start").game;
  assert.ok(first.players[1].rl);
  run("action",{step:0,matchId:first.matchId,action:{type:"pass"}});
  now+=901;
  const resumed=run(null);
  assert.equal(resumed.game.steps,2);
  assert.equal(calls,1);
  rooms.get(host.code).game.over=true;
  run("rematch");
  const second=run("start").game;
  assert.notEqual(second.matchId,first.matchId);
  assert.throws(()=>run("action",{step:0,matchId:first.matchId,action:{type:"pass"}}),e=>e.status===409);
  assert.equal(run(null).game.steps,0);
});
