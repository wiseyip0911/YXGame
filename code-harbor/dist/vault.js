// Per-game records. Mount cookie shelves only for guests and bind this page
// to a single owner so account changes cannot leak a save into another profile.
window.CodeLedger=(()=>{
  'use strict';
  const a=window.HarborAccount, mem=new Map(), pages=[...document.querySelectorAll('iframe')];
  const ids=CodeBay.areas.flatMap(z=>z.ids);
  let owner;
  const ready=(async()=>{
    await a?.ready;
    owner=a?.user?.id??null;
    if(owner||a?.unavailable)return;
    await Promise.all(pages.map(f=>new Promise(done=>{
      if(f.dataset.harborShelf){
        f.onload=f.onerror=done;
        f.src=f.dataset.harborShelf;
      }else if(document.readyState==='complete')done();
      else window.addEventListener('load',done,{once:true});
    })));
  })();
  function shelf(id){
    const doc=pages[id==='meta'?0:1+Math.floor(ids.indexOf(id)/3)].contentDocument;
    if(!doc?.location.pathname.endsWith('.html'))throw Error('Missing shelf');
    return doc;
  }
  function read(id){
    const k='cb1_'+id;
    if(mem.has(k))return mem.get(k);
    if(owner)return owner===a?.user?.id?a.read(k):null;
    if(a?.user||a?.unavailable)return null;
    let row;
    try{row=JSON.parse(localStorage.getItem(k))}catch{}
    try{
      const item=shelf(id).cookie.split(/;\s*/).find(c=>c.startsWith(k+'='));
      if(item){
        const saved=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(item.slice(k.length+1)),c=>c.charCodeAt(0)))).v;
        if(saved?.at>(row?.at||0))row=saved;
      }
    }catch{}
    mem.set(k,row);
    return row;
  }
  function put(id,value){
    if(a?.unavailable||owner!==(a?.user?.id??null))return;
    const k='cb1_'+id, row={at:Math.max(Date.now(),(read(id)?.at||0)+1),value:CodeBay.copy(value)};
    if(owner)return a.write(k,row);
    mem.set(k,row);
    try{localStorage.setItem(k,JSON.stringify(row))}catch{}
    try{
      const doc=shelf(id);
      const data=btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify({v:row}))));
      // Three cookies share a request path. Never exceed a single 8K header.
      const valid=data.length<=2450;
      doc.cookie=k+'='+(valid?data:'')+'; Path='+doc.location.pathname+'; Max-Age='+(valid?31536000:0)+'; SameSite=Lax'+(location.protocol==='https:'?'; Secure':'');
    }catch{}
  }
  return {ready,put,get:id=>CodeBay.copy(read(id)?.value??null)};
})();
