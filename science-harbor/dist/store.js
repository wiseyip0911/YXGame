globalThis.Logbook=(()=>{
  'use strict';
  // Independent progress for Science. Cookies are split so each stays small.
  const mem=new Map();
  const base='scibay1_';
  // Give each set of six modes its own small path-scoped cookie shelf.
  const slot=m=>Math.max(0,Science.shelf?.(m)||0);
  function pageFor(key,group){
    if(group){
      const block=slot(group[3]);
      if(!block&&group[1]!=='0')return group[1];
      // Frames 21–27 already hold per-mode rounds and discovery cards.
      return 'p'+((block===3?30:7*block)+Number(group[1]));
    }
    const r=/^scibay1_(r|keep|atlas)([a-z]+)$/.exec(key);
    if(!r)return 0;
    const sector=slot(r[2]);
    if(r[1]==='atlas')return 'p'+(24+sector);
    return sector?'p'+(20+sector):0;
  }
  function shelf(k){
    const group=/^scibay1_s([0-6])([012])([a-z]+)$/.exec(k);
    const frame=document.getElementById('save'+pageFor(k,group));
    const doc=frame.contentDocument;
    if(!doc || doc.location.href!==frame.src)return;
    const name=group?base+'log'+group[1]+group[2]:k;
    const field=group?.[3]||'v';
    let obj={};
    const saved=doc.cookie.split(/;\s*/).find(t=>t.startsWith(name+'='));
    if(saved)try{
      const bytes=Uint8Array.from(atob(saved.slice(name.length+1)),c=>c.charCodeAt(0));
      obj=JSON.parse(new TextDecoder().decode(bytes));
    }catch{}
    return {entry:obj[field],write(item){
      obj[field]=item;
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
      if(key.startsWith('s')&&Array.isArray(obj?.value)){
        const [counts,best,trips,seeds,recent,cards,seen]=obj.value;
        const decode=s=>s?s.split(',').map(pair=>pair.split('.').map(x=>parseInt(x,36))):[];
        obj.value={counts,best,trips,weak:decode(seeds),recent,notes:decode(cards),seen};
      }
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
      if(key.startsWith('s')&&value?.counts){
        const {counts,best,trips,weak,recent,notes=[]}=value;
        const encode=s=>s.map(t=>t.map(x=>x.toString(36)).join('.')).join(',');
        shelf(k)?.write({at:obj.at,value:[counts,best,trips||0,encode(weak.slice(-9)),recent.slice(-4),encode(notes),value.seen||0]});
      }else shelf(k)?.write(obj);
    }catch{}
  }
  const stats=(m,g,d)=>read('s'+g+d+m,{});
  const active=m=>read('r'+m);
  function resume(m,g,d){
    const r=active(m);
    if(!r||r.g!==g||r.d!==d||r.m!==m||r.v!==1||!Array.isArray(r.qs)||!r.qs[r.i])return null;
    try {
      if(r.qs.every(x=>Science.task(m,g,d,x).key)&&Array.isArray(r.results)&&Array.isArray(r.wrong))return r;
    }catch{}
    return null;
  }
  const album=m=>read('atlas'+m,{});
  function record(r){
    save('s'+r.g+r.d+r.m,Science.record(stats(r.m,r.g,r.d),r));
    const q=Science.current(r),key=q.field?'@'+q.index:q.skill,log=album(r.m);
    const [tries=0,independent=0]=log[key]||[];
    const solo=r.results.at(-1)===0;
    delete log[key];
    log[key]=[tries+1,independent+Number(solo),r.g,r.d,r.qs[r.i]];
    save('atlas'+r.m,log);
  }
  return {read,save,stats,resume,album,round:r=>save(r.stops?'voyage':'r'+r.m,r),record};
})();

