const { test } = require("node:test");
const assert = require("node:assert/strict");
const E = require("../docs/engine.js");

function blank() {
  const s = E.createGame(8, 6, "local");
  for (const t of s.tiles) t.type = "empty";
  E.tileAt(s, 4, 3).type = "bow";
  return s;
}

test("four covered-board corners, one step, blocked terrain and blast recovery", () => {
  const s = blank();
  assert.deepEqual(
    s.players.map((p) => [p.x, p.y, p.hp]),
    [
      [0, 0, 3],
      [7, 0, 3],
      [7, 5, 3],
      [0, 5, 3],
    ],
  );
  assert.equal(s.tiles.filter((t) => t.revealed).length, 4);
  const move = (x, y) => E.action(s, { type: "move", x, y });
  assert.equal(move(1, 1).ok, false);
  assert.equal(s.steps, 0);
  const rock = E.tileAt(s, 1, 0);
  rock.type = "rock";
  assert.equal(move(1, 0).effect, "rock");
  assert.equal(rock.revealed, true);
  assert.equal(s.players[0].x, 0);
  assert.equal(s.turn, 1);
  for (let i = 0; i < 3; i++) E.action(s, { type: "pass" });
  assert.equal(move(1, 0).ok, false);
  assert.equal(s.turn, 0);
  s.players[0].items.bomb = 1;
  assert.equal(
    E.action(s, { type: "item", item: "bomb", x: 2, y: 0 }).ok,
    true,
  );
  assert.equal(rock.type, "empty");
  assert.equal(s.players[0].hp, 3);
  assert.equal(s.players[0].items.bomb, 0);
});

test("weapon acquisition, equip without spending a turn, distance and line of sight", () => {
  const s = blank(),
    p = s.players[0],
    target = s.players[1];
  E.tileAt(s, 1, 0).type = "bow";
  E.action(s, { type: "move", x: 1, y: 0 });
  assert.equal(p.weapon, "bow");
  s.turn = 0;
  target.x = 5;
  p.weapons.push("sword");
  E.action(s, { type: "equip", weapon: "sword" });
  assert.equal(s.turn, 0);
  assert.equal(E.canAttack(s, p, target), false);
  E.action(s, { type: "equip", weapon: "bow" });
  const t = E.tileAt(s, 3, 0);
  t.type = "rock";
  t.revealed = true;
  assert.equal(E.canAttack(s, p, target), true);
  assert.equal(E.action(s, { type: "attack", target: target.id }).ok, true);
  assert.equal(target.hp, 2);
  target.x = 6;
  assert.equal(E.canAttack(s, p, target), false);
});

test("a targeted attack uses exactly the weapon selected in the pack", () => {
  const state=blank(),[player,target]=state.players;
  player.weapons=["bow","bow","sword"];player.weapon="sword";target.x=4;
  for(const weapon of ["sword","spear"]){
    assert.equal(E.action(state,{type:"attack",weapon,target:target.id}).ok,false);
    assert.equal(state.steps,0);assert.equal(player.weapon,"sword");
  }
  assert.equal(E.canAttack(state,player,target,"bow"),true);
  assert.equal(E.action(state,{type:"attack",weapon:"bow",target:target.id}).ok,true);
  assert.deepEqual(player.weapons,["bow","sword"]);assert.equal(target.hp,2);
});

test("fruit increases capacity, potions respect capacity and preserve full-health inventory", () => {
  const s = blank(),
    p = s.players[0];
  assert.equal(E.action(s, { type: "item", item: "potion" }).ok, false);
  E.tileAt(s, 1, 0).type = "heart";
  E.action(s, { type: "move", x: 1, y: 0 });
  assert.deepEqual([p.hp, p.maxHp, p.items.potion], [4, 4, 1]);
  s.turn = 0;
  p.hp = 3;
  E.action(s, { type: "item", item: "potion" });
  assert.deepEqual([p.hp, p.maxHp, p.items.potion], [4, 4, 0]);
});

