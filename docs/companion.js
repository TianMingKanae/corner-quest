// One portrait per client. Only the controlled seat drives the portrait and voice.
(function(){
  "use strict";
  const $=id=>document.getElementById(id);
  const wardrobe=window.CQWardrobe,sound=window.CQSound,lines=window.CQCompanionLines;
  const large=matchMedia("(min-width:960px)"),rail=document.querySelector(".battle-rail");
  const station=document.createElement("div"),panel=document.createElement("section");
  station.id="companion-station";panel.id="companion";panel.hidden=true;
  panel.dataset.companionText="";
  panel.innerHTML=`<button type="button" class="companion-scene">
    <canvas aria-hidden="true"></canvas>
    <span class="companion-script"><strong></strong><span class="companion-quote" aria-live="polite"></span></span>
    </button><button type="button" class="companion-voice"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8">
    <path d="M3 9h4l5-4v14l-5-4H3z"/><path class="on" d="M16 8q4 4 0 8m3-11q6 7 0 14"/><path class="off" d="m16 10 5 5m-5 0 5-5"/></svg></button>`;
  const scene=panel.querySelector(".companion-scene"),name=panel.querySelector("strong"),
    quote=panel.querySelector(".companion-quote"),voice=panel.querySelector(".companion-voice");
  const stage=window.CQPortraitStage(scene.querySelector("canvas"));
  const controls=document.createElement("div");
  controls.className="companion-settings";controls.dataset.companionText="";
  controls.innerHTML='<button type="button"></button><button type="button"></button>';
  const [toggle,display]=controls.children;
  $("audio-panel").insertBefore(controls,$("audio-unavailable"));
  const preview=document.createElement("button");
  preview.type="button";preview.id="voice-preview";preview.dataset.companionText="";
  $("wardrobe-close").before(preview);
  const notice=$("loot-notice"),anchor=document.createComment("notification dock");
  notice.before(anchor);
  document.querySelector(".table-right").append(station);
  function dock(){
    if(large.matches){
      station.append(panel,notice);
    }else{
      rail.before(panel);anchor.after(notice);
    }
  }
  large.addEventListener("change",dock);dock();
  function preference(key){try{return localStorage.getItem(key)!=="off"}catch{return true}}
  function store(key,value){try{localStorage.setItem(key,value?"on":"off")}catch{}}
  let enabled=preference("cq-portrait"),audible=preference("cq-voice");
  const snapshots=new Map();
  let actor=null,match,lastLocal,cue="start",lastSound=-Infinity;
  let version=0,playing,sequence=0,previewHero=-1,previewIndex=0;
  const banks=new Map();
  const extra={...window.CQEncoreWest,...window.CQEncoreEast};
  const events=["intro",...Object.keys(lines.cues[0])];
  const eventFor=cue=>cue==="start"?"intro":cue;
  let take=0;
  const cursors=new Map();
  function nextTake(hero,event){
    if(!extra[hero]?.[event])return 0;
    // Keep the same cycle through reloads and across matches, independently per actor.
    const key="cq-take-"+hero+"-"+event;
    let index=cursors.get(key);
    if(index==null){
      try{index=Number(localStorage.getItem(key))}catch{}
      if(index!==1&&index!==2)index=0;
    }
    const next=(index+1)%3;
    cursors.set(key,next);
    try{localStorage.setItem(key,String(next))}catch{}
    return index;
  }
  function line(hero,event,index){
    if(index)return extra[hero]?.[event]?.[index-1];
    return event==="intro"?lines.start[hero]:lines.cues[hero][event];
  }
  const dialog=()=>line(actor.hero,eventFor(cue),take);
  const voiceState=()=>document.dispatchEvent(new Event("cq-voice-state"));
  const language=()=>Math.max(0,lines.locale.indexOf(document.documentElement.lang));
  const text=(...choices)=>choices[language()];
  const voiceAllowed=()=>audible&&enabled&&sound.voiceVolume>0&&!document.hidden;
  function labels(){
    preview.textContent="▷ "+text("日語試聽","Play voice","Oír voz","試聴","음성 듣기");
    const voices=text("角色語音","Voice","Voz","ボイス","음성");
    const portrait=text("角色立繪","Portrait","Retrato","立ち絵","초상화");
    const state=on=>on?text("開","On","Sí","オン","켜짐"):text("關","Off","No","オフ","꺼짐");
    toggle.textContent=voices+" · "+state(audible);
    display.textContent=portrait+" · "+state(enabled);
    voice.setAttribute("aria-label",voices);voice.title=toggle.textContent;
    toggle.setAttribute("aria-pressed",String(audible));voice.setAttribute("aria-pressed",String(audible));
    display.setAttribute("aria-pressed",String(enabled));
    scene.title=text("點一下聽我說話","Tap to hear me","Pulsa para escucharme","タップで話す","눌러서 듣기");
    panel.setAttribute("aria-label",portrait);
    if(actor){
      name.textContent=window.CQLang.t(wardrobe.leads[actor.hero].name);
      quote.textContent=dialog()[language()];
    }
  }
  // Match the active portions of short and long lines, excluding lead-in silence.
  function lineGain(buffer,start,length){
    const rate=buffer.sampleRate,chunk=Math.round(rate*.04),pcm=buffer.getChannelData(0);
    const end=Math.min(pcm.length,Math.round(rate*(start+length))),energy=[];
    for(let i=Math.round(start*rate);i+chunk<=end;i+=chunk){
      let power=0;
      for(let j=i;j<i+chunk;j+=2)power+=pcm[j]*pcm[j];
      const rms=Math.sqrt(2*power/chunk);
      if(rms>.014)energy.push(rms);
    }
    energy.sort((a,b)=>a-b);
    return energy.length?Math.max(.66,Math.min(1.84,.205/energy[Math.floor(.80*energy.length)])):1;
  }
  let speaker;
  function releaseVoice(){
    sound.speaking(false);speaker?.rest();speaker=null;
    panel.classList.remove("speaking");preview.removeAttribute("aria-busy");voiceState();
  }
  function stop(){
    version++;
    if(playing){playing.stop();playing=null}
    sound.stopAccent();releaseVoice();
  }
  function loadBank(ctx,hero,index){
    const id=(index?"encore-":"voice-")+wardrobe.leads[hero].file;
    if(!banks.has(id)){
      // A cast member's original takes and additional takes fit in two banks.
      if(banks.size>=2)banks.delete(banks.keys().next().value);
      const request=fetch("cq-"+id+".mp3"+(index?"?v=enc1":hero===20?"?v=campus":""))
        .then(r=>{if(!r.ok)throw Error("Voice audio unavailable");return r.arrayBuffer()})
        .then(bytes=>ctx.decodeAudioData(bytes));
      banks.set(id,request);
      request.catch(()=>{if(banks.get(id)===request)banks.delete(id)});
    }
    return banks.get(id);
  }
  async function talk(sample=false,selectedEvent,selectedTake){
    stop();
    if(!sample&&actor&&enabled&&!document.hidden&&(!audible||!sound.voiceVolume)&&["start","win"].includes(cue))sound.signature(actor.hero);
    if(document.hidden||!sound.voiceVolume||(!sample&&(!actor||!voiceAllowed())))return false;
    const ticket=version,hero=sample?wardrobe.selected:actor.hero;
    const event=sample?selectedEvent:eventFor(cue),index=sample?selectedTake:take;
    const key=event+hero;
    const segment=index?window.CQEncoreCues?.[key+":"+index]:window.CQVoiceCues?.[key];
    const bus=sound.voiceBus();
    if(!bus||!segment)return false;
    if(sample)preview.setAttribute("aria-busy","true");
    else lastSound=performance.now();
    const ctx=bus.context;
    try{
      const buffer=await loadBank(ctx,hero,index);
      if(ticket!==version)return false;
      if(ctx.state!=="running"||document.hidden||!sound.voiceVolume||
        (sample?(!$("wardrobe").open||wardrobe.selected!==hero):!voiceAllowed())){stop();return false}
      const [start,length]=segment;
      const player=ctx.createBufferSource(),meter=ctx.createAnalyser(),data=new Uint8Array(512);
      meter.fftSize=data.length;
      const gain=ctx.createGain();gain.gain.value=lineGain(buffer,start,length);
      player.buffer=buffer;player.connect(gain);gain.connect(meter);meter.connect(bus);
      player.onended=()=>{
        player.disconnect();gain.disconnect();meter.disconnect();
        if(ticket===version){playing=null;releaseVoice()}
      };
      player.start(0,start,length);playing=player;
      sound.speaking(true);
      if(key==="intro"+hero||key==="win"+hero)sound.signature(hero);
      speaker=sample?wardrobe.livePortrait():stage;
      if(sample)speaker?.react(event==="intro"?"start":event);
      else panel.classList.add("speaking");
      speaker?.talk(()=>{
        meter.getByteTimeDomainData(data);
        let power=0;for(const sample of data)power+=(sample-128)**2;
        return Math.sqrt(power/data.length)/18;
      });
      voiceState();return true;
    }catch{
      if(ticket===version)stop();
      return false;
    }
  }
  function caption(next,replay=false){
    if(!replay||next!==cue)take=nextTake(actor.hero,eventFor(next));
    cue=next;panel.dataset.cue=cue;panel.dataset.take=take;labels();
  }
  function say(next,manual=false,replay=false){
    caption(next,replay);
    if(enabled&&!panel.hidden)stage.react(cue);
    if(!enabled||document.hidden||$("wardrobe").open)return;
    // Don't speak over another line for routine turn changes or rapid pickups.
    const elapsed=performance.now()-lastSound;
    if(manual||cue==="start"||["win","loss","draw","low","hurt"].includes(cue))talk();
    else if(!playing&&elapsed>(["wait","ready"].includes(cue)?8000:900))talk();
  }
  function show(){
    panel.hidden=!enabled||!actor;
    if(panel.hidden){stop();stage.hide();return}
    panel.dataset.seat=actor.id;
    panel.dataset.hero=actor.hero;
    stage.set(actor.hero,actor.look,actor.condition);
  }
  function hide(){
    snapshots.clear();actor=match=lastLocal=null;sequence=0;lastSound=-Infinity;show();
  }
  function update(state,seat,portraits){
    const key=state.matchId??state;
    const fresh=key!==match;
    if(fresh){hide();match=key}
    if(state.mode==="local"){
      if(!state.players[seat]?.bot)lastLocal=seat;
      seat=lastLocal??state.players.find(p=>!p.bot)?.id;
    }
    const p=state.players[seat],look=portraits[seat];
    if(!p||p.bot||look==null){hide();return}
    const winner=state.over&&state.players[state.winner];
    const result=!winner?"draw":winner.id===p.id||CornerQuest.allied(p,winner)?"win":"loss";
    const condition=winner?result:!p.alive?"loss":state.over?"idle":
      p.hp===1?"low":p.hp<p.maxHp?"hurt":"idle";
    const next={id:p.id,look,hero:wardrobe.idOf(look),condition};
    const swapped=!actor||actor.id!==p.id||actor.look!==look;
    const s={hp:p.hp,armor:p.armor,max:p.maxHp,alive:p.alive,turn:state.turn,
      weapons:p.weapons.length,bombs:p.items.bomb,items:{...p.items},over:state.over,
      fog:p.alive&&!!CornerQuest.zoneDistance(CornerQuest.zone(state),p,state)};
    // Track each seat across hot-seat turns. Never compare two different
    // players' HP or reset an injury when only the outfit changes.
    const old=snapshots.get(p.id);
    snapshots.set(p.id,s);actor=next;
    panel.dataset.condition=condition;
    if(swapped){stop();show()}
    else if(!panel.hidden)stage.condition(condition);
    if(state.over){
      if(old?.over&&!swapped)return;
      if(!old)caption(result);else say(result);
      return;
    }
    if(!s.alive){if(swapped||old?.alive)say("loss");return}
    if(old && s.hp<old.hp){say(s.hp===1?"low":"hurt");return}
    if(swapped){
      if(s.hp===1)say("low");
      else if(fresh&&!state.steps)say("start");else say(p.id===s.turn?"turn":"wait");
      return;
    }
    if(s.armor<old.armor)say("shield");
    else if(s.hp>old.hp||s.max>old.max)say("heal");
    else if(s.weapons>old.weapons||s.bombs>old.bombs)say("weapon");
    else if(s.armor>old.armor||Object.keys(s.items).some(k=>s.items[k]>old.items[k]))say("loot");
    else if(s.fog&&!old.fog)say("fog");
    else if(old.turn!==s.turn&&s.turn===p.id&&performance.now()-lastSound>5000){
      if(++sequence%3===1)say("turn",true);else say("ready");
    }
  }
  preview.onclick=()=>{
    if(previewHero!==wardrobe.selected){previewHero=wardrobe.selected;previewIndex=0}
    const index=previewIndex++%(events.length*3);
    talk(true,events[index%events.length],Math.floor(index/events.length));
  };
  $("wardrobe").addEventListener("close",()=>{if(preview.hasAttribute("aria-busy"))stop()});
  new MutationObserver(()=>{
    if(preview.hasAttribute("aria-busy"))stop();
  }).observe($("outfit-art"),{attributes:true,attributeFilter:["data-artwork"]});
  scene.addEventListener("pointermove",event=>{
    if(event.pointerType==="touch")return;
    const r=scene.getBoundingClientRect();
    stage.look((event.clientX-r.left)*2/r.width-1,(event.clientY-r.top)*2/r.height-1);
  });
  scene.addEventListener("pointerleave",()=>stage.look(0,0));
  scene.onclick=()=>{if(actor)say(actor.condition==="idle"?"start":actor.condition,true,true)};
  toggle.onclick=voice.onclick=()=>{
    audible=!audible;store("cq-voice",audible);labels();
    if(audible&&actor)talk();else stop();
  };
  display.onclick=()=>{enabled=!enabled;store("cq-portrait",enabled);labels();show()};
  new MutationObserver(()=>{stop();labels()}).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  $("audio-mute").addEventListener("click",()=>queueMicrotask(()=>{if(!voiceAllowed())stop()}));
  $("speech-volume").addEventListener("input",()=>queueMicrotask(()=>{if(!voiceAllowed())stop()}));
  document.addEventListener("visibilitychange",()=>{if(document.hidden)stop()});
  window.addEventListener("pagehide",stop);
  labels();
  window.CQVoiceBook={
    hero:()=>wardrobe.selected,
    line:(event,index)=>line(wardrobe.selected,event,index),
    play:(event,index)=>talk(true,event,index),
    stop,playing:()=>!!playing&&preview.hasAttribute("aria-busy")
  };
  window.CQCompanion={update,hide};
})();
