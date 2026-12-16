'use strict';
// The next speaker responds to a real cue. Neighbouring responses form
// grammatical, same-situation distractors with no aggregate length bias.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const {sets,pool,expand,shuffle}=require('./shore-pools.cjs');
process.chdir(path.join(__dirname,'..'));
const marker='// Shore additions',file='dist/dialog.js',scope={};
const before=fs.readFileSync(file,'utf8').split(marker)[0].trimEnd();
for(const kind of ['routes','phrases','lexicon']) vm.runInNewContext(fs.readFileSync('dist/'+kind+'.js','utf8'),scope);
vm.runInNewContext(before,scope);
const clean=s=>s.toLowerCase().replace(/[^a-z]/g,'');
const spoken=new Set([
 ...scope.ROUTES.map(r=>r.text.replace('_',r.a)), ...scope.LINES.map(r=>r.parts.join(' ')+r.end),
 ...scope.TALKS.map(r=>r.q), ...scope.LEX.map(r=>r.w)
].map(clean));
const written=new Set(scope.TALKS.map(r=>r.zh));
const replies=new Set(scope.TALKS.map(r=>clean(r.a)));
const upper=s=>s[0].toUpperCase()+s.slice(1);
// #n and #z are the clue, #r and #h are the associated idea.
function linked(name,text){
  sets[name]=text.split(' ').map(token=>{
    const [,one,z,two,h]=token.match(/^([A-Za-z_'.,-]+)([\u4e00-\u9fff]+)\/([A-Za-z_'.,-]+)([\u4e00-\u9fff]+)$/)||[];
    if(!h)throw Error(token);
    const n=one.replaceAll('_',' '),r=two.replaceAll('_',' ');
    return {n,z,r,h,N:upper(n),R:upper(r)};
  });
}
const focus=process.argv.includes('--grade') ? +process.argv[process.argv.indexOf('--grade')+1] : 0;
const stages=focus ? [focus] : [5,6];
const read=file=>fs.readFileSync('tools/'+file+'.txt','utf8').trim();
const pools=['shore-links',...stages.map(g=>'shore-links-'+g).filter(file=>fs.existsSync('tools/'+file+'.txt'))];
for(const line of pools.map(read).join('\n').split(/\r?\n/)){
  const [name,...pairs]=line.split(' ');if(!name)continue;
  linked(name,pairs.join(' '));
}
function format(template,x,y){
  return template.replace(/([#%])([a-zA-Z])/g,(_,symbol,key)=>{
    const item=symbol==='#'?x:y;
    if(item[key]==null)throw Error(template+' '+key);
    return item[key];
  });
}
const source=['shore-calls',...stages.map(g=>'shore-'+g)].map(read).join('\n').split(/\r?\n/);
const out=[],issues=[];
let g=0,families=[];
function finish(){
  if(!g)return;
  if(families.length!==33){issues.push('grade '+g+' families '+families.length);return;}
  const length=rows=>rows.reduce((s,x)=>s+x.q.length,0);
  families.sort((a,b)=>length(a)-length(b));
  for(const [i,rows] of families.entries())for(const r of rows)out.push({...r,d:Math.floor(i/11)});
}
for(const line of source){
  if(!line.trim())continue;
  if(line.startsWith('@')){finish();g=+line.slice(1);families=[];continue}
  const [poolName,skill,tip,question,answer,meaning,response]=line.split('|');
  const seed=9000+100*g+families.length,items=shuffle(expand(poolName),seed),family='call'+seed;
  const options=items.map(e=>({...e, ...e.v&&{B:upper(e.b),K:upper(e.k)}}));
  const pair=question.includes('%');
  const rows=[];
  function make(x,y){
    const [q,a,zh,reply]=[question,answer,meaning,response].map(t=>format(t,x,y).replace(/(?<!十)二个/g,'两个'));
    return {g,q,a,zh,reply,tip,skill,family};
  }
  function acceptable({q,a,zh,reply}){
    return q.length<=54 && a.length<=36 && zh.length<=24 && reply.length<=18 &&
      !spoken.has(clean(q))&&!written.has(zh)&&!replies.has(clean(a)) && !/undefined|null/.test(q+a+zh+reply);
  }
  for(let attempt=0;attempt<100&&rows.length!==12;attempt++){
    rows.length=0;
    const distinct=[];
    for(const x of options){
      if(distinct.some(y=>y.z===x.z||clean(format(answer,x,x))===clean(format(answer,y,y)) ||
        !pair && (clean(format(question,x,x))===clean(format(question,y,y)) || format(meaning,x,x)===format(meaning,y,y))))continue;
      if(!acceptable(make(x,x))&&!options.some(y=>acceptable(make(x,y))))continue;
      distinct.push(x);
      if(distinct.length===12)break;
    }
    for(const [idx,x] of distinct.entries()){
      const r=make(x,distinct[(idx+1)%distinct.length]);
      if(acceptable(r))rows.push(r);
    }
    if(rows.length<12){
      if(!pair||distinct.length<12)break;
      shuffle(options,seed+attempt+1);
    }
  }
  if(rows.length<12||tip.length>19||skill.length>5){
    issues.push([family,rows.length,tip,question,answer,JSON.stringify(make(options[0],options[1]))].join(' '));
  } else {
    for(const [i,r] of rows.entries()){
      if(/\b[Aa] [aeiou]/.test(r.q+' '+r.a))issues.push(family+' CHECK article '+r.q+' '+r.a);
      // Avoid a second sensible response (e.g. using a phone to take photos).
      const steps=family==='call9201'?[2,7]:family==='call9408'?[4,9]:family==='call9317'?[1,6]:[1,7];
      r.wrong=steps.map(step=>rows[(i+step)%12].a);
      spoken.add(clean(r.q));written.add(r.zh);replies.add(clean(r.a));
    }
  }
  families.push(rows);
}
finish();
if(issues.length){console.log(issues.join('\n'));process.exit(1)}
if(process.argv.includes('--samples'))console.log(out.filter((r,i)=>i%12===0&&(!focus||r.g===focus)).map(r=>[r.family,r.q,r.a,r.zh,r.reply].join(' ')).join('\n'));
if(process.argv.includes('--write')){
  if(focus)throw Error('Validation mode');
  if(out.length!==2376)throw Error('Incomplete bank');
  const heading=marker;
  const data=out.map(({g,d,q,a,wrong,zh,reply,tip,skill,family})=>[g,d,q,a,...wrong,zh,reply,tip,skill,family].join('|')).join('\n');
  fs.writeFileSync(file,before.split('// Shore staging')[0].trimEnd()+'\n'+heading+' · tools/shore-calls.cjs\n(()=>{for(const row of '+JSON.stringify(data)+'.split("\\n")){const [g,d,q,a,b,c,zh,reply,tip,skill,family]=row.split("|");globalThis.TALKS.push({g:+g,d:+d,q,a,wrong:[b,c],zh,reply,tip,skill,family})}})();\n');
}
console.log(out.length+' new dialogues, '+out.length/12+' scenes');
