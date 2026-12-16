'use strict';
const assert=require('node:assert/strict');
require('../shared/time-model.js');
const M=globalThis.HarborTime,day=86400000,t=Date.parse('2026-12-12T00:00:00+08:00');
const c=M.clock({limit:1,rest:2});
M.add(c,t-30000,t-10000);M.add(c,t-20000,t+10000);M.add(c,t-1000,t+8000);
assert.equal(c.used,40000);
M.add(c,t+30000,t+52000);assert.equal(c.used,60000);assert.equal(c.until,t+170000);
M.add(c,t+60000,t+100000);assert.equal(c.until,t+170000);
M.refresh(c,t+170000);assert.equal(c.used,0);assert.equal(c.until,0);
M.add(c,t+180000,t+190000);M.add(c,t+310000,t+319000);assert.equal(c.used,9000);
M.rules(c,0,1,t+320000);assert.equal(c.limit,0);
M.add(c,t+320000,t+405000);assert.equal(c.until,0);
assert.equal(c.used,94000);M.rules(c,1,1,t+406000);assert.equal(c.until,t+466000);
assert.equal(M.oldest(t),t-29*day);assert.equal(M.oldest(t-1),t-30*day);
function time(at,end,id){return {id,at,end,subject:'science',mode:'garden',kind:'time',g:1,d:2}}
const rows=M.normalize([time(t,t+5000,1),time(t+5000,t+10000,2),time(t+3000,t+7000,3),time(t,t+5000,1),
 time(t-day*30,t-day*30+1000,4),{...time(t+1000,t+1000,5),kind:'right'}],t+9000);
assert.equal(rows.length,2);assert.equal(rows[0].end-rows[0].at,9000);assert.equal(rows[1].kind,'right');
assert.deepEqual(M.context('english',{g:8,d:7,mode:'outside',secret:'do not record'}),{subject:'english',g:0,d:-1,mode:''});
assert.equal(Object.values(M.labels).reduce((n,x)=>n+Object.keys(x).length-1,0),85);
console.log('Overlap, midnight, short and full breaks, settings, retention, duplicate replay, metadata and 85 game labels OK.');