test("a blast resolves all damage including friendly fire before awarding victory", () => {
  const s = blank();
  const [a, b, c, d] = s.players;
  c.hp = d.hp = 0;
  c.alive = d.alive = false;
  a.hp = b.hp = 2;
  a.items.bomb = 1;
  b.x = 1;
  b.y = 0;
  E.action(s, { type: "item", item: "bomb", x: 0, y: 0 });
  assert.equal(s.over, true);
  assert.equal(s.winner, null);
  assert.equal(E.action(s, { type: "pass" }).ok, false);
  const next = blank();
  next.players[2].alive = next.players[3].alive = false;
  next.players[1].x = 1;
  next.players[1].hp = 1;
  next.players[0].weapons = ["sword"];
  next.players[0].weapon = "sword";
  E.action(next, { type: "attack", target: 1 });
  assert.equal(next.winner, 0);
});

test("seeded full games on different sizes reach results and survive save/restore", () => {
  for (let seed = 1; seed <= 30; seed++) {
    let n = seed;
    const random = () =>
      (n = (Math.imul(1664525, n) + 1013904223) >>> 0) / 4294967296;
    const s = E.createGame(
      [6, 16, 24][seed % 3],
      [6, 12, 18][seed % 3],
      "solo",
      random,
    );
    while (!s.over && s.steps < 900) {
      assert.equal(E.action(s, E.aiAction(s, random)).ok, true);
    }
    assert.ok(s.over, "seed " + seed);
    assert.ok(E.validSave(JSON.parse(JSON.stringify(s))));
  }
});

test("all covered cells have loot, traps or stone, even where the generator opens a corridor", () => {
  const ordinary = E.createGame();
  assert.deepEqual([ordinary.width, ordinary.height], [16, 12]);
  for (const rng of [() => 0, () => 0.999, Math.random]) {
    const s = E.createGame(24, 18, "solo", rng);
    assert.equal(s.tiles.filter((t) => !t.revealed).length, 428);
    for (const t of s.tiles.filter((t) => !t.revealed))
      assert.ok(
        E.WEAPONS[t.type] ||
          [
            "rock",
            "trap",
            "bomb",
            "medkit",
            "heart",
            "potion",
            "shield",
            "scan",
            "teleport",
            "jump",
          ].includes(t.type),
      );
    for (const p of s.players) {
      assert.deepEqual(
        [p.weapon, p.weapons.length, p.items.bomb],
        [null, 0, 0],
      );
      assert.ok(
        E.neighbors(s, p).some((n) => E.WEAPONS[E.tileAt(s, n.x, n.y).type]),
      );
    }
  }
});

test("empty hands cannot attack, duplicates stack and valid attacks spend exactly one copy", () => {
  const s = blank(),
    p = s.players[0],
    q = s.players[1];
  q.x = 1;
  assert.equal(E.action(s, { type: "attack", target: q.id }).ok, false);
  assert.equal(s.steps, 0);
  q.x = 4;
  for (const x of [1, 2]) {
    E.tileAt(s, x, 0).type = "sword";
    s.turn = 0;
    E.action(s, { type: "move", x, y: 0 });
  }
  s.turn = 0;
  assert.equal(E.action(s, { type: "attack", target: q.id }).ok, false);
  assert.deepEqual(p.weapons, ["sword", "sword"]);
  q.x = 3;
  q.hp = q.maxHp = 5;
  E.action(s, { type: "attack", target: q.id });
  assert.deepEqual(p.weapons, ["sword"]);
  assert.equal(q.hp, 3);
  const restored = E.restoreGame(JSON.parse(JSON.stringify(s)));
  restored.turn = 0;
  E.action(restored, { type: "attack", target: q.id });
  assert.equal(restored.players[0].weapon, null);
  assert.deepEqual(restored.players[0].weapons, []);
  restored.turn = 0;
  assert.equal(E.action(restored, { type: "attack", target: q.id }).ok, false);
});

