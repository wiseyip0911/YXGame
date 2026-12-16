"""Render the original Tide Arcade Foley set with real recordings, offline."""
from pathlib import Path
from functools import lru_cache
import subprocess, json, sys
import numpy as np
from scipy import signal, ndimage

here=Path(__file__).resolve().parent
family=here.parents[1]/'marble-island'
sys.path.insert(0,str(family/'audio'))
import render as R

rate=R.RATE
fr=R.frames
assets=here/'.sounds'
raw={}

def decode(path):
    cmd=['ffmpeg','-v','error','-i',str(path),'-ac','2','-ar',str(rate),'-f','f32le','-']
    return np.frombuffer(subprocess.check_output(cmd),'<f4').reshape((-1,2))

@lru_cache(maxsize=None)
def get(key):
    path=next(assets.glob('*/'+key+'.ogg'),None)
    if not path: return R.source(key)
    x=decode(path)
    ii=np.flatnonzero(np.abs(x).max(axis=1)>.021*np.max(abs(x)))
    return x[max(0,ii[0]-fr(.003)):ii[-1]+fr(.017)]

class Cue(R.Mix):
    def __init__(self,key,dur,target=-16.5,wet=.12):
        super().__init__(dur)
        raw[key]=self
        self.wet=wet
        self.target=target
        self.dur=dur
    def fx(self,key,at,vol,pitch=0,pan=0,sec=None,start=0,lp=9400,hp=85,fade=.001,rev=False):
        sec=sec or self.dur-at
        # Work with only the required portion of longer field recordings.
        y=get(key)[fr(start):fr(start+sec*2**(pitch/12)+.008)]
        y=R.shift(y,pitch)[:fr(sec)]
        if rev: y=y[::-1]
        y=R.cut(R.filter_audio(y,lp,hp),sec,fade,min(.095,.31*sec))
        self.add(R.norm(y,1),at,vol,pan)
    def drop(self,n,at,vol,pitch=0,pan=0,sec=.31):
        self.fx('plop',at,vol,pitch,pan,sec,(.45,2.03,3.735,5.52)[n%4],lp=7100)
    def note(self,name,midi,at,vol,pan=0,sec=None):
        self.instrument(name,midi,at,sec or self.dur-at,vol,pan)
    def glint(self,at,midi,vol,pan=0):
        self.note('vibes',midi,at,vol,pan)
        self.note('guitar',midi-12,at+.007,vol*.43,-pan)
        self.fx('impactGlass_light_002',at+.014,vol*.39,-4,-pan,.13,lp=7300,hp=1150)
    def strum(self,at,chord,vol):
        for i,note in enumerate(chord):
            self.note('guitar',note,at+i*.016,vol*(.97-i*.09),-.21+i*.11)

