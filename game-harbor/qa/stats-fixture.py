"""Synthetic browser-days for layout and report timing. Only in disposable QA folders."""
from pathlib import Path
from contextlib import closing
import json
import random
import sys
import time

root=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root/'server'))
import service
from island_stats import DAY, HOUR, localday, timestamp, report, TOPICS, META
folder=Path(sys.argv[1]).resolve()
assert folder.parent==root/'.local-data' and folder.name.startswith('stats-qa-')
app=service.Accounts(folder,'http://127.0.0.1:41738')
now=int(time.time()*1000)
today=localday(now)
rng=random.Random(51)
history={}
count=0
with closing(service.connect(app.db)) as c:
    assert c.execute('select count(*) from members').fetchone()[0]==0
    c.execute('update stats_start set at=?',(timestamp(today-40),))
    for day in range(today-40,today):
        rows=[]
        for i in range(rng.randint(15,100)):
            a=timestamp(day)+rng.randint(0,22)*HOUR
            t=rng.randrange(1200)
            if t in history and history[t][1]==day:
                continue
            first,last,played=history.get(t,(day,0,0))
            token=app.tag('synthetic',str((i,day)))[:16]
            member=i%2
            def add(k,s='home',m='',g=0,d=-1,ms=0,topic=0,rank=-1,meta=''):
                global count,a
                count+=1
                rows.append((day,token,count.to_bytes(16,'big'),a,day-first,min(181,day-last),
                             min(181,day-played),k,s,m,g,d,ms,topic,rank,meta,member))
                a+=max(1000,ms)
            meta='/'.join(rng.choice(values) for values in META)
            add('view',meta=meta)
            add('load',ms=rng.randrange(6300))
            if i%10==1:
                add('join');add('signup')
            if i%13==1:
                add('imageError')
            if i%8:
                m=rng.choice(list(TOPICS))
                s,k=m.split('/')
                add('view',s,meta=meta)
                args=(s,k,rng.randint(1,6),rng.randrange(5 if s=='code' else 3))
                add('start',*args)
                for n in range(6):
                    add('time',*args,ms=rng.randint(1000,20000))
                    topic=int(rng.choice(list(TOPICS[m])))
                    if n%3==0:
                        add('wrong',*args,topic=topic);add('hint',*args)
                    add('right',*args,topic=topic,rank=(2 if n%3==0 else 0))
                if i%5:
                    add('finish',*args)
                if i%3==0:
                    add('start',*args)
                played=day
            history[t]=(first,day,played)
        with service.atomic(c):
            c.executemany('INSERT INTO stats_events VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)',rows)
            c.execute('INSERT INTO stats_accounts VALUES(?,?,?,?,?)',(day,sum(r[7]=='signup' for r in rows),i//4,1,1))
    app.metrics.compact(now)
    start=time.monotonic()
    obj=report(c,today-29,today,now)
    ms=round((time.monotonic()-start)*1000)
    assert len(obj['trend'])==30
    print(json.dumps(dict(test_events=count,report_ms=ms,kb=len(json.dumps(obj,ensure_ascii=False).encode())//1024)))

