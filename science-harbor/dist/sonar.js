// A top view. All echoes are from objects in the same plane and at constant sound speed.
(()=>{
  'use strict';
  const {modes,array,button,stamp}=Science;
  const dist=(a,b)=>Math.hypot(a%5-b%5,Math.floor(a/5)-Math.floor(b/5));
  const dots=array(25),letter='ABC',colors=['#65ffde','#ffce66','#ff9bd6'];
  const meter=n=>Math.round(n*10)/10;
  const xy=v=>[30+60*(v%5),30+60*Math.floor(v/5)];
  const position=v=>`left:${xy(v)[0]/3}%;top:${xy(v)[1]/3}%`;
  const layouts=[
    ['回声测距','找到圈上的宝箱','回声走了一个来回。同样的水里，回来越晚，宝箱越远。'],
    ['交会定位','找到两圈交点的宝箱','一道回声只给出距离，多换一个位置就能排除一些地点。'],
    ['回声先后','','同一处发声，近处的回声先到，远处的回声后到。'],
    ['排除歧义','锁定最后的宝箱','两个地点都符合已有线索时，换个方向再测一次。']
  ];
  // The first two stations share a baseline. A mirror site can be excluded only
  // by a third reading off that line. Other decoys are well clear of the rings.
  function chart(c,kind){
    const k=kind===0||kind===2?1:kind===1||c.d===0?2:3;
    const swap=c.int(0,1),flip=c.int(0,1);
    const cell=(x,y)=>swap?5*x+(flip?4-y:y):5*(flip?4-y:y)+x;
    let [a,b]=c.mix([c.int(0,1),c.int(3,4)]);
    let h=c.pick(c.d?[1,1,2]:[1]),j=c.int(1,3);
    if(k===2){
      // Each circle on its own must still leave more than one possible site.
      [a,b,j,h]=c.pick([[0,3,2,1],[0,4,2,1],[1,3,1,1],[1,3,2,1],[1,3,2,2],[1,3,3,1],[1,4,2,1]]);
      if(c.int(0,1))[a,b]=[b,a];
    }
    const target=cell(j,2-h);
    const probes=[cell(a,2),cell(b,2),cell(j,h===2?3:4)].slice(0,k);
    if(kind===2)probes[0]=cell(c.int(1,3),2);
    const far=c.int(0,1);
    const radii=probes.map(p=>dist(p,target));
    let nearTarget=target;
    const slots=dots.filter(v=>!probes.includes(v)&&v!==target);
    const decoys=[];
    if(kind===2){
      const next=c.pick(slots.filter(v=>Math.abs(dist(probes[0],v)-radii[0])>.94));
      decoys.push(next);
      radii.push(dist(probes[0],next));
      if((radii[1]>radii[0])===Boolean(far))nearTarget=next;
    }else if(k>1){
      if(k===3)decoys.push(cell(j,2+h));
      for(let i=0;i<2;i++){
        const p=probes[i],other=probes[1-i];
        const choices=slots.filter(v=>dist(v,p)===radii[i]&&Math.abs(dist(v,other)-radii[1-i])>.45);
        if(choices.length)decoys.push(c.pick(choices));
      }
    }
    const spare=c.mix(slots.filter(v=>!decoys.includes(v)&&radii.every((r,i)=>Math.abs(dist(v,probes[i]??probes[0])-r)>.44)));
    const spots=c.mix([target,...decoys,...spare.slice(0,Math.max(0,2+c.d*2+(kind===3?1:0)-decoys.length))]);
    return {target:nearTarget,probes,radii,spots,far};
  }
  const all=q=>(1<<q.probes.length)-1;
  const ready=(q,b)=>b[0]===all(q);
  const todo=(q,b)=>q.probes.findIndex((p,i)=>!(b[0]&(1<<i)));
  function make(c){
    const kind=c.n%4;
    const [skill,title,idea]=layouts[kind],map=chart(c,kind);
    const goal=title||`找回声${map.far?'后':'先'}到的宝箱`;
    return {...map,kind,skill,idea,goal,key:stamp([kind,map.probes,map.target,map.spots,map.far]),
      instruction:kind===2?'发声后看两个圈，点问号开箱':'点字母发声，再点问号开箱',
      start:[0,-1,-1,0],answer:[all(map),map.target,-1,0]};
  }
  function apply(q,b,key){
    const [letter,digits]=[key[0],+key.slice(1)];
    if(letter==='p'&&q.probes[digits]!=null){
      b[0]|=1<<digits;b[1]=-1;b[2]=digits;b[3]^=1;
    }else if(letter==='x'&&ready(q,b)&&q.spots.includes(digits)){
      b[1]=digits;b[2]=-1;
    }else return;
    return b;
  }
  const check=(q,b)=>ready(q,b)&&q.target===b[1];
  const solve=(q,b)=>check(q,b)?[]:[...array(q.probes.length).filter(i=>!(b[0]&(1<<i))).map(i=>'p'+i),'x'+q.target];
  function action(q,b){
    if(check(q,b))return;
    if(!ready(q,b))return {key:'p'+todo(q,b),label:'发声探测 '+letter[todo(q,b)]};
    return {key:'p'+((b[2]+1)%q.probes.length),label:'再听回声'};
  }
  const clue=(q,b)=>!ready(q,b)?'先点亮探测点 '+letter[todo(q,b)]+'，看回声圈':q.kind===2?`找${q.far?'大':'小'}圈上的问号，距离更${q.far?'远':'近'}`:q.probes.length===1?'找圆线正好穿过的问号':'找所有圆线都穿过的问号';
  function error(q,b){
    if(!ready(q,b)||b[1]<0)return clue(q,b);
    const i=q.probes.findIndex(p=>dist(p,b[1])!==dist(p,q.target));
    if(i<0)return clue(q,b);
    const outside=dist(q.probes[i],b[1])>dist(q.probes[i],q.target);
    return q.kind===2?`这里的回声${outside?'晚':'早'}了，找更${outside?'近':'远'}的问号`:`离 ${letter[i]} 太${outside?'远':'近'}了，沿 ${letter[i]} 圈找一找`;
  }
  const jewel=`<svg viewBox="0 0 60 60" aria-hidden="true"><path fill="#ffe478" d="M30 0l4 10 8 1-7 6 1 9-6-4-6 4 1-9-7-6 8-1z"/><g stroke="#733817" stroke-width="2"><rect x="5" y="17" width="50" height="36" rx="8" fill="#ffb73c"/><path fill="#b4541b" d="M11 20h38v9H11zm0 17h38v11H11z"/><rect fill="#ffed77" x="24" y="30" width="12" height="12" rx="3"/><circle cx="30" cy="35" r="2"/></g></svg>`;
  function chartSvg(q,b){
    const rings=q.radii.map((r,i)=>{
      const index=q.kind===2?0:i;
      if(!(b[0]&(1<<index)))return '';
      const [x,y]=xy(q.probes[index]),color=colors[index],anim=b[2]===index;
      return `<g fill="none" stroke="${color}" stroke-width="3.4">
        <circle cx="${x}" cy="${y}" r="${60*r}" opacity=".16" stroke-width="11"/>
        <circle class="${anim?'sn-ink':''}" style="--wait:${duration(r)}s" cx="${x}" cy="${y}" r="${60*r}" stroke-dasharray="${index===0?'none':index===1?'12 4':'3 4'}" stroke-linecap="round"/>
        ${anim?`<circle class="sn-wave" cx="${x}" cy="${y}" r="${60*r}" style="--wait:${duration(r)}s;transform-origin:${x}px ${y}px"/>`:''}</g>`;
    }).join('');
    return `<svg viewBox="0 0 300 300" class="sn-water" aria-hidden="true">
      <defs><pattern id="sn-grid" width="60" height="60" patternUnits="userSpaceOnUse"><path d="M0 30h60M30 0v60" stroke="#84ffff" opacity=".1"/><circle cx="30" cy="30" r="2" fill="#93ffee" opacity=".45"/></pattern></defs>
      <rect width="300" height="300" fill="url(#sn-grid)"/>
      <path d="M-5 200Q51 214 39 247T99 305M-5 187Q68 205 54 244T123 306M171 -10Q228 39 248 26T310 78M156 -10Q214 63 250 44T310 103" fill="none" stroke="#41cdb2" opacity=".19" stroke-width="3"/>
      ${rings}</svg>`;
  }
  const duration=r=>.185*r;
  function html(q,b){
    const active=ready(q,b);
    const sites=q.spots.map(v=>{
      const picked=b[1]===v,open=picked&&check(q,b);
      return button('x'+v,open?jewel:`<span>${picked?'×':'?'}</span>`,'sn-x'+(open?' sn-found':picked?' sn-empty':''),`style="${position(v)}" aria-label="第${1+Math.floor(v/5)}行第${1+v%5}列的宝箱" ${active?'':'disabled'}`);
    }).join('');
    const sensors=q.probes.map((v,i)=>button('p'+i,`<span>${letter[i]}</span>`,'sn-buoy',`style="${position(v)};--lamp:${colors[i]}" aria-pressed="${!!(b[0]&(1<<i))}" aria-label="探测点 ${letter[i]} 发声"`)).join('');
    const labels=q.probes.map((p,i)=>{
      const found=b[0]&(1<<i);
      const time=q.kind===2?[...q.radii].sort((a,b)=>a-b).map(v=>meter(v*2)).join(' 和 '):meter(q.radii[i]*2);
      return `<span style="--lamp:${colors[i]}"><b>${letter[i]}</b> ${found?time+' 拍':'待探测'}</span>`;
    }).join('');
    return `<div class="sn-wrap"><div class="sn-port"><div class="sn-map">${chartSvg(q,b)}${sensors}${sites}</div></div>
      <div class="sn-log"><strong>回声</strong>${labels}</div></div>`;
  }
  // Water-like, softly struck partials. Only the game sound bus receives them.
  function hear(q,b,key,ctx,out){
    if(key[0]!=='p')return;
    const id=+key.slice(1);
    function note(t,hz,strength){
      for(const [n,a] of [[1,1],[2.01,.23],[3.07,.06]]){
        const osc=ctx.createOscillator(),env=ctx.createGain();
        osc.frequency.setValueAtTime(hz*n*1.035,t);osc.frequency.exponentialRampToValueAtTime(hz*n,t+.06);
        env.gain.setValueAtTime(0,t);env.gain.linearRampToValueAtTime(a*strength,t+.014);
        env.gain.exponentialRampToValueAtTime(.0001,t+.49/n);
        osc.connect(env).connect(out);osc.start(t);osc.stop(t+.5/n);
      }
    }
    const t=ctx.currentTime+.01,hz=[523.25,659.26,784][id];
    note(t,hz,.106);
    for(const r of q.kind===2?q.radii:[q.radii[id]])note(t+duration(r),hz,.068);
  }
  modes.sonar={name:'声呐寻宝',brief:'听回声，开宝箱',skill:'声波与测距',scene:'radio',win:'找到了！',test:'打开宝箱',
    make,apply,solve,check,html,clue,error,action,hear,auto:(q,b,k)=>k[0]==='x'};
})();
