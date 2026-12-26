// Only the local owner's wardrobe controls full illustrations. Room members
// get the portrait and the seat remains the authority for colour and actions.
(() => {
  "use strict";
  const $=id=>document.getElementById(id);
  const leads=[
    {file:"mio",name:"澪",role:"潮汐領航員",region:"暮光群島",style:"women"},
    {file:"luna",name:"露娜",role:"銀霜魔導士",region:"極光雪境",style:"women"},
    {file:"rhea",name:"蕾雅",role:"赤砂尋寶家",region:"流金沙海",style:"women"},
    {file:"iris",name:"艾莉絲",role:"飛空艇船長",region:"雲上王城",style:"women"},
    {file:"faye",name:"菲",role:"林地遊俠",region:"楓谷瀑布",style:"women"},
    {file:"selene",name:"賽琳",role:"月影魔女",region:"月映星塔",style:"women"},
    {file:"nora",name:"諾拉",role:"飛艇商人",region:"金帆商港",style:"women"},
    {file:"rin",name:"凜",role:"夜櫻斥候",region:"櫻燈古城",style:"women"},
    {file:"vera",name:"薇拉",role:"緋紅舞會主人",region:"薔薇宮廷",style:"women"},
    {file:"astra",name:"艾絲翠",role:"砂海女王",region:"黑曜瀑灣",style:"women"},
    {file:"hana",name:"花奈",role:"花園調香師",region:"花鏡溫室",style:"women"},
    {file:"yuki",name:"雪音",role:"月湖豎琴師",region:"睡蓮水殿",style:"women"},
    {"file":"claire","name":"克萊兒","role":"星圖研究生","region":"鐘樓學院","style":"women"},
    {"file":"kael","name":"凱爾","role":"赤帆艦長","region":"赤帆船塢","style":"men"},
    {"file":"lucien","name":"路西安","role":"白夜醫師","region":"白夜行館","style":"men"},
    {"file":"rajin","name":"雷真","role":"雷鳴拳師","region":"雷鳴競技場","style":"men"},
    {file:"tina",name:"緹娜",role:"鐘錶修復師",region:"鐘樓學院",style:"women"},
    {file:"marlene",name:"瑪蓮",role:"燈塔守望長",region:"暮光群島",style:"women"},
    {file:"shion",name:"紫苑",role:"檔案魔導士",region:"星墨書庫",style:"women"},
    {file:"kohaku",name:"琥珀",role:"飛行信使",region:"赤帆驛站",style:"women"},
    {file:"pip",name:"皮皮",role:"游泳社製圖員",region:"蒲公英大學",style:"women"},
    {file:"brinna",name:"布琳娜",role:"矮人鎖匠",region:"晶礦城",style:"women"},
    {"file":"sana","name":"紗奈","role":"鹿靈引路人","region":"霧杉森","style":"women"},
    {"file":"elio","name":"伊里歐","role":"翼族修帆師","region":"雲上王城","style":"men"},
    {"file":"lyra","name":"璃珞","role":"潮汐譯者","region":"睡蓮水殿","style":"women"},
    {"file":"zarek","name":"札雷克","role":"龍裔鍛星師","region":"晶礦城","style":"men"}
  ];
  const tiers=[
    {file:"voyage",name:"冒險裝",goals:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]},
    {file:"breeze",name:"輕旅裝",goals:[1,2,4,5,7,8,9,11,1,3,2,4,2,3,5,6]},
    {file:"prestige",name:"夏日尊爵",goals:[3,6,10,15,12,14,16,18,5,8,7,10,6,8,10,12]},
    {file:"maid",name:"女僕裝",goals:[13,17,19,20,21,22,23,24,13,15,17,19,14,16,18,20]},
    {file:"bunny",name:"兔女郎",goals:[25,26,27,28,29,30,31,32,25,27,29,31,25,27,29,31]},
    {file:"lounge",name:"居家內衣",goals:[33,34,35,36,37,38,39,40,33,35,37,39,34,35,36,38]},
    {file:"lace",name:"蕾絲內衣",goals:[41,42,43,44,45,46,47,48,41,43,45,47,42,44,46,48]},
    {file:"dance",name:"星砂舞姬",goals:[34,35,36,37,38,39,40,41,42,32,43,33,32,34,37,40]}
  ];
  // IDs are persisted on devices and sent with room snapshots. Existing
  // ranges are immutable, so append new collections after the last range.
  tiers.push({file:"gala",name:"星夜晚宴",goals:{16:14,17:17}},
    {file:"festival",name:"夏祭浴衣",goals:{16:22,17:24,18:26,19:28}},
    {file:"silk",name:"月下薄紗",goals:[28,30,31,32,33,34,35,37,38,39,40,41,36,42,43,44,29,45,47,46,48],
      titles:["潮聲微光","霜華落肩","焰砂流金","晴空儀仗","楓影回眸","弦月幻舞","蜜金商路","夜櫻流影","紅薔薇之吻","日輪金環","花露初綻","月湖琴音","星圖圓舞曲","赤帆夜航","白夜銀潮","雷光紫電","琥珀時光","遠洋燈火","翡翠星簾","驕陽迴旋","星海航圖"]},
    {file:"regatta",name:"港灣夜宴",goals:{8:16,9:24,17:32,18:40},
      titles:{8:"緋紅海盜",9:"潮汐金冠",17:"午夜提督",18:"蝕月星紗"}});
  tiers.push(
    {file:"frost",name:"雪境遠征",encore:true,goals:leads.map((_,hero)=>1+hero%5)},
    {file:"bistro",name:"港邊喫茶",encore:true,goals:leads.map((_,hero)=>6+hero%12)},
    {file:"aegis",name:"星辰守衛",encore:true,goals:leads.map((_,hero)=>19+hero%22)}
  );
  const looks=[],ids=tiers.map(()=>[]);
  function register(firstHero,lastHero,firstTier,lastTier){
    for(let tier=firstTier;tier<lastTier;tier++){
      for(let hero=firstHero;hero<lastHero;hero++){
        ids[tier][hero]=looks.length;
        looks.push({hero,tier,goal:tiers[tier].goals[hero]});
      }
    }
  }
  register(0,8,0,7);      // 0..55
  register(8,12,0,7);     // 56..83
  register(0,12,7,8);     // 84..95
  const indexOfLook=(hero,tier)=>ids[tier][hero];
  // Veils are a visual variant of the same unlocked dancer costume.
  const veilStart=looks.length;
  const veils=[];
  function registerVeils(first,end){
    for(let hero=first;hero<end;hero++){
      const plain=indexOfLook(hero,7);
      veils[hero]=looks.length;
      looks.push({...looks[plain],plain});
    }
  }
  registerVeils(0,12);   // 96..107
  register(12,16,0,8);   // 108..139
  registerVeils(12,16);  // 140..143
  tiers[0].goals.push(0,0);
  register(16,18,0,1); // 144..145, standalone characters
  tiers[0].goals.push(0,0);
  tiers[1].goals.push(3,5,2,4);
  register(18,20,0,1); // 146..147
  register(16,20,1,2); // 148..151
  register(16,18,8,9); // 152..153
  register(16,20,9,10); // 154..157
  // Preserve every pre-atelier ID and give each cast member a complete row.
  Object.assign(tiers[8].goals,[12,14,16,18,20,22,24,26,13,15,17,19,21,23,25,27,14,17,20,23,19]);
  Object.assign(tiers[9].goals,[22,24,26,28,30,32,34,36,23,25,27,29,31,33,35,37,22,24,26,28,27]);
  for(let i=0;i<8;i++)tiers[i].goals[20]=[0,2,5,9,13,16,22,25][i];
  [[7,10,13,16],[14,18,21,24],[26,28,30,32],[34,36,38,40],[42,44,46,48],[33,36,39,42]]
    .forEach((row,t)=>row.forEach((n,h)=>tiers[t+2].goals[h+16]=n));
  register(0,16,8,10);
  register(16,20,2,8);
  registerVeils(16,20);
  register(18,20,8,9);
  register(20,21,0,10);
  registerVeils(20,21);
  register(0,21,10,11);  // 231..251, one moonlit look per hero
  register(8,10,11,12);  // 252..253
  register(17,19,11,12); // 254..255
  [0,2,5,1,10,13,17,21,25,31,39].forEach((goal,i)=>tiers[i].goals[21]=goal);
  tiers[10].titles[21]="翠晶星幕";
  register(21,22,0,11);  // 256..266
  registerVeils(21,22);  // 267
  register(0,22,12,15);  // 268..333, three 22-person collections
  // Crosswind arrivals retain the original 334 IDs, including all variants.
  tiers[10].titles.push("森鈴星軌","銀翼裁月","潮音銀河","爐火流星");
  [0,3,6,12,15,19,23,26,31,34,42].forEach((goal,tier)=>{
    for(let hero=22;hero<26;hero++)tiers[tier].goals[hero]=goal;
  });
  register(22,26,0,1);    // 334..337
  register(22,26,12,15);  // 338..349
  register(22,26,1,11);   // 350..389
  registerVeils(22,26);   // 390..393
  const scout=["見習探險服","青蛙雨衣","泳隊訓練服","烘焙圍裙","兔耳連帽衫","雲朵睡衣","觀星斗篷","沙漠探險服","星空洋裝","向日葵浴衣"];
  const coveredLook=look=>looks[look]?.plain!=null;
  const unveiled=look=>looks[look]?.plain??look;
  function tierName(id,tier){
    if(tiers[tier].titles||tiers[tier].encore)return tiers[tier].name;
    if(id>=22){
      if(tier===4)return "兔耳魔術師";
      if(tier===3&&leads[id].style==="men")return "管家裝";
      if(tier===6&&leads[id].style==="men")return "晚宴禮服";
      if(tier===1)return tiers[tier].name;
    }
    if(id===21)return ["鎖匠旅裝","地圖尋路","競泳連身泳裝","晶礦工坊","雪兔信差","雲朵睡衣","霜晶斗篷","砂海旅裝","紅寶石晚宴","藤花浴衣"][tier];
    if(id===20)return scout[tier];
    if(id>=16 && tier===1)return ["黃銅巡禮","海風船長","百合行旅","白帆儀仗"][id-16];
    if(id===12 && tier===2)return "夏日競泳";
    if(id>=12 && id<16 && tier===4)return "兔耳魔術師";
    if(id>=12 && tier===5)return "居家服";
    if(id>=16 && tier===6)return "蕾絲禮服";
    if(id>=12 && tier===6)return "晚宴禮服";
    if(id>=13 && id<16 && tier===3)return "管家裝";
    if(id>=13 && tier===7)return "星砂舞者";
    return tiers[tier].name;
  }
  const idOf=look=>looks[unveiled(look)].hero,tierOf=look=>looks[unveiled(look)].tier;
  const goals=looks.map(look=>look.goal);
  const cap=Math.max(...goals);
  const atGoal=goal=>goals.flatMap((g,i)=>g===goal&&!coveredLook(i)?[i]:[]);
  const moods=["idle","loot","hurt","win","loss"];
  const valid=n=>Number.isInteger(n) && n>=0 && n<looks.length;
  const eligible=(n,completed)=>valid(n) && completed>=goals[unveiled(n)];
  // Keep saved IDs and filenames stable while refreshing cached illustrations.
  const artUrl=file=>file+(/-(frost|bistro|aegis)\.webp$/.test(file)?"?v=enc1":file==="brinna-silk.webp"?"?v=echo1":"?v=lens2");
  // Direction belongs to the outfit. Reflect the finished figure, never the
  // head or eyes alone. The matching veil shares its base pose.
  // Preserve the original direction of kimono collars and printed cards.
  const leftFacing=new Set([
    0,2,4,6,9,11,13,15,16,18,21,22,23,24,25,27,29,31,
    36,42,49,52,53,56,58,59,65,68,69,70,71,76,85,89,90,91,
    92,93,94,109,111,112,114,117,118,119,120,122,123,130,133,136,145,148,
    150,153,158,160,161,167,169,170,173,192,194,195,197,202,203,204,205,210,
    211,212,218,219,221,228,231,233,235,239,241,242,243,244,245,246,256,
    268,270,272,274,276,278,280,282,284,286,289,
    291,293,295,299,301,303,305,307,309,310,
    313,314,315,316,317,320,323,324,325,328,330,333,334,337,339,340,341,346,348,351,352,354,357,359,360,362,365,367,368,370,373,375,376,378,381,387,388
  ]);
  const reflected=look=>leftFacing.has(unveiled(look));
  function artwork(index){
    const tier=tiers[tierOf(index)];
    if(tier.encore)return leads[idOf(index)].file+"-"+tier.file+".webp";
    if(idOf(index)===21)return "brinna-"+(coveredLook(index)?"scarf":["voyage","breeze","dive","smith","rabbit","sleep","winter","sand","gala","festival","silk"][tierOf(index)])+".webp";
    if(idOf(index)===20&&!tier.titles)return "pip-"+(coveredLook(index)?"scarf":["voyage","rain","camp","bakery","hoodie","cloud","stargazer","desert","stars","festival"][tierOf(index)])+".webp";
    return leads[idOf(index)].file+"-"+(coveredLook(index)?"veil":tier.file)+".webp";
  }
  if(typeof module!=="undefined" && module.exports){
    module.exports={reflected,leads,tiers,goals,cap,idOf,tierOf,indexOfLook,eligible,artwork,faceClass,atGoal,veilStart,veils,readHome};
    return;
  }
  function readHome(data,battle,completed){
    const saved=leads.map((_,i)=>{
      const key=data?.outfits?.[i];
      if(eligible(key,completed)&&idOf(key)===i)return key;
      return eligible(battle,completed)&&idOf(battle)===i?battle:indexOfLook(i,0);
    });
    const order=[...new Set(Array.isArray(data?.order)?data.order:[])]
      .filter(i=>Number.isInteger(i)&&i>=0&&i<leads.length).slice(0,8);
    const fixed=order.length>0&&data.fixed===true;
    if(!order.length){
      for(let i=0;i<8;i++)order.push(i);
      if(eligible(battle,completed)&&!order.includes(idOf(battle)))order[7]=idOf(battle);
    }
    return {outfits:saved,order,fixed};
  }
  const filters=[...document.querySelectorAll("[data-style-filter]")];
  const expressions=[...document.querySelectorAll("#expression-row button")];
  let filter="women",mood="idle";
  function faceClass(look,type="idle"){
    return faceSprite(look,type)+(reflected(look)?" reflected":"");
  }
  function faceSprite(look,type){
    if(!valid(look))return "portrait-0";
    // The animated preview supplies its own expression frames. While they
    // decode, keep the selected costume on the swatch and the board.
    if(idOf(look)>=22||tiers[tierOf(look)].encore)return "portrait-"+look;
    if(coveredLook(look)&&idOf(look)>=16)return "portrait-"+look+" veiled";
    if(idOf(look)===21)return "portrait-"+({loot:260,hurt:262,win:264,loss:265}[type]??look);
    if(idOf(look)===20&&type!=="hurt")return "portrait-"+(type==="idle"?look:({loot:229,win:225,loss:226})[type]??look);
    return "portrait-"+look+(coveredLook(look)?" veiled":"")+(type==="idle"?"":" reaction hero-"+idOf(look)+" mood-"+type);
  }
  let faceRequest=0;
  function renderFaces(look,type){
    const request=++faceRequest;
    const slots=expressions.map(b=>b.querySelector("i"));
    const large=$("expression-preview");
    for(const node of [...slots,large])node.replaceChildren();
    window.CQPortraitStage?.faces(look).then(frames=>{
      if(!frames||request!==faceRequest)return;
      slots.forEach((slot,i)=>slot.replaceChildren(frames[moods[i]]));
      if(type!=="idle"){
        const canvas=document.createElement("canvas"),frame=frames[type];
        canvas.width=frame.width;canvas.height=frame.height;
        canvas.getContext("2d").drawImage(frame,0,0);
        large.replaceChildren(canvas);
      }
    }).catch(()=>{}); // Retain the square thumbnails if the illustration is offline.
  }
  function preview(type){
    mood=type;
    const line=$("outfit-quote");
    const lines={
      12:["這題還要想？我都算完兩種解法了。","才、才沒有很開心。再來一個嘛！","偷襲學姊？這科你等著重修吧。","猜我讓了你幾步？嘻，零步。","剛才是示範錯誤解法。再一局！"],
      16:["給我半拍。整座城都能準時。","這個齒距，漂亮！","嘶，發條咬人。","分秒不差。","倒撥一格行不行？"],
      17:["我守著燈，你放心出航。","留一份給晚歸的人。","沒事，船還穩。","都回來了。這才叫贏。","先清點人數，再談輸贏。"]
    };
    lines[18]=["這一頁，交給你。","夾在書裡正合適。","啊，紙割到手了。","把你的名字寫在這裡吧。","這一頁，先折起來。"];
    lines[19]=["飛行郵班，今天也準時！","寄件人是誰呀？","哎呀，亂流！","最後一封也送到了！","抱歉，今天得迫降了。"];
    lines[20]=["才不是特地畫給你的。","才、才沒有很高興啦！","不用扶我……等我一下就好。","哼，這點程度當然難不倒我！","再比一次，這次不算！"];
    lines[21]=["三百年的手藝。要計時嗎？","咔噠！比你快吧？","痛！可別刮到我的鑰匙。","哼，說好輸的人請客喔。","再來！剛才只是暖身。"];
    const actor=idOf(selected),book=window.CQCompanionLines;
    if(actor>=22&&book){
      const lang=Math.max(0,book.locale.indexOf(document.documentElement.lang));
      lines[actor]=moods.map(m=>(m==="idle"?book.start[actor]:book.cues[actor][m])[lang]);
    }
    line.hidden=!lines[idOf(selected)];
    line.textContent=lines[idOf(selected)]?.[moods.indexOf(mood)]||"";
    const zoom=$("expression-preview");
    zoom.hidden=mood==="idle";
    zoom.className="crew-face "+faceClass(selected,mood);
    renderFaces(selected,type);
    syncMotion();
    expressions.forEach((btn,i)=>{
      btn.setAttribute("aria-pressed",String(mood===moods[i]));
      btn.querySelector("i").className="crew-face "+faceClass(selected,moods[i]);
    });
  }
  const defaults=[0,4,5,3,2,1,6,7];
  const dialog=$("wardrobe"),slides=[...document.querySelectorAll(".panorama i")];
  const rosterBox=$("outfit-roster"),apply=$("outfit-apply");
  let count=0,owner,look=null,selected=0,newUnlock=-1;
  let home=readHome(null,null,0),draft=[];
  const allowed=n=>eligible(n,count);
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
    if(!allowed(index) || (tierOf(index)>0 && index!==look && node.id!=="outfit-art" && node.id!=="story-art" && !slides.includes(node)))index=valid(index)?indexOfLook(idOf(index),0):0;
    const lead=leads[idOf(index)],tier=tierOf(index);
    const file=artwork(index);
    if(node.dataset.artwork===file)return;
    node.dataset.look=String(index);
    node.dataset.artwork=file;
    const locksmith=idOf(index)===21&&!tiers[tier].encore;
    const portrait=!locksmith&&!tiers[tier].titles;
    node.classList.add("lantern");
    node.classList.toggle("reflected",reflected(index));
    node.classList.toggle("voyage",portrait);
    node.classList.toggle("brinna",locksmith);
    node.classList.toggle("moonlit",!!tiers[tier].titles);
    node.style.setProperty("--scene","url("+artUrl(file)+")");
    const landscape=lead.file==="brinna"?"skylands.webp":lead.file+"-horizon.webp";
    node.style.setProperty("--landscape","url("+artUrl(landscape)+")");
  }
  function drawHome(){
    slides.forEach((el,i)=>illustrate(el,home.outfits[i]));
    window.CQScenes.update(home.order);
    $("cast-total").textContent=home.order.length+"/8";
    $("home-cast").disabled=$("home-stories").disabled=owner===undefined;
    $("wardrobe-open").querySelector("i").className="crew-face "+faceClass(look??0);
    $("outfit-count").textContent=count+"/"+cap;
    const batch=atGoal(newUnlock>=0?count:Math.min(count+1,cap));
    const reward=batch[0];
    $("style-result").querySelector("i").className="crew-face "+faceClass(indexOfLook(idOf(reward),0));
    $("result-outfit").textContent=count===cap?"造型全數解鎖":newUnlock>=0?"新造型已解鎖":"下一套造型";
    $("result-goal").textContent=batch.map(key=>window.CQLang.t(leads[idOf(key)].name)+" · "+window.CQLang.t(tierName(idOf(key),tierOf(key)))).join("  /  ")+"  ("+count+" / "+goals[reward]+")";
    $("style-result").classList.toggle("earned",newUnlock>=0);
    window.CQChronicle?.showReward(newUnlock>=0?count:0);
  }
  function update(name,history,completed){
    const identity=name?"user-"+name:"guest",previous=count,priorLook=look;
    const changed=identity!==owner,initializing=owner===undefined;
    count=name?Math.max(0,Math.min(cap,Math.trunc(Number(completed)||0))):guestCount(history);
    if(changed){
      if($("outfit-view").open)$("outfit-view").close();
      owner=identity;newUnlock=-1;
      const saved=get("cq-look-"+identity);
      look=allowed(saved)?saved:null;
      home=readHome(get("cq-home-"+identity),look,count);
      if($("cast-dialog").open)$("cast-dialog").close();
      if($("chronicle").open)$("chronicle").close();
      // The account request can finish after the user has already picked a
      // character. Keep that preview on first load, reset only on sign-in changes.
      if(dialog.open){
        if(initializing)selected=home.outfits[idOf(selected)];
        else {mood="idle";selected=look??0;filter=leads[idOf(selected)].style;}
      }
    }else if(count>previous){
      newUnlock=atGoal(count).at(-1)??-1;
    }else if(history[0]?.status==="playing" || count<previous){
      newUnlock=-1;
    }
    if(!allowed(look))look=null;
    if(count<previous&&viewer.open)viewer.close();
    if(count<previous)home=readHome(home,look,count);
    drawHome();
    if(dialog.open)draw();
    if(priorLook!==look){
      if(look!==null&&!home.fixed)window.dispatchEvent(new CustomEvent("cq-scene",{detail:idOf(look)}));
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
    $("outfit-label").textContent=outfitLabel(selected);
    const covered=coveredLook(selected);
    $("veil-toggle").hidden=tiers[tier].file!=="dance";
    $("veil-toggle").setAttribute("aria-pressed",String(covered));
    $("veil-toggle").querySelector("span").textContent=(id===20 || id===21)?(covered?"放下圍巾":"拉起圍巾"):covered?"摘面紗":"戴面紗";
    preview(mood);
    filters.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.styleFilter===filter)));
    rosterBox.dataset.group=filter;
    badges.forEach((b,i)=>{
      b.hidden=leads[i].style!==filter;
      b.setAttribute("aria-pressed",String(i===id));
      b.classList.toggle("is-equipped",look!==null && idOf(look)===i);
      b.querySelector("i").className="crew-face "+faceClass(i===id?selected:home.outfits[i]);
      b.querySelector("small").textContent=tiers.filter(t=>count>=t.goals[i]).length+"/"+tiers.filter(t=>t.goals[i]!=null).length;
    });
    const progress=tiers.filter(t=>t.goals[id]!=null).sort((a,b)=>a.goals[id]-b.goals[id]);
    const next=progress.find(t=>t.goals[id]>count);
    choices.forEach((b,i)=>{
      const target=tiers[i].goals[id];
      b.hidden=target==null;
      b.disabled=b.hidden||target>count;
      b.querySelector("span").textContent=tierName(id,i);
      if(tiers[i].encore){
        const icon=b.querySelector("i");
        icon.hidden=b.disabled;
        icon.className=b.disabled?"":"crew-face "+faceClass(indexOfLook(id,i));
      }
      b.setAttribute("aria-pressed",String(tier===i));
      b.querySelector("small").textContent=b.disabled?target:i===tier?"✓":"";
      b.classList.toggle("is-next",next===tiers[i]);
    });
    const goal=(next??progress.at(-1)).goals[id];
    $("outfit-message").textContent=next?"再完成 "+(goal-count)+" 場解鎖":"造型全數解鎖";
    $("outfit-next").textContent=next?tierName(id,tiers.indexOf(next)):"";
    $("outfit-tally").textContent=goal?Math.min(count,goal)+" / "+goal:"✓";
    $("outfit-bar").hidden=!goal;
    $("outfit-bar").max=goal||1;
    $("outfit-bar").value=Math.min(count,goal);
    const active=look===selected && home.outfits[id]===selected;
    apply.disabled=owner===undefined || active;
    apply.textContent=active?"出戰中":"套用並出戰";
    $("outfit-lineup").disabled=$("outfit-story").disabled=owner===undefined;
    $("outfit-save").disabled=owner===undefined||home.outfits[id]===selected;
    $("outfit-save").textContent=home.outfits[id]===selected?"已儲存":"儲存造型";
    $("outfit-lineup").textContent=home.order.includes(id)?"首頁名單":"未在首頁名單";
    $("outfit-reset").disabled=look===null;
  }
  function saveOutfit(index){
    const hero=idOf(index);
    home.outfits[hero]=index;
    if(!home.fixed&&!home.order.includes(hero))home.order=[hero,...home.order].slice(0,8);
    put("cq-home-"+owner,home);
    drawHome();
    window.dispatchEvent(new CustomEvent("cq-scene",{detail:hero}));
  }
  function equip(index){
    if(owner===undefined || (index!==null && !allowed(index)))return;
    look=index;
    put("cq-look-"+owner,look);
    if(look!==null)saveOutfit(look);
    else drawHome();
    dialog.close();
    window.dispatchEvent(new Event("cq-look"));
  }
  const badges=leads.map((lead,i)=>{
    const button=document.createElement("button");
    button.type="button";
    button.innerHTML='<i aria-hidden="true" class="crew-face '+faceClass(indexOfLook(i,0))+'"></i><span>'+lead.name+'</span><small></small>';
    button.onclick=()=>{selected=home.outfits[i];draw();};
    rosterBox.append(button);
    return button;
  });
  const choices=tiers.map((tier,i)=>{
    const b=$("outfit-template").content.firstElementChild.cloneNode(true);
    b.id="outfit-"+(i===0?"normal":i===2?"special":tier.file);
    if(tier.encore){
      const icon=document.createElement("i");
      icon.setAttribute("aria-hidden","true");
      b.classList.add("encore");
      b.prepend(icon);
    }
    b.querySelector("span").textContent=tier.name;
    b.onclick=()=>{if(!b.disabled){selected=indexOfLook(idOf(selected),i);mood="idle";draw();}};
    if(tier.file==="dance")$("outfit-lounge").before(b);
    else $("outfit-actions").append(b);
    return b;
  });
  for(const b of filters)b.onclick=()=>{
    filter=b.dataset.styleFilter;
    if(filter!==leads[idOf(selected)].style){
      const first=leads.findIndex(lead=>lead.style===filter);
      selected=home.outfits[first];
    }
    draw();
  };
  expressions.forEach((b,i)=>b.onclick=()=>preview(moods[i]===mood?"idle":moods[i]));
  for(const button of document.querySelectorAll("[data-wardrobe]")){
    button.onclick=()=>{
      const fromResult=button.id==="style-result";
      mood="idle";
      const target=goals.indexOf(count+1);
      const current=slides.findIndex(el=>el.classList.contains("current"));
      selected=fromResult && allowed(newUnlock)?newUnlock:fromResult && target>=0?indexOfLook(idOf(target),0):button.id==="wardrobe-open"?home.outfits[Math.max(current,0)]:look??home.outfits[Math.max(current,0)];
      filter=leads[idOf(selected)].style;
      draw();dialog.showModal();syncMotion();
      badges[idOf(selected)].focus({preventScroll:true});
    };
  }
  $("veil-toggle").onclick=()=>{
    if(!allowed(selected) || tiers[tierOf(selected)].file!=="dance")return;
    selected=coveredLook(selected)?unveiled(selected):veils[idOf(selected)];
    draw();
  };
  function outfitLabel(index){
    const id=idOf(index),tier=tierOf(index),title=tiers[tier].titles?.[id];
    return tierName(id,tier)+(title?" · "+title:"");
  }
  const viewer=$("outfit-view");
  const motionSurface=$("outfit-motion"),pause=$("outfit-pause"),art=$("outfit-art");
  const still=matchMedia("(prefers-reduced-motion: reduce)");
  let moving=get("cq-wardrobe-motion",true),live,liveLook=-1;
  function syncMotion(){
    const active=dialog.open&&!viewer.open&&!$("chronicle").open&&mood==="idle"&&!document.hidden;
    pause.hidden=still.matches||mood!=="idle"||!window.CQPortraitStage;
    pause.setAttribute("aria-pressed",String(moving));
    if(!active||!moving||pause.hidden||!allowed(selected)){
      if(liveLook!==-1){live.hide();liveLook=-1}
      return;
    }
    if(liveLook===selected)return;
    live??=window.CQPortraitStage(motionSurface);
    art.classList.remove("in-motion");
    liveLook=selected;live.set(idOf(selected),selected);
  }
  function livePortrait(){
    if(mood!=="idle")preview("idle");else syncMotion();
    return liveLook===selected?live:null;
  }
  pause.onclick=()=>{moving=!moving;put("cq-wardrobe-motion",moving);syncMotion()};
  still.addEventListener("change",syncMotion);
  document.addEventListener("visibilitychange",syncMotion);
  for(const modal of [dialog,viewer,$("chronicle")]){
    new MutationObserver(syncMotion).observe(modal,{attributes:true,attributeFilter:["open"]});
  }
  const scene=art.parentElement;
  scene.addEventListener("pointermove",e=>{
    if(liveLook===-1||e.pointerType==="touch")return;
    const r=motionSurface.getBoundingClientRect();
    live.look(2*(e.clientX-r.left)/r.width-1,2*(e.clientY-r.top)/r.height-1);
  });
  scene.addEventListener("pointerleave",()=>live?.look(0,0));
  function setupViewer(){
    const image=viewer.querySelector("img"),close=viewer.querySelector("button");
    const header=document.createElement("div"),frame=document.createElement("div"),tools=document.createElement("div");
    header.className="viewer-title";
    header.innerHTML='<span aria-live="polite"></span><small></small>';
    const title=header.querySelector("span"),position=header.querySelector("small");
    close.id="viewer-close";
    header.append(close);
    frame.className="viewer-frame";
    image.draggable=false;
    frame.append(image);
    tools.className="viewer-tools";
    const labels={
      "zh-Hant":["上一套造型","縮小","顯示全圖","放大","下一套造型","重新載入插畫"],
      en:["Previous outfit","Zoom out","Fit to view","Zoom in","Next outfit","Reload artwork"],
      ja:["前の衣装","縮小","全体表示","拡大","次の衣装","イラストを再読み込み"],
      ko:["이전 의상","축소","전체 보기","확대","다음 의상","일러스트 새로고침"],
      es:["Atuendo anterior","Alejar","Ajustar a la ventana","Acercar","Próximo atuendo","Recargar ilustración"]
    };
    const buttons=["prev","minus","fit","plus","next","retry"].map((name,i)=>{
      const b=document.createElement("button");
      b.id="viewer-"+name;b.type="button";
      const path=["m15 5-7 7 7 7","M5 12h14",null,"M5 12h14M12 5v14","m9 5 7 7-7 7"][i];
      if(path)b.innerHTML='<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+path+'"/></svg>';
      (name==="retry"?frame:tools).append(b);
      return b;
    });
    const [prev,minus,fit,plus,next,retry]=buttons;
    viewer.append(header,frame,tools);

    // Keep the pan coordinates in screen pixels. Mirroring the image must
    // never reverse the direction of a drag or the zoom anchor.
    const contacts=new Map(),maxScale=5;
    let gallery=[],galleryOwner,at=0,scale=1,x=0,y=0,gesture=null;
    function render(){
      const maxX=Math.max(0,(image.offsetWidth*scale-frame.clientWidth)/2);
      const maxY=Math.max(0,(image.offsetHeight*scale-frame.clientHeight)/2);
      x=Math.max(-maxX,Math.min(maxX,x));y=Math.max(-maxY,Math.min(maxY,y));
      image.style.translate=x+"px "+y+"px";
      image.style.transform="scale("+scale+")";
      frame.classList.toggle("zoomed",scale>1);
      const value=Math.round(scale*100)+"%";
      if(fit.textContent!==value)fit.textContent=value;
      minus.disabled=scale<=1;plus.disabled=scale>=maxScale;
    }
    function zoom(target,anchor={x:0,y:0},destination=anchor){
      const size=Math.max(1,Math.min(maxScale,target));
      x=destination.x-(anchor.x-x)*size/scale;
      y=destination.y-(anchor.y-y)*size/scale;
      scale=size;render();
    }
    new ResizeObserver(()=>{if(viewer.open)render();}).observe(frame);
    function show(index){
      const i=gallery[index];
      if(!allowed(i))return;
      at=index;
      contacts.clear();gesture=null;
      const label=leads[idOf(i)].name+" · "+outfitLabel(i);
      title.textContent=label;
      position.textContent=(at+1)+" / "+gallery.length;
      image.alt=window.CQLang?.t(label)??label;
      image.classList.toggle("reflected",reflected(i));
      retry.hidden=true;
      frame.setAttribute("aria-busy","true");
      image.src=artUrl(artwork(i));
      zoom(1);
    }
    image.onload=()=>{frame.removeAttribute("aria-busy");render();};
    image.onerror=()=>{if(viewer.open){frame.removeAttribute("aria-busy");retry.hidden=false;}};
    retry.onclick=()=>show(at);
    const step=delta=>show((at+delta+gallery.length)%gallery.length);
    $("outfit-zoom").onclick=()=>{
      if(mood!=="idle"){preview("idle");return;}
      if(!allowed(selected))return;
      const words=labels[document.documentElement.lang]||labels.en;
      buttons.forEach((b,i)=>{b.title=words[i];b.setAttribute("aria-label",words[i]);});
      retry.textContent=words[5];
      // Respect both the active roster filter and the account's unlocks.
      // Keep alternate veils beside the matching base outfit.
      galleryOwner=owner;
      gallery=leads.flatMap((lead,id)=>lead.style!==filter?[]:tiers.flatMap((_,tier)=>{
        const i=indexOfLook(id,tier);
        return !allowed(i)?[]:tier===7?[i,veils[id]]:[i];
      }));
      show(gallery.indexOf(selected));
      viewer.showModal();syncMotion();
    };
    prev.onclick=()=>step(-1);next.onclick=()=>step(1);
    minus.onclick=()=>zoom(scale/1.25);plus.onclick=()=>zoom(scale*1.25);fit.onclick=()=>zoom(1);
    close.onclick=()=>viewer.close();
    viewer.onclick=e=>{if(e.target===viewer)viewer.close();};
    viewer.onclose=()=>{
      if(viewer.open)return;
      contacts.clear();gesture=null;
      image.removeAttribute("src");
      const last=gallery[at];
      // Return to the inspected outfit without changing any saved choice.
      if(dialog.open&&owner===galleryOwner&&last!==selected&&allowed(last)&&leads[idOf(last)].style===filter){
        selected=last;draw();
      }
      gallery=[];
    };
    viewer.onkeydown=e=>{
      if(e.ctrlKey||e.metaKey||e.altKey)return;
      switch(e.key){
        case "+":case "=":plus.click();break;
        case "-":minus.click();break;
        case "0":fit.click();break;
        case "PageDown":next.click();break;
        case "PageUp":prev.click();break;
        case "ArrowLeft":case "ArrowRight":{
          const dir=e.key==="ArrowRight"?1:-1;
          if(scale===1)step(dir);
          else {x-=dir*52;render();}
          break;
        }
        case "ArrowUp":case "ArrowDown":y+=e.key==="ArrowUp"?52:-52;render();break;
        default:return;
      }
      e.stopPropagation();e.preventDefault();
    };
    function point(e){
      const r=frame.getBoundingClientRect();
      return {x:e.clientX-r.left-r.width/2,y:e.clientY-r.top-r.height/2};
    }
    frame.addEventListener("wheel",e=>{
      e.preventDefault();
      const delta=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?frame.clientHeight:1);
      zoom(scale*Math.exp(-delta*.002),point(e));
    },{passive:false});
    const distance=(a,b)=>Math.max(1,Math.hypot(a.x-b.x,a.y-b.y));
    const mid=(a,b)=>({x:(a.x+b.x)/2,y:(a.y+b.y)/2});
    frame.onpointerdown=e=>{
      if(e.button!==0||contacts.size>=2||!retry.hidden)return;
      const p=point(e);
      if(contacts.size)gesture=null;
      else gesture={start:p,scale,moved:false};
      contacts.set(e.pointerId,p);
      frame.setPointerCapture(e.pointerId);
    };
    frame.onpointermove=e=>{
      const before=contacts.get(e.pointerId);
      if(!before)return;
      const p=point(e);
      contacts.set(e.pointerId,p);
      if(contacts.size===2){
        const other=[...contacts.values()].find(a=>a!==p);
        zoom(scale*distance(p,other)/distance(before,other),mid(before,other),mid(p,other));
      }else{
        if(gesture&&distance(gesture.start,p)>6)gesture.moved=true;
        if(scale>1){x+=p.x-before.x;y+=p.y-before.y;render();}
      }
    };
    frame.onpointerup=e=>{
      if(!contacts.delete(e.pointerId)||!gesture)return;
      const p=point(e),dx=p.x-gesture.start.x,dy=p.y-gesture.start.y;
      if(gesture.scale===1&&Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5)step(dx<0?1:-1);
      else if(!gesture.moved&&distance(p,gesture.start)<=6)zoom(scale===1?2:1,p);
      gesture=null;
    };
    frame.onlostpointercapture=frame.onpointercancel=e=>{
      if(contacts.delete(e.pointerId))gesture=null;
    };
  }
  setupViewer();
  $("wardrobe-close").onclick=()=>dialog.close();
  apply.onclick=()=>equip(selected);
  $("outfit-reset").onclick=()=>equip(null);
  $("outfit-save").onclick=()=>{if(allowed(selected)){saveOutfit(selected);draw();}};
  const picker=$("cast-dialog");
  const cast=leads.map((lead,i)=>{
    const b=document.createElement("button");
    b.type="button";
    b.innerHTML='<i class="crew-face" aria-hidden="true"></i><span>'+lead.name+'</span><b></b>';
    b.onclick=()=>{
      const at=draft.indexOf(i);
      if(at>=0)draft.splice(at,1);
      else if(draft.length<8)draft.push(i);
      else {$("cast-help").textContent="名單已滿，請先取消一位。";return;}
      renderCast();
    };
    $("cast-grid").append(b);
    return b;
  });
  function renderCast(){
    cast.forEach((b,i)=>{
      const pos=draft.indexOf(i);
      b.setAttribute("aria-pressed",String(pos>=0));
      b.querySelector("i").className="crew-face "+faceClass(home.outfits[i]);
      b.querySelector("b").textContent=pos>=0?pos+1:"";
    });
    $("cast-help").textContent=draft.length?"依點選順序輪播，最多八位。":"請至少選一位。";
    $("cast-size").textContent=draft.length+" / 8";
    $("cast-save").disabled=!draft.length;
  }
  $("home-cast").onclick=$("outfit-lineup").onclick=()=>{
    draft=home.order.slice();renderCast();picker.showModal();
  };
  $("cast-clear").onclick=()=>{draft=[];renderCast();};
  $("cast-close").onclick=()=>picker.close();
  $("cast-save").onclick=()=>{
    if(owner===undefined||!draft.length||draft.length>8)return;
    home.order=draft.slice();home.fixed=true;
    put("cq-home-"+owner,home);
    drawHome();
    window.dispatchEvent(new CustomEvent("cq-scene",{detail:home.order[0]}));
    picker.close();
    if(dialog.open)draw();
  };
  window.CQWardrobe={livePortrait,reflected,indexOfLook,update,roster,illustrate,faceClass,leads,get equipped(){return look;},
    get reader(){return owner;},get count(){return count;},get selected(){return idOf(selected);},
    costume:i=>home.outfits[i],artwork,artUrl,idOf};
  drawHome();
})();
