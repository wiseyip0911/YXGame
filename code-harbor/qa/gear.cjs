'use strict';
const path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict');
const dir=path.resolve(__dirname,'../dist');
require('../dist/core.js');require('../dist/gear.js');
const games=CodeBay.games,ids=Object.keys(games);
assert.equal(ids.length,10);
const results={base:0,variants:0,unique:{},rendered:0,layout:[]};
function verify(id,d,n,s){
  const q=CodeBay.make(id,d,n,s?s*1234567+13*n+101*d:undefined,s>0),game=games[id];
  const {keys,state}=CodeBay.verify(q);
  const initial=game.html(q,q.start);
  if(!s){
    for(const [key,max] of Object.entries({goal:16,tip:22,hint:34,idea:34}))assert(q[key].length<=max,q[key]);
    const frames=game.frames?.(q,state)||[];
    assert(frames.length<=16);
    for(const b of frames)assert(!game.html(q,b).includes('undefined'));
  }
  if(!s||s<4){
    let b=CodeBay.copy(q.start);
    for(const k of keys){
      const html=game.html(q,b),active=[...html.matchAll(/<button\b[^>]*>/g)].map(m=>m[0]).filter(tag=>tag.includes('data-v="'+k+'"')&&!tag.includes('disabled'));
      assert.equal(active.length,1,[id,d,n,k]);
      b=CodeBay.step(q,b,k);
    }
    assert.deepEqual(state,b);
    if(id==='deduce'){
      let found=0;
      const m=q.palette.length;
      for(let i=0;i<m**q.answer.length;i++){
        const code=i.toString(m).padStart(q.answer.length,'0').split('').map(Number);
        if(game.judge(q,{code}).ok)found++;
      }
      assert.equal(found,1);
    }
  }
  return q.goal+initial;
}
for(const id of ids){
  const variants=new Set(),base=new Set();
  for(let d=0;d<5;d++)for(let n=0;n<4;n++){
    base.add(verify(id,d,n,0));results.base++;
    for(let s=1;s<=30;s++){variants.add(verify(id,d,n,s));results.variants++}
  }
  results.unique[id]=[base.size,variants.size];
}
console.log(results);
async function layout(){
  const {chromium}=require('../../science-harbor/qa/playwright.cjs');
  const browser=await chromium.launch({channel:'msedge',headless:true});
  try{
    const p=await browser.newPage({hasTouch:true,isMobile:true,viewport:{width:1816,height:1700}});
    await p.setContent('<meta name="viewport" content="width=device-width, initial-scale=1"><main class="ge-qa"></main>');
    for(const file of ['bay.css','gear.css'])await p.addStyleTag({path:path.join(dir,file)});
    await p.addStyleTag({content:'body {display:block;overflow:auto} main.ge-qa {display:grid;grid-template-columns:repeat(4,max-content);gap:6px;width:max-content;height:auto;max-height:none} .ge-qa * {animation:none!important;transition:none!important}'});
    for(const file of ['core.js','gear.js'])await p.addScriptTag({path:path.join(dir,file)});
    for(const [w,h] of [[285,210],[360,320],[442,550]]){
      const data=await p.evaluate(({ids,w,h})=>{
        const issues=[],gallery=document.querySelector('.ge-qa');
        const seen=new Set();
        let count=0;
        function draw(q,b){
          const el=document.createElement('div');
          el.className='cb-board';
          el.style.cssText='width:'+w+'px;height:'+h+'px';
          el.innerHTML=CodeBay.games[q.id].html(q,b);
          return el;
        }
        for(const id of ids){
          const tests=[];
          for(let d=0;d<5;d++)for(let n=0;n<4;n++){
            const q=CodeBay.make(id,d,n);
            const answer=CodeBay.verify(q).state;
            for(const b of [q.start,answer])tests.push({el:draw(q,b),id,d,n});
          }
          gallery.replaceChildren(...tests.map(t=>t.el));
          for(const {el,id,d,n} of tests){
            count++;
            const rect=el.getBoundingClientRect();
            const buttons=[];
            for(const e of el.querySelectorAll('button,.ge>*,.ge span,.ge strong')){
              const r=e.getBoundingClientRect();
              if(!r.width||!r.height)continue;
              const add=(code,detail='')=>{
                const key=[id,e.className,code].join('/');
                if(seen.has(key))return;
                seen.add(key);issues.push([id,d,n,code,e.className,e.textContent.slice(0,15),detail]);
              };
              if(r.x<rect.x-1||r.y<rect.y-1||r.right>rect.right+1||r.bottom>rect.bottom+1)add('outside');
              if(e.tagName==='BUTTON'){
                if(r.width<39.9||r.height<39.9)add('small',[Math.round(r.width),Math.round(r.height)]);
                if(buttons.some(t=>Math.min(t.right,r.right)-Math.max(t.left,r.left)>.5&&Math.min(t.bottom,r.bottom)-Math.max(t.top,r.top)>.5))add('overlap');
                buttons.push(r);
              }
              if(e.clientWidth&&e.clientHeight&&(e.scrollWidth>e.clientWidth+2||e.scrollHeight>e.clientHeight+2))add('overflow',[e.scrollWidth-e.clientWidth,e.scrollHeight-e.clientHeight]);
            }
          }
        }
        gallery.replaceChildren(...ids.map((id,i)=>{
          const q=CodeBay.make(id,4,i%4);
          return draw(q,i%2===0?q.start:CodeBay.verify(q).state);
        }));
        return {issues,count};
      },{ids,w,h});
      results.rendered+=data.count;
      if(data.issues.length)results.layout.push([w,h,data.issues]);
      console.log(w,JSON.stringify(data.issues));
      await p.locator('.ge-qa').screenshot({path:path.join(__dirname,'gear-'+w+'.png')});
    }
    await p.close();
    const mobile=await browser.newPage({hasTouch:true,isMobile:true,viewport:{width:320,height:480},reducedMotion:'reduce'});
    const errors=[];
    mobile.on('pageerror',e=>errors.push(e.message));
    mobile.setDefaultTimeout(12000);
    await mobile.route('**/*',route=>{
      const name=new URL(route.request().url()).pathname.slice(1)||'index.html';
      const file=path.resolve(dir,name);
      if(!file.startsWith(dir+path.sep)||!fs.existsSync(file))return route.fulfill({status:404,body:''});
      return route.fulfill({path:file});
    });
    await mobile.goto('http://code.test/');
    const tap=(act,k)=>mobile.locator('[data-act="'+act+'"]'+(k==null?'':'[data-v="'+k+'"]')).tap();
    results.played=[];
    try{
      for(const [i,id] of ids.entries()){
        if(i===0||i===5){
          if(i===5){await tap('home');await mobile.setViewportSize({width:390,height:844})}
          await tap('zone',games[id].zone);await tap('tier',4);
        }
        const n=i%4,q=CodeBay.make(id,4,n);
        await tap('pick',id);await tap('specific',[id,4,n]);
        await mobile.waitForSelector('.cb-board .ge');
        if(i===0||i===5){await tap('test');await mobile.waitForSelector('.cb-miss');await mobile.locator('.cb-miss [data-act=dismiss]').tap()}
        for(const k of CodeBay.verify(q).keys)await tap('step',k);
        await mobile.screenshot({path:path.join(__dirname,'gear-'+id+'.png')});
        await tap('test');
        await mobile.waitForSelector('.cb-win');
        results.played.push(id);
        await mobile.evaluate(zone=>location.hash='#zone/'+zone,games[id].zone);
        await mobile.waitForSelector('.cb-list');
      }
      assert.deepEqual(errors,[]);
    }catch(e){
      console.log(errors,results.played);await mobile.screenshot({path:path.join(__dirname,'gear-debug.png')});throw e;
    }
    fs.writeFileSync(path.join(__dirname,'gear-report.json'),JSON.stringify(results,null,2));
    assert.equal(results.layout.length,0);
  }finally{await browser.close()}
}
if(process.argv.includes('--live'))layout().catch(e=>{console.error(e);process.exitCode=1});
