"""Single-origin account and aggregate reporting API behind the site proxy."""
import base64
from contextlib import closing, contextmanager
import hashlib
import hmac
import json
import os
from pathlib import Path
import re
import secrets
import sqlite3
import sys
import time
from island_stats import Metrics, automated

TTL = 30 * 86400
LIMIT = 2 * 1024 * 1024
DAY_MS = 86400000
BEIJING = 8 * 3600000
MAX_HISTORY = 40000
MODES = {
    'code': set('pilot helm loop signal call switch deduce bits pattern circuit crab stack queue probe tree sail cable maze sonar dock pack berth vault stairs nim script patch bridge trace recur string palin zip bracket flags tile paint ice wheel crown span fuse rise coins merge'.split()),
    'math': set('fish reef buoy dock radio clock shop craft compass pearl'.split()),
    'english': set('fish pair spell tide line radio'.split()),
    'science': set(('garden wild body reef micro lab weather cosmos cycle rock moon light '
                    'sound magnet build matter power dive safari drift bloom ramp prism sonar').split()),
}
EVENTS = set('time enter start pause resume leave right wrong hint demo finish break'.split())
ROW_FIELDS = {'id','at','end','subject','mode','g','d','kind'}
KEYS = {
    'code':re.compile(r'cb1_(?:meta|'+'|'.join(sorted(MODES['code']))+')'),
    'math':re.compile(r'(?:fish_(?:profile_v1|round_v1|log_[1-6]_[012])|bay_(?:run_(?:reef|buoy|dock|radio|clock|shop|craft|compass|pearl)_v1|evidence_[1-6]_[012]|cards_v1|last_v1))'),
    'english':re.compile(r'engbay1_(?:prefs|(?:r|s[1-6][012])(?:fish|pair|spell|tide|line|radio))'),
    'science':re.compile(r'scibay1_(?:prefs|last|year|voyage|tier[0-6]|pass(?:[0-9]|1[0-4])|(?:r|keep|atlas|s[0-6][012])(?:garden|wild|body|reef|micro|lab|weather|cosmos|cycle|rock|moon|light|sound|magnet|build|matter|power|dive|safari|drift|bloom|ramp|prism|sonar))')
}
schema = """
CREATE TABLE IF NOT EXISTS members(
    uid TEXT PRIMARY KEY, lookup BLOB NOT NULL UNIQUE, suffix TEXT NOT NULL,
    salt BLOB NOT NULL, verifier BLOB NOT NULL, created INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS sessions(
    digest BLOB PRIMARY KEY, uid TEXT NOT NULL REFERENCES members ON DELETE CASCADE,
    view TEXT NOT NULL, expires INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS by_owner ON sessions(uid);
CREATE INDEX IF NOT EXISTS expiry ON sessions(expires);
CREATE TABLE IF NOT EXISTS saves(
    uid TEXT NOT NULL REFERENCES members ON DELETE CASCADE, subject TEXT NOT NULL,
    name TEXT NOT NULL, version INTEGER NOT NULL, writer TEXT NOT NULL, seq INTEGER NOT NULL,
    data TEXT NOT NULL, PRIMARY KEY(uid,name)
);
CREATE TABLE IF NOT EXISTS limits(tag BLOB PRIMARY KEY, hits INTEGER NOT NULL, until INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS play_log(
    uid TEXT NOT NULL REFERENCES members ON DELETE CASCADE, id BLOB NOT NULL,
    at INTEGER NOT NULL, end INTEGER NOT NULL, subject TEXT NOT NULL, mode TEXT NOT NULL,
    g INTEGER NOT NULL, d INTEGER NOT NULL, kind TEXT NOT NULL, PRIMARY KEY(uid,id)
) WITHOUT ROWID;
CREATE INDEX IF NOT EXISTS play_by_time ON play_log(uid,at);
CREATE INDEX IF NOT EXISTS play_window ON play_log(uid,end);
CREATE INDEX IF NOT EXISTS play_spans ON play_log(uid,end,at) WHERE kind='time';
CREATE INDEX IF NOT EXISTS play_expiry ON play_log(end);
CREATE TABLE IF NOT EXISTS play_rules(
    uid TEXT PRIMARY KEY REFERENCES members ON DELETE CASCADE,
    minutes INTEGER NOT NULL, rest INTEGER NOT NULL, cleared INTEGER NOT NULL,
    barrier INTEGER NOT NULL, carry INTEGER NOT NULL, prior INTEGER NOT NULL, resume INTEGER NOT NULL
);
"""

