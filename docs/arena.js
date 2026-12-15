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
      const around=moving?(base.adjacent?base.adjacent(E,s,t):E.neighbors(s,t).map(n=>E.tileAt(s,n.x,n.y))):[];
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
  function duelSearch(E,base,s,weights,rng,depth,prior,plan,learned){
    const p=E.current(s),q=s.players.find(x=>x.alive && x.id!==p.id);
    if(!q || E.distance(p,q,s)>6){
      if(!learned)return choose(E,base,s,weights,rng);
      const nav=weights.slice();
      for(const [i,k] of [18,10,26,15,13,24].entries())nav[k]+=learned[i];
      return choose(E,base,s,nav,rng);
    }
    const sorted=choices(E,base,s,weights).sort((a,b)=>b.score-a.score);
    const candidates=new Set(sorted.slice(0,3));
    for(const f of [r=>r.x[0],r=>r.x[7],r=>r.x[10]&&!r.x[21],r=>r.action.item==="teleport"&&!r.x[21]]){
      const opt=sorted.find(f);if(opt)candidates.add(opt);
    }
    // Broaden the shortlist to include recovery, waiting and non-self-damaging attacks.
    const reply=weights.slice();
    if(plan?.reply){
      for(const row of sorted.slice(3,5))candidates.add(row);
      for(const f of [r=>r.x[13],r=>r.action.type==="pass",r=>r.x[0]&&!r.x[5]]){
        const alt=sorted.find(f);if(alt)candidates.add(alt);
      }
      // Elimination, overkill and range cost are absolute, other features
      // are residuals on top of the corresponding flat or cube PPO model.
      plan.reply.keys.forEach((k,i)=>{
        const n=plan.reply.values[i];
        reply[k]=k>=1&&k<=3?n:reply[k]+n;
      });
    }
    if(learned){
      for(const [i,k] of [0,7,10,21,22,24,26,44].entries())reply[k]+=learned[i+6];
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
      if(learned)score+=learned[14]*row.x[10]+learned[15]*row.x[0]+learned[16]*row.x[7]+learned[17]*row.x[21];
      for(let i=0;i<depth;i++){
        const a=i===0?row.action:choose(E,base,g,reply,neutral);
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
  function expert(E,base,s,weights,w,rng=Math.random,space,learned){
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
    const near=t=>{
      if(t.revealed===false && !E.zoneDistance(later,t,s))return 0;
      let m=12;
      for(const v of targets){m=Math.min(m,dist(v,t));if(!m)break;}
      return m;
    };
    const start=near(p),duel=foes.length===1;
    const resources=targets.filter(t=>t.revealed&&(t.type==="shield"||t.type==="heart"||t.type==="arbalest"||t.type==="longbow"));
    const nearest=t=>Math.min(7,...foes.map(q=>dist(t,q)));
    const route=t=>resources.reduce((d,v)=>Math.min(d,dist(t,v)),5);
    const weak=(!duel||p.hp+p.armor<=foes[0].hp+foes[0].armor) && targets.length>5;
    // Prefer room to retreat on the safe side of the announced fog line.
    // Estimate the middle from the visible boundary, never the final destination.
    const announced=(learned&&s.stormPlan?.find(z=>z.round>s.round))||zone;
    const radius=announced.radius??Math.max(announced.right-announced.left,announced.bottom-announced.top)/2;
    const center=t=>announced.radius!=null?s.cubeDepths[t.y*s.width+t.x]:
      Math.abs(t.x-(announced.left+announced.right)/2)+Math.abs(t.y-(announced.top+announced.bottom)/2);
    const cramped=radius<=5;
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
      const spacing=space&&move?space[0]*control+space[1]*Number(!kind)+space[2]*Number(!raw&&start>0&&near(t)===0)+space[3]*Number(!raw&&margin<=6)+space[4]*raw:0;
      // Reward getting out of crossfire even when the alternate action is a shot.
      const avoid=space?.length===14?space[5]*raw+space[6]*Number(dmg>0&&!kills)
        +space[7]*loot+space[8]*Number(move&&kind==="empty"&&raw===0)
        +space[9]*Number(heal>0)+space[10]*row.x[15]+space[11]*Number(move&&!kind&&!raw)
        +space[12]*Number(move&&margin<=5&&control>0)+space[13]*depth:0;
      // Rank uncontested supplies, threat overlap and survival beyond the next shrink.
      let residual=0;
      if(learned){
        const gap=Math.min(10,...foes.map(q=>dist(t,q)));
        const exposed=foes.reduce((n,q)=>n+Number(threat(q,dist(t,q),0)>0),0);
        const v=[raw,Math.max(0,exposed-1),gap,Number(move&&!kind),Number(!raw&&move&&!kind),
          Number(dmg>0&&!kills),kills,row.x[7],row.x[15],shot,depth,
          supply-route(t),loot,Number(kind==="heart"||kind==="shield"),
          Number(kind==="longbow"||kind==="arbalest"),row.x[26],Number(a.item==="teleport"),Number(move&&kind==="empty")];
        if(learned.length===24)v.push(
          cramped?center(p)-center(t):0, Number(fog>0), fog, Number(cramped&&dmg&&!kills),
          Number(cramped&&move&&raw&&!fog),Number(cramped&&heal&&fog)
        );
        for(let i=0;i<v.length;i++)residual+=learned[i]*v[i];
      }
      const score=residual+avoid+spacing+f.reduce((v,x,i)=>v+w[i]*x,0)+
        (kills===foes.length && hp>0?500:0)-(death?110:0)-(hp<=0?150:0)-
        (fog?8+3*fog:0)+(move&&!kind&&hp===1&&!armor?-4:0)+rng()*.08;
      if(score>best){best=score;pick=a;}
    }
    return pick;
  }
  // Residual policy trained from match outcomes. Score the public board only.
  function expedition(E,base,s,weights,w,rng){
    const p=E.current(s),allies=[],enemies=[];
    for(const q of s.players)if(q.alive && q!==p)(E.allied(p,q)?allies:enemies).push(q);
    const dist=(u,v)=>E.distance(u,v,s);
    const rows=base.scoreActions(E,s,weights);
    const next=E.zone(s,s.round+1),later=E.zone(s,s.round+5);
    const health=v=>v.hp+v.armor;
    const stock=v=>v.weapons.length+v.items.bomb;
    function hit(v,d,armor){
      let best=v.items.bomb&&d<=4?2-armor:0;
      for(const k of v.weapons){
        const a=E.WEAPONS[k];
        if(a.range>=d)best=Math.max(best,a.damage-(a.pierce?0:armor));
      }
      return Math.max(0,best);
    }
    const duel=enemies.length===1&&!allies.length;
    const close=t=>Math.min(8,...enemies.map(q=>dist(q,t)));
    const gap=close(p),short=stock(p)<3;
    const underFire=enemies.some(q=>hit(q,dist(q,p),0));
    const needs=p.hp<p.maxHp && !(p.items.potion||p.items.medkit);
    const supplies=[];
    for(const t of s.tiles){
      if(t.type==="void"||E.zoneDistance(later,t,s))continue;
      if(!t.revealed)supplies.push([t,1]);
      else if(t.type==="heart"||t.type==="shield"&&p.armor<4)supplies.push([t,3]);
      else if(t.type==="arbalest"||t.type==="longbow"||t.extra||needs&&["potion","medkit"].includes(t.type))supplies.push([t,2]);
      else if(short&&(E.WEAPONS[t.type]||t.type==="bomb"))supplies.push([t,1]);
    }
    function access(t){
      let best=-10;
      for(const [u,value] of supplies)best=Math.max(best,value-dist(t,u));
      return best;
    }
    // Relative turns include the wrap to the next round. A teammate who acts
    // after a rival cannot be counted as an immediate follow-up.
    const coordinated=w.length>40;
    const order=s.turnOrder||s.players.map(v=>v.id);
    const until=q=>(order.indexOf(q.id)-order.indexOf(p.id)+order.length)%order.length;
    const fronts=coordinated?enemies.map(q=>{
      let follow=0,cover=0;
      for(const v of allies){
        const available=hit(v,dist(v,q),0);
        if(until(v)<until(q))follow+=available;
        cover=Math.max(cover,available);
      }
      return {q,follow,cover,armed:hit(q,dist(q,p),0)};
    }):[];
    function teamwork(a,t,gear,bomb,move,fresh,raw,fog,hp,heal){
      let combo=0,prevent=0,shared=0,exposed=0,lethal=0;
      for(const {q,follow,cover,armed} of fronts){
        const dealt=q.id===a.target?gear.damage:bomb&&dist(a,q)<=1?2:0;
        const life=q.hp+(gear?.pierce?0:q.armor);
        if(dealt>=life){prevent+=armed;continue;}
        if(dealt&&follow>=health(q)-dealt)combo++;
        if(!move)continue;
        const range=dist(t,q),counter=hit(q,range,0),mine=hit(p,range,q.armor);
        if(counter&&!cover)exposed++;
        if(mine&&cover)shared++;
        if(!counter&&mine>=q.hp)lethal++;
      }
      const adjacent=move?base.adjacent(E,s,t):[];
      const paths=adjacent.filter(v=>(!v.revealed||v.type!=="rock")&&!E.zoneDistance(later,v,s));
      const stash=paths.some(v=>v.revealed&&(v.type==="heart"||v.type==="shield"||v.extra));
      const stranded=move&&E.zoneDistance(later,t,s)>0&&!paths.length;
      return [combo,prevent,shared,exposed,lethal,stash,stranded,
        fresh&&raw===0&&gap>5,move&&!fresh&&t.type==="empty"&&raw===0,
        raw>=hp&&fog>0,heal&&hp-raw>=2,move&&raw===0&&paths.length>=3,
        move&&raw>0&&!fresh,move&&fresh&&gap<=5&&!raw,move&&raw===0&&gap<=5&&close(t)>gap,
        a.type==="pass"&&!underFire];
    }
    const route=access(p);
    let best=-Infinity,pick;
    for(const {action:a,x,score} of rows){
      const move=a.type==="move"||a.item==="teleport"||a.item==="jump";
      const t=move?E.tileAt(s,a.x,a.y):p,bomb=a.item==="bomb",gear=E.WEAPONS[a.weapon];
      const fresh=move&&!t.revealed,heal=x[7],blast=bomb&&dist(p,a)<=1;
      let hp=p.hp+heal,armor=p.armor,gain=0,bonus=0;
      if(blast){hp-=Math.max(0,2-armor);armor=Math.max(0,armor-2);}
      if(move && !fresh)for(const key of [t.type,...t.extra||[]]){
        const tool=E.WEAPONS[key];
        if(key==="trap"){if(armor)armor--;else hp--;bonus-=10;}
        if(key==="heart"){if(hp<8)hp++;bonus+=2;}
        if(key==="shield")armor=Math.min(armor+2,4);
        if(tool)gain+=(tool.damage+tool.range*.55)/4;
        if(key==="bomb")gain+=1.3;
        if(key==="potion"||key==="medkit")bonus+=needs?4:1.8;
        if(key==="jump"||key==="teleport")bonus+=1;
      }
      const fog=E.zoneDistance(next,t,s),late=E.zoneDistance(later,t,s);
      let loss=0,raw=0,pierce=0,kills=0,damage=0,first=0,threat=0,focus=0;
      for(const q of enemies){
        const power=q.id===a.target?gear.damage:bomb&&dist(a,q)<=1?2:0;
        const life=q.hp+(gear?.pierce?0:q.armor);
        damage+=Math.min(life,power);
        if(power>=life){kills++;continue;}
        const d=dist(t,q),risk=hit(q,d,0);
        raw+=risk;pierce+=hit(q,d,10);
        if(move && !risk){
          const future=hit(p,d,q.armor);
          first=Math.max(first,future+(future>=q.hp?2:0));
        }
        if(power && allies.some(v=>hit(v,dist(v,q),0)+power>=health(q)))focus=1;
        if(!risk&&hit(q,d-1,0))threat++;
      }
      loss=Math.max(pierce,raw-armor);
      const margin=close(t)-gap;
      const fatal=hp<=0 || (kills<enemies.length && hp<=loss+Number(fog>0));
      const f=[score,damage,kills,loss,raw,heal,fresh,gain,bonus,
        hp+armor-health(p)-heal,move?access(t)-route:0,first,threat,late,
        move&&margin>0&&underFire,move&&fresh&&!raw?x[26]:0,margin,
        move&&gap>=6?margin:0,short?gain:0,short&&fresh,move&&fresh&&raw===0,
        a.item==="teleport",a.item==="jump",x[15],damage&&!raw,
        damage&&raw,damage&&health(p)>=health(enemies[0])&&duel,
        heal===1,heal>=3,heal&&hp>loss&&underFire,gear?.range||0,
        move&&fresh&&hp<=2&&!armor,move&&raw===0&&gap<=6,focus,
        move&&allies.length?Math.min(7,...allies.map(v=>dist(p,v)))-Math.min(7,...allies.map(v=>dist(t,v))):0,
        fresh&&duel?margin:0,move&&late===0&&!raw?x[25]:0,move&&raw&&fresh,
        damage&&short&&!kills,damage&&allies.length>0];
      if(coordinated)f.push(...teamwork(a,t,gear,bomb,move,fresh,raw,fog,hp,heal));
      let value=0;
      for(let i=0;i<f.length;i++)value+=w[i]*f[i];
      value+=(kills===enemies.length&&hp>0?1000:0)-(fatal?120:0)-(hp<=0?200:0)
        -(fog?9+fog*3:0)-(blast?7:0)-(heal&&a.item==="medkit"&&p.items.potion&&heal<=2?3:0)+rng()*.015;
      if(value>best){best=value;pick=a;}
    }
    return pick;
  }
  // Exact one-action finishes take precedence over an approximate rollout.
  // The engine resolves the full blast before deciding which team survived.
  function finishNow(E,s,p){
    const foes=s.players.filter(q=>q.alive&&q!==p&&!E.allied(p,q));
    if(!foes.length)return;
    const q=foes[0];
    if(foes.length===1){
      for(const key of p.weapons){
        const w=E.WEAPONS[key];
        if(w.damage>=q.hp+(w.pierce?0:q.armor)&&E.canAttack(s,p,q,key))
          return {type:"attack",target:q.id,weapon:key};
      }
    }
    if(!p.items.bomb||foes.some(v=>v.hp+v.armor>2||E.distance(p,v,s)>4))return;
    let backup;
    for(const t of [q,...E.neighbors(s,q)]){
      if(E.distance(p,t,s)>3 || foes.some(v=>E.distance(v,t,s)>1))continue;
      const action={type:"item",item:"bomb",x:t.x,y:t.y};
      if(E.distance(p,t,s)>1)return action;
      if(p.hp+p.armor>2||s.players.some(v=>v.alive&&v!==p&&E.allied(p,v)))backup=action;
    }
    return backup;
  }
  // Keep modes independent, even if a crowded match finishes in a duel.
  function policyKey(s){
    const group=s.players[0].team!=null?"team":s.players.length===2?"duel":s.players.length<=4?"small":"large";
    return group+(s.sides===9?"Cube":"Flat");
  }
  function play(E,base,old,league,s,rng=Math.random){
    const player=E.current(s);
    const level=player.strategy ?? (player.rl?"rl":"classic");
    if(level==="expert" && league.tactics){
      const win=finishNow(E,s,player);
      if(win)return win;
      const weights=s.sides===9?league.cubeExpert:league.weights.expert;
      const next=league.expedition;
      const tuned=league.contenders?.[policyKey(s)];
      const plan=next?.[s.sides===9?"cube":"flat"]??next;
      if(s.players.filter(v=>v.alive).length===2)
        return duelSearch(E,base,s,weights,rng,league.search.depth,league.search.prior,plan,s.players.length===2&&player.team==null?tuned:null);
      if(next?.team && player.team!=null)return expedition(E,base,s,weights,tuned||next.team,rng);
      const small=s.players.length<=4 && s.sides!==9;
      return expert(E,base,s,weights,league.tactics,rng,small && next?.small?next.small:plan?.space,tuned);
    }
    if(s.sides===9 && s.cubeDepths && level==="expert")return choose(E,base,s,league.cubeExpert,rng);
    if(level==="rl")return base.choose(E,s,old.weights,rng);
    if(Object.hasOwn(league.weights,level))return choose(E,base,s,league.weights[level],rng,league.temperature[level]);
    return E.aiAction(s,rng);
  }
  const api={finishNow,policyKey,expedition,extras,surfaceFeatures,choices,choose,expert,duelSearch,play};
  if(typeof module!=="undefined" && module.exports)module.exports=api;
  else root.CQArena=api;
})(globalThis);
