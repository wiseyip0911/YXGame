"""Exercise the WSGI API and real SQLite transactions, using disposable local accounts."""
from contextlib import closing
from io import BytesIO
import json
from pathlib import Path
import sys
from tempfile import TemporaryDirectory
from types import SimpleNamespace
import unittest
from unittest.mock import patch

sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'server'))
import service

ORIGIN='https://game.test'
PHONE='13900001234'
PASSWORD='123456'
# Local midnight in Beijing. Tests never depend on the host's timezone or clock.
MIDNIGHT=20700*86400000-8*3600000

def item(i,at,end=None,**fields):
    row=dict(id=f'{i:032x}',at=at,end=at if end is None else end,subject='math',
             mode='fish',g=3,d=2,kind='right' if end is None else 'time')
    row.update(fields)
    return row

class UsageTests(unittest.TestCase):
    def setUp(self):
        self.now=MIDNIGHT+5000
        self.root=TemporaryDirectory(dir=Path(__file__).resolve().parent)
        self.addCleanup(self.root.cleanup)
        clock=patch.object(service,'time',SimpleNamespace(time=lambda:self.now/1000))
        clock.start()
        self.addCleanup(clock.stop)
        self.app=service.Accounts(self.root.name,ORIGIN)
        self.first=self.register(PHONE)

    def request(self,path,data=None,device=None,status=200,**extra):
        body={} if data is None else dict(data)
        if device and path not in ('metrics','admin'):
            body.setdefault('view',device['view'])
        raw=json.dumps(body).encode()
        env={'PATH_INFO':'/api/'+path,'REQUEST_METHOD':'GET' if data is None else 'POST',
             'HTTP_ORIGIN':ORIGIN,'CONTENT_TYPE':'application/json','HTTP_X_HARBOR':'1',
             'HTTP_COOKIE':device['cookie'] if device else '','CONTENT_LENGTH':str(len(raw)),
             'wsgi.input':BytesIO(raw),**extra}
        response={}
        payload=json.loads(b''.join(self.app(env,lambda s,h:response.update(status=s,headers=dict(h)))))
        self.assertEqual(int(response['status'][:3]),status,payload)
        self.assertIn('no-store',response['headers']['Cache-Control'])
        if 'Set-Cookie' in response['headers']:
            payload['cookie']=response['headers']['Set-Cookie'].split(';',1)[0]
        return payload

    def register(self,phone):
        return self.request('register',dict(phone=phone,password=PASSWORD))

    def login(self):
        return self.request('login',dict(phone=PHONE,password=PASSWORD))

    def usage(self,op='tick',device=None,status=200,**fields):
        return self.request('usage',dict(op=op,**fields),device or self.first,status)

    def set_timer(self,limit=1,rest=1):
        return self.usage('configure',limit=limit,rest=rest,password=PASSWORD)

    def session(self,device=None):
        return self.request('session',device=device or self.first)['usage']

    def test_private_sessions_and_cascade(self):
        self.assertEqual(self.request('session'),{'user':None})
        self.request('usage',{'op':'report'},status=401)
        self.assertEqual(self.first['user']['phone'],'*******1234')
        self.assertEqual(self.first['usage'],dict(now=self.now,limit=0,rest=5,used=0,last=0,until=0,cleared=0))
        self.request('usage',{'op':'report'},self.first,status=403,HTTP_ORIGIN='https://elsewhere.test')
        self.request('save',dict(subject='math',writer='f'*32,seq=1,versions={},
                                 records={'fish_profile_v1':{'at':self.now,'grade':3}}),self.first)
        self.set_timer()
        self.usage(rows=[item(1,self.now-20000,self.now)])
        other=self.register('13800005678')
        self.usage('report',device=other,view=self.first['view'],status=401)
        self.assertEqual(self.usage('report',device=other)['rows'],[])
        self.assertEqual(self.session(other)['limit'],0)
        self.usage(device=other,rows=[item(1,self.now)])
        detail=self.usage('report')
        self.assertEqual(detail['used'],20000)
        for secret in [PHONE,PASSWORD,self.first['view'],self.first['user']['id'],'cookie','phone','uid']:
            self.assertNotIn(secret,json.dumps(detail))
        self.assertEqual(self.login()['usage'],self.session())
        self.usage('clear',password=PASSWORD)
        saved=self.request('session',device=self.first,HTTP_X_HARBOR_SUBJECT='math')
        self.assertEqual(saved['records']['fish_profile_v1']['grade'],3)
        self.now+=1000
        self.usage(rows=[item(2,self.now)])
        self.request('remove',dict(password=PASSWORD,confirmed=True),self.first)
        self.usage('report',status=401)
        self.assertEqual(len(self.usage('report',device=other)['rows']),1)
        with closing(service.connect(self.app.db)) as db:
            for table in ('play_rules','play_log','saves','sessions'):
                self.assertEqual(db.execute('SELECT count(*) FROM '+table+' WHERE uid=?',
                                            (self.first['user']['id'],)).fetchone()[0],0)
            self.assertEqual(db.execute('PRAGMA foreign_key_check').fetchall(),[])

    def test_delayed_overlaps_across_midnight_multiple_devices(self):
        t=self.now
        self.set_timer()
        second=self.login()
        old=item(1,t-45000,t-15000)
        new=item(2,t-20000,t,subject='science',mode='moon',g=0,d=-1)
        point=item(3,t-17000,subject='english',mode='spell',kind='hint')
        self.assertEqual(self.usage(device=second,rows=[new,point])['used'],20000)
        for _ in range(2):
            state=self.usage(rows=[old,new,old])
            self.assertEqual((state['used'],state['last'],state['until']),(45000,t,0))
        report=self.usage('report',device=second)
        self.assertEqual(report['rows'],[old,point,dict(new,at=old['end'])])
        self.assertEqual(report['used'],sum(x['end']-x['at'] for x in report['rows']))
        self.now=t+20000
        state=self.usage(device=second,rows=[item(4,t,self.now)])
        self.assertEqual((state['used'],state['last'],state['until']),(60000,t+15000,t+75000))
        self.now=t+49000
        self.usage(rows=[item(5,t+20000,self.now),item(6,t-50000,t-45000)])
        self.assertEqual(self.session(second)['until'],t+75000)
        self.assertEqual(self.usage('clear',password=PASSWORD)['until'],t+75000)
        self.assertEqual(self.usage(rows=[old,new])['until'],t+75000)
        self.app=service.Accounts(self.root.name,ORIGIN)
        self.now=t+75000
        self.assertEqual(self.session()['used'],0)
        self.assertEqual(self.session()['until'],0)
        self.now+=10000
        self.assertEqual(self.usage(rows=[item(7,t+65000,self.now)])['used'],10000)

    def test_clear_keeps_continuity_and_rejects_old_retries(self):
        t=self.now
        self.set_timer()
        before=[item(1,t-40000,t-20000),item(2,t-20000,t),item(3,t,kind='leave')]
        self.usage(rows=before)
        state=self.usage('clear',password=PASSWORD)
        self.assertEqual((state['cleared'],state['used'],state['last']),(t,40000,t))
        self.assertEqual(self.session(),state)
        self.usage(rows=before)
        self.assertEqual(self.usage('report')['rows'],[])
        self.now+=20000
        fresh=item(4,t-5000,self.now)
        self.assertEqual(self.usage(rows=[fresh])['until'],self.now+60000)
        self.assertEqual(self.usage('report')['rows'],[dict(fresh,at=t)])
        self.assertEqual(self.set_timer(limit=0)['until'],0)
        self.assertEqual(self.session()['limit'],0)

    def test_idle_and_late_fill_of_an_apparent_gap(self):
        self.set_timer(limit=2)
        t=self.now
        self.assertEqual(self.usage(rows=[item(1,t-85000,t-60000)])['used'],0)
        self.assertEqual(self.session()['last'],t-60000)
        self.now+=5000
        self.assertEqual(self.usage(rows=[item(2,t,t+5000)])['used'],5000)
        self.assertEqual(self.usage(rows=[item(3,t-40000,t-30000)])['used'],40000)
        self.now+=59999
        self.assertEqual(self.session()['used'],40000)
        self.now+=1
        self.assertEqual(self.session()['used'],0)
        self.assertEqual(self.usage(rows=[item(4,self.now,kind='resume')])['used'],0)

    def test_thirty_beijing_days_and_clock_drift(self):
        floor=MIDNIGHT-29*86400000
        expired=item(1,floor-1)
        crossing=item(2,floor-1000,floor+1000)
        first=item(3,floor,mode='',g=0,d=-1,kind='enter')
        future=item(4,self.now+5000,kind='demo')
        self.usage(rows=[expired,crossing,first,future])
        clamped=dict(future,at=self.now,end=self.now)
        self.assertEqual(self.usage('report')['rows'],[first,dict(crossing,at=floor),clamped])
        self.assertEqual(self.session()['used'],0)
        self.now=MIDNIGHT+86400000
        self.assertEqual(self.usage('report')['rows'],[clamped])
        with closing(service.connect(self.app.db)) as db:
            self.assertEqual(db.execute('SELECT count(*) FROM play_log').fetchone()[0],1)

    def test_rolling_history_never_blocks_ticks_or_resets_the_limit(self):
        self.set_timer()
        t=self.now
        rows=[item(i,t-40000+i*10000,t-30000+i*10000) for i in range(4)]
        with patch.object(service,'MAX_HISTORY',3):
            self.assertEqual(self.usage(rows=rows)['used'],40000)
            self.assertEqual(self.usage('report')['rows'],rows[1:])
            self.assertEqual(self.usage(rows=rows)['used'],40000)
            self.now+=20000
            batch=[item(5,t,t+20000),item(6,t+5000),item(7,t+10000)]
            state=self.usage(rows=batch)
            self.assertEqual((state['used'],state['until']),(60000,self.now+60000))
            self.assertEqual(len(self.usage('report')['rows']),3)

    def test_code_difficulty_and_mode_namespace(self):
        rows=[item(i+1,self.now-5+i,subject='code',mode='recur',d=i) for i in range(5)]
        self.usage(rows=rows)
        self.assertEqual(self.usage('report')['rows'],rows)
        for bad in [dict(d=5),dict(mode='garden'),dict(d=-2)]:
            self.usage(rows=[dict(rows[0],**bad)],status=400)

    def test_reject_unknown_values_and_partial_batches(self):
        point=item(1,self.now)
        self.usage('unknown',status=400)
        self.usage(rows=[point]*101,status=400)
        for changes in [dict(id='A'*32),dict(id='abc'),dict(at=-1),dict(end=self.now+1),
                        dict(at=self.now+5001,end=self.now+5001),dict(mode='moon'),dict(subject='other'),
                        dict(g=True),dict(g=7),dict(d=3),dict(d=-2),dict(kind=['time']),dict(kind='time'),
                        dict(kind='time',at=self.now-30001),dict(extra='private')]:
            self.usage(rows=[point,dict(point,**changes)],status=400)
        self.assertEqual(self.usage('report')['rows'],[])
        self.usage(rows=[item(i,self.now) for i in range(100)])
        self.assertEqual(len(self.usage('report')['rows']),100)

    def test_settings_and_history_require_current_password_and_rate_limits(self):
        self.usage(rows=[item(1,self.now)])
        self.usage('clear',status=400)
        for limit,rest in [(-1,1),(121,5),(1,61),(1,0),(True,5),(1,2.5)]:
            self.usage('configure',limit=limit,rest=rest,password=PASSWORD,status=400)
        self.assertEqual(self.session()['limit'],0)
        self.assertEqual(self.set_timer(120,60)['rest'],60)
        for i in range(12):
            response=self.usage('clear' if i%2 else 'configure',password='654321',status=401)
            self.assertEqual(response,{'error':'credentials'})
        self.assertEqual(self.usage('clear',password=PASSWORD,status=429),{'error':'wait'})
        self.assertEqual(len(self.usage('report')['rows']),1)
        self.now+=601000
        self.usage('clear',password=PASSWORD)
        self.assertEqual(self.usage('report')['rows'],[])

if __name__=='__main__':
    unittest.main()
