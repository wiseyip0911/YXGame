window.HarborEffects = (() => {
  'use strict';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const cheers = { buoy:'停准啦！', reef:'好手艺！', dock:'到港啦！', radio:'发送成功！' };
  const art = { success:'art/bay-cheer.webp', retry:'art/bay-retry.webp' };
  for (const src of [...Object.values(art), 'art/target-flag.webp', 'art/quest-wood.webp', 'art/silk-win.webp', 'art/silk-retry.webp']) {
    const img = new Image();
    img.src = src;
    img.decode?.().catch(() => {});
  }

  function spray(host, x, y, style, count, size) {
    if (!host || reduced.matches) return;
    const group = document.createElement('div');
    group.setAttribute('aria-hidden', 'true');
    group.className = 'star-spray ' + style;
    group.style.left = x + 'px';
    group.style.top = y + 'px';
    for (let i = 0; i < count; i++) {
      const bit = document.createElement('i');
      const angle = (i + .12) * Math.PI * 2 / count;
      const distance = size * (.72 + (i * 7 % 13) / 25);
      bit.style.setProperty('--dx', Math.round(distance * Math.cos(angle)) + 'px');
      bit.style.setProperty('--dy', Math.round(distance * Math.sin(angle) * .76 - size * (style === 'reward' ? .02 : .18)) + 'px');
      bit.style.setProperty('--spin', ((i % 2 ? -1 : 1) * (45 + i * 21 % 130)) + 'deg');
      bit.style.setProperty('--delay', (i % 4) * .026 + 's');
      group.appendChild(bit);
    }
    group.onanimationend = e => { if (e.target === group) group.remove(); };
    host.appendChild(group);
  }

  return {spray};
})();
