'use strict';
const assert=require('node:assert/strict');
const path=require('node:path');
const {chromium}=require('./playwright.cjs');
require('../dist/science.js');require('../dist/wild-bay.js');
const url=process.env.SCIENCE_URL||'http://127.0.0.1:41737/';
const report={cards:0,drag:0,photos:0,errors:[]};
for(const m of ['safari','bloom'])for(let g=0;g<7;g++)for(let d=0;d<3;d++)for(let n=0;n<160;n++){
  const spec=Science.modes[m],q=Science.task(m,g,d,[n*18782+d*47+g,n,2]);
  assert(!spec.check(q,q.start));assert(spec.check(q,q.answer));
  const solve=b=>spec.solve(q,b).reduce((state,k)=>spec.apply(q,state,k),[...b]);
  assert(spec.check(q,solve(q.start)));
  if(m==='bloom'){
    assert.equal(q.count,q.cells.filter(k=>k>=0&&k<3).length);
    assert.deepEqual(q.answer,spec.apply(q,q.start,'trail-'+q.answer.join('.')));
    assert(!spec.apply(q,q.start,'trail-'+q.answer.concat(q.start).join('.')));
    for(let i=0;i<q.cells.length;i++){
      const step=spec.apply(q,q.start,String(i));if(!step)continue;
      assert(spec.check(q,solve(step)));assert(spec.clue(q,step));
    }
  }else{
    assert.equal(q.answer.length,d+1);
    assert.equal(new Set(q.keys).size,q.keys.length);
    const all=q.subjects.map((s,i)=>q.keys.every(k=>s[k]===q.target[k])?i:-1).filter(i=>i>=0);
    assert.deepEqual(q.answer,all);
    const decoy=q.subjects.findIndex((_,i)=>!all.includes(i));
    const wrong=[decoy,...all.slice(1)];
    assert(!spec.check(q,wrong));assert(spec.check(q,solve(wrong)));
    assert(spec.check(q,spec.apply(q,wrong,all[0])));
    assert.deepEqual(spec.apply(q,wrong,'retake'),all.slice(1));
  }
  report.cards++;
}
console.log('Rule checks',report.cards);
if(!process.argv.includes('--browser'))process.exit(0);
(async()=>{
  const browser=await chromium.launch({channel:'msedge',headless:true});
  try{
    for(const [width,height,g,d] of [[320,480,0,2],[390,844,2,1],[375,667,4,0],[360,640,6,2]]){
      const p=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true});
      const input=await p.context().newCDPSession(p);
      p.setDefaultTimeout(10000);
      p.on('pageerror',e=>{report.errors.push(e.message);console.error(e)});
      const key=k=>p.locator('[data-act=change][data-v="'+k+'"]');
      const act=a=>p.locator('[data-act='+a+']').tap();
      const shot=async label=>{
        if(!process.argv.includes('--screens'))return;
        await p.screenshot({path:path.join(__dirname,'screens','wild-bay-'+width+'-'+label+'.png')});
      };
      const read=m=>p.evaluate(m=>{const r=Logbook.read('r'+m);return {q:Science.current(r),b:r.b,done:r.done}},m);
      await p.goto(url);await act('music');await act('sound');
      for(const m of ['safari','bloom']){
        await p.goto(url+'#play/'+g+'/'+d+'/'+m);
        await p.waitForSelector('.play.'+m+' [data-act=change]');
        for(let i=0;i<4;i++){
          const {q}=await read(m),a=q.answer;
          const overlaps=await p.evaluate(()=>{
            const issues=[];
            for(const el of document.querySelectorAll('.playfield button,#clue,#task,#actions button')){
              const b=el.getBoundingClientRect();
              if(b.top<0||b.bottom>innerHeight+1||b.right>innerWidth+1||b.left<0||el.scrollHeight>el.clientHeight+2||el.scrollWidth>el.clientWidth+2||!el.contains(document.elementFromPoint(b.x+b.width/2,b.y+b.height/2)))issues.push([el.className,b.top,b.left,b.height,b.width,el.scrollHeight,el.scrollWidth]);
            }
            return issues;
          });
          if(overlaps.length)report.errors.push({width,height,m,i,overlaps});
          if(i===0||i===3)await shot(m+'-'+i);
          if(m==='safari'){
            if(i===0){
              const wrong=q.subjects.findIndex((_,i)=>!a.includes(i));
              for(const k of [wrong,...a.slice(1)])await key(k).tap();
              assert(!(await read(m)).done);await p.waitForSelector('.retry .wb-miss');
              await act('test');assert.deepEqual((await read(m)).b,a.slice(1));
              await key(a[0]).tap();
            }else{
              for(const k of a)await key(k).tap();
            }
            report.photos++;
          }else{
            if(i===0){
              await key(a[1]).tap();assert.deepEqual((await read(m)).b,a.slice(0,2));
              await p.reload();await p.waitForSelector('.wb-grid');
              assert.deepEqual((await read(m)).b,a.slice(0,2));
              await key('undo').tap();assert.deepEqual((await read(m)).b,q.start);
            }
            if(i===1){
              for(const k of a.slice(1))await key(k).tap();
            }else if(i===2){
              for(const k of a.slice(1))await key(k).press('Enter');
            }else{
              const points=await Promise.all(a.map(async k=>{const b=await key(k).boundingBox();return {x:b.x+b.width/2,y:b.y+b.height/2}}));
              for(const [j,pt] of points.entries())await input.send('Input.dispatchTouchEvent',{type:j?'touchMove':'touchStart',touchPoints:[pt]});
              await input.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
              report.drag++;
            }
            assert.deepEqual((await read(m)).b,a);
            if(i===3)await shot('line');
            await act('test');
          }
          if(!await p.locator('[data-act=next]').count()){
            console.log('Missing result',m,width,i,await read(m),await p.locator('#clue').textContent());
            await shot('failed');
          }
          await p.waitForSelector('[data-act=next]');await act('next');
        }
        await p.waitForSelector('.scorecard');
      }
      await p.close();
    }
    console.log(report);assert.deepEqual(report.errors,[]);
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
