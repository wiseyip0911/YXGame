'use strict';
// Focus on the longest labels, multi-line directions and the new inference
// calls. The regular fit sweep also traverses all five viewport sizes.
const {chromium}=require('./playwright.cjs');
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const base=process.env.ENGLISH_URL||'http://127.0.0.1:41736/';
const dir=path.join(__dirname,'screens');
const inject=function(){
  window.chooseLongest=(mode,grade,difficulty)=>{
    g=grade;d=difficulty;
    const deck=H.deck(mode,g,d);
    const id=deck.findIndex(x=>mode==='fish'?x.w==='him':mode==='tide'?x.text==='Please remember _ welcome the team tomorrow.':mode==='pair'?x.w==='circulation':x.family==='call9631');
    if(id<0)throw Error(mode+' target not found');
    const remaining=deck.map((_,i)=>i).filter(i=>i!==id).sort((a,b)=>deck[b].zh.length-deck[a].zh.length);
    r=H.start(mode,g,d);
    if(mode==='pair'){
      r.left=[id,...remaining.slice(0,4)];r.right=r.left.slice().reverse();r.open=id;
    }else{
      r.qs[0].id=id;
      if(mode==='fish')r.qs[0].opts=[remaining[0],id,remaining[1]];
    }
    root.className='play '+mode;
    prefs.voice=true;
    const issues=[];
    for(const solved of [true,false]){
      r.help=1;
      r.done=solved;
      draw();
      const area=document.querySelector('.playfield').getBoundingClientRect();
      for(const el of document.querySelectorAll('.playfield button,.bubble,.sentence')){
        const t=el.getBoundingClientRect();
        const over=Math.max(el.scrollWidth-el.clientWidth,el.scrollHeight-el.clientHeight,t.right-area.right,area.left-t.left,area.top-t.top,t.bottom-area.bottom);
        if(over>2)issues.push([mode,solved,el.className,el.innerText,over]);
      }
    }
    return issues;
  };
};
(async()=>{
 const browser=await chromium.launch({channel:'msedge',headless:true});
 try{
   const p=await browser.newPage({isMobile:true,hasTouch:true,reducedMotion:'reduce',viewport:{width:320,height:480}});
   const js=fs.readFileSync(path.join(__dirname,'../dist/play.js'),'utf8');
   await p.route('**/play.js',route=>route.fulfill({contentType:'application/javascript',body:js.replace('A.settings(prefs);route();','A.settings(prefs);route();('+inject+')();')}));
   await p.goto(base+'#play/6/2/line');
   const issues=[];
   for(const [mode,g,d,width,height] of [['fish',1,0,320,480],['pair',6,2,320,480],['tide',6,2,360,640],['radio',6,1,390,844]]){
     await p.setViewportSize({width,height});
     await p.goto(base+'#play/'+g+'/'+d+'/'+mode);
     await p.waitForSelector('#game.'+mode);
     issues.push(...await p.evaluate(args=>chooseLongest(...args),[mode,g,d]));
     await p.screenshot({path:path.join(dir,'shore-'+mode+'.png')});
   }
   assert.deepEqual(issues,[]);console.log('Long labels and new call cards passed.');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
