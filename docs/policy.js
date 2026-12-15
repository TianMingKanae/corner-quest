// A shared action scorer for training, browser play and server-side bots.
// Features use only public player data, revealed terrain and the next fog line.
(function(root) {
  "use strict";
  const features = [
    "damage", "eliminate", "overkill", "spendRange", "bomb", "blastSelf", "breakRock",
    "heal", "largeKit", "healUrgent", "newTile", "unarmedExplore", "visibleWeapon",
    "visibleHealth", "visibleSupply", "scan", "relocate", "pass", "closeGap",
    "closeArmed", "canStrikeNext", "threat", "lethalThreat", "fog", "nextFog",
    "exits", "newNeighbors", "retreat", "approachUnarmed", "finishNext"
  ];
  // Static geometry only. Preserve row-major action order, including cube seams.
  // Each duel examines the same neighborhoods repeatedly across hypothetical boards.
  const neighborhoods=new Map();
  function localIndices(E,s,p){
    const key=[s.width,s.height,s.sides===9,p.x,p.y].join("/");
    let cells=neighborhoods.get(key);
    if(!cells){
      cells=[];
      for(let i=0;i<s.tiles.length;i++)if(E.distance(p,s.tiles[i],s)<=4)cells.push(i);
      if(neighborhoods.size>=4096)neighborhoods.clear();
      neighborhoods.set(key,cells);
    }
    return cells;
  }
  // Reuse index lists rather than allocating a fresh neighbor array for
  // every bomb center, landing and second-stage PPO evaluation.
  const exitsByShape=new Map();
  function adjacent(E,s,t){
    const shape=((s.sides||4)*64+s.width)*64+s.height;
    let table=exitsByShape.get(shape);
    if(!table){
      if(exitsByShape.size>=40)exitsByShape.clear();
      table=[];exitsByShape.set(shape,table);
    }
    const index=t.y*s.width+t.x;
    const cells=table[index]??=E.neighbors(s,t).map(n=>n.y*s.width+n.x);
    return cells.map(i=>s.tiles[i]);
  }
  function scoreActions(E, s, weights) {
    const p=E.current(s);
    const opponents=s.players.filter(q=>q.alive && q!==p && !E.allied(p,q));
    const dist=(a,b)=>E.distance(a,b,s);
    const nearest=t=>Math.min(...opponents.map(q=>dist(q,t)));
    const gap=nearest(p);
    const armed=p.weapons.length>0 || p.items.bomb>0;
    const now=E.zone(s), next=E.zone(s,s.round+1);
    const candidates=[];
    function potential(attacker, defender, d){
      let hit=attacker.items.bomb && d<=4 ? 2 : 0;
      for(const key of attacker.weapons){
        const w=E.WEAPONS[key];
        if(w.range>=d)hit=Math.max(hit,w.damage+(w.pierce?defender.armor:0));
      }
      return hit;
    }
    function add(action, t, extra){
      const move=t!==p;
      const delta=gap-nearest(t);
      let risk=0, power=0, finish=0;
      for(const q of opponents){
        const d=dist(t,q);
        if(extra.victim===q.id && extra.eliminate)continue;
        risk+=potential(q,p,d);
        const hit=potential(p,q,d);
        power=Math.max(power,hit);
        if(hit>=q.hp+q.armor)finish=1;
      }
      const adj=move?adjacent(E,s,t):[];
      const heal=extra.heal||0;
      const row={
        ...extra, closeGap:Math.sign(delta), closeArmed:armed?Math.sign(delta):0,
        canStrikeNext:move?power/3:0, finishNext:move?finish:0,
        threat:Math.min(2,risk/3), lethalThreat:Number(risk>=p.hp+p.armor+heal),
        fog:Math.min(2,E.zoneDistance(now,t,s)), nextFog:Math.min(2,E.zoneDistance(next,t,s)),
        exits:adj.filter(n=>!n.revealed || n.type!=="rock").length/4,
        newNeighbors:adj.filter(n=>!n.revealed).length/4,
        retreat:Number(delta<0 && gap<=4), approachUnarmed:Number(!armed && delta>0)
      };
      const x=features.map(key=>Number(row[key]||0));
      const score=x.reduce((sum,f,i)=>sum+f*weights[i],0);
      candidates.push({action,x,score});
    }
    for(const key of new Set(p.weapons)){
      const w=E.WEAPONS[key];
      for(const q of opponents){
        if(!E.canAttack(s,p,q,key))continue;
        const hp=q.hp+(w.pierce?0:q.armor);
        add({type:"attack",target:q.id,weapon:key},p,{
          damage:Math.min(hp,w.damage), eliminate:w.damage>=hp, victim:q.id,
          overkill:Math.max(0,w.damage-hp), spendRange:w.range/6
        });
      }
    }
    for(const item of ["potion","medkit"]){
      if(!p.items[item] || p.hp===p.maxHp)continue;
      const heal=Math.min(item==="potion"?2:8,p.maxHp-p.hp);
      add({type:"item",item},p,{heal,largeKit:item==="medkit",healUrgent:p.hp<=2});
    }
    let hidden=0;
    const bombChoices=new Map();
    for(const index of localIndices(E,s,p)){
      const tile=s.tiles[index];
      if(tile.type==="void")continue;
      const d=dist(p,tile);
      if(d>4)continue;
      if(d<=2 && !tile.revealed)hidden++;
      if(d<=3 && p.items.bomb){
        const victims=opponents.filter(q=>dist(tile,q)<=1);
        const rocks=[tile,...adjacent(E,s,tile)]
          .filter(n=>n.revealed && n.type==="rock").length;
        if(victims.length || rocks){
          const blastSelf=d<=1;
          const signature=victims.map(q=>q.id).join(",")+"/"+blastSelf;
          if(!bombChoices.has(signature) || rocks>bombChoices.get(signature).rocks){
            bombChoices.set(signature,{tile,victims,rocks,blastSelf});
          }
        }
      }
      const item=d===2 && p.items.jump && E.canLand(s,p,tile,"jump")?"jump":
        d>1 && p.items.teleport && E.canLand(s,p,tile,"teleport")?"teleport":null;
      if(!item && (d!==1 || !E.canLand(s,p,tile,"move")))continue;
      const kind=tile.revealed?tile.type:null;
      const pile=kind && tile.extra || [];
      const action=item?{type:"item",item}:{type:"move"};
      add({...action,x:tile.x,y:tile.y},tile,{
        newTile:!tile.revealed, unarmedExplore:!armed && !tile.revealed,
        visibleWeapon:!!E.WEAPONS[kind] || kind==="bomb" || pile.some(k=>E.WEAPONS[k]||k==="bomb"),
        visibleHealth:kind==="shield" || kind==="heart" || pile.some(k=>k==="heart"||k==="shield"),
        visibleSupply:!!kind && kind!=="empty", relocate:!!item
      });
    }
    for(const {tile,victims,rocks,blastSelf} of bombChoices.values()){
      add({type:"item",item:"bomb",x:tile.x,y:tile.y},p,{
        bomb:1, blastSelf, breakRock:rocks/4,
        damage:victims.reduce((sum,q)=>sum+Math.min(2,q.hp+q.armor),0),
        eliminate:victims.filter(q=>q.hp+q.armor<=2).length
      });
    }
    if(p.items.scan && hidden)add({type:"item",item:"scan"},p,{scan:hidden/10});
    add({type:"pass"},p,{pass:1});
    return candidates;
  }
  function choose(E,s,weights,rng=Math.random){
    const choices=scoreActions(E,s,weights);
    const best=Math.max(...choices.map(c=>c.score));
    const ties=choices.filter(c=>c.score===best);
    return ties[Math.floor(rng()*ties.length)].action;
  }
  const policy={features,scoreActions,choose,adjacent};
  if(typeof module!=="undefined" && module.exports)module.exports=policy;
  else root.CQPolicy=policy;
})(globalThis);
