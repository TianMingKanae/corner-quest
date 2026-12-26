// The wardrobe keeps its moving portrait. Only its controls change to the voice library.
(()=>{
  "use strict";
  const dialog=document.getElementById("wardrobe"),book=window.CQVoiceBook;
  if(!dialog||!book)return;
  const events="intro turn loot weapon heal hurt low shield fog win loss draw wait ready".split(" ");
  const languages=window.CQCompanionLines.locale;
  const text={
    "zh-Hant":["語音庫","返回","日語原聲 · 繁中字幕","選擇情境","上一個情境","下一個情境","試聽","停止","無法播放，請確認語音音量及網路連線。","登場 行動 拾取 武器 回復 受傷 瀕危 格擋 迷霧 勝利 落敗 平手 等待 就緒"],
    en:["Voice lines","Back","Japanese audio · English subtitles","Choose an event","Previous event","Next event","Play","Stop","Unable to play. Check voice volume and connection.","Intro Turn Loot Weapon Heal Hurt Critical Block Mist Victory Defeat Draw Waiting Ready"],
    es:["Voces","Volver","Audio en japonés · Subtítulos en español","Elige una escena","Escena anterior","Escena siguiente","Escuchar","Parar","No se pudo reproducir. Revisa el volumen de voz y la conexión.","Inicio Turno Botín Arma Curación Herida Peligro Bloqueo Niebla Victoria Derrota Empate Espera Listo"],
    ja:["ボイス集","戻る","日本語音声","場面を選択","前の場面","次の場面","再生","停止","再生できません。音声の音量と接続を確認してください。","登場 手番 入手 武器 回復 被弾 瀕死 防御 霧 勝利 敗北 引き分け 待機 準備"],
    ko:["음성 모음","뒤로","일본어 음성 · 한국어 자막","상황 선택","이전 상황","다음 상황","듣기","정지","재생할 수 없어요. 음성과 네트워크 설정을 확인해 주세요.","등장 턴 획득 무기 회복 피격 위기 방어 안개 승리 패배 무승부 대기 준비"]
  };
  const button=document.createElement("button"),shelf=document.createElement("section");
  button.type="button";button.id="voice-book";button.dataset.companionText="";
  button.setAttribute("aria-controls","encore-shelf");
  button.setAttribute("aria-expanded","false");
  button.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" aria-hidden="true"><path d="M3 10v4m4.5-9v14M12 2v20m4.5-15v10M21 9v6"/></svg><span></span>';
  dialog.querySelector(".outfit-tools").insertBefore(button,dialog.querySelector("#outfit-lineup"));
  shelf.id="encore-shelf";shelf.hidden=true;shelf.dataset.companionText="";
  shelf.setAttribute("aria-labelledby","encore-title");
  shelf.innerHTML=
    '<header><button id="voice-back" type="button"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12 4l-6 6 6 6"/></svg><span></span></button>'+
    '<h3 id="encore-title"></h3><span class="encore-count">14 × 3</span></header>'+
    '<div class="encore-events" role="group"></div>'+
    '<div class="encore-picker"><button type="button"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12 4l-6 6 6 6"/></svg></button>'+
    '<select id="voice-event"></select><button type="button"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M8 4l6 6-6 6"/></svg></button></div>'+
    '<div class="encore-meta"><strong></strong><span></span></div>'+
    '<div class="encore-lines" role="group"></div><p class="encore-error" role="status" hidden></p>';
  dialog.append(shelf);
  const at=selector=>shelf.querySelector(selector);
  const body=dialog.querySelector(".outfit-body"),art=dialog.querySelector("#outfit-art");
  const back=at("#voice-back"),options=at(".encore-events"),select=at("select"),list=at(".encore-lines"),error=at(".encore-error");
  const [prev,next]=shelf.querySelectorAll(".encore-picker button");
  let locale,labels,eventNames,event=0,active=-1,revision=0,pending=false,hero,scroll=0;

  const makeButton=(parent,run)=>{
    const b=document.createElement("button");
    b.type="button";b.onclick=run;parent.append(b);
    return b;
  };
  const choices=events.map((name,i)=>{
    const b=makeButton(options,()=>selectEvent(i));
    b.dataset.event=name;
    select.add(new Option("",name));
    return b;
  });
  const tracks=[0,1,2].map(i=>{
    const b=makeButton(list,()=>audition(i));
    b.dataset.take=i;
    b.innerHTML='<span class="encore-no" aria-hidden="true">0'+(i+1)+'</span>'+
      '<span class="encore-copy"><span lang="ja"></span><span></span></span>'+
      '<span class="encore-action" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 4.5 20 12 8 19.5Z"/><rect x="6" y="6" width="12" height="12" rx="1.5"/></svg></span>';
    return b;
  });

  function controls(){
    tracks.forEach((b,i)=>{
      const current=i===active;
      b.setAttribute("aria-pressed",String(current));
      b.setAttribute("aria-busy",String(current&&pending));
      const verb=labels[current?7:6];
      b.title=verb;
      b.setAttribute("aria-label",verb+" · "+eventNames[event]+" "+(i+1)+" · "+b.querySelector(".encore-copy").lastElementChild.textContent);
    });
  }
  function clear(){
    revision++;active=-1;pending=false;error.hidden=true;
    controls();
  }
  function stop(){
    clear();
    book.stop();
  }
  async function audition(i){
    const cancel=active===i;
    stop();
    if(cancel)return;
    const request=revision;
    active=i;pending=true;controls();
    let ok=false;
    try{ok=await book.play(events[event],i)}catch{}
    // A new selection may have cancelled the download before it finished.
    if(request!==revision)return;
    pending=false;
    if(!ok||!book.playing()){
      clear();
      if(!ok){error.hidden=false;error.scrollIntoView({block:"nearest"})}
    }else controls();
  }
  function render(){
    hero=book.hero();
    select.value=events[event];
    choices.forEach((b,i)=>{
      b.setAttribute("aria-pressed",String(i===event));b.tabIndex=i===event?0:-1;
    });
    at(".encore-meta strong").textContent=eventNames[event];
    list.setAttribute("aria-label",eventNames[event]);
    tracks.forEach((b,i)=>{
      const line=book.line(events[event],i);
      const [jp,translation]=b.querySelector(".encore-copy").children;
      jp.textContent=line[languages.indexOf("ja")];
      translation.textContent=line[languages.indexOf(locale)];
      translation.hidden=locale==="ja";
    });
    controls();
  }
  function selectEvent(i){
    stop();
    event=(i+events.length)%events.length;
    render();
  }
  function localize(){
    const lang=document.documentElement.lang;
    locale=languages.includes(lang)?lang:"zh-Hant";
    labels=text[locale];eventNames=labels[9].split(" ");
    button.querySelector("span").textContent=at("#encore-title").textContent=labels[0];
    back.querySelector("span").textContent=labels[1];
    at(".encore-meta span").textContent=labels[2];
    for(const control of [options,select])control.setAttribute("aria-label",labels[3]);
    prev.setAttribute("aria-label",labels[4]);next.setAttribute("aria-label",labels[5]);
    error.textContent=labels[8];
    choices.forEach((b,i)=>{b.textContent=eventNames[i];select.options[i].textContent=eventNames[i]});
    if(!shelf.hidden){stop();render()}
  }
  function leave(){
    if(shelf.hidden)return;
    stop();shelf.hidden=true;
    dialog.style.removeProperty("--voice-height");
    dialog.classList.remove("listening");button.setAttribute("aria-expanded","false");
    if(dialog.open){body.scrollTop=scroll;button.focus({preventScroll:true})}
  }
  button.onclick=()=>{
    scroll=body.scrollTop;
    dialog.style.setProperty("--voice-height",dialog.offsetHeight+"px");
    window.CQWardrobe.livePortrait();
    dialog.classList.add("listening");shelf.hidden=false;shelf.scrollTop=0;
    button.setAttribute("aria-expanded","true");selectEvent(0);
    back.focus({preventScroll:true});
  };
  select.onchange=()=>selectEvent(select.selectedIndex);
  prev.onclick=()=>selectEvent(event-1);next.onclick=()=>selectEvent(event+1);
  options.addEventListener("keydown",e=>{
    const to={ArrowRight:event+1,ArrowLeft:event-1,Home:0,End:events.length-1}[e.key];
    if(to===undefined)return;
    e.preventDefault();selectEvent(to);choices[event].focus();
  });
  back.onclick=leave;
  dialog.addEventListener("cancel",e=>{if(!shelf.hidden){e.preventDefault();leave()}});
  dialog.addEventListener("close",()=>{if(!dialog.open)leave()});
  document.addEventListener("cq-voice-state",()=>{
    if(active>=0&&!pending&&!book.playing())clear();
  });
  document.addEventListener("visibilitychange",()=>{if(document.hidden&&!shelf.hidden)stop()});
  // The full-size gallery also lets the user switch costumes and characters.
  new MutationObserver(()=>{
    if(shelf.hidden)return;
    stop();
    if(book.hero()!==hero)render();
  }).observe(art,{attributes:true,attributeFilter:["data-artwork"]});
  new MutationObserver(localize).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  localize();
})();
