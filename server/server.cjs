// Run with node server.cjs. Only the game assets below are served publicly.
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const E = require("../docs/engine.js");
const assets = new Map(Object.entries({"/":"index.html","/index.html":"index.html","/style.css":"style.css","/game.js":"game.js","/i18n.js":"i18n.js","/engine.js":"engine.js","/rooms.js":"rooms.js","/atlas.svg":"atlas.svg","/adventurers.webp":"adventurers.webp","/adventurers-party.webp":"adventurers-party.webp"}));
const mime={moc3:"application/octet-stream",json:"application/json",mp3:"audio/mpeg",html:"text/html",css:"text/css",js:"text/javascript",svg:"image/svg+xml",webp:"image/webp"};
const rooms=new Map();
assets.set("/online-api.js","online-api.js");
assets.set("/profile.js","profile.js");
assets.set("/sound.js","sound.js");
const wardrobe=require("../docs/wardrobe.js");
for(const stem of ["wharf","tide","beacon",...wardrobe.leads.slice(18).map(h=>h.file)]){
  const name=stem+"-memory.webp";
  assets.set("/"+name,name);
}
for(const name of ["live-actor.js","moc-runtime.js","crosswind-faces.webp"])assets.set("/"+name,name);
for(const index of wardrobe.goals.keys()){
  const file=wardrobe.artwork(index),base=file.slice(0,-5);
  for(const name of [file,base+".model3.json",base+".moc3"])assets.set("/"+name,name);
}
for(const {file} of wardrobe.leads.slice(22)){
  for(const name of [file+"-horizon.webp","cq-voice-"+file+".mp3"])assets.set("/"+name,name);
}
for(const name of ["companion.css","companion.js","portrait-clips.js","portrait-stage.js","companion-lines.js","voice-cues.js","portrait-rig.js","portrait-motion.js","idle.motion3.json","cheer.motion3.json","hit.motion3.json","bow.motion3.json",...require("../docs/wardrobe.js").leads.map(h=>"cq-voice-"+h.file+".mp3")])assets.set("/"+name,name);
for(const name of ["tide","sail","orbit","ember","effects"])assets.set("/cq-"+name+".mp3","cq-"+name+".mp3");
for(const name of ["encore-west.js","encore-east.js","encore-cues.js","voice-book.js","voice-book.css","encore-faces.webp"])assets.set("/"+name,name);
for(const {file} of require("../docs/wardrobe.js").leads){
  for(const tier of ["frost","bistro","aegis"]){
    const filename=file+"-"+tier+".webp";
    assets.set("/"+filename,filename);
  }
  const voice="cq-encore-"+file+".mp3";
  assets.set("/"+voice,voice);
}
assets.set("/battle.css","battle.css");
const outfitFiles=["voyage","breeze","prestige","maid","bunny","lounge","lace","dance","veil"].flatMap(tier=>
  ["mio","luna","rhea","iris","faye","selene","nora","rin","vera","astra","hana","yuki","claire","kael","lucien","rajin"].map(hero=>hero+"-"+tier+".webp"));
