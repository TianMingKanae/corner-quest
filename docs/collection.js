// Artwork choices are local to the viewer, including spectators.
(() => {
  "use strict";
  const $=id=>document.getElementById(id);
  const keys=[
    "sword","bow","spear","axe","crossbow",
    "wand","dart","ring","hammer","fire",
    "arbalest","longbow","teleport","jump","scan",
    "potion","medkit","bomb","shield","heart",
    "rock","trap","pack","compass","trophy"
  ];
  // Pixel centres on the 800 px atlas. The painted rows are uneven.
  const centers=[
    [87,83],[247,81],[403,82],[568,81],[723,84],
    [88,239],[241,239],[398,238],[569,239],[720,239],
    [84,395],[245,393],[398,392],[557,390],[715,396],
    [82,545],[239,547],[399,544],[558,544],[715,546],
    [77,705],[238,711],[396,704],[550,702],[718,705]
  ];
  function relic(key){
    const index=keys.indexOf(key);
    if(index<0)return "";
    const [x,y]=centers[index];
    const pos=n=>((n-80)/640*100).toFixed(4)+"%";
    return `<span aria-hidden="true" class="relic" style="background-position:${pos(x)} ${pos(y)}"></span>`;
  }
  const levels={easy:"簡單",normal:"一般",hard:"困難",expert:"非常困難",classic:"經典電腦",rl:"強化學習 RL"};
  window.CQArt={relic,level:id=>Object.hasOwn(levels,id)?levels[id]:"電腦"};
  for(const picker of document.querySelectorAll(".strategy-choice select")){
    function stars(){
      picker.parentElement.querySelectorAll("b").forEach((gem,i)=>gem.classList.toggle("lit",i<=picker.selectedIndex));
    }
    picker.addEventListener("change",stars);
    stars();
  }
  function read(key){
    try{return localStorage.getItem(key);}catch{return null;}
  }
  function write(key,value){
    try{localStorage.setItem(key,value);}catch{}
  }
  const deck=$("deck-dialog");
  const samples=[...deck.querySelectorAll("[data-back]")];
  function apply(index){
    if(!samples[index])index=0;
    document.documentElement.dataset.deck=String(index);
    samples.forEach((b,i)=>b.setAttribute("aria-pressed",String(i===index)));
  }
  apply(Number(read("cq-deck")));
  samples.forEach((b,i)=>b.onclick=()=>{apply(i);write("cq-deck",i);});
  $("appearance").onclick=()=>{
    deck.showModal();
    deck.querySelector('[aria-pressed="true"]').focus({preventScroll:true});
  };
  $("deck-close").onclick=$("deck-done").onclick=()=>deck.close();
  window.addEventListener("storage",e=>{if(e.key==="cq-deck")apply(Number(e.newValue));});

  const slides=document.querySelectorAll(".panorama i");
  const markers=[...document.querySelectorAll("[data-slide]")];
  const toggle=$("cycle-scene"),home=$("landing");
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  let scene=Number(read("cq-scene"))||0;
  if(!markers[scene])scene=0;
  let paused=reduced.matches||read("cq-cycle")==="off";
  let timer,order=markers.map((_,i)=>i);
  function schedule(){
    clearTimeout(timer);
    if(order.length<2||paused||home.hidden||document.hidden||document.querySelector("dialog[open]"))return;
    timer=setTimeout(()=>select(order[(order.indexOf(scene)+1)%order.length]),6000);
  }
  function select(index){
    scene=index;
    markers.forEach((button,i)=>{
      button.setAttribute("aria-pressed",String(i===scene));
      slides[i].classList.toggle("current",i===scene);
    });
    $("scene-title").textContent=markers[scene].getAttribute("aria-label");
    schedule();
  }
  function playback(){
    toggle.textContent=paused?"▶":"Ⅱ";
    const label=paused?"播放輪播":"暫停輪播";
    toggle.setAttribute("aria-label",label);
    toggle.title=label;
    schedule();
  }
  markers.forEach((button,i)=>button.onclick=()=>{
    select(i);
    write("cq-scene",scene);
  });
  toggle.onclick=()=>{
    paused=!paused;
    write("cq-cycle",paused?"off":"on");
    write("cq-scene",scene);
    playback();
  };
  reduced.addEventListener("change",()=>{
    paused=reduced.matches||read("cq-cycle")==="off";
    playback();
  });
  document.addEventListener("visibilitychange",schedule);
  const visible=new MutationObserver(schedule);
  visible.observe(home,{attributes:true,attributeFilter:["hidden"]});
  for(const modal of document.querySelectorAll("dialog"))visible.observe(modal,{attributes:true,attributeFilter:["open"]});
  const locale=new MutationObserver(()=>{ $("scene-title").textContent=markers[scene].getAttribute("aria-label"); });
  for(const marker of markers)locale.observe(marker,{attributes:true,attributeFilter:["aria-label"]});
  window.addEventListener("cq-scene",event=>{
    const index=event.detail;
    if(!order.includes(index))return;
    select(index);write("cq-scene",index);
  });
  window.CQScenes={update(ids){
    if(order.join()===ids.join())return;
    order=ids.slice();
    markers.forEach((marker,i)=>{
      const position=order.indexOf(i);
      marker.hidden=slides[i].hidden=position<0;
      marker.style.order=position;
    });
    toggle.hidden=order.length===1;
    select(order.includes(scene)?scene:order[0]);
  },get current(){return scene;}};
  select(scene);
  playback();
})();
