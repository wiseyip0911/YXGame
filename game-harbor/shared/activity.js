// Loaded before the games. The build hooks call these methods on committed
// decisions, never on raw clicks, keystrokes, drag movement or autosaves.
(() => {
  'use strict';
  const code = location.pathname.startsWith('/code/');
  const modes = new Set([
    ...'pilot helm loop signal call switch deduce bits pattern circuit crab stack queue probe tree sail cable maze sonar dock pack berth vault stairs nim script patch bridge trace recur string palin zip bracket flags tile paint ice wheel crown span fuse rise coins merge clock shop craft compass pearl'.split(' '),
    'fish', 'buoy', 'reef', 'dock', 'radio',
    'pair', 'spell', 'tide', 'line',
    'garden', 'wild', 'body', 'micro', 'lab', 'weather', 'cosmos', 'cycle',
    'rock', 'moon', 'light', 'sound', 'magnet', 'build', 'matter', 'power',
    'dive', 'safari', 'drift', 'bloom', 'ramp', 'prism', 'sonar'
  ]);
  let mode = '', g = 0, d = -1, phase = 'menu';
  const context = () => ({mode, g, d, paused: phase === 'paused'});
  function level(grade, difficulty) {
    g = Number.isInteger(grade) && grade >= 0 && grade <= 6 ? grade : 0;
    d = Number.isInteger(difficulty) && difficulty >= 0 && difficulty <= (code ? 4 : 2) ? difficulty : -1;
  }
  function emit(kind,topic,rank) {
    // Never forward a game object, an answer, a URL, a DOM node or its text.
    // Telemetry failures must not interrupt a round or its local save.
    try { window.PlayTime?.event(kind, {mode, g, d}, topic, rank); } catch {}
  }
  function menu(grade, difficulty) {
    if (mode) emit('leave');
    mode = '';
    phase = 'menu';
    level(grade, difficulty);
  }
  function start(key, grade, difficulty, restart = false) {
    if (!modes.has(key)) return menu(grade, difficulty);
    // Restoring a frozen document may remount the current board. An explicit
    // restart, even in the same game and level, always begins another round.
    if (!restart && mode === key && grade === g && difficulty === d && phase !== 'result') return;
    mode = key;
    phase = 'play';
    level(grade, difficulty);
    emit('start');
  }
  function signal(kind,topic,rank) {
    if (kind === 'resume') {
      if (phase !== 'paused') return;
      phase = 'play';
    } else {
      if (phase !== 'play') return;
      if (kind === 'pause') phase = 'paused';
      else if (kind === 'finish') phase = 'result';
      else if (!['right', 'wrong', 'hint', 'demo'].includes(kind)) return;
    }
    emit(kind,topic,rank);
  }
  window.PlayActivity = Object.freeze({context, menu, start, signal});
})();
