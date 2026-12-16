const {execFileSync}=require('node:child_process')
process.chdir(__dirname)
function pack(src, dest, filt) {
  execFileSync('ffmpeg',['-v','error','-y','-i',src+'.png','-vf',filt,'-quality','89','../dist/art/'+dest+'.webp'])
}
pack('welcome','welcome','scale=920:-2')
pack('pearl','pearl','scale=820:-2')
for(const [target,rect] of [['shell','570:520:24:34'],['clam','572:570:638:4'],['receiver','414:650:98:578'],['captain','580:620:642:594']])
  pack('pieces',target,'crop='+rect+',scale=302:-2')
