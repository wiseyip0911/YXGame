"""First-party, aggregate-only reporting. No stable visitor key crosses midnight.

The browser keeps *dates* of the last visit and last play on-device. To count
a period's distinct browsers, count only browser-days whose previous visit
preceded the period. For retention we only need age in days at the next visit.
The server cannot query a browser's history across days or join it to a phone.
"""
from collections import Counter, defaultdict
from contextlib import closing
import datetime as dt
import hashlib
import hmac
import itertools
import json
from pathlib import Path
import re
import secrets
import threading
import time
import zlib

DAY = 86400000
ZONE = 28800000
HOUR = 3600000
WINDOW = 180
BREAK = 30 * 60000
ADMIN_TTL = 8 * 3600
EPOCH = dt.date(1970, 1, 1)
TOPICS = json.loads(Path(__file__).with_name('topics.json').read_text('utf-8'))
TOKEN = re.compile('[0-9a-f]{32}')
META = [
    'direct internal search social link qr wechat share school'.split(),
    'phone tablet desktop'.split(),
    'ios android windows mac linux other'.split(),
    'wechat edge chrome safari firefox qq other'.split(),
    'xs sm md lg xl'.split()
]
ERRORS = {'scriptError','promiseError','imageError','audioError','fileError','apiError'}
SIMPLE = {'view','load','join','signin','profile','record','settings'} | ERRORS
GAME = {'start','right','wrong','hint','demo','finish','pause','resume','leave'}
PLAY = {'start','right','wrong'}
EVENT = SIMPLE | GAME | {'time','break'}
FIELDS = {'id','at','k','s','m','g','d','ms','topic','rank','meta'}
SCHEMA = """
CREATE TABLE IF NOT EXISTS stats_start (id INTEGER PRIMARY KEY CHECK(id=1), at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS stats_accounts (
    day INTEGER PRIMARY KEY, signups INTEGER DEFAULT 0, logins INTEGER DEFAULT 0,
    deletions INTEGER DEFAULT 0, imports INTEGER DEFAULT 0
);
CREATE TABLE IF NOT EXISTS stats_events (
    day INTEGER NOT NULL, who BLOB NOT NULL, id BLOB NOT NULL,
    at INTEGER NOT NULL, age INTEGER NOT NULL, gap INTEGER NOT NULL, playgap INTEGER NOT NULL,
    kind TEXT NOT NULL, subject TEXT NOT NULL, mode TEXT NOT NULL,
    g INTEGER NOT NULL, d INTEGER NOT NULL, ms INTEGER NOT NULL, topic INTEGER NOT NULL,
    rank INTEGER NOT NULL, meta TEXT NOT NULL, member INTEGER NOT NULL,
    PRIMARY KEY(day,who,id)
) WITHOUT ROWID;
CREATE INDEX IF NOT EXISTS stats_order ON stats_events(day,who,at);
CREATE TABLE IF NOT EXISTS stats_daily(day INTEGER PRIMARY KEY, payload BLOB NOT NULL);
CREATE TABLE IF NOT EXISTS stats_admin (digest BLOB PRIMARY KEY, expires INTEGER NOT NULL);
"""

def localday(now):
    return (now + ZONE) // DAY

def date(day):
    return (EPOCH + dt.timedelta(days=day)).isoformat()

def timestamp(day):
    return day * DAY - ZONE

def check_profile(p, today):
    return (type(p) is dict and p.keys()=={'day','token','age','gap','playgap'}
            and type(p['token']) is str and TOKEN.fullmatch(p['token'])
            and type(p['day']) is int and today-1 <= p['day'] <= today
            and type(p['age']) is int and 0 <= p['age'] <= WINDOW+1
            and all(type(p[k]) is int and 1 <= p[k] <= WINDOW+1 for k in ('gap','playgap')))

def automated(e):
    return (e.get('HTTP_X_HARBOR_AUTO')=='1' or e.get('HTTP_DNT')=='1'
            or e.get('HTTP_SEC_GPC')=='1'
            or re.search(r'bot\b|spider|crawl|headless|lighthouse|pagespeed|preview|slurp|wget|curl/',
                         e.get('HTTP_USER_AGENT',''),re.I))

def valid_meta(meta):
    return (isinstance(meta,list) and len(meta)==len(META)
            and all(type(v) is str and v in options for v,options in zip(meta,META)))

