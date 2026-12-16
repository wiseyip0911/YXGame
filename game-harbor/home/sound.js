(() => {
  'use strict';
  const bank = window.HarborSoundData;
  const main = document.querySelector('main');
  if (!main || !bank?.music) return;
  const key='harbor_mix_v3';
  const button=document.createElement('button');
  button.id='sound-toggle';
  button.type='button';
  button.setAttribute('aria-label','声音设置');
  button.setAttribute('aria-haspopup','dialog');
  button.setAttribute('aria-controls','sound-settings');
  button.innerHTML=`<span class="tool-icon" aria-hidden="true"><svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" fill="none">
    <path d="M10 17V6l10-3v11M10 9l10-3"/><ellipse fill="currentColor" cx="6.5" cy="17.5" rx="3.5" ry="2.8"/><ellipse fill="currentColor" cx="16.5" cy="14.5" rx="3.5" ry="2.8"/>
    <path class="mix-slash" d="M3 3l18 18" stroke="#ff9366" stroke-width="3"/>
  </svg></span>声音`;
  main.append(button);
  const panel=document.createElement('dialog');
  panel.id='sound-settings';
  panel.setAttribute('aria-labelledby','sound-title');
  const row=(id,name)=>`<div class="mix-row">
    <div><label for="mix-${id}">${name}</label><output for="mix-${id}"></output>
      <button type="button" role="switch" aria-label="${name}" data-mix="${id}"><span></span></button>
    </div>
    <input type="range" min="0" max="100" name="${id}Volume" id="mix-${id}">
  </div>`;
  panel.innerHTML=`<div class="mix-header"><h2 id="sound-title">声音设置</h2>
    <button type="button" data-mix="close" aria-label="关闭" autofocus>
      <svg viewBox="0 0 20 20" width="17" height="17" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" aria-hidden="true"><path d="m4 4 12 12M16 4 4 16"/></svg>
    </button>
  </div>
  <div class="mix-body">
    ${row('music','背景音乐')}${row('sound','动作音效')}
    <div class="mix-listen"><label for="sound-track">试听曲目</label>
      <select id="sound-track"></select>
      <button type="button" data-mix="preview">试听配乐</button>
      <button type="button" data-mix="effect">试听音效</button>
    </div>
    <div class="mix-info" role="status"></div>
    <a href="/sound/credits.html" target="_blank" rel="noopener">配乐 Scott Buckley · CC BY 4.0 · 署名 ↗</a>
  </div>`;
  document.body.append(panel);
  const find=s=>panel.querySelector(s);
  const preview=find('[data-mix=preview]'),tracks=find('select');
  const fallback={harbor:'海港启航',current:'乘风破浪',quiet:'珊瑚漫游'};
  for(const [id,track] of Object.entries(bank.music)){
    if (track?.file) tracks.add(new Option(track.title || track.name || fallback[id] || '航海曲 '+(tracks.length+1),id));
  }
  let stored=true;
  const read=()=>{
    let data;
    try{data=JSON.parse(localStorage.getItem(key));stored=true}catch{stored=false}
    const level=(n,v)=>Number.isFinite(n)?Math.min(100,Math.max(0,Math.round(n))):v;
    return {music:data?.music!==false,sound:data?.sound!==false,
      musicVolume:level(data?.musicVolume,70),soundVolume:level(data?.soundVolume,80)};
  };
  let mix=read(),audio,voice,gain,loading,effects,oneShot,fxGain,sample=0,request=0;
  const effect=find('[data-mix="effect"]');
  const examples=['cast','pearl','camera','catch-1','flip','switch','streak','bubble','rope','chest','finish'];
  function stopSample(){
    request++;oneShot?.stop();oneShot=null;fxGain=null;
  }
  async function audition(){
    stopSample();
    const job=request;
    try{
      audio ||= new (window.AudioContext || window.webkitAudioContext)();
      await audio.resume();
      effects ||= fetch('/sound/'+bank.bank).then(r=>r.arrayBuffer()).then(b=>audio.decodeAudioData(b));
      const buffer=await effects;
      if(job!==request||!panel.open||document.hidden||!mix.sound)return;
      const [offset,length]=bank.cues[examples[sample++%examples.length]];
      const src=oneShot=audio.createBufferSource(),bus=fxGain=audio.createGain();
      bus.gain.value=.62*mix.soundVolume/100;
      src.buffer=buffer;src.connect(bus).connect(audio.destination);
      src.onended=()=>{src.disconnect();bus.disconnect();if(oneShot===src)oneShot=fxGain=null};
      src.start(0,offset,length);
    }catch{effects=null;message('音效暂时无法播放，请再试一次')}
  }
  function message(text) {
    find('.mix-info').textContent=text || (stored?'三个科目共用本机的声音设置':'浏览器无法保存声音设置');
  }
  function stop(){
    loading?.abort();loading=null;
    if(voice){
      voice.onended=null;
      voice.stop();
      voice.disconnect();
      gain.disconnect();
      voice=gain=null;
    }
    preview.textContent='试听配乐';
    preview.setAttribute('aria-pressed','false');
    message();
  }
  function paint(){
    for(const id of ['music','sound']){
      const control=find('[data-mix="'+id+'"]'),level=mix[id+'Volume'];
      control.setAttribute('aria-checked',String(mix[id]));
      const slider=find('#mix-'+id);
      slider.value=level;
      slider.setAttribute('aria-valuetext',level+'%');
      slider.style.setProperty('--mix-percent',level+'%');
      control.previousElementSibling.value=level+'%';
    }
    button.classList.toggle('mix-muted',!(mix.music&&mix.musicVolume || mix.sound&&mix.soundVolume));
    preview.disabled=!tracks.length || !mix.music || mix.musicVolume===0;
    if (preview.disabled) stop();
    effect.disabled=!mix.sound||!mix.soundVolume;
    if(effect.disabled)stopSample();
    if(fxGain)fxGain.gain.setTargetAtTime(.62*mix.soundVolume/100,audio.currentTime,.018);
    if (gain) gain.gain.setTargetAtTime(.49*mix.musicVolume/100,audio.currentTime,.02);
    message();
  }
  function save(){
    try{localStorage.setItem(key,JSON.stringify(mix));stored=true}catch{stored=false}
    paint();
  }
  async function listen(){
    if(loading || voice){stop();return}
    const job=loading=new AbortController();
    preview.textContent='取消加载';
    preview.setAttribute('aria-pressed','true');
    try{
      // Resume in the button gesture, before waiting for the selected track.
      audio ||= new (window.AudioContext || window.webkitAudioContext)();
      await audio.resume();
      const track=bank.music[tracks.value];
      const result=await fetch('/sound/'+track.file,{signal:job.signal});
      if(!result.ok)throw Error();
      const buffer=await audio.decodeAudioData(await result.arrayBuffer());
      if(job!==loading || !panel.open || document.hidden)return;
      loading=null;
      voice=audio.createBufferSource();gain=audio.createGain();
      gain.gain.value=.49*mix.musicVolume/100;
      voice.buffer=buffer;
      voice.connect(gain).connect(audio.destination);
      voice.onended=stop;
      voice.start(0,0,Math.min(buffer.duration,track.seconds || buffer.duration));
      preview.textContent='停止试听';
    }catch{
      if(job.signal.aborted)return;
      stop();message('这首曲子暂时无法播放，换一首试试');
    }
  }
  panel.addEventListener('input',e=>{
    const input=e.target;
    if(input.type!=='range')return;
    mix[input.name]=Number(input.value);
    save();
  });
  panel.addEventListener('click',e=>{
    const act=e.target.closest('[data-mix]')?.dataset.mix;
    if(act==='close')panel.close();
    if(act==='preview')listen();
    if(act==='effect')audition();
    if(act==='music'||act==='sound'){mix[act]=!mix[act];save()}
  });
  tracks.addEventListener('change',stop);
  button.addEventListener('click',()=>{
    mix=read();
    paint();
    panel.showModal();
  });
  function silence(){stop();stopSample()}
  panel.addEventListener('close',silence);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)silence()});
  window.addEventListener('pagehide',silence);
  function refresh(){mix=read();paint()}
  window.addEventListener('storage',e=>{if(!e.key || e.key===key)refresh()});
  window.addEventListener('pageshow',refresh);
  paint();
})();
