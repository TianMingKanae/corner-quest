// Run offline from the repository root. Only the paths are shipped.
const fs=require("node:fs"),path=require("node:path");
const dir=path.resolve("out/runtime"),load=name=>require(path.join(dir,"node_modules",name));
const sharp=load("sharp");
const W=require('../docs/wardrobe.js'),size=1024,area=size*size;
const files=[...new Set([...W.leads.map((v,i)=>W.artwork(W.indexOfLook(i,0))),...W.goals.map((v,i)=>W.artwork(i))])];
const db={};
const simplify=(points)=>{
  if(points.length<3)return points;
  const [x,y]=points[0],[a,b]=points.at(-1),dx=a-x,dy=b-y;
  let dmax=.92,k=-1;
  for(let i=1;i<points.length-1;i++){
    const [u,v]=points[i],f=Math.min(1,Math.max(0,((u-x)*dx+(v-y)*dy)/(dx*dx+dy*dy||1)));
    const d=(u-x-f*dx)**2+(v-y-f*dy)**2;
    if(d>dmax){dmax=d;k=i}
  }
  if(k<0)return [points[0],points.at(-1)];
  return [...simplify(points.slice(0,k)).slice(0,-1),...simplify(points.slice(k))];
};
function outline(mask,left,pad,scale){
  const edges=new Map(),stride=size+1;
  function add(from,to){if(edges.has(from))edges.get(from).push(to);else edges.set(from,[to])}
  for(let i=0;i<area;i++){
    if(mask[i]<.5)continue;
    const y=i>>10,x=i%size,j=y*stride+x;
    if(y===0||mask[i-size]<.5)add(j,j+1);
    if(x===size-1||mask[i+1]<.5)add(j+1,j+1+stride);
    if(y===size-1||mask[i+size]<.5)add(j+1+stride,j+stride);
    if(x===0||mask[i-1]<.5)add(j+stride,j);
  }
  let shape=[];
  while(edges.size){const start=edges.keys().next().value;
    let pos=start,path=[],sum=0;
    while(edges.has(pos)){
      const x=pos%stride,y=Math.floor(pos/stride);
      path.push([x,y]);
      const list=edges.get(pos),next=list.pop();if(!list.length)edges.delete(pos);
      sum+=x*Math.floor(next/stride)-y*(next%stride);pos=next;if(pos===start)break;
    }
    if(start!==pos||Math.abs(sum)<55)continue;
    path.push(path[0]);
    const poly=simplify(path).map(([x,y])=>[Math.round(left+x/scale),Math.round((y-pad)/scale)]);
    shape.push({poly,sum});
  }
  shape.sort((a,b)=>Math.abs(b.sum)-Math.abs(a.sum));
  if(!shape.length)return null;
  const main=shape[0].poly,xs=main.map(v=>v[0]),x0=Math.min(...xs),x1=Math.max(...xs);
  const path=shape.filter(({sum,poly})=>(sum<0||sum>500)&&poly.some(([x])=>x>=x0-8&&x<=x1+8)).map(({poly})=>'M'+poly.map(p=>p.join(',')).join(' ')+'Z').join('');
  return [x0,x1,path];
}
(async()=>{
 let ort,s;
 for(let i=0;i<files.length;i++){
  const f=files[i];
  const source=sharp('docs/'+f),{width,height,hasAlpha}=await source.metadata();
  // Alpha already defines the silhouette, including gaps in the hair and props.
  // Preserve the original coordinates even for full-length portrait art.
  if(hasAlpha){db[f]=[0,width,"M0,0H"+width+"V"+height+"H0Z"];continue}
  ort??=load("onnxruntime-node");
  s??=await ort.InferenceSession.create(path.join(dir,'geometry.onnx'),{intraOpNumThreads:3,interOpNumThreads:1});
  const w=Math.min(width,Math.round(height*1.37)),left=width-w,h=Math.round(size*height/w),pad=Math.floor((size-h)/2);
  const raw=await source.extract({left,top:0,width:w,height}).removeAlpha().resize(size,h,{fit:'fill'}).raw().toBuffer();
  const data=new Float32Array(area*3);
  for(let j=0;j<size*h;j++)for(let c=0;c<3;c++)data[area*c+j+pad*size]=raw[3*j+c]/255;
  const out=await s.run({img:new ort.Tensor("float32",data,[1,3,size,size])});
  const poly=outline(out.mask.data,left,pad,size/w);
  if(!poly)throw Error("Missing outline for "+f);
  db[f]=poly;
 }
 fs.writeFileSync("docs/portrait-clips.js","window.CQClips="+JSON.stringify(db)+";\n");
})().catch(e=>{console.error(e);process.exitCode=1});
