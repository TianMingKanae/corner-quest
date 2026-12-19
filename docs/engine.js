(function (root) {
  "use strict";
  const WEAPONS = {
    sword: {
      name: "鐵劍",
      damage: 2,
      range: 1,
      icon: "sword",
    },
    bow: {
      name: "獵人長弓",
      damage: 1,
      range: 4,
      icon: "bow",
    },
    spear: {
      name: "長矛",
      damage: 2,
      range: 2,
      icon: "spear",
    },
    axe: {
      name: "戰斧",
      damage: 3,
      range: 1,
      icon: "axe",
    },
    crossbow: {
      name: "手弩",
      damage: 2,
      range: 3,
      icon: "crossbow",
    },
    wand: {
      name: "星辰法杖",
      damage: 1,
      range: 3,
      icon: "wand",
    },
    dart: {
      name: "十字飛鏢",
      icon: "dart",
      damage: 1,
      range: 4,
    },
    ring: { name: "迴旋刃", icon: "ring", damage: 2, range: 2 },
    hammer: {
      name: "破甲錘",
      icon: "hammer",
      damage: 2,
      range: 1,
      pierce: true,
    },
    fire: { name: "火焰短杖", icon: "fire", damage: 2, range: 2 },
    arbalest: {
      name: "攻城重弩",
      icon: "crossbow",
      damage: 3,
      range: 4,
    },
    longbow: {
      name: "哨兵長弓",
      icon: "bow",
      damage: 2,
      range: 6,
    },
  };
  const TELEPORT_RANGE = 4;
  const ITEMS = {
    teleport: {
      name: "傳送",
      icon: "teleport",
      desc: "傳送到 4 格內已翻開、無人無物的空地",
    },
    jump: {
      name: "跳步",
      icon: "jump",
      desc: "向上下左右跳兩格，可越過石頭，只翻落點",
    },
    rock: { name: "石頭", icon: "rock", desc: "無法通行。可跳過或用炸彈清除。" },
    empty: { name: "空地", icon: "leaf" },
    potion: { name: "生命藥水", icon: "potion", desc: "回復 2 格生命" },
    medkit: { name: "醫療包", icon: "medkit", desc: "回復全部生命" },
    heart: {
      name: "生命果實",
      icon: "heart",
      desc: "生命上限 +1，並回復 1 血",
    },
    bomb: {
      name: "炸彈",
      icon: "bomb",
      desc: "每顆投一次，射程 3 格，十字範圍傷害 2",
    },
    shield: { name: "護盾", icon: "shield", desc: "立即獲得 2 點護甲" },
    scan: { name: "偵察卷軸", icon: "scan", desc: "翻開周圍 2 格卡片" },
    trap: { name: "尖刺陷阱", icon: "trap", desc: "踩中損失 1 血" },
  };
  const NAMES = ["苔原旅人", "落日遊俠", "暮色術士", "晴空獵手", "赤岩衛士", "銀霜先知", "琥珀行商", "夜影斥候"];
  const COLORS = ["#277764", "#cf794c", "#8a72b3", "#548ba7", "#ae404c", "#467b91", "#956719", "#614c89"];
  // Atlas faces are front, right, back, left, top and bottom. Each signed
  // axis gives the world direction of local right, down and outward.
  const cubeAxes=[[1,2,3],[-3,2,1],[-1,2,-3],[3,2,-1],[1,3,-2],[1,-3,2]];
  const cubeCache=new Map();
  function cubeGraph(n){
    if(cubeCache.has(n))return cubeCache.get(n);
    const points=[],byPosition=new Map(),edges=[],rows=new Map();
    for(const [face,axes] of cubeAxes.entries()){
      for(let v=0;v<n;v++)for(let u=0;u<n;u++){
        const x=(face%3)*n+u,y=Math.floor(face/3)*n+v,id=y*3*n+x;
        const pos=[0,0,0],values=[2*u+1-n,2*v+1-n,n];
        axes.forEach((axis,i)=>{pos[Math.abs(axis)-1]=Math.sign(axis)*values[i];});
        points[id]={x,y,pos,axes};byPosition.set(pos.join(),id);
      }
    }
    for(const [id,{pos,axes}] of points.entries()){
      edges[id]=[-axes[1],axes[0],axes[1],-axes[0]].map(axis=>{
        const target=pos.slice(),i=Math.abs(axis)-1;
        target[i]+=2*Math.sign(axis);
        if(Math.abs(target[i])>n){
          target[i]-=Math.sign(axis);
          target[Math.abs(axes[2])-1]-=Math.sign(axes[2]);
        }
        return byPosition.get(target.join());
      });
    }
    const graph={points,edges,rows};cubeCache.set(n,graph);return graph;
  }
  function distance(a,b,s){
    if(s?.sides!==9)return Math.abs(a.x-b.x)+Math.abs(a.y-b.y);
    const {edges,rows}=cubeGraph(s.width/3),from=a.y*s.width+a.x;
    if(!rows.has(from)){
      const row=new Int16Array(edges.length).fill(-1),queue=[from];row[from]=0;
      for(let i=0;i<queue.length;i++)for(const next of edges[queue[i]])if(row[next]<0){
        row[next]=row[queue[i]]+1;queue.push(next);
      }
      rows.set(from,row);
    }
    return rows.get(from)[b.y*s.width+b.x];
  }
  function step(s,p,dx,dy,steps=1){
    if(s.sides!==9)return {x:p.x+dx*steps,y:p.y+dy*steps};
    const graph=cubeGraph(s.width/3);
    let id=p.y*s.width+p.x,dir=dx>0?1:dx<0?3:dy>0?2:0;
    for(let i=0;i<steps;i++){
      const next=graph.edges[id][dir];
      dir=(graph.edges[next].indexOf(id)+2)%4;id=next;
    }
    const {x,y}=graph.points[id];return {x,y};
  }
  const inside = (s, x, y) =>
    Number.isInteger(x) &&
    Number.isInteger(y) &&
    x >= 0 &&
    y >= 0 &&
    x < s.width &&
    y < s.height && s.tiles[y*s.width+x].type !== "void";
  const tileAt = (s, x, y) =>
    inside(s, x, y) ? s.tiles[y * s.width + x] : null;
  const occupant = (s, x, y) =>
    s.players.find((p) => p.alive && p.x === x && p.y === y);
  const current = (s) => s.players[s.turn];
  const neighbors = (s, p) => s.sides===9 ? [[0,-1],[1,0],[0,1],[-1,0]].map(([dx,dy])=>step(s,p,dx,dy)) :
    [
      [p.x, p.y - 1],
      [p.x + 1, p.y],
      [p.x, p.y + 1],
      [p.x - 1, p.y],
    ]
      .filter(([x, y]) => inside(s, x, y))
      .map(([x, y]) => ({ x, y }));
  const log = (s, text, kind = "normal", playerId = null) => {
    s.logs.unshift({ text, kind, round: s.round, playerId, at:Date.now() });
    s.logs = s.logs.slice(0, 70);
  };
  const BOARD = { width: 16, height: 12, maxWidth: 26, maxHeight: 22 };
  const deck = [
    ["rock", 18],
    ["sword", 6],
    ["bow", 5],
    ["spear", 5],
    ["axe", 3],
    ["crossbow", 4],
    ["wand", 4],
    ["dart", 4],
    ["ring", 4],
    ["hammer", 3],
    ["fire", 4],
    ["arbalest", 3],
    ["longbow", 3],
    ["potion", 10],
    ["medkit", 3],
    ["heart", 7],
    ["bomb", 7],
    ["shield", 4],
    ["scan", 3],
    ["jump", 6],
    ["teleport", 5],
  ];
  const totalWeight = deck.reduce((sum, [, weight]) => sum + weight, 0);
  function drawCard(rng) {
    let roll = rng() * totalWeight;
    for (const [type, weight] of deck) {
      roll -= weight;
      if (roll < 0) return type;
    }
    return "sword";
  }
  const rangeLabel = (w) =>
    "射程 " + w.range + " 格" + (w.pierce ? " · 穿甲" : "");
  function seedMobilityCards(s, rng) {
    for (const kind of ["jump", "teleport"]) {
      if (s.tiles.some((t) => t.type === kind)) continue;
      const eligible = s.tiles.filter(
        (t) =>
          !t.revealed &&
          t.type !== "jump" &&
          t.type !== "teleport" &&
          !s.players.some((p) => distance(t, p,s) <= 1) &&
          t.type !== "rock",
      );
      if (eligible.length)
        eligible[Math.floor(rng() * eligible.length)].type = kind;
    }
  }
  const MAX_PLAYERS = 8;
  const SHAPES = {4:"長方形",5:"五邊形",6:"六邊形",7:"七邊形",8:"八邊形",9:"立體探險"};
  function polygonVertices(width,height,sides){
    const vertices=Array.from({length:sides},(_,i)=>{
      const angle=2*Math.PI*i/sides-Math.PI/2+(sides%2===0?Math.PI/sides:0);
      return {x:Math.cos(angle),y:Math.sin(angle)};
    });
    for(const [axis,size] of [["x",width],["y",height]]){
      const values=vertices.map(v=>v[axis]),min=Math.min(...values),max=Math.max(...values);
      for(const v of vertices)v[axis]=(v[axis]-min)*size/(max-min);
    }
    return vertices;
  }
  function inPolygon(vertices,x,y){
    return vertices.every((a,i)=>{
      const b=vertices[(i+1)%vertices.length];
      return (b.x-a.x)*(y-a.y)-(b.y-a.y)*(x-a.x)>=-1e-8;
    });
  }
  function mapSides(count,shape){
    return Object.hasOwn(SHAPES,shape)?Number(shape):Math.max(4,count);
  }
  // Keep the four-player board's 48 playable squares per seat even when the outline cuts off corners.
  function recommendedSize(count,shape="auto"){
    count=Math.min(MAX_PLAYERS,Math.max(2,Math.trunc(count)||4));
    const sides=mapSides(count,shape),target=count*48;
    if(sides===9){const n=Math.ceil(Math.sqrt(target/6));return {width:3*n,height:2*n};}
    for(let width=BOARD.width;width<=BOARD.maxWidth;width++){
      const height=Math.ceil(width*.75);
      const vertices=sides===4?null:polygonVertices(width,height,sides);
      let playable=0;
      for(let y=0;y<height;y++)for(let x=0;x<width;x++)
        if(!vertices||inPolygon(vertices,x+.5,y+.5))playable++;
      if(playable>=target)return {width,height};
    }
    return {width:BOARD.maxWidth,height:BOARD.maxHeight};
  }
  // Claim nearby squares by walking distance so two seats never count the same starting supply.
  function stockStartingWeapons(s,rng){
    const queue=s.players.map(p=>({tile:tileAt(s,p.x,p.y),seat:p.id,steps:0}));
    const claimed=new Set(queue.map(v=>v.tile)),regions=s.players.map(()=>[]);
    for(let i=0;i<queue.length;i++){
      const {tile,seat,steps}=queue[i];
      if(steps===4)continue;
      for(const n of neighbors(s,tile)){
        const t=tileAt(s,n.x,n.y);
        if(t.type==="rock"||claimed.has(t))continue;
        claimed.add(t);regions[seat].push(t);queue.push({tile:t,seat,steps:steps+1});
      }
    }
    const kinds=Object.keys(WEAPONS);
    for(const region of regions){
      let need=3-region.filter(t=>WEAPONS[t.type]).length;
      for(const t of region){
        if(need<=0)break;
        if(WEAPONS[t.type]||t.type==="jump"||t.type==="teleport")continue;
        t.type=kinds[Math.floor(rng()*kinds.length)];need--;
      }
    }
  }
  function startingTiles(tiles,width,height,vertices,count){
    if(!vertices && count<=4){
      const corners=[[0,0],[width-1,0],[width-1,height-1],[0,height-1]];
      return count===2?[corners[0],corners[2]]:corners.slice(0,count);
    }
    const playable=tiles.filter(t=>t.type!=="void"),used=new Set(),seats=[];
    for(let i=0;i<count;i++){
      const angle=2*Math.PI*i/count-Math.PI/2;
      const target=vertices?.length===count?vertices[i]:
        {x:width*(.5+.72*Math.cos(angle)),y:height*(.5+.72*Math.sin(angle))};
      const cost=t=>((t.x+.5-target.x)/width)**2+((t.y+.5-target.y)/height)**2;
      const seat=playable.filter(t=>!used.has(t)).reduce((a,b)=>cost(a)<=cost(b)?a:b);
      used.add(seat);seats.push([seat.x,seat.y]);
    }
    return seats;
  }
  function cubeSeats(width,count){
    const n=width/3,seats=[[Math.floor(n/2),Math.floor(n/2)]],s={width,sides:9};
    while(seats.length<count){
      let best=-1,seat;
      for(const {x,y} of cubeGraph(n).points){
        const score=Math.min(...seats.map(([sx,sy])=>distance({x,y},{x:sx,y:sy},s)));
        if(score>best){best=score;seat=[x,y];}
      }
      seats.push(seat);
    }
    return seats;
  }
  function createGame(
    width,
    height,
    mode = "solo",
    rng = Math.random,
    playerCount = 4,
    shape = "auto",
  ) {
    const count=Math.max(2,Math.min(MAX_PLAYERS,Math.trunc(playerCount)||4));
    if(width==null || height==null){
      const size=recommendedSize(count,shape);width??=size.width;height??=size.height;
    }
    width = Math.max(
      6,
      Math.min(BOARD.maxWidth, Math.round(Number(width) || BOARD.width)),
    );
    height = Math.max(
      6,
      Math.min(BOARD.maxHeight, Math.round(Number(height) || BOARD.height)),
    );
    const sides=mapSides(count,shape);
    if(sides===9){const n=Math.max(3,Math.min(8,Math.round(Math.min(width/3,height/2))));width=3*n;height=2*n;}
    const vertices=sides===4||sides===9?null:polygonVertices(width,height,sides);
    const tiles=Array.from({length:width*height},(_,i)=>{
      const x=i%width,y=Math.floor(i/width),outside=vertices&&!inPolygon(vertices,x+.5,y+.5);
      return {x,y,type:outside?"void":drawCard(rng),revealed:!!outside};
    });
    const seats=sides===9?cubeSeats(width,count):startingTiles(tiles,width,height,vertices,count);
    const s = {
      version: 3, sides,
      width,
      height,
      mode: ["online","local"].includes(mode)?mode:"solo",
      tiles,
      players: seats.map(([x, y], i) => ({
        id: i,
        name: NAMES[i],
        color: COLORS[i],
        x,
        y,
        hp: 3,
        maxHp: 3,
        armor: 0,
        alive: true,
        weapons: [],
        weapon: null,
        items: { potion: 1, bomb: 0, medkit: 0, scan: 0, teleport: 0, jump: 0 },
        kills: 0,
      })),
      turn: 0,
      round: 1,
      steps: 0,
      logs: [],
      winner: null,
      over: false,
    };
    for (const p of s.players) {
      const t = tileAt(s, p.x, p.y);
      t.type = "empty";
      t.revealed = true;
      for (const n of neighbors(s, p)) {
        if (tileAt(s, n.x, n.y).type === "rock")
          tileAt(s, n.x, n.y).type = "potion";
      }
      const exits = neighbors(s, p).filter(n=>!occupant(s,n.x,n.y)).map((n) => tileAt(s, n.x, n.y));
      if (exits.length && !exits.some((t) => WEAPONS[t.type])) {
        const kinds = Object.keys(WEAPONS);
        exits[Math.floor(rng() * exits.length)].type =
          kinds[Math.floor(rng() * kinds.length)];
      }
    }
    // Keep a route between all starting positions, even after bombs run out.
    const reached = new Set();
    function flood(start) {
      const queue = [start];
      reached.add(start);
      for (let i = 0; i < queue.length; i++)
        for (const n of neighbors(s, queue[i])) {
          const next = tileAt(s, n.x, n.y);
          if (next.type !== "rock" && !reached.has(next)) {
            reached.add(next);
            queue.push(next);
          }
        }
    }
    flood(tileAt(s,s.players[0].x,s.players[0].y));
    for (const player of s.players) {
      const start = tileAt(s, player.x, player.y);
      if (reached.has(start)) continue;
      // Find a corridor that stays on the map, including at sloped edges.
      const paths=new Map([[start,null]]),queue=[start];
      let end;
      for(let i=0;i<queue.length&&!end;i++){
        for(const n of neighbors(s,queue[i])){
          const tile=tileAt(s,n.x,n.y);
          if(paths.has(tile))continue;
          paths.set(tile,queue[i]);
          if(reached.has(tile)){end=tile;break;}
          queue.push(tile);
        }
      }
      for(let t=end;t;t=paths.get(t))if(t.type==="rock")t.type="shield";
      flood(start);
    }
    seedMobilityCards(s, rng);
    stockStartingWeapons(s,rng);
    // Keep weapons, mobility guarantees and the first step from each spawn intact.
    const hidden=s.tiles.filter(t=>!t.revealed);
    const pool=hidden.filter(t=>!WEAPONS[t.type] && !["rock","bomb","jump","teleport"].includes(t.type)
      && s.players.every(p=>distance(p,t,s)>1));
    for(let n=Math.min(pool.length,Math.max(1,Math.round(hidden.length*.02)));n>0;n--){
      pool.splice(Math.floor(rng()*pool.length),1)[0].type="trap";
    }
    s.stormPlan=planStorm(s,rng);
    completeStorm(s);
    log(s, count+" 位冒險者已抵達。翻開第一張卡吧！", "discovery");
    return s;
  }
  function inWeaponRange(p, t, weapon=p.weapon,s) {
    const w = WEAPONS[weapon];
    if (!w || !p.weapons.includes(weapon)) return false;
    const d = distance(p, t,s);
    return d > 0 && d <= w.range;
  }
  function allied(a,b){return a.team!=null && a.team===b.team;}
  function lastSide(alive){return alive.length<=1 || alive.every(p=>allied(p,alive[0]));}
  function teamLabel(team){return "隊伍 "+String.fromCharCode(65+team);}
  function victory(p){return p.team==null?p.name:teamLabel(p.team);}
  function canAttack(s, p, target, weapon=p.weapon) {
    return (
      p.alive && target.alive && target.id !== p.id && !allied(p,target) && inWeaponRange(p, target,weapon,s)
    );
  }
  function canLand(s, p, t, mode) {
    if (!t || t.type==="void" || occupant(s, t.x, t.y)) return false;
    const d = distance(p, t,s);
    if (mode === "teleport")
      return d > 0 && d <= TELEPORT_RANGE && t.revealed && t.type === "empty";
    if (t.revealed && t.type === "rock") return false;
    if (mode === "jump") return d === 2 && (s.sides===9 ? [[0,-1],[1,0],[0,1],[-1,0]].some(([dx,dy])=>{const q=step(s,p,dx,dy,2);return q.x===t.x&&q.y===t.y;}) : t.x === p.x || t.y === p.y);
    return mode === "move" && d === 1;
  }
  // A surface diagonal is shared by two adjacent cardinal neighbours.
  // This also folds correctly across a cube edge without using the flat net.
  function scatter(s,p,rng){
    const bag=p.weapons.splice(0);
    p.weapon=null;
    for(const key of Object.keys(p.items)){
      for(let n=0;n<Math.min(p.items[key],s.tiles.length+1);n++)bag.push(key);
      p.items[key]=0;
    }
    if(!bag.length)return;
    const origin=tileAt(s,p.x,p.y),near=new Set([origin]);
    if(s.sides===9){
      const ring=neighbors(s,p);
      for(let i=0;i<4;i++){
        const a=ring[i],b=ring[(i+1)%4];
        near.add(tileAt(s,a.x,a.y));
        for(const t of neighbors(s,a))if(distance(t,b,s)===1)near.add(tileAt(s,t.x,t.y));
      }
    }else{
      for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)near.add(tileAt(s,p.x+dx,p.y+dy));
    }
    const cells=[...near].filter(t=>t && t.type!=="rock" && t.type!=="trap" && !occupant(s,t.x,t.y));
    if(!cells.length)return;
    function shuffle(list){
      for(let i=list.length-1;i>0;i--){
        const j=Math.floor(rng()*(i+1));
        [list[i],list[j]]=[list[j],list[i]];
      }
    }
    shuffle(bag);shuffle(cells);
    const count=Math.min(9,bag.length);
    for(let i=0;i<count;i++){
      const t=cells[i%cells.length];
      if(t.type!=="empty")(t.extra??=[]).push(t.type);
      t.type=bag[i];t.revealed=true;t.dropped=true;
    }
    log(s,p.name+" 掉落 "+count+" 件裝備。","discovery",p.id);
  }
  function hurt(s, p, damage, source, pierce = false, rng = Math.random) {
    const absorbed = pierce ? 0 : Math.min(p.armor, damage);
    p.armor -= absorbed;
    p.hp = Math.max(0, p.hp - damage + absorbed);
    if (absorbed) log(s, `${p.name} 的護盾吸收 ${absorbed} 點傷害。`, "normal", p.id);
    if (p.hp === 0) {
      p.alive = false;
      scatter(s,p,rng);
      if (source && source.id !== p.id) source.kills++;
      log(s, `${p.name} 已被淘汰。`, "danger", p.id);
    }
  }
  function pickup(s, p, t, rng) {
    const contents=[t.type,...(t.extra||[])];
    t.type="empty";delete t.extra;delete t.dropped;
    for(const type of contents)collect(s,p,type,rng);
  }
  function collect(s,p,type,rng){
    if (type === "empty" || type === "rock") return;
    if (WEAPONS[type]) {
      p.weapons.push(type);
      p.weapon = type;
      log(s, `${p.name} 找到了${WEAPONS[type].name}！`, "discovery", p.id);
    } else if (type === "heart") {
      p.maxHp = Math.min(8, p.maxHp + 1);
      p.hp = Math.min(p.maxHp, p.hp + 1);
      log(s, `${p.name} 吃下生命果實，生命 ${p.hp}/${p.maxHp}。`, "heal", p.id);
    } else if (type === "shield") {
      p.armor = Math.min(4, p.armor + 2);
      log(s, `${p.name} 獲得護盾，目前護甲 ${p.armor}。`, "discovery", p.id);
    } else if (type === "trap") {
      log(s, `${p.name} 踩中陷阱，受到 1 點傷害。`, "danger", p.id);
      hurt(s, p, 1, null, false, rng);
    } else {
      p.items[type] = (p.items[type] || 0) + 1;
      log(s, `${p.name} 拾取了${ITEMS[type].name}。`, "discovery", p.id);
    }
  }
  // Terrain affects the destination, never the countdown.
  function interval(stage,total){
    if(stage===1)return 10;
    return 4-Math.floor(4*(stage-1)/total);
  }
  function planStorm(s,rng){
    const bounds={left:0,right:s.width-1,top:0,bottom:s.height-1};
    // Choose a traversable destination in the same component as the spawns.
    const reachable=[tileAt(s,s.players[0].x,s.players[0].y)];
    const seen=new Set(reachable);
    for(let i=0;i<reachable.length;i++)for(const n of neighbors(s,reachable[i])){
      const t=tileAt(s,n.x,n.y);
      if(t.type!=="rock" && !seen.has(t)){seen.add(t);reachable.push(t);}
    }
    if(s.sides===9){
      const center=reachable[Math.floor(rng()*reachable.length)];
      const surface={x:center.x,y:center.y};
      const depths=s.tiles.map(t=>distance(surface,t,s)),max=Math.max(...depths);
      const plan=[{round:1,radius:max,...bounds}];
      s.cubeDepths=depths;
      for(let radius=max-1;radius>=1;radius--){
        plan.push({round:plan.at(-1).round+interval(plan.length,max-1),radius,...bounds});
      }
      return plan;
    }
    const interior=reachable.filter(t=>t.x>0&&t.y>0&&t.x<s.width-1&&t.y<s.height-1);
    const squares=interior.filter(t=>[[1,0],[0,1],[1,1]].every(([dx,dy])=>inside(s,t.x+dx,t.y+dy)));
    const choices=squares.length?squares:interior.length?interior:reachable;
    const center=choices[Math.floor(rng()*choices.length)];
    const left=Math.min(center.x,s.width-2),top=Math.min(center.y,s.height-2);
    const goal={left,right:left+1,top,bottom:top+1},plan=[{round:1,...bounds}];
    while(true){
      const edges=Object.keys(goal).filter(k=>bounds[k]!==goal[k]);
      if(!edges.length)break;
      const edge=edges[Math.floor(rng()*edges.length)];
      bounds[edge]+=Math.sign(goal[edge]-bounds[edge]);
      const round=plan.at(-1).round+interval(plan.length,s.width+s.height-4);
      plan.push({round,...bounds});
    }
    return plan;
  }
  // Extend both generated plans and ongoing pre-update matches. New plans
  // close one edge per round, leaving one reachable tile before total fog.
  function completeStorm(s) {
    const plan=s.stormPlan,last=plan?.at(-1);
    if(!last || last.right<0 || s.over)return false;
    let round=Math.max(s.round,last.round);
    if(last.radius!=null){
      plan.push({...last,round:++round,radius:0});
    }else{
      // The original planner anchors the square at a reachable tile.
      // Keep the longer axis of its previous shrink for the penultimate step.
      const {left,top}=last;
      const prior=plan.at(-2);
      const horizontal=prior && (prior.top!==top||prior.bottom!==last.bottom);
      plan.push({...last,round:++round,...(horizontal?{right:left}:{bottom:top})});
      plan.push({round:++round,left,top,right:left,bottom:top});
    }
    plan.push({round:++round,left:s.width,right:-1,top:s.height,bottom:-1});
    return true;
  }
  // Old saves without a plan use the original fixed schedule.
  function zone(s,round=s.round){
    if(s.stormPlan)return s.stormPlan.findLast(stage=>stage.round<=round)||s.stormPlan[0];
    const layer=round<8?0:1+Math.floor((round-8)/4);
    const maxX=Math.floor((s.width-1)/2),maxY=Math.floor((s.height-1)/2);
    if(layer>Math.max(maxX,maxY))return {left:s.width,right:-1,top:s.height,bottom:-1};
    const x=Math.min(layer,maxX),y=Math.min(layer,maxY);
    return {left:x,right:s.width-1-x,top:y,bottom:s.height-1-y};
  }
  function zoneDistance(bounds,t,s){
    if(bounds.right<0)return 1; // Equal danger everywhere, including on folded faces.
    if(bounds.radius!=null&&s?.cubeDepths)return Math.max(0,s.cubeDepths[t.y*s.width+t.x]-bounds.radius);
    return Math.max(0,bounds.left-t.x,t.x-bounds.right)+Math.max(0,bounds.top-t.y,t.y-bounds.bottom);
  }
  function randomizeMatch(s,rng=Math.random){
    function shuffle(values){
      for(let i=values.length-1;i>0;i--){
        const j=Math.floor(rng()*(i+1));[values[i],values[j]]=[values[j],values[i]];
      }
      return values;
    }
    const starts=shuffle(s.players.map(p=>({x:p.x,y:p.y})));
    s.players.forEach((p,i)=>Object.assign(p,starts[i]));
    s.turnOrder=shuffle(s.players.map(p=>p.id));s.turn=s.turnOrder[0];
  }
  function advanceTurn(s,rng=Math.random){
    do {
      const next=((s.turnOrder?s.turnOrder.indexOf(s.turn):s.turn)+1)%s.players.length;
      s.turn=s.turnOrder?s.turnOrder[next]:next;
      if(next===0){
        s.round++;
        if(s.round>=8){
          const bounds=zone(s),previous=zone(s,s.round-1);
          if(bounds.right<0 && previous.right>=0)log(s,"全圖進入霧區！每輪所有玩家失去 1 血。","danger");
          else if(["left","right","top","bottom","radius"].some(k=>bounds[k]!==previous[k]))log(s,"安全區縮小了！","danger");
          for(const p of s.players)if(p.alive&&zoneDistance(bounds,p,s)){
            p.hp=Math.max(0,p.hp-1);p.alive=p.hp>0;
            if(!p.alive)scatter(s,p,rng);
            log(s,p.name+(p.alive?" 在霧區失去 1 血。":" 在霧區被淘汰。"),"danger",p.id);
          }
          const alive=s.players.filter(p=>p.alive);
          if(lastSide(alive)){s.over=true;s.winner=alive[0]?.id??null;log(s,alive.length?victory(alive[0])+" 獲勝！":"霧區吞沒最後的玩家，本局平手。");return;}
        }
      }
    }while(!current(s).alive);
  }
  function finish(s,rng) {
    s.steps++;
    const alive = s.players.filter((p) => p.alive);
    if (lastSide(alive)) {
      s.over = true;
      s.winner = alive[0]?.id ?? null;
      log(
        s,
        alive.length
          ? victory(alive[0])+" 獲勝！"
          : "最後的爆炸讓所有人同歸於盡。",
        "discovery",
      );
      return;
    }
    advanceTurn(s,rng);
  }
  function action(s, a, rng=Math.random) {
    if (s.over) return { ok: false, message: "對局已結束，開始新的冒險吧。" };
    const p = current(s);
    let loot = null, flipped = false, attackCue = null;
    let message = "",
      effect = "move";
    if (a.type === "equip") {
      if (!p.weapons.includes(a.weapon) || !WEAPONS[a.weapon])
        return { ok: false, message: "還沒有這把武器。" };
      p.weapon = a.weapon;
      return {
        ok: true,
        effect: "equip",
        message: `已裝備${WEAPONS[a.weapon].name}`,
      };
    }
    const mobility =
      a.type === "item" && (a.item === "jump" || a.item === "teleport");
    if (a.type === "move" || mobility) {
      const kind = mobility ? a.item : "move",
        t = tileAt(s, a.x, a.y);
      if (mobility && !p.items[kind])
        return { ok: false, message: "背包裡沒有" + ITEMS[kind].name + "。" };
      if (!canLand(s, p, t, kind)) {
        const reason =
          kind === "teleport"
            ? ITEMS.teleport.desc
            : kind === "jump"
              ? ITEMS.jump.desc
              : "每次只能移動到上下左右相鄰的一格。";
        return {
          ok: false,
          message:
            t && occupant(s, t.x, t.y)
              ? "落點已有玩家。"
              : t?.revealed && t.type === "rock"
                ? "石頭上無法落腳。"
                : reason,
        };
      }
      if (mobility) {
        p.items[kind]--;
        log(
          s,
          p.name +
            " 使用" +
            ITEMS[kind].name +
            "，選擇 " +
            String.fromCharCode(65 + t.x) +
            (t.y + 1) +
            "。","normal",p.id,
        );
      }
      const wasHidden = !t.revealed;
      flipped=wasHidden;
      t.revealed = true;
      if (t.type === "rock") {
        message = "翻到了石頭！留在原地，本回合結束。";
        effect = "rock";
        log(s, `${p.name} 翻到石頭，去路被擋住了。`, "normal", p.id);
      } else {
        p.x = a.x;
        p.y = a.y;
        message = mobility
          ? kind === "jump"
            ? "跳了兩格。"
            : "已傳送到空地。"
          : wasHidden
            ? "翻開了一張卡片。"
            : "前進一格。";
        if (t.type !== "empty") {
          message = `發現${(WEAPONS[t.type] || ITEMS[t.type]).name}！`;
          effect = t.type === "trap" ? "hit" : "pickup";
        } else
          log(
            s,
            `${p.name} 移動至 ${String.fromCharCode(65 + p.x)}${p.y + 1}。`,"normal",p.id,
          );
        if (effect === "pickup") loot = {key:t.type, player:p.id};
        pickup(s, p, t, rng);
      }
    } else if (a.type === "attack") {
      const weapon=a.weapon??p.weapon;
      if (!weapon)
        return { ok: false, message: "目前空手，先翻牌拾取武器。" };
      const target = s.players.find((t) => t.id === a.target);
      if (!target || !canAttack(s, p, target,weapon))
        return { ok: false, message: "請選擇射程內的存活對手。" };
      const w = WEAPONS[weapon];
      message = `${w.name}命中！造成 ${w.damage} 點傷害。`;
      effect = "hit";
      attackCue = weapon;
      log(
        s,
        `${p.name} 以${w.name}攻擊${target.name}，造成 ${w.damage} 點傷害。`,
        "danger",p.id,
      );
      hurt(s, target, w.damage, p, w.pierce,rng);
      p.weapons.splice(p.weapons.indexOf(weapon), 1);
      p.weapon=p.weapons.includes(weapon)?weapon:p.weapons.at(-1)??null;
      message += " 已消耗一把" + w.name + "。";
    } else if (a.type === "item") {
      if (
        !["potion", "medkit", "bomb", "scan"].includes(a.item) ||
        !p.items[a.item]
      )
        return { ok: false, message: "背包裡沒有這個道具。" };
      if (a.item === "potion" || a.item === "medkit") {
        if (p.hp === p.maxHp)
          return { ok: false, message: "目前生命已滿，不需要補血。" };
        const before = p.hp;
        p.hp = Math.min(p.maxHp, p.hp + (a.item === "potion" ? 2 : 8));
        message = `回復了 ${p.hp - before} 格生命。`;
        effect = "heal";
        log(s, `${p.name} 使用${ITEMS[a.item].name}，${message}`, "heal", p.id);
      } else if (a.item === "scan") {
        let count = 0;
        for (const t of s.tiles)
          if (distance(p, t,s) <= 2 && !t.revealed) {
            t.revealed = true;
            count++;
          }
        message = `偵察卷軸揭開了 ${count} 張卡。`;
        effect = "pickup";
        log(s, `${p.name} 使用${message}`, "discovery", p.id);
      } else {
        const t = tileAt(s, a.x, a.y);
        if (!t || distance(p, t,s) > 3)
          return { ok: false, message: "炸彈只能投到 3 格以內的位置。" };
        p.items.bomb--; // A self-elimination cannot drop the spent bomb.
        let rocks = 0;
        for (const tile of s.tiles)
          if (distance(t, tile,s) <= 1) {
            tile.revealed = true;
            if (tile.type === "rock") {
              tile.type = "empty";
              rocks++;
            }
          }
        log(s, `${p.name} 投出炸彈，炸開 ${rocks} 塊石頭！`, "danger", p.id);
        for (const target of s.players)
          if (target.alive && (target.id===p.id || !allied(p,target)) && distance(t, target,s) <= 1) {
            log(s, `${target.name} 被爆炸波及，受到 2 點傷害。`, "danger", target.id);
            hurt(s, target, 2, p, false, rng);
          }
        message = `轟！炸開 ${rocks} 塊石頭。`;
        effect = "bomb";
      }
      if(a.item!=="bomb")p.items[a.item]--;
    } else if (a.type === "pass") {
      effect="pass";
      message = "休息一下，等待下一次機會。";
      log(s, `${p.name} 結束回合。`, "normal", p.id);
    } else return { ok: false, message: "無效的行動。" };
    // A snapshot carries only the most recent public sound cues. The
    // receiving client plays these once when it sees the step advance.
    const sounds=[];
    if(mobility)sounds.push(a.item);
    else if(flipped)sounds.push("flip");
    const kind=loot?(WEAPONS[loot.key]?"weapon":loot.key==="heart"?"heal":loot.key==="shield"?"shield":"pickup"):
      a.item==="scan"?"scan":effect==="hit" && a.type!=="attack"?"trap":effect;
    if(!sounds.length || kind!=="move")sounds.push(attackCue||kind);
    const round=s.round;
    finish(s,rng);
    if(s.round!==round && (s.stormPlan ? zone(s).round===s.round : s.round>=8 && s.round%4===0))sounds.push("fog");
    s.sounds=sounds;
    return { ok: true, message, effect, loot };
  }
  function aiAction(s, rng = Math.random) {
    const p = current(s),
      enemies = s.players.filter((t) => t.alive && t.id !== p.id && !allied(p,t));
    if (p.hp < p.maxHp && (p.hp <= 2 || p.maxHp - p.hp >= 2)) {
      if (p.items.medkit && p.maxHp - p.hp > 2)
        return { type: "item", item: "medkit" };
      if (p.items.potion) return { type: "item", item: "potion" };
      if (p.items.medkit) return { type: "item", item: "medkit" };
    }
    let best = null;
    for (const key of new Set(p.weapons))
      for (const target of enemies) {
        const clone = { ...p, weapon: key };
        if (canAttack(s, clone, target)) {
          const score =
            WEAPONS[key].damage +
            (target.hp + target.armor <= WEAPONS[key].damage ? 10 : 0);
          if (!best || score > best.score) best = { key, target, score };
        }
      }
    if (best) {
      p.weapon = best.key;
      return { type: "attack", target: best.target.id };
    }
    if (p.items.bomb) {
      let b = null;
      for (const t of s.tiles) {
        if (t.type==="void" || distance(p, t,s) > 3 || distance(p, t,s) <= 1) continue;
        const targets = enemies.filter((e) => distance(e, t,s) <= 1),
          rocks = s.tiles.filter(
            (v) => v.revealed && v.type === "rock" && distance(v, t,s) <= 1,
          ).length;
        const score =
          targets.reduce((v, e) => v + 2 + (e.hp + e.armor <= 2 ? 5 : 0), 0) +
          rocks * 0.25;
        if (score >= 2 && (!b || score > b.score)) b = { ...t, score };
      }
      if (b) return { type: "item", item: "bomb", x: b.x, y: b.y };
    }
    // Occasionally hold an attack lane instead of chasing in lockstep.
    if (
      p.weapons.length &&
      enemies.some((e) => distance(p, e,s) <= 4) &&
      rng() < 0.14
    )
      return { type: "pass" };
    // Plan using only revealed obstacles. Covered cards never reveal their content to the AI.
    const legal = neighbors(s, p).filter((n) =>
      canLand(s, p, tileAt(s, n.x, n.y), "move"),
    );
    for (const item of ["jump", "teleport"]) {
      if (!p.items[item]) continue;
      for (const t of s.tiles)
        if (canLand(s, p, t, item)) legal.push({ x: t.x, y: t.y, item });
    }
    if (!legal.length) {
      if (p.items.bomb) {
        const wall = neighbors(s, p).find(
          (t) => tileAt(s, t.x, t.y).type === "rock",
        );
        if (wall && p.hp + p.armor > 2)
          return { type: "item", item: "bomb", ...wall };
      }
      return { type: "pass" };
    }
    let goal = enemies.reduce((a, b) =>
      distance(p, a,s) < distance(p, b,s) ? a : b,
    );
    {
      // Find reachable loot or a firing position that suits the weapons in hand.
      const search = [p, ...legal],
        seen = new Set(search.map((n) => tileAt(s, n.x, n.y)));
      let found = false;
      for (let i = 0; i < search.length; i++) {
        const point = search[i],
          tile = tileAt(s, point.x, point.y);
        const desired = p.weapons.length
          ? p.weapons.some((weapon) =>
              enemies.some((e) =>
                canAttack(s, { ...p, x: point.x, y: point.y, weapon }, e),
              ),
            )
          : !tile.revealed || WEAPONS[tile.type] || tile.type === "bomb";
        if (i > 0 && desired) {
          goal = point;
          found = true;
          break;
        }
        for (const n of neighbors(s, point)) {
          const next = tileAt(s, n.x, n.y);
          if (
            seen.has(next) ||
            (next.revealed && next.type === "rock") ||
            occupant(s, n.x, n.y)
          )
            continue;
          seen.add(next);
          search.push(n);
        }
      }
      if (!found && !p.weapons.length && !p.items.bomb) return { type: "pass" };
    }
    const queue = [{ x: goal.x, y: goal.y, d: 0 }],
      distances = new Map([[`${goal.x},${goal.y}`, 0]]);
    for (let i = 0; i < queue.length; i++) {
      const n = queue[i];
      for (const next of neighbors(s, n)) {
        const key = `${next.x},${next.y}`,
          tile = tileAt(s, next.x, next.y);
        if (distances.has(key) || (tile.revealed && tile.type === "rock"))
          continue;
        distances.set(key, n.d + 1);
        queue.push({ ...next, d: n.d + 1 });
      }
    }
    const scored = legal
      .map((n) => {
        const tile = tileAt(s, n.x, n.y);
        let score = -(distances.get(`${n.x},${n.y}`) ?? 50) + rng() * 0.7;
        score-=4*zoneDistance(zone(s,s.round+1),n,s);
        if (
          p.weapons.some((weapon) =>
            enemies.some((enemy) =>
              canAttack(s, { ...p, ...n, weapon }, enemy),
            ),
          )
        )
          score += 3;
        if (!tile.revealed) score += !p.weapon ? 1.1 : 0.7;
        if (tile.revealed && WEAPONS[tile.type] && !p.weapon) score += 5;
        if (tile.revealed && tile.type === "trap") score -= p.hp <= 1 ? 50 : 3;
        if (tile.revealed && tile.type === "heart") score += 4;
        return { ...n, score: score - (n.item ? 0.45 : 0) };
      })
      .sort((a, b) => b.score - a.score);
    const { x, y, item } = scored[0];
    return item ? { type: "item", item, x, y } : { type: "move", x, y };
  }
  function restoreGame(s, rng = Math.random) {
    if (
      s?.version === 1 &&
      Array.isArray(s.tiles) &&
      Array.isArray(s.players)
    ) {
      if (s.steps === 0)
        return createGame(BOARD.width, BOARD.height, s.mode, rng);
      for (const t of s.tiles) {
        if (!t.revealed && (t.type === "empty" || t.type === "trap")) {
          t.type = drawCard(rng);
          // Previously empty cards must stay traversable in an ongoing game.
          if (t.type === "rock") t.type = "sword";
        }
      }
      for (const p of s.players) {
        p.weapons = p.weapons.filter((key) => WEAPONS[key]);
        if (!p.weapons.includes(p.weapon)) p.weapon = p.weapons.at(-1) ?? null;
      }
      s.version = 2;
    }
    if (
      s?.version === 2 &&
      Array.isArray(s.players) &&
      Array.isArray(s.tiles)
    ) {
      for (const p of s.players) {
        if (!p?.items) return null;
        p.items.jump ??= 0;
        p.items.teleport ??= 0;
      }
      if (!s.over) seedMobilityCards(s, rng);
      s.version = 3;
    }
    if(!validSave(s))return null;
    completeStorm(s);
    return s;
  }
  function validSave(s) {
    try {
      return (
        s.version === 3 &&
        Number.isInteger(s.width) &&
        s.width >= 6 &&
        s.width <= BOARD.maxWidth &&
        Number.isInteger(s.height) &&
        s.height >= 6 &&
        s.height <= BOARD.maxHeight &&
        s.tiles.length === s.width * s.height &&
        s.tiles.every(
          (t, i) =>
            t.x === i % s.width &&
            t.y === Math.floor(i / s.width) &&
            (ITEMS[t.type] || WEAPONS[t.type] || (t.type==="void" && t.revealed && s.sides>=5)) &&
            typeof t.revealed === "boolean" &&
            (t.extra==null || (t.revealed && Array.isArray(t.extra) && t.extra.every(k=>Object.hasOwn(WEAPONS,k)||["potion","bomb","medkit","scan","jump","teleport","shield","heart"].includes(k)))),
        ) &&
        s.players.length >= 2 && s.players.length <= MAX_PLAYERS &&
        s.players.every(
          (p, i) =>
            p.id === i &&
            inside(s, p.x, p.y) &&
            Number.isInteger(p.hp) &&
            p.hp >= 0 &&
            p.hp <= p.maxHp &&
            p.maxHp <= 8 &&
            p.maxHp >= 3 &&
            p.alive === p.hp > 0 &&
            (p.weapons.length
              ? WEAPONS[p.weapon] && p.weapons.includes(p.weapon)
              : p.weapon === null) &&
            p.weapons.every((w) => WEAPONS[w]) &&
            ["potion", "bomb", "medkit", "scan", "jump", "teleport"].every(
              (k) => Number.isInteger(p.items[k]) && p.items[k] >= 0,
            ),
        ) &&
        (s.turnOrder==null || (Array.isArray(s.turnOrder) && s.turnOrder.length===s.players.length && s.players.every(p=>s.turnOrder.includes(p.id)))) &&
        Number.isInteger(s.turn) &&
        s.turn >= 0 &&
        s.turn < s.players.length &&
        (s.over || current(s).alive) &&
        ["solo", "local","online"].includes(s.mode) &&
        Array.isArray(s.logs) &&
        Number.isFinite(s.round) &&
        Number.isFinite(s.steps)
      );
    } catch {
      return false;
    }
  }
  const api = {
    randomizeMatch,step,zone,zoneDistance,completeStorm,advanceTurn,MAX_PLAYERS,SHAPES,
    BOARD,recommendedSize,allied,lastSide,teamLabel,victory,
    rangeLabel,
    inWeaponRange,
    canLand,
    restoreGame,
    WEAPONS,
    ITEMS,
    NAMES,
    COLORS,
    createGame,
    current,
    tileAt,
    occupant,
    neighbors,
    distance,
    canAttack,
    action,
    aiAction,
    validSave,
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.CornerQuest = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
