// The robot training ground and the logic islands. All puzzles are deterministic.
(()=>{
'use strict';
const {add,btn,esc,copy}=CodeBay;
const seq=n=>Array.from({length:n},(_,i)=>i);
const join=(a,fn)=>a.map(fn).join('');
const signs=['↑','→','↓','←'], dirs=['上','右','下','左'];
const vx=[0,1,0,-1],vy=[-1,0,1,0];
const mod=(n,k=4)=>(n%k+k)%k;
const rot=(a)=>`transform="rotate(${90*a})"`;
const colors=['#ff845e','#65dffc','#ffd557','#ab96ff','#77efa1','#ff97d5'];
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const vec=(w,h,body)=>`<svg class="ge-svg" viewBox="0 0 ${w} ${h}" aria-hidden="true">${body}</svg>`;
const at=(x,y,body,cls='')=>`<g transform="translate(${x} ${y})" class="${cls}">${body}</g>`;
const bar=(x,y,X,Y,stroke='#b0ecef',width=3,more='')=>`<path d="M${x} ${y} L${X} ${Y}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" ${more}/>`;
const dot=(r,fill,x=0,y=0,more='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${more}/>`;
const txt=(x,y,s,size=12,fill='#fffbee')=>`<text x="${x}" y="${y}" fill="${fill}" font-size="${size}" font-weight="900" text-anchor="middle" dominant-baseline="central">${s}</text>`;
const path=(d,fill,stroke='none',w=1)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const wrap=(cls,s)=>`<div class="ge ge-${cls}">${s}</div>`;
const key=(id,name,title=name,cls='',off=false)=>btn(id,name,'ge-k '+cls,`aria-label="${esc(title)}"${off?' disabled':''}`);
const keys=(items)=>`<div class="ge-keys">${items.join('')}</div>`;
const arrows=()=>keys(signs.map((a,i)=>key(i,a,'向'+dirs[i],'ge-arr')));
const box=(name,body,cls='')=>`<div class="ge-line ${cls}"><span class="ge-tag">${name}</span>${body}</div>`;
const tape=(arr,mark=-1)=>`<div class="ge-tape">${arr.length?join(arr,(x,i)=>`<span class="${i===mark?'ge-now':''}">${x}</span>`):'<span>···</span>'}</div>`;
const replay=(q,b)=>b.cmd.slice(0,16).map((_,i)=>({...b,frame:i+1}));
const addCmd=(q,b,k)=>{if(!q.pad.includes(k)||b.cmd.length>=q.cap)return null;b.cmd.push(k);return b};
const visible=b=>b.cmd.slice(0,b.frame??b.cmd.length);
const stars=(q,b)=>({optimal:b.cmd.length===q.solution.length,score:`指令 ${b.cmd.length} / 最短 ${q.solution.length}`});
function bfs(start,id,goal,keys,step){
  const todo=[[start,[]]],seen=new Set([id(start)]);
  for(let i=0;i<todo.length;i++){
    const [s,actions]=todo[i];
    if(goal(s))return actions;
    for(const k of keys){
      const n=step(s,k);
      if(!n||seen.has(id(n)))continue;
      seen.add(id(n));todo.push([n,actions.concat(k)]);
    }
  }
  return null;
}
function transform(c){
  const turn=c.extra?c.int(0,3):0,mirror=c.extra&&c.int(0,1);
  return d=>mod(turn+(mirror?-d:d));
}
const gem=(fill)=>dot(9,fill,0,0,'stroke="#fffee4" stroke-width="1.8"')+dot(3.5,'#ffffffee',-3,-3);
const flag=path('M-6 11V-12M-6 -11H11L5 -5L11 1H-6','#fe774c','#fff5b8',2)+bar(-12,11,0,11,'#ffedb0',3);
const reef=path('M-16 11L-9 -6L0 -14L9 -8L15 11Z','#17445e','#70acbd',1.6)+path('M-9 -6L0 -14L9 -8L4 -2L-1 -6L-6 2Z','#6696ab');
const sub=path('M-9 -2L-18 -8V8L-9 2M-6 -4V-11H2V-5','#ff9e22','#73391c',2)+
  path('M-12 0Q-10 -11 6 -8Q17 -7 17 0Q16 8 3 9Q-10 9 -12 0Z','#ffca41','#fff7c4',1.8)+
  dot(5,'#0776a1',6,0,'stroke="#fff" stroke-width="1.8"')+dot(1.8,'#b5f7fa',5,-1);
const turtle=path('M-6 -8Q-20 -14 -16 0L-8 2M6 -8Q20 -14 16 0L8 2M-4 9L-12 15L-13 9M4 9L12 15L13 9','#9ee484','#197361',1.8)+
  dot(7,'#b8ff90',0,-11)+dot(1.6,'#153c36',-3,-12)+dot(1.6,'#153c36',3,-12)+dot(10,'#2eb47a',0,2,'stroke="#dcff85" stroke-width="2"')+path('M0 -5L6 0L4 7H-4L-6 0Z','#188860','#98f892',1.6);

// Absolute directions. Sliding and a pair of eddies are part of a single move.
const maps=[
 ['s..g/.##./..../.##.','s#../.#g./..../##..','..#g/.#../...#/s#..','g.../##.#/s#../...#'],
 ['s..g/#.#./p.../..#.','g..p/.##./.s#./p...','p..#/.#g./.#../s.p#','..p./g##./...p/#s#.'],
 ['s.xg/.###/.k../..#.','g#k./x#../..#p/.s..','s#../px.g/.###/..k.','s.x.g/.###./.k.#./##p#./.....'],
 ['s.a#/.###/##.g/a..#','g#.s/a#.#/##p./a...','s.#g/#a#./p.#a/..##','a.#.g/..##./##.a./s..##/.p...'],
 ['s1p#/.#2#/##.g/....','s.2#/.#.#/k#xg/..0#','s1a##/.##.g/p..2./##.#x/a..k.','s#..g/.#0##/1p.x./##.#./k...3']
];
function boardFrom(text,turn){
  const raw=text.split('/'),size=raw.length,tiles=Array(size*size);
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    const a=(size-1)/2,u=x-a,v=y-a,d=turn(1),e=turn(2);
    const p=(a+u*vy[d]+v*vy[e])*size+(a+u*vx[d]+v*vx[e]),t=raw[y][x];
    tiles[p]=/[0-3]/.test(t)?String(turn(+t)):t;
  }
  return {size,tiles,pearls:seq(tiles.length).filter(i=>tiles[i]==='p'),from:tiles.indexOf('s'),to:tiles.indexOf('g')};
}
const pilotInit=q=>({p:q.from,bits:0,key:false});
const pilotDone=(q,s)=>s.p===q.to&&(!q.tiles.includes('k')||s.key)&&s.bits===(1<<q.pearls.length)-1;
function swim(q,r,k){
  const s={...r},trail=[];
  for(let i=0;i<q.tiles.length;i++){
    const x=s.p%q.size+vx[k],y=Math.floor(s.p/q.size)+vy[k];
    if(x<0||x>=q.size||y<0||y>=q.size)return null;
    const p=s.p=y*q.size+x,t=q.tiles[p];
    if(t==='#'||t==='x'&&!s.key)return null;
    trail.push(p);
    if(t==='k')s.key=true;
    if(t==='p')s.bits|=1<<q.pearls.indexOf(p);
    if(t==='a'){s.p=q.tiles.findIndex((v,j)=>v==='a'&&p!==j);trail.push(s.p)}
    if(!/^[0-3]$/.test(t))return {...s,trail};
    k=t;
  }
  return null;
}
function pilotPlan(q){
  return bfs(pilotInit(q),s=>[s.p,s.bits,s.key].join('/'),s=>pilotDone(q,s),q.pad,(s,k)=>swim(q,s,k));
}
function tracePilot(q,b){
  let s=pilotInit(q),bad=0;
  const route=[s.p];
  for(const [i,k] of visible(b).entries()){
    const step=swim(q,s,k);
    if(!step){bad=i+1;break}
    s=step;route.push(...s.trail);
  }
  return {...s,route,bad};
}
function tileIcon(t,q,s,i){
  if(t==='#')return reef;
  if(t==='g')return flag;
  if(t==='p'&&!(s.bits&1<<q.pearls.indexOf(i)))return gem('#f7a1c1');
  if(t==='k'&&!s.key)return dot(5,'none',-6,-4,'stroke="#ffdf53" stroke-width="4"')+path('M-2 0L9 10M5 6L9 2','none','#ffdf53',4);
  if(t==='x')return s.key?txt(0,0,'✓',20,'#a9ff91'):path('M-7 0V-6Q-7 -16 0 -16Q7 -16 7 -6V0','none','#ffda72',3)+path('M-11 -3H11V12H-11Z','#ed8245','#ffeca4',2)+dot(3,'#6d3828',0,4);
  if(t==='a')return dot(13,'#7246b2',0,0,'stroke="#ffbdf8" stroke-width="2"')+path('M-10 0Q-10 -13 2 -10Q13 -8 8 3Q5 11 -3 6Q-9 0 -2 -3Q3 -5 2 1','none','#fff1fa',2.5);
  if(/^[0-3]$/.test(t))return `<g ${rot(+t)}>${path('M-10 -1L0 -11L10 -1M-10 9L0 -1L10 9','none','#9bddff',4)}</g>`;
  return t==='s'?dot(4,'#80f9d7'):dot(1.8,'#9edfe3aa');
}
function pilotHTML(q,b){
  const s=tracePilot(q,b),n=q.size;
  const xy=i=>[i%n*40+20,Math.floor(i/n)*40+20];
  const ocean=join(q.tiles,(t,i)=>at(...xy(i),`<rect x="-19" y="-19" width="38" height="38" rx="7" fill="${t==='#'?'#0a4159':'#107991'}"/>`));
  const track=join(s.route.slice(1),(v,i)=>{
    const a=s.route[i];
    return bar(...xy(a),...xy(v),'#84f5da',3,q.tiles[a]==='a'&&q.tiles[v]==='a'?'stroke-dasharray="3 5"':'');
  });
  const board=vec(n*40,n*40,ocean+track+join(q.tiles,(t,i)=>at(...xy(i),tileIcon(t,q,s,i)))+at(...xy(s.p),sub,'ge-float'));
  const load=q.pearls.length?('珍珠 '+q.pearls.filter((_,i)=>s.bits&1<<i).length+'/'+q.pearls.length):'';
  return routeView(q,b,board,b.cmd.map(i=>signs[i]),arrows(),s.bad,
    [load,q.tiles.includes('k')?(s.key?'已开锁':'需钥匙'):'',pilotDone(q,s)?'已靠岸':''].filter(Boolean).join(' · '));
}
function routeView(q,b,board,queue,controls,bad,status){
  return wrap('route',`<div class="ge-voyage"><div class="ge-map">${board}</div><div class="ge-log">
    <strong>指令 ${b.cmd.length}/${q.cap}</strong>${tape(queue,b.frame-1)}
    <span class="${bad?'ge-alert':''}">${bad?'第 '+bad+' 步受阻':status||'终点 ⚑'}</span>
    </div></div>${controls}`);
}
add(0,'pilot',{
  name:'潜艇寻珠',brief:'排指令，绕开礁石',
  skills:['顺序移动','规划途经点','先决条件与开锁','传送后的坐标','水流连锁执行'],
  make(c){
    const q=boardFrom(maps[c.d][c.n],transform(c));
    q.pad=['0','1','2','3'];
    if(c.extra){
      for(const i of c.mix(seq(q.tiles.length).filter(i=>q.tiles[i]==='.'))){
        q.tiles[i]='#';const route=pilotPlan(q);
        if(route&&route.length<=13)break;
        q.tiles[i]='.';
      }
    }
    const solution=pilotPlan(q);
    if(!solution)throw Error('No pilot route '+c.d+'/'+c.n);
    const goal=(q.pearls.length?'收齐珍珠，':'')+(q.tiles.includes('k')?'开锁后':'')+'抵达红旗';
    return {...q,goal,solution,cap:Math.min(16,solution.length+4),start:{cmd:[]},test:'出发',
      tip:['点箭头排航线，绕开礁石','路过粉色珍珠就能收集','捡金钥匙开锁，再去红旗','走进紫色漩涡，跳到另一个出口','双箭头会推你一格，漩涡会传送'][c.d],
      hint:'最短用 '+solution.length+' 步，先试 '+solution.slice(0,3).map(i=>signs[i]).join(' '),
      idea:['同样的指令换个顺序，途经的格子也会不同。','先定要经过的点，再比较不同路线的总步数。','是否拿到钥匙也属于潜艇的状态。','传送能让相距很远的两个格子变成邻居。','同一条指令可能连续触发水流和传送。'][c.d]};
  },
  html:pilotHTML,move:addCmd,solve:q=>q.solution,frames:replay,
  judge(q,b){
    const s=tracePilot(q,b);
    if(s.bad)return {ok:false,msg:'第 '+s.bad+' 步走不通，试试绕开障碍。'};
    if(s.bits!==(1<<q.pearls.length)-1)return {ok:false,msg:'还要经过粉色珍珠所在的格子。'};
    if(q.tiles.includes('k')&&!s.key)return {ok:false,msg:'还没拿到金钥匙，要先解锁。'};
    if(!pilotDone(q,s))return {ok:false,msg:'航线的最后一格要停在红旗上。'};
    return {ok:true,msg:'航线畅通，成功靠岸！',...stars(q,b)};
  }
});


// A turtle follows a marked route, using only relative heading and propulsion.
const courses=[
 ['1112','2221','3330','000112'],
 ['021121','100322','233011','3011223'],
 ['13321','20011','31122','022330'],
 ['1111222','22223300','33300011','00011222'],
 ['11122333','22211000','33300111','00033222']
];
// The first digit is the initial heading. The other digits describe the track.
const helmNames={l:'左转',f:'前进',r:'右转',b:'后退',j:'进两格',a:'左划',z:'右划'};
const helmKeys={l:'↶',f:'↑',r:'↷',b:'↓',j:'⇈',a:'↰',z:'↱'};
const steerStart=q=>({i:0,h:q.heading});
function steer(q,s,k){
  let h=mod(s.h+(['l','a'].includes(k)?-1:['r','z'].includes(k)?1:0));
  if(k==='l'||k==='r')return {i:s.i,h};
  const d=k==='b'?mod(h+2):h;
  if(q.course[s.i]!==d||k==='j'&&q.course[s.i+1]!==d)return null;
  return {i:s.i+(k==='j'?2:1),h};
}
const moored=(q,s)=>s.i===q.course.length&&(q.face<0||q.face===s.h);
function helmTrace(q,b){
  let s=steerStart(q);
  for(const [i,k] of visible(b).entries()){
    const next=steer(q,s,k);
    if(!next)return {...s,bad:i+1};
    s=next;
  }
  return s;
}
function helmMap(q,s){
  let x=0,y=0;const xx=[0],yy=[0];
  for(const d of q.course){xx.push(x+=vx[d]);yy.push(y+=vy[d])}
  const span=a=>Math.max(...a)-Math.min(...a);
  const X=i=>32+50*(xx[i]-Math.min(...xx)),Y=i=>32+50*(yy[i]-Math.min(...yy));
  const route=join(q.course,(d,i)=>bar(X(i),Y(i),X(i+1),Y(i+1),i<s.i?'#78eebb':'#f4d594',7)+
    at((X(i)+X(i+1))/2,(Y(i)+Y(i+1))/2,`<g ${rot(d)}>${path('M-5 3L0 -3L5 3','none','#065267',2.8)}</g>`));
  const markers=join(xx,(_,i)=>at(X(i),Y(i),dot(14,i<=s.i?'#139c82':'#d28226',0,0,'stroke="#ffefbb" stroke-width="2"')+
    (i===q.course.length?flag:txt(0,0,i,14))));
  const player=dot(22,'#064c60',0,0,'stroke="#b8ffef" stroke-width="2"')+`<g ${rot(s.h)}>${turtle}${path('M-6 -22L0 -30L6 -22Z','#ffe989')}</g>`;
  return vec(span(xx)*50+64,span(yy)*50+64,route+markers+at(X(s.i),Y(s.i),player,'ge-float'));
}
add(0,'helm',{
  name:'海龟舵手',brief:'转身前进，穿过浮标',
  skills:['区分转向与移动','用自身方向导航','倒退与终点朝向','两格步长规划','转弯和移动组合'],
  make(c){
    const turn=transform(c),[heading,...course]=[...courses[c.d][c.n]].map(k=>turn(+k));
    const q={heading,course,face:c.d===2?course.at(-1): -1,pad:[...'lfr']};
    if(c.d===2)q.pad.push('b');
    if(c.d===3)q.pad.push('j');
    if(c.d===4)q.pad=[...'afzbj'];
    if(c.extra&&c.d===2)q.face=c.int(0,3);
    if(c.extra&&c.d===1)q.heading=c.int(0,3);
    const solution=bfs(steerStart(q),s=>s.i*4+s.h,s=>moored(q,s),q.pad,(s,k)=>steer(q,s,k));
    if(!solution)throw Error('helm path '+c.d+' '+c.n);
    return {...q,goal:'沿浮标线游到红旗'+(q.face>=0?'，面向'+signs[q.face]:''),
      cap:Math.min(16,solution.length+4),solution,start:{cmd:[]},test:'开游',
      tip:['点左转或右转，只转身不移动','看海龟头顶的三角，依次过浮标','后退不转身，到旗子还可转向','长直道上用进两格，弯前要停','左划和右划都会先转再向前一格'][c.d],
      hint:'海龟开始朝'+signs[heading]+'，前几步用 '+solution.slice(0,3).map(k=>helmNames[k]).join('、'),
      idea:['左转和右转只改变面向，不会改变位置。','海龟的前方取决于朝向，和屏幕上方不同。','后退一步能保留原来的朝向，有时会更省指令。','把连续两步合成一条指令，可以缩短程序。','挥桨一次相当于依次执行转向和前进。'][c.d]};
  },
  move:addCmd,solve:q=>q.solution,frames:replay,
  html(q,b){
    const s=helmTrace(q,b),controls=keys(q.pad.map(k=>key(k,`<b>${helmKeys[k]}</b>${helmNames[k]}`,helmNames[k],'ge-steer')));
    return routeView(q,b,helmMap(q,s),b.cmd.map(k=>helmKeys[k]),controls,s.bad,
      '面向 '+signs[s.h]+' · '+s.i+'/'+q.course.length);
  },
  judge(q,b){
    const s=helmTrace(q,b);
    if(s.bad)return {ok:false,msg:'第 '+s.bad+' 步离开浮标线，检查海龟朝向。'};
    if(s.i<q.course.length)return {ok:false,msg:'继续沿线走，还有 '+(q.course.length-s.i)+' 格。'};
    if(!moored(q,s))return {ok:false,msg:'到红旗了！再转身，朝向 '+signs[q.face]+'。'};
    return {ok:true,msg:'浮标全部通过！',...stars(q,b)};
  }
});


// A small bounded language. [ opens a phrase, and 2 / 3 repeat and close it.
const scores=[
 ['[A2','[B3','[C2','[A3'],
 ['[AB2','[CA3','[ABC2','[BAC3'],
 ['C[AB2','[CA3B','AC[B3','[BC2AC'],
 ['[A2[BC2','[AB3[C2','[AC2[B3A','B[CA2[AB2'],
 ['[[A2B3','[C[AB22','[[AC2B2','[B[C3A2']
];
const beats=['A','B','C'],musicKeys=['A','B','C','[','2','3'];
function beat(s){
  const i=beats.indexOf(s),fill=colors[i];
  const body=i===0?dot(11,fill):i===1?path('M0 -12L12 9H-12Z',fill):path('M0 -13L12 0L0 13L-12 0Z',fill);
  return vec(30,30,at(15,15,body+dot(2.5,'#fffbe1',-2,-4)));
}
function expand(cmd){
  let out='',count=0,depth=0,stack=[];
  for(const k of cmd){
    if(k==='['){stack.push(out);out='';depth=Math.max(depth,stack.length)}
    else if(k==='2'||k==='3'){
      if(!stack.length||!out)return null;
      out=stack.pop()+out.repeat(+k);count++;
    }else out+=k;
  }
  return {out:stack.join('')+out,count,depth,open:stack.length};
}
const beatKey=k=>beats.includes(k)?beat(k):k==='['?'[':']×'+k;
function beatRow(title,a,target,f){
  return box(title,`<div class="ge-beats" style="--len:${Math.max(a.length,target.length)}">${join(seq(Math.max(a.length,target.length)),i=>
    `<span class="${a[i]&&a[i]!==target[i]?'ge-wrong':''} ${i===f?'ge-pop':''}">${a[i]?beat(a[i]):''}</span>`)}</div>`);
}
add(0,'loop',{
  name:'节拍工坊',brief:'套循环，奏出节拍',
  skills:['重复单个动作','循环一组动作','分清循环内外','先后执行两次循环','嵌套循环'],
  make(c){
    const swap=c.extra?c.mix(beats):beats;
    let src=scores[c.d][c.n].replace(/[ABC]/g,v=>swap[beats.indexOf(v)]);
    if(c.extra&&c.d<3)src=src.replace(/[23]/g,()=>c.pick(['2','3']));
    const solution=[...src],p=expand(solution);
    return {target:p.out,depth:p.depth,count:p.count,solution,start:{cmd:[]},test:'演奏',
      goal:['用循环打出目标节拍','重复一组彩色节拍','找出不用重复的节拍','用两段循环合奏','用两层循环合奏'][c.d],
      tip:'点 [ 开始，放节拍，点 ]×2 或 ]×3',
      hint:['把同一个图案放进括号，数数它出现几次。','先找重复的一小组，把这组放在括号里。','有的图案只响一次，要放在循环前或后。','先做第一段重复，再单独打开下一段括号。','先打开外层，再用内层括号重复短节拍。'][c.d],
      idea:['循环能让同一条指令连续执行多次。','循环体里的动作每次都按原来的顺序执行。','循环外的动作不会随循环一起重复。','前一个循环全部结束，才开始下一个循环。','外层每执行一次，里层都要完整执行一遍。'][c.d]};
  },
  move(q,b,k){
    if(!musicKeys.includes(k)||b.cmd.length>=16)return null;
    const p=expand(b.cmd.concat(k));
    if(!p||p.depth>q.depth||p.count+p.open>q.count||p.out.length>14)return null;
    b.cmd.push(k);return b;
  },
  solve:q=>q.solution,
  judge(q,b){
    const p=expand(b.cmd);
    if(p.open)return {ok:false,msg:'还有 '+p.open+' 个左括号，点右括号选次数。'};
    if(p.depth<q.depth||p.count<q.count)return {ok:false,msg:q.depth===2?'把一段循环放进另一段循环。':'还需要用 '+q.count+' 段循环。'};
    const i=seq(Math.max(q.target.length,p.out.length)).find(i=>q.target[i]!==p.out[i]);
    if(i!==undefined)return {ok:false,msg:'第 '+(i+1)+' 拍还没对齐，检查括号和重复次数。'};
    return {ok:true,msg:'节拍完全吻合！'};
  },
  html(q,b){
    const p=expand(b.cmd);
    return wrap('beat',beatRow('目标',q.target,q.target,b.beat)+beatRow('演奏',p.out,q.target,b.beat)+
      `<div class="ge-score"><span>${p.open?'待合 '+p.open:'循环 '+p.count+'/'+q.count}</span>${tape(b.cmd.map(beatKey))}</div>`+
      keys(musicKeys.map((k,i)=>key(k,beatKey(k),['红圆','蓝三角','金菱形','开始循环','重复两次','重复三次'][i],'ge-note',!CodeBay.games.loop.move(q,copy(b),k)))));
  },
  frames(q,b){return seq(expand(b.cmd).out.length).map(beat=>({...b,beat}))}
});


// All eight combinations appear once. Sorting must match every target label.
const features=['橙色','蓝色','圆形','菱形','条纹','纯色'];
const signalCases=[
 [[0],[3],[4],[1]],
 [[2],[5],[0],[3]],
 [[0,2],[1,4],[3,5],[2,1]],
 [[0,5],[3,1],[2,4],[1,5]],
 [[0,3,4],[4,1,2],[3,0,5],[1,4,2]]
];
function shellToken(n){
  const d=(n&2)?'M0 -17L16 0L0 17L-16 0Z':'M-16 0A16 16 0 1 1 16 0A16 16 0 1 1 -16 0';
  const decor=(n&4)?'':path('M-6 -7V7M0 -11V11M6 -7V7','none','#094661',2.6);
  return vec(38,38,at(19,19,path(d,colors[n&1],'#fffbe4',2)+decor+dot(2.2,'#fff8ec',-4,-6)));
}
function accepts(filters,n,kind){
  const [a,b,c]=filters.map(v=>Number((n>>(v>>1))&1)===(v&1));
  return [a,!a,a&&b,a||b,(a&&b)||c,(a||b)&&c][kind];
}
add(0,'signal',{
  name:'分拣小站',brief:'给机器人设条件',
  skills:['判断单个属性','非与条件反转','同时满足两个条件','至少满足一个条件','复合条件的优先级'],
  make(c){
    let filters=signalCases[c.d][c.n];
    if(c.extra){
      const attrs=c.mix([0,2,4]);filters=filters.map((v,i)=>attrs[i]+c.int(0,1));
    }
    const kind=c.d===4?4+(c.n%2):c.d;
    const samples=c.mix(seq(8)),labels=samples.map(n=>accepts(filters,n,kind));
    return {filters,kind,samples,labels,start:{rules:filters.map(()=>-1)},test:'分拣',
      goal:'让机械手只收金框宝石',tip:'点下方条件切换，选中的会打勾',
      hint:['找出所有金框宝石共有的一种特征。','排除蓝框共有的特征，注意条件前的“非”。','一条条件不够，找金框同时具备的两种特征。','两组都可以收，满足其中一个条件就行。','先算括号里的两项，再和最后一项合起来。'][c.d],
      idea:['条件判断可以把同一批物品分成两组。','非会把真变成假，也把假变成真。','逻辑与要求两个条件都成立。','逻辑或允许两个条件同时成立。','括号指定了先计算哪一组条件。'][c.d]};
  },
  move(q,b,k){const i=q.filters.findIndex((_,i)=>k==='a'+i);if(i<0)return null;b.rules[i]=(b.rules[i]+1)%6;return b},
  solve(q){return q.filters.flatMap((v,i)=>Array(v+1).fill('a'+i))},
  html(q,b){
    const ready=!b.rules.includes(-1);
    const edit=i=>key('a'+i,features[b.rules[i]]||'？','切换条件 '+(i+1),'ge-test');
    const conditions=[edit(0),'非 '+edit(0),edit(0)+' 且 '+edit(1),edit(0)+' 或 '+edit(1),
      '('+edit(0)+' 且 '+edit(1)+') 或 '+edit(2),'('+edit(0)+' 或 '+edit(1)+') 且 '+edit(2)][q.kind];
    return wrap('sort',`<div class="ge-legend"><span>金框要收</span><span>蓝框放过</span></div>
      <div class="ge-shells">${join(q.samples,(n,i)=>{
        const take=ready&&accepts(b.rules,n,q.kind);
        return `<div class="${q.labels[i]?'ge-gold':''} ${b.flash===i?'ge-pop':''}">${shellToken(n)}${take?'<b>✓</b>':''}</div>`;
      })}</div>
      <div class="ge-filters">${conditions}</div>`);
  },
  judge(q,b){
    if(b.rules.includes(-1))return {ok:false,msg:'先点问号，填好每个判断条件。'};
    const i=q.samples.findIndex((v,i)=>accepts(b.rules,v,q.kind)!==q.labels[i]);
    if(i>=0)return {ok:false,msg:'第 '+(i<4?'一':'二')+' 排第 '+(i%4+1)+' 颗'+(q.labels[i]?'还没选中。':'应该放过。')};
    return {ok:true,msg:'八颗宝石全部分对！'};
  },
  frames(q,b){return b.rules.includes(-1)?[]:seq(8).map(flash=>({...b,flash}))}
});


// A call expands to its definition. Lowercase calls turn the drawing clockwise.
const functions=[
 [['12','','AA'],['03','','AA'],['21','','AA'],['10','','AA']],
 [['112','','A2A'],['223','','A3A'],['001','','A1A'],['330','','A0A']],
 [['12','11','ABA'],['22','32','BAB'],['10','01','ABBA'],['03','33','BABA']],
 [['12','1','BAB'],['23','3','ABB'],['01','0','BBA'],['32','2','ABAB']],
 [['11','22','ABab'],['23','32','ABa'],['01','10','BAb'],['33','22','BAba']]
];
function unfold(q,slots){
  const a=slots.slice(0,q.len);
  const b=(q.nested?a:[]).concat(slots.slice(q.len));
  return [...q.order].flatMap(ch=>{
    if(/[0-3]/.test(ch))return [+ch];
    const list=ch.toUpperCase()==='A'?a:b;
    return ch===ch.toUpperCase()?list:list.map(d=>d<0?d:mod(d+1));
  });
}
function functionCourse(c){
  if(c.extra){
    // Generate a simple path first: loops that cross themselves hide arrows.
    const part=n=>seq(n).map(()=>c.int(0,3)).join('');
    for(let trial=0;trial<64;trial++){
      const a=part(c.d===0||c.d===1?c.int(2,3):2),b=c.d<2?'':part(c.d===3?1:2);
      const order=[c.pick(['AA','AAA']),'A'+c.int(0,3)+'A',c.pick(['ABA','BAB','ABBA','BAAB']),
        c.pick(['ABA','BBA','ABB','BAB']),c.pick(['AaB','BAb','ABab','BAba','AbaB'])][c.d];
      if(a===b)continue;
      const steps=unfold({order,len:a.length,nested:c.d===3},[...a+b].map(Number));
      let x=0,y=0;const xs=[0],ys=[0],seen=new Set([0]);
      for(const d of steps){x+=vx[d];y+=vy[d];xs.push(x);ys.push(y);seen.add(x*100+y)}
      const span=arr=>Math.max(...arr)-Math.min(...arr);
      if(seen.size===steps.length+1&&span(xs)<=5&&span(ys)<=5&&span(xs)&&span(ys))return [a,b,order];
    }
  }
  return functions[c.d][c.n];
}
const star=path('M0 -15L4 -5L15 -5L6 3L10 14L0 8L-10 14L-6 3L-15 -5L-4 -5Z','#ffc84a','#fff8c2',2)+dot(1.6,'#953825',-4,0)+dot(1.6,'#953825',4,0);
function drawing(q,b){
  const all=unfold(q,b.slots),steps=all.slice(0,b.play??all.length);
  const xx=[0],yy=[0];
  for(const d of q.trace){xx.push(xx.at(-1)+vx[d]);yy.push(yy.at(-1)+vy[d])}
  const span=a=>Math.max(...a)-Math.min(...a);
  const X=i=>20+36*(xx[i]-Math.min(...xx)),Y=i=>20+36*(yy[i]-Math.min(...yy));
  const miss=steps.findIndex((v,i)=>v!==q.trace[i]),end=miss<0?steps.length:miss;
  const glows=join(q.trace,(d,i)=>bar(X(i),Y(i),X(i+1),Y(i+1),i<end?'#8bf5ac':'#ffdd81',8)+at((X(i)+X(i+1))/2,(Y(i)+Y(i+1))/2,`<g ${rot(d)}>${path('M-5 3L0 -3L5 3','none','#08637b',3)}</g>`)+dot(4,'#f7ffff',X(i),Y(i)));
  const error=miss>=0&&steps[miss]>=0?at(X(miss),Y(miss),txt(0,0,'×',30,'#ff8863')):'';
  return vec(span(xx)*36+40,span(yy)*36+40,glows+at(X(end),Y(end),star,'ge-float')+error);
}
add(0,'call',{
  name:'机械海星',brief:'写函数，点亮光轨',
  skills:['定义并重复调用','函数与单步交替','组合两个函数','函数内部调用','转向参数与复用'],
  make(c){
    const [a,b,raw]=functionCourse(c),angle=c.extra?c.int(0,3):0;
    const turn=k=>mod(+k+angle);
    const answer=[...a+b].map(turn);
    const q={answer,len:a.length,nested:c.d===3,order:raw.replace(/[0-3]/g,k=>String(turn(k)))};
    return {...q,trace:unfold(q,answer),start:{slots:answer.map(()=>-1),cursor:0},test:'运行',
      goal:'补好函数，点亮光轨',
      tip:['点箭头填 A，海星会重复调用','照调用顺序，单个箭头不填进 A','点空格或用箭头依次写好 A 和 B','B 会先调用 A，再走一步','↷ 表示本次函数中每步都向右转90°'][c.d],
      hint:['看海星前两个箭头，下一组应该完全一样。','中间有一个单独动作，不属于函数的定义。','找第一次调用 A 和 B 时经过的路线。','B 的前两步就是 A 的全部动作。','函数名后有 ↷ 时，上变右，右变下。'][c.d],
      idea:['一段动作取名为函数，以后就能反复调用。','调用结束后会回到主程序，继续下一条指令。','多个小函数能拼出不同的完整程序。','函数也能调用别的函数，避免重复写相同的步骤。','同一函数传入不同的旋转角度，就能画不同方向。'][c.d]};
  },
  move(q,b,k){
    const index=b.slots.findIndex((_,i)=>k==='s'+i);
    if(index>=0){b.cursor=index;return b}
    if(!/^[0-3]$/.test(k))return null;
    b.slots[b.cursor]=+k;
    const free=b.slots.indexOf(-1);
    b.cursor=free<0?(b.cursor+1)%b.slots.length:free;
    return b;
  },
  solve:q=>q.answer.map(String),
  html(q,b){
    const edit=(d,i)=>key('s'+i,signs[d]||'？','编辑第 '+(i+1)+' 格',b.cursor===i?'ge-focus':'');
    const order=[...q.order].map(k=>signs[k]||k.toUpperCase()+(/[ab]/.test(k)?'↷':''));
    return wrap('call',box('调用',tape(order),'ge-order')+
      `<div class="ge-call-grid"><div class="ge-map">${drawing(q,b)}</div>
        <div class="ge-defs"><div><span>A =</span> ${join(b.slots.slice(0,q.len),edit)}</div>
        ${b.slots.length>q.len?`<div>B = ${q.nested?'<strong>A</strong>':''}${join(b.slots.slice(q.len),(d,i)=>edit(d,i+q.len))}</div>`:''}</div></div>`+arrows());
  },
  judge(q,b){
    if(b.slots.includes(-1))return {ok:false,msg:'还有问号，点箭头填好函数。'};
    const i=unfold(q,b.slots).findIndex((d,j)=>q.trace[j]!==d);
    return i<0?{ok:true,msg:'整条光轨都亮起来了！'}:{ok:false,msg:'展开后第 '+(i+1)+' 步偏离了光轨。'};
  },
  frames(q,b){return seq(q.trace.length).map(i=>({...b,play:i+1}))}
});


// Each switch is a bit mask. BFS searches lamp states, not button sequences.
const links=[
 [['1','2','3','4'],5,15], [['2','4','1','3'],8,15], [['4','3','2','1'],2,15], [['3','1','4','2'],0,15],
 [['12','23','34','4'],5,15], [['1','12','23','34'],6,15], [['12','23','34','45','5'],17,31], [['1','12','23','34','45'],12,31],
 [['12','23','34','14'],0,15], [['12','23','34','45','15'],13,31], [['12','23','34','45','15'],1,31], [['12','23','34','45','15'],8,31],
 [['13','124','23','4'],6,13], [['14','24','3','123'],7,9], [['15','123','24','45','5'],22,15], [['124','25','135','4','35'],9,25],
 [['135','24','125','34','14'],12,3], [['13','245','14','235','45'],25,10], [['134','15','123','45','24'],30,11], [['12','134','35','245','15'],17,14]
];
const mask=s=>[...s].reduce((v,ch)=>v|1<<(+ch-1),0);
const lit=(v,i)=>!!(v&1<<i);
const bulb=on=>dot(12,on?'#ffdf56':'#28566e',0,-3,'stroke="'+(on?'#fff9bc':'#7bafbf')+'" stroke-width="2.5"')+
  (on?dot(3.2,'#fffdea',-4,-7):'')+bar(-5,10,5,10,'#b7dce2',4)+bar(-3,15,3,15,'#92b8c0',3);
function solveLamps(q){
  return bfs({v:q.begin},s=>s.v,s=>s.v===q.target,seq(q.masks.length).map(String),(s,k)=>({v:s.v^q.masks[k]}));
}
function lampBoard(q,b){
  const n=q.masks.length,a=seq(n),X=i=>i*54+27;
  const lines=join(a,i=>join(a,j=>{
    if(!lit(q.masks[i],j))return '';
    const selected=b.last===i;
    return `<path d="M${X(i)} 61 C${X(i)} 22 ${X(j)} 38 ${X(j)} 0" fill="none" stroke="${colors[i]}" stroke-width="${selected?4:2.4}" opacity="${b.last<0||selected?1:.48}" stroke-linecap="round" vector-effect="non-scaling-stroke" class="${selected?'ge-wire':''}"/>`;
  }));
  const towers=join(a,i=>{
    const yes=lit(b.lights,i),match=yes===lit(q.target,i);
    const base=path('M-11 39L-6 8H6L11 39Z','#fff4cf','#155665',1.4)+path('M-9 19L7 14L9 23L-10 28Z','#ff8065')+
      path('M-14 4H14V10H-14Z','#854e34','#ffdb8e')+path('M-11 -12L0 -21L11 -12Z','#ec7150','#ffdf9f');
    const light=dot(9,yes?'#fff69e':'#174360',0,-3,'stroke="'+(yes?'#ffb841':'#7199a7')+'" stroke-width="2"')+
      (yes?path('M-9 -6L-22 -12V6L-9 0M9 -6L22 -12V6L9 0','#ffdc718c'):'');
    return vec(52,62,at(26,22,base+light+txt(0,32,i+1,12,'#163f59')+txt(16,31,match?'✓':'',13,'#86ffb7')));
  });
  const target=join(a,i=>vec(24,24,dot(9,lit(q.target,i)?'#ffe46e':'#183e55',12,12,'stroke="#fff6ce" stroke-width="1.6"')));
  const levers=a.map(i=>{
    const angle=lit(b.set,i)?25:-25,fill=colors[i];
    const lever=vec(40,35,at(20,29,bar(-13,0,13,0,'#264960',7)+`<g transform="rotate(${angle})">${bar(0,0,0,-19,'#1c516c',6)+dot(7,fill,0,-19,'stroke="#20506a" stroke-width="2"')}</g>`));
    return key(i,lever+`<span>${q.tags[i].split('').join('·')}</span>`,'切换灯塔 '+q.tags[i].split('').join('、'),'ge-lever'+(b.last===i?' ge-focus':''));
  });
  return wrap('switch',`<div class="ge-legend"><span>目标灯色</span><span>已拨 ${b.count} 次</span></div>
    <div class="ge-wires"><div class="ge-lights">${target}</div><div class="ge-towers">${towers}</div>
      <svg class="ge-svg" viewBox="0 0 ${54*n} 61" preserveAspectRatio="none" aria-hidden="true">${lines}</svg>
    </div>${keys(levers)}`);
}
add(1,'switch',{
  name:'灯塔联动',brief:'拨拉杆，配灯色',
  skills:['一一对应开关','相邻灯的联动','首尾相连与奇偶','从目标反推开关','寻找最少操作次数'],
  make(c){
    let [tags,begin,target]=links[c.d*4+c.n];
    const n=tags.length;
    if(c.extra){
      tags=c.mix(tags);
      if(c.d>2)target=c.int(1,(1<<n)-1);
      begin=target;
      for(const s of c.mix(tags).slice(0,c.int(2,n)))begin^=mask(s);
      if(begin===target)begin^=mask(tags[0]);
    }
    const q={tags,begin,target,masks:tags.map(mask)};
    const solution=solveLamps(q);
    if(!solution)throw Error('lamp '+c.d+' '+c.n);
    return {...q,solution,start:{lights:begin,last:-1,set:0,count:0},test:'验灯',
      goal:c.d<3?'点亮所有灯塔':'让灯塔与上排灯色一致',
      tip:'点拉杆，标出的灯会一起亮灭',
      hint:'最少 '+solution.length+' 次。先拨标着 '+tags[+solution[0]].split('').join('·')+' 的拉杆。',
      idea:['每个开关只改变它连接的灯。','同一盏灯切换两次，就回到原来的状态。','每次同时切换两盏灯，亮灯数的奇偶性不变。','要改变的灯需被拨奇数次，其余要拨偶数次。','重复拨同一根拉杆两次会抵消，最短方案不用重复。'][c.d]};
  },
  move(q,b,k){
    if(!/^[0-4]$/.test(k)||!q.masks[k])return null;
    b.lights^=q.masks[k];b.set^=1<<+k;b.last=+k;b.count++;return b;
  },
  html:lampBoard,solve:q=>q.solution,
  judge(q,b){
    const mismatch=seq(q.tags.length).filter(i=>lit(b.lights^q.target,i));
    if(mismatch.length)return {ok:false,msg:'第 '+mismatch.map(i=>i+1).join('、')+' 盏灯还没对上。'};
    return {ok:true,msg:'灯塔信号一致！',optimal:b.count===q.solution.length,score:'拨动 '+b.count+' / 最少 '+q.solution.length};
  }
});


// The lock clues are jointly sufficient. The QA suite enumerates every candidate.
const locks=[
  [["01","02","10"],["20","21","01"],["12","02","21"],["21","20","12"]],
  [["120","021","031","103"],["230","132","321","203"],["302","320","120","012"],["031","130","120","201"]],
  [["213","012","132"],["132","230","213"],["301","320","130"],["023","213","230"]],
  [["112","021","023","011"],["313","031","303","311"],["220","302","221","213"],["122","201","132","121"]],
  [["2031","0022","2100","0003","0001"],["0310","0123","0000","3330","3310"],["1223","0231","3301","3320","3212"],["2332","3131","1323","3122","3121"]]
];
const shapes=['圆','钻','星','方'];
function jewel(v){
  if(v===-1)return '？';
  const art=[dot(12,colors[0]),path('M0 -14L12 -1L0 14L-12 -1Z',colors[1]),star,path('M-11 -11H11V11H-11Z',colors[3])][v];
  return vec(34,34,at(17,17,art+path('M-8 -3L-3 -8','none','#fffbe4',3)));
}
function compareGems(a,b){
  let exact=0,common=0;
  for(let i=0;i<a.length;i++)if(a[i]===b[i])exact++;
  for(const v of new Set(a))common+=Math.min(a.filter(k=>k===v).length,b.filter(k=>k===v).length);
  return [exact,common-exact];
}
const compatible=(q,b,r)=>{const [exact,near]=compareGems(b.code,r.row);return exact===r.exact&&(!q.offset||near===r.near)};
add(1,'deduce',{
  name:'宝箱密码',brief:'从线索找出密码',
  skills:['排除不可能的位置','交叉验证多条线索','区分位置和种类','重复项计数','多约束下的唯一解'],
  make(c){
    const [raw,...guesses]=locks[c.d][c.n];
    const palette=seq(c.d===0?3:4),swap=c.extra?c.mix(palette):palette;
    const position=c.extra?c.mix(seq(raw.length)):seq(raw.length);
    const convert=s=>position.map(i=>swap[+s[i]]);
    const answer=convert(raw);
    const clues=guesses.map(g=>{
      const row=convert(g),[exact,near]=compareGems(answer,row);
      return {row,exact,near};
    });
    return {answer,clues,palette,unique:c.d<3,offset:c.d>=2,start:{code:answer.map(()=>-1),cursor:0},test:'开箱',
      goal:'填出宝石密码'+(c.d<3?'，不重复':'，可重复'),
      tip:c.d<2?'点宝石填空，✓ 是位置正确的颗数':'点宝石，✓ 对位，⇄ 种类对但错位',
      hint:['先看零颗对位的那行，排除那两个位置。','各行的对位数必须同时符合，试着逐格排除。','同一种宝石若错位，只可能在其余空格中。','每颗宝石只能计一次，先数对位，再配错位。','先找能确定的种类，再用对位数检查顺序。'][c.d],
      idea:['不符合线索的候选答案可以直接排除。','把线索放在一起，可以逐步缩小答案范围。','种类对但位置错，也能用来推理其他位置。','配对时不能重复使用同一颗宝石。','每加一条限制，都可能排除一批候选密码。'][c.d]};
  },
  move(q,b,k){
    const i=b.code.findIndex((_,j)=>k==='s'+j);
    if(i>=0){b.cursor=i;return b}
    if(!q.palette.map(String).includes(k))return null;
    b.code[b.cursor]=+k;
    const free=b.code.indexOf(-1);
    b.cursor=free<0?(b.cursor+1)%b.code.length:free;
    return b;
  },
  solve:q=>q.answer.map(String),
  html(q,b){
    const complete=!b.code.includes(-1);
    return wrap('lock',`<div class="ge-clues">${join(q.clues,(r,i)=>`<div class="ge-row ${complete?(compatible(q,b,r)?'ge-pass':'ge-wrong'):''}">
      <span>${i+1}</span><div>${join(r.row,jewel)}</div><strong>✓ ${r.exact}</strong>${q.offset?'<strong>⇄ '+r.near+'</strong>':''}
    </div>`)}</div>
    <div class="ge-slots">${join(b.code,(v,i)=>key('s'+i,jewel(v),'密码第 '+(i+1)+' 位',i===b.cursor?'ge-focus':''))}</div>
    ${keys(q.palette.map(i=>key(i,jewel(i),shapes[i]+'形宝石','ge-jewel'))) }`);
  },
  judge(q,b){
    if(b.code.includes(-1))return {ok:false,msg:'点下方的宝石，把问号填满。'};
    if(q.unique&&new Set(b.code).size!==b.code.length)return {ok:false,msg:'这把锁的宝石不能重复。'};
    const i=q.clues.findIndex(r=>!compatible(q,b,r));
    return i<0?{ok:true,msg:'所有线索都对上了！'}:{ok:false,msg:'第 '+(i+1)+' 条线索不符合，再数一次。'};
  }
});


// Four parallel channels. The arrows on the operation row describe the transform.
const binaryCases=[
 [[1,0],[3,0],[5,0],[6,0]],
 [[1,0],[3,0],[7,0],[11,0]],
 [[5,3],[14,10],[8,13],[11,7]],
 [[3,1],[12,0],[13,1],[11,0]],
 [[3,10],[14,6],[9,3],[11,5]]
];
function encode(q,v){
  switch(q.op){
    case 0:return v;
    case 1:return (v+1)&15;
    case 2:return v^q.param;
    case 3:return q.param?(v<<1)&15:v>>1;
    default:return ((v<<1|v>>3)&15)^q.param;
  }
}
const binary=(num,width=4)=>num.toString(2).padStart(width,'0');
function bitPlan(q){
  let best;
  for(let v=0;v<1<<q.width;v++)if(encode(q,v)===q.target){
    const plan=seq(q.width).filter(i=>lit(v,i)).map(String);
    if(!best||plan.length<best.length)best=plan;
  }
  return best;
}
add(1,'bits',{
  name:'星光电报',brief:'翻灯泡，发二进制',
  skills:['二进制位权','加一与连续进位','按位异或','左右移位和截断','循环移位再异或'],
  make(c){
    const width=c.d===0?3:4;
    let [v,param]=binaryCases[c.d][c.n];
    if(c.extra){
      if(c.d===2||c.d===4)param=c.int(1,14);
      if(c.d===3)param=c.int(0,1);
      if(c.d===3)v=param?c.int(1,7):c.int(1,7)*2;
      else v=c.int(1,(1<<width)-1);
    }
    const q={op:c.d,param,width};
    q.target=encode(q,v);
    const opText=['按位权相加','加 1，只留四位','异或 '+binary(param),param?'左移一位，右边补 0':'右移一位，左边补 0','循环左移，再异或 '+binary(param)][c.d];
    return {...q,opText,start:{value:0,count:0},test:'发送',goal:'让输出等于 '+q.target,
      tip:['点亮灯泡，亮灯的数相加就是输出','点灯设输入，遇到 1 加 1 就进位','点灯设输入，异或 1 会翻转这一位','点灯设输入，移出边界的位会消失','最左位绕回最右，再按掩码翻转'][c.d],
      hint:['先点不超过目标的最大数，再凑剩下的数。','从目标减去 1 倒推。四位全亮再加一会归零。','把目标与同一个掩码再做一次异或，就得到输入。','从输出反方向移一格，空出来的位可以自由选。','先把目标与掩码异或，再把结果循环右移。'][c.d],
      idea:['从右向左，二进制每一位的权重都会翻倍。','连续的末尾 1 加一后会变为 0，并向高位进位。','两位不同则异或为 1，相同则为 0。','普通移位会丢掉移出边界的位，可能有多个输入。','想反推连续两次操作，先撤销后发生的那次。'][c.d]};
  },
  solve:bitPlan,
  move(q,b,k){if(!/^[0-3]$/.test(k)||+k>=q.width)return null;b.value^=1<<+k;b.count++;return b},
  html(q,b){
    const ports=seq(q.width).reverse(),result=encode(q,b.value);
    const row=(label,v,compare)=>box(label,`<div class="ge-digits">${join(ports,i=>`<span class="${lit(v,i)?'ge-on':''} ${compare&&lit(v^q.target,i)?'ge-wrong':''}">${+lit(v,i)}</span>`)}</div><strong>= ${v}</strong>`);
    const board=keys(ports.map(i=>key(i,vec(34,34,at(17,17,bulb(lit(b.value,i))))+`<strong>${1<<i}</strong>`,'切换位权 '+(1<<i),'ge-bulb'+(lit(b.value,i)?' ge-on':''))));
    return wrap('binary',row('目标',q.target,false)+row('输出',result,true)+
      `<div class="ge-op">↑ ${q.opText} ↑</div>`+row('输入',b.value,false)+board);
  },
  judge(q,b){
    const result=encode(q,b.value);
    if(result!==q.target)return {ok:false,msg:'现在输出是 '+result+'，目标是 '+q.target+'。'};
    return {ok:true,msg:'信号一致，电报已送达！'};
  }
});


// Coral tiles are triples of ink, bearing and pearl count.
const motifs=[
 [['01','0','0'],['012','0','0'],['001','0','0'],['0110','0','0']],
 [['0','0123','0'],['1','0321','0'],['2','0202','1'],['0','1230','1']],
 [['2','0','0123'],['1','0','3210'],['0','0','02'],['2','0','0131']],
 [['012','0123','0'],['01','0321','1'],['12','0','0123'],['201','2','3210']],
 [['01','00112233','01122330'],['02','03122130','30211203'],['12','03122130','03122130'],['21','30211203','00112233']]
];
function coral([ink,bearing,count]){
  const fill=colors[ink],body=path('M0 12V-10M0 5Q-10 5 -10 -4M0 0Q9 0 9 -7','none',fill,5)+
    path('M-6 -10L0 -17L6 -10Z',fill)+dot(3,fill,-10,-6)+dot(3,fill,9,-8);
  const pearls=join(seq(count+1),i=>dot(2.6,'#fff6bd',(i-count/2)*7,19));
  return vec(44,46,at(22,20,`<g ${rot(bearing)}>${body}</g>`+pearls));
}
function motifPlan(q){
  const keys=[];
  q.holes.forEach((i,j)=>{
    if(j>0)keys.push('s'+j);
    q.axes.forEach(a=>{
      const steps=mod(q.tiles[i][a]-q.start.paint[j][a],a===0?3:4);
      keys.push(...Array(steps).fill(String(a)));
    });
  });
  return keys;
}
const paintNames=['换颜色','右转','加珍珠'];
add(1,'pattern',{
  name:'珊瑚图腾',brief:'找规律，修补图腾',
  skills:['识别最小循环节','旋转角度递推','周期计数','并行追踪两个规律','拆分奇偶子序列'],
  make(c){
    const motif=motifs[c.d][c.n],ink=c.extra?c.mix([0,1,2]):[0,1,2];
    const turn=c.extra?c.int(0,3):0,step=c.extra?c.int(0,3):0;
    const tiles=seq(8).map(i=>motif.map((s,j)=>{
      const v=+s[i%s.length];return j===0?ink[v]:mod(v+(j===1?turn:step));
    }));
    const axes=[[0],[1],[2],c.n<2?[0,1]:[0,2],[1,2]][c.d];
    const holes=c.d<3?[c.extra?c.int(4,7):[6,7,5,7][c.n]]:[6,7];
    const paint=holes.map((i,j)=>tiles[i].map((v,k)=>axes.includes(k)?mod(v+1+((j+c.n)%2),k===0?3:4):v));
    return {tiles,holes,axes,start:{paint,pick:0},goal:'照顺序修好虚线框内的珊瑚',test:'检查',
      tip:'按数字顺序，点虚线框再用下方按钮',
      rule:['颜色每 '+motif[0].length+' 格重复','看珊瑚尖朝向','数下方珍珠，4 颗再加会变 1 颗',c.n<2?'颜色与朝向分别变化':'颜色与珍珠分别变化','同色一组，隔一格接着看'][c.d],
      hint:['从第一格开始，找一段重复出现的色块。','看尖端每次转了几个直角，再按同样方向转。','只数珍珠，找出整段重复的数量变化。','先修颜色，再单独观察另一种变化。','先只看 1、3、5、7 格，再看偶数格。'][c.d],
      idea:['重复排列中，最短的重复片段叫最小循环节。','一圈有四个直角，转满一圈会回到原来的朝向。','数量也能按固定周期循环，不一定一直增加。','分别分析每个属性，能把复杂规律拆成小规律。','把交错的序列按奇偶位置拆开，规律就清楚了。'][c.d]};
  },
  move(q,b,k){
    const j=q.holes.findIndex((_,i)=>k==='s'+i);
    if(j>=0){b.pick=j;return b}
    if(!q.axes.map(String).includes(k))return null;
    b.paint[b.pick][+k]=mod(b.paint[b.pick][+k]+1,k==='0'?3:4);return b;
  },
  solve:motifPlan,
  html(q,b){
    const tiles=join(q.tiles,(tile,i)=>{
      const j=q.holes.indexOf(i),art=`<span>${i+1}</span>`+coral(j<0?tile:b.paint[j]);
      return j<0?'<div>'+art+'</div>':key('s'+j,art,'修补第 '+(i+1)+' 格','ge-patch'+(j===b.pick?' ge-focus':''));
    });
    return wrap('coral',`<div class="ge-rule">${q.rule}</div><div class="ge-tiles">${tiles}</div>`+
      keys(q.axes.map(i=>key(i,['◉ ','↷ ','＋ '][i]+paintNames[i],paintNames[i]))));
  },
  judge(q,b){
    for(let j=0;j<q.holes.length;j++){
      const i=q.holes[j],v=q.axes.find(k=>q.tiles[i][k]!==b.paint[j][k]);
      if(v!==undefined)return {ok:false,msg:'第 '+(i+1)+' 格的'+['颜色','朝向','珍珠数'][v]+'还没对上。'};
    }
    return {ok:true,msg:'图腾修好了！'};
  }
});


// The four bits are four simultaneous tests, one for each jellyfish.
const gateNames=['与','或','异或','同或'];
const gate=(a,b,k)=>a<0||b<0||k<0?-1:[a&b,a|b,a^b,15^(a^b)][k];
const circuitCases=[
 [[12,10,0],[9,3,1],[7,6,0],[4,9,1]],
 [[12,10,2],[9,3,3],[5,4,2],[6,11,3]],
 [[12,10,3,0,1],[13,6,10,1,0],[5,12,7,2,0],[10,14,9,0,2]],
 [[12,10,9,6,0,1,2],[7,12,11,5,1,0,0],[8,5,4,9,2,0,1],[6,9,4,12,0,2,1]],
 [[7,13,9,10,2,0,1],[14,11,12,3,0,1,2],[9,4,12,6,1,2,0],[3,6,10,9,2,2,1]]
];
function gateOutput(q,gates){
  const v=q.inputs.slice(),paths=q.inputs.length===2?[[0,1]]:q.inputs.length===3?[[0,1],[3,2]]:[[0,1],[2,3],[4,5]];
  const rows=paths.map(([x,y],i)=>{
    const a=v[x],b=v[y],k=gates[i]??q.fixed,out=gate(a,b,k);
    v.push(out);return {a,b,k,out,x,y};
  });
  return {rows,value:v.at(-1)};
}
const jelly=(on)=>{
  const ink=on?'#ffe27b':'#7aaaca';
  return vec(44,44,at(22,22,(on?dot(21,'#fee78647'):'')+
    path('M-10 2Q-16 6 -10 12Q-6 16 -12 19M0 3Q-5 9 0 14V18M10 4Q15 10 10 16','none',ink,3)+
    path('M-17 0Q-17 -17 0 -17Q17 -17 17 0Q13 6 8 2Q4 7 0 3Q-4 7 -8 2Q-13 6 -17 0Z',on?'#ffbf58':'#235275',ink,2)+
    dot(2.2,on?'#55311a':'#b0d3e8',-6,-4)+dot(2.2,on?'#55311a':'#b0d3e8',6,-4)));
};
function signalStrip(v){
  return `<span class="ge-strip">${join([3,2,1,0],i=>`<i class="${v<0?'ge-dim':lit(v,i)?'ge-hot':''}">${v<0?'·':+lit(v,i)}</i>`)}</span>`;
}
function circuitPlan(q){
  const options=q.menu,slots=q.start.choices.length;
  let best;
  for(let i=0;i<options.length**slots;i++){
    const digits=seq(slots).map(j=>Math.floor(i/options.length**j)%options.length);
    if(gateOutput(q,digits.map(d=>options[d])).value!==q.target)continue;
    const commands=digits.flatMap((d,j)=>Array(d+1).fill(String(j)));
    if(!best||commands.length<best.length)best=commands;
  }
  return best;
}
add(1,'circuit',{
  name:'电路水母',brief:'接逻辑门，亮水母',
  skills:['与门和或门','相同或不同的判断','两级逻辑门串联','并联分支合并','综合设计组合电路'],
  make(c){
    const size=[2,2,3,4,4][c.d];
    const raw=circuitCases[c.d][c.n],answer=raw.slice(size),inputs=raw.slice(0,size);
    const shuffle=c.extra?c.mix(seq(4)):seq(4);
    const q={inputs:inputs.map(n=>shuffle.reduce((s,j)=>(s<<1)+Number(lit(n,j)),0)),
      menu:c.d===0?[0,1]:c.d===1?[2,3]:[0,1,2],fixed:c.d===3?answer[2]:null};
    const target=gateOutput(q,answer).value;
    return {...q,target,start:{choices:Array(answer.length-(c.d===3?1:0)).fill(-1)},test:'通电',
      goal:'让四只水母符合目标灯色',
      tip:'点门切换规则，从左到右逐列算',
      rule:['与 = 都亮　或 = 至少一个亮','异或 = 不同　同或 = 相同','与 都亮　或 有亮　异或 不同'][Math.min(2,c.d)],
      hint:['先看只有一个 1 的位置，目标在那里亮吗？','比较每一列的两个数，看目标要相同还是不同。','上排的结果会成为下排的第一个输入。','最后一扇门是固定的，先看它需要哪两路输入。','每排的结果会传到末排。试着从目标反推。'][c.d],
      idea:['逻辑门用相同的规则同时处理四组输入。','异或与同或的结果恰好相反。','一个逻辑门的输出可以作为另一个门的输入。','两条互不依赖的分支可以同时求值。','不同的电路可能对同一组输入给出相同的结果。'][c.d]};
  },
  move(q,b,k){
    if(!/^[0-2]$/.test(k)||+k>=b.choices.length)return null;
    b.choices[k]=q.menu[(q.menu.indexOf(b.choices[k])+1)%q.menu.length];return b;
  },
  solve:circuitPlan,
  html(q,b){
    const r=gateOutput(q,b.choices),target=join([3,2,1,0],i=>`<div>${jelly(r.value>=0&&lit(r.value,i))}
      <span class="${lit(q.target,i)?'ge-hot':''}">${+lit(q.target,i)}</span></div>`);
    const wires=join(r.rows,({a,b:k2,k,out},i)=>{
      const control=i>=b.choices.length?`<span class="ge-fixed">${gateNames[k]}</span>`:key(i,gateNames[k]||'？','切换第 '+(i+1)+' 个门','ge-gate');
      return `<div class="ge-channel">${signalStrip(a)}${control}${signalStrip(k2)}<span>→</span>${signalStrip(out)}</div>`;
    });
    return wrap('circuit',`<div class="ge-fish"><strong><span>输出</span><span>目标</span></strong>${target}</div><div class="ge-rule">${q.rule}</div>${wires}`);
  },
  judge(q,b){
    if(b.choices.includes(-1))return {ok:false,msg:'点问号，给每个位置接上逻辑门。'};
    const value=gateOutput(q,b.choices).value;
    const failed=[3,2,1,0].findIndex(i=>lit(value^q.target,i));
    return failed<0?{ok:true,msg:'四路信号都正确！'}:{ok:false,msg:'从左数第 '+(failed+1)+' 路不符，看看这一列。'};
  }
});
})();