def sound_design():
    # Fishing line braking, tiny wake, delayed impact into sea.
    c=Cue('cast',.61,-16)
    c.fx('clothBelt',0,.42,6,-.22,.22,start=.34)
    c.fx('scrape-a',.009,.28,5,-.19,.19,lp=5000)
    c.fx('splash',.103,.79,4,.10,.50)
    c.drop(3,.17,.51,-4,.25)
    for i,n in enumerate([67,71,74]):
        c=Cue('catch-'+str(i+1),.45+i*.025,-16.3,.17)
        c.drop(i+1,0,.83,i*2-1,-.06)
        c.fx('splash',.009,.27,5+i*2,.19,.29,start=.09)
        c.fx('chips-collide-'+str(1+i%2),.033,.23,-4+i,.16,.17)
        c.note('marimba',n,.005,.53,-.15,.24)
        c.glint(.086,n+7,.55,.18)
    c=Cue('fish-miss',.55,-17)
    c.fx('splash',0,.61,-3,-.09,.46)
    c.drop(2,.083,.49,-9,.16)
    c.note('guitar',59,.017,.5,-.15,.17)
    c.note('marimba',52,.124,.68,.07,.35)
    c=Cue('streak',1.17,-15.5,.24)
    c.fx('handleCoins',.004,.31,5,-.16,.45)
    c.strum(.02,[55,62,64,71],.44)
    for i,n in enumerate([62,67,71,76,79]):
        c.glint([0,.06,.127,.20,.31][i],n,.39+.057*i,-.30+i*.15)
        if i%2==0: c.drop(i,.024+i*.046,.25,i*2,-.25+i*.14,.17)
    c.fx('shaker-b',.28,.16,-1,.22,.25)
    c=Cue('retry',.46,-17)
    c.fx('impactSoft_medium_002',0,.57,-4,.12,.19)
    c.fx('cloth2',.013,.29,3,-.1,.29)
    c.note('marimba',64,0,.65,-.11,.15)
    c.note('guitar',57,.101,.6,.1,.34)
    c.drop(1,.112,.43,-10,.09,.28)
    c=Cue('hint',.53,-16.5,.22)
    c.fx('bookOpen',0,.43,3,-.1,.16)
    c.glint(.012,71,.62,-.13)
    c.glint(.105,76,.46,.13)
    c=Cue('preview',.30,-17.5)
    c.fx('card-slide-1',0,.69,4,-.15,.25)
    c.fx('chip-lay-1',.068,.42,-4,.2,.13)
    c.note('marimba',64,.046,.55,.05,.19)
    for take in range(2):
        p=take*3-2
        s=str(1+take)
        c=Cue('buoy-move-'+s,.23,-18)
        c.drop(2+take,0,.86,p+1,0,.208)
        c.fx('impactWood_light_00'+s,.003,.48,p,-.11,.115,lp=5200)
        c.note('marimba',[62,67][take],0,.52,.1,.18)
        c=Cue('reef-move-'+s,.23,-18)
        c.fx('chips-collide-'+s,0,.74,p-4,-.12,.17,lp=6400)
        c.fx('impactGlass_light_00'+s,.015,.36,p-7,.06,.15)
        c.note('guitar',[67,71][take],0,.66,.1,.197)
        c=Cue('dock-move-'+s,.205,-18)
        c.fx('impactWood_light_00'+s,.001,.7,p-4,.08,.16)
        c.fx('wood-low-'+['a','b'][take],0,.49,p+2,-.05,.155,lp=4300)
        c.fx('card-place-'+s,.007,.26,p+4,.13,.158)
        c=Cue('radio-move-'+s,.187,-18)
        c.fx('toggle_001',0,.54,p-4,-.06,.117,lp=6700)
        c.fx('metalClick',.019,.39,p+3,.16,.14,start=.036)
        c.note('marimba',[67,69][take],.009,.41,-.1,.13)

    # Each win has its own material, timing, harmonic arrival and instrument.
    c=Cue('buoy-win',.94,-15.8,.21)
    c.fx('splash',0,.51,6,-.09,.38)
    for i,n in enumerate([64,67,74]):
        t=[0,.093,.205][i]
        c.drop(i+1,t,.47,2*i,i*.18-.2)
        c.note('marimba',n,t,.64,i*.21-.2,.32)
    c.strum(.22,[55,59,62],.34)
    c.glint(.24,79,.46,.19)
    c=Cue('reef-win',1.05,-15.8,.27)
    c.fx('chips-collide-2',0,.52,-4,-.1,.15)
    c.fx('handleCoins',.09,.24,5,.13,.38)
    c.note('piano',55,0,.51,-.05)
    for i,n in enumerate([71,74,79,76]):
        c.glint([0,.058,.128,.255][i],n,[.56,.41,.47,.51][i],[-.1,.1,.28,-.2][i])
    c=Cue('dock-win',.98,-15.8,.17)
    c.fx('impactWood_medium_002',0,.66,4,-.1,.21)
    c.fx('metalLatch',.062,.24,2,.12,.185)
    c.strum(.007,[50,57,62,66],.5)
    c.note('bass',43,.156,.59,-.12,.45)
    c.strum(.174,[55,59,62,67],.6)
    c.glint(.225,74,.5,.16)
    c=Cue('radio-win',.97,-15.8,.175)
    c.fx('toggle_001',0,.43,-2,.21,.13)
    for i,n in enumerate([62,69,71,74]):
        t=[0,.066,.174,.226][i]
        c.note('piano',n,t,.55,-.23+.17*i)
        c.note('marimba',n,t,.51,.18-.12*i,.24)
    c.fx('shaker-a',.17,.16,6,-.06,.21)
    c.glint(.278,78,.32,-.15)
    c=Cue('finish',1.88,-15.2,.28)
    c.fx('splash',0,.46,2,-.13,.48)
    c.fx('handleCoins',.392,.21,3,.16,.55)
    c.fx('shaker-a',.49,.20,1,.17,.33)
    for t,n in [(0,50),(.29,38),(.525,43)]:
        c.note('bass',n,t,.57,0,.60)
    for t,chord,v in [(0,[50,57,62,66],.47),(.29,[57,62,66],.31),(.51,[55,59,62,64,67],.57)]:
        c.strum(t,chord,v)
    for i,(t,n) in enumerate([(0,62),(.106,67),(.169,69),(.279,74),(.431,71),(.533,79)]):
        c.note('piano',n,t,.41,-.22+i*.09,.84 if i<5 else 1.25)
        c.note('marimba',n,t,.52,.12,.27)
        if i in (1,3,5): c.glint(t+.019,n,.47,.21-i*.095)
    c.drop(1,.711,.19,7,.22)
    c.glint(.835,83,.215,.23)

    c=Cue('camera',.336,-17,.075)
    c.fx('click_001',0,.36,-5,-.1,.09)
    c.fx('metalLatch',.008,.74,5,.08,.135)
    c.fx('card-slide-2',.038,.26,9,-.22,.137)
    c.fx('impactSoft_medium_002',.108,.43,2,.11,.14)
    c.fx('metalClick',.103,.64,3,.13,.162,start=.064)
    c=Cue('sail',.89,-16.8,.22)
    c.fx('cloth1',0,.39,-1,-.27,.54)
    c.fx('clothBelt',.018,.48,5,-.1,.38,start=.185)
    c.fx('creak1',.061,.29,7,.17,.31,start=.16,lp=5300)
    c.fx('shore',.061,.45,1,.21,.809,start=1.881,fade=.06)
    c.fx('splash',.237,.38,6,.17,.52)
    c.strum(.228,[50,57,62,67],.24)
    c=Cue('roll',.79,-16.6)
    c.fx('chip-lay-1',0,.25,-6,-.2,.134,lp=5700)
    c.fx('dice-shake-2',0,.48,3,-.22,.178,start=.38)
    c.fx('dice-throw-1',.103,.83,1,.12,.632)
    c.fx('impactWood_light_001',.148,.45,-5,.06,.21)
    c.fx('wood-low-b',.285,.28,-3,-.03,.18)
    c.fx('chips-collide-2',.377,.22,-3,.22,.18)
    for i,suffix in enumerate(['','-2']):
        s=str(i+1)
        p=-2+4*i
        c=Cue('bubble'+suffix,.275,-17.5)
        c.drop(i+2,0,.8,p,.02,.26)
        c.fx('impactSoft_medium_002',.007,.35,p+5,-.08,.075)
        c.drop(i,.045,.25,5+p,.16,.177)
        c=Cue('pearl'+suffix,.419,-17,.22)
        c.fx('impactGlass_light_00'+s,.01,.3,-5+p,.04,.14)
        c.fx('chip-lay-1',0,.42,p+2,-.08,.13)
        c.drop(i,.006,.33,p+2,.19,.18)
        c.glint(0,[74,76][i],.75,-.07)
        c.note('vibes',[79,83][i],.087,.19,.22)
        c=Cue('flip'+suffix,.264,-17.7)
        c.fx('card-slide-'+s,0,.57,5+p,-.22,.18)
        c.fx('bookFlip2',.016,.41,4+p,-.04,.17)
        c.fx('card-place-'+s,.072,.68,5+p,.18,.17,start=.092)
        c.fx('impactWood_light_00'+s,.112,.33,-4+p,.17,.12)
        c=Cue('menu'+suffix,.156,-18)
        c.fx('impactSoft_medium_002',0,.55,p+4,0,.115)
        c.fx('chip-lay-1',.001,.51,p-2,-.06,.107)
        c.note('marimba',[67,64][i],0,.45,.06,.139)
    c=Cue('door',.661,-16.9)
    c.fx('metalLatch',0,.53,3,-.21,.183)
    c.fx('doorOpen_1',.043,.63,4,.11,.531)
    c.fx('impactPlank_medium_001',.29,.28,5,.16,.329)
    c=Cue('rope',.429,-17.3)
    c.fx('beltHandle1',0,.43,-3,-.21,.24)
    c.fx('scrape-b',.007,.35,-3,.12,.27,lp=5300)
    c.fx('clothBelt',.017,.43,2,-.11,.31,start=.283)
    c.fx('wood-low-b',.231,.47,-7,.13,.16)
    c=Cue('switch',.241,-17.8,.092)
    c.fx('switch_002',0,.72,-2,0,.155,lp=6400)
    c.fx('impactMetal_light_002',.037,.31,-8,.1,.16)
    c.fx('impactWood_medium_002',.049,.48,2,-.09,.156)
    c=Cue('chest',.981,-15.9,.22)
    c.fx('metalLatch',0,.56,-2,-.12,.201)
    c.fx('creak1',.014,.31,6,.12,.384,start=.09)
    c.fx('handleCoins',.16,.39,4,-.03,.58)
    c.fx('impactWood_medium_002',.203,.48,-4,.16,.29)
    c.strum(.21,[55,59,62,67],.29)
    c.glint(.238,71,.48,-.13)
    c.glint(.338,74,.47,.16)
    c.glint(.435,79,.37,.2)
    c=Cue('paper',.423,-17.2)
    c.fx('bookFlip1',0,.87,5,-.18,.36,start=.211)
    c.fx('card-fan-1',.015,.5,7,.18,.39,start=.087)
    c.fx('bookOpen',.22,.5,1,.02,.19)

