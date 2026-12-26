// Corner Quest • MOC3 pose evaluation and binding to the painted detail layers.
// Each canvas owns its parameter state. Only immutable compiled models are shared.
(function(root){
  "use strict";
  const pool=new Map();
  const asset=file=>file+"?v=cw1";
  async function load(file){
    const stem=file.slice(0,-5);
    const entry=await fetch(asset(stem+".model3.json"));
    if(!entry.ok)throw Error("Missing portrait manifest");
    const {Version,FileReferences:ref}=await entry.json();
    if(Version!==3||ref?.Moc!==stem+".moc3"||ref.Textures?.[0]!==file)throw Error("Mismatched portrait");
    const res=await fetch(asset(ref.Moc));
    if(!res.ok)throw Error("Missing portrait model");
    return root.CQMocRuntime.loadMoc(new Uint8Array(await res.arrayBuffer()));
  }
  function acquire(file){
    const old=pool.get(file);
    if(old)pool.delete(file);
    const promise=old||load(file).catch(e=>{if(pool.get(file)===promise)pool.delete(file);throw e});
    pool.set(file,promise);
    if(pool.size>5)pool.delete(pool.keys().next().value);
    return promise;
  }
  async function attach(profile,file,canvas,current,ready){
    canvas.dataset.live2d="loading";
    delete canvas.dataset.moc;
    let model;
    try{
      model=requireModel(await acquire(file));
      if(!current())return;
      profile.live=actor(model);
    }catch{
      if(current())canvas.dataset.live2d="fallback";
      return;
    }
    canvas.dataset.live2d="moc3";
    canvas.dataset.moc=file.replace(/\.webp$/,".moc3");
    ready();
  }
  function requireModel(model){
    if(model.meshes.ids.length!==7||model.parameters.ids.length!==12)throw Error("Unsupported cast rig");
    return model;
  }
  function actor(model){
    const instance=new root.CQMocRuntime.ModelInstance(model);
    const {canvas,parameters}=model;
    const {pixelsPerUnit:ppu,originX,originY}=canvas;
    // Store the neutral grids even across a viewport resize or a renderer switch.
    const rest=instance.drawableVertices.map(vertices=>vertices.slice());
    const grids=rest.map((a,k)=>{
      let stride=2;
      while(stride<a.length&&Math.abs(a[stride+1]-a[1])<1e-6)stride+=2;
      if(stride<4||a.length%stride||stride===a.length)throw Error("Invalid art grid");
      return {a,k,stride,delta:new Float32Array(a.length)};
    });
    function drive(v){
      const {min,max,defaults,ids}=parameters;
      const hair=v.hair||[];
      for(let i=0;i<ids.length;i++){
        const id=ids[i];
        let x=v[id]??defaults[i];
        if(id==="ParamHairFrontL"||id==="ParamHairFrontR"){
          const strand=hair[id.endsWith("L")?0:1];
          x=(v.ParamHairFront||0)*.5+(strand?.wind||0)*1.3+(strand?.tip[0]||0)*1.65;
        }else if(id==="ParamHairBack")x=(v.bangX||0)*3+(v.ParamHairFront||0)*.3;
        // The painted lash and jaw also close locally in the detail pass.
        else if(id==="ParamEyeLOpen"||id==="ParamEyeROpen")x=1+(x-1)*.34;
        else if(id==="ParamMouthOpenY")x*=.43;
        instance.parameterValues[i]=Math.min(max[i],Math.max(min[i],x));
      }
      instance.evaluate();
      for(const {a,k,delta} of grids){
        const out=instance.drawableVertices[k];
        for(let i=0;i<a.length;i++)delta[i]=out[i]-a[i];
      }
    }
    function bind(layers,profile,d){
      const [cx,cy,unit]=profile.source;
      const gain=d*ppu/unit;
      // Cache all triangle memberships. The fine cloth, eye and hair patches
      // sample the same articulated surface at their overlapping edges.
      const groups=grids.map(()=>[]);
      for(const layer of layers){
        const maps=grids.map(()=>[]);
        for(let i=0;i<layer.points.length;i++){
          const q=layer.points[i];
          const x=(cx+unit*q.x-originX)/ppu,y=(originY-cy-unit*q.y)/ppu;
          for(const {a,k,stride:s} of grids){
            if(x<a[0]-1e-6||y>a[1]+1e-6||x>a[a.length-2]+1e-6||y<a[a.length-1]-1e-6)continue;
            let j=0;
            while(j+2*s<a.length&&y<a[j+s+1])j+=s;
            const end=j+s-4;
            while(j<end&&x>a[j+2])j+=2;
            const u=(x-a[j])/(a[j+2]-a[j]),v=(y-a[j+1])/(a[j+s+1]-a[j+1]);
            maps[k].push(3*i,j,j+(v>u?s:2),j+s+2,1-Math.max(u,v),Math.abs(u-v),Math.min(u,v));
            break;
          }
        }
        maps.forEach((map,k)=>{if(map.length)groups[k].push({map:Float32Array.from(map),xyz:layer.xyz})});
      }
      return v=>{
        drive(v);
        for(const {k,delta:p} of grids)for(const {map:m,xyz} of groups[k]){
          for(let j=0;j<m.length;j+=7){
            const i=m[j],a=m[j+1],b=m[j+2],c=m[j+3],r=m[j+4],s=m[j+5],t=m[j+6];
            xyz[i]+=gain*(r*p[a]+s*p[b]+t*p[c]);
            xyz[i+1]-=gain*(r*p[a+1]+s*p[b+1]+t*p[c+1]);
          }
        }
      };
    }
    return {bind};
  }
  // The cover and reader share one canvas. Hidden slides, the board avatars
  // and expression thumbnails never start their own render loops.
  if(root.document)root.addEventListener("DOMContentLoaded",()=>{
    const cover=document.querySelector(".panorama"),reader=document.getElementById("story-art");
    const home=document.getElementById("landing"),book=document.getElementById("chronicle");
    if(!cover||!reader||!home||!book||!root.CQPortraitStage)return;
    const still=matchMedia("(prefers-reduced-motion: reduce)");
    const canvas=document.createElement("canvas");
    canvas.id="scene-motion";
    canvas.setAttribute("aria-hidden","true");
    let actor,look=-1;
    function sync(){
      const top=document.querySelector("dialog[open]");
      const panel=still.matches||document.hidden?null:book.open?(book.classList.contains("reading")?null:reader):
        !top&&!home.hidden?cover.querySelector("i.current"):null;
      const id=Number(panel?.dataset.look);
      if(panel===canvas.parentElement&&id===look)return;
      if(look!==-1){
        actor.hide();
        canvas.remove();
        look=-1;
      }
      if(!panel||!Number.isInteger(id))return;
      panel.append(canvas);
      actor??=root.CQPortraitStage(canvas);
      look=id;
      actor.set(root.CQWardrobe.idOf(id),id);
    }
    const observer=new MutationObserver(sync);
    observer.observe(home,{attributes:true,attributeFilter:["hidden"]});
    observer.observe(cover,{subtree:true,attributes:true,attributeFilter:["class","data-look"]});
    observer.observe(book,{attributes:true,attributeFilter:["open","class"]});
    observer.observe(reader,{attributes:true,attributeFilter:["data-look"]});
    for(const dialog of document.querySelectorAll("dialog"))if(dialog!==book)observer.observe(dialog,{attributes:true,attributeFilter:["open"]});
    document.addEventListener("visibilitychange",sync);
    still.addEventListener("change",sync);
    sync();
  },{once:true});
  root.CQLiveActor={attach,actor};
})(window);
