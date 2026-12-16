// Curated word families. Select only unique headwords and distinct meanings;
// preserve common English letter groups when setting the number of game tiles.
'use strict';
const fs=require('fs'),path=require('path'),vm=require('vm');
process.chdir(path.join(__dirname,'..'));
const file='dist/lexicon.js',scope={},marker='// Shore additions';
const before=fs.readFileSync(file,'utf8').split(marker)[0].trimEnd();
vm.runInNewContext(before,scope);
const words=new Map(scope.LEX.map(x=>[x.w,x.zh])),meanings=new Map(scope.LEX.map(x=>[x.zh,x.w]));
const chunks=new Set('ai au ay ar aw air are all ee ea ea ew ie ie ir oo ou ow oi oy oa or ue ur ei ea ee ear eer igh ight ing ed er ly le ph ck ch sh tch th ng nk kn wr wh qu oa tion ment ness ble ous ful able less ty ate al ive ing tion cian sion'.split(' '));
const targets=[[2,3,3],[3,3,4],[3,4,4],[4,4,5],[4,5,5],[5,5,6]];
function unique(w,parts,prefix=''){
  if(!w.startsWith(prefix))return 0;
  if(parts.length===0)return 1;
  let count=0;
  for(const p of new Set(parts)){
    const rest=parts.slice();rest.splice(rest.indexOf(p),1);
    count+=unique(w,rest,prefix+p);
    if(count>1)break;
  }
  return count;
}
function split(w,target){
  const parts=[];
  let best=-Infinity,result;
  function search(i,n,total){
    if(!n){
      if(i===w.length&&total>best&&new Set(parts).size>=2&&unique(w,parts)===1){
        best=total;result=parts.slice();
      }
      return;
    }
    for(let j=1;j<=4;j++){
      const left=w.length-i-j;
      if(left<n-1||left>(n-1)*4)continue;
      const part=w.slice(i,i+j),points=chunks.has(part)?4:j===1?1:j===2?0:j===3?-2:-6;
      parts.push(part);search(i+j,n-1,total+points);parts.pop();
    }
  }
  for(let delta=0;delta<6;delta++)for(const n of [target-delta,target+delta])if(n>=2&&n<=6&&!result)search(0,n,0);
  if(!result)throw Error(w);return result;
}
const rows=[],errors=[],topics=new Set(scope.LEX.map(x=>''+x.g+x.d+x.topic));
let g,d;
for(const line of fs.readFileSync('tools/shore-words.txt','utf8').trim().split(/\r?\n/)){
  if(!line.trim())continue;
  if(line.startsWith('@')){g=+line[1];d=+line[2];continue}
  const [topic,...items]=line.trim().split(/\s+/);
  const key=''+g+d+topic,problems=[];
  if(topics.has(key))problems.push('duplicate topic');
  topics.add(key);
  let count=0;
  for(const part of items){
    if(count===6)break;
    const [,w,zh,pic='']=part.match(/^([a-z]{3,11})([\u4e00-\u9fff]{1,6})(.*)$/u)||[];
    if(!w||/[\u4e00-\u9fff]/.test(pic)||words.has(w)||meanings.has(zh)){
      problems.push(part+(meanings.has(zh)?'='+meanings.get(zh):''));continue;
    }
    words.set(w,zh);meanings.set(zh,w);
    const usePic=pic&&!scope.LEX.concat(rows).some(x=>x.g===g&&x.d===d&&x.pic.replaceAll('\uFE0F','')===pic.replaceAll('\uFE0F',''));
    rows.push({w,zh,pic:usePic?pic:'',chunks:split(w,targets[g-1][d]),g,d,topic});
    count++;
  }
  if(count!==6||problems.includes('duplicate topic'))errors.push(key+' '+count+' '+problems.join(','));
}
if(errors.length){console.log(errors.join('\n'));process.exit(1)}
console.log(rows.length,'new words, pictured',rows.filter(x=>x.pic).length);
if(rows.length===1080){
  const data=rows.map(o=>[o.g,o.d,o.topic,o.chunks.join('-'),o.zh,o.pic].join('|')).join('\n');
  fs.writeFileSync(file,before+'\n'+marker+' · tools/shore-lexicon.cjs\n(()=>{for(const row of '+JSON.stringify(data)+'.split("\\n")){const [g,d,topic,pattern,zh,pic]=row.split("|");const chunks=pattern.split("-");globalThis.LEX.push({w:chunks.join(""),zh,pic,g:+g,d:+d,topic,chunks})}})();\n');
}
