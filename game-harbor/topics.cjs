// Generate a finite dictionary from shipped lessons, never a child's input.
// The browser only sends an integer. Unknown skills fall back to the game.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
function load(subject,names){
  const scope=vm.createContext({},{codeGeneration:{strings:false,wasm:false}});
  for(const name of names.split(' ')){
    const file='site/'+subject+'/'+name+'.js';
    vm.runInContext(fs.readFileSync(file,'utf8'),scope,{filename:file,timeout:10000});
  }
  return scope;
}
function key(name){
  let hash=2166136261;
  for(const c of name)hash=Math.imul(hash^c.codePointAt(0),16777619);
  return hash>>>0;
}
module.exports=function catalog(){
  const {Bay:B}=load('math','fish-math bay-core');
  const en=load('english','lexicon phrases routes dialog game');
  const {CodeBay:C}=load('code','core gear route lab expedition');
  const {Science:S}=load('science','science habitat physics light power orbit lab life planet forge motion-bay wild-bay prism sonar atlas predict field-life field-planet field-forge tide-life tide-planet tide-forge tide-motion field tide-play');
  const result={};
  function collect(subject,mode,values){
    const dict=result[subject+'/'+mode]={};
    for(const s of new Set(values)){
      if(!s)continue;
      assert.equal(typeof s,'string');
      const code=key(s);
      assert(code>0&&!dict[code]);
      dict[code]=s;
    }
    assert(Object.keys(dict).length);
  }
  for(const mode of Object.keys(B.modes)){
    const ids=mode==='fish'?['add','sub','mul','div']:[];
    if(mode!=='fish')for(let g=1;g<=6;g++)for(let d=0;d<3;d++)ids.push(...B.skills(mode,g,d));
    collect('math',mode,ids.map(id=>B.names[id]));
  }
  for(const [m,game] of Object.entries(en.Harbor.modes)){
    const bank={words:en.LEX,tide:en.ROUTES,lines:en.LINES,calls:en.TALKS}[game.bank];
    collect('english',m,bank.map(item=>item.topic||item.skill));
  }
  for(const [m,game] of Object.entries(C.games))collect('code',m,game.skills);
  for(const [m,game] of Object.entries(S.modes)){
    const values=[game.skill,game.predictSkill,...S.catalog[m].map(r=>r.goal)];
    for(let i=0;i<144;i++){
      const d=i%3,g=1+Math.floor(i/3)%6;
      const seed=Math.imul(i+1,2654435761)>>>0;
      values.push(S.task(m,g,d,[seed,i,2]).skill);
      if(S.tideModes.includes(m))values.push(S.task(m,g,d,[seed,i,4]).skill);
    }
    collect('science',m,values);
  }
  assert.equal(Object.keys(result).length,85);
  fs.writeFileSync('server/topics.json',JSON.stringify(result,null,1)+'\n');
  console.log('Verified knowledge dictionary for',Object.keys(result).length,'games');
};
