// The four subjects redraw their own screens. Observe the screen roots only,
// so animation frames, moving fish and drag gestures need no extra work.
(() => {
  'use strict';
  const root = document.querySelector('#game, #app');
  if (!root) return;
  const template = document.createElement('a');
  template.setAttribute('href', '../');
  template.setAttribute('data-hub-switch', '');
  template.title='返回研象科学园换科目';
  template.innerHTML = '<img src="../shared/explorer.png" width="28" height="28" alt="" draggable="false">换科目';

  function share(game, label=false) {
    const button=document.createElement('button');
    button.type='button';
    button.className='island-send';
    button.dataset.share=game?'game':'subject';
    button.title=game?'分享这个游戏':'分享这个科目';
    button.setAttribute('aria-label',button.title);
    button.setAttribute('aria-haspopup','dialog');
    if(label)button.textContent='分享';
    window.GameShare.enable(button);
    return button;
  }
  function inPause(panel) {
    if (!panel || panel.querySelector('[data-hub-switch]')) return;
    // Keep the link within the math pause panel's first/last button focus loop.
    const link=template.cloneNode(true);
    if(!window.GameShare)return panel.insertBefore(link,panel.querySelector('.pause-links'));
    const row=document.createElement('div');
    row.className='island-pair';
    row.append(link,share(true,true));
    panel.insertBefore(row, panel.querySelector('.pause-links'));
  }
  function updateScreen() {
    const header = root.querySelector('.start-shell:not(.result-shell) > header, .bay-catalog > header, :scope.home > header, :scope.menu > header');
    if (header && !header.querySelector('[data-hub-switch]')) {
      const link = template.cloneNode(true);
      const brand = header.querySelector('.brand');
      if (brand) {
        brand.replaceWith(link);
      } else {
        header.prepend(link);
        // English has three audio controls. Keep its grade visible in the banner.
        const banner = root.querySelector(':scope.menu > .banner');
        if (banner) {
          const grade = document.createElement('strong');
          grade.textContent = header.querySelector('b').textContent;
          header.querySelector('b').remove();
          banner.append(grade);
        }
      }
    }
    if(window.GameShare){
      // Only the subject home, pauses and end screens get share controls.
      // Moving fish, draggable pieces and answer rows keep the whole board.
      if(header && (root.matches('.home') || header.closest('.start-shell')) && !header.querySelector('[data-share]')){
        header.insertBefore(share(false),header.lastElementChild);
      }
      const finish=root.querySelector('.station-results .arrival-content, .result-shell > header, :scope.result > .outro')
        || (root.matches('.cb-end') && root);
      if(finish&&!finish.querySelector('[data-share]')){
        const button=share(true,finish.matches('.arrival-content,.cb-end'));
        if(finish.matches('header'))finish.insertBefore(button,finish.lastElementChild);
        else finish.append(button);
      }
    }
    inPause(root.querySelector('.pause-card'));
  }
  const children = {childList:true};
  new MutationObserver(updateScreen).observe(root, children);
  document.addEventListener('harbor-share-ready',updateScreen,{once:true});
  updateScreen();

  // English mounts its pause dialog on body and rebuilds it on audio changes.
  if (root.getAttribute('aria-label') === '潮汐英语港') {
    let dialog;
    const updateDialog = () => {
      if (dialog?.querySelector('[data-act="restart"]')) inPause(dialog);
    };
    const controls = new MutationObserver(updateDialog);
    new MutationObserver(() => {
      controls.disconnect();
      dialog = document.querySelector('body > dialog');
      if (dialog) {
        controls.observe(dialog, children);
        updateDialog();
      }
    }).observe(document.body, children);
  }
})();
