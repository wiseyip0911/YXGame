'use strict';
const {chromium}=require('./playwright.cjs');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const base=process.env.SCIENCE_URL||'http://127.0.0.1:41737/';
require('../dist/science.js');
require('../dist/sonar.js');
const report={charts:0,reflections:0,retries:0,interruptions:0,replays:0,errors:[]};
const distance=(a,b)=>(a%5-b%5)**2+(Math.floor(a/5)-Math.floor(b/5))**2;
function sonar(){
  const spec=Science.modes.sonar;
  for(let i=0;i<24000;i++){
    const q=Science.task('sonar',0,i%3,[i*35297,i,2]);
    const {spots,probes,radii,target,kind}=q,all=[...spots,...probes];
    assert.equal(new Set(all).size,all.length);
    assert(all.every(v=>v>=0&&v<25));
    const answer=spots.filter(v=>probes.every(p=>distance(v,p)===distance(target,p)));
    assert.deepEqual(answer,[target]);
    if(kind===2){
      assert(radii.every(v=>Number.isFinite(v)));
      assert.equal(distance(probes[0],target),Math.round((q.far?Math.max(...radii):Math.min(...radii))**2));
    }
    if(probes.length===2)for(const p of probes)assert(spots.filter(v=>distance(v,p)===distance(target,p)).length>1);
    if(probes.length===3){
      assert.equal(spots.filter(v=>probes.slice(0,2).every(p=>distance(v,p)===distance(target,p))).length,2);
      report.reflections++;
    }
    const r=Science.clone(q.start);
    assert.equal(spec.apply(q,r,'x'+target),undefined);
    for(let j=0;j<probes.length;j++)spec.apply(q,r,spec.action(q,r).key);
    for(const v of spots){
      const b=spec.apply(q,r,'x'+v);
      assert.equal(spec.check(q,b),target===v);
      if(target!==v)assert(spec.error(q,b).length);
    }
    report.charts++;
  }
}
async function test(browser,width,height){
  const p=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true});
  p.on('pageerror',e=>report.errors.push(e.message));
  p.on('response',r=>{if(r.status()>=400)report.errors.push(r.url())});
  p.setDefaultTimeout(9000);p.setDefaultNavigationTimeout(30000);
  await p.addInitScript(()=>{let seed=47201;Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)});
  const loc=(a,v)=>p.locator(`[data-act="${a}"]`+(v===undefined?'':`[data-v="${v}"]`));
  const tap=(a,v)=>loc(a,v).tap();
  const read=()=>p.evaluate(()=>{
    const r=Logbook.read('r'+location.hash.split('/').at(-1)),q=Science.current(r);
    return {r,q,keys:Science.modes[r.m].solve(q,r.b)};
  });
  const next=()=>loc('next').waitFor();
  const shot=async name=>{await p.screenshot({path:`qa/screens/${width}-${name}.png`})};
  const solve=async()=>{for(const k of (await read()).keys)await tap('change',k)};
  await p.goto(base);await tap('island',3);await tap('level',2);
  await tap('open','safari');
  const {q:fish}=await read();
  const wrong=fish.subjects.findIndex((_,i)=>!fish.answer.includes(i));
  for(const k of [wrong,...fish.answer.slice(1)])await tap('change',k);
  assert.equal((await read()).r.note,'retry');report.retries++;
  await tap('test');
  assert.deepEqual((await read()).r.b,fish.answer.slice(1));
  await tap('change',fish.answer[0]);await next();assert.equal((await read()).r.results[0],1);
  await tap('menu');
  // Load a pre-expansion voyage to exercise all four original sonar puzzles,
  // including the saved-state upgrade path. Mixed voyages run in matrix.cjs.
  await p.evaluate(()=>{
    const r=Science.round('sonar',0,2,{},false,343);
    r.qs=r.qs.map((card,i)=>[card[0],i,2]);r.b=Science.clone(Science.current(r).start);
    Logbook.round(r);
  });
  await tap('open','sonar');
  for(let i=0;i<4;i++){
    const {q}=await read();
    for(let j=0;j<q.probes.length;j++)await tap('test');
    await p.waitForTimeout(930);await shot('echo-'+i);
    assert(await p.locator('.sn-buoy').count()===q.probes.length);
    if(i===0){
      await tap('change','x'+q.spots.find(v=>v!==q.target));
      const saved=await read();assert.equal(saved.r.note,'retry');
      await p.reload();await loc('test').waitFor();assert.deepEqual((await read()).r,saved.r);
      await tap('test');report.retries++;
    }
    await tap('change','x'+q.target);await next();await tap('next');
  }
  assert.equal(await p.locator('.scorecard .k1').count(),1);
  await tap('menu');await tap('log');await tap('cards','sonar');assert.equal(await p.locator('.cards li').count(),4);
  await tap('close');await tap('review','sonar');assert((await read()).r.review);
  await solve();await next();report.replays++;
  await tap('menu');
  for(const m of ['drift','ramp']){
    await tap('open',m);await solve();const before=await read();await tap('test');
    await p.waitForSelector('.playfield[inert]');await tap('pause');await tap('resume');
    assert.deepEqual((await read()).r,before.r);
    await tap('test');await tap('menu');await tap('open','prism');
    const after=await read();await p.waitForTimeout(2160);
    assert.deepEqual((await read()).r,after.r);
    await tap('menu');await tap('open',m);assert.deepEqual((await read()).r,before.r);
    await tap('test');await next();assert.equal((await read()).r.results.length,1);report.interruptions+=2;
    await tap('menu');
  }
  for(const m of ['bloom','prism','sonar','safari','ramp','drift']){
    await tap('open',m);
    if((await read()).r.done)await tap('next');
    await tap('hint');await tap('hint');await tap('test');await next();
    assert.equal((await read()).r.results.at(-1),3);await tap('menu');
  }
  await p.close();
}
(async()=>{
  sonar();
  if(process.argv.includes('--model'))return console.log(report);
  const b=await chromium.launch({channel:'chrome',headless:true});
  try{for(const [w,h] of [[320,480],[390,844]])await test(b,w,h)}finally{await b.close()}
  assert.deepEqual(report.errors,[]);
  fs.writeFileSync('qa/curiosity-results.json',JSON.stringify(report,null,2));console.log(report);
})().catch(e=>{console.error(e);process.exitCode=1});
