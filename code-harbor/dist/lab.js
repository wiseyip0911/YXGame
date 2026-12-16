// Strategy island and programming room. Each challenge is deterministic and
// serializable. The short programs below are data, never evaluated as source.
(()=>{
  'use strict';
  const {add,btn,copy,esc}=CodeBay;
  const seq=n=>Array.from({length:n},(_,i)=>i),sum=a=>a.reduce((s,v)=>s+v,0);
  const list=(a,f)=>a.map(f).join(''),clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
  const view=(kind,body)=>`<div class="zl zl-${kind}">${body}</div>`;
  const chip=(label,cls='')=>`<b class="zl-chip ${cls}">${label}</b>`;
  const line=(...args)=>`<div class="zl-line">${args.join('')}</div>`;
  const label=(x,warn=false)=>chip(x,warn?'zl-red':'');
  const ico=(body,cls='')=>`<svg aria-hidden="true" viewBox="0 0 60 60" class="zl-icon ${cls}">${body}</svg>`;
  const star=(fill='#ffbc39')=>ico(`<path d="M31 4Q34 4 39 19L54 22Q60 24 46 37L48 53Q48 58 31 49L15 56Q10 57 14 37L4 26Q0 21 21 19Z" fill="${fill}" stroke="#9f581b" stroke-width="2.6" stroke-linejoin="round"/><path d="M27 12L23 23 12 25" fill="none" stroke="#fff2ad" stroke-width="4" stroke-linecap="round"/><g fill="#643b21"><circle cx="24" cy="31" r="2.4"/><circle cx="36" cy="31" r="2.4"/><path d="M26 36Q30 40 34 36" fill="none" stroke="#643b21" stroke-width="2"/></g>`);
  const gem=i=>ico(`<path d="M4 22L16 8H44L56 22 30 53Z" fill="${['#27b7fd','#ff7990','#9372ee','#22cfaa','#f8ad32','#08bcdb'][i%6]}" stroke="#155582" stroke-width="2.7" stroke-linejoin="round"/><path d="M4 22H56L30 53Z" fill="#063d8e" opacity=".23"/><path d="M18 22L24 8H36L42 22 30 53Z" fill="#fff" opacity=".42"/><path d="M11 21L19 12H27" stroke="white" stroke-width="3.5" fill="none" stroke-linecap="round"/>`);
  const boat=ico('<path d="M6 37H55L45 51H15Z" fill="#ff7950" stroke="#7d433f" stroke-width="2"/><path d="M30 37V7" stroke="#733732" stroke-width="4"/><path d="M28 9L9 32H28Z" fill="#fff3b3"/><path d="M34 12V32H51Z" fill="#56d8ff"/><path d="M5 53Q12 49 19 53T33 53T47 53T58 53" stroke="#56ddff" stroke-width="5" fill="none"/>');
  const sub=ico('<path d="M17 28L3 20V44L17 36" fill="#f67f29"/><path d="M25 20V9H37" stroke="#a4e5ef" stroke-width="6" stroke-linecap="round" fill="none"/><rect x="11" y="18" width="47" height="30" rx="15" fill="#ffbd37" stroke="#b47713" stroke-width="2"/><circle cx="40" cy="32" r="10" fill="#187d9c" stroke="#fffbf2" stroke-width="3"/><circle cx="37" cy="29" r="3.5" fill="#bef9ff"/><path d="M18 29L21 25H27" stroke="#fff1ae" stroke-width="3" stroke-linecap="round" fill="none"/>');
  const turtle=ico('<g fill="#77db68" stroke="#056c6b" stroke-width="2"><ellipse cx="48" cy="27" rx="11" ry="10"/><ellipse cx="36" cy="42" rx="6" ry="10" transform="rotate(-35 36 42)"/><ellipse cx="15" cy="42" rx="6" ry="9" transform="rotate(38 15 42)"/><ellipse cx="24" cy="28" rx="21" ry="16" fill="#2baf77"/></g><path d="M24 17L35 25 30 36H18L13 25Z" fill="#9fdb4d" stroke="#1d8045" stroke-width="2"/><circle cx="51" cy="25" r="2.7" fill="#164352"/>');
  const goldKey=ico('<g fill="none" stroke="#994410" stroke-width="8"><circle cx="19" cy="19" r="12"/><path d="M28 28L52 52M34 42L26 50M43 50L37 57"/></g>');
  const crab=ico('<g fill="#ff8064" stroke="#963f36" stroke-width="2"><path d="M13 31Q-5 20 6 8L11 17L18 7Q26 26 13 31M47 31Q65 20 54 8L49 17L42 7Q34 26 47 31"/><ellipse cx="30" cy="34" rx="21" ry="15"/><path d="M11 33L3 38M15 42L8 50M49 33L57 38M45 42L52 50" stroke-width="5" stroke-linecap="round"/></g><g fill="#581f33"><circle cx="23" cy="32" r="3"/><circle cx="37" cy="32" r="3"/><path d="M25 38Q30 45 35 38" fill="none" stroke="#581f33" stroke-width="2"/></g>');
  const keyBtn=(k,html,on=false,cls='',other='')=>btn(String(k),html,'zl-key '+cls+(on?' zl-on':''),`aria-pressed="${!!on}" ${other}`);
  const rectGrid=(size,body,cls='')=>`<div class="zl-grid ${cls}" style="--cols:${size}">${body}</div>`;
  function toggle(q,b,k){
    if(!/^\d+$/.test(k)||+k>=q.items.length)return null;
    const p=b.indexOf(+k);if(p<0)b.push(+k);else b.splice(p,1);return b;
  }
  const replay=(q,b)=>b.map((_,i)=>b.slice(0,i+1));
  function optimize(items,judge){
    let best=-Infinity,answer=[];
    for(let mask=1;mask<1<<items.length;mask++){
      const indices=seq(items.length).filter(i=>(mask>>i)&1);
      const run=judge(indices);
      if(!run.error&&run.score>best){answer=indices;best=run.score}
    }
    return {best,answer};
  }
  function packScore(q,b){
    const a=b.map(i=>q.items[i]),weight=sum(a.map(v=>v.w)),bulk=sum(a.map(v=>v.b));
    const pair=a.filter(v=>v.twin).length,score=sum(a.map(v=>v.p))+(pair===2?6:0);
    const error=weight>q.cap?'船太重了，卸下一件试试':q.d===2&&a.length>q.slots?'货舱不够，看看件数':
      q.d===4&&bulk>q.size?'体积超出了，换一件更小的':'';
    return {weight,bulk,score,pair,error};
  }
  add(4,'pack',{
    name:'宝箱装船',brief:'挑宝物，满载而归',skills:['凑足指定重量','限重下提高价值','限制装载件数','组合奖励与取舍','同时考虑重量和体积'],
    make(c){
      const {n,d,int}=c;
      // Four cargo profiles: balanced, one tempting heavy gem, similar weights,
      // and small jewels that are worth shipping together.
      const patterns=[[2,3,4,5,6,7],[7,4,3,2,2,5],[4,4,3,3,5,6],[1,2,3,4,6,7]];
      let q;
      for(let tries=0;tries<50;tries++){
        const items=patterns[n].slice(0,d?6:4+Math.min(n,2)).map((w,i)=>({
          w:Math.max(1,w+(c.extra?int(-1,2):0)),p:int(2,9),b:int(1,5),twin:d===3&&i<2
        }));
        if(n===1)items[0].p=11;
        if(n===3)items[0].p=4;
        const cap=d===0?sum(items.slice(-2).map(o=>o.w)):d===3?items[0].w+items[1].w+int(0,3):int(7,11);
        if(d===0)items.forEach(o=>o.p=o.w);
        q={d,cap,size:int(5,8),slots:n===3?3:2,items:c.mix(items)};
        Object.assign(q,optimize(q.items,b=>packScore(q,b)));
        if(q.answer.length<2)continue;
        if(d===2&&optimize(q.items,b=>packScore({...q,d:1},b)).best<=q.best)continue;
        if(d===4&&optimize(q.items,b=>packScore({...q,d:1},b)).best<=q.best)continue;
        break;
      }
      const target=d===0?q.cap:q.best-(d>1&&n===3?1:0);
      return {...q,start:[],target,test:'开船',
        goal:d?`不超载，赚到${target}枚金币`:`让货物正好重${q.cap}斤`,
        tip:['点宝石装船，再点卸下','上面看重量，宝石下方看金币','注意限重和货舱件数','两件带心的宝石合装多得6金','每件货同时占重量和体积'][d],
        hint:['先试两件重量相加，差几斤就换掉其中一件','别只装最贵的，两件小宝石可能比它更值钱','先从值钱的两件试起，再核对重量','比较两颗爱心的总价加6，与别的组合','重量还有余量时，也别忘了看看体积'][d],
        idea:['不同重量的物品可以凑出相同的总重量','背包问题要比较整组物品的总价值','限制件数后，轻的物品也会占掉一个名额','两件合装有奖励时，要把它们当作一组比较','有两种容量约束时，每次装船都要同时检查'][d]};
    },
    html(q,b){
      const s=packScore(q,b);
      return view('pack',line(boat,label(`${s.weight}/${q.cap}斤`,s.weight>q.cap),
        q.d===2?label(`${b.length}/${q.slots}件`,b.length>q.slots):q.d===4?label(`${s.bulk}/${q.size}格`,s.bulk>q.size):q.d===3?chip(`♥${s.pair}/2`):'',
        q.d?chip(`金 ${s.score}`,'zl-gold'):'')+
        `<div class="zl-meter"><i style="width:${Math.min(100,s.weight/q.cap*100)}%"></i></div>`+
        rectGrid(q.items.length<=4?2:3,list(q.items,(o,i)=>keyBtn(i,`<span>${o.twin?'♥ ':''}${o.w}斤${q.d===4?' · '+o.b+'格':''}</span>${gem(i)}${q.d?'<b>金币 '+o.p+'</b>':''}`,b.includes(i),'zl-cargo'))));
    },
    move:toggle,solve:q=>q.answer.map(String),frames:replay,
    judge(q,b){
      const s=packScore(q,b),ok=!s.error&&s.score>=q.target;
      return {ok,optimal:ok&&s.score===q.best,score:q.d?`${s.score} 金 / 最多 ${q.best}`:`${s.weight} 斤`,
        msg:s.error||(ok?'装载完成，扬帆出发！':q.d?`还差${q.target-s.score}金，试试换一组货`:`再加${q.cap-s.weight}斤就够了`)};
    }
  });
  function schedule(q,b){
    const cells=seq(q.span).map(()=>0),chosen=b.map(i=>q.items[i]);
    let score=q.d===4?sum(chosen.map(o=>o.pay)):b.length;
    const hours=sum(chosen.map(o=>o.r-o.l)),capacity=q.d===3?2:1;
    for(const o of chosen)for(let i=o.l;i<o.r+(q.d===2?1:0);i++)if(i<q.span)cells[i]++;
    const collision=cells.findIndex(x=>x>capacity);
    const error=q.d===0?(hours>q.span?'总用时太长，换艘小船':''):
      collision>=0?`第${collision+1}格挤满了${q.d===2?'，离港后要清场一格':''}`:'';
    return {score,error,hours,cells,capacity};
  }
  add(4,'berth',{
    name:'码头排班',brief:'挪出空位多接船',skills:['短任务优先','按结束时间选船','预留清场时间','双泊位并行调度','带收益的区间选择'],
    make(c){
      const {d,n,int}=c;
      const plans=[
        [[0,5],[0,2],[2,4],[4,7],[5,8],[1,6]],
        [[0,3],[1,2],[2,5],[3,6],[5,8],[6,8]],
        [[0,2],[2,3],[1,7],[3,5],[5,7],[7,8]],
        [[0,4],[2,5],[4,7],[5,6],[0,1],[6,8]]
      ];
      const span=d===0?8+n:8;
      let q;
      for(let t=0;t<40;t++){
        const items=c.mix(plans[n].map(([l,r],i)=>{
          if(!d){l=0;r=[2,3,4,5,6,1][i]+(c.extra?int(0,2):0)}
          else if(c.extra){l=clamp(l+int(-1,1),0,7);r=clamp(r+int(-1,1),l+1,8)}
          return {l,r,pay:int(2,9)+(r-l)};
        }));
        q={d,items,span};Object.assign(q,optimize(items,b=>schedule(q,b)));
        if(q.answer.length>=2&&q.answer.length<items.length)break;
      }
      return {...q,start:[],test:'靠岸',
        goal:d===4?`排船赚到${q.best}金`:`安排${q.best}艘船靠岸`,
        tip:['点船排队，总时长别超过上限','点选船只，色条不能重叠','每船用完还要空一格，灰格也算','有两个泊位，每格至多两艘船','色条不能重叠，比一比总收入'][d],
        hint:['先接用时最短的船，更容易腾出位置','先试结束最早的一艘，下一艘从空格接上','先找最早清场的船，再接清场后的下一艘','看顶端每格的船数，三船同时到就要舍弃一艘','比较一艘长船与几艘短船的金币总和'][d],
        idea:['每船价值相同时，短任务优先能接更多船','只有一个泊位时，先选最早结束的能留出更多时间','把清场时间一起算进占用区间再比较','同时靠港数量不超过泊位数，船只才排得下','收益不同的区间，最早结束不一定赚得最多'][d]};
    },
    html(q,b){
      const s=schedule(q,b);
      const bars=o=>`<div class="zl-bars">${list(seq(q.span),j=>`<i class="${o?j>=o.l&&j<o.r?'zl-busy':q.d===2&&j===o.r?'zl-gap':'':!q.d?j<s.hours?'zl-busy':'':s.cells[j]>s.capacity?'zl-over':s.cells[j]?'zl-busy':''}">${!o&&q.d?s.cells[j]||'·':''}</i>`)}</div>`;
      return view('berth',line(label(q.d===4?`${s.score} 金`:`${b.length} 艘`,!!s.error),bars(null),chip(q.d===0?s.hours+'/'+q.span+'时':s.capacity+'泊位'))+
        rectGrid(2,list(q.items,(o,i)=>keyBtn(i,`<span>${boat}${String.fromCharCode(i+65)} <b>${!q.d?(o.r+'小时'):q.d===4?o.pay+'金':(o.l+1===o.r?'第'+o.r:'第'+(o.l+1)+'–'+o.r)+'格'}</b></span>${bars(o)}`,b.includes(i),'zl-ship'))));
    },
    move:toggle,solve:q=>q.answer.map(String),frames:replay,
    judge(q,b){
      const s=schedule(q,b),ok=!s.error&&s.score===q.best;
      return {ok,optimal:ok,msg:s.error||(ok?'全部就位，完美调度！':q.d===4?'把两种组合的收入比一比':'还可以再安排一艘船')};
    }
  });

  add(4,'vault',{
    name:'珍珠密锁',brief:'逐格找齐密码',skills:['比较数位大小','限定两数和或差','按乘积筛选','整除与余数','多条件枚举去重'],
    make(c){
      const {d,n,int}=c;
      const values=c.extra?c.mix(seq(9).map(i=>i+1)).slice(0,6):[[1,2,3,1,2,3],[2,4,6,2,4,6],[1,3,5,2,3,4],[3,4,5,3,4,5]][n];
      let left=values.slice(0,3),right=values.slice(3);
      if(!d)right=left.slice();
      const items=left.flatMap(x=>right.map(y=>({x,y})));
      // Enumerate all valid rule parameters first: every lock has a nonempty
      // proper answer, including irregular grids from additional missions.
      const options=[];
      function rule(text,test){
        const keys=seq(9).filter(i=>test(items[i].x,items[i].y));
        if(keys.length>=2&&keys.length<=6)options.push({text,keys});
      }
      for(let t=0;t<=81;t++){
        if(d===1){
          if(n<2)rule('甲 + 乙 = '+t,(x,y)=>x+y===t);
          else rule('两数相差 '+t,(x,y)=>Math.abs(x-y)===t);
        }
        if(d===2){
          if(n%2)rule('甲 × 乙 ≥ '+t,(x,y)=>x*y>=t);
          else rule('甲 × 乙 ≤ '+t,(x,y)=>x*y<=t);
        }
      }
      if(d===3||d===4)for(let a=2;a<=9;a++)for(let r=0;r<a;r++){
        const diff=d===4&&n%2===0;
        const cond=diff?' 且甲≠乙':d===4?' 且甲+乙≤'+(left[1]+right[1]):'';
        rule(`密码÷${a}余${r}${cond}`,(x,y)=>(10*x+y)%a===r&&(!cond||(diff?x!==y:x+y<=left[1]+right[1])));
      }
      if(!options.length){
        right=left.slice();items.splice(0,9,...left.flatMap(x=>right.map(y=>({x,y}))));
        if(d===1)rule('甲 + 乙 = '+(left[0]+left[1]),(x,y)=>x+y===left[0]+left[1]);
        else if(d===4)rule('甲≠乙 且甲+乙是偶数',(x,y)=>x!==y&&(x+y)%2===0);
        else rule(['甲 < 乙','甲 > 乙','甲 = 乙','甲 ≠ 乙'][n],(x,y)=>[x<y,x>y,x===y,x!==y][n]);
      }
      const chosen=c.pick(options);
      return {items,left,right,...chosen,start:[],test:'开锁',goal:`找齐${chosen.keys.length}枚密码珍珠`,
        tip:'甲是十位，乙是个位，点亮符合规则的格',
        hint:['先看甲，再按顺序把乙从左往右试一遍','把左侧数字固定，逐个试同一排的三个数','先算每排的乘积，再检查等号也算不算','密码是两位数，减去最接近的较小倍数看余数','先找余数对的，再用第二条规则排除'][d],
        idea:['两组各三个数，两两配对一共九种情况','固定一个数再枚举另一个，既不重复也不漏掉','找到乘积的分界线，能一次排除多个组合','除以同一个数，同余的密码相差它的整数倍','多条件筛选时，只保留同时满足每条规则的组合'][d]};
    },
    html(q,b){
      return view('vault',line(chip(esc(q.text),'zl-gold'),chip(b.length+'/'+q.keys.length))+
        `<div class="zl-vgrid"><b>甲＼乙</b>${list(q.right,n=>'<b>'+n+'</b>')}${list(q.left,(x,r)=>'<b>'+x+'</b>'+list(q.right,(y,j)=>keyBtn(r*3+j,`<span>${x}</span>${y}`,b.includes(r*3+j),'zl-pearl')))}</div>`);
    },
    move:toggle,solve:q=>q.keys.map(String),frames:replay,
    judge(q,b){
      const bad=b.find(i=>!q.keys.includes(i)),ok=bad==null&&b.length===q.keys.length;
      return {ok,msg:ok?'所有锁珠都亮了！':bad!=null?`${q.items[bad].x}${q.items[bad].y} 不合规则，再检查这颗`:`还有${q.keys.length-b.length}颗符合规则`};
    }
  });
  const climbAllowed=(q,col,row,prev)=>row>=0&&row<3&&col<q.cols.length&&
    Math.abs(row-prev)<=1&&!q.cols[col][row].block;
  // A path's future depends on its column, current row and whether it has
  // already found the key. Cache each state, not individual full paths.
  function climbBest(q){
    const memo=new Map(),cheaper=q.d===2;
    function go(col,row,key){
      if(col===q.cols.length)return q.d===4&&!key?null:{value:0,path:[]};
      const hash=[col,row,key].join('/');
      if(memo.has(hash))return memo.get(hash);
      let best=null;
      for(const j of seq(3))if(climbAllowed(q,col,j,row)){
        const o=q.cols[col][j],tail=go(col+1,j,key||o.key);
        if(!tail)continue;
        const value=o.v+tail.value;
        if(!best||(cheaper?value<best.value:value>best.value))best={value,path:[j,...tail.path]};
      }
      memo.set(hash,best);return best;
    }
    return go(0,1,false);
  }
  const climbValue=(q,b)=>sum(b.map((i,j)=>q.cols[j][i].v));
  add(4,'stairs',{
    name:'珊瑚阶梯',brief:'连线攒珍珠',skills:['逐列积累收益','绕开禁行格','最小路径消耗','含负数的路线选择','携带钥匙的路径状态'],
    make(c){
      const {d,n,int}=c;
      const count=d===0&&n===0?3:d>=3?5:4;
      let q,best;
      for(let t=0;t<60;t++){
        const cols=seq(count).map((j)=>seq(3).map(i=>({v:d===3?int(-4,7):int(1,9),block:false,key:false})));
        if(d===1)for(let j=1;j<count;j++)cols[j][(n+j+(c.extra?int(0,2):0))%3].block=true;
        if(d===4){
          cols[1+n%2][n<2?0:2].key=true;
          cols[count-1][n%2?2:0].block=true;
        }
        q={d,cols};best=climbBest(q);
        if(best&&best.path.some((v,i)=>i&&v!==best.path[i-1])&&(d!==3||best.value>0))break;
      }
      const value=best.value;
      const reach=d===2?value:Math.max(1,value-(n===0?2:n===1?1:0));
      return {...q,...best,reach,start:[],test:'收网',goal:d===2?`用${value}氧气走到最右边`:`${d===4?'拿钥匙，':''}至少${reach}颗珍珠`,
        tip:'每列点一格，可平走或斜走一格',
        hint:['先看前两列的合计，第一格最大不一定最好','从最右边倒着看，选一条不被石头挡住的路','每到一格，只保留到达它的最低氧气消耗','红色会扣分，但它旁边可能有更多珍珠','从钥匙那格向左右两边分别找最赚的路线'][d],
        idea:['同一格出发，后面相同，只要保留之前最好的路线','无法经过的格子不参与最优路线比较','到某一格的最少消耗等于之前的最小值加本格','只看眼前最大值，可能错过后面更好的机会','除了位置，是否拿过钥匙也会影响路线选择'][d]};
    },
    html(q,b){
      const last=b.length?b[b.length-1]:1,total=climbValue(q,b);
      const found=b.some((r,i)=>q.cols[i][r].key);
      const links=[];
      for(let i=1;i<q.cols.length;i++)for(let j=0;j<3;j++)for(let k=0;k<3;k++)
        if(!q.cols[i-1][j].block&&climbAllowed(q,i,k,j))links.push(`<line x1="${i*2-1}" y1="${j*2+1}" x2="${i*2+1}" y2="${k*2+1}" vector-effect="non-scaling-stroke" stroke="#a2e9ee66" stroke-width="2"/>`);
      return view('stairs',line(q.d===4?chip(found?'已取钥匙':'找钥匙'):turtle,chip((q.d===2?'氧气 ':'珍珠 ')+total+' / '+q.reach,'zl-gold'),chip(b.length+'/'+q.cols.length+'列'))+
        `<div class="zl-coral" style="--cols:${q.cols.length}"><svg preserveAspectRatio="none" viewBox="0 0 ${q.cols.length*2} 6">${links.join('')}<polyline points="${b.map((j,i)=>(i*2+1)+','+(j*2+1)).join(' ')}" fill="none" stroke="#ffdf72" stroke-width="6" vector-effect="non-scaling-stroke"/></svg>`+
        list(q.cols,(col,i)=>list(col,(o,j)=>{
          const name=i*3+j,sel=b[i]===j,ready=i===b.length&&climbAllowed(q,i,j,last);
          return keyBtn(name,o.block?'✕':(o.key?goldKey:'')+o.v,sel,'zl-rock'+(ready?' zl-go':'')+(o.block?' zl-block':'')+(o.v<0?' zl-loss':'')+(o.key?' zl-keymark':''),
            `style="grid-row:${j+1};grid-column:${i+1}" ${ready||sel?'':'disabled'} aria-label="第${i+1}列第${j+1}行${o.key?'钥匙':''} ${o.v}"`);
        }))+'</div>');
    },
    move(q,b,k){
      if(!/^\d+$/.test(k))return null;
      const i=Math.floor(+k/3),r=+k%3;
      if(i<b.length&&b[i]===r)return b.slice(0,i);
      if(i!==b.length||!climbAllowed(q,i,r,b.length?b[b.length-1]:1))return null;
      b.push(r);return b;
    },
    solve:q=>q.path.map((r,i)=>String(i*3+r)),frames:replay,
    judge(q,b){
      const value=climbValue(q,b);
      if(b.length!==q.cols.length)return {ok:false,msg:'沿亮起的格子走到最后一列'};
      if(q.d===4&&!b.some((r,j)=>q.cols[j][r].key))return {ok:false,msg:'还差黄色钥匙，点走过的格子退回'};
      const optimal=value===q.value,ok=optimal||(q.d!==2&&value>=q.reach);
      return {ok,optimal,score:`${value} / 最优 ${q.value}`,msg:optimal?'找到了最棒的路线！':ok?'达到目标，还能再找更好的路线！':q.d===2?`多用了${value-q.value}氧气，再找一条`:`还差${q.reach-value}颗珍珠，换条路线`};
    }
  });
  // Exact adversarial play, including the variant where the last star loses.
  const starMoves=(piles,allowed)=>piles.flatMap((n,i)=>allowed.filter(t=>t<=n).map(t=>i+'-'+t));
  function take(piles,key){const [r,t]=key.split('-').map(Number),a=piles.slice();a[r]-=t;return a}
  function strategy(allowed,misere){
    const cache=new Map();
    function winning(p){
      if(!sum(p))return misere;
      const k=p.join('.');
      if(!cache.has(k))cache.set(k,starMoves(p,allowed).some(m=>!winning(take(p,m))));
      return cache.get(k);
    }
    return {winning,best(p){const a=starMoves(p,allowed);return a.find(m=>!winning(take(p,m)))||a[a.length-1]}};
  }
  function starTurn(q,b,key){
    if(b.winner||!starMoves(b.p,q.allowed).includes(key))return null;
    const player=take(b.p,key);
    if(!sum(player))return {p:player,winner:q.misere?2:1,human:key};
    const robot=strategy(q.allowed,q.misere).best(player),p=take(player,robot);
    return {p,robot,human:key,winner:sum(p)?0:q.misere?1:2};
  }
  add(4,'nim',{
    name:'最后一颗星',brief:'跟章鱼轮流取星',skills:['逆推必胜局面','找到每轮互补数','避开最后一颗','不连续的合法取法','双堆博弈与对称'],
    make(c){
      const {d,n}=c;
      const cap=d===0?2:c.extra?c.int(d===1?3:2,4):d===1?3+(n>=2):[2,3,3,4][n];
      const second=c.int(2,5);
      const allowed=d===3?(c.extra?[1,second,c.int(second+1,7)]:[[1,3,4],[1,2,4],[1,3,5],[1,4,5]][n]):seq(cap).map(i=>i+1);
      const misere=d===2,engine=strategy(allowed,misere);
      const options=d===4?seq(7).flatMap(a=>seq(7).map(b=>[a+1,b+1])).filter(([a,b])=>a+b>=5):seq(14).map(i=>[i+(d?5:3)]);
      const good=options.filter(a=>engine.winning(a)&&sum(a)<=16);
      const p=c.extra?c.pick(good):good[Math.floor(n*good.length/4)];
      return {allowed,misere,start:{p,winner:0},test:'看结果',goal:misere?'别拿最后一颗星':'拿到最后一颗星',
        tip:d===4?'点对应排的数字，只从那排取星':'你先手，点取星数，章鱼自动回应',
        hint:['剩3颗轮到对方，你就能拿到最后一颗',`试着留给章鱼${cap+1}的倍数，每轮合起来拿${cap+1}颗`,`剩1颗轮到对手就赢，往前再加${cap+1}颗试试`,'先从剩1颗开始往前推，注意哪些数不能取',`两排分别除以${cap+1}，试着让剩下的余数相同`][d],
        idea:['每回合拿一两颗时，留下三的倍数能控制结局',`每回合最多拿${cap}颗，可以用${cap+1}减去对方拿的数量`,'最后一颗会输时，关键位置从零变成了一','可取数量有缺口时，需要逐个判断留下的局面',`每堆最多取${cap}颗时，让两堆除以${cap+1}余数相同就占优`][d]};
    },
    html(q,b){
      const word=m=>m?(b.p.length>1?(m[0]==='0'?'上':'下'):'')+m.slice(2):'';
      return view('nim',line(chip(q.misere?'末颗输':'末颗赢','zl-gold'),chip(b.human?'你取'+word(b.human):'你先手'),
        chip(b.winner?(b.winner===1?'你赢啦':'章鱼获胜'):b.robot?'章鱼取'+word(b.robot):'章鱼等你'))+
        list(b.p,(v,i)=>`<div class="zl-pile"><div class="zl-stars">${list(seq(v),(_,j)=>`<i style="--j:${j}">${star(i?'#ff998a':undefined)}</i>`)}${!v?'<b>取完啦</b>':''}</div><div class="zl-take">${chip((b.p.length===2?(i?'下':'上'):'余')+' '+v)}${list(q.allowed,t=>keyBtn(i+'-'+t,'取 '+t,false,'zl-tap',v<t||b.winner?'disabled':''))}</div></div>`));
    },
    move:starTurn,
    solve(q){
      let b=copy(q.start);const out=[],engine=strategy(q.allowed,q.misere);
      while(!b.winner){const key=engine.best(b.p);out.push(key);b=starTurn(q,b,key)}
      return out;
    },
    judge(q,b){
      return {ok:b.winner===1,msg:b.winner===1?'最后一手，赢过章鱼！':b.winner===2?'章鱼赢了，撤回试试另一种取法':'轮到你啦，点数字继续取星'};
    }
  });

  // Short C++ snippets use the same bounded arithmetic as their game model.
  const pre=(lines,active=-1)=>`<div class="zl-code">${list(lines,(s,i)=>`<code class="${i===active?'zl-running':''}">${esc(s)}</code>`)}</div>`;
  const blocks=parts=>`<div class="zl-blocks">${list(parts,(v,i)=>`<b class="zl-c${i%3}">${esc(v)}</b>`)}</div>`;
  const flex=(a,b)=>`<div class="zl-split"><div class="zl-source">${a}</div>${b}</div>`;
  const arrows=['→','↑','←','↓'],ds=[1,3,-1,-3],ops=['++x;','++y;','--x;','--y;'];
  function scriptPath(plan,start){
    const ans=[];let p=start;
    for(const d of plan){p+=ds[d];ans.push(p)}
    return ans;
  }
  function adjacent(p,j){return Math.abs(p%3-j%3)+Math.abs(Math.floor(p/3)-Math.floor(j/3))===1}
  add(5,'script',{
    name:'海龟领航',brief:'跟着程序游海图',skills:['按顺序读方向','展开重复积木','读懂坐标自增减','展开循环体','跟踪循环中的分支'],
    make(c){
      const {d,n}=c;
      let start=0,plan=[],code=[],parts=[];
      const flip=c.extra&&c.int(0,1),mx=c.extra&&c.int(0,1),my=c.extra&&c.int(0,1);
      const turn=k=>{
        const a=flip?[1,0,3,2][k]:k;
        return (a%2===0?mx:my)?(a+2)%4:a;
      };
      start=(mx?2:0)+(my?6:0);
      const init=`int x=${start%3},y=${Math.floor(start/3)};`;
      if(d<=2){
        const paths=[
          [[0,1,0],[1,0,3,0],[0,1,2,1,0],[1,1,0,3,0,1]],
          [[0,0,1,1],[1,1,0,0,3],[0,0,1,2,2,1],[1,1,0,0,3,3,2]],
          [[0,1,0,1],[1,0,3,0,1],[0,0,1,2,1],[1,1,0,3,0,1]]
        ];
        plan=paths[d][n].map(turn);
        if(c.extra&&d!==1){
          // A bounded random walk with no immediate backtracking.
          let pos=start,prev=-1;
          const len=Math.min(7,plan.length+c.int(0,2));
          plan=[];
          for(let k=0;k<len;k++){
            const j=c.pick(seq(4).filter(j=>{
              const to=pos+ds[j];
              return to>=0&&to<9&&adjacent(pos,to)&&to!==prev;
            }));
            plan.push(j);prev=pos;pos+=ds[j];
          }
        }
        if(c.extra&&d===1&&c.int(0,1)&&plan.length<7)plan.push((plan[plan.length-1]+2)%4);
        if(d===0)parts=plan.map(v=>arrows[v]);
        if(d===1){
          for(let i=0;i<plan.length;){let j=i+1;while(plan[j]===plan[i])j++;
            parts.push(arrows[plan[i]]+(j-i>1?' × '+(j-i):''));i=j}
        }
        if(d===2)code=[init,...plan.map(k=>ops[k])];
      }else if(d===3){
        const shapes=[[0,1],[1,0],[0,1,2],[1,0,3],[0,1,2,3],[1,0,3,2],[0,1,2,0],[1,0,3,1]];
        const pattern=(c.extra?c.pick(shapes):shapes[n]).map(turn);
        const offset=c.extra?c.int(0,5):0;
        plan=pattern.concat(pattern);
        code=[init,`for(int i=${offset};`, `    i<${offset+2};++i){`,...pattern.map(k=>'  '+ops[k]),'}'];
      }else{
        const count=n===0?3:4;
        const cond=['i%2==0','i<2','i>=2','i%2==1'][n];
        const test=i=>[i%2===0,i<2,i>=2,i%2===1][n];
        plan=seq(count).map(i=>turn(test(i)?0:1));
        code=[init,'for(int i=0;',`    i<${count};++i){`,'  if('+cond+')','    '+ops[turn(0)],'  else','    '+ops[turn(1)],'}'];
      }
      return {start:[],plan,code,parts,source:start,answer:scriptPath(plan,start),test:'试航',
        goal:'照程序画出海龟航线',tip:d>=2?'x向右，y向上，每步点相邻一格':'读左边积木，按顺序点相邻海格',
        hint:['从海龟出发，一块积木走一步','箭头后面写几，就沿同一个方向走几格','++ 表示加一，-- 表示减一，留意坐标轴方向','循环里每一行都走完，再从第一行重新走','先写出每次的 i，再看这一轮走 if 还是 else'][d],
        idea:['指令按先后顺序执行，顺序不同航线也会变','重复积木把连续相同的动作缩成一条指令','每次改变一个坐标，就能控制海龟水平或竖直移动','循环会把花括号里的整组动作重复执行','每一轮循环都要根据当前的条件重新选择分支'][d]};
    },
    html(q,b){
      const last=b.length?b[b.length-1]:q.source;
      const map=`<div class="zl-map"><svg viewBox="0 0 6 6" aria-hidden="true"><polyline points="${[q.source,...b].map(i=>(2*(i%3)+1)+','+(5-2*Math.floor(i/3))).join(' ')}" stroke="#ffec96" stroke-width=".105" stroke-linejoin="round" fill="none"/></svg>`+
        list([6,7,8,3,4,5,0,1,2],i=>keyBtn(i,last===i?turtle:b.includes(i)?'<i></i>':adjacent(i,last)?'＋':'·',false,'zl-water',
          `aria-label="坐标${i%3},${Math.floor(i/3)}" ${adjacent(i,last)&&b.length<q.plan.length?'':'disabled'}`))+'</div>';
      return view('script',line(chip('x → '+last%3),chip('y ↑ '+Math.floor(last/3)),chip(b.length+' / '+q.plan.length+' 步','zl-gold'))+
        flex(q.d<2?blocks(q.parts):pre(q.code,q.d===2?b.length+1:-1),map));
    },
    move(q,b,k){
      const p=b.length?b[b.length-1]:q.source;
      if(!/^[0-8]$/.test(k)||b.length>=q.answer.length||!adjacent(p,+k))return null;
      b.push(+k);return b;
    },
    solve:q=>q.answer.map(String),frames:replay,
    judge(q,b){
      const i=b.findIndex((v,j)=>q.answer[j]!==v);
      if(i!==-1)return {ok:false,msg:`第${i+1}步要往${['右','上','左','下'][q.plan[i]]}游一格`};
      const ok=b.length===q.answer.length;return {ok,msg:ok?'海龟游过了整段程序！':`还差${q.answer.length-b.length}步，继续点海格`};
    }
  });

  const arith=(x,op,v)=>[x+v,x-v,x*v][op];
  const operators=['+','−','×'],assign=['+=','-=','*='];
  function patchChoices(q,i){
    if(q.d===0)return [1,2,3,4];
    if(q.d===1)return operators;
    if(q.d===2)return assign;
    if(q.d===3)return [[0,1,2],[3,4,5],[1,2,3]][i];
    return [['<','==','>'],['+1','+2','+3'],['-1','-2','-3']][i];
  }
  function patchRun(q,v){
    if(q.d<=2){
      let x=q.x;
      v.forEach((p,i)=>{x=q.d===0?x+p+1:arith(x,p,q.args[i])});
      return [x];
    }
    if(q.d===3){
      let x=0;
      for(let i=v[0];i<v[1]+3;i+=v[2]+1)x+=q.add?i:1;
      return [x];
    }
    return q.inputs.map(x=>[x<q.cut,x===q.cut,x>q.cut][v[0]]?x+v[1]+1:x-v[2]-1);
  }
  const equal=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]);
  function patched(q,b){return q.base.map((p,i)=>i===b.i&&b.v!==-1?b.v:p)}
  function repairs(q){
    return seq(3).flatMap(i=>seq(patchChoices(q,i).length).map(v=>({i,v})))
      .filter(b=>equal(patchRun(q,patched(q,b)),q.target));
  }
  function patchLine(q,p,i){
    const a=patchChoices(q,i)[p];
    if(q.d===0)return ' + '+a;
    if(q.d===1)return a+' '+q.args[i];
    if(q.d===2)return `x ${a} ${q.args[i]};`;
    if(q.d===3)return [`for(int i=${a};`,`    i<${a};`,`    i+=${a})`][i];
    return [`if(x ${a} ${q.cut})`,`  x=x${a};`,`else x=x${a};`][i];
  }
  add(5,'patch',{
    name:'螃蟹修理铺',brief:'找出程序里的小虫',skills:['修正数量错误','修正运算符','调试复合赋值','检查循环起点与界限','用多组输入验证分支'],
    make(c){
      const {d,n,int}=c;
      const cut=int(4,8);
      let q;
      for(let t=0;t<60;t++){
        const base=seq(3).map(()=>int(0,d===0?3:2));
        q={d,base,cut,x:d===0?0:int(4,9),args:seq(3).map(()=>int(2,4)),add:n>=2,inputs:[cut-1,cut,cut+1]};
        const bad=patchRun(q,base);
        const i=t<20?n%3:int(0,2),v=int(0,d===0?3:2);
        q.target=patchRun(q,patched(q,{i,v}));
        if(!equal(q.target,bad)&&q.target[0]>=0&&q.target[0]<100&&bad[0]<100&&
          (d!==1||bad[0]>0)&&(!t||t>=12||repairs(q).length===1))break;
      }
      if(equal(patchRun(q,q.base),q.target)){
        const b=seq(3).flatMap(i=>seq(3).map(v=>({i,v}))).find(p=>!equal(patchRun(q,patched(q,p)),q.target));
        q.target=patchRun(q,patched(q,b));
      }
      return {...q,start:{i:-1,v:-1},goal:d===4?'改一处，修好三次试跑':`只改一处，结果变成${q.target[0]}`,
        tip:'先点一行，再点下方的替换片',test:'试跑',
        hint:['把目标减去现在的数，找能补足差值的一行','乘法会把之前累积的数一起放大','x *= 2 意味着把现在的 x 翻倍','用手指数出 i 会取哪些值，不包括上界','输入刚好等于分界值时，别漏掉等号的影响'][d],
        idea:['先比较实际结果和目标，就能缩小排错范围','同样的数，换一个运算符就可能改变后面每一步','复合赋值会用原来的值算出新值，再存回同一变量','循环起点、终点条件和步长都会影响执行次数','边界两侧和正好落在边界的输入都值得单独测试'][d]};
    },
    html(q,b){
      const v=patched(q,b),out=patchRun(q,v),i=b.i;
      const left=`<div class="zl-fix">${q.d===2?'<code>int x='+q.x+';</code>':q.d===3?'<code>int x=0;</code>':''}${list(v,(p,j)=>keyBtn('r'+j,(q.d===0?crab:'')+esc(patchLine(q,p,j)),i===j,'zl-fixrow'))}${q.d===3?'<code>'+(q.add?' x+=i;':' ++x;')+'</code>':''}</div>`;
      const right=`<div class="zl-tests">${q.d===4?'<small>输入 → 结果 / 目标</small>':chip(q.d===3?'起始 x = 0':'起始 '+q.x)}${list(out,(x,j)=>`<b class="${x===q.target[j]?'zl-pass':''}">${q.d===4?q.inputs[j]+' → ':''}${x} / ${q.target[j]}</b>`)}${q.d<4?'<small>试跑值 / 目标</small>':''}</div>`;
      const choices=i<0?chip('点选要修的一行'):list(patchChoices(q,i),(x,j)=>keyBtn('v'+j,esc(x),j===b.v,'zl-tap'));
      return view('patch',flex(left,right)+`<div class="zl-take">${choices}</div>`);
    },
    move(q,b,key){
      if(/^r[0-2]$/.test(key))return {i:+key[1],v:-1};
      if(/^v[0-3]$/.test(key)&&b.i>=0&&+key[1]<patchChoices(q,b.i).length)return {i:b.i,v:+key[1]};
      return null;
    },
    solve(q){const p=repairs(q)[0];return ['r'+p.i,'v'+p.v]},
    judge(q,b){
      const v=patchRun(q,patched(q,b)),j=v.findIndex((x,i)=>x!==q.target[i]);
      return {ok:j<0,msg:j<0?'修复成功，所有试跑都通过！':b.v<0?'点一行再装上替换片':q.d===4?`输入${q.inputs[j]}时，应得到${q.target[j]}`:`现在是${v[0]}，还要调到${q.target[0]}`};
    }
  });

  function bridgeRun(q,path){
    let a=q.a,b=q.b,t=0;
    const history=[{a,b,t}];
    const mark=()=>history.push({a,b,t});
    const failure=error=>({error,history,a,b});
    const loops=q.d>=3?q.loops:1;
    for(let r=0;r<loops;r++){
      for(const j of path){
        const op=q.items[j];
        if(q.d<=1){
          if(op==='grab'){
            if(a!==q.deep)return failure('要潜到宝箱那一层才能取宝');
            b++;
          }else if(op==='power'){
            if(a!==0)return failure('回到水面才能充能');
            t=1;
          }else{
            if(q.d===1&&op>0&&!t)return failure('先在水面充能才能下潜');
            a+=op;
            if(a<0||a>q.deep)return failure('潜艇撞到边界了，换个顺序');
          }
        }else{
          switch(op){
            case 't=a;': t=a;break; case 't=b;': t=b;break;
            case 'a=b;': a=b;break; case 'b=a;': b=a;break;
            case 'a=t;': a=t;break; case 'b=t;': b=t;break;
            case 'a+=b;':a+=b;break; case 'b+=a;':b+=a;break;
            case '++a;':++a;break;case '++b;':++b;break;
            case 't=a+b;':t=a+b;break;
          }
        }
        mark();
      }
    }
    return {a,b,t,history,error:''};
  }
  const bridgePass=(q,b,r)=>b.length===q.len&&!r.error&&r.a===q.target[0]&&r.b===q.target[1];
  function bridgePlan(q,b=[]){
    if(b.length===q.len)return bridgePass(q,b,bridgeRun(q,b))?b:null;
    for(const j of seq(q.items.length))if(!b.includes(j)){
      const result=bridgePlan(q,[...b,j]);if(result)return result;
    }
    return null;
  }
  const tileName=x=>x==='grab'?'取宝':x==='power'?'充能':typeof x==='number'?(x>0?'↓ ':'↑ ')+Math.abs(x):x;
  add(5,'bridge',{
    name:'拼好潜艇',brief:'拼积木，补全代码',skills:['安排取宝动作','满足动作前提','借临时变量交换','循环内语句顺序','递推保存旧状态'],
    make(c){
      const {d,n,int}=c;
      let q={d,a:d<2?0:int(1,4),b:d<2?0:int(5,8),loops:2+n%2,deep:2+n+(c.extra?int(0,2):0)};
      let order,extras;
      if(d<2){
        order=[q.deep,'grab',-q.deep];
        extras=[1-q.deep,q.deep+1];
        if(!d&&n===1){order=[1,q.deep-1,'grab',-q.deep];extras=[-1,q.deep+1]}
        if(!d&&n===2){order=[q.deep,'grab',-1,1-q.deep];extras=[1,q.deep+1]}
        if(!d&&n===3){q.a=1;order=[q.deep-1,'grab',-q.deep];extras=[q.deep,-1]}
        if(d===1){
          order.unshift('power');
          if(n>=2){
            q.a=n-1;
            order.unshift(-q.a);
            extras=[q.deep+1];
          }
        }
      }else if(d===2){
        order=n%2?['t=b;','b=a;','a=t;']:['t=a;','a=b;','b=t;'];
        extras=n%2?['a=b;','t=a;']:['b=a;','t=b;'];
      }else if(d===3){
        order=[['a+=b;','++b;'],['++a;','b+=a;'],['b+=a;','++a;'],['++b;','a+=b;']][n];
        extras=['++a;','++b;','a+=b;','b+=a;'].filter(v=>!order.includes(v));
      }else{
        order=n%2?['t=a+b;','b=a;','a=t;']:['t=a+b;','a=b;','b=t;'];
        extras=n%2?['a=b;','b=t;']:['b=a;','a=t;'];
      }
      q.len=order.length;
      q.items=c.mix(order.concat(extras));
      const target=bridgeRun(q,order.map(x=>q.items.indexOf(x)));q.target=[target.a,target.b];
      return {...q,start:[],test:'下水',goal:d<2?'取到宝物后回到水面':d===2?'交换 a 和 b 的数值':`拼出 a=${target.a} b=${target.b}`,
        tip:'点下方块填空，点已填的块退回',
        hint:['先看当前深度，计算离宝箱还差几米，再取宝上浮','回到水面充能再下潜，取完宝物才能返航','先把一个旧值存进 t，再覆盖它原来的位置','每一轮里，前一句的结果会立刻影响后一句','先把两数之和存入 t，接着移动旧数，最后取出和'][d],
        idea:['有先后关系的动作必须按顺序执行','执行一条指令前，要确认它的前提已经满足','变量一旦被覆盖，就需要从备份里找回旧值','同样两句代码，交换位置可能让每一轮的结果都不同','递推要用上一步的值，临时变量能保护中间结果'][d]};
    },
    html(q,b){
      const path=b.path||b,run=bridgeRun(q,path),v=b.frame||run;
      const complete=path.length===q.len;
      const labelText=q.d<2?'深度 '+v.a+' · 宝物 '+v.b:`a=${v.a} b=${v.b} t=${v.t}`;
      const header=line(sub,chip(esc(run.error&&!b.frame?'顺序待修':labelText),run.error&&!b.frame?'zl-red':''),chip(q.d<2?'宝箱 '+q.deep+'米':'目标 '+q.target.join(' · '),'zl-gold'));
      const slots=list(seq(q.len),i=>i<path.length?keyBtn('u'+i,esc(tileName(q.items[path[i]])),true,'zl-slot'):`<b class="zl-missing">${i+1}</b>`);
      const text=q.d<2?
        `<div class="zl-track"><i style="left:${clamp(v.a/q.deep,0,1)*100}%">${sub}</i><b>水面</b><b>宝箱</b></div>`:
        `<code class="zl-format">int a=${q.a},b=${q.b},t=0;${q.d>=3?'<br>for(int i=0;i&lt;'+q.loops+';++i){…}':''}</code>`;
      return view('bridge',header+text+`<div class="zl-slots">${slots}</div>`+
        rectGrid(q.items.length===4?2:3,list(q.items,(o,i)=>keyBtn('t'+i,esc(tileName(o)),false,'zl-tile',
          complete||path.includes(i)?'disabled':'')),'zl-toolbox'));
    },
    move(q,b,k){
      const j=+k.slice(1);
      if(/^u\d$/.test(k)&&j<b.length)return b.slice(0,j);
      if(!/^t\d$/.test(k)||j>=q.items.length||b.includes(j)||b.length>=q.len)return null;
      b.push(j);return b;
    },
    solve:q=>bridgePlan(q).map(j=>'t'+j),
    frames(q,b){return bridgeRun(q,b).history.map(frame=>({path:b,frame}))},
    judge(q,b){
      const r=bridgeRun(q,b),ok=bridgePass(q,b,r);
      return {ok,msg:ok?'顺序正确，任务完成！':b.length<q.len?'把所有空位填满再试':r.error||(q.d<2?'还要拿到宝物并回到水面':`得到了 ${r.a} 和 ${r.b}，换个顺序试试`)};
    }
  });

  // Each bottle can be filled or drained independently. The reference trace
  // is built alongside each displayed instruction for the submit animation.
  function traceProgram(c){
    const {d,n,int}=c;
    let x=int(1,5),y=int(1,5);
    if(d===4){x=int(1,3);y=int(1,3)}
    const history=[[x,y]],program=[],parts=[];
    const record=()=>history.push([x,y]);
    if(d===0){
      const a=int(1,3),b=int(1,3);
      parts.push('蓝 +'+a,'红 +'+b);x+=a;record();y+=b;record();
      if(n>=2){parts.push(n===2?'蓝 −1':'红 −1');if(n===2)x--;else y--;record()}
    }else if(d===1){
      const fromX=n%2===0;
      const a=int(1,Math.min(fromX?x:y,3));
      parts.push(fromX?'蓝 → 红 '+a:'红 → 蓝 '+a);
      x+=fromX?-a:a;y+=fromX?a:-a;record();
      if(n>=2){parts.push(fromX?'红 → 蓝 1':'蓝 → 红 1');x+=fromX?1:-1;y+=fromX?-1:1;record()}
    }else if(d===2){
      if(n===0){program.push('x=y;','++y;');x=y;record();y++;record()}
      if(n===1){program.push('y=x;','x=y+2;');y=x;record();x=y+2;record()}
      if(n===2){program.push('x=y+1;','y=x+1;');x=y+1;record();y=x+1;record()}
      if(n===3){program.push('y=x+2;','x=y-1;');y=x+2;record();x=y-1;record()}
    }else if(d===3){
      const div=n%2?3:2;
      if(n<2){program.push('x+=y;',`y=x%${div};`,`x/=${div};`);x+=y;record();y=x%div;record();x=Math.floor(x/div);record()}
      else{program.push(`x%=${div};`,'y+=x;','x=y/2;');x%=div;record();y+=x;record();x=Math.floor(y/2);record()}
    }else{
      const count=n+2,test=n%2?'x<y':'i%2==0';
      program.push('for(int i=0;',` i<${count}; ++i){`,` if(${test})`,'   ++x;',' else ++y;','}');
      for(let i=0;i<count;i++){
        if(n%2?x<y:i%2===0)x++;else y++;
        record();
      }
    }
    return {history,parts,program};
  }
  add(5,'trace',{
    name:'双瓶实验室',brief:'跟踪两瓶的变化',skills:['跟踪两个计数器','转移与总量守恒','区分赋值和交换','整数除法和取余','循环中的状态更新'],
    make(c){
      let a;
      for(let t=0;t<50;t++){
        a=traceProgram(c);
        if(!equal(a.history[0],a.history[a.history.length-1])&&a.history.every(row=>Math.max(...row)<=8))break;
      }
      if(equal(a.history[0],a.history[a.history.length-1])){
        // A one-unit transfer followed by its inverse would be a no-op.
        a.parts.pop();a.history.pop();
      }
      return {...a,start:a.history[0].slice(),target:a.history[a.history.length-1],goal:'调出程序结束时的水量',tip:'按两瓶的加减键调到最后的刻度',test:'核对',
        hint:['先算蓝瓶，再算红瓶，分开记录','一瓶少几格，另一瓶就多几格，总量不变','等号是把右边的数写进左边，右边不会被清空','整数除法只留商，百分号运算只留余数','每轮只执行一个分支，下一轮接着新水量算'][c.d],
        idea:['两个变量可以各自保存一个不断变化的数','在两个容器之间转移水量时，总量不变','赋值是复制当前数值，之后两个变量仍可独立改变','非负整数除法的商和余数可以还原出原数','循环中的判断会用到上一轮已经更新过的变量'][c.d]};
    },
    html(q,b){
      const a=b.a||b;
      return view('trace',flex(line(chip('蓝 x='+q.start[0]),chip('红 y='+q.start[1]))+(q.d<=1?blocks(q.parts):pre(q.program,b.row??-1)),
        `<div class="zl-flasks">${list(a,(v,i)=>`<div class="zl-flask"><span>${keyBtn(i+'+', '+',false,'zl-adjust',`aria-label="${i?'红':'蓝'}瓶加水" ${v>=8?'disabled':''}`)}</span><div class="zl-liquid"><i style="height:${v*12.5}%"></i><b>${i?'y':'x'}=${v}</b></div><span>${keyBtn(i+'-', '−',false,'zl-adjust',`aria-label="${i?'红':'蓝'}瓶减水" ${!v?'disabled':''}`)}</span></div>`)}</div>`));
    },
    move(q,b,k){
      if(!/^[01][+-]$/.test(k))return null;
      const j=+k[0],v=b[j]+(k[1]==='+'?1:-1);if(v<0||v>8)return null;
      b[j]=v;return b;
    },
    solve:q=>q.target.flatMap((v,i)=>Array(Math.abs(v-q.start[i])).fill(i+(v>q.start[i]?'+':'-'))),
    frames:q=>q.history.map((a,i)=>({a,row:q.d===4?-1:i-1})),
    judge(q,b){
      const ok=equal(q.target,b);
      return {ok,msg:ok?'水量吻合，实验成功！':b[0]!==q.target[0]?'再跟一下蓝瓶 x 的变化':'再跟一下红瓶 y 的变化'};
    }
  });

  add(5,'recur',{
    name:'深潜回声',brief:'下潜再带回答案',skills:['后进先出的返回顺序','递归出口与逐层返回','递归累加或连乘','参数缩小与回溯','双分支递推复用'],
    make(c){
      const {d,n,int}=c;
      const depth=3+n%2,base=int(1,3),step=int(1,3);
      let target=[],code=[],parts=[],rows=[];
      if(!d){
        parts=c.mix(seq(6)).slice(0,depth);
        target=parts.slice().reverse();rows=target.map((_,i)=>'回升 '+(i+1));
      }else if(d===1){
        parts=['海底 '+base,'每升一层 +'+step];
        target=seq(depth+1).map(i=>base+i*step);rows=target.map((_,i)=>i===0?'海底':'上升 '+i);
      }else if(d===2){
        const mul=n>=2;
        code=['int f(int n){',' if(n==0)',`  return ${base};`,' return n'+(mul?'*':'+'),'  f(n-1);','}'];
        let x=base;for(let i=0;i<=depth;i++){if(i)x=mul?i*x:i+x;target.push(x);rows.push('f('+i+')')}
      }else if(d===3){
        const odd=n%2,start=n<2?int(4,7):int(8,15);
        let chain=[];
        for(let j=start;j>0;j=Math.floor(j/2))chain.unshift(j);
        code=['int f(int n){',' if(n==0)','  return 0;',' return '+(odd?'n%2+':'1+'),'  f(n/2);','}'];
        let x=0;for(const i of [0,...chain]){x+=i===0?0:odd?i%2:1;target.push(x);rows.push('f('+i+')')}
      }else{
        const a=int(1,3),b=int(2,5),len=n%2+3,k=n>=2?2:1;
        code=['int f(int n){',` if(!n)return ${a};`,` if(n==1)`,`  return ${b};`,' return f(n-1)',k===2?'   +2*f(n-2);':'   +f(n-2);','}'];
        let x=a,y=b;
        for(let i=2;i<len+2;i++){const v=k*x+y;target.push(v);rows.push('f('+i+')');x=y;y=v}
      }
      const options=d===0?seq(6):[...new Set(target)];
      while(options.length<6){
        let v=int(0,Math.max(6,...target)+2);
        while(options.includes(v))v++;
        options.push(v);
      }
      return {parts,code,target,rows,options:c.mix(options),start:[],test:'回港',
        goal:d===0?'倒着带回潜水宝石':'补齐每层的返回值',
        tip:d===0?'从左到右下潜，点下方宝石倒序返航':'从最上一空开始点数，同一个数可再用',
        hint:['最后遇到的宝石离你最近，返航时最先碰到','先在海底找到第一份数，再把它一层层传上来','先找 f(0)，再用它算 f(1)，一直传到最后','n/2 只保留整数商，沿着它先找到递归出口',n>=2?'前一项加上前两项中较早那项的两倍':'先看 f(0) 和 f(1)，每个新值取前两项的和'][d],
        idea:['一层层进入，再从最深的一层先返回，这就是栈的顺序','递归需要一个不用继续调用就能回答的出口','递归把大问题交给小一号的问题，再用结果完成计算','每次把参数减半，很大的数也只需要少数几层','重复出现的子问题可以只算一次，存好结果反复使用'][d]};
    },
    html(q,b){
      const tile=v=>q.d?v:gem(v);
      const left=q.d>=2?pre(q.code):q.d?blocks(q.parts):`<div class="zl-dive">${list(q.parts,(v,i)=>`<span>${i?' › ':''}${gem(v)}</span>`)}</div>`;
      return view('recur',flex(left,`<div class="zl-stack">${list(q.rows,(r,j)=>`<div class="${j===b.length?'zl-next':''}"><span>${r}</span><b>${j<b.length?tile(b[j]):'?'}</b></div>`)}</div>`)+
        `<div class="zl-take">${list(q.options,(v,i)=>keyBtn(i,tile(v),false,'zl-pick',`aria-label="选项${i+1}" ${b.length===q.rows.length?'disabled':''}`))}</div>`);
    },
    move(q,b,k){
      if(!/^[0-5]$/.test(k)||b.length>=q.target.length)return null;
      b.push(q.options[+k]);return b;
    },
    solve:q=>q.target.map(v=>String(q.options.indexOf(v))),frames:replay,
    judge(q,b){
      const j=b.findIndex((v,i)=>v!==q.target[i]),ok=j===-1&&b.length===q.target.length;
      return {ok,msg:ok?'一层层返回成功！':j===-1?'把剩下的空位也填满吧':q.rows[j]+' 这里不对，看看前一层'};
    }
  });
})();

