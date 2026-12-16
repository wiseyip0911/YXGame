const {execFileSync}=require('node:child_process');
process.chdir(__dirname);
function encode(name,out,filter){
 execFileSync('ffmpeg',['-loglevel','error','-y','-i',name+'.png','-vf',filter,'-quality','90','../dist/art/'+out+'.webp'],{windowsHide:true})
}
for(const [sheet,names] of [['curiosity','safari bloom drift ramp prism sonar'],['isles','garden body wild micro weather rock'],['voyages','cosmos cycle magnet sound build matter']]){
 names.split(' ').forEach((name,i)=>encode(sheet,name,'crop=616:404:'+(i%2?633:5)+':'+(Math.floor(i/2)*418+6)));
 if(process.argv.includes('--curiosity'))break;
}
if(process.argv.includes('--atlas')||process.argv.includes('--curiosity'))process.exit(0);
encode('cover','home','scale=880:-2');
['reef','dive','light','power','moon','lab'].forEach((name,i)=>{
 encode('ports',name,'crop=620:412:'+(i%2?630:2)+':'+(Math.floor(i/2)*418+2));
});
['crab','turtle','dolphin','fish','octopus','gull','star','jelly','seal','sub','bulb','plant'].forEach((name,i)=>{
 encode('objects',name,'crop=362:362:'+(i%3*362)+':'+(Math.floor(i/3)*362)+',scale=262:-2');
})
;['kelp','algae','krill','herring','shark','orca','whale','urchin','otter'].forEach((name,i)=>{
 encode('web',name,'crop=418:418:'+(i%3*418)+':'+(Math.floor(i/3)*418)+',scale=262:-2');
})
