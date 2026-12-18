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
