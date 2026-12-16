(()=>{
  'use strict';
  const {modes,button,array,stamp}=Science;
  const lamps=['红','绿','蓝'], symbols=['●','▲','■'], inks=['#ff625e','#50edac','#69aaff'];
  const filters=['青','品红','黄'], passes=['绿蓝','红蓝','红绿'], glass=['#2bfffd','#ff65eb','#ffe64d'];
  // 0, 1 and 2 are discrete settings for a display, not physical units of brightness.
  const names={
    '000':'无光','100':'弱红','010':'弱绿','001':'弱蓝','110':'弱黄','101':'弱品红','011':'弱青','111':'弱白',
    '200':'红','020':'绿','002':'蓝','220':'黄','202':'品红','022':'青','222':'白',
    '210':'橙','201':'玫红','120':'黄绿','021':'青绿','102':'紫','012':'天蓝',
    '211':'粉红','121':'浅绿','112':'浅蓝','122':'浅青','212':'浅品红','221':'浅黄'
  };
  const name=v=>names[v.join('')];
  const color=v=>'rgb('+v.map(t=>[0,157,255][t]).join(',')+')';
  const other=v=>v.map(t=>2-t);
  const channels=v=>lamps.filter((_,i)=>v[i]).join('、');
  const check=(q,b)=>b.length===3&&q.answer.every((v,i)=>v===b[i]);
  const make=c=>{
    const kind=c.n%4,steps=c.d?[0,1,2]:[0,2];
    let lock=-1,start=[0,0,0],answer,goal,instruction,skill,idea;
    if(kind===0){
      const v=c.d===1?c.pick([1,2]):2;
      answer=c.mix(c.d===2?c.pick([[2,1,0],[2,2,1],[2,1,1]]):[v,v,0]);
      goal='调出'+name(answer)+'光';
      instruction=c.d?'拖动灯钮，试试不同的强弱组合':'点亮两盏灯，看水母变色';
      skill=c.d===2?'光的配比':'三色光叠加';
      const groups=[2,1].filter(t=>answer.includes(t)).map(t=>channels(answer.map(x=>x===t))+'光'+(t===2?'强':'弱'));
      idea=c.d===2?groups.join('，')+'，合成'+name(answer)+'光':channels(answer)+'两束光同档叠加，变成'+name(answer)+'光';
    }else if(kind===1){
      const v=c.d?c.pick([1,2]):2;
      lock=c.int(0,2);
      answer=[v,v,v];
      start=answer.map((x,i)=>i===lock?x:c.d===2?c.pick([0,3-v]):0);
      if(c.d===1)start[(lock+1)%3]=3-v;
      goal='补成'+name(answer)+'光';
      instruction=lamps[lock]+'灯已锁定，调好另两盏灯';
      skill='三色光合成白光';
      idea='这里红、绿、蓝三盏灯同档点亮，合成白光';
    }else if(kind===2){
      // A plate removes exactly one component in this idealised three-channel model.
      // For filters only, 0 means a plate is present, 2 means it is out of the beam.
      answer=c.mix(c.d?[2,0,0]:[2,2,0]);
      start=c.d===2?other(answer):[2,2,2];
      goal='把白光滤成'+name(answer)+'光';
      instruction=c.d===2?'换掉旧滤镜 · 点按装上或取下':c.d?'叠两片，留下都能透过的光':'选一片，挡住一种光';
      skill=c.d?'叠加滤色片':'滤色片透光';
      idea=c.d?filters.filter((_,i)=>!answer[i]).join('和')+'两种滤镜都能透过'+name(answer)+'光':name(answer)+'色滤镜挡住'+lamps[answer.indexOf(0)]+'光，让'+channels(answer)+'光通过';
    }else{
      // b records the share on the right. Each colour's two shares sum to 2.
      answer=c.mix(c.d===2?[0,1,2]:c.pick([[2,2,0],[2,0,0]]));
      start=c.d?[1,1,1]:[0,0,0];
      goal='左边'+name(other(answer))+'，右边'+name(answer);
      instruction=c.d?'拖动分光钮 · 向左、平分或向右':'点左或右，给两只水母分光';
      skill='分配三色光';
      idea=c.d===2?lamps[answer.indexOf(1)]+'光平分，两边各加一种光，颜色就不同':name(other(answer))+'光和'+name(answer)+'光重新合在一起能变成白光';
    }
    return {kind,steps,lock,start,answer,goal,instruction,skill,idea,key:stamp(['prism',kind,lock,start,answer,steps])};
  };
  function apply(q,b,k){
    if(!/^[0-2][0-2]$/.test(k))return;
    const i=Number(k[0]),v=Number(k[1]);
    if(i===q.lock||!(q.kind===2?[0,2]:q.steps).includes(v))return;
    b[i]=v;
    return b;
  }
  const solve=(q,b)=>q.answer.flatMap((v,i)=>v===b[i]?[]:[i+''+v]);
  function clue(q,b){
    if(check(q,b))return '颜色对上了，试着点亮水母';
    if(q.kind===0)return !q.answer.includes(0)?'三色光都要用，试着改变强弱':'试着只开'+channels(q.answer)+'两盏灯';
    if(q.kind===1)return '三盏灯都亮起，档位要一样';
    if(q.kind===2)return q.answer.filter(Boolean).length===2?
      '找能挡住'+lamps[q.answer.indexOf(0)]+'光的滤片':'保留能让'+name(q.answer)+'光透过的滤片';
    if(q.answer.includes(1))return '两边都需要'+lamps[q.answer.indexOf(1)]+'光，先平分它';
    return q.answer.filter(Boolean).length===1?'右边只要'+name(q.answer)+'光':'左边只要'+name(other(q.answer))+'光';
  }
  function error(q,b){
    const i=b.findIndex((v,j)=>q.answer[j]!==v);
    if(i<0)return '颜色已经对上啦';
    if(q.kind===2)return q.answer[i]===0?'还有'+lamps[i]+'光透过去，再挡一下':filters[i]+'色滤镜把需要的'+lamps[i]+'光挡住了';
    if(q.kind===3)return lamps[i]+'光要多分一点给'+(q.answer[i]>b[i]?'右边':'左边');
    if(!b.some(Boolean))return '水母还在等光，先开一盏灯吧';
    return lamps[i]+'光'+(b[i]>q.answer[i]?'太多了，调低一点':'不够，调亮一点');
  }

  const defs=`<defs>
    <linearGradient id="pr-shell" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#8cbdd3"/><stop offset=".2" stop-color="#22608b"/><stop offset=".7" stop-color="#0a2254"/><stop offset="1" stop-color="#112644"/></linearGradient>
    <linearGradient id="pr-sheen" x1="0" y1="0" x2=".6" y2="1"><stop stop-color="#fff" stop-opacity=".86"/><stop offset=".58" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#132263" stop-opacity=".26"/></linearGradient>
    <path id="pr-star" d="M0 -6 Q1 -1 5 0 Q1 1 0 6 Q-1 1 -5 0 Q-1 -1 0 -6" fill="#fff9db"/>
  </defs>`;
  const sea=`<svg class="pr-sea" viewBox="0 0 340 200" preserveAspectRatio="none" aria-hidden="true">${defs}
    <path fill="#347fca" opacity=".12" d="M88 0L34 195H88L132 0ZM143 0L114 165L170 0ZM324 0L188 159L274 0Z"/>
    <path fill="#104072" d="M0 132Q17 127 31 161T96 180Q145 172 189 180T283 161Q311 136 340 140V200H0Z"/>
    <path fill="#0d2350" d="M0 149Q36 155 65 183Q160 166 252 181Q301 169 340 155V200H0Z"/>
    ${[0,1].map(i=>`<g transform="translate(${i*340},${i*7}) scale(${i?-1:1},1)" fill="none" stroke-linecap="round">
      <path d="M22 174Q5 153 15 122T8 92M15 143Q28 128 28 111M37 178Q25 163 43 144" stroke="#308d9e" stroke-width="7"/>
      <path d="M10 184Q29 157 56 174M4 175L17 163L5 139M28 156L30 144" stroke="#8a79ef" stroke-width="5"/>
      <g fill="#fff"><circle cx="16" cy="121" r="2.5"/><circle cx="28" cy="111" r="2"/><circle cx="43" cy="144" r="2.4"/></g>
    </g>`).join('')}
    ${array(14).map(i=>`<circle class="pr-bubble" style="animation-delay:-${i*.51}s" cx="${10+i*79%319}" cy="${33+i*49%138}" r="${1+i%4}" fill="#5ed7ff35" stroke="#b6f8ff99"/>`).join('')}
    ${array(11).map(i=>`<use href="#pr-star" class="pr-twinkle" style="animation-delay:-${i*.24}s" x="${38+(i*101)%271}" y="${15+i*53%135}"/>`).join('')}
  </svg>`;
  const jelly=`<svg class="pr-jelly" viewBox="-65 -64 130 138" aria-hidden="true">
    <g class="pr-tendrils" fill="none" stroke-linecap="round">${[-32,-15,0,15,32].map((x,i)=>{
      const d=`M${x} 5 q${i%2?-16:14} 21 0 36 t${i%2?-6:6} ${i%2?13:21}`;
      return `<path d="${d}" stroke="#99e6ff" stroke-width="10"/><path d="${d}" stroke="var(--tone)" stroke-width="8"/><path d="${d}" stroke="#ffffff66" stroke-width="4"/>`
    }).join('')}</g>
    <path fill="var(--tone)" stroke="#cff6ff" stroke-width="2.7" d="M-55 0C-55-74 55-74 55 0Q53 24 36 12Q23 30 10 15Q0 27-10 15Q-23 30-36 12Q-53 24-55 0Z"/>
    <path d="M-55 0C-55-74 55-74 55 0Q53 24 36 12Q23 30 10 15Q0 27-10 15Q-23 30-36 12Q-53 24-55 0Z" fill="url(#pr-sheen)"/>
    <path d="M-35 -26Q-27 -41-10 -42" stroke="white" stroke-width="6" stroke-linecap="round" fill="none" opacity=".75"/>
    ${[-1,1].map(s=>`<g transform="scale(${s},1)"><ellipse cx="31" cy="5" rx="9" ry="4.5" fill="#ffa1a9" opacity=".92"/>
      <ellipse cx="21" cy="-7" rx="7.2" ry="10" fill="#101a3d" stroke="#fff" stroke-width="1.3"/><circle cx="19" cy="-11" r="3.3" fill="white"/><circle cx="23" cy="-4" r="1.4" fill="white"/></g>`).join('')}
    <path d="M-6 0Q0 9 6 0" stroke="#102046" stroke-width="3.6" stroke-linecap="round" fill="none"/>
    <g fill="white" opacity=".85"><ellipse cx="1" cy="-30" rx="6" ry="5"/><ellipse cx="14" cy="-39" rx="5" ry="4"/><circle cx="23" cy="-28" r="3.5"/></g>
  </svg>`;
  const beam=(x,y,to,c,v)=>v===0?'':`<g opacity="${v===1?.45:.86}" style="mix-blend-mode:screen">
    <path d="M${x-12} ${y}L${to-31} 57H${to+31}L${x+12} ${y}Z" fill="${c}" opacity=".56"/>
    <path d="M${x} ${y}L${to} 55" stroke="${c}" stroke-width="9" opacity=".7"/>
    <path d="M${x} ${y}L${to} 55" class="pr-dash" stroke="white" stroke-linecap="round" opacity=".65" stroke-width="1.6" stroke-dasharray="8 26"/>
  </g>`;
  const spot=(x,c,v)=>`<g transform="translate(${x} 175)">
    <ellipse cy="18" rx="33" ry="5" fill="#031838"/>
    <path d="M-23 0V11C-23 23 23 23 23 11V0Z" fill="url(#pr-shell)" stroke="#83ceef" stroke-width="1.7"/>
    <ellipse rx="23" ry="9" fill="#396187" stroke="#abedff" stroke-width="1.7"/>
    <ellipse rx="18" ry="6" fill="${c}" opacity="${v===0?.36:1}"/>
    ${v?'<ellipse rx="12" ry="3.4" fill="white" opacity=".83"/>':''}
  </g>`;
  function panels(b){
    const rgb=[2,2,2];
    let y=175;
    let parts='';
    for(let i=0;i<3;i++){
      if(b[i]!==0)continue;
      const next=y-16;
      parts+=`<path d="M150 ${y}V${next}H190V${y}Z" fill="${color(rgb)}" opacity=".86"/>
        <rect x="126" y="${next-3}" height="7" width="88" rx="3" fill="${glass[i]}" stroke="white"/>`;
      y=next-3;
      rgb[i]=0;
    }
    return parts+beam(170,y,170,color(rgb),Math.max(...rgb))+spot(170,'white',2);
  }
  const swatch=(label,v)=>`<span class="pr-color"><i style="background:${color(v)}"></i>${label}</span>`;
  function picture(q,b){
    const twin=q.kind===3;
    const out=twin?[other(b),b]:[b];
    const rays=q.kind===2?panels(b):[65,170,275].map((x,i)=>
      out.map((v,n)=>beam(x,175,twin?85+170*n:170,inks[i],v[i])).join('')+spot(x,inks[i],twin?2:b[i])).join('');
    return `<svg class="pr-rays" viewBox="0 0 340 200" preserveAspectRatio="none" aria-hidden="true">${rays}</svg>
      ${out.map((v,i)=>`<div class="pr-pet" style="--tone:${v.some(Boolean)?color(v):'#405581'};left:${twin?25+50*i:50}%">${jelly}</div>`).join('')}
      <div class="pr-tags">${twin?out.map((v,i)=>`<b>${i?'右':'左'} · ${swatch(name(v),v)}</b>`).join(''):`<b>目标${swatch(name(q.answer),q.answer)}</b><b>现在${swatch(name(b),b)}</b>`}</div>`;
  }
  function controls(q,b){
    if(q.kind===2)return `<div class="pr-plates">${filters.map((k,i)=>button(i+''+(b[i]?0:2),
      `<i>${b[i]?'':'✓'}</i><strong>${k}滤镜</strong><small>${q.d===0?'挡'+lamps[i]+'光':'透'+passes[i]+'光'}</small>`,
      'pr-plate',`style="--lamp:${glass[i]}" aria-label="${k}色滤镜，透${passes[i]}光" aria-pressed="${!b[i]}"`)).join('')}</div>`;
    return lamps.map((k,i)=>`<div class="pr-row" style="--lamp:${inks[i]}">
      <b><i>${symbols[i]}</i>${k}灯</b>
      <div class="pr-rail" data-lamp="${i}" role="group" aria-label="${k}灯">
        ${q.steps.map(t=>{
          const label=q.kind===3?['左边','平分','右边'][t]:t===0?'关':q.steps.length===2?'开':t===1?'弱':'强';
          return button(i+''+t,`${i===q.lock&&t===b[i]?'锁定 · ':''}${label}`,'pr-knob',`aria-pressed="${t===b[i]}" aria-label="${k}灯${label}" ${i===q.lock?'disabled':''}`);
        }).join('')}
      </div></div>`).join('');
  }
  function html(q,b){
    return `<div class="pr-studio"><div class="pr-stage${q.kind===3?' pr-twin':''}">${sea}<div class="pr-light">${picture(q,b)}</div></div>
      <div class="pr-controls">${controls(q,b)}</div></div>`;
  }
  function mount(field,q,b,change){
    const root=field.querySelector('.pr-studio');
    root.addEventListener('keydown',e=>{
      if(!e.target.matches('button')||!['ArrowLeft','ArrowRight','Enter',' '].includes(e.key))return;
      e.preventDefault();
      const target=e.key==='ArrowLeft'?e.target.previousElementSibling:e.key==='ArrowRight'?e.target.nextElementSibling:e.target;
      if(!target||target.disabled)return;
      const k=target.dataset.v;
      const index=[...root.querySelectorAll('button')].indexOf(target);
      if(q.kind!==2||e.target===target)change(k);
      field.querySelectorAll('button')[index]?.focus({preventScroll:true});
    });
    let active=null;
    const preview=(rail,i,k)=>{
      const v=b.slice();v[i]=k;
      rail.querySelectorAll('button').forEach((btn,j)=>btn.setAttribute('aria-pressed',String(k===q.steps[j])));
      root.querySelector('.pr-light').innerHTML=picture(q,v);
    };
    root.querySelectorAll('.pr-rail').forEach(rail=>{
      const i=+rail.dataset.lamp;
      if(q.lock===i)return;
      function slide(e){
        if(!active||e.pointerId!==active.id)return;
        const r=rail.getBoundingClientRect();
        const value=q.steps[Math.max(0,Math.min(q.steps.length-1,Math.floor((e.clientX-r.x)/r.width*q.steps.length)))];
        if(active.value!==value){
          active.value=value;
          preview(rail,i,value);
        }
      }
      rail.addEventListener('pointerdown',e=>{
        if(e.button!==0||active||!e.isPrimary)return;
        active={id:e.pointerId,value:b[i]};
        rail.setPointerCapture(e.pointerId);
        slide(e);
      });
      rail.addEventListener('pointermove',slide);
      rail.addEventListener('pointerup',e=>{
        if(!active||e.pointerId!==active.id)return;
        slide(e);
        const key=i+''+active.value;
        active=null;
        change(key);
      });
      rail.addEventListener('lostpointercapture',e=>{
        if(!active||active.id!==e.pointerId)return;
        preview(rail,i,b[i]);active=null;
      });
    });
  }
  function run(field,q,b){
    if(!check(q,b))return 0;
    field.querySelector('.pr-stage').classList.add('pr-flare');
    return 470;
  }
  modes.prism={name:'极光调色台',brief:'调灯光，点亮水母',skill:'光的混合',scene:'radio',win:'发光啦！',test:'点亮水母',
    make,apply,solve,check,clue,error,html,mount,run};
})();
