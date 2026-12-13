(() => {
  "use strict";
  const E = window.CornerQuest,
    $ = (id) => document.getElementById(id),
    STORAGE = "corner-quest-v1";
  const targetedItems = ["bomb", "teleport", "jump"];
  const paths = {
    pack: '<path d="M8 7V5a4 4 0 0 1 8 0v2M5 8q7-5 14 0l2 11q0 3-4 3H7q-4 0-4-3z"/><path d="M5 9q7 6 14 0m-9 2h4v4h-4zM7 18h10"/>',
    cardback: '<circle cx="12" cy="12" r="7.7" stroke-width=".7"/><path d="m12 1 2.4 8.6L23 12l-8.6 2.4L12 23l-2.4-8.6L1 12l8.6-2.4Z" fill="currentColor" stroke="none"/><path d="m12 6 1.4 6-1.4 6-1.4-6Z" fill="#fcdf9d"/>',
    teleport:
      '<ellipse cx="12" cy="12" rx="7" ry="10"/><path d="m7 13 10-3m-4-1 4 1-2 4"/>',
    jump: '<path d="M2 17c4-15 15-15 19-2m-6-2 6 3 1-6M2 20h5m10 0h5"/>',
    dart: '<path d="m12 2 3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/><circle cx="12" cy="12" r="2"/>',
    ring: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/>',
    hammer: '<path d="m3 20 10-12m-4-4 3-3 9 8-3 4z"/>',
    fire: '<path d="m3 22 9-10m-1 0c-3-5 3-6 3-11 5 5 8 9 3 12-2 1-4 1-6-1z"/>',
    compass:
      '<path d="M12 2v4m0 12v4M2 12h4m12 0h4M7 7l10 10M7 17 17 7"/><path d="m12 7 5 5-5 5-5-5z"/>',
    move: '<path d="M12 3v18M3 12h18m-12-6 3-3 3 3m-6 12 3 3 3-3M6 9l-3 3 3 3m12-6 3 3-3 3"/>',
    sword: '<path d="m14 4 6-1-1 6-10 10-4-4zM3 13l8 8m-8 0 4-4m4-6 5-5"/>',
    fist: '<path d="M7 12V6a2 2 0 0 1 4 0v5-7a2 2 0 0 1 4 0v7-5a2 2 0 0 1 4 0v6-3a2 2 0 0 1 3 1v5c0 5-3 7-7 7h-3c-3 0-4-2-6-5L3 13a2 2 0 0 1 3-2l3 3" transform="translate(-1 -1) scale(.95)"/>',
    bow: '<path d="M5 3c13 1 16 14 16 16L5 3Zm0 0L3 21l18-2M4 20 17 7m-4 0h4v4"/>',
    spear: '<path d="m3 21 13-13m-2-3 7-2-2 7-5-5Z"/>',
    axe: '<path d="m5 21 12-17m-5 0c0 5 3 8 8 9l2-8-8-4z"/>',
    crossbow:
      '<path d="m5 20 13-15m-4 0 4 0 1 4M3 8c7-2 11 2 13 10M3 8l13 10M6 19l3 2"/>',
    wand: '<path d="m4 21 10-12m2-8 1.5 3.5L21 6l-3.5 1.5L16 11l-1.5-3.5L11 6l3.5-1.5ZM4 4v4M2 6h4m14 8v4m-2-2h4"/>',
    rock: '<path d="m3 11 5-7 8 1 5 7-3 8H6z" fill="currentColor" opacity=".18"/><path d="m3 11 5-7 8 1 5 7-3 8H6zM8 4l2 8-4 8m4-8 11 0m-11 0 6-7"/>',
    potion:
      '<path d="M9 3h6v5l4 6v4a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3v-4l4-6V3Zm-1 0h8M6 14h12m-6 2v3m-1.5-1.5h3"/><path d="M6 14h12v4a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z" fill="currentColor" opacity=".13"/>',
    medkit:
      '<rect x="3" y="7" width="18" height="14" rx="3"/><path d="M8 7V3h8v4m-4 4v6m-3-3h6"/>',
    heart:
      '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>',
    bomb: '<circle cx="10" cy="14" r="7"/><path d="m14 8 2-3 3 1 1-3m0-2v2m1 2h2M6 12l1-2"/><path d="M14 9a7 7 0 0 1-8 11" fill="currentColor" opacity=".15"/>',
    shield: '<path d="m12 2 8 3v7c0 5-8 10-8 10S4 17 4 12V5zM12 6v11"/>',
    scan: '<path d="M5 3h13v15H7a2 2 0 0 0 0 4h13a2 2 0 0 0 2-2V6h-4M5 3v15m5-11h4m-4 4h4"/><circle cx="5" cy="3" r="2"/>',
    trap: '<path d="M2 20h20M4 20l3-11 3 11m1 0 3-15 3 15m0 0 3-9 2 9"/>',
    leaf: '<path d="M5 20c-6-13 7-16 16-17 0 13-5 20-14 16m-2 3 12-14"/>',
    sound:
      '<path d="M11 4 6 8H2v8h4l5 4V4Zm4 4c3 2 3 6 0 8m3-11c5 4 5 10 0 14"/>',
    mute: '<path d="M11 4 6 8H2v8h4l5 4V4Zm5 5 6 6m0-6-6 6"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v1"/>',
    people:
      '<circle cx="9" cy="7" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3m0-17a3 3 0 0 1 0 6m3 3a6 6 0 0 1 3 5v3"/>',
    pawn: '<path d="M5 20c0-5 2-8 7-8s7 3 7 8H5Z" fill="currentColor" stroke="none"/><path d="M7 10c0-4 1-7 5-7s5 3 5 7l-5 3Z" fill="currentColor"/><path d="M8 9h8l-1 4h-6z" fill="#f5efd9" stroke="none"/><path d="M10 10.5h.1m3.8 0h.1" stroke="#3c5141" stroke-width="1.6"/><path d="m6 17 12 0m-6-3v6" stroke="#f1f0dc" opacity=".45"/>',
    rogue:
      '<path d="M5 20c0-5 2-7 7-7s7 2 7 7Z" fill="currentColor"/><path d="m5 10 7-8 7 8-7 5z" fill="currentColor"/><path d="M8 9h8l-2 4h-4z" fill="#f5efd9" stroke="none"/><path d="M10 10.5h.1m3.8 0h.1" stroke="#3c5141" stroke-width="1.6"/><path d="m7 19 10-4" stroke="#f1f0dc" opacity=".5"/>',
    mage: '<path d="M5 21c0-5 3-8 7-8s7 3 7 8Z" fill="currentColor"/><path d="m7 9 4-8 5 8H7Zm-2 1h14" fill="currentColor"/><path d="M8 10h8l-2 4h-4z" fill="#f5efd9" stroke="none"/><path d="M10 11.5h.1m3.8 0h.1" stroke="#3c5141" stroke-width="1.6"/><path d="m12 16 .5 1.5L14 18l-1.5.5L12 20l-.5-1.5L10 18l1.5-.5z" fill="#e8e6c2" stroke="none"/>',
    guardian: `
      <g stroke="#53363c" stroke-width=".9">
        <path d="M7 16h10l1 6h-5l-1-3-1 3H6z" fill="#61444a"/>
        <path d="m5 13 4-2h6l4 2 2 5-4 1-1-2v2H8v-2l-1 2-4-1z" fill="currentColor"/>
        <path d="M7 7a5 5 0 0 1 10 0v4l-2 3H9l-2-3z" fill="#f4c79e"/>
        <path d="M5.5 9 6 6a6 6 0 0 1 12 0l.5 3-3-1-3 1-4-1z" fill="currentColor"/>
        <path d="M11 2h2v8l-1 1-1-1z" fill="#ecc788"/>
        <path d="m8 15 4 2 4-2" fill="none" stroke="#f1cc91"/>
      </g><path d="M9.4 10h.2m4.8 0h.2" stroke="#432d34"/> `,
    oracle: `
      <g stroke="#304859" stroke-width=".9">
        <path d="M10 12 7 14 4 21q8 3 16 0l-3-7-3-2z" fill="currentColor"/>
        <path d="m9 15 3 5 3-5m-3 5v2" fill="none" stroke="#d7ebee"/>
        <path d="M5 15 7 6q1-4 5-5 5 1 6 6l1 8-4-2H9z" fill="currentColor"/>
        <path d="M7.5 8q4-5 9 0l-1 4-3.5 2.5L9 13z" fill="#f0ceae"/>
        <path d="m7 8 4-4-1 5-2 5-2 1zm10 0-3-3 1 7 3 3z" fill="#e0e7df"/>
      </g><path d="M10 10h.15m3.7 0h.15" stroke="#304554"/><path d="m11 4 1-2 1 2-1 2z" fill="#fff2b6" stroke="none"/>`,
    merchant: `
      <g stroke="#533a2e" stroke-width=".9">
        <path d="M8 17h8l1 5h-4l-1-2-1 2H7z" fill="#63493d"/>
        <path d="M5 15q2-3 6-3h3q4 0 5 4l1 3-4 1H7l-3-1z" fill="currentColor"/>
        <path d="M7 7q5-4 10 0v4q-1 3-5 3.5Q8 14 7 11z" fill="#c48d65"/>
        <path d="M5 8Q4 4 8 3q1-2 4-2 6 0 7 5l-1 2-5 1z" fill="#e2ae52"/>
        <path d="M6 5q5 2 11-1M8 14l7 4" fill="none" stroke="#805728"/>
        <path d="m15 16 5 1-1 4-5-1z" fill="#e6bd7e"/>
      </g><path d="M9.5 10.5h.2m4.4 0h.2" stroke="#422f29"/>`,
    scout: `
      <g stroke="#382d4a" stroke-width=".9">
        <path d="M8 16h8l2 6h-5l-1-3-2 3H6z" fill="#49394f"/>
        <path d="M7 13q5-3 10 0l4 7-5-1-2 1-3-2-7 2z" fill="currentColor"/>
        <path d="M6 12V7a6 6 0 0 1 12 0v6l-3-1H9z" fill="#393144"/>
        <path d="m7 8 4-3 2 2 3-.5 1 2-1 3-4 2-4-2z" fill="#e8bb9e"/>
        <path d="m7 8 5 1 5-1-1 3-4-.5-4 .5z" fill="#705687"/>
        <path d="m8 14 7 2 4-2-2 3-5 1z" fill="#bea1ce"/>
      </g><path d="M9 9.5h.65m4.7 0H15" stroke="#f6e6bb" stroke-width=".9"/>`,
    ranger:
      '<path d="M5 21c0-5 2-8 7-8s7 3 7 8Z" fill="currentColor"/><path d="M7 9c0-7 10-7 10 0M5 9h14m-3-3 4-4" fill="currentColor"/><path d="M8 10h8l-2 4h-4z" fill="#f5efd9" stroke="none"/><path d="M10 11.5h.1m3.8 0h.1" stroke="#3c5141" stroke-width="1.6"/><path d="m7 16 10 4" stroke="#f1f0dc" opacity=".5"/>',
  };
  const svg = (name, cls = "") =>
    `<svg viewBox="0 0 24 24" class="${cls}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.compass}</svg>`;
  const {relic}=window.CQArt;
  const escape = (value) =>
    String(value).replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  let portraits=[];
  const reactions=window.createReactions();
  let reactionTimer;
  const faceClass=id=>window.CQWardrobe.faceClass(portraits[id],reactions.current(id,performance.now()));
  const portrait = id => `<div class="avatar portrait ${faceClass(id)}" data-emote-seat="${id}" aria-hidden="true"></div>`;
  function expireReactions(){
    // Update the portraits in place, preserving the cube rotation, focus and aim.
    for(const node of document.querySelectorAll("[data-emote-seat]")){
      const seat=Number(node.dataset.emoteSeat);
      if(!node.isConnected || portraits[seat]==null)continue;
      node.className=(node.classList.contains("avatar")?"avatar ":"")+"portrait "+faceClass(seat);
    }
    scheduleReactions();
  }
  function scheduleReactions(){
    clearTimeout(reactionTimer);
    const now=performance.now(),until=reactions.next(now);
    if(Number.isFinite(until))reactionTimer=setTimeout(expireReactions,Math.ceil(until-now)+12);
  }
  let state,
    mode = "move",
    selectedWeapon = null,
    timer = null,
    toastTimer = null,
    gameToken = 0,
    recent = null;
  const home = $("landing");
  const header=document.querySelector(".header"),settings=header.querySelector("nav"),credits=document.querySelector(".game-credits");
  let hasLocalGame = false;
  function syncHomeActions(){
    $("home-online").textContent = rooms.playing ? (state.over ? "查看線上對局結果" : "返回線上對局") : rooms.active ? "返回線上房間" : "和朋友連線";
    $("home-local").hidden = rooms.active;
    $("home-resume").hidden = !hasLocalGame || rooms.active;
    $("home-resume").textContent = state.over ? "查看上次對局結果" : "繼續上次的對局 →";
    $("home-match-note").hidden = !rooms.playing || state.over;
  }
  const sound=window.CQSound;
  sound.setup(svg);
  function showScreen(play) {
    for(const panel of $("play-screen").querySelectorAll(":popover-open"))panel.hidePopover();
    (play?$("match-settings"):header).append(settings);
    (play?$("match-credits"):document.body).append(credits);

    setBoardZoom(100);
    hidePawnStatus();

    $("loot-notice").replaceChildren();
    if(!play)sound.scene(null);
    home.hidden = play;
    $("play-screen").hidden = !play;
    document.body.classList.toggle("at-home", !play);
    syncHomeActions();
    window.scrollTo(0, 0);
  }
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE));
    state = E.restoreGame(saved);
    hasLocalGame = !!state;
  } catch {}
  if (!state) state = E.createGame();
  const rooms=window.setupRooms({
    notify:toast, onLoot:showLoot, onChat:()=>sound.play("chat"),
    onChange(room, started, finished){
      clearTimeout(timer);
      if(!room.game){syncHomeActions();if($("winner-dialog").open)$("winner-dialog").close();render();return;}
      if(state.matchId!==room.game.matchId || state.turn!==room.game.turn ||
         state.steps!==room.game.steps || room.game.over)mode="move";
      if(!rooms.atHome && (started || state.mode!=="online"))showScreen(true);
      const previous=state;
      state=room.game;syncHomeActions();render();
      if(home.hidden){
        if(previous.matchId===state.matchId){
          if(previous.steps<state.steps){
            playAction(previous.players.filter(p=>p.alive).length);
            showDamage(previous.players);
          }
          else if(finished)playResult();
        }else if(started && !state.steps)sound.play("start");
      }
      if(finished)announceResult();
    },
    onExit(){let saved;try{saved=E.restoreGame(JSON.parse(localStorage.getItem(STORAGE)));}catch{} hasLocalGame=!!saved;state=saved||E.createGame();mode="move";showScreen(false);render();scheduleAI();},
    onLeave(){if(state.mode==="online"&&!state.over&&!rooms.watching)recordMatch("left");}
  });
  const humanTurn = () =>
    !state.over && (rooms.active ? rooms.playing && state.turn===rooms.seat : state.mode === "local" ? !E.current(state).bot : state.turn === 0);
  function save() {
    if(rooms.active||state.mode==="online")return;
    try {
      localStorage.setItem(STORAGE, JSON.stringify(state));
    } catch {}
  }
  function playResult(){
    const winner=state.players[state.winner];
    const me=state.players[ownSeat()];
    const won=state.mode==="local" || rooms.watching || me && winner && (winner.id===me.id || E.allied(me,winner));
    sound.play(!winner?"draw":won?"win":"loss",.38);
  }
  function playAction(aliveBefore){
    const cues=state.sounds||[];
    cues.forEach((kind,i)=>sound.play(kind,.14*i));
    if(state.players.filter(p=>p.alive).length<aliveBefore)sound.play("drop",.24);
    if(state.over)playResult();
    else if(humanTurn() && state.mode!=="local")sound.play("turn",.34);
  }
  let feedbackGame=null, privateNotes=[];
  function ownSeat(){
    if(state.mode==="online")return rooms.watching?-1:rooms.seat;
    return state.mode==="solo"?0:state.turn;
  }
  function drawFeeds(){
    const match=state.matchId||state;
    if(feedbackGame!==match){feedbackGame=match;privateNotes=[];}
    const seat=ownSeat(),list=$("desk-events");
    const entries=[...privateNotes.filter(n=>n.playerId===seat),...state.logs]
      .sort((a,b)=>(b.at||0)-(a.at||0)).slice(0,10);
    if(!entries.length)entries.push({text:"尚無動態"});
    list.replaceChildren(...entries.map(entry=>{
      const li=document.createElement("li");
      li.textContent=entry.text;
      if(seat>=0 && entry.playerId===seat)li.classList.add("personal");
      if(entry.kind==="danger")li.classList.add("danger");
      return li;
    }));
  }
  function toast(message) {
    if(home.hidden && !document.querySelector("dialog[open]")){privateNotes.unshift({text:message,at:Date.now(),playerId:ownSeat()});privateNotes=privateNotes.slice(0,10);drawFeeds();return;}
    $("toast").textContent = message;
    $("toast").classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => $("toast").classList.remove("show"), 2400);
  }
  function hearts(p, large = false) {
    return `<div class="hearts">${Array.from({ length: p.maxHp }, (_, i) => svg("heart", i >= p.hp ? "empty-heart" : "")).join("")}${large ? `<small>${p.hp} / ${p.maxHp}</small>` : ""}${p.armor ? `<small>◇ ${p.armor}</small>` : ""}</div>`;
  }
  function armaments(p){
    const counts=new Map();
    for(const key of p.weapons)counts.set(key,(counts.get(key)||0)+1);
    if(p.items.bomb>0)counts.set("bomb",p.items.bomb);
    return counts;
  }
  function arsenal(p){
    const counts=armaments(p);
    return '<div class="arsenal" aria-label="全部武器">'+(counts.size?[...counts].map(([key,n])=>'<span '+(p.weapon===key?'class="equipped"':'')+'>'+relic(key)+(E.WEAPONS[key]||E.ITEMS[key]).name+' ×'+n+'</span>').join(''):'空手')+'</div>';
  }
  const bagButton = $("pack-shortcut");
  const edgePanels=[
    {button:bagButton,panel:$("pack")}
  ];
  let hoverPanel=null, previousEdge=null, edgeTimer=null;
  function closeHoverPanel(){
    if(hoverPanel?.matches(":popover-open"))hoverPanel.hidePopover();
    hoverPanel=null;clearTimeout(edgeTimer);edgeTimer=null;
  }
  for(const {button,panel} of edgePanels){
    button.popoverTargetElement=panel;
    button.onclick=event=>{
      event.preventDefault();
      if(hoverPanel===panel && panel.matches(":popover-open"))hoverPanel=null;
      else if(panel.matches(":popover-open"))panel.hidePopover();
      else {closeHoverPanel();panel.showPopover();}
    };
    panel.addEventListener("toggle",()=>{
      const open=panel.matches(":popover-open");
      button.setAttribute("aria-expanded",String(open));
      if(!open && hoverPanel===panel)hoverPanel=null;
    });
    panel.addEventListener("focusin",()=>{if(hoverPanel===panel)hoverPanel=null;});
  }
  function queueHoverClose(){
    if(hoverPanel && !edgeTimer)edgeTimer=setTimeout(closeHoverPanel,240);
  }
  document.addEventListener("pointermove",event=>{
    if(!home.hidden || event.pointerType!=="mouse" || event.buttons || document.querySelector("dialog[open]"))return;
    const target=event.target;
    if(edgePanels.some(({panel})=>panel.contains(target))){
      clearTimeout(edgeTimer);edgeTimer=null;previousEdge=null;return;
    }
    const handle=edgePanels.find(({button})=>button.contains(target));
    const edge=handle || (event.clientY>=innerHeight-9 && !target.closest("button") ? edgePanels[0] : null);
    if(!edge){previousEdge=null;queueHoverClose();return;}
    clearTimeout(edgeTimer);edgeTimer=null;
    if(previousEdge===edge)return;
    previousEdge=edge;
    if(edge.panel.matches(":popover-open"))return;
    if(document.querySelector(".battle-drawer:popover-open,#overview:popover-open,#audio-panel:popover-open") && !hoverPanel)return;
    closeHoverPanel();edge.panel.showPopover();hoverPanel=edge.panel;
  });
  document.documentElement.addEventListener("pointerleave",()=>{previousEdge=null;queueHoverClose();});
  $("pack-emblem").innerHTML = $("pack-shortcut-icon").innerHTML = relic("pack");
  $("pack-owner").onchange = () => renderPack(E.current(state));
  function renderPack(active){
    const select = $("pack-owner");
    const shared = state.mode === "local";
    select.hidden = !shared;
    if(shared && select.options.length !== state.players.length + 1){
      select.replaceChildren(new Option("跟隨回合", ""), ...state.players.map(q => new Option(q.name, String(q.id))));
    }
    const owner = shared && select.value !== "" ? state.players[Number(select.value)] : state.mode === "solo" ? state.players[0] : rooms.seat >= 0 ? state.players[rooms.seat] : active;
    const counts=armaments(owner);
    for(const [key,n] of Object.entries(owner.items)) if(n>0 && key!=="bomb") counts.set(key,n);
    const total = [...counts.values()].reduce((sum,n)=>sum+n,0);
    $("pack-title").textContent = shared || rooms.watching ? owner.name+"的背包" : "我的背包";
    $("pack-count").textContent = total+" 件";
    $("pack-total").textContent = total;
    $("pack-cards").innerHTML = [...counts].map(([key,n])=>{
      const weapon=E.WEAPONS[key], item=weapon||E.ITEMS[key];
      const detail=weapon ? "傷害 "+weapon.damage+" · "+E.rangeLabel(weapon) : item.desc;
      const mine = owner.id===active.id && humanTurn();
      const fullHp=!weapon && ["potion","medkit"].includes(key) && owner.hp===owner.maxHp;
      const canUse=mine && !fullHp;
      return `<button type="button" class="pack-card ${weapon||key==="bomb"?"arm":"supply"}" data-gear="${key}" ${canUse?"":"disabled"}><i>${relic(key)}</i><span class="gear-detail"><b>${item.name}</b> <strong>×${n}</strong><small>${detail}</small></span>${fullHp?"<em>生命已滿</em>":""}</button>`;
    }).join("") || '<p class="pack-empty">背包是空的，翻開卡牌尋找裝備。</p>';
  }
  // Compare only successive positions in the same game. Polls, gear changes
  // and profile updates must never replay a damage notice.
  function showDamage(before){
    if(!home.hidden || rooms.watching)return;
    for(const p of state.players){
      if(state.mode==="local" ? p.bot : p.id!==ownSeat())continue;
      const old=before[p.id];
      if(!old)continue;
      const hp=old.hp-p.hp,armor=old.armor-p.armor;
      if(hp<=0 && armor<=0)continue;
      const title=hp>0?"受到傷害":"護盾抵擋";
      const loss=[hp>0?"♥ −"+hp:"",armor>0?"◇ −"+armor:""].filter(Boolean).join("  ");
      showNotice(p,"hurt","",title,loss,"目前生命 "+p.hp+" / "+p.maxHp);
    }
  }
  function showNotice(owner,mood,icon,category,title,detail){
    const notice=$("loot-notice"),card=document.createElement("div");
    card.className="loot-card "+mood;
    const face=window.CQWardrobe.faceClass(portraits[owner.id],mood);
    card.innerHTML=`<span class="crew-face ${face}" aria-hidden="true"></span>${icon?"<i>"+icon+"</i>":""}<div><small>${escape(owner.name)} · ${category}</small><b>${title}</b><span>${detail}</span></div>`;
    notice.append(card);
    while(notice.children.length>2)notice.firstChild.remove();
    setTimeout(()=>card.remove(),2900);
    return card;
  }
  const pack=$("pack");
  function positionNotices(){
    const extra=innerWidth<960 && pack.matches(":popover-open")?pack.offsetHeight:0;
    $("loot-notice").style.setProperty("--pack-offset",extra+"px");
  }
  new ResizeObserver(positionNotices).observe(pack);
  window.addEventListener("resize",positionNotices);
  function showLoot({key,player}){
    if(!home.hidden)return;
    const owner=state.players[player], weapon=E.WEAPONS[key], item=weapon||E.ITEMS[key];
    const instant=key==="heart"||key==="shield";
    const count=weapon?owner.weapons.filter(k=>k===key).length:owner.items[key];
    const detail=instant ? (key==="heart"?"目前生命 "+owner.hp+" / "+owner.maxHp:"目前護甲 "+owner.armor) : "背包現有 "+count+" 件"+(weapon?" · 已裝備":"");

    const card=showNotice(owner,"loot",relic(key),instant?"立即生效":"收入背包",item.name,detail);
    if(!instant && !matchMedia("(prefers-reduced-motion: reduce)").matches){
      const gem=card.querySelector("i").cloneNode(true);
      gem.setAttribute("aria-hidden","true");gem.className="loot-flight";
      document.body.append(gem);
      const from=card.querySelector("i").getBoundingClientRect(), to=bagButton.getBoundingClientRect();
      gem.style.left=from.left+"px";gem.style.top=from.top+"px";
      const flight=gem.animate([{opacity:0,transform:"scale(.9)"},{opacity:1,offset:.12},{opacity:.8,transform:`translate(${to.x+to.width/2-from.x-20}px,${to.y+to.height/2-from.y-20}px) scale(.28)`}],{delay:580,duration:640,easing:"ease-in-out"});
      flight.onfinish=()=>gem.remove();
    }
  }
  let lastTick;
  function updateClock(){
    if (!home.hidden) return;
    const el=$("turn-clock");if(!el)return;
    el.hidden=state.over||(rooms.active&&!rooms.playing);if(el.hidden)return;
    const online=state.mode==="online";
    if(!online&&!state.localDeadline){state.localDeadline=Date.now()+35000;save();}
    const seconds=Math.max(0,Math.ceil((online?rooms.remaining:state.localDeadline-Date.now())/1000));
    el.textContent=seconds>30?"準備 "+(seconds-30)+" 秒":"行動 "+seconds+" 秒";
    el.classList.toggle("urgent",seconds<=8);
    const tick=state.matchId+"-"+state.steps+"-"+seconds;
    if(seconds>0 && seconds<=3 && tick!==lastTick && humanTurn()){
      lastTick=tick;
      sound.play(seconds===1?"last":"tick");
    }
    if(!online&&!seconds&&!rooms.active&&!document.querySelector("dialog[open]"))perform({type:"pass"},true);
  }
  let revealRemaining=false;
  function recordMatch(status){
    if(!state.matchId){
      if(state.mode==="online")return;
      state.matchId=Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,"0")).join("");save();
    }
    const winner=state.players[state.winner];
    window.matchJournal.record({id:state.matchId,mode:state.mode,players:state.players.length,round:state.round,
      status:status||(state.over?(winner?"ended":"draw"):"playing"),winner:winner?E.victory(winner):""});
  }
  function renderInitiative(){
    const bar=$("initiative");
    bar.hidden=state.over;
    if(state.over)return;
    const order=state.turnOrder || state.players.map(p=>p.id);
    const start=order.indexOf(state.turn);
    const upcoming=order.slice(start).concat(order.slice(0,start));
    const buttons=upcoming.map(id=>state.players[id]).filter(p=>p.alive).map(p=>{
      const button=document.createElement("button");
      button.type="button";
      button.style.setProperty("--player",p.color);
      button.title=p.name+(p.team!=null?" · "+E.teamLabel(p.team):"")+" · "+p.hp+"/"+p.maxHp;
      button.setAttribute("aria-label",button.title);
      if(p.id===state.turn)button.setAttribute("aria-current","step");
      const label=document.createElement("span");
      label.textContent=p.name;
      if(p.team!=null){
        const team=document.createElement("em");
        team.textContent=String.fromCharCode(65+p.team);
        team.className="team-tag team-"+p.team;
        label.prepend(team);
      }
      const health=document.createElement("small");
      health.textContent="♥ "+p.hp+(p.armor?" ◇ "+p.armor:"");
      button.innerHTML=portrait(p.id);
      button.append(label,health);
      button.onclick=()=>{
        locate(p.x,p.y);
        inspectPawn($("board").querySelector('[data-player="'+p.id+'"]'));
      };
      return button;
    });
    const heading=document.createElement("b");
    heading.textContent="行動順序";
    bar.replaceChildren(heading,...buttons);
  }
  function render() {
    sound.scene(home.hidden?state:null);
    if(!state.over)revealRemaining=false;
    $("reveal-cards").hidden=!state.over;
    $("reveal-cards").textContent=revealRemaining?"顯示對局原貌":"揭曉剩餘卡牌";
    const p = E.current(state),
      isHuman = humanTurn();
    if(mode!=="attack")selectedWeapon=null;
    const weapon=selectedWeapon??p.weapon;
    document.body.classList.toggle("thinking", !isHuman && !state.over);
    const online = state.mode === "online";
    if(online ? rooms.playing&&!rooms.watching : hasLocalGame&&!rooms.active&&home.hidden)recordMatch();
    portraits=window.CQWardrobe.roster(state.players,!online);
    reactions.observe(state,performance.now());
    scheduleReactions();
    $("style-result").hidden=online && rooms.watching;
    if($("overview").matches(":popover-open"))drawOverview();
    renderInitiative();
    const roster = online ? state.players.filter(p=>rooms.members.some(m=>m.seat===p.id)) : state.players;
    $("again-button").hidden = rooms.watching;
    renderPack(p);
    $("players").style.setProperty("--seats",Math.min(4,roster.length));
    $("players").innerHTML = roster
      .map(
        (q) =>
          `<article data-seat="${q.id}" class="player-card ${q.id === state.turn && !state.over ? "active" : ""} ${!q.alive ? "dead" : ""}" style="--player:${q.color}">${portrait(q.id)}<div class="player-meta"><div class="player-name">${escape(q.name)} ${q.team!=null?`<b class="team-tag team-${q.team}">${E.teamLabel(q.team)}</b>`:""} ${online && rooms.members.some(m=>m.host && m.seat===q.id)?'<span class="host-tag">房主</span>':""} <small>${q.bot && q.strategy?window.CQArt.level(q.strategy):q.rl?"RL":q.bot?"電腦":state.mode==="online"&&q.id===rooms.seat?"你":state.mode === "solo" ? (q.id === 0 ? "你" : "AI") : ""}</small></div>${hearts(q,true)}<small class="player-loc">${String.fromCharCode(65+q.x)}${q.y+1}</small>${arsenal(q)}</div>${q.id === state.turn && !state.over ? '<span class="turn-badge">行動中</span>' : ""}${!q.alive ? '<span class="turn-badge">已淘汰</span>' : ""}</article>`,
      )
      .join("");
    $("board-size").textContent = `${E.SHAPES[state.sides||4]} · ${state.sides===9?state.width/3:state.width} × ${state.sides===9?state.width/3:state.height}`;
    $("center-pawn").disabled=state.over;
    const vertical=portraitLayout.matches && state.width>state.height && state.sides!==9;
    const columns=vertical?state.height:state.width, rows=vertical?state.width:state.height;
    viewport.classList.toggle("vertical-map",vertical);
    $("column-labels").style.gridTemplateColumns = `repeat(${columns},1fr)`;
    $("column-labels").innerHTML = Array.from(
      { length: columns },
      (_, i) => `<span>${vertical?i+1:String.fromCharCode(65+i)}</span>`,
    ).join("");
    $("row-labels").style.gridTemplateRows = `repeat(${rows},1fr)`;
    $("row-labels").innerHTML = Array.from(
      { length: rows },
      (_, i) => `<span>${vertical?String.fromCharCode(65+i):i+1}</span>`,
    ).join("");
    $("board").style.gridTemplateColumns = `repeat(${columns},minmax(0,1fr))`;
    const bounds=E.zone(state),nextShrink=state.round<8?8:8+4*(Math.floor((state.round-8)/4)+1);
    const final=bounds.left===Math.floor((state.width-1)/2)&&bounds.top===Math.floor((state.height-1)/2);
    $("storm-note").textContent=state.round<8?"安全區完整 · 第 8 輪首次縮圈":(bounds.right<0?"全圖濃霧":final?"最終安全區 · 第 "+nextShrink+" 輪全圖起霧":"下次縮圈：第 "+nextShrink+" 輪")+" · 圈外每輪扣 1 血";
    const upcoming=state.stormPlan?.find(stage=>stage.round>state.round);
    if(state.stormPlan)$("storm-note").textContent=upcoming?"第 "+upcoming.round+" 輪縮圈 · 尚有 "+(upcoming.round-state.round)+" 輪 · 虛線格將進入霧區":"最終安全區 · 第 "+(state.stormPlan.at(-1).round+20)+" 輪仍未分勝負則平手";
    const tileMarkup = state.tiles
      .map((t) => {
        if(t.type==="void")return '<span class="board-void" aria-hidden="true"></span>';
        const q = E.occupant(state, t.x, t.y),
          covered = !t.revealed && !(state.over&&revealRemaining);
        const movable =
          isHuman &&
          ["move", "attack", "jump", "teleport"].includes(mode) &&
          E.canLand(state, p, t, mode==="attack"?"move":mode);
        const inRange = isHuman && mode === "attack" && E.inWeaponRange(p, t, weapon,state);
        const target =
          isHuman && mode === "attack" && q && E.canAttack(state, p, q, weapon);
        const bomb = isHuman && mode === "bomb" && E.distance(p, t,state) <= 3;
        let classes = `tile ${covered ? "covered" : t.type === "empty" ? "floor" : t.type === "rock" ? "rock" : `item ${t.type}`}`;
        if(upcoming&&!E.zoneDistance(bounds,t,state)&&E.zoneDistance(upcoming,t,state))classes+=" upcoming-storm";
        if(state.over&&revealRemaining&&!t.revealed)classes+=" postgame-card";
        if(E.zoneDistance(bounds,t,state))classes+=" storm-tile";
        if (q)
          classes += ` player-tile ${q.id === p.id && !state.over ? "is-current" : ""}`;
        const canStay=isHuman && mode==="move" && q?.id===p.id;
        if(canStay)classes+=" stay-option";
        if (movable) classes += " move-option";
        if (inRange && !movable) classes += " weapon-range";
        if (target) classes += " attack-option";
        if (bomb) classes += " bomb-range";
        if (recent && recent.x === t.x && recent.y === t.y)
          classes += recent.effect === "bomb" ? " boom" : " recent";
        const label = `${String.fromCharCode(65 + t.x)}${t.y + 1}，${q ? `${q.name}${q.team!=null?"，"+E.teamLabel(q.team):""}，${q.hp} 格生命` : covered ? "未探索卡片" : [t.type,...(t.extra||[])].map(k=>(E.WEAPONS[k]||E.ITEMS[k]).name).join("、")}${canStay?"，原地待機":movable?"，可移動":""}${target ? "，可攻擊" : inRange ? "，射程內" : ""}`;
        if(t.dropped && !q)classes+=" dropped";
        const content = q
          ? `<span class="portrait ${faceClass(q.id)}" data-emote-seat="${q.id}" aria-hidden="true"></span>${q.team==null?"":`<span class="team-flag team-${q.team}">${String.fromCharCode(65+q.team)}</span>`}`
          : covered
            ? svg("cardback", "card-symbol")
            : t.type === "empty"
              ? '<span class="floor-mark">·</span>'
              : relic(t.type)+(t.extra?.length?`<span class="pile-count">×${t.extra.length+1}</span>`:"");
        return `<button class="${classes}" data-x="${t.x}" data-y="${t.y}" aria-label="${escape(label)}" ${q ? `data-player="${q.id}" style="--player:${q.color}"` : `title="${escape(label)}"`} ${!q && !isHuman && !(state.over&&revealRemaining) ? "disabled" : ""}>${content}${movable ? '<span class="tile-indicator"></span>' : ""}</button>`;
      });
    const cube=state.sides===9,board=$("board");
    if(viewport.classList.contains("cube-view")!==cube)setBoardZoom(100);
    viewport.classList.toggle("cube-view",cube);$("cube-controls").hidden=!cube;
    if(cube){
      const n=state.width/3,faces=Array.from({length:6},()=>[]);
      state.tiles.forEach((t,i)=>faces[cubeFace(t)].push(tileMarkup[i]));
      board.style.setProperty("--face-size",n);
      board.innerHTML=faces.map((cells,i)=>`<div class="cube-face face-${i}">${cells.join("")}</div>`).join("");
      const viewer=rooms.watching?p:online?(state.players[rooms.seat]||p):state.mode==="solo"?state.players[0]:p;
      const focus=viewer.id+"-"+cubeFace(viewer);
      updateFaceButtons(viewer);
      if(focus!==lastCubeFocus){faceCamera(cubeFace(viewer),true);lastCubeFocus=focus;}
    }else{lastCubeFocus=null;board.innerHTML=tileMarkup.join("");}
    viewport.style.setProperty("--columns",columns);
    viewport.style.setProperty("--rows",rows);
    if(inspectedPlayer!==null)refreshPawnStatus();
    const cards = state.tiles.filter(t=>t.type!=="void");
    const revealed = cards.filter(t=>t.revealed).length;
    $("exploration").style.setProperty("--explored", (revealed / cards.length * 100) + "%");
    $("exploration").textContent = `已探索 ${revealed} / ${cards.length}`;
    $("log").innerHTML = state.logs
      .slice(0, 12)
      .map(
        (l) =>
          `<div class="log-entry ${escape(l.kind)}"><span class="log-round">${String(l.round).padStart(2, "0")}</span><span>${escape(l.text)}</span></div>`,
      )
      .join("");
    drawFeeds();
    $("alive-total").textContent=state.players.filter(q=>q.alive).length+" / "+state.players.length;
    $("covered-total").textContent=cards.length-revealed;
    $("desk-storm").textContent=$("storm-note").textContent;
    let hint = state.over
      ? "對局結束。點擊「新對局」，展開下一場冒險。"
      : rooms.watching ? `觀戰中 · ${p.name} 正在行動。` : !isHuman
        ? (state.mode === "online" ? state.players[rooms.seat]?.alive : state.players[0].alive)
          ? `${p.name} 正在行動，稍等一下。`
          : `你已被淘汰。正在觀看 ${p.name} 的行動。`
        : ["jump", "teleport"].includes(mode)
          ? state.tiles.some((t) => E.canLand(state, p, t, mode))
            ? "點選藍色落點使用" + E.ITEMS[mode].name + "。"
            : "目前沒有合法落點，請切換行動。"
          : mode === "bomb"
            ? "炸彈已準備好。選擇投擲中心，注意十字形爆炸範圍。"
            : mode === "attack"
              ? state.players.some((q) => E.canAttack(state, p, q, weapon))
                ? "對手在射程內！點擊橘色格子發動攻擊。"
                : "目前沒有可攻擊的對手。先探索，或切換射程更遠的武器。"
              : `${state.mode === "local" ? `輪到 ${p.name}。` : ""}點藍格移動，點自己頭像待機。`;
    $("hint").innerHTML = svg("info") + `<span>${mode==="attack" && isHuman ? escape(E.WEAPONS[weapon]?.name||"")+" · " : ""}${escape(hint)}</span>`;
    const targeting=isHuman && mode!=="move";
    $("target-bar").hidden=!targeting;
    if(targeting)$("target-name").textContent=(mode==="attack"?E.WEAPONS[weapon]:E.ITEMS[mode])?.name||"";
    updateClock();
    $("postgame-bar").hidden = !state.over;
    for(const button of document.querySelectorAll("[data-postgame-leave]")){
      button.hidden=!(state.over && online && rooms.playing);
      button.textContent=rooms.watching?"離開觀戰":"離開房間";
    }
    if (state.over) {
      const winner = state.winner === null ? null : state.players[state.winner];
      $("winner-faces").innerHTML=state.players.map(q=>{
        const face=reactions.current(q.id,performance.now());
        return `<span class="result-face ${face}"><i class="crew-face ${window.CQWardrobe.faceClass(portraits[q.id],face)}" aria-hidden="true"></i><b>${face==="win"?"★ ":""}${escape(q.name)}</b></span>`;
      }).join("");
      $("winner-title").textContent = winner
        ? (winner.team!=null?E.victory(winner)+" 獲勝！":`${winner.name}，最後的贏家。`)
        : "本局平手。";
      $("winner-text").textContent =
        `探索 ${revealed} 張卡片，歷經 ${state.round} 回合。${winner && winner.team!=null ? E.victory(winner)+" 獲勝！" : winner ? `${winner.name} 以 ${winner.hp} 格生命贏得勝利。` : escape(state.logs[0]?.text || "本局平手。")}`;
      $("result-summary").textContent = $("winner-title").textContent + " 查看結算";
    }
  }
  function announceResult(){
    if(home.hidden && state.over && !document.querySelector("dialog[open]")) $("winner-dialog").showModal();
  }
  $("result-summary").onclick=announceResult;
  $("close-result").onclick=()=>$("winner-dialog").close();
  function perform(a, ai = false) {
    if (!ai && !humanTurn()) return;
    if(rooms.active){if(!ai)rooms.act(a);return;}
    const before=state.players.map(({hp,armor})=>({hp,armor}));
    const aliveBefore=state.players.filter(p=>p.alive).length;
    const result = E.action(state, a);
    if (!result.ok) {
      if (!ai) toast(result.message);
      return;
    }
    recent = Number.isInteger(a.x)
      ? { x: a.x, y: a.y, effect: result.effect }
      : null;
    if(a.type==="equip")sound.play("equip");else playAction(aliveBefore);
    if (!ai && a.type==="equip") toast(result.message);
    if (a.type !== "equip"){mode="move";state.localDeadline=Date.now()+35000;}
    save();
    render();
    if(!ai && result.loot)showLoot(result.loot);
    showDamage(before);
    if(state.over)announceResult();
    scheduleAI();
  }
  function scheduleAI() {
    clearTimeout(timer);
    timer = null;
    if (
      !home.hidden || rooms.active || state.mode==="online" || state.over ||
      humanTurn() ||
      $("setup-dialog").open ||
      $("help-dialog").open || $("deck-dialog").open || $("wardrobe").open
    )
      return;
    const token = gameToken;
    timer = setTimeout(() => {
      if (token !== gameToken) return;
      const a = window.CQArena.play(E,window.CQPolicy,window.CQModel,window.CQLeague,state);
      perform(a, true);
    }, 750);
  }
  const viewport=document.querySelector(".board-surround");
  const portraitLayout=matchMedia("(max-width:700px) and (orientation:portrait)");
  portraitLayout.addEventListener("change",()=>{if(home.hidden)render();});
  let zoom=100, inspectedPlayer=null;

  let pitch=-17,yaw=-23,drag=null,blockClick=false,lastCubeFocus=null;
  function cubeFace(point){
    const n=state.width/3;
    return Math.floor(point.x/n)+3*Math.floor(point.y/n);
  }
  const faceButtons=[...document.querySelectorAll("#cube-controls [data-face]")];
  let activeFace=-1;
  function updateFaceButtons(viewer){
    const focus=viewer.alive?viewer:E.current(state);
    $("cube-focus").onclick=()=>faceCamera(cubeFace(focus),true);
    for(const [index,button] of faceButtons.entries()){
      const face=$("board").querySelector(".face-"+index);
      const targets=face.querySelectorAll(mode==="attack"?".attack-option":mode==="bomb"?".bomb-range":".move-option");
      button.classList.toggle("reachable",targets.length>0);
      button.classList.toggle("hostile",mode==="attack"||mode==="bomb");
      const occupants=state.players.filter(q=>q.alive&&cubeFace(q)===index);
      const pins=document.createElement("small");
      for(const q of occupants){
        const pin=document.createElement("b");
        pin.style.setProperty("--pin",q.color);
        pin.textContent=q.team==null?Array.from(q.name)[0]:String.fromCharCode(65+q.team);
        if(q.id===focus.id)pin.className="mine";
        pins.append(pin);
      }
      button.querySelector("small")?.remove();
      button.append(pins);
      button.title=[...occupants.map(q=>q.name),
        targets.length?window.CQLang.t("可選格數")+" "+targets.length:""].filter(Boolean).join(" / ");
    }
    markFront();
  }
  function markFront(){
    const x=pitch*Math.PI/180,y=yaw*Math.PI/180;
    const front=Math.cos(x)*Math.cos(y),right=-Math.cos(x)*Math.sin(y),top=-Math.sin(x);
    const angles=[front,right,-front,-right,top,-top];
    const mostVisible=angles.indexOf(Math.max(...angles));
    if(mostVisible===activeFace)return;
    activeFace=mostVisible;
    faceButtons.forEach((b,i)=>b.setAttribute("aria-pressed",String(i===activeFace)));
  }
  function rotateCube(){
    markFront();
    $("board").style.setProperty("--pitch",pitch+"deg");
    $("board").style.setProperty("--yaw",yaw+"deg");
  }
  function faceCamera(face,angled=false){
    viewport.classList.toggle("straight",!angled);
    const oldYaw=yaw;
    pitch=[0,0,0,0,-90,90][face];yaw=[0,-90,180,90,0,0][face];
    yaw+=360*Math.round((oldYaw-yaw)/360);
    if(angled){pitch+=pitch<0?14:-14;yaw-=17;}
    rotateCube();
  }
  $("cube-controls").onclick=e=>{
    const button=e.target.closest("[data-face]");if(button)faceCamera(Number(button.dataset.face));
  };
  viewport.addEventListener("pointerdown",e=>{
    if(!e.isPrimary||e.button!==0||e.target.closest("#cube-controls"))return;
    blockClick=false;
    const pan=state.sides!==9;
    if(pan && zoom<=100)return;
    viewport.classList.add(pan?"panning":"rotating");
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,pitch,yaw,pan,left:viewport.scrollLeft,top:viewport.scrollTop};
  });
  window.addEventListener("pointermove",e=>{
    if(!drag||e.pointerId!==drag.id)return;
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if(!blockClick&&Math.hypot(dx,dy)<5)return;
    if(!blockClick){viewport.setPointerCapture(e.pointerId);hidePawnStatus();}
    if(drag.pan){
      blockClick=true;
      viewport.scrollTo(drag.left-dx,drag.top-dy);
      return;
    }
    viewport.classList.remove("straight");
    blockClick=true;yaw=drag.yaw+dx*.55;pitch=Math.max(-90,Math.min(90,drag.pitch-dy*.55));rotateCube();
  });
  function endRotation(e){
    if(drag?.id!==e.pointerId)return;
    viewport.classList.remove("rotating","panning");
    drag=null;
  }
  window.addEventListener("pointerup",endRotation);window.addEventListener("pointercancel",endRotation);
  viewport.addEventListener("click",e=>{
    if(blockClick&&!e.target.closest("#cube-controls")){e.stopImmediatePropagation();e.preventDefault();blockClick=false;}
  },true);
  const pawnStatus=$("pawn-status");
  function hidePawnStatus(){
    if(inspectedPlayer===null)return;
    $("board").querySelector('[aria-describedby="pawn-status"]')?.removeAttribute("aria-describedby");
    inspectedPlayer=null;pawnStatus.hidden=true;
  }
  function refreshPawnStatus(){
    const tile=$("board").querySelector(`[data-player="${inspectedPlayer}"]`);
    const card=$("players").querySelector(`[data-seat="${inspectedPlayer}"]`);
    if(!tile || !card || !home.hidden){hidePawnStatus();return;}
    pawnStatus.replaceChildren(card.cloneNode(true));pawnStatus.hidden=false;
    tile.setAttribute("aria-describedby","pawn-status");
    const rect=tile.getBoundingClientRect(),w=pawnStatus.offsetWidth,h=pawnStatus.offsetHeight;
    const left=rect.right+w+14<=innerWidth?rect.right+7:rect.left-w-7;
    const top=rect.bottom+h+14<=innerHeight?rect.bottom+5:rect.top-h-5;
    pawnStatus.style.left=Math.max(6,Math.min(innerWidth-w-6,left))+"px";
    pawnStatus.style.top=Math.max(6,Math.min(innerHeight-h-6,top))+"px";
  }
  function inspectPawn(tile){
    if(!tile){hidePawnStatus();return;}
    if(inspectedPlayer===tile.dataset.player)return;
    hidePawnStatus();inspectedPlayer=tile.dataset.player;refreshPawnStatus();
  }
  $("board").addEventListener("transitionend",event=>{
    if(event.target===$("board") && state.sides===9 && inspectedPlayer!==null)refreshPawnStatus();
  });
  $("board").addEventListener("pointerover",event=>{
    if(event.pointerType!=="touch" && !event.buttons)inspectPawn(event.target.closest("[data-player]"));
  });
  $("board").addEventListener("pointerleave",event=>{if(event.pointerType!=="touch")hidePawnStatus();});
  $("board").addEventListener("focusin",event=>{
    if(state.sides===9 && event.target.matches(".tile:focus-visible")){
      const face=cubeFace({x:Number(event.target.dataset.x),y:Number(event.target.dataset.y)});
      if(activeFace!==face)faceCamera(face);
    }
    if(event.target.matches("[data-player]:focus-visible"))inspectPawn(event.target);
  });
  $("board").addEventListener("focusout",hidePawnStatus);
  document.addEventListener("pointerdown",event=>{if(!event.target.closest("#board [data-player]"))hidePawnStatus();});
  document.addEventListener("keydown",event=>{if(event.key==="Escape")hidePawnStatus();});
  viewport.addEventListener("scroll",hidePawnStatus,{passive:true});
  window.addEventListener("resize",hidePawnStatus);
  function setBoardZoom(value){
    const cx=(viewport.scrollLeft+viewport.clientWidth/2)/viewport.scrollWidth;
    const cy=(viewport.scrollTop+viewport.clientHeight/2)/viewport.scrollHeight;
    zoom=Math.max(50,Math.min(250,value));
    viewport.classList.toggle("zoomed",zoom>100 && state.sides!==9);
    viewport.style.setProperty("--scale",zoom/100);
    $("zoom-reset").textContent=zoom+"%";$("zoom-out").disabled=zoom===50;$("zoom-in").disabled=zoom===250;
    if(state.sides!==9 && zoom>100)viewport.scrollTo(cx*viewport.scrollWidth-viewport.clientWidth/2,cy*viewport.scrollHeight-viewport.clientHeight/2);
    else viewport.scrollTo(0,0);
    hidePawnStatus();
  }
  $("zoom-out").onclick=()=>setBoardZoom(zoom-25);
  $("zoom-in").onclick=()=>setBoardZoom(zoom+25);
  $("zoom-reset").onclick=()=>setBoardZoom(100);
  $("map-shortcut").onclick=()=>{$("menu-drawer").hidePopover();$("overview").showPopover();};
  $("center-pawn").onclick=()=>{
    $("menu-drawer").hidePopover();
    if(state.sides===9)faceCamera(cubeFace(E.current(state)));
    const focus=E.current(state);
    locate(focus.x,focus.y);
    inspectPawn($("board").querySelector(".is-current"));
  };
  function locate(x,y){
    const tile=$("board").querySelector(`[data-x="${x}"][data-y="${y}"]`);
    if(!tile)return;
    if(state.sides===9)faceCamera(cubeFace({x,y}));
    else if(zoom>100){
      const a=viewport.getBoundingClientRect(),b=tile.getBoundingClientRect();
      viewport.scrollBy(b.left+b.width/2-a.left-a.width/2,b.top+b.height/2-a.top-a.height/2);
    }
    if($("overview").matches(":popover-open"))$("overview").hidePopover();

    tile.animate([{outline:"3px solid #ffd87b",outlineOffset:"-3px"},{outline:"0 solid transparent"}],{duration:900});
  }
  function drawOverview(){
    const map=$("overview-map"),cell=30;
    map.width=cell*state.width;map.height=cell*state.height;
    const ctx=map.getContext("2d"),bounds=E.zone(state);
    for(const t of state.tiles){
      if(t.type==="void")continue;
      ctx.fillStyle=E.zoneDistance(bounds,t,state)?"#82516a":!t.revealed?"#34466c":t.type==="rock"?"#687586":t.type==="empty"?"#dcbf93":"#6bddd0";
      ctx.fillRect(t.x*cell,t.y*cell,cell-2,cell-2);
    }
    if(state.sides===9){
      const size=state.width/3*cell;
      ctx.strokeStyle="#ffdb8f";ctx.lineWidth=4;
      for(let i=0;i<6;i++)ctx.strokeRect(i%3*size+2,Math.floor(i/3)*size+2,size-4,size-4);
    }
    const roster=$("overview-roster");roster.replaceChildren();
    for(const p of state.players){
      if(p.alive){
        const x=(p.x+.5)*cell,y=(p.y+.5)*cell;
        ctx.fillStyle="#292333";ctx.strokeStyle=p.color;ctx.lineWidth=4;ctx.beginPath();ctx.arc(x,y,12,0,Math.PI*2);ctx.fill();ctx.stroke();
        ctx.fillStyle="#fff";ctx.font="bold 21px sans-serif";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(Array.from(p.name)[0],x,y+1);
      }
      const button=document.createElement("button"),badge=document.createElement("b"),label=document.createElement("span"),position=document.createElement("small");
      button.type="button";button.disabled=!p.alive;button.style.setProperty("--player",p.color);
      badge.textContent=p.team==null?"●":String.fromCharCode(65+p.team);label.textContent=p.name;
      position.textContent=p.alive?String.fromCharCode(65+p.x)+(p.y+1):"已淘汰";
      button.append(badge,label,position);button.onclick=()=>locate(p.x,p.y);roster.append(button);
    }
  }
  $("overview").addEventListener("toggle",event=>{if(event.newState==="open")drawOverview();});
  $("overview-map").onclick=event=>{
    const frame=event.currentTarget.getBoundingClientRect();
    locate(Math.floor((event.clientX-frame.left)*state.width/frame.width),Math.floor((event.clientY-frame.top)*state.height/frame.height));
  };
  $("board").addEventListener("click", (e) => {
    const tile = e.target.closest(".tile");
    if(mode==="move" && humanTurn() && tile?.dataset.player===String(state.turn)){
      hidePawnStatus();closeHoverPanel();
      perform({type:"pass"});
      return;
    }
    if(tile?.hasAttribute("data-player") && (mode==="move" || !humanTurn())){
      inspectPawn(tile);return;
    }
    hidePawnStatus();
    if(tile && state.over && revealRemaining){
      const t=E.tileAt(state,Number(tile.dataset.x),Number(tile.dataset.y)),item=E.WEAPONS[t.type]||E.ITEMS[t.type];
      toast(String.fromCharCode(65+t.x)+(t.y+1)+" · "+item.name+(item.range?" · 傷害 "+item.damage+" / "+E.rangeLabel(item):""));return;
    }
    if (!tile || !humanTurn()) return;
    const x = Number(tile.dataset.x),
      y = Number(tile.dataset.y);
    if (targetedItems.includes(mode)) {
      perform({ type: "item", item: mode, x, y });
      return;
    }
    if (mode === "attack") {
      const q = E.occupant(state, x, y);
      if (q) perform({ type: "attack", target: q.id, weapon:selectedWeapon??E.current(state).weapon });
      else if(E.canLand(state,E.current(state),E.tileAt(state,x,y),"move"))perform({type:"move",x,y});
      else toast("請點選射程內的對手。");
      return;
    }
    perform({ type: "move", x, y });
  });
  $("board").addEventListener("pointerover", (e) => {
    if (mode !== "bomb" || !humanTurn()) return;
    const tile = e.target.closest(".tile");
    if (!tile) return;
    const t = { x: Number(tile.dataset.x), y: Number(tile.dataset.y) },
      inRange = E.distance(E.current(state), t,state) <= 3;
    document.querySelectorAll(".tile").forEach((el) =>
      el.classList.toggle(
        "blast-preview",
        inRange &&
          E.distance(t, {
            x: Number(el.dataset.x),
            y: Number(el.dataset.y),
          },state) <= 1,
      ),
    );
  });
  $("board").addEventListener("pointerleave", () =>
    document
      .querySelectorAll(".blast-preview")
      .forEach((el) => el.classList.remove("blast-preview")),
  );
  function cancelTarget(){
    mode="move";
    selectedWeapon=null;
    render();
  }
  $("cancel-target").onclick=cancelTarget;
  $("pack-cards").addEventListener("click", event => {
    const button=event.target.closest("[data-gear]");
    if(!button || button.disabled || !humanTurn())return;
    const key=button.dataset.gear;
    sound.play("equip");
    $("pack").hidePopover();
    if(mode===key || (mode==="attack" && selectedWeapon===key)){cancelTarget();return;}
    if(E.WEAPONS[key]){selectedWeapon=key;mode="attack";recent=null;render();}
    else if(targetedItems.includes(key)){
      mode=key;recent=null;render();

    }else perform({type:"item",item:key});
  });
  function syncLocalSize(){
    syncLocalTeams();
    const auto=$("local-auto-size").checked;
    const humanCount=Number($("local-count").value);
    const count=humanCount+($("same-device-bots").hidden?0:Number($("local-bots").value));
    $("local-strategy-choice").hidden=!$("same-device-bots").hidden && count===humanCount;
    const size=E.recommendedSize(count,$("local-shape").value);
    for(const axis of ["width","height"]){
      const input=$(axis+"-input");input.disabled=auto;
      if(auto)input.value=size[axis];
      $(axis+"-output").value=input.value;
    }
  }
  for(const id of ["local-shape","local-auto-size","local-bots"])$(id).onchange=syncLocalSize;
  function syncLocalTeams(){
    const list=$("local-teams-list");
    list.hidden=!$("local-teams").checked;
    const count=Number($("local-count").value)+($("same-device-bots").hidden?0:Number($("local-bots").value));
    const previous=Array.from(list.querySelectorAll("select"),s=>s.value);
    list.replaceChildren(...Array.from({length:count},(_,i)=>{
      const label=document.createElement("label"),select=document.createElement("select");
      label.textContent=E.NAMES[i]+" ";
      for(let n=0;n<4;n++)select.add(new Option(E.teamLabel(n),n));
      select.value=previous[i]??String(i%2);label.append(select);return label;
    }));
  }
  $("local-teams").onchange=syncLocalTeams;
  function syncBotOptions(){
    const same=document.querySelector('input[name="gameMode"]:checked').value==="local";
    $("same-device-bots").hidden=!same;$("count-caption").textContent=same?"真人玩家":"參賽人數";
    const select=$("local-bots"),previous=Number(select.value);
    select.replaceChildren(...Array.from({length:E.MAX_PLAYERS+1-Number($("local-count").value)},(_,i)=>new Option(String(i),String(i))));
    select.value=String(Math.min(previous,select.options.length-1));
    syncLocalSize();
  }
  $("local-count").onchange=syncBotOptions;
  for(const input of document.querySelectorAll('input[name="gameMode"]'))input.onchange=syncBotOptions;
  function openSetup() {
    if(rooms.active){rooms.open();return;}
    clearTimeout(timer);
    $("width-input").value = E.BOARD.width;
    $("height-input").value = E.BOARD.height;
    $("width-output").value = E.BOARD.width;
    $("height-output").value = E.BOARD.height;
    document.querySelector(
      `input[name="gameMode"][value="${state.mode}"]`,
    ).checked = true;
    syncBotOptions();$("setup-dialog").showModal();
  }
  $("new-button").addEventListener("click", openSetup);
  $("cancel-setup").addEventListener("click", () => $("setup-dialog").close());
  $("setup-dialog").addEventListener("close", scheduleAI);
  for (const axis of ["width", "height"])
    $(`${axis}-input`).addEventListener(
      "input",
      (e) => ($(`${axis}-output`).value = e.target.value),
    );
  $("setup-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const teams=$("local-teams").checked?Array.from($("local-teams-list").querySelectorAll("select"),v=>Number(v.value)):null;
    if(teams && new Set(teams).size<2){alert(window.CQLang.t("至少需要兩隊。"));return;}
    clearTimeout(timer);
    gameToken++;
    $("pack-owner").replaceChildren();
    const same=new FormData(e.target).get("gameMode")==="local",humans=Number($("local-count").value);
    state = E.createGame(
      Number($("width-input").value),
      Number($("height-input").value),
      new FormData(e.target).get("gameMode"), Math.random, humans+(same?Number($("local-bots").value):0), $("local-shape").value,
    );
    if(same)E.randomizeMatch(state);
    if(teams)state.players.forEach((p,i)=>p.team=teams[i]);
    const strategy=$("local-strategy").value;
    state.players.forEach(p=>{
      p.bot=same?p.id>=humans:p.id!==0;
      p.rl=p.bot && strategy!=="classic";
      if(p.bot)p.strategy=strategy;
    });
    mode = "move";
    recent = null;
    hasLocalGame = true;
    showScreen(true);
    $("setup-dialog").close();
    if ($("winner-dialog").open) $("winner-dialog").close();
    save();
    render();
    sound.play("start");
    toast("新的冒險開始了。祝你好運！");scheduleAI();
  });
  $("battle-guide").onclick=()=>{
    closeHoverPanel();
    $("help-dialog").showModal();
    $("guide-start").scrollIntoView({block:"start"});
  };
  $("help-button").addEventListener("click", () => {
    clearTimeout(timer);
    $("help-dialog").showModal();
  });
  $("close-help").addEventListener("click", () => $("help-dialog").close());
  $("help-dialog").addEventListener("close", scheduleAI);
  $("deck-dialog").addEventListener("close", scheduleAI);
  $("wardrobe").addEventListener("close",scheduleAI);
  window.addEventListener("cq-look",()=>{if(home.hidden && state.mode!=="online")render();});
  const fieldIcons=$("field-icons");
  const arms={...E.WEAPONS,bomb:E.ITEMS.bomb};
  for(const [key,item] of Object.entries({...arms,...E.ITEMS})){
    if(key==="empty")continue;
    const button=document.createElement("button");
    button.type="button";
    button.title=item.name;
    button.setAttribute("aria-label",item.name);
    button.setAttribute("aria-pressed","false");
    button.innerHTML=relic(key);
    button.onclick=()=>{
      fieldIcons.querySelector('[aria-pressed="true"]')?.setAttribute("aria-pressed","false");
      button.setAttribute("aria-pressed","true");
      const detail=E.WEAPONS[key]?"傷害 "+item.damage+" / "+E.rangeLabel(item):item.desc;
      $("field-detail").innerHTML="<b>"+item.name+"</b><span>"+detail+"</span>";
    };
    fieldIcons.append(button);
  }
  fieldIcons.firstElementChild.click();
  $("item-guide").innerHTML = Object.entries(arms)
    .map(
      ([key, w]) =>
        `<div class="guide-item">${relic(key)}<span>${w.name}<br>${w.desc||`傷害 ${w.damage} / ${E.rangeLabel(w)}`}</span></div>`,
    )
    .join("");
  $("supply-guide").innerHTML = Object.entries(E.ITEMS)
    .filter(([key,item]) => !arms[key] && item.desc)
    .map(([key,item]) => `<div class="guide-item">${relic(key)}<span><b>${item.name}</b><br>${item.desc}</span></div>`)
    .join("");
  $("review-button").onclick=()=>{$("winner-dialog").close();revealRemaining=true;render();};
  $("reveal-cards").onclick=()=>{revealRemaining=!revealRemaining;render();};
  $("again-button").addEventListener("click", openSetup);
  document.addEventListener("keydown", (e) => {
    if (
      !home.hidden || document.querySelector(".battle-drawer:popover-open,#overview:popover-open,#audio-panel:popover-open,dialog[open]") ||
      !humanTurn() ||
      ["SELECT", "INPUT", "TEXTAREA"].includes(document.activeElement.tagName)
    )
      return;
    if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
    const dirs = {
      ArrowUp: [0, -1],
      ArrowDown: [0, 1],
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
    };
    if (dirs[e.key]) {
      e.preventDefault();
      const p = E.current(state),
        [dx, dy] = viewport.classList.contains("vertical-map")?dirs[e.key].reverse():dirs[e.key];
      if (mode === "jump")
        perform({
          type: "item",
          item: "jump",
          ...E.step(state,p,dx,dy,2),
        });
      else if (mode === "move")
        perform({ type: "move", ...E.step(state,p,dx,dy) });
    } else if (e.key.toLowerCase() === "a" && E.current(state).weapon) {
      mode = mode === "attack" ? "move" : "attack";
      render();
    } else if (e.key.toLowerCase() === "b" && E.current(state).items.bomb) {
      mode = mode === "bomb" ? "move" : "bomb";
      render();
    } else if (e.key === "Escape" && mode!=="move") {
      cancelTarget();
    }
  });
  for (const art of document.querySelectorAll("[data-art]")) art.innerHTML = relic(art.dataset.art) || svg(art.dataset.art);
  $("home-local").onclick = openSetup;
  $("home-resume").onclick = () => {
    showScreen(true);
    if (!state.over) state.localDeadline = Date.now() + 35000;
    render(); scheduleAI();
    if (state.over) announceResult();
  };
  function returnHome(event){
    event.preventDefault();
    clearTimeout(timer);
    rooms.setAtHome(true);
    for(const dialog of document.querySelectorAll("dialog[open]")) dialog.close();
    showScreen(false);
    $("home-online").focus({preventScroll:true});
  }
  for(const link of document.querySelectorAll(".brand, [data-home]")) link.onclick=returnHome;
  $("home-online").onclick = () => {
    rooms.setAtHome(false);
    if (rooms.playing) { showScreen(true); render(); if (state.over) announceResult(); }
    else $("online-button").click();
  };
  showScreen(false);
  setInterval(updateClock,250);
  render();
  scheduleAI();
})();
