const cacheName="cq-pages-2.4.0-pose3";
const outfitFiles=["voyage","breeze","prestige","maid","bunny","lounge","lace","dance","veil"].flatMap(tier=>
  ["mio","luna","rhea","iris","faye","selene","nora","rin","vera","astra","hana","yuki","claire","kael","lucien","rajin"].map(hero=>hero+"-"+tier+".webp"));
const shell=["./","index.html","game.js","sound.js","companion.css","companion.js","portrait-clips.js","portrait-stage.js","companion-lines.js","voice-cues.js","portrait-motion.js","idle.motion3.json","cheer.motion3.json","hit.motion3.json","bow.motion3.json",...["mio","luna","rhea","iris","faye","selene","nora","rin","vera","astra","hana","yuki","claire","kael","lucien","rajin","tina","marlene"].map(id=>"cq-voice-"+id+".mp3"),"cq-tide.mp3","cq-sail.mp3","cq-orbit.mp3","cq-ember.mp3","cq-effects.mp3","engine.js","policy.js","rl-model.js","arena.js","league-model.js","collection.js","collection.css","skylands.webp","relics.webp","northstar.webp","decks.webp","aurora.webp","compass-back.webp","rooms.js","profile.js","online-api.js","i18n.js","battle.css","style.css","atlas.svg","wardrobe.js","chronicle.js","stories.js","reactions.js",...outfitFiles,"crew.webp","encore.webp","reactions.webp","dancers.webp","veiled.webp","veiled-reactions.webp","cast4.webp","new-reactions.webp","new-veiled.webp","tina-voyage.webp","marlene-voyage.webp","harbor-faces.webp","harbor-idle.webp","manifest.webmanifest","install.js","icon-192.png","icon-512.png"];
self.addEventListener("install",event=>event.waitUntil(caches.open(cacheName).then(c=>c.addAll(shell.map(file=>new Request(new URL(file,self.registration.scope),{cache:"reload"}))))));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("cq-pages-")&&k!==cacheName).map(k=>caches.delete(k))))));
self.addEventListener("fetch",event=>{
  const req=event.request,u=new URL(req.url);
  if(req.method!=="GET"||!u.href.startsWith(self.registration.scope))return;
  const relative=u.pathname.slice(new URL(self.registration.scope).pathname.length);
  if(relative && !shell.includes(relative))return;
  event.respondWith(fetch(req).catch(async()=>{const c=await caches.open(cacheName);return await c.match(relative||"./",{ignoreSearch:true})||Response.error();}));
});
