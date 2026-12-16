(()=>{
  'use strict';
  const {modes,button,diff,array,stamp}=Science;
  const letters='甲乙丙丁';
  // The numbers in the notebooks are simulated observations, not physical laws.
  // A statement is supported only by rows that differ in one controlled factor.
  const experiments={
    plant:{name:'嫩苗',factors:[
      ['水量','少水','多水'],['光照','背阴','向阳'],['苗数','1棵','2棵']
    ]},
    boat:{name:'帆船',factors:[
      ['风力','微风','和风','强风'],['船帆','小帆','中帆','大帆'],['货物','1箱','2箱','3箱']
    ],measure:'航程',unit:'米',time:'10秒',base:12,
    effects:[[4,'风大走得远','风大走得近'],[3,'帆大走得远','帆大走得近'],[-3,'货多走得近','货多走得远']]},
    car:{name:'小车',factors:[
      ['坡高','5cm','10cm','15cm'],['路面','光滑','稍粗','粗糙'],['逆风','无风','微风','强风']
    ],measure:'滑行',unit:'cm',time:'下坡后',base:82,
    effects:[[25,'坡高滑得远','坡高滑得近'],[-18,'路粗滑得近','路粗滑得远'],[-10,'风大滑得近','风大滑得远']]},
    pan:{name:'蒸发',factors:[
      ['风力','无风','微风','强风'],['水温','15℃','25℃','35℃'],['杯口','小口','中口','大口']
    ],measure:'蒸发',unit:'mL',time:'一天',base:2,
    effects:[[4,'风大蒸发快','风大蒸发慢'],[3,'水温高蒸发快','水温高蒸发慢'],[2,'口大蒸发快','口大蒸发慢']]},
    sugar:{name:'溶糖',factors:[
      ['水温','10℃','30℃','50℃'],['搅拌','不搅','慢搅','快搅'],['颗粒','糖粉','细糖','粗糖']
    ],measure:'溶完',unit:'秒',time:'等量糖',base:70,
    effects:[[-12,'水温高溶得快','水温高溶得慢'],[-10,'搅得快溶得快','搅得快溶得慢'],[15,'糖粒粗溶得慢','糖粒粗溶得快']]},
    flask:{name:'保温',factors:[
      ['包裹','1层','2层','3层'],['初温','50℃','60℃','70℃'],['室温','10℃','20℃','30℃']
    ],measure:'水温',unit:'℃',time:'1小时后',base:34,
    effects:[[3,'层多降温慢','层多降温快'],[6,'初温高余温高','初温高余温低'],[2,'室温高降温慢','室温高降温快']]}
  };
  const world=q=>experiments[q.scene];
  const label=(q,i)=>world(q).factors[i][0];
  const value=(q,i,v)=>world(q).factors[i][1+v];
  const other=(c,v,n)=>(v+c.int(1,n-1))%n;
  const measurement=(e,vs)=>vs.reduce((total,v,i)=>total+v*e.effects[i][0],e.base);
  function pairs(rows){
    const out=[];
    rows.forEach((r,i)=>rows.slice(i+1).forEach((s,j)=>{
      const d=diff(r,s);
      if(d.length===1)out.push([i,i+j+1,d[0]]);
    }));
    return out;
  }
  function makeTune(c,scene){
    const {l,int,mix}=c;
    const size=l===0?2:3,radix=l<7||scene==='plant'?2:3;
    const target=int(0,size-1),lhs=array(size).map(()=>int(0,radix-1));
    const wrong=mix(array(size)).slice(0,l===0?1:l===1?int(1,2):l===2?2:l<7?int(2,3):l<12?2:3);
    const rhs=lhs.map((v,i)=>wrong.includes(i)!==(i===target)?other(c,v,radix):v);
    const start=[lhs,rhs];
    // Rotate which factor appears first; indices in the simulation stay stable.
    const order=l<3?array(size):mix(array(size));
    const q={type:'tune',scene,radix,target,order,start};
    const subject=label(q,target);
    const answer=lhs.map((v,i)=>i!==target?v:rhs[i]===v?(v+1)%radix:rhs[i]);
    return {...q,key:stamp(['tune',scene,target,start]),answer:[lhs.slice(),answer],
      skill:'控制变量',goal:'只让'+subject+'不同',
      instruction:world(q).name+' · 点两边的按钮换条件',
      idea:'比较'+subject+'时，'+order.filter(i=>i!==target).map(i=>label(q,i)).join('和')+'要一样'};
  }
  function makeBook(c,scene,infer){
    const {l,int,mix}=c,e=experiments[scene];
    const noPair=infer&&l>=14&&int(1,4)===1;
    const n=(infer?l>=15:l>=9)?4:3;
    const target=int(0,2),axes=mix(array(3)),source=array(3).map(()=>int(0,2));
    const rows=[source];
    if(!noPair)rows.push(source.map((v,i)=>i===target?other(c,v,3):v));
    // Only include a new observation if the resulting inference is unambiguous.
    const pool=array(27).map(i=>[i%3,Math.floor(i/3)%3,Math.floor(i/9)]);
    for(const trial of mix(pool)){
      if(rows.length===n)break;
      if(rows.some(r=>!diff(r,trial).length))continue;
      if(infer&&rows.some(r=>diff(r,trial).length===1))continue;
      rows.push(trial);
    }
    const records=mix(rows),valid=pairs(records).filter(p=>p[2]===target);
    const subject=e.factors[target][0],key=stamp([scene,infer,records,target]);
    const q={scene,axes,records,target,start:[],key};
    if(!infer)return {...q,type:'pair',answer:valid[0].slice(0,2),
      skill:'寻找对照',goal:'选两组比较'+subject,
      instruction:e.name+'模拟 · 只改变'+subject,
      idea:'只改变'+subject+'，才能看出它的影响'};
    // With no fair pair none of the claims follows from these data alone.
    const extras=mix(array(3).filter(i=>i!==target));
    const options=[e.effects[target][1],e.effects[extras[0]][1]];
    options.push(l>=14?'证据不足':e.effects[target][2]);
    const choices=mix(options);
    const answer=[choices.indexOf(noPair?'证据不足':e.effects[target][1])];
    const evidence=noPair?'每两组都改变了多个条件':letters[valid[0][0]]+'和'+letters[valid[0][1]]+'只改变了'+subject;
    return {...q,type:'infer',choices,answer,skill:'分析证据',goal:'数据支持哪一项？',
      instruction:e.name+'模拟 · '+e.time+'的记录',idea:evidence};
  }
  function make(c){
    const {l,n}=c;
    if(l<3||(l===3&&n%2===0))return makeTune(c,'plant');
    const scenes=['boat','car','pan','sugar','flask'];
    const scene=scenes[(n+2*Math.floor(n/4)+l)%Math.min(5,l-2)];
    if((l>=10&&n%4===3)||(l>=16&&n%4===1))return makeBook(c,scene,true);
    if(l>=6&&(n%4===1||l>=8&&n%4===2))return makeBook(c,scene,false);
    return makeTune(c,scene);
  }
  function apply(q,b,k){
    if(q.type==='tune'){
      if(!/^[01][0-2]$/.test(k)||!q.order.includes(+k[1]))return;
      const side=b[+k[0]],i=+k[1];side[i]=(side[i]+1)%q.radix;
      return b;
    }
    const i=+k;
    if(!/^[0-3]$/.test(k)||i>=(q.choices||q.records).length)return;
    if(q.type==='infer')return [i];
    if(b.includes(i))return b.filter(v=>v!==i);
    return [...b.slice(-1),i];
  }
  function check(q,b){
    if(q.type==='infer')return b.length===1&&b[0]===q.answer[0];
    if(q.type==='pair'&&(b.length!==2||!q.records[b[0]]||!q.records[b[1]]))return false;
    const [left,right]=q.type==='tune'?b:b.map(v=>q.records[v]);
    const changed=diff(left,right);
    return changed.length===1&&changed[0]===q.target;
  }
  function solve(q,b){
    if(check(q,b))return [];
    if(q.type==='infer')return q.answer.map(String);
    if(q.type==='pair'){
      const plans=pairs(q.records).filter(p=>p[2]===q.target).map(p=>{
        const wanted=p.slice(0,2);
        return [...b.filter(k=>!wanted.includes(k)),...wanted.filter(k=>!b.includes(k))].map(String);
      });
      return plans.sort((a,z)=>a.length-z.length)[0];
    }
    return q.order.flatMap(i=>{
      const [a,z]=b.map(row=>row[i]);
      if(i===q.target)return a===z?['1'+i]:[];
      if(a===z)return [];
      return [(a+1)%q.radix===z?'0'+i:'1'+i];
    });
  }
  function clue(q,b){
    if(check(q,b))return '准备好了，开始实验吧';
    if(q.type==='infer')return '找只差一个条件的两组，再看结果';
    if(q.type==='pair'){
      const i=b[0],alt=pairs(q.records).find(p=>p[2]===q.target&&p.slice(0,2).includes(i));
      return '从'+letters[alt?i:q.answer[0]]+'组开始，找只差'+label(q,q.target)+'的一组';
    }
    const k=solve(q,b)[0],i=+k[1];
    return '试着点'+(+k[0]?'右':'左')+'边的'+label(q,i)+'，让两边'+(i===q.target?'不同':'一样');
  }
  function error(q,b){
    if(q.type==='infer')return b.length?(q.choices[b[0]]==='证据不足'?'有两组只改变了一个条件':q.idea)+'，再看看':'先选出一项';
    if(q.type==='pair'&&b.length!==2)return '点选两组实验，试着做对照';
    const [a,z]=q.type==='pair'?b.map(k=>q.records[k]):b;
    const extra=diff(a,z).find(i=>i!==q.target);
    if(extra!==undefined)return label(q,extra)+'也变了，试着保持相同';
    return '两边的'+label(q,q.target)+'要不同';
  }
  function drawing(scene,values,id){
    const [a,b,c=0]=values;
    const paint=name=>'url(#lab-'+id+'-'+name+')';
    const gradient=(name,from,to)=>`<linearGradient id="lab-${id}-${name}" x2="0" y2="1"><stop stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient>`;
    const line=(x,y,u,v,color,width)=>`<path d="M${x},${y} L${u},${v}" stroke="${color}" stroke-width="${width}"/>`;
    const rect=(x,y,w,h,r,fill,stroke='none',sw=2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
    const circle=(x,y,r,color,stroke='none',sw=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" stroke="${stroke}" stroke-width="${sw}"/>`;
    const sun=(x,y)=>`<g transform="translate(${x} ${y})">${array(8).map(i=>`<path d="M0 -14v-4" stroke="#ffae2d" stroke-width="3.5" transform="rotate(${i*45})"/>`).join('')}${circle(0,0,10,paint('honey'),'#f58f22')}</g>`;
    const cloud=(x,y)=>`<path transform="translate(${x} ${y})" d="M-15,7C-26,6 -26,-8 -14,-8 C-11,-22 10,-23 13,-10 C28,-12 31,6 18,7Z" fill="${paint('fog')}" stroke="#73b4ce" stroke-width="2"/>`;
    const wind=(x,y,n)=>`<g class="lab-wind" transform="translate(${x} ${y})">${array(n).map(i=>`<path d="M${i%2?8:1} ${i*11}h24c10 0 8 -10 2 -6" stroke="#2b91b2" stroke-width="3.5" fill="none"/>`).join('')}</g>`;
    const temp=(x,y,t)=>`<g transform="translate(${x} ${y})">${rect(-5,0,10,44,5,'#fcffff','#2985a5',2)}${circle(0,44,8,'#fff','#2985a5')}${line(0,30-11*t,0,44,'#fc6245',5)}${circle(0,44,5,'#eb5145')}${array(4).map(i=>line(6,7+i*8,10,7+i*8,'#537793',2)).join('')}</g>`;
    const fill=paint('water'),red=paint('coral'),gold=paint('honey');
    let art='';
    if(scene==='plant'){
      const size=c?93:112;
      // Keep seedlings at the same stage regardless of light and watering.
      art=sun(31,26)+(b?'':cloud(30,38))+
        array(c+1).map(i=>`<image href="art/plant.webp" x="${90-size/2+(c?i*70-35:0)}" y="${122-size}" width="${size}" height="${size}"/>`).join("")+
        array(a?3:1).map(i=>`<path class="lab-drop" style="animation-delay:-${i*0.28}s" transform="translate(${148+[-6,14,2][i]} ${[21,29,44][i]})" d="M0 -10Q-14 8 0 9Q14 8 0 -10" stroke="#1578bf" fill="${fill}" stroke-width="1.5"/>`).join('');
    }else if(scene==='boat'){
      const sail=34+10*b;
      art=wind(9,24,a+1)+line(88,9,88,85,'#8c452b',5)+
        `<path d="M90 6l27 7-27 9Z" fill="${red}"/><path d="M82 18 Q${73-sail} 38 ${82-sail} 73 L83 73Z" fill="${gold}" stroke="#b9681e" stroke-width="2"/><path d="M94 26 Q${88+sail} 57 ${92+sail} 73 H94Z" fill="#fff5cd" stroke="#d99e53" stroke-width="2"/>`+
        array(c+1).map(i=>rect(54+i*21,69,19,18,3,'#ffb943','#a05722')+line(56+i*21,73,69+i*21,83,'#a05722',2)).join('')+
        `<path d="M21 87 H159L137 107 H48Z" fill="${red}" stroke="#9a392d" stroke-width="3"/><path d="M6 105q14-7 28 0t28 0t28 0t28 0t28 0t28 0v15H6Z" fill="${fill}"/>`;
    }else if(scene==='car'){
      const h=20+a*18;
      art=`<path d="M6 99V${99-h}l87 ${h}Z" fill="${gold}" stroke="#aa6122" stroke-width="3"/>`+
        rect(4,100,172,10,5,['#e6bd73','#9da2a9','#816557'][b])+
        array(5*b).map(i=>circle(92+i*8,100,2+b,'#65493c')).join('')+
        `<g transform="translate(48 ${99-h/2}) rotate(${Math.atan(h/87)*57.3})">${rect(-18,-32,35,24,9,fill,'#9a392d',3)}${line(-1,-30,-1,-21,'#9a392d',3)}${rect(-30,-21,64,14,5,red,'#9a392d',2)}${[-17,20].map(x=>circle(x,-8,8,'#254567')+circle(x,-8,4,'#f6ebbe')).join('')}</g>`+
        `<g transform="translate(292) scale(-1 1)">${wind(134,35,c)}</g>`;
    }else if(scene==='pan'){
      const w=56+c*22;
      art=temp(20,53,b)+wind(5,20,a)+
        `<path d="M${90-w/2} 54v43q0 10 10 10h${w-20}q10 0 10-10V54" stroke="#388aa3" stroke-width="3" fill="#ffffffaa"/>`+
        rect(88-w/2,50,w+4,6,3,'#f6fffe','#388aa3')+
        rect(93-w/2,76,w-6,27,4,fill)+array(3).map(i=>`<path class="lab-rise" d="M${72+i*18} 44 q-7-9 0-17l-5 6m5-6 4 6" fill="none" stroke="#309ebb" stroke-width="3"/>`).join('');
    }else if(scene==='sugar'){
      art=temp(18,54,a)+rect(56,40,71,70,9,'#faffff','#358da5',3)+
        rect(59,64,65,42,6,fill)+rect(51,37,81,7,3,'#fff','#358da5')+
        (b?`<g class="lab-stir" style="animation-duration:${1.8/b}s">${line(118,14,84,95,'#977354',6)}</g>`:'')+
        array(15-4*c).map(i=>rect(64+(i*19)%51,93-(i*29)%17,3+c*3,3+c*3,1,'#fff','#c0eaf7',1)).join('')+
        (b?`<path d="M75 49c-29 18 53 19 35 4 M110 53l9 1m-9-1 3 6" fill="none" stroke="#008285" stroke-width="3"/>`:'');
    }else{
      art=temp(21,32,c)+rect(65,12,53,19,7,red,'#a14e3e')+
        rect(57,29,69,82,11,'#f9fff8','#2f80a0',3)+
        array(a+1).map(i=>rect(53-(a-i)*6,38+3*i,77+(a-i)*12,62-6*i,8,['#995442','#da7532','#ffbf45'][a-i])).join('')+
        temp(90,42,b);
    }
    return `<svg viewBox="0 0 180 124" class="lab-art" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round"><defs>${gradient('water','#82ebfa','#2289e4')}${gradient('honey','#ffef6a','#ffa620')}${gradient('coral','#ff9970','#d44330')}${gradient('fog','#fff','#a8d5eb')}</defs><ellipse cx="90" cy="112" rx="69" ry="7" fill="#10566524"/>${art}</svg>`;
  }
  function html(q,b){
    if(q.type==='tune'){
      const scene=b.map((v,i)=>`<div>${drawing(q.scene,v,'tray'+i)}</div>`).join('');
      const rows=q.order.map(i=>{
        const key=label(q,i);
        function control(side){
          const v=b[side][i],text=value(q,i,v);
          const level=array(q.radix).map(j=>`<i class="${j<=v?'lab-lit':''}"></i>`).join('');
          return button(''+side+i,`<span class="lab-level">${level}</span>${text}<span class="lab-next">›</span>`,'lab-switch',
            `aria-label="${side?'右':'左'}边${key}，${text}，点按切换"`);
        }
        const subject=i===q.target;
        const compare=b[0][i]===b[1][i]?'相同':'不同';
        const marker=q.g<=2?`<small>${compare}</small>`:'';
        return `<div class="lab-row">${control(0)}<strong class="${subject?'lab-subject':''}">${key}${marker}</strong>${control(1)}</div>`;
      }).join('');
      return `<div class="lab-game lab-tune lab-size${q.order.length}"><div class="lab-trays">${scene}</div>${rows}</div>`;
    }
    const e=world(q),infer=q.type==='infer';
    const head=q.axes.map(i=>`<span class="${i===q.target&&!infer?'lab-focus':''}">${label(q,i)}</span>`).join('');
    const heading=`<div class="lab-banner">${drawing(q.scene,[1,1,1],'chart')}<div>${infer?'有只差一项的两组吗？':e.time+' · '+e.measure+'记录'}</div></div>`;
    const legend=`<div class="lab-line lab-head"><span>组</span>${head}<span>${e.measure}<small>${e.unit}</small></span></div>`;
    const notes=q.records.map((row,j)=>{
      const data=q.axes.map(i=>`<span>${value(q,i,row[i])}</span>`).join('');
      const text=`<b>${letters[j]}</b>${data}<em>${measurement(e,row)}</em>`;
      return infer?`<div class="lab-line">${text}</div>`:button(j,text,'lab-line',`aria-pressed="${b.includes(j)}"`);
    }).join('');
    const answers=infer?`<div class="lab-picks">${q.choices.map((s,i)=>button(i,s,'lab-choice',`aria-pressed="${b.includes(i)}"`)).join('')}</div>`:'';
    return `<div class="lab-game lab-book lab-${q.type}">${heading}<div class="lab-chart">${legend}${notes}</div>${answers}</div>`;
  }
  Object.assign(modes.lab,{make,apply,check,solve,clue,error,html});
})();
