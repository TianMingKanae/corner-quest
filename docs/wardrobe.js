// Only the local owner's wardrobe controls full illustrations. Room members
// get the portrait and the seat remains the authority for colour and actions.
(() => {
  "use strict";
  const $=id=>document.getElementById(id);
  const leads=[
    {file:"mio",name:"澪",role:"潮汐領航員",region:"暮光群島",style:"gentle"},
    {file:"luna",name:"露娜",role:"銀霜魔導士",region:"極光雪境",style:"gentle"},
    {file:"rhea",name:"蕾雅",role:"赤砂尋寶家",region:"流金沙海",style:"mature"},
    {file:"iris",name:"艾莉絲",role:"飛空艇船長",region:"雲上王城",style:"mature"},
    {file:"faye",name:"菲",role:"林地遊俠",region:"楓谷瀑布",style:"gentle"},
    {file:"selene",name:"賽琳",role:"月影魔女",region:"月映星塔",style:"mature"},
    {file:"nora",name:"諾拉",role:"飛艇商人",region:"金帆商港",style:"mature"},
    {file:"rin",name:"凜",role:"夜櫻斥候",region:"櫻燈古城",style:"gentle"},
    {file:"vera",name:"薇拉",role:"緋紅舞會主人",region:"薔薇宮廷",style:"mature"},
    {file:"astra",name:"艾絲翠",role:"砂海女王",region:"黑曜瀑灣",style:"mature"},
    {file:"hana",name:"花奈",role:"花園調香師",region:"花鏡溫室",style:"gentle"},
    {file:"yuki",name:"雪音",role:"月湖豎琴師",region:"睡蓮水殿",style:"gentle"}
  ];
  const tiers=[
    {file:"voyage",name:"冒險裝",goals:[0,0,0,0,0,0,0,0,0,0,0,0]},
    {file:"breeze",name:"輕旅裝",goals:[1,2,4,5,7,8,9,11,1,3,2,4]},
    {file:"prestige",name:"夏日尊爵",goals:[3,6,10,15,12,14,16,18,5,8,7,10]},
    {file:"maid",name:"女僕裝",goals:[13,17,19,20,21,22,23,24,13,15,17,19]},
    {file:"bunny",name:"兔女郎",goals:[25,26,27,28,29,30,31,32,25,27,29,31]},
    {file:"lounge",name:"居家內衣",goals:[33,34,35,36,37,38,39,40,33,35,37,39]},
    {file:"lace",name:"蕾絲內衣",goals:[41,42,43,44,45,46,47,48,41,43,45,47]}
  ];
  // Look IDs 0..55 were shipped as seven rows of eight. Append four
  // characters per tier without changing a single saved or network ID.
  const indexOfLook=(hero,tier)=>hero<8?tier*8+hero:56+tier*4+hero-8;
  const idOf=look=>look<56?look%8:8+(look-56)%4;
  const tierOf=look=>look<56?Math.floor(look/8):Math.floor((look-56)/4);
  const goals=Array.from({length:leads.length*tiers.length},(_,i)=>tiers[tierOf(i)].goals[idOf(i)]);
  const cap=Math.max(...goals);
  const atGoal=goal=>goals.flatMap((g,i)=>g===goal?[i]:[]);
  const moods=["idle","loot","hurt","win","loss"];
  const filters=[...document.querySelectorAll("[data-style-filter]")];
  const expressions=[...document.querySelectorAll("#expression-row button")];
  let filter="all",mood="idle";
  function faceClass(look,type="idle"){
    return "portrait-"+look+(type==="idle"?"":" reaction hero-"+idOf(look)+" mood-"+type);
  }
  function preview(type){
    mood=type;
    const zoom=$("expression-preview");
    zoom.hidden=mood==="idle";
    zoom.className="crew-face "+faceClass(selected,mood);
    expressions.forEach((btn,i)=>{
      btn.setAttribute("aria-pressed",String(mood===moods[i]));
      btn.querySelector("i").className="crew-face "+faceClass(selected,moods[i]);
    });
  }
  const defaults=[0,4,5,3,2,1,6,7];
  const dialog=$("wardrobe"),slides=[...document.querySelectorAll(".panorama i")];
  const rosterBox=$("outfit-roster"),apply=$("outfit-apply");
  let count=0,owner,look=null,selected=0,newUnlock=-1;
  const valid=n=>Number.isInteger(n) && n>=0 && n<goals.length;
  const allowed=n=>valid(n) && count>=goals[n];
  function get(key,fallback=null){
    try{return JSON.parse(localStorage.getItem(key))??fallback;}catch{return fallback;}
  }
  function put(key,data){
    try{localStorage.setItem(key,JSON.stringify(data));}catch{}
  }
  function guestCount(history){
    const key="cq-earned-guest",saved=get(key,[]);
    const earned=new Set(Array.isArray(saved)?saved.filter(id=>typeof id==="string"):[]);
    for(const row of history){
      if(earned.size>=cap)break;
      if(row?.id && (row.status==="ended" || row.status==="draw"))earned.add(row.id);
    }
    if(earned.size!==saved.length)put(key,[...earned].slice(0,cap));
    return Math.min(cap,earned.size);
  }
  function roster(players,local=false){
    const bySeat=[],taken=new Set();
    for(const p of players){
      const seat=p.seat??p.id;
      const choice=local?(seat===0?look:null):p.look;
      if(valid(choice)){
        bySeat[seat]=choice;
        taken.add(idOf(choice));
      }
    }
    for(const p of players){
      const seat=p.seat??p.id;
      if(bySeat[seat]!=null)continue;
      const preferred=defaults[seat];
      if(!taken.has(preferred)){bySeat[seat]=preferred;taken.add(preferred);}
    }
    for(const p of players){
      const seat=p.seat??p.id;
      if(bySeat[seat]!=null)continue;
      const available=defaults.find(i=>!taken.has(i));
      bySeat[seat]=available;
      taken.add(available);
    }
    return bySeat;
  }
  function illustrate(node,index){
    if(!allowed(index) || (tierOf(index)>0 && index!==look && node.id!=="outfit-art"))index=valid(index)?indexOfLook(idOf(index),0):0;
    const lead=leads[idOf(index)],tier=tierOf(index);
    const file=lead.file+"-"+tiers[tier].file+".webp";
    if(node.dataset.artwork===file)return;
    node.dataset.artwork=file;
    node.classList.toggle("fashion",tier>=3);
    node.style.setProperty("--scene","url("+file+")");
    node.style.setProperty("--landscape","url("+lead.file+"-voyage.webp)");
  }
  function drawHome(){
    slides.forEach((el,i)=>illustrate(el,look!==null && idOf(look)===i?look:indexOfLook(i,0)));
    $("wardrobe-open").querySelector("i").className="crew-face portrait-"+(look??0);
    $("outfit-count").textContent=count+"/"+cap;
    const batch=atGoal(newUnlock>=0?count:Math.min(count+1,cap));
    const reward=batch[0];
    $("style-result").querySelector("i").className="crew-face portrait-"+indexOfLook(idOf(reward),0);
    $("result-outfit").textContent=count===cap?"造型全數解鎖":newUnlock>=0?"新造型已解鎖":"下一套造型";
    $("result-goal").textContent=batch.map(key=>window.CQLang.t(leads[idOf(key)].name)+" · "+window.CQLang.t(tiers[tierOf(key)].name)).join("  /  ")+"  ("+count+" / "+goals[reward]+")";
    $("style-result").classList.toggle("earned",newUnlock>=0);
  }
  function update(name,history,completed){
    const identity=name?"user-"+name:"guest",previous=count,priorLook=look;
    count=name?Math.max(0,Math.min(cap,Number(completed)||0)):guestCount(history);
    if(identity!==owner){
      if($("outfit-view").open)$("outfit-view").close();
      owner=identity;newUnlock=-1;
      const saved=get("cq-look-"+identity);
      look=allowed(saved)?saved:null;
      if(dialog.open){filter="all";mood="idle";selected=look??0;}
    }else if(count>previous){
      newUnlock=goals.indexOf(count);
    }else if(history[0]?.status==="playing" || count<previous){
      newUnlock=-1;
    }
    if(!allowed(look))look=null;
    drawHome();
    if(dialog.open)draw();
    if(priorLook!==look){
      if(look!==null)window.dispatchEvent(new CustomEvent("cq-scene",{detail:idOf(look)}));
      window.dispatchEvent(new Event("cq-look"));
    }
  }
  function draw(){
    if(!allowed(selected))selected=0;
    const id=idOf(selected),lead=leads[id],tier=tierOf(selected);
    illustrate($("outfit-art"),selected);
    $("outfit-region").textContent=lead.region;
    $("outfit-name").textContent=lead.name;
    $("outfit-role").textContent=lead.role;
    $("outfit-label").textContent=tiers[tier].name;
    preview(mood);
    filters.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.styleFilter===filter)));
    badges.forEach((b,i)=>{
      b.hidden=filter!=="all" && leads[i].style!==filter;
      b.setAttribute("aria-pressed",String(i===id));
      b.classList.toggle("is-equipped",look!==null && idOf(look)===i);
      b.querySelector("small").textContent=tiers.filter(t=>count>=t.goals[i]).length+"/"+tiers.length;
    });
    const next=tiers.find(t=>t.goals[id]>count);
    choices.forEach((b,i)=>{
      const target=tiers[i].goals[id];
      b.disabled=target>count;
      b.setAttribute("aria-pressed",String(tier===i));
      b.querySelector("small").textContent=b.disabled?target:i===tier?"✓":"";
      b.classList.toggle("is-next",next===tiers[i]);
    });
    const goal=(next??tiers.at(-1)).goals[id];
    $("outfit-message").textContent=next?"再完成 "+(goal-count)+" 場解鎖":"造型全數解鎖";
    $("outfit-next").textContent=next?.name||"";
    $("outfit-tally").textContent=Math.min(count,goal)+" / "+goal;
    $("outfit-bar").max=goal;
    $("outfit-bar").value=Math.min(count,goal);
    apply.disabled=owner===undefined || look===selected;
    apply.textContent=look===selected?"已穿戴":"套用造型";
    $("outfit-reset").disabled=look===null;
  }
  function equip(index){
    if(owner===undefined || (index!==null && !allowed(index)))return;
    look=index;
    put("cq-look-"+owner,look);
    drawHome();
    if(look!==null)window.dispatchEvent(new CustomEvent("cq-scene",{detail:idOf(look)}));
    dialog.close();
    window.dispatchEvent(new Event("cq-look"));
  }
  const badges=leads.map((lead,i)=>{
    const button=document.createElement("button");
    button.type="button";
    button.innerHTML='<i aria-hidden="true" class="crew-face portrait-'+indexOfLook(i,0)+'"></i><span>'+lead.name+'</span><small></small>';
    button.onclick=()=>{selected=look!==null && idOf(look)===i?look:indexOfLook(i,0);draw();};
    rosterBox.append(button);
    return button;
  });
  const choices=tiers.map((tier,i)=>{
    const b=$("outfit-template").content.firstElementChild.cloneNode(true);
    b.id="outfit-"+(i===0?"normal":i===2?"special":tier.file);
    b.querySelector("span").textContent=tier.name;
    b.onclick=()=>{if(!b.disabled){selected=indexOfLook(idOf(selected),i);mood="idle";draw();}};
    $("outfit-actions").append(b);
    return b;
  });
  for(const b of filters)b.onclick=()=>{
    filter=b.dataset.styleFilter;
    if(filter!=="all" && filter!==leads[idOf(selected)].style){
      const first=leads.findIndex(lead=>lead.style===filter);
      selected=indexOfLook(first,0);
    }
    draw();
  };
  expressions.forEach((b,i)=>b.onclick=()=>preview(moods[i]===mood?"idle":moods[i]));
  for(const button of document.querySelectorAll("[data-wardrobe]")){
    button.onclick=()=>{
      const fromResult=button.id==="style-result";
      filter="all";mood="idle";
      const target=goals.indexOf(count+1);
      const current=slides.findIndex(el=>el.classList.contains("current"));
      selected=fromResult && allowed(newUnlock)?newUnlock:fromResult && target>=0?indexOfLook(idOf(target),0):look??indexOfLook(Math.max(current,0),0);
      draw();dialog.showModal();
      badges[idOf(selected)].focus({preventScroll:true});
    };
  }
  const viewer=$("outfit-view"),image=viewer.querySelector("img");
  $("outfit-zoom").onclick=()=>{
    if(mood!=="idle"){preview("idle");return;}
    if(!allowed(selected))return;
    image.src=$("outfit-art").dataset.artwork;
    image.alt=$("outfit-name").textContent+" · "+$("outfit-label").textContent;
    viewer.showModal();
  };
  viewer.onclick=()=>viewer.close();
  viewer.onclose=()=>image.removeAttribute("src");
  $("wardrobe-close").onclick=()=>dialog.close();
  apply.onclick=()=>equip(selected);
  $("outfit-reset").onclick=()=>equip(null);
  window.CQWardrobe={update,roster,illustrate,faceClass,get equipped(){return look;}};
  drawHome();
})();
