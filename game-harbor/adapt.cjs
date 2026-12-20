'use strict';

// Source games retain their independent offline stores. Only the three files
// selected for each hosted game are adapted when building the unified site.
const storage = `
  const session = window.HarborAccount;
  let owner;
  const guest = () => owner === null && !session.user;
  const signedIn = () => owner != null && owner === session.user?.id;
  const copyRecord = record => record && JSON.parse(JSON.stringify(record));
  const cloudRead = key => signedIn() ? copyRecord(session.read(key)) : undefined;
  function cloudWrite(key, value) {
    if (signedIn()) session.write(key, copyRecord(value));
  }
  // Bind once per document. A stale tab cannot switch a running game from one
  // account to another, or write an account's state to the guest store on exit.
  const sessionReady = session.ready.then(async () => {
    owner = session.user?.id ?? null;
    if (!guest()) return;
    await Promise.all(Array.from(document.querySelectorAll('iframe[data-harbor-shelf]'), frame =>
      new Promise(resolve => {
        frame.onload = frame.onerror = resolve;
        frame.src = frame.dataset.harborShelf;
      })
    ));
  });
  const loaded = document.readyState === 'complete' ? Promise.resolve() :
    new Promise(resolve => window.addEventListener('load', resolve, {once:true}));
  window.HarborSaveReady = Promise.all([loaded, sessionReady]);
`;

module.exports = function adapt(subject, filename, source) {
  const math = subject === 'math';
  // Fail a build on changed integration points instead of silently mixing
  // account saves with a visitor's existing progress.
  function replace(before, after) {
    if (!source.includes(before) || source.indexOf(before) !== source.lastIndexOf(before))
      throw Error(subject + '/' + filename + ' expected exactly one ' + before);
    source = source.replace(before, () => after);
  }
  if (filename === 'index.html') {
    const frames = /(<iframe\b[^>]*?)src="(save-[a-z\d-]+\.html)"/g;
    if (!source.match(frames)?.length) throw Error('No storage frames in ' + subject);
    return source.replace(frames, '$1data-harbor-shelf="$2"');
  }
  if (filename === (math ? 'fish-save.js' : 'store.js')) {
    replace("'use strict';", "'use strict';\n" + storage);
    if (math) {
      replace('function connect() {', 'function connect() {\n    if (!guest()) return;');
      replace('function read(name) {', 'function read(name) {\n    if (!guest()) return cloudRead(name);');
      replace('mem.set(name, s);','if (!guest()) return cloudWrite(name, s);\n    mem.set(name, s);');
    } else {
      replace('let best=mem.get(k);',`if (!guest()) {
      const entry = cloudRead(k);
      return entry ? entry.value : defaultValue;
    }
    let best=mem.get(k);`);
      replace('const obj={at:Math.max(Date.now(),(mem.get(k)?.at||0)+1),value};',
        `const old=guest()?mem.get(k):cloudRead(k);
    const obj={at:Math.max(Date.now(),(old?.at||0)+1),value};
    if (!guest()) return cloudWrite(k,obj);`);
    }
  } else if (math && filename === 'fish-game.js') {
    replace("document.title = '潮汐游乐港 · 研象科学园';",
      "document.title = initialTitle;");
    replace('function enterGame() {', "const initialTitle = document.title;\n  function enterGame() {");
    replace('HarborAudio.settings(pref);\n    stateURL();', `HarborAudio.settings(pref);
    const invite = window.GameInvitation?.(key => {
      if (key === 'fish') {
        const old = S.active();
        return old && old.hits.length < old.deck.length ? old : null;
      }
      const old = BaySave.read(key);
      return old?.phase !== 'end' ? old : null;
    }, pref.g || 3, year => pref.d[year-1]);
    if (invite) {
      const {key,g,d} = invite;
      catalog(g,d,true);
      const old = S.active();
      if (key === 'fish' && old && old.g === g && old.d === d && old.hits.length < old.deck.length) focus = old.f;
      playMode(key);
    } else stateURL();`);
    // The first profile read happens before the math game's own load handler.
    source = 'window.HarborSaveReady.then(() => {\n' + source + '\n});\n';
  } else if (subject === 'english' && filename === 'play.js') {
    replace("window.addEventListener('load',()=>{", "window.HarborSaveReady.then(()=>{");
    replace('},{once:true});','});');
    replace('A.settings(prefs);route();', `A.settings(prefs);
  const invite=window.GameInvitation?.(key=>S.read('r'+key),prefs.grade||3,year=>prefs.level[year]??(year<3?0:1));
  if(invite){
    history.replaceState(null,'','#play/'+[invite.g,invite.d,invite.key].join('/'));
    // The invitation's Play tap is on the preceding document. Some browsers
    // carry activation on same-origin navigation, others need a new gesture.
    if(prefs.voice && document.referrer.startsWith(location.origin+'/english/'))A.unlock();
  }
  route();`);
  } else if (subject === 'science' && filename === 'play.js') {
    replace("window.addEventListener('hashchange',route);",'');
    replace("window.addEventListener('load',()=>{",
      "window.HarborSaveReady.then(()=>{window.addEventListener('hashchange',route);");
    replace('A.settings(prefs);route()', `A.settings(prefs);
    const invite=window.GameInvitation?.(key=>L.read('r'+key),L.read('year',L.read('last')?.g||0),
      year=>L.read('tier'+year,year>0&&year<3?0:year===6?2:1));
    if(invite)history.replaceState(null,'','#play/'+[invite.g,invite.d,invite.key].join('/'));
    route()`);
  } else if (subject === 'code' && filename === 'app.js') {
    replace('A.settings(meta);route();', `A.settings(meta);
  const invite=window.GameInvitation?.(key=>book[key].run,g,year=>year===g?d:recommend[year-1]);
  if(invite){
    g=invite.g;d=invite.d;zone=games[invite.key].zone;
    history.replaceState(null,'','#zone/'+zone);
    start(invite.key);
  }else route();`);
  }
  return source;
};
