const {chromium}=require('./playwright.cjs'),fs=require('node:fs'),path=require('node:path');
const base=process.env.ENGLISH_URL||'http://127.0.0.1:41736/';
const dir=path.join(__dirname,'..',process.env.EN_BANK||'dist');
const test = (function(){
 window.checkAll=()=>{
   prefs.voice=true;
   const counts={}, examples={};
   let cases=0;
   let seed=0x32342;
   Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
   const report=(kind,data)=>{
     counts[kind]=(counts[kind]||0)+1;
     if(counts[kind]<3)(examples[kind]||=[]).push([r.m,g,d,H.utter(H.current(r)),data]);
   };
   const check=(el,host,label)=>{
     const t=el.getBoundingClientRect(),s=host.getBoundingClientRect();
     const size=Math.max(t.right-s.right,s.left-t.left,s.top-t.top,t.bottom-s.bottom,el.scrollWidth-el.clientWidth,el.scrollHeight-el.clientHeight);
     if(size>2)report(label,Math.ceil(size));
   };
   for(const m of ['spell','line','radio','tide','fish']){
     root.className='play '+m;
     for(g=1;g<=6;g++)for(d=0;d<3;d++){
       const deck=H.deck(m,g,d);
       const seen=new Set(),stat={seen:[]};
       for(let attempt=0;seen.size<deck.length&&attempt<200;attempt++){
         r=H.start(m,g,d,stat);
         for(const [j,q] of r.qs.entries()){
           if(seen.has(q.id))continue;
           seen.add(q.id);stat.seen[q.id]=1;
           r.step=j;r.used=[];r.done=false;r.help=2;
           draw();cases++;
           const area=$('.playfield');
           for(const b of area.querySelectorAll('button'))check(b,area,b.className.split(' ')[0]);
           if(m==='radio')check($('.bubble'),$('.call'),'speech');
           if(m==='spell')check($('.tray'),area,'pearls');
           if(m==='line'){
             check($('.tray'),area,'crates');
             check($('.request strong'),$('.request'),'clue');
             const x=H.current(r);
             r.used=x.parts.map((w,i)=>r.qs[j].opts.indexOf(i));r.done=true;draw();
             check($('.manifest b'),$('.manifest'),'line');
           }
           if(m==='tide')check($('.sentence'),area,'sentence');
         }
       }
       if(seen.size!==deck.length)throw Error('sampling error');
     }
   }
   return {cases,counts,examples};
 };
}).toString();
(async()=>{
 const b=await chromium.launch({channel:'msedge',headless:true});
 const p=await b.newPage({hasTouch:true,isMobile:true,reducedMotion:'reduce'});
 const results={};
 if(process.env.EN_BANK){
   for(const f of ['game.js','store.js','lexicon.js','dialog.js','phrases.js','routes.js','english.css','harbor-audio.js']){
      await p.route('**/'+f,route=>route.fulfill({path:path.join(dir,f)}));
   }
 }
 // Only in this isolated test page, add a callback for enumerating content inside the view.
 await p.route('**/play.js',async route=>{
   const js=fs.readFileSync(path.join(dir,'play.js'),'utf8');
   await route.fulfill({contentType:'application/javascript',body:js.replace('A.settings(prefs);route();','A.settings(prefs);route();('+test+')();')});
 });
 await p.goto(base+'#play/1/0/line');
 const sizes=[[320,480],[320,568],[390,844],[360,640],[430,932]];
 for(const [width,height] of sizes){
   await p.setViewportSize({width,height});
   const res=await p.evaluate(()=>window.checkAll());
   results[width+'x'+height]=res;console.log(width,height,res.cases,res.counts);
 }
 await b.close();
 fs.writeFileSync(path.join(__dirname,'fit-results.json'),JSON.stringify(results,null,2));
 if(Object.values(results).some(r=>Object.keys(r.counts).length))process.exitCode=1;
})().catch(e=>{console.error(e);process.exit(1)})
