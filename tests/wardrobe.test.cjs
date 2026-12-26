const {test}=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const W=require("../docs/wardrobe.js");
const encore=["frost","bistro","aegis"];
const firstEncore=268;
const totalLooks=394;

test("saved looks retain character and tier through both roster expansions",()=>{
  for(let t=0;t<7;t++)for(let hero=0;hero<12;hero++){
    const existing=hero<8?t*8+hero:56+t*4+hero-8;
    assert.equal(W.indexOfLook(hero,t),existing);
    assert.equal(W.idOf(existing),hero);
    assert.equal(W.tierOf(existing),t);
  }
  assert.equal(W.cap,48);
  assert.equal(W.atGoal(0).length,26);
  for(let count=1;count<=48;count++)assert.ok(W.atGoal(count).length>0);
  for(let id=0;id<W.goals.length;id++){
    assert.equal(W.eligible(id,0),W.tierOf(id)===0);
    assert.ok(W.eligible(id,W.goals[id]));
    assert.ok(!W.eligible(id,W.goals[id]-1));
  }
});

test("dancers and face veils unlock together with matching expression rows",()=>{
  assert.equal(W.veilStart,96);
  const files=new Set();
  for(let hero=0;hero<16;hero++){
    const dancer=W.indexOfLook(hero,7),veil=W.veils[hero];
    assert.equal(dancer,hero<12?84+hero:136+hero-12);
    assert.equal(veil,hero<12?96+hero:140+hero-12);
    assert.equal(W.idOf(veil),hero);
    assert.equal(W.tierOf(veil),7);
    for(let count=0;count<=48;count++)assert.equal(W.eligible(dancer,count),W.eligible(veil,count));
    for(const mood of ["loot","hurt","win","loss"]){
      assert.ok(W.faceClass(veil,mood).includes("veiled reaction hero-"+hero+" mood-"+mood));
      assert.ok(!W.faceClass(dancer,mood).includes("veiled"));
    }
    assert.equal(W.artwork(veil),W.artwork(dancer).replace("-dance","-veil"));
  }
  for(let id=0;id<W.goals.length;id++){
    const file=W.artwork(id);
    assert.equal(fs.readFileSync(path.join(__dirname,"../docs",file)).toString("ascii",8,12),"WEBP");
    files.add(file);
  }
  assert.equal(files.size,totalLooks);
  for(const invalid of [-1,totalLooks,null,1.5,"99"])assert.equal(W.eligible(invalid,48),false);
});

test("cover selection migrates old outfits and never mixes characters or keeps locked looks",()=>{
  const fallback=W.readHome(null,105,48);
  assert.equal(fallback.outfits[9],105);
  assert.ok(fallback.order.includes(9));
  assert.equal(fallback.order.length,8);
  assert.equal(fallback.fixed,false);
  const data={fixed:true,order:[15,14,12,12,-1,32,null,"1",6,3,4,2,8,7,5],
    outfits:W.veils.slice()};
  const home=W.readHome(data,107,48);
  assert.deepEqual(home.order,[15,14,12,6,3,4,2,8]);
  assert.deepEqual(home.outfits,W.veils);
  data.outfits[1]=0;
  assert.equal(W.readHome(data,null,48).outfits[1],1);
  const base=W.readHome(data,143,0);
  base.outfits.forEach((look,i)=>{
    assert.equal(W.tierOf(look),0);
    assert.equal(W.idOf(look),i);
  });
  assert.equal(W.readHome({fixed:true,order:[32]},null,0).order.length,8);
});

test("the chronicle has 26 connected paths, five languages and one shared finale",()=>{
  const S=require("../docs/chronicle.js");
  assert.equal(S.pages.length,105);
  for(const row of S.pages){
    assert.equal(row.length,5);
    assert.ok(row.every(s=>s.trim()));
  }
  for(let first=0;first<W.leads.length;first++){
    const seen=new Set([first]);
    for(const i of seen)for(const other of S.links[i])seen.add(other);
    assert.equal(seen.size,W.leads.length);
  }
  for(let n=0;n<=48;n++){
    const available=S.links.flatMap((others,i)=>S.goals(i).slice(0,3)).filter(g=>g<=n);
    assert.equal(S.unlocked(n),available.length+Number(n>=36));
  }
  assert.equal(S.unlocked(0),26);
  assert.equal(S.unlocked(36),79);
});

