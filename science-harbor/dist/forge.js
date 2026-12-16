(()=>{
  'use strict';
  const {modes,array,stamp,button,same}=Science;
  const amber='#ffbc39',soft='#fff8cf',cyan='#53d9e1',red='#ef5948',blue='#2178b6',ink='#05425b',green='#139d84';
  const group=(x,y,s,a=0)=>`<g transform="translate(${x} ${y}) rotate(${a})">${s}</g>`;
  const text=(x,y,t,size=16,fill=ink)=>`<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle" dominant-baseline="central" font-weight="900" fill="${fill}">${t}</text>`;
  const rect=(x,y,w,h,c,r=3,stroke='none',sw=2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${r}" stroke="${stroke}" stroke-width="${sw}"/>`;
  const circle=(x,y,r,c,s='none',sw=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${s}" stroke-width="${sw}"/>`;
  const path=(d,c,s='none',w=2)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
  const line=(x,y,a,b,c=ink,w=3)=>path(`M${x} ${y}L${a} ${b}`,'none',c,w);
  const svg=(w,h,s,cls='')=>`<svg viewBox="0 0 ${w} ${h}" aria-hidden="true" class="${cls}" stroke-linejoin="round" stroke-linecap="round">${s}</svg>`;
  const all=(n,fn)=>array(n).map(fn).join('');
  const panel=(s,extra='')=>`<div class="fg-world ${extra}">${s}</div>`;
  const flex=(s,extra='')=>`<div class="fg-row ${extra}">${s}</div>`;
  const grid=(cols,s,extra='')=>`<div class="fg-grid ${extra}" style="--fg-cols:${cols}">${s}</div>`;
  const ctl=(k,label,on=null,cls='',aria='')=>button(String(k),label,`fg-key ${cls}`,`${on==null?'':`aria-pressed="${!!on}"`} ${aria?`aria-label="${aria}"`:''}`);
  const badge=n=>`<i class="fg-index">${n}</i>`;
  const deck=(s,cls='')=>`<div class="fg-game ${cls}">${s}</div>`;
  const sig=(x,y)=>circle(x,y,4,amber,'#b67131')+circle(x-1,y-1,1,'white');
  const plate=(x,y,w,t,size=16,c=ink)=>rect(x-w/2,y-12,w,24,c,12)+text(x,y,t,size,soft);
  const plank=(x,y,w,h=12)=>rect(x,y,w,h,'#e8a34d',4,'#874525',2)+line(x+4,y+3,x+w-4,y+3,'#ffe29e',2);
  const fill=n=>array(n).map(()=>0);
  const cycle=(v,delta,n)=>(v+delta+n)%n;
  const orderTag=(b,i)=>b.includes(i)?badge(b.indexOf(i)+1):'';
  function mismatched(c,answer,radix){
    const next=answer.map((v,i)=>c.int(0,radix[i]-1));
    if(same(next,answer))next[0]=(answer[0]+1)%radix[0];
    return next;
  }
  function apply(q,b,k){
    const op=q.op;
    if(op==='sort'){
      if(!/^\d+$/.test(k)||+k>=q.answer.length)return;
      const i=b.indexOf(+k);
      return i<0?b.concat(+k):b.slice(0,i);
    }
    if(op==='single'&&/^\d+$/.test(k)&&+k<q.count)return [+k];
    if(op==='set'&&/^\d-\d$/.test(k)){
      const [i,v]=k.split('-').map(Number);
      if(i>=b.length||v>=q.radix[i])return;
      b[i]=v;return b;
    }
    if(op==='step'&&/^[+-]\d$/.test(k)){
      const i=+k[1];
      if(i>=b.length)return;
      b[i]=Math.max(0,Math.min(q.radix[i]-1,b[i]+(k[0]==='+'?1:-1)));return b;
    }
    if(op==='cycle'&&/^\d+$/.test(k)&&+k<b.length){
      b[+k]=(b[+k]+1)%q.radix[+k];return b;
    }
  }
  function solve(q,b){
    const keys=[];
    if(q.op==='sort'){
      let i=0;
      while(i<b.length&&q.answer[i]===b[i])i++;
      if(i<b.length)keys.push(b[i]);
      return keys.concat(q.answer.slice(i)).map(String);
    }
    if(q.op==='single')return same(b,q.answer)?[]:[String(q.answer[0])];
    for(let i=0;i<q.answer.length;i++){
      if(b[i]===q.answer[i])continue;
      if(q.op==='set'){keys.push(i+'-'+q.answer[i]);continue}
      const n=q.radix[i],steps=cycle(q.answer[i],-b[i],n);
      if(q.op==='step')keys.push(...Array(Math.abs(q.answer[i]-b[i])).fill((q.answer[i]<b[i]?'-':'+')+i));
      else keys.push(...Array(steps).fill(String(i)));
    }
    return keys.map(String);
  }
  function register(id,opts,tasks){
    const pick=q=>tasks[q.kind];
    const check=(q,b)=>pick(q).check?pick(q).check(q,b):same(b,q.answer);
    modes[id]={...opts,
      make(c){
        const kind=c.n%4;
        const q={kind,...tasks[kind].make(c)};
        q.key=stamp([id,q]);
        return q;
      },
      apply(q,b,k){return (pick(q).apply||apply)(q,b,k)},
      solve(q,b){return check(q,b)?[]:(pick(q).solve||solve)(q,b)},
      check,
      html(q,b){return deck(pick(q).html(q,b),`fg-${id}-${q.kind}`)},
      clue(q,b){return pick(q).clue(q,b)},
      error(q,b){return pick(q).error(q,b)}
    };
  }
  // Magnetic materials and navigating with poles.
  const cargo=[
    ['铁钉',1,()=>group(40,30,rect(-4,-23,8,39,'#a5c7d8',2,ink)+path('M-4 16H4L0 24Z','#aacbd7',ink)+rect(-11,-24,22,7,'#e4f0f4',3,ink),42)],
    ['铁环',1,()=>circle(40,30,21,'none',ink,12)+circle(40,30,21,'none','#b3d5df',8)+path('M21 29Q23 13 37 11','none','#fff',3)],
    ['铁夹',1,()=>group(40,30,path('M12 15V-13Q12 -25 0 -25T-12 -13V14Q-12 24 -3 24T6 14V-11Q6 -17 0 -17T-6 -11V11','none',ink,5)+path('M12 15V-13Q12 -25 0 -25T-12 -13V14Q-12 24 -3 24T6 14V-11Q6 -17 0 -17T-6 -11V11','none','#c6e6e5',2),39)],
    ['铁片',1,()=>group(40,30,rect(-22,-16,44,32,'#87acbf',4,ink)+line(-16,10,4,-10,'#d7f2fa',5)+line(-3,10,15,-8,'#d7f2fa',2),-14)],
    ['木块',0,()=>path('M18 17L39 6L62 16L62 42L42 55L18 45Z','#dc9344','#8a4919')+path('M18 17L39 6L62 16L41 28Z','#ffdb8b','#8a4919')+path('M41 28L62 16V42L41 55Z','#b66830','#8a4919')+line(24,27,34,32,'#a15c21')+line(24,36,32,39,'#af6425')],
    ['玻璃珠',0,()=>circle(40,30,23,'#bdedfc','#0c7393')+path('M23 36Q43 50 60 22Q60 50 40 51Q26 52 23 36','#41cde1')+circle(33,18,6,'#fff')+circle(43,21,2,'#fff')],
    ['纯铜片',0,()=>group(40,30,rect(-23,-17,46,34,'#d77446',4,'#862e2a')+line(-17,11,4,-11,'#ffc383',6)+line(-4,11,14,-8,'#ffe1ac',3),-14)],
    ['铝环',0,()=>circle(40,30,21,'none','#537685',12)+circle(40,30,21,'none','#e3eff1',8)+path('M21 29Q23 13 37 11','none','#fff',3)],
    ['橡皮',0,()=>group(40,30,rect(-25,-14,50,28,'#f68988',5,'#a04040')+rect(-10,-14,22,28,'#6abaff',2,'#127199')+line(-7,-9,8,-9,'white',3),-24)]
  ];
  const magnetFish={
    make(c){
      const picks=c.d===0?4:6,yes=c.d===0?1:c.d===1?2:c.int(2,3);
      const ids=c.mix([...c.mix([0,1,2,3]).slice(0,yes),...c.mix([4,5,6,7,8]).slice(0,picks-yes)]);
      return {op:'cycle',ids,radix:ids.map(()=>2),start:fill(picks),answer:ids.map(i=>cargo[i][1]),
        skill:'磁性材料',goal:'捞起能被磁铁吸住的',instruction:`点选 ${yes} 件 · 看清它的材料`,idea:'普通磁铁能吸住铁，不能吸住所有金属'};
    },
    html(q,b){return grid(b.length/2,q.ids.map((i,j)=>ctl(j,svg(80,60,cargo[i][2]())+`<b>${cargo[i][0]}</b>`+(b[j]?badge('✓'):''),b[j],'fg-item')).join(''))},
    clue:()=> '留意材料名里带“铁”的物品',
    error:(q,b)=>{const i=b.findIndex((v,i)=>v&&!q.answer[i]);return i<0?'还有铁制品没捞到':cargo[q.ids[i]][0]+'吸不起来，再点一次放下'}
  };
  function bar(x,y,w,h,v){
    const ends=v?[[blue,'S'],[red,'N']]:[[red,'N'],[blue,'S']];
    return group(x,y,all(2,i=>rect(w*i/2,0,w/2,h,ends[i][0],3)+line(w*i/2+5,4,w*(i+1)/2-5,4,'#fff6',2)+text(w*(.25+.5*i),h/2,ends[i][1],Math.min(h*.65,w*.3),'white')));
  }
  const poleTrain={
    make(c){
      const n=2+c.d,first=c.int(0,1),repel=array(n-1).map(()=>c.int(0,1)),answer=[];
      for(let i=0;i<n-1;i++)answer.push((i?answer[i-1]:first)^repel[i]);
      const radix=answer.map(()=>2);
      return {op:'cycle',first,repel,radix,start:mismatched(c,answer,radix),answer,goal:n>2?'让每对磁铁照箭头走':repel[0]?'让两块磁铁推开':'让两块磁铁靠拢',
        skill:'磁极作用',instruction:'点磁铁翻面 · 左边第一块固定',idea:'磁极同名相斥，异名相吸'};
    },
    html(q,b){
      const n=b.length+1,step=320/n;
      const top=all(n-1,i=>{
        const t=q.repel[i],x=step*(i+1);
        return group(x,34,rect(-34,-27,68,53,t?'#ffebbf':'#d4ffea',12,t?'#be612a':'#0e957c')+text(0,-12,t?'推开':'靠拢',15)+text(0,8,t?'← →':'→ ←',20,t?'#ad3618':'#046349'));
      });
      const lineUp=[q.first,...b].map((v,i)=>{
        const label=svg(80,55,bar(2,6,76,40,v))+`<b>${i?'翻面 ↻':'固定'}</b>`;
        return i?ctl(i-1,label,null,'fg-block',`第${i+1}块磁铁，翻面`):`<span class="fg-anchor">${label}</span>`;
      }).join('');
      return panel(svg(320,86,top+all(n-1,i=>line((i+1)*step,60,(i+1)*step,85,'#147581',2))))+flex(lineUp,'fg-train');
    },
    clue:()=> '看相邻两端 · N 对 S 会靠拢',
    error:(q,b)=>{const i=b.findIndex((v,i)=>v!==q.answer[i]);return `从左数第 ${i+1} 对磁铁会${q.repel[i]?'靠拢':'推开'}`}
  };
  const directions=['北','东','南','西'];
  const needle=(x,y,a,r=22)=>group(x,y,path(`M0 ${-r}L${r*.35} 0H${-r*.35}Z`,red,'#982e22',1.4)+path(`M0 ${r}L${r*.35} 0H${-r*.35}Z`,blue,ink,1.4)+circle(0,0,3,amber,ink,1.5),a);
  const island=(x,y)=>group(x,y,path('M-17 9Q-11 -5 0 -4Q14 -5 17 9Q0 14 -17 9','#ffe299','#b28636',1)+path('M1 5Q-6 -3 -1 -10','none','#9a6532',3)+path('M-1 -10Q-10 -16 -14 -6Q-7 -11 -1 -10Q1 -19 12 -12Q4 -12 -1 -10Q8 -12 11 -4Z','#3bb674','#1a8057',2));
  const sail=(x,y)=>group(x,y,path('M-16 4H16L9 12H-9Z',red,'#8d352d')+path('M0 2V-17L13 1Z','#fffde6',ink)+line(0,-16,-8,1,'#ffb734'));
  const compass={
    make(c){
      const north=c.d?c.int(0,3):0,count=c.d+1;
      const corners=c.pick([[0,1,2],[1,0,1],[2,1,0],[3,2,1],[2,3,0],[0,3,2],[1,2,3],[3,0,1]]);
      const route=corners.slice(0,count),answer=route.map(v=>cycle(v,-north,4));
      return {op:'route',north,route,answer,start:[],skill:'指南针方位',goal:'给小船定航向',instruction:'红针指北 · 依次点出每段方向',idea:'面对北方时，右手边是东，左手边是西'};
    },
    apply(q,b,k){if(k==='back')return b.slice(0,-1);if(!/^[0-3]$/.test(k))return;return b.length===q.route.length?b.slice(0,-1).concat(+k):b.concat(+k)},
    solve(q,b){
      let i=0;while(i<b.length&&q.answer[i]===b[i])i++;
      return Array(b.length-i).fill('back').concat(q.answer.slice(i).map(String));
    },
    html(q,b){
      const x=[0],y=[0];
      for(const d of q.route){x.push(x.at(-1)+[0,1,0,-1][d]);y.push(y.at(-1)+[-1,0,1,0][d])}
      const coord=(a,z,i)=>z+59*(a[i]-(Math.max(...a)+Math.min(...a))/2);
      const X=i=>coord(x,95,i),Y=i=>coord(y,88,i);
      let art=circle(257,88,49,soft,'#d59243',5)+circle(257,88,37,'#fffbe9','#4b979d',2)+needle(257,88,q.north*90,29);
      const d=q.north;
      art+=text(257+[0,38,0,-38][d],88+[-38,0,38,0][d],'北',15,'#a92317');
      for(let i=0;i<q.route.length;i++){
        art+=line(X(i),Y(i),X(i+1),Y(i+1),ink,4)+group((X(i)+X(i+1))/2,(Y(i)+Y(i+1))/2,path('M-7 5L0 -5L7 5','none',ink,4),q.route[i]*90);
        art+=i?circle(X(i),Y(i),6,soft,ink):sail(X(0),Y(0));
      }
      art+=island(X(q.route.length),Y(q.route.length));
      return panel(svg(320,176,art))+flex(q.route.map((_,i)=>`<span class="fg-step">${directions[b[i]]||i+1}</span>`).join(' → '),'fg-path')+flex(directions.map((a,i)=>ctl(i,a)).join('')+ctl('back','撤回',null,'fg-back'));
    },
    clue:q=>'从红针起，顺时针是北、东、南、西',
    error:(q,b)=>{const i=q.answer.findIndex((v,j)=>v!==b[j]);return b[i]==null?'还差航向，继续点':'第 '+(i+1)+' 段方向不对 · 点撤回'}
  };
  const field={
    make(c){
      const right=c.int(0,1),n=c.d?2:1,sides=n===1?[c.int(0,1)]:[0,1],radix=sides.map(()=>4);
      const answer=sides.map(()=>(right?1:3));
      return {op:'cycle',right,sides,radix,start:mismatched(c,answer,radix),answer,skill:'磁场方向',
        goal:'小磁针的红端朝哪边',instruction:'点下方按钮转针 · 红端是 N 极',idea:'条形磁铁两端外侧，红端远离 N、指向 S'};
    },
    html(q,b){
      const diagram=bar(91,52,138,60,q.right)+all(2,i=>line(54+i*184,82,80+i*184,82,ink,2))+
        all(2,i=>{
          const x=i?277:43,j=q.sides.indexOf(i);
          return j<0?'':circle(x,82,34,soft,ink,2)+needle(x,82,b[j]*90,27)+text(x,129,i?'右针':'左针');
        });
      return panel(svg(320,158,diagram))+flex(q.sides.map((i,j)=>ctl(j,(i?'右针':'左针')+' ↻')).join(''));
    },
    clue:()=> '红端和磁铁的 N 极会相互排斥',
    error:()=> '磁针的红端会被 S 极吸引，再想想'
  };
  register('magnet',{name:'磁力探险',brief:'翻磁铁，给小船领航',skill:'磁力与方向',scene:'dock',test:'试一试',win:'对上啦！'},[magnetFish,poleTrain,compass,field]);
  const stringLength=[120,96,80,72,60,48];
  const strings={
    make(c){
      const n=c.d+3,notes=c.mix(array(stringLength.length)).slice(0,n);
      const ascend=c.pick([true,false]);
      const answer=array(n).sort((a,b)=>ascend?notes[a]-notes[b]:notes[b]-notes[a]);
      return {op:'sort',notes,ascend,start:[],answer,goal:`按音${ascend?'从低到高':'从高到低'}弹琴`,skill:'弦长与音高',instruction:'同样的弦一样紧 · 再点已选可撤回',idea:'相同琴弦张力相同时，振动段越短音越高'};
    },
    html(q,b){
      return flex(`<span>${q.ascend?'低音':'高音'}</span><b>♪  →  ♫  →  ♪</b><span>${q.ascend?'高音':'低音'}</span>`,'fg-path')+flex(q.notes.map((v,i)=>{
        const len=stringLength[v];
        const art=rect(3,5,44,159,'#a75721',12,'#754216')+rect(8,10,34,149,'#e8a23f',8)+circle(25,110,15,'#f6d381')+
          circle(25,110,12,'#794020')+line(25,143,25,143-len,'#fffce2',3)+sig(25,143)+sig(25,143-len);
        return ctl(i,svg(50,170,art)+orderTag(b,i),b.includes(i),'fg-string',`琴弦 ${i+1}`);
      }).join(''),'fg-strings');
    },
    clue:q=>q.ascend?'先弹最长的弦，再依次变短':'从最短的琴弦开始弹',
    error:(q,b)=>b.length<q.notes.length?'还要点完其他弦 · 再点已选可撤回':'看看弦的长短顺序，第二次点可退回'
  };
  const tune={
    make(c){
      const n=3+c.d,answer=[c.int(0,n-1),c.int(0,n-1)],radix=[n,n];
      const start=mismatched(c,answer,radix);
      if(c.d===0)start[1]=answer[1];
      if(same(start,answer))start[0]=cycle(start[0],1,n);
      return {op:'step',answer,start,radix,skill:'音高与响度',goal:'模仿上方的声波',instruction:'调高低和强弱 · 让两条波形一样',idea:'同频率时振幅越大声越响，频率越高音越高'};
    },
    html(q,b){
      const wave=(row,values)=>{
        const [p,a]=values,y=row*82+45;
        let d='M62 '+y;
        for(let i=1;i<=240;i++)d+=`L${62+i} ${(y-Math.sin(i*Math.PI*(p+2)/120)*(10+a*5)).toFixed(2)}`;
        return rect(8,y-38,304,76,'#073c55',13)+text(34,y,row?'我的':'目标',16,soft)+
          all(13,i=>line(62+20*i,y-32,62+20*i,y+32,'#215870',1))+
          line(62,y,302,y,'#6ab2ba',1)+path(d,'none',row?cyan:amber,3.5);
      };
      return panel(svg(320,173,wave(0,q.answer)+wave(1,b)))+
        flex(ctl('-0','调低',null,b[0]===0?'fg-limit':'')+ctl('+0','调高',null,b[0]===q.radix[0]-1?'fg-limit':'')+
          ctl('-1','减弱',null,b[1]===0?'fg-limit':'')+ctl('+1','增强',null,b[1]===q.radix[1]-1?'fg-limit':''),'fg-tune');
    },
    clue:()=> '波峰更密，音更高 · 起伏更大，声更响',
    error:(q,b)=>b[0]!==q.answer[0]?`波峰${b[0]<q.answer[0]?'太少，调高音':'太多，调低音'}`:`起伏${b[1]<q.answer[1]?'太小，调强声':'太大，调弱声'}`
  };
  const media={
    make(c){
      const n=2+c.d;
      const data=array(n).map(()=>c.mix([0,1,2,3]).slice(0,3));
      for(const col of data){
        const keep=col.find(x=>x!==0);
        col.splice(0,col.length,...c.mix(c.d===2?[0,keep,c.pick([1,2,3].filter(x=>x!==keep))]:[keep,0]));
      }
      const answer=data.map(v=>v.findIndex(x=>!!x));
      return {op:'set',data,answer,start:data.map(()=>-1),radix:data.map(x=>x.length),skill:'传声介质',
        instruction:'每列选一块，让声音连续传过去',goal:'接通传声路线',idea:'固体、液体、气体都能传声，真空不能'};
    },
    check:(q,b)=>b.every((v,i)=>q.data[i][v]>0),
    html(q,b){
      const speaker=path('M8 18H19L34 5V47L19 34H8Z',amber,ink)+path('M40 16Q48 26 40 36M47 9Q61 26 47 43','none',ink,3);
      const guide=all(b.length,i=>{const w=204/b.length;return group(58+w*(i+.5),26,circle(0,0,19,b[i]===-1?'#b6d8e5':soft,ink,2)+text(0,0,b[i]<0?'?':['空','气','水','木'][q.data[i][b[i]]],18))});
      const art=(m,i)=>m===0?rect(7,3,42,31,'#112e53',8)+text(28,18,'○',24,soft):m===1?all(10,k=>circle(6+(k*17)%45,4+(k*7)%28,2.5,blue)):m===2?path('M3 9Q11 3 19 9T35 9T51 9V34H3Z','#45b8eb','#087aaf')+circle(11,18,3,'white')+circle(38,24,2,'white'):plank(4,9,48,19);
      return panel(svg(320,52,line(48,26,274,26,ink,4)+speaker+guide+circle(288,26,21,ink)+text(288,26,'♫',24,soft)))+
        grid(b.length,all(q.radix[0],j=>all(b.length,i=>{
          const m=q.data[i][j];
          return ctl(i+'-'+j,svg(56,36,art(m,i))+`<b>${['真空','空气','水','木头'][m]}</b>`,b[i]===j,'fg-item');
        })),'fg-media');
    },
    clue:()=>'声音靠物质传递 · 留意空空的真空层',
    error:(q,b)=>b.includes(-1)?'每列选一块，别留空格':'真空不能传声，换掉那一块'
  };
  const echo={
    make(c){
      const times=c.mix([1,2,3,4,5,6]).slice(0,2+c.d),near=c.pick([true,false]);
      return {op:'single',times,near,count:times.length,start:[],answer:[times.indexOf(near?Math.min(...times):Math.max(...times))],
        skill:'回声测距',goal:`哪处山崖${near?'最近':'最远'}`,instruction:'同时发声 · 同样空气 · 看回声时间',idea:'声速相同时，回声返回越晚，障碍物越远'};
    },
    html(q,b){
      return flex('<span>发声</span><b>时间 →</b><span>回声</span>','fg-path')+
        `<div class="fg-echo">${q.times.map((t,i)=>{
          const pulse=x=>path(`M${x-13} 21l5 -6 4 15 5 -25 3 32 4 -22 4 6`,'none',x===24?blue:'#bd4b18',3);
          const art=all(7,k=>line(24+30*k,8,24+30*k,34,'#6cbac7',1.2))+line(6,21,230,21,ink,1.6)+pulse(24)+pulse(24+t*30)+text(257,21,t+'秒',19);
          return ctl(i,`<b>${'甲乙丙丁'[i]}</b>`+svg(284,42,art),b[0]===i,'fg-timer','山崖'+(i+1)+'，回声'+t+'秒');
        }).join('')}</div>`;
    },
    clue:q=>q.near?'最近的山崖最早传回回声':'最远的山崖最后传回回声',
    error:(q,b)=>b.length?'再比较发声和回声之间的间隔':'点一下你选的回声记录'
  };
  // A damped plucked-note model. No stored audio or network requests.
  let lastNote;
  function hear(q,b,k,ctx,destination){
    if(!ctx||ctx.state!=='running')return;
    const row=q.kind===2?Number(String(k).split('-')[0]):0;
    if(q.kind===2&&!q.data[row][b[row]])return;
    const pitch=[28800/stringLength[q.notes?.[+k]],(2+b[0])*110,365,445][q.kind];
    if(!Number.isFinite(pitch))return;
    const level=q.kind===1 ? .035*(1+b[1]):.123;
    const now=ctx.currentTime;
    if(lastNote&&lastNote.context===ctx)lastNote.gain.setTargetAtTime(0,now,.016);
    const bus=ctx.createGain();bus.connect(destination||ctx.destination);
    lastNote=bus;
    function pluck(at,scale){
      for(const [mult,amp,tail] of [[1,1,.73],[2.004,.23,.32],[3.003,.11,.23],[5.009,.045,.14]]){
        const osc=ctx.createOscillator(),gain=ctx.createGain();
        osc.frequency.setValueAtTime(pitch*mult,at);
        gain.gain.setValueAtTime(.00001,at);
        gain.gain.exponentialRampToValueAtTime(level*scale*amp,at+.011);
        gain.gain.exponentialRampToValueAtTime(.00001,at+tail);
        osc.connect(gain).connect(bus);osc.start(at);osc.stop(at+tail+.02);
      }
    }
    pluck(now,1);
    if(q.kind===3)pluck(now+.08*q.times[b[0]],.4);
  }
  register('sound',{name:'声音工坊',brief:'拨琴弦，追踪回声',skill:'振动与传声',scene:'radio',test:'验证声音',win:'合拍啦！',hear},[strings,tune,media,echo]);
  const beam={
    make(c){
      const n=4+c.d,poss=[];
      for(let a=1;a<=n;a++)for(let b=1;b<=n;b++)for(let m=1;m<=c.d+2;m++)for(let w=1;w<=c.d+2;w++){
        if(a*m===b*w&&(!c.d||m!==w))poss.push([a,b,m,w]);
      }
      const [left,answer,mass,load]=c.pick(poss);
      return {op:'single',start:[],answer:[answer-1],left,mass,load,count:n,skill:'杠杆平衡',goal:'让天平两边平衡',instruction:'忽略杆重 · 点右边的挂点编号',idea:'平衡时两边重物的重量乘到支点的距离相等'};
    },
    html(q,b){
      const step=132/q.count;
      const box=(x,y,n)=>group(x,y,line(0,0,0,16,'#995f1f',3)+rect(-19,13,38,30,amber,5,'#834020')+text(0,28,n+'份',16));
      const pole=path('M160 55L135 137H185Z','#3f99c5','#165175')+plank(119,136,82)+plank(11,43,298)+sig(160,48);
      const pins=all(q.count,i=>all(2,k=>{
        const x=160+step*(i+1)*(2*k-1);
        return circle(x,48,4,ink)+text(x,28,i+1,17,k&&b[0]===i?'#ab3e12':ink);
      }));
      const right=b.length?box(160+step*(b[0]+1),52,q.load):plate(248,92,97,`待挂 ${q.load}份`);
      return panel(svg(320,154,pole+pins+box(160-step*q.left,52,q.mass)+right))+flex(all(q.count,i=>ctl(i,i+1,b[0]===i)));
    },
    clue:q=>q.mass===q.load?'两边一样重，距离也要相等':'较重的一边要更靠近支点',
    error:(q,b)=>!b.length?'先选一个挂点':(b[0]+1)*q.load>q.left*q.mass?'右边会沉下 · 往支点移一点':'左边会沉下 · 右边再挂远一点'
  };
  const truss={
    make(c){
      const n=c.d+2,start=array(n).map(()=>c.int(0,3));
      if(start.every(x=>x>=2))start[0]=0;
      return {op:'cycle',start,answer:start.map(x=>x>=2?x:2),radix:start.map(()=>4),skill:'三角形支撑',
        goal:'让每格都有三角支撑',instruction:'点桥格换撑杆 · 桥角能转动',idea:'四边框加斜撑形成三角形，能抵抗侧向变形'};
    },
    check:(q,b)=>b.every(v=>v>=2),
    solve:(q,b)=>b.flatMap((v,i)=>Array(Math.max(0,2-v)).fill(String(i))),
    html(q,b){
      const bridge=all(b.length,i=>{
        const d=['M5 50H75','M40 15V85','M5 85L75 15','M5 15L75 85'][b[i]];
        const art=rect(5,15,70,70,'#acf0ef',3,'#864929',8)+rect(5,15,70,70,'none',3,'#f2ab4b',4)+
          path(d,'none','#006e75',10)+path(d,'none',cyan,5)+all(4,j=>sig(j%2?75:5,j<2?15:85));
        return ctl(i,svg(80,100,art)+'<b>换杆 ↻</b>',null,'fg-trusskey',`第${i+1}格换杆`);
      });
      const sea=plank(2,4,316,10)+rect(13,14,27,33,'#717d83')+rect(280,14,27,33,'#717d83')+
        path('M0 42Q10 35 20 42'+('t20 0'.repeat(15))+'V69H0Z','#269ed8','#09668a')+sail(174,38);
      return panel(flex(bridge,'fg-truss')+svg(320,69,sea,'fg-river'),'fg-bridge');
    },
    clue:()=> '试试把一根杆搭在两个对角之间',
    error:(q,b)=>'第 '+(b.findIndex(x=>x<2)+1)+' 格仍是四边形，加根斜撑'
  };
  function cog(x,y,n,a){
    const r=n*1.75;
    return group(x,y,all(n,i=>group(0,0,rect(-2.7,-r-3.5,5.4,8,amber,1,'#a5541c',1.5),i*360/n+a))+
      circle(0,0,r-2,amber,'#a5541c',2)+circle(0,0,r*.65,'#fff4bb','#c6781d',2)+text(0,0,n,Math.min(r*.78,19)));
  }
  const wheel={
    make(c){
      const n=c.d+2,first=c.int(0,1);
      const teeth=c.mix([12,16,20,24]).slice(0,n),speed=c.d>0;
      const answer=array(n-1).map(i=>first^((i+1)%2));
      if(speed)answer.push(teeth[0]>teeth[n-1]?0:1);
      return {op:'cycle',start:answer.map(()=>0),answer:answer.map(x=>x+1),teeth,speed,first,radix:answer.map(()=>3),skill:speed?'齿轮传动比':'齿轮转向',
        goal:'预测齿轮怎样转',instruction:speed?'数是齿数 · 点问号换答案':'左轮带动右轮 · 点问号切换',idea:speed?'啮合的外齿轮反向旋转，齿少的转得快':'咬在一起的外齿轮朝相反方向转'};
    },
    html(q,b){
      const r=q.teeth.map(v=>v*1.75),offset=160-r.reduce((a,b)=>a+b,0);
      const x=i=>offset+r[i]+2*r.slice(0,i).reduce((a,b)=>a+b,0);
      const art=q.teeth.map((n,i)=>cog(x(i),74,n,i%2?180/n:0)+text(x(i),135,'甲乙丙丁'[i],18)).join('');
      const arrows=['？','↻','↺'];
      const switches=`<span class="fg-fixed">甲 ${arrows[q.first+1]}</span>`+all(r.length-1,i=>ctl(i,'乙丙丁'[i]+arrows[b[i]],null,'fg-rotate',`切换${'乙丙丁'[i]}的转向`));
      const speed=q.speed?flex(`<span>末轮比甲轮</span>`+ctl(r.length-1,['？','更快','更慢'][b.at(-1)]),'fg-speed'):'';
      return panel(svg(320,155,art))+flex(switches)+speed;
    },
    clue:()=> '邻轮反向 · 同时转过的齿数相同',
    error:(q,b)=>b.includes(0)?'还有问号没填好':b.findIndex((v,i)=>q.answer[i]!==v)===q.teeth.length-1?'齿少的轮子转得更快':'相邻两个齿轮要反向转'
  };
  const pulley={
    make(c){
      const move=c.int(0,1),dist=c.int(1,c.d+2),mass=2*c.int(1,c.d?4:2),ratio=move+1;
      const forces=c.mix([mass,mass/2,mass*2]),travel=c.mix([dist,dist*2,dist*3]);
      const answer=[forces.indexOf(mass/ratio)];
      if(c.d>0)answer.push(travel.indexOf(dist*ratio));
      return {op:'set',move,mass,dist,forces,travel,answer,start:answer.map(()=>-1),radix:answer.map(()=>3),skill:'滑轮省力',
        goal:c.d?'选拉力和拉绳距离':'需要多大拉力',instruction:'匀速提升 · 忽略轮重和摩擦',idea:move?'动滑轮两段绳承重，拉力减半，拉程加倍':'定滑轮能改变用力方向，不能省力'};
    },
    html(q,b){
      const y=q.move?78:42;
      const art=plank(29,4,106)+line(85,y,85,q.move?121:15,'#a06b37')+
        circle(85,y,25,amber,ink,3)+circle(85,y,12,'#f5f6c7','#b36d28')+sig(85,y)+
        path(q.move?'M60 15V78A25 25 0 0 0 110 78V24':'M60 116V42A25 25 0 0 1 110 42V106','none',ink,4)+
        rect(q.move?61:36,117,48,32,'#fcbb4c',6,'#934921')+text(q.move?85:60,133,q.mass+'N',18)+
        path(q.move?'M100 37L110 22L120 37':'M100 95L110 110L120 95','none',red,5)+
        plate(222,44,107,q.move?'轮跟着升':'轮固定')+plate(222,89,124,'重物 '+q.mass+'N')+
        (b.length>1?plate(222,127,124,'升高 '+q.dist+' 米'):'');
      const row=(i,values,label,unit)=>flex(`<span>${label}</span>`+values.map((n,j)=>ctl(i+'-'+j,n+unit,b[i]===j)).join(''),'fg-pulley');
      return panel(svg(320,164,art))+row(0,q.forces,'拉力','N')+(b.length===2?row(1,q.travel,'拉绳','米'):'');
    },
    clue:q=>q.move?'两段绳分担重量 · 绳要拉得更远':'定滑轮只改变方向，用力大小不变',
    error:(q,b)=>b[0]!==q.answer[0]?'看有几段绳子直接托着重物':'两段绳同时缩短，算总长度'
  };
  register('build',{name:'海岛工程',brief:'架桥，转齿轮，吊货',skill:'结构与机械',scene:'dock',test:'试运行',win:'开工啦！'},[beam,truss,wheel,pulley]);
  const materials=[
    ['木头','#d6a369','#904918',false],['铜','#d47742','#913d20',true],['铝','#dae7ed','#508398',true],['铁','#83acbc','#33576a',true]
  ];
  function colorChip(x,y,m){
    const [,base,edge]=materials[m];
    const grain=m===0?path('M-21 -8Q2 -13 20 -5M-21 0Q-3 -4 4 0T21 2M-17 8L17 11','none',edge,2):line(-18,10,3,-10,'#fff9',4)+line(1,9,14,-5,'#fff9',2);
    return group(x,y,rect(-26,-16,52,32,base,7,edge)+grain);
  }
  const pan={
    make(c){
      const metal=c.int(1,3),head=c.mix([0,metal]),tail=c.mix([0,c.int(1,3)]),data=c.pick([true,false])?[head,tail]:[tail,head];
      const answer=[data[0].findIndex(m=>!!m),data[1].indexOf(0)];
      return {op:'set',data,start:[-1,-1],answer,radix:[2,2],skill:'导热性',
        goal:'给小锅选材料',instruction:'锅身传热快 · 锅柄传热慢',idea:'金属导热比木头快，木柄能减缓热传递'};
    },
    html(q,b){
      const [pot,handle]=b.map((v,i)=>materials[q.data[i][v]]||['?','#deebed','#6a8799']);
      const art=rect(39,51,139,56,pot[1],18,pot[2],3)+rect(33,47,151,11,pot[1],5,pot[2],3)+
        rect(177,60,29,17,pot[1],3,pot[2],2)+rect(199,56,101,24,handle[1],9,handle[2],3)+circle(288,68,5,soft,handle[2])+
        all(3,i=>group(78+30*i,127,path('M0 3Q-16 -1 -1 -18Q4 -12 6 -17Q14 1 0 3',amber,'#d54b2b')))+
        plate(106,25,99,'锅身 · 快')+plate(243,25,99,'锅柄 · 慢')+line(105,38,105,47)+line(243,38,243,55);
      return panel(svg(320,138,art))+q.data.map((row,i)=>flex(`<span>${i?'锅柄':'锅身'}</span>`+row.map((v,j)=>ctl(i+'-'+j,svg(58,39,colorChip(29,20,v))+materials[v][0],b[i]===j,'fg-chip')).join(''),'fg-pulley')).join('');
    },
    clue:()=> '热在金属里传得比木头快',
    error:(q,b)=>b[0]!==q.answer[0]?'锅身要选容易传热的金属':'锅柄要尽量减缓热传递'
  };
  function sieveArt(x,y,hole){
    return group(x,y,rect(-69,-9,138,16,'#b96a31',5,'#7d411f')+all(3,i=>rect(-45+i*45-hole*2,-7,hole*4,12,'#052e43',5))+plate(0,29,88,'孔 '+hole+' 毫米',15));
  }
  const sieve={
    make(c){
      const gap=c.int(2,5),small=gap-1,large=gap+1;
      const holes=c.mix([gap,small-.5,large+.5,...(c.d?[large+1.5]:[])]);
      return {op:'single',small,large,holes,start:[],answer:[holes.indexOf(gap)],count:holes.length,
        skill:'筛分与粒径',goal:'让小球过，留下大球',instruction:'点选筛子 · 数字表示直径',idea:'筛孔要比小球直径大，比大球直径小'};
    },
    html(q,b){
      const art=all(2,i=>{
        const x=80+i*160,r=(i?q.large:q.small)*6;
        return circle(x,44,r,i?red:blue,ink)+circle(x-r*.36,44-r*.4,r*.19,'#fffa')+plate(x,104,126,(i?'大球 ':'小球 ')+(i?q.large:q.small)+' 毫米');
      });
      return panel(svg(320,124,art))+grid(2,q.holes.map((h,i)=>ctl(i,svg(150,60,sieveArt(75,16,h)),b[0]===i,'fg-sifter',`孔径 ${h} 毫米`)).join(''),'fg-sifters');
    },
    clue:()=> '先排除孔比小球还小的筛子',
    error:(q,b)=>b.length?(q.holes[b[0]]<q.small?'小球也过不去，找大些的孔':'大球也会掉下，找小些的孔'):'先选一张筛子'
  };
  const stateNames=['冰','水','水蒸气'];
  const changes=[['','熔化',''],['凝固','','汽化'],['','液化','']];
  const phaseArt=(x,y,t)=>group(x,y,[
    path('M-29 -19L8 -30L30 -18L-6 -5Z','#edfcff','#328eaa')+path('M-29 -19L-6 -5V29L-29 15Z','#77d5fb','#328eaa')+path('M-6 -5L30 -18V16L-6 29Z','#b1effc','#328eaa')+line(0,15,15,-2,'white',4),
    path('M-34 -5Q-25 -11 -8 -5T34 -5V25H-34Z','#4dc4eb','#1682b5')+circle(-21,12,4,'#9ce6fb')+circle(11,18,2,'white')+path('M-34 -31V26H34V-31','none',ink,3),
    all(10,i=>circle(-27+((i*17)%54),-26+((i*11)%52),3,blue))+rect(-34,-31,68,60,'none',5,ink,2)
  ][t]);
  const phase={
    make(c){
      const span=c.d===0?1:c.d===1?c.int(1,2):2;
      const first=c.int(0,2-span),warm=c.int(0,1),start=warm?first:first+span,finish=warm?first+span:first;
      const answer=array(span).map((_,i)=>changes[start+(warm?i:-i)][start+(warm?i+1:-i-1)]);
      const cfg=c.mix(['汽化','液化','熔化','凝固']);
      const opts=c.d?cfg:c.mix([answer[0],changes[finish][start]]);
      return {op:'phase',start:[],init:start,finish,span,opts,answer:answer.map(x=>opts.indexOf(x)),skill:span===2?'连续物态变化':answer[0],
        goal:`${stateNames[start]}变成${stateNames[finish]}`,instruction:span===2?'经过液态水 · 按顺序点两步':'选出变化名称 · 水蒸气用点表示',
        idea:span===2?`经过液态水时，先${answer[0]}、再${answer[1]}`:`${stateNames[start]}变成${stateNames[finish]}叫${answer[0]}`};
    },
    apply(q,b,k){if(k==='back')return b.slice(0,-1);if(/^\d$/.test(k)&&+k<q.opts.length)return b.length===q.span?b.slice(0,-1).concat(+k):b.concat(+k)},
    solve:(q,b)=>q.span===1?[String(q.answer[0])]:compass.solve(q,b),
    html(q,b){
      const arts=array(q.span+1).map((_,i)=>q.init+i*(q.finish>q.init?1:-1));
      const spacing=arts.length===2?205:112;
      const art=arts.map((s,i)=>group(160+(i-q.span/2)*spacing,44,phaseArt(0,0,s)+text(0,49,stateNames[s],18)+(i===q.span?'':text(spacing/2,0,'→',24)))).join('');
      const trail=q.span===1?'':flex(all(q.span,i=>`<span class="fg-step">${q.opts[b[i]]||'第'+(i+1)+'步'}</span>`)+ctl('back','撤回',null,'fg-back'),'fg-path');
      return panel(svg(320,116,art))+trail+flex(q.opts.map((v,i)=>ctl(i,v,b.includes(i))).join(''));
    },
    clue:q=>q.init===0?'冰受热成水叫熔化':q.init===2?'水蒸气冷却成水叫液化':q.finish===2?'水变成气体叫汽化':'水结冰叫凝固',
    error:(q,b)=>!b.length?'选出第一步的变化':b[0]!==q.answer[0]?'第一步名称不对，看看起点是什么':'还要从水变到终点，再看第二步'
  };
  const mixNames=['加水搅拌','过滤','蒸发水分','磁铁吸铁'];
  function mixArt(id){
    const glass=path('M-25 -24V23H25V-24','none',ink,3)+rect(-23,-4,46,25,'#4cbede',0);
    return svg(88,70,group(44,35,[
      glass+line(-13,11,19,-28,'#985227',5)+all(5,j=>circle(-15+7*j,15-(j*11)%5,2,soft)),
      path('M-10 5H10V26H-10Z','#e8ffff',ink)+path('M-29 -22H29L0 10Z','#fefcef',ink)+path('M-20 -14H20L0 6Z','#bc8c5d')+circle(0,17,4,blue),
      path('M-30 2H30L20 22H-20Z','#deeaf5',ink)+path('M-21 11H21L17 18H-17Z','#54caf1')+all(3,j=>group(j*15-15,-3,path('M0 -21Q-4 -17 0 -12T0 -3M-4 -19L0 -24L5 -19','none',blue,3))),
      bar(-31,-22,62,25,0)+all(5,j=>group(-23+j*11,13+j%2*7,rect(-3,-5,6,10,'#86929c',2,ink),35))
    ][id]));
  }
  const separate={
    make(c){
      const iron=c.d===2,first=c.d>0||c.int(0,1),goal=c.d?true:!!c.int(0,1);
      const order=[...(iron?[3]:[]),...(first?[0]:[]),1,...(goal?[2]:[])];
      if(order.length===1)order.unshift(0);
      const mix=iron?'干铁屑、沙和盐':order.includes(0)?'干沙和盐':'沙与盐水';
      const opts=c.mix(order),answer=order.map(id=>opts.indexOf(id));
      return {op:'sort',start:[],answer,opts,mix,iron,skill:'混合物分离',
        goal:iron?'先取出干铁屑再取盐':goal?'分出干净的盐':'分出干净的沙',
        instruction:`${mix} · 依次点步骤`,idea:iron?'先吸走铁屑，再溶盐、滤沙、蒸发取盐':'盐能溶于水，沙不溶，可过滤分开'};
    },
    html(q,b){
      return flex(q.opts.map((_,i)=>`<span class="fg-step">${i+1}</span>`).join(' → '),'fg-path')+
        grid(2,q.opts.map((id,i)=>ctl(i,mixArt(id)+`<b>${mixNames[id]}</b>`+orderTag(b,i),b.includes(i),'fg-item')).join(''),'fg-mix');
    },
    clue:(q,b)=>{const i=q.answer.findIndex((v,j)=>b[j]!==v);return i===-1?'已经排好了，试试看':`第 ${i+1} 步试试${mixNames[q.opts[q.answer[i]]]}`},
    error:(q,b)=>b.length<q.answer.length?'点完全部步骤 · 点已选可撤回':'顺序不对 · 想想怎样先留下沙子'
  };
  register('matter',{name:'物质工坊',brief:'筛小球，分离沙和盐',skill:'材料与物态',scene:'reef',test:'试一试',win:'成功啦！'},[pan,sieve,phase,separate]);
})();
