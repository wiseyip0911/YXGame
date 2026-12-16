globalThis.Logbook=(()=>{
  'use strict';
  // Independent progress for English. Cookies are split so each stays small.
  const mem=new Map();
  const base='engbay1_';
  // Store weak membership and relative frequency together. Full counters are
  // retained in localStorage. Cookie-only browsers rotate even after many laps.
  const alphabet='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_';
  function pack(item){
    const {seen=[],weak=[],counts,trips,best,last}=item.value;
    const flagged=new Set(weak), n=Math.max(seen.length,1+Math.max(-1,...weak));
    const values=Array.from({length:n},(_,id)=>seen[id]||0);
    const offset=values.length?Math.min(...values):0;
    const mask=values.map((v,id)=>alphabet[Math.min(31,v-offset)*2+Number(flagged.has(id))]).join('');
    return [item.at,counts,trips,best,last,offset,mask];
  }
  function unpack(item){
    if(!Array.isArray(item))return item;
    const [at,counts,trips,best,last,offset,mask]=item;
    const weak=[],seen=Array.from(mask,(c,id)=>{
      const v=alphabet.indexOf(c);if(v&1)weak.push(id);
      return offset+(v>>1);
    });
    return {at,value:{counts,trips,best,last,seen,weak}};
  }
  // Keep save cookies off artwork, MP3 and page requests, even after all 108 trips.
  // The original shelves remain readable. Normal and challenge records share
  // a second path so three fully populated tiers cannot overfill an HTTP header.
  function shelf(k){
    const group=/^engbay1_s([1-6])([012])([a-z]+)$/.exec(k);
    const legacy=document.getElementById('save'+(group?.[1]||0));
    const separate=group&&group[2]!=='0';
    const frame=separate?document.getElementById('extra'+group[1]):legacy;
    const name=group?base+'log'+group[1]+group[2]:k;
    const field=group?.[3]||'v';
    let obj={};
    for(const source of separate?[legacy,frame]:[legacy]){
      try{
        const doc=source?.contentDocument;
        if(!doc||doc.location.href!==source.src)continue;
        const saved=doc.cookie.split(/;\s*/).find(t=>t.startsWith(name+'='));
        if(!saved)continue;
        const bytes=Uint8Array.from(atob(saved.slice(name.length+1)),c=>c.charCodeAt(0));
        const record=JSON.parse(new TextDecoder().decode(bytes));
        if(!group)obj=record;
        else for(const mode of Object.keys(Harbor.modes)){
          const stamp=v=>v?.[0]||v?.at||0;
          if(stamp(record[mode])>stamp(obj[mode]))obj[mode]=record[mode];
        }
      }catch{}
    }
    return {entry:group?unpack(obj[field]):obj[field],write(item){
      const doc=frame?.contentDocument;
      if(!doc||doc.location.href!==frame.src)return;
      obj[field]=group?pack(item):item;
      const data=btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(obj))));
      doc.cookie=name+'='+data+'; Path='+doc.location.pathname.replaceAll(';','%3B')+'; SameSite=Lax; Max-Age=31536000'+(location.protocol==='https:'?'; Secure':'');
    }};
  }
  function read(key,defaultValue=null){
    const k=base+key;
    let best=mem.get(k);
    function tryRead(str){
      const obj=JSON.parse(str);
      if(obj?.at&&(!best||best.at<obj.at))best=obj;
    }
    try {tryRead(localStorage.getItem(k))}catch{}
    try {
      const obj=shelf(k)?.entry;
      if(obj?.at&&(!best||best.at<obj.at))best=obj;
    }catch{}
    if(!best)return defaultValue;
    mem.set(k,best);
    return best.value;
  }
  function save(key,value){
    const k=base+key;
    const obj={at:Math.max(Date.now(),(mem.get(k)?.at||0)+1),value};
    const str=JSON.stringify(obj);
    mem.set(k,obj);
    try{localStorage.setItem(k,str)}catch{}
    try{
      shelf(k)?.write(obj);
    }catch{}
  }
  const stats=(m,g,d)=>read('s'+g+d+m,{});
  const active=m=>read('r'+m);
  function resume(m,g,d,topic=''){
    const r=active(m);
    if(!r||r.g!==g||r.d!==d||r.m!==m||r.focus!==topic||!Array.isArray(r.qs)||!r.qs[r.step])return null;
    try {
      if(r.qs.every(x=>Harbor.deck(m,g,d)[x.id])&&Array.isArray(r.results)&&Array.isArray(r.used))return r;
    }catch{}
    return null;
  }
  return {read,save,stats,resume,round:r=>save('r'+r.m,r),
    record:r=>save('s'+r.g+r.d+r.m,Harbor.record(stats(r.m,r.g,r.d),r))};
})();