def events(rows, profile, now, modes, need):
    need(type(rows) is list and 1<=len(rows)<=64)
    day = profile['day']
    for r in rows:
        need(type(r) is dict and r.keys()<=FIELDS)
        k,s,m = r.get('k'),r.get('s'),r.get('m','')
        g,d,n = r.get('g',0),r.get('d',-1),r.get('ms',0)
        at,key = r.get('at'),r.get('id')
        topic,rank,meta = r.get('topic',0),r.get('rank',-1),r.get('meta',[])
        need(type(key) is str and TOKEN.fullmatch(key))
        need(type(k) is str and k in EVENT and type(s) is str and (s in modes or s=='home'))
        need(type(m) is str and (not m or s in modes and m in modes[s]))
        need(all(type(x) is int for x in (at,g,d,n,topic,rank)))
        need(0<=g<=6 and -1<=d<=(4 if s=='code' else 2))
        need(localday(at)==day and now-DAY<=at<=now+120000)
        need(valid_meta(meta) if k=='view' else meta==[])
        need(0<=topic<2**32 and (not topic or k in ('right','wrong')))
        need(0<=rank<=3 if k=='right' else rank==-1)
        if k in SIMPLE:
            need(not m and g==0 and d==-1)
        if k in GAME:
            need(m and d>=0 and (g>0 or s=='science'))
        if k in ('time','break'):
            need(s!='home')
        if k=='time':
            need(1<=n<=20000 and at+n<=timestamp(day+1) and at+n<=now+120000)
        elif k=='load':
            need(0<=n<=120000)
        else:
            need(n==0)
        if topic and str(topic) not in TOPICS[s+'/'+m]:
            topic=0
        yield (bytes.fromhex(key),at,k,s,m,g,d,n,topic,rank,'/'.join(meta))

