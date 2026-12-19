// Request handlers are shared by the local server and the hosted Worker.
function roomRules(E,seatRng=Math.random,rlAction) {
  const randomHex=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),v=>v.toString(16).padStart(2,"0")).join("");
  const json=(status,data)=>({status,data});
const validLook=value=>Number.isInteger(value)&&value>=0&&value<231?value:null;
const member=(name,now,look)=>({look:validLook(look),id:randomHex(10),seen:now,name:String(name||"旅人").trim().slice(0,16)||"旅人",token:randomHex(24),left:false});
function fail(status,message){throw Object.assign(new Error(message),{status});}
function armClock(room,now){
  const g=room.game;
  room.deadline=!g||g.over?null:now+(room.seats[g.turn].bot?900:35000);
}
function tick(room,now){
  const g=room.game;
  if(!g||g.over)return false;
  if(!room.deadline){armClock(room,now);room.revision++;return true;}
  if(now<room.deadline)return false;
  const actor=g.turn,round=g.round,bot=room.seats[actor].bot;
  const a=bot?(g.players[actor].rl ? rlAction(g) : E.aiAction(g)):{type:"pass"};
  const result=E.action(g,a);
  if(!result.ok)E.action(g,{type:"pass"});
  if(!bot){g.logs.unshift({text:g.players[actor].name+" · 回合時間到，自動跳過。",playerId:actor,at:now,round,kind:"normal"});g.logs=g.logs.slice(0,70);}
  armClock(room,now);room.revision++;return true;
}
function depart(rooms,room,person,now,reason){
  const seat=room.seats.indexOf(person),g=room.game;
  person.left=true;
  if(g&&!g.over){
    const p=g.players[seat];p.alive=false;p.hp=0;
    g.logs.unshift({text:person.name+reason,playerId:seat,at:now,round:g.round,kind:"normal"});
    const alive=g.players.filter(v=>v.alive);
    if(E.lastSide(alive)){g.over=true;g.winner=alive[0]?.id??null;room.deadline=null;}
    else if(g.turn===seat){E.advanceTurn(g);armClock(room,now);}
  }
  if(!g)room.seats.splice(seat,1);
  if(room.host===person)room.host=room.seats.find(p=>!p.left&&!p.bot);
  if(!room.host)rooms.delete(room.code);
  room.revision++;
}
// Batch presence writes. A page reload or brief network loss keeps the seat.
function refreshPresence(rooms,room,authorization,now){
  for(const p of [...room.seats]){
    if(p.left||p.bot)continue;
    if(!p.id || p.seen==null){p.id??=randomHex(10);p.seen=now;room.presence=(room.presence||0)+1;}
    if(now-p.seen>=180000){depart(rooms,room,p,now," 已斷線離房。");continue;}
    if(authorization==="Bearer "+p.token && now-p.seen>=15000){
      p.seen=now;room.presence=(room.presence||0)+1;
    }
  }
}
function roomSize(room){
  if(room.game)return {width:room.game.width,height:room.game.height};
  if(room.autoSize)return E.recommendedSize(room.seats.length,room.shape);
  return {width:room.width,height:room.height};
}
function nextTeam(room){
  const counts=[0,0];room.seats.forEach((p,i)=>{const t=p.team??i%2;if(t<2)counts[t]++;});
  return counts[0]<=counts[1]?0:1;
}
function snapshot(room,me){
  const {code,game,revision,seats}=room;
  return {code,revision,teams:!!room.teams,deadline:room.deadline||null,serverNow:Date.now(),chat:me ? (room.chat||[]).slice(-10) : [],seat:seats.indexOf(me),host:!!me && room.host===me,phase:game?"playing":"lobby",members:seats.map((p,seat)=>({id:p.id,seat,team:p.team??(seat%2),name:p.name,left:p.left,host:p===room.host,bot:!!p.bot,strategy:p.strategy,look:p.look})).filter(p=>!p.left),...roomSize(room),autoSize:!!room.autoSize,shape:room.shape||"auto",
    game:game?{...game,matchId:game.matchId||code,tiles:game.tiles.map(t=>game.over||t.revealed?t:{x:t.x,y:t.y,revealed:false,type:"covered"})}:null};
}
  return function handle(rooms,{code,op,data,authorization,since,now=Date.now()}){
      if(!code){
        if(rooms.size>=256)fail(503,"房間已滿，請稍後再試。");
        const me=member(data.name,now,data.look);let key;do{key=randomHex(4).toUpperCase();}while(rooms.has(key));
        const room={code:key,teams:data.teams===true,autoSize:data.autoSize===true||(data.width==null&&data.height==null),shape:Object.hasOwn(E.SHAPES,data.shape)?Number(data.shape):"auto",seats:[me],host:me,width:Math.max(6,Math.min(E.BOARD.maxWidth,parseInt(data.width)||16)),height:Math.max(6,Math.min(E.BOARD.maxHeight,parseInt(data.height)||12)),revision:0,last:Date.now(),game:null};
        rooms.set(key,room);return json(201,{...snapshot(room,me),token:me.token});
      }
      const room=rooms.get(code);if(!room)fail(404,"房間已關閉或代碼錯誤。");
      if(room.game && E.completeStorm(room.game))room.revision++;
      refreshPresence(rooms,room,authorization,now);
      if(!rooms.has(code))return json(410,{error:"房間已關閉。"});
      if(op==="watch"){
        tick(room,now);
        return json(200,Number(since??-1)===room.revision?{unchanged:true}:snapshot(room,null));
      }
      if(op==="join"){
        if(room.game||room.seats.length>=E.MAX_PLAYERS)fail(409,"對局已開始或房間已滿，可選擇「觀戰」觀看對局。");
        const me=member(data.name,now,data.look);me.team=nextTeam(room);room.seats.push(me);room.revision++;room.last=Date.now();return json(200,{...snapshot(room,me),token:me.token});
      }
      const me=room.seats.find(p=>!p.left&&!p.bot&&authorization==="Bearer "+p.token);
      if(!me)return json(403,{error:"你已離開房間或已被移出。"});
      room.last=Date.now();
      const advanced=tick(room,now);
      if(advanced && op==="action")return json(200,{...snapshot(room,me),result:{message:"上一回合已結束，請確認新的行動者。"}});
      if(!op){if(Number(since??-1)===room.revision)return json(200,{unchanged:true});return json(200,snapshot(room,me));}
      let result;
      if(op==="chat"){
        if(typeof data.text!=="string" || !data.text.trim() || [...data.text.trim()].length>240)fail(400,"訊息限 1–240 字。");
        if(now-(me.lastChat||0)<650)fail(429,"請稍等一下再送出。");
        me.lastChat=now;
        (room.chat??=[]).push({id:room.revision+1,name:me.name,sender:me.id,text:data.text.trim(),at:now});
        room.chat=room.chat.slice(-10);

      }else if(op==="look"){
        me.look=validLook(data.look);
        if(room.game)room.game.players[room.seats.indexOf(me)].look=me.look;
      }else if(op==="bot"){
        if(room.game||room.host!==me)fail(403,"只有房主可在開局前調整電腦玩家。");
        if(data.remove){
          const i=room.seats.findLastIndex(p=>p.bot);
          if(i<0)fail(400,"沒有電腦玩家。");room.seats.splice(i,1);
        }else{
          if(room.seats.length>=E.MAX_PLAYERS)fail(409,"房間最多八人。");
          const rl=["easy","normal","hard","expert","rl"].includes(data.strategy) && typeof rlAction==="function";
          const strategy=rl?data.strategy:"classic";
          const number=1+room.seats.filter(p=>p.bot).length;
          room.seats.push({team:nextTeam(room),name:(rl?"RL ":"電腦 ")+number,left:false,bot:true,rl,strategy});
        }
      }else if(op==="team"){
        if(room.game||room.host!==me)fail(403,"只有房主可以設定隊伍。");
        if(typeof data.enabled==="boolean"){room.teams=data.enabled;room.seats.forEach((p,i)=>{p.team??=i%2;});}
        else{
          if(!room.teams || data.revision!==room.revision || !Number.isInteger(data.seat) || !room.seats[data.seat] || !Number.isInteger(data.team)||data.team<0||data.team>3)fail(409,"隊伍名單已變更，請重試。");
          room.seats[data.seat].team=data.team;
        }
      }else if(op==="start"){
        if(me!==room.host||room.game||room.seats.length<2)fail(409,"需要房主及至少兩位玩家。");
        if(room.teams && new Set(room.seats.map((p,i)=>p.team??i%2)).size<2)fail(409,"至少需要兩隊。");
        const size=roomSize(room);
        room.game=E.createGame(size.width,size.height,"online",Math.random,room.seats.length,room.shape);
        room.game.matchId=randomHex(16);
        E.randomizeMatch(room.game,seatRng);
        room.game.players.forEach((p,i)=>{
          const seat=room.seats[i];
          p.name=seat.name;p.look=seat.look;p.bot=!!seat.bot;p.rl=!!seat.rl;if(p.bot)p.strategy=seat.strategy??(p.rl?"rl":"classic");
          if(room.teams)p.team=seat.team??i%2;
        });
        armClock(room,now);
      }else if(op==="action"){
        const g=room.game;
        if(!g || g.over || room.seats[g.turn]!==me ||
           (data.matchId!=null && data.matchId!==g.matchId) ||
           (data.step==null?data.revision!==room.revision:data.step!==g.steps))fail(409,"回合已變更，請再試一次。");
        const a=data.action;if(!a||typeof a!=="object")fail(400,"缺少行動。");
        result=E.action(g,a);if(!result.ok)fail(400,result.message);if(a.type!=="equip")armClock(room,now);
      }else if(op==="leave"){
        depart(rooms,room,me,now," 離開了對局。");
        return json(200,{left:true});
      }else if(op==="kick"){
        if(me!==room.host)fail(403,"只有房主可以移出玩家。");
        const target=room.seats.find(p=>!p.left&&!p.bot&&p.id===data.id);
        if(!target||target===me)fail(409,"這位玩家已離房或無法移出。");
        depart(rooms,room,target,now," 被房主移出對局。");
        return json(200,snapshot(room,me));
      }else if(op==="rematch"){
        if(me!==room.host||!room.game?.over)fail(409,"請等本局結束後由房主操作。");
        room.game=null;room.seats=room.seats.filter(p=>!p.left);
      }
      room.revision++;return json(200,{...snapshot(room,me),result});
  };
}
module.exports=roomRules;
