'use strict';
// Quick local checks for edits. No remote service, browser or user data needed.
const {spawnSync}=require('node:child_process');
const path=require('node:path');
const full=process.argv.includes('--all');
const python=process.env.ISLAND_PYTHON||(process.platform==='win32'?'python':'python3');
function run(folder,cmd,args){
  console.log('▶',folder,args.join(' '));
  const r=spawnSync(cmd,args,{windowsHide:true,cwd:path.join(__dirname,folder),stdio:'inherit'});
  if(r.error)throw r.error;
  if(r.status!==0)process.exit(r.status||1);
}
const node=(folder,...args)=>run(folder,process.execPath,args);
node('game-harbor','build.cjs');
node('game-harbor','qa/search.cjs');
node('game-harbor','qa/voice-index.cjs');
node('game-harbor','qa/time-model.cjs');
node('game-harbor','qa/session-read.cjs');
node('game-harbor','qa/stats-clock.cjs');
run('game-harbor',python,['-B','-X','utf8','-m','unittest','discover','-s','qa','-p','test_*.py']);
if(full){
  node('marble-island','qa/fish-rules.cjs');
  node('marble-island','qa/bay-rules.cjs');
  node('marble-island','qa/extra.cjs');
  node('english-harbor','qa/logic.cjs');
  node('science-harbor','qa/logic.cjs');
  node('code-harbor','qa/missions.cjs','10');
}
console.log(full?'四科规则、语音、计时和服务端检查通过。':'构建、语音、计时和服务端检查通过。');
