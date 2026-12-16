(()=>{
  'use strict';
  const {modes,button,stamp,array,img,diff}=Science;
  const active=(q,b)=>q.branches.map(a=>Number((!q.master||b[0])&&(a.type==='or'?a.keys.some(k=>b[k]):a.keys.every(k=>b[k]))));
  const count=b=>b.reduce((a,v)=>a+v,0);
  const check=(q,b)=>!diff(active(q,b),q.want).length&&(q.limit===0||count(b)<=q.limit);
  function make(c){
    const {int,l,pick,mix,n}=c;
    const introductory=l<4;
    const size=introductory?(l>=2&&n%4>=2?2:1):l<10?2:3;
    const master=l>=6&&n%3!==1||l>=13;
    const switches=master?['总']:[];
    const multi=pick(array(size));
    const branches=array(size).map(i=>{
      const parallel=l>=9&&(i===multi||l===17&&i===(multi+1)%3);
      const series=introductory?(size===1&&n%4>=Math.max(0,2-l)):l>=5&&i===multi||l>=11&&i!==multi&&n%2;
      const type=parallel?'or':series?'and':'single';
      const keys=array(type==='single'?1:2).map(k=>switches.push((i+1)+'号灯'+(type==='or'?(k?'下':'上'):type==='and'?(k?'右':'左'):''))-1);
      return {type,keys,x:int(88,167)};
    });
    const q={master,branches,switches,reverse:pick([0,1])};
    const bits=(x,n)=>array(n).map(i=>(x>>i)&1);
    const want=bits(size===1?(n%2===0?1:0):int(1,2**size-1),size);
    const all=mix(array(2**switches.length).map(i=>bits(i,switches.length)));
    const wins=all.filter(b=>check({...q,want,limit:0},b));
    const limit=l>=13?Math.min(...wins.map(count)):0;
    const choices=limit?wins.filter(b=>count(b)===limit):wins;
    const cost=b=>Math.min(...choices.map(a=>diff(b,a).length));
    const candidates=all.filter(b=>cost(b)>0&&diff(active(q,b),want).length);
    const start=candidates.find(b=>cost(b)>=Math.min(5,Math.ceil((l+1)/4)))||candidates.sort((a,b)=>cost(b)-cost(a))[0];
    const answer=choices.find(b=>diff(b,start).length===cost(start));
    const ids=array(size).filter(i=>want[i]).map(i=>i+1).join('、');
    return {...q,answer,start,want,limit,goal:size===1?want[0]?'让灯泡亮起来':'让灯泡熄灭':(count(want)===size?'点亮全部灯泡':`只点亮 ${ids} 号灯`),
      key:stamp([q,start,want]),skill:limit?'优化回路':l<4?'通断':'串联与并联',
      instruction:limit?`点开关 · 最多闭合 ${limit} 个，已合 {count} 个`:'点一下拨开关 · 沿电线找回路',
      idea:l>=9?'并联的两个开关，闭合一个就能通过':master?'总开关断开，所有支路都会断电':branches.some(a=>a.type==='and')?'同一路上串联的开关要全部闭合才能亮':size>1?'这两条支路可分别控制两盏灯':'电池和灯泡连成闭合的回路才能亮'};
  }
  function apply(q,b,k){
    if(!/^\d+$/.test(k)||!(+k<b.length))return;
    b[k]=1-b[k];return b;
  }
  function solve(q,b){
    if(check(q,b))return [];
    let best=diff(b,q.answer);
    for(let i=0;i<2**b.length;i++){
      const v=b.map((_,j)=>(i>>j)&1);
      if(check(q,v)&&diff(b,v).length<best.length)best=diff(b,v);
    }
    return best.map(String);
  }
  function clue(q,b){
    const k=solve(q,b)[0];
    return k===undefined?'灯光已符合目标，检查一下吧':`试试${b[k]?'断开':'闭合'}${q.switches[k]}开关`;
  }
  function error(q,b){
    if(q.master&&!b[0])return '总开关断开着，所有支路都不通';
    const v=active(q,b),i=diff(v,q.want)[0];
    if(i===undefined)return '亮对了！再断开多余的开关';
    return v[i]?`${i+1} 号灯还亮着，找出通路`:`${i+1} 号灯没亮，看看哪里断了`;
  }
  function html(q,b,hide=false){
    const on=active(q,b).map(x=>hide?0:x),num=on.length,h=num===3?264:num===2?222:166;
    let wire='',parts='';
    function line(d,lit){wire+=`<path d="${d}" class="${lit?'on':''}"/>`}
    function place(x,y){return `left:${x/3}%;top:${y/h*100}%`}
    function sw(k,x,y){
      parts+=button(k,`<svg viewBox="0 0 60 44" preserveAspectRatio="none"><path d="M0 26H10M50 26H60"/><path d="M10 26L50 ${b[k]?26:7}"/><circle cx="10" cy="26" r="4"/><circle cx="50" cy="26" r="4"/></svg>`,
        'lever',`style="${place(x,y-3.1)}" aria-label="${q.switches[k]}开关" aria-pressed="${!!b[k]}"`);
    }
    const yAt=i=>num===1?110:57+(h-50)/num*(i+.5)-8;
    const end=yAt(num-1);
    line(`M15 ${end}V29H${q.master?62:300-15}M122 29H285V${end}`,on.includes(1));
    if(q.master)sw(0,92,29);
    parts+=`<div class="battery" style="${place(q.master?200:150,29)}">${q.reverse?'−':'+'}<i></i>${q.reverse?'+':'−'}</div>`;
    q.branches.forEach(({keys,type,x},i)=>{
      const y=yAt(i),lit=on[i],space=num===3?17:21;
      if(type==='or'){
        line(`M15 ${y}H55M176 ${y}H285`,lit);
        for(let j=0;j<2;j++){
          const t=y+space*(2*j-1);
          line(`M55 ${y}V${t}H85M145 ${t}H176V${y}`,lit&&b[keys[j]]);
          sw(keys[j],115,t);
        }
      }else if(type==='and'){
        line(`M15 ${y}H42M102 ${y}H123M183 ${y}H285`,lit);
        sw(keys[0],72,y);sw(keys[1],153,y);
      }else{
        line(`M15 ${y}H${x-30}M${x+30} ${y}H285`,lit);
        sw(keys[0],x,y);
      }
      parts+=`<div class="lamp ${lit?'on':''}" style="${place(235,y)}">${img('bulb')}<b>${i+1}</b></div>`;
    });
    return `<div class="panel" style="width:min(100cqw,${30000/h}cqh);aspect-ratio:300/${h};--ht:${h}"><svg viewBox="0 0 300 ${h}">${wire}</svg>${parts}</div>`;
  }
  Object.assign(modes.power,{make,apply,check,solve,clue,error,html,count,active});
})();
