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
