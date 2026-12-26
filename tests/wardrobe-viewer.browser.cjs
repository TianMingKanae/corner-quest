// node tests/wardrobe-viewer.browser.cjs [firefox]
const {chromium,firefox}=require("playwright-core");
const assert=require("node:assert/strict");
const {startServer}=require("../server/server.cjs");

async function check(){
  const chrome=process.argv[2]!=="firefox";
  const browser=await (chrome?chromium.launch({channel:"chrome"}):firefox.launch());
  const server=startServer(0);
  try{
    await new Promise(resolve=>server.once("listening",resolve));
    const page=await browser.newPage({viewport:{width:1366,height:768},hasTouch:true,reducedMotion:"reduce"});
    const errors=[];
    page.on("pageerror",e=>errors.push(e.message));
    page.setDefaultTimeout(18000);
    await page.goto("http://127.0.0.1:"+server.address().port,{waitUntil:"domcontentloaded"});
    await page.click("#wardrobe-open");
    await page.locator("#outfit-roster button").first().click();
    await page.click("#outfit-zoom");
    const frame=page.locator(".viewer-frame"),img=frame.locator("img");
    const zoom=async()=>Number.parseInt(await page.innerText("#viewer-fit"),10);
    const checkSource=async file=>{
      await page.waitForFunction(f=>document.querySelector("#outfit-view img").src.includes(f),file);
      await img.evaluate(e=>e.decode());
    };
    await checkSource("mio-voyage");
    assert.ok(await img.evaluate(e=>getComputedStyle(e).scale.startsWith("-1")));
    await page.keyboard.press("ArrowRight");
    await checkSource("luna-voyage"); // never show a locked look
    await page.click("#viewer-prev");
    await checkSource("mio-voyage");
    const rect=await img.boundingBox(),x=rect.x+rect.width/2,y=rect.y+rect.height/3;
    await page.mouse.move(x,y);
    await page.mouse.wheel(0,-410);
    await page.waitForFunction(()=>document.querySelector(".viewer-frame").classList.contains("zoomed"));
    const before=await img.boundingBox();
    assert.ok(Math.abs(before.y+before.height/3-y)<2,"wheel holds the detail under the cursor");
    await page.mouse.down();
    await page.mouse.move(x+48,y-30,{steps:4});
    await page.mouse.up();
    assert.ok(Math.abs((await img.boundingBox()).x-before.x-48)<2,"mirrored artwork follows drag");
    await page.keyboard.press("0");
    assert.equal(await zoom(),100);
    await page.keyboard.press("=");
    assert.equal(await zoom(),125);
    await page.click("#viewer-fit");
    await page.setViewportSize({width:390,height:844});
    await page.waitForFunction(()=>innerWidth===390);
    if(chrome){
      // Real multitouch input exercises capture and one-finger continuation.
      const input=await page.context().newCDPSession(page);
      const touch=(type,...touchPoints)=>input.send("Input.dispatchTouchEvent",{type,touchPoints});
      await touch("touchStart",{x:165,y:390,id:1},{x:225,y:390,id:2});
      await touch("touchMove",{x:135,y:390,id:1},{x:255,y:390,id:2});
      await touch("touchEnd");
      await page.waitForFunction(()=>document.querySelector(".viewer-frame").classList.contains("zoomed"));
      assert.ok(Math.abs(await zoom()-200)<3);
      await page.click("#viewer-fit");
      await touch("touchStart",{x:285,y:385,id:1});
      await touch("touchMove",{x:126,y:386,id:1});
      await touch("touchEnd");
      await checkSource("luna-voyage");
      await page.click("#viewer-prev");
    }
    await page.keyboard.press("Escape");
    await page.waitForSelector("#outfit-view",{state:"hidden"});
    await page.evaluate(()=>CQWardrobe.update("Viewer",[],48));
    await page.locator("#outfit-roster button").first().click();
    await page.click("#outfit-zoom");
    await page.click("#viewer-next");
    await checkSource("mio-breeze");
    await page.click("#viewer-close");
    await page.waitForSelector("#outfit-breeze[aria-pressed=true]");
    assert.equal(await page.evaluate(()=>CQWardrobe.equipped),null);
    await page.click("#outfit-normal");
    await page.click("#expression-row button:nth-child(3)");
    await page.waitForSelector("#expression-preview canvas");
    for(const viewport of [{width:390,height:844},{width:844,height:390},{width:1440,height:810}]){
      await page.setViewportSize(viewport);
      await page.locator("#outfit-story").scrollIntoViewIfNeeded();
      const inside=await page.locator("#expression-preview").evaluate(e=>{
        const face=e.getBoundingClientRect(),stage=e.closest(".outfit-stage").getBoundingClientRect();
        return face.left>stage.left&&face.right<stage.right&&face.top>0&&face.bottom<innerHeight;
      });
      assert.ok(inside,"mirrored expression stays visible at "+viewport.width);
    }
    assert.deepEqual(errors,[]);
    console.log("Wardrobe zoom, pan, navigation, unlocks and mirrored expressions OK",browser.browserType().name());
  }finally{await browser.close();server.closeAllConnections();server.close();}
}
check().catch(e=>{console.error(e);process.exitCode=1;});
