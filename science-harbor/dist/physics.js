(()=>{
  'use strict';
  const {modes,button,stamp,array,img}=Science;
  const names=['下沉','悬浮','上浮'];
  const forces=(q,b)=>[q.lift+b[1]*q.air,q.weight+b[0]*q.step];
  const delta=(q,b)=>{const [u,w]=forces(q,b);return u-w};
  const check=(q,b)=>q.strict?delta(q,b)===q.target:Math.sign(delta(q,b))===q.target;
  function make(c){
    const {l,int,pick,mix,n}=c;
    const high=l>=9,strict=l>=12||l>=7&&n%2===1;
    const step=l>=15?pick([2,3]):l>=6?2:1,air=l>=15?5:3;
    const cap=l<3?4:l<9?5:6;
    const base=int(3,5+l),weight=base+(high?int(1,5):0),lift=base+int(1,high?4:cap-1);
    const all=array(cap+1).flatMap(i=>array(high?4:1).map(j=>[i,j]));
    const q={weight,lift,cap,high,strict,air,step};
    let targets=[-1,0,1];
    if(strict)targets=targets.concat([-2,2]);
    const feasible=targets.filter(t=>all.some(b=>check({...q,target:t},b)));
    q.target=pick(feasible);
    const wins=mix(all.filter(b=>check(q,b)));
    const cost=b=>Math.min(...wins.map(([w,a])=>Math.abs(w-b[0])+Math.abs(a-b[1])));
    const far=mix(all).filter(b=>cost(b)>=(l<3?1:l<8?2:3)&&(!high||wins.every(w=>w[0]!==b[0]&&w[1]!==b[1])));
    const start=far[0]||mix(all).filter(b=>!check(q,b)).sort((a,b)=>cost(b)-cost(a))[0];
    const name=names[1+Math.sign(q.target)];
    const goal=strict&&q.target?`${q.target>0?'浮力':'重力'}比${q.target>0?'重力':'浮力'}大 ${Math.abs(q.target)} 格`:`让潜艇${name}`;
    return {...q,start,answer:wins[0],goal,skill:high?'排水体积':'浮沉条件',key:stamp([weight,lift,step,air,q.target,start]),
      instruction:high?'水舱调重量 · 气囊调排水体积':l<3?'看箭头 · 加水变重，排水变轻':'水下静止出发 · 调整水舱',
      idea:high&&n%2?'气囊鼓起，排开的水更多，浮力增大':q.target?'静止释放，'+(q.target>0?'浮力大就上浮':'重力大就下沉'):'水下静止时两力平衡，潜艇悬浮'};
  }
  function apply(q,b,k){
    if(!/^[01][+-]$/.test(k))return;
    const i=+k[0];b[i]+=k[1]==='+'?1:-1;
    if(b[i]>=0&&b[i]<=(i?q.high?3:0:q.cap))return b;
  }
  function solve(q,b){
    return b.flatMap((v,i)=>Array(Math.abs(q.answer[i]-v)).fill(i+(v>q.answer[i]?'-':'+')));
  }
  function clue(q,b){
    if(check(q,b))return '两根箭头已符合目标，放开试试';
    const k=solve(q,b)[0];
    return '试试'+({'0+':'进水，让重力变大','0-':'排水，让重力变小','1+':'鼓起气囊，增加浮力','1-':'收起气囊，减小浮力'})[k];
  }
  function error(q,b){
    const d=delta(q,b);
    return (d?`${d>0?'浮力':'重力'}大 ${Math.abs(d)} 格`:'两力一样大')+'，会'+names[1+Math.sign(d)]+' · 再调一调';
  }
  function html(q,b){
    const [u,w]=forces(q,b),dir=Math.sign(u-w);
    const ceiling=Math.max(q.lift+(q.high?3*q.air:0),q.weight+q.step*q.cap);
    function gauge(a,v){
      return `<div class="force ${a}"><div>${a==='lift'?'浮力':'重力'} <b>${v}</b></div><i style="--len:${100*v/ceiling}%"></i></div>`;
    }
    function tank(i,unit,n,cap,less,plus){
      return `<div class="tank">${button(i+'-',less,'pump',n?'':'disabled')}
        <div><b>${i?'气囊':'水舱'} ${n} / ${cap}${unit===1?'':` · 每格${i?'浮':'重'}力 +${unit}`}</b><div class="cells">${array(cap).map(k=>`<i class="${k<n?'fill':''}"></i>`).join('')}</div></div>
        ${button(i+'+',plus,'pump',n<cap?'':'disabled')}</div>`;
    }
    return `<div class="dive-tank"><div class="waterline">${gauge('lift',u)}
      <div class="boat direction${dir+1}">${b[1]?`<span class="airbag">${array(b[1]).map(()=>`<i></i>`).join('')}</span>`:''}${img('sub')}</div>${gauge('weight',w)}</div>
      ${tank(0,q.step,b[0],q.cap,'排水','进水')}${q.high?tank(1,q.air,b[1],3,'收起','鼓起'):''}</div>`;
  }
  Object.assign(modes.dive,{make,apply,check,solve,clue,error,html});
})();
