(() => {
  'use strict';

  const M = FishMath,
    mem = new Map();
  let available = true;
  const siteDirectory = new URL('.', location.href).pathname;
  const cookieFlags = '; SameSite=Lax' + (location.protocol === 'https:' ? '; Secure' : '');
  const cookieShelves = new Map();
  function oldShelf(name) {
    const evidence = /^bay_evidence_([1-6])_[012]$/.exec(name);
    return evidence && cookieShelves.get(Number(evidence[1]));
  }
  function shelfFor(name) {
    if (/^bay_run_(clock|shop|craft|compass|pearl)_v1$/.test(name)) return cookieShelves.get(7);
    const book = /^bay_evidence_([1-6])_[012]$/.exec(name);
    if (book) return cookieShelves.get(7 + Number(book[1])) || oldShelf(name);
    const log = /^fish_log_([1-6])_[012]$/.exec(name);
    return cookieShelves.get(log ? Number(log[1]) : 0);
  }
  function setCookie(doc, entry, directory, age = 31536000) {
    // Keep enough room for path attributes, common session cookies and HTTP header limits.
    if (age > 0) {
      const name = entry.split('=')[0], before = cookieValue(doc,name);
      const nextBytes = doc.cookie.length + entry.length + 2 - (before?.length || 0);
      if (entry.length > 3940 || nextBytes > 7600) return;
    }
    doc.cookie = entry + '; Path=' + directory.replace(/;/g, '%3B') + '; Max-Age=' + age + cookieFlags;
  }
  function cookieValue(doc, name) {
    return doc.cookie.split(/;\s*/).find(entry => entry.startsWith(name + '='));
  }
  function connect() {
    // Each small same-origin document scopes its cookies to its own filename.
    // The start page and artwork stay free of game history, however many grades are played.
    try {
      for (const frame of document.querySelectorAll('iframe[data-save-shelf]')) {
        const doc = frame.contentDocument;
        if (doc && doc.location.href === frame.src) cookieShelves.set(Number(frame.dataset.saveShelf), doc);
      }
      for (let g=1;g<=6;g++) for (let d=0;d<3;d++) {
        const name='bay_evidence_'+g+'_'+d, from=oldShelf(name), to=shelfFor(name);
        if(!from || !to || from===to || !cookieValue(from,name)) continue;
        const latest=read(name);
        if(!latest)continue;
        const item=name+'='+btoa(JSON.stringify(latest));
        setCookie(to,item,to.location.pathname);
        if(cookieValue(to,name)===item)setCookie(from,name+'=',from.location.pathname,0);
      }
      // Move earlier versions' cookies only after retaining their newest value.
      for (const oldEntry of document.cookie.split(/;\s*/)) {
        const name = oldEntry.split('=')[0];
        if (!/^(?:fish_(?:profile_v1|round_v1|log_[1-6]_[012])|bay_(?:run_(?:reef|buoy|dock|radio|clock|shop|craft|compass|pearl)_v1|evidence_[1-6]_[012]|cards_v1|last_v1))$/.test(name)) continue;
        const cookieDocument = shelfFor(name);
        if (!cookieDocument) continue;
        const latest = read(name);
        if (!latest) continue;
        const entry = name + '=' + btoa(JSON.stringify(latest));
        setCookie(cookieDocument, entry, cookieDocument.location.pathname);
        setCookie(document, name + '=', siteDirectory, 0);
        if (cookieValue(cookieDocument, name) !== entry) setCookie(document, oldEntry, siteDirectory);
      }
    } catch {}
  }
  function read(name) {
    const a = mem.has(name) ? [mem.get(name)] : [];
    try {
      const v = localStorage.getItem(name);
      if (v) a.push(JSON.parse(v));
    } catch {}
    try {
      const cookieDocument = shelfFor(name);
      const legacy = oldShelf(name);
      for (const doc of new Set([cookieDocument,legacy,document].filter(Boolean))) {
        try {
          const v = cookieValue(doc, name);
          if (v) a.push(JSON.parse(atob(v.slice(name.length + 1))));
        } catch {}
      }
    } catch {}
    return a.filter(t => t && typeof t === 'object').sort((x, y) => (y.at || 0) - (x.at || 0))[0];
  }
  function write(name, s) {
    const old = read(name);
    s.at = Math.max(Date.now(), (old?.at || 0) + 1);
    mem.set(name, s);
    const json = JSON.stringify(s);
    let ok = false;
    try {
      localStorage.setItem(name, json);
      ok = true;
    } catch {}
    try {
      const cookieDocument = shelfFor(name);
      if (cookieDocument) {
        const item = name + '=' + btoa(json);
        setCookie(cookieDocument, item, cookieDocument.location.pathname);
        ok = cookieValue(cookieDocument, name) === item || ok;
      }
    } catch {}
    available = ok;
  }
  function profile() {
    const p = read('fish_profile_v1') || {},
      old = read('harbor_build_v1') || read('marble_island_v1') || {};
    const g = Number.isInteger(p.g) ? p.g : old.g || 0;
    const tiers = Array.from({
      length: 6
    }, (_, i) => {
      const oldD = old.d?.[i] ?? old.ds?.[i];
      return [0, 1, 2].includes(p.d?.[i]) ? p.d[i] : [0, 1, 2].includes(oldD) ? oldD : i < 2 ? 0 : 1;
    });
    return {
      g: g >= 1 && g <= 6 ? g : 0,
      d: tiers,
      f: Array.from({
        length: 6
      }, (_, i) => M.ops(i + 1).includes(p.f?.[i]) ? p.f[i] : -1),
      sound: p.sound !== false,
      music: typeof p.music === 'boolean' ? p.music : p.sound !== false,
      still: p.still === true
    };
  }
  function prefs(fn) {
    const p = profile();
    fn(p);
    write('fish_profile_v1', p);
    return p;
  }
  const bookId = (g, d) => 'fish_log_' + g + '_' + d;
  // Runs of answered nets share a seed. Keep the last twenty tags compact on disk.
  function packEvents(events) {
    const runs = [];
    for (const tag of events) {
      const [seed, index] = tag.split('.').map(Number);
      const last = runs.at(-1);
      if (last && last[0] === seed && last[2] + 1 === index) last[2] = index;else runs.push([seed, index, index]);
    }
    return runs;
  }
  function unpackEvents(book) {
    if (Array.isArray(book.events)) return book.events.filter(s => typeof s === 'string' && /^\d+\.[0-9]$/.test(s)).slice(-20);
    const events = [];
    for (const run of Array.isArray(book.runs) ? book.runs.slice(-20) : []) {
      if (!Array.isArray(run) || run.length !== 3 || !run.every(Number.isInteger)) continue;
      const [seed, first, last] = run;
      if (seed < 0 || seed > 4294967295 || first < 0 || first > last || last > 9) continue;
      for (let index = first; index <= last; index++) events.push(seed + '.' + index);
    }
    return events.slice(-20);
  }
  function book(g, d) {
    const b = read(bookId(g, d)) || {};
    return {
      miss: Array.isArray(b.miss) ? b.miss.filter(M.isValid).slice(0, 18) : [],
      recent: Array.isArray(b.recent) ? b.recent.filter(s => typeof s === 'string').slice(-24) : [],
      events: unpackEvents(b),
      best: Array.from({
        length: 5
      }, (_, i) => Number.isInteger(b.best?.[i]) && b.best[i] > 0 ? b.best[i] : 0)
    };
  }
  function active() {
    const s = read('fish_round_v1');
    if (!s || !M.scopeOK(s.g, s.d, s.f) || !Number.isInteger(s.seed) || !Array.isArray(s.deck) || !s.deck.length || s.deck.length > 10 || !Array.isArray(s.hits) || s.hits.length > s.deck.length) return null;
    if (!s.deck.every(p => Array.isArray(p) && p.length === 7 && M.isValid(p.slice(0, 4)) && M.ops(s.g).includes(p[0]) && (s.f < 0 || s.f === p[0]) && p.slice(4).every(x => Number.isInteger(x) && x >= 0) && new Set(p.slice(4)).size === 3 && p.slice(4).includes(M.value(p)))) return null;
    if (!s.hits.every(h => Array.isArray(h) && Number.isInteger(h[0]) && h[0] >= 0 && h[0] < 3 && Number.isInteger(h[1]) && h[1] >= 0)) return null;
    return {
      ...s,
      pendingMs: Math.max(0, Math.min(Number(s.pendingMs) || 0, 86400000))
    };
  }
  function save(s) {
    write('fish_round_v1', s);
  }
  function stats(s) {
    let win = 0,
      longest = 0,
      chain = 0,
      ms = 0;
    const wrong = [];
    s.hits.forEach(([pick, t], i) => {
      const q = s.deck[i];
      ms += t;
      if (q[4 + pick] === M.value(q)) {
        win++;
        chain++;
        longest = Math.max(longest, chain);
      } else {
        wrong.push(q.slice(0, 4));
        chain = 0;
      }
    });
    return {
      win,
      longest,
      chain,
      ms,
      wrong
    };
  }
  function sync(s) {
    // The round is saved first. Replaying its hits after a reload must update the log only once.
    const b = book(s.g, s.d);
    let changed = false;
    for (let i = 0; i < s.hits.length; i++) {
      const tag = s.seed + '.' + i;
      if (b.events.includes(tag)) continue;
      changed = true;
      const q = s.deck[i].slice(0, 4),
        k = M.key(q);
      b.events.push(tag);
      b.miss = b.miss.filter(x => M.key(x) !== k);
      if (s.deck[i][4 + s.hits[i][0]] !== M.value(q)) b.miss.unshift(q);
      b.recent = b.recent.filter(x => x !== k);
      b.recent.push(k);
    }
    if (s.hits.length === s.deck.length && !s.review && s.deck.length === 10) {
      const {
          win,
          ms
        } = stats(s),
        i = s.f + 1;
      if (win === 10 && (!b.best[i] || ms < b.best[i])) {
        b.best[i] = Math.max(1, ms);
        changed = true;
      }
    }
    if (changed) {
      b.events = b.events.slice(-20);
      b.recent = b.recent.slice(-24);
      b.miss = b.miss.slice(0, 18);
      const {
        events,
        ...history
      } = b;
      write(bookId(s.g, s.d), {
        ...history,
        runs: packEvents(events)
      });
    }
    return b;
  }
  function fresh(g, d, f, reviewFacts = null) {
    const seed = window.crypto?.getRandomValues ? crypto.getRandomValues(new Uint32Array(1))[0] : Math.floor(Math.random() * 4294967296);
    const b = book(g, d),
      deck = M.build({
        g,
        d,
        focus: f,
        seed,
        recent: b.recent,
        misses: reviewFacts || b.miss,
        review: Boolean(reviewFacts)
      });
    if (!deck.length) return null;
    const s = {
      g,
      d,
      f,
      seed,
      deck: deck.map(p => [...p.q, ...p.choices]),
      hits: [],
      pendingMs: 0,
      paused: false,
      review: Boolean(reviewFacts)
    };
    save(s);
    return s;
  }
  globalThis.FishSave = {
    connect,
    readData: read,
    writeData: write,
    profile,
    prefs,
    active,
    save,
    sync,
    stats,
    book,
    fresh,
    get available() {
      return available;
    }
  };
})();
