// With playwright-core installed, run once per browser (use "firefox" for Firefox).
const {chromium,firefox}=require("playwright-core");
const assert=require("node:assert/strict");
const {startServer}=require("../server/server.cjs");

async function check(){
  const engine=process.argv[2]||"chrome";
  const browser=await (engine==="firefox"?firefox.launch():chromium.launch({channel:"chrome"}));
  const server=startServer(0);
  try{
    await new Promise(resolve=>server.once("listening",resolve));
    const page=await browser.newPage({viewport:{width:1280,height:800}});
    const errors=[];
    page.setDefaultTimeout(8000);
    page.on("pageerror",error=>errors.push(error.message));
    // Observe the real samples downstream of the game mixer without replacing its output.
    await page.addInitScript(()=>{
      window.AudioContext=class extends window.AudioContext {
        createDynamicsCompressor(){
          const node=super.createDynamicsCompressor(),analyser=this.createAnalyser();
          analyser.fftSize=4096;
          node.connect(analyser);
          window.peak=()=>{
            const a=new Float32Array(analyser.fftSize);
            analyser.getFloatTimeDomainData(a);
            return Math.max(...a);
          };
          return node;
        }
      };
    });
    const audible=()=>page.waitForFunction(()=>window.peak?.()>.001);
    const silent=async()=>{
      await page.waitForTimeout(700);
      assert.ok(await page.evaluate(()=>peak()<.00001));
    };
    const scene=async title=>page.waitForFunction(title=>document.getElementById("track-name").textContent===title,title);
    await page.goto("http://127.0.0.1:"+server.address().port);
    assert.ok(await page.evaluate(()=>!window.peak));
    await page.click("#sound-button");
    await scene("晨光港灣");
    await audible();
    await page.click("#audio-mute");
    await silent();
    await page.reload();
    await page.click("#sound-button");
    assert.equal(await page.getAttribute("#audio-mute","aria-pressed"),"true");
    assert.ok(await page.isDisabled("#audio-preview"));
    await page.click("#audio-mute");
    await audible();
    await page.locator("#music-volume").press("Home");
    await silent();
    await page.click("#audio-preview");
    await audible();
    await page.locator("#music-volume").press("End");
    await page.locator("#effects-volume").press("Home");
    await audible();
    await page.keyboard.press("Escape");
    await page.click("#home-local");
    await page.locator('input[value="local"]').evaluate(el=>el.click());
    await page.selectOption("#local-shape","4");
    await page.click("#setup-form [type=submit]");
    await scene("風帆與足跡");
    await page.click("#board .stay-option");
    assert.deepEqual(await page.evaluate(()=>JSON.parse(localStorage.getItem("corner-quest-v1")).sounds),["pass"]);
    await page.click("#battle-audio");
    assert.equal(await page.inputValue("#music-volume"),"100");
    assert.equal(await page.inputValue("#effects-volume"),"0");
    for(const width of [1280,768,390]){
      await page.setViewportSize({width,height:800});
      assert.ok(await page.evaluate(()=>{
        const rect=id=>document.getElementById(id).getBoundingClientRect();
        const panel=rect("audio-panel");
        return panel.width>200 && panel.x>=0 && panel.right<=innerWidth && rect("turn-clock").right<=rect("battle-audio").left;
      }));
    }
    await page.evaluate(()=>CQSound.scene({sides:9,round:1}));
    await scene("折光星階");
    await audible();
    await page.evaluate(()=>CQSound.scene({round:5,stormPlan:[{round:1},{round:5}]}));
    await scene("霧線交鋒");
    await audible();
    await page.evaluate(()=>CQSound.scene({over:true}));
    await scene("對局結束");
    await silent();
    assert.deepEqual(errors,[]);
    console.log(engine,"audio OK");
  }finally{await browser.close();server.close();}
}
check().catch(error=>{console.error(error);process.exitCode=1;});
