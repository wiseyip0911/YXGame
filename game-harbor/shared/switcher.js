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

  function inPause(panel) {
    if (!panel || panel.querySelector('[data-hub-switch]')) return;
    // Keep the link within the math pause panel's first/last button focus loop.
    panel.insertBefore(template.cloneNode(true), panel.querySelector('.pause-links'));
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
    inPause(root.querySelector('.pause-card'));
  }
  const children = {childList:true};
  new MutationObserver(updateScreen).observe(root, children);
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
