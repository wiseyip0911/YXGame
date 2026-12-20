'use strict';
const fs=require('node:fs');
const path=require('node:path');
const adapt=require('./adapt.cjs');
const events=require('./events.cjs');
const discover=require('./discover/pages.cjs');
const bridge=require('./migration/bridge.cjs')(process.env.ISLAND_LEGACY_ORIGIN,process.env.ISLAND_ORIGIN);
process.chdir(__dirname);
const sources={math:'marble-island',english:'english-harbor',science:'science-harbor',code:'code-harbor'};
const files=new Set();
const sound=require('./sound.cjs');
sound.pack(sources,files);
function copy(file,target){
  fs.mkdirSync(path.dirname(target),{recursive:true});
  fs.copyFileSync(file,target);files.add(target);
}
function tree(src,dst){
  for(const name of fs.readdirSync(src,{recursive:true})){
    const source=path.join(src,name);
    if(path.dirname(name)==='audio'&&sound.assets.includes(path.basename(name)))continue;
    if(!fs.statSync(source).isFile())continue;
    if(!/\.(html|webp|png|jpg|mp3|css|js)$/.test(name))throw Error('Unrecognized asset: '+source);
    copy(source,path.join(dst,name));
  }
}
// These two generated files existed in older builds. Keep the strict output
// check below for every other file, including files added by local deployments.
for(const file of ['site/privacy.js','site/privacy.css']){
  if(fs.existsSync(file)&&fs.lstatSync(file).isFile())fs.unlinkSync(file);
}
tree('home','site');tree('shared','site/shared');
const brand=fs.readFileSync('home/index.html','utf8').match(/<meta name="application-name" content="([^"]+)">/)[1];
fs.writeFileSync('site/index.html',discover.enhance(fs.readFileSync('home/index.html','utf8')));
for(const [subject,folder] of Object.entries(sources)){
  const out='site/'+subject;
  tree('../'+folder+'/dist',out);
  fs.writeFileSync(out+'/harbor-audio-data.js',sound.payload('../sound/'));
  const file=out+'/index.html';
  for(const name of fs.readdirSync(out).filter(f=>f.endsWith('.js'))){
    const target=out+'/'+name,code=fs.readFileSync(target,'utf8');
    const result=events(subject,name,adapt(subject,name,code));
    if(result!==code)fs.writeFileSync(target,result);
  }
  const modules=['metrics','account-client','time-model','time-storage','playtime','activity'].map(k=>'  <script src="../shared/'+k+'.js"></script>').join('\n');
  const html=adapt(subject,'index.html',fs.readFileSync(file,'utf8')).replace('</title>','</title>\n'+modules).replace('</head>','  <link rel="stylesheet" href="../shared/switcher.css">\n</head>')
    .replace('</body>','  <script src="../shared/switcher.js"></script>\n</body>');
  const identity=`<link rel="icon" href="../shared/explorer.png">
  <link rel="apple-touch-icon" href="../shared/explorer.png">
  <meta name="apple-mobile-web-app-title" content="${brand}">
  <meta property="og:site_name" content="${brand}">`;
  fs.writeFileSync(file,discover.enhance(html.replace(/<link rel="icon" [^>]+>/,identity),subject));
  for(const name of fs.readdirSync(out).filter(n=>/^(save-[\w-]+|legacy)\.html$/.test(n))){
    const aux=path.join(out,name);
    fs.writeFileSync(aux,fs.readFileSync(aux,'utf8').replace(/<title>/i,'<meta name="robots" content="noindex,nofollow"><title>'));
  }
}
discover.publish(files);
function migration(folder,name){
  const dest=path.join(folder,name);
  fs.mkdirSync(folder,{recursive:true});
  fs.writeFileSync(dest,bridge(name,fs.readFileSync(path.join('migration',name),'utf8')));
  files.add(dest);
}
for(const name of ['records.js','import.js'])migration('site',name);
for(const name of ['records.js','legacy.js','legacy.html'])migration('redirect',name);
for(const name of fs.readdirSync('site/math').filter(f=>/^save-.*\.html$/.test(f)))copy('site/math/'+name,path.join('redirect',name));
for(const folder of ['site','redirect']){
  for(const name of fs.readdirSync(folder,{recursive:true})){
    const file=path.join(folder,name);
    if(fs.statSync(file).isFile()&&!files.has(file))throw Error('Untracked build output: '+file);
  }
}
require('./topics.cjs')();
console.log(files.size+' files built. Legacy migration '+(process.env.ISLAND_LEGACY_ORIGIN?'enabled.':'off.'));
