(() => {
  'use strict';

  const modes = {
    fish: {
      name: '口算渔湾',
      art: 'fish-cove',
      verb: '撒网',
      theme: 'gold'
    },
    buoy: {
      name: '浮标航线',
      art: 'bay-buoy',
      verb: '下锚',
      theme: 'blue'
    },
    reef: {
      name: '珊瑚工坊',
      art: 'bay-reef',
      verb: '让珊瑚开花',
      theme: 'green'
    },
    dock: {
      name: '双船码头',
      art: 'bay-dock',
      verb: '发船',
      theme: 'orange'
    },
    radio: {
      name: '鲸歌电台',
      art: 'bay-radio',
      verb: '发报',
      theme: 'indigo'
    },
    clock: {name:'潮汐时钟', art:'bay-clock', verb:'校时', theme:'blue'},
    shop: {name:'贝壳商店', art:'bay-shop', verb:'结账', theme:'orange'},
    craft: {name:'航海拼式', art:'bay-craft', verb:'检查', theme:'green'},
    compass: {name:'海图罗盘', art:'bay-compass', verb:'定位', theme:'indigo'},
    pearl: {name:'珍珠研究所', art:'bay-pearl', verb:'检查', theme:'gold'}
  };
  const names = {
    add: '加法口算',
    sub: '减法口算',
    mul: '乘法口算',
    div: '除法口算',
    marks: '数轴定位',
    hop: '数轴上的移动',
    units: '长度单位换算',
    decimal: '小数定位',
    fraction: '分数与单位长度',
    percent: '百分数与数轴',
    signed: '跨零移动',
    plant: '计数与组形',
    rows: '矩形阵列',
    mirror: '轴对称',
    area: '面积与方格',
    fence: '面积和周长',
    patch: '整体的几分之几',
    views: '从两面看立体',
    volume: '体积与两面视图',
    split: '整体与部分',
    difference: '两数的差',
    times: '倍数关系',
    move: '逆推调运',
    share: '分数所对应的量',
    equation: '用等量关系分配',
    ratio: '按比分配',
    arrival: '调运后的比',
    tally: '分类计数与制图',
    scale: '图例与刻度',
    mean: '平均数与均衡线',
    trend: '比较相邻变化',
    compare: '复式条形图',
    circle: '扇形图转条形图',
    whole: '从一部分推回整体',
    hour:'整点与时针', minute:'认读分针', span:'推算结束时刻', reverse:'倒推出发时刻',
    convert:'时和分换算', daytime:'跨午与跨夜计时',
    coin:'钱币组合', change:'按金额找零', bundle:'单价与数量', bill:'合计多件商品',
    price:'反推单价', saving:'满减条件', discount:'折扣和实付',
    bond:'数的分合', sign:'补全运算符', factor:'积与因数', precedence:'混合运算顺序',
    group:'括号改变顺序', equiv:'分数等值变形', reduce:'约成最简分数',
    locate:'行列与位置', path:'按方向移动', shift:'图形平移', rotate:'绕中心旋转',
    vector:'带刻度的数对', mapscale:'图上距离和实际距离',
    repeat:'重复图案', step:'等差数列', missing:'交错数列',
    multiple:'倍数筛选', common:'公因数与公倍数', chance:'按可能性配色'
  };
  // Each cell is an age/tier-specific rotation of skills. Four stations cover the entire pool.
  const plans = {
    buoy: [['marks hop', 'marks hop', 'hop marks'], ['marks hop', 'hop marks', 'marks hop units'], ['marks hop', 'units marks hop', 'units hop fraction'], ['marks units', 'decimal units hop', 'decimal fraction units'], ['decimal fraction', 'fraction decimal units', 'fraction decimal hop'], ['decimal fraction', 'percent fraction signed', 'signed percent fraction']],
    reef: [['plant', 'plant mirror', 'plant mirror'], ['plant rows', 'rows mirror', 'rows mirror plant'], ['rows mirror', 'area mirror rows', 'fence area mirror'], ['area mirror', 'fence area mirror', 'fence patch mirror'], ['patch area mirror', 'views patch fence', 'volume fence patch views'], ['views patch fence', 'volume patch views', 'volume fence views patch']],
    dock: [['split', 'split difference', 'difference split'], ['split difference', 'times difference', 'times difference split'], ['difference times', 'times move difference', 'move times difference'], ['times difference', 'move times difference', 'move times'], ['share times', 'equation share move', 'equation share move'], ['ratio share', 'ratio arrival share', 'arrival ratio equation share']],
    radio: [['tally', 'tally', 'tally'], ['tally', 'tally scale', 'scale tally'], ['tally scale', 'scale tally', 'scale tally'], ['scale tally', 'mean scale', 'compare mean scale'], ['mean scale', 'trend mean compare', 'compare trend mean'], ['trend circle mean', 'circle trend mean', 'whole trend circle mean']]
  };
  Object.assign(plans,{
    clock:[
      ['hour','hour minute','minute hour'],
      ['minute hour','minute span','span minute reverse'],
      ['span minute','convert span minute','reverse span convert'],
      ['convert span','reverse span convert','daytime reverse convert'],
      ['span reverse','daytime reverse convert','reverse daytime span'],
      ['reverse convert','daytime span reverse','daytime reverse convert span']
    ],
    shop:[
      ['coin','coin change','change coin'],
      ['coin change','bundle coin','change bundle bill'],
      ['bundle change','price bundle bill','bill price change'],
      ['bill bundle','price change bill','saving price bill'],
      ['price bill','saving bill change','saving price change'],
      ['saving change','discount price saving','discount saving price bill']
    ],
    craft:[
      ['bond','bond sign','sign bond'],
      ['bond sign','factor sign','sign factor bond'],
      ['sign factor','precedence factor sign','precedence sign factor'],
      ['factor precedence','group precedence sign','group sign precedence'],
      ['group precedence','equiv group reduce','reduce equiv group precedence'],
      ['equiv reduce','group reduce equiv','precedence group equiv reduce']
    ],
    compass:[
      ['locate','locate path','path locate'],
      ['locate path','path locate','shift path locate'],
      ['path locate','shift locate path','shift path locate'],
      ['shift path','vector shift locate','rotate shift vector'],
      ['vector shift','rotate vector shift','rotate path vector shift'],
      ['rotate vector','mapscale vector rotate','mapscale rotate shift vector']
    ],
    pearl:[
      ['repeat','repeat step','step repeat'],
      ['step repeat','repeat step','missing step repeat'],
      ['step repeat','missing step','missing step repeat'],
      ['missing step','multiple missing step','multiple missing step'],
      ['multiple missing','common multiple step','common missing chance'],
      ['common multiple','chance common missing','chance common multiple missing']
    ]
  });
  const handlers = {};
  function skills(mode, g, d) {
    return plans[mode][g - 1][d].split(' ');
  }
  function courseOK(mode, g, d) {
    return Object.hasOwn(plans, mode) && Number.isInteger(g) && g >= 1 && g <= 6 && Number.isInteger(d) && d >= 0 && d <= 2;
  }
  function randSeed() {
    return globalThis.crypto?.getRandomValues ? crypto.getRandomValues(new Uint32Array(1))[0] : Math.floor(Math.random() * 4294967296);
  }
  function task(mode, g, d, id, seed) {
    const generated = handlers[mode].make(id, g, d, FishMath.rng(seed));
    return Object.assign(generated, {
      mode,
      id,
      g,
      d,
      seed
    });
  }
  function deck(mode, g, d, seed, practice = [], avoid = [], firstVisit = false) {
    if (!courseOK(mode, g, d)) throw Error('无效的航线');
    const available = skills(mode, g, d);
    const selected = [...new Set(practice)].filter(id => available.includes(id));
    const pool = selected.length ? selected : available;
    const n = selected.length ? Math.max(2, selected.length) : 4;
    const r = FishMath.rng(seed),
      ids = [],
      used = new Set(avoid),
      result = [];
    while (ids.length < n) {
      const loop = r.shuffle(pool);
      if (!ids.length && firstVisit && !selected.length) {
        const first = loop.indexOf(available[0]);
        [loop[0], loop[first]] = [loop[first], loop[0]];
      } else if (loop.length > 1 && loop[0] === ids.at(-1)) {
        [loop[0], loop[1]] = [loop[1], loop[0]];
      }
      ids.push(...loop);
    }
    for (const id of ids.slice(0, n)) {
      let entry, key;
      for (let tries = 0; tries < 64; tries++) {
        entry = [id, Math.floor(r.next() * 4294967296)];
        key = task(mode, g, d, ...entry).key;
        if (!used.has(key)) break;
      }
      used.add(key);
      result.push(entry);
    }
    return result;
  }
  function gcd(a, b) {
    return b ? gcd(b, a % b) : Math.abs(a);
  }
  function frac(n, d) {
    const f = gcd(n, d);
    return n % d === 0 ? String(n / d) : n / f + '/' + d / f;
  }
  function num(n) {
    return String(Math.round(n * 1000) / 1000).replace('-', '−');
  }
  function limit(x, min, max) {
    return Math.min(max, Math.max(min, x));
  }
  const ok = text => ({
    ok: true,
    code: 'ok',
    text
  });
  const fail = (code, text) => ({
    ok: false,
    code,
    text
  });
  const fruit = ['橘尾鱼', '月帆鱼', '圆泡鱼'];
  const fishArt = ['fish-swimmer', 'fish-moon', 'fish-puff'];
  function img(art, alt = '', cls = '') {
    return '<img class="' + cls + '" draggable="false" src="art/' + art + '.webp" alt="' + alt + '">';
  }
  function keyButton(action, value, label, attrs = '') {
    return '<button type="button" data-b="' + action + '" data-val="' + value + '" ' + attrs + '>' + label + '</button>';
  }
  function scaleTicks(n, labelAt) {
    return Array.from({
      length: n + 1
    }, (_, i) => {
      const label = labelAt(i);
      return '<i class="axis-tick ' + (label !== '' ? 'labelled' : '') + '" style="left:' + i / n * 100 + '%">' + (label !== '' ? '<b>' + label + '</b>' : '') + '</i>';
    }).join('');
  }
  function signature(skill, ...parameters) {
    return skill + ':' + parameters.join(',');
  }
  globalThis.Bay = {
    modes,
    names,
    handlers,
    skills,
    courseOK,
    randSeed,
    task,
    deck,
    frac,
    num,
    limit,
    ok,
    fail,
    fruit,
    fishArt,
    img,
    keyButton,
    scaleTicks,
    signature
  };
})();
