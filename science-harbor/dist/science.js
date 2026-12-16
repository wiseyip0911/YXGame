globalThis.Science=(()=>{
  'use strict';
  const modes={
    reef:{name:'潮池寻踪',brief:'找生物，接食物链',skill:'生物与环境',scene:'fish',win:'发现啦！',test:'收进图鉴'},
    dive:{name:'潜艇探海',brief:'调水舱，控制浮沉',skill:'浮力与重力',scene:'buoy',win:'到位啦！',test:'放开潜艇'},
    light:{name:'灯塔追光',brief:'转镜子，照亮星标',skill:'光的反射',scene:'radio',win:'照亮啦！',test:'点亮星标'},
    power:{name:'海岛电站',brief:'拨开关，接通回路',skill:'电路与开关',scene:'dock',win:'接通啦！',test:'检查灯光'},
    moon:{name:'月亮观测站',brief:'转月球，观察圆缺',skill:'月相与周期',scene:'radio',win:'找到了！',test:'确认月相'},
    lab:{name:'海边实验室',brief:'调条件，做对照',skill:'实验与证据',scene:'reef',win:'验证啦！',test:'开始实验'}
  };
  const grades='一二三四五六',levels=['轻松','标准','挑战'];
  const pickSeed=()=>Math.floor(Math.random()*4294967295)>>>0;
  function context(g,d,seed,n,version=1){
    let s=seed>>>0;
    function rand(){
      s=(Math.imul(s,1664525)+1013904223)>>>0;
      let h=s;h=Math.imul(h^(h>>>16),0x7feb352d);h=Math.imul(h^(h>>>15),0x846ca68b);
      return ((h^(h>>>16))>>>0)/4294967296;
    }
    const int=(a,b)=>Math.floor(rand()*(b-a+1))+a;
    function mix(arr){
      const v=[...arr];
      for(let i=v.length-1;i>0;i--){const k=int(0,i);[v[i],v[k]]=[v[k],v[i]]}
      return v;
    }
    const l=version===1?3*(g-1)+d:[1,8,15][d]+(g<=2?-1:g>=5?2:0);
    return {g,d,l,n,version,int,mix,pick:arr=>arr[int(0,arr.length-1)],rand};
  }
  function button(key,label,cls='',attr=''){
    return `<button type="button" class="${cls}" data-act="change" data-v="${key}" ${attr}>${label}</button>`;
  }
  const img=(k,cls='')=>`<img class="${cls}" src="art/${k}.webp" alt="" draggable="false">`;
  const array=n=>Array.from({length:n},(_,i)=>i);
  const diff=(a,b)=>a.map((x,i)=>x===b[i]?-1:i).filter(i=>i>=0);
  const clone=o=>JSON.parse(JSON.stringify(o));
  function task(m,g,d,card){
    if(card[2]===4)return Science.tideTask(m,g,d,card);
    if(card[2]===3)return Science.fieldTask(m,g,d,card);
    const q=modes[m].make(context(g||3,d,card[0],card[1],card[2]||1));
    return {...q,m,g,d};
  }
  function round(m,g,d,stat={},review=false,seed=pickSeed(),album={}){
    const ctx=context(g,d,seed,0),qs=[],played=new Set(stat.recent||[]),keys=new Set();
    const repeats=review?ctx.mix(stat.weak||[]).slice(0,4):[];
    const plan=Science.deck?.(m,g,d,stat,album,ctx,repeats)||[];
    for(let i=0;i<4;i++){
      let q,card;
      for(let retry=0;retry<60;retry++){
        card=repeats[i]||plan[i]||[ctx.int(0,0xffffff),i+4*(stat.trips||0),2];
        q=task(m,g,d,card);
        if(repeats[i]||(!keys.has(q.key)&&(!played.has(q.key)||retry>=24)))break;
      }
      keys.add(q.key);qs.push(card);
    }
    const r={v:1,g,d,m,qs,i:0,results:[],review,chain:0,best:0};
    begin(r);return r;
  }
  const current=r=>task(r.m,r.g,r.d,r.qs[r.i]);
  function cruise(stops,g,d,id,turn=0,seed=pickSeed(),album=()=>({})){
    const ctx=context(g||3,d,seed,0),qs=stops.map((k,i)=>{
      if(id>=9&&Science.tideModes?.includes(k)&&(turn+i)%2===0)return [ctx.int(0,0xffffff),4*turn+i,4];
      if(Science.deck&&((turn+i)%2||turn>1&&i===1))return Science.deck(k,g,d,{trips:turn},album(k),ctx,[]).find(x=>x[2]===3);
      return [ctx.int(0,0xffffff),4*turn+(turn+i)%4,2];
    });
    const r={v:1,g,d,m:stops[0],stops,id,qs,i:0,results:[],chain:0,best:0};
    begin(r);return r;
  }
  function begin(r){
    r.b=clone(current(r).start);r.wrong=[];r.help=0;r.done=false;r.note='';r.moves=0;
  }
  function edit(r,key){
    if(r.done||r.help===2)return false;
    const q=current(r),next=modes[r.m].apply(q,clone(r.b),String(key));
    if(!next||JSON.stringify(next)===JSON.stringify(r.b))return false;
    r.b=next;r.moves++;r.note='';return true;
  }
  function test(r){
    if(r.done)return 'skip';
    const spec=modes[r.m],q=current(r);
    if(!spec.check(q,r.b)){
      const hash=JSON.stringify(r.b);r.chain=0;
      if(!r.wrong.includes(hash))r.wrong=[...r.wrong.slice(-7),hash];
      r.note='retry';return 'retry';
    }
    const rank=r.help===2?3:r.help===1?2:r.wrong.length?1:0;
    r.chain=rank===0?r.chain+1:0;r.best=Math.max(r.chain,r.best);
    r.results.push(rank);r.done=true;r.note='success';return 'success';
  }
  function help(r){
    if(r.done||r.help===2)return;
    r.help=r.help||r.wrong.length>=2?2:1;
    if(r.help===2)r.b=clone(current(r).answer);
    r.note=r.help===1?'hint':'demo';
  }
  function record(stat,r){
    const rank=r.results.at(-1),q=current(r);
    stat.counts||=[0,0,0,0];stat.counts[rank]++;
    stat.best=Math.max(stat.best||0,r.best);
    stat.weak=(stat.weak||[]).filter(x=>task(r.m,r.g,r.d,x).key!==q.key);
    if(rank)stat.weak=[...stat.weak.slice(-11),r.qs[r.i]];
    if(!r.stops&&r.results.length===r.qs.length)stat.trips=(stat.trips||0)+1;
    stat.recent=[...(stat.recent||[]).slice(-7),q.key];
    if(q.field){
      // Integer arithmetic preserves old 24-bit masks and marks all 40 rows.
      // Bitwise operators would silently wrap indices 32–39 back to 0–7.
      const old=stat.seen||0,bit=2**q.index;
      const mask=Math.floor(old/bit)%2?old:old+bit;
      stat.seen=mask===2**Science.catalog[r.m].length-1?0:mask;
    }
    const fresh=(stat.notes||[]).filter(x=>task(r.m,r.g,r.d,x).idea!==q.idea);
    stat.notes=[r.qs[r.i],...fresh.slice(0,3)];
    return stat;
  }
  function next(r){
    if(!r.done)return false;
    if(r.i===r.qs.length-1)return true;
    r.i++;if(r.stops)r.m=r.stops[r.i];begin(r);return false;
  }
  const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  const stamp=v=>{let n=0;for(const ch of JSON.stringify(v))n=Math.imul(n,31)+ch.charCodeAt(0)|0;return (n>>>0).toString(36)};
  return {modes,grades,levels,round,cruise,current,task,edit,help,test,next,record,context,button,img,array,diff,clone,same,stamp};
})();
