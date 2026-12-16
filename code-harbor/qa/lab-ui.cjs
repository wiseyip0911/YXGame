'use strict';
const {chromium}=require('../../science-harbor/qa/playwright.cjs');
const path=require('path');
const source=name=>path.join(__dirname,'../dist',name);
(async()=>{
  const browser=await chromium.launch({channel:'msedge',headless:true});
  try{
    const page=await browser.newPage({viewport:{width:1190,height:1490},reducedMotion:'reduce',hasTouch:true});
    await page.setContent('<style>*{margin:0;box-sizing:border-box;padding:0}body{font-family:"Microsoft YaHei",sans-serif;background:#083954;color:white;display:flex;flex-wrap:wrap;align-content:start;gap:12px;padding:8px}button{font:inherit;color:inherit;background:none;border:none;padding:0}.cb-board{container-type:size;overflow:hidden;position:relative;width:380px;height:358px}</style><div class="cb-board"></div>');
    await page.addStyleTag({path:source('lab.css')});
    for(const f of ['core.js','lab.js'])await page.addScriptTag({path:source(f)});
    const errors=[];
    for(const [w,h] of [[285,210],[360,332],[442,550],[442,210],[285,550]]){
      const res=await page.evaluate(([w,h])=>{
        const board=document.querySelector('.cb-board'),seen=new Map();
        board.style.width=w+'px';board.style.height=h+'px';
        const qRect=board.getBoundingClientRect();
        let steps=0;
        for(const [id,g] of Object.entries(CodeBay.games))for(let d=0;d<5;d++)for(let n=0;n<4;n++)for(let z=0;z<=(h===210?1:0);z++){
          const q=CodeBay.make(id,d,n,z?w*h+101*n+d:undefined,!!z),keys=g.solve(q);
          let b=CodeBay.copy(q.start);
          const warn=(kind,e,reason)=>{
            const name=[id,kind,String(e.className).split(' ').slice(0,2)].join('/');
            if(!seen.has(name))seen.set(name,[id,d,n,kind,e.className,e.textContent.slice(0,48),reason]);
          };
          for(let i=0;i<=keys.length;i++){
            board.innerHTML=g.html(q,b);
            const root=board.firstElementChild;
            if(root.scrollHeight>h+1||root.scrollWidth>w+1)warn('overflow',root,[root.scrollWidth,root.scrollHeight]);
            for(const e of root.querySelectorAll('button,code,b,.zl-liquid,.zl-slots,.zl-pile,.zl-stars')){
              const r=e.getBoundingClientRect();
              if(r.left<qRect.left-1||r.top<qRect.top-1||r.right>qRect.right+1||r.bottom>qRect.bottom+1)
                warn('outside',e,[Math.round(r.right-qRect.right),Math.round(r.bottom-qRect.bottom)]);
              if(e.tagName==='BUTTON'&&!e.disabled&&(r.width<39.95||r.height<39.95))warn('small',e,[Math.round(r.width),Math.round(r.height)]);
              if(e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+2)warn('content',e,[e.clientWidth,e.scrollWidth,e.clientHeight,e.scrollHeight]);
            }
            if(i<keys.length){
              const button=Array.from(root.querySelectorAll('button')).find(e=>e.dataset.v===keys[i]);
              const r=button.getBoundingClientRect(),top=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);
              if(!top||!button.contains(top))warn('blocked',button,top?.className);
              b=CodeBay.step(q,b,keys[i]);steps++;
            }
          }
        }
        return {steps,errors:[...seen.values()]};
      },[w,h]);
      console.log(w,h,res.steps,JSON.stringify(res.errors));errors.push(...res.errors);
    }
    await page.evaluate(()=>{
      let html='';
      const preview=[['pack',4,3],['berth',3,2],['vault',4,2],['stairs',4,2],['nim',4,3],['script',4,3],['patch',4,2],['bridge',4,2],['trace',4,2],['recur',4,1],['script',1,3],['bridge',1,3]];
      for(const [id,d,n] of preview){
        const q=CodeBay.make(id,d,n),g=CodeBay.games[id],keys=g.solve(q);
        const b=CodeBay.run(q,keys.slice(0,Math.max(1,Math.floor(keys.length/2))));
        html+='<div class="cb-board">'+g.html(q,b)+'</div>';
      }
      document.body.innerHTML=html;
    });
    await page.screenshot({path:path.join(__dirname,'lab-preview.png'),fullPage:true});
    if(errors.length)process.exitCode=1;
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
