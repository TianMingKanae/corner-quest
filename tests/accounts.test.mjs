import test from "node:test";
import assert from "node:assert/strict";
import {accountRoute} from "../server/accounts.mjs";

test("private match history requires consent and a valid session, merges updates and keeps 20 matches",async()=>{
  const records=new Map();
  let revision=0;
  const store={
    get:key=>records.get(key),
    put(key,value,etag){
      if((records.get(key)?.etag??null)!==etag)return false;
      records.set(key,{value,etag:++revision});return true;
    },
    remove:key=>records.delete(key)
  };
  const origin="https://game.example";
  const call=(op,data={},cookie="",requestOrigin=origin)=>accountRoute({op,data,cookie,method:op==="me"?"GET":"POST",origin,requestOrigin,ip:"test"},store);
  const user={name:"quest_test",password:"a long test passphrase"};
  await assert.rejects(call("register",user),{status:400});
  await assert.rejects(call("register",{...user,policy:"1"},"","https://other.example"),{status:403});
  const registered=await call("register",{...user,policy:"1"});
  assert.match(registered.cookie,/HttpOnly/);
  const cookie=registered.cookie.split(";")[0];
  await assert.rejects(call("login",{...user,password:"incorrect"}),{status:401});
  const row={id:"12345678",mode:"local",round:4,status:"ended",winner:"P1",players:3};
  await assert.rejects(call("history",{match:row}),{status:401});
  await assert.rejects(call("history",{owner:"someone_else",match:row},cookie),{status:409});
  await call("history",{owner:user.name,match:row},cookie);
  await call("history",{owner:user.name,match:{...row,status:"playing",round:1}},cookie);
  assert.equal((await call("me",{},cookie)).body.history[0].status,"ended");
  for(let i=0;i<20;i++)await call("history",{owner:user.name,match:{...row,id:i.toString(16).padStart(8,"0")}},cookie);
  const second=(await call("login",user)).cookie.split(";")[0];
  const history=(await call("me",{},second)).body.history;
  assert.equal(history.length,20);assert.ok(history.every(entry=>entry.id!==row.id));
  await call("logout",{},cookie);assert.equal((await call("me",{},cookie)).body.name,null);
  assert.equal((await call("me",{},second)).body.name,user.name);
});

test("outfits credit distinct finished matches across sessions, legacy history and recent-list rollover",async()=>{
  const rows=new Map();
  const store={
    get:k=>rows.get(k),
    put(k,value,etag){
      const old=rows.get(k);
      if((old?.etag??null)!==etag)return false;
      rows.set(k,{value,etag:(old?.etag??0)+1});return true;
    },
    remove:k=>rows.delete(k)
  };
  const origin="https://game.example",user={name:"crew_test",password:"an example test passphrase"};
  const req=(op,data={},cookie="")=>accountRoute({op,data,cookie,method:op==="me"?"GET":"POST",origin,requestOrigin:origin,ip:"style-test"},store);
  const cookie=(await req("register",{...user,policy:"1"})).cookie.split(";")[0];
  const match=(i,status)=>({id:i.toString(16).padStart(10,"0"),mode:"online",players:4,round:2,status,winner:"",at:Date.now()});
  const write=async(i,status)=>(await req("history",{owner:user.name,match:match(i,status)},cookie)).body;
  const journal="journals/"+user.name;
  rows.set(journal,{etag:1,value:[match(0,"ended"),match(1,"draw"),match(2,"left"),match(3,"playing")]});
  assert.equal((await req("me",{},cookie)).body.completed,2);
  assert.equal((await write(2,"ended")).completed,2);
  assert.equal((await write(3,"draw")).completed,3);
  for(let i=4;i<=25;i++)await write(i,"playing");
  const duplicate=await write(0,"ended");
  assert.equal(duplicate.completed,3);
  assert.equal(duplicate.history.length,20);
  for(let i=26;i<78;i++)await write(i,"ended");
  const loggedIn=(await req("login",user)).body;
  assert.equal(loggedIn.completed,48);
  assert.equal(loggedIn.history.length,20);
  assert.equal(rows.get(journal).value.earned.length,48);
  assert.equal(loggedIn.earned,undefined);
  assert.equal((await req("register",{...user,name:"new_crew",policy:"1"})).body.completed,0);
});