class Metrics:
    def __init__(self, app, modes, need, atomic, connect):
        self.app,self.modes,self.need,self.atomic,self.connect=app,modes,need,atomic,connect
        self.secret=app.db.with_name('admin.sha256')
        self.cookie='__Host-island-stats' if app.secure else 'local_stats'
        self.lock=threading.Lock()
        self.maintenance=threading.Lock()
        self.last=-1
        if set(TOPICS)!={s+'/'+m for s in modes for m in modes[s]}:
            raise RuntimeError('Inconsistent analytics catalog')

    def setup(self,c,now):
        c.executescript(SCHEMA)
        c.execute('INSERT OR IGNORE INTO stats_start VALUES(1,?)',(now,))

    def key(self,p):
        # Different salt domains for visitors, accounts, limits and admin sessions.
        return self.app.tag('stats-'+str(p['day']),p['token'])[:16]

    def record_account(self,c,action,data,now):
        # Only from a successful server-side transaction. No account id is used.
        day=localday(now)
        c.execute('''INSERT INTO stats_accounts VALUES(?,?,?,?,?) ON CONFLICT(day) DO UPDATE SET
                     signups=signups+excluded.signups,logins=logins+excluded.logins,
                     deletions=deletions+excluded.deletions,imports=imports+excluded.imports''',
                  (day,int(action=='register'),int(action=='login'),int(action=='remove'),
                   int(action=='register' and bool(data.get('guest')))))
        p=data.get('metrics')
        if action=='register' and check_profile(p,day) and p['day']==day:
            c.execute('INSERT INTO stats_events VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)',
                      (day,self.key(p),secrets.token_bytes(16),now,p['age'],p['gap'],p['playgap'],
                       'signup','home','',0,-1,0,0,-1,'',1))

    def collect(self,c,data,e,ip,digest,now):
        need=self.need
        p=data.get('profile')
        need(data.keys()=={'profile','rows'} and check_profile(p,localday(now)))
        self.app.rate(c,self.app.tag('stats-ip',ip),1200,60)
        batch=list(events(data['rows'],p,now,self.modes,need))
        if automated(e) and self.app.secure:
            return {'accepted':0,'excluded':True}
        visitor=self.key(p)
        self.app.rate(c,self.app.tag('stats-browser',visitor.hex()),120,60)
        member=int(self.app.current(c,digest) is not None)
        with self.atomic(c):
            n=c.total_changes
            c.executemany('INSERT OR IGNORE INTO stats_events VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)',
                          ((p['day'],visitor,key,at,p['age'],p['gap'],p['playgap'],*event,member)
                           for key,at,*event in batch))
            added=c.total_changes-n
        return {'accepted':added}

    def admin(self,c,data,e,ip,headers,now):
        need=self.need
        op=data.get('op')
        need(op in ('login','logout','report'))
        key=self.secret.read_bytes().strip() if self.secret.exists() else b''
        need(re.fullmatch(b'[0-9a-f]{64}',key),'disabled',503)
        token=next((v.strip().partition('=')[2] for v in e.get('HTTP_COOKIE','').split(';')
                    if v.strip().startswith(self.cookie+'=')),'')
        def digest(value):
            return self.app.tag('stats-admin-'+key.decode('ascii'),value)
        def cookie(value):
            headers.append(('Set-Cookie',self.cookie+'='+value+'; Path=/; HttpOnly; SameSite=Strict; Max-Age='
                            +str(ADMIN_TTL if value else 0)+('; Secure' if self.app.secure else '')))
        current=digest(token)
        if op=='logout':
            c.execute('DELETE FROM stats_admin WHERE digest=?',(current,))
            cookie('')
            return {'ok':True}
        if op=='login':
            self.app.rate(c,self.app.tag('stats-auth',ip),12,600)
            secret=data.get('key')
            need(type(secret) is str and len(secret)<=128 and
                 hmac.compare_digest(hashlib.sha256(secret.encode()).hexdigest().encode(),key),'denied',401)
            value=secrets.token_urlsafe(32)
            with self.atomic(c):
                c.execute('DELETE FROM stats_admin WHERE expires<=? OR digest=?',(now,current))
                c.execute('INSERT INTO stats_admin VALUES(?,?)',(digest(value),now+ADMIN_TTL*1000))
            cookie(value)
            return {'ok':True}
        session=c.execute('SELECT expires FROM stats_admin WHERE digest=? AND expires>?',(current,now)).fetchone()
        need(session,'denied',401)
        self.app.rate(c,self.app.tag('stats-report',ip),60,60)
        today=localday(now)
        def day_from(field,default):
            if field not in data:
                return default
            need(type(data[field]) is str and re.fullmatch(r'\d{4}-\d{2}-\d{2}',data[field]))
            return (dt.date.fromisoformat(data[field])-EPOCH).days
        end=day_from('end',today)
        start=day_from('start',end-6)
        need(today-WINDOW<start<=end<=today and end-start<90,'dates')
        need(self.lock.acquire(timeout=1),'wait',429)
        try:
            # Consistent WAL read snapshot, no writer lock during aggregation.
            c.execute('BEGIN')
            try:
                return dict(report(c,start,end,now),expires=session[0])
            finally:
                c.rollback()
        finally:
            self.lock.release()

    def compact(self,now):
        """Seal days that can no longer accept delayed batches, then drop all keys."""
        today=localday(now)
        if today==self.last or not self.maintenance.acquire(blocking=False):
            return
        try:
            with closing(self.connect(self.app.db)) as c:
                floor=today-WINDOW+1
                with self.atomic(c):
                    for table in ('stats_daily','stats_accounts','stats_events'):
                        c.execute('DELETE FROM '+table+' WHERE day<?',(floor,))
                    c.execute('DELETE FROM stats_admin WHERE expires<=?',(now,))
                for d, in list(c.execute('SELECT DISTINCT day FROM stats_events WHERE day<?',(today-1,))):
                    raw=json.dumps(summarize(c,d,now),ensure_ascii=False,separators=(',',':')).encode()
                    with self.atomic(c):
                        c.execute('INSERT OR REPLACE INTO stats_daily VALUES(?,?)',(d,zlib.compress(raw)))
                        c.execute('DELETE FROM stats_events WHERE day=?',(d,))
                self.last=today
        finally:
            self.maintenance.release()

    def worker(self):
        def work():
            while True:
                try:
                    self.compact(int(time.time()*1000))
                except Exception as err:
                    print('Daily statistics maintenance:',type(err).__name__,flush=True)
                time.sleep(300)
        threading.Thread(target=work,daemon=True,name='daily-totals').start()


def groups():
    return defaultdict(lambda:defaultdict(Counter))

