const {test}=require("node:test");
const assert=require("node:assert/strict");
const E=require("../docs/engine.js");
const handle=require("../server/room-rules.cjs")(E,()=>0.999);

test("room chat, optional AI and server clock advance independently",()=>{
  const rooms=new Map();let now=1000000;
  const run=(code,op,data={},token)=>handle(rooms,{code,op,data,authorization:"Bearer "+token,now}).data;
  const host=run(null,null,{name:"房主"}),code=host.code;
  const guest=run(code,"join",{name:"好友"});
  assert.throws(()=>run(code,"bot",{},guest.token));
  run(code,"bot",{},host.token);run(code,"bot",{},host.token);
  for(let i=4;i<8;i++)run(code,"bot",{},host.token);
  assert.throws(()=>run(code,"bot",{},host.token));
  for(let i=4;i<8;i++)run(code,"bot",{remove:true},host.token);
  run(code,"bot",{remove:true},host.token);
  const start=run(code,"start",{},host.token);
  assert.equal(start.game.players.length,3);assert.ok(start.members[2].bot);
  assert.equal(start.deadline,now+35000);
  now+=33000;
  const sent=run(code,"chat",{text:"<b>一起玩</b>"},guest.token);
  assert.equal(sent.chat[0].text,"<b>一起玩</b>");assert.equal(sent.deadline,start.deadline);
  const g=rooms.get(code).game;
  g.players[0].weapons=["bow","bow","sword"];g.players[0].weapon="sword";
  const equipped=run(code,"action",{step:0,action:{type:"equip",weapon:"bow"}},host.token);
  assert.equal(equipped.deadline,start.deadline);
  assert.deepEqual(run(code,null,{},guest.token).game.players[0].weapons,["bow","bow","sword"]);
  now+=2001;
  const timeout=run(code,"action",{step:0,action:{type:"move",x:1,y:0}},host.token);
  assert.equal(timeout.game.turn,1);assert.equal(timeout.game.players[0].x,0);
  run(code,"action",{step:1,action:{type:"pass"}},guest.token);
  now+=901;const bot=run(code,null,{},guest.token);
  assert.equal(bot.game.turn,0);assert.equal(bot.game.steps,3);
  assert.equal(run(code,null,{},host.token).game.steps,3);
});

test("storm hits once per new round, can end in a simultaneous draw",()=>{
  const s=E.createGame(8,6,"local",Math.random,2);
  const first=s.stormPlan[1],outside=s.tiles.filter(t=>E.zoneDistance(first,t));
  s.round=first.round-1;s.turn=1;
  Object.assign(s.players[0],{x:outside[0].x,y:outside[0].y});
  Object.assign(s.players[1],{x:2,y:2});
  E.action(s,{type:"pass"});
  assert.deepEqual([s.round,s.players[0].hp,s.players[1].hp],[first.round,2,3]);
  E.action(s,{type:"pass"});assert.equal(s.players[0].hp,2);
  s.players.forEach(p=>{p.hp=1;p.x=outside[p.id].x;p.y=outside[p.id].y;});
  E.action(s,{type:"pass"});assert.equal(s.over,true);assert.equal(s.winner,null);
});

test("host transfer, stable kick target, departures and stale sessions",()=>{
  const rooms=new Map();let now=1000000;
  const run=(code,op,data={},token)=>handle(rooms,{code,op,data,authorization:"Bearer "+token,now});
  const host=run(null,null).data,code=host.code;
  const a=run(code,"join",{name:"同名"}).data,b=run(code,"join",{name:"同名"}).data,c=run(code,"join",{name:"四號"}).data;
  const target=c.members.find(m=>m.seat===b.seat).id;
  assert.throws(()=>run(code,"kick",{id:target},a.token),e=>e.status===403);
  run(code,"start",{},host.token);
  run(code,"leave",{},host.token);
  const transferred=run(code,null,{},a.token).data;
  assert.ok(transferred.host);assert.equal(transferred.members.length,3);
  assert.equal(transferred.members.find(m=>m.host).seat,a.seat);
  const after=run(code,"kick",{id:target},a.token).data;
  assert.deepEqual(after.members.map(m=>m.seat),[1,3]);assert.equal(after.game.players[2].alive,false);
  assert.equal(run(code,null,{},b.token).status,403);
  now+=110000;run(code,null,{},c.token);now+=75000;
  const final=run(code,null,{},c.token).data;
  assert.equal(final.members.length,1);assert.ok(final.host);assert.equal(final.game.winner,3);
  run(code,"leave",{},c.token);assert.equal(rooms.has(code),false);
});

test("automatic room size follows participants until start and manual dimensions stay fixed",()=>{
  const rooms=new Map();
  const run=(code,op,data,token)=>handle(rooms,{code,op,data,authorization:"Bearer "+token}).data;
  for(const autoSize of [true,false]){
    let v=run(null,null,{autoSize,width:10,height:7,shape:"8"});
    const {code,token}=v;
    for(let n=2;n<=8;n++){
      v=run(code,"bot",{},token);
      const expected=autoSize?E.recommendedSize(n,8):{width:10,height:7};
      assert.deepEqual([v.width,v.height],[expected.width,expected.height]);
    }
    const {game}=run(code,"start",{},token);
    assert.deepEqual([game.width,game.height],[v.width,v.height]);
    if(autoSize)assert.ok(game.tiles.filter(t=>t.type!=="void").length>=48*8);
  }
});

