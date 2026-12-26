// Run with playwright-core on Chrome or add the argument "firefox".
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
      page.setDefaultTimeout(18000);
      await page.goto("http://127.0.0.1:"+server.address().port);
      await page.click("#wardrobe-open");
      await page.click("#outfit-zoom");
      const full=page.locator("#outfit-view img");
      await full.evaluate(img=>img.decode());
      assert.ok(await full.evaluate(img=>{
        const dialog=img.closest("dialog");
        const preview=document.querySelector("#outfit-art");
        return dialog.scrollWidth<=dialog.clientWidth+1 && dialog.scrollHeight<=dialog.clientHeight+1 &&
          getComputedStyle(img).scale.startsWith("-1")===preview.classList.contains("reflected");
      }),"Full portrait fits and faces the same way as its preview");
      await page.keyboard.press("Escape");
      assert.equal(await page.locator("[data-style-filter]").count(),2);
      await page.click('[data-style-filter="men"]');
      assert.equal(await page.locator("#outfit-roster button:visible").count(),5);
      await page.click('[data-style-filter="women"]');
      assert.equal(await page.locator("#outfit-roster button:visible").count(),21);
      const roster=page.locator("#outfit-roster button");
      for(const i of [18,19,20,21]){
        await roster.nth(i).click();
        assert.ok(await page.isVisible("#outfit-festival"));
        assert.ok(await page.isDisabled("#outfit-festival"));
        await page.click("#outfit-story");
        assert.ok(await page.isVisible("#story-art.lantern"));
        assert.ok((await page.innerText("#story-copy")).length>75);
        assert.equal(await page.innerText("#story-total"),"26 / 79");
        await page.click("#story-close");
      }
      await roster.nth(12).click();
      const quotes=new Set();
      for(const button of await page.locator("#expression-row button").all()){
        await button.click();
        quotes.add(await page.innerText("#outfit-quote"));
      }
      assert.equal(quotes.size,5);
      await page.waitForSelector("#expression-preview canvas");
      assert.equal(await page.locator("#expression-row canvas").count(),5);
      assert.equal(await page.locator("#expression-preview canvas").evaluate(c=>c.width),384);
      await page.locator("#expression-row button").first().click();
      assert.ok(await page.isHidden("#expression-preview"));
      await roster.nth(17).click();
      await page.click("#outfit-story");
      assert.equal(await page.innerText("#story-name"),"瑪蓮");
      assert.ok((await page.innerText("#story-copy")).length>2000);
      const panel=page.locator("#story-content");
      // Let the reader restore its previous bookmark on the first frame
      // before simulating a new scroll, including on Firefox.
      await page.evaluate(()=>new Promise(requestAnimationFrame));
      await panel.evaluate(el=>el.scrollTop=360);
      await page.waitForTimeout(250);
      await page.click("#story-close");
      await page.click("#outfit-story");
      await page.waitForFunction(()=>document.getElementById("story-content").scrollTop===360);

      await page.locator("#story-plate").evaluate(el=>el.decode());
      await page.click("#story-focus");
      assert.ok(await page.isHidden("#story-art"));
      assert.ok(await panel.evaluate(el=>el.scrollTop>0));
      assert.ok(await page.locator("#chronicle").evaluate(el=>el.scrollWidth<=el.clientWidth+1));
      await page.click("#story-focus");
      await page.locator("#story-roster button").nth(22).click();
      await page.click("#story-resume");
      assert.equal(await page.innerText("#story-name"),"瑪蓮");
      await page.waitForFunction(()=>document.getElementById("story-content").scrollTop>0);
      await page.locator("#story-edition button").nth(1).click();
      assert.ok((await page.innerText("#story-copy")).length>250);
      await page.click("#story-next");
      assert.equal(await page.innerText("#story-name"),"菲");
      assert.ok(await page.isHidden("#story-edition"));
      assert.ok((await page.innerText("#story-copy")).includes("解鎖"));
      await page.click("#story-close");
      await page.click("#outfit-apply");
      await page.click("#home-local");
      await page.click("#setup-form [type=submit]");
      await page.waitForSelector("#board .portrait-145");
      assert.deepEqual(errors,[]);
      await page.close();
      console.log("Reader, reactions and new hero OK",viewport.width);
    }
  }finally{await browser.close();server.close();}
}
check().catch(error=>{console.error(error);process.exitCode=1;});