def summarize(c,day,now):
    """Stream in visitor/time order. Never return an event, key or timestamp."""
    out=groups()
    total=out['main']['all']
    start=timestamp(day)
    rows=c.execute('''SELECT * FROM stats_events WHERE day=?
                      ORDER BY who,at,CASE kind WHEN 'view' THEN 0 WHEN 'start' THEN 1
                      WHEN 'finish' THEN 3 ELSE 2 END''',(day,))
    for _,stream in itertools.groupby(rows,lambda r:r['who']):
        visit=Session(out)
        seen=set()
        covered=start
        playing=converted=signed=guest=False
        active_ms=0
        first=None
        def unique(group,key,col):
            tag=(group,key,col)
            if tag not in seen:
                out[group][key][col]+=1
                seen.add(tag)
        for r in stream:
            at,k,s,m=r['at'],r['kind'],r['subject'],r['mode']
            if k=='signup':
                converted=True
                continue
            if first is None:
                first=r
            member='member' if r['member'] else 'guest'
            guest|=not r['member']
            signed|=bool(r['member'])
            subject=out['subjects'][s]
            hour=str((at-start)//HOUR)
            hourly=out['hours'][hour]
            role=out['roles'][member]
            scope=[total,subject,role]
            ms=r['ms']
            if k=='time':
                # Intersecting tabs count once, using the earliest span first.
                end=at+ms
                at=max(covered,at)
                if at>=end:
                    continue
                covered=end
                ms=end-at
                active_ms+=ms
                a=at
                while a<end:
                    h=(a-start)//HOUR
                    b=min(end,start+(h+1)*HOUR)
                    out['hours'][str(h)]['time']+=b-a
                    a=b
            else:
                scope.append(hourly)
            if at-visit.last>=BREAK and visit.last:
                visit.close(now,day)
                visit=Session(out)
            visit.add(r,ms)
            unique('subjects',s,'uv')
            unique('roles',member,'uv')
            if k in PLAY:
                playing=True
                unique('roles',member,'players')
                unique('subjects',s,'players')
            if m:
                key=s+'/'+m
                level=key+'/'+str(r['g'])+'/'+str(r['d'])+'/'+member
                scope.extend([out['games'][key],out['levels'][level]])
                if k in PLAY:
                    unique('games',key,'players')
                if k in ('right','wrong'):
                    tid=str(r['topic'])
                    label=TOPICS[key].get(tid,'综合练习')
                    scope.append(out['topics'][level+'/'+label])
            if k=='view':
                for group,name in zip(('sourcesPV','devices','systems','browsers','widths'),r['meta'].split('/')):
                    out[group][name]['view']+=1
                    unique(group,name,'uv')
            if k in ERRORS:
                out['problems'][s][k]+=1
                unique('main','all','affected')
                unique('problems',s,'affected')
            if k=='load':
                bucket='fast' if ms<1500 else 'medium' if ms<3000 else 'slow' if ms<6000 else 'verySlow'
                out['speed'][bucket]['load']+=1
                for v in scope:
                    v['loadMs']+=ms
            for v in scope:
                v[k]+=ms if k=='time' else 1
                if k=='right':
                    v[['solo','corrected','helped','shown'][r['rank']]]+=1
        if first is None:
            continue
        visit.close(now,day)
        total['uv']+=1
        total['players']+=int(playing)
        total['playerTime']+=active_ms if playing else 0
        total['new']+=int(first['age']==0)
        total['converted']+=int(converted)
        total['convertedPlay']+=int(converted and playing)
        total['signed']+=int(signed)
        total['guestOnly']+=int(guest and not signed)
        total['recent']+=int(now-300000<visit.last<=now+120000)
        out['gap'][str(first['gap'])]['uv']+=1
        if playing:
            out['gap'][str(first['playgap'])]['players']+=1
        if first['age'] in (1,7,30):
            out['age'][str(first['age'])]['returns']+=1
    return out

class Session:
    def __init__(self,out):
        self.out=out
        self.last=self.stage=self.ms=self.pv=0
        self.mode=self.source=self.lastpage=self.landing=self.step=''
        self.answered=False
        self.played=False

    def add(self,r,ms):
        k,s,m=r['kind'],r['subject'],r['mode']
        self.last=max(self.last,r['at']+(r['ms'] if k=='time' else 0))
        if not self.landing:
            self.landing=s
        if k=='view':
            self.pv+=1
            if not self.source:
                self.source=r['meta'].split('/')[0]
            if self.lastpage and self.lastpage!=s:
                self.out['paths'][self.lastpage+'>'+s]['visits']+=1
        self.lastpage=s
        if k=='time':
            self.ms+=ms
        if s!='home':
            self.stage=max(self.stage,1)
        if k in PLAY:
            self.played=True
        if k=='start':
            self.stage=5 if self.stage>=4 else max(2,self.stage)
            self.mode=s+'/'+m
            self.answered=False
        if k in ('right','wrong') and self.mode==s+'/'+m:
            self.answered=True
            self.stage=max(self.stage,3)
        if k=='finish' and self.answered and self.mode==s+'/'+m:
            self.stage=max(self.stage,4)
        if k in ('view','start','finish','join','signin','record','pause','resume','leave','break'):
            step=s+'/'+m if k=='start' else (s if k=='view' else k)
            if self.step and step!=self.step:
                self.out['steps'][self.step+'>'+step]['visits']+=1
            self.step=step

    def close(self,now,day):
        v=self.out['main']['all']
        ended=day<localday(now) or now-self.last>=BREAK
        for dest in (v,self.out['landing'][self.landing],self.out['sources'][self.source or 'direct']):
            dest['sessions']+=1
            dest['playing']+=int(self.played)
            dest['completeSessions']+=int(self.stage>=4)
            dest['ended']+=int(ended)
            dest['bounce']+=int(ended and self.pv<=1 and not self.played)
        if ended:
            self.out['exits'][self.lastpage]['sessions']+=1
            self.out['drop'][str(self.stage)]['sessions']+=1
            self.out['lastStep'][self.step or self.lastpage]['sessions']+=1
        if self.ms:
            v['timed']+=1
            bucket=next((str(n) for n in (1,5,15,30,60) if self.ms<n*60000),'more')
            self.out['duration'][bucket]['sessions']+=1
        for i in range(self.stage+1):
            self.out['funnel'][str(i)]['sessions']+=1

def report(c,start,end,now):
    today=localday(now)
    enabled=c.execute('SELECT at FROM stats_start WHERE id=1').fetchone()[0]
    floor=max(localday(enabled),today-WINDOW+1)
    previous=start-(end-start+1)
    earliest=max(floor,min(previous,today-29))
    # Older reports also need subsequent days when computing cohort retention.
    daily={}
    for row in c.execute('SELECT day,payload FROM stats_daily WHERE day>=?',(earliest,)):
        daily[row[0]]=json.loads(zlib.decompress(row[1]))
    for d, in c.execute('SELECT DISTINCT day FROM stats_events WHERE day>=?',(earliest,)):
        daily[d]=summarize(c,d,now)
    for r in c.execute('SELECT * FROM stats_accounts WHERE day>=?',(earliest,)):
        daily.setdefault(r['day'],{}).setdefault('main',{}).setdefault('all',{}).update(
            {k:r[k] for k in ('signups','logins','deletions','imports')})
    def one(d):
        return daily.get(d,{}).get('main',{}).get('all',{})
    def distinct(a,b,k):
        return sum(v.get(k,0) for d in range(a,b+1)
                   for gap,v in daily.get(d,{}).get('gap',{}).items() if int(gap)>d-a)
    def summary(a,b):
        totals=Counter()
        for d in range(a,b+1):
            totals.update(one(d))
        totals['visitorDays']=totals['uv']
        totals['playerDays']=totals['players']
        totals['uv']=distinct(a,b,'uv')
        totals['players']=distinct(a,b,'players')
        totals['returning']=max(0,totals['uv']-totals['new'])
        return totals
    trend=[]
    by=groups()
    for d in range(start,end+1):
        point=dict(one(d),date=date(d),observed=d>=floor)
        for lag in (1,7,30):
            # Today's incomplete cohort is deliberately withheld.
            mature=d>=floor and d+lag<today and point.get('new',0)>0
            value=daily.get(d+lag,{}).get('age',{}).get(str(lag),{}).get('returns',0)
            point['d'+str(lag)]=min(point['new'],value) if mature else None
        trend.append(point)
        for group,items in daily.get(d,{}).items():
            if group in ('main','gap','age'):
                continue
            for key,counts in items.items():
                by[group][key].update(counts)
    current=summary(start,end)
    reference=summary(previous,start-1) if previous>=floor else None
    members=c.execute('SELECT count(*) FROM members').fetchone()[0]
    return dict(now=now,started=enabled,first=date(floor),today=date(today),
                start=date(start),end=date(end),earliest=date(today-WINDOW+1),
                totals=current,prior=reference,trend=trend,groups=by,
                live=dict(accounts=members,recent=one(today).get('recent',0),
                          dau=distinct(today,today,'players'),wau=distinct(today-6,today,'players'),
                          mau=distinct(today-29,today,'players'),today=one(today)))


