(()=>{
  'use strict';
  const {modes,array,img,button,stamp}=Science;
  const species={
    crab:'螃蟹',turtle:'海龟',dolphin:'海豚',fish:'小丑鱼',octopus:'章鱼',gull:'海鸥',star:'海星',jelly:'水母',seal:'海豹',
    kelp:'海带',algae:'浮游植物',krill:'磷虾',herring:'鲱鱼',shark:'鲨鱼',orca:'虎鲸',whale:'蓝鲸',urchin:'海胆',otter:'海獭'
  };
  const sets=[
    [0,'找出有翅膀的','gull','飞行时，翅膀能提供升力','找找两侧展开的翅膀'],
    [0,'找出长着大钳的','crab','螃蟹能用螯夹取食物','像一对夹子的前肢'],
    [0,'找到背着龟甲的','turtle','海龟的骨质甲壳能保护身体','留意背上的大块花纹'],
    [0,'找到星形的动物','star','海星靠腕下的小管足移动','看看身体向几边伸出'],
    [0,'找找腕上有吸盘的','octopus','章鱼有八条腕，腕上有吸盘','许多圆吸盘藏在腕上'],
    [0,'找出长满硬刺的','urchin','海胆的硬刺能保护自己','找找圆圆的刺球'],
    [0,'找到伞状的水母','jelly','水母靠伞状身体收缩游动','透明的伞下有触手'],
    [0,'找到橙白条纹鱼','fish','条纹是辨认这种鱼的线索','注意身体颜色相间的鱼'],
    [2,'找齐用肺呼吸的','turtle dolphin gull seal orca whale otter','生活在水里也可能用肺呼吸','海龟、鸟和哺乳动物都用肺'],
    [2,'找齐真正的鱼类','fish herring shark','鲸和海豚是哺乳动物，鲨鱼是鱼','想想谁用鳃呼吸、用鳍游泳'],
    [3,'找到有羽毛的动物','gull','羽毛是鸟类特有的结构','翅膀上有一片片的羽毛'],
    [3,'找齐哺乳动物','seal dolphin otter orca whale','哺乳动物用乳汁喂养幼崽','想想幼崽吃不吃奶'],
    [4,'找齐能光合作用的','algae kelp','海带和浮游植物能利用光制造养分','海里的藻类能利用阳光'],
    [4,'找齐甲壳动物','crab krill','螃蟹和磷虾的足有分节','海龟有甲，但它是爬行动物'],
    [4,'找齐用鳃的鱼','fish herring shark','鱼的鳃能从水中获得氧气','有鳍的哺乳动物用肺呼吸'],
    [5,'找出爬行动物','turtle','海龟用肺呼吸，在陆地上产卵','找找有龟甲的动物'],
    [6,'找齐有脊柱的动物','turtle dolphin fish gull seal herring shark whale orca otter','鱼、鸟、爬行和哺乳动物都有脊柱','外壳不能代替身体里的脊柱'],
    [6,'找齐无脊椎动物','crab octopus star jelly krill urchin','无脊椎动物的体内没有脊柱','先排除鱼、鸟和哺乳动物'],
    [7,'找齐靠肺换气的海兽','seal dolphin otter orca whale','海兽是生活在海里的哺乳动物','会用肺呼吸，还能哺乳'],
    [7,'找出腕上有吸盘的','octopus','章鱼是软体动物，有八条腕','观察八条腕上的圆点'],
    [8,'找齐体温恒定的鸟兽','gull seal dolphin otter orca whale','鸟和哺乳动物能调节自身的体温','先找鸟类和哺乳动物'],
    [9,'找齐棘皮动物','star urchin','海星和海胆的成体具有辐射对称性','一种像星，一种是刺球'],
    [10,'找齐卵生的鸟和爬行动物','gull turtle','海龟和海鸥都在陆地上产卵','要同时看繁殖方式和动物类别'],
    [11,'找齐食物网的生产者','algae kelp','生产者通过光合作用储存能量','找出能自己制造养分的生物'],
    [11,'找齐有鳃的无脊椎动物','crab octopus krill','章鱼、磷虾和螃蟹都用鳃呼吸','先排除鱼，找甲壳动物和章鱼','star urchin'],
    [12,'找齐有齿的鲸类','dolphin orca','虎鲸和海豚属于齿鲸，蓝鲸属于须鲸','鲨鱼是鱼，蓝鲸用鲸须滤食'],
    [13,'找齐脊椎动物中的鱼','fish herring shark','鲨鱼有软骨组成的脊柱','用鳍游泳，终生用鳃呼吸'],
    [14,'找齐有脊柱的恒温动物','gull seal dolphin otter orca whale','羽毛或毛发、脂肪能帮助保温','找出图里的鸟类与哺乳动物'],
    [15,'找出食物网里的藻类','kelp algae','微小的浮游植物也是重要的生产者','既有大海带，也有很小的藻类']
  ];
  // Arrows point from food to its consumer. An ordered subset is accepted
  // whenever every link exists, including valid alternative paths in the web.
  const eats={kelp:['urchin'],urchin:['otter'],algae:['krill','herring'],krill:['herring','whale'],herring:['seal','orca','gull','dolphin'],seal:['orca'],otter:['orca']};
  const follows=(a,b)=>eats[a]?.includes(b);
  const chains=[];
  function extend(p){
    if(p.length>=3)chains.push(p);
    for(const b of eats[p.at(-1)]||[])extend([...p,b]);
  }
  extend(['kelp']);extend(['algae']);
  function make(c){
    const {l,g,d,pick,mix,int,n}=c;
    if(l>=7&&(n%2===1||l>=13&&n%4===2)){
      const length=l<10?3:l<15?pick([3,4]):4;
      const path=pick(chains.filter(z=>z.length===length));
      const allowed=['kelp','urchin','otter','algae','krill','herring','whale','seal','orca','gull','dolphin'];
      const cards=mix([...path,...mix(allowed.filter(a=>!path.includes(a))).slice(0,(l>=11?6:4)-path.length)]);
      return {type:'food',cards,start:[],answer:path,end:path.at(-1),length,key:stamp(['food',path,cards.slice().sort()]),
        skill:'食物链',goal:'拼到'+species[path.at(-1)]+'的食物链',instruction:'从藻类开始 · 后一个吃前一个',idea:'箭头从食物指向吃它的动物'};
    }
    const eligible=sets.filter(([a])=>a<=l&&a>=Math.max(0,l-7));
    const [_,goal,names,idea,tip,skip='']=pick(eligible),pool=names.split(' ');
    const count=l<3?4:l<10?6:9;
    const yes=mix(pool).slice(0,Math.min(pool.length,l<2?1:int(l<6?1:2,l<9?3:4)));
    const no=mix(Object.keys(species).filter(k=>!pool.includes(k)&&!skip.split(' ').includes(k))).slice(0,count-yes.length);
    const cards=mix([...yes,...no]);
    return {type:'classify',cards,start:[],answer:yes,key:stamp([goal,cards.slice().sort()]),goal,skill:l<3?'观察外形':'特征分类',idea,tip,
      instruction:'点选符合的生物 · 共 '+yes.length+' 个'};
  }
  function apply(q,b,k){
    if(!q.cards.includes(k))return;
    const i=b.indexOf(k);
    if(i>=0){
      if(q.type==='food')b.splice(i);
      else b.splice(i,1);
    }else if(b.length<(q.length||q.cards.length))b.push(k);
    return b;
  }
  function check(q,b){
    if(q.type==='classify')return b.length===q.answer.length&&q.answer.every(k=>b.includes(k));
    return b.length===q.length&&b.at(-1)===q.end&&['kelp','algae'].includes(b[0])&&b.slice(1).every((k,i)=>follows(b[i],k));
  }
  function clue(q,b){
    if(q.type==='classify')return q.tip;
    if(!b.length||!['kelp','algae'].includes(b[0]))return '第一格放能利用阳光的生产者';
    for(let i=1;i<b.length;i++)if(!follows(b[i-1],b[i]))return '第 '+(i+1)+' 格应当吃前一格的生物';
    const match=chains.find(z=>z.length===q.length&&z.at(-1)===q.end&&z.every((s,i)=>q.cards.includes(s)&&(!b[i]||b[i]===s)));
    if(match)return match[b.length]?'接下来找'+species[match[b.length]]:'已经连好了，收进图鉴吧';
    return '试试从'+species[q.answer[0]]+'开始，接上'+species[q.answer[1]];
  }
  function error(q,b){
    if(q.type==='classify'){
      const x=b.find(k=>!q.answer.includes(k));
      if(x)return species[x]+'不符合，再点一次移出';
      return '还差 '+(q.answer.length-b.length)+' 个 · '+q.tip;
    }
    if(b.length<q.length)return '按顺序摆满 '+q.length+' 格，点已选可退回';
    if(b.at(-1)!==q.end)return '最后一格应该是'+species[q.end];
    return clue(q,b);
  }
  function html(q,b){
    const food=q.type==='food';
    const trail=food?`<div class="food-path">${array(q.length).map(i=>`<span>${b[i]?species[b[i]]:i+1}</span>`).join('<em>→</em>')}</div>`:'';
    return `<div class="nature ${food?'food':''}">${trail}<div class="creatures n${q.cards.length}">${q.cards.map(k=>{
      const on=b.includes(k);
      return button(k,img(k)+`<b>${species[k]}</b>`+(on?`<i>${food?b.indexOf(k)+1:'✓'}</i>`:''),'animal',`aria-pressed="${on}"`);
    }).join('')}</div></div>`;
  }
  const solve=(q,b)=>q.type==='food'?(b.length?[b[0],...q.answer]:q.answer.slice()):[...b.filter(k=>!q.answer.includes(k)),...q.answer.filter(k=>!b.includes(k))];
  Object.assign(modes.reef,{make,apply,check,clue,error,html,solve});
})();
