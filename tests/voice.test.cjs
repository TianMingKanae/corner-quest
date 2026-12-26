const test=require("node:test"),assert=require("node:assert/strict");
const fs=require("node:fs"),vm=require("node:vm"),path=require("node:path"),crypto=require("node:crypto");
const lines=require("../docs/companion-lines.js"),W=require("../docs/wardrobe.js");
const read=name=>fs.readFileSync(path.join(__dirname,"../docs",name));
test("all actors have distinct Japanese lines and a complete localized voice bank",()=>{
  const window={};
  vm.runInNewContext(read("voice-cues.js").toString(),{window});
  const index=window.CQVoiceCues,keys=["intro","turn","loot","weapon","heal","hurt","low","shield","fog","win","loss","draw","wait","ready"];
  const scripts=new Set(),files=new Set(),jp=lines.locale.indexOf("ja");
  assert.equal(lines.cues.length,W.leads.length);
  assert.equal(Object.keys(index).length,W.leads.length*keys.length);
  W.leads.forEach(({file},i)=>{
    const bank=read("cq-voice-"+file+".mp3");
    files.add(crypto.createHash("sha256").update(bank).digest("hex"));
    let end=0;
    for(const key of keys){
      const line=key==="intro"?lines.start[i]:lines.cues[i][key];
      assert.equal(line.length,lines.locale.length);
      assert.ok(line.every(s=>s?.trim()),file+" "+key);
      assert.ok(!scripts.has(line[jp]),file+" "+key);
      scripts.add(line[jp]);
      const [offset,duration]=index[key+i];
      assert.ok(offset>=end&&duration>0,file+" "+key);
      end=offset+duration;
    }
  });
  assert.equal(files.size,W.leads.length);
});
test("motion3 metadata and endpoints are consistent",()=>{
  for(const name of ["idle","cheer","hit","bow"]){
    const {Meta,Curves}=JSON.parse(read(name+".motion3.json"));
    let total=0;
    for(const {Segments:s} of Curves){
      assert.equal((s.length-2)%7,0);
      assert.equal(s.at(-2),Meta.Duration);
      assert.equal(s[1],s.at(-1));
      for(let i=2;i<s.length;i+=7){
        assert.equal(s[i],1);
        assert.ok(s[i-2]<s[i+1]&&s[i+1]<s[i+3]&&s[i+3]<s[i+5]);
        total++;
      }
    }
    assert.equal(Meta.CurveCount,Curves.length);
    assert.equal(Meta.TotalSegmentCount,total);
    assert.equal(Meta.TotalPointCount,total*3+Curves.length);
  }
});

test("torso follows the gesture, independent of syllables, and settles on suspension",async()=>{
  const window={};
  vm.runInNewContext(read("portrait-rig.js").toString(),{window});
  const model=window.CQPortraitRig.profile(0,"mio-voyage.webp",[812,104,866,84,854,135,29,20]);
  vm.runInNewContext(read("portrait-motion.js").toString(),{
    window,performance:{now:()=>1000},
    fetch:async url=>({json:async()=>JSON.parse(read(url.split("?")[0]))})
  });
  const a=window.CQMotion.animation(),b=window.CQMotion.animation();
  for(const actor of [a,b]){
    actor.pose(980,0,0,0,.85,.65,model);
    actor.react("hurt");
    actor.speak();
  }
  await new Promise(resolve=>setImmediate(resolve));
  let excursion=0,lag=0;
  for(let i=0;i<48;i++){
    const now=1000+i*1000/30;
    const v=a.pose(now,0,0,i%2,.85,.65,model),still=b.pose(now,0,0,0,.85,0,model);
    for(const key of ["shift","lift","lagX","lagY"])assert.equal(v[key],still[key]);
    assert.equal(Math.abs(still.chest[0].lower[1]),0);
    for(const x of [v.lagX,v.lagY,...v.chest.flatMap(side=>Object.values(side).flat())])assert.ok(Math.abs(x)<=.085);
    excursion=Math.max(excursion,Math.abs(v.shift));
    lag=Math.max(lag,Math.abs(v.chest[0].lower[1]));
  }
  assert.ok(excursion>.09&&lag>.005);
  const late=a.pose(8000,0,0,1,.85,.65,model);
  assert.equal(late.lagY,0);
  a.reset();
  const next=a.pose(8020,2,0,0,.85,.65,model);
  assert.equal(next.lagX,0);
  assert.equal(next.chest[0].lower[1],0);
});

