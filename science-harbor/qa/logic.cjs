'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
for(const k of ['science','habitat','physics','light','power','orbit','lab','life','planet','forge','motion-bay','wild-bay','prism','sonar','atlas','predict'])require('../dist/'+k+'.js');
for(const k of ['field-life','field-planet','field-forge','tide-life','tide-planet','tide-forge','tide-motion','field','tide-play'])require('../dist/'+k+'.js');
const S=Science,runs=Number(process.env.SCI_TRIALS||128);
const report={runs,combinations:0,stages:0,restored:0,modes:{}};
for(const [m,s] of Object.entries(S.modes)){
  let keys=new Set(),skills=new Set(),solutions=0;
  for(let l=0;l<21;l++){
    const g=Math.floor(l/3),d=l%3;
    for(let j=0;j<runs;j++){
      const q=S.task(m,g,d,[j*7321+l*4+3,j,2]);
      assert(q.key&&q.goal&&q.idea&&q.instruction&&q.skill);
      assert(!s.check(q,q.start)&&s.check(q,q.answer),JSON.stringify(q));
      let b=S.clone(q.start);
      const solution=s.solve(q,b);
      for(const k of solution)b=s.apply(q,b,k);
      assert(s.check(q,b),JSON.stringify({q,b,solution}));
      assert(s.html(q,b).includes('data-act="change"'));
      assert(s.error(q,q.start)&&s.clue(q,q.start));
      if(!q.prediction&&(m==='power'||m==='light')){
        for(let v=0;v<2**b.length;v++){
          const x=b.map((_,i)=>(v>>i)&1);
          if(s.check(q,x))solutions++;
        }
      }
      keys.add(q.key);skills.add(q.skill);report.stages++;
    }
    let st={};
    for(let j=0;j<3;j++){
      const r=S.round(m,g,d,st,false,12813+j);
      for(let i=0;i<4;i++){
        assert.equal(r.i,i);const q=S.current(r);
        assert.deepEqual(q,S.current(JSON.parse(JSON.stringify(r))));report.restored++;
        if(i===1){
          assert.equal(S.test(r),'retry');assert.equal(S.test(r),'retry');assert.equal(r.wrong.length,1);
        }
        if(i>=2)S.help(r);if(i===3)S.help(r);
        for(const k of s.solve(q,r.b))S.edit(r,k);
        assert.equal(S.test(r),'success');assert.equal(S.test(r),'skip');assert.equal(r.results[i],i);
        st=S.record(st,r);assert.equal(S.next(r),i===3);
      }
    }
    assert.deepEqual(st.counts,[3,3,3,3]);assert.equal(st.trips,3);assert(st.weak.length);
    const review=S.round(m,g,d,st,true,5813);
    assert(st.weak.some(z=>S.same(z,review.qs[0])));
    report.combinations++;
  }
  report.modes[m]={sampleLayouts:keys.size,skills:[...skills],...(solutions?{solutions}:{})};
  console.log(m,report.modes[m]);
}
fs.writeFileSync('qa/logic-results.json',JSON.stringify(report,null,2));console.log(report.combinations,report.stages,report.restored);
