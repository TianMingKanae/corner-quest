const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const {createHash}=require("node:crypto");
const {leads}=require("../docs/wardrobe.js");
const original=require("../docs/companion-lines.js");
const west=require("../docs/encore-west.js"),east=require("../docs/encore-east.js");
const events="intro turn loot weapon heal hurt low shield fog win loss draw wait ready".split(" ");
const locales=["zh-Hant","en","es","ja","ko"];
const read=name=>fs.readFileSync(path.join(__dirname,"../docs",name));
const browser={};
browser.window=browser;
vm.createContext(browser);
function script(name,globalName){
  vm.runInContext(read(name).toString("utf8"),browser,{filename:name});
  assert.ok(browser[globalName],name+" did not export "+globalName);
  return JSON.parse(JSON.stringify(browser[globalName]));
}
function sameKeys(object,expected,label){
  assert.deepEqual(Object.keys(object).sort(),expected.slice().sort(),label);
}

test("both Encore libraries expose the same 26 actors to browsers and Node",()=>{
  assert.equal(leads.length,26);
  assert.deepEqual(script("encore-west.js","CQEncoreWest"),west);
  assert.deepEqual(script("encore-east.js","CQEncoreEast"),east);
  sameKeys(west,leads.slice(0,11).map((_,i)=>String(i)),"west roster");
  sameKeys(east,leads.slice(11).map((_,i)=>String(i+11)),"east roster");
});

test("each event has three different Japanese takes and five localized subtitles",()=>{
  assert.deepEqual(original.locale,locales);
  const seen=new Map(),encore={...west,...east};
  // Han-only commands are valid in Japanese. English and Spanish both use Latin.
  const scripts=[/\p{Script=Han}/u,/\p{Script=Latin}/u,/\p{Script=Latin}/u,
    /[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u,/\p{Script=Hangul}/u];
  for(const [i,lead] of leads.entries()){
    sameKeys(encore[i],events,lead.file);
    for(const event of events){
      const key=event+i,first=event==="intro"?original.start[i]:original.cues[i][event];
      assert.equal(encore[i][event].length,2,key);
      for(const [take,row] of [first,...encore[i][event]].entries()){
        const id=key+":"+take;
        assert.ok(Array.isArray(row),id);
        assert.equal(row.length,locales.length,id);
        row.forEach((line,index)=>{
          assert.equal(typeof line,"string",id);
          assert.equal(line,line.trim(),id);
          assert.match(line,scripts[index],id+" "+locales[index]+" "+line);
        });
        const jp=row[locales.indexOf("ja")].normalize("NFC");
        assert.ok(!seen.has(jp),id+" duplicates "+seen.get(jp)+" "+jp);
        seen.set(jp,id);
      }
    }
  }
  assert.equal(seen.size,1092);
});

// Both voice builders output mono 24 kHz MPEG-2 Layer III with an Info frame.
// Read the frame and byte counts so a cut-off or wrong-length bank cannot pass.
function bankSeconds(bytes,file){
  const info=bytes.indexOf("Info"),header=info-13; // header + 9 bytes of mono side info
  assert.ok(header>=0,file+" missing Info frame");
  assert.equal(bytes.readUInt16BE(header)&0xfffe,0xfff2,file);
  assert.equal(bytes[header+2]&12,4,file+" sample rate");
  assert.equal(bytes[header+3]>>6,3,file+" channel mode");
  assert.equal(bytes.readUInt32BE(info+4)&3,3,file+" missing frame or byte count");
  assert.equal(header+bytes.readUInt32BE(info+12),bytes.length,file+" truncated");
  return bytes.readUInt32BE(info+8)*576/24000;
}

test("52 voice files cover all 364 original and 728 Encore cue ranges",()=>{
  const voice=script("voice-cues.js","CQVoiceCues");
  const encore=script("encore-cues.js","CQEncoreCues");
  assert.deepEqual(encore,require("../docs/encore-cues.js"));
  const files=new Set();
  for(const [index,prefix,takes] of [[voice,"voice",[""]],[encore,"encore",[":1",":2"]]]){
    const keys=leads.map((_,i)=>events.flatMap(event=>takes.map(take=>event+i+take)));
    assert.equal(Object.keys(index).length,keys.flat().length,prefix+" cue count");
    for(const [i,{file}] of leads.entries()){
      const name="cq-"+prefix+"-"+file+".mp3",bytes=read(name);
      const signature=createHash("sha256").update(bytes).digest("hex");
      assert.ok(!files.has(signature),name+" duplicates another bank");
      files.add(signature);
      let end=0;
      for(const key of keys[i]){
        const pair=index[key];
        assert.ok(Array.isArray(pair)&&pair.length===2&&pair.every(Number.isFinite),name+" "+key);
        const [start,duration]=pair;
        assert.ok(start>=end&&duration>0,name+" overlaps or empty at "+key);
        end=start+duration;
      }
      // Allow the final guard silence plus MP3 encoder delay and frame padding.
      const tail=bankSeconds(bytes,name)-end;
      assert.ok(tail>=0&&tail<.5,name+" unexpected tail "+tail);
    }
  }
  assert.equal(files.size,52);
});
