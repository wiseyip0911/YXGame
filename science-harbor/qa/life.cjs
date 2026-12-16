'use strict';
  const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
  const root=path.join(__dirname,'../dist');
  require(path.join(root,'science.js'));require(path.join(root,'life.js'));
  const names=['garden','body','wild','micro'];
  const S=Science,stats={logical:0,randomWalks:0,combinations:0,skills:[],max:[0,0,0],layoutChecks:0,touches:0};
  function logic(){
    const skills=new Set();
    for(const m of names){
      const s=S.modes[m];
      for(let g=0;g<=6;g++)for(let d=0;d<=2;d++){
        stats.combinations++;
        for(let i=0;i<320;i++){
          const q=S.task(m,g,d,[4331*i+921,i,2]);
          skills.add(q.skill);
          const dims=[q.goal.length,q.instruction.length,q.idea.length];
          stats.max=dims.map((v,k)=>Math.max(stats.max[k],v));
          assert(q.goal&&q.instruction&&q.idea&&q.skill&&q.key);
          assert(dims[0]<=12&&dims[1]<=20&&dims[2]<=25&&q.skill.length<=8,JSON.stringify(q));
          assert(s.check(q,q.answer)&&!s.check(q,q.start),JSON.stringify(q));
          let b=S.clone(q.start);
          assert(s.clue(q,b)&&s.error(q,b));stats.logical++;
          const raw=s.html(q,b);
          const keys=Array.from(raw.matchAll(/data-v="([^"]*)"/g),z=>z[1]);
          assert(keys.length>1&&!raw.includes('undefined')&&!raw.includes('NaN'),JSON.stringify(q));
          const ctx=S.context(g,d,755*i+1,i);
          for(let j=0;j<=2;j++){
            if(j)for(let p=0;p<4+j;p++)b=s.apply(q,b,ctx.pick(keys))||b;
            if(!s.check(q,b))assert(s.clue(q,b)&&s.error(q,b));
            for(const k of s.solve(q,b)){
              assert(keys.includes(k),JSON.stringify({q,b,k}));b=s.apply(q,b,k);
            }
            assert(s.check(q,b),JSON.stringify({q,b}));if(j)stats.randomWalks++;
          }
        }
      }
    }
    stats.skills=[...skills];console.log(stats);
  }
  async function layout(){
    const {chromium}=require('./playwright.cjs');
    const b=await chromium.launch({headless:true,channel:'msedge'});
    try{
      const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
      p.setDefaultTimeout(6000);
      const errors=[];
      p.on('pageerror',e=>errors.push(e.message));
      const sizes=[[270,200],[284,228],[300,252],[320,275],[350,365],[358,420],[390,460],[430,520]];
      await p.route('http://localhost/**',r=>{
        const addr=new URL(r.request().url()).pathname;
        if(addr==='/')return r.fulfill({contentType:'text/html',body:'<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><link rel=stylesheet href="harbor.css"><link rel=stylesheet href="science.css"><link rel=stylesheet href="life.css"><div class="playfield"></div><script src="science.js"></script><script src="life.js"></script>'});
        return r.fulfill({path:path.join(root,addr)});
      });
      await p.goto('http://localhost/');
      await p.setViewportSize({width:450,height:650});
      const result=await p.evaluate(({names,sizes})=>{
        const S=Science,container=document.querySelector('.playfield');
        const bad=[],low=[],all=[];
        let checks=0;
        for(const [width,height] of sizes){
          let min=1e5;
          container.style.cssText=`width:${width}px;height:${height}px`;
          for(const m of names)for(let g=1;g<=6;g++)for(let d=0;d<=2;d++)for(let n=0;n<8;n++){
            const s=S.modes[m],q=S.task(m,g,d,[n+d*321+g*9281,n,2]);
            const b=n<4?q.start:q.answer;container.innerHTML=s.html(q,b);
            for(const node of container.querySelectorAll('button,.li-zone,.li-map,.li-hero,.li-trail,.li-name,.li-drawing,.li-glass,.li-art,.li-senses,.li-controls,.li-board,.li-tag')){
              const r=node.getBoundingClientRect();
              if(node.matches('button'))min=Math.min(min,r.width,r.height);
              const x=r.left,y=r.top,crop=node.scrollWidth-node.clientWidth,o=node.scrollHeight-node.clientHeight;
              if(x<-.7||y<-.7||r.right>width+1||r.bottom>height+1||r.width<2||r.height<2||((crop>2||o>2)&&!node.matches('.li-map,.li-glass,.li-zone,.li-drawing'))){
                bad.push({m,n,g,d,width,height,size:[r.width,r.height],cl:node.className,x,y,crop,o});
              }
            }
            checks++;
          }
          low.push([width,min]);
        }
        return {n:bad.length,bad:bad.slice(0,10),low,checks};
      },{names,sizes});
      stats.layoutChecks=result.checks;stats.issues=result.n;stats.minimum=result.low;console.log(result);
      await p.evaluate(()=>{
        const c=document.querySelector('.playfield');
        c.style.cssText='width:290px;height:225px';
        window.render=(m,n,d,seed)=>{
          const spec=Science.modes[m],q=Science.task(m,4,d,[seed,n,2]);
          let b=Science.clone(q.start);
          c.innerHTML=spec.html(q,b);
          c.onclick=e=>{
            const btn=e.target.closest('button');if(!btn)return;
            b=spec.apply(q,b,btn.dataset.v);c.innerHTML=spec.html(q,b);
          };
          window.check=()=>spec.check(q,b);
          return spec.solve(q,b);
        };
      });
      for(const m of names)for(let n=0;n<8;n++){
        const keys=await p.evaluate(({m,n})=>render(m,n,2,433*n+983),{m,n});
        for(const k of keys){
          await p.locator(`button[data-v="${k}"]`).tap();stats.touches++;
        }
        assert(await p.evaluate(()=>check()),m+' '+n);
      }
      console.log('touches',stats.touches,errors);
      for(const [width,height] of [[270,200],[350,365]]){
        await p.setViewportSize({width:width*4+24,height:height*4+24});
        await p.evaluate(async({width,height,names})=>{
          document.body.innerHTML='';
          document.body.style.cssText='display:grid;grid-template-columns:repeat(4,1fr);gap:4px';
          for(const m of names)for(let n=0;n<4;n++){
            const c=document.createElement('div');c.className='playfield';c.style.cssText=`width:${width}px;height:${height}px`;
            const q=Science.task(m,6,2,[389+n*843,n,2]);c.innerHTML=Science.modes[m].html(q,q.start);document.body.append(c);
          }
          await Promise.all([...document.images].map(im=>im.decode()));
        },{width,height,names});
        await p.screenshot({path:path.join(__dirname,`screens/life-${width}.png`)});
      }
      fs.writeFileSync(path.join(__dirname,'life-results.json'),JSON.stringify(stats,null,2));
      assert.deepEqual(errors,[]);assert.equal(result.n,0);
    }finally{await b.close()}
  }
  if(!process.argv.includes('--browser-only'))logic();
  if(!process.argv.includes('--logic-only'))layout().catch(e=>{console.error(e);process.exitCode=1});