for(const file of ["wardrobe.js","chronicle.js","stories.js","reactions.js",...outfitFiles,"crew.webp","encore.webp","reactions.webp","dancers.webp","veiled.webp","veiled-reactions.webp","cast4.webp","new-reactions.webp","new-veiled.webp","tina-voyage.webp","marlene-voyage.webp","harbor-faces.webp","harbor-idle.webp","shion-voyage.webp","kohaku-voyage.webp","tina-breeze.webp","marlene-breeze.webp","shion-breeze.webp","kohaku-breeze.webp","tina-gala.webp","marlene-gala.webp","tina-festival.webp","marlene-festival.webp","shion-festival.webp","kohaku-festival.webp","lantern-idle.webp","lantern-faces.webp","mio-gala.webp","luna-gala.webp","rhea-gala.webp","iris-gala.webp","faye-gala.webp","selene-gala.webp","nora-gala.webp","rin-gala.webp","vera-gala.webp","astra-gala.webp","hana-gala.webp","yuki-gala.webp","claire-gala.webp","kael-gala.webp","lucien-gala.webp","rajin-gala.webp","mio-festival.webp","luna-festival.webp","rhea-festival.webp","iris-festival.webp","faye-festival.webp","selene-festival.webp","nora-festival.webp","rin-festival.webp","vera-festival.webp","astra-festival.webp","hana-festival.webp","yuki-festival.webp","claire-festival.webp","kael-festival.webp","lucien-festival.webp","rajin-festival.webp","tina-prestige.webp","marlene-prestige.webp","shion-prestige.webp","kohaku-prestige.webp","tina-maid.webp","marlene-maid.webp","shion-maid.webp","kohaku-maid.webp","tina-bunny.webp","marlene-bunny.webp","shion-bunny.webp","kohaku-bunny.webp","tina-lounge.webp","marlene-lounge.webp","shion-lounge.webp","kohaku-lounge.webp","tina-lace.webp","marlene-lace.webp","shion-lace.webp","kohaku-lace.webp","tina-dance.webp","marlene-dance.webp","shion-dance.webp","kohaku-dance.webp","tina-veil.webp","marlene-veil.webp","shion-veil.webp","kohaku-veil.webp","shion-gala.webp","kohaku-gala.webp","pip-voyage.webp","pip-rain.webp","pip-camp.webp","pip-bakery.webp","pip-hoodie.webp","pip-cloud.webp","pip-stargazer.webp","pip-desert.webp","pip-stars.webp","pip-festival.webp","pip-scarf.webp","atelier-idle.webp","atelier-hurt.webp","mio-silk.webp","luna-silk.webp","rhea-silk.webp","iris-silk.webp","faye-silk.webp","selene-silk.webp","nora-silk.webp","rin-silk.webp","vera-silk.webp","astra-silk.webp","hana-silk.webp","yuki-silk.webp","claire-silk.webp","kael-silk.webp","lucien-silk.webp","rajin-silk.webp","tina-silk.webp","marlene-silk.webp","shion-silk.webp","kohaku-silk.webp","pip-silk.webp","vera-regatta.webp","astra-regatta.webp","marlene-regatta.webp","shion-regatta.webp","moonlit-faces.webp","brinna-voyage.webp","brinna-breeze.webp","brinna-dive.webp","brinna-smith.webp","brinna-rabbit.webp","brinna-sleep.webp","brinna-winter.webp","brinna-sand.webp","brinna-gala.webp","brinna-festival.webp","brinna-silk.webp","brinna-scarf.webp","brinna-faces.webp","voyage-faces.webp","costume-faces.webp","mio-horizon.webp","luna-horizon.webp","rhea-horizon.webp","iris-horizon.webp","faye-horizon.webp","selene-horizon.webp","nora-horizon.webp","rin-horizon.webp","vera-horizon.webp","astra-horizon.webp","hana-horizon.webp","yuki-horizon.webp","claire-horizon.webp","kael-horizon.webp","lucien-horizon.webp","rajin-horizon.webp","tina-horizon.webp","marlene-horizon.webp","shion-horizon.webp","kohaku-horizon.webp","pip-horizon.webp","arena.js","league-model.js","collection.js","collection.css","skylands.webp","relics.webp","northstar.webp","decks.webp","aurora.webp","sunset.webp","quest-dusk.webp","compass-back.webp","policy.js","rl-model.js"])assets.set("/"+file,file);
const accountDir=process.env.CORNER_ACCOUNT_DIR || path.join(require("node:os").homedir(),".corner-quest","accounts");
const accountFile=key=>path.join(accountDir,crypto.createHash("sha256").update(key).digest("hex")+".json");
function readAccount(key){
  try{return JSON.parse(fs.readFileSync(accountFile(key),"utf8"));}catch(e){if(e.code==="ENOENT")return null;throw e;}
}
const accountStore={
  get:readAccount,
  put(key,value,expected){
    if((readAccount(key)?.etag??null)!==expected)return false;
    fs.mkdirSync(accountDir,{recursive:true,mode:0o700});
    const file=accountFile(key),temp=file+"."+crypto.randomUUID();
    fs.writeFileSync(temp,JSON.stringify({etag:crypto.randomUUID(),value}),{mode:0o600});
    fs.renameSync(temp,file);return true;
  },
  remove(key){fs.rmSync(accountFile(key),{force:true});}
};
const policy=require("../docs/policy.js");
const model=require("../docs/rl-model.js");
const arena=require("../docs/arena.js");
const league=require("../docs/league-model.js");
const handle=require("./room-rules.cjs")(E,Math.random,s=>arena.play(E,policy,model,league,s));
function fail(status,message){throw Object.assign(new Error(message),{status});}
async function read(req){
  if(!/^application\/json(?:;|$)/i.test(req.headers["content-type"]||""))fail(415,"請傳送 JSON。");
  let size=0;const chunks=[];
  for await(const chunk of req){size+=chunk.length;if(size>4096)fail(413,"資料太大。");chunks.push(chunk);}
  try{const value=JSON.parse(Buffer.concat(chunks).toString());if(!value||typeof value!=="object"||Array.isArray(value))throw Error();return value;}catch{fail(400,"資料格式錯誤。");}
}
function startServer(port=4173,host="127.0.0.1"){
  const server=http.createServer(async(req,res)=>{
    const json=(code,value)=>{res.writeHead(code,{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store"});res.end(JSON.stringify(value));};
    try{
      const url=new URL(req.url,"http://localhost");
      res.setHeader("X-Content-Type-Options","nosniff");res.setHeader("Referrer-Policy","no-referrer");
      if(req.method==="GET"&&assets.has(url.pathname)){
        const file=assets.get(url.pathname);res.writeHead(200,{"Content-Type":mime[file.split(".").pop()]+(file.endsWith(".mp3")?"":"; charset=utf-8"),"Cache-Control":"no-cache"});
        res.end(fs.readFileSync(path.join(__dirname,"../docs",file)));return;
      }
      if(url.pathname==="/api/config"&&req.method==="GET")return json(200,{publicOrigin:process.env.CORNER_PUBLIC_ORIGIN||""});
      const account=/^\/api\/account\/(me|login|register|logout|history)$/.exec(url.pathname);
      if(account){
        const {accountRoute}=await import("./accounts.mjs");
        const result=await accountRoute({op:account[1],method:req.method,origin:process.env.CORNER_PUBLIC_ORIGIN||"http://"+req.headers.host,requestOrigin:req.headers.origin,cookie:req.headers.cookie,ip:req.socket.remoteAddress,data:req.method==="POST"?await read(req):{}},accountStore);
        if(result.cookie)res.setHeader("Set-Cookie",result.cookie);
        return json(200,result.body);
      }
      const route=/^\/api\/rooms(?:\/([A-F0-9]{8})(?:\/(watch|join|start|action|leave|kick|team|rematch|chat|bot|look))?)?$/.exec(url.pathname);
      if(!route)fail(404,"找不到頁面。");
      const [,code,op]=route;
      if(req.method!==(code&&(!op||op==="watch")?"GET":"POST"))fail(405,"不支援此操作。");
      const data=req.method==="POST"?await read(req):{};
      const response=handle(rooms,{code,op,data,authorization:req.headers.authorization,since:url.searchParams.get("since")});
      json(response.status,response.data);
    }catch(error){if(!res.headersSent)json(error.status||500,{error:error.status?error.message:"連線發生錯誤。"});else res.end();}
  });
  const timer=setInterval(()=>{for(const [code,r] of rooms)if(Date.now()-r.last>6*3600000)rooms.delete(code);},60000);timer.unref();server.on("close",()=>clearInterval(timer));return server.listen(port,host);
}
if(require.main===module)startServer(Number(process.env.PORT)||4173,process.env.HOST||"127.0.0.1");
module.exports={startServer};