class Fault(Exception):
    def __init__(self,status,code):
        self.status=status
        self.code=code

def need(condition,code='bad',status=400):
    if not condition:
        raise Fault(status,code)

def dump(value):
    return json.dumps(value, ensure_ascii=False, separators=(',',':'), allow_nan=False)

def normalize(value):
    need(isinstance(value,str),'phone')
    value=re.sub(r'[\s-]','',value)
    value=re.sub(r'^\+?86(?=1[0-9]{10}$)','',value)
    need(re.fullmatch(r'1[3-9][0-9]{9}',value),'phone')
    return value

def password(raw):
    need(isinstance(raw,str) and len(raw)>=6,'short')
    return raw.encode('utf8')

def derive(raw,salt):
    return hashlib.scrypt(raw,salt=salt,n=32768,r=8,p=3,maxmem=67108864,dklen=32)

def encode_records(data,subject=None):
    need(type(data) is dict and len(data)<=840,'records')
    records=[]
    for key,obj in data.items():
        group=next((g for g,rule in KEYS.items() if rule.fullmatch(key)),None)
        need(group and (not subject or group==subject),'records')
        need(type(obj) is dict and type(obj.get('at')) is int and 0<obj['at']<2**53,'records')
        text=dump(obj)
        need(len(text.encode('utf8'))<=32768 and not any(x in text for x in ('<','>','"__proto__"','"constructor"','"prototype"')),'records')
        records.append((group,key,text))
    return records

