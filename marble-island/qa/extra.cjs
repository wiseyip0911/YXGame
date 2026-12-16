'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'../dist'),out=path.resolve(__dirname,'extra-screens');
for(const file of ['fish-math','bay-core','bay-buoy','bay-reef','bay-dock','bay-radio','bay-extra'])require(path.join(root,file));
const modes=['clock','shop','craft','compass','pearl'];
const configs=[],samples=new Map();
const report={modes:Object.keys(Bay.modes).length,skills:new Set(),plans:0,skillConfigs:0,additions:{},cases:0,rounds:0,alternateSolutions:0,taps:0,screens:[],geometry:[],errors:[]};
for(const m of Object.keys(Bay.modes)){
  const keys=new Set();
  let n=0;
  for(let g=1;g<=6;g++)for(let d=0;d<3;d++){
    const ids=m==='fish'?['add','sub','mul','div'].slice(0,g===1?2:4):Bay.skills(m,g,d);
    report.plans++;
    for(const id of ids){
      n++;
      report.skillConfigs++;
      report.skills.add(id);keys.add(id);
      if(!modes.includes(m))continue;
      const tuple=[m,g,d,id];
      configs.push(tuple);
      samples.set(id,tuple);
    }
  }
  if(modes.includes(m))report.additions[m]={skills:[...keys],skillConfigs:n};
}
report.skills=report.skills.size;
function solve(q){
  const h=Bay.handlers[q.mode],b=h.solution(q);
  switch(q.mode){
    case 'clock':{
      const keys=[];
      let diff=(q.answer-q.source+q.cycle*1.5)%q.cycle-q.cycle/2;
      for(const {delta:d} of q.actions.filter(x=>x.delta>0)){
        const n=Math.round(diff/d);
        keys.push(...Array(Math.abs(n)).fill((n<0?'m':'p')+d));
        diff-=n*d;
      }
      return keys;
    }
    case 'shop':return b.flatMap((v,i)=>Array(v).fill('p'+i));
    case 'craft':return b.map((v,i)=>(q.id==='group'&&i===1?'group':'set')+v);
    case 'compass':return ['p'+q.answer];
    case 'pearl':return q.chain?b.map(v=>'add'+v):b.flatMap((v,i)=>v?['bead'+i]:[]);
  }
}
function check(q,h,b){
  const alternate=v=>{assert(h.valid(q,v));assert(h.judge(q,v).ok);if(String(v)!==String(b))report.alternateSolutions++};
  const {id,source:s,answer:a}=q;
  if(q.mode==='clock'){
    const t=q.prompt.match(/\d+/g).map(Number);
    const time=['hour','minute'].includes(id)?60*t[0]+(t[1]||0):id==='convert'?t[0]:s+t[0]*(id==='reverse'?-1:1);
    assert.equal((time+q.cycle)%q.cycle,a);
  }
  if(q.mode==='shop'){
    const value=b.reduce((sum,n,i)=>sum+n*q.coins[i],0);
    assert.equal(value,q.total);
    if(id==='price')assert.equal(value,q.price);
    if(id==='discount')assert.equal(value*10,q.price*q.deal);
    if(id==='saving')assert.equal(value,q.deal-(q.deal>=q.price?q.extra:0));
    if(id==='bundle')assert.equal(value,q.price*q.count);
    if(id==='bill')assert.equal(value,q.price+q.extra);
    for(let i=1;i<4;i++){
      const v=b.slice(),k=q.coins[i]/q.coins[0];
      if(v[i]&&v[0]+k<=12){v[i]--;v[0]+=k;alternate(v);break}
    }
  }
  if(['bond','factor','chance'].includes(id))alternate(b.slice().reverse());
  if(q.mode==='craft'){
    const op=[(x,y)=>x+y,(x,y)=>x-y,(x,y)=>x*y,(x,y)=>x/y];
    let result;
    if(id==='bond')result=b[0]+b[1];
    if(id==='factor')result=b[0]*b[1];
    if(id==='sign')result=b.length===1?op[b[0]](q.a,q.c):op[b[1]](op[b[0]](q.a,q.c),q.e);
    if(id==='group')result=b[1]?op[b[0]](q.a,q.c*q.e):op[b[0]](q.a,q.c)*q.e;
    if(id==='precedence'){
      assert.equal(b.filter(n=>n>1).length,1);
      result=b[1]>1?op[b[0]](q.a,op[b[1]](q.c,q.e)):op[b[1]](op[b[0]](q.a,q.c),q.e);
    }
    if(id==='equiv')assert.deepEqual(b,[q.a*q.e,q.c*q.e]);
    else if(id==='reduce'){
      assert.equal(q.a*b[1],q.c*b[0]);
      for(let f=2;f<=b[0];f++)assert(b[0]%f||b[1]%f);
    }else assert.equal(result,q.target);
  }
  if(id==='locate'||id==='vector'){
    const [x,y]=q.prompt.match(/-?\d+/g).map(Number);
    assert.equal(a,(y/q.scale-q.zero)*q.n+x/q.scale-q.zero);
  }
  if(id==='shift'||id==='path'){
    let p=s;
    for(const [,arrow,n] of q.prompt.matchAll(/([←→↑↓])(\d+)/g)){
      p+=Number(n)*({'←':-1,'→':1,'↑':q.n,'↓':-q.n})[arrow];
      assert(p>=0&&p<q.n*q.n);
    }
    assert.equal(p,a);
  }
  if(id==='mapscale'){
    const distance=Number(q.prompt.match(/\d+/)[0]),scale=Number(q.caption.match(/\d+/)[0]);
    assert.equal(s+distance/scale*({东:1,西:-1,南:-q.n,北:q.n})[q.prompt[1]],a);
  }
  if(id==='rotate'){
    const xy=p=>[p%5-2,Math.floor(p/5)-2], [x,y]=xy(s);
    assert.deepEqual(xy(a),(q.rotation===1?[y,-x]:q.rotation===-1?[-y,x]:[-x,-y]).map(v=>v||0));
  }
  if(id==='repeat'){
    const step=Number(q.prompt.match(/\d+/)[0]);
    assert(q.holes.every(i=>i>=step&&q.values[i]===q.values[i%step]));
  }
  if(id==='missing'||id==='step'){
    const k=id==='step'?1:2;
    for(let i=2*k;i<8;i++)assert.equal(q.values[i]+q.values[i-2*k],2*q.values[i-k]);
    assert.deepEqual(a,q.holes.map(i=>q.values[i]));
  }
  if(id==='chance'){
    const [n,k]=q.prompt.match(/\d+/g).map(Number);
    assert.equal(b.filter(Boolean).length*k,b.length*n);
  }
  if(id==='common'||id==='multiple'){
    const pred=id==='multiple'?n=>!(n%q.a):q.prompt.includes('公倍')?n=>!(n%q.a||n%q.c):n=>!(q.a%n||q.c%n);
    assert.deepEqual(q.values.map(v=>+pred(v)),a);
  }
}
function rules(){
  for(const [m,g,d,id] of configs){
    const h=Bay.handlers[m];
    for(let i=0;i<250;i++){
      const seed=i*1234567,q=Bay.task(m,g,d,id,seed),b=h.initial(q),ans=h.solution(q);
      try{
        assert(h.valid(q,b)&&!h.judge(q,b).ok);
        assert(!h.valid(q,[-2])&&!h.valid(q,[9999999]));
        assert(h.valid(q,ans)&&h.judge(q,ans).ok);
        const moves=solve(q);
        const played=moves.reduce((prev,key)=>{
          const next=h.move(q,prev,key);
          assert(h.valid(q,next));return next;
        },b);
        assert.deepEqual(played,ans);
        assert(h.render(q,ans,true).includes('mx-play'));
        check(q,h,ans);report.cases++;
      }catch(e){console.error(q);throw e}
    }
  }
  for(const m of modes)for(let g=1;g<=6;g++)for(let d=0;d<3;d++)for(let seed=0;seed<120;seed++){
    const cards=Bay.deck(m,g,d,seed);
    const keys=cards.map(c=>Bay.task(m,g,d,...c).key);
    assert.equal(new Set(keys).size,4);
    report.rounds++;
  }
  assert.equal(report.skills,66);assert.equal(report.plans,180);assert.equal(report.skillConfigs,468);
}
async function live(){
  fs.mkdirSync(out,{recursive:true});
  const {chromium}=require('./playwright.cjs');
  const browser=await chromium.launch({channel:'msedge',headless:true});
  try{
    const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:320,height:480},reducedMotion:'reduce'});
    p.on('pageerror',e=>report.errors.push(e.message));
    p.setDefaultTimeout(7000);
    await p.route('**/*',route=>{
      const f=path.resolve(root,new URL(route.request().url()).pathname.slice(1)||'index.html');
      if(!f.startsWith(root+path.sep)||!fs.existsSync(f))return route.fulfill({status:404,body:''});
      return route.fulfill({path:f});
    });
    const shot=async id=>{
      const file=id+'-'+p.viewportSize().width+'.png';
      await p.screenshot({path:path.join(out,file),animations:'disabled'});
      report.screens.push(file);
    };
    const tap=async selector=>{await p.locator(selector).first().tap();report.taps++};
    const key=k=>tap('[data-b="extra"][data-val="'+k+'"]');
    const read=m=>p.evaluate(m=>BaySave.read(m),m);
    const open=async (m,g,d,id,seed=23705342)=>{
      await p.evaluate(([m,g,d,id,seed])=>{
        const r=BaySave.start(m,g,d,[id]);
        r.cards[0]=[id,seed];r.board=Bay.handlers[m].initial(BaySave.current(r));BaySave.save(r);
        BayUI.mount(m,g,d);
      },[m,g,d,id,seed]);
      await p.waitForSelector('.mx-play');
    };
    try{
      const oldEvidence={v:2,skills:{marks:[9,1,'unit']},seen:{buoy:[1234,3]},at:7654321};
      await p.context().addCookies([{name:'bay_evidence_1_0',value:Buffer.from(JSON.stringify(oldEvidence)).toString('base64'),domain:'math.test',path:'/save-grade-1.html'}]);
      await p.goto('http://math.test/#bay/6/2');
      await p.waitForSelector('.island-card');
      report.oldEvidence=await p.evaluate(()=>{
        const cookie=i=>document.querySelector('[data-save-shelf="'+i+'"]').contentDocument.cookie;
        return {counts:BaySave.loadBook(1,0).skills.marks,moved:cookie(8).includes('bay_evidence_1_0=')&&!cookie(1).includes('bay_evidence_1_0=')};
      });
      assert.deepEqual(report.oldEvidence,{counts:[9,1,0,0,0,0,'unit'],moved:true});
      assert.equal(await p.locator('.island-card').count(),10);
      report.menu=[];
      for(const view of [[320,480],[360,540],[320,568],[360,640],[375,667],[390,844],[412,915],[430,932],[393,852,59,34],[375,635,20,34],[393,710,47,34],[1280,760]]){
        const [width,height]=view;await p.setViewportSize({width,height});
        const gap=await p.evaluate(([w,h,t=0,b=0])=>{
          document.documentElement.style.setProperty('--safe-t',t+'px');
          document.documentElement.style.setProperty('--safe-b',b+'px');
          return Math.floor(h-b-Array.from(document.querySelectorAll('.island-card')).at(-1).getBoundingClientRect().bottom);
        },view);
        report.menu.push({view,gap});if(gap<0)report.geometry.push({view,gap});
      }
      console.log('last card margins',report.menu.map(f=>f.gap));
      for(const [width,height] of [[320,480],[375,667],[390,844]]){
        await p.setViewportSize({width,height});
        await p.reload();
        await p.waitForSelector('.island-card');
        await shot('menu');
        const checks=await p.evaluate(configs=>{
          const problems=[];
          for(const [m,g,d,id] of configs){
            if(document.querySelector('.station-shell')?.dataset.mode!==m)BayUI.mount(m,g,d);
            const h=Bay.handlers[m],board=document.getElementById('bay-board');
            const q=Bay.task(m,g,d,id,7654321+g+d);
            document.querySelector('.station-title h1').textContent=q.prompt;
            for(const b of [h.initial(q),h.solution(q)]){
              board.innerHTML=h.render(q,b,false);
              const bounds=board.getBoundingClientRect();
              const bad=new Set();
              for(const el of board.querySelectorAll('button,.mx-note,.mx-pair,.mx-ticket,.mx-expr,.mx-watch,.mx-face')){
                const r=el.getBoundingClientRect();
                if(r.left<bounds.left-1||r.right>bounds.right+1||r.top<bounds.top-1||r.bottom>bounds.bottom+1||el.scrollWidth>el.clientWidth+3||r.height<1)bad.add(el.className);
              }
              const submit=document.querySelector('[data-b=submit]')?.getBoundingClientRect();
              if(submit?.bottom>innerHeight+1)bad.add('submit:'+Math.round(submit.bottom));
              if(bad.size)problems.push({m,id,g,d,width:innerWidth,bad:[...bad]});
            }
          }
          return problems;
        },configs);
        report.geometry.push(...checks);
        console.log('geometry',width,checks.length,[...new Set(checks.flatMap(x=>x.bad))]);
        for(const id of ['daytime','saving','group','precedence','equiv','rotate','repeat','chance','common']){
          await open(...samples.get(id));await shot(id);
        }
      }
      await p.setViewportSize({width:320,height:480});
      for(const [id,tuple] of samples){
        const [m,g,d]=tuple;
        await open(...tuple);
        const r=await read(m),q=Bay.task(m,g,d,...r.cards[0]);
        for(const k of solve(q))await key(k);
        assert.deepEqual((await read(m)).board,Bay.handlers[m].solution(q),id);
        await tap('[data-b="submit"]');
        assert.equal((await read(m)).phase,'won',id);
        if(['minute','discount','reduce','missing','shift'].includes(id))await shot(id+'-won');
      }
      console.log('32 focused skills won',report.taps);
      await p.reload();
      await p.waitForSelector('.island-card');
      for(const m of modes){
        await p.evaluate(m=>{BaySave.start(m,6,2)},m);
        await tap('[data-act="choose-game"][data-mode="'+m+'"]');
        await p.waitForSelector('.mx-play');
        const first=await read(m);
        for(let i=0;i<first.cards.length;i++){
          const r=await read(m),q=Bay.task(m,r.g,r.d,...r.cards[r.i]),moves=solve(q);
          if(i===0){
            await tap('[data-b=hint]');
            await key(moves.shift());
            const prior=await read(m);
            await p.reload();
            await p.waitForSelector('.mx-play');
            assert.deepEqual((await read(m)).board,prior.board);
          }
          for(const k of moves)await key(k);
          await tap('[data-b=submit]');
          assert.equal((await read(m)).phase,'won');
          await p.waitForTimeout(300);
          await tap('[data-b=next]');
        }
        await p.waitForSelector('.station-results');
        assert.equal((await read(m)).phase,'end');
        await tap('[data-b=practice]');
        assert.equal((await read(m)).cards.length,2);
        await tap('.back-bay');await p.waitForSelector('.island-card');
      }
      await open('compass',1,0,'locate');
      const c=await read('compass'),sol=Bay.task('compass',1,0,...c.cards[0]).answer;
      for(const d of [1,2]){await key('p'+(sol+d)%16);await tap('[data-b=submit]')}
      await tap('[data-b=demo]');
      assert.equal((await read('compass')).phase,'demo');
      await open('clock',1,0,'hour');
      const f=await p.locator('.mx-face').boundingBox();
      const cdp=await p.context().newCDPSession(p);
      for(let n=0;n<=10;n++){
        const a=n*Math.PI/20;
        await cdp.send('Input.dispatchTouchEvent',{type:n===0?'touchStart':'touchMove',touchPoints:[{x:f.x+f.width*(.5+.4*Math.sin(a)),y:f.y+f.height*(.5-.4*Math.cos(a))}]});
      }
      await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
      assert.equal((await read('clock')).board[0],180);
      await key('p60');assert.equal((await read('clock')).board[0],240);
      report.shelf=await p.evaluate(()=>{
        for(const [m,h] of Object.entries(Bay.handlers)){
          const r=BaySave.start(m,6,2);
          while(r.phase!=='end'){
            r.board=h.solution(BaySave.current(r));r.lastTry=JSON.stringify(r.board);r.diag='relation';r.errors=12;
            BaySave.finish(r);BaySave.next(r);
          }
        }
        for(let g=1;g<=6;g++)for(let d=0;d<3;d++){
          const skills={},seen={};
          for(const m of Object.keys(Bay.modes)){
            seen[m]=[4321581214,3];
            for(const id of m==='fish'?['add','sub','mul','div']:Bay.skills(m,g,d))skills[id]=[12,12,12,12,0,120,'direction'];
          }
          FishSave.writeData('bay_evidence_'+g+'_'+d,{v:2,seen,skills});
          const run=FishSave.fresh(g,d,-1);
          run.hits=run.deck.map(q=>[q[4]===FishMath.value(q)?1:0,3432]);
          FishSave.sync(run);
        }
        const info=[...document.querySelectorAll('[data-save-shelf]')].map(f=>f.contentDocument.cookie.length);
        localStorage.clear();return info;
      });
      await p.reload();await p.waitForSelector('.island-card');
      for(const m of Object.keys(Bay.handlers))assert.equal((await read(m))?.phase,'end',m);
      report.records=await p.evaluate(()=>{
        const counts=[...document.querySelectorAll('[data-save-shelf]')].map(f=>f.contentDocument.cookie.split(/; */));
        return {max:Math.max(...counts.flat().map(v=>v.length)),counts:counts.map(c=>c.length)};
      });
      for(const x of report.records.counts.slice(8))assert.equal(x,3);
      assert.equal(report.shelf.length,14);
      assert(report.records.max<4000);
      assert(Math.max(...report.shelf)<7800);
      assert(!report.errors.length);
    }catch(e){
      console.log('URL',p.url(),report.errors,report.shelf);await shot('problem');throw e;
    }
  }finally{await browser.close()}
}
(async()=>{
  const browser=process.argv.includes('--live');
  if(!process.argv.includes('--only-browser'))rules();
  try{if(browser)await live()}
  finally{
    fs.writeFileSync(path.join(__dirname,browser?'extra-report.json':'extra-rules.json'),JSON.stringify(report,null,2));
    console.log({...report,screens:report.screens.length,geometry:report.geometry.length});
  }
  assert(!report.geometry.length);
})().catch(e=>{console.error(e);process.exitCode=1});