test("each of the 26 heroes has a distinct 10000-Han route without summaries or the shared ending",()=>{
  const scope={window:{}};
  require("node:vm").runInNewContext(require("node:fs").readFileSync(require.resolve("../docs/stories.js"),"utf8"),scope);
  const {personal,ensemble,finale}=scope.window.CQStories;
  assert.equal(Object.keys(personal).length,26);
  assert.equal(Object.keys(ensemble).length,26);
  assert.ok(finale.match(/\p{Script=Han}/gu).length>2000);
  const unique=new Set();
  for(let i=0;i<26;i++){
    const parts=[...personal[i],...ensemble[i]];
    assert.equal(parts.length,6);
    for(const part of parts){
      assert.ok(part.length>200 && !unique.has(part));
      unique.add(part);
    }
    const body=i<18?parts:parts.map(p=>p.replace(/^〈.+?〉\s*/,""));
    assert.ok(body.join("").match(/\p{Script=Han}/gu).length>=10000,"short route "+i);
  }
});

test("each actor keeps the eleven original shared collections and alternate face covering",()=>{
  for(let id=0;id<W.leads.length;id++){
    const row=W.tiers.slice(0,11).map((_,t)=>W.indexOfLook(id,t));
    assert.equal(row.length,11);
    row.forEach((look,t)=>{
      assert.equal(W.idOf(look),id);assert.equal(W.tierOf(look),t);
      assert.ok(W.eligible(look,48));assert.ok(Number.isInteger(W.goals[look]));
    });
    assert.equal(W.idOf(W.veils[id]),id);
    assert.equal(W.goals[W.veils[id]],W.goals[row[7]]);
    assert.equal(new Set([...row,W.veils[id]].map(W.artwork)).size,12);
  }
});

test("all 26 actors unlock three new collections without changing saved looks",()=>{
  assert.equal(W.leads.length,26);
  assert.equal(W.goals.length,totalLooks);
  assert.deepEqual(W.tiers.slice(12).map(t=>t.file),encore);
  assert.equal(W.veils.length,26);
  assert.ok(W.veils.every((id,i)=>i<22?id<firstEncore:id===390+i-22));
  const base=W.leads.map((_,hero)=>W.indexOfLook(hero,0));
  for(const [batch,name] of encore.entries()){
    const tier=12+batch;
    const outfits=W.leads.map(({file},hero)=>{
      const id=hero<22?firstEncore+22*batch+hero:338+4*batch+hero-22,goal=W.goals[id];
      assert.equal(W.indexOfLook(hero,tier),id);
      assert.equal(W.idOf(id),hero);
      assert.equal(W.tierOf(id),tier);
      assert.equal(W.artwork(id),file+"-"+name+".webp");
      assert.equal(W.faceClass(id).split(" ")[0],"portrait-"+id);
      assert.ok(Number.isInteger(goal)&&goal>0&&goal<=W.cap);
      assert.equal(W.eligible(id,goal-1),false);
      assert.equal(W.eligible(id,goal),true);
      assert.ok(W.atGoal(goal).includes(id));
      return id;
    });
    assert.deepEqual(W.readHome({outfits},null,W.cap).outfits,outfits);
    assert.deepEqual(W.readHome({outfits},null,0).outfits,base);
    const swapped=outfits.slice(1).concat(outfits[0]);
    assert.deepEqual(W.readHome({outfits:swapped},null,W.cap).outfits,base);
  }
});

