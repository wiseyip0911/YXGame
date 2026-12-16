# 让 AI 帮你改研象科学园

假如孩子喜欢听音捞鱼，但八个词还没捞完就想换游戏，可以先把一轮缩到五个词。把整个项目文件夹交给能读写本机文件的 AI，下面这段话可以直接发给它。

> 请把英语“听音渔湾”的新一轮改成最多五个单词。题目不够五个时，按实际数量出题。已经玩到一半的那一轮能继续完成，另外五个英语游戏保持原样。请改源码、说明和对应测试，用手机竖屏从开局玩到结算，刷新一次确认能继续玩。告诉我改了哪些文件。

## 怎么看结果

1. 在项目根目录运行 `node start.cjs`，打开[本机游戏](http://127.0.0.1:41738/)。
2. 进入英语，选三年级、标准、听音渔湾。开新局时，右上角应该显示“1 / 5”。
3. 捞对一条鱼，等下一题出现后刷新。进度应该还是“2 / 5”。完成第五题后应出现结算画面。
4. 让 AI 运行 `node check.cjs --all`。如果新旧规则不同，先核对改动和测试的预期，再判断要改哪里。

这个例子的规则在 [英语 game.js](english-harbor/dist/game.js) 的 `modes.fish.size`。把默认值 8 改成 5，再同步 [英语规则测试](english-harbor/qa/logic.cjs) 里的 `size.fish` 和[玩法说明](english-harbor/README.md)。原有对局取自已保存的题目列表，保留这个读取逻辑即可。项目默认仍是八个词。

## 换成自己的想法

| 想改什么 | 让 AI 先读哪里 |
|---|---|
| 首页、项目介绍、作者信息 | [首页](game-harbor/home/index.html)、[项目介绍样式](game-harbor/home/about.css) |
| 口算的数值范围、进退位、乘除法 | [口算规则](marble-island/dist/fish-math.js) 的 `bands`、`maxSum`、`integerProduct` 和 `scopeOK` |
| 数学其他游戏的题型和操作 | [共用规则](marble-island/dist/bay-core.js)、[扩展玩法](marble-island/dist/bay-extra.js) 以及同目录的 `bay-*.js` |
| 英语单词、语法、拼句、对话 | [单词](english-harbor/dist/lexicon.js)、[航线](english-harbor/dist/routes.js)、[拼句](english-harbor/dist/phrases.js)、[对话](english-harbor/dist/dialog.js) |
| 英语听力、出题和操作 | [出题规则](english-harbor/dist/game.js)、[操作与显示](english-harbor/dist/play.js)、[配音制作](english-harbor/audio/README.md) |
| 科学实验、题卡、解释 | [科学游戏目录](science-harbor/dist/)、[科学模型说明](science-harbor/README.md)。例如植物任务在 [field-life.js](science-harbor/dist/field-life.js) |
| 编程、路径、逻辑、算法挑战 | [编程队接口](code-harbor/CONTRACT.md)、[基础关卡](code-harbor/dist/core.js)、[进阶挑战](code-harbor/dist/expedition.js) |
| 时长、成长记录、连续休息 | [计时规则](game-harbor/shared/time-model.js)、[计时事件](game-harbor/shared/playtime.js)、[服务端](game-harbor/server/service.py) |

每个科目的 `dist/` 里有实际维护的游戏代码和题库。共用声音由 [sound.cjs](game-harbor/sound.cjs) 生成。改完后重新运行 `node start.cjs`。直接编辑 `game-harbor/site/` 的结果会在下一次构建时被覆盖。

## 另外三个可以试的需求

- **数学**　孩子对 13−7 这样的退位减法不熟。给一年级标准档加一个可选的退位练习，其他孩子仍能玩原来的混合题。显示算式和三条鱼，做错时让十颗珠子拆开演示。
- **科学**　用一盆窗边的小苗做一个观察挑战。让孩子先预测，再换光照方向，最后看结果。每一步只要一次点击。说明哪些是演示中简化的条件。
- **信息竞赛**　给刚接触编程的孩子做一关小海龟送信。先只用前进和转弯，五步内可以到达。每次运行都让海龟按指令移动，撞到障碍时标出需要修改的那一步。

## 给 AI 的验收要求

> 请沿用手机竖屏、海洋主题和主画面反馈。先读相关科目的规则与测试，尽量保留原来的题目编号和存档。新加英语内容时检查发音是否齐全。新增游戏时一并检查账号存档、计时标签和统计分类。用本机模拟数据测试，不需要访问线上账号。最后给我看实际运行效果。
