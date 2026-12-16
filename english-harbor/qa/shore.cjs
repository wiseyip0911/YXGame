'use strict';
// Compare each tier to the complete pre-expansion release, including the
// 13,374 formerly available rows and 18,019 offline clips.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const dir=path.join(__dirname,'../dist'),before={},now={};
const report={previous:0,added:0,total:0,banks:{},previousClips:0,currentClips:0};
const title={lexicon:'LEX',routes:'ROUTES',phrases:'LINES',dialog:'TALKS'};
const increase={lexicon:60,routes:192,phrases:120,dialog:132};
const utter=row=>row.w||row.q||(row.text?row.text.replace('_',row.a):row.parts.join(' ')+row.end);
const norm=row=>utter(row).toLowerCase().replace(/[^a-z]/g,'');
const primary=new Set(),added=new Set();
for(const [file,key] of Object.entries(title)){
  const full=fs.readFileSync(path.join(dir,file+'.js'),'utf8'),original=full.split('// Shore additions')[0];
  vm.runInNewContext(original,before);
  vm.runInNewContext(full,now);
  const prev=before[key],curr=now[key],plus=curr.slice(prev.length);
  assert.equal(JSON.stringify(prev),JSON.stringify(curr.slice(0,prev.length)),file);
  assert.equal(plus.length,increase[file]*18,file);
  for(const r of prev)primary.add(norm(r));
  report.previous+=prev.length;
  report.added+=plus.length;
  report.total+=curr.length;
  report.banks[file]={previous:prev.length,total:curr.length,added:plus.length,perTier:increase[file],
    families:new Set(plus.map(r=>r.family||r.topic||r.skill)).size,
    abilities:new Set(plus.map(r=>r.skill||r.topic)).size};
  for(let g=1;g<=6;g++)for(let d=0;d<=2;d++){
    const rows=plus.filter(r=>r.g===g&&r.d===d);
    assert.equal(rows.length,increase[file],file+g+d);
    assert(curr.filter(r=>r.g===g&&r.d===d).length<=512);
  }
}
for(const key of Object.values(title)){
  for(const row of now[key].slice(before[key].length)){
    assert(!primary.has(norm(row)),utter(row));
    assert(!added.has(norm(row)),utter(row));
    added.add(norm(row));
  }
}
assert.equal(report.previous,13374);
assert.equal(report.total,22446);
const calls=now.TALKS.slice(before.TALKS.length),families=Map.groupBy(calls,row=>row.family);
assert.equal(families.size,198);
assert.equal(new Set(calls.map(x=>x.a.toLowerCase().replace(/[^a-z]/g,''))).size,calls.length);
for(const [name,rows] of families){
  assert.equal(rows.length,12,name);
  const choices=rows.map(t=>t.a).sort();
  for(const i of [0,1])assert.deepEqual(rows.map(t=>t.wrong[i]).sort(),choices,name);
}
report.distinctPrimaryBefore=primary.size;
report.distinctPrimaryAfter=primary.size+added.size;
if(!process.argv.includes('--text')){
  const full=fs.readFileSync(path.join(dir,'voices.js'),'utf8');
  const start=full.search(/\nObject\.assign\(globalThis\.VOICES\["[^"]+"\],\{[^\n]*?-ps\d+"/);
  assert(start>0,'Missing appended recordings');
  vm.runInNewContext(full.slice(0,start),before);
  vm.runInNewContext(full,now);
  for(const [bank,old] of Object.entries(before.VOICES)){
    for(const [word,location] of Object.entries(old)){
      assert.deepEqual([...now.VOICES[bank][word]],[...location],bank+' '+word);
      report.previousClips++;
    }
    report.currentClips+=Object.keys(now.VOICES[bank]).length;
  }
  assert.equal(report.previousClips,18019);
  fs.writeFileSync(path.join(__dirname,'shore-results.json'),JSON.stringify(report,null,2));
}
console.log(report);
