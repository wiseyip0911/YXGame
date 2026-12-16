(() => {
  'use strict';

  const names = ['橘尾鱼', '月帆鱼', '圆泡鱼'],
    art = ['fish-swimmer', 'fish-moon', 'fish-puff'];
  function school(seed, index) {
    const r = FishMath.rng(seed + Math.imul(index + 1, 2654435761) >>> 0),
      order = r.shuffle([0, 1, 2]);
    return order.map((kind, row) => ({
      kind,
      row,
      phase: r.int(0, 628) / 100,
      speed: r.int(15, 25),
      drift: r.int(0, 628) / 100
    }));
  }
  function place(f, w, h, ms, still) {
    // Leave room for fingertip padding between neighboring tracks, including at peak bob.
    const bob = Math.min(3, h * .009);
    const width = Math.max(76, Math.min(161, w * .365, h * .48));
    const height = Math.max(48, Math.min(width * .66, h * .275, h * .31 - 2 * bob - 11));
    const side = width * .5 + 9,
      amp = Math.max(0, w / 2 - side),
      a = f.phase + (still ? 0 : ms / 1000 * f.speed / Math.max(24, amp));
    const x = w / 2 + Math.sin(a) * amp * .91;
    const y = h * (.19 + .31 * f.row) + Math.sin(f.drift + (still ? 0 : ms / 1400)) * bob;
    return {
      x,
      y,
      w: width,
      h: height,
      dir: Math.cos(a) >= 0 ? 1 : -1
    };
  }
  function hit(locs, x, y) {
    return locs.findIndex(p => Math.abs(x - p.x) <= p.w / 2 + 5 && Math.abs(y - p.y) <= p.h / 2 + 5);
  }
  globalThis.FishMotion = {
    names,
    art,
    school,
    place,
    hit
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = globalThis.FishMotion;
})();
