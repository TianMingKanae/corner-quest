// Tactical features shared by the PPO trainer and the game. No simulation of
// covered cards: the candidate list and the local terrain use public data.
(function(root){
  "use strict";
  const extras=[
    "safeShot","enemyStandoff","lootRoute","nextLoot","safeKill","goodFind",
    "understocked","shieldGain","longShot","savingShot","pressWeak","kite",
    "multiExposure","healingWaste","healInPeace","lethalFog","firstStrike",
    "softTarget","dodge","winningTrade","distanceToThreat","saveJump","crossfire",
    "outerRing","deepFog","postHitRisk","uncontested","lootAccess","exploreLate"
  ];
  const surfaceFeatures=["crossSeam","safeCrossing","crossFaceAttack","cornerExit",
    "severalFronts","openRetreat","towardRing","ringBlocked","ringMargin","cornerLoot"];
  const clamp=x=>Math.min(1,Math.max(-1,x));
  function choices(E,base,s,weights){
    const p=E.current(s);
    const dist=(a,b)=>E.distance(a,b,s);
    const enemies=s.players.filter(q=>q!==p && q.alive && !E.allied(p,q));
    const life=q=>q.hp+q.armor;
    const many=enemies.length>1;
    const zone=E.zone(s,s.round+1);
    const wave=s.stormPlan?.find(t=>t.round>s.round);
    const soon=wave && wave.round<=s.round+3;
    function stats(q){
      const attacks=q.weapons.map(key=>E.WEAPONS[key]);
      if(q.items.bomb)attacks.push({range:4,damage:2});
      return {q, attacks, reach:Math.max(0,...attacks.map(w=>w.range))};
    }
    const mine=stats(p), rivals=enemies.map(stats);
    const supplies=life(p)+Math.min(4,p.items.potion*2+p.items.medkit*3);
    const scarce=mine.attacks.length<2 || mine.reach<3;
    const loot=t=>{
      if(!t.revealed)return 0;
      if(t.extra)return Math.min(3,[t.type,...t.extra].reduce((sum,type)=>sum+loot({type,revealed:true}),0));
      if(t.type==="heart")return p.maxHp<8?1.5:0.4;
      if(t.type==="shield")return p.armor<4?1.5:0;
      if(t.type==="medkit"||t.type==="potion")return supplies<7?1:.4;
      if(t.type==="bomb")return .95;
      const w=E.WEAPONS[t.type];
      return w?(w.range+w.damage)/7:0;
    };
    const positions=new Map();
    function assess(t){
      const id=t.y*s.width+t.x;
      if(positions.has(id))return positions.get(id);
      const risk=[];
      let rangeGap=8, safeShot=0, first=0, crossfire=0;
      for(const {q,attacks,reach} of rivals){
        const d=dist(t,q);
        let danger=q.items.bomb && d<=4?2:0;
        for(const w of attacks)if(w.range>=d)danger=Math.max(danger,w.damage+(w.pierce?p.armor:0));
        risk.push(danger);
        rangeGap=Math.min(rangeGap,d-reach);
        if(d<=reach+1)crossfire++;
        let hit=0;
        for(const w of mine.attacks)if(w.range>=d)hit=Math.max(hit,w.damage+(w.pierce?q.armor:0));
        if(!danger && hit)safeShot=Math.max(safeShot,hit);
        if(!danger && d===mine.reach+1 && mine.reach>=reach)first=1;
      }
      const result={risk,rangeGap,safeShot,first,crossfire};
      positions.set(id,result);
      return result;
    }
    const initial=assess(p);
    const totalRisk=initial.risk.reduce((a,b)=>a+b,0);
    const rows=base.scoreActions(E,s,weights);
    for(const row of rows){
      const a=row.action;
      const moving=a.type==="move"||a.item==="teleport"||a.item==="jump";
      const t=moving?E.tileAt(s,a.x,a.y):p;
      const info=assess(t);
      const fire=a.type==="attack"||a.item==="bomb";
      let danger=0, kills=0, pressure=0, soft=0;
      for(let j=0;j<rivals.length;j++){
        const {q}=rivals[j];
        const hit=a.target===q.id?E.WEAPONS[a.weapon]:null;
        const dealt=hit?hit.damage+(hit.pierce?q.armor:0):a.item==="bomb"&&dist(q,a)<=1?2:0;
        if(dealt>=life(q))kills++;
        else danger+=info.risk[j];
        if(dealt)soft=Math.max(soft,1/Math.max(1,life(q)-dealt));
        if(moving && dist(t,q)<dist(p,q) && mine.reach>rivals[j].reach)pressure=1;
      }
      const fog=E.zoneDistance(zone,t,s);
      const heal=a.item==="potion"||a.item==="medkit"?row.x[7]:0;
      const around=moving?E.neighbors(s,t).map(n=>E.tileAt(s,n.x,n.y)):[];
      const adjacent=Math.max(0,...around.map(loot));
      const value=moving?loot(t):0;
      const shield=moving && t.revealed && (t.type==="shield" || t.extra?.includes("shield"))?Math.min(2,4-p.armor):0;
      const threat=info.rangeGap;
      const currentDanger=danger+(fog?1:0);
      const safe=currentDanger===0;
      const x=[
        moving?info.safeShot/3:0, moving && threat===1, adjacent, value,
        kills && safe, moving && !t.revealed && safe, moving && scarce && !t.revealed,
        shield, fire && safe, fire && !kills && !safe && many, pressure,
        moving && threat>initial.rangeGap && totalRisk>0,
        many?Math.min(2,danger/3):0, heal===1 && safe, heal && safe,
        currentDanger>=life(p)+heal+shield, moving && info.first, soft,
        moving && totalRisk>0 && safe, fire && row.x[0]>danger,
        moving?clamp((threat-initial.rangeGap)/2):0, a.item==="jump" && adjacent>0,
        Math.max(0,info.crossfire-1), soon && E.zoneDistance(wave,t,s)>0,
        Math.min(4,fog), fire?Math.min(3,danger)/3:0, moving && many && threat>=2,
        moving && around.some(n=>!n.revealed), moving && !t.revealed && s.round>22
      ];
      if(weights.length>base.features.length+extras.length){
        // Follow surface edges, including rotations at the top and bottom.
        const n=s.width/3;
        const face=q=>Math.floor(q.y/n)*3+Math.floor(q.x/n);
        const exits=around.filter(v=>!v.revealed || v.type!=="rock");
        const cross=moving && face(p)!==face(t);
        const corner=moving && (t.x%n===0 || t.x%n===n-1) && (t.y%n===0 || t.y%n===n-1);
        const fronts=new Set(rivals.filter(r=>dist(t,r.q)<=r.reach+1).map(r=>face(r.q)));
        const impending=soon?wave:zone;
        const depth=v=>s.cubeDepths[v.y*s.width+v.x];
        const outside=depth(t)>impending.radius;
        const lower=exits.filter(v=>depth(v)<depth(t));
        const covered=exits.filter(v=>!v.revealed);
        x.push(cross,cross && safe, fire && rivals.some(r=>r.q.id===a.target && face(p)!==face(r.q)),
          corner && exits.length===4,fronts.size>1,lower.length/4,
          moving && depth(p)>=impending.radius && depth(t)<depth(p),
          moving && outside && !lower.length,clamp((impending.radius-depth(t))/3),
          corner?covered.length/4:0);
      }
      for(const f of x){
        row.score+=Number(f||0)*weights[row.x.length];
        row.x.push(Number(f||0));
      }
    }
    return rows;
  }
  function choose(E,base,s,weights,rng=Math.random,temperature=0){
    const rows=choices(E,base,s,weights);
    const max=Math.max(...rows.map(r=>r.score));
    if(temperature>0){
      const mass=rows.map(r=>Math.exp((r.score-max)/temperature));
      let draw=rng()*mass.reduce((sum,v)=>sum+v,0);
      for(let i=0;i<rows.length;i++)if((draw-=mass[i])<=0)return rows[i].action;
      return rows.at(-1).action;
    }
    const ties=rows.filter(r=>r.score===max);
    return ties[Math.floor(rng()*ties.length)].action;
  }
  function play(E,base,old,league,s,rng=Math.random){
    const player=E.current(s);
    const level=player.strategy ?? (player.rl?"rl":"classic");
    if(s.sides===9 && s.cubeDepths && level==="expert")return choose(E,base,s,league.cubeExpert,rng);
    if(level==="rl")return base.choose(E,s,old.weights,rng);
    if(Object.hasOwn(league.weights,level))return choose(E,base,s,league.weights[level],rng,league.temperature[level]);
    return E.aiAction(s,rng);
  }
  const api={extras,surfaceFeatures,choices,choose,play};
  if(typeof module!=="undefined" && module.exports)module.exports=api;
  else root.CQArena=api;
})(globalThis);
