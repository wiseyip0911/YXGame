(()=>{
  'use strict';
  const {modes,button,stamp,array}=Science;
  const names=['新月','蛾眉月','上弦月','盈凸月','满月','亏凸月','下弦月','残月'];
  const idx=x=>(x+32)%8;
  const phases=['看不见亮面','右侧亮一弯','右半边亮','右侧亮大半','整个圆面亮','左侧亮大半','左半边亮','左侧亮一弯'];
  function make(c){
    const {l,pick,n,mix}=c;
    const count=l===0?4:8;
    const choices=array(count).map(i=>i*8/count);
    const a=pick(choices),b=pick(choices.filter(i=>i!==a));
    const shift=l<9?0:pick(l<13?[2,-2]:l<16?[1,2,-1,-2,4]:[1,2,3,4,5,6,-1,-2,-3,-4,-5,-6]);
    const target=idx(a+shift),words=l<4?0:l<7||n%2?1:2;
    const goal=shift?`找今天 · ${Math.abs(shift)} 格${shift>0?'后':'前'}是${names[target]}`:words===0?'找到相同的月亮':words===1?`找到${names[target]}`:`找出${phases[target]}的月亮`;
    return {goal,words,choices,target,shift,start:[b],answer:[a],key:stamp([a,shift,words,b]),
      instruction:shift?'逆时针是未来 · 月相约 29.5 天一轮':l<4?'点一颗小月亮，和样子对一对':'点外圈换位置 · 在中心看月相',
      skill:shift?'月相推演':l<4?'圆缺观察':'日地月位置',
      idea:shift?`今天是${names[a]}，${Math.abs(shift)}格${shift>0?'后':'前'}是${names[target]}`:`${names[a]} · ${phases[a]}（北半球示意）`};
  }
  function apply(q,b,k){
    const j=q.choices.indexOf(b[0]);
    const next=k==='next'?q.choices[(j+1)%q.choices.length]:k==='prev'?q.choices.at(j-1):+k;
    if(q.choices.includes(next))return [next];
  }
  const check=(q,b)=>idx(b[0]+q.shift)===q.target;
  const solve=(q,b)=>check(q,b)?[]:[String(q.answer[0])];
  function clue(q,b){
    if(check(q,b))return '位置对啦，确认一下';
    if(q.shift)return `从${names[q.target]}${q.shift>0?'顺':'逆'}时针数 ${Math.abs(q.shift)} 格`;
    return `${names[q.target]} · ${phases[q.target]}，试试${idx(q.target-b[0])>4?'顺':'逆'}时针转`;
  }
  function error(q,b){
    if(q.shift)return `从这里推算是${names[idx(b[0]+q.shift)]}，再转一转`;
    return `现在是${names[b[0]]} · ${phases[b[0]]}`;
  }
  function disc(i){
    const c=Math.cos(i*Math.PI/4);
    const points=[];
    for(let j=0;j<=40;j++){
      const theta=j*Math.PI/40;
      points.push([Math.sin(theta)*48,-Math.cos(theta)*48]);
    }
    const edge=points.map(([x,y])=>[x*c,y]).reverse();
    return `<svg viewBox="-52 -52 104 104" class="luna"><circle r="49" fill="#213857" stroke="#9ebed5" stroke-width="2"/>${i===0?'':`<polygon transform="scale(${i<=4?1:-1} 1)" fill="#fff6c3" points="${points.concat(edge).map(p=>p.map(x=>x.toFixed(2)).join(',')).join(' ')}"/>`}</svg>`;
  }
  const locate=i=>`left:${50+39*Math.cos(Math.PI*i/4)}%;top:${50-39*Math.sin(Math.PI*i/4)}%`;
  function html(q,b){
    const low=q.g===1||!q.words,showName=q.g<=2||q.shift;
    return `<div class="planetarium ${low?'match':''}">
      <div class="orbit">
        <div class="orbit-ring"></div>
        ${low?'':`<div class="sunline">← 阳光</div><b class="orbit-arrow">↶</b>`}
        ${q.choices.map(i=>button(i,low?disc(i):`<i class="satellite"></i>`,'orb',`style="${locate(i)}" aria-label="第${q.choices.indexOf(i)+1}个位置" aria-pressed="${i===b[0]}"`)).join('')}
        <div class="earth-view">${low?`<b>找这个</b>${disc(q.target)}`:`<b>地球上看</b>${disc(b[0])}<span>${showName?names[b[0]]:'北半球'}</span>`}</div>
      </div>
      <div class="turnmoon">${button('prev','↷ 顺时针','tide-turn')}<strong>${low?'对一对':'选位置'}</strong>${button('next','逆时针 ↶','tide-turn')}</div>
    </div>`;
  }
  Object.assign(modes.moon,{make,apply,check,solve,clue,error,html,disc,names});
})();
