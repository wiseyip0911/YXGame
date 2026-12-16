// Each voyage uses the same grade and difficulty throughout, including its reviews.
globalThis.Harbor = (() => {
  'use strict';
  const modes = {
    fish:  {name:'听音渔湾', brief:'听单词，捞对小鱼',art:'fish-cove',scene:'fish',bank:'words',size:8,skill:'听音辨义',cheer:'捞到了！'},
    pair:  {name:'翻贝寻宝', brief:'翻贝壳，找搭档',art:'bay-reef',scene:'reef',bank:'words',size:4,skill:'词义配对',cheer:'配成啦！'},
    spell: {name:'珍珠拼词', brief:'串字母，收珍珠',art:'pearl',scene:'reef',bank:'words',size:5,skill:'单词拼写',cheer:'拼对啦！'},
    tide:  {name:'风帆航线', brief:'选对词，掌好舵',art:'bay-buoy',scene:'buoy',bank:'tide',size:6,skill:'语法搭配',cheer:'顺风啦！'},
    line:  {name:'拼句码头', brief:'排好词，送船出港',art:'bay-dock',scene:'dock',bank:'lines',size:4,skill:'英语语序',cheer:'出港啦！'},
    radio: {name:'鲸歌电台', brief:'听来电，接一句',art:'bay-radio',scene:'radio',bank:'calls',size:5,skill:'听力应答',cheer:'接上啦！'}
  };
  const grades='一二三四五六', levels=['轻松','标准','挑战'];
  const values = {words:LEX, lines:LINES, calls:TALKS,tide:ROUTES};
  const grouped=new Map();
  function deck(m,g,d){
    const key=modes[m].bank+g+d;
    if(!grouped.has(key))grouped.set(key,values[modes[m].bank].filter(x=>x.g===g&&x.d===d));
    return grouped.get(key);
  }
  const utter=x=>x.w || x.q || (x.text?x.text.replace('_',x.a):x.parts.join(' ')+x.end);
  const mix=(list,rand=Math.random)=>{
    const copy=list.slice();
    for(let i=copy.length-1;i>0;i--){
      const j=Math.floor(rand()*(i+1));
      [copy[i],copy[j]]=[copy[j],copy[i]];
    }
    return copy;
  };
  const order=n=>Array.from({length:n},(_,i)=>i);
  function tileSet(m,x,d) {
    if(m==='spell'){
      // A spare pearl in challenge mode tests recall as well as ordering.
      const spare=[...'aeioubdrsmnftkl'].filter(c=>!x.w.includes(c));
      const seed=[...x.w].reduce((n,c)=>(n*31+c.charCodeAt(0))>>>0,113);
      const other=spare[seed%spare.length];
      return x.chunks.concat(d===2&&other?[other]:[]);
    }
    if(m==='line')return x.parts;
    if(m==='radio')return [x.a,...x.wrong.slice(0,d===0?1:2)];
    if(m==='tide')return [x.a,x.b];
    return [];
  }
  function makeQuestion(m,deck,id,d) {
    const x=deck[id];
    if(m==='fish'){
      const pool=mix(order(deck.length).filter(i=>i!==id));
      if(d!==0)pool.sort((a,b)=>Number(deck[b].topic===x.topic)-Number(deck[a].topic===x.topic));
      return {id,opts:mix([id,...pool.slice(0,2)])};
    }
    const opts=tileSet(m,x,d);
    const pieces=mix(order(opts.length));
    if(['spell','line'].includes(m)){
      const goal=m==='spell'?x.chunks:x.parts;
      if(pieces.length>2&&goal.every((w,i)=>w===opts[pieces[i]])){
        const alt=pieces.findIndex(i=>opts[i]!==goal[0]);
        [pieces[0],pieces[alt]]=[pieces[alt],pieces[0]];
      }
    }
    return {id,opts:pieces};
  }
  function start(m,g,d,stat={},practice=false,focus=''){
    const list=deck(m,g,d);
    let possible=order(list.length);
    if(focus&&modes[m].bank==='words')possible=possible.filter(i=>list[i].topic===focus);
    const n=Math.min(m==='pair'?3+d:modes[m].size,possible.length);
    // Prioritise unplayed content, then favour a different construction on each turn.
    const recent=stat.last||[];
    const group=id=>list[id]?.family||list[id]?.topic||list[id]?.skill;
    const lastGroups=new Set(recent.map(group));
    const weak=mix((stat.weak||[]).filter(i=>possible.includes(i)));
    const ids=(practice?weak:weak.filter(i=>!recent.includes(i))).slice(0,practice?n:1);
    const taken=new Set(ids.map(group));
    const fresh=mix(possible).filter(i=>!ids.includes(i));
    while(ids.length<n){
      let best=Infinity,at=0;
      for(const [j,id] of fresh.entries()){
        const f=group(id);
        const rank=(stat.seen?.[id]||0)*8+Number(taken.has(f))*4+Number(recent.includes(id))*2+Number(lastGroups.has(f));
        if(rank<best){best=rank;at=j}
        if(!rank)break;
      }
      const id=fresh.splice(at,1)[0];
      ids.push(id);taken.add(group(id));
    }
    const qs=mix(ids).map(i=>makeQuestion(m,list,i,d));
    return {m,g,d,qs,focus,practice,step:0,used:[],wrong:[],help:0,results:[],chain:0,best:0,
      // A shell can be opened freely. Judging only starts with a deliberate meaning choice.
      left:mix(ids),right:mix(ids),open:-1,found:[],done:false};
  }
  function index(r){return r.m==='pair'?r.open:r.qs[r.step]?.id}
  function current(r){return deck(r.m,r.g,r.d)[index(r)]}
  function options(r){
    const list=deck(r.m,r.g,r.d);
    if(r.m==='pair')return r.right.map(i=>list[i]);
    const q=r.qs[r.step], x=list[q.id];
    if(r.m==='fish')return q.opts.map(i=>list[i]);
    const tiles=tileSet(r.m,x,r.d);
    return q.opts.map(i=>tiles[i]);
  }
  function target(r) {
    const x=current(r);
    if(r.m==='pair'||r.m==='fish')return x?.w;
    if(r.m==='spell')return x.chunks[r.used.length];
    if(r.m==='line')return x.parts[r.used.length];
    return x.a;
  }
  function correct(r,i){
    const v=options(r)[i];
    return v!==undefined&&(v.w||v)===target(r);
  }
  function choose(r,i){
    const id=index(r), x=current(r);
    if(!x||r.done||r.used.includes(i)||!Number.isInteger(i)||i<0||i>=options(r).length)return 'skip';
    if(r.m==='pair'&&r.found.includes(r.right[i]))return 'skip';
    if(!correct(r,i)){
      const opts=options(r);
      const key=r.used.length*10+opts.indexOf(opts[i]);
      if(!r.wrong.includes(key))r.wrong.push(key);
      r.chain=0;
      return 'miss';
    }
    if(r.m==='spell'||r.m==='line'){
      r.used.push(i);
      if(r.used.length<(r.m==='spell'?x.chunks:x.parts).length)return 'move';
    }
    const grade=r.help===2?3:r.help?2:r.wrong.length?1:0;
    r.chain=grade?0:r.chain+1;
    r.best=Math.max(r.best,r.chain);
    r.results.push([id,grade]);
    if(r.m==='pair')r.found.push(id);
    r.done=true;
    return 'win';
  }
  function advance(r) {
    if(!r.done)return false;
    r.step++;r.wrong=[];r.help=0;r.used=[];r.open=-1;r.done=false;
    return r.step>=r.qs.length;
  }
  function record(stat,r) {
    const [id,grade]=r.results.at(-1);
    stat.counts ||= [0,0,0,0];
    stat.counts[grade]++;
    stat.seen ||= [];
    stat.seen[id]=(stat.seen[id]||0)+1;
    stat.last=[id,...(stat.last||[]).filter(i=>i!==id)].slice(0,12);
    stat.weak=(stat.weak||[]).filter(x=>x!==id);
    if(grade)stat.weak.push(id);
    stat.best=Math.max(stat.best||0,r.best);
    if(r.results.length===r.qs.length)stat.trips=(stat.trips||0)+1;
    return stat;
  }
  return {modes,grades,levels,deck,start,index,current,options,correct,choose,advance,record,utter,target};
})();
