// Independent, deterministic mission engine used in both the browser and QA.
globalThis.CodeBay=(()=>{
  'use strict';
  const games=Object.create(null),areas=[
    ['机器人训练营','指令 · 循环','pilot helm loop signal call'],
    ['海岛逻辑城','推理 · 规律','switch deduce bits pattern circuit'],
    ['深海数据站','排序 · 查找','crab stack queue probe tree'],
    ['航线指挥部','搜索 · 图论','sail cable maze sonar dock'],
    ['宝藏策略岛','选择 · 优化','pack berth vault stairs nim'],
    ['船长编程室','调试 · C++','script patch bridge trace recur'],
    ['彩珠信号湾','字符串 · 编码','string palin zip bracket flags'],
    ['方格探险岛','变换 · 搜索','tile paint ice wheel crown'],
    ['算法竞技场','贪心 · 递推','span fuse rise coins merge']
  ].map(([name,brief,list],i)=>({name,brief,ids:list.split(' '),i}));
  const levels=['启蒙','入门','基础','进阶','竞赛'];
  const copy=x=>JSON.parse(JSON.stringify(x));
  const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
  const btn=(key,label,cls='',attr='')=>`<button type="button" data-act="step" data-v="${esc(key)}" class="${esc(cls)}" ${attr}>${label}</button>`;
  function add(zone,id,spec){
    if(!areas[zone]?.ids.includes(id)||games[id])throw Error('Unexpected game '+id);
    games[id]={...spec,id,zone};
  }
  function base(id,d,n){
    let h=2166136261;
    for(const c of id+'|'+d+'|'+n)h=Math.imul(h^c.charCodeAt(0),16777619);
    return h>>>0;
  }
  function context(id,d,n,seed,extra){
    let s=seed>>>0;
    const rand=()=>{
      let x=s=(s+0x6D2B79F5)|0;
      x=Math.imul(x^(x>>>15),x|1);x^=x+Math.imul(x^(x>>>7),x|61);
      return ((x^(x>>>14))>>>0)/4294967296;
    };
    const int=(a,b)=>a+Math.floor(rand()*(b-a+1));
    const pick=a=>a[int(0,a.length-1)];
    const mix=a=>{
      const v=[...a];
      for(let i=v.length-1;i>0;i--){const j=int(0,i);[v[i],v[j]]=[v[j],v[i]]}
      return v;
    };
    return {id,d,n,seed,extra,int,pick,mix,rand};
  }
  function make(id,d,n,seed=base(id,d,n),extra=false){
    if(!games[id]||!Number.isInteger(d)||d<0||d>4||!Number.isInteger(n)||n<0||n>3)throw Error('Unknown mission');
    return {...games[id].make(context(id,d,n,seed,extra)),id,d,n,seed,extra};
  }
  const step=(q,b,key)=>games[q.id].move(q,copy(b),String(key));
  const run=(q,keys)=>{
    let b=copy(q.start);
    for(const k of keys){
      const next=step(q,b,k);
      if(next==null)throw Error('Invalid move '+q.id+' '+k);
      b=next;
    }
    return b;
  };
  function verify(q){
    const s=games[q.id],keys=s.solve(q).map(String),state=run(q,keys);
    const verdict=s.judge(q,state);
    if(!keys.length||s.judge(q,copy(q.start)).ok||!verdict.ok)throw Error('Unsolved '+[q.id,q.d,q.n,q.seed]);
    return {keys,state,verdict};
  }
  return {games,areas,levels,add,base,context,make,step,run,verify,copy,esc,btn};
})();
