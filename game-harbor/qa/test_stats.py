"""Verified counters, privacy and access boundaries using a disposable WSGI service."""
import hashlib
import json
import secrets
from pathlib import Path
import sys
import unittest
from contextlib import closing
from tempfile import TemporaryDirectory
from types import SimpleNamespace
from unittest.mock import patch
import test_usage as base
from test_usage import service, ORIGIN, PASSWORD, PHONE, MIDNIGHT
from island_stats import DAY, HOUR, localday, date, TOPICS

class Stats(unittest.TestCase):
    request=base.UsageTests.request
    def setUp(self):
        self.now=MIDNIGHT+HOUR
        self.root=TemporaryDirectory(dir=Path(__file__).resolve().parent)
        self.addCleanup(self.root.cleanup)
        clock=patch.object(service,'time',SimpleNamespace(time=lambda:self.now/1000))
        clock.start()
        self.addCleanup(clock.stop)
        self.app=service.Accounts(self.root.name,ORIGIN)
        self.key=secrets.token_urlsafe(32)
        self.app.metrics.secret.write_text(hashlib.sha256(self.key.encode()).hexdigest())
        self.login=self.request('admin',dict(op='login',key=self.key))
        self.seq=0
        self.p=self.profile()
    def profile(self,i=1,age=0,gap=181,playgap=181):
        return dict(day=localday(self.now),token=f'{i:032x}',age=age,gap=gap,playgap=playgap)
    def row(self,k,s='home',dt=0,**more):
        self.seq+=1
        r=dict(k=k,s=s,id=f'{self.seq:032x}',at=self.now-20000+dt)
        if k=='view':
            r['meta']=['qr','phone','ios','safari','sm']
        if k=='right':
            r['rank']=0
        if k in ('start','right','wrong','finish','time','hint','demo','pause','resume','leave'):
            r.update(s='math',m='fish',g=3,d=1)
        r.update(more)
        return r
    def post(self,rows,status=200,device=None,**extra):
        return self.request('metrics',dict(rows=rows,profile=self.p),device,status,**extra)
    def report(self,status=200,**args):
        return self.request('admin',dict(op='report',**args),self.login,status)
    def test_access_rotation_and_dates(self):
        member=self.request('register',dict(phone=PHONE,password=PASSWORD))
        for device in (None,member):
            self.request('admin',{'op':'report'},device,401)
        self.request('admin',{'op':'report'},self.login,403,HTTP_ORIGIN='https://other.test')
        self.request('admin',{'op':'login','key':PASSWORD},status=401)
        self.request('admin',{'op':'login','key':'a'*2000},status=413)
        self.report(400,start='2026-15-60')
        d=localday(self.now)
        self.report(400,end=date(d+1))
        self.report(400,start=date(d-90))
        self.report(400,start=date(d-180),end=date(d-178))
        self.report(start=date(d-89))
        self.request('admin',{'op':'logout'},self.login)
        self.report(401)
        self.login=self.request('admin',dict(op='login',key=self.key))
        self.now+=9*HOUR
        self.report(401)
        self.login=self.request('admin',dict(op='login',key=self.key))
        self.app.metrics.secret.write_text('a'*64)
        self.report(401)
        self.app.metrics.secret.unlink()
        self.report(503)
    def test_server_registration_counts_not_guesses(self):
        self.post([self.row('view'),self.row('join')])
        data=dict(phone=PHONE,password=PASSWORD,metrics=self.p)
        u=self.request('register',data)
        self.request('register',data,status=409)
        u=self.request('login',data)
        self.post([self.row('view','math'),self.row('start')],device=u)
        r=self.report()
        self.assertEqual(r['live']['accounts'],1)
        self.assertEqual(r['totals']['signups'],1)
        self.assertEqual(r['totals']['logins'],1)
        self.assertEqual(r['totals']['converted'],1)
        self.assertEqual(r['groups']['roles']['member']['players'],1)
        self.assertEqual(r['groups']['roles']['guest']['uv'],1)
        self.request('remove',dict(confirmed=True,password=PASSWORD),u)
        r=self.report()
        self.assertEqual(r['live']['accounts'],0)
        self.assertEqual(r['totals']['signups'],1)
        self.assertEqual(r['totals']['deletions'],1)
        for needle in [PHONE,self.p['token'],u['user']['id'],self.key]:
            self.assertNotIn(needle,json.dumps(r))
    def test_payload_boundaries(self):
        self.post([self.row('view')],403,HTTP_ORIGIN='https://other.test')
        self.post([self.row('view')],403,HTTP_X_HARBOR='0')
        for row in (self.row('signup'),self.row('view',answer='private'),self.row('wrong',topic='secret'),
                    self.row('start',m='pilot'),self.row('time',ms=20001),self.row('time',ms=0),
                    self.row('view',meta=['https://link','phone','ios','safari','xl']),
                    self.row('right',g=True),self.row('wrong',d=3),self.row('right',rank=4),
                    self.row('view',dt=-DAY),self.row('view',dt=200000)):
            self.post([self.row('view'),row],400)
        self.post([self.row('view')]*65,400)
        self.post([self.row('view')],HTTP_USER_AGENT='SomeHeadlessChrome')
        self.post([self.row('view')],HTTP_SEC_GPC='1')
        self.post([self.row('view')],HTTP_DNT='1')
        self.post([self.row('view')],HTTP_X_HARBOR_AUTO='1')
        self.assertEqual(self.report()['totals']['uv'],0)
        self.p['token']='invalid'
        self.post([self.row('view')],400)
    def test_stream_overlap_sessions_and_retry(self):
        key=int(next(iter(TOPICS['math/fish'])))
        batch=[self.row('view'),self.row('view','math',100),self.row('load','math',102,ms=1540),
               self.row('start',dt=500),self.row('time',dt=500,ms=12000),self.row('hint',dt=550),
               self.row('wrong',dt=600,topic=key),self.row('time',dt=8000,ms=8000),
               self.row('right',dt=9000,topic=key,rank=2),self.row('finish',dt=10000),
               self.row('start',dt=12000),self.row('imageError','math',13500)]
        self.assertEqual(self.post(batch[::-1])['accepted'],len(batch))
        self.assertEqual(self.post(batch)['accepted'],0)
        r=self.report()
        v=r['totals']
        for k,n in dict(uv=1,view=2,time=15500,players=1,sessions=1,helped=1,finish=1,
                        start=2,affected=1,loadMs=1540,right=1,wrong=1,recent=1).items():
            self.assertEqual(v[k],n,k)
        g=r['groups']
        self.assertEqual(g['funnel']['5']['sessions'],1)
        self.assertEqual(g['paths']['home>math']['visits'],1)
        self.assertEqual(g['sources']['qr']['sessions'],1)
        self.assertEqual(g['games']['math/fish']['players'],1)
        self.assertEqual(g['speed']['medium']['load'],1)
        self.assertEqual(next(iter(g['topics'].values()))['helped'],1)
        self.now+=2*HOUR
        self.post([self.row('view')])
        r=self.report()
        self.assertEqual(r['totals']['sessions'],2)
        self.assertEqual(r['totals']['ended'],1)
        self.assertEqual(r['totals']['bounce'],0)
        self.assertEqual(r['groups']['exits']['math']['sessions'],1)
    def test_hour_boundary(self):
        self.now=MIDNIGHT+2*HOUR+10000
        self.post([self.row('time',ms=19000)])
        r=self.report()['groups']['hours']
        self.assertEqual(r['1']['time'],10000)
        self.assertEqual(r['2']['time'],9000)
    def test_distincts_retention_and_sealing(self):
        d0=localday(self.now)
        self.post([self.row('view'),self.row('start')])
        self.p=self.profile(2)
        self.post([self.row('view')])
        self.now+=DAY
        self.p=self.profile(3,1,1,1)
        self.post([self.row('view'),self.row('start')])
        self.login=self.request('admin',dict(op='login',key=self.key))
        self.assertIsNone(self.report()['trend'][-2]['d1'])
        self.now+=6*DAY
        self.p=self.profile(4,7,6,6)
        self.post([self.row('view'),self.row('right')])
        self.p=self.profile(5,7,7)
        self.post([self.row('view'),self.row('start')])
        self.login=self.request('admin',dict(op='login',key=self.key))
        r=self.report(start=date(d0))
        self.assertEqual([r['live'][k] for k in ('dau','wau','mau')],[2,2,2])
        self.assertEqual(r['totals']['uv'],2)
        self.assertEqual(r['totals']['visitorDays'],5)
        self.assertEqual(r['totals']['players'],2)
        self.assertEqual(r['trend'][0]['d1'],1)
        self.assertIsNone(r['trend'][0]['d7'])
        self.now+=23*DAY
        self.p=self.profile(6,30,23,23)
        self.post([self.row('view')])
        self.now+=DAY
        self.login=self.request('admin',dict(op='login',key=self.key))
        a=self.report(start=date(d0),end=date(d0))
        self.app.metrics.compact(self.now)
        b=self.report(start=date(d0),end=date(d0))
        self.assertEqual(a,b)
        self.assertEqual(b['trend'][0]['d7'],2)
        self.assertEqual(b['trend'][0]['d30'],1)
        self.assertEqual(b['totals']['new'],2)
        with closing(service.connect(self.app.db)) as c:
            self.assertEqual(c.execute('select count(*) from stats_daily').fetchone()[0],3)
            self.assertEqual(c.execute('select count(*) from stats_events').fetchone()[0],1)
        self.now+=DAY*181
        self.app.metrics.compact(self.now)
        with closing(service.connect(self.app.db)) as c:
            for table in ('stats_daily','stats_events','stats_admin'):
                self.assertEqual(c.execute('select count(*) from '+table).fetchone()[0],0)
    def test_all_modes_including_code_difficulty_and_shared_keys(self):
        rows=[]
        for s,modes in service.MODES.items():
            for m in modes:
                topic=int(next(iter(TOPICS[s+'/'+m])))
                row=self.row('right',topic=topic)
                row.update(s=s,m=m,d=4 if s=='code' else 2,g=0 if s=='science' else 6)
                rows.append(row)
        self.post(rows[:50]);self.post(rows[50:])
        r=self.report()
        self.assertEqual(len(r['groups']['topics']),85)
        self.assertEqual(len(r['groups']['games']),85)
        self.assertEqual(len(r['groups']['subjects']),4)
        self.assertEqual(r['totals']['right'],85)
        self.assertEqual(r['totals']['players'],1)
    def test_limit(self):
        for i in range(11):
            self.request('admin',dict(op='login',key='invalid'),status=401)
        self.request('admin',dict(op='login',key=self.key),status=429)
        self.report()

if __name__=='__main__':
    unittest.main()

