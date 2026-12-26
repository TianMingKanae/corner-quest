// Corner Quest · original scores in eighth notes. A zero is a rest.
// Chord voicings list bass, fifth, and four upper voices in MIDI numbers.
(() => {
  "use strict";
  const chords={
    G:[43,50,55,59,62,69],D:[38,45,54,57,62,64],
    Am:[45,52,57,60,64,67],Em:[40,47,55,59,62,64],
    C:[36,43,52,55,60,64],Bm:[47,54,59,62,66,69],
    Dm:[38,45,53,57,60,65],Bb:[34,41,53,57,62,65],
    F:[41,48,53,57,60,67],A:[45,52,57,61,64,67],
    B:[35,42,51,57,59,66],Es:[40,47,52,57,59,64]
  };
  // Each phrase pairs a chord sequence with a rubato-free lead line.
  // Durations longer than one eighth follow a slash.
  const scores={
    harbor:{name:"晨光港灣",bpm:82,beats:6,
      harmony:"G D Em C G Am C D Bm Em C G Am Bm C D",
      tune:[
        "71/3 69 67 62","66/2 69 74/3","76/2 74 71/2 67","69/3 67/2 0",
        "62 67 71 74/2 71","72/2 71 69/2 64","67/2 69 72 71 67","69/4 0 66",
        "71/2 74 78/2 76","74 71 67 64/3","67/2 72 76/2 74","71/3 0 69 67",
        "69 72 76 79/2 76","78/2 74 71 69 66","64/2 67 72/2 71","69/3 62 66 69"
      ]},
    trail:{name:"風帆與足跡",bpm:108,beats:8,
      harmony:"Dm Bb F C Dm Bb C A F C G Am Bb F A Dm",
      tune:[
        "0 69 72 74/2 72 69 65","67/2 65 62/3 0 65","69 72 77/2 76 72 69/2","67/3 64 60/2 0 67",
        "69 72 74/2 77 76 74/2","70/2 69 65 62/2 65 69","72/2 67 64 67 72/2 74","73/4 0 69 72 73",
        "77/3 76 72/2 69 65","67/2 72 76/2 74 72/2","71 74 79/2 78 74 71/2","72/4 0 69 67 64",
        "65 67 70/2 74/2 72 70","69/2 65 60/2 65 69 72","76/2 73 69 67 64 61/2","62/4 0/2 65 67"
      ]},
    prism:{name:"折光星階",bpm:96,beats:6,
      harmony:"Em Bm C D Em G Am B C D Bm Em Am Es B Em",
      tune:[
        "76/2 71 66 67 71","74/3 66/2 0","72/2 67 64 67 72","69/3 66 69 74",
        "79/2 78 76/2 71","74/2 71 67/3","69 72 76 79/2 76","75/4 0 71",
        "72 76 79 83/2 79","81/2 78 74 69 66","71/2 74 78/2 74","76/3 71/3",
        "69/2 72 76 72 69","71/3 69/2 67","66 71 75 78/2 75","76/3 0/2 71"
      ]},
    mist:{name:"霧線交鋒",bpm:132,beats:8,
      harmony:"Dm Bb Dm A Dm C Bb A G Am Bb C Dm Bb A A",
      tune:[
        "74/3 69 72 74 77/2","70/2 69 65 62/2 0 65","69 72 74/2 0 69 72 74","76/3 73 69/2 64 67",
        "65/2 69 74 77/2 76 74","72/2 67 64 67/3 72","74 77 82/2 81 77 74 70","69/4 0 64 67 69",
        "71/2 67 62 67/2 71 74","72/2 69 64 69/2 72 76","74/3 70 65/2 70 74","76/2 74 72 67/3 64",
        "65 69 74/2 77 76 74 72","70 74 77/2 82/2 81 77","76/2 73 69 64/2 67 69","73/3 76 81/2 0 69"
      ]}
  };
  for(const score of Object.values(scores)){
    score.bars=score.harmony.split(" ").map((chord,i)=>{
      let start=0;
      const notes=score.tune[i].split(" ").map(token=>{
        const [pitch,length=1]=token.split("/").map(Number);
        const note={pitch,start,length};start+=length;return note;
      });
      return {chord:chords[chord],notes};
    });
  }

  const $=id=>document.getElementById(id);
  const storage="cq-audio-v1";
  const recordings={tide:"潮汐來信",sail:"追風列車",orbit:"鏡海星軌",ember:"燼色終章"};
  const soundtrack={harbor:"tide",trail:"sail",prism:"orbit",mist:"ember"};
  const sprite=("sword bow spear axe crossbow wand dart ring hammer fire arbalest longbow "+
    "flip flip2 flip3 move move2 weapon pickup shield heal scan rock jump teleport trap bomb fog drop start "+
    "click equip turn pass hit tick last chat win loss draw").split(" ");
  const cast="mio luna rhea iris faye selene nora rin vera astra hana yuki claire kael lucien rajin tina marlene shion kohaku pip brinna sana elio lyra zarek".split(" ");
  sprite.push(...cast.map(file=>"hero-"+file));
  const prefs={music:34,effects:55,speech:65,muted:false,score:"auto"};
  const catalogue={auto:"隨場景切換",classic:"經典配樂",...recordings,
    ...Object.fromEntries(Object.entries(scores).map(([id,r])=>[id,r.name]))};
  try{
    const saved=JSON.parse(localStorage.getItem(storage));
    if(saved){
      for(const key of ["music","effects","speech"])if(Number.isFinite(saved[key]))prefs[key]=Math.min(100,Math.max(0,saved[key]));
      // Preserve previous installations that muted or lowered the shared bus.
      if(!Number.isFinite(saved.speech)&&Number.isFinite(saved.effects))prefs.speech=prefs.effects;
      prefs.muted=saved.muted===true;
      if(typeof saved.score==="string"&&Object.hasOwn(catalogue,saved.score))prefs.score=saved.score;
    }
  }catch{}
  let dialogue,speaking=false,accent,accentRequest=0,previewRequest=0;
  let ctx,music,room,effects,noise,voices,band,loop,nextNote,step=0,track="harbor";
  let sceneId="harbor",currentSource,request,cache,samples,loadingFX,flip=0,foot=0;
  const unavailable=new Set();
  async function readAudio(id,signal){
    const res=await fetch("cq-"+id+".mp3"+(id==="effects"?"?v=cw1":""),{signal});
    if(!res.ok)throw Error("Audio unavailable");
    const bytes=await res.arrayBuffer();
    return await new Promise((resolve,reject)=>ctx.decodeAudioData(bytes,resolve,reject));
  }
  function preloadFX(){
    if(samples||loadingFX||unavailable.has("effects"))return;
    loadingFX=readAudio("effects").then(b=>{samples=b}).catch(()=>unavailable.add("effects"));
  }
  function stream(id,buffer){
    if(!band||track!==id)return;
    const source=ctx.createBufferSource();
    source.buffer=buffer;
    source.loop=true;
    source.connect(band);
    source.start(ctx.currentTime+.015);
    currentSource=source;
    band.gain.setTargetAtTime(.82,ctx.currentTime,.16);
  }
  function loadSong(id){
    if(cache?.id===id){stream(id,cache.buffer);return}
    const pending=new AbortController();
    request=pending;
    readAudio(id,pending.signal).then(buffer=>{
      if(request!==pending)return;
      request=null;
      cache={id,buffer};
      stream(id,buffer);
    }).catch(()=>{
      if(request!==pending)return;
      request=null;
      unavailable.add(id);
      selectSong();
    });
  }
  const hz=midi=>440*2**((midi-69)/12);
  const enabled=()=>!prefs.muted&&(prefs.music>0||prefs.effects>0||prefs.speech>0);
  const gain=(out,level)=>{
    const g=ctx.createGain();g.gain.value=level;g.connect(out);return g;
  };
  function init(){
    if(ctx)return;
    const Context=window.AudioContext||window.webkitAudioContext;
    if(!Context){$("audio-unavailable").hidden=false;return;}
    ctx=new Context();
    const leveler=ctx.createDynamicsCompressor();
    leveler.threshold.value=-18;leveler.knee.value=10;leveler.ratio.value=2.1;
    leveler.attack.value=.006;leveler.release.value=.135;
    const master=ctx.createDynamicsCompressor();
    master.threshold.value=-12;master.ratio.value=4;
    master.attack.value=.006;master.release.value=.2;
    master.connect(ctx.destination);
    music=gain(master,0);effects=gain(master,0);
    const rumble=ctx.createBiquadFilter(),presence=ctx.createBiquadFilter();
    rumble.type="highpass";rumble.frequency.value=74;rumble.Q.value=.65;
    presence.type="peaking";presence.frequency.value=2700;presence.gain.value=1.4;presence.Q.value=.82;
    dialogue=gain(rumble,0);rumble.connect(presence);presence.connect(leveler);leveler.connect(master);
    // Two short, filtered echoes give the plucked strings a sense of space.
    const delay=ctx.createDelay(),cut=ctx.createBiquadFilter();
    delay.delayTime.value=.24;cut.frequency.value=2300;
    delay.connect(cut);
    cut.connect(gain(delay,.23));
    room=gain(music,1);
    room.connect(delay);cut.connect(gain(music,.27));
    const wave=partials=>ctx.createPeriodicWave(new Float32Array(partials.length+1),Float32Array.from([0,...partials]));
    voices={
      lute:wave([1,.44,.22,.09,.14,.06,.03,.022]),
      flute:wave([1,.16,.095,.016,.01]),
      bow:wave([1,.32,.15,.095,.055,.032,.021]),
      bass:wave([1,.29,.12,.045]),
      glass:wave([1,.06,.32,.03,.12,.007,.04])
    };
    noise=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate);
    const samples=noise.getChannelData(0);
    let seed=19;
    for(let i=0;i<samples.length;i++){
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;
      samples[i]=seed/2147483648-1;
    }
  }

  function envelope(bus,t,duration,volume,attack,pan){
    const g=ctx.createGain(),a=g.gain,end=t+duration;
    a.setValueAtTime(0,t);
    a.linearRampToValueAtTime(volume,t+Math.min(attack,duration*.4));
    if(attack>.025)a.linearRampToValueAtTime(volume*.74,t+duration*.68);
    a.exponentialRampToValueAtTime(.00001,end);
    a.linearRampToValueAtTime(0,end+.01);
    if(pan && ctx.createStereoPanner){
      const p=ctx.createStereoPanner();p.pan.value=pan;g.connect(p);p.connect(bus);
    }else g.connect(bus);
    return g;
  }
  function tone(bus,t,f,d,v,voice="sine",end=f,attack=.006,pan=0){
    const o=ctx.createOscillator();
    if(voices[voice])o.setPeriodicWave(voices[voice]);else o.type=voice;
    o.frequency.setValueAtTime(f,t);
    if(end!==f)o.frequency.exponentialRampToValueAtTime(end,t+d*.83);
    o.connect(envelope(bus,t,d,v,attack,pan));
    o.start(t);o.stop(t+d+.012);
  }
  function air(bus,t,f,d,v,q=.75,pan=0){
    const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter();
    source.buffer=noise;filter.type="bandpass";filter.frequency.value=f;filter.Q.value=q;
    source.connect(filter);filter.connect(envelope(bus,t,d,v,.007,pan));
    source.start(t);source.stop(t+d+.012);
  }

  function playStep(t){
    const score=scores[track],n=score.beats,unit=30/score.bpm;
    const bar=Math.floor(step/n)%score.bars.length,beat=step%n;
    const {chord:c,notes}=score.bars[bar],second=beat===n/2;
    const fast=track==="mist",cube=track==="prism",calm=track==="harbor";
    const note=(m,d,v,voice,pan,a=.008,offset=0)=>tone(band,t+offset,hz(m),d*unit,v,voice,hz(m),a,pan);
    if(beat===0||second){
      note(c[second?1:0],n*.7,second ? .13:.19,"bass",0,.022);
      if(!calm && (!cube||!second)){
        tone(band,t,144,.32,.19,"sine",48);
        air(band,t,460,.11,.065);
      }
    }
    if(beat===0){
      for(const i of [2,3,4])note(c[i],n+1.8,.038,"bow",(i-3)*.55,.26);
    }
    const pattern=n===6?[2,3,4,5,4,3]:[2,3,4,3,5,4,3,4];
    if(!calm||beat!==3){
      const picked=c[pattern[beat]]+(cube&&bar%2?12:0);
      note(picked,cube?4:2.8,beat%2 ? .091:.125,cube?"glass":"lute",beat%2 ? .36:-.38,.005,beat%2 ? .014:0);
    }
    const melody=notes.find(m=>m.start===beat);
    if(melody?.pitch){
      const m=melody.pitch;
      note(m,melody.length+.63,.155,cube?"glass":"flute",.06,cube ? .01:.048);
      if(cube||bar>=8)note(m-12,melody.length+.95,.068,"lute",-.19);
    }
    if(!calm && (beat%2 || fast))air(band,t,6100,.074,beat%2 ? .032:.018,1.3,.38);
    if(n===8 && beat%4===2){
      air(band,t,1540,.18,.147);
      tone(band,t,262,.135,.079,"triangle",173);
    }
    if(fast && beat%4===3)note(c[0],1.5,.11,"bass",-.2);
    if(bar%4===3 && beat===n-1)air(band,t,3500,.72,.062,.95,-.24);
    step++;
    nextNote+=unit;
  }
  function schedule(){
    if(!band || ctx.state!=="running")return;
    if(nextNote<ctx.currentTime)nextNote=ctx.currentTime+.025;
    while(nextNote<ctx.currentTime+.22)playStep(nextNote);
  }
  function fadeBand(){
    clearInterval(loop);
    request?.abort();request=null;
    if(currentSource){currentSource.stop(ctx.currentTime+.55);currentSource=null}
    if(!band)return;
    const old=band;
    old.gain.setTargetAtTime(0,ctx.currentTime,.085);
    setTimeout(()=>old.disconnect(),520);
    band=null;
  }
  function levels(release=false){
    if(!ctx)return;
    const active=enabled()&&!document.hidden,t=ctx.currentTime;
    const duck=speaking&&prefs.speech>0;
    const fade=!active ? .012 : release ? .19 : duck ? .033 : .023;
    music.gain.setTargetAtTime(active&&track!=="end"?prefs.music/100*(duck ? .42 : 1):0,t,fade);
    effects.gain.setTargetAtTime(active?prefs.effects/100*(duck ? .64 : 1):0,t,fade);
    dialogue.gain.setTargetAtTime(active?prefs.speech/100:0,t,.012);
  }
  function sync(){
    if(!ctx)return;
    const active=enabled()&&!document.hidden,t=ctx.currentTime;
    levels();
    if(active&&prefs.effects)preloadFX();
    if(!active||!prefs.music||track==="end"){fadeBand();return;}
    if(!band){
      if(recordings[track]){
        band=gain(music,0);
        loadSong(track);
        return;
      }
      band=gain(room,0);band.gain.setTargetAtTime(.86,t,.14);
      step=0;nextNote=t+.035;
      loop=setInterval(schedule,70);schedule();
    }
  }
  // Short motifs share the same instrument palette as the score.
  function stopAccent(){
    accentRequest++;
    if(accent){accent.stop();accent=null}
  }
  function signature(hero){
    const file=window.CQWardrobe.leads[hero]?.file;
    stopAccent();
    if(!file||!ctx||prefs.muted||!prefs.effects||document.hidden)return;
    const request=accentRequest,started=performance.now();
    const sound=()=>{
      if(request===accentRequest&&samples&&performance.now()-started<550){
        accent=play("hero-"+file,0,.63);
      }
    };
    if(samples)sound();else loadingFX?.then(sound);
  }
  function play(kind,offset=0,level=1){
    if(!ctx||ctx.state!=="running"||document.hidden||prefs.muted||!prefs.effects)return;
    const t=ctx.currentTime+.008+offset;
    // Variants use their own counters so audio never advances gameplay RNG.
    const id=kind==="flip"?["flip","flip2","flip3"][flip++%3]:kind==="move"?["move","move2"][foot++%2]:kind;
    const slot=sprite.indexOf(id);
    if(slot>=0&&samples){
      const source=ctx.createBufferSource();
      source.buffer=samples;
      const result=["win","loss","draw"].includes(kind);
      const node=gain(effects,level*(result ? .44 : kind==="start" ? .73 : .68));
      source.connect(node);
      source.onended=()=>{source.disconnect();node.disconnect();if(accent===source)accent=null};
      source.start(t,slot*1.25,1.245);
      // Let the longer result motif finish after the physical sound.
      if(!result)return source;
    }
    if(slot>=0&&slot<12)kind="hit";
    const hit=(f,end,d,v=.25,at=0,voice="sine")=>tone(effects,t+at,f,d,v,voice,end);
    const noise=(f,d,v,at=0,q=.75)=>air(effects,t+at,f,d,v,q);
    const motif=(notes,gap=.075,voice="glass",v=.175,length=.48)=>{
      notes.forEach((n,i)=>hit(hz(n),hz(n),length,v,i*gap,voice));
    };
    switch(kind){
      case "click":hit(620,420,.069,.085);break;
      case "turn":motif([67,74],.082,"lute");break;
      case "start":motif([62,69,74,77,81],.087,"lute",.21,.72);break;
      case "tick":hit(824,715,.095,.17);hit(1220,1030,.05,.06);break;
      case "last":hit(988,890,.14,.2);hit(988,890,.11,.18,.15);break;
      case "move":noise(520,.16,.3);hit(127,62,.155,.19);noise(900,.12,.15,.115);break;
      case "flip":noise(2900,.12,.16);noise(1475,.128,.19,.072);hit(225,132,.09,.16,.085);break;
      case "pass":motif([60,55],.08,"lute",.14,.32);break;
      case "pickup":motif([76,79,86],.06);break;
      case "weapon":noise(5100,.12,.085);motif([62,69,81],.069,"glass",.17);break;
      case "equip":noise(3700,.125,.17);hit(925,712,.195,.135,.049,"glass");break;
      case "shield":motif([69,76,81,88],.063,"glass",.13,.57);break;
      case "heal":motif([64,67,72,76],.09,"flute",.175,.58);break;
      case "scan":hit(460,1300,.36,.14);motif([84,91],.27,"sine",.093,.44);break;
      case "rock":noise(310,.285,.47);hit(139,64,.24,.27);hit(232,99,.127,.164,.089,"triangle");break;
      case "jump":hit(275,884,.27,.19,.0,"flute");noise(855,.22,.14);break;
      case "teleport":motif([66,71,78,83,90],.044,"glass",.126);hit(129,871,.42,.11);break;
      case "trap":noise(2350,.24,.24);hit(341,79,.31,.165,0,"bow");break;
      case "hit":noise(2250,.14,.31);hit(194,49,.22,.3,.075);hit(745,325,.13,.111,.078,"glass");break;
      case "bomb":hit(161,37,.67,.45);noise(360,.86,.75);noise(1020,.32,.21,.023);noise(148,.59,.45,.125);break;
      case "fog":noise(780,.94,.12);hit(220,147,.94,.13,.05,"bow");hit(165,110,1.03,.13,.17,"bow");break;
      case "drop":motif([81,76,71,62],.053,"lute",.14,.46);break;
      case "chat":motif([79,83],.085,"sine",.122,.25);break;
      case "win":motif([62,66,69,74,78,81,86],.108,"glass",.185,1.15);motif([50,57,62],.27,"bow",.17,1.35);break;
      case "loss":motif([69,65,64,62,57],.18,"flute",.185,1.15);break;
      case "draw":motif([67,62,69,67],.175,"lute",.19,.86);break;
    }
  }

  function activate(){
    if(!enabled()||document.hidden)return;
    try{
      if(!ctx)init();
      if(!ctx)return;
      if(ctx.state!=="running")ctx.resume().catch(()=>{});
      sync();
    }catch{
      // An unavailable or blocked output device must not affect gameplay.
      $("audio-unavailable").hidden=false;
    }
  }
  function selectSong(){
    const selection=prefs.score==="auto"?soundtrack[sceneId]:prefs.score==="classic"?sceneId:prefs.score;
    const next=sceneId==="end"?"end":unavailable.has(selection)?sceneId:selection;
    if(next!==track){fadeBand();track=next}
    $("track-name").textContent=recordings[track]||scores[track]?.name||"對局結束";
    sync();
  }
  function scene(state){
    const plan=state?.stormPlan;
    const final=plan?.[Math.ceil((plan.length-1)*.75)];
    const next=!state?"harbor":state.over?"end":final&&state.round>=final.round?"mist":state.sides===9?"prism":"trail";
    if(sceneId===next)return;
    sceneId=next;selectSong();
  }
  function setup(svg){
    const toggles=[$("sound-button"),$("battle-audio")];
    function draw(){
      for(const button of toggles){
        button.innerHTML=svg(enabled()?"sound":"mute");
        button.classList.toggle("silent",!enabled());
      }
      $("audio-preview").disabled=prefs.muted||!prefs.effects;
      $("audio-mute").textContent=prefs.muted?"恢復聲音":"全部靜音";
      $("audio-mute").setAttribute("aria-pressed",String(prefs.muted));
      for(const key of ["music","effects","speech"]){
        $(key+"-volume").value=prefs[key];
        $(key+"-value").textContent=prefs[key]+"%";
      }
    }
    function save(){
      try{localStorage.setItem(storage,JSON.stringify(prefs));}catch{}
      draw();
      if(enabled())activate();else sync();
    }
    const songs=$("audio-score"),cues=$("audio-cue");
    for(const [key,label] of Object.entries(catalogue))songs.add(new Option(label,key));
    songs.value=prefs.score;
    songs.onchange=()=>{prefs.score=songs.value;selectSong();save()};
    const names={pickup:"拾取道具",flip:"探路翻牌",move:"腳步",weapon:"拾取武器",fog:"迷霧逼近",
      drop:"裝備掉落",start:"冒險啟程",heal:"生命藥水",click:"按鍵",equip:"整備武器",turn:"輪到你了",
      pass:"原地待機",hit:"受到攻擊",tick:"倒數計時",last:"最後一秒",chat:"收到訊息",win:"勝利",loss:"落敗",draw:"平手"};
    const {WEAPONS,ITEMS}=window.CornerQuest;
    const group=document.createElement("optgroup");
    const relabel=()=>{group.label=window.CQLang.t("角色專屬音效")};
    relabel();
    new MutationObserver(relabel).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
    for(const id of ["pickup",...sprite.filter(k=>!k.startsWith("hero-")&&!["pickup","flip2","flip3","move2"].includes(k))]){
      const label=names[id]||WEAPONS[id]?.name||ITEMS[id]?.name;
      cues.add(new Option(label||id,id));
    }
    for(const {file,name} of window.CQWardrobe.leads)group.append(new Option(name,"hero-"+file));
    cues.append(group);
    selectSong();
    draw();
    $("audio-mute").onclick=()=>{
      prefs.muted=!prefs.muted;
      if(!enabled()&&!prefs.muted){prefs.music=34;prefs.effects=55;prefs.speech=65;}
      save();
    };
    for(const key of ["music","effects","speech"]){
      const slider=$(key+"-volume");
      slider.oninput=()=>{
        prefs[key]=slider.valueAsNumber;
        if(prefs[key])prefs.muted=false;
        save();
      };
    }
    $("effects-volume").onchange=()=>play("pickup");
    let audition;
    $("audio-preview").onclick=async()=>{
      const request=++previewRequest,kind=cues.value;
      activate();
      if(!ctx)return;
      if(audition)audition.stop();
      if(!samples)await loadingFX;
      if(request!==previewRequest||kind!==cues.value||!$("audio-panel").matches(":popover-open"))return;
      if(!samples&&kind.startsWith("hero-")){$("audio-unavailable").hidden=false;return}
      audition=play(kind);
    };
    $("audio-panel").addEventListener("beforetoggle",e=>{if(e.newState==="closed")previewRequest++});
    function unlock(e){
      if(!e.isTrusted||ctx?.state==="running")return;
      activate();
    }
    document.addEventListener("pointerdown",unlock,true);
    document.addEventListener("keydown",unlock,true);
    document.addEventListener("click",e=>{
      unlock(e);
      if(e.isTrusted && e.target.closest("button:not(:disabled)") &&
         !e.target.closest("#board,#audio-panel,#pack-cards,#sound-button,#battle-audio"))play("click");
    },true);
    document.addEventListener("visibilitychange",()=>{
      if(!ctx)return;
      if(document.hidden){sync();ctx.suspend().catch(()=>{});}
      else activate();
    });
    window.addEventListener("pagehide",()=>{fadeBand();ctx?.suspend().catch(()=>{});});
    window.addEventListener("pageshow",()=>{if(ctx)activate();});
  }
  window.CQSound={setup,scene,play,
    signature,stopAccent,
    speaking(value){if(speaking!==value){speaking=value;levels(!value)}},
    get voiceVolume(){return prefs.muted?0:prefs.speech/100},
    voiceBus(){activate();return dialogue}
  };
})();
