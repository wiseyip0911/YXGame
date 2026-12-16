const {chromium}=require('./playwright.cjs'), assert=require('node:assert/strict'), path=require('node:path'), fs=require('node:fs');
const base=process.env.ENGLISH_URL||'http://127.0.0.1:41736/';
const out={};
(async()=>{
 const b=await chromium.launch({channel:'msedge',headless:true});
 for(const mode of ['local','cookies','none']){
   const page=await b.newPage({viewport:{width:360,height:640},isMobile:true,hasTouch:true});
   const issues=[];
   page.on('pageerror',e=>issues.push(e.message));
   page.on('response',r=>{if(!r.ok())issues.push([r.url(),r.status()])});
   await page.addInitScript(mode=>{
     if(mode!=='local')Object.defineProperty(window,'localStorage',{get(){throw Error('disabled')}});
     if(mode!=='cookies')Object.defineProperty(Document.prototype,'cookie',{get(){return ''},set(){}});
   },mode);
   const tap=(a,n)=>page.locator('[data-act="'+a+'"]'+(n==null?'':'[data-v="'+n+'"]')).tap();
   await page.goto(base);await tap('music');await tap('sound');await tap('voice');await tap('grade',6);
   if(mode==='cookies'){
     const legacy=await page.evaluate(()=>{
       function set(id,record){
         const doc=document.getElementById(id).contentDocument;
         doc.cookie='engbay1_log42='+btoa(JSON.stringify(record))+'; Path='+doc.location.pathname+'; SameSite=Lax';
       }
       const row=(at,trips)=>[at,[3,1,0,0],trips,2,[0,1],0,'231'];
       set('save4',{fish:row(11,2),spell:row(33,6),tide:row(12,3)});
       set('extra4',{fish:row(22,4),spell:row(14,4)});
       const checked=['fish','spell','tide'].map(m=>Logbook.stats(m,4,2));
       // The new shelf copies all modes, even if a different one triggered the save.
       Logbook.save('s42pair',{seen:[1],trips:1});
       const migrated=JSON.parse(atob(document.getElementById('extra4').contentDocument.cookie.split('engbay1_log42=')[1]));
       return [checked.map(r=>r.trips),checked[0].weak,migrated.tide[2],migrated.spell[2]];
     });
     assert.deepEqual(legacy,[[4,6,3],[1,2],3,6]);
   }
   await tap('level',2);
   const theme=await page.locator('select option').nth(2).textContent();
   await page.locator('select').selectOption({label:theme});
   await tap('start','spell');
   await page.waitForSelector('.rack');
   const choose=async valid=>{
     const index=await page.evaluate(valid=>{
       const r=Logbook.read('rspell');
       return Harbor.options(r).findIndex((_,i)=>!r.used.includes(i)&&Harbor.correct(r,i)===valid);
     },valid);
     await tap('pick',index);
   };
   await choose(true);await choose(false);await page.waitForSelector('.verdict.retry');
   await page.waitForSelector('.verdict',{state:'hidden'});await tap('help');
   const read=()=>page.evaluate(()=>Logbook.read('rspell'));
   const r=await read();
   assert.equal(r.focus,theme);assert.equal(r.help,1);assert.equal(r.wrong.length,1);
   assert.equal(r.used.length,1);
   await tap('bay');await tap('start','spell');await page.waitForSelector('.rack');
   assert.deepEqual(await read(),r);
   const summary=await page.evaluate(()=>{
      // Stress the save shelves with every grade, every weak item and a partial trip per game.
      for(let g=1;g<=6;g++)for(let d=0;d<3;d++)for(const m of Object.keys(Harbor.modes)){
        const seen=Harbor.deck(m,g,d).map(()=>199);
        Logbook.save('s'+g+d+m,{seen,weak:seen.map((_,i)=>i),trips:200,counts:[1500,300,110,77],best:6,
          last:seen.map((_,i)=>i).slice(-8)});
        if(m!=='spell')Logbook.round(Harbor.start(m,g,d));
      }
      return Array.from(document.querySelectorAll('iframe')).map(x=>x.contentDocument.cookie.length)
   });
   assert(Math.max(...summary)<7500);
   await page.reload();await page.waitForSelector('.rack');
   if(mode==='none')assert.equal((await read()).used.length,0);
   else{
     assert.deepEqual(await read(),r);
     const checks=await page.evaluate(()=>{
       let count=0;
       for(let g=1;g<=6;g++)for(let d=0;d<3;d++)for(const m of Object.keys(Harbor.modes)){
          const stat=Logbook.stats(m,g,d);
          if(stat.trips===200&&stat.weak?.length===Harbor.deck(m,g,d).length)count++;
       }
       return [count,Logbook.read('prefs').voice,document.cookie.length];
     });
     assert.deepEqual(checks,[108,false,0]);
   }
   out[mode]={shelfBytes:summary,issues};assert.deepEqual(issues,[]);
   await page.close();
 }
 await b.close();fs.writeFileSync(path.join(__dirname,'saves-results.json'),JSON.stringify(out,null,2));console.log(out)
})().catch(e=>{console.error(e);process.exit(1)})
