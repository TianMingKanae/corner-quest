const {test}=require("node:test"),assert=require("node:assert/strict"),E=require("../docs/engine.js");
const handle=require("../server/room-rules.cjs")(E);
test("allied weapons and blasts are safe, self damage remains, last team wins",()=>{
  const s=E.createGame(10,8,"local",Math.random,3),[a,b,c]=s.players;
  Object.assign(a,{x:2,y:2,team:0,weapons:["bow"],weapon:"bow"});
  Object.assign(b,{x:3,y:2,team:0}); Object.assign(c,{x:4,y:2,team:1,hp:2});
  a.items.bomb=1;
  assert.equal(E.action(s,{type:"attack",target:b.id}).ok,false);
  assert.equal(a.weapons.length,1);
  assert.ok(E.action(s,{type:"item",item:"bomb",x:3,y:2}).ok);
  assert.equal(a.hp,1);assert.equal(b.hp,3);assert.equal(c.alive,false);
  assert.ok(s.over);assert.equal(s.players[s.winner].team,0);
  assert.ok(E.validSave(s));
});
test("room teams assigned by host, persist into play and win on opponent departure",()=>{
 const rooms=new Map(),req=(code,op,data={},token)=>handle(rooms,{code,op,data,authorization:"Bearer "+token}).data;
 const h=req(),c=h.code,g=req(c,"join"),third=req(c,"join");const lobby=req(c,"team",{enabled:true},h.token);
 assert.throws(()=>req(c,"team",{enabled:false},g.token));
 const assigned=req(c,"team",{seat:2,team:0,revision:lobby.revision},h.token);
 const one=req(c,"team",{seat:1,team:0,revision:assigned.revision},h.token);
 assert.throws(()=>req(c,"start",{},h.token));
 req(c,"team",{seat:1,team:2,revision:one.revision},h.token);
 const game=req(c,"start",{},h.token).game;assert.deepEqual(game.players.map(p=>p.team),[0,2,0]);
 assert.throws(()=>req(c,"team",{enabled:false},h.token));
 req(c,"leave",{},g.token);const final=req(c,null,{},third.token).game;
 assert.ok(final.over);assert.equal(final.players[final.winner].team,0);
});
