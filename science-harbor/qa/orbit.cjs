const {chromium}=require('./playwright.cjs'),assert=require('node:assert/strict'),fs=require('node:fs');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 const report=[];
 for(const [width,height] of [[320,480],[390,844]]){
  const p=await browser.newPage({viewport:{width,height},isMobile:true,hasTouch:true});
  const cdp=await p.context().newCDPSession(p);
  p.setDefaultTimeout(3000);
  await p.goto('http://127.0.0.1:41737/#menu/6/2/1');
  const tap=async(a,k)=>p.locator(`[data-act=${a}]`+(k==null?'':`[data-v="${k}"]`)).tap();
  await tap('music');await tap('sound');
  for(const delay of [0,50,110,240,440,700,1050]){
    await tap('open','moon');await tap('change',0);
    const rr=await p.locator('.orbit').boundingBox();
    const ev=async(type,k)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:k==null?[]:[{x:rr.x+rr.width*(.5+.39*Math.cos(k*Math.PI/4)),y:rr.y+rr.height*(.5-.39*Math.sin(k*Math.PI/4)),id:7}]});
    await ev('touchStart',0);
    for(let i=1;i<=6;i++)await ev('touchMove',i*.5);
    await ev('touchEnd');await p.waitForTimeout(delay);
    await tap('menu');await p.waitForSelector('.menu');
    assert.deepEqual(await p.evaluate(()=>Logbook.read('rmoon').b),[3]);
    report.push({width,height,delay});
  }
  await p.close();
 }
 await browser.close();fs.writeFileSync('qa/orbit-results.json',JSON.stringify(report));console.log('drag and return',report.length);
})().catch(e=>{console.error(e);process.exit(1)});
