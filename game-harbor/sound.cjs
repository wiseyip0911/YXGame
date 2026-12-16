'use strict';
const fs=require('node:fs'),path=require('node:path');
const music={
 harbor:{title:'港湾 · Wonderful',file:'harbor.mp3',seconds:72},
 current:{title:'挑战 · Origami',file:'current.mp3',seconds:89.6},
 quiet:{title:'探索 · Ice Cream',file:'quiet.mp3',seconds:84}
};
const bank='foley-v3.mp3',cues=require('./foley/cues.json');
const credits=['soundtrack','foley'].map(dir=>fs.readFileSync(path.join(__dirname,dir,'credits.txt'),'utf8')).join('\n\n');
const doc='<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>研象科学园 · 音乐与音效</title><body><h1>研象科学园 · 音乐与音效</h1>'+credits.replaceAll('&','&amp;').replaceAll('<','&lt;').replace(/https?:\/\/[^\s]+/g,url=>'<a href="'+url+'">'+url+'</a>').replace(/\r?\n/g,'<br>')+'</body></html>';
const assets=Object.values(music).map(o=>o.file).concat(bank,'credits.html');
const payload=root=>'window.HarborSoundData='+JSON.stringify({root,music,bank,cues})+';\n';
function write(dir,files){
  fs.mkdirSync(dir,{recursive:true});
  for(const name of assets){
    const target=path.join(dir,name);
    if(name==='credits.html')fs.writeFileSync(target,doc);
    else fs.copyFileSync(path.join(__dirname,name===bank?'foley':'soundtrack',name),target);
    files?.add(target);
  }
}
function pack(sources,files){
  // Keep separate, local game deployments playable. The production build shares
  // a single set of audio responses across the home screen and all three games.
  for(const folder of Object.values(sources)){
    const base=path.join('..',folder,'dist');
    fs.copyFileSync('mixer.js',path.join(base,'harbor-audio.js'));
    fs.writeFileSync(path.join(base,'harbor-audio-data.js'),payload('audio/'));
    write(path.join(base,'audio'));
  }
  const central=path.join('site','sound'),data=path.join(central,'bank.js');
  write(central,files);fs.writeFileSync(data,payload('../sound/'));files.add(data);
}
module.exports={pack,assets,payload};
