// Shared schema for the legacy bridge and current registration. Only these 49 save
// entries can cross the origin boundary. Neither site enumerates localStorage.
globalThis.MathRecords = (() => {
  'use strict';
  const oldSite = '', site = '';
  const modes = ['fish', 'buoy', 'reef', 'dock', 'radio', 'clock', 'shop', 'craft', 'compass', 'pearl'];
  const skills = ('add sub mul div marks hop units decimal fraction percent signed '+
    'plant rows mirror area fence patch views volume split difference times move '+
    'share equation ratio arrival tally scale mean trend compare circle whole '+
    'hour minute span reverse convert daytime coin change bundle bill price saving discount '+
    'bond sign factor precedence group equiv reduce locate path shift rotate vector mapscale '+
    'repeat step missing multiple common chance').split(' ');
  const uint = x => Number.isSafeInteger(x) && x >= 0;
  const seed = x => uint(x) && x <= 4294967295;
  const tier = x => uint(x) && x < 3;
  const bool = x => typeof x === 'boolean';
  const mode = x => modes.includes(x);
  const obj = x => !!x && typeof x === 'object' && !Array.isArray(x);
  const list = (x, len, valid) => Array.isArray(x) && x.length <= len && x.every(valid);
  const tuple = (x, ...checks) => Array.isArray(x) && x.length === checks.length && checks.every((valid,i) => valid(x[i]));
  const only = (x, fields) => obj(x) && Object.keys(x).every(k => fields.includes(k));
  const context = x => uint(x.g) && x.g >= 1 && x.g <= 6 && tier(x.d);
  const letters = x => typeof x === 'string' && /^[a-z]{0,24}$/.test(x);
  const focus = x => Number.isInteger(x) && x >= -1 && x <= 3;
  const fact = x => tuple(x, n => uint(n) && n < 4, uint, uint, t => ['i','f','d'].includes(t));
  const schema = new Map();
  const add = (key, grade, fields, check) => {
    const allowed = ['at', ...fields.split(' ')];
    schema.set(key, {grade, check: x => only(x, allowed) && uint(x.at) && check(x)});
  };
  add('fish_profile_v1', 0, 'g d f sound music still', x =>
    uint(x.g) && x.g <= 6 && list(x.d,6,tier) && list(x.f,6,focus) &&
    ['sound','music','still'].every(k => x[k] === undefined || bool(x[k])));
  add('fish_round_v1', 0, 'g d f seed deck hits pendingMs paused review', x =>
    context(x) && focus(x.f) && seed(x.seed) && uint(x.pendingMs) && bool(x.paused) && bool(x.review) &&
    list(x.deck,10,row => Array.isArray(row) && row.length === 7 && fact(row.slice(0,4)) && row.slice(4).every(uint)) &&
    x.deck.length > 0 && list(x.hits,x.deck.length,row => tuple(row,tier,uint)));
  add('bay_cards_v1',0,'ports',x => list(x.ports,10,mode));
  add('bay_last_v1',0,'m g d',x => mode(x.m) && context(x));
  for (const m of modes.slice(1)) {
    add('bay_run_'+m+'_v1',modes.indexOf(m)>=5?7:0,'v m g d seed cards i errors hint diag phase results board lastTry showError',x =>
      x.v === 1 && x.m === m && context(x) && seed(x.seed) && uint(x.errors) && bool(x.hint) && letters(x.diag) &&
      list(x.cards,4,row => tuple(row,id => skills.includes(id),seed)) && x.cards.length >= 2 &&
      uint(x.i) && x.i < x.cards.length && ['play','won','demo','end'].includes(x.phase) &&
      list(x.results,4,row => tuple(row,n => uint(n) && n < 4,uint,letters)) &&
      x.results.length === x.i + Number(x.phase !== 'play') &&
      (x.board === null || uint(x.board) || (modes.indexOf(m)>=5?list(x.board,8,n=>Number.isInteger(n)&&n>=-1&&n<1440):list(x.board,100,uint))) &&
      (x.lastTry === undefined || (typeof x.lastTry === 'string' && /^(?:null|[0-9\[\],-]{0,512})$/.test(x.lastTry))) &&
      (x.showError === undefined || bool(x.showError)));
  }
  for (let g = 1; g <= 6; g++) for (let d = 0; d < 3; d++) {
    add('fish_log_'+g+'_'+d,g,'miss recent best runs events',x =>
      list(x.miss,18,fact) && list(x.recent,24,s => typeof s === 'string' && /^\d\.\d{1,12}\.\d{1,12}$/.test(s)) &&
      list(x.best,5,uint) && (x.runs === undefined || list(x.runs,20,row => tuple(row,seed,uint,uint))) &&
      (x.events === undefined || list(x.events,20,s => typeof s === 'string' && /^\d{1,10}\.\d$/.test(s))));
    add('bay_evidence_'+g+'_'+d,g+7,'v skills seen',x =>
      (x.v === undefined || x.v === 1 || x.v === 2) &&
      only(x.skills,skills) && Object.values(x.skills).every(row => list(row,7,t => uint(t) || letters(t))) &&
      only(x.seen,modes) && Object.values(x.seen).every(row => tuple(row,seed,uint)));
  }

  // The game stores backup cookies at separate page paths. Only try
  // reading a shelf after its own same-origin document has actually loaded.
  async function shelves(owner=document.body) {
    const prefix = location.origin === site ? '/math/' : '/';
    return Promise.all(Array.from({length:prefix==='/math/'?14:7}, (_,g) => new Promise(resolve => {
      const frame = document.createElement('iframe');
      frame.hidden = true;
      frame.referrerPolicy = 'no-referrer';
      frame.src = prefix + (g>=8 ? 'save-book-'+(g-7) : g===7 ? 'save-extra' : g ? 'save-grade-'+g : 'save-shelf') + '.html';
      frame.onload = () => {
        try {
          const doc = frame.contentDocument;
          resolve(doc?.location.href === frame.src ? doc : null);
        } catch { resolve(null); }
      };
      frame.onerror = () => resolve(null);
      owner.append(frame);
    })));
  }
  const local = k => { try { return localStorage.getItem(k); } catch { return null; } };
  const cookie = (doc,k) => {
    try {
      return doc.cookie.split(/;\s*/).find(v => v.startsWith(k+'='))?.slice(k.length+1);
    } catch { return null; }
  };
  function collect(docs) {
    const entries = {};
    for (const [key,{grade,check}] of schema) {
      function inspect(text,encoded) {
        if (!text || text.length > 8192) return;
        try {
          const value = JSON.parse(encoded ? atob(text) : text);
          if (check(value) && (!entries[key] || entries[key].at < value.at)) entries[key] = value;
        } catch {}
      }
      inspect(local(key),false);
      inspect(cookie(docs[grade],key),true);
      if(grade>=8) inspect(cookie(docs[grade-7],key),true);
      inspect(cookie(document,key),true);
    }
    return entries;
  }
  function restore(docs, payload) {
    if (typeof payload !== 'string' || payload.length > 360448) return;
    let entries;
    try { entries = JSON.parse(payload); } catch { return; }
    if (!obj(entries)) return;
    for (const [key,{grade,check}] of schema) {
      if (!Object.hasOwn(entries,key) || !check(entries[key])) continue;
      const doc = docs[grade];
      // Never replace progress at the new site, even if its timestamp is older.
      if (local(key) !== null || cookie(document,key) != null || cookie(doc,key) != null || (grade>=8 && cookie(docs[grade-7],key)!=null)) continue;
      const text = JSON.stringify(entries[key]);
      if (text.length > 8192) continue;
      try { localStorage.setItem(key,text); } catch {}
      try {
        if (doc) doc.cookie = key+'='+btoa(text)+'; Path='+doc.location.pathname+'; Max-Age=31536000; SameSite=Lax; Secure';
      } catch {}
    }
  }
  return {oldSite,site,shelves,collect,restore};
})();