# BS.1770 K-weighting biquads, evaluated at 44.1 kHz. For short UI events use
# their own duration instead of filling a 400 ms window with extra silence.
def weight_sos():
    k=np.tan(np.pi*1681.974450955533/rate)
    q=.7071752369554196
    vh=10**(3.999843853973347/20)
    vb=vh**.4996667741545416
    a=1+k/q+k*k
    high=np.array([vh+vb*k/q+k*k,2*(k*k-vh),vh-vb*k/q+k*k,a,2*(k*k-1),1-k/q+k*k])/a
    k=np.tan(np.pi*38.13547087602444/rate)
    q=.5003270373238773
    a=1+k/q+k*k
    return np.array([high,[1,-2,1,1,2*(k*k-1)/a,(1-k/q+k*k)/a]])

def loudness(x):
    power=np.sum(signal.sosfilt(weight_sos(),x,axis=0)**2,axis=1)
    blocks=np.insert(np.cumsum(power),0,0)
    n=min(fr(.4),len(x))
    return -.691+10*np.log10(max(1e-10,np.max(blocks[n:]-blocks[:-n])/n))

def true_peak(x):
    return 20*np.log10(np.max(abs(signal.resample_poly(x,4,1,axis=0))))

def master(c,seed):
    x=R.filter_audio(c.room(seed,c.wet,.38),13600,60).astype('float64')
    # Shorten preparatory rustle on quieter samples without changing the time map.
    envelope=np.abs(x).max(axis=1)
    offset=max(0,np.flatnonzero(envelope>envelope.max()*.074)[0]-fr(.009))
    if offset: x=np.pad(x[offset:],((0,offset),(0,0)))
    # Soften the narrow, bright edge of close-mic paper and metal on phone speakers.
    spectrum=np.abs(np.fft.rfft(x.mean(axis=1)))**2
    if spectrum[np.fft.rfftfreq(len(x),1/rate)>6000].sum() > .08*spectrum.sum():
        x=R.filter_audio(x,6320,50)
    x=R.cut(x,c.dur,.0013,min(.145,c.dur*.227))
    # Gentle stereo-linked peak control, preserving the low level foley tail.
    peak=ndimage.maximum_filter1d(np.max(abs(x),axis=1),fr(.019))
    peak=ndimage.uniform_filter1d(peak,fr(.012))
    x/=np.maximum(.14,peak[:,None])**.47
    for _ in range(3):
        x*=10**((c.target-loudness(x))/20)
        x=np.tanh(x/.79)*.79
    return x*10**(min(-1.95-true_peak(x),c.target-loudness(x))/20)

