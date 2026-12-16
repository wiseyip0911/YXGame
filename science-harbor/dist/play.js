(()=>{
  'use strict';
  const $=s=>document.querySelector(s),game=$('#game'),S=Science,L=Logbook,A=HarborAudio;
  const {modes,levels,grades,img,zones,routes,hub,suggest}=S,list=zones.flatMap(z=>z.ids);
  let g=0,d=1,z=0,m='',r=null,spec=null,q=null,prefs,verdictTimer,drag,trialTimer,detach;
  const button=(act,label,v='',cls='',attr='')=>`<button type="button" data-act="${act}" data-v="${v}" class="${cls}" ${attr}>${label}</button>`;
  const age=()=>g?grades[g-1]+'年级':'自由探索';
  const label=()=>`${age()} · ${levels[d]}`;
  const back=(dest,title)=>button(dest,`<svg width="14" height="22" viewBox="0 0 14 22"><path d="M11 3L3 11L11 19" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>${title}`,'','back');
  const head=(dest,title,center)=>`<header>${back(dest,title)}<b>${center}</b>${A.controls()}</header>`;
  const saved=k=>L.stats(k,g,d);
  const medal=k=>{
    const log=L.album(k),goal=modes[k].predictSkill;
    if(goal)return (log[goal]?.[1]||0)>0;
    return Object.values(log).some(t=>t[1]>0)||(saved(k).counts?.[0]||0)>0;
  };
  const badge=()=>`★ ${list.filter(medal).length} / ${list.length}`;
  const gradeBtn=()=>button('years',age()+' ▾','','age-pick');
  const chooser=()=>`<dialog class="age-dialog"><h2>从哪儿开始？</h2><p>年级只作推荐，所有游戏都能玩</p>
    ${button('grade','自由探索',0,'gold')}<div class="years">${[...grades].map((a,i)=>button('grade',a+'年级',i+1,'gold')).join('')}</div>${button('close','返回','','reset')}</dialog>`;
  const chooseZone=()=>`<nav class="sectors" aria-label="选择海域">${zones.map((v,i)=>button('zone',img(v.icon)+`<span>${v.name}</span>`,i,'sector',`aria-pressed="${z===i}"`)).join('')}</nav>`;
  function render(cls,html,scene='harbor'){
    cleanup();
    clearTimeout(verdictTimer);drag=null;
    game.className=cls;game.innerHTML=html;
    A.setScene(scene);window.scrollTo(0,0);
  }
  function go(screen,...args){
    const h='#'+[screen,...args].join('/');
    if(location.hash!==h)history.pushState(null,'',h);
    route();
  }
  function home(){
    const last=L.read('last');
    g=L.read('year',last?.g||0);
    d=L.read('tier'+g,g>0&&g<3?0:g===6?2:1);
    render('home',`<header><div class="brand"><span>⚓︎</span>研象科学园</div>${A.controls()}</header>
      <div class="headline"><h1>潮汐科学港</h1><strong>小小科学家，出发！</strong></div>
      <div class="depart"><div>${gradeBtn()}${last?button('last','继续探索  ›','','smallgold'):'<strong>选个地方出发</strong>'}</div>
      <div class="destinations">${zones.map((v,i)=>button('island',`<span class="island-pic">${img(v.icon)}</span><span><b>${v.name}</b><small>${v.hint}</small></span><em>›</em>`,i,'island'+(v.featured?' featured':''))).join('')}</div></div>${chooser()}`);
  }
  function menu(){
    L.save('tier'+g,d);L.save('year',g);L.save('last',{g,d,z});
    const v=zones[z],ids=[...v.ids],pick=suggest[g][z];
    if(g!==0)ids.unshift(...ids.splice(ids.indexOf(pick),1));
    render('menu',`${head('home','海图',gradeBtn())}
      ${chooseZone()}
      <div class="levels"><strong>难度</strong><div>${levels.map((l,i)=>button('level',l,i,'',`aria-pressed="${i===d}"`)).join('')}</div></div>
      <div class="gallery">${ids.map(k=>button('open',`<span class="land">${img(k)}${L.resume(k,g,d)?'<span class="resume">继续 ›</span>':medal(k)?'<span class="won">★</span>':g&&k===pick?'<span class="resume rec">推荐</span>':''}</span>
        <span class="brief"><strong>${modes[k].name}</strong><span>${modes[k].brief}</span></span><small class="field-score">探索 ${S.found(L.album(k))}/${S.catalog[k].length}</small>`,k,'poster')).join('')}</div>
      <footer>${button('log','我的图鉴  ›','','loglink')}<span class="award-total">${badge()}</span>${button('journeys',L.read('voyage')?'继续远航':'跨岛远航','','smallgold')}</footer>${chooser()}`);
  }
  function journeys(){
    const v=L.read('voyage');
    const entries=routes.map(([title,...stops],i)=>{
      const done=L.read('pass'+i,0);
      const label=v?.id===i?'继续第 '+(v.i+1)+' 站':done?'已完成 '+done+' 次':'出发  ›';
      return button('sail',`<div><strong>${title}</strong><small>${label}</small></div><div class="hops">${img(S.covers[i])}</div>`,i,'expedition',`aria-label="${title}，${stops.map(k=>modes[k].name).join('、')}，${label}"`);
    }).join('');
    render('log journey',`${head('menu','选关',label())}<div class="banner">${img('bay-harbor')}<h1>跨岛远航</h1><strong>每条航线 4 站</strong></div>
      <section class="records">${entries}</section>${v?button('voyage',`继续「${routes[v.id][0]}」第 ${v.i+1} 站`,'','gold'):'<p>选一条航线，去四个不同的地方！</p>'}
      <dialog class="replace"><h2>开始新航线？</h2><p>当前远航会结束，发现卡会留下。</p>${button('replace','出发','','gold')}${button('close','先不换','','reset')}</dialog>`);
  }
  function log(){
    render('log',`${head('menu','选关','我的图鉴')}${chooseZone()}
      <section class="records">${zones[z].ids.map(k=>{
        const st=saved(k),w=st.weak?.length||0,entries=Object.values(L.album(k));
        const n=entries.length||st.notes?.length||0;
        const star=medal(k)?'已获星':modes[k].predictSkill?'预测正确摘星':'自主完成摘星';
        const desc=`<div><b>${modes[k].name}${n?'  ›':''}</b><small>${n?'发现 '+n+' 项 · ':''}${star}</small></div>`;
        return `<article>${button(n?'cards':'open',img(k)+desc,k,'card-cover')}
          ${button(w?'review':'open',w?'回练 '+w:L.resume(k,g,d)?'继续':'探索',k,'smallgold')}</article>`;
      }).join('')}</section><p>点插图看累计发现 · 回练跟随当前难度</p><dialog class="cards"></dialog>`);
  }
  function cards(k){
    const sheet=$('dialog.cards');
    let entries=Object.entries(L.album(k)).reverse();
    if(!entries.length)entries=(saved(k).notes||[]).map(card=>[S.task(k,g,d,card).skill,[0,0,g,d,card]]);
    sheet.innerHTML=`<div class="card-photo">${img(k)}<h2>${modes[k].name} · 发现卡</h2></div><ol>${entries.map(([key,[n,solo,year,tier,x]])=>{
      const a=S.task(k,year,tier,x);
      const outcome=a.prediction?'首次预测正确 '+solo+' / '+n:!a.field&&modes[k].predictSkill?'已探索 '+n+' 次':'自主完成 '+solo+' / '+n;
      return `<li><b>${a.skill}</b>${a.idea}${n?`<small>${outcome}</small>`:''}</li>`;
    }).join('')}</ol>${button('close','收好卡片','','gold')}`;
    sheet.showModal();sheet.scrollTop=0;A.play('hint');
  }
  function play(voyage=null){
    if(voyage){
      r=voyage;m=r.m;g=r.g;d=r.d;z=hub(m);
    }else r=L.resume(m,g,d)||S.round(m,g,d,saved(m),false,undefined,L.album(m));
    spec=modes[m];
    L.save('last',{g,d,m,z,cruise:!!voyage});L.save('tier'+g,d);
    render('play '+m,`<header>${back(voyage?'journeys':'menu',voyage?'航线':'选关')}<b>${voyage?routes[r.id][0]:label()}</b>${button('pause','Ⅱ','','round-f','aria-label="暂停"')}</header>
      <section class="scene"><div class="landscape">${img(m)}<span>${spec.name}</span><b id="meter"></b></div>
      <div class="goal"><div>${img('target-flag')}<b id="flag">本关目标</b></div><strong id="task"></strong></div>
      <div id="ocean"><div id="board"><div id="clue"></div><div class="playfield"></div></div><div id="stage-effect" aria-hidden="true"></div></div>
      <div id="actions"></div></section>
      <dialog class="pause-card"><h2>${spec.name}</h2>${img('captain')}<p>进度已自动保存</p>${A.controls()}${button('resume','继续玩','','gold')}${voyage?button('journeys','查看航线','','reset'):button('again','重新开一局','','reset')}</dialog>`,spec.scene);
    const modal=$('dialog');
    modal.onclose=()=>{if(modal.isConnected&&game.classList.contains('play'))A.setScene(spec.scene)};
    paint();
  }
  function cleanup(){
    clearTimeout(trialTimer);trialTimer=null;
    if(typeof detach==='function')detach();
    detach=null;
  }
  function paint(){
    cleanup();
    L.round(r);q=S.current(r);
    spec=q.tide?S.tideSpec(m):q.field?{...S.fieldSpec,scene:modes[m].scene,name:modes[m].name}:modes[m];
    $('#meter').textContent=(r.review?'回练 · ':'第 ')+(r.i+1)+' / '+r.qs.length+(r.review?'':r.stops?' 站':' 关');
    $('#task').textContent=q.goal;
    $('#task').classList.toggle('long',q.goal.length>11);
    $('#flag').textContent=q.prediction?'本关预测':q.field?'探索目标':'本关目标';
    const text=r.done?q.idea:r.note==='demo'?'看一看示范，再点下方按钮验证':r.note==='hint'?spec.clue(q,r.b):r.note==='retry'?spec.error(q,r.b):q.instruction.replace('{count}',m==='power'&&!q.prediction&&!q.field?spec.count(r.b):'');
    const clue=$('#clue');clue.className=r.note?'shown '+r.note:'';
    clue.textContent=text;
    $('#announce').textContent=q.goal+'，'+text;
    const field=$('.playfield');
    if(m==='moon'&&drag&&field.querySelector('.orbit')){
      for(const orb of field.querySelectorAll('.orb'))orb.setAttribute('aria-pressed',String(+orb.dataset.v===r.b[0]));
      const t=document.createElement('template');t.innerHTML=spec.html(q,r.b);
      field.querySelector('.earth-view').replaceChildren(...t.content.querySelector('.earth-view').childNodes);
    }else field.innerHTML=spec.html(q,r.b,(q.prediction||q.delayed)?r.done||r.help===2||q.delayed&&r.note==='retry':undefined,r.note);
    field.inert=r.done||r.help===2;
    if(!field.inert&&spec.mount)detach=spec.mount(field,q,r.b,change);
    $('#board').className=r.done?'discovered':r.note;
    const action=spec.action?.(q,r.b,r.note)||{};
    $('#actions').inert=false;
    $('#actions').innerHTML=r.done?`<span class="chain">${r.results.at(-1)===0?(q.prediction?'★ 预测正确':spec.predictSkill?'✓ 完成探索':'★ '+(r.chain>1?r.chain+' 连胜':'自主完成')):r.help===2?'看懂示范':r.help?'带提示完成':'自己改对'}</span>${button('next',r.i===3?'看收获  ›':r.stops?'下一站  ›':'下一关  ›','','gold next')}`:
       `${button('reset','复位','','tip',r.help===2?'disabled':'')}${button('test',action.label||(q.prediction?'验证预测':spec.test),'','gold test',action.disabled?'disabled':'')}${button('hint',r.help===2?'已示范':r.help||r.wrong.length>=2?'示范':'提示','','tip',r.help===2?'disabled':'')}`;
  }
  function clearFx(){
    clearTimeout(verdictTimer);const stage=$('#stage-effect');if(stage)stage.replaceChildren();
  }
  function feedback(state){
    const pass=state==='success';
    A.play(pass?spec.scene==='fish'?'catch':'win':'retry',r.chain);
    const stage=$('#stage-effect');
    stage.innerHTML=`<div class="verdict ${state}"><div class="verdict-art">${img(pass?'bay-cheer':'bay-retry')}<strong class="ribbon">${pass?q.prediction?'验证啦！':spec.win:'再试一次'}</strong></div></div>`;
    HarborEffects.spray(stage,stage.clientWidth/2,stage.clientHeight*.52,pass?'reward':'bubbles-out',pass?17:10,stage.clientWidth*.42);
    verdictTimer=setTimeout(clearFx,pass?960:720);
  }
  function result(){
    const solo=r.results.filter(v=>!v).length,names=['自主完成','自己改对','用过提示','看过示范'];
    if(r.stops){L.save('pass'+r.id,L.read('pass'+r.id,0)+1);L.save('voyage',null)}
    else {L.save('r'+m,r.review?L.read('keep'+m):null);L.save('keep'+m,null)}
    L.save('last',{g,d,z});
    render('result',`${head('menu','选关',label())}
      <div class="prize">${img(m)}<div><h1>${solo===4?'全程自主通关！':'探险完成！'}</h1><strong>${r.stops?routes[r.id][0]:spec.name} · 最长连胜 ${r.best}</strong></div></div>
      <section class="scorecard"><h2>这次的发现<small>自主 ${solo} / 4</small></h2>
        <ul>${r.qs.map((card,i)=>{
          const a=S.task(r.stops?.[i]||m,g,d,card);
          return `<li><div><strong>${a.goal}</strong><small>${a.idea}</small></div><b class="k${r.results[i]}">${a.prediction&&r.results[i]===0?'预测正确':names[r.results[i]]}</b></li>`;
        }).join('')}</ul></section>
      <div class="outro">${!r.stops&&saved(m).weak?.length?button('review','回练一下',m,'outline'):button('log','我的图鉴','','outline')}${r.stops?button('journeys','再选航线','','gold'):button('again','再探一次','','gold')}</div>`,spec.scene);
    A.play('finish');
    HarborEffects.spray(game,game.clientWidth/2,game.clientHeight*.2,'finale',19,game.clientWidth*.47);
  }
  function launch(k,review=false){
    const prior=L.resume(k,g,d);
    if(review&&prior&&!prior.review)L.save('keep'+k,prior);
    L.round(S.round(k,g,d,saved(k),review,undefined,L.album(k)));go('play',g,d,k);
  }
  function sail(id){
    L.round(S.cruise(routes[id].slice(1),g,d,id,L.read('pass'+id,0),undefined,L.album));
    go('voyage',g,d);
  }
  function route(){
    const [page,year,tier,key]=location.hash.slice(1).split('/');
    if(!/^[0-6]$/.test(year)||!/^[012]$/.test(tier))return home();
    g=Number(year);d=Number(tier);
    if(page==='play'&&list.includes(key)){m=key;z=hub(m);play();return}
    z=/^\d+$/.test(key)&&zones[Number(key)]?Number(key):0;
    if(page==='log')log();
    else if(page==='voyage'&&L.read('voyage'))play(L.read('voyage'));
    else if(page==='journeys'||page==='voyage')journeys();
    else menu();
  }
  function change(k){
    if(trialTimer||!S.edit(r,k))return;
    clearFx();paint();
    if(spec.hear)A.instrument(spec.hear,q,r.b,k);
    else A.play('move');
    if(spec.auto?.(q,r.b,k))submit(true);
  }
  function finishTrial(){
    const state=S.test(r);if(state==='skip')return;
    if(r.done)L.record(r);
    clearFx();paint();feedback(state);
  }
  function submit(auto=false){
    if(trialTimer||r.done)return;
    const action=auto?null:spec.action?.(q,r.b,r.note);
    if(action?.disabled)return;
    if(action?.key!=null){change(action.key);return}
    clearFx();
    const field=$('.playfield');
    const ms=spec.run&&!matchMedia('(prefers-reduced-motion: reduce)').matches?spec.run(field,q,r.b):0;
    if(!ms){finishTrial();return}
    field.inert=true;
    $('#actions').inert=true;
    trialTimer=setTimeout(finishTrial,ms);
  }
  game.addEventListener('click',e=>{
    const t=e.target.closest('[data-act]');
    if(!t||t.disabled)return;
    A.unlock();
    const {act,v}=t.dataset;
    if(['sound','music'].includes(act)){prefs[act]=!prefs[act];L.save('prefs',prefs);A.toggle(t,prefs);return}
    switch(act){
      case 'home':go('home');break;
      case 'last':{const a=L.read('last');if(a.cruise&&L.read('voyage'))go('voyage',a.g,a.d);else if(a.m)go('play',a.g,a.d,a.m);else go('menu',a.g,a.d,a.z||0);break}
      case 'years':$('.age-dialog').showModal();break;
      case 'grade':g=+v;L.save('year',g);d=L.read('tier'+g,g>0&&g<3?0:g===6?2:1);go('menu',g,d,game.classList.contains('home')?0:z);break;
      case 'island':go('menu',g,d,v);break;
      case 'zone':go(game.classList.contains('log')?'log':'menu',g,d,v);break;
      case 'level':history.replaceState(null,'','#menu/'+g+'/'+v+'/'+z);route();break;
      case 'menu':go('menu',g,d,z);break;
      case 'log':go('log',g,d,z);break;
      case 'journeys':go('journeys',g,d,z);break;
      case 'sail':{
        const old=L.read('voyage');
        if(!old)sail(+v);
        else if(old.id===+v)go('voyage',old.g,old.d);
        else {const modal=$('.replace');modal.querySelector('[data-act=replace]').dataset.v=v;modal.showModal()}
        break;
      }
      case 'replace':sail(+v);break;
      case 'voyage':go('voyage',g,d);break;
      case 'cards':cards(v);break;
      case 'close':$('dialog[open]').close();break;
      case 'open':go('play',g,d,v);break;
      case 'review':launch(v,true);break;
      case 'again':launch(m);break;
      case 'pause':if(trialTimer)paint();A.setScene('paused');$('dialog').showModal();break;
      case 'resume':$('dialog').close();break;
      case 'change':change(v);break;
      case 'reset':if(!r.done&&r.help!==2){r.b=S.clone(q.start);r.note='';clearFx();paint();A.play('hint')}break;
      case 'hint':S.help(r);clearFx();paint();A.play('hint');break;
      case 'test':submit();break;
      case 'next':if(S.next(r))result();else if(r.stops)play(r);else{clearFx();paint()}break;
    }
  });
  game.addEventListener('touchstart',e=>{if(e.target.closest('.orbit')&&e.cancelable)e.preventDefault()},{passive:false});
  game.addEventListener('pointerdown',e=>{
    const el=e.target.closest('.orbit');
    if(!el||r.done||r.help===2)return;
    const box=el.getBoundingClientRect();
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,box,key:e.target.closest('.orb')?.dataset.v};
  });
  game.addEventListener('pointercancel',()=>{drag=null});
  game.addEventListener('pointermove',e=>{
    if(!drag||drag.id!==e.pointerId)return;
    if(!drag.moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<9)return;
    if(!drag.moved){game.setPointerCapture(e.pointerId);drag.moved=true}
    const a=drag.box,dx=e.clientX-a.x-a.width/2,dy=e.clientY-a.y-a.height/2;
    if(Math.hypot(dx,dy)<a.width*.18)return;
    const n=q.choices.length;
    change(q.choices[(Math.round(Math.atan2(-dy,dx)*n/(Math.PI*2))+n)%n]);
  });
  game.addEventListener('pointerup',e=>{
    if(e.pointerType==='touch'&&drag&&!drag.moved&&drag.key!=null)change(drag.key);
    drag=null;
  });
  window.addEventListener('hashchange',route);
  window.addEventListener('load',()=>{prefs=L.read('prefs',{music:true,sound:true});A.settings(prefs);route()});
})();
