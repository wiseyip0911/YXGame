(()=>{
 'use strict';
 const S=Science,{modes,button,same,array}=S;
 const raw={...globalThis.FieldLife,...globalThis.FieldPlanet,...globalThis.FieldForge};
 // Old rounds and discovery cards address the first 24 rows by number.
 // Appending later discoveries preserves exactly the previous row order.
 for(const key of Object.keys(raw))if(globalThis.FieldTide?.[key])raw[key]+='\n'+FieldTide[key];
 const catalog={};
 for(const [key,rows] of Object.entries(raw))catalog[key]=rows.trim().split(/\r?\n/).filter(t=>t.trim()).map(row=>{
   const [type,goal,data,idea]=row.trim().split('|');
   const chunks=data.split('/'),groups=chunks.map(part=>part.split(':').at(-1).split(','));
   const items=type==='P'?data.split(',').map(item=>item.split(':')[0]):groups.flat();
   const targets=type==='P'?data.split(',').map(item=>item.split(':')[1]):type==='B'?chunks.map(t=>t.split(':')[0]):[];
   return {type,goal,idea,items,targets,split:groups[0].length};
 });
 // Schedule independent discoveries across trips and across grade / level changes.
 // Random layouts have no effect on the visit counter. Old save seeds keep their original rules.
 function deck(m,g,d,st,album,ctx,repeats){
   const rows=catalog[m],trips=st.trips||0,plan=repeats.slice();
   const used=new Set(repeats.filter(x=>x[2]===3).map(x=>x[1]));
   const history=Object.keys(album).filter(k=>k.startsWith('@')),hasLog=!!history.length;
   const count=i=>hasLog?(album['@'+i]?.[0]||0):Math.floor((st.seen||0)/2**i)%2;
   const last=history.slice(-4).map(k=>+k.slice(1));
   const recent=new Set(st.recent),skills=new Set();
   const prefer=Math.max(0,Math.min(5,2*d+(g>=5?1:0)));
   const band=i=>i<24?i>>2:[0,1,3,5][(i-24)>>2];
   const visited=trips>0||hasLog&&!modes[m].predictSkill;
   const native=visited?(trips%3===2?[0,3]:[1]):[0,2];
   let prior=rows[last.at(-1)]?.type;
   for(let j=plan.length;j<4;j++){
     if(native.includes(j)){
       const anchor=!visited||trips%3===2;
       const visual=S.tideModes?.includes(m)&&(!visited?j===2:trips%4===1&&j===1);
       let best,score=Infinity;
       for(let attempt=0;attempt<16;attempt++){
         const pos=anchor?j:(trips+attempt)%4;
         const card=[ctx.int(0,0xffffff),4*(trips+Math.floor(attempt/4))+pos,visual?4:2],q=S.task(m,g,d,card);
         const cost=1000*(recent.has(q.key)?1:0)+100*(skills.has(q.skill)?1:0)+Math.min(80,album[q.skill]?.[0]||0);
         if(cost<score){score=cost;best=card}
         if(!cost)break;
       }
       const q=S.task(m,g,d,best);skills.add(q.skill);recent.add(q.key);plan.push(best);
     }else{
       let best,score=Infinity;
       for(const i of ctx.mix(array(rows.length))){
         if(used.has(i))continue;
         const cost=count(i)*1000+(last.includes(i)?90:0)+(rows[i].type===prior?20:0)+Math.abs(band(i)-prefer)+ctx.rand()*1.7;
         if(cost<score){score=cost;best=i}
       }
       prior=rows[best].type;used.add(best);plan.push([ctx.int(0,0xffffff),best,3]);
     }
   }
   return plan;
 }
 const found=log=>Object.keys(log).filter(k=>k.startsWith('@')).length;
 const instructions={P:'从左连到右 · 点两下或拖线',O:'依次点选 · 再点一次撤回',B:'点选后送入篮子 · 也可以拖动',F:'点亮符合目标的泡泡'};
 const labels={P:'检查连线',O:'检查顺序',B:'检查分类',F:'收起泡泡'};
 function fieldTask(m,g,d,[seed,index]){
   const row=catalog[m][index],{type,goal,idea,items,targets,split}=row;
   const ctx=S.context(g,d,seed,index,3),ids=array(items.length),left=ctx.mix(ids);
   const right=ctx.mix(array(targets.length));
   if(type==='P'&&same(left,right))right.push(right.shift());
   if(type==='O'&&same(left,ids))left.push(left.shift());
   const values=type==='O'?ids:type==='P'?ids.map(i=>right.indexOf(i)):ids.map(i=>+(i>=split));
   if(type==='F')values.forEach((_,i)=>values[i]=+(i<split));
   const blank=type==='O'?[]:ids.map(()=>type==='F'?0:-1);
   const q={m,g,d,index,type,goal,idea,skill:goal,field:true,items:left.map(i=>items[i]),targets:right.map(i=>targets[i]),
     start:{v:blank,pick:-1},answer:{v:type==='O'?ids.map(i=>left.indexOf(i)):left.map(i=>type==='B'?right.indexOf(values[i]):values[i]),pick:-1},
     key:'@'+index,instruction:type==='F'?instructions.F+' × '+split:instructions[type]};
   return q;
 }
 function apply(q,b,key){
   const {type}=q,side=key[0],i=Number(key.slice(1)),v=b.v;
   if(!Number.isInteger(i)||i<0)return;
   if(side==='a'&&i<q.items.length){
     if(type==='O'){
       if(v.includes(i))v.splice(v.indexOf(i),1);else v.push(i);
     }else if(type==='F')v[i]=1-v[i];
     else b.pick=b.pick===i?-1:i;
   }else if(side==='z'&&i<q.targets.length&&b.pick>=0){
     if(type==='P'){
       const other=v.indexOf(i);
       if(other>=0)v[other]=-1;
     }
     v[b.pick]=i;b.pick=-1;
   }else if(side==='d'&&/^\d\d$/.test(key.slice(1))&&+key[1]<q.items.length){
     b.pick=+key[1];return apply(q,b,'z'+key[2]);
   }else return;
   return b;
 }
 const check=(q,b)=>same(q.answer.v,b.v);
 function solve(q,b){
   const steps=[],v=q.answer.v;
   if(check(q,b))return steps;
   if(q.type==='O')return [...b.v,...v].map(i=>'a'+i);
   if(b.pick>=0)steps.push('a'+b.pick);
   v.forEach((t,i)=>{if(b.v[i]!==t){steps.push('a'+i);if(q.targets.length)steps.push('z'+t)}});
   return steps;
 }
 function guide(q,b,hint){
   const a=q.answer.v,i=a.findIndex((n,i)=>n!==b.v[i]);
   if(i===-1)return '准备好了，点下方按钮验证';
   if(q.type==='O')return '第 '+(i+1)+' 步是「'+q.items[a[i]]+'」';
   if(q.type==='F')return '「'+q.items[i]+'」'+(a[i]?'也符合目标':'要放回海里');
   if(!hint&&b.v.includes(-1))return '还有卡片没送到，选一张再试试';
   return '把「'+q.items[i]+'」送到「'+q.targets[a[i]]+'」';
 }
 const art=[
   [/太阳|阳光|日光/,'☀️'],[/月亮|月球|月光/,'🌙'],[/地球/,'🌏'],[/星|宇宙/,'🪐'],[/雨|降水/,'🌧️'],[/雪|冰/,'❄️'],[/风|空气/,'💨'],[/云/,'☁️'],[/热|火焰|加热/,'🔥'],[/温度/,'🌡️'],
   [/海水|海洋|海浪|潮水/,'🌊'],[/水|液滴/,'💧'],[/岩|石/,'🪨'],[/山/,'⛰️'],[/叶|草/,'🌿'],[/花|授粉/,'🌸'],[/树|森林/,'🌳'],[/果/,'🍎'],[/芽|植物|种子/,'🌱'],[/蝴蝶/,'🦋'],[/蜜蜂/,'🐝'],[/鲨/,'🦈'],[/鲸/,'🐋'],[/鱼/,'🐟'],[/蟹/,'🦀'],[/虾/,'🦐'],[/鸟|雀/,'🐦'],[/蛙/,'🐸'],[/兔/,'🐇'],[/龟/,'🐢'],[/蛋|卵/,'🥚'],[/耳/,'👂'],[/眼/,'👁️'],[/手/,'✋'],[/光|灯/,'💡'],[/磁/,'🧲'],[/电/,'⚡'],[/声音|响/,'🔊'],[/铁|金属/,'⚙️'],[/船/,'⛵'],[/细菌|微生物/,'🦠'],[/镜/,'🔍']
 ];
 // Miniature figures for cards where the artwork carries observable evidence.
 const moon={新月:'🌑',朔:'🌑',蛾眉月:'🌒',细月牙:'🌒',弦月:'🌓',半圆月:'🌓',上弦月:'🌓',上弦:'🌓',盈凸月:'🌔',大半圆月:'🌔',满月:'🌕',圆月:'🌕',望:'🌕',亏凸月:'🌖',下弦月:'🌗',下弦:'🌗',残月:'🌘'};
 const leaves={
   玉米叶:'M4 23Q15 4 61 9Q48 23 4 23Z',小麦叶:'M4 22Q19 12 61 10Q29 21 4 22Z',竹叶:'M4 22Q24 3 61 10Q45 26 4 22Z',
   枫叶:'M32 30L7 27L14 23L3 14L19 16L16 5L28 10L32 1L37 10L48 5L46 16L61 14L51 23L57 27Z',
   桑叶:'M32 29C4 32 6 10 32 2C58 10 60 32 32 29Z',
   葡萄叶:'M32 29C18 34 7 27 15 22Q3 17 11 9L23 11L32 1L41 11L53 9Q61 17 49 22C57 27 46 34 32 29Z'
 };
 const spectrum={红:'#fc3b37',黄:'#ffdb24',绿:'#00cc61',蓝:'#327cff',紫:'#8134d6',青:'#12dbed',品红:'#ea36c7'};
 const figure=body=>'<svg class="fd-figure" viewBox="0 0 64 34" aria-hidden="true">'+body+'</svg>';
 function sketch(t){
   if(moon[t])return moon[t];
   if(leaves[t]){
     const net=['枫叶','桑叶','葡萄叶'].includes(t);
     const lines=net?'M32 32V5M32 27L14 15M32 27L50 15M32 19L23 10M32 19L41 10M24 22L23 16M40 22L41 16M21 20L17 22M43 20L47 22M32 26L21 26M32 26L43 26':
       t==='小麦叶'?'M5 22Q21 16 57 11M9 21Q33 17 57 11':'M5 22Q24 11 57 10M5 22Q33 17 57 10M5 22Q38 22 57 10';
     return figure('<path d="'+leaves[t]+'" fill="#178850" stroke="#07553b" stroke-width="1.4"/><path d="'+lines+'" fill="none" stroke="#eaff86" stroke-width="1.25" stroke-linecap="round"/>');
   }
   if(/^[NS]对[NS]$/.test(t)){
     const bar=(x,n)=>'<rect x="'+x+'" y="9" width="27" height="16" rx="3" fill="#1764af"/><rect x="'+(x+(n?0:13))+'" y="9" width="14" height="16" rx="2" fill="#e44736"/>';
     return figure(bar(1,t[0]==='S')+bar(36,t[2]==='N'));
   }
   if(t==='环形磁铁')return figure('<circle cx="32" cy="17" r="11" fill="none" stroke="#385c7e" stroke-width="9"/>');
   if(t==='蹄形磁铁')return '🧲';
   if(t==='条形磁铁')return figure('<rect x="5" y="9" width="54" height="16" rx="4" fill="#1764af"/><rect x="5" y="9" width="27" height="16" rx="3" fill="#e44736"/>');
   if(/^[A-Z]$/.test(t))return figure('<text x="32" y="29" text-anchor="middle" font-family="Arial,sans-serif" font-size="33" font-weight="bold" fill="#065875">'+t+'</text><path d="M32 0V34" stroke="#ff7945" stroke-width="2" stroke-dasharray="4 2"/>');
   if(/^(纯?(红|绿|蓝|青|紫|黄|品红)光?)(加[红绿蓝]光)?$/.test(t)){
     const cols=t.replace(/[纯光]/g,'').split('加');
     return figure(cols.map((c,i)=>'<circle cx="'+(cols.length===1?32:17+i*30)+'" cy="17" r="13" stroke="#fff" stroke-width="2.5" fill="'+spectrum[c]+'"/>').join(''));
   }
 }
 const token=(t,i)=>art.find(([r])=>r.test(t))?.[1]||'<span class="fd-tag">'+String.fromCharCode(65+i)+'</span>';
 const colors=['#ffda71','#80f4b6','#fc9ab8'];
 function html(q,b,reveal,note){
   const {v,pick}=b,{type,targets,items}=q;
   const words=(t,i)=>{
     const picture=sketch(t);
     return `<i class="${picture?'fd-ref':''}" aria-hidden="true">${picture||token(t,i)}</i><b class="${t.length>5?'fd-long':''}">${t.replace(/^总(\d+)盒(\d+)$/,'总 $1 · 盒 $2')}</b>`;
   };
   const state=i=>type==='O'?v.indexOf(i):type==='F'?v[i]-1:type==='P'?(v[i]<0?-1:i):v[i];
   const pieces=items.map((t,i)=>{
     const mark=state(i),done=mark>=0;
     const badge=!done?'':type==='P'?'◆':type==='B'?(mark?'②':'①'):type==='F'?'✓':String(mark+1);
     return button('a'+i,words(t,i)+(badge?'<em>'+badge+'</em>':''),'fd-chip'+(pick===i?' fd-pick':'')+(done?' fd-has':'')+(note==='retry'&&done&&v[i]!==q.answer.v[i]&&type!=='O'?' fd-revise':''),
       `aria-pressed="${done||pick===i}" style="--mark:${colors[mark%3]||'#fff79b'}"`);
   }).join('');
   const slots=targets.map((t,i)=>{
     const connected=v.indexOf(i),who=type==='P'?connected:i;
     const badge=type==='B'?`<em>${i?'②':'①'}</em><span>${v.filter(j=>j===i).length} 张</span>`:'';
     return button('z'+i,`${badge}<b>${t}</b>`,'fd-port'+(who>=0?' fd-has':''),`style="--mark:${colors[who]||'#8de9ff'}"`);
   }).join('');
   const links=type==='P'?`<svg viewBox="0 0 100 300" preserveAspectRatio="none" aria-hidden="true">${v.map((t,i)=>t<0?'':`<path d="M0 ${50+100*i} C50 ${50+100*i},50 ${50+100*t},100 ${50+100*t}" stroke="${colors[i]}"/>`).join('')}</svg>`:'';
   const line=type==='O'?`<div class="fd-chain">${items.map((_,j)=>`<span>${v[j]==null?j+1:items[v[j]]}</span>`).join('')}</div>`:'';
   return `<div class="fd fd-${type} fd-n${items.length}">${line}<div class="fd-pieces">${pieces}</div>${links}${targets.length?'<div class="fd-slots">'+slots+'</div>':''}</div>`;
 }
 function mount(field,q,b,change){
   if(!q.targets.length)return;
   const root=field.firstElementChild;
   let drag;
   // A pan on a touch screen can cancel the *next* synthesized click. Use
   // pointerup directly for touch cards and keep click for keyboard and mouse.
   root.addEventListener('touchstart',e=>{
     if(e.cancelable&&e.target.closest('button'))e.preventDefault();
   },{passive:false});
   root.onpointerdown=e=>{
     const piece=e.target.closest('button');
     if(!piece||drag)return;
     drag={id:e.pointerId,x:e.clientX,y:e.clientY,piece};
   };
   const target=e=>document.elementFromPoint(e.clientX,e.clientY)?.closest('.fd-port');
   root.onpointermove=e=>{
     if(!drag||drag.id!==e.pointerId||!drag.piece.classList.contains('fd-chip'))return;
     const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
     if(!drag.moved&&Math.hypot(dx,dy)<8)return;
     if(!drag.moved){root.setPointerCapture(e.pointerId);drag.moved=true;drag.piece.classList.add('fd-drag')}
     drag.piece.style.translate=dx+'px '+dy+'px';
     for(const t of root.querySelectorAll('.fd-port'))t.classList.toggle('fd-drop',t===target(e));
   };
   root.onpointercancel=root.onlostpointercapture=root.onpointerup=e=>{
     if(e.type==='lostpointercapture'&&e.target!==root)return;
     if(!drag||drag.id!==e.pointerId)return;
     const {piece,moved}=drag;drag=null;
     piece.classList.remove('fd-drag');piece.style.translate='';
     root.querySelector('.fd-drop')?.classList.remove('fd-drop');
     if(e.type!=='pointerup')return;
     if(!moved){
       if(e.pointerType==='touch'&&document.elementFromPoint(e.clientX,e.clientY)?.closest('button')===piece)change(piece.dataset.v);
       return;
     }
     const end=target(e);
     if(end&&root.contains(end))change('d'+piece.dataset.v[1]+end.dataset.v[1]);
   };
 }
 const spec={apply,solve,check,html,mount,clue:(q,b)=>guide(q,b,true),error:(q,b)=>guide(q,b,false),action:q=>({label:labels[q.type]}),win:'发现啦！'};
 for(const s of Object.values(modes))for(const name of ['apply','solve','check','html','error','clue']){
   const f=s[name];s[name]=function(q,...args){return q.field?spec[name](q,...args):f.call(this,q,...args)};
 }
 Object.assign(S,{catalog,fieldTask,fieldSpec:spec,deck,found});
})();
