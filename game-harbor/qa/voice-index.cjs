'use strict';
const path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict');
const root=path.join(__dirname,'../site/english');
for(const file of ['lexicon','phrases','routes','dialog','voices'])require(path.join(root,file+'.js'));
const report={},files=new Set(),cues=new Set();
for(const [name,rows] of Object.entries({words:LEX,tide:ROUTES,lines:LINES,calls:TALKS})){
 const info=report[name]={entries:rows.length,links:0,missing:0};
 for(const x of rows){
   const bank=name+'-'+x.g+'-'+x.d;
   const utter=x.w||x.q||(x.text?x.text.replace('_',x.a):x.parts.join(' ')+x.end);
   const keys=x.q?[utter,'>'+x.a,...x.wrong.slice(0,x.d===0?1:2).map(v=>'>'+v)]:[utter];
   for(const phrase of keys){
     const cue=VOICES[bank]?.[phrase];
     if(!cue){info.missing++;continue}
     const [at,duration,file]=cue;
     assert(at>=0&&duration>0);
     const key=file||bank;
     if(!files.has(key)){
       assert(/^[A-Za-z0-9-]+$/.test(key));
       assert(fs.statSync(path.join(root,'audio',key+'.mp3')).size>256);
       files.add(key);
     }
     info.links++;
     cues.add(key+'@'+at);
   }
 }
}
const checked={report,files:files.size,cues:cues.size,banks:Object.keys(VOICES).length};
console.log(checked);
fs.writeFileSync(path.join(__dirname,'voice-index.json'),JSON.stringify(checked,null,2));
if(!process.argv.includes('--partial'))for(const info of Object.values(report))assert.equal(info.missing,0);
