(() => {
  'use strict';
  if (!window.MathRecords || location.origin !== MathRecords.oldSite || parent !== top) return;
  const {site,shelves,collect} = MathRecords;
  if (window === parent) return location.replace(site+'/#import-math');
  // The target origin is fixed, independent of incoming messages or referrers.
  // An untrusted embedder never receives even the list of available save keys.
  function receive(e) {
    if (e.source !== parent || e.origin !== site || e.data !== 'math-read-v1') return;
    window.removeEventListener('message',receive);
    shelves().then(docs => {
      parent.postMessage({type:'math-copy-v1',payload:JSON.stringify(collect(docs))},site);
    });
  }
  window.addEventListener('message',receive);
  parent.postMessage('math-ready-v1',site);
})();
