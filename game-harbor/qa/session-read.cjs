'use strict';
// No network or player data. Exercise the account script in a fresh document for each failure.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const src=fs.readFileSync(path.join(__dirname,'../shared/account-client.js'),'utf8');
const member={user:{id:8},view:'example',records:{pilot:42}};
async function open(replies,{pathname='/english/',onLine=true}={}){
  const requests=[],game={inert:false},alerts=[],timers=[];
  const doc={
    addEventListener(){},querySelectorAll:()=>[],querySelector:()=>game,
    createElement:()=>({style:{},setAttribute(){}}),body:{append:x=>alerts.push(x)}
  };
  const ctx={
    window:null,document:doc,navigator:{onLine},crypto,AbortController,Event,location:{pathname},
    addEventListener(){},dispatchEvent(){},clearTimeout(){},
    setTimeout(fn,ms){
      if(ms===300)queueMicrotask(fn);
      else timers.push({fn,ms});
    },
    async fetch(url,req){
      requests.push({url,method:req.method||'GET',priority:req.priority});
      const reply=replies.shift();
      if(reply==='timeout'){
        timers.at(-1).fn();
        req.signal.throwIfAborted();
      }
      if(!reply)throw new TypeError('connection interrupted');
      return {ok:!reply.error,json:async()=>reply};
    }
  };
  ctx.window=ctx;
  vm.runInNewContext(src,ctx);
  const account=ctx.HarborAccount;
  await account.ready;
  return {requests,account,alerts,game,timers};
}
(async()=>{
  for(const interruption of [null,{error:'unavailable'},'timeout']){
    const {account,requests,alerts,game,timers}=await open([interruption,member]);
    assert.equal(account.user.id,8);assert.equal(account.read('pilot'),42);
    assert.equal(account.unavailable,false);assert(!game.inert&&!alerts.length);
    assert.equal(requests.length,2);
    assert(requests.every(r=>r.url==='/api/session'&&r.method==='GET'&&r.priority==='high'));
    assert.deepEqual(timers.map(t=>t.ms),[9500,4500]);
  }
  const guest=await open([null,{user:null}]);
  assert(!guest.game.inert&&!guest.account.unavailable&&guest.account.user===null);
  const down=await open([null,null,member]);
  assert(down.account.unavailable&&down.game.inert&&down.alerts.length===1);
  assert.equal(down.requests.length,2);
  assert.equal((await open([null,member],{onLine:false})).requests.length,1);
  assert.equal((await open([{error:'expired'},member])).requests.length,1);
  const home=await open([member,null,member],{pathname:'/'});
  await assert.rejects(home.account.logout());
  assert.deepEqual(home.requests.map(r=>r.method),['GET','POST']);
  assert.equal(home.account.user.id,8);
  console.log('Initial session read, timeout, guest, restored member, bounded retries and single logout OK');
})().catch(e=>{console.error(e);process.exitCode=1});
