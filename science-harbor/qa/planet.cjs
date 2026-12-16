'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const src=name=>fs.readFileSync(path.resolve(__dirname,'../dist/'+name),'utf8');
for(const f of ['science','planet'])require('../dist/'+f+'.js');
const modes=['weather','rock','cosmos','cycle'];
const report={total:0,skills:{},trials:{},screens:{}};
const output=path.join(__dirname,'screens','planet');
fs.mkdirSync(output,{recursive:true});
function logic(){
  const S=Science;
  for(const m of modes){
    const s=S.modes[m],skills=new Set(),types=new Set();
    for(let l=0;l<18;l++){
      const g=Math.floor(l/3)+1,d=l%3;
      for(let n=0;n<256;n++){
        const q=S.task(m,g,d,[l*13511+n*79,n]);
        skills.add(q.skill);types.add(q.type);
        const info=JSON.stringify(q);
        assert(q.skill&&q.goal&&q.idea&&q.instruction&&q.key,info);
        assert(q.skill.length<=8&&q.goal.length<=12&&q.instruction.length<=20&&q.idea.length<=25,info);
        assert(s.check(q,q.answer),info);assert(!s.check(q,q.start),info);
        assert(q.answer.length,info);
        assert(!/undefined|NaN|null/.test(s.html(q,q.start)),info);
        for(let j=0;j<3;j++){
          let b=S.clone(q.start);
          for(let k=0;k<j*5;k++)b=s.apply(q,b,String((n+7*k)%q.items.length))||b;
          assert(s.clue(q,b)&&s.error(q,b),info);
          for(const key of s.solve(q,b)){
            assert.equal(typeof key,'string');
            b=s.apply(q,b,key);assert(b,info);
          }
          assert(s.check(q,b),info);
        }
        report.total++;
      }
    }
    report.skills[m]=[...skills];report.trials[m]=[...types];
  }
}
async function layout(){
  const {chromium}=require('./playwright.cjs');
  const browser=await chromium.launch({channel:'msedge',headless:true});
  try{
    const p=await browser.newPage({viewport:{width:420,height:620},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
    const html='<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>'+['harbor.css','science.css','planet.css'].map(src).join('\n')+'</style></head><body style="min-height:0;background:#0c6579"><div class="playfield"></div><script>'+src('science.js')+'\n'+src('planet.js')+'</script></body></html>';
    await p.setContent(html);
    for(const [w,h] of [[270,200],[286,240],[312,309],[354,435],[437,515]]){
      const out=await p.evaluate(({w,h,modes})=>{
        const fld=document.querySelector('.playfield');fld.style.cssText=`width:${w}px;height:${h}px`;
        const stats={cases:0,min:[1000,''],overflow:0,errors:[]};
        function warn(issue){stats.overflow++;if(!stats.errors.some(x=>x[0]===issue[0]&&x[1]===issue[1]))stats.errors.push(issue)}
        for(const m of modes)for(let l=0;l<18;l++)for(let j=0;j<8;j++){
          const g=Math.floor(l/3)+1,d=l%3,s=Science.modes[m];
          const q=Science.task(m,g,d,[2351*j+1258*l,j]);
          for(const b of [q.start,q.answer]){
            fld.innerHTML=s.html(q,b);
            stats.cases++;
            for(const el of document.querySelectorAll('button,.pl-wrap,.pl-strata,.pl-rock-row,.pl-phase,.pl-tides')){
              const r=el.getBoundingClientRect();
              if(el.tagName==='BUTTON'){
                const size=Math.min(r.width,r.height);
                if(size<stats.min[0])stats.min=[size,m,q.type];
                const hit=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);
                if(!el.contains(hit))warn([q.type,el.className,'bad hit',hit?.className]);
              }
              const x=Math.max(-r.left,r.right-w,r.bottom-h,-r.top,el.scrollWidth-el.clientWidth,el.scrollHeight-el.clientHeight);
              if(x>2)warn([q.type,el.className,el.innerText,x,r.x,r.y,r.width,r.height]);
            }
          }
        }
        return stats;
      },{w,h,modes});
      console.log(w,h,out.cases,out.min,out.overflow,out.errors);report.screens[`${w}x${h}`]=out;
    }
    await p.close();
    for(const [w,h] of [[270,200],[354,435]]){
      const preview=await browser.newPage({viewport:{width:(w+12)*4,height:(h+58)*4},reducedMotion:'reduce'});
      await preview.setContent(html);
      await preview.evaluate(({modes,w,h})=>{
        document.body.innerHTML='';document.documentElement.style.fontSize='14px';document.body.style.cssText=`min-height:0;background:#00455a;display:grid;grid-template-columns:repeat(4,${w+12}px);`;
        for(const m of modes)for(let j=0;j<4;j++){
          const q=Science.task(m,4,2,[12163+j*224,j]);
          document.body.insertAdjacentHTML('beforeend',`<div style="height:${h+58}px;display:block;padding:6px;text-align:center"><b style="font-size:17px;color:#ffda75">${q.goal}</b><br>${q.instruction}<div class="playfield" style="width:${w}px;height:${h}px">${Science.modes[m].html(q,q.start)}</div></div>`);
        }
      },{modes,w,h});
      await preview.screenshot({path:path.join(output,w+'.png')});
      await preview.close();
    }
  }finally{await browser.close()}
}
(async()=>{
  logic();console.log(report.total,report.skills);
  if(!process.argv.includes('--logic')){
    await layout();fs.writeFileSync(path.join(__dirname,'planet-results.json'),JSON.stringify(report,null,2));
    assert(!Object.values(report.screens).some(x=>x.overflow));
  }
})().catch(err=>{console.error(err);process.exit(1)});
