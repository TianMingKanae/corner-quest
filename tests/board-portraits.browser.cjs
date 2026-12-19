// Run with Node, playwright-core and Chrome installed.
const {chromium,firefox}=require("playwright-core");
const assert=require("node:assert/strict");
const {startServer}=require("../server/server.cjs");

async function check(){
  const browser=await (process.argv[2]==="firefox"?firefox.launch():chromium.launch({channel:"chrome"}));
  const server=startServer(0);
  try{
    await new Promise(resolve=>server.once("listening",resolve));
    const page=await browser.newPage();
    await page.goto("http://127.0.0.1:"+server.address().port);
    await page.click("#home-local");
    await page.click("#setup-form [type=submit]");
    const tile="#board .player-tile .portrait";
    await page.waitForSelector(tile);
    assert.equal(await page.locator(tile).count(),4);
    const dimensions=await page.locator(tile).first().evaluate(node=>{
      const parent=node.parentElement,css=parent.style.cssText;
      try{
        return [[44,55],[57,40]].map(([w,h])=>{
          parent.style.cssText+=";width:"+w+"px!important;height:"+h+"px!important";
          return [node.offsetWidth,node.offsetHeight];
        });
      }finally{parent.style.cssText=css}
    });
    for(const [w,h] of dimensions)assert.ok(w>0&&w===h,"icons must stay square");
    // Check computed styles inside the board, where grid variables are inherited.
    const actual=await page.locator(tile).first().evaluate(async node=>{
      const sample=node.cloneNode(false);
      node.parentElement.append(sample);
      const files=new Map(),styles=[];
      try{
        for(let id=0;id<268;id++){
          sample.className="portrait "+window.CQWardrobe.faceClass(id);
          const style=getComputedStyle(sample);
          const url=style.backgroundImage.match(/url\("([^"]+)"\)/)?.[1];
          if(!url)throw Error("Missing board portrait "+id);
          if(!files.has(url)){
            const img=new Image();
            img.src=url;
            files.set(url,img.decode());
          }
          styles.push([new URL(url).pathname,style.backgroundSize]);
        }
        await Promise.all(files.values());
        return styles;
      }finally{sample.remove();}
    });
    const W=require("../docs/wardrobe.js");
    const voyage=new Set(W.atGoal(0).filter(i=>W.artwork(i)!=="brinna-voyage.webp"));
    for(const [id,style] of actual.entries()){
      const expected=voyage.has(id)?["/voyage-faces.webp","700% 300%"]:id>=256?["/brinna-faces.webp","400% 300%"]:id>=231?["/moonlit-faces.webp","500% 500%"]:id>=158?["/atelier-idle.webp","1000% 800%"]:id>=146?["/lantern-idle.webp","400% 300%"]:id===108||id>=144?["/harbor-idle.webp","300% 100%"]:id<56?["/crew.webp","800% 700%"]:
        id<84?["/encore.webp","400% 700%"]:
        id<96?["/dancers.webp","400% 300%"]:
        id<108?["/veiled.webp","400% 300%"]:["/cast4.webp","400% 900%"];
      assert.deepEqual(style,expected,"Board portrait "+id);
    }
    console.log("Verified 268 board portraits");
  }finally{
    await browser.close();
    server.close();
  }
}
check().catch(error=>{console.error(error);process.exitCode=1;});
