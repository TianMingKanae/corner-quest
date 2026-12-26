// Parametric, artwork-specific MOC3 authoring for Corner Quest.
// Run scripts/build-moc-runtime.cjs first. Coordinates are measured on source textures.
const fs=require("node:fs"),vm=require("node:vm"),path=require("node:path"),assert=require("node:assert/strict");
const {writeMoc,readMoc,validateMoc,ModelInstance,loadMoc}=require("../out/moc-tools.cjs");
const wardrobe=require("../docs/wardrobe.js");
const window={};
vm.runInNewContext(fs.readFileSync("docs/portrait-stage.js","utf8").replace("root.CQPortraitStage=create;","root.marks=landmarks;"),{window});
const I=Int32Array,F=Float32Array,U=Uint16Array,B=Uint8Array;
const range=n=>[...Array(n).keys()], ints=(n,v)=>new I(n).fill(v);
const clamp=(v,l=0,h=1)=>Math.max(l,Math.min(h,v));
function smooth(t){t=clamp(t);return t*t*(3-2*t)}
function puppet(mark,W,H){
  const [a,b,c,d,m,n,lip,opening]=mark,ex=(a+c)/2,ey=(b+d)/2,D=Math.hypot(c-a,d-b);
  const sx=(c-a)/D,sy=(d-b)/D;
  const cloth=mark.fit[0],ends=mark.hair;
  const params=[],positions=[],uv=[],indices=[],meshes=[],faces=[],warp=[],lattice=[];
  const bind=(id,keys,rest=0)=>params.push({id,keys,rest})-1;
  const body=bind("ParamBreath",[0,.5,1],.5),turn=bind("ParamBodyAngleX",[-10,0,10]),
    nod=bind("ParamAngleY",[-30,0,30]),tilt=bind("ParamAngleZ",[-30,0,30]),yaw=bind("ParamAngleX",[-30,0,30]);
  const cols=12,rows=18,originX=W/2,originY=H/2,ppu=W;
  // Chain the shoulder, neck and head cages in child to parent space.
  for(const [i,band] of [body,turn,nod,tilt,yaw].entries()){
    warp.push({band,first:lattice.length});
    for(const val of params[band].keys){
      lattice.push(positions.length);
      for(let j=0;j<=rows;j++)for(let k=0;k<=cols;k++){
        const x=W*k/cols,y=H*j/rows,X=(x-ex)/D,Y=(y-ey)/D;
        const head=1-smooth((Y-.9)/1.42),free=1-smooth((y/H-.52)/.44);
        let dx=0,dy=0;
        if(band===body){
          dx=(val-.5)*.04*(X-cloth)*Math.exp(-((Y-3)**2)*.24);
          dy=-(val-.5)*(.15+.115*Math.exp(-((Y-2.65)**2)*.44))*free;
        }else if(band===turn){
          dx=val*.034*free;
          dy=(X-cloth)*.004*val*free;
        }else if(band===nod){
          dy=-val*.008*head;
        }else if(band===tilt){
          const r=-val*.006;
          dx=(X*(Math.cos(r)-1)-(Y-1.3)*Math.sin(r))*head;
          dy=((Y-1.3)*(Math.cos(r)-1)+X*Math.sin(r))*head;
        }else{
          dx=val*(.007+.006*Math.exp(-X*X*.52))*head;
        }
        if(!i)positions.push((x+dx*D-originX)/ppu,(y+dy*D-originY)/ppu);
        else positions.push((x+dx*D)/W,(y+dy*D)/H);
      }
    }
  }
  // Matching samples on the edges keep distinct art meshes joined. All samples are in
  // the texture's UV frame, including tilted faces and asymmetric three-quarter poses.
  const xl=clamp(ex-D*1.055,1,ex-1),xr=clamp(ex+D*1.055,ex+1,W-1);
  const brow=Math.max(1,ey-D*.71),middle=ey+D*.356,jaw=Math.min(H-1,Math.max(n+D*.44,ey+D*1.24));
  const yBreak=[0,brow,middle,jaw,H],sub=[5,11,10,10];
  const ys=[0];for(let i=0;i<4;i++)for(let j=1;j<=sub[i];j++)ys.push(yBreak[i]+(yBreak[i+1]-yBreak[i])*j/sub[i]);
  function section(id,param,x0,x1,j0,j1,nx,change){
    const firstUv=uv.length,firstTriangleIndex=indices.length,firstKeyform=faces.length,ny=j1-j0;
    const samples=[];
    for(let j=0;j<=ny;j++)for(let k=0;k<=nx;k++){
      const x=x0+(x1-x0)*k/nx,y=ys[j+j0],edge=Math.sin(Math.PI*k/nx)*Math.sin(Math.PI*j/ny);
      samples.push([x,y,(x-ex)/D,(y-ey)/D,edge]);
      uv.push(x/W,y/H);
      if(j&&k){const z=j*(nx+1)+k,t=z-nx-2;indices.push(t,z-1,z,t,z,t+1)}
    }
    for(const value of params[param].keys){
      faces.push({first:positions.length,order:500+meshes.length});
      for(const [x,y,X,Y,e] of samples){
        const [dx,dy]=change(value,X,Y,e);
        positions.push((x+dx*D)/W,(y+dy*D)/H);
      }
    }
    meshes.push({id,band:param,firstKeyform,firstUv,firstTriangleIndex,vertexCount:samples.length,triangleIndexCount:indices.length-firstTriangleIndex});
  }
  const s=[-1,1];
  for(const side of s){
    const key=side<0?"L":"R",end=ends[side<0?0:1];
    section("Locks"+key,bind("ParamHairFront"+key,[-1,0,1]),side<0?0:xr,side<0?xl:W,0,36,6,(v,x,y,e)=>{
      const swing=smooth((y+1)/(end+1))*(1-smooth((y-end)/1.5));
      return [v*e*swing*.32,side*v*e*swing*.045];
    });
  }
  section("Crown",bind("ParamHairBack",[-1,0,1]),xl,xr,0,5,18,(v,x,y,e)=>[v*e*.073,0]);
  for(const side of s){
    const key=side<0?"L":"R";
    section("Eye"+key,bind("ParamEye"+key+"Open",[0,1,1.2],1),side<0?xl:ex,side<0?ex:xr,5,16,9,(v,x,y,e)=>{
      const h=y*sx-x*sy;
      const dy=(v-1)*h*e*Math.exp(-h*h*4.45);
      return [-sy*dy,sx*dy];
    });
  }
  section(lip?"Mouth":"Veil",bind("ParamMouthOpenY",[0,1]),xl,xr,16,26,18,(v,x,y,e)=>{
    const dx=x-(m-ex)/D,dy=y-(n-ey)/D,local=dy*sx-dx*sy;
    const lift=lip?v*e*Math.exp(-6*dx*dx)*(Math.tanh(local*9)*.073+.032):v*e*.014;
    return [-sy*lift,sx*lift];
  });
  section("Mantle",bind("ParamBodyAngleZ",[-10,0,10]),xl,xr,26,36,18,(v,x,y,e)=>[v*.012*e,0]);
  const p=params.length,f=faces.length,q=meshes.length,w=warp.length,u=lattice.length;
  const keys=[],start=params.map(t=>keys.push(...t.keys)-t.keys.length);
  const aI=(xs,fn)=>I.from(xs,fn),aF=(xs,fn)=>F.from(xs,fn);
  return {canvas:{pixelsPerUnit:ppu,originX,originY,width:W,height:H,flags:0},
    parts:{ids:["PartRoot"],band:new I([p]),firstKeyform:new I([0]),keyformCount:new I([1]),initiallyVisible:new I([1]),enabled:new I([1]),parent:new I([-1])},
    partKeyforms:{drawOrder:new F([500])},
    deformers:{ids:warp.map(t=>"Warp"+params[t.band].id.slice(5)),band:aI(warp,t=>t.band),visible:ints(w,1),enabled:ints(w,1),part:ints(w,0),parent:aI(range(w),i=>i-1),kind:ints(w,0),kindIndex:new I(range(w))},
    warpDeformers:{band:aI(warp,t=>t.band),firstKeyform:aI(warp,t=>t.first),keyformCount:ints(w,3),pointCount:ints(w,(cols+1)*(rows+1)),rows:ints(w,rows),columns:ints(w,cols)},
    warpKeyforms:{opacity:new F(u).fill(1),firstPosition:new I(lattice)},
    rotationDeformers:{band:new I(),firstKeyform:new I(),keyformCount:new I(),baseAngle:new F()},
    rotationKeyforms:{opacity:new F(),angle:new F(),originX:new F(),originY:new F(),scale:new F(),mirrorX:new I(),mirrorY:new I()},
    artMeshes:{ids:meshes.map(t=>"ArtMesh"+t.id),band:aI(meshes,t=>t.band),firstKeyform:aI(meshes,t=>t.firstKeyform),keyformCount:aI(meshes,t=>params[t.band].keys.length),visible:ints(q,1),enabled:ints(q,1),part:ints(q,0),deformer:ints(q,w-1),texture:ints(q,0),flags:new B(q).fill(4),vertexCount:aI(meshes,t=>t.vertexCount),firstUv:aI(meshes,t=>t.firstUv),firstTriangleIndex:aI(meshes,t=>t.firstTriangleIndex),triangleIndexCount:aI(meshes,t=>t.triangleIndexCount),firstMask:ints(q,0),maskCount:ints(q,0)},
    artMeshKeyforms:{opacity:new F(f).fill(1),drawOrder:aF(faces,t=>t.order),firstPosition:aI(faces,t=>t.first)},
    parameters:{ids:params.map(t=>t.id),max:aF(params,t=>t.keys.at(-1)),min:aF(params,t=>t.keys[0]),defaultValue:aF(params,t=>t.rest),repeat:ints(p,0),decimals:ints(p,2),firstBinding:new I(range(p)),bindingCount:ints(p,1)},
    keyformPositions:new F(positions),bindingIndices:new I(range(p)),bands:{firstEntry:new I(range(p+1)),entryCount:new I([...ints(p,1),0])},
    parameterBindings:{firstKey:new I(start),keyCount:aI(params,t=>t.keys.length)},keys:new F(keys),
    uvs:new F(uv),triangleIndices:new U(indices),maskEntries:new I(),
    drawOrderGroups:{firstObject:new I([0]),objectCount:new I([q]),entryCount:new I([q]),maxDrawOrder:new I([500+q-1]),minDrawOrder:new I([500])},
    drawOrderGroupObjects:{kind:ints(q,0),index:new I(range(q)),nestedGroup:ints(q,-1)},
    glues:{ids:[],band:new I(),firstKeyform:new I(),keyformCount:new I(),artMeshA:new I(),artMeshB:new I(),firstInfo:new I(),infoCount:new I()},
    glueInfo:{weight:new F(),vertex:new U()},glueKeyforms:{intensity:new F()}};
}
module.exports={puppet};