def write(name,x):
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(rate),'-ac','2','-i','-',
        '-c:a','libmp3lame','-b:a','224k','-map_metadata','-1',str(here/name)],
        input=x.astype('<f4').tobytes(),check=True)

def silence(t):
    return np.zeros((fr(t),2))

def bank():
    sound_design()
    cues={}
    gap=silence(.092)
    start=len(gap)
    parts=[gap]
    for i,(name,c) in enumerate(raw.items()):
        y=master(c,61+i)
        cues[name]=[round(start/rate,6),round(len(y)/rate,6)]
        parts.extend([y,gap])
        start+=len(y)+len(gap)
    (here/'cues.json').write_text(json.dumps(cues,indent=2)+'\n')
    out=here/'foley-v3.mp3'
    write(out.name,np.concatenate(parts))
    data=decode(out)
    assert len(data)==start, 'encoder padding needs gapless metadata'
    oldbank=json.loads((family/'dist/harbor-audio-data.js').read_text().split('=',1)[1].strip().rstrip(';'))
    old=decode(family/'dist/audio'/oldbank['bank'])
    assert not set(oldbank['cues'])-set(cues)
    ab=[]
    stats={}
    cuts={}
    for name,(at,dur) in cues.items():
        y=data[fr(at):fr(at)+fr(dur)]
        cuts[name]=y
        mono=y.mean(axis=1)
        power=np.abs(np.fft.rfft(mono))**2
        freq=np.fft.rfftfreq(len(mono),1/rate)
        stats[name]={'loudness':round(float(loudness(y)),2),'truePeak':round(float(true_peak(y)),2),
                     'above6kPct':round(float(100*power[freq>6000].sum()/power.sum()),2),
                     'onsetMs':round(float(np.flatnonzero(np.abs(mono)>np.max(abs(mono))*.075)[0]/44.1),1)}
        if name in oldbank['cues']:
            s,d=oldbank['cues'][name]
            a=old[fr(s):fr(s)+fr(d)]
            stats[name]['oldLoudness']=round(float(loudness(a)),2)
            if name in ('cast','catch-2','retry','buoy-move-1','reef-move-1','dock-move-1','radio-move-1','dock-win','finish'):
                # The two versions in each pair have matched event loudness.
                a=a*10**((loudness(y)-loudness(a))/20)
                ab.extend([a,silence(.22),y,silence(.58)])
    (here/'levels.json').write_text(json.dumps(stats,indent=2)+'\n')
    assert max(v['truePeak'] for v in stats.values()) < -1
    assert max(v['onsetMs'] for v in stats.values()) < 56
    assert min(v['loudness'] for v in stats.values()) > -21
    demo=[]
    for line in ['menu menu-2 door paper flip flip-2 camera','rope sail cast catch-1 catch-2 catch-3 streak',
        'bubble bubble-2 buoy-move-1 buoy-move-2 retry buoy-win','roll dock-move-1 dock-move-2 dock-win',
        'switch radio-move-1 radio-move-2 radio-win','reef-move-1 reef-move-2 pearl pearl-2 reef-win chest finish']:
        for key in line.split():
            demo.extend([cuts[key],silence(.074)])
        demo.append(silence(.32))
    for name,parts in [('audition',demo),('compare',ab)]:
        x=np.concatenate(parts)
        write(name+'.mp3',x*10**(min(0,-2.3-true_peak(x))/20))
    print(f'{len(stats)} cues, {start/rate:.2f} seconds, {out.stat().st_size} bytes')
    for key,d in stats.items():
        print(key,*d.values())

if __name__=='__main__':
    bank()

