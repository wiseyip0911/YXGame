'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
function read(path,extra=[]){
  const scope={};
  for(const k of ['science','habitat','physics','light','power','orbit','lab',...extra])vm.runInNewContext(fs.readFileSync(path+'/'+k+'.js','utf8'),scope);
  return scope.Science;
}
const old=read('history/first');
const S=read('dist',['life','planet','forge','motion-bay','wild-bay','prism','sonar','atlas','predict']);
const report={legacy:0,challenge:0,sequence:0,stops:0,skills:{},byYear:{}};
for(const m of Object.keys(old.modes))for(let g=1;g<=6;g++)for(let d=0;d<3;d++){
  const r=old.round(m,g,d,{trips:3},false,2263);
  for(const card of r.qs){
    assert.equal(JSON.stringify(S.task(m,g,d,card)),JSON.stringify(old.task(m,g,d,card)));
    report.legacy++;
  }
}
for(const g of [0,1,2,3,4,5,6]){
  const tally={};
  for(const m of S.zones.flatMap(z=>z.ids)){
    const names=new Set();const spec=S.modes[m];
    for(let d=0;d<3;d++){
      for(let j=0;j<48;j++){
        const q=S.task(m,g,d,[3461*j+g+d,j,2]);
        names.add(q.skill);(report.skills[m]??=new Set()).add(q.skill);
        if(spec.predictSkill&&j%4===2){
          report.challenge++;
          assert(q.prediction);assert.equal(q.skill,spec.predictSkill);
          const sample=spec.html(q,q.start);
          assert(!sample.includes('optics spark')&&!sample.includes('reflector lit')&&!sample.includes('lamp on')&&!sample.includes('<polyline'));
          if(m==='light')assert(!sample.includes('data-v="0" aria-label="第'));
          for(const n of q.choices.keys()){
            assert.equal(spec.check(q,[n]),n===q.correct);
          }
        }
      }
    }
    tally[m]=names.size;
  }
  report.byYear[g]=tally;
}
for(const k of Object.keys(report.skills))report.skills[k]=[...report.skills[k]];
for(const [i,stops] of S.routes.entries()){
  for(let g=0;g<7;g++)for(let d=0;d<3;d++)for(let turn=0;turn<4;turn++){
    const r=S.cruise(stops.slice(1),g,d,i,turn,3782+g+d+turn);
    for(let k=0;k<4;k++){
      const q=S.current(r),spec=S.modes[q.m];
      assert.equal(r.m,stops[k+1]);
      assert.equal(r.qs[k][1]%4,(turn+k)%4);
      for(const key of spec.solve(q,r.b))S.edit(r,key);
      assert.equal(S.test(r),'success');assert.equal(S.next(r),k===3);
      report.stops++;
    }
    report.sequence++;
  }
}
console.log(report.legacy,report.challenge,report.sequence,report.stops,Object.values(report.skills).flat().length);
fs.writeFileSync('qa/overlap-results.json',JSON.stringify(report,null,2));
