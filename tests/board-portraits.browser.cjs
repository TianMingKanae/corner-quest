// Run with Node, playwright-core and Chrome installed.
const {chromium,firefox}=require("playwright-core");
const assert=require("node:assert/strict");
const {startServer}=require("../server/server.cjs");
const W=require("../docs/wardrobe.js");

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
    assert.equal(W.goals.length,394);
    const actual=await page.locator(tile).first().evaluate(async(node,count)=>{
      const sample=node.cloneNode(false);
      node.parentElement.append(sample);
      const files=new Map(),styles=[];
      try{
        for(let id=0;id<count;id++){
          sample.className="portrait "+window.CQWardrobe.faceClass(id);
          const style=getComputedStyle(sample);
          if(style.scale.startsWith("-1")!==window.CQWardrobe.reflected(id))throw Error("Board direction "+id);
          const url=style.backgroundImage.match(/url\("([^"]+)"\)/)?.[1];
          if(!url)throw Error("Missing board portrait "+id);
          if(!files.has(url)){
            const img=new Image();
            img.src=url;
            files.set(url,img.decode().then(()=>{
              if(new URL(url).pathname==="/crosswind-faces.webp"&&
                 (img.naturalWidth!==4*192||img.naturalHeight!==15*192))throw Error("Unexpected crosswind atlas dimensions");
              if(new URL(url).pathname==="/encore-faces.webp"&&
                 (img.naturalWidth!==11*192||img.naturalHeight!==6*192))throw Error("Unexpected encore atlas dimensions");
            }));
          }
          const item=[new URL(url).pathname,style.backgroundSize];
          if(id>=268){
            for(const axis of ["x","y"]){
              const offset=style.getPropertyValue("--portrait-"+axis).trim();
              if(!offset.endsWith("%"))throw Error("Missing portrait offset "+id+" "+axis);
              item.push(parseFloat(offset));
            }
            item.push(parseFloat(style.backgroundPositionX),parseFloat(style.backgroundPositionY));
          }
          styles.push(item);
        }
        await Promise.all(files.values());
        return styles;
      }finally{sample.remove();}
    },W.goals.length);
    assert.equal(actual.length,W.goals.length);
    const voyage=new Set(W.atGoal(0).filter(i=>W.artwork(i)!=="brinna-voyage.webp"));
    const costumeIds=W.goals.map((_,i)=>i).filter(i=>i<231&&!voyage.has(i));
    for(const [id,style] of actual.entries()){
      const col=(id-268)%11,row=Math.floor((id-268)/11);
      const crossX=+(((id-334)%4)*100/3).toFixed(3),crossY=+(Math.floor((id-334)/4)*100/14).toFixed(3);
      const expected=id>=334?["/crosswind-faces.webp","400% 1500%",crossX,crossY,crossX,crossY]:
        id>=268?["/encore-faces.webp","1100% 600%",col*10,row*20,col*10,row*20]:
        voyage.has(id)?["/voyage-faces.webp","700% 300%"]:
        id>=256?["/brinna-faces.webp","400% 300%"]:
        id>=231?["/moonlit-faces.webp","500% 500%"]:
        ["/costume-faces.webp","1000% "+Math.ceil(costumeIds.length/10)*100+"%"];
      assert.deepEqual(style,expected,"Board portrait "+id);
    }
    console.log("Verified",actual.length,"board portraits");
  }finally{
    await browser.close();
    server.close();
  }
}
check().catch(error=>{console.error(error);process.exitCode=1;});
