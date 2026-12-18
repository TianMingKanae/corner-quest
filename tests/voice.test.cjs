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
  vm.runInNewContext(read("portrait-motion.js").toString(),{
    window,performance:{now:()=>1000},
    fetch:async url=>({json:async()=>JSON.parse(read(url.split("?")[0]))})
  });
  const a=window.CQMotion.animation(),b=window.CQMotion.animation();
  for(const actor of [a,b]){
    actor.pose(980,0,0,0);
    actor.react("hurt");
    actor.speak();
  }
  await new Promise(resolve=>setImmediate(resolve));
  let excursion=0,lag=0;
  for(let i=0;i<48;i++){
    const now=1000+i*1000/30;
    const v=a.pose(now,0,0,i%2,.85,.65),still=b.pose(now,0,0,0,.85,0);
    for(const key of ["shift","lift","lagX","lagY"])assert.equal(v[key],still[key]);
    assert.equal(Math.abs(still.bustY),0);
    for(const key of ["lagX","lagY","bustX","bustY"])assert.ok(Math.abs(v[key])<=.075);
    excursion=Math.max(excursion,Math.abs(v.shift));
    lag=Math.max(lag,Math.abs(v.bustY));
  }
  assert.ok(excursion>.09&&lag>.005);
  const late=a.pose(8000,0,0,1);
  assert.equal(late.lagY,0);
  a.reset();
  const next=a.pose(8020,2,0,0);
  assert.equal(next.lagX,0);
  assert.equal(next.bustY,0);
});
