// Each browser stores its seat credential locally. Invitations contain only a room code.
window.setupRooms=function({onChange,onExit,onLeave,notify,onLoot,onChat}){
  const $=id=>document.getElementById(id),dialog=$("room-dialog");
  let skew=0;
  const localServer=["localhost","127.0.0.1","[::1]"].includes(location.hostname);
  let session=null,room=null,busy=false,polling=false;
  let origin=localServer?location.origin:window.CQNetwork.publicGame.slice(0,-1);
  const codeInUrl=new URLSearchParams(location.search).get("room")?.toUpperCase();
  const key="corner-room-session";
  try{session=JSON.parse(sessionStorage.getItem(key));if(codeInUrl&&session?.code!==codeInUrl)session=null;}catch{}
  const error=text=>{$("room-error").textContent=text;};
  function remember(){try{if(session)sessionStorage.setItem(key,JSON.stringify(session));else sessionStorage.removeItem(key);}catch{}}
  function setAtHome(value){
    if(session && !!session.atHome!==value){session.atHome=value;remember();}
  }
  function open(){setAtHome(false);if(!dialog.open)dialog.showModal();}
  const wideDesk=matchMedia("(min-width:960px)");
  function chatParent(){return room?.game ? $(wideDesk.matches?"desk-chat":"match-chat") : $("lobby-chat");}
  wideDesk.addEventListener("change",()=>{if(room)chatParent().append($("party-chat"));});
  function openChat(){
    if(room?.game && session?.atHome)$("home-online").click();
    if(room?.game && dialog.open)dialog.close();
    if(room?.game && !wideDesk.matches)$("log-drawer").showPopover();
    if(room?.game && wideDesk.matches){for(const el of document.querySelectorAll(".battle-drawer:popover-open"))el.hidePopover();}
    if(!room?.game)open();
    $("party-chat").scrollIntoView({block:"center"});
    $("chat-input").focus({preventScroll:true});
  }
  $("match-chat-link").onclick=openChat;
  const notices=$("chat-notices");
  function showNotices(){
    if(!notices.children.length){if(notices.matches(":popover-open"))notices.hidePopover();return;}
    const modal=[...document.querySelectorAll("dialog[open]")].at(-1);
    const surface=modal||document.body;
    if(notices.parentNode!==surface)surface.append(notices);
    if(!notices.matches(":popover-open"))notices.showPopover();
  }
  for(const modal of document.querySelectorAll("dialog"))new MutationObserver(showNotices).observe(modal,{attributes:true,attributeFilter:["open"]});
  function flashChat(message){
    onChat?.();
    const button=document.createElement("button"),author=document.createElement("b"),snippet=document.createElement("span"),label=document.createElement("small");
    label.textContent=window.CQLang.t("房間新訊息");
    author.textContent=message.name;snippet.textContent=message.text;
    button.append(label,author,snippet);button.onclick=()=>{
      for(const modal of document.querySelectorAll("dialog[open]:not(#room-dialog)"))modal.close();
      for(const panel of document.querySelectorAll('[popover]:popover-open:not(#chat-notices)'))panel.hidePopover();
      notices.replaceChildren();showNotices();openChat();
    };
    notices.append(button);
    while(notices.children.length>3)notices.firstChild.remove();
    showNotices();
    setTimeout(()=>{button.remove();showNotices();},9000);
  }
  function present(next){
    if(room && next.revision<room.revision)return;
    const was=room;room=next;skew=(room.serverNow||Date.now())-Date.now();
    const panel=$("party-chat"), parent=chatParent();
    if(panel.parentNode!==parent)parent.append(panel);panel.hidden=!!session?.watch;
    const history=$("chat-history"), messages=(room.chat||[]).slice(-10);
    if(!was||was.code!==room.code||was.chat?.at(-1)?.id!==messages.at(-1)?.id){
      if(was?.code===room.code){
        const previous=was.chat?.at(-1)?.id??-1;
        const self=room.members.find(m=>m.seat===room.seat)?.id;
        for(const m of messages.filter(m=>m.id>previous && m.sender!==self).slice(-3))flashChat(m);
      }
      const follow=history.scrollHeight-history.scrollTop-history.clientHeight<30;
      history.replaceChildren(...messages.map(m=>{const row=document.createElement("p"),name=document.createElement("b");name.textContent=m.name;row.append(name,document.createTextNode(m.text));return row;}));
      if(!messages.length)history.textContent="還沒有訊息。";if(follow)history.scrollTop=history.scrollHeight;
    }
    $("match-chat-link").hidden=!room.game || !!session?.watch;
    $("match-leave").hidden=!room.game;
    $("match-leave").textContent=session?.watch?"離開觀戰":"離開房間";
    $("room-leave").textContent=session?.watch?"離開觀戰":"離開房間";
    $("bot-controls").hidden=!room.host||!!room.game;
    $("bot-add").disabled=room.members.length>=window.CornerQuest.MAX_PLAYERS;$("bot-remove").disabled=!room.members.some(m=>m.bot);
    $("room-entry").hidden=true;$("room-lobby").hidden=false;
    $("room-code").textContent=room.code;
    const sides=room.game?.sides || (room.shape==="auto"?Math.max(4,room.members.length):room.shape) || 4;
    $("room-map").textContent=window.CornerQuest.SHAPES[sides]+" · "+room.width+" × "+room.height+" · "+room.members.length+" / 8 席";
    $("room-invite").value=origin+"/?room="+room.code;
    window.CQLang.names(room.members.filter(m=>!m.bot).map(m=>m.name));
    $("team-switch").hidden=!room.host||!!room.game;
    $("room-teams").checked=!!room.teams;
    const portraits=window.CQWardrobe.roster(room.members);
    $("room-members").replaceChildren(...room.members.map(m=>{
      const li=document.createElement("li");li.textContent=m.name+(m.seat===room.seat?"（你）":"");
      const face=document.createElement("span");
      face.className="portrait "+window.CQWardrobe.faceClass(portraits[m.seat]);face.setAttribute("aria-hidden","true");li.prepend(face);
      if(m.bot && m.strategy){
        const tag=document.createElement("b");tag.className="difficulty";
        tag.textContent=window.CQArt.level(m.strategy);li.append(tag);
      }
      if(room.teams){
        if(room.host&&!room.game){
          const select=document.createElement("select");select.setAttribute("aria-label","隊伍");
          for(let t=0;t<4;t++)select.add(new Option(window.CornerQuest.teamLabel(t),t));
          select.value=String(m.team);select.onchange=()=>command("team",{seat:m.seat,team:Number(select.value),revision:next.revision});li.append(select);
        }else{const tag=document.createElement("b");tag.className="team-tag team-"+m.team;tag.textContent=window.CornerQuest.teamLabel(m.team);li.append(tag);}
      }
      if(m.host){const tag=document.createElement("strong");tag.className="host-tag";tag.textContent="房主";li.append(tag);}
      if(room.host && !m.host && !m.bot){
        const kick=document.createElement("button");kick.className="kick-member";kick.textContent="移出";
        kick.setAttribute("aria-label","移出 "+m.name);
        kick.onclick=()=>{if(confirm(window.CQLang.t("將「"+m.name+"」移出房間？")))command("kick",{id:m.id});};
        li.append(kick);
      }
      return li;
    }));
    $("room-start").hidden=!room.host||!!room.game;$("room-start").disabled=room.members.length<2;
    $("room-rematch").hidden=!room.host||!room.game?.over;
    $("room-status").textContent=room.game?(room.game.over?"本局已結束":"對局進行中"):room.members.length<2?"等候朋友加入，兩人即可出發。":room.host?"玩家已就緒，可以開局。":"等候房主開始對局。";
    $("online-button").textContent="我的房間";
    if(room.game&&!was?.game&&dialog.open)dialog.close();
    if(!room.game && !session?.atHome)open();
    // A chat-only revision should not replace the grid while the user aims.
    if(was?.game && room.game && was.game.matchId===room.game.matchId &&
       was.game.steps===room.game.steps && was.game.turn===room.game.turn &&
       was.game.over===room.game.over && was.members.length===room.members.length &&
       was.game.players.every((p,i)=>p.weapon===room.game.players[i].weapon && p.look===room.game.players[i].look) &&
       was.chat?.at(-1)?.id!==messages.at(-1)?.id)return;
    onChange(room, !!room.game && !was?.game, !!was?.game && !was.game.over && !!room.game?.over);
  }
  async function request(path,body,auth=session){
    const headers=body?{"Content-Type":"application/json"}:{};
    if(auth?.token)headers.Authorization="Bearer "+auth.token;
    const resp=await window.CQNetwork.request("/api/rooms"+path,{method:body?"POST":"GET",headers,body:body?JSON.stringify(body):undefined,cache:"no-store",signal:AbortSignal.timeout(12000)});
    let data;try{data=await resp.json();}catch{throw Error("此入口只供離線遊玩，請使用線上遊戲網址。");}
    if(!resp.ok)throw Object.assign(Error(data.error||"連線暫時失敗"),{status:resp.status});
    return data;
  }
  function reset(){$("match-chat-link").hidden=true;$("match-leave").hidden=true;$("chat-notices").replaceChildren();if($("winner-dialog").open)$("winner-dialog").close();$("party-chat").hidden=true;$("chat-input").value="";session=null;room=null;remember();history.replaceState(null,"",location.pathname);$("room-entry").hidden=false;$("room-lobby").hidden=true;$("online-button").textContent="線上房間";if(dialog.open)dialog.close();onExit();}
  async function refresh(){
    if(!session||busy||polling)return;polling=true;const ref=session;
    try{const data=await request("/"+ref.code+(ref.watch?"/watch":"")+"?since="+(room?.revision??-1));if(session!==ref)return;
      if(!data.unchanged)present(data);$("network-note").textContent="";error("");
    }catch(e){if(session!==ref)return;if([403,404,410].includes(e.status)){reset();notify(e.message);}else{$("network-note").textContent="連線中斷，正在重連…";error("正在嘗試重新連線。");}}finally{polling=false;}
  }
  let pendingLook=false;
  function sendLook(){
    if(!session || session.watch || !room)return;
    if(busy){pendingLook=true;return;}
    command("look",{look:window.CQWardrobe.equipped});
  }
  async function command(op,data={}){
    if(busy)return;busy=true;error("");dialog.setAttribute("aria-busy","true");
    const code=$("join-code").value.trim().toUpperCase();
    try{
      const entry=op==="create"||op==="join";
      if(op==="join"&&!/^[0-9A-F]{8}$/.test(code))throw Error("請輸入 8 碼房間代碼。");
      const path=op==="create"?"":op==="join"?"/"+code+"/join":"/"+session.code+"/"+op;
      const next=await request(path,data,entry?null:session);
      if(op==="leave"){onLeave();reset();return;}
      if(entry){session={code:next.code,token:next.token};remember();history.replaceState(null,"","?room="+next.code);}
      present(next);
      if(next.result?.loot)onLoot(next.result.loot);
      else if(next.result && (op!=="action" || !next.result.effect || next.result.effect==="equip"))notify(next.result.message);
      return true;
    }catch(e){error(e.message);if(!dialog.open)notify(e.message);}finally{
      busy=false;dialog.removeAttribute("aria-busy");
      if(pendingLook){pendingLook=false;sendLook();}
    }
  }
  $("online-button").onclick=async()=>{
    if(location.protocol==="file:"||["localhost","127.0.0.1"].includes(location.hostname)){
      try{const response=await window.CQNetwork.request("/api/config");if(!response.ok)throw Error();await response.json();}
      catch{location.href=window.CQNetwork.publicGame;return;}
    }
    open();
  };
  $("room-watch").onclick=async()=>{
    if(busy)return;
    const code=$("join-code").value.trim().toUpperCase();
    if(!/^[0-9A-F]{8}$/.test(code)){error("請輸入 8 碼房間代碼。");return;}
    busy=true;error("");
    try{
      const next=await request("/"+code+"/watch",undefined,null);
      session={code,watch:true};remember();history.replaceState(null,"","?room="+code);present(next);
    }catch(e){error(e.message);}finally{busy=false;}
  };
  function syncRoomSize(){
    const auto=$("room-auto-size").checked;
    const size=window.CornerQuest.recommendedSize(2,$("room-shape").value);
    for(const axis of ["width","height"]){
      const input=$("room-"+axis);input.disabled=auto;
      if(auto)input.value=size[axis];
    }
  }
  $("room-auto-size").onchange=syncRoomSize;$("room-shape").onchange=syncRoomSize;syncRoomSize();
  $("room-create").onclick=()=>command("create",{look:window.CQWardrobe.equipped,autoSize:$("room-auto-size").checked,name:$("room-name").value||"旅人 1",width:$("room-width").value,height:$("room-height").value,shape:$("room-shape").value});
  $("room-join").onclick=()=>command("join",{look:window.CQWardrobe.equipped,name:$("room-name").value||"旅人"});
  window.addEventListener("cq-look",sendLook);
  $("bot-add").onclick=()=>command("bot",{strategy:$("room-strategy").value});
  $("bot-remove").onclick=()=>command("bot",{remove:true});
  $("chat-form").onsubmit=async event=>{event.preventDefault();const input=$("chat-input"),text=input.value;if(text.trim()&&await command("chat",{text})&&input.value===text)input.value="";};
  $("room-teams").onchange=()=>command("team",{enabled:$("room-teams").checked});
  $("room-start").onclick=()=>command("start");$("room-rematch").onclick=()=>command("rematch");
  $("room-leave").onclick=()=>{if(session?.watch){reset();return;}if(!room?.game||room.game.over||confirm(window.CQLang.t("離開會退出這場對局，確定離開？")))command("leave");};
  $("match-leave").onclick=()=>$("room-leave").click();
  for(const button of document.querySelectorAll("[data-postgame-leave]"))button.onclick=$("match-leave").onclick;
  $("room-copy").onclick=async()=>{try{await navigator.clipboard.writeText($("room-invite").value);notify("已複製邀請連結");}catch{$("room-invite").select();}};
  function backFromRoom(){
    if(session && !room?.game) $("back-home").click();
    else dialog.close();
  }
  $("room-close").onclick=backFromRoom;
  dialog.addEventListener("cancel",event=>{event.preventDefault();backFromRoom();});
  if(codeInUrl){$("join-code").value=codeInUrl;if(!session)open();}
  if(localServer)window.CQNetwork.request("/api/config").then(r=>r.json()).then(d=>{
    if(d.publicOrigin)origin=d.publicOrigin.replace(/\/$/,"");
    if(room)$("room-invite").value=origin+"/?room="+room.code;
  }).catch(()=>{});
  setInterval(refresh,1100);setTimeout(refresh,0);
  return {open,setAtHome,get atHome(){return !!session?.atHome;},get members(){return room?.members||[];},get watching(){return !!session?.watch;},act:a=>command("action",{action:a,revision:room?.revision,step:room?.game?.steps,matchId:room?.game?.matchId}),get remaining(){return (room?.deadline||0)-Date.now()-skew;},get seat(){return room?.seat??-1;},get active(){return !!session;},get playing(){return !!room?.game;}};
};
