'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('./playwright.cjs');
require('../dist/science.js');
require('../dist/prism.js');
const s=Science.modes.prism;
let cases=0, solved=0;
const colors=new Map();
for(let d=0;d<3;d++)for(let seed=0;seed<60;seed++)for(let kind=0;kind<4;kind++){
  const q=Science.task('prism',seed%7,d,[seed*7349+159,kind,2]);
  assert(!s.check(q,q.start));
  assert(s.check(q,q.answer));
  if(q.kind===1)assert(!s.apply(q,q.start.slice(),q.lock+'0'));
  if(q.kind===2)assert.equal(q.answer.filter(Boolean).length,d?1:2);
  const states=[q.start.slice()];
  for(let i=0;i<3;i++){
    if(i===q.lock)continue;
    const previous=states.splice(0);
    for(const b of previous)for(const step of (kind===2?[0,2]:q.steps))states.push(s.apply(q,b.slice(),i+''+step));
  }
  assert.equal(states.filter(b=>s.check(q,b)).length,1);
  for(let b of states){
    for(const key of s.solve(q,b))b=s.apply(q,b,key);
    assert(s.check(q,b));
    solved++;
  }
  if(q.kind===0&&d===1)for(let i=0;i<27;i++){
    const b=[i%3,Math.floor(i/3)%3,Math.floor(i/9)%3];
    const label=s.html(q,b).split('</i>').at(2).split('<')[0];
    if(colors.has(label))assert.deepEqual(colors.get(label),b);
    colors.set(label,b);
  }
  cases++;
}
assert.equal(colors.size,27);

// Standalone fixture tests gestures, pointer cancellation and keyboard focus without changing any save.
async function verify(){
  const browser=await chromium.launch({channel:'msedge',headless:true});
  try{
    for(const [width,height] of [[320,480],[390,844]]){
      const capture=process.argv.find(o=>o.startsWith('--capture='));
      const page=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true});
      page.setDefaultTimeout(3000);
      const errors=[];
      page.on('pageerror',err=>errors.push(err.message));
      await page.setContent(`<!doctype html><html lang="zh"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><main class="play prism"><header></header><section class="scene"><div class="landscape"></div><div class="goal"><strong id="task"></strong></div><div id="ocean"><div id="board"><div id="clue"></div><div class="playfield"></div></div></div><div id="actions"></div></section></main></html>`);
      for(const sheet of ['harbor','science','atlas','prism'])await page.addStyleTag({path:'dist/'+sheet+'.css'});
      for(const module of ['science','prism'])await page.addScriptTag({path:'dist/'+module+'.js'});
      await page.evaluate(()=>{
        const field=document.querySelector('.playfield'),spec=Science.modes.prism;
        function render(){
          field.innerHTML=spec.html(q,b);
          spec.mount(field,q,b,change);
        }
        function change(k){
          const next=spec.apply(q,b.slice(),k);
          if(!next||Science.same(next,b))return;
          window.b=next;window.changes++;
          render();
        }
        field.addEventListener('click',e=>{
          const t=e.target.closest('[data-act=change]');
          if(t)change(t.dataset.v);
        });
        window.start=(d,i)=>{
          window.q=Science.task('prism',0,d,[1321,d*4+i,2]);window.b=q.start.slice();window.changes=0;
          document.querySelector('#task').textContent=q.goal;
          document.querySelector('#clue').textContent=q.instruction;
          render();
        };
      });
      const cdp=await page.context().newCDPSession(page);
      const touch=(type,x,y)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:x==null?[]:[{x,y}]});
      const item=k=>page.locator('[data-v="'+k+'"]');
      const state=()=>page.evaluate(()=>({b,changes}));
      await page.evaluate(()=>start(1,0));
      const r=await item('00').boundingBox(),x=r.x+r.width/2,y=r.y+r.height/2;
      for(const cancel of [true,false]){
        await touch('touchStart',x,y);
        await touch('touchMove',x+r.width,y);
        await page.waitForSelector('[data-v="01"][aria-pressed="true"]');
        await touch('touchMove',x+2*r.width,y);
        await page.waitForSelector('[data-v="02"][aria-pressed="true"]');
        await touch(cancel?'touchCancel':'touchEnd');
        await page.waitForSelector(cancel?'[data-v="00"][aria-pressed="true"]':'[data-v="02"][aria-pressed="true"]');
        assert.deepEqual(await state(),cancel?{b:[0,0,0],changes:0}:{b:[2,0,0],changes:1});
      }
      await item('02').press('ArrowLeft');
      assert.deepEqual(await state(),{b:[1,0,0],changes:2});
      assert.equal(await page.evaluate(()=>document.activeElement.dataset.v),'01');
      for(let d=0;d<3;d++)for(let i=0;i<4;i++){
        await page.evaluate(([d,i])=>start(d,i),[d,i]);
        const checks=await page.evaluate(()=>{
          const elements=[...document.querySelectorAll('.pr-controls button,.pr-tags b,.pr-row>b')];
          return elements.filter(el=>{
            const rect=el.getBoundingClientRect();
            return rect.x<0||rect.y<0||rect.bottom>innerHeight+1||rect.right>innerWidth+1||el.scrollHeight>el.clientHeight+3||el.scrollWidth>el.clientWidth+3;
          }).map(el=>el.outerHTML);
        });
        assert.deepEqual(checks,[]);
        const q=await page.evaluate(()=>q);
        const keys=s.solve(q,q.start);
        for(const k of keys)await item(k).tap();
        assert.deepEqual(await state(),{b:q.answer,changes:keys.length});
        if(capture==='--capture='+[width,d,i].join('-'))console.log((await page.locator('#ocean').screenshot({type:'jpeg',quality:88})).toString('base64'));
      }
      assert.deepEqual(errors,[]);
      await page.close();
    }
  }finally{await browser.close()}
  console.log({cases,solved,colors:colors.size,layouts:24});
}
verify().catch(e=>{console.error(e);process.exitCode=1});
