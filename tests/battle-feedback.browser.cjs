// Local room with a reproducible first pickup. Run with playwright-core and Chrome.
const {chromium,firefox}=require("playwright-core");
const assert=require("node:assert/strict");
const E=require("../docs/engine.js");
const {startServer}=require("../server/server.cjs");
const shuffle=E.randomizeMatch;
async function check(){
  const browser=await (process.argv[2]==="firefox"?firefox.launch():chromium.launch({channel:"chrome"}));
  const server=startServer(0);
  try{
    await new Promise(resolve=>server.once("listening",resolve));
    const root="http://127.0.0.1:"+server.address().port+"/";
    E.randomizeMatch=(game)=>{
      Object.assign(game.players[0],{x:0,y:0});
      Object.assign(game.players[1],{x:3,y:0});
      for(let i=0;i<4;i++)Object.assign(E.tileAt(game,i,0),{type:i===1?"bomb":"empty",revealed:i!==1});
      game.players[0].items.bomb=1;
      game.turn=0;game.turnOrder=[0,1];
    };
    const errors=[],pages=[];
    for(const width of [1440,390,1280]){
      const p=await browser.newPage({viewport:{width,height:840},reducedMotion:"reduce",hasTouch:width===390});
      p.setDefaultTimeout(9000);
      p.on("pageerror",e=>errors.push(e.message));
      pages.push(p);
    }
    const [host,guest,watch]=pages;
    await host.goto(root);await host.click("#home-online");await host.fill("#room-name","風鈴");
    await host.selectOption("#room-shape","4");await host.click("#room-create");
    await host.waitForSelector("#room-invite:visible");
    const invite=root+"?room="+await host.innerText("#room-code");
    await guest.goto(invite);await guest.fill("#room-name","小羽");await guest.click("#room-join");
    await host.waitForSelector("#room-start:enabled");await host.click("#room-start");
    await host.waitForSelector("#board .stay-option");
    await watch.goto(invite);await watch.click("#room-watch");
    await watch.waitForSelector("#board .is-current");
    assert.equal(await watch.locator(".stay-option").count(),0);
    assert.ok(await watch.isHidden("#companion"));
    assert.equal(await host.getAttribute("#companion","data-seat"),"0");
    await guest.waitForSelector("#board .is-current");
    assert.equal(await guest.getAttribute("#companion","data-seat"),"1");
    const portrait=p=>p.locator("#companion canvas").boundingBox();
    const faces=p=>p.locator("#board .player-tile .portrait").evaluateAll(nodes=>nodes.map(n=>[n.closest("[data-player]").dataset.player,n.className]).sort());
    const initial=await faces(host);
    assert.equal(initial.length,2);
    const before=new Map([[host,await portrait(host)],[guest,await portrait(guest)]]);
    await host.click('#board [data-x="1"][data-y="0"]');
    const notice=async(p,type)=>{
      const card=p.locator("#loot-notice ."+type);
      await card.waitFor({state:"visible"});
      assert.deepEqual(await faces(p),initial,"loot and damage preserve both outfits");
      assert.equal(await p.locator("#play-screen .reaction,#loot-notice .reaction").count(),0);
      const r=await card.boundingBox(),v=p.viewportSize();
      const a=await p.locator("#companion").boundingBox();
      assert.deepEqual(await portrait(p),before.get(p),"a notice must not resize or move the portrait");
      assert.ok(a && r.y+r.height<=a.y,"notice must clear the portrait and subtitles");
      assert.ok(r.y>0 && r.x>0 && Math.abs(v.width-r.x-r.width)<25);
      if(v.width>=960){
        const chat=await p.locator("#desk-chat").boundingBox();
        assert.ok(r.y+r.height<=chat.y,"notice must clear the chat");
      }
      // Even when a second event arrives in the same turn, the portrait
      // must retain its original frame both during and after the notice.
      await card.evaluate(el=>el.after(el.cloneNode(true)));
      assert.deepEqual(await portrait(p),before.get(p));
      await p.locator("#loot-notice").evaluate(el=>el.lastChild.remove());
    };
    await notice(host,"loot");
    for(const p of pages){
      await p.waitForSelector('#board [data-player="1"].is-current');
      await p.click('#board [data-player="0"]');
      await p.waitForSelector("#pawn-status:visible");
      assert.match(await p.innerText("#pawn-status .arsenal"),/炸彈\s*×2/);
      assert.ok(await p.locator("#pawn-status .arsenal .relic").evaluate(el=>getComputedStyle(el).backgroundImage.includes("relics.webp")));
      assert.match(await p.textContent("#item-guide"),/炸彈/);
      assert.ok(!(await p.locator("#supply-guide b").allTextContents()).includes("炸彈"));
    }
    await guest.tap("#board .stay-option");
    await host.waitForSelector("#board .stay-option");
    await host.hover("#pack-shortcut");
    assert.equal(await host.locator('.pack-card.arm[data-gear=bomb]').count(),1);
    await host.click('.pack-card.arm[data-gear=bomb]');
    await host.waitForSelector(".battle-rail #cancel-target:visible");
    await host.click("#cancel-target");
    assert.equal(await host.locator("#board .stay-option").count(),1);
    await host.hover("#pack-shortcut");
    await host.click(".pack-card[data-gear=bomb]");
    assert.equal(await host.locator(".stay-option").count(),0);
    await host.click('#board [data-player="1"]');
    await notice(guest,"hurt");
    assert.equal(await guest.getAttribute("#companion","data-condition"),"low");
    assert.equal(await host.getAttribute("#companion","data-condition"),"idle");
    assert.match(await guest.innerText("#loot-notice"),/−2/);
    for(const p of pages){
      await p.waitForSelector('#board [data-player="1"].is-current');
      await p.click('#board [data-player="0"]');
      assert.match(await p.innerText("#pawn-status .arsenal"),/炸彈\s*×1/);
      const feed=await p.innerText("#desk-events");
      assert.ok(feed.includes("小羽") && feed.includes("風鈴"));
      assert.equal(await p.locator(".feed-group").count(),1);
    }
    await guest.waitForSelector("#loot-notice:empty",{state:"attached"});
    for(const p of [host,guest])assert.deepEqual(await portrait(p),before.get(p));
    assert.deepEqual(errors,[]);
    console.log("Public counts, stay, combined feed and bottom-right notices OK");
  }finally{E.randomizeMatch=shuffle;await browser.close();server.close();}
}
check().catch(error=>{console.error(error);process.exitCode=1});
