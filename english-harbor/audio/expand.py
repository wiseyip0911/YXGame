"""Assemble level-specific voice sprites in small chunks. Input/output directory defaults to dist."""
import os, sys, json, time, hashlib, subprocess, multiprocessing as mp
from pathlib import Path
os.environ.update(OMP_NUM_THREADS="1",OPENBLAS_NUM_THREADS="1",MKL_NUM_THREADS="1")
import render as synth
from render import so,rate,cache
root=Path(os.environ.get('EN_BANK','dist'))
config={
 'words':('lexicon','LEX.map(x=>[x.g,x.d,x.w])',24,84),
 'tide':('routes','ROUTES.map(x=>[x.g,x.d,x.text.replace("_",x.a)])',12,280),
 'lines':('phrases','LINES.map(x=>[x.g,x.d,x.parts.join(" ")+x.end])',15,170),
 'calls':('dialog','TALKS.map(x=>[x.g,x.d,x.q,x.a,...x.wrong.slice(0,x.d===0?1:2)])',12,170)}
def load(name):
    path='audio/vits-piper-en_US-'+name+'-medium/'
    model=so.OfflineTtsVitsModelConfig(model=path+'en_US-'+name+'-medium.onnx',tokens=path+'tokens.txt',
        data_dir=path+'espeak-ng-data',noise_scale=.49,noise_scale_w=.48)
    return so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(vits=model,num_threads=1),max_num_sentences=1))
synth.load=load
def filename(item):
    raw,male,speed=item
    return cache/(hashlib.sha256(f'{"ryan" if male else "lessac"} {speed} {raw}'.encode()).hexdigest()+'.npy')
def produce(item):
    if not filename(item).exists():synth.say(*item)
    return 1
def extract(kind):
    f,e,_,_=config[kind]
    src="require('./"+root.as_posix()+"/"+f+".js');process.stdout.write(JSON.stringify("+e+"))"
    return json.loads(subprocess.check_output(['node','-e',src],stderr=subprocess.DEVNULL))
def terms(kind,g,rows):
    out={}
    for texts in rows:
        for i,t in enumerate(texts):
            key='>'+t if kind=='calls' and i else t
            raw=t
            if kind=='words':raw={'mom':'Mom.', 'present':'a present.', 'wind':'Wind.', 'close':'Close.'}.get(t,t+'.')
            out[key]=(raw,kind=='calls' and i==0,.88 if kind=='words' else .87 if g<=2 else .94 if g<=4 else .98)
    return out
def encode(bank,rows,old,entries):
    dest=root/'audio'
    result={}
    for j in range(0,len(rows)-old+27,28):
        # The first file retains the original offsets for open tabs running the old client.
        label=bank if j==0 else bank+'-p'+str(j//28)
        subset=rows[:old] if j==0 else rows[old+j-28:old+j]
        if not subset:continue
        wave=bytearray(4800)
        for texts in subset:
            for i,t in enumerate(texts):
                key='>'+t if bank.startswith('calls-') and i else t
                if key in result:continue
                data=synth.np.load(filename(entries[key]))
                result[key]=[round(len(wave)/2/rate-.045,5),round(len(data)/rate+.105,5)]+([label] if j else [])
                wave.extend(data.tobytes());wave.extend(bytes(8000))
        if len(wave)<=4800:continue
        signature=hashlib.sha256(wave).hexdigest()
        check=cache/(label+'.sha')
        file=dest/(label+'.mp3')
        if file.exists() and check.exists() and check.read_text()==signature:continue
        subprocess.run(['ffmpeg','-v','error','-y','-f','s16le','-ar',str(rate),'-ac','1','-i','pipe:0','-c:a','libmp3lame','-b:a','64k',str(file)],input=wave,check=True)
        check.write_text(signature)
    assert set(result)==set(entries),bank
    return result
def main():
    watch='--watch' in sys.argv
    (root/'audio').mkdir(exist_ok=True)
    marked=set()
    total=0
    begin=time.time()
    with mp.Pool(int(os.environ.get('EN_THREADS','4'))) as pool:
        while True:
            work=False
            all_data={}
            for kind,(f,expr,old,goal) in config.items():
                try:rows=extract(kind)
                except Exception:
                    if watch:continue
                    raise
                for g in range(1,7):
                    for d in range(3):
                        selected=[x[2:] for x in rows if x[:2]==[g,d]]
                        if not selected:continue
                        bank=f'{kind}-{g}-{d}'
                        entries=terms(kind,g,selected)
                        all_data[bank]=(selected,old,entries)
                        key=(bank,tuple(entries))
                        if key in marked:continue
                        items=set(entries.values())
                        pending=[t for t in items if not filename(t).exists()]
                        if pending:
                            work=True
                            print(bank,'new',len(pending),'items',len(selected),flush=True)
                            for i in pool.imap_unordered(produce,pending,chunksize=4):total+=i
                            print('completed',total,'elapsed',round(time.time()-begin),flush=True)
                        marked.add(key)
            enough=len(all_data)==72 and all(len(v[0])>=config[k.split('-')[0]][3] for k,v in all_data.items())
            if enough or not watch:
                assert len(all_data)==72,len(all_data)
                if work and watch:continue
                marks={k:encode(k,*v) for k,v in all_data.items()}
                (root/'voices.js').write_text('globalThis.VOICES='+json.dumps(marks,ensure_ascii=False,separators=(',',':'))+';\n',encoding='utf8')
                print('Ready',len(marks),'banks',sum(len(m) for m in marks.values()),'clips',flush=True)
                return
            if not work:time.sleep(16)
if __name__=='__main__':main()
