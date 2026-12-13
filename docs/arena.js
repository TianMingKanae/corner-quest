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
  // Search short tactical exchanges using the frozen PPO policy as opponent.
  // Unknown tiles are given the same neutral prior for every candidate. Never
  // fork actual hidden cards or write to the authoritative state in a rollout.
  function duelSearch(E,base,s,weights,rng,depth,prior){
    const p=E.current(s),q=s.players.find(x=>x.alive && x.id!==p.id);
    if(!q || E.distance(p,q,s)>6)return choose(E,base,s,weights,rng);
    const sorted=choices(E,base,s,weights).sort((a,b)=>b.score-a.score);
    const candidates=new Set(sorted.slice(0,3));
    for(const f of [r=>r.x[0],r=>r.x[7],r=>r.x[10]&&!r.x[21],r=>r.action.item==="teleport"&&!r.x[21]]){
      const opt=sorted.find(f);if(opt)candidates.add(opt);
    }
    const health=v=>v.hp+v.armor;
    const evaluate=(g,v)=>{
      const stock=v.weapons.reduce((sum,k)=>{
        const w=E.WEAPONS[k];return sum+w.damage*Math.min(1,w.range/4);
      },v.items.bomb*2);
      const healing=Math.min(v.maxHp-1,2)*v.items.potion+Math.max(2,v.maxHp-2)*v.items.medkit;
      const fog=E.zoneDistance(E.zone(g,g.round+1),v,g);
      return health(v)+.45*v.maxHp+.57*Math.min(12,healing)+.35*Math.min(13,stock)+.2*Math.min(3,v.items.teleport+v.items.jump)-1.15*fog;
    };
    let best=-Infinity,pick;
    const neutral=()=>.499;
    for(const row of candidates){
      const a=row.action;
      if(a.type==="attack"){
        const w=E.WEAPONS[a.weapon];
        if(w.damage>=q.hp+(w.pierce?0:q.armor))return a;
      }
      const g={...s,players:s.players.map(v=>({...v,weapons:v.weapons.slice(),items:{...v.items}})),
        tiles:s.tiles.map(t=>t.revealed?{...t}:{x:t.x,y:t.y,type:"spear",revealed:false}),logs:[]};
      let score=prior*(row.score-sorted[0].score);
      for(let i=0;i<depth;i++){
        const a=i===0?row.action:choose(E,base,g,weights,neutral);
        if(!E.action(g,a,neutral).ok){score=-1000;break;}
        const me=g.players[p.id],them=g.players[q.id];
        if(g.over){
          score+=g.winner===null?0:(g.winner===p.id?1:-1)*(90-i*8);
          break;
        }
        if(i%2===1)score+=(i===depth-1?1:.38)*(evaluate(g,me)-evaluate(g,them));
      }
      score+=.01*rng();
      if(score>best){best=score;pick=row.action;}
    }
    return pick;
  }
  function expert(E,base,s,weights,w,rng=Math.random){
    // Re-rank the PPO prior after removing counterattacks from eliminated rivals.
    const rows=choices(E,base,s,weights),p=E.current(s);
    const foes=s.players.filter(q=>q.alive&&q!==p&&!E.allied(q,p));
    const dist=(a,b)=>E.distance(a,b,s);
    const zone=E.zone(s,s.round+1),later=E.zone(s,s.round+4);
    const threat=(q,d,armor)=>{
      let raw=q.items.bomb && d<=4?2:0,through=0;
      for(const k of q.weapons){
        const a=E.WEAPONS[k];
        if(a.range>=d){
          if(a.pierce)through=Math.max(through,a.damage);
          else raw=Math.max(raw,a.damage);
        }
      }
      return Math.max(through,raw-armor);
    };
    const targets=s.tiles.filter(t=>t.type!=="void" && (!t.revealed ||
      !["trap","rock","empty"].includes(t.type)) && !E.zoneDistance(later,t,s));
    const near=t=>targets.reduce((m,v)=>Math.min(m,dist(v,t)),12);
    const start=near(p),duel=foes.length===1;
    const resources=targets.filter(t=>t.revealed&&(t.type==="shield"||t.type==="heart"||t.type==="arbalest"||t.type==="longbow"));
    const nearest=t=>Math.min(7,...foes.map(q=>dist(t,q)));
    const route=t=>resources.reduce((d,v)=>Math.min(d,dist(t,v)),5);
    const weak=(!duel||p.hp+p.armor<=foes[0].hp+foes[0].armor) && targets.length>5;
    const margin=nearest(p),supply=route(p);
    let best=-Infinity,pick;
    for(const row of rows){
      const a=row.action,move=a.type==="move"||a.item==="jump"||a.item==="teleport";
      const bomb=a.item==="bomb",weapon=E.WEAPONS[a.weapon];
      const t=move?E.tileAt(s,a.x,a.y):p;
      const kind=move&&t.revealed?t.type:null;
      let armor=p.armor,hp=p.hp+row.x[7],loot=0;
      if(kind)for(const key of [kind,...t.extra||[]]){
        if(key==="trap"){if(armor)armor--;else hp--;loot-=20;}
        else if(key==="shield"){loot+=Math.min(2,4-armor)*3;armor=Math.min(armor+2,4);}
        else if(key==="heart"){if(p.maxHp<8||hp<p.maxHp)hp++;loot+=5;}
        else if(E.WEAPONS[key])loot+=E.WEAPONS[key].damage+E.WEAPONS[key].range*.55;
        else if(key==="bomb")loot+=4;
        else if(key!=="empty")loot+=1;
      }
      if(bomb&&dist(a,p)<=1){hp-=Math.max(0,2-armor);armor=Math.max(0,armor-2);}
      let kills=0,dmg=0,loss=0,raw=0,pierce=0,shot=0,pressure=0;
      for(const q of foes){
        const hit=q.id===a.target?weapon.damage:bomb&&dist(q,a)<=1?2:0;
        const dealt=Math.min(hit,q.hp+(weapon?.pierce?0:q.armor));
        dmg+=dealt;
        if(hit>=q.hp+(weapon?.pierce?0:q.armor)){kills++;continue;}
        const d=dist(t,q),power=threat(q,d,0);
        raw+=power;pierce+=threat(q,d,20);
        if(move){
          const next=threat(p,d,q.armor);
          if(!power && next>0)shot=Math.max(shot,next+(next>=q.hp?2:0));
          if(duel && (p.weapons.length+p.items.bomb>2||q.hp<=2))pressure+=Math.sign(dist(p,q)-d);
        }
      }
      loss=Math.max(pierce,raw-armor);
      const fog=E.zoneDistance(zone,t,s),depth=E.zoneDistance(later,t,s);
      const death=hp<=0 || (kills<foes.length && hp<=loss+Number(fog>0));
      // Rewards for changing position vanish on a stationary action.
      const f=[row.score,dmg,kills,loss,Math.min(raw,armor),row.x[7],
        move&&!kind,loot,move?start-near(t):0,shot,pressure,depth,
        bomb&&dist(a,p)<=1,weapon?Math.max(0,weapon.damage-dmg):0,
        a.item==="scan"?row.x[15]:0,duel?0:raw,
        move&&weak?nearest(t)-margin:0,move?supply-route(t):0,
        move&&!kind?row.x[26]:0, kind==="shield"||kind==="heart",
        dmg && !kills && (p.weapons.length+p.items.bomb<3 || !duel) && !loss,
        (weapon||bomb) && dmg && !kills && loss && hp>loss,
        move&&kind==="empty"&&start>0?Math.sign(start-near(t)):0,
        weapon?weapon.range:0];
      const heal=!!row.x[7],missing=p.maxHp-p.hp;
      const resourcesLeft=p.items.potion+p.items.medkit;
      const waste=heal?(a.item==="medkit" && p.items.potion && missing<=2?2:0)+
        (missing===1 && hp-loss>=3?1:0):0;
      const imminent=foes.some(q=>threat(q,dist(p,q),p.armor)>=p.hp);
      const control=move?Math.min(6,...foes.map(q=>dist(t,q)))-Math.min(6,margin):0;
      const combat=duel && dmg>0 && !kills;
      const tactical=[
        waste,heal && hp>loss && imminent,heal && missing>=3 && a.item==="medkit",
        move&&raw===0&&margin<=6,move&&raw>0,combat && dmg===1,combat && dmg>=2,
        move&&raw===0&&margin<=6?control:0,move&&!kind&&margin>=7?Math.sign(margin-nearest(t)):0,
        move && !kind && !loss,combat && hp>loss && (hp+armor>=foes[0].hp+foes[0].armor || resourcesLeft>=2),
        move && !kind && !armor && hp<=2,move && !!kind && ["heart","shield"].includes(kind),
        move && raw===0 && start>0 && near(t)===0,move&&raw===0&&margin<=6&&kind==="empty",
        heal && loss===0 && row.x[7]>=2,move&&!kind&&margin>5?row.x[26]:0
      ];
      f.push(...tactical);
      const score=f.reduce((v,x,i)=>v+w[i]*x,0)+
        (kills===foes.length && hp>0?500:0)-(death?110:0)-(hp<=0?150:0)-
        (fog?8+3*fog:0)+(move&&!kind&&hp===1&&!armor?-4:0)+rng()*.08;
      if(score>best){best=score;pick=a;}
    }
    return pick;
  }
  function play(E,base,old,league,s,rng=Math.random){
    const player=E.current(s);
    const level=player.strategy ?? (player.rl?"rl":"classic");
    if(level==="expert" && league.tactics){
      const weights=s.sides===9?league.cubeExpert:league.weights.expert;
      if(s.players.filter(v=>v.alive).length===2)
        return duelSearch(E,base,s,weights,rng,league.search.depth,league.search.prior);
      return expert(E,base,s,weights,league.tactics,rng);
    }
    if(s.sides===9 && s.cubeDepths && level==="expert")return choose(E,base,s,league.cubeExpert,rng);
    if(level==="rl")return base.choose(E,s,old.weights,rng);
    if(Object.hasOwn(league.weights,level))return choose(E,base,s,league.weights[level],rng,league.temperature[level]);
    return E.aiAction(s,rng);
  }
  const api={extras,surfaceFeatures,choices,choose,expert,duelSearch,play};
  if(typeof module!=="undefined" && module.exports)module.exports=api;
  else root.CQArena=api;
})(globalThis);
