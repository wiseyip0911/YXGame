// Hosted game time only. No DOM text, answer content, input values or URLs
// are collected. The hub (including parent controls) never consumes play time.
(()=>{
  'use strict';
  const A=window.HarborAccount,M=HarborTime,J=HarborJournal;
  const subject=/^\/(math|english|science|code)\//.exec(location.pathname)?.[1]||'';
  const idle=90000,period=7000;
  const now=()=>Date.now()+offset;
  let owner,offset=0,clock=M.clock(),ready=false,hidden=false,blurred=false,paused=false;
  let cursor=0,activeAt=0,context=subject?M.context(subject):null;
  let held=false,autoPause=false,panel,countdown,again,warning,displayedUntil=0;
  let syncing,lastPost=0,initQueue=[],started=false,blocked=false,refreshDue=0;
  const sameUser=()=>owner===(A.user?.id||'guest');
  const active=t=>subject&&ready&&started&&!blocked&&!held&&!hidden&&!blurred&&!document.hidden&&!paused&&t<activeAt+idle;
  const isMember=()=>owner&&owner!=='guest';
  const modes=new Set(['start','right','wrong','pause','resume','finish','hint','demo','leave']);
  const make=(kind,at,end=at,details=context)=>({id:J.id(),at,end,kind,...details});
  const enqueue=(rows,topic,rank)=>{
    if(!ready||!subject||!sameUser())return;
    J.append(owner,rows);
    try{for(const row of rows)window.IslandMetrics?.game(row,topic,rank,offset)}catch{}
  };
  const read=()=>{const c=J.read(owner);if(c.rev>=clock.rev)clock=c;return clock};
  function save(){
    clock.rev=Math.max(clock.rev+1,now());
    J.write(owner,clock);
  }
  function bind(){
    const id=A.user?.id||'guest';
    if(subject&&owner&&owner!==id){blocked=true;return}
    owner=id;offset=0;
    clock=J.read(owner);
    if(isMember()&&A.usageState){
      offset=A.usageState.now-Date.now();
      merge(A.usageState);
    }else M.refresh(clock,now());
    ready=true;
  }
  // The server owns member limits. Reapply pending local slices on top of its
  // snapshot so a rapid navigation or a delayed response cannot roll time back.
  function merge(data){
    const state=M.clock(data);
    const pending=J.entries(owner,now(),state.cleared);
    for(const row of pending)if(row.kind==='time')M.add(state,row.at,row.end);
    state.rev=Math.max(clock.rev,J.read(owner).rev);
    clock=M.refresh(state,now());save();
  }
  async function exchange(op='tick',params={},background=false){
    if(!ready||!sameUser()||blocked)throw new Error('账号已切换，请刷新后再试');
    const who=owner;
    const t=now();
    if(!isMember()){
      const rows=await J.guest(t,read().cleared,op==='report');
      if(!sameUser())throw new Error('账号已切换，请重开成长记录');
      return {rows};
    }
    let rows=J.entries(who,t,clock.cleared),data;
    do{
      const batch=rows.splice(0,90);
      const action=batch.length?'tick':op;
      const sent=Date.now();
      data=await A.usage(action,{...(action===op?params:{}),rows:batch},background);
      if(owner!==who||!sameUser())throw new Error('账号已切换，请重新打开');
      J.acknowledge(who,batch);
      if(background)break;
      const received=Date.now();
      // Avoid counting a jump in device time or a long network stall as play.
      if(received-sent<3000&&Math.abs(data.now-now())>3500){
        offset=data.now-received;cursor=0;activeAt=now();
      }
      merge(data);
      showStatus(now());
      if(action===op&&!rows.length)break;
    }while(!background);
    return data;
  }
  function sync(background=false){
    if(!ready||!sameUser()||blocked||!subject)return;
    if(syncing&&!background)return syncing;
    lastPost=now();
    const request=exchange('tick',{},background).catch(()=>{}).finally(()=>{
      if(syncing===request)syncing=null;
    });
    if(!background)syncing=request;
    return request;
  }
  async function report(){
    await A.ready;
    if(!ready||A.unavailable)throw new Error('暂时无法确认账号，请检查网络后重试');
    if(syncing)await syncing;
    const {rows}=await exchange('report');
    const t=now();M.refresh(read(),t);
    return {...clock,now:t,rows:M.normalize(rows||[],t,clock.cleared),member:!!isMember(),temporary:J.temporary&&!isMember()};
  }
  async function configure({limit,rest,password}){
    if(!Number.isInteger(limit)||limit<0||limit>120||!Number.isInteger(rest)||rest<1||rest>60)throw new Error('请检查游玩和休息分钟数');
    if(!ready||!sameUser())throw new Error('请重新打开成长记录');
    if(isMember())await exchange('configure',{limit,rest,password});
    else{M.rules(read(),limit,rest,now());save()}
  }
  async function clear(password){
    if(!ready||!sameUser())throw new Error('请重新打开成长记录');
    if(isMember())await exchange('clear',{password});
    else{read();clock.cleared=now()+1;save();J.forget(owner);await J.guest(now(),clock.cleared)}
  }

  // Take short, timestamped slices. One unfinished slice lives in memory.
  // A background transition, mode change or page exit closes it immediately.
  function sweep(t,force=false){
    if(!ready||!started||!sameUser()||blocked||!subject)return;
    read();
    if(cursor){
      const end=Math.min(t,activeAt+idle);
      // If another tab or phone has already reached the limit, never extend it.
      if(clock.until){cursor=0}
      else if(end<cursor){cursor=0;activeAt=t}
      else if(force||end===activeAt+idle||end-cursor>=period||
        clock.limit&&end-cursor+clock.used>=clock.limit*M.minute){
        let to=end;
        if(clock.limit)to=Math.min(to,Math.max(clock.last,cursor)+Math.max(0,clock.limit*M.minute-clock.used));
        const before=clock.until,rows=[];
        for(let a=Math.max(cursor,clock.cleared);a<to;){
          const b=Math.min(a+20000,to);
          rows.push(make('time',a,b));M.add(clock,a,b);a=b;
        }
        if(!before&&clock.until)rows.push(make('break',clock.last));
        if(rows.length){enqueue(rows);save()}
        cursor=0;
      }
    }
    if(clock.until&&clock.until<=t||clock.used&&!clock.until&&t-clock.last>=clock.rest*M.minute){
      M.refresh(clock,t);save();
    }
    showStatus(t);
    if(!cursor&&active(t))cursor=t;
  }
  function event(kind,details,topic,rank){
    if(!subject||!modes.has(kind)||blocked)return;
    if(!started){initQueue.push([kind,details,topic,rank]);return}
    if(held)return;
    const t=now();
    const ctx=M.context(subject,details);
    const boundary=['pause','resume','start','leave','finish'].includes(kind)
      ||ctx.mode!==context.mode||ctx.g!==context.g||ctx.d!==context.d;
    sweep(t,boundary);
    if(held)return;
    enqueue([make(kind,t,t,ctx)],topic,rank);
    if(kind==='pause')paused=true;
    if(kind==='resume'||kind==='start'||kind==='leave')paused=false;
    context=kind==='leave'?M.context(subject,{...ctx,mode:''}):ctx;
    if(boundary)cursor=active(t)?t:0;
    if(kind==='pause'||kind==='finish'||kind==='leave')sync();
  }
  window.PlayTime={event,report,configure,clear,label:M.label,get locked(){return held}};
  window.addEventListener('harboraccountchange',()=>{
    if(!ready||owner!==(A.user?.id||'guest'))bind();
    else if(!subject&&A.usageState)merge(A.usageState);
  });
  A.ready.then(()=>{
    if(!ready&&!A.unavailable)bind();
    if(!subject||!ready)return;
    if(document.readyState==='complete')begin();
    else window.addEventListener('load',begin,{once:true});
  });
  if(!subject)return;

  function begin(){
    if(started||!sameUser()||blocked)return;
    started=true;
    const t=activeAt=now();lastPost=t;
    M.refresh(read(),t);
    if(!clock.until){
      enqueue([make('enter',t)]);
      cursor=active(t)?t:0;
    }
    showStatus(t);
    for(const args of initQueue)event(...args);
    initQueue=[];
    // The controller may already have restored a paused game by window.load.
    const info=window.PlayActivity?.context();
    if(info){context=M.context(subject,info);paused=info.paused;if(paused)cursor=0}
    if(isMember()&&J.entries(owner,t,clock.cleared).length>2)sync();
    setInterval(tick,400);
  }
  function tick(){
    if(!started||blocked||hidden||document.hidden||!sameUser())return;
    const t=now();
    const due=t-lastPost>=period&&(active(t)||held||t-activeAt<idle+period*2||t-lastPost>=30000);
    // Close the current slice on the heartbeat even if the player just
    // switched games. Don't leave nearly a full period behind until next time.
    sweep(t,due);
    if(due)sync();
  }
  function wake(e){
    if(!ready||!started||blocked)return;
    const t=now();
    if(!held){
      if(blurred||t>=activeAt+idle||clock.limit||e.type==='click')sweep(t);
      if(!held){
        blurred=false;activeAt=t;
        if(!cursor&&active(t))cursor=t;
        return;
      }
    }
    if(!e.isTrusted||e.composedPath().includes(panel?.getRootNode().host))return;
    e.stopImmediatePropagation();if(e.cancelable)e.preventDefault();
  }
  for(const name of ['pointerdown','pointerup','keydown','click','wheel','touchstart'])window.addEventListener(name,wake,{capture:true,passive:false});
  function stop(page){
    if(!started||blocked||!sameUser())return;
    const t=now();
    sweep(t,true);cursor=0;
    if(page&&context.mode&&!held)enqueue([make('leave',t)]);
    sync(page||document.hidden);
  }
  function focus(){
    if(!started||document.hidden||blocked||!sameUser())return;
    hidden=false;blurred=false;
    const t=activeAt=now();
    if(!cursor)sweep(t);
    if(isMember()&&t>refreshDue){refreshDue=t+2000;sync()}
  }
  window.addEventListener('blur',()=>{blurred=true;stop(false)});
  window.addEventListener('focus',focus);
  document.addEventListener('visibilitychange',()=>{if(document.hidden){hidden=true;stop(false)}else focus()});
  window.addEventListener('pagehide',()=>{hidden=true;stop(true)});
  window.addEventListener('pageshow',e=>{if(e.persisted)focus()});
  window.addEventListener('storage',e=>{if(started&&e.key===J.keyOf(owner))sweep(now())});
  window.addEventListener('online',()=>sync());

  function showStatus(t){
    if(!started||!subject||!document.body)return;
    if(clock.until>t){
      warning?.remove();warning=null;
      if(!held)hold();
      displayedUntil=clock.until;
      const seconds=Math.ceil((clock.until-t)/1000);
      const stamp=[Math.floor(seconds/60),seconds%60].map(v=>String(v).padStart(2,'0')).join(':');
      if(countdown.textContent!==stamp)countdown.textContent=stamp;
      again.hidden=true;
    }else if(held){
      if(!clock.limit){release();return}
      if(t<displayedUntil)return;
      countdown.textContent='休息好啦！';again.hidden=false;
    }else if(clock.limit&&!paused){
      const left=clock.limit*M.minute-clock.used-(cursor?Math.max(0,t-cursor):0);
      if(left>0&&left<=10000&&!warning){
        warning=document.createElement('div');
        warning.setAttribute('role','status');warning.id='time-warning';
        warning.textContent='还有 '+Math.ceil(left/1000)+' 秒，准备休息一下';
        warning.style.cssText='pointer-events:none;position:fixed;top:max(8px,env(safe-area-inset-top));left:50%;transform:translateX(-50%);z-index:9998;white-space:nowrap;background:#003c53;color:#fffad5;padding:10px 16px;border-radius:28px;border:2px solid #ffd660;box-shadow:0 4px 12px #00405566;font:bold 15px system-ui';
        document.body.append(warning);
        setTimeout(()=>{warning?.remove()},2300);
      }else if(left>10000){warning?.remove();warning=null}
    }
  }
  function hold(){
    held=true;cursor=0;
    const pause=document.querySelector('#game.play [data-act=pause],#app [data-act=pause]');
    autoPause=!!pause&&!paused&&!document.querySelector('dialog[open],#pause-cover');
    if(autoPause)pause.click();
    window.dispatchEvent(new Event('harborbreak'));
    A.flush();
    if(!panel){
      const host=document.createElement('div');host.id='island-rest';
      const root=host.attachShadow({mode:'open'});
      document.body.append(host);
      root.innerHTML=`<style>
       dialog{font-family:system-ui,"Microsoft YaHei",sans-serif;text-align:center;box-sizing:border-box;max-width:340px;width:90vw;padding:0 20px 14px;border-radius:30px;border:3px solid #ffe497;color:#084e60;background:linear-gradient(#adf4f3 0%,#fffbe9 51%,#fff3ca);box-shadow:0 7px #c88a3f,0 18px 65px #002942b3;max-height:94dvh;overflow:auto}
       dialog::backdrop{background:#002c45c7;backdrop-filter:blur(6px)}
       img{height:clamp(70px,17dvh,143px);max-width:80%;object-fit:contain;margin-top:12px;filter:drop-shadow(0 6px 3px #09496136)}
       h2{margin:0;font-size:25px;line-height:1.35;color:#014d64}
       p{font-size:15px;line-height:1.6;margin:8px 0 0;color:#276275;font-weight:650}
       output{display:block;margin:10px auto 12px;font-weight:900;font-size:34px;letter-spacing:1px;color:#00677b;font-variant-numeric:tabular-nums}
       button{width:100%;font:800 18px system-ui;border:2px solid #ffe185;border-radius:26px;padding:10px;color:#613708;background:linear-gradient(#ffdf77,#ffb931);box-shadow:0 3px #bf7424;touch-action:manipulation}
       a{display:block;padding:12px 6px 6px;color:#145a69;font-size:16px;font-weight:750;text-underline-offset:4px}
       @media(max-height:460px){img{display:none}h2{margin-top:12px}}
      </style><dialog aria-labelledby="rest-heading"><img src="/science/art/captain.webp" alt="">
      <h2 id="rest-heading">靠岸休息一下</h2><p>进度已经保留。放下屏幕，<br>伸个懒腰，看看远处吧！</p>
      <output role="timer" aria-live="off"></output>
      <button type="button" hidden>继续探索</button><a href="/">回选科页</a></dialog>`;
      panel=root.querySelector('dialog');
      panel.addEventListener('cancel',e=>e.preventDefault());
      countdown=root.querySelector('output');again=root.querySelector('button');
      again.onclick=()=>{if(M.refresh(read(),now()).until<=now())release()};
      root.querySelector('a').onclick=async e=>{e.preventDefault();await A.flush();location.assign('/')};
    }
    if(!panel.open)panel.showModal();
    if(!syncing)queueMicrotask(()=>sync());
  }
  function release(){
    if(!held)return;
    held=false;panel.close();displayedUntil=0;
    if(autoPause)document.querySelector('dialog[open] [data-act=resume],#pause-cover [data-act=continue]')?.click();
    autoPause=false;
    const info=window.PlayActivity?.context();
    if(info){context=M.context(subject,info);paused=!!info.paused}
    const t=activeAt=now();cursor=active(t)?t:0;
    window.dispatchEvent(new Event('harborbreak'));
  }
})();
