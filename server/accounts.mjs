const accountPolicy = "1";
const month = 30 * 86400000;
const encoder = new TextEncoder();
const hex = bytes => Array.from(new Uint8Array(bytes), n => n.toString(16).padStart(2,"0")).join("");
const random = size => hex(crypto.getRandomValues(new Uint8Array(size)));
const digest = async text => hex(await crypto.subtle.digest("SHA-256",encoder.encode(text)));
const attempts = new Map();

async function passwordHash(password,salt){
  const key=await crypto.subtle.importKey("raw",encoder.encode(password),"PBKDF2",false,["deriveBits"]);
  return hex(await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:encoder.encode(salt),iterations:100000},key,256));
}
function accountError(status,message){throw Object.assign(new Error(message),{status});}
function checkRecent(row){
  return row && /^[a-f0-9-]{8,40}$/i.test(row.id) && typeof row.id==="string" &&
    ["online","local","solo"].includes(row.mode) && Number.isInteger(row.round) && row.round>=1 && row.round<=100000 &&
    Number.isInteger(row.players) && row.players>=2 && row.players<=8 &&
    ["playing","ended","draw","left"].includes(row.status) && typeof row.winner==="string" && row.winner.length<=80;
}
// Prior versions stored the journal as a bare array. Keep enough distinct
// finished ids to award all outfits even after the recent list rolls off.
function readJournal(value){
  const history=Array.isArray(value)?value:(value?.history||[]);
  const earned=new Set(value?.earned||[]);
  for(const match of history){
    if(match.status==="ended" || match.status==="draw")earned.add(match.id);
  }
  return {history,earned:[...earned].slice(0,48)};
}
function publicJournal({history,earned}){
  return {history,completed:earned.length};
}
export async function accountRoute({op,method,origin,requestOrigin,cookie,data,ip},store){
  const secure=origin.startsWith("https:")?"; Secure":"";
  const cookieName=secure?"__Host-cq-session":"cq-session";
  const sessionCookie=(token,age)=>cookieName+"="+token+"; Path=/; HttpOnly; SameSite=Lax; Max-Age="+age+secure;
  if(method!==(op==="me"?"GET":"POST"))accountError(405,"不支援此操作。");
  if(method==="POST" && requestOrigin!==origin)accountError(403,"請從遊戲頁面操作。");
  const raw=(cookie||"").split(/;\s*/).find(c=>c.startsWith(cookieName+"="))?.slice(cookieName.length+1);
  const sessionKey=/^[a-f0-9]{64}$/.test(raw||"")?"sessions/"+await digest(raw):null;
  const now=Date.now();
  const session=sessionKey?await store.get(sessionKey):null;
  const owner=session?.value.until>now?session.value.owner:null;
  const reply=(body,cookie)=>({body,cookie});
  if(op==="register" || op==="login"){
    const name=String(data.name||"").trim().toLowerCase(),pw=data.password;
    if(!/^[a-z0-9_]{3,32}$/.test(name)||typeof pw!=="string"||!pw.length||pw.length>128)accountError(400,"請檢查帳號和密碼格式。");
    if(op==="register" && (data.policy!==accountPolicy || pw.length<10))accountError(400,"請確認密碼長度並同意隱私權政策。");
    for(const [key,limit] of attempts)if(limit.until<=now)attempts.delete(key);
    const limit=attempts.get(ip)||{count:0,until:now+600000};attempts.set(ip,limit);
    if(++limit.count>40)accountError(429,"嘗試次數過多，請稍後再試。");
    const key="accounts/"+name;
    if(op==="register"){
      const salt=random(16);
      const value={salt,hash:await passwordHash(pw,salt),policy:accountPolicy,acceptedAt:now};
      if(!await store.put(key,value,null))accountError(409,"此帳號已有人使用。");
    }else{
      const record=await store.get(key),account=record?.value;
      if(account?.lockedUntil>now)accountError(429,"嘗試次數過多，請稍後再試。");
      const hash=await passwordHash(pw,account?.salt||"corner-quest-unregistered");
      if(!account||hash!==account.hash){
        if(account){
          const failures=(account.lastFailure>now-600000?(account.failures||0):0)+1;
          await store.put(key,{...account,failures,lastFailure:now,lockedUntil:failures>=8?now+600000:0},record.etag);
        }
        accountError(401,"帳號或密碼錯誤。");
      }
      if(account.failures)await store.put(key,{...account,failures:0,lockedUntil:0},record.etag);
    }
    const token=random(32);
    if(!await store.put("sessions/"+await digest(token),{owner:name,until:now+month},null))accountError(503,"請稍後再試。");
    if(sessionKey)await store.remove(sessionKey);
    return reply({name,...publicJournal(readJournal((await store.get("journals/"+name))?.value))},sessionCookie(token,month/1000));
  }
  if(op==="logout"){
    if(sessionKey)await store.remove(sessionKey);
    return reply({name:null},sessionCookie("",0));
  }
  if(!owner){
    if(op==="me")return reply({name:null,history:[]},sessionKey?sessionCookie("",0):null);
    accountError(401,"請重新登入。");
  }
  const journalKey="journals/"+owner;
  if(op==="me")return reply({name:owner,...publicJournal(readJournal((await store.get(journalKey))?.value))});
  if(op!=="history")accountError(404,"找不到頁面。");
  if(data.owner!==owner)accountError(409,"帳戶已變更，請重新整理。");
  const row=data.match;
  if(!checkRecent(row))accountError(400,"資料格式錯誤。");
  for(let i=0;i<6;i++){
    const record=await store.get(journalKey);
    const journal=readJournal(record?.value),list=journal.history;
    const previous=list.find(m=>m.id===row.id);
    if(previous && (previous.round>row.round || previous.status!=="playing"))return reply(publicJournal(journal));
    const entry={id:row.id,mode:row.mode,round:row.round,players:row.players,status:row.status,winner:row.winner,at:now};
    const history=[entry,...list.filter(m=>m.id!==row.id)].slice(0,20);
    const next=readJournal({history,earned:journal.earned});
    if(await store.put(journalKey,next,record?.etag??null))return reply(publicJournal(next));
  }
  accountError(409,"請稍後再試。");
}
