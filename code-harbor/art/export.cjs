'use strict';
const path = require('node:path'), fs = require('node:fs'), {execFileSync} = require('node:child_process');
process.chdir(__dirname);
fs.mkdirSync('../dist/art',{recursive:true});
function webp(source, id, filter){
  execFileSync('ffmpeg',['-loglevel','error','-y','-i',source+'.png','-vf',filter,'-quality','87','../dist/art/'+id+'.webp'],{windowsHide:true});
}
for (const [sheet,order] of Object.entries({
  alpha:'base pilot helm loop signal call switch deduce bits pattern circuit crab stack queue probe tree',
  gamma:'dive string palin zip bracket flags tile paint ice wheel crown span fuse rise coins merge',
  beta:'isles sail cable maze sonar dock pack berth vault stairs nim script patch bridge trace recur'
}))order.split(' ').forEach((key,i)=>{
  webp(sheet,key,'crop=floor(iw/4)-6:floor(ih/4)-6:floor(iw/4*'+(i%4)+')+3:floor(ih/4*'+Math.floor(i/4)+')+3,scale=304:304:flags=lanczos');
});
webp('bot','bot','scale=480:-2:flags=lanczos');
fs.copyFileSync('../dist/art/bot.webp','../../game-harbor/home/code.webp');