test("multiplayer draws separate permutations for spawns and initiative",()=>{
  const s=E.createGame(16,12,"local",Math.random,4);
  const spawn=s.players.map(p=>[p.x,p.y]),draws=[0,0,0,.99,0,.99];
  E.randomizeMatch(s,()=>draws.shift());
  assert.deepEqual(s.players.map(p=>[p.x,p.y]),[spawn[1],spawn[2],spawn[3],spawn[0]]);
  assert.deepEqual(s.turnOrder,[2,1,0,3]);assert.equal(s.turn,2);
  const copy=E.restoreGame(JSON.parse(JSON.stringify(s)));
  copy.players[1].alive=false;copy.players[1].hp=0;
  E.advanceTurn(copy);assert.equal(copy.turn,0);E.advanceTurn(copy);assert.equal(copy.turn,3);
  E.advanceTurn(copy);assert.equal(copy.turn,2);assert.equal(copy.round,2);
});

test("outfit updates keep seat identity, turn, health and inventory unchanged",()=>{
  const rooms=new Map(),now=1000000;
  const run=(code,op,data={},token)=>handle(rooms,{code,op,data,authorization:"Bearer "+token,now}).data;
  const host=run(null,null,{name:"host",look:7}),code=host.code;
  const guest=run(code,"join",{name:"guest",look:999});
  assert.equal(guest.members[0].look,7);
  assert.equal(guest.members[1].look,null);
  run(code,"look",{look:12},guest.token);
  const start=run(code,"start",{},host.token);
  assert.deepEqual(start.game.players.map(p=>p.look),[7,12]);
  const before=structuredClone(start.game);
  const changed=run(code,"look",{look:55},host.token);
  before.players[0].look=55;
  assert.deepEqual(changed.game,before);
  assert.equal(changed.deadline,start.deadline);
  assert.equal(run(code,null,{},guest.token).members[0].look,55);
  assert.equal(handle(rooms,{code,op:"look",data:{look:2},authorization:"Bearer invalid",now}).status,403);
  assert.equal(rooms.get(code).game.players[0].look,55);
  assert.equal(run(code,"look",{look:83},guest.token).game.players[1].look,83);
  assert.equal(run(code,"look",{look:84},guest.token).game.players[1].look,84);
  assert.equal(run(code,"look",{look:95},guest.token).game.players[1].look,95);
  assert.equal(run(code,"look",{look:96},guest.token).game.players[1].look,96);
  assert.equal(run(code,"look",{look:107},guest.token).game.players[1].look,107);
  assert.equal(run(code,"look",{look:108},guest.token).game.players[1].look,108);
  assert.equal(run(code,"look",{look:143},guest.token).game.players[1].look,143);
  assert.equal(run(code,"look",{look:145},guest.token).game.players[1].look,145);
  assert.equal(run(code,"look",{look:157},guest.token).game.players[1].look,157);
  assert.equal(run(code,"look",{look:230},guest.token).game.players[1].look,230);
  for(const look of [231,251,252,255,256,267]){
    assert.equal(run(code,"look",{look},guest.token).game.players[1].look,look);
  }
  for(let look=268;look<334;look++){
    const update=run(code,"look",{look},guest.token);
    assert.equal(update.game.players[1].look,look);
    assert.equal(update.members[1].look,look);
    assert.equal(update.game.players[0].look,55);
    assert.equal(update.deadline,start.deadline);
  }
  for(const look of [334,-1,333.1,"333",null]){
    assert.equal(run(code,"look",{look},guest.token).game.players[1].look,null);
  }
});

test("new wardrobe choices persist across joining, starting and spectating",()=>{
  const rooms=new Map();
  const run=(code,op,data={},token)=>handle(rooms,{code,op,data,authorization:"Bearer "+token,now:1000000}).data;
  const host=run(null,null,{name:"host",look:268}),code=host.code;
  const guest=run(code,"join",{name:"guest",look:333});
  assert.deepEqual(guest.members.map(p=>p.look),[268,333]);
  const start=run(code,"start",{},host.token);
  assert.deepEqual(start.game.players.map(p=>p.look),[268,333]);
  run(code,"look",{look:290},host.token);
  const spectator=run(code,"watch");
  assert.deepEqual(spectator.game.players.map(p=>p.look),[290,333]);
  assert.deepEqual(spectator.members.map(p=>p.look),[290,333]);
});

test("old live rooms finish in full fog, with the same outcome for both seats and spectators",()=>{
  for(const shape of [4,9]){
    const rooms=new Map();
    const run=(code,op,data={},token)=>handle(rooms,{code,op,data,authorization:"Bearer "+token,now:10000}).data;
    const host=run(null,null,{shape}),code=host.code,guest=run(code,"join");
    run(code,"start",{},host.token);
    const game=rooms.get(code).game;
    game.stormPlan.splice(shape===9?-2:-3);
    game.round=game.stormPlan.at(-1).round+19;
    const before=rooms.get(code).revision;
    const after=run(code,"watch");
    assert.equal(after.revision,before+1);
    assert.equal(after.game.stormPlan.at(-1).right,-1);
    assert.equal(run(code,null,{},host.token).revision,after.revision);
    const last=game.stormPlan.at(-1).round;
    game.round=last-1;
    game.players[1].hp=1;
    for(const player of [host,guest])run(code,"action",{step:game.steps,action:{type:"pass"}},player.token);
    for(const snapshot of [run(code,"watch"),run(code,null,{},host.token),run(code,null,{},guest.token)]){
      assert.equal(snapshot.game.round,last);
      assert.equal(snapshot.game.winner,0);
      assert.deepEqual(snapshot.game.players.map(p=>p.hp),[2,0]);
      assert.equal(snapshot.deadline,null);
    }
  }
});
