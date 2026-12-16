/* 拼句船票。每个 / 是孩子可以移动的一块，标点始终停在句尾。 */
globalThis.LINES = (() => {
  'use strict';
  const lines = [];
  function deck(g, d, rows) {
    for (const row of rows.trim().split('\n')) {
      const [skill, line, zh, tip] = row.trim().split('|');
      lines.push({g, d, parts: line.slice(0, -1).split('/'), end: line.slice(-1), zh, tip, skill});
    }
  }

  // 一年级从能直接用的短语开始，再拆开人、动作和物品。
  deck(1, 0, `
日常招呼|Good/morning!|早上好！|早上是 morning
日常招呼|Thank/you!|谢谢你！|先说 Thank
日常招呼|See/you!|回头见！|再见用 See 开头
日常招呼|Good/night!|晚安！|晚上是 night
日常招呼|Hello/there!|你好呀！|先打招呼说 Hello
听懂指令|Stand/up!|站起来！|往上用 up
听懂指令|Sit/down!|坐下！|往下用 down
听懂指令|Come/here!|到这儿来！|先说来，再说这里
听懂指令|Look/out!|当心！|提醒当心先说 Look
听懂指令|Wake/up!|醒醒！|醒来用 Wake 开头
说说自己|I/am six.|我六岁。|说自己先用 I
说说自己|I/can swim.|我会游泳。|我会用 I can
说说自己|I/like milk.|我喜欢牛奶。|说自己先用 I
说说自己|I/am happy.|我很开心。|我很开心用 I am 开头
说说自己|I/see a cat.|我看到一只猫。|先说谁看到
  `);

  deck(1, 1, `
说说自己|I/am/Sam.|我是萨姆。|先说我，再说名字
说说自己|I/am/seven.|我七岁。|年龄放在 am 后面
说说自己|I/am/hungry.|我饿了。|先说 I am
说说自己|I/am/tall.|我个子高。|高矮放在 am 后面
说说自己|I/am/sleepy.|我困了。|先说 I am
表达喜好|I/like/cats.|我喜欢猫。|先说谁，再说喜欢什么
表达喜好|I/like/apples.|我喜欢苹果。|喜欢用 like
表达喜好|I/love/Mum.|我爱妈妈。|把妈妈放在 love 后面
表达喜好|I/like/rice.|我喜欢米饭。|米饭放在 like 后面
表达喜好|I/love/music.|我爱音乐。|先说我爱
听懂指令|Clap/your/hands!|拍拍手！|拍手的动作是 Clap
听懂指令|Touch/your/nose!|摸摸你的鼻子！|先说摸，再说摸哪里
听懂指令|Close/your/eyes!|闭上眼睛！|动作 Close 放前面
听懂指令|Open/the/box!|打开盒子！|盒子前面加 the
听懂指令|Wash/your/hands!|洗洗手！|洗用 Wash 开头
  `);

  deck(1, 2, `
说说本领|I/can/jump.|我会跳。|会用 can，后面跟动作
说说本领|We/can/run.|我们会跑。|我们用 We
说说本领|I/can/sing.|我会唱歌。|唱歌放在 can 后面
说说本领|Birds/can/fly.|鸟会飞。|先说谁会飞
说说本领|I/can/dance.|我会跳舞。|会跳舞用 can dance
介绍物品|This/is/a ball.|这是一个球。|这是用 This is
介绍物品|It/is/red.|它是红色的。|把颜色放在 is 后面
介绍物品|That/is/my bag.|那是我的包。|那是用 That is
介绍物品|It/is/a fish.|它是一条鱼。|一条鱼放在 is 后面
介绍物品|This/is/my hat.|这是我的帽子。|先说这是
描述外形|The sun/is/hot.|太阳很热。|先说太阳
描述外形|My dog/is/small.|我的狗很小。|大小放在 is 后面
描述外形|The sea/is/blue.|大海是蓝色的。|先说大海，再说颜色
描述外形|My kite/is/green.|我的风筝是绿色的。|绿色放在 is 后面
描述外形|The bear/is/big.|这头熊很大。|先说谁很大
  `);

  deck(2, 0, `
介绍家人|This/is/my dad.|这是我爸爸。|先说这是
介绍家人|She/is/my sister.|她是我姐姐。|她用 She
介绍家人|He/is/my grandpa.|他是我爷爷。|他用 He
介绍家人|We/are/a family.|我们是一家人。|我们和 are 做搭档
介绍家人|They/are/my parents.|他们是我的父母。|他们和 are 做搭档
拥有物品|I/have/a bike.|我有一辆自行车。|我有用 I have
拥有物品|We/have/a boat.|我们有一条船。|先说谁有
拥有物品|I/have/two pens.|我有两支钢笔。|数量放在笔前面
拥有物品|You/have/a toy car.|你有一辆玩具车。|你有用 You have
拥有物品|I/have/ten toes.|我有十根脚趾。|先说我有
描述外形|The duck/is/yellow.|这只鸭子是黄色的。|先说鸭子，再说颜色
描述外形|My ears/are/small.|我的耳朵很小。|两只耳朵用 are
描述外形|Its tail/is/long.|它的尾巴很长。|先说它的尾巴
描述外形|My shoes/are/black.|我的鞋是黑色的。|鞋子是复数，用 are
描述外形|The water/is/cold.|水很凉。|把冷暖放在 is 后面
  `);

  deck(2, 1, `
询问本领|Can/you/skate?|你会滑冰吗？|问会不会，先用 Can
询问本领|Can/he/swim?|他会游泳吗？|先问能不能，再说谁
询问本领|Can/a frog/jump?|青蛙会跳吗？|动作放在最后
询问本领|Can/she/draw?|她会画画吗？|把她放在 Can 后面
询问本领|Can/they/sing?|他们会唱歌吗？|问本领用 Can 开头
看见什么|I/see/a/red bus.|我看到一辆红色公交车。|红色公交车前加 a
看见什么|We/see/two/boats.|我们看到两条船。|先说数量，再说船
看见什么|I/see/a/white cat.|我看到一只白猫。|先说我看到
看见什么|We/see/five/stars.|我们看到五颗星星。|星星前面说几颗
看见什么|I/see/an/elephant.|我看到一头大象。|大象前用 an
日常动作|I/brush/my/teeth.|我刷牙。|刷用 brush
日常动作|We/go/to/school.|我们去上学。|去上学用 go to school
日常动作|I/open/a/book.|我打开一本书。|一本书先说 a
日常动作|We/play/a/game.|我们玩一个游戏。|玩用 play
日常动作|I/ride/my/bike.|我骑自行车。|先说骑，再说骑什么
  `);

  deck(2, 2, `
确认身份|Is/this/your/pencil?|这是你的铅笔吗？|问是不是，把 Is 放前面
确认身份|Is/that/a/whale?|那是一头鲸吗？|那是吗用 Is that 开头
确认身份|Are/you/a/student?|你是一名学生吗？|问你是不是用 Are you
确认身份|Is/she/your/teacher?|她是你的老师吗？|先说 Is，再说她
确认身份|Are/these/your/socks?|这些是你的袜子吗？|问这些用 Are these
位置关系|The ball/is/under/the bed.|球在床底下。|下面用 under
位置关系|My cat/is/on/the chair.|我的猫在椅子上。|上面用 on
位置关系|The fish/is/in/the bowl.|鱼在碗里。|里面用 in
位置关系|Your bag/is/behind/the door.|你的包在门后面。|后面用 behind
位置关系|The boat/is/by/the bridge.|船在桥边。|在旁边用 by
问候请求|May/I/come/in?|我可以进来吗？|请求允许用 May I
问候请求|How/are/you?|你好吗？|问好从 How 开始
问候请求|What/is/your/name?|你叫什么名字？|问什么用 What
问候请求|Can/I/have/some water?|我可以喝点水吗？|先问我可以吗
问候请求|How/old/are/you?|你几岁了？|问年龄先说 How old
  `);

  deck(3, 0, `
描述动物|A rabbit/has/two/long ears.|兔子有两只长耳朵。|一只兔子用 has
描述动物|My dog/has/a/short tail.|我的狗有一条短尾巴。|先说谁有
描述动物|Fish/can/swim.|鱼会游泳。|动作跟在 can 后面
描述动物|An elephant/has/a/long nose.|大象有长鼻子。|长鼻子前面用 a
描述动物|A bird/has/two/wings.|鸟有两只翅膀。|翅膀前面放数量
表达喜好|Do/you/like/bananas?|你喜欢香蕉吗？|问喜好用 Do you
表达喜好|I/do not/like/onions.|我不喜欢洋葱。|不喜欢用 do not like
表达喜好|We/love/playing/games.|我们爱玩游戏。|玩游戏用 playing games
表达喜好|Do/they/like/milk?|他们喜欢牛奶吗？|用 Do 开头问他们
表达喜好|I/like/drawing/pictures.|我喜欢画画。|喜欢后面接 drawing
课堂口令|Show/me/your/book.|给我看看你的书。|先说给谁看
课堂口令|Put on/your/coat.|穿上你的外套。|先说穿上，再说穿什么
课堂口令|Listen/to/your/teacher.|听老师讲。|听谁说用 Listen to
课堂口令|Point/to/the/window.|指一指窗户。|指向用 Point to
课堂口令|Write/your/name here.|在这里写下你的名字。|先说写，再说写什么
  `);

  deck(3, 1, `
提问找物|Where/is/my/eraser?|我的橡皮在哪里？|问地点先放 Where
提问找物|What/color/is/the light?|这盏灯是什么颜色？|问颜色用 What color
提问找物|Whose/cap/is/this?|这是谁的帽子？|问谁的，从 Whose 开始
提问找物|Where/are/your/keys?|你的钥匙在哪里？|多把钥匙要用 are
提问找物|What/is/in/the box?|盒子里有什么？|问有什么先说 What is
说数量|How many/kites/can/you/see?|你能看到几只风筝？|先说几只风筝
说数量|We/have/twelve/eggs.|我们有十二个鸡蛋。|数量放在鸡蛋前
说数量|There/are/three/red apples.|有三个红苹果。|有好几个用 There are
说数量|There/is/one/empty cup.|有一个空杯子。|一个用 There is
说数量|How many/pets/do/you/have?|你有几只宠物？|先问几只宠物
礼貌请求|Can/you/help/me?|你能帮我吗？|先问你能不能
礼貌请求|May/I/use/your ruler?|我能用一下你的尺子吗？|征求许可用 May I
礼貌请求|I/would/like/some juice.|我想喝点果汁。|想要用 would like
礼貌请求|Can/I/try/this hat on?|我能试戴这顶帽子吗？|试戴用 try 和 on
礼貌请求|Would/you/like/an orange?|你想要一个橙子吗？|请人吃东西先说 Would you
  `);

  deck(3, 2, `
日常作息|What/time/do/you/get up?|你几点起床？|问几点先说 What time
日常作息|I/have/breakfast/at seven.|我七点吃早饭。|先说吃早饭，最后说几点
日常作息|We/walk/to/the park.|我们步行去公园。|走到某处用 walk to
日常作息|It/is/time/for/lunch.|该吃午饭了。|该吃饭了用 time for
日常作息|When/do/you/go/to bed?|你什么时候睡觉？|问时间先说 When
第三人称|My brother/likes/to/play/chess.|我哥哥喜欢下国际象棋。|喜欢做用 likes to
第三人称|She/has/a/new/schoolbag.|她有一个新书包。|她有用 has
第三人称|Does/he/like/reading/books?|他喜欢看书吗？|问他喜不喜欢用 Does
第三人称|My dad/drives/a/blue/car.|爸爸开一辆蓝色小汽车。|把蓝色放在汽车前
第三人称|She/does not/eat/meat.|她不吃肉。|否定用 does not 加动词原形
相对位置|The library/is/next/to/the zoo.|图书馆就在动物园旁边。|紧挨着用 next to
相对位置|There/is/a bench/by/the lake.|湖边有一条长椅。|先说有，再说有什么
相对位置|The boy/is/in front/of/the bus.|男孩在公交车前面。|前面用 in front of
相对位置|Are/there/any/ducks/in the pond?|池塘里有鸭子吗？|有没有用 Are there
相对位置|The bird/is/between/the trees.|小鸟在两棵树之间。|在两者之间用 between
  `);
  // 四年级组合场景里的动作、时间、去向和物品。
  deck(4, 0, `
购物用语|How/much/is/this/coat?|这件外套多少钱？|问价格先说 How much
购物用语|Can/I/try on/these shoes?|我能试穿这双鞋吗？|先问能否，再说试穿什么
购物用语|I/need/a/pair/of socks.|我需要一双袜子。|一双用 a pair of
购物用语|How/much/are/those/gloves?|那双手套多少钱？|手套是复数，搭配 are
购物用语|Do/you/have/a/smaller one?|你们有小一点的吗？|先问有没有，再说大小
学校生活|Which/class/are/you/in?|你在哪个班？|哪个班放在句首
学校生活|We/have/a/new/math teacher.|我们有一位新数学老师。|先说一位新的，再说教什么
学校生活|Our classroom/is/on/the/second floor.|我们的教室在二楼。|在某层楼用 on
学校生活|It/is/time/to/go home.|该回家了。|该做某事用 time to
学校生活|What/do/you/have/on Monday?|你星期一上什么课？|星期前用 on
天气衣物|What/is/the weather/like today?|今天天气怎么样？|问天气用 What 和 like
天气衣物|It/is/too/hot/to run.|天太热了，没法跑步。|太热用 too hot
天气衣物|Is/it/cold/in/Beijing?|北京冷吗？|问天气先说 Is it
天气衣物|Take off/your/wet/shoes.|脱下你的湿鞋。|先说脱下，湿的放在鞋前
天气衣物|You/need/an/umbrella.|你需要一把伞。|伞前面用 an
  `);

  deck(4, 1, `
正在做什么|What/are/you/doing?|你在做什么？|问正在做什么用 doing
正在做什么|My sister/is/making/a/kite.|我姐姐正在做风筝。|正在做用 is making
正在做什么|Are/the children/playing/table tennis?|孩子们在打乒乓球吗？|先问 Are，再说谁
正在做什么|Who/is/feeding/the/ducks?|谁在喂鸭子？|谁在做用 Who is
正在做什么|The boys/are/not/swimming.|男孩们没在游泳。|否定词放在 are 后
问路指路|How/can/I/get/to the beach?|我怎样才能到海滩？|怎样用 How，到达用 get to
问路指路|Turn/left/at/the/traffic lights.|到红绿灯处左转。|先说往哪转
问路指路|Is/there/a bank/near/here?|这附近有银行吗？|附近用 near here
问路指路|Walk/across/the/wooden/bridge.|走过那座木桥。|从一边到另一边用 across
问路指路|The bus stop/is/across/from/the school.|公交车站在学校对面。|在对面用 across from
日常习惯|How/do/you/go/to school?|你怎么去上学？|问方式先说 How
日常习惯|My aunt/goes/to work/by/bus.|我阿姨乘公交车上班。|乘车用 by 加车名
日常习惯|What/does/your dad/do?|你爸爸是做什么工作的？|问职业用 What does
日常习惯|He/gets/up/at/six thirty.|他六点半起床。|具体时刻前用 at
日常习惯|Does/your brother/play/the/piano?|你哥哥弹钢琴吗？|问他用 Does，弹用原形
  `);

  deck(4, 2, `
想法与建议|Why/not/bring/a/map?|为什么不带张地图呢？|建议可以用 Why not
想法与建议|How/about/going/to/the zoo?|去动物园怎么样？|提议用 How about 加动名词
想法与建议|Would/you/like/to/join us?|你愿意加入我们吗？|愿意做用 like to
想法与建议|Shall/we/make/a/snowman?|我们堆个雪人好吗？|商量一起做用 Shall we
想法与建议|I/want/to/be/a pilot.|我想当飞行员。|想成为用 want to be
物品归属|Whose/yellow/boots/are/these?|这双黄色靴子是谁的？|先把谁的黄靴子连起来
物品归属|These/books/are/not/mine.|这些书不是我的。|我的用 mine 放最后
物品归属|Does/this/bag/belong/to you?|这个包是你的吗？|属于用 belong to
物品归属|Is/the/green/scarf/yours?|这条绿围巾是你的吗？|你的用 yours 放最后
物品归属|That/blue/bike/is/his.|那辆蓝色自行车是他的。|先找到那辆蓝色自行车
动作与状态|What/is/the girl/looking/for?|那个女孩正在找什么？|寻找用 look for
动作与状态|The baby/is/learning/to/walk.|宝宝正在学走路。|学做某事用 learn to
动作与状态|Can/you/hear/the birds/singing?|你能听见鸟儿在唱歌吗？|先说听见谁，再说它在做什么
动作与状态|We/are/getting/ready/for school.|我们在为上学做准备。|做好准备用 get ready
动作与状态|There/are/two boys/flying/kites.|有两个男孩在放风筝。|先说有两个男孩
  `);

  // 五年级从习惯和计划过渡到过去时，练习问答中动词的变化。
  deck(5, 0, `
频率习惯|How/often/do/you/go fishing?|你多久去钓一次鱼？|问频率用 How often
频率习惯|She/usually walks/to/school.|她通常步行上学。|去学校用 to school
频率习惯|We/go/swimming/twice/a week.|我们每周游两次泳。|每周两次先说次数
频率习惯|He/is/never/late/for class.|他上课从不迟到。|从不放在 is 后面
频率习惯|Does/she/often help/at/home?|她经常在家帮忙吗？|在家用 at home
日期季节|When/is/your/birthday?|你的生日是什么时候？|问时间用 When
日期季节|My birthday/is/in/June.|我的生日在六月。|月份前面用 in
日期季节|Which/season/do/you/like best?|你最喜欢哪个季节？|先问哪个季节
日期季节|What/do/you/do in winter?|你冬天做些什么？|第一个 do 用来提问
日期季节|The race/is/on/May/the first.|比赛在五月一日。|具体日期前用 on
能力与爱好|What/are/you/good/at?|你擅长什么？|擅长用 good at
能力与爱好|My cousin/enjoys/taking/photos.|我表姐喜欢拍照。|享受做某事用 enjoys 加动名词
能力与爱好|He/wants/to/learn/to skate.|他想学滑冰。|先说想学，再说学什么
能力与爱好|Can/you/show/me/how to swim?|你能教我怎么游泳吗？|先说教谁，再说教什么
能力与爱好|I/am/interested/in/science.|我对科学感兴趣。|感兴趣用 interested in
  `);

  deck(5, 1, `
未来计划|What/are/you/going/to buy?|你打算买什么？|打算做用 going to
未来计划|We/are/going/to/visit Grandma.|我们打算去看奶奶。|先说我们打算
未来计划|Will/it/rain/tomorrow?|明天会下雨吗？|问将来用 Will 开头
未来计划|Where/will/you/stay/tonight?|你今晚会住在哪里？|先问哪里，再放 will
未来计划|I/will/not/forget/your name.|我不会忘记你的名字。|不会用 will not
比较事物|Which/is/heavier/than/this box?|哪一个比这个箱子重？|更重放在 than 前面
比较事物|My bag/is/lighter/than/yours.|我的包比你的轻。|比你的用 than yours
比较事物|This rope/is/as/long/as that one.|这根绳子和那根一样长。|一样长用 as long as
比较事物|Who/is/taller/than/Ben?|谁比本高？|问谁更高先说 Who is
比较事物|This is/the/oldest/tree/in our park.|这是我们公园里最老的树。|最老的前面加 the
健康建议|What/is/wrong/with/your leg?|你的腿怎么了？|问怎么了用 wrong with
健康建议|You/should/drink/more/water.|你应该多喝水。|应该后面用动词原形
健康建议|You/should/not/eat/too much candy.|你不应该吃太多糖。|把 not 放在应该后面
健康建议|I/have/to/see/a dentist.|我得去看牙医。|不得不用 have to
健康建议|Remember/to/wash/your hands/before meals.|记得饭前洗手。|记得去做用 Remember to
  `);

  deck(5, 2, `
过去经历|Where/did/you/go/on holiday?|你假期去了哪里？|过去的提问用 did 加原形
过去经历|We/went to/the/beach/by train.|我们坐火车去了海滩。|先说去哪儿，再说怎么去
过去经历|Did/you/take/any/photos?|你拍照片了吗？|问过去用 Did，拍用原形
过去经历|I/did/not/see/any dolphins.|我没看到海豚。|过去没做用 did not
过去经历|What/did/you/have/for breakfast?|你早饭吃了什么？|早餐吃什么用 have 和 for
过去状态|Why/were/you/late/for school?|你上学为什么迟到了？|问之前的状态用 were
过去状态|There/was/no/bridge/here before.|以前这儿没有桥。|过去没有用 There was no
过去状态|Was/your sister/at/home/yesterday?|你姐姐昨天在家吗？|问她过去在哪用 Was
过去状态|The streets/were/not/as busy/as they are now.|以前街道没现在这么繁忙。|不如用 not as 和 as
过去状态|How/was/your/trip/to the farm?|你去农场玩得怎么样？|问旅行如何用 How was
说明原因|Why/do/you/like/this book?|你为什么喜欢这本书？|问原因从 Why 开始
说明原因|I/stayed/home/because/it was raining.|因为在下雨，我待在家里。|先说做了什么，再接原因
说明原因|She/was/tired/so/she went to bed.|她很累，所以就去睡了。|所以用 so 连接结果
说明原因|He/runs every day/to/keep/fit.|他每天跑步来保持健康。|目的用 to 加动作
说明原因|We/need/a light/to/see in the dark.|我们需要灯才能在暗处看清。|先说需要什么，再说用途
  `);

  // 六年级让时态、程度和从句的线索真正参与排序。
  deck(6, 0, `
过去经历|How/did/you/get/to the island?|你怎么到那座岛上的？|问过去怎么去用 How did
过去经历|She/bought/a gift/for/her best friend.|她给最好的朋友买了礼物。|先说买了什么，再说给谁
过去经历|What/time/did/the show/start?|演出几点开始的？|时间放前面，开始用原形
过去经历|My brother/taught/me/how/to surf.|我哥哥教会了我冲浪。|先说教谁，再说怎么做
过去经历|We/did/not/know/the way/back.|我们当时不认识回去的路。|过去不知道用 did not
比较程度|Your kite/flies/much/higher/than/mine.|你的风筝比我的飞得高得多。|高得多用 much higher
比较程度|Which/animal/is/the/fastest/on land?|陆地上哪种动物跑得最快？|先问哪种动物，最快前加 the
比较程度|I/am/three years/older/than/my sister.|我比妹妹大三岁。|大几岁放在 older 前
比较程度|This test/was/easier/than/I expected.|这次考试比我预想的容易。|比预想的用 than 接小句
比较程度|My room/is/not/as big/as/yours.|我的房间没有你的大。|不如用 not as 和 as
未来计划|When/will/the next/train/arrive?|下一班火车什么时候到？|问将来的时间用 When will
未来计划|Who/is/going/to/feed/the cat?|谁打算喂猫？|谁打算用 Who is going to
未来计划|How long/will/you/stay/in London?|你会在伦敦待多久？|问时长用 How long
未来计划|We/plan/to/build/a tree house.|我们计划建一间树屋。|计划做用 plan to
未来计划|What/will/the weather/be/like tomorrow?|明天天气会怎么样？|将来的天气用 will 和 be
  `);

  deck(6, 1, `
时间与条件|I/will/call/you/when/I get home.|我到家后会给你打电话。|先说会做什么，再接时间
时间与条件|We/can/go outside/if/it stops/raining.|如果雨停了，我们就能出去。|用 if 引出条件
时间与条件|What/will/you/do/if/it rains?|如果下雨，你会做什么？|先提问，再用 if 说条件
时间与条件|Please/turn off/the lights/before/you leave.|请在离开前关灯。|离开前用 before 接小句
时间与条件|I/was/reading/when/the phone/rang.|电话响时，我正在看书。|当时正在看书用 was reading
提问与转述|Do/you/know/where/the station/is?|你知道车站在哪里吗？|where 后先说车站，再放 is
提问与转述|Can/you/tell/me/how/to get there?|你能告诉我怎么到那里吗？|先说告诉我，再说怎么去
提问与转述|I/wonder/what/is inside/the box.|我想知道盒子里是什么。|我想知道用 I wonder
提问与转述|Do/you/remember/what/he/said?|你记得他说了什么吗？|what 后先放 he 再放动词
提问与转述|She/thinks/that/the story/is/true.|她认为这个故事是真的。|that 后面接她的看法
程度与数量|The box/is/too/heavy/for me to/lift.|箱子太重了，我抬不动。|太重抬不动用 too 和 to
程度与数量|She/is/old/enough/to/travel alone.|她已经到了能独自旅行的年纪。|足够大用 old enough
程度与数量|How/many/bottles/of/water/do we need?|我们需要几瓶水？|先问多少瓶，再接水
程度与数量|There/is/not/enough/room/for us.|没那么多地方容下我们。|足够的空间用 enough room
程度与数量|How/much/time/do/we/have left?|我们还剩多少时间？|时间用 much 来问
  `);

  deck(6, 2, `
时间与条件|We/will/miss/the boat/if/we leave late.|如果出发晚了，我们就赶不上船。|主句用将来时，条件用现在时
时间与条件|What/were/you/doing/when/I called?|我打电话时你正在做什么？|过去正在做用 were doing
时间与条件|He/could/not/swim/until/he was ten.|他直到十岁才会游泳。|直到……才用 not 和 until
时间与条件|I/will/wait/here/until/you come back.|我会在这里等到你回来。|等到某时用 until
时间与条件|Can/you/feed/my cat/while/I am away?|我不在时，你能帮忙喂猫吗？|在某段时间用 while
提问与转述|Could/you/tell me/when/the shop/opens?|你能告诉我商店几点开门吗？|when 后先说商店，再放动词
提问与转述|I/want/to know/why/she/left early.|我想知道她为什么提前走了。|why 后面按陈述顺序说
提问与转述|Do/you/know/how far/it is/from here?|你知道从这里过去有多远吗？|问多远用 how far 再接陈述句
提问与转述|Nobody/knows/where/the key/is hidden.|没人知道钥匙藏在哪里。|where 后先说钥匙
提问与转述|Can/you/guess/which team/won/the game?|你能猜出哪支队赢了比赛吗？|先说猜，再问哪支队
经历与变化|Have/you/ever/seen/a real/whale?|你见过真正的鲸吗？|问有没有过用 Have you ever
经历与变化|I/have/never/been/to/Australia.|我从没去过澳大利亚。|去过用 been to
经历与变化|How/long/have/you/lived/here?|你在这里住了多久了？|问持续多久用 How long
经历与变化|We/have already/finished/our/science/project.|我们已经完成了科学项目。|先说已经，再说完成了什么
经历与变化|Our town/has/changed/a lot/since/last year.|从去年起，我们镇变化很大。|自从某时用 since
  `);
  return lines;
})();
// Phrase garden · generated by tools/phrase-garden.cjs
(()=>{
 const rows=`1|0|This is/a fox.|这是一只狐狸。|介绍眼前的小动物|认动物|ln10-0
1|0|That is/a puppet.|那是一个手偶。|说远处的用 that|指物品|ln10-1
1|0|One/orange!|一个橙子！|数量在前，物品在后|说数量|ln10-2
1|0|Two/cows!|两头奶牛！|两个以上要用复数|说数量|ln10-3
1|0|My/card!|我的卡片！|先说谁的|找物品|ln10-4
1|0|My brother/is here.|我的哥哥来了。|先说谁在这里|介绍家人|ln10-5
1|0|Look at/the otter!|看那只水獭！|先说看，再说看什么|看一看|ln10-6
1|0|I have/a top.|我有一个陀螺。|先说谁有，再说东西|说拥有|ln10-7
1|0|It/is/green.|它是绿色的。|说颜色要用 is|认颜色|ln10-8
1|0|I/am/hot.|我很热。|说自己怎么样用 am|说状态|ln10-9
1|0|I can/cook.|我会做饭。|先说谁会，再说动作|会做什么|ln10-10
1|0|I like/watermelons.|我喜欢西瓜。|谁喜欢什么|说喜欢|ln10-11
1|0|Try/some chocolate.|尝尝巧克力。|先说尝一尝|点餐|ln10-12
1|0|I see/a plant.|我看见一株植物。|先说谁看见|看一看|ln10-13
1|0|This is/my plate.|这是我的盘子。|先说这是，再说归谁|找物品|ln10-14
1|0|The pig/is small.|这头猪很小。|先说小动物，再说大小|认动物|ln10-15
1|0|This is/a monkey.|这是一只猴子。|介绍眼前的小动物|认动物|ln10-0
1|0|That is/a pencil.|那是一支铅笔。|说远处的用 that|指物品|ln10-1
1|0|One/kiwi!|一个猕猴桃！|数量在前，物品在后|说数量|ln10-2
1|0|Two/mice!|两只老鼠！|两个以上要用复数|说数量|ln10-3
1|0|My/map!|我的地图！|先说谁的|找物品|ln10-4
1|0|My mom/is here.|我的妈妈来了。|先说谁在这里|介绍家人|ln10-5
1|0|Look at/the chick!|看那只小鸡！|先说看，再说看什么|看一看|ln10-6
1|0|I have/a robot.|我有一个机器人。|先说谁有，再说东西|说拥有|ln10-7
1|0|It/is/yellow.|它是黄色的。|说颜色要用 is|认颜色|ln10-8
1|0|I/am/strong.|我很强壮。|说自己怎么样用 am|说状态|ln10-9
1|0|I like/coconuts.|我喜欢椰子。|谁喜欢什么|说喜欢|ln10-11
1|0|Try/some honey.|尝尝蜂蜜。|先说尝一尝|点餐|ln10-12
1|0|I see/a tree.|我看见一棵树。|先说谁看见|看一看|ln10-13
1|0|This is/my watch.|这是我的手表。|先说这是，再说归谁|找物品|ln10-14
1|0|The frog/is small.|这只青蛙很小。|先说小动物，再说大小|认动物|ln10-15
1|0|This is/a dog.|这是一只狗。|介绍眼前的小动物|认动物|ln10-0
1|0|That is/a top.|那是一个陀螺。|说远处的用 that|指物品|ln10-1
1|0|One/strawberry!|一颗草莓！|数量在前，物品在后|说数量|ln10-2
1|0|Two/hens!|两只母鸡！|两个以上要用复数|说数量|ln10-3
1|0|My/pencil case!|我的铅笔盒！|先说谁的|找物品|ln10-4
1|0|My neighbor/is here.|我的邻居来了。|先说谁在这里|介绍家人|ln10-5
1|0|Look at/the elephant!|看那头大象！|先说看，再说看什么|看一看|ln10-6
1|0|I have/a balloon.|我有一个气球。|先说谁有，再说东西|说拥有|ln10-7
1|0|It/is/white.|它是白色的。|说颜色要用 is|认颜色|ln10-8
1|0|I/am/quiet.|我很安静。|说自己怎么样用 am|说状态|ln10-9
1|0|I can/read.|我会阅读。|先说谁会，再说动作|会做什么|ln10-10
1|0|I like/hamburgers.|我喜欢汉堡。|谁喜欢什么|说喜欢|ln10-11
1|0|Try/some pork.|尝尝猪肉。|先说尝一尝|点餐|ln10-12
1|0|I see/a field.|我看见一片田地。|先说谁看见|看一看|ln10-13
1|0|This is/my toy boat.|这是我的玩具船。|先说这是，再说归谁|找物品|ln10-14
1|0|The puppy/is small.|这只小狗很小。|先说小动物，再说大小|认动物|ln10-15
1|0|This is/a parrot.|这是一只鹦鹉。|介绍眼前的小动物|认动物|ln10-0
1|0|That is/a pencil case.|那是一个铅笔盒。|说远处的用 that|指物品|ln10-1
1|0|One/pineapple!|一个菠萝！|数量在前，物品在后|说数量|ln10-2
1|0|Two/geese!|两只鹅！|两个以上要用复数|说数量|ln10-3
1|0|My/crayon!|我的蜡笔！|先说谁的|找物品|ln10-4
1|0|My uncle/is here.|我的叔叔来了。|先说谁在这里|介绍家人|ln10-5
1|0|Look at/the snake!|看那条蛇！|先说看，再说看什么|看一看|ln10-6
1|0|I have/a puppet.|我有一个手偶。|先说谁有，再说东西|说拥有|ln10-7
1|0|I/am/busy.|我很忙。|说自己怎么样用 am|说状态|ln10-9
1|0|I like/carrots.|我喜欢胡萝卜。|谁喜欢什么|说喜欢|ln10-11
1|0|Try/some beef.|尝尝牛肉。|先说尝一尝|点餐|ln10-12
1|0|I see/a hill.|我看见一座小山。|先说谁看见|看一看|ln10-13
1|0|This is/my bottle.|这是我的瓶子。|先说这是，再说归谁|找物品|ln10-14
1|0|The dog/is small.|这只狗很小。|先说小动物，再说大小|认动物|ln10-15
1|0|This is/a hamster.|这是一只仓鼠。|介绍眼前的小动物|认动物|ln10-0
1|0|That is/a book.|那是一本书。|说远处的用 that|指物品|ln10-1
1|0|One/peach!|一个桃子！|数量在前，物品在后|说数量|ln10-2
1|0|Two/horses!|两匹马！|两个以上要用复数|说数量|ln10-3
1|0|My/pencil!|我的铅笔！|先说谁的|找物品|ln10-4
1|0|My classmate/is here.|我的同学来了。|先说谁在这里|介绍家人|ln10-5
1|0|Look at/the fox!|看那只狐狸！|先说看，再说看什么|看一看|ln10-6
1|0|I have/a kite.|我有一只风筝。|先说谁有，再说东西|说拥有|ln10-7
1|0|It/is/brown.|它是棕色的。|说颜色要用 is|认颜色|ln10-8
1|0|I/am/tired.|我很累。|说自己怎么样用 am|说状态|ln10-9
1|0|I can/ride.|我会骑车。|先说谁会，再说动作|会做什么|ln10-10
1|0|I like/lemons.|我喜欢柠檬。|谁喜欢什么|说喜欢|ln10-11
1|0|Try/some water.|尝尝水。|先说尝一尝|点餐|ln10-12
1|0|I see/a river.|我看见一条河。|先说谁看见|看一看|ln10-13
1|0|This is/my gift.|这是我的礼物。|先说这是，再说归谁|找物品|ln10-14
1|0|The goose/is small.|这只鹅很小。|先说小动物，再说大小|认动物|ln10-15
1|0|This is/a goat.|这是一只山羊。|介绍眼前的小动物|认动物|ln10-0
1|0|That is/an eraser.|那是一块橡皮。|说远处的用 that|指物品|ln10-1
1|0|One/cherry!|一颗樱桃！|数量在前，物品在后|说数量|ln10-2
1|0|Two/pigs!|两头猪！|两个以上要用复数|说数量|ln10-3
1|0|My/stamp!|我的邮票！|先说谁的|找物品|ln10-4
1|0|My best friend/is here.|我的好朋友来了。|先说谁在这里|介绍家人|ln10-5
1|0|Look at/the duck!|看那只鸭子！|先说看，再说看什么|看一看|ln10-6
1|0|I have/a block.|我有一块积木。|先说谁有，再说东西|说拥有|ln10-7
1|0|It/is/pink.|它是粉色的。|说颜色要用 is|认颜色|ln10-8
1|0|I can/walk.|我会走路。|先说谁会，再说动作|会做什么|ln10-10
1|0|I like/bananas.|我喜欢香蕉。|谁喜欢什么|说喜欢|ln10-11
1|0|Try/some soup.|尝尝汤。|先说尝一尝|点餐|ln10-12
1|0|I see/a lake.|我看见一个湖。|先说谁看见|看一看|ln10-13
1|0|This is/my drum.|这是我的鼓。|先说这是，再说归谁|找物品|ln10-14
1|0|The cat/is small.|这只猫很小。|先说小动物，再说大小|认动物|ln10-15
1|0|This is/a duck.|这是一只鸭子。|介绍眼前的小动物|认动物|ln10-0
1|0|That is/a block.|那是一块积木。|说远处的用 that|指物品|ln10-1
1|0|One/pear!|一个梨！|数量在前，物品在后|说数量|ln10-2
1|0|Two/turtles!|两只乌龟！|两个以上要用复数|说数量|ln10-3
1|0|My/sticker!|我的贴纸！|先说谁的|找物品|ln10-4
1|0|My friend/is here.|我的朋友来了。|先说谁在这里|介绍家人|ln10-5
1|0|Look at/the dog!|看那只狗！|先说看，再说看什么|看一看|ln10-6
1|0|I have/a toy train.|我有一列玩具火车。|先说谁有，再说东西|说拥有|ln10-7
1|0|It/is/black.|它是黑色的。|说颜色要用 is|认颜色|ln10-8
1|0|I/am/smart.|我很聪明。|说自己怎么样用 am|说状态|ln10-9
1|0|I can/climb.|我会爬高。|先说谁会，再说动作|会做什么|ln10-10
1|0|I like/hot dogs.|我喜欢热狗。|谁喜欢什么|说喜欢|ln10-11
1|0|Try/some milk.|尝尝牛奶。|先说尝一尝|点餐|ln10-12
1|0|I see/a waterfall.|我看见一道瀑布。|先说谁看见|看一看|ln10-13
1|0|This is/my key.|这是我的钥匙。|先说这是，再说归谁|找物品|ln10-14
1|0|The hamster/is small.|这只仓鼠很小。|先说小动物，再说大小|认动物|ln10-15
1|0|This is/a hen.|这是一只母鸡。|介绍眼前的小动物|认动物|ln10-0
1|0|That is/a sticker.|那是一张贴纸。|说远处的用 that|指物品|ln10-1
1|0|One/melon!|一个甜瓜！|数量在前，物品在后|说数量|ln10-2
1|0|Two/chicks!|两只小鸡！|两个以上要用复数|说数量|ln10-3
1|0|My/brush!|我的画笔！|先说谁的|找物品|ln10-4
1|0|My cousin/is here.|我的表弟来了。|先说谁在这里|介绍家人|ln10-5
1|0|Look at/the tiger!|看那只老虎！|先说看，再说看什么|看一看|ln10-6
1|0|I have/a teddy bear.|我有一只玩具熊。|先说谁有，再说东西|说拥有|ln10-7
1|0|It/is/purple.|它是紫色的。|说颜色要用 is|认颜色|ln10-8
1|0|I can/write.|我会写字。|先说谁会，再说动作|会做什么|ln10-10
1|0|I like/pies.|我喜欢馅饼。|谁喜欢什么|说喜欢|ln10-11
1|0|Try/some chicken.|尝尝鸡肉。|先说尝一尝|点餐|ln10-12
1|0|I see/a rock.|我看见一块岩石。|先说谁看见|看一看|ln10-13
1|0|This is/my balloon.|这是我的气球。|先说这是，再说归谁|找物品|ln10-14
1|0|The goat/is small.|这只山羊很小。|先说小动物，再说大小|认动物|ln10-15
1|0|This is/an elephant.|这是一头大象。|介绍眼前的小动物|认动物|ln10-0
1|0|That is/a ruler.|那是一把尺子。|说远处的用 that|指物品|ln10-1
1|0|One/watermelon!|一个西瓜！|数量在前，物品在后|说数量|ln10-2
1|0|Two/cats!|两只猫！|两个以上要用复数|说数量|ln10-3
1|0|My/box!|我的盒子！|先说谁的|找物品|ln10-4
1|0|My aunt/is here.|我的阿姨来了。|先说谁在这里|介绍家人|ln10-5
1|0|Look at/the wolf!|看那匹狼！|先说看，再说看什么|看一看|ln10-6
1|0|I have/a drum.|我有一面鼓。|先说谁有，再说东西|说拥有|ln10-7
1|0|It/is/gray.|它是灰色的。|说颜色要用 is|认颜色|ln10-8
1|0|I/am/ready.|我已准备好了。|说自己怎么样用 am|说状态|ln10-9
1|0|I like/cucumbers.|我喜欢黄瓜。|谁喜欢什么|说喜欢|ln10-11
1|0|Try/some corn.|尝尝玉米。|先说尝一尝|点餐|ln10-12
1|0|I see/a pond.|我看见一个池塘。|先说谁看见|看一看|ln10-13
1|0|This is/my camera.|这是我的相机。|先说这是，再说归谁|找物品|ln10-14
1|0|The mouse/is small.|这只老鼠很小。|先说小动物，再说大小|认动物|ln10-15
1|0|This is/a frog.|这是一只青蛙。|介绍眼前的小动物|认动物|ln10-0
1|0|That is/a toy car.|那是一辆玩具车。|说远处的用 that|指物品|ln10-1
1|0|One/egg!|一枚鸡蛋！|数量在前，物品在后|说数量|ln10-2
1|0|Two/puppies!|两只小狗！|两个以上要用复数|说数量|ln10-3
1|0|My/picture!|我的画！|先说谁的|找物品|ln10-4
1|0|My sister/is here.|我的姐姐来了。|先说谁在这里|介绍家人|ln10-5
1|0|Look at/the seal!|看那只海豹！|先说看，再说看什么|看一看|ln10-6
1|0|I have/a toy.|我有一件玩具。|先说谁有，再说东西|说拥有|ln10-7
1|0|It/is/orange.|它是橙色的。|说颜色要用 is|认颜色|ln10-8
1|0|I like/plums.|我喜欢李子。|谁喜欢什么|说喜欢|ln10-11
1|0|Try/some cheese.|尝尝奶酪。|先说尝一尝|点餐|ln10-12
1|0|I see/a star.|我看见一颗星星。|先说谁看见|看一看|ln10-13
1|0|This is/my bowl.|这是我的碗。|先说这是，再说归谁|找物品|ln10-14
1|0|The horse/is small.|这匹马很小。|先说小动物，再说大小|认动物|ln10-15
1|0|This is/a lion.|这是一头狮子。|介绍眼前的小动物|认动物|ln10-0
1|0|That is/a toy boat.|那是一艘玩具船。|说远处的用 that|指物品|ln10-1
1|0|One/grape!|一颗葡萄！|数量在前，物品在后|说数量|ln10-2
1|0|Two/hamsters!|两只仓鼠！|两个以上要用复数|说数量|ln10-3
1|0|My/eraser!|我的橡皮！|先说谁的|找物品|ln10-4
1|0|My grandma/is here.|我的奶奶来了。|先说谁在这里|介绍家人|ln10-5
1|0|Look at/the goat!|看那只山羊！|先说看，再说看什么|看一看|ln10-6
1|0|I have/a ball.|我有一个球。|先说谁有，再说东西|说拥有|ln10-7
1|0|It/is/blue.|它是蓝色的。|说颜色要用 is|认颜色|ln10-8
1|0|I/am/nice.|我很友善。|说自己怎么样用 am|说状态|ln10-9
1|0|I can/skate.|我会滑冰。|先说谁会，再说动作|会做什么|ln10-10
1|0|I like/tomatoes.|我喜欢番茄。|谁喜欢什么|说喜欢|ln10-11
1|0|Try/some fish.|尝尝鱼肉。|先说尝一尝|点餐|ln10-12
1|1|This/is/my uncle.|这是我的叔叔。|先说这是，再说是谁|介绍家人|ln11-0
1|1|She/is/a dancer.|她是一名舞者。|职业前有一个小词|介绍职业|ln11-1
1|1|Is/it/a snake?|它是一条蛇吗？|问是不是，把 is 放前面|认动物|ln11-2
1|1|Here is/your towel.|你的毛巾在这儿。|用 here 引出东西|找物品|ln11-4
1|1|I see/three/grapes.|我看见三颗葡萄。|数量词放在物品前|说数量|ln11-5
1|1|He/has/a robot.|他有一个机器人。|他有要用 has|说拥有|ln11-6
1|1|We/like/frogs.|我们喜欢青蛙。|谁喜欢哪种小动物|说喜欢|ln11-7
1|1|An orange/ball!|一个橙色的球！|颜色词放在物品前|认颜色|ln11-8
1|1|You/are/polite.|你很有礼貌。|先说你，再说怎么样|说状态|ln11-9
1|1|Can/you/walk?|你会走路吗？|问会不会要把 can 放前面|会做什么|ln11-10
1|1|Please/wash the apple.|请洗苹果。|请字开头，再说动作|听指令|ln11-11
1|1|I/want/a watermelon.|我想要一个西瓜。|先说我要，再说食物|点餐|ln11-12
1|1|Point to/the radio.|指一指那台收音机。|先说指向，再说物品|看一看|ln11-13
1|1|There is/a dolphin.|那里有一只海豚。|用 there 介绍远处的东西|看一看|ln11-14
1|1|This/is/my friend.|这是我的朋友。|先说这是，再说是谁|介绍家人|ln11-0
1|1|She/is/a worker.|她是一名工人。|职业前有一个小词|介绍职业|ln11-1
1|1|Is/it/a wolf?|它是一匹狼吗？|问是不是，把 is 放前面|认动物|ln11-2
1|1|Where is/my crayon?|我的蜡笔在哪儿？|先问在哪里|找物品|ln11-3
1|1|Here is/your key.|你的钥匙在这儿。|用 here 引出东西|找物品|ln11-4
1|1|I see/three/eggs.|我看见三枚鸡蛋。|数量词放在物品前|说数量|ln11-5
1|1|He/has/a spoon.|他有一把勺子。|他有要用 has|说拥有|ln11-6
1|1|We/like/goats.|我们喜欢山羊。|谁喜欢哪种小动物|说喜欢|ln11-7
1|1|A gray/ball!|一个灰色的球！|颜色词放在物品前|认颜色|ln11-8
1|1|You/are/brave.|你很勇敢。|先说你，再说怎么样|说状态|ln11-9
1|1|Can/you/climb?|你会爬高吗？|问会不会要把 can 放前面|会做什么|ln11-10
1|1|Please/sit down.|请坐下。|请字开头，再说动作|听指令|ln11-11
1|1|I/want/a melon.|我想要一个甜瓜。|先说我要，再说食物|点餐|ln11-12
1|1|Point to/the sofa.|指一指那张沙发。|先说指向，再说物品|看一看|ln11-13
1|1|There is/an octopus.|那里有一只章鱼。|用 there 介绍远处的东西|看一看|ln11-14
1|1|This/is/my best friend.|这是我的好朋友。|先说这是，再说是谁|介绍家人|ln11-0
1|1|She/is/a driver.|她是一名司机。|职业前有一个小词|介绍职业|ln11-1
1|1|Is/it/a tiger?|它是一只老虎吗？|问是不是，把 is 放前面|认动物|ln11-2
1|1|Where is/my block?|我的积木在哪儿？|先问在哪里|找物品|ln11-3
1|1|Here is/your button.|你的纽扣在这儿。|用 here 引出东西|找物品|ln11-4
1|1|I see/three/sandwiches.|我看见三个三明治。|数量词放在物品前|说数量|ln11-5
1|1|He/has/a balloon.|他有一个气球。|他有要用 has|说拥有|ln11-6
1|1|We/like/chicks.|我们喜欢小鸡。|谁喜欢哪种小动物|说喜欢|ln11-7
1|1|A pink/ball!|一个粉色的球！|颜色词放在物品前|认颜色|ln11-8
1|1|You/are/funny.|你很风趣。|先说你，再说怎么样|说状态|ln11-9
1|1|Can/you/run?|你会跑步吗？|问会不会要把 can 放前面|会做什么|ln11-10
1|1|Please/clap your hands.|请拍手。|请字开头，再说动作|听指令|ln11-11
1|1|I/want/a kiwi.|我想要一个猕猴桃。|先说我要，再说食物|点餐|ln11-12
1|1|Point to/the shelf.|指一指那个架子。|先说指向，再说物品|看一看|ln11-13
1|1|There is/a shell.|那里有一枚贝壳。|用 there 介绍远处的东西|看一看|ln11-14
1|1|She/is/an actor.|她是一名演员。|职业前有一个小词|介绍职业|ln11-1
1|1|Is/it/a giraffe?|它是一只长颈鹿吗？|问是不是，把 is 放前面|认动物|ln11-2
1|1|Where is/my puzzle?|我的拼图在哪儿？|先问在哪里|找物品|ln11-3
1|1|Here is/your bell.|你的铃铛在这儿。|用 here 引出东西|找物品|ln11-4
1|1|I see/three/hamburgers.|我看见三个汉堡。|数量词放在物品前|说数量|ln11-5
1|1|He/has/a fan.|他有一把扇子。|他有要用 has|说拥有|ln11-6
1|1|We/like/ducks.|我们喜欢鸭子。|谁喜欢哪种小动物|说喜欢|ln11-7
1|1|A blue/ball!|一个蓝色的球！|颜色词放在物品前|认颜色|ln11-8
1|1|You/are/fine.|你很好。|先说你，再说怎么样|说状态|ln11-9
1|1|Can/you/jump?|你会跳跃吗？|问会不会要把 can 放前面|会做什么|ln11-10
1|1|Please/look up.|请抬头看。|请字开头，再说动作|听指令|ln11-11
1|1|I/want/a cherry.|我想要一颗樱桃。|先说我要，再说食物|点餐|ln11-12
1|1|Point to/the piano.|指一指那架钢琴。|先说指向，再说物品|看一看|ln11-13
1|1|There is/a seagull.|那里有一只海鸥。|用 there 介绍远处的东西|看一看|ln11-14
1|1|This/is/my mom.|这是我的妈妈。|先说这是，再说是谁|介绍家人|ln11-0
1|1|She/is/a farmer.|她是一名农民。|职业前有一个小词|介绍职业|ln11-1
1|1|Is/it/a camel?|它是一头骆驼吗？|问是不是，把 is 放前面|认动物|ln11-2
1|1|Where is/my book?|我的书在哪儿？|先问在哪里|找物品|ln11-3
1|1|Here is/your book.|你的书在这儿。|用 here 引出东西|找物品|ln11-4
1|1|I see/three/kiwis.|我看见三个猕猴桃。|数量词放在物品前|说数量|ln11-5
1|1|He/has/a ball.|他有一个球。|他有要用 has|说拥有|ln11-6
1|1|We/like/hamsters.|我们喜欢仓鼠。|谁喜欢哪种小动物|说喜欢|ln11-7
1|1|A black/ball!|一个黑色的球！|颜色词放在物品前|认颜色|ln11-8
1|1|You/are/scared.|你很害怕。|先说你，再说怎么样|说状态|ln11-9
1|1|Can/you/sing?|你会唱歌吗？|问会不会要把 can 放前面|会做什么|ln11-10
1|1|Please/raise your hand.|请举手。|请字开头，再说动作|听指令|ln11-11
1|1|I/want/an apple.|我想要一个苹果。|先说我要，再说食物|点餐|ln11-12
1|1|Point to/the table.|指一指那张桌子。|先说指向，再说物品|看一看|ln11-13
1|1|There is/a ship.|那里有一艘轮船。|用 there 介绍远处的东西|看一看|ln11-14
1|1|This/is/my grandpa.|这是我的爷爷。|先说这是，再说是谁|介绍家人|ln11-0
1|1|She/is/an artist.|她是一名画家。|职业前有一个小词|介绍职业|ln11-1
1|1|Is/it/a monkey?|它是一只猴子吗？|问是不是，把 is 放前面|认动物|ln11-2
1|1|Where is/my ball?|我的球在哪儿？|先问在哪里|找物品|ln11-3
1|1|Here is/your notebook.|你的笔记本在这儿。|用 here 引出东西|找物品|ln11-4
1|1|I see/three/tomatoes.|我看见三个番茄。|数量词放在物品前|说数量|ln11-5
1|1|He/has/a block.|他有一块积木。|他有要用 has|说拥有|ln11-6
1|1|We/like/dogs.|我们喜欢狗。|谁喜欢哪种小动物|说喜欢|ln11-7
1|1|A green/ball!|一个绿色的球！|颜色词放在物品前|认颜色|ln11-8
1|1|You/are/ready.|你已准备好了。|先说你，再说怎么样|说状态|ln11-9
1|1|Please/come here.|请过来。|请字开头，再说动作|听指令|ln11-11
1|1|I/want/a strawberry.|我想要一颗草莓。|先说我要，再说食物|点餐|ln11-12
1|1|Point to/the clock.|指一指那个钟。|先说指向，再说物品|看一看|ln11-13
1|1|There is/an island.|那里有一座岛。|用 there 介绍远处的东西|看一看|ln11-14
1|1|This/is/my classmate.|这是我的同学。|先说这是，再说是谁|介绍家人|ln11-0
1|1|She/is/a vet.|她是一名兽医。|职业前有一个小词|介绍职业|ln11-1
1|1|Is/it/a seal?|它是一只海豹吗？|问是不是，把 is 放前面|认动物|ln11-2
1|1|Where is/my teddy bear?|我的玩具熊在哪儿？|先问在哪里|找物品|ln11-3
1|1|Here is/your crayon.|你的蜡笔在这儿。|用 here 引出东西|找物品|ln11-4
1|1|I see/three/plums.|我看见三个李子。|数量词放在物品前|说数量|ln11-5
1|1|He/has/a ring.|他有一枚戒指。|他有要用 has|说拥有|ln11-6
1|1|We/like/kittens.|我们喜欢小猫。|谁喜欢哪种小动物|说喜欢|ln11-7
1|1|A yellow/ball!|一个黄色的球！|颜色词放在物品前|认颜色|ln11-8
1|1|You/are/hungry.|你很饿。|先说你，再说怎么样|说状态|ln11-9
1|1|Can/you/write?|你会写字吗？|问会不会要把 can 放前面|会做什么|ln11-10
1|1|Please/take a seat.|请入座。|请字开头，再说动作|听指令|ln11-11
1|1|I/want/a pineapple.|我想要一个菠萝。|先说我要，再说食物|点餐|ln11-12
1|1|Point to/the chair.|指一指那把椅子。|先说指向，再说物品|看一看|ln11-13
1|1|There is/a wave.|那里有一道海浪。|用 there 介绍远处的东西|看一看|ln11-14
1|1|This/is/my brother.|这是我的哥哥。|先说这是，再说是谁|介绍家人|ln11-0
1|1|She/is/a teacher.|她是一名老师。|职业前有一个小词|介绍职业|ln11-1
1|1|Is/it/a duck?|它是一只鸭子吗？|问是不是，把 is 放前面|认动物|ln11-2
1|1|Where is/my kite?|我的风筝在哪儿？|先问在哪里|找物品|ln11-3
1|1|Here is/your brush.|你的画笔在这儿。|用 here 引出东西|找物品|ln11-4
1|1|I see/three/pears.|我看见三个梨。|数量词放在物品前|说数量|ln11-5
1|1|He/has/a gift.|他有一份礼物。|他有要用 has|说拥有|ln11-6
1|1|We/like/horses.|我们喜欢马。|谁喜欢哪种小动物|说喜欢|ln11-7
1|1|A purple/ball!|一个紫色的球！|颜色词放在物品前|认颜色|ln11-8
1|1|You/are/honest.|你很诚实。|先说你，再说怎么样|说状态|ln11-9
1|1|Can/you/ride?|你会骑车吗？|问会不会要把 can 放前面|会做什么|ln11-10
1|1|Please/draw a star.|请画星星。|请字开头，再说动作|听指令|ln11-11
1|1|I/want/a peach.|我想要一个桃子。|先说我要，再说食物|点餐|ln11-12
1|1|Point to/the bed.|指一指那张床。|先说指向，再说物品|看一看|ln11-13
1|1|There is/a boat.|那里有一艘小船。|用 there 介绍远处的东西|看一看|ln11-14
1|1|This/is/my neighbor.|这是我的邻居。|先说这是，再说是谁|介绍家人|ln11-0
1|1|She/is/a swimmer.|她是一名游泳运动员。|职业前有一个小词|介绍职业|ln11-1
1|1|Is/it/a puppy?|它是一只小狗吗？|问是不是，把 is 放前面|认动物|ln11-2
1|1|Where is/my robot?|我的机器人在哪儿？|先问在哪里|找物品|ln11-3
1|1|Here is/your bottle.|你的瓶子在这儿。|用 here 引出东西|找物品|ln11-4
1|1|I see/three/hot dogs.|我看见三个热狗。|数量词放在物品前|说数量|ln11-5
1|1|He/has/a toy.|他有一件玩具。|他有要用 has|说拥有|ln11-6
1|1|We/like/turtles.|我们喜欢乌龟。|谁喜欢哪种小动物|说喜欢|ln11-7
1|1|A red/ball!|一个红色的球！|颜色词放在物品前|认颜色|ln11-8
1|1|You/are/smart.|你很聪明。|先说你，再说怎么样|说状态|ln11-9
1|1|Can/you/cook?|你会做饭吗？|问会不会要把 can 放前面|会做什么|ln11-10
1|1|Please/listen to me.|请听我说。|请字开头，再说动作|听指令|ln11-11
1|1|I/want/a lemon.|我想要一个柠檬。|先说我要，再说食物|点餐|ln11-12
1|1|Point to/the door.|指一指那扇门。|先说指向，再说物品|看一看|ln11-13
1|1|There is/a submarine.|那里有一艘潜艇。|用 there 介绍远处的东西|看一看|ln11-14
1|1|This/is/my teacher.|这是我的老师。|先说这是，再说是谁|介绍家人|ln11-0
1|1|She/is/a doctor.|她是一名医生。|职业前有一个小词|介绍职业|ln11-1
1|1|Is/it/a hamster?|它是一只仓鼠吗？|问是不是，把 is 放前面|认动物|ln11-2
1|1|Where is/my box?|我的盒子在哪儿？|先问在哪里|找物品|ln11-3
1|1|Here is/your ring.|你的戒指在这儿。|用 here 引出东西|找物品|ln11-4
1|1|I see/three/potatoes.|我看见三个土豆。|数量词放在物品前|说数量|ln11-5
1|1|He/has/a button.|他有一颗纽扣。|他有要用 has|说拥有|ln11-6
1|1|We/like/rabbits.|我们喜欢兔子。|谁喜欢哪种小动物|说喜欢|ln11-7
1|1|A brown/ball!|一个棕色的球！|颜色词放在物品前|认颜色|ln11-8
1|1|You/are/young.|你很年轻。|先说你，再说怎么样|说状态|ln11-9
1|1|Can/you/ski?|你会滑雪吗？|问会不会要把 can 放前面|会做什么|ln11-10
1|1|Please/open the door.|请开门。|请字开头，再说动作|听指令|ln11-11
1|1|I/want/a grape.|我想要一颗葡萄。|先说我要，再说食物|点餐|ln11-12
1|1|Point to/the computer.|指一指那台电脑。|先说指向，再说物品|看一看|ln11-13
1|1|There is/a lighthouse.|那里有一座灯塔。|用 there 介绍远处的东西|看一看|ln11-14
1|1|This/is/my aunt.|这是我的阿姨。|先说这是，再说是谁|介绍家人|ln11-0
1|1|She/is/a pilot.|她是一名飞行员。|职业前有一个小词|介绍职业|ln11-1
1|1|Is/it/a lion?|它是一头狮子吗？|问是不是，把 is 放前面|认动物|ln11-2
1|1|Where is/my map?|我的地图在哪儿？|先问在哪里|找物品|ln11-3
1|1|Here is/your stamp.|你的邮票在这儿。|用 here 引出东西|找物品|ln11-4
1|1|I see/three/strawberries.|我看见三颗草莓。|数量词放在物品前|说数量|ln11-5
1|1|He/has/a plate.|他有一个盘子。|他有要用 has|说拥有|ln11-6
1|1|We/like/puppies.|我们喜欢小狗。|谁喜欢哪种小动物|说喜欢|ln11-7
1|1|A white/ball!|一个白色的球！|颜色词放在物品前|认颜色|ln11-8
1|1|You/are/sad.|你很伤心。|先说你，再说怎么样|说状态|ln11-9
1|1|Can/you/read?|你会阅读吗？|问会不会要把 can 放前面|会做什么|ln11-10
1|1|Please/pass the ball.|请传球。|请字开头，再说动作|听指令|ln11-11
1|1|I/want/an egg.|我想要一枚鸡蛋。|先说我要，再说食物|点餐|ln11-12
1|1|Point to/the lamp.|指一指那盏灯。|先说指向，再说物品|看一看|ln11-13
1|1|There is/a whale.|那里有一头鲸。|用 there 介绍远处的东西|看一看|ln11-14
1|1|This/is/my grandma.|这是我的奶奶。|先说这是，再说是谁|介绍家人|ln11-0
1|1|She/is/a writer.|她是一名作家。|职业前有一个小词|介绍职业|ln11-1
1|1|Is/it/a mouse?|它是一只老鼠吗？|问是不是，把 is 放前面|认动物|ln11-2
1|2|Is/this/your book?|这是你的书吗？|这是不是，用 is 开头|认物品|ln12-0
1|2|These/are/my teddy bears.|这些是我的玩具熊。|这些东西要用 are|复数物品|ln12-1
1|2|Those/are/kittens.|那些是小猫。|先说那些，再说是什么|复数物品|ln12-2
1|2|Do/you like/pineapples?|你喜欢菠萝吗？|问喜欢吗用 do 开头|问喜好|ln12-3
1|2|Do you/like/this plate?|你喜欢这个盘子吗？|你喜欢这个吗|问喜好|ln12-4
1|2|Are/you/careful?|你细心吗？|你怎么样，用 are 开头|问感觉|ln12-5
1|2|My bag/is/gray.|我的包是灰色的。|先说物品，再说颜色|认颜色|ln12-6
1|2|What color/is/your umbrella?|你的伞是什么颜色的？|问什么颜色放在最前面|认颜色|ln12-7
1|2|The bird/is/here.|这只鸟在这里。|先说谁，再说位置|找动物|ln12-8
1|2|She/is/running.|她正在跑步。|先说谁，再说正在做什么|做动作|ln12-9
1|2|Stand/up now!|现在就起立！|先说动作，最后说现在|做动作|ln12-10
1|2|We/need/a toy train.|我们需要一列玩具火车。|先说谁需要，再说物品|说需要|ln12-11
1|2|I/want/some black tea.|我想要一些红茶。|先说谁想要，后说一些什么|说需要|ln12-12
1|2|I/can see/a penguin.|我能看见一只企鹅。|先说我能看见|看一看|ln12-13
1|2|The field/is/over there.|那片田地在那边。|地点放在末尾|找位置|ln12-14
1|2|Is/he/a nurse?|他是一名护士吗？|问他是不是要用 is 开头|介绍职业|ln12-15
1|2|Is/this/your bag?|这是你的包吗？|这是不是，用 is 开头|认物品|ln12-0
1|2|These/are/my toy trains.|这些是我的玩具火车。|这些东西要用 are|复数物品|ln12-1
1|2|Those/are/foxes.|那些是狐狸。|先说那些，再说是什么|复数物品|ln12-2
1|2|Do/you like/grapes?|你喜欢葡萄吗？|问喜欢吗用 do 开头|问喜好|ln12-3
1|2|Do you/like/this bottle?|你喜欢这个瓶子吗？|你喜欢这个吗|问喜好|ln12-4
1|2|My bag/is/brown.|我的包是棕色的。|先说物品，再说颜色|认颜色|ln12-6
1|2|What color/is/your sweater?|你的毛衣是什么颜色的？|问什么颜色放在最前面|认颜色|ln12-7
1|2|The cow/is/here.|这头奶牛在这里。|先说谁，再说位置|找动物|ln12-8
1|2|She/is/swimming.|她正在游泳。|先说谁，再说正在做什么|做动作|ln12-9
1|2|Clap/your hands now!|现在就拍手！|先说动作，最后说现在|做动作|ln12-10
1|2|We/need/a doll.|我们需要一个玩偶。|先说谁需要，再说物品|说需要|ln12-11
1|2|I/want/some butter.|我想要一些黄油。|先说谁想要，后说一些什么|说需要|ln12-12
1|2|I/can see/an elephant.|我能看见一头大象。|先说我能看见|看一看|ln12-13
1|2|The pond/is/over there.|那个池塘在那边。|地点放在末尾|找位置|ln12-14
1|2|Is/he/an artist?|他是一名画家吗？|问他是不是要用 is 开头|介绍职业|ln12-15
1|2|Is/this/your pen?|这是你的钢笔吗？|这是不是，用 is 开头|认物品|ln12-0
1|2|These/are/my toy boats.|这些是我的玩具船。|这些东西要用 are|复数物品|ln12-1
1|2|Those/are/geese.|那些是鹅。|先说那些，再说是什么|复数物品|ln12-2
1|2|Do/you like/pizzas?|你喜欢披萨吗？|问喜欢吗用 do 开头|问喜好|ln12-3
1|2|Do you/like/this bowl?|你喜欢这个碗吗？|你喜欢这个吗|问喜好|ln12-4
1|2|Are/you/worried?|你担心吗？|你怎么样，用 are 开头|问感觉|ln12-5
1|2|My bag/is/purple.|我的包是紫色的。|先说物品，再说颜色|认颜色|ln12-6
1|2|What color/is/your book?|你的书是什么颜色的？|问什么颜色放在最前面|认颜色|ln12-7
1|2|The chick/is/here.|这只小鸡在这里。|先说谁，再说位置|找动物|ln12-8
1|2|She/is/drawing.|她正在画画。|先说谁，再说正在做什么|做动作|ln12-9
1|2|Pass/the ball now!|现在就传球！|先说动作，最后说现在|做动作|ln12-10
1|2|We/need/a block.|我们需要一块积木。|先说谁需要，再说物品|说需要|ln12-11
1|2|I/want/some chicken.|我想要一些鸡肉。|先说谁想要，后说一些什么|说需要|ln12-12
1|2|I/can see/a seal.|我能看见一只海豹。|先说我能看见|看一看|ln12-13
1|2|The waterfall/is/over there.|那道瀑布在那边。|地点放在末尾|找位置|ln12-14
1|2|Is/he/a vet?|他是一名兽医吗？|问他是不是要用 is 开头|介绍职业|ln12-15
1|2|Is/this/your picture?|这是你的画吗？|这是不是，用 is 开头|认物品|ln12-0
1|2|These/are/my blocks.|这些是我的积木。|这些东西要用 are|复数物品|ln12-1
1|2|Those/are/ducks.|那些是鸭子。|先说那些，再说是什么|复数物品|ln12-2
1|2|Do/you like/peaches?|你喜欢桃子吗？|问喜欢吗用 do 开头|问喜好|ln12-3
1|2|Do you/like/this spoon?|你喜欢这把勺子吗？|你喜欢这个吗|问喜好|ln12-4
1|2|Are/you/lucky?|你幸运吗？|你怎么样，用 are 开头|问感觉|ln12-5
1|2|My bag/is/white.|我的包是白色的。|先说物品，再说颜色|认颜色|ln12-6
1|2|What color/is/your pencil?|你的铅笔是什么颜色的？|问什么颜色放在最前面|认颜色|ln12-7
1|2|The goat/is/here.|这只山羊在这里。|先说谁，再说位置|找动物|ln12-8
1|2|She/is/dancing.|她正在跳舞。|先说谁，再说正在做什么|做动作|ln12-9
1|2|Open/the door now!|现在就开门！|先说动作，最后说现在|做动作|ln12-10
1|2|We/need/a camera.|我们需要一台相机。|先说谁需要，再说物品|说需要|ln12-11
1|2|I/want/some tea.|我想要一些茶。|先说谁想要，后说一些什么|说需要|ln12-12
1|2|I/can see/a bear.|我能看见一只熊。|先说我能看见|看一看|ln12-13
1|2|The rock/is/over there.|那块岩石在那边。|地点放在末尾|找位置|ln12-14
1|2|Is/he/a teacher?|他是一名老师吗？|问他是不是要用 is 开头|介绍职业|ln12-15
1|2|Is/this/your crayon?|这是你的蜡笔吗？|这是不是，用 is 开头|认物品|ln12-0
1|2|These/are/my tops.|这些是我的陀螺。|这些东西要用 are|复数物品|ln12-1
1|2|Those/are/hamsters.|那些是仓鼠。|先说那些，再说是什么|复数物品|ln12-2
1|2|Do/you like/cherries?|你喜欢樱桃吗？|问喜欢吗用 do 开头|问喜好|ln12-3
1|2|Do you/like/this camera?|你喜欢这台相机吗？|你喜欢这个吗|问喜好|ln12-4
1|2|My bag/is/red.|我的包是红色的。|先说物品，再说颜色|认颜色|ln12-6
1|2|What color/is/your sticker?|你的贴纸是什么颜色的？|问什么颜色放在最前面|认颜色|ln12-7
1|2|The horse/is/here.|这匹马在这里。|先说谁，再说位置|找动物|ln12-8
1|2|She/is/riding.|她正在骑车。|先说谁，再说正在做什么|做动作|ln12-9
1|2|Close/the window now!|现在就关窗！|先说动作，最后说现在|做动作|ln12-10
1|2|We/need/a drum.|我们需要一面鼓。|先说谁需要，再说物品|说需要|ln12-11
1|2|I/want/some water.|我想要一些水。|先说谁想要，后说一些什么|说需要|ln12-12
1|2|I/can see/a lion.|我能看见一头狮子。|先说我能看见|看一看|ln12-13
1|2|The leaf/is/over there.|那片树叶在那边。|地点放在末尾|找位置|ln12-14
1|2|Is/he/a cook?|他是一名厨师吗？|问他是不是要用 is 开头|介绍职业|ln12-15
1|2|Is/this/your box?|这是你的盒子吗？|这是不是，用 is 开头|认物品|ln12-0
1|2|These/are/my robots.|这些是我的机器人。|这些东西要用 are|复数物品|ln12-1
1|2|Those/are/cats.|那些是猫。|先说那些，再说是什么|复数物品|ln12-2
1|2|Do you/like/this towel?|你喜欢这条毛巾吗？|你喜欢这个吗|问喜好|ln12-4
1|2|My bag/is/yellow.|我的包是黄色的。|先说物品，再说颜色|认颜色|ln12-6
1|2|What color/is/your hat?|你的帽子是什么颜色的？|问什么颜色放在最前面|认颜色|ln12-7
1|2|The kitten/is/here.|这只小猫在这里。|先说谁，再说位置|找动物|ln12-8
1|2|She/is/jumping.|她正在跳跃。|先说谁，再说正在做什么|做动作|ln12-9
1|2|Raise/your hand now!|现在就举手！|先说动作，最后说现在|做动作|ln12-10
1|2|We/need/a top.|我们需要一个陀螺。|先说谁需要，再说物品|说需要|ln12-11
1|2|I/can see/a fox.|我能看见一只狐狸。|先说我能看见|看一看|ln12-13
1|2|The star/is/over there.|那颗星星在那边。|地点放在末尾|找位置|ln12-14
1|2|Is/he/an actor?|他是一名演员吗？|问他是不是要用 is 开头|介绍职业|ln12-15
1|2|Is/this/your stamp?|这是你的邮票吗？|这是不是，用 is 开头|认物品|ln12-0
1|2|These/are/my balloons.|这些是我的气球。|这些东西要用 are|复数物品|ln12-1
1|2|Those/are/birds.|那些是鸟。|先说那些，再说是什么|复数物品|ln12-2
1|2|Do/you like/lemons?|你喜欢柠檬吗？|问喜欢吗用 do 开头|问喜好|ln12-3
1|2|Do you/like/this key?|你喜欢这把钥匙吗？|你喜欢这个吗|问喜好|ln12-4
1|2|Are/you/quiet?|你安静吗？|你怎么样，用 are 开头|问感觉|ln12-5
1|2|My bag/is/pink.|我的包是粉色的。|先说物品，再说颜色|认颜色|ln12-6
1|2|What color/is/your shirt?|你的衬衣是什么颜色的？|问什么颜色放在最前面|认颜色|ln12-7
1|2|The duck/is/here.|这只鸭子在这里。|先说谁，再说位置|找动物|ln12-8
1|2|She/is/writing.|她正在写字。|先说谁，再说正在做什么|做动作|ln12-9
1|2|Touch/your nose now!|现在就摸摸鼻子！|先说动作，最后说现在|做动作|ln12-10
1|2|We/need/a puppet.|我们需要一个手偶。|先说谁需要，再说物品|说需要|ln12-11
1|2|I/can see/a camel.|我能看见一头骆驼。|先说我能看见|看一看|ln12-13
1|2|The mountain/is/over there.|那座山在那边。|地点放在末尾|找位置|ln12-14
1|2|Is/he/a dentist?|他是一名牙医吗？|问他是不是要用 is 开头|介绍职业|ln12-15
1|2|Is/this/your brush?|这是你的画笔吗？|这是不是，用 is 开头|认物品|ln12-0
1|2|These/are/my puzzles.|这些是我的拼图。|这些东西要用 are|复数物品|ln12-1
1|2|Those/are/dogs.|那些是狗。|先说那些，再说是什么|复数物品|ln12-2
1|2|Do/you like/carrots?|你喜欢胡萝卜吗？|问喜欢吗用 do 开头|问喜好|ln12-3
1|2|Do you/like/this ring?|你喜欢这枚戒指吗？|你喜欢这个吗|问喜好|ln12-4
1|2|Are/you/kind?|你善良吗？|你怎么样，用 are 开头|问感觉|ln12-5
1|2|My bag/is/orange.|我的包是橙色的。|先说物品，再说颜色|认颜色|ln12-6
1|2|What color/is/your sock?|你的袜子是什么颜色的？|问什么颜色放在最前面|认颜色|ln12-7
1|2|The cat/is/here.|这只猫在这里。|先说谁，再说位置|找动物|ln12-8
1|2|She/is/singing.|她正在唱歌。|先说谁，再说正在做什么|做动作|ln12-9
1|2|Read/this word now!|现在就读这个词！|先说动作，最后说现在|做动作|ln12-10
1|2|We/need/a fork.|我们需要一把叉子。|先说谁需要，再说物品|说需要|ln12-11
1|2|I/want/some beef.|我想要一些牛肉。|先说谁想要，后说一些什么|说需要|ln12-12
1|2|I/can see/a panda.|我能看见一只熊猫。|先说我能看见|看一看|ln12-13
1|2|The cloud/is/over there.|那朵云在那边。|地点放在末尾|找位置|ln12-14
1|2|Is/he/a farmer?|他是一名农民吗？|问他是不是要用 is 开头|介绍职业|ln12-15
1|2|Is/this/your notebook?|这是你的笔记本吗？|这是不是，用 is 开头|认物品|ln12-0
1|2|These/are/my toy cars.|这些是我的玩具车。|这些东西要用 are|复数物品|ln12-1
1|2|Those/are/owls.|那些是猫头鹰。|先说那些，再说是什么|复数物品|ln12-2
1|2|Do/you like/hot dogs?|你喜欢热狗吗？|问喜欢吗用 do 开头|问喜好|ln12-3
1|2|Do you/like/this button?|你喜欢这颗纽扣吗？|你喜欢这个吗|问喜好|ln12-4
1|2|Are/you/angry?|你生气吗？|你怎么样，用 are 开头|问感觉|ln12-5
1|2|My bag/is/blue.|我的包是蓝色的。|先说物品，再说颜色|认颜色|ln12-6
1|2|What color/is/your glove?|你的手套是什么颜色的？|问什么颜色放在最前面|认颜色|ln12-7
1|2|The hamster/is/here.|这只仓鼠在这里。|先说谁，再说位置|找动物|ln12-8
1|2|She/is/climbing.|她正在爬高。|先说谁，再说正在做什么|做动作|ln12-9
1|2|Wash/the apple now!|现在就洗苹果！|先说动作，最后说现在|做动作|ln12-10
1|2|We/need/a kite.|我们需要一只风筝。|先说谁需要，再说物品|说需要|ln12-11
1|2|I/want/some milk.|我想要一些牛奶。|先说谁想要，后说一些什么|说需要|ln12-12
1|2|I/can see/a tiger.|我能看见一只老虎。|先说我能看见|看一看|ln12-13
1|2|The lake/is/over there.|那个湖在那边。|地点放在末尾|找位置|ln12-14
1|2|Is/he/a swimmer?|他是一名游泳运动员吗？|问他是不是要用 is 开头|介绍职业|ln12-15
1|2|Is/this/your map?|这是你的地图吗？|这是不是，用 is 开头|认物品|ln12-0
1|2|These/are/my dolls.|这些是我的玩偶。|这些东西要用 are|复数物品|ln12-1
1|2|Those/are/turtles.|那些是乌龟。|先说那些，再说是什么|复数物品|ln12-2
1|2|Do/you like/watermelons?|你喜欢西瓜吗？|问喜欢吗用 do 开头|问喜好|ln12-3
1|2|Do you/like/this fan?|你喜欢这把扇子吗？|你喜欢这个吗|问喜好|ln12-4
1|2|Are/you/hot?|你热吗？|你怎么样，用 are 开头|问感觉|ln12-5
1|2|My bag/is/green.|我的包是绿色的。|先说物品，再说颜色|认颜色|ln12-6
1|2|What color/is/your card?|你的卡片是什么颜色的？|问什么颜色放在最前面|认颜色|ln12-7
1|2|The mouse/is/here.|这只老鼠在这里。|先说谁，再说位置|找动物|ln12-8
1|2|She/is/walking.|她正在走路。|先说谁，再说正在做什么|做动作|ln12-9
1|2|Draw/a star now!|现在就画星星！|先说动作，最后说现在|做动作|ln12-10
1|2|We/need/a toy car.|我们需要一辆玩具车。|先说谁需要，再说物品|说需要|ln12-11
1|2|I/want/some warm water.|我想要一些温水。|先说谁想要，后说一些什么|说需要|ln12-12
1|2|I/can see/a monkey.|我能看见一只猴子。|先说我能看见|看一看|ln12-13
1|2|The forest/is/over there.|那片森林在那边。|地点放在末尾|找位置|ln12-14
1|2|Is/he/a pilot?|他是一名飞行员吗？|问他是不是要用 is 开头|介绍职业|ln12-15
1|2|Is/this/your card?|这是你的卡片吗？|这是不是，用 is 开头|认物品|ln12-0
1|2|These/are/my drums.|这些是我的鼓。|这些东西要用 are|复数物品|ln12-1
1|2|Those/are/elephants.|那些是大象。|先说那些，再说是什么|复数物品|ln12-2
1|2|Do/you like/cakes?|你喜欢蛋糕吗？|问喜欢吗用 do 开头|问喜好|ln12-3
1|2|Do you/like/this bell?|你喜欢这个铃铛吗？|你喜欢这个吗|问喜好|ln12-4
1|2|My bag/is/black.|我的包是黑色的。|先说物品，再说颜色|认颜色|ln12-6
1|2|What color/is/your ruler?|你的尺子是什么颜色的？|问什么颜色放在最前面|认颜色|ln12-7
1|2|The frog/is/here.|这只青蛙在这里。|先说谁，再说位置|找动物|ln12-8
1|2|She/is/reading.|她正在阅读。|先说谁，再说正在做什么|做动作|ln12-9
1|2|Look/up now!|现在就抬头看！|先说动作，最后说现在|做动作|ln12-10
1|2|We/need/a bottle.|我们需要一个瓶子。|先说谁需要，再说物品|说需要|ln12-11
2|0|The book/is/mine.|这本书是我的。|先说物品，再说是谁的|物品归属|ln20-0
2|0|Whose/button/is this?|这颗纽扣是谁的？|问是谁的，用 whose 开头|物品归属|ln20-1
2|0|My shoe box/is/new.|我的鞋盒是新的。|先说我的东西，再说新旧|物品特点|ln20-2
2|0|Where/is/the desk?|那张书桌在哪里？|问在哪里，再说物品|找位置|ln20-3
2|0|I/have/four kiwis.|我有四个猕猴桃。|先说谁有，数量放在物品前|说数量|ln20-4
2|0|How many/tigers/are there?|有多少老虎？|有多少放在最前面|说数量|ln20-5
2|0|Do/you/like/pandas?|你喜欢熊猫吗？|先问你是不是喜欢|问喜好|ln20-6
2|0|Would you/like/some milk?|你想来点牛奶吗？|用 some 表示一些|问喜好|ln20-7
2|0|He/can/ride well.|他很会骑车。|先说谁会，再说做得怎么样|说本领|ln20-8
2|0|I/can/play tennis.|我会打网球。|动作跟在 can 的后面|说本领|ln20-9
2|0|That/is/my dad.|那是我的爸爸。|先说那个人是谁|人物介绍|ln20-10
2|0|My dad/is/a writer.|我爸爸是一名作家。|先说爸爸，最后说职业|人物介绍|ln20-11
2|0|Can/you/see/a scooter?|你能看到一辆滑板车吗？|先问能不能看见|看一看|ln20-12
2|0|We/have/some juice.|我们有一些果汁。|先说我们有些|说需要|ln20-13
2|0|Today/is/Saturday.|今天是星期六。|今天放在开头|说星期|ln20-14
2|0|It/is/ten.|现在是十点。|先说现在是，再说时间|说时间|ln20-15
2|0|The balloon/is/mine.|这个气球是我的。|先说物品，再说是谁的|物品归属|ln20-0
2|0|Whose/fork/is this?|这把叉子是谁的？|问是谁的，用 whose 开头|物品归属|ln20-1
2|0|My shirt/is/new.|我的衬衣是新的。|先说我的东西，再说新旧|物品特点|ln20-2
2|0|Where/is/the chair?|那把椅子在哪里？|问在哪里，再说物品|找位置|ln20-3
2|0|I/have/four bananas.|我有四根香蕉。|先说谁有，数量放在物品前|说数量|ln20-4
2|0|How many/parrots/are there?|有多少鹦鹉？|有多少放在最前面|说数量|ln20-5
2|0|Do/you/like/kangaroos?|你喜欢袋鼠吗？|先问你是不是喜欢|问喜好|ln20-6
2|0|Would you/like/some black tea?|你想来点红茶吗？|用 some 表示一些|问喜好|ln20-7
2|0|He/can/cook well.|他很会做饭。|先说谁会，再说做得怎么样|说本领|ln20-8
2|0|I/can/play the piano.|我会弹钢琴。|动作跟在 can 的后面|说本领|ln20-9
2|0|That/is/my brother.|那是我的哥哥。|先说那个人是谁|人物介绍|ln20-10
2|0|My dad/is/a driver.|我爸爸是一名司机。|先说爸爸，最后说职业|人物介绍|ln20-11
2|0|Can/you/see/a lighthouse?|你能看到一座灯塔吗？|先问能不能看见|看一看|ln20-12
2|0|We/have/some bread.|我们有一些面包。|先说我们有些|说需要|ln20-13
2|0|Today/is/Monday.|今天是星期一。|今天放在开头|说星期|ln20-14
2|0|It/is/eight fifteen.|现在是八点十五分。|先说现在是，再说时间|说时间|ln20-15
2|0|The crayon/is/mine.|这支蜡笔是我的。|先说物品，再说是谁的|物品归属|ln20-0
2|0|Whose/coin/is this?|这枚硬币是谁的？|问是谁的，用 whose 开头|物品归属|ln20-1
2|0|My umbrella/is/new.|我的伞是新的。|先说我的东西，再说新旧|物品特点|ln20-2
2|0|Where/is/the radio?|那台收音机在哪里？|问在哪里，再说物品|找位置|ln20-3
2|0|I/have/four oranges.|我有四个橙子。|先说谁有，数量放在物品前|说数量|ln20-4
2|0|How many/hens/are there?|有多少母鸡？|有多少放在最前面|说数量|ln20-5
2|0|Do/you/like/wolves?|你喜欢狼吗？|先问你是不是喜欢|问喜好|ln20-6
2|0|Would you/like/some lemonade?|你想来点柠檬水吗？|用 some 表示一些|问喜好|ln20-7
2|0|He/can/read well.|他很会阅读。|先说谁会，再说做得怎么样|说本领|ln20-8
2|0|I/can/draw cats.|我会画猫。|动作跟在 can 的后面|说本领|ln20-9
2|0|That/is/my classmate.|那是我的同学。|先说那个人是谁|人物介绍|ln20-10
2|0|My dad/is/a nurse.|我爸爸是一名护士。|先说爸爸，最后说职业|人物介绍|ln20-11
2|0|Can/you/see/a submarine?|你能看到一艘潜艇吗？|先问能不能看见|看一看|ln20-12
2|0|We/have/some fish.|我们有一些鱼肉。|先说我们有些|说需要|ln20-13
2|0|Today/is/Friday.|今天是星期五。|今天放在开头|说星期|ln20-14
2|0|It/is/nine.|现在是九点。|先说现在是，再说时间|说时间|ln20-15
2|0|The eraser/is/mine.|这块橡皮是我的。|先说物品，再说是谁的|物品归属|ln20-0
2|0|Whose/watch/is this?|这块手表是谁的？|问是谁的，用 whose 开头|物品归属|ln20-1
2|0|My sweater/is/new.|我的毛衣是新的。|先说我的东西，再说新旧|物品特点|ln20-2
2|0|Where/is/the bed?|那张床在哪里？|问在哪里，再说物品|找位置|ln20-3
2|0|I/have/four coconuts.|我有四个椰子。|先说谁有，数量放在物品前|说数量|ln20-4
2|0|How many/rabbits/are there?|有多少兔子？|有多少放在最前面|说数量|ln20-5
2|0|Do/you/like/seals?|你喜欢海豹吗？|先问你是不是喜欢|问喜好|ln20-6
2|0|Would you/like/some water?|你想来点水吗？|用 some 表示一些|问喜好|ln20-7
2|0|He/can/dance well.|他很会跳舞。|先说谁会，再说做得怎么样|说本领|ln20-8
2|0|I/can/make cakes.|我会做蛋糕。|动作跟在 can 的后面|说本领|ln20-9
2|0|That/is/my best friend.|那是我的好朋友。|先说那个人是谁|人物介绍|ln20-10
2|0|My dad/is/a swimmer.|我爸爸是一名游泳运动员。|先说爸爸，最后说职业|人物介绍|ln20-11
2|0|Can/you/see/a dolphin?|你能看到一只海豚吗？|先问能不能看见|看一看|ln20-12
2|0|We/have/some chicken.|我们有一些鸡肉。|先说我们有些|说需要|ln20-13
2|0|Today/is/Wednesday.|今天是星期三。|今天放在开头|说星期|ln20-14
2|0|It/is/noon.|现在是中午。|先说现在是，再说时间|说时间|ln20-15
2|0|The map/is/mine.|这张地图是我的。|先说物品，再说是谁的|物品归属|ln20-0
2|0|Whose/fan/is this?|这把扇子是谁的？|问是谁的，用 whose 开头|物品归属|ln20-1
2|0|My dress/is/new.|我的连衣裙是新的。|先说我的东西，再说新旧|物品特点|ln20-2
2|0|Where/is/the clock?|那个钟在哪里？|问在哪里，再说物品|找位置|ln20-3
2|0|I/have/four pears.|我有四个梨。|先说谁有，数量放在物品前|说数量|ln20-4
2|0|How many/giraffes/are there?|有多少长颈鹿？|有多少放在最前面|说数量|ln20-5
2|0|Do/you/like/parrots?|你喜欢鹦鹉吗？|先问你是不是喜欢|问喜好|ln20-6
2|0|Would you/like/some warm water?|你想来点温水吗？|用 some 表示一些|问喜好|ln20-7
2|0|He/can/ski well.|他很会滑雪。|先说谁会，再说做得怎么样|说本领|ln20-8
2|0|I/can/fly a kite.|我会放风筝。|动作跟在 can 的后面|说本领|ln20-9
2|0|That/is/my sister.|那是我的姐姐。|先说那个人是谁|人物介绍|ln20-10
2|0|My dad/is/an actor.|我爸爸是一名演员。|先说爸爸，最后说职业|人物介绍|ln20-11
2|0|Can/you/see/a motorboat?|你能看到一艘快艇吗？|先问能不能看见|看一看|ln20-12
2|0|We/have/some corn.|我们有一些玉米。|先说我们有些|说需要|ln20-13
2|0|Today/is/Tuesday.|今天是星期二。|今天放在开头|说星期|ln20-14
2|0|It/is/eight.|现在是八点。|先说现在是，再说时间|说时间|ln20-15
2|0|The stamp/is/mine.|这枚邮票是我的。|先说物品，再说是谁的|物品归属|ln20-0
2|0|Whose/key/is this?|这把钥匙是谁的？|问是谁的，用 whose 开头|物品归属|ln20-1
2|0|My scarf/is/new.|我的围巾是新的。|先说我的东西，再说新旧|物品特点|ln20-2
2|0|Where/is/the mirror?|那面镜子在哪里？|问在哪里，再说物品|找位置|ln20-3
2|0|I/have/four pineapples.|我有四个菠萝。|先说谁有，数量放在物品前|说数量|ln20-4
2|0|How many/wolves/are there?|有多少狼？|有多少放在最前面|说数量|ln20-5
2|0|Do/you/like/elephants?|你喜欢大象吗？|先问你是不是喜欢|问喜好|ln20-6
2|0|Would you/like/some green tea?|你想来点绿茶吗？|用 some 表示一些|问喜好|ln20-7
2|0|He/can/walk well.|他很会走路。|先说谁会，再说做得怎么样|说本领|ln20-8
2|0|I/can/write stories.|我会写故事。|动作跟在 can 的后面|说本领|ln20-9
2|0|That/is/my teacher.|那是我的老师。|先说那个人是谁|人物介绍|ln20-10
2|0|My dad/is/a worker.|我爸爸是一名工人。|先说爸爸，最后说职业|人物介绍|ln20-11
2|0|Can/you/see/a tractor?|你能看到一辆拖拉机吗？|先问能不能看见|看一看|ln20-12
2|0|We/have/some yogurt.|我们有一些酸奶。|先说我们有些|说需要|ln20-13
2|0|Today/is/Sunday.|今天是星期日。|今天放在开头|说星期|ln20-14
2|0|It/is/half past six.|现在是六点半。|先说现在是，再说时间|说时间|ln20-15
2|0|The brush/is/mine.|这支画笔是我的。|先说物品，再说是谁的|物品归属|ln20-0
2|0|Whose/towel/is this?|这条毛巾是谁的？|问是谁的，用 whose 开头|物品归属|ln20-1
2|0|My shoe/is/new.|我的鞋是新的。|先说我的东西，再说新旧|物品特点|ln20-2
2|0|Where/is/the computer?|那台电脑在哪里？|问在哪里，再说物品|找位置|ln20-3
2|0|I/have/four plums.|我有四个李子。|先说谁有，数量放在物品前|说数量|ln20-4
2|0|How many/cows/are there?|有多少奶牛？|有多少放在最前面|说数量|ln20-5
2|0|Do/you/like/zebras?|你喜欢斑马吗？|先问你是不是喜欢|问喜好|ln20-6
2|0|Would you/like/some tea?|你想来点茶吗？|用 some 表示一些|问喜好|ln20-7
2|0|He/can/climb well.|他很会爬高。|先说谁会，再说做得怎么样|说本领|ln20-8
2|0|I/can/play chess.|我会下国际象棋。|动作跟在 can 的后面|说本领|ln20-9
2|0|That/is/my friend.|那是我的朋友。|先说那个人是谁|人物介绍|ln20-10
2|0|My dad/is/a teacher.|我爸爸是一名老师。|先说爸爸，最后说职业|人物介绍|ln20-11
2|0|Can/you/see/a shark?|你能看到一条鲨鱼吗？|先问能不能看见|看一看|ln20-12
2|0|We/have/some butter.|我们有一些黄油。|先说我们有些|说需要|ln20-13
2|0|Today/is/Thursday.|今天是星期四。|今天放在开头|说星期|ln20-14
2|0|It/is/half past nine.|现在是九点半。|先说现在是，再说时间|说时间|ln20-15
2|0|The pencil case/is/mine.|这个铅笔盒是我的。|先说物品，再说是谁的|物品归属|ln20-0
2|0|Whose/bell/is this?|这个铃铛是谁的？|问是谁的，用 whose 开头|物品归属|ln20-1
2|0|My boot/is/new.|我的靴子是新的。|先说我的东西，再说新旧|物品特点|ln20-2
2|0|Where/is/the table?|那张桌子在哪里？|问在哪里，再说物品|找位置|ln20-3
2|0|I/have/four cherries.|我有四颗樱桃。|先说谁有，数量放在物品前|说数量|ln20-4
2|0|How many/kittens/are there?|有多少小猫？|有多少放在最前面|说数量|ln20-5
2|0|Do/you/like/owls?|你喜欢猫头鹰吗？|先问你是不是喜欢|问喜好|ln20-6
2|0|He/can/paint well.|他很会画画。|先说谁会，再说做得怎么样|说本领|ln20-8
2|0|I/can/read maps.|我会看地图。|动作跟在 can 的后面|说本领|ln20-9
2|0|That/is/my aunt.|那是我的阿姨。|先说那个人是谁|人物介绍|ln20-10
2|0|My dad/is/a farmer.|我爸爸是一名农民。|先说爸爸，最后说职业|人物介绍|ln20-11
2|0|Can/you/see/a ferry?|你能看到一艘渡船吗？|先问能不能看见|看一看|ln20-12
2|0|We/have/some meat.|我们有一些肉。|先说我们有些|说需要|ln20-13
2|0|It/is/six thirty.|现在是六点三十分。|先说现在是，再说时间|说时间|ln20-15
2|0|The card/is/mine.|这张卡片是我的。|先说物品，再说是谁的|物品归属|ln20-0
2|0|Whose/spoon/is this?|这把勺子是谁的？|问是谁的，用 whose 开头|物品归属|ln20-1
2|0|My jacket/is/new.|我的夹克是新的。|先说我的东西，再说新旧|物品特点|ln20-2
2|0|Where/is/the basket?|那个篮子在哪里？|问在哪里，再说物品|找位置|ln20-3
2|0|I/have/four melons.|我有四个甜瓜。|先说谁有，数量放在物品前|说数量|ln20-4
2|0|How many/camels/are there?|有多少骆驼？|有多少放在最前面|说数量|ln20-5
2|0|Do/you/like/foxes?|你喜欢狐狸吗？|先问你是不是喜欢|问喜好|ln20-6
2|0|He/can/write well.|他很会写字。|先说谁会，再说做得怎么样|说本领|ln20-8
2|0|I/can/do magic.|我会变魔术。|动作跟在 can 的后面|说本领|ln20-9
2|0|That/is/my cousin.|那是我的表弟。|先说那个人是谁|人物介绍|ln20-10
2|0|My dad/is/an artist.|我爸爸是一名画家。|先说爸爸，最后说职业|人物介绍|ln20-11
2|0|Can/you/see/a crab?|你能看到一只螃蟹吗？|先问能不能看见|看一看|ln20-12
2|0|We/have/some salad.|我们有一些沙拉。|先说我们有些|说需要|ln20-13
2|0|It/is/six.|现在是六点。|先说现在是，再说时间|说时间|ln20-15
2|0|The box/is/mine.|这个盒子是我的。|先说物品，再说是谁的|物品归属|ln20-0
2|0|Whose/plate/is this?|这个盘子是谁的？|问是谁的，用 whose 开头|物品归属|ln20-1
2|0|My hat/is/new.|我的帽子是新的。|先说我的东西，再说新旧|物品特点|ln20-2
2|0|Where/is/the TV?|那台电视机在哪里？|问在哪里，再说物品|找位置|ln20-3
2|0|I/have/four lemons.|我有四个柠檬。|先说谁有，数量放在物品前|说数量|ln20-4
2|0|How many/frogs/are there?|有多少青蛙？|有多少放在最前面|说数量|ln20-5
2|0|Do/you/like/otters?|你喜欢水獭吗？|先问你是不是喜欢|问喜好|ln20-6
2|0|I/can/ride a bike.|我会骑自行车。|动作跟在 can 的后面|说本领|ln20-9
2|0|That/is/my neighbor.|那是我的邻居。|先说那个人是谁|人物介绍|ln20-10
2|0|My dad/is/a dentist.|我爸爸是一名牙医。|先说爸爸，最后说职业|人物介绍|ln20-11
2|0|Can/you/see/a wave?|你能看到一道海浪吗？|先问能不能看见|看一看|ln20-12
2|0|We/have/some milk.|我们有一些牛奶。|先说我们有些|说需要|ln20-13
2|0|It/is/five twenty.|现在是五点二十分。|先说现在是，再说时间|说时间|ln20-15
2|0|The toy/is/mine.|这件玩具是我的。|先说物品，再说是谁的|物品归属|ln20-0
2|0|Whose/gift/is this?|这份礼物是谁的？|问是谁的，用 whose 开头|物品归属|ln20-1
2|0|My glove/is/new.|我的手套是新的。|先说我的东西，再说新旧|物品特点|ln20-2
2|0|Where/is/the sofa?|那张沙发在哪里？|问在哪里，再说物品|找位置|ln20-3
2|0|I/have/four grapes.|我有四颗葡萄。|先说谁有，数量放在物品前|说数量|ln20-4
2|0|How many/cats/are there?|有多少猫？|有多少放在最前面|说数量|ln20-5
2|0|Do/you/like/camels?|你喜欢骆驼吗？|先问你是不是喜欢|问喜好|ln20-6
2|0|He/can/skate well.|他很会滑冰。|先说谁会，再说做得怎么样|说本领|ln20-8
2|0|I/can/play the drums.|我会打鼓。|动作跟在 can 的后面|说本领|ln20-9
2|0|That/is/my uncle.|那是我的叔叔。|先说那个人是谁|人物介绍|ln20-10
2|0|My dad/is/a cook.|我爸爸是一名厨师。|先说爸爸，最后说职业|人物介绍|ln20-11
2|0|Can/you/see/a pearl?|你能看到一颗珍珠吗？|先问能不能看见|看一看|ln20-12
2|1|The lemon/is/on the table.|那个柠檬在桌上。|把位置放在最后|找位置|ln21-0
2|1|My rings/are/in the box.|我的戒指都在盒子里。|物品用复数，位置在后|找位置|ln21-1
2|1|Is/your toy boat/in your room?|你的玩具船在房间里吗？|问物品在不在房间里|问位置|ln21-2
2|1|Do/you need/a map?|你需要一张地图吗？|需要的东西放在最后|说需要|ln21-3
2|1|Please/give me/some bread.|请给我一点面包。|先说请给我|说需要|ln21-4
2|1|My favorite/color/is/yellow.|我最喜欢的颜色是黄色。|先说我最喜欢的颜色|说喜好|ln21-5
2|1|She/likes/pancakes.|她喜欢煎饼。|说她喜欢用 likes|说喜好|ln21-6
2|1|I/like/making cakes.|我喜欢做蛋糕。|喜欢做什么用动词加小尾巴|说喜好|ln21-7
2|1|Are/they/skating?|他们正在滑冰吗？|正在做什么用动作加小尾巴|问动作|ln21-8
2|1|I/make/my bed.|我整理床铺。|先说我，再说动作和东西|做动作|ln21-9
2|1|They/are/painting a boat.|他们正在给小船刷漆。|先说他们，正在做用 are|做动作|ln21-10
2|1|Who/is/your dad?|哪位是你的爸爸？|问那个人是谁，先说 who|问人物|ln21-11
2|1|We/go to/the museum.|我们去博物馆。|先说我们去，再说地点|去哪里|ln21-12
2|1|I/want to be/a dancer.|我想当一名舞者。|先说想成为，再说职业|长大以后|ln21-13
2|1|There/is/a cat/in the picture.|图里有一只猫。|图片里的动物放在 is 后面|认动物|ln21-14
2|1|Please/draw/a shark.|请画一条鲨鱼。|先说请，再说画什么|画一画|ln21-15
2|1|The kiwi/is/on the table.|那个猕猴桃在桌上。|把位置放在最后|找位置|ln21-0
2|1|My bottles/are/in the box.|我的瓶子都在盒子里。|物品用复数，位置在后|找位置|ln21-1
2|1|Is/your toy car/in your room?|你的玩具车在房间里吗？|问物品在不在房间里|问位置|ln21-2
2|1|Do/you need/a box?|你需要一个盒子吗？|需要的东西放在最后|说需要|ln21-3
2|1|Please/give me/some soup.|请给我一点汤。|先说请给我|说需要|ln21-4
2|1|My favorite/color/is/red.|我最喜欢的颜色是红色。|先说我最喜欢的颜色|说喜好|ln21-5
2|1|She/likes/cookies.|她喜欢饼干。|说她喜欢用 likes|说喜好|ln21-6
2|1|I/like/cooking rice.|我喜欢煮饭。|喜欢做什么用动词加小尾巴|说喜好|ln21-7
2|1|Are/they/running?|他们正在跑步吗？|正在做什么用动作加小尾巴|问动作|ln21-8
2|1|I/eat/breakfast.|我吃早饭。|先说我，再说动作和东西|做动作|ln21-9
2|1|They/are/telling a joke.|他们正在讲笑话。|先说他们，正在做用 are|做动作|ln21-10
2|1|Who/is/your cousin?|哪位是你的表弟？|问那个人是谁，先说 who|问人物|ln21-11
2|1|We/go to/the hospital.|我们去医院。|先说我们去，再说地点|去哪里|ln21-12
2|1|I/want to be/a writer.|我想当一名作家。|先说想成为，再说职业|长大以后|ln21-13
2|1|There/is/a hen/in the picture.|图里有一只母鸡。|图片里的动物放在 is 后面|认动物|ln21-14
2|1|Please/draw/a pearl.|请画一颗珍珠。|先说请，再说画什么|画一画|ln21-15
2|1|The mushroom/is/on the table.|那个蘑菇在桌上。|把位置放在最后|找位置|ln21-0
2|1|My watches/are/in the box.|我的手表都在盒子里。|物品用复数，位置在后|找位置|ln21-1
2|1|Is/your teddy bear/in your room?|你的玩具熊在房间里吗？|问物品在不在房间里|问位置|ln21-2
2|1|Do/you need/a card?|你需要一张卡片吗？|需要的东西放在最后|说需要|ln21-3
2|1|Please/give me/some juice.|请给我一点果汁。|先说请给我|说需要|ln21-4
2|1|My favorite/color/is/gray.|我最喜欢的颜色是灰色。|先说我最喜欢的颜色|说喜好|ln21-5
2|1|She/likes/pizzas.|她喜欢披萨。|说她喜欢用 likes|说喜好|ln21-6
2|1|I/like/riding a bike.|我喜欢骑自行车。|喜欢做什么用动词加小尾巴|说喜好|ln21-7
2|1|Are/they/painting?|他们正在画画吗？|正在做什么用动作加小尾巴|问动作|ln21-8
2|1|I/do/my homework.|我写作业。|先说我，再说动作和东西|做动作|ln21-9
2|1|They/are/picking apples.|他们正在摘苹果。|先说他们，正在做用 are|做动作|ln21-10
2|1|Who/is/your mom?|哪位是你的妈妈？|问那个人是谁，先说 who|问人物|ln21-11
2|1|We/go to/the station.|我们去车站。|先说我们去，再说地点|去哪里|ln21-12
2|1|I/want to be/a farmer.|我想当一名农民。|先说想成为，再说职业|长大以后|ln21-13
2|1|There/is/a goose/in the picture.|图里有一只鹅。|图片里的动物放在 is 后面|认动物|ln21-14
2|1|Please/draw/a leaf.|请画一片树叶。|先说请，再说画什么|画一画|ln21-15
2|1|The tomato/is/on the table.|那个番茄在桌上。|把位置放在最后|找位置|ln21-0
2|1|My forks/are/in the box.|我的叉子都在盒子里。|物品用复数，位置在后|找位置|ln21-1
2|1|Is/your toy/in your room?|你的玩具在房间里吗？|问物品在不在房间里|问位置|ln21-2
2|1|Do/you need/a bag?|你需要一个包吗？|需要的东西放在最后|说需要|ln21-3
2|1|Please/give me/some pork.|请给我一点猪肉。|先说请给我|说需要|ln21-4
2|1|My favorite/color/is/brown.|我最喜欢的颜色是棕色。|先说我最喜欢的颜色|说喜好|ln21-5
2|1|She/likes/pies.|她喜欢馅饼。|说她喜欢用 likes|说喜好|ln21-6
2|1|I/like/playing chess.|我喜欢下国际象棋。|喜欢做什么用动词加小尾巴|说喜好|ln21-7
2|1|Are/they/jumping?|他们正在跳跃吗？|正在做什么用动作加小尾巴|问动作|ln21-8
2|1|I/comb/my hair.|我梳头。|先说我，再说动作和东西|做动作|ln21-9
2|1|They/are/cooking a meal.|他们正在做饭。|先说他们，正在做用 are|做动作|ln21-10
2|1|Who/is/your teacher?|哪位是你的老师？|问那个人是谁，先说 who|问人物|ln21-11
2|1|We/go to/the farm.|我们去农场。|先说我们去，再说地点|去哪里|ln21-12
2|1|I/want to be/a swimmer.|我想当一名游泳运动员。|先说想成为，再说职业|长大以后|ln21-13
2|1|There/is/a mouse/in the picture.|图里有一只老鼠。|图片里的动物放在 is 后面|认动物|ln21-14
2|1|Please/draw/a dolphin.|请画一只海豚。|先说请，再说画什么|画一画|ln21-15
2|1|The melon/is/on the table.|那个甜瓜在桌上。|把位置放在最后|找位置|ln21-0
2|1|My bowls/are/in the box.|我的碗都在盒子里。|物品用复数，位置在后|找位置|ln21-1
2|1|Is/your puppet/in your room?|你的手偶在房间里吗？|问物品在不在房间里|问位置|ln21-2
2|1|Do/you need/a book?|你需要一本书吗？|需要的东西放在最后|说需要|ln21-3
2|1|Please/give me/some tea.|请给我一点茶。|先说请给我|说需要|ln21-4
2|1|My favorite/color/is/white.|我最喜欢的颜色是白色。|先说我最喜欢的颜色|说喜好|ln21-5
2|1|She/likes/pumpkins.|她喜欢南瓜。|说她喜欢用 likes|说喜好|ln21-6
2|1|I/like/playing soccer.|我喜欢踢足球。|喜欢做什么用动词加小尾巴|说喜好|ln21-7
2|1|Are/they/skiing?|他们正在滑雪吗？|正在做什么用动作加小尾巴|问动作|ln21-8
2|1|I/wash/my socks.|我洗袜子。|先说我，再说动作和东西|做动作|ln21-9
2|1|They/are/singing a song.|他们正在唱歌。|先说他们，正在做用 are|做动作|ln21-10
2|1|Who/is/your grandma?|哪位是你的奶奶？|问那个人是谁，先说 who|问人物|ln21-11
2|1|We/go to/the bookstore.|我们去书店。|先说我们去，再说地点|去哪里|ln21-12
2|1|I/want to be/a dentist.|我想当一名牙医。|先说想成为，再说职业|长大以后|ln21-13
2|1|There/is/a cow/in the picture.|图里有一头奶牛。|图片里的动物放在 is 后面|认动物|ln21-14
2|1|Please/draw/a waterfall.|请画一道瀑布。|先说请，再说画什么|画一画|ln21-15
2|1|The plum/is/on the table.|那个李子在桌上。|把位置放在最后|找位置|ln21-0
2|1|My cups/are/in the box.|我的杯子都在盒子里。|物品用复数，位置在后|找位置|ln21-1
2|1|Is/your robot/in your room?|你的机器人在房间里吗？|问物品在不在房间里|问位置|ln21-2
2|1|Do/you need/a stamp?|你需要一枚邮票吗？|需要的东西放在最后|说需要|ln21-3
2|1|Please/give me/some yogurt.|请给我一点酸奶。|先说请给我|说需要|ln21-4
2|1|My favorite/color/is/pink.|我最喜欢的颜色是粉色。|先说我最喜欢的颜色|说喜好|ln21-5
2|1|She/likes/cakes.|她喜欢蛋糕。|说她喜欢用 likes|说喜好|ln21-6
2|1|I/like/doing magic.|我喜欢变魔术。|喜欢做什么用动词加小尾巴|说喜好|ln21-7
2|1|Are/they/riding?|他们正在骑车吗？|正在做什么用动作加小尾巴|问动作|ln21-8
2|1|I/take/a shower.|我洗澡。|先说我，再说动作和东西|做动作|ln21-9
2|1|They/are/taking photos.|他们正在拍照。|先说他们，正在做用 are|做动作|ln21-10
2|1|Who/is/your grandpa?|哪位是你的爷爷？|问那个人是谁，先说 who|问人物|ln21-11
2|1|We/go to/the restaurant.|我们去餐馆。|先说我们去，再说地点|去哪里|ln21-12
2|1|I/want to be/a doctor.|我想当一名医生。|先说想成为，再说职业|长大以后|ln21-13
2|1|There/is/a pig/in the picture.|图里有一头猪。|图片里的动物放在 is 后面|认动物|ln21-14
2|1|Please/draw/a tree.|请画一棵树。|先说请，再说画什么|画一画|ln21-15
2|1|The egg/is/on the table.|那枚鸡蛋在桌上。|把位置放在最后|找位置|ln21-0
2|1|My cameras/are/in the box.|我的相机都在盒子里。|物品用复数，位置在后|找位置|ln21-1
2|1|Is/your ball/in your room?|你的球在房间里吗？|问物品在不在房间里|问位置|ln21-2
2|1|Do/you need/a pencil case?|你需要一个铅笔盒吗？|需要的东西放在最后|说需要|ln21-3
2|1|Please/give me/some fish.|请给我一点鱼肉。|先说请给我|说需要|ln21-4
2|1|My favorite/color/is/green.|我最喜欢的颜色是绿色。|先说我最喜欢的颜色|说喜好|ln21-5
2|1|She/likes/potatoes.|她喜欢土豆。|说她喜欢用 likes|说喜好|ln21-6
2|1|I/like/playing tennis.|我喜欢打网球。|喜欢做什么用动词加小尾巴|说喜好|ln21-7
2|1|Are/they/walking?|他们正在走路吗？|正在做什么用动作加小尾巴|问动作|ln21-8
2|1|I/feed/my cat.|我喂猫。|先说我，再说动作和东西|做动作|ln21-9
2|1|They/are/playing outside.|他们正在在外面玩。|先说他们，正在做用 are|做动作|ln21-10
2|1|Who/is/your aunt?|哪位是你的阿姨？|问那个人是谁，先说 who|问人物|ln21-11
2|1|We/go to/the supermarket.|我们去超市。|先说我们去，再说地点|去哪里|ln21-12
2|1|I/want to be/a worker.|我想当一名工人。|先说想成为，再说职业|长大以后|ln21-13
2|1|There/is/a goat/in the picture.|图里有一只山羊。|图片里的动物放在 is 后面|认动物|ln21-14
2|1|Please/draw/a pond.|请画一个池塘。|先说请，再说画什么|画一画|ln21-15
2|1|The pancake/is/on the table.|那张煎饼在桌上。|把位置放在最后|找位置|ln21-0
2|1|My spoons/are/in the box.|我的勺子都在盒子里。|物品用复数，位置在后|找位置|ln21-1
2|1|Is/your top/in your room?|你的陀螺在房间里吗？|问物品在不在房间里|问位置|ln21-2
2|1|Do/you need/a sticker?|你需要一张贴纸吗？|需要的东西放在最后|说需要|ln21-3
2|1|Please/give me/some milk.|请给我一点牛奶。|先说请给我|说需要|ln21-4
2|1|My favorite/color/is/purple.|我最喜欢的颜色是紫色。|先说我最喜欢的颜色|说喜好|ln21-5
2|1|She/likes/hot dogs.|她喜欢热狗。|说她喜欢用 likes|说喜好|ln21-6
2|1|I/like/flying a kite.|我喜欢放风筝。|喜欢做什么用动词加小尾巴|说喜好|ln21-7
2|1|Are/they/skipping?|他们正在跳绳吗？|正在做什么用动作加小尾巴|问动作|ln21-8
2|1|I/wash/my face.|我洗脸。|先说我，再说动作和东西|做动作|ln21-9
2|1|They/are/catching a ball.|他们正在接球。|先说他们，正在做用 are|做动作|ln21-10
2|1|Who/is/your uncle?|哪位是你的叔叔？|问那个人是谁，先说 who|问人物|ln21-11
2|1|We/go to/the library.|我们去图书馆。|先说我们去，再说地点|去哪里|ln21-12
2|1|I/want to be/a singer.|我想当一名歌手。|先说想成为，再说职业|长大以后|ln21-13
2|1|There/is/a dog/in the picture.|图里有一只狗。|图片里的动物放在 is 后面|认动物|ln21-14
2|1|Please/draw/a submarine.|请画一艘潜艇。|先说请，再说画什么|画一画|ln21-15
2|1|The watermelon/is/on the table.|那个西瓜在桌上。|把位置放在最后|找位置|ln21-0
2|1|My bells/are/in the box.|我的铃铛都在盒子里。|物品用复数，位置在后|找位置|ln21-1
2|1|Is/your toy train/in your room?|你的玩具火车在房间里吗？|问物品在不在房间里|问位置|ln21-2
2|1|Do/you need/an eraser?|你需要一块橡皮吗？|需要的东西放在最后|说需要|ln21-3
2|1|Please/give me/some chocolate.|请给我一点巧克力。|先说请给我|说需要|ln21-4
2|1|My favorite/color/is/blue.|我最喜欢的颜色是蓝色。|先说我最喜欢的颜色|说喜好|ln21-5
2|1|She/likes/onions.|她喜欢洋葱。|说她喜欢用 likes|说喜好|ln21-6
2|1|I/like/telling stories.|我喜欢讲故事。|喜欢做什么用动词加小尾巴|说喜好|ln21-7
2|1|Are/they/swimming?|他们正在游泳吗？|正在做什么用动作加小尾巴|问动作|ln21-8
2|1|I/pack/my bag.|我收拾书包。|先说我，再说动作和东西|做动作|ln21-9
2|1|They/are/buying a gift.|他们正在买礼物。|先说他们，正在做用 are|做动作|ln21-10
2|1|Who/is/your neighbor?|哪位是你的邻居？|问那个人是谁，先说 who|问人物|ln21-11
2|1|We/go to/the park.|我们去公园。|先说我们去，再说地点|去哪里|ln21-12
2|1|I/want to be/an actor.|我想当一名演员。|先说想成为，再说职业|长大以后|ln21-13
2|1|There/is/a turtle/in the picture.|图里有一只乌龟。|图片里的动物放在 is 后面|认动物|ln21-14
2|1|Please/draw/a lake.|请画一个湖。|先说请，再说画什么|画一画|ln21-15
2|1|The dumpling/is/on the table.|那个饺子在桌上。|把位置放在最后|找位置|ln21-0
2|1|My coins/are/in the box.|我的硬币都在盒子里。|物品用复数，位置在后|找位置|ln21-1
2|1|Is/your block/in your room?|你的积木在房间里吗？|问物品在不在房间里|问位置|ln21-2
2|1|Do/you need/a picture?|你需要一幅画吗？|需要的东西放在最后|说需要|ln21-3
2|1|Please/give me/some corn.|请给我一点玉米。|先说请给我|说需要|ln21-4
2|1|My favorite/color/is/black.|我最喜欢的颜色是黑色。|先说我最喜欢的颜色|说喜好|ln21-5
2|1|She/likes/dumplings.|她喜欢饺子。|说她喜欢用 likes|说喜好|ln21-6
2|1|I/like/singing songs.|我喜欢唱歌。|喜欢做什么用动词加小尾巴|说喜好|ln21-7
2|1|Are/they/reading?|他们正在阅读吗？|正在做什么用动作加小尾巴|问动作|ln21-8
2|1|I/clean/my room.|我打扫房间。|先说我，再说动作和东西|做动作|ln21-9
2|1|They/are/playing a game.|他们正在玩游戏。|先说他们，正在做用 are|做动作|ln21-10
2|1|Who/is/your friend?|哪位是你的朋友？|问那个人是谁，先说 who|问人物|ln21-11
2|1|We/go to/the hotel.|我们去酒店。|先说我们去，再说地点|去哪里|ln21-12
2|1|I/want to be/an artist.|我想当一名画家。|先说想成为，再说职业|长大以后|ln21-13
2|1|There/is/a hamster/in the picture.|图里有一只仓鼠。|图片里的动物放在 is 后面|认动物|ln21-14
2|1|Please/draw/a lighthouse.|请画一座灯塔。|先说请，再说画什么|画一画|ln21-15
2|1|The pizza/is/on the table.|那张披萨在桌上。|把位置放在最后|找位置|ln21-0
2|1|My plates/are/in the box.|我的盘子都在盒子里。|物品用复数，位置在后|找位置|ln21-1
2|1|Is/your doll/in your room?|你的玩偶在房间里吗？|问物品在不在房间里|问位置|ln21-2
2|1|Do/you need/a notebook?|你需要一本笔记本吗？|需要的东西放在最后|说需要|ln21-3
2|1|Please/give me/some salad.|请给我一点沙拉。|先说请给我|说需要|ln21-4
2|2|Can/your friend/ride/a bike?|你的朋友会骑自行车吗？|能不能要用 can 开头|问本领|ln22-0
2|2|Who/can/swim well?|谁很会游泳？|用 who 问人，最后说本领|问本领|ln22-1
2|2|We/sweep/the floor.|我们扫地。|先说我们，动作在中间|做家务|ln22-2
2|2|I/am/cleaning/my room.|我正在打扫房间。|先说我正在，动作有小尾巴|做动作|ln22-3
2|2|Can/you please/take a seat?|请你入座好吗？|礼貌提问用 can 开头|礼貌请求|ln22-4
2|2|How many/toys/do you/have?|你有多少玩具？|多少放在物品前|问数量|ln22-5
2|2|Are/there/two/cookies?|有两块饼干吗？|先问有吗，再说数量和东西|问数量|ln22-6
2|2|Are/these/your/coins?|这些是你的硬币吗？|问是你的吗，物品放最后|问归属|ln22-7
2|2|Is/your bag/near/the shelf?|你的包在架子旁边吗？|先说你的书包，位置放后面|问位置|ln22-8
2|2|My pig/is/by/the door.|我的猪在门边。|宠物在什么地方，地点放最后|说位置|ln22-9
2|2|Is/your aunt/a swimmer?|你阿姨是一名游泳运动员吗？|问是不是先说 is|问职业|ln22-10
2|2|Where/is/your aunt?|你的阿姨在哪里？|用 where 引出地点问题|问人物|ln22-11
2|2|We/like/to play/tennis.|我们喜欢网球。|球类和棋类前用 play|说喜好|ln22-12
2|2|My sister/is/nervous.|我姐姐很紧张。|先说谁，再说怎么样|人物特点|ln22-13
2|2|Is/tomorrow/Tuesday?|明天是星期二吗？|先问明天是不是|说星期|ln22-14
2|2|We/start/at six thirty.|我们在六点三十分出发。|在几点要加 at|说时间|ln22-15
2|2|Can/your friend/draw/cats?|你的朋友会画猫吗？|能不能要用 can 开头|问本领|ln22-0
2|2|Who/can/sing well?|谁很会唱歌？|用 who 问人，最后说本领|问本领|ln22-1
2|2|We/water/the plants.|我们给植物浇水。|先说我们，动作在中间|做家务|ln22-2
2|2|I/am/washing/my hands.|我正在洗手。|先说我正在，动作有小尾巴|做动作|ln22-3
2|2|Can/you please/stand up?|请你起立好吗？|礼貌提问用 can 开头|礼貌请求|ln22-4
2|2|How many/tops/do you/have?|你有多少陀螺？|多少放在物品前|问数量|ln22-5
2|2|Are/there/two/peaches?|有两个桃子吗？|先问有吗，再说数量和东西|问数量|ln22-6
2|2|Are/these/your/rings?|这些是你的戒指吗？|问是你的吗，物品放最后|问归属|ln22-7
2|2|Is/your bag/near/the door?|你的包在门旁边吗？|先说你的书包，位置放后面|问位置|ln22-8
2|2|My cow/is/by/the door.|我的奶牛在门边。|宠物在什么地方，地点放最后|说位置|ln22-9
2|2|Is/your aunt/a singer?|你阿姨是一名歌手吗？|问是不是先说 is|问职业|ln22-10
2|2|Where/is/your grandma?|你的奶奶在哪里？|用 where 引出地点问题|问人物|ln22-11
2|2|We/like/to play/table tennis.|我们喜欢乒乓球。|球类和棋类前用 play|说喜好|ln22-12
2|2|My sister/is/worried.|我姐姐很担心。|先说谁，再说怎么样|人物特点|ln22-13
2|2|Is/tomorrow/Friday?|明天是星期五吗？|先问明天是不是|说星期|ln22-14
2|2|We/start/at ten.|我们在十点出发。|在几点要加 at|说时间|ln22-15
2|2|Can/your friend/sing/songs?|你的朋友会唱歌吗？|能不能要用 can 开头|问本领|ln22-0
2|2|Who/can/paint well?|谁很会画画？|用 who 问人，最后说本领|问本领|ln22-1
2|2|We/clean/the kitchen.|我们打扫厨房。|先说我们，动作在中间|做家务|ln22-2
2|2|I/am/packing/my bag.|我正在收拾书包。|先说我正在，动作有小尾巴|做动作|ln22-3
2|2|Can/you please/look up?|请你抬头看好吗？|礼貌提问用 can 开头|礼貌请求|ln22-4
2|2|How many/balls/do you/have?|你有多少球？|多少放在物品前|问数量|ln22-5
2|2|Are/there/two/grapes?|有两颗葡萄吗？|先问有吗，再说数量和东西|问数量|ln22-6
2|2|Are/these/your/rulers?|这些是你的尺子吗？|问是你的吗，物品放最后|问归属|ln22-7
2|2|Is/your bag/near/the table?|你的包在桌子旁边吗？|先说你的书包，位置放后面|问位置|ln22-8
2|2|My horse/is/by/the door.|我的马在门边。|宠物在什么地方，地点放最后|说位置|ln22-9
2|2|Is/your aunt/a doctor?|你阿姨是一名医生吗？|问是不是先说 is|问职业|ln22-10
2|2|Where/is/your classmate?|你的同学在哪里？|用 where 引出地点问题|问人物|ln22-11
2|2|We/like/to play/baseball.|我们喜欢棒球。|球类和棋类前用 play|说喜好|ln22-12
2|2|My sister/is/thirsty.|我姐姐很渴。|先说谁，再说怎么样|人物特点|ln22-13
2|2|Is/tomorrow/Sunday?|明天是星期日吗？|先问明天是不是|说星期|ln22-14
2|2|We/start/at nine.|我们在九点出发。|在几点要加 at|说时间|ln22-15
2|2|Can/your friend/tell/stories?|你的朋友会讲故事吗？|能不能要用 can 开头|问本领|ln22-0
2|2|Who/can/ski well?|谁很会滑雪？|用 who 问人，最后说本领|问本领|ln22-1
2|2|We/feed/the dog.|我们喂狗。|先说我们，动作在中间|做家务|ln22-2
2|2|I/am/washing/my socks.|我正在洗袜子。|先说我正在，动作有小尾巴|做动作|ln22-3
2|2|Can/you please/listen to me?|请你听我说好吗？|礼貌提问用 can 开头|礼貌请求|ln22-4
2|2|How many/blocks/do you/have?|你有多少积木？|多少放在物品前|问数量|ln22-5
2|2|Are/there/two/watermelons?|有两个西瓜吗？|先问有吗，再说数量和东西|问数量|ln22-6
2|2|Are/these/your/cups?|这些是你的杯子吗？|问是你的吗，物品放最后|问归属|ln22-7
2|2|Is/your bag/near/the mirror?|你的包在镜子旁边吗？|先说你的书包，位置放后面|问位置|ln22-8
2|2|My duck/is/by/the door.|我的鸭子在门边。|宠物在什么地方，地点放最后|说位置|ln22-9
2|2|Is/your aunt/a vet?|你阿姨是一名兽医吗？|问是不是先说 is|问职业|ln22-10
2|2|Where/is/your sister?|你的姐姐在哪里？|用 where 引出地点问题|问人物|ln22-11
2|2|We/like/to play/hockey.|我们喜欢冰球。|球类和棋类前用 play|说喜好|ln22-12
2|2|My sister/is/hungry.|我姐姐很饿。|先说谁，再说怎么样|人物特点|ln22-13
2|2|Is/tomorrow/Monday?|明天是星期一吗？|先问明天是不是|说星期|ln22-14
2|2|We/start/at noon.|我们在中午出发。|在几点要加 at|说时间|ln22-15
2|2|Can/your friend/do/magic?|你的朋友会变魔术吗？|能不能要用 can 开头|问本领|ln22-0
2|2|Who/can/write well?|谁很会写字？|用 who 问人，最后说本领|问本领|ln22-1
2|2|We/take/out the trash.|我们倒垃圾。|先说我们，动作在中间|做家务|ln22-2
2|2|I/am/doing/my homework.|我正在写作业。|先说我正在，动作有小尾巴|做动作|ln22-3
2|2|Can/you please/pass the ball?|请你传球好吗？|礼貌提问用 can 开头|礼貌请求|ln22-4
2|2|How many/robots/do you/have?|你有多少机器人？|多少放在物品前|问数量|ln22-5
2|2|Are/there/two/coconuts?|有两个椰子吗？|先问有吗，再说数量和东西|问数量|ln22-6
2|2|Are/these/your/pens?|这些是你的钢笔吗？|问是你的吗，物品放最后|问归属|ln22-7
2|2|Is/your bag/near/the lamp?|你的包在灯旁边吗？|先说你的书包，位置放后面|问位置|ln22-8
2|2|My puppy/is/by/the door.|我的小狗在门边。|宠物在什么地方，地点放最后|说位置|ln22-9
2|2|Is/your aunt/a farmer?|你阿姨是一名农民吗？|问是不是先说 is|问职业|ln22-10
2|2|Where/is/your grandpa?|你的爷爷在哪里？|用 where 引出地点问题|问人物|ln22-11
2|2|We/like/to play/basketball.|我们喜欢篮球。|球类和棋类前用 play|说喜好|ln22-12
2|2|My sister/is/fine.|我姐姐很好。|先说谁，再说怎么样|人物特点|ln22-13
2|2|Is/tomorrow/Wednesday?|明天是星期三吗？|先问明天是不是|说星期|ln22-14
2|2|We/start/at six.|我们在六点出发。|在几点要加 at|说时间|ln22-15
2|2|Can/your friend/play/chess?|你的朋友会下国际象棋吗？|能不能要用 can 开头|问本领|ln22-0
2|2|Who/can/walk well?|谁很会走路？|用 who 问人，最后说本领|问本领|ln22-1
2|2|We/bake/bread.|我们烤面包。|先说我们，动作在中间|做家务|ln22-2
2|2|I/am/feeding/my cat.|我正在喂猫。|先说我正在，动作有小尾巴|做动作|ln22-3
2|2|Can/you please/draw a star?|请你画星星好吗？|礼貌提问用 can 开头|礼貌请求|ln22-4
2|2|How many/puzzles/do you/have?|你有多少拼图？|多少放在物品前|问数量|ln22-5
2|2|Are/there/two/hamburgers?|有两个汉堡吗？|先问有吗，再说数量和东西|问数量|ln22-6
2|2|Are/these/your/pictures?|这些是你的画吗？|问是你的吗，物品放最后|问归属|ln22-7
2|2|Is/your bag/near/the piano?|你的包在钢琴旁边吗？|先说你的书包，位置放后面|问位置|ln22-8
2|2|My frog/is/by/the door.|我的青蛙在门边。|宠物在什么地方，地点放最后|说位置|ln22-9
2|2|Is/your aunt/an actor?|你阿姨是一名演员吗？|问是不是先说 is|问职业|ln22-10
2|2|Where/is/your teacher?|你的老师在哪里？|用 where 引出地点问题|问人物|ln22-11
2|2|We/like/to play/chess.|我们喜欢国际象棋。|球类和棋类前用 play|说喜好|ln22-12
2|2|My sister/is/scared.|我姐姐很害怕。|先说谁，再说怎么样|人物特点|ln22-13
2|2|Is/tomorrow/Thursday?|明天是星期四吗？|先问明天是不是|说星期|ln22-14
2|2|We/start/at five twenty.|我们在五点二十分出发。|在几点要加 at|说时间|ln22-15
2|2|Can/your friend/play/soccer?|你的朋友会踢足球吗？|能不能要用 can 开头|问本领|ln22-0
2|2|Who/can/run well?|谁很会跑步？|用 who 问人，最后说本领|问本领|ln22-1
2|2|We/fold/the clothes.|我们叠衣服。|先说我们，动作在中间|做家务|ln22-2
2|2|I/am/washing/my face.|我正在洗脸。|先说我正在，动作有小尾巴|做动作|ln22-3
2|2|Can/you please/clap your hands?|请你拍手好吗？|礼貌提问用 can 开头|礼貌请求|ln22-4
2|2|How many/toy cars/do you/have?|你有多少玩具车？|多少放在物品前|问数量|ln22-5
2|2|Are/there/two/strawberries?|有两颗草莓吗？|先问有吗，再说数量和东西|问数量|ln22-6
2|2|Are/these/your/pencil cases?|这些是你的铅笔盒吗？|问是你的吗，物品放最后|问归属|ln22-7
2|2|Is/your bag/near/the radio?|你的包在收音机旁边吗？|先说你的书包，位置放后面|问位置|ln22-8
2|2|My goose/is/by/the door.|我的鹅在门边。|宠物在什么地方，地点放最后|说位置|ln22-9
2|2|Is/your aunt/a driver?|你阿姨是一名司机吗？|问是不是先说 is|问职业|ln22-10
2|2|Where/is/your mom?|你的妈妈在哪里？|用 where 引出地点问题|问人物|ln22-11
2|2|We/like/to play/badminton.|我们喜欢羽毛球。|球类和棋类前用 play|说喜好|ln22-12
2|2|My sister/is/tired.|我姐姐很累。|先说谁，再说怎么样|人物特点|ln22-13
2|2|Is/tomorrow/Saturday?|明天是星期六吗？|先问明天是不是|说星期|ln22-14
2|2|We/start/at seven.|我们在七点出发。|在几点要加 at|说时间|ln22-15
2|2|Can/your friend/speak/English?|你的朋友会说英语吗？|能不能要用 can 开头|问本领|ln22-0
2|2|Who/can/cook well?|谁很会做饭？|用 who 问人，最后说本领|问本领|ln22-1
2|2|We/set/the table.|我们摆餐具。|先说我们，动作在中间|做家务|ln22-2
2|2|I/am/taking/a shower.|我正在洗澡。|先说我正在，动作有小尾巴|做动作|ln22-3
2|2|Can/you please/open the door?|请你开门好吗？|礼貌提问用 can 开头|礼貌请求|ln22-4
2|2|How many/toy trains/do you/have?|你有多少玩具火车？|多少放在物品前|问数量|ln22-5
2|2|Are/there/two/dumplings?|有两个饺子吗？|先问有吗，再说数量和东西|问数量|ln22-6
2|2|Are/these/your/bells?|这些是你的铃铛吗？|问是你的吗，物品放最后|问归属|ln22-7
2|2|Is/your bag/near/the TV?|你的包在电视机旁边吗？|先说你的书包，位置放后面|问位置|ln22-8
2|2|My kitten/is/by/the door.|我的小猫在门边。|宠物在什么地方，地点放最后|说位置|ln22-9
2|2|Is/your aunt/a cook?|你阿姨是一名厨师吗？|问是不是先说 is|问职业|ln22-10
2|2|Where/is/your friend?|你的朋友在哪里？|用 where 引出地点问题|问人物|ln22-11
2|2|We/like/to play/volleyball.|我们喜欢排球。|球类和棋类前用 play|说喜好|ln22-12
2|2|My sister/is/young.|我姐姐很年轻。|先说谁，再说怎么样|人物特点|ln22-13
2|2|We/start/at eight.|我们在八点出发。|在几点要加 at|说时间|ln22-15
2|2|Can/your friend/cook/rice?|你的朋友会煮饭吗？|能不能要用 can 开头|问本领|ln22-0
2|2|Who/can/ride well?|谁很会骑车？|用 who 问人，最后说本领|问本领|ln22-1
2|2|We/feed/the birds.|我们喂鸟。|先说我们，动作在中间|做家务|ln22-2
2|2|I/am/eating/breakfast.|我正在吃早饭。|先说我正在，动作有小尾巴|做动作|ln22-3
2|2|Can/you please/read this word?|请你读这个词好吗？|礼貌提问用 can 开头|礼貌请求|ln22-4
2|2|How many/teddy bears/do you/have?|你有多少玩具熊？|多少放在物品前|问数量|ln22-5
2|2|Are/there/two/pears?|有两个梨吗？|先问有吗，再说数量和东西|问数量|ln22-6
2|2|Are/these/your/crayons?|这些是你的蜡笔吗？|问是你的吗，物品放最后|问归属|ln22-7
2|2|Is/your bag/near/the chair?|你的包在椅子旁边吗？|先说你的书包，位置放后面|问位置|ln22-8
2|2|My hen/is/by/the door.|我的母鸡在门边。|宠物在什么地方，地点放最后|说位置|ln22-9
2|2|Is/your aunt/a pilot?|你阿姨是一名飞行员吗？|问是不是先说 is|问职业|ln22-10
2|2|Where/is/your neighbor?|你的邻居在哪里？|用 where 引出地点问题|问人物|ln22-11
2|2|We/like/to play/football.|我们喜欢橄榄球。|球类和棋类前用 play|说喜好|ln22-12
2|2|My sister/is/brave.|我姐姐很勇敢。|先说谁，再说怎么样|人物特点|ln22-13
2|2|Can/your friend/play/tennis?|你的朋友会打网球吗？|能不能要用 can 开头|问本领|ln22-0
2|2|Who/can/read well?|谁很会阅读？|用 who 问人，最后说本领|问本领|ln22-1
2|2|We/make/lunch.|我们做午饭。|先说我们，动作在中间|做家务|ln22-2
2|2|I/am/brushing/my teeth.|我正在刷牙。|先说我正在，动作有小尾巴|做动作|ln22-3
2|2|Can/you please/sit down?|请你坐下好吗？|礼貌提问用 can 开头|礼貌请求|ln22-4
2|2|How many/puppets/do you/have?|你有多少手偶？|多少放在物品前|问数量|ln22-5
2|2|Are/there/two/sandwiches?|有两个三明治吗？|先问有吗，再说数量和东西|问数量|ln22-6
2|2|Are/these/your/forks?|这些是你的叉子吗？|问是你的吗，物品放最后|问归属|ln22-7
2|2|Is/your bag/near/the bed?|你的包在床旁边吗？|先说你的书包，位置放后面|问位置|ln22-8
2|2|My mouse/is/by/the door.|我的老鼠在门边。|宠物在什么地方，地点放最后|说位置|ln22-9
2|2|Is/your aunt/a dancer?|你阿姨是一名舞者吗？|问是不是先说 is|问职业|ln22-10
2|2|Where/is/your dad?|你的爸爸在哪里？|用 where 引出地点问题|问人物|ln22-11
2|2|We/like/to play/soccer.|我们喜欢足球。|球类和棋类前用 play|说喜好|ln22-12
2|2|My sister/is/careful.|我姐姐很细心。|先说谁，再说怎么样|人物特点|ln22-13
2|2|Can/your friend/play/the drums?|你的朋友会打鼓吗？|能不能要用 can 开头|问本领|ln22-0
2|2|We/walk/the dog.|我们遛狗。|先说我们，动作在中间|做家务|ln22-2
2|2|I/am/making/my bed.|我正在整理床铺。|先说我正在，动作有小尾巴|做动作|ln22-3
2|2|Can/you please/raise your hand?|请你举手好吗？|礼貌提问用 can 开头|礼貌请求|ln22-4
2|2|How many/toy boats/do you/have?|你有多少玩具船？|多少放在物品前|问数量|ln22-5
2|2|Are/there/two/tomatoes?|有两个番茄吗？|先问有吗，再说数量和东西|问数量|ln22-6
2|2|Are/these/your/gifts?|这些是你的礼物吗？|问是你的吗，物品放最后|问归属|ln22-7
2|2|Is/your bag/near/the basket?|你的包在篮子旁边吗？|先说你的书包，位置放后面|问位置|ln22-8
2|2|My turtle/is/by/the door.|我的乌龟在门边。|宠物在什么地方，地点放最后|说位置|ln22-9
2|2|Is/your aunt/a dentist?|你阿姨是一名牙医吗？|问是不是先说 is|问职业|ln22-10
3|0|Do/you/like/drawing cats?|你喜欢画猫吗？|先问喜欢吗，动作用动名词|问喜好|ln30-0
3|0|Does/he/like/table tennis?|他喜欢乒乓球吗？|问他喜欢吗，用 does 开头|问喜好|ln30-1
3|0|My sister/can/speak/English.|我的姐姐会说英语。|指出人物后，再说会什么|说本领|ln30-2
3|0|My mom/often cleans/the windows.|我妈妈常常擦窗户。|先说谁，经常放在动作前|日常习惯|ln30-3
3|0|I often/wash/my socks.|我经常洗袜子。|主语和经常放在一起|日常习惯|ln30-4
3|0|He/is/opening/the book.|他正在打开书。|用 be 加正在做的动作|正在做|ln30-5
3|0|Are/you/picking/apples?|你正在摘苹果吗？|问正在做吗，先用 are|问动作|ln30-6
3|0|Whose/boxes/are/these?|这些盒子是谁的？|先问是谁的，再说物品|物品归属|ln30-7
3|0|Is/the spoon/on/the desk?|那把勺子在书桌上吗？|先问物品在不在|问位置|ln30-8
3|0|There/are/five/lizards.|有五只蜥蜴。|有几只先说 there are|说数量|ln30-9
3|0|I/want to/see/the wolves.|我想去看狼。|先说想看，动物放在后面|参观动物园|ln30-10
3|0|You/can/draw/a taxi.|你可以画一辆出租车。|先说可以，再说动作和物品|画一画|ln30-11
3|0|How/can we/get to/the theater?|我们怎么去剧院？|先问怎么到，地点放在最后|问路|ln30-12
3|0|How much/is/this/potato?|这个土豆多少钱？|多少钱放在开头|问价格|ln30-13
3|0|How much/ice cream/do we/need?|我们需要多少冰淇淋？|不可数的量用 how much|问数量|ln30-14
3|0|Do/you/study/English?|你学英语吗？|学校科目要放在学的后面|学校生活|ln30-15
3|0|Do/you/like/playing tennis?|你喜欢打网球吗？|先问喜欢吗，动作用动名词|问喜好|ln30-0
3|0|Does/he/like/badminton?|他喜欢羽毛球吗？|问他喜欢吗，用 does 开头|问喜好|ln30-1
3|0|My brother/can/speak/English.|我的哥哥会说英语。|指出人物后，再说会什么|说本领|ln30-2
3|0|My mom/often cleans/the kitchen.|我妈妈常常打扫厨房。|先说谁，经常放在动作前|日常习惯|ln30-3
3|0|I often/comb/my hair.|我经常梳头。|主语和经常放在一起|日常习惯|ln30-4
3|0|He/is/asking/a question.|他正在提问。|用 be 加正在做的动作|正在做|ln30-5
3|0|Are/you/playing/a game?|你正在玩游戏吗？|问正在做吗，先用 are|问动作|ln30-6
3|0|Whose/pictures/are/these?|这些画是谁的？|先问是谁的，再说物品|物品归属|ln30-7
3|0|Is/the puzzle/on/the desk?|那盒拼图在书桌上吗？|先问物品在不在|问位置|ln30-8
3|0|There/are/five/crabs.|有五只螃蟹。|有几只先说 there are|说数量|ln30-9
3|0|I/want to/see/the hamsters.|我想去看仓鼠。|先说想看，动物放在后面|参观动物园|ln30-10
3|0|You/can/draw/a helicopter.|你可以画一架直升机。|先说可以，再说动作和物品|画一画|ln30-11
3|0|How/can we/get to/the hospital?|我们怎么去医院？|先问怎么到，地点放在最后|问路|ln30-12
3|0|How much/is/this/hamburger?|这个汉堡多少钱？|多少钱放在开头|问价格|ln30-13
3|0|How much/butter/do we/need?|我们需要多少黄油？|不可数的量用 how much|问数量|ln30-14
3|0|Do/you/study/math?|你学数学吗？|学校科目要放在学的后面|学校生活|ln30-15
3|0|Do/you/like/playing soccer?|你喜欢踢足球吗？|先问喜欢吗，动作用动名词|问喜好|ln30-0
3|0|Does/he/like/soccer?|他喜欢足球吗？|问他喜欢吗，用 does 开头|问喜好|ln30-1
3|0|My aunt/can/speak/English.|我的阿姨会说英语。|指出人物后，再说会什么|说本领|ln30-2
3|0|My mom/often washes/the car.|我妈妈常常洗车。|先说谁，经常放在动作前|日常习惯|ln30-3
3|0|I often/feed/my cat.|我经常喂猫。|主语和经常放在一起|日常习惯|ln30-4
3|0|He/is/making/a model.|他正在做模型。|用 be 加正在做的动作|正在做|ln30-5
3|0|Are/you/building/a tower?|你正在搭高塔吗？|问正在做吗，先用 are|问动作|ln30-6
3|0|Whose/bags/are/these?|这些包是谁的？|先问是谁的，再说物品|物品归属|ln30-7
3|0|Is/the teddy bear/on/the desk?|那只玩具熊在书桌上吗？|先问物品在不在|问位置|ln30-8
3|0|There/are/five/shells.|有五枚贝壳。|有几只先说 there are|说数量|ln30-9
3|0|I/want to/see/the kangaroos.|我想去看袋鼠。|先说想看，动物放在后面|参观动物园|ln30-10
3|0|You/can/draw/a motorcycle.|你可以画一辆摩托车。|先说可以，再说动作和物品|画一画|ln30-11
3|0|How/can we/get to/the art gallery?|我们怎么去美术馆？|先问怎么到，地点放在最后|问路|ln30-12
3|0|How much/is/this/dumpling?|这个饺子多少钱？|多少钱放在开头|问价格|ln30-13
3|0|How much/corn/do we/need?|我们需要多少玉米？|不可数的量用 how much|问数量|ln30-14
3|0|Do/you/study/science?|你学科学吗？|学校科目要放在学的后面|学校生活|ln30-15
3|0|Do/you/like/playing chess?|你喜欢下国际象棋吗？|先问喜欢吗，动作用动名词|问喜好|ln30-0
3|0|Does/he/like/football?|他喜欢橄榄球吗？|问他喜欢吗，用 does 开头|问喜好|ln30-1
3|0|My dad/can/speak/English.|我的爸爸会说英语。|指出人物后，再说会什么|说本领|ln30-2
3|0|My mom/often sweeps/the floor.|我妈妈常常扫地。|先说谁，经常放在动作前|日常习惯|ln30-3
3|0|I often/clean/my room.|我经常打扫房间。|主语和经常放在一起|日常习惯|ln30-4
3|0|He/is/answering/the question.|他正在回答问题。|用 be 加正在做的动作|正在做|ln30-5
3|0|Are/you/watching/a movie?|你正在看电影吗？|问正在做吗，先用 are|问动作|ln30-6
3|0|Whose/pencil cases/are/these?|这些铅笔盒是谁的？|先问是谁的，再说物品|物品归属|ln30-7
3|0|Is/the cup/on/the desk?|那个杯子在书桌上吗？|先问物品在不在|问位置|ln30-8
3|0|There/are/five/ladybugs.|有五只瓢虫。|有几只先说 there are|说数量|ln30-9
3|0|I/want to/see/the ducks.|我想去看鸭子。|先说想看，动物放在后面|参观动物园|ln30-10
3|0|You/can/draw/a bicycle.|你可以画一辆单车。|先说可以，再说动作和物品|画一画|ln30-11
3|0|How/can we/get to/the airport?|我们怎么去机场？|先问怎么到，地点放在最后|问路|ln30-12
3|0|How much/is/this/pie?|这个馅饼多少钱？|多少钱放在开头|问价格|ln30-13
3|0|How much/soup/do we/need?|我们需要多少汤？|不可数的量用 how much|问数量|ln30-14
3|0|Do/you/study/Spanish?|你学西班牙语吗？|学校科目要放在学的后面|学校生活|ln30-15
3|0|Do/you/like/cooking rice?|你喜欢煮饭吗？|先问喜欢吗，动作用动名词|问喜好|ln30-0
3|0|Does/he/like/baseball?|他喜欢棒球吗？|问他喜欢吗，用 does 开头|问喜好|ln30-1
3|0|My best friend/can/speak/English.|我的好朋友会说英语。|指出人物后，再说会什么|说本领|ln30-2
3|0|My mom/often washes/the dishes.|我妈妈常常洗碗。|先说谁，经常放在动作前|日常习惯|ln30-3
3|0|I often/make/my bed.|我经常整理床铺。|主语和经常放在一起|日常习惯|ln30-4
3|0|He/is/speaking/Chinese.|他正在说中文。|用 be 加正在做的动作|正在做|ln30-5
3|0|Are/you/telling/a joke?|你正在讲笑话吗？|问正在做吗，先用 are|问动作|ln30-6
3|0|Whose/maps/are/these?|这些地图是谁的？|先问是谁的，再说物品|物品归属|ln30-7
3|0|Is/the robot/on/the desk?|那个机器人在书桌上吗？|先问物品在不在|问位置|ln30-8
3|0|There/are/five/lighthouses.|有五座灯塔。|有几只先说 there are|说数量|ln30-9
3|0|I/want to/see/the elephants.|我想去看大象。|先说想看，动物放在后面|参观动物园|ln30-10
3|0|You/can/draw/a van.|你可以画一辆面包车。|先说可以，再说动作和物品|画一画|ln30-11
3|0|How/can we/get to/the bank?|我们怎么去银行？|先问怎么到，地点放在最后|问路|ln30-12
3|0|How much/is/this/pancake?|这张煎饼多少钱？|多少钱放在开头|问价格|ln30-13
3|0|How much/milk/do we/need?|我们需要多少牛奶？|不可数的量用 how much|问数量|ln30-14
3|0|Do/you/study/art?|你学美术吗？|学校科目要放在学的后面|学校生活|ln30-15
3|0|Do/you/like/writing stories?|你喜欢写故事吗？|先问喜欢吗，动作用动名词|问喜好|ln30-0
3|0|Does/he/like/chess?|他喜欢国际象棋吗？|问他喜欢吗，用 does 开头|问喜好|ln30-1
3|0|My grandma/can/speak/English.|我的奶奶会说英语。|指出人物后，再说会什么|说本领|ln30-2
3|0|My mom/often walks/the dog.|我妈妈常常遛狗。|先说谁，经常放在动作前|日常习惯|ln30-3
3|0|I often/brush/my teeth.|我经常刷牙。|主语和经常放在一起|日常习惯|ln30-4
3|0|He/is/studying/math.|他正在学数学。|用 be 加正在做的动作|正在做|ln30-5
3|0|Are/you/taking/photos?|你正在拍照吗？|问正在做吗，先用 are|问动作|ln30-6
3|0|Whose/stamps/are/these?|这些邮票是谁的？|先问是谁的，再说物品|物品归属|ln30-7
3|0|Is/the fan/on/the desk?|那把扇子在书桌上吗？|先问物品在不在|问位置|ln30-8
3|0|There/are/five/bats.|有五只蝙蝠。|有几只先说 there are|说数量|ln30-9
3|0|I/want to/see/the frogs.|我想去看青蛙。|先说想看，动物放在后面|参观动物园|ln30-10
3|0|You/can/draw/a plane.|你可以画一架飞机。|先说可以，再说动作和物品|画一画|ln30-11
3|0|How/can we/get to/the harbor?|我们怎么去海港？|先问怎么到，地点放在最后|问路|ln30-12
3|0|How much/is/this/carrot?|这根胡萝卜多少钱？|多少钱放在开头|问价格|ln30-13
3|0|How much/pork/do we/need?|我们需要多少猪肉？|不可数的量用 how much|问数量|ln30-14
3|0|Do/you/study/music?|你学音乐吗？|学校科目要放在学的后面|学校生活|ln30-15
3|0|Do/you/like/riding a bike?|你喜欢骑自行车吗？|先问喜欢吗，动作用动名词|问喜好|ln30-0
3|0|Does/he/like/hockey?|他喜欢冰球吗？|问他喜欢吗，用 does 开头|问喜好|ln30-1
3|0|My classmate/can/speak/English.|我的同学会说英语。|指出人物后，再说会什么|说本领|ln30-2
3|0|My mom/often feeds/the dog.|我妈妈常常喂狗。|先说谁，经常放在动作前|日常习惯|ln30-3
3|0|I often/wash/my hands.|我经常洗手。|主语和经常放在一起|日常习惯|ln30-4
3|0|He/is/painting/a picture.|他正在画画。|用 be 加正在做的动作|正在做|ln30-5
3|0|Are/you/buying/a gift?|你正在买礼物吗？|问正在做吗，先用 are|问动作|ln30-6
3|0|Whose/brushes/are/these?|这些画笔是谁的？|先问是谁的，再说物品|物品归属|ln30-7
3|0|Is/the plate/on/the desk?|那个盘子在书桌上吗？|先问物品在不在|问位置|ln30-8
3|0|There/are/five/whales.|有五头鲸。|有几只先说 there are|说数量|ln30-9
3|0|I/want to/see/the horses.|我想去看马。|先说想看，动物放在后面|参观动物园|ln30-10
3|0|You/can/draw/a spaceship.|你可以画一艘飞船。|先说可以，再说动作和物品|画一画|ln30-11
3|0|How/can we/get to/the cinema?|我们怎么去电影院？|先问怎么到，地点放在最后|问路|ln30-12
3|0|How much/is/this/pumpkin?|这个南瓜多少钱？|多少钱放在开头|问价格|ln30-13
3|0|How much/salad/do we/need?|我们需要多少沙拉？|不可数的量用 how much|问数量|ln30-14
3|0|Do/you/study/geography?|你学地理吗？|学校科目要放在学的后面|学校生活|ln30-15
3|0|Do/you/like/making cakes?|你喜欢做蛋糕吗？|先问喜欢吗，动作用动名词|问喜好|ln30-0
3|0|Does/he/like/volleyball?|他喜欢排球吗？|问他喜欢吗，用 does 开头|问喜好|ln30-1
3|0|My neighbor/can/speak/English.|我的邻居会说英语。|指出人物后，再说会什么|说本领|ln30-2
3|0|My mom/often waters/the plants.|我妈妈常常给植物浇水。|先说谁，经常放在动作前|日常习惯|ln30-3
3|0|I often/wash/my face.|我经常洗脸。|主语和经常放在一起|日常习惯|ln30-4
3|0|Are/you/catching/a ball?|你正在接球吗？|问正在做吗，先用 are|问动作|ln30-6
3|0|Whose/pencils/are/these?|这些铅笔是谁的？|先问是谁的，再说物品|物品归属|ln30-7
3|0|Is/the block/on/the desk?|那块积木在书桌上吗？|先问物品在不在|问位置|ln30-8
3|0|There/are/five/dolphins.|有五只海豚。|有几只先说 there are|说数量|ln30-9
3|0|I/want to/see/the parrots.|我想去看鹦鹉。|先说想看，动物放在后面|参观动物园|ln30-10
3|0|You/can/draw/a car.|你可以画一辆汽车。|先说可以，再说动作和物品|画一画|ln30-11
3|0|How/can we/get to/the restaurant?|我们怎么去餐馆？|先问怎么到，地点放在最后|问路|ln30-12
3|0|How much/is/this/tomato?|这个番茄多少钱？|多少钱放在开头|问价格|ln30-13
3|0|How much/water/do we/need?|我们需要多少水？|不可数的量用 how much|问数量|ln30-14
3|0|Do/you/study/Chinese?|你学语文吗？|学校科目要放在学的后面|学校生活|ln30-15
3|0|Do/you/like/telling stories?|你喜欢讲故事吗？|先问喜欢吗，动作用动名词|问喜好|ln30-0
3|0|Does/he/like/tennis?|他喜欢网球吗？|问他喜欢吗，用 does 开头|问喜好|ln30-1
3|0|My teacher/can/speak/English.|我的老师会说英语。|指出人物后，再说会什么|说本领|ln30-2
3|0|My mom/often takes/out the trash.|我妈妈常常倒垃圾。|先说谁，经常放在动作前|日常习惯|ln30-3
3|0|I often/take/a shower.|我经常洗澡。|主语和经常放在一起|日常习惯|ln30-4
3|0|He/is/cleaning/the board.|他正在擦黑板。|用 be 加正在做的动作|正在做|ln30-5
3|0|Are/you/singing/a song?|你正在唱歌吗？|问正在做吗，先用 are|问动作|ln30-6
3|0|Whose/stickers/are/these?|这些贴纸是谁的？|先问是谁的，再说物品|物品归属|ln30-7
3|0|Is/the top/on/the desk?|那个陀螺在书桌上吗？|先问物品在不在|问位置|ln30-8
3|0|There/are/five/eagles.|有五只鹰。|有几只先说 there are|说数量|ln30-9
3|0|I/want to/see/the geese.|我想去看鹅。|先说想看，动物放在后面|参观动物园|ln30-10
3|0|You/can/draw/a tractor.|你可以画一辆拖拉机。|先说可以，再说动作和物品|画一画|ln30-11
3|0|How/can we/get to/the bookstore?|我们怎么去书店？|先问怎么到，地点放在最后|问路|ln30-12
3|0|How much/is/this/pizza?|这张披萨多少钱？|多少钱放在开头|问价格|ln30-13
3|0|How much/cheese/do we/need?|我们需要多少奶酪？|不可数的量用 how much|问数量|ln30-14
3|0|Do/you/study/French?|你学法语吗？|学校科目要放在学的后面|学校生活|ln30-15
3|0|Do/you/like/flying a kite?|你喜欢放风筝吗？|先问喜欢吗，动作用动名词|问喜好|ln30-0
3|0|Does/he/like/basketball?|他喜欢篮球吗？|问他喜欢吗，用 does 开头|问喜好|ln30-1
3|0|My cousin/can/speak/English.|我的表弟会说英语。|指出人物后，再说会什么|说本领|ln30-2
3|0|My mom/often helps/at home.|我妈妈常常做家务。|先说谁，经常放在动作前|日常习惯|ln30-3
3|0|I often/pack/my bag.|我经常收拾书包。|主语和经常放在一起|日常习惯|ln30-4
3|0|He/is/writing/a poem.|他正在写诗。|用 be 加正在做的动作|正在做|ln30-5
3|0|Are/you/climbing/a tree?|你正在爬树吗？|问正在做吗，先用 are|问动作|ln30-6
3|0|Whose/erasers/are/these?|这些橡皮是谁的？|先问是谁的，再说物品|物品归属|ln30-7
3|0|Is/the puppet/on/the desk?|那个手偶在书桌上吗？|先问物品在不在|问位置|ln30-8
3|0|There/are/five/lobsters.|有五只龙虾。|有几只先说 there are|说数量|ln30-9
3|0|I/want to/see/the owls.|我想去看猫头鹰。|先说想看，动物放在后面|参观动物园|ln30-10
3|0|You/can/draw/a bus.|你可以画一辆公交车。|先说可以，再说动作和物品|画一画|ln30-11
3|0|How/can we/get to/the bus stop?|我们怎么去公交站？|先问怎么到，地点放在最后|问路|ln30-12
3|0|How much/is/this/sandwich?|这个三明治多少钱？|多少钱放在开头|问价格|ln30-13
3|0|How much/tea/do we/need?|我们需要多少茶？|不可数的量用 how much|问数量|ln30-14
3|0|Do/you/study/history?|你学历史吗？|学校科目要放在学的后面|学校生活|ln30-15
3|0|Do/you/like/doing magic?|你喜欢变魔术吗？|先问喜欢吗，动作用动名词|问喜好|ln30-0
3|0|My friend/can/speak/English.|我的朋友会说英语。|指出人物后，再说会什么|说本领|ln30-2
3|0|My mom/often sets/the table.|我妈妈常常摆餐具。|先说谁，经常放在动作前|日常习惯|ln30-3
3|0|I often/do/my homework.|我经常写作业。|主语和经常放在一起|日常习惯|ln30-4
3|0|He/is/writing/a letter.|他正在写信。|用 be 加正在做的动作|正在做|ln30-5
3|0|Are/you/visiting/the zoo?|你正在逛动物园吗？|问正在做吗，先用 are|问动作|ln30-6
3|1|Does/your sister/play/chess?|你姐姐会下国际象棋吗？|单数人物用 does，动词用原形|一般疑问|ln31-0
3|1|Would/you/like to/build a tower?|你愿意搭高塔吗？|先用 would 提问，再说想做什么|邀请同伴|ln31-1
3|1|Shall/we/make/a model?|咱们做模型好吗？|提议大家一起做，用 shall|邀请同伴|ln31-2
3|1|Who/is/making/lunch?|谁正在做午饭？|问谁正在做，who 放在最前面|正在做|ln31-3
3|1|May/I/have/some black tea?|我能喝点红茶吗？|想要一点，用 may 提问|礼貌请求|ln31-4
3|1|Can/I/borrow/your book?|我可以借你的书吗？|借用物品用 borrow|礼貌请求|ln31-5
3|1|Which/way/is/the farm?|农场在哪个方向？|先说怎么走，目的地放在最后|问路|ln31-6
3|1|How much/are/these/jackets?|这些夹克多少钱？|复数物品要用 are|问价格|ln31-7
3|1|Where/does/your cousin/work?|你的表弟在哪儿工作？|先问在哪里，工作放在最后|问位置|ln31-8
3|1|My brother/wants/to be/a dancer.|我哥哥想当舞者。|想成为的职业放在最后|讲愿望|ln31-9
3|1|There are/six/pineapples/in the bag.|袋子里有六个菠萝。|先说装了多少，再说装在哪|数量表达|ln31-10
3|1|Is/there/any/cheese?|还有奶酪吗？|问有没有时用 any|数量表达|ln31-11
3|1|The show/starts/at/six.|演出在六点开始。|时间放在 at 后面|时间表达|ln31-12
3|1|My birthday/is/in/December.|我的生日在十二月。|月份前面用 in|时间表达|ln31-13
3|1|This/button/is/for you.|这颗纽扣是给你的。|用 for 说明送给谁|物品归属|ln31-14
3|1|Put/the stopwatch/on/the chair.|把秒表放在椅子上。|先说把什么放在哪儿|听指令|ln31-15
3|1|Does/your sister/write/stories?|你姐姐会写故事吗？|单数人物用 does，动词用原形|一般疑问|ln31-0
3|1|Would/you/like to/climb a tree?|你愿意爬树吗？|先用 would 提问，再说想做什么|邀请同伴|ln31-1
3|1|Shall/we/clean/the board?|咱们擦黑板好吗？|提议大家一起做，用 shall|邀请同伴|ln31-2
3|1|Who/is/walking/the dog?|谁正在遛狗？|问谁正在做，who 放在最前面|正在做|ln31-3
3|1|May/I/have/some warm water?|我能喝点温水吗？|想要一点，用 may 提问|礼貌请求|ln31-4
3|1|Can/I/borrow/your puppet?|我可以借你的手偶吗？|借用物品用 borrow|礼貌请求|ln31-5
3|1|Which/way/is/the market?|市场在哪个方向？|先说怎么走，目的地放在最后|问路|ln31-6
3|1|How much/are/these/skirts?|这些裙子多少钱？|复数物品要用 are|问价格|ln31-7
3|1|Where/does/your aunt/work?|你的阿姨在哪儿工作？|先问在哪里，工作放在最后|问位置|ln31-8
3|1|My brother/wants/to be/a musician.|我哥哥想当音乐家。|想成为的职业放在最后|讲愿望|ln31-9
3|1|There are/six/peaches/in the bag.|袋子里有六个桃子。|先说装了多少，再说装在哪|数量表达|ln31-10
3|1|Is/there/any/water?|还有水吗？|问有没有时用 any|数量表达|ln31-11
3|1|The show/starts/at/eight.|演出在八点开始。|时间放在 at 后面|时间表达|ln31-12
3|1|My birthday/is/in/March.|我的生日在三月。|月份前面用 in|时间表达|ln31-13
3|1|This/gift/is/for you.|这份礼物是给你的。|用 for 说明送给谁|物品归属|ln31-14
3|1|Put/the bottle/on/the chair.|把瓶子放在椅子上。|先说把什么放在哪儿|听指令|ln31-15
3|1|Does/your sister/tell/stories?|你姐姐会讲故事吗？|单数人物用 does，动词用原形|一般疑问|ln31-0
3|1|Would/you/like to/visit the zoo?|你愿意逛动物园吗？|先用 would 提问，再说想做什么|邀请同伴|ln31-1
3|1|Shall/we/draw/a picture?|咱们画画好吗？|提议大家一起做，用 shall|邀请同伴|ln31-2
3|1|Who/is/watering/the plants?|谁正在给植物浇水？|问谁正在做，who 放在最前面|正在做|ln31-3
3|1|May/I/have/some milk?|我能喝点牛奶吗？|想要一点，用 may 提问|礼貌请求|ln31-4
3|1|Can/I/borrow/your map?|我可以借你的地图吗？|借用物品用 borrow|礼貌请求|ln31-5
3|1|Which/way/is/the hospital?|医院在哪个方向？|先说怎么走，目的地放在最后|问路|ln31-6
3|1|How much/are/these/scarves?|这些围巾多少钱？|复数物品要用 are|问价格|ln31-7
3|1|Where/does/your grandpa/work?|你的爷爷在哪儿工作？|先问在哪里，工作放在最后|问位置|ln31-8
3|1|My brother/wants/to be/an astronaut.|我哥哥想当宇航员。|想成为的职业放在最后|讲愿望|ln31-9
3|1|There are/six/hot dogs/in the bag.|袋子里有六个热狗。|先说装了多少，再说装在哪|数量表达|ln31-10
3|1|Is/there/any/pork?|还有猪肉吗？|问有没有时用 any|数量表达|ln31-11
3|1|The show/starts/at/seven.|演出在七点开始。|时间放在 at 后面|时间表达|ln31-12
3|1|My birthday/is/in/February.|我的生日在二月。|月份前面用 in|时间表达|ln31-13
3|1|This/towel/is/for you.|这条毛巾是给你的。|用 for 说明送给谁|物品归属|ln31-14
3|1|Put/the rope/on/the chair.|把绳子放在椅子上。|先说把什么放在哪儿|听指令|ln31-15
3|1|Does/your sister/do/magic?|你姐姐会变魔术吗？|单数人物用 does，动词用原形|一般疑问|ln31-0
3|1|Would/you/like to/sing a song?|你愿意唱歌吗？|先用 would 提问，再说想做什么|邀请同伴|ln31-1
3|1|Shall/we/write/a letter?|咱们写信好吗？|提议大家一起做，用 shall|邀请同伴|ln31-2
3|1|Who/is/cooking/dinner?|谁正在做晚饭？|问谁正在做，who 放在最前面|正在做|ln31-3
3|1|May/I/have/some water?|我能喝点水吗？|想要一点，用 may 提问|礼貌请求|ln31-4
3|1|Can/I/borrow/your notebook?|我可以借你的笔记本吗？|借用物品用 borrow|礼貌请求|ln31-5
3|1|Which/way/is/the supermarket?|超市在哪个方向？|先说怎么走，目的地放在最后|问路|ln31-6
3|1|How much/are/these/sweaters?|这些毛衣多少钱？|复数物品要用 are|问价格|ln31-7
3|1|Where/does/your mom/work?|你的妈妈在哪儿工作？|先问在哪里，工作放在最后|问位置|ln31-8
3|1|My brother/wants/to be/a guide.|我哥哥想当导游。|想成为的职业放在最后|讲愿望|ln31-9
3|1|There are/six/carrots/in the bag.|袋子里有六根胡萝卜。|先说装了多少，再说装在哪|数量表达|ln31-10
3|1|Is/there/any/juice?|还有果汁吗？|问有没有时用 any|数量表达|ln31-11
3|1|The show/starts/at/noon.|演出在中午开始。|时间放在 at 后面|时间表达|ln31-12
3|1|My birthday/is/in/April.|我的生日在四月。|月份前面用 in|时间表达|ln31-13
3|1|This/bowl/is/for you.|这个碗是给你的。|用 for 说明送给谁|物品归属|ln31-14
3|1|Put/the glove/on/the chair.|把手套放在椅子上。|先说把什么放在哪儿|听指令|ln31-15
3|1|Does/your sister/draw/cats?|你姐姐会画猫吗？|单数人物用 does，动词用原形|一般疑问|ln31-0
3|1|Would/you/like to/buy a gift?|你愿意买礼物吗？|先用 would 提问，再说想做什么|邀请同伴|ln31-1
3|1|Shall/we/open/the book?|咱们打开书好吗？|提议大家一起做，用 shall|邀请同伴|ln31-2
3|1|Who/is/feeding/the birds?|谁正在喂鸟？|问谁正在做，who 放在最前面|正在做|ln31-3
3|1|May/I/have/some green tea?|我能喝点绿茶吗？|想要一点，用 may 提问|礼貌请求|ln31-4
3|1|Can/I/borrow/your card?|我可以借你的卡片吗？|借用物品用 borrow|礼貌请求|ln31-5
3|1|Which/way/is/the hotel?|酒店在哪个方向？|先说怎么走，目的地放在最后|问路|ln31-6
3|1|How much/are/these/belts?|这些腰带多少钱？|复数物品要用 are|问价格|ln31-7
3|1|Where/does/your friend/work?|你的朋友在哪儿工作？|先问在哪里，工作放在最后|问位置|ln31-8
3|1|My brother/wants/to be/a swimmer.|我哥哥想当游泳运动员。|想成为的职业放在最后|讲愿望|ln31-9
3|1|There are/six/eggs/in the bag.|袋子里有六枚鸡蛋。|先说装了多少，再说装在哪|数量表达|ln31-10
3|1|Is/there/any/corn?|还有玉米吗？|问有没有时用 any|数量表达|ln31-11
3|1|The show/starts/at/half past nine.|演出在九点半开始。|时间放在 at 后面|时间表达|ln31-12
3|1|My birthday/is/in/September.|我的生日在九月。|月份前面用 in|时间表达|ln31-13
3|1|This/coin/is/for you.|这枚硬币是给你的。|用 for 说明送给谁|物品归属|ln31-14
3|1|Put/the fan/on/the chair.|把扇子放在椅子上。|先说把什么放在哪儿|听指令|ln31-15
3|1|Does/your sister/play/tennis?|你姐姐会打网球吗？|单数人物用 does，动词用原形|一般疑问|ln31-0
3|1|Would/you/like to/play outside?|你愿意在外面玩吗？|先用 would 提问，再说想做什么|邀请同伴|ln31-1
3|1|Shall/we/answer/the question?|咱们回答问题好吗？|提议大家一起做，用 shall|邀请同伴|ln31-2
3|1|Who/is/taking/out the trash?|谁正在倒垃圾？|问谁正在做，who 放在最前面|正在做|ln31-3
3|1|May/I/have/some lemonade?|我能喝点柠檬水吗？|想要一点，用 may 提问|礼貌请求|ln31-4
3|1|Can/I/borrow/your puzzle?|我可以借你的拼图吗？|借用物品用 borrow|礼貌请求|ln31-5
3|1|Which/way/is/the zoo?|动物园在哪个方向？|先说怎么走，目的地放在最后|问路|ln31-6
3|1|How much/are/these/shoe boxes?|这些鞋盒多少钱？|复数物品要用 are|问价格|ln31-7
3|1|Where/does/your neighbor/work?|你的邻居在哪儿工作？|先问在哪里，工作放在最后|问位置|ln31-8
3|1|My brother/wants/to be/a firefighter.|我哥哥想当消防员。|想成为的职业放在最后|讲愿望|ln31-9
3|1|There are/six/kiwis/in the bag.|袋子里有六个猕猴桃。|先说装了多少，再说装在哪|数量表达|ln31-10
3|1|Is/there/any/ice cream?|还有冰淇淋吗？|问有没有时用 any|数量表达|ln31-11
3|1|The show/starts/at/ten.|演出在十点开始。|时间放在 at 后面|时间表达|ln31-12
3|1|This/watch/is/for you.|这块手表是给你的。|用 for 说明送给谁|物品归属|ln31-14
3|1|Put/the book/on/the chair.|把书放在椅子上。|先说把什么放在哪儿|听指令|ln31-15
3|1|Does/your sister/play/the piano?|你姐姐会弹钢琴吗？|单数人物用 does，动词用原形|一般疑问|ln31-0
3|1|Would/you/like to/pick apples?|你愿意摘苹果吗？|先用 would 提问，再说想做什么|邀请同伴|ln31-1
3|1|Who/is/folding/the clothes?|谁正在叠衣服？|问谁正在做，who 放在最前面|正在做|ln31-3
3|1|May/I/have/some tea?|我能喝点茶吗？|想要一点，用 may 提问|礼貌请求|ln31-4
3|1|Can/I/borrow/your eraser?|我可以借你的橡皮吗？|借用物品用 borrow|礼貌请求|ln31-5
3|1|Which/way/is/the shop?|商店在哪个方向？|先说怎么走，目的地放在最后|问路|ln31-6
3|1|How much/are/these/dresses?|这些连衣裙多少钱？|复数物品要用 are|问价格|ln31-7
3|1|Where/does/your teacher/work?|你的老师在哪儿工作？|先问在哪里，工作放在最后|问位置|ln31-8
3|1|My brother/wants/to be/a photographer.|我哥哥想当摄影师。|想成为的职业放在最后|讲愿望|ln31-9
3|1|There are/six/lemons/in the bag.|袋子里有六个柠檬。|先说装了多少，再说装在哪|数量表达|ln31-10
3|1|Is/there/any/chocolate?|还有巧克力吗？|问有没有时用 any|数量表达|ln31-11
3|1|The show/starts/at/six thirty.|演出在六点三十分开始。|时间放在 at 后面|时间表达|ln31-12
3|1|My birthday/is/in/October.|我的生日在十月。|月份前面用 in|时间表达|ln31-13
3|1|This/cup/is/for you.|这个杯子是给你的。|用 for 说明送给谁|物品归属|ln31-14
3|1|Put/the fork/on/the chair.|把叉子放在椅子上。|先说把什么放在哪儿|听指令|ln31-15
3|1|Does/your sister/speak/English?|你姐姐会说英语吗？|单数人物用 does，动词用原形|一般疑问|ln31-0
3|1|Would/you/like to/cook a meal?|你愿意做饭吗？|先用 would 提问，再说想做什么|邀请同伴|ln31-1
3|1|Shall/we/speak/Chinese?|咱们说中文好吗？|提议大家一起做，用 shall|邀请同伴|ln31-2
3|1|Who/is/cleaning/the kitchen?|谁正在打扫厨房？|问谁正在做，who 放在最前面|正在做|ln31-3
3|1|Can/I/borrow/your kite?|我可以借你的风筝吗？|借用物品用 borrow|礼貌请求|ln31-5
3|1|Which/way/is/the museum?|博物馆在哪个方向？|先说怎么走，目的地放在最后|问路|ln31-6
3|1|How much/are/these/gloves?|这些手套多少钱？|复数物品要用 are|问价格|ln31-7
3|1|Where/does/your dad/work?|你的爸爸在哪儿工作？|先问在哪里，工作放在最后|问位置|ln31-8
3|1|My brother/wants/to be/an actor.|我哥哥想当演员。|想成为的职业放在最后|讲愿望|ln31-9
3|1|There are/six/coconuts/in the bag.|袋子里有六个椰子。|先说装了多少，再说装在哪|数量表达|ln31-10
3|1|Is/there/any/tea?|还有茶吗？|问有没有时用 any|数量表达|ln31-11
3|1|The show/starts/at/eight fifteen.|演出在八点十五分开始。|时间放在 at 后面|时间表达|ln31-12
3|1|My birthday/is/in/January.|我的生日在一月。|月份前面用 in|时间表达|ln31-13
3|1|This/camera/is/for you.|这台相机是给你的。|用 for 说明送给谁|物品归属|ln31-14
3|1|Put/the raincoat/on/the chair.|把雨衣放在椅子上。|先说把什么放在哪儿|听指令|ln31-15
3|1|Does/your sister/make/cakes?|你姐姐会做蛋糕吗？|单数人物用 does，动词用原形|一般疑问|ln31-0
3|1|Would/you/like to/tell a joke?|你愿意讲笑话吗？|先用 would 提问，再说想做什么|邀请同伴|ln31-1
3|1|Shall/we/learn/a song?|咱们学唱歌好吗？|提议大家一起做，用 shall|邀请同伴|ln31-2
3|1|Who/is/baking/bread?|谁正在烤面包？|问谁正在做，who 放在最前面|正在做|ln31-3
3|1|Can/I/borrow/your teddy bear?|我可以借你的玩具熊吗？|借用物品用 borrow|礼貌请求|ln31-5
3|1|Which/way/is/the bookstore?|书店在哪个方向？|先说怎么走，目的地放在最后|问路|ln31-6
3|1|How much/are/these/shoes?|这些鞋多少钱？|复数物品要用 are|问价格|ln31-7
3|1|Where/does/your uncle/work?|你的叔叔在哪儿工作？|先问在哪里，工作放在最后|问位置|ln31-8
3|1|My brother/wants/to be/a runner.|我哥哥想当跑步选手。|想成为的职业放在最后|讲愿望|ln31-9
3|1|There are/six/pancakes/in the bag.|袋子里有六张煎饼。|先说装了多少，再说装在哪|数量表达|ln31-10
3|1|Is/there/any/milk?|还有牛奶吗？|问有没有时用 any|数量表达|ln31-11
3|1|The show/starts/at/half past six.|演出在六点半开始。|时间放在 at 后面|时间表达|ln31-12
3|1|My birthday/is/in/August.|我的生日在八月。|月份前面用 in|时间表达|ln31-13
3|1|This/spoon/is/for you.|这把勺子是给你的。|用 for 说明送给谁|物品归属|ln31-14
3|1|Put/the cup/on/the chair.|把杯子放在椅子上。|先说把什么放在哪儿|听指令|ln31-15
3|1|Does/your sister/fly/a kite?|你姐姐会放风筝吗？|单数人物用 does，动词用原形|一般疑问|ln31-0
3|1|Would/you/like to/catch a ball?|你愿意接球吗？|先用 would 提问，再说想做什么|邀请同伴|ln31-1
3|1|Shall/we/make/a card?|咱们做贺卡好吗？|提议大家一起做，用 shall|邀请同伴|ln31-2
3|1|Who/is/cleaning/the windows?|谁正在擦窗户？|问谁正在做，who 放在最前面|正在做|ln31-3
3|1|Can/I/borrow/your robot?|我可以借你的机器人吗？|借用物品用 borrow|礼貌请求|ln31-5
3|1|Which/way/is/the school?|学校在哪个方向？|先说怎么走，目的地放在最后|问路|ln31-6
3|1|How much/are/these/shirts?|这些衬衣多少钱？|复数物品要用 are|问价格|ln31-7
3|1|Where/does/your grandma/work?|你的奶奶在哪儿工作？|先问在哪里，工作放在最后|问位置|ln31-8
3|1|My brother/wants/to be/a coach.|我哥哥想当教练。|想成为的职业放在最后|讲愿望|ln31-9
3|1|There are/six/apples/in the bag.|袋子里有六个苹果。|先说装了多少，再说装在哪|数量表达|ln31-10
3|1|Is/there/any/chicken?|还有鸡肉吗？|问有没有时用 any|数量表达|ln31-11
3|1|The show/starts/at/five twenty.|演出在五点二十分开始。|时间放在 at 后面|时间表达|ln31-12
3|1|My birthday/is/in/July.|我的生日在七月。|月份前面用 in|时间表达|ln31-13
3|1|This/plate/is/for you.|这个盘子是给你的。|用 for 说明送给谁|物品归属|ln31-14
3|1|Put/the eraser/on/the chair.|把橡皮放在椅子上。|先说把什么放在哪儿|听指令|ln31-15
3|1|Does/your sister/cook/rice?|你姐姐会煮饭吗？|单数人物用 does，动词用原形|一般疑问|ln31-0
3|1|Would/you/like to/paint a boat?|你愿意给小船刷漆吗？|先用 would 提问，再说想做什么|邀请同伴|ln31-1
3|1|Shall/we/study/math?|咱们学数学好吗？|提议大家一起做，用 shall|邀请同伴|ln31-2
3|1|Who/is/washing/the car?|谁正在洗车？|问谁正在做，who 放在最前面|正在做|ln31-3
3|1|Can/I/borrow/your toy train?|我可以借你的玩具火车吗？|借用物品用 borrow|礼貌请求|ln31-5
3|1|Which/way/is/the library?|图书馆在哪个方向？|先说怎么走，目的地放在最后|问路|ln31-6
3|1|How much/are/these/boots?|这些靴子多少钱？|复数物品要用 are|问价格|ln31-7
3|1|My brother/wants/to be/a designer.|我哥哥想当设计师。|想成为的职业放在最后|讲愿望|ln31-9
3|1|There are/six/pizzas/in the bag.|袋子里有六张披萨。|先说装了多少，再说装在哪|数量表达|ln31-10
3|1|Is/there/any/honey?|还有蜂蜜吗？|问有没有时用 any|数量表达|ln31-11
3|2|I always/wash/my hands/by myself.|我总是自己洗手。|先说我，再说总是做的事|日常习惯|ln32-0
3|2|When/does/he/help/at home?|他什么时候做家务？|先问什么时间再说人物和动作|日常习惯|ln32-1
3|2|The boys/are/building/a tower.|男孩们正在搭高塔。|复数人物后面用 are|正在做|ln32-2
3|2|May/I/make/a model?|我可以做模型吗？|把情态动词放在句首|课堂请求|ln32-3
3|2|She/wants/to/play/the drums.|她想打鼓。|想做什么用 want 加 to|讲愿望|ln32-4
3|2|Are/you/good/at/swimming?|你擅长游泳吗？|be good at 后面接动名词|做动作|ln32-5
3|2|My/favorite/sport/is/hockey.|我最喜欢的运动是冰球。|最喜欢的活动放在最后|说喜好|ln32-6
3|2|How much/meat/do/you/have?|你有多少肉？|问有多少要用 how much|询问数量|ln32-7
3|2|How many/keys/can/you/see?|你能看见多少钥匙？|可数用 how many|询问数量|ln32-8
3|2|Is/there/a hospital/near here?|这附近有医院吗？|先问有没有，再说附近|问位置|ln32-9
3|2|We/can/see/a tent/from here.|从这里我们能看见一顶帐篷。|先说看到的东西，位置放在最后|问位置|ln32-10
3|2|Can/we/meet/at/eight fifteen?|我们能在八点十五分见面吗？|见面时间紧跟在 at 后面|约时间|ln32-11
3|2|Do/you/have class/on/Wednesday?|你星期三有课吗？|星期几前面用 on|约时间|ln32-12
3|2|Who/teaches/you/biology?|谁教你生物？|先问谁，再说教你什么|学校生活|ln32-13
3|2|Can/you/help me/find/my scarf?|你能帮我找围巾吗？|先问能不能帮我，再说找什么|请人帮忙|ln32-14
3|2|Why/do/you/like/butterflies?|你为什么喜欢蝴蝶？|哪种动物放在 like 的后面|说喜好|ln32-15
3|2|I always/feed/my cat/by myself.|我总是自己喂猫。|先说我，再说总是做的事|日常习惯|ln32-0
3|2|When/does/he/wash/the dishes?|他什么时候洗碗？|先问什么时间再说人物和动作|日常习惯|ln32-1
3|2|The boys/are/telling/a joke.|男孩们正在讲笑话。|复数人物后面用 are|正在做|ln32-2
3|2|May/I/write/a poem?|我可以写诗吗？|把情态动词放在句首|课堂请求|ln32-3
3|2|She/wants/to/play/chess.|她想下国际象棋。|想做什么用 want 加 to|讲愿望|ln32-4
3|2|Are/you/good/at/jumping?|你擅长跳跃吗？|be good at 后面接动名词|做动作|ln32-5
3|2|My/favorite/sport/is/badminton.|我最喜欢的运动是羽毛球。|最喜欢的活动放在最后|说喜好|ln32-6
3|2|How much/fish/do/you/have?|你有多少鱼肉？|问有多少要用 how much|询问数量|ln32-7
3|2|How many/stamps/can/you/see?|你能看见多少邮票？|可数用 how many|询问数量|ln32-8
3|2|Is/there/a library/near here?|这附近有图书馆吗？|先问有没有，再说附近|问位置|ln32-9
3|2|We/can/see/a tunnel/from here.|从这里我们能看见一条隧道。|先说看到的东西，位置放在最后|问位置|ln32-10
3|2|Can/we/meet/at/five twenty?|我们能在五点二十分见面吗？|见面时间紧跟在 at 后面|约时间|ln32-11
3|2|Do/you/have class/on/Monday?|你星期一有课吗？|星期几前面用 on|约时间|ln32-12
3|2|Who/teaches/you/math?|谁教你数学？|先问谁，再说教你什么|学校生活|ln32-13
3|2|Can/you/help me/find/my hat?|你能帮我找帽子吗？|先问能不能帮我，再说找什么|请人帮忙|ln32-14
3|2|Why/do/you/like/penguins?|你为什么喜欢企鹅？|哪种动物放在 like 的后面|说喜好|ln32-15
3|2|I always/take/a shower/by myself.|我总是自己洗澡。|先说我，再说总是做的事|日常习惯|ln32-0
3|2|When/does/he/walk/the dog?|他什么时候遛狗？|先问什么时间再说人物和动作|日常习惯|ln32-1
3|2|The boys/are/buying/a gift.|男孩们正在买礼物。|复数人物后面用 are|正在做|ln32-2
3|2|May/I/paint/a picture?|我可以画画吗？|把情态动词放在句首|课堂请求|ln32-3
3|2|She/wants/to/sing/songs.|她想唱歌。|想做什么用 want 加 to|讲愿望|ln32-4
3|2|Are/you/good/at/singing?|你擅长唱歌吗？|be good at 后面接动名词|做动作|ln32-5
3|2|My/favorite/sport/is/basketball.|我最喜欢的运动是篮球。|最喜欢的活动放在最后|说喜好|ln32-6
3|2|How much/corn/do/you/have?|你有多少玉米？|问有多少要用 how much|询问数量|ln32-7
3|2|How many/pencil cases/can/you/see?|你能看见多少铅笔盒？|可数用 how many|询问数量|ln32-8
3|2|Is/there/an aquarium/near here?|这附近有水族馆吗？|先问有没有，再说附近|问位置|ln32-9
3|2|We/can/see/a path/from here.|从这里我们能看见一条小路。|先说看到的东西，位置放在最后|问位置|ln32-10
3|2|Can/we/meet/at/nine?|我们能在九点见面吗？|见面时间紧跟在 at 后面|约时间|ln32-11
3|2|Do/you/have class/on/Friday?|你星期五有课吗？|星期几前面用 on|约时间|ln32-12
3|2|Who/teaches/you/history?|谁教你历史？|先问谁，再说教你什么|学校生活|ln32-13
3|2|Can/you/help me/find/my dress?|你能帮我找连衣裙吗？|先问能不能帮我，再说找什么|请人帮忙|ln32-14
3|2|Why/do/you/like/lions?|你为什么喜欢狮子？|哪种动物放在 like 的后面|说喜好|ln32-15
3|2|I always/wash/my face/by myself.|我总是自己洗脸。|先说我，再说总是做的事|日常习惯|ln32-0
3|2|When/does/he/sweep/the floor?|他什么时候扫地？|先问什么时间再说人物和动作|日常习惯|ln32-1
3|2|The boys/are/visiting/the zoo.|男孩们正在逛动物园。|复数人物后面用 are|正在做|ln32-2
3|2|May/I/answer/the question?|我可以回答问题吗？|把情态动词放在句首|课堂请求|ln32-3
3|2|She/wants/to/make/cakes.|她想做蛋糕。|想做什么用 want 加 to|讲愿望|ln32-4
3|2|Are/you/good/at/running?|你擅长跑步吗？|be good at 后面接动名词|做动作|ln32-5
3|2|My/favorite/sport/is/tennis.|我最喜欢的运动是网球。|最喜欢的活动放在最后|说喜好|ln32-6
3|2|How much/ice cream/do/you/have?|你有多少冰淇淋？|问有多少要用 how much|询问数量|ln32-7
3|2|How many/cameras/can/you/see?|你能看见多少相机？|可数用 how many|询问数量|ln32-8
3|2|Is/there/a stadium/near here?|这附近有体育场吗？|先问有没有，再说附近|问位置|ln32-9
3|2|We/can/see/a factory/from here.|从这里我们能看见一家工厂。|先说看到的东西，位置放在最后|问位置|ln32-10
3|2|Can/we/meet/at/half past nine?|我们能在九点半见面吗？|见面时间紧跟在 at 后面|约时间|ln32-11
3|2|Do/you/have class/on/Sunday?|你星期日有课吗？|星期几前面用 on|约时间|ln32-12
3|2|Who/teaches/you/French?|谁教你法语？|先问谁，再说教你什么|学校生活|ln32-13
3|2|Can/you/help me/find/my shoe box?|你能帮我找鞋盒吗？|先问能不能帮我，再说找什么|请人帮忙|ln32-14
3|2|Why/do/you/like/otters?|你为什么喜欢水獭？|哪种动物放在 like 的后面|说喜好|ln32-15
3|2|I always/wash/my socks/by myself.|我总是自己洗袜子。|先说我，再说总是做的事|日常习惯|ln32-0
3|2|When/does/he/bake/bread?|他什么时候烤面包？|先问什么时间再说人物和动作|日常习惯|ln32-1
3|2|The boys/are/climbing/a tree.|男孩们正在爬树。|复数人物后面用 are|正在做|ln32-2
3|2|May/I/open/the book?|我可以打开书吗？|把情态动词放在句首|课堂请求|ln32-3
3|2|She/wants/to/do/magic.|她想变魔术。|想做什么用 want 加 to|讲愿望|ln32-4
3|2|Are/you/good/at/climbing?|你擅长爬高吗？|be good at 后面接动名词|做动作|ln32-5
3|2|My/favorite/sport/is/baseball.|我最喜欢的运动是棒球。|最喜欢的活动放在最后|说喜好|ln32-6
3|2|How much/salad/do/you/have?|你有多少沙拉？|问有多少要用 how much|询问数量|ln32-7
3|2|How many/books/can/you/see?|你能看见多少书？|可数用 how many|询问数量|ln32-8
3|2|Is/there/a theater/near here?|这附近有剧院吗？|先问有没有，再说附近|问位置|ln32-9
3|2|We/can/see/a road/from here.|从这里我们能看见一条路。|先说看到的东西，位置放在最后|问位置|ln32-10
3|2|Can/we/meet/at/eight?|我们能在八点见面吗？|见面时间紧跟在 at 后面|约时间|ln32-11
3|2|Do/you/have class/on/Tuesday?|你星期二有课吗？|星期几前面用 on|约时间|ln32-12
3|2|Who/teaches/you/English?|谁教你英语？|先问谁，再说教你什么|学校生活|ln32-13
3|2|Can/you/help me/find/my shoe?|你能帮我找鞋吗？|先问能不能帮我，再说找什么|请人帮忙|ln32-14
3|2|Why/do/you/like/swans?|你为什么喜欢天鹅？|哪种动物放在 like 的后面|说喜好|ln32-15
3|2|I always/do/my homework/by myself.|我总是自己写作业。|先说我，再说总是做的事|日常习惯|ln32-0
3|2|When/does/he/clean/the kitchen?|他什么时候打扫厨房？|先问什么时间再说人物和动作|日常习惯|ln32-1
3|2|The boys/are/singing/a song.|男孩们正在唱歌。|复数人物后面用 are|正在做|ln32-2
3|2|She/wants/to/tell/stories.|她想讲故事。|想做什么用 want 加 to|讲愿望|ln32-4
3|2|Are/you/good/at/cooking?|你擅长做饭吗？|be good at 后面接动名词|做动作|ln32-5
3|2|My/favorite/sport/is/football.|我最喜欢的运动是橄榄球。|最喜欢的活动放在最后|说喜好|ln32-6
3|2|How much/chicken/do/you/have?|你有多少鸡肉？|问有多少要用 how much|询问数量|ln32-7
3|2|How many/bottles/can/you/see?|你能看见多少瓶子？|可数用 how many|询问数量|ln32-8
3|2|Is/there/a bakery/near here?|这附近有面包店吗？|先问有没有，再说附近|问位置|ln32-9
3|2|We/can/see/a building/from here.|从这里我们能看见一座建筑。|先说看到的东西，位置放在最后|问位置|ln32-10
3|2|Can/we/meet/at/half past six?|我们能在六点半见面吗？|见面时间紧跟在 at 后面|约时间|ln32-11
3|2|Do/you/have class/on/Saturday?|你星期六有课吗？|星期几前面用 on|约时间|ln32-12
3|2|Who/teaches/you/Spanish?|谁教你西班牙语？|先问谁，再说教你什么|学校生活|ln32-13
3|2|Can/you/help me/find/my shirt?|你能帮我找衬衣吗？|先问能不能帮我，再说找什么|请人帮忙|ln32-14
3|2|Why/do/you/like/grasshoppers?|你为什么喜欢蚱蜢？|哪种动物放在 like 的后面|说喜好|ln32-15
3|2|I always/comb/my hair/by myself.|我总是自己梳头。|先说我，再说总是做的事|日常习惯|ln32-0
3|2|When/does/he/take/out the trash?|他什么时候倒垃圾？|先问什么时间再说人物和动作|日常习惯|ln32-1
3|2|The boys/are/painting/a boat.|男孩们正在给小船刷漆。|复数人物后面用 are|正在做|ln32-2
3|2|May/I/make/a card?|我可以做贺卡吗？|把情态动词放在句首|课堂请求|ln32-3
3|2|She/wants/to/speak/English.|她想说英语。|想做什么用 want 加 to|讲愿望|ln32-4
3|2|Are/you/good/at/skating?|你擅长滑冰吗？|be good at 后面接动名词|做动作|ln32-5
3|2|My/favorite/sport/is/table tennis.|我最喜欢的运动是乒乓球。|最喜欢的活动放在最后|说喜好|ln32-6
3|2|How much/beef/do/you/have?|你有多少牛肉？|问有多少要用 how much|询问数量|ln32-7
3|2|How many/plates/can/you/see?|你能看见多少盘子？|可数用 how many|询问数量|ln32-8
3|2|Is/there/a post office/near here?|这附近有邮局吗？|先问有没有，再说附近|问位置|ln32-9
3|2|We/can/see/a meeting room/from here.|从这里我们能看见一间会议室。|先说看到的东西，位置放在最后|问位置|ln32-10
3|2|Can/we/meet/at/noon?|我们能在中午见面吗？|见面时间紧跟在 at 后面|约时间|ln32-11
3|2|Do/you/have class/on/Thursday?|你星期四有课吗？|星期几前面用 on|约时间|ln32-12
3|2|Who/teaches/you/Chinese?|谁教你语文？|先问谁，再说教你什么|学校生活|ln32-13
3|2|Can/you/help me/find/my glove?|你能帮我找手套吗？|先问能不能帮我，再说找什么|请人帮忙|ln32-14
3|2|Why/do/you/like/ladybugs?|你为什么喜欢瓢虫？|哪种动物放在 like 的后面|说喜好|ln32-15
3|2|I always/eat/breakfast/by myself.|我总是自己吃早饭。|先说我，再说总是做的事|日常习惯|ln32-0
3|2|When/does/he/feed/the dog?|他什么时候喂狗？|先问什么时间再说人物和动作|日常习惯|ln32-1
3|2|The boys/are/playing/outside.|男孩们正在在外面玩。|复数人物后面用 are|正在做|ln32-2
3|2|May/I/study/math?|我可以学数学吗？|把情态动词放在句首|课堂请求|ln32-3
3|2|She/wants/to/cook/rice.|她想煮饭。|想做什么用 want 加 to|讲愿望|ln32-4
3|2|Are/you/good/at/skiing?|你擅长滑雪吗？|be good at 后面接动名词|做动作|ln32-5
3|2|My/favorite/sport/is/soccer.|我最喜欢的运动是足球。|最喜欢的活动放在最后|说喜好|ln32-6
3|2|How much/milk/do/you/have?|你有多少牛奶？|问有多少要用 how much|询问数量|ln32-7
3|2|How many/crayons/can/you/see?|你能看见多少蜡笔？|可数用 how many|询问数量|ln32-8
3|2|Is/there/a market/near here?|这附近有市场吗？|先问有没有，再说附近|问位置|ln32-9
3|2|We/can/see/a wall/from here.|从这里我们能看见一面墙。|先说看到的东西，位置放在最后|问位置|ln32-10
3|2|Can/we/meet/at/ten?|我们能在十点见面吗？|见面时间紧跟在 at 后面|约时间|ln32-11
3|2|Who/teaches/you/art?|谁教你美术？|先问谁，再说教你什么|学校生活|ln32-13
3|2|Can/you/help me/find/my sweater?|你能帮我找毛衣吗？|先问能不能帮我，再说找什么|请人帮忙|ln32-14
3|2|Why/do/you/like/squirrels?|你为什么喜欢松鼠？|哪种动物放在 like 的后面|说喜好|ln32-15
3|2|I always/pack/my bag/by myself.|我总是自己收拾书包。|先说我，再说总是做的事|日常习惯|ln32-0
3|2|When/does/he/feed/the birds?|他什么时候喂鸟？|先问什么时间再说人物和动作|日常习惯|ln32-1
3|2|The boys/are/playing/a game.|男孩们正在玩游戏。|复数人物后面用 are|正在做|ln32-2
3|2|May/I/speak/Chinese?|我可以说中文吗？|把情态动词放在句首|课堂请求|ln32-3
3|2|She/wants/to/ride/a bike.|她想骑自行车。|想做什么用 want 加 to|讲愿望|ln32-4
3|2|Are/you/good/at/painting?|你擅长画画吗？|be good at 后面接动名词|做动作|ln32-5
3|2|My/favorite/sport/is/chess.|我最喜欢的运动是国际象棋。|最喜欢的活动放在最后|说喜好|ln32-6
3|2|How much/yogurt/do/you/have?|你有多少酸奶？|问有多少要用 how much|询问数量|ln32-7
3|2|How many/fans/can/you/see?|你能看见多少扇子？|可数用 how many|询问数量|ln32-8
3|2|Is/there/a beach/near here?|这附近有海滩吗？|先问有没有，再说附近|问位置|ln32-9
3|2|We/can/see/a windmill/from here.|从这里我们能看见一座风车。|先说看到的东西，位置放在最后|问位置|ln32-10
3|2|Can/we/meet/at/six?|我们能在六点见面吗？|见面时间紧跟在 at 后面|约时间|ln32-11
3|2|Who/teaches/you/music?|谁教你音乐？|先问谁，再说教你什么|学校生活|ln32-13
3|2|Can/you/help me/find/my belt?|你能帮我找腰带吗？|先问能不能帮我，再说找什么|请人帮忙|ln32-14
3|2|Why/do/you/like/snakes?|你为什么喜欢蛇？|哪种动物放在 like 的后面|说喜好|ln32-15
3|2|I always/make/my bed/by myself.|我总是自己整理床铺。|先说我，再说总是做的事|日常习惯|ln32-0
3|2|When/does/he/wash/the car?|他什么时候洗车？|先问什么时间再说人物和动作|日常习惯|ln32-1
3|2|The boys/are/catching/a ball.|男孩们正在接球。|复数人物后面用 are|正在做|ln32-2
3|2|May/I/learn/a song?|我可以学唱歌吗？|把情态动词放在句首|课堂请求|ln32-3
3|2|She/wants/to/read/maps.|她想看地图。|想做什么用 want 加 to|讲愿望|ln32-4
3|2|Are/you/good/at/writing?|你擅长写字吗？|be good at 后面接动名词|做动作|ln32-5
3|2|My/favorite/sport/is/volleyball.|我最喜欢的运动是排球。|最喜欢的活动放在最后|说喜好|ln32-6
3|2|How much/tea/do/you/have?|你有多少茶？|问有多少要用 how much|询问数量|ln32-7
3|2|How many/coins/can/you/see?|你能看见多少硬币？|可数用 how many|询问数量|ln32-8
3|2|Is/there/a supermarket/near here?|这附近有超市吗？|先问有没有，再说附近|问位置|ln32-9
3|2|We/can/see/a castle/from here.|从这里我们能看见一座城堡。|先说看到的东西，位置放在最后|问位置|ln32-10
3|2|Can/we/meet/at/six thirty?|我们能在六点三十分见面吗？|见面时间紧跟在 at 后面|约时间|ln32-11
3|2|Who/teaches/you/science?|谁教你科学？|先问谁，再说教你什么|学校生活|ln32-13
3|2|Can/you/help me/find/my cap?|你能帮我找鸭舌帽吗？|先问能不能帮我，再说找什么|请人帮忙|ln32-14
3|2|Why/do/you/like/elephants?|你为什么喜欢大象？|哪种动物放在 like 的后面|说喜好|ln32-15
3|2|I always/clean/my room/by myself.|我总是自己打扫房间。|先说我，再说总是做的事|日常习惯|ln32-0
3|2|When/does/he/make/lunch?|他什么时候做午饭？|先问什么时间再说人物和动作|日常习惯|ln32-1
3|2|The boys/are/picking/apples.|男孩们正在摘苹果。|复数人物后面用 are|正在做|ln32-2
3|2|May/I/ask/a question?|我可以提问吗？|把情态动词放在句首|课堂请求|ln32-3
3|2|She/wants/to/play/the piano.|她想弹钢琴。|想做什么用 want 加 to|讲愿望|ln32-4
3|2|Are/you/good/at/skipping?|你擅长跳绳吗？|be good at 后面接动名词|做动作|ln32-5
3|2|How much/bread/do/you/have?|你有多少面包？|问有多少要用 how much|询问数量|ln32-7
3|2|How many/pencils/can/you/see?|你能看见多少铅笔？|可数用 how many|询问数量|ln32-8
3|2|Is/there/a shop/near here?|这附近有商店吗？|先问有没有，再说附近|问位置|ln32-9
4|0|We/are/going to/sleep/in a tent.|我们打算在帐篷里过夜。|计划做什么用 going to|旅行计划|ln40-0
4|0|How/about/drawing/a map?|画地图怎么样？|how about 后面用动名词|提出建议|ln40-1
4|0|My friend/enjoys/singing/songs.|我的朋友喜欢唱歌。|enjoy 后跟动名词|兴趣爱好|ln40-2
4|0|How often/do/you/wash/the car?|你多久洗一次车？|多久一次放在最前面|日常习惯|ln40-3
4|0|Would/you/please take/a seat?|能请你入座吗？|先问是否愿意，再说动作|礼貌请求|ln40-4
4|0|Show/me/how to/study/math.|教我怎么学数学吧。|告诉我怎样做，how 后面用 to|礼貌请求|ln40-5
4|0|I/do/my homework/before/school.|我上学前写作业。|在做某件事前用 before|时间表达|ln40-6
4|0|Our school/trip/is/in/January.|我们学校的旅行在一月。|学校旅行的月份放在 in 后|时间表达|ln40-7
4|0|We/were/at/the station/yesterday.|昨天我们在车站。|过去我们在哪儿，用 were|过去状态|ln40-9
4|0|The watch/on the desk/is/not/mine.|桌上的手表不是我的。|先说哪件物品，再说是谁的|物品归属|ln40-10
4|0|Is/the hat/on the bed/yours?|床上的帽子是你的吗？|先说哪一件，再说是谁的|物品归属|ln40-11
4|0|Where/can/I/see/the ducks?|我在哪儿能看到鸭子？|先问能在哪儿看到|询问位置|ln40-12
4|0|How much/are/these/three/bananas?|这三根香蕉多少钱？|数量在物品前，价格用 how much|问价格|ln40-13
4|0|I/would/like/some pork/for lunch.|我午饭想吃点猪肉。|would like 后接名词|想要什么|ln40-14
4|0|He/is/very good/at/French.|他很擅长法语。|先说人物，程度放在 good 前|学校生活|ln40-15
4|0|We/are/going to/visit/an island.|我们打算游览海岛。|计划做什么用 going to|旅行计划|ln40-0
4|0|How/about/playing/outside?|在外面玩怎么样？|how about 后面用动名词|提出建议|ln40-1
4|0|My friend/enjoys/speaking/English.|我的朋友喜欢说英语。|enjoy 后跟动名词|兴趣爱好|ln40-2
4|0|How often/do/you/cook/dinner?|你多久做一次晚饭？|多久一次放在最前面|日常习惯|ln40-3
4|0|Would/you/please clap/your hands?|能请你拍手吗？|先问是否愿意，再说动作|礼貌请求|ln40-4
4|0|Show/me/how to/open/the book.|教我怎么打开书吧。|告诉我怎样做，how 后面用 to|礼貌请求|ln40-5
4|0|I/wash/my socks/before/school.|我上学前洗袜子。|在做某件事前用 before|时间表达|ln40-6
4|0|Our school/trip/is/in/March.|我们学校的旅行在三月。|学校旅行的月份放在 in 后|时间表达|ln40-7
4|0|Was/your teacher/at home/yesterday?|你的老师昨天在家吗？|昨天的状态用 was|过去状态|ln40-8
4|0|We/were/at/the shop/yesterday.|昨天我们在商店。|过去我们在哪儿，用 were|过去状态|ln40-9
4|0|The button/on the desk/is/not/mine.|桌上的纽扣不是我的。|先说哪件物品，再说是谁的|物品归属|ln40-10
4|0|Is/the cap/on the bed/yours?|床上的鸭舌帽是你的吗？|先说哪一件，再说是谁的|物品归属|ln40-11
4|0|Where/can/I/see/the pigs?|我在哪儿能看到猪？|先问能在哪儿看到|询问位置|ln40-12
4|0|How much/are/these/three/cookies?|这三块饼干多少钱？|数量在物品前，价格用 how much|问价格|ln40-13
4|0|I/would/like/some beef/for lunch.|我午饭想吃点牛肉。|would like 后接名词|想要什么|ln40-14
4|0|He/is/very good/at/Chinese.|他很擅长语文。|先说人物，程度放在 good 前|学校生活|ln40-15
4|0|We/are/going to/ride/a horse.|我们打算骑马。|计划做什么用 going to|旅行计划|ln40-0
4|0|How/about/playing/a game?|玩游戏怎么样？|how about 后面用动名词|提出建议|ln40-1
4|0|My friend/enjoys/doing/magic.|我的朋友喜欢变魔术。|enjoy 后跟动名词|兴趣爱好|ln40-2
4|0|How often/do/you/feed/the dog?|你多久喂一次狗？|多久一次放在最前面|日常习惯|ln40-3
4|0|Would/you/please touch/your nose?|能请你摸摸鼻子吗？|先问是否愿意，再说动作|礼貌请求|ln40-4
4|0|Show/me/how to/ask/a question.|教我怎么提问吧。|告诉我怎样做，how 后面用 to|礼貌请求|ln40-5
4|0|I/take/a shower/before/school.|我上学前洗澡。|在做某件事前用 before|时间表达|ln40-6
4|0|Our school/trip/is/in/May.|我们学校的旅行在五月。|学校旅行的月份放在 in 后|时间表达|ln40-7
4|0|Was/your neighbor/at home/yesterday?|你的邻居昨天在家吗？|昨天的状态用 was|过去状态|ln40-8
4|0|We/were/at/the theater/yesterday.|昨天我们在剧院。|过去我们在哪儿，用 were|过去状态|ln40-9
4|0|The plate/on the desk/is/not/mine.|桌上的盘子不是我的。|先说哪件物品，再说是谁的|物品归属|ln40-10
4|0|Is/the belt/on the bed/yours?|床上的腰带是你的吗？|先说哪一件，再说是谁的|物品归属|ln40-11
4|0|Where/can/I/see/the elephants?|我在哪儿能看到大象？|先问能在哪儿看到|询问位置|ln40-12
4|0|How much/are/these/three/onions?|这三个洋葱多少钱？|数量在物品前，价格用 how much|问价格|ln40-13
4|0|I/would/like/some yogurt/for lunch.|我午饭想吃点酸奶。|would like 后接名词|想要什么|ln40-14
4|0|He/is/very good/at/English.|他很擅长英语。|先说人物，程度放在 good 前|学校生活|ln40-15
4|0|We/are/going to/watch/the sunset.|我们打算看日落。|计划做什么用 going to|旅行计划|ln40-0
4|0|How/about/building/a tower?|搭高塔怎么样？|how about 后面用动名词|提出建议|ln40-1
4|0|My friend/enjoys/making/cakes.|我的朋友喜欢做蛋糕。|enjoy 后跟动名词|兴趣爱好|ln40-2
4|0|How often/do/you/clean/the windows?|你多久擦一次窗户？|多久一次放在最前面|日常习惯|ln40-3
4|0|Would/you/please come/here?|能请你过来吗？|先问是否愿意，再说动作|礼貌请求|ln40-4
4|0|Show/me/how to/draw/a picture.|教我怎么画画吧。|告诉我怎样做，how 后面用 to|礼貌请求|ln40-5
4|0|I/wash/my face/before/school.|我上学前洗脸。|在做某件事前用 before|时间表达|ln40-6
4|0|Our school/trip/is/in/November.|我们学校的旅行在十一月。|学校旅行的月份放在 in 后|时间表达|ln40-7
4|0|Was/your grandpa/at home/yesterday?|你的爷爷昨天在家吗？|昨天的状态用 was|过去状态|ln40-8
4|0|We/were/at/the art gallery/yesterday.|昨天我们在美术馆。|过去我们在哪儿，用 were|过去状态|ln40-9
4|0|The map/on the desk/is/not/mine.|桌上的地图不是我的。|先说哪件物品，再说是谁的|物品归属|ln40-10
4|0|Is/the dress/on the bed/yours?|床上的连衣裙是你的吗？|先说哪一件，再说是谁的|物品归属|ln40-11
4|0|Where/can/I/see/the kittens?|我在哪儿能看到小猫？|先问能在哪儿看到|询问位置|ln40-12
4|0|How much/are/these/three/oranges?|这三个橙子多少钱？|数量在物品前，价格用 how much|问价格|ln40-13
4|0|I/would/like/some corn/for lunch.|我午饭想吃点玉米。|would like 后接名词|想要什么|ln40-14
4|0|He/is/very good/at/history.|他很擅长历史。|先说人物，程度放在 good 前|学校生活|ln40-15
4|0|We/are/going to/sail/a boat.|我们打算驾驶帆船。|计划做什么用 going to|旅行计划|ln40-0
4|0|How/about/telling/a joke?|讲笑话怎么样？|how about 后面用动名词|提出建议|ln40-1
4|0|My friend/enjoys/playing/the drums.|我的朋友喜欢打鼓。|enjoy 后跟动名词|兴趣爱好|ln40-2
4|0|How often/do/you/help/at home?|你多久做一次家务？|多久一次放在最前面|日常习惯|ln40-3
4|0|Would/you/please stand/up?|能请你起立吗？|先问是否愿意，再说动作|礼貌请求|ln40-4
4|0|Show/me/how to/make/a card.|教我怎么做贺卡吧。|告诉我怎样做，how 后面用 to|礼貌请求|ln40-5
4|0|I/comb/my hair/before/school.|我上学前梳头。|在做某件事前用 before|时间表达|ln40-6
4|0|Our school/trip/is/in/December.|我们学校的旅行在十二月。|学校旅行的月份放在 in 后|时间表达|ln40-7
4|0|Was/your classmate/at home/yesterday?|你的同学昨天在家吗？|昨天的状态用 was|过去状态|ln40-8
4|0|We/were/at/the supermarket/yesterday.|昨天我们在超市。|过去我们在哪儿，用 were|过去状态|ln40-9
4|0|The notebook/on the desk/is/not/mine.|桌上的笔记本不是我的。|先说哪件物品，再说是谁的|物品归属|ln40-10
4|0|Is/the skirt/on the bed/yours?|床上的裙子是你的吗？|先说哪一件，再说是谁的|物品归属|ln40-11
4|0|Where/can/I/see/the camels?|我在哪儿能看到骆驼？|先问能在哪儿看到|询问位置|ln40-12
4|0|How much/are/these/three/eggs?|这三枚鸡蛋多少钱？|数量在物品前，价格用 how much|问价格|ln40-13
4|0|I/would/like/some ice cream/for lunch.|我午饭想吃点冰淇淋。|would like 后接名词|想要什么|ln40-14
4|0|He/is/very good/at/music.|他很擅长音乐。|先说人物，程度放在 good 前|学校生活|ln40-15
4|0|We/are/going to/fly/a drone.|我们打算操控无人机。|计划做什么用 going to|旅行计划|ln40-0
4|0|How/about/catching/a ball?|接球怎么样？|how about 后面用动名词|提出建议|ln40-1
4|0|My friend/enjoys/reading/maps.|我的朋友喜欢看地图。|enjoy 后跟动名词|兴趣爱好|ln40-2
4|0|How often/do/you/take/out the trash?|你多久倒一次垃圾？|多久一次放在最前面|日常习惯|ln40-3
4|0|Would/you/please sit/down?|能请你坐下吗？|先问是否愿意，再说动作|礼貌请求|ln40-4
4|0|I/make/my bed/before/school.|我上学前整理床铺。|在做某件事前用 before|时间表达|ln40-6
4|0|Our school/trip/is/in/February.|我们学校的旅行在二月。|学校旅行的月份放在 in 后|时间表达|ln40-7
4|0|Was/your uncle/at home/yesterday?|你的叔叔昨天在家吗？|昨天的状态用 was|过去状态|ln40-8
4|0|We/were/at/the park/yesterday.|昨天我们在公园。|过去我们在哪儿，用 were|过去状态|ln40-9
4|0|The camera/on the desk/is/not/mine.|桌上的相机不是我的。|先说哪件物品，再说是谁的|物品归属|ln40-10
4|0|Is/the scarf/on the bed/yours?|床上的围巾是你的吗？|先说哪一件，再说是谁的|物品归属|ln40-11
4|0|Where/can/I/see/the giraffes?|我在哪儿能看到长颈鹿？|先问能在哪儿看到|询问位置|ln40-12
4|0|How much/are/these/three/plums?|这三个李子多少钱？|数量在物品前，价格用 how much|问价格|ln40-13
4|0|I/would/like/some soup/for lunch.|我午饭想吃点汤。|would like 后接名词|想要什么|ln40-14
4|0|He/is/very good/at/geography.|他很擅长地理。|先说人物，程度放在 good 前|学校生活|ln40-15
4|0|We/are/going to/swim/in the sea.|我们打算在海里游泳。|计划做什么用 going to|旅行计划|ln40-0
4|0|How/about/making/a kite?|做风筝怎么样？|how about 后面用动名词|提出建议|ln40-1
4|0|My friend/enjoys/playing/soccer.|我的朋友喜欢踢足球。|enjoy 后跟动名词|兴趣爱好|ln40-2
4|0|How often/do/you/set/the table?|你多久摆一次餐具？|多久一次放在最前面|日常习惯|ln40-3
4|0|Would/you/please pass/the ball?|能请你传球吗？|先问是否愿意，再说动作|礼貌请求|ln40-4
4|0|Show/me/how to/make/a model.|教我怎么做模型吧。|告诉我怎样做，how 后面用 to|礼貌请求|ln40-5
4|0|I/feed/my cat/before/school.|我上学前喂猫。|在做某件事前用 before|时间表达|ln40-6
4|0|Our school/trip/is/in/August.|我们学校的旅行在八月。|学校旅行的月份放在 in 后|时间表达|ln40-7
4|0|Was/your aunt/at home/yesterday?|你的阿姨昨天在家吗？|昨天的状态用 was|过去状态|ln40-8
4|0|We/were/at/the aquarium/yesterday.|昨天我们在水族馆。|过去我们在哪儿，用 were|过去状态|ln40-9
4|0|The brush/on the desk/is/not/mine.|桌上的画笔不是我的。|先说哪件物品，再说是谁的|物品归属|ln40-10
4|0|Is/the coat/on the bed/yours?|床上的大衣是你的吗？|先说哪一件，再说是谁的|物品归属|ln40-11
4|0|Where/can/I/see/the hamsters?|我在哪儿能看到仓鼠？|先问能在哪儿看到|询问位置|ln40-12
4|0|How much/are/these/three/pizzas?|这三张披萨多少钱？|数量在物品前，价格用 how much|问价格|ln40-13
4|0|I/would/like/some chocolate/for lunch.|我午饭想吃点巧克力。|would like 后接名词|想要什么|ln40-14
4|0|He/is/very good/at/Spanish.|他很擅长西班牙语。|先说人物，程度放在 good 前|学校生活|ln40-15
4|0|We/are/going to/go/hiking.|我们打算去徒步。|计划做什么用 going to|旅行计划|ln40-0
4|0|How/about/cooking/a meal?|做饭怎么样？|how about 后面用动名词|提出建议|ln40-1
4|0|My friend/enjoys/telling/stories.|我的朋友喜欢讲故事。|enjoy 后跟动名词|兴趣爱好|ln40-2
4|0|How often/do/you/clean/the kitchen?|你多久打扫一次厨房？|多久一次放在最前面|日常习惯|ln40-3
4|0|Would/you/please open/the door?|能请你开门吗？|先问是否愿意，再说动作|礼貌请求|ln40-4
4|0|Show/me/how to/speak/Chinese.|教我怎么说中文吧。|告诉我怎样做，how 后面用 to|礼貌请求|ln40-5
4|0|I/wash/my hands/before/school.|我上学前洗手。|在做某件事前用 before|时间表达|ln40-6
4|0|Our school/trip/is/in/July.|我们学校的旅行在七月。|学校旅行的月份放在 in 后|时间表达|ln40-7
4|0|Was/your friend/at home/yesterday?|你的朋友昨天在家吗？|昨天的状态用 was|过去状态|ln40-8
4|0|We/were/at/the hospital/yesterday.|昨天我们在医院。|过去我们在哪儿，用 were|过去状态|ln40-9
4|0|The box/on the desk/is/not/mine.|桌上的盒子不是我的。|先说哪件物品，再说是谁的|物品归属|ln40-10
4|0|Is/the shirt/on the bed/yours?|床上的衬衣是你的吗？|先说哪一件，再说是谁的|物品归属|ln40-11
4|0|Where/can/I/see/the monkeys?|我在哪儿能看到猴子？|先问能在哪儿看到|询问位置|ln40-12
4|0|How much/are/these/three/pumpkins?|这三个南瓜多少钱？|数量在物品前，价格用 how much|问价格|ln40-13
4|0|I/would/like/some meat/for lunch.|我午饭想吃点肉。|would like 后接名词|想要什么|ln40-14
4|0|He/is/very good/at/math.|他很擅长数学。|先说人物，程度放在 good 前|学校生活|ln40-15
4|0|We/are/going to/go/camping.|我们打算去露营。|计划做什么用 going to|旅行计划|ln40-0
4|0|How/about/buying/a gift?|买礼物怎么样？|how about 后面用动名词|提出建议|ln40-1
4|0|My friend/enjoys/flying/a kite.|我的朋友喜欢放风筝。|enjoy 后跟动名词|兴趣爱好|ln40-2
4|0|How often/do/you/walk/the dog?|你多久遛一次狗？|多久一次放在最前面|日常习惯|ln40-3
4|0|Would/you/please look/up?|能请你抬头看吗？|先问是否愿意，再说动作|礼貌请求|ln40-4
4|0|Show/me/how to/write/a letter.|教我怎么写信吧。|告诉我怎样做，how 后面用 to|礼貌请求|ln40-5
4|0|I/eat/breakfast/before/school.|我上学前吃早饭。|在做某件事前用 before|时间表达|ln40-6
4|0|Our school/trip/is/in/June.|我们学校的旅行在六月。|学校旅行的月份放在 in 后|时间表达|ln40-7
4|0|Was/your mom/at home/yesterday?|你的妈妈昨天在家吗？|昨天的状态用 was|过去状态|ln40-8
4|0|We/were/at/the beach/yesterday.|昨天我们在海滩。|过去我们在哪儿，用 were|过去状态|ln40-9
4|0|The eraser/on the desk/is/not/mine.|桌上的橡皮不是我的。|先说哪件物品，再说是谁的|物品归属|ln40-10
4|0|Is/the shoe box/on the bed/yours?|床上的鞋盒是你的吗？|先说哪一件，再说是谁的|物品归属|ln40-11
4|0|Where/can/I/see/the kangaroos?|我在哪儿能看到袋鼠？|先问能在哪儿看到|询问位置|ln40-12
4|0|How much/are/these/three/dumplings?|这三个饺子多少钱？|数量在物品前，价格用 how much|问价格|ln40-13
4|0|I/would/like/some chicken/for lunch.|我午饭想吃点鸡肉。|would like 后接名词|想要什么|ln40-14
4|0|He/is/very good/at/art.|他很擅长美术。|先说人物，程度放在 good 前|学校生活|ln40-15
4|0|We/are/going to/climb/a hill.|我们打算爬山。|计划做什么用 going to|旅行计划|ln40-0
4|0|How/about/climbing/a tree?|爬树怎么样？|how about 后面用动名词|提出建议|ln40-1
4|0|My friend/enjoys/cooking/rice.|我的朋友喜欢煮饭。|enjoy 后跟动名词|兴趣爱好|ln40-2
4|0|How often/do/you/bake/bread?|你多久烤一次面包？|多久一次放在最前面|日常习惯|ln40-3
4|0|Would/you/please raise/your hand?|能请你举手吗？|先问是否愿意，再说动作|礼貌请求|ln40-4
4|0|Show/me/how to/finish/the story.|教我怎么写完故事吧。|告诉我怎样做，how 后面用 to|礼貌请求|ln40-5
4|0|I/clean/my room/before/school.|我上学前打扫房间。|在做某件事前用 before|时间表达|ln40-6
4|0|Our school/trip/is/in/April.|我们学校的旅行在四月。|学校旅行的月份放在 in 后|时间表达|ln40-7
4|0|Was/your brother/at home/yesterday?|你的哥哥昨天在家吗？|昨天的状态用 was|过去状态|ln40-8
4|0|We/were/at/the bus stop/yesterday.|昨天我们在公交站。|过去我们在哪儿，用 were|过去状态|ln40-9
4|0|The crayon/on the desk/is/not/mine.|桌上的蜡笔不是我的。|先说哪件物品，再说是谁的|物品归属|ln40-10
4|0|Is/the jacket/on the bed/yours?|床上的夹克是你的吗？|先说哪一件，再说是谁的|物品归属|ln40-11
4|0|Where/can/I/see/the zebras?|我在哪儿能看到斑马？|先问能在哪儿看到|询问位置|ln40-12
4|0|How much/are/these/three/pears?|这三个梨多少钱？|数量在物品前，价格用 how much|问价格|ln40-13
4|0|I/would/like/some salad/for lunch.|我午饭想吃点沙拉。|would like 后接名词|想要什么|ln40-14
4|0|He/is/very good/at/science.|他很擅长科学。|先说人物，程度放在 good 前|学校生活|ln40-15
4|0|We/are/going to/make/a snowman.|我们打算堆雪人。|计划做什么用 going to|旅行计划|ln40-0
4|0|How/about/visiting/the zoo?|逛动物园怎么样？|how about 后面用动名词|提出建议|ln40-1
4|0|My friend/enjoys/playing/the piano.|我的朋友喜欢弹钢琴。|enjoy 后跟动名词|兴趣爱好|ln40-2
4|0|How often/do/you/wash/the dishes?|你多久洗一次碗？|多久一次放在最前面|日常习惯|ln40-3
4|0|Would/you/please close/the window?|能请你关窗吗？|先问是否愿意，再说动作|礼貌请求|ln40-4
4|0|Show/me/how to/clean/the board.|教我怎么擦黑板吧。|告诉我怎样做，how 后面用 to|礼貌请求|ln40-5
4|0|I/pack/my bag/before/school.|我上学前收拾书包。|在做某件事前用 before|时间表达|ln40-6
4|1|Our class/learned/a song/last week.|上周我们班学唱歌了。|过去的事用动词过去式|过去动作|ln41-0
4|1|Did/you/take/a train/last year?|你去年坐火车了吗？|过去疑问用 did，动词用原形|过去问句|ln41-1
4|1|Are/you/going to/draw/a map?|你打算画地图吗？|先用 are 再说 going to|问计划|ln41-2
4|1|I/will/cook/dinner/after school.|放学后我会做晚饭。|放学后将做什么用 will|将来安排|ln41-3
4|1|Can/your/brother/play/the piano?|你哥哥会弹钢琴吗？|问会不会，用 can 开头|问本领|ln41-4
4|1|Why/not/use/less paper/together?|为什么不一起少用纸呢？|提建议用 why not 加动作|提出建议|ln41-5
4|1|Would/you/like/to be/a vet?|你想成为一名兽医吗？|说理想，职业放在 be 后面|职业理想|ln41-6
4|1|We/are/interested/in/dragonflies.|我们对蜻蜓感兴趣。|感兴趣用 interested in|兴趣爱好|ln41-7
4|1|We/need/to buy/some/bread.|我们得买一些面包。|先说需要买，再说数量|购买物品|ln41-8
4|1|Where/can/I/buy/a card?|我在哪儿能买到一张卡片？|问在哪儿能买到，用 where|购买物品|ln41-9
4|1|Our house/is/next to/the road.|我们家紧挨着那条路。|用 next to 说紧挨着什么|方位表达|ln41-10
4|1|Is/the market/far/from/here?|市场离这里远吗？|距离远用 far from|方位表达|ln41-11
4|1|Will/you/be/free/next Saturday?|你下星期六有空吗？|下一个星期几用 next|时间表达|ln41-12
4|1|We/have to/leave/at/half past nine.|我们得在九点半离开。|先说必须，再说出发时间|时间表达|ln41-13
4|1|Why/was/your dad/late/today?|你的爸爸今天为什么迟到了？|先问为什么，再说过去状态|问原因|ln41-14
4|1|Would you/like to/play/basketball/with us?|你愿意和我们一起打篮球吗？|先问想不想，再说和谁一起|邀请同伴|ln41-15
4|1|Our class/wrote/a poem/last week.|上周我们班写诗了。|过去的事用动词过去式|过去动作|ln41-0
4|1|Did/you/go/hiking/last year?|你去年去徒步了吗？|过去疑问用 did，动词用原形|过去问句|ln41-1
4|1|Are/you/going to/climb/a tree?|你打算爬树吗？|先用 are 再说 going to|问计划|ln41-2
4|1|I/will/clean/the windows/after school.|放学后我会擦窗户。|放学后将做什么用 will|将来安排|ln41-3
4|1|Can/your/brother/fly/a kite?|你哥哥会放风筝吗？|问会不会，用 can 开头|问本领|ln41-4
4|1|Why/not/grow/flowers/together?|为什么不一起种花呢？|提建议用 why not 加动作|提出建议|ln41-5
4|1|Would/you/like/to be/a writer?|你想成为一名作家吗？|说理想，职业放在 be 后面|职业理想|ln41-6
4|1|We/are/interested/in/ladybugs.|我们对瓢虫感兴趣。|感兴趣用 interested in|兴趣爱好|ln41-7
4|1|We/need/to buy/some/chocolate.|我们得买一些巧克力。|先说需要买，再说数量|购买物品|ln41-8
4|1|Where/can/I/buy/a key?|我在哪儿能买到一把钥匙？|问在哪儿能买到，用 where|购买物品|ln41-9
4|1|Our house/is/next to/the tent.|我们家紧挨着那顶帐篷。|用 next to 说紧挨着什么|方位表达|ln41-10
4|1|Is/the park/far/from/here?|公园离这里远吗？|距离远用 far from|方位表达|ln41-11
4|1|Will/you/be/free/next Tuesday?|你下星期二有空吗？|下一个星期几用 next|时间表达|ln41-12
4|1|We/have to/leave/at/six.|我们得在六点离开。|先说必须，再说出发时间|时间表达|ln41-13
4|1|Why/was/your neighbor/late/today?|你的邻居今天为什么迟到了？|先问为什么，再说过去状态|问原因|ln41-14
4|1|Would you/like to/play/tennis/with us?|你愿意和我们一起打网球吗？|先问想不想，再说和谁一起|邀请同伴|ln41-15
4|1|Our class/asked/a question/last week.|上周我们班提问了。|过去的事用动词过去式|过去动作|ln41-0
4|1|Did/you/sail/a boat/last year?|你去年驾驶帆船了吗？|过去疑问用 did，动词用原形|过去问句|ln41-1
4|1|Are/you/going to/watch/a movie?|你打算看电影吗？|先用 are 再说 going to|问计划|ln41-2
4|1|I/will/make/lunch/after school.|放学后我会做午饭。|放学后将做什么用 will|将来安排|ln41-3
4|1|Can/your/brother/tell/stories?|你哥哥会讲故事吗？|问会不会，用 can 开头|问本领|ln41-4
4|1|Why/not/clean/the beach/together?|为什么不一起清理海滩呢？|提建议用 why not 加动作|提出建议|ln41-5
4|1|Would/you/like/to be/a firefighter?|你想成为一名消防员吗？|说理想，职业放在 be 后面|职业理想|ln41-6
4|1|We/are/interested/in/kangaroos.|我们对袋鼠感兴趣。|感兴趣用 interested in|兴趣爱好|ln41-7
4|1|We/need/to buy/some/honey.|我们得买一些蜂蜜。|先说需要买，再说数量|购买物品|ln41-8
4|1|Where/can/I/buy/a camera?|我在哪儿能买到一台相机？|问在哪儿能买到，用 where|购买物品|ln41-9
4|1|Our house/is/next to/the valley.|我们家紧挨着那座山谷。|用 next to 说紧挨着什么|方位表达|ln41-10
4|1|Is/the aquarium/far/from/here?|水族馆离这里远吗？|距离远用 far from|方位表达|ln41-11
4|1|Will/you/be/free/next Wednesday?|你下星期三有空吗？|下一个星期几用 next|时间表达|ln41-12
4|1|We/have to/leave/at/eight.|我们得在八点离开。|先说必须，再说出发时间|时间表达|ln41-13
4|1|Why/was/your teacher/late/today?|你的老师今天为什么迟到了？|先问为什么，再说过去状态|问原因|ln41-14
4|1|Would you/like to/play/chess/with us?|你愿意和我们一起下国际象棋吗？|先问想不想，再说和谁一起|邀请同伴|ln41-15
4|1|Our class/did/a puzzle/last week.|上周我们班拼拼图了。|过去的事用动词过去式|过去动作|ln41-0
4|1|Did/you/fly/a drone/last year?|你去年操控无人机了吗？|过去疑问用 did，动词用原形|过去问句|ln41-1
4|1|Are/you/going to/catch/a ball?|你打算接球吗？|先用 are 再说 going to|问计划|ln41-2
4|1|I/will/walk/the dog/after school.|放学后我会遛狗。|放学后将做什么用 will|将来安排|ln41-3
4|1|Can/your/brother/read/maps?|你哥哥会看地图吗？|问会不会，用 can 开头|问本领|ln41-4
4|1|Why/not/save/water/together?|为什么不一起节约用水呢？|提建议用 why not 加动作|提出建议|ln41-5
4|1|Would/you/like/to be/a dentist?|你想成为一名牙医吗？|说理想，职业放在 be 后面|职业理想|ln41-6
4|1|We/are/interested/in/seals.|我们对海豹感兴趣。|感兴趣用 interested in|兴趣爱好|ln41-7
4|1|We/need/to buy/some/fish.|我们得买一些鱼肉。|先说需要买，再说数量|购买物品|ln41-8
4|1|Where/can/I/buy/a cup?|我在哪儿能买到一个杯子？|问在哪儿能买到，用 where|购买物品|ln41-9
4|1|Our house/is/next to/the factory.|我们家紧挨着那家工厂。|用 next to 说紧挨着什么|方位表达|ln41-10
4|1|Is/the music hall/far/from/here?|音乐厅离这里远吗？|距离远用 far from|方位表达|ln41-11
4|1|Will/you/be/free/next Sunday?|你下星期日有空吗？|下一个星期几用 next|时间表达|ln41-12
4|1|We/have to/leave/at/seven.|我们得在七点离开。|先说必须，再说出发时间|时间表达|ln41-13
4|1|Why/was/your sister/late/today?|你的姐姐今天为什么迟到了？|先问为什么，再说过去状态|问原因|ln41-14
4|1|Would you/like to/play/hockey/with us?|你愿意和我们一起打冰球吗？|先问想不想，再说和谁一起|邀请同伴|ln41-15
4|1|Our class/drew/a picture/last week.|上周我们班画画了。|过去的事用动词过去式|过去动作|ln41-0
4|1|Did/you/visit/an island/last year?|你去年游览海岛了吗？|过去疑问用 did，动词用原形|过去问句|ln41-1
4|1|Are/you/going to/tell/a joke?|你打算讲笑话吗？|先用 are 再说 going to|问计划|ln41-2
4|1|I/will/feed/the birds/after school.|放学后我会喂鸟。|放学后将做什么用 will|将来安排|ln41-3
4|1|Can/your/brother/play/chess?|你哥哥会下国际象棋吗？|问会不会，用 can 开头|问本领|ln41-4
4|1|Why/not/recycle/bottles/together?|为什么不一起回收瓶子呢？|提建议用 why not 加动作|提出建议|ln41-5
4|1|Would/you/like/to be/a runner?|你想成为一名跑步选手吗？|说理想，职业放在 be 后面|职业理想|ln41-6
4|1|We/are/interested/in/otters.|我们对水獭感兴趣。|感兴趣用 interested in|兴趣爱好|ln41-7
4|1|We/need/to buy/some/soup.|我们得买一些汤。|先说需要买，再说数量|购买物品|ln41-8
4|1|Where/can/I/buy/a ring?|我在哪儿能买到一枚戒指？|问在哪儿能买到，用 where|购买物品|ln41-9
4|1|Our house/is/next to/the fountain.|我们家紧挨着那座喷泉。|用 next to 说紧挨着什么|方位表达|ln41-10
4|1|Is/the stadium/far/from/here?|体育场离这里远吗？|距离远用 far from|方位表达|ln41-11
4|1|Will/you/be/free/next Thursday?|你下星期四有空吗？|下一个星期几用 next|时间表达|ln41-12
4|1|We/have to/leave/at/noon.|我们得在中午离开。|先说必须，再说出发时间|时间表达|ln41-13
4|1|Why/was/your grandma/late/today?|你的奶奶今天为什么迟到了？|先问为什么，再说过去状态|问原因|ln41-14
4|1|Would you/like to/play/football/with us?|你愿意和我们一起打橄榄球吗？|先问想不想，再说和谁一起|邀请同伴|ln41-15
4|1|Our class/answered/the question/last week.|上周我们班回答问题了。|过去的事用动词过去式|过去动作|ln41-0
4|1|Did/you/swim/in the sea/last year?|你去年在海里游泳了吗？|过去疑问用 did，动词用原形|过去问句|ln41-1
4|1|Are/you/going to/make/a kite?|你打算做风筝吗？|先用 are 再说 going to|问计划|ln41-2
4|1|I/will/set/the table/after school.|放学后我会摆餐具。|放学后将做什么用 will|将来安排|ln41-3
4|1|Can/your/brother/ride/a bike?|你哥哥会骑自行车吗？|问会不会，用 can 开头|问本领|ln41-4
4|1|Why/not/repair/bikes/together?|为什么不一起修理自行车呢？|提建议用 why not 加动作|提出建议|ln41-5
4|1|Would/you/like/to be/a singer?|你想成为一名歌手吗？|说理想，职业放在 be 后面|职业理想|ln41-6
4|1|We/are/interested/in/giraffes.|我们对长颈鹿感兴趣。|感兴趣用 interested in|兴趣爱好|ln41-7
4|1|We/need/to buy/some/salad.|我们得买一些沙拉。|先说需要买，再说数量|购买物品|ln41-8
4|1|Where/can/I/buy/a box?|我在哪儿能买到一个盒子？|问在哪儿能买到，用 where|购买物品|ln41-9
4|1|Our house/is/next to/the path.|我们家紧挨着那条小路。|用 next to 说紧挨着什么|方位表达|ln41-10
4|1|Is/the restaurant/far/from/here?|餐馆离这里远吗？|距离远用 far from|方位表达|ln41-11
4|1|Will/you/be/free/next Friday?|你下星期五有空吗？|下一个星期几用 next|时间表达|ln41-12
4|1|We/have to/leave/at/nine.|我们得在九点离开。|先说必须，再说出发时间|时间表达|ln41-13
4|1|Why/was/your classmate/late/today?|你的同学今天为什么迟到了？|先问为什么，再说过去状态|问原因|ln41-14
4|1|Would you/like to/play/baseball/with us?|你愿意和我们一起打棒球吗？|先问想不想，再说和谁一起|邀请同伴|ln41-15
4|1|Our class/made/a model/last week.|上周我们班做模型了。|过去的事用动词过去式|过去动作|ln41-0
4|1|Did/you/cross/a bridge/last year?|你去年过桥了吗？|过去疑问用 did，动词用原形|过去问句|ln41-1
4|1|Are/you/going to/take/photos?|你打算拍照吗？|先用 are 再说 going to|问计划|ln41-2
4|1|I/will/fold/the clothes/after school.|放学后我会叠衣服。|放学后将做什么用 will|将来安排|ln41-3
4|1|Can/your/brother/play/tennis?|你哥哥会打网球吗？|问会不会，用 can 开头|问本领|ln41-4
4|1|Why/not/share/books/together?|为什么不一起分享书籍呢？|提建议用 why not 加动作|提出建议|ln41-5
4|1|Would/you/like/to be/a guide?|你想成为一名导游吗？|说理想，职业放在 be 后面|职业理想|ln41-6
4|1|We/are/interested/in/camels.|我们对骆驼感兴趣。|感兴趣用 interested in|兴趣爱好|ln41-7
4|1|We/need/to buy/some/juice.|我们得买一些果汁。|先说需要买，再说数量|购买物品|ln41-8
4|1|Where/can/I/buy/a bell?|我在哪儿能买到一个铃铛？|问在哪儿能买到，用 where|购买物品|ln41-9
4|1|Our house/is/next to/the village.|我们家紧挨着那座村庄。|用 next to 说紧挨着什么|方位表达|ln41-10
4|1|Is/the hotel/far/from/here?|酒店离这里远吗？|距离远用 far from|方位表达|ln41-11
4|1|Will/you/be/free/next Monday?|你下星期一有空吗？|下一个星期几用 next|时间表达|ln41-12
4|1|We/have to/leave/at/six thirty.|我们得在六点三十分离开。|先说必须，再说出发时间|时间表达|ln41-13
4|1|Why/was/your mom/late/today?|你的妈妈今天为什么迟到了？|先问为什么，再说过去状态|问原因|ln41-14
4|1|Would you/like to/play/table tennis/with us?|你愿意和我们一起打乒乓球吗？|先问想不想，再说和谁一起|邀请同伴|ln41-15
4|1|Our class/helped/a friend/last week.|上周我们班帮助朋友了。|过去的事用动词过去式|过去动作|ln41-0
4|1|Did/you/watch/the sunset/last year?|你去年看日落了吗？|过去疑问用 did，动词用原形|过去问句|ln41-1
4|1|Are/you/going to/play/outside?|你打算在外面玩吗？|先用 are 再说 going to|问计划|ln41-2
4|1|I/will/water/the plants/after school.|放学后我会给植物浇水。|放学后将做什么用 will|将来安排|ln41-3
4|1|Can/your/brother/speak/English?|你哥哥会说英语吗？|问会不会，用 can 开头|问本领|ln41-4
4|1|Why/not/study/insects/together?|为什么不一起研究昆虫呢？|提建议用 why not 加动作|提出建议|ln41-5
4|1|Would/you/like/to be/a teacher?|你想成为一名老师吗？|说理想，职业放在 be 后面|职业理想|ln41-6
4|1|We/are/interested/in/pandas.|我们对熊猫感兴趣。|感兴趣用 interested in|兴趣爱好|ln41-7
4|1|We/need/to buy/some/water.|我们得买一些水。|先说需要买，再说数量|购买物品|ln41-8
4|1|Where/can/I/buy/a towel?|我在哪儿能买到一条毛巾？|问在哪儿能买到，用 where|购买物品|ln41-9
4|1|Our house/is/next to/the windmill.|我们家紧挨着那座风车。|用 next to 说紧挨着什么|方位表达|ln41-10
4|1|Is/the harbor/far/from/here?|海港离这里远吗？|距离远用 far from|方位表达|ln41-11
4|1|We/have to/leave/at/five twenty.|我们得在五点二十分离开。|先说必须，再说出发时间|时间表达|ln41-13
4|1|Why/was/your friend/late/today?|你的朋友今天为什么迟到了？|先问为什么，再说过去状态|问原因|ln41-14
4|1|Would you/like to/play/soccer/with us?|你愿意和我们一起踢足球吗？|先问想不想，再说和谁一起|邀请同伴|ln41-15
4|1|Our class/cleaned/the board/last week.|上周我们班擦黑板了。|过去的事用动词过去式|过去动作|ln41-0
4|1|Did/you/go/camping/last year?|你去年去露营了吗？|过去疑问用 did，动词用原形|过去问句|ln41-1
4|1|Are/you/going to/buy/a gift?|你打算买礼物吗？|先用 are 再说 going to|问计划|ln41-2
4|1|I/will/take/out the trash/after school.|放学后我会倒垃圾。|放学后将做什么用 will|将来安排|ln41-3
4|1|Can/your/brother/cook/rice?|你哥哥会煮饭吗？|问会不会，用 can 开头|问本领|ln41-4
4|1|Why/not/sort/the trash/together?|为什么不一起分类垃圾呢？|提建议用 why not 加动作|提出建议|ln41-5
4|1|Would/you/like/to be/a cook?|你想成为一名厨师吗？|说理想，职业放在 be 后面|职业理想|ln41-6
4|1|We/are/interested/in/squirrels.|我们对松鼠感兴趣。|感兴趣用 interested in|兴趣爱好|ln41-7
4|1|We/need/to buy/some/butter.|我们得买一些黄油。|先说需要买，再说数量|购买物品|ln41-8
4|1|Where/can/I/buy/a pencil case?|我在哪儿能买到一个铅笔盒？|问在哪儿能买到，用 where|购买物品|ln41-9
4|1|Our house/is/next to/the wall.|我们家紧挨着那面墙。|用 next to 说紧挨着什么|方位表达|ln41-10
4|1|Is/the airport/far/from/here?|机场离这里远吗？|距离远用 far from|方位表达|ln41-11
4|1|We/have to/leave/at/ten.|我们得在十点离开。|先说必须，再说出发时间|时间表达|ln41-13
4|1|Why/was/your grandpa/late/today?|你的爷爷今天为什么迟到了？|先问为什么，再说过去状态|问原因|ln41-14
4|1|Would you/like to/play/badminton/with us?|你愿意和我们一起打羽毛球吗？|先问想不想，再说和谁一起|邀请同伴|ln41-15
4|1|Did/you/climb/a hill/last year?|你去年爬山了吗？|过去疑问用 did，动词用原形|过去问句|ln41-1
4|1|Are/you/going to/paint/a boat?|你打算给小船刷漆吗？|先用 are 再说 going to|问计划|ln41-2
4|1|I/will/clean/the kitchen/after school.|放学后我会打扫厨房。|放学后将做什么用 will|将来安排|ln41-3
4|1|Can/your/brother/sing/songs?|你哥哥会唱歌吗？|问会不会，用 can 开头|问本领|ln41-4
4|1|Why/not/watch/birds/together?|为什么不一起观察鸟类呢？|提建议用 why not 加动作|提出建议|ln41-5
4|1|Would/you/like/to be/a scientist?|你想成为一名科学家吗？|说理想，职业放在 be 后面|职业理想|ln41-6
4|1|We/are/interested/in/eagles.|我们对鹰感兴趣。|感兴趣用 interested in|兴趣爱好|ln41-7
4|1|We/need/to buy/some/milk.|我们得买一些牛奶。|先说需要买，再说数量|购买物品|ln41-8
4|1|Where/can/I/buy/a plate?|我在哪儿能买到一个盘子？|问在哪儿能买到，用 where|购买物品|ln41-9
4|1|Our house/is/next to/the building.|我们家紧挨着那座建筑。|用 next to 说紧挨着什么|方位表达|ln41-10
4|1|Is/the bookstore/far/from/here?|书店离这里远吗？|距离远用 far from|方位表达|ln41-11
4|1|We/have to/leave/at/eight fifteen.|我们得在八点十五分离开。|先说必须，再说出发时间|时间表达|ln41-13
4|1|Why/was/your aunt/late/today?|你的阿姨今天为什么迟到了？|先问为什么，再说过去状态|问原因|ln41-14
4|1|Would you/like to/play/volleyball/with us?|你愿意和我们一起打排球吗？|先问想不想，再说和谁一起|邀请同伴|ln41-15
4|1|Our class/finished/the story/last week.|上周我们班写完故事了。|过去的事用动词过去式|过去动作|ln41-0
4|1|Did/you/ride/a horse/last year?|你去年骑马了吗？|过去疑问用 did，动词用原形|过去问句|ln41-1
4|1|Are/you/going to/play/a game?|你打算玩游戏吗？|先用 are 再说 going to|问计划|ln41-2
4|1|I/will/wash/the car/after school.|放学后我会洗车。|放学后将做什么用 will|将来安排|ln41-3
4|1|Can/your/brother/draw/cats?|你哥哥会画猫吗？|问会不会，用 can 开头|问本领|ln41-4
4|1|Why/not/pick/up litter/together?|为什么不一起捡垃圾呢？|提建议用 why not 加动作|提出建议|ln41-5
4|1|Would/you/like/to be/a designer?|你想成为一名设计师吗？|说理想，职业放在 be 后面|职业理想|ln41-6
4|1|We/are/interested/in/snails.|我们对蜗牛感兴趣。|感兴趣用 interested in|兴趣爱好|ln41-7
4|1|We/need/to buy/some/ice cream.|我们得买一些冰淇淋。|先说需要买，再说数量|购买物品|ln41-8
4|2|They/plan/to/watch/the sunset.|他们计划看日落。|先说计划，动作跟在 to 后|旅行计划|ln42-0
4|2|When/are/we/going to/watch birds?|我们打算什么时候观察鸟类？|打算用 be going to|问计划|ln42-1
4|2|Where/did/they/buy/a gift?|他们在哪儿买礼物的？|过去的事用 did 提问|过去问句|ln42-2
4|2|My friend/bought/a ticket/last Sunday.|上周日我的朋友买票了。|先说谁做了什么，再说时间|过去动作|ln42-3
4|2|Could/you/help me/cook/dinner?|你能帮我做晚饭吗？|能帮忙吗，help 后加动作|请求帮忙|ln42-4
4|2|Are/the/children/painting/a picture?|孩子们正在画画吗？|注意复数主语与 are|正在做|ln42-5
4|2|Is/your cousin/good at/cooking/rice?|你表弟擅长煮饭吗？|动名词放在 at 后面|兴趣爱好|ln42-6
4|2|How many/Chinese classes/do you/have/a week?|你一周有几节语文课？|询问几节课用 how many|学校生活|ln42-7
4|2|Does/this guidebook/belong/to/you?|这本指南属于你吗？|先问这是不是，再说归谁|物品归属|ln42-8
4|2|Whose/crayon/is/on/the floor?|地板上的蜡笔是谁的？|谁的要放在物品前面|物品归属|ln42-9
4|2|Why/do you/want/to be/a photographer?|你为什么想当摄影师？|想要成为用 want to be|职业理想|ln42-10
4|2|How/do/I/get to/the market?|我怎么去市场？|怎样去要先问 how|问路|ln42-11
4|2|Please/bring/me/a cup of/grape juice.|请给我拿杯葡萄汁来。|先说请再说给谁和给什么|礼貌请求|ln42-12
4|2|We/should/buy/more/cakes.|我们应该多买些蛋糕。|先说我们应该，再说多买什么|表达建议|ln42-13
4|2|Why/are/you/so/polite?|你为什么这么有礼貌？|问现在的感受要用 are|问原因|ln42-14
4|2|What time/does/your aunt/get up?|你的阿姨几点起床？|问几点先放 what time|问时间|ln42-15
4|2|They/plan/to/ride/a horse.|他们计划骑马。|先说计划，动作跟在 to 后|旅行计划|ln42-0
4|2|When/are/we/going to/save water?|我们打算什么时候节约用水？|打算用 be going to|问计划|ln42-1
4|2|Where/did/they/cook/a meal?|他们在哪儿做饭的？|过去的事用 did 提问|过去问句|ln42-2
4|2|My friend/lost/a key/last Sunday.|上周日我的朋友丢钥匙了。|先说谁做了什么，再说时间|过去动作|ln42-3
4|2|Could/you/help me/water/the plants?|你能帮我给植物浇水吗？|能帮忙吗，help 后加动作|请求帮忙|ln42-4
4|2|Are/the/children/asking/a question?|孩子们正在提问吗？|注意复数主语与 are|正在做|ln42-5
4|2|Is/your cousin/good at/writing/stories?|你表弟擅长写故事吗？|动名词放在 at 后面|兴趣爱好|ln42-6
4|2|How many/English classes/do you/have/a week?|你一周有几节英语课？|询问几节课用 how many|学校生活|ln42-7
4|2|Does/this comic book/belong/to/you?|这本漫画书属于你吗？|先问这是不是，再说归谁|物品归属|ln42-8
4|2|Whose/fork/is/on/the floor?|地板上的叉子是谁的？|谁的要放在物品前面|物品归属|ln42-9
4|2|Why/do you/want/to be/a painter?|你为什么想当油画家？|想要成为用 want to be|职业理想|ln42-10
4|2|How/do/I/get to/the bus stop?|我怎么去公交站？|怎样去要先问 how|问路|ln42-11
4|2|Please/bring/me/a cup of/hot chocolate.|请给我拿杯热巧克力来。|先说请再说给谁和给什么|礼貌请求|ln42-12
4|2|We/should/buy/more/apples.|我们应该多买些苹果。|先说我们应该，再说多买什么|表达建议|ln42-13
4|2|Why/are/you/so/friendly?|你为什么这么友好？|问现在的感受要用 are|问原因|ln42-14
4|2|What time/does/your friend/get up?|你的朋友几点起床？|问几点先放 what time|问时间|ln42-15
4|2|They/plan/to/sleep/in a tent.|他们计划在帐篷里过夜。|先说计划，动作跟在 to 后|旅行计划|ln42-0
4|2|When/are/we/going to/protect animals?|我们打算什么时候保护动物？|打算用 be going to|问计划|ln42-1
4|2|Where/did/they/tell/a joke?|他们在哪儿讲笑话的？|过去的事用 did 提问|过去问句|ln42-2
4|2|My friend/won/a prize/last Sunday.|上周日我的朋友获奖了。|先说谁做了什么，再说时间|过去动作|ln42-3
4|2|Could/you/help me/fold/the clothes?|你能帮我叠衣服吗？|能帮忙吗，help 后加动作|请求帮忙|ln42-4
4|2|Are/the/children/making/a card?|孩子们正在做贺卡吗？|注意复数主语与 are|正在做|ln42-5
4|2|Is/your cousin/good at/doing/magic?|你表弟擅长变魔术吗？|动名词放在 at 后面|兴趣爱好|ln42-6
4|2|How many/Spanish classes/do you/have/a week?|你一周有几节西班牙语课？|询问几节课用 how many|学校生活|ln42-7
4|2|Does/this painting/belong/to/you?|这幅油画属于你吗？|先问这是不是，再说归谁|物品归属|ln42-8
4|2|Whose/map/is/on/the floor?|地板上的地图是谁的？|谁的要放在物品前面|物品归属|ln42-9
4|2|Why/do you/want/to be/a musician?|你为什么想当音乐家？|想要成为用 want to be|职业理想|ln42-10
4|2|How/do/I/get to/the library?|我怎么去图书馆？|怎样去要先问 how|问路|ln42-11
4|2|Please/bring/me/a cup of/apple juice.|请给我拿杯苹果汁来。|先说请再说给谁和给什么|礼貌请求|ln42-12
4|2|We/should/buy/more/dumplings.|我们应该多买些饺子。|先说我们应该，再说多买什么|表达建议|ln42-13
4|2|Why/are/you/so/bored?|你为什么这么无聊？|问现在的感受要用 are|问原因|ln42-14
4|2|What time/does/your mom/get up?|你的妈妈几点起床？|问几点先放 what time|问时间|ln42-15
4|2|They/plan/to/swim/in the sea.|他们计划在海里游泳。|先说计划，动作跟在 to 后|旅行计划|ln42-0
4|2|When/are/we/going to/sort the trash?|我们打算什么时候分类垃圾？|打算用 be going to|问计划|ln42-1
4|2|Where/did/they/paint/a boat?|他们在哪儿给小船刷漆的？|过去的事用 did 提问|过去问句|ln42-2
4|2|My friend/made/a mistake/last Sunday.|上周日我的朋友犯错了。|先说谁做了什么，再说时间|过去动作|ln42-3
4|2|Could/you/help me/wash/the dishes?|你能帮我洗碗吗？|能帮忙吗，help 后加动作|请求帮忙|ln42-4
4|2|Are/the/children/studying/math?|孩子们正在学数学吗？|注意复数主语与 are|正在做|ln42-5
4|2|Is/your cousin/good at/playing/chess?|你表弟擅长下国际象棋吗？|动名词放在 at 后面|兴趣爱好|ln42-6
4|2|How many/science classes/do you/have/a week?|你一周有几节科学课？|询问几节课用 how many|学校生活|ln42-7
4|2|Does/this magazine/belong/to/you?|这本杂志属于你吗？|先问这是不是，再说归谁|物品归属|ln42-8
4|2|Whose/brush/is/on/the floor?|地板上的画笔是谁的？|谁的要放在物品前面|物品归属|ln42-9
4|2|Why/do you/want/to be/an astronaut?|你为什么想当宇航员？|想要成为用 want to be|职业理想|ln42-10
4|2|How/do/I/get to/the hospital?|我怎么去医院？|怎样去要先问 how|问路|ln42-11
4|2|Please/bring/me/a cup of/water.|请给我拿杯水来。|先说请再说给谁和给什么|礼貌请求|ln42-12
4|2|We/should/buy/more/sandwiches.|我们应该多买些三明治。|先说我们应该，再说多买什么|表达建议|ln42-13
4|2|Why/are/you/so/honest?|你为什么这么诚实？|问现在的感受要用 are|问原因|ln42-14
4|2|What time/does/your sister/get up?|你的姐姐几点起床？|问几点先放 what time|问时间|ln42-15
4|2|They/plan/to/take/a train.|他们计划坐火车。|先说计划，动作跟在 to 后|旅行计划|ln42-0
4|2|When/are/we/going to/use less paper?|我们打算什么时候少用纸？|打算用 be going to|问计划|ln42-1
4|2|Where/did/they/build/a tower?|他们在哪儿搭高塔的？|过去的事用 did 提问|过去问句|ln42-2
4|2|My friend/taught/a song/last Sunday.|上周日我的朋友教唱歌了。|先说谁做了什么，再说时间|过去动作|ln42-3
4|2|Could/you/help me/feed/the birds?|你能帮我喂鸟吗？|能帮忙吗，help 后加动作|请求帮忙|ln42-4
4|2|Are/the/children/learning/a song?|孩子们正在学唱歌吗？|注意复数主语与 are|正在做|ln42-5
4|2|Is/your cousin/good at/playing/soccer?|你表弟擅长踢足球吗？|动名词放在 at 后面|兴趣爱好|ln42-6
4|2|How many/art classes/do you/have/a week?|你一周有几节美术课？|询问几节课用 how many|学校生活|ln42-7
4|2|Does/this textbook/belong/to/you?|这本课本属于你吗？|先问这是不是，再说归谁|物品归属|ln42-8
4|2|Whose/rope/is/on/the floor?|地板上的绳子是谁的？|谁的要放在物品前面|物品归属|ln42-9
4|2|Why/do you/want/to be/a sailor?|你为什么想当水手？|想要成为用 want to be|职业理想|ln42-10
4|2|How/do/I/get to/the museum?|我怎么去博物馆？|怎样去要先问 how|问路|ln42-11
4|2|Please/bring/me/a cup of/coconut water.|请给我拿杯椰子水来。|先说请再说给谁和给什么|礼貌请求|ln42-12
4|2|We/should/buy/more/onions.|我们应该多买些洋葱。|先说我们应该，再说多买什么|表达建议|ln42-13
4|2|Why/are/you/so/excited?|你为什么这么兴奋？|问现在的感受要用 are|问原因|ln42-14
4|2|What time/does/your brother/get up?|你的哥哥几点起床？|问几点先放 what time|问时间|ln42-15
4|2|They/plan/to/make/a snowman.|他们计划堆雪人。|先说计划，动作跟在 to 后|旅行计划|ln42-0
4|2|When/are/we/going to/share books?|我们打算什么时候分享书籍？|打算用 be going to|问计划|ln42-1
4|2|Where/did/they/draw/a map?|他们在哪儿画地图的？|过去的事用 did 提问|过去问句|ln42-2
4|2|My friend/took/a test/last Sunday.|上周日我的朋友参加测验了。|先说谁做了什么，再说时间|过去动作|ln42-3
4|2|Could/you/help me/sweep/the floor?|你能帮我扫地吗？|能帮忙吗，help 后加动作|请求帮忙|ln42-4
4|2|Are/the/children/opening/the book?|孩子们正在打开书吗？|注意复数主语与 are|正在做|ln42-5
4|2|Is/your cousin/good at/drawing/cats?|你表弟擅长画猫吗？|动名词放在 at 后面|兴趣爱好|ln42-6
4|2|How many/biology classes/do you/have/a week?|你一周有几节生物课？|询问几节课用 how many|学校生活|ln42-7
4|2|Does/this ticket/belong/to/you?|这张票属于你吗？|先问这是不是，再说归谁|物品归属|ln42-8
4|2|Whose/flashlight/is/on/the floor?|地板上的手电筒是谁的？|谁的要放在物品前面|物品归属|ln42-9
4|2|Why/do you/want/to be/an engineer?|你为什么想当工程师？|想要成为用 want to be|职业理想|ln42-10
4|2|How/do/I/get to/the school?|我怎么去学校？|怎样去要先问 how|问路|ln42-11
4|2|Please/bring/me/a cup of/milk.|请给我拿杯牛奶来。|先说请再说给谁和给什么|礼貌请求|ln42-12
4|2|We/should/buy/more/plums.|我们应该多买些李子。|先说我们应该，再说多买什么|表达建议|ln42-13
4|2|Why/are/you/so/brave?|你为什么这么勇敢？|问现在的感受要用 are|问原因|ln42-14
4|2|What time/does/your dad/get up?|你的爸爸几点起床？|问几点先放 what time|问时间|ln42-15
4|2|They/plan/to/visit/an island.|他们计划游览海岛。|先说计划，动作跟在 to 后|旅行计划|ln42-0
4|2|When/are/we/going to/save energy?|我们打算什么时候节约能源？|打算用 be going to|问计划|ln42-1
4|2|Where/did/they/pick/apples?|他们在哪儿摘苹果的？|过去的事用 did 提问|过去问句|ln42-2
4|2|My friend/drew/a lion/last Sunday.|上周日我的朋友画狮子了。|先说谁做了什么，再说时间|过去动作|ln42-3
4|2|Could/you/help me/take/out the trash?|你能帮我倒垃圾吗？|能帮忙吗，help 后加动作|请求帮忙|ln42-4
4|2|Are/the/children/speaking/Chinese?|孩子们正在说中文吗？|注意复数主语与 are|正在做|ln42-5
4|2|Is/your cousin/good at/riding/a bike?|你表弟擅长骑自行车吗？|动名词放在 at 后面|兴趣爱好|ln42-6
4|2|How many/French classes/do you/have/a week?|你一周有几节法语课？|询问几节课用 how many|学校生活|ln42-7
4|2|Does/this report/belong/to/you?|这份报告属于你吗？|先问这是不是，再说归谁|物品归属|ln42-8
4|2|Whose/sticker/is/on/the floor?|地板上的贴纸是谁的？|谁的要放在物品前面|物品归属|ln42-9
4|2|Why/do you/want/to be/a player?|你为什么想当选手？|想要成为用 want to be|职业理想|ln42-10
4|2|How/do/I/get to/the aquarium?|我怎么去水族馆？|怎样去要先问 how|问路|ln42-11
4|2|Please/bring/me/a cup of/green tea.|请给我拿杯绿茶来。|先说请再说给谁和给什么|礼貌请求|ln42-12
4|2|We/should/buy/more/pumpkins.|我们应该多买些南瓜。|先说我们应该，再说多买什么|表达建议|ln42-13
4|2|Why/are/you/so/scared?|你为什么这么害怕？|问现在的感受要用 are|问原因|ln42-14
4|2|What time/does/your neighbor/get up?|你的邻居几点起床？|问几点先放 what time|问时间|ln42-15
4|2|They/plan/to/climb/a hill.|他们计划爬山。|先说计划，动作跟在 to 后|旅行计划|ln42-0
4|2|When/are/we/going to/grow flowers?|我们打算什么时候种花？|打算用 be going to|问计划|ln42-1
4|2|Where/did/they/catch/a ball?|他们在哪儿接球的？|过去的事用 did 提问|过去问句|ln42-2
4|2|My friend/told/a story/last Sunday.|上周日我的朋友讲故事了。|先说谁做了什么，再说时间|过去动作|ln42-3
4|2|Could/you/help me/make/lunch?|你能帮我做午饭吗？|能帮忙吗，help 后加动作|请求帮忙|ln42-4
4|2|Are/the/children/helping/a friend?|孩子们正在帮助朋友吗？|注意复数主语与 are|正在做|ln42-5
4|2|Is/your cousin/good at/playing/the piano?|你表弟擅长弹钢琴吗？|动名词放在 at 后面|兴趣爱好|ln42-6
4|2|How many/math classes/do you/have/a week?|你一周有几节数学课？|询问几节课用 how many|学校生活|ln42-7
4|2|Does/this model/belong/to/you?|这个模型属于你吗？|先问这是不是，再说归谁|物品归属|ln42-8
4|2|Whose/notebook/is/on/the floor?|地板上的笔记本是谁的？|谁的要放在物品前面|物品归属|ln42-9
4|2|Why/do you/want/to be/a guide?|你为什么想当导游？|想要成为用 want to be|职业理想|ln42-10
4|2|How/do/I/get to/the hotel?|我怎么去酒店？|怎样去要先问 how|问路|ln42-11
4|2|Please/bring/me/a cup of/tea.|请给我拿杯茶来。|先说请再说给谁和给什么|礼貌请求|ln42-12
4|2|We/should/buy/more/watermelons.|我们应该多买些西瓜。|先说我们应该，再说多买什么|表达建议|ln42-13
4|2|Why/are/you/so/nervous?|你为什么这么紧张？|问现在的感受要用 are|问原因|ln42-14
4|2|What time/does/your uncle/get up?|你的叔叔几点起床？|问几点先放 what time|问时间|ln42-15
4|2|They/plan/to/sail/a boat.|他们计划驾驶帆船。|先说计划，动作跟在 to 后|旅行计划|ln42-0
4|2|When/are/we/going to/care for trees?|我们打算什么时候养护树木？|打算用 be going to|问计划|ln42-1
4|2|Where/did/they/sing/a song?|他们在哪儿唱歌的？|过去的事用 did 提问|过去问句|ln42-2
4|2|My friend/chose/a book/last Sunday.|上周日我的朋友选书了。|先说谁做了什么，再说时间|过去动作|ln42-3
4|2|Could/you/help me/wash/the car?|你能帮我洗车吗？|能帮忙吗，help 后加动作|请求帮忙|ln42-4
4|2|Are/the/children/cleaning/the board?|孩子们正在擦黑板吗？|注意复数主语与 are|正在做|ln42-5
4|2|Is/your cousin/good at/reading/maps?|你表弟擅长看地图吗？|动名词放在 at 后面|兴趣爱好|ln42-6
4|2|How many/music classes/do you/have/a week?|你一周有几节音乐课？|询问几节课用 how many|学校生活|ln42-7
4|2|Does/this invitation/belong/to/you?|这张邀请函属于你吗？|先问这是不是，再说归谁|物品归属|ln42-8
4|2|Whose/picture/is/on/the floor?|地板上的画是谁的？|谁的要放在物品前面|物品归属|ln42-9
4|2|Why/do you/want/to be/a runner?|你为什么想当跑步选手？|想要成为用 want to be|职业理想|ln42-10
4|2|How/do/I/get to/the supermarket?|我怎么去超市？|怎样去要先问 how|问路|ln42-11
4|2|Please/bring/me/a cup of/warm water.|请给我拿杯温水来。|先说请再说给谁和给什么|礼貌请求|ln42-12
4|2|We/should/buy/more/hot dogs.|我们应该多买些热狗。|先说我们应该，再说多买什么|表达建议|ln42-13
4|2|Why/are/you/so/lucky?|你为什么这么幸运？|问现在的感受要用 are|问原因|ln42-14
4|2|What time/does/your grandpa/get up?|你的爷爷几点起床？|问几点先放 what time|问时间|ln42-15
4|2|They/plan/to/go/camping.|他们计划去露营。|先说计划，动作跟在 to 后|旅行计划|ln42-0
4|2|When/are/we/going to/repair bikes?|我们打算什么时候修理自行车？|打算用 be going to|问计划|ln42-1
4|2|Where/did/they/climb/a tree?|他们在哪儿爬树的？|过去的事用 did 提问|过去问句|ln42-2
4|2|My friend/built/a boat/last Sunday.|上周日我的朋友造船了。|先说谁做了什么，再说时间|过去动作|ln42-3
4|2|Could/you/help me/clean/the kitchen?|你能帮我打扫厨房吗？|能帮忙吗，help 后加动作|请求帮忙|ln42-4
4|2|Are/the/children/writing/a letter?|孩子们正在写信吗？|注意复数主语与 are|正在做|ln42-5
4|2|Is/your cousin/good at/flying/a kite?|你表弟擅长放风筝吗？|动名词放在 at 后面|兴趣爱好|ln42-6
4|2|How many/history classes/do you/have/a week?|你一周有几节历史课？|询问几节课用 how many|学校生活|ln42-7
4|2|Does/this dictionary/belong/to/you?|这本词典属于你吗？|先问这是不是，再说归谁|物品归属|ln42-8
4|2|Whose/spoon/is/on/the floor?|地板上的勺子是谁的？|谁的要放在物品前面|物品归属|ln42-9
4|2|Why/do you/want/to be/a firefighter?|你为什么想当消防员？|想要成为用 want to be|职业理想|ln42-10
4|2|How/do/I/get to/the theater?|我怎么去剧院？|怎样去要先问 how|问路|ln42-11
4|2|Please/bring/me/a cup of/lemonade.|请给我拿杯柠檬水来。|先说请再说给谁和给什么|礼貌请求|ln42-12
4|2|We/should/buy/more/peaches.|我们应该多买些桃子。|先说我们应该，再说多买什么|表达建议|ln42-13
4|2|Why/are/you/so/careful?|你为什么这么细心？|问现在的感受要用 are|问原因|ln42-14
4|2|What time/does/your grandma/get up?|你的奶奶几点起床？|问几点先放 what time|问时间|ln42-15
4|2|They/plan/to/cross/a bridge.|他们计划过桥。|先说计划，动作跟在 to 后|旅行计划|ln42-0
4|2|When/are/we/going to/study insects?|我们打算什么时候研究昆虫？|打算用 be going to|问计划|ln42-1
4|2|Where/did/they/watch/a movie?|他们在哪儿看电影的？|过去的事用 did 提问|过去问句|ln42-2
4|2|My friend/found/a shell/last Sunday.|上周日我的朋友找到贝壳了。|先说谁做了什么，再说时间|过去动作|ln42-3
4|2|Could/you/help me/bake/bread?|你能帮我烤面包吗？|能帮忙吗，help 后加动作|请求帮忙|ln42-4
5|0|My book/is/thicker/than/yours.|我的书比你的厚。|用比较级加 than|两者比较|ln50-0
5|0|Did/your sister/bake/bread/yesterday?|你姐姐昨天烤面包了吗？|用 did 提问，动作还原|过去疑问|ln50-1
5|0|We/painted/a picture/two days/ago.|两天前我们画画了。|用过去式，再说时间|过去动作|ln50-2
5|0|I/would/like/to cook/a meal.|我想做饭。|不定式跟在 would like 后|旅行计划|ln50-3
5|0|Our class/is/going to/clean/the beach.|我们班打算清理海滩。|用 be going to 表示打算|学校计划|ln50-4
5|0|She/wants to/learn how/to fly/a kite.|她想学会怎么放风筝。|学会怎样做用 learn how to|学会本领|ln50-5
5|0|Did/they/catch/a fish/last summer?|他们去年夏天钓到鱼了吗？|听到旅行经历，想想过去时|旅行经历|ln50-6
5|0|Can you/show me/how to/ask/a question?|你能教我怎么提问吗？|疑问词后用 to 加原形|请求帮助|ln50-7
5|0|Is/your friend/taller/than/you?|你的朋友比你高吗？|比较时先说谁更高|人物特点|ln50-8
5|0|How far/is it/from here/to/the bakery?|从这里到面包店有多远？|多远放在最前面|问距离|ln50-9
5|0|How much/did/you/pay for/the ticket?|这张票你花了多少钱？|问花了多少钱，用过去时|问价格|ln50-10
5|0|I/want/to learn/more about/bees.|我想多了解一些蜜蜂。|学习有关什么用 learn about|丰富知识|ln50-11
5|0|Do/we/have/enough pork/for everyone?|我们的猪肉够不够分？|用 enough 表示足够|数量表达|ln50-12
5|0|Why/do/you/like art/best?|你为什么最喜欢美术？|说最喜欢，用最高级|学科喜好|ln50-13
5|0|Where/did you/last see/my/pencil case?|你上次在哪儿看到我的铅笔盒？|你上次在哪儿看见，注意语序|寻找失物|ln50-14
5|0|I want/to be/a writer/when I/grow up.|我长大后想当作家。|长大以后做什么，when 放在后|职业理想|ln50-15
5|0|My notebook/is/thinner/than/yours.|我的笔记本比你的薄。|用比较级加 than|两者比较|ln50-0
5|0|Did/your sister/walk/the dog/yesterday?|你姐姐昨天遛狗了吗？|用 did 提问，动作还原|过去疑问|ln50-1
5|0|We/bought/a ticket/two days/ago.|两天前我们买票了。|用过去式，再说时间|过去动作|ln50-2
5|0|I/would/like/to visit/the zoo.|我想逛动物园。|不定式跟在 would like 后|旅行计划|ln50-3
5|0|Our class/is/going to/care/for trees.|我们班打算养护树木。|用 be going to 表示打算|学校计划|ln50-4
5|0|She/wants to/learn how/to draw/cats.|她想学会怎么画猫。|学会怎样做用 learn how to|学会本领|ln50-5
5|0|Did/they/visit/a farm/last summer?|他们去年夏天参观农场了吗？|听到旅行经历，想想过去时|旅行经历|ln50-6
5|0|Can you/show me/how to/write/a poem?|你能教我怎么写诗吗？|疑问词后用 to 加原形|请求帮助|ln50-7
5|0|Is/your uncle/taller/than/you?|你的叔叔比你高吗？|比较时先说谁更高|人物特点|ln50-8
5|0|How far/is it/from here/to/the harbor?|从这里到海港有多远？|多远放在最前面|问距离|ln50-9
5|0|How much/did/you/pay for/the invitation?|这张邀请函你花了多少钱？|问花了多少钱，用过去时|问价格|ln50-10
5|0|I/want/to learn/more about/zebras.|我想多了解一些斑马。|学习有关什么用 learn about|丰富知识|ln50-11
5|0|Do/we/have/enough bread/for everyone?|我们的面包够不够分？|用 enough 表示足够|数量表达|ln50-12
5|0|Why/do/you/like Chinese/best?|你为什么最喜欢语文？|说最喜欢，用最高级|学科喜好|ln50-13
5|0|Where/did you/last see/my/map?|你上次在哪儿看到我的地图？|你上次在哪儿看见，注意语序|寻找失物|ln50-14
5|0|I want/to be/a sailor/when I/grow up.|我长大后想当水手。|长大以后做什么，when 放在后|职业理想|ln50-15
5|0|Did/your sister/feed/the dog/yesterday?|你姐姐昨天喂狗了吗？|用 did 提问，动作还原|过去疑问|ln50-1
5|0|We/drew/a lion/two days/ago.|两天前我们画狮子了。|用过去式，再说时间|过去动作|ln50-2
5|0|I/would/like/to catch/a ball.|我想接球。|不定式跟在 would like 后|旅行计划|ln50-3
5|0|Our class/is/going to/repair/bikes.|我们班打算修理自行车。|用 be going to 表示打算|学校计划|ln50-4
5|0|She/wants to/learn how/to play/the piano.|她想学会怎么弹钢琴。|学会怎样做用 learn how to|学会本领|ln50-5
5|0|Did/they/climb/a hill/last summer?|他们去年夏天爬山了吗？|听到旅行经历，想想过去时|旅行经历|ln50-6
5|0|Can you/show me/how to/open/the book?|你能教我怎么打开书吗？|疑问词后用 to 加原形|请求帮助|ln50-7
5|0|Is/your dad/taller/than/you?|你的爸爸比你高吗？|比较时先说谁更高|人物特点|ln50-8
5|0|How far/is it/from here/to/the museum?|从这里到博物馆有多远？|多远放在最前面|问距离|ln50-9
5|0|How much/did/you/pay for/the report?|这份报告你花了多少钱？|问花了多少钱，用过去时|问价格|ln50-10
5|0|I/want/to learn/more about/seals.|我想多了解一些海豹。|学习有关什么用 learn about|丰富知识|ln50-11
5|0|Do/we/have/enough chicken/for everyone?|我们的鸡肉够不够分？|用 enough 表示足够|数量表达|ln50-12
5|0|Why/do/you/like geography/best?|你为什么最喜欢地理？|说最喜欢，用最高级|学科喜好|ln50-13
5|0|Where/did you/last see/my/bowl?|你上次在哪儿看到我的碗？|你上次在哪儿看见，注意语序|寻找失物|ln50-14
5|0|I want/to be/a scientist/when I/grow up.|我长大后想当科学家。|长大以后做什么，when 放在后|职业理想|ln50-15
5|0|My desk/is/wider/than/yours.|我的书桌比你的宽。|用比较级加 than|两者比较|ln50-0
5|0|Did/your sister/wash/the car/yesterday?|你姐姐昨天洗车了吗？|用 did 提问，动作还原|过去疑问|ln50-1
5|0|We/helped/a friend/two days/ago.|两天前我们帮助朋友了。|用过去式，再说时间|过去动作|ln50-2
5|0|I/would/like/to tell/a joke.|我想讲笑话。|不定式跟在 would like 后|旅行计划|ln50-3
5|0|Our class/is/going to/plant/a tree.|我们班打算种树。|用 be going to 表示打算|学校计划|ln50-4
5|0|She/wants to/learn how/to play/the drums.|她想学会怎么打鼓。|学会怎样做用 learn how to|学会本领|ln50-5
5|0|Did/they/ride/a horse/last summer?|他们去年夏天骑马了吗？|听到旅行经历，想想过去时|旅行经历|ln50-6
5|0|Can you/show me/how to/do/a puzzle?|你能教我怎么拼拼图吗？|疑问词后用 to 加原形|请求帮助|ln50-7
5|0|Is/your classmate/taller/than/you?|你的同学比你高吗？|比较时先说谁更高|人物特点|ln50-8
5|0|How far/is it/from here/to/the cinema?|从这里到电影院有多远？|多远放在最前面|问距离|ln50-9
5|0|How much/did/you/pay for/the model?|这个模型你花了多少钱？|问花了多少钱，用过去时|问价格|ln50-10
5|0|I/want/to learn/more about/bats.|我想多了解一些蝙蝠。|学习有关什么用 learn about|丰富知识|ln50-11
5|0|Do/we/have/enough meat/for everyone?|我们的肉够不够分？|用 enough 表示足够|数量表达|ln50-12
5|0|Why/do/you/like music/best?|你为什么最喜欢音乐？|说最喜欢，用最高级|学科喜好|ln50-13
5|0|Where/did you/last see/my/card?|你上次在哪儿看到我的卡片？|你上次在哪儿看见，注意语序|寻找失物|ln50-14
5|0|I want/to be/an artist/when I/grow up.|我长大后想当画家。|长大以后做什么，when 放在后|职业理想|ln50-15
5|0|My camera/is/newer/than/yours.|我的相机比你的新。|用比较级加 than|两者比较|ln50-0
5|0|Did/your sister/fold/the clothes/yesterday?|你姐姐昨天叠衣服了吗？|用 did 提问，动作还原|过去疑问|ln50-1
5|0|We/chose/a book/two days/ago.|两天前我们选书了。|用过去式，再说时间|过去动作|ln50-2
5|0|I/would/like/to make/a kite.|我想做风筝。|不定式跟在 would like 后|旅行计划|ln50-3
5|0|Our class/is/going to/recycle/bottles.|我们班打算回收瓶子。|用 be going to 表示打算|学校计划|ln50-4
5|0|She/wants to/learn how/to do/magic.|她想学会怎么变魔术。|学会怎样做用 learn how to|学会本领|ln50-5
5|0|Did/they/see/a whale/last summer?|他们去年夏天看到鲸鱼了吗？|听到旅行经历，想想过去时|旅行经历|ln50-6
5|0|Can you/show me/how to/paint/a picture?|你能教我怎么画画吗？|疑问词后用 to 加原形|请求帮助|ln50-7
5|0|Is/your cousin/taller/than/you?|你的表弟比你高吗？|比较时先说谁更高|人物特点|ln50-8
5|0|How far/is it/from here/to/the music hall?|从这里到音乐厅有多远？|多远放在最前面|问距离|ln50-9
5|0|How much/did/you/pay for/the comic book?|这本漫画书你花了多少钱？|问花了多少钱，用过去时|问价格|ln50-10
5|0|I/want/to learn/more about/beetles.|我想多了解一些甲虫。|学习有关什么用 learn about|丰富知识|ln50-11
5|0|Do/we/have/enough salad/for everyone?|我们的沙拉够不够分？|用 enough 表示足够|数量表达|ln50-12
5|0|Why/do/you/like English/best?|你为什么最喜欢英语？|说最喜欢，用最高级|学科喜好|ln50-13
5|0|Where/did you/last see/my/backpack?|你上次在哪儿看到我的背包？|你上次在哪儿看见，注意语序|寻找失物|ln50-14
5|0|I want/to be/a coach/when I/grow up.|我长大后想当教练。|长大以后做什么，when 放在后|职业理想|ln50-15
5|0|My box/is/smaller/than/yours.|我的盒子比你的小。|用比较级加 than|两者比较|ln50-0
5|0|Did/your sister/help/at home/yesterday?|你姐姐昨天做家务了吗？|用 did 提问，动作还原|过去疑问|ln50-1
5|0|We/designed/a robot/two days/ago.|两天前我们设计机器人了。|用过去式，再说时间|过去动作|ln50-2
5|0|I/would/like/to play/outside.|我想在外面玩。|不定式跟在 would like 后|旅行计划|ln50-3
5|0|Our class/is/going to/use/less paper.|我们班打算少用纸。|用 be going to 表示打算|学校计划|ln50-4
5|0|She/wants to/learn how/to make/cakes.|她想学会怎么做蛋糕。|学会怎样做用 learn how to|学会本领|ln50-5
5|0|Did/they/visit/an island/last summer?|他们去年夏天游览海岛了吗？|听到旅行经历，想想过去时|旅行经历|ln50-6
5|0|Can you/show me/how to/make/a model?|你能教我怎么做模型吗？|疑问词后用 to 加原形|请求帮助|ln50-7
5|0|Is/your brother/taller/than/you?|你的哥哥比你高吗？|比较时先说谁更高|人物特点|ln50-8
5|0|How far/is it/from here/to/the shop?|从这里到商店有多远？|多远放在最前面|问距离|ln50-9
5|0|How much/did/you/pay for/the postcard?|这张明信片你花了多少钱？|问花了多少钱，用过去时|问价格|ln50-10
5|0|I/want/to learn/more about/kangaroos.|我想多了解一些袋鼠。|学习有关什么用 learn about|丰富知识|ln50-11
5|0|Do/we/have/enough butter/for everyone?|我们的黄油够不够分？|用 enough 表示足够|数量表达|ln50-12
5|0|Why/do/you/like history/best?|你为什么最喜欢历史？|说最喜欢，用最高级|学科喜好|ln50-13
5|0|Where/did you/last see/my/rope?|你上次在哪儿看到我的绳子？|你上次在哪儿看见，注意语序|寻找失物|ln50-14
5|0|I want/to be/a driver/when I/grow up.|我长大后想当司机。|长大以后做什么，when 放在后|职业理想|ln50-15
5|0|My coat/is/warmer/than/yours.|我的大衣比你的暖和。|用比较级加 than|两者比较|ln50-0
5|0|Did/your sister/wash/the dishes/yesterday?|你姐姐昨天洗碗了吗？|用 did 提问，动作还原|过去疑问|ln50-1
5|0|We/made/a model/two days/ago.|两天前我们做模型了。|用过去式，再说时间|过去动作|ln50-2
5|0|I/would/like/to watch/a movie.|我想看电影。|不定式跟在 would like 后|旅行计划|ln50-3
5|0|Our class/is/going to/save/energy.|我们班打算节约能源。|用 be going to 表示打算|学校计划|ln50-4
5|0|She/wants to/learn how/to write/stories.|她想学会怎么写故事。|学会怎样做用 learn how to|学会本领|ln50-5
5|0|Did/they/sail/a boat/last summer?|他们去年夏天驾驶帆船了吗？|听到旅行经历，想想过去时|旅行经历|ln50-6
5|0|Can you/show me/how to/speak/Chinese?|你能教我怎么说中文吗？|疑问词后用 to 加原形|请求帮助|ln50-7
5|0|Is/your mom/taller/than/you?|你的妈妈比你高吗？|比较时先说谁更高|人物特点|ln50-8
5|0|How far/is it/from here/to/the park?|从这里到公园有多远？|多远放在最前面|问距离|ln50-9
5|0|How much/did/you/pay for/the painting?|这幅油画你花了多少钱？|问花了多少钱，用过去时|问价格|ln50-10
5|0|I/want/to learn/more about/swans.|我想多了解一些天鹅。|学习有关什么用 learn about|丰富知识|ln50-11
5|0|Do/we/have/enough honey/for everyone?|我们的蜂蜜够不够分？|用 enough 表示足够|数量表达|ln50-12
5|0|Why/do/you/like math/best?|你为什么最喜欢数学？|说最喜欢，用最高级|学科喜好|ln50-13
5|0|Where/did you/last see/my/flashlight?|你上次在哪儿看到我的手电筒？|你上次在哪儿看见，注意语序|寻找失物|ln50-14
5|0|I want/to be/a firefighter/when I/grow up.|我长大后想当消防员。|长大以后做什么，when 放在后|职业理想|ln50-15
5|0|My backpack/is/heavier/than/yours.|我的背包比你的重。|用比较级加 than|两者比较|ln50-0
5|0|Did/your sister/take/out the trash/yesterday?|你姐姐昨天倒垃圾了吗？|用 did 提问，动作还原|过去疑问|ln50-1
5|0|We/interviewed/a pilot/two days/ago.|两天前我们采访飞行员了。|用过去式，再说时间|过去动作|ln50-2
5|0|I/would/like/to pick/apples.|我想摘苹果。|不定式跟在 would like 后|旅行计划|ln50-3
5|0|Our class/is/going to/grow/flowers.|我们班打算种花。|用 be going to 表示打算|学校计划|ln50-4
5|0|She/wants to/learn how/to cook/rice.|她想学会怎么煮饭。|学会怎样做用 learn how to|学会本领|ln50-5
5|0|Did/they/watch/the sunset/last summer?|他们去年夏天看日落了吗？|听到旅行经历，想想过去时|旅行经历|ln50-6
5|0|Can you/show me/how to/answer/the question?|你能教我怎么回答问题吗？|疑问词后用 to 加原形|请求帮助|ln50-7
5|0|Is/your neighbor/taller/than/you?|你的邻居比你高吗？|比较时先说谁更高|人物特点|ln50-8
5|0|How far/is it/from here/to/the restaurant?|从这里到餐馆有多远？|多远放在最前面|问距离|ln50-9
5|0|How much/did/you/pay for/the guidebook?|这本指南你花了多少钱？|问花了多少钱，用过去时|问价格|ln50-10
5|0|I/want/to learn/more about/elephants.|我想多了解一些大象。|学习有关什么用 learn about|丰富知识|ln50-11
5|0|Do/we/have/enough fish/for everyone?|我们的鱼肉够不够分？|用 enough 表示足够|数量表达|ln50-12
5|0|Why/do/you/like Spanish/best?|你为什么最喜欢西班牙语？|说最喜欢，用最高级|学科喜好|ln50-13
5|0|Where/did you/last see/my/sticker?|你上次在哪儿看到我的贴纸？|你上次在哪儿看见，注意语序|寻找失物|ln50-14
5|0|I want/to be/a designer/when I/grow up.|我长大后想当设计师。|长大以后做什么，when 放在后|职业理想|ln50-15
5|0|My scarf/is/shorter/than/yours.|我的围巾比你的短。|用比较级加 than|两者比较|ln50-0
5|0|Did/your sister/set/the table/yesterday?|你姐姐昨天摆餐具了吗？|用 did 提问，动作还原|过去疑问|ln50-1
5|0|We/made/a card/two days/ago.|两天前我们做贺卡了。|用过去式，再说时间|过去动作|ln50-2
5|0|I/would/like/to sing/a song.|我想唱歌。|不定式跟在 would like 后|旅行计划|ln50-3
5|0|Our class/is/going to/watch/birds.|我们班打算观察鸟类。|用 be going to 表示打算|学校计划|ln50-4
5|0|She/wants to/learn how/to play/tennis.|她想学会怎么打网球。|学会怎样做用 learn how to|学会本领|ln50-5
5|0|Did/they/sleep/in a tent/last summer?|他们去年夏天在帐篷里过夜了吗？|听到旅行经历，想想过去时|旅行经历|ln50-6
5|0|Can you/show me/how to/write/a letter?|你能教我怎么写信吗？|疑问词后用 to 加原形|请求帮助|ln50-7
5|0|Is/your teacher/taller/than/you?|你的老师比你高吗？|比较时先说谁更高|人物特点|ln50-8
5|0|How far/is it/from here/to/the theater?|从这里到剧院有多远？|多远放在最前面|问距离|ln50-9
5|0|How much/did/you/pay for/the magazine?|这本杂志你花了多少钱？|问花了多少钱，用过去时|问价格|ln50-10
5|0|I/want/to learn/more about/giraffes.|我想多了解一些长颈鹿。|学习有关什么用 learn about|丰富知识|ln50-11
5|0|Do/we/have/enough cheese/for everyone?|我们的奶酪够不够分？|用 enough 表示足够|数量表达|ln50-12
5|0|Why/do/you/like science/best?|你为什么最喜欢科学？|说最喜欢，用最高级|学科喜好|ln50-13
5|0|Where/did you/last see/my/gift?|你上次在哪儿看到我的礼物？|你上次在哪儿看见，注意语序|寻找失物|ln50-14
5|0|I want/to be/a pianist/when I/grow up.|我长大后想当钢琴家。|长大以后做什么，when 放在后|职业理想|ln50-15
5|0|My boat/is/faster/than/yours.|我的小船比你的快。|用比较级加 than|两者比较|ln50-0
5|0|Did/your sister/clean/the windows/yesterday?|你姐姐昨天擦窗户了吗？|用 did 提问，动作还原|过去疑问|ln50-1
5|0|We/wrote/a report/two days/ago.|两天前我们写报告了。|用过去式，再说时间|过去动作|ln50-2
5|0|I/would/like/to build/a tower.|我想搭高塔。|不定式跟在 would like 后|旅行计划|ln50-3
5|0|Our class/is/going to/pick/up litter.|我们班打算捡垃圾。|用 be going to 表示打算|学校计划|ln50-4
5|0|She/wants to/learn how/to read/maps.|她想学会怎么看地图。|学会怎样做用 learn how to|学会本领|ln50-5
5|0|Did/they/take/a train/last summer?|他们去年夏天坐火车了吗？|听到旅行经历，想想过去时|旅行经历|ln50-6
5|0|Can you/show me/how to/study/math?|你能教我怎么学数学吗？|疑问词后用 to 加原形|请求帮助|ln50-7
5|0|Is/your aunt/taller/than/you?|你的阿姨比你高吗？|比较时先说谁更高|人物特点|ln50-8
5|0|How far/is it/from here/to/the zoo?|从这里到动物园有多远？|多远放在最前面|问距离|ln50-9
5|0|How much/did/you/pay for/the poster?|这张海报你花了多少钱？|问花了多少钱，用过去时|问价格|ln50-10
5|0|I/want/to learn/more about/pandas.|我想多了解一些熊猫。|学习有关什么用 learn about|丰富知识|ln50-11
5|0|Do/we/have/enough beef/for everyone?|我们的牛肉够不够分？|用 enough 表示足够|数量表达|ln50-12
5|0|Why/do/you/like biology/best?|你为什么最喜欢生物？|说最喜欢，用最高级|学科喜好|ln50-13
5|0|Where/did you/last see/my/eraser?|你上次在哪儿看到我的橡皮？|你上次在哪儿看见，注意语序|寻找失物|ln50-14
5|0|I want/to be/a painter/when I/grow up.|我长大后想当油画家。|长大以后做什么，when 放在后|职业理想|ln50-15
5|0|My tree/is/taller/than/yours.|我的树比你的高。|用比较级加 than|两者比较|ln50-0
5|0|Did/your sister/feed/the birds/yesterday?|你姐姐昨天喂鸟了吗？|用 did 提问，动作还原|过去疑问|ln50-1
5|0|I/would/like/to play/a game.|我想玩游戏。|不定式跟在 would like 后|旅行计划|ln50-3
5|0|Our class/is/going to/share/books.|我们班打算分享书籍。|用 be going to 表示打算|学校计划|ln50-4
5|0|She/wants to/learn how/to play/chess.|她想学会怎么下国际象棋。|学会怎样做用 learn how to|学会本领|ln50-5
5|0|Did/they/cross/a bridge/last summer?|他们去年夏天过桥了吗？|听到旅行经历，想想过去时|旅行经历|ln50-6
5|1|Is/your boat/as fast/as/mine?|你的小船和我的一样快吗？|两个 as 中间放原级|同级比较|ln51-0
5|1|We/must/clean/the board/before lunch.|午饭前我们必须擦黑板。|必须做的动作放在 must 后面|动作顺序|ln51-1
5|1|How often/does/your family/bake/bread?|你家多久烤一次面包？|用 how often 问频率|询问频率|ln51-2
5|1|Who/taught you/how to/ride/a bike?|谁教你骑自行车的？|用 who 问教你的人|交流经验|ln51-3
5|1|We/both/took/a train/last year.|我们俩去年都坐火车了。|时间开头，动作使用过去式|过去动作|ln51-4
5|1|Do/you think/we should/clean/the beach?|你觉得我们应该清理海滩吗？|应该做的事放在 should 后面|建议做法|ln51-5
5|1|Our team/needs/to/invent/a game.|我们小组需要发明游戏。|主语之后用 need to|团队任务|ln51-6
5|1|They/did not/make/a video/last week.|上周他们没有制作视频。|否定式 did not 后用原形|过去否定|ln51-7
5|1|Do you/know/where/my grandpa/lives?|你知道我的爷爷住哪儿吗？|问句里面的问句用陈述语序|居住地点|ln51-8
5|1|Which/painting/on the table/is/yours?|桌上哪幅油画是你的？|先问是哪件，再说谁的|问归属|ln51-9
5|1|Could you/show/me/the way to/the music hall?|请给我指去音乐厅的路好吗？|先客气发问，再问路怎么走|询问路线|ln51-10
5|1|Why/not/walk to/the hotel/together?|为什么不一起走路去酒店呢？|用 why not 提建议|出行建议|ln51-11
5|1|How old/were you/when you/started playing/badminton?|你几岁开始打羽毛球的？|问开始时几岁，用过去式|年龄表达|ln51-12
5|1|How much/rice/do you/have/left?|你还剩下多少米饭？|剩余多少，用 left 表示剩下|数量表达|ln51-13
5|1|Is/the ring/under the chair/yours/or mine?|椅子下的戒指是你的还是我的？|描述位置后再问归属|物主代词|ln51-14
5|1|We/need/to be home/by/eight.|我们得在八点前到家。|说截止时间用 by|时间表达|ln51-15
5|1|Is/your scarf/as short/as/mine?|你的围巾和我的一样短吗？|两个 as 中间放原级|同级比较|ln51-0
5|1|We/must/write/a poem/before lunch.|午饭前我们必须写诗。|必须做的动作放在 must 后面|动作顺序|ln51-1
5|1|How often/does/your family/help/at home?|你家多久做一次家务？|用 how often 问频率|询问频率|ln51-2
5|1|Who/taught you/how to/read/maps?|谁教你看地图的？|用 who 问教你的人|交流经验|ln51-3
5|1|We/both/made/a snowman/last year.|我们俩去年都堆雪人了。|时间开头，动作使用过去式|过去动作|ln51-4
5|1|Do/you think/we should/sort/the trash?|你觉得我们应该分类垃圾吗？|应该做的事放在 should 后面|建议做法|ln51-5
5|1|Our team/needs/to/interview/a pilot.|我们小组需要采访飞行员。|主语之后用 need to|团队任务|ln51-6
5|1|They/did not/draw/a picture/last week.|上周他们没有画画。|否定式 did not 后用原形|过去否定|ln51-7
5|1|Do you/know/where/my best friend/lives?|你知道我的好朋友住哪儿吗？|问句里面的问句用陈述语序|居住地点|ln51-8
5|1|Which/textbook/on the table/is/yours?|桌上哪本课本是你的？|先问是哪件，再说谁的|问归属|ln51-9
5|1|Could you/show/me/the way to/the shop?|请给我指去商店的路好吗？|先客气发问，再问路怎么走|询问路线|ln51-10
5|1|Why/not/walk to/the garden/together?|为什么不一起走路去花园呢？|用 why not 提建议|出行建议|ln51-11
5|1|How old/were you/when you/started playing/tennis?|你几岁开始打网球的？|问开始时几岁，用过去式|年龄表达|ln51-12
5|1|How much/corn/do you/have/left?|你还剩下多少玉米？|剩余多少，用 left 表示剩下|数量表达|ln51-13
5|1|Is/the toy train/under the chair/yours/or mine?|椅子下的玩具火车是你的还是我的？|描述位置后再问归属|物主代词|ln51-14
5|1|We/need/to be home/by/half past six.|我们得在六点半前到家。|说截止时间用 by|时间表达|ln51-15
5|1|Is/your watch/as cheap/as/mine?|你的手表和我的一样便宜吗？|两个 as 中间放原级|同级比较|ln51-0
5|1|We/must/do/a puzzle/before lunch.|午饭前我们必须拼拼图。|必须做的动作放在 must 后面|动作顺序|ln51-1
5|1|How often/does/your family/set/the table?|你家多久摆一次餐具？|用 how often 问频率|询问频率|ln51-2
5|1|Who/taught you/how to/play/soccer?|谁教你踢足球的？|用 who 问教你的人|交流经验|ln51-3
5|1|We/both/visited/a farm/last year.|我们俩去年都参观农场了。|时间开头，动作使用过去式|过去动作|ln51-4
5|1|Do/you think/we should/use/less paper?|你觉得我们应该少用纸吗？|应该做的事放在 should 后面|建议做法|ln51-5
5|1|Our team/needs/to/solve/a problem.|我们小组需要解决问题。|主语之后用 need to|团队任务|ln51-6
5|1|They/did not/draw/a lion/last week.|上周他们没有画狮子。|否定式 did not 后用原形|过去否定|ln51-7
5|1|Do you/know/where/my uncle/lives?|你知道我的叔叔住哪儿吗？|问句里面的问句用陈述语序|居住地点|ln51-8
5|1|Which/guidebook/on the table/is/yours?|桌上哪本指南是你的？|先问是哪件，再说谁的|问归属|ln51-9
5|1|Could you/show/me/the way to/the post office?|请给我指去邮局的路好吗？|先客气发问，再问路怎么走|询问路线|ln51-10
5|1|Why/not/walk to/the post office/together?|为什么不一起走路去邮局呢？|用 why not 提建议|出行建议|ln51-11
5|1|How old/were you/when you/started playing/hockey?|你几岁开始打冰球的？|问开始时几岁，用过去式|年龄表达|ln51-12
5|1|How much/salad/do you/have/left?|你还剩下多少沙拉？|剩余多少，用 left 表示剩下|数量表达|ln51-13
5|1|Is/the toy boat/under the chair/yours/or mine?|椅子下的玩具船是你的还是我的？|描述位置后再问归属|物主代词|ln51-14
5|1|We/need/to be home/by/noon.|我们得在中午前到家。|说截止时间用 by|时间表达|ln51-15
5|1|Is/your tree/as tall/as/mine?|你的树和我的一样高吗？|两个 as 中间放原级|同级比较|ln51-0
5|1|We/must/make/a model/before lunch.|午饭前我们必须做模型。|必须做的动作放在 must 后面|动作顺序|ln51-1
5|1|How often/does/your family/feed/the dog?|你家多久喂一次狗？|用 how often 问频率|询问频率|ln51-2
5|1|Who/taught you/how to/play/tennis?|谁教你打网球的？|用 who 问教你的人|交流经验|ln51-3
5|1|We/both/sailed/a boat/last year.|我们俩去年都驾驶帆船了。|时间开头，动作使用过去式|过去动作|ln51-4
5|1|Do/you think/we should/repair/bikes?|你觉得我们应该修理自行车吗？|应该做的事放在 should 后面|建议做法|ln51-5
5|1|Our team/needs/to/design/a robot.|我们小组需要设计机器人。|主语之后用 need to|团队任务|ln51-6
5|1|They/did not/design/a robot/last week.|上周他们没有设计机器人。|否定式 did not 后用原形|过去否定|ln51-7
5|1|Do you/know/where/my brother/lives?|你知道我的哥哥住哪儿吗？|问句里面的问句用陈述语序|居住地点|ln51-8
5|1|Which/ticket/on the table/is/yours?|桌上哪张票是你的？|先问是哪件，再说谁的|问归属|ln51-9
5|1|Could you/show/me/the way to/the museum?|请给我指去博物馆的路好吗？|先客气发问，再问路怎么走|询问路线|ln51-10
5|1|Why/not/walk to/the market/together?|为什么不一起走路去市场呢？|用 why not 提建议|出行建议|ln51-11
5|1|How old/were you/when you/started playing/volleyball?|你几岁开始打排球的？|问开始时几岁，用过去式|年龄表达|ln51-12
5|1|How much/bread/do you/have/left?|你还剩下多少面包？|剩余多少，用 left 表示剩下|数量表达|ln51-13
5|1|Is/the bowl/under the chair/yours/or mine?|椅子下的碗是你的还是我的？|描述位置后再问归属|物主代词|ln51-14
5|1|We/need/to be home/by/six.|我们得在六点前到家。|说截止时间用 by|时间表达|ln51-15
5|1|Is/your backpack/as heavy/as/mine?|你的背包和我的一样重吗？|两个 as 中间放原级|同级比较|ln51-0
5|1|We/must/finish/the story/before lunch.|午饭前我们必须写完故事。|必须做的动作放在 must 后面|动作顺序|ln51-1
5|1|How often/does/your family/walk/the dog?|你家多久遛一次狗？|用 how often 问频率|询问频率|ln51-2
5|1|Who/taught you/how to/sing/songs?|谁教你唱歌的？|用 who 问教你的人|交流经验|ln51-3
5|1|We/both/went/camping/last year.|我们俩去年都去露营了。|时间开头，动作使用过去式|过去动作|ln51-4
5|1|Do/you think/we should/recycle/bottles?|你觉得我们应该回收瓶子吗？|应该做的事放在 should 后面|建议做法|ln51-5
5|1|Our team/needs/to/make/a video.|我们小组需要制作视频。|主语之后用 need to|团队任务|ln51-6
5|1|They/did not/make/a model/last week.|上周他们没有做模型。|否定式 did not 后用原形|过去否定|ln51-7
5|1|Do you/know/where/my classmate/lives?|你知道我的同学住哪儿吗？|问句里面的问句用陈述语序|居住地点|ln51-8
5|1|Which/comic book/on the table/is/yours?|桌上哪本漫画书是你的？|先问是哪件，再说谁的|问归属|ln51-9
5|1|Could you/show/me/the way to/the playground?|请给我指去操场的路好吗？|先客气发问，再问路怎么走|询问路线|ln51-10
5|1|Why/not/walk to/the harbor/together?|为什么不一起走路去海港呢？|用 why not 提建议|出行建议|ln51-11
5|1|How old/were you/when you/started playing/soccer?|你几岁开始踢足球的？|问开始时几岁，用过去式|年龄表达|ln51-12
5|1|How much/water/do you/have/left?|你还剩下多少水？|剩余多少，用 left 表示剩下|数量表达|ln51-13
5|1|Is/the button/under the chair/yours/or mine?|椅子下的纽扣是你的还是我的？|描述位置后再问归属|物主代词|ln51-14
5|1|We/need/to be home/by/seven.|我们得在七点前到家。|说截止时间用 by|时间表达|ln51-15
5|1|Is/your book/as thick/as/mine?|你的书和我的一样厚吗？|两个 as 中间放原级|同级比较|ln51-0
5|1|We/must/learn/a song/before lunch.|午饭前我们必须学唱歌。|必须做的动作放在 must 后面|动作顺序|ln51-1
5|1|How often/does/your family/water/the plants?|你家多久给植物浇一次水？|用 how often 问频率|询问频率|ln51-2
5|1|Who/taught you/how to/write/stories?|谁教你写故事的？|用 who 问教你的人|交流经验|ln51-3
5|1|We/both/watched/the sunset/last year.|我们俩去年都看日落了。|时间开头，动作使用过去式|过去动作|ln51-4
5|1|Do/you think/we should/study/insects?|你觉得我们应该研究昆虫吗？|应该做的事放在 should 后面|建议做法|ln51-5
5|1|Our team/needs/to/join/a team.|我们小组需要加入队伍。|主语之后用 need to|团队任务|ln51-6
5|1|They/did not/draw/a plan/last week.|上周他们没有画设计图。|否定式 did not 后用原形|过去否定|ln51-7
5|1|Do you/know/where/my dad/lives?|你知道我的爸爸住哪儿吗？|问句里面的问句用陈述语序|居住地点|ln51-8
5|1|Which/model/on the table/is/yours?|桌上哪个模型是你的？|先问是哪件，再说谁的|问归属|ln51-9
5|1|Could you/show/me/the way to/the restaurant?|请给我指去餐馆的路好吗？|先客气发问，再问路怎么走|询问路线|ln51-10
5|1|Why/not/walk to/the station/together?|为什么不一起走路去车站呢？|用 why not 提建议|出行建议|ln51-11
5|1|How old/were you/when you/started playing/chess?|你几岁开始下国际象棋的？|问开始时几岁，用过去式|年龄表达|ln51-12
5|1|How much/milk/do you/have/left?|你还剩下多少牛奶？|剩余多少，用 left 表示剩下|数量表达|ln51-13
5|1|Is/the bottle/under the chair/yours/or mine?|椅子下的瓶子是你的还是我的？|描述位置后再问归属|物主代词|ln51-14
5|1|We/need/to be home/by/nine.|我们得在九点前到家。|说截止时间用 by|时间表达|ln51-15
5|1|Is/your room/as big/as/mine?|你的房间和我的一样大吗？|两个 as 中间放原级|同级比较|ln51-0
5|1|We/must/speak/Chinese/before lunch.|午饭前我们必须说中文。|必须做的动作放在 must 后面|动作顺序|ln51-1
5|1|How often/does/your family/feed/the birds?|你家多久喂一次鸟？|用 how often 问频率|询问频率|ln51-2
5|1|Who/taught you/how to/speak/English?|谁教你说英语的？|用 who 问教你的人|交流经验|ln51-3
5|1|We/both/slept/in a tent/last year.|我们俩去年都在帐篷里过夜了。|时间开头，动作使用过去式|过去动作|ln51-4
5|1|Do/you think/we should/save/energy?|你觉得我们应该节约能源吗？|应该做的事放在 should 后面|建议做法|ln51-5
5|1|Our team/needs/to/draw/a plan.|我们小组需要画设计图。|主语之后用 need to|团队任务|ln51-6
5|1|They/did not/open/the book/last week.|上周他们没有打开书。|否定式 did not 后用原形|过去否定|ln51-7
5|1|Do you/know/where/my friend/lives?|你知道我的朋友住哪儿吗？|问句里面的问句用陈述语序|居住地点|ln51-8
5|1|Which/report/on the table/is/yours?|桌上哪份报告是你的？|先问是哪件，再说谁的|问归属|ln51-9
5|1|Could you/show/me/the way to/the bookstore?|请给我指去书店的路好吗？|先客气发问，再问路怎么走|询问路线|ln51-10
5|1|Why/not/walk to/the stadium/together?|为什么不一起走路去体育场呢？|用 why not 提建议|出行建议|ln51-11
5|1|How old/were you/when you/started playing/baseball?|你几岁开始打棒球的？|问开始时几岁，用过去式|年龄表达|ln51-12
5|1|How much/chocolate/do you/have/left?|你还剩下多少巧克力？|剩余多少，用 left 表示剩下|数量表达|ln51-13
5|1|Is/the balloon/under the chair/yours/or mine?|椅子下的气球是你的还是我的？|描述位置后再问归属|物主代词|ln51-14
5|1|We/need/to be home/by/eight fifteen.|我们得在八点十五分前到家。|说截止时间用 by|时间表达|ln51-15
5|1|Is/your camera/as new/as/mine?|你的相机和我的一样新吗？|两个 as 中间放原级|同级比较|ln51-0
5|1|We/must/draw/a picture/before lunch.|午饭前我们必须画画。|必须做的动作放在 must 后面|动作顺序|ln51-1
5|1|How often/does/your family/fold/the clothes?|你家多久叠一次衣服？|用 how often 问频率|询问频率|ln51-2
5|1|Who/taught you/how to/fly/a kite?|谁教你放风筝的？|用 who 问教你的人|交流经验|ln51-3
5|1|We/both/crossed/a bridge/last year.|我们俩去年都过桥了。|时间开头，动作使用过去式|过去动作|ln51-4
5|1|Do/you think/we should/save/water?|你觉得我们应该节约用水吗？|应该做的事放在 should 后面|建议做法|ln51-5
5|1|Our team/needs/to/give/a speech.|我们小组需要发表演讲。|主语之后用 need to|团队任务|ln51-6
5|1|They/did not/ask/a question/last week.|上周他们没有提问。|否定式 did not 后用原形|过去否定|ln51-7
5|1|Do you/know/where/my sister/lives?|你知道我的姐姐住哪儿吗？|问句里面的问句用陈述语序|居住地点|ln51-8
5|1|Which/newspaper/on the table/is/yours?|桌上哪份报纸是你的？|先问是哪件，再说谁的|问归属|ln51-9
5|1|Could you/show/me/the way to/the station?|请给我指去车站的路好吗？|先客气发问，再问路怎么走|询问路线|ln51-10
5|1|Why/not/walk to/the farm/together?|为什么不一起走路去农场呢？|用 why not 提建议|出行建议|ln51-11
5|1|How old/were you/when you/started playing/football?|你几岁开始打橄榄球的？|问开始时几岁，用过去式|年龄表达|ln51-12
5|1|How much/pork/do you/have/left?|你还剩下多少猪肉？|剩余多少，用 left 表示剩下|数量表达|ln51-13
5|1|Is/the toy car/under the chair/yours/or mine?|椅子下的玩具车是你的还是我的？|描述位置后再问归属|物主代词|ln51-14
5|1|We/need/to be home/by/half past nine.|我们得在九点半前到家。|说截止时间用 by|时间表达|ln51-15
5|1|Is/your notebook/as thin/as/mine?|你的笔记本和我的一样薄吗？|两个 as 中间放原级|同级比较|ln51-0
5|1|We/must/answer/the question/before lunch.|午饭前我们必须回答问题。|必须做的动作放在 must 后面|动作顺序|ln51-1
5|1|How often/does/your family/wash/the car?|你家多久洗一次车？|用 how often 问频率|询问频率|ln51-2
5|1|Who/taught you/how to/do/magic?|谁教你变魔术的？|用 who 问教你的人|交流经验|ln51-3
5|1|We/both/visited/an island/last year.|我们俩去年都游览海岛了。|时间开头，动作使用过去式|过去动作|ln51-4
5|1|Do/you think/we should/protect/animals?|你觉得我们应该保护动物吗？|应该做的事放在 should 后面|建议做法|ln51-5
5|1|Our team/needs/to/visit/a museum.|我们小组需要参观博物馆。|主语之后用 need to|团队任务|ln51-6
5|1|They/did not/write/a poem/last week.|上周他们没有写诗。|否定式 did not 后用原形|过去否定|ln51-7
5|1|Do you/know/where/my teacher/lives?|你知道我的老师住哪儿吗？|问句里面的问句用陈述语序|居住地点|ln51-8
5|1|Which/poster/on the table/is/yours?|桌上哪张海报是你的？|先问是哪件，再说谁的|问归属|ln51-9
5|1|Could you/show/me/the way to/the beach?|请给我指去海滩的路好吗？|先客气发问，再问路怎么走|询问路线|ln51-10
5|1|Why/not/walk to/the zoo/together?|为什么不一起走路去动物园呢？|用 why not 提建议|出行建议|ln51-11
5|1|How old/were you/when you/started playing/table tennis?|你几岁开始打乒乓球的？|问开始时几岁，用过去式|年龄表达|ln51-12
5|1|How much/ice cream/do you/have/left?|你还剩下多少冰淇淋？|剩余多少，用 left 表示剩下|数量表达|ln51-13
5|1|Is/the camera/under the chair/yours/or mine?|椅子下的相机是你的还是我的？|描述位置后再问归属|物主代词|ln51-14
5|1|We/need/to be home/by/ten.|我们得在十点前到家。|说截止时间用 by|时间表达|ln51-15
5|1|Is/your box/as small/as/mine?|你的盒子和我的一样小吗？|两个 as 中间放原级|同级比较|ln51-0
5|1|We/must/ask/a question/before lunch.|午饭前我们必须提问。|必须做的动作放在 must 后面|动作顺序|ln51-1
5|1|How often/does/your family/sweep/the floor?|你家多久扫一次地？|用 how often 问频率|询问频率|ln51-2
5|1|Who/taught you/how to/play/the drums?|谁教你打鼓的？|用 who 问教你的人|交流经验|ln51-3
5|1|We/both/climbed/a hill/last year.|我们俩去年都爬山了。|时间开头，动作使用过去式|过去动作|ln51-4
5|1|Do/you think/we should/watch/birds?|你觉得我们应该观察鸟类吗？|应该做的事放在 should 后面|建议做法|ln51-5
5|1|Our team/needs/to/build/a bridge.|我们小组需要建桥。|主语之后用 need to|团队任务|ln51-6
5|1|They/did not/interview/a pilot/last week.|上周他们没有采访飞行员。|否定式 did not 后用原形|过去否定|ln51-7
5|1|Do you/know/where/my grandma/lives?|你知道我的奶奶住哪儿吗？|问句里面的问句用陈述语序|居住地点|ln51-8
5|1|Which/postcard/on the table/is/yours?|桌上哪张明信片是你的？|先问是哪件，再说谁的|问归属|ln51-9
5|1|Could you/show/me/the way to/the hospital?|请给我指去医院的路好吗？|先客气发问，再问路怎么走|询问路线|ln51-10
5|1|Why/not/walk to/the supermarket/together?|为什么不一起走路去超市呢？|用 why not 提建议|出行建议|ln51-11
5|1|How old/were you/when you/started playing/basketball?|你几岁开始打篮球的？|问开始时几岁，用过去式|年龄表达|ln51-12
5|1|How much/soup/do you/have/left?|你还剩下多少汤？|剩余多少，用 left 表示剩下|数量表达|ln51-13
5|1|Is/the puppet/under the chair/yours/or mine?|椅子下的手偶是你的还是我的？|描述位置后再问归属|物主代词|ln51-14
5|1|We/need/to be home/by/six thirty.|我们得在六点三十分前到家。|说截止时间用 by|时间表达|ln51-15
5|1|Is/your pencil/as long/as/mine?|你的铅笔和我的一样长吗？|两个 as 中间放原级|同级比较|ln51-0
5|1|We/must/write/a letter/before lunch.|午饭前我们必须写信。|必须做的动作放在 must 后面|动作顺序|ln51-1
5|1|How often/does/your family/wash/the dishes?|你家多久洗一次碗？|用 how often 问频率|询问频率|ln51-2
5|1|Who/taught you/how to/tell/stories?|谁教你讲故事的？|用 who 问教你的人|交流经验|ln51-3
5|1|We/both/rode/a horse/last year.|我们俩去年都骑马了。|时间开头，动作使用过去式|过去动作|ln51-4
5|2|Which/is/the fastest/train/of all?|哪列火车是最快的？|最高级前用 the|最高级|ln52-0
5|2|You/can/raise your hand/if/you are ready.|如果你准备好，你可以举手。|如果怎样就怎样，用 if 连接|条件句|ln52-1
5|2|We/went outside/after/cleaning/the board.|擦黑板后我们去了外面。|after 后接动词的 ing 形式|动作顺序|ln52-2
5|2|We/are/thinking about/repairing/bikes.|我们正在考虑修理自行车。|考虑做某事用 think about|建议做法|ln52-3
5|2|I/hope/to take/a train/next year.|我希望明年能坐火车。|希望做某事用 hope to|讲愿望|ln52-4
5|2|When/did/your friend/do/a puzzle?|你的朋友什么时候拼拼图的？|用 when 提问并用 did|过去问句|ln52-5
5|2|Mom/asked me/to/sweep/the floor.|妈妈让我扫地。|叫某人做某事用 ask 加人加 to|家庭分工|ln52-6
5|2|I/could not/fly/a kite/at age five.|我五岁时不会放风筝。|过去不会用 could not|过去经历|ln52-7
5|2|I/am/younger/than/my grandpa.|我比我的爷爷年纪小。|比较两者时用 than|人物比较|ln52-8
5|2|Your sticker/is/different/from/mine.|你的贴纸和我的不一样。|不同用 different from|物品比较|ln52-9
5|2|Can you/tell me/where/the garden/is?|你能告诉我花园在哪儿吗？|想知道的问题用陈述语序|问路|ln52-10
5|2|The invitation/cost/more than/ten/dollars.|这张邀请函花了十多美元。|用 more than 说超过多少|物品价格|ln52-11
5|2|What kind/of food/do/spiders/eat?|蜘蛛吃哪种食物？|什么种类放在开头|动物提问|ln52-12
5|2|There/was not/much/tea/left.|没剩多少茶了。|不可数名词用 much|过去数量|ln52-13
5|2|What/do you/think of/your art/teacher?|你觉得你的美术老师怎么样？|问看法用 think of|表达看法|ln52-14
5|2|She/hopes/to/become/an engineer.|她希望成为一名工程师。|希望成为用 hope to become|职业理想|ln52-15
5|2|Which/is/the brightest/star/of all?|哪颗星星是最亮的？|最高级前用 the|最高级|ln52-0
5|2|You/can/wear a hat/if/it is sunny.|如果天气晴朗，你可以戴顶帽子。|如果怎样就怎样，用 if 连接|条件句|ln52-1
5|2|We/went outside/after/making/a model.|做模型后我们去了外面。|after 后接动词的 ing 形式|动作顺序|ln52-2
5|2|We/are/thinking about/cleaning/the beach.|我们正在考虑清理海滩。|考虑做某事用 think about|建议做法|ln52-3
5|2|I/hope/to draw/a plan/next year.|我希望明年能画设计图。|希望做某事用 hope to|讲愿望|ln52-4
5|2|When/did/your friend/build/a boat?|你的朋友什么时候造船的？|用 when 提问并用 did|过去问句|ln52-5
5|2|Mom/asked me/to/help/at home.|妈妈让我做家务。|叫某人做某事用 ask 加人加 to|家庭分工|ln52-6
5|2|I/could not/write/stories/at age five.|我五岁时不会写故事。|过去不会用 could not|过去经历|ln52-7
5|2|I/am/younger/than/my mom.|我比我的妈妈年纪小。|比较两者时用 than|人物比较|ln52-8
5|2|Your shoe/is/different/from/mine.|你的鞋和我的不一样。|不同用 different from|物品比较|ln52-9
5|2|Can you/tell me/where/the cinema/is?|你能告诉我电影院在哪儿吗？|想知道的问题用陈述语序|问路|ln52-10
5|2|The poster/cost/more than/ten/dollars.|这张海报花了十多美元。|用 more than 说超过多少|物品价格|ln52-11
5|2|What kind/of food/do/bees/eat?|蜜蜂吃哪种食物？|什么种类放在开头|动物提问|ln52-12
5|2|There/was not/much/water/left.|没剩多少水了。|不可数名词用 much|过去数量|ln52-13
5|2|What/do you/think of/your biology/teacher?|你觉得你的生物老师怎么样？|问看法用 think of|表达看法|ln52-14
5|2|She/hopes/to/become/a runner.|她希望成为一名跑步选手。|希望成为用 hope to become|职业理想|ln52-15
5|2|Which/is/the smallest/house/of all?|哪栋房子是最小的？|最高级前用 the|最高级|ln52-0
5|2|You/can/wear a coat/if/you feel cold.|如果你冷，你可以穿件大衣。|如果怎样就怎样，用 if 连接|条件句|ln52-1
5|2|We/went outside/after/writing/a letter.|写信后我们去了外面。|after 后接动词的 ing 形式|动作顺序|ln52-2
5|2|We/are/thinking about/picking/up litter.|我们正在考虑捡垃圾。|考虑做某事用 think about|建议做法|ln52-3
5|2|I/hope/to finish/a project/next year.|我希望明年能完成项目。|希望做某事用 hope to|讲愿望|ln52-4
5|2|When/did/your friend/choose/a book?|你的朋友什么时候选书的？|用 when 提问并用 did|过去问句|ln52-5
5|2|Mom/asked me/to/cook/dinner.|妈妈让我做晚饭。|叫某人做某事用 ask 加人加 to|家庭分工|ln52-6
5|2|I/could not/play/tennis/at age five.|我五岁时不会打网球。|过去不会用 could not|过去经历|ln52-7
5|2|I/am/younger/than/my uncle.|我比我的叔叔年纪小。|比较两者时用 than|人物比较|ln52-8
5|2|Your shirt/is/different/from/mine.|你的衬衣和我的不一样。|不同用 different from|物品比较|ln52-9
5|2|Can you/tell me/where/the stadium/is?|你能告诉我体育场在哪儿吗？|想知道的问题用陈述语序|问路|ln52-10
5|2|The dictionary/cost/more than/ten/dollars.|这本词典花了十多美元。|用 more than 说超过多少|物品价格|ln52-11
5|2|What kind/of food/do/ants/eat?|蚂蚁吃哪种食物？|什么种类放在开头|动物提问|ln52-12
5|2|There/was not/much/beef/left.|没剩多少牛肉了。|不可数名词用 much|过去数量|ln52-13
5|2|What/do you/think of/your Spanish/teacher?|你觉得你的西班牙语老师怎么样？|问看法用 think of|表达看法|ln52-14
5|2|She/hopes/to/become/a scientist.|她希望成为一名科学家。|希望成为用 hope to become|职业理想|ln52-15
5|2|Which/is/the quietest/room/of all?|哪间房间是最安静的？|最高级前用 the|最高级|ln52-0
5|2|You/can/make a snowman/if/it snows.|如果下雪，你可以堆雪人。|如果怎样就怎样，用 if 连接|条件句|ln52-1
5|2|We/went outside/after/asking/a question.|提问后我们去了外面。|after 后接动词的 ing 形式|动作顺序|ln52-2
5|2|We/are/thinking about/growing/flowers.|我们正在考虑种花。|考虑做某事用 think about|建议做法|ln52-3
5|2|I/hope/to swim/in the sea/next year.|我希望明年能在海里游泳。|希望做某事用 hope to|讲愿望|ln52-4
5|2|When/did/your friend/finish/the story?|你的朋友什么时候写完故事的？|用 when 提问并用 did|过去问句|ln52-5
5|2|Mom/asked me/to/fold/the clothes.|妈妈让我叠衣服。|叫某人做某事用 ask 加人加 to|家庭分工|ln52-6
5|2|I/could not/ride/a bike/at age five.|我五岁时不会骑自行车。|过去不会用 could not|过去经历|ln52-7
5|2|I/am/younger/than/my aunt.|我比我的阿姨年纪小。|比较两者时用 than|人物比较|ln52-8
5|2|Your dress/is/different/from/mine.|你的连衣裙和我的不一样。|不同用 different from|物品比较|ln52-9
5|2|Can you/tell me/where/the farm/is?|你能告诉我农场在哪儿吗？|想知道的问题用陈述语序|问路|ln52-10
5|2|The postcard/cost/more than/ten/dollars.|这张明信片花了十多美元。|用 more than 说超过多少|物品价格|ln52-11
5|2|What kind/of food/do/otters/eat?|水獭吃哪种食物？|什么种类放在开头|动物提问|ln52-12
5|2|There/was not/much/bread/left.|没剩多少面包了。|不可数名词用 much|过去数量|ln52-13
5|2|What/do you/think of/your French/teacher?|你觉得你的法语老师怎么样？|问看法用 think of|表达看法|ln52-14
5|2|She/hopes/to/become/a photographer.|她希望成为一名摄影师。|希望成为用 hope to become|职业理想|ln52-15
5|2|Which/is/the deepest/lake/of all?|哪个湖是最深的？|最高级前用 the|最高级|ln52-0
5|2|You/can/eat an apple/if/you are hungry.|如果你饿，你可以吃个苹果。|如果怎样就怎样，用 if 连接|条件句|ln52-1
5|2|We/went outside/after/answering/the question.|回答问题后我们去了外面。|after 后接动词的 ing 形式|动作顺序|ln52-2
5|2|We/are/thinking about/planting/a tree.|我们正在考虑种树。|考虑做某事用 think about|建议做法|ln52-3
5|2|I/hope/to join/a team/next year.|我希望明年能加入队伍。|希望做某事用 hope to|讲愿望|ln52-4
5|2|When/did/your friend/draw/a picture?|你的朋友什么时候画画的？|用 when 提问并用 did|过去问句|ln52-5
5|2|Mom/asked me/to/take/out the trash.|妈妈让我倒垃圾。|叫某人做某事用 ask 加人加 to|家庭分工|ln52-6
5|2|I/could not/tell/stories/at age five.|我五岁时不会讲故事。|过去不会用 could not|过去经历|ln52-7
5|2|I/am/younger/than/my sister.|我比我的姐姐年纪小。|比较两者时用 than|人物比较|ln52-8
5|2|Your shoe box/is/different/from/mine.|你的鞋盒和我的不一样。|不同用 different from|物品比较|ln52-9
5|2|Can you/tell me/where/the beach/is?|你能告诉我海滩在哪儿吗？|想知道的问题用陈述语序|问路|ln52-10
5|2|The model/cost/more than/ten/dollars.|这个模型花了十多美元。|用 more than 说超过多少|物品价格|ln52-11
5|2|What kind/of food/do/worms/eat?|虫子吃哪种食物？|什么种类放在开头|动物提问|ln52-12
5|2|There/was not/much/yogurt/left.|没剩多少酸奶了。|不可数名词用 much|过去数量|ln52-13
5|2|What/do you/think of/your music/teacher?|你觉得你的音乐老师怎么样？|问看法用 think of|表达看法|ln52-14
5|2|She/hopes/to/become/a designer.|她希望成为一名设计师。|希望成为用 hope to become|职业理想|ln52-15
5|2|Which/is/the oldest/temple/of all?|哪座寺庙是最古老的？|最高级前用 the|最高级|ln52-0
5|2|You/can/turn on a light/if/it gets dark.|如果天黑，你可以开灯。|如果怎样就怎样，用 if 连接|条件句|ln52-1
5|2|We/went outside/after/finishing/the story.|写完故事后我们去了外面。|after 后接动词的 ing 形式|动作顺序|ln52-2
5|2|We/are/thinking about/collecting/rainwater.|我们正在考虑收集雨水。|考虑做某事用 think about|建议做法|ln52-3
5|2|I/hope/to give/a speech/next year.|我希望明年能发表演讲。|希望做某事用 hope to|讲愿望|ln52-4
5|2|When/did/your friend/answer/the question?|你的朋友什么时候回答问题的？|用 when 提问并用 did|过去问句|ln52-5
5|2|Mom/asked me/to/clean/the windows.|妈妈让我擦窗户。|叫某人做某事用 ask 加人加 to|家庭分工|ln52-6
5|2|I/could not/play/chess/at age five.|我五岁时不会下国际象棋。|过去不会用 could not|过去经历|ln52-7
5|2|I/am/younger/than/my grandma.|我比我的奶奶年纪小。|比较两者时用 than|人物比较|ln52-8
5|2|Your glove/is/different/from/mine.|你的手套和我的不一样。|不同用 different from|物品比较|ln52-9
5|2|Can you/tell me/where/the zoo/is?|你能告诉我动物园在哪儿吗？|想知道的问题用陈述语序|问路|ln52-10
5|2|The ticket/cost/more than/ten/dollars.|这张票花了十多美元。|用 more than 说超过多少|物品价格|ln52-11
5|2|What kind/of food/do/seals/eat?|海豹吃哪种食物？|什么种类放在开头|动物提问|ln52-12
5|2|There/was not/much/fish/left.|没剩多少鱼肉了。|不可数名词用 much|过去数量|ln52-13
5|2|What/do you/think of/your science/teacher?|你觉得你的科学老师怎么样？|问看法用 think of|表达看法|ln52-14
5|2|She/hopes/to/become/a musician.|她希望成为一名音乐家。|希望成为用 hope to become|职业理想|ln52-15
5|2|Which/is/the shortest/road/of all?|哪条路是最短的？|最高级前用 the|最高级|ln52-0
5|2|You/can/tell me/if/you finish.|如果你完成，你可以告诉我。|如果怎样就怎样，用 if 连接|条件句|ln52-1
5|2|We/went outside/after/speaking/Chinese.|说中文后我们去了外面。|after 后接动词的 ing 形式|动作顺序|ln52-2
5|2|We/are/thinking about/protecting/animals.|我们正在考虑保护动物。|考虑做某事用 think about|建议做法|ln52-3
5|2|I/hope/to lead/a group/next year.|我希望明年能带领小组。|希望做某事用 hope to|讲愿望|ln52-4
5|2|When/did/your friend/interview/a pilot?|你的朋友什么时候采访飞行员的？|用 when 提问并用 did|过去问句|ln52-5
5|2|Mom/asked me/to/make/lunch.|妈妈让我做午饭。|叫某人做某事用 ask 加人加 to|家庭分工|ln52-6
5|2|I/could not/read/maps/at age five.|我五岁时不会看地图。|过去不会用 could not|过去经历|ln52-7
5|2|I/am/younger/than/my dad.|我比我的爸爸年纪小。|比较两者时用 than|人物比较|ln52-8
5|2|Your crayon/is/different/from/mine.|你的蜡笔和我的不一样。|不同用 different from|物品比较|ln52-9
5|2|Can you/tell me/where/the market/is?|你能告诉我市场在哪儿吗？|想知道的问题用陈述语序|问路|ln52-10
5|2|The calendar/cost/more than/ten/dollars.|这本日历花了十多美元。|用 more than 说超过多少|物品价格|ln52-11
5|2|What kind/of food/do/squirrels/eat?|松鼠吃哪种食物？|什么种类放在开头|动物提问|ln52-12
5|2|There/was not/much/salad/left.|没剩多少沙拉了。|不可数名词用 much|过去数量|ln52-13
5|2|What/do you/think of/your English/teacher?|你觉得你的英语老师怎么样？|问看法用 think of|表达看法|ln52-14
5|2|She/hopes/to/become/a painter.|她希望成为一名油画家。|希望成为用 hope to become|职业理想|ln52-15
5|2|Which/is/the warmest/day/of all?|哪个日子是最暖和的？|最高级前用 the|最高级|ln52-0
5|2|You/can/drink water/if/you are thirsty.|如果你渴，你可以喝水。|如果怎样就怎样，用 if 连接|条件句|ln52-1
5|2|We/went outside/after/painting/a picture.|画画后我们去了外面。|after 后接动词的 ing 形式|动作顺序|ln52-2
5|2|We/are/thinking about/studying/insects.|我们正在考虑研究昆虫。|考虑做某事用 think about|建议做法|ln52-3
5|2|I/hope/to sail/a boat/next year.|我希望明年能驾驶帆船。|希望做某事用 hope to|讲愿望|ln52-4
5|2|When/did/your friend/lead/a group?|你的朋友什么时候带领小组的？|用 when 提问并用 did|过去问句|ln52-5
5|2|Mom/asked me/to/set/the table.|妈妈让我摆餐具。|叫某人做某事用 ask 加人加 to|家庭分工|ln52-6
5|2|I/could not/play/soccer/at age five.|我五岁时不会踢足球。|过去不会用 could not|过去经历|ln52-7
5|2|I/am/younger/than/my teacher.|我比我的老师年纪小。|比较两者时用 than|人物比较|ln52-8
5|2|Your jacket/is/different/from/mine.|你的夹克和我的不一样。|不同用 different from|物品比较|ln52-9
5|2|Can you/tell me/where/the theater/is?|你能告诉我剧院在哪儿吗？|想知道的问题用陈述语序|问路|ln52-10
5|2|The report/cost/more than/ten/dollars.|这份报告花了十多美元。|用 more than 说超过多少|物品价格|ln52-11
5|2|What kind/of food/do/zebras/eat?|斑马吃哪种食物？|什么种类放在开头|动物提问|ln52-12
5|2|There/was not/much/juice/left.|没剩多少果汁了。|不可数名词用 much|过去数量|ln52-13
5|2|What/do you/think of/your Chinese/teacher?|你觉得你的语文老师怎么样？|问看法用 think of|表达看法|ln52-14
5|2|She/hopes/to/become/a sailor.|她希望成为一名水手。|希望成为用 hope to become|职业理想|ln52-15
5|2|Which/is/the heaviest/pumpkin/of all?|哪个南瓜是最重的？|最高级前用 the|最高级|ln52-0
5|2|You/can/visit us/if/you have time.|如果你有空，你可以来看看我们。|如果怎样就怎样，用 if 连接|条件句|ln52-1
5|2|We/went outside/after/helping/a friend.|帮助朋友后我们去了外面。|after 后接动词的 ing 形式|动作顺序|ln52-2
5|2|We/are/thinking about/recycling/bottles.|我们正在考虑回收瓶子。|考虑做某事用 think about|建议做法|ln52-3
5|2|I/hope/to watch/the sunset/next year.|我希望明年能看日落。|希望做某事用 hope to|讲愿望|ln52-4
5|2|When/did/your friend/solve/a problem?|你的朋友什么时候解决问题的？|用 when 提问并用 did|过去问句|ln52-5
5|2|Mom/asked me/to/feed/the birds.|妈妈让我喂鸟。|叫某人做某事用 ask 加人加 to|家庭分工|ln52-6
5|2|I/could not/play/the drums/at age five.|我五岁时不会打鼓。|过去不会用 could not|过去经历|ln52-7
5|2|I/am/younger/than/my brother.|我比我的哥哥年纪小。|比较两者时用 than|人物比较|ln52-8
5|2|Your scarf/is/different/from/mine.|你的围巾和我的不一样。|不同用 different from|物品比较|ln52-9
5|2|Can you/tell me/where/the music hall/is?|你能告诉我音乐厅在哪儿吗？|想知道的问题用陈述语序|问路|ln52-10
5|2|The textbook/cost/more than/ten/dollars.|这本课本花了十多美元。|用 more than 说超过多少|物品价格|ln52-11
5|2|What kind/of food/do/pandas/eat?|熊猫吃哪种食物？|什么种类放在开头|动物提问|ln52-12
5|2|There/was not/much/corn/left.|没剩多少玉米了。|不可数名词用 much|过去数量|ln52-13
5|2|What/do you/think of/your math/teacher?|你觉得你的数学老师怎么样？|问看法用 think of|表达看法|ln52-14
5|2|She/hopes/to/become/a firefighter.|她希望成为一名消防员。|希望成为用 hope to become|职业理想|ln52-15
5|2|Which/is/the busiest/station/of all?|哪座车站是最繁忙的？|最高级前用 the|最高级|ln52-0
5|2|You/can/take a break/if/you feel tired.|如果你累，你可以休息一下。|如果怎样就怎样，用 if 连接|条件句|ln52-1
5|2|We/are/thinking about/sorting/the trash.|我们正在考虑分类垃圾。|考虑做某事用 think about|建议做法|ln52-3
5|2|I/hope/to interview/a pilot/next year.|我希望明年能采访飞行员。|希望做某事用 hope to|讲愿望|ln52-4
5|2|When/did/your friend/clean/the board?|你的朋友什么时候擦黑板的？|用 when 提问并用 did|过去问句|ln52-5
5|2|Mom/asked me/to/feed/the dog.|妈妈让我喂狗。|叫某人做某事用 ask 加人加 to|家庭分工|ln52-6
5|2|I/could not/draw/cats/at age five.|我五岁时不会画猫。|过去不会用 could not|过去经历|ln52-7
5|2|Your eraser/is/different/from/mine.|你的橡皮和我的不一样。|不同用 different from|物品比较|ln52-9
5|2|Can you/tell me/where/the station/is?|你能告诉我车站在哪儿吗？|想知道的问题用陈述语序|问路|ln52-10
5|2|The magazine/cost/more than/ten/dollars.|这本杂志花了十多美元。|用 more than 说超过多少|物品价格|ln52-11
5|2|What kind/of food/do/eagles/eat?|鹰吃哪种食物？|什么种类放在开头|动物提问|ln52-12
5|2|There/was not/much/butter/left.|没剩多少黄油了。|不可数名词用 much|过去数量|ln52-13
5|2|What/do you/think of/your geography/teacher?|你觉得你的地理老师怎么样？|问看法用 think of|表达看法|ln52-14
5|2|She/hopes/to/become/a coach.|她希望成为一名教练。|希望成为用 hope to become|职业理想|ln52-15
5|2|Which/is/the newest/hotel/of all?|哪家酒店是最新的？|最高级前用 the|最高级|ln52-0
5|2|You/can/ask for help/if/you are lost.|如果你迷路，你可以求助。|如果怎样就怎样，用 if 连接|条件句|ln52-1
5|2|We/went outside/after/writing/a poem.|写诗后我们去了外面。|after 后接动词的 ing 形式|动作顺序|ln52-2
5|2|We/are/thinking about/watching/birds.|我们正在考虑观察鸟类。|考虑做某事用 think about|建议做法|ln52-3
5|2|I/hope/to make/a video/next year.|我希望明年能制作视频。|希望做某事用 hope to|讲愿望|ln52-4
5|2|When/did/your friend/draw/a plan?|你的朋友什么时候画设计图的？|用 when 提问并用 did|过去问句|ln52-5
5|2|Mom/asked me/to/clean/the kitchen.|妈妈让我打扫厨房。|叫某人做某事用 ask 加人加 to|家庭分工|ln52-6
6|0|Have/you/ever/made/a video?|你曾经制作过视频吗？|问是否曾经，注意动词过去分词|经历提问|ln60-0
6|0|I/used to/fly/a kite/when I/was little.|我小时候常放风筝。|过去常做用 used to|成长经历|ln60-1
6|0|We/have to/fold/the clothes/before/we leave.|离开前我们得叠衣服。|先做什么用 before 连接|动作顺序|ln60-2
6|0|How long/does it/take/to/learn/a song?|学唱歌要多久？|用 take 问需要多久|办法提问|ln60-3
6|0|My brother/would/love/to/take/a train.|我哥哥很想坐火车。|非常想做用 would love to|旅行愿望|ln60-4
6|0|Our teacher/encourages/us/to/care/for trees.|老师鼓励我们养护树木。|鼓励用 encourage|行动建议|ln60-5
6|0|She/was/building/a boat/when I/called.|我打电话时她正在造船。|用 was 加过去进行的动作|过去进行|ln60-6
6|0|Could you/tell me/how/I can/learn/a song?|你能告诉我怎么学唱歌吗？|how 后按陈述顺序排列|间接问句|ln60-7
6|0|The vet/who/lives/next door/is/my friend.|住在隔壁的兽医是我的朋友。|修饰人物时用 who 连接|修饰人物|ln60-8
6|0|This/is/the painting/that/I bought/yesterday.|这就是我昨天买的油画。|用 that 补充说明买的东西|修饰物品|ln60-9
6|0|Do you/remember/where/you put/the stamp?|你记得把邮票放哪儿了吗？|记得后面用陈述语序|问位置|ln60-10
6|0|How far/is/the theater/from/your/home?|剧院离你家有多远？|离家多远用 how far|问距离|ln60-11
6|0|I have/played/hockey/since/I was/six.|我六岁起就打冰球了。|从何时开始用 since|持续时间|ln60-12
6|0|Do/you/know/what/eagles/eat?|你知道鹰吃什么吗？|问是否知道时，内层用陈述语序|动物习性|ln60-13
6|0|This/shirt/is/made/of/cotton.|这衬衣是用棉布做的。|看得出材料用 made of|材料表达|ln60-14
6|0|How long/has/your neighbor/lived/in/this town?|你的邻居在这镇上住多久了？|问住了多久用 has 和过去分词|经历提问|ln60-15
6|0|Have/you/ever/joined/a team?|你曾经加入过队伍吗？|问是否曾经，注意动词过去分词|经历提问|ln60-0
6|0|I/used to/make/cakes/when I/was little.|我小时候常做蛋糕。|过去常做用 used to|成长经历|ln60-1
6|0|We/have to/walk/the dog/before/we leave.|离开前我们得遛狗。|先做什么用 before 连接|动作顺序|ln60-2
6|0|How long/does it/take/to/clean/the board?|擦黑板要多久？|用 take 问需要多久|办法提问|ln60-3
6|0|My brother/would/love/to/go/camping.|我哥哥很想去露营。|非常想做用 would love to|旅行愿望|ln60-4
6|0|Our teacher/encourages/us/to/repair/bikes.|老师鼓励我们修理自行车。|鼓励用 encourage|行动建议|ln60-5
6|0|She/was/drawing/a lion/when I/called.|我打电话时她正在画狮子。|用 was 加过去进行的动作|过去进行|ln60-6
6|0|Could you/tell me/how/I can/answer/the question?|你能告诉我怎么回答问题吗？|how 后按陈述顺序排列|间接问句|ln60-7
6|0|The nurse/who/lives/next door/is/my friend.|住在隔壁的护士是我的朋友。|修饰人物时用 who 连接|修饰人物|ln60-8
6|0|This/is/the fork/that/I bought/yesterday.|这就是我昨天买的叉子。|用 that 补充说明买的东西|修饰物品|ln60-9
6|0|Do you/remember/where/you put/the watch?|你记得把手表放哪儿了吗？|记得后面用陈述语序|问位置|ln60-10
6|0|How far/is/the supermarket/from/your/home?|超市离你家有多远？|离家多远用 how far|问距离|ln60-11
6|0|I have/played/volleyball/since/I was/six.|我六岁起就打排球了。|从何时开始用 since|持续时间|ln60-12
6|0|Do/you/know/what/bees/eat?|你知道蜜蜂吃什么吗？|问是否知道时，内层用陈述语序|动物习性|ln60-13
6|0|This/spoon/is/made/of/metal.|这汤匙是用金属做的。|看得出材料用 made of|材料表达|ln60-14
6|0|How long/has/your sister/lived/in/this town?|你的姐姐在这镇上住多久了？|问住了多久用 has 和过去分词|经历提问|ln60-15
6|0|Have/you/ever/watched/the sunset?|你曾经看过日落吗？|问是否曾经，注意动词过去分词|经历提问|ln60-0
6|0|I/used to/do/magic/when I/was little.|我小时候常变魔术。|过去常做用 used to|成长经历|ln60-1
6|0|We/have to/sweep/the floor/before/we leave.|离开前我们得扫地。|先做什么用 before 连接|动作顺序|ln60-2
6|0|How long/does it/take/to/finish/a project?|完成项目要多久？|用 take 问需要多久|办法提问|ln60-3
6|0|My brother/would/love/to/ride/a horse.|我哥哥很想骑马。|非常想做用 would love to|旅行愿望|ln60-4
6|0|Our teacher/encourages/us/to/save/water.|老师鼓励我们节约用水。|鼓励用 encourage|行动建议|ln60-5
6|0|She/was/drawing/a plan/when I/called.|我打电话时她正在画设计图。|用 was 加过去进行的动作|过去进行|ln60-6
6|0|Could you/tell me/how/I can/make/a card?|你能告诉我怎么做贺卡吗？|how 后按陈述顺序排列|间接问句|ln60-7
6|0|The player/who/lives/next door/is/my friend.|住在隔壁的选手是我的朋友。|修饰人物时用 who 连接|修饰人物|ln60-8
6|0|This/is/the toy boat/that/I bought/yesterday.|这就是我昨天买的玩具船。|用 that 补充说明买的东西|修饰物品|ln60-9
6|0|Do you/remember/where/you put/the fan?|你记得把扇子放哪儿了吗？|记得后面用陈述语序|问位置|ln60-10
6|0|How far/is/the bakery/from/your/home?|面包店离你家有多远？|离家多远用 how far|问距离|ln60-11
6|0|I have/played/football/since/I was/six.|我六岁起就打橄榄球了。|从何时开始用 since|持续时间|ln60-12
6|0|Do/you/know/what/tigers/eat?|你知道老虎吃什么吗？|问是否知道时，内层用陈述语序|动物习性|ln60-13
6|0|This/wall/is/made/of/stone.|这墙是用石头做的。|看得出材料用 made of|材料表达|ln60-14
6|0|How long/has/your cousin/lived/in/this town?|你的表弟在这镇上住多久了？|问住了多久用 has 和过去分词|经历提问|ln60-15
6|0|Have/you/ever/built/a bridge?|你曾经建过桥吗？|问是否曾经，注意动词过去分词|经历提问|ln60-0
6|0|I/used to/play/chess/when I/was little.|我小时候常下国际象棋。|过去常做用 used to|成长经历|ln60-1
6|0|We/have to/make/lunch/before/we leave.|离开前我们得做午饭。|先做什么用 before 连接|动作顺序|ln60-2
6|0|How long/does it/take/to/protect/animals?|保护动物要多久？|用 take 问需要多久|办法提问|ln60-3
6|0|My brother/would/love/to/climb/a hill.|我哥哥很想爬山。|非常想做用 would love to|旅行愿望|ln60-4
6|0|Our teacher/encourages/us/to/collect/rainwater.|老师鼓励我们收集雨水。|鼓励用 encourage|行动建议|ln60-5
6|0|She/was/asking/a question/when I/called.|我打电话时她正在提问。|用 was 加过去进行的动作|过去进行|ln60-6
6|0|Could you/tell me/how/I can/help/a friend?|你能告诉我怎么帮助朋友吗？|how 后按陈述顺序排列|间接问句|ln60-7
6|0|The inventor/who/lives/next door/is/my friend.|住在隔壁的发明家是我的朋友。|修饰人物时用 who 连接|修饰人物|ln60-8
6|0|This/is/the report/that/I bought/yesterday.|这就是我昨天买的报告。|用 that 补充说明买的东西|修饰物品|ln60-9
6|0|Do you/remember/where/you put/the bottle?|你记得把瓶子放哪儿了吗？|记得后面用陈述语序|问位置|ln60-10
6|0|How far/is/the music hall/from/your/home?|音乐厅离你家有多远？|离家多远用 how far|问距离|ln60-11
6|0|I have/played/table tennis/since/I was/six.|我六岁起就打乒乓球了。|从何时开始用 since|持续时间|ln60-12
6|0|Do/you/know/what/giraffes/eat?|你知道长颈鹿吃什么吗？|问是否知道时，内层用陈述语序|动物习性|ln60-13
6|0|This/ball/is/made/of/rubber.|这球是用橡胶做的。|看得出材料用 made of|材料表达|ln60-14
6|0|How long/has/your dad/lived/in/this town?|你的爸爸在这镇上住多久了？|问住了多久用 has 和过去分词|经历提问|ln60-15
6|0|Have/you/ever/solved/a problem?|你曾经解决过问题吗？|问是否曾经，注意动词过去分词|经历提问|ln60-0
6|0|I/used to/read/maps/when I/was little.|我小时候常看地图。|过去常做用 used to|成长经历|ln60-1
6|0|We/have to/water/the plants/before/we leave.|离开前我们得给植物浇水。|先做什么用 before 连接|动作顺序|ln60-2
6|0|How long/does it/take/to/finish/the story?|写完故事要多久？|用 take 问需要多久|办法提问|ln60-3
6|0|My brother/would/love/to/sail/a boat.|我哥哥很想驾驶帆船。|非常想做用 would love to|旅行愿望|ln60-4
6|0|Our teacher/encourages/us/to/share/books.|老师鼓励我们分享书籍。|鼓励用 encourage|行动建议|ln60-5
6|0|She/was/opening/the book/when I/called.|我打电话时她正在打开书。|用 was 加过去进行的动作|过去进行|ln60-6
6|0|Could you/tell me/how/I can/draw/a picture?|你能告诉我怎么画画吗？|how 后按陈述顺序排列|间接问句|ln60-7
6|0|The singer/who/lives/next door/is/my friend.|住在隔壁的歌手是我的朋友。|修饰人物时用 who 连接|修饰人物|ln60-8
6|0|This/is/the balloon/that/I bought/yesterday.|这就是我昨天买的气球。|用 that 补充说明买的东西|修饰物品|ln60-9
6|0|Do you/remember/where/you put/the map?|你记得把地图放哪儿了吗？|记得后面用陈述语序|问位置|ln60-10
6|0|How far/is/the park/from/your/home?|公园离你家有多远？|离家多远用 how far|问距离|ln60-11
6|0|I have/played/tennis/since/I was/six.|我六岁起就打网球了。|从何时开始用 since|持续时间|ln60-12
6|0|Do/you/know/what/monkeys/eat?|你知道猴子吃什么吗？|问是否知道时，内层用陈述语序|动物习性|ln60-13
6|0|This/kite/is/made/of/paper.|这风筝是用纸做的。|看得出材料用 made of|材料表达|ln60-14
6|0|How long/has/your grandma/lived/in/this town?|你的奶奶在这镇上住多久了？|问住了多久用 has 和过去分词|经历提问|ln60-15
6|0|Have/you/ever/gone/camping?|你曾经去露营过吗？|问是否曾经，注意动词过去分词|经历提问|ln60-0
6|0|I/used to/play/the piano/when I/was little.|我小时候常弹钢琴。|过去常做用 used to|成长经历|ln60-1
6|0|We/have to/clean/the kitchen/before/we leave.|离开前我们得打扫厨房。|先做什么用 before 连接|动作顺序|ln60-2
6|0|How long/does it/take/to/clean/the beach?|清理海滩要多久？|用 take 问需要多久|办法提问|ln60-3
6|0|My brother/would/love/to/watch/the sunset.|我哥哥很想看日落。|非常想做用 would love to|旅行愿望|ln60-4
6|0|Our teacher/encourages/us/to/use/less paper.|老师鼓励我们少用纸。|鼓励用 encourage|行动建议|ln60-5
6|0|She/was/choosing/a book/when I/called.|我打电话时她正在选书。|用 was 加过去进行的动作|过去进行|ln60-6
6|0|Could you/tell me/how/I can/finish/the story?|你能告诉我怎么写完故事吗？|how 后按陈述顺序排列|间接问句|ln60-7
6|0|The actor/who/lives/next door/is/my friend.|住在隔壁的演员是我的朋友。|修饰人物时用 who 连接|修饰人物|ln60-8
6|0|This/is/the toy/that/I bought/yesterday.|这就是我昨天买的玩具。|用 that 补充说明买的东西|修饰物品|ln60-9
6|0|Do you/remember/where/you put/the glove?|你记得把手套放哪儿了吗？|记得后面用陈述语序|问位置|ln60-10
6|0|How far/is/the library/from/your/home?|图书馆离你家有多远？|离家多远用 how far|问距离|ln60-11
6|0|I have/played/soccer/since/I was/six.|我六岁起就踢足球了。|从何时开始用 since|持续时间|ln60-12
6|0|Do/you/know/what/parrots/eat?|你知道鹦鹉吃什么吗？|问是否知道时，内层用陈述语序|动物习性|ln60-13
6|0|This/bottle/is/made/of/glass.|这瓶子是用玻璃做的。|看得出材料用 made of|材料表达|ln60-14
6|0|How long/has/your aunt/lived/in/this town?|你的阿姨在这镇上住多久了？|问住了多久用 has 和过去分词|经历提问|ln60-15
6|0|Have/you/ever/visited/an island?|你曾经游览过海岛吗？|问是否曾经，注意动词过去分词|经历提问|ln60-0
6|0|I/used to/play/tennis/when I/was little.|我小时候常打网球。|过去常做用 used to|成长经历|ln60-1
6|0|We/have to/cook/dinner/before/we leave.|离开前我们得做晚饭。|先做什么用 before 连接|动作顺序|ln60-2
6|0|How long/does it/take/to/repair/bikes?|修理自行车要多久？|用 take 问需要多久|办法提问|ln60-3
6|0|My brother/would/love/to/sleep/in a tent.|我哥哥很想在帐篷里过夜。|非常想做用 would love to|旅行愿望|ln60-4
6|0|Our teacher/encourages/us/to/watch/birds.|老师鼓励我们观察鸟类。|鼓励用 encourage|行动建议|ln60-5
6|0|She/was/taking/a test/when I/called.|我打电话时她正在参加测验。|用 was 加过去进行的动作|过去进行|ln60-6
6|0|The cook/who/lives/next door/is/my friend.|住在隔壁的厨师是我的朋友。|修饰人物时用 who 连接|修饰人物|ln60-8
6|0|This/is/the fan/that/I bought/yesterday.|这就是我昨天买的扇子。|用 that 补充说明买的东西|修饰物品|ln60-9
6|0|How far/is/the bookstore/from/your/home?|书店离你家有多远？|离家多远用 how far|问距离|ln60-11
6|0|I have/played/basketball/since/I was/six.|我六岁起就打篮球了。|从何时开始用 since|持续时间|ln60-12
6|0|Do/you/know/what/snails/eat?|你知道蜗牛吃什么吗？|问是否知道时，内层用陈述语序|动物习性|ln60-13
6|0|This/boat/is/made/of/wood.|这小船是用木头做的。|看得出材料用 made of|材料表达|ln60-14
6|0|How long/has/your grandpa/lived/in/this town?|你的爷爷在这镇上住多久了？|问住了多久用 has 和过去分词|经历提问|ln60-15
6|0|Have/you/ever/won/a race?|你曾经赢过赛跑吗？|问是否曾经，注意动词过去分词|经历提问|ln60-0
6|0|I/used to/draw/cats/when I/was little.|我小时候常画猫。|过去常做用 used to|成长经历|ln60-1
6|0|We/have to/take/out the trash/before/we leave.|离开前我们得倒垃圾。|先做什么用 before 连接|动作顺序|ln60-2
6|0|How long/does it/take/to/sort/the trash?|分类垃圾要多久？|用 take 问需要多久|办法提问|ln60-3
6|0|My brother/would/love/to/visit/a farm.|我哥哥很想参观农场。|非常想做用 would love to|旅行愿望|ln60-4
6|0|Our teacher/encourages/us/to/save/energy.|老师鼓励我们节约能源。|鼓励用 encourage|行动建议|ln60-5
6|0|She/was/making/a card/when I/called.|我打电话时她正在做贺卡。|用 was 加过去进行的动作|过去进行|ln60-6
6|0|Could you/tell me/how/I can/do/a puzzle?|你能告诉我怎么拼拼图吗？|how 后按陈述顺序排列|间接问句|ln60-7
6|0|The scientist/who/lives/next door/is/my friend.|住在隔壁的科学家是我的朋友。|修饰人物时用 who 连接|修饰人物|ln60-8
6|0|This/is/the kite/that/I bought/yesterday.|这就是我昨天买的风筝。|用 that 补充说明买的东西|修饰物品|ln60-9
6|0|Do you/remember/where/you put/the camera?|你记得把相机放哪儿了吗？|记得后面用陈述语序|问位置|ln60-10
6|0|How far/is/the restaurant/from/your/home?|餐馆离你家有多远？|离家多远用 how far|问距离|ln60-11
6|0|I have/played/badminton/since/I was/six.|我六岁起就打羽毛球了。|从何时开始用 since|持续时间|ln60-12
6|0|Do/you/know/what/butterflies/eat?|你知道蝴蝶吃什么吗？|问是否知道时，内层用陈述语序|动物习性|ln60-13
6|0|This/sweater/is/made/of/wool.|这毛衣是用羊毛做的。|看得出材料用 made of|材料表达|ln60-14
6|0|How long/has/your teacher/lived/in/this town?|你的老师在这镇上住多久了？|问住了多久用 has 和过去分词|经历提问|ln60-15
6|0|Have/you/ever/swum/in the sea?|你曾经在海里游过泳吗？|问是否曾经，注意动词过去分词|经历提问|ln60-0
6|0|I/used to/play/the drums/when I/was little.|我小时候常打鼓。|过去常做用 used to|成长经历|ln60-1
6|0|We/have to/clean/the windows/before/we leave.|离开前我们得擦窗户。|先做什么用 before 连接|动作顺序|ln60-2
6|0|How long/does it/take/to/make/a card?|做贺卡要多久？|用 take 问需要多久|办法提问|ln60-3
6|0|My brother/would/love/to/swim/in the sea.|我哥哥很想在海里游泳。|非常想做用 would love to|旅行愿望|ln60-4
6|0|Our teacher/encourages/us/to/sort/the trash.|老师鼓励我们分类垃圾。|鼓励用 encourage|行动建议|ln60-5
6|0|She/was/teaching/a song/when I/called.|我打电话时她正在教唱歌。|用 was 加过去进行的动作|过去进行|ln60-6
6|0|Could you/tell me/how/I can/clean/the board?|你能告诉我怎么擦黑板吗？|how 后按陈述顺序排列|间接问句|ln60-7
6|0|The guide/who/lives/next door/is/my friend.|住在隔壁的导游是我的朋友。|修饰人物时用 who 连接|修饰人物|ln60-8
6|0|This/is/the dictionary/that/I bought/yesterday.|这就是我昨天买的词典。|用 that 补充说明买的东西|修饰物品|ln60-9
6|0|Do you/remember/where/you put/the pen?|你记得把钢笔放哪儿了吗？|记得后面用陈述语序|问位置|ln60-10
6|0|How far/is/the stadium/from/your/home?|体育场离你家有多远？|离家多远用 how far|问距离|ln60-11
6|0|I have/played/baseball/since/I was/six.|我六岁起就打棒球了。|从何时开始用 since|持续时间|ln60-12
6|0|Do/you/know/what/otters/eat?|你知道水獭吃什么吗？|问是否知道时，内层用陈述语序|动物习性|ln60-13
6|0|This/plate/is/made/of/plastic.|这盘子是用塑料做的。|看得出材料用 made of|材料表达|ln60-14
6|0|How long/has/your brother/lived/in/this town?|你的哥哥在这镇上住多久了？|问住了多久用 has 和过去分词|经历提问|ln60-15
6|0|Have/you/ever/learned/to dive?|你曾经学过潜水吗？|问是否曾经，注意动词过去分词|经历提问|ln60-0
6|0|I/used to/write/stories/when I/was little.|我小时候常写故事。|过去常做用 used to|成长经历|ln60-1
6|0|We/have to/feed/the dog/before/we leave.|离开前我们得喂狗。|先做什么用 before 连接|动作顺序|ln60-2
6|0|How long/does it/take/to/write/a poem?|写诗要多久？|用 take 问需要多久|办法提问|ln60-3
6|0|My brother/would/love/to/make/a snowman.|我哥哥很想堆雪人。|非常想做用 would love to|旅行愿望|ln60-4
6|0|Our teacher/encourages/us/to/grow/flowers.|老师鼓励我们种花。|鼓励用 encourage|行动建议|ln60-5
6|0|She/was/writing/a report/when I/called.|我打电话时她正在写报告。|用 was 加过去进行的动作|过去进行|ln60-6
6|0|Could you/tell me/how/I can/make/a model?|你能告诉我怎么做模型吗？|how 后按陈述顺序排列|间接问句|ln60-7
6|0|The runner/who/lives/next door/is/my friend.|住在隔壁的跑步选手是我的朋友。|修饰人物时用 who 连接|修饰人物|ln60-8
6|0|This/is/the watch/that/I bought/yesterday.|这就是我昨天买的手表。|用 that 补充说明买的东西|修饰物品|ln60-9
6|0|Do you/remember/where/you put/the eraser?|你记得把橡皮放哪儿了吗？|记得后面用陈述语序|问位置|ln60-10
6|0|How far/is/the market/from/your/home?|市场离你家有多远？|离家多远用 how far|问距离|ln60-11
6|0|I have/played/chess/since/I was/six.|我六岁起就下国际象棋了。|从何时开始用 since|持续时间|ln60-12
6|0|Do/you/know/what/ants/eat?|你知道蚂蚁吃什么吗？|问是否知道时，内层用陈述语序|动物习性|ln60-13
6|0|This/box/is/made/of/paper.|这盒子是用纸做的。|看得出材料用 made of|材料表达|ln60-14
6|0|How long/has/your classmate/lived/in/this town?|你的同学在这镇上住多久了？|问住了多久用 has 和过去分词|经历提问|ln60-15
6|0|Have/you/ever/flown/a drone?|你曾经操控过无人机吗？|问是否曾经，注意动词过去分词|经历提问|ln60-0
6|0|I/used to/cook/rice/when I/was little.|我小时候常煮饭。|过去常做用 used to|成长经历|ln60-1
6|0|We/have to/wash/the car/before/we leave.|离开前我们得洗车。|先做什么用 before 连接|动作顺序|ln60-2
6|0|How long/does it/take/to/draw/a picture?|画画要多久？|用 take 问需要多久|办法提问|ln60-3
6|0|My brother/would/love/to/cross/a bridge.|我哥哥很想过桥。|非常想做用 would love to|旅行愿望|ln60-4
6|0|Our teacher/encourages/us/to/plant/a tree.|老师鼓励我们种树。|鼓励用 encourage|行动建议|ln60-5
6|0|She/was/cleaning/the board/when I/called.|我打电话时她正在擦黑板。|用 was 加过去进行的动作|过去进行|ln60-6
6|1|I/have/never drawn/cats/before.|我以前从没画过猫。|从没做过用 have never|经历与完成|ln61-0
6|1|Has/your team/led/a group/yet?|你们队已经带领小组了吗？|完成时 has 后用过去分词|完成动作|ln61-1
6|1|We/will/cross/a bridge/when/we get there.|我们到那里后会过桥。|主句说将来，when 后说条件|时间从句|ln61-2
6|1|I/will/help/a friend/if/I have time.|如果有空，我会帮助朋友。|如果有时间，if 后用一般现在时|条件句|ln61-3
6|1|We/are/making/plans/to plant/a tree.|我们正在制订种树的计划。|计划的内容放在 to 后|目的表达|ln61-4
6|1|Do you/know/when/they will/draw/a map?|你知道他们什么时候会画地图吗？|句子里面的问题先说人再说动作|问计划|ln61-5
6|1|Please/remind/me/to/set/the table.|请提醒我摆餐具。|提醒某人做事用 remind 加人|家庭分工|ln61-6
6|1|Were/you/cleaning/the windows/when I/arrived?|我到时你在擦窗户吗？|问过去正在做，用 were 提问|过去进行|ln61-7
6|1|We/went swimming/because/it was hot.|因为天气很热，我们去游泳了。|原因放在 because 后|解释原因|ln61-8
6|1|Is/this/the market/that/we saw/last week?|这是上周我们看到的市场吗？|用 that 说明上周看到的地方|修饰地点|ln61-9
6|1|The box/you/lent me/was/very/useful.|你借给我的盒子很有用。|把描述物品的部分放在物品后面|修饰物品|ln61-10
6|1|Have/you/seen/the bottle/I lost/yesterday?|你见过我昨天丢的瓶子吗？|用 have you seen 提问|寻找失物|ln61-11
6|1|He/wanted/to be/a painter/when he/was young.|他小时候想当油画家。|小时候用 when 引出过去时间|职业理想|ln61-12
6|1|How long/does it/take/to/get to/the harbor?|到海港要多久？|多久用 how long|交通出行|ln61-13
6|1|Do you/know/who/our history/teacher/is?|你知道我们历史老师是谁吗？|know 后的问句用陈述语序|间接问句|ln61-14
6|1|Can you/tell me/when/the school/opens?|你能告诉我学校几点开门吗？|内层问句先说地点，再说动词|问营业时间|ln61-15
6|1|I/have/never sung/songs/before.|我以前从没唱过歌。|从没做过用 have never|经历与完成|ln61-0
6|1|Has/your team/built/a bridge/yet?|你们队已经建桥了吗？|完成时 has 后用过去分词|完成动作|ln61-1
6|1|We/will/watch/the sunset/when/we get there.|我们到那里后会看日落。|主句说将来，when 后说条件|时间从句|ln61-2
6|1|I/will/ask/a question/if/I have time.|如果有空，我会提问。|如果有时间，if 后用一般现在时|条件句|ln61-3
6|1|We/are/making/plans/to share/books.|我们正在制订分享书籍的计划。|计划的内容放在 to 后|目的表达|ln61-4
6|1|Do you/know/when/they will/climb/a tree?|你知道他们什么时候会爬树吗？|句子里面的问题先说人再说动作|问计划|ln61-5
6|1|Please/remind/me/to/take/out the trash.|请提醒我倒垃圾。|提醒某人做事用 remind 加人|家庭分工|ln61-6
6|1|Were/you/cleaning/the kitchen/when I/arrived?|我到时你在打扫厨房吗？|问过去正在做，用 were 提问|过去进行|ln61-7
6|1|We/stayed home/because/it was raining.|因为下着雨，我们待在家里。|原因放在 because 后|解释原因|ln61-8
6|1|Is/this/the cinema/that/we saw/last week?|这是上周我们看到的电影院吗？|用 that 说明上周看到的地方|修饰地点|ln61-9
6|1|The spoon/you/lent me/was/very/useful.|你借给我的勺子很有用。|把描述物品的部分放在物品后面|修饰物品|ln61-10
6|1|He/wanted/to be/a doctor/when he/was young.|他小时候想当医生。|小时候用 when 引出过去时间|职业理想|ln61-12
6|1|How long/does it/take/to/get to/the market?|到市场要多久？|多久用 how long|交通出行|ln61-13
6|1|Do you/know/who/our Spanish/teacher/is?|你知道我们西班牙语老师是谁吗？|know 后的问句用陈述语序|间接问句|ln61-14
6|1|Can you/tell me/when/the bookstore/opens?|你能告诉我书店几点开门吗？|内层问句先说地点，再说动词|问营业时间|ln61-15
6|1|I/have/never played/tennis/before.|我以前从没打过网球。|从没做过用 have never|经历与完成|ln61-0
6|1|Has/your team/given/a speech/yet?|你们队已经发表演讲了吗？|完成时 has 后用过去分词|完成动作|ln61-1
6|1|We/will/visit/a farm/when/we get there.|我们到那里后会参观农场。|主句说将来，when 后说条件|时间从句|ln61-2
6|1|I/will/clean/the board/if/I have time.|如果有空，我会擦黑板。|如果有时间，if 后用一般现在时|条件句|ln61-3
6|1|We/are/making/plans/to watch/birds.|我们正在制订观察鸟类的计划。|计划的内容放在 to 后|目的表达|ln61-4
6|1|Do you/know/when/they will/build/a tower?|你知道他们什么时候会搭高塔吗？|句子里面的问题先说人再说动作|问计划|ln61-5
6|1|Please/remind/me/to/feed/the birds.|请提醒我喂鸟。|提醒某人做事用 remind 加人|家庭分工|ln61-6
6|1|Were/you/climbing/a tree/when I/arrived?|我到时你在爬树吗？|问过去正在做，用 were 提问|过去进行|ln61-7
6|1|We/took pictures/because/it was snowing.|因为下雪了，我们拍了照。|原因放在 because 后|解释原因|ln61-8
6|1|Is/this/the castle/that/we saw/last week?|这是上周我们看到的城堡吗？|用 that 说明上周看到的地方|修饰地点|ln61-9
6|1|The card/you/lent me/was/very/useful.|你借给我的卡片很有用。|把描述物品的部分放在物品后面|修饰物品|ln61-10
6|1|Have/you/seen/the camera/I lost/yesterday?|你见过我昨天丢的相机吗？|用 have you seen 提问|寻找失物|ln61-11
6|1|He/wanted/to be/a nurse/when he/was young.|他小时候想当护士。|小时候用 when 引出过去时间|职业理想|ln61-12
6|1|How long/does it/take/to/get to/the farm?|到农场要多久？|多久用 how long|交通出行|ln61-13
6|1|Do you/know/who/our English/teacher/is?|你知道我们英语老师是谁吗？|know 后的问句用陈述语序|间接问句|ln61-14
6|1|Can you/tell me/when/the stadium/opens?|你能告诉我体育场几点开门吗？|内层问句先说地点，再说动词|问营业时间|ln61-15
6|1|I/have/never read/maps/before.|我以前从没看过地图。|从没做过用 have never|经历与完成|ln61-0
6|1|Has/your team/invented/a game/yet?|你们队已经发明游戏了吗？|完成时 has 后用过去分词|完成动作|ln61-1
6|1|We/will/sail/a boat/when/we get there.|我们到那里后会驾驶帆船。|主句说将来，when 后说条件|时间从句|ln61-2
6|1|I/will/finish/the story/if/I have time.|如果有空，我会写完故事。|如果有时间，if 后用一般现在时|条件句|ln61-3
6|1|We/are/making/plans/to recycle/bottles.|我们正在制订回收瓶子的计划。|计划的内容放在 to 后|目的表达|ln61-4
6|1|Do you/know/when/they will/pick/apples?|你知道他们什么时候会摘苹果吗？|句子里面的问题先说人再说动作|问计划|ln61-5
6|1|Please/remind/me/to/clean/the windows.|请提醒我擦窗户。|提醒某人做事用 remind 加人|家庭分工|ln61-6
6|1|Were/you/singing/a song/when I/arrived?|我到时你在唱歌吗？|问过去正在做，用 were 提问|过去进行|ln61-7
6|1|We/flew a kite/because/it was windy.|因为刮风了，我们去放了风筝。|原因放在 because 后|解释原因|ln61-8
6|1|Is/this/the beach/that/we saw/last week?|这是上周我们看到的海滩吗？|用 that 说明上周看到的地方|修饰地点|ln61-9
6|1|The flashlight/you/lent me/was/very/useful.|你借给我的手电筒很有用。|把描述物品的部分放在物品后面|修饰物品|ln61-10
6|1|Have/you/seen/the card/I lost/yesterday?|你见过我昨天丢的卡片吗？|用 have you seen 提问|寻找失物|ln61-11
6|1|He/wanted/to be/a firefighter/when he/was young.|他小时候想当消防员。|小时候用 when 引出过去时间|职业理想|ln61-12
6|1|How long/does it/take/to/get to/the restaurant?|到餐馆要多久？|多久用 how long|交通出行|ln61-13
6|1|Do you/know/who/our Chinese/teacher/is?|你知道我们语文老师是谁吗？|know 后的问句用陈述语序|间接问句|ln61-14
6|1|Can you/tell me/when/the aquarium/opens?|你能告诉我水族馆几点开门吗？|内层问句先说地点，再说动词|问营业时间|ln61-15
6|1|I/have/never played/chess/before.|我以前从没下过国际象棋。|从没做过用 have never|经历与完成|ln61-0
6|1|Has/your team/joined/a team/yet?|你们队已经加入队伍了吗？|完成时 has 后用过去分词|完成动作|ln61-1
6|1|We/will/climb/a hill/when/we get there.|我们到那里后会爬山。|主句说将来，when 后说条件|时间从句|ln61-2
6|1|I/will/write/a poem/if/I have time.|如果有空，我会写诗。|如果有时间，if 后用一般现在时|条件句|ln61-3
6|1|We/are/making/plans/to save/energy.|我们正在制订节约能源的计划。|计划的内容放在 to 后|目的表达|ln61-4
6|1|Do you/know/when/they will/take/photos?|你知道他们什么时候会拍照吗？|句子里面的问题先说人再说动作|问计划|ln61-5
6|1|Please/remind/me/to/fold/the clothes.|请提醒我叠衣服。|提醒某人做事用 remind 加人|家庭分工|ln61-6
6|1|Were/you/picking/apples/when I/arrived?|我到时你在摘苹果吗？|问过去正在做，用 were 提问|过去进行|ln61-7
6|1|We/went hiking/because/it was sunny.|因为天气晴朗，我们去徒步了。|原因放在 because 后|解释原因|ln61-8
6|1|Is/this/the shop/that/we saw/last week?|这是上周我们看到的商店吗？|用 that 说明上周看到的地方|修饰地点|ln61-9
6|1|The notebook/you/lent me/was/very/useful.|你借给我的笔记本很有用。|把描述物品的部分放在物品后面|修饰物品|ln61-10
6|1|Have/you/seen/the fan/I lost/yesterday?|你见过我昨天丢的扇子吗？|用 have you seen 提问|寻找失物|ln61-11
6|1|He/wanted/to be/a coach/when he/was young.|他小时候想当教练。|小时候用 when 引出过去时间|职业理想|ln61-12
6|1|How long/does it/take/to/get to/the post office?|到邮局要多久？|多久用 how long|交通出行|ln61-13
6|1|Do you/know/who/our biology/teacher/is?|你知道我们生物老师是谁吗？|know 后的问句用陈述语序|间接问句|ln61-14
6|1|Can you/tell me/when/the art gallery/opens?|你能告诉我美术馆几点开门吗？|内层问句先说地点，再说动词|问营业时间|ln61-15
6|1|I/have/never ridden/a bike/before.|我以前从没骑过自行车。|从没做过用 have never|经历与完成|ln61-0
6|1|Has/your team/made/a video/yet?|你们队已经制作视频了吗？|完成时 has 后用过去分词|完成动作|ln61-1
6|1|We/will/make/a snowman/when/we get there.|我们到那里后会堆雪人。|主句说将来，when 后说条件|时间从句|ln61-2
6|1|I/will/draw/a picture/if/I have time.|如果有空，我会画画。|如果有时间，if 后用一般现在时|条件句|ln61-3
6|1|We/are/making/plans/to sort/the trash.|我们正在制订分类垃圾的计划。|计划的内容放在 to 后|目的表达|ln61-4
6|1|Do you/know/when/they will/play/a game?|你知道他们什么时候会玩游戏吗？|句子里面的问题先说人再说动作|问计划|ln61-5
6|1|Please/remind/me/to/sweep/the floor.|请提醒我扫地。|提醒某人做事用 remind 加人|家庭分工|ln61-6
6|1|Were/you/taking/photos/when I/arrived?|我到时你在拍照吗？|问过去正在做，用 were 提问|过去进行|ln61-7
6|1|We/walked home/because/we had time.|因为我们有时间，我们走路回家。|原因放在 because 后|解释原因|ln61-8
6|1|Is/this/the zoo/that/we saw/last week?|这是上周我们看到的动物园吗？|用 that 说明上周看到的地方|修饰地点|ln61-9
6|1|The fork/you/lent me/was/very/useful.|你借给我的叉子很有用。|把描述物品的部分放在物品后面|修饰物品|ln61-10
6|1|Have/you/seen/the flashlight/I lost/yesterday?|你见过我昨天丢的手电筒吗？|用 have you seen 提问|寻找失物|ln61-11
6|1|He/wanted/to be/an astronaut/when he/was young.|他小时候想当宇航员。|小时候用 when 引出过去时间|职业理想|ln61-12
6|1|How long/does it/take/to/get to/the hotel?|到酒店要多久？|多久用 how long|交通出行|ln61-13
6|1|Do you/know/who/our geography/teacher/is?|你知道我们地理老师是谁吗？|know 后的问句用陈述语序|间接问句|ln61-14
6|1|Can you/tell me/when/the park/opens?|你能告诉我公园几点开门吗？|内层问句先说地点，再说动词|问营业时间|ln61-15
6|1|I/have/never played/the piano/before.|我以前从没弹过钢琴。|从没做过用 have never|经历与完成|ln61-0
6|1|Has/your team/finished/a project/yet?|你们队已经完成项目了吗？|完成时 has 后用过去分词|完成动作|ln61-1
6|1|We/will/sleep/in a tent/when/we get there.|我们到那里后会在帐篷里过夜。|主句说将来，when 后说条件|时间从句|ln61-2
6|1|I/will/speak/Chinese/if/I have time.|如果有空，我会说中文。|如果有时间，if 后用一般现在时|条件句|ln61-3
6|1|We/are/making/plans/to use/less paper.|我们正在制订少用纸的计划。|计划的内容放在 to 后|目的表达|ln61-4
6|1|Do you/know/when/they will/make/a kite?|你知道他们什么时候会做风筝吗？|句子里面的问题先说人再说动作|问计划|ln61-5
6|1|Please/remind/me/to/wash/the dishes.|请提醒我洗碗。|提醒某人做事用 remind 加人|家庭分工|ln61-6
6|1|Were/you/feeding/the dog/when I/arrived?|我到时你在喂狗吗？|问过去正在做，用 were 提问|过去进行|ln61-7
6|1|We/ordered food/because/we were hungry.|因为我们饿了，我们点了餐。|原因放在 because 后|解释原因|ln61-8
6|1|Is/this/the post office/that/we saw/last week?|这是上周我们看到的邮局吗？|用 that 说明上周看到的地方|修饰地点|ln61-9
6|1|The bottle/you/lent me/was/very/useful.|你借给我的瓶子很有用。|把描述物品的部分放在物品后面|修饰物品|ln61-10
6|1|Have/you/seen/the box/I lost/yesterday?|你见过我昨天丢的盒子吗？|用 have you seen 提问|寻找失物|ln61-11
6|1|He/wanted/to be/a scientist/when he/was young.|他小时候想当科学家。|小时候用 when 引出过去时间|职业理想|ln61-12
6|1|How long/does it/take/to/get to/the aquarium?|到水族馆要多久？|多久用 how long|交通出行|ln61-13
6|1|Do you/know/who/our French/teacher/is?|你知道我们法语老师是谁吗？|know 后的问句用陈述语序|间接问句|ln61-14
6|1|Can you/tell me/when/the theater/opens?|你能告诉我剧院几点开门吗？|内层问句先说地点，再说动词|问营业时间|ln61-15
6|1|I/have/never cooked/rice/before.|我以前从没煮过饭。|从没做过用 have never|经历与完成|ln61-0
6|1|Has/your team/visited/a museum/yet?|你们队已经参观博物馆了吗？|完成时 has 后用过去分词|完成动作|ln61-1
6|1|We/will/visit/an island/when/we get there.|我们到那里后会游览海岛。|主句说将来，when 后说条件|时间从句|ln61-2
6|1|I/will/do/a puzzle/if/I have time.|如果有空，我会拼拼图。|如果有时间，if 后用一般现在时|条件句|ln61-3
6|1|We/are/making/plans/to clean/the beach.|我们正在制订清理海滩的计划。|计划的内容放在 to 后|目的表达|ln61-4
6|1|Do you/know/when/they will/watch/a movie?|你知道他们什么时候会看电影吗？|句子里面的问题先说人再说动作|问计划|ln61-5
6|1|Please/remind/me/to/bake/bread.|请提醒我烤面包。|提醒某人做事用 remind 加人|家庭分工|ln61-6
6|1|Were/you/studying/math/when I/arrived?|我到时你在学数学吗？|问过去正在做，用 were 提问|过去进行|ln61-7
6|1|We/asked for help/because/we got lost.|因为我们迷路了，我们向人求助。|原因放在 because 后|解释原因|ln61-8
6|1|Is/this/the airport/that/we saw/last week?|这是上周我们看到的机场吗？|用 that 说明上周看到的地方|修饰地点|ln61-9
6|1|The pencil case/you/lent me/was/very/useful.|你借给我的铅笔盒很有用。|把描述物品的部分放在物品后面|修饰物品|ln61-10
6|1|Have/you/seen/the spoon/I lost/yesterday?|你见过我昨天丢的勺子吗？|用 have you seen 提问|寻找失物|ln61-11
6|1|He/wanted/to be/a farmer/when he/was young.|他小时候想当农民。|小时候用 when 引出过去时间|职业理想|ln61-12
6|1|How long/does it/take/to/get to/the bookstore?|到书店要多久？|多久用 how long|交通出行|ln61-13
6|1|Do you/know/who/our music/teacher/is?|你知道我们音乐老师是谁吗？|know 后的问句用陈述语序|间接问句|ln61-14
6|1|Can you/tell me/when/the restaurant/opens?|你能告诉我餐馆几点开门吗？|内层问句先说地点，再说动词|问营业时间|ln61-15
6|1|I/have/never done/magic/before.|我以前从没变过魔术。|从没做过用 have never|经历与完成|ln61-0
6|1|Has/your team/solved/a problem/yet?|你们队已经解决问题了吗？|完成时 has 后用过去分词|完成动作|ln61-1
6|1|We/will/fly/a drone/when/we get there.|我们到那里后会操控无人机。|主句说将来，when 后说条件|时间从句|ln61-2
6|1|We/are/making/plans/to repair/bikes.|我们正在制订修理自行车的计划。|计划的内容放在 to 后|目的表达|ln61-4
6|1|Do you/know/when/they will/buy/a gift?|你知道他们什么时候会买礼物吗？|句子里面的问题先说人再说动作|问计划|ln61-5
6|1|Please/remind/me/to/wash/the car.|请提醒我洗车。|提醒某人做事用 remind 加人|家庭分工|ln61-6
6|1|Were/you/washing/the dishes/when I/arrived?|我到时你在洗碗吗？|问过去正在做，用 were 提问|过去进行|ln61-7
6|1|We/took a break/because/we felt tired.|因为我们累了，我们休息了一下。|原因放在 because 后|解释原因|ln61-8
6|1|Is/this/the tower/that/we saw/last week?|这是上周我们看到的塔吗？|用 that 说明上周看到的地方|修饰地点|ln61-9
6|1|The bag/you/lent me/was/very/useful.|你借给我的包很有用。|把描述物品的部分放在物品后面|修饰物品|ln61-10
6|1|Have/you/seen/the stopwatch/I lost/yesterday?|你见过我昨天丢的秒表吗？|用 have you seen 提问|寻找失物|ln61-11
6|1|He/wanted/to be/a teacher/when he/was young.|他小时候想当老师。|小时候用 when 引出过去时间|职业理想|ln61-12
6|1|How long/does it/take/to/get to/the supermarket?|到超市要多久？|多久用 how long|交通出行|ln61-13
6|1|Do you/know/who/our science/teacher/is?|你知道我们科学老师是谁吗？|know 后的问句用陈述语序|间接问句|ln61-14
6|1|Can you/tell me/when/the post office/opens?|你能告诉我邮局几点开门吗？|内层问句先说地点，再说动词|问营业时间|ln61-15
6|1|I/have/never played/soccer/before.|我以前从没踢过足球。|从没做过用 have never|经历与完成|ln61-0
6|1|Has/your team/drawn/a plan/yet?|你们队已经画设计图了吗？|完成时 has 后用过去分词|完成动作|ln61-1
6|1|We/will/go/camping/when/we get there.|我们到那里后会去露营。|主句说将来，when 后说条件|时间从句|ln61-2
6|1|I/will/make/a model/if/I have time.|如果有空，我会做模型。|如果有时间，if 后用一般现在时|条件句|ln61-3
6|1|We/are/making/plans/to collect/rainwater.|我们正在制订收集雨水的计划。|计划的内容放在 to 后|目的表达|ln61-4
6|1|Do you/know/when/they will/catch/a ball?|你知道他们什么时候会接球吗？|句子里面的问题先说人再说动作|问计划|ln61-5
6|1|Please/remind/me/to/feed/the dog.|请提醒我喂狗。|提醒某人做事用 remind 加人|家庭分工|ln61-6
6|1|Were/you/feeding/the birds/when I/arrived?|我到时你在喂鸟吗？|问过去正在做，用 were 提问|过去进行|ln61-7
6|1|We/bought water/because/we were thirsty.|因为我们渴了，我们买了水。|原因放在 because 后|解释原因|ln61-8
6|1|Is/this/the bookstore/that/we saw/last week?|这是上周我们看到的书店吗？|用 that 说明上周看到的地方|修饰地点|ln61-9
6|1|The cup/you/lent me/was/very/useful.|你借给我的杯子很有用。|把描述物品的部分放在物品后面|修饰物品|ln61-10
6|1|Have/you/seen/the picture/I lost/yesterday?|你见过我昨天丢的画吗？|用 have you seen 提问|寻找失物|ln61-11
6|1|He/wanted/to be/a designer/when he/was young.|他小时候想当设计师。|小时候用 when 引出过去时间|职业理想|ln61-12
6|1|How long/does it/take/to/get to/the airport?|到机场要多久？|多久用 how long|交通出行|ln61-13
6|1|Do you/know/who/our math/teacher/is?|你知道我们数学老师是谁吗？|know 后的问句用陈述语序|间接问句|ln61-14
6|1|Can you/tell me/when/the zoo/opens?|你能告诉我动物园几点开门吗？|内层问句先说地点，再说动词|问营业时间|ln61-15
6|1|I/have/never played/the drums/before.|我以前从没打过鼓。|从没做过用 have never|经历与完成|ln61-0
6|1|Has/your team/interviewed/a pilot/yet?|你们队已经采访飞行员了吗？|完成时 has 后用过去分词|完成动作|ln61-1
6|1|We/will/go/hiking/when/we get there.|我们到那里后会去徒步。|主句说将来，when 后说条件|时间从句|ln61-2
6|1|I/will/learn/a song/if/I have time.|如果有空，我会学唱歌。|如果有时间，if 后用一般现在时|条件句|ln61-3
6|1|We/are/making/plans/to grow/flowers.|我们正在制订种花的计划。|计划的内容放在 to 后|目的表达|ln61-4
6|1|Do you/know/when/they will/cook/a meal?|你知道他们什么时候会做饭吗？|句子里面的问题先说人再说动作|问计划|ln61-5
6|1|Please/remind/me/to/make/lunch.|请提醒我做午饭。|提醒某人做事用 remind 加人|家庭分工|ln61-6
6|2|We/are/looking/forward to/visiting/an island.|我们期待着游览海岛。|期待做某事时 to 后用动名词|期待表达|ln62-0
6|2|I/wonder/how/we can/recycle/bottles.|我想知道我们怎样才能回收瓶子。|想知道后面用陈述语序|间接问句|ln62-1
6|2|How long/have/you/been/speaking/English?|你说英语多久了？|多久以来用 how long|经历提问|ln62-2
6|2|Will/your team/be/able to/invent/a game?|你们队能发明游戏吗？|有能力做某事用 be able to|情态动词|ln62-3
6|2|She/has/already/watched/a movie/by herself.|她已经独自看电影了。|用 already 表示已经完成|完成动作|ln62-4
6|2|Will/you/help me/help/at home/if I ask?|如果我开口你会帮我做家务吗？|将来时搭配一般现在时|条件句|ln62-5
6|2|Do you/remember/when/you first/won/a prize?|你记得第一次获奖是什么时候吗？|疑问词开头，内层按陈述语序|过去问句|ln62-6
6|2|I/will/call you/as soon as/I answer/the question.|我回答问题后马上给你打电话。|一做就用 as soon as|时间从句|ln62-7
6|2|Can you/tell me/why/you like/bats/so much?|你为什么这么喜欢蝙蝠呢？|句中的问题用陈述语序|问原因|ln62-8
6|2|The person/who/taught me/to swim/was/my cousin.|教我游泳的人是我的表弟。|who 说明做某件事的人|修饰人物|ln62-9
6|2|The box/that/you gave me/was/made of/paper.|你送我的盒子是纸做的。|修饰物品的小句放在物品后|修饰物品|ln62-10
6|2|I/have/not yet/found/the ball/I lost.|我丢的球还没找到。|还没找到用 have not found|完成时否定|ln62-11
6|2|What/were/you/doing near/the post office/at noon?|中午你在邮局附近做什么？|用 were 加动词的 ing 形式|过去进行|ln62-12
6|2|Would/you/mind/bringing me/a cup of/milk?|能麻烦你给我拿杯牛奶吗？|介意做某事用 mind 加动名词|礼貌请求|ln62-13
6|2|This/is/the invitation/that/I read/last night.|这就是昨晚我读的邀请函。|修饰读物的小句放在名词后面|推荐阅读|ln62-14
6|2|We/can/play/volleyball/after/we finish.|我们完成后就能打排球。|用 after 补充什么时候才可以|动作顺序|ln62-15
6|2|We/are/looking/forward to/visiting/a museum.|我们期待着参观博物馆。|期待做某事时 to 后用动名词|期待表达|ln62-0
6|2|I/wonder/how/we can/clean/the beach.|我想知道我们怎样才能清理海滩。|想知道后面用陈述语序|间接问句|ln62-1
6|2|How long/have/you/been/playing/the piano?|你弹钢琴多久了？|多久以来用 how long|经历提问|ln62-2
6|2|Will/your team/be/able to/visit/a museum?|你们队能参观博物馆吗？|有能力做某事用 be able to|情态动词|ln62-3
6|2|She/has/already/taken/photos/by herself.|她已经独自拍照了。|用 already 表示已经完成|完成动作|ln62-4
6|2|Will/you/help me/wash/the dishes/if I ask?|如果我开口你会帮我洗碗吗？|将来时搭配一般现在时|条件句|ln62-5
6|2|Do you/remember/when/you first/told/a story?|你记得第一次讲故事是什么时候吗？|疑问词开头，内层按陈述语序|过去问句|ln62-6
6|2|I/will/call you/as soon as/I send/a postcard.|我寄明信片后马上给你打电话。|一做就用 as soon as|时间从句|ln62-7
6|2|Can you/tell me/why/you like/giraffes/so much?|你为什么这么喜欢长颈鹿呢？|句中的问题用陈述语序|问原因|ln62-8
6|2|The person/who/taught me/to swim/was/my grandma.|教我游泳的人是我的奶奶。|who 说明做某件事的人|修饰人物|ln62-9
6|2|The scarf/that/you gave me/was/made of/silk.|你送我的围巾是丝绸做的。|修饰物品的小句放在物品后|修饰物品|ln62-10
6|2|I/have/not yet/found/the toy/I lost.|我丢的玩具还没找到。|还没找到用 have not found|完成时否定|ln62-11
6|2|What/were/you/doing near/the harbor/at noon?|中午你在海港附近做什么？|用 were 加动词的 ing 形式|过去进行|ln62-12
6|2|Would/you/mind/bringing me/a cup of/apple juice?|能麻烦你给我拿杯苹果汁吗？|介意做某事用 mind 加动名词|礼貌请求|ln62-13
6|2|This/is/the textbook/that/I read/last night.|这就是昨晚我读的课本。|修饰读物的小句放在名词后面|推荐阅读|ln62-14
6|2|We/can/play/basketball/after/we finish.|我们完成后就能打篮球。|用 after 补充什么时候才可以|动作顺序|ln62-15
6|2|We/are/looking/forward to/finishing/a project.|我们期待着完成项目。|期待做某事时 to 后用动名词|期待表达|ln62-0
6|2|I/wonder/how/we can/collect/rainwater.|我想知道我们怎样才能收集雨水。|想知道后面用陈述语序|间接问句|ln62-1
6|2|How long/have/you/been/playing/soccer?|你踢足球多久了？|多久以来用 how long|经历提问|ln62-2
6|2|Will/your team/be/able to/interview/a pilot?|你们队能采访飞行员吗？|有能力做某事用 be able to|情态动词|ln62-3
6|2|She/has/already/built/a tower/by herself.|她已经独自搭高塔了。|用 already 表示已经完成|完成动作|ln62-4
6|2|Will/you/help me/clean/the windows/if I ask?|如果我开口你会帮我擦窗户吗？|将来时搭配一般现在时|条件句|ln62-5
6|2|Do you/remember/when/you first/built/a boat?|你记得第一次造船是什么时候吗？|疑问词开头，内层按陈述语序|过去问句|ln62-6
6|2|I/will/call you/as soon as/I tell/a story.|我讲故事后马上给你打电话。|一做就用 as soon as|时间从句|ln62-7
6|2|Can you/tell me/why/you like/ants/so much?|你为什么这么喜欢蚂蚁呢？|句中的问题用陈述语序|问原因|ln62-8
6|2|The person/who/taught me/to swim/was/my best friend.|教我游泳的人是我的好朋友。|who 说明做某件事的人|修饰人物|ln62-9
6|2|The chair/that/you gave me/was/made of/bamboo.|你送我的椅子是竹子做的。|修饰物品的小句放在物品后|修饰物品|ln62-10
6|2|I/have/not yet/found/the drum/I lost.|我丢的鼓还没找到。|还没找到用 have not found|完成时否定|ln62-11
6|2|What/were/you/doing near/the library/at noon?|中午你在图书馆附近做什么？|用 were 加动词的 ing 形式|过去进行|ln62-12
6|2|Would/you/mind/bringing me/a cup of/warm water?|能麻烦你给我拿杯温水吗？|介意做某事用 mind 加动名词|礼貌请求|ln62-13
6|2|This/is/the poster/that/I read/last night.|这就是昨晚我读的海报。|修饰读物的小句放在名词后面|推荐阅读|ln62-14
6|2|We/can/play/soccer/after/we finish.|我们完成后就能踢足球。|用 after 补充什么时候才可以|动作顺序|ln62-15
6|2|We/are/looking/forward to/taking/a train.|我们期待着坐火车。|期待做某事时 to 后用动名词|期待表达|ln62-0
6|2|I/wonder/how/we can/protect/animals.|我想知道我们怎样才能保护动物。|想知道后面用陈述语序|间接问句|ln62-1
6|2|How long/have/you/been/singing/songs?|你唱歌多久了？|多久以来用 how long|经历提问|ln62-2
6|2|Will/your team/be/able to/solve/a problem?|你们队能解决问题吗？|有能力做某事用 be able to|情态动词|ln62-3
6|2|She/has/already/cleaned/the board/by herself.|她已经独自擦黑板了。|用 already 表示已经完成|完成动作|ln62-4
6|2|Will/you/help me/walk/the dog/if I ask?|如果我开口你会帮我遛狗吗？|将来时搭配一般现在时|条件句|ln62-5
6|2|Do you/remember/when/you first/lost/a key?|你记得第一次丢钥匙是什么时候吗？|疑问词开头，内层按陈述语序|过去问句|ln62-6
6|2|I/will/call you/as soon as/I write/a poem.|我写诗后马上给你打电话。|一做就用 as soon as|时间从句|ln62-7
6|2|Can you/tell me/why/you like/elephants/so much?|你为什么这么喜欢大象呢？|句中的问题用陈述语序|问原因|ln62-8
6|2|The person/who/taught me/to swim/was/my aunt.|教我游泳的人是我的阿姨。|who 说明做某件事的人|修饰人物|ln62-9
6|2|The spoon/that/you gave me/was/made of/metal.|你送我的汤匙是金属做的。|修饰物品的小句放在物品后|修饰物品|ln62-10
6|2|I/have/not yet/found/the ring/I lost.|我丢的戒指还没找到。|还没找到用 have not found|完成时否定|ln62-11
6|2|What/were/you/doing near/the airport/at noon?|中午你在机场附近做什么？|用 were 加动词的 ing 形式|过去进行|ln62-12
6|2|Would/you/mind/bringing me/a cup of/water?|能麻烦你给我拿杯水吗？|介意做某事用 mind 加动名词|礼貌请求|ln62-13
6|2|This/is/the guidebook/that/I read/last night.|这就是昨晚我读的指南。|修饰读物的小句放在名词后面|推荐阅读|ln62-14
6|2|We/can/play/football/after/we finish.|我们完成后就能打橄榄球。|用 after 补充什么时候才可以|动作顺序|ln62-15
6|2|We/are/looking/forward to/joining/a team.|我们期待着加入队伍。|期待做某事时 to 后用动名词|期待表达|ln62-0
6|2|I/wonder/how/we can/plant/a tree.|我想知道我们怎样才能种树。|想知道后面用陈述语序|间接问句|ln62-1
6|2|How long/have/you/been/reading/maps?|你看地图多久了？|多久以来用 how long|经历提问|ln62-2
6|2|Will/your team/be/able to/make/a video?|你们队能制作视频吗？|有能力做某事用 be able to|情态动词|ln62-3
6|2|She/has/already/climbed/a tree/by herself.|她已经独自爬树了。|用 already 表示已经完成|完成动作|ln62-4
6|2|Will/you/help me/bake/bread/if I ask?|如果我开口你会帮我烤面包吗？|将来时搭配一般现在时|条件句|ln62-5
6|2|Do you/remember/when/you first/taught/a song?|你记得第一次教唱歌是什么时候吗？|疑问词开头，内层按陈述语序|过去问句|ln62-6
6|2|I/will/call you/as soon as/I give/a speech.|我发表演讲后马上给你打电话。|一做就用 as soon as|时间从句|ln62-7
6|2|Can you/tell me/why/you like/owls/so much?|你为什么这么喜欢猫头鹰呢？|句中的问题用陈述语序|问原因|ln62-8
6|2|The person/who/taught me/to swim/was/my neighbor.|教我游泳的人是我的邻居。|who 说明做某件事的人|修饰人物|ln62-9
6|2|The shirt/that/you gave me/was/made of/cotton.|你送我的衬衣是棉布做的。|修饰物品的小句放在物品后|修饰物品|ln62-10
6|2|I/have/not yet/found/the plate/I lost.|我丢的盘子还没找到。|还没找到用 have not found|完成时否定|ln62-11
6|2|What/were/you/doing near/the hotel/at noon?|中午你在酒店附近做什么？|用 were 加动词的 ing 形式|过去进行|ln62-12
6|2|Would/you/mind/bringing me/a cup of/orange juice?|能麻烦你给我拿杯橙汁吗？|介意做某事用 mind 加动名词|礼貌请求|ln62-13
6|2|This/is/the message/that/I read/last night.|这就是昨晚我读的消息。|修饰读物的小句放在名词后面|推荐阅读|ln62-14
6|2|We/can/play/baseball/after/we finish.|我们完成后就能打棒球。|用 after 补充什么时候才可以|动作顺序|ln62-15
6|2|We/are/looking/forward to/making/a video.|我们期待着制作视频。|期待做某事时 to 后用动名词|期待表达|ln62-0
6|2|I/wonder/how/we can/study/insects.|我想知道我们怎样才能研究昆虫。|想知道后面用陈述语序|间接问句|ln62-1
6|2|How long/have/you/been/drawing/cats?|你画猫多久了？|多久以来用 how long|经历提问|ln62-2
6|2|Will/your team/be/able to/lead/a group?|你们队能带领小组吗？|有能力做某事用 be able to|情态动词|ln62-3
6|2|She/has/already/cooked/a meal/by herself.|她已经独自做饭了。|用 already 表示已经完成|完成动作|ln62-4
6|2|Will/you/help me/feed/the birds/if I ask?|如果我开口你会帮我喂鸟吗？|将来时搭配一般现在时|条件句|ln62-5
6|2|Do you/remember/when/you first/bought/a ticket?|你记得第一次买票是什么时候吗？|疑问词开头，内层按陈述语序|过去问句|ln62-6
6|2|I/will/call you/as soon as/I make/a video.|我制作视频后马上给你打电话。|一做就用 as soon as|时间从句|ln62-7
6|2|Can you/tell me/why/you like/tigers/so much?|你为什么这么喜欢老虎呢？|句中的问题用陈述语序|问原因|ln62-8
6|2|The person/who/taught me/to swim/was/my dad.|教我游泳的人是我的爸爸。|who 说明做某件事的人|修饰人物|ln62-9
6|2|The bottle/that/you gave me/was/made of/glass.|你送我的瓶子是玻璃做的。|修饰物品的小句放在物品后|修饰物品|ln62-10
6|2|I/have/not yet/found/the robot/I lost.|我丢的机器人还没找到。|还没找到用 have not found|完成时否定|ln62-11
6|2|What/were/you/doing near/the shop/at noon?|中午你在商店附近做什么？|用 were 加动词的 ing 形式|过去进行|ln62-12
6|2|Would/you/mind/bringing me/a cup of/green tea?|能麻烦你给我拿杯绿茶吗？|介意做某事用 mind 加动名词|礼貌请求|ln62-13
6|2|This/is/the story/that/I read/last night.|这就是昨晚我读的故事。|修饰读物的小句放在名词后面|推荐阅读|ln62-14
6|2|We/can/play/chess/after/we finish.|我们完成后就能下国际象棋。|用 after 补充什么时候才可以|动作顺序|ln62-15
6|2|We/are/looking/forward to/sleeping/in a tent.|我们期待着在帐篷里过夜。|期待做某事时 to 后用动名词|期待表达|ln62-0
6|2|I/wonder/how/we can/pick/up litter.|我想知道我们怎样才能捡垃圾。|想知道后面用陈述语序|间接问句|ln62-1
6|2|How long/have/you/been/riding/a bike?|你骑自行车多久了？|多久以来用 how long|经历提问|ln62-2
6|2|Will/your team/be/able to/give/a speech?|你们队能发表演讲吗？|有能力做某事用 be able to|情态动词|ln62-3
6|2|She/has/already/painted/a boat/by herself.|她已经独自给小船刷漆了。|用 already 表示已经完成|完成动作|ln62-4
6|2|Will/you/help me/fold/the clothes/if I ask?|如果我开口你会帮我叠衣服吗？|将来时搭配一般现在时|条件句|ln62-5
6|2|Do you/remember/when/you first/chose/a book?|你记得第一次选书是什么时候吗？|疑问词开头，内层按陈述语序|过去问句|ln62-6
6|2|I/will/call you/as soon as/I interview/a pilot.|我采访飞行员后马上给你打电话。|一做就用 as soon as|时间从句|ln62-7
6|2|Can you/tell me/why/you like/camels/so much?|你为什么这么喜欢骆驼呢？|句中的问题用陈述语序|问原因|ln62-8
6|2|The person/who/taught me/to swim/was/my mom.|教我游泳的人是我的妈妈。|who 说明做某件事的人|修饰人物|ln62-9
6|2|The pot/that/you gave me/was/made of/clay.|你送我的罐子是黏土做的。|修饰物品的小句放在物品后|修饰物品|ln62-10
6|2|I/have/not yet/found/the toy boat/I lost.|我丢的玩具船还没找到。|还没找到用 have not found|完成时否定|ln62-11
6|2|What/were/you/doing near/the beach/at noon?|中午你在海滩附近做什么？|用 were 加动词的 ing 形式|过去进行|ln62-12
6|2|Would/you/mind/bringing me/a cup of/coconut water?|能麻烦你给我拿杯椰子水吗？|介意做某事用 mind 加动名词|礼貌请求|ln62-13
6|2|This/is/the report/that/I read/last night.|这就是昨晚我读的报告。|修饰读物的小句放在名词后面|推荐阅读|ln62-14
6|2|We/can/play/badminton/after/we finish.|我们完成后就能打羽毛球。|用 after 补充什么时候才可以|动作顺序|ln62-15
6|2|We/are/looking/forward to/climbing/a hill.|我们期待着爬山。|期待做某事时 to 后用动名词|期待表达|ln62-0
6|2|I/wonder/how/we can/sort/the trash.|我想知道我们怎样才能分类垃圾。|想知道后面用陈述语序|间接问句|ln62-1
6|2|How long/have/you/been/telling/stories?|你讲故事多久了？|多久以来用 how long|经历提问|ln62-2
6|2|Will/your team/be/able to/build/a bridge?|你们队能建桥吗？|有能力做某事用 be able to|情态动词|ln62-3
6|2|She/has/already/finished/the story/by herself.|她已经独自写完故事了。|用 already 表示已经完成|完成动作|ln62-4
6|2|Will/you/help me/feed/the dog/if I ask?|如果我开口你会帮我喂狗吗？|将来时搭配一般现在时|条件句|ln62-5
6|2|Do you/remember/when/you first/drew/a lion?|你记得第一次画狮子是什么时候吗？|疑问词开头，内层按陈述语序|过去问句|ln62-6
6|2|I/will/call you/as soon as/I do/a puzzle.|我拼拼图后马上给你打电话。|一做就用 as soon as|时间从句|ln62-7
6|2|Can you/tell me/why/you like/zebras/so much?|你为什么这么喜欢斑马呢？|句中的问题用陈述语序|问原因|ln62-8
6|2|The person/who/taught me/to swim/was/my friend.|教我游泳的人是我的朋友。|who 说明做某件事的人|修饰人物|ln62-9
6|2|The bowl/that/you gave me/was/made of/wood.|你送我的碗是木头做的。|修饰物品的小句放在物品后|修饰物品|ln62-10
6|2|I/have/not yet/found/the puppet/I lost.|我丢的手偶还没找到。|还没找到用 have not found|完成时否定|ln62-11
6|2|What/were/you/doing near/the theater/at noon?|中午你在剧院附近做什么？|用 were 加动词的 ing 形式|过去进行|ln62-12
6|2|Would/you/mind/bringing me/a cup of/tea?|能麻烦你给我拿杯茶吗？|介意做某事用 mind 加动名词|礼貌请求|ln62-13
6|2|This/is/the letter/that/I read/last night.|这就是昨晚我读的信。|修饰读物的小句放在名词后面|推荐阅读|ln62-14
6|2|We/can/play/table tennis/after/we finish.|我们完成后就能打乒乓球。|用 after 补充什么时候才可以|动作顺序|ln62-15
6|2|We/are/looking/forward to/interviewing/a pilot.|我们期待着采访飞行员。|期待做某事时 to 后用动名词|期待表达|ln62-0
6|2|I/wonder/how/we can/repair/bikes.|我想知道我们怎样才能修理自行车。|想知道后面用陈述语序|间接问句|ln62-1
6|2|How long/have/you/been/doing/magic?|你变魔术多久了？|多久以来用 how long|经历提问|ln62-2
6|2|Will/your team/be/able to/finish/a project?|你们队能完成项目吗？|有能力做某事用 be able to|情态动词|ln62-3
6|2|She/has/already/visited/the zoo/by herself.|她已经独自逛动物园了。|用 already 表示已经完成|完成动作|ln62-4
6|2|Will/you/help me/make/lunch/if I ask?|如果我开口你会帮我做午饭吗？|将来时搭配一般现在时|条件句|ln62-5
6|2|Do you/remember/when/you first/made/a mistake?|你记得第一次犯错是什么时候吗？|疑问词开头，内层按陈述语序|过去问句|ln62-6
6|2|I/will/call you/as soon as/I write/a report.|我写报告后马上给你打电话。|一做就用 as soon as|时间从句|ln62-7
6|2|Can you/tell me/why/you like/swans/so much?|你为什么这么喜欢天鹅呢？|句中的问题用陈述语序|问原因|ln62-8
6|2|The person/who/taught me/to swim/was/my grandpa.|教我游泳的人是我的爷爷。|who 说明做某件事的人|修饰人物|ln62-9
6|2|The cup/that/you gave me/was/made of/glass.|你送我的杯子是玻璃做的。|修饰物品的小句放在物品后|修饰物品|ln62-10
6|2|I/have/not yet/found/the magazine/I lost.|我丢的杂志还没找到。|还没找到用 have not found|完成时否定|ln62-11
6|2|What/were/you/doing near/the zoo/at noon?|中午你在动物园附近做什么？|用 were 加动词的 ing 形式|过去进行|ln62-12
6|2|Would/you/mind/bringing me/a cup of/grape juice?|能麻烦你给我拿杯葡萄汁吗？|介意做某事用 mind 加动名词|礼貌请求|ln62-13
6|2|This/is/the magazine/that/I read/last night.|这就是昨晚我读的杂志。|修饰读物的小句放在名词后面|推荐阅读|ln62-14
6|2|We/can/play/tennis/after/we finish.|我们完成后就能打网球。|用 after 补充什么时候才可以|动作顺序|ln62-15
6|2|We/are/looking/forward to/sailing/a boat.|我们期待着驾驶帆船。|期待做某事时 to 后用动名词|期待表达|ln62-0
6|2|I/wonder/how/we can/grow/flowers.|我想知道我们怎样才能种花。|想知道后面用陈述语序|间接问句|ln62-1
6|2|How long/have/you/been/playing/tennis?|你打网球多久了？|多久以来用 how long|经历提问|ln62-2
6|2|Will/your team/be/able to/join/a team?|你们队能加入队伍吗？|有能力做某事用 be able to|情态动词|ln62-3
6|2|She/has/already/asked/a question/by herself.|她已经独自提问了。|用 already 表示已经完成|完成动作|ln62-4
6|2|Will/you/help me/cook/dinner/if I ask?|如果我开口你会帮我做晚饭吗？|将来时搭配一般现在时|条件句|ln62-5
6|2|Do you/remember/when/you first/wrote/a report?|你记得第一次写报告是什么时候吗？|疑问词开头，内层按陈述语序|过去问句|ln62-6
6|2|I/will/call you/as soon as/I join/a team.|我加入队伍后马上给你打电话。|一做就用 as soon as|时间从句|ln62-7
6|2|Can you/tell me/why/you like/squirrels/so much?|你为什么这么喜欢松鼠呢？|句中的问题用陈述语序|问原因|ln62-8
6|2|The person/who/taught me/to swim/was/my teacher.|教我游泳的人是我的老师。|who 说明做某件事的人|修饰人物|ln62-9
6|2|The boat/that/you gave me/was/made of/wood.|你送我的小船是木头做的。|修饰物品的小句放在物品后|修饰物品|ln62-10
6|2|I/have/not yet/found/the bottle/I lost.|我丢的瓶子还没找到。|还没找到用 have not found|完成时否定|ln62-11
6|2|What/were/you/doing near/the cinema/at noon?|中午你在电影院附近做什么？|用 were 加动词的 ing 形式|过去进行|ln62-12
6|2|Would/you/mind/bringing me/a cup of/hot chocolate?|能麻烦你给我拿杯热巧克力吗？|介意做某事用 mind 加动名词|礼貌请求|ln62-13
6|2|This/is/the poem/that/I read/last night.|这就是昨晚我读的诗。|修饰读物的小句放在名词后面|推荐阅读|ln62-14
6|2|We/can/play/hockey/after/we finish.|我们完成后就能打冰球。|用 after 补充什么时候才可以|动作顺序|ln62-15
6|2|We/are/looking/forward to/giving/a speech.|我们期待着发表演讲。|期待做某事时 to 后用动名词|期待表达|ln62-0
6|2|I/wonder/how/we can/watch/birds.|我想知道我们怎样才能观察鸟类。|想知道后面用陈述语序|间接问句|ln62-1
6|2|How long/have/you/been/playing/the drums?|你打鼓多久了？|多久以来用 how long|经历提问|ln62-2
6|2|Will/your team/be/able to/design/a robot?|你们队能设计机器人吗？|有能力做某事用 be able to|情态动词|ln62-3
6|2|She/has/already/done/a puzzle/by herself.|她已经独自拼拼图了。|用 already 表示已经完成|完成动作|ln62-4`;
 for(const row of rows.split("\n")){
  const [g,d,line,zh,tip,skill,family]=row.split("|");
  globalThis.LINES.push({g:+g,d:+d,parts:line.slice(0,-1).split("/"),end:line.at(-1),zh,tip,skill,family});
 }
})();
// Shore additions · generated with tools/shore.cjs
(()=>{const rows="1|0|Good morning/little puppy!|早上好小狗！|先问候再说对象|早安问候|ln10-900\n1|0|Look at/my new book!|看我的新书！|看看后面接物品|看清物品|ln10-901\n1|0|Draw/one sail.|画一张船帆。|动作放在前面|共画海岸|ln10-902\n1|0|One sandwich/please.|请给我一个三明治。|先说数量再说请|点餐|ln10-903\n1|0|Three little/tigers!|三只小老虎！|先说数量再说动物|数动物|ln10-904\n1|0|Find/the stamp.|找出那枚邮票。|动作后面放物品|找物品|ln10-905\n1|0|My window/is new.|我的窗是新的。|先说是谁的|说出归属|ln10-906\n1|0|Come here/little kitten!|小猫快过来！|招呼后面叫名字|出发邀请|ln10-907\n1|0|Good morning/little goose!|早上好小鹅！|先问候再说对象|早安问候|ln10-900\n1|0|Look at/my new camera!|看我的新相机！|看看后面接物品|看清物品|ln10-901\n1|0|Draw/one dolphin.|画一只海豚。|动作放在前面|共画海岸|ln10-902\n1|0|One onion/please.|请给我一个洋葱。|先说数量再说请|点餐|ln10-903\n1|0|Three little/pandas!|三只小熊猫！|先说数量再说动物|数动物|ln10-904\n1|0|Find/the cap.|找出那顶帽子。|动作后面放物品|找物品|ln10-905\n1|0|My lamp/is new.|我的灯是新的。|先说是谁的|说出归属|ln10-906\n1|0|Come here/little monkey!|小猴子快过来！|招呼后面叫名字|出发邀请|ln10-907\n1|0|Good morning/little horse!|早上好小马！|先问候再说对象|早安问候|ln10-900\n1|0|Look at/my new key!|看我的新钥匙！|看看后面接物品|看清物品|ln10-901\n1|0|Draw/one island.|画一座岛。|动作放在前面|共画海岸|ln10-902\n1|0|One grape/please.|请给我一颗葡萄。|先说数量再说请|点餐|ln10-903\n1|0|Three little/penguins!|三只小企鹅！|先说数量再说动物|数动物|ln10-904\n1|0|Find/the glove.|找出那只手套。|动作后面放物品|找物品|ln10-905\n1|0|My mirror/is new.|我的镜子是新的。|先说是谁的|说出归属|ln10-906\n1|0|Come here/little camel!|小骆驼快过来！|招呼后面叫名字|出发邀请|ln10-907\n1|0|Good morning/little camel!|早上好小骆驼！|先问候再说对象|早安问候|ln10-900\n1|0|Look at/my new watch!|看我的新手表！|看看后面接物品|看清物品|ln10-901\n1|0|Draw/one crab.|画一只螃蟹。|动作放在前面|共画海岸|ln10-902\n1|0|One cookie/please.|请给我一块饼干。|先说数量再说请|点餐|ln10-903\n1|0|Three little/pigs!|三只小猪！|先说数量再说动物|数动物|ln10-904\n1|0|Find/the camera.|找出那台相机。|动作后面放物品|找物品|ln10-905\n1|0|My radio/is new.|我的收音机是新的。|先说是谁的|说出归属|ln10-906\n1|0|Come here/little puppy!|小狗快过来！|招呼后面叫名字|出发邀请|ln10-907\n1|0|Good morning/little wolf!|早上好小狼！|先问候再说对象|早安问候|ln10-900\n1|0|Look at/my new plate!|看我的新盘子！|看看后面接物品|看清物品|ln10-901\n1|0|Draw/one anchor.|画一个船锚。|动作放在前面|共画海岸|ln10-902\n1|0|One coconut/please.|请给我一个椰子。|先说数量再说请|点餐|ln10-903\n1|0|Three little/snakes!|三只小蛇！|先说数量再说动物|数动物|ln10-904\n1|0|Find/the compass.|找出那个指南针。|动作后面放物品|找物品|ln10-905\n1|0|My desk/is new.|我的书桌是新的。|先说是谁的|说出归属|ln10-906\n1|0|Come here/little chick!|小鸡快过来！|招呼后面叫名字|出发邀请|ln10-907\n1|0|Good morning/little cow!|早上好小奶牛！|先问候再说对象|早安问候|ln10-900\n1|0|Look at/my new coin!|看我的新硬币！|看看后面接物品|看清物品|ln10-901\n1|0|Draw/one harbor.|画一座港口。|动作放在前面|共画海岸|ln10-902\n1|0|One pear/please.|请给我一个梨。|先说数量再说请|点餐|ln10-903\n1|0|Three little/birds!|三只小鸟！|先说数量再说动物|数动物|ln10-904\n1|0|Find/the whistle.|找出那个哨子。|动作后面放物品|找物品|ln10-905\n1|0|My computer/is new.|我的电脑是新的。|先说是谁的|说出归属|ln10-906\n1|0|Come here/little hen!|小母鸡快过来！|招呼后面叫名字|出发邀请|ln10-907\n1|0|Good morning/little tiger!|早上好小老虎！|先问候再说对象|早安问候|ln10-900\n1|0|Look at/my new eraser!|看我的新橡皮！|看看后面接物品|看清物品|ln10-901\n1|0|Draw/one submarine.|画一艘潜艇。|动作放在前面|共画海岸|ln10-902\n1|0|One potato/please.|请给我一个土豆。|先说数量再说请|点餐|ln10-903\n1|0|Three little/seals!|三只小海豹！|先说数量再说动物|数动物|ln10-904\n1|0|Find/the rope.|找出那条绳子。|动作后面放物品|找物品|ln10-905\n1|0|My TV/is new.|我的电视机是新的。|先说是谁的|说出归属|ln10-906\n1|0|Come here/little elephant!|小大象快过来！|招呼后面叫名字|出发邀请|ln10-907\n1|0|Good morning/little elephant!|早上好小大象！|先问候再说对象|早安问候|ln10-900\n1|0|Look at/my new bottle!|看我的新瓶子！|看看后面接物品|看清物品|ln10-901\n1|0|Draw/one starfish.|画一只海星。|动作放在前面|共画海岸|ln10-902\n1|0|One dumpling/please.|请给我一个饺子。|先说数量再说请|点餐|ln10-903\n1|0|Three little/geese!|三只小鹅！|先说数量再说动物|数动物|ln10-904\n1|0|Find/the mask.|找出那个面具。|动作后面放物品|找物品|ln10-905\n1|0|My bed/is new.|我的床是新的。|先说是谁的|说出归属|ln10-906\n1|0|Come here/little kangaroo!|小袋鼠快过来！|招呼后面叫名字|出发邀请|ln10-907\n1|0|Good morning/little otter!|早上好小水獭！|先问候再说对象|早安问候|ln10-900\n1|0|Look at/my new box!|看我的新盒子！|看看后面接物品|看清物品|ln10-901\n1|0|Draw/one canoe.|画一艘独木舟。|动作放在前面|共画海岸|ln10-902\n1|0|One cucumber/please.|请给我一根黄瓜。|先说数量再说请|点餐|ln10-903\n1|0|Three little/puppies!|三只小狗！|先说数量再说动物|数动物|ln10-904\n1|0|Find/the badge.|找出那枚徽章。|动作后面放物品|找物品|ln10-905\n1|0|My cap/is new.|我的鸭舌帽是新的。|先说是谁的|说出归属|ln10-906\n1|0|Come here/little hamster!|小仓鼠快过来！|招呼后面叫名字|出发邀请|ln10-907\n1|0|Good morning/little lion!|早上好小狮子！|先问候再说对象|早安问候|ln10-900\n1|0|Look at/my new bell!|看我的新铃铛！|看看后面接物品|看清物品|ln10-901\n1|0|Draw/one ferry.|画一艘渡轮。|动作放在前面|共画海岸|ln10-902\n1|0|One lemon/please.|请给我一个柠檬。|先说数量再说请|点餐|ln10-903\n1|0|Three little/kangaroos!|三只小袋鼠！|先说数量再说动物|数动物|ln10-904\n1|0|Find/the scarf.|找出那条围巾。|动作后面放物品|找物品|ln10-905\n1|0|My clock/is new.|我的钟是新的。|先说是谁的|说出归属|ln10-906\n1|0|Come here/little lion!|小狮子快过来！|招呼后面叫名字|出发邀请|ln10-907\n1|0|Good morning/little mouse!|早上好小老鼠！|先问候再说对象|早安问候|ln10-900\n1|0|Look at/my new picture!|看我的新画！|看看后面接物品|看清物品|ln10-901\n1|0|Draw/one pearl.|画一颗珍珠。|动作放在前面|共画海岸|ln10-902\n1|0|One carrot/please.|请给我一根胡萝卜。|先说数量再说请|点餐|ln10-903\n1|0|Three little/owls!|三只小猫头鹰！|先说数量再说动物|数动物|ln10-904\n1|0|Find/the map.|找出那张地图。|动作后面放物品|找物品|ln10-905\n1|0|My door/is new.|我的门是新的。|先说是谁的|说出归属|ln10-906\n1|0|Come here/little goose!|小鹅快过来！|招呼后面叫名字|出发邀请|ln10-907\n1|0|Good morning/little kitten!|早上好小猫！|先问候再说对象|早安问候|ln10-900\n1|0|Look at/my new map!|看我的新地图！|看看后面接物品|看清物品|ln10-901\n1|0|Draw/one cabin.|画一间船舱。|动作放在前面|共画海岸|ln10-902\n1|0|One pancake/please.|请给我一块薄饼。|先说数量再说请|点餐|ln10-903\n1|0|Three little/cows!|三只小奶牛！|先说数量再说动物|数动物|ln10-904\n1|0|Find/the bell.|找出那个铃铛。|动作后面放物品|找物品|ln10-905\n1|0|My sock/is new.|我的袜子是新的。|先说是谁的|说出归属|ln10-906\n1|0|Come here/little mouse!|小老鼠快过来！|招呼后面叫名字|出发邀请|ln10-907\n1|0|Good morning/little owl!|早上好小猫头鹰！|先问候再说对象|早安问候|ln10-900\n1|0|Look at/my new spoon!|看我的新勺子！|看看后面接物品|看清物品|ln10-901\n1|0|Draw/one shell.|画一枚贝壳。|动作放在前面|共画海岸|ln10-902\n1|0|One peach/please.|请给我一个桃子。|先说数量再说请|点餐|ln10-903\n1|0|Three little/elephants!|三只小大象！|先说数量再说动物|数动物|ln10-904\n1|0|Find/the towel.|找出那条毛巾。|动作后面放物品|找物品|ln10-905\n1|0|My coat/is new.|我的大衣是新的。|先说是谁的|说出归属|ln10-906\n1|0|Come here/little owl!|小猫头鹰快过来！|招呼后面叫名字|出发邀请|ln10-907\n1|0|Good morning/little hen!|早上好小母鸡！|先问候再说对象|早安问候|ln10-900\n1|0|Look at/my new towel!|看我的新毛巾！|看看后面接物品|看清物品|ln10-901\n1|0|Draw/one cave.|画一个洞穴。|动作放在前面|共画海岸|ln10-902\n1|0|One apple/please.|请给我一个苹果。|先说数量再说请|点餐|ln10-903\n1|0|Three little/horses!|三只小马！|先说数量再说动物|数动物|ln10-904\n1|0|Find/the key.|找出那把钥匙。|动作后面放物品|找物品|ln10-905\n1|0|My basket/is new.|我的篮子是新的。|先说是谁的|说出归属|ln10-906\n1|0|Come here/little giraffe!|小长颈鹿快过来！|招呼后面叫名字|出发邀请|ln10-907\n1|0|Good morning/little pig!|早上好小猪！|先问候再说对象|早安问候|ln10-900\n1|0|Look at/my new ruler!|看我的新尺子！|看看后面接物品|看清物品|ln10-901\n1|0|Draw/one raft.|画一只木筏。|动作放在前面|共画海岸|ln10-902\n1|0|One tomato/please.|请给我一个番茄。|先说数量再说请|点餐|ln10-903\n1|0|Three little/kittens!|三只小猫！|先说数量再说动物|数动物|ln10-904\n1|0|Find/the brush.|找出那把刷子。|动作后面放物品|找物品|ln10-905\n1|0|My piano/is new.|我的钢琴是新的。|先说是谁的|说出归属|ln10-906\n1|0|Come here/little panda!|小熊猫快过来！|招呼后面叫名字|出发邀请|ln10-907\n1|1|Take/this brush.|拿着这把刷子。|先说动作后说物品|拿好东西|ln11-900\n1|1|Little bears/can/play.|小熊会玩耍。|用小动物开头|相约玩耍|ln11-901\n1|1|Look at/that camera!|看那台相机！|看看后面说看什么|发现物品|ln11-902\n1|1|One more/coconut/please.|请再给一个椰子。|再要一个用one more|还要一份|ln11-903\n1|1|The beach/is/here.|这片沙滩在这儿。|特指事物用the|找到景物|ln11-904\n1|1|Go/to/the clinic.|去诊所。|去某地先说go|一起出发|ln11-905\n1|1|The wolf/is/white.|这只狼是白色的。|名词放在颜色前面|颜色观察|ln11-906\n1|1|We/like/balloons.|我们喜欢气球。|喜欢后面说喜欢什么|兴趣表达|ln11-907\n1|1|Take/this stamp.|拿着这枚邮票。|先说动作后说物品|拿好东西|ln11-900\n1|1|Little birds/can/play.|小鸟会玩耍。|用小动物开头|相约玩耍|ln11-901\n1|1|Look at/that cup!|看那个杯子！|看看后面说看什么|发现物品|ln11-902\n1|1|One more/carrot/please.|请再给一根胡萝卜。|再要一个用one more|还要一份|ln11-903\n1|1|The seagull/is/here.|这只海鸥在这儿。|特指事物用the|找到景物|ln11-904\n1|1|Go/to/the park.|去公园。|去某地先说go|一起出发|ln11-905\n1|1|The puppy/is/white.|这只小狗是白色的。|名词放在颜色前面|颜色观察|ln11-906\n1|1|We/like/erasers.|我们喜欢橡皮。|喜欢后面说喜欢什么|兴趣表达|ln11-907\n1|1|Take/this map.|拿着这张地图。|先说动作后说物品|拿好东西|ln11-900\n1|1|Little seals/can/play.|小海豹会玩耍。|用小动物开头|相约玩耍|ln11-901\n1|1|Look at/that door!|看那扇门！|看看后面说看什么|发现物品|ln11-902\n1|1|One more/cherry/please.|请再给一颗樱桃。|再要一个用one more|还要一份|ln11-903\n1|1|The dock/is/here.|这座码头在这儿。|特指事物用the|找到景物|ln11-904\n1|1|Go/to/the shop.|去商店。|去某地先说go|一起出发|ln11-905\n1|1|The dog/is/white.|这只狗是白色的。|名词放在颜色前面|颜色观察|ln11-906\n1|1|We/like/stamps.|我们喜欢邮票。|喜欢后面说喜欢什么|兴趣表达|ln11-907\n1|1|Take/this sticker.|拿着这张贴纸。|先说动作后说物品|拿好东西|ln11-900\n1|1|Little owls/can/play.|小猫头鹰会玩耍。|用小动物开头|相约玩耍|ln11-901\n1|1|Look at/that bottle!|看那个瓶子！|看看后面说看什么|发现物品|ln11-902\n1|1|One more/strawberry/please.|请再给一颗草莓。|再要一个用one more|还要一份|ln11-903\n1|1|The raft/is/here.|这只木筏在这儿。|特指事物用the|找到景物|ln11-904\n1|1|Go/to/the playground.|去操场。|去某地先说go|一起出发|ln11-905\n1|1|The penguin/is/white.|这只企鹅是白色的。|名词放在颜色前面|颜色观察|ln11-906\n1|1|We/like/books.|我们喜欢书。|喜欢后面说喜欢什么|兴趣表达|ln11-907\n1|1|Take/this book.|拿着这本书。|先说动作后说物品|拿好东西|ln11-900\n1|1|Little mice/can/play.|小老鼠会玩耍。|用小动物开头|相约玩耍|ln11-901\n1|1|Look at/that ring!|看那枚戒指！|看看后面说看什么|发现物品|ln11-902\n1|1|One more/cookie/please.|请再给一块饼干。|再要一个用one more|还要一份|ln11-903\n1|1|The reef/is/here.|这片礁石在这儿。|特指事物用the|找到景物|ln11-904\n1|1|Go/to/the beach.|去海滩。|去某地先说go|一起出发|ln11-905\n1|1|The hamster/is/white.|这只仓鼠是白色的。|名词放在颜色前面|颜色观察|ln11-906\n1|1|We/like/kites.|我们喜欢风筝。|喜欢后面说喜欢什么|兴趣表达|ln11-907\n1|1|Take/this ruler.|拿着这把尺子。|先说动作后说物品|拿好东西|ln11-900\n1|1|Little lions/can/play.|小狮子会玩耍。|用小动物开头|相约玩耍|ln11-901\n1|1|Look at/that clock!|看那个钟！|看看后面说看什么|发现物品|ln11-902\n1|1|One more/banana/please.|请再给一根香蕉。|再要一个用one more|还要一份|ln11-903\n1|1|The crab/is/here.|这只螃蟹在这儿。|特指事物用the|找到景物|ln11-904\n1|1|Go/to/the cave.|去洞穴。|去某地先说go|一起出发|ln11-905\n1|1|The kitten/is/white.|这只小猫是白色的。|名词放在颜色前面|颜色观察|ln11-906\n1|1|We/like/blocks.|我们喜欢积木。|喜欢后面说喜欢什么|兴趣表达|ln11-907\n1|1|Take/this rope.|拿着这条绳子。|先说动作后说物品|拿好东西|ln11-900\n1|1|Little cows/can/play.|小奶牛会玩耍。|用小动物开头|相约玩耍|ln11-901\n1|1|Look at/that watch!|看那块手表！|看看后面说看什么|发现物品|ln11-902\n1|1|One more/lemon/please.|请再给一个柠檬。|再要一个用one more|还要一份|ln11-903\n1|1|The net/is/here.|这张渔网在这儿。|特指事物用the|找到景物|ln11-904\n1|1|Go/to/the pool.|去水池。|去某地先说go|一起出发|ln11-905\n1|1|The bird/is/white.|这只鸟是白色的。|名词放在颜色前面|颜色观察|ln11-906\n1|1|We/like/boxes.|我们喜欢盒子。|喜欢后面说喜欢什么|兴趣表达|ln11-907\n1|1|Take/this umbrella.|拿着这把伞。|先说动作后说物品|拿好东西|ln11-900\n1|1|Little snakes/can/play.|小蛇会玩耍。|用小动物开头|相约玩耍|ln11-901\n1|1|Look at/that basket!|看那个篮子！|看看后面说看什么|发现物品|ln11-902\n1|1|One more/tomato/please.|请再给一个番茄。|再要一个用one more|还要一份|ln11-903\n1|1|The lighthouse/is/here.|这座灯塔在这儿。|特指事物用the|找到景物|ln11-904\n1|1|Go/to/the market.|去市场。|去某地先说go|一起出发|ln11-905\n1|1|The goose/is/white.|这只鹅是白色的。|名词放在颜色前面|颜色观察|ln11-906\n1|1|We/like/toy boats.|我们喜欢玩具船。|喜欢后面说喜欢什么|兴趣表达|ln11-907\n1|1|Take/this picture.|拿着这幅画。|先说动作后说物品|拿好东西|ln11-900\n1|1|Little rabbits/can/play.|小兔子会玩耍。|用小动物开头|相约玩耍|ln11-901\n1|1|Look at/that radio!|看那台收音机！|看看后面说看什么|发现物品|ln11-902\n1|1|One more/melon/please.|请再给一个甜瓜。|再要一个用one more|还要一份|ln11-903\n1|1|The starfish/is/here.|这只海星在这儿。|特指事物用the|找到景物|ln11-904\n1|1|Go/to/the lighthouse.|去灯塔。|去某地先说go|一起出发|ln11-905\n1|1|The elephant/is/white.|这只大象是白色的。|名词放在颜色前面|颜色观察|ln11-906\n1|1|We/like/dolls.|我们喜欢玩偶。|喜欢后面说喜欢什么|兴趣表达|ln11-907\n1|1|Take/this pencil.|拿着这支铅笔。|先说动作后说物品|拿好东西|ln11-900\n1|1|Little camels/can/play.|小骆驼会玩耍。|用小动物开头|相约玩耍|ln11-901\n1|1|Look at/that computer!|看那台电脑！|看看后面说看什么|发现物品|ln11-902\n1|1|One more/mango/please.|请再给一个芒果。|再要一个用one more|还要一份|ln11-903\n1|1|The cave/is/here.|这个洞穴在这儿。|特指事物用the|找到景物|ln11-904\n1|1|Go/to/the farm.|去农场。|去某地先说go|一起出发|ln11-905\n1|1|The goat/is/white.|这只山羊是白色的。|名词放在颜色前面|颜色观察|ln11-906\n1|1|We/like/balls.|我们喜欢球。|喜欢后面说喜欢什么|兴趣表达|ln11-907\n1|1|Take/this camera.|拿着这台相机。|先说动作后说物品|拿好东西|ln11-900\n1|1|Little puppies/can/play.|小狗会玩耍。|用小动物开头|相约玩耍|ln11-901\n1|1|Look at/that chair!|看那把椅子！|看看后面说看什么|发现物品|ln11-902\n1|1|One more/onion/please.|请再给一个洋葱。|再要一个用one more|还要一份|ln11-903\n1|1|The shell/is/here.|这枚贝壳在这儿。|特指事物用the|找到景物|ln11-904\n1|1|Go/to/the bridge.|去桥。|去某地先说go|一起出发|ln11-905\n1|1|The duck/is/white.|这只鸭子是白色的。|名词放在颜色前面|颜色观察|ln11-906\n1|1|We/like/brushes.|我们喜欢画笔。|喜欢后面说喜欢什么|兴趣表达|ln11-907\n1|1|Take/this notebook.|拿着这本笔记本。|先说动作后说物品|拿好东西|ln11-900\n1|1|Little wolves/can/play.|小狼会玩耍。|用小动物开头|相约玩耍|ln11-901\n1|1|Look at/that sofa!|看那张沙发！|看看后面说看什么|发现物品|ln11-902\n1|1|One more/egg/please.|请再给一枚鸡蛋。|再要一个用one more|还要一份|ln11-903\n1|1|The canoe/is/here.|这艘独木舟在这儿。|特指事物用the|找到景物|ln11-904\n1|1|Go/to/the classroom.|去教室。|去某地先说go|一起出发|ln11-905\n1|1|The tiger/is/white.|这只老虎是白色的。|名词放在颜色前面|颜色观察|ln11-906\n1|1|We/like/crayons.|我们喜欢蜡笔。|喜欢后面说喜欢什么|兴趣表达|ln11-907\n1|1|Take/this eraser.|拿着这块橡皮。|先说动作后说物品|拿好东西|ln11-900\n1|1|Little horses/can/play.|小马会玩耍。|用小动物开头|相约玩耍|ln11-901\n1|1|Look at/that bowl!|看那个碗！|看看后面说看什么|发现物品|ln11-902\n1|1|One more/grape/please.|请再给一颗葡萄。|再要一个用one more|还要一份|ln11-903\n1|1|The bay/is/here.|这处海湾在这儿。|特指事物用the|找到景物|ln11-904\n1|1|Go/to/the harbor.|去港口。|去某地先说go|一起出发|ln11-905\n1|1|The chick/is/white.|这只小鸡是白色的。|名词放在颜色前面|颜色观察|ln11-906\n1|1|We/like/pencils.|我们喜欢铅笔。|喜欢后面说喜欢什么|兴趣表达|ln11-907\n1|1|Take/this coat.|拿着这件外套。|先说动作后说物品|拿好东西|ln11-900\n1|1|Little tigers/can/play.|小老虎会玩耍。|用小动物开头|相约玩耍|ln11-901\n1|1|Look at/that lamp!|看那盏灯！|看看后面说看什么|发现物品|ln11-902\n1|1|One more/cake/please.|请再给一块蛋糕。|再要一个用one more|还要一份|ln11-903\n1|1|The whale/is/here.|这头鲸在这儿。|特指事物用the|找到景物|ln11-904\n1|1|Go/to/the gate.|去大门。|去某地先说go|一起出发|ln11-905\n1|1|The bear/is/white.|这只熊是白色的。|名词放在颜色前面|颜色观察|ln11-906\n1|1|We/like/rulers.|我们喜欢尺子。|喜欢后面说喜欢什么|兴趣表达|ln11-907\n1|1|Take/this bottle.|拿着这个瓶子。|先说动作后说物品|拿好东西|ln11-900\n1|1|Little otters/can/play.|小水獭会玩耍。|用小动物开头|相约玩耍|ln11-901\n1|1|Look at/that table!|看那张桌子！|看看后面说看什么|发现物品|ln11-902\n1|1|One more/pancake/please.|请再给一块薄饼。|再要一个用one more|还要一份|ln11-903\n1|1|The dolphin/is/here.|这只海豚在这儿。|特指事物用the|找到景物|ln11-904\n1|1|Go/to/the tunnel.|去隧道。|去某地先说go|一起出发|ln11-905\n1|1|The frog/is/white.|这只青蛙是白色的。|名词放在颜色前面|颜色观察|ln11-906\n1|1|We/like/pencil cases.|我们喜欢铅笔盒。|喜欢后面说喜欢什么|兴趣表达|ln11-907\n1|2|Pass me/the pineapple/please.|请把那个菠萝递给我。|请递给我用pass me|餐桌分享|ln12-900\n1|2|That bowl/is/hers.|那个碗是她的。|先说物品再说谁的|找到主人|ln12-901\n1|2|I see/two more/lions.|我又看到两只狮子。|先说动物再说多少|表达数量|ln12-902\n1|2|Let us/draw/a whale.|我们画一头鲸吧。|邀请同伴一起做用let us|画海边景色|ln12-903\n1|2|I/am/a writer.|我是一名作家。|职业前面加冠词|自我介绍|ln12-904\n1|2|Is/your bowl/red?|你的碗是红色的吗？|先问物品再放颜色|打听颜色|ln12-905\n1|2|The parrots/are/asleep.|那些鹦鹉睡着了。|描述多个动物要用are|观察状态|ln12-906\n1|2|Show me/your/glove.|给我看看你的手套。|指令以show开头|指给同伴|ln12-907\n1|2|Pass me/the pancake/please.|请把那块薄饼递给我。|请递给我用pass me|餐桌分享|ln12-900\n1|2|That coin/is/hers.|那枚硬币是她的。|先说物品再说谁的|找到主人|ln12-901\n1|2|I see/two more/geese.|我又看到两只鹅。|先说动物再说多少|表达数量|ln12-902\n1|2|Let us/draw/a seal.|我们画一只海豹吧。|邀请同伴一起做用let us|画海边景色|ln12-903\n1|2|I/am/a teacher.|我是一名老师。|职业前面加冠词|自我介绍|ln12-904\n1|2|Is/your ruler/red?|你的尺子是红色的吗？|先问物品再放颜色|打听颜色|ln12-905\n1|2|The pandas/are/asleep.|那些熊猫睡着了。|描述多个动物要用are|观察状态|ln12-906\n1|2|Show me/your/boot.|给我看看你的靴子。|指令以show开头|指给同伴|ln12-907\n1|2|Pass me/the coconut/please.|请把那个椰子递给我。|请递给我用pass me|餐桌分享|ln12-900\n1|2|That brush/is/hers.|那把刷子是她的。|先说物品再说谁的|找到主人|ln12-901\n1|2|I see/two more/seals.|我又看到两只海豹。|先说动物再说多少|表达数量|ln12-902\n1|2|Let us/draw/a cave.|我们画一个洞穴吧。|邀请同伴一起做用let us|画海边景色|ln12-903\n1|2|I/am/an artist.|我是一名画家。|职业前面加冠词|自我介绍|ln12-904\n1|2|Is/your bottle/red?|你的瓶子是红色的吗？|先问物品再放颜色|打听颜色|ln12-905\n1|2|The puppies/are/asleep.|那些小狗睡着了。|描述多个动物要用are|观察状态|ln12-906\n1|2|Show me/your/top.|给我看看你的陀螺。|指令以show开头|指给同伴|ln12-907\n1|2|Pass me/the cake/please.|请把那块蛋糕递给我。|请递给我用pass me|餐桌分享|ln12-900\n1|2|That cap/is/hers.|那顶帽子是她的。|先说物品再说谁的|找到主人|ln12-901\n1|2|I see/two more/birds.|我又看到两只鸟。|先说动物再说多少|表达数量|ln12-902\n1|2|Let us/draw/a lighthouse.|我们画一座灯塔吧。|邀请同伴一起做用let us|画海边景色|ln12-903\n1|2|I/am/a dancer.|我是一名舞者。|职业前面加冠词|自我介绍|ln12-904\n1|2|Is/your spoon/red?|你的勺子是红色的吗？|先问物品再放颜色|打听颜色|ln12-905\n1|2|The monkeys/are/asleep.|那些猴子睡着了。|描述多个动物要用are|观察状态|ln12-906\n1|2|Show me/your/ball.|给我看看你的球。|指令以show开头|指给同伴|ln12-907\n1|2|Pass me/the grape/please.|请把那颗葡萄递给我。|请递给我用pass me|餐桌分享|ln12-900\n1|2|That fan/is/hers.|那把扇子是她的。|先说物品再说谁的|找到主人|ln12-901\n1|2|I see/two more/hens.|我又看到两只母鸡。|先说动物再说多少|表达数量|ln12-902\n1|2|Let us/draw/a reef.|我们画一片礁石吧。|邀请同伴一起做用let us|画海边景色|ln12-903\n1|2|I/am/a runner.|我是一名跑步选手。|职业前面加冠词|自我介绍|ln12-904\n1|2|Is/your camera/red?|你的相机是红色的吗？|先问物品再放颜色|打听颜色|ln12-905\n1|2|The tigers/are/asleep.|那些老虎睡着了。|描述多个动物要用are|观察状态|ln12-906\n1|2|Show me/your/shoe box.|给我看看你的鞋盒。|指令以show开头|指给同伴|ln12-907\n1|2|Pass me/the carrot/please.|请把那根胡萝卜递给我。|请递给我用pass me|餐桌分享|ln12-900\n1|2|That watch/is/hers.|那块手表是她的。|先说物品再说谁的|找到主人|ln12-901\n1|2|I see/two more/hamsters.|我又看到两只仓鼠。|先说动物再说多少|表达数量|ln12-902\n1|2|Let us/draw/a canoe.|我们画一艘独木舟吧。|邀请同伴一起做用let us|画海边景色|ln12-903\n1|2|I/am/a doctor.|我是一名医生。|职业前面加冠词|自我介绍|ln12-904\n1|2|Is/your cup/red?|你的杯子是红色的吗？|先问物品再放颜色|打听颜色|ln12-905\n1|2|The hens/are/asleep.|那些母鸡睡着了。|描述多个动物要用are|观察状态|ln12-906\n1|2|Show me/your/toy.|给我看看你的玩具。|指令以show开头|指给同伴|ln12-907\n1|2|Pass me/the pear/please.|请把那个梨递给我。|请递给我用pass me|餐桌分享|ln12-900\n1|2|That notebook/is/hers.|那本笔记本是她的。|先说物品再说谁的|找到主人|ln12-901\n1|2|I see/two more/puppies.|我又看到两只小狗。|先说动物再说多少|表达数量|ln12-902\n1|2|Let us/draw/a beach.|我们画一片沙滩吧。|邀请同伴一起做用let us|画海边景色|ln12-903\n1|2|I/am/a firefighter.|我是一名消防员。|职业前面加冠词|自我介绍|ln12-904\n1|2|Is/your book/red?|你的书是红色的吗？|先问物品再放颜色|打听颜色|ln12-905\n1|2|The seals/are/asleep.|那些海豹睡着了。|描述多个动物要用are|观察状态|ln12-906\n1|2|Show me/your/block.|给我看看你的积木。|指令以show开头|指给同伴|ln12-907\n1|2|Pass me/the melon/please.|请把那个甜瓜递给我。|请递给我用pass me|餐桌分享|ln12-900\n1|2|That plate/is/hers.|那个盘子是她的。|先说物品再说谁的|找到主人|ln12-901\n1|2|I see/two more/pandas.|我又看到两只熊猫。|先说动物再说多少|表达数量|ln12-902\n1|2|Let us/draw/a sailboat.|我们画一艘帆船吧。|邀请同伴一起做用let us|画海边景色|ln12-903\n1|2|I/am/a scientist.|我是一名科学家。|职业前面加冠词|自我介绍|ln12-904\n1|2|Is/your card/red?|你的卡片是红色的吗？|先问物品再放颜色|打听颜色|ln12-905\n1|2|The hamsters/are/asleep.|那些仓鼠睡着了。|描述多个动物要用are|观察状态|ln12-906\n1|2|Show me/your/kite.|给我看看你的风筝。|指令以show开头|指给同伴|ln12-907\n1|2|Pass me/the strawberry/please.|请把那颗草莓递给我。|请递给我用pass me|餐桌分享|ln12-900\n1|2|That gift/is/hers.|那份礼物是她的。|先说物品再说谁的|找到主人|ln12-901\n1|2|I see/two more/giraffes.|我又看到两只长颈鹿。|先说动物再说多少|表达数量|ln12-902\n1|2|Let us/draw/a buoy.|我们画一个浮标吧。|邀请同伴一起做用let us|画海边景色|ln12-903\n1|2|I/am/an inventor.|我是一名发明家。|职业前面加冠词|自我介绍|ln12-904\n1|2|Is/your watch/red?|你的手表是红色的吗？|先问物品再放颜色|打听颜色|ln12-905\n1|2|The giraffes/are/asleep.|那些长颈鹿睡着了。|描述多个动物要用are|观察状态|ln12-906\n1|2|Show me/your/dress.|给我看看你的连衣裙。|指令以show开头|指给同伴|ln12-907\n1|2|Pass me/the pumpkin/please.|请把那个南瓜递给我。|请递给我用pass me|餐桌分享|ln12-900\n1|2|That bell/is/hers.|那个铃铛是她的。|先说物品再说谁的|找到主人|ln12-901\n1|2|I see/two more/penguins.|我又看到两只企鹅。|先说动物再说多少|表达数量|ln12-902\n1|2|Let us/draw/a starfish.|我们画一只海星吧。|邀请同伴一起做用let us|画海边景色|ln12-903\n1|2|I/am/a coach.|我是一名教练。|职业前面加冠词|自我介绍|ln12-904\n1|2|Is/your stamp/red?|你的邮票是红色的吗？|先问物品再放颜色|打听颜色|ln12-905\n1|2|The frogs/are/asleep.|那些青蛙睡着了。|描述多个动物要用are|观察状态|ln12-906\n1|2|Show me/your/umbrella.|给我看看你的伞。|指令以show开头|指给同伴|ln12-907\n1|2|Pass me/the tomato/please.|请把那个番茄递给我。|请递给我用pass me|餐桌分享|ln12-900\n1|2|That coat/is/hers.|那件外套是她的。|先说物品再说谁的|找到主人|ln12-901\n1|2|I see/two more/turtles.|我又看到两只乌龟。|先说动物再说多少|表达数量|ln12-902\n1|2|Let us/draw/a submarine.|我们画一艘潜艇吧。|邀请同伴一起做用let us|画海边景色|ln12-903\n1|2|I/am/a pianist.|我是一名钢琴家。|职业前面加冠词|自我介绍|ln12-904\n1|2|Is/your gift/red?|你的礼物是红色的吗？|先问物品再放颜色|打听颜色|ln12-905\n1|2|The camels/are/asleep.|那些骆驼睡着了。|描述多个动物要用are|观察状态|ln12-906\n1|2|Show me/your/jacket.|给我看看你的夹克。|指令以show开头|指给同伴|ln12-907\n1|2|Pass me/the plum/please.|请把那个李子递给我。|请递给我用pass me|餐桌分享|ln12-900\n1|2|That ring/is/hers.|那枚戒指是她的。|先说物品再说谁的|找到主人|ln12-901\n1|2|I see/two more/cats.|我又看到两只猫。|先说动物再说多少|表达数量|ln12-902\n1|2|Let us/draw/a fin.|我们画一片鱼鳍吧。|邀请同伴一起做用let us|画海边景色|ln12-903\n1|2|I/am/a painter.|我是一名油画家。|职业前面加冠词|自我介绍|ln12-904\n1|2|Is/your sticker/red?|你的贴纸是红色的吗？|先问物品再放颜色|打听颜色|ln12-905\n1|2|The penguins/are/asleep.|那些企鹅睡着了。|描述多个动物要用are|观察状态|ln12-906\n1|2|Show me/your/robot.|给我看看你的机器人。|指令以show开头|指给同伴|ln12-907\n1|2|Pass me/the banana/please.|请把那根香蕉递给我。|请递给我用pass me|餐桌分享|ln12-900\n1|2|That badge/is/hers.|那枚徽章是她的。|先说物品再说谁的|找到主人|ln12-901\n1|2|I see/two more/otters.|我又看到两只水獭。|先说动物再说多少|表达数量|ln12-902\n1|2|Let us/draw/a cabin.|我们画一间船舱吧。|邀请同伴一起做用let us|画海边景色|ln12-903\n1|2|I/am/a photographer.|我是一名摄影师。|职业前面加冠词|自我介绍|ln12-904\n1|2|Is/your ring/red?|你的戒指是红色的吗？|先问物品再放颜色|打听颜色|ln12-905\n1|2|The zebras/are/asleep.|那些斑马睡着了。|描述多个动物要用are|观察状态|ln12-906\n1|2|Show me/your/toy train.|给我看看你的玩具火车。|指令以show开头|指给同伴|ln12-907\n1|2|Pass me/the mango/please.|请把那个芒果递给我。|请递给我用pass me|餐桌分享|ln12-900\n1|2|That rope/is/hers.|那条绳子是她的。|先说物品再说谁的|找到主人|ln12-901\n1|2|I see/two more/foxes.|我又看到两只狐狸。|先说动物再说多少|表达数量|ln12-902\n1|2|Let us/draw/a dolphin.|我们画一只海豚吧。|邀请同伴一起做用let us|画海边景色|ln12-903\n1|2|I/am/a worker.|我是一名工人。|职业前面加冠词|自我介绍|ln12-904\n1|2|Is/your bell/red?|你的铃铛是红色的吗？|先问物品再放颜色|打听颜色|ln12-905\n1|2|The horses/are/asleep.|那些马睡着了。|描述多个动物要用are|观察状态|ln12-906\n1|2|Show me/your/skirt.|给我看看你的裙子。|指令以show开头|指给同伴|ln12-907\n1|2|Pass me/the egg/please.|请把那枚鸡蛋递给我。|请递给我用pass me|餐桌分享|ln12-900\n1|2|That cup/is/hers.|那个杯子是她的。|先说物品再说谁的|找到主人|ln12-901\n1|2|I see/two more/cows.|我又看到两只奶牛。|先说动物再说多少|表达数量|ln12-902\n1|2|Let us/draw/a net.|我们画一张渔网吧。|邀请同伴一起做用let us|画海边景色|ln12-903\n1|2|I/am/a guide.|我是一名导游。|职业前面加冠词|自我介绍|ln12-904\n1|2|Is/your notebook/red?|你的笔记本是红色的吗？|先问物品再放颜色|打听颜色|ln12-905\n1|2|The elephants/are/asleep.|那些大象睡着了。|描述多个动物要用are|观察状态|ln12-906\n1|2|Show me/your/doll.|给我看看你的玩偶。|指令以show开头|指给同伴|ln12-907\n2|0|May I/borrow/your brush?|我可以借你的刷子吗？|可以向对方借用用may|借用物品|ln20-900\n2|0|The monkey/is/over there.|那只猴子在那边。|先说动物再说位置|营地观察|ln20-901\n2|0|We want/three/dumplings.|我们想要三个饺子。|想要后面说数量|集体点餐|ln20-902\n2|0|I found/an island/today.|我今天发现一座岛。|先说我找到再说物品|发现新物|ln20-903\n2|0|Your glove/is/green.|你的手套是绿色的。|先说物品再说颜色|说出颜色|ln20-904\n2|0|My aunt/is/a painter.|我阿姨是油画家。|职业和冠词放在一起|谈谈家人|ln20-905\n2|0|We can/sing/a song.|我们可以唱歌。|先说谁后说动作|邀请分工|ln20-906\n2|0|Put/the puzzle/here.|把那盒拼图放这里。|动作先于地点|摆好物品|ln20-907\n2|0|May I/borrow/your pen?|我可以借你的钢笔吗？|可以向对方借用用may|借用物品|ln20-900\n2|0|The duck/is/over there.|那只鸭子在那边。|先说动物再说位置|营地观察|ln20-901\n2|0|We want/three/onions.|我们想要三个洋葱。|想要后面说数量|集体点餐|ln20-902\n2|0|I found/a reef/today.|我今天发现一片礁石。|先说我找到再说物品|发现新物|ln20-903\n2|0|Your TV/is/green.|你的电视机是绿色的。|先说物品再说颜色|说出颜色|ln20-904\n2|0|My aunt/is/a coach.|我阿姨是教练。|职业和冠词放在一起|谈谈家人|ln20-905\n2|0|We can/design/a flag.|我们可以设计旗帜。|先说谁后说动作|邀请分工|ln20-906\n2|0|Put/the balloon/here.|把那个气球放这里。|动作先于地点|摆好物品|ln20-907\n2|0|May I/borrow/your coat?|我可以借你的外套吗？|可以向对方借用用may|借用物品|ln20-900\n2|0|The cow/is/over there.|那只奶牛在那边。|先说动物再说位置|营地观察|ln20-901\n2|0|We want/three/potatoes.|我们想要三个土豆。|想要后面说数量|集体点餐|ln20-902\n2|0|I found/a shell/today.|我今天发现一枚贝壳。|先说我找到再说物品|发现新物|ln20-903\n2|0|Your scarf/is/green.|你的围巾是绿色的。|先说物品再说颜色|说出颜色|ln20-904\n2|0|My aunt/is/a guide.|我阿姨是导游。|职业和冠词放在一起|谈谈家人|ln20-905\n2|0|We can/call/the guide.|我们可以联系向导。|先说谁后说动作|邀请分工|ln20-906\n2|0|Put/the fan/here.|把那把扇子放这里。|动作先于地点|摆好物品|ln20-907\n2|0|May I/borrow/your pouch?|我可以借你的小袋吗？|可以向对方借用用may|借用物品|ln20-900\n2|0|The goose/is/over there.|那只鹅在那边。|先说动物再说位置|营地观察|ln20-901\n2|0|We want/three/sandwiches.|我们想要三个三明治。|想要后面说数量|集体点餐|ln20-902\n2|0|I found/a seal/today.|我今天发现一只海豹。|先说我找到再说物品|发现新物|ln20-903\n2|0|Your hat/is/green.|你的帽子是绿色的。|先说物品再说颜色|说出颜色|ln20-904\n2|0|My aunt/is/a runner.|我阿姨是跑步选手。|职业和冠词放在一起|谈谈家人|ln20-905\n2|0|We can/buy/a gift.|我们可以买礼物。|先说谁后说动作|邀请分工|ln20-906\n2|0|Put/the key/here.|把那把钥匙放这里。|动作先于地点|摆好物品|ln20-907\n2|0|May I/borrow/your ruler?|我可以借你的尺子吗？|可以向对方借用用may|借用物品|ln20-900\n2|0|The turtle/is/over there.|那只乌龟在那边。|先说动物再说位置|营地观察|ln20-901\n2|0|We want/three/cherries.|我们想要三颗樱桃。|想要后面说数量|集体点餐|ln20-902\n2|0|I found/a canoe/today.|我今天发现一艘独木舟。|先说我找到再说物品|发现新物|ln20-903\n2|0|Your shelf/is/green.|你的架子是绿色的。|先说物品再说颜色|说出颜色|ln20-904\n2|0|My aunt/is/a pianist.|我阿姨是钢琴家。|职业和冠词放在一起|谈谈家人|ln20-905\n2|0|We can/paint/a boat.|我们可以给小船刷漆。|先说谁后说动作|邀请分工|ln20-906\n2|0|Put/the towel/here.|把那条毛巾放这里。|动作先于地点|摆好物品|ln20-907\n2|0|May I/borrow/your picture?|我可以借你的画吗？|可以向对方借用用may|借用物品|ln20-900\n2|0|The mouse/is/over there.|那只老鼠在那边。|先说动物再说位置|营地观察|ln20-901\n2|0|We want/three/lemons.|我们想要三个柠檬。|想要后面说数量|集体点餐|ln20-902\n2|0|I found/a ferry/today.|我今天发现一艘渡轮。|先说我找到再说物品|发现新物|ln20-903\n2|0|Your dress/is/green.|你的连衣裙是绿色的。|先说物品再说颜色|说出颜色|ln20-904\n2|0|My aunt/is/a musician.|我阿姨是音乐家。|职业和冠词放在一起|谈谈家人|ln20-905\n2|0|We can/build/a tower.|我们可以搭高塔。|先说谁后说动作|邀请分工|ln20-906\n2|0|Put/the gift/here.|把那份礼物放这里。|动作先于地点|摆好物品|ln20-907\n2|0|May I/borrow/your mask?|我可以借你的面具吗？|可以向对方借用用may|借用物品|ln20-900\n2|0|The cat/is/over there.|那只猫在那边。|先说动物再说位置|营地观察|ln20-901\n2|0|We want/three/oranges.|我们想要三个橙子。|想要后面说数量|集体点餐|ln20-902\n2|0|I found/a submarine/today.|我今天发现一艘潜艇。|先说我找到再说物品|发现新物|ln20-903\n2|0|Your jacket/is/green.|你的夹克是绿色的。|先说物品再说颜色|说出颜色|ln20-904\n2|0|My aunt/is/a scientist.|我阿姨是科学家。|职业和冠词放在一起|谈谈家人|ln20-905\n2|0|We can/help/the team.|我们可以帮助队伍。|先说谁后说动作|邀请分工|ln20-906\n2|0|Put/the drum/here.|把那面鼓放这里。|动作先于地点|摆好物品|ln20-907\n2|0|May I/borrow/your camera?|我可以借你的相机吗？|可以向对方借用用may|借用物品|ln20-900\n2|0|The lion/is/over there.|那只狮子在那边。|先说动物再说位置|营地观察|ln20-901\n2|0|We want/three/cucumbers.|我们想要三根黄瓜。|想要后面说数量|集体点餐|ln20-902\n2|0|I found/a beach/today.|我今天发现一片沙滩。|先说我找到再说物品|发现新物|ln20-903\n2|0|Your basket/is/green.|你的篮子是绿色的。|先说物品再说颜色|说出颜色|ln20-904\n2|0|My aunt/is/a sailor.|我阿姨是水手。|职业和冠词放在一起|谈谈家人|ln20-905\n2|0|We can/open/the gate.|我们可以打开大门。|先说谁后说动作|邀请分工|ln20-906\n2|0|Put/the camera/here.|把那台相机放这里。|动作先于地点|摆好物品|ln20-907\n2|0|May I/borrow/your pencil?|我可以借你的铅笔吗？|可以向对方借用用may|借用物品|ln20-900\n2|0|The horse/is/over there.|那只马在那边。|先说动物再说位置|营地观察|ln20-901\n2|0|We want/three/apples.|我们想要三个苹果。|想要后面说数量|集体点餐|ln20-902\n2|0|I found/a sail/today.|我今天发现一张船帆。|先说我找到再说物品|发现新物|ln20-903\n2|0|Your shoe/is/green.|你的鞋是绿色的。|先说物品再说颜色|说出颜色|ln20-904\n2|0|My aunt/is/a photographer.|我阿姨是摄影师。|职业和冠词放在一起|谈谈家人|ln20-905\n2|0|We can/play/outside.|我们可以在外面玩。|先说谁后说动作|邀请分工|ln20-906\n2|0|Put/the button/here.|把那颗纽扣放这里。|动作先于地点|摆好物品|ln20-907\n2|0|May I/borrow/your bottle?|我可以借你的瓶子吗？|可以向对方借用用may|借用物品|ln20-900\n2|0|The puppy/is/over there.|那只小狗在那边。|先说动物再说位置|营地观察|ln20-901\n2|0|We want/three/cakes.|我们想要三块蛋糕。|想要后面说数量|集体点餐|ln20-902\n2|0|I found/a pearl/today.|我今天发现一颗珍珠。|先说我找到再说物品|发现新物|ln20-903\n2|0|Your bed/is/green.|你的床是绿色的。|先说物品再说颜色|说出颜色|ln20-904\n2|0|My aunt/is/a firefighter.|我阿姨是消防员。|职业和冠词放在一起|谈谈家人|ln20-905\n2|0|We can/record/the score.|我们可以记录比分。|先说谁后说动作|邀请分工|ln20-906\n2|0|Put/the coin/here.|把那枚硬币放这里。|动作先于地点|摆好物品|ln20-907\n2|0|May I/borrow/your glove?|我可以借你的手套吗？|可以向对方借用用may|借用物品|ln20-900\n2|0|The bear/is/over there.|那只熊在那边。|先说动物再说位置|营地观察|ln20-901\n2|0|We want/three/mushrooms.|我们想要三朵蘑菇。|想要后面说数量|集体点餐|ln20-902\n2|0|I found/a flag/today.|我今天发现一面旗帜。|先说我找到再说物品|发现新物|ln20-903\n2|0|Your computer/is/green.|你的电脑是绿色的。|先说物品再说颜色|说出颜色|ln20-904\n2|0|My aunt/is/a dentist.|我阿姨是牙医。|职业和冠词放在一起|谈谈家人|ln20-905\n2|0|We can/plan/a trip.|我们可以规划旅行。|先说谁后说动作|邀请分工|ln20-906\n2|0|Put/the fork/here.|把那把叉子放这里。|动作先于地点|摆好物品|ln20-907\n2|0|May I/borrow/your rope?|我可以借你的绳子吗？|可以向对方借用用may|借用物品|ln20-900\n2|0|The giraffe/is/over there.|那只长颈鹿在那边。|先说动物再说位置|营地观察|ln20-901\n2|0|We want/three/peaches.|我们想要三个桃子。|想要后面说数量|集体点餐|ln20-902\n2|0|I found/a seagull/today.|我今天发现一只海鸥。|先说我找到再说物品|发现新物|ln20-903\n2|0|Your radio/is/green.|你的收音机是绿色的。|先说物品再说颜色|说出颜色|ln20-904\n2|0|My aunt/is/a farmer.|我阿姨是农民。|职业和冠词放在一起|谈谈家人|ln20-905\n2|0|We can/organize/a game.|我们可以组织游戏。|先说谁后说动作|邀请分工|ln20-906\n2|0|Put/the robot/here.|把那个机器人放这里。|动作先于地点|摆好物品|ln20-907\n2|0|May I/borrow/your towel?|我可以借你的毛巾吗？|可以向对方借用用may|借用物品|ln20-900\n2|0|The zebra/is/over there.|那只斑马在那边。|先说动物再说位置|营地观察|ln20-901\n2|0|We want/three/melons.|我们想要三个甜瓜。|想要后面说数量|集体点餐|ln20-902\n2|0|I found/a fin/today.|我今天发现一片鱼鳍。|先说我找到再说物品|发现新物|ln20-903\n2|0|Your cap/is/green.|你的鸭舌帽是绿色的。|先说物品再说颜色|说出颜色|ln20-904\n2|0|My aunt/is/an inventor.|我阿姨是发明家。|职业和冠词放在一起|谈谈家人|ln20-905\n2|0|We can/welcome/the team.|我们可以迎接队伍。|先说谁后说动作|邀请分工|ln20-906\n2|0|Put/the watch/here.|把那块手表放这里。|动作先于地点|摆好物品|ln20-907\n2|0|May I/borrow/your whistle?|我可以借你的哨子吗？|可以向对方借用用may|借用物品|ln20-900\n2|0|The chick/is/over there.|那只小鸡在那边。|先说动物再说位置|营地观察|ln20-901\n2|0|We want/three/pineapples.|我们想要三个菠萝。|想要后面说数量|集体点餐|ln20-902\n2|0|I found/a net/today.|我今天发现一张渔网。|先说我找到再说物品|发现新物|ln20-903\n2|0|Your lamp/is/green.|你的灯是绿色的。|先说物品再说颜色|说出颜色|ln20-904\n2|0|My aunt/is/a player.|我阿姨是选手。|职业和冠词放在一起|谈谈家人|ln20-905\n2|0|We can/tidy/the desks.|我们可以整理桌子。|先说谁后说动作|邀请分工|ln20-906\n2|0|Put/the toy train/here.|把那列玩具火车放这里。|动作先于地点|摆好物品|ln20-907\n2|0|May I/borrow/your stamp?|我可以借你的邮票吗？|可以向对方借用用may|借用物品|ln20-900\n2|0|The elephant/is/over there.|那只大象在那边。|先说动物再说位置|营地观察|ln20-901\n2|0|We want/three/eggs.|我们想要三枚鸡蛋。|想要后面说数量|集体点餐|ln20-902\n2|0|I found/a whale/today.|我今天发现一头鲸。|先说我找到再说物品|发现新物|ln20-903\n2|0|Your sock/is/green.|你的袜子是绿色的。|先说物品再说颜色|说出颜色|ln20-904\n2|0|My aunt/is/an astronaut.|我阿姨是宇航员。|职业和冠词放在一起|谈谈家人|ln20-905\n2|0|We can/tell/a joke.|我们可以讲笑话。|先说谁后说动作|邀请分工|ln20-906\n2|0|Put/the bowl/here.|把那个碗放这里。|动作先于地点|摆好物品|ln20-907\n2|1|I/like drawing/turtles.|我喜欢画乌龟。|主语之后用like|画动物画|ln21-900\n2|1|What color/is/the reef?|这片礁石是什么颜色？|先问什么颜色|询问颜色|ln21-901\n2|1|Let us/go/to the shop.|咱们去商店吧。|先说邀请再说去处|一起参观|ln21-902\n2|1|We/need/four/pumpkins.|我们需要四个南瓜。|主语放在句首|食品采购|ln21-903\n2|1|Is/this crayon/for/me?|这支蜡笔是给我的吗？|用is开头提问|询问物品|ln21-904\n2|1|You/can/collect/leaves.|你可以收集树叶。|说可以做什么时动作在后面|小组观察|ln21-905\n2|1|Let us/share/a story/together.|我们一起分享故事吧。|一起来做用let us|一起工作|ln21-906\n2|1|That/is/his/basket.|那是他的篮子。|物品放在所属人后面|物品主人|ln21-907\n2|1|I/like drawing/monkeys.|我喜欢画猴子。|主语之后用like|画动物画|ln21-900\n2|1|What color/is/the fin?|这片鱼鳍是什么颜色？|先问什么颜色|询问颜色|ln21-901\n2|1|Let us/go/to the beach.|咱们去海滩吧。|先说邀请再说去处|一起参观|ln21-902\n2|1|We/need/four/cucumbers.|我们需要四根黄瓜。|主语放在句首|食品采购|ln21-903\n2|1|Is/this map/for/me?|这张地图是给我的吗？|用is开头提问|询问物品|ln21-904\n2|1|You/can/study/the stars.|你可以研究星星。|说可以做什么时动作在后面|小组观察|ln21-905\n2|1|Let us/measure/rain/together.|我们一起测量雨量吧。|一起来做用let us|一起工作|ln21-906\n2|1|That/is/his/bed.|那是他的床。|物品放在所属人后面|物品主人|ln21-907\n2|1|I/like drawing/horses.|我喜欢画马。|主语之后用like|画动物画|ln21-900\n2|1|What color/is/the whale?|这头鲸是什么颜色？|先问什么颜色|询问颜色|ln21-901\n2|1|Let us/go/to the zoo.|咱们去动物园吧。|先说邀请再说去处|一起参观|ln21-902\n2|1|We/need/four/melons.|我们需要四个甜瓜。|主语放在句首|食品采购|ln21-903\n2|1|Is/this umbrella/for/me?|这把伞是给我的吗？|用is开头提问|询问物品|ln21-904\n2|1|You/can/test/a raft.|你可以测试木筏。|说可以做什么时动作在后面|小组观察|ln21-905\n2|1|Let us/draw/a cell/together.|我们一起画细胞吧。|一起来做用let us|一起工作|ln21-906\n2|1|That/is/his/shoe.|那是他的鞋。|物品放在所属人后面|物品主人|ln21-907\n2|1|I/like drawing/pigs.|我喜欢画猪。|主语之后用like|画动物画|ln21-900\n2|1|What color/is/the harbor?|这座港口是什么颜色？|先问什么颜色|询问颜色|ln21-901\n2|1|Let us/go/to the market.|咱们去市场吧。|先说邀请再说去处|一起参观|ln21-902\n2|1|We/need/four/mushrooms.|我们需要四朵蘑菇。|主语放在句首|食品采购|ln21-903\n2|1|Is/this bell/for/me?|这个铃铛是给我的吗？|用is开头提问|询问物品|ln21-904\n2|1|You/can/copy/the chart.|你可以抄录图表。|说可以做什么时动作在后面|小组观察|ln21-905\n2|1|Let us/prepare/lunch/together.|我们一起准备午餐吧。|一起来做用let us|一起工作|ln21-906\n2|1|That/is/his/skirt.|那是他的裙子。|物品放在所属人后面|物品主人|ln21-907\n2|1|I/like drawing/bears.|我喜欢画熊。|主语之后用like|画动物画|ln21-900\n2|1|What color/is/the submarine?|这艘潜艇是什么颜色？|先问什么颜色|询问颜色|ln21-901\n2|1|Let us/go/to the clinic.|咱们去诊所吧。|先说邀请再说去处|一起参观|ln21-902\n2|1|We/need/four/mangoes.|我们需要四个芒果。|主语放在句首|食品采购|ln21-903\n2|1|Is/this brush/for/me?|这把刷子是给我的吗？|用is开头提问|询问物品|ln21-904\n2|1|You/can/measure/the tail.|你可以测量尾巴。|说可以做什么时动作在后面|小组观察|ln21-905\n2|1|Let us/start/the game/together.|我们一起开始游戏吧。|一起来做用let us|一起工作|ln21-906\n2|1|That/is/his/lamp.|那是他的灯。|物品放在所属人后面|物品主人|ln21-907\n2|1|I/like drawing/goats.|我喜欢画山羊。|主语之后用like|画动物画|ln21-900\n2|1|What color/is/the sailboat?|这艘帆船是什么颜色？|先问什么颜色|询问颜色|ln21-901\n2|1|Let us/go/to the library.|咱们去图书馆吧。|先说邀请再说去处|一起参观|ln21-902\n2|1|We/need/four/peaches.|我们需要四个桃子。|主语放在句首|食品采购|ln21-903\n2|1|Is/this camera/for/me?|这台相机是给我的吗？|用is开头提问|询问物品|ln21-904\n2|1|You/can/count/the seals.|你可以数海豹。|说可以做什么时动作在后面|小组观察|ln21-905\n2|1|Let us/open/the gate/together.|我们一起打开大门吧。|一起来做用let us|一起工作|ln21-906\n2|1|That/is/his/umbrella.|那是他的伞。|物品放在所属人后面|物品主人|ln21-907\n2|1|I/like drawing/giraffes.|我喜欢画长颈鹿。|主语之后用like|画动物画|ln21-900\n2|1|What color/is/the cabin?|这间船舱是什么颜色？|先问什么颜色|询问颜色|ln21-901\n2|1|Let us/go/to the school.|咱们去学校吧。|先说邀请再说去处|一起参观|ln21-902\n2|1|We/need/four/onions.|我们需要四个洋葱。|主语放在句首|食品采购|ln21-903\n2|1|Is/this ribbon/for/me?|这条丝带是给我的吗？|用is开头提问|询问物品|ln21-904\n2|1|You/can/paint/the boat.|你可以给船上色。|说可以做什么时动作在后面|小组观察|ln21-905\n2|1|Let us/count/the votes/together.|我们一起计票吧。|一起来做用let us|一起工作|ln21-906\n2|1|That/is/his/radio.|那是他的收音机。|物品放在所属人后面|物品主人|ln21-907\n2|1|I/like drawing/tigers.|我喜欢画老虎。|主语之后用like|画动物画|ln21-900\n2|1|What color/is/the flag?|这面旗帜是什么颜色？|先问什么颜色|询问颜色|ln21-901\n2|1|Let us/go/to the tunnel.|咱们去隧道吧。|先说邀请再说去处|一起参观|ln21-902\n2|1|We/need/four/potatoes.|我们需要四个土豆。|主语放在句首|食品采购|ln21-903\n2|1|Is/this bag/for/me?|这个包是给我的吗？|用is开头提问|询问物品|ln21-904\n2|1|You/can/visit/the bay.|你可以游览海湾。|说可以做什么时动作在后面|小组观察|ln21-905\n2|1|Let us/wash/the cups/together.|我们一起洗杯子吧。|一起来做用let us|一起工作|ln21-906\n2|1|That/is/his/door.|那是他的门。|物品放在所属人后面|物品主人|ln21-907\n2|1|I/like drawing/cats.|我喜欢画猫。|主语之后用like|画动物画|ln21-900\n2|1|What color/is/the bay?|这处海湾是什么颜色？|先问什么颜色|询问颜色|ln21-901\n2|1|Let us/go/to the castle.|咱们去城堡吧。|先说邀请再说去处|一起参观|ln21-902\n2|1|We/need/four/apples.|我们需要四个苹果。|主语放在句首|食品采购|ln21-903\n2|1|Is/this backpack/for/me?|这个背包是给我的吗？|用is开头提问|询问物品|ln21-904\n2|1|You/can/check/the rope.|你可以检查绳子。|说可以做什么时动作在后面|小组观察|ln21-905\n2|1|Let us/study/the sky/together.|我们一起研究天空吧。|一起来做用let us|一起工作|ln21-906\n2|1|That/is/his/jacket.|那是他的夹克。|物品放在所属人后面|物品主人|ln21-907\n2|1|I/like drawing/geese.|我喜欢画鹅。|主语之后用like|画动物画|ln21-900\n2|1|What color/is/the cliff?|这处悬崖是什么颜色？|先问什么颜色|询问颜色|ln21-901\n2|1|Let us/go/to the village.|咱们去村庄吧。|先说邀请再说去处|一起参观|ln21-902\n2|1|We/need/four/sandwiches.|我们需要四个三明治。|主语放在句首|食品采购|ln21-903\n2|1|Is/this whistle/for/me?|这个哨子是给我的吗？|用is开头提问|询问物品|ln21-904\n2|1|You/can/draw/a wave.|你可以画海浪。|说可以做什么时动作在后面|小组观察|ln21-905\n2|1|Let us/test/a magnet/together.|我们一起测试磁铁吧。|一起来做用let us|一起工作|ln21-906\n2|1|That/is/his/shoe box.|那是他的鞋盒。|物品放在所属人后面|物品主人|ln21-907\n2|1|I/like drawing/hens.|我喜欢画母鸡。|主语之后用like|画动物画|ln21-900\n2|1|What color/is/the cave?|这个洞穴是什么颜色？|先问什么颜色|询问颜色|ln21-901\n2|1|Let us/go/to the cafe.|咱们去咖啡馆吧。|先说邀请再说去处|一起参观|ln21-902\n2|1|We/need/four/dumplings.|我们需要四个饺子。|主语放在句首|食品采购|ln21-903\n2|1|Is/this picture/for/me?|这幅画是给我的吗？|用is开头提问|询问物品|ln21-904\n2|1|You/can/clean/the deck.|你可以打扫甲板。|说可以做什么时动作在后面|小组观察|ln21-905\n2|1|Let us/return/the books/together.|我们一起还书吧。|一起来做用let us|一起工作|ln21-906\n2|1|That/is/his/dress.|那是他的连衣裙。|物品放在所属人后面|物品主人|ln21-907\n2|1|I/like drawing/otters.|我喜欢画水獭。|主语之后用like|画动物画|ln21-900\n2|1|What color/is/the buoy?|这个浮标是什么颜色？|先问什么颜色|询问颜色|ln21-901\n2|1|Let us/go/to the harbor.|咱们去港口吧。|先说邀请再说去处|一起参观|ln21-902\n2|1|We/need/four/cookies.|我们需要四块饼干。|主语放在句首|食品采购|ln21-903\n2|1|Is/this notebook/for/me?|这本笔记本是给我的吗？|用is开头提问|询问物品|ln21-904\n2|1|You/can/name/the boat.|你可以给船取名。|说可以做什么时动作在后面|小组观察|ln21-905\n2|1|Let us/lead/the group/together.|我们一起带队吧。|一起来做用let us|一起工作|ln21-906\n2|1|That/is/his/boot.|那是他的靴子。|物品放在所属人后面|物品主人|ln21-907\n2|1|I/like drawing/wolves.|我喜欢画狼。|主语之后用like|画动物画|ln21-900\n2|1|What color/is/the pearl?|这颗珍珠是什么颜色？|先问什么颜色|询问颜色|ln21-901\n2|1|Let us/go/to the park.|咱们去公园吧。|先说邀请再说去处|一起参观|ln21-902\n2|1|We/need/four/eggs.|我们需要四枚鸡蛋。|主语放在句首|食品采购|ln21-903\n2|1|Is/this scarf/for/me?|这条围巾是给我的吗？|用is开头提问|询问物品|ln21-904\n2|1|You/can/follow/the path.|你可以沿小路走。|说可以做什么时动作在后面|小组观察|ln21-905\n2|1|Let us/test/the idea/together.|我们一起检验想法吧。|一起来做用let us|一起工作|ln21-906\n2|1|That/is/his/belt.|那是他的腰带。|物品放在所属人后面|物品主人|ln21-907\n2|1|I/like drawing/pandas.|我喜欢画熊猫。|主语之后用like|画动物画|ln21-900\n2|1|What color/is/the sail?|这张船帆是什么颜色？|先问什么颜色|询问颜色|ln21-901\n2|1|Let us/go/to the garden.|咱们去花园吧。|先说邀请再说去处|一起参观|ln21-902\n2|1|We/need/four/cherries.|我们需要四颗樱桃。|主语放在句首|食品采购|ln21-903\n2|1|Is/this stamp/for/me?|这枚邮票是给我的吗？|用is开头提问|询问物品|ln21-904\n2|1|You/can/carry/the box.|你可以搬箱子。|说可以做什么时动作在后面|小组观察|ln21-905\n2|1|Let us/measure/the fish/together.|我们一起测量鱼身吧。|一起来做用let us|一起工作|ln21-906\n2|1|That/is/his/piano.|那是他的钢琴。|物品放在所属人后面|物品主人|ln21-907\n2|1|I/like drawing/mice.|我喜欢画老鼠。|主语之后用like|画动物画|ln21-900\n2|1|What color/is/the island?|这座岛是什么颜色？|先问什么颜色|询问颜色|ln21-901\n2|1|Let us/go/to the hotel.|咱们去酒店吧。|先说邀请再说去处|一起参观|ln21-902\n2|1|We/need/four/grapes.|我们需要四颗葡萄。|主语放在句首|食品采购|ln21-903\n2|1|Is/this pouch/for/me?|这个小袋是给我的吗？|用is开头提问|询问物品|ln21-904\n2|1|You/can/count/the crabs.|你可以数螃蟹。|说可以做什么时动作在后面|小组观察|ln21-905\n2|1|Let us/weigh/the box/together.|我们一起给箱子称重吧。|一起来做用let us|一起工作|ln21-906\n2|1|That/is/his/sweater.|那是他的毛衣。|物品放在所属人后面|物品主人|ln21-907\n2|2|Is/your mother/a musician/too?|你妈妈也是音乐家吗？|先放问句里的is|询问职业|ln22-900\n2|2|What/are/the tigers/doing?|那些老虎在做什么？|用what问正在做什么|动物观察|ln22-901\n2|2|The pencil/is/in/my bag.|那支铅笔在我的包里。|地点放在物品后面|物品位置|ln22-902\n2|2|Would/you/like/a melon?|你想吃一个甜瓜吗？|先问愿不愿意|邀请品尝|ln22-903\n2|2|We/are/testing/the wheel.|我们正在测试车轮。|先说谁再提正在做的事|观察记录|ln22-904\n2|2|Can/you/see/that sail?|你能看到那张船帆吗？|用can提问再说看什么|看图问答|ln22-905\n2|2|They/will/open/the gate.|他们将要打开大门。|将来做用will加原形|班级活动|ln22-906\n2|2|Where/is/the nearest/shop?|最近的商店在哪里？|先用where打听位置|询问路线|ln22-907\n2|2|Is/your mother/an actor/too?|你妈妈也是演员吗？|先放问句里的is|询问职业|ln22-900\n2|2|What/are/the dogs/doing?|那些狗在做什么？|用what问正在做什么|动物观察|ln22-901\n2|2|The coin/is/in/my bag.|那枚硬币在我的包里。|地点放在物品后面|物品位置|ln22-902\n2|2|Would/you/like/a cake?|你想吃一块蛋糕吗？|先问愿不愿意|邀请品尝|ln22-903\n2|2|We/are/drawing/a cell.|我们正在画细胞。|先说谁再提正在做的事|观察记录|ln22-904\n2|2|Can/you/see/that island?|你能看到那座岛吗？|用can提问再说看什么|看图问答|ln22-905\n2|2|They/will/call/the guide.|他们将要联系向导。|将来做用will加原形|班级活动|ln22-906\n2|2|Where/is/the nearest/aquarium?|最近的水族馆在哪里？|先用where打听位置|询问路线|ln22-907\n2|2|Is/your mother/a farmer/too?|你妈妈也是农民吗？|先放问句里的is|询问职业|ln22-900\n2|2|What/are/the seals/doing?|那些海豹在做什么？|用what问正在做什么|动物观察|ln22-901\n2|2|The map/is/in/my bag.|那张地图在我的包里。|地点放在物品后面|物品位置|ln22-902\n2|2|Would/you/like/a pear?|你想吃一个梨吗？|先问愿不愿意|邀请品尝|ln22-903\n2|2|We/are/measuring/the fish.|我们正在测量鱼身。|先说谁再提正在做的事|观察记录|ln22-904\n2|2|Can/you/see/that wave?|你能看到那道海浪吗？|用can提问再说看什么|看图问答|ln22-905\n2|2|They/will/carry/the box.|他们将要搬箱子。|将来做用will加原形|班级活动|ln22-906\n2|2|Where/is/the nearest/pool?|最近的水池在哪里？|先用where打听位置|询问路线|ln22-907\n2|2|Is/your mother/an engineer/too?|你妈妈也是工程师吗？|先放问句里的is|询问职业|ln22-900\n2|2|What/are/the goats/doing?|那些山羊在做什么？|用what问正在做什么|动物观察|ln22-901\n2|2|The box/is/in/my bag.|那个盒子在我的包里。|地点放在物品后面|物品位置|ln22-902\n2|2|Would/you/like/a strawberry?|你想吃一颗草莓吗？|先问愿不愿意|邀请品尝|ln22-903\n2|2|We/are/moving/the lamp.|我们正在移动台灯。|先说谁再提正在做的事|观察记录|ln22-904\n2|2|Can/you/see/that seagull?|你能看到那只海鸥吗？|用can提问再说看什么|看图问答|ln22-905\n2|2|They/will/share/a story.|他们将要分享故事。|将来做用will加原形|班级活动|ln22-906\n2|2|Where/is/the nearest/tower?|最近的塔在哪里？|先用where打听位置|询问路线|ln22-907\n2|2|Is/your mother/a pilot/too?|你妈妈也是飞行员吗？|先放问句里的is|询问职业|ln22-900\n2|2|What/are/the wolves/doing?|那些狼在做什么？|用what问正在做什么|动物观察|ln22-901\n2|2|The brush/is/in/my bag.|那把刷子在我的包里。|地点放在物品后面|物品位置|ln22-902\n2|2|Would/you/like/a pumpkin?|你想吃一个南瓜吗？|先问愿不愿意|邀请品尝|ln22-903\n2|2|We/are/planting/a seed.|我们正在播种。|先说谁再提正在做的事|观察记录|ln22-904\n2|2|Can/you/see/that whale?|你能看到那头鲸吗？|用can提问再说看什么|看图问答|ln22-905\n2|2|They/will/name/the boat.|他们将要给船取名。|将来做用will加原形|班级活动|ln22-906\n2|2|Where/is/the nearest/zoo?|最近的动物园在哪里？|先用where打听位置|询问路线|ln22-907\n2|2|Is/your mother/a reporter/too?|你妈妈也是记者吗？|先放问句里的is|询问职业|ln22-900\n2|2|What/are/the kangaroos/doing?|那些袋鼠在做什么？|用what问正在做什么|动物观察|ln22-901\n2|2|The notebook/is/in/my bag.|那本笔记本在我的包里。|地点放在物品后面|物品位置|ln22-902\n2|2|Would/you/like/an apple?|你想吃一个苹果吗？|先问愿不愿意|邀请品尝|ln22-903\n2|2|We/are/recording/the date.|我们正在记录日期。|先说谁再提正在做的事|观察记录|ln22-904\n2|2|Can/you/see/that cliff?|你能看到那处悬崖吗？|用can提问再说看什么|看图问答|ln22-905\n2|2|They/will/count/the crabs.|他们将要数螃蟹。|将来做用will加原形|班级活动|ln22-906\n2|2|Where/is/the nearest/farm?|最近的农场在哪里？|先用where打听位置|询问路线|ln22-907\n2|2|Is/your mother/a pianist/too?|你妈妈也是钢琴家吗？|先放问句里的is|询问职业|ln22-900\n2|2|What/are/the snakes/doing?|那些蛇在做什么？|用what问正在做什么|动物观察|ln22-901\n2|2|The stamp/is/in/my bag.|那枚邮票在我的包里。|地点放在物品后面|物品位置|ln22-902\n2|2|Would/you/like/a pancake?|你想吃一块薄饼吗？|先问愿不愿意|邀请品尝|ln22-903\n2|2|We/are/heating/the water.|我们正在给水加热。|先说谁再提正在做的事|观察记录|ln22-904\n2|2|Can/you/see/that anchor?|你能看到那个船锚吗？|用can提问再说看什么|看图问答|ln22-905\n2|2|They/will/finish/the job.|他们将要完成任务。|将来做用will加原形|班级活动|ln22-906\n2|2|Where/is/the nearest/school?|最近的学校在哪里？|先用where打听位置|询问路线|ln22-907\n2|2|Is/your mother/a teacher/too?|你妈妈也是老师吗？|先放问句里的is|询问职业|ln22-900\n2|2|What/are/the geese/doing?|那些鹅在做什么？|用what问正在做什么|动物观察|ln22-901\n2|2|The eraser/is/in/my bag.|那块橡皮在我的包里。|地点放在物品后面|物品位置|ln22-902\n2|2|Would/you/like/a mango?|你想吃一个芒果吗？|先问愿不愿意|邀请品尝|ln22-903\n2|2|We/are/testing/the water.|我们正在检测水质。|先说谁再提正在做的事|观察记录|ln22-904\n2|2|Can/you/see/that seal?|你能看到那只海豹吗？|用can提问再说看什么|看图问答|ln22-905\n2|2|They/will/collect/shells.|他们将要收集贝壳。|将来做用will加原形|班级活动|ln22-906\n2|2|Where/is/the nearest/tunnel?|最近的隧道在哪里？|先用where打听位置|询问路线|ln22-907\n2|2|Is/your mother/a dancer/too?|你妈妈也是舞者吗？|先放问句里的is|询问职业|ln22-900\n2|2|What/are/the lions/doing?|那些狮子在做什么？|用what问正在做什么|动物观察|ln22-901\n2|2|The whistle/is/in/my bag.|那个哨子在我的包里。|地点放在物品后面|物品位置|ln22-902\n2|2|Would/you/like/an egg?|你想吃一枚鸡蛋吗？|先问愿不愿意|邀请品尝|ln22-903\n2|2|We/are/testing/the idea.|我们正在检验想法。|先说谁再提正在做的事|观察记录|ln22-904\n2|2|Can/you/see/that raft?|你能看到那只木筏吗？|用can提问再说看什么|看图问答|ln22-905\n2|2|They/will/follow/the path.|他们将要沿小路走。|将来做用will加原形|班级活动|ln22-906\n2|2|Where/is/the nearest/village?|最近的村庄在哪里？|先用where打听位置|询问路线|ln22-907\n2|2|Is/your mother/a runner/too?|你妈妈也是跑步选手吗？|先放问句里的is|询问职业|ln22-900\n2|2|What/are/the chicks/doing?|那些小鸡在做什么？|用what问正在做什么|动物观察|ln22-901\n2|2|The coat/is/in/my bag.|那件外套在我的包里。|地点放在物品后面|物品位置|ln22-902\n2|2|Would/you/like/a cookie?|你想吃一块饼干吗？|先问愿不愿意|邀请品尝|ln22-903\n2|2|We/are/observing/the ants.|我们正在观察蚂蚁。|先说谁再提正在做的事|观察记录|ln22-904\n2|2|Can/you/see/that cabin?|你能看到那间船舱吗？|用can提问再说看什么|看图问答|ln22-905\n2|2|They/will/wash/the cups.|他们将要洗杯子。|将来做用will加原形|班级活动|ln22-906\n2|2|Where/is/the nearest/theater?|最近的剧院在哪里？|先用where打听位置|询问路线|ln22-907\n2|2|Is/your mother/a guide/too?|你妈妈也是导游吗？|先放问句里的is|询问职业|ln22-900\n2|2|What/are/the mice/doing?|那些老鼠在做什么？|用what问正在做什么|动物观察|ln22-901\n2|2|The pen/is/in/my bag.|那支钢笔在我的包里。|地点放在物品后面|物品位置|ln22-902\n2|2|Would/you/like/a peach?|你想吃一个桃子吗？|先问愿不愿意|邀请品尝|ln22-903\n2|2|We/are/comparing/rocks.|我们正在比较岩石。|先说谁再提正在做的事|观察记录|ln22-904\n2|2|Can/you/see/that submarine?|你能看到那艘潜艇吗？|用can提问再说看什么|看图问答|ln22-905\n2|2|They/will/plan/a trip.|他们将要规划旅行。|将来做用will加原形|班级活动|ln22-906\n2|2|Where/is/the nearest/classroom?|最近的教室在哪里？|先用where打听位置|询问路线|ln22-907\n2|2|Is/your mother/an astronaut/too?|你妈妈也是宇航员吗？|先放问句里的is|询问职业|ln22-900\n2|2|What/are/the rabbits/doing?|那些兔子在做什么？|用what问正在做什么|动物观察|ln22-901\n2|2|The glove/is/in/my bag.|那只手套在我的包里。|地点放在物品后面|物品位置|ln22-902\n2|2|Would/you/like/a banana?|你想吃一根香蕉吗？|先问愿不愿意|邀请品尝|ln22-903\n2|2|We/are/observing/the ice.|我们正在观察冰块。|先说谁再提正在做的事|观察记录|ln22-904\n2|2|Can/you/see/that canoe?|你能看到那艘独木舟吗？|用can提问再说看什么|看图问答|ln22-905\n2|2|They/will/test/the light.|他们将要测试灯光。|将来做用will加原形|班级活动|ln22-906\n2|2|Where/is/the nearest/castle?|最近的城堡在哪里？|先用where打听位置|询问路线|ln22-907\n2|2|Is/your mother/a designer/too?|你妈妈也是设计师吗？|先放问句里的is|询问职业|ln22-900\n2|2|What/are/the pigs/doing?|那些猪在做什么？|用what问正在做什么|动物观察|ln22-901\n2|2|The sticker/is/in/my bag.|那张贴纸在我的包里。|地点放在物品后面|物品位置|ln22-902\n2|2|Would/you/like/a cherry?|你想吃一颗樱桃吗？|先问愿不愿意|邀请品尝|ln22-903\n2|2|We/are/tracing/a shadow.|我们正在描画影子。|先说谁再提正在做的事|观察记录|ln22-904\n2|2|Can/you/see/that cave?|你能看到那个洞穴吗？|用can提问再说看什么|看图问答|ln22-905\n2|2|They/will/welcome/the team.|他们将要迎接队伍。|将来做用will加原形|班级活动|ln22-906\n2|2|Where/is/the nearest/cave?|最近的洞穴在哪里？|先用where打听位置|询问路线|ln22-907\n2|2|Is/your mother/a vet/too?|你妈妈也是兽医吗？|先放问句里的is|询问职业|ln22-900\n2|2|What/are/the puppies/doing?|那些小狗在做什么？|用what问正在做什么|动物观察|ln22-901\n2|2|The ruler/is/in/my bag.|那把尺子在我的包里。|地点放在物品后面|物品位置|ln22-902\n2|2|Would/you/like/a carrot?|你想吃一根胡萝卜吗？|先问愿不愿意|邀请品尝|ln22-903\n2|2|We/are/sorting/the rocks.|我们正在给岩石分类。|先说谁再提正在做的事|观察记录|ln22-904\n2|2|Can/you/see/that crab?|你能看到那只螃蟹吗？|用can提问再说看什么|看图问答|ln22-905\n2|2|They/will/check/the map.|他们将要核对地图。|将来做用will加原形|班级活动|ln22-906\n2|2|Where/is/the nearest/cafe?|最近的咖啡馆在哪里？|先用where打听位置|询问路线|ln22-907\n2|2|Is/your mother/a worker/too?|你妈妈也是工人吗？|先放问句里的is|询问职业|ln22-900\n2|2|What/are/the cows/doing?|那些奶牛在做什么？|用what问正在做什么|动物观察|ln22-901\n2|2|The crayon/is/in/my bag.|那支蜡笔在我的包里。|地点放在物品后面|物品位置|ln22-902\n2|2|Would/you/like/a coconut?|你想吃一个椰子吗？|先问愿不愿意|邀请品尝|ln22-903\n2|2|We/are/counting/the seeds.|我们正在数种子。|先说谁再提正在做的事|观察记录|ln22-904\n2|2|Can/you/see/that lighthouse?|你能看到那座灯塔吗？|用can提问再说看什么|看图问答|ln22-905\n2|2|They/will/check/the rope.|他们将要检查绳子。|将来做用will加原形|班级活动|ln22-906\n2|2|Where/is/the nearest/lighthouse?|最近的灯塔在哪里？|先用where打听位置|询问路线|ln22-907\n3|0|Meet/me/at/the lighthouse.|在灯塔跟我碰面。|约好见面的地点放后面|约定地方|ln30-900\n3|0|The elephants/are/playing/together.|那些大象在一起玩。|用主语开头再说动作|活动观察|ln30-901\n3|0|Whose/umbrella/is/that?|那是哪个人的伞？|先问谁的再说物品|询问失物|ln30-902\n3|0|Do/you/like/drawing nets?|你喜欢画渔网吗？|用do开头问对方喜好|兴趣询问|ln30-903\n3|0|Shall/we/borrow/a book?|我们来借书好吗？|先问我们是否可以|建议活动|ln30-904\n3|0|I/want to/visit/the pier.|我想参观栈桥。|想做某事用want to|询问计划|ln30-905\n3|0|There/are/not/any onions.|一个洋葱也没有。|一件也没有用not any|否定数量|ln30-906\n3|0|Mia/wants/to be/an astronaut.|米娅想当宇航员。|先说想成为什么再跟职业|理想职业|ln30-907\n3|0|Meet/me/at/the clinic.|在诊所跟我碰面。|约好见面的地点放后面|约定地方|ln30-900\n3|0|The parrots/are/playing/together.|那些鹦鹉在一起玩。|用主语开头再说动作|活动观察|ln30-901\n3|0|Whose/ribbon/is/that?|那是哪个人的丝带？|先问谁的再说物品|询问失物|ln30-902\n3|0|Do/you/like/drawing anchors?|你喜欢画船锚吗？|用do开头问对方喜好|兴趣询问|ln30-903\n3|0|Shall/we/study/the moon?|我们来研究月球好吗？|先问我们是否可以|建议活动|ln30-904\n3|0|I/want to/visit/the bay.|我想游览海湾。|想做某事用want to|询问计划|ln30-905\n3|0|There/are/not/any bananas.|一根香蕉也没有。|一件也没有用not any|否定数量|ln30-906\n3|0|Mia/wants/to be/a photographer.|米娅想当摄影师。|先说想成为什么再跟职业|理想职业|ln30-907\n3|0|Meet/me/at/the bridge.|在桥跟我碰面。|约好见面的地点放后面|约定地方|ln30-900\n3|0|The birds/are/playing/together.|那些鸟在一起玩。|用主语开头再说动作|活动观察|ln30-901\n3|0|Whose/whistle/is/that?|那是哪个人的哨子？|先问谁的再说物品|询问失物|ln30-902\n3|0|Do/you/like/drawing seals?|你喜欢画海豹吗？|用do开头问对方喜好|兴趣询问|ln30-903\n3|0|Shall/we/weigh/the box?|我们来给箱子称重好吗？|先问我们是否可以|建议活动|ln30-904\n3|0|I/want to/name/the boat.|我想给船取名。|想做某事用want to|询问计划|ln30-905\n3|0|There/are/not/any lemons.|一个柠檬也没有。|一件也没有用not any|否定数量|ln30-906\n3|0|Mia/wants/to be/an inventor.|米娅想当发明家。|先说想成为什么再跟职业|理想职业|ln30-907\n3|0|Meet/me/at/the museum.|在博物馆跟我碰面。|约好见面的地点放后面|约定地方|ln30-900\n3|0|The ducks/are/playing/together.|那些鸭子在一起玩。|用主语开头再说动作|活动观察|ln30-901\n3|0|Whose/camera/is/that?|那是哪个人的相机？|先问谁的再说物品|询问失物|ln30-902\n3|0|Do/you/like/drawing islands?|你喜欢画岛吗？|用do开头问对方喜好|兴趣询问|ln30-903\n3|0|Shall/we/record/the sound?|我们来录音好吗？|先问我们是否可以|建议活动|ln30-904\n3|0|I/want to/check/the rope.|我想检查绳子。|想做某事用want to|询问计划|ln30-905\n3|0|There/are/not/any cucumbers.|一根黄瓜也没有。|一件也没有用not any|否定数量|ln30-906\n3|0|Mia/wants/to be/a painter.|米娅想当油画家。|先说想成为什么再跟职业|理想职业|ln30-907\n3|0|Meet/me/at/the station.|在车站跟我碰面。|约好见面的地点放后面|约定地方|ln30-900\n3|0|The foxes/are/playing/together.|那些狐狸在一起玩。|用主语开头再说动作|活动观察|ln30-901\n3|0|Whose/cup/is/that?|那是哪个人的杯子？|先问谁的再说物品|询问失物|ln30-902\n3|0|Do/you/like/drawing harbors?|你喜欢画港口吗？|用do开头问对方喜好|兴趣询问|ln30-903\n3|0|Shall/we/sort/the rocks?|我们来给岩石分类好吗？|先问我们是否可以|建议活动|ln30-904\n3|0|I/want to/record/the time.|我想记录时间。|想做某事用want to|询问计划|ln30-905\n3|0|There/are/not/any tomatoes.|一个番茄也没有。|一件也没有用not any|否定数量|ln30-906\n3|0|Mia/wants/to be/a doctor.|米娅想当医生。|先说想成为什么再跟职业|理想职业|ln30-907\n3|0|Meet/me/at/the shop.|在商店跟我碰面。|约好见面的地点放后面|约定地方|ln30-900\n3|0|The mice/are/playing/together.|那些老鼠在一起玩。|用主语开头再说动作|活动观察|ln30-901\n3|0|Whose/coin/is/that?|那是哪个人的硬币？|先问谁的再说物品|询问失物|ln30-902\n3|0|Do/you/like/drawing whales?|你喜欢画鲸吗？|用do开头问对方喜好|兴趣询问|ln30-903\n3|0|Shall/we/check/the scale?|我们来检查秤好吗？|先问我们是否可以|建议活动|ln30-904\n3|0|I/want to/watch/the tide.|我想观察潮汐。|想做某事用want to|询问计划|ln30-905\n3|0|There/are/not/any potatoes.|一个土豆也没有。|一件也没有用not any|否定数量|ln30-906\n3|0|Mia/wants/to be/a pilot.|米娅想当飞行员。|先说想成为什么再跟职业|理想职业|ln30-907\n3|0|Meet/me/at/the tower.|在塔跟我碰面。|约好见面的地点放后面|约定地方|ln30-900\n3|0|The otters/are/playing/together.|那些水獭在一起玩。|用主语开头再说动作|活动观察|ln30-901\n3|0|Whose/fork/is/that?|那是哪个人的叉子？|先问谁的再说物品|询问失物|ln30-902\n3|0|Do/you/like/drawing fins?|你喜欢画鱼鳍吗？|用do开头问对方喜好|兴趣询问|ln30-903\n3|0|Shall/we/test/the water?|我们来检测水质好吗？|先问我们是否可以|建议活动|ln30-904\n3|0|I/want to/collect/leaves.|我想收集树叶。|想做某事用want to|询问计划|ln30-905\n3|0|There/are/not/any coconuts.|一个椰子也没有。|一件也没有用not any|否定数量|ln30-906\n3|0|Mia/wants/to be/a sailor.|米娅想当水手。|先说想成为什么再跟职业|理想职业|ln30-907\n3|0|Meet/me/at/the gate.|在大门跟我碰面。|约好见面的地点放后面|约定地方|ln30-900\n3|0|The camels/are/playing/together.|那些骆驼在一起玩。|用主语开头再说动作|活动观察|ln30-901\n3|0|Whose/brush/is/that?|那是哪个人的刷子？|先问谁的再说物品|询问失物|ln30-902\n3|0|Do/you/like/drawing bays?|你喜欢画海湾吗？|用do开头问对方喜好|兴趣询问|ln30-903\n3|0|Shall/we/check/the soil?|我们来检查土壤好吗？|先问我们是否可以|建议活动|ln30-904\n3|0|I/want to/listen/to birds.|我想听鸟叫。|想做某事用want to|询问计划|ln30-905\n3|0|There/are/not/any eggs.|一枚鸡蛋也没有。|一件也没有用not any|否定数量|ln30-906\n3|0|Mia/wants/to be/a reporter.|米娅想当记者。|先说想成为什么再跟职业|理想职业|ln30-907\n3|0|Meet/me/at/the classroom.|在教室跟我碰面。|约好见面的地点放后面|约定地方|ln30-900\n3|0|The seals/are/playing/together.|那些海豹在一起玩。|用主语开头再说动作|活动观察|ln30-901\n3|0|Whose/ring/is/that?|那是哪个人的戒指？|先问谁的再说物品|询问失物|ln30-902\n3|0|Do/you/like/drawing crabs?|你喜欢画螃蟹吗？|用do开头问对方喜好|兴趣询问|ln30-903\n3|0|Shall/we/measure/rain?|我们来测量雨量好吗？|先问我们是否可以|建议活动|ln30-904\n3|0|I/want to/follow/the path.|我想沿小路走。|想做某事用want to|询问计划|ln30-905\n3|0|There/are/not/any pancakes.|一块薄饼也没有。|一件也没有用not any|否定数量|ln30-906\n3|0|Mia/wants/to be/a worker.|米娅想当工人。|先说想成为什么再跟职业|理想职业|ln30-907\n3|0|The geese/are/playing/together.|那些鹅在一起玩。|用主语开头再说动作|活动观察|ln30-901\n3|0|Whose/pencil/is/that?|那是哪个人的铅笔？|先问谁的再说物品|询问失物|ln30-902\n3|0|Do/you/like/drawing canoes?|你喜欢画独木舟吗？|用do开头问对方喜好|兴趣询问|ln30-903\n3|0|Shall/we/record/the date?|我们来记录日期好吗？|先问我们是否可以|建议活动|ln30-904\n3|0|I/want to/check/the map.|我想核对地图。|想做某事用want to|询问计划|ln30-905\n3|0|There/are/not/any pumpkins.|一个南瓜也没有。|一件也没有用not any|否定数量|ln30-906\n3|0|Mia/wants/to be/a musician.|米娅想当音乐家。|先说想成为什么再跟职业|理想职业|ln30-907\n3|0|The kittens/are/playing/together.|那些小猫在一起玩。|用主语开头再说动作|活动观察|ln30-901\n3|0|Whose/spoon/is/that?|那是哪个人的勺子？|先问谁的再说物品|询问失物|ln30-902\n3|0|Do/you/like/drawing cabins?|你喜欢画船舱吗？|用do开头问对方喜好|兴趣询问|ln30-903\n3|0|Shall/we/mark/the level?|我们来标记水位好吗？|先问我们是否可以|建议活动|ln30-904\n3|0|I/want to/test/a raft.|我想测试木筏。|想做某事用want to|询问计划|ln30-905\n3|0|There/are/not/any peaches.|一个桃子也没有。|一件也没有用not any|否定数量|ln30-906\n3|0|Mia/wants/to be/a designer.|米娅想当设计师。|先说想成为什么再跟职业|理想职业|ln30-907\n3|0|The snakes/are/playing/together.|那些蛇在一起玩。|用主语开头再说动作|活动观察|ln30-901\n3|0|Whose/mask/is/that?|那是哪个人的面具？|先问谁的再说物品|询问失物|ln30-902\n3|0|Do/you/like/drawing pearls?|你喜欢画珍珠吗？|用do开头问对方喜好|兴趣询问|ln30-903\n3|0|Shall/we/sketch/a flower?|我们来画花的草图好吗？|先问我们是否可以|建议活动|ln30-904\n3|0|I/want to/draw/a whale.|我想画鲸鱼。|想做某事用want to|询问计划|ln30-905\n3|0|There/are/not/any plums.|一个李子也没有。|一件也没有用not any|否定数量|ln30-906\n3|0|Mia/wants/to be/a vet.|米娅想当兽医。|先说想成为什么再跟职业|理想职业|ln30-907\n3|0|The kangaroos/are/playing/together.|那些袋鼠在一起玩。|用主语开头再说动作|活动观察|ln30-901\n3|0|Whose/towel/is/that?|那是哪个人的毛巾？|先问谁的再说物品|询问失物|ln30-902\n3|0|Do/you/like/drawing beaches?|你喜欢画沙滩吗？|用do开头问对方喜好|兴趣询问|ln30-903\n3|0|Shall/we/repair/the bike?|我们来修自行车好吗？|先问我们是否可以|建议活动|ln30-904\n3|0|I/want to/count/the seals.|我想数海豹。|想做某事用want to|询问计划|ln30-905\n3|0|There/are/not/any mangoes.|一个芒果也没有。|一件也没有用not any|否定数量|ln30-906\n3|0|Mia/wants/to be/a runner.|米娅想当跑步选手。|先说想成为什么再跟职业|理想职业|ln30-907\n3|0|The owls/are/playing/together.|那些猫头鹰在一起玩。|用主语开头再说动作|活动观察|ln30-901\n3|0|Whose/key/is/that?|那是哪个人的钥匙？|先问谁的再说物品|询问失物|ln30-902\n3|0|Do/you/like/drawing rafts?|你喜欢画木筏吗？|用do开头问对方喜好|兴趣询问|ln30-903\n3|0|Shall/we/compare/shadows?|我们来比较影子好吗？|先问我们是否可以|建议活动|ln30-904\n3|0|I/want to/measure/the tail.|我想测量尾巴。|想做某事用want to|询问计划|ln30-905\n3|0|There/are/not/any apples.|一个苹果也没有。|一件也没有用not any|否定数量|ln30-906\n3|0|Mia/wants/to be/a dancer.|米娅想当舞者。|先说想成为什么再跟职业|理想职业|ln30-907\n3|0|The monkeys/are/playing/together.|那些猴子在一起玩。|用主语开头再说动作|活动观察|ln30-901\n3|0|Whose/basket/is/that?|那是哪个人的篮子？|先问谁的再说物品|询问失物|ln30-902\n3|0|Do/you/like/drawing docks?|你喜欢画码头吗？|用do开头问对方喜好|兴趣询问|ln30-903\n3|0|Shall/we/test/the idea?|我们来检验想法好吗？|先问我们是否可以|建议活动|ln30-904\n3|0|I/want to/study/a shell.|我想研究贝壳。|想做某事用want to|询问计划|ln30-905\n3|0|There/are/not/any sandwiches.|一个三明治也没有。|一件也没有用not any|否定数量|ln30-906\n3|0|Mia/wants/to be/an engineer.|米娅想当工程师。|先说想成为什么再跟职业|理想职业|ln30-907\n3|0|The chicks/are/playing/together.|那些小鸡在一起玩。|用主语开头再说动作|活动观察|ln30-901\n3|0|Whose/plate/is/that?|那是哪个人的盘子？|先问谁的再说物品|询问失物|ln30-902\n3|0|Do/you/like/drawing caves?|你喜欢画洞穴吗？|用do开头问对方喜好|兴趣询问|ln30-903\n3|0|Shall/we/move/the lamp?|我们来移动台灯好吗？|先问我们是否可以|建议活动|ln30-904\n3|0|I/want to/test/the radio.|我想测试电台。|想做某事用want to|询问计划|ln30-905\n3|0|There/are/not/any melons.|一个甜瓜也没有。|一件也没有用not any|否定数量|ln30-906\n3|1|I/saw/a bay/nearby.|我在附近见过海湾。|地点放在句尾|过去见闻|ln31-900\n3|1|Have/you/seen/my lantern?|你见过我的灯笼吗？|先问有没有再说物品|失物确认|ln31-901\n3|1|How far/is/the castle/from here?|城堡离这里有多远？|问有多远先用how far|询问距离|ln31-902\n3|1|We/will/draw/a cell/tomorrow.|我们明天将画细胞。|先说谁将做什么再说时间|小组分工|ln31-903\n3|1|How many/foxes/are/there?|那里有几只狐狸？|先问多少再接名词复数|数量提问|ln31-904\n3|1|Remember/to/organize/a game.|记得组织游戏。|提醒别人要做的事用remember to|小队提醒|ln31-905\n3|1|Could/I/use/your bell/please?|我能用一下你的铃铛吗？|用could征求同意|礼貌借用|ln31-906\n3|1|Can/they/paint/a sunset/too?|他们也能画日落吗？|问能不能做用can|询问本领|ln31-907\n3|1|I/saw/a sail/nearby.|我在附近见过船帆。|地点放在句尾|过去见闻|ln31-900\n3|1|Have/you/seen/my brush?|你见过我的画笔吗？|先问有没有再说物品|失物确认|ln31-901\n3|1|How far/is/the pool/from here?|水池离这里有多远？|问有多远先用how far|询问距离|ln31-902\n3|1|We/will/test/the water/tomorrow.|我们明天将检测水质。|先说谁将做什么再说时间|小组分工|ln31-903\n3|1|How many/goats/are/there?|那里有几只山羊？|先问多少再接名词复数|数量提问|ln31-904\n3|1|Remember/to/record/the score.|记得记录比分。|提醒别人要做的事用remember to|小队提醒|ln31-905\n3|1|Could/I/use/your button/please?|我能用一下你的纽扣吗？|用could征求同意|礼貌借用|ln31-906\n3|1|Can/they/listen/to birds/too?|他们也能听鸟叫吗？|问能不能做用can|询问本领|ln31-907\n3|1|I/saw/a reef/nearby.|我在附近见过礁石。|地点放在句尾|过去见闻|ln31-900\n3|1|Have/you/seen/my stamp?|你见过我的邮票吗？|先问有没有再说物品|失物确认|ln31-901\n3|1|How far/is/the park/from here?|公园离这里有多远？|问有多远先用how far|询问距离|ln31-902\n3|1|We/will/check/the soil/tomorrow.|我们明天将检查土壤。|先说谁将做什么再说时间|小组分工|ln31-903\n3|1|How many/chicks/are/there?|那里有几只小鸡？|先问多少再接名词复数|数量提问|ln31-904\n3|1|Remember/to/design/a flag.|记得设计旗帜。|提醒别人要做的事用remember to|小队提醒|ln31-905\n3|1|Could/I/use/your notebook/please?|我能用一下你的笔记本吗？|用could征求同意|礼貌借用|ln31-906\n3|1|Can/they/count/the boats/too?|他们也能数小船吗？|问能不能做用can|询问本领|ln31-907\n3|1|I/saw/a net/nearby.|我在附近见过渔网。|地点放在句尾|过去见闻|ln31-900\n3|1|Have/you/seen/my backpack?|你见过我的背包吗？|先问有没有再说物品|失物确认|ln31-901\n3|1|How far/is/the theater/from here?|剧院离这里有多远？|问有多远先用how far|询问距离|ln31-902\n3|1|We/will/test/the idea/tomorrow.|我们明天将检验想法。|先说谁将做什么再说时间|小组分工|ln31-903\n3|1|How many/kangaroos/are/there?|那里有几只袋鼠？|先问多少再接名词复数|数量提问|ln31-904\n3|1|Remember/to/call/the guide.|记得联系向导。|提醒别人要做的事用remember to|小队提醒|ln31-905\n3|1|Could/I/use/your pencil/please?|我能用一下你的铅笔吗？|用could征求同意|礼貌借用|ln31-906\n3|1|Can/they/watch/the waves/too?|他们也能看海浪吗？|问能不能做用can|询问本领|ln31-907\n3|1|I/saw/a buoy/nearby.|我在附近见过浮标。|地点放在句尾|过去见闻|ln31-900\n3|1|Have/you/seen/my pencil case?|你见过我的铅笔盒吗？|先问有没有再说物品|失物确认|ln31-901\n3|1|How far/is/the garden/from here?|花园离这里有多远？|问有多远先用how far|询问距离|ln31-902\n3|1|We/will/study/the moon/tomorrow.|我们明天将研究月球。|先说谁将做什么再说时间|小组分工|ln31-903\n3|1|How many/snakes/are/there?|那里有几只蛇？|先问多少再接名词复数|数量提问|ln31-904\n3|1|Remember/to/borrow/a book.|记得借书。|提醒别人要做的事用remember to|小队提醒|ln31-905\n3|1|Could/I/use/your map/please?|我能用一下你的地图吗？|用could征求同意|礼貌借用|ln31-906\n3|1|Can/they/copy/the chart/too?|他们也能抄录图表吗？|问能不能做用can|询问本领|ln31-907\n3|1|I/saw/a wave/nearby.|我在附近见过海浪。|地点放在句尾|过去见闻|ln31-900\n3|1|Have/you/seen/my card?|你见过我的卡片吗？|先问有没有再说物品|失物确认|ln31-901\n3|1|How far/is/the classroom/from here?|教室离这里有多远？|问有多远先用how far|询问距离|ln31-902\n3|1|We/will/check/the scale/tomorrow.|我们明天将检查秤。|先说谁将做什么再说时间|小组分工|ln31-903\n3|1|How many/seals/are/there?|那里有几只海豹？|先问多少再接名词复数|数量提问|ln31-904\n3|1|Remember/to/finish/the job.|记得完成任务。|提醒别人要做的事用remember to|小队提醒|ln31-905\n3|1|Could/I/use/your bottle/please?|我能用一下你的瓶子吗？|用could征求同意|礼貌借用|ln31-906\n3|1|Can/they/test/the radio/too?|他们也能测试电台吗？|问能不能做用can|询问本领|ln31-907\n3|1|I/saw/a pearl/nearby.|我在附近见过珍珠。|地点放在句尾|过去见闻|ln31-900\n3|1|Have/you/seen/my pen?|你见过我的钢笔吗？|先问有没有再说物品|失物确认|ln31-901\n3|1|How far/is/the pier/from here?|栈桥离这里有多远？|问有多远先用how far|询问距离|ln31-902\n3|1|We/will/record/the sound/tomorrow.|我们明天将录音。|先说谁将做什么再说时间|小组分工|ln31-903\n3|1|How many/geese/are/there?|那里有几只鹅？|先问多少再接名词复数|数量提问|ln31-904\n3|1|Remember/to/wash/the cups.|记得洗杯子。|提醒别人要做的事用remember to|小队提醒|ln31-905\n3|1|Could/I/use/your key/please?|我能用一下你的钥匙吗？|用could征求同意|礼貌借用|ln31-906\n3|1|Can/they/check/the map/too?|他们也能核对地图吗？|问能不能做用can|询问本领|ln31-907\n3|1|I/saw/a flag/nearby.|我在附近见过旗帜。|地点放在句尾|过去见闻|ln31-900\n3|1|Have/you/seen/my pencil?|你见过我的铅笔吗？|先问有没有再说物品|失物确认|ln31-901\n3|1|How far/is/the playground/from here?|操场离这里有多远？|问有多远先用how far|询问距离|ln31-902\n3|1|We/will/test/the wheel/tomorrow.|我们明天将测试车轮。|先说谁将做什么再说时间|小组分工|ln31-903\n3|1|How many/zebras/are/there?|那里有几只斑马？|先问多少再接名词复数|数量提问|ln31-904\n3|1|Remember/to/return/the books.|记得还书。|提醒别人要做的事用remember to|小队提醒|ln31-905\n3|1|Could/I/use/your spoon/please?|我能用一下你的勺子吗？|用could征求同意|礼貌借用|ln31-906\n3|1|Can/they/record/the time/too?|他们也能记录时间吗？|问能不能做用can|询问本领|ln31-907\n3|1|I/saw/a beach/nearby.|我在附近见过沙滩。|地点放在句尾|过去见闻|ln31-900\n3|1|Have/you/seen/my ticket?|你见过我的票吗？|先问有没有再说物品|失物确认|ln31-901\n3|1|How far/is/the library/from here?|图书馆离这里有多远？|问有多远先用how far|询问距离|ln31-902\n3|1|We/will/record/the date/tomorrow.|我们明天将记录日期。|先说谁将做什么再说时间|小组分工|ln31-903\n3|1|How many/penguins/are/there?|那里有几只企鹅？|先问多少再接名词复数|数量提问|ln31-904\n3|1|Remember/to/welcome/the team.|记得迎接队伍。|提醒别人要做的事用remember to|小队提醒|ln31-905\n3|1|Could/I/use/your book/please?|我能用一下你的书吗？|用could征求同意|礼貌借用|ln31-906\n3|1|Can/they/build/a model/too?|他们也能制作模型吗？|问能不能做用can|询问本领|ln31-907\n3|1|I/saw/an anchor/nearby.|我在附近见过船锚。|地点放在句尾|过去见闻|ln31-900\n3|1|Have/you/seen/my map?|你见过我的地图吗？|先问有没有再说物品|失物确认|ln31-901\n3|1|How far/is/the market/from here?|市场离这里有多远？|问有多远先用how far|询问距离|ln31-902\n3|1|We/will/count/petals/tomorrow.|我们明天将数花瓣。|先说谁将做什么再说时间|小组分工|ln31-903\n3|1|How many/elephants/are/there?|那里有几只大象？|先问多少再接名词复数|数量提问|ln31-904\n3|1|Remember/to/tidy/the desks.|记得整理桌子。|提醒别人要做的事用remember to|小队提醒|ln31-905\n3|1|Could/I/use/your coin/please?|我能用一下你的硬币吗？|用could征求同意|礼貌借用|ln31-906\n3|1|Can/they/follow/the path/too?|他们也能沿小路走吗？|问能不能做用can|询问本领|ln31-907\n3|1|I/saw/a sailboat/nearby.|我在附近见过帆船。|地点放在句尾|过去见闻|ln31-900\n3|1|Have/you/seen/my ruler?|你见过我的尺子吗？|先问有没有再说物品|失物确认|ln31-901\n3|1|How far/is/the village/from here?|村庄离这里有多远？|问有多远先用how far|询问距离|ln31-902\n3|1|We/will/observe/the ice/tomorrow.|我们明天将观察冰块。|先说谁将做什么再说时间|小组分工|ln31-903\n3|1|How many/pigs/are/there?|那里有几只猪？|先问多少再接名词复数|数量提问|ln31-904\n3|1|Remember/to/pass/the ball.|记得传球。|提醒别人要做的事用remember to|小队提醒|ln31-905\n3|1|Could/I/use/your camera/please?|我能用一下你的相机吗？|用could征求同意|礼貌借用|ln31-906\n3|1|Can/they/count/the seals/too?|他们也能数海豹吗？|问能不能做用can|询问本领|ln31-907\n3|1|I/saw/a harbor/nearby.|我在附近见过港口。|地点放在句尾|过去见闻|ln31-900\n3|1|Have/you/seen/my postcard?|你见过我的明信片吗？|先问有没有再说物品|失物确认|ln31-901\n3|1|How far/is/the clinic/from here?|诊所离这里有多远？|问有多远先用how far|询问距离|ln31-902\n3|1|We/will/test/a magnet/tomorrow.|我们明天将测试磁铁。|先说谁将做什么再说时间|小组分工|ln31-903\n3|1|How many/birds/are/there?|那里有几只鸟？|先问多少再接名词复数|数量提问|ln31-904\n3|1|Remember/to/check/the list.|记得核对清单。|提醒别人要做的事用remember to|小队提醒|ln31-905\n3|1|Could/I/use/your stamp/please?|我能用一下你的邮票吗？|用could征求同意|礼貌借用|ln31-906\n3|1|Can/they/measure/a leaf/too?|他们也能测量叶子吗？|问能不能做用can|询问本领|ln31-907\n3|1|I/saw/a dock/nearby.|我在附近见过码头。|地点放在句尾|过去见闻|ln31-900\n3|1|Have/you/seen/my picture?|你见过我的画吗？|先问有没有再说物品|失物确认|ln31-901\n3|1|How far/is/the cave/from here?|洞穴离这里有多远？|问有多远先用how far|询问距离|ln31-902\n3|1|We/will/mark/the level/tomorrow.|我们明天将标记水位。|先说谁将做什么再说时间|小组分工|ln31-903\n3|1|How many/owls/are/there?|那里有几只猫头鹰？|先问多少再接名词复数|数量提问|ln31-904\n3|1|Remember/to/pack/the bags.|记得打包行李。|提醒别人要做的事用remember to|小队提醒|ln31-905\n3|1|Could/I/use/your eraser/please?|我能用一下你的橡皮吗？|用could征求同意|礼貌借用|ln31-906\n3|1|Can/they/collect/leaves/too?|他们也能收集树叶吗？|问能不能做用can|询问本领|ln31-907\n3|1|I/saw/a fin/nearby.|我在附近见过鱼鳍。|地点放在句尾|过去见闻|ln31-900\n3|1|Have/you/seen/my pouch?|你见过我的小袋吗？|先问有没有再说物品|失物确认|ln31-901\n3|1|How far/is/the beach/from here?|海滩离这里有多远？|问有多远先用how far|询问距离|ln31-902\n3|1|We/will/measure/rain/tomorrow.|我们明天将测量雨量。|先说谁将做什么再说时间|小组分工|ln31-903\n3|1|How many/bears/are/there?|那里有几只熊？|先问多少再接名词复数|数量提问|ln31-904\n3|1|Remember/to/lead/the group.|记得带队。|提醒别人要做的事用remember to|小队提醒|ln31-905\n3|1|Could/I/use/your fork/please?|我能用一下你的叉子吗？|用could征求同意|礼貌借用|ln31-906\n3|1|Can/they/collect/shells/too?|他们也能收集贝壳吗？|问能不能做用can|询问本领|ln31-907\n3|1|I/saw/a starfish/nearby.|我在附近见过海星。|地点放在句尾|过去见闻|ln31-900\n3|1|Have/you/seen/my key?|你见过我的钥匙吗？|先问有没有再说物品|失物确认|ln31-901\n3|1|How far/is/the school/from here?|学校离这里有多远？|问有多远先用how far|询问距离|ln31-902\n3|1|We/will/move/the lamp/tomorrow.|我们明天将移动台灯。|先说谁将做什么再说时间|小组分工|ln31-903\n3|1|How many/otters/are/there?|那里有几只水獭？|先问多少再接名词复数|数量提问|ln31-904\n3|1|Remember/to/open/the gate.|记得打开大门。|提醒别人要做的事用remember to|小队提醒|ln31-905\n3|1|Could/I/use/your watch/please?|我能用一下你的手表吗？|用could征求同意|礼貌借用|ln31-906\n3|1|Can/they/check/the rope/too?|他们也能检查绳子吗？|问能不能做用can|询问本领|ln31-907\n3|2|They/want/to/draw/a wave.|他们想画海浪。|先说人再说想做什么|海边探究|ln32-900\n3|2|Would/you/like to/observe/the ants?|你愿意观察蚂蚁吗？|用would开头发出邀请|询问意愿|ln32-901\n3|2|Do/not/forget/your/umbrella.|别忘带上你的伞。|提醒别人别忘记|归还提醒|ln32-902\n3|2|How/can/we/reach/the hotel?|我们怎样才能到达酒店？|用can问有哪些办法|问路|ln32-903\n3|2|Is/there/an anchor/in/the picture?|图里有一个船锚吗？|先说地点再问看到什么|介绍画面|ln32-904\n3|2|I/am/going to/prepare/lunch.|我打算准备午餐。|用be going to表打算|活动计划|ln32-905\n3|2|Please/save/one/lemon/for me.|请留一个柠檬给我。|先说动作再交代给谁|分享食物|ln32-906\n3|2|What/does/a photographer/do?|一名摄影师做什么？|用what问职业做些什么|了解同伴|ln32-907\n3|2|They/want/to/clean/the deck.|他们想打扫甲板。|先说人再说想做什么|海边探究|ln32-900\n3|2|Would/you/like to/study/the moon?|你愿意研究月球吗？|用would开头发出邀请|询问意愿|ln32-901\n3|2|Do/not/forget/your/pencil.|别忘带上你的铅笔。|提醒别人别忘记|归还提醒|ln32-902\n3|2|How/can/we/reach/the pool?|我们怎样才能到达水池？|用can问有哪些办法|问路|ln32-903\n3|2|Is/there/a net/in/the picture?|图里有一张渔网吗？|先说地点再问看到什么|介绍画面|ln32-904\n3|2|I/am/going to/call/the guide.|我打算联系向导。|用be going to表打算|活动计划|ln32-905\n3|2|Please/save/one/cake/for me.|请留一块蛋糕给我。|先说动作再交代给谁|分享食物|ln32-906\n3|2|What/does/an artist/do?|一名画家做什么？|用what问职业做些什么|了解同伴|ln32-907\n3|2|They/want/to/visit/the bay.|他们想游览海湾。|先说人再说想做什么|海边探究|ln32-900\n3|2|Would/you/like to/plant/a seed?|你愿意播种吗？|用would开头发出邀请|询问意愿|ln32-901\n3|2|Do/not/forget/your/postcard.|别忘带上你的明信片。|提醒别人别忘记|归还提醒|ln32-902\n3|2|How/can/we/reach/the castle?|我们怎样才能到达城堡？|用can问有哪些办法|问路|ln32-903\n3|2|Is/there/a shell/in/the picture?|图里有一枚贝壳吗？|先说地点再问看到什么|介绍画面|ln32-904\n3|2|I/am/going to/record/the score.|我打算记录比分。|用be going to表打算|活动计划|ln32-905\n3|2|Please/save/one/cherry/for me.|请留一颗樱桃给我。|先说动作再交代给谁|分享食物|ln32-906\n3|2|What/does/an inventor/do?|一名发明家做什么？|用what问职业做些什么|了解同伴|ln32-907\n3|2|They/want/to/study/the stars.|他们想研究星星。|先说人再说想做什么|海边探究|ln32-900\n3|2|Would/you/like to/test/the wheel?|你愿意测试车轮吗？|用would开头发出邀请|询问意愿|ln32-901\n3|2|Do/not/forget/your/ticket.|别忘带上你的票。|提醒别人别忘记|归还提醒|ln32-902\n3|2|How/can/we/reach/the tower?|我们怎样才能到达塔？|用can问有哪些办法|问路|ln32-903\n3|2|Is/there/a sailboat/in/the picture?|图里有一艘帆船吗？|先说地点再问看到什么|介绍画面|ln32-904\n3|2|I/am/going to/welcome/the team.|我打算迎接队伍。|用be going to表打算|活动计划|ln32-905\n3|2|Please/save/one/strawberry/for me.|请留一颗草莓给我。|先说动作再交代给谁|分享食物|ln32-906\n3|2|What/does/a worker/do?|一名工人做什么？|用what问职业做些什么|了解同伴|ln32-907\n3|2|They/want/to/build/a model.|他们想制作模型。|先说人再说想做什么|海边探究|ln32-900\n3|2|Would/you/like to/move/the lamp?|你愿意移动台灯吗？|用would开头发出邀请|询问意愿|ln32-901\n3|2|Do/not/forget/your/key.|别忘带上你的钥匙。|提醒别人别忘记|归还提醒|ln32-902\n3|2|How/can/we/reach/the cave?|我们怎样才能到达洞穴？|用can问有哪些办法|问路|ln32-903\n3|2|Is/there/a wave/in/the picture?|图里有一道海浪吗？|先说地点再问看到什么|介绍画面|ln32-904\n3|2|I/am/going to/print/the map.|我打算打印地图。|用be going to表打算|活动计划|ln32-905\n3|2|Please/save/one/potato/for me.|请留一个土豆给我。|先说动作再交代给谁|分享食物|ln32-906\n3|2|What/does/a swimmer/do?|一名游泳运动员做什么？|用what问职业做些什么|了解同伴|ln32-907\n3|2|They/want/to/check/the rope.|他们想检查绳子。|先说人再说想做什么|海边探究|ln32-900\n3|2|Would/you/like to/compare/rocks?|你愿意比较岩石吗？|用would开头发出邀请|询问意愿|ln32-901\n3|2|Do/not/forget/your/stamp.|别忘带上你的邮票。|提醒别人别忘记|归还提醒|ln32-902\n3|2|How/can/we/reach/the village?|我们怎样才能到达村庄？|用can问有哪些办法|问路|ln32-903\n3|2|Is/there/a cave/in/the picture?|图里有一个洞穴吗？|先说地点再问看到什么|介绍画面|ln32-904\n3|2|I/am/going to/check/the time.|我打算核对时间。|用be going to表打算|活动计划|ln32-905\n3|2|Please/save/one/plum/for me.|请留一个李子给我。|先说动作再交代给谁|分享食物|ln32-906\n3|2|What/does/a guide/do?|一名导游做什么？|用what问职业做些什么|了解同伴|ln32-907\n3|2|They/want/to/paint/a sunset.|他们想画日落。|先说人再说想做什么|海边探究|ln32-900\n3|2|Would/you/like to/test/a magnet?|你愿意测试磁铁吗？|用would开头发出邀请|询问意愿|ln32-901\n3|2|Do/not/forget/your/camera.|别忘带上你的相机。|提醒别人别忘记|归还提醒|ln32-902\n3|2|How/can/we/reach/the bakery?|我们怎样才能到达面包店？|用can问有哪些办法|问路|ln32-903\n3|2|Is/there/a submarine/in/the picture?|图里有一艘潜艇吗？|先说地点再问看到什么|介绍画面|ln32-904\n3|2|I/am/going to/return/the books.|我打算还书。|用be going to表打算|活动计划|ln32-905\n3|2|Please/save/one/pear/for me.|请留一个梨给我。|先说动作再交代给谁|分享食物|ln32-906\n3|2|What/does/a dentist/do?|一名牙医做什么？|用what问职业做些什么|了解同伴|ln32-907\n3|2|They/want/to/record/the time.|他们想记录时间。|先说人再说想做什么|海边探究|ln32-900\n3|2|Would/you/like to/study/the sky?|你愿意研究天空吗？|用would开头发出邀请|询问意愿|ln32-901\n3|2|Do/not/forget/your/brush.|别忘带上你的刷子。|提醒别人别忘记|归还提醒|ln32-902\n3|2|How/can/we/reach/the beach?|我们怎样才能到达海滩？|用can问有哪些办法|问路|ln32-903\n3|2|Is/there/a seal/in/the picture?|图里有一只海豹吗？|先说地点再问看到什么|介绍画面|ln32-904\n3|2|I/am/going to/organize/a game.|我打算组织游戏。|用be going to表打算|活动计划|ln32-905\n3|2|Please/save/one/mango/for me.|请留一个芒果给我。|先说动作再交代给谁|分享食物|ln32-906\n3|2|What/does/a doctor/do?|一名医生做什么？|用what问职业做些什么|了解同伴|ln32-907\n3|2|They/want/to/collect/leaves.|他们想收集树叶。|先说人再说想做什么|海边探究|ln32-900\n3|2|Would/you/like to/observe/the ice?|你愿意观察冰块吗？|用would开头发出邀请|询问意愿|ln32-901\n3|2|Do/not/forget/your/scarf.|别忘带上你的围巾。|提醒别人别忘记|归还提醒|ln32-902\n3|2|How/can/we/reach/the aquarium?|我们怎样才能到达水族馆？|用can问有哪些办法|问路|ln32-903\n3|2|Is/there/a cliff/in/the picture?|图里有一处悬崖吗？|先说地点再问看到什么|介绍画面|ln32-904\n3|2|I/am/going to/carry/the flag.|我打算举旗子。|用be going to表打算|活动计划|ln32-905\n3|2|Please/save/one/peach/for me.|请留一个桃子给我。|先说动作再交代给谁|分享食物|ln32-906\n3|2|What/does/a runner/do?|一名跑步选手做什么？|用what问职业做些什么|了解同伴|ln32-907\n3|2|They/want/to/listen/to birds.|他们想听鸟叫。|先说人再说想做什么|海边探究|ln32-900\n3|2|Would/you/like to/sketch/a flower?|你愿意画花的草图吗？|用would开头发出邀请|询问意愿|ln32-901\n3|2|Do/not/forget/your/bell.|别忘带上你的铃铛。|提醒别人别忘记|归还提醒|ln32-902\n3|2|How/can/we/reach/the bridge?|我们怎样才能到达桥？|用can问有哪些办法|问路|ln32-903\n3|2|Is/there/a buoy/in/the picture?|图里有一个浮标吗？|先说地点再问看到什么|介绍画面|ln32-904\n3|2|I/am/going to/help/the team.|我打算帮助队伍。|用be going to表打算|活动计划|ln32-905\n3|2|Please/save/one/egg/for me.|请留一枚鸡蛋给我。|先说动作再交代给谁|分享食物|ln32-906\n3|2|What/does/a nurse/do?|一名护士做什么？|用what问职业做些什么|了解同伴|ln32-907\n3|2|They/want/to/collect/shells.|他们想收集贝壳。|先说人再说想做什么|海边探究|ln32-900\n3|2|Would/you/like to/measure/the fish?|你愿意测量鱼身吗？|用would开头发出邀请|询问意愿|ln32-901\n3|2|Do/not/forget/your/coat.|别忘带上你的外套。|提醒别人别忘记|归还提醒|ln32-902\n3|2|How/can/we/reach/the library?|我们怎样才能到达图书馆？|用can问有哪些办法|问路|ln32-903\n3|2|Is/there/a whale/in/the picture?|图里有一头鲸吗？|先说地点再问看到什么|介绍画面|ln32-904\n3|2|I/am/going to/repair/the bike.|我打算修自行车。|用be going to表打算|活动计划|ln32-905\n3|2|Please/save/one/mushroom/for me.|请留一朵蘑菇给我。|先说动作再交代给谁|分享食物|ln32-906\n3|2|What/does/a pilot/do?|一名飞行员做什么？|用what问职业做些什么|了解同伴|ln32-907\n3|2|They/want/to/watch/the waves.|他们想看海浪。|先说人再说想做什么|海边探究|ln32-900\n3|2|Would/you/like to/compare/leaves?|你愿意比较叶子吗？|用would开头发出邀请|询问意愿|ln32-901\n3|2|Do/not/forget/your/ruler.|别忘带上你的尺子。|提醒别人别忘记|归还提醒|ln32-902\n3|2|How/can/we/reach/the zoo?|我们怎样才能到达动物园？|用can问有哪些办法|问路|ln32-903\n3|2|Is/there/a crab/in/the picture?|图里有一只螃蟹吗？|先说地点再问看到什么|介绍画面|ln32-904\n3|2|I/am/going to/collect/the keys.|我打算收集钥匙。|用be going to表打算|活动计划|ln32-905\n3|2|Please/save/one/pumpkin/for me.|请留一个南瓜给我。|先说动作再交代给谁|分享食物|ln32-906\n3|2|What/does/a singer/do?|一名歌手做什么？|用what问职业做些什么|了解同伴|ln32-907\n3|2|They/want/to/follow/the path.|他们想沿小路走。|先说人再说想做什么|海边探究|ln32-900\n3|2|Would/you/like to/trace/a shadow?|你愿意描画影子吗？|用would开头发出邀请|询问意愿|ln32-901\n3|2|Do/not/forget/your/pouch.|别忘带上你的小袋。|提醒别人别忘记|归还提醒|ln32-902\n3|2|How/can/we/reach/the harbor?|我们怎样才能到达港口？|用can问有哪些办法|问路|ln32-903\n3|2|Is/there/a pearl/in/the picture?|图里有一颗珍珠吗？|先说地点再问看到什么|介绍画面|ln32-904\n3|2|I/am/going to/borrow/a book.|我打算借书。|用be going to表打算|活动计划|ln32-905\n3|2|Please/save/one/banana/for me.|请留一根香蕉给我。|先说动作再交代给谁|分享食物|ln32-906\n3|2|What/does/a dancer/do?|一名舞者做什么？|用what问职业做些什么|了解同伴|ln32-907\n3|2|They/want/to/count/the crabs.|他们想数螃蟹。|先说人再说想做什么|海边探究|ln32-900\n3|2|Would/you/like to/measure/rain?|你愿意测量雨量吗？|用would开头发出邀请|询问意愿|ln32-901\n3|2|Do/not/forget/your/mask.|别忘带上你的面具。|提醒别人别忘记|归还提醒|ln32-902\n3|2|How/can/we/reach/the pier?|我们怎样才能到达栈桥？|用can问有哪些办法|问路|ln32-903\n3|2|Is/there/a dolphin/in/the picture?|图里有一只海豚吗？|先说地点再问看到什么|介绍画面|ln32-904\n3|2|I/am/going to/clean/the room.|我打算打扫房间。|用be going to表打算|活动计划|ln32-905\n3|2|Please/save/one/grape/for me.|请留一颗葡萄给我。|先说动作再交代给谁|分享食物|ln32-906\n3|2|What/does/a reporter/do?|一名记者做什么？|用what问职业做些什么|了解同伴|ln32-907\n3|2|They/want/to/measure/a leaf.|他们想测量叶子。|先说人再说想做什么|海边探究|ln32-900\n3|2|Would/you/like to/check/the scale?|你愿意检查秤吗？|用would开头发出邀请|询问意愿|ln32-901\n3|2|Do/not/forget/your/glove.|别忘带上你的手套。|提醒别人别忘记|归还提醒|ln32-902\n3|2|How/can/we/reach/the classroom?|我们怎样才能到达教室？|用can问有哪些办法|问路|ln32-903\n3|2|Is/there/a fin/in/the picture?|图里有一片鱼鳍吗？|先说地点再问看到什么|介绍画面|ln32-904\n3|2|I/am/going to/finish/the job.|我打算完成任务。|用be going to表打算|活动计划|ln32-905\n3|2|Please/save/one/apple/for me.|请留一个苹果给我。|先说动作再交代给谁|分享食物|ln32-906\n3|2|What/does/a sailor/do?|一名水手做什么？|用what问职业做些什么|了解同伴|ln32-907\n4|0|We/saw/the submarine/this/morning.|我们今早看到了那艘潜艇。|先说谁看到什么再说时间|海边日记|ln40-900\n4|0|I/will/listen/to birds/soon.|我很快要听鸟叫。|人称在前再用will|个人计划|ln40-901\n4|0|Who/will/paint/a sign/first?|谁会先画标牌？|先确认谁先行动|顺序安排|ln40-902\n4|0|Teach/me/how to/watch/the clouds.|教我怎么观察云朵。|先说教谁再说怎样做|科学邀请|ln40-903\n4|0|Why/are/the elephants/so/quiet?|那些大象为什么这么安静？|先问为什么再跟问句|询问特征|ln40-904\n4|0|Can/I/carry/your/coin?|我能帮你拿硬币吗？|先问能不能再说带什么|提供帮助|ln40-905\n4|0|Shall/we/meet/at the/aquarium?|我们在水族馆碰面好吗？|以shall开头问是否见面|提出邀约|ln40-906\n4|0|He/was/a writer/last/year.|他去年是一名作家。|过去用was再说职业|回忆职业|ln40-907\n4|0|We/saw/the dock/this/morning.|我们今早看到了那座码头。|先说谁看到什么再说时间|海边日记|ln40-900\n4|0|I/will/name/the boat/soon.|我很快要给船取名。|人称在前再用will|个人计划|ln40-901\n4|0|Who/will/check/the time/first?|谁会先核对时间？|先确认谁先行动|顺序安排|ln40-902\n4|0|Teach/me/how to/draw/a cell.|教我怎么画细胞。|先说教谁再说怎样做|科学邀请|ln40-903\n4|0|Why/are/the snakes/so/quiet?|那些蛇为什么这么安静？|先问为什么再跟问句|询问特征|ln40-904\n4|0|Can/I/carry/your/lantern?|我能帮你拿灯笼吗？|先问能不能再说带什么|提供帮助|ln40-905\n4|0|Shall/we/meet/at the/farm?|我们在农场碰面好吗？|以shall开头问是否见面|提出邀约|ln40-906\n4|0|He/was/a coach/last/year.|他去年是一名教练。|过去用was再说职业|回忆职业|ln40-907\n4|0|We/saw/the bay/this/morning.|我们今早看到了那处海湾。|先说谁看到什么再说时间|海边日记|ln40-900\n4|0|I/will/paint/a sunset/soon.|我很快要画日落。|人称在前再用will|个人计划|ln40-901\n4|0|Who/will/open/the gate/first?|谁会先打开大门？|先确认谁先行动|顺序安排|ln40-902\n4|0|Teach/me/how to/test/the idea.|教我怎么检验想法。|先说教谁再说怎样做|科学邀请|ln40-903\n4|0|Why/are/the dogs/so/quiet?|那些狗为什么这么安静？|先问为什么再跟问句|询问特征|ln40-904\n4|0|Can/I/carry/your/whistle?|我能帮你拿哨子吗？|先问能不能再说带什么|提供帮助|ln40-905\n4|0|Shall/we/meet/at the/garden?|我们在花园碰面好吗？|以shall开头问是否见面|提出邀约|ln40-906\n4|0|He/was/a runner/last/year.|他去年是一名跑步选手。|过去用was再说职业|回忆职业|ln40-907\n4|0|We/saw/the flag/this/morning.|我们今早看到了那面旗帜。|先说谁看到什么再说时间|海边日记|ln40-900\n4|0|I/will/measure/the tail/soon.|我很快要测量尾巴。|人称在前再用will|个人计划|ln40-901\n4|0|Who/will/prepare/lunch/first?|谁会先准备午餐？|先确认谁先行动|顺序安排|ln40-902\n4|0|Teach/me/how to/record/the sound.|教我怎么录音。|先说教谁再说怎样做|科学邀请|ln40-903\n4|0|Why/are/the camels/so/quiet?|那些骆驼为什么这么安静？|先问为什么再跟问句|询问特征|ln40-904\n4|0|Can/I/carry/your/sticker?|我能帮你拿贴纸吗？|先问能不能再说带什么|提供帮助|ln40-905\n4|0|Shall/we/meet/at the/museum?|我们在博物馆碰面好吗？|以shall开头问是否见面|提出邀约|ln40-906\n4|0|He/was/a vet/last/year.|他去年是一名兽医。|过去用was再说职业|回忆职业|ln40-907\n4|0|We/saw/the seal/this/morning.|我们今早看到了那只海豹。|先说谁看到什么再说时间|海边日记|ln40-900\n4|0|I/will/check/the map/soon.|我很快要核对地图。|人称在前再用will|个人计划|ln40-901\n4|0|Who/will/repair/the bike/first?|谁会先修自行车？|先确认谁先行动|顺序安排|ln40-902\n4|0|Teach/me/how to/check/the scale.|教我怎么检查秤。|先说教谁再说怎样做|科学邀请|ln40-903\n4|0|Why/are/the kittens/so/quiet?|那些小猫为什么这么安静？|先问为什么再跟问句|询问特征|ln40-904\n4|0|Can/I/carry/your/crayon?|我能帮你拿蜡笔吗？|先问能不能再说带什么|提供帮助|ln40-905\n4|0|Shall/we/meet/at the/harbor?|我们在港口碰面好吗？|以shall开头问是否见面|提出邀约|ln40-906\n4|0|He/was/a scientist/last/year.|他去年是一名科学家。|过去用was再说职业|回忆职业|ln40-907\n4|0|We/saw/the crab/this/morning.|我们今早看到了那只螃蟹。|先说谁看到什么再说时间|海边日记|ln40-900\n4|0|I/will/study/the stars/soon.|我很快要研究星星。|人称在前再用will|个人计划|ln40-901\n4|0|Who/will/welcome/the team/first?|谁会先迎接队伍？|先确认谁先行动|顺序安排|ln40-902\n4|0|Teach/me/how to/test/the wheel.|教我怎么测试车轮。|先说教谁再说怎样做|科学邀请|ln40-903\n4|0|Why/are/the frogs/so/quiet?|那些青蛙为什么这么安静？|先问为什么再跟问句|询问特征|ln40-904\n4|0|Can/I/carry/your/pencil case?|我能帮你拿铅笔盒吗？|先问能不能再说带什么|提供帮助|ln40-905\n4|0|Shall/we/meet/at the/cafe?|我们在咖啡馆碰面好吗？|以shall开头问是否见面|提出邀约|ln40-906\n4|0|He/was/a dancer/last/year.|他去年是一名舞者。|过去用was再说职业|回忆职业|ln40-907\n4|0|We/saw/the buoy/this/morning.|我们今早看到了那个浮标。|先说谁看到什么再说时间|海边日记|ln40-900\n4|0|I/will/visit/the bay/soon.|我很快要游览海湾。|人称在前再用will|个人计划|ln40-901\n4|0|Who/will/finish/the job/first?|谁会先完成任务？|先确认谁先行动|顺序安排|ln40-902\n4|0|Teach/me/how to/sort/the rocks.|教我怎么给岩石分类。|先说教谁再说怎样做|科学邀请|ln40-903\n4|0|Why/are/the kangaroos/so/quiet?|那些袋鼠为什么这么安静？|先问为什么再跟问句|询问特征|ln40-904\n4|0|Can/I/carry/your/map?|我能帮你拿地图吗？|先问能不能再说带什么|提供帮助|ln40-905\n4|0|Shall/we/meet/at the/pier?|我们在栈桥碰面好吗？|以shall开头问是否见面|提出邀约|ln40-906\n4|0|He/was/a pianist/last/year.|他去年是一名钢琴家。|过去用was再说职业|回忆职业|ln40-907\n4|0|We/saw/the ferry/this/morning.|我们今早看到了那艘渡轮。|先说谁看到什么再说时间|海边日记|ln40-900\n4|0|I/will/draw/a wave/soon.|我很快要画海浪。|人称在前再用will|个人计划|ln40-901\n4|0|Who/will/clean/the room/first?|谁会先打扫房间？|先确认谁先行动|顺序安排|ln40-902\n4|0|Teach/me/how to/observe/the ants.|教我怎么观察蚂蚁。|先说教谁再说怎样做|科学邀请|ln40-903\n4|0|Why/are/the mice/so/quiet?|那些老鼠为什么这么安静？|先问为什么再跟问句|询问特征|ln40-904\n4|0|Can/I/carry/your/postcard?|我能帮你拿明信片吗？|先问能不能再说带什么|提供帮助|ln40-905\n4|0|Shall/we/meet/at the/lighthouse?|我们在灯塔碰面好吗？|以shall开头问是否见面|提出邀约|ln40-906\n4|0|He/was/a nurse/last/year.|他去年是一名护士。|过去用was再说职业|回忆职业|ln40-907\n4|0|We/saw/the pearl/this/morning.|我们今早看到了那颗珍珠。|先说谁看到什么再说时间|海边日记|ln40-900\n4|0|I/will/collect/leaves/soon.|我很快要收集树叶。|人称在前再用will|个人计划|ln40-901\n4|0|Who/will/record/the score/first?|谁会先记录比分？|先确认谁先行动|顺序安排|ln40-902\n4|0|Teach/me/how to/compare/rocks.|教我怎么比较岩石。|先说教谁再说怎样做|科学邀请|ln40-903\n4|0|Why/are/the wolves/so/quiet?|那些狼为什么这么安静？|先问为什么再跟问句|询问特征|ln40-904\n4|0|Can/I/carry/your/box?|我能帮你拿盒子吗？|先问能不能再说带什么|提供帮助|ln40-905\n4|0|Shall/we/meet/at the/castle?|我们在城堡碰面好吗？|以shall开头问是否见面|提出邀约|ln40-906\n4|0|He/was/an inventor/last/year.|他去年是一名发明家。|过去用was再说职业|回忆职业|ln40-907\n4|0|We/saw/the net/this/morning.|我们今早看到了那张渔网。|先说谁看到什么再说时间|海边日记|ln40-900\n4|0|I/will/draw/a whale/soon.|我很快要画鲸鱼。|人称在前再用will|个人计划|ln40-901\n4|0|Who/will/print/the map/first?|谁会先打印地图？|先确认谁先行动|顺序安排|ln40-902\n4|0|Teach/me/how to/trace/a shadow.|教我怎么描画影子。|先说教谁再说怎样做|科学邀请|ln40-903\n4|0|Why/are/the owls/so/quiet?|那些猫头鹰为什么这么安静？|先问为什么再跟问句|询问特征|ln40-904\n4|0|Can/I/carry/your/ticket?|我能帮你拿票吗？|先问能不能再说带什么|提供帮助|ln40-905\n4|0|Shall/we/meet/at the/cave?|我们在洞穴碰面好吗？|以shall开头问是否见面|提出邀约|ln40-906\n4|0|He/was/a pilot/last/year.|他去年是一名飞行员。|过去用was再说职业|回忆职业|ln40-907\n4|0|We/saw/the reef/this/morning.|我们今早看到了那片礁石。|先说谁看到什么再说时间|海边日记|ln40-900\n4|0|I/will/watch/the tide/soon.|我很快要观察潮汐。|人称在前再用will|个人计划|ln40-901\n4|0|Who/will/pass/the ball/first?|谁会先传球？|先确认谁先行动|顺序安排|ln40-902\n4|0|Teach/me/how to/check/the soil.|教我怎么检查土壤。|先说教谁再说怎样做|科学邀请|ln40-903\n4|0|Why/are/the lions/so/quiet?|那些狮子为什么这么安静？|先问为什么再跟问句|询问特征|ln40-904\n4|0|Can/I/carry/your/pencil?|我能帮你拿铅笔吗？|先问能不能再说带什么|提供帮助|ln40-905\n4|0|Shall/we/meet/at the/park?|我们在公园碰面好吗？|以shall开头问是否见面|提出邀约|ln40-906\n4|0|He/was/a photographer/last/year.|他去年是一名摄影师。|过去用was再说职业|回忆职业|ln40-907\n4|0|We/saw/the cave/this/morning.|我们今早看到了那个洞穴。|先说谁看到什么再说时间|海边日记|ln40-900\n4|0|I/will/measure/a leaf/soon.|我很快要测量叶子。|人称在前再用will|个人计划|ln40-901\n4|0|Who/will/plan/a trip/first?|谁会先规划旅行？|先确认谁先行动|顺序安排|ln40-902\n4|0|Teach/me/how to/study/the sky.|教我怎么研究天空。|先说教谁再说怎样做|科学邀请|ln40-903\n4|0|Why/are/the horses/so/quiet?|那些马为什么这么安静？|先问为什么再跟问句|询问特征|ln40-904\n4|0|Can/I/carry/your/basket?|我能帮你拿篮子吗？|先问能不能再说带什么|提供帮助|ln40-905\n4|0|Shall/we/meet/at the/shop?|我们在商店碰面好吗？|以shall开头问是否见面|提出邀约|ln40-906\n4|0|He/was/a farmer/last/year.|他去年是一名农民。|过去用was再说职业|回忆职业|ln40-907\n4|0|We/saw/the cabin/this/morning.|我们今早看到了那间船舱。|先说谁看到什么再说时间|海边日记|ln40-900\n4|0|I/will/follow/the path/soon.|我很快要沿小路走。|人称在前再用will|个人计划|ln40-901\n4|0|Who/will/return/the books/first?|谁会先还书？|先确认谁先行动|顺序安排|ln40-902\n4|0|Teach/me/how to/measure/the fish.|教我怎么测量鱼身。|先说教谁再说怎样做|科学邀请|ln40-903\n4|0|Why/are/the foxes/so/quiet?|那些狐狸为什么这么安静？|先问为什么再跟问句|询问特征|ln40-904\n4|0|Can/I/carry/your/bag?|我能帮你拿包吗？|先问能不能再说带什么|提供帮助|ln40-905\n4|0|Shall/we/meet/at the/village?|我们在村庄碰面好吗？|以shall开头问是否见面|提出邀约|ln40-906\n4|0|He/was/a singer/last/year.|他去年是一名歌手。|过去用was再说职业|回忆职业|ln40-907\n4|0|We/saw/the anchor/this/morning.|我们今早看到了那个船锚。|先说谁看到什么再说时间|海边日记|ln40-900\n4|0|I/will/paint/the boat/soon.|我很快要给船上色。|人称在前再用will|个人计划|ln40-901\n4|0|Who/will/send/a note/first?|谁会先送便条？|先确认谁先行动|顺序安排|ln40-902\n4|0|Teach/me/how to/observe/the ice.|教我怎么观察冰块。|先说教谁再说怎样做|科学邀请|ln40-903\n4|0|Why/are/the cows/so/quiet?|那些奶牛为什么这么安静？|先问为什么再跟问句|询问特征|ln40-904\n4|0|Can/I/carry/your/scarf?|我能帮你拿围巾吗？|先问能不能再说带什么|提供帮助|ln40-905\n4|0|Shall/we/meet/at the/hotel?|我们在酒店碰面好吗？|以shall开头问是否见面|提出邀约|ln40-906\n4|0|He/was/a firefighter/last/year.|他去年是一名消防员。|过去用was再说职业|回忆职业|ln40-907\n4|0|We/saw/the island/this/morning.|我们今早看到了那座岛。|先说谁看到什么再说时间|海边日记|ln40-900\n4|0|I/will/collect/shells/soon.|我很快要收集贝壳。|人称在前再用will|个人计划|ln40-901\n4|0|Who/will/borrow/a book/first?|谁会先借书？|先确认谁先行动|顺序安排|ln40-902\n4|0|Teach/me/how to/weigh/the box.|教我怎么给箱子称重。|先说教谁再说怎样做|科学邀请|ln40-903\n4|0|Why/are/the geese/so/quiet?|那些鹅为什么这么安静？|先问为什么再跟问句|询问特征|ln40-904\n4|0|Can/I/carry/your/notebook?|我能帮你拿笔记本吗？|先问能不能再说带什么|提供帮助|ln40-905\n4|0|Shall/we/meet/at the/theater?|我们在剧院碰面好吗？|以shall开头问是否见面|提出邀约|ln40-906\n4|0|He/was/an actor/last/year.|他去年是一名演员。|过去用was再说职业|回忆职业|ln40-907\n4|1|We/can/help you/pack/the bags.|我们可以帮你打包行李。|帮助后接人再接动作|约定帮助|ln41-900\n4|1|They/are/planting/a seed/now.|他们此刻在播种。|正在做后面接动作对象|描述进展|ln41-901\n4|1|Did/they/count/the boats/too?|他们也数小船了吗？|did后面使用动词原形|回忆经历|ln41-902\n4|1|Why/not/visit/the village/today?|今天何不参观村庄？|用why not接原形|提出建议|ln41-903\n4|1|The snakes/look/bigger/than/before.|那些蛇看起来比以前大。|主语后加动作再加比较对象|观察变化|ln41-904\n4|1|Who/spotted/the/submarine/first?|谁最先发现那艘潜艇？|先问谁再跟过去式|谁先发现|ln41-905\n4|1|Is/this bag/yours/or/hers?|这个包是你的还是她的？|请别人说出归属|询问失主|ln41-906\n4|1|How much/do/these/oranges/cost?|这些橙子要多少钱？|用how much问花费|询问价钱|ln41-907\n4|1|We/can/help you/send/a note.|我们可以帮你送便条。|帮助后接人再接动作|约定帮助|ln41-900\n4|1|They/are/coloring/the chart/now.|他们此刻在给图表上色。|正在做后面接动作对象|描述进展|ln41-901\n4|1|Did/they/study/a shell/too?|他们也研究贝壳了吗？|did后面使用动词原形|回忆经历|ln41-902\n4|1|Why/not/visit/the pier/today?|今天何不参观栈桥？|用why not接原形|提出建议|ln41-903\n4|1|The camels/look/bigger/than/before.|那些骆驼看起来比以前大。|主语后加动作再加比较对象|观察变化|ln41-904\n4|1|Who/spotted/the/sail/first?|谁最先发现那张船帆？|先问谁再跟过去式|谁先发现|ln41-905\n4|1|Is/this card/yours/or/hers?|这张卡片是你的还是她的？|请别人说出归属|询问失主|ln41-906\n4|1|How much/do/these/peaches/cost?|这些桃子要多少钱？|用how much问花费|询问价钱|ln41-907\n4|1|We/can/help you/clean/the room.|我们可以帮你打扫房间。|帮助后接人再接动作|约定帮助|ln41-900\n4|1|They/are/testing/the water/now.|他们此刻在检测水质。|正在做后面接动作对象|描述进展|ln41-901\n4|1|Did/they/copy/the chart/too?|他们也抄录图表了吗？|did后面使用动词原形|回忆经历|ln41-902\n4|1|Why/not/visit/the library/today?|今天何不参观图书馆？|用why not接原形|提出建议|ln41-903\n4|1|The puppies/look/bigger/than/before.|那些小狗看起来比以前大。|主语后加动作再加比较对象|观察变化|ln41-904\n4|1|Who/spotted/the/dock/first?|谁最先发现那座码头？|先问谁再跟过去式|谁先发现|ln41-905\n4|1|Is/this crayon/yours/or/hers?|这支蜡笔是你的还是她的？|请别人说出归属|询问失主|ln41-906\n4|1|How much/do/these/tomatoes/cost?|这些番茄要多少钱？|用how much问花费|询问价钱|ln41-907\n4|1|We/can/help you/wash/the cups.|我们可以帮你洗杯子。|帮助后接人再接动作|约定帮助|ln41-900\n4|1|They/are/studying/the moon/now.|他们此刻在研究月球。|正在做后面接动作对象|描述进展|ln41-901\n4|1|Did/they/visit/the pier/too?|他们也参观栈桥了吗？|did后面使用动词原形|回忆经历|ln41-902\n4|1|Why/not/visit/the park/today?|今天何不参观公园？|用why not接原形|提出建议|ln41-903\n4|1|The lions/look/bigger/than/before.|那些狮子看起来比以前大。|主语后加动作再加比较对象|观察变化|ln41-904\n4|1|Who/spotted/the/flag/first?|谁最先发现那面旗帜？|先问谁再跟过去式|谁先发现|ln41-905\n4|1|Is/this map/yours/or/hers?|这张地图是你的还是她的？|请别人说出归属|询问失主|ln41-906\n4|1|How much/do/these/pineapples/cost?|这些菠萝要多少钱？|用how much问花费|询问价钱|ln41-907\n4|1|We/can/help you/count/the votes.|我们可以帮你计票。|帮助后接人再接动作|约定帮助|ln41-900\n4|1|They/are/testing/the wheel/now.|他们此刻在测试车轮。|正在做后面接动作对象|描述进展|ln41-901\n4|1|Did/they/test/the radio/too?|他们也测试电台了吗？|did后面使用动词原形|回忆经历|ln41-902\n4|1|Why/not/visit/the school/today?|今天何不参观学校？|用why not接原形|提出建议|ln41-903\n4|1|The cows/look/bigger/than/before.|那些奶牛看起来比以前大。|主语后加动作再加比较对象|观察变化|ln41-904\n4|1|Who/spotted/the/sailboat/first?|谁最先发现那艘帆船？|先问谁再跟过去式|谁先发现|ln41-905\n4|1|Is/this cup/yours/or/hers?|这个杯子是你的还是她的？|请别人说出归属|询问失主|ln41-906\n4|1|How much/do/these/carrots/cost?|这些胡萝卜要多少钱？|用how much问花费|询问价钱|ln41-907\n4|1|We/can/help you/share/a story.|我们可以帮你分享故事。|帮助后接人再接动作|约定帮助|ln41-900\n4|1|They/are/sketching/a flower/now.|他们此刻在画花的草图。|正在做后面接动作对象|描述进展|ln41-901\n4|1|Did/they/listen/to birds/too?|他们也听鸟叫了吗？|did后面使用动词原形|回忆经历|ln41-902\n4|1|Why/not/visit/the beach/today?|今天何不参观海滩？|用why not接原形|提出建议|ln41-903\n4|1|The rabbits/look/bigger/than/before.|那些兔子看起来比以前大。|主语后加动作再加比较对象|观察变化|ln41-904\n4|1|Who/spotted/the/island/first?|谁最先发现那座岛？|先问谁再跟过去式|谁先发现|ln41-905\n4|1|Is/this book/yours/or/hers?|这本书是你的还是她的？|请别人说出归属|询问失主|ln41-906\n4|1|How much/do/these/pears/cost?|这些梨要多少钱？|用how much问花费|询问价钱|ln41-907\n4|1|We/can/help you/check/the time.|我们可以帮你核对时间。|帮助后接人再接动作|约定帮助|ln41-900\n4|1|They/are/comparing/rocks/now.|他们此刻在比较岩石。|正在做后面接动作对象|描述进展|ln41-901\n4|1|Did/they/build/a model/too?|他们也制作模型了吗？|did后面使用动词原形|回忆经历|ln41-902\n4|1|Why/not/visit/the cafe/today?|今天何不参观咖啡馆？|用why not接原形|提出建议|ln41-903\n4|1|The tigers/look/bigger/than/before.|那些老虎看起来比以前大。|主语后加动作再加比较对象|观察变化|ln41-904\n4|1|Who/spotted/the/seal/first?|谁最先发现那只海豹？|先问谁再跟过去式|谁先发现|ln41-905\n4|1|Is/this spoon/yours/or/hers?|这把勺子是你的还是她的？|请别人说出归属|询问失主|ln41-906\n4|1|How much/do/these/grapes/cost?|这些葡萄要多少钱？|用how much问花费|询问价钱|ln41-907\n4|1|We/can/help you/help/the team.|我们可以帮你帮助队伍。|帮助后接人再接动作|约定帮助|ln41-900\n4|1|They/are/sorting/the rocks/now.|他们此刻在给岩石分类。|正在做后面接动作对象|描述进展|ln41-901\n4|1|Did/they/draw/a whale/too?|他们也画鲸鱼了吗？|did后面使用动词原形|回忆经历|ln41-902\n4|1|Why/not/visit/the zoo/today?|今天何不参观动物园？|用why not接原形|提出建议|ln41-903\n4|1|The hens/look/bigger/than/before.|那些母鸡看起来比以前大。|主语后加动作再加比较对象|观察变化|ln41-904\n4|1|Who/spotted/the/ferry/first?|谁最先发现那艘渡轮？|先问谁再跟过去式|谁先发现|ln41-905\n4|1|Is/this box/yours/or/hers?|这个盒子是你的还是她的？|请别人说出归属|询问失主|ln41-906\n4|1|How much/do/these/apples/cost?|这些苹果要多少钱？|用how much问花费|询问价钱|ln41-907\n4|1|We/can/help you/record/the score.|我们可以帮你记录比分。|帮助后接人再接动作|约定帮助|ln41-900\n4|1|They/are/moving/the lamp/now.|他们此刻在移动台灯。|正在做后面接动作对象|描述进展|ln41-901\n4|1|Did/they/visit/the bay/too?|他们也游览海湾了吗？|did后面使用动词原形|回忆经历|ln41-902\n4|1|Why/not/visit/the garden/today?|今天何不参观花园？|用why not接原形|提出建议|ln41-903\n4|1|The giraffes/look/bigger/than/before.|那些长颈鹿看起来比以前大。|主语后加动作再加比较对象|观察变化|ln41-904\n4|1|Who/spotted/the/cabin/first?|谁最先发现那间船舱？|先问谁再跟过去式|谁先发现|ln41-905\n4|1|Is/this sticker/yours/or/hers?|这张贴纸是你的还是她的？|请别人说出归属|询问失主|ln41-906\n4|1|How much/do/these/melons/cost?|这些甜瓜要多少钱？|用how much问花费|询问价钱|ln41-907\n4|1|We/can/help you/call/the guide.|我们可以帮你联系向导。|帮助后接人再接动作|约定帮助|ln41-900\n4|1|They/are/weighing/the box/now.|他们此刻在给箱子称重。|正在做后面接动作对象|描述进展|ln41-901\n4|1|Did/they/name/the boat/too?|他们也给船取名了吗？|did后面使用动词原形|回忆经历|ln41-902\n4|1|Why/not/visit/the museum/today?|今天何不参观博物馆？|用why not接原形|提出建议|ln41-903\n4|1|The foxes/look/bigger/than/before.|那些狐狸看起来比以前大。|主语后加动作再加比较对象|观察变化|ln41-904\n4|1|Who/spotted/the/fin/first?|谁最先发现那片鱼鳍？|先问谁再跟过去式|谁先发现|ln41-905\n4|1|Is/this button/yours/or/hers?|这颗纽扣是你的还是她的？|请别人说出归属|询问失主|ln41-906\n4|1|How much/do/these/cherries/cost?|这些樱桃要多少钱？|用how much问花费|询问价钱|ln41-907\n4|1|We/can/help you/design/a flag.|我们可以帮你设计旗帜。|帮助后接人再接动作|约定帮助|ln41-900\n4|1|They/are/measuring/the fish/now.|他们此刻在测量鱼身。|正在做后面接动作对象|描述进展|ln41-901\n4|1|Did/they/watch/the waves/too?|他们也看海浪了吗？|did后面使用动词原形|回忆经历|ln41-902\n4|1|Why/not/visit/the aquarium/today?|今天何不参观水族馆？|用why not接原形|提出建议|ln41-903\n4|1|The horses/look/bigger/than/before.|那些马看起来比以前大。|主语后加动作再加比较对象|观察变化|ln41-904\n4|1|Who/spotted/the/cave/first?|谁最先发现那个洞穴？|先问谁再跟过去式|谁先发现|ln41-905\n4|1|Is/this stamp/yours/or/hers?|这枚邮票是你的还是她的？|请别人说出归属|询问失主|ln41-906\n4|1|How much/do/these/eggs/cost?|这些鸡蛋要多少钱？|用how much问花费|询问价钱|ln41-907\n4|1|We/can/help you/prepare/lunch.|我们可以帮你准备午餐。|帮助后接人再接动作|约定帮助|ln41-900\n4|1|They/are/counting/the seeds/now.|他们此刻在数种子。|正在做后面接动作对象|描述进展|ln41-901\n4|1|Did/they/collect/leaves/too?|他们也收集树叶了吗？|did后面使用动词原形|回忆经历|ln41-902\n4|1|Why/not/visit/the hotel/today?|今天何不参观酒店？|用why not接原形|提出建议|ln41-903\n4|1|The goats/look/bigger/than/before.|那些山羊看起来比以前大。|主语后加动作再加比较对象|观察变化|ln41-904\n4|1|Who/spotted/the/harbor/first?|谁最先发现那座港口？|先问谁再跟过去式|谁先发现|ln41-905\n4|1|Is/this ruler/yours/or/hers?|这把尺子是你的还是她的？|请别人说出归属|询问失主|ln41-906\n4|1|How much/do/these/pumpkins/cost?|这些南瓜要多少钱？|用how much问花费|询问价钱|ln41-907\n4|1|We/can/help you/organize/a game.|我们可以帮你组织游戏。|帮助后接人再接动作|约定帮助|ln41-900\n4|1|They/are/watching/the clouds/now.|他们此刻在观察云朵。|正在做后面接动作对象|描述进展|ln41-901\n4|1|Did/they/check/the map/too?|他们也核对地图了吗？|did后面使用动词原形|回忆经历|ln41-902\n4|1|Why/not/visit/the bridge/today?|今天何不参观桥？|用why not接原形|提出建议|ln41-903\n4|1|The wolves/look/bigger/than/before.|那些狼看起来比以前大。|主语后加动作再加比较对象|观察变化|ln41-904\n4|1|Who/spotted/the/net/first?|谁最先发现那张渔网？|先问谁再跟过去式|谁先发现|ln41-905\n4|1|Is/this coin/yours/or/hers?|这枚硬币是你的还是她的？|请别人说出归属|询问失主|ln41-906\n4|1|How much/do/these/strawberries/cost?|这些草莓要多少钱？|用how much问花费|询问价钱|ln41-907\n4|1|We/can/help you/tidy/the desks.|我们可以帮你整理桌子。|帮助后接人再接动作|约定帮助|ln41-900\n4|1|They/are/observing/the ice/now.|他们此刻在观察冰块。|正在做后面接动作对象|描述进展|ln41-901\n4|1|Did/they/draw/a wave/too?|他们也画海浪了吗？|did后面使用动词原形|回忆经历|ln41-902\n4|1|Why/not/visit/the pool/today?|今天何不参观水池？|用why not接原形|提出建议|ln41-903\n4|1|The parrots/look/bigger/than/before.|那些鹦鹉看起来比以前大。|主语后加动作再加比较对象|观察变化|ln41-904\n4|1|Who/spotted/the/anchor/first?|谁最先发现那个船锚？|先问谁再跟过去式|谁先发现|ln41-905\n4|1|Is/this picture/yours/or/hers?|这幅画是你的还是她的？|请别人说出归属|询问失主|ln41-906\n4|1|How much/do/these/potatoes/cost?|这些土豆要多少钱？|用how much问花费|询问价钱|ln41-907\n4|1|We/can/help you/test/the light.|我们可以帮你测试灯光。|帮助后接人再接动作|约定帮助|ln41-900\n4|1|They/are/studying/the sky/now.|他们此刻在研究天空。|正在做后面接动作对象|描述进展|ln41-901\n4|1|Did/they/clean/the deck/too?|他们也打扫甲板了吗？|did后面使用动词原形|回忆经历|ln41-902\n4|1|Why/not/visit/the farm/today?|今天何不参观农场？|用why not接原形|提出建议|ln41-903\n4|1|The otters/look/bigger/than/before.|那些水獭看起来比以前大。|主语后加动作再加比较对象|观察变化|ln41-904\n4|1|Who/spotted/the/beach/first?|谁最先发现那片沙滩？|先问谁再跟过去式|谁先发现|ln41-905\n4|1|Is/this pen/yours/or/hers?|这支钢笔是你的还是她的？|请别人说出归属|询问失主|ln41-906\n4|1|How much/do/these/dumplings/cost?|这些饺子要多少钱？|用how much问花费|询问价钱|ln41-907\n4|2|We/asked/him to/print/the map.|我们请他打印地图。|请别人做事用ask加人|任务委托|ln42-900\n4|2|How/did/you/check/the scale?|你是怎么检查秤的？|想知道方法先问how|实验复盘|ln42-901\n4|2|How/about/recording/the time/together?|一起记录时间怎么样？|从建议开始按动作顺序放|讨论活动|ln42-902\n4|2|Do/you/remember/that/harbor?|你记得那座港口吗？|先问是否记得那处景物|记忆观察|ln42-903\n4|2|The bus/stopped/in front/of/the cave.|公交车停在洞穴前面。|地点前用经过的动作|地点描述|ln42-904\n4|2|I/need/the whistle/for/my trip.|这次旅行我需要哨子。|使用某物前先说需要它|说明目的|ln42-905\n4|2|There/were/more/ducks/before.|以前有更多鸭子。|多个用were再说以前的数量|观察数量|ln42-906\n4|2|Do/they/want to/become/vets?|他们想成为兽医吗？|问想不想成为一种职业|未来职业|ln42-907\n4|2|We/asked/him to/check/the list.|我们请他核对清单。|请别人做事用ask加人|任务委托|ln42-900\n4|2|How/did/you/sort/the rocks?|你是怎么给岩石分类的？|想知道方法先问how|实验复盘|ln42-901\n4|2|How/about/visiting/the bay/together?|一起游览海湾怎么样？|从建议开始按动作顺序放|讨论活动|ln42-902\n4|2|Do/you/remember/that/buoy?|你记得那个浮标吗？|先问是否记得那处景物|记忆观察|ln42-903\n4|2|The bus/stopped/in front/of/the pier.|公交车停在栈桥前面。|地点前用经过的动作|地点描述|ln42-904\n4|2|I/need/the crayon/for/my trip.|这次旅行我需要蜡笔。|使用某物前先说需要它|说明目的|ln42-905\n4|2|There/were/more/snakes/before.|以前有更多蛇。|多个用were再说以前的数量|观察数量|ln42-906\n4|2|Do/they/want to/become/pilots?|他们想成为飞行员吗？|问想不想成为一种职业|未来职业|ln42-907\n4|2|We/asked/him to/open/the gate.|我们请他打开大门。|请别人做事用ask加人|任务委托|ln42-900\n4|2|How/did/you/watch/the clouds?|你是怎么观察云朵的？|想知道方法先问how|实验复盘|ln42-901\n4|2|How/about/cleaning/the deck/together?|一起打扫甲板怎么样？|从建议开始按动作顺序放|讨论活动|ln42-902\n4|2|Do/you/remember/that/shell?|你记得那枚贝壳吗？|先问是否记得那处景物|记忆观察|ln42-903\n4|2|The bus/stopped/in front/of/the garden.|公交车停在花园前面。|地点前用经过的动作|地点描述|ln42-904\n4|2|I/need/the key/for/my trip.|这次旅行我需要钥匙。|使用某物前先说需要它|说明目的|ln42-905\n4|2|There/were/more/geese/before.|以前有更多鹅。|多个用were再说以前的数量|观察数量|ln42-906\n4|2|Do/they/want to/become/writers?|他们想成为作家吗？|问想不想成为一种职业|未来职业|ln42-907\n4|2|We/asked/him to/share/a story.|我们请他分享故事。|请别人做事用ask加人|任务委托|ln42-900\n4|2|How/did/you/plant/a seed?|你是怎么播种的？|想知道方法先问how|实验复盘|ln42-901\n4|2|How/about/carrying/the box/together?|一起搬箱子怎么样？|从建议开始按动作顺序放|讨论活动|ln42-902\n4|2|Do/you/remember/that/wave?|你记得那道海浪吗？|先问是否记得那处景物|记忆观察|ln42-903\n4|2|The bus/stopped/in front/of/the classroom.|公交车停在教室前面。|地点前用经过的动作|地点描述|ln42-904\n4|2|I/need/the map/for/my trip.|这次旅行我需要地图。|使用某物前先说需要它|说明目的|ln42-905\n4|2|There/were/more/elephants/before.|以前有更多大象。|多个用were再说以前的数量|观察数量|ln42-906\n4|2|Do/they/want to/become/players?|他们想成为选手吗？|问想不想成为一种职业|未来职业|ln42-907\n4|2|We/asked/him to/repair/the bike.|我们请他修自行车。|请别人做事用ask加人|任务委托|ln42-900\n4|2|How/did/you/test/the idea?|你是怎么检验想法的？|想知道方法先问how|实验复盘|ln42-901\n4|2|How/about/visiting/the pier/together?|一起参观栈桥怎么样？|从建议开始按动作顺序放|讨论活动|ln42-902\n4|2|Do/you/remember/that/submarine?|你记得那艘潜艇吗？|先问是否记得那处景物|记忆观察|ln42-903\n4|2|The bus/stopped/in front/of/the theater.|公交车停在剧院前面。|地点前用经过的动作|地点描述|ln42-904\n4|2|I/need/the stamp/for/my trip.|这次旅行我需要邮票。|使用某物前先说需要它|说明目的|ln42-905\n4|2|There/were/more/chicks/before.|以前有更多小鸡。|多个用were再说以前的数量|观察数量|ln42-906\n4|2|Do/they/want to/become/nurses?|他们想成为护士吗？|问想不想成为一种职业|未来职业|ln42-907\n4|2|We/asked/him to/call/the guide.|我们请他联系向导。|请别人做事用ask加人|任务委托|ln42-900\n4|2|How/did/you/heat/the water?|你是怎么给水加热的？|想知道方法先问how|实验复盘|ln42-901\n4|2|How/about/counting/the crabs/together?|一起数螃蟹怎么样？|从建议开始按动作顺序放|讨论活动|ln42-902\n4|2|Do/you/remember/that/starfish?|你记得那只海星吗？|先问是否记得那处景物|记忆观察|ln42-903\n4|2|The bus/stopped/in front/of/the hotel.|公交车停在酒店前面。|地点前用经过的动作|地点描述|ln42-904\n4|2|I/need/the coat/for/my trip.|这次旅行我需要外套。|使用某物前先说需要它|说明目的|ln42-905\n4|2|There/were/more/puppies/before.|以前有更多小狗。|多个用were再说以前的数量|观察数量|ln42-906\n4|2|Do/they/want to/become/designers?|他们想成为设计师吗？|问想不想成为一种职业|未来职业|ln42-907\n4|2|We/asked/him to/record/the score.|我们请他记录比分。|请别人做事用ask加人|任务委托|ln42-900\n4|2|How/did/you/move/the lamp?|你是怎么移动台灯的？|想知道方法先问how|实验复盘|ln42-901\n4|2|How/about/testing/the radio/together?|一起测试电台怎么样？|从建议开始按动作顺序放|讨论活动|ln42-902\n4|2|Do/you/remember/that/cliff?|你记得那处悬崖吗？|先问是否记得那处景物|记忆观察|ln42-903\n4|2|The bus/stopped/in front/of/the cafe.|公交车停在咖啡馆前面。|地点前用经过的动作|地点描述|ln42-904\n4|2|I/need/the scarf/for/my trip.|这次旅行我需要围巾。|使用某物前先说需要它|说明目的|ln42-905\n4|2|There/were/more/pandas/before.|以前有更多熊猫。|多个用were再说以前的数量|观察数量|ln42-906\n4|2|Do/they/want to/become/coaches?|他们想成为教练吗？|问想不想成为一种职业|未来职业|ln42-907\n4|2|We/asked/him to/clean/the room.|我们请他打扫房间。|请别人做事用ask加人|任务委托|ln42-900\n4|2|How/did/you/observe/the ants?|你是怎么观察蚂蚁的？|想知道方法先问how|实验复盘|ln42-901\n4|2|How/about/listening/to birds/together?|一起听鸟叫怎么样？|从建议开始按动作顺序放|讨论活动|ln42-902\n4|2|Do/you/remember/that/dock?|你记得那座码头吗？|先问是否记得那处景物|记忆观察|ln42-903\n4|2|The bus/stopped/in front/of/the lighthouse.|公交车停在灯塔前面。|地点前用经过的动作|地点描述|ln42-904\n4|2|I/need/the postcard/for/my trip.|这次旅行我需要明信片。|使用某物前先说需要它|说明目的|ln42-905\n4|2|There/were/more/hens/before.|以前有更多母鸡。|多个用were再说以前的数量|观察数量|ln42-906\n4|2|Do/they/want to/become/firefighters?|他们想成为消防员吗？|问想不想成为一种职业|未来职业|ln42-907\n4|2|We/asked/him to/finish/the job.|我们请他完成任务。|请别人做事用ask加人|任务委托|ln42-900\n4|2|How/did/you/draw/a cell?|你是怎么画细胞的？|想知道方法先问how|实验复盘|ln42-901\n4|2|How/about/following/the path/together?|一起沿小路走怎么样？|从建议开始按动作顺序放|讨论活动|ln42-902\n4|2|Do/you/remember/that/sail?|你记得那张船帆吗？|先问是否记得那处景物|记忆观察|ln42-903\n4|2|The bus/stopped/in front/of/the bakery.|公交车停在面包店前面。|地点前用经过的动作|地点描述|ln42-904\n4|2|I/need/the pouch/for/my trip.|这次旅行我需要小袋。|使用某物前先说需要它|说明目的|ln42-905\n4|2|There/were/more/hamsters/before.|以前有更多仓鼠。|多个用were再说以前的数量|观察数量|ln42-906\n4|2|Do/they/want to/become/guides?|他们想成为导游吗？|问想不想成为一种职业|未来职业|ln42-907\n4|2|We/asked/him to/count/the votes.|我们请他计票。|请别人做事用ask加人|任务委托|ln42-900\n4|2|How/did/you/check/the soil?|你是怎么检查土壤的？|想知道方法先问how|实验复盘|ln42-901\n4|2|How/about/building/a model/together?|一起制作模型怎么样？|从建议开始按动作顺序放|讨论活动|ln42-902\n4|2|Do/you/remember/that/canoe?|你记得那艘独木舟吗？|先问是否记得那处景物|记忆观察|ln42-903\n4|2|The bus/stopped/in front/of/the beach.|公交车停在海滩前面。|地点前用经过的动作|地点描述|ln42-904\n4|2|I/need/the ruler/for/my trip.|这次旅行我需要尺子。|使用某物前先说需要它|说明目的|ln42-905\n4|2|There/were/more/wolves/before.|以前有更多狼。|多个用were再说以前的数量|观察数量|ln42-906\n4|2|Do/they/want to/become/dentists?|他们想成为牙医吗？|问想不想成为一种职业|未来职业|ln42-907\n4|2|We/asked/him to/lead/the group.|我们请他带队。|请别人做事用ask加人|任务委托|ln42-900\n4|2|How/did/you/color/the chart?|你是怎么给图表上色的？|想知道方法先问how|实验复盘|ln42-901\n4|2|How/about/studying/a shell/together?|一起研究贝壳怎么样？|从建议开始按动作顺序放|讨论活动|ln42-902\n4|2|Do/you/remember/that/flag?|你记得那面旗帜吗？|先问是否记得那处景物|记忆观察|ln42-903\n4|2|The bus/stopped/in front/of/the park.|公交车停在公园前面。|地点前用经过的动作|地点描述|ln42-904\n4|2|I/need/the bell/for/my trip.|这次旅行我需要铃铛。|使用某物前先说需要它|说明目的|ln42-905\n4|2|There/were/more/frogs/before.|以前有更多青蛙。|多个用were再说以前的数量|观察数量|ln42-906\n4|2|Do/they/want to/become/pianists?|他们想成为钢琴家吗？|问想不想成为一种职业|未来职业|ln42-907\n4|2|We/asked/him to/paint/a sign.|我们请他画标牌。|请别人做事用ask加人|任务委托|ln42-900\n4|2|How/did/you/study/the moon?|你是怎么研究月球的？|想知道方法先问how|实验复盘|ln42-901\n4|2|How/about/testing/a raft/together?|一起测试木筏怎么样？|从建议开始按动作顺序放|讨论活动|ln42-902\n4|2|Do/you/remember/that/raft?|你记得那只木筏吗？|先问是否记得那处景物|记忆观察|ln42-903\n4|2|The bus/stopped/in front/of/the tunnel.|公交车停在隧道前面。|地点前用经过的动作|地点描述|ln42-904\n4|2|I/need/the notebook/for/my trip.|这次旅行我需要笔记本。|使用某物前先说需要它|说明目的|ln42-905\n4|2|There/were/more/dogs/before.|以前有更多狗。|多个用were再说以前的数量|观察数量|ln42-906\n4|2|Do/they/want to/become/runners?|他们想成为跑步选手吗？|问想不想成为一种职业|未来职业|ln42-907\n4|2|We/asked/him to/welcome/the team.|我们请他迎接队伍。|请别人做事用ask加人|任务委托|ln42-900\n4|2|How/did/you/measure/the fish?|你是怎么测量鱼身的？|想知道方法先问how|实验复盘|ln42-901\n4|2|How/about/painting/the boat/together?|一起给船上色怎么样？|从建议开始按动作顺序放|讨论活动|ln42-902\n4|2|Do/you/remember/that/dolphin?|你记得那只海豚吗？|先问是否记得那处景物|记忆观察|ln42-903\n4|2|The bus/stopped/in front/of/the school.|公交车停在学校前面。|地点前用经过的动作|地点描述|ln42-904\n4|2|I/need/the mask/for/my trip.|这次旅行我需要面具。|使用某物前先说需要它|说明目的|ln42-905\n4|2|There/were/more/seals/before.|以前有更多海豹。|多个用were再说以前的数量|观察数量|ln42-906\n4|2|Do/they/want to/become/engineers?|他们想成为工程师吗？|问想不想成为一种职业|未来职业|ln42-907\n4|2|We/asked/him to/pack/the bags.|我们请他打包行李。|请别人做事用ask加人|任务委托|ln42-900\n4|2|How/did/you/trace/a shadow?|你是怎么描画影子的？|想知道方法先问how|实验复盘|ln42-901\n4|2|How/about/checking/the wind/together?|一起查看风向怎么样？|从建议开始按动作顺序放|讨论活动|ln42-902\n4|2|Do/you/remember/that/anchor?|你记得那个船锚吗？|先问是否记得那处景物|记忆观察|ln42-903\n4|2|The bus/stopped/in front/of/the library.|公交车停在图书馆前面。|地点前用经过的动作|地点描述|ln42-904\n4|2|I/need/the brush/for/my trip.|这次旅行我需要刷子。|使用某物前先说需要它|说明目的|ln42-905\n4|2|There/were/more/rabbits/before.|以前有更多兔子。|多个用were再说以前的数量|观察数量|ln42-906\n4|2|Do/they/want to/become/musicians?|他们想成为音乐家吗？|问想不想成为一种职业|未来职业|ln42-907\n4|2|We/asked/him to/wash/the cups.|我们请他洗杯子。|请别人做事用ask加人|任务委托|ln42-900\n4|2|How/did/you/compare/shadows?|你是怎么比较影子的？|想知道方法先问how|实验复盘|ln42-901\n4|2|How/about/checking/the rope/together?|一起检查绳子怎么样？|从建议开始按动作顺序放|讨论活动|ln42-902\n4|2|Do/you/remember/that/bay?|你记得那处海湾吗？|先问是否记得那处景物|记忆观察|ln42-903\n4|2|The bus/stopped/in front/of/the harbor.|公交车停在港口前面。|地点前用经过的动作|地点描述|ln42-904\n4|2|I/need/the pencil case/for/my trip.|这次旅行我需要铅笔盒。|使用某物前先说需要它|说明目的|ln42-905\n4|2|There/were/more/otters/before.|以前有更多水獭。|多个用were再说以前的数量|观察数量|ln42-906\n4|2|Do/they/want to/become/actors?|他们想成为演员吗？|问想不想成为一种职业|未来职业|ln42-907\n5|0|I/promise/to/organize/a game.|我答应组织游戏。|先说人称再用promise to|承诺帮助|ln50-900\n5|0|Have you/ever/tried/copying/the chart?|你试过抄录图表吗？|问是否尝试过用完成时|比较经历|ln50-901\n5|0|Please/remember/to/study/the sky.|请记住要研究天空。|记得去做用remember to|探究步骤|ln50-902\n5|0|When/did/you/see/the net?|你什么时候见到那张渔网的？|用when开启过去的问句|记录时间|ln50-903\n5|0|Why/did/they/visit/the tower?|他们为何去了塔？|我们去某地前先说为什么|说明目的|ln50-904\n5|0|We/see/fewer camels/than/before.|我们看到的骆驼比以前少。|先对比两个时期的数量|描述动物|ln50-905\n5|0|The coin/belongs/to/my/brother.|这枚硬币属于我哥哥。|说物品属于谁用belongs to|说明归属|ln50-906\n5|0|How often/do/you/feed/the birds?|你多久喂鸟一次？|用how often问多久一次|习惯问句|ln50-907\n5|0|I/promise/to/repair/the bike.|我答应修自行车。|先说人称再用promise to|承诺帮助|ln50-900\n5|0|Have you/ever/tried/following/the path?|你试过沿小路走吗？|问是否尝试过用完成时|比较经历|ln50-901\n5|0|Please/remember/to/check/the soil.|请记住要检查土壤。|记得去做用remember to|探究步骤|ln50-902\n5|0|When/did/you/see/the dolphin?|你什么时候见到那只海豚的？|用when开启过去的问句|记录时间|ln50-903\n5|0|Why/did/they/visit/the school?|他们为何去了学校？|我们去某地前先说为什么|说明目的|ln50-904\n5|0|We/see/fewer mice/than/before.|我们看到的老鼠比以前少。|先对比两个时期的数量|描述动物|ln50-905\n5|0|The bell/belongs/to/my/brother.|这个铃铛属于我哥哥。|说物品属于谁用belongs to|说明归属|ln50-906\n5|0|How often/do/you/water/the plants?|你多久给植物浇水一次？|用how often问多久一次|习惯问句|ln50-907\n5|0|I/promise/to/collect/the keys.|我答应收集钥匙。|先说人称再用promise to|承诺帮助|ln50-900\n5|0|Have you/ever/tried/studying/the stars?|你试过研究星星吗？|问是否尝试过用完成时|比较经历|ln50-901\n5|0|Please/remember/to/watch/the clouds.|请记住要观察云朵。|记得去做用remember to|探究步骤|ln50-902\n5|0|When/did/you/see/the bay?|你什么时候见到那处海湾的？|用when开启过去的问句|记录时间|ln50-903\n5|0|Why/did/they/visit/the gate?|他们为何去了大门？|我们去某地前先说为什么|说明目的|ln50-904\n5|0|We/see/fewer geese/than/before.|我们看到的鹅比以前少。|先对比两个时期的数量|描述动物|ln50-905\n5|0|The fork/belongs/to/my/brother.|这把叉子属于我哥哥。|说物品属于谁用belongs to|说明归属|ln50-906\n5|0|How often/do/you/recycle/bottles?|你多久回收瓶子一次？|用how often问多久一次|习惯问句|ln50-907\n5|0|I/promise/to/check/the time.|我答应核对时间。|先说人称再用promise to|承诺帮助|ln50-900\n5|0|Have you/ever/tried/painting/a sunset?|你试过画日落吗？|问是否尝试过用完成时|比较经历|ln50-901\n5|0|Please/remember/to/measure/the fish.|请记住要测量鱼身。|记得去做用remember to|探究步骤|ln50-902\n5|0|When/did/you/see/the pearl?|你什么时候见到那颗珍珠的？|用when开启过去的问句|记录时间|ln50-903\n5|0|Why/did/they/visit/the castle?|他们为何去了城堡？|我们去某地前先说为什么|说明目的|ln50-904\n5|0|We/see/fewer pigs/than/before.|我们看到的猪比以前少。|先对比两个时期的数量|描述动物|ln50-905\n5|0|The key/belongs/to/my/brother.|这把钥匙属于我哥哥。|说物品属于谁用belongs to|说明归属|ln50-906\n5|0|How often/do/you/sort/the trash?|你多久分类垃圾一次？|用how often问多久一次|习惯问句|ln50-907\n5|0|I/promise/to/finish/the job.|我答应完成任务。|先说人称再用promise to|承诺帮助|ln50-900\n5|0|Have you/ever/tried/visiting/the pier?|你试过参观栈桥吗？|问是否尝试过用完成时|比较经历|ln50-901\n5|0|Please/remember/to/test/the idea.|请记住要检验想法。|记得去做用remember to|探究步骤|ln50-902\n5|0|When/did/you/see/the whale?|你什么时候见到那头鲸的？|用when开启过去的问句|记录时间|ln50-903\n5|0|Why/did/they/visit/the lighthouse?|他们为何去了灯塔？|我们去某地前先说为什么|说明目的|ln50-904\n5|0|We/see/fewer goats/than/before.|我们看到的山羊比以前少。|先对比两个时期的数量|描述动物|ln50-905\n5|0|The watch/belongs/to/my/brother.|这块手表属于我哥哥。|说物品属于谁用belongs to|说明归属|ln50-906\n5|0|How often/do/you/repair/bikes?|你多久修理自行车一次？|用how often问多久一次|习惯问句|ln50-907\n5|0|I/promise/to/plan/a trip.|我答应规划旅行。|先说人称再用promise to|承诺帮助|ln50-900\n5|0|Have you/ever/tried/testing/a raft?|你试过测试木筏吗？|问是否尝试过用完成时|比较经历|ln50-901\n5|0|Please/remember/to/observe/the ants.|请记住要观察蚂蚁。|记得去做用remember to|探究步骤|ln50-902\n5|0|When/did/you/see/the cabin?|你什么时候见到那间船舱的？|用when开启过去的问句|记录时间|ln50-903\n5|0|Why/did/they/visit/the aquarium?|他们为何去了水族馆？|我们去某地前先说为什么|说明目的|ln50-904\n5|0|We/see/fewer ducks/than/before.|我们看到的鸭子比以前少。|先对比两个时期的数量|描述动物|ln50-905\n5|0|The camera/belongs/to/my/brother.|这台相机属于我哥哥。|说物品属于谁用belongs to|说明归属|ln50-906\n5|0|How often/do/you/watch/birds?|你多久观察鸟类一次？|用how often问多久一次|习惯问句|ln50-907\n5|0|I/promise/to/design/a flag.|我答应设计旗帜。|先说人称再用promise to|承诺帮助|ln50-900\n5|0|Have you/ever/tried/drawing/a whale?|你试过画鲸鱼吗？|问是否尝试过用完成时|比较经历|ln50-901\n5|0|Please/remember/to/record/the sound.|请记住要录音。|记得去做用remember to|探究步骤|ln50-902\n5|0|When/did/you/see/the submarine?|你什么时候见到那艘潜艇的？|用when开启过去的问句|记录时间|ln50-903\n5|0|Why/did/they/visit/the harbor?|他们为何去了港口？|我们去某地前先说为什么|说明目的|ln50-904\n5|0|We/see/fewer kittens/than/before.|我们看到的小猫比以前少。|先对比两个时期的数量|描述动物|ln50-905\n5|0|The spoon/belongs/to/my/brother.|这把勺子属于我哥哥。|说物品属于谁用belongs to|说明归属|ln50-906\n5|0|How often/do/you/clean/the beach?|你多久清理海滩一次？|用how often问多久一次|习惯问句|ln50-907\n5|0|I/promise/to/start/the game.|我答应开始游戏。|先说人称再用promise to|承诺帮助|ln50-900\n5|0|Have you/ever/tried/collecting/shells?|你试过收集贝壳吗？|问是否尝试过用完成时|比较经历|ln50-901\n5|0|Please/remember/to/color/the chart.|请记住要给图表上色。|记得去做用remember to|探究步骤|ln50-902\n5|0|When/did/you/see/the sail?|你什么时候见到那张船帆的？|用when开启过去的问句|记录时间|ln50-903\n5|0|Why/did/they/visit/the bridge?|他们为何去了桥？|我们去某地前先说为什么|说明目的|ln50-904\n5|0|We/see/fewer snakes/than/before.|我们看到的蛇比以前少。|先对比两个时期的数量|描述动物|ln50-905\n5|0|The umbrella/belongs/to/my/brother.|这把伞属于我哥哥。|说物品属于谁用belongs to|说明归属|ln50-906\n5|0|How often/do/you/grow/flowers?|你多久种花一次？|用how often问多久一次|习惯问句|ln50-907\n5|0|I/promise/to/share/a story.|我答应分享故事。|先说人称再用promise to|承诺帮助|ln50-900\n5|0|Have you/ever/tried/testing/the radio?|你试过测试电台吗？|问是否尝试过用完成时|比较经历|ln50-901\n5|0|Please/remember/to/record/the date.|请记住要记录日期。|记得去做用remember to|探究步骤|ln50-902\n5|0|When/did/you/see/the sailboat?|你什么时候见到那艘帆船的？|用when开启过去的问句|记录时间|ln50-903\n5|0|Why/did/they/visit/the farm?|他们为何去了农场？|我们去某地前先说为什么|说明目的|ln50-904\n5|0|We/see/fewer birds/than/before.|我们看到的鸟比以前少。|先对比两个时期的数量|描述动物|ln50-905\n5|0|The towel/belongs/to/my/brother.|这条毛巾属于我哥哥。|说物品属于谁用belongs to|说明归属|ln50-906\n5|0|How often/do/you/save/energy?|你多久节约能源一次？|用how often问多久一次|习惯问句|ln50-907\n5|0|I/promise/to/return/the books.|我答应还书。|先说人称再用promise to|承诺帮助|ln50-900\n5|0|Have you/ever/tried/counting/the seals?|你试过数海豹吗？|问是否尝试过用完成时|比较经历|ln50-901\n5|0|Please/remember/to/compare/rocks.|请记住要比较岩石。|记得去做用remember to|探究步骤|ln50-902\n5|0|When/did/you/see/the seagull?|你什么时候见到那只海鸥的？|用when开启过去的问句|记录时间|ln50-903\n5|0|Why/did/they/visit/the theater?|他们为何去了剧院？|我们去某地前先说为什么|说明目的|ln50-904\n5|0|We/see/fewer foxes/than/before.|我们看到的狐狸比以前少。|先对比两个时期的数量|描述动物|ln50-905\n5|0|The cup/belongs/to/my/brother.|这个杯子属于我哥哥。|说物品属于谁用belongs to|说明归属|ln50-906\n5|0|How often/do/you/make/lunch?|你多久做午饭一次？|用how often问多久一次|习惯问句|ln50-907\n5|0|I/promise/to/wash/the cups.|我答应洗杯子。|先说人称再用promise to|承诺帮助|ln50-900\n5|0|Have you/ever/tried/measuring/the tail?|你试过测量尾巴吗？|问是否尝试过用完成时|比较经历|ln50-901\n5|0|Please/remember/to/study/the moon.|请记住要研究月球。|记得去做用remember to|探究步骤|ln50-902\n5|0|When/did/you/see/the starfish?|你什么时候见到那只海星的？|用when开启过去的问句|记录时间|ln50-903\n5|0|Why/did/they/visit/the zoo?|他们为何去了动物园？|我们去某地前先说为什么|说明目的|ln50-904\n5|0|We/see/fewer pandas/than/before.|我们看到的熊猫比以前少。|先对比两个时期的数量|描述动物|ln50-905\n5|0|The lantern/belongs/to/my/brother.|这盏灯笼属于我哥哥。|说物品属于谁用belongs to|说明归属|ln50-906\n5|0|How often/do/you/share/books?|你多久分享书籍一次？|用how often问多久一次|习惯问句|ln50-907\n5|0|I/promise/to/carry/the flag.|我答应举旗子。|先说人称再用promise to|承诺帮助|ln50-900\n5|0|Have you/ever/tried/building/a model?|你试过制作模型吗？|问是否尝试过用完成时|比较经历|ln50-901\n5|0|Please/remember/to/test/a magnet.|请记住要测试磁铁。|记得去做用remember to|探究步骤|ln50-902\n5|0|When/did/you/see/the island?|你什么时候见到那座岛的？|用when开启过去的问句|记录时间|ln50-903\n5|0|Why/did/they/visit/the museum?|他们为何去了博物馆？|我们去某地前先说为什么|说明目的|ln50-904\n5|0|We/see/fewer kangaroos/than/before.|我们看到的袋鼠比以前少。|先对比两个时期的数量|描述动物|ln50-905\n5|0|The postcard/belongs/to/my/brother.|这张明信片属于我哥哥。|说物品属于谁用belongs to|说明归属|ln50-906\n5|0|How often/do/you/fold/the clothes?|你多久叠衣服一次？|用how often问多久一次|习惯问句|ln50-907\n5|0|I/promise/to/send/a note.|我答应送便条。|先说人称再用promise to|承诺帮助|ln50-900\n5|0|Have you/ever/tried/carrying/the box?|你试过搬箱子吗？|问是否尝试过用完成时|比较经历|ln50-901\n5|0|Please/remember/to/compare/leaves.|请记住要比较叶子。|记得去做用remember to|探究步骤|ln50-902\n5|0|When/did/you/see/the crab?|你什么时候见到那只螃蟹的？|用when开启过去的问句|记录时间|ln50-903\n5|0|Why/did/they/visit/the garden?|他们为何去了花园？|我们去某地前先说为什么|说明目的|ln50-904\n5|0|We/see/fewer owls/than/before.|我们看到的猫头鹰比以前少。|先对比两个时期的数量|描述动物|ln50-905\n5|0|The ticket/belongs/to/my/brother.|这张票属于我哥哥。|说物品属于谁用belongs to|说明归属|ln50-906\n5|0|How often/do/you/protect/animals?|你多久保护动物一次？|用how often问多久一次|习惯问句|ln50-907\n5|0|I/promise/to/count/the votes.|我答应计票。|先说人称再用promise to|承诺帮助|ln50-900\n5|0|Have you/ever/tried/recording/the time?|你试过记录时间吗？|问是否尝试过用完成时|比较经历|ln50-901\n5|0|Please/remember/to/observe/the ice.|请记住要观察冰块。|记得去做用remember to|探究步骤|ln50-902\n5|0|When/did/you/see/the fin?|你什么时候见到那片鱼鳍的？|用when开启过去的问句|记录时间|ln50-903\n5|0|Why/did/they/visit/the classroom?|他们为何去了教室？|我们去某地前先说为什么|说明目的|ln50-904\n5|0|We/see/fewer hamsters/than/before.|我们看到的仓鼠比以前少。|先对比两个时期的数量|描述动物|ln50-905\n5|0|The button/belongs/to/my/brother.|这颗纽扣属于我哥哥。|说物品属于谁用belongs to|说明归属|ln50-906\n5|0|How often/do/you/care/for trees?|你多久养护树木一次？|用how often问多久一次|习惯问句|ln50-907\n5|0|I/promise/to/check/the list.|我答应核对清单。|先说人称再用promise to|承诺帮助|ln50-900\n5|0|Have you/ever/tried/checking/the rope?|你试过检查绳子吗？|问是否尝试过用完成时|比较经历|ln50-901\n5|0|Please/remember/to/compare/shadows.|请记住要比较影子。|记得去做用remember to|探究步骤|ln50-902\n5|0|When/did/you/see/the wave?|你什么时候见到那道海浪的？|用when开启过去的问句|记录时间|ln50-903\n5|0|Why/did/they/visit/the village?|他们为何去了村庄？|我们去某地前先说为什么|说明目的|ln50-904\n5|0|We/see/fewer frogs/than/before.|我们看到的青蛙比以前少。|先对比两个时期的数量|描述动物|ln50-905\n5|0|The coat/belongs/to/my/brother.|这件外套属于我哥哥。|说物品属于谁用belongs to|说明归属|ln50-906\n5|0|How often/do/you/use/less paper?|你多久少用纸一次？|用how often问多久一次|习惯问句|ln50-907\n5|1|We/learned/how to/weigh/the box.|我们学会了怎样给箱子称重。|先说学会再说怎样做|实验计划|ln51-900\n5|1|Why/did/they stop/to collect/shells?|他们为何停下来收集贝壳？|先问为何再问停下来|原因问句|ln51-901\n5|1|We/did/not/pass/the ball.|我们没有传球。|用否定说没按计划做|过去行动|ln51-902\n5|1|The cliff/seems/smaller/than/before.|那处悬崖似乎比以前小。|先说看起来怎样再说比较|描述变化|ln51-903\n5|1|What time/did/you reach/the/aquarium?|你几点到达水族馆的？|用what time开头问时间|约定时刻|ln51-904\n5|1|Is/this/the brush/you/found?|这是你找到的刷子吗？|先问是不是再补充谁找到|指认失物|ln51-905\n5|1|Why/are/the chicks/still/outside?|那些小鸡为什么还在外面？|问为何还没有回来|询问缘由|ln51-906\n5|1|My uncle/was/an engineer/years/ago.|我叔叔多年前是工程师。|职业后面跟从前的时间|人物经历|ln51-907\n5|1|We/learned/how to/watch/the clouds.|我们学会了怎样观察云朵。|先说学会再说怎样做|实验计划|ln51-900\n5|1|Why/did/they stop/to measure/the tail?|他们为何停下来测量尾巴？|先问为何再问停下来|原因问句|ln51-901\n5|1|We/did/not/plan/a trip.|我们没有规划旅行。|用否定说没按计划做|过去行动|ln51-902\n5|1|The seal/seems/smaller/than/before.|那只海豹似乎比以前小。|先说看起来怎样再说比较|描述变化|ln51-903\n5|1|What time/did/you reach/the/museum?|你几点到达博物馆的？|用what time开头问时间|约定时刻|ln51-904\n5|1|Is/this/the mask/you/found?|这是你找到的面具吗？|先问是不是再补充谁找到|指认失物|ln51-905\n5|1|Why/are/the bears/still/outside?|那些熊为什么还在外面？|问为何还没有回来|询问缘由|ln51-906\n5|1|My uncle/was/a painter/years/ago.|我叔叔多年前是油画家。|职业后面跟从前的时间|人物经历|ln51-907\n5|1|We/learned/how to/test/the water.|我们学会了怎样检测水质。|先说学会再说怎样做|实验计划|ln51-900\n5|1|Why/did/they stop/to check/the map?|他们为何停下来核对地图？|先问为何再问停下来|原因问句|ln51-901\n5|1|We/did/not/help/the team.|我们没有帮助队伍。|用否定说没按计划做|过去行动|ln51-902\n5|1|The fin/seems/smaller/than/before.|那片鱼鳍似乎比以前小。|先说看起来怎样再说比较|描述变化|ln51-903\n5|1|What time/did/you reach/the/theater?|你几点到达剧院的？|用what time开头问时间|约定时刻|ln51-904\n5|1|Is/this/the bell/you/found?|这是你找到的铃铛吗？|先问是不是再补充谁找到|指认失物|ln51-905\n5|1|Why/are/the camels/still/outside?|那些骆驼为什么还在外面？|问为何还没有回来|询问缘由|ln51-906\n5|1|My uncle/was/a cook/years/ago.|我叔叔多年前是厨师。|职业后面跟从前的时间|人物经历|ln51-907\n5|1|We/learned/how to/measure/rain.|我们学会了怎样测量雨量。|先说学会再说怎样做|实验计划|ln51-900\n5|1|Why/did/they stop/to count/the boats?|他们为何停下来数小船？|先问为何再问停下来|原因问句|ln51-901\n5|1|We/did/not/count/the votes.|我们没有计票。|用否定说没按计划做|过去行动|ln51-902\n5|1|The ferry/seems/smaller/than/before.|那艘渡轮似乎比以前小。|先说看起来怎样再说比较|描述变化|ln51-903\n5|1|What time/did/you reach/the/pier?|你几点到达栈桥的？|用what time开头问时间|约定时刻|ln51-904\n5|1|Is/this/the cap/you/found?|这是你找到的帽子吗？|先问是不是再补充谁找到|指认失物|ln51-905\n5|1|Why/are/the goats/still/outside?|那些山羊为什么还在外面？|问为何还没有回来|询问缘由|ln51-906\n5|1|My uncle/was/a farmer/years/ago.|我叔叔多年前是农民。|职业后面跟从前的时间|人物经历|ln51-907\n5|1|We/learned/how to/test/a magnet.|我们学会了怎样测试磁铁。|先说学会再说怎样做|实验计划|ln51-900\n5|1|Why/did/they stop/to visit/the bay?|他们为何停下来游览海湾？|先问为何再问停下来|原因问句|ln51-901\n5|1|We/did/not/carry/the flag.|我们没有举旗子。|用否定说没按计划做|过去行动|ln51-902\n5|1|The flag/seems/smaller/than/before.|那面旗帜似乎比以前小。|先说看起来怎样再说比较|描述变化|ln51-903\n5|1|What time/did/you reach/the/castle?|你几点到达城堡的？|用what time开头问时间|约定时刻|ln51-904\n5|1|Is/this/the pen/you/found?|这是你找到的钢笔吗？|先问是不是再补充谁找到|指认失物|ln51-905\n5|1|Why/are/the kittens/still/outside?|那些小猫为什么还在外面？|问为何还没有回来|询问缘由|ln51-906\n5|1|My uncle/was/a designer/years/ago.|我叔叔多年前是设计师。|职业后面跟从前的时间|人物经历|ln51-907\n5|1|We/learned/how to/draw/a cell.|我们学会了怎样画细胞。|先说学会再说怎样做|实验计划|ln51-900\n5|1|Why/did/they stop/to measure/a leaf?|他们为何停下来测量叶子？|先问为何再问停下来|原因问句|ln51-901\n5|1|We/did/not/design/a flag.|我们没有设计旗帜。|用否定说没按计划做|过去行动|ln51-902\n5|1|The whale/seems/smaller/than/before.|那头鲸似乎比以前小。|先说看起来怎样再说比较|描述变化|ln51-903\n5|1|What time/did/you reach/the/zoo?|你几点到达动物园的？|用what time开头问时间|约定时刻|ln51-904\n5|1|Is/this/the card/you/found?|这是你找到的卡片吗？|先问是不是再补充谁找到|指认失物|ln51-905\n5|1|Why/are/the foxes/still/outside?|那些狐狸为什么还在外面？|问为何还没有回来|询问缘由|ln51-906\n5|1|My uncle/was/a singer/years/ago.|我叔叔多年前是歌手。|职业后面跟从前的时间|人物经历|ln51-907\n5|1|We/learned/how to/observe/the ice.|我们学会了怎样观察冰块。|先说学会再说怎样做|实验计划|ln51-900\n5|1|Why/did/they stop/to draw/a wave?|他们为何停下来画海浪？|先问为何再问停下来|原因问句|ln51-901\n5|1|We/did/not/prepare/lunch.|我们没有准备午餐。|用否定说没按计划做|过去行动|ln51-902\n5|1|The sailboat/seems/smaller/than/before.|那艘帆船似乎比以前小。|先说看起来怎样再说比较|描述变化|ln51-903\n5|1|What time/did/you reach/the/park?|你几点到达公园的？|用what time开头问时间|约定时刻|ln51-904\n5|1|Is/this/the ruler/you/found?|这是你找到的尺子吗？|先问是不是再补充谁找到|指认失物|ln51-905\n5|1|Why/are/the pandas/still/outside?|那些熊猫为什么还在外面？|问为何还没有回来|询问缘由|ln51-906\n5|1|My uncle/was/a pianist/years/ago.|我叔叔多年前是钢琴家。|职业后面跟从前的时间|人物经历|ln51-907\n5|1|We/learned/how to/measure/the fish.|我们学会了怎样测量鱼身。|先说学会再说怎样做|实验计划|ln51-900\n5|1|Why/did/they stop/to draw/a whale?|他们为何停下来画鲸鱼？|先问为何再问停下来|原因问句|ln51-901\n5|1|We/did/not/finish/the job.|我们没有完成任务。|用否定说没按计划做|过去行动|ln51-902\n5|1|The buoy/seems/smaller/than/before.|那个浮标似乎比以前小。|先说看起来怎样再说比较|描述变化|ln51-903\n5|1|What time/did/you reach/the/shop?|你几点到达商店的？|用what time开头问时间|约定时刻|ln51-904\n5|1|Is/this/the pencil case/you/found?|这是你找到的铅笔盒吗？|先问是不是再补充谁找到|指认失物|ln51-905\n5|1|Why/are/the kangaroos/still/outside?|那些袋鼠为什么还在外面？|问为何还没有回来|询问缘由|ln51-906\n5|1|My uncle/was/a reporter/years/ago.|我叔叔多年前是记者。|职业后面跟从前的时间|人物经历|ln51-907\n5|1|We/learned/how to/plant/a seed.|我们学会了怎样播种。|先说学会再说怎样做|实验计划|ln51-900\n5|1|Why/did/they stop/to watch/the waves?|他们为何停下来看海浪？|先问为何再问停下来|原因问句|ln51-901\n5|1|We/did/not/call/the guide.|我们没有联系向导。|用否定说没按计划做|过去行动|ln51-902\n5|1|The cave/seems/smaller/than/before.|那个洞穴似乎比以前小。|先说看起来怎样再说比较|描述变化|ln51-903\n5|1|What time/did/you reach/the/village?|你几点到达村庄的？|用what time开头问时间|约定时刻|ln51-904\n5|1|Is/this/the box/you/found?|这是你找到的盒子吗？|先问是不是再补充谁找到|指认失物|ln51-905\n5|1|Why/are/the owls/still/outside?|那些猫头鹰为什么还在外面？|问为何还没有回来|询问缘由|ln51-906\n5|1|My uncle/was/a runner/years/ago.|我叔叔多年前是跑步选手。|职业后面跟从前的时间|人物经历|ln51-907\n5|1|We/learned/how to/count/the seeds.|我们学会了怎样数种子。|先说学会再说怎样做|实验计划|ln51-900\n5|1|Why/did/they stop/to test/a raft?|他们为何停下来测试木筏？|先问为何再问停下来|原因问句|ln51-901\n5|1|We/did/not/wash/the cups.|我们没有洗杯子。|用否定说没按计划做|过去行动|ln51-902\n5|1|The starfish/seems/smaller/than/before.|那只海星似乎比以前小。|先说看起来怎样再说比较|描述变化|ln51-903\n5|1|What time/did/you reach/the/tunnel?|你几点到达隧道的？|用what time开头问时间|约定时刻|ln51-904\n5|1|Is/this/the key/you/found?|这是你找到的钥匙吗？|先问是不是再补充谁找到|指认失物|ln51-905\n5|1|Why/are/the frogs/still/outside?|那些青蛙为什么还在外面？|问为何还没有回来|询问缘由|ln51-906\n5|1|My uncle/was/a sailor/years/ago.|我叔叔多年前是水手。|职业后面跟从前的时间|人物经历|ln51-907\n5|1|We/learned/how to/test/the wheel.|我们学会了怎样测试车轮。|先说学会再说怎样做|实验计划|ln51-900\n5|1|Why/did/they stop/to build/a model?|他们为何停下来制作模型？|先问为何再问停下来|原因问句|ln51-901\n5|1|We/did/not/check/the time.|我们没有核对时间。|用否定说没按计划做|过去行动|ln51-902\n5|1|The dolphin/seems/smaller/than/before.|那只海豚似乎比以前小。|先说看起来怎样再说比较|描述变化|ln51-903\n5|1|What time/did/you reach/the/school?|你几点到达学校的？|用what time开头问时间|约定时刻|ln51-904\n5|1|Is/this/the notebook/you/found?|这是你找到的笔记本吗？|先问是不是再补充谁找到|指认失物|ln51-905\n5|1|Why/are/the lions/still/outside?|那些狮子为什么还在外面？|问为何还没有回来|询问缘由|ln51-906\n5|1|My uncle/was/a coach/years/ago.|我叔叔多年前是教练。|职业后面跟从前的时间|人物经历|ln51-907\n5|1|We/learned/how to/compare/leaves.|我们学会了怎样比较叶子。|先说学会再说怎样做|实验计划|ln51-900\n5|1|Why/did/they stop/to visit/the pier?|他们为何停下来参观栈桥？|先问为何再问停下来|原因问句|ln51-901\n5|1|We/did/not/start/the game.|我们没有开始游戏。|用否定说没按计划做|过去行动|ln51-902\n5|1|The crab/seems/smaller/than/before.|那只螃蟹似乎比以前小。|先说看起来怎样再说比较|描述变化|ln51-903\n5|1|What time/did/you reach/the/gate?|你几点到达大门的？|用what time开头问时间|约定时刻|ln51-904\n5|1|Is/this/the lantern/you/found?|这是你找到的灯笼吗？|先问是不是再补充谁找到|指认失物|ln51-905\n5|1|Why/are/the parrots/still/outside?|那些鹦鹉为什么还在外面？|问为何还没有回来|询问缘由|ln51-906\n5|1|My uncle/was/a writer/years/ago.|我叔叔多年前是作家。|职业后面跟从前的时间|人物经历|ln51-907\n5|1|We/learned/how to/heat/the water.|我们学会了怎样给水加热。|先说学会再说怎样做|实验计划|ln51-900\n5|1|Why/did/they stop/to carry/the box?|他们为何停下来搬箱子？|先问为何再问停下来|原因问句|ln51-901\n5|1|We/did/not/welcome/the team.|我们没有迎接队伍。|用否定说没按计划做|过去行动|ln51-902\n5|1|The anchor/seems/smaller/than/before.|那个船锚似乎比以前小。|先说看起来怎样再说比较|描述变化|ln51-903\n5|1|What time/did/you reach/the/garden?|你几点到达花园的？|用what time开头问时间|约定时刻|ln51-904\n5|1|Is/this/the sticker/you/found?|这是你找到的贴纸吗？|先问是不是再补充谁找到|指认失物|ln51-905\n5|1|Why/are/the zebras/still/outside?|那些斑马为什么还在外面？|问为何还没有回来|询问缘由|ln51-906\n5|1|My uncle/was/a nurse/years/ago.|我叔叔多年前是护士。|职业后面跟从前的时间|人物经历|ln51-907\n5|1|We/learned/how to/study/the sky.|我们学会了怎样研究天空。|先说学会再说怎样做|实验计划|ln51-900\n5|1|Why/did/they stop/to copy/the chart?|他们为何停下来抄录图表？|先问为何再问停下来|原因问句|ln51-901\n5|1|We/did/not/tidy/the desks.|我们没有整理桌子。|用否定说没按计划做|过去行动|ln51-902\n5|1|The canoe/seems/smaller/than/before.|那艘独木舟似乎比以前小。|先说看起来怎样再说比较|描述变化|ln51-903\n5|1|What time/did/you reach/the/station?|你几点到达车站的？|用what time开头问时间|约定时刻|ln51-904\n5|1|Is/this/the badge/you/found?|这是你找到的徽章吗？|先问是不是再补充谁找到|指认失物|ln51-905\n5|1|Why/are/the horses/still/outside?|那些马为什么还在外面？|问为何还没有回来|询问缘由|ln51-906\n5|1|My uncle/was/a worker/years/ago.|我叔叔多年前是工人。|职业后面跟从前的时间|人物经历|ln51-907\n5|1|We/learned/how to/compare/rocks.|我们学会了怎样比较岩石。|先说学会再说怎样做|实验计划|ln51-900\n5|1|Why/did/they stop/to listen/to birds?|他们为何停下来听鸟叫？|先问为何再问停下来|原因问句|ln51-901\n5|1|We/did/not/paint/a sign.|我们没有画标牌。|用否定说没按计划做|过去行动|ln51-902\n5|1|The submarine/seems/smaller/than/before.|那艘潜艇似乎比以前小。|先说看起来怎样再说比较|描述变化|ln51-903\n5|1|What time/did/you reach/the/harbor?|你几点到达港口的？|用what time开头问时间|约定时刻|ln51-904\n5|1|Is/this/the ribbon/you/found?|这是你找到的丝带吗？|先问是不是再补充谁找到|指认失物|ln51-905\n5|1|Why/are/the hamsters/still/outside?|那些仓鼠为什么还在外面？|问为何还没有回来|询问缘由|ln51-906\n5|1|My uncle/was/a teacher/years/ago.|我叔叔多年前是老师。|职业后面跟从前的时间|人物经历|ln51-907\n5|2|They/want/us to/start/the game.|他们希望我们开始游戏。|希望对方行动用want加宾语|传达意愿|ln52-900\n5|2|Have/they/finished/observing/the ants?|他们观察蚂蚁完了吗？|完成时用have加过去分词|问完成情况|ln52-901\n5|2|Who/is/going to/build/a model?|谁打算制作模型？|用who问谁打算去做|确认安排|ln52-902\n5|2|Turn right/when/you/reach/the cafe.|到达咖啡馆时向右转。|转弯条件用when引出|指路步骤|ln52-903\n5|2|The key/I borrowed/is/on/the shelf.|我借的钥匙在架子上。|名词后补充从句定位|物品追踪|ln52-904\n5|2|I/think/the buoy/is/beautiful.|我觉得那个浮标很美。|先说我认为再跟完整句|说明看法|ln52-905\n5|2|There are/more mice/here/than/there.|这里的老鼠比那里更多。|两地作比较用than|比较数量|ln52-906\n5|2|The woman/we met/was/a driver/too.|我们遇见的女士也是司机。|介绍某人职业的先后顺序|描述他人|ln52-907\n5|2|They/want/us to/design/a flag.|他们希望我们设计旗帜。|希望对方行动用want加宾语|传达意愿|ln52-900\n5|2|Have/they/finished/watching/the clouds?|他们观察云朵完了吗？|完成时用have加过去分词|问完成情况|ln52-901\n5|2|Who/is/going to/measure/the tail?|谁打算测量尾巴？|用who问谁打算去做|确认安排|ln52-902\n5|2|Turn right/when/you/reach/the aquarium.|到达水族馆时向右转。|转弯条件用when引出|指路步骤|ln52-903\n5|2|The button/I borrowed/is/on/the shelf.|我借的纽扣在架子上。|名词后补充从句定位|物品追踪|ln52-904\n5|2|I/think/the anchor/is/beautiful.|我觉得那个船锚很美。|先说我认为再跟完整句|说明看法|ln52-905\n5|2|There are/more foxes/here/than/there.|这里的狐狸比那里更多。|两地作比较用than|比较数量|ln52-906\n5|2|The woman/we met/was/a singer/too.|我们遇见的女士也是歌手。|介绍某人职业的先后顺序|描述他人|ln52-907\n5|2|They/want/us to/test/the light.|他们希望我们测试灯光。|希望对方行动用want加宾语|传达意愿|ln52-900\n5|2|Have/they/finished/measuring/the fish?|他们测量鱼身完了吗？|完成时用have加过去分词|问完成情况|ln52-901\n5|2|Who/is/going to/visit/the bay?|谁打算游览海湾？|用who问谁打算去做|确认安排|ln52-902\n5|2|Turn right/when/you/reach/the garden.|到达花园时向右转。|转弯条件用when引出|指路步骤|ln52-903\n5|2|The fan/I borrowed/is/on/the shelf.|我借的扇子在架子上。|名词后补充从句定位|物品追踪|ln52-904\n5|2|I/think/the pearl/is/beautiful.|我觉得那颗珍珠很美。|先说我认为再跟完整句|说明看法|ln52-905\n5|2|There are/more birds/here/than/there.|这里的鸟比那里更多。|两地作比较用than|比较数量|ln52-906\n5|2|The woman/we met/was/a reporter/too.|我们遇见的女士也是记者。|介绍某人职业的先后顺序|描述他人|ln52-907\n5|2|They/want/us to/check/the time.|他们希望我们核对时间。|希望对方行动用want加宾语|传达意愿|ln52-900\n5|2|Have/they/finished/comparing/shadows?|他们比较影子完了吗？|完成时用have加过去分词|问完成情况|ln52-901\n5|2|Who/is/going to/watch/the waves?|谁打算看海浪？|用who问谁打算去做|确认安排|ln52-902\n5|2|Turn right/when/you/reach/the village.|到达村庄时向右转。|转弯条件用when引出|指路步骤|ln52-903\n5|2|The watch/I borrowed/is/on/the shelf.|我借的手表在架子上。|名词后补充从句定位|物品追踪|ln52-904\n5|2|I/think/the whale/is/beautiful.|我觉得那头鲸很美。|先说我认为再跟完整句|说明看法|ln52-905\n5|2|There are/more zebras/here/than/there.|这里的斑马比那里更多。|两地作比较用than|比较数量|ln52-906\n5|2|The woman/we met/was/a nurse/too.|我们遇见的女士也是护士。|介绍某人职业的先后顺序|描述他人|ln52-907\n5|2|They/want/us to/borrow/a book.|他们希望我们借书。|希望对方行动用want加宾语|传达意愿|ln52-900\n5|2|Have/they/finished/testing/the water?|他们检测水质完了吗？|完成时用have加过去分词|问完成情况|ln52-901\n5|2|Who/is/going to/check/the wind?|谁打算查看风向？|用who问谁打算去做|确认安排|ln52-902\n5|2|Turn right/when/you/reach/the castle.|到达城堡时向右转。|转弯条件用when引出|指路步骤|ln52-903\n5|2|The cup/I borrowed/is/on/the shelf.|我借的杯子在架子上。|名词后补充从句定位|物品追踪|ln52-904\n5|2|I/think/the bay/is/beautiful.|我觉得那处海湾很美。|先说我认为再跟完整句|说明看法|ln52-905\n5|2|There are/more horses/here/than/there.|这里的马比那里更多。|两地作比较用than|比较数量|ln52-906\n5|2|The woman/we met/was/an astronaut/too.|我们遇见的女士也是宇航员。|介绍某人职业的先后顺序|描述他人|ln52-907\n5|2|They/want/us to/print/the map.|他们希望我们打印地图。|希望对方行动用want加宾语|传达意愿|ln52-900\n5|2|Have/they/finished/tracing/a shadow?|他们描画影子完了吗？|完成时用have加过去分词|问完成情况|ln52-901\n5|2|Who/is/going to/visit/the pier?|谁打算参观栈桥？|用who问谁打算去做|确认安排|ln52-902\n5|2|Turn right/when/you/reach/the park.|到达公园时向右转。|转弯条件用when引出|指路步骤|ln52-903\n5|2|The plate/I borrowed/is/on/the shelf.|我借的盘子在架子上。|名词后补充从句定位|物品追踪|ln52-904\n5|2|I/think/the dock/is/beautiful.|我觉得那座码头很美。|先说我认为再跟完整句|说明看法|ln52-905\n5|2|There are/more lions/here/than/there.|这里的狮子比那里更多。|两地作比较用than|比较数量|ln52-906\n5|2|The woman/we met/was/an inventor/too.|我们遇见的女士也是发明家。|介绍某人职业的先后顺序|描述他人|ln52-907\n5|2|They/want/us to/count/the votes.|他们希望我们计票。|希望对方行动用want加宾语|传达意愿|ln52-900\n5|2|Have/they/finished/measuring/rain?|他们测量雨量完了吗？|完成时用have加过去分词|问完成情况|ln52-901\n5|2|Who/is/going to/collect/leaves?|谁打算收集树叶？|用who问谁打算去做|确认安排|ln52-902\n5|2|Turn right/when/you/reach/the classroom.|到达教室时向右转。|转弯条件用when引出|指路步骤|ln52-903\n5|2|The umbrella/I borrowed/is/on/the shelf.|我借的伞在架子上。|名词后补充从句定位|物品追踪|ln52-904\n5|2|I/think/the submarine/is/beautiful.|我觉得那艘潜艇很美。|先说我认为再跟完整句|说明看法|ln52-905\n5|2|There are/more camels/here/than/there.|这里的骆驼比那里更多。|两地作比较用than|比较数量|ln52-906\n5|2|The woman/we met/was/a doctor/too.|我们遇见的女士也是医生。|介绍某人职业的先后顺序|描述他人|ln52-907\n5|2|They/want/us to/plan/a trip.|他们希望我们规划旅行。|希望对方行动用want加宾语|传达意愿|ln52-900\n5|2|Have/they/finished/studying/the moon?|他们研究月球完了吗？|完成时用have加过去分词|问完成情况|ln52-901\n5|2|Who/is/going to/test/the radio?|谁打算测试电台？|用who问谁打算去做|确认安排|ln52-902\n5|2|Turn right/when/you/reach/the lighthouse.|到达灯塔时向右转。|转弯条件用when引出|指路步骤|ln52-903\n5|2|The spoon/I borrowed/is/on/the shelf.|我借的勺子在架子上。|名词后补充从句定位|物品追踪|ln52-904\n5|2|I/think/the raft/is/beautiful.|我觉得那只木筏很美。|先说我认为再跟完整句|说明看法|ln52-905\n5|2|There are/more monkeys/here/than/there.|这里的猴子比那里更多。|两地作比较用than|比较数量|ln52-906\n5|2|The woman/we met/was/a dentist/too.|我们遇见的女士也是牙医。|介绍某人职业的先后顺序|描述他人|ln52-907\n5|2|They/want/us to/record/the score.|他们希望我们记录比分。|希望对方行动用want加宾语|传达意愿|ln52-900\n5|2|Have/they/finished/comparing/rocks?|他们比较岩石完了吗？|完成时用have加过去分词|问完成情况|ln52-901\n5|2|Who/is/going to/watch/the tide?|谁打算观察潮汐？|用who问谁打算去做|确认安排|ln52-902\n5|2|Turn right/when/you/reach/the tunnel.|到达隧道时向右转。|转弯条件用when引出|指路步骤|ln52-903\n5|2|The bell/I borrowed/is/on/the shelf.|我借的铃铛在架子上。|名词后补充从句定位|物品追踪|ln52-904\n5|2|I/think/the beach/is/beautiful.|我觉得那片沙滩很美。|先说我认为再跟完整句|说明看法|ln52-905\n5|2|There are/more pigs/here/than/there.|这里的猪比那里更多。|两地作比较用than|比较数量|ln52-906\n5|2|The woman/we met/was/a pianist/too.|我们遇见的女士也是钢琴家。|介绍某人职业的先后顺序|描述他人|ln52-907\n5|2|They/want/us to/open/the gate.|他们希望我们打开大门。|希望对方行动用want加宾语|传达意愿|ln52-900\n5|2|Have/they/finished/recording/the sound?|他们录音完了吗？|完成时用have加过去分词|问完成情况|ln52-901\n5|2|Who/is/going to/check/the map?|谁打算核对地图？|用who问谁打算去做|确认安排|ln52-902\n5|2|Turn right/when/you/reach/the shop.|到达商店时向右转。|转弯条件用when引出|指路步骤|ln52-903\n5|2|The compass/I borrowed/is/on/the shelf.|我借的指南针在架子上。|名词后补充从句定位|物品追踪|ln52-904\n5|2|I/think/the lighthouse/is/beautiful.|我觉得那座灯塔很美。|先说我认为再跟完整句|说明看法|ln52-905\n5|2|There are/more kittens/here/than/there.|这里的小猫比那里更多。|两地作比较用than|比较数量|ln52-906\n5|2|The woman/we met/was/a designer/too.|我们遇见的女士也是设计师。|介绍某人职业的先后顺序|描述他人|ln52-907\n5|2|They/want/us to/return/the books.|他们希望我们还书。|希望对方行动用want加宾语|传达意愿|ln52-900\n5|2|Have/they/finished/heating/the water?|他们给水加热完了吗？|完成时用have加过去分词|问完成情况|ln52-901\n5|2|Who/is/going to/measure/a leaf?|谁打算测量叶子？|用who问谁打算去做|确认安排|ln52-902\n5|2|Turn right/when/you/reach/the farm.|到达农场时向右转。|转弯条件用when引出|指路步骤|ln52-903\n5|2|The camera/I borrowed/is/on/the shelf.|我借的相机在架子上。|名词后补充从句定位|物品追踪|ln52-904\n5|2|I/think/the cabin/is/beautiful.|我觉得那间船舱很美。|先说我认为再跟完整句|说明看法|ln52-905\n5|2|There are/more turtles/here/than/there.|这里的乌龟比那里更多。|两地作比较用than|比较数量|ln52-906\n5|2|The woman/we met/was/a worker/too.|我们遇见的女士也是工人。|介绍某人职业的先后顺序|描述他人|ln52-907\n5|2|They/want/us to/carry/the flag.|他们希望我们举旗子。|希望对方行动用want加宾语|传达意愿|ln52-900\n5|2|Have/they/finished/recording/the date?|他们记录日期完了吗？|完成时用have加过去分词|问完成情况|ln52-901\n5|2|Who/is/going to/paint/the boat?|谁打算给船上色？|用who问谁打算去做|确认安排|ln52-902\n5|2|Turn right/when/you/reach/the pool.|到达水池时向右转。|转弯条件用when引出|指路步骤|ln52-903\n5|2|The cap/I borrowed/is/on/the shelf.|我借的帽子在架子上。|名词后补充从句定位|物品追踪|ln52-904\n5|2|I/think/the seagull/is/beautiful.|我觉得那只海鸥很美。|先说我认为再跟完整句|说明看法|ln52-905\n5|2|There are/more bears/here/than/there.|这里的熊比那里更多。|两地作比较用than|比较数量|ln52-906\n5|2|The woman/we met/was/a farmer/too.|我们遇见的女士也是农民。|介绍某人职业的先后顺序|描述他人|ln52-907\n5|2|They/want/us to/collect/the keys.|他们希望我们收集钥匙。|希望对方行动用want加宾语|传达意愿|ln52-900\n5|2|Have/they/finished/planting/a seed?|他们播种完了吗？|完成时用have加过去分词|问完成情况|ln52-901\n5|2|Who/is/going to/count/the boats?|谁打算数小船？|用who问谁打算去做|确认安排|ln52-902\n5|2|Turn right/when/you/reach/the theater.|到达剧院时向右转。|转弯条件用when引出|指路步骤|ln52-903\n5|2|The mask/I borrowed/is/on/the shelf.|我借的面具在架子上。|名词后补充从句定位|物品追踪|ln52-904\n5|2|I/think/the cave/is/beautiful.|我觉得那个洞穴很美。|先说我认为再跟完整句|说明看法|ln52-905\n5|2|There are/more parrots/here/than/there.|这里的鹦鹉比那里更多。|两地作比较用than|比较数量|ln52-906\n5|2|The woman/we met/was/a photographer/too.|我们遇见的女士也是摄影师。|介绍某人职业的先后顺序|描述他人|ln52-907\n5|2|They/want/us to/wash/the cups.|他们希望我们洗杯子。|希望对方行动用want加宾语|传达意愿|ln52-900\n5|2|Have/they/finished/weighing/the box?|他们给箱子称重完了吗？|完成时用have加过去分词|问完成情况|ln52-901\n5|2|Who/is/going to/study/a shell?|谁打算研究贝壳？|用who问谁打算去做|确认安排|ln52-902\n5|2|Turn right/when/you/reach/the tower.|到达塔时向右转。|转弯条件用when引出|指路步骤|ln52-903\n5|2|The coin/I borrowed/is/on/the shelf.|我借的硬币在架子上。|名词后补充从句定位|物品追踪|ln52-904\n5|2|I/think/the dolphin/is/beautiful.|我觉得那只海豚很美。|先说我认为再跟完整句|说明看法|ln52-905\n5|2|There are/more owls/here/than/there.|这里的猫头鹰比那里更多。|两地作比较用than|比较数量|ln52-906\n5|2|The woman/we met/was/an artist/too.|我们遇见的女士也是画家。|介绍某人职业的先后顺序|描述他人|ln52-907\n5|2|They/want/us to/pass/the ball.|他们希望我们传球。|希望对方行动用want加宾语|传达意愿|ln52-900\n5|2|Have/they/finished/testing/the idea?|他们检验想法完了吗？|完成时用have加过去分词|问完成情况|ln52-901\n5|2|Who/is/going to/follow/the path?|谁打算沿小路走？|用who问谁打算去做|确认安排|ln52-902\n5|2|Turn right/when/you/reach/the cave.|到达洞穴时向右转。|转弯条件用when引出|指路步骤|ln52-903\n5|2|The glove/I borrowed/is/on/the shelf.|我借的手套在架子上。|名词后补充从句定位|物品追踪|ln52-904\n5|2|I/think/the reef/is/beautiful.|我觉得那片礁石很美。|先说我认为再跟完整句|说明看法|ln52-905\n5|2|There are/more tigers/here/than/there.|这里的老虎比那里更多。|两地作比较用than|比较数量|ln52-906\n5|2|The woman/we met/was/a painter/too.|我们遇见的女士也是油画家。|介绍某人职业的先后顺序|描述他人|ln52-907\n6|0|We/are/planning to/collect/leaves/today.|今天我们计划收集树叶。|先陈述计划再放活动和时间|讲述计划|ln60-900\n6|0|Would/you/help us/tidy/the desks/now?|你现在愿帮我们整理桌子吗？|先说帮谁再说做什么|询问请求|ln60-901\n6|0|Do/we/need to/test/the wheel/again?|我们需要再测试车轮一次吗？|先问是否需要再问具体活动|实验复核|ln60-902\n6|0|They/noticed/a sail/in/the/picture.|他们在画中发现了船帆。|地点跟在景物之后|海岸见闻|ln60-903\n6|0|Do/you/know/where/the garden/is?|你知道花园在哪里吗？|间接问题用陈述语序|地点转述|ln60-904\n6|0|Why/did/you/bring/that/brush?|你为什么带那把刷子？|先说明为什么再问带了什么|说明用途|ln60-905\n6|0|Tell/me/why/the kittens/are/hiding.|告诉我小猫为何躲起来。|先说告诉我再说为什么|听取解释|ln60-906\n6|0|Why/do/you/want/to be/a vet?|你为何想成为兽医？|问希望成为什么用want to|职业志愿|ln60-907\n6|0|We/are/planning to/check/the rope/today.|今天我们计划检查绳子。|先陈述计划再放活动和时间|讲述计划|ln60-900\n6|0|Would/you/help us/clean/the room/now?|你现在愿帮我们打扫房间吗？|先说帮谁再说做什么|询问请求|ln60-901\n6|0|Do/we/need to/sketch/a flower/again?|我们需要再画花的草图一次吗？|先问是否需要再问具体活动|实验复核|ln60-902\n6|0|They/noticed/a wave/in/the/picture.|他们在画中发现了海浪。|地点跟在景物之后|海岸见闻|ln60-903\n6|0|Do/you/know/where/the library/is?|你知道图书馆在哪里吗？|间接问题用陈述语序|地点转述|ln60-904\n6|0|Why/did/you/bring/that/watch?|你为什么带那块手表？|先说明为什么再问带了什么|说明用途|ln60-905\n6|0|Tell/me/why/the kangaroos/are/hiding.|告诉我袋鼠为何躲起来。|先说告诉我再说为什么|听取解释|ln60-906\n6|0|Why/do/you/want/to be/a singer?|你为何想成为歌手？|问希望成为什么用want to|职业志愿|ln60-907\n6|0|We/are/planning to/study/the stars/today.|今天我们计划研究星星。|先陈述计划再放活动和时间|讲述计划|ln60-900\n6|0|Would/you/help us/share/a story/now?|你现在愿帮我们分享故事吗？|先说帮谁再说做什么|询问请求|ln60-901\n6|0|Do/we/need to/weigh/the box/again?|我们需要再给箱子称重一次吗？|先问是否需要再问具体活动|实验复核|ln60-902\n6|0|They/noticed/a dolphin/in/the/picture.|他们在画中发现了海豚。|地点跟在景物之后|海岸见闻|ln60-903\n6|0|Do/you/know/where/the cave/is?|你知道洞穴在哪里吗？|间接问题用陈述语序|地点转述|ln60-904\n6|0|Why/did/you/bring/that/cup?|你为什么带那个杯子？|先说明为什么再问带了什么|说明用途|ln60-905\n6|0|Tell/me/why/the hamsters/are/hiding.|告诉我仓鼠为何躲起来。|先说告诉我再说为什么|听取解释|ln60-906\n6|0|Why/do/you/want/to be/a pilot?|你为何想成为飞行员？|问希望成为什么用want to|职业志愿|ln60-907\n6|0|We/are/planning to/copy/the chart/today.|今天我们计划抄录图表。|先陈述计划再放活动和时间|讲述计划|ln60-900\n6|0|Would/you/help us/repair/the bike/now?|你现在愿帮我们修自行车吗？|先说帮谁再说做什么|询问请求|ln60-901\n6|0|Do/we/need to/color/the chart/again?|我们需要再给图表上色一次吗？|先问是否需要再问具体活动|实验复核|ln60-902\n6|0|They/noticed/a shell/in/the/picture.|他们在画中发现了贝壳。|地点跟在景物之后|海岸见闻|ln60-903\n6|0|Do/you/know/where/the harbor/is?|你知道港口在哪里吗？|间接问题用陈述语序|地点转述|ln60-904\n6|0|Why/did/you/bring/that/glove?|你为什么带那只手套？|先说明为什么再问带了什么|说明用途|ln60-905\n6|0|Tell/me/why/the ducks/are/hiding.|告诉我鸭子为何躲起来。|先说告诉我再说为什么|听取解释|ln60-906\n6|0|Why/do/you/want/to be/an artist?|你为何想成为画家？|问希望成为什么用want to|职业志愿|ln60-907\n6|0|We/are/planning to/draw/a whale/today.|今天我们计划画鲸鱼。|先陈述计划再放活动和时间|讲述计划|ln60-900\n6|0|Would/you/help us/organize/a game/now?|你现在愿帮我们组织游戏吗？|先说帮谁再说做什么|询问请求|ln60-901\n6|0|Do/we/need to/measure/the fish/again?|我们需要再测量鱼身一次吗？|先问是否需要再问具体活动|实验复核|ln60-902\n6|0|They/noticed/a fin/in/the/picture.|他们在画中发现了鱼鳍。|地点跟在景物之后|海岸见闻|ln60-903\n6|0|Do/you/know/where/the hotel/is?|你知道酒店在哪里吗？|间接问题用陈述语序|地点转述|ln60-904\n6|0|Why/did/you/bring/that/mask?|你为什么带那个面具？|先说明为什么再问带了什么|说明用途|ln60-905\n6|0|Tell/me/why/the camels/are/hiding.|告诉我骆驼为何躲起来。|先说告诉我再说为什么|听取解释|ln60-906\n6|0|Why/do/you/want/to be/a designer?|你为何想成为设计师？|问希望成为什么用want to|职业志愿|ln60-907\n6|0|We/are/planning to/test/the radio/today.|今天我们计划测试电台。|先陈述计划再放活动和时间|讲述计划|ln60-900\n6|0|Would/you/help us/finish/the job/now?|你现在愿帮我们完成任务吗？|先说帮谁再说做什么|询问请求|ln60-901\n6|0|Do/we/need to/check/the scale/again?|我们需要再检查秤一次吗？|先问是否需要再问具体活动|实验复核|ln60-902\n6|0|They/noticed/a harbor/in/the/picture.|他们在画中发现了港口。|地点跟在景物之后|海岸见闻|ln60-903\n6|0|Do/you/know/where/the theater/is?|你知道剧院在哪里吗？|间接问题用陈述语序|地点转述|ln60-904\n6|0|Why/did/you/bring/that/ribbon?|你为什么带那条丝带？|先说明为什么再问带了什么|说明用途|ln60-905\n6|0|Tell/me/why/the monkeys/are/hiding.|告诉我猴子为何躲起来。|先说告诉我再说为什么|听取解释|ln60-906\n6|0|Why/do/you/want/to be/a cook?|你为何想成为厨师？|问希望成为什么用want to|职业志愿|ln60-907\n6|0|We/are/planning to/count/the seals/today.|今天我们计划数海豹。|先陈述计划再放活动和时间|讲述计划|ln60-900\n6|0|Would/you/help us/send/a note/now?|你现在愿帮我们送便条吗？|先说帮谁再说做什么|询问请求|ln60-901\n6|0|Do/we/need to/count/the seeds/again?|我们需要再数种子一次吗？|先问是否需要再问具体活动|实验复核|ln60-902\n6|0|They/noticed/an anchor/in/the/picture.|他们在画中发现了船锚。|地点跟在景物之后|海岸见闻|ln60-903\n6|0|Do/you/know/where/the pier/is?|你知道栈桥在哪里吗？|间接问题用陈述语序|地点转述|ln60-904\n6|0|Why/did/you/bring/that/towel?|你为什么带那条毛巾？|先说明为什么再问带了什么|说明用途|ln60-905\n6|0|Tell/me/why/the chicks/are/hiding.|告诉我小鸡为何躲起来。|先说告诉我再说为什么|听取解释|ln60-906\n6|0|Why/do/you/want/to be/a nurse?|你为何想成为护士？|问希望成为什么用want to|职业志愿|ln60-907\n6|0|We/are/planning to/measure/the tail/today.|今天我们计划测量尾巴。|先陈述计划再放活动和时间|讲述计划|ln60-900\n6|0|Would/you/help us/borrow/a book/now?|你现在愿帮我们借书吗？|先说帮谁再说做什么|询问请求|ln60-901\n6|0|Do/we/need to/heat/the water/again?|我们需要再给水加热一次吗？|先问是否需要再问具体活动|实验复核|ln60-902\n6|0|They/noticed/an island/in/the/picture.|他们在画中发现了岛。|地点跟在景物之后|海岸见闻|ln60-903\n6|0|Do/you/know/where/the museum/is?|你知道博物馆在哪里吗？|间接问题用陈述语序|地点转述|ln60-904\n6|0|Why/did/you/bring/that/rope?|你为什么带那条绳子？|先说明为什么再问带了什么|说明用途|ln60-905\n6|0|Tell/me/why/the parrots/are/hiding.|告诉我鹦鹉为何躲起来。|先说告诉我再说为什么|听取解释|ln60-906\n6|0|Why/do/you/want/to be/a coach?|你为何想成为教练？|问希望成为什么用want to|职业志愿|ln60-907\n6|0|We/are/planning to/visit/the pier/today.|今天我们计划参观栈桥。|先陈述计划再放活动和时间|讲述计划|ln60-900\n6|0|Would/you/help us/pack/the bags/now?|你现在愿帮我们打包行李吗？|先说帮谁再说做什么|询问请求|ln60-901\n6|0|Do/we/need to/plant/a seed/again?|我们需要再播种一次吗？|先问是否需要再问具体活动|实验复核|ln60-902\n6|0|They/noticed/a lighthouse/in/the/picture.|他们在画中发现了灯塔。|地点跟在景物之后|海岸见闻|ln60-903\n6|0|Do/you/know/where/the school/is?|你知道学校在哪里吗？|间接问题用陈述语序|地点转述|ln60-904\n6|0|Why/did/you/bring/that/scarf?|你为什么带那条围巾？|先说明为什么再问带了什么|说明用途|ln60-905\n6|0|Tell/me/why/the wolves/are/hiding.|告诉我狼为何躲起来。|先说告诉我再说为什么|听取解释|ln60-906\n6|0|Why/do/you/want/to be/an inventor?|你为何想成为发明家？|问希望成为什么用want to|职业志愿|ln60-907\n6|0|We/are/planning to/measure/a leaf/today.|今天我们计划测量叶子。|先陈述计划再放活动和时间|讲述计划|ln60-900\n6|0|Would/you/help us/welcome/the team/now?|你现在愿帮我们迎接队伍吗？|先说帮谁再说做什么|询问请求|ln60-901\n6|0|Do/we/need to/mark/the level/again?|我们需要再标记水位一次吗？|先问是否需要再问具体活动|实验复核|ln60-902\n6|0|They/noticed/a submarine/in/the/picture.|他们在画中发现了潜艇。|地点跟在景物之后|海岸见闻|ln60-903\n6|0|Do/you/know/where/the gate/is?|你知道大门在哪里吗？|间接问题用陈述语序|地点转述|ln60-904\n6|0|Why/did/you/bring/that/pencil?|你为什么带那支铅笔？|先说明为什么再问带了什么|说明用途|ln60-905\n6|0|Tell/me/why/the otters/are/hiding.|告诉我水獭为何躲起来。|先说告诉我再说为什么|听取解释|ln60-906\n6|0|Why/do/you/want/to be/a reporter?|你为何想成为记者？|问希望成为什么用want to|职业志愿|ln60-907\n6|0|We/are/planning to/carry/the box/today.|今天我们计划搬箱子。|先陈述计划再放活动和时间|讲述计划|ln60-900\n6|0|Would/you/help us/check/the time/now?|你现在愿帮我们核对时间吗？|先说帮谁再说做什么|询问请求|ln60-901\n6|0|Do/we/need to/observe/the ants/again?|我们需要再观察蚂蚁一次吗？|先问是否需要再问具体活动|实验复核|ln60-902\n6|0|They/noticed/a cave/in/the/picture.|他们在画中发现了洞穴。|地点跟在景物之后|海岸见闻|ln60-903\n6|0|Do/you/know/where/the cafe/is?|你知道咖啡馆在哪里吗？|间接问题用陈述语序|地点转述|ln60-904\n6|0|Why/did/you/bring/that/ring?|你为什么带那枚戒指？|先说明为什么再问带了什么|说明用途|ln60-905\n6|0|Tell/me/why/the seals/are/hiding.|告诉我海豹为何躲起来。|先说告诉我再说为什么|听取解释|ln60-906\n6|0|Why/do/you/want/to be/a farmer?|你为何想成为农民？|问希望成为什么用want to|职业志愿|ln60-907\n6|0|We/are/planning to/paint/the boat/today.|今天我们计划给船上色。|先陈述计划再放活动和时间|讲述计划|ln60-900\n6|0|Would/you/help us/start/the game/now?|你现在愿帮我们开始游戏吗？|先说帮谁再说做什么|询问请求|ln60-901\n6|0|Do/we/need to/record/the sound/again?|我们需要再录音一次吗？|先问是否需要再问具体活动|实验复核|ln60-902\n6|0|They/noticed/a buoy/in/the/picture.|他们在画中发现了浮标。|地点跟在景物之后|海岸见闻|ln60-903\n6|0|Do/you/know/where/the castle/is?|你知道城堡在哪里吗？|间接问题用陈述语序|地点转述|ln60-904\n6|0|Why/did/you/bring/that/backpack?|你为什么带那个背包？|先说明为什么再问带了什么|说明用途|ln60-905\n6|0|Tell/me/why/the puppies/are/hiding.|告诉我小狗为何躲起来。|先说告诉我再说为什么|听取解释|ln60-906\n6|0|Why/do/you/want/to be/a writer?|你为何想成为作家？|问希望成为什么用want to|职业志愿|ln60-907\n6|0|We/are/planning to/draw/a wave/today.|今天我们计划画海浪。|先陈述计划再放活动和时间|讲述计划|ln60-900\n6|0|Would/you/help us/design/a flag/now?|你现在愿帮我们设计旗帜吗？|先说帮谁再说做什么|询问请求|ln60-901\n6|0|Do/we/need to/compare/rocks/again?|我们需要再比较岩石一次吗？|先问是否需要再问具体活动|实验复核|ln60-902\n6|0|They/noticed/a seagull/in/the/picture.|他们在画中发现了海鸥。|地点跟在景物之后|海岸见闻|ln60-903\n6|0|Do/you/know/where/the farm/is?|你知道农场在哪里吗？|间接问题用陈述语序|地点转述|ln60-904\n6|0|Why/did/you/bring/that/postcard?|你为什么带那张明信片？|先说明为什么再问带了什么|说明用途|ln60-905\n6|0|Tell/me/why/the giraffes/are/hiding.|告诉我长颈鹿为何躲起来。|先说告诉我再说为什么|听取解释|ln60-906\n6|0|Why/do/you/want/to be/a pianist?|你为何想成为钢琴家？|问希望成为什么用want to|职业志愿|ln60-907\n6|0|We/are/planning to/check/the wind/today.|今天我们计划查看风向。|先陈述计划再放活动和时间|讲述计划|ln60-900\n6|0|Would/you/help us/check/the list/now?|你现在愿帮我们核对清单吗？|先说帮谁再说做什么|询问请求|ln60-901\n6|0|Do/we/need to/move/the lamp/again?|我们需要再移动台灯一次吗？|先问是否需要再问具体活动|实验复核|ln60-902\n6|0|They/noticed/a raft/in/the/picture.|他们在画中发现了木筏。|地点跟在景物之后|海岸见闻|ln60-903\n6|0|Do/you/know/where/the village/is?|你知道村庄在哪里吗？|间接问题用陈述语序|地点转述|ln60-904\n6|0|Why/did/you/bring/that/cap?|你为什么带那顶帽子？|先说明为什么再问带了什么|说明用途|ln60-905\n6|0|Tell/me/why/the horses/are/hiding.|告诉我马为何躲起来。|先说告诉我再说为什么|听取解释|ln60-906\n6|0|Why/do/you/want/to be/a scientist?|你为何想成为科学家？|问希望成为什么用want to|职业志愿|ln60-907\n6|0|We/are/planning to/name/the boat/today.|今天我们计划给船取名。|先陈述计划再放活动和时间|讲述计划|ln60-900\n6|0|Would/you/help us/pass/the ball/now?|你现在愿帮我们传球吗？|先说帮谁再说做什么|询问请求|ln60-901\n6|0|Do/we/need to/study/the sky/again?|我们需要再研究天空一次吗？|先问是否需要再问具体活动|实验复核|ln60-902\n6|0|They/noticed/a cliff/in/the/picture.|他们在画中发现了悬崖。|地点跟在景物之后|海岸见闻|ln60-903\n6|0|Do/you/know/where/the playground/is?|你知道操场在哪里吗？|间接问题用陈述语序|地点转述|ln60-904\n6|0|Why/did/you/bring/that/key?|你为什么带那把钥匙？|先说明为什么再问带了什么|说明用途|ln60-905\n6|0|Tell/me/why/the birds/are/hiding.|告诉我鸟为何躲起来。|先说告诉我再说为什么|听取解释|ln60-906\n6|0|Why/do/you/want/to be/a worker?|你为何想成为工人？|问希望成为什么用want to|职业志愿|ln60-907\n6|1|We/had/to/collect/the keys/ourselves.|我们得亲自收集钥匙。|必须做某事先说had to|过去义务|ln61-900\n6|1|I/watched/them/test/the water/carefully.|我看着他们仔细检测水质。|先说看见谁再说怎样做|实验复述|ln61-901\n6|1|What/do/you/think of/visiting/the bay?|你觉得游览海湾怎么样？|先征求评价再描述活动|活动建议|ln61-902\n6|1|Can/you/explain/how/to reach/the park?|能说明怎么到公园吗？|问句中的从句用陈述语序|转述提问|ln61-903\n6|1|The key/that/I bought/is/still/missing.|我买的钥匙还没找到。|指明哪件东西再说明失踪|遗失物品|ln61-904\n6|1|Is/this/the beach/that/you/saw?|这是你看到的沙滩吗？|先问是不是再描述看到的物体|提问确认|ln61-905\n6|1|I/wonder/why/the puppies/are/there.|我想知道小狗为何在那里。|说明原因的小句放在后面|观察因果|ln61-906\n6|1|Do/you/know/where/the worker/works?|你知道那位工人在哪工作吗？|用know引出主谓顺序|间接问句|ln61-907\n6|1|We/had/to/return/the books/ourselves.|我们得亲自还书。|必须做某事先说had to|过去义务|ln61-900\n6|1|I/watched/them/trace/a shadow/carefully.|我看着他们仔细描画影子。|先说看见谁再说怎样做|实验复述|ln61-901\n6|1|What/do/you/think of/naming/the boat?|你觉得给船取名怎么样？|先征求评价再描述活动|活动建议|ln61-902\n6|1|Can/you/explain/how/to reach/the cafe?|能说明怎么到咖啡馆吗？|问句中的从句用陈述语序|转述提问|ln61-903\n6|1|The lantern/that/I bought/is/still/missing.|我买的灯笼还没找到。|指明哪件东西再说明失踪|遗失物品|ln61-904\n6|1|Is/this/the island/that/you/saw?|这是你看到的岛吗？|先问是不是再描述看到的物体|提问确认|ln61-905\n6|1|I/wonder/why/the birds/are/there.|我想知道鸟为何在那里。|说明原因的小句放在后面|观察因果|ln61-906\n6|1|Do/you/know/where/the reporter/works?|你知道那位记者在哪工作吗？|用know引出主谓顺序|间接问句|ln61-907\n6|1|We/had/to/pack/the bags/ourselves.|我们得亲自打包行李。|必须做某事先说had to|过去义务|ln61-900\n6|1|I/watched/them/count/the seeds/carefully.|我看着他们仔细数种子。|先说看见谁再说怎样做|实验复述|ln61-901\n6|1|What/do/you/think of/collecting/shells?|你觉得收集贝壳怎么样？|先征求评价再描述活动|活动建议|ln61-902\n6|1|Can/you/explain/how/to reach/the theater?|能说明怎么到剧院吗？|问句中的从句用陈述语序|转述提问|ln61-903\n6|1|The ribbon/that/I bought/is/still/missing.|我买的丝带还没找到。|指明哪件东西再说明失踪|遗失物品|ln61-904\n6|1|Is/this/the reef/that/you/saw?|这是你看到的礁石吗？|先问是不是再描述看到的物体|提问确认|ln61-905\n6|1|I/wonder/why/the monkeys/are/there.|我想知道猴子为何在那里。|说明原因的小句放在后面|观察因果|ln61-906\n6|1|Do/you/know/where/the musician/works?|你知道那位音乐家在哪工作吗？|用know引出主谓顺序|间接问句|ln61-907\n6|1|We/had/to/check/the list/ourselves.|我们得亲自核对清单。|必须做某事先说had to|过去义务|ln61-900\n6|1|I/watched/them/move/the lamp/carefully.|我看着他们仔细移动台灯。|先说看见谁再说怎样做|实验复述|ln61-901\n6|1|What/do/you/think of/painting/the boat?|你觉得给船上色怎么样？|先征求评价再描述活动|活动建议|ln61-902\n6|1|Can/you/explain/how/to reach/the playground?|能说明怎么到操场吗？|问句中的从句用陈述语序|转述提问|ln61-903\n6|1|The compass/that/I bought/is/still/missing.|我买的指南针还没找到。|指明哪件东西再说明失踪|遗失物品|ln61-904\n6|1|Is/this/the crab/that/you/saw?|这是你看到的螃蟹吗？|先问是不是再描述看到的物体|提问确认|ln61-905\n6|1|I/wonder/why/the ducks/are/there.|我想知道鸭子为何在那里。|说明原因的小句放在后面|观察因果|ln61-906\n6|1|Do/you/know/where/the guide/works?|你知道那位导游在哪工作吗？|用know引出主谓顺序|间接问句|ln61-907\n6|1|We/had/to/wash/the cups/ourselves.|我们得亲自洗杯子。|必须做某事先说had to|过去义务|ln61-900\n6|1|I/watched/them/observe/the ice/carefully.|我看着他们仔细观察冰块。|先说看见谁再说怎样做|实验复述|ln61-901\n6|1|What/do/you/think of/measuring/a leaf?|你觉得测量叶子怎么样？|先征求评价再描述活动|活动建议|ln61-902\n6|1|Can/you/explain/how/to reach/the tunnel?|能说明怎么到隧道吗？|问句中的从句用陈述语序|转述提问|ln61-903\n6|1|The postcard/that/I bought/is/still/missing.|我买的明信片还没找到。|指明哪件东西再说明失踪|遗失物品|ln61-904\n6|1|Is/this/the cabin/that/you/saw?|这是你看到的船舱吗？|先问是不是再描述看到的物体|提问确认|ln61-905\n6|1|I/wonder/why/the tigers/are/there.|我想知道老虎为何在那里。|说明原因的小句放在后面|观察因果|ln61-906\n6|1|Do/you/know/where/the dentist/works?|你知道那位牙医在哪工作吗？|用know引出主谓顺序|间接问句|ln61-907\n6|1|We/had/to/record/the score/ourselves.|我们得亲自记录比分。|必须做某事先说had to|过去义务|ln61-900\n6|1|I/watched/them/compare/rocks/carefully.|我看着他们仔细比较岩石。|先说看见谁再说怎样做|实验复述|ln61-901\n6|1|What/do/you/think of/checking/the rope?|你觉得检查绳子怎么样？|先征求评价再描述活动|活动建议|ln61-902\n6|1|Can/you/explain/how/to reach/the village?|能说明怎么到村庄吗？|问句中的从句用陈述语序|转述提问|ln61-903\n6|1|The brush/that/I bought/is/still/missing.|我买的刷子还没找到。|指明哪件东西再说明失踪|遗失物品|ln61-904\n6|1|Is/this/the sail/that/you/saw?|这是你看到的船帆吗？|先问是不是再描述看到的物体|提问确认|ln61-905\n6|1|I/wonder/why/the foxes/are/there.|我想知道狐狸为何在那里。|说明原因的小句放在后面|观察因果|ln61-906\n6|1|Do/you/know/where/the writer/works?|你知道那位作家在哪工作吗？|用know引出主谓顺序|间接问句|ln61-907\n6|1|We/had/to/test/the light/ourselves.|我们得亲自测试灯光。|必须做某事先说had to|过去义务|ln61-900\n6|1|I/watched/them/count/petals/carefully.|我看着他们仔细数花瓣。|先说看见谁再说怎样做|实验复述|ln61-901\n6|1|What/do/you/think of/watching/the tide?|你觉得观察潮汐怎么样？|先征求评价再描述活动|活动建议|ln61-902\n6|1|Can/you/explain/how/to reach/the garden?|能说明怎么到花园吗？|问句中的从句用陈述语序|转述提问|ln61-903\n6|1|The camera/that/I bought/is/still/missing.|我买的相机还没找到。|指明哪件东西再说明失踪|遗失物品|ln61-904\n6|1|Is/this/the sailboat/that/you/saw?|这是你看到的帆船吗？|先问是不是再描述看到的物体|提问确认|ln61-905\n6|1|I/wonder/why/the giraffes/are/there.|我想知道长颈鹿为何在那里。|说明原因的小句放在后面|观察因果|ln61-906\n6|1|Do/you/know/where/the sailor/works?|你知道那位水手在哪工作吗？|用know引出主谓顺序|间接问句|ln61-907\n6|1|We/had/to/share/a story/ourselves.|我们得亲自分享故事。|必须做某事先说had to|过去义务|ln61-900\n6|1|I/watched/them/plant/a seed/carefully.|我看着他们仔细播种。|先说看见谁再说怎样做|实验复述|ln61-901\n6|1|What/do/you/think of/studying/a shell?|你觉得研究贝壳怎么样？|先征求评价再描述活动|活动建议|ln61-902\n6|1|Can/you/explain/how/to reach/the harbor?|能说明怎么到港口吗？|问句中的从句用陈述语序|转述提问|ln61-903\n6|1|The scarf/that/I bought/is/still/missing.|我买的围巾还没找到。|指明哪件东西再说明失踪|遗失物品|ln61-904\n6|1|Is/this/the fin/that/you/saw?|这是你看到的鱼鳍吗？|先问是不是再描述看到的物体|提问确认|ln61-905\n6|1|I/wonder/why/the otters/are/there.|我想知道水獭为何在那里。|说明原因的小句放在后面|观察因果|ln61-906\n6|1|Do/you/know/where/the nurse/works?|你知道那位护士在哪工作吗？|用know引出主谓顺序|间接问句|ln61-907\n6|1|We/had/to/organize/a game/ourselves.|我们得亲自组织游戏。|必须做某事先说had to|过去义务|ln61-900\n6|1|I/watched/them/test/a magnet/carefully.|我看着他们仔细测试磁铁。|先说看见谁再说怎样做|实验复述|ln61-901\n6|1|What/do/you/think of/counting/the boats?|你觉得数小船怎么样？|先征求评价再描述活动|活动建议|ln61-902\n6|1|Can/you/explain/how/to reach/the bakery?|能说明怎么到面包店吗？|问句中的从句用陈述语序|转述提问|ln61-903\n6|1|The cup/that/I bought/is/still/missing.|我买的杯子还没找到。|指明哪件东西再说明失踪|遗失物品|ln61-904\n6|1|Is/this/the bay/that/you/saw?|这是你看到的海湾吗？|先问是不是再描述看到的物体|提问确认|ln61-905\n6|1|I/wonder/why/the cows/are/there.|我想知道奶牛为何在那里。|说明原因的小句放在后面|观察因果|ln61-906\n6|1|Do/you/know/where/the astronaut/works?|你知道那位宇航员在哪工作吗？|用know引出主谓顺序|间接问句|ln61-907\n6|1|We/had/to/paint/a sign/ourselves.|我们得亲自画标牌。|必须做某事先说had to|过去义务|ln61-900\n6|1|I/watched/them/measure/rain/carefully.|我看着他们仔细测量雨量。|先说看见谁再说怎样做|实验复述|ln61-901\n6|1|What/do/you/think of/counting/the seals?|你觉得数海豹怎么样？|先征求评价再描述活动|活动建议|ln61-902\n6|1|Can/you/explain/how/to reach/the library?|能说明怎么到图书馆吗？|问句中的从句用陈述语序|转述提问|ln61-903\n6|1|The ruler/that/I bought/is/still/missing.|我买的尺子还没找到。|指明哪件东西再说明失踪|遗失物品|ln61-904\n6|1|Is/this/the starfish/that/you/saw?|这是你看到的海星吗？|先问是不是再描述看到的物体|提问确认|ln61-905\n6|1|I/wonder/why/the horses/are/there.|我想知道马为何在那里。|说明原因的小句放在后面|观察因果|ln61-906\n6|1|Do/you/know/where/the swimmer/works?|你知道那位游泳运动员在哪工作吗？|用know引出主谓顺序|间接问句|ln61-907\n6|1|We/had/to/check/the time/ourselves.|我们得亲自核对时间。|必须做某事先说had to|过去义务|ln61-900\n6|1|I/watched/them/weigh/the box/carefully.|我看着他们仔细给箱子称重。|先说看见谁再说怎样做|实验复述|ln61-901\n6|1|What/do/you/think of/checking/the wind?|你觉得查看风向怎么样？|先征求评价再描述活动|活动建议|ln61-902\n6|1|Can/you/explain/how/to reach/the clinic?|能说明怎么到诊所吗？|问句中的从句用陈述语序|转述提问|ln61-903\n6|1|The bottle/that/I bought/is/still/missing.|我买的瓶子还没找到。|指明哪件东西再说明失踪|遗失物品|ln61-904\n6|1|Is/this/the shell/that/you/saw?|这是你看到的贝壳吗？|先问是不是再描述看到的物体|提问确认|ln61-905\n6|1|I/wonder/why/the wolves/are/there.|我想知道狼为何在那里。|说明原因的小句放在后面|观察因果|ln61-906\n6|1|Do/you/know/where/the firefighter/works?|你知道那位消防员在哪工作吗？|用know引出主谓顺序|间接问句|ln61-907\n6|1|We/had/to/open/the gate/ourselves.|我们得亲自打开大门。|必须做某事先说had to|过去义务|ln61-900\n6|1|I/watched/them/observe/the ants/carefully.|我看着他们仔细观察蚂蚁。|先说看见谁再说怎样做|实验复述|ln61-901\n6|1|What/do/you/think of/building/a model?|你觉得制作模型怎么样？|先征求评价再描述活动|活动建议|ln61-902\n6|1|Can/you/explain/how/to reach/the pool?|能说明怎么到水池吗？|问句中的从句用陈述语序|转述提问|ln61-903\n6|1|The spoon/that/I bought/is/still/missing.|我买的勺子还没找到。|指明哪件东西再说明失踪|遗失物品|ln61-904\n6|1|Is/this/the ferry/that/you/saw?|这是你看到的渡轮吗？|先问是不是再描述看到的物体|提问确认|ln61-905\n6|1|I/wonder/why/the chicks/are/there.|我想知道小鸡为何在那里。|说明原因的小句放在后面|观察因果|ln61-906\n6|1|Do/you/know/where/the engineer/works?|你知道那位工程师在哪工作吗？|用know引出主谓顺序|间接问句|ln61-907\n6|1|We/had/to/tidy/the desks/ourselves.|我们得亲自整理桌子。|必须做某事先说had to|过去义务|ln61-900\n6|1|I/watched/them/measure/the fish/carefully.|我看着他们仔细测量鱼身。|先说看见谁再说怎样做|实验复述|ln61-901\n6|1|What/do/you/think of/following/the path?|你觉得沿小路走怎么样？|先征求评价再描述活动|活动建议|ln61-902\n6|1|Can/you/explain/how/to reach/the castle?|能说明怎么到城堡吗？|问句中的从句用陈述语序|转述提问|ln61-903\n6|1|The fork/that/I bought/is/still/missing.|我买的叉子还没找到。|指明哪件东西再说明失踪|遗失物品|ln61-904\n6|1|Is/this/the cave/that/you/saw?|这是你看到的洞穴吗？|先问是不是再描述看到的物体|提问确认|ln61-905\n6|1|I/wonder/why/the penguins/are/there.|我想知道企鹅为何在那里。|说明原因的小句放在后面|观察因果|ln61-906\n6|1|Do/you/know/where/the runner/works?|你知道那位跑步选手在哪工作吗？|用know引出主谓顺序|间接问句|ln61-907\n6|1|We/had/to/help/the team/ourselves.|我们得亲自帮助队伍。|必须做某事先说had to|过去义务|ln61-900\n6|1|I/watched/them/sort/the rocks/carefully.|我看着他们仔细给岩石分类。|先说看见谁再说怎样做|实验复述|ln61-901\n6|1|What/do/you/think of/studying/the stars?|你觉得研究星星怎么样？|先征求评价再描述活动|活动建议|ln61-902\n6|1|Can/you/explain/how/to reach/the classroom?|能说明怎么到教室吗？|问句中的从句用陈述语序|转述提问|ln61-903\n6|1|The umbrella/that/I bought/is/still/missing.|我买的伞还没找到。|指明哪件东西再说明失踪|遗失物品|ln61-904\n6|1|Is/this/the seal/that/you/saw?|这是你看到的海豹吗？|先问是不是再描述看到的物体|提问确认|ln61-905\n6|1|I/wonder/why/the turtles/are/there.|我想知道乌龟为何在那里。|说明原因的小句放在后面|观察因果|ln61-906\n6|1|Do/you/know/where/the pilot/works?|你知道那位飞行员在哪工作吗？|用know引出主谓顺序|间接问句|ln61-907\n6|1|We/had/to/send/a note/ourselves.|我们得亲自送便条。|必须做某事先说had to|过去义务|ln61-900\n6|1|I/watched/them/heat/the water/carefully.|我看着他们仔细给水加热。|先说看见谁再说怎样做|实验复述|ln61-901\n6|1|What/do/you/think of/testing/the radio?|你觉得测试电台怎么样？|先征求评价再描述活动|活动建议|ln61-902\n6|1|Can/you/explain/how/to reach/the gate?|能说明怎么到大门吗？|问句中的从句用陈述语序|转述提问|ln61-903\n6|1|The ring/that/I bought/is/still/missing.|我买的戒指还没找到。|指明哪件东西再说明失踪|遗失物品|ln61-904\n6|1|Is/this/the pearl/that/you/saw?|这是你看到的珍珠吗？|先问是不是再描述看到的物体|提问确认|ln61-905\n6|1|I/wonder/why/the pigs/are/there.|我想知道猪为何在那里。|说明原因的小句放在后面|观察因果|ln61-906\n6|1|Do/you/know/where/the doctor/works?|你知道那位医生在哪工作吗？|用know引出主谓顺序|间接问句|ln61-907\n6|2|We/will/pass/the ball/if/necessary.|有必要我们就传球。|条件放在主句之后|未来条件|ln62-900\n6|2|Why/did/they/decide to/draw/a cell?|他们为何决定画细胞？|先说为什么再说决定做什么|实验目的|ln62-901\n6|2|The guide/was/following/the path/at/noon.|向导中午正在沿小路走。|解释当时谁正在做什么|过去进行|ln62-902\n6|2|The lighthouse/was/quiet/when/we/arrived.|我们到时灯塔很安静。|抵达时的情况放在后面|过去转述|ln62-903\n6|2|I/do not/know/where/my notebook/is.|我不知道笔记本在哪儿。|不知道在哪用陈述语序|宾语从句|ln62-904\n6|2|The dolphin/that/we/saw/was/amazing.|我们见到的海豚很神奇。|名词后跟限定的小句|回忆细节|ln62-905\n6|2|Can/you/spot/the frogs/in/this photo?|能找出照片里的青蛙吗？|先说是否能看到再说明地点|限定条件|ln62-906\n6|2|The player/who/called/us/was/helpful.|打电话来的选手帮了忙。|修饰人的从句放在人后面|人物线索|ln62-907\n6|2|We/will/collect/the keys/if/necessary.|有必要我们就收集钥匙。|条件放在主句之后|未来条件|ln62-900\n6|2|Why/did/they/decide to/count/petals?|他们为何决定数花瓣？|先说为什么再说决定做什么|实验目的|ln62-901\n6|2|The guide/was/visiting/the pier/at/noon.|向导中午正在参观栈桥。|解释当时谁正在做什么|过去进行|ln62-902\n6|2|The tunnel/was/quiet/when/we/arrived.|我们到时隧道很安静。|抵达时的情况放在后面|过去转述|ln62-903\n6|2|I/do not/know/where/my camera/is.|我不知道相机在哪儿。|不知道在哪用陈述语序|宾语从句|ln62-904\n6|2|The cliff/that/we/saw/was/amazing.|我们见到的悬崖很神奇。|名词后跟限定的小句|回忆细节|ln62-905\n6|2|Can/you/spot/the owls/in/this photo?|能找出照片里的猫头鹰吗？|先说是否能看到再说明地点|限定条件|ln62-906\n6|2|The doctor/who/called/us/was/helpful.|打电话来的医生帮了忙。|修饰人的从句放在人后面|人物线索|ln62-907\n6|2|We/will/prepare/lunch/if/necessary.|有必要我们就准备午餐。|条件放在主句之后|未来条件|ln62-900\n6|2|Why/did/they/decide to/color/the chart?|他们为何决定给图表上色？|先说为什么再说决定做什么|实验目的|ln62-901\n6|2|The guide/was/carrying/the box/at/noon.|向导中午正在搬箱子。|解释当时谁正在做什么|过去进行|ln62-902\n6|2|The bridge/was/quiet/when/we/arrived.|我们到时桥很安静。|抵达时的情况放在后面|过去转述|ln62-903\n6|2|I/do not/know/where/my basket/is.|我不知道篮子在哪儿。|不知道在哪用陈述语序|宾语从句|ln62-904\n6|2|The shell/that/we/saw/was/amazing.|我们见到的贝壳很神奇。|名词后跟限定的小句|回忆细节|ln62-905\n6|2|Can/you/spot/the camels/in/this photo?|能找出照片里的骆驼吗？|先说是否能看到再说明地点|限定条件|ln62-906\n6|2|The coach/who/called/us/was/helpful.|打电话来的教练帮了忙。|修饰人的从句放在人后面|人物线索|ln62-907\n6|2|We/will/check/the time/if/necessary.|有必要我们就核对时间。|条件放在主句之后|未来条件|ln62-900\n6|2|Why/did/they/decide to/weigh/the box?|他们为何决定给箱子称重？|先说为什么再说决定做什么|实验目的|ln62-901\n6|2|The guide/was/drawing/a wave/at/noon.|向导中午正在画海浪。|解释当时谁正在做什么|过去进行|ln62-902\n6|2|The pool/was/quiet/when/we/arrived.|我们到时水池很安静。|抵达时的情况放在后面|过去转述|ln62-903\n6|2|I/do not/know/where/my map/is.|我不知道地图在哪儿。|不知道在哪用陈述语序|宾语从句|ln62-904\n6|2|The anchor/that/we/saw/was/amazing.|我们见到的船锚很神奇。|名词后跟限定的小句|回忆细节|ln62-905\n6|2|Can/you/spot/the ducks/in/this photo?|能找出照片里的鸭子吗？|先说是否能看到再说明地点|限定条件|ln62-906\n6|2|The reporter/who/called/us/was/helpful.|打电话来的记者帮了忙。|修饰人的从句放在人后面|人物线索|ln62-907\n6|2|We/will/welcome/the team/if/necessary.|有必要我们就迎接队伍。|条件放在主句之后|未来条件|ln62-900\n6|2|Why/did/they/decide to/test/the idea?|他们为何决定检验想法？|先说为什么再说决定做什么|实验目的|ln62-901\n6|2|The guide/was/naming/the boat/at/noon.|向导中午正在给船取名。|解释当时谁正在做什么|过去进行|ln62-902\n6|2|The museum/was/quiet/when/we/arrived.|我们到时博物馆很安静。|抵达时的情况放在后面|过去转述|ln62-903\n6|2|I/do not/know/where/my rope/is.|我不知道绳子在哪儿。|不知道在哪用陈述语序|宾语从句|ln62-904\n6|2|The island/that/we/saw/was/amazing.|我们见到的岛很神奇。|名词后跟限定的小句|回忆细节|ln62-905\n6|2|Can/you/spot/the pandas/in/this photo?|能找出照片里的熊猫吗？|先说是否能看到再说明地点|限定条件|ln62-906\n6|2|The singer/who/called/us/was/helpful.|打电话来的歌手帮了忙。|修饰人的从句放在人后面|人物线索|ln62-907\n6|2|We/will/start/the game/if/necessary.|有必要我们就开始游戏。|条件放在主句之后|未来条件|ln62-900\n6|2|Why/did/they/decide to/record/the sound?|他们为何决定录音？|先说为什么再说决定做什么|实验目的|ln62-901\n6|2|The guide/was/counting/the seals/at/noon.|向导中午正在数海豹。|解释当时谁正在做什么|过去进行|ln62-902\n6|2|The school/was/quiet/when/we/arrived.|我们到时学校很安静。|抵达时的情况放在后面|过去转述|ln62-903\n6|2|I/do not/know/where/my pencil/is.|我不知道铅笔在哪儿。|不知道在哪用陈述语序|宾语从句|ln62-904\n6|2|The buoy/that/we/saw/was/amazing.|我们见到的浮标很神奇。|名词后跟限定的小句|回忆细节|ln62-905\n6|2|Can/you/spot/the cows/in/this photo?|能找出照片里的奶牛吗？|先说是否能看到再说明地点|限定条件|ln62-906\n6|2|The nurse/who/called/us/was/helpful.|打电话来的护士帮了忙。|修饰人的从句放在人后面|人物线索|ln62-907\n6|2|We/will/call/the guide/if/necessary.|有必要我们就联系向导。|条件放在主句之后|未来条件|ln62-900\n6|2|Why/did/they/decide to/observe/the ice?|他们为何决定观察冰块？|先说为什么再说决定做什么|实验目的|ln62-901\n6|2|The guide/was/drawing/a whale/at/noon.|向导中午正在画鲸鱼。|解释当时谁正在做什么|过去进行|ln62-902\n6|2|The beach/was/quiet/when/we/arrived.|我们到时海滩很安静。|抵达时的情况放在后面|过去转述|ln62-903\n6|2|I/do not/know/where/my stamp/is.|我不知道邮票在哪儿。|不知道在哪用陈述语序|宾语从句|ln62-904\n6|2|The fin/that/we/saw/was/amazing.|我们见到的鱼鳍很神奇。|名词后跟限定的小句|回忆细节|ln62-905\n6|2|Can/you/spot/the kangaroos/in/this photo?|能找出照片里的袋鼠吗？|先说是否能看到再说明地点|限定条件|ln62-906\n6|2|The writer/who/called/us/was/helpful.|打电话来的作家帮了忙。|修饰人的从句放在人后面|人物线索|ln62-907\n6|2|We/will/pack/the bags/if/necessary.|有必要我们就打包行李。|条件放在主句之后|未来条件|ln62-900\n6|2|Why/did/they/decide to/watch/the clouds?|他们为何决定观察云朵？|先说为什么再说决定做什么|实验目的|ln62-901\n6|2|The guide/was/watching/the tide/at/noon.|向导中午正在观察潮汐。|解释当时谁正在做什么|过去进行|ln62-902\n6|2|The library/was/quiet/when/we/arrived.|我们到时图书馆很安静。|抵达时的情况放在后面|过去转述|ln62-903\n6|2|I/do not/know/where/my sticker/is.|我不知道贴纸在哪儿。|不知道在哪用陈述语序|宾语从句|ln62-904\n6|2|The net/that/we/saw/was/amazing.|我们见到的渔网很神奇。|名词后跟限定的小句|回忆细节|ln62-905\n6|2|Can/you/spot/the horses/in/this photo?|能找出照片里的马吗？|先说是否能看到再说明地点|限定条件|ln62-906\n6|2|The musician/who/called/us/was/helpful.|打电话来的音乐家帮了忙。|修饰人的从句放在人后面|人物线索|ln62-907\n6|2|We/will/wash/the cups/if/necessary.|有必要我们就洗杯子。|条件放在主句之后|未来条件|ln62-900\n6|2|Why/did/they/decide to/study/the sky?|他们为何决定研究天空？|先说为什么再说决定做什么|实验目的|ln62-901\n6|2|The guide/was/studying/the stars/at/noon.|向导中午正在研究星星。|解释当时谁正在做什么|过去进行|ln62-902\n6|2|The playground/was/quiet/when/we/arrived.|我们到时操场很安静。|抵达时的情况放在后面|过去转述|ln62-903\n6|2|I/do not/know/where/my box/is.|我不知道盒子在哪儿。|不知道在哪用陈述语序|宾语从句|ln62-904\n6|2|The cave/that/we/saw/was/amazing.|我们见到的洞穴很神奇。|名词后跟限定的小句|回忆细节|ln62-905\n6|2|Can/you/spot/the goats/in/this photo?|能找出照片里的山羊吗？|先说是否能看到再说明地点|限定条件|ln62-906\n6|2|The pianist/who/called/us/was/helpful.|打电话来的钢琴家帮了忙。|修饰人的从句放在人后面|人物线索|ln62-907\n6|2|We/will/lead/the group/if/necessary.|有必要我们就带队。|条件放在主句之后|未来条件|ln62-900\n6|2|Why/did/they/decide to/test/the wheel?|他们为何决定测试车轮？|先说为什么再说决定做什么|实验目的|ln62-901\n6|2|The guide/was/cleaning/the deck/at/noon.|向导中午正在打扫甲板。|解释当时谁正在做什么|过去进行|ln62-902\n6|2|The garden/was/quiet/when/we/arrived.|我们到时花园很安静。|抵达时的情况放在后面|过去转述|ln62-903\n6|2|I/do not/know/where/my brush/is.|我不知道刷子在哪儿。|不知道在哪用陈述语序|宾语从句|ln62-904\n6|2|The sail/that/we/saw/was/amazing.|我们见到的船帆很神奇。|名词后跟限定的小句|回忆细节|ln62-905\n6|2|Can/you/spot/the turtles/in/this photo?|能找出照片里的乌龟吗？|先说是否能看到再说明地点|限定条件|ln62-906\n6|2|The actor/who/called/us/was/helpful.|打电话来的演员帮了忙。|修饰人的从句放在人后面|人物线索|ln62-907\n6|2|We/will/help/the team/if/necessary.|有必要我们就帮助队伍。|条件放在主句之后|未来条件|ln62-900\n6|2|Why/did/they/decide to/compare/leaves?|他们为何决定比较叶子？|先说为什么再说决定做什么|实验目的|ln62-901\n6|2|The guide/was/visiting/the bay/at/noon.|向导中午正在游览海湾。|解释当时谁正在做什么|过去进行|ln62-902\n6|2|The shop/was/quiet/when/we/arrived.|我们到时商店很安静。|抵达时的情况放在后面|过去转述|ln62-903\n6|2|I/do not/know/where/my ruler/is.|我不知道尺子在哪儿。|不知道在哪用陈述语序|宾语从句|ln62-904\n6|2|The whale/that/we/saw/was/amazing.|我们见到的鲸很神奇。|名词后跟限定的小句|回忆细节|ln62-905\n6|2|Can/you/spot/the geese/in/this photo?|能找出照片里的鹅吗？|先说是否能看到再说明地点|限定条件|ln62-906\n6|2|The artist/who/called/us/was/helpful.|打电话来的画家帮了忙。|修饰人的从句放在人后面|人物线索|ln62-907\n6|2|We/will/test/the light/if/necessary.|有必要我们就测试灯光。|条件放在主句之后|未来条件|ln62-900\n6|2|Why/did/they/decide to/check/the soil?|他们为何决定检查土壤？|先说为什么再说决定做什么|实验目的|ln62-901\n6|2|The guide/was/measuring/the tail/at/noon.|向导中午正在测量尾巴。|解释当时谁正在做什么|过去进行|ln62-902\n6|2|The village/was/quiet/when/we/arrived.|我们到时村庄很安静。|抵达时的情况放在后面|过去转述|ln62-903\n6|2|I/do not/know/where/my badge/is.|我不知道徽章在哪儿。|不知道在哪用陈述语序|宾语从句|ln62-904\n6|2|The lighthouse/that/we/saw/was/amazing.|我们见到的灯塔很神奇。|名词后跟限定的小句|回忆细节|ln62-905\n6|2|Can/you/spot/the rabbits/in/this photo?|能找出照片里的兔子吗？|先说是否能看到再说明地点|限定条件|ln62-906\n6|2|The dentist/who/called/us/was/helpful.|打电话来的牙医帮了忙。|修饰人的从句放在人后面|人物线索|ln62-907\n6|2|We/will/carry/the flag/if/necessary.|有必要我们就举旗子。|条件放在主句之后|未来条件|ln62-900\n6|2|Why/did/they/decide to/sketch/a flower?|他们为何决定画花的草图？|先说为什么再说决定做什么|实验目的|ln62-901\n6|2|The guide/was/recording/the time/at/noon.|向导中午正在记录时间。|解释当时谁正在做什么|过去进行|ln62-902\n6|2|The market/was/quiet/when/we/arrived.|我们到时市场很安静。|抵达时的情况放在后面|过去转述|ln62-903\n6|2|I/do not/know/where/my glove/is.|我不知道手套在哪儿。|不知道在哪用陈述语序|宾语从句|ln62-904\n6|2|The flag/that/we/saw/was/amazing.|我们见到的旗帜很神奇。|名词后跟限定的小句|回忆细节|ln62-905\n6|2|Can/you/spot/the otters/in/this photo?|能找出照片里的水獭吗？|先说是否能看到再说明地点|限定条件|ln62-906\n6|2|The scientist/who/called/us/was/helpful.|打电话来的科学家帮了忙。|修饰人的从句放在人后面|人物线索|ln62-907\n6|2|We/will/repair/the bike/if/necessary.|有必要我们就修自行车。|条件放在主句之后|未来条件|ln62-900\n6|2|Why/did/they/decide to/test/the water?|他们为何决定检测水质？|先说为什么再说决定做什么|实验目的|ln62-901\n6|2|The guide/was/measuring/a leaf/at/noon.|向导中午正在测量叶子。|解释当时谁正在做什么|过去进行|ln62-902\n6|2|The farm/was/quiet/when/we/arrived.|我们到时农场很安静。|抵达时的情况放在后面|过去转述|ln62-903\n6|2|I/do not/know/where/my cap/is.|我不知道帽子在哪儿。|不知道在哪用陈述语序|宾语从句|ln62-904\n6|2|The reef/that/we/saw/was/amazing.|我们见到的礁石很神奇。|名词后跟限定的小句|回忆细节|ln62-905\n6|2|Can/you/spot/the foxes/in/this photo?|能找出照片里的狐狸吗？|先说是否能看到再说明地点|限定条件|ln62-906\n6|2|The designer/who/called/us/was/helpful.|打电话来的设计师帮了忙。|修饰人的从句放在人后面|人物线索|ln62-907\n6|2|We/will/open/the gate/if/necessary.|有必要我们就打开大门。|条件放在主句之后|未来条件|ln62-900\n6|2|Why/did/they/decide to/compare/rocks?|他们为何决定比较岩石？|先说为什么再说决定做什么|实验目的|ln62-901\n6|2|The guide/was/copying/the chart/at/noon.|向导中午正在抄录图表。|解释当时谁正在做什么|过去进行|ln62-902\n6|2|The cafe/was/quiet/when/we/arrived.|我们到时咖啡馆很安静。|抵达时的情况放在后面|过去转述|ln62-903\n6|2|I/do not/know/where/my whistle/is.|我不知道哨子在哪儿。|不知道在哪用陈述语序|宾语从句|ln62-904\n6|2|The pearl/that/we/saw/was/amazing.|我们见到的珍珠很神奇。|名词后跟限定的小句|回忆细节|ln62-905\n6|2|Can/you/spot/the elephants/in/this photo?|能找出照片里的大象吗？|先说是否能看到再说明地点|限定条件|ln62-906\n6|2|The runner/who/called/us/was/helpful.|打电话来的跑步选手帮了忙。|修饰人的从句放在人后面|人物线索|ln62-907";for(const row of rows.split("\n")){const [g,d,t,zh,tip,skill,family]=row.split("|"); globalThis.LINES.push({g:+g,d:+d,parts:t.slice(0,-1).split("/"),end:t.at(-1),zh,tip,skill,family});}})();
