(async()=>{
  'use strict';
  const {games,areas,levels,make,step,verify,copy,run,esc}=CodeBay;
  const root=document.querySelector('#game'), A=window.HarborAudio, L=window.CodeLedger, T=window.PlayActivity;
  const ids=areas.flatMap(z=>z.ids), pictures=['pilot','switch','crab','sail','pack','script','string','ice','rise'];
  const grades=Array.from('一二三四五六',g=>g+'年级'), recommend=[0,0,1,2,3,3];
  const $=s=>root.querySelector(s), seq=n=>Array.from({length:n},(_,i)=>i), choose=a=>a[Math.floor(Math.random()*a.length)];
  const button=(act,label,cls='',v='')=>`<button type="button" class="${cls}" data-act="${act}" data-v="${esc(v)}">${label}</button>`;
  const art=(id,cls='')=>`<img draggable="false" alt="" class="${cls}" src="art/${id}.webp">`;
  const badge=n=>'★'.repeat(n)+'☆'.repeat(3-n);
  const signal=k=>T?.signal(k);
  await L.ready;
  let meta=L.get('meta');
  if(!meta||typeof meta!=='object'||Array.isArray(meta))meta={};
  function voyage(x){
    if(!x||!Number.isInteger(x.d)||!levels[x.d]||!Number.isInteger(x.g)||x.g<1||x.g>6)return null;
    const list=(arr,n,ok)=>Array.isArray(arr)&&arr.length<=n&&arr.every(ok);
    const uint=n=>Number.isSafeInteger(n)&&n>=0;
    if(!list(x.order,4,t=>uint(t)&&t<4)||!uint(x.i)||x.i>=x.order.length||
       !list(x.stars,4,t=>uint(t)&&t<=3)||!list(x.keys,160,k=>typeof k==='string'&&k.length<=42)||
       ![x.won,x.miss,x.help,x.moves,x.wait].every(uint)||x.won>3||x.help>2||
       (x.seed!=null&&!uint(x.seed))||typeof x.extra!=='boolean')return null;
    return x;
  }
  let g=grades[meta.g-1]?+meta.g:3, d=Number.isInteger(meta.d)&&levels[meta.d]?meta.d:recommend[g-1];
  let zone=0, id, q, b, r, spec, showing='', timer=0, activeSince=0, frozen=false, busy='', result=null, dialog;
  const book={};
  for(const key of ids){
    const item=L.get(key)||{};
    book[key]={s:seq(20).map(i=>[1,2,3].includes(item.s?.[i])?item.s[i]:0),
      best:seq(20).map(i=>Number(item.best?.[i])||0),pending:Number(item.pending)||0,optimal:Number(item.optimal)||0,
      total:Number(item.total)||0, fixes:Number(item.fixes)||0, extras:Number(item.extras)||0,
      ms:Number(item.ms)||0, moves:Number(item.moves)||0, run:voyage(item.run), recent:Array.isArray(item.recent)?item.recent.slice(-6):[]};
  }
  const savePrefs=()=>{meta.g=g;meta.d=d;L.put('meta',meta)};
  const save=()=>{if(id&&r){book[id].run=r;L.put(id,book[id])}};
  const resumeAt=(k,tier=d)=>book[k].run?.d===tier?book[k].run:null;
  const passed=(k,tier=d)=>book[k].s.slice(tier*4,tier*4+4).filter(Boolean).length;
  const sum=(keys,fn)=>keys.reduce((v,k)=>v+fn(k),0);
  const done=keys=>sum(keys,k=>book[k].s.filter(Boolean).length);
  const stars=keys=>sum(keys,k=>book[k].s.reduce((a,b)=>a+b,0));
  const review=()=>ids.flatMap(k=>seq(20).filter(i=>book[k].pending&(1<<i)).map(i=>[k,i]));
  const frontier=keys=>keys.find(k=>passed(k)<4);
  const stats=(count,max)=>`<span class="cb-meter"><i style="width:${count/max*100}%"></i></span>`;
  const tabs=()=>`<nav class="cb-tabs" aria-label="选择难度">${levels.map((name,i)=>button('tier',name,d===i?'chosen':'',i)).join('')}</nav>`;
  const top=(back='')=>`<header class="cb-top">${back?button('home','‹ 海岛','cb-back'):'<span class="brand">研象科学园</span>'}${button('grade',grades[g-1]+' ▾','cb-grade')}${A.controls()}</header>`;
  const titles=(a,b)=>`<div class="cb-title"><strong>${a}</strong><small>${b}</small></div>`;
  const statLine=(a,b)=>`<span><b>${a}</b>${b}</span>`;
  const counter=()=>`<div class="cb-total">${statLine(done(ids)+'/'+ids.length*20,'已过关')}${statLine('★ '+stars(ids),'基础星星')}${statLine(sum(ids,k=>book[k].extras),'新海图')}</div>`;
  const nextKey=()=>games[meta.last]&&resumeAt(meta.last)?meta.last:frontier(ids);
  function setPage(cls,html){
    root.className=cls;
    root.innerHTML=html;
    root.scrollTop=0;
  }
  function home(){
    const next=nextKey();
    setPage('home',`${top()}<div class="cb-brand">${art('bot')}<div><h1>信息竞赛</h1><p>海岛编程队　★ ${stars(ids)}</p></div></div>
      <div class="cb-islands">${areas.map(({name,brief,ids:keys,i})=>button('zone',`${art(pictures[i])}<span class="cb-count">${done(keys)}/100</span><strong>${name}</strong><small>${brief}</small>`,'cb-island',i)).join('')}</div>
      <footer class="cb-foot">${button('book','航海册'+(review().length?'<i></i>':''),'cb-blue') }${button(next?'start':'random',next?(resumeAt(next)?'继续 · ':'出发 · ')+games[next].name:'挑战新海图','cb-gold',next||'')}</footer>`);
  }
  function menu(){
    const z=areas[zone];
    setPage('menu',`${top(true)}${titles(z.name,grades[g-1]+'推荐「'+levels[recommend[g-1]]+'」 · 难度任选')}${tabs()}
    <section class="cb-list">${z.ids.map(k=>{
      const spec=games[k], resume=resumeAt(k);
      return `<div class="cb-row">
      ${button('start',`${art(k)}<span><b>${spec.name}</b><small>${d<2?spec.brief:spec.skills[d]}</small></span><i>${resume?'继续':passed(k)===4?'再玩':'▶'}</i>`,'cb-launch',k)}
      ${button('pick',`<b>${passed(k)}/4</b>选关`,'cb-pick',k)}</div>`;
    }).join('')}</section>
    <footer class="cb-foot">${button('book','航海册','cb-blue') }${button('random','新海图 · 随机挑战','cb-gold',zone)}</footer>`);
  }
  function journal(){
    const todo=review(), total=sum(ids,k=>book[k].total), fixes=sum(ids,k=>book[k].fixes);
    setPage('cb-journal',`${top(true)}${titles('我的航海册','选游戏看本领，点关卡再挑战')}${counter()}${tabs()}
    <section class="cb-pages">
      ${todo.length?button('review',`复练 ${todo.length} 关　·　${games[todo[0][0]].name} ›`,'cb-gold'):''}
      <p>${total?'累计过关 '+total+' 次，出错后成功修正 '+fixes+' 次。平均首步用时 '+(sum(ids,k=>book[k].ms)/total/1000).toFixed(1)+' 秒，平均点选 '+(sum(ids,k=>book[k].moves)/total).toFixed(1)+' 次。':'独立过关得三星。用提示或试错得两星，看演示得一星。'}</p>
      <p>基础关独立完成 ${sum(ids,k=>book[k].s.filter(s=>s===3).length)} 关，达成最优解 ${sum(ids,k=>seq(20).filter(i=>book[k].optimal&(1<<i)).length)} 关。独立过关可移出复练。</p>
      ${areas.map(z=>`<h3>${z.name}　${done(z.ids)}/100${stats(done(z.ids),100)}</h3>
        ${z.ids.map(k=>button('pick',`${art(k)}<span>${games[k].name}<small>${games[k].skills[d]}</small></span><b>${passed(k)}/4 ›</b>`,'cb-skill',k)).join('')}`).join('')}
    </section>`);
  }
  function showDialog(title,html,pause=false){
    closeDialog();
    dialog=document.createElement('dialog');
    dialog.className='cb-pop';
    dialog.innerHTML=`<div class="${pause?'pause-card':'cb-panel'}"><h2>${title}</h2>${html}</div>`;
    dialog.addEventListener('cancel',e=>{e.preventDefault();if(!window.PlayTime?.locked)pause?unpause():closeDialog()});
    root.append(dialog);dialog.showModal();
  }
  function closeDialog(){
    if(dialog){dialog.close();dialog.remove();dialog=null}
  }
  function pick(k){
    const item=book[k];
    showDialog(games[k].name,`<p>${levels[d]} · ${games[k].skills[d]}</p>
      <div class="cb-choices">${seq(4).map(n=>{
        const i=d*4+n,s=item.s[i];
        return button('specific',`第 ${n+1} 关<b>${badge(s)}</b><small>${item.pending&(1<<i)?'待复练':item.optimal&(1<<i)?'最优解':item.best[i]?'最少点选 '+item.best[i]+' 次':'开始'}</small>`,'cb-blue',[k,d,n]);
      }).join('')}</div>
      ${button('extra','挑战新海图','cb-gold',k)}${button('close','返回','cb-blue')}`);
  }
  function grade(){
    showDialog('选择年级',`<p>年级只决定推荐难度，所有海岛都能玩</p><div class="cb-choices">${grades.map((v,i)=>button('setgrade',v+'<small>'+levels[recommend[i]]+'</small>',g===i+1?'cb-gold':'cb-blue',i+1)).join('')}</div>${button('close','返回','cb-blue')}`);
  }
  // Freeze only the active thinking time. Replays, pauses and background time
  // do not count toward time to first input.
  function stopClock(){
    if(activeSince&&r&&!r.moves)r.wait+=Math.max(0,Math.round(performance.now()-activeSince));
    activeSince=0;
  }
  function clock(){
    if(r&&!r.moves&&!frozen&&!busy&&!result&&!document.hidden&&!activeSince)activeSince=performance.now();
  }
  function cancel(){
    clearTimeout(timer);busy='';stopClock();
  }
  function leave(){
    cancel();closeDialog();frozen=false;
    if(r)save();
    q=b=r=id=spec=result=null;
  }
  function go(hash,replace=false){
    if(window.PlayTime?.locked)return;
    if(location.hash!=='#'+hash)history[replace?'replaceState':'pushState'](null,'','#'+hash);
    route();
  }
  function route(){
    if(window.PlayTime?.locked)return;
    leave();
    const [where,key]=location.hash.slice(1).split('/');
    showing=where;
    if(where==='play'&&games[key]&&book[key].run){
      try{return open(key)}catch(e){
        console.warn('Cannot restore mission',e);
        book[key].run=null;r=null;
        L.put(key,book[key]);return go('zone/'+games[key].zone,true);
      }
    }
    T?.menu(g,d);A.setScene('harbor');
    if(where==='zone'&&areas[+key]){zone=+key;menu()}
    else if(where==='book')journal();
    else{showing='home';home()}
  }

  // One unfinished voyage per mini-game. Completed stages commit immediately.
  function create(k,tier=d,n,extra=false,single=false){
    leave();d=tier;meta.last=k;savePrefs();
    const first=n??seq(4).find(i=>!book[k].s[d*4+i])??0;
    const order=single?[first]:seq(4).map(i=>(first+i)%4);
    book[k].run={d,g,extra,order,i:0,keys:[],help:0,miss:0,wait:0,moves:0,won:0,stars:[]};
    L.put(k,book[k]);go('play/'+k,showing==='play');
  }
  function start(k){
    if(!resumeAt(k))return create(k);
    book[k].run.g=g;
    meta.last=k;savePrefs();go('play/'+k);
  }
  function challenge(k,tier,n){
    const prev=book[k].recent;
    let candidate;
    for(let i=0;i<18;i++){
      try{
        const mission=make(k,tier,n,crypto.getRandomValues(new Uint32Array(1))[0],true);
        const {keys}=verify(mission);
        const stamp=CodeBay.base(games[k].html(mission,mission.start)+mission.goal+keys.join(','),tier,0);
        candidate={mission,stamp};
        if(!prev.includes(stamp))break;
      }catch{}
    }
    if(!candidate)throw Error('No valid chart');
    book[k].recent=[...prev.slice(-5),candidate.stamp];
    return candidate.mission;
  }
  function scene(){A.setScene(['buoy','reef','radio','dock','dock','reef','radio','buoy','dock'][zone])}
  function open(k){
    id=k;spec=games[id];zone=spec.zone;r=book[id].run;
    d=r.d;g=grades[r.g-1]?+r.g:g;
    if(!voyage(r))throw Error('Invalid voyage');
    T?.start(k,g,d,true);scene();
    stage();
  }
  function stage(){
    const n=r.order[r.i];
    q=r.extra&&r.seed==null?challenge(id,d,n):make(id,d,n,r.seed,r.extra);
    verify(q);r.seed=q.seed;
    b=run(q,r.keys);
    result=null;save();
    setPage('play '+id,`<header class="cb-playing">
      ${button('pause','<i></i><i></i>','cb-pause')}
      <b>${spec.name}<small>${levels[d]} · ${r.extra?'新海图':'第 '+(n+1)+' 关'}</small></b>
      <span class="cb-dots">${r.order.map((x,i)=>`<i class="${i===r.i?'current':i<r.i?'past':''}">${i<r.i?'✓':x+1}</i>`).join('')}</span>
    </header><div class="cb-target">${art(id)}<div><em>本关目标</em><strong>${esc(q.goal)}</strong></div></div>
    <div class="cb-tip">${esc(q.tip)}</div>
    <div class="cb-deck"><div class="cb-board"></div><div class="cb-layer" aria-live="polite"></div></div>
    <footer class="cb-tools">${button('undo','<b>↶</b>撤销','cb-blue')}${button('reset','<b>↻</b>重来','cb-blue')}${button('hint','<b>?</b>提示','cb-blue')}${button('test',esc(q.test||'验证')+' ▶','cb-gold')}</footer>`);
    $('.cb-pause').setAttribute('aria-label','暂停');
    draw();
    if(r.won)present(spec.judge(q,copy(b)),true);
    clock();
  }
  function draw(state=b){
    $('.cb-board').innerHTML=spec.html(q,state);
    for(const act of ['undo','reset'])$('[data-act='+act+']').disabled=!r.keys.length||!!busy||!!result;
    $('[data-act=test]').disabled=!!busy||!!result;
    $('.cb-tools [data-act=hint]').disabled=!!busy||!!result;
  }
  const layer=html=>{$('.cb-layer').innerHTML=html};
  function overlay(kind,title,body,buttons,detail=''){
    layer(`<section class="cb-result ${kind}"><div class="cb-prize">${kind==='cb-win'?seq(13).map(i=>`<i style="--i:${i}"></i>`).join(''):''}
      ${art(kind==='cb-win'?'bot':kind==='cb-miss'?'patch':'base')}<h2>${title}</h2>${detail}
      <p>${esc(body)}</p><div>${buttons}</div></div></section>`);
  }
  function dismiss(){
    cancel();result=null;layer('');draw();clock();
  }
  function mark(){
    if(!r.extra)book[id].pending|=1<<(d*4+q.n);
  }
  function present(v,restored=false){
    stopClock();busy='';result=v.ok?'win':'miss';
    const item=book[id], idx=d*4+q.n;
    const score=v.score?`<small>${esc(v.score)}</small>`:'';
    if(!v.ok){
      r.miss++;mark();signal('wrong');A.play('retry');
      overlay('cb-miss','再试一次',v.msg,button('hint','看提示','cb-blue')+button('dismiss','去修改','cb-gold'),score);
    }else{
      if(!restored){
        r.won=r.help===2?1:r.help||r.miss?2:3;
        r.stars.push(r.won);
        if(!r.extra){
          item.s[idx]=Math.max(item.s[idx],r.won);
          item.best[idx]=Math.min(item.best[idx]||Infinity,r.keys.length);
          if(v.optimal)item.optimal|=1<<idx;
          if(r.won===3)item.pending&=~(1<<idx);
        }else item.extras++;
        item.total++;item.ms+=r.wait;item.moves+=r.moves;
        if(r.miss)item.fixes++;
        signal('right');A.play('win',r.i+1);
      }
      const suffix=v.optimal===true?'最优解！':v.optimal===false?'过关啦！':r.won===3?'漂亮！':'闯关成功！';
      overlay('cb-win',suffix,q.idea,
        button('again',v.optimal===false?'试试更优':'再玩一次','cb-blue')+button('next',r.i===r.order.length-1?'收星星':'下一关 ›','cb-gold'),
        `<div class="cb-stars">${Array.from(badge(r.won),(s,i)=>`<b style="--i:${i}">${s}</b>`).join('')}</div><strong>${esc(v.msg)}</strong>${score}`);
    }
    save();draw();
  }
  function hint(){
    stopClock();r.help=Math.max(r.help,1);mark();result='hint';save();
    signal('hint');A.play('hint');
    overlay('cb-clue','船长提示',q.hint,button('demo','看演示','cb-blue')+button('dismiss','我来试','cb-gold'));
    draw();
  }
  function animate(states,demo){
    stopClock();busy=demo?'demo':'test';result=null;
    const count=states.length;
    let i=0;
    const play=()=>{
      draw(states[i++]);
      if(demo)A.play('move',i);
      layer(`<div class="cb-watching">${demo?'解法演示':'运行中'}　${i}/${count}${button(demo?'dismiss':'skip',demo?'我来试':'跳过','cb-back')}</div>`);
      timer=setTimeout(()=>{
        if(i<count)return play();
        if(!demo)return present(spec.judge(q,copy(b)));
        busy='';result='shown';
        layer(`<div class="cb-watching">演示完成　${button('demo','再看一次','cb-back')}${button('dismiss','我来试','cb-gold')}</div>`);
      },demo?Math.max(260,Math.min(610,6500/count)):280);
    };
    play();
  }
  function demo(){
    signal('demo');r.help=2;mark();save();
    const {keys}=verify(q), states=[q.start];
    for(const k of keys)states.push(step(q,states.at(-1),k));
    animate(states,true);
  }
  function test(){
    const frames=spec.frames?.(q,copy(b))||[];
    if(frames.length)animate(frames,false);
    else present(spec.judge(q,copy(b)));
  }
  function move(key){
    if(r.keys.length>=160){
      result='limit';overlay('cb-clue','休整一下','这次点选太多了，撤销几步或重来试试。',button('dismiss','知道了','cb-gold'));return;
    }
    const next=step(q,b,key);
    if(next==null||JSON.stringify(next)===JSON.stringify(b)){A.play('menu');return}
    stopClock();r.moves++;r.keys.push(key);b=next;A.play('move',r.moves);
    draw();save();
  }
  function pause(){
    if(frozen||!r)return;
    if(busy||result==='shown')dismiss();
    stopClock();frozen=true;save();signal('pause');A.setScene('paused');
    showDialog('休息一下',`<p>${spec.name} · ${spec.skills[d]}</p>${A.controls()}
      ${button('resume','继续游戏','cb-gold')}${button('exit','返回海岛 · 已保存','cb-blue')}`,true);
  }
  function unpause(){
    closeDialog();frozen=false;signal('resume');scene();clock();
  }
  function advance(repeat){
    if(!r.won)return;
    if(repeat)r.stars.pop();
    else if(r.i+1===r.order.length)return finish();
    else r.i++;
    if(!repeat)delete r.seed;
    Object.assign(r,{won:0,keys:[],help:0,miss:0,wait:0,moves:0});
    stage();
  }
  function finish(){
    const earned=r.stars.reduce((x,y)=>x+y,0), count=r.order.length;
    const k=id,old=book[k],more=frontier(areas[zone].ids.filter(key=>key!==k));
    signal('finish');old.run=null;L.put(k,old);r=null;
    cancel();A.play('finish');A.setScene('harbor');
    history.replaceState(null,'','#zone/'+zone);showing='end';
    setPage('cb-end',`${art('bot')}<h1>航行完成！</h1>
      <div class="cb-title">${spec.name} · ${levels[d]}<strong>★ ${earned} / ${count*3}</strong></div>
      <p>这次练了「${spec.skills[d]}」</p>
      ${button('extra','新海图 · 再来一组','cb-gold',k)}
      ${more?button('start','下一站 · '+games[more].name,'cb-blue',more):d<4?button('up','试试「'+levels[d+1]+'」','cb-blue'):''}
      ${button('exit','返回海岛','cb-blue')}`);
  }

  root.addEventListener('click',e=>{
    const el=e.target.closest('button[data-act]');
    if(!el||!root.contains(el)||el.disabled)return;
    const {act,v}=el.dataset;
    if(window.PlayTime?.locked&&act!=='pause')return;
    if(frozen&&!['resume','exit','music','sound'].includes(act))return;
    if(busy&&!['skip','dismiss','pause'].includes(act))return;
    if(result&&['test','step','undo','reset'].includes(act))return;
    A.unlock();
    if(['sound','music'].includes(act)){
      meta[act]=!meta[act];A.toggle(el,meta);savePrefs();return;
    }
    if(!['step','test','hint','demo','next'].includes(act))A.play('menu');
    switch(act){
      case 'home':return go('home');
      case 'zone':return go('zone/'+v);
      case 'exit':return go('zone/'+zone,true);
      case 'book':return go('book');
      case 'tier':d=+v;savePrefs();return route();
      case 'up':d++;savePrefs();return go('zone/'+zone,true);
      case 'grade':return grade();
      case 'setgrade':g=+v;d=recommend[g-1];savePrefs();return route();
      case 'close':return closeDialog();
      case 'start':return start(v);
      case 'pick':return pick(v);
      case 'review':{
        const [k,i]=review()[0];return create(k,Math.floor(i/4),i%4,false,true);
      }
      case 'specific':{
        const [k,t,n]=v.split(',');return create(k,+t,+n,false,true);
      }
      case 'extra':return create(v,d,undefined,true);
      case 'random':return create(choose(v===''?ids:areas[+v].ids),d,undefined,true);
      case 'pause':return pause();
      case 'resume':return unpause();
      case 'step':return move(v);
      case 'undo':case 'reset':
        if(act==='undo')r.keys.pop();else r.keys=[];
        b=run(q,r.keys);draw();save();return;
      case 'test':return test();
      case 'skip':cancel();return present(spec.judge(q,copy(b)));
      case 'hint':return hint();
      case 'dismiss':return dismiss();
      case 'demo':return demo();
      case 'again':return advance(true);
      case 'next':return advance(false);
    }
  });
  window.addEventListener('hashchange',route);
  window.addEventListener('pagehide',()=>{stopClock();save()});
  window.addEventListener('pageshow',e=>{if(e.persisted)clock()});
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden&&r&&!frozen)pause();
    else if(!document.hidden)clock();
  });
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&r&&!frozen&&!window.PlayTime?.locked){e.preventDefault();pause()}
  });
  meta.music=meta.music!==false;meta.sound=meta.sound!==false;
  A.settings(meta);route();
})();
