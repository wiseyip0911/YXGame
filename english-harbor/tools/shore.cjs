'use strict';
// Second expansion. Existing banks are read verbatim and kept as a prefix.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const {sets,expand,shuffle}=require('./shore-pools.cjs');
process.chdir(path.join(__dirname,'..'));
const marker='// Shore additions';
const names={routes:'ROUTES',phrases:'LINES',dialog:'TALKS',lexicon:'LEX'};
const args=process.argv.slice(2),kind=args[0],file='dist/'+kind+'.js',scope={};
if(!Object.hasOwn(names,kind))throw Error('Expected bank');
const old=fs.readFileSync(file,'utf8').split(marker)[0].trimEnd();
for(const id of Object.keys(names)){
  const source=fs.readFileSync('dist/'+id+'.js','utf8');
  vm.runInNewContext(Object.keys(names).indexOf(id)<Object.keys(names).indexOf(kind)?source:source.split(marker)[0],scope);
}
const clean=s=>s.toLowerCase().replace(/[^a-z]/g,'');
const sentence=r=>r.w||r.q||(r.parts?r.parts.join(' ')+r.end:r.text.replace('_',r.a));
const taken=new Set(Object.values(names).flatMap(key=>scope[key].map(x=>clean(sentence(x)))));
const labels=new Set(scope[names[kind]].map(r=>r.zh));
const stems=new Set(scope.ROUTES.map(r=>clean(r.text)));
const bad=new Set(scope.ROUTES.map(r=>clean(r.text.replace('_',r.b))));
const bags=new Set(scope.LINES.map(r=>r.parts.map(s=>s.toLowerCase()).sort().join('/')));
const lines=fs.readFileSync('tools/shore-'+kind+'.txt','utf8').split(/\r?\n/);
const out=[],counts={},queue={};
let g,d;
const punct={'.':'。','?':'？','!':'！'};
const format=(t,e)=>t.replace(/#([A-Za-z])/g,(_,k)=>{
  if(!Object.hasOwn(e,k))throw Error(k+' in '+t);
  return e[k];
}).replace(/ +/g,' ').replace(/ ([.?!])/g,'$1').trim();
function addRow(x){
  const s=sentence(x),k=clean(s);
  if(taken.has(k)||labels.has(x.zh)||/\b([a-z]+(?: [a-z]+)?) \1\b/i.test(s))return false;
  if(kind==='routes'){
    const blank=clean(x.text),no=clean(x.text.replace('_',x.b));
    if(stems.has(blank)||taken.has(no)||bad.has(k)||x.zh.length>16||x.a.length>12||x.b.length>12||
      x.text.length-1+Math.max(x.a.length,x.b.length)>48||/[^A-Za-z,.?! ']/.test(s))return false;
    stems.add(blank);bad.add(no);
  }
  if(kind==='phrases'){
    const bag=x.parts.map(s=>s.toLowerCase()).sort().join('/');
    if(bags.has(bag)||x.zh.length>16||x.parts.some(p=>p.length>15||!/^[A-Za-z]+(?: [A-Za-z]+)*$/.test(p))||
      new Set(x.parts.map(s=>s.toLowerCase())).size!==x.parts.length||s.length>60)return false;
    bags.add(bag);
  }
  labels.add(x.zh);taken.add(k);out.push(x);return true;
}
function prepare(line){
  if(line.startsWith('@')){g=+line[1];d=+line[2];queue[g+''+d]=[];return}
  const [head,zh]=line.split('|');
  const [pools,skill,shortTip,...rest]=head.split(' ');
  const tip=shortTip.replaceAll('_',' ').replace(/(thankyou|letus|hereis|wantsto|planto|whatcolor|helpus|lookat|howmany|infront|wouldliketo|willnot|forgetto)/g,x=>({
    thankyou:'thank you',letus:'let us',hereis:'here is',wantsto:'wants to',planto:'plan to',whatcolor:'what color',
    helpus:'help us',lookat:'look at',howmany:'how many',infront:'in front',wouldliketo:'would like to',willnot:'will not',forgetto:'forget to'
  })[x]);
  const frame=rest.join(' '),bins=queue[g+''+d];
  const family=(kind==='routes'?'rt':'ln')+g+d+'-'+(900+bins.length);
  if(!zh||tip.length>20||skill.length>6||!punct[frame.at(-1)])throw Error(line);
  const group=expand(pools.replaceAll('+',' ')).map(e=>{
    const text=format(frame,e),cn=format(zh,e).replaceAll('小小','小')+punct[text.at(-1)];
    if(kind==='routes'){
      const [part,a,b]=text.match(/\{([^}]+)\/([^}]+)\}/)||[];
      if(!a||!b)throw Error(text);
      if(e.n==='starfish'&&text.includes('{those/that}'))return null;
      return {g,d,text:text.replace(part,'_'),a,b,zh:cn,tip,skill,family};
    }
    return {g,d,parts:text.slice(0,-1).split('/'),end:text.at(-1),zh:cn,skill,tip,family};
  });
  bins.push(shuffle(group.filter(Boolean),(g*101+d*57+bins.length)*7927));
}
for(const raw of lines){
  const line=raw.trim();if(!line||line.startsWith('//'))continue;
  prepare(line);
}
for(const [tier,bins] of Object.entries(queue)){
  const limit=kind==='routes'?192:120;
  let count=0;
  for(let turn=0;count<limit;turn++){
    if(!bins.some(b=>b.length))throw Error(tier+' short '+count+' / '+limit);
    const bin=bins[turn%bins.length];
    while(bin.length)if(addRow(bin.pop())){count++;break}
  }
  counts[tier]=count;
}
if(!out.length)throw Error('Empty bank');
console.log(kind,out.length,'additions:',Object.keys(counts).join(','));
const code=kind==='routes'?
  'const [g,d,text,a,b,zh,tip,skill,family]=row.split("|"); globalThis.ROUTES.push({g:+g,d:+d,text,a,b,zh,tip,skill,family});':
  'const [g,d,t,zh,tip,skill,family]=row.split("|"); globalThis.LINES.push({g:+g,d:+d,parts:t.slice(0,-1).split("/"),end:t.at(-1),zh,tip,skill,family});';
const data=out.map(o=>[o.g,o.d,...(o.text?[o.text,o.a,o.b]:[o.parts.join('/')+o.end]),o.zh,o.tip,o.skill,o.family].join('|')).join('\n');
if(/[^\u4e00-\u9fffA-Za-z0-9 ,.?!'。？！、，：|\/_\n-]/.test(data))throw Error('Invalid output characters');
fs.writeFileSync(file,old+'\n'+marker+' · generated with tools/shore.cjs\n(()=>{const rows='+JSON.stringify(data)+';for(const row of rows.split("\\n")){'+code+'}})();\n');