test("all weapons hit every offset within their step distance, including across blockers", () => {
  const s = blank(),
    [p, q] = s.players;
  p.weapons = Object.keys(E.WEAPONS);
  Object.assign(E.tileAt(s, 1, 1), { revealed: true, type: "rock" });
  Object.assign(p, { x: 3, y: 3 });
  Object.assign(s.players[2], { x: 2, y: 3 });
  for (const [key, w] of Object.entries(E.WEAPONS)) {
    p.weapon = key;
    for (const tile of s.tiles) {
      Object.assign(q, { x: tile.x, y: tile.y });
      const d = Math.abs(p.x - q.x) + Math.abs(p.y - q.y);
      assert.equal(E.canAttack(s, p, q), d > 0 && d <= w.range, key);
    }
  }
  p.weapon = "hammer";
  q.x = 4;
  q.y = 3;
  q.armor = 2;
  E.action(s, { type: "attack", target: q.id });
  assert.deepEqual([q.hp, q.armor], [1, 2]);
});

test("teleport accepts only explored empty unoccupied ground up to four steps away", () => {
  const s = blank(),
    p = s.players[0],
    target = (x, y) => E.action(s, { type: "item", item: "teleport", x, y });
  E.tileAt(s, 1, 0).type = "teleport";
  E.action(s, { type: "move", x: 1, y: 0 });
  s.turn = 0;
  const t = E.tileAt(s, 3, 2);
  for (const [revealed, type] of [
    [false, "empty"],
    [true, "rock"],
    [true, "potion"],
  ]) {
    Object.assign(t, { revealed, type });
    assert.equal(target(3, 2).ok, false);
  }
  t.type = "empty";
  Object.assign(s.players[1], { x: 3, y: 2 });
  assert.equal(target(3, 2).ok, false);
  s.players[1].x = 7;
  E.tileAt(s, 5, 2).revealed = true;
  assert.equal(target(5, 2).ok, false);
  assert.equal(target(1, 0).ok, false);
  assert.equal(p.items.teleport, 1);
  assert.equal(s.steps, 1);
  assert.ok(target(3, 2).ok);
  assert.deepEqual([p.x, p.y, p.items.teleport, s.steps], [3, 2, 0, 2]);
});

test("jump crosses an untouched middle tile, resolves only the landing card, and costs one use", () => {
  const s = blank(),
    p = s.players[0],
    jump = (x, y) => E.action(s, { type: "item", item: "jump", x, y });
  E.tileAt(s, 1, 0).type = "jump";
  E.action(s, { type: "move", x: 1, y: 0 });
  s.turn = 0;
  const middle = E.tileAt(s, 2, 0);
  Object.assign(middle, { revealed: true, type: "rock" });
  const end = E.tileAt(s, 3, 0);
  Object.assign(end, { revealed: true, type: "rock" });
  assert.equal(jump(3, 0).ok, false);
  assert.equal(jump(2, 1).ok, false);
  assert.equal(jump(-1, 0).ok, false);
  end.type = "bow";
  end.revealed = false;
  Object.assign(s.players[1], { x: 3, y: 0 });
  assert.equal(jump(3, 0).ok, false);
  s.players[1].x = 7;
  assert.ok(jump(3, 0).ok);
  assert.deepEqual(
    [p.x, p.weapon, p.items.jump, middle.type, end.revealed],
    [3, "bow", 0, "rock", true],
  );
  s.turn = 0;
  p.items.jump = 1;
  const untouched = E.tileAt(s, 3, 1);
  untouched.type = "heart";
  E.tileAt(s, 3, 2).type = "rock";
  assert.ok(jump(3, 2).ok);
  assert.equal(p.y, 0);
  assert.equal(p.items.jump, 0);
  assert.equal(untouched.revealed, false);
  assert.equal(E.tileAt(s, 3, 2).revealed, true);
});

