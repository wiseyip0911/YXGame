(()=>{
  'use strict';
  // All four encounters in each habitat are accessible at every difficulty.
  // Save only the current selections, regenerate illustrations from the card seed.
  const {modes,array,img,button,stamp,diff}=Science;
  const el=(body,box='0 0 100 100',attr='')=>`<svg viewBox="${box}" aria-hidden="true" ${attr}>${body}</svg>`;
  const path=(d,fill,stroke='none',width=1)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const line=(d,stroke='#fff8ce',width=3)=>path(d,'none',stroke,width);
  const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const oval=(x,y,rx,ry,c)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}"/>`;
  const tr=(s,t)=>`<g transform="${t}">${s}</g>`;
  const at=(s,x,y,z=1,a=0)=>tr(s,`translate(${x} ${y}) rotate(${a}) scale(${z})`);
  const map=(n,f)=>array(n).map(f).join('');
  const put=(v,h,on=false,cls='',attr='')=>button(v,h,'li-btn '+cls,`aria-pressed="${on}" ${attr}`);
  const mark=s=>`<i class="li-tag">${s}</i>`;
  const tile=(picture,name)=>`<div class="li-art">${picture}</div><b>${name}</b>`;
  const onBoard=(q,b,cards,cls='')=>`<div class="li-board ${cls}" style="--num:${cards.length}">${cards.map((x,i)=>{
    const j=b.indexOf(i);return put(i,tile(x[0],x[1])+(j<0?'':mark(q.kind==='order'?j+1:'✓')),j>=0,'li-tile');
  }).join('')}</div>`;
  const hero=(picture,word)=>`<div class="li-hero"><div>${picture}</div><strong>${word}</strong></div>`;
  const cycles=(q,b,labels)=>`<div class="li-controls" style="--num:${b.length}">${b.map((v,i)=>put(i,`<small>${labels[i]}</small><b>${q.opts[i][v]} <em>↻</em></b>`,false,'li-cycle')).join('')}</div>`;
  const indexed=(c,a,good,n)=>c.mix([good,...c.mix(a.filter(i=>i!==good)).slice(0,n-1)]);
  function tune(c,opts,answer){
    const changes=c.mix(array(answer.length)).slice(0,Math.min(1+c.d,answer.length));
    const start=answer.map((x,i)=>changes.includes(i)?(x+c.int(1,opts[i].length-1))%opts[i].length:x);
    return {kind:'turn',opts,answer,start};
  }
  const single=answer=>({start:[],kind:'pick',answer:[answer]});
  function ordered(c,ids){
    const cards=c.mix(ids);
    return {kind:'order',cards,start:[],answer:ids.map(v=>cards.indexOf(v))};
  }
  function apply(q,b,k){
    if(!/^\d+$/.test(k))return;
    const i=Number(k);
    if(q.kind==='turn'){
      if(!q.opts[i])return;
      b[i]=(b[i]+1)%q.opts[i].length;
    }else if(q.kind==='pick'){
      if(i>=q.max)return;
      return [i];
    }else{
      if(i>=q.cards.length)return;
      const j=b.indexOf(i);
      if(j<0&&b.length<q.answer.length)b.push(i);
      if(j>=0)b.splice(j,q.kind==='order'?b.length:1);
    }
    return b;
  }
  function check(q,b){
    if(q.kind==='hunt')return b.length===q.answer.length&&b.every(x=>q.answer.includes(x));
    return b.length===q.answer.length&&q.answer.every((v,i)=>v===b[i]);
  }
  function solve(q,b){
    if(check(q,b))return [];
    if(q.kind==='turn')return q.answer.flatMap((v,i)=>{
      const n=q.opts[i].length;return Array((v-b[i]+n)%n).fill(String(i));
    });
    if(q.kind==='hunt')return b.filter(x=>!q.answer.includes(x)).concat(q.answer.filter(x=>!b.includes(x))).map(String);
    let left=0;
    if(q.kind==='order')while(left<b.length&&b[left]===q.answer[left])left++;
    return (q.kind==='order'&&left<b.length?[b[left]]:[]).concat(q.answer.slice(left)).map(String);
  }
  function clue(q,b){
    if(check(q,b))return '已经准备好，试着验证一下';
    if(q.kind==='order'){
      const i=q.answer.findIndex((v,j)=>v!==b[j]);
      if(q.type==='pulse')return `第 ${i+1} 步找有 ${q.counts[q.answer[i]]} 个尖峰的记录`;
      return `第 ${i+1} 步找${organs[q.cards[q.answer[i]]][0]}`;
    }
    if(q.kind==='turn'){
      const i=diff(q.answer,b)[0];return q.tips[i];
    }
    return q.tip;
  }
  function error(q,b){
    if(q.kind==='order'){
      const j=b.findIndex((x,i)=>x!==q.answer[i]);
      return j>=0?`第 ${j+1} 步走岔了 · 点它退回`:'还差 '+(q.answer.length-b.length)+' 步，按先后点选';
    }
    if(q.kind==='hunt'){
      const wrong=b.find(x=>!q.answer.includes(x));
      return wrong!=null?'第 '+(wrong+1)+' 格不合适，点它移除':`还有 ${q.answer.length-b.length} 个没找到`;
    }
    if(!b.length&&q.kind==='pick')return '先选一个，再试一试';
    return q.miss||clue(q,b);
  }
  const wrap=(s,theme='')=>`<div class="li-zone ${theme}">${s}</div>`;
  const orders=(q,b)=>{
    const slot=i=>`<span>${b[i]!=null?organs[q.cards[b[i]]][0]:i+1}</span>`;
    return wrap(`<div class="li-trail">${array(q.cards.length).map(slot).join('<i>›</i>')}</div>`+
    onBoard(q,b,q.cards.map(v=>[el(organs[v][1]),organs[v][0]]),'li-order'),q.theme||'');
  };
  const tag=(k,x,y,b,name)=>put(k,`<span>${b[0]===k?'✓':String(k+1)}</span>`,b[0]===k,'li-target',`style="left:${x}%;top:${y}%" aria-label="观察${name}"`);
  function spots(q,b,figure,labels){
    const anchors=q.type==='cell'?[[20,31],[83,91],[110,47],[182,115]]:[[40,137],[68,84],[16,70],[139,24],[175,99]];
    const pins=labels.map(([,x,y],i)=>{
      const d='M'+anchors[i].join(' ')+`L${x} ${y}`;
      return line(d,'#fffcc3',4)+line(d,'#064364',1.9)+dot(x,y,4,'#fffed1')+dot(x,y,2.6,'#064364');
    }).join('');
    return wrap(`<div class="li-map">${el(figure+pins,'0 0 200 160')}${anchors.map(([x,y],i)=>tag(i,x/2,y/1.6,b,labels[i][0])).join('')}</div>
      <div class="li-name">${b.length?'选中 · '+labels[b[0]][0]:'点圆圈观察部位'}</div>`,q.type==='cell'?'li-lens':'li-garden');
  }
  const sky=dot(29,30,20,'#fff7b7')+dot(29,30,16,'#ffcf52')+path('M115 27 Q114 19 125 19A11 11 0 0 1 145 16 Q158 14 162 25L115 27','#ffffffb0');
  const leaf=path('M0 0Q3-19 33-12Q31 10 0 0','#7fc638','#28804e',1.7)+path('M1 0Q24 9 33-12Q15-3 1 0','#33a45d')+line('M0 0L25-9','#efff9c',1.6);
  const stem='#458b38';
  function flower(c,n=6){
    return map(n,i=>at(oval(0,-12,7,12,c),0,0,1,360*i/n))+dot(0,0,9,'#ffa229')+dot(-1,-2,6.3,'#ffd447')+dot(1,0,2,'#9a5515');
  }
  const plant=sky+path('M0 102Q65 98 111 101T200 101L200 160H0Z','#b87743')+path('M0 121Q90 105 200 119V160H0Z','#90563b')
    +line('M-1 103H201','#88c447',7)+line('M99 101Q99 131 78 151M99 112Q122 111 126 142M96 129Q105 132 104 151M114 122L144 128M107 114L134 110M98 112L70 121L49 138M69 122L39 120M88 140L63 144','#ffe4aa',3)
    +line('M99 101Q107 67 94 27M100 85Q83 56 61 53M100 62Q111 35 140 37L151 58',stem,5)
    +at(leaf,101,70,1.12,-6)+at(leaf,80,61,1.55,219)+at(leaf,101,45,1.05,24)
    +at(flower('#fffad3'),94,28)+dot(151,69,18,'#d44134')+dot(149,66,16,'#ff7140')+oval(145,60,5,3,'#fff0b8')+path('M149 55l-16 1 10-5-7-6 13 5 7-9 0 8 11 6-12 0-4 6Z',stem);
  const plantLabels=[['根',88,138],['茎',100,84],['叶',53,52],['花',94,27],['果实',151,69]];
  const plantFacts=[
    ['谁从土中吸水','根能从土壤里吸收水和无机盐','顺着茎往土里看','根的吸收'],
    ['哪部分托起枝叶','茎支撑枝叶，还能运输水和养分','找根和枝叶之间的通道','茎的支撑'],
    ['谁主要靠光制造糖','叶片是多数植物光合作用的主要场所','找大片绿色的地方','叶与光合'],
    ['哪里长着花粉','花粉由花中雄蕊的花药产生','留意花瓣中央','花的构造'],
    ['哪里包着种子','番茄的果实能保护内部的种子','番茄种子藏在果肉里','果实与种子']
  ];
  const bean=path('M-20-7Q-11-22 6-16 Q24-13 20 6Q15 25-1 12Q-4 4-11 9 Q-26 8-20-7','#cf663f','#803621',2)+line('M-15-7Q-8-14 1-12','#ffb392',3)+line('M-9 6Q-4 2 2 8','#ffedb4',4);
  const bee=at(oval(-6,-10,6,11,'#f7fff9')+oval(6,-10,6,12,'#dbf8fe')+oval(0,0,17,11,'#ffcb33')+path('M-8-10V10H-4V-10M0-11V11H5V-11','#574131')+dot(14,-2,8,'#543834')+dot(17,-4,2,'#fff')+line('M15-8l6-6','#543834',2),50,53,1.8);
  const blooms=[['油菜','#ffdf32',4],['桃','#fb7793',5],['梨','#fffbec',5],['百合','#ff8039',6]];
  const travellers=[
    ['蒲公英',0,at(line('M0 27V0M0 0Q-24-5-29-21M0 0Q-15-34-5-32M0 0Q24-5 29-21M0 0Q15-34 5-32','#58788b',2)+map(9,i=>at(line('M0 0V-36','#fafdff',3),0,0,1,(i-4)*17))+oval(0,30,4,10,'#995336'),50,48),'绒毛像小降落伞'],
    ['苍耳',1,at(oval(0,1,21,30,'#82942a')+map(13,i=>at(line('M0 0V-28q2-8 6-2','#5a7124',3),0,0,1,360*i/13))+oval(2,1,14,19,'#afbe55'),48,49,1.18,22),'小钩会挂在动物毛上'],
    ['椰子',2,at(path('M0-36Q48-18 32 20Q8 51-25 26Q-48 3 0-36','#7d492f')+line('M-1-30Q-27 2-6 31M4-30Q25 2 7 31','#cc8b50',5)+line('M-35 33Q-20 20 0 33T38 33','#269fc7',5),48,48,1.02,5),'纤维外层能帮它漂浮'],
    ['枫树翅果',0,path('M43 72Q6 54 9 20Q24 5 41 53Z M57 72Q98 54 91 20Q76 5 59 53Z','#ed9552','#ac502e',2)+line('M41 64L17 24M59 64L83 24','#fff0a3',3)+dot(41,72,11,'#ad4e2f')+dot(58,72,11,'#cc6332'),'带翅的果实可以乘风'],
    ['鬼针草',1,map(7,i=>at(line('M0 23V-22M0-20l-4-6M0-20l4-6M0-18l-4-3M0-18l4-3','#543e2d',2.5),50,55,1.15,20*(i-3)))+dot(50,81,5,'#557e4c'),'带钩刺的果实容易挂上毛']
  ];
  function garden(c){
    const {mix,int,d,pick,n}=c;
    switch(n%4){
      case 0:{
        const id=pick([0,1,2,3,4]),[goal,idea,tip,skill]=plantFacts[id];
        return {...single(id),goal,idea,tip,skill,type:'plant',max:5,instruction:'观察番茄植株，点对应的圆圈'};
      }
      case 1:{
        const opts=[['干土','湿润'],['缺氧','透气'],['很冷','温暖']];
        return {...tune(c,opts,[1,1,1]),type:'bean',skill:'萌发条件',goal:'让菜豆种子萌发',instruction:'点下面的开关，调整种子周围环境',idea:'种子萌发需要水、氧气和适宜的温度',tips:['种子要先吸水','萌发的种子也要呼吸','菜豆种子需要合适的温度']};
      }
      case 2:{
        const id=int(0,3),amount=d===0?1:2,others=mix(blooms.map((_,i)=>i).filter(i=>i!==id));
        const cards=mix([...Array(amount).fill(id),...others.slice(0,d===2?3:2)]);
        return {type:'bee',id,cards,kind:'hunt',answer:array(cards.length).filter(i=>cards[i]===id),start:[],skill:'昆虫传粉',goal:'帮蜜蜂送花粉',instruction:`选 ${amount} 朵同种的花，点错再点取消`,idea:'蜜蜂访花能把花粉带到同种花的柱头',tip:`找和花粉来源一样的${blooms[id][0]}花`};
      }
      default:{
        const ids=mix(array(travellers.length)).slice(0,d===0?2:3),options=['乘风','挂毛','漂水'];
        return {...tune(c,ids.map(()=>options),ids.map(i=>travellers[i][1])),type:'travel',ids,skill:'种子传播',goal:'帮种子和果实旅行',instruction:'点图切换常见的传播方式',idea:'翅和绒毛利于风传，钩刺能附着在动物身上',tips:ids.map(i=>travellers[i][0]+' · '+travellers[i][3])};
      }
    }
  }
  function gardenView(q,b){
    if(q.type==='plant')return spots(q,b,plant,plantLabels);
    if(q.type==='bean'){
      const [wet,air,warm]=b;
      const scene=dot(34,28,21,warm?'#ffed95':'#defbff')+(warm?dot(34,28,16,'#ffae21'):at(line('M-12 0h24M-6-11l12 22M6-11l-12 22','#5aaaca',3),34,28))
        +(air?line('M113 21H189q18 0 11-12M131 31H170q12 1 9 8M183 31H213','#fff',3):line('M143 20L182 38M182 20L143 38','#a64c46',4))
        +path('M9 73Q110 42 225 73L206 126Q119 155 29 126Z','#bc5137')+oval(117,74,109,25,'#fb9769')+oval(117,73,101,19,wet?'#6d3d2a':'#c58e55')
        +map(12,i=>dot(37+(i*43%161),67+(i*13%14),2,wet?'#bb875a':'#f3cc85'))+at(bean,115,66,.88,-20)
        +(wet?map(3,i=>at(path('M0-10Q-12 6 0 7Q12 6 0-10','#30baff'),56+i*18,40+i%2*7,.87)):'')
        +line('M24 100Q110 129 211 100','#f88d57',7);
      const bud=check(q,b)?`<g class="li-sprout">${line('M112 62Q103 44 118 24',stem,4)+at(leaf,113,34,.93,219)+at(leaf,117,28,.87,-7)}</g>`:'';
      return wrap(`<div class="li-drawing">${el(scene+bud,'0 0 235 145')}</div>`+cycles(q,b,['水分','空气','温度']),'li-garden');
    }
    if(q.type==='bee'){
      const bloom=i=>el(at(flower(blooms[i][1],blooms[i][2]),50,50,1.9));
      return wrap(hero(el(bee),'带着'+blooms[q.id][0]+'花粉')+onBoard(q,b,q.cards.map(i=>[bloom(i),blooms[i][0]+'花']),'li-blooms'),'li-garden');
    }
    return wrap(`<div class="li-board li-travel" style="--num:${b.length}">${q.ids.map((v,i)=>{
      const [name,_,pic]=travellers[v];return put(i,`<strong>${name}</strong><div class="li-art">${el(pic)}</div><b>${q.opts[i][b[i]]} ↻</b>`,false,'li-tile');
    }).join('')}</div>`,'li-garden');
  }
  const tube='#bf4159',pink='#fb8f87',salmon='#faad85';
  const face=path('M28 88Q31 77 24 63Q12 42 31 18Q51-2 75 23Q79 34 77 39L86 54L79 55L75 71L56 72L59 90Z','#ffddaf','#be784c',2);
  const lips=path('M10 44Q25 32 36 27Q46 23 50 31Q61 22 70 28Q80 34 91 44Q68 86 38 74Q20 70 10 44','#fa7377','#c9394f',2)+path('M17 45Q48 37 83 45Q52 87 17 45','#8a3446')+path('M25 44Q47 39 76 44L72 49Q50 54 30 49','#fff9ec')+path('M39 59Q48 53 59 59Q51 64 39 59','#ffaea5');
  const airway=face+line('M77 53H54Q48 53 48 63V87','#4a9dd6',9)+line('M77 53H54Q48 53 48 63V87','#9ce5ff',4);
  const stomach=path('M44 8Q40 31 57 23Q91 11 84 50Q79 82 42 76Q24 73 24 92H10Q9 61 34 60Q51 56 36 39Q28 29 28 8Z',pink,tube,3)+line('M63 30Q79 28 74 47','#ffdbac',5);
  const coiled='M32 10V18Q11 18 12 34Q12 49 36 49H64Q75 49 75 39Q75 31 63 31H40M32 18H72Q90 18 90 40Q90 64 70 64H37Q18 64 31 76H69Q75 76 75 89';
  const large='M21 82V51Q16 22 26 21H73Q86 21 80 55Q80 73 60 73Q51 73 51 89';
  const lungs=path('M43 27Q28 15 13 45Q-1 86 24 82L42 71Q47 58 43 27M57 27Q72 15 87 45Q101 86 76 82L58 71Q53 58 57 27',pink,'#bc4967',2)+line('M50 10V41L27 59M50 41L73 59','#ad3e4c',6)+line('M36 50l-1 14M64 50l1 14M50 9V42','#ffd7b6',3);
  const cheeks=path('M21 54Q7 33 27 18Q51 1 63 20Q67 24 71 42L82 50Q84 57 75 57Q67 59 71 70L75 73Q70 83 49 86H46L43 93H26Z','#fbbd93','#97543f',2);
  const heart=path('M50 86Q-3 53 12 28Q25 6 50 27Q72 5 86 29Q99 53 50 86','#ef596a','#b52d59',2)+line('M26 37Q31 23 40 32','#ffd7b2',5)+line('M20 54H35L41 46L49 64L55 37L61 54H78','#fff5dc',3);
  const sense=[
    ['眼睛',path('M5 51Q43-6 95 51Q47 100 5 51','#fffcf6','#23445e',4)+dot(50,49,21,'#38adc1')+dot(50,49,14,'#123b5e')+dot(43,40,5,'#fff'),['看彩虹','看日落','看脚印']],
    ['耳朵',path('M30 68Q10 44 26 23Q56-6 78 25Q88 44 73 57Q59 66 53 82Q35 102 30 68','#ffbf90','#a95840',3)+line('M39 34Q64 17 70 39Q73 50 55 56L44 67M46 47L53 37','#cd6759',5),['听鸟叫','听鼓声','听浪声']],
    ['鼻子',cheeks+path('M61 37Q95 59 81 61H57','#f89479','#b65047',2)+dot(66,56,3,'#9f5046')+dot(58,30,3,'#533a3a'),['闻花香','闻果香','闻草香']],
    ['舌头',lips+path('M31 52Q33 90 54 89Q75 88 73 52Q46 45 31 52','#ff9397','#c94c60',1.5)+line('M51 52V70','#db606e',2.3),['尝甜味','尝咸味','尝酸味']],
    ['皮肤',path('M28 84C14 74 3 47 16 50L29 60V22Q32 13 41 22V48V15Q48 5 54 15V46V19Q62 9 67 19V48V33Q76 26 80 34L78 71Q75 92 54 92Z','#ffc79b','#b66643',2.2)+line('M39 63Q56 57 62 75','#de835b',3),['摸粗糙','摸凉热','摸软硬']]
  ];
  const organs={
    mouth:['口腔',lips],
    throat:['食管',face+line('M74 62H50Q42 62 42 69V90',tube,10)+line('M74 62H50Q42 62 42 69V90',pink,5)],
    stomach:['胃',stomach],
    small:['小肠',line(coiled,'#a84259',16)+line(coiled,salmon,11)],
    large:['大肠',line(large,'#b2454f',21)+line(large,pink,15)+map(4,i=>line(`M13 ${36+i*12}H28M${31+i*12} 14V27`,tube,2))],
    nose:['鼻腔',airway],
    trachea:['气管',line('M50 10V76','#467fa1',24)+line('M50 10V76','#9ed2e5',17)+map(6,i=>line(`M41 ${14+i*10}H59`,'#56799b',3))+line('M50 70L33 89M50 70L67 89','#3176a6',12)],
    branches:['支气管',line('M50 12V38L23 60M50 38L79 60','#427ca3',13)+line('M23 60L14 79M24 59L45 80M78 60L56 82M78 60L88 80','#6ea4c9',8)],
    alveoli:['肺泡',line('M42 13V38','#418aaa',11)+map(7,i=>at(dot(0,-23,15,'#e16b81')+dot(0,-23,12,'#ffa69d')+dot(-4,-27,3,'#ffe8d4'),50,54,1,i*51))+dot(50,55,13,'#ed8285')],
  };
  const trailResp=['nose','trachea','branches','alveoli'],trailFood=['mouth','throat','stomach','small','large'];
  function body(c){
    const {n,d,g,int,mix}=c;
    switch(n%4){
      case 0:{
        const breath=Math.floor(n/4)%2===1;
        let seq=breath?trailResp:trailFood;
        if(d===0)seq=breath?['nose','trachea','alveoli']:['mouth','stomach','small'];
        else if(d===1&&!breath)seq=seq.slice(0,4);
        return {...ordered(c,seq),type:'order',theme:'li-rose',skill:breath?'吸气路线':'消化路线',goal:breath?'带空气去肺泡':'跟着食物去旅行',
          instruction:breath?'从鼻腔起，按吸气经过的先后点':'从口腔起，按食物经过的先后点',
          idea:breath?'空气经气管和支气管到达肺泡':'食物在胃里搅拌，多数营养在小肠吸收'};
      }
      case 1:{
        const inhale=int(0,1),opts=[['上升','下降'],['向外','向内'],['缩小','扩大']].slice(0,d===0?2:3);
        return {...tune(c,opts,opts.map(()=>inhale)),type:'breath',inhale,skill:'呼吸运动',goal:inhale?'模拟平静吸气':'模拟平静呼气',instruction:'弧线代表膈肌，箭头代表气流',idea:inhale?'吸气时膈肌收缩下降，胸腔变大':'平静呼气时膈肌舒张上升，气体排出',
          tips:[inhale?'吸气时膈肌向下移动':'平静呼气时膈肌向上回弹',inhale?'让气流沿气管进入肺':'让气流从肺中排出',inhale?'吸气时肺会扩张':'呼气时肺会收缩']};
      }
      case 2:{
        const ids=mix(array(5)).slice(0,d===0?2:d===1?3:4),tasks=ids.map(id=>c.pick(sense[id][2]));
        const choices=mix(ids),answer=ids.map(i=>choices.indexOf(i));
        const start=mix(array(answer.length));
        if(!diff(start,answer).length)start.push(start.shift());
        return {type:'sense',kind:'turn',ids,tasks,choices,opts:ids.map(()=>choices),start,answer,skill:'感官分工',goal:'为任务配好感官',instruction:'点图卡，换成合适的感官',idea:'不同感官能接收不同种类的信息',tips:ids.map((id,i)=>`${tasks[i]}主要用${sense[id][0]}`)};
      }
      default:{
        const counts=mix(array(g>=4?7:5).map(i=>i+6)).slice(0,d===0?2:3);
        const down=int(0,1),answer=array(counts.length).sort((i,j)=>(counts[i]-counts[j])*(down?-1:1));
        return {type:'pulse',kind:'order',counts,cards:counts,answer,start:[],skill:'脉搏读图',goal:down?'心跳从快到慢排':'心跳从慢到快排',instruction:'每行同为5秒 · 一个尖峰算一次',idea:'相同时间里，心跳越快，图中的尖峰越多'};
      }
    }
  }
  function bodyView(q,b){
    if(q.type==='order')return orders(q,b);
    if(q.type==='sense'){
      return wrap(`<div class="li-senses" style="--num:${q.tasks.length}">${q.tasks.map((x,i)=>{
        const [name,pic]=sense[q.choices[b[i]]];return put(i,`<strong>${x}</strong><i>→</i><div class="li-art">${el(pic)}</div><b>${name} ↻</b>`,false,'li-tile');
      }).join('')}</div>`,'li-rose');
    }
    if(q.type==='pulse'){
      return wrap(`<div class="li-senses" style="--num:${q.counts.length}">${q.counts.map((count,i)=>{
        const period=198/count;
        const trace=map(count,j=>at(line(`M0 36h${period*.22}l${period*.12} -6l${period*.08} 17l${period*.1} -39l${period*.1} 28H${period}`,'#ad3056',2.2),period*j+2,0));
        const grid=map(12,k=>line(`M${k*18} 0v54`,'#dfb2b4',.6))+map(4,k=>line(`M0 ${k*16}h200`,'#dfb2b4',.6));
        const selected=b.indexOf(i);return put(i,`<div class="li-art">${el(heart)}</div>${el(grid+trace,'0 0 202 54')}<strong>${selected>=0?selected+1:'?'}</strong>`,selected>=0,'li-wave');
      }).join('')}</div>`,'li-rose');
    }
    const [down,inward,big=down]=b;
    const ribs=path('M83 6Q83 21 57 23Q20 30 21 67L24 139H176L179 67Q179 34 144 23Q116 21 116 6','#ffdbb1','#d77563',2)
      +path('M100 37Q58 16 39 58Q29 88 37 120Q50 105 100 102Q150 106 163 120Q171 52 140 37Q115 28 100 37','#ffbaa2');
    const breathe=line('M100 3V57M100 55l-35 26M100 55l35 26','#236680',13)+line('M100 3V57M100 55l-35 26M100 55l35 26','#a6e0eb',8);
    const scale=big?1.02:.76;
    const lung=tr(lungs,`translate(${100-64*scale} 25) scale(${scale*1.28} ${scale})`);
    const air=`<g class="li-breathe ${inward?'li-down':''}">${line('M100 3V29M90 20l10 10 10-10','#11557c',4)}</g>`;
    const muscle=line(`M33 128Q100 ${down?112:52} 167 128`,'#ba343b',10)+line(`M33 126Q100 ${down?110:50} 167 126`,'#f3685c',5);
    return wrap(`<div class="li-drawing">${el(ribs+breathe+lung+muscle+air,'0 -4 200 149')}</div>`+cycles(q,b,['膈肌','气流','肺部']),'li-rose');
  }
  const wing=(ch,spot)=>tr(path('M0 0Q-56-62-43-6Q-39 18-14 12Q-38 19-28 34Q-12 45 0 9Z',ch,'#453941',2)
    +line('M-3 0L-36-25M-6 2L-30 4M-5 5L-19 28','#544242',2)+dot(-27,-7,6,spot)+dot(-21,21,5,spot)+dot(-28,-9,2,'#fffbd3'),'translate(0 -1)');
  const insect=(ch,spot)=>wing(ch,spot)+tr(wing(ch,spot),'scale(-1 1)')+oval(0,5,4,20,'#3d353b')+dot(0,-13,6,'#393844')+line('M0-10q-1-19-12-19M0-10q1-19 12-19','#453941',2);
  const frog=oval(0,4,40,16,'#2d835d')+oval(0,-5,32,22,'#7bca57')+map(2,i=>dot(19*(i?1:-1),-24,13,'#61af56')+dot(19*(i?1:-1),-24,9,'#fff')+dot(19*(i?1:-1),-24,5,'#223b35'))+path('M-20-5Q0 16 20-5Q0 33-20-5','#edf49f')+line('M-18-3Q2 13 18-3','#355934',2);
  const eggs=(fish=false)=>map(7,i=>at(dot(0,-21,11,fish?'#b0ebdb':'#ffe698')+dot(0,-22,6,fish?'#2a5054':'#ffbd53')+dot(-2,-24,2,'#fff'),50,50,1,i*360/7))+dot(50,50,9,fish?'#44867c':'#f8a44b');
  const tadpole=path('M48 48Q77 43 70 68Q62 85 89 91Q48 94 51 76Q53 57 40 63','#647b58','#35493e',2)+oval(39,42,23,26,'#475a4c')+dot(28,33,8,'#cce8b7')+dot(28,32,4,'#243334');
  Object.assign(organs,{
    eggs:['卵',at(leaf,76,71,2.5,198)+eggs()],
    caterpillar:['幼虫',map(6,i=>dot(14+i*14,59-7*Math.sin(i*1.5),11+i*.5,i%2?'#6fc73e':'#398b45'))+dot(84,49,6,'#fff')+dot(84,48,4,'#193844')+line('M79 38l1-11M86 39l7-12','#4e692d',3)],
    pupa:['蛹',line('M12 9L90 16M48 14l-1 12','#946334',5)+path('M48 19Q84 43 55 88Q26 78 37 47Z','#7bb445','#416636',2)+line('M40 40l20 5M39 47l20 6M36 56l20 6M37 65l18 6','#d8f072',3)],
    butterfly:['成蝶',at(insect('#ff933f','#fff0af'),50,51)],
    spawn:['蛙卵',eggs(true)],
    tadpole:['蝌蚪',tadpole],
    froglet:['幼蛙',at(frog,50,44,.7)+path('M45 56Q45 79 72 84Q56 72 58 57','#81bd57')+line('M29 54L18 66M68 54l15 11M36 56L27 76M59 59l10 12','#4b974a',5)],
    frog:['成蛙',at(frog,50,51,1.1)+line('M21 64L6 75M79 64l15 11M39 65L23 84M65 65l14 16','#338b49',7)]
  });
  const habitat=[
    ['海龟','turtle','在哪里产卵','沙滩',el(dot(68,26,19,'#ffd849')+path('M0 35Q55 45 100 32V100H0Z','#47add0')+path('M0 45Q65 54 100 90V100H0Z','#f7c674')+line('M1 43Q65 53 99 87','#fff',4)),'海龟上岸在沙滩挖坑产卵'],
    ['小丑鱼','fish','和谁共生','海葵',el(map(11,i=>line(`M${20+6*i} 80q${i%2===0?-11:11}-22 0-${40+i*3}`,'#e17a99',8)+dot(20+6*i,40-i*3,5,'#ffc665'))+oval(51,83,33,10,'#b45777')),'小丑鱼常躲在海葵触手间'],
    ['海獭','otter','用什么缠身休息','海带林',img('kelp'),'海獭休息时有时会用海带缠住身体'],
    ['蜜蜂',el(bee),'在哪采花蜜','花丛',el(at(flower('#ff8847'),33,38,1.3)+at(flower('#fff4a2'),71,44)+at(flower('#ff9abd'),47,71)),'不少花会分泌花蜜，吸引传粉者'],
    ['池塘蝌蚪',el(tadpole),'生活在哪里','淡水池',el(oval(50,61,48,23,'#54c3d9')+oval(38,46,27,11,'#4c9c58')+line('M70 68L79 23M74 63L63 18','#5c9e47',3)+oval(79,19,6,11,'#9c582d')+oval(63,17,5,10,'#a25d36')),'常见的青蛙幼体蝌蚪生活在水中']
  ];
  const mothPalette=[['#90b35c','#6e963e','#b7d767'],['#ab7957','#8a5636','#c7a775'],['#c9cabd','#a5ada1','#f3faeb']];
  const beaks=[
    ['啄开硬种子','短粗喙',path('M0-16L42 1L0 15Z','#f4bb44','#9b501d',2)+line('M3 3L38 1','#a16b33',2),map(3,i=>at(path('M0 22Q-25-3 0-22Q25-3 0 22','#a4723b','#6e4a34',2)+line('M0 18V-15','#ffdd8a',3),24+24*i,54+11*(i%2),.89,i*24-20)),'雀类的短粗喙适合处理坚硬种子'],
    ['探入长花筒吸蜜','细长喙',path('M0-6Q40-8 76 6Q41 0 0 6Z','#4a4242','#443426',2),path('M15 30Q74 40 81 84Q31 82 15 43','#fd8943')+at(flower('#ff825b'),29,30,1.1),'蜂鸟细长的喙利于伸进花中取蜜'],
    ['钩住撕开肉块','弯钩喙',path('M0-17Q65-16 46 19Q42 4 33 2L0 17Z','#e2b442','#925b2a',2)+line('M4 2Q29-3 32 2','#805135',3),path('M13 55Q18 10 48 25Q90 21 83 66Q60 95 29 77Z','#eb827c','#ab4748',3)+line('M29 54Q40 26 64 43','#ffc4a0',5),'猛禽的弯钩状喙适合撕开食物'],
    ['从水里滤取小食物','扁宽喙',path('M0-10Q71-8 62 5Q61 22 0 14Z','#f5ad3b','#995726',2)+line('M4 5L56 6','#a76725',3)+map(8,i=>line(`M${8+i*5} 7l-1 6`,'#b2752a',1.5)),path('M2 48Q20 33 39 46T98 45V85H2Z','#42c3db')+map(10,i=>dot(10+i*8,58+i%3*8,3,i%2?'#45783e':'#bc7c47')),'一些鸭的扁宽喙边有筛食用的梳状结构']
  ];
  const beakCard=i=>{
    const face=path('M42 92Q-2 73 8 36Q14 9 45 14Q73 17 74 51L68 59L88 73Z','#2f86b2','#235579',2)+oval(44,50,27,22,'#b7f3ef')+dot(49,37,12,'#fff')+dot(51,37,8,'#163b59')+dot(53,34,3,'white');
    return el(face+at(beaks[i][2],65,54,1.13),'0 0 155 102');
  };
  function wild(c){
    const {d,n,int,pick,mix}=c;
    switch(n%4){
      case 0:{
        const id=int(0,habitat.length-1),ids=indexed(c,array(habitat.length),id,3+d),a=habitat[id];
        return {...single(ids.indexOf(id)),max:ids.length,type:'home',id,ids,skill:['产卵环境','共生关系','栖息与行为','取食环境','幼体栖息地'][id],goal:a[0]+a[2],instruction:'观察环境，帮它找到合适的地方',idea:a[5],tip:a[5]};
      }
      case 1:{
        const butterfly=!!int(0,1);
        const entries=butterfly?['eggs','caterpillar','pupa','butterfly']:['spawn','tadpole','froglet','frog'];
        return {...ordered(c,entries),type:'order',skill:butterfly?'昆虫变态':'两栖类发育',goal:butterfly?'拼出蝴蝶的一生':'拼出青蛙的一生',instruction:'从卵开始点，点已选的可以退回',idea:butterfly?'蝴蝶经历卵、幼虫、蛹和成虫四个阶段':'青蛙从蝌蚪发育成有四肢的成体'};
      }
      case 2:{
        const total=[6,9,12][d],answer=mix(array(total)).slice(0,1+d),palette=int(0,2);
        const cards=array(total).map(i=>[int(-45,45),int(0,3)]);
        return {kind:'hunt',type:'hide',answer,palette,cards,start:[],skill:'保护色',goal:'找出藏起来的飞蛾',instruction:`找齐 ${answer.length} 只 · 注意左右对称的翅膀`,idea:'体色接近周围环境，能减少被发现的机会',tip:'找找触角和两边翅膀正中的身体'};
      }
      default:{
        const id=int(0,3),ids=indexed(c,array(4),id,d===0?2:d===1?3:4);
        return {...single(ids.indexOf(id)),max:ids.length,type:'beak',id,ids,skill:'鸟喙与取食',goal:beaks[id][0],instruction:'挑一张最合适的鸟喙',idea:beaks[id][4],tip:beaks[id][4]};
      }
    }
  }
  function wildView(q,b){
    if(q.type==='order')return orders(q,b);
    if(q.type==='home'){
      const a=habitat[q.id];
      return wrap(hero(a[1].startsWith('<')?a[1]:img(a[1]),a[0])+
        onBoard(q,b,q.ids.map(i=>[habitat[i][4],habitat[i][3]]),'li-place'),'li-green');
    }
    if(q.type==='hide'){
      const [bg,dark,light]=mothPalette[q.palette];
      return wrap(`<div class="li-hide" style="--cols:${q.cards.length===12?4:3};--rows:${q.cards.length===6?2:3};--base:${bg}">${q.cards.map(([ang,side],i)=>{
        const shape=q.answer.includes(i)?insect(bg,light):map(2,j=>at(path('M-1 0Q-38-7-40-34Q-13-40-1 0',bg,dark,2)+line('M0 0L-28-27M-30-14L-15-13',dark,1.7)+dot(-19,-14,4,light),0,0,1,j?side*18+134:0));
        const bark=map(8,j=>line(`M${-60+j*22+side} 100l55-109`,j%3?dark:light,2+j%3))+map(6,j=>dot(10+j*16,(j*13+side*13)%85,3,dark));
        return put(i,el(bark+at(shape,50,52,.95,ang))+(b.includes(i)?mark('✓'):''),b.includes(i),'li-leaf',`aria-label="观察第${i+1}格"`);
      }).join('')}</div>`);
    }
    return wrap(hero(el(beaks[q.id][3]),'选合适的喙')+onBoard(q,b,q.ids.map(i=>[beakCard(i),beaks[i][1]]),'li-beaks'),'li-green');
  }
  const greenCell=path('M24 14Q14 16 13 35V121Q13 148 30 148H168Q188 148 188 125V35Q188 14 165 14Z','#b0dd88','#1a7f65',12)+path('M30 19Q20 21 20 34V119Q20 142 35 142H163Q181 142 181 123V31Q181 20 167 20Z','#eff2aa','#9cc374',3)
    +path('M75 40Q102 27 138 39Q168 49 154 83Q156 112 120 119Q85 130 71 115Q52 99 66 74Z','#75d4e4','#2799a6',3)
    +oval(120,55,18,6,'#a8e9ea')+dot(47,86,21,'#9d6bbd')+dot(49,85,16,'#c496da')+dot(44,90,8,'#72569a')
    +[[46,40,35],[85,30,-12],[149,35,18],[166,83,95],[151,122,-25],[86,128,10],[49,122,30]].map(([x,y,a])=>at(oval(0,0,15,8,'#438047')+oval(0,0,12,6,'#76ba3c')+line('M-7 0h14M-7-3h9M-5 3h10','#357b35',1.6),x,y,1,a)).join('');
  const cellFacts=[
    ['细胞壁',51,13,'找最外层的硬壁','植物细胞的细胞壁能保护和支撑细胞','沿轮廓找最外面的深绿色边框'],
    ['细胞核',47,86,'找储存遗传信息的核','细胞核保存大部分遗传信息','紫色结构里还有一个小圆点'],
    ['大液泡',110,83,'找最大的储液空间','成熟植物细胞的大液泡中有细胞液','找装着细胞液的大囊'],
    ['叶绿体',151,122,'找光合作用的场所','叶肉细胞的叶绿体能利用光能制造有机物','找内部有纹路的绿色小体']
  ];
  const pollen=dot(0,0,7.4,'#ed9a2f')+map(10,i=>at(dot(0,-7,1.35,'#e6b349'),0,0,1,36*i))+dot(-.7,-1.4,5.7,'#ffdb77')+dot(-2,-2,1.2,'#fff8b8')+dot(2,0,1,'#cd731c')+dot(-1,2,.7,'#d08026');
  const hex=(x,y,z,c)=>at(path('M0-10L8.66-5V5L0 10L-8.66 5V-5Z',c,'#ffda76',2.1),x,y,z);
  const leafTexture=line('M50-1V104','#ebedaa',3.5)+map(4,i=>at(line('M3-16L50 11L97-16M21-6L20-23M78-6L80-24','#daed9c',2.5),0,i*25+10));
  const featherTexture=line('M40-1L55 104','#fff8c7',4)+map(18,i=>at(line(`M${i} -8L${40+i*1.05} 30L98 2`,'#d3e9eb',2.5),0,6*i-19));
  const feather=path('M17 85Q-1 41 67 10L83 6Q88 58 18 85','#7cbde0','#326c8a',2)+line('M11 96Q37 47 75 13','#fff9d9',4)+map(7,i=>at(line('M-11-13L0 0L21-3','#397792',1.7),19+i*8,82-10*i));
  const comb=map(8,j=>map(8,i=>hex(i*17.32+j%2*8.66,j*15,1,(i+j)%2?'#ae6d27':'#a06722')));
  const mesh=map(6,j=>line(`M0 ${j*18+6}H103`,'#127789',13))+map(6,i=>line(`M${i*18+6} 0V104`,'#f18651',13))+map(6,j=>map(3,i=>line(`M${i*36+(j%2)*18-2} ${j*18+6}h16`,'#1c8996',13)));
  const net=map(10,i=>at(line('M0 0V-67','#fffde0',1.9),50,50,1,i*36))+map(6,j=>map(10,i=>at(line('M0-10Q2-6 5.88-8.09','#e1fefe',.7/(1+j)**.4),50,50,1+j,36*i)));
  const motifs=[
    ['叶片','#52a85c',leafTexture,at(leaf,12,86,3,-24),'叶脉分支','叶脉常从粗主脉分出许多细脉','一条主脉分出多层细脉'],
    ['羽毛','#4583b6',featherTexture,feather,'羽毛结构','鸟的许多羽毛有一根羽轴和细密的羽枝','一条羽轴两旁排着整齐的细羽枝'],
    ['蜂巢','#f6af46',comb,at(comb,6,8,.68),'蜂房形状','蜜蜂的许多蜂房开口近似六边形','数数每间小房子的边'],
    ['布料','#fffbdf',mesh,at(tr(mesh,'rotate(-16,50,50)'),8,11,.8),'编织结构','平纹布的经线与纬线一上一下地交织','看两组线如何垂直交错'],
    ['蛛网','#345779',net,dot(50,50,49,'#28768a')+at(net,13,13,.74),'蛛网形状','圆网蛛的网有辐射状的丝和螺旋状的丝','找从中心向外伸展的线']
  ];
  function micro(c){
    const {n,d,mix,int,g}=c;
    switch(n%4){
      case 0:{
        const opts=[['2 倍','3 倍','5 倍'],['甲','乙','丙'],['向左','居中','向右']].slice(0,d===2?3:2);
        const zoom=c.pick([0,2]),focus=int(0,2),answer=[zoom,focus,1].slice(0,opts.length);
        const state=tune(c,opts,answer);
        if(d===0){state.start[0]=1;state.start[1]=focus}
        return {...state,zoom,focus,type:'zoom',skill:'倍率与视野',goal:zoom===0?'拍清全部七粒花粉':'只拍清正中一粒花粉',instruction:'点按钮调清晰，花粉群中心对准靶心',idea:'同一镜筒下，倍率越大能看到的范围越小',tips:[zoom?'试试放大，让外圈移出视野':'调小倍率，看看外面还有几粒','换一档对焦，让边缘更清晰','让中间的花粉落在靶心']};
      }
      case 1:{
        const id=int(0,3),[name,x,y,goal,idea,tip]=cellFacts[id];
        return {...single(id),max:4,type:'cell',skill:name+'功能',goal,instruction:'这是叶肉细胞 · 点编号观察',tip,idea};
      }
      case 2:{
        const alt=d===0?2:3,design=int(0,alt-1);
        const answer=array(5).map(()=>design);
        const wrong=mix([0,1,2,3,4]).slice(0,d===0?1:d===1?int(2,3):int(3,5));
        const start=answer.map((v,i)=>wrong.includes(i)?(v+int(1,alt-1))%alt:v);
        return {type:'snow',skill:'六重对称',kind:'turn',opts:answer.map(()=>array(alt)),start,answer,design,goal:'补成六重对称的雪晶',
          instruction:'比照金色冰枝 · 点圆圈换形状',idea:'有些雪晶有六条形状相近的冰枝',tips:answer.map((_,i)=>`从上方顺时针数，调整第 ${i+1} 个圆圈`)};
      }
      default:{
        const id=int(0,motifs.length-1),ids=indexed(c,array(motifs.length),id,d===0?2:3+d-1);
        return {...single(ids.indexOf(id)),max:ids.length,type:'texture',id,ids,skill:motifs[id][4],goal:'这是谁的放大图',instruction:'看看纹理，选出下方的原物',idea:motifs[id][5],tip:motifs[id][6]};
      }
    }
  }
  const arm=(x,col)=>{
    const s=[[-19,-28],[-13,-21,-29],[-22]][x];
    return line('M0 0V-34',col,3)+s.map(y=>line(`M-6 ${y-5}L0 ${y}L6 ${y-5}`,col,2)).join('')+dot(0,-35,2,col);
  };
  function microView(q,b){
    if(q.type==='cell')return spots(q,b,greenCell,cellFacts);
    if(q.type==='zoom'){
      const scale=[1,1.5,2.5][b[0]],off=((b[2]??1)-1)*13;
      const image=at(pollen+map(6,i=>at(at(pollen,0,-31),0,0,1,60*i)),50+off,50,scale);
      return wrap(`<div class="li-drawing"><div class="li-glass"><div style="filter:blur(${Math.abs(q.focus-b[1])*2}px)">${el(image)}</div><i></i></div></div>`+cycles(q,b,['倍率','对焦','移片']),'li-lens');
    }
    if(q.type==='snow'){
      const circles=b.map((_,i)=>{
        const a=(i+1)*Math.PI/3;
        return put(i,'↻',false,'li-target',`style="left:${50+40*Math.sin(a)}%;top:${50-40*Math.cos(a)}%" aria-label="调整第${i+1}根冰枝"`);
      }).join('');
      const crystal=at(arm(q.design,'#ffdc74')+map(5,i=>at(arm(b[i],'#b5f3ff'),0,0,1,60*(i+1)))+dot(0,0,4,'#fff'),50,50,.9);
      return wrap(`<div class="li-snow">${el(crystal+dot(50,10,3.5,'#ffdc74'))}${circles}</div>`,'li-lens');
    }
    const m=motifs[q.id];
    return wrap(`<div class="li-drawing"><div class="li-glass" style="background:${m[1]}">${el(m[2])}</div></div>`+
      onBoard(q,b,q.ids.map(i=>[el(motifs[i][3]),motifs[i][0]]),'li-texture'),'li-lens');
  }
  function register(id,info,gen,html){
    const [name,brief,skill,scene,win,test]=info;
    modes[id]={name,brief,skill,scene,win,test,make(c){
      const q=gen(c);q.key=stamp([id,q.type,q.skill,q.start,q.answer,q.ids,q.cards,q.tasks,q.counts,q.palette]);return q;
    },apply,check,clue,error,html,solve};
  }
  register('garden',['海岛花园','育种子，送花粉','植物与生长','reef','开花啦！','观察结果'],garden,gardenView);
  register('body',['人体探险','调呼吸，数心跳','身体与感官','radio','找对啦！','检查发现'],body,bodyView);
  register('wild',['动物栖息地','找藏身处，认鸟喙','环境与适应','reef','发现啦！','观察结果'],wild,wildView);
  register('micro',['微观观察站','转镜头，拼雪晶','结构与观察','radio','看清啦！','确认观察'],micro,microView);

})();
