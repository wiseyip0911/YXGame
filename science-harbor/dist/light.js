(()=>{
  'use strict';
  const {modes,button,stamp,array,diff}=Science;
  const turn=(d,t)=>t?d^1:3-d;
  function step(n,p,d){
    const x=p%n+[1,0,-1,0][d],y=Math.floor(p/n)+[0,1,0,-1][d];
    return x>=0&&x<n&&y>=0&&y<n?x+n*y:-1;
  }
  function trace(q,b){
    let p=q.startAt,d=q.dir;
    const path=[p],seen=new Set();
    while(p!==q.end&&!q.rocks.includes(p)&&!seen.has(4*p+d)){
      seen.add(4*p+d);
      const k=q.mirrors.indexOf(p);
      if(k>=0)d=turn(d,b[k]);
      p=step(q.size,p,d);if(p<0)break;
      path.push(p);
    }
    return {path,d,pass:p===q.end,exit:p<0};
  }
  function make(c){
    const {l,int,pick,mix}=c;
    const size=l<3?3:l<8?4:l<14?5:6;
    const turns=l===0||l===1&&c.n%4<2?1:l<6?2:l<10?3:l<15?4:5;
    const tiles=array(size*size);
    const dir=l<2?0:pick([0,1,2,3]),startAt=pick(tiles.filter(i=>step(size,i,(dir+2)%4)<0));
    function walk(path,d,mirrors,solution){
      const p=step(size,path.at(-1),d);
      if(p<0||path.includes(p))return;
      const next=path.concat(p);
      if(solution.length===turns){
        const a=step(size,p,d);
        return {path:a!==-1&&!next.includes(a)&&c.rand()<.65?next.concat(a):next,mirrors,solution};
      }
      const opts=mix([0,1,-1]);
      if(c.rand()<.42)opts.sort((a,b)=>(a===-1?-1:0)-(b===-1?-1:0));
      for(const t of opts){
        const ok=t<0?walk(next,d,mirrors,solution):walk(next,turn(d,t),mirrors.concat(p),solution.concat(t));
        if(ok)return ok;
      }
    }
    const {path,mirrors,solution}=walk([startAt],dir,[],[]);
    const rest=mix(tiles.filter(i=>!path.includes(i)));
    const extras=Math.min(l<5?0:l<11?1:l<16?2:3,rest.length);
    for(let i=0;i<extras;i++){mirrors.push(rest.pop());solution.push(int(0,1))}
    const rocks=rest.slice(0,l<4?0:l<11?int(1,2):int(2,4));
    const q={size,startAt,dir,end:path.at(-1),rocks,mirrors};
    const candidates=mix(array(turns));
    let start,answer;
    for(let k=turns;k>=1;k--){
      start=solution.map((v,i)=>candidates.slice(0,k).includes(i)?1-v:v);
      if(trace(q,start).pass)continue;
      answer=solution;
      if(l>=6){
        for(let m=1;m<2**solution.length;m++){
          const next=start.map((v,i)=>v^((m>>i)&1));
          if(diff(start,next).length<diff(start,answer).length&&trace(q,next).pass)answer=next;
        }
      }
      if(diff(start,answer).length>=Math.min(turns,1+Math.floor(l/4))||k===1)break;
    }
    // With the first mirror flipped alone light cannot follow the original route,
    // but a shortcut may win. Force the last outgoing segment off target if needed.
    if(trace(q,start).pass){
      for(let i=0;i<2**solution.length;i++){
        start=solution.map((v,k)=>(i>>k)&1);
        if(!trace(q,start).pass)break;
      }
      answer=solution;
    }
    return {...q,start,answer,key:stamp([q,start]),goal:'把光引到星星上',skill:'光的反射',
      instruction:rocks.length?'点圆镜转向 · 避开礁石':'点一下镜子，看看光往哪走',
      idea:pick(['光在均匀的水中沿直线传播','光碰到镜面会反射，两侧角度相等','这里的斜镜让光转了一个直角'])};
  }
  function apply(q,b,k){
    if(!/^\d+$/.test(k)||+k>=b.length)return;
    b[k]=1-b[k];return b;
  }
  const check=(q,b)=>trace(q,b).pass;
  function solve(q,b){
    if(check(q,b))return [];
    const left=new Set(diff(b,q.answer)),keys=[];
    for(const p of trace(q,q.answer).path){
      const k=q.mirrors.indexOf(p);
      if(left.delete(k))keys.push(String(k));
    }
    return keys;
  }
  function clue(q,b){
    const k=solve(q,b)[0],p=q.mirrors[k];
    return k===undefined?'光已到达，点亮星标吧':`顺着光看 · 转第 ${Math.floor(p/q.size)+1} 行第 ${p%q.size+1} 列`;
  }
  function error(q,b){
    const t=trace(q,b);
    return (t.exit?'光跑出去了':q.rocks.includes(t.path.at(-1))?'光撞上了礁石':'光在镜间绕圈')+' · 转动光照到的镜子';
  }
  function html(q,b){
    const {path,pass,d,exit}=trace(q,b),s=q.size;
    const xy=p=>[p%s+.5,Math.floor(p/s)+.5];
    const at=p=>`style="grid-row:${Math.floor(p/s)+1};grid-column:${p%s+1}"`;
    const pts=path.map(xy);
    if(exit){const [x,y]=pts.at(-1);pts.push([x+[.5,0,-.5,0][d],y+[0,.5,0,-.5][d]])}
    return `<div class="optics ${pass?'spark':''}" style="--s:${s}">
      <svg viewBox="0 0 ${s} ${s}"><polyline points="${pts.join(' ')}"/><polyline points="${pts.join(' ')}"/></svg>
      <span class="torch" ${at(q.startAt)}><i style="rotate:${q.dir*90}deg">➤</i></span>
      <span class="lamp-star" ${at(q.end)}>★</span>
      ${q.rocks.map(p=>`<span class="rock" ${at(p)}><i></i></span>`).join('')}
      ${q.mirrors.map((p,k)=>button(k,`<i style="rotate:${b[k]?45:-45}deg"></i>`,'reflector'+(path.includes(p)?' lit':''),at(p)+` aria-label="第${1+Math.floor(p/s)}行第${1+p%s}列，转动镜子"`)).join('')}</div>`;
  }
  Object.assign(modes.light,{make,apply,check,clue,error,html,trace,solve});
})();