def history_start(now):
    # Beginning of the earliest of the last 30 local calendar days, including today.
    return ((now+BEIJING)//DAY_MS-29)*DAY_MS-BEIJING

def prune_play(c,now):
    floor=history_start(now)
    c.execute("DELETE FROM play_log WHERE end<? OR (end=? AND kind='time')",(floor,floor))
    c.execute('UPDATE play_log SET at=? WHERE end>? AND end<=? AND at<?',
              (floor,floor,floor+30000,floor))

def play_rows(uid, rows, now, cleared):
    need(type(rows) is list and len(rows)<=100,'rows')
    floor=history_start(now)
    for r in rows:
        need(type(r) is dict and r.keys()==ROW_FIELDS,'rows')
        key,at,end=r['id'],r['at'],r['end']
        name,mode,g,d,kind=r['subject'],r['mode'],r['g'],r['d'],r['kind']
        need(type(key) is str and re.fullmatch('[a-f0-9]{32}',key),'rows')
        need(type(name) is str and name in MODES and type(mode) is str
             and (not mode or mode in MODES[name]),'rows')
        need(type(g) is int and 0<=g<=6 and type(d) is int and -1<=d<=(4 if name=='code' else 2),'rows')
        need(type(kind) is str and kind in EVENTS and type(at) is int and type(end) is int
             and 0<at<=end<=now+5000,'rows')
        need(0<end-at<=30000 if kind=='time' else end==at,'rows')
        # Expired retries must not resurrect erased history or reject newer rows.
        at=max(min(at,now),floor,cleared)
        end=min(end,now)
        if end<floor or end<=cleared or (kind=='time' and end<=at):
            continue
        yield (uid,bytes.fromhex(key),at,end,name,mode,g,d,kind)

def play_report(c,uid,now):
    floor=history_start(now)
    covered=floor
    rows=[]
    for item in c.execute('''SELECT id,at,end,subject,mode,g,d,kind FROM play_log
                             WHERE uid=? AND at>=? ORDER BY at,end,id''',(uid,floor-30000)):
        row=dict(item)
        if row['kind']=='time':
            # Give the overlap to the first span. Keep the original id on every
            # surviving tail, and all point events, even those at the same time.
            row['at']=max(covered,row['at'])
            if row['end']<=row['at']:
                continue
            covered=row['end']
        elif row['at']<floor:
            continue
        row['id']=row['id'].hex()
        rows.append(row)
    rows.sort(key=lambda x:x['at'])
    return rows

def rules(c,uid):
    row=c.execute('SELECT * FROM play_rules WHERE uid=?',(uid,)).fetchone()
    return dict(row) if row else dict(uid=uid,minutes=0,rest=5,cleared=0,
                                      barrier=0,carry=0,prior=0,resume=0)

def play_clock(c,r,now):
    """Reconstruct only the current connected session from actual foreground intervals."""
    limit=r['minutes']*60000
    rest=r['rest']*60000
    last=r['prior'] if r['prior']>=history_start(now) else 0
    used=r['carry'] if last else 0
    until=r['resume'] if r['resume']>now else 0
    if until:
        return dict(now=now,limit=r['minutes'],rest=r['rest'],used=limit,
                    until=until,last=last,cleared=r['cleared'])
    floor=max(r['barrier'],history_start(now))
    earliest=now
    spans=[]
    # Scanning newest ends first lets us stop at the first full rest. The
    # partial covering index avoids a scan of the 30-day event history on ticks.
    for at,end in c.execute("""SELECT at,end FROM play_log WHERE uid=? AND kind='time'
                               AND end>? AND at<? ORDER BY end DESC""",(r['uid'],floor,now)):
        end=min(end,now)
        if end+rest<=earliest:
            if not spans:
                last=max(last,end)
            break
        at=max(floor,at)
        earliest=min(earliest,at)
        spans.append((at,end))
    for at,end in sorted(spans):
        at=max(at,last,until)
        if end<=at:
            continue
        if until or at-last>=rest:
            used=until=0
        if limit and used+end-at>=limit:
            last=at+limit-used
            used=limit
            until=last+rest
        else:
            used+=end-at
            last=end
    if (until and until<=now) or (not until and now-last>=rest):
        used=until=0
    return dict(now=now,limit=r['minutes'],rest=r['rest'],used=used,
                until=until,last=last,cleared=r['cleared'])

def roll_play(c,r):
    # Bound reports without rejecting fresh ticks. Checkpoint the timer before
    # trimming so a long session cannot escape its limit by filling the journal.
    edge=c.execute('SELECT end FROM play_log WHERE uid=? ORDER BY end DESC LIMIT 1 OFFSET ?',
                   (r['uid'],MAX_HISTORY)).fetchone()
    if edge is None:
        return
    cutoff=edge[0]
    if cutoff>r['barrier']:
        old=play_clock(c,r,cutoff)
        r.update(barrier=max(cutoff,old['until']),prior=old['last'],resume=old['until'],
                 carry=0 if old['until'] else old['used'])
    c.execute('DELETE FROM play_log WHERE uid=? AND end<=?',(r['uid'],cutoff))

def connect(db):
    c=sqlite3.connect(db,isolation_level=None,timeout=6)
    c.row_factory=sqlite3.Row
    c.execute('PRAGMA foreign_keys=ON')
    c.execute('PRAGMA secure_delete=ON')
    return c

@contextmanager
def atomic(c):
    c.execute('BEGIN IMMEDIATE')
    try:
        yield
        c.commit()
    except BaseException:
        c.rollback()
        raise

class Accounts:
    def __init__(self, folder, origin):
        folder=Path(folder)
        folder.mkdir(exist_ok=True,parents=True,mode=0o700)
        self.origin=origin
        self.db=folder/'accounts.db'
        self.secure=origin.startswith('https://')
        self.cookie='__Host-island' if self.secure else 'local_island'
        key=folder/'server.key'
        if not key.exists() and not self.db.exists():
            with key.open('xb') as f:
                f.write(secrets.token_bytes(32))
            key.chmod(0o600)
        self.key=key.read_bytes()
        self.metrics=Metrics(self,MODES,need,atomic,connect)
        if len(self.key)!=32:
            raise RuntimeError('Invalid account key')
        with closing(connect(self.db)) as c:
            c.execute('PRAGMA journal_mode=WAL')
            c.executescript(schema)
            self.metrics.setup(c,int(time.time()*1000))
            prune_play(c,int(time.time()*1000))

    def tag(self,purpose,value):
        return hmac.digest(self.key,(purpose+':'+value).encode(),'sha256')

    def rate(self,c,tag,amount,period=600):
        now=int(time.time())
        with atomic(c):
            c.execute('DELETE FROM limits WHERE until<=?',(now,))
            c.execute('INSERT INTO limits VALUES(?,1,?) ON CONFLICT(tag) DO UPDATE SET hits=hits+1',(tag,now+period))
            hits=c.execute('SELECT hits FROM limits WHERE tag=?',(tag,)).fetchone()[0]
        need(hits<=amount,'wait',429)

    def current(self,c,digest):
        return c.execute('SELECT members.*,view FROM sessions JOIN members USING(uid) WHERE digest=? AND expires>?',
                         (digest,int(time.time()))).fetchone()

    def cookie_header(self,token):
        opts='; Path=/; HttpOnly; SameSite=Lax; Max-Age='+str(TTL if token else 0)
        return ('Set-Cookie',self.cookie+'='+token+opts+('; Secure' if self.secure else ''))

    def issue(self,c,uid,previous,headers):
        token=secrets.token_urlsafe(32)
        now=int(time.time())
        digest=self.tag('session',token)
        c.execute('DELETE FROM sessions WHERE digest=? OR expires<=?',(previous,now))
        c.execute('INSERT INTO sessions VALUES(?,?,?,?)',(digest,uid,secrets.token_hex(16),now+TTL))
        headers.append(self.cookie_header(token))
        return self.info(c,digest)

    def info(self,c,digest,subject=None):
        row=self.current(c,digest)
        if row is None:
            return {'user':None}
        result={'user':{'id':row['uid'],'phone':'*******'+row['suffix']},'view':row['view']}
        result['usage']=play_clock(c,rules(c,row['uid']),int(time.time()*1000))
        if subject:
            need(subject in KEYS)
            result.update(records={},versions={})
            for item in c.execute('SELECT name,version,data FROM saves WHERE uid=? AND subject=?',(row['uid'],subject)):
                result['records'][item['name']]=json.loads(item['data'])
                result['versions'][item['name']]=item['version']
        return result

    def member(self,c,digest,data):
        row=self.current(c,digest)
        need(row and data.get('view')==row['view'],'expired',401)
        return row

    def auth(self,c,action,data,digest,ip,headers):
        self.rate(c,self.tag('auth-ip',ip),100)
        create=action=='register'
        if action in ('login','register'):
            phone=normalize(data.get('phone'))
            lookup=self.tag('mobile',phone)
            row=c.execute('SELECT * FROM members WHERE lookup=?',(lookup,)).fetchone()
        else:
            row=self.member(c,digest,data)
            lookup=row['lookup']
        raw=password(data.get('password'))
        if create:
            self.rate(c,self.tag('signup-ip',ip),20,3600)
            records=encode_records(data.get('guest',{}))
            salt=secrets.token_bytes(16)
            stored=derive(raw,salt)
            uid=secrets.token_hex(16)
            with atomic(c):
                try:
                    c.execute('INSERT INTO members VALUES(?,?,?,?,?,?)',(uid,lookup,phone[-4:],salt,stored,int(time.time())))
                except sqlite3.IntegrityError:
                    raise Fault(409,'registered')
                c.executemany("INSERT INTO saves VALUES(?,?,?,1,'guest',0,?)",((uid,g,k,v) for g,k,v in records))
                self.metrics.record_account(c,action,data,int(time.time()*1000))
                return self.issue(c,uid,digest,headers)
        attempts=self.tag('attempts',lookup.hex())
        self.rate(c,attempts,12)
        proof=derive(raw,row['salt'] if row else self.tag('dummy',lookup.hex())[:16])
        need(row and hmac.compare_digest(proof,row['verifier']),'credentials',401)
        uid=row['uid']
        if action=='password':
            salt=secrets.token_bytes(16)
            stored=derive(password(data.get('newPassword')),salt)
        with atomic(c):
            # Password checks run outside write transactions. Reject a stale check.
            need(c.execute('SELECT 1 FROM members WHERE uid=? AND verifier=?',(uid,row['verifier'])).fetchone(),'expired',401)
            c.execute('DELETE FROM limits WHERE tag=?',(attempts,))
            if action=='login':
                self.metrics.record_account(c,action,data,int(time.time()*1000))
                return self.issue(c,uid,digest,headers)
            self.member(c,digest,data)
            if action=='usage':
                return self.usage(c,row['uid'],data,verified=True)
            if action=='password':
                c.execute('UPDATE members SET salt=?,verifier=? WHERE uid=?',(salt,stored,uid))
                c.execute('DELETE FROM sessions WHERE uid=?',(uid,))
                return self.issue(c,uid,digest,headers)
            need(action=='remove' and data.get('confirmed') is True)
            c.execute('DELETE FROM members WHERE uid=?',(uid,))
            self.metrics.record_account(c,action,data,int(time.time()*1000))
            headers.append(self.cookie_header(''))
            return {'user':None}

    def usage(self,c,uid,data,verified=False):
        # Callers hold a write transaction, including a fresh check of the view
        # and, for sensitive operations, the member's unchanged password verifier.
        now=int(time.time()*1000)
        op=data['op']
        need(verified or op in ('tick','report'),'credentials',401)
        r=rules(c,uid)
        original=r.copy()
        prune_play(c,now)
        if op=='tick':
            rows=list(play_rows(uid,data.get('rows',[]),now,r['cleared']))
            if rows:
                c.executemany('INSERT OR IGNORE INTO play_log VALUES(?,?,?,?,?,?,?,?,?)',rows)
                roll_play(c,r)
        status=play_clock(c,r,now)
        if op=='configure':
            limit=data.get('limit',r['minutes'])
            rest=data.get('rest',r['rest'])
            need(type(limit) is int and 0<=limit<=120 and type(rest) is int and 1<=rest<=60,'settings')
            r.update(minutes=limit,rest=rest)
            if not limit and status['until']:
                r.update(resume=0,barrier=now,carry=0,prior=status['last'])
            elif limit and not status['until'] and status['used']>=limit*60000:
                status['until']=now+rest*60000
            if limit and status['until']:
                r.update(resume=status['until'],barrier=status['until'],carry=0,prior=status['last'])
            status=play_clock(c,r,now)
        if op=='clear':
            c.execute('DELETE FROM play_log WHERE uid=?',(uid,))
            # Retain the timer but no subjects, modes or event identifiers.
            r.update(cleared=now,barrier=now,carry=status['used'],prior=status['last'])
            status['cleared']=now
        if status['until']:
            # Freeze an issued break. Neither delayed events nor another device
            # can move its deadline or double count play during the break.
            r.update(resume=status['until'],barrier=status['until'],carry=0,prior=status['last'])
        if r!=original:
            c.execute('''INSERT OR REPLACE INTO play_rules VALUES
                       (:uid,:minutes,:rest,:cleared,:barrier,:carry,:prior,:resume)''',r)
        if op=='report':
            status['rows']=play_report(c,uid,now)
        return status

    def save(self,c,data,digest):
        subject=data.get('subject')
        writer=data.get('writer')
        seq=data.get('seq')
        versions=data.get('versions')
        need(type(subject) is str and subject in KEYS and type(writer) is str and re.fullmatch('[a-f0-9]{32}',writer))
        need(type(seq) is int and 0<seq<2**53 and type(versions) is dict)
        items=encode_records(data.get('records'),subject)
        saved={}
        with atomic(c):
            uid=self.member(c,digest,data)['uid']
            for _,k,text in items:
                old=c.execute('SELECT version,writer,seq FROM saves WHERE uid=? AND name=?',(uid,k)).fetchone()
                version=old['version'] if old else 0
                # A page-hide retry can arrive before its preceding request.
                if old and old['writer']==writer:
                    if seq<=old['seq']:
                        saved[k]=version
                        continue
                else:
                    need(versions.get(k,0)==version,'conflict',409)
                saved[k]=version+1
                c.execute('INSERT OR REPLACE INTO saves VALUES(?,?,?,?,?,?,?)',(uid,subject,k,version+1,writer,seq,text))
        return {'versions':saved}

    def route(self,c,e,headers):
        path=e['PATH_INFO']
        method=e['REQUEST_METHOD']
        token=next((x.strip().partition('=')[2] for x in e.get('HTTP_COOKIE','').split(';') if x.strip().startswith(self.cookie+'=')),'')
        digest=self.tag('session',token)
        if method=='GET' and path=='/api/session':
            subject=e.get('HTTP_X_HARBOR_SUBJECT')
            return self.info(c,digest,subject)
        need(method=='POST' and path in ['/api/'+s for s in ('login','register','logout','save','password','remove','usage','metrics','admin')],'missing',404)
        need(e.get('HTTP_ORIGIN')==self.origin and e.get('HTTP_X_HARBOR')=='1','origin',403)
        need(e.get('CONTENT_TYPE','').split(';')[0]=='application/json')
        length=int(e.get('CONTENT_LENGTH') or 0)
        need(0<length<=LIMIT,'size',413)
        if path in ('/api/admin','/api/metrics'):
            need(length<=(1024 if path=='/api/admin' else 24576),'size',413)
        data=json.loads(e['wsgi.input'].read(length).decode('utf8'))
        need(type(data) is dict)
        action=path.split('/')[-1]
        ip=(e.get('HTTP_X_HARBOR_IP') if self.secure else e.get('REMOTE_ADDR')) or 'local'
        if action=='admin':
            return self.metrics.admin(c,data,e,ip,headers,int(time.time()*1000))
        if action=='metrics':
            return self.metrics.collect(c,data,e,ip,digest,int(time.time()*1000))
        if action=='usage':
            op=data.get('op')
            need(op in ('tick','report','configure','clear'))
            if op in ('tick','report'):
                need(length<=65536,'size',413)
                row=self.member(c,digest,data)
                self.rate(c,self.tag('play-'+op,row['uid']),180 if op=='tick' else 30,60)
                with atomic(c):
                    return self.usage(c,self.member(c,digest,data)['uid'],data)
        if action=='save':
            return self.save(c,data,digest)
        if action=='logout':
            with atomic(c):
                existing=self.current(c,digest)
                if existing:
                    self.member(c,digest,data)
                    c.execute('DELETE FROM sessions WHERE digest=?',(digest,))
                headers.append(self.cookie_header(''))
                return {'user':None}
        if self.secure and automated(e):
            data.pop('metrics',None)
        return self.auth(c,action,data,digest,ip,headers)

    def __call__(self,e,start):
        headers=[('Content-Type','application/json; charset=utf-8'),('Cache-Control','private, no-store'),('X-Content-Type-Options','nosniff')]
        status=200
        try:
            with closing(connect(self.db)) as c:
                payload=dump(self.route(c,e,headers)).encode('utf8')
        except Fault as err:
            status=err.status
            payload=dump({'error':err.code}).encode()
        except (ValueError,UnicodeError,RecursionError):
            status,payload=400,b'{"error":"bad"}'
        except Exception as err:
            # Do not log requests, identifiers, tokens or database values.
            print('Account service error:',type(err).__name__,file=sys.stderr)
            status,payload=503,b'{"error":"unavailable"}'
        if status!=200:
            headers=[h for h in headers if h[0]!='Set-Cookie']
        from http import HTTPStatus
        headers.append(('Content-Length',str(len(payload))))
        start(str(status)+' '+HTTPStatus(status).phrase,headers)
        return [payload]

def local_server(folder,port):
    # Loopback development uses only Python's standard library. Give each
    # instance a fresh backend port, including concurrent isolated QA runs.
    from socketserver import ThreadingMixIn
    from wsgiref.simple_server import WSGIRequestHandler, WSGIServer, make_server
    class LocalServer(ThreadingMixIn,WSGIServer):
        daemon_threads=True
        request_queue_size=64
    class Quiet(WSGIRequestHandler):
        def log_message(self,*args):
            pass
    app=Accounts(folder,'http://127.0.0.1:'+str(port))
    with make_server('127.0.0.1',0,app,server_class=LocalServer,handler_class=Quiet) as server:
        app.metrics.worker()
        print(server.server_port,flush=True)
        server.serve_forever()

def hosted_server():
    from waitress import serve
    origin=os.environ.get('ISLAND_ORIGIN','')
    if not re.fullmatch(r'https://[a-z0-9.-]+(?::[0-9]{1,5})?',origin):
        raise SystemExit('Set ISLAND_ORIGIN to the public HTTPS origin without a trailing slash.')
    folder=os.environ.get('STATE_DIRECTORY') or os.environ.get('ISLAND_DATA')
    if not folder:
        raise SystemExit('Set ISLAND_DATA to a private directory outside the web root.')
    app=Accounts(folder,origin)
    app.metrics.worker()
    runtime=os.environ.get('RUNTIME_DIRECTORY')
    bind={'unix_socket':str(Path(runtime)/'accounts.sock'),'unix_socket_perms':'660'} if runtime else {
        'host':'127.0.0.1','port':int(os.environ.get('ISLAND_API_PORT','41739'))}
    serve(app,**bind,max_request_body_size=LIMIT,threads=4,connection_limit=64,channel_timeout=30)

if __name__=='__main__':
    os.umask(0o077)
    if sys.argv[1:2]==['--local']:
        local_server(Path(sys.argv[2]),int(os.environ.get('ISLAND_PORT','41738')))
    else:
        hosted_server()

