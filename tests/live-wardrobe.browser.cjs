// End-to-end coverage for all actors. Observe the real solver and native audio output.
const {chromium,firefox}=require("playwright-core");
const assert=require("node:assert/strict");
const {startServer}=require("../server/server.cjs");

async function check(){
  const engine=process.argv[2]||"chrome";
  const browser=await (engine==="firefox"?firefox.launch():chromium.launch({channel:"chrome"}));
  const server=startServer(0);
  try{
    await new Promise(r=>server.once("listening",r));
    const page=await browser.newPage({viewport:{width:1366,height:800},reducedMotion:"no-preference"});
    page.setDefaultTimeout(20000);
    const errors=[];
    page.on("pageerror",e=>errors.push(e.message));
    await page.addInitScript(()=>{
      const start=AudioBufferSourceNode.prototype.start;
      window.heard=[];
      AudioBufferSourceNode.prototype.start=function(...args){
        if(!this.loop&&args.length===3)heard.push(args.slice(1));
        return start.apply(this,args);
      };
    });
    await page.goto("http://127.0.0.1:"+server.address().port);
    await page.click("#sound-button");
    await page.selectOption("#audio-cue","hero-mio");
    await page.click("#audio-preview");
    await page.waitForFunction(()=>heard.some(([at])=>at===41*1.25));
    await page.keyboard.press("Escape");
    await page.evaluate(()=>{
      CQWardrobe.update("Fitting",[],48);
      const create=CQMotion.animation;
      window.stats=new Map();
      CQMotion.animation=()=>{
        const controller=create(),pose=controller.pose;
        controller.pose=function(...args){
          const v=pose(...args);
          if(!args[9]&&args[6]){
            const hero=args[1],s=stats.get(hero)||{amount:0,min:1,max:-1};
            s.amount=Math.max(s.amount,args[3]);
            s.min=Math.min(s.min,v.lift);s.max=Math.max(s.max,v.lift);stats.set(hero,s);
          }
          return v;
        };
        return controller;
      };
    });
    await page.click("#wardrobe-open");
    const people=await page.evaluate(()=>CQWardrobe.leads);
    assert.equal(people.length,26);
    for(const [i,lead] of people.entries()){
      await page.click('[data-style-filter="'+lead.style+'"]');
      await page.locator("#outfit-roster button").nth(i).click();
      await page.waitForFunction(i=>document.querySelector("#outfit-art.in-motion canvas")?.dataset.hero===String(i),i);
      await page.waitForFunction(file=>{
        const node=document.getElementById("outfit-motion");
        return node.dataset.live2d==="moc3"&&node.dataset.moc===file+"-voyage.moc3";
      },lead.file);
      const animated=await page.evaluate(()=>{
        const canvas=document.getElementById("outfit-motion");
        window.before=canvas.toDataURL();heard.length=0;
        return canvas.dataset.motion;
      });
      assert.ok(["motion3","canvas2d"].includes(animated));
      await page.click("#voice-preview");
      await page.waitForFunction(i=>{
        const stat=stats.get(i);
        return stat?.amount>.04&&stat.max-stat.min>.0001&&
          heard.some(([off,d])=>off===(41+i)*1.25&&d===1.245)&&
          heard.some(pair=>pair.join()===CQVoiceCues["intro"+i].join());
      },i).catch(async e=>{throw Error(lead.file+" "+JSON.stringify(await page.evaluate(i=>[stats.get(i),heard],i))+" "+e.message)});
      assert.ok(await page.evaluate(()=>before!==document.getElementById("outfit-motion").toDataURL()),lead.file);
    }
    await page.click('[data-style-filter="women"]');
    await page.locator("#outfit-roster button").nth(21).click();
    await page.click("#outfit-silk");
    await page.waitForSelector('#outfit-art.in-motion[data-artwork="brinna-silk.webp"]');
    const unique=await page.evaluate(async()=>new Set(Object.values(await CQPortraitStage.faces(266)).map(c=>c.toDataURL())).size);
    assert.equal(unique,5);
    await page.click("#outfit-pause");
    assert.ok(await page.isHidden("#outfit-motion"));
    await page.click("#outfit-pause");
    await page.waitForSelector("#outfit-art.in-motion");
    await page.emulateMedia({reducedMotion:"reduce"});
    await page.waitForSelector("#outfit-motion",{state:"hidden"});
    await page.emulateMedia({reducedMotion:"no-preference"});
    await page.waitForSelector("#outfit-art.in-motion");
    await page.click("#wardrobe-close");
    assert.deepEqual(errors,[]);
    console.log(engine,"26 animated actors with voice, signature, moving frames and lip signal. Brinna 266 moods, pause and reduced motion OK");
  }finally{await browser.close();server.close()}
}
check().catch(error=>{console.error(error);process.exitCode=1});