test("blinks cover the iris only at closure and static reactions stay in frame",()=>{
  const window={};
  vm.runInNewContext(read("portrait-rig.js").toString(),{window});
  vm.runInNewContext(read("portrait-motion.js").toString(),{window});
  const model=window.CQPortraitRig.profile(0,"mio-voyage.webp",[812,104,866,84,854,135,29,20]);
  const actor=window.CQMotion.animation();
  const pose=(blink,face="idle")=>actor.pose(0,0,blink,0,.85,.65,model,face,0,true);
  for(const face of ["idle","loot","hurt","low"]){
    assert.equal(pose(0,face).lidCover,0);
    assert.equal(pose(1,face).lidCover,1);
    assert.equal(pose(0,face).lidCover,0);
  }
  const halfway=pose(.66).lidCover;
  assert.ok(halfway>0&&halfway<1);
  for(const face of ["loss","win"]){
    const closed=pose(0,face);
    assert.equal(closed.lidCover,1);
    assert.equal(closed.lift,0);
    assert.equal(closed.ParamAngleZ||0,0);
  }
});

test("every look has a continuous pose with local face controls and no flipped triangles",()=>{
  const window={};
  vm.runInNewContext(read("portrait-rig.js").toString(),{window,Math});
  vm.runInNewContext(read("portrait-stage.js").toString().replace("root.CQPortraitStage=create;","root.getMark=landmarks;"),{window});
  const {profile,bind,dynamics}=window.CQPortraitRig;
  const layers=new Set(),fail=[];
  for(let i=0;i<W.goals.length;i++){
    const id=W.idOf(i),file=W.artwork(i),mark=window.getMark(id,file);
    assert.ok(mark,file);
    const model=profile(id,file,mark),d=41;
    const rig=bind({model,x:150,y:81,d},300,300);
    const body=dynamics();
    const arrays=rig.layers.flatMap(l=>[l.xyz.buffer,l.indices.buffer,l.uv.buffer,l.alpha.buffer]);
    assert.equal(new Set(arrays).size,arrays.length,"no shared buffers "+file);
    if(model.scout||!model.w)assert.ok(!rig.layers.some(l=>l.name.startsWith("chest")));
    else if(!model.props.length)assert.equal(rig.layers.filter(l=>l.name.startsWith("chest")).length,4);
    for(const l of rig.layers){
      assert.equal(l.indices.length,l.cols*l.rows*6);
      assert.equal(l.uv.length,(l.cols+1)*(l.rows+1)*2);
      assert.ok(l.alpha.some(a=>a>0),file+" "+l.name);
    }
    for(const layer of rig.layers)layers.add(layer.name);
    const idle={ParamBodyAngleX:0,ParamBodyAngleZ:0,ParamBreath:.5,ParamEyeLOpen:1,
      ParamMouthOpenY:0,shift:0,lift:0};
    body.solve(0,idle,model,.71,.58);
    let min=1;
    for(const sign of [-1,1]){
      const v={...idle,ParamBodyAngleX:7*sign,ParamBodyAngleZ:2*sign,ParamAngleZ:3*sign,
        ParamAngleX:5*sign,ParamAngleY:3*sign,shift:.091*sign,lift:.09*sign,ParamEyeLOpen:0,
        fallen:sign===1,downcast:sign===1?.024:0,ParamMouthOpenY:1,raise:.022*sign,slope:.03*sign,smile:.03*sign};
      const pose={...v,...body.solve(sign<0?34:110,v,model,.71,.58)};
      if(model.w&&!model.scout){
        assert.notDeepEqual(pose.chest[0].lower,pose.chest[0].top);
        assert.notDeepEqual(pose.chest[0].center,pose.chest[1].center);
      }
      const posed=rig.skin(pose);
      for(const {indices,xyz,name} of posed){
        for(let j=0;j<indices.length;j+=3){
          const a=indices[j]*3,b=indices[j+1]*3,c=indices[j+2]*3;
          const area=(xyz[b]-xyz[a])*(xyz[c+1]-xyz[a+1])-(xyz[c]-xyz[a])*(xyz[b+1]-xyz[a+1]);
          if(!(area>0)&&min>0)fail.push([file,name,j,area]);
          min=Math.min(min,area);
        }
      }
    }
  }
  assert.deepEqual(fail,[]);
  for(const name of ["head","hairL","hairR","fringe","eyeL","eyeR","browL","browR","jaw","nose","spine","coat",
     "neck","shoulderL","shoulderR","chestLUpper","chestRUpper","chestLLower","chestRLower","prop"])assert.ok(layers.has(name),name);
});

