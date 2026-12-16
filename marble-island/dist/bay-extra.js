// Five original piers use Bay's seeded four-stop deck and compact numeric boards.
(() => {
  'use strict';
  const {handlers,ok,fail,keyButton,signature,frac}=Bay;
  const seq=n=>Array.from({length:n},(_,i)=>i);
  const join=(a,fn)=>a.map(fn).join('');
  const mod=(x,n)=>((x%n)+n)%n;
  const valid=(a,length,fn)=>Array.isArray(a)&&a.length===length&&a.every((v,i)=>Number.isInteger(v)&&fn(v,i));
  const replace=(b,i,v)=>b.map((old,j)=>i===j?v:old);
  const svg=(w,h,html)=>`<svg viewBox="0 0 ${w} ${h}" aria-hidden="true">${html}</svg>`;
  const ring=(x,y,r,fill,stroke='none',width=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
  const line=(x,y,u,v,color,width,other='')=>`<path d="M${x} ${y}L${u} ${v}" stroke="${color}" stroke-width="${width}" stroke-linecap="round" ${other}/>`;
  const label=(x,y,str,size,fill='#104c64')=>`<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-size="${size}" font-weight="900" fill="${fill}">${str}</text>`;
  const board=(name,content)=>`<div class="mx-canvas"><div class="mx-play mx-${name}">${content}</div></div>`;
  const control=(id,html,aria,cls='',disabled=false,attr='')=>keyButton('extra',id,html,
    `class="mx-btn ${cls}" aria-label="${aria}"${disabled?' disabled':''} ${attr}`);
  const task=(id,prompt,hint,confirm,caption,data)=>{
    // A changed starting hand, fish drawing or answer order alone isn't a new goal.
    const simple=['hour','minute','coin','change','bundle','bill','price','saving','discount'].includes(id);
    const key=simple?signature(id,prompt,caption):signature(id,JSON.stringify(data));
    return {...data,key,prompt,hint,confirm,caption};
  };
  const note=text=>`<div class="mx-note">${text}</div>`;
  const pair=(a,b)=>`<div class="mx-pair"><span>${a}</span><strong>${b}</strong></div>`;
  const pad=n=>String(n).padStart(2,'0');
  const stamp=v=>pad(Math.floor(v/60))+':'+pad(v%60);
  function dial(minutes){
    const XY=(angle,r)=>[100+r*Math.sin(angle*Math.PI/180),100-r*Math.cos(angle*Math.PI/180)];
    const ticks=join(seq(60),i=>line(...XY(i*6,i%5===0?80:84),...XY(i*6,87),i%5===0?'#0c7386':'#739c9f',i%5===0?3:1));
    const numbers=join(seq(12),i=>label(...XY(i*30,68),i||12,15));
    const hour=minutes/2,minute=minutes*6;
    return svg(200,200,
      ring(100,100,98,'#ad6125')+ring(100,98,95,'#ffd277','#fff3b8',3)+ring(100,98,89,'#fffbed','#be8633',2)+
      ticks+numbers+ring(100,100,49,'#e5f5ee')+
      line(...XY(hour,-8),...XY(hour,42),'#095973',8)+
      line(...XY(minute,-12),...XY(minute,60),'#e35f2f',4.5)+
      ring(100,100,7,'#f0b746','#834d1d',2)+ring(98,98,2.3,'#fffceb'));
  }
  function timeMove(q,b,k){
    const x=q.actions.find(a=>a.key===k);
    if(x)return [mod(b[0]+x.delta,q.cycle)];
    if(/^dial\d+$/.test(k)){
      const v=+k.slice(4);
      return v<q.cycle&&v%q.quantum===0?[v]:null;
    }
    return null;
  }
  handlers.clock={
    make(id,g,d,r){
      const cycle=id==='daytime'||id==='convert'?1440:720;
      const quantum=id==='hour'?60:id==='minute'&&g===1?30:g<=2?(d===0?15:5):g===3&&d===0?5:1;
      let source=r.int(0,cycle/quantum-1)*quantum;
      const period=quantum===60?60*r.int(1,11):r.int(1,Math.max(1,Math.floor((g<=2?55:g<=4?140:225)/quantum)))*quantum;
      let answer=mod(source+period,cycle),prompt='',info='',hint='';
      const show=t=>cycle===720&&t<60?stamp(t+720):stamp(t);
      if(id==='hour'){
        answer=r.int(0,11)*60;
        if(answer===source)source=mod(source+180,cycle);
        prompt='拨到 '+(answer/60||12)+' 点整';
        info='蓝短针指小时';hint='整点时，橙色长针指向 12。';
      }else if(id==='minute'){
        if(g===1){answer=r.int(0,11)*60+30;source=mod(answer-30,cycle)}
        prompt='拨到 '+show(answer);
        info='橙长针指分钟';hint='长针走一小格是 1 分，走一大格是 5 分。';
      }else if(id==='span'){
        info='出发 '+show(source);prompt=period+' 分后几点？';hint='每满 60 分，就往前拨 1 小时。';
      }else if(id==='reverse'){
        info='到港 '+show(source);prompt='提前 '+period+' 分出发';
        answer=mod(source-period,cycle);hint='从到港时间往回拨，不够减时借 1 小时。';
      }else if(id==='convert'){
        source=0;answer=r.int(1,g<=4?3:7)*60+r.int(1,59);
        prompt='把 '+answer+' 分换成时和分';info='时长 · 时 : 分';hint='每组 60 分换成 1 小时，剩下的是分钟。';
      }else{
        const noon=r.int(0,1),before=r.int(6,g>=5?90:48),after=r.int(5,g>=5?115:55);
        source=(noon?720:1440)-before;answer=mod(source+before+after,1440);
        info='出发 '+stamp(source);prompt=(before+after)+' 分后是几点？';hint='24 小时制，23:59 的下一分钟是 00:00。';
      }
      const jumps=quantum>=60?[60]:quantum>=5?[60,quantum]:[60,10,1];
      const actions=jumps.flatMap(n=>[-1,1].map(sign=>({key:(sign>0?'p':'m')+n,delta:sign*n,label:(sign>0?'＋':'−')+(n===60?'1时':n+'分')})));
      return task(id,prompt,hint,'校时',info,{source,answer,cycle,quantum,actions});
    },
    initial:q=>[q.source],solution:q=>[q.answer],
    valid:(q,b)=>valid(b,1,v=>v>=0&&v<q.cycle&&v%q.quantum===0),
    move:timeMove,
    point(q,b,x,y){
      const angle=mod(Math.atan2(x,-y)/(Math.PI*2),1);
      if(x*x+y*y<.008)return b;
      const hour=q.quantum===60||x*x+y*y<.085;
      const step=hour?60:q.quantum,cycle=hour?720:60;
      const v=Math.round(angle*cycle/step)*step;
      const prior=hour?Math.floor((b[0]%720)/60)*60:b[0]%60;
      const delta=mod(v-prior+cycle/2,cycle)-cycle/2;
      return [mod(b[0]+delta,q.cycle)];
    },
    judge(q,b){
      if(q.answer===b[0]){
        const end=q.cycle===720&&b[0]<60?b[0]+720:b[0];
        return ok(q.id==='convert'?q.answer+' 分就是 '+Math.floor(end/60)+' 时 '+end%60+' 分。':'指针对齐，时间是 '+stamp(end)+'。');
      }
      if(q.answer%60!==b[0]%60)return fail('unit','再看看长针，绕一圈是 60 分。');
      return fail('direction',q.id==='reverse'?'出发时间要从到港时间往回算。':'分钟对了，再调一调小时。');
    },
    render(q,b,done){
      const t=b[0],display=q.cycle===720&&t<60?t+720:t;
      return board('clock',`<div class="mx-time">
        <div class="mx-face" ${done?'':'data-mx-clock'}>${dial(t)}</div>
        <div class="mx-watch"><span>${q.caption}</span><strong>${stamp(display)}</strong>
          <div>${q.id==='convert'?'1 时 = 60 分':q.cycle===1440?'24 小时制':'12 小时制'}</div>
        </div>
      </div><div class="mx-timekeys">${join(q.actions,a=>control(a.key,a.label,a.label,'',done))}</div>`+
        note(done?'校时完成':q.quantum===60?'拖动短针或点按钮校时':'内圈拨小时，外圈拨分钟'));
    }
  };


  // Keep every price in jiao. No binary floating-point is used for equality.
  const amount=v=>Math.floor(v/10)+(v%10?'.'+v%10:'')+' 元';
  const tender=v=>v<10?v+'角':v/10+'元';
  const denominations=[[10,20,50,100],[1,5,10,50],[10,50,100,200],[1,5,10,100],[5,10,50,100]];
  function wallet(q,b){return b.reduce((sum,v,i)=>sum+v*q.coins[i],0)}
  function changeFor(q){
    let left=q.total;
    const b=q.coins.map(()=>0);
    for(let i=3;i>=0;i--){b[i]=Math.floor(left/q.coins[i]);left-=b[i]*q.coins[i]}
    return b;
  }
  handlers.shop={
    make(id,g,d,r){
      let total=0,goods=r.int(0,2),price=0,count=0,extra=0,deal=0;
      let prompt='',caption='',hint='';
      const small=g<=2;
      const unit=small?10:g===3?5:1;
      const randomMoney=max=>unit*r.int(2,Math.floor(10*max/unit));
      if(id==='coin'){
        total=10*r.int(2,g===1?(d===0?10:20):40);
        prompt='凑出 '+amount(total);caption='按标价付款';hint='先选大面额，再用小面额补足。';
      }else if(id==='change'){
        price=(small?(g===1?10:20):r.pick([20,50,100]))*10;
        total=unit*r.int(1,price/unit-1);
        caption='收到 '+amount(price)+'，售价 '+amount(price-total);prompt='给顾客找零钱';
        hint='收到的钱减去售价，就是要退给顾客的钱。';
      }else if(id==='bundle'){
        price=10*r.int(2,g===2?5:9);count=r.int(2,g===2&&d===0?5:9);
        total=count*price;prompt='买 '+count+' 件，付多少钱？';caption='每件 '+amount(price);
        hint='把单价乘以件数，算出总价。';
      }else if(id==='bill'){
        price=randomMoney(g===2?12:g===3?25:45);
        extra=randomMoney(g===2?12:g===3?25:45);
        total=price+extra;prompt='两件一起买，付多少钱？';caption=amount(price)+' ＋ '+amount(extra);goods=3;
        hint=g===2?'把两件的价格加起来。':'先把角加在一起，10 角正好是 1 元。';
      }else if(id==='price'){
        price=randomMoney(g<=3?9:g===4?15:32);count=r.int(2,g===3?6:9);
        total=price;prompt='只付一件的钱';caption=count+' 件共 '+amount(price*count);
        hint='总价除以相同的件数，就得到单价。';
      }else if(id==='saving'){
        price=r.pick([20,30,40,50,60])*10;
        extra=r.pick([2,3,5,8])*10;
        deal=price+unit*r.int(-35,100);
        total=deal-(deal>=price?extra:0);
        prompt='满 '+price/10+' 元减 '+extra/10+' 元';caption='标价 '+amount(deal)+' · 限减一次';
        hint='先比较标价与门槛，刚好满额也可以减。';
      }else{
        price=10*r.int(12,95);deal=r.pick([5,6,7,8,9]);
        total=price/10*deal;prompt='打 '+deal+' 折，付多少钱？';caption='原价 '+amount(price);
        hint=deal+' 折就是按原价的 '+deal+'0% 付款。';
      }
      const coins=denominations[total%10===0?(total<=200?0:2):total%5===0?4:total<400?1:3];
      return task(id,prompt,hint,id==='change'?'交零钱':'结账',caption,{coins,total,goods,price,count,extra,deal});
    },
    initial:()=>[0,0,0,0],solution:changeFor,
    valid:(q,b)=>valid(b,4,v=>v>=0&&v<=12),
    move(q,b,k){
      if(k==='clear')return [0,0,0,0];
      if(!/^[mp][0-3]$/.test(k))return null;
      const i=+k[1],n=b[i]+(k[0]==='p'?1:-1);
      return n<0||n>12?null:replace(b,i,n);
    },
    judge(q,b){
      const v=wallet(q,b);
      if(!v)return fail('unset','点钱币放入托盘，点减号可以取回。');
      if(v===q.total)return ok(q.id==='change'?'找回 '+amount(v)+'，钱数正好！':'总共付 '+amount(v)+'，正好！');
      if(q.id==='price'&&v===q.price*q.count)return fail('unit','这是全部商品的总价，只要付一件。');
      if(q.id==='saving'&&v===q.deal)return fail('relation','标价已满额，记得减一次。');
      if(q.id==='discount'&&v===q.price-q.total)return fail('calc','这是省下的钱，要付的是打折后的价格。');
      return fail(v>q.total?'high':'low',v>q.total?'放多了，取回几枚再试。':'还差一点，换个面额再试。');
    },
    render(q,b,done){
      const goods=q.goods===3?Bay.fishArt.slice(0,2):[Bay.fishArt[q.goods]];
      const ticket=`<div class="mx-ticket"><div>${join(goods,g=>Bay.img(g))}</div><strong>${q.caption}</strong></div>`;
      const tray=`<div class="mx-tray">${pair('托盘',amount(wallet(q,b)))}${control('clear','清空','清空托盘','mx-clear',done)}</div>`;
      const shelf=join(q.coins,(v,i)=>`<div class="mx-item">
        ${control('p'+i,'<b>'+tender(v)+'</b>','增加 '+tender(v),'mx-coin',done||b[i]>=12)}
        <div>${control('m'+i,'−','取回 '+tender(v),'mx-less',done||!b[i])}<strong>×${b[i]}</strong></div>
      </div>`);
      return board('shop',ticket+tray+'<div class="mx-shelf">'+shelf+'</div>'+note(done?'付款完成':'点钱币放入托盘，点减号取回'));
    }
  };


  // Expressions are built from integer tiles. A candidate is checked by its value.
  const ops=['＋','−','×','÷'];
  const apply=(a,op,b)=>op===0?a+b:op===1?a-b:op===2?a*b:b&&a%b===0?a/b:NaN;
  const normal=(a,x,b,y,c)=>x<2&&y>=2?apply(a,x,apply(b,y,c)):apply(apply(a,x,b),y,c);
  const fraction=(a,b)=>`<span class="mx-frac"><span>${a}</span><span>${b}</span></span>`;
  const bare=n=>n===-1?'？':String(n);
  const arithmetic=(q,b)=>{
    const {a,c,e}=q;
    switch(q.id){
      case 'bond':return b[0]+b[1];
      case 'factor':return b[0]*b[1];
      case 'sign':return b.length===1?apply(a,b[0],c):normal(a,b[0],c,b[1],e);
      case 'precedence':return normal(a,b[0],c,b[1],e);
      case 'group':return b[1]===0?apply(apply(a,b[0],c),2,e):apply(a,b[0],apply(c,2,e));
      default:return NaN;
    }
  };
  const tileRange=(numbers,r,max)=>{
    const pool=new Set(numbers);
    for(let i=0;i<40&&pool.size<5;i++)pool.add(r.int(1,Math.max(5,max)));
    for(let i=1;pool.size<5;i++)pool.add(i);
    return r.shuffle([...pool]);
  };
  const divisor=(x,y)=>y?divisor(y,x%y):x;
  handlers.craft={
    make(id,g,d,r){
      let a=0,c=0,e=0,target=0,answer=[],options=[],prompt='',hint='';
      const cap=g===1?(d===0?10:d===1?20:50):g===2?30:68;
      if(id==='bond'){
        target=r.int(4,cap);
        a=r.int(1,target-1);answer=[a,target-a];
        options=tileRange(answer,r,target);
        prompt='找两个数，和是 '+target;hint='选一个数，再用目标减它，看看还差多少。';
      }else if(id==='factor'){
        const hi=g<=2?8:g===3?10:15;
        a=r.int(2,hi);c=r.int(2,hi);
        target=a*c;answer=[a,c];options=tileRange(answer,r,hi+2);
        prompt='让两个因数相乘得 '+target;hint='用目标除以一张数字牌，试着找出另一张。';
      }else if(id==='sign'){
        a=r.int(3,Math.max(5,Math.floor(cap*.55)));
        c=r.int(1,Math.max(2,Math.min(a-1,Math.floor(cap*.25))));
        const op=r.int(0,1);
        answer=[op];options=[0,1];target=apply(a,op,c);
        if(g>=2||d===2){
          e=r.int(1,g<=2?5:11);const next=target>=e?r.int(0,1):0;
          answer.push(next);target=apply(target,next,e);
        }
        prompt='补符号，让等式成立';hint='先看最后的得数比开头大还是小。';
      }else if(id==='precedence'){
        const high=g<=3?8:g<=4?12:16;
        const x=r.int(2,high),y=r.int(2,high),z=r.int(2,high);
        const deep=r.pick([2,3]),first=r.int(0,1);
        if(first){
          a=deep===3?x*y:x;c=y;e=z;
          answer=[deep,apply(a,deep,c)>=e?r.int(0,1):0];
        }else{
          a=x;c=deep===3?y*z:y;e=z;
          answer=[a>=apply(c,deep,e)?r.int(0,1):0,deep];
        }
        options=[0,1,2,3];target=normal(a,answer[0],c,answer[1],e);
        prompt='拼出正确的混合算式';hint='先算乘除。除法要整除，减法不能出现负数。';
      }else if(id==='group'){
        c=r.int(2,g===4?6:10);e=r.int(2,g<=4?4:7);
        answer=[r.int(0,1),r.int(0,1)];
        a=answer[0]===1&&answer[1]===1?c*e+r.int(1,16):c+r.int(1,18);
        options=[0,1];target=arithmetic({a,c,e,id},answer);
        prompt='选对符号和括号位置';hint='括号内先算。注意最后一个乘数要乘哪部分。';
      }else{
        c=r.int(2,g<=5?9:12);a=r.int(1,c-1);
        while(divisor(a,c)>1)a--;
        e=r.int(2,g<=5?5:8);
        answer=id==='reduce'?[a,c]:[a*e,c*e];
        if(id==='reduce'){a*=e;c*=e}
        options=tileRange(answer,r,Math.max(...answer)+5);
        prompt=id==='reduce'?'把分数约到最简':'分子分母同时扩大 '+e+' 倍';
        hint=id==='reduce'?'分子分母要同除一个数，直到公因数只剩 1。':'分子和分母都乘同一个数，分数的值保持不变。';
      }
      return task(id,prompt,hint,'启航','点牌填空，点已填的格子可取出',{a,c,e,target,answer,options});
    },
    initial:q=>q.answer.map(()=>-1),solution:q=>q.answer.slice(),
    valid:(q,b)=>valid(b,q.answer.length,v=>v===-1||q.options.includes(v)),
    move(q,b,k){
      if(q.id==='group'&&/^group[01]$/.test(k))return replace(b,1,+k.slice(5));
      if(k==='clear')return q.answer.map(()=>-1);
      if(/^remove[01]$/.test(k)&&+k.at(-1)<b.length)return replace(b,+k.at(-1),-1);
      if(!/^set\d+$/.test(k))return null;
      const v=+k.slice(3);
      if(!q.options.includes(v))return null;
      return replace(b,q.id==='group'?0:b.includes(-1)?b.indexOf(-1):b.length-1,v);
    },
    judge(q,b){
      if(b.includes(-1))return fail('unset','把问号都填好，再启航。');
      if(q.id==='equiv'||q.id==='reduce'){
        if(q.a*b[1]!==q.c*b[0])return fail('relation','两个分数还不相等，看看分母是怎样变的。');
        if(q.id==='reduce'&&divisor(...b)!==1)return fail('ratio','两个数还能一起约小。');
        if(q.id==='equiv'&&b[1]!==q.c*q.e)return fail('ratio','值相等了，还要按指定倍数扩大。');
        return ok('分数的写法变了，大小没有变。');
      }
      if(q.id==='precedence'){
        if(!b.some(v=>v>=2)||!b.some(v=>v<2))return fail('relation','要有一次乘除和一次加减。');
        if(b[0]===1&&q.a<q.c&&b[1]<2)return fail('calc','中间不能减成负数。');
      }
      if(q.id==='sign'&&apply(q.a,b[0],q.c)<0)return fail('calc','第一步不能减成负数。');
      const value=arithmetic(q,b);
      if(!Number.isInteger(value))return fail('calc','这一步不能整除，试试换个符号。');
      if(value<0)return fail('calc','这组数会减成负数，换个符号吧。');
      if(value!==q.target)return fail('equation','左边算出 '+value+'，右边是 '+q.target+'。');
      return ok(q.id==='group'?'括号里先算，两边相等！':'两边都是 '+value+'，配好啦！');
    },
    render(q,b,done){
      const signs=['sign','precedence','group'].includes(q.id);
      const slot=i=>control('remove'+i,b[i]===-1?'？':signs?ops[b[i]]:bare(b[i]),'第 '+(i+1)+' 格，点按取出','mx-hole'+(b[i]===-1?' mx-free':''),done);
      let expr='',tools='';
      if(q.id==='bond'||q.id==='factor')expr=slot(0)+(q.id==='bond'?'＋':'×')+slot(1);
      else if(q.id==='group'){
        expr=b[1]===0?'('+q.a+slot(0)+q.c+')×'+q.e:q.a+slot(0)+(b[1]===1?'('+q.c+'×'+q.e+')':q.c+'×'+q.e);
        tools='<div class="mx-rack">'+[0,1].map(i=>control('group'+i,i?'右边先算':'左边先算',i?'括号放右边':'括号放左边',b[1]===i?'mx-chosen':'',done)).join('')+'</div>';
      }else if(signs)expr=q.a+slot(0)+q.c+(b.length===2?slot(1)+q.e:'');
      else expr=fraction(q.a,q.c)+'＝'+fraction(slot(0),slot(1));
      const tiles='<div class="mx-rack">'+join(q.options,v=>control('set'+v,signs?ops[v]:bare(v),'填入 '+(signs?ops[v]:v),'',done))+'</div>';
      const message=q.id==='precedence'?'各选一次加减、乘除，点已填处取回':q.id==='group'?'选加减号，再选左边或右边先算':q.caption;
      return board('craft','<div class="mx-expr">'+expr+(['equiv','reduce'].includes(q.id)?'':'＝'+q.target)+'</div>'+tools+tiles+note(done?'等式成立':message));
    }
  };


  // Cartesian coordinates: index zero is at the lower left of the chart.
  const xy=(p,n)=>[p%n,Math.floor(p/n)];
  const heading=(dx,dy)=>[dx?(dx>0?'→':'←')+Math.abs(dx):'',dy?(dy>0?'↑':'↓')+Math.abs(dy):''].filter(Boolean).join(' ');
  function sailor(x,y){
    return '<g transform="translate('+x+' '+y+')">'+
      '<path d="M-14 4H14L9 12H-9Z" fill="#ff874a" stroke="#fff2bd" stroke-width="1.5"/>'+
      line(0,-14,0,5,'#ffeeb0',2)+'<path d="M-2 -13L-13 1H-2Z" fill="#fff8da"/><path d="M2 -9L12 1H2Z" fill="#ffd451"/></g>';
  }
  handlers.compass={
    make(id,g,d,r){
      const n=g<=1?4:5;
      let source=-1,answer=r.int(0,n*n-1),scale=1,zero=1,prompt='',hint='',caption='',rotation=0;
      if(id==='locate'){
        const [x,y]=xy(answer,n);prompt='第 '+(x+1)+' 列，第 '+(y+1)+' 行';caption='从左下方开始数';hint='先看下面第几列，再看左边第几行。';
      }else if(id==='vector'){
        zero=g>=6?-2:0;scale=g<=4?1:r.pick([2,3,5]);
        const [x,y]=xy(answer,n);prompt='定位 ('+(x+zero)*scale+'，'+(y+zero)*scale+')';
        caption='先横坐标，后纵坐标';hint='先沿横轴看第一个数，再按纵轴找第二个数。';
      }else if(id==='rotate'){
        const center=(n-1)/2;
        source=r.pick(seq(n*n).filter(p=>p!==(n*n-1)/2));
        rotation=r.pick([1,-1,2]);
        const [x,y]=xy(source,n),dx=x-center,dy=y-center;
        const [h,v]=rotation===1?[dy,-dx]:rotation===-1?[-dy,dx]:[-dx,-dy];
        answer=(center+v)*n+center+h;
        prompt='绕星星'+(rotation===1?'顺时针转 90°':rotation===-1?'逆时针转 90°':'旋转 180°');
        caption='船到哪里？';hint='以星星为中心，转动后到中心的距离不变。';
      }else if(id==='mapscale'){
        scale=r.pick([2,5,10,20,50]);
        const dir=r.int(0,3),steps=r.int(1,n-1);
        const dx=[steps,-steps,0,0][dir],dy=[0,0,steps,-steps][dir];
        const sx=r.int(Math.max(0,-dx),Math.min(n-1,n-1-dx)),sy=r.int(Math.max(0,-dy),Math.min(n-1,n-1-dy));
        source=sy*n+sx;answer=source+dy*n+dx;
        prompt='向'+['东','西','北','南'][dir]+'航行 '+steps*scale+' 千米';
        caption='每格 '+scale+' 千米 · 上北下南';hint='实际距离除以每格距离，得到要走的格数。';
      }else{
        const shift=id==='shift';
        const cells=seq(n*n).filter(p=>!shift||(p%n<n-1&&Math.floor(p/n)<n-1));
        source=r.pick(cells);
        const [sx,sy]=xy(source,n);
        answer=r.pick(cells.filter(p=>p!==source&&(g>1||xy(p,n)[0]===sx||xy(p,n)[1]===sy)));
        const [x,y]=xy(answer,n);
        prompt=(shift?'小岛平移 ':'从船出发 ')+heading(x-sx,y-sy);
        caption=shift?'点橙色锚点平移后的位置':'箭头旁的数表示走几格';
        hint=shift?'只要移动橙色锚点，其他部分跟着移动。':'从船所在格起步，下一格才是第 1 步。';
      }
      return task(id,prompt,hint,'定位',caption,{source,answer,n,scale,zero,rotation});
    },
    initial:()=>[-1],solution:q=>[q.answer],
    valid:(q,b)=>valid(b,1,v=>v>=-1&&v<q.n*q.n),
    move(q,b,k){
      if(!/^p\d+$/.test(k))return null;
      const p=+k.slice(1);
      if(p>=q.n*q.n||q.id==='shift'&&(p%q.n===q.n-1||Math.floor(p/q.n)===q.n-1))return null;
      return [p];
    },
    judge(q,b){
      const p=b[0];
      if(p<0)return fail('unset','点海图上的方格，确定目的地。');
      if(p===q.answer)return ok(q.id==='rotate'?'方向变了，到中心的距离没变。':q.id==='shift'?'平移后，大小和方向都没变。':'定位成功，准备靠岸！');
      const [x,y]=xy(p,q.n),[a,c]=xy(q.answer,q.n);
      if(q.id==='mapscale')return fail('unit','先看方向，再用千米数除以每格距离。');
      if(q.id==='rotate')return fail('direction','对照星星，检查转动方向和角度。');
      return fail('direction',x===a?'列找对了，再看看要在哪一行。':y===c?'行找对了，再数一数列。':'先沿横向找列，再沿纵向找行。');
    },
    render(q,b,done){
      const n=q.n,unit=43,rect=n*unit,selected=b[0],shift=q.id==='shift';
      const X=p=>unit*(p%n+.5),Y=p=>rect-unit*(Math.floor(p/n)+.5);
      const axis=i=>(i+q.zero)*(q.id==='vector'?q.scale:1);
      const grids=join(seq(n*n),i=>'<rect x="'+(X(i)-20.5)+'" y="'+(Y(i)-20.5)+'" width="41" height="41" rx="8" fill="'+(i===selected?'#ffe483':'#18829c')+'"/>');
      const island=(p,s)=>{
        const x=X(p),y=Y(p);
        return '<g opacity="'+(s ? .84 : .78)+'">'+line(x,y,x+unit,y,'#9fd674',22)+line(x,y,x,y-unit,'#9fd674',22)+
          ring(x+unit,y,13,'#52b269')+ring(x,y-unit,13,'#52b269')+ring(x,y,11,s?'#ffe074':'#ff8852','#fff2b2',3)+'</g>';
      };
      const start=q.source===-1?'':shift?island(q.source,false):sailor(X(q.source),Y(q.source));
      const mark=selected<0?'':shift?island(selected,true):ring(X(selected),Y(selected),13,'#126d8e','#fff7cc',3)+label(X(selected),Y(selected),'✓',18,'#fff');
      const star=q.id==='rotate'?label(rect/2,rect/2,'★',31,'#ffe271'):'';
      const art=svg(rect,rect,grids+star+start+mark);
      const buttons=join(seq(n*n),i=>{
        const p=(n-1-Math.floor(i/n))*n+i%n,[x,y]=xy(p,n);
        return control('p'+p,'','横向 '+axis(x)+'，纵向 '+axis(y),'mx-cell',done||shift&&(x===n-1||y===n-1),'aria-pressed="'+(selected===p)+'"');
      });
      const nums=seq(n).map(i=>axis(i)),axisText=a=>join(a,v=>'<span>'+String(v).replace('-','−')+'</span>');
      return board('compass',`<div class="mx-position" style="--mx-n:${n}">
        <div class="mx-col">${axisText(nums.slice().reverse())}</div>
        <div class="mx-sea">${art}<div class="mx-cells">${buttons}</div></div>
        <div class="mx-row">${axisText(nums)}</div>
      </div>`+note(q.caption));
    }
  };


  // Necklace cards store only hot positions, or the eight on/off beads.
  const jewel=(n,text='')=>{
    const paints=['#ff8965','#77e4ef','#ffda5d','#a7ef95'];
    const marks=['♥','◆','★','▲'];
    return svg(62,62,ring(31,33,27,'#01445a')+ring(31,30,27,paints[n],'#fff9cc',2)+
      ring(22,17,7,'#fff9')+ring(42,46,4,'#ffffff66')+label(31,33,text||marks[n],text?18:25,'#063954'));
  };
  handlers.pearl={
    make(id,g,d,r){
      let prompt='',hint='',caption='',values=[],holes=[],options=[],answer=[],a=0,c=0;
      const chain=['repeat','step','missing'].includes(id);
      if(id==='repeat'){
        const base=r.shuffle([0,1,2,3]).slice(0,g===1&&d<2?2:3);
        if(g>=2&&r.int(0,1))base.splice(1,0,base[0]);
        values=seq(8).map(i=>base[i%base.length]);
        prompt='每 '+base.length+' 颗一组，接着串';hint='从开头找一小组，看看它是怎样重复的。';
        options=[0,1,2,3];caption='点下方彩珠填空，点已填处取出';
      }else if(id==='step'){
        a=r.int(1,g===1?2:g===2?5:g<=4?12:24);
        c=r.int(1,g===1?6:g<=2?20:g<=4?69:199);
        values=seq(8).map(i=>c+i*a);
        if(d>0&&r.int(0,1))values.reverse();
        prompt='接着排，每步相差一样';hint='先找相邻两数相差多少，再看是增加还是减少。';
        caption='点数字补空，点已填处取出';
      }else if(id==='missing'){
        a=r.int(1,g<=3?4:13);c=r.int(a+1,g<=3?8:22);
        const odd=r.int(1,g<=3?12:80),even=r.int(3,g<=3?29:140);
        values=seq(8).map(i=>i%2?even+Math.floor(i/2)*c:odd+i/2*a);
        prompt='隔一颗，找各自的规律';hint='看 1、3、5、7 号，再看 2、4、6、8 号。';
        caption='两种颜色分别按固定步长增加';
      }else if(id==='multiple'){
        a=r.int(2,g<=4?8:12);
        const yes=r.shuffle(seq(12).map(i=>(i+1)*a)).slice(0,r.int(2,5));
        const other=r.shuffle(seq(12*a).map(i=>i+1).filter(n=>n%a)).slice(0,8-yes.length);
        values=r.shuffle(yes.concat(other));answer=values.map(v=>Number(v%a===0));
        prompt='选出 '+a+' 的所有倍数';hint='除以 '+a+' 能整除的数才是它的倍数。';caption='点亮所有符合的珍珠，再点可取消';
      }else if(id==='common'){
        const base=r.int(2,6);
        const [u,v]=r.pick([[2,3],[2,5],[3,4],[3,5],[4,5]]);
        a=base*u;c=base*v;
        const multiples=g>=6&&r.int(0,1);
        const step=base*u*v;
        const yes=multiples?[step,2*step,3*step]:seq(base).map(i=>i+1).filter(n=>base%n===0);
        const limit=multiples?3*step:c+4;
        const other=r.shuffle(seq(limit).map(i=>i+1).filter(n=>!yes.includes(n)&&(multiples?n%a===0||n%c===0:true)));
        values=r.shuffle(yes.concat(other.slice(0,8-yes.length)));answer=values.map(x=>Number(yes.includes(x)));
        prompt='选 '+a+' 和 '+c+' 的公'+(multiples?'倍':'因')+'数';
        hint=multiples?'每个选中的数都要能被两个数分别整除。':'选中的数要同时整除 '+a+' 和 '+c+'。';
        caption='点亮所有符合的珍珠，再点可取消';
      }else{
        c=r.pick([6,8]);a=r.int(1,c-1);
        values=seq(c).map(()=>0);answer=values.map((_,i)=>Number(i<a));
        prompt='摸到红珠的机会是 '+frac(a,c);
        caption='随机摸一颗，每颗机会相同 · 点珠换色';hint='红珠数除以全部珠子数，就是摸到红珠的机会。';
      }
      if(chain){
        holes=g===1?[r.int(4,7)]:id==='missing'?[6,7]:[r.int(id==='repeat'?4:3,5),r.int(6,7)];
        answer=holes.map(i=>values[i]);
        if(id!=='repeat'){
          const opts=new Set(answer);
          for(const i of holes)for(const k of [-1,1,-2,2])if(values[i]+k>0&&opts.size<5)opts.add(values[i]+k);
          for(let n=1;opts.size<5;n++)opts.add(n);
          options=r.shuffle([...opts]);
        }
      }
      return task(id,prompt,hint,chain?'串好啦':'收珍珠',caption,{values,holes,options,answer,a,c,chain});
    },
    initial:q=>q.answer.map(()=>q.chain?-1:0),solution:q=>q.answer.slice(),
    valid:(q,b)=>valid(b,q.answer.length,v=>q.chain?(v===-1||q.options.includes(v)):(v===0||v===1)),
    move(q,b,k){
      if(/^bead[0-7]$/.test(k)){
        const i=+k.at(-1),j=q.holes.indexOf(i);
        if(i>=q.values.length)return null;
        return q.chain?(j<0?null:replace(b,j,-1)):replace(b,i,1-b[i]);
      }
      if(!q.chain||!/^add\d+$/.test(k))return null;
      const v=+k.slice(3);
      if(!q.options.includes(v))return null;
      return replace(b,b.includes(-1)?b.indexOf(-1):b.length-1,v);
    },
    judge(q,b){
      if(q.id==='chance'){
        const red=b.reduce((n,v)=>n+v,0);
        return red===q.a?ok(red+' 颗红珠，共 '+q.c+' 颗，比例正好。'):fail('ratio','现在红珠占 '+frac(red,q.c)+'，再调一调。');
      }
      if(q.chain&&b.includes(-1))return fail('unset','点下面的珠子填好问号。');
      const i=b.findIndex((v,i)=>v!==q.answer[i]);
      if(i<0)return ok(q.chain?'规律接上了！':'每一颗都找对了！');
      return fail(q.chain?'period':'relation',q.chain?'第 '+(q.holes[i]+1)+' 颗还不合规律。':'再看看 '+q.values[i]+' 这颗珍珠。');
    },
    render(q,b,done){
      const beads=join(q.values,(v,i)=>{
        const j=q.holes.indexOf(i),val=j<0?v:b[j],marked=!q.chain&&b[i];
        const color=q.id==='repeat'?val:q.id==='chance'?(b[i]?0:1):q.id==='missing'?i%2:marked?2:1;
        const content='<span class="mx-number">'+(i+1)+'</span>'+(val===-1?'<span class="mx-missing">？</span>':jewel(color,q.id==='repeat'||q.id==='chance'?'':String(val)));
        return q.chain&&j<0?'<div>'+content+'</div>':control('bead'+i,content,'第 '+(i+1)+' 颗'+(val===-1?'待填':''),marked?'mx-picked':'',done);
      });
      const rack=q.chain?'<div class="mx-rack">'+join(q.options,v=>control('add'+v,q.id==='repeat'?jewel(v):String(v),'放入 '+(q.id==='repeat'?['红心','蓝钻','黄星','绿三角'][v]:v),'',done))+'</div>':'';
      return board('pearl','<div class="mx-necklace" style="--mx-cols:'+(q.values.length/2)+'">'+beads+'</div>'+rack+note(q.caption));
    }
  };
})();
