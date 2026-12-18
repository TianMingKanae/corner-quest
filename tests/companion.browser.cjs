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
    p.setDefaultTimeout(8000);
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
    const bad=await p.evaluate(async count=>{
      const failures=[];
      const canvas=document.createElement("canvas");
      canvas.style.cssText="position:fixed;top:0;left:0;width:180px;height:220px";
      document.body.append(canvas);
      const stage=CQPortraitStage(canvas),ctx=canvas.getContext("2d",{willReadFrequently:true});
      for(let i=0;i<count;i++){
        const file=CQWardrobe.artwork(i);
        stage.set(CQWardrobe.idOf(i),i);
        const deadline=performance.now()+1500;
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
    assert.equal(decoded,18*14);
    assert.deepEqual(errors,[]);
    console.log("Japanese voice bank, five subtitle languages, "+W.goals.length+" cutouts, cube seats and spectators OK");
  }finally{await browser.close();server.close()}
}
check().catch(e=>{console.error(e);process.exitCode=1});
