'use strict';
const {chromium}=require('./playwright.cjs');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const root=__dirname+'/../dist/';
const read=f=>fs.readFileSync(root+f,'utf8');
require(root+'science.js');
require(root+'motion-bay.js');
const S=Science;
function checkModels(){
  let layouts=0,flights=0;
  for(let j=0;j<1200;j++)for(let d=0;d<3;d++){
    const seed=[2613*j+7,j,2];
    const q=S.task('drift',3,d,seed);
    const {w,h,flow,rocks,origin,finish,star,answer}=q;
    const point=(p,k)=>{
      const x=(p%w)+[-1,0,0,1][k], y=Math.floor(p/w)+[0,-1,1,0][k];
      assert(x>=0&&x<w&&y>=0&&y<h);
      return w*y+x;
    };
    for(const cell in flow){
      const next=point(+cell,flow[cell]);
      assert.equal(flow[next],undefined);
    }
    let now=origin,moved=false,found=false;
    for(const key of answer){
      now=point(now,key);
      assert(!rocks.includes(now));
      if(now in flow){moved=true;now=point(now,flow[now]);assert(!rocks.includes(now))}
      if(now===star)found=true;
    }
    assert.equal(now,finish);assert(moved);if(star>=0)assert(found);
    assert(S.modes.drift.check(q,q.answer));
    layouts++;
    const r=S.task('ramp',5,d,seed);
    for(let height=1;height<=r.top;height++)for(const s of r.choices){
      let budget=height*6,distance=0;
      while(budget>0){
        budget-=distance<r.first?2:[2,3,6][s];distance++;
      }
      assert.equal(0,budget);
      assert.equal(S.modes.ramp.check(r,[height,s]),distance===r.aim);
      flights++;
    }
  }
  return {layouts,flights};
}
(async()=>{
  const report=checkModels();
  const browser=await chromium.launch({channel:'msedge',headless:true});
  const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
  const errors=[];p.on('pageerror',e=>errors.push(String(e)));
  await p.setContent('<meta name="viewport" content="width=device-width,initial-scale=1"><div id="field" class="playfield"></div>');
  for(const k of ['harbor','science','motion-bay'])await p.addStyleTag({content:read(k+'.css')});
  for(const k of ['science','motion-bay'])await p.addScriptTag({content:read(k+'.js')});
  await p.evaluate(()=>{
    const field=document.getElementById('field');
    window.traces=[];for(const ev of ['click','pointerdown','pointerup','pointercancel'])document.addEventListener(ev,e=>traces.push([e.type,e.target.className,e.clientX,e.clientY]));window.renderMotion=(m,d,i,w,h,a=false)=>{
      const s=Science.modes[m],q=Science.task(m,3,d,[77*i+815,i,2]);
      field.style.width=w+'px';field.style.height=h+'px';
      let b=Science.clone(a?q.answer:q.start);
      function draw(){
        field.innerHTML=s.html(q,b);
        const change=k=>{b=s.apply(q,b,k);draw()}; s.mount(field,q,b,change);field.onclick=e=>{const button=e.target.closest('[data-v]');if(button)change(button.dataset.v)};
      }
      draw();window.model={s,q,b};return {q,b};
    };
  });
  const stats=await p.evaluate(()=>{
    let frames=0,smallest=100,failures=[];
    for(const [w,h] of [[273,204],[281,228],[334,301],[354,426],[420,552]]){
      for(const m of ['drift','ramp'])for(let d=0;d<3;d++)for(let i=0;i<12;i++)for(const on of [true,false]){
        renderMotion(m,d,i,w,h,on);frames++;
        for(const item of document.querySelectorAll('svg,button,.mb-queue,.mb-scale')){
          const r=item.getBoundingClientRect();
          if(r.width<1||r.height<1||r.left<-.5||r.top<-.5||r.bottom>h+.5||r.right>w+.5||item.scrollWidth>item.clientWidth+2||item.scrollHeight>item.clientHeight+2)failures.push({w,h,m,i,item:item.outerHTML.slice(0,100),r,size:[item.scrollWidth,item.clientWidth,item.scrollHeight,item.clientHeight]});
          if(item.tagName==='BUTTON')smallest=Math.min(smallest,r.width,r.height);
        }
      }
    }
    return {frames,smallest,failures};
  });
  assert.equal(stats.failures.length,0,JSON.stringify(stats.failures.slice(0,3)));
  const client=await p.context().newCDPSession(p);
  async function drag(x1,y1,x2,y2){
    for(const [type,x,y] of [['touchStart',x1,y1],['touchMove',x2,y2],['touchEnd']]){
      await client.send('Input.dispatchTouchEvent',{type,touchPoints:x==null?[]:[{x,y}]});
    }
  }
  for(const [w,h] of [[281,228],[354,426]]){
    await p.evaluate(([w,h])=>renderMotion('drift',2,3,w,h),[w,h]);
    await drag(w/2,70,w/2+40,70);
    assert.deepEqual(await p.evaluate(()=>model.b),['3']);
    await p.locator('[data-v=undo]').tap();await p.waitForFunction(()=>!model.b.length,null,{timeout:500}).catch(async()=>{throw Error(JSON.stringify(await p.evaluate(()=>[model.b,traces])))})
    const {b}=await p.evaluate(([w,h])=>renderMotion('ramp',2,0,w,h),[w,h]);
    const target=b[0]===1?4:1;
    const [c1,c2]=await p.evaluate(([a,b])=>{
      const ctm=document.querySelector('svg').getScreenCTM();
      return [a,b].map(v=>{const p=new DOMPoint(126-v*21,164-v*28).matrixTransform(ctm);return [p.x,p.y]});
    },[b[0],target]);
    await drag(...c1,...c2);
    assert.equal(await p.evaluate(()=>model.b[0]),target);
  }
  let anim=0;
  for(const m of ['drift','ramp'])for(let d=0;d<3;d++)for(let i=0;i<4;i++){
    await p.evaluate(([m,d,i])=>{
      const field=document.getElementById('field');
      renderMotion(m,d,i,350,420,true);
      const {q,s,b}=model;
      const ms=s.run(field,q,b);
      if(!(ms>0&&ms<2600))throw Error('bad animation timing '+ms);
      const obj=field.querySelector('.mb-car,.mb-vessel');
      const animation=obj.getAnimations()[0];
      animation.finish();
      const last=obj.getCTM();
      field.innerHTML=s.html(q,b,false,'success');
      const actual=field.querySelector('.mb-car,.mb-vessel').getCTM();
      if(Math.hypot(actual.e-last.e,actual.f-last.f)>.5)throw Error('animation lands in wrong place');
    },[m,d,i]);
    anim++;
  }
  if(process.argv.includes('--preview')){
    await p.setViewportSize({width:718,height:670});
    await p.evaluate(()=>{
      const field=document.getElementById('field');
      field.style='display:grid;grid-template-columns:1fr 1fr;gap:6px;width:100%;background:#04647a';
      field.className='';
      field.innerHTML=[['drift',350,420],['ramp',350,420],['drift',281,228],['ramp',281,228]].map(([m,w,h],i)=>{
        const s=Science.modes[m],q=Science.task(m,4,2,[555+i,3,2]);
        return '<div class="playfield" style="width:'+w+'px;height:'+h+'px">'+s.html(q,i%2?q.start:q.answer)+'</div>';
      }).join('');
    });
    console.log((await p.screenshot({type:'jpeg',quality:80})).toString('base64'));
  }else console.log({...report,...stats,anim});
  await browser.close();
  assert.deepEqual(errors,[]);
})().catch(e=>{console.error(e);process.exit(1)});



