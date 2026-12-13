// Run with playwright-core and Chrome. Pass "firefox" to use Playwright Firefox.
const {chromium,firefox}=require("playwright-core");
const assert=require("node:assert/strict");
const {startServer}=require("../server/server.cjs");

async function check(){
  const browser=await (process.argv[2]==="firefox"?firefox.launch():chromium.launch({channel:"chrome"}));
  const server=startServer(0);
  try{
    await new Promise(resolve=>server.once("listening",resolve));
    for(const viewport of [{width:1440,height:810},{width:390,height:844}]){
      const page=await browser.newPage({viewport,reducedMotion:"reduce"});
      const errors=[];
      page.on("pageerror",error=>errors.push(error.message));
      const read=()=>page.evaluate(()=>JSON.parse(localStorage.getItem("corner-quest-v1")));
      await page.goto("http://127.0.0.1:"+server.address().port);
      await page.click("#home-local");
      await page.locator('input[value="local"]').evaluate(el=>el.click());
      await page.selectOption("#local-count","8");
      await page.selectOption("#local-shape","8");
      await page.check("#local-teams");
      await page.click("#setup-form [type=submit]");
      const before=await read();
      assert.equal(await page.locator(".team-flag").count(),8);
      assert.ok(await page.locator(".team-flag").evaluateAll(flags=>flags.every(flag=>
        {const a=flag.previousElementSibling.getBoundingClientRect(),b=flag.getBoundingClientRect(),t=flag.parentElement.getBoundingClientRect();
          return a.height>=.75*Math.min(t.height,t.width) && b.right>=t.right-5 && b.bottom>=t.bottom-5;})));
      const names=await page.locator("#initiative button").allTextContents();
      assert.equal(names.length,8);
      assert.ok(names.every((name,i)=>name.includes(before.players[before.turnOrder[i]].name)));
      const timer=await page.locator("#turn-clock").boundingBox();
      assert.ok(Math.abs(timer.x+timer.width/2-viewport.width/2)<1);
      assert.equal(await page.isVisible("#battle-guide"),viewport.width<960);
      if(viewport.width<960){
        await page.click("#battle-guide");
      await page.waitForSelector("#help-dialog:visible");
      assert.ok(await page.locator("#guide-start").evaluate(el=>el.getBoundingClientRect().top<innerHeight));
      await page.keyboard.press("Escape");
      }else assert.ok(await page.isVisible("#field-icons"));
      await page.click("#board .player-tile:not(.is-current)");
      assert.equal((await read()).steps,0);
      await page.click("#initiative [aria-current]");
      assert.equal((await read()).steps,0);
      await page.click("#board .stay-option");
      const after=await read();
      assert.equal(after.steps,1);
      assert.deepEqual(after.players,before.players);
      const frame=page.locator(".board-surround");
      for(let i=0;i<6;i++)await page.click("#zoom-in");
      assert.equal(await page.innerText("#zoom-reset"),"250%");
      const offset=()=>frame.evaluate(el=>[el.scrollLeft,el.scrollTop]);
      const start=await offset(),rect=await frame.boundingBox();
      const x=rect.x+rect.width/2,y=rect.y+rect.height/2;
      await page.mouse.move(x,y);
      await page.mouse.down();
      await page.mouse.move(x+65,y+50,{steps:6});
      await page.mouse.up();
      assert.notDeepEqual(await offset(),start);
      assert.equal((await read()).steps,1);
      await page.click("#zoom-reset");
      assert.deepEqual(await offset(),[0,0]);
      await page.locator("#board .player-tile").first().hover();
      await page.waitForSelector("#pawn-status:visible");
      assert.deepEqual(errors,[]);
      console.log("Board controls OK",viewport.width);
      await page.close();
    }
  }finally{
    await browser.close();
    server.close();
  }
}
check().catch(e=>{console.error(e);process.exitCode=1;});
