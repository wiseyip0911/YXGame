'use strict';
// Exercise the original game scripts unchanged, with the shared links injected
// in memory. No server or public DNS is needed for this test.
const path = require('node:path');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const {chromium} = require('../../science-harbor/qa/playwright.cjs');
const dist = { math:'marble-island', english:'english-harbor', science:'science-harbor' };
const base = 'http://localhost/';
const link = 'a[data-hub-switch]:visible';
const injected = '<link rel="stylesheet" href="../shared/switcher.css"><script src="../shared/switcher.js"></script>';
const errors = [];
let checks = 0;
async function mock(route) {
  const {origin,pathname} = new URL(route.request().url());
  assert.equal(origin, new URL(base).origin);
  if (pathname === '/') return route.fulfill({contentType:'text/html',body:'<title>Harbor</title>'});
  const [,subject,...parts] = pathname.split('/');
  const folder = subject === 'shared' ? path.resolve(__dirname,'../shared') : path.resolve(__dirname,'../..',dist[subject],'dist');
  const file = path.join(folder,...parts,pathname.endsWith('/')?'index.html':'');
  if (file.endsWith('index.html')) return route.fulfill({contentType:'text/html',body:fs.readFileSync(file,'utf8').replace('</body>',injected+'</body>')});
  return route.fulfill({path:file});
}
async function run(browser,subject,width,height) {
  const page = await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
  page.setDefaultTimeout(5000);
  page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',mock);
  const home = () => page.goto(base+subject+'/');
  const visit = async (stage) => {
    const a = page.locator(link);
    await a.waitFor();
    assert.equal(await a.count(),1);
    assert.equal(await a.getAttribute('href'),'../');
    assert.equal(await a.innerText(),'换科目');
    const failures = await a.evaluate(el => {
      const controls = [...el.parentElement.querySelectorAll('button, a')];
      return controls.flatMap(item => {
        const {left,right,top,bottom,width,height}=item.getBoundingClientRect();
        const name=item.textContent.trim()||item.getAttribute('aria-label');
        if (left<0||top<0||right>innerWidth+.5||bottom>innerHeight+.5||height<32||width<32) return [[name,'out of frame',left,right,top,bottom]];
        if(!item.contains(document.elementFromPoint((left+right)/2,(top+bottom)/2)))return [[name,'blocked']];
        return [];
      });
    });
    if (process.env.SWITCHER_SHOTS) await page.screenshot({path:path.join(process.env.SWITCHER_SHOTS,subject+'-'+width+'-'+stage+'.png')});
    assert.deepEqual(failures,[],subject+' '+width+' '+stage+': '+JSON.stringify(failures));
    checks++;
  };
  const goHub = async () => {
    await page.locator(link).tap();
    await page.waitForURL(base);
  };
  const tap = sel=>page.locator(sel+':visible').first().tap();
  const choose = ()=>tap(subject==='science'?'[data-act=island][data-v="3"]':'[data-act=grade][data-v="3"]');
  await home();await visit('home');await goHub();
  await home();await choose();await visit('menu');
  await tap('[data-act=home]');await page.locator('[data-act=grade]:visible,[data-act=island]:visible').first().waitFor();
  await choose();await goHub();
  await home();await choose();
  await tap(subject==='science'?'[data-act=open][data-v=safari]':subject==='math'?'[data-act=choose-game][data-mode=fish]':'[data-act=start]');
  await tap('[data-act=pause]');await visit('pause');
  await tap('[data-act=sound]');await visit('toggle');
  await goHub();
  await page.close();
}
(async()=>{
  const browser=await chromium.launch({channel:'msedge',headless:true});
  try{
    for(const subject of Object.keys(dist)){
      for(const [w,h] of [[320,480],[360,640],[390,844],[430,932]])await run(browser,subject,w,h);
    }
    assert.deepEqual(errors,[]);
    console.log({checks,errors});
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
