const {test}=require("node:test");
const assert=require("node:assert/strict");
const reactions=require("../docs/reactions.js");
const sample=()=>({
  matchId:"first",over:false,winner:null,
  players:[0,1,2].map(id=>({id,hp:3,maxHp:3,armor:0,weapons:[],items:{potion:1},alive:true}))
});
test("portrait effects survive harmless snapshots, expire and never replay after a reload",()=>{
  const r=reactions(),s=sample();
  r.observe(s,0);
  s.players[1].items.jump=1;
  s.players[2].weapons.push("bow");
  r.observe(s,100);
  assert.deepEqual([0,1,2].map(i=>r.current(i,200)),["idle","loot","loot"]);
  r.observe(structuredClone(s),2250);
  assert.equal(r.next(2250),2700);
  assert.equal(r.current(1,2700),"idle");
  s.players[1].hp--;
  r.observe(s,2800);
  assert.equal(r.current(1,2801),"hurt");
  const fresh=reactions();fresh.observe(s,2820);
  assert.equal(fresh.current(1,2820),"idle");
  r.observe({...s,matchId:"other"},2900);
  assert.equal(r.current(1,2901),"idle");
});
test("shield, injury, elimination, team victory and tie have distinct expression priorities",()=>{
  const r=reactions(),s=sample();
  r.observe(s,1);
  s.players[0].armor=1;s.players[2].maxHp++;
  r.observe(s,2);
  assert.equal(r.current(0,3),"loot");assert.equal(r.current(2,3),"loot");
  s.players[0].armor--;s.players[2].alive=false;s.players[2].hp=0;
  r.observe(s,4);
  assert.equal(r.current(0,5),"hurt");assert.equal(r.current(2,5000),"loss");
  s.over=true;s.winner=0;s.players[0].team=0;s.players[2].team=0;
  r.observe(s,6);
  assert.deepEqual([0,1,2].map(i=>r.current(i,9999)),["win","loss","win"]);
  s.winner=null;r.observe(s,10);
  assert.deepEqual([0,1,2].map(i=>r.current(i,9999)),["idle","idle","loss"]);
});
