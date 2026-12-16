'use strict';
// All assets are loaded from the local workspace, with no external requests.
const {chromium}=require('../../science-harbor/qa/playwright.cjs');
const path=require('node:path'), assert=require('node:assert/strict');
(async()=>{
  const browser=await chromium.launch({channel:'msedge',headless:true});
  try{
    const page=await browser.newPage({viewport:{width:1190,height:920},deviceScaleFactor:1,hasTouch:true,reducedMotion:'reduce'});
    await page.route('**/*',r=>r.abort());
    await page.setContent('<meta charset="utf-8"><body><main style="display:flex;gap:10px;flex-wrap:wrap"></main></body>');
    for(const name of ['bay','route'])await page.addStyleTag({path:path.join(__dirname,'../dist',name+'.css')});
    await page.addStyleTag({content:'body{display:block;overflow:auto;background:#03203c} .cb-board{flex:none;}'});
    for(const name of ['core','route'])await page.addScriptTag({path:path.join(__dirname,'../dist',name+'.js')});
    const report=await page.evaluate(()=>{
      const {games,make,step,copy}=CodeBay;
      const main=document.querySelector('main');
      const board=(w,h)=>{const b=document.createElement('div');main.append(b);b.className='cb-board';b.style.cssText='width:'+w+'px;height:'+h+'px;';return b};
      let checked=0,errors=new Map(),min={};
      for(const [w,h] of [[285,210],[338,390],[442,550]]){
        main.replaceChildren();
        const host=board(w,h);
        for(const [id,g] of Object.entries(games)){
          min[id]=min[id]??999;
          for(let d=0;d<5;d++)for(let n=0;n<4;n++){
            const q=make(id,d,n);let b=copy(q.start);
            const error=(name,key,box)=>{if(!errors.has(name+id))errors.set(name+id,[id,d,n,w,h,name,key,box])};
            for(const k of g.solve(q)){
              host.innerHTML=g.html(q,b);
              const buttons=host.querySelectorAll('button:not([disabled])');
              const outer=host.getBoundingClientRect();
              for(const button of buttons){
                const r=button.getBoundingClientRect();
                const key=button.dataset.v;
                const cx=r.x+r.width/2,cy=r.y+r.height/2;
                min[id]=Math.min(min[id],r.width,r.height);
                if(r.width<39.95||r.height<39.95)error('target',key,[r.width,r.height]);
                if(cx<outer.left||cx>outer.right||cy<outer.top||cy>outer.bottom)error('outside',key,[cx,cy]);
                if(document.elementFromPoint(cx,cy)?.closest('button')!==button)error('covered',key,[cx,cy]);
              }
              const button=host.querySelector('button[data-v="'+k+'"]');
              if(!button||button.disabled)error('no-control',k,[]);
              b=step(q,b,k);checked++;
            }
          }
        }
      }
      main.replaceChildren();
      for(const [id,g] of Object.entries(games)){
        const q=make(id,({crab:2,probe:4,queue:4,sonar:3,sail:4,dock:4,cable:4,stack:4,maze:4,tree:3})[id],1);
        board(285,210).innerHTML=g.html(q,q.start);
      }
      return {checked,min,errors:[...errors.values()]};
    });
    console.log(JSON.stringify(report));
    if(process.argv.includes('--shot'))await page.screenshot({path:path.join(__dirname,'route-preview.png'),clip:{x:0,y:0,width:1170,height:650}});
    assert.deepEqual(report.errors,[]);
  }finally{await browser.close()}
})().catch(e=>{console.error(e.message);process.exitCode=1});

