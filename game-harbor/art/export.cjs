const {execFileSync}=require('node:child_process');
process.chdir(__dirname);
const pack=(file,filter,out,options=['-quality','89'])=>execFileSync('ffmpeg',['-hide_banner','-loglevel','error','-y','-i',file+'.png','-vf',filter,...options,'../home/'+out+'.webp'],{windowsHide:true});
pack('park','scale=900:-2','welcome');
pack('wave-title','scale=1040:-2:flags=lanczos','wordmark',['-quality','92','-compression_level','6']);
execFileSync('ffmpeg',['-hide_banner','-loglevel','error','-y','-i','explorer.png','-vf','scale=256:256:flags=lanczos,format=rgba','-compression_level','9','../shared/explorer.png'],{windowsHide:true});
for(const [name,width,start] of [['math',710,0],['english',752,710],['science',710,1462]])
  pack('subjects','crop='+width+':724:'+start+':0,scale=250:-2',name);
