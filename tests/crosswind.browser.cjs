// Exercise real manifests, meshes and portraits in all four rendering locations.
const {chromium,firefox}=require("playwright-core");
const {startServer}=require("../server/server.cjs");
const W=require("../docs/wardrobe.js"),assert=require("node:assert/strict");
(async()=>{
 const server=process.env.CQ_URL?null:startServer(0);
 const browser=await (process.argv[2]==="firefox"?firefox.launch():chromium.launch({channel:"chrome"}));
 try{
   const errors=[],page=await browser.newPage({viewport:{width:1366,height:820},reducedMotion:"no-preference"});
   page.on("pageerror",e=>errors.push(e.message));
   page.setDefaultTimeout(process.env.CQ_URL?60000:25000);
   const url=process.env.CQ_URL||"http://127.0.0.1:"+server.address().port+"/";
   const paths=async(selector,look)=>{
     const file=W.artwork(look).replace(".webp",".moc3");
     await page.waitForFunction(([s,f])=>{
       const canvas=document.querySelector(s);
       return canvas?.dataset.live2d==="moc3"&&canvas.dataset.moc===f&&canvas.width>0;
     },[selector,file]).catch(async err=>{
       console.error(selector,file,await page.locator(selector).first().evaluate(n=>({...n.dataset})).catch(()=>"missing"),errors);
       throw err;
     });
   };
   const shot=async name=>{
     if(process.env.CQ_SHOTS)await page.screenshot({path:process.env.CQ_SHOTS+"/"+name+".png"});
   };
   await page.goto(url,{waitUntil:"domcontentloaded"});
   await page.waitForFunction(()=>window.CQVoiceBook&&CQWardrobe.reader!==undefined);
   await page.evaluate(()=>{
     localStorage.setItem("cq-home-user-Crosswind",JSON.stringify({fixed:true,order:[22,23,24,25]}));
     CQWardrobe.update("Crosswind",[],48);
     window.dispatchEvent(new CustomEvent("cq-scene",{detail:22}));
   });
   await paths(".panorama .in-motion #scene-motion",334);
   await shot("cover");
   await page.click("#home-stories");
   await paths("#story-art.in-motion #scene-motion",334);
   await page.locator("#story-plate").evaluate(img=>img.decode());
   await shot("story");
   const modes=page.locator("#story-edition button");
   const chapters=page.locator("#story-tabs button");
   const prose=()=>page.innerText("#story-copy");
   await modes.nth(1).click();
   await page.click("#story-focus");
   assert.ok((await prose()).length>1500);
   await shot("read");
   await page.click("#story-next");
   assert.equal(await page.innerText("#story-name"),W.leads[23].name);
   assert.ok((await prose()).length>1500);
   await chapters.nth(3).click();
   assert.ok((await prose()).length>2000);
   await modes.nth(2).click();
   assert.ok((await prose()).length<200);
   await modes.nth(0).click();
   assert.ok((await prose()).length>2000);
   await page.click("#story-focus");
   await chapters.first().click();
   await modes.first().click();
   for(const i of [23,24,25]){
     await page.locator("#story-roster button").nth(i).click();
     await paths("#story-art.in-motion #scene-motion",334+i-22);
     assert.ok((await page.innerText("#story-copy")).length>35);
   }
   await page.click("#story-close");await page.click("#wardrobe-open");
   for(let hero=22;hero<26;hero++){
     const {file,style}=W.leads[hero];
     await page.click('[data-style-filter="'+style+'"]');
     await page.locator("#outfit-roster button").nth(hero).click();
     for(const tier of (process.env.CQ_QUICK?[0,10,7]:[0,1,2,3,4,5,6,8,9,10,12,13,14,7])){
       if(tier)await page.click("#outfit-"+(tier===2?"special":W.tiers[tier].file));
       await paths("#outfit-art.in-motion #outfit-motion",W.indexOfLook(hero,tier));
       if(tier===10)await shot(file);
     }
     await page.click("#veil-toggle");
     await paths("#outfit-art.in-motion #outfit-motion",W.veils[hero]);
   }
   await page.click("#wardrobe-close");
   for(let i=22;i<26;i++){
     const look=W.indexOfLook(i,10);
     await page.evaluate(l=>{
       const m=CornerQuest.createGame(12,8,"online",Math.random,3,4);
       m.turn=0;m.matchId=Math.random();
       CQCompanion.update(m,0,[l,1,2]);
     },look);
     await paths("#companion canvas",look);
   }
   assert.deepEqual(errors,[]);
   console.log("All four arrivals live on cover, reader, wardrobe and battle:",url);
 }finally{await browser.close();server?.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
