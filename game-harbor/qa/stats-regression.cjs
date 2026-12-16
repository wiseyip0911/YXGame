'use strict';
const fs=require('node:fs'),path=require('node:path'),{fork,spawnSync}=require('node:child_process');
const root=path.dirname(__dirname);
fs.mkdirSync(path.join(root,'.local-data'),{recursive:true});
const data=fs.mkdtempSync(path.join(root,'.local-data','stats-regression-'));
const services=['hub','accounts','expansion-play','code','code-account','playtime'];
const tasks=process.argv.length===2?services:process.argv.slice(2);
if(tasks.some(t=>!services.includes(t)))throw Error('Unknown local test');
const child=fork(path.join(root,'local.cjs'),[],{windowsHide:true,env:{...process.env,ISLAND_QA_DATA:data}});
(async()=>{
 for(let i=0;i<80;i++){
   if(child.exitCode!=null)throw Error('Unable to listen');
   try{if((await fetch('http://127.0.0.1:41738/api/session')).ok)break}catch{}
   await new Promise(r=>setTimeout(r,200));
 }
 for(const task of tasks){
   console.log('Running',task);
   const v=spawnSync(process.execPath,[path.join(__dirname,task+'.cjs')],{windowsHide:true,encoding:'utf8',timeout:300000});
   console.log(task,v.status===0?'ok':'FAIL',v.stdout?.slice(-440));
   if(v.status!==0){console.log(v.stderr?.slice(-1000));process.exitCode=1}
 }
})().catch(e=>{console.error(e.message);process.exitCode=1}).finally(()=>{if(child.connected)child.disconnect()});
