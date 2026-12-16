(()=>{
  'use strict';
  const {modes,array,stamp,button}=Science;
  const pos=(x,y)=>`translate(${x} ${y})`;
  const point=(x,y)=>`translate(${x}px,${y}px)`;
  const muted=disabled=>disabled?'disabled':'';
  const docked=note=>note==='retry'||note==='success';
  const directions=['左','上','下','右'],signs=['←','↑','↓','→'];
  const dx=[-1,0,0,1],dy=[0,-1,1,0];
  const dir=(q,i,k)=>{
    const x=i%q.w+dx[k],y=Math.floor(i/q.w)+dy[k];
    return x<0||x>=q.w||y<0||y>=q.h?-1:y*q.w+x;
  };
  const center=(q,i)=>[(i%q.w)*60+30,Math.floor(i/q.w)*60+30];
  function route(q,b){
    let i=q.origin,star=false,error='',crash;
    const path=[i],wake=[];
    for(const key of b){
      let k=Number(key);
      // One stroke, then a single push when entering a marked current.
      for(let m=0;m<2;m++){
        const target=dir(q,i,k);
        if(target<0||q.rocks.includes(target)){
          error=target<0?'edge':m?'wash':'reef';
          const [x,y]=center(q,i);
          crash=[x+dx[k]*(target<0?20:41),y+dy[k]*(target<0?20:41)];
          break;
        }
        path.push(target);wake.push(m);
        i=target;
        if(i===q.star)star=true;
        k=q.flow[i];
        if(k==null)break;
      }
      if(error)break;
    }
    return {i,path,wake,star,error,crash,win:!error&&i===q.finish&&(q.star<0||star)};
  }
  function chart({n,d,int,pick,mix}){
    const phase=n%4,w=d+4,h=w-1,swap=d>0&&int(0,1),W=swap?h:w,H=swap?w:h;
    const flipX=int(0,1),flipY=int(0,1);
    const cell=(u,v)=>{
      const x=flipX?W-1-u:u,y=flipY?H-1-v:v;
      return swap?x*w+y:y*w+x;
    };
    const bend=phase===0?int(0,Math.min(d,1)):phase===2?1:int(1,d===0?1:2);
    const y=int(0,H-1-bend),pivot=int(1,W-2),t=[];
    // Construct a legal course before putting down reefs or side currents.
    const at=(x,b)=>t.push(cell(x,y+b));
    if(phase<=1){
      const turn=phase===0?pick([0,W-1]):pivot;
      for(let x=0;x<=turn;x++)at(x,0);
      for(let z=1;z<=bend;z++)at(turn,z);
      for(let x=turn+1;x<W;x++)at(x,bend);
    }else{
      const a=int(0,pivot-1),b=int(pivot+1,W-1);
      for(let x=0;x<=a;x++)at(x,0);
      for(let z=1;z<=bend;z++)at(a,z);
      for(let x=a+1;x<=b;x++)at(x,bend);
      for(let z=bend-1;z>=0;z--)at(b,z);
      for(let x=b+1;x<W;x++)at(x,0);
    }
    const star=phase===3?cell(pivot,y+bend):-1;
    const rocks=phase===2?[cell(pivot,y)]:[];
    const q={w,h,star,rocks,origin:t[0],finish:t.at(-1),flow:{}};
    const space=mix(array(w*h).filter(i=>!t.includes(i)&&!rocks.includes(i)));
    rocks.push(...space.splice(0,d+int(1,2)));
    const opts=array(t.length).filter(i=>i>0&&i<t.length-1&&t[i]!==star&&
      (phase===0?t[i+1]-t[i]===t[i]-t[i-1]:phase===1?t[i]===cell(pivot,y):true));
    const arrow=pick(opts),answer=[];
    for(let i=0;i<t.length-1;i++){
      const k=array(4).find(a=>dir(q,t[i],a)===t[i+1]);
      if(i===arrow)q.flow[t[i]]=k;else answer.push(String(k));
    }
    // A current never lands on another current. The chosen route always needs
    // one fewer stroke than paddling the full distance on still water.
    const occupied=new Set([t[arrow+1]]);
    for(const i of space){
      if(Object.keys(q.flow).length>=1+d+(phase>=2?1:0))break;
      if(occupied.has(i))continue;
      const options=array(4).filter(k=>{
        const j=dir(q,i,k);
        return j>=0&&q.flow[j]==null&&(phase===2||!rocks.includes(j));
      });
      if(options.length){
        const k=pick(options);q.flow[i]=k;occupied.add(dir(q,i,k));
      }
    }
    const idea=[
      '顺着水流划，水也会推船向前。',
      '横向水流能让船偏离划桨方向。',
      '水会推船，避礁时也要看水流。',
      '把划桨和水流合起来，能少划几桨。'
    ][phase];
    return {...q,key:stamp(q),start:[],answer,budget:answer.length,
      goal:`${answer.length} 桨内${star<0?'到红旗':'带星星到红旗'}`,
      instruction:'点方向排路线，白箭头多推一格',idea,
      skill:['顺水航行','横流偏移','水流与避礁','借力规划航线'][phase]};
  }
  const dinghy=`<g class="mb-ship">
    <ellipse cy="12" rx="24" ry="9" fill="#01618199"/>
    <path d="M-28 13q8 5 15 1m22 3q10 2 17-4" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M-22 1q11 4 44-2Q19 18-8 17Z" fill="#f87125" stroke="#673628" stroke-width="2" stroke-linejoin="round"/>
    <path d="M-19 4q22 5 40-2M-15 10Q1 14 17 9" stroke="#ffedae" stroke-width="3" fill="none"/>
    <g fill="#c68343" stroke="#64331f" stroke-width="1.7">
      <path d="M-10 3q3-15 18-1Z"/>
      <circle cx="-13" cy="-16" r="4"/><circle cx="10" cy="-16" r="4"/>
      <ellipse cx="-1" cy="-11" rx="13" ry="10"/>
    </g>
    <path d="M-13-17q2-10 17-7l6 7" fill="#ffd441" stroke="#844624" stroke-width="1.5"/>
    <path d="M-14-17H13" stroke="#ffe36c" stroke-width="3" stroke-linecap="round"/>
    <ellipse cy="-7" rx="8" ry="5" fill="#fff0c5"/>
    <path d="M-2-7q2 2 4 0" fill="none" stroke="#603826"/>
    <ellipse cy="-10" rx="3" ry="2" fill="#472716"/>
    <circle cx="-7" cy="-12" r="1.5"/><circle cx="6" cy="-12" r="1.5"/>
    <g class="mb-oar">
      <path d="M-6 0L15 15" stroke="#804523" stroke-width="4" stroke-linecap="round"/>
      <path d="M10 13q0-4 4-4l10 6q3 4-3 8l-3-1Z" fill="#ffdf5b" stroke="#833821" stroke-width="1.6"/>
    </g>
  </g>`;
  const shoal=`<ellipse rx="26" ry="10" cy="12" fill="#9cfff3"/>
    <path d="M-23 10l9-20 8-4 10 5 9-3 10 20-5 6-26 3Z" fill="#365975" stroke="#25495c" stroke-width="2"/>
    <path d="M-23 10l9-20 8-4 10 5-5 12-10 8Z" fill="#7899a8"/>
    <path d="M-14-10l8-4 10 5-13 5Z" fill="#dbe8d9"/>
    <path d="M4-9l9-3 9 18-10 4-6-2Z" fill="#55748c"/>
    <path d="M8-5l5-7 6 12Z" fill="#b4cbd2"/>
    <path d="M-22 12q7 4 12 1M9 17l14-4" stroke="#ebfffc" stroke-width="2.5" fill="none"/>
  `;
  const flag=`<ellipse rx="23" ry="10" cy="11" fill="#fbd674" stroke="#fff3bf" stroke-width="3"/>
    <path d="M-6 13v-34" stroke="#704029" stroke-width="4" stroke-linecap="round"/>
    <path d="M-6-21Q6-26 18-18L14-11L19-6Q5-11-6-5Z" fill="#fb4b39" stroke="#fffbcb" stroke-width="2"/>
    <path d="M0-17l8 3-8 2Z" fill="#fff4a8"/>`;
  const goldStar=`<path d="M0-21L6-7 21-6 10 4 13 19 0 12-13 19-10 4-21-6-6-7Z" fill="#ffe44e" stroke="#a65a13" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M0-16L3-4 14-4 2 0-8 11-4 1-13-4-4-4Z" fill="#fff8b6"/>`;
  function chartHTML(q,b,show,note){
    const track=route(q,b),{path,i,crash,error}=track;
    const r=60*q.w,c=60*q.h,stop=docked(note);
    const cells=array(q.w*q.h).map(k=>{
      const flow=q.flow[k],reef=q.rocks.includes(k);
      const sign=reef?shoal:k===q.finish?flag:k===q.star?goldStar:flow==null?'':
        `<g transform="rotate(${[180,-90,90,0][flow]})">
          <rect x="-27" y="-26" width="54" height="52" rx="13" fill="#04608f" opacity=".92"/>
          <path class="mb-current" d="M-21-13h16m-16 26h16" stroke="#61d4fb" stroke-width="3" stroke-linecap="round"/>
          <path d="M-17 0H16M4-12L16 0 4 12" stroke="white" fill="none" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>
        </g>`;
      return `<g transform="${pos(...center(q,k))}">
        <rect x="-29" y="-29" width="58" height="58" rx="9" fill="${(k+Math.floor(k/q.w)*(1-q.w%2))%2?'#0f82aa55':'#5aecda33'}"/>
        <path d="M-18-9q5 4 10 0t10 0M4 14q5 4 10 0t10 0" fill="none" stroke="#befff3" stroke-width="2" opacity=".42"/>
        ${sign}</g>`;
    }).join('');
    const pts=path.map(k=>center(q,k));
    if(crash)pts.push(crash);
    const line=b.length?`<polyline points="${pts.join(' ')}" fill="none" stroke="#004367" stroke-width="7" stroke-linejoin="round" opacity=".6"/>
      <polyline points="${pts.join(' ')}" fill="none" stroke="#ffec76" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="5 7"/>
      <polyline class="mb-trail" points="${pts.join(' ')}" fill="none" stroke="white" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" opacity="0"/>
      ${path.slice(1).map((v,j)=>track.wake[j]&&v!==q.finish?`<circle cx="${pts[j+1][0]}" cy="${pts[j+1][1]}" r="5" fill="#005f91" stroke="#affffc" stroke-width="2"/>`:'').join('')}
      ${crash?`<g transform="${pos(...crash)}"><circle r="12" fill="#c53820"/><path d="M-5-5l10 10M-5 5l10-10" fill="none" stroke="white" stroke-width="4"/></g>`:
        `<circle cx="${center(q,i)[0]}" cy="${center(q,i)[1]}" r="20" stroke="#ffff7a" stroke-width="4" fill="#ffef5022"/>`}`:'';
    const chevron=v=>`<svg width="26" height="26" viewBox="0 0 30 30" aria-hidden="true"><path transform="rotate(${[180,-90,90,0][v]} 15 15)" d="M4 15H26M16 5L26 15 16 25" stroke="currentColor" fill="none" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    const keys=directions.map((name,v)=>button(v,chevron(v),'mb-pad',`aria-label="向${name}划" ${muted(error||b.length>=q.budget)}`)).join('');
    return `<div class="mb-chart">
      <div class="mb-map" style="--ratio:${r/c}"><svg viewBox="0 0 ${r} ${c}" aria-label="海獭从起点出发，避开礁石，遇白箭头顺流漂一格">
        <defs><linearGradient id="mb-bay" x2=".4" y2="1"><stop stop-color="#24c5be"/><stop offset="1" stop-color="#077ba4"/></linearGradient></defs>
        <rect width="${r}" height="${c}" rx="11" fill="url(#mb-bay)"/>${cells}${line}
        <g class="mb-vessel" transform="${pos(...center(q,stop?i:q.origin))}">${dinghy}</g>
      </svg></div>
      <div class="mb-queue"><b>划桨</b>${array(q.budget).map(i=>`<i class="${b[i]==null?'':error&&i===b.length-1?'bad':'set'}">${signs[b[i]]||'·'}</i>`).join('')}</div>
      <div class="mb-keys">${keys}${button('undo','撤回','mb-pad mb-undo',muted(!b.length))}</div>
    </div>`;
  }
  function glide(field,q,b){
    if(!b.length)return 0;
    const {path,crash}=route(q,b),points=path.map(i=>center(q,i));
    const ship=field.querySelector('.mb-vessel'),trail=field.querySelector('.mb-trail');
    if(crash)points.push(crash);
    const ms=Math.min(1800,245*(points.length-1));
    ship.animate(points.map(([x,y])=>({transform:point(x,y)})),{duration:ms,fill:'both'});
    const len=trail.getTotalLength();
    trail.setAttribute('stroke-dasharray',len+' '+len);
    trail.setAttribute('opacity','.82');
    trail.animate([{strokeDashoffset:len},{strokeDashoffset:0}],{duration:ms,fill:'both'});
    return ms+145;
  }
  function swipe(field,q,b,change){
    const el=field.querySelector('.mb-map');
    // Keep the drag from swallowing the next control tap on touch screens.
    el.addEventListener('touchstart',hold,{passive:false});
    let from;
    el.onpointerdown=e=>{
      if(!e.isPrimary||e.button!==0)return;
      el.setPointerCapture(e.pointerId);from=[e.clientX,e.clientY];
    };
    el.onpointercancel=()=>{from=null};
    el.onpointerup=e=>{
      if(!from||!e.isPrimary)return;
      const x=e.clientX-from[0],y=e.clientY-from[1];from=null;
      if(Math.max(Math.abs(x),Math.abs(y))>16)change(String(Math.abs(x)>Math.abs(y)?(x<0?0:3):(y<0?1:2)));
    };
    field.querySelector('.mb-chart').onkeydown=e=>{
      const v=['ArrowLeft','ArrowUp','ArrowDown','ArrowRight','Backspace'].indexOf(e.key);
      if(v>=0){
        e.preventDefault();change(v===4?'undo':String(v));
        field.querySelector('.mb-pad:not(:disabled)')?.focus();
      }
    };
  }
  function hold(e){if(e.cancelable)e.preventDefault()}
  modes.drift={name:'洋流漂流',brief:'借水流，划船避礁',skill:'水流与运动',scene:'buoy',win:'靠岸啦！',test:'开船',
    make:chart,
    apply(q,b,k){
      if(k==='undo')b.pop();
      else if(/^[0-3]$/.test(k)&&b.length<q.budget&&!route(q,b).error)b.push(String(k));
      return b;
    },
    check:(q,b)=>b.length<=q.budget&&route(q,b).win,
    solve(q,b){return [...b.map(()=>'undo'),...q.answer]},
    error(q,b){
      const {error,star}=route(q,b);
      if(error)return ({edge:'要出海图啦，撤回最后一桨',wash:'被水流推上礁石了，换条路线',reef:'碰到礁石了，撤回最后一桨'})[error];
      if(!b.length)return '先点方向排好路线，再开船';
      if(q.star>=0&&!star)return '先经过金星，再去红旗';
      return b.length<q.budget?'还没到旗子，还能接着划':'桨数用完啦，借白箭头多走一格';
    },
    clue(q,b){
      const j=b.findIndex((k,i)=>q.answer[i]!==k);
      return j>=0?`试试把第 ${j+1} 桨改成向${directions[q.answer[j]]}`:
        b.length===q.budget?'路线排好啦，点开船试试':`下一桨试试向${directions[q.answer[b.length]]}划`;
    },
    html:chartHTML,mount:swipe,run:glide
  };
  // Ideal low-friction slope. On each level strip, rolling resistance
  // dissipates the energy of one height unit over 'glide' distance units.
  const lanes=[{name:'光面',glide:3},{name:'木板',glide:2},{name:'粗毡',glide:1}];
  function travel(q,[h,s]){
    if(q.first>=h*3)return h*3;
    return q.first+(h-q.first/3)*lanes[s].glide;
  }
  function downhill({n,d,int,pick}){
    const phase=n%4,first=phase===3?3*(d===2?int(1,2):1):0;
    const fixedH=phase===1,fixedS=phase===0,top=d===0?3:4;
    const choices=d===0?[0,2]:[0,1,2];
    const targetH=int(first/3+1,top),targetS=pick(choices);
    const answer=[targetH,targetS];
    const q={first,top,choices,fixedH,fixedS,answer};
    const aim=travel(q,answer);
    const alternatives=choices.flatMap(s=>array(top).map(i=>[i+1,s])).filter(([h,s])=>
      (fixedH?h===targetH:h!==targetH)&&(fixedS?s===targetS:s!==targetS)&&travel(q,[h,s])!==aim);
    const start=pick(alternatives);
    return {...q,start,aim,key:stamp([phase,aim,first,start]),
      skill:['起点高度与滑行','路面阻力','高度与阻力','分段减速'][phase],
      goal:`停在第 ${aim} 格`,
      idea:['路面一样，从越高处滑下就能滑得越远。','同样的坡高，阻力越大，滑得越近。','提高起点或减小阻力，都能滑得更远。','滑上粗糙的一段，车会更快慢下来。'][phase],
      instruction:[ '拖小车调高度，再放车','高度固定，点选路面再放车','拖车调高度，点按钮换路面',`前 ${first} 格是光面，调高度和后段路面`][phase]};
  }
  const x0=126,y0=164,unit=20,slopeX=21,slopeY=28;
  const tilt=180/Math.PI*Math.atan2(slopeY,slopeX);
  const cart=(h,x=0)=>`${pos(x0+x*unit-h*slopeX,y0-h*slopeY)} rotate(${h?tilt:0})`;
  const racer=`<g>
    <ellipse cy="-1" rx="21" ry="3" fill="#29263b55"/>
    <path d="M-18-12l-4-13h9l3 10zm8-9v-3q3-18 16-12 11 6 5 20Z" stroke="#613724" stroke-width="2" fill="#ffba2d" stroke-linejoin="round"/>
    <path d="M-6-28q6-8 16-1v6q-8 4-15 0Z" fill="#074269" stroke="#004664" stroke-width="2"/>
    <path d="M0-27l4 1" stroke="#8ffafc" stroke-width="3" stroke-linecap="round"/>
    <path d="M-19-16l31-1q9 0 11 9L17-5h-33l-6-6Z" fill="#ef5531" stroke="#72332a" stroke-width="2"/>
    <path d="M-15-13H16" stroke="#ffe585" stroke-width="3"/>
    ${[-12,13].map(x=>`<circle r="6.5" cx="${x}" cy="-6" fill="#1e354c" stroke="#142638"/><circle r="3" cx="${x}" cy="-6" fill="#ffe4aa"/>`).join('')}
  </g>`;
  const sky=`<defs>
      <linearGradient id="mb-sky" x2="0" y2="1"><stop stop-color="#49baf5"/><stop offset=".71" stop-color="#b6f9ef"/><stop offset="1" stop-color="#ffeb9d"/></linearGradient>
      <pattern id="mb-l0" width="35" height="16" patternUnits="userSpaceOnUse"><rect width="35" height="16" fill="#6adfea"/><path d="M0 16L12 0h8L8 16m6 0L26 0h4L18 16" fill="#d9ffff"/></pattern>
      <pattern id="mb-l1" width="31" height="16" patternUnits="userSpaceOnUse"><rect width="31" height="16" fill="#fdb566"/><path d="M0 12Q9 4 21 9M29 1v15" stroke="#af6030" fill="none" stroke-width="2"/></pattern>
      <pattern id="mb-l2" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#885488"/><path d="M0 0l6 6 6-6M0 6l6 6 6-6" stroke="#ffc0ed" fill="none" stroke-width="2.5"/></pattern>
    </defs>
    <rect width="390" height="210" fill="url(#mb-sky)"/>
    <circle cx="317" cy="39" r="31" fill="#ffea9c" stroke="#fff9d455" stroke-width="12"/>
    <path d="M102 63q-3-15 14-16 11-28 31-7 18-8 24 12 20-3 20 11ZM252 72q2-16 15-13 9-24 29-6 17-6 19 7 16-2 18 12Z" fill="#f8fffe"/>
    <path d="M0 129Q94 61 214 124q95-63 176-22v50H0" fill="#7bc7ad"/>
    <path d="M0 137q97-65 203-5 98-42 187-22v30H0" fill="#57ae93"/>
    <path d="M123 136h267v46H123Z" fill="#39c4d2"/>
    <path d="M142 145h30m11-6h23m131 7h37m-91-3h20" stroke="#aefff5" stroke-width="3" stroke-linecap="round"/>
    <path d="M112 151Q249 164 390 153v16H112" fill="#ffe6a6"/>
    <path d="M214 41q8-4 12 3 6-9 13-6m-36 16q6-2 10 3 3-6 9-5" stroke="#297488" stroke-linecap="round" stroke-width="3" fill="none"/>`;
  function courseHTML(q,b,show,note){
    const [h,s]=b,x=x0+q.aim*unit,stop=docked(note),max=q.top;
    const target=`<g transform="translate(${x} ${y0})">
      <rect x="-10" y="-63" width="20" height="63" rx="6" fill="#faff945e" stroke="#fbff7c" stroke-width="3" stroke-dasharray="5 4"/>
      <path d="M0 0v-73" stroke="#116142" stroke-width="4" stroke-linecap="round"/>
      <path d="M0-75l-26 10 26 10Z" fill="#009e4d" stroke="#f4ffa2" stroke-width="2"/>
      <path d="M-9 0H9" stroke="#efff72" stroke-width="6" stroke-linecap="round"/></g>`;
    const lane=(a,z,m)=>`<rect x="${x0+a*unit}" y="${y0}" width="${(z-a)*unit}" height="17" fill="url(#mb-l${m})" stroke="#4a513e" stroke-width="1.3"/>`;
    return `<div class="mb-course">
      <div class="mb-slope ${q.fixedH?'fixed':''}"><svg viewBox="0 0 390 210" aria-label="斜坡上共有${max}档高度，从第${h}档出发">
        ${sky}
        <path d="M0 ${y0-slopeY*max}H${x0-slopeX*max}L${x0} ${y0}H390V210H0Z" fill="#155576"/>
        <path d="M0 ${y0-slopeY*max}H${x0-slopeX*max}L${x0} ${y0}" stroke="#ffe565" stroke-width="6" fill="none" stroke-linejoin="round"/>
        ${array(max).map(i=>`<g transform="translate(0 ${y0-(i+1)*slopeY+15})">
          <path d="M28 1h${x0-(i+1)*slopeX-28}" stroke="#abdfdc" stroke-width="2" stroke-dasharray="5 4"/>
          <circle class="mb-pin ${h===i+1?'chosen':''}" r="11" cx="15" data-h="${i+1}"/>
          <text x="15" y="6">${i+1}</text></g>`).join('')}
        ${q.first?lane(0,q.first,0):''}${lane(q.first,13.2,s)}
        ${array(12).map(i=>`<g transform="translate(${x0+(i+1)*unit} 183)">
          <path d="M0-9V0" stroke="#02354b" stroke-width="2"/>
          ${i+1===q.aim?`<rect x="${q.aim>9?-13:-9}" y="2" width="${q.aim>9?26:18}" height="22" rx="6" fill="#ecff69"/>`:''}
          ${i+1===q.aim||i<8||(i%2===1&&Math.abs(i+1-q.aim)>1)?`<text x="0" y="19" fill="${i+1===q.aim?'#003727':'#fff'}">${i+1}</text>`:''}</g>`).join('')}
        ${target}
        <g class="mb-car" transform="${stop?cart(0,travel(q,b)):cart(h)}">${racer}</g>
      </svg></div>
      <div class="mb-height">
        ${!q.fixedH?button('down','−','mb-pad',`aria-label="降低起点" ${muted(h===1)}`):''}
        <b>${q.fixedH?'固定':'起点'}高度 <em>${h}</em> 格</b>
        ${!q.fixedH?button('up','+','mb-pad',`aria-label="升高起点" ${muted(h===max)}`):''}
      </div>
      <div class="mb-lanes">${q.choices.map(i=>button('s'+i,`<i class="mb-sw${i}"></i>${lanes[i].name}`,'mb-road',`aria-pressed="${i===s}" ${muted(q.fixedS)}`)).join('')}</div>
      <div class="mb-scale">${q.first?'前段每格高滑 3 格，后段滑':(q.fixedS?'固定':'')+lanes[s].name+' · 每升高 1 格，多滑'} ${lanes[s].glide} 格</div>
    </div>`;
  }
  function roll(field,q,b){
    const [h,s]=b,times=[],track=[];
    // Velocity at the foot is sqrt(2gh). Keep velocity continuous across
    // the two strips. Coordinates use one SVG unit per virtual pixel.
    const gravity=850,v=Math.sqrt(2*gravity*h*slopeY),t0=2*35*h/v;
    const steps=40;
    const append=(t,x,y,angle)=>{times.push(t);track.push({transform:point(x,y)+' rotate('+angle+'deg)'})};
    for(let i=0;i<=steps;i++){
      const u=i/steps,z=(1-u*u)*h;
      append(t0*u,x0-z*slopeX,y0-z*slopeY,tilt*Math.min(1,z*1.7));
    }
    let x=x0,t=t0,speed=v;
    for(const [L,m] of [[q.first,0],[12,s]]){
      const a=gravity*slopeY/(unit*lanes[m].glide);
      const end=Math.sqrt(Math.max(0,speed*speed-2*a*L*unit)),dt=(speed-end)/a;
      if(dt>0.00001)for(let i=1;i<=steps;i++){
        const time=dt*i/steps;
        append(t+time,x+speed*time-a*time*time/2,y0,0);
      }
      x+=L*unit;t+=dt;speed=end;if(speed<.001)break;
    }
    const ms=Math.round(Math.max(720,t*1000));
    track.forEach((v,i)=>v.offset=times[i]/times.at(-1));
    field.querySelector('.mb-car').animate(track,{duration:ms,fill:'both'});
    return ms+150;
  }
  function shift(field,q,b,change){
    if(q.fixedH)return;
    const box=field.querySelector('.mb-slope'),svg=box.querySelector('svg'),car=box.querySelector('.mb-car');
    box.addEventListener('touchstart',hold,{passive:false});
    const initial=car.getAttribute('transform');
    let selected;
    function sync(h){
      car.setAttribute('transform',h===b[0]&&selected===null?initial:cart(h));
      field.querySelector('.mb-height em').textContent=h;
      for(const pin of box.querySelectorAll('.mb-pin'))pin.classList.toggle('chosen',+pin.dataset.h===h);
    }
    function adjust(e){
      const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
      if(selected==null&&p.x>x0+25&&initial===cart(b[0]))return;
      const h=Math.max(1,Math.min(q.top,Math.round((y0-p.y+(p.x<29?15:-5))/slopeY)));
      if(h!==selected){selected=h;sync(h)}
    }
    box.onpointerdown=e=>{
      if(!e.isPrimary||e.button!==0)return;
      box.setPointerCapture(e.pointerId);adjust(e);
    };
    box.onpointermove=e=>{if(e.isPrimary&&selected!=null)adjust(e)};
    box.onpointercancel=()=>{selected=null;sync(b[0])};
    box.onpointerup=e=>{
      if(!e.isPrimary||selected==null)return;
      const h=selected;selected=null;
      if(h===b[0])sync(h);else change('h'+h);
    };
  }
  modes.ramp={name:'斜坡飞车',brief:'拖小车，滑向绿旗',skill:'能量与阻力',scene:'dock',win:'停稳啦！',test:'放车',
    make:downhill,
    apply(q,b,k){
      if(!q.fixedH){
        if(k==='up'&&b[0]<q.top)b[0]++;
        else if(k==='down'&&b[0]>1)b[0]--;
        else if(/^h[1-4]$/.test(k)&&+k[1]<=q.top)b[0]=+k[1];
      }
      if(!q.fixedS&&/^s[0-2]$/.test(k)&&q.choices.includes(+k[1]))b[1]=+k[1];
      return b;
    },
    check:(q,b)=>travel(q,b)===q.aim,
    solve(q,b){
      const d=q.answer[0]-b[0];
      return [...Array(Math.abs(d)).fill(d>0?'up':'down'),...b[1]===q.answer[1]?[]:['s'+q.answer[1]]];
    },
    clue(q,b){
      if(travel(q,b)===q.aim)return '试试现在的设置，点放车';
      if(q.fixedH)return travel(q,b)<q.aim?'换更光滑的路面，车能滑得更远':'换更粗糙的路面，车会早点停下';
      if(q.first)return '滑过前段光面，每 3 格用去 1 格坡高';
      return q.fixedS?'越靠近坡顶，滑下来的速度越快':'调高起点或换更滑的路面，车会滑得更远';
    },
    error(q,b){
      const x=travel(q,b),short=x<q.aim;
      const height=!q.fixedH&&(q.fixedS||(short?b[0]<q.top:b[0]>1));
      return `停在第 ${x} 格，${height?(short?'试试升高起点':'试试降低起点'):(short?'换更滑的路面':'换更粗糙的路面')}`;
    },
    html:courseHTML,run:roll,mount:shift
  };
})();


