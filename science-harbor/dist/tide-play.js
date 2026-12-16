// Hands-on variants for early readers. Version 4 records keep a seed and
// round number, just like native rounds. Existing version 1/2/3 remain intact.
(() => {
  'use strict';
  const S=Science,{array,button,clone,same}=S;
  const seq=(n,f)=>array(n).map(f).join('');
  const svg=(w,h,body)=>'<svg preserveAspectRatio="'+([86,280].includes(w)?'none':w===100?'xMidYMax meet':'xMidYMid meet')+'" viewBox="0 0 '+w+' '+h+'" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">'+body+'</svg>';
  const path=(d,fill='none',stroke='#084b64',sw=2)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+sw+'"/>';
  const dot=(x,y,r,c,edge='none',sw=2)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+edge+'" stroke-width="'+sw+'"/>';
  const box=(x,y,w,h,r,c,edge='none',sw=2)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" stroke="'+edge+'" stroke-width="'+sw+'"/>';
  const group=(x,y,content,scale=1)=>'<g transform="translate('+x+' '+y+') scale('+scale+')">'+content+'</g>';
  const tool=(i,label,art,active=false)=>button(i,art,'td-piece'+(active?' td-picked':''),'aria-label="'+label+'" aria-pressed="'+active+'"');
  const panel=(cl,t)=>'<div class="td td-'+cl+'">'+t+'</div>';
  const short=(c,hi)=>c.d===0?hi-1:hi;
  const sun=(x,y)=>group(x,y,seq(8,i=>{
    const a=Math.PI*i/4;
    return path('M'+18*Math.cos(a)+' '+18*Math.sin(a)+'L'+23*Math.cos(a)+' '+23*Math.sin(a),'none','#ffed8e',3.6)
  })+dot(0,0,14,'#ffcc37','#fff280',3)+dot(-5,-2,1.6,'#71422b')+dot(5,-2,1.6,'#71422b')+path('M-4 3Q0 7 4 3','none','#b95327',2));
  const pot=box(20,125,60,12,4,'#ffbd77')+path('M24 137H76L69 166H31Z','#e77d53')+path('M31 142H69','none','#ffba89',3);
  function leaves(side,j){
    const head=side?73:27,mid=side?48:52;
    const shade=['#5bdb92','#80e871','#b4e35c','#73e879'][j];
    return path('M50 126Q'+mid+' 89 '+head+' 62','none','#075642',8)+
      path('M50 126Q'+mid+' 89 '+head+' 62','none','#87dc55',4)+
      path('M50 111Q20 116 13 89Q40 86 50 111Z',shade,'#145945')+
      path('M50 119Q77 114 90 92Q56 85 50 119Z',shade,'#145945')+
      path('M24 97 48 111M79 99 51 118','none','#e3ff9f',2)+
      group(head,61,seq(5,i=>dot(Math.cos(i*1.257)*9,Math.sin(i*1.257)*9,6.6,'#ff8f9e','#b44c63',1.5))+dot(0,0,6.8,'#ffdc66'));
  }
  function sample(mask){
    return dot(40,40,37,'#d1fff4','#cffbff',3)+dot(40,40,32,'#aeede1','#369c9f')+
      seq(6,i=>{
        const x=40+Math.cos((i-1.5)*Math.PI/3)*20,y=40+Math.sin((i-1.5)*Math.PI/3)*20;
        return dot(x,y,6.8,mask&(1<<i)?'#934cb8':'#e6fffd','#33718c',1.1);
      })+dot(40,40,7,'#ffb25d','#a46728')+dot(38,38,2.5,'#ffecca');
  }
  const decks={
    garden:{
      skill:'花茎向光弯曲',goal:'让花朵朝向各自的太阳',instruction:'点一盆花，让花茎向另一边弯',
      idea:'植物的茎常会朝光源方向弯曲生长。',test:'晒太阳',win:'向阳开花！',
      make(c){
        const answer=array(short(c,4)).map(()=>c.int(0,1));
        const start=answer.map(x=>1-x);
        for(const i of c.mix(array(start.length)).slice(0,c.int(0,c.d===2?2:1)))start[i]=answer[i];
        return {start,answer};
      },
      html(q,b){return panel('garden',b.map((v,i)=>tool(i,'第'+(i+1)+'盆花，朝'+(v?'右':'左'),svg(100,174,
        sun(q.answer[i]?73:27,25)+pot+leaves(v,i)))).join(''))},
      clue:(q,b,i)=>'第'+(i+1)+'盆的太阳在'+(q.answer[i]?'右':'左')+'边，把花头转过去。'
    },
    micro:{
      skill:'放大视野中定位',goal:'找出镜头里的小图案',instruction:'看紫点的位置，点下方相同的图案',
      idea:'放大能看清小细节，图案中各点的相对位置不变。',test:'对焦',win:'看清啦！',
      make(c){
        const count=c.d===0?4:6;
        const pool=c.mix(array(64).filter(x=>x.toString(2).split('1').length===(c.d===2?4:3))).slice(0,count);
        return {pool,start:[-1],answer:[c.int(0,count-1)]};
      },
      html(q,b){
        return panel('micro','<div class="td-lens">'+svg(126,104,
          path('M78 68L106 95','none','#073d61',17)+path('M78 68L106 95','none','#ffb651',11)+
          dot(53,45,43,'#9ddbed','#0d517a',3)+group(13,5,sample(q.pool[q.answer[0]])))+
          '</div><div class="td-views">'+q.pool.map((v,i)=>tool(i,'第'+(i+1)+'个图案',svg(80,80,sample(v)),b[0]===i)).join('')+'</div>');
      },
      clue:q=>'对照中央橙点两侧的紫点，看第'+(q.answer[0]+1)+'幅图。'
    },
    weather:{
      skill:'风中雨滴轨迹',goal:'摆好水桶接住斜雨',instruction:'看风向和雨线，点下方圆点放水桶',
      idea:'风会使下落的雨滴向下风方向偏移。',test:'接雨',win:'接到啦！',
      make(c){
        const dx=c.pick([-1,1]),sky=c.mix(array(4).map(i=>i+(dx<0?1:0))).slice(0,1+c.d);
        return {dx,sky,start:array(5).map(()=>0),answer:array(5).map(i=>Number(sky.includes(i-dx)))};
      },
      html(q,b){
        const dx=q.dx*56;
        const art=svg(280,150,path('M'+(dx>0?'92 12H188L176 4M188 12 176 20':'188 12H92L104 4M92 12 104 20'),'none','#ffeb94',5)+
          q.sky.map(i=>group(i*56+28,41,
            '<g class="td-drops">'+seq(3,j=>path('M'+(j*10-10)+' 12l'+dx+' 92','none','#bdf7ff',3))+'</g>'+
            dot(-12,2,12,'#ecfbff')+dot(0,-3,15,'#ecfbff')+dot(14,4,10,'#ecfbff')+box(-16,0,33,14,5,'#ecfbff'))).join(''));
        return panel('weather','<div class="td-sky">'+art+'</div><div class="td-buckets">'+b.map((v,i)=>
          tool(i,'第'+(i+1)+'号位置'+(v?'有桶':'无桶'),svg(56,56,v?path('M7 14H49L43 49H13Z','#f68244')+
            box(4,8,48,9,4,'#ffc66e','#074868')+path('M12 19Q9 45 41 28','none','#fce4ac',3):dot(28,28,13,'#0a5477','#9be9f3',3)),!!v)).join('')+'</div>');
      },
      clue:(q,b,i)=>'风向'+(q.dx>0?'右':'左')+'，每朵云的雨会偏一格。第'+(i+1)+'格'+(q.answer[i]?'需放桶。':'不用放桶。')
    },
    build:{
      skill:'补齐桥墩高度',goal:'把每座桥墩搭到黄线',instruction:'点桥墩加一块，到黄线再点会重搭',
      idea:'桥墩底面高低不同，搭到同一高度所需材料不同。',test:'架桥',win:'桥面铺平！',
      make(c){
        const count=short(c,4),foot=c.mix([0,1,2,c.int(0,2)]).slice(0,count);
        const answer=foot.map(x=>3-x),start=answer.map((x,i)=>c.d===2?c.int(0,x-1):Math.max(0,x-1-(i%2)));
        return {foot,start,answer};
      },
      html(q,b){
        return panel('build',b.map((v,i)=>tool(i,'第'+(i+1)+'座桥墩，已搭'+v+'块',svg(86,176,
          box(0,154,86,22,1,'#cf9356')+box(1,153-q.foot[i]*32,84,18+q.foot[i]*32,5,'#93614a','#623d31')+
          path('M7 '+(159-q.foot[i]*32)+'h71','none','#e19757',4)+
          seq(v,j=>group(0,121-(q.foot[i]+j)*32,box(9,0,68,32,4,j%2?'#8bd1e4':'#c1edec','#134f70')+path('M15 7H66','none','#fff',3)))+
          path('M0 56H86','none','#ffee70',4)+(v===q.answer[i]?box(0,46,86,11,2,'#ffd479','#875025'):'')))).join(''));
      },
      clue:(q,b,i)=>'从左数第'+(i+1)+'座，需要在棕色地基上放'+q.answer[i]+'块。',
      ways:(q,i)=>4-q.foot[i]
    },
    sound:{
      skill:'吹瓶气柱音高',goal:'按音符高低给瓶子加水',instruction:'点瓶循环加水，吹瓶时水多音更高',
      idea:'同样的瓶子，水越多，吹瓶口时空气振动频率越高。',test:'试音',win:'合奏成功！',
      make(c){
        const answer=c.mix([0,1,2]);if(c.d===2)answer.push(c.int(0,2));
        const start=answer.map(x=>(x+c.int(1,2))%3);
        return {start,answer};
      },
      html(q,b){
        return panel('sound',b.map((v,i)=>{
          const y=43-q.answer[i]*15;
          const art=svg(84,180,seq(3,j=>path('M0 '+(13+j*15)+'H84','none','#bbf5fa',1.4))+
            dot(38,y,7,'#ffdf61','#f59435')+path('M44 '+y+'v-11','none','#ffdc5d',3)+
            path('M32 64H52V82Q52 89 65 97V166Q65 173 58 173H26Q19 173 19 166V97Q32 89 32 82Z','#a0e5ec','#e3fffb',3)+
            box(28,60,28,8,3,'#66bbd7','#e3fffb')+box(22,151-v*24,40,18+v*24,5,'#067db9')+
            seq(3,j=>path('M21 '+(151-j*24)+'h12','none','#effffc',3))+path('M56 102v48','none','#effffc',3));
          return tool(i,'第'+(i+1)+'瓶，水位'+(v+1),art);
        }).join(''));
      },
      clue:(q,b,i)=>'音符在'+['下','中','上'][q.answer[i]]+'面，把第'+(i+1)+'瓶水调到第'+(q.answer[i]+1)+'格。',
      ways:()=>3
    },
    safari:{
      skill:'观察左右对称斑纹',goal:'补全蝴蝶另一半花纹',instruction:'点右翅空斑，和左边照镜子',
      idea:'沿身体中线对折，左右对应位置的斑点应当重合。',test:'展翅',win:'花纹配齐！',
      make(c){
        const n=4+2*+(c.d>0),spots=c.mix(array(n)).slice(0,2+c.d);
        return {start:array(n).map(()=>0),answer:array(n).map(i=>Number(spots.includes(i)))};
      },
      html(q,b){
        const wing=path('M128 84Q95 13 27 18Q1 27 21 85Q6 180 69 173Q105 171 128 114Z','#ff9c55','#552f57',7)+
          path('M27 88Q78 73 122 102M128 83Q118 22 99 20','none','#7c4258',4);
        const spots=(side,values)=>'<div class="td-spots '+side+'">'+values.map((v,i)=>{
          const art=svg(50,50,dot(25,25,18,v?'#7c3ba9':'#ffdfa6','#5a355c',3)+(v?dot(20,19,6,'#ebccff'):'')); 
          return side==='td-left'?'<span>'+art+'</span>':tool(i,'右翅第'+(i+1)+'斑点',art,!!v)
        }).join('')+'</div>';
        return panel('safari','<div class="td-butterfly">'+svg(280,190,wing+'<g transform="translate(280 0) scale(-1 1)">'+wing+'</g>'+box(128,61,24,90,12,'#56385c')+dot(140,58,16,'#56385c')+
          path('M136 45Q134 25 119 25M145 45Q150 25 163 25','none','#532754',4)+dot(135,56,3,'white')+dot(145,56,3,'white'))+
          spots('td-left',q.answer)+spots('td-right',b)+'</div>');
      },
      clue:(q,b,i)=>'看右翅第'+(Math.floor(i/2)+1)+'排，'+(i%2?'外侧':'内侧')+'的斑点'+(q.answer[i]?'要涂紫。':'应留空。')
    }
  };

  function task(m,g,d,card){
    const c=S.context(g,d,card[0],card[1],4),a=decks[m];
    const shape=a.make(c);
    return {...shape,m,g,d,tide:true,goal:a.goal,skill:a.skill,idea:a.idea,instruction:a.instruction,
      key:'t'+S.stamp([m,shape])};
  }
  function apply(q,b,k){
    if(!/^\d+$/.test(k))return;
    const i=+k;
    if(q.pool){
      if(i>=q.pool.length)return;
      b[0]=i;
    }else{
      if(i>=b.length)return;
      b[i]=(b[i]+1)%(decks[q.m].ways?.(q,i)||2);
    }
    return b;
  }
  function solve(q,b){
    if(q.pool)return same(b,q.answer)?[]:[String(q.answer[0])];
    const plan=[];
    const temp=clone(b);
    q.answer.forEach((x,i)=>{
      for(let n=0;n<4&&temp[i]!==x;n++){
        apply(q,temp,String(i));plan.push(String(i));
      }
    });
    return plan;
  }
  const check=(q,b)=>same(b,q.answer);
  function guide(q,b){
    const i=q.answer.findIndex((x,j)=>x!==b[j]);
    if(i<0)return '都准备好了，点下面的按钮试试。';
    return decks[q.m].clue(q,b,i);
  }
  const spec={apply,solve,check,html:(q,b)=>decks[q.m].html(q,b),clue:guide,error:guide};
  function controls(m){
    const mode=modes[m],deck=decks[m];
    const s={...spec,name:mode.name,scene:mode.scene,test:deck.test,win:deck.win};
    if(m==='sound')s.hear=(_q,b,k,ctx,dest)=>mode.hear({kind:1},[b[Number(k)]+1,1],k,ctx,dest);
    return s;
  }
  const modes=S.modes;
  for(const m of Object.keys(decks)){
    const mode=modes[m];
    for(const fn of Object.keys(spec)){
      const base=mode[fn];
      mode[fn]=function(q,...args){return q.tide?spec[fn](q,...args):base.call(this,q,...args)};
    }
  }
  Object.assign(S,{tideTask:task,tideSpec:controls,tideModes:Object.keys(decks)});
})();

