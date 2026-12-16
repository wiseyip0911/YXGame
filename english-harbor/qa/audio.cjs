const fs=require('node:fs'), assert=require('node:assert/strict'), path=require('node:path');
const run=require('node:util').promisify(require('node:child_process').execFile);
const dir=path.join(__dirname,'..',process.env.EN_BANK||'dist');
for(const f of ['lexicon','phrases','dialog','routes','voices','game'])require(path.join(dir,f+'.js'));
const report={packs:0,clips:0,seconds:0,worstRms:1,peak:0,shortestClip:Infinity,game:{}};
const expected={};
for(const m of ['fish','line','radio','tide'])for(let g=1;g<=6;g++)for(let d=0;d<3;d++){
  const bank=Harbor.modes[m].bank+'-'+g+'-'+d;
  const terms=new Set();
  for(const t of Harbor.deck(m,g,d)){
    terms.add(Harbor.utter(t));
    if(m==='radio')for(const a of [t.a,...t.wrong.slice(0,d===0?1:2)])terms.add('>'+a);
  }
  assert.deepEqual([...terms].sort(),Object.keys(VOICES[bank]).sort(),bank+' missing or stale clip');
  expected[bank]=true;
  report.game[m]=(report.game[m]||0)+terms.size;
}
const rate=22050,files={};
for(const [group,clips] of Object.entries(VOICES)){
  assert(expected[group]);
  for(const [text,entry] of Object.entries(clips)){
    const name=entry[2]||group;
    assert(name===group||name.startsWith(group+'-p'));
    (files[name]||=Object.create(null))[text]=entry;
  }
}
async function verify(bank,clips){
  const file=path.join(dir,'audio',bank+'.mp3');
  const {stdout:buffer}=await run('ffmpeg',['-nostdin','-loglevel','error','-threads','1','-i',file,'-f','f32le','-ar',String(rate),'-ac','1','-'],{encoding:'buffer',maxBuffer:36000000,windowsHide:true});
  const samples=new Float32Array(buffer.buffer,buffer.byteOffset,buffer.length/4);
  let end=0;
  report.packs++;
  for(const [text,[t,duration]] of Object.entries(clips)){
    assert(t>end+.055&&duration>.27&&t+duration<samples.length/rate,bank+' '+text);
    end=t+duration;
    let sum=0,peak=0;
    const part=samples.subarray(t*rate,end*rate);
    for(const x of part){peak=Math.max(Math.abs(x),peak);sum+=x*x}
    const rms=Math.sqrt(sum/part.length);
    assert(rms>.032&&peak<1.001,bank+' '+text+' '+rms+' '+peak);
    assert(part.subarray(0,440).every(x=>Math.abs(x)<.02)&&part.subarray(-440).every(x=>Math.abs(x)<.02),'cutoff '+bank+text);
    report.worstRms=Math.min(rms,report.worstRms);
    report.shortestClip=Math.min(report.shortestClip,duration);
    report.peak=Math.max(report.peak,peak);
    report.clips++;
    report.seconds+=duration;
  }
}
async function check(){
const jobs=Object.entries(files);
await Promise.all(Array.from({length:2},async()=>{while(jobs.length)await verify(...jobs.pop())}));
assert.equal(Object.keys(VOICES).length,72);
assert(report.packs>72);
fs.writeFileSync(path.join(__dirname,'audio-results.json'),JSON.stringify(report,null,2));
console.log(report);
}
check().catch(e=>{console.error(e);process.exit(1)});