if(require.main===module){
  const groups=[{Target:"Parameter",Name:"EyeBlink",Ids:["ParamEyeLOpen","ParamEyeROpen"]},
    {Target:"Parameter",Name:"LipSync",Ids:["ParamMouthOpenY"]}];
  const motions=Object.fromEntries(["Idle","Hit","Bow","Cheer"].map(k=>[k,[{File:k.toLowerCase()+".motion3.json"}]]));
  const names=new Set();
  for(let i=0;i<wardrobe.goals.length;i++){
    const file=wardrobe.artwork(i),base=path.basename(file,".webp");
    if(!fs.existsSync("docs/"+file)&&process.argv.includes("--available"))continue;
    assert(!names.has(base));names.add(base);
    const mark=window.marks(wardrobe.idOf(i),file);
    assert(mark?.hair&&mark?.fit,"Missing landmarks "+file);
    const texture=fs.readFileSync("docs/"+file);
    assert.equal(texture.toString("ascii",12,16),"VP8X",file);
    const data=puppet(mark,texture.readUIntLE(24,3)+1,texture.readUIntLE(27,3)+1);
    const bytes=writeMoc(data,{version:1});
    assert.deepEqual(validateMoc(readMoc(bytes).data,{version:1,level:"strict"}).diagnostics,[],file);
    const actor=new ModelInstance(loadMoc(bytes));
    assert.equal(actor.drawableVertices.length,7,file);
    assert.ok(actor.drawableVertices.every(mesh=>mesh.every(Number.isFinite)),file);
    fs.writeFileSync("docs/"+base+".moc3",bytes);
    const entry={Version:3,FileReferences:{Moc:base+".moc3",Textures:[file],Motions:motions},Groups:groups};
    fs.writeFileSync("docs/"+base+".model3.json",JSON.stringify(entry)+"\n");
  }
  console.log(names.size+" models built and checked");
}
