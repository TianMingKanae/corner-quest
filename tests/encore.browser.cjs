// Use a fresh browser profile. All fixture progress stays in that profile.
const assert=require("node:assert/strict");
const {chromium,firefox}=require("playwright-core");
const {startServer}=require("../server/server.cjs");

async function check(){
  const browser=await(process.argv.includes("firefox")?firefox.launch():chromium.launch({channel:"chrome"}));
  const url=process.env.CQ_TEST_URL,server=url?null:startServer(0);
  try{
    if(server)await new Promise(resolve=>server.once("listening",resolve));
    const page=await browser.newPage({viewport:{width:1366,height:810},reducedMotion:"no-preference"});
    page.setDefaultTimeout(20000);
    const errors=[];
    page.on("pageerror",e=>errors.push(e.message));
    await page.addInitScript(()=>{
      const start=AudioBufferSourceNode.prototype.start;
      window.played=[];
      AudioBufferSourceNode.prototype.start=function(...args){
        if(!this.loop&&args.length===3)played.push(args.slice(1).join());
        return start.apply(this,args);
      };
    });
    await page.goto(url||"http://127.0.0.1:"+server.address().port+"/",{waitUntil:"domcontentloaded"});
    // Let the initial account response land before seeding local fixture progress.
    await page.waitForFunction(()=>window.CQVoiceBook&&CQWardrobe.reader!==undefined);
    await page.evaluate(()=>CQWardrobe.update("Test",[],48));
    await page.click("#wardrobe-open");
    await page.locator("#outfit-roster button").nth(0).click();
    await page.click("#outfit-aegis");
    await page.waitForSelector('#outfit-art.in-motion[data-artwork="mio-aegis.webp"]');
    if(process.env.CQ_TEST_SHOTS)await page.locator("#wardrobe").screenshot({path:process.env.CQ_TEST_SHOTS+"-closet.png"});
    await page.click("#voice-book");
    assert.equal(await page.locator("#encore-shelf [data-event]").count(),14);
    for(const event of ["intro","hurt","win"]){
      await page.click('#encore-shelf [data-event="'+event+'"]');
      for(const i of [0,1,2]){
        const b=page.locator('#encore-shelf [data-take="'+i+'"]');
        await page.evaluate(()=>played.length=0);await b.click();
        await page.waitForFunction(({i,event})=>{
          const key=event+CQVoiceBook.hero();
          const clip=i?CQEncoreCues[key+":"+i]:CQVoiceCues[key];
          const line=CQVoiceBook.line(event,i);
          const row=document.querySelector('#encore-shelf [data-take="'+i+'"]');
          return CQVoiceBook.playing()&&played.includes(clip.join())&&row.textContent.includes(line[3])&&
            row.textContent.includes(line[CQCompanionLines.locale.indexOf(document.documentElement.lang)])&&
            row.getAttribute("aria-pressed")==="true";
        },{i,event});
      }
    }
    if(process.env.CQ_TEST_SHOTS)await page.locator("#wardrobe").screenshot({path:process.env.CQ_TEST_SHOTS+"-voice.png"});
    await page.click('#encore-shelf [data-take="2"]');
    assert.equal(await page.evaluate(()=>CQVoiceBook.playing()),false);
    await page.keyboard.press("Escape");
    assert.ok(await page.isVisible("#voice-book"));
    await page.locator("#outfit-roster button").nth(21).click();
    await page.click("#outfit-bistro");
    await page.waitForSelector('#outfit-art.in-motion[data-artwork="brinna-bistro.webp"]');
    await page.click("#voice-book");
    await page.click('#encore-shelf [data-take="1"]');
    await page.waitForFunction(()=>CQVoiceBook.playing()&&played.includes(CQEncoreCues["intro21:1"].join()));
    await page.waitForFunction(()=>!CQVoiceBook.playing());
    assert.equal(await page.getAttribute('#encore-shelf [data-take="1"]',"aria-pressed"),"false");
    await page.click("#voice-back");await page.click("#wardrobe-close");
    // Replay a fresh match four times. Verify persistent rotation, audio and subtitles.
    for(const i of [0,1,2,0]){
      await page.evaluate(()=>{
        const match=CornerQuest.createGame(12,8,"online",Math.random,3,4);
        match.turn=0;match.matchId=Math.random();
        played.length=0;
        CQCompanion.update(match,0,[333,1,2]);
      });
      await page.waitForFunction(i=>{
        const clip=i?CQEncoreCues["intro21:"+i]:CQVoiceCues.intro21;
        const line=i?CQEncoreEast[21].intro[i-1]:CQCompanionLines.start[21];
        return document.querySelector("#companion").dataset.take===String(i)&&
          document.querySelector(".companion-quote").textContent===line[CQCompanionLines.locale.indexOf(document.documentElement.lang)]&&
          played.includes(clip.join());
      },i);
    }
    const visible=await page.evaluate(async()=>{
      CQCompanion.hide();
      const frames=await CQPortraitStage.faces(333);
      return new Set(Object.values(frames).map(c=>c.toDataURL())).size;
    });
    assert.equal(visible,5);
    assert.deepEqual(errors,[]);
    console.log("Both voice banks, 14 events, playback controls, three-take rotation, reactions and animated outfits OK");
  }finally{
    await browser.close();
    server?.closeAllConnections?.();server?.close();
  }
}
check().catch(e=>{console.error(e);process.exitCode=1});
