(()=>{
  'use strict';
  const {modes,array,button,stamp}=Science;
  const repeat=(n,fn)=>array(n).map(fn).join('');
  const svg=(body,view='0 0 100 100',attr='')=>`<svg aria-hidden="true" viewBox="${view}" ${attr}>${body}</svg>`;
  const path=(d,fill,stroke='none',w=1)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const line=(d,stroke,w=1)=>path(d,'none',stroke,w);
  const oval=(x,y,rx,ry,fill)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}"/>`;
  const dot=(x,y,r,fill)=>oval(x,y,r,r,fill);
  const group=(transform,body)=>`<g transform="${transform}">${body}</g>`;
  const at=(x,y,scale,body,deg=0)=>group(`translate(${x} ${y}) rotate(${deg}) scale(${scale})`,body);

  // The illustrated fish are a field guide to visible traits, not a key to species.
  const traits=[['圆身','长身','菱形身'],['斑点','条纹'],['扇尾','叉尾']];
  const palette=[
    ['#fd9a46','#c34c27','#ffdf74'],['#34d0a9','#066c7c','#a3f468'],
    ['#ffe056','#df7b1d','#fff49d'],['#bc9bf7','#633292','#fcadd9'],
    ['#fb8079','#b22c52','#ffa95c'],['#52ceee','#2766a2','#8ef8fb']
  ];
  const bodies=['M12 39C12 3 59 1 74 36L74 44C58 80 12 76 12 39Z','M4 40Q27 13 76 36V44Q29 67 4 40Z','M10 40Q26 31 41 6Q53 24 75 35L75 45Q56 56 46 74Q32 49 10 40Z'];
  const tails=['M69 40Q81 20 93 20Q104 40 93 60Q80 59 69 40Z','M69 40Q81 21 98 17L86 40L98 63Q81 59 69 40Z'];
  const glyph=(t,v)=>{
    const mark=t===0?path(bodies[v],'#f5ffff'):t===2?path(tails[v],'#f5ffff'):
      v?line('M30 20L26 60M52 20L48 60M74 20L70 60','#f5ffff',11):
      dot(34,50,10,'#f5ffff')+dot(50,25,10,'#f5ffff')+dot(66,50,10,'#f5ffff');
    return svg(mark,['3 0 80 80','15 5 70 70','57 10 60 60'][t]);
  };
  function fish([shape,pattern,tail,color,side]){
    const [base,shade,hi]=palette[color],ink='#10354b';
    const top=shape===1?28:shape===0?14:13;
    const eye=shape===1?20:27;
    const markings=pattern?
      line(shape===1?'M36 28L33 52M49 29L46 52M62 32L59 49':shape===2?'M35 23L31 49M48 18L43 61M60 31L57 55':'M37 14L31 63M51 16L45 64M64 27L60 55',shade,7)+
      line(shape===1?'M36 28L33 52M49 29L46 52M62 32L59 49':shape===2?'M35 23L31 49M48 18L43 61M60 31L57 55':'M37 14L31 63M51 16L45 64M64 27L60 55','#fff8dd',4.9):
      [[39,shape===1?36:28],[48,shape===1?45:49],[57,shape===1?36:35]].map(([x,y])=>dot(x,y,6,shade)+dot(x,y,4.4,'#fff9de')).join('');
    const drawing=
      path(tails[tail],hi,ink,2.5)+line('M74 38L88 29M74 42L88 51',shade,2.5)+
      (shape===2?'':path(`M30 ${top+8}Q41 ${top-12} 57 ${top-7}L62 ${top+12}Z`,hi,ink,2))+
      path(bodies[shape],base,ink,2.6)+
      line(shape===1?'M21 33Q28 29 38 29':shape===2?'M19 38L33 26':'M21 27Q25 18 36 16','#fff6b6',3.4)+
      line(shape===1?'M22 47Q36 54 62 46':shape===2?'M36 55L46 66L57 54':'M22 53Q42 73 63 51',shade,5)+
      markings+
      dot(eye,38,7.8,ink)+dot(eye-.8,37.3,6.7,'#fff')+dot(eye-2,38,4.6,ink)+dot(eye-.5,36,1.8,'#fff')+
      line(`M${eye-12} 44q3 3 7 0`,ink,1.8);
    return svg(side?group('translate(102 0) scale(-1 1)',drawing):drawing,'0 0 102 80');
  }
  const kelp=(tone,edge)=>repeat(6,i=>at(0,0,.57+i%3*.14,
    path('M0 0Q-16 -21 -9 -42T0 -89Q16 -73 9 -54T0 0',tone,edge,2)+line('M0 -8Q-6 -26 1 -60',edge,2),i*19-48));
  const coral=(a,b)=>['M0 0L-2 -44L8 -53V-63M0 -22L18 -36L21 -48M17 -36L31 -38M-1 -14L-22 -28V-51M-21 -38L-33 -49M-2 -43L-10 -55M0 -8L22 -16L33 -26'].map(d=>line(d,a,10)+line(d,b,6)).join('');
  function lagoon(t){
    const left=kelp('#149680','#66d5a3'),right=coral('#b6484a','#fa9863');
    const bed=`<defs><linearGradient id="wb-water" x2="0" y2="1">
      <stop stop-color="#64e8d9"/><stop offset=".48" stop-color="#1aa2b4"/><stop offset="1" stop-color="#005a77"/>
      </linearGradient></defs>`+
      path('M0 0H300V360H0Z','url(#wb-water)')+
      path('M43 0H69L0 238V120ZM88 0H145L16 324H0ZM242 0H261L122 319Z','#dbffff31')+
      repeat(30,i=>dot((83*i+13)%300,13+i*137%307,i%4===0?3:1.4,'#cdfffa7a'))+
      repeat(4,i=>line(`M-4 ${i*8}q20 -7 42 0t42 0t42 0t42 0t42 0t42 0t58 0`,'#f6fff947',3))+
      at(24,228,1.22,kelp('#178d92','#2da7a0'))+at(275,220,1.4,kelp('#157f93','#35adaa'))+
      path('M0 226Q43 210 98 250T192 252T300 230V360H0Z','#226985')+
      path('M0 280Q40 264 121 288T300 269V360H0Z','#2f94a0')+
      path('M0 302Q98 330 201 306T300 300V360H0Z','#ecc995')+
      path('M0 322Q170 351 300 309V360H0Z','#ffe3a8')+
      repeat(40,i=>oval(i*53%300,326+i*17%32,1.5+i%3,.9,'#94705a63'))+
      at(36,287,1.55,t%2?right:left)+at(0,338,1.86,t%2?left:right)+
      at(269,304,1.6,t%2?left:right)+at(300,333,1.46,t%2?right:left)+
      repeat(6,i=>oval(i%2?278-i*6:12+i*10,316+i*5,16,9,['#5e7b88','#395c6a','#92a98d'][i%3]))+
      at(130,361,.53,left)+at(162,362,.46,right)+at(210,356,.3,left);
    return svg(bed,'0 0 300 360','class="wb-bg" preserveAspectRatio="none"');
  }
  function makeSafari(c){
    const phase=c.n%4, n=[6,9,12][c.d], need=c.d+1;
    const keys=[[0],[1],[2],c.pick([[0,1],[1,2],[0,2]])][phase];
    if(c.d===2)keys.push(c.pick([0,1,2].filter(k=>!keys.includes(k))));
    const pick=()=>traits.map(t=>c.int(0,t.length-1));
    const target=pick(), goal=keys.map(k=>traits[k][target[k]]).join('、');
    const subjects=c.mix(array(n).map(i=>{
      const a=pick();
      // Ensure every decoy differs on a visible trait, some on just one.
      if(i<need||i%2===0)for(const k of keys)a[k]=target[k];
      if(i>=need){
        const k=keys[i%keys.length];a[k]=(target[k]+c.int(1,traits[k].length-1))%traits[k].length;
      }
      return [...a,c.int(0,5),c.int(0,1)];
    }));
    const answer=array(n).filter(i=>keys.every(k=>subjects[i][k]===target[k]));
    return {key:stamp([keys,target,subjects]),phase,subjects,keys,target,answer,start:[],
      goal:'拍下'+goal+'的鱼',instruction:`点鱼抓拍 · 拍满 ${need} 条自动看照片`,
      skill:['体形观察','体表花纹','尾鳍轮廓','多特征筛选'][phase],
      idea:['体形可以用轮廓来比较，游动方向不影响体形','斑点是分开的，条纹会连成一道道线','鱼尾末端向里分出两个尖角的是叉尾','观察多个特征，能把相似的鱼区分开'][phase]};
  }
  const inFrame=(q,b)=>b.length===q.answer.length&&q.answer.every(x=>b.includes(x));
  const clueFish=(q,b)=>{
    const missing=q.answer.find(i=>!b.includes(i));
    if(missing===undefined)return '这些鱼都符合线索，拍好啦';
    const f=q.subjects[missing],k=q.keys.find(k=>b.some(i=>q.subjects[i][k]!==f[k]))??q.keys[0];
    return [ ['找鼓成圆球的身体','找细长的身体','找上下都有尖角的身体'],
      ['找分开的白点','找一道道白线'],['尾巴外沿是圆弧','尾巴外沿有深深的缺口'] ][k][f[k]];
  };
  modes.safari={
    name:'礁湖快照',brief:'看花纹，抓拍小鱼',skill:'形态观察',scene:'fish',win:'拍到了！',test:'查看照片',
    make:makeSafari,check:inFrame,clue:clueFish,
    apply(q,b,k){
      if(k==='retake')return b.filter(i=>q.answer.includes(i));
      if(!/^\d+$/.test(k)||!q.subjects[+k])return;
      const i=+k;
      if(b.includes(i))return b.filter(x=>x!==i);
      if(b.length===q.answer.length)b.splice(b.findIndex(v=>!q.answer.includes(v)),1);
      return [...b,i];
    },
    auto(q,b){return b.length===q.answer.length},
    action(q,b,note){
      if(b.length<q.answer.length)return {label:`还要拍 ${q.answer.length-b.length} 条`,disabled:true};
      if(note==='retry'&&!inFrame(q,b))return {label:'重拍红框',key:'retake'};
      return {label:'查看照片'};
    },
    solve(q,b){return [...b.filter(x=>!q.answer.includes(x)),...q.answer.filter(x=>!b.includes(x))].map(String)},
    error(q,b){
      if(b.some(i=>!q.answer.includes(i)))return '红框拍错啦，点另一条鱼替换';
      return `再拍 ${q.answer.length-b.length} 条符合线索的鱼`;
    },
    html(q,b){
      const view=q.subjects.map((f,i)=>{
        const hit=b.includes(i);
        const label=traits.map((v,k)=>v[f[k]]).join('、');
        return button(i,fish(f)+(hit?'<i></i>':''),'wb-fish'+(hit&&!q.answer.includes(i)?' wb-miss':''),
          `aria-label="第${i+1}条，${label}" aria-pressed="${hit}" style="--offset:${(i+f[3])%5-2};--lag:-${i*.53}s"`);
      }).join('');
      const album=q.answer.map((_,i)=>`<i>${b[i]==null?'':fish(q.subjects[b[i]])}</i>`).join('');
      return `<div class="wb-scope">
        <div class="wb-film"><span>${q.keys.map(k=>glyph(k,q.target[k])).join('')}</span>
          <div>${album}</div><strong>${b.length} / ${q.answer.length}</strong></div>
        <div class="wb-lens wb-lens-${q.subjects.length}">${lagoon(q.phase)}${view}</div></div>`;
    }
  };

  // In this puzzle the bee carries one kind of pollen at a time. A leaf is
  // just a landing pad. Each species must be visited in one uninterrupted run.
  const flowers=['粉花','黄花','蓝花'],leaf=3;
  const nextTo=(cols,a,b)=>Math.abs(a%cols-b%cols)+Math.abs(Math.floor(a/cols)-Math.floor(b/cols))===1;
  const neighbors=(cols,size,i)=>[i-cols,i+1,i+cols,i-1].filter(j=>j>=0&&j<size&&nextTo(cols,i,j));
  function buildTrack(c,cols,rows,steps){
    function extend(path){
      if(path.length===steps)return path;
      for(const i of c.mix(neighbors(cols,cols*rows,path.at(-1)))){
        if(path.includes(i))continue;
        const route=extend([...path,i]);if(route)return route;
      }
    }
    for(const i of c.mix(array(cols*rows))){
      const route=extend([i]);if(route)return route;
    }
  }
  function makeBloom(c){
    const phase=c.n%4;
    const sizes=[[[3],[2,2],[2,2],[2,2,2]],[[5],[3,3],[3,3],[2,3,2]],[[8],[4,4],[4,4],[3,3,4]]][c.d][phase];
    const kinds=c.mix([0,1,2]).slice(0,sizes.length),count=sizes.reduce((x,y)=>x+y,0);
    const order=sizes.flatMap((n,k)=>Array(n).fill(kinds[k]));
    if(phase>=2){
      const stops=c.mix(array(count-1).filter(i=>order[i]===order[i+1])).slice(0,phase===3&&c.d>0?2:1);
      for(const i of stops.sort((a,b)=>b-a))order.splice(i+1,0,leaf);
    }
    const cols=c.d===2?4:3,rows=c.d===2?4:3;
    const answer=buildTrack(c,cols,rows,order.length),cells=Array(cols*rows).fill(-1);
    answer.forEach((i,j)=>cells[i]=order[j]);
    return {key:stamp([cells,answer[0]]),cells,cols,rows,start:[answer[0]],answer,phase,kinds,count,
      goal:phase===0?'一笔访遍所有花':`一笔传递 ${kinds.length} 种花粉`,
      instruction:phase===0?'从蜜蜂出发，沿线滑过每朵花':phase===1?'同种花连着走，点过的花能退回':'同种花连着走，踩叶子不换花粉',
      skill:['访花路线','同种传粉','花粉携带','连续访花策略'][phase],
      idea:['蜜蜂访花时，身上能沾到花粉','花粉传到同种花的柱头上，才有机会结籽','蜜蜂可以带着花粉飞到另一朵花','连续访问同种花，能帮助同种花之间传粉'][phase]};
  }
  const species=(q,b)=>b.map(i=>q.cells[i]).filter(x=>x!==leaf);
  function brokenGroup(q,b){
    const order=species(q,b);
    return order.find((k,j)=>j&&order[j-1]!==k&&order.indexOf(k)<j);
  }
  function validPath(q,b){
    return b.length>0&&b[0]===q.start[0]&&b.every((i,j)=>
      Number.isInteger(i)&&q.cells[i]>=0&&b.indexOf(i)===j&&(!j||nextTo(q.cols,b[j-1],i)));
  }
  function pollinated(q,b){
    return validPath(q,b)&&species(q,b).length===q.count&&brokenGroup(q,b)==null;
  }
  function blossomMove(q,b,k){
    if(k==='undo')return b.length>1?b.slice(0,-1):b;
    if(String(k).startsWith('trail-')){
      const steps=k.slice(6).split('.').map(Number);
      if(validPath(q,steps))return steps;
      return;
    }
    if(!/^\d+$/.test(k)||!(q.cells[+k]>=0))return;
    if(b.includes(+k))return b.slice(0,b.indexOf(+k)+1);
    if(nextTo(q.cols,b.at(-1),+k))return [...b,+k];
  }
  function extendTrail(q,b){
    if(brokenGroup(q,b)!=null)return;
    if(pollinated(q,b))return b;
    for(const j of neighbors(q.cols,q.cells.length,b.at(-1))){
      if(b.includes(j)||q.cells[j]<0)continue;
      const path=extendTrail(q,[...b,j]);if(path)return path;
    }
  }
  function flowerClue(q,b){
    const path=extendTrail(q,b);
    if(!path)return '这条路走不通，点退一步再换条路';
    if(path.length===b.length)return '花都走完啦，看看传粉成果';
    const dir=path[b.length]-b.at(-1);
    return '从蜜蜂往'+(dir===1?'右':dir===-1?'左':dir>1?'下':'上')+'走一步，再找同种花';
  }
  const flowerPalette=[['#fff6ea','#ff8ba0','#bf3268'],['#fffdb3','#ffc32d','#ce600e'],['#aeffff','#63c1fb','#315ba7']];
  function flower(kind){
    const [high,mid,shade]=flowerPalette[kind],n=[5,8,4][kind];
    const petals=repeat(n,i=>at(0,0,1,
      path(['M0 0C-38 -27 -20 -53 0 -40C20 -53 38 -27 0 0','M0 0C-16 -9 -15 -42 0 -48C15 -42 16 -9 0 0','M0 0C-38 -14 -32 -49 0 -44C32 -49 38 -14 0 0'][kind],mid,shade,2.4)+
      line(kind===1?'M-5 -27L-2 -37':'M-14 -24Q-15 -33 -8 -35',high,4)+
      line('M0 -8V-21',shade,2.5),360*i/n));
    return svg(group('translate(50 50)',petals+
      dot(0,0,17,'#884219')+dot(0,0,14,'#ffb91d')+dot(-1,-2,11,'#fff38d')+
      repeat(5,i=>at(0,0,1,dot(0,7,2.4,'#c37418'),i*72))+dot(0,0,2.6,'#f59e0b')));
  }
  const pad=svg(path('M41 51L17 21A41 41 0 1 0 43 10Z','#8acc49','#12684e',3)+
    path('M49 50L48 15Q83 19 84 49Z','#c6ed77')+
    repeat(6,i=>at(49,51,1,line('M0 0V30','#4e9e47',3),i*49-90)));
  const bee=svg(
    path('M50 44C27 40 16 9 31 6S61 21 50 44M55 40C58 9 84 4 88 21S77 42 55 40','#e0fffa','#073f54',3)+
    path('M80 56L98 46L88 63Z','#472518')+
    oval(59,55,32,24,'#452823')+oval(58,54,29,21,'#ffca33')+
    line('M55 36Q66 51 60 74M71 37Q82 52 77 68','#492921',8)+
    line('M21 42Q21 28 10 29M31 43Q36 30 31 27','#371922',3)+dot(9,29,4,'#371922')+dot(31,26,4,'#371922')+
    dot(28,60,22,'#412521')+dot(28,60,19,'#ffdd6d')+dot(20,59,4,'#301e20')+dot(35,59,4,'#301e20')+
    line('M23 66Q27 72 32 66','#301e20',2.5)+dot(15,65,3,'#fa866d')+dot(39,65,3,'#fa866d')+
    dot(60,74,9,'#ffdd63')+dot(58,72,5,'#fff49c'));
  const center=(q,i)=>[i%q.cols*100+50,Math.floor(i/q.cols)*100+50];
  const flight=(q,b)=>b.map((i,j)=>(j?'L':'M')+center(q,i).join(' ')).join('');
  function bloomMap(q,b){
    const box=`0 0 ${100*q.cols} ${100*q.rows}`,attr='class="wb-bg" preserveAspectRatio="none"';
    const lines=q.cells.map((v,i)=>v<0?'':neighbors(q.cols,q.cells.length,i).filter(j=>j>i&&q.cells[j]>=0)
      .map(j=>line(flight(q,[i,j]),'#acf5bd',3.5)).join('')).join('');
    const nodes=q.cells.map((v,i)=>{
      if(v<0)return '<div class="wb-pond"></div>';
      const label=(i===b[0]?'起点，':'')+(v===leaf?'荷叶':flowers[v]);
      return button(i,(v===leaf?pad:flower(v))+'<i>✓</i>','wb-flower',
        `aria-label="第${Math.floor(i/q.cols)+1}行第${i%q.cols+1}列，${label}" aria-pressed="${b.includes(i)}"`);
    }).join('');
    const board=svg(lines+`<path class="wb-trace" d="${flight(q,b)}"/>`,box,attr);
    const order=species(q,b);
    const badges=q.kinds.slice().sort().map(k=>
      `<span>${flower(k)}<b data-kind="${k}">${order.filter(x=>x===k).length}/${q.cells.filter(x=>x===k).length}</b></span>`).join('');
    const [x,y]=center(q,b.at(-1));
    return `<div class="wb-garden"><div class="wb-toolbar">
      <div>${badges}</div>${button('undo','↶ 退一步','wb-undo',b.length===1?'disabled':'')}</div>
      <div class="wb-islet"><div class="wb-grid" style="--size:${q.cols}">
      ${board}${nodes}<div class="wb-bee" style="left:${x/q.cols}%;top:${y/q.rows}%">${bee}</div>
      <span class="wb-tip" role="status"></span></div></div></div>`;
  }
  // Keep pointer capture on one unchanging element throughout a stroke.
  // A single committed trail enters the same move log as the tap controls.
  function dragBee(field,q,b,change){
    const grid=field.querySelector('.wb-grid'),tip=grid.querySelector('.wb-tip');
    let stroke;
    // Avoid momentum suppression of the very next button tap after a fast stroke.
    grid.addEventListener('touchstart',e=>{if(e.cancelable)e.preventDefault()},{passive:false});
    function preview(steps){
      const [x,y]=center(q,steps.at(-1)),bee=grid.querySelector('.wb-bee');
      bee.style.left=x/q.cols+'%';bee.style.top=y/q.rows+'%';
      grid.querySelector('.wb-trace').setAttribute('d',flight(q,steps));
      grid.querySelectorAll('.wb-flower').forEach(el=>el.setAttribute('aria-pressed',String(steps.includes(+el.dataset.v))));
      const order=species(q,steps);
      field.querySelectorAll('[data-kind]').forEach(el=>{
        const k=+el.dataset.kind;
        el.textContent=order.filter(x=>x===k).length+'/'+q.cells.filter(x=>x===k).length;
      });
    }
    function visit(index){
      if(index===stroke.last||!(q.cells[index]>=0))return;
      stroke.last=index;
      const next=blossomMove(q,stroke.path,index);
      if(next){stroke.path=next;tip.textContent='';preview(next)}
      else tip.textContent='沿线走，先去旁边一格';
    }
    function move(e){
      if(!stroke||e.pointerId!==stroke.id)return;
      const {x,y,width,height}=stroke.box;
      const u=(e.clientX-x)*q.cols/width,v=(e.clientY-y)*q.rows/height;
      // Sample intermediate squares as well, so a fast swipe does not skip a flower.
      const [a,b]=stroke.point,steps=Math.max(1,Math.ceil(Math.hypot(u-a,v-b)*4));
      for(let t=1;t<=steps;t++){
        const x=a+(u-a)*t/steps,y=b+(v-b)*t/steps;
        if(x<0||y<0||x>=q.cols||y>=q.rows||Math.hypot(x%1-.5,y%1-.5)>.43)continue;
        visit(Math.floor(y)*q.cols+Math.floor(x));
      }
      stroke.point=[u,v];
    }
    grid.addEventListener('pointerdown',e=>{
      const el=e.target.closest('.wb-flower');
      if(!el||stroke||!e.isPrimary||e.button!==0)return;
      e.preventDefault();grid.setPointerCapture(e.pointerId);
      const index=+el.dataset.v;
      stroke={id:e.pointerId,path:b.slice(),box:grid.getBoundingClientRect(),point:center(q,index).map(x=>x/100)};
      visit(index);
    });
    grid.addEventListener('pointermove',move);
    grid.addEventListener('pointerup',e=>{
      if(!stroke||e.pointerId!==stroke.id)return;
      move(e);
      const key='trail-'+stroke.path.join('.');stroke=null;
      change(key);
    });
    grid.addEventListener('lostpointercapture',e=>{
      if(stroke?.id===e.pointerId){stroke=null;preview(b);tip.textContent=''}
    });
    // Prevent a synthetic click appending another step. Keyboard clicks have detail zero.
    grid.addEventListener('click',e=>{if(e.detail>0)e.stopPropagation()},true);
  }
  modes.bloom={
    name:'花粉接力',brief:'带蜜蜂，一笔传粉',skill:'访花与传粉',scene:'reef',win:'送到啦！',test:'检查花路',
    make:makeBloom,apply:blossomMove,check:pollinated,html:bloomMap,mount:dragBee,
    clue:flowerClue,
    solve(q,b){
      if(pollinated(q,b))return [];
      let prefix=1;
      while(prefix<b.length&&prefix<q.answer.length&&b[prefix]===q.answer[prefix])prefix++;
      return [...Array(b.length-prefix).fill('undo'),...q.answer.slice(prefix).map(String)];
    },
    error(q,b){
      const kind=brokenGroup(q,b);
      if(kind!=null)return flowers[kind]+'被分开啦，先走完同种花再换';
      if(!extendTrail(q,b))return '剩下的花走不到啦，退回去换条路';
      return `还有 ${q.count-species(q,b).length} 朵没去，沿线连起来`;
    }
  };
})();
