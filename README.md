# 研象科学园

研象科学园是面向小学生的纯公益游戏。数学、英语、自然科学和信息竞赛共 85 款小游戏，以手机竖屏为主。没有广告，不用注册，所有游戏都能免费玩。

[在线试玩](https://game.yanxiang.hk/)　·　[找游戏](https://game.yanxiang.hk/games/)　·　[用 AI 修改游戏](用AI修改.md)　·　[自己部署和管理](game-harbor/README.md)

<p>
  <img src="docs/screens/home.png" alt="研象科学园选科首页" width="19%">
  <img src="docs/screens/math.png" alt="数学双船码头，按目标分配货物" width="19%">
  <img src="docs/screens/english.png" alt="英语珍珠拼词，试听并拼出单词" width="19%">
  <img src="docs/screens/science.png" alt="科学声呐寻宝，用回声找出宝箱" width="19%">
  <img src="docs/screens/code.png" alt="信息竞赛海龟迷宫，规划拿钥匙的路线" width="19%">
</p>

跟小象和海獭船长一起出海，转动镜子点亮星星，给机器人指路。我们希望孩子玩得开心，也在一次次尝试中练好计算和听辨，学会观察、比较和推理。

想邀朋友玩同一款？在[游戏目录](https://game.yanxiang.hk/games/)里搜“找零”“拼词”或“迷宫”，打开游戏后点“分享”。可以复制链接，也可以保存带二维码的邀请卡。试试[双船码头](https://game.yanxiang.hk/math/dock.html)、[珍珠拼词](https://game.yanxiang.hk/english/spell.html)、[声呐寻宝](https://game.yanxiang.hk/science/sonar.html)和[海龟迷宫](https://game.yanxiang.hk/code/maze.html)。

**为什么开源？** 每个孩子喜欢的玩法和适合的节奏都不同。你可以把这个项目交给 AI，告诉它想怎么改。比如让英语捞鱼每轮只出五个词，把数学口算换成孩子最想练的题，或给科学小岛加一场新实验。

## 在自己的电脑上玩

准备 Node.js 22 或更新版本和 Python 3.11 或更新版本。用 Git 下载项目后即可启动。

```sh
git clone https://github.com/wiseyip0911/YXGame.git
cd YXGame
node start.cjs
```

如果已经下载了源码，在含有 `start.cjs` 的项目根目录运行最后一条命令即可。仓库包含英语配音、音乐和插画，首次下载约 440 MB。

打开 [本机选科页](http://127.0.0.1:41738/)。电脑本地试玩无需安装第三方包、申请 API 密钥或连接原网站。按 Ctrl+C 关闭服务。改好内容后重新运行同一条命令，再刷新浏览器即可。

| 科目 | 小游戏 | 可以玩什么 |
|---|---:|---|
| [数学](marble-island/README.md) | 10 | 口算捞鱼、航线浮标、凑钱找零、转动罗盘 |
| [英语](english-harbor/README.md) | 6 | 听词、配对、拼写、语法、拼句和对话 |
| [自然科学](science-harbor/README.md) | 24 | 转镜子、调浮力、听回声、探究食物网 |
| [信息竞赛](code-harbor/README.md) | 45 | 编排指令、找规律、调试程序、设计更短的路线 |

四科共用账号、存档、成长记录、连续游玩提醒和运营统计。英语朗读、配乐和动作音效都随项目提供。

## 运行与数据

游客的进度和成长记录存在本机。手机号就是账号，设置至少 6 位的密码即可注册，无需短信验证。换台设备登录，四科进度、成长记录和休息设置都会一起同步。

当前站点会汇总访问量、游玩时长和答题情况，用来改进游戏。自行部署时，账号、存档和报表都由自己的服务器管理。详见[数据说明](game-harbor/README.md#数据说明)。

- `node check.cjs` 检查构建、游戏入口、分享封面、语音链接、计时与账号统计服务。
- `node check.cjs --all` 还会运行四科题目和玩法规则测试。
- `python game-harbor/server/admin.py` 生成自己这台服务器的管理密钥。管理页面位于 [本机后台](http://127.0.0.1:41738/admin/)。

## 作者与使用

作者、微信视频号 **叶伟志**　·　[wiseyip0911@gmail.com](mailto:wiseyip0911@gmail.com)

感谢[研象平台](https://yanxiang.hk/)对研象科学园的支持！研象是面向学生和研究团队的 AI 科研学习与实践平台，提供论文图解、科研方法教程和虚拟实验室。

项目自有代码、题库、插画和文档统一采用 [MIT 许可证](LICENSE)，欢迎复制、修改和分享。请在分发时保留版权和许可声明。

配乐来自 Scott Buckley，按 CC BY 4.0 使用。游戏内“声音”面板提供完整署名。参见[配乐](game-harbor/soundtrack/credits.txt)、[动作音效](game-harbor/foley/credits.txt)和[英语朗读来源](english-harbor/audio/README.md)。

邀请卡在本机使用 Kazuhiko Arase 的 [qrcode-generator 2.0.4](game-harbor/shared/vendor/qrcode.js) 生成二维码，沿用 MIT 许可证。
