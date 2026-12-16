(() => {
  'use strict';
  if (!window.MathRecords || location.origin !== MathRecords.site || window !== top ||
      location.hash !== '#import-math') return;
  const {oldSite,shelves,restore} = MathRecords;
  const box = document.createElement('div');
  box.hidden = true;
  document.body.append(box);
  const frame = document.createElement('iframe');
  frame.hidden = true;
  frame.referrerPolicy = 'no-referrer';
  frame.src = oldSite+'/legacy.html';
  let requested = false, finished = false;
  function finish() {
    if (finished) return;
    finished = true;
    clearTimeout(timer);
    window.removeEventListener('message',receive);
    box.remove();
    if (location.hash === '#import-math') history.replaceState(history.state,'',location.pathname+location.search);
  }
  async function receive(e) {
    if (e.origin !== oldSite || e.source !== frame.contentWindow) return;
    if (!requested && e.data === 'math-ready-v1') {
      requested = true;
      e.source.postMessage('math-read-v1',oldSite);
    } else if (requested && e.data?.type === 'math-copy-v1') {
      window.removeEventListener('message',receive);
      try {
        const docs = await shelvesReady;
        if (!finished) restore(docs,e.data.payload);
      } finally { finish(); }
    }
  }
  // The static subject chooser remains usable during slow or blocked transfers.
  // Revisiting the old URL retries the copy and never removes old-site saves.
  const timer = setTimeout(finish,6500);
  const shelvesReady = shelves(box);
  window.addEventListener('message',receive);
  frame.onerror = finish;
  box.append(frame);
})();
