(()=>{
'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const DAY=86400000,zone=28800000;
const stamp=t=>new Date(t+zone).toISOString().slice(0,19).replace('T',' ');
const shift=(date,n)=>new Date(Date.parse(date)+DAY*n).toISOString().slice(0,10);
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const fmt=v=>v==null?'—':Number(v).toLocaleString('zh-CN',{maximumFractionDigits:1});
const pct=(n,d)=>d?fmt((n||0)*100/d)+'%':'—';
const time=ms=>{
  if(ms==null)return '—';
  let n=Math.round(ms/1000);
  if(ms>0&&!n)return '<1秒';
  return n>=3600?Math.floor(n/3600)+'小时'+Math.floor(n/60)%60+'分':n>=60?Math.floor(n/60)+'分'+n%60+'秒':n+'秒';
};
const ratio=(n,d)=>d?(n||0)/d:null;
const attempts=v=>(v.right||0)+(v.wrong||0);
const grade=g=>Number(g)?'一二三四五六'[g-1]+'年级':'自由探索';
const difficulty=(s,d)=>(s==='code'?['启蒙','入门','基础','进阶','竞赛']:['轻松','标准','挑战'])[d]||'未选难度';
const labels={home:'选科首页',math:'数学',english:'英语',code:'信息竞赛',science:'自然科学',
  guest:'游客',member:'已登录',direct:'直接或未知',internal:'站内跳转',link:'其他外链',social:'社交平台',search:'搜索引擎',
  qr:'二维码',wechat:'微信',share:'分享链接',school:'学校',phone:'手机',tablet:'平板',desktop:'电脑',
  ios:'iOS / iPadOS',android:'Android',windows:'Windows',mac:'macOS',linux:'Linux',other:'其他',
  edge:'Edge',chrome:'Chrome',safari:'Safari',firefox:'Firefox',qq:'QQ 浏览器',
  xs:'小于 360 px',sm:'360–399 px',md:'400–599 px',lg:'600–1023 px',xl:'1024 px 以上',
  fast:'小于 1.5 秒',medium:'1.5–3 秒',slow:'3–6 秒',verySlow:'6 秒以上',
  finish:'到达结算',join:'打开注册',signin:'打开登录',pause:'暂停',resume:'继续',record:'成长记录',leave:'离开游戏',break:'限时休息'};
function label(k){
  if(Object.hasOwn(labels,k))return labels[k];
  const [s,m]=k.split('/');
  return m?HarborTime.label(s,m):k;
}
const icons={
  overview:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  traffic:'M3 20h18M5 16l6-7 4 4 6-9m-6 0h6v6',
  retention:'M4 12a8 8 0 1 1 2 5M4 5v7h6M12 8v5l3 2',
  games:'M7 6h10q3 0 4 8t-5 3H8q-6 5-5-3t4-8ZM6 12h5M8.5 9.5v5M16 13h.2M18 11h.2',
  behavior:'M6 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM18 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM9 5h8a3.5 3.5 0 0 1 0 7H7a3.5 3.5 0 0 0 0 7h8',
  devices:'M3 5h18v11H3zM8 20h8m-4-4v4',guide:'M12 2a10 10 0 1 0 .1 0M12 11v6M12 7v.5',
  refresh:'M3 12a9 9 0 1 1 2.6 6.4M3 5v7h7',download:'M12 3v12m-5-5 5 5 5-5M3 16v5h18v-5'};
const icon=n=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[n]+'"/></svg>';
const pages={overview:'运营总览',traffic:'访问与注册',retention:'用户留存',games:'游戏与学习',behavior:'游玩行为',devices:'设备与体验',guide:'统计说明'};
const stages=['访问网站','进入科目','开始游戏','提交判题','到达结算','再开一局'];
const series={uv:'访客',view:'浏览量',players:'玩家',signups:'注册',start:'开局',time:'时长'};
let report,tab='overview',span=7,seriesKey='uv',working=false,parts=[],tables={},orders={},epoch=0,filters={s:'',m:'',g:'',d:'',role:'',q:''};
const group=name=>report.groups[name]||{};
const entries=name=>Object.entries(group(name));
const sum=(rows,k)=>rows.reduce((n,v)=>n+(v[k]||0),0);
function book(name,cols,rows){parts.push([name,cols,rows])}
function box(title,sub,body,tools=''){
  return '<section class="box"><div class="boxhead"><div><h2>'+esc(title)+'</h2>'+(sub?'<p>'+esc(sub)+'</p>':'')+'</div>'+tools+'</div>'+body+'</section>';
}
const empty=(message='所选时段暂无数据')=>'<div class="empty">'+esc(message)+'</div>';
const grid=(a,b,wide=false)=>'<div class="grid'+(wide?' wide':'')+'">'+a+b+'</div>';
function cards(rows,name='关键指标'){
  book(name,['指标','值','说明'],rows);
  return '<div class="cards">'+rows.map(([t,v,n])=>'<article class="metric"><span>'+esc(t)+'</span><b>'+esc(v)+'</b><small>'+esc(n)+'</small></article>').join('')+'</div>';
}
function compare(k,fallback){
  if(!report.prior)return fallback;
  const old=report.prior[k]||0,n=report.totals[k]||0;
  if(!old)return '上一等长时段为 0';
  const delta=100*(n-old)/old;
  return '较前期 '+(delta>0?'+':'')+fmt(delta)+'%';
}
function bars(title,sub,data,opts={}){
  const list=data.filter(x=>x[1]||opts.zero);
  const total=opts.total??sum(list.map(x=>({v:x[1]})),'v');
  const scale=opts.scale||Math.max(1,...list.map(x=>x[1]));
  const render=opts.format||fmt;
  book(title,['名称','数值',opts.format?'显示值':'占比'],list.map(([name,v])=>[name,v,opts.format?render(v):pct(v,total)]));
  if(!opts.fixed)list.sort((a,b)=>b[1]-a[1]);
  const body=list.slice(0,opts.limit||15).map(([name,n,extra])=>'<div class="bar"><div class="bar-top"><span>'+esc(name)+'</span><b>'+esc(render(n))+'<small>'+esc(extra??pct(n,total))+'</small></b></div><div class="track"><i class="'+(n?'':'zero')+'" style="width:'+Math.min(100,n/scale*100)+'%"></i></div></div>').join('');
  return box(title,sub,body?'<div class="bars">'+body+'</div>':empty());
}
const simpleBars=(name,sub,k,col,options={})=>bars(name,sub,entries(k).map(([key,v])=>[label(key),v[col]||0]),options);
const cell=(text,value,cls='')=>({text,value,cls});
const rate=(n,d,shade=true)=>{
  const f=ratio(n,d);
  return cell(pct(n,d),f,shade&&f!==null&&d>=5?(f<.55?'low':f<.8?'mid':'good'):'');
};
const dur=n=>cell(time(n||0),n||0);
const textOf=x=>typeof x==='object'&&x!==null?x.text:x;
function table(id,title,sub,cols,rows,defaultIndex=-1){
  book(title,cols,rows.map(row=>row.map(textOf)));
  tables[id]={cols,rows,defaultIndex};
  return box(title,sub,rows.length?'<div class="scroller" id="t-'+id+'" tabindex="0" role="region" aria-label="'+esc(title)+'">'+renderTable(id)+'</div>':empty());
}
function renderTable(id){
  const {cols,rows,defaultIndex}=tables[id];
  const [col,dir]=orders[id]||[defaultIndex,-1];
  const value=x=>typeof x==='object'&&x!==null?x.value:x;
  const sorted=col<0?rows:rows.slice().sort((a,b)=>{
    const x=value(a[col]),y=value(b[col]);
    if(x==null||y==null)return x==null?(y==null?0:1):-1;
    return dir*(typeof x==='number'&&typeof y==='number'?x-y:String(x).localeCompare(String(y),'zh-CN'));
  });
  const head=cols.map((name,i)=>'<th scope="col" aria-sort="'+(i!==col?'none':dir===1?'ascending':'descending')+'"><button data-sort="'+id+'" data-i="'+i+'">'+esc(name)+(col===i?dir===1?' ↑':' ↓':'')+'</button></th>').join('');
  const body=sorted.map(row=>'<tr>'+row.map(x=>{
    const t=textOf(x),str=esc(typeof t==='number'?fmt(t):t);
    return '<td>'+(x?.cls?'<em class="'+x.cls+'">'+str+'</em>':str)+'</td>';
  }).join('')+'</tr>').join('');
  return '<table><thead><tr>'+head+'</tr></thead><tbody>'+body+'</tbody></table>';
}
function trend(){
  const tabs='<div class="pills">'+Object.entries(series).map(([k,n])=>'<button data-series="'+k+'" aria-pressed="'+(k===seriesKey)+'">'+n+'</button>').join('')+'</div>';
  return box('每日变化','点选图表查看日期和数值','<figure class="chart"></figure>',tabs);
}
function draw(){
  const root=$('.chart');if(!root||!report)return;
  const data=report.trend,w=Math.max(220,root.clientWidth),height=w>470?220:190;
  const left=39,right=w-19,top=14,bottom=height-28,count=data.length;
  const x=i=>count===1?(left+right)/2:left+(right-left)*i/(count-1);
  const number=row=>(row[seriesKey]||0)/(seriesKey==='time'?60000:1);
  const format=v=>seriesKey==='time'?time(v):fmt(v);
  const max=Math.max(1,...data.map(number)),step=Math.max(seriesKey==='time'?0.1:1,10**Math.floor(Math.log10(max/4))),limit=Math.ceil(max/4/step)*step*4;
  const y=i=>bottom-number(data[i])/limit*(bottom-top);
  const first=data.findIndex(v=>v.observed);
  if(first<0){root.innerHTML=empty('此时段尚未启用统计');return}
  const line=data.slice(first).map((r,j)=>x(first+j)+','+y(first+j)).join(' ');
  let svg='<defs><linearGradient id="sea" x2="0" y2="1"><stop stop-color="#17a79e" stop-opacity=".26"/><stop offset="1" stop-color="#17a79e" stop-opacity=".015"/></linearGradient></defs>';
  for(let i=0;i<=4;i++){
    const v=limit*i/4,pos=bottom-(bottom-top)*i/4;
    const t=v>=10000?fmt(v/10000)+'万':v>=1000?fmt(v/1000)+'k':fmt(v);
    svg+='<path stroke="#e4ecf0" d="M'+left+' '+pos+'H'+right+'"/><text x="'+(left-6)+'" y="'+(pos+4)+'" text-anchor="end">'+t+'</text>';
  }
  if(first>0){
    const width=x(first)-left;
    svg+='<rect x="'+left+'" y="'+top+'" width="'+width+'" height="'+(bottom-top)+'" fill="#f4f7f9"/>';
    if(width>65)svg+='<text x="'+(left+width/2)+'" y="'+((top+bottom)/2)+'" text-anchor="middle">未采集</text>';
  }
  svg+='<polygon points="'+x(first)+','+bottom+' '+line+' '+right+','+bottom+'" fill="url(#sea)"/><polyline points="'+line+'" stroke="#06847d" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>';
  const ticks=Math.min(count,Math.max(2,Math.floor((right-left)/53)));
  for(let j=0;j<ticks;j++){
    const i=ticks===1?0:Math.round((count-1)*j/(ticks-1));
    svg+='<text x="'+x(i)+'" y="'+(height-5)+'" text-anchor="middle">'+data[i].date.slice(5).replace('-','/')+'</text>';
  }
  if(count<=14)for(let i=first;i<count;i++)svg+='<circle cx="'+x(i)+'" cy="'+y(i)+'" r="3.2" fill="white" stroke="#00877d" stroke-width="2"/>';
  root.innerHTML='<svg viewBox="0 0 '+w+' '+height+'" role="slider" aria-label="'+series[seriesKey]+'趋势" aria-valuemin="1" aria-valuemax="'+count+'" tabindex="0">'+svg+'<path id="marker" stroke="#7ca6ac" stroke-dasharray="4 4"/><circle id="dot" r="5" fill="#007772" stroke="white" stroke-width="2"/></svg><output></output>';
  const chart=root.querySelector('svg');
  let index=count-1;
  function show(i){
    index=Math.max(0,Math.min(count-1,i));
    const row=data[index],v=row.observed?format(row[seriesKey]||0):'未采集';
    $('#marker').setAttribute('d','M'+x(index)+' '+top+'V'+bottom);
    $('#dot').setAttribute('cx',x(index));$('#dot').setAttribute('cy',y(index));$('#dot').style.display=row.observed?'':'none';
    chart.setAttribute('aria-valuenow',index+1);chart.setAttribute('aria-valuetext',row.date+' '+v);
    root.querySelector('output').textContent=row.date+'　'+series[seriesKey]+'  '+v+(seriesKey==='time'?'　纵轴单位为分钟':'');
  }
  chart.onpointermove=chart.onpointerdown=e=>{
    const px=new DOMPoint(e.clientX,e.clientY).matrixTransform(chart.getScreenCTM().inverse()).x;
    show(Math.round((px-left)/(right-left)*(count-1)));
  };
  chart.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();show(index+(e.key==='ArrowLeft'?-1:1))}};
  show(index);
}
function live(){
  const a=report.live;
  const rows=[['近 5 分钟有活动',a.recent],['现有账号',a.accounts],['日活玩家',a.dau],['7 日活跃',a.wau],['30 日活跃',a.mau]];
  book('实时概况',['指标','当前值'],rows);
  return '<section aria-label="实时概况" class="live">'+rows.map(([name,n],i)=>'<div><span>'+(i===0?'<i></i>':'')+name+'</span><b>'+fmt(n)+'</b></div>').join('')+'</section>';
}
function daily(){
  const rows=report.trend.filter(r=>r.observed).reverse().map(v=>[v.date,v.view||0,v.uv||0,v.new||0,v.sessions||0,v.signups||0,v.logins||0,v.deletions||0,v.players||0,v.start||0,v.finish||0,v.right||0,v.wrong||0,v.hint||0,v.demo||0,rate(v.right,attempts(v)),dur(v.time)]);
  return table('daily','每日明细','点列名排序，表格可左右滑动',['日期','浏览量','访客','新访客','访问次数','注册','登录','注销','玩家','开局','完成','答对','答错','提示','示范','正确率','有效时长'],rows);
}
function funnel(){
  const groupData=group('funnel'),n=report.totals.sessions||0;
  return bars('游玩转化','按同一次访问中依次到达的步骤统计',n?stages.map((k,i)=>[k,groupData[i]?.sessions||0]):[],{scale:n,total:n,zero:true,fixed:true});
}
function gameRow(k,v){
  return [label(k),v.start||0,v.finish||0,rate(v.finish,v.start),attempts(v),rate(v.right,attempts(v)),v.hint||0,v.demo||0,dur(v.time)];
}
function overview(){
  const t=report.totals;
  const values=cards([
    ['访客 UV',fmt(t.uv),compare('uv','按浏览器估算去重')],
    ['浏览量 PV',fmt(t.view||0),compare('view','选科页和四科页面')],
    ['新增注册',fmt(t.signups||0),compare('signups','服务端确认成功')],
    ['开玩人数',fmt(t.players),compare('players','开局或实际提交')],
    ['开局次数',fmt(t.start||0),compare('start','含续玩和重开')],
    ['游戏完成率',pct(t.finish,t.start),fmt(t.finish||0)+' 次到达结算'],
    ['提交正确率',pct(t.right,attempts(t)),fmt(attempts(t))+' 次判题'],
    ['有效时长',time(t.time||0),fmt(t.timed||0)+' 次计时访问']
  ]);
  const subjects=['math','english','science','code'].map(k=>[k,group('subjects')[k]||{}]);
  const top=bars('四科热度','按开局次数排序',subjects.map(([k,v])=>[label(k),v.start||0]),{zero:true});
  const summary=table('subjects','四科表现','有效时长包含科目内选关时间',['科目','开局','完成','完成率','提交','正确率','提示','示范','有效时长'],subjects.map(([k,v])=>gameRow(k,v)),1);
  return live()+values+trend()+grid(top,funnel())+summary+daily();
}
function traffic(){
  const t=report.totals;
  return cards([
    ['访问次数',fmt(t.sessions||0),'30 分钟无活动或跨日另计'],
    ['新访客',fmt(t.new||0),'本浏览器首次访问'],
    ['回访访客',fmt(t.returning),'此前来过本网站'],
    ['单次浏览页数',fmt(ratio(t.view,t.sessions)),'浏览量 ÷ 访问次数'],
    ['注册成功',fmt(t.signups||0),'含导入进度 '+fmt(t.imports||0)+' 次'],
    ['注册转化率',pct(t.converted,t.visitorDays),'注册浏览器日 ÷ 访客日'],
    ['登录成功',fmt(t.logins||0),'不含注册后的自动登录'],
    ['注销账号',fmt(t.deletions||0),'当前保留 '+fmt(report.live.accounts)+' 个账号'],
    ['注册当天开玩',pct(t.convertedPlay,t.converted),'含注册前已开玩，共 '+fmt(t.convertedPlay||0)+' 个浏览器日'],
    ['访客日',fmt(t.visitorDays),'逐日去重后相加'],
    ['出现登录态',fmt(t.signed||0),'按访客日统计'],
    ['仅游客访问',fmt(t.guestOnly||0),'按访客日统计']
  ])+trend()+grid(
    simpleBars('访问来源','每次访问的第一个页面','sources','sessions'),
    simpleBars('入口页面','直接进入科目也计算在内','landing','sessions')
  )+table('sources','渠道效果','按访问计，上报未标明来源时归为直接或未知',['渠道','访问','开玩','开玩率','到达结算','跳出率'],
     entries('sources').map(([k,v])=>[label(k),v.sessions,v.playing,rate(v.playing,v.sessions),v.completeSessions,rate(v.bounce,v.ended,false)]),1)
   +grid(
     table('role','游客和账号','同一天先后使用两种身份会分别计入',['身份','访客日','玩家日','开局','完成','有效时长'],
       entries('roles').map(([k,v])=>[label(k),v.uv||0,v.players||0,v.start||0,v.finish||0,dur(v.time)])),
     bars('账号入口使用','打开面板次数与成功操作次数分别计数',[['打开登录',t.signin||0],['打开注册',t.join||0],['注册成功',t.signups||0],['登录成功',t.logins||0],['打开我的账号',t.profile||0]].map(([n,v])=>[n,v,'次']),{zero:true,fixed:true})
   )+daily();
}
function retention(){
  const days=report.trend.filter(x=>x.observed);
  const row=(v,k)=>v[k]==null?cell(v.new?'待观察':'—',null):cell(pct(v[k],v.new)+' ('+v[k]+')',ratio(v[k],v.new));
  const values=[1,7,30].map(lag=>{
    const k='d'+lag,mature=days.filter(x=>x[k]!=null),n=sum(mature,'new');
    return [lag===1?'次日留存':'第 '+lag+' 天留存',pct(sum(mature,k),n),n?'到期首访样本 '+fmt(n):'暂无到期样本'];
  });
  return cards([['首访浏览器',fmt(report.totals.new||0),'下方按首访日期分组'],...values])+
    table('cohorts','首访留存','在指定自然日再次到访的比例，括号内为回访数。仅统计已经结束的观察日。',['首次访问','首访浏览器','次日','第 7 天','第 30 天'],days.slice().reverse().map(v=>[v.date,v.new||0,row(v,'d1'),row(v,'d7'),row(v,'d30')]))+
    table('active','每天的访问与开玩','每个自然日按浏览器去重。清除本机数据、更换设备都会影响估算。',['日期','访客','首次','回访','玩家','开玩率','仅游客','出现登录态','注册转化'],
      days.slice().reverse().map(v=>[v.date,v.uv||0,v.new||0,(v.uv||0)-(v.new||0),v.players||0,rate(v.players,v.uv),v.guestOnly||0,v.signed||0,rate(v.converted,v.uv,false)]));
}
function select(k,title,choices){
  return '<select data-filter="'+k+'" aria-label="'+title+'"><option value="">全部'+title+'</option>'+choices.map(([v,t])=>'<option value="'+esc(v)+'" '+(filters[k]===String(v)?'selected':'')+'>'+esc(t)+'</option>').join('')+'</select>';
}
function games(){
  const s=filters.s,subjects=Object.keys(HarborTime.labels);
  const all=subjects.filter(k=>!s||s===k).flatMap(k=>Object.keys(HarborTime.labels[k]).filter(Boolean).map(m=>[k+'/'+m,(s?'':label(k)+' · ')+label(k+'/'+m)]));
  const pickD=s?Array.from({length:s==='code'?5:3},(_,i)=>[i,difficulty(s,i)]):[];
  const controls='<div class="filter">'+select('s','科目',subjects.map(k=>[k,label(k)]))+select('m','游戏',all)+
    select('g','年级',[0,1,2,3,4,5,6].map(g=>[g,grade(g)]))+(s?select('d','难度',pickD):'')+
    select('role','身份',[['guest','游客'],['member','已登录']])+
    '<input type="search" id="query" maxlength="40" aria-label="搜索知识点" placeholder="搜索知识点" value="'+esc(filters.q)+'"><button id="reset">重置</button></div>';
  const header=box('筛选游戏','选科后可以按该科难度筛选，搜索仅影响知识点表。',controls);
  const groups={game:new Map(),grade:new Map(),tier:new Map(),skill:new Map()},total={};
  function add(target,v){for(const [k,n] of Object.entries(v))target[k]=(target[k]||0)+n}
  function entry(bucket,key,v){
    if(!bucket.has(key))bucket.set(key,{});
    add(bucket.get(key),v);
  }
  for(const name of ['levels','topics'])for(const [key,v] of entries(name)){
    const [sub,m,g,d,role,...rest]=key.split('/'),game=sub+'/'+m;
    if(s&&s!==sub||filters.m&&filters.m!==game||filters.g&&filters.g!==g||filters.d&&filters.d!==d||filters.role&&filters.role!==role)continue;
    if(name==='topics'){
      const topic=rest.join('/');
      if(topic.toLowerCase().includes(filters.q.trim().toLowerCase()))entry(groups.skill,game+'/'+topic,v);
    }else{
      add(total,v);entry(groups.game,game,v);entry(groups.grade,g,v);entry(groups.tier,sub+'/'+d,v);
    }
  }
  const gameRows=[...groups.game].map(([k,v])=>[label(k.split('/')[0]),...gameRow(k,v),v.pause||0,v.solo||0,v.corrected||0,v.helped||0,v.shown||0]);
  const learn=[...groups.skill].map(([key,v])=>{
    const [sub,m,...parts]=key.split('/');
    return [parts.join('/'),label(sub),label(sub+'/'+m),attempts(v),v.wrong||0,rate(v.right,attempts(v)),v.solo||0,v.corrected||0,v.helped||0,v.shown||0,rate(v.solo,v.right)];
  });
  const weak=learn.filter(x=>x[3]>=5&&x[4]>0).sort((a,b)=>b[4]/b[3]-a[4]/a[3]||b[3]-a[3]).slice(0,8);
  const selection=[s&&label(s),filters.m&&label(filters.m),filters.g&&grade(filters.g),filters.d&&difficulty(s,filters.d),filters.role&&label(filters.role)].filter(Boolean).join(' / ');
  return header+cards([
    ['开局',fmt(total.start||0),fmt(groups.game.size)+' 款有记录的游戏'],
    ['完成率',pct(total.finish,total.start),fmt(total.finish||0)+' 次完成'],
    ['提交正确率',pct(total.right,attempts(total)),fmt(total.wrong||0)+' 次未通过'],
    ['独立完成占比',pct(total.solo,total.right),'独立完成 ÷ 成功提交']
  ],'游戏表现 '+(selection||'全部'))+
    table('games','小游戏排行','只列有活动的游戏。时长不含选关，开局含续玩。',['科目','游戏','开局','完成','完成率','提交','正确率','提示','示范','时长','暂停','独立','改对','提示后','示范后'],gameRows,2)+
    grid(table('grades','年级分布','按游戏所选年级统计',['年级','开局','完成','提交','正确率','时长'],[...groups.grade].sort().map(([g,v])=>[grade(g),v.start||0,v.finish||0,attempts(v),rate(v.right,attempts(v)),dur(v.time)])),
      table('tier','难度表现','信息竞赛有五档，其余科目各三档',['科目','难度','开局','完成率','提交','正确率'],[...groups.tier].sort().map(([k,v])=>{const [sub,d]=k.split('/');return [label(sub),difficulty(sub,d),v.start||0,rate(v.finish,v.start),attempts(v),rate(v.right,attempts(v))]})))+
    table('weak','容易卡住的知识点','至少 5 次提交且有错误的项目，按错误率取前 8 项。仅用来寻找改进线索。',['知识点','科目','游戏','提交','错误','错误率'],weak.map(r=>[...r.slice(0,5),rate(r[4],r[3],false)]))+
    table('skills','知识点明细','独立、改对、提示后、示范后为成功提交的四种情况。独立占比的分母是成功提交数。',['知识点','科目','游戏','提交','错误','正确率','独立','改对','提示后','示范后','独立占比'],learn,3);
}
function behavior(){
  const t=report.totals,slots=Array.from({length:24},(_,i)=>group('hours')[i]||{});
  const max=Math.max(1,...slots.map(v=>v.start||0));
  const heat='<div class="heat-scroll"><div class="heat">'+['上午','下午'].map((s,i)=>'<span>'+s+'</span>'+slots.slice(i*12,i*12+12).map((v,j)=>{
    const n=v.start||0;
    return '<div>'+(i*12+j)+'时<b style="display:block;background:rgba(0,122,118,'+(.045+.93*n/max)+');color:'+(n/max>.53?'white':'#17475c')+'">'+fmt(n)+'</b></div>';
  }).join('')).join('')+'</div></div>';
  const pathRows=k=>entries(k).map(([key,v])=>[...key.split('>').map(label),v.visits]);
  return cards([
    ['开玩率',pct(t.playing,t.sessions),'开玩访问 ÷ 全部访问'],
    ['玩家人均时长',time(ratio(t.playerTime,t.players)),'玩家开玩当天的有效时长'],
    ['单次有效时长',time(ratio(t.time,t.timed)),'仅计有游玩时间的访问'],
    ['跳出率',pct(t.bounce,t.ended),'只看一页且未开玩的已结束访问'],
    ['访问后完成一局',pct(t.completeSessions,t.sessions),'按访问流程到达结算'],
    ['触发休息',fmt(t.break||0),'打开休息设置 '+fmt(t.settings||0)+' 次'],
    ['手动或系统暂停',fmt(t.pause||0),'恢复游戏 '+fmt(t.resume||0)+' 次'],
    ['查看成长记录',fmt(t.record||0),'打开个人报告的次数']
  ])+grid(funnel(),bars('访问结束时的进度','只计算已经结束的访问',entries('drop').map(([k,v])=>[stages[k],v.sessions])))+
  box('开局时段','北京时间，数字为各小时累计开局次数',heat)+
  grid(table('paths','页面流向','同一次访问中相邻页面的切换',['来源','去向','次数'],pathRows('paths'),2),
    simpleBars('离开前的页面','30 分钟无活动或跨日记作访问结束','exits','sessions'))+
  grid(table('steps','常见操作路径','相邻关键步骤，同一操作连续发生只计一次跳转',['操作前','操作后','次数'],pathRows('steps'),2),
    bars('单次游玩时长','仅计算有计时时长的访问',Object.entries({'1':'不足 1 分钟','5':'1 至 5 分钟','15':'5 至 15 分钟','30':'15 至 30 分钟','60':'30 至 60 分钟',more:'60 分钟以上'}).map(([k,n])=>[n,group('duration')[k]?.sessions||0]),{fixed:true,zero:true}))+
  grid(simpleBars('最后一步操作','已结束访问的最后一个关键步骤','lastStep','sessions'),
    table('hours','分时明细','每小时汇总，时长跨小时会分段计算',['时段','浏览量','开局','判题','完成','时长'],slots.map((v,i)=>[String(i).padStart(2,'0')+' 时',v.view||0,v.start||0,attempts(v),v.finish||0,dur(v.time)])));
}
function devices(){
  const t=report.totals,problems=['scriptError','promiseError','fileError','imageError','audioError','apiError'];
  const slow=(group('speed').slow?.load||0)+(group('speed').verySlow?.load||0);
  const titles=['脚本','异步','文件','图片','音频','账号服务'];
  return cards([
    ['平均加载耗时',t.load?fmt(t.loadMs/t.load/1000)+' 秒':'—',fmt(t.load||0)+' 次加载完成'],
    ['加载 ≥ 3 秒',pct(slow,t.load),fmt(slow)+' 次较慢加载'],
    ['异常次数',fmt(problems.reduce((n,k)=>n+(t[k]||0),0)),'仅计浏览器能捕获的异常'],
    ['受影响比例',pct(t.affected,t.visitorDays),fmt(t.affected||0)+' 个访客日']
  ])+grid(simpleBars('设备类别','按浏览量','devices','view'),simpleBars('操作系统','按浏览量','systems','view'))+
  grid(simpleBars('浏览器','按浏览量','browsers','view'),simpleBars('页面宽度','首次显示时的 CSS 像素分档','widths','view'))+
  grid(simpleBars('页面加载','从导航开始到浏览器 load 事件','speed','load'),table('speed','各页体验','加载统计不含未完成加载的页面',['页面','浏览','加载完成','平均耗时','异常访客日'],entries('subjects').map(([k,v])=>[label(k),v.view||0,v.load||0,cell(v.load?fmt(v.loadMs/v.load/1000)+' 秒':'—',ratio(v.loadMs,v.load)),group('problems')[k]?.affected||0])))+
  table('problems','异常分布','按类别计数，不采集错误正文、网址或具体设备型号。',['页面',...titles],entries('problems').map(([k,v])=>[label(k),...problems.map(p=>v[p]||0)]));
}
function guide(){
  const items=[
    ['统计范围','北京时间 '+stamp(report.started)+' 起启用。只计选科首页及四科主页面，管理页和素材请求不计入浏览量。启用当天从开始时间起计，今天持续更新。报表可查看最近 180 个自然日。'],
    ['访客与浏览量','浏览量按页面打开或缓存恢复计数。同一浏览器当日使用一个随机标记。跨天根据本机上次访问距今天数估算区间去重，清除存储、换设备或网络中断会产生偏差。新访客指本浏览器首访，回访指本期内来过且本期前已来过。'],
    ['活跃与访问','开局或实际提交判题即算玩家，日活、7 日和 30 日活跃按截至今天的滚动区间估算。「近 5 分钟」是今天最近 5 分钟有统计事件的浏览器数。30 分钟无活动或跨日后另算一次访问。今日实时数字不随日期筛选改变。'],
    ['注册与转化','注册、登录和注销只计服务器成功操作，未验证手机归属。账号注销后现有总数减少，历史计数保留。注册转化率按当日访问且注册成功的浏览器数除以当日访客数，多天使用两者分日求和后的比例。已关闭统计的成功注册仍计入注册总数。'],
    ['按日去重','访客日是按天去重后的访客数之和，同一浏览器来三天记三个访客日。玩家日按同样方法计算。游客和登录身份按服务器收到统计时的登录状态区分，不将账号与匿名标记绑定。'],
    ['留存','以首次访问日为起点，计算次日、第 7 日和第 30 日当天再次访问的比例。只汇总观察日已结束且首访数大于零的日期，按首访人数加权。'],
    ['开局与完成','新开、重开和从存档进入会计为开局。数学、英语、信息竞赛按收到完成信号计，科学普通游戏按一趟计，跨岛航线按每一站计。完成率为本期完成数除以开局数。跨天操作或中断上报可能让两者不配对。'],
    ['判题与知识点','正确率按成功提交除以所有成功和错误提交计算，重复尝试和示范后成功也包含在内。独立完成占比看成功中没有错误且没有使用提示或示范的比例。两者都不能直接解释为知识掌握程度。低于 5 次的比率不标色。'],
    ['有效时长','以成长记录计时器为准，包含科目内选关，排除总首页、暂停、切到后台、休息和 90 秒无操作后的时间。同一浏览器重叠片段取并集。游戏明细仅统计有具体游戏标记的时长。'],
    ['来源与设备','仅记录来源类别、设备大类、系统、浏览器和宽度区间。分享链接可用 ?utm_source=qr、wechat、share、school、search 或 social 标注来源。未提供来源的信息可能归入直接或未知。'],
    ['数据保护','服务器只短期保留当天和前一天的统计事件，随后合并为按日统计并删除随机标记。不上传输入内容、具体答案、完整来源网址或错误正文。首页「隐私」可关闭统计，启用浏览器禁止跟踪或全局隐私控制也会停用。'],
    ['数据边界','统计为第一方浏览器上报，会排除可识别的自动化访问，无法覆盖拦截脚本、未联网或强制关页的全部事件。按“刷新”获取最新汇总，自动刷新每分钟一次。导出仅含当前页的汇总表。']
  ];
  return box('统计口径与数据范围','', '<dl>'+items.map(([t,v])=>'<div><dt>'+esc(t)+'</dt><dd>'+esc(v)+'</dd></div>').join('')+'</dl>');
}
function render(){
  parts=[];tables={};
  $('#title').textContent=pages[tab];
  $('#stamp').textContent=stamp(report.now)+' 更新 · 北京时间';
  $('#dates').textContent=report.start+' 至 '+report.end+'  ▾';
  $('#since').textContent=tab==='guide'?'':report.end<report.first?'所选时段尚未采集。请切换到 '+report.first+' 或之后。':
    report.start<=report.startedDate?'统计从 '+stamp(report.started).slice(0,16)+' 开始，之前的时段没有数据。':'';
  $$('.quick button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.span===span)));
  $$('nav button').forEach(b=>{if(b.dataset.tab===tab)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
  $('.ranges').hidden=tab==='guide';
  $('#export').hidden=tab==='guide'||report.end<report.first;
  $('#content').innerHTML=tab!=='guide'&&report.end<report.first?empty('该日期范围没有可用的历史记录'):{overview,traffic,retention,games,behavior,devices,guide}[tab]();
  draw();
}
function download(){
  if(!report||!parts.length)return;
  const quote=v=>{
    let s=String(v??'');
    if(/^[\s]*[=+@-]/.test(s))s="'"+s;
    return '"'+s.replaceAll('"','""')+'"';
  };
  const lines=[['研象科学园',pages[tab],report.start,report.end,'北京时间',stamp(report.now)],['启用时间',stamp(report.started)],[]];
  for(const [name,cols,rows] of parts)lines.push([name],cols,...rows,[]);
  const blob=new Blob(['\uFEFF',lines.map(r=>r.map(quote).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'});
  const link=document.createElement('a');
  link.href=URL.createObjectURL(blob);link.download='研象科学园-'+pages[tab]+'-'+report.start+'-'+report.end+'.csv';
  link.click();setTimeout(()=>URL.revokeObjectURL(link.href),3000);
}
async function api(op,data={}){
  const ac=new AbortController(),timer=setTimeout(()=>ac.abort(),20000);
  try{
    const res=await fetch('/api/admin',{cache:'no-store',credentials:'same-origin',method:'POST',
      headers:{'Content-Type':'application/json','X-Harbor':'1'},body:JSON.stringify({op,...data}),signal:ac.signal});
    const v=await res.json();
    if(!res.ok)throw Error(v.error||'unavailable');
    return v;
  }finally{clearTimeout(timer)}
}
const explain=e=>({denied:'管理密钥不正确或会话已过期',disabled:'当前未配置管理员密钥',wait:'请求较多，请稍后重试',dates:'请选择近 180 天内的日期，跨度最多 90 天'}[e.message]||'暂时无法获取统计，请检查网络后重试');
let expiry;
function lock(message=''){
  clearTimeout(expiry);
  epoch++;report=null;parts=[];tables={};
  $('#gate').hidden=false;$('#shell').hidden=true;$('#content').replaceChildren();
  $('#error').textContent=message;
  $('#login button').disabled=false;$('#login button').textContent='进入后台';$('#secret').value='';
  $('#auto').checked=false;$('#range').close();
}
function bounds(n,today){
  const end=n===0?shift(today,-1):today;
  return {start:shift(end,1-(n||1)),end};
}
async function load(range={},next=span,initial=false){
  if(working)return;
  const id=epoch;
  working=true;
  $('#refresh').disabled=$('#export').disabled=true;
  $('#content').classList.add('busy');
  try{
    let data=await api('report',range);
    if(next!==null&&data.end!==bounds(next,data.today).end)data=await api('report',bounds(next,data.today));
    if(id!==epoch)return;
    report=data;report.startedDate=stamp(report.started).slice(0,10);span=next;
    clearTimeout(expiry);
    expiry=setTimeout(()=>lock('会话已到期，请重新登录'),Math.max(0,data.expires-data.now));
    $('#notice').hidden=true;$('#shell').hidden=false;$('#gate').hidden=true;
    render();
  }catch(e){
    if(id!==epoch)return;
    if(!report||e.message==='denied')lock(initial&&e.message==='denied'?'':explain(e));
    else{$('#notice').textContent=explain(e)+'。下方保留上次成功获取的报表。';$('#notice').hidden=false}
  }finally{
    working=false;$('#refresh').disabled=$('#export').disabled=false;$('#content').classList.remove('busy');
  }
}
function refresh(){if(report)return load(span===null?{start:report.start,end:report.end}:bounds(span,report.today))}
$('#login').onsubmit=async e=>{
  e.preventDefault();
  if(working)return;
  const key=$('#secret').value.trim();
  $('#login button').disabled=true;$('#error').textContent='';$('#secret').value='';
  try{await api('login',{key});await load({},7)}
  catch(err){lock(explain(err))}
};
$('#logout').onclick=async()=>{
  lock('正在退出…');$('#login button').disabled=true;
  try{await api('logout');lock();exits?.postMessage('exit')}
  catch{lock('退出请求未确认，请重试或清除本站 Cookie')}
};
const exits=window.BroadcastChannel?new BroadcastChannel('island-stats-exit'):null;
if(exits)exits.onmessage=()=>lock();
const shortTabs=['总览','访问','留存','游戏','行为','设备','说明'];
$('nav').innerHTML=Object.entries(pages).map(([k,n],i)=>'<button data-tab="'+k+'" aria-label="'+n+'">'+icon(k)+'<span>'+n+'</span><span class="compact">'+shortTabs[i]+'</span></button>').join('');
$('#refresh').insertAdjacentHTML('afterbegin',icon('refresh'));$('#export').insertAdjacentHTML('afterbegin',icon('download'));
$('#refresh').onclick=refresh;$('#export').onclick=download;
$('#dates').onclick=()=>{
  for(const k of ['start','end']){
    const input=$('#'+k);input.min=report.earliest;input.max=report.today;input.value=report[k];
  }
  $('#range .warn').textContent='';$('#range').showModal();
};
$('#cancel').onclick=()=>$('#range').close();
$('#custom').onsubmit=e=>{
  e.preventDefault();
  const start=$('#start').value,end=$('#end').value;
  if(start>end||(Date.parse(end)-Date.parse(start))/DAY>=90){$('#range .warn').textContent='请检查日期顺序，跨度最多 90 天';return}
  $('#range').close();load({start,end},null);
};
$('#shell').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b||!report)return;
  const a=b.dataset;
  if(a.tab){
    tab=a.tab;render();b.scrollIntoView({block:'nearest',inline:'nearest'});window.scrollTo(0,0);
  }else if(a.span!==undefined){
    load(bounds(+a.span,report.today),+a.span);
  }else if(a.series){
    seriesKey=a.series;$$('[data-series]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));draw();
  }else if(a.sort){
    const id=a.sort,table=$('#t-'+id);
    const [col,dir]=orders[id]||[tables[id].defaultIndex,-1];
    orders[id]=[+a.i,col===+a.i?-dir:-1];table.innerHTML=renderTable(id);table.scrollTop=0;
    table.querySelector('[data-i="'+a.i+'"]').focus({preventScroll:true});
  }else if(b.id==='reset'){
    for(const k of Object.keys(filters))filters[k]='';render();
  }
});
$('#content').addEventListener('change',e=>{
  const k=e.target.dataset.filter;if(!k)return;
  filters[k]=e.target.value;
  if(k==='s'){filters.m='';filters.d=''}
  render();
  $('[data-filter="'+k+'"]').focus({preventScroll:true});
});
let debounce;
$('#content').addEventListener('input',e=>{
  if(e.target.id!=='query')return;
  filters.q=e.target.value;clearTimeout(debounce);
  debounce=setTimeout(()=>{
    if(!report||tab!=='games')return;
    const old=$('#query'),pos=old.selectionStart,focus=old===document.activeElement;
    render();if(focus){$('#query').focus({preventScroll:true});$('#query').setSelectionRange(pos,pos)}
  },260);
});
addEventListener('resize',draw);
addEventListener('pagehide',()=>lock());
addEventListener('pageshow',e=>{if(e.persisted)load({},7,true)});
setInterval(()=>{if(!document.hidden&&$('#auto').checked&&!$('#range').open&&document.activeElement?.id!=='query')refresh()},60000);
load({},7,true);
})();
