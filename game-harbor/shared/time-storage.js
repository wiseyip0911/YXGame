// Guest history stays on device. For members local storage is only a retry
// queue: unsent records are scoped to their owner, then removed on acknowledgement.
globalThis.HarborJournal=(()=>{
  'use strict';
  const id=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),v=>v.toString(16).padStart(2,'0')).join('');
  const token=id(),prefix='island_journal:',dbName='island_visits_v1';
  const local=new Map(),earliest=HarborTime.oldest;
  let persistent=true,dbPromise;
  const load=(key,defaultValue)=>{
    try{return local.get(key)??JSON.parse(localStorage.getItem(key))??defaultValue}catch{return local.get(key)??defaultValue}
  };
  function store(key,v){
    try{
      if(v==null)localStorage.removeItem(key);
      else localStorage.setItem(key,JSON.stringify(v));
      local.delete(key);
    }catch{
      persistent=false;
      if(v==null)local.delete(key);else local.set(key,v);
    }
  }
  const keys=()=>{
    const ks=new Set(local.keys());
    try{for(let i=0;i<localStorage.length;i++){
      const k=localStorage.key(i);
      if(k?.startsWith(prefix))ks.add(k);
    }}catch{persistent=false}
    return [...ks];
  };
  const keyOf=owner=>'island_clock_v1_'+owner;
  function read(owner){
    const k=keyOf(owner);
    let data=load(k);
    if(!data&&owner==='guest')try{
      const part=document.cookie.split(/;\s*/).find(s=>s.startsWith(k+'='));
      if(part)data=JSON.parse(decodeURIComponent(part.slice(k.length+1)));
    }catch{}
    return HarborTime.clock(data||{});
  }
  function write(owner,data){
    store(keyOf(owner),data);
    if(owner==='guest'&&!persistent)try{
      document.cookie=keyOf(owner)+'='+encodeURIComponent(JSON.stringify(data))+'; SameSite=Lax; Path=/; Max-Age=2592000'+(location.protocol==='https:'?'; Secure':'');
    }catch{}
  }
  function append(owner,rows){
    if(!rows.length)return;
    const k=prefix+owner+':'+token;
    store(k,[...load(k,[]),...rows]);
  }
  function entries(owner,now,clear=0){
    const start=Math.max(earliest(now),clear),result=[];
    for(const k of keys()){
      if(!k.startsWith(prefix))continue;
      const data=load(k,[]);
      if(!Array.isArray(data))continue;
      if(k.startsWith(prefix+owner+':')){
        const rows=data.filter(t=>t.end>=start);
        if(rows.length!==data.length)store(k,rows.length?rows:null);
        result.push(...rows);
      }else if(!data.length||data.at(-1)?.end<earliest(now))store(k,null);
    }
    return result.sort((a,b)=>a.at-b.at);
  }
  function acknowledge(owner,rows){
    const ids=new Set(rows.map(t=>t.id));
    for(const k of keys()){
      if(!k.startsWith(prefix+owner+':'))continue;
      const data=load(k,[]),left=data.filter(t=>!ids.has(t.id));
      if(left.length!==data.length)store(k,left.length?left:null);
    }
  }
  function open(){
    if(!dbPromise)dbPromise=new Promise((resolve,reject)=>{
      const r=indexedDB.open(dbName,1);
      r.onupgradeneeded=()=>r.result.createObjectStore('guest',{keyPath:'id'}).createIndex('at','at');
      r.onsuccess=()=>resolve(r.result);
      r.onerror=r.onblocked=()=>reject();
    }).catch(()=>null);
    return dbPromise;
  }
  // Insert and purge old rows in the same transaction. Synchronous queue writes
  // cover mobile browsers closing a page before an IndexedDB commit completes.
  async function guest(now,clear,report=false){
    const rows=entries('guest',now,clear);
    const db=await open();
    if(!db)return rows;
    const from=Math.max(clear,earliest(now));
    const result=await new Promise((resolve,reject)=>{
      const tx=db.transaction('guest','readwrite'),table=tx.objectStore('guest'),index=table.index('at');
      for(const row of rows)table.put(row);
      const old=index.openKeyCursor(IDBKeyRange.upperBound(from,true));
      old.onsuccess=()=>{const c=old.result;if(c){table.delete(c.primaryKey);c.continue()}};
      const all=report?index.getAll(IDBKeyRange.lowerBound(from)):null;
      tx.oncomplete=()=>resolve(all?.result||[]);
      tx.onerror=tx.onabort=()=>reject(new Error('本机记录读写失败，请检查浏览器的存储空间'));
    });
    acknowledge('guest',rows);return result;
  }
  function forget(owner){
    for(const k of keys())if(k.startsWith(prefix+owner+':'))store(k,null);
    if(owner!=='guest')store(keyOf(owner),null);
  }
  try{
    localStorage.setItem(prefix+'test','1');localStorage.removeItem(prefix+'test');
  }catch{persistent=false}
  return {read,write,keyOf,id,append,entries,acknowledge,guest,forget,get temporary(){return !persistent}};
})();
