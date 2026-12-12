// Each look is a stable character index plus eight times its outfit tier.
// Only the local owner's wardrobe controls full illustrations. Room members
// get the portrait and the seat remains the authority for colour and actions.
(() => {
  "use strict";
  const $=id=>document.getElementById(id);
  const leads=[
    {file:"mio",name:"澪",role:"潮汐領航員",region:"暮光群島"},
    {file:"luna",name:"露娜",role:"銀霜魔導士",region:"極光雪境"},
    {file:"rhea",name:"蕾雅",role:"赤砂尋寶家",region:"流金沙海"},
    {file:"iris",name:"艾莉絲",role:"飛空艇船長",region:"雲上王城"},
    {file:"faye",name:"菲",role:"林地遊俠",region:"楓谷瀑布"},
    {file:"selene",name:"賽琳",role:"月影魔女",region:"月映星塔"},
    {file:"nora",name:"諾拉",role:"飛艇商人",region:"金帆商港"},
    {file:"rin",name:"凜",role:"夜櫻斥候",region:"櫻燈古城"}
  ];
  const tiers=[
    {file:"voyage",name:"冒險裝",goals:[0,0,0,0,0,0,0,0]},
    {file:"breeze",name:"輕旅裝",goals:[1,2,4,5,7,8,9,11]},
    {file:"prestige",name:"夏日尊爵",goals:[3,6,10,15,12,14,16,18]},
    {file:"maid",name:"女僕裝",goals:[13,17,19,20,21,22,23,24]},
    {file:"bunny",name:"兔女郎",goals:[25,26,27,28,29,30,31,32]},
    {file:"lounge",name:"居家內衣",goals:[33,34,35,36,37,38,39,40]},
    {file:"lace",name:"蕾絲內衣",goals:[41,42,43,44,45,46,47,48]}
  ];
  const goals=tiers.flatMap(t=>t.goals),cap=Math.max(...goals);
  const size=leads.length,idOf=n=>n%size,tierOf=n=>Math.floor(n/size);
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
    if(!allowed(index) || (index>=size && index!==look && node.id!=="outfit-art"))index=valid(index)?idOf(index):0;
    const lead=leads[idOf(index)],tier=tierOf(index);
    const file=lead.file+"-"+tiers[tier].file+".webp";
    if(node.dataset.artwork===file)return;
    node.dataset.artwork=file;
    node.classList.toggle("fashion",tier>=3);
    node.style.setProperty("--scene","url("+file+")");
    node.style.setProperty("--landscape","url("+lead.file+"-voyage.webp)");
  }
  function drawHome(){
    slides.forEach((el,i)=>illustrate(el,look!==null && idOf(look)===i?look:i));
    $("wardrobe-open").querySelector("i").className="crew-face portrait-"+(look??0);
    $("outfit-count").textContent=count+"/"+cap;
    const reward=newUnlock>=0?newUnlock:goals.indexOf(Math.min(count+1,cap));
    $("style-result").querySelector("i").className="crew-face portrait-"+idOf(reward);
    $("result-outfit").textContent=count===cap?"造型全數解鎖":newUnlock>=0?"新造型已解鎖":"下一套造型";
    $("result-goal").textContent=leads[idOf(reward)].name+" · "+tiers[tierOf(reward)].name+" · "+count+" / "+goals[reward];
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
      if(dialog.open)selected=look??0;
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
    badges.forEach((b,i)=>{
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
    button.innerHTML='<i aria-hidden="true" class="crew-face portrait-'+i+'"></i><span>'+lead.name+'</span><small></small>';
    button.onclick=()=>{selected=look!==null && idOf(look)===i?look:i;draw();};
    rosterBox.append(button);
    return button;
  });
  const choices=tiers.map((tier,i)=>{
    const b=$("outfit-template").content.firstElementChild.cloneNode(true);
    b.id="outfit-"+(i===0?"normal":i===2?"special":tier.file);
    b.querySelector("span").textContent=tier.name;
    b.onclick=()=>{if(!b.disabled){selected=idOf(selected)+i*size;draw();}};
    $("outfit-actions").append(b);
    return b;
  });
  for(const button of document.querySelectorAll("[data-wardrobe]")){
    button.onclick=()=>{
      const fromResult=button.id==="style-result";
      const target=goals.indexOf(count+1);
      const current=slides.findIndex(el=>el.classList.contains("current"));
      selected=fromResult && allowed(newUnlock)?newUnlock:fromResult && target>=0?idOf(target):look??Math.max(current,0);
      draw();dialog.showModal();
      badges[idOf(selected)].focus({preventScroll:true});
    };
  }
  const viewer=$("outfit-view"),image=viewer.querySelector("img");
  $("outfit-zoom").onclick=()=>{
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
  window.CQWardrobe={update,roster,illustrate,get equipped(){return look;}};
  drawHome();
})();
