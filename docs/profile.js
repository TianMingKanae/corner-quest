(() => {
  const $=id=>document.getElementById(id);
  const dialog=$("profile-dialog"),form=$("account-form");
  const guestKey="corner-quest-guest-history";
  const modes={online:"線上對局",solo:"單人冒險",local:"同機對局"};
  const statuses={playing:"進行中",ended:"已結束",draw:"平手",left:"已離場"};
  let name=null,history=[],ready=false,register=false,busy=false,sending=false,latest=null,lastSeen="";
  const pending=new Map();
  function readGuest(){try{return JSON.parse(localStorage.getItem(guestKey))||[];}catch{return [];}}
  async function api(op,data){
    const response=await window.CQNetwork.request("/api/account/"+op,data?{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)}:{cache:"no-store"});
    const body=await response.json();
    if(!response.ok)throw Object.assign(new Error(body.error),{status:response.status});
    return body;
  }
  function paint(){
    $("profile-badge").textContent=name||"訪客";
    $("account-status").textContent=name||"訪客紀錄保存在這台裝置。";
    $("sign-out").hidden=!name;$("auth-options").hidden=!!name;
    const list=$("match-history");list.replaceChildren();
    for(const entry of history){
      const li=document.createElement("li"),title=document.createElement("b"),detail=document.createElement("span"),time=document.createElement("time");
      title.textContent=modes[entry.mode]||"對局";
      const t=window.CQLang.t;
      detail.textContent=[entry.players+"P",t("回合")+" "+entry.round,t(statuses[entry.status]||"已結束"),entry.winner].filter(Boolean).join(" · ");
      time.textContent=new Intl.DateTimeFormat(document.documentElement.lang,{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}).format(entry.at);
      li.append(title,time,detail);list.append(li);
    }
    if(!history.length){const li=document.createElement("li");li.textContent="還沒有對局紀錄。";list.append(li);}
  }
  function identity(data){
    name=data.name||null;history=name?data.history:readGuest();ready=true;form.hidden=true;form.reset();paint();
    window.CQWardrobe.update(name,history,data.completed);
  }
  async function sync(){
    if(!name||sending)return;
    sending=true;const owner=name;
    try{
      for(const [id,row] of pending){
        if(name!==owner)break;
        const data=await api("history",{owner,match:row});
        if(owner!==name)break;
        history=data.history;
        window.CQWardrobe.update(name,history,data.completed);
        if(pending.get(id)===row)pending.delete(id);
        paint();
      }
    }catch(e){$("account-message").textContent=e.status===401?"請重新登入。":"對局紀錄等待同步。";}
    finally{sending=false;}
  }
  function record(row){
    latest=row;if(!ready)return;
    const key=JSON.stringify([name,row]);
    if(key===lastSeen)return;
    lastSeen=key;
    if(name){pending.set(row.id,row);sync();return;}
    const recent=readGuest(),previous=recent.find(m=>m.id===row.id);
    if(previous && (previous.status!=="playing" || previous.round>row.round))return;
    history=[{...row,at:Date.now()},...recent.filter(m=>m.id!==row.id)].slice(0,20);
    try{localStorage.setItem(guestKey,JSON.stringify(history));}catch{}
    window.CQWardrobe.update(null,history);
    paint();
  }
  window.matchJournal={record};
  async function initialize(){
    try{identity(await api("me"));}catch{identity({});}
    if(latest)record(latest);
  }
  const initial=initialize();
  window.addEventListener("storage",event=>{
    if(!name && ready && event.key===guestKey){
      history=readGuest();window.CQWardrobe.update(null,history);paint();
    }
  });
  $("profile-open").onclick=async()=>{
    dialog.showModal();await initial;
    if(!name){history=readGuest();paint();}
    else if(!sending&&!pending.size){
      try{identity(await api("me"));}catch{$("account-message").textContent="對局紀錄等待同步。";}
    }else sync();
  };
  function back(){form.reset();form.hidden=true;$("account-message").textContent="";dialog.close();}
  $("profile-back").onclick=back;$("guest-play").onclick=back;
  dialog.addEventListener("close",()=>{form.reset();form.hidden=true;$("privacy-policy").open=false;});
  function edit(isRegister){
    register=isRegister;form.hidden=false;$("register-terms").hidden=!register;
    $("accept-policy").required=register;$("account-password").minLength=register?10:1;
    $("account-password").autocomplete=register?"new-password":"current-password";
    $("auth-submit").textContent=register?"註冊帳號":"登入";
    $("account-message").textContent="";$("account-name").focus();
  }
  $("show-register").onclick=()=>edit(true);$("show-login").onclick=()=>edit(false);
  form.onsubmit=async event=>{
    event.preventDefault();if(busy)return;busy=true;$("auth-submit").disabled=true;
    try{
      await initial;
      const data=await api(register?"register":"login",{name:$("account-name").value,password:$("account-password").value,policy:register&&$("accept-policy").checked?"1":null});
      pending.clear();latest=null;lastSeen="";identity(data);$("account-message").textContent="已登入。";
    }catch(e){$("account-message").textContent=e.status?e.message:"帳戶服務暫時無法連線。";}
    finally{busy=false;$("auth-submit").disabled=false;}
  };
  $("sign-out").onclick=async()=>{
    if(busy)return;busy=true;
    try{await sync();await api("logout",{});pending.clear();latest=null;lastSeen="";identity({});$("account-message").textContent="已登出。";}
    catch{$("account-message").textContent="帳戶服務暫時無法連線。";}finally{busy=false;}
  };
  new MutationObserver(paint).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  window.addEventListener("online",sync);setInterval(sync,15000);
})();
