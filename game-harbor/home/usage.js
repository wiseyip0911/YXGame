(() => {
  'use strict';
  const home = document.querySelector('main');
  if (!home || document.getElementById('usage-toggle')) return;
  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.id = 'usage-toggle';
  trigger.innerHTML = `<span class="tool-icon" aria-hidden="true"><svg viewBox="0 0 32 32" fill="currentColor">
    <rect x="2" y="17" width="7.5" height="12" rx="2.5"/>
    <rect x="12.2" y="10.5" width="7.5" height="18.5" rx="2.5"/>
    <rect x="22.5" y="3" width="7.5" height="26" rx="2.5"/>
  </svg></span>成长记录`;
  trigger.setAttribute('aria-haspopup','dialog');
  trigger.setAttribute('aria-controls','usage-panel');
  home.append(trigger);

  const panel = document.createElement('dialog');
  panel.id = 'usage-panel';
  panel.setAttribute('aria-labelledby','usage-title');
  const find = s => panel.querySelector(s);
  const button = (action,text,cls='',extra='') => `<button type="button" data-usage="${action}" class="${cls}" ${extra}>${text}</button>`;
  const tabs = {overview:'概览',timeline:'每日轨迹',settings:'休息设置'};
  panel.innerHTML = `<div class="us-head">
    <svg aria-hidden="true" viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">
      <path d="M6 24v-7m8 7V12m8 12V7M4 30q4-3 8 0t8 0t8 0"/><path d="M28 5v7m-3.5-3.5h7" stroke-width="2"/>
    </svg>
    <h2 id="usage-title">成长记录</h2>
    ${button('close','<svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"><path d="m4 4 12 12M16 4 4 16"/></svg>','','aria-label="关闭" autofocus')}
  </div>
  <div class="us-tabs" role="group" aria-label="成长记录页面">${Object.entries(tabs).map(([k,v])=>button(k,v)).join('')}</div>
  <div class="us-body" tabindex="-1"></div>`;
  document.body.append(panel);
  const body=find('.us-body');
  const subjects={math:'数学',english:'英语',science:'自然科学',code:'信息竞赛'};
  const kinds={enter:'进入科目',start:'开始游戏',pause:'暂停',resume:'继续游戏',leave:'离开',right:'答对',wrong:'再试',hint:'查看提示',demo:'观看示范',finish:'完成一局',break:'开始休息'};
  const DAY=86400000, ZONE=8*3600000;
  const dayStart = t => Math.floor((t+ZONE)/DAY)*DAY-ZONE;
  const beijing = t => new Date(t+ZONE).toISOString();
  const dateText = t => beijing(t).slice(5,10).replace('-','/');
  const clock = t => beijing(t).slice(11,19);
  const safe = value => String(value).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  const duration = ms => {
    const secs=Math.floor(ms/1000),minutes=Math.floor(secs/60),hours=Math.floor(minutes/60);
    if (hours) return hours+'小时'+(minutes%60?minutes%60+'分':'');
    if (minutes) return minutes+'分'+(secs%60?secs%60+'秒':'');
    return ms>0 && !secs?'不足1秒':secs+'秒';
  };
  const tier = r => [r.g>0?'一二三四五六'[r.g-1]+'年级':r.subject==='science'?'自由探索':'',(r.subject==='code'?['启蒙','入门','基础','进阶','竞赛']:['轻松','标准','挑战'])[r.d]].filter(Boolean).join(' · ');
  const title = r => !r.mode?'首页与选关':safe(window.PlayTime.label(r.subject,r.mode)||'游戏');
  const groupKey = r => [r.subject,r.mode,r.g,r.d].join('/');
  const counter = () => ({time:0,right:0,wrong:0,hint:0,demo:0,finish:0});
  const count = (acc,r) => {
    if (r.kind==='time') acc.time+=r.end-r.at;
    else if (Object.hasOwn(acc,r.kind)) acc[r.kind]++;
  };
  const summarize = rows => {
    const total=counter(), bySubject={math:0,english:0,science:0,code:0}, games=new Map();
    for (const r of rows) {
      count(total,r);
      if (r.kind==='time') bySubject[r.subject]+=r.end-r.at;
      if (!r.mode) continue;
      const key=r.subject+'/'+r.mode;
      if (!games.has(key)) games.set(key,{...counter(),subject:r.subject,mode:r.mode});
      count(games.get(key),r);
    }
    return {total,bySubject,games:[...games.values()].sort((a,b)=>b.time-a.time)};
  };

  let data, days, page='overview', range=1, day=29, serial=0, saving=false, ticker, readAt, owner;
  const currentOwner=()=>window.HarborAccount?.user?.id??'guest';
  // A time slice may cross Beijing midnight. Events belong to exactly one day.
  function partition(report) {
    const first=dayStart(report.now)-29*DAY;
    const result=Array.from({length:30},(_,i)=>({date:first+i*DAY,rows:[],time:0}));
    for (const r of report.rows) {
      if (!Object.hasOwn(subjects,r.subject)) continue;
      if (r.kind==='time') {
        const end=Math.min(report.now,r.end);
        for (let at=Math.max(r.at,first);at<end;) {
          const i=Math.floor((at-first)/DAY);
          const stop=Math.min(end,first+(i+1)*DAY);
          result[i].rows.push({...r,at,end:stop});
          result[i].time+=stop-at;
          at=stop;
        }
      } else if (r.at>=first && r.at<=report.now && Object.hasOwn(kinds,r.kind)) {
        result[Math.floor((r.at-first)/DAY)].rows.push(r);
      }
    }
    return result;
  }
  const metrics = t => `<div class="us-metrics">${[['答对',t.right],['再试',t.wrong],['提示',t.hint],['完成局数',t.finish]].map(([label,value])=>`<div><strong>${value}</strong>${label}</div>`).join('')}</div>`;
  const outcome = t => [
    t.right&&'答对 '+t.right+' 次',t.wrong&&'再试 '+t.wrong+' 次',t.hint&&'提示 '+t.hint+' 次',
    t.demo&&'示范 '+t.demo+' 次',t.finish&&'完成 '+t.finish+' 局'
  ].filter(Boolean).join(' · ');
  const source = () => data.member?'账号记录':data.temporary?'本次游玩':'本机记录';
  const recordGuide = () => `<details class="us-info"><summary>怎么看成长记录？</summary>
    <div>这里能回看近 30 天的游戏记录。游客记录存在本机，账号记录会在登录后同步。</div>
    <div>进入科目就开始计时，选关也算。暂停、切到后台或 90 秒没操作时，计时暂停。</div>
    <div>每次作答都算一次，看过示范再答对也算。点开“每日轨迹”，能看到哪一步用了提示。</div>
    <div>我们根据访问量、游玩时长和答题情况调整关卡，也会汇总设备和加载情况，帮助排查卡顿。</div>
  </details>`;
  function insights({total,games},rows) {
    if (!rows.length) return '这段时间还没玩过。选个喜欢的科目，出发吧！';
    if (!games.length) return '已经逛过小岛了，选个游戏试试吧！';
    const focus=games.reduce((best,g)=>g.wrong>best.wrong?g:best);
    if (focus.wrong>=2) return `玩「${title(focus)}」时重试了 ${focus.wrong} 次。哪一步最费脑筋？`;
    if (total.hint+total.demo) {
      const guided=games.find(g=>g.hint+g.demo>0);
      return `在「${title(guided)}」用过${guided.demo?'示范':'提示'}。下次先说说自己的办法，再试一轮吧！`;
    }
    if (games[0].time>0) return `「${title(games[0])}」玩得最久，共 ${duration(games[0].time)}。你有什么小窍门？`;
    return '刚刚出发，最想玩哪个游戏？';
  }
  function trend(){
    const span=range===30?30:7;
    const peak=Math.max(1,...days.slice(-span).map(d=>d.time));
    return `<section class="us-card"><div class="us-line"><h3>近 ${span} 天时长</h3><span>点日期看轨迹</span></div>
      <div class="us-chart" aria-label="每日游玩时长">${days.slice(-span).map(({time,date},i)=>{
        const index=30-span+i, label=dateText(date);
        const h=time?Math.max(5,Math.round(100*time/peak)):0;
        return button('day',`<span>${time?time<60000?'&lt;1分':Math.floor(time/60000)+'分':''}</span><i><u style="height:${h}%"></u></i><span>${index===29?'今天':label}</span>`,
          'us-bar',`data-index="${index}" aria-label="${label}，${duration(time)}，查看轨迹"`);
      }).join('')}</div>
      ${span===30?'<div class="us-caption">左右滑动，查看其余日期</div>':''}
    </section>`;
  }
  function habits(rows,total){
    const activeDays=days.slice(-range).filter(d=>d.time>0).length;
    const pauses=rows.filter(r=>r.kind==='break').map(r=>r.at);
    const gap=(Number(data.rest)||5)*60000;
    let longest=0,current=0,lastEnd=0,next=0;
    const add=ms=>{
      current+=ms;
      longest=Math.max(longest,current);
    };
    for (const r of rows){
      if(r.kind!=='time') continue;
      if(r.at-lastEnd>=gap) current=0;
      // An explicit break may fall between adjacent slices that were merged.
      let at=r.at;
      while(next<pauses.length&&pauses[next]<r.end){
        const split=pauses[next++];
        if(split>at) add(split-at);
        current=0;
        at=Math.max(at,split);
      }
      add(r.end-at);
      lastEnd=r.end;
    }
    return `<section class="us-card"><h3>游玩习惯</h3>
      <div class="us-habits">
        <div>活跃天数<strong>${activeDays} 天</strong></div>
        <div>游玩日平均时长<strong>${duration(activeDays?total.time/activeDays:0)}</strong></div>
        <div>最长连续游玩<strong>${duration(longest)}</strong></div>
        <div>到点休息<strong>${pauses.length} 次</strong></div>
      </div>
      <div class="us-caption">中途歇满 ${gap/60000} 分钟，或到点休息后，连续时长从头算。</div>
    </section>`;
  }
  function overview(){
    const rows=days.slice(-range).flatMap(d=>d.rows);
    const stats=summarize(rows),{total,bySubject,games}=stats;
    return `<div class="us-switch" role="group" aria-label="查看日期范围">${[1,7,30].map(n=>button('range',n===1?'今天':'近 '+n+' 天','','data-days="'+n+'" aria-pressed="'+(range===n)+'"')).join('')}</div>
      <section class="us-hero">
        <div class="us-line"><span>总游玩时长</span><span>${range===1?dateText(data.now):dateText(days[30-range].date)+' – '+dateText(data.now)}</span></div>
        <div class="us-total">${duration(total.time)}</div>
        ${metrics(total)}
      </section>
      <div class="us-insight">${insights(stats,rows)}</div>
      ${trend()}
      <section class="us-card"><h3>各科时长</h3>
        ${Object.entries(subjects).map(([s,name])=>`<div class="us-subject us-${s}"><img alt="" src="${s}.webp"><span>${name}</span><i><u style="width:${100*bySubject[s]/(total.time||1)}%"></u></i><strong>${duration(bySubject[s])}</strong></div>`).join('')}
      </section>
      ${habits(rows,total)}
      ${games.length?`<section class="us-card"><h3>玩了什么</h3>${games.map(g=>`<div class="us-game"><div class="us-line"><strong><span class="us-${g.subject} us-dot">${subjects[g.subject]}</span>${title(g)}</strong><span>${duration(g.time)}</span></div>${outcome(g)?`<div>${outcome(g)}</div>`:''}</div>`).join('')}</section>`:''}
      ${button('details','查看每日轨迹 ›','us-alt')}
      ${recordGuide()}`;
  }
  // Show adjacent heartbeat slices as visits. Never count gaps as time played.
  function visits(rows) {
    const result=[];
    for (const r of rows) {
      let v=result.at(-1);
      if (!v||groupKey(v.record)!==groupKey(r)||r.at-v.end>10000||
          ['leave','break'].includes(v.last)||r.kind==='enter') {
        v={record:r,at:r.at,end:r.end,events:[],...counter()};
        result.push(v);
      }
      count(v,r);
      v.end=Math.max(v.end,r.end);
      v.last=r.kind;
      if(r.kind!=='time') v.events.push(r);
    }
    return result.reverse();
  }
  function timeline(){
    const {rows,date}=days[day];
    const {total}=summarize(rows),list=visits(rows);
    const label = (t,i) => dateText(t)+' 周'+'日一二三四五六'[new Date(t+ZONE).getUTCDay()]+(i===29?' · 今天':i===28?' · 昨天':'');
    const picker = `<div class="us-picker">
      ${button('previous','‹','','aria-label="前一天"'+(day===0?' disabled':''))}
      <select id="usage-date" aria-label="选择日期">${days.map((d,i)=>`<option value="${i}" ${i===day?'selected':''}>${label(d.date,i)}</option>`).reverse().join('')}</select>
      ${button('next','›','','aria-label="后一天"'+(day===29?' disabled':''))}
    </div>`;
    return picker+`<section class="us-hero">
      <div class="us-line"><strong>${dateText(date)} 游玩时长</strong><strong>${duration(total.time)}</strong></div>
      ${metrics(total)}
    </section>`+(list.length?`<div class="us-line"><h3>游玩轨迹</h3><span>北京时间 · 最近在前</span></div>
    <div class="us-route">${list.map(v=>{
      const r=v.record;
      const end=v.end===date+DAY?'24:00:00':clock(v.end);
      const times=clock(v.at)+(v.end-v.at>=1000?' – '+end:'');
      const details=v.events.length?`<details><summary>查看过程（${v.events.length} 条）</summary><ol>${v.events.map(e=>`<li><time>${clock(e.at)}</time>${kinds[e.kind]}</li>`).join('')}</ol></details>`:'';
      return `<div class="us-entry us-${r.subject}">
        <div class="us-time">${times}</div>
        <section class="us-card">
          <div class="us-line"><strong>${subjects[r.subject]} · ${title(r)}</strong></div>
          <div class="us-caption">${[tier(r),v.time?'停留 '+duration(v.time):''].filter(Boolean).join(' · ')}</div>
          ${outcome(v)?'<div>'+outcome(v)+'</div>':''}
          ${details}
        </section>
      </div>`;
    }).join('')}</div>`:`<div class="us-card us-empty">这天没玩过，换个日期看看吧。</div>`);
  }
  const password = () => data.member?`<label class="us-pass">当前账号密码
    <input type="password" name="password" autocomplete="current-password" placeholder="请输入当前账号密码" required>
  </label>`:'';
  const minutes = (field,label,max,value) => `<label class="us-minute">${label}
    <input name="${field}" type="text" inputmode="numeric" pattern="[0-9]+" value="${Number(value)}" aria-label="${label}分钟" required>
    分钟</label><div class="us-caption">可填 1 到 ${max} 的整数</div>`;
  function status(draft=false){
    const controls=draft&&find('#usage-settings')?.elements;
    if(controls){
      if(!controls.enabled.checked&&data.limit) return '保存后将关闭连续游玩限时。';
      if(controls.enabled.checked&&(+controls.limit.value!==data.limit||+controls.rest.value!==data.rest))
        return '点“保存设置”就能生效。';
    }
    const left=data.until-data.now-(Date.now()-readAt);
    if (left>0) return '休息中，还剩 '+duration(Math.ceil(left/1000)*1000);
    if (data.until>data.now) return '休息结束，可以继续游戏了';
    if (!data.limit) return '目前不限时';
    return '已连续玩 '+duration(data.used)+'，满 '+data.limit+' 分钟休息 '+data.rest+' 分钟';
  }
  function settings(){
    return `<form id="usage-settings" novalidate>
      <section class="us-card">
        <label class="us-enable">连续游玩限时
          <input type="checkbox" role="switch" name="enabled" ${data.limit?'checked':''}><span aria-hidden="true"></span>
        </label>
        <div class="us-state">${status()}</div>
        <fieldset ${data.limit?'':'disabled hidden'}>
          ${minutes('limit','连续玩',120,data.limit||20)}
          ${minutes('rest','休息',60,data.rest||5)}
        </fieldset>
        <div class="us-caption">四科一起计时。到点自动暂停，休息够了再接着玩。</div>
        ${password()}
        <div class="us-error" role="alert" hidden></div>
        <button type="submit" class="us-save" data-usage="save">保存设置</button>
      </section>
    </form>
    ${button('clear','清除游玩历史','us-danger')}`;
  }
  function confirmClear(){
    return `<form id="usage-clear" novalidate><section class="us-card">
      <h3>确定清除游玩历史吗？</h3>
      <div>${data.member?'这个账号':'本机游客'}的游玩时长、答题记录和每日轨迹将永久清除。</div>
      <div>游戏进度、收藏和休息计时都会保留。</div>
      ${password()}
      <div class="us-error" role="alert" hidden></div>
      ${button('cancel','保留历史','us-alt')}
      <button type="submit" class="us-danger" data-usage="confirm-clear">确认清除</button>
    </section></form>`;
  }
  function render(next,notice=''){
    clearInterval(ticker);
    page=next;
    panel.dataset.page=page;
    panel.querySelectorAll('.us-tabs button').forEach(btn=>{
      btn.setAttribute('aria-pressed',String(btn.dataset.usage===(page==='clear'?'settings':page)));
      btn.disabled=!data;
    });
    body.innerHTML=`<div class="us-source">${source()} · 北京时间</div>`+
      (data.temporary?'<div class="us-warning">这台设备暂时存不了记录和设置。</div>':'')+
      (notice?`<div role="status" class="us-notice">${safe(notice)}</div>`:'')+
      ({overview,timeline,settings,clear:confirmClear})[page]();
    body.scrollTop=0;
    const chart=find('.us-chart');
    if(chart) chart.scrollLeft=chart.scrollWidth;
    if(page==='settings'&&data.until>data.now) ticker=setInterval(()=>{
      const line=find('.us-state');
      if(!line) return clearInterval(ticker);
      if (data.until-data.now<=Date.now()-readAt) clearInterval(ticker);
      line.textContent=status(true);
    },1000);
  }
  function reset(){
    serial++;
    clearInterval(ticker);
    data=days=null;
    owner=undefined;
    saving=false;
    const pass=find('input[type=password]');
    if(pass) pass.value='';
    body.replaceChildren();
    find('[data-usage=close]').disabled=false;
    panel.removeAttribute('aria-busy');
  }
  function close(){
    reset();
    panel.close();
  }
  async function load(next='overview',message=''){
    reset();
    const id=serial;
    body.innerHTML='<div role="status" class="us-empty">正在读取成长记录…</div>';
    panel.querySelectorAll('.us-tabs button').forEach(b=>b.disabled=true);
    try {
      if(!window.PlayTime) throw new Error('暂时无法读取成长记录，请稍后再试。');
      await window.HarborAccount?.ready;
      if(id!==serial||!panel.open) return;
      owner=currentOwner();
      const report=await window.PlayTime.report();
      if (id!==serial||!panel.open) return;
      if(owner!==currentOwner()) return close();
      readAt=Date.now();
      data=report;
      days=partition(report);
      render(next,message);
    } catch(e) {
      if(id!==serial||!panel.open) return;
      reset();
      body.innerHTML=`<div role="alert" class="us-empty">${safe(e.message||'暂时无法读取成长记录')}</div>${button('retry','重新读取','us-alt')}`;
    }
  }
  function issue(message,el){
    const alert=find('.us-error');
    alert.textContent=message;
    alert.hidden=false;
    if (el) {
      el.setAttribute('aria-invalid','true');
      el.focus();
    }
    alert.scrollIntoView({block:'nearest'});
  }
  panel.addEventListener('submit',async e=>{
    e.preventDefault();
    if (saving||!data) return;
    if(owner!==currentOwner()) return close();
    const f=e.target.elements,clear=page==='clear';
    const valid=(input,max)=>/^\d+$/.test(input.value)&&+input.value>=1&&+input.value<=max;
    if (!clear&&f.enabled.checked) {
      if(!valid(f.limit,120)) return issue('连续游玩时间请填 1 到 120 的整数。',f.limit);
      if(!valid(f.rest,60)) return issue('休息时间请填 1 到 60 的整数。',f.rest);
    }
    if (data.member&&!f.password?.value) return issue('请填写当前账号密码。',f.password);
    const pass=f.password?.value||'';
    const id=serial;
    const controls=[...panel.querySelectorAll('button:not(:disabled), input:not(:disabled)')];
    const busy=on=>{
      saving=on;
      panel.setAttribute('aria-busy',String(on));
      controls.forEach(el=>el.disabled=on);
    };
    busy(true);
    try {
      if(clear) await window.PlayTime.clear(pass);
      else await window.PlayTime.configure({
        limit:f.enabled.checked?+f.limit.value:0,
        rest:f.enabled.checked?+f.rest.value:(data.rest||5),
        password:pass
      });
      if(id!==serial) return;
      busy(false);
      await load(clear?'overview':'settings',clear?'游玩历史已清除，游戏进度已保留。':'休息设置已保存。');
    } catch(err) {
      if(id!==serial) return;
      busy(false);
      if(f.password) f.password.value='';
      issue(err.message||'保存失败，请稍后再试。');
    }
  });
  panel.addEventListener('input',e=>{
    if(e.target.tagName!=='INPUT') return;
    find('.us-error').hidden=true;
    e.target.removeAttribute('aria-invalid');
    if(e.target.name==='enabled'){
      const fields=find('fieldset');
      fields.disabled=fields.hidden=!e.target.checked;
    }
    if(e.target.name!=='password'&&find('.us-state'))find('.us-state').textContent=status(true);
  });
  panel.addEventListener('change',e=>{
    if(e.target.id==='usage-date'){
      day=+e.target.value;
      render('timeline');
      find('#usage-date').focus({preventScroll:true});
    }
  });
  panel.addEventListener('click',e=>{
    const btn=e.target.closest('button');
    if (!btn||saving) return;
    const action=btn.dataset.usage;
    if(action==='close') return close();
    if(action==='retry') return load();
    if(!data) return;
    switch(action){
      case 'day':day=+btn.dataset.index;render('timeline');break;
      case 'previous':case 'next':
        day+=action==='previous'?-1:1;
        render('timeline');
        find('[data-usage="'+action+'"]').focus({preventScroll:true});break;
      case 'range':range=+btn.dataset.days;render('overview');find('[data-days="'+range+'"]').focus({preventScroll:true});break;
      case 'details':render('timeline');break;
      case 'cancel':render('settings');break;
      case 'settings':case 'timeline':case 'overview':case 'clear':
        if(action==='settings')window.IslandMetrics?.point('settings');
        render(action);break;
    }
  });
  const view=window.visualViewport;
  function fit(){
    if(!panel.open||!view) return;
    panel.style.setProperty('--us-vh',view.height+'px');
    panel.style.setProperty('--us-top',view.offsetTop+'px');
  }
  view?.addEventListener('resize',fit);
  view?.addEventListener('scroll',fit);
  trigger.addEventListener('click',()=>{
    page='overview';range=1;day=29;
    panel.showModal();fit();load();window.IslandMetrics?.point('record');
  });
  panel.addEventListener('cancel',e=>{e.preventDefault();if(!saving)close()});
  panel.addEventListener('close',()=>{if(!panel.open) reset()});
  window.addEventListener('harboraccountchange',()=>{
    if(panel.open && owner!==undefined && owner!==currentOwner()) close();
  });
  // Account changes in another tab are broadcast before the session re-fetch finishes.
  if(typeof BroadcastChannel==='function'){
    const updates=new BroadcastChannel('harbor-login');
    updates.onmessage=()=>{if(panel.open)close()};
  }
  window.addEventListener('pagehide',()=>{if(panel.open)close()});
})();
