# 潮汐科学港

在仓库根目录运行 `node start.cjs`，打开[科学港](http://127.0.0.1:41738/science/)。[修改指南](../用AI修改.md)

[直达奇趣岛](http://127.0.0.1:41738/science/#menu/0/1/3)

## 探索题库

24 个游戏各有 40 项固定探索，每片海域 240 项，共 960 项。连线、排序、分类、选泡泡各 240 项。每个任务有固定的目标、材料、判断规则和发现卡。摆放顺序可以变化，同一题摆放成不同顺序只算一项。连线和分类支持拖动，也可先点材料再点目标。新版在原 576 项后追加 384 项，保留原有发现卡编号。

另有六种图形实验，适合从一年级轻松档开始。帮助花朵转向太阳、对照放大镜里的花纹、根据斜雨摆桶、补齐高低不平的桥墩、按音高调整瓶子里的水量、给蝴蝶补上对称斑点。实验在相应游戏中与其他任务混排，图形实验的随机变体不计入 960 项。

原有实验与新任务混排。选关页的“探索”标记表示当前游戏已收集的新任务数，底部的星星表示达标游戏数。普通局先从尝试次数最少的任务中选题，结合难度、年级、上一次操作和图鉴排序。年级、难度和跨岛远航共用发现记录。未完成的局继续原来的任务，回练按错题记录出题。

- 运行 `node qa/field.cjs` 检查材料去重、乱序、错误后纠正、连玩时的首次覆盖、跨岛航线和旧存档。
- 运行 `node qa/logic.cjs` 测试原场景与混合局。

## 从一座岛出发

首页可以直接选岛。点“自由探索”也能选年级，系统会推荐一个起步场景和初始难度。四个区域共 24 个游戏，所有主题都开放，难度可随时切换。每局四关。抓拍集齐照片或寻宝点中问号会自动验证，其他关卡点金色按钮验证。第一次求助给线索，再次求助显示做法。复位保留当关的求助和试错记录。点右上角暂停可以开关音乐或音效。

| 岛屿 | 场景 | 能做些什么 |
|---|---|---|
| 生命岛 | 海岛花园 | 找出植物部位，判断萌发条件，帮蜜蜂传粉，观察种子传播 |
| 生命岛 | 动物栖息地 | 匹配环境，排发育顺序，找保护色，辨别鸟喙与食物 |
| 生命岛 | 人体探险 | 排列消化或吸气路径，模拟呼吸，匹配感官，读脉搏记录 |
| 生命岛 | 潮池寻踪 | 观察外形、按特征分类、拼出食物链 |
| 生命岛 | 微观观察站 | 调焦和改变倍率，辨认结构，拼雪晶，观察纹理 |
| 生命岛 | 海边实验室 | 调整条件、寻找可比的两组、根据记录判断结论或证据不足 |
| 地球村 | 海岛气象站 | 读气温和雨量，判断风向，看折线图，推测云团移动 |
| 地球村 | 星际航行 | 排行星，推昼夜，给行星分类，判断日影变化 |
| 地球村 | 水滴旅行记 | 追踪水循环，观察物态变化，比较径流与下渗，辨别潮间带 |
| 地球村 | 地质探险队 | 判断地层先后，匹配成岩过程，读等高线，找河岸侵蚀与沉积处 |
| 地球村 | 月亮观测站 | 找月相、拖动月球，判断下一次圆缺，推算月球位置 |
| 地球村 | 灯塔追光 | 旋转斜镜，预判出射方向，设计多次反射路线 |
| 发明湾 | 声音工坊 | 拨琴弦，调节音高与响度，辨别传声介质，测算回声距离 |
| 发明湾 | 磁力探险 | 分辨磁性材料，调整磁极，按方向领航，预测磁针方向 |
| 发明湾 | 海岛工程 | 平衡杠杆，加固桥梁，调整齿轮，观察滑轮 |
| 发明湾 | 物质工坊 | 比较导热，筛分颗粒，观察物态，拆分沙盐混合物 |
| 发明湾 | 海岛电站 | 拨开关，识别闭合回路，预判哪些灯会亮，控制串并联电路 |
| 发明湾 | 潜艇探海 | 进排水，调气囊，预测调节后的浮沉 |
| 奇趣岛 | 礁湖快照 | 按体形、条纹、斑点和尾鳍找鱼，抓拍后可单独重拍错的照片 |
| 奇趣岛 | 洋流漂流 | 在海图划动或点方向键排好路线，借水流避礁、收星、靠岸 |
| 奇趣岛 | 花粉接力 | 滑过花朵或逐朵点按，连着访同种花，必要时经叶子过渡 |
| 奇趣岛 | 斜坡飞车 | 拖车调节释放高度，比较不同阻力及分段路面的停车位置 |
| 奇趣岛 | 极光调色台 | 拖动三色灯，补成白光、叠加滤镜或给两只水母分光 |
| 奇趣岛 | 声呐寻宝 | 点字母发声，观察回声圈和往返时间，用多个位置的证据锁定宝箱 |

## 交流、发现和回练

- 点“跨岛远航”可选十五条路线，每条依次经过四个场景。新增花园访客、感官小队、彩光奇遇、雨滴远行、深蓝测绘和造船出海。再次出航会轮换各站任务。普通局和远航的进度分别保存。临时离开后回到航线即可继续，同时只保留一条进行中的远航。
- “我的图鉴”按主题合并各年龄与各档的发现，同类发现会累计次数。点击图鉴里的插图可查看知识卡。回练使用当前年级偏好和难度，重新独立完成会从待练中移除。不同年龄偏好、不同难度的回练列表相互独立。
- 反射、电路、浮沉和月相的第三关先隐藏结果，孩子提交后才揭晓。此四站的摘星条件为未试错、未求助、首次预测正确。动手调节的关卡单独记作探索。其余场景自主完成一关可摘星。记录反映游戏表现，不直接表示已掌握知识。
- 题目和观察数据由本地规则及随机种子生成，关卡抽样量、知识标签、独立玩法分别统计。分级是游戏建议，未绑定某版教材。
- 旧题以原种子和规则还原。新题使用第二版规则。浏览器以 scibay1_ 为存储前缀，同时支持 localStorage 与第一方 Cookie。仅 Cookie 时缩短待练列表。两者都禁用时只能在当前页面保留进度。更换浏览器或网址不会自动同步。每个场景保留最近一局，使用同档图鉴回练时会暂存尚未完成的普通局。

## 这些模型怎样理解

- 潮池只用选取的海洋生物和若干代表性取食关系。箭头从食物指向消费者，现实海域有更多食物关系。参考 [NOAA 海洋食物网](https://www.noaa.gov/education/resource-collections/marine-life/aquatic-food-webs) 和 [太平洋鲱](https://www.fisheries.noaa.gov/species/pacific-herring)。
- 潜艇从水面下静止释放，忽略水流和阻力，格数为相同的相对力单位。水舱改变质量，假设储气可在艇内和外置气囊间转移。气囊使排水体积变化。参考 [OpenStax 浮力原理](https://openstax.org/books/college-physics/pages/11-7-archimedes-principle)。
- 光路在均匀介质中，使用 45 度平面镜。参考 [OpenStax 反射定律](https://openstax.org/books/university-physics-volume-3/pages/1-2-the-law-of-reflection)。电站模拟低压电池、理想开关和灯泡的导通关系，亮度不表示实际电流。参考 [OpenStax 电流](https://openstax.org/books/university-physics-volume-2/pages/9-1-electrical-current)。
- 月相进阶关外圈是从地球北极上空看的受光示意，中央是北半球观察者看到的形状。把一次月相变化等分成八格，仅用于判断先后顺序。月相周期和月球公转周期不同，参见 [NASA 月相](https://science.nasa.gov/moon/moon-phases/) 和 [NASA 月球问答](https://science.nasa.gov/moon/top-moon-questions/)。
- 嫩苗、帆船、小车、蒸发、溶糖、保温均使用为教学设计的模拟记录，不能当作实验实测值。控制其他条件相同的思路参见 [Science Buddies 变量与公平实验](https://www.sciencebuddies.org/science-fair-projects/science-fair/doing-a-fair-test-variables-for-beginners)。

## 延伸资料和教学简化

- 植物和动物场景可参考 [宾州州立大学萌发资料](https://extension.psu.edu/seed-and-seedling-biology)、[美国国家公园管理局生命周期](https://www.nps.gov/teachers/classrooms/life-cycles.htm)、[康奈尔鸟类学实验室鸟喙资料](https://www.birds.cornell.edu/k12/beaks/)。人体和显微图为教学示意，脉搏数据是模拟记录。参见 [NIDDK 消化系统](https://www.niddk.nih.gov/health-information/digestive-diseases/digestive-system-how-it-works)和 [NOAA 雪晶](https://www.noaa.gov/stories/how-do-snowflakes-form-science-behind-snow)。
- 天气、径流和潮位为模拟数据。参考 [英国气象局风的测量](https://weather.metoffice.gov.uk/guides/observations/how-we-measure-wind)、[USGS 水循环](https://www.usgs.gov/water-science-school/water-cycle)、[NOAA 潮间带](https://oceanservice.noaa.gov/facts/intertidal-zone.html)。星球图标没有按实际大小绘制，相关比较见 [NASA 行星大小](https://science.nasa.gov/resource/solar-system-sizes/)。
- 工程采用理想机械的简化关系。弦音和回声用于演示，回声等待时间做了压缩。参考 [OpenStax 简单机械](https://openstax.org/books/college-physics-2e/pages/9-5-simple-machines)、[声音测量](https://www.sciencelearn.org.nz/resources/573-measuring-sound)、[英国皇家化学会分离沙盐](https://edu.rsc.org/experiments/separating-sand-and-salt-by-filtering-and-evaporation/386.article)。

### 奇趣岛的游戏规则与简化

- 礁湖的鱼是虚构图形，用来练习观察。花粉接力中，同一种外形和颜色代表同种花，一次只携带一种花粉。“一笔走完”是路线挑战。参见[美国林务局的传粉图解](https://www.fs.usda.gov/managing-land/wildflowers/pollinators/what-is-pollination)。
- 漂流海图把[洋流](https://oceanservice.noaa.gov/facts/current.html)简化成白箭头。每划一桨，进入箭头格后再沿箭头移动一格。小车在坡上忽略能量损耗，平路每段的阻力恒定。光面、木板和粗毡的滑行格数为演示值。可对照 [PhET 能量滑板实验](https://phet.colorado.edu/en/simulations/energy-skate-park-basics)。
- 调色台用屏幕 RGB 三个通道模拟混光。等档合成白光，滤片理想化为完全滤掉一个分量。参见 [The Physics Classroom 混光与滤光](https://www.physicsclassroom.com/getattachment/Teacher-Toolkits/Color/Color-PDF-Version/ColorAddnSubtrn.pdf?disposition=inline&ext=.pdf)。
- 寻宝使用俯视图，探测点和宝箱都在同一深度，假设声速恒定。圆圈标出与探测点等距的位置。每格单程一拍，面板显示往返拍数，动画与音效使用游戏时间。关闭声音也能靠图形完成。参见 [NOAA 声呐原理](https://oceanservice.noaa.gov/facts/sonar.html)。

## 素材与验收

ImageGen 绘制封面、场景图和海洋生物卡。[原图与制作脚本](art/) · [奇趣岛图集和提示词](art/curiosity-prompt.md)。在本目录运行 `node qa/logic.cjs` 验证题目、解法、反馈与存档。
