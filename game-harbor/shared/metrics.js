// Daily random browser token. Only elapsed-day buckets survive a date change.
// Never forward an account, URL, input, answer, DOM string or error message.
(()=>{
  'use strict';
  if(window!==top)return;
  const DAY=86400000,ZONE=28800000,cap=181;
  const day=t=>Math.floor((t+ZONE)/DAY);
  const id=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,'0')).join('');
  const site=/^\/(math|english|science|code)\//.exec(location.pathname)?.[1]||'home';
  const pref='island_metrics_off',key='island_visit_dates_v1',pending='island_send_v1';
  const restricted=navigator.globalPrivacyControl===true||navigator.doNotTrack==='1'||window.doNotTrack==='1';
  function available(which){
    try{const store=window[which],test='island_stats_probe';store.setItem(test,'1');store.removeItem(test);return true}catch{return false}
  }
  const local=!restricted&&available('localStorage'),sessionOnly=!local&&!restricted&&available('sessionStorage');
  const system=restricted||(!local&&!sessionOnly&&!navigator.cookieEnabled);
  const cookieOff=()=>{try{return document.cookie.split(/;\s*/).includes(pref+'=1')}catch{return false}};
  let memory={},yesterday,paused=false,queue=[],timer,request,delay=2000,errors=0;
  // Use a wall-clock estimate independent of any in-game time adjustments.
  const now=()=>new Date().getTime();
  function read(k,fallback,session=sessionOnly){
    try{return JSON.parse((session?sessionStorage:localStorage).getItem(k))??fallback}catch{return fallback}
  }
  function save(k,v,session=sessionOnly){
    try{
      const store=session?sessionStorage:localStorage;
      if(v==null)store.removeItem(k);else store.setItem(k,JSON.stringify(v));
    }catch{}
  }
  function enabled(){return !system&&!paused&&!read(pref,false)&&!cookieOff()}
  function forget(){
    queue=[];memory={};yesterday=null;clearTimeout(timer);save(key,null);save(pending,null,true);
    request?.abort();
  }
  function state(t,play=false){
    const today=day(t);
    let v=read(key,memory);
    if(v?.day>today&&today<day(now())){
      if(memory?.day===today)v=memory;
      else if(yesterday?.day===today)return yesterday;
      else return null;
    }
    if(!v||typeof v!=='object'||!Number.isInteger(v.day)||v.day>today||today-v.day>180||
       !/^[a-f0-9]{32}$/.test(v.token)||!Number.isInteger(v.first))v={};
    const descriptor=v=>({token:v.token,day:v.day,age:Math.min(cap,Math.max(0,v.day-v.first)),
      gap:Math.min(cap,Math.max(1,v.day-(v.previous||0))),
      playgap:Math.min(cap,Math.max(1,v.day-(v.priorPlay||0)))});
    if(v.day!==today){
      if(v.day===today-1)yesterday=descriptor(v);
      v={day:today,token:id(),first:v.first||today,previous:v.day||0,priorPlay:v.played||v.priorPlay||0,played:0};
      save(key,v);
    }
    if(play&&v.played!==today){v.played=today;save(key,v)}
    memory=v;
    return descriptor(v);
  }
  function profile(){
    try{if(enabled())return state(now())}catch{}
  }
  function source(){
    // No arbitrary campaign parameters or referring domains leave the device.
    try{
      const tag=new URLSearchParams(location.search).get('utm_source');
      if(['qr','wechat','share','school','search','social'].includes(tag))return tag;
      if(location.hash==='#import-math')return 'internal';
      if(!document.referrer)return 'direct';
      const url=new URL(document.referrer);
      if(url.origin===location.origin)return 'internal';
      if(/(^|\.)(baidu|google|bing|sogou|so|yahoo)\./i.test(url.hostname))return 'search';
      if(/(^|\.)(weixin\.qq|weibo|douyin|xiaohongshu)\./i.test(url.hostname))return 'social';
      return 'link';
    }catch{return 'direct'}
  }
  function environment(){
    const ua=navigator.userAgent,ipad=/iPad/.test(ua)||/Macintosh/.test(ua)&&navigator.maxTouchPoints>1;
    const device=ipad||/Tablet|Android(?!.*Mobile)/i.test(ua)?'tablet':/Mobile|iPhone|Android/i.test(ua)?'phone':'desktop';
    const os=ipad||/iPhone|iPod/.test(ua)?'ios':/Android/i.test(ua)?'android':/Windows/.test(ua)?'windows':/Mac/.test(ua)?'mac':/Linux/.test(ua)?'linux':'other';
    const browser=/MicroMessenger/i.test(ua)?'wechat':/Edg/i.test(ua)?'edge':/QQBrowser/i.test(ua)?'qq':/Chrome|CriOS/i.test(ua)?'chrome':/Firefox|FxiOS/i.test(ua)?'firefox':/Safari/i.test(ua)?'safari':'other';
    const w=innerWidth;
    return [source(),device,os,browser,w<360?'xs':w<400?'sm':w<600?'md':w<1024?'lg':'xl'];
  }
  function keep(){
    if(queue.length>160)queue.splice(0,queue.length-160);
    save(pending,queue.length?queue:null,true);
  }
  function later(ms){
    clearTimeout(timer);
    if(queue.length&&enabled())timer=setTimeout(()=>flush(),ms);
  }
  function push(row,urgent=false){
    if(!enabled())return;
    const p=state(row.at,['start','right','wrong'].includes(row.k));
    if(!p)return;
    queue.push({p,r:{id:id(),s:site,...row}});
    keep();
    if(urgent||queue.length>=40)flush();
    else if(queue.length===1)later(4500);
  }
  async function flush(background=false){
    if(!enabled()||!queue.length||request&&!background)return;
    const clock=now();
    queue=queue.filter(x=>x?.r?.at>=clock-DAY+60000&&x.r.at<=clock+10000&&x.p?.token);
    keep();
    if(!queue.length)return;
    const p=queue[0].p,batch=queue.filter(x=>x.p.token===p.token).slice(0,48);
    const body=JSON.stringify({profile:p,rows:batch.map(x=>x.r)});
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),10000);
    if(!background)request=controller;
    let retry=false;
    try{
      const headers={'Content-Type':'application/json','X-Harbor':'1'};
      if(navigator.webdriver)headers['X-Harbor-Auto']='1';
      const res=await fetch('/api/metrics',{method:'POST',headers,body,credentials:'same-origin',
        keepalive:background,referrerPolicy:'no-referrer',cache:'no-store',signal:controller.signal});
      if(res.status===429||res.status>=500)throw Error();
      // Invalid/expired batches cannot block the next page.
      queue=queue.filter(x=>!batch.includes(x));keep();delay=2000;
    }catch{retry=true;delay=Math.min(60000,delay*2)}
    finally{
      clearTimeout(timeout);
      if(request===controller)request=null;
      if(!background)later(retry?delay:500);
    }
  }
  function point(k,fields={}){
    try{push({at:now(),k,...fields},k==='view'||k==='join')}catch{}
  }
  function game(row,topic,rank,offset){
    try{
      if(!enabled()||row.kind==='enter'||site==='home')return;
      const {mode:m,g,d,kind:k}=row;
      const skew=now()-Date.now();
      const at=row.at-offset+(Math.abs(skew)>1000?skew:0);
      if(k==='time'){
        // A time slice straddling midnight is split across both daily tokens.
        const end=at+row.end-row.at,bound=(day(at)+1)*DAY-ZONE;
        push({at,k,m,g,d,ms:Math.min(end,bound)-at});
        if(end>bound)push({at:bound,k,m,g,d,ms:end-bound});
        return;
      }
      const entry={at,k,m,g,d};
      if(k==='right'||k==='wrong'){
        if(typeof topic==='string'&&topic){
          let hash=2166136261;
          for(const c of topic)hash=Math.imul(hash^c.codePointAt(0),16777619);
          entry.topic=hash>>>0;
        }
        if(k==='right')entry.rank=Number.isInteger(rank)&&rank>=0&&rank<=3?rank:0;
      }
      push(entry,k==='finish'||k==='start');
    }catch{}
  }
  function set(value){
    paused=!value;
    save(pref,!value||null);
    try{document.cookie=pref+'='+(value?'':'1')+'; Path=/; SameSite=Lax; Max-Age='+(value?0:31536000)+(location.protocol==='https:'?'; Secure':'')}catch{}
    if(!enabled())forget();
    else point('view',{meta:environment()});
  }
  window.IslandMetrics=Object.freeze({enabled,set,profile,game,point,system});
  addEventListener('storage',e=>{
    if(e.key===pref||!e.key){paused=false;if(!enabled())forget()}
  });
  addEventListener('online',()=>flush());
  addEventListener('pagehide',()=>flush(true));
  addEventListener('pageshow',e=>{if(e.persisted){paused=false;if(!enabled())forget();else point('view',{meta:environment()})}});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)flush(true);else flush()});
  addEventListener('error',e=>{
    if(errors++>=8)return;
    const tag=e.target?.tagName;
    point(tag==='IMG'?'imageError':tag==='AUDIO'?'audioError':tag?'fileError':'scriptError');
  },true);
  addEventListener('unhandledrejection',()=>{if(errors++<8)point('promiseError')});
  addEventListener('load',()=>setTimeout(()=>point('load',{ms:Math.min(120000,Math.round(performance.now()))}),0),{once:true});
  if(enabled()){
    const stored=read(pending,[],true);
    if(Array.isArray(stored))queue=stored.slice(-160);
    point('view',{meta:environment()});
  }else forget();
})();
