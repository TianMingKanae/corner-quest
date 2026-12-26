// Run with playwright-core and Chrome, or pass firefox.
const {chromium,firefox}=require("playwright-core");
const assert=require("node:assert/strict");
const {startServer}=require("../server/server.cjs");
const W=require("../docs/wardrobe.js");

async function check(){
  const browser=await (process.argv[2]==="firefox"?firefox.launch():chromium.launch({channel:"chrome"}));
  const server=startServer(0);
  try{
    await new Promise(resolve=>server.once("listening",resolve));
    const p=await browser.newPage({viewport:{width:1366,height:768}});
    const errors=[];
    p.on("pageerror",e=>errors.push(e.message));
    p.setDefaultTimeout(25000);
    await p.addInitScript(()=>{
      window.spoken=[];
      const start=AudioBufferSourceNode.prototype.start;
      AudioBufferSourceNode.prototype.start=function(...args){
        if(!this.loop&&args.length===3&&Object.values(window.CQVoiceCues||{}).some(
          ([offset,length])=>offset===args[1]&&length===args[2]))spoken.push(args.slice(1));
        return start.apply(this,args);
      };
    });
    await p.goto("http://127.0.0.1:"+server.address().port);
    assert.ok(await p.isHidden("#companion"));
    await p.click("#wardrobe-open");
    await p.click("#voice-preview");
    await p.waitForFunction(()=>spoken.length===1);
    await p.click("#voice-preview");
    await p.waitForFunction(()=>spoken.length===2);
    assert.ok(await p.evaluate(()=>spoken[1].join()===CQVoiceCues["turn"+CQWardrobe.selected].join()));
    await p.click("#wardrobe-close");
    await p.evaluate(()=>spoken.length=0);
    await p.click("#home-local");
    await p.click("#setup-form [type=submit]");
    await p.waitForSelector("#companion.speaking");
    // Changing only the subtitle locale must not switch the voice track.
    for(const locale of ["en","es","ko","ja","zh-Hant"]){
      await p.evaluate(lang=>{
        const c=document.querySelector("#language");c.value=lang;c.dispatchEvent(new Event("change"));
      },locale);
      await p.click(".companion-scene");
      await p.waitForSelector("#companion.speaking");
      assert.ok(await p.evaluate(()=>{
        const l=CQCompanionLines,i=+document.querySelector("#companion").dataset.hero;
        return document.querySelector(".companion-quote").textContent===l.start[i][l.locale.indexOf(document.documentElement.lang)]&&
          spoken.at(-1).join()===CQVoiceCues["intro"+i].join();
      }));
    }
    await p.click(".companion-voice");
    assert.equal(await p.getAttribute(".companion-voice","aria-pressed"),"false");
    assert.ok(await p.isHidden("#companion.speaking"));
    // On a cold Firefox profile the decoder can briefly queue under a heavy GPU load.
    // Keep the same image and animation assertions, with separate time for each.
    const bad=await p.evaluate(async count=>{
      const failures=[];
      const canvas=document.createElement("canvas");
      canvas.style.cssText="position:fixed;top:0;left:0;width:180px;height:220px";
      document.body.append(canvas);
      const stage=CQPortraitStage(canvas),ctx=canvas.getContext("2d",{willReadFrequently:true});
      for(let i=0;i<count;i++){
        const file=CQWardrobe.artwork(i);
        stage.set(CQWardrobe.idOf(i),i);
        const deadline=performance.now()+9000;
        let covered=0;
        do{
          await new Promise(requestAnimationFrame);
          const pixels=ctx.getImageData(0,0,canvas.width,canvas.height).data;
          let n=0;for(let j=3;j<pixels.length;j+=4)if(pixels[j]>100)n++;
          covered=4*n/pixels.length;
        }while(!covered&&performance.now()<deadline);
        if(!CQClips[file]||covered<.1||covered>.96)failures.push([file,covered]);
      }
      stage.hide();canvas.remove();return failures;
    },W.goals.length);
    assert.deepEqual(bad,[]);
    // Freeze the body for pixel comparisons. Keep the actual loading,
    // mouth renderer, canvas compositing and frame loop in use.
    const mouths=await p.evaluate(async count=>{
      const saved=CQMotion.animation,mesh=CQMotion.createMesh;
      CQMotion.animation=()=>({pose:()=>({shift:0,lift:0}),speak(){},reset(){}});
      CQMotion.createMesh=()=>null;
      const canvas=document.createElement("canvas");
      canvas.style.cssText="position:fixed;top:0;left:0;width:320px;height:320px";
      document.body.append(canvas);
      const stage=CQPortraitStage(canvas),ctx=canvas.getContext("2d",{willReadFrequently:true});
      const read=()=>ctx.getImageData(0,0,canvas.width,canvas.height).data;
      const next=()=>new Promise(requestAnimationFrame);
      const errors=[];
      let veils=0;
      try{
        for(let i=0;i<count;i++){
          const file=CQWardrobe.artwork(i),hidden=file.endsWith("-veil.webp")||file.endsWith("-scarf.webp");
          if(hidden)veils++;
          stage.set(CQWardrobe.idOf(i),i);
          const loadedBy=performance.now()+9000;
          let base;
          do{await next();base=read()}while(!base.some(x=>x)&&performance.now()<loadedBy);
          const deadline=performance.now()+2000;
          let called=false;
          stage.talk(()=>{called=true;return .55});
          if(hidden)await new Promise(resolve=>setTimeout(resolve,60));
          else while(!called&&performance.now()<deadline)await next();
          const pixels=read();
          let diff=0,outside=0,minX=1,maxX=0,minY=1,maxY=0;
          for(let j=0;j<base.length;j+=4){
            if(Math.abs(base[j]-pixels[j])+Math.abs(base[j+1]-pixels[j+1])+Math.abs(base[j+2]-pixels[j+2])<12)continue;
            diff++;
            const x=j/4%canvas.width/canvas.width,y=Math.floor(j/4/canvas.width)/canvas.height;
            minX=Math.min(x,minX);maxX=Math.max(x,maxX);minY=Math.min(y,minY);maxY=Math.max(y,maxY);
            // Rajin's higher face puts the upper lip around row 72 of 320.
            if(x<.27||x>.78||y<.20||y>.64||pixels[j+3]!==base[j+3])outside++;
          }
          const width=maxX-minX,height=maxY-minY;
          if(outside||width>.25||height>.19||(hidden?diff||called:diff<3||!called))
            errors.push({file,diff,outside,called,width,height});
          stage.rest();
        }
      }finally{
        stage.hide();canvas.remove();CQMotion.animation=saved;CQMotion.createMesh=mesh;
      }
      return {errors,veils};
    },W.goals.length);
    assert.equal(mouths.veils,W.leads.length);
    assert.deepEqual(mouths.errors,[]);
    console.log(W.goals.length-mouths.veils+" animated mouths and "+mouths.veils+" unchanged veils OK");
    const report=await p.evaluate(()=>{
      const state=CornerQuest.createGame(undefined,undefined,"local",Math.random,3,9);
      const portraits=CQWardrobe.roster(state.players,true),panel=document.querySelector("#companion");
      const update=seat=>{state.turn=seat;CQCompanion.update(state,seat,portraits);return panel.dataset.seat};
      const first=update(0),second=update(1);
      state.players[2].bot=true;
      const bot=update(2);
      state.mode="online";state.turn=2;
      state.players[1].hp=1;
      CQCompanion.update(state,1,portraits);
      const hurt=panel.dataset.cue;
      state.players[1].items.bomb++;
      CQCompanion.update(state,1,portraits);
      const weapon=panel.dataset.cue;
      CQCompanion.update(state,-1,portraits);
      return [first,second,bot,hurt,weapon,panel.hidden,spoken.length];
    });
    assert.deepEqual(report,["0","1","1","low","weapon",true,6]);

    // Check the canvas itself in reduced-motion mode, where no audio,
    // idle motion or random blinks can make two identical faces look different.
    await p.emulateMedia({reducedMotion:"reduce"});
    const health=await p.evaluate(async()=>{
      const state=CornerQuest.createGame(12,8,"online",Math.random,3,4);
      state.matchId="health";state.turn=1;
      const panel=document.querySelector("#companion"),actor=state.players[0];
      const update=()=>CQCompanion.update(structuredClone(state),0,[0,1,2]);
      const canvas=panel.querySelector("canvas");
      const read=()=>canvas.toDataURL();
      update();
      const art=new Image();art.src=CQWardrobe.artUrl(CQWardrobe.artwork(0));await art.decode();
      await new Promise(requestAnimationFrame);
      const idle=read();
      actor.hp=2;update();
      const hurt=read();
      actor.hp=1;update();
      const low=read();
      actor.items.bomb++;update();
      const staysLow=low===read()&&panel.dataset.condition==="low";
      actor.hp=actor.maxHp;update();
      const recovered=read()===idle;
      actor.hp=0;actor.alive=false;update();
      const loss=read();
      panel.querySelector(".companion-scene").click();
      const repeatsLoss=panel.dataset.cue==="loss";
      state.turn=2;update();state.over=true;state.winner=null;update();
      const stillDown=read()===loss&&panel.dataset.condition==="loss";
      CQCompanion.hide();update();
      const rejoined=read()===loss;
      state.matchId="rematch";state.over=false;actor.alive=true;actor.hp=3;update();
      return {distinct:new Set([idle,hurt,low,loss]).size,staysLow,recovered,repeatsLoss,stillDown,rejoined,
        reset:panel.dataset.condition==="idle"&&read()===idle};
    });
    assert.deepEqual(health,{distinct:4,staysLow:true,recovered:true,repeatsLoss:true,stillDown:true,rejoined:true,reset:true});
    // Static swatches and the live companion must use the same face, even
    // with sound disabled, reduced motion and repeated online snapshots.
    const moods=await p.evaluate(async()=>{
      const state=CornerQuest.createGame(12,8,"online",Math.random,3,4);
      state.matchId="facial-reactions";state.turn=0;
      const panel=document.querySelector("#companion"),hero=state.players[0];
      const canvas=panel.querySelector("canvas"),read=()=>canvas.toDataURL();
      const update=()=>CQCompanion.update(structuredClone(state),0,[0,1,2]);
      update();
      await CQPortraitStage.faces(0);
      await new Promise(requestAnimationFrame);
      const neutral=read();
      hero.items.bomb++;update();
      const loot=read();update();
      const held=read()===loot&&canvas.dataset.expression==="loot";
      hero.hp--;update();
      const hurt=read();
      state.over=true;state.winner=0;update();
      const win=read();update();
      const victory=win===read()&&canvas.dataset.expression==="win";
      CQCompanion.hide();update();
      const restored=win===read();
      state.matchId="facial-loss";state.winner=1;update();
      const loss=read();
      const dropped=canvas.dataset.expression==="loss";
      CQCompanion.hide();
      const bad=[];
      for(const look of [...CQWardrobe.leads.map((_,i)=>CQWardrobe.costume(i)),96,158,221,230,267]){
        const frames=await CQPortraitStage.faces(look);
        if(new Set(Object.values(frames).map(c=>c.toDataURL())).size!==5)bad.push(look);
      }
      return {held,victory,restored,dropped,bad,unique:new Set([neutral,loot,hurt,win,loss]).size};
    });
    assert.deepEqual(moods,{held:true,victory:true,restored:true,dropped:true,bad:[],unique:5});
    // The reduced-motion path must still close both eye meshes. An iris
    // painted over an open eye can otherwise pass a whole-canvas comparison.
    const closed=await p.evaluate(async()=>{
      const original=CQMotion.createMesh;
      const canvas=document.createElement("canvas");
      canvas.style.cssText="position:fixed;top:0;left:0;width:250px;height:260px";
      document.body.append(canvas);
      const rows=[];
      CQMotion.createMesh=()=>{
        const render=CQMotion.software();
        return (art,rig,v,dirty)=>{
          const out=render(art,rig,v,dirty);
          rows.push([v.ParamEyeLOpen,v.ParamEyeROpen,v.lids?.length]);
          return out;
        };
      };
      const stage=CQPortraitStage(canvas);
      try{
        stage.set(0,0,"loss");
        await new Promise(requestAnimationFrame);
        stage.rest();
        return rows.at(-1);
      }finally{stage.hide();canvas.remove();CQMotion.createMesh=original}
    });
    assert.deepEqual(closed,[0,0,2]);
    await p.emulateMedia({reducedMotion:"no-preference"});
    const decoded=await p.evaluate(async()=>{
      const ctx=CQSound.voiceBus().context;
      const lines=CQCompanionLines;
      const checked=[];
      for(const [i,hero] of CQWardrobe.leads.entries()){
        const r=await fetch("cq-voice-"+hero.file+".mp3");
        if(!r.ok)throw Error(hero.file);
        const audio=await ctx.decodeAudioData(await r.arrayBuffer());
        const a=audio.getChannelData(0);
        let end=0;
        for(const key of ["intro",...Object.keys(lines.cues[i])]){
          const [offset,duration]=CQVoiceCues[key+i];
          if(offset<end||offset+duration>audio.duration)throw Error("Invalid time "+key+i);
          end=offset+duration;
          const samples=a.subarray(Math.floor(offset*audio.sampleRate),Math.floor(end*audio.sampleRate));
          if(!samples.some(v=>Math.abs(v)>.12))throw Error("Silent "+key+i);
          checked.push(key+i);
        }
      }
      return checked.length;
    });
    assert.equal(decoded,W.leads.length*14);
    const cpu=await p.evaluate(async()=>{
      const gpu=CQMotion.createMesh;
      const canvas=document.createElement("canvas");
      canvas.style.cssText="position:fixed;top:0;left:0;width:420px;height:450px";
      document.body.append(canvas);
      CQMotion.createMesh=()=>null;
      const s=CQPortraitStage(canvas);
      try{
        s.set(18,146);
        for(let n=0;n<120&&!canvas.dataset.motion;n++)await new Promise(requestAnimationFrame);
        s.react("loot");
        await new Promise(r=>setTimeout(r,150));
        return [canvas.dataset.motion,canvas.getContext("2d").getImageData(210,140,1,1).data[3]>100];
      }finally{s.hide();canvas.remove();CQMotion.createMesh=gpu}
    });
    assert.deepEqual(cpu,["canvas2d",true]);
    assert.deepEqual(errors,[]);
    console.log("Japanese voice bank, five subtitle languages, "+W.goals.length+" cutouts, cube seats and spectators OK");
  }finally{await browser.close();server.close()}
}
check().catch(e=>{console.error(e);process.exitCode=1});
