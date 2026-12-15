// Only promote a previously qualified policy against the same incumbent.
// No deployment or source changes unless --apply and the exact round are supplied.
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict");
const {modes,config}=require("./ladder.cjs");
const dir=path.resolve(process.env.CQ_TRAIN_DIR||path.join(__dirname,"../out/ladder"));
const champions=path.join(__dirname,"champions.json");
const published=()=>JSON.parse(fs.readFileSync(champions,"utf8"));
function verify(r,current,publish=false){
  assert.ok(modes.includes(r.key)&&Number.isSafeInteger(r.id)&&r.id>=0);
  assert.equal(r.name,r.key+"-"+r.id);
  assert.deepEqual(r.old,current[r.key]?.candidate??null,"Incumbent changed");
  assert.ok(r.accept && r.candidate.length===config(r.key).init.length&&r.candidate.every(Number.isFinite));
  const {duel,team}=config(r.key),seats=team||duel?2:r.key.startsWith("large")?8:4;
  for(const [result,k,min] of [[r.test,1.6,duel?160:seats===8?48:96],[r.confirm,2.33,duel?320:seats===8?96:192]]){
    assert.ok(result.maps>=min&&result.games===result.maps*seats);
    assert.ok(result.wins+result.draws<=result.games&&result.se>=0);
    assert.ok(Math.abs((result.wins+result.draws/seats)/result.games-result.score)<1e-10);
    assert.ok(result.score>1/seats+k*result.se);
  }
  assert.ok(r.confirm.wins/r.confirm.games>1/seats);
  if(publish){
    assert.ok(r.audit,"Run node rl/recheck.cjs "+r.name+" first");
    const a=r.audit;
    assert.ok(a.maps===r.confirm.maps && a.games===a.maps*seats);
    assert.ok(a.wins/a.games>1/seats && a.se>=0 && a.score>1/seats+1.96*a.se);
    assert.ok(Math.abs((a.wins+a.draws/seats)/a.games-a.score)<1e-10);
  }
}
if(require.main===module){
  const current=published(),apply=process.argv[2]==="--apply";
  const files=apply?process.argv.slice(3).map(name=>{
    if(!/^[a-zA-Z]+-\d+$/.test(name))throw Error("Use the exact mode-round name");
    return "qualified-"+name+".json";
  }):fs.readdirSync(dir).filter(x=>x.startsWith("qualified-"));
  if(!files.length)console.log("No candidate selected.");
  for(const file of files){
    const r=JSON.parse(fs.readFileSync(path.join(dir,file),"utf8"));
    try{verify(r,current,apply||Boolean(r.audit))}catch(e){
      if(apply)throw e;
      console.log(file,"skipped",e.message.split("\n")[0]);continue;
    }
    console.log(r.name,r.confirm.wins,r.confirm.games,r.confirm.score,r.audit?"verified":"pending recheck");
    if(apply){
      const {name,id,key,candidate,test,confirm,finished,audit}=r;
      const training=r.version===2?{version:2,opponents:r.teachers.map(t=>t.id),match:r.match}:undefined;
      current[key]={name,id,key,candidate,test,confirm,finished,audit,training};
    }
  }
  if(apply&&files.length){
    fs.writeFileSync(champions,JSON.stringify(current,null,2)+"\n");
    require("./export.cjs");
  }
}
module.exports={verify};
