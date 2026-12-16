/* 潮汐游乐港 · 英语词库
 * 每档 14 组，每组 6 个新词。连字符是可点选的拼写块，不是音标或分音节符号。
 * 只有图意足够清楚时才提供插图，抽象词保留中文线索。
 */
(() => {
  'use strict';
  const words = [];
  function pack(g, d, groups) {
    for (const [topic, items] of Object.entries(groups)) {
      for (const item of items.split(' ')) {
        const [pattern, zh, pic = ''] = item.split('/');
        const chunks = pattern.split('-');
        words.push({w: chunks.join(''), zh, pic, g, d, topic, chunks});
      }
    }
  }

  pack(1, 0, {
    动物: 'c-a-t/猫/🐈 d-o-g/狗/🐕 p-i-g/猪/🐖 f-o-x/狐狸/🦊 h-e-n/母鸡/🐔 b-a-t/蝙蝠/🦇',
    校园: 'p-e-n/钢笔/🖊️ b-a-g/包/🎒 b-oo-k/书/📕 b-e-ll/铃铛/🔔 m-a-p/地图/🗺️ p-i-n/图钉/📌',
    日常: 'c-u-p/杯子/🥤 h-a-t/帽子/👒 b-e-d/床/🛏️ k-ey/钥匙/🔑 b-u-s/公交车/🚌 c-ar/汽车/🚗',
    自然: 's-u-n/太阳/☀️ m-oo-n/月亮/🌙 st-ar/星星/⭐ t-r-ee/树/🌳 r-ai-n/雨/🌧️ l-ea-f/树叶/🍃'
  });
  pack(1, 1, {
    动物: 'd-u-ck/鸭子/🦆 f-r-o-g/青蛙/🐸 f-i-sh/鱼/🐟 c-ow/奶牛/🐄 g-oa-t/山羊/🐐 b-ee/蜜蜂/🐝',
    颜色: 'r-e-d/红色/🔴 b-l-ue/蓝色/🔵 p-i-n-k/粉色/💕 g-r-ee-n/绿色/🟢 b-l-a-ck/黑色/⚫ b-r-ow-n/棕色/🟤',
    身体: 'e-ye/眼睛/👁️ ea-r/耳朵/👂 n-o-se/鼻子/👃 h-a-n-d/手/✋ l-e-g/腿/🦵 f-oo-t/脚/🦶',
    水果: 'ap-ple/苹果/🍎 gr-a-pe/葡萄/🍇 p-ea-ch/桃子/🍑 p-ear/梨/🍐 le-mon/柠檬/🍋 me-lon/甜瓜/🍈'
  });
  pack(1, 2, {
    玩乐: 'b-a-ll/球/⚽ d-o-ll/玩偶/🪆 k-i-te/风筝/🪁 d-r-u-m/鼓/🥁 b-i-ke/自行车/🚲 b-oa-t/小船/⛵',
    食物: 'e-gg/鸡蛋/🥚 c-a-ke/蛋糕/🍰 m-i-l-k/牛奶/🥛 r-i-ce/米饭/🍚 b-r-ea-d/面包/🍞 p-ie/馅饼/🥧',
    穿戴: 's-o-ck-s/袜子/🧦 sh-oe/鞋子/👟 c-a-p/鸭舌帽/🧢 c-oa-t/大衣/🧥 r-i-ng/戒指/💍 dr-e-ss/连衣裙/👗',
    动作: 'r-u-n/跑/🏃 w-al-k/走路/🚶 s-w-i-m/游泳/🏊 s-i-ng/唱歌/🎤 cl-a-p/拍手/👏 sl-ee-p/睡觉/😴'
  });

  pack(2, 0, {
    动物: 'r-a-bb-it/兔子/🐇 h-or-se/马/🐎 t-i-ger/老虎/🐅 l-i-on/狮子/🦁 b-ear/熊/🐻 p-an-da/熊猫/🐼',
    校园: 'p-a-ge/书页/📄 ch-air/椅子/🪑 ru-l-er/直尺/📏 pen-c-il/铅笔/✏️ cl-o-ck/时钟/🕒 d-oor/门/🚪',
    食物: 'c-or-n/玉米/🌽 m-ea-t/肉/🍖 j-ui-ce/果汁/🧃 s-ou-p/汤/🍲 ch-ee-se/奶酪/🧀 piz-za/披萨/🍕',
    人物: 'm-o-m/妈妈/👩 d-a-d/爸爸/👨 ba-by/婴儿/👶 b-oy/男孩/👦 g-ir-l/女孩/👧 fam-i-ly/一家人/👪'
  });
  pack(2, 1, {
    自然: 's-ea/海/🌊 c-l-ou-d/云/☁️ s-n-ow/雪/❄️ r-o-ck/岩石/🪨 gr-a-ss/草/🌱 fl-ow-er/花/🌼',
    地点: 'h-o-me/家/🏠 sch-oo-l/学校/🏫 p-ar-k/公园/🏞️ z-oo/动物园/🦒 f-ar-m/农场/🚜 sh-o-p/商店/🏪',
    日常: 'br-u-sh/画笔/🖌️ s-oa-p/肥皂/🧼 w-a-tch/手表/⌚ sh-ir-t/衬衫/👔 sh-or-t-s/短裤/🩳 gl-a-ss-es/眼镜/👓',
    动作: 'j-u-m-p/跳/🦘 d-a-n-ce/跳舞/💃 d-r-aw/画画/🎨 c-oo-k/做饭/🍳 p-l-ay/玩耍/🧸 s-m-i-le/微笑/😊'
  });
  pack(2, 2, {
    动物: 't-ur-tle/龟/🐢 m-on-k-ey/猴子/🐒 m-ou-se/老鼠/🐁 s-n-a-ke/蛇/🐍 b-ir-d/鸟/🐦 sh-ar-k/鲨鱼/🦈',
    交通: 't-r-ai-n/火车/🚆 t-r-u-ck/卡车/🚚 p-l-a-ne/飞机/✈️ sh-i-p/轮船/🚢 t-a-x-i/出租车/🚕 sub-w-ay/地铁/🚇',
    食物: 's-a-l-ad/沙拉/🥗 n-oo-dle-s/面条/🍜 h-on-ey/蜂蜜/🍯 c-oo-k-ie/曲奇饼/🍪 c-an-d-y/糖果/🍬 w-a-t-er/水/💧',
    天气: 'h-o-t/炎热的/🥵 c-o-l-d/寒冷的/🥶 w-i-nd-y/有风的/🌬️ s-u-nn-y/晴朗的/🌞 s-t-or-m/暴风雨/⛈️ f-o-g/雾/🌫️'
  });

  pack(3, 0, {
    身体: 'h-ea-d/头 f-a-ce/脸/🙂 h-air/头发 t-ee-th/牙齿/🦷 ar-m/手臂/💪 m-ou-th/嘴巴/👄',
    食物: 'ba-na-na/香蕉/🍌 or-a-nge/橙子/🍊 man-g-o/芒果/🥭 ch-e-rr-y/樱桃/🍒 c-ar-rot/胡萝卜/🥕 to-ma-to/番茄/🍅',
    校园: 'm-u-sic/音乐/🎵 m-a-th/数学/🧮 ar-t/美术 sp-or-t/运动 cl-a-ss/班级 t-e-st/测验/📝',
    日常: 't-a-ble/桌子 ph-o-ne/电话/☎️ l-a-mp/台灯/💡 f-or-k/餐叉 sp-oo-n/勺子/🥄 pl-a-te/盘子/🍽️'
  });
  pack(3, 1, {
    时间: 'm-or-n-ing/早上/🌅 n-oo-n/中午/🕛 n-igh-t/夜晚/🌃 d-ay/一天 w-ee-k/一周 y-ear/年',
    地点: 'h-ou-se/房子/🏡 g-ar-d-en/花园 b-ea-ch/海滩/🏖️ p-oo-l/泳池 l-a-ke/湖泊 r-i-v-er/河流',
    校园: 't-ea-ch-er/老师/🧑‍🏫 st-u-d-ent/学生/🧑‍🎓 fr-ie-n-d/朋友/👫 cl-ass-r-oom/教室 cr-ay-on/蜡笔/🖍️ ch-al-k/粉笔',
    运动: 't-e-nn-is/网球/🎾 s-o-cc-er/足球 sk-i/滑雪/🎿 s-k-a-te/滑冰/⛸️ r-i-de/骑车 r-a-ce/赛跑/🏁'
  });
  pack(3, 2, {
    穿戴: 'sw-ea-t-er/毛衣 j-a-ck-et/夹克 s-c-ar-f/围巾/🧣 b-oo-t-s/靴子/👢 j-ea-n-s/牛仔裤/👖 gl-o-ve-s/手套/🧤',
    动物: 'el-e-ph-an-t/大象/🐘 d-ol-ph-in/海豚/🐬 wh-a-le/鲸/🐋 r-oo-st-er/公鸡/🐓 p-en-gu-in/企鹅/🐧 z-e-br-a/斑马/🦓',
    动作: 'l-i-st-en/听/🎧 c-a-rr-y/搬运 c-l-ea-n/打扫/🧹 w-a-sh/洗 d-r-i-nk/喝 ea-t/吃',
    位置: 't-o-p/顶部 b-o-tt-om/底部 f-r-o-nt/前面 b-a-ck/背面 in-s-i-de/里面 out-s-i-de/外面'
  });

  pack(4, 0, {
    季节: 'spr-i-ng/春天/🌸 s-u-mm-er/夏天/🏝️ au-tu-mn/秋天/🍂 w-in-t-er/冬天/⛄ dr-y/干燥的 w-e-t/潮湿的',
    房屋: 'b-ed-room/卧室 k-it-ch-en/厨房 b-ath-room/浴室/🛁 w-in-d-ow/窗户/🪟 w-a-ll/墙 fl-oor/地板',
    职业: 'd-oc-t-or/医生/🧑‍⚕️ n-ur-se/护士 f-arm-er/农民/🧑‍🌾 p-i-lot/飞行员/🧑‍✈️ dr-iv-er/司机 s-ing-er/歌手/🧑‍🎤',
    运动: 'base-b-all/棒球/⚾ bad-min-ton/羽毛球/🏸 v-oll-ey-ball/排球/🏐 b-as-ket-ball/篮球/🏀 h-o-ck-ey/冰球/🏒 s-urf-ing/冲浪/🏄'
  });
  pack(4, 1, {
    时间: 'to-d-ay/今天 to-n-igh-t/今晚 yes-t-er-day/昨天 to-m-o-rr-ow/明天 w-eek-end/周末 h-ol-i-day/假日',
    地点: 'm-ar-k-et/市场 c-in-e-ma/电影院/🎦 l-i-br-ar-y/图书馆/📚 st-a-tion/车站/🚉 h-os-pi-tal/医院/🏥 h-o-t-el/旅馆/🏨',
    感受: 'h-a-pp-y/开心的/😄 s-a-d/难过的/😢 a-ng-r-y/生气的/😠 sc-are-d/害怕的/😨 t-ir-ed/疲倦的/🥱 h-u-ng-ry/饥饿的',
    校园: 'sci-en-ce/科学/🔬 h-is-t-or-y/历史 r-ea-d-ing/阅读 dr-aw-ing/绘画 wr-it-ing/写作 home-w-or-k/家庭作业'
  });
  pack(4, 2, {
    自然: 'm-ou-n-t-ain/高山/⛰️ f-or-e-st/森林 i-s-l-an-d/岛屿 w-a-ter-f-all/瀑布 v-a-ll-ey/山谷 v-ol-c-a-no/火山/🌋',
    动作: 'c-a-tch/接住 th-r-ow/投掷 k-i-ck/踢 c-l-i-mb/攀爬/🧗 p-u-sh/推 p-u-ll/拉',
    职业: 'f-ire-f-igh-t-er/消防员/🧑‍🚒 d-en-t-i-st/牙医 ar-t-i-st/艺术家/🧑‍🎨 wr-i-t-er/作家 v-e-t/兽医 d-an-c-er/舞者',
    食物: 'p-o-t-a-to/土豆/🥔 cu-cu-m-b-er/黄瓜/🥒 m-u-sh-r-oom/蘑菇/🍄 o-n-i-o-n/洋葱/🧅 c-a-bb-a-ge/卷心菜/🥬 p-u-m-p-k-in/南瓜/🎃'
  });

  pack(5, 0, {
    方位: 'n-or-th/北方 ea-st/东方 s-ou-th/南方 w-e-st/西方 a-cr-o-ss/横过 b-e-h-ind/在后面',
    感受: 'ex-c-it-ed/兴奋的 n-er-v-ous/紧张的 w-or-r-ied/担心的 b-ore-d/无聊的 pr-ou-d/自豪的 sur-pr-is-ed/惊讶的/😮',
    旅行: 't-i-ck-et/票/🎫 p-ass-p-ort/护照 s-ui-t-case/行李箱/🧳 c-am-er-a/相机/📷 br-i-dge/桥/🌉 r-oa-d/道路/🛣️',
    学习: 'sp-ea-k/说话 a-sk/询问 an-sw-er/回答 st-u-d-y/学习 pr-ac-t-ice/练习 dis-c-u-ss/讨论'
  });
  pack(5, 1, {
    地点: 'mu-se-um/博物馆 res-tau-rant/餐馆 su-per-mar-k-et/超市 f-ac-t-or-y/工厂/🏭 th-e-a-t-er/剧院/🎭 b-ook-st-ore/书店',
    自然: 's-un-l-igh-t/阳光 sh-a-d-ow/影子 r-ai-n-b-ow/彩虹/🌈 th-u-nd-er/雷声 l-igh-t-n-ing/闪电/⚡ ear-th-qu-a-ke/地震',
    频率: 'al-w-ay-s/总是 u-su-al-ly/通常 of-t-en/经常 s-ome-t-ime-s/有时 n-ev-er/从不 s-el-d-om/很少',
    职业: 'sci-en-tist/科学家/🧑‍🔬 en-g-in-eer/工程师 as-tro-nau-t/宇航员/🧑‍🚀 re-p-or-t-er/记者 m-u-si-cian/音乐家 c-oa-ch/教练'
  });
  pack(5, 2, {
    比较: 't-a-ll-er/更高的 s-m-a-ll-er/更小的 h-ea-v-i-er/更重的 f-a-st-er/更快的 b-e-tt-er/更好的 w-or-se/更差的',
    自然: 'p-l-a-n-et/行星/🪐 ear-th/地球/🌏 s-t-r-ea-m/小溪 f-ie-l-d/田地/🌾 wh-ea-t/小麦 s-a-n-d/沙子',
    动作: 'b-o-rr-ow/借入 r-e-t-ur-n/归还 ch-oo-se/选择 d-e-c-i-d-e/决定 in-v-i-te/邀请 p-r-e-p-are/准备',
    学习: 'n-o-te-b-oo-k/笔记本/📓 d-ic-tion-ar-y/词典 l-e-ss-on/一节课 qu-e-s-tion/问题 s-en-t-en-ce/句子 s-u-b-j-e-ct/学科'
  });

  pack(6, 0, {
    运动: 'w-i-nn-er/获胜者 p-l-ay-er/选手 g-a-me/比赛 sc-ore/得分 m-e-d-al/奖牌/🏅 t-ea-m/队伍',
    时间: 'p-a-st/过去 f-u-t-ure/将来 a-g-o/多久以前 b-e-f-ore/在此之前 a-f-t-er/在此之后 l-a-t-er/稍后',
    品质: 'p-o-l-i-te/有礼貌的 qu-i-e-t/安静的 c-are-f-ul/细心的 b-r-a-ve/勇敢的 h-o-n-e-st/诚实的 k-i-n-d/友善的',
    地理: 'v-i-ll-a-ge/村庄 c-i-t-y/城市 c-ou-n-tr-y/国家 t-ow-n/小镇 c-a-p-i-tal/首都 p-o-p-u-la-tion/人口'
  });
  pack(6, 1, {
    环保: 'e-n-er-g-y/能源 en-v-i-ron-m-ent/环境 p-o-ll-u-tion/污染 r-u-bb-i-sh/垃圾 re-c-y-c-le/回收利用/♻️ pr-o-t-e-ct/保护',
    表达: 're-m-em-b-er/记住 f-or-g-e-t/忘记 ex-p-l-ai-n/解释 a-g-r-ee/同意 im-p-r-o-ve/改进 b-e-l-ie-ve/相信',
    健康: 'f-e-v-er/发烧/🤒 c-ou-gh/咳嗽 h-ea-d-a-che/头痛 m-ed-i-c-i-ne/药物/💊 st-o-m-ach-a-che/胃痛 t-oo-th-a-che/牙痛',
    描述: 's-a-me/相同的 d-i-ff-er-en-t/不同的 d-i-ff-i-cult/困难的 ea-s-y/容易的 u-se-f-u-l/有用的 im-p-or-t-ant/重要的'
  });
  pack(6, 2, {
    科学: 'gr-a-v-i-t-y/重力 o-x-y-g-en/氧气 t-em-p-er-a-ture/温度/🌡️ s-p-a-ce/太空/🌌 m-a-tt-er/物质 ex-p-er-i-m-ent/实验/🧪',
    文化: 'g-e-og-r-a-phy/地理 l-an-gu-a-ge/语言 c-u-l-t-ure/文化 f-e-st-i-v-al/节日 tr-a-d-i-tion/传统 c-u-st-o-m/习俗',
    思考: 'ad-v-i-ce/忠告 s-u-cc-e-ss/成功 r-ea-s-o-n/原因 s-o-l-u-tion/解决办法 ex-a-m-p-le/例子 ch-a-n-ce/机会',
    表达: 'd-is-c-o-v-er/发现 de-s-cr-i-be/描述 s-u-gg-e-st/提建议 c-om-p-are/比较 c-on-t-i-n-ue/继续 un-d-er-st-a-nd/理解'
  });
  // 保留旧主题在每档的原始词序，后续主题依次追加。
  pack(1, 0, {
    小虫: 'a-n-t/蚂蚁/🐜 b-u-g/小虫 f-l-y/苍蝇/🪰 w-or-m/蠕虫/🪱 sn-ai-l/蜗牛/🐌 w-e-b/蛛网/🕸️',
    数数: 'o-n-e/一/1️⃣ t-w-o/二/2️⃣ th-r-ee/三/3️⃣ f-ou-r/四/4️⃣ f-i-ve/五/5️⃣ s-i-x/六/6️⃣',
    美食: 'j-a-m/果酱/🫙 h-a-m/火腿/🍖 b-u-n/小圆面包/🥯 n-u-t/坚果/🥜 t-ea/茶/🍵 i-c-e/冰/🧊',
    出行: 'j-e-t/喷气机/✈️ v-a-n/面包车/🚐 j-ee-p/吉普车/🚙 fl-a-g/旗子/🚩 st-o-p/停下/🛑 t-ur-n/转弯/↪️',
    小家: 'f-a-n/扇子/🪭 r-u-g/小地毯 l-i-d/盖子 b-o-x/箱子/📦 t-u-b/浴缸/🛁 b-i-n/垃圾桶/🗑️',
    小手: 't-a-p/轻点/👆 h-u-g/拥抱/🫂 d-i-g/挖/⛏️ c-u-t/剪/✂️ s-ew/缝/🪡 f-i-x/修理/🔧',
    动物园: 'r-a-t/大鼠/🐀 r-a-m/公羊/🐏 e-l-k/马鹿/🦌 a-p-e/猿/🦍 f-ur/毛皮 c-u-b/幼兽/🐻',
    海边: 'cr-a-b/螃蟹/🦀 n-e-t/网 h-oo-k/钩子/🪝 f-i-n/鱼鳍 b-ay/海湾/🏝️ w-a-ve/海浪/🌊',
    户外: 's-k-y/天空/🌤️ l-o-g/原木/🪵 h-u-t/小屋/🛖 h-i-ll/小山/⛰️ t-en-t/帐篷/⛺ m-u-d/泥巴',
    厨房: 'p-a-n/平底锅/🍳 p-o-t/煮锅/🍲 j-ar/玻璃罐 m-u-g/马克杯/☕ b-ow-l/碗/🥣 c-a-n/金属罐/🥫'
  });
  pack(1, 1, {
    小动物: 'p-u-p/小狗/🐶 k-i-tt-y/小猫/🐱 c-a-l-f/小牛/🐮 ch-i-ck/小鸡/🐥 l-a-mb/小羊/🐑 b-u-nn-y/小兔/🐰',
    数数: 's-e-v-en/七/7️⃣ e-igh-t/八/8️⃣ n-i-n-e/九/9️⃣ t-e-n/十/🔟 z-er-o/零/0️⃣ p-l-u-s/加/➕',
    天空: 'l-igh-t/光/💡 d-ar-k/黑暗的/🌑 a-ir/空气/🌬️ h-igh/高处/⬆️ w-ar-m/温暖的/☀️ c-oo-l/凉爽的/🍃',
    小手: 'th-u-mb/拇指/👍 p-a-l-m/手掌/🤚 f-i-s-t/拳头/✊ n-ai-l/指甲/💅 h-o-l-d/拿住 p-oi-n-t/指向/👉',
    物品: 'c-o-mb/梳子/🪮 r-o-p-e/绳子/🪢 l-o-ck/锁/🔒 c-oi-n/硬币/🪙 g-i-f-t/礼物/🎁 t-a-g/标签/🏷️',
    小花园: 'r-o-s-e/玫瑰/🌹 s-ee-d/种子/🌰 b-u-d/花苞/🌷 b-u-sh/灌木 r-oo-t/根 s-oi-l/土壤',
    玩具: 't-oy/玩具/🪀 b-l-o-ck/积木/🧱 wh-ee-l/车轮/🛞 s-l-e-d/雪橇/🛷 r-o-b-ot/机器人/🤖 t-e-dd-y/玩具熊/🐻',
    表情: 'c-r-y/哭/😢 g-r-i-n/咧嘴笑/😁 k-i-ss/亲吻/😘 w-i-n-k/眨眼/😉 n-o-d/点头/🙂 y-aw-n/打哈欠/🥱',
    小伙伴: 'k-i-ng/国王/🤴 qu-ee-n/女王/👸 f-air-y/仙女/🧚 e-l-f/小精灵/🧝 h-er-o/英雄/🦸 w-i-tch/女巫/🧙‍♀️',
    动物园: 'd-ee-r/鹿/🦌 w-o-l-f/狼/🐺 y-a-k/牦牛 s-ea-l/海豹/🦭 ow-l/猫头鹰/🦉 s-w-a-n/天鹅/🦢'
  });
  pack(1, 2, {
    颜色: 'wh-i-t-e/白色/⚪ y-e-ll-ow/黄色/🟡 p-ur-p-l-e/紫色/🟣 g-r-ay/灰色/🩶 g-o-l-d/金色/🟨 s-i-l-v-er/银色/🪙',
    食材: 'b-ea-n/豆子/🫘 p-ea/豌豆/🫛 s-a-l-t/盐/🧂 b-u-tt-er/黄油/🧈 b-ee-f/牛肉/🥩 p-or-k/猪肉/🐖',
    甜点: 'd-o-n-u-t/甜甜圈/🍩 m-i-n-t/薄荷/🌿 g-u-m/口香糖 j-e-ll-y/果冻/🍮 s-u-g-ar/白糖 m-u-ff-i-n/小松糕/🧁',
    学校: 'd-e-s-k/书桌 p-a-p-er/纸/📄 g-l-u-e/胶水 t-a-p-e/胶带 c-ar-d/卡片/🃏 s-t-a-m-p/邮票/📮',
    小动物: 'sh-ee-p/绵羊/🐑 p-u-pp-y/幼犬/🐶 k-i-tt-e-n/幼猫/🐱 p-i-g-l-et/小猪/🐷 p-o-n-y/小马/🐴 g-oo-s-e/鹅/🪿',
    小鸟: 'n-e-s-t/鸟巢/🪺 w-i-ng/翅膀/🪽 b-ea-k/鸟嘴/🐤 f-ea-th-er/羽毛/🪶 p-ar-r-o-t/鹦鹉/🦜 d-o-v-e/鸽子/🕊️',
    形状: 'h-ear-t/心形/❤️ s-qu-ar-e/正方形/🟦 c-ir-c-l-e/圆形/⭕ o-v-a-l/椭圆形 d-o-t/小圆点/🔘 l-i-n-e/线/➖',
    运动: 'h-o-p/单脚跳/🦘 j-o-g/慢跑 r-o-ll/滚动/🛞 s-p-i-n/旋转/🌀 s-k-i-p/跳绳 p-a-ss/传球/🏀',
    乐器: 'h-or-n/号/📯 f-l-u-t-e/长笛/🪈 p-i-a-n-o/钢琴/🎹 s-o-ng/歌曲/🎶 h-ar-p/竖琴 dr-u-m-st-i-ck/鼓槌',
    感觉: 's-o-f-t/柔软的/🧸 l-ou-d/大声的/🔊 s-w-ee-t/甜的/🍬 s-ou-r/酸的/🍋 s-a-l-t-y/咸的 s-p-i-c-y/辣的/🌶️'
  });
  pack(2, 0, {
    家庭: 'g-r-an-d-pa/爷爷/👴 g-r-an-d-ma/奶奶/👵 s-o-n/儿子/🧒 au-n-t/阿姨/👩‍🦰 u-n-cl-e/叔叔/👨‍🦱 p-e-t/宠物/🐾',
    小脸: 'ch-i-n/下巴 ch-ee-k/脸颊 l-i-p/嘴唇/👄 t-oo-th/一颗牙/🦷 b-ear-d/胡子/🧔 t-on-gue/舌头/👅',
    衣物: 'b-el-t/腰带 t-ie/领带/👔 v-e-st/背心/🦺 b-oo-t/长靴/👢 s-o-ck/一只袜子/🧦 s-k-ir-t/裙子',
    问候: 'h-e-ll-o/你好/👋 b-y-e/再见 y-e-s/是的/✅ n-o-pe/不/❌ th-an-k-s/谢谢/🙏 s-or-r-y/对不起/🙇',
    做动作: 's-i-t/坐 st-a-n-d/站立/🧍 b-en-d/弯腰/🙇‍♀️ l-if-t/举起/🏋️ r-e-st/休息/😌 c-r-aw-l/爬行/🐛',
    观察: 'l-oo-k/看/👀 h-ear/听见/👂 s-m-e-ll/闻/👃 t-a-st-e/尝/😋 f-ee-l/感受/🖐️ th-i-n-k/思考/🤔',
    游戏: 'h-i-de/藏起来/🫣 s-ee-k/寻找/🔍 f-in-d/找到/💡 w-i-n/获胜/🏆 l-o-se/输/😞 ch-ee-r/欢呼/📣',
    对比: 'b-i-g/大的/🐘 s-m-a-ll/小的/🐜 n-ew/新的/🆕 o-l-d/年老的/🧓 l-o-ng/长的/🚃 sh-or-t/短的',
    场所: 'y-ar-d/院子 m-a-ll/商场/🏬 b-an-k/银行/🏦 r-oo-m/房间 g-a-te/大门 h-a-ll/大厅',
    天空: 'gl-i-d-e/滑翔/🛩️ s-oa-r/高飞/🕊️ r-o-ck-et/火箭/🚀 b-a-ll-oon/气球/🎈 s-u-n-set/日落/🌇 s-u-n-rise/日出/🌅'
  });
  pack(2, 1, {
    色彩: 'p-o-st-er/海报/🖼️ i-n-k/墨水/🖋️ c-o-l-or/颜色/🌈 l-e-tt-er/字母/🔠 m-ar-k-er/记号笔/🖊️ er-a-s-er/橡皮',
    食物: 't-oa-s-t/烤面包片/🍞 b-a-c-on/培根/🥓 c-er-ea-l/麦片/🥣 p-a-n-cak-e/煎饼/🥞 w-a-ff-le/华夫饼/🧇 s-o-d-a/汽水/🥤',
    海边: 'sh-e-ll/贝壳/🐚 c-or-a-l/珊瑚/🪸 sh-or-e/岸边/🏖️ p-ear-l/珍珠/🦪 t-i-d-e/潮水 d-o-ck/码头/⚓',
    出行: 'c-ar-t/手推车/🛒 s-c-oo-t-er/滑板车/🛴 t-u-nn-el/隧道 t-r-a-ck/轨道/🛤️ p-a-th/小路 s-i-g-n/标志/🛑',
    宠物: 'l-ea-sh/牵绳 c-a-g-e/笼子 f-ee-d/喂食/🥕 t-ai-l/尾巴 p-aw/动物爪子/🐾 c-o-ll-ar/项圈',
    表情: 'l-augh/大笑/😆 sh-ou-t/喊叫/🗣️ g-i-gg-le/咯咯笑/🤭 f-r-ow-n/皱眉/☹️ b-l-u-sh/脸红/😳 s-t-ar-e/盯着看/👀',
    动动手: 'g-i-v-e/给/🤲 t-a-k-e/拿走 p-i-ck/摘/🍏 d-r-o-p/掉落/💧 sh-a-k-e/摇动/🫨 t-o-ss/抛',
    人物: 's-i-st-er/姐妹/👧 b-r-o-th-er/兄弟/👦 c-ous-i-n/表亲/🧒 m-o-th-er/母亲/👩‍🍼 f-a-th-er/父亲/👨‍🍼 tw-i-n-s/双胞胎/👯',
    海洋: 's-qu-i-d/鱿鱼/🦑 shr-i-m-p/虾/🦐 l-o-b-st-er/龙虾/🦞 o-c-t-o-pus/章鱼/🐙 st-ar-f-i-sh/海星 j-e-ll-y-fish/水母/🪼',
    快乐: 'f-u-n/乐趣/🥳 f-u-nn-y/好笑的/🤣 g-l-a-d/高兴的/😀 l-o-v-e/爱/❤️ l-i-k-e/喜欢/👍 e-n-j-oy/享受/😌'
  });
  pack(2, 2, {
    饮食: 'c-o-ff-ee/咖啡/☕ c-o-c-oa/可可/🍫 y-o-g-ur-t/酸奶 l-e-mon-a-d-e/柠檬水/🍋 c-o-l-a/可乐/🥤 s-m-oo-th-ie/果昔/🧋',
    水果: 'f-i-g/无花果 k-i-w-i/猕猴桃/🥝 l-i-m-e/青柠 c-o-c-o-nut/椰子/🥥 p-l-u-m/李子 b-er-r-y/浆果/🫐',
    自然: 's-t-o-n-e/石头/🪨 p-o-n-d/池塘 p-i-n-e/松树/🌲 c-l-i-ff/悬崖/⛰️ m-ea-d-ow/草地/🌿 w-oo-d/木头/🪵',
    动物园: 'g-ir-a-ff-e/长颈鹿/🦒 c-a-m-e-l/骆驼/🐪 d-on-k-ey/驴/🫏 g-or-i-ll-a/大猩猩/🦍 h-i-pp-o/河马/🦛 r-h-i-n-o/犀牛/🦏',
    宠物: 'h-a-m-st-er/仓鼠/🐹 g-o-ld-f-i-sh/金鱼/🐠 l-i-z-ar-d/蜥蜴/🦎 f-er-r-e-t/雪貂 b-u-d-g-ie/虎皮鹦鹉 c-o-ll-ie/牧羊犬/🐕',
    气候: 'f-r-o-s-t/霜 c-l-ou-d-y/多云的/🌥️ r-ai-n-y/下雨的/🌧️ s-n-ow-y/下雪的/🌨️ f-o-gg-y/有雾的/🌁 i-c-y/结冰的/🧊',
    衣物: 'p-o-ck-e-t/口袋/👝 b-u-tt-o-n/纽扣 z-i-pp-er/拉链/🤐 s-l-ee-v-e/袖子 un-i-f-or-m/制服/🥋 h-e-l-m-et/头盔/⛑️',
    感觉: 'th-ir-s-t-y/口渴的/🥛 s-l-ee-p-y/困倦的/😴 f-u-ll/饱的/😋 b-u-s-y/忙碌的/🐝 w-e-ll/健康的/🙂 s-i-ck/生病的/🤒',
    动作: 'kn-o-ck/敲门/🚪 o-p-e-n/打开/🔓 sh-u-t/关上/🔒 s-w-ee-p/扫/🧹 m-o-p/拖地 f-o-l-d/折叠',
    生日: 'p-ar-t-y/派对/🎉 c-a-n-d-le/蜡烛/🕯️ w-i-sh/愿望/🌠 b-ir-th-d-ay/生日/🎂 c-r-ow-n/王冠/👑 r-i-bb-o-n/丝带/🎀'
  });
  pack(3, 0, {
    数字: 'e-l-e-ven/十一 t-w-e-lve/十二 th-ir-t-ee-n/十三 f-our-t-ee-n/十四 f-i-f-teen/十五 s-i-x-teen/十六',
    交流: 'n-a-me/名字/🏷️ a-g-e/年龄/🎂 a-dd-re-ss/地址/✉️ n-u-mb-er/号码/🔢 pl-ea-s-e/请/🙏 w-el-c-o-me/欢迎/🤗',
    学习: 'w-or-d/单词 s-p-e-ll/拼写/🔤 c-ou-n-t/数数 l-ear-n/学会 t-ea-ch/教/🧑‍🏫 sh-ow/展示',
    水果: 'w-a-ter-me-lon/西瓜/🍉 pine-a-pp-le/菠萝/🍍 st-r-aw-ber-ry/草莓/🍓 b-l-ue-ber-ry/蓝莓/🫐 a-vo-ca-do/牛油果/🥑 pa-p-ay-a/木瓜',
    动作: 'c-o-m-e/来 l-ea-v-e/离开 v-i-s-it/拜访 m-ee-t/见面/🤝 b-r-i-ng/带来 s-e-n-d/发送/📨',
    生活: 'a-l-ar-m/闹钟/⏰ t-ow-e-l/毛巾 sh-ow-er/淋浴/🚿 t-oo-th-br-ush/牙刷/🪥 p-i-ll-ow/枕头 m-ir-r-or/镜子/🪞',
    服装: 'a-pr-o-n/围裙 p-an-t-s/裤子/👖 p-a-ja-mas/睡衣 b-l-ous-e/女式衬衫 s-u-i-t/西装/🤵 c-l-o-thes/衣服',
    小动物: 'b-u-tt-er-fly/蝴蝶/🦋 b-eet-l-e/甲虫/🪲 sp-i-d-er/蜘蛛/🕷️ mos-qu-i-t-o/蚊子/🦟 c-a-ter-pill-ar/毛毛虫/🐛 l-a-dy-b-u-g/瓢虫/🐞',
    日常用品: 'v-a-s-e/花瓶/🏺 sc-i-ss-or-s/剪刀/✂️ b-o-tt-le/瓶子/🍼 b-u-ck-et/水桶/🪣 s-i-n-k/水槽 u-m-br-e-ll-a/雨伞/☂️',
    身体动作: 'r-ai-s-e/抬起/🙋 s-t-r-e-tch/伸展/🤸 s-w-i-ng/挥动 st-o-m-p/跺脚/🦶 bl-i-n-k/眨眼睛 b-i-t-e/咬'
  });
  pack(3, 1, {
    时间表: 'm-i-n-u-te/分钟 s-ch-e-d-ule/日程 h-ou-r/小时/🕐 m-o-n-th/月 d-a-t-e/日期/📆 c-a-len-d-ar/日历/🗓️',
    作息: 'e-v-e-n-ing/傍晚/🌆 b-r-ea-k-fast/早餐/🥣 l-u-n-ch/午餐/🍱 d-i-nn-er/晚餐/🍽️ s-n-a-ck/点心/🍘 b-ed-t-i-me/就寝时间/🛌',
    数字: 's-e-ven-t-een/十七 e-igh-t-ee-n/十八 n-i-ne-t-een/十九 tw-e-n-t-y/二十 th-ir-t-y/三十 f-or-t-y/四十',
    房间: 'c-ar-p-e-t/地毯 d-r-e-ss-er/梳妆台 c-ur-t-ai-n/窗帘 s-o-f-a/沙发/🛋️ sh-e-l-f/架子 d-r-aw-er/抽屉',
    家务: 'h-e-l-p/帮忙 d-u-s-t/灰尘 l-au-n-dr-y/待洗衣物/🧺 t-i-d-y/整洁的 d-ir-t-y/脏的 m-e-ss/杂乱',
    人称: 'm-y-s-el-f/我自己 y-our-s-e-lf/你自己 h-i-s/他的 h-er/她的 m-i-n-e/我的 th-eir/他们的',
    身体: 'n-e-ck/脖子 sh-ou-l-d-er/肩膀 kn-ee/膝盖 e-l-b-ow/胳膊肘 f-i-ng-er/手指/☝️ t-o-e/脚趾',
    乐器: 'g-u-i-t-ar/吉他/🎸 v-i-o-l-in/小提琴/🎻 t-r-u-m-pet/小号/🎺 s-ax-o-ph-one/萨克斯管/🎷 a-cc-or-di-on/手风琴/🪗 c-o-n-c-ert/音乐会/🎼',
    行动: 'w-ai-t/等待/⏳ m-o-v-e/移动 s-t-ar-t/开始/▶️ f-i-n-i-sh/完成/✅ h-ur-r-y/赶快 s-t-ay/停留',
    物品: 'w-a-ll-e-t/钱包/👛 p-ur-s-e/手提包/👜 b-l-a-n-ket/毯子 t-ea-p-o-t/茶壶/🫖 b-a-sk-e-t/篮子 o-v-e-n/烤箱'
  });
  pack(3, 2, {
    校园: 'pl-ay-gr-ou-n-d/操场 l-o-ck-er/储物柜 b-oa-r-d/板子/📋 b-a-ck-p-a-ck/双肩包/🎒 bl-a-ck-b-oa-rd/黑板 c-o-m-p-u-ter/电脑/💻',
    方位: 'a-b-o-v-e/在上方/⬆️ b-e-l-ow/在下方/⬇️ b-e-s-i-de/在旁边 b-e-t-w-ee-n/在中间 n-ear/近的 f-ar/远的',
    数字: 'f-i-f-t-y/五十 s-i-x-t-y/六十 s-e-v-e-n-ty/七十 e-igh-t-y/八十 n-i-n-e-ty/九十 h-u-n-d-re-d/百/💯',
    购物: 'p-r-i-c-e/价格/🏷️ m-o-n-e-y/钱/💰 b-u-y/买/🛒 s-e-ll/卖 p-ay/付款/💳 ch-a-ng-e/零钱/🪙',
    描述: 'p-r-e-tt-y/漂亮的 c-u-t-e/可爱的/🥰 u-g-l-y/丑的 s-t-r-o-ng/强壮的/💪 w-ea-k/虚弱的 t-a-ll/高个的',
    自然: 'b-r-a-n-ch/树枝 b-ar-k/树皮 t-r-u-n-k/树干 s-ee-d-l-i-ng/幼苗/🌱 b-a-mb-oo/竹子/🎋 p-l-a-n-t/植物/🪴',
    日常行为: 'w-a-k-e/醒来/⏰ w-ear/穿着 s-c-r-u-b/擦洗 b-a-th-e/洗澡/🛀 p-a-ck/打包/📦 h-a-ng/悬挂',
    海湾: 'c-a-n-o-e/独木舟/🛶 s-ai-l/船帆/⛵ s-ai-l-or/水手 c-a-p-t-ai-n/船长 a-n-ch-or/锚/⚓ p-or-t/港口',
    动物园: 'k-oa-l-a/考拉/🐨 k-a-ng-ar-oo/袋鼠/🦘 p-ea-c-o-ck/孔雀/🦚 f-l-a-m-ing-o/火烈鸟/🦩 o-tt-er/水獭/🦦 l-e-o-p-ar-d/豹/🐆',
    运动比赛: 'f-ir-s-t/第一/🥇 s-e-c-on-d/第二/🥈 th-ir-d/第三/🥉 l-a-s-t/最后的 m-a-tch/球赛 g-oa-l/球门/🥅'
  });
  pack(4, 0, {
    课堂: 'gr-a-d-e/年级 cl-a-ss-mat-e/同学 p-u-p-il/小学生 qu-i-z/小测/📝 m-ar-k/分数 b-r-ea-k/课间休息',
    动作: 's-ay/说 t-a-l-k/谈话 c-a-ll/打电话/☎️ t-e-ll/告诉 ch-a-t/聊天/💬 wh-i-s-p-er/耳语/🤫',
    日常活动: 't-r-a-vel/旅行/🧳 dr-i-v-e/开车/🚗 p-l-a-n/计划 h-i-k-e/徒步旅行/🥾 c-a-m-p/露营/🏕️ c-o-ll-ec-t/收集',
    地点: 'air-p-or-t/机场/🛫 pl-a-z-a/广场 o-ff-i-ce/办公室/🏢 p-o-s-t/邮件/📮 s-t-r-eet/街道 c-r-o-ss-ing/人行横道/🚸',
    餐桌: 's-a-nd-w-ich/三明治/🥪 h-am-b-ur-g-er/汉堡包/🍔 s-au-s-a-ge/香肠/🌭 d-u-m-pl-ing/饺子/🥟 ch-i-ck-e-n/鸡肉/🍗 s-t-ea-k/牛排/🥩',
    问句: 'wh-a-t/什么 wh-e-n/何时 wh-er-e/在哪里 wh-o/谁 wh-y/为什么 h-ow/怎样',
    感受: 'sh-y/害羞的/☺️ r-ea-d-y/准备好的 l-a-z-y/懒惰的/🦥 l-u-ck-y/幸运的/🍀 f-i-n-e/很好 u-p-s-et/心烦的/😟',
    线条: 's-tr-ai-gh-t/直的 c-ur-v-e/曲线 a-ng-l-e/角度 r-ou-n-d/圆的 str-i-p-e/条纹 c-r-o-ss/十字/➕',
    大小: 'l-ar-g-e/很大的 l-i-tt-le/很小的 h-ea-v-y/重的/🏋️ th-i-n/薄的 th-i-ck/厚的 w-i-d-e/宽的',
    距离和速度: 'f-a-s-t/快的/🐆 s-l-ow/慢的/🐌 d-i-st-a-nce/距离 s-p-ee-d/速度/🏎️ a-h-ea-d/在前方/⬆️ a-l-o-ng/沿着'
  });
  pack(4, 1, {
    厨房: 'f-r-i-dge/冰箱 f-r-ee-z-er/冷冻柜 c-u-p-b-oard/橱柜 c-oo-k-er/炊具 k-e-tt-l-e/水壶 ch-op-st-i-ck-s/筷子/🥢',
    校园设施: 'f-l-a-g-pole/旗杆/🚩 g-y-m/体育馆 b-u-i-l-ding/大楼/🏢 s-t-a-g-e/舞台 c-an-t-ee-n/食堂/🍱 l-a-b/实验室/🧪',
    体育: 's-w-i-mm-ing/游泳运动/🏊 r-u-nn-i-ng/跑步/🏃 c-l-i-mb-ing/攀爬运动/🧗 b-i-k-i-ng/骑自行车/🚴 d-i-v-i-ng/潜水/🤿 f-i-sh-i-ng/钓鱼/🎣',
    衣物: 'r-ai-n-c-oat/雨衣 sw-im-s-u-it/泳装/🩱 t-r-ous-er-s/长裤/👖 sn-ea-k-er-s/运动鞋/👟 s-a-n-d-als/凉鞋/👡 sl-i-pp-er-s/拖鞋/🩴',
    商店: 'ch-ea-p/便宜的 e-x-pen-s-i-ve/昂贵的 c-o-s-t/花费 s-i-z-e/尺码 p-air/一双 d-o-ll-ar/美元/💵',
    天气: 'w-ea-th-er/天气/🌤️ r-ai-n-dr-op/雨滴/💧 ch-i-ll-y/凉飕飕的 c-l-ear/晴朗无云的 s-un-sh-i-ne/日照/☀️ b-r-ee-z-e/微风/🍃',
    行为: 'sh-ar-e/分享 f-or-g-i-ve/原谅 l-e-n-d/借出 t-r-u-s-t/信任 a-cc-e-p-t/接受 w-or-r-y/担心',
    健康: 'h-ea-l-th/健康 e-x-er-cis-e/锻炼 b-a-n-dag-e/绷带/🩹 p-ai-n/疼痛 h-ur-t/受伤/🤕 d-ie-t/饮食',
    小动物: 'h-e-dge-h-og/刺猬/🦔 s-qu-irr-e-l/松鼠/🐿️ r-a-cc-oo-n/浣熊/🦝 s-k-u-n-k/臭鼬/🦨 b-ea-v-er/河狸/🦫 b-a-dge-r/獾/🦡',
    电影: 'm-o-v-ie/电影/🎞️ a-c-t-or/男演员 a-c-t-re-ss/女演员/🎭 s-t-or-y/故事 c-ar-t-oo-n/动画片 s-c-r-ee-n/屏幕/📺'
  });
  pack(4, 2, {
    交通: 'm-o-tor-cy-c-le/摩托车/🏍️ m-i-n-i-b-us/小巴/🚐 r-ai-l-w-ay/铁路/🛤️ t-r-a-m/有轨电车/🚊 f-er-r-y/渡船/⛴️ h-e-li-cop-t-er/直升机/🚁',
    社会分工: 'b-a-k-er/面包师/🥐 b-u-i-l-d-er/建筑工/👷 ch-e-f/厨师/🧑‍🍳 w-ai-t-er/服务员 l-aw-y-er/律师 o-ff-i-c-er/警官/👮',
    烹饪: 'b-oi-l/煮沸 b-a-k-e/烘烤 f-r-y/油煎/🍳 p-ou-r/倒出/🫗 s-l-i-c-e/薄片 m-i-x/混合',
    房子: 's-t-air-s/楼梯 b-a-l-c-o-ny/阳台 g-ar-a-g-e/车库 a-tt-i-c/阁楼 r-oo-f/屋顶 b-a-s-e-m-ent/地下室',
    身体: 'l-u-ng/肺/🫁 b-r-ai-n/大脑/🧠 ch-e-s-t/胸部 s-t-o-m-a-ch/胃 s-k-i-n/皮肤 b-l-oo-d/血液/🩸',
    节庆: 'ce-le-br-a-t-e/庆祝/🎉 l-a-n-t-er-n/灯笼/🏮 f-ire-w-or-k-s/烟花/🎆 f-ea-s-t/宴席/🍽️ g-u-e-s-t-s/客人们/👥 p-ar-a-d-e/游行',
    昆虫: 'd-r-a-g-on-fly/蜻蜓 f-i-re-f-l-y/萤火虫 m-o-th/飞蛾 c-r-i-ck-e-t/蟋蟀/🦗 gr-a-ss-hop-p-er/蚱蜢 w-a-s-p/黄蜂',
    意愿: 'p-r-e-f-e-r/更喜欢 h-o-p-e/希望 n-ee-d/需要 w-a-n-t/想要 e-x-p-e-c-t/期待 pr-o-m-i-s-e/承诺',
    交通规则: 't-r-a-ff-i-c/交通/🚦 r-u-l-e/规则 s-i-g-n-a-l/信号/📶 s-a-f-e-t-y/安全 f-o-ll-ow/跟随 d-a-ng-er/危险/⚠️',
    时段: 'ear-l-y/早的 l-a-t-e/迟的 af-t-er-n-oo-n/下午 m-i-d-n-igh-t/午夜/🕛 d-aw-n/黎明/🌄 d-ai-l-y/每天的'
  });
  pack(5, 0, {
    购物: 'c-u-s-tom-er/顾客 sh-o-p-k-ee-per/店主 c-a-sh-ie-r/收银员 s-a-l-e/特卖/🏷️ or-d-er/订单/🧾 p-ay-m-en-t/付款额/💳',
    物品: 'k-ey-ch-ai-n/钥匙扣/🔑 s-u-n-gl-ass-es/太阳镜/🕶️ fl-a-sh-l-igh-t/手电筒/🔦 b-a-tt-er-y/电池/🔋 c-o-m-p-ass/指南针/🧭 h-a-n-d-bag/女士提包/👜',
    海边: 'h-ar-b-or/海港 s-and-c-a-st-le/沙堡 c-oa-s-t/海岸/🏝️ s-ea-g-u-ll/海鸥 s-ea-w-ee-d/海藻 l-igh-t-h-ous-e/灯塔',
    活动: 'j-u-gg-l-e/杂耍/🤹 p-i-c-ni-c/野餐/🧺 e-x-pl-or-e/探索/🔍 j-oi-n/参加 re-l-a-x/放松/🧘 p-er-f-or-m/表演/🎭',
    品质: 'fr-ie-n-d-ly/友好的/🤝 h-e-l-p-ful/乐于助人的 g-e-n-t-le/温柔的 p-at-ie-n-t/耐心的 c-l-e-v-er/聪明的/💡 ch-ee-r-f-ul/开朗的/😄',
    房子: 'a-p-ar-t-ment/公寓/🏘️ n-e-igh-b-or/邻居 f-e-n-ce/篱笆 ch-i-m-ne-y/烟囱 h-a-ll-w-ay/走廊 e-l-e-vat-or/电梯/🛗',
    学习工具: 't-ext-b-oo-k/课本/📗 f-o-l-d-er/文件夹/📁 c-l-i-p/夹子/📎 w-ork-b-oo-k/练习册 h-igh-l-igh-t-er/荧光笔 c-al-cu-l-a-tor/计算器',
    数与形: 't-r-i-an-gle/三角形/🔺 rect-a-ng-l-e/长方形 d-i-a-m-ond/菱形/🔷 c-en-ti-m-e-ter/厘米 m-e-t-er/米 k-i-lo-met-er/千米',
    动物世界: 'ch-eet-a-h/猎豹 b-u-ff-a-lo/水牛/🐃 w-a-l-r-us/海象 re-in-d-ee-r/驯鹿 o-s-tr-i-ch/鸵鸟 ea-g-l-e/鹰/🦅',
    相貌: 'c-ur-l-y/卷曲的 bl-o-n-d/金发的/👱 s-l-i-m/苗条的 h-an-d-s-ome/英俊的 b-ea-u-ti-ful/美丽的/🌹 f-re-ck-l-e/雀斑'
  });
  pack(5, 1, {
    社会分工: 'li-bra-r-i-a-n/图书管理员 g-ar-d-e-n-er/园丁/👨‍🌾 p-ai-n-t-er/画家/🧑‍🎨 c-on-du-c-t-or/指挥家 d-e-s-i-g-ner/设计师 t-ai-l-or/裁缝/🧵',
    出行: 'pl-a-t-f-or-m/站台/🚉 p-a-ss-e-ng-er/乘客 g-u-i-d-e/导游 e-n-t-r-a-nce/入口/🚪 e-x-i-t/出口 t-ou-r-i-st/游客/🧳',
    家乡: 'c-oun-try-s-i-de/乡下/🏡 d-i-str-i-c-t/地区 d-ow-n-t-ow-n/市中心 p-ea-c-e/和平/🕊️ s-ide-w-a-lk/人行道 h-igh-w-ay/公路/🛣️',
    小吃: 'm-ar-sh-m-all-ow/棉花糖 p-u-dd-i-ng/布丁/🍮 ch-o-co-la-t-e/巧克力/🍫 d-e-ss-er-t/甜品 p-o-p-c-orn/爆米花/🍿 b-is-c-u-it/小饼干/🍪',
    行为: 'a-ll-ow/允许 o-ff-er/主动提出 f-or-b-i-d/禁止 p-r-ai-s-e/表扬 p-u-n-i-sh/惩罚 w-ar-n/警告',
    交流: 'e-m-ai-l/电子邮件/📧 r-e-p-l-y/回复 m-e-ss-a-ge/消息/💬 n-o-t-i-ce/通知/📢 p-o-st-c-ar-d/明信片/🏞️ e-n-ve-l-op-e/信封/✉️',
    日历: 's-ea-s-o-n/季节 spr-ing-t-i-m-e/春日 v-a-c-a-tion/假期 a-nn-i-ver-sa-ry/纪念日/📆 w-ee-k-d-ay/工作日 p-er-i-o-d/时期',
    植物: 'or-ch-i-d/兰花 s-u-n-fl-ow-er/向日葵/🌻 w-ee-d/杂草 bl-o-ss-o-m/花朵 p-e-t-a-l/花瓣/🌸 s-t-e-m/茎',
    厨房: 'f-l-ou-r/面粉 d-ough/面团 ing-re-d-ie-n-t/配料 s-au-c-e/酱汁 v-i-n-e-gar/醋 p-e-pp-er/胡椒粉',
    时间: 'sh-or-t-l-y/不久 f-i-n-al-ly/终于 s-u-dd-e-n-ly/突然 r-ar-e-l-y/很少有 a-l-r-ea-d-y/已经 re-c-e-n-t-ly/最近'
  });
  pack(5, 2, {
    对比: 'sh-or-t-er/更短的 l-o-ng-er/更长的 c-o-l-d-er/更冷的 w-ar-m-er/更暖和的 s-t-r-o-ng-er/更强壮的 y-ou-ng-er/更年轻的',
    操作: 'p-r-e-ss/按下 str-ai-gh-t-e-n/弄直 d-i-v-i-d-e/分开 m-ea-s-ur-e/测量/📏 a-tt-a-ch/贴上 r-e-m-o-v-e/移除',
    感觉: 'u-n-ea-s-y/不安的 l-o-n-e-l-y/孤单的 c-on-f-u-s-ed/困惑的/😕 re-l-a-x-e-d/放松的 sh-o-ck-e-d/震惊的/😱 c-ur-i-ou-s/好奇的/🧐',
    地点: 'st-a-d-i-u-m/体育场/🏟️ a-qu-ar-i-u-m/水族馆/🐠 t-e-m-p-l-e/寺庙/🛕 p-a-l-a-c-e/宫殿 c-a-s-t-l-e/城堡/🏰 t-ow-er/高塔/🗼',
    职业: 'p-o-st-m-a-n/邮递员/📮 a-ss-i-s-t-ant/助手 s-e-cr-et-ar-y/秘书 a-cc-oun-t-an-t/会计 m-a-n-a-g-er/经理 m-e-ch-a-n-ic/修理工/🧑‍🔧',
    数与形: 'a-m-ou-n-t/总量 d-ou-b-l-e/两倍 t-r-i-p-l-e/三倍 h-a-l-f/一半 qu-ar-t-er/四分之一 p-er-c-e-n-t/百分之',
    环境: 'n-a-t-ur-a-l/天然的 w-a-s-t-e/浪费 s-a-v-e/节约 r-e-d-u-c-e/减少 p-l-a-st-i-c/塑料 g-l-a-ss/玻璃',
    体育比赛: 'c-o-m-p-e-te/竞争 t-our-n-a-ment/锦标赛 t-r-ai-n-ing/训练 p-r-i-z-e/奖品/🏅 ch-a-m-p-i-on/冠军/🏆 r-e-f-e-r-ee/裁判',
    语言: 'g-r-a-mm-a-r/语法 s-p-e-ll-ing/拼法 v-o-ca-bu-lary/词汇 m-ea-n-i-ng/含义 p-r-o-n-oun-ce/发音 p-ar-a-gr-a-ph/段落',
    创作: 'p-o-e-m/诗歌 n-o-v-e-l/小说/📘 c-o-m-i-c/漫画 au-th-or/作者/✒️ r-ea-d-er/读者/📖 t-i-t-l-e/标题'
  });
  pack(6, 0, {
    兴趣: 'h-o-bb-y/爱好 p-u-zz-l-e/拼图/🧩 m-o-d-e-l/模型 ph-o-to-gra-ph-y/摄影/📷 d-i-ar-y/日记/📔 ch-e-ss/国际象棋/♟️',
    交流: 'o-pin-i-o-n/意见 i-d-ea/想法/💡 f-a-c-t/事实 d-e-t-ai-l/细节 i-n-f-or-ma-tion/信息 t-o-p-i-c/话题',
    特征: 'c-o-mm-o-n/常见的 s-p-e-ci-al/特别的 p-o-p-u-lar/受欢迎的 u-n-u-su-al/不寻常的 m-o-d-er-n/现代的 tr-a-di-tion-a-l/传统的',
    相处: 'm-e-mb-er/成员 re-l-a-t-ive/亲戚 t-ee-n-a-ger/青少年 a-d-u-l-t/成年人 s-tr-a-ng-er/陌生人 p-ar-t-n-er/搭档',
    校园: 'c-l-u-b/社团 a-ss-i-g-n-ment/任务 r-e-p-or-t/报告 e-x-a-m/考试/📝 g-r-ou-p/小组 c-ou-r-s-e/课程',
    环境: 'j-u-ng-l-e/丛林 o-c-ea-n/海洋/🌊 c-on-ti-n-en-t/大洲/🌍 c-l-i-mat-e/气候 l-a-n-d/陆地 n-a-ture/大自然',
    参观: 'g-a-ll-er-y/美术馆 v-i-s-i-tor/参观者 e-x-h-i-bi-tion/展览 s-ou-v-e-nir/纪念品 st-a-t-u-e/雕像/🗿 ph-o-t-o-gr-aph/照片/🖼️',
    行动: 'a-tt-e-n-d/出席 p-r-o-vid-e/提供 i-n-tr-o-du-ce/介绍 m-a-n-a-ge/设法做到 c-r-ea-t-e/创造 i-n-c-lud-e/包括',
    医疗: 'a-mb-u-l-a-nce/救护车/🚑 cl-i-n-i-c/诊所/🏥 s-ur-g-e-on/外科医生 ch-e-ck/检查 c-ar-e/照顾 r-e-cov-er-y/康复',
    购物: 'sh-o-pp-er/购物者/🛍️ p-r-o-d-uct/产品 r-e-ce-i-pt/收据/🧾 dis-c-ou-n-t/折扣 qu-a-l-i-ty/质量 o-n-l-i-ne/在线的/💻'
  });
  pack(6, 1, {
    交通: 'tr-an-s-p-ort/交通运输 v-e-h-i-cl-e/车辆/🚘 r-ai-l-r-oa-d/铁路线 r-u-sh/急忙 a-cc-i-d-en-t/事故 j-ou-r-n-e-y/旅程',
    阅读: 'ar-t-i-c-l-e/文章 ch-a-p-t-er/章节 f-i-c-tion/小说类作品 ch-ar-a-c-t-er/角色 e-n-d-i-ng/结尾 b-e-g-i-nn-ing/开头',
    自然灾害: 'f-l-oo-d/洪水 d-r-ough-t/干旱 h-ur-r-i-ca-ne/飓风/🌀 t-y-ph-oo-n/台风 r-ai-n-f-a-ll/降雨量 s-m-o-k-e/烟',
    校园活动: 's-ur-v-ey/调查 in-t-er-v-ie-w/采访/🎤 a-c-t-i-vit-y/活动 s-p-ee-ch/演讲/📢 c-o-m-pet-i-tion/竞赛/🏆 p-er-for-m-an-ce/演出/🎭',
    社会: 's-er-v-i-c-e/服务 v-ol-un-t-eer/志愿者 c-o-mm-u-nit-y/社区 p-u-bl-i-c/公共的 l-o-c-a-l/本地的 ch-ar-i-t-y/慈善',
    探索: 'p-re-d-i-c-t/预测 s-ear-ch/搜寻 c-a-l-cu-l-ate/计算 s-a-m-pl-e/样本 o-b-s-er-v-e/观察/🔍 e-x-a-m-i-ne/仔细检查',
    品质: 'p-o-si-tive/积极的 n-e-ga-tive/消极的 w-i-s-e/明智的 i-n-d-e-pen-dent/独立的 a-c-t-i-ve/活跃的 c-o-n-f-i-dent/自信的',
    情绪: 'u-n-h-a-pp-y/不开心的/😞 p-l-ea-s-e-d/满意的/😀 g-r-a-t-e-ful/感激的/🙏 s-er-i-ou-s/严肃的 em-b-ar-ra-ss-ed/尴尬的/😳 c-a-l-m/冷静的/😌',
    生态: 'e-c-o-l-o-gy/生态学 b-a-l-a-n-ce/平衡/⚖️ s-y-st-e-m/系统 w-i-ld-life/野生生物 re-s-ou-r-c-e/资源 s-ur-v-i-v-e/生存',
    科技: 'i-n-t-er-n-et/互联网 w-e-b-site/网站/🌐 p-a-ss-w-or-d/密码/🔒 d-ow-n-l-oa-d/下载/⬇️ k-ey-b-oa-r-d/键盘/⌨️ s-o-ft-ware/软件/💽'
  });
  pack(6, 2, {
    自然科学: 'l-i-qu-i-d/液体/💧 s-o-l-i-d/固体/🧊 g-a-s/气体 f-o-r-c-e/力 e-lec-tr-i-ci-ty/电 m-a-g-n-e-t/磁铁/🧲',
    宇宙: 'g-a-l-a-x-y/星系 un-i-v-er-s-e/宇宙 s-a-tel-l-i-te/卫星/🛰️ c-o-m-e-t/彗星/☄️ s-o-l-ar/太阳的/☀️ t-e-le-sc-o-pe/望远镜/🔭',
    生物: 's-p-e-c-ie-s/物种 h-a-b-i-t-at/栖息地 i-n-s-e-c-t/昆虫 a-n-i-m-a-l/动物 m-a-m-m-a-l/哺乳动物 p-re-d-a-t-or/捕食者',
    地理: 'g-l-o-b-al/全球的 n-a-tion-a-l/全国的 r-e-g-i-o-n/区域 d-ir-e-c-tion/方向/🧭 b-o-r-d-e-r/边界 s-ur-f-a-c-e/表面',
    材料: 'c-o-t-t-o-n/棉花 w-oo-l/羊毛 s-ou-r-c-e/来源 m-a-t-er-i-al/原料 r-u-b-b-e-r/橡胶 m-e-t-a-l/金属',
    语言: 'n-a-t-i-v-e/母语的 t-r-an-s-la-te/翻译 ph-r-a-s-e/短语 a-cc-e-n-t/口音 s-p-e-a-k-er/说话者 d-i-a-l-o-gue/对话',
    推理: 'p-o-ss-i-bl-e/可能的 im-p-o-ss-i-ble/不可能的 e-x-a-c-t/精确的 c-or-r-e-c-t/正确的 w-r-o-n-g/错误的 c-e-r-t-ai-n/确定的',
    解决问题: 'a-r-r-a-ng-e/安排 or-g-a-n-i-ze/组织 s-o-l-v-e/解决 a-n-a-ly-z-e/分析 s-u-pp-or-t/支持 r-e-s-ear-ch/研究',
    学习能力: 'kn-ow-l-e-dge/知识 s-k-i-l-l/技能 p-r-o-g-re-ss/进步 a-b-i-l-i-ty/能力 e-x-p-er-ie-nce/经历 m-e-th-o-d/方法',
    人文: 's-o-c-ie-t-y/社会 re-li-g-i-o-n/宗教 a-n-c-ie-n-t/古代的 hi-st-or-i-c-al/历史的 d-o-c-u-m-ent/文件/📄 e-d-u-c-a-tion/教育/🎓'
  });
  globalThis.LEX = words;
})();
// Shore additions · tools/shore-lexicon.cjs
(()=>{for(const row of "1|0|小猫咪|me-ow|喵喵叫|\n1|0|小猫咪|pu-rr|猫发呼噜声|🐱\n1|0|小猫咪|n-ap|打盹|😴\n1|0|小猫咪|l-ap|膝上|\n1|0|小猫咪|r-ub|轻轻揉|\n1|0|小猫咪|p-at|轻轻拍|🫳\n1|0|尝一尝|s-oy|大豆|\n1|0|尝一尝|d-ip|蘸一蘸|\n1|0|尝一尝|y-um|好吃呀|😋\n1|0|尝一尝|s-ip|抿一口|\n1|0|尝一尝|yo-lk|蛋黄|\n1|0|尝一尝|oa-t|燕麦|🌾\n1|0|玩水|p-ad|软垫|\n1|0|玩水|m-at|垫子|\n1|0|玩水|r-ag|抹布|🧽\n1|0|玩水|su-ds|肥皂泡|🫧\n1|0|玩水|pl-ug|塞子|\n1|0|玩水|ho-se|浇水软管|\n1|0|看小脸|s-ob|抽泣|😢\n1|0|看小脸|m-ad|气坏了|😠\n1|0|看小脸|w-ow|哇呀|😮\n1|0|看小脸|h-uh|啊呀|😕\n1|0|看小脸|oo-ps|哎呀|\n1|0|看小脸|po-ut|噘嘴|😡\n1|0|小游戏|z-ip|拉上拉链|\n1|0|小游戏|h-it|击打|\n1|0|小游戏|t-ug|用力拉|🪢\n1|0|小游戏|ai-m|瞄准|🎯\n1|0|小游戏|da-sh|冲刺|💨\n1|0|小游戏|fe-tch|取来|\n1|0|好伙伴|y-ou|你|\n1|0|好伙伴|sh-e|她|👧\n1|0|好伙伴|h-im|帮他时的他|👦\n1|0|好伙伴|o-ur|我们的|👪\n1|0|好伙伴|p-al|伙伴|🧑‍🤝‍🧑\n1|0|好伙伴|bu-ddy|好朋友|🤝\n1|0|三字母词|a-nd|和|\n1|0|三字母词|b-ut|但是|\n1|0|三字母词|n-ow|现在|⌚\n1|0|三字母词|i-ts|它的|\n1|0|三字母词|al-l|全部|\n1|0|三字母词|y-et|还没|⏳\n1|0|小动物屋|h-og|肥猪|🐷\n1|0|小动物屋|bu-ll|公牛|🐂\n1|0|小动物屋|bo-ar|野猪|🐗\n1|0|小动物屋|e-mu|鸸鹋|🪶\n1|0|小动物屋|p-ug|哈巴狗|🐶\n1|0|小动物屋|d-oe|母鹿|\n1|0|海里游|ee-l|鳗鱼|\n1|0|海里游|r-ay|鳐鱼|\n1|0|海里游|cl-am|蛤蜊|🐚\n1|0|海里游|c-od|鳕鱼|\n1|0|海里游|tu-na|金枪鱼|🐟\n1|0|海里游|ca-rp|鲤鱼|\n1|0|小工具|a-xe|斧头|🪓\n1|0|小工具|s-aw|锯子|🪚\n1|0|小工具|p-eg|木钉|\n1|0|小工具|g-ear|齿轮|⚙️\n1|0|小工具|bo-lt|螺栓|🔩\n1|0|小工具|dr-ill|钻头|\n1|1|可爱小鸟|j-a-y|松鸦|🐦\n1|1|可爱小鸟|f-in-ch|雀鸟|\n1|1|可爱小鸟|c-r-ow|乌鸦|🐦‍⬛\n1|1|可爱小鸟|h-aw-k|鹰隼|🦅\n1|1|可爱小鸟|t-er-n|燕鸥|\n1|1|可爱小鸟|g-u-ll|鸥鸟|\n1|1|小农场|c-o-lt|小公马|\n1|1|小农场|m-ar-e|母马|🐴\n1|1|小农场|f-o-al|马驹|\n1|1|小农场|s-t-all|牲畜棚|\n1|1|小农场|e-w-e|母羊|\n1|1|小农场|c-oo-p|鸡舍|\n1|1|形状游戏|a-r-c|圆弧|\n1|1|形状游戏|c-u-be|正方体|🧊\n1|1|形状游戏|c-o-ne|圆锥体|\n1|1|形状游戏|l-oo-p|环形圈|➰\n1|1|形状游戏|s-p-ot|斑点|\n1|1|形状游戏|b-l-ot|墨迹|\n1|1|点心时间|t-ar-t|果馅挞|🥧\n1|1|点心时间|b-a-r|块状食品|🍫\n1|1|点心时间|ch-i-p|薯片|🥔\n1|1|点心时间|fr-ie-s|炸薯条|🍟\n1|1|点心时间|c-ri-sp|脆的|\n1|1|点心时间|tr-ea-t|美味点心|\n1|1|涂颜色|br-on-ze|青铜色|🥉\n1|1|涂颜色|n-a-vy|藏青色|\n1|1|涂颜色|t-e-al|蓝绿色|\n1|1|涂颜色|t-a-n|黄褐色|\n1|1|涂颜色|a-s-h|灰白色|🩶\n1|1|涂颜色|iv-or-y|象牙白|\n1|1|用耳朵|h-u-m|哼唱|🎶\n1|1|用耳朵|p-o-p|砰的一声|\n1|1|用耳朵|h-i-ss|嘶嘶声|🐍\n1|1|用耳朵|b-u-zz|嗡嗡声|\n1|1|用耳朵|b-oo-m|轰响|\n1|1|用耳朵|b-a-ng|砰响|💥\n1|1|指一指|th-i-s|这个|👇\n1|1|指一指|th-a-t|那个|\n1|1|指一指|h-er-e|这里|\n1|1|指一指|th-er-e|那里|\n1|1|指一指|th-e-se|这些|👈\n1|1|指一指|th-o-se|那些|\n1|1|小动作|b-o-w|鞠躬|🙇\n1|1|小动作|w-a-g|摇尾巴|🐕\n1|1|小动作|j-i-g|欢快跳舞|💃\n1|1|小动作|p-ee-k|偷看|🫣\n1|1|小动作|sq-ue-eze|挤一挤|🤏\n1|1|小动作|wa-gg-le|来回摇动|\n1|1|衣着小物|b-i-b|围嘴|🧒\n1|1|衣着小物|c-u-ff|袖口|\n1|1|衣着小物|h-e-m|衣服下摆|\n1|1|衣着小物|l-a-ce|鞋带|\n1|1|衣着小物|br-oo-ch|胸针|\n1|1|衣着小物|sh-aw-l|披肩|\n1|1|一起唱|t-u-ne|曲调|🎵\n1|1|一起唱|b-ea-t|节拍|🥁\n1|1|一起唱|r-a-p|说唱|🎤\n1|1|一起唱|b-a-nd|乐队|\n1|1|一起唱|s-o-lo|独唱|🧑‍🎤\n1|1|一起唱|n-o-te|音符|\n1|2|万花园|d-ai-sy|雏菊|🌼\n1|2|万花园|t-ul-ip|郁金香|🌷\n1|2|万花园|l-i-ly|百合花|💮\n1|2|万花园|l-ot-us|莲花|🪷\n1|2|万花园|i-v-y|常春藤|\n1|2|万花园|v-i-ne|藤蔓|🍃\n1|2|海滩寻宝|f-oa-m|泡沫|🫧\n1|2|海滩寻宝|d-u-ne|沙丘|🏜️\n1|2|海滩寻宝|ri-pp-le|涟漪|🌊\n1|2|海滩寻宝|b-ea-d|小珠子|📿\n1|2|海滩寻宝|p-eb-ble|鹅卵石|🪨\n1|2|海滩寻宝|d-ri-ft|漂流|🍂\n1|2|过生日|wr-a-p|包裹|🎁\n1|2|过生日|g-ue-st|客人|👤\n1|2|过生日|gr-eet-ing|问候|👋\n1|2|过生日|ba-nn-er|横幅|🚩\n1|2|过生日|su-rpr-ise|惊喜|🎉\n1|2|过生日|co-nfe-tti|五彩纸屑|🎊\n1|2|动物声音|m-o-o|牛哞哞叫|🐮\n1|2|动物声音|b-a-a|羊咩咩叫|\n1|2|动物声音|w-oo-f|狗汪汪叫|\n1|2|动物声音|qu-a-ck|鸭嘎嘎叫|🦆\n1|2|动物声音|ch-ir-p|鸟啾啾叫|🐥\n1|2|动物声音|r-o-ar|吼叫|🦁\n1|2|天空奇遇|g-l-ow|发光|✨\n1|2|天空奇遇|h-a-ze|薄雾|\n1|2|天空奇遇|m-i-st|水雾|🌫️\n1|2|天空奇遇|d-u-sk|黄昏|🌆\n1|2|天空奇遇|f-la-sh|闪光|⚡\n1|2|天空奇遇|h-al-o|光环|😇\n1|2|轻重软硬|h-ar-d|坚硬的|\n1|2|轻重软硬|f-ir-m|结实的|\n1|2|轻重软硬|f-l-at|平坦的|\n1|2|轻重软硬|r-ou-gh|粗糙的|\n1|2|轻重软硬|t-ou-gh|坚韧的|\n1|2|轻重软硬|sm-oo-th|光滑的|\n1|2|可口饮品|c-id-er|苹果饮料|\n1|2|可口饮品|s-yr-up|糖浆|🍯\n1|2|可口饮品|sp-la-sh|飞溅|💦\n1|2|可口饮品|s-tr-aw|吸管|🥤\n1|2|可口饮品|f-i-zz|气泡声|\n1|2|可口饮品|g-u-lp|大口喝|\n1|2|船上去|d-e-ck|甲板|🛳️\n1|2|船上去|m-a-st|桅杆|\n1|2|船上去|o-a-r|船桨|🚣\n1|2|船上去|r-a-ft|木筏|\n1|2|船上去|h-e-lm|船舵|\n1|2|船上去|c-r-ew|船员|🧑‍✈️\n1|2|拍小手|f-li-ck|轻弹|\n1|2|拍小手|s-n-ap|打响指|\n1|2|拍小手|p-in-ch|捏一捏|🤏\n1|2|拍小手|g-r-ip|紧握|✊\n1|2|拍小手|p-o-ke|轻戳|🫵\n1|2|拍小手|t-wi-st|扭转|\n1|2|方位变化|o-u-t|向外|↗️\n1|2|方位变化|o-f-f|脱离|\n1|2|方位变化|i-n-to|进入|↘️\n1|2|方位变化|o-n-to|到上面|\n1|2|方位变化|d-ow-n|向下|⬇️\n1|2|方位变化|a-w-ay|远离|💨\n2|0|画画课|s-ke-tch|速写|🖼️\n2|0|画画课|sh-a-de|阴凉处|\n2|0|画画课|p-ai-nt|颜料|\n2|0|画画课|d-y-e|染料|🎨\n2|0|画画课|sh-ee-t|一张纸|\n2|0|画画课|p-as-te|糨糊|\n2|0|水果摊|r-ai-sin|葡萄干|🍇\n2|0|水果摊|p-ru-ne|西梅干|\n2|0|水果摊|g-ua-va|番石榴|\n2|0|水果摊|ly-ch-ee|荔枝|\n2|0|水果摊|d-ur-ian|榴莲|\n2|0|水果摊|p-ee-l|果皮|🍌\n2|0|蔬菜摊|l-ee-k|韭葱|\n2|0|蔬菜摊|b-ee-t|甜菜|\n2|0|蔬菜摊|k-a-le|羽衣甘蓝|\n2|0|蔬菜摊|y-a-m|山药|🍠\n2|0|蔬菜摊|ra-di-sh|小萝卜|\n2|0|蔬菜摊|ce-le-ry|芹菜|🌿\n2|0|小房间|d-e-n|小书房|\n2|0|小房间|l-o-ft|阁楼上层|\n2|0|小房间|p-or-ch|门廊|\n2|0|小房间|e-nt-ry|入口处|\n2|0|小房间|n-oo-k|角落小窝|\n2|0|小房间|s-i-ll|窗台|\n2|0|小问句|wh-o-se|谁的|❓\n2|0|小问句|wh-i-ch|哪一个|\n2|0|小问句|wh-o-m|帮谁时的谁|\n2|0|小问句|d-o-es|他做时的做|\n2|0|小问句|sh-al-l|要不要|\n2|0|小问句|w-i-ll|将会|\n2|0|我的一周|f-r-ee|空闲的|🆓\n2|0|我的一周|o-n-ce|一次|1️⃣\n2|0|我的一周|t-wi-ce|两次|2️⃣\n2|0|我的一周|n-e-xt|下一个|⏭️\n2|0|我的一周|th-e-n|然后|\n2|0|我的一周|ag-ai-n|再一次|🔁\n2|0|衣物清洗|r-in-se|漂洗|🚿\n2|0|衣物清洗|s-oa-k|浸泡|🛁\n2|0|衣物清洗|dr-ai-n|排水|\n2|0|衣物清洗|w-i-pe|擦拭|🧽\n2|0|衣物清洗|wr-i-ng|拧干|\n2|0|衣物清洗|d-r-ip|滴落|💧\n2|0|森林朋友|m-oo-se|驼鹿|🫎\n2|0|森林朋友|ly-n-x|猞猁|\n2|0|森林朋友|m-o-le|鼹鼠|\n2|0|森林朋友|h-ar-e|野兔|\n2|0|森林朋友|w-ea-sel|黄鼠狼|\n2|0|森林朋友|st-oa-t|白鼬|\n2|0|食物口感|j-ui-cy|多汁的|\n2|0|食物口感|r-a-w|生的|\n2|0|食物口感|ch-ew-y|有嚼劲的|\n2|0|食物口感|r-i-ch|浓郁的|\n2|0|食物口感|m-i-ld|清淡的|\n2|0|食物口感|b-la-nd|淡而无味的|\n2|0|结识同伴|t-w-in|双胞胎之一|👯\n2|0|结识同伴|p-e-er|同龄人|\n2|0|结识同伴|m-a-te|同伴|\n2|0|结识同伴|f-o-lk|人们|\n2|0|结识同伴|h-o-st|主人|\n2|0|结识同伴|ch-ie-f|首领|🫡\n2|1|整理书包|p-ou-ch|小袋|\n2|1|整理书包|b-ad-ge|徽章|📛\n2|1|整理书包|sti-ck-er|贴纸|🎟️\n2|1|整理书包|t-u-be|管子|\n2|1|整理书包|f-i-le|档案|📁\n2|1|整理书包|l-ab-el|标贴|🏷️\n2|1|静静夜晚|d-i-m|昏暗的|🔅\n2|1|静静夜晚|dr-ea-m|梦境|💭\n2|1|静静夜晚|aw-a-ke|醒着的|\n2|1|静静夜晚|d-o-ze|打瞌睡|💤\n2|1|静静夜晚|sn-oo-ze|小睡|🥱\n2|1|静静夜晚|sn-or-e|打鼾|\n2|1|像什么|t-i-ny|微小的|🤏\n2|1|像什么|h-u-ge|巨大的|🐋\n2|1|像什么|br-oa-d|宽阔的|\n2|1|像什么|na-rr-ow|狭窄的|\n2|1|像什么|d-ee-p|深的|\n2|1|像什么|sh-all-ow|浅的|\n2|1|在操场|p-o-le|长杆|\n2|1|在操场|h-oo-p|圆环|\n2|1|在操场|l-a-ne|跑道道次|\n2|1|在操场|l-ea-p|跃起|\n2|1|在操场|s-li-de|滑梯|🛝\n2|1|在操场|hu-rd-le|跨栏|\n2|1|小商店|ai-s-le|过道|\n2|1|小商店|l-i-st|清单|📝\n2|1|小商店|b-i-ll|账单|🧾\n2|1|小商店|c-a-sh|现金|💵\n2|1|小商店|r-a-ck|货架|\n2|1|小商店|b-oo-th|小摊位|\n2|1|我会说|a-d-d|增加|➕\n2|1|我会说|j-o-ke|笑话|🃏\n2|1|我会说|g-ue-ss|猜测|🤔\n2|1|我会说|gr-ee-t|打招呼|👋\n2|1|我会说|y-e-ll|叫喊|📣\n2|1|我会说|re-ci-te|背诵|\n2|1|做饭啦|ch-o-p|切碎|🔪\n2|1|做饭啦|st-ea-m|蒸|♨️\n2|1|做饭啦|s-t-ir|搅拌|🥄\n2|1|做饭啦|m-e-lt|融化|🫠\n2|1|做饭啦|g-ri-ll|烧烤|🍖\n2|1|做饭啦|r-oa-st|烤制的|\n2|1|树和种子|o-a-k|橡树|🌳\n2|1|树和种子|e-l-m|榆树|\n2|1|树和种子|f-i-r|冷杉|🌲\n2|1|树和种子|m-ap-le|枫树|🍁\n2|1|树和种子|c-ed-ar|雪松|\n2|1|树和种子|b-ir-ch|桦树|\n2|1|说方位|u-nd-er|在下面|⬇️\n2|1|说方位|o-v-er|越过|↗️\n2|1|说方位|ar-ou-nd|围绕|🔄\n2|1|说方位|s-i-de|侧面|\n2|1|说方位|le-f-t|左边|⬅️\n2|1|说方位|wi-th-in|在以内|\n2|1|触摸感受|d-a-mp|微湿的|\n2|1|触摸感受|sti-ck-y|黏糊糊的|🍯\n2|1|触摸感受|f-uz-zy|毛茸茸的|\n2|1|触摸感受|s-il-ky|丝滑的|\n2|1|触摸感受|b-um-py|凹凸不平的|\n2|1|触摸感受|s-li-my|黏滑的|\n2|2|街上走|p-a-ve-ment|铺好路面|\n2|2|街上走|a-l-le-y|小巷|\n2|2|街上走|c-u-r-b|路缘|\n2|2|街上走|r-a-m-p|斜坡|\n2|2|街上走|s-t-e-p|台阶|🪜\n2|2|街上走|c-or-n-er|拐角|↩️\n2|2|面包店|l-o-a-f|一条面包|🍞\n2|2|面包店|c-r-u-st|面包外皮|\n2|2|面包店|c-ra-ck-er|薄脆饼干|🥨\n2|2|面包店|p-a-st-ry|酥皮糕点|🥐\n2|2|面包店|b-a-g-el|贝果|🥯\n2|2|面包店|s-c-o-ne|司康饼|\n2|2|说出反义词|e-m-p-ty|空的|\n2|2|说出反义词|l-oo-s-e|松的|\n2|2|说出反义词|t-i-g-ht|紧的|\n2|2|说出反义词|m-e-s-sy|乱糟糟的|\n2|2|说出反义词|n-oi-s-y|吵闹的|🔊\n2|2|说出反义词|s-i-le-nt|无声的|🔇\n2|2|小小职业|h-e-lp-er|小帮手|\n2|2|小小职业|g-u-ar-d|看守员|💂\n2|2|小小职业|p-or-t-er|搬运工|\n2|2|小小职业|c-l-er-k|店员|\n2|2|小小职业|p-ri-nt-er|印刷工|\n2|2|小小职业|p-o-tt-er|陶艺师|🏺\n2|2|好玩的运动|d-i-v-e|跳水|🤿\n2|2|好玩的运动|b-ou-n-ce|弹起来|🏀\n2|2|好玩的运动|h-u-l-a|草裙舞|\n2|2|好玩的运动|p-a-dd-le|划桨|🛶\n2|2|好玩的运动|s-p-ri-nt|短跑|🏃\n2|2|好玩的运动|t-u-m-ble|翻滚|🤸\n2|2|小小管家|c-h-or-e|家务活|\n2|2|小小管家|b-r-oo-m|扫帚|\n2|2|小小管家|s-po-ng-e|海绵|🧽\n2|2|小小管家|c-l-o-th|布料|\n2|2|小小管家|p-a-i-l|小水桶|🪣\n2|2|小小管家|p-o-li-sh|擦亮|\n2|2|玩音乐|g-o-n-g|锣|\n2|2|玩音乐|c-y-mb-al|钹|\n2|2|玩音乐|b-a-n-jo|班卓琴|🪕\n2|2|玩音乐|c-e-l-lo|大提琴|🎻\n2|2|玩音乐|p-i-p-e|管乐器|\n2|2|玩音乐|c-h-o-ir|合唱团|🎶\n2|2|制作手工|s-t-i-ck|木棍|\n2|2|制作手工|s-t-r-ing|细绳|\n2|2|制作手工|th-r-ea-d|缝衣线|🧵\n2|2|制作手工|y-a-r-n|毛线|🧶\n2|2|制作手工|k-n-o-t|结|🪢\n2|2|制作手工|s-c-r-ap|碎料|\n2|2|农田里|h-a-y|干草|\n2|2|农田里|c-r-o-p|庄稼|\n2|2|农田里|g-r-ai-n|谷物|🌾\n2|2|农田里|b-a-r-n|谷仓|🏡\n2|2|农田里|s-h-e-d|棚屋|\n2|2|农田里|p-l-o-w|犁地|🚜\n2|2|我的想法|m-i-n-d|头脑|🧠\n2|2|我的想法|d-a-r-e|敢于|\n2|2|我的想法|m-e-a-n|意思是|\n2|2|我的想法|s-up-po-se|认为|\n2|2|我的想法|m-u-s-t|必须|\n2|2|我的想法|m-i-g-ht|或许|\n3|0|水族馆|oy-st-er|牡蛎|🦪\n3|0|水族馆|mu-ss-el|贻贝|\n3|0|水族馆|sc-all-op|扇贝|🐚\n3|0|水族馆|s-al-mon|鲑鱼|🐟\n3|0|水族馆|he-rr-ing|鲱鱼|\n3|0|水族馆|s-ar-dine|沙丁鱼|\n3|0|帆船赛|ya-ch-t|游艇|⛵\n3|0|帆船赛|r-el-ay|接力赛|\n3|0|帆船赛|r-o-w|划船|🚣\n3|0|帆船赛|st-er-n|船尾|\n3|0|帆船赛|b-u-oy|浮标|🛟\n3|0|帆船赛|d-ing-hy|小帆船|\n3|0|小小画家|do-od-le|涂鸦|\n3|0|小小画家|ou-tl-ine|轮廓|\n3|0|小小画家|f-ra-me|画框|🖼️\n3|0|小小画家|ea-s-el|画架|\n3|0|小小画家|pa-le-tte|调色板|🎨\n3|0|小小画家|ca-nv-as|画布|\n3|0|乐园里|car-ous-el|旋转木马|🎠\n3|0|乐园里|cl-ow-n|小丑|🤡\n3|0|乐园里|c-ir-cus|马戏团|\n3|0|乐园里|m-ag-ic|魔术|🪄\n3|0|乐园里|co-ast-er|过山车|🎢\n3|0|乐园里|fu-nf-air|游乐场|\n3|0|动物家园|h-i-ve|蜂巢|🐝\n3|0|动物家园|bu-rr-ow|地洞|\n3|0|动物家园|c-a-ve|洞穴|🏔️\n3|0|动物家园|s-t-able|马厩|\n3|0|动物家园|ke-nn-el|狗窝|\n3|0|动物家园|h-er-d|兽群|\n3|0|清晨活动|r-i-se|起床|🌅\n3|0|清晨活动|r-ou-tine|常规|\n3|0|清晨活动|su-nl-it|阳光照亮的|\n3|0|清晨活动|too-thp-aste|牙膏|\n3|0|清晨活动|sh-amp-oo|洗发水|🧴\n3|0|清晨活动|b-as-in|脸盆|\n3|0|旅途中|r-ou-te|路线|\n3|0|旅途中|lu-gg-age|行李|🧳\n3|0|旅途中|s-ea-t|座位|💺\n3|0|旅途中|r-ai-l|铁轨|🛤️\n3|0|旅途中|f-ar-e|车费|🎫\n3|0|旅途中|tr-an-sit|公共交通|\n3|0|看标志|ar-r-ow|箭头|➡️\n3|0|看标志|r-igh-t|右边|\n3|0|看标志|rev-er-se|倒退|\n3|0|看标志|upst-air-s|楼上|\n3|0|看标志|dow-nst-airs|楼下|\n3|0|看标志|wa-rn-ing|警告标志|⚠️\n3|0|友好用语|p-ar-don|请再说一次|\n3|0|友好用语|s-ur-e|当然可以|\n3|0|友好用语|o-k-ay|可以|\n3|0|友好用语|ki-nd-ly|劳驾|\n3|0|友好用语|th-a-nk|感谢|\n3|0|友好用语|ex-cu-se|原谅一下|\n3|0|自己动手|b-ui-ld|建造|\n3|0|自己动手|t-r-im|修剪|\n3|0|自己动手|fa-st-en|系牢|\n3|0|自己动手|s-ti-tch|缝一针|\n3|0|自己动手|w-ea-ve|编织|🧶\n3|0|自己动手|p-un-ch|打孔|\n3|1|海洋探险|d-i-v-er|潜水员|🤿\n3|1|海洋探险|p-i-e-r|栈桥|\n3|1|海洋探险|r-e-e-f|海里的礁石|\n3|1|海洋探险|i-n-le-t|小海湾|\n3|1|海洋探险|ch-a-nn-el|水道|\n3|1|海洋探险|s-tr-ai-t|海峡|\n3|1|餐厅一角|m-e-n-u|菜单|📋\n3|1|餐厅一角|t-r-a-y|托盘|\n3|1|餐厅一角|t-i-p|小费|\n3|1|餐厅一角|c-ou-nt-er|柜台|\n3|1|餐厅一角|t-able-clo-th|桌布|\n3|1|餐厅一角|n-a-pk-in|餐巾|\n3|1|鞋帽店|b-o-nn-et|软帽|\n3|1|鞋帽店|b-u-ck-le|搭扣|\n3|1|鞋帽店|s-o-l-e|鞋底|\n3|1|鞋帽店|h-e-e-l|脚后跟|\n3|1|鞋帽店|sh-oe-la-ce|鞋带子|\n3|1|鞋帽店|i-n-so-le|鞋垫|\n3|1|宠物乐园|wh-i-sk-er|胡须|🐱\n3|1|宠物乐园|c-l-a-w|尖爪|\n3|1|宠物乐园|m-u-zz-le|口鼻部|\n3|1|宠物乐园|g-r-oo-m|梳理毛发|\n3|1|宠物乐园|b-e-l-ly|肚皮|\n3|1|宠物乐园|s-n-ou-t|动物长嘴|\n3|1|说频率|e-v-e-r|曾经|\n3|1|说频率|s-t-i-ll|仍然|\n3|1|说频率|an-ym-or-e|再也|\n3|1|说频率|m-on-th-ly|每月|\n3|1|说频率|w-ee-k-ly|每周|\n3|1|说频率|y-e-ar-ly|每年|\n3|1|小实验室|f-a-i-l|失败|\n3|1|小实验室|p-r-o-ve|证明|\n3|1|小实验室|t-r-y|尝试|\n3|1|小实验室|r-ec-or-d|记录|\n3|1|小实验室|r-e-su-lt|结果|\n3|1|小实验室|c-l-u-e|线索|\n3|1|户外观察|t-r-ai-l|小径|\n3|1|户外观察|f-oo-tpr-int|脚印|👣\n3|1|户外观察|t-w-i-g|细枝|\n3|1|户外观察|h-o-ll-ow|空心的|\n3|1|户外观察|p-r-i-nt|印迹|\n3|1|户外观察|f-e-r-n|蕨类植物|🌿\n3|1|房屋一角|c-ei-l-ing|天花板|\n3|1|房屋一角|s-t-a-ir|楼梯一级|\n3|1|房屋一角|d-oo-rw-ay|门口|\n3|1|房屋一角|t-i-l-e|瓷砖|\n3|1|房屋一角|h-a-nd-le|把手|🚪\n3|1|房屋一角|h-i-ng-e|铰链|\n3|1|听一听|s-ou-n-d|声音|\n3|1|听一听|n-oi-s-e|噪声|\n3|1|听一听|v-oi-c-e|嗓音|\n3|1|听一听|e-c-h-o|回声|🔊\n3|1|听一听|c-l-i-ck|咔哒声|\n3|1|听一听|r-a-tt-le|咯咯响|\n3|1|花园工作|g-r-o-w|生长|🌱\n3|1|花园工作|b-l-oo-m|开花|🌼\n3|1|花园工作|r-a-k-e|耙子|\n3|1|花园工作|sh-o-v-el|铲子|🪏\n3|1|花园工作|wh-ee-lba-rrow|独轮车|\n3|1|花园工作|c-om-po-st|堆肥|\n3|2|城市出行|m-e-t-ro|地铁系统|🚇\n3|2|城市出行|c-a-b|出租汽车|🚕\n3|2|城市出行|mot-or-bi-ke|摩托单车|🏍️\n3|2|城市出行|tr-ai-l-er|拖车|\n3|2|城市出行|dr-ive-w-ay|车道|\n3|2|城市出行|p-ed-est-rian|行人|🚶\n3|2|外出住宿|c-a-b-in|小木屋|🛖\n3|2|外出住宿|l-o-b-by|大堂|\n3|2|外出住宿|s-u-i-te|套房|\n3|2|外出住宿|m-o-t-el|汽车旅馆|\n3|2|外出住宿|r-es-or-t|度假村|\n3|2|外出住宿|i-n-n|小旅店|\n3|2|课外活动|y-o-g-a|瑜伽|🧘\n3|2|课外活动|b-al-le-t|芭蕾舞|\n3|2|课外活动|d-r-a-ma|戏剧|\n3|2|课外活动|f-i-l-m|影片|🎥\n3|2|课外活动|k-a-r-ate|空手道|🥋\n3|2|课外活动|f-e-nc-ing|击剑|🤺\n3|2|运动装备|r-a-ck-et|网球拍|🎾\n3|2|运动装备|go-gg-le-s|护目镜|🥽\n3|2|运动装备|wh-i-st-le|哨子|\n3|2|运动装备|j-er-s-ey|球衣|👕\n3|2|运动装备|t-ro-ph-y|奖杯|🏆\n3|2|运动装备|h-ea-db-and|头带|\n3|2|天气变化|fr-ee-z-ing|极冷的|🥶\n3|2|天气变化|b-r-ee-zy|微风的|\n3|2|天气变化|s-t-or-my|暴风雨的|⛈️\n3|2|天气变化|f-r-os-ty|有霜的|\n3|2|天气变化|m-i-s-ty|有薄雾的|🌫️\n3|2|天气变化|d-ri-zz-ly|小雨的|\n3|2|小帮手|d-o-n-ate|捐赠|\n3|2|小帮手|a-s-si-st|协助|\n3|2|小帮手|g-a-th-er|聚集|\n3|2|小帮手|s-u-pp-ly|供应|\n3|2|小帮手|m-e-n-d|修补|\n3|2|小帮手|d-el-ive-r|运送|\n3|2|做决定|v-o-t-e|投票|🗳️\n3|2|做决定|r-e-fu-se|拒绝|\n3|2|做决定|ch-oi-c-e|选择权|\n3|2|做决定|o-p-ti-on|选项|\n3|2|做决定|s-e-le-ct|选取|\n3|2|做决定|co-ns-id-er|考虑|\n3|2|看心情|j-o-y-ful|欢乐的|😄\n3|2|看心情|s-i-l-ly|傻乎乎的|🤪\n3|2|看心情|u-pb-ea-t|乐观的|\n3|2|看心情|t-e-n-se|紧张不安|\n3|2|看心情|e-a-g-er|热切的|\n3|2|看心情|j-e-al-ous|嫉妒的|\n3|2|说声音|qu-ie-t-ly|轻声地|\n3|2|说声音|s-o-ft-ly|轻柔地|\n3|2|说声音|c-le-ar-ly|清楚地|\n3|2|说声音|l-ou-d-ly|大声地|\n3|2|说声音|s-l-ow-ly|慢慢地|\n3|2|说声音|si-le-nt-ly|无声地|\n3|2|做菜步骤|s-i-mm-er|小火煮|\n3|2|做菜步骤|s-er-v-e|端上|\n3|2|做菜步骤|s-ie-v-e|筛子|\n3|2|做菜步骤|g-r-a-te|擦成丝|🧀\n3|2|做菜步骤|k-n-ea-d|揉面|\n3|2|做菜步骤|b-le-n-d|搅匀|\n4|0|邮局|p-o-st-al|邮政的|\n4|0|邮局|p-ar-c-el|邮包|\n4|0|邮局|w-ei-g-h|称重|\n4|0|邮局|s-c-a-le|秤|⚖️\n4|0|邮局|p-os-ta-ge|邮费|\n4|0|邮局|m-ai-lb-ox|邮箱|\n4|0|空间位置|c-e-nt-er|中心|\n4|0|空间位置|m-i-dd-le|中间|\n4|0|空间位置|e-d-g-e|边缘|\n4|0|空间位置|n-ear-b-y|在附近|\n4|0|空间位置|op-po-si-te|对面的|\n4|0|空间位置|b-e-yo-nd|在更远处|\n4|0|海洋生物|ur-ch-i-n|海胆|\n4|0|海洋生物|p-la-nk-ton|浮游生物|\n4|0|海洋生物|o-r-c-a|虎鲸|🐋\n4|0|海洋生物|al-g-a-e|藻类|\n4|0|海洋生物|p-r-aw-n|对虾|\n4|0|海洋生物|m-a-n-ta|蝠鲼|\n4|0|文化小站|c-r-ow-d|人群|\n4|0|文化小站|t-o-u-r|游览|\n4|0|文化小站|e-xh-ib-it|展品|\n4|0|文化小站|o-p-er-a|歌剧|🎭\n4|0|文化小站|scu-lpt-ur-e|雕塑|🗿\n4|0|文化小站|ar-tw-or-k|艺术作品|\n4|0|路线安排|a-r-r-ive|到达|\n4|0|路线安排|d-ep-ar-t|出发|\n4|0|路线安排|r-e-a-ch|抵达|\n4|0|路线安排|m-i-s-s|错过|\n4|0|路线安排|p-au-s-e|暂停|⏸️\n4|0|路线安排|d-e-to-ur|绕道|\n4|0|房间名称|p-a-nt-ry|食品储藏室|\n4|0|房间名称|n-ur-se-ry|育儿室|\n4|0|房间名称|c-l-os-et|壁橱|\n4|0|房间名称|c-e-ll-ar|地窖|\n4|0|房间名称|wa-sh-ro-om|盥洗室|\n4|0|房间名称|l-ou-ng-e|休息室|\n4|0|小小记者|n-e-w-s|新闻|📰\n4|0|小小记者|jo-ur-nal-ist|新闻工作者|\n4|0|小小记者|ed-i-t-or|编辑|\n4|0|小小记者|h-ea-dl-ine|新闻大标题|\n4|0|小小记者|br-oa-dc-ast|广播节目|\n4|0|小小记者|c-o-lu-mn|专栏|\n4|0|工作场所|wo-rk-sh-op|工作室|\n4|0|工作场所|s-t-ud-io|创作室|🎙️\n4|0|工作场所|w-are-ho-use|仓库|\n4|0|工作场所|b-ak-er-y|糕点店|🥖\n4|0|工作场所|s-al-o-n|美发店|\n4|0|工作场所|br-ew-er-y|酿造厂|\n4|0|食物来源|d-a-ir-y|乳制品|\n4|0|食物来源|f-r-u-it|水果|🍎\n4|0|食物来源|s-p-i-ce|香料|\n4|0|食物来源|h-e-r-b|香草|\n4|0|食物来源|v-eg-et-able|蔬菜|🥕\n4|0|食物来源|s-ea-fo-od|海鲜|🦐\n4|0|体育比赛|l-ea-g-ue|联赛|\n4|0|体育比赛|f-i-n-al|决赛|\n4|0|体育比赛|se-mi-fin-al|半决赛|\n4|0|体育比赛|a-th-le-te|运动健将|\n4|0|体育比赛|ar-e-n-a|竞技场|\n4|0|体育比赛|f-o-u-l|犯规|\n4|1|安全装备|m-a-s-k|面罩|😷\n4|1|安全装备|s-t-r-ap|带子|\n4|1|安全装备|sh-ie-l-d|护盾|🛡️\n4|1|安全装备|a-r-m-or|盔甲|\n4|1|安全装备|l-a-dd-er|梯子|🪜\n4|1|安全装备|cu-sh-i-on|靠垫|\n4|1|森林观察|w-i-l-d|野生的|\n4|1|森林观察|b-ee-h-ive|蜂房|\n4|1|森林观察|p-r-e-y|猎物|\n4|1|森林观察|c-a-no-py|树冠层|\n4|1|森林观察|m-o-s-s|苔藓|🌿\n4|1|森林观察|f-u-ng-us|真菌|\n4|1|空间变化|f-a-l-l|落下|\n4|1|空间变化|f-r-ee-ze|结冰|🧊\n4|1|空间变化|h-e-a-t|加热|🔥\n4|1|空间变化|e-x-pa-nd|膨胀|\n4|1|空间变化|sh-r-i-nk|收缩|\n4|1|空间变化|f-la-tt-en|压平|\n4|1|时间短语|j-u-s-t|刚刚|\n4|1|时间短语|o-n-l-y|仅仅|\n4|1|时间短语|l-ate-l-y|近来|\n4|1|时间短语|c-ur-rent-ly|当前|\n4|1|时间短语|imm-edi-ate-ly|立即|\n4|1|时间短语|s-om-ed-ay|有一天|\n4|1|街区|a-v-en-ue|大街|\n4|1|街区|f-ou-nt-ain|喷泉|⛲\n4|1|街区|b-ou-le-vard|林荫大道|\n4|1|街区|m-o-nu-ment|纪念碑|🗽\n4|1|街区|b-ou-tiq-ue|精品店|\n4|1|街区|c-a-f-e|咖啡馆|☕\n4|1|图书馆故事|ma-ga-zi-ne|杂志|\n4|1|图书馆故事|n-ew-spap-er|报纸|📰\n4|1|图书馆故事|d-u-e|到期的|\n4|1|图书馆故事|ov-er-d-ue|逾期的|\n4|1|图书馆故事|c-at-al-og|目录|\n4|1|图书馆故事|v-o-lu-me|册数|\n4|1|海底装备|s-o-n-ar|声呐|\n4|1|海底装备|f-i-lt-er|过滤器|\n4|1|海底装备|m-o-t-or|马达|\n4|1|海底装备|e-ng-i-ne|引擎|\n4|1|海底装备|t-a-n-k|储气罐|\n4|1|海底装备|c-a-b-le|电缆|🔌\n4|1|我会表达|a-nn-ou-nce|宣布|\n4|1|我会表达|r-ep-ea-t|重复|\n4|1|我会表达|r-eq-ue-st|请求|\n4|1|我会表达|m-e-n-tion|提到|\n4|1|我会表达|c-l-ai-m|声称|\n4|1|我会表达|s-t-a-te|陈述|\n4|1|服装材料|s-i-l-k|丝绸|\n4|1|服装材料|l-ea-th-er|皮革|\n4|1|服装材料|l-i-n-en|亚麻布|\n4|1|服装材料|d-e-n-im|牛仔布|\n4|1|服装材料|v-e-lv-et|天鹅绒|\n4|1|服装材料|n-y-l-on|尼龙|\n4|1|说出感觉|comf-or-t-able|舒适的|\n4|1|说出感觉|d-i-z-zy|头晕的|😵\n4|1|说出感觉|i-t-ch-y|发痒的|\n4|1|说出感觉|u-n-we-ll|不舒服的|\n4|1|说出感觉|s-o-r-e|酸痛的|\n4|1|说出感觉|n-u-m-b|麻木的|\n4|2|文具用品|s-t-a-pl-er|订书机|\n4|2|文具用品|b-i-n-d-er|活页夹|📒\n4|2|文具用品|n-o-t-ep-ad|记事本|\n4|2|文具用品|sh-ar-p-en-er|卷笔刀|\n4|2|文具用品|i-nk-p-a-d|印泥盒|\n4|2|文具用品|c-li-pb-oa-rd|写字夹板|📋\n4|2|实验工具|l-e-n-s|透镜|\n4|2|实验工具|mi-cr-os-co-pe|显微镜|🔬\n4|2|实验工具|th-er-mo-met-er|温度计|🌡️\n4|2|实验工具|s-t-op-wa-tch|秒表|⏱️\n4|2|实验工具|co-nt-ai-n-er|容器|\n4|2|实验工具|b-e-a-k-er|烧杯|\n4|2|走向自然|r-i-d-g-e|山脊|\n4|2|走向自然|p-e-a-k|山峰|🏔️\n4|2|走向自然|c-a-n-y-on|峡谷|\n4|2|走向自然|g-l-a-ci-er|冰川|\n4|2|走向自然|s-w-a-m-p|沼泽|\n4|2|走向自然|p-l-ate-a-u|高原|\n4|2|描述比较|w-i-d-e-r|更宽的|\n4|2|描述比较|n-ar-r-ow-er|更窄的|\n4|2|描述比较|d-e-e-p-er|更深的|\n4|2|描述比较|l-o-w-e-r|更低的|\n4|2|描述比较|e-a-s-i-er|更容易的|\n4|2|描述比较|h-a-r-d-er|更难的|\n4|2|给出方向|f-or-w-ar-d|向前|⏩\n4|2|给出方向|ba-ck-w-ar-d|向后|⏪\n4|2|给出方向|u-p-w-ar-d|向上|\n4|2|给出方向|s-id-ew-ay-s|向侧面|\n4|2|给出方向|t-o-w-ar-d|朝向|\n4|2|给出方向|d-ow-nw-ar-d|向下方|\n4|2|城市服务|p-o-l-i-ce|警察|\n4|2|城市服务|l-au-nd-ro-mat|洗衣店|\n4|2|城市服务|ph-ar-m-a-cy|药房|\n4|2|城市服务|c-o-ur-i-er|快递员|\n4|2|城市服务|lo-ck-s-mi-th|锁匠|\n4|2|城市服务|p-l-u-mb-er|水管工|\n4|2|日常家电|mi-cr-ow-a-ve|微波炉|\n4|2|日常家电|di-sh-wa-sh-er|洗碗机|\n4|2|日常家电|h-e-a-t-er|加热器|♨️\n4|2|日常家电|t-oa-s-t-er|烤面包机|\n4|2|日常家电|v-a-c-u-um|吸尘器|\n4|2|日常家电|w-a-s-h-er|洗衣机|\n4|2|日历节日|w-ed-d-i-ng|婚礼|💒\n4|2|日历节日|c-e-nt-ur-y|世纪|\n4|2|日历节日|d-e-c-ad-e|十年|\n4|2|日历节日|r-e-u-ni-on|团聚|\n4|2|日历节日|c-er-e-mo-ny|典礼|\n4|2|日历节日|a-n-n-u-al|每年的|\n4|2|学习策略|p-r-e-vi-ew|预习|📖\n4|2|学习策略|r-e-v-i-ew|复习|\n4|2|学习策略|u-nd-er-li-ne|画下划线|\n4|2|学习策略|r-e-wr-i-te|重写|\n4|2|学习策略|c-o-p-y|抄写|\n4|2|学习策略|su-mm-ar-i-ze|总结|\n4|2|特别场合|ce-le-b-ra-tion|庆祝活动|\n4|2|特别场合|au-d-ie-n-ce|观众|\n4|2|特别场合|a-p-pl-au-se|掌声|👏\n4|2|特别场合|e-v-e-n-t|活动项目|\n4|2|特别场合|r-e-c-ep-tion|招待会|\n4|2|特别场合|o-p-e-n-ing|开幕式|\n5|0|地图导航|la-ti-tu-de|纬度|\n5|0|地图导航|lo-ng-it-ude|经度|\n5|0|地图导航|e-qu-at-or|赤道|🌍\n5|0|地图导航|n-or-th-ern|北方的|\n5|0|地图导航|s-ou-th-ern|南方的|\n5|0|地图导航|ea-st-er-n|东方的|\n5|0|海边地形|pe-ni-ns-ula|半岛|\n5|0|海边地形|m-ai-nl-and|大陆地区|\n5|0|海边地形|s-ea-sh-ore|海岸边|\n5|0|海边地形|c-oa-stl-ine|海岸线|\n5|0|海边地形|l-ag-oo-n|潟湖|\n5|0|海边地形|d-e-l-ta|三角洲|\n5|0|海上交通|v-oy-a-ge|航程|\n5|0|海上交通|v-e-ss-el|船舶|🚢\n5|0|海上交通|b-ar-g-e|驳船|\n5|0|海上交通|sh-i-pp-ing|航运|\n5|0|海上交通|t-o-w|拖曳|\n5|0|海上交通|p-a-tr-ol|巡查|\n5|0|水的变化|v-a-p-or|水蒸气|\n5|0|水的变化|dr-op-le-t|小水滴|💧\n5|0|水的变化|m-oi-st-ure|水分|\n5|0|水的变化|p-u-dd-le|水洼|\n5|0|水的变化|d-e-w|露水|\n5|0|水的变化|h-a-i-l|冰雹|\n5|0|观察天气|f-or-ec-ast|天气预报|\n5|0|观察天气|hu-mi-di-ty|湿度|\n5|0|观察天气|d-ri-zz-le|毛毛雨|\n5|0|观察天气|g-u-s-t|阵风|\n5|0|观察天气|h-ai-lst-orm|冰雹天气|\n5|0|观察天气|bl-izz-ar-d|暴风雪|\n5|0|小小建筑|str-uct-ur-e|结构|\n5|0|小小建筑|b-r-i-ck|砖块|🧱\n5|0|小小建筑|b-e-a-m|横梁|\n5|0|小小建筑|a-r-c-h|拱门|\n5|0|小小建筑|p-i-ll-ar|柱子|\n5|0|小小建筑|f-ou-nda-tion|地基|\n5|0|认识材料|s-t-ee-l|钢|\n5|0|认识材料|i-r-o-n|铁|\n5|0|认识材料|c-o-pp-er|铜|\n5|0|认识材料|b-r-a-ss|黄铜|\n5|0|认识材料|al-um-in-um|铝|\n5|0|认识材料|c-l-a-y|黏土|\n5|0|动手测量|l-e-ng-th|长度|\n5|0|动手测量|h-e-igh-t|高度|\n5|0|动手测量|w-i-d-th|宽度|\n5|0|动手测量|w-e-igh-t|重量|\n5|0|动手测量|v-a-l-ue|数值|\n5|0|动手测量|th-i-ck-ness|厚度|\n5|0|数学课堂|t-o-t-al|总数|\n5|0|数学课堂|s-u-m|总和|➕\n5|0|数学课堂|d-ec-im-al|小数|\n5|0|数学课堂|r-a-t-io|比值|\n5|0|数学课堂|av-er-a-ge|平均数|\n5|0|数学课堂|e-q-u-al|相等的|\n5|0|存钱计划|e-a-r-n|挣钱|\n5|0|存钱计划|a-ff-or-d|买得起|\n5|0|存钱计划|r-e-n-t|租金|\n5|0|存钱计划|b-u-dg-et|预算|\n5|0|存钱计划|d-ep-os-it|存款|\n5|0|存钱计划|f-e-e|费用|💰\n5|1|图书世界|p-l-o-t|情节|\n5|1|图书世界|s-e-t-t-ing|故事背景|\n5|1|图书世界|c-o-v-e-r|封面|📕\n5|1|图书世界|c-o-n-te-nt|内容|\n5|1|图书世界|t-e-x-t|正文|\n5|1|图书世界|t-h-e-m-e|主题|\n5|1|通信技术|c-o-n-ne-ct|连接|\n5|1|通信技术|c-o-n-ta-ct|联系|\n5|1|通信技术|u-p-d-a-te|更新|\n5|1|通信技术|u-p-l-oa-d|上传|\n5|1|通信技术|a-c-c-e-ss|访问|\n5|1|通信技术|t-y-p-e|打字|\n5|1|网络交流|a-c-c-ou-nt|账户|\n5|1|网络交流|i-c-o-n|图标|\n5|1|网络交流|p-r-o-fi-le|个人简介|\n5|1|网络交流|b-r-ow-s-e|浏览|\n5|1|网络交流|l-i-n-k|链接|🔗\n5|1|网络交流|d-i-s-pl-ay|显示|\n5|1|情绪转折|r-el-ie-v-ed|松了口气的|😌\n5|1|情绪转折|a-n-x-i-ous|焦虑的|😟\n5|1|情绪转折|p-ea-c-e-ful|平静的|\n5|1|情绪转折|h-o-p-e-ful|充满希望的|\n5|1|情绪转折|d-e-l-ight-ed|欣喜的|🤩\n5|1|情绪转折|a-sh-a-m-ed|羞愧的|\n5|1|班级合作|t-ea-mw-or-k|团队合作|\n5|1|班级合作|l-e-a-d-er|带头人|\n5|1|班级合作|d-u-t-y|职责|\n5|1|班级合作|c-oo-p-er-ate|合作分工|\n5|1|班级合作|c-om-mi-tt-ee|委员会|\n5|1|班级合作|c-oo-rd-in-ate|协调|\n5|1|邀请与回答|i-n-vi-ta-tion|邀请函|\n5|1|邀请与回答|d-e-c-li-ne|谢绝|🙅\n5|1|邀请与回答|c-o-nf-ir-m|确认|\n5|1|邀请与回答|p-os-t-po-ne|推迟|\n5|1|邀请与回答|c-a-n-c-el|取消|\n5|1|邀请与回答|r-e-s-er-ve|预订|\n5|1|音频节目|p-r-o-gr-am|节目|\n5|1|音频节目|p-o-d-ca-st|播客|\n5|1|音频节目|l-i-st-en-er|听众|\n5|1|音频节目|ba-ck-gr-ou-nd|背景音|\n5|1|音频节目|m-ic-ro-ph-one|麦克风|🎙️\n5|1|音频节目|a-u-d-i-o|音频|\n5|1|交流态度|r-e-s-pe-ct|尊重|\n5|1|交流态度|r-u-d-e|粗鲁的|\n5|1|交流态度|co-ns-id-er-ate|体贴的|\n5|1|交流态度|s-i-nc-er-e|真诚的|\n5|1|交流态度|m-o-d-e-st|谦虚的|\n5|1|交流态度|h-o-n-es-ty|诚实|\n5|1|校园赛事|o-p-po-ne-nt|对手|\n5|1|校园赛事|d-e-f-ea-t|击败|\n5|1|校园赛事|v-i-ct-or-y|胜利|\n5|1|校园赛事|f-in-al-i-st|决赛选手|\n5|1|校园赛事|sc-or-eb-oa-rd|记分板|📊\n5|1|校园赛事|s-pe-ct-at-or|观赛者|\n5|1|描述场所|c-r-ow-d-ed|拥挤的|\n5|1|描述场所|p-r-i-v-ate|私人的|\n5|1|描述场所|d-i-s-ta-nt|遥远的|\n5|1|描述场所|s-p-a-ci-ous|宽敞的|\n5|1|描述场所|r-e-m-o-te|偏远的|\n5|1|描述场所|v-a-c-a-nt|空着的|\n5|2|生活习惯|h-a-b-i-t|习惯|\n5|2|生活习惯|h-y-g-ie-ne|卫生|\n5|2|生活习惯|n-u-t-ri-tion|营养|\n5|2|生活习惯|p-r-ot-ei-n|蛋白质|\n5|2|生活习惯|v-i-t-am-in|维生素|\n5|2|生活习惯|f-i-b-e-r|膳食纤维|\n5|2|运动系统|m-u-s-c-le|肌肉|💪\n5|2|运动系统|b-o-n-e|骨头|🦴\n5|2|运动系统|j-o-i-n-t|关节|\n5|2|运动系统|b-r-e-a-th|一口气|\n5|2|运动系统|s-p-i-n-e|脊柱|\n5|2|运动系统|a-n-k-l-e|脚踝|\n5|2|河流旅行|c-ur-r-e-nt|水流|\n5|2|河流旅行|s-l-o-p-e|山坡|\n5|2|河流旅行|d-a-m|水坝|\n5|2|河流旅行|tr-ib-ut-ar-y|支流|\n5|2|河流旅行|r-ive-r-ba-nk|河岸|🏞️\n5|2|河流旅行|u-ps-tr-ea-m|向上游|\n5|2|地层岩石|f-o-s-s-il|化石|\n5|2|地层岩石|g-r-a-v-el|砾石|\n5|2|地层岩石|g-r-a-ni-te|花岗岩|\n5|2|地层岩石|m-a-r-b-le|大理石|\n5|2|地层岩石|m-i-n-er-al|矿物|\n5|2|地层岩石|c-r-y-st-al|晶体|💎\n5|2|太阳系|a-st-er-oi-d|小行星|\n5|2|太阳系|e-c-l-ip-se|日月食|\n5|2|太阳系|m-e-t-e-or|流星|☄️\n5|2|太阳系|l-u-n-a-r|月球的|\n5|2|太阳系|pl-an-et-ar-y|行星的|\n5|2|太阳系|c-o-s-m-ic|宇宙的|\n5|2|光与颜色|r-e-f-le-ct|反射|\n5|2|光与颜色|a-b-s-or-b|吸收|\n5|2|光与颜色|s-c-a-tt-er|散射|\n5|2|光与颜色|tr-an-sp-are-nt|透明的|\n5|2|光与颜色|wa-ve-le-ng-th|波长|\n5|2|光与颜色|s-p-ec-tr-um|光谱|\n5|2|声音传播|v-i-b-ra-tion|振动|\n5|2|声音传播|f-re-qu-en-cy|频率|\n5|2|声音传播|p-i-t-c-h|音调|\n5|2|声音传播|r-h-y-th-m|节奏|\n5|2|声音传播|h-e-ar-i-ng|听觉|\n5|2|声音传播|l-o-u-d-ness|响度|\n5|2|科学探究|e-v-id-en-ce|证据|\n5|2|科学探究|p-ur-p-o-se|目的|\n5|2|科学探究|p-r-o-ce-ss|过程|\n5|2|科学探究|c-o-nc-lu-sion|结论|\n5|2|科学探究|d-a-t-a|数据|\n5|2|科学探究|hy-po-th-es-is|假设|\n5|2|回顾经历|m-e-m-or-y|记忆|\n5|2|回顾经历|ad-ve-nt-ur-e|冒险|\n5|2|回顾经历|ch-al-le-ng-e|挑战|\n5|2|回顾经历|m-o-m-e-nt|时刻|\n5|2|回顾经历|p-h-o-t-o|相片|📷\n5|2|回顾经历|a-l-b-u-m|相册|\n5|2|说出关系|b-o-t-h|两者都|\n5|2|说出关系|e-i-t-h-er|两者之一|\n5|2|说出关系|n-e-i-th-er|两者都不|\n5|2|说出关系|a-m-o-n-g|在多者中|\n5|2|说出关系|e-x-c-e-pt|除外|\n5|2|说出关系|i-n-st-ea-d|代替|\n6|0|健康饮食|c-a-l-or-ie|卡路里|\n6|0|健康饮食|n-u-tr-ie-nt|营养物质|\n6|0|健康饮食|p-or-t-i-on|一份食物|\n6|0|健康饮食|b-i-t-t-er|苦的|\n6|0|健康饮食|f-l-a-v-or|风味|\n6|0|健康饮食|f-r-e-s-h|新鲜的|\n6|0|运动习惯|j-o-g-g-ing|慢跑训练|\n6|0|运动习惯|f-i-t-ne-ss|健康体能|\n6|0|运动习惯|r-e-g-ul-ar|规律的|\n6|0|运动习惯|ph-y-s-ic-al|身体的|\n6|0|运动习惯|p-o-st-ur-e|姿势|\n6|0|运动习惯|s-t-re-tch-ing|拉伸运动|\n6|0|旅行服务|ar-r-i-v-al|到达时间|🛬\n6|0|旅行服务|dep-ar-t-ur-e|离开时间|🛫\n6|0|旅行服务|t-r-an-sf-er|换乘|\n6|0|旅行服务|b-a-g-ga-ge|旅行行李|\n6|0|旅行服务|r-es-er-va-tion|预约|\n6|0|旅行服务|d-e-l-a-y|延误|\n6|0|城市规划|c-e-n-tr-al|中心的|\n6|0|城市规划|r-e-si-de-nt|居民|\n6|0|城市规划|s-u-b-ur-b|郊区|\n6|0|城市规划|u-r-b-a-n|城市的|\n6|0|城市规划|r-u-r-a-l|乡村的|\n6|0|城市规划|h-ou-s-i-ng|住宅区|\n6|0|工作职责|c-a-r-e-er|职业生涯|\n6|0|工作职责|p-r-of-es-sion|职业类型|\n6|0|工作职责|a-pp-li-ca-nt|申请人|\n6|0|工作职责|p-o-s-i-tion|职位|\n6|0|工作职责|e-m-pl-oy-ee|雇员|\n6|0|工作职责|e-m-pl-oy-er|雇主|\n6|0|戏剧世界|s-c-r-i-pt|剧本|📜\n6|0|戏剧世界|d-ir-e-ct-or|导演|\n6|0|戏剧世界|c-o-s-tu-me|演出服装|\n6|0|戏剧世界|r-eh-ear-s-al|排练|🎭\n6|0|戏剧世界|s-c-e-n-e|场景|\n6|0|戏剧世界|c-a-s-t|全体演员|\n6|0|摄影入门|i-m-a-g-e|图像|\n6|0|摄影入门|f-o-c-u-s|焦点|\n6|0|摄影入门|v-i-e-w|景色|\n6|0|摄影入门|c-a-pt-ur-e|拍摄|\n6|0|摄影入门|z-o-o-m|变焦|\n6|0|摄影入门|t-r-i-p-od|三脚架|\n6|0|时间顺序|e-ar-l-i-er|早些时候|\n6|0|时间顺序|m-ea-nw-hi-le|与此同时|\n6|0|时间顺序|ev-en-tu-al-ly|最终|\n6|0|时间顺序|aft-er-w-ar-d|随后|\n6|0|时间顺序|p-re-vi-ous-ly|先前|\n6|0|时间顺序|f-or-m-er-ly|以前|\n6|0|阅读理解|s-e-c-ti-on|部分|\n6|0|阅读理解|s-u-mm-ar-y|摘要|\n6|0|阅读理解|m-a-i-n|主要的|\n6|0|阅读理解|p-a-s-sa-ge|短文|\n6|0|阅读理解|c-o-n-te-xt|上下文|\n6|0|阅读理解|s-u-bt-it-le|副标题|\n6|0|表达立场|d-i-sa-gr-ee|不同意|\n6|0|表达立场|o-p-p-o-se|反对|\n6|0|表达立场|a-r-g-u-ment|论点|\n6|0|表达立场|v-ie-wp-oi-nt|观点|\n6|0|表达立场|d-e-b-a-te|辩论|\n6|0|表达立场|d-e-f-e-nd|为之辩护|\n6|1|编程启蒙|c-o-d-e|代码|\n6|1|编程启蒙|c-o-m-ma-nd|指令|\n6|1|编程启蒙|s-e-qu-en-ce|顺序|\n6|1|编程启蒙|i-n-p-u-t|输入|\n6|1|编程启蒙|ou-t-p-u-t|输出|🖨️\n6|1|编程启蒙|f-u-n-c-tion|函数|\n6|1|数据计算|v-ar-i-a-ble|变量|\n6|1|数据计算|c-o-n-di-tion|条件|\n6|1|数据计算|s-o-r-t|排序|\n6|1|数据计算|a-r-r-a-y|数组|\n6|1|数据计算|b-i-n-ar-y|二进制的|\n6|1|数据计算|i-n-t-eg-er|整数|\n6|1|几何图形|d-i-ag-on-al|对角线|\n6|1|几何图形|p-ar-al-le-l|平行的|\n6|1|几何图形|v-er-t-ic-al|竖直的|\n6|1|几何图形|h-or-iz-ont-al|水平的|\n6|1|几何图形|s-y-mm-et-ry|对称|\n6|1|几何图形|p-o-ly-g-on|多边形|\n6|1|图表阅读|g-r-a-p-h|图表|📈\n6|1|图表阅读|c-h-a-r-t|统计图|📊\n6|1|图表阅读|a-x-i-s|坐标轴|\n6|1|图表阅读|t-r-e-n-d|趋势|\n6|1|图表阅读|m-a-x-im-um|最大值|\n6|1|图表阅读|m-i-n-im-um|最小值|\n6|1|人工智能|m-a-ch-i-ne|机器|\n6|1|人工智能|p-a-tt-er-n|规律|\n6|1|人工智能|r-ec-og-ni-ze|识别|\n6|1|人工智能|d-e-c-i-sion|决定事项|\n6|1|人工智能|e-r-r-o-r|误差|\n6|1|人工智能|i-ns-tr-uc-tion|操作指令|\n6|1|网络设备|n-e-tw-or-k|网络|\n6|1|网络设备|r-o-u-t-er|路由器|\n6|1|网络设备|t-a-b-le-t|平板电脑|📱\n6|1|网络设备|d-e-s-kt-op|台式电脑|🖥️\n6|1|网络设备|d-e-v-i-ce|设备|\n6|1|网络设备|b-r-ow-s-er|浏览器|\n6|1|信息保护|p-r-i-va-cy|隐私|\n6|1|信息保护|p-er-m-is-sion|许可|\n6|1|信息保护|s-e-c-ur-e|安全可靠的|\n6|1|信息保护|p-er-s-on-al|个人的|\n6|1|信息保护|i-d-en-ti-ty|身份|\n6|1|信息保护|s-e-c-r-et|秘密|\n6|1|创新设计|d-e-s-i-gn|设计|\n6|1|创新设计|p-ro-to-ty-pe|原型|\n6|1|创新设计|i-n-v-en-tion|发明|💡\n6|1|创新设计|c-r-ea-t-ive|有创意的|\n6|1|创新设计|p-ra-ct-ic-al|实用的|\n6|1|创新设计|or-i-g-in-al|原创的|\n6|1|国际文化|f-or-ei-g-n|外国的|\n6|1|国际文化|s-y-m-b-ol|象征|\n6|1|国际文化|b-il-ing-u-al|双语的|\n6|1|国际文化|h-er-i-ta-ge|文化遗产|\n6|1|国际文化|or-i-g-i-n|起源|\n6|1|国际文化|na-tion-al-i-ty|国籍|\n6|1|世界探索|a-r-e-a|面积|\n6|1|世界探索|e-x-pl-or-er|探险家|\n6|1|世界探索|l-o-c-a-tion|位置|\n6|1|世界探索|b-ou-nd-ar-y|边界线|\n6|1|世界探索|l-an-ds-ca-pe|景观|\n6|1|世界探索|e-xp-ed-i-tion|探险考察|\n6|2|海洋科学|m-a-r-i-n-e|海洋的|\n6|2|海洋科学|d-e-p-t-h|深度|\n6|2|海洋科学|p-r-e-ss-ur-e|压力|\n6|2|海洋科学|d-e-n-s-i-ty|密度|\n6|2|海洋科学|s-al-i-n-i-ty|盐度|\n6|2|海洋科学|c-ir-c-u-la-tion|循环流动|\n6|2|生态系统|e-c-o-sy-st-em|生态系统|\n6|2|生态系统|p-r-o-d-uc-er|生产者|\n6|2|生态系统|c-o-n-s-um-er|消费者|\n6|2|生态系统|or-g-a-n-i-sm|生物体|\n6|2|生态系统|d-e-co-mp-os-er|分解者|\n6|2|生态系统|h-er-b-iv-or-e|食草动物|\n6|2|植物生长|p-o-l-l-e-n|花粉|\n6|2|植物生长|n-e-c-t-a-r|花蜜|\n6|2|植物生长|s-p-r-o-u-t|发芽|\n6|2|植物生长|g-r-o-w-t-h|生长过程|\n6|2|植物生长|g-er-m-i-n-ate|萌发|\n6|2|植物生长|s-a-p-l-i-ng|树苗|\n6|2|动物适应|a-d-a-p-ta-tion|适应性|\n6|2|动物适应|m-i-g-r-a-tion|迁徙|\n6|2|动物适应|i-n-s-ti-n-ct|本能|\n6|2|动物适应|b-e-h-a-vi-or|行为|\n6|2|动物适应|c-am-ou-f-la-ge|伪装|\n6|2|动物适应|r-e-p-t-i-le|爬行动物|\n6|2|天气和气候|a-tm-os-ph-er-e|大气层|\n6|2|天气和气候|t-or-n-a-d-o|龙卷风|🌪️\n6|2|天气和气候|m-o-n-s-oo-n|季风|\n6|2|天气和气候|t-r-o-p-ic-al|热带的|\n6|2|天气和气候|s-n-ow-f-al-l|降雪量|\n6|2|天气和气候|d-ow-n-p-o-ur|倾盆大雨|\n6|2|环境保护|r-e-u-s-a-ble|可重复用的|\n6|2|环境保护|r-e-n-ew-a-ble|可再生的|\n6|2|环境保护|s-u-st-ai-n-able|可持续的|\n6|2|环境保护|l-a-n-d-fi-ll|垃圾填埋场|\n6|2|环境保护|e-m-i-s-si-on|排放物|\n6|2|环境保护|c-o-n-s-er-ve|节约资源|\n6|2|电与能源|c-ir-c-u-i-t|电路|🔌\n6|2|电与能源|s-w-i-t-c-h|开关|\n6|2|电与能源|w-i-r-e|导线|\n6|2|电与能源|p-o-w-e-r|电力|⚡\n6|2|电与能源|v-o-l-t-a-ge|电压|\n6|2|电与能源|g-e-n-er-at-or|发电机|\n6|2|地球结构|m-a-n-t-l-e|地幔|\n6|2|地球结构|c-o-r-e|地核|\n6|2|地球结构|l-a-y-e-r|层次|\n6|2|地球结构|er-u-p-t-i-on|喷发|\n6|2|地球结构|m-a-g-m-a|岩浆|\n6|2|地球结构|l-a-v-a|熔岩|\n6|2|推理判断|l-o-g-i-c-al|符合逻辑的|\n6|2|推理判断|l-i-k-e-l-y|很可能的|\n6|2|推理判断|p-r-o-o-f|证明材料|\n6|2|推理判断|e-f-f-e-c-t|影响|\n6|2|推理判断|a-s-s-u-m-e|假定|\n6|2|推理判断|i-n-f-e-r|推断|\n6|2|写作技巧|f-o-r-m-a-l|正式的|\n6|2|写作技巧|i-n-f-or-m-al|非正式的|\n6|2|写作技巧|r-e-v-i-s-e|修改|\n6|2|写作技巧|d-r-a-f-t|草稿|\n6|2|写作技巧|q-u-o-t-a-tion|引文|\n6|2|写作技巧|n-ar-r-a-t-ive|叙述|".split("\n")){const [g,d,topic,pattern,zh,pic]=row.split("|");const chunks=pattern.split("-");globalThis.LEX.push({w:chunks.join(""),zh,pic,g:+g,d:+d,topic,chunks})}})();
