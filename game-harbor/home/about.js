(()=>{
  'use strict';
  // Paint the artwork without waiting for scripts. Only expose the text on failure.
  const mark=document.querySelector('main h1 img');
  if(mark){
    if(mark.complete)mark.hidden=!mark.naturalWidth;
    else mark.addEventListener('error',()=>{mark.hidden=true},{once:true});
  }
  const trigger=document.getElementById('about-toggle');
  const panel=document.getElementById('about-panel');
  function open(){
    if(panel.open||document.querySelector('dialog[open]'))return;
    panel.showModal();
    panel.scrollTop=0;
  }
  function fromLink(){if(location.hash==='#about')open()}
  trigger.addEventListener('click',open);
  panel.addEventListener('close',()=>{
    if(location.hash==='#about')history.replaceState(history.state,'',location.pathname+location.search);
    trigger.focus({preventScroll:true});
  });
  window.addEventListener('hashchange',fromLink);
  fromLink();
})();
