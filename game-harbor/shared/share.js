(() => {
  'use strict';
  const icon = '<svg width="22" height="22" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M3 20c1-7 3-12 11-13V2l9 9-9 9v-5c-5 0-8 1-11 5Z"/></svg>';
  const enable = button => {
    const holder=button.querySelector('.tool-icon')||button;
    if(!holder.querySelector('svg'))holder.insertAdjacentHTML('afterbegin',icon);
    button.hidden=false;
  };
  for(const item of document.querySelectorAll('[data-share]'))enable(item);

  function target(button) {
    const base=location.pathname.replace(/index\.html$/,'');
    const subject=base.split('/')[1];
    const known=window.HarborTime?.labels?.[subject];
    // Completed math receipts can be re-opened after a refresh, without a new
    // start event. Only look up the mode, never forward the raw hash.
    const receipt=subject==='math' && /^#(?:isle|fish)\//.test(location.hash) ?
      (location.hash.startsWith('#fish/')?'fish':location.hash.split('/')[3]) : '';
    const selected=button.dataset.share==='game' ? window.PlayActivity?.context()?.mode||receipt : '';
    const mode=known && selected && Object.hasOwn(known,selected) ? selected : '';
    const game=mode||document.querySelector('main[data-game]')?.dataset.game||'';
    const canonical=document.querySelector('link[rel=canonical]');
    const origin=canonical?new URL(canonical.href).origin:location.origin;
    const path=game?'/'+subject+'/'+game+'.html':base;
    const url=new URL(path,origin);
    url.searchParams.set('utm_source','share');
    const qr=new URL(url);
    qr.searchParams.set('utm_source','qr');
    const key=game?subject+'-'+game:subject||'home';
    const name=mode?known[mode]:document.querySelector('main[data-game] h1')?.textContent||known?.['']||(subject==='games'?'找游戏':'研象科学园');
    const title=mode?'一起玩「'+name+'」｜研象科学园 · '+known['']:document.querySelector('meta[property="og:title"]').content;
    // Serve the artwork from this host even when the canonical host differs.
    return {title,name,game,path,url:url.href,qr:qr.href,cover:'/covers/'+key+'.jpg'};
  }

  function show(button) {
    if(document.getElementById('island-share')||window.PlayTime?.locked)return;
    const info=target(button);
    const data={title:info.title,url:info.url};
    const host=document.createElement('div');
    host.id='island-share';
    const shadow=host.attachShadow({mode:'open'});
    // A separate dialog tree lets English settings and native pause dialogs
    // keep their focus, sound state and Escape handlers while sharing.
    shadow.innerHTML=`<link rel="stylesheet" href="/shared/share.css">
    <dialog id="send-card" aria-labelledby="send-title">
      <div class="send-main">
        <button class="close" type="button" aria-label="关闭分享">×</button>
        <h2 id="send-title">邀请朋友一起玩</h2>
        <div class="paper"><img id="poster" alt="" hidden><p>正在画邀请卡…</p></div>
        <div class="actions">
          <button type="button" class="native" hidden>发给朋友</button>
          <button type="button" class="copy">复制链接</button>
          <a class="save" hidden>保存图片</a>
        </div>
        <input type="text" readonly aria-label="游戏链接" hidden>
        <p class="notice" role="status" aria-live="polite"></p>
      </div>
    </dialog>`;
    const $=sel=>shadow.querySelector(sel);
    const panel=$('dialog'),field=$('input'),notice=$('.notice'),img=$('img'),save=$('.save');
    const canNative=$('.native');
    field.value=data.url;
    img.alt=info.name+'邀请卡与游戏二维码';
    try{
      if(typeof navigator.share==='function'&&(!navigator.canShare||navigator.canShare(data)))canNative.hidden=false;
    }catch{}
    const close=()=>{if(panel.close)panel.close();else host.remove()};
    panel.addEventListener('close',()=>{host.remove();if(button.isConnected)button.focus({preventScroll:true})});
    $('.close').onclick=close;
    panel.addEventListener('click',e=>{if(e.target===panel)close()});
    shadow.addEventListener('keydown',e=>e.stopPropagation());
    canNative.onclick=async()=>{
      try{await navigator.share(data)}
      catch(e){
        if(e.name!=='AbortError'){
          canNative.hidden=true;
          notice.textContent='复制链接或保存邀请卡，就能发给朋友。';
        }
      }
    };
    field.onclick=()=>field.select();
    $('.copy').onclick=async()=>{
      try{
        await navigator.clipboard.writeText(data.url);
        field.hidden=true;notice.textContent='链接已复制，去发给朋友吧！';
      }catch{
        field.hidden=false;field.focus();field.select();
        notice.textContent='长按选中的链接，选择复制。';
      }
    };
    save.onclick=()=>{notice.textContent='也可以长按上图保存邀请卡。'};
    document.body.append(host);
    if(panel.showModal)panel.showModal();else panel.setAttribute('open','');
    import('./poster.js').then(module=>module.default(info)).then(async src=>{
      if(!host.isConnected)return;
      img.src=src;
      await img.decode();
      img.hidden=false; $('.paper p').remove();
      save.href=src;save.download=info.name+'-邀请卡.jpg';save.hidden=false;
      if(!notice.textContent)notice.textContent='长按图片保存，朋友扫码就能玩。';
    }).catch(()=>{
      $('.paper').hidden=true;
      if(!notice.textContent)notice.textContent='图片暂时没加载出来，可以分享链接。';
    });
  }

  document.addEventListener('click',event=>{
    const button=event.target.closest?.('[data-share]');
    if(!button)return;
    event.preventDefault();event.stopPropagation();
    show(button);
  },true);
  window.GameShare=Object.freeze({enable});
  document.dispatchEvent(new Event('harbor-share-ready'));
})();