test("moonlit and regatta looks retain their own character, unlock and home selection",()=>{
  const captains=[8,9,17,18];
  const outfits=W.leads.map(({file},id)=>{
    const silk=W.indexOfLook(id,10),regatta=W.indexOfLook(id,11),offset=captains.indexOf(id);
    assert.equal(silk,id>=22?386+id-22:id===21?266:231+id);
    assert.equal(W.artwork(silk),file+"-silk.webp");
    assert.equal(regatta,offset<0?undefined:252+offset);
    if(regatta!==undefined){
      assert.equal(W.artwork(regatta),file+"-regatta.webp");
      assert.equal(W.goals[regatta],16+offset*8);
    }
    return regatta??silk;
  });
  assert.equal(new Set(W.goals.slice(231,252)).size,21);
  assert.deepEqual(W.readHome({outfits},null,48).outfits,outfits);
  assert.deepEqual(W.readHome({outfits},null,0).outfits,W.leads.map((_,id)=>W.indexOfLook(id,0)));
});

test("each original adventure outfit has an HD alpha portrait and an independent backdrop",()=>{
  const read=file=>fs.readFileSync(path.join(__dirname,"../docs",file));
  for(const look of W.atGoal(0)){
    const file=W.artwork(look),data=read(file);
    assert.equal(data.toString("ascii",12,16),"VP8X",file);
    assert.ok(data[20]&16,"missing transparency in "+file);
    assert.equal(data.readUIntLE(24,3)+1,1024,file);
    assert.equal(data.readUIntLE(27,3)+1,1536,file);
    if(file!=="brinna-voyage.webp")
      assert.equal(read(file.replace("-voyage","-horizon")).toString("ascii",8,12),"WEBP");
  }
});
test("each remastered skin keeps its own sharp, transparent portrait and matching cutout",()=>{
  const scope={window:{}};
  const read=file=>fs.readFileSync(path.join(__dirname,"../docs",file));
  require("node:vm").runInNewContext(read("portrait-clips.js").toString(),scope);
  const unique=new Set();
  for(const [id] of W.goals.entries()){
    const file=W.artwork(id),data=read(file);
    assert.equal(data.toString("ascii",12,16),"VP8X",file);
    assert.ok(data[20]&16,"missing transparency in "+file);
    assert.equal(data.readUIntLE(24,3)+1,1024,file);
    assert.equal(data.readUIntLE(27,3)+1,1536,file);
    assert.equal(scope.window.CQClips[file][2],"M0,0H1024V1536H0Z",file);
    if(id>=firstEncore)unique.add(require("node:crypto").createHash("sha256").update(data).digest("hex"));
  }
  assert.equal(unique.size,126,"each new look must use its own illustration");
});

test("each character has both tilt directions and keeps that direction across reactions",()=>{
  const scope={window:{}};
  const src=fs.readFileSync(path.join(__dirname,"../docs/portrait-stage.js"),"utf8");
  require("node:vm").runInNewContext(src.replace("root.CQPortraitStage=create;","root.readPose=landmarks;"),scope);
  const slopes=W.leads.map(()=>new Set());
  for(const i of W.goals.keys()){
    const hero=W.idOf(i),file=W.artwork(i);
    const [x,y,u,v]=scope.window.readPose(hero,file);
    const angle=Math.atan2(v-y,u-x)*180/Math.PI*(W.reflected(i)?-1:1);
    if(file.endsWith("-festival.webp")||file==="nora-bunny.webp")assert.equal(W.reflected(i),false,file);
    if(Math.abs(Math.round(angle))>6)slopes[hero].add(Math.sign(angle));
    for(const mood of ["idle","loot","win","hurt","loss"]){
      assert.equal(W.faceClass(i,mood).split(" ").includes("reflected"),W.reflected(i),file);
    }
    if(W.veils[hero]===i)assert.equal(W.reflected(i),W.reflected(W.indexOfLook(hero,W.tierOf(i))),file);
  }
  slopes.forEach((s,hero)=>assert.equal(s.size,2,W.leads[hero].file));
});