test("two bombs allow exactly two throws, including after restoring a save", () => {
  const s = blank(),
    p = s.players[0];
  p.items.bomb = 2;
  const throwAt = (state, x) =>
    E.action(state, { type: "item", item: "bomb", x, y: 0 });
  assert.equal(throwAt(s, 4).ok, false);
  assert.equal(p.items.bomb, 2);
  assert.ok(throwAt(s, 3).ok);
  assert.equal(p.items.bomb, 1);
  const resumed = E.restoreGame(JSON.parse(JSON.stringify(s)));
  resumed.turn = 0;
  assert.ok(throwAt(resumed, 3).ok);
  resumed.turn = 0;
  assert.equal(throwAt(resumed, 3).ok, false);
  assert.equal(resumed.steps, 2);
});

test("old saves keep positions and explored cells, replace blank cards, and remove the free attack", () => {
  const s = blank();
  s.version = 1;
  s.steps = 1;
  s.players[0].weapons = ["fist", "bow"];
  s.players[0].weapon = "fist";
  s.players[1].weapons = ["fist"];
  s.players[1].weapon = "fist";
  assert.ok(E.restoreGame(s));
  assert.deepEqual(s.players[0].weapons, ["bow"]);
  assert.equal(s.players[1].weapon, null);
  assert.equal(s.tiles[0].type, "empty");
  assert.ok(
    s.tiles.filter((t) => !t.revealed).every((t) => t.type !== "empty"),
  );
});

test("polygon spawns, saved games, map boundaries and final zone",()=>{
  for(const sides of [5,6,7,8]){
    const s=E.createGame(13,10,"local",Math.random,sides);
    assert.equal(s.sides,sides);assert.equal(s.players.length,sides);
    assert.equal(new Set(s.players.map(p=>p.x+","+p.y)).size,sides);
    assert.ok(E.restoreGame(JSON.parse(JSON.stringify(s))));
    const outside=s.tiles.find(t=>t.type==="void"),first=s.players[0];
    assert.equal(E.tileAt(s,outside.x,outside.y),null);
    for(const kind of ["move","jump","teleport"])assert.equal(E.canLand(s,first,outside,kind),false);
    first.items.bomb=1;assert.equal(E.action(s,{type:"item",item:"bomb",x:outside.x,y:outside.y}).ok,false);
    const reachable=new Set(),queue=[E.tileAt(s,first.x,first.y)];reachable.add(queue[0]);
    for(let i=0;i<queue.length;i++)for(const n of E.neighbors(s,queue[i])){
      const t=E.tileAt(s,n.x,n.y);
      if(t.type!=="rock"&&!reachable.has(t)){reachable.add(t);queue.push(t);}
    }
    assert.ok(s.players.every(p=>reachable.has(E.tileAt(s,p.x,p.y))));
    assert.ok(queue.some(t=>E.zoneDistance(s.stormPlan.at(-2),t,s)===0));
    for(let i=0;i<sides;i++){assert.equal(s.turn,i);E.action(s,{type:"pass"});}
    assert.equal(s.round,2);
  }
  assert.equal(E.createGame(16,12,"local",Math.random,8,"5").sides,5);
});

test("cube tiles have four reciprocal neighbors and surface range across folded edges",()=>{
  const s=E.createGame(null,null,"local",Math.random,8,9),n=s.width/3;
  assert.equal(s.tiles.length,6*n*n);
  for(const t of s.tiles){
    const edges=E.neighbors(s,t);
    assert.equal(new Set(edges.map(q=>q.y*s.width+q.x)).size,4);
    for(const q of edges){
      assert.equal(E.distance(t,q,s),1);
      assert.ok(E.neighbors(s,q).some(v=>v.x===t.x&&v.y===t.y));
    }
  }
  const p=s.players[0],other=s.players[1];
  Object.assign(p,{x:1,y:0,weapons:["sword"],weapon:"sword"});
  const landing=E.step(s,p,0,-1),jump=E.step(s,p,0,-1,2);
  assert.equal(landing.y,2*n-1);
  Object.assign(other,landing);
  assert.ok(E.canAttack(s,p,other));
  const tile=E.tileAt(s,jump.x,jump.y);tile.type="empty";
  assert.ok(E.canLand(s,p,tile,"jump"));
  assert.ok(E.restoreGame(JSON.parse(JSON.stringify(s))));
});
