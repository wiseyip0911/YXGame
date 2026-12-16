'use strict';
const {chromium} = require('./playwright.cjs');
const path = require('node:path');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const url = process.env.FISH_URL || 'http://127.0.0.1:41735/';
const report = {checks:[], errors:[]};

async function test(browser) {
  const p = await browser.newPage({viewport:{width:390,height:844}, isMobile:true, hasTouch:true, locale:'zh-CN'});
  p.setDefaultTimeout(5500);
  p.on('pageerror', e => report.errors.push(String(e)));
  await p.goto(url + '#isle/3/2/radio');
  await p.locator('.station-title h1').waitFor();
  const shot = name => p.screenshot({path:path.join(__dirname, 'screens', 'stage-' + name + '.png')});
  await shot('radio');
  await p.locator('[data-b="submit"]').tap();
  await p.locator('.verdict.retry').waitFor();
  await p.waitForTimeout(260);
  await shot('radio-miss');
  await p.locator('.verdict.retry').waitFor({state:'detached'});
  await shot('radio-help');
  for (const [width,height,top=0,bottom=0] of [[320,480],[360,540],[320,568],[360,640],[375,667],[390,844],[412,915],[430,932],[393,852,59,34],[375,635,20,34],[393,710,47,34],[568,320],[844,390],[1280,760]]) {
    await p.setViewportSize({width,height});
    await p.evaluate(([t,b])=>{
      document.documentElement.style.setProperty('--safe-t',t+'px');
      document.documentElement.style.setProperty('--safe-b',b+'px');
    },[top,bottom]);
    const vertical = height > width || height > 560;
    const inspect = [320,390,393].includes(width);
    const suffix = height<560 || height===710 ? width+'x'+height : width;
    const checkButton = async (selector, context) => {
      const r = await p.locator(selector).last().boundingBox();
      if (!r || r.y+r.height>height-bottom+1) report.errors.push([width,height,context,r]);
    };
    if (vertical) {
      await p.goto(url+'#fishery');
      await p.locator('.grade-f').first().waitFor();
      await checkButton('.grade-f','grade');
      if (inspect) await shot('home-'+suffix);
      await p.locator('[data-act="grade"][data-v="3"]').tap();
      await p.locator('.island-card').first().waitFor();
      await checkButton('.island-card','menu');
      if (inspect) await shot('menu-'+suffix);
      await p.locator('[data-mode="fish"]').tap();
      await p.locator('#pond').waitFor();
      const water = await p.locator('#pond').boundingBox();
      if (water.height/(height-top-bottom)<.54) report.errors.push([width,'pond',water]);
      await checkButton('.basket-bar','fish');
      if (inspect) await shot('fish-'+suffix);
      await p.locator('[data-act="bay-return"]').tap();
      await p.locator('.island-card[data-mode="radio"]').tap();
      await p.locator('#bay-board').waitFor();
    }
    // Select one fixture per skill in this browser's disposable store. The normal
    // playthrough suite independently solves the real questions with touch input.
    const samples = await p.evaluate(([top,bottom]) => {
      const $ = s => document.querySelector(s), r = s => $(s).getBoundingClientRect();
      const cases = [], seen = new Set(), sizes = [];
      for (const m of ['radio','reef','dock','buoy']) for (let g=6; g>0; g--) for (let d=2; d>=0; d--) {
        for (const skill of Bay.skills(m,g,d)) {
          if (seen.has(skill)) continue;
          seen.add(skill);
          const run = BaySave.start(m,g,d,[skill]);
          const task = BaySave.current(run);
          if (m === 'buoy') run.board = task.aim > 0 ? 0 : task.n;
          if (m === 'radio' && !Array.isArray(task.goal)) run.board = task.goal > 0 ? 0 : 1;
          BaySave.save(run);
          BayUI.mount(m,g,d);
          const problems = [];
          const verify = (ok, why) => { if (!ok) problems.push(why); };
          const goal = r('.station-title h1'), flag = r('.goal-flag'), map = r('#bay-board');
          const submit = r('[data-b=submit]');
          verify(flag.top >= 0 && flag.bottom <= goal.top+1 && goal.bottom < map.bottom, 'objective spacing');
          verify(goal.left >= 0 && goal.right <= innerWidth && goal.bottom < innerHeight, 'offscreen objective');
          verify($('.goal-flag').textContent.includes('目标') && $('.goal-flag img').naturalWidth, 'no objective');
          verify(document.documentElement.scrollWidth <= innerWidth, 'page width');
          verify(submit.bottom <= innerHeight-bottom+1, 'button at ' + Math.round(submit.bottom));
          const checkSpeech = name => {
            const bubble = r('.speech'), scene = r('.station-postcard');
            verify(bubble.top >= scene.top-1 && bubble.bottom <= flag.top+4 && bubble.left>=scene.left && bubble.right<=scene.right, name+' outside illustration');
          };
          if (innerHeight>innerWidth || innerHeight>560) {
            const partition = map.height/(innerHeight-top-bottom);
            sizes.push(Math.round(partition*100));
            verify(partition>.4, 'board only '+Math.round(partition*100)+'%');
            verify(submit.bottom >= (innerHeight-bottom)*.88, 'button too high');
            verify(r('.bay-mast').top>=top && r('.bay-mast').bottom<=goal.top, 'mast');
            verify(r('.board-caption').bottom<=submit.top+1, 'overlapping buttons');
            verify(submit.height>=44 && r('[data-b=hint]').height>=44, 'button height');
            verify(map.bottom<=submit.top+1 && map.top>goal.bottom,'board outside play area');
            for (const el of document.querySelectorAll('.bar-grid,.garden-grid,.trend-chart svg,.boat-pair,.ship,.axis-flag small,.load-range')) {
              const frame=el.getBoundingClientRect();
              verify(frame.left>=map.left-1 && frame.right<=map.right+1 && frame.bottom<=r('.board-caption').top+1, el.className+' overflows');
            }
            $('[data-b=hint]').click();
            checkSpeech('hint');
          }
          $('[data-b=submit]').click();
          const ribbon = r('.verdict-art'), signal = r('.speech'), nextSubmit = r('[data-b=submit]');
          const cx = ribbon.x+ribbon.width/2, cy = ribbon.y+ribbon.height/2;
          verify(map.left < cx && cx < map.right && map.top < cy && cy < map.bottom, 'off-board reaction');
          verify(!document.elementFromPoint(cx,cy)?.closest('#stage-effect'), 'captured pointer');
          verify(!$('#station-controls .station-note') && !!$('.station-postcard .speech'), 'message placement');
          verify(signal.top >= 0 && signal.bottom <= flag.top+4, 'speech overlaps objective');
          verify(Math.abs(r('#bay-board').top-map.top) < 1 && Math.abs(submit.top-nextSubmit.top) < 1 &&
            Math.abs(submit.left-nextSubmit.left) < 1, 'moving controls');
          verify(Math.abs(r('.station-title h1').top-goal.top)<1, 'goal moved');
          HarborEffects.clearBurst();
          if (innerHeight>innerWidth || innerHeight>560) checkSpeech('reply');
          if (problems.length) cases.push({skill,problems});
        }
      }
      return {skills:seen.size, issues:cases, minPlayPercent:sizes.length?Math.min(...sizes):undefined};
    },[top,bottom]);
    report.checks.push({width,height,top,bottom,...samples});
    if (inspect) {
      for (const spec of [['reef',6,2,'volume'],['dock',6,2,'arrival'],['buoy',3,0,'hop'],['radio',6,2,'whole'],['radio',5,1,'trend'],['radio',6,2,'mean'],['radio',3,2,'scale']]) {
        await p.evaluate(([m,g,d,id])=>{BaySave.start(m,g,d,[id]); BayUI.mount(m,g,d)},spec);
        await shot(spec[3]+'-'+suffix);
      }
    }
    if (vertical) {
      // Restore completed runs with errors so both retry and replay are available.
      await p.evaluate(() => {
        const r = BaySave.start('dock',6,2);
        for (let i=0; i<r.cards.length; i++) {
          r.board = Bay.handlers.dock.solution(BaySave.current(r));
          r.errors=1;
          BaySave.finish(r);
          BaySave.next(r);
        }
        BayUI.mount('dock',6,2);
        const fish = FishSave.fresh(6,2,-1);
        fish.hits = fish.deck.map((q,i) => [q.slice(4).findIndex(v => (v === FishMath.value(q)) === (i>2)),1030]);
        FishSave.save(fish);
      });
      await checkButton('[data-b=again]','dock replay');
      await checkButton('.arrival-content .back-bay','dock exit');
      if (height===480 || width===390) await shot('arrival-result-'+suffix);
      await p.goto(url+'#fish/6/2/mix');
      await p.locator('.result-actions').waitFor();
      await checkButton('[data-act=review]','fish review');
      await checkButton('.result-content [data-act=change]','fish exit');
      if (height===480 || width===390) await shot('fish-result-'+suffix);
    }
  }
  await p.close();
}
(async () => {
  const browser = await chromium.launch({channel:'chrome',headless:true});
  try { await test(browser); } finally { await browser.close(); }
  fs.writeFileSync(path.join(__dirname,'stage-results.json'), JSON.stringify(report,null,2)+'\n');
  console.log(JSON.stringify(report));
  assert(report.checks.every(s => !s.issues.length && s.skills===30));
  assert.deepEqual(report.errors, []);
})().catch(e => { console.error(e); process.exitCode=1; });
