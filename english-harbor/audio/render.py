"""Build compact local speech sprites by game, grade and level. Run in english-harbor."""
import json, sys, subprocess, hashlib, os
from pathlib import Path
import numpy as np
from scipy.signal import butter, sosfilt
BASE=Path(__file__).resolve().parent
os.chdir(BASE.parent)
sys.path.insert(0, str(BASE/'.tts'))
import sherpa_onnx as so
rate=22050
cache=BASE/'.cache'
cache.mkdir(exist_ok=True)
def load(name):
    path='audio/vits-piper-en_US-'+name+'-medium/'
    model=so.OfflineTtsVitsModelConfig(model=path+'en_US-'+name+'-medium.onnx',
             tokens=path+'tokens.txt', data_dir=path+'espeak-ng-data',noise_scale=.49,noise_scale_w=.48)
    tts=so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(vits=model,num_threads=3),max_num_sentences=1))
    assert tts.sample_rate==rate
    return tts
voices={}
def say(text,male,speed):
    name='ryan' if male else 'lessac'
    token=hashlib.sha256(f'{name} {speed} {text}'.encode()).hexdigest()
    dest=cache/(token+'.npy')
    if dest.exists():return np.load(dest)
    if name not in voices:voices[name]=load(name)
    pcm=np.array(voices[name].generate(text,speed=speed).samples,dtype='f')
    pcm=sosfilt(butter(2,75,fs=rate,btype='highpass',output='sos'),pcm)
    above=np.where(abs(pcm)>.006)[0]
    a=max(0,above[0]-int(.065*rate))
    b=above[-1]+int(.102*rate)
    pcm=pcm[a:b]
    pcm[:120]*=np.linspace(0,1,120)
    pcm[-280:]*=np.linspace(1,0,280)
    rms=(np.mean(pcm**2))**.5
    pcm=.87*np.tanh(pcm*.16/rms)
    assert len(pcm)>.18*rate and len(pcm)<9*rate,(text,len(pcm)/rate)
    data=(pcm*32767).astype('<i2')
    np.save(dest,data)
    return data
def extract(file,expr):
    src="require('./dist/"+file+".js');process.stdout.write(JSON.stringify("+expr+"))"
    return json.loads(subprocess.check_output(['node','-e',src]))
def render():
    data={}
    for kind,file,expr in [
      ('words','lexicon','LEX.map(x=>[x.g,x.d,x.w])'),
      ('lines','phrases','LINES.map(x=>[x.g,x.d,x.parts.join(" ")+x.end])'),
      ('calls','dialog','TALKS.map(x=>[x.g,x.d,x.q,x.a,...x.wrong.slice(0,x.d===0?1:2)])'),
      ('tide','routes','ROUTES.map(x=>[x.g,x.d,x.text.replace("_",x.a)])')]:
        if len(sys.argv)>1 and kind not in sys.argv[1:]:continue
        if not Path('dist/'+file+'.js').exists():continue
        rows=extract(file,expr)
        if kind=='calls' and not Path('audio/vits-piper-en_US-ryan-medium').exists():continue
        for g,d in sorted(set((x[0],x[1]) for x in rows)):
            bank=f'{kind}-{g}-{d}'
            marks={}
            wave=bytearray(4800)
            for gr,di,*texts in rows:
                if (g,d)!=(gr,di):continue
                for i,t in enumerate(texts):
                    key='>'+t if kind=='calls' and i else t
                    if key in marks:continue
                    raw=t
                    if kind=='words':
                        raw={'mom':'Mom.', 'present':'a present.', 'wind':'Wind.', 'close':'Close.'}.get(t,t+'.')
                    buf=say(raw,kind=='calls' and i==0,.88 if kind=='words' else .87 if g<=2 else .94 if g<=4 else .98)
                    marks[key]=[round(len(wave)/2/rate-.045,5),round(len(buf)/rate+.105,5)]
                    wave.extend(buf.tobytes())
                    wave.extend(bytes(8000))
            out=Path('dist/audio/'+bank+'.mp3')
            if not out.exists() or not (cache/(bank+'.txt')).exists() or (cache/(bank+'.txt')).read_text() != json.dumps(marks):
                subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-f','s16le','-ar',str(rate),'-ac','1','-i','pipe:0','-c:a','libmp3lame','-b:a','64k',str(out)],input=wave,check=True)
                (cache/(bank+'.txt')).write_text(json.dumps(marks))
            print(bank,len(marks),round(len(wave)/rate/2,1),'s',flush=True)
            data[bank]=marks
    if len(sys.argv)==1:
        Path('dist/voices.js').write_text('globalThis.VOICES='+json.dumps(data,ensure_ascii=False,separators=(',',':'))+';\n',encoding='utf8')
if __name__=='__main__':render()

