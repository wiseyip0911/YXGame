// Called only when the registering visitor chooses to copy local game progress.
// No localStorage enumeration, bulk transfer of cookies, or guest-side writes.
(() => {
  'use strict';
  const modes = {
    code: 'pilot helm loop signal call switch deduce bits pattern circuit crab stack queue probe tree sail cable maze sonar dock pack berth vault stairs nim script patch bridge trace recur string palin zip bracket flags tile paint ice wheel crown span fuse rise coins merge'.split(' '),
    english: 'fish pair spell tide line radio'.split(' '),
    science: 'garden wild body reef micro lab weather cosmos cycle rock moon light sound magnet build matter power dive safari drift bloom ramp prism sonar'.split(' ')
  };
  const range = n => Array.from({length:n}, (_,i) => i);
  const plain = obj => obj && typeof obj === 'object' && !Array.isArray(obj);
  const gradePages = ['shelf', ...range(6).map(i=>'grade-'+(i+1))];
  const sciencePages = gradePages.concat([0,...range(21).map(i=>i+7),...range(7).map(i=>i+30)].map(i=>'atlas-'+i));
  const savePages = {
    math:[...gradePages,'extra',...range(6).map(i=>'book-'+(i+1))],
    english:[...gradePages,...range(6).map(i=>'extra-'+(i+1))],
    science:sciencePages,
    code:['shelf',...range(15).map(i=>'c'+i)]
  };
  function shelf(box, subject, name, docs, i) {
    const frame = document.createElement('iframe');
    frame.hidden = true;
    frame.src = '/' + subject + '/save-' + name + '.html';
    return new Promise(resolve => {
      frame.onload = () => {
        try {
          const doc = frame.contentDocument;
          if (doc?.location.href === frame.src) docs[i] = doc;
        } catch {}
        resolve();
      };
      frame.onerror = resolve;
      box.append(frame);
    });
  }

  // Restores the compact forms produced by the original offline game stores.
  function unpackEnglish(row) {
    if (!Array.isArray(row)) return row;
    const [at,counts,trips,best,last,offset,mask] = row;
    if (typeof mask !== 'string' || !/^[a-zA-Z0-9_-]{0,512}$/.test(mask)) return;
    const alphabet = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_';
    const weak = [];
    const seen = Array.from(mask,(c,id) => {
      const v = alphabet.indexOf(c);
      if (v & 1) weak.push(id);
      return offset + (v >> 1);
    });
    return {at,value:{counts,trips,best,last,seen,weak}};
  }
  function unpackScience(row) {
    if (!Array.isArray(row?.value)) return row;
    const [counts,best,trips,seeds,recent,cards,seen] = row.value;
    const decode = s => s ? s.split(',').map(pair => pair.split('.').map(x => parseInt(x,36))) : [];
    return {at:row.at, value:{counts,best,trips,weak:decode(seeds),recent,notes:decode(cards),seen}};
  }

  function collect(subject, docs, out) {
    const science = subject === 'science';
    const prefix = subject === 'code' ? 'cb1_' : science ? 'scibay1_' : 'engbay1_';
    const keys = new Set(subject==='code' ? ['meta',...modes.code].map(k=>prefix+k) : [prefix+'prefs']);
    if (science) {
      for (const name of ['last','voyage','year',...range(7).map(i=>'tier'+i),...range(15).map(i=>'pass'+i)])
        keys.add(prefix+name);
    }
    for (const m of subject==='code' ? [] : modes[subject]) {
      for (const name of science ? ['r','keep','atlas'] : ['r']) keys.add(prefix+name+m);
      for (let g=science?0:1;g<=6;g++) for (let d=0;d<3;d++) keys.add(prefix+'s'+g+d+m);
    }
    function consider(k, record) {
      if (!keys.has(k) || !plain(record) || !Number.isSafeInteger(record.at) ||
          record.at <= (out[k]?.at || 0) || !Object.hasOwn(record,'value')) return;
      out[k] = {at:record.at, value:record.value};
    }
    let store;
    try {store=window.localStorage} catch {}
    if (store) for (const k of keys) {
      try {
        const raw = store.getItem(k);
        if (raw && raw.length <= 16384) consider(k, JSON.parse(raw));
      } catch {}
    }
    for (const doc of docs) {
      if (!doc) continue;
      let cookies;
      try {cookies=doc.cookie.split(/;\s*/)} catch {continue}
      for (const item of cookies) {
        const cut = item.indexOf('=');
        const k = item.slice(0,cut);
        if (cut < 0 || !k.startsWith(prefix)) continue;
        const stat = /^log([0-6][012])$/.exec(k.slice(prefix.length));
        if (!stat && !keys.has(k)) continue;
        try {
          const bytes = Uint8Array.from(atob(item.slice(cut+1)),c=>c.charCodeAt(0));
          const data = JSON.parse(new TextDecoder().decode(bytes));
          if (!stat) consider(k,data.v);
          else if(subject!=='code') for (const m of modes[subject]) {
            if (Object.hasOwn(data,m))
              consider(prefix+'s'+stat[1]+m, science?unpackScience(data[m]):unpackEnglish(data[m]));
          }
        } catch {}
      }
    }
  }

  window.collectHarborGuest = async () => {
    const box = document.createElement('div');
    box.hidden = true;
    document.body.append(box);
    let timer;
    try {
      const docs = {math:[],english:[],science:[],code:[]};
      const getting = Object.keys(docs).flatMap(subject =>
        savePages[subject].map((name,i)=>shelf(box,subject,name,docs[subject],i)));
      await Promise.race([Promise.all(getting),new Promise(resolve=>{timer=setTimeout(resolve,12000)})]);
      const out = window.MathRecords.collect(docs.math);
      collect('english',docs.english,out);
      collect('science',docs.science,out);
      collect('code',docs.code,out);
      return out;
    } finally {
      clearTimeout(timer);
      box.remove();
    }
  };
})();
