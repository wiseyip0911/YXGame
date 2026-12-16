'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path'),vm=require('node:vm');
function load(folder){
  const base=path.join(__dirname,'..',folder),ctx={};
  for(const file of ['lexicon','dialog','phrases','routes','game','voices'])vm.runInNewContext(fs.readFileSync(path.join(base,file+'.js'),'utf8'),ctx,{filename:file,timeout:12000});
  return ctx;
}
const old=load('history/basic'),current=load(process.env.EN_BANK||'dist');
const report={original:0,records:0,legacyClips:0,byGrade:{}};
for(let g=1;g<=6;g++){
  const counts={};report.byGrade[g]=counts;
  for(const m of ['fish','line','tide','radio']){
    counts[m]=[];
    for(let d=0;d<=2;d++){
      const deck=current.Harbor.deck(m,g,d),prev=old.Harbor.deck(m,g,d);
      assert.equal(new Set(deck.map(current.Harbor.utter)).size,deck.length);
      for(const [i,row] of prev.entries()){
        assert.equal(JSON.stringify(row),JSON.stringify(deck[i]),[m,g,d,i].join('-'));
        report.original++;
      }
      counts[m].push(deck.length);report.records+=deck.length;
    }
  }
}
for(const [name,terms] of Object.entries(old.VOICES)){
  for(const [text,cue] of Object.entries(terms)){
    assert.deepEqual([...current.VOICES[name][text]],[...cue],name+' '+text);
    report.legacyClips++;
  }
}
assert.equal(report.records,22446);
assert.equal(report.original,1134);
fs.writeFileSync(path.join(__dirname,'bank-results.json'),JSON.stringify(report,null,2));
console.log(report.original,report.records,report.legacyClips);
