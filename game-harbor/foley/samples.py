"""Fetch only the CC0 recordings used in design.py. No network during gameplay."""
from pathlib import Path
from urllib.request import Request, urlopen
import concurrent.futures, json, hashlib, time

here=Path(__file__).resolve().parent
cache=here/'.sounds'
revision='34bbe8b525b5ceff3804915ea745532af11f6055'
url_base='https://raw.githubusercontent.com/Mcamento8/open-game-sfx-index/'+revision+'/audio/'
packs={
    'impact-sounds':'impactGlass_light_001 impactGlass_light_002 impactSoft_medium_002 impactWood_light_001 impactWood_light_002 impactWood_medium_002 impactPlank_medium_001 impactMetal_light_002',
    'casino-audio':'card-place-1 card-place-2 card-slide-1 card-slide-2 card-fan-1 chip-lay-1 chips-collide-1 chips-collide-2 dice-throw-1 dice-shake-2',
    'rpg-audio':'beltHandle1 bookFlip1 bookFlip2 bookOpen cloth1 cloth2 clothBelt creak1 doorOpen_1 handleCoins metalClick metalLatch',
    'interface-sounds':'click_001 switch_002 toggle_001',
}

def load(pair):
    pack,key=pair
    dest=cache/pack
    dest.mkdir(exist_ok=True,parents=True)
    path=dest/(key+'.ogg')
    url=url_base+pack+'/'+path.name
    if not path.exists():
        for i in range(3):
            try:
                blob=urlopen(Request(url,headers={'User-Agent':'Harbor game audio renderer'}),timeout=25).read()
                if blob[:4]!=b'OggS':
                    raise ValueError('Invalid recording: '+key)
                path.write_bytes(blob)
                break
            except OSError:
                if i==2: raise
                time.sleep(1)
    return {'author':'Kenney','license':'CC0 1.0','page':'https://kenney.nl/assets/'+pack,
        'url':url,'sha256':hashlib.sha256(path.read_bytes()).hexdigest()}

if __name__=='__main__':
    with concurrent.futures.ThreadPoolExecutor(8) as pool:
        info=list(pool.map(load,[(p,k) for p,keys in packs.items() for k in keys.split()]))
    (cache/'sources.json').write_text(json.dumps(info,indent=2))
    print('Recordings:',len(info))
