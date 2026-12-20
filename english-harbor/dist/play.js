window.addEventListener('load',()=>{
  'use strict';
  const H=Harbor,A=HarborAudio,FX=HarborEffects,S=Logbook;
  const $=q=>document.querySelector(q), root=$('#game');
  const {grades,levels,modes}=H;
  const prefs={voice:true,music:true,sound:true,grade:0,level:{},topic:{},...S.read('prefs',{})};
  let g=prefs.grade||1, d=prefs.level[g]??(g<3?0:1), r, screen, paused=false;
  let timers=new Set(), promptState='', fallback=false, frozen=false, drag;
  const title=i=>grades[i-1]+'年级', selected=()=>title(g)+' · '+levels[d];
  const pic=(src,cls='')=>`<img class="${cls}" src="art/${src}.webp" draggable="false" alt="">`;
  const svg=(path,n=23)=>`<svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
  const icons={
    back:svg('<path d="m15 5-7 7 7 7"/>',19),
    gear:svg('<circle cx="12" cy="12" r="8"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2m10-10 2-2"/><circle cx="12" cy="12" r="3"/>'),
    play:svg('<path d="m7 4 12 8-12 8Z" fill="currentColor"/>',16),
    pause:svg('<path d="M8 6v12m8-12v12" stroke-width="4"/>'),
    speak:svg('<path d="M3 9h4l5-5v16l-5-5H3zM16 9q3 3 0 6M19 5q7 7 0 14"/>'),
    ear:svg('<path d="M5 9a7 7 0 1 1 12 5c-1.7 1.7-1.7 7-6 7a4 4 0 0 1-4-4m2-7a3 3 0 1 1 5 2l-2 3"/>'),
    badge:svg('<path d="m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#ffc348"/>',18),
    book:svg('<path d="M12 6q-5-3-10-1v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/>',20),
    bulb:svg('<path d="M9 17c0-3-4-4-4-8a7 7 0 0 1 14 0c0 4-4 5-4 8Zm1 4h4"/>',19),
    close:svg('<path d="m6 6 12 12M6 18 18 6"/>'),
    flag:svg('<path d="M5 21V4q4-3 8 0t7 0v10q-4 3-8 0t-7 0"/>',18)
  };
  function btn(act,html,cls='',value='',extra=''){
    return `<button type="button" data-act="${act}" data-v="${value}" class="${cls}" ${extra}>${html}</button>`;
  }
  const back=(act,txt)=>btn(act,icons.back+txt,'back');
  const circle=(act,txt,icon)=>btn(act,icons[icon],'round-f','',`aria-label="${txt}" title="${txt}"`);
  const prefsSave=()=>S.save('prefs',prefs);
  function later(fn,ms){
    const t=setTimeout(()=>{timers.delete(t);fn()},ms);
    timers.add(t);
  }
  function clear(){
    for(const t of timers)clearTimeout(t);
    timers.clear(); frozen=false; drag=null; paused=false;
    A.hush(); promptState='';
    $('dialog')?.remove();
  }
  function view(name,body,scene='harbor'){
    clear(); screen=name;
    root.className=name;
    root.innerHTML=body;
    A.setScene(scene);
  }
  function go(path){
    if(location.hash==='#'+path)route();
    else location.hash=path;
  }
  function route(){
    let [page,year,level,m]=location.hash.slice(1).split('/');
    if(/^[1-6]$/.test(year)&&/^[0-2]$/.test(level)){
      g=Number(year);d=Number(level);prefs.grade=g;prefs.level[g]=d;prefsSave();
      if(page==='bay')return menu();
      if(page==='play'&&Object.hasOwn(modes,m))return launch(m);
      if(page==='log')return log();
    }
    home();
  }
  function soundRow(){
    return `<div class="switches">${A.controls()}${btn('voice',icons.ear,'round-f','',`aria-pressed="${prefs.voice}" aria-label="${prefs.voice?'关闭':'打开'}英语朗读"`)}</div>`;
  }
  function home(){
    view('home',`
      <header><b class="brand"><span>≈</span> 研象科学园</b>${soundRow()}</header>
      <div class="headline"><h1>潮汐英语港</h1><strong>English Harbor</strong></div>
      <div class="gradepanel">
        <div><h2>你上几年级？</h2>${prefs.grade?btn('continue',icons.play+' 接着玩','smallgold'):''}</div>
        <div class="years">${Array.from(grades,(_,i)=>btn('grade',title(i+1),'gold',i+1)).join('')}</div>
      </div>`);
  }
  const wordGame=m=>modes[m].bank==='words';
  const focus=m=>wordGame(m)?prefs.topic[g+'-'+d]||'':'';
  const stat=m=>S.stats(m,g,d);
  function menu(){
    const topicList=[...new Set(H.deck('fish',g,d).map(x=>x.topic))];
    if(!topicList.includes(focus('fish')))delete prefs.topic[g+'-'+d];
    const gallery=Object.keys(modes).map(m=>{
      const entry=modes[m], a=stat(m), active=S.resume(m,g,d,focus(m));
      const mark=active?`<span class="resume">继续 ${Math.min(active.step+1,active.qs.length)}/${active.qs.length}</span>`:a.trips?`<span class="won">${icons.badge}</span>`:'';
      return btn('start',`<div class="land">${pic(entry.art)}${mark}</div><div class="brief"><strong>${entry.name}</strong><span>${entry.brief}</span></div>`,'poster',m);
    }).join('');
    view('menu',`
      <header>${back('home','换年级')}<b>${title(g)}</b>${soundRow()}</header>
      <section class="banner">${pic('bay-harbor')}<h1>今天去哪玩？</h1></section>
      <div class="levels"><b>难度</b><div>${levels.map((name,i)=>btn('level',name,'',i,`aria-pressed="${d===i}"`)).join('')}</div></div>
      <div class="gallery">${gallery}</div>
      <footer><label>单词 <select aria-label="单词主题"><option value="">全部主题</option>${topicList.map(t=>`<option ${t===focus('fish')?'selected':''}>${t}</option>`).join('')}</select></label>${btn('log',icons.book+' 航海手册','loglink')}</footer>`);
  }
  function log(){
    const list=Object.keys(modes);
    const won=list.filter(m=>stat(m).trips).length;
    view('log',`<header>${back('bay','英语港')}<b>${selected()}</b>${circle('settings','声音设置','gear')}</header>
      <section class="banner">${pic('bay-harbor')}<h1>航海手册</h1><strong>明信片 ${won} / 6</strong></section>
      <div class="records">${list.map(m=>{
        const s=stat(m), total=s.counts?.reduce((a,b)=>a+b,0)||0;
        const n=s.weak?.length||0;
        const visited=(s.seen||[]).filter(Boolean).length;
        return `<article>${s.trips?pic(modes[m].art):pic('shell','stamp')}<div><b>${modes[m].skill} ${s.trips?'★':''}</b><small>已玩 ${visited} / ${H.deck(m,g,d).length} · 待练 ${n}</small>${total?'<small class="independent">独立 '+s.counts[0]+' / '+total+' 次</small>':''}</div>${btn(n?'review':'start',n?'再练':'出发','smallgold',m)}</article>`;
      }).join('')}</div>
      <p>完成一轮，就能收下这个码头的明信片。</p>`);
  }
  function launch(m){
    const topic=focus(m);
    r=S.resume(m,g,d,topic)||H.start(m,g,d,stat(m),false,topic);
    S.round(r);
    view('play '+m,`<header>${back('bay','英语港')}<b>${selected()}</b>${circle('pause','暂停','pause')}</header>
      <section class="scene"><div class="landscape">${pic(modes[m].art)}
        <span>${modes[m].name}</span><b id="meter"></b></div>
        <div class="goal"><div>${pic('target-flag')}<b>本关目标</b></div><strong id="task"></strong></div>
        <div id="ocean"><div id="board"></div><div id="stage-effect"></div></div>
        <div id="actions"></div>
      </section>`,modes[m].scene);
    startTurn();
  }
  const bank=()=>modes[r.m].bank+'-'+g+'-'+d;
  const wordLabel=x=>`${x.pic?`<i>${x.pic}</i>`:''}<span>${x.zh}</span>`;
  const voiceLabel=()=>({gesture:'点我听',loading:'准备中',playing:'播放中',unavailable:'重试'})[promptState]||'再听';
  function narration(text,rate=1){
    if(!prefs.voice||!text||paused)return;
    A.say(bank(),text,rate,status=>{
      promptState=status;
      if(status==='unavailable'){
        fallback=true;draw();
      }
      root.classList.toggle('speaking',status==='playing');
      const el=$('#speak-label');
      if(el){el.textContent=voiceLabel();el.parentElement.classList.toggle('tap-listen',status==='gesture')}
    });
  }
  function hear(answer=false){
    const x=H.current(r);
    if(!x)return;
    const phrase=answer&&r.m==='radio'?'>'+x.a:H.utter(x);
    narration(phrase);
  }
  function startTurn(){
    clear();root.classList.remove('speaking');
    $('#stage-effect').replaceChildren();
    fallback=false;draw();
    if(r.done){finishCard(false);return}
    if(H.current(r))A.warm(bank(),H.utter(H.current(r)));
    if(['fish','spell','radio'].includes(r.m)||r.m==='pair'&&H.current(r)||r.m==='line'&&d===0)hear();
  }
  function objective(){
    return {
      fish:prefs.voice&&!fallback?'听单词，捞对小鱼':'看单词，捞对小鱼',
      pair:r.open===-1?'翻开一枚贝壳':'点出它的意思',
      spell:d===2?'选对珍珠，剩下一颗':'串起珍珠，拼出单词',
      tide:'拖船或点选正确的词',
      line:'点词装船，拼出句子',
      radio:prefs.voice&&!fallback?'听来电，选一句回应':'读来信，选一句回应'
    }[r.m];
  }
  function explain(x){
    if(!x)return '先翻开左边的一枚贝壳';
    const line=r.m==='line', spell=r.m==='spell';
    if(r.done){
      if(r.m==='radio')return x.reply;
      if(r.m==='tide')return x.zh;
      if(line)return x.tip;
      if(spell)return x.w;
      return `${x.w} · ${x.zh}`;
    }
    if(r.help===2)return r.m==='radio'?x.a:H.utter(x);
    if(r.help)return x.tip||(spell?`下一颗是 ${H.target(r)}`:r.m==='pair'?`${x.topic} · ${x.w[0]} 开头`:`${x.topic} · ${x.w}`);
    if(r.wrong.length)return x.tip||(spell?'这一颗放不进去，换一颗':r.m==='pair'?`找找和「${x.topic}」有关的`:`再找一找 · ${x.w}`);
    return '';
  }
  function draw(){
    const m=r.m,x=H.current(r),opts=H.options(r),visible=!prefs.voice||fallback||r.done;
    const drift=m==='fish'?$('.swim')?.getAnimations()[0]?.currentTime:null;
    $('#task').textContent=objective();
    $('#meter').innerHTML=`${r.chain>1?'★ '+r.chain+' 连中　':''}${r.step+1} / ${r.qs.length}`;
    const message=explain(x);
    const replay=btn('listen',icons.speak+`<span id="speak-label">${m==='line'&&d>0&&!r.done&&!r.help?'听提示':m==='radio'&&r.done?'听回话':voiceLabel()}</span>`,promptState==='gesture'?'replay tap-listen':'replay');
    const clue=(index,cls='')=>cls+(r.help===2&&!r.done&&H.correct(r,index)?' demo':'');
    const pick=(html,cls,i,extra='')=>btn('pick',html,clue(i,cls),i,extra);
    let html='',note=message;
    if(m==='fish'){
      const fish=['fish-swimmer','fish-moon','fish-puff'];
      note=visible||r.help||r.wrong.length?message||x.w:'';
      html=`<div class="shoal">${opts.map((o,i)=>pick(pic(fish[(i+r.step)%3])+`<b>${wordLabel(o)}</b>`,'swim s'+i+(r.done&&o.w===x.w?' got':''),i,`aria-label="${o.zh}"`)).join('')}</div>`;
    }
    if(m==='pair'){
      const list=H.deck(m,g,d);
      html=`<div class="pairs" style="--n:${opts.length}">
        <section>${r.left.map(id=>{
          const open=r.open===id, done=r.found.includes(id);
          return btn('open',open||done?`<b>${list[id].w}</b>${done?' ✓':''}`:pic('shell'),`shell ${open?'active':''} ${done?'found':''}`,id,open||done?'disabled':'aria-label="翻开贝壳"');
        }).join('')}</section>
        <section>${opts.map((o,i)=>pick(wordLabel(o),'meaning'+(r.found.includes(r.right[i])?' found':''),i,r.found.includes(r.right[i])?'disabled':'')).join('')}</section>
        </div>`;
      if(!x)note='';
    }
    if(m==='line'||m==='spell'){
      const spell=m==='spell',items=spell?x.chunks:x.parts;
      const bubbles=items.map((it,i)=>`<span class="${i<r.used.length?'filled':''}">${i<r.used.length?it:''}</span>`).join('');
      const ticket=spell?`<div class="rack">${bubbles}</div>`:`<div class="manifest">${r.used.length?`<b>${r.used.map(i=>opts[i]).join(' ')}${r.done?x.end:''}</b>`:'<div class="cargo-line"></div>'}<div class="dots">${items.map((_,i)=>`<i class="${i<r.used.length?'full':''}"></i>`).join('')}</div></div>`;
      const repeat=`<div class="readback">${pic('captain')}${prefs.voice?btn('listen',icons.speak+' 跟我读','shadow'):'<b>太棒啦！</b>'}</div>`;
      const pieces=`<div class="tray ${opts.length>=5?'many':''}">${opts.map((item,i)=>
        pick(item,(spell?'pearl':'box')+(r.used.includes(i)?' used':''),i,r.used.includes(i)?'disabled':'')).join('')}</div>`;
      html=`<div class="assembly">
        <div class="request">${spell?pic('clam'):''}<strong>${spell?wordLabel(x):x.zh}</strong></div>
        ${ticket}
        ${spell?'':`<div class="shipping" style="--pct:${r.used.length/items.length*80}%">${pic('goal-boat')}</div>`}
        ${r.done?repeat:pieces}</div>`;
    }
    if(m==='radio'){
      const text=visible||d===0||r.help||r.wrong.length;
      const words=text?x.q:'<span class="waves">'+Array.from({length:17},(_,i)=>`<i style="--i:${i};--h:${16+Math.abs(Math.sin(i*5.4))*72}%"></i>`).join('')+'</span>';
      html=`<div class="broadcast"><div class="call">${pic('captain')}
        <div class="bubble">${words}${r.done||r.help?`<small>${x.zh}</small>`:''}</div></div>
        <div class="responses">${opts.map((o,i)=>`<div class="reply">${prefs.voice?btn('sample',icons.speak,'sample',i,'aria-label="试听第 '+(i+1)+' 句"'):''}${pick(o,'answer'+(r.done&&o===x.a?' hit':''),i)}</div>`).join('')}</div></div>`;
    }
    if(m==='tide'){
      const parts=x.text.split('_');
      html=`<div class="race"><div class="sentence">${parts[0]}<u>${r.done?x.a:'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'}</u>${parts[1]}</div>
        <div class="gates">${opts.map((v,i)=>pick(`<b>${v}</b><span></span>`,'gate'+(r.done&&v===x.a?' hit':''),i)).join('')}</div>
        <div class="channel"><i></i><i></i><div id="boat" role="img" aria-label="帆船，拖向正确的词" class="${r.done?'sail'+opts.indexOf(x.a):''}">${pic('goal-boat')}</div></div></div>`;
    }
    const listen=prefs.voice&&x&&(m!=='tide'||r.done||r.help===2)&&!(r.done&&(m==='spell'||m==='line'));
    $('#board').innerHTML=`<div id="clue" class="${note?'shown':''}" role="status">${note}</div><div class="playfield">${html}</div>`;
    if(drift!=null)for(const a of $('.shoal').getAnimations({subtree:true})){
      a.currentTime=drift;
      if(r.done)a.pause();
    }
    const dots=`<div class="track">${r.qs.map((_,i)=>`<span class="${i<r.results.length?'on':''}"></span>`).join('')}</div>`;
    const canHelp=x&&!r.done&&r.help!==2;
    const auto=m==='fish'||m==='pair';
    const next=r.done&&!auto?btn('next',r.step+1===r.qs.length?'到港领奖':'下一站 '+icons.play,'gold next'):'';
    $('#actions').innerHTML=`${listen?replay:''}${next||dots}${canHelp?btn('help',icons.bulb+(r.help||r.wrong.length>=2?'示范':'提示'),'tip'):''}`;
  }
  function reaction(win,el){
    const stage=$('#stage-effect');
    const rect=el?.getBoundingClientRect(), frame=stage.getBoundingClientRect();
    const x=rect?rect.left+rect.width/2-frame.x:frame.width/2,y=rect?rect.top+rect.height/2-frame.y:frame.height/2;
    const combo=r.chain&&r.chain%3===0;
    const text=win?(combo?r.chain+' 连中！':modes[r.m].cheer):'再试试！';
    $('#announce').textContent=text;
    stage.innerHTML=`<div class="verdict ${win?'success':'retry'}"><div class="verdict-art">${pic(win?'bay-cheer':'bay-retry')}<strong class="ribbon">${text}</strong></div></div>`;
    FX.spray(stage,x,y,win?'reward':'bubbles-out',win?18:8,Math.min(frame.width*.33,frame.height*.35));
    if(!win)el?.classList.add('miss');
    frozen=true;
    later(()=>{stage.replaceChildren();frozen=false},win?870:650);
    A.play(win?(r.m==='fish'||combo?'catch':'win'):'retry',r.chain);
  }
  function finishCard(animate){
    const m=r.m;
    if(animate)reaction(true,$('.got,.hit,.active,.filled:last-child,.manifest'));
    if(m==='fish'||m==='pair'){
      later(nextTurn,animate?1130:480);
    }else if(animate){
      later(()=>hear(true),430);
    }
  }
  function pick(i){
    if(r.m==='pair'&&r.open<0){
      $('#clue').textContent='先点左边的贝壳';$('#clue').classList.add('shown');A.play('hint');return;
    }
    const tile=$('[data-act="pick"][data-v="'+i+'"]');
    const from=tile?.getBoundingClientRect();
    const state=H.choose(r,i);
    if(state==='skip')return;
    if(state==='win')S.record(r);
    S.round(r);
    if(state!=='move'){A.hush();root.classList.remove('speaking');promptState=''}
    draw();
    if(state==='move'){
      A.play('move');
      const el=[...document.querySelectorAll('.filled')].at(-1)||$('.manifest');
      if(el){
        const dest=el.getBoundingClientRect(),box=$('#stage-effect').getBoundingClientRect();
        FX.spray($('#stage-effect'),dest.x+dest.width/2-box.x,dest.y+dest.height/2-box.y,'catch',6,40);
        if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&from&&el.animate){
          if(r.m==='spell'){
            const dx=from.x-dest.x+(from.width-dest.width)/2,dy=from.y-dest.y+(from.height-dest.height)/2;
            el.animate([{transform:'translate('+dx+'px,'+dy+'px) scale(1.1)'},{transform:'translate(0,0)'}],{duration:230,easing:'ease-out'});
          }else{
            const boat=$('.shipping img');
            boat.animate([{translate:'-'+80/H.current(r).parts.length*5+'% 0'},{translate:'0 0'}],{duration:310,easing:'ease-out'});
          }
        }
      }
    }
    if(state==='miss'){
      reaction(false,$('[data-act="pick"][data-v="'+i+'"]'));
      if(r.m==='fish'||r.m==='radio')later(()=>{if(!r.done)hear()},680);
    }
    if(state==='win')finishCard(true);
  }
  function nextTurn(){
    if(!r.done)return;
    const over=H.advance(r);
    if(over){S.save('r'+r.m,null);results();return}
    S.round(r);startTurn();
  }
  function results(){
    const m=r.m, s=stat(m),clears=r.results.filter(([,v])=>!v).length;
    const all=H.deck(m,g,d);
    const labels=['独立完成','改后完成','用过提示','看过示范'];
    const rows=r.results.map(([i,k])=>`<li>${btn('againvoice',`${prefs.voice?icons.speak:''}<span>${H.utter(all[i])}</span>`,'rowaudio',i)}<b class="k${k}">${labels[k]}</b></li>`).join('');
    view('result',`<header>${back('bay','英语港')}<b>${selected()}</b>${circle('settings','声音设置','gear')}</header>
      <section class="prize">${pic(modes[m].art)}<div><h1>顺利到港！</h1><strong>收下「${modes[m].name}」明信片</strong></div></section>
      <div class="scorecard"><h2>独立完成 ${clears} / ${r.qs.length}<small>最高 ${r.best} 连中</small></h2><ul>${rows}</ul></div>
      <div class="outro">${s.weak?.length?btn('review','再练卡住的','gold',m):btn('bay','换个游戏','outline')}${btn('another','再玩一轮','gold',m)}</div>`);
    A.play('finish');
    const el=$('.prize');
    FX.spray(el,el.clientWidth*.6,el.clientHeight*.58,'finale',20,130);
  }
  function fresh(m,review){
    if(review){delete prefs.topic[g+'-'+d];prefsSave()}
    r=H.start(m,g,d,stat(m),review,focus(m));S.round(r);
    go(`play/${g}/${d}/${m}`);
  }
  function pause(){
    clear();
    paused=true;
    A.setScene('paused');
    showModal();
  }
  function showModal(){
    let box=$('dialog');
    if(!box){
      box=document.createElement('dialog');document.body.appendChild(box);
      box.addEventListener('cancel',e=>{e.preventDefault();resume()});
    }
    box.innerHTML=`<h2>${screen.startsWith('play')?'靠岸休息':'声音设置'}</h2>
      ${pic('captain')}
      ${[['voice','英语朗读'],['music','背景音乐'],['sound','动作音效']].map(([key,label])=>btn(key,`<b>${label}</b><span>${prefs[key]?'开':'关'}</span>`,'switch','',`aria-pressed="${prefs[key]}"`)).join('')}
      ${btn('resume',screen.startsWith('play')?'继续航行':'完成','gold')}
      ${screen.startsWith('play')?btn('restart','本轮重新开始','reset'):''}`;
    if(!box.open)box.showModal();
  }
  function resume(){
    $('dialog')?.remove();paused=false;
    if(screen.startsWith('play')){A.setScene(modes[r.m].scene);A.unlock();startTurn()}
    else{A.setScene('harbor');A.unlock();if(screen==='result')results()}
  }
  function settings(key){
    prefs[key]=!prefs[key];prefsSave();A.settings(prefs);
    if(paused){showModal();return}
    A.unlock();
    if(key==='sound'&&prefs.sound)A.play('preview');
    $('.switches').outerHTML=soundRow();
  }
  const bay=()=>go(`bay/${g}/${d}`);
  const controls={
    home:()=>go('home'), grade:n=>{g=Number(n);d=prefs.level[g]??(g<3?0:1);bay()},
    continue:bay, level:n=>{d=Number(n);history.replaceState(null,'',`#bay/${g}/${d}`);route()},
    start:m=>go(`play/${g}/${d}/${m}`), log:()=>go(`log/${g}/${d}`),
    bay:()=>{history.replaceState(null,'',`#bay/${g}/${d}`);route()},
    pause,settings:pause,resume,
    restart:()=>{A.setScene(modes[r.m].scene);A.unlock();fresh(r.m,false)},
    review:m=>fresh(m,true),another:m=>fresh(m,false),
    sample:i=>narration('>'+H.options(r)[Number(i)]),
    listen:()=>{
      if(r.m==='line'&&d>0&&!r.done&&!r.help){r.help=1;S.round(r);draw()}
      hear(r.done);
    },
    againvoice:i=>narration(H.utter(H.deck(r.m,g,d)[Number(i)])),
    open:v=>{
      if(r.done)return;
      const id=Number(v);
      if(r.found.includes(id))return;
      if(r.wrong.length||r.help){
        $('#clue').textContent='先帮这枚贝壳找到搭档';return;
      }
      r.open=id;S.round(r);draw();A.play('move');hear();
    },
    pick:i=>{if(!r.done)pick(Number(i))},
    help:()=>{
      if(r.done)return;
      r.help=r.help||r.wrong.length>=2?2:1;S.round(r);draw();A.play('hint');
      if(r.help===2||r.m==='line'||r.m==='spell')hear(r.help===2);
    },
    next:nextTurn
  };
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-act]');
    if(!b||b.disabled)return;
    const act=b.dataset.act;
    if(paused&&!b.closest('dialog'))return;
    if(['music','sound','voice'].includes(act))return settings(act);
    if(frozen&&!['bay','pause','next'].includes(act))return;
    controls[act]?.(b.dataset.v);
  });
  root.addEventListener('change',e=>{
    if(e.target.matches('select')){prefs.topic[g+'-'+d]=e.target.value;prefsSave();menu()}
  });
  // A drag is handled entirely by pointer events. Suppress tap emulation on the
  // hull only, so a quick tap on Back or Next after landing still gets its click.
  root.addEventListener('touchstart',e=>{
    if(e.target.closest('#boat')&&e.cancelable)e.preventDefault();
  },{passive:false});
  root.addEventListener('pointerdown',e=>{
    const boat=e.target.closest('#boat');
    if(!boat||frozen||paused||r.done||!e.isPrimary||e.button!==0)return;
    e.preventDefault();
    boat.setPointerCapture(e.pointerId);
    const b=boat.getBoundingClientRect();
    drag={boat,id:e.pointerId,x:e.clientX,y:e.clientY,b,side:-1};boat.classList.add('dragging');
  });
  function steer(e){
    if(!drag||drag.id!==e.pointerId)return;
    const {boat,x,y,b}=drag;
    const scene=$('.race').getBoundingClientRect();
    const dx=Math.min(scene.right-b.right,Math.max(scene.left-b.left,e.clientX-x));
    const dy=Math.max($('.gates').getBoundingClientRect().top-b.top,Math.min(0,e.clientY-y));
    boat.style.transform=`translate(${dx}px,${dy}px)`;
    const side=Math.abs(dx)<18||e.clientX<scene.left||e.clientX>scene.right?-1:dx<0?0:1;
    if(side!==drag.side&&side!==-1)A.play('move');
    drag.side=side;
    document.querySelectorAll('.gate').forEach((el,i)=>el.classList.toggle('steer',i===side));
  }
  root.addEventListener('pointermove',steer);
  function drop(e){
    if(!drag||drag.id!==e.pointerId)return;
    if(e.type==='pointerup')steer(e);
    const n=e.type==='pointerup'?drag.side:-1;
    const boat=drag.boat;
    drag=null;
    // Keep the touch target attached until the matching touchend has been delivered.
    requestAnimationFrame(()=>{
      if(!boat.isConnected||paused||r.done||drag)return;
      if(n>=0&&!frozen)pick(n);else draw();
    });
  }
  for(const type of ['pointerup','pointercancel','lostpointercapture'])root.addEventListener(type,drop);
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden&&screen.startsWith('play')&&!paused)pause();
  });
  window.addEventListener('hashchange',route);
  A.settings(prefs);route();
},{once:true});
