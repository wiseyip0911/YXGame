// The session cookie is HttpOnly. A public view id binds pending saves to the
// session that opened this page, even when another tab has switched accounts.
(() => {
  'use strict';
  const subject=/^\/(math|english|science|code)\//.exec(location.pathname)?.[1];
  const writer=Array.from(crypto.getRandomValues(new Uint8Array(16)),v=>v.toString(16).padStart(2,'0')).join('');
  const errors={
    phone:'请填写 11 位手机号',short:'密码至少填 6 位',registered:'这个手机号已注册，直接登录就好',
    credentials:'手机号或密码不对，请再试一次',wait:'尝试次数较多，请稍后再试',
    expired:'登录状态已变化，请重新进入',conflict:'另一个窗口已更新进度，请重新进入',
    records:'有一份进度暂时无法同步',size:'本次进度太大，请稍后重试',cookie:'请允许本站使用 Cookie 后再登录',
    offline:'网络连接不稳定，请稍后重试'
  };
  function fault(code){
    return Object.assign(new Error(errors[code]||'暂时无法完成操作，请稍后重试'),{code});
  }
  async function call(action,body,background=false,timeout=action==='session'?9500:18000){
    const headers={'X-Harbor':'1'};
    if(subject)headers['X-Harbor-Subject']=subject;
    const init={headers,credentials:'same-origin',cache:'no-store',referrerPolicy:'no-referrer'};
    // Resolve the save owner before the browser downloads the large subject banks.
    if(action==='session')init.priority='high';
    if(body){
      headers['Content-Type']='application/json';
      init.method='POST';init.body=JSON.stringify(body);init.keepalive=background;
    }
    const timer=new AbortController();
    const expiry=setTimeout(()=>timer.abort(),timeout);
    try{
      const res=await fetch('/api/'+action,{...init,signal:timer.signal});
      const obj=await res.json();
      if(!res.ok)throw fault(obj.error);
      return obj;
    } catch(e){
      if(!e?.code||typeof e.code!=='string'||e.code==='unavailable')window.IslandMetrics?.point('apiError');
      throw e instanceof Error&&typeof e.code==='string'?e:fault('offline')
    }
    finally{clearTimeout(expiry)}
  }
  let view=null,records={},versions={},seq=0,timer,inflight,blocked=false,banner,initialized=false;
  const mutations=new Map();
  const updates=typeof BroadcastChannel==='function'?new BroadcastChannel('harbor-login'):null;
  function session(data){
    api.user=data.user;view=data.view||null;
    api.usageState=data.usage||null;
    api.unavailable=false;
    records=data.records||{};versions=data.versions||{};
    window.dispatchEvent(new Event('harboraccountchange'));
  }
  function message(text,stop=false){
    if(!document.body){document.addEventListener('DOMContentLoaded',()=>message(text,stop),{once:true});return}
    if(!banner){
      banner=document.createElement('button');banner.type='button';banner.setAttribute('role','alert');
      banner.style.cssText='position:fixed;z-index:9999;left:50%;transform:translateX(-50%);bottom:max(14px,env(safe-area-inset-bottom));background:#913f15;color:white;padding:10px 14px;border:2px solid #ffd890;border-radius:20px;width:max-content;max-width:94vw;font:700 15px/1.5 sans-serif';
      document.body.append(banner);
    }
    if(stop){
      blocked=true;
      for(const panel of document.querySelectorAll('dialog[open]'))panel.close();
      const game=document.querySelector('#app,#game');
      if(game)game.inert=true;
      banner.style.bottom='46%';
    }
    banner.hidden=false;banner.textContent=text;
    banner.onclick=stop?()=>location.replace('/'):()=>flush();
  }
  function pendingBatch(){
    const snapshot=new Map(mutations),expected={};
    for(const key of snapshot.keys())expected[key]=versions[key]||0;
    return {snapshot,body:{subject,view,writer,seq:++seq,records:Object.fromEntries(snapshot),versions:expected}};
  }
  function flush(background=false){
    clearTimeout(timer);
    if(blocked||!api.user||!mutations.size)return Promise.resolve(!blocked);
    if(inflight&&!background)return inflight.then(ok=>ok?flush():false);
    const {snapshot,body}=pendingBatch();
    const request=call('save',body,background).then(data=>{
      for(const [k,version] of Object.entries(data.versions)){
        versions[k]=Math.max(versions[k]||0,version);
        if(snapshot.get(k)===mutations.get(k))mutations.delete(k);
      }
      if(banner&&!blocked)banner.hidden=true;
      return true;
    }).catch(err=>{
      if(blocked)return false;
      if(['expired','conflict','records','size'].includes(err.code))message(err.message+' · 回选科页',true);
      else{
        message('进度暂未同步，点此重试');
        timer=setTimeout(()=>flush(),4500);
      }
      return false;
    }).finally(()=>{if(inflight===request)inflight=null});
    if(!background)inflight=request;
    return request;
  }
  async function refresh(){
    let data;
    try{
      data=await call('session');
    }catch(error){
      // Retry only the initial read. Never replay a login, save or other write,
      // or assume a guest profile when the session cannot be confirmed.
      if(!subject||initialized||navigator.onLine===false||!['offline','unavailable'].includes(error.code))throw error;
      await new Promise(resolve=>setTimeout(resolve,300));
      data=await call('session',undefined,false,4500);
    }
    if(initialized&&subject){
      if((data.view||null)!==view)location.reload();
      return;
    }
    session(data);
    initialized=true;
  }
  async function update(action,params={}){
    if(subject)return;
    if(action==='register'||action==='login'){
      document.cookie='island_test=1; SameSite=Lax; Path=/; Max-Age=60';
      if(!document.cookie.split(/;\s*/).includes('island_test=1'))throw fault('cookie');
      document.cookie='island_test=; SameSite=Lax; Path=/; Max-Age=0';
    }
    try{
      const data=await call(action,{...params,view});
      session(data);
      updates?.postMessage('changed');
    }catch(e){
      if(e.code==='expired')await refresh().catch(()=>{});
      if(e.code==='credentials'&&['password','remove'].includes(action))throw new Error('原密码不对，请再试一次');
      throw e;
    }
  }
  const api=window.HarborAccount={
    user:null,unavailable:false,refresh,usageState:null,
    async usage(op,params={},background=false){
      if(!api.user||!view||blocked)throw fault('expired');
      const started=view;
      try{
        const result=await call('usage',{...params,op,view:started},background);
        if(started!==view)throw fault('expired');
        return result;
      }catch(e){
        if(e.code==='credentials')throw new Error('账号密码不正确，请重试');
        if(e.code==='expired'&&subject)message('登录已变化，点此返回选科页',true);
        throw e;
      }
    },
    register:async(phone,password,copyGuest)=>{
      const guest=copyGuest?await window.collectHarborGuest():{};
      return update('register',{phone,password,guest,metrics:window.IslandMetrics?.profile()});
    },
    login:(phone,password)=>update('login',{phone,password}),
    password:(password,newPassword)=>update('password',{password,newPassword}),
    remove:async password=>{
      const who=api.user?.id;
      await update('remove',{password,confirmed:true});
      if(who)window.HarborJournal?.forget(who);
    },
    logout:()=>update('logout'),
    read:k=>records[k],
    write(k,value){
      if(!api.user||blocked||!subject)return;
      records[k]=value;mutations.set(k,value);
      clearTimeout(timer);timer=setTimeout(()=>flush(),180);
    },flush
  };
  api.ready=refresh().catch(()=>{
    api.unavailable=true;initialized=true;
    if(subject)message('账号服务暂不可用，点此返回选科页',true);
  });
  if(updates)updates.onmessage=()=>{
    if(subject){blocked=true;location.reload()}
    else refresh().catch(()=>{api.unavailable=true});
  };
  window.addEventListener('pageshow',e=>{
    if(!e.persisted)return;
    if(subject){blocked=true;location.reload()}
    else refresh().catch(()=>{api.unavailable=true});
  });
  if(!subject)return;
  document.addEventListener('click',async e=>{
    const link=e.target.closest('a[data-hub-switch]');
    if(!link||!api.user||!mutations.size||e.metaKey||e.ctrlKey)return;
    e.preventDefault();
    if(await flush())location.assign(link.href);
  },true);
  window.addEventListener('online',()=>flush());
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden)queueMicrotask(()=>flush(true));
    else if(initialized&&api.user)refresh().catch(()=>{});
  });
  window.addEventListener('pagehide',()=>queueMicrotask(()=>flush(true)));
})();
