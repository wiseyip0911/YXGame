/* 研象科学园 · Shared game mixer. Music by Scott Buckley (CC BY 4.0), see credits.html. */
window.HarborAudio = (() => {
  'use strict';

  const audio = window.HarborSoundData;
  const themes = { harbor:'harbor', buoy:'harbor', fish:'current', dock:'current', reef:'quiet', radio:'quiet' };
  const musicLevel = .49;
  const levels = { move:.61, cast:.68, catch:.87, retry:.71, hint:.66, win:.88, finish:.94, preview:.66, menu:.45, door:.48, sail:.56, chest:.62, paper:.54 };
  const shared='harbor_mix_v3', memory='harbor_cursors_v3';
  let musicOut,soundOut,profile;
  const limit=(n,v)=>Number.isFinite(n)?Math.max(0,Math.min(100,n)):v;
  function readMix(){
    try{return JSON.parse(localStorage.getItem(shared))||{}}catch{return {}}
  }
  function refreshMix(prefs,writing){
    const mix=readMix();
    if(writing){
      mix.music=!!prefs.music;mix.sound=!!prefs.sound;
      try{localStorage.setItem(shared,JSON.stringify(mix))}catch{}
    }else for(const k of ['music','sound'])if(typeof mix[k]==='boolean')prefs[k]=mix[k];
    if(musicOut){
      const now=context.currentTime;
      musicOut.gain.setTargetAtTime(limit(mix.musicVolume,70)/100,now,.018);
      soundOut.gain.setTargetAtTime(limit(mix.soundVolume,80)/100,now,.018);
    }
  }
  const bytes = new Map(), buffers = new Map(), positions = new Map();
  const effects = new Map(), pendingEffects = new Map(), takes = new Map();

  let context, musicBus, soundBus, bank, track, pendingTrack;
  let speech = false, speaker, ticket = 0, recentBank, speechBus;
  let scene = 'harbor', music = true, sound = true;
  let ready = false, away = false, unavailable = false, lastMove = -Infinity;

  const visible = () => !document.hidden && !away && scene !== 'paused' && !window.PlayTime?.locked;

  function download(file) {
    if (!bytes.has(file)) {
      const sharedFile=file===audio.bank||Object.values(audio.music).some(entry=>entry.file===file);
      const loading = fetch((sharedFile?audio.root:'audio/') + file).then(response => {
        if (!response.ok) throw new Error('Audio HTTP ' + response.status);
        return response.arrayBuffer();
      }).catch(() => {
        bytes.delete(file);
        return null;
      });
      bytes.set(file, loading);
    }
    return bytes.get(file);
  }

  function decode(file) {
    if (!buffers.has(file)) {
      const decoding = download(file).then(data => {
        if (!data) return null;
        return context.decodeAudioData(data.slice(0));
      }).catch(() => null).then(buffer => {
        if (!buffer) {
          buffers.delete(file);
          bytes.delete(file);
        }
        return buffer;
      });
      buffers.set(file, decoding);
    }
    return buffers.get(file);
  }

  function prepareBank() {
    return decode(audio.bank).then(buffer => {
      if (buffer) bank = buffer;
      return buffer;
    });
  }

  function init() {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio || !audio) return false;
    context = new Audio();
    musicBus = context.createGain();
    soundBus = context.createGain();
    const limiter = context.createDynamicsCompressor();
    limiter.threshold.value = -7;
    limiter.knee.value = 5;
    limiter.ratio.value = 10;
    limiter.attack.value = .003;
    limiter.release.value = .11;
    musicBus.gain.value = 0;
    soundBus.gain.value = 0;
    musicOut=context.createGain();soundOut=context.createGain();
    musicOut.gain.value=0;soundOut.gain.value=0;
    musicBus.connect(musicOut).connect(limiter);
    soundBus.connect(soundOut).connect(limiter);
    refreshMix(profile,false);
    speechBus = context.createGain();
    speechBus.connect(limiter);
    limiter.connect(context.destination);
    return true;
  }

  function fade(param, value, duration, time = context.currentTime) {
    const level = param.value;
    param.cancelScheduledValues(time);
    param.setValueAtTime(level, time);
    param.linearRampToValueAtTime(value, time + duration);
  }

  function stopVoice(voice, seconds) {
    if (!voice || voice.stopping) return;
    voice.stopping = true;
    const now = context.currentTime;
    if (seconds) fade(voice.gain.gain, 0, seconds, now);
    voice.source.stop(now + seconds + .002);
  }

  function remember(){
    if(track)positions.set(track.key,(track.offset+Math.max(0,context.currentTime-track.started))%track.duration);
    try{sessionStorage.setItem(memory,JSON.stringify([...positions]))}catch{}
  }
  function recover(){
    try{for(const [k,v] of JSON.parse(sessionStorage.getItem(memory))||[])if(Number.isFinite(v)&&v>=0)positions.set(k,v)}catch{}
  }
  recover();
  function dropTrack(seconds) {
    if (!track) return;
    const elapsed = Math.max(0, context.currentTime - track.started);
    positions.set(track.key, (track.offset + elapsed) % track.duration);
    stopVoice(track, seconds);
    track = null;
  }

  function startTrack(key, buffer, seconds) {
    dropTrack(.78);
    const source = context.createBufferSource();
    const gain = context.createGain();
    const started = context.currentTime + .008;
    const duration = Math.min(buffer.duration, seconds);
    const offset = (positions.get(key) || 0) % duration;

    source.buffer = buffer;
    source.loop = true;
    source.loopEnd = duration;
    source.connect(gain).connect(musicBus);
    gain.gain.setValueAtTime(0, started);
    gain.gain.linearRampToValueAtTime(1, started + .72);
    source.onended = () => {
      source.disconnect();
      gain.disconnect();
      if (cachedTheme !== key && track?.key !== key && pendingTrack?.key !== key) buffers.delete(audio.music[key].file);
    };

    track = { key, source, gain, started, duration, offset };
    source.start(started, offset);
  }

  let cachedTheme;
  function requestTrack() {
    const key = themes[scene] || 'harbor';
    // Keep the current song decoded across pauses and quick mute switches.
    if (cachedTheme && cachedTheme !== key) buffers.delete(audio.music[cachedTheme].file);
    cachedTheme = key;
    if (track?.key === key) {
      pendingTrack = null;
      return;
    }
    if (pendingTrack?.key === key) return;
    const request = { key };
    const item = audio.music[key];
    pendingTrack = request;
    decode(item.file).then(buffer => {
      if (pendingTrack !== request) {
        if (cachedTheme !== key && track?.key !== key && pendingTrack?.key !== key) buffers.delete(item.file);
        return;
      }
      pendingTrack = null;
      if (buffer && music && visible() && themes[scene] === key) startTrack(key, buffer, item.seconds);
    });
  }

  function clearEffects(seconds = 0) {
    pendingEffects.clear();
    for (const voice of effects.values()) stopVoice(voice, seconds);
    effects.clear();
  }

  function sync() {
    if (!context) return;
    const on = visible();
    if(!on || !speech) hush();
    fade(musicBus.gain, music && on ? (speaker ? .085 : musicLevel) : 0, .055);
    fade(soundBus.gain, sound && on ? (speaker ? .32 : .82) : 0, .025);
    if (on && (music || sound || speech)) {
      context.resume().catch(() => {});
    } else {
      context.suspend().catch(() => {});
    }

    if (music && on) requestTrack();
    else pendingTrack = null;
    if (!music) dropTrack(on && sound ? .055 : 0);

    if (sound && on) prepareBank();
    else clearEffects(on && music ? .022 : 0);
  }

  function unlock(event) {
    if (!ready || unavailable || !visible() || (!music && !sound && !speech)) return;
    if (event?.target.closest?.('[data-act="music"],[data-act="sound"]')) return;
    if (context?.state === 'running') return;
    try {
      if (!context && !init()) { unavailable = true; return; }
      sync();
    } catch {
      unavailable = true;
    }
  }

  for (const type of ['pointerdown', 'pointerup', 'click', 'keydown']) {
    document.addEventListener(type, unlock, { capture:true, passive:true });
  }
  document.addEventListener('visibilitychange', sync);
  window.addEventListener('harborbreak',sync);
  window.addEventListener('pagehide', () => { remember(); away = true; sync(); });
  function refresh(){
    if(!profile)return;
    settings(profile,true);
    for(const b of document.querySelectorAll('[data-act="sound"],[data-act="music"]')){
      const k=b.dataset.act;
      b.title=label(k,profile[k]);b.setAttribute('aria-label',b.title);b.setAttribute('aria-pressed',String(profile[k]));
    }
  }
  window.addEventListener('pageshow', e => { away = false; if(e.persisted){recover();refresh()}sync(); });
  window.addEventListener('storage', e=>{if(e.key===shared)refresh()});
  document.addEventListener('click',e=>{
    const node=e.target.closest?.('button[data-act]');
    if(!node||node.disabled)return;
    const act=node.dataset.act;
    const cue=['open','last','start','continue','bay-resume','sail','again','review'].includes(act)?'sail':
       ['home','back','menu','bay','island'].includes(act)?'door':
       ['zone','level','grade','years','mode','year','tier'].includes(act)?'menu':
       ['log','journeys'].includes(act)?'paper':act==='cards'?'chest':null;
    if(cue)queueMicrotask(()=>play(cue));
  },true);

  function setScene(name) {
    if (scene === name) return;
    clearEffects(context && visible() ? .045 : 0);
    lastMove = -Infinity;
    hush();
    scene = name;
    sync();
  }

  function settings(prefs,refresh=false) {
    refreshMix(prefs,ready&&!refresh);
    profile=prefs;
    ready = true;
    speech = !!prefs.voice && typeof VOICES!=='undefined';
    music = prefs.music;
    sound = prefs.sound;
    // Fetch the small effect bank early. The first trusted gesture still owns
    // creation of the audio context and all playback.
    if (audio && sound && !context) download(audio.bank);
    sync();
  }

  function alternate(group, count) {
    const next = (takes.get(group) || 0) % count;
    takes.set(group, next + 1);
    return group + '-' + (next + 1);
  }

  function take(name) {
    if(!audio.cues[name+'-2'])return name;
    const n=(takes.get(name)||0)+1;takes.set(name,n);
    return n%2?name:name+'-2';
  }
  function selectClip(event, chain) {
    if(event==='menu')return take('menu');
    if(event==='move'){
      const pane=document.querySelector('.play');
      const mode=pane?.classList[1];
      const moves={clock:'switch',shop:'pearl',craft:'flip',compass:'paper',pearl:'pearl',string:'pearl',palin:'flip',zip:'switch',bracket:'pearl',flags:'paper',tile:'flip',paint:'bubble',ice:'roll',wheel:'switch',crown:'flip',span:'rope',fuse:'bubble',rise:'bubble',coins:'pearl',merge:'rope',safari:'camera',ramp:'roll',power:'switch',magnet:'switch',garden:'pearl',bloom:'bubble',dive:'bubble',reef:'bubble',micro:'bubble',build:'rope',drift:'rope',matter:'roll',lab:'switch',wild:'flip',body:'flip',weather:'flip',rock:'roll',cosmos:'pearl',pair:'flip',spell:'pearl',line:'paper',tide:'bubble'};
      const field=pane?.querySelector('.fd');
      if(field)return take(field.classList.contains('fd-P')?'rope':field.classList.contains('fd-F')?'bubble':field.classList.contains('fd-O')?'pearl':'flip');
      if(moves[mode])return take(moves[mode]);
      if(scene==='fish'||scene==='harbor')return take('bubble');
      return alternate(scene + '-move', 2);
    }
    if (event === 'catch') return chain && chain % 3 === 0 ? 'streak' : alternate('catch', 3);
    if (event === 'retry' && scene === 'fish') return 'fish-miss';
    if (event === 'win') return chain>0&&chain%3===0?'streak':scene + '-win';
    return event;
  }

  function duck(length, depth) {
    if (!music || !track || speaker) return;
    const now = context.currentTime;
    const level = musicBus.gain.value;
    musicBus.gain.cancelScheduledValues(now);
    musicBus.gain.setValueAtTime(level, now);
    musicBus.gain.linearRampToValueAtTime(musicLevel * depth, now + .027);
    musicBus.gain.setTargetAtTime(musicLevel, now + Math.min(.38, length * .53), .16);
  }

  function trigger(group, event, clip, buffer, chain) {
    const [offset, length] = clip;
    stopVoice(effects.get(group), .022);
    if (group === 'reaction') stopVoice(effects.get('movement'), .024);
    const source = context.createBufferSource();
    const gain = context.createGain();
    const voice = { source, gain };
    source.buffer = buffer;
    gain.gain.value = levels[event]??.55;
    if(group!=='reaction')source.playbackRate.value=[1,1.025,.982,1.014][(takes.get('weight')||0)%4];
    takes.set('weight',(takes.get('weight')||0)+1);
    source.connect(gain).connect(soundBus);
    source.onended = () => {
      if (effects.get(group) === voice) effects.delete(group);
      source.disconnect();
      gain.disconnect();
    };
    effects.set(group, voice);
    source.start(context.currentTime + .005, offset, length);

    if (event === 'catch' && chain > 0 && chain % 3 === 0) duck(length, .76);
    if (event === 'win' || event === 'finish') duck(length, .69);
  }

  function play(event, chain = 0) {
    if (!context || !sound || !visible()) return;
    const time = performance.now();
    if (event === 'move') {
      if (time - lastMove < 80) return;
      lastMove = time;
    }
    const clip = audio.cues[selectClip(event, chain)];
    if (!clip) return;
    const group = event === 'move' || event==='cast' ? 'movement' : ['menu','door','sail','chest','paper'].includes(event)?'navigation':'reaction';
    const origin = scene;
    const request = {};
    pendingEffects.set(group, request);

    if (bank) {
      trigger(group, event, clip, bank, chain);
    } else {
      prepareBank().then(buffer => {
        if (buffer && pendingEffects.get(group) === request && origin === scene &&
            visible() && sound && performance.now() - time < 240) {
          trigger(group, event, clip, buffer, chain);
        }
      });
    }
  }

  const icons = {
    music: '<path d="M9 17V6l11-2v11M9 9l11-2"/><ellipse cx="6" cy="17.5" rx="3" ry="2.5" fill="currentColor"/><ellipse cx="17" cy="15.5" rx="3" ry="2.5" fill="currentColor"/>',
    sound: '<path d="M3 9h4l5-4v14l-5-4H3zm13-1q4 4 0 8m3-11q7 7 0 14"/>'
  };
  const label = (name, on) => (on ? '关闭' : '打开') + (name === 'music' ? '音乐' : '音效');
  function button(name, on) {
    const title = label(name, on);
    return '<button type="button" class="round-f" data-act="' + name + '" aria-label="' + title +
      '" title="' + title + '" aria-pressed="' + on + '"><svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">' +
      icons[name] + '</svg><span>' + title.slice(2) + '</span></button>';
  }
  function controls() {
    return '<div class="sound-pair">' + button('music', music) + button('sound', sound) + '</div>';
  }
  function toggle(button, prefs) {
    settings(prefs);
    unlock();
    const key = button.dataset.act, on = prefs[key];
    button.title = label(key, on);
    button.setAttribute('aria-label', button.title);
    button.setAttribute('aria-pressed', String(on));
    if (on && key === 'sound') play('preview');
  }
// One narrator speaks at a time. A late download cannot play over a new prompt.
  function hush(){
    ticket++;
    if (!speaker) return;
    stopVoice(speaker,.026);
    speaker=null;
    fade(musicBus.gain, music && visible() ? musicLevel:0, .16);
    fade(soundBus.gain, sound && visible() ? .82:0, .08);
  }
  function warm(bank,text){
    if(!speech || !context || !VOICES[bank]) return;
    const file=(VOICES[bank][text]?.[2]||bank)+'.mp3';
    if(recentBank && recentBank!==file) {
      bytes.delete(recentBank);
      buffers.delete(recentBank);
    }
    recentBank=file;
    return decode(file);
  }
  async function say(bank,text,rate,onStatus){
    hush();
    if(!speech||!visible())return;
    if(unavailable||!VOICES[bank]?.[text]){onStatus('unavailable');return}
    // A direct visit may precede the first permitted audio gesture. A waiting
    // context is not a missing recording and must not give away the word.
    if(!context){onStatus('gesture');return}
    const key=ticket;
    const waiting=()=>context.state==='suspended'||context.state==='interrupted';
    onStatus(waiting()?'gesture':'loading');
    const wait=setTimeout(()=>{if(key===ticket&&!speaker)onStatus(waiting()?'gesture':'unavailable')},3200);
    // With a cached bank, decoding may finish before the phone resumes Web Audio.
    const running=context.state==='running'?null:context.resume().catch(()=>{});
    const [buf]=await Promise.all([warm(bank,text),running]);
    clearTimeout(wait);
    if(key!==ticket||!visible())return;
    if(!buf||context.state!=='running'){onStatus(buf&&waiting()?'gesture':'unavailable');return}
    const source=context.createBufferSource(),gain=context.createGain();
    const [start,duration]=VOICES[bank][text];
    source.buffer=buf;
    source.playbackRate.value=rate;
    source.connect(gain).connect(speechBus);
    const time=context.currentTime+.022;
    fade(musicBus.gain,music ? .085 : 0,.028);
    fade(soundBus.gain,sound ? .32 : 0,.025);
    speaker={source,gain};
    source.onended=()=>{
      source.disconnect();
      gain.disconnect();
      if(key!==ticket)return;
      speaker=null;
      fade(musicBus.gain,music&&visible()?musicLevel:0,.24);
      fade(soundBus.gain,sound&&visible() ? .82 : 0,.11);
      onStatus('idle');
    };
    source.start(time,start,duration);
    onStatus('playing');
  }

  function instrument(fn,q,b,k){
    if(context&&sound&&visible())fn(q,b,k,context,soundBus);
  }
  return { say, hush, warm, instrument, setScene, settings, controls, toggle, play, unlock };
})();
