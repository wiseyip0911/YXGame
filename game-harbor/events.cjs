'use strict';

// These are the UI controllers of the four hosted games. They know when a
// move actually counts, unlike a storage observer (the same round is written
// repeatedly during animation, settings changes, dragging and restoration).
// Keep the standalone distributions unchanged. Fail on a changed hook.
module.exports = function events(subject, filename, source) {
  const api = 'window.PlayActivity?.';
  const signal = kind => api + "signal('" + kind + "');";
  function replace(match, code) {
    if (!source.includes(match) || source.indexOf(match) !== source.lastIndexOf(match)) {
      throw new Error(subject + '/' + filename + ' expected one activity hook: ' + match);
    }
    source = source.replace(match, () => code);
  }
  const after = (match, code) => replace(match, match + code);

  if (subject === 'math' && filename === 'fish-game.js') {
    after("setView('grade');", api + 'menu();');
    after("setView('tier');", api + 'menu(g,pref.d[g-1]);');
    // Continue also calls showPond. start() ignores that remount while paused.
    after('function showPond(startPaused = false) {', api + "start('fish',s.g,s.d);");
    after('s.hits.push([pick, age]);', api + "signal(ok?'right':'wrong',Bay.names[['add','sub','mul','div'][pack[0]]],0);" +
      "if(s.hits.length===s.deck.length) " + signal('finish'));
    // Opening a previously paused game via the catalog immediately resumes
    // it in this same call stack. Do not log the transient restored overlay.
    after("document.body.dataset.view = 'paused';",
      "if(manual||document.hidden){" + signal('pause') +
      "}else queueMicrotask(()=>{if(view==='paused')" + signal('pause') + "});");
    after("if (view !== 'paused') return;", signal('resume'));
    // The fish game handles shortcuts at document scope. Even keystrokes
    // inside the rest dialog bubble there. Leave those to the dialog alone.
    after("document.addEventListener('keydown', e => {", 'if(window.PlayTime?.locked)return;');
    // Following the saved URL of a completed deck just displays the receipt.
    // No start or finish is sent from result(), including this restore path.
    after('s = a;', 'if(s.hits.length===s.deck.length) ' + api + 'menu(g,d);');
  }

  if (subject === 'math' && filename === 'bay-ui.js') {
    after('round = S.open(m, g, d);',
      "if(round.phase!=='end') " + api + 'start(m,g,d);else ' + api + 'menu(g,d);');
    after('round = S.start(old.m, old.g, old.d, ids, old);', api + 'start(round.m,round.g,round.d,true);');
    after('S.finish(round);', api+"signal('right',B.names[round.cards[round.i][0]],round.results.at(-1)[0]);");
    // The game counts an error only on a new, non-empty attempted solution.
    after('round.errors++;', api+"signal('wrong',B.names[round.cards[round.i][0]]);");
    after('round.hint = true;', signal('hint'));
    after('S.finish(round, true);', signal('demo'));
    after('S.next(round);', "if(round.phase==='end') " + signal('finish'));
  }

  if (subject === 'english' && filename === 'play.js') {
    after('clear(); screen=name;',
      "if(name==='home') " + api + "menu();else if(name==='menu'||name==='log') " + api + "menu(g,d);");
    after('r=S.resume(m,g,d,topic)||H.start(m,g,d,stat(m),false,topic);', api + 'start(m,g,d,true);');
    // A letter or word placed in the middle of a sequence returns 'move'.
    // Only the final H.choose() in the sequence returns 'win'.
    replace('const state=H.choose(r,i);',
      "const item=H.current(r),state=H.choose(r,i);if(state==='win'||state==='miss') " +
      api+"signal(state==='win'?'right':'wrong',item?.topic||item?.skill,r.results.at(-1)?.[1]);");
    after('r.help=1;S.round(r);draw()', ';' + signal('hint'));
    after('r.help=r.help||r.wrong.length>=2?2:1;', api + "signal(r.help===2?'demo':'hint');");
    after('if(over){', signal('finish'));
    // The same settings dialog is also used on non-game screens.
    after('paused=true;', "if(screen.startsWith('play')) " + signal('pause'));
    after("$('dialog')?.remove();paused=false;", "if(screen.startsWith('play')) " + signal('resume'));
  }

  if (subject === 'science' && filename === 'play.js') {
    after('game.className=cls;game.innerHTML=html;',
      "if(cls!=='result'&&!cls.startsWith('play ')) " + api + 'menu(g,d);');
    // Each stop of a cross-island voyage has its own concrete game key.
    after("L.save('last',{g,d,m,z,cruise:!!voyage});", api + 'start(m,g,d,true);');
    // One verdict for an animated trial, an automatic test, or a manual test.
    after("const state=S.test(r);if(state==='skip')return;", api + "signal(state==='success'?'right':'wrong',q.skill||modes[m].skill,r.results.at(-1));");
    replace("else if(r.stops)play(r);","else if(r.stops){"+signal('finish')+"play(r);}");
    after("case 'hint':S.help(r);", api + "signal(r.help===2?'demo':'hint');");
    after("case 'pause':if(trialTimer)paint();A.setScene('paused');$('dialog').showModal();", signal('pause'));
    after("case 'resume':$('dialog').close();", signal('resume'));
    // Escape / Android back closes the native dialog without a button click.
    after("modal.onclose=()=>{", "if(modal.isConnected&&!modal.open) " + signal('resume'));
    after('function result(){', signal('finish'));
  }
  if(subject==='code' && filename==='app.js'){
    replace('const signal=k=>T?.signal(k);',
      "const signal=k=>T?.signal(k,spec?.skills[d],k==='right'?(r.help===2?3:r.help?2:r.miss?1:0):undefined);");
  }
  return source;
};
