const {test}=require("node:test");
const assert=require("node:assert/strict");
const {summary,sample,modes,config}=require("../rl/ladder.cjs");
const {verify}=require("../rl/promote.cjs");
const E=require("../docs/engine.js"),P=require("../docs/policy.js"),A=require("../docs/arena.js");
const L=require("../docs/league-model.js"),{random}=require("../rl/ppo.cjs");
test("the shipped expert uses only independently verified champions",()=>{
  const champions=require("../rl/champions.json");
  const expected={};
  for(const [key,r] of Object.entries(champions)){
    assert.equal(key,r.key);
    verify({...r,accept:true,old:null},{},true);
    expected[key]=r.candidate;
  }
  assert.deepEqual(L.contenders,expected);
});
test("map-based estimates count each board once and skip stale promotions",()=>{
  const rows=[0,.5,1].map(score=>({score,wins:score*2,games:2,draws:0,rank:0}));
  assert.equal(summary(rows).score,.5);
  assert.ok(Math.abs(summary(rows).se-Math.sqrt(1/12))<1e-10);
  const r={name:"duelCube-7",key:"duelCube",id:7,accept:true,old:null,candidate:config("duelCube").init,
    test:{score:.625,wins:200,maps:160,games:320,draws:0,se:.03},
    confirm:{score:.625,wins:400,maps:320,games:640,draws:0,se:.025}};
  verify(r,{});
  assert.throws(()=>verify(r,{},true));
  verify({...r,audit:r.confirm},{},true);
  assert.throws(()=>verify(r,{duelCube:{candidate:r.candidate}}));
  assert.throws(()=>verify({...r,confirm:{...r.confirm,se:.08}},{}));
  assert.throws(()=>verify({...r,candidate:[NaN]},{}));
});
test("cached range matches the uncached legal moves across sizes and cube seams",()=>{
  for(const shape of [4,5,6,7,8,9,4,9]){
    const s=E.createGame(null,null,"local",random(13),8,shape);
    for(const p of s.players){
      s.turn=p.id;Object.assign(p.items,{teleport:1,jump:1});
      const actual=P.scoreActions(E,s,L.weights.expert).map(r=>r.action).filter(a=>a.type==="move"||a.item==="jump"||a.item==="teleport");
      const expected=s.tiles.filter(t=>["move","jump","teleport"].some(m=>E.canLand(s,p,t,m)));
      assert.deepEqual(actual.map(a=>[a.x,a.y]),expected.map(a=>[a.x,a.y]));
    }
  }
});
test("mode-specific policies ignore hidden contents and never mutate the board",()=>{
  for(const key of modes){
    const {init,team,duel}=config(key),sides=key.endsWith("Cube")?9:4;
    const n=duel?2:key.startsWith("large")?8:4;
    const s=E.createGame(null,null,"local",random(236),n,sides);
    for(const p of s.players){p.strategy="expert";if(team)p.team=p.id%2;}
    assert.equal(A.policyKey(s),key);
    const model={...L,contenders:{[key]:init}};
    const saved=structuredClone(s),masked=structuredClone(s);
    for(const t of masked.tiles)if(!t.revealed)t.type="covered";
    const move=state=>A.play(E,P,null,model,state,random(17));
    const action=move(s);
    assert.ok(action);
    assert.deepEqual(action,move(masked));
    assert.deepEqual(s,saved);
    assert.ok(E.action(s,action).ok);
  }
});
test("an identical challenger earns exact seat parity including draws",()=>{
  for(const [key,count] of [["smallFlat",4],["duelCube",2],["teamFlat",4]]){
    const row=sample({key,count,w:null,opponent:null,seed:712,j:1});
    assert.equal(row.score,1/row.games);
  }
});

test("closing a team match can require a shared blast, never a solo draw",()=>{
  const s=E.createGame(16,12,"local",random(115),4,4);
  const [p,q,r,ally]=s.players;
  for(const [i,v] of s.players.entries()){
    Object.assign(v,{team:i===0||i===3?0:1,x:[1,2,0,12][i],y:[0,0,0,8][i],hp:2,strategy:"expert"});
    Object.assign(E.tileAt(s,v.x,v.y),{revealed:true,type:"empty"});
  }
  p.items.bomb=1;
  const solo=structuredClone(s);
  solo.players[3].alive=false;
  assert.equal(A.finishNow(E,solo,solo.players[0]),undefined);
  const a=A.play(E,P,null,L,s,random(23));
  assert.equal(a.item,"bomb");
  assert.ok(E.action(s,a,random(11)).ok);
  assert.equal(s.winner,ally.id);
  assert.equal(s.over,true);
  assert.ok(!p.alive&&!q.alive&&!r.alive&&ally.alive);
});
test("decisive attacks consider armor and still respect team protection",()=>{
  const s=E.createGame(16,12,"local",random(117),2,4);
  const [p,q]=s.players;
  p.x=0;p.y=0;q.x=1;q.y=0;q.hp=2;q.armor=3;p.weapons=["sword","hammer"];
  assert.equal(A.finishNow(E,s,p).weapon,"hammer");
  p.team=q.team=1;
  assert.equal(A.finishNow(E,s,p),undefined);
});
