"""Append independent, small speech sprites without rewriting any legacy sound.

Run after node tools/shore.cjs. The optional --watch mode allows preparing an
additional bank while a previous bank is rendering. Only local assets are used.
"""
import argparse
import ctypes
import json
import multiprocessing
import os
from pathlib import Path
import subprocess
import time

os.environ.update(OPENBLAS_NUM_THREADS="1",OMP_NUM_THREADS="1",MKL_NUM_THREADS="1")
if os.name=='nt':
    ctypes.windll.kernel32.SetPriorityClass(ctypes.c_void_p(-1),0x4000)
import expand
from render import np,rate,sosfilt,butter

voices={}
target=Path('dist/audio')
index=Path('dist/voices.js')
highpass=butter(2,75,fs=rate,btype='highpass',output='sos')

def synth(term):
    file=expand.filename(term)
    if file.exists():
        return np.load(file)
    raw,male,speed=term
    name='ryan' if male else 'lessac'
    if name not in voices:
        voices[name]=expand.load(name)
    data=voices[name].generate(raw,speed=speed)
    wave=sosfilt(highpass,np.asarray(data.samples,dtype='f'))
    active=np.flatnonzero(np.abs(wave)>.006)
    assert len(active),raw
    wave=wave[max(0,active[0]-int(.065*rate)):active[-1]+int(.102*rate)]
    assert .18*rate<len(wave)<9*rate,raw
    wave[:120]*=np.linspace(0,1,120)
    wave[-280:]*=np.linspace(1,0,280)
    wave=.87*np.tanh(wave*.16/np.sqrt(np.mean(wave*wave)))
    return (wave*32767).astype('<i2')

def encode(job):
    bank,label,terms=job
    body=bytearray(4800)
    marks={}
    for key,term in terms.items():
        pcm=synth(term)
        marks[key]=[round(len(body)/2/rate-.045,5),round(len(pcm)/rate+.105,5),label]
        body.extend(pcm.tobytes())
        body.extend(bytes(8000))
    subprocess.run(['ffmpeg','-nostdin','-loglevel','error','-y','-f','s16le','-ar',str(rate),
        '-ac','1','-i','pipe:0','-c:a','libmp3lame','-threads','1','-b:a','64k',str(target/(label+'.mp3'))],
        input=body,check=True)
    return bank,marks

def tasks(known):
    planned=[]
    for kind in ('tide','lines','calls','words'):
        rows=expand.extract(kind)
        for g in range(1,7):
            for d in range(3):
                bank=f'{kind}-{g}-{d}'
                wanted=[row[2:] for row in rows if row[:2]==[g,d]]
                subset=expand.terms(kind,g,wanted)
                new=[x for x in subset if x not in known[bank]]
                for start in range(0,len(new),28):
                    tag=f'{bank}-ps{len(known[bank])+start}'
                    planned.append((bank,tag,{x:subset[x] for x in new[start:start+28]}))
    return planned

def main():
    ap=argparse.ArgumentParser()
    ap.add_argument('--workers',type=int,choices=[1,2,3],default=2)
    ap.add_argument('--watch',action='store_true')
    args=ap.parse_args()
    known=json.loads(subprocess.check_output(['node','-e',
        "require('./dist/voices.js');console.log(JSON.stringify(VOICES))"]))
    before=None
    with multiprocessing.Pool(args.workers) as pool:
        while True:
            mtimes=tuple(Path('dist',file+'.js').stat().st_mtime_ns for file,_,_,_ in expand.config.values())
            if mtimes!=before:
                before=mtimes
                work=tasks(known)
                total=sum(len(group) for _,_,group in work)
                start=time.perf_counter()
                count=0
                if work: print('Rendering',total,'clips',len(work),'sprites',flush=True)
                # Ordered commits ensure an interrupted run can safely resume by
                # inspecting the published cues, without a per-utterance cache.
                for bank,marks in pool.imap(encode,work):
                    with index.open('a',encoding='utf8',newline='\n') as f:
                        f.write('\nObject.assign(globalThis.VOICES["'+bank+'"],'+json.dumps(marks,
                            ensure_ascii=True,separators=(',',':'))+');\n')
                    known[bank].update(marks)
                    count+=len(marks)
                    if count<100 or count%280==0 or count==total:
                        seconds=round(time.perf_counter()-start,1)
                        print('Done',count,'/',total,'in',seconds,'s;',bank,flush=True)
                if not args.watch or not work and all('// Shore additions' in Path('dist',file+'.js').read_text('utf8')
                        for file,_,_,_ in expand.config.values()):
                    break
                if work: before=None
            time.sleep(12)
    print('Ready',len(known),'banks',sum(len(x) for x in known.values()),'clips',flush=True)

if __name__=='__main__':
    main()
