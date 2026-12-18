const {test}=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const W=require("../docs/wardrobe.js");

test("saved looks retain character and tier through both roster expansions",()=>{
  for(let t=0;t<7;t++)for(let hero=0;hero<12;hero++){
    const existing=hero<8?t*8+hero:56+t*4+hero-8;
    assert.equal(W.indexOfLook(hero,t),existing);
    assert.equal(W.idOf(existing),hero);
    assert.equal(W.tierOf(existing),t);
  }
  assert.equal(W.cap,48);
  assert.equal(W.atGoal(0).length,20);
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
  for(let id=0;id<158;id++){
    const file=W.artwork(id);
    assert.equal(fs.readFileSync(path.join(__dirname,"../docs",file)).toString("ascii",8,12),"WEBP");
    files.add(file);
  }
  assert.equal(files.size,158);
  for(const invalid of [-1,158,null,1.5,"99"])assert.equal(W.eligible(invalid,48),false);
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
  assert.deepEqual(home.outfits,[...W.veils,144,145,146,147]);
  data.outfits[1]=0;
  assert.equal(W.readHome(data,null,48).outfits[1],1);
  const base=W.readHome(data,143,0);
  base.outfits.forEach((look,i)=>{
    assert.equal(W.tierOf(look),0);
    assert.equal(W.idOf(look),i);
  });
  assert.equal(W.readHome({fixed:true,order:[32]},null,0).order.length,8);
});

test("the chronicle has 20 connected paths, five languages and one shared finale",()=>{
  const S=require("../docs/chronicle.js");
  assert.equal(S.pages.length,81);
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
  assert.equal(S.unlocked(0),20);
  assert.equal(S.unlocked(36),61);
});

test("each of the original 18 heroes has a distinct 10000-Han route without summaries or the shared ending",()=>{
  const scope={window:{}};
  require("node:vm").runInNewContext(require("node:fs").readFileSync(require.resolve("../docs/stories.js"),"utf8"),scope);
  const {personal,ensemble}=scope.window.CQStories;
  const unique=new Set();
  for(let i=0;i<18;i++){
    const parts=[...personal[i],...ensemble[i]];
    assert.equal(parts.length,6);
    for(const part of parts){
      assert.ok(part.length>200 && !unique.has(part));
      unique.add(part);
    }
    assert.ok(parts.join("").match(/\p{Script=Han}/gu).length>=10000,"short route "+i);
  }
});
