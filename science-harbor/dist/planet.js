(()=>{
  'use strict';
  const {array,button,modes,stamp,same}=Science;
  const letter=i=>'甲乙丙丁戊己'[i];
  const seq=n=>array(n);
  const join=(a,f)=>a.map(f).join('');
  const mod=(a,n)=>(a%n+n)%n;
  const round=Math.round;
  const ink='#0d4461',foam='#effffc';
  const svg=(body,w=300,h=172,cn='')=>`<svg class="pl-art ${cn}" viewBox="0 0 ${w} ${h}" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  const group=(x,y,str,extra='')=>`<g transform="translate(${x} ${y}) ${extra}">${str}</g>`;
  const path=(d,fill='none',stroke='none',size=1,attr='')=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${size}" ${attr}/>`;
  const rect=(x,y,w,h,color,r=0,stroke='none',size=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${color}" stroke="${stroke}" stroke-width="${size}"/>`;
  const dot=(x,y,r,color,stroke='none',size=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" stroke="${stroke}" stroke-width="${size}"/>`;
  const label=(x,y,txt,s=15,color=ink,a='middle')=>`<text x="${x}" y="${y}" font-size="${s}" font-weight="900" fill="${color}" text-anchor="${a}">${txt}</text>`;
  const tag=(x,y,txt,w=75,size=14,fill=ink,color=foam)=>rect(x-w/2,y-12,w,24,fill,10)+label(x,y+size*.34,txt,size,color);
  const point=(x,y,r,deg)=>[x+r*Math.sin(deg*Math.PI/180),y-r*Math.cos(deg*Math.PI/180)];
  const grad=(id,a,b)=>`<defs><linearGradient id="pl-${id}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>`;
  const field=(key,content,cls,selected,attrs='')=>button(key,content,'pl-tap '+cls,`aria-pressed="${!!selected}" ${attrs}`);
  const sun=(x,y,r=21)=>group(x,y,dot(0,0,36,'#fff5a62c')+join(seq(12),i=>path(`M${point(0,0,23,i*30)}L${point(0,0,28,i*30)}`,'none','#ffd35c',4))+dot(0,0,18,'#ffb633','#fff6a8',3)+dot(-3,-4,12,'#ffe869'),`scale(${r/18})`);
  const cloud=(x,y,scale=1)=>group(x,y,path('M-21 10a11 11 0 1 1 0 -22a18 18 0 0 1 34 -2a13 13 0 1 1 8 24Z','#b3daed')+path('M-21 6a9 9 0 1 1 -1 -18a18 18 0 0 1 34 -2a12 12 0 1 1 9 20Z','#f8fffc'),`scale(${scale})`);
  const hillside=()=>path('M0 110L39 72L63 92L119 44L160 80L186 63L260 112L300 70V180H0Z','#5aabc2')+path('M92 67L119 44L147 69L124 60L116 67L111 60Z','#ecfbf7')+path('M0 95Q50 58 130 118Q200 157 300 84V180H0Z','#5ab594')+path('M0 107Q80 142 165 127Q260 109 300 124V180H0Z','#80cd61');
  const sea=(h=138)=>path(`M0 ${h}q10-6 20 0${'t20 0'.repeat(14)}V180H0Z`,'#218fbd')+path(`M0 ${h+13}q10-5 20 0${'t20 0'.repeat(14)}V180H0Z`,'#0977a1');
  const stars=()=>join(seq(39),i=>dot(4+i*79%294,3+i*41%169,.75+i%3*.28,i%3?'#e8efff88':'#feffe5'));
  function build(c,q){
    const cycle=q.mode==='cycle';
    const start=cycle?q.answer.map((v,i)=>mod(v+c.int(1,q.radix-1),q.radix)):[];
    if(cycle&&(q.answer.length>2||c.int(0,2))){const j=c.int(0,q.answer.length-1);start[j]=q.answer[j]}
    const key=stamp([q.type,q.goal,q.meta,q.answer,q.items]);
    return {...q,key,start,mode:q.mode||'one'};
  }
  function apply(q,b,k){
    if(!/^\d+$/.test(k)||+k>=q.items.length)return;
    const i=+k;
    if(q.mode==='one')return [i];
    if(q.mode==='cycle'){b[i]=(b[i]+1)%q.radix;return b}
    if(q.mode==='order'){
      if(b.includes(i))return b.slice(0,b.indexOf(i));
      if(b.length<q.answer.length)return [...b,i];
      return;
    }
    if(q.mode==='multi')return b.includes(i)?b.filter(x=>x!==i):[...b,i].sort((a,b)=>a-b);
  }
  const check=(q,b)=>same(q.answer,b);
  function solve(q,b){
    if(check(q,b))return [];
    if(q.mode==='order'){
      let n=0;while(n<b.length&&q.answer[n]===b[n])n++;
      return [...b.slice(n,n+1),...q.answer.slice(n)].map(String);
    }
    if(q.mode==='cycle')return b.flatMap((v,i)=>Array(mod(q.answer[i]-v,q.radix)).fill(String(i)));
    if(q.mode==='multi')return seq(q.items.length).filter(i=>q.answer.includes(i)!==b.includes(i)).map(String);
    return q.answer.map(String);
  }
  function clue(q,b){return check(q,b)?'已经准备好，点下方按钮验证吧':q.hint}
  function error(q,b){
    if(q.mode==='order'){
      const n=b.findIndex((x,i)=>x!==q.answer[i]);
      return n<0?'还差 '+(q.answer.length-b.length)+' 步，按顺序点完':`第 ${n+1} 步不对，点那张卡退回`;
    }
    if(q.mode==='cycle'){
      const i=b.findIndex((x,j)=>x!==q.answer[j]);
      if(q.type==='phase'&&i>=0)return `第 ${i+1} 项 · ${['水变成看不见的水蒸气','水蒸气遇冷变成液体','固体受热变成液体','液体冷却变成固体'][q.items[i]]}`;
      if(q.type==='shadow')return i===0?'影子应该在木桩背着太阳的一侧':'方向对了，试试换一种长度';
      return i<0?q.hint:`看看第 ${i+1} 项 · ${q.hint}`;
    }
    if(!b.length)return '先在画面里做选择，再验证';
    if(q.mode==='multi'&&b.length<q.answer.length&&!b.some(j=>!q.answer.includes(j)))return `还缺 ${q.answer.length-b.length} 项 · ${q.hint}`;
    return q.fail||q.hint;
  }
  const radio=(q,b,display=x=>x)=>`<div class="pl-opts">${join(q.items,(v,i)=>field(i,display(v,i),'pl-choice',b.includes(i)))}</div>`;
  const wrap=(body,cls='')=>`<div class="pl-wrap ${cls}">${body}</div>`;
  const picture=(art,type='pl-sky',w=300,h=172)=>`<div class="pl-picture ${type}">${svg(art,w,h)}</div>`;
  const indexTag=(b,i)=>b.includes(i)?`<i class="pl-number">${b.indexOf(i)+1}</i>`:'';
  function ordered(q,b,heading,objects,formatter){
    const cells=seq(q.answer.length).map(i=>`<div class="${b[i]!=null?'pl-sent':''}">${b[i]==null?`<span>${i+1}</span>`:formatter(q.items[b[i]])}</div>`);
    return `<div class="pl-chain"><b>${heading}</b><div>${cells.join('<i>›</i>')}</div></div><div class="pl-opts">${objects}</div>`;
  }
  const mark=(i,name,b,x,y,cls='')=>field(i,name,'pl-pin '+cls,b.includes(i),`style="left:${x}%;top:${y}%"`);
  function shuffle(c,items){const mixed=c.mix(items);return same(mixed,items)?mixed.slice(1).concat(mixed[0]):mixed}
  const by=(items,key,top=true)=>[items.findIndex(x=>key(x)===(top?Math.max:Math.min)(...items.map(key)))];
  const directions=['北','东北','东','东南','南','西南','西','西北'];
  function makeWeather(c){
    const {int,pick,d,n}=c;
    if(n%4===0){
      const rain=pick([0,1]),step=d===0?5:d===1?2:1;
      const low=rain?0:d===0?0:pick([-10,0,10]);
      const item=int(1,d===0?6:10),height=d===0?7:11,unit=rain?'mm':'℃';
      const choices=c.mix(seq(height+1).filter(x=>x!==item&&Math.abs(item-x)<=3)).slice(0,d+1);
      const items=c.mix([item,...choices]);
      return build(c,{type:'gauge',meta:{rain,step,item,height,unit,low},items,answer:[items.indexOf(item)],
        skill:rain?'降水量':'气温刻度',goal:rain?'读出今天的降雨量':'读出现在的气温',instruction:rain?'看直筒里的水面 · 单位毫米':'看红色液柱的顶端 · 单位摄氏度',
        hint:`从下往上数，每小格是 ${step}${unit}`,idea:rain?'雨量是假设雨水全部留住时的水层深度':'气温从液柱顶端对应的刻度读出'});
    }
    if(n%4===1){
      const count=d===0?4:8,idx=int(0,count-1),items=seq(count).map(i=>i*8/count);
      const to=d===2&&pick([true,false]);
      return build(c,{type:'wind',meta:{dir:items[idx]},items,answer:[to?idx:mod(idx+count/2,count)],
        skill:to?'下风方向':'风向判读',goal:to?'气球会被吹向哪边':'风是从哪边吹来的',instruction:'俯视风袋 · 点罗盘上的方向',hint:to?'风从宽口往窄尾吹':'从窄尾往宽口看，找到来风',idea:to?'风袋的窄尾指向下风处':'风向按风吹来的方向命名'});
    }
    if(n%4===2){
      const len=d+3,rows=c.mix(seq(10)).slice(0,len).map(v=>v+8);
      const asc=!!int(0,1),offset=int(0,4);
      // Distinct absolute readings; a unique extremum remains after every shuffle.
      const items=rows.map((v,j)=>({v:v+offset,h:7+j*2}));
      return build(c,{type:'trend',items,answer:by(items,x=>x.v,asc),skill:'气温曲线',goal:`找到气温最${asc?'高':'低'}的时刻`,instruction:'点折线下方对应的时刻',hint:`顺着折线找最${asc?'高':'低'}的圆点`,idea:'把各时刻的记录连起来能看出气温变化'});
    }
    const side=d===2?4:3,vectors=[[1,0],[-1,0],[0,1],[0,-1]];
    if(d>0)vectors.push([1,1],[-1,-1],[1,-1],[-1,1]);
    const [dx,dy]=pick(vectors),start=u=>u<0?int(2,side-1):u>0?int(0,side-3):int(0,side-1);
    const x=start(dx),y=start(dy),pos=k=>x+dx*k+(y+dy*k)*side;
    return build(c,{type:'radar',items:seq(side*side),meta:{was:pos(0),now:pos(1),side},answer:[pos(2)],skill:'云团移动',goal:'预测云团下一站',
      instruction:'先 → 现 · 匀速直线再走一格',hint:'按同一个方向，再走同样远',idea:'预测要先说明假设，这里风向和速度不变'});
  }
  function weatherView(q,b){
    const m=q.meta;
    if(q.type==='gauge'){
      const {rain,height,item,step,low,unit}=m,pitch=126/height,y=i=>145-pitch*i;
      const glass=rain?rect(93,13,58,136,'#e1fbff',3,'#176788',3)+rect(97,y(item),50,146-y(item),'#40b8f4',1)+path(`M97 ${y(item)}h50`,'none','#1674a6',3):
        rect(108,9,26,142,'#e7fcff',12,'#176788',3)+rect(115,y(item),12,151-y(item),'#f5483a',2)+dot(121,151,14,'#f5483a','#fffbe6',3);
      const ticks=join(seq(height+1),j=>path(`M${rain?150:133} ${y(j)}H${j%2===0||height===7?169:158}`,'none',ink,2)+
        ((j%2===0||height===7)?label(177,y(j)+5,low+j*step,15,ink,'start'):''));
      const art=rain?cloud(45,44,1.05)+join(seq(7),i=>path(`M${23+(i*13)%45} ${63+i*7}l-4 9`,'none','#1b86bc',3)):sun(46,48);
      return wrap(picture(hillside()+art+rect(80,2,142,167,'#f3faffdd',19,'#fff',2)+glass+ticks+tag(258,84,unit,49,17),'pl-horizon')+radio(q,b,v=>(low+v*step)+unit));
    }
    if(q.type==='wind'){
      const art=dot(100,100,71,'#b4f1e4','#fff2bf',3)+dot(100,100,60,'#e9fff0','#63cbbf',2)+
        join(seq(32),i=>path(`M${point(100,100,67,11.25*i)}L${point(100,100,i%4===0?56:62,11.25*i)}`,'none','#1e9299',2))+
        group(100,100,path('M-28 -25L-9 -46L9 -46L28 -25L18 43L-18 43Z','#1a72932a')+
          path('M-22 -19L-8 -51L8 -51L22 -19L0 -2Z','#fa7351','#96513b',2)+
          path('M-12 -42L12 -42L16 -33L-16 -33ZM-20 -25L20 -25L22 -19L-22 -19Z','#fff9d3')+
          path('M-22 -19L0 12L22 -19','none','#785044',2)+path('M-22 -19H22','none','#9a3e37',3)+dot(0,12,6,'#ffdc78','#754323',2),`rotate(${m.dir*45})`);
      return wrap(`<div class="pl-compass">${svg(art,200,200)}${join(q.items,(v,i)=>mark(i,directions[v],b,...point(50,50,40,v*45),'pl-wind'))}</div>`,'pl-wrap-c');
    }
    if(q.type==='trend'){
      const pos=(i,v)=>[(i+.5)*300/q.items.length,133-(v-8)*6.25];
      const line=join(q.items,({v},i)=>`${i?'L':'M'}${pos(i,v)}`);
      const art=tag(59,17,'气温 / ℃',89)+join(seq(4),i=>path(`M4 ${133-i*30}h292`,'none','#4f9fa2',1,'stroke-dasharray="4 5"'))+path(line, 'none','#0263ac',4)+
        join(q.items,({v},i)=>group(...pos(i,v),path('M0 8V'+(153-pos(i,v)[1]),'none','#32667699',2,'stroke-dasharray="2 4"')+dot(0,0,7,b.includes(i)?'#ff8c23':'#fff8d2','#196cb2',3)+label(0,-13,v,17)));
      return wrap(picture(art,'pl-curve',300,154)+radio(q,b,v=>v.h+'时'));
    }
    const cloudIcon=svg(cloud(41,33,1.04),82,51);
    return wrap(`<div class="pl-map" style="--pl-n:${m.side}">${join(q.items,(_,i)=>field(i,i===m.was?`<span>${cloudIcon}</span><b>先</b>`:i===m.now?`${cloudIcon}<b>现</b>`:b.includes(i)?'★':'·','pl-cell',b.includes(i),`aria-label="第${Math.floor(i/m.side)+1}行第${1+i%m.side}列"`))}</div>`,'pl-wrap-c');
  }
  // The positions below are relative to the profile, not an absolute age scale.
  const rocks=[
    ['花岗岩','岩浆在地下慢慢冷却',0],['玄武岩','熔岩喷出后冷却',0],
    ['砂岩','沙粒被压实并胶结',1],['砾岩','小石子被胶结在一起',1],
    ['大理岩','石灰岩受热变质',2],['石英岩','石英砂岩变质',2]
  ];
  const rockClasses=['岩浆岩','沉积岩','变质岩'];
  function makeRock(c){
    const {n,int,pick,d}=c;
    if(n%4===0){
      const count=d+3,earliest=pick([true,false]),items=shuffle(c,seq(count));
      return build(c,{type:'strata',mode:'order',items,meta:{earliest},answer:earliest?seq(count).reverse():seq(count),
        skill:'地层年代',goal:earliest?'地层从老到新':'地层从新到老',instruction:'地层未翻转 · 按顺序点岩层',hint:'先沉积的层在下，后沉积的在上',idea:'未翻转的沉积地层中，下层比上层老'});
    }
    if(n%4===1){
      const items=c.mix(seq(6)).slice(0,d+2);
      return build(c,{type:'stones',mode:'cycle',radix:3,items,answer:items.map(i=>rocks[i][2]),skill:'岩石成因',
        goal:'把岩石分对家族',instruction:'看形成线索 · 点右边换类别',hint:'冷却、堆积、变质',idea:'按形成过程可将岩石分为三大类'});
    }
    if(n%4===2){
      const steep=pick([true,false]),dirs=d===0?['西','东']:['西','北','东','南'];
      const dist=d===0?c.mix([44,81]):c.mix(d===1?[42,55,68,80]:[45,55,61,72]);
      const items=dirs.map((v,i)=>({v,r:dist[i]}));
      return build(c,{type:'slope',items,answer:by(items,x=>x.r,!steep),meta:{gap:pick([5,10,20])},skill:'等高线',
        goal:`找出最${steep?'陡':'缓'}的山坡`,instruction:'俯视山顶 · 点对应方向的坡',hint:`等高线越${steep?'密，坡越陡':'疏，坡越缓'}`,idea:'同一幅图上，等高线越密集，坡越陡'});
    }
    const concave=pick([true,false]),flip=pick([true,false]),double=d===2;
    return build(c,{type:'bend',mode:double?'multi':'one',items:double?seq(4):[0,1],meta:{flip,double,codes:c.mix(seq(double?4:2))},answer:double?(concave?[0,3]:[1,2]):[concave?0:1],
      skill:concave?'河岸侵蚀':'泥沙沉积',goal:concave?'找易被冲刷的河岸':'找易积沙的河岸',instruction:`俯视河弯 · 点${double?'两处':'一处'}岸边标记`,hint:concave?'水流容易冲刷河弯外侧':'河弯内侧水流较缓，易积沙',idea:'一般河弯外侧易被冲刷，内侧易沉积'});
  }
  const specimen=id=>{
    const color=['#cba697','#415e68','#e6a758','#ab6556','#f5ebdc','#ecae91'][id];
    const texture=id===4||id===5?join(seq(3),k=>path(`M4 ${18+k*6}q12 -16 23 -6t24 -6`,'none',id===4?'#ad98b7':'#aa7884',2)):
      join(seq(28),k=>dot(4+k*13%44,8+k*19%31,id===3?2+k%3:id===2?1:1+k%2,k%2?'#503b465e':'#fff2daae'));
    const shape='M5 16L16 6L37 4L49 15L50 31L35 42L15 41L3 30Z';
    return svg(`<defs><clipPath id="pl-r${id}"><path d="${shape}"/></clipPath></defs>`+
      path(shape,color,'#734d4c',2)+`<g clip-path="url(#pl-r${id})">${texture}</g>`+
      path('M5 16L16 6L37 4L27 14Z','#fff6')+path('M3 30L15 35L32 33L49 15L50 31L35 42L15 41Z','#18334b49'),54,46);
  };
  function rockView(q,b){
    const m=q.meta;
    if(q.type==='strata'){
      const fills=['#af644c','#93524b','#ca904e','#5f7586','#b67044'];
      const strips=join(q.items,(v,i)=>{
        const art=rect(0,0,300,44,fills[v])+path('M0 2Q50 0 100 7T200 6T300 3V0H0Z','#fff6')+
          join(seq(26),j=>group((j*17+v*41)%300,7+(j*7+v)%33,dot(0,0,2+j%4,j%2?'#f6db9b65':'#461e3b44'),'scale(1 .63)'))+
          path('M0 39Q40 32 95 39T192 37T300 38V44H0Z','#32193039')+
          group(46+((i*67+v)%150),22,path('M1 3q-9 -2 -6 -9q6 -9 13 -3q9 8 0 16q-8 7 -18 0q-8 -8 -2 -15','none','#ffe5b17e',3),`rotate(${i*39})`);
        return field(i,svg(art,300,44).replace('<svg ','<svg preserveAspectRatio="none" ')+`<b>${letter(v)}层</b>`+indexTag(b,i),'pl-stratum',b.includes(i));
      });
      return wrap(`<div class="pl-strata">${strips}</div>`);
    }
    if(q.type==='stones'){
      return wrap(join(q.items,(id,j)=>`<div class="pl-rock-row">${specimen(id)}<div><b>${rocks[id][0]}</b><small>${rocks[id][1]}</small></div>${field(j,rockClasses[b[j]]+' ›','pl-choice',false,`aria-label="${rocks[id][0]}，${rockClasses[b[j]]}，点按切换"`)}</div>`),'pl-rock-list');
    }
    if(q.type==='slope'){
      const r=q.items.map(x=>x.r),sides=r.length===2?[r[0],63,r[1],63]:r;
      const line=f=>{
        const [l,t,r,b]=sides.map(v=>v*f);
        return `M${-l} 0C${-l} ${-.58*t} ${-.55*l} ${-t} 0 ${-t}S${r} ${-.55*t} ${r} 0S${r*.58} ${b} 0 ${b}S${-l} ${b*.55} ${-l} 0Z`;
      };
      const art=group(120,97,join(seq(5),i=>path(line(1-i*.19),['#a5d360','#c5d469','#f4cc64','#efa760','#ce764f'][i],'#7e6237',1.4))+
        path('M0 -9L8 5H-8Z',ink,'white',1.5))+tag(193,12,`间隔 ${m.gap}米`,80,12);
      return wrap(`<div class="pl-square pl-slope">${svg(art,240,194)}${join(q.items,(item,i)=>{
        const pos=({西:[10,50],北:[50,11],东:[90,50],南:[50,89]})[item.v];
        return mark(i,item.v,b,...pos,'pl-way');
      })}</div>`,'pl-wrap-c');
    }
    // A meander in plan view. Labels stay upright when mirroring the channel.
    const serpentine=m.double?'M79 -22Q255 30 150 82Q45 134 221 186':'M60 -32Q348 82 60 196';
    const river=group(m.flip?300:0,0,path(serpentine,'none','#967042',71)+path(serpentine,'none','#f3d077',60)+
      path(serpentine,'none','#1f9fcb',52)+path(serpentine,'none','#79d8ea',42)+
      path(serpentine,'none','#1b9cc6',27)+path(serpentine,'none','#ddfeff',3,'stroke-dasharray="8 10" class="pl-flow"')+
      path(m.double?'M157 70l-6 12l14 1M106 121l1 12l10 -9':'M194 77l10 13l10 -13','none','#fff',4),m.flip?'scale(-1 1)':'');
    const trees=join(seq(21),j=>group(8+j*53%294,10+j*39%154,dot(0,2,8,'#6f9f4c')+dot(0,-1,7,'#8fc259')+dot(-1,-4,4,'#b4dd64')));
    const coordinates=m.double?[[238,42],[132,38],[168,126],[62,122]]:[[252,82],[156,82]];
    return wrap(`<div class="pl-bend">${svg(trees+river,300,164)}${join(coordinates,([x,y],i)=>mark(i,letter(m.codes[i]),b,m.flip?100-x/3:x/3,y/1.64))}</div>`,'pl-wrap-c');
  }
  const names=['水星','金星','地球','火星','木星','土星','天王星','海王星'];
  const radii=[2440,6052,6371,3390,69911,58232,25362,24622];
  const colors=['#aaa7a4','#f2c36b','#249fe0','#e56b49','#fcc48d','#f6cf7d','#73ebea','#4a66df'];
  function orb(i,id){
    const accent=['#605968','#bb7555','#7dd564','#9e483a','#c55c37','#d79753','#4bc1d6','#5296ee'][i];
    const gradient=`<defs><radialGradient id="pl-orb-${id}" cx="30%" cy="23%" r="83%"><stop stop-color="#fff" stop-opacity=".47"/><stop offset="45%" stop-color="#fff" stop-opacity="0"/><stop offset="100%" stop-color="#182c5d" stop-opacity=".68"/></radialGradient><clipPath id="pl-planet-${id}"><circle r="26"/></clipPath></defs>`;
    const texture=i===2?path('M-19 -22L-5 -19L-3 -11L-11 -6L-9 0L-21 -4Z M7 -20L14 -24L27 -12L16 -9L18 -2L11 -2L10 8L2 13L-4 4L-2 -6L5 -9Z M-19 3L-9 5L-6 11L-13 22L-14 16Z M18 10L25 14L15 23L12 18Z',accent)+path('M-24 -1Q-12 6 16 -2M-15 -20Q0 -11 25 -14','none','#ffffff80',2):
      i===0||i===3?join(seq(10),j=>dot(j*13%47-24,j*17%40-22,j%5+2,accent,'#ffd2aa77')):join(seq(5),j=>path(`M-27 ${-22+j*10}q27 7 54 0`,'none',accent,j%3+3))+(i===4?'<ellipse cx="9" cy="8" rx="8" ry="4" fill="#b74632" stroke="#ffe397" stroke-width="2"/>':'');
    return svg(group(42,34,gradient+(i===5?'<ellipse rx="40" ry="8" fill="none" stroke="#f8edb3" stroke-width="3"/>':'')+
      dot(0,0,26,colors[i])+`<g clip-path="url(#pl-planet-${id})">${texture}</g>`+dot(0,0,26,`url(#pl-orb-${id})`)+
      (i===5?path('M-40 0A40 8 0 0 0 40 0','none','#fff8d6',5):''),'rotate(-15)'),84,68);
  }
  function makeCosmos(c){
    const {n,pick,mix,d,int}=c;
    if(n%4===0){
      const size=pick([true,false]),reverse=d>0&&pick([true,false]),count=3+d;
      const canonical=mix(seq(8)).slice(0,count).sort((a,b)=>size?radii[a]-radii[b]:a-b);
      if(reverse)canonical.reverse();
      const items=shuffle(c,canonical);
      return build(c,{type:'planets',mode:'order',items,meta:{size,reverse},answer:canonical.map(x=>items.indexOf(x)),skill:size?'行星大小':'行星顺序',
        goal:size?`按半径从${reverse?'大到小':'小到大'}`:`离太阳从${reverse?'远到近':'近到远'}`,
        instruction:size?'点行星排队 · 下方是半径约数':'点行星排队 · 图标不按比例',
        hint:size?'看行星下的千米数':'从内向外是水金地火木土天海',
        idea:size?'行星大小可比较半径，木星最大':'八大行星从内向外是水金地火木土天海'});
    }
    if(n%4===1){
      const delay=d===0?0:pick(d===1?[0,12]:[6,12,18]),bright=pick([true,false]),sunRight=pick([true,false]);
      const azimuth=sunRight?90:270,offset=int(25,65);
      const items=seq(4).map(i=>offset+90*i);
      const answer=seq(4).filter(i=>(Math.cos((items[i]-15*delay-azimuth)*Math.PI/180)>0)===bright);
      return build(c,{type:'day',mode:'multi',items,meta:{sunRight,delay},answer,skill:'自转与昼夜',
        goal:`${delay?delay+'小时后':'现在'}哪两地是${bright?'白天':'黑夜'}`,instruction:'北极上空看赤道 · 逆时针自转',
        hint:delay?`先逆时针转 ${delay/6} 个四分之一圈`:'面向太阳的一侧是白天',idea:'地球不停自转，赤道上昼夜交替'});
    }
    if(n%4===2){
      const kind=pick(d===0?[0,1]:[0,1,2,3]);
      const pool=[[0,1,2,3],[4,5,6,7],[4,5],[6,7]][kind];
      const candidates=seq(8).filter(i=>!pool.includes(i)),count=d===0?4:6;
      const target=mix(pool).slice(0,d===0?1:kind>=2?2:int(2,3));
      const items=mix([...target,...mix(candidates).slice(0,count-target.length)]);
      const info=['水星、金星、地球和火星是岩石行星','四颗外行星都是巨行星','木星和土星是气态巨行星','天王星和海王星是冰巨行星'];
      return build(c,{type:'types',mode:'multi',meta:{kind},items,answer:seq(count).filter(i=>pool.includes(items[i])),skill:'行星分类',
        goal:`找出${['岩石行星','巨行星','气态巨行星','冰巨行星'][kind]}`,instruction:`点选图中的 ${target.length} 颗行星`,hint:info[kind],idea:info[kind]});
    }
    const right=int(0,1),long=int(0,1);
    return build(c,{type:'shadow',mode:'cycle',radix:2,items:[0,1],answer:[1-right,long],meta:{right,long},
      skill:'日影方向与长度',goal:'给木桩配上影子',instruction:'让桩尖的阳光延长线落在影尖',hint:'影子在背光侧，太阳越低影子越长',idea:'同一根直立木桩，太阳越高影子越短'});
  }
  function cosmosView(q,b){
    const m=q.meta;
    if(q.type==='planets'){
      const cards=join(q.items,(v,i)=>{
        const note=m.size?radii[v]+' km':q.d<2||q.g<=2?`轨道 ${v+1}`:'';
        return field(i,orb(v,i)+`<b>${names[v]}</b>${note?`<small>${note}</small>`:''}`+indexTag(b,i),'pl-orb',b.includes(i));
      });
      return wrap(ordered(q,b,m.size?'行星大小':'行星航线',cards,v=>names[v]),'pl-space pl-ranking');
    }
    if(q.type==='types'){
      const items=join(q.items,(v,i)=>field(i,orb(v,i)+names[v]+(b.includes(i)?'<i class="pl-number">✓</i>':''),'pl-orb',b.includes(i)));
      return wrap(items,'pl-space pl-types pl-cols-'+q.items.length/2);
    }
    if(q.type==='day'){
      const x=m.sunRight?256:44,flip=m.sunRight?1:-1;
      const sky=stars()+sun(x,92,21)+group(150,92,join(seq(3),i=>path(`M90 ${i*15-15}h-19l5 -4m-5 4l5 4`,'none','#ffeea2',2))+
        dot(0,0,68,'#1b7798','#9becf1',2)+path('M0 -68A68 68 0 0 1 0 68Z','#5cc9ea')+
        path('M-54 -10L-40 -22L-20 -20L-24 -12L-7 -8L-12 2L-23 -3L-35 16L-45 -3Z M4 -33L18 -52L40 -44L29 -34L37 -28L16 -20L20 3L8 9L5 2L13 -12Z M27 18L36 17L32 33L19 29Z M-19 35L-14 23L2 29L4 41Z','#86ce76')+
        path('M0 -68A68 68 0 0 0 0 68Z','#071b45aa')+path('M0 -67V67','none','#f3ffffa8',1.5,'stroke-dasharray="5 6"'),`scale(${flip} 1)`)+
        dot(150,92,10,'#e3ffff')+label(150,96,'北',11)+path('M197 29Q150 -5 103 29l10 1m-10 -1l2 -10','none','#fee282',3);
      return wrap(`<div class="pl-earth">${svg(sky,300,184)}${join(q.items,(v,i)=>{
        const [x,y]=point(150,92,56,v);return mark(i,letter(i),b,x/3,y/1.84);
      })}</div>${q.d?'<b>↶ 约 6 小时转四分之一圈</b>':''}`,'pl-wrap-c pl-space');
    }
    const sign=m.right?1:-1,tipY=84,poleY=133,h=poleY-tipY;
    const rayLength=m.long?107:32;
    const [sx,sy]=[150+sign*rayLength*(tipY-33)/h,33];
    const art=cloud(m.right?60:240,41,1.1)+sun(sx,sy,17)+path('M0 111Q76 52 138 112Q229 74 300 110V181H0Z','#6fa963')+
      path('M0 125Q110 108 300 122V180H0Z','#e1ce89')+
      path(`M150 ${poleY}H${150+(b[0]?1:-1)*(b[1]?107:32)}`,'none','#35455cd9',10)+
      rect(145,tipY,10,h,'#ae592c',3,'#763622',1.6)+path(`M${sx} ${sy}L150 ${tipY}`,'none','#b87818',2,'stroke-dasharray="5 5"')+dot(150,tipY,4,'#fff297','#935817')+
      path(`M150 ${tipY}L${150-sign*rayLength} ${poleY}`,'none','#a2531b',2,'stroke-dasharray="5 5" class="pl-shadow-guide"');
    return wrap(picture(art,'pl-horizon pl-sundial')+`<div class="pl-opts">${field(0,'方向 · '+(b[0]?'右':'左')+' ›','pl-choice',false)}${field(1,'影子 · '+(b[1]?'长':'短')+' ›','pl-choice',false)}</div>`);
  }
  const paths=[
    ['找到蒸发的地方','海面上的水变成水蒸气','海水蒸发，水蒸气进入大气'],
    ['找到凝结成云的位置','微小水滴组成了云','水蒸气冷却凝结，可形成小水滴'],
    ['找到下雨的地方','从云里降下水滴','雨水从云中降到地面'],
    ['找到地表径流','找地面上流动的水','雨水沿坡面流进河流，形成地表径流'],
    ['找到水下渗的位置','雨水钻进土层的缝隙','部分雨水从地表渗入土壤和岩石']
  ];
  const phases=['蒸发','凝结','熔化','凝固'];
  const changes=[['水','水蒸气',0],['水蒸气','水滴',1],['冰','水',2],['水','冰',3]];
  const material=['草地','裸土','水泥地','透水砖','沙土','屋顶'];
  function makeCycle(c){
    const {n,d,int,mix,pick}=c;
    if(n%4===0){
      const count=d+3,answer=int(0,4);
      const items=mix([answer,...mix(seq(5).filter(i=>i!==answer)).slice(0,count-1)]);
      const [goal,hint,idea]=paths[answer];
      return build(c,{type:'shore',items,answer:[items.indexOf(answer)],skill:['水的蒸发','云的形成','降水','地表径流','雨水下渗'][answer],
        goal,instruction:'点图上对应的字母标记',hint,idea});
    }
    if(n%4===1){
      const items=mix(seq(4)).slice(0,d+2);
      return build(c,{type:'phase',mode:'cycle',radix:4,items,answer:items.slice(),skill:'水的三态',
        goal:'修好水滴变身机',instruction:'看变化 · 点右边换过程',hint:'变冰是凝固，冰化成水是熔化',idea:'水的形态会随温度等条件改变'});
    }
    if(n%4===2){
      // Model equal areas, a sealed test tray and the same fixed time.
      // Input volume = surface runoff + water retained in that tray.
      const total=d===2?pick([40,60,80]):20;
      const kind=pick([0,1]),groups=mix([[0,4],[1,3],[2,5]]).slice(0,d===0?2:3);
      const items=groups.map(a=>{const id=pick(a);return {id,v:(a[0]===0?int(4,7):a[0]===1?int(9,12):int(15,19))*total/20}});
      return build(c,{type:'runoff',items,meta:{total,kind},answer:by(items,x=>x.v,!!kind),skill:'地表留水',
        goal:kind?'找流出水最多的一盘':'找留水最多的一盘',instruction:'等大托盘等量淋水 · 杯中是流出量',
        hint:kind?'比一比哪个杯中收集到的水多':'同样多的水，流出越少留下越多',idea:'本次试验中，留水量等于淋水量减流出量'});
    }
    // A local teaching dataset; tide heights and times vary from coast to coast.
    const high=pick([true,false]),len=d+3,start=int(5,9);
    const phase=int(0,11);
    const curve=seq(len).map(i=>Math.max(1,round(15+11*Math.cos(Math.PI*(i*2+phase+.4)/6))));
    const sorted=curve.slice().sort((a,b)=>a-b);
    // Keep every drawn waterline visibly away from the rock even on small screens.
    const split=sorted.slice(1).reduce((j,v,i)=>v-sorted[i]>sorted[j+1]-sorted[j]?i:j,0);
    const mid=(sorted[split]+sorted[split+1])/2;
    const items=curve.map((v,i)=>({v,h:start+i*2}));
    const answer=seq(len).filter(i=>high?curve[i]>mid:curve[i]<mid);
    return build(c,{type:'tide',mode:'multi',items,meta:{mid},answer,skill:'潮间带',
      goal:high?'哪些时刻淹没石顶':'哪些时刻露出石顶',instruction:`模拟潮位 · 选出 ${answer.length} 个时刻`,
      hint:`水位${high?'高于':'低于'}石顶才算${high?'淹没':'露出'}`,idea:'潮水涨落，潮间带交替被淹没和露出'});
  }
  function molecule(v){
    const body=v==='冰'?path('M8 15L23 6L42 12V34L26 44L8 37Z','#77cefd','#0985ae',2)+path('M8 15L26 23L42 12L23 6Z','#effff7')+path('M26 23V44L42 34V12Z','#2eacd9')+path('M14 19L23 23M14 24L19 26','none','#ecffff',3):
      v==='水蒸气'?join(seq(3),i=>group(11+i*13,5+i%2*5,path('M0 32C-9 16 9 21 0 4M-4 11L0 4L5 9','none','#1487ac',3))):
      path('M25 4C21 16 9 22 9 31A16 16 0 0 0 41 31C41 22 29 15 25 4Z','#169fd1','#1077a8',2)+path('M23 17Q12 29 19 34','none','#a2edff',4);
    return svg(body,50,50);
  }
  function cycleView(q,b){
    const m=q.meta;
    if(q.type==='shore'){
      const slopes=path('M76 144L159 98L214 37L269 91L305 78V200H66Z','#915e40')+
        path('M82 144L161 99L214 37L269 91L305 78V116L254 132L202 117L150 150L76 157Z','#5eaf53')+
        path('M214 37L250 73L217 65L211 72L197 60Z','#f8fffe')+
        path('M193 73Q157 85 169 109T79 148','none','#6cdef4',10)+
        path('M193 73Q157 85 169 109T79 148','none','#1471bf',3,'stroke-dasharray="7 7" class="pl-flow"')+
        path('M134 141L122 141L131 132','none','#056777',3)+
        path('M285 174Q225 156 125 178T-8 180','none','#13779c',16)+
        path('M267 107V155l-7-9m7 9l7-9M242 108V156l-7-9m7 9l7-9','none','#adeafb',4)+
        path('M-1 148q9 -7 18 0t18 0t18 0t18 0t18 0t18 0V200H0Z','#0b8bba')+
        path('M-1 162q9 -7 18 0t18 0t18 0t18 0t18 0t18 0','none','#80ecff',3);
      const vapor=join(seq(3),i=>group(23+i*24,64+i%2*9,path('M0 67C-12 45 12 28 0 8l-7 11m7-11 8 8','none','#0d86af',3)));
      const rain=join(seq(7),i=>group(165+i*12,27+i%3*4,path('M0 10l-5 16','none','#027bc1',3,'stroke-dasharray="5 4" class="pl-flow"')));
      const art=slopes+sun(31,26,15)+vapor+rain+cloud(109,24,1.15)+cloud(151,18,.98)+cloud(201,24,1)+cloud(237,21,1)+
        path('M74 57Q75 41 89 41l-7 -4m7 4l-6 6','none','#32a4ae',3);
      const pos=[[49,102],[111,26],[176,59],[163,119],[242,133]];
      return wrap(`<div class="pl-coast">${svg(art,300,194)}${join(q.items,(v,i)=>mark(i,letter(i),b,pos[v][0]/3,pos[v][1]/1.94))}</div>`,'pl-wrap-c');
    }
    if(q.type==='phase'){
      return wrap(join(q.items,(id,i)=>{
        const [a,z]=changes[id];
        return `<div class="pl-phase">${molecule(a)}<b>${a}</b><i>→</i>${molecule(z)}<b>${z}</b>${field(i,phases[b[i]]+' ›','pl-choice',false)}</div>`;
      }),'pl-rock-list');
    }
    if(q.type==='runoff'){
      return wrap(`<div class="pl-cap">每盘淋水 ${m.total} mL</div><div class="pl-opts">${join(q.items,({v,id},i)=>{
        const grass=id===0?join(seq(11),k=>path(`M${8+k*8} 38l-3-8m3 8l4-10`,'none','#439740',3)):'';
        const water=130-v*63/m.total;
        const art=join(seq(8),j=>path(`M${10+j*11} ${6+4*(j%3)}l-3 11`,'none','#2e9dcb',2))+grass+
          rect(5,37,89,13,['#98b944','#bf8054','#99a4ac','#ce7853','#ecb970','#bc6357'][id],2)+
          path('M6 37V51H94V37M53 53V63','none','#795548',4)+
          rect(25,66,56,67,'#edfffc',4,'#337894',2)+rect(28,water,50,130-water,'#36b9ed',2)+
          join(seq(5),j=>path(`M26 ${67+j*15}h12`,'none','#08739b',2));
        return field(i,`<b>${material[id]}</b>`+svg(art,106,139)+`<b>${v} mL</b>`,'pl-volume',b.includes(i));
      })}</div>`,'pl-runoff');
    }
    const labels=join(q.items,({h,v},i)=>{
      const y=159-v*5;
      const art=path(`M0 ${y}q8 -4 16 0t16 0t16 0t16 0t16 0V180H0Z`,'#118dd0')+path(`M0 ${y+6}q8 -4 16 0t16 0t16 0t16 0t16 0`,'none','#68ebff',3)+
        path('M0 170Q40 143 80 170V181H0Z','#96723a');
      return field(i,`<div class="pl-wet">${svg(art,80,180).replace('<svg ','<svg preserveAspectRatio="none" ')}</div><b>${h}时</b>${b.includes(i)?'<i class="pl-number">✓</i>':''}`,'pl-water',b.includes(i));
    });
    return wrap(`<b class="pl-cap">橙线是石顶高度</b><div class="pl-tides" style="--pl-top:${(159-m.mid*5)/180*100}%">${labels}</div>`,'pl-tide');
  }
  function install(key,meta,make,html){
    const [name,brief,skill,scene,win,test]=meta;
    Object.assign(modes,{[key]:{name,brief,skill,scene,win,test,make,apply,check,clue,error,html,solve}});
  }
  install('weather',['海岛气象站','测风雨，预测云团','天气观测','buoy','预报成功！','发送记录'],makeWeather,weatherView);
  install('rock',['地质探险队','查地层，读地形','地层与地貌','reef','发现啦！','确认发现'],makeRock,rockView);
  install('cosmos',['星际航行','排星球，推昼夜','太阳与行星','radio','解开啦！','确认星图'],makeCosmos,cosmosView);
  install('cycle',['水滴旅行记','追水路，看潮汐','水与海岸','dock','探索成功！','确认记录'],makeCycle,cycleView);
})();
