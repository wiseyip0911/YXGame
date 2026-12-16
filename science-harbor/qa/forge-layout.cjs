'use strict';
const {chromium}=require('./playwright.cjs'),fs=require('node:fs'),assert=require('node:assert/strict');
const root=__dirname+'/../dist/',read=f=>fs.readFileSync(root+f,'utf8');
(async()=>{
 const browser=await chromium.launch({channel:'msedge',headless:true});
 const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
 const errors=[];p.on('pageerror',e=>errors.push(String(e)));
 await p.setContent('<meta name="viewport" content="width=device-width,initial-scale=1"><div id="field" class="playfield"></div>');
 for(const file of ['harbor','science','forge'])await p.addStyleTag({content:read(file+'.css')});
 for(const file of ['science','forge'])await p.addScriptTag({content:read(file+'.js')});
 const checks=await p.evaluate(()=>{
   const field=document.getElementById('field'),S=Science;
   const errors=[],tiny=[],unreadable=[];
   let cases=0,lowest=180;
   for(const [w,h] of [[270,200],[290,242],[304,300],[335,385],[389,462],[430,520]]){
     field.style.width=w+'px';field.style.height=h+'px';
     const bounds=field.getBoundingClientRect();
     for(const m of ['magnet','sound','build','matter']){
       const spec=S.modes[m];
       for(let l=0;l<18;l++)for(let j=0;j<8;j++){
         const q=S.task(m,1+Math.floor(l/3),l%3,[l*166+j,j]);
         field.innerHTML=spec.html(q,j<4?q.start:q.answer);
         cases++;
         for(const el of field.querySelectorAll('button, svg, .fg-step, .fg-anchor')){
           const r=el.getBoundingClientRect();
           const e=Math.max(bounds.left-r.left,bounds.top-r.top,r.right-bounds.right,r.bottom-bounds.bottom,el.scrollWidth-el.clientWidth,el.scrollHeight-el.clientHeight);
           const issue=[w,h,m,l,j,el.className?.baseVal||String(el.className),Math.round(e),Math.round(r.width),Math.round(r.height)];
           if(e>2||r.height<2||r.width<2)errors.push(issue);
           if(el.tagName==='BUTTON'){
             lowest=Math.min(lowest,r.width,r.height);
             if(Math.min(r.width,r.height)<39)tiny.push(issue);
             const at=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);
             if(!el.contains(at))errors.push(issue.concat('hit'));
           }
           if(el.tagName==='svg'&&el.children.length){
             const a=el.viewBox.baseVal,ratio=Math.min(r.width/a.width,r.height/a.height);
             if(ratio<=0||Array.from(el.querySelectorAll('text')).some(t=>+t.getAttribute('font-size')*ratio<9))unreadable.push(issue);
           }
         }
       }
     }
   }
   return {cases,lowest,errors,tiny,unreadable}
 });
 for(const k of ['tiny','unreadable','errors']){
   const counts={};for(const x of checks[k]){const m=x[2]+'-'+x[4]%4;counts[m]=(counts[m]||0)+1}
   console.log(k,checks[k].length,counts,checks[k][0]||'');
 }
 console.log('cases',checks.cases,'minimum',checks.lowest);
 for(const [width,height] of [[270,200],[350,385]]){
   await p.setViewportSize({width:(width+4)*4,height:(height+4)*4});
   await p.evaluate(({width,height})=>{
     const field=document.getElementById('field'),S=Science;
     field.removeAttribute('class');
     field.style=`display:grid;gap:4px;grid-template-columns:repeat(4,${width}px);background:#006480;width:100%`;
     field.innerHTML=['magnet','sound','build','matter'].map((m,j)=>[0,1,2,3].map(i=>{
       const q=S.task(m,5,2,[i*77+12+j,i]);
       return `<div class="playfield" style="height:${height}px;width:${width}px">${S.modes[m].html(q,q.start)}</div>`;
     }).join('')).join('');
   },{width,height});
   await p.screenshot({path:__dirname+'/forge-'+width+'.png',fullPage:true});
 }
 await browser.close();assert.equal(errors.length,0);assert.equal(checks.errors.length,0);
 fs.writeFileSync(__dirname+'/forge-layout.json',JSON.stringify(checks,null,2));
})().catch(e=>{console.error(e);process.exit(1)});