test("moving any individual attachment leaves every other rest mesh intact",()=>{
  const window={};
  vm.runInNewContext(read("portrait-rig.js").toString(),{window,Math});
  const engine=window.CQPortraitRig,model=engine.profile(0,"mio-voyage.webp",[812,104,866,84,854,135,29,20]);
  const rig=engine.bind({model,x:166,y:89,d:43},330,360);
  const v={ParamBreath:.5,ParamEyeLOpen:1,ParamMouthOpenY:0,shift:0,lift:0};
  const pose={...v,...engine.dynamics().solve(0,v,model,.7,.5)};
  const rest=new Map(rig.skin(pose).map(l=>[l.name,l.xyz.slice()]));
  assert.equal(rest.size,rig.layers.length);
  for(const part of rig.layers){
    const next=rig.skin({...pose,parts:{[part.name]:[.11,-.03,.025]}});
    for(const l of next){
      const moved=l.xyz.some((x,i)=>x!==rest.get(l.name)[i]);
      assert.equal(moved,l===part,part.name+" controlling "+l.name);
    }
  }
  // Freeze the skull and waist, then drive the left lower panel alone.
  rig.skin(pose);
  pose.chest[0].lower[1]=.05;
  const moved=rig.skin(pose).filter(l=>l.xyz.some((x,i)=>x!==rest.get(l.name)[i]));
  assert.equal(moved.length,1);
  assert.equal(moved[0].name,"chestLLower");
});

test("rib surfaces are independently driven, attached at the edges and joined at the equator",()=>{
  const window={};
  vm.runInNewContext(read("portrait-rig.js").toString(),{window,Math});
  vm.runInNewContext(read("portrait-stage.js").toString().replace("root.CQPortraitStage=create;","root.getMark=landmarks;"),{window});
  const engine=window.CQPortraitRig;
  const modelFor=i=>engine.profile(W.idOf(i),W.artwork(i),window.getMark(W.idOf(i),W.artwork(i)));
  for(let i=0;i<W.goals.length;i++){
    if([12,13,14,15,16,20].includes(W.idOf(i)))assert.equal(modelFor(i).mobility,0);
  }
  assert.equal(modelFor(248).mobility,0); // looking back, shoulder in foreground
  const model=modelFor(239),rig=engine.bind({model,x:150,y:67,d:36},300,300);
  const body=engine.dynamics();
  const neutral={ParamBreath:.5,ParamEyeLOpen:1,ParamMouthOpenY:0,shift:0,lift:0};
  const kick={...neutral,lift:.15,shift:.04,ParamBodyAngleZ:-1.3};
  body.solve(0,neutral,model,.9,.65);
  const pose={...kick,...body.solve(33,kick,model,.9,.65)};
  const [left,right]=pose.surfaces;
  assert.notEqual(left.y.buffer,right.y.buffer);
  assert.equal(left.y.length,81);
  assert.ok(Math.abs(left.y[40])>.025);
  assert.ok(Math.abs(left.y[22])<Math.abs(left.y[58]));
  for(let j=0;j<9;j++){
    for(const index of [j,72+j,9*j,9*j+8])assert.equal(left.y[index],0);
  }
  const rest=new Map(rig.skin(pose).map(l=>[l.name,l.xyz.slice()]));
  left.y[40]+=.028;
  const moved=rig.skin(pose).filter(l=>l.xyz.some((q,i)=>q!==rest.get(l.name)[i]));
  assert.deepEqual(Array.from(moved,l=>l.name),["chestLUpper","chestLLower"]);
  for(const side of ["L","R"]){
    const part=kind=>rig.layers.find(l=>l.name==="chest"+side+kind);
    const a=part("Upper"),b=part("Lower");
    assert.equal(a.cols,b.cols);
    assert.equal(a.cols*a.rows,32*18);
    for(const [key,stride] of [["xyz",3],["uv",2],["alpha",1]]){
      const len=stride*(a.cols+1);
      assert.deepEqual(a[key].slice(-len),b[key].slice(0,len),key+" seam");
    }
  }
  body.solve(60,neutral,model,.9,.65);
  assert.ok(body.solve(1060,neutral,model,.9,.65).surfaces[0].y.every(v=>v===0));
  const simulate=hz=>{
    const solver=engine.dynamics(),samples=[];
    for(let n=0;n<=2*hz;n++){
      const t=n/hz,drive={...neutral,lift:t<.4?.14*Math.sin(t*Math.PI/.4)**2:0};
      const s=solver.solve(1000*t,drive,model,.9,.65);
      if(n%(hz/10)===0)samples.push(s.surfaces[0].y[40]);
    }
    assert.ok(Math.max(...samples)>.02&&Math.min(...samples)<-.02);
    assert.ok(Math.abs(samples.at(-1))<.0001);
    return samples;
  };
  const reference=simulate(120);
  for(const hz of [20,30,60])simulate(hz).forEach((value,i)=>assert.ok(Math.abs(value-reference[i])<.012));
});
