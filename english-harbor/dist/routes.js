/* 风帆航线 · 句子中的下划线是一处航道，a 是正确搭配，显示时左右随机。
 * 题面 | 正确搭配 | 另一条航道 | 中文意思 | 线索 | 能力
 */
globalThis.ROUTES = (() => {
  'use strict';
  const items = [];
  function route(g, d, rows) {
    for (const row of rows.trim().split('\n')) {
      const [text, a, b, zh, tip, skill] = row.trim().split('|');
      items.push({g, d, text, a, b, tip, skill, zh});
    }
  }

  route(1, 0, `
I _ Tom.|am|is|我是汤姆。|I 和 am 搭档|人称搭配
You _ Lily.|are|am|你是莉莉。|You 和 are 搭档|人称搭配
It _ a cat.|is|am|这是一只猫。|It 和 is 搭档|人称搭配
We _ friends.|are|is|我们是朋友。|We 表示我们，用 are|人称搭配
I see one _.|dog|dogs|我看见一只狗。|one 表示一只|数一数
I see two _.|pigs|pig|我看见两头猪。|两头猪，词尾要加 s|数一数
I have three _.|pens|pen|我有三支钢笔。|三支笔，要用复数|数一数
I have one _.|bag|bags|我有一个包。|只有一个，不加 s|数一数
It's _ egg.|an|a|这是一个鸡蛋。|egg 开头是元音|小小冠词
It's _ bus.|a|an|这是一辆公交车。|bus 开头是辅音|小小冠词
I see _ apple.|an|a|我看见一个苹果。|apple 开头是元音|小小冠词
I see _ fox.|a|an|我看见一只狐狸。|fox 开头是辅音|小小冠词
`);

  route(1, 1, `
She _ my mom.|is|are|她是我妈妈。|She 指一个人|人称搭配
He _ my dad.|is|am|他是我爸爸。|He 和 is 搭档|人称搭配
They _ cats.|are|is|它们是猫。|They 指好几只|人称搭配
I _ six.|am|are|我六岁了。|介绍自己用 I am|人称搭配
This _ my hat.|is|are|这是我的帽子。|This 指一顶帽子|指一指
These _ my books.|are|is|这些是我的书。|These 指好几本书|指一指
That _ a cow.|is|are|那是一头奶牛。|That 指一头奶牛|指一指
Those _ ducks.|are|is|那些是鸭子。|Those 表示那些|指一指
I _ a red pen.|have|has|我有一支红色的钢笔。|我有，用 I have|表达拥有
You _ a kite.|have|has|你有一只风筝。|You 后面用 have|表达拥有
He _ a ball.|has|have|他有一个球。|他有，用 He has|表达拥有
She _ a doll.|has|have|她有一个玩偶。|她有，用 She has|表达拥有
`);

  route(1, 2, `
I can _.|run|runs|我会跑。|can 后用动词原形|说本领
She can _.|swim|swims|她会游泳。|看到 can，动词不加 s|说本领
He can _ well.|sing|sings|他唱歌唱得好。|can 后用动词原形|说本领
Can you _?|dance|dancing|你会跳舞吗？|问本领也用动词原形|说本领
This is _ bed.|my|I|这是我的床。|我的，用 my|谁的东西
That is _ cap.|your|you|那是你的鸭舌帽。|你的，用 your|谁的东西
I like _ dress.|her|she|我喜欢她的连衣裙。|她的，用 her|谁的东西
Look at _ bike!|his|he|看他的自行车！|他的，用 his|谁的东西
_ your hands!|Clap|Claps|拍一拍手！|发指令用动词原形|听指令
_ your eyes!|Close|Closes|闭上眼睛！|请人做事用动词原形|听指令
Please _ down.|sit|sits|请坐下。|Please 后用动词原形|听指令
Please _ up.|stand|stands|请站起来。|Please 后用动词原形|听指令
`);

  route(2, 0, `
I can see two _.|boxes|box|我能看见两个盒子。|两个盒子，box 要加 es|名词复数
There is one _.|bus|buses|有一辆公交车。|one 后面用单数|名词复数
Here are four _.|chairs|chair|这儿有四把椅子。|四把椅子要用复数|名词复数
Ben has three _.|dishes|dish|本有三个盘子。|三个盘子，dish 要加 es|名词复数
I _ milk.|like|likes|我喜欢牛奶。|主语是 I，动词不加 s|日常喜好
My dad _ soup.|likes|like|我爸爸喜欢汤。|爸爸是一个人，动词加 s|日常喜好
We _ cheese.|like|likes|我们喜欢奶酪。|We 后面动词不加 s|日常喜好
The panda _ bamboo.|likes|like|这只熊猫喜欢竹子。|一只熊猫，动词加 s|日常喜好
_ is my ruler.|This|These|这是我的直尺。|is 前面用单数|指一指
_ are my pencils.|These|This|这些是我的铅笔。|好几支铅笔，用复数|指一指
_ is a horse.|That|Those|那是一匹马。|只有一匹马|指一指
_ are rabbits.|Those|That|那些是兔子。|不止一只兔子|指一指
`);

  route(2, 1, `
I _ jumping.|am|is|我正在跳。|看见 I，找 am|正在做
She _ drawing.|is|are|她正在画画。|一个人在画画|正在做
We _ playing.|are|am|我们正在玩。|We 表示我们|正在做
They _ cooking.|are|is|他们正在做饭。|They 指好几个人|正在做
_ is your name?|What|How many|你叫什么名字？|问名字用 What|问一问
_ old are you?|How|Who|你几岁了？|问年龄用 How old|问一问
_ color is the bag?|What|How|这个包是什么颜色的？|问什么颜色用 What color|问一问
_ many ducks are there?|How|Where|有多少只鸭子？|问数量用 How many|问一问
Look _ the moon!|at|of|看月亮！|看某样东西用 look at|常用搭配
Listen _ me, please.|to|at|请听我说。|听某人说用 listen to|常用搭配
Let's go _ the park.|to|of|我们去公园吧。|去某地用 go to|常用搭配
Thank you _ the gift.|for|at|谢谢你的礼物。|为某事道谢用 for|常用搭配
`);

  route(2, 2, `
There _ a shark.|is|are|有一条鲨鱼。|一条鲨鱼用 is|表示有
There _ six turtles.|are|is|有六只龟。|六只龟用 are|表示有
_ there a taxi?|Is|Are|有出租车吗？|a taxi 指一辆车|表示有
_ there any trains?|Are|Is|有火车吗？|trains 是复数|表示有
The baby has two _.|teeth|tooth|宝宝长了两颗牙。|牙齿的复数是 teeth|特殊复数
My two _ are cold.|feet|foot|我的双脚很冷。|两只脚用 feet|特殊复数
I see three _.|mice|mouse|我看见三只老鼠。|老鼠的复数是 mice|特殊复数
Four _ are here.|children|child|有四个孩子在这里。|孩子的复数是 children|特殊复数
I _ like salad.|don't|doesn't|我不喜欢沙拉。|I 后用 don't 表示不|说否定
Sam _ like fog.|doesn't|don't|萨姆不喜欢雾。|一个人用 doesn't|说否定
They _ eat meat.|don't|doesn't|他们不吃肉。|They 是复数|说否定
My cat _ drink juice.|doesn't|don't|我的猫不喝果汁。|一只猫用 doesn't|说否定
`);

  route(3, 0, `
_ you like math?|Do|Does|你喜欢数学吗？|主语是 you|一般疑问
_ Lily play tennis?|Does|Do|莉莉打网球吗？|莉莉是一个人|一般疑问
_ they go to school?|Do|Does|他们上学吗？|they 指好几个人|一般疑问
_ your dad cook?|Does|Do|你爸爸做饭吗？|your dad 是一个人|一般疑问
My brother _ to school.|walks|walk|我弟弟走路上学。|主语是我弟弟|动词变化
These birds _ fast.|fly|flies|这些鸟飞得快。|birds 是复数|动词变化
Tom _ TV at night.|watches|watch|汤姆晚上看电视。|watch 遇到单数主语加 es|动词变化
My friends _ music.|love|loves|我的朋友们热爱音乐。|friends 有好几位|动词变化
This is _ orange.|an|a|这是一个橙子。|orange 开头是元音|冠词选择
I want _ banana.|a|an|我想要一根香蕉。|banana 开头是辅音|冠词选择
We have _ art class.|an|a|我们有一节美术课。|听 art 开头的音|冠词选择
He has _ new phone.|a|an|他有一部新电话。|听 new 开头的音|冠词选择
`);

  route(3, 1, `
_ is Ben? At school.|Where|When|本在哪儿？在学校。|答案是地点|疑问词
_ is it? It's noon.|What time|How old|几点了？中午了。|noon 是时间|疑问词
_ is she? My teacher.|Who|Where|她是谁？我的老师。|回答的是人|疑问词
_ is the pen? Two dollars.|How much|How many|钢笔多少钱？两美元。|问价钱用 How much|疑问词
I get up _ seven.|at|on|我七点起床。|具体钟点前面用 at|时间介词
We skate _ winter.|in|at|我们冬天滑冰。|季节前面用 in|时间介词
I play tennis _ Sundays.|on|in|我星期天打网球。|星期几前面用 on|时间介词
I run _ the morning.|in|on|我在早上跑步。|泛指早上用 in|时间介词
Dad takes _ to the beach.|me|I|爸爸带我去海滩。|动词后面的我用 me|人称代词
Please help _!|us|we|请帮帮我们！|help 后面用宾格|人称代词
I know _.|him|he|我认识他。|know 后面用宾格|人称代词
Come with _.|them|they|和他们一起来。|with 后面用宾格|人称代词
`);

  route(3, 2, `
The whale is _ now.|swimming|swim|鲸正在游泳。|正在游泳要用 ing 形式|正在做
Look! The penguins are _.|walking|walk|看！企鹅们正在走路。|are 后接正在做的动作|正在做
Is Mia _ a book?|reading|reads|米娅正在看书吗？|Is 开头问正在做的事|正在做
What are you _ now?|doing|do|你现在在做什么？|now 提醒你动作正在进行|正在做
How _ water do we need?|much|many|我们需要多少水？|water 不能直接数|可数不可数
How _ scarves are there?|many|much|有多少条围巾？|围巾可以一条条数|可数不可数
There _ some milk left.|is|are|还剩一些牛奶。|milk 是不可数名词|可数不可数
There _ some boots here.|are|is|这里有几只靴子。|boots 是复数|可数不可数
Does he _ the floor?|clean|cleans|他打扫地板吗？|Does 后用动词原形|疑问搭配
Does your sister _ a coat?|have|has|你姐姐有大衣吗？|有了 Does，动词用原形|疑问搭配
What does she _ for lunch?|eat|eats|她午饭吃什么？|前面已经有 does|疑问搭配
Where does the dolphin _?|live|lives|海豚住在哪里？|does 后动词不加 s|疑问搭配
`);

  route(4, 0, `
Spring _ after winter.|comes|come|春天在冬天之后到来。|Spring 是单数|动词变化
Our coach _ us baseball.|teaches|teach|教练教我们打棒球。|teach 的词尾要加 es|动词变化
My parents _ in a hospital.|work|works|我父母在医院工作。|parents 指父母两人|动词变化
This bird _ south in winter.|flies|fly|这只鸟冬天向南飞。|fly 变 y 为 i 加 es|动词变化
She is good _ volleyball.|at|to|她擅长排球。|擅长用 be good at|常用搭配
Let's wait _ the bus.|for|to|我们等公交车吧。|等待用 wait for|常用搭配
Our pilot comes _ Canada.|from|at|我们的飞行员来自加拿大。|来自某地用 come from|常用搭配
We get _ school at eight.|to|on|我们八点到学校。|到学校用 get to|常用搭配
Can your sister _ a plane?|fly|flies|你姐姐会开飞机吗？|can 后接动词原形|情态动词
You must _ your hands.|wash|washing|你必须洗手。|must 后接动词原形|情态动词
He should _ a doctor.|see|sees|他应该去看医生。|should 后动词不加 s|情态动词
May I _ the window?|open|opening|我可以开窗吗？|May I 后接动词原形|情态动词
`);

  route(4, 1, `
_ room is this? It's Amy's.|Whose|Who|这是谁的房间？是埃米的。|问属于谁用 Whose|疑问词
_ do you travel? By train.|How|When|你怎么出行？坐火车。|乘火车是一种方式|疑问词
_ is he sad? He lost his toy.|Why|Where|他为什么难过？玩具丢了。|回答的是原因|疑问词
_ do you swim? Twice a week.|How often|How far|你多久游一次泳？每周两次。|每周几次是频率|疑问词
I _ at home yesterday.|was|am|我昨天在家。|昨天发生的事|过去状态
We _ tired last night.|were|are|我们昨晚很累。|last night 已经过去|过去状态
_ she at school yesterday?|Was|Were|她昨天在学校吗？|以前的她用 was|过去状态
My friends _ happy yesterday.|were|was|我的朋友们昨天很开心。|friends 是复数|过去状态
The hotel is next _ the park.|to|at|旅馆紧挨着公园。|紧挨着用 next to|位置搭配
The library is in front _ us.|of|to|图书馆在我们前面。|在前面用 in front of|位置搭配
The market is _ two banks.|between|during|市场在两家银行之间。|两者之间用 between|位置搭配
The station is far _ here.|from|of|车站离这里很远。|离某地远用 far from|位置搭配
`);

  route(4, 2, `
We _ the hill yesterday.|climbed|climb|我们昨天爬了那座小山。|昨天要用过去式|过去动作
She _ a ball last night.|caught|catches|她昨晚接住了一个球。|catch 的过去式不加 ed|过去动作
They _ home last week.|went|go|他们上周回家了。|上周已经过去|过去动作
Did Ben _ the ball?|kick|kicked|本踢了那个球吗？|Did 后用动词原形|过去动作
I want _ a dancer.|to be|being|我想成为舞者。|想成为用 want to be|动词搭配
We enjoy _ trees.|climbing|to climb|我们喜欢爬树。|enjoy 后用 ing 形式|动词搭配
She hopes _ the island.|to visit|visiting|她希望去那座岛。|希望做某事用 hope to|动词搭配
Let's _ a pumpkin!|pick|picking|我们去摘南瓜吧！|Let's 后用动词原形|动词搭配
I will _ a story tomorrow.|write|wrote|我明天要写一个故事。|will 后接动词原形|将来计划
She is going _ a picture.|to draw|draws|她打算画一幅画。|打算做用 going to|将来计划
We _ going to see the vet.|are|is|我们打算去看兽医。|We 和 are 搭配|将来计划
Will he _ us next week?|join|joins|他下周会加入我们吗？|will 后动词不加 s|将来计划
`);

  route(5, 0, `
I _ a photo yesterday.|took|take|我昨天拍了一张照片。|take 的过去式换元音|过去动作
Last year we _ to the east.|traveled|travel|去年我们去了东边。|last year 是过去|过去动作
She _ her ticket last night.|lost|loses|她昨晚弄丢了票。|last night 提示过去|过去动作
He didn't _ his passport.|bring|brought|他没带护照。|didn't 后用原形|过去动作
This road is _ than that one.|longer|long|这条路比那条更长。|than 提醒你用比较级|两者比较
Sam is _ than his brother.|taller|tallest|萨姆比他弟弟高。|比另一个人高|两者比较
Is a bus _ than a bike?|heavier|heavy|公交车比自行车重吗？|heavy 变 y 为 i 加 er|两者比较
I run _ than Tom.|faster|fastest|我跑得比汤姆快。|两个人之间作比较|两者比较
I am proud _ my team.|of|at|我为我的队伍自豪。|为某事自豪用 proud of|常用搭配
We walked _ the bridge.|across|during|我们走过了那座桥。|从一端走到另一端|常用搭配
She is worried _ her cat.|about|of|她担心她的猫。|担心用 worried about|常用搭配
Can you tell _ the way?|me|I|你能告诉我怎么走吗？|告诉我用 tell me|常用搭配
`);

  route(5, 1, `
This book is _.|mine|my|这本书是我的。|后面没有名词，用 mine|物主代词
Is this camera _?|yours|your|这是你的相机吗？|独立表示你的用 yours|物主代词
The blue tickets are _.|ours|our|蓝色的票是我们的。|后面没有名词|物主代词
Those are _ notebooks.|their|theirs|那些是他们的笔记本。|后面还有 notebooks|物主代词
My sister _ often busy.|is|are|我姐姐经常很忙。|第三人称单数用 is|日常习惯
Our coach always _ early.|arrives|arrive|我们的教练总是很早到。|教练只有一位|日常习惯
I usually _ to the bookstore.|walk|walks|我通常走路去书店。|主语是 I，动词用原形|日常习惯
My cousins never _ coffee.|drink|drinks|我的表亲们从不喝咖啡。|cousins 是复数|日常习惯
There isn't _ juice left.|any|many|没有果汁了。|juice 是不可数名词|数量表达
How _ museums are there?|many|much|有多少家博物馆？|museums 可以数|数量表达
We have a _ time left.|little|few|我们还剩一点时间。|时间不能直接数|数量表达
She saw a _ stars.|few|little|她看到了几颗星星。|stars 是复数|数量表达
`);

  route(5, 2, `
Of the five lakes, this is the _.|largest|larger|五个湖里，这个最大。|五个湖中选最大的|最高级
She is the _ of the three.|youngest|younger|她是三个人里最小的。|三人中最小用最高级|最高级
This is my _ score ever.|best|better|这是我有史以来最好的成绩。|有史以来最好|最高级
Which is the _ of all?|heaviest|heavier|所有这些里哪个最重？|of all 提示最高级|最高级
May I borrow a pen _ you?|from|to|我能向你借一支笔吗？|从某人那里借用 from|动词搭配
Please return the book _ Mia.|to|at|请把书还给米娅。|把东西还给某人用 to|动词搭配
We invited Sam _ join us.|to|for|我们邀请萨姆加入我们。|邀请某人做某事用 to|动词搭配
I decided _ my friend.|to help|helping|我决定帮助朋友。|决定做某事用 decide to|动词搭配
Each student _ a dictionary.|has|have|每个学生都有一本词典。|each 后面看作单数|主谓一致
One of the boys _ absent.|is|are|其中一个男孩缺席了。|主语是 one|主谓一致
My shoes _ under the desk.|are|is|我的鞋子在书桌下面。|shoes 是复数|主谓一致
The moon and the sun _ bright.|are|is|月亮和太阳都很明亮。|月亮和太阳是两个事物|主谓一致
`);

  route(6, 0, `
My team _ the game last week.|won|wins|我的队上周赢了比赛。|上周的比赛已经结束|过去动作
Who _ the medal yesterday?|got|gets|昨天谁得了奖牌？|get 要变成过去式|过去动作
Where did the players _?|stay|stayed|选手们住在哪儿？|did 后用原形|过去动作
We _ here two years ago.|moved|move|我们两年前搬到这里。|ago 表示多久以前|过去动作
This town is as _ as ours.|quiet|quieter|这个小镇和我们的一样安静。|两个 as 之间用原级|同级比较
He runs as _ as I do.|fast|faster|他跑得和我一样快。|as 和 as 中间不加 er|同级比较
I am not as _ as my sister.|tall|taller|我没有姐姐高。|not as 后仍用原级|同级比较
She is as _ as her dad.|kind|kinder|她和爸爸一样友善。|一样友善要用原级|同级比较
It takes an hour _ there.|to get|gets|到那儿要花一小时。|花时间做某事，后面接 to|动词搭配
Thanks for _ our team.|helping|help|谢谢你帮助我们的队伍。|for 后的动作加 ing|动词搭配
I want _ the capital.|to visit|visit|我想去首都看看。|想做某事用 want to|动词搭配
We practice _ every day.|running|ran|我们每天练习跑步。|练习做某事用 ing 形式|动词搭配
`);

  route(6, 1, `
If it _ tomorrow, we'll stay in.|rains|will rain|如果明天下雨，我们就待在家。|if 后用一般现在时|条件与时间
I'll call you when I _.|arrive|will arrive|我一到就给你打电话。|when 后用一般现在时|条件与时间
If you _ now, you'll be on time.|leave|leaving|如果现在出发，你就能准时到。|条件句里用一般现在时|条件与时间
We'll wait until she _.|comes|will come|我们会等到她来。|until 后用一般现在时|条件与时间
We should use _ water.|less|fewer|我们应该少用些水。|water 不能直接数|数量比较
I have _ pens than Ben.|fewer|few|我的笔比本的少。|少几支要用比较级|数量比较
We need _ energy than before.|more|many|我们比以前需要更多能源。|than 提示比较|数量比较
He has _ books than I do.|more|much|他的书比我的多。|比较数量用 more|数量比较
Because I felt sick, _ stayed in.|I|so I|因为不舒服，我待在屋里。|已有 because，不再加 so|因果转折
It was _ cold that the lake froze.|so|because|天气太冷，湖都结冰了。|如此冷以至于，用 so|因果转折
Although I'm tired, _ keep going.|I'll|but I'll|虽然我累了，但我会继续前进。|已有 although，不再加 but|因果转折
I stayed in because _ the rain.|of|to|因为下雨，我待在屋里。|后面是名词，用 because of|因果转折
`);

  route(6, 2, `
Do you know when _ open?|they|do they|你知道它们何时开门吗？|问句里的小句用正常语序|句中问句
Can you tell me what _?|it is|is it|你能告诉我这是什么吗？|it 放在 is 前面|句中问句
Do you know where _?|she is|is she|你知道她在哪里吗？|小句里先说人再说 is|句中问句
I wonder how old _.|he is|is he|我想知道他几岁。|陈述语序把 he 放前面|句中问句
This is the girl _ helped me.|who|which|这就是帮助过我的女孩。|girl 指人|修饰名词
That's the book _ I lost.|that|who|那就是我弄丢的书。|book 指物|修饰名词
I know the boy _ won the race.|who|which|我认识赢了赛跑的男孩。|boy 指人|修饰名词
I like the song _ you wrote.|which|who|我喜欢你写的这首歌。|song 指物|修饰名词
Have you ever _ a whale?|seen|saw|你见过鲸吗？|have 后用过去分词|经历与完成
She has already _ her lunch.|eaten|ate|她已经吃过午饭了。|has 后用过去分词|经历与完成
I've never _ a horse.|ridden|rode|我从没骑过马。|I've 是 I have|经历与完成
We have just _ our work.|finished|finish|我们刚刚完成了工作。|have 后接过去分词|经历与完成
`);
  return items;
})();
// Route garden · generated by tools/route-garden.cjs, appended so existing saves retain their IDs.
(()=>{
  const rows = `1|0|It _ a fox.|is|are|这是一只狐狸。|一只动物用 is|认识动物|rt10-0
1|0|That _ a snake.|is|am|那是一条蛇。|一只动物用 is|认识动物|rt10-1
1|0|This _ my toy boat.|is|are|这是我的玩具船。|只有一件用 is|一件物品|rt10-2
1|0|Here _ your button.|is|are|你的纽扣在这儿。|只有一件用 is|一件物品|rt10-3
1|0|They _ ducks.|are|is|它们是鸭子。|好几只用 are|认复数|rt10-4
1|0|These _ hens.|are|am|这些是母鸡。|好几只用 are|认复数|rt10-5
1|0|Two blocks _ here.|are|is|这里有两块积木。|两件物品用 are|认复数|rt10-6
1|0|I see _ tomato.|a|an|我看见一个番茄。|听下个词开头的音|小小冠词|rt10-7
1|0|Is it _ pineapple?|a|an|这是一个菠萝吗？|听下个词开头的音|小小冠词|rt10-8
1|0|We see _ giraffe.|a|an|我们看到一只长颈鹿。|听下个词开头的音|小小冠词|rt10-9
1|0|I _ sleepy.|am|is|我很困。|I 和 am 搭档|人称搭配|rt10-10
1|0|You _ young.|are|am|你很年轻。|you 和 are 搭档|人称搭配|rt10-11
1|0|We _ strong.|are|is|我们很强壮。|we 和 are 搭档|人称搭配|rt10-12
1|0|She _ tired.|is|are|她很累。|一个人用 is|人称搭配|rt10-13
1|0|One kite _ here.|is|are|这里有一只风筝。|一个东西用单数|认单数|rt10-14
1|0|Here is _ onion.|an|a|这儿有一个洋葱。|一个，想想开头的音|小小冠词|rt10-15
1|0|_ is a toy car.|This|These|这是一辆玩具车。|一件东西用 this|指一指|rt10-16
1|0|_ are lions.|Those|That|那些是狮子。|好几只用 those|指一指|rt10-17
1|0|Two towels _ red.|are|is|两条毛巾是红色的。|两个东西用复数|认复数|rt10-18
1|0|_ is my card.|That|Those|那是我的卡片。|一个用 that|指一指|rt10-19
1|0|It _ a monkey.|is|are|这是一只猴子。|一只动物用 is|认识动物|rt10-0
1|0|That _ a tiger.|is|am|那是一只老虎。|一只动物用 is|认识动物|rt10-1
1|0|This _ my drum.|is|are|这是我的鼓。|只有一件用 is|一件物品|rt10-2
1|0|Here _ your gift.|is|are|你的礼物在这儿。|只有一件用 is|一件物品|rt10-3
1|0|They _ goats.|are|is|它们是山羊。|好几只用 are|认复数|rt10-4
1|0|These _ chicks.|are|am|这些是小鸡。|好几只用 are|认复数|rt10-5
1|0|Two brushes _ here.|are|is|这里有两支画笔。|两件物品用 are|认复数|rt10-6
1|0|I see _ toy train.|a|an|我看见一列玩具火车。|听下个词开头的音|小小冠词|rt10-7
1|0|Is it _ puppet?|a|an|这是一个手偶吗？|听下个词开头的音|小小冠词|rt10-8
1|0|We see _ otter.|an|a|我们看到一只水獭。|听下个词开头的音|小小冠词|rt10-9
1|0|I _ thirsty.|am|is|我很渴。|I 和 am 搭档|人称搭配|rt10-10
1|0|You _ hungry.|are|am|你很饿。|you 和 are 搭档|人称搭配|rt10-11
1|0|We _ sad.|are|is|我们很伤心。|we 和 are 搭档|人称搭配|rt10-12
1|0|She _ happy.|is|are|她很开心。|一个人用 is|人称搭配|rt10-13
1|0|One ring _ here.|is|are|这里有一枚戒指。|一个东西用单数|认单数|rt10-14
1|0|Here is _ tomato.|a|an|这儿有一个番茄。|一个，想想开头的音|小小冠词|rt10-15
1|0|_ is a pen.|This|These|这是一支钢笔。|一件东西用 this|指一指|rt10-16
1|0|_ are frogs.|Those|That|那些是青蛙。|好几只用 those|指一指|rt10-17
1|0|Two rings _ red.|are|is|两枚戒指是红色的。|两个东西用复数|认复数|rt10-18
1|0|_ is my robot.|That|Those|那是我的机器人。|一个用 that|指一指|rt10-19
1|0|It _ a dog.|is|are|这是一只狗。|一只动物用 is|认识动物|rt10-0
1|0|That _ a puppy.|is|am|那是一只小狗。|一只动物用 is|认识动物|rt10-1
1|0|This _ my stamp.|is|are|这是我的邮票。|只有一件用 is|一件物品|rt10-2
1|0|Here _ your puzzle.|is|are|你的拼图在这儿。|只有一件用 is|一件物品|rt10-3
1|0|They _ pandas.|are|is|它们是熊猫。|好几只用 are|认复数|rt10-4
1|0|These _ lions.|are|am|这些是狮子。|好几只用 are|认复数|rt10-5
1|0|Two notebooks _ here.|are|is|这里有两本笔记本。|两件物品用 are|认复数|rt10-6
1|0|I see _ toy boat.|a|an|我看见一艘玩具船。|听下个词开头的音|小小冠词|rt10-7
1|0|Is it _ book?|a|an|这是一本书吗？|听下个词开头的音|小小冠词|rt10-8
1|0|We see _ horse.|a|an|我们看到一匹马。|听下个词开头的音|小小冠词|rt10-9
1|0|I _ busy.|am|is|我很忙。|I 和 am 搭档|人称搭配|rt10-10
1|0|You _ fine.|are|am|你很好。|you 和 are 搭档|人称搭配|rt10-11
1|0|We _ cold.|are|is|我们很冷。|we 和 are 搭档|人称搭配|rt10-12
1|0|She _ strong.|is|are|她很强壮。|一个人用 is|人称搭配|rt10-13
1|0|One picture _ here.|is|are|这里有一幅画。|一个东西用单数|认单数|rt10-14
1|0|Here is _ hot dog.|a|an|这儿有一个热狗。|一个，想想开头的音|小小冠词|rt10-15
1|0|_ is a drum.|This|These|这是一面鼓。|一件东西用 this|指一指|rt10-16
1|0|_ are snakes.|Those|That|那些是蛇。|好几只用 those|指一指|rt10-17
1|0|Two keys _ red.|are|is|两把钥匙是红色的。|两个东西用复数|认复数|rt10-18
1|0|_ is my kite.|That|Those|那是我的风筝。|一个用 that|指一指|rt10-19
1|0|It _ a parrot.|is|are|这是一只鹦鹉。|一只动物用 is|认识动物|rt10-0
1|0|That _ a wolf.|is|am|那是一匹狼。|一只动物用 is|认识动物|rt10-1
1|0|This _ my ring.|is|are|这是我的戒指。|只有一件用 is|一件物品|rt10-2
1|0|Here _ your block.|is|are|你的积木在这儿。|只有一件用 is|一件物品|rt10-3
1|0|They _ turtles.|are|is|它们是乌龟。|好几只用 are|认复数|rt10-4
1|0|These _ wolves.|are|am|这些是狼。|好几只用 are|认复数|rt10-5
1|0|Two crayons _ here.|are|is|这里有两支蜡笔。|两件物品用 are|认复数|rt10-6
1|0|I see _ peach.|a|an|我看见一个桃子。|听下个词开头的音|小小冠词|rt10-7
1|0|Is it _ bag?|a|an|这是一个包吗？|听下个词开头的音|小小冠词|rt10-8
1|0|We see _ owl.|an|a|我们看到一只猫头鹰。|听下个词开头的音|小小冠词|rt10-9
1|0|I _ hungry.|am|is|我很饿。|I 和 am 搭档|人称搭配|rt10-10
1|0|You _ ready.|are|am|你已准备好了。|you 和 are 搭档|人称搭配|rt10-11
1|0|We _ young.|are|is|我们很年轻。|we 和 are 搭档|人称搭配|rt10-12
1|0|She _ fine.|is|are|她很好。|一个人用 is|人称搭配|rt10-13
1|0|One bottle _ here.|is|are|这里有一个瓶子。|一个东西用单数|认单数|rt10-14
1|0|Here is _ coconut.|a|an|这儿有一个椰子。|一个，想想开头的音|小小冠词|rt10-15
1|0|_ is a bag.|This|These|这是一个包。|一件东西用 this|指一指|rt10-16
1|0|_ are seals.|Those|That|那些是海豹。|好几只用 those|指一指|rt10-17
1|0|Two puzzles _ red.|are|is|两盒拼图是红色的。|两个东西用复数|认复数|rt10-18
1|0|_ is my top.|That|Those|那是我的陀螺。|一个用 that|指一指|rt10-19
1|0|It _ a hamster.|is|are|这是一只仓鼠。|一只动物用 is|认识动物|rt10-0
1|0|That _ a pig.|is|am|那是一头猪。|一只动物用 is|认识动物|rt10-1
1|0|This _ my toy car.|is|are|这是我的玩具车。|只有一件用 is|一件物品|rt10-2
1|0|Here _ your teddy bear.|is|are|你的玩具熊在这儿。|只有一件用 is|一件物品|rt10-3
1|0|They _ owls.|are|is|它们是猫头鹰。|好几只用 are|认复数|rt10-4
1|0|These _ cows.|are|am|这些是奶牛。|好几只用 are|认复数|rt10-5
1|0|Two tops _ here.|are|is|这里有两个陀螺。|两件物品用 are|认复数|rt10-6
1|0|I see _ ruler.|a|an|我看见一把尺子。|听下个词开头的音|小小冠词|rt10-7
1|0|Is it _ cucumber?|a|an|这是一根黄瓜吗？|听下个词开头的音|小小冠词|rt10-8
1|0|We see _ wolf.|a|an|我们看到一匹狼。|听下个词开头的音|小小冠词|rt10-9
1|0|I _ strong.|am|is|我很强壮。|I 和 am 搭档|人称搭配|rt10-10
1|0|You _ happy.|are|am|你很开心。|you 和 are 搭档|人称搭配|rt10-11
1|0|We _ busy.|are|is|我们很忙。|we 和 are 搭档|人称搭配|rt10-12
1|0|She _ quiet.|is|are|她很安静。|一个人用 is|人称搭配|rt10-13
1|0|One pen _ here.|is|are|这里有一支钢笔。|一个东西用单数|认单数|rt10-14
1|0|Here is _ cake.|a|an|这儿有一个蛋糕。|一个，想想开头的音|小小冠词|rt10-15
1|0|_ is a ruler.|This|These|这是一把尺子。|一件东西用 this|指一指|rt10-16
1|0|_ are tigers.|Those|That|那些是老虎。|好几只用 those|指一指|rt10-17
1|0|Two plates _ red.|are|is|两个盘子是红色的。|两个东西用复数|认复数|rt10-18
1|0|_ is my brush.|That|Those|那是我的画笔。|一个用 that|指一指|rt10-19
1|0|It _ a goat.|is|are|这是一只山羊。|一只动物用 is|认识动物|rt10-0
1|0|That _ a hamster.|is|am|那是一只仓鼠。|一只动物用 is|认识动物|rt10-1
1|0|This _ my kite.|is|are|这是我的风筝。|只有一件用 is|一件物品|rt10-2
1|0|Here _ your toy car.|is|are|你的玩具车在这儿。|只有一件用 is|一件物品|rt10-3
1|0|They _ geese.|are|is|它们是鹅。|好几只用 are|认复数|rt10-4
1|0|These _ foxes.|are|am|这些是狐狸。|好几只用 are|认复数|rt10-5
1|0|Two boxes _ here.|are|is|这里有两个盒子。|两件物品用 are|认复数|rt10-6
1|0|I see _ sticker.|a|an|我看见一张贴纸。|听下个词开头的音|小小冠词|rt10-7
1|0|Is it _ picture?|a|an|这是一幅画吗？|听下个词开头的音|小小冠词|rt10-8
1|0|We see _ elephant.|an|a|我们看到一头大象。|听下个词开头的音|小小冠词|rt10-9
1|0|I _ hot.|am|is|我很热。|I 和 am 搭档|人称搭配|rt10-10
1|0|You _ nice.|are|am|你很友善。|you 和 are 搭档|人称搭配|rt10-11
1|0|We _ hungry.|are|is|我们很饿。|we 和 are 搭档|人称搭配|rt10-12
1|0|She _ sleepy.|is|are|她很困。|一个人用 is|人称搭配|rt10-13
1|0|One teddy bear _ here.|is|are|这里有一只玩具熊。|一个东西用单数|认单数|rt10-14
1|0|Here is _ pancake.|a|an|这儿有一张煎饼。|一个，想想开头的音|小小冠词|rt10-15
1|0|_ is a stamp.|This|These|这是一枚邮票。|一件东西用 this|指一指|rt10-16
1|0|_ are cats.|Those|That|那些是猫。|好几只用 those|指一指|rt10-17
1|0|Two kites _ red.|are|is|两只风筝是红色的。|两个东西用复数|认复数|rt10-18
1|0|_ is my sticker.|That|Those|那是我的贴纸。|一个用 that|指一指|rt10-19
1|0|It _ a duck.|is|are|这是一只鸭子。|一只动物用 is|认识动物|rt10-0
1|0|That _ a camel.|is|am|那是一头骆驼。|一只动物用 is|认识动物|rt10-1
1|0|This _ my sticker.|is|are|这是我的贴纸。|只有一件用 is|一件物品|rt10-2
1|0|Here _ your plate.|is|are|你的盘子在这儿。|只有一件用 is|一件物品|rt10-3
1|0|They _ wolves.|are|is|它们是狼。|好几只用 are|认复数|rt10-4
1|0|These _ giraffes.|are|am|这些是长颈鹿。|好几只用 are|认复数|rt10-5
1|0|Two teddy bears _ here.|are|is|这里有两只玩具熊。|两件物品用 are|认复数|rt10-6
1|0|I see _ picture.|a|an|我看见一幅画。|听下个词开头的音|小小冠词|rt10-7
1|0|Is it _ grape?|a|an|这是一颗葡萄吗？|听下个词开头的音|小小冠词|rt10-8
1|0|We see _ turtle.|a|an|我们看到一只乌龟。|听下个词开头的音|小小冠词|rt10-9
1|0|I _ smart.|am|is|我很聪明。|I 和 am 搭档|人称搭配|rt10-10
1|0|You _ tired.|are|am|你很累。|you 和 are 搭档|人称搭配|rt10-11
1|0|We _ nice.|are|is|我们很友善。|we 和 are 搭档|人称搭配|rt10-12
1|0|She _ nice.|is|are|她很友善。|一个人用 is|人称搭配|rt10-13
1|0|One spoon _ here.|is|are|这里有一把勺子。|一个东西用单数|认单数|rt10-14
1|0|Here is _ egg.|an|a|这儿有一枚鸡蛋。|一个，想想开头的音|小小冠词|rt10-15
1|0|_ is a balloon.|This|These|这是一个气球。|一件东西用 this|指一指|rt10-16
1|0|_ are penguins.|Those|That|那些是企鹅。|好几只用 those|指一指|rt10-17
1|0|Two bottles _ red.|are|is|两个瓶子是红色的。|两个东西用复数|认复数|rt10-18
1|0|_ is my toy boat.|That|Those|那是我的玩具船。|一个用 that|指一指|rt10-19
1|0|It _ a hen.|is|are|这是一只母鸡。|一只动物用 is|认识动物|rt10-0
1|0|That _ a bear.|is|am|那是一只熊。|一只动物用 is|认识动物|rt10-1
1|0|This _ my brush.|is|are|这是我的画笔。|只有一件用 is|一件物品|rt10-2
1|0|Here _ your notebook.|is|are|你的笔记本在这儿。|只有一件用 is|一件物品|rt10-3
1|0|They _ lions.|are|is|它们是狮子。|好几只用 are|认复数|rt10-4
1|0|These _ pigs.|are|am|这些是猪。|好几只用 are|认复数|rt10-5
1|0|Two toy trains _ here.|are|is|这里有两列玩具火车。|两件物品用 are|认复数|rt10-6
1|0|I see _ eraser.|an|a|我看见一块橡皮。|听下个词开头的音|小小冠词|rt10-7
1|0|Is it _ mushroom?|a|an|这是一个蘑菇吗？|听下个词开头的音|小小冠词|rt10-8
1|0|We see _ parrot.|a|an|我们看到一只鹦鹉。|听下个词开头的音|小小冠词|rt10-9
1|0|I _ fine.|am|is|我很好。|I 和 am 搭档|人称搭配|rt10-10
1|0|You _ sad.|are|am|你很伤心。|you 和 are 搭档|人称搭配|rt10-11
1|0|We _ smart.|are|is|我们很聪明。|we 和 are 搭档|人称搭配|rt10-12
1|0|She _ thirsty.|is|are|她很渴。|一个人用 is|人称搭配|rt10-13
1|0|One puppet _ here.|is|are|这里有一个手偶。|一个东西用单数|认单数|rt10-14
1|0|Here is _ peach.|a|an|这儿有一个桃子。|一个，想想开头的音|小小冠词|rt10-15
1|0|_ is a skirt.|This|These|这是一条裙子。|一件东西用 this|指一指|rt10-16
1|0|Two buttons _ red.|are|is|两颗纽扣是红色的。|两个东西用复数|认复数|rt10-18
1|0|_ is my book.|That|Those|那是我的书。|一个用 that|指一指|rt10-19
1|0|It _ an elephant.|is|are|这是一头大象。|一只动物用 is|认识动物|rt10-0
1|0|That _ a hen.|is|am|那是一只母鸡。|一只动物用 is|认识动物|rt10-1
1|0|This _ my balloon.|is|are|这是我的气球。|只有一件用 is|一件物品|rt10-2
1|0|Here _ your ruler.|is|are|你的尺子在这儿。|只有一件用 is|一件物品|rt10-3
1|0|They _ foxes.|are|is|它们是狐狸。|好几只用 are|认复数|rt10-4
1|0|These _ seals.|are|am|这些是海豹。|好几只用 are|认复数|rt10-5
1|0|Two maps _ here.|are|is|这里有两张地图。|两件物品用 are|认复数|rt10-6
1|0|I see _ lemon.|a|an|我看见一个柠檬。|听下个词开头的音|小小冠词|rt10-7
1|0|Is it _ pizza?|a|an|这是一张披萨吗？|听下个词开头的音|小小冠词|rt10-8
1|0|We see _ pig.|a|an|我们看到一头猪。|听下个词开头的音|小小冠词|rt10-9
1|0|I _ sad.|am|is|我很伤心。|I 和 am 搭档|人称搭配|rt10-10
1|0|You _ thirsty.|are|am|你很渴。|you 和 are 搭档|人称搭配|rt10-11
1|0|We _ fine.|are|is|我们很好。|we 和 are 搭档|人称搭配|rt10-12
1|0|She _ smart.|is|are|她很聪明。|一个人用 is|人称搭配|rt10-13
1|0|One box _ here.|is|are|这里有一个盒子。|一个东西用单数|认单数|rt10-14
1|0|Here is _ melon.|a|an|这儿有一个甜瓜。|一个，想想开头的音|小小冠词|rt10-15
1|0|_ is a shoe.|This|These|这是一只鞋。|一件东西用 this|指一指|rt10-16
1|0|_ are giraffes.|Those|That|那些是长颈鹿。|好几只用 those|指一指|rt10-17
1|0|Two toy boats _ red.|are|is|两艘玩具船是红色的。|两个东西用复数|认复数|rt10-18
1|0|_ is my pen.|That|Those|那是我的钢笔。|一个用 that|指一指|rt10-19
1|0|It _ a frog.|is|are|这是一只青蛙。|一只动物用 is|认识动物|rt10-0
1|0|This _ my puppet.|is|are|这是我的手偶。|只有一件用 is|一件物品|rt10-2
1|0|Here _ your top.|is|are|你的陀螺在这儿。|只有一件用 is|一件物品|rt10-3
1|0|They _ birds.|are|is|它们是鸟。|好几只用 are|认复数|rt10-4
1|0|These _ parrots.|are|am|这些是鹦鹉。|好几只用 are|认复数|rt10-5
1|0|Two stamps _ here.|are|is|这里有两枚邮票。|两件物品用 are|认复数|rt10-6
1|0|I see _ pie.|a|an|我看见一个馅饼。|听下个词开头的音|小小冠词|rt10-7
1|0|Is it _ kite?|a|an|这是一只风筝吗？|听下个词开头的音|小小冠词|rt10-8
1|0|We see _ duck.|a|an|我们看到一只鸭子。|听下个词开头的音|小小冠词|rt10-9
1|0|I _ tired.|am|is|我很累。|I 和 am 搭档|人称搭配|rt10-10
1|0|You _ busy.|are|am|你很忙。|you 和 are 搭档|人称搭配|rt10-11
1|0|We _ hot.|are|is|我们很热。|we 和 are 搭档|人称搭配|rt10-12
1|0|She _ cold.|is|are|她很冷。|一个人用 is|人称搭配|rt10-13
1|0|One ruler _ here.|is|are|这里有一把尺子。|一个东西用单数|认单数|rt10-14
1|0|Here is _ watermelon.|a|an|这儿有一个西瓜。|一个，想想开头的音|小小冠词|rt10-15
1|0|_ is a cap.|This|These|这是一顶鸭舌帽。|一件东西用 this|指一指|rt10-16
1|0|_ are geese.|Those|That|那些是鹅。|好几只用 those|指一指|rt10-17
1|0|Two balls _ red.|are|is|两个球是红色的。|两个东西用复数|认复数|rt10-18
1|0|_ is my toy train.|That|Those|那是我的玩具火车。|一个用 that|指一指|rt10-19
1|0|It _ a lion.|is|are|这是一头狮子。|一只动物用 is|认识动物|rt10-0
1|0|That _ an owl.|is|am|那是一只猫头鹰。|一只动物用 is|认识动物|rt10-1
1|0|This _ my eraser.|is|are|这是我的橡皮。|只有一件用 is|一件物品|rt10-2
1|0|Here _ your drum.|is|are|你的鼓在这儿。|只有一件用 is|一件物品|rt10-3
1|0|They _ hamsters.|are|is|它们是仓鼠。|好几只用 are|认复数|rt10-4
1|0|These _ mice.|are|am|这些是老鼠。|好几只用 are|认复数|rt10-5
1|0|Two rulers _ here.|are|is|这里有两把尺子。|两件物品用 are|认复数|rt10-6
1|0|I see _ kite.|a|an|我看见一只风筝。|听下个词开头的音|小小冠词|rt10-7
1|0|Is it _ toy train?|a|an|这是一列玩具火车吗？|听下个词开头的音|小小冠词|rt10-8
1|0|We see _ puppy.|a|an|我们看到一只小狗。|听下个词开头的音|小小冠词|rt10-9
1|0|I _ young.|am|is|我很年轻。|I 和 am 搭档|人称搭配|rt10-10
1|0|You _ hot.|are|am|你很热。|you 和 are 搭档|人称搭配|rt10-11
1|0|We _ sleepy.|are|is|我们很困。|we 和 are 搭档|人称搭配|rt10-12
1|0|She _ busy.|is|are|她很忙。|一个人用 is|人称搭配|rt10-13
1|0|One toy _ here.|is|are|这里有一件玩具。|一个东西用单数|认单数|rt10-14
1|0|Here is _ lemon.|a|an|这儿有一个柠檬。|一个，想想开头的音|小小冠词|rt10-15
1|0|_ is a brush.|This|These|这是一支画笔。|一件东西用 this|指一指|rt10-16
1|0|_ are otters.|Those|That|那些是水獭。|好几只用 those|指一指|rt10-17
1|0|Two coins _ red.|are|is|两枚硬币是红色的。|两个东西用复数|认复数|rt10-18
1|0|_ is my toy car.|That|Those|那是我的玩具车。|一个用 that|指一指|rt10-19
1|0|It _ a panda.|is|are|这是一只熊猫。|一只动物用 is|认识动物|rt10-0
1|0|That _ a penguin.|is|am|那是一只企鹅。|一只动物用 is|认识动物|rt10-1
1|0|This _ my bowl.|is|are|这是我的碗。|只有一件用 is|一件物品|rt10-2
1|0|Here _ your eraser.|is|are|你的橡皮在这儿。|只有一件用 is|一件物品|rt10-3
1|0|These _ ducks.|are|am|这些是鸭子。|好几只用 are|认复数|rt10-5
1|0|Two toy cars _ here.|are|is|这里有两辆玩具车。|两件物品用 are|认复数|rt10-6
1|0|I see _ robot.|a|an|我看见一个机器人。|听下个词开头的音|小小冠词|rt10-7
1|0|Is it _ block?|a|an|这是一块积木吗？|听下个词开头的音|小小冠词|rt10-8
1|0|We see _ kitten.|a|an|我们看到一只小猫。|听下个词开头的音|小小冠词|rt10-9
1|0|I _ happy.|am|is|我很开心。|I 和 am 搭档|人称搭配|rt10-10
1|0|You _ strong.|are|am|你很强壮。|you 和 are 搭档|人称搭配|rt10-11
1|0|We _ ready.|are|is|我们已准备好了。|we 和 are 搭档|人称搭配|rt10-12
1|0|She _ ready.|is|are|她已准备好了。|一个人用 is|人称搭配|rt10-13
1|0|One puzzle _ here.|is|are|这里有一盒拼图。|一个东西用单数|认单数|rt10-14
1|0|Here is _ kiwi.|a|an|这儿有一个猕猴桃。|一个，想想开头的音|小小冠词|rt10-15
1|0|_ is a robot.|This|These|这是一个机器人。|一件东西用 this|指一指|rt10-16
1|0|_ are elephants.|Those|That|那些是大象。|好几只用 those|指一指|rt10-17
1|0|Two balloons _ red.|are|is|两个气球是红色的。|两个东西用复数|认复数|rt10-18
1|0|_ is my eraser.|That|Those|那是我的橡皮。|一个用 that|指一指|rt10-19
1|0|It _ an owl.|is|are|这是一只猫头鹰。|一只动物用 is|认识动物|rt10-0
1|0|That _ an otter.|is|am|那是一只水獭。|一只动物用 is|认识动物|rt10-1
1|0|This _ my top.|is|are|这是我的陀螺。|只有一件用 is|一件物品|rt10-2
1|0|Here _ your spoon.|is|are|你的勺子在这儿。|只有一件用 is|一件物品|rt10-3
1|0|They _ kangaroos.|are|is|它们是袋鼠。|好几只用 are|认复数|rt10-4
1|0|These _ owls.|are|am|这些是猫头鹰。|好几只用 are|认复数|rt10-5
1|0|Two erasers _ here.|are|is|这里有两块橡皮。|两件物品用 are|认复数|rt10-6
1|0|I see _ banana.|a|an|我看见一根香蕉。|听下个词开头的音|小小冠词|rt10-7
1|0|Is it _ apple?|an|a|这是一个苹果吗？|听下个词开头的音|小小冠词|rt10-8
1|0|We see _ tiger.|a|an|我们看到一只老虎。|听下个词开头的音|小小冠词|rt10-9
1|0|I _ nice.|am|is|我很友善。|I 和 am 搭档|人称搭配|rt10-10
1|0|You _ smart.|are|am|你很聪明。|you 和 are 搭档|人称搭配|rt10-11
1|0|We _ quiet.|are|is|我们很安静。|we 和 are 搭档|人称搭配|rt10-12
1|0|She _ hot.|is|are|她很热。|一个人用 is|人称搭配|rt10-13
1|0|One fan _ here.|is|are|这里有一把扇子。|一个东西用单数|认单数|rt10-14
1|0|Here is _ apple.|an|a|这儿有一个苹果。|一个，想想开头的音|小小冠词|rt10-15
1|0|_ is a card.|This|These|这是一张卡片。|一件东西用 this|指一指|rt10-16
1|0|_ are puppies.|Those|That|那些是小狗。|好几只用 those|指一指|rt10-17
1|0|Two fans _ red.|are|is|两把扇子是红色的。|两个东西用复数|认复数|rt10-18
1|0|_ is my balloon.|That|Those|那是我的气球。|一个用 that|指一指|rt10-19
1|0|It _ a goose.|is|are|这是一只鹅。|一只动物用 is|认识动物|rt10-0
1|0|That _ a goose.|is|am|那是一只鹅。|一只动物用 is|认识动物|rt10-1
1|0|This _ my picture.|is|are|这是我的画。|只有一件用 is|一件物品|rt10-2
1|0|Here _ your coin.|is|are|你的硬币在这儿。|只有一件用 is|一件物品|rt10-3
1|0|They _ giraffes.|are|is|它们是长颈鹿。|好几只用 are|认复数|rt10-4
1|0|These _ birds.|are|am|这些是鸟。|好几只用 are|认复数|rt10-5
1|0|Two puzzles _ here.|are|is|这里有两盒拼图。|两件物品用 are|认复数|rt10-6
1|0|I see _ puppet.|a|an|我看见一个手偶。|听下个词开头的音|小小冠词|rt10-7
1|0|Is it _ watermelon?|a|an|这是一个西瓜吗？|听下个词开头的音|小小冠词|rt10-8
1|0|We see _ camel.|a|an|我们看到一头骆驼。|听下个词开头的音|小小冠词|rt10-9
1|0|I _ cold.|am|is|我很冷。|I 和 am 搭档|人称搭配|rt10-10
1|0|You _ cold.|are|am|你很冷。|you 和 are 搭档|人称搭配|rt10-11
1|0|We _ tired.|are|is|我们很累。|we 和 are 搭档|人称搭配|rt10-12
1|0|She _ young.|is|are|她很年轻。|一个人用 is|人称搭配|rt10-13
1|0|One drum _ here.|is|are|这里有一面鼓。|一个东西用单数|认单数|rt10-14
1|0|Here is _ potato.|a|an|这儿有一个土豆。|一个，想想开头的音|小小冠词|rt10-15
1|0|_ is a puppet.|This|These|这是一个手偶。|一件东西用 this|指一指|rt10-16
1|0|_ are kangaroos.|Those|That|那些是袋鼠。|好几只用 those|指一指|rt10-17
1|0|Two watches _ red.|are|is|两块手表是红色的。|两个东西用复数|认复数|rt10-18
1|1|I _ a book.|have|has|我有一本书。|说我有时用 have|表达拥有|rt11-0
1|1|She _ a duck.|has|have|她有一只鸭子。|她有，动词用 has|表达拥有|rt11-1
1|1|He _ a towel.|has|have|他有一条毛巾。|他有，动词用 has|表达拥有|rt11-2
1|1|We _ two robots.|have|has|我们有两个机器人。|我们有，用 have|表达拥有|rt11-3
1|1|You _ three rulers.|have|has|你有三把尺子。|你有，用 have|表达拥有|rt11-4
1|1|My toy train _ blue.|is|are|我的玩具火车是蓝色的。|一个东西用 is|物品颜色|rt11-5
1|1|Your eraser _ red.|is|am|你的橡皮是红色的。|一个东西用 is|物品颜色|rt11-6
1|1|The watches _ green.|are|is|这些手表是绿色的。|好几件用 are|物品颜色|rt11-7
1|1|_ that a turtle?|Is|Are|那是一只乌龟吗？|一只动物用 is|问一问|rt11-8
1|1|_ these your notebooks?|Are|Is|这些是你的笔记本吗？|物品是复数|问一问|rt11-9
1|1|_ this your crayon?|Is|Are|这是你的蜡笔吗？|只问一个用 is|问一问|rt11-10
1|1|I want _ tomato.|one|two|我想要一个番茄。|one 后用单数|数一数|rt11-11
1|1|I see _ seals.|three|one|我看到三只海豹。|three 后用复数|数一数|rt11-12
1|1|Here are _ kites.|two|one|这儿有两只风筝。|two 后用复数|数一数|rt11-13
1|1|I _ eggs.|like|likes|我喜欢鸡蛋。|I 后面动词不加 s|日常喜好|rt11-14
1|1|He _ frogs.|likes|like|他喜欢青蛙。|He 指一个人|日常喜好|rt11-15
1|1|_ you fine?|Are|Is|你好吗？|you 和 are 搭档|问一问|rt11-16
1|1|_ he smart?|Is|Are|他聪明吗？|he 和 is 搭档|问一问|rt11-17
1|1|These _ my pianos.|are|is|这些是我的钢琴。|这些是好几件|指一指|rt11-18
1|1|Those _ your balloons.|are|is|那些是你的气球。|那些是好几件|指一指|rt11-19
1|1|I _ a top.|have|has|我有一个陀螺。|说我有时用 have|表达拥有|rt11-0
1|1|She _ a toy boat.|has|have|她有一艘玩具船。|她有，动词用 has|表达拥有|rt11-1
1|1|He _ an eraser.|has|have|他有一块橡皮。|他有，动词用 has|表达拥有|rt11-2
1|1|We _ two balloons.|have|has|我们有两个气球。|我们有，用 have|表达拥有|rt11-3
1|1|You _ three apples.|have|has|你有三个苹果。|你有，用 have|表达拥有|rt11-4
1|1|My kite _ blue.|is|are|我的风筝是蓝色的。|一个东西用 is|物品颜色|rt11-5
1|1|Your doll _ red.|is|am|你的玩偶是红色的。|一个东西用 is|物品颜色|rt11-6
1|1|The bells _ green.|are|is|这些铃铛是绿色的。|好几件用 are|物品颜色|rt11-7
1|1|_ that a parrot?|Is|Are|那是一只鹦鹉吗？|一只动物用 is|问一问|rt11-8
1|1|_ these your pictures?|Are|Is|这些是你的画吗？|物品是复数|问一问|rt11-9
1|1|_ this your sweater?|Is|Are|这是你的毛衣吗？|只问一个用 is|问一问|rt11-10
1|1|I want _ carrot.|one|two|我想要一根胡萝卜。|one 后用单数|数一数|rt11-11
1|1|I see _ elephants.|three|one|我看到三头大象。|three 后用复数|数一数|rt11-12
1|1|Here are _ coins.|two|one|这儿有两枚硬币。|two 后用复数|数一数|rt11-13
1|1|I _ hamburgers.|like|likes|我喜欢汉堡。|I 后面动词不加 s|日常喜好|rt11-14
1|1|He _ tigers.|likes|like|他喜欢老虎。|He 指一个人|日常喜好|rt11-15
1|1|_ you tired?|Are|Is|你累吗？|you 和 are 搭档|问一问|rt11-16
1|1|_ he happy?|Is|Are|他开心吗？|he 和 is 搭档|问一问|rt11-17
1|1|These _ my tables.|are|is|这些是我的桌子。|这些是好几件|指一指|rt11-18
1|1|Those _ your pictures.|are|is|那些是你的画。|那些是好几件|指一指|rt11-19
1|1|I _ a pencil case.|have|has|我有一个铅笔盒。|说我有时用 have|表达拥有|rt11-0
1|1|She _ a robot.|has|have|她有一个机器人。|她有，动词用 has|表达拥有|rt11-1
1|1|He _ a brush.|has|have|他有一支画笔。|他有，动词用 has|表达拥有|rt11-2
1|1|We _ two cherries.|have|has|我们有两颗樱桃。|我们有，用 have|表达拥有|rt11-3
1|1|You _ three lemons.|have|has|你有三个柠檬。|你有，用 have|表达拥有|rt11-4
1|1|My box _ blue.|is|are|我的盒子是蓝色的。|一个东西用 is|物品颜色|rt11-5
1|1|Your crayon _ red.|is|am|你的蜡笔是红色的。|一个东西用 is|物品颜色|rt11-6
1|1|The bottles _ green.|are|is|这些瓶子是绿色的。|好几件用 are|物品颜色|rt11-7
1|1|_ that a hen?|Is|Are|那是一只母鸡吗？|一只动物用 is|问一问|rt11-8
1|1|_ these your balls?|Are|Is|这些是你的球吗？|物品是复数|问一问|rt11-9
1|1|_ this your pen?|Is|Are|这是你的钢笔吗？|只问一个用 is|问一问|rt11-10
1|1|I want _ kiwi.|one|two|我想要一个猕猴桃。|one 后用单数|数一数|rt11-11
1|1|I see _ giraffes.|three|one|我看到三只长颈鹿。|three 后用复数|数一数|rt11-12
1|1|Here are _ teddy bears.|two|one|这儿有两只玩具熊。|two 后用复数|数一数|rt11-13
1|1|I _ pancakes.|like|likes|我喜欢煎饼。|I 后面动词不加 s|日常喜好|rt11-14
1|1|He _ ducks.|likes|like|他喜欢鸭子。|He 指一个人|日常喜好|rt11-15
1|1|_ you thirsty?|Are|Is|你渴吗？|you 和 are 搭档|问一问|rt11-16
1|1|_ he sad?|Is|Are|他伤心吗？|he 和 is 搭档|问一问|rt11-17
1|1|These _ my buttons.|are|is|这些是我的纽扣。|这些是好几件|指一指|rt11-18
1|1|Those _ your pencil cases.|are|is|那些是你的铅笔盒。|那些是好几件|指一指|rt11-19
1|1|I _ a camera.|have|has|我有一台相机。|说我有时用 have|表达拥有|rt11-0
1|1|She _ a pig.|has|have|她有一头猪。|她有，动词用 has|表达拥有|rt11-1
1|1|He _ a ruler.|has|have|他有一把尺子。|他有，动词用 has|表达拥有|rt11-2
1|1|We _ two coconuts.|have|has|我们有两个椰子。|我们有，用 have|表达拥有|rt11-3
1|1|You _ three crayons.|have|has|你有三支蜡笔。|你有，用 have|表达拥有|rt11-4
1|1|My ball _ blue.|is|are|我的球是蓝色的。|一个东西用 is|物品颜色|rt11-5
1|1|Your toy train _ red.|is|am|你的玩具火车是红色的。|一个东西用 is|物品颜色|rt11-6
1|1|The sweaters _ green.|are|is|这些毛衣是绿色的。|好几件用 are|物品颜色|rt11-7
1|1|_ that a camel?|Is|Are|那是一头骆驼吗？|一只动物用 is|问一问|rt11-8
1|1|_ these your bags?|Are|Is|这些是你的包吗？|物品是复数|问一问|rt11-9
1|1|_ this your glove?|Is|Are|这是你的手套吗？|只问一个用 is|问一问|rt11-10
1|1|I want _ dumpling.|one|two|我想要一个饺子。|one 后用单数|数一数|rt11-11
1|1|I see _ owls.|three|one|我看到三只猫头鹰。|three 后用复数|数一数|rt11-12
1|1|Here are _ fans.|two|one|这儿有两把扇子。|two 后用复数|数一数|rt11-13
1|1|I _ cherries.|like|likes|我喜欢樱桃。|I 后面动词不加 s|日常喜好|rt11-14
1|1|He _ geese.|likes|like|他喜欢鹅。|He 指一个人|日常喜好|rt11-15
1|1|_ you smart?|Are|Is|你聪明吗？|you 和 are 搭档|问一问|rt11-16
1|1|_ he strong?|Is|Are|他强壮吗？|he 和 is 搭档|问一问|rt11-17
1|1|These _ my bottles.|are|is|这些是我的瓶子。|这些是好几件|指一指|rt11-18
1|1|Those _ your stamps.|are|is|那些是你的邮票。|那些是好几件|指一指|rt11-19
1|1|I _ a toy.|have|has|我有一件玩具。|说我有时用 have|表达拥有|rt11-0
1|1|She _ a puppet.|has|have|她有一个手偶。|她有，动词用 has|表达拥有|rt11-1
1|1|He _ a coin.|has|have|他有一枚硬币。|他有，动词用 has|表达拥有|rt11-2
1|1|We _ two dolls.|have|has|我们有两个玩偶。|我们有，用 have|表达拥有|rt11-3
1|1|You _ three bags.|have|has|你有三个包。|你有，用 have|表达拥有|rt11-4
1|1|My sticker _ blue.|is|are|我的贴纸是蓝色的。|一个东西用 is|物品颜色|rt11-5
1|1|Your bag _ red.|is|am|你的包是红色的。|一个东西用 is|物品颜色|rt11-6
1|1|The jackets _ green.|are|is|这些夹克是绿色的。|好几件用 are|物品颜色|rt11-7
1|1|_ that a rabbit?|Is|Are|那是一只兔子吗？|一只动物用 is|问一问|rt11-8
1|1|_ these your rulers?|Are|Is|这些是你的尺子吗？|物品是复数|问一问|rt11-9
1|1|_ this your map?|Is|Are|这是你的地图吗？|只问一个用 is|问一问|rt11-10
1|1|I want _ peach.|one|two|我想要一个桃子。|one 后用单数|数一数|rt11-11
1|1|I see _ horses.|three|one|我看到三匹马。|three 后用复数|数一数|rt11-12
1|1|Here are _ toy boats.|two|one|这儿有两艘玩具船。|two 后用复数|数一数|rt11-13
1|1|I _ hot dogs.|like|likes|我喜欢热狗。|I 后面动词不加 s|日常喜好|rt11-14
1|1|He _ wolves.|likes|like|他喜欢狼。|He 指一个人|日常喜好|rt11-15
1|1|_ you strong?|Are|Is|你强壮吗？|you 和 are 搭档|问一问|rt11-16
1|1|_ he young?|Is|Are|他年轻吗？|he 和 is 搭档|问一问|rt11-17
1|1|These _ my cameras.|are|is|这些是我的相机。|这些是好几件|指一指|rt11-18
1|1|Those _ your bags.|are|is|那些是你的包。|那些是好几件|指一指|rt11-19
1|1|I _ a block.|have|has|我有一块积木。|说我有时用 have|表达拥有|rt11-0
1|1|She _ a toy train.|has|have|她有一列玩具火车。|她有，动词用 has|表达拥有|rt11-1
1|1|He _ a camera.|has|have|他有一台相机。|他有，动词用 has|表达拥有|rt11-2
1|1|We _ two oranges.|have|has|我们有两个橙子。|我们有，用 have|表达拥有|rt11-3
1|1|You _ three pens.|have|has|你有三支钢笔。|你有，用 have|表达拥有|rt11-4
1|1|My ruler _ blue.|is|are|我的尺子是蓝色的。|一个东西用 is|物品颜色|rt11-5
1|1|Your notebook _ red.|is|am|你的笔记本是红色的。|一个东西用 is|物品颜色|rt11-6
1|1|The dresses _ green.|are|is|这些连衣裙是绿色的。|好几件用 are|物品颜色|rt11-7
1|1|_ that a penguin?|Is|Are|那是一只企鹅吗？|一只动物用 is|问一问|rt11-8
1|1|_ these your pens?|Are|Is|这些是你的钢笔吗？|物品是复数|问一问|rt11-9
1|1|_ this your sock?|Is|Are|这是你的袜子吗？|只问一个用 is|问一问|rt11-10
1|1|I see _ dogs.|three|one|我看到三只狗。|three 后用复数|数一数|rt11-12
1|1|Here are _ cups.|two|one|这儿有两个杯子。|two 后用复数|数一数|rt11-13
1|1|I _ potatoes.|like|likes|我喜欢土豆。|I 后面动词不加 s|日常喜好|rt11-14
1|1|He _ camels.|likes|like|他喜欢骆驼。|He 指一个人|日常喜好|rt11-15
1|1|_ you busy?|Are|Is|你忙吗？|you 和 are 搭档|问一问|rt11-16
1|1|_ he tired?|Is|Are|他累吗？|he 和 is 搭档|问一问|rt11-17
1|1|These _ my radios.|are|is|这些是我的收音机。|这些是好几件|指一指|rt11-18
1|1|Those _ your tops.|are|is|那些是你的陀螺。|那些是好几件|指一指|rt11-19
1|1|I _ a towel.|have|has|我有一条毛巾。|说我有时用 have|表达拥有|rt11-0
1|1|She _ a puppy.|has|have|她有一只小狗。|她有，动词用 has|表达拥有|rt11-1
1|1|He _ a bag.|has|have|他有一个包。|他有，动词用 has|表达拥有|rt11-2
1|1|We _ two strawberries.|have|has|我们有两颗草莓。|我们有，用 have|表达拥有|rt11-3
1|1|You _ three watermelons.|have|has|你有三个西瓜。|你有，用 have|表达拥有|rt11-4
1|1|My teddy bear _ blue.|is|are|我的玩具熊是蓝色的。|一个东西用 is|物品颜色|rt11-5
1|1|Your balloon _ red.|is|am|你的气球是红色的。|一个东西用 is|物品颜色|rt11-6
1|1|The shirts _ green.|are|is|这些衬衣是绿色的。|好几件用 are|物品颜色|rt11-7
1|1|_ that a wolf?|Is|Are|那是一匹狼吗？|一只动物用 is|问一问|rt11-8
1|1|_ these your drums?|Are|Is|这些是你的鼓吗？|物品是复数|问一问|rt11-9
1|1|_ this your stamp?|Is|Are|这是你的邮票吗？|只问一个用 is|问一问|rt11-10
1|1|I want _ plum.|one|two|我想要一个李子。|one 后用单数|数一数|rt11-11
1|1|I see _ penguins.|three|one|我看到三只企鹅。|three 后用复数|数一数|rt11-12
1|1|Here are _ balls.|two|one|这儿有两个球。|two 后用复数|数一数|rt11-13
1|1|I _ apples.|like|likes|我喜欢苹果。|I 后面动词不加 s|日常喜好|rt11-14
1|1|He _ pandas.|likes|like|他喜欢熊猫。|He 指一个人|日常喜好|rt11-15
1|1|_ you nice?|Are|Is|你友善吗？|you 和 are 搭档|问一问|rt11-16
1|1|_ he busy?|Is|Are|他忙吗？|he 和 is 搭档|问一问|rt11-17
1|1|These _ my cups.|are|is|这些是我的杯子。|这些是好几件|指一指|rt11-18
1|1|Those _ your blocks.|are|is|那些是你的积木。|那些是好几件|指一指|rt11-19
1|1|I _ an eraser.|have|has|我有一块橡皮。|说我有时用 have|表达拥有|rt11-0
1|1|She _ a drum.|has|have|她有一面鼓。|她有，动词用 has|表达拥有|rt11-1
1|1|He _ a stamp.|has|have|他有一枚邮票。|他有，动词用 has|表达拥有|rt11-2
1|1|We _ two pears.|have|has|我们有两个梨。|我们有，用 have|表达拥有|rt11-3
1|1|You _ three boxes.|have|has|你有三个盒子。|你有，用 have|表达拥有|rt11-4
1|1|My toy boat _ blue.|is|are|我的玩具船是蓝色的。|一个东西用 is|物品颜色|rt11-5
1|1|Your toy car _ red.|is|am|你的玩具车是红色的。|一个东西用 is|物品颜色|rt11-6
1|1|The boots _ green.|are|is|这些靴子是绿色的。|好几件用 are|物品颜色|rt11-7
1|1|_ that a giraffe?|Is|Are|那是一只长颈鹿吗？|一只动物用 is|问一问|rt11-8
1|1|_ these your tops?|Are|Is|这些是你的陀螺吗？|物品是复数|问一问|rt11-9
1|1|_ this your shoe?|Is|Are|这是你的鞋吗？|只问一个用 is|问一问|rt11-10
1|1|I want _ potato.|one|two|我想要一个土豆。|one 后用单数|数一数|rt11-11
1|1|I see _ pandas.|three|one|我看到三只熊猫。|three 后用复数|数一数|rt11-12
1|1|Here are _ gifts.|two|one|这儿有两份礼物。|two 后用复数|数一数|rt11-13
1|1|I _ dumplings.|like|likes|我喜欢饺子。|I 后面动词不加 s|日常喜好|rt11-14
1|1|He _ parrots.|likes|like|他喜欢鹦鹉。|He 指一个人|日常喜好|rt11-15
1|1|_ you quiet?|Are|Is|你安静吗？|you 和 are 搭档|问一问|rt11-16
1|1|_ he ready?|Is|Are|他准备好了吗？|he 和 is 搭档|问一问|rt11-17
1|1|These _ my windows.|are|is|这些是我的窗。|这些是好几件|指一指|rt11-18
1|1|Those _ your kites.|are|is|那些是你的风筝。|那些是好几件|指一指|rt11-19
1|1|She _ a rabbit.|has|have|她有一只兔子。|她有，动词用 has|表达拥有|rt11-1
1|1|He _ a gift.|has|have|他有一份礼物。|他有，动词用 has|表达拥有|rt11-2
1|1|We _ two bananas.|have|has|我们有两根香蕉。|我们有，用 have|表达拥有|rt11-3
1|1|You _ three kiwis.|have|has|你有三个猕猴桃。|你有，用 have|表达拥有|rt11-4
1|1|My map _ blue.|is|are|我的地图是蓝色的。|一个东西用 is|物品颜色|rt11-5
1|1|Your pencil _ red.|is|am|你的铅笔是红色的。|一个东西用 is|物品颜色|rt11-6
1|1|The shoes _ green.|are|is|这些鞋是绿色的。|好几件用 are|物品颜色|rt11-7
1|1|_ that a mouse?|Is|Are|那是一只老鼠吗？|一只动物用 is|问一问|rt11-8
1|1|_ these your teddy bears?|Are|Is|这些是你的玩具熊吗？|物品是复数|问一问|rt11-9
1|1|_ this your umbrella?|Is|Are|这是你的伞吗？|只问一个用 is|问一问|rt11-10
1|1|I want _ orange.|one|two|我想要一个橙子。|one 后用单数|数一数|rt11-11
1|1|I see _ rabbits.|three|one|我看到三只兔子。|three 后用复数|数一数|rt11-12
1|1|Here are _ puzzles.|two|one|这儿有两盒拼图。|two 后用复数|数一数|rt11-13
1|1|I _ pizzas.|like|likes|我喜欢披萨。|I 后面动词不加 s|日常喜好|rt11-14
1|1|He _ seals.|likes|like|他喜欢海豹。|He 指一个人|日常喜好|rt11-15
1|1|_ you happy?|Are|Is|你开心吗？|you 和 are 搭档|问一问|rt11-16
1|1|_ he hungry?|Is|Are|他饿吗？|he 和 is 搭档|问一问|rt11-17
1|1|These _ my fans.|are|is|这些是我的扇子。|这些是好几件|指一指|rt11-18
1|1|Those _ your toy boats.|are|is|那些是你的玩具船。|那些是好几件|指一指|rt11-19
1|1|I _ a gift.|have|has|我有一份礼物。|说我有时用 have|表达拥有|rt11-0
1|1|She _ a toy car.|has|have|她有一辆玩具车。|她有，动词用 has|表达拥有|rt11-1
1|1|He _ a button.|has|have|他有一颗纽扣。|他有，动词用 has|表达拥有|rt11-2
1|1|We _ two teddy bears.|have|has|我们有两只玩具熊。|我们有，用 have|表达拥有|rt11-3
1|1|You _ three brushes.|have|has|你有三支画笔。|你有，用 have|表达拥有|rt11-4
1|1|My brush _ blue.|is|are|我的画笔是蓝色的。|一个东西用 is|物品颜色|rt11-5
1|1|Your block _ red.|is|am|你的积木是红色的。|一个东西用 is|物品颜色|rt11-6
1|1|The rings _ green.|are|is|这些戒指是绿色的。|好几件用 are|物品颜色|rt11-7
1|1|_ that a bear?|Is|Are|那是一只熊吗？|一只动物用 is|问一问|rt11-8
1|1|_ these your brushes?|Are|Is|这些是你的画笔吗？|物品是复数|问一问|rt11-9
1|1|_ this your belt?|Is|Are|这是你的腰带吗？|只问一个用 is|问一问|rt11-10
1|1|I want _ onion.|one|two|我想要一个洋葱。|one 后用单数|数一数|rt11-11
1|1|I see _ otters.|three|one|我看到三只水獭。|three 后用复数|数一数|rt11-12
1|1|Here are _ towels.|two|one|这儿有两条毛巾。|two 后用复数|数一数|rt11-13
1|1|I _ pineapples.|like|likes|我喜欢菠萝。|I 后面动词不加 s|日常喜好|rt11-14
1|1|He _ birds.|likes|like|他喜欢鸟。|He 指一个人|日常喜好|rt11-15
1|1|_ you hot?|Are|Is|你热吗？|you 和 are 搭档|问一问|rt11-16
1|1|_ he nice?|Is|Are|他友善吗？|he 和 is 搭档|问一问|rt11-17
1|1|These _ my beds.|are|is|这些是我的床。|这些是好几件|指一指|rt11-18
1|1|Those _ your balls.|are|is|那些是你的球。|那些是好几件|指一指|rt11-19
1|1|I _ a picture.|have|has|我有一幅画。|说我有时用 have|表达拥有|rt11-0
1|1|She _ a mouse.|has|have|她有一只老鼠。|她有，动词用 has|表达拥有|rt11-1
1|1|He _ a cup.|has|have|他有一个杯子。|他有，动词用 has|表达拥有|rt11-2
1|1|We _ two tops.|have|has|我们有两个陀螺。|我们有，用 have|表达拥有|rt11-3
1|1|You _ three bananas.|have|has|你有三根香蕉。|你有，用 have|表达拥有|rt11-4
1|1|My pencil case _ blue.|is|are|我的铅笔盒是蓝色的。|一个东西用 is|物品颜色|rt11-5
1|1|Your ball _ red.|is|am|你的球是红色的。|一个东西用 is|物品颜色|rt11-6
1|1|The bowls _ green.|are|is|这些碗是绿色的。|好几件用 are|物品颜色|rt11-7
1|1|_ that a horse?|Is|Are|那是一匹马吗？|一只动物用 is|问一问|rt11-8
1|1|_ these your pencil cases?|Are|Is|这些是你的铅笔盒吗？|物品是复数|问一问|rt11-9
1|1|_ this your sticker?|Is|Are|这是你的贴纸吗？|只问一个用 is|问一问|rt11-10
1|1|I want _ sandwich.|one|two|我想要一个三明治。|one 后用单数|数一数|rt11-11
1|1|I see _ tigers.|three|one|我看到三只老虎。|three 后用复数|数一数|rt11-12
1|1|Here are _ bottles.|two|one|这儿有两个瓶子。|two 后用复数|数一数|rt11-13
1|1|I _ mushrooms.|like|likes|我喜欢蘑菇。|I 后面动词不加 s|日常喜好|rt11-14
1|1|He _ dogs.|likes|like|他喜欢狗。|He 指一个人|日常喜好|rt11-15
1|1|_ you ready?|Are|Is|你准备好了吗？|you 和 are 搭档|问一问|rt11-16
1|1|_ he cold?|Is|Are|他冷吗？|he 和 is 搭档|问一问|rt11-17
1|1|These _ my coins.|are|is|这些是我的硬币。|这些是好几件|指一指|rt11-18
1|1|Those _ your maps.|are|is|那些是你的地图。|那些是好几件|指一指|rt11-19
1|1|I _ a robot.|have|has|我有一个机器人。|说我有时用 have|表达拥有|rt11-0
1|1|She _ a top.|has|have|她有一个陀螺。|她有，动词用 has|表达拥有|rt11-1
1|1|He _ a sticker.|has|have|他有一张贴纸。|他有，动词用 has|表达拥有|rt11-2
1|1|We _ two kites.|have|has|我们有两只风筝。|我们有，用 have|表达拥有|rt11-3
1|1|You _ three melons.|have|has|你有三个甜瓜。|你有，用 have|表达拥有|rt11-4
1|1|My toy car _ blue.|is|are|我的玩具车是蓝色的。|一个东西用 is|物品颜色|rt11-5
1|1|Your card _ red.|is|am|你的卡片是红色的。|一个东西用 is|物品颜色|rt11-6
1|1|The fans _ green.|are|is|这些扇子是绿色的。|好几件用 are|物品颜色|rt11-7
1|1|_ that a tiger?|Is|Are|那是一只老虎吗？|一只动物用 is|问一问|rt11-8
1|1|_ these your toy cars?|Are|Is|这些是你的玩具车吗？|物品是复数|问一问|rt11-9
1|1|_ this your bag?|Is|Are|这是你的包吗？|只问一个用 is|问一问|rt11-10
1|1|I want _ egg.|one|two|我想要一枚鸡蛋。|one 后用单数|数一数|rt11-11
1|1|I see _ snakes.|three|one|我看到三条蛇。|three 后用复数|数一数|rt11-12
1|1|Here are _ blocks.|two|one|这儿有两块积木。|two 后用复数|数一数|rt11-13
1|1|I _ bananas.|like|likes|我喜欢香蕉。|I 后面动词不加 s|日常喜好|rt11-14
1|1|He _ pigs.|likes|like|他喜欢猪。|He 指一个人|日常喜好|rt11-15
1|1|_ you young?|Are|Is|你年轻吗？|you 和 are 搭档|问一问|rt11-16
1|1|_ he sleepy?|Is|Are|他困吗？|he 和 is 搭档|问一问|rt11-17
1|1|These _ my desks.|are|is|这些是我的书桌。|这些是好几件|指一指|rt11-18
1|1|Those _ your brushes.|are|is|那些是你的画笔。|那些是好几件|指一指|rt11-19
1|1|I _ a button.|have|has|我有一颗纽扣。|说我有时用 have|表达拥有|rt11-0
1|1|She _ a ball.|has|have|她有一个球。|她有，动词用 has|表达拥有|rt11-1
1|1|He _ a pen.|has|have|他有一支钢笔。|他有，动词用 has|表达拥有|rt11-2
1|1|We _ two lemons.|have|has|我们有两个柠檬。|我们有，用 have|表达拥有|rt11-3
1|1|You _ three plums.|have|has|你有三个李子。|你有，用 have|表达拥有|rt11-4
1|1|My eraser _ blue.|is|are|我的橡皮是蓝色的。|一个东西用 is|物品颜色|rt11-5
1|1|Your drum _ red.|is|am|你的鼓是红色的。|一个东西用 is|物品颜色|rt11-6
1|1|The socks _ green.|are|is|这些袜子是绿色的。|好几件用 are|物品颜色|rt11-7
1|1|_ that an otter?|Is|Are|那是一只水獭吗？|一只动物用 is|问一问|rt11-8
1|1|_ these your stickers?|Are|Is|这些是你的贴纸吗？|物品是复数|问一问|rt11-9
1|1|_ this your notebook?|Is|Are|这是你的笔记本吗？|只问一个用 is|问一问|rt11-10
1|1|I want _ cucumber.|one|two|我想要一根黄瓜。|one 后用单数|数一数|rt11-11
1|1|Here are _ forks.|two|one|这儿有两把叉子。|two 后用复数|数一数|rt11-13
1|1|I _ pumpkins.|like|likes|我喜欢南瓜。|I 后面动词不加 s|日常喜好|rt11-14
1|1|He _ owls.|likes|like|他喜欢猫头鹰。|He 指一个人|日常喜好|rt11-15
1|1|_ you sleepy?|Are|Is|你困吗？|you 和 are 搭档|问一问|rt11-16
1|1|_ he thirsty?|Is|Are|他渴吗？|he 和 is 搭档|问一问|rt11-17
1|1|These _ my sofas.|are|is|这些是我的沙发。|这些是好几件|指一指|rt11-18
1|1|Those _ your drums.|are|is|那些是你的鼓。|那些是好几件|指一指|rt11-19
1|1|I _ a card.|have|has|我有一张卡片。|说我有时用 have|表达拥有|rt11-0
1|1|She _ a kite.|has|have|她有一只风筝。|她有，动词用 has|表达拥有|rt11-1
1|1|He _ a book.|has|have|他有一本书。|他有，动词用 has|表达拥有|rt11-2
1|1|We _ two balls.|have|has|我们有两个球。|我们有，用 have|表达拥有|rt11-3
1|1|You _ three pencils.|have|has|你有三支铅笔。|你有，用 have|表达拥有|rt11-4
1|1|My puppet _ blue.|is|are|我的手偶是蓝色的。|一个东西用 is|物品颜色|rt11-5
1|1|Your sticker _ red.|is|am|你的贴纸是红色的。|一个东西用 is|物品颜色|rt11-6
1|1|The umbrellas _ green.|are|is|这些伞是绿色的。|好几件用 are|物品颜色|rt11-7
1|1|_ that an owl?|Is|Are|那是一只猫头鹰吗？|一只动物用 is|问一问|rt11-8
1|1|_ these your puzzles?|Are|Is|这些是你的拼图吗？|物品是复数|问一问|rt11-9
1|1|_ this your pencil case?|Is|Are|这是你的铅笔盒吗？|只问一个用 is|问一问|rt11-10
1|1|I want _ apple.|one|two|我想要一个苹果。|one 后用单数|数一数|rt11-11
1|1|I see _ chicks.|three|one|我看到三只小鸡。|three 后用复数|数一数|rt11-12
1|1|Here are _ robots.|two|one|这儿有两个机器人。|two 后用复数|数一数|rt11-13
1|1|I _ onions.|like|likes|我喜欢洋葱。|I 后面动词不加 s|日常喜好|rt11-14
1|1|He _ penguins.|likes|like|他喜欢企鹅。|He 指一个人|日常喜好|rt11-15
1|1|_ you sad?|Are|Is|你伤心吗？|you 和 are 搭档|问一问|rt11-16
1|1|_ he fine?|Is|Are|他好吗？|he 和 is 搭档|问一问|rt11-17
1|1|These _ my bells.|are|is|这些是我的铃铛。|这些是好几件|指一指|rt11-18
1|2|We can _.|skip|skips|我们会跳绳。|can 后用动词原形|说本领|rt12-0
1|2|Can she _?|write|writing|她会写字吗？|can 后用动词原形|说本领|rt12-1
1|2|Can they _?|climb|climbs|他们会爬高吗？|can 后动词不加 s|说本领|rt12-2
1|2|Please _ this word.|read|reads|请读这个词。|请别人做事用原形|听指令|rt12-3
1|2|_ the window!|Close|Closes|关窗！|请别人做事用原形|听指令|rt12-4
1|2|I like _ sticker.|my|I|我喜欢我的贴纸。|说我的，用 my|谁的东西|rt12-5
1|2|Is this _ ring?|your|you|这是你的戒指吗？|说你的，用 your|谁的东西|rt12-6
1|2|Look at _ stamp!|his|he|看他的邮票！|他的要用 his|谁的东西|rt12-7
1|2|This is _ bottle.|her|she|这是她的瓶子。|她的要用 her|谁的东西|rt12-8
1|2|You _ a mouse.|see|sees|你看到一只老鼠。|I 后用原形|动作变化|rt12-9
1|2|She _ two hamsters.|sees|see|她看到两只仓鼠。|she 后用 sees|动作变化|rt12-10
1|2|They _ bananas.|eat|eats|他们吃香蕉。|they 后面用原形|动作变化|rt12-11
1|2|She _ chicken.|likes|like|她喜欢鸡肉。|一个人，动词加 s|日常喜好|rt12-12
1|2|Where _ my picture?|is|are|我的画在哪里？|只问一件用 is|发问|rt12-13
1|2|Where _ your cups?|are|is|你的杯子在哪里？|问好几件用 are|发问|rt12-14
1|2|He has _ pizza.|one|two|他有一张披萨。|one 指一个|认单数|rt12-15
1|2|She has _ pens.|four|one|她有四支钢笔。|four 指四个|认复数|rt12-16
1|2|The turtle _ big.|is|are|这只乌龟很大。|一只动物用 is|外形|rt12-17
1|2|The hamsters _ small.|are|is|这些仓鼠很小。|多只动物用 are|外形|rt12-18
1|2|What color _ these towels?|are|is|这些毛巾是什么颜色的？|these 用 are|发问|rt12-19
1|2|Can they _ songs?|sing|sings|他们会唱歌吗？|can 后动词不加 s|说本领|rt12-2
1|2|Please _ your hand.|raise|raises|请举手。|请别人做事用原形|听指令|rt12-3
1|2|_ a seat!|Take|Takes|入座！|请别人做事用原形|听指令|rt12-4
1|2|I like _ notebook.|my|I|我喜欢我的笔记本。|说我的，用 my|谁的东西|rt12-5
1|2|Is this _ skirt?|your|you|这是你的裙子吗？|说你的，用 your|谁的东西|rt12-6
1|2|Look at _ crayon!|his|he|看他的蜡笔！|他的要用 his|谁的东西|rt12-7
1|2|This is _ drum.|her|she|这是她的鼓。|她的要用 her|谁的东西|rt12-8
1|2|You _ a cow.|see|sees|你看到一头奶牛。|I 后用原形|动作变化|rt12-9
1|2|She _ two seals.|sees|see|她看到两只海豹。|she 后用 sees|动作变化|rt12-10
1|2|They _ melons.|eat|eats|他们吃甜瓜。|they 后面用原形|动作变化|rt12-11
1|2|She _ fish.|likes|like|她喜欢鱼肉。|一个人，动词加 s|日常喜好|rt12-12
1|2|Where _ my pencil case?|is|are|我的铅笔盒在哪里？|只问一件用 is|发问|rt12-13
1|2|Where _ your bottles?|are|is|你的瓶子在哪里？|问好几件用 are|发问|rt12-14
1|2|He has _ pancake.|one|two|他有一张煎饼。|one 指一个|认单数|rt12-15
1|2|She has _ boxes.|four|one|她有四个盒子。|four 指四个|认复数|rt12-16
1|2|The owl _ big.|is|are|这只猫头鹰很大。|一只动物用 is|外形|rt12-17
1|2|The puppies _ small.|are|is|这些小狗很小。|多只动物用 are|外形|rt12-18
1|2|What color _ these erasers?|are|is|这些橡皮是什么颜色的？|these 用 are|发问|rt12-19
1|2|Can she _ magic?|do|doing|她会变魔术吗？|can 后用动词原形|说本领|rt12-1
1|2|Can they _ stories?|write|writes|他们会写故事吗？|can 后动词不加 s|说本领|rt12-2
1|2|_ your nose!|Touch|Touches|摸摸鼻子！|请别人做事用原形|听指令|rt12-4
1|2|I like _ eraser.|my|I|我喜欢我的橡皮。|说我的，用 my|谁的东西|rt12-5
1|2|Is this _ bell?|your|you|这是你的铃铛吗？|说你的，用 your|谁的东西|rt12-6
1|2|Look at _ doll!|his|he|看他的玩偶！|他的要用 his|谁的东西|rt12-7
1|2|This is _ toy boat.|her|she|这是她的玩具船。|她的要用 her|谁的东西|rt12-8
1|2|You _ a parrot.|see|sees|你看到一只鹦鹉。|I 后用原形|动作变化|rt12-9
1|2|She _ two elephants.|sees|see|她看到两头大象。|she 后用 sees|动作变化|rt12-10
1|2|They _ potatoes.|eat|eats|他们吃土豆。|they 后面用原形|动作变化|rt12-11
1|2|She _ chocolate.|likes|like|她喜欢巧克力。|一个人，动词加 s|日常喜好|rt12-12
1|2|Where _ my crayon?|is|are|我的蜡笔在哪里？|只问一件用 is|发问|rt12-13
1|2|Where _ your forks?|are|is|你的叉子在哪里？|问好几件用 are|发问|rt12-14
1|2|He has _ apple.|one|two|他有一个苹果。|one 指一个|认单数|rt12-15
1|2|She has _ puppets.|four|one|她有四个手偶。|four 指四个|认复数|rt12-16
1|2|The bear _ big.|is|are|这只熊很大。|一只动物用 is|外形|rt12-17
1|2|The kangaroos _ small.|are|is|这些袋鼠很小。|多只动物用 are|外形|rt12-18
1|2|What color _ these rulers?|are|is|这些尺子是什么颜色的？|these 用 are|发问|rt12-19
1|2|We can _ tennis.|play|plays|我们会打网球。|can 后用动词原形|说本领|rt12-0
1|2|Can she _ soccer?|play|playing|她会踢足球吗？|can 后用动词原形|说本领|rt12-1
1|2|Please _ the ball.|pass|passes|请传球。|请别人做事用原形|听指令|rt12-3
1|2|_ the apple!|Wash|Washes|洗苹果！|请别人做事用原形|听指令|rt12-4
1|2|I like _ top.|my|I|我喜欢我的陀螺。|说我的，用 my|谁的东西|rt12-5
1|2|Is this _ key?|your|you|这是你的钥匙吗？|说你的，用 your|谁的东西|rt12-6
1|2|Look at _ toy!|his|he|看他的玩具！|他的要用 his|谁的东西|rt12-7
1|2|This is _ button.|her|she|这是她的纽扣。|她的要用 her|谁的东西|rt12-8
1|2|You _ a camel.|see|sees|你看到一头骆驼。|I 后用原形|动作变化|rt12-9
1|2|She _ two turtles.|sees|see|她看到两只乌龟。|she 后用 sees|动作变化|rt12-10
1|2|They _ carrots.|eat|eats|他们吃胡萝卜。|they 后面用原形|动作变化|rt12-11
1|2|She _ beef.|likes|like|她喜欢牛肉。|一个人，动词加 s|日常喜好|rt12-12
1|2|Where _ my glove?|is|are|我的手套在哪里？|只问一件用 is|发问|rt12-13
1|2|Where _ your toy boats?|are|is|你的玩具船在哪里？|问好几件用 are|发问|rt12-14
1|2|He has _ coconut.|one|two|他有一个椰子。|one 指一个|认单数|rt12-15
1|2|She has _ crayons.|four|one|她有四支蜡笔。|four 指四个|认复数|rt12-16
1|2|The fox _ big.|is|are|这只狐狸很大。|一只动物用 is|外形|rt12-17
1|2|The geese _ small.|are|is|这些鹅很小。|多只动物用 are|外形|rt12-18
1|2|What color _ these fans?|are|is|这些扇子是什么颜色的？|these 用 are|发问|rt12-19
1|2|We can _ a bike.|ride|rides|我们会骑自行车。|can 后用动词原形|说本领|rt12-0
1|2|Can they _ English?|speak|speaks|他们会说英语吗？|can 后动词不加 s|说本领|rt12-2
1|2|Please _ a star.|draw|draws|请画星星。|请别人做事用原形|听指令|rt12-3
1|2|_ a star!|Draw|Draws|画星星！|请别人做事用原形|听指令|rt12-4
1|2|I like _ book.|my|I|我喜欢我的书。|说我的，用 my|谁的东西|rt12-5
1|2|Is this _ scarf?|your|you|这是你的围巾吗？|说你的，用 your|谁的东西|rt12-6
1|2|Look at _ toy train!|his|he|看他的玩具火车！|他的要用 his|谁的东西|rt12-7
1|2|This is _ cup.|her|she|这是她的杯子。|她的要用 her|谁的东西|rt12-8
1|2|You _ a bear.|see|sees|你看到一只熊。|I 后用原形|动作变化|rt12-9
1|2|She _ two chicks.|sees|see|她看到两只小鸡。|she 后用 sees|动作变化|rt12-10
1|2|They _ hot dogs.|eat|eats|他们吃热狗。|they 后面用原形|动作变化|rt12-11
1|2|She _ ice cream.|likes|like|她喜欢冰淇淋。|一个人，动词加 s|日常喜好|rt12-12
1|2|Where _ my belt?|is|are|我的腰带在哪里？|只问一件用 is|发问|rt12-13
1|2|Where _ your toys?|are|is|你的玩具在哪里？|问好几件用 are|发问|rt12-14
1|2|He has _ hot dog.|one|two|他有一个热狗。|one 指一个|认单数|rt12-15
1|2|She has _ maps.|four|one|她有四张地图。|four 指四个|认复数|rt12-16
1|2|The wolf _ big.|is|are|这匹狼很大。|一只动物用 is|外形|rt12-17
1|2|The otters _ small.|are|is|这些水獭很小。|多只动物用 are|外形|rt12-18
1|2|What color _ these pens?|are|is|这些钢笔是什么颜色的？|these 用 are|发问|rt12-19
1|2|Please _ a seat.|take|takes|请入座。|请别人做事用原形|听指令|rt12-3
1|2|_ this word!|Read|Reads|读这个词！|请别人做事用原形|听指令|rt12-4
1|2|I like _ toy boat.|my|I|我喜欢我的玩具船。|说我的，用 my|谁的东西|rt12-5
1|2|Is this _ button?|your|you|这是你的纽扣吗？|说你的，用 your|谁的东西|rt12-6
1|2|Look at _ bag!|his|he|看他的包！|他的要用 his|谁的东西|rt12-7
1|2|This is _ teddy bear.|her|she|这是她的玩具熊。|她的要用 her|谁的东西|rt12-8
1|2|You _ a hen.|see|sees|你看到一只母鸡。|I 后用原形|动作变化|rt12-9
1|2|She _ two mice.|sees|see|她看到两只老鼠。|she 后用 sees|动作变化|rt12-10
1|2|They _ coconuts.|eat|eats|他们吃椰子。|they 后面用原形|动作变化|rt12-11
1|2|She _ bread.|likes|like|她喜欢面包。|一个人，动词加 s|日常喜好|rt12-12
1|2|Where _ my box?|is|are|我的盒子在哪里？|只问一件用 is|发问|rt12-13
1|2|Where _ your balloons?|are|is|你的气球在哪里？|问好几件用 are|发问|rt12-14
1|2|He has _ pumpkin.|one|two|他有一个南瓜。|one 指一个|认单数|rt12-15
1|2|She has _ drums.|four|one|她有四面鼓。|four 指四个|认复数|rt12-16
1|2|The cow _ big.|is|are|这头奶牛很大。|一只动物用 is|外形|rt12-17
1|2|The horses _ small.|are|is|这些马很小。|多只动物用 are|外形|rt12-18
1|2|What color _ these cups?|are|is|这些杯子是什么颜色的？|these 用 are|发问|rt12-19
1|2|We can _ rice.|cook|cooks|我们会煮饭。|can 后用动词原形|说本领|rt12-0
1|2|Can she _ cats?|draw|drawing|她会画猫吗？|can 后用动词原形|说本领|rt12-1
1|2|Can they _ rice?|cook|cooks|他们会煮饭吗？|can 后动词不加 s|说本领|rt12-2
1|2|Please _ the apple.|wash|washes|请洗苹果。|请别人做事用原形|听指令|rt12-3
1|2|_ me your book!|Show|Shows|给我看看你的书！|请别人做事用原形|听指令|rt12-4
1|2|I like _ kite.|my|I|我喜欢我的风筝。|说我的，用 my|谁的东西|rt12-5
1|2|Is this _ plate?|your|you|这是你的盘子吗？|说你的，用 your|谁的东西|rt12-6
1|2|Look at _ pencil!|his|he|看他的铅笔！|他的要用 his|谁的东西|rt12-7
1|2|This is _ ball.|her|she|这是她的球。|她的要用 her|谁的东西|rt12-8
1|2|You _ a penguin.|see|sees|你看到一只企鹅。|I 后用原形|动作变化|rt12-9
1|2|She _ two pandas.|sees|see|她看到两只熊猫。|she 后用 sees|动作变化|rt12-10
1|2|They _ cherries.|eat|eats|他们吃樱桃。|they 后面用原形|动作变化|rt12-11
1|2|She _ pork.|likes|like|她喜欢猪肉。|一个人，动词加 s|日常喜好|rt12-12
1|2|Where _ my skirt?|is|are|我的裙子在哪里？|只问一件用 is|发问|rt12-13
1|2|Where _ your fans?|are|is|你的扇子在哪里？|问好几件用 are|发问|rt12-14
1|2|He has _ potato.|one|two|他有一个土豆。|one 指一个|认单数|rt12-15
1|2|She has _ pictures.|four|one|她有四幅画。|four 指四个|认复数|rt12-16
1|2|The cat _ big.|is|are|这只猫很大。|一只动物用 is|外形|rt12-17
1|2|The elephants _ small.|are|is|这些大象很小。|多只动物用 are|外形|rt12-18
1|2|What color _ these forks?|are|is|这些叉子是什么颜色的？|these 用 are|发问|rt12-19
1|2|Can she _ rice?|cook|cooking|她会煮饭吗？|can 后用动词原形|说本领|rt12-1
1|2|Please _ the window.|close|closes|请关窗。|请别人做事用原形|听指令|rt12-3
1|2|_ up!|Stand|Stands|起立！|请别人做事用原形|听指令|rt12-4
1|2|I like _ toy train.|my|I|我喜欢我的玩具火车。|说我的，用 my|谁的东西|rt12-5
1|2|Is this _ boot?|your|you|这是你的靴子吗？|说你的，用 your|谁的东西|rt12-6
1|2|Look at _ brush!|his|he|看他的画笔！|他的要用 his|谁的东西|rt12-7
1|2|This is _ towel.|her|she|这是她的毛巾。|她的要用 her|谁的东西|rt12-8
1|2|You _ a frog.|see|sees|你看到一只青蛙。|I 后用原形|动作变化|rt12-9
1|2|She _ two otters.|sees|see|她看到两只水獭。|she 后用 sees|动作变化|rt12-10
1|2|They _ hamburgers.|eat|eats|他们吃汉堡。|they 后面用原形|动作变化|rt12-11
1|2|She _ soup.|likes|like|她喜欢汤。|一个人，动词加 s|日常喜好|rt12-12
1|2|Where _ my stamp?|is|are|我的邮票在哪里？|只问一件用 is|发问|rt12-13
1|2|Where _ your balls?|are|is|你的球在哪里？|问好几件用 are|发问|rt12-14
1|2|He has _ lemon.|one|two|他有一个柠檬。|one 指一个|认单数|rt12-15
1|2|She has _ stamps.|four|one|她有四枚邮票。|four 指四个|认复数|rt12-16
1|2|The hamster _ big.|is|are|这只仓鼠很大。|一只动物用 is|外形|rt12-17
1|2|The goats _ small.|are|is|这些山羊很小。|多只动物用 are|外形|rt12-18
1|2|What color _ these plates?|are|is|这些盘子是什么颜色的？|these 用 are|发问|rt12-19
1|2|We can _ a kite.|fly|flies|我们会放风筝。|can 后用动词原形|说本领|rt12-0
1|2|Can she _ stories?|write|writing|她会写故事吗？|can 后用动词原形|说本领|rt12-1
1|2|Can they _ the piano?|play|plays|他们会弹钢琴吗？|can 后动词不加 s|说本领|rt12-2
1|2|_ to me!|Listen|Listens|听我说！|请别人做事用原形|听指令|rt12-4
1|2|I like _ pencil.|my|I|我喜欢我的铅笔。|说我的，用 my|谁的东西|rt12-5
1|2|Is this _ bottle?|your|you|这是你的瓶子吗？|说你的，用 your|谁的东西|rt12-6
1|2|Look at _ notebook!|his|he|看他的笔记本！|他的要用 his|谁的东西|rt12-7
1|2|This is _ top.|her|she|这是她的陀螺。|她的要用 her|谁的东西|rt12-8
1|2|You _ a wolf.|see|sees|你看到一匹狼。|I 后用原形|动作变化|rt12-9
1|2|She _ two camels.|sees|see|她看到两头骆驼。|she 后用 sees|动作变化|rt12-10
1|2|They _ pineapples.|eat|eats|他们吃菠萝。|they 后面用原形|动作变化|rt12-11
1|2|She _ cheese.|likes|like|她喜欢奶酪。|一个人，动词加 s|日常喜好|rt12-12
1|2|Where _ my boot?|is|are|我的靴子在哪里？|只问一件用 is|发问|rt12-13
1|2|Where _ your watches?|are|is|你的手表在哪里？|问好几件用 are|发问|rt12-14
1|2|He has _ cherry.|one|two|他有一颗樱桃。|one 指一个|认单数|rt12-15
1|2|She has _ stickers.|four|one|她有四张贴纸。|four 指四个|认复数|rt12-16
1|2|The rabbit _ big.|is|are|这只兔子很大。|一只动物用 is|外形|rt12-17
1|2|The foxes _ small.|are|is|这些狐狸很小。|多只动物用 are|外形|rt12-18
1|2|What color _ these stamps?|are|is|这些邮票是什么颜色的？|these 用 are|发问|rt12-19
1|2|Can she _ tennis?|play|playing|她会打网球吗？|can 后用动词原形|说本领|rt12-1
1|2|Can they _ maps?|read|reads|他们会看地图吗？|can 后动词不加 s|说本领|rt12-2
1|2|Please _ the door.|open|opens|请开门。|请别人做事用原形|听指令|rt12-3
1|2|_ your hand!|Raise|Raises|举手！|请别人做事用原形|听指令|rt12-4
1|2|I like _ block.|my|I|我喜欢我的积木。|说我的，用 my|谁的东西|rt12-5
1|2|Is this _ fork?|your|you|这是你的叉子吗？|说你的，用 your|谁的东西|rt12-6
1|2|Look at _ toy car!|his|he|看他的玩具车！|他的要用 his|谁的东西|rt12-7
1|2|This is _ coin.|her|she|这是她的硬币。|她的要用 her|谁的东西|rt12-8
1|2|You _ a monkey.|see|sees|你看到一只猴子。|I 后用原形|动作变化|rt12-9
1|2|She _ two giraffes.|sees|see|她看到两只长颈鹿。|she 后用 sees|动作变化|rt12-10
1|2|They _ pancakes.|eat|eats|他们吃煎饼。|they 后面用原形|动作变化|rt12-11
1|2|She _ meat.|likes|like|她喜欢肉。|一个人，动词加 s|日常喜好|rt12-12
1|2|Where _ my hat?|is|are|我的帽子在哪里？|只问一件用 is|发问|rt12-13
1|2|Where _ your teddy bears?|are|is|你的玩具熊在哪里？|问好几件用 are|发问|rt12-14
1|2|He has _ carrot.|one|two|他有一根胡萝卜。|one 指一个|认单数|rt12-15
1|2|She has _ brushes.|four|one|她有四支画笔。|four 指四个|认复数|rt12-16
1|2|The kitten _ big.|is|are|这只小猫很大。|一只动物用 is|外形|rt12-17
1|2|The penguins _ small.|are|is|这些企鹅很小。|多只动物用 are|外形|rt12-18
1|2|What color _ these notebooks?|are|is|这些笔记本是什么颜色的？|these 用 are|发问|rt12-19
1|2|Can she _ English?|speak|speaking|她会说英语吗？|can 后用动词原形|说本领|rt12-1
1|2|Please _ your hands.|clap|claps|请拍手。|请别人做事用原形|听指令|rt12-3
1|2|I like _ crayon.|my|I|我喜欢我的蜡笔。|说我的，用 my|谁的东西|rt12-5
1|2|Is this _ shoe box?|your|you|这是你的鞋盒吗？|说你的，用 your|谁的东西|rt12-6
1|2|Look at _ drum!|his|he|看他的鼓！|他的要用 his|谁的东西|rt12-7
1|2|This is _ key.|her|she|这是她的钥匙。|她的要用 her|谁的东西|rt12-8
1|2|You _ an owl.|see|sees|你看到一只猫头鹰。|I 后用原形|动作变化|rt12-9
1|2|She _ two birds.|sees|see|她看到两只鸟。|she 后用 sees|动作变化|rt12-10
1|2|They _ apples.|eat|eats|他们吃苹果。|they 后面用原形|动作变化|rt12-11
1|2|She _ corn.|likes|like|她喜欢玉米。|一个人，动词加 s|日常喜好|rt12-12
1|2|Where _ my sweater?|is|are|我的毛衣在哪里？|只问一件用 is|发问|rt12-13
1|2|Where _ your towels?|are|is|你的毛巾在哪里？|问好几件用 are|发问|rt12-14
1|2|He has _ pineapple.|one|two|他有一个菠萝。|one 指一个|认单数|rt12-15
1|2|She has _ erasers.|four|one|她有四块橡皮。|four 指四个|认复数|rt12-16
1|2|The horse _ big.|is|are|这匹马很大。|一只动物用 is|外形|rt12-17
1|2|The frogs _ small.|are|is|这些青蛙很小。|多只动物用 are|外形|rt12-18
1|2|What color _ these crayons?|are|is|这些蜡笔是什么颜色的？|these 用 are|发问|rt12-19
1|2|We can _ chess.|play|plays|我们会下国际象棋。|can 后用动词原形|说本领|rt12-0
1|2|_ the door!|Open|Opens|开门！|请别人做事用原形|听指令|rt12-4
1|2|I like _ toy car.|my|I|我喜欢我的玩具车。|说我的，用 my|谁的东西|rt12-5
1|2|Is this _ shirt?|your|you|这是你的衬衣吗？|说你的，用 your|谁的东西|rt12-6
1|2|Look at _ box!|his|he|看他的盒子！|他的要用 his|谁的东西|rt12-7
1|2|This is _ toy car.|her|she|这是她的玩具车。|她的要用 her|谁的东西|rt12-8
1|2|You _ a pig.|see|sees|你看到一头猪。|I 后用原形|动作变化|rt12-9
1|2|She _ two zebras.|sees|see|她看到两匹斑马。|she 后用 sees|动作变化|rt12-10
1|2|They _ lemons.|eat|eats|他们吃柠檬。|they 后面用原形|动作变化|rt12-11
1|2|She _ salad.|likes|like|她喜欢沙拉。|一个人，动词加 s|日常喜好|rt12-12
1|2|Where _ my coat?|is|are|我的大衣在哪里？|只问一件用 is|发问|rt12-13
1|2|Where _ your drums?|are|is|你的鼓在哪里？|问好几件用 are|发问|rt12-14
1|2|He has _ kiwi.|one|two|他有一个猕猴桃。|one 指一个|认单数|rt12-15
1|2|She has _ robots.|four|one|她有四个机器人。|four 指四个|认复数|rt12-16
1|2|The lion _ big.|is|are|这头狮子很大。|一只动物用 is|外形|rt12-17
1|2|The seals _ small.|are|is|这些海豹很小。|多只动物用 are|外形|rt12-18
1|2|What color _ these cameras?|are|is|这些相机是什么颜色的？|these 用 are|发问|rt12-19
1|2|We can _ the drums.|play|plays|我们会打鼓。|can 后用动词原形|说本领|rt12-0
1|2|Can she _ chess?|play|playing|她会下国际象棋吗？|can 后用动词原形|说本领|rt12-1
1|2|Can they _ soccer?|play|plays|他们会踢足球吗？|can 后动词不加 s|说本领|rt12-2
1|2|Please _ me your book.|show|shows|请给我看看你的书。|请别人做事用原形|听指令|rt12-3
1|2|_ here!|Come|Comes|过来！|请别人做事用原形|听指令|rt12-4
1|2|I like _ ball.|my|I|我喜欢我的球。|说我的，用 my|谁的东西|rt12-5
1|2|Look at _ ball!|his|he|看他的球！|他的要用 his|谁的东西|rt12-7
1|2|This is _ puppet.|her|she|这是她的手偶。|她的要用 her|谁的东西|rt12-8
1|2|You _ an otter.|see|sees|你看到一只水獭。|I 后用原形|动作变化|rt12-9
1|2|She _ two wolves.|sees|see|她看到两匹狼。|she 后用 sees|动作变化|rt12-10
1|2|They _ eggs.|eat|eats|他们吃鸡蛋。|they 后面用原形|动作变化|rt12-11
1|2|She _ butter.|likes|like|她喜欢黄油。|一个人，动词加 s|日常喜好|rt12-12
1|2|Where _ my sock?|is|are|我的袜子在哪里？|只问一件用 is|发问|rt12-13
1|2|Where _ your toy cars?|are|is|你的玩具车在哪里？|问好几件用 are|发问|rt12-14
1|2|He has _ pie.|one|two|他有一个馅饼。|one 指一个|认单数|rt12-15
1|2|She has _ toys.|four|one|她有四件玩具。|four 指四个|认复数|rt12-16
1|2|The otter _ big.|is|are|这只水獭很大。|一只动物用 is|外形|rt12-17
1|2|The chicks _ small.|are|is|这些小鸡很小。|多只动物用 are|外形|rt12-18
1|2|What color _ these bottles?|are|is|这些瓶子是什么颜色的？|these 用 are|发问|rt12-19
1|2|Can she _ a kite?|fly|flying|她会放风筝吗？|can 后用动词原形|说本领|rt12-1
1|2|Please _ your nose.|touch|touches|请摸摸鼻子。|请别人做事用原形|听指令|rt12-3
1|2|_ the ball!|Pass|Passes|传球！|请别人做事用原形|听指令|rt12-4
1|2|I like _ doll.|my|I|我喜欢我的玩偶。|说我的，用 my|谁的东西|rt12-5
1|2|Is this _ coin?|your|you|这是你的硬币吗？|说你的，用 your|谁的东西|rt12-6
1|2|Look at _ ruler!|his|he|看他的尺子！|他的要用 his|谁的东西|rt12-7
1|2|This is _ toy train.|her|she|这是她的玩具火车。|她的要用 her|谁的东西|rt12-8
1|2|You _ a kitten.|see|sees|你看到一只小猫。|I 后用原形|动作变化|rt12-9
1|2|She _ two kittens.|sees|see|她看到两只小猫。|she 后用 sees|动作变化|rt12-10
1|2|They _ pumpkins.|eat|eats|他们吃南瓜。|they 后面用原形|动作变化|rt12-11
1|2|She _ milk.|likes|like|她喜欢牛奶。|一个人，动词加 s|日常喜好|rt12-12
1|2|Where _ my bag?|is|are|我的包在哪里？|只问一件用 is|发问|rt12-13
1|2|Where _ your gifts?|are|is|你的礼物在哪里？|问好几件用 are|发问|rt12-14
1|2|He has _ egg.|one|two|他有一枚鸡蛋。|one 指一个|认单数|rt12-15
1|2|She has _ teddy bears.|four|one|她有四只玩具熊。|four 指四个|认复数|rt12-16
1|2|The puppy _ big.|is|are|这只小狗很大。|一只动物用 is|外形|rt12-17
1|2|The pandas _ small.|are|is|这些熊猫很小。|多只动物用 are|外形|rt12-18
1|2|What color _ these pictures?|are|is|这些画是什么颜色的？|these 用 are|发问|rt12-19
1|2|We can _ the piano.|play|plays|我们会弹钢琴。|can 后用动词原形|说本领|rt12-0
1|2|Can they _ magic?|do|does|他们会变魔术吗？|can 后动词不加 s|说本领|rt12-2
1|2|_ down!|Sit|Sits|坐下！|请别人做事用原形|听指令|rt12-4
1|2|I like _ bag.|my|I|我喜欢我的包。|说我的，用 my|谁的东西|rt12-5
1|2|Look at _ pen!|his|he|看他的钢笔！|他的要用 his|谁的东西|rt12-7
1|2|This is _ toy.|her|she|这是她的玩具。|她的要用 her|谁的东西|rt12-8
1|2|You _ an elephant.|see|sees|你看到一头大象。|I 后用原形|动作变化|rt12-9
1|2|She _ two foxes.|sees|see|她看到两只狐狸。|she 后用 sees|动作变化|rt12-10
1|2|They _ cookies.|eat|eats|他们吃饼干。|they 后面用原形|动作变化|rt12-11
1|2|She _ water.|likes|like|她喜欢水。|一个人，动词加 s|日常喜好|rt12-12
1|2|Where _ my ruler?|is|are|我的尺子在哪里？|只问一件用 is|发问|rt12-13
1|2|Where _ your bowls?|are|is|你的碗在哪里？|问好几件用 are|发问|rt12-14
1|2|He has _ cucumber.|one|two|他有一根黄瓜。|one 指一个|认单数|rt12-15
1|2|She has _ blocks.|four|one|她有四块积木。|four 指四个|认复数|rt12-16
1|2|The mouse _ big.|is|are|这只老鼠很大。|一只动物用 is|外形|rt12-17
1|2|The camels _ small.|are|is|这些骆驼很小。|多只动物用 are|外形|rt12-18
1|2|What color _ these keys?|are|is|这些钥匙是什么颜色的？|these 用 are|发问|rt12-19
1|2|We can _ English.|speak|speaks|我们会说英语。|can 后用动词原形|说本领|rt12-0
2|0|Here is _ otter.|one|three|这里有一只水獭。|one 后用单数|名词复数|rt20-0
2|0|I can see _ parrot.|one|two|我能看到一只鹦鹉。|one 后用单数|名词复数|rt20-1
2|0|I want _ pumpkins.|two|one|我想要两个南瓜。|two 后用复数|名词复数|rt20-2
2|0|We need _ balls.|three|one|我们需要三个球。|three 后用复数|名词复数|rt20-3
2|0|I count _ bowls.|five|one|我数到五个碗。|five 后用复数|名词复数|rt20-4
2|0|My dad _ beef.|likes|like|我爸爸喜欢牛肉。|爸爸一个人，动词加 s|日常喜好|rt20-5
2|0|My sister _ watermelons.|loves|love|我妹妹很喜欢西瓜。|妹妹一个人，动词加 s|日常喜好|rt20-7
2|0|We _ corn.|want|wants|我们想要玉米。|we 后面用动词原形|日常喜好|rt20-8
2|0|She _ some meat.|wants|want|她想要一些肉。|she 后面动词加 s|日常喜好|rt20-9
2|0|_ is your top.|This|These|这是你的陀螺。|一件用 This|指一指|rt20-10
2|0|_ are my windows.|Those|That|那些是我的窗。|好几件用 Those|指一指|rt20-11
2|0|_ are fresh cucumbers.|These|This|这些是新鲜的黄瓜。|are 前选复数|指一指|rt20-12
2|0|_ is a ferry.|That|Those|那是一艘渡船。|is 前面选单数|指一指|rt20-13
2|0|This _ my dad.|is|are|这是我的爸爸。|只介绍一个人用 is|介绍家人|rt20-14
2|0|My aunt is _ singer.|a|an|我的阿姨是一名歌手。|听职业开头的音|介绍职业|rt20-15
2|0|My uncle _ a pilot.|is|are|我的叔叔是一名飞行员。|一个人搭配 is|介绍职业|rt20-16
2|0|Two pigs _ there.|are|is|两头猪在那里。|多只动物用 are|表示位置|rt20-17
2|0|My teacher _ a map.|has|have|我的老师有一张地图。|老师是一个人|表达拥有|rt20-18
2|0|They _ new hats.|have|has|他们有新帽子。|他们有，用 have|表达拥有|rt20-19
2|0|Here is _ horse.|one|three|这里有一匹马。|one 后用单数|名词复数|rt20-0
2|0|I can see _ wolf.|one|two|我能看到一匹狼。|one 后用单数|名词复数|rt20-1
2|0|I want _ cherries.|two|one|我想要两颗樱桃。|two 后用复数|名词复数|rt20-2
2|0|We need _ books.|three|one|我们需要三本书。|three 后用复数|名词复数|rt20-3
2|0|I count _ chairs.|five|one|我数到五把椅子。|five 后用复数|名词复数|rt20-4
2|0|My dad _ rice.|likes|like|我爸爸喜欢米饭。|爸爸一个人，动词加 s|日常喜好|rt20-5
2|0|My sister _ pineapples.|loves|love|我妹妹很喜欢菠萝。|妹妹一个人，动词加 s|日常喜好|rt20-7
2|0|We _ butter.|want|wants|我们想要黄油。|we 后面用动词原形|日常喜好|rt20-8
2|0|She _ some ice cream.|wants|want|她想要一些冰淇淋。|she 后面动词加 s|日常喜好|rt20-9
2|0|_ is your crayon.|This|These|这是你的蜡笔。|一件用 This|指一指|rt20-10
2|0|_ are my mirrors.|Those|That|那些是我的镜子。|好几件用 Those|指一指|rt20-11
2|0|_ are fresh pineapples.|These|This|这些是新鲜的菠萝。|are 前选复数|指一指|rt20-12
2|0|_ is a bike.|That|Those|那是一辆自行车。|is 前面选单数|指一指|rt20-13
2|0|This _ my mom.|is|are|这是我的妈妈。|只介绍一个人用 is|介绍家人|rt20-14
2|0|My aunt is _ vet.|a|an|我的阿姨是一名兽医。|听职业开头的音|介绍职业|rt20-15
2|0|My uncle _ an actor.|is|are|我的叔叔是一名演员。|一个人搭配 is|介绍职业|rt20-16
2|0|Two dogs _ there.|are|is|两只狗在那里。|多只动物用 are|表示位置|rt20-17
2|0|My teacher _ a ruler.|has|have|我的老师有一把尺子。|老师是一个人|表达拥有|rt20-18
2|0|They _ new gloves.|have|has|他们有新手套。|他们有，用 have|表达拥有|rt20-19
2|0|Here is _ kitten.|one|three|这里有一只小猫。|one 后用单数|名词复数|rt20-0
2|0|I can see _ bear.|one|two|我能看到一只熊。|one 后用单数|名词复数|rt20-1
2|0|I want _ cucumbers.|two|one|我想要两根黄瓜。|two 后用复数|名词复数|rt20-2
2|0|We need _ pencil cases.|three|one|我们需要三个铅笔盒。|three 后用复数|名词复数|rt20-3
2|0|I count _ rings.|five|one|我数到五枚戒指。|five 后用复数|名词复数|rt20-4
2|0|My dad _ yogurt.|likes|like|我爸爸喜欢酸奶。|爸爸一个人，动词加 s|日常喜好|rt20-5
2|0|My sister _ mushrooms.|loves|love|我妹妹很喜欢蘑菇。|妹妹一个人，动词加 s|日常喜好|rt20-7
2|0|We _ pork.|want|wants|我们想要猪肉。|we 后面用动词原形|日常喜好|rt20-8
2|0|She _ some honey.|wants|want|她想要一些蜂蜜。|she 后面动词加 s|日常喜好|rt20-9
2|0|_ is your ruler.|This|These|这是你的尺子。|一件用 This|指一指|rt20-10
2|0|_ are my beds.|Those|That|那些是我的床。|好几件用 Those|指一指|rt20-11
2|0|_ are fresh kiwis.|These|This|这些是新鲜的猕猴桃。|are 前选复数|指一指|rt20-12
2|0|_ is a motorcycle.|That|Those|那是一辆摩托车。|is 前面选单数|指一指|rt20-13
2|0|This _ my aunt.|is|are|这是我的阿姨。|只介绍一个人用 is|介绍家人|rt20-14
2|0|My aunt is _ writer.|a|an|我的阿姨是一名作家。|听职业开头的音|介绍职业|rt20-15
2|0|My uncle _ a driver.|is|are|我的叔叔是一名司机。|一个人搭配 is|介绍职业|rt20-16
2|0|Two seals _ there.|are|is|两只海豹在那里。|多只动物用 are|表示位置|rt20-17
2|0|My teacher _ a watch.|has|have|我的老师有一块手表。|老师是一个人|表达拥有|rt20-18
2|0|They _ new socks.|have|has|他们有新袜子。|他们有，用 have|表达拥有|rt20-19
2|0|Here is _ snake.|one|three|这里有一条蛇。|one 后用单数|名词复数|rt20-0
2|0|I can see _ camel.|one|two|我能看到一头骆驼。|one 后用单数|名词复数|rt20-1
2|0|I want _ coconuts.|two|one|我想要两个椰子。|two 后用复数|名词复数|rt20-2
2|0|We need _ robots.|three|one|我们需要三个机器人。|three 后用复数|名词复数|rt20-3
2|0|I count _ watches.|five|one|我数到五块手表。|five 后用复数|名词复数|rt20-4
2|0|My dad _ fish.|likes|like|我爸爸喜欢鱼肉。|爸爸一个人，动词加 s|日常喜好|rt20-5
2|0|They _ pigs.|love|loves|他们很喜欢猪。|他们是好几个人|日常喜好|rt20-6
2|0|My sister _ apples.|loves|love|我妹妹很喜欢苹果。|妹妹一个人，动词加 s|日常喜好|rt20-7
2|0|We _ bread.|want|wants|我们想要面包。|we 后面用动词原形|日常喜好|rt20-8
2|0|She _ some juice.|wants|want|她想要一些果汁。|she 后面动词加 s|日常喜好|rt20-9
2|0|_ is your puppet.|This|These|这是你的手偶。|一件用 This|指一指|rt20-10
2|0|_ are my plates.|Those|That|那些是我的盘子。|好几件用 Those|指一指|rt20-11
2|0|_ are fresh eggs.|These|This|这些是新鲜的鸡蛋。|are 前选复数|指一指|rt20-12
2|0|_ is a bus.|That|Those|那是一辆公交车。|is 前面选单数|指一指|rt20-13
2|0|This _ my little sister.|is|are|这是我的妹妹。|只介绍一个人用 is|介绍家人|rt20-14
2|0|My aunt is _ worker.|a|an|我的阿姨是一名工人。|听职业开头的音|介绍职业|rt20-15
2|0|My uncle _ a dentist.|is|are|我的叔叔是一名牙医。|一个人搭配 is|介绍职业|rt20-16
2|0|Two lions _ there.|are|is|两头狮子在那里。|多只动物用 are|表示位置|rt20-17
2|0|My teacher _ an eraser.|has|have|我的老师有一块橡皮。|老师是一个人|表达拥有|rt20-18
2|0|They _ new sofas.|have|has|他们有新沙发。|他们有，用 have|表达拥有|rt20-19
2|0|Here is _ owl.|one|three|这里有一只猫头鹰。|one 后用单数|名词复数|rt20-0
2|0|I can see _ cow.|one|two|我能看到一头奶牛。|one 后用单数|名词复数|rt20-1
2|0|I want _ plums.|two|one|我想要两个李子。|two 后用复数|名词复数|rt20-2
2|0|We need _ blocks.|three|one|我们需要三块积木。|three 后用复数|名词复数|rt20-3
2|0|I count _ tables.|five|one|我数到五张桌子。|five 后用复数|名词复数|rt20-4
2|0|My dad _ corn.|likes|like|我爸爸喜欢玉米。|爸爸一个人，动词加 s|日常喜好|rt20-5
2|0|My sister _ hot dogs.|loves|love|我妹妹很喜欢热狗。|妹妹一个人，动词加 s|日常喜好|rt20-7
2|0|We _ water.|want|wants|我们想要水。|we 后面用动词原形|日常喜好|rt20-8
2|0|She _ some corn.|wants|want|她想要一些玉米。|she 后面动词加 s|日常喜好|rt20-9
2|0|_ is your doll.|This|These|这是你的玩偶。|一件用 This|指一指|rt20-10
2|0|_ are my radios.|Those|That|那些是我的收音机。|好几件用 Those|指一指|rt20-11
2|0|_ are fresh pumpkins.|These|This|这些是新鲜的南瓜。|are 前选复数|指一指|rt20-12
2|0|_ is a plane.|That|Those|那是一架飞机。|is 前面选单数|指一指|rt20-13
2|0|This _ my best friend.|is|are|这是我的好朋友。|只介绍一个人用 is|介绍家人|rt20-14
2|0|My aunt is _ swimmer.|a|an|我的阿姨是一名游泳运动员。|听职业开头的音|介绍职业|rt20-15
2|0|My uncle _ a dancer.|is|are|我的叔叔是一名舞者。|一个人搭配 is|介绍职业|rt20-16
2|0|Two camels _ there.|are|is|两头骆驼在那里。|多只动物用 are|表示位置|rt20-17
2|0|My teacher _ a fan.|has|have|我的老师有一把扇子。|老师是一个人|表达拥有|rt20-18
2|0|They _ new skirts.|have|has|他们有新裙子。|他们有，用 have|表达拥有|rt20-19
2|0|Here is _ parrot.|one|three|这里有一只鹦鹉。|one 后用单数|名词复数|rt20-0
2|0|I can see _ tiger.|one|two|我能看到一只老虎。|one 后用单数|名词复数|rt20-1
2|0|I want _ peaches.|two|one|我想要两个桃子。|two 后用复数|名词复数|rt20-2
2|0|We need _ puzzles.|three|one|我们需要三盒拼图。|three 后用复数|名词复数|rt20-3
2|0|I count _ windows.|five|one|我数到五扇窗。|five 后用复数|名词复数|rt20-4
2|0|My dad _ butter.|likes|like|我爸爸喜欢黄油。|爸爸一个人，动词加 s|日常喜好|rt20-5
2|0|They _ bears.|love|loves|他们很喜欢熊。|他们是好几个人|日常喜好|rt20-6
2|0|My sister _ sandwiches.|loves|love|我妹妹很喜欢三明治。|妹妹一个人，动词加 s|日常喜好|rt20-7
2|0|We _ milk.|want|wants|我们想要牛奶。|we 后面用动词原形|日常喜好|rt20-8
2|0|She _ some soup.|wants|want|她想要一些汤。|she 后面动词加 s|日常喜好|rt20-9
2|0|_ is your ball.|This|These|这是你的球。|一件用 This|指一指|rt20-10
2|0|_ are my coins.|Those|That|那些是我的硬币。|好几件用 Those|指一指|rt20-11
2|0|_ are fresh mushrooms.|These|This|这些是新鲜的蘑菇。|are 前选复数|指一指|rt20-12
2|0|_ is a scooter.|That|Those|那是一辆滑板车。|is 前面选单数|指一指|rt20-13
2|0|This _ my classmate.|is|are|这是我的同学。|只介绍一个人用 is|介绍家人|rt20-14
2|0|My aunt is _ pilot.|a|an|我的阿姨是一名飞行员。|听职业开头的音|介绍职业|rt20-15
2|0|My uncle _ a nurse.|is|are|我的叔叔是一名护士。|一个人搭配 is|介绍职业|rt20-16
2|0|Two otters _ there.|are|is|两只水獭在那里。|多只动物用 are|表示位置|rt20-17
2|0|My teacher _ a pencil case.|has|have|我的老师有一个铅笔盒。|老师是一个人|表达拥有|rt20-18
2|0|They _ new computers.|have|has|他们有新电脑。|他们有，用 have|表达拥有|rt20-19
2|0|Here is _ panda.|one|three|这里有一只熊猫。|one 后用单数|名词复数|rt20-0
2|0|I can see _ otter.|one|two|我能看到一只水獭。|one 后用单数|名词复数|rt20-1
2|0|I want _ mushrooms.|two|one|我想要两个蘑菇。|two 后用复数|名词复数|rt20-2
2|0|We need _ rulers.|three|one|我们需要三把尺子。|three 后用复数|名词复数|rt20-3
2|0|I count _ pianos.|five|one|我数到五架钢琴。|five 后用复数|名词复数|rt20-4
2|0|My dad _ chocolate.|likes|like|我爸爸喜欢巧克力。|爸爸一个人，动词加 s|日常喜好|rt20-5
2|0|They _ chicks.|love|loves|他们很喜欢小鸡。|他们是好几个人|日常喜好|rt20-6
2|0|My sister _ lemons.|loves|love|我妹妹很喜欢柠檬。|妹妹一个人，动词加 s|日常喜好|rt20-7
2|0|We _ rice.|want|wants|我们想要米饭。|we 后面用动词原形|日常喜好|rt20-8
2|0|She _ some fish.|wants|want|她想要一些鱼肉。|she 后面动词加 s|日常喜好|rt20-9
2|0|_ is your toy car.|This|These|这是你的玩具车。|一件用 This|指一指|rt20-10
2|0|_ are my computers.|Those|That|那些是我的电脑。|好几件用 Those|指一指|rt20-11
2|0|_ are fresh oranges.|These|This|这些是新鲜的橙子。|are 前选复数|指一指|rt20-12
2|0|_ is a motorboat.|That|Those|那是一艘快艇。|is 前面选单数|指一指|rt20-13
2|0|This _ my sister.|is|are|这是我的姐姐。|只介绍一个人用 is|介绍家人|rt20-14
2|0|My aunt is _ cook.|a|an|我的阿姨是一名厨师。|听职业开头的音|介绍职业|rt20-15
2|0|My uncle _ a worker.|is|are|我的叔叔是一名工人。|一个人搭配 is|介绍职业|rt20-16
2|0|Two horses _ there.|are|is|两匹马在那里。|多只动物用 are|表示位置|rt20-17
2|0|My teacher _ a book.|has|have|我的老师有一本书。|老师是一个人|表达拥有|rt20-18
2|0|They _ new clocks.|have|has|他们有新钟。|他们有，用 have|表达拥有|rt20-19
2|0|Here is _ pig.|one|three|这里有一头猪。|one 后用单数|名词复数|rt20-0
2|0|I can see _ horse.|one|two|我能看到一匹马。|one 后用单数|名词复数|rt20-1
2|0|I want _ eggs.|two|one|我想要两枚鸡蛋。|two 后用复数|名词复数|rt20-2
2|0|We need _ toy trains.|three|one|我们需要三列玩具火车。|three 后用复数|名词复数|rt20-3
2|0|I count _ shelves.|five|one|我数到五个架子。|five 后用复数|名词复数|rt20-4
2|0|My dad _ milk.|likes|like|我爸爸喜欢牛奶。|爸爸一个人，动词加 s|日常喜好|rt20-5
2|0|They _ zebras.|love|loves|他们很喜欢斑马。|他们是好几个人|日常喜好|rt20-6
2|0|My sister _ cherries.|loves|love|我妹妹很喜欢樱桃。|妹妹一个人，动词加 s|日常喜好|rt20-7
2|0|We _ tea.|want|wants|我们想要茶。|we 后面用动词原形|日常喜好|rt20-8
2|0|She _ some salad.|wants|want|她想要一些沙拉。|she 后面动词加 s|日常喜好|rt20-9
2|0|_ is your toy train.|This|These|这是你的玩具火车。|一件用 This|指一指|rt20-10
2|0|_ are my tables.|Those|That|那些是我的桌子。|好几件用 Those|指一指|rt20-11
2|0|_ are fresh dumplings.|These|This|这些是新鲜的饺子。|are 前选复数|指一指|rt20-12
2|0|_ is a spaceship.|That|Those|那是一艘飞船。|is 前面选单数|指一指|rt20-13
2|0|This _ my cousin.|is|are|这是我的表弟。|只介绍一个人用 is|介绍家人|rt20-14
2|0|My aunt is _ doctor.|a|an|我的阿姨是一名医生。|听职业开头的音|介绍职业|rt20-15
2|0|My uncle _ a swimmer.|is|are|我的叔叔是一名游泳运动员。|一个人搭配 is|介绍职业|rt20-16
2|0|Two penguins _ there.|are|is|两只企鹅在那里。|多只动物用 are|表示位置|rt20-17
2|0|My teacher _ a key.|has|have|我的老师有一把钥匙。|老师是一个人|表达拥有|rt20-18
2|0|They _ new belts.|have|has|他们有新腰带。|他们有，用 have|表达拥有|rt20-19
2|0|Here is _ elephant.|one|three|这里有一头大象。|one 后用单数|名词复数|rt20-0
2|0|I can see _ hen.|one|two|我能看到一只母鸡。|one 后用单数|名词复数|rt20-1
2|0|I want _ hot dogs.|two|one|我想要两个热狗。|two 后用复数|名词复数|rt20-2
2|0|We need _ teddy bears.|three|one|我们需要三只玩具熊。|three 后用复数|名词复数|rt20-3
2|0|I count _ radios.|five|one|我数到五台收音机。|five 后用复数|名词复数|rt20-4
2|0|My dad _ meat.|likes|like|我爸爸喜欢肉。|爸爸一个人，动词加 s|日常喜好|rt20-5
2|0|They _ parrots.|love|loves|他们很喜欢鹦鹉。|他们是好几个人|日常喜好|rt20-6
2|0|My sister _ hamburgers.|loves|love|我妹妹很喜欢汉堡。|妹妹一个人，动词加 s|日常喜好|rt20-7
2|0|We _ salad.|want|wants|我们想要沙拉。|we 后面用动词原形|日常喜好|rt20-8
2|0|She _ some beef.|wants|want|她想要一些牛肉。|she 后面动词加 s|日常喜好|rt20-9
2|0|_ is your puzzle.|This|These|这是你的拼图。|一件用 This|指一指|rt20-10
2|0|_ are my cups.|Those|That|那些是我的杯子。|好几件用 Those|指一指|rt20-11
2|0|_ are fresh pears.|These|This|这些是新鲜的梨。|are 前选复数|指一指|rt20-12
2|0|_ is a bicycle.|That|Those|那是一辆单车。|is 前面选单数|指一指|rt20-13
2|0|This _ my teacher.|is|are|这是我的老师。|只介绍一个人用 is|介绍家人|rt20-14
2|0|My aunt is _ dancer.|a|an|我的阿姨是一名舞者。|听职业开头的音|介绍职业|rt20-15
2|0|My uncle _ a writer.|is|are|我的叔叔是一名作家。|一个人搭配 is|介绍职业|rt20-16
2|0|Two giraffes _ there.|are|is|两只长颈鹿在那里。|多只动物用 are|表示位置|rt20-17
2|0|My teacher _ a camera.|has|have|我的老师有一台相机。|老师是一个人|表达拥有|rt20-18
2|0|They _ new desks.|have|has|他们有新书桌。|他们有，用 have|表达拥有|rt20-19
2|0|Here is _ camel.|one|three|这里有一头骆驼。|one 后用单数|名词复数|rt20-0
2|0|I can see _ lion.|one|two|我能看到一头狮子。|one 后用单数|名词复数|rt20-1
2|0|I want _ cakes.|two|one|我想要两个蛋糕。|two 后用复数|名词复数|rt20-2
2|0|We need _ dolls.|three|one|我们需要三个玩偶。|three 后用复数|名词复数|rt20-3
2|0|I count _ lamps.|five|one|我数到五盏灯。|five 后用复数|名词复数|rt20-4
2|0|They _ horses.|love|loves|他们很喜欢马。|他们是好几个人|日常喜好|rt20-6
2|0|My sister _ bananas.|loves|love|我妹妹很喜欢香蕉。|妹妹一个人，动词加 s|日常喜好|rt20-7
2|0|We _ chicken.|want|wants|我们想要鸡肉。|we 后面用动词原形|日常喜好|rt20-8
2|0|She _ some butter.|wants|want|她想要一些黄油。|she 后面动词加 s|日常喜好|rt20-9
2|0|_ is your bag.|This|These|这是你的包。|一件用 This|指一指|rt20-10
2|0|_ are my chairs.|Those|That|那些是我的椅子。|好几件用 Those|指一指|rt20-11
2|0|_ are fresh melons.|These|This|这些是新鲜的甜瓜。|are 前选复数|指一指|rt20-12
2|0|_ is a train.|That|Those|那是一列火车。|is 前面选单数|指一指|rt20-13
2|0|This _ my grandma.|is|are|这是我的奶奶。|只介绍一个人用 is|介绍家人|rt20-14
2|0|My aunt is _ teacher.|a|an|我的阿姨是一名老师。|听职业开头的音|介绍职业|rt20-15
2|0|My uncle _ a cook.|is|are|我的叔叔是一名厨师。|一个人搭配 is|介绍职业|rt20-16
2|0|Two foxes _ there.|are|is|两只狐狸在那里。|多只动物用 are|表示位置|rt20-17
2|0|My teacher _ a ring.|has|have|我的老师有一枚戒指。|老师是一个人|表达拥有|rt20-18
2|0|They _ new umbrellas.|have|has|他们有新伞。|他们有，用 have|表达拥有|rt20-19
2|0|Here is _ bird.|one|three|这里有一只鸟。|one 后用单数|名词复数|rt20-0
2|0|I can see _ monkey.|one|two|我能看到一只猴子。|one 后用单数|名词复数|rt20-1
2|0|I want _ grapes.|two|one|我想要两颗葡萄。|two 后用复数|名词复数|rt20-2
2|0|We need _ pens.|three|one|我们需要三支钢笔。|three 后用复数|名词复数|rt20-3
2|0|I count _ keys.|five|one|我数到五把钥匙。|five 后用复数|名词复数|rt20-4
2|0|My dad _ bread.|likes|like|我爸爸喜欢面包。|爸爸一个人，动词加 s|日常喜好|rt20-5
2|0|They _ elephants.|love|loves|他们很喜欢大象。|他们是好几个人|日常喜好|rt20-6
2|0|My sister _ carrots.|loves|love|我妹妹很喜欢胡萝卜。|妹妹一个人，动词加 s|日常喜好|rt20-7
2|0|We _ chocolate.|want|wants|我们想要巧克力。|we 后面用动词原形|日常喜好|rt20-8
2|0|She _ some bread.|wants|want|她想要一些面包。|she 后面动词加 s|日常喜好|rt20-9
2|0|_ is your book.|This|These|这是你的书。|一件用 This|指一指|rt20-10
2|0|_ are my fans.|Those|That|那些是我的扇子。|好几件用 Those|指一指|rt20-11
2|0|_ are fresh grapes.|These|This|这些是新鲜的葡萄。|are 前选复数|指一指|rt20-12
2|0|_ is a tractor.|That|Those|那是一辆拖拉机。|is 前面选单数|指一指|rt20-13
2|0|This _ my little brother.|is|are|这是我的弟弟。|只介绍一个人用 is|介绍家人|rt20-14
2|0|My aunt is _ nurse.|a|an|我的阿姨是一名护士。|听职业开头的音|介绍职业|rt20-15
2|0|My uncle _ a vet.|is|are|我的叔叔是一名兽医。|一个人搭配 is|介绍职业|rt20-16
2|0|Two puppies _ there.|are|is|两只小狗在那里。|多只动物用 are|表示位置|rt20-17
2|0|My teacher _ a bowl.|has|have|我的老师有一个碗。|老师是一个人|表达拥有|rt20-18
2|0|They _ new pianos.|have|has|他们有新钢琴。|他们有，用 have|表达拥有|rt20-19
2|0|Here is _ cow.|one|three|这里有一头奶牛。|one 后用单数|名词复数|rt20-0
2|0|I can see _ goose.|one|two|我能看到一只鹅。|one 后用单数|名词复数|rt20-1
2|0|I want _ potatoes.|two|one|我想要两个土豆。|two 后用复数|名词复数|rt20-2
2|0|We need _ notebooks.|three|one|我们需要三本笔记本。|three 后用复数|名词复数|rt20-3
2|0|I count _ computers.|five|one|我数到五台电脑。|five 后用复数|名词复数|rt20-4
2|0|My dad _ chicken.|likes|like|我爸爸喜欢鸡肉。|爸爸一个人，动词加 s|日常喜好|rt20-5
2|0|They _ monkeys.|love|loves|他们很喜欢猴子。|他们是好几个人|日常喜好|rt20-6
2|0|My sister _ eggs.|loves|love|我妹妹很喜欢鸡蛋。|妹妹一个人，动词加 s|日常喜好|rt20-7
2|0|We _ ice cream.|want|wants|我们想要冰淇淋。|we 后面用动词原形|日常喜好|rt20-8
2|0|She _ some cheese.|wants|want|她想要一些奶酪。|she 后面动词加 s|日常喜好|rt20-9
2|0|_ is your pen.|This|These|这是你的钢笔。|一件用 This|指一指|rt20-10
2|0|_ are my sofas.|Those|That|那些是我的沙发。|好几件用 Those|指一指|rt20-11
2|0|_ are fresh carrots.|These|This|这些是新鲜的胡萝卜。|are 前选复数|指一指|rt20-12
2|0|_ is a van.|That|Those|那是一辆面包车。|is 前面选单数|指一指|rt20-13
2|0|This _ my uncle.|is|are|这是我的叔叔。|只介绍一个人用 is|介绍家人|rt20-14
2|0|My aunt is _ artist.|an|a|我的阿姨是一名画家。|听职业开头的音|介绍职业|rt20-15
2|0|My uncle _ an artist.|is|are|我的叔叔是一名画家。|一个人搭配 is|介绍职业|rt20-16
2|0|Two kangaroos _ there.|are|is|两只袋鼠在那里。|多只动物用 are|表示位置|rt20-17
2|0|My teacher _ a sticker.|has|have|我的老师有一张贴纸。|老师是一个人|表达拥有|rt20-18
2|0|They _ new coats.|have|has|他们有新大衣。|他们有，用 have|表达拥有|rt20-19
2|0|Here is _ fox.|one|three|这里有一只狐狸。|one 后用单数|名词复数|rt20-0
2|0|I can see _ kangaroo.|one|two|我能看到一只袋鼠。|one 后用单数|名词复数|rt20-1
2|0|I want _ oranges.|two|one|我想要两个橙子。|two 后用复数|名词复数|rt20-2
2|0|We need _ toy cars.|three|one|我们需要三辆玩具车。|three 后用复数|名词复数|rt20-3
2|0|I count _ baskets.|five|one|我数到五个篮子。|five 后用复数|名词复数|rt20-4
2|0|My dad _ juice.|likes|like|我爸爸喜欢果汁。|爸爸一个人，动词加 s|日常喜好|rt20-5
2|0|My sister _ cakes.|loves|love|我妹妹很喜欢蛋糕。|妹妹一个人，动词加 s|日常喜好|rt20-7
2|0|We _ beef.|want|wants|我们想要牛肉。|we 后面用动词原形|日常喜好|rt20-8
2|0|She _ some chocolate.|wants|want|她想要一些巧克力。|she 后面动词加 s|日常喜好|rt20-9
2|0|_ is your eraser.|This|These|这是你的橡皮。|一件用 This|指一指|rt20-10
2|0|_ are my forks.|Those|That|那些是我的叉子。|好几件用 Those|指一指|rt20-11
2|0|_ are fresh pies.|These|This|这些是新鲜的馅饼。|are 前选复数|指一指|rt20-12
2|0|_ is a taxi.|That|Those|那是一辆出租车。|is 前面选单数|指一指|rt20-13
2|0|This _ my grandpa.|is|are|这是我的爷爷。|只介绍一个人用 is|介绍家人|rt20-14
2|0|My aunt is _ actor.|an|a|我的阿姨是一名演员。|听职业开头的音|介绍职业|rt20-15
2|0|My uncle _ a farmer.|is|are|我的叔叔是一名农民。|一个人搭配 is|介绍职业|rt20-16
2|0|Two hens _ there.|are|is|两只母鸡在那里。|多只动物用 are|表示位置|rt20-17
2|0|My teacher _ a bell.|has|have|我的老师有一个铃铛。|老师是一个人|表达拥有|rt20-18
2|0|They _ new sweaters.|have|has|他们有新毛衣。|他们有，用 have|表达拥有|rt20-19
2|0|Here is _ goat.|one|three|这里有一只山羊。|one 后用单数|名词复数|rt20-0
2|0|I can see _ goat.|one|two|我能看到一只山羊。|one 后用单数|名词复数|rt20-1
2|0|I want _ melons.|two|one|我想要两个甜瓜。|two 后用复数|名词复数|rt20-2
2|0|We need _ erasers.|three|one|我们需要三块橡皮。|three 后用复数|名词复数|rt20-3
2|0|I count _ buttons.|five|one|我数到五颗纽扣。|five 后用复数|名词复数|rt20-4
2|0|My dad _ honey.|likes|like|我爸爸喜欢蜂蜜。|爸爸一个人，动词加 s|日常喜好|rt20-5
2|0|My sister _ cookies.|loves|love|我妹妹很喜欢饼干。|妹妹一个人，动词加 s|日常喜好|rt20-7
2|0|We _ soup.|want|wants|我们想要汤。|we 后面用动词原形|日常喜好|rt20-8
2|0|She _ some water.|wants|want|她想要一些水。|she 后面动词加 s|日常喜好|rt20-9
2|0|_ is your box.|This|These|这是你的盒子。|一件用 This|指一指|rt20-10
2|0|_ are my rings.|Those|That|那些是我的戒指。|好几件用 Those|指一指|rt20-11
2|0|_ are fresh peaches.|These|This|这些是新鲜的桃子。|are 前选复数|指一指|rt20-12
2|0|_ is a car.|That|Those|那是一辆汽车。|is 前面选单数|指一指|rt20-13
2|0|This _ my neighbor.|is|are|这是我的邻居。|只介绍一个人用 is|介绍家人|rt20-14
2|0|My aunt is _ driver.|a|an|我的阿姨是一名司机。|听职业开头的音|介绍职业|rt20-15
2|0|My uncle _ a teacher.|is|are|我的叔叔是一名老师。|一个人搭配 is|介绍职业|rt20-16
2|0|Two snakes _ there.|are|is|两条蛇在那里。|多只动物用 are|表示位置|rt20-17
2|0|My teacher _ a towel.|has|have|我的老师有一条毛巾。|老师是一个人|表达拥有|rt20-18
2|0|They _ new beds.|have|has|他们有新床。|他们有，用 have|表达拥有|rt20-19
2|0|Here is _ dog.|one|three|这里有一只狗。|one 后用单数|名词复数|rt20-0
2|0|I can see _ cat.|one|two|我能看到一只猫。|one 后用单数|名词复数|rt20-1
2|0|I want _ strawberries.|two|one|我想要两颗草莓。|two 后用复数|名词复数|rt20-2
2|1|I _ swimming.|am|are|我正在游泳。|I 和 am 搭档|正在做|rt21-0
2|1|He _ visiting the zoo.|is|are|他正在逛动物园。|he 指一个人|正在做|rt21-1
2|1|They _ walking the dog.|are|is|他们正在遛狗。|他们用 are|正在做|rt21-2
2|1|The girl _ skiing.|is|am|那个女孩正在滑雪。|一位女孩用 is|正在做|rt21-3
2|1|_ you asking a question?|Are|Is|你正在提问吗？|你正在，用 are|正在做|rt21-4
2|1|_ color is your pencil?|What|Who|你的铅笔是什么颜色的？|颜色问 What color|问一问|rt21-5
2|1|_ many cows do you see?|How|What|你看见多少奶牛？|问数量用 How many|问一问|rt21-6
2|1|What color _ the bell?|is|are|这个铃铛是什么颜色的？|单个物品用 is|问一问|rt21-7
2|1|Look _ the monkey!|at|of|看那只猴子！|look at 表示看|常用搭配|rt21-8
2|1|Let's go _ the music hall.|to|of|我们去音乐厅吧。|去某地用 go to|常用搭配|rt21-9
2|1|Thank you _ the sticker.|for|at|谢谢你送的贴纸。|为某物道谢用 for|常用搭配|rt21-10
2|1|Are _ mice?|those|that|那些是老鼠吗？|those 指不止一只|指一指|rt21-12
2|1|Is _ her shoe box?|that|those|那是她的鞋盒吗？|is 后用单数|指一指|rt21-13
2|1|Where _ your little sister?|is|are|你的妹妹在哪里？|问一个人用 is|问一问|rt21-14
2|1|How _ rulers are there?|many|much|有多少尺子？|many 后用复数|名词复数|rt21-15
2|1|We are _ the shop.|at|of|我们在商店。|at the 表示在某地点|常用搭配|rt21-16
2|1|The boy _ excited.|is|are|那个男孩很兴奋。|男孩是一个人|人物特点|rt21-17
2|1|Dad _ potatoes.|likes|like|爸爸喜欢土豆。|爸爸是一个人|日常喜好|rt21-18
2|1|My friend can _ maps.|read|reads|我的朋友会看地图。|can 后用原形|说本领|rt21-19
2|1|I _ riding.|am|are|我正在骑车。|I 和 am 搭档|正在做|rt21-0
2|1|He _ picking apples.|is|are|他正在摘苹果。|he 指一个人|正在做|rt21-1
2|1|They _ telling stories.|are|is|他们正在讲故事。|他们用 are|正在做|rt21-2
2|1|The girl _ skating.|is|am|那个女孩正在滑冰。|一位女孩用 is|正在做|rt21-3
2|1|_ you helping a friend?|Are|Is|你正在帮助朋友吗？|你正在，用 are|正在做|rt21-4
2|1|_ color is your pencil case?|What|Who|你的铅笔盒是什么颜色的？|颜色问 What color|问一问|rt21-5
2|1|_ many ducks do you see?|How|What|你看见多少鸭子？|问数量用 How many|问一问|rt21-6
2|1|What color _ the button?|is|are|这颗纽扣是什么颜色的？|单个物品用 is|问一问|rt21-7
2|1|Look _ the hamster!|at|of|看那只仓鼠！|look at 表示看|常用搭配|rt21-8
2|1|Let's go _ the farm.|to|of|我们去农场吧。|去某地用 go to|常用搭配|rt21-9
2|1|Thank you _ the toy car.|for|at|谢谢你送的玩具车。|为某物道谢用 for|常用搭配|rt21-10
2|1|I would _ a strawberry.|like|likes|我想要一颗草莓。|想要用 would like|常用搭配|rt21-11
2|1|Are _ hamsters?|those|that|那些是仓鼠吗？|those 指不止一只|指一指|rt21-12
2|1|Is _ her cap?|that|those|那是她的鸭舌帽吗？|is 后用单数|指一指|rt21-13
2|1|Where _ your aunt?|is|are|你的阿姨在哪里？|问一个人用 is|问一问|rt21-14
2|1|How _ drums are there?|many|much|有多少鼓？|many 后用复数|名词复数|rt21-15
2|1|We are _ the bookstore.|at|of|我们在书店。|at the 表示在某地点|常用搭配|rt21-16
2|1|The boy _ honest.|is|are|那个男孩很诚实。|男孩是一个人|人物特点|rt21-17
2|1|Dad _ hamburgers.|likes|like|爸爸喜欢汉堡。|爸爸是一个人|日常喜好|rt21-18
2|1|My friend can _ stories.|write|writes|我的朋友会写故事。|can 后用原形|说本领|rt21-19
2|1|I _ making cakes.|am|are|我正在做蛋糕。|I 和 am 搭档|正在做|rt21-0
2|1|He _ buying a gift.|is|are|他正在买礼物。|he 指一个人|正在做|rt21-1
2|1|They _ washing the car.|are|is|他们正在洗车。|他们用 are|正在做|rt21-2
2|1|The girl _ skipping.|is|am|那个女孩正在跳绳。|一位女孩用 is|正在做|rt21-3
2|1|_ you playing tennis?|Are|Is|你正在打网球吗？|你正在，用 are|正在做|rt21-4
2|1|_ color is your belt?|What|Who|你的腰带是什么颜色的？|颜色问 What color|问一问|rt21-5
2|1|_ many wolves do you see?|How|What|你看见多少狼？|问数量用 How many|问一问|rt21-6
2|1|What color _ the shelf?|is|are|这个架子是什么颜色的？|单个物品用 is|问一问|rt21-7
2|1|Look _ the horse!|at|of|看那匹马！|look at 表示看|常用搭配|rt21-8
2|1|Let's go _ the bakery.|to|of|我们去面包店吧。|去某地用 go to|常用搭配|rt21-9
2|1|Thank you _ the book.|for|at|谢谢你送的书。|为某物道谢用 for|常用搭配|rt21-10
2|1|Are _ pigs?|those|that|那些是猪吗？|those 指不止一只|指一指|rt21-12
2|1|Is _ her shoe?|that|those|那是她的鞋吗？|is 后用单数|指一指|rt21-13
2|1|Where _ your mom?|is|are|你的妈妈在哪里？|问一个人用 is|问一问|rt21-14
2|1|How _ toy cars are there?|many|much|有多少玩具车？|many 后用复数|名词复数|rt21-15
2|1|We are _ the hotel.|at|of|我们在酒店。|at the 表示在某地点|常用搭配|rt21-16
2|1|The boy _ scared.|is|are|那个男孩很害怕。|男孩是一个人|人物特点|rt21-17
2|1|Dad _ onions.|likes|like|爸爸喜欢洋葱。|爸爸是一个人|日常喜好|rt21-18
2|1|My friend can _ English.|speak|speaks|我的朋友会说英语。|can 后用原形|说本领|rt21-19
2|1|I _ playing the drums.|am|are|我正在打鼓。|I 和 am 搭档|正在做|rt21-0
2|1|He _ making a card.|is|are|他正在做贺卡。|he 指一个人|正在做|rt21-1
2|1|They _ taking out the trash.|are|is|他们正在倒垃圾。|他们用 are|正在做|rt21-2
2|1|The girl _ playing a game.|is|am|那个女孩正在玩游戏。|一位女孩用 is|正在做|rt21-3
2|1|_ you reading maps?|Are|Is|你正在看地图吗？|你正在，用 are|正在做|rt21-4
2|1|_ color is your sticker?|What|Who|你的贴纸是什么颜色的？|颜色问 What color|问一问|rt21-5
2|1|_ many turtles do you see?|How|What|你看见多少乌龟？|问数量用 How many|问一问|rt21-6
2|1|What color _ the desk?|is|are|这张书桌是什么颜色的？|单个物品用 is|问一问|rt21-7
2|1|Look _ the rabbit!|at|of|看那只兔子！|look at 表示看|常用搭配|rt21-8
2|1|Let's go _ the bookstore.|to|of|我们去书店吧。|去某地用 go to|常用搭配|rt21-9
2|1|Thank you _ the camera.|for|at|谢谢你送的相机。|为某物道谢用 for|常用搭配|rt21-10
2|1|Are _ zebras?|those|that|那些是斑马吗？|those 指不止一只|指一指|rt21-12
2|1|Is _ her hat?|that|those|那是她的帽子吗？|is 后用单数|指一指|rt21-13
2|1|Where _ your classmate?|is|are|你的同学在哪里？|问一个人用 is|问一问|rt21-14
2|1|How _ kites are there?|many|much|有多少风筝？|many 后用复数|名词复数|rt21-15
2|1|We are _ the beach.|at|of|我们在海滩。|at the 表示在某地点|常用搭配|rt21-16
2|1|The boy _ thirsty.|is|are|那个男孩很渴。|男孩是一个人|人物特点|rt21-17
2|1|Dad _ peaches.|likes|like|爸爸喜欢桃子。|爸爸是一个人|日常喜好|rt21-18
2|1|My friend can _ the piano.|play|plays|我的朋友会弹钢琴。|can 后用原形|说本领|rt21-19
2|1|I _ writing.|am|are|我正在写字。|I 和 am 搭档|正在做|rt21-0
2|1|He _ cleaning the board.|is|are|他正在擦黑板。|he 指一个人|正在做|rt21-1
2|1|They _ baking bread.|are|is|他们正在烤面包。|他们用 are|正在做|rt21-2
2|1|The girl _ climbing a tree.|is|am|那个女孩正在爬树。|一位女孩用 is|正在做|rt21-3
2|1|_ you drawing a picture?|Are|Is|你正在画画吗？|你正在，用 are|正在做|rt21-4
2|1|_ color is your shoe?|What|Who|你的鞋是什么颜色的？|颜色问 What color|问一问|rt21-5
2|1|_ many puppies do you see?|How|What|你看见多少小狗？|问数量用 How many|问一问|rt21-6
2|1|What color _ the plate?|is|are|这个盘子是什么颜色的？|单个物品用 is|问一问|rt21-7
2|1|Look _ the camel!|at|of|看那头骆驼！|look at 表示看|常用搭配|rt21-8
2|1|Let's go _ the airport.|to|of|我们去机场吧。|去某地用 go to|常用搭配|rt21-9
2|1|Thank you _ the drum.|for|at|谢谢你送的鼓。|为某物道谢用 for|常用搭配|rt21-10
2|1|I would _ a mushroom.|like|likes|我想要一个蘑菇。|想要用 would like|常用搭配|rt21-11
2|1|Are _ penguins?|those|that|那些是企鹅吗？|those 指不止一只|指一指|rt21-12
2|1|Is _ her sweater?|that|those|那是她的毛衣吗？|is 后用单数|指一指|rt21-13
2|1|Where _ your uncle?|is|are|你的叔叔在哪里？|问一个人用 is|问一问|rt21-14
2|1|How _ balls are there?|many|much|有多少球？|many 后用复数|名词复数|rt21-15
2|1|We are _ the restaurant.|at|of|我们在餐馆。|at the 表示在某地点|常用搭配|rt21-16
2|1|The boy _ polite.|is|are|那个男孩很有礼貌。|男孩是一个人|人物特点|rt21-17
2|1|Dad _ bananas.|likes|like|爸爸喜欢香蕉。|爸爸是一个人|日常喜好|rt21-18
2|1|My friend can _ the drums.|play|plays|我的朋友会打鼓。|can 后用原形|说本领|rt21-19
2|1|I _ skiing.|am|are|我正在滑雪。|I 和 am 搭档|正在做|rt21-0
2|1|He _ singing a song.|is|are|他正在唱歌。|he 指一个人|正在做|rt21-1
2|1|They _ doing magic.|are|is|他们正在变魔术。|他们用 are|正在做|rt21-2
2|1|The girl _ walking.|is|am|那个女孩正在走路。|一位女孩用 is|正在做|rt21-3
2|1|_ you studying math?|Are|Is|你正在学数学吗？|你正在，用 are|正在做|rt21-4
2|1|_ color is your notebook?|What|Who|你的笔记本是什么颜色的？|颜色问 What color|问一问|rt21-5
2|1|_ many owls do you see?|How|What|你看见多少猫头鹰？|问数量用 How many|问一问|rt21-6
2|1|What color _ the coin?|is|are|这枚硬币是什么颜色的？|单个物品用 is|问一问|rt21-7
2|1|Look _ the cat!|at|of|看那只猫！|look at 表示看|常用搭配|rt21-8
2|1|Let's go _ the restaurant.|to|of|我们去餐馆吧。|去某地用 go to|常用搭配|rt21-9
2|1|I would _ a coconut.|like|likes|我想要一个椰子。|想要用 would like|常用搭配|rt21-11
2|1|Are _ rabbits?|those|that|那些是兔子吗？|those 指不止一只|指一指|rt21-12
2|1|Is _ her sock?|that|those|那是她的袜子吗？|is 后用单数|指一指|rt21-13
2|1|Where _ your best friend?|is|are|你的好朋友在哪里？|问一个人用 is|问一问|rt21-14
2|1|How _ tops are there?|many|much|有多少陀螺？|many 后用复数|名词复数|rt21-15
2|1|We are _ the museum.|at|of|我们在博物馆。|at the 表示在某地点|常用搭配|rt21-16
2|1|The boy _ nervous.|is|are|那个男孩很紧张。|男孩是一个人|人物特点|rt21-17
2|1|Dad _ dumplings.|likes|like|爸爸喜欢饺子。|爸爸是一个人|日常喜好|rt21-18
2|1|My friend can _ chess.|play|plays|我的朋友会下国际象棋。|can 后用原形|说本领|rt21-19
2|1|I _ singing.|am|are|我正在唱歌。|I 和 am 搭档|正在做|rt21-0
2|1|He _ studying math.|is|are|他正在学数学。|he 指一个人|正在做|rt21-1
2|1|They _ reading maps.|are|is|他们正在看地图。|他们用 are|正在做|rt21-2
2|1|The girl _ riding.|is|am|那个女孩正在骑车。|一位女孩用 is|正在做|rt21-3
2|1|_ you opening the book?|Are|Is|你正在打开书吗？|你正在，用 are|正在做|rt21-4
2|1|_ color is your eraser?|What|Who|你的橡皮是什么颜色的？|颜色问 What color|问一问|rt21-5
2|1|_ many cats do you see?|How|What|你看见多少猫？|问数量用 How many|问一问|rt21-6
2|1|What color _ the lamp?|is|are|这盏灯是什么颜色的？|单个物品用 is|问一问|rt21-7
2|1|Look _ the otter!|at|of|看那只水獭！|look at 表示看|常用搭配|rt21-8
2|1|Let's go _ the harbor.|to|of|我们去海港吧。|去某地用 go to|常用搭配|rt21-9
2|1|Thank you _ the toy.|for|at|谢谢你送的玩具。|为某物道谢用 for|常用搭配|rt21-10
2|1|I would _ a pie.|like|likes|我想要一个馅饼。|想要用 would like|常用搭配|rt21-11
2|1|Are _ horses?|those|that|那些是马吗？|those 指不止一只|指一指|rt21-12
2|1|Is _ her toy?|that|those|那是她的玩具吗？|is 后用单数|指一指|rt21-13
2|1|Where _ your brother?|is|are|你的哥哥在哪里？|问一个人用 is|问一问|rt21-14
2|1|How _ pencil cases are there?|many|much|有多少铅笔盒？|many 后用复数|名词复数|rt21-15
2|1|We are _ the farm.|at|of|我们在农场。|at the 表示在某地点|常用搭配|rt21-16
2|1|The boy _ funny.|is|are|那个男孩很风趣。|男孩是一个人|人物特点|rt21-17
2|1|Dad _ pumpkins.|likes|like|爸爸喜欢南瓜。|爸爸是一个人|日常喜好|rt21-18
2|1|My friend can _ songs.|sing|sings|我的朋友会唱歌。|can 后用原形|说本领|rt21-19
2|1|I _ telling stories.|am|are|我正在讲故事。|I 和 am 搭档|正在做|rt21-0
2|1|He _ writing a poem.|is|are|他正在写诗。|he 指一个人|正在做|rt21-1
2|1|They _ cleaning the windows.|are|is|他们正在擦窗户。|他们用 are|正在做|rt21-2
2|1|The girl _ climbing.|is|am|那个女孩正在爬高。|一位女孩用 is|正在做|rt21-3
2|1|_ you telling stories?|Are|Is|你正在讲故事吗？|你正在，用 are|正在做|rt21-4
2|1|_ color is your dress?|What|Who|你的连衣裙是什么颜色的？|颜色问 What color|问一问|rt21-5
2|1|_ many elephants do you see?|How|What|你看见多少大象？|问数量用 How many|问一问|rt21-6
2|1|What color _ the fork?|is|are|这把叉子是什么颜色的？|单个物品用 is|问一问|rt21-7
2|1|Look _ the hen!|at|of|看那只母鸡！|look at 表示看|常用搭配|rt21-8
2|1|Let's go _ the stadium.|to|of|我们去体育场吧。|去某地用 go to|常用搭配|rt21-9
2|1|Thank you _ the button.|for|at|谢谢你送的纽扣。|为某物道谢用 for|常用搭配|rt21-10
2|1|I would _ a melon.|like|likes|我想要一个甜瓜。|想要用 would like|常用搭配|rt21-11
2|1|Are _ geese?|those|that|那些是鹅吗？|those 指不止一只|指一指|rt21-12
2|1|Is _ her skirt?|that|those|那是她的裙子吗？|is 后用单数|指一指|rt21-13
2|1|Where _ your neighbor?|is|are|你的邻居在哪里？|问一个人用 is|问一问|rt21-14
2|1|How _ toy trains are there?|many|much|有多少玩具火车？|many 后用复数|名词复数|rt21-15
2|1|We are _ the market.|at|of|我们在市场。|at the 表示在某地点|常用搭配|rt21-16
2|1|The boy _ smart.|is|are|那个男孩很聪明。|男孩是一个人|人物特点|rt21-17
2|1|Dad _ cucumbers.|likes|like|爸爸喜欢黄瓜。|爸爸是一个人|日常喜好|rt21-18
2|1|My friend can _ a bike.|ride|rides|我的朋友会骑自行车。|can 后用原形|说本领|rt21-19
2|1|I _ skating.|am|are|我正在滑冰。|I 和 am 搭档|正在做|rt21-0
2|1|He _ finishing the story.|is|are|他正在写完故事。|he 指一个人|正在做|rt21-1
2|1|They _ feeding the dog.|are|is|他们正在喂狗。|他们用 are|正在做|rt21-2
2|1|The girl _ telling a joke.|is|am|那个女孩正在讲笑话。|一位女孩用 is|正在做|rt21-3
2|1|_ you speaking Chinese?|Are|Is|你正在说中文吗？|你正在，用 are|正在做|rt21-4
2|1|_ color is your stamp?|What|Who|你的邮票是什么颜色的？|颜色问 What color|问一问|rt21-5
2|1|_ many hens do you see?|How|What|你看见多少母鸡？|问数量用 How many|问一问|rt21-6
2|1|What color _ the watch?|is|are|这块手表是什么颜色的？|单个物品用 is|问一问|rt21-7
2|1|Look _ the seal!|at|of|看那只海豹！|look at 表示看|常用搭配|rt21-8
2|1|Let's go _ the art gallery.|to|of|我们去美术馆吧。|去某地用 go to|常用搭配|rt21-9
2|1|Thank you _ the ring.|for|at|谢谢你送的戒指。|为某物道谢用 for|常用搭配|rt21-10
2|1|I would _ a pumpkin.|like|likes|我想要一个南瓜。|想要用 would like|常用搭配|rt21-11
2|1|Are _ lions?|those|that|那些是狮子吗？|those 指不止一只|指一指|rt21-12
2|1|Is _ her boot?|that|those|那是她的靴子吗？|is 后用单数|指一指|rt21-13
2|1|Where _ your cousin?|is|are|你的表弟在哪里？|问一个人用 is|问一问|rt21-14
2|1|How _ puzzles are there?|many|much|有多少拼图？|many 后用复数|名词复数|rt21-15
2|1|We are _ the school.|at|of|我们在学校。|at the 表示在某地点|常用搭配|rt21-16
2|1|The boy _ lucky.|is|are|那个男孩很幸运。|男孩是一个人|人物特点|rt21-17
2|1|Dad _ eggs.|likes|like|爸爸喜欢鸡蛋。|爸爸是一个人|日常喜好|rt21-18
2|1|My friend can _ rice.|cook|cooks|我的朋友会煮饭。|can 后用原形|说本领|rt21-19
2|1|I _ writing stories.|am|are|我正在写故事。|I 和 am 搭档|正在做|rt21-0
2|1|He _ taking photos.|is|are|他正在拍照。|he 指一个人|正在做|rt21-1
2|1|They _ making lunch.|are|is|他们正在做午饭。|他们用 are|正在做|rt21-2
2|1|The girl _ running.|is|am|那个女孩正在跑步。|一位女孩用 is|正在做|rt21-3
2|1|_ you writing stories?|Are|Is|你正在写故事吗？|你正在，用 are|正在做|rt21-4
2|1|_ color is your book?|What|Who|你的书是什么颜色的？|颜色问 What color|问一问|rt21-5
2|1|_ many goats do you see?|How|What|你看见多少山羊？|问数量用 How many|问一问|rt21-6
2|1|What color _ the towel?|is|are|这条毛巾是什么颜色的？|单个物品用 is|问一问|rt21-7
2|1|Look _ the snake!|at|of|看那条蛇！|look at 表示看|常用搭配|rt21-8
2|1|Let's go _ the aquarium.|to|of|我们去水族馆吧。|去某地用 go to|常用搭配|rt21-9
2|1|Thank you _ the toy train.|for|at|谢谢你送的玩具火车。|为某物道谢用 for|常用搭配|rt21-10
2|1|I would _ a cherry.|like|likes|我想要一颗樱桃。|想要用 would like|常用搭配|rt21-11
2|1|Are _ tigers?|those|that|那些是老虎吗？|those 指不止一只|指一指|rt21-12
2|1|Is _ her kite?|that|those|那是她的风筝吗？|is 后用单数|指一指|rt21-13
2|1|Where _ your sister?|is|are|你的姐姐在哪里？|问一个人用 is|问一问|rt21-14
2|1|How _ balloons are there?|many|much|有多少气球？|many 后用复数|名词复数|rt21-15
2|1|We are _ the library.|at|of|我们在图书馆。|at the 表示在某地点|常用搭配|rt21-16
2|1|The boy _ hungry.|is|are|那个男孩很饿。|男孩是一个人|人物特点|rt21-17
2|1|Dad _ tomatoes.|likes|like|爸爸喜欢番茄。|爸爸是一个人|日常喜好|rt21-18
2|1|My friend can _ a kite.|fly|flies|我的朋友会放风筝。|can 后用原形|说本领|rt21-19
2|1|I _ playing tennis.|am|are|我正在打网球。|I 和 am 搭档|正在做|rt21-0
2|1|He _ painting a picture.|is|are|他正在画画。|he 指一个人|正在做|rt21-1
2|1|They _ playing the piano.|are|is|他们正在弹钢琴。|他们用 are|正在做|rt21-2
2|1|The girl _ playing outside.|is|am|那个女孩正在在外面玩。|一位女孩用 is|正在做|rt21-3
2|1|_ you flying a kite?|Are|Is|你正在放风筝吗？|你正在，用 are|正在做|rt21-4
2|1|_ color is your glove?|What|Who|你的手套是什么颜色的？|颜色问 What color|问一问|rt21-5
2|1|_ many snakes do you see?|How|What|你看见多少蛇？|问数量用 How many|问一问|rt21-6
2|1|What color _ the table?|is|are|这张桌子是什么颜色的？|单个物品用 is|问一问|rt21-7
2|1|Look _ the mouse!|at|of|看那只老鼠！|look at 表示看|常用搭配|rt21-8
2|1|Let's go _ the playground.|to|of|我们去操场吧。|去某地用 go to|常用搭配|rt21-9
2|1|Thank you _ the kite.|for|at|谢谢你送的风筝。|为某物道谢用 for|常用搭配|rt21-10
2|1|Are _ cows?|those|that|那些是奶牛吗？|those 指不止一只|指一指|rt21-12
2|1|Is _ her balloon?|that|those|那是她的气球吗？|is 后用单数|指一指|rt21-13
2|1|Where _ your grandpa?|is|are|你的爷爷在哪里？|问一个人用 is|问一问|rt21-14
2|1|How _ stamps are there?|many|much|有多少邮票？|many 后用复数|名词复数|rt21-15
2|1|We are _ the cinema.|at|of|我们在电影院。|at the 表示在某地点|常用搭配|rt21-16
2|1|The boy _ proud.|is|are|那个男孩很自豪。|男孩是一个人|人物特点|rt21-17
2|1|Dad _ carrots.|likes|like|爸爸喜欢胡萝卜。|爸爸是一个人|日常喜好|rt21-18
2|1|My friend can _ cakes.|make|makes|我的朋友会做蛋糕。|can 后用原形|说本领|rt21-19
2|1|I _ walking.|am|are|我正在走路。|I 和 am 搭档|正在做|rt21-0
2|1|He _ doing a puzzle.|is|are|他正在拼拼图。|he 指一个人|正在做|rt21-1
2|1|They _ cleaning the kitchen.|are|is|他们正在打扫厨房。|他们用 are|正在做|rt21-2
2|1|The girl _ drawing.|is|am|那个女孩正在画画。|一位女孩用 is|正在做|rt21-3
2|1|_ you playing chess?|Are|Is|你正在下国际象棋吗？|你正在，用 are|正在做|rt21-4
2|1|_ color is your scarf?|What|Who|你的围巾是什么颜色的？|颜色问 What color|问一问|rt21-5
2|1|_ many frogs do you see?|How|What|你看见多少青蛙？|问数量用 How many|问一问|rt21-6
2|1|What color _ the clock?|is|are|这个钟是什么颜色的？|单个物品用 is|问一问|rt21-7
2|1|Look _ the kitten!|at|of|看那只小猫！|look at 表示看|常用搭配|rt21-8
2|1|Let's go _ the garden.|to|of|我们去花园吧。|去某地用 go to|常用搭配|rt21-9
2|1|Thank you _ the fork.|for|at|谢谢你送的叉子。|为某物道谢用 for|常用搭配|rt21-10
2|1|Are _ foxes?|those|that|那些是狐狸吗？|those 指不止一只|指一指|rt21-12
2|1|Is _ her top?|that|those|那是她的陀螺吗？|is 后用单数|指一指|rt21-13
2|1|Where _ your dad?|is|are|你的爸爸在哪里？|问一个人用 is|问一问|rt21-14
2|1|How _ blocks are there?|many|much|有多少积木？|many 后用复数|名词复数|rt21-15
2|1|We are _ the supermarket.|at|of|我们在超市。|at the 表示在某地点|常用搭配|rt21-16
2|1|The boy _ tired.|is|are|那个男孩很累。|男孩是一个人|人物特点|rt21-17
2|1|Dad _ strawberries.|likes|like|爸爸喜欢草莓。|爸爸是一个人|日常喜好|rt21-18
2|1|My friend can _ soccer.|play|plays|我的朋友会踢足球。|can 后用原形|说本领|rt21-19
2|1|I _ speaking English.|am|are|我正在说英语。|I 和 am 搭档|正在做|rt21-0
2|1|He _ telling a joke.|is|are|他正在讲笑话。|he 指一个人|正在做|rt21-1
2|1|They _ playing tennis.|are|is|他们正在打网球。|他们用 are|正在做|rt21-2
2|1|The girl _ jumping.|is|am|那个女孩正在跳跃。|一位女孩用 is|正在做|rt21-3
2|1|_ you drawing cats?|Are|Is|你正在画猫吗？|你正在，用 are|正在做|rt21-4
2|1|_ color is your ruler?|What|Who|你的尺子是什么颜色的？|颜色问 What color|问一问|rt21-5
2|1|_ many tigers do you see?|How|What|你看见多少老虎？|问数量用 How many|问一问|rt21-6
2|1|What color _ the basket?|is|are|这个篮子是什么颜色的？|单个物品用 is|问一问|rt21-7
2|1|Look _ the kangaroo!|at|of|看那只袋鼠！|look at 表示看|常用搭配|rt21-8
2|1|Let's go _ the science museum.|to|of|我们去科技馆吧。|去某地用 go to|常用搭配|rt21-9
2|1|Thank you _ the toy boat.|for|at|谢谢你送的玩具船。|为某物道谢用 for|常用搭配|rt21-10
2|1|Are _ owls?|those|that|那些是猫头鹰吗？|those 指不止一只|指一指|rt21-12
2|1|Is _ her toy boat?|that|those|那是她的玩具船吗？|is 后用单数|指一指|rt21-13
2|1|Where _ your friend?|is|are|你的朋友在哪里？|问一个人用 is|问一问|rt21-14
2|1|How _ toys are there?|many|much|有多少玩具？|many 后用复数|名词复数|rt21-15
2|1|We are _ the park.|at|of|我们在公园。|at the 表示在某地点|常用搭配|rt21-16
2|1|The boy _ strong.|is|are|那个男孩很强壮。|男孩是一个人|人物特点|rt21-17
2|1|Dad _ pizzas.|likes|like|爸爸喜欢披萨。|爸爸是一个人|日常喜好|rt21-18
2|1|My friend can _ magic.|do|does|我的朋友会变魔术。|can 后用原形|说本领|rt21-19
2|1|I _ riding a bike.|am|are|我正在骑自行车。|I 和 am 搭档|正在做|rt21-0
2|1|He _ drawing a map.|is|are|他正在画地图。|he 指一个人|正在做|rt21-1
2|1|They _ helping at home.|are|is|他们正在做家务。|他们用 are|正在做|rt21-2
2|1|The girl _ swimming.|is|am|那个女孩正在游泳。|一位女孩用 is|正在做|rt21-3
2|1|_ you playing the piano?|Are|Is|你正在弹钢琴吗？|你正在，用 are|正在做|rt21-4
2|1|_ color is your sweater?|What|Who|你的毛衣是什么颜色的？|颜色问 What color|问一问|rt21-5
2|1|_ many rabbits do you see?|How|What|你看见多少兔子？|问数量用 How many|问一问|rt21-6
2|1|What color _ the piano?|is|are|这架钢琴是什么颜色的？|单个物品用 is|问一问|rt21-7
2|1|Look _ the parrot!|at|of|看那只鹦鹉！|look at 表示看|常用搭配|rt21-8
2|1|Let's go _ the swimming pool.|to|of|我们去游泳池吧。|去某地用 go to|常用搭配|rt21-9
2|1|Thank you _ the pencil case.|for|at|谢谢你送的铅笔盒。|为某物道谢用 for|常用搭配|rt21-10
2|1|I would _ a pizza.|like|likes|我想要一张披萨。|想要用 would like|常用搭配|rt21-11
2|1|Are _ ducks?|those|that|那些是鸭子吗？|those 指不止一只|指一指|rt21-12
2|1|Is _ her puzzle?|that|those|那是她的拼图吗？|is 后用单数|指一指|rt21-13
2|1|Where _ your teacher?|is|are|你的老师在哪里？|问一个人用 is|问一问|rt21-14
2|1|How _ bags are there?|many|much|有多少包？|many 后用复数|名词复数|rt21-15
2|1|We are _ the hospital.|at|of|我们在医院。|at the 表示在某地点|常用搭配|rt21-16
2|1|The boy _ kind.|is|are|那个男孩很善良。|男孩是一个人|人物特点|rt21-17
2|1|Dad _ kiwis.|likes|like|爸爸喜欢猕猴桃。|爸爸是一个人|日常喜好|rt21-18
2|1|My friend can _ cats.|draw|draws|我的朋友会画猫。|can 后用原形|说本领|rt21-19
2|1|I _ cooking rice.|am|are|我正在煮饭。|I 和 am 搭档|正在做|rt21-0
2|1|He _ learning a song.|is|are|他正在学唱歌。|he 指一个人|正在做|rt21-1
2|1|They _ flying a kite.|are|is|他们正在放风筝。|他们用 are|正在做|rt21-2
2|2|There _ a goat.|is|are|有一只山羊。|a 或 an 开头用 is|表示有|rt22-0
2|2|There _ three lobsters.|are|is|有三只龙虾。|复数搭配 are|表示有|rt22-1
2|2|_ there a card?|Is|Are|有卡片吗？|只问一件用 Is|表示有|rt22-2
2|2|_ there any toy trains?|Are|Is|这里有玩具火车吗？|any 加复数用 Are|表示有|rt22-3
2|2|We _ have a camel.|don't|doesn't|我们没有骆驼。|we 用短形式 don't|说否定|rt22-4
2|2|She _ eat apples.|doesn't|don't|她不吃苹果。|she 否定用 doesn't|说否定|rt22-5
2|2|My brother _ like pears.|doesn't|don't|我弟弟不喜欢梨。|弟弟是一个人|说否定|rt22-6
2|2|They _ tell stories.|don't|doesn't|他们不讲故事。|they 用 don't|说否定|rt22-7
2|2|He doesn't _ a letter.|write|writes|他不写信。|否定后用原形|说否定|rt22-8
2|2|Do you _ a watch?|want|wants|你想要一块手表吗？|想要某物用 want|常用搭配|rt22-9
2|2|These teddy bears _ new.|are|is|这些玩具熊是新的。|复数物品用 are|常用搭配|rt22-10
2|2|Can I have _ egg?|one|three|能给我一枚鸡蛋吗？|表示一个用单数|常用搭配|rt22-11
2|2|I _ two pencil cases.|need|needs|我需要两个铅笔盒。|主语是我，用 need|表达需要|rt22-12
2|2|These chicks _ cute.|are|is|这些小鸡很可爱。|这些动物不止一只|复数判断|rt22-14
2|2|_ he writing stories?|Is|Are|他正在写故事吗？|he 后面是 is|正在做|rt22-15
2|2|We _ riding a bike.|are|is|我们正在骑自行车。|we 后面用 are|正在做|rt22-16
2|2|She _ a singer.|is|am|她是一名歌手。|职业是一个人用 is|介绍职业|rt22-17
2|2|They _ pilots.|are|is|他们是飞行员。|职业是复数用 are|介绍职业|rt22-18
2|2|We see _ woodpeckers.|four|one|我们看见四只啄木鸟。|four 后用复数|数一数|rt22-19
2|2|There _ a parrot.|is|are|有一只鹦鹉。|a 或 an 开头用 is|表示有|rt22-0
2|2|There _ three sharks.|are|is|有三条鲨鱼。|复数搭配 are|表示有|rt22-1
2|2|_ there a door?|Is|Are|有门吗？|只问一件用 Is|表示有|rt22-2
2|2|_ there any umbrellas?|Are|Is|这里有伞吗？|any 加复数用 Are|表示有|rt22-3
2|2|We _ have an elephant.|don't|doesn't|我们没有大象。|we 用短形式 don't|说否定|rt22-4
2|2|She _ eat hot dogs.|doesn't|don't|她不吃热狗。|she 否定用 doesn't|说否定|rt22-5
2|2|My brother _ like pies.|doesn't|don't|我弟弟不喜欢馅饼。|弟弟是一个人|说否定|rt22-6
2|2|They _ speak English.|don't|doesn't|他们不说英语。|they 用 don't|说否定|rt22-7
2|2|He doesn't _ the windows.|clean|cleans|他不擦窗户。|否定后用原形|说否定|rt22-8
2|2|Do you _ a gift?|want|wants|你想要一份礼物吗？|想要某物用 want|常用搭配|rt22-9
2|2|These clocks _ new.|are|is|这些钟是新的。|复数物品用 are|常用搭配|rt22-10
2|2|Can I have _ peach?|one|three|能给我一个桃子吗？|表示一个用单数|常用搭配|rt22-11
2|2|I _ two balls.|need|needs|我需要两个球。|主语是我，用 need|表达需要|rt22-12
2|2|These goats _ cute.|are|is|这些山羊很可爱。|这些动物不止一只|复数判断|rt22-14
2|2|_ he swimming?|Is|Are|他正在游泳吗？|he 后面是 is|正在做|rt22-15
2|2|We _ singing a song.|are|is|我们正在唱歌。|we 后面用 are|正在做|rt22-16
2|2|She _ a worker.|is|am|她是一名工人。|职业是一个人用 is|介绍职业|rt22-17
2|2|They _ swimmers.|are|is|他们是游泳运动员。|职业是复数用 are|介绍职业|rt22-18
2|2|We see _ shells.|four|one|我们看见四枚贝壳。|four 后用复数|数一数|rt22-19
2|2|There _ a zebra.|is|are|有一匹斑马。|a 或 an 开头用 is|表示有|rt22-0
2|2|There _ three ladybugs.|are|is|有三只瓢虫。|复数搭配 are|表示有|rt22-1
2|2|_ there a pencil?|Is|Are|有铅笔吗？|只问一件用 Is|表示有|rt22-2
2|2|_ there any blocks?|Are|Is|这里有积木吗？|any 加复数用 Are|表示有|rt22-3
2|2|We _ have a kitten.|don't|doesn't|我们没有小猫。|we 用短形式 don't|说否定|rt22-4
2|2|She _ eat cherries.|doesn't|don't|她不吃樱桃。|she 否定用 doesn't|说否定|rt22-5
2|2|My brother _ like carrots.|doesn't|don't|我弟弟不喜欢胡萝卜。|弟弟是一个人|说否定|rt22-6
2|2|They _ cook a meal.|don't|doesn't|他们不做饭。|they 用 don't|说否定|rt22-7
2|2|He doesn't _ the plants.|water|waters|他不给植物浇水。|否定后用原形|说否定|rt22-8
2|2|Do you _ a bag?|want|wants|你想要一个包吗？|想要某物用 want|常用搭配|rt22-9
2|2|These toy trains _ new.|are|is|这些玩具火车是新的。|复数物品用 are|常用搭配|rt22-10
2|2|Can I have _ melon?|one|three|能给我一个甜瓜吗？|表示一个用单数|常用搭配|rt22-11
2|2|I _ two toy cars.|need|needs|我需要两辆玩具车。|主语是我，用 need|表达需要|rt22-12
2|2|She _ a gift.|needs|need|她需要一份礼物。|主语是她，动词加 s|表达需要|rt22-13
2|2|These foxes _ cute.|are|is|这些狐狸很可爱。|这些动物不止一只|复数判断|rt22-14
2|2|_ he making cakes?|Is|Are|他正在做蛋糕吗？|he 后面是 is|正在做|rt22-15
2|2|We _ cooking rice.|are|is|我们正在煮饭。|we 后面用 are|正在做|rt22-16
2|2|She _ a nurse.|is|am|她是一名护士。|职业是一个人用 is|介绍职业|rt22-17
2|2|They _ dentists.|are|is|他们是牙医。|职业是复数用 are|介绍职业|rt22-18
2|2|We see _ butterflies.|four|one|我们看见四只蝴蝶。|four 后用复数|数一数|rt22-19
2|2|There _ a frog.|is|are|有一只青蛙。|a 或 an 开头用 is|表示有|rt22-0
2|2|There _ three ships.|are|is|有三艘轮船。|复数搭配 are|表示有|rt22-1
2|2|_ there a computer?|Is|Are|有电脑吗？|只问一件用 Is|表示有|rt22-2
2|2|_ there any toy cars?|Are|Is|这里有玩具车吗？|any 加复数用 Are|表示有|rt22-3
2|2|We _ have a lion.|don't|doesn't|我们没有狮子。|we 用短形式 don't|说否定|rt22-4
2|2|She _ eat cucumbers.|doesn't|don't|她不吃黄瓜。|she 否定用 doesn't|说否定|rt22-5
2|2|My brother _ like mushrooms.|doesn't|don't|我弟弟不喜欢蘑菇。|弟弟是一个人|说否定|rt22-6
2|2|They _ play chess.|don't|doesn't|他们不下国际象棋。|they 用 don't|说否定|rt22-7
2|2|He doesn't _ math.|study|studies|他不学数学。|否定后用原形|说否定|rt22-8
2|2|Do you _ a book?|want|wants|你想要一本书吗？|想要某物用 want|常用搭配|rt22-9
2|2|These drums _ new.|are|is|这些鼓是新的。|复数物品用 are|常用搭配|rt22-10
2|2|Can I have _ sandwich?|one|three|能给我一个三明治吗？|表示一个用单数|常用搭配|rt22-11
2|2|I _ two brushes.|need|needs|我需要两支画笔。|主语是我，用 need|表达需要|rt22-12
2|2|These owls _ cute.|are|is|这些猫头鹰很可爱。|这些动物不止一只|复数判断|rt22-14
2|2|_ he playing tennis?|Is|Are|他正在打网球吗？|he 后面是 is|正在做|rt22-15
2|2|We _ building a tower.|are|is|我们正在搭高塔。|we 后面用 are|正在做|rt22-16
2|2|She _ a doctor.|is|am|她是一名医生。|职业是一个人用 is|介绍职业|rt22-17
2|2|They _ artists.|are|is|他们是画家。|职业是复数用 are|介绍职业|rt22-18
2|2|We see _ ladybugs.|four|one|我们看见四只瓢虫。|four 后用复数|数一数|rt22-19
2|2|There _ a panda.|is|are|有一只熊猫。|a 或 an 开头用 is|表示有|rt22-0
2|2|There _ three bees.|are|is|有三只蜜蜂。|复数搭配 are|表示有|rt22-1
2|2|_ there a radio?|Is|Are|有收音机吗？|只问一件用 Is|表示有|rt22-2
2|2|_ there any balls?|Are|Is|这里有球吗？|any 加复数用 Are|表示有|rt22-3
2|2|We _ have a dog.|don't|doesn't|我们没有狗。|we 用短形式 don't|说否定|rt22-4
2|2|She _ eat watermelons.|doesn't|don't|她不吃西瓜。|she 否定用 doesn't|说否定|rt22-5
2|2|My brother _ like cucumbers.|doesn't|don't|我弟弟不喜欢黄瓜。|弟弟是一个人|说否定|rt22-6
2|2|They _ draw a map.|don't|doesn't|他们不画地图。|they 用 don't|说否定|rt22-7
2|2|He doesn't _ a puzzle.|do|does|他不拼拼图。|否定后用原形|说否定|rt22-8
2|2|Do you _ a spoon?|want|wants|你想要一把勺子吗？|想要某物用 want|常用搭配|rt22-9
2|2|These puppets _ new.|are|is|这些手偶是新的。|复数物品用 are|常用搭配|rt22-10
2|2|Can I have _ pizza?|one|three|能给我一张披萨吗？|表示一个用单数|常用搭配|rt22-11
2|2|I _ two cards.|need|needs|我需要两张卡片。|主语是我，用 need|表达需要|rt22-12
2|2|These otters _ cute.|are|is|这些水獭很可爱。|这些动物不止一只|复数判断|rt22-14
2|2|_ he painting?|Is|Are|他正在画画吗？|he 后面是 is|正在做|rt22-15
2|2|We _ telling a joke.|are|is|我们正在讲笑话。|we 后面用 are|正在做|rt22-16
2|2|She _ a swimmer.|is|am|她是一名游泳运动员。|职业是一个人用 is|介绍职业|rt22-17
2|2|They _ vets.|are|is|他们是兽医。|职业是复数用 are|介绍职业|rt22-18
2|2|We see _ ships.|four|one|我们看见四艘轮船。|four 后用复数|数一数|rt22-19
2|2|There _ a lion.|is|are|有一头狮子。|a 或 an 开头用 is|表示有|rt22-0
2|2|There _ three lizards.|are|is|有三只蜥蜴。|复数搭配 are|表示有|rt22-1
2|2|_ there a TV?|Is|Are|有电视机吗？|只问一件用 Is|表示有|rt22-2
2|2|_ there any dolls?|Are|Is|这里有玩偶吗？|any 加复数用 Are|表示有|rt22-3
2|2|We _ have a duck.|don't|doesn't|我们没有鸭子。|we 用短形式 don't|说否定|rt22-4
2|2|She _ eat pears.|doesn't|don't|她不吃梨。|she 否定用 doesn't|说否定|rt22-5
2|2|My brother _ like lemons.|doesn't|don't|我弟弟不喜欢柠檬。|弟弟是一个人|说否定|rt22-6
2|2|They _ watch a movie.|don't|doesn't|他们不看电影。|they 用 don't|说否定|rt22-7
2|2|He doesn't _ the floor.|sweep|sweeps|他不扫地。|否定后用原形|说否定|rt22-8
2|2|Do you _ a map?|want|wants|你想要一张地图吗？|想要某物用 want|常用搭配|rt22-9
2|2|These kites _ new.|are|is|这些风筝是新的。|复数物品用 are|常用搭配|rt22-10
2|2|Can I have _ apple?|one|three|能给我一个苹果吗？|表示一个用单数|常用搭配|rt22-11
2|2|I _ two pens.|need|needs|我需要两支钢笔。|主语是我，用 need|表达需要|rt22-12
2|2|She _ a ring.|needs|need|她需要一枚戒指。|主语是她，动词加 s|表达需要|rt22-13
2|2|These kittens _ cute.|are|is|这些小猫很可爱。|这些动物不止一只|复数判断|rt22-14
2|2|_ he skipping?|Is|Are|他正在跳绳吗？|he 后面是 is|正在做|rt22-15
2|2|We _ buying a gift.|are|is|我们正在买礼物。|we 后面用 are|正在做|rt22-16
2|2|She _ a vet.|is|am|她是一名兽医。|职业是一个人用 is|介绍职业|rt22-17
2|2|They _ teachers.|are|is|他们是老师。|职业是复数用 are|介绍职业|rt22-18
2|2|We see _ octopuses.|four|one|我们看见四只章鱼。|four 后用复数|数一数|rt22-19
2|2|There _ an elephant.|is|are|有一头大象。|a 或 an 开头用 is|表示有|rt22-0
2|2|There _ three seagulls.|are|is|有三只海鸥。|复数搭配 are|表示有|rt22-1
2|2|_ there a shelf?|Is|Are|有架子吗？|只问一件用 Is|表示有|rt22-2
2|2|_ there any sweaters?|Are|Is|这里有毛衣吗？|any 加复数用 Are|表示有|rt22-3
2|2|We _ have a parrot.|don't|doesn't|我们没有鹦鹉。|we 用短形式 don't|说否定|rt22-4
2|2|She _ eat pancakes.|doesn't|don't|她不吃煎饼。|she 否定用 doesn't|说否定|rt22-5
2|2|My brother _ like tomatoes.|doesn't|don't|我弟弟不喜欢番茄。|弟弟是一个人|说否定|rt22-6
2|2|They _ tell a joke.|don't|doesn't|他们不讲笑话。|they 用 don't|说否定|rt22-7
2|2|He doesn't _ the birds.|feed|feeds|他不喂鸟。|否定后用原形|说否定|rt22-8
2|2|Do you _ a doll?|want|wants|你想要一个玩偶吗？|想要某物用 want|常用搭配|rt22-9
2|2|These radios _ new.|are|is|这些收音机是新的。|复数物品用 are|常用搭配|rt22-10
2|2|Can I have _ banana?|one|three|能给我一根香蕉吗？|表示一个用单数|常用搭配|rt22-11
2|2|I _ two puppets.|need|needs|我需要两个手偶。|主语是我，用 need|表达需要|rt22-12
2|2|She _ a watch.|needs|need|她需要一块手表。|主语是她，动词加 s|表达需要|rt22-13
2|2|These zebras _ cute.|are|is|这些斑马很可爱。|这些动物不止一只|复数判断|rt22-14
2|2|_ he skating?|Is|Are|他正在滑冰吗？|he 后面是 is|正在做|rt22-15
2|2|We _ doing magic.|are|is|我们正在变魔术。|we 后面用 are|正在做|rt22-16
2|2|She _ a writer.|is|am|她是一名作家。|职业是一个人用 is|介绍职业|rt22-17
2|2|They _ doctors.|are|is|他们是医生。|职业是复数用 are|介绍职业|rt22-18
2|2|We see _ seagulls.|four|one|我们看见四只海鸥。|four 后用复数|数一数|rt22-19
2|2|There _ a cow.|is|are|有一头奶牛。|a 或 an 开头用 is|表示有|rt22-0
2|2|There _ three boats.|are|is|有三艘小船。|复数搭配 are|表示有|rt22-1
2|2|_ there a chair?|Is|Are|有椅子吗？|只问一件用 Is|表示有|rt22-2
2|2|_ there any hats?|Are|Is|这里有帽子吗？|any 加复数用 Are|表示有|rt22-3
2|2|We _ have a frog.|don't|doesn't|我们没有青蛙。|we 用短形式 don't|说否定|rt22-4
2|2|She _ eat kiwis.|doesn't|don't|她不吃猕猴桃。|she 否定用 doesn't|说否定|rt22-5
2|2|My brother _ like pineapples.|doesn't|don't|我弟弟不喜欢菠萝。|弟弟是一个人|说否定|rt22-6
2|2|They _ play the drums.|don't|doesn't|他们不打鼓。|they 用 don't|说否定|rt22-7
2|2|He doesn't _ a picture.|draw|draws|他不画画。|否定后用原形|说否定|rt22-8
2|2|Do you _ a bottle?|want|wants|你想要一个瓶子吗？|想要某物用 want|常用搭配|rt22-9
2|2|These desks _ new.|are|is|这些书桌是新的。|复数物品用 are|常用搭配|rt22-10
2|2|Can I have _ kiwi?|one|three|能给我一个猕猴桃吗？|表示一个用单数|常用搭配|rt22-11
2|2|I _ two stamps.|need|needs|我需要两枚邮票。|主语是我，用 need|表达需要|rt22-12
2|2|She _ a key.|needs|need|她需要一把钥匙。|主语是她，动词加 s|表达需要|rt22-13
2|2|These seals _ cute.|are|is|这些海豹很可爱。|这些动物不止一只|复数判断|rt22-14
2|2|_ he walking?|Is|Are|他正在走路吗？|he 后面是 is|正在做|rt22-15
2|2|We _ catching a ball.|are|is|我们正在接球。|we 后面用 are|正在做|rt22-16
2|2|She _ a teacher.|is|am|她是一名老师。|职业是一个人用 is|介绍职业|rt22-17
2|2|They _ cooks.|are|is|他们是厨师。|职业是复数用 are|介绍职业|rt22-18
2|2|We see _ swans.|four|one|我们看见四只天鹅。|four 后用复数|数一数|rt22-19
2|2|There _ a camel.|is|are|有一头骆驼。|a 或 an 开头用 is|表示有|rt22-0
2|2|There _ three eagles.|are|is|有三只鹰。|复数搭配 are|表示有|rt22-1
2|2|_ there a sticker?|Is|Are|有贴纸吗？|只问一件用 Is|表示有|rt22-2
2|2|_ there any boots?|Are|Is|这里有靴子吗？|any 加复数用 Are|表示有|rt22-3
2|2|We _ have a zebra.|don't|doesn't|我们没有斑马。|we 用短形式 don't|说否定|rt22-4
2|2|She _ eat melons.|doesn't|don't|她不吃甜瓜。|she 否定用 doesn't|说否定|rt22-5
2|2|My brother _ like cookies.|doesn't|don't|我弟弟不喜欢饼干。|弟弟是一个人|说否定|rt22-6
2|2|They _ take photos.|don't|doesn't|他们不拍照。|they 用 don't|说否定|rt22-7
2|2|He doesn't _ lunch.|make|makes|他不做午饭。|否定后用原形|说否定|rt22-8
2|2|Do you _ a pencil case?|want|wants|你想要一个铅笔盒吗？|想要某物用 want|常用搭配|rt22-9
2|2|These toy boats _ new.|are|is|这些玩具船是新的。|复数物品用 are|常用搭配|rt22-10
2|2|Can I have _ coconut?|one|three|能给我一个椰子吗？|表示一个用单数|常用搭配|rt22-11
2|2|I _ two pictures.|need|needs|我需要两幅画。|主语是我，用 need|表达需要|rt22-12
2|2|She _ a spoon.|needs|need|她需要一把勺子。|主语是她，动词加 s|表达需要|rt22-13
2|2|These camels _ cute.|are|is|这些骆驼很可爱。|这些动物不止一只|复数判断|rt22-14
2|2|_ he telling stories?|Is|Are|他正在讲故事吗？|he 后面是 is|正在做|rt22-15
2|2|We _ playing the drums.|are|is|我们正在打鼓。|we 后面用 are|正在做|rt22-16
2|2|She _ a dancer.|is|am|她是一名舞者。|职业是一个人用 is|介绍职业|rt22-17
2|2|They _ dancers.|are|is|他们是舞者。|职业是复数用 are|介绍职业|rt22-18
2|2|We see _ boats.|four|one|我们看见四艘小船。|four 后用复数|数一数|rt22-19
2|2|There _ a bird.|is|are|有一只鸟。|a 或 an 开头用 is|表示有|rt22-0
2|2|There _ three shells.|are|is|有三枚贝壳。|复数搭配 are|表示有|rt22-1
2|2|_ there a bed?|Is|Are|有床吗？|只问一件用 Is|表示有|rt22-2
2|2|_ there any scarves?|Are|Is|这里有围巾吗？|any 加复数用 Are|表示有|rt22-3
2|2|We _ have an otter.|don't|doesn't|我们没有水獭。|we 用短形式 don't|说否定|rt22-4
2|2|She _ eat pumpkins.|doesn't|don't|她不吃南瓜。|she 否定用 doesn't|说否定|rt22-5
2|2|My brother _ like oranges.|doesn't|don't|我弟弟不喜欢橙子。|弟弟是一个人|说否定|rt22-6
2|2|They _ draw cats.|don't|doesn't|他们不画猫。|they 用 don't|说否定|rt22-7
2|2|He doesn't _ the dog.|feed|feeds|他不喂狗。|否定后用原形|说否定|rt22-8
2|2|Do you _ a fan?|want|wants|你想要一把扇子吗？|想要某物用 want|常用搭配|rt22-9
2|2|These mirrors _ new.|are|is|这些镜子是新的。|复数物品用 are|常用搭配|rt22-10
2|2|Can I have _ cookie?|one|three|能给我一块饼干吗？|表示一个用单数|常用搭配|rt22-11
2|2|I _ two toy trains.|need|needs|我需要两列玩具火车。|主语是我，用 need|表达需要|rt22-12
2|2|She _ a teddy bear.|needs|need|她需要一只玩具熊。|主语是她，动词加 s|表达需要|rt22-13
2|2|These monkeys _ cute.|are|is|这些猴子很可爱。|这些动物不止一只|复数判断|rt22-14
2|2|_ he singing?|Is|Are|他正在唱歌吗？|he 后面是 is|正在做|rt22-15
2|2|She _ a pilot.|is|am|她是一名飞行员。|职业是一个人用 is|介绍职业|rt22-17
2|2|They _ farmers.|are|is|他们是农民。|职业是复数用 are|介绍职业|rt22-18
2|2|We see _ squirrels.|four|one|我们看见四只松鼠。|four 后用复数|数一数|rt22-19
2|2|There _ a duck.|is|are|有一只鸭子。|a 或 an 开头用 is|表示有|rt22-0
2|2|There _ three islands.|are|is|有三座岛。|复数搭配 are|表示有|rt22-1
2|2|_ there a book?|Is|Are|有书吗？|只问一件用 Is|表示有|rt22-2
2|2|_ there any robots?|Are|Is|这里有机器人吗？|any 加复数用 Are|表示有|rt22-3
2|2|We _ have a bird.|don't|doesn't|我们没有鸟。|we 用短形式 don't|说否定|rt22-4
2|2|She _ eat pineapples.|doesn't|don't|她不吃菠萝。|she 否定用 doesn't|说否定|rt22-5
2|2|My brother _ like strawberries.|doesn't|don't|我弟弟不喜欢草莓。|弟弟是一个人|说否定|rt22-6
2|2|They _ play the piano.|don't|doesn't|他们不弹钢琴。|they 用 don't|说否定|rt22-7
2|2|He doesn't _ the story.|finish|finishes|他不写完故事。|否定后用原形|说否定|rt22-8
2|2|Do you _ a brush?|want|wants|你想要一支画笔吗？|想要某物用 want|常用搭配|rt22-9
2|2|These tops _ new.|are|is|这些陀螺是新的。|复数物品用 are|常用搭配|rt22-10
2|2|Can I have _ cake?|one|three|能给我一个蛋糕吗？|表示一个用单数|常用搭配|rt22-11
2|2|I _ two blocks.|need|needs|我需要两块积木。|主语是我，用 need|表达需要|rt22-12
2|2|She _ a bowl.|needs|need|她需要一个碗。|主语是她，动词加 s|表达需要|rt22-13
2|2|These kangaroos _ cute.|are|is|这些袋鼠很可爱。|这些动物不止一只|复数判断|rt22-14
2|2|_ he cooking rice?|Is|Are|他正在煮饭吗？|he 后面是 is|正在做|rt22-15
2|2|We _ visiting the zoo.|are|is|我们正在逛动物园。|we 后面用 are|正在做|rt22-16
2|2|She _ an artist.|is|am|她是一名画家。|职业是一个人用 is|介绍职业|rt22-17
2|2|They _ workers.|are|is|他们是工人。|职业是复数用 are|介绍职业|rt22-18
2|2|We see _ pearls.|four|one|我们看见四颗珍珠。|four 后用复数|数一数|rt22-19
2|2|There _ a giraffe.|is|are|有一只长颈鹿。|a 或 an 开头用 is|表示有|rt22-0
2|2|There _ three swans.|are|is|有三只天鹅。|复数搭配 are|表示有|rt22-1
2|2|_ there a box?|Is|Are|有盒子吗？|只问一件用 Is|表示有|rt22-2
2|2|_ there any caps?|Are|Is|这里有鸭舌帽吗？|any 加复数用 Are|表示有|rt22-3
2|2|We _ have a goat.|don't|doesn't|我们没有山羊。|we 用短形式 don't|说否定|rt22-4
2|2|She _ eat peaches.|doesn't|don't|她不吃桃子。|she 否定用 doesn't|说否定|rt22-5
2|2|My brother _ like cakes.|doesn't|don't|我弟弟不喜欢蛋糕。|弟弟是一个人|说否定|rt22-6
2|2|They _ play tennis.|don't|doesn't|他们不打网球。|they 用 don't|说否定|rt22-7
2|2|Do you _ a top?|want|wants|你想要一个陀螺吗？|想要某物用 want|常用搭配|rt22-9
2|2|These windows _ new.|are|is|这些窗是新的。|复数物品用 are|常用搭配|rt22-10
2|2|Can I have _ pumpkin?|one|three|能给我一个南瓜吗？|表示一个用单数|常用搭配|rt22-11
2|2|I _ two robots.|need|needs|我需要两个机器人。|主语是我，用 need|表达需要|rt22-12
2|2|These hens _ cute.|are|is|这些母鸡很可爱。|这些动物不止一只|复数判断|rt22-14
2|2|_ he reading?|Is|Are|他正在阅读吗？|he 后面是 is|正在做|rt22-15
2|2|We _ writing stories.|are|is|我们正在写故事。|we 后面用 are|正在做|rt22-16
2|2|She _ an actor.|is|am|她是一名演员。|职业是一个人用 is|介绍职业|rt22-17
2|2|They _ actors.|are|is|他们是演员。|职业是复数用 are|介绍职业|rt22-18
2|2|We see _ dolphins.|four|one|我们看见四只海豚。|four 后用复数|数一数|rt22-19
2|2|There _ a wolf.|is|are|有一匹狼。|a 或 an 开头用 is|表示有|rt22-0
2|2|There _ three pearls.|are|is|有三颗珍珠。|复数搭配 are|表示有|rt22-1
2|2|_ there a pencil case?|Is|Are|有铅笔盒吗？|只问一件用 Is|表示有|rt22-2
2|2|_ there any socks?|Are|Is|这里有袜子吗？|any 加复数用 Are|表示有|rt22-3
2|2|We _ have a giraffe.|don't|doesn't|我们没有长颈鹿。|we 用短形式 don't|说否定|rt22-4
2|2|She _ eat lemons.|doesn't|don't|她不吃柠檬。|she 否定用 doesn't|说否定|rt22-5
2|2|My brother _ like grapes.|doesn't|don't|我弟弟不喜欢葡萄。|弟弟是一个人|说否定|rt22-6
2|2|They _ sing a song.|don't|doesn't|他们不唱歌。|they 用 don't|说否定|rt22-7
2|2|He doesn't _ the dishes.|wash|washes|他不洗碗。|否定后用原形|说否定|rt22-8
2|2|Do you _ a bell?|want|wants|你想要一个铃铛吗？|想要某物用 want|常用搭配|rt22-9
2|2|These toys _ new.|are|is|这些玩具是新的。|复数物品用 are|常用搭配|rt22-10
2|2|Can I have _ plum?|one|three|能给我一个李子吗？|表示一个用单数|常用搭配|rt22-11
2|2|I _ two stickers.|need|needs|我需要两张贴纸。|主语是我，用 need|表达需要|rt22-12
2|2|These elephants _ cute.|are|is|这些大象很可爱。|这些动物不止一只|复数判断|rt22-14
2|2|We _ picking apples.|are|is|我们正在摘苹果。|we 后面用 are|正在做|rt22-16
2|2|She _ a driver.|is|am|她是一名司机。|职业是一个人用 is|介绍职业|rt22-17
2|2|They _ writers.|are|is|他们是作家。|职业是复数用 are|介绍职业|rt22-18
2|2|We see _ lobsters.|four|one|我们看见四只龙虾。|four 后用复数|数一数|rt22-19
2|2|There _ a bear.|is|are|有一只熊。|a 或 an 开头用 is|表示有|rt22-0
2|2|There _ three squirrels.|are|is|有三只松鼠。|复数搭配 are|表示有|rt22-1
2|2|_ there an eraser?|Is|Are|有橡皮吗？|只问一件用 Is|表示有|rt22-2
2|2|_ there any skirts?|Are|Is|这里有裙子吗？|any 加复数用 Are|表示有|rt22-3
2|2|We _ have a fox.|don't|doesn't|我们没有狐狸。|we 用短形式 don't|说否定|rt22-4
2|2|She _ eat cookies.|doesn't|don't|她不吃饼干。|she 否定用 doesn't|说否定|rt22-5
2|2|My brother _ like melons.|doesn't|don't|我弟弟不喜欢甜瓜。|弟弟是一个人|说否定|rt22-6
2|2|They _ build a tower.|don't|doesn't|他们不搭高塔。|they 用 don't|说否定|rt22-7
2|2|He doesn't _ a card.|make|makes|他不做贺卡。|否定后用原形|说否定|rt22-8
2|2|Do you _ a sticker?|want|wants|你想要一张贴纸吗？|想要某物用 want|常用搭配|rt22-9
2|2|These toy cars _ new.|are|is|这些玩具车是新的。|复数物品用 are|常用搭配|rt22-10
2|2|Can I have _ cherry?|one|three|能给我一颗樱桃吗？|表示一个用单数|常用搭配|rt22-11
2|2|I _ two balloons.|need|needs|我需要两个气球。|主语是我，用 need|表达需要|rt22-12
2|2|She _ a bottle.|needs|need|她需要一个瓶子。|主语是她，动词加 s|表达需要|rt22-13
2|2|These giraffes _ cute.|are|is|这些长颈鹿很可爱。|这些动物不止一只|复数判断|rt22-14
2|2|_ he drawing cats?|Is|Are|他正在画猫吗？|he 后面是 is|正在做|rt22-15
2|2|We _ climbing a tree.|are|is|我们正在爬树。|we 后面用 are|正在做|rt22-16
2|2|She _ a dentist.|is|am|她是一名牙医。|职业是一个人用 is|介绍职业|rt22-17
2|2|They _ drivers.|are|is|他们是司机。|职业是复数用 are|介绍职业|rt22-18
2|2|We see _ sharks.|four|one|我们看见四条鲨鱼。|four 后用复数|数一数|rt22-19
2|2|There _ a kitten.|is|are|有一只小猫。|a 或 an 开头用 is|表示有|rt22-0
2|2|There _ three woodpeckers.|are|is|有三只啄木鸟。|复数搭配 are|表示有|rt22-1
2|2|_ there a picture?|Is|Are|有画吗？|只问一件用 Is|表示有|rt22-2
2|2|_ there any puppets?|Are|Is|这里有手偶吗？|any 加复数用 Are|表示有|rt22-3
2|2|We _ have a chick.|don't|doesn't|我们没有小鸡。|we 用短形式 don't|说否定|rt22-4
3|0|_ you ever play soccer?|Do|Does|你有时会踢足球吗？|问你时用 Do|一般疑问|rt30-0
3|0|_ your sister tell stories?|Does|Do|你的姐姐会讲故事吗？|问一个人时用 Does|一般疑问|rt30-1
3|0|My brother often _ a letter.|writes|write|我的哥哥经常写信。|经常做，单数主语动词变形|动词变化|rt30-2
3|0|We often _ the windows.|clean|cleans|我们经常擦窗户。|we 后面动词用原形|动词变化|rt30-3
3|0|Does he ever _ magic?|do|does|他有时会变魔术吗？|Does 已经变过，后面用原形|动词变化|rt30-4
3|0|They _ a horse on Sundays.|ride|rides|他们每周日骑马。|周日做，they 后用原形|动词变化|rt30-5
3|0|_ your friends like tennis?|Do|Does|你的朋友们喜欢网球吗？|问同学们，用 Do|日常喜好|rt30-6
3|0|He _ soccer best.|likes|like|他最喜欢足球。|他最喜欢，动词加 s|日常喜好|rt30-7
3|0|Each cucumber _ fresh.|is|are|每根黄瓜都很新鲜。|each 后面只说一个|一件与多件|rt30-8
3|0|Your umbrellas _ on the bed.|are|is|你的伞在床上。|复数主语搭配 are|一件与多件|rt30-9
3|0|My teddy bear _ in the box.|is|are|我的玩具熊在盒子里。|一个东西用 is|一件与多件|rt30-10
3|0|Is your dad _ singer?|a|an|你爸爸是歌手吗？|听职业开头的音|介绍职业|rt30-11
3|0|I can draw _ pearl.|a|an|我会画珍珠。|听下一个词的开头|小小冠词|rt30-12
3|0|_ much is the top?|How|Who|这个陀螺多少钱？|how much 用来问价钱|常用疑问|rt30-13
3|0|Where _ my dentist now?|is|are|我的牙医现在在哪儿？|问一位家人用 is|指人问句|rt30-14
3|0|Can your friend _ chess?|play|plays|你的朋友会下国际象棋吗？|can 后用原形|本领问句|rt30-15
3|0|He usually _ the question.|answers|answer|他通常回答问题。|he 后习惯动作变形|日常喜好|rt30-16
3|0|_ your uncle like apples?|Does|Do|你的叔叔喜欢苹果吗？|一个人时用 Does|一般疑问|rt30-17
3|0|My friend _ a toy.|needs|need|我的朋友需要一件玩具。|单数主语用 needs|表达需要|rt30-18
3|0|_ they have a monkey?|Do|Does|他们有猴子吗？|they 前用 Do|一般疑问|rt30-19
3|0|_ you ever cook a meal?|Do|Does|你有时会做饭吗？|问你时用 Do|一般疑问|rt30-0
3|0|_ your sister feed the birds?|Does|Do|你的姐姐会喂鸟吗？|问一个人时用 Does|一般疑问|rt30-1
3|0|My brother often _ out the trash.|takes|take|我的哥哥经常倒垃圾。|经常做，单数主语动词变形|动词变化|rt30-2
3|0|We often _ the clothes.|fold|folds|我们经常叠衣服。|we 后面动词用原形|动词变化|rt30-3
3|0|Does he ever _ soccer?|play|plays|他有时会踢足球吗？|Does 已经变过，后面用原形|动词变化|rt30-4
3|0|They _ a train on Sundays.|take|takes|他们每周日坐火车。|周日做，they 后用原形|动词变化|rt30-5
3|0|_ your friends like volleyball?|Do|Does|你的朋友们喜欢排球吗？|问同学们，用 Do|日常喜好|rt30-6
3|0|He _ badminton best.|likes|like|他最喜欢羽毛球。|他最喜欢，动词加 s|日常喜好|rt30-7
3|0|Each sandwich _ fresh.|is|are|每个三明治都很新鲜。|each 后面只说一个|一件与多件|rt30-8
3|0|Your pencils _ on the bed.|are|is|你的铅笔在床上。|复数主语搭配 are|一件与多件|rt30-9
3|0|My gift _ in the box.|is|are|我的礼物在盒子里。|一个东西用 is|一件与多件|rt30-10
3|0|Is your dad _ vet?|a|an|你爸爸是兽医吗？|听职业开头的音|介绍职业|rt30-11
3|0|I can draw _ whale.|a|an|我会画鲸。|听下一个词的开头|小小冠词|rt30-12
3|0|_ much is the sticker?|How|Who|这张贴纸多少钱？|how much 用来问价钱|常用疑问|rt30-13
3|0|Where _ my pilot now?|is|are|我的飞行员现在在哪儿？|问一位家人用 is|指人问句|rt30-14
3|0|Can your friend _ cakes?|make|makes|你的朋友会做蛋糕吗？|can 后用原形|本领问句|rt30-15
3|0|He usually _ bread.|bakes|bake|他通常烤面包。|he 后习惯动作变形|日常喜好|rt30-16
3|0|_ your little brother like apples?|Does|Do|你的弟弟喜欢苹果吗？|一个人时用 Does|一般疑问|rt30-17
3|0|My friend _ a puzzle.|needs|need|我的朋友需要一盒拼图。|单数主语用 needs|表达需要|rt30-18
3|0|_ they have a bird?|Do|Does|他们有鸟吗？|they 前用 Do|一般疑问|rt30-19
3|0|_ you ever do magic?|Do|Does|你有时会变魔术吗？|问你时用 Do|一般疑问|rt30-0
3|0|_ your sister clean the windows?|Does|Do|你的姐姐会擦窗户吗？|问一个人时用 Does|一般疑问|rt30-1
3|0|My brother often _ lunch.|makes|make|我的哥哥经常做午饭。|经常做，单数主语动词变形|动词变化|rt30-2
3|0|We often _ stories.|tell|tells|我们经常讲故事。|we 后面动词用原形|动词变化|rt30-3
3|0|Does he ever _ songs?|sing|sings|他有时会唱歌吗？|Does 已经变过，后面用原形|动词变化|rt30-4
3|0|They _ a map on Sundays.|draw|draws|他们每周日画地图。|周日做，they 后用原形|动词变化|rt30-5
3|0|_ your friends like computer science?|Do|Does|你的朋友们喜欢计算机科学吗？|问同学们，用 Do|日常喜好|rt30-6
3|0|He _ Spanish best.|likes|like|他最喜欢西班牙语。|他最喜欢，动词加 s|日常喜好|rt30-7
3|0|Each strawberry _ fresh.|is|are|每颗草莓都很新鲜。|each 后面只说一个|一件与多件|rt30-8
3|0|Your crayons _ on the bed.|are|is|你的蜡笔在床上。|复数主语搭配 are|一件与多件|rt30-9
3|0|My drum _ in the box.|is|are|我的鼓在盒子里。|一个东西用 is|一件与多件|rt30-10
3|0|Is your dad _ scientist?|a|an|你爸爸是科学家吗？|听职业开头的音|介绍职业|rt30-11
3|0|I can draw _ seagull.|a|an|我会画海鸥。|听下一个词的开头|小小冠词|rt30-12
3|0|_ much is the brush?|How|Who|这支画笔多少钱？|how much 用来问价钱|常用疑问|rt30-13
3|0|Where _ my little sister now?|is|are|我的妹妹现在在哪儿？|问一位家人用 is|指人问句|rt30-14
3|0|Can your friend _ cats?|draw|draws|你的朋友会画猫吗？|can 后用原形|本领问句|rt30-15
3|0|He usually _ a poem.|writes|write|他通常写诗。|he 后习惯动作变形|日常喜好|rt30-16
3|0|_ your teacher like apples?|Does|Do|你的老师喜欢苹果吗？|一个人时用 Does|一般疑问|rt30-17
3|0|My friend _ a card.|needs|need|我的朋友需要一张卡片。|单数主语用 needs|表达需要|rt30-18
3|0|_ they have a puppy?|Do|Does|他们有小狗吗？|they 前用 Do|一般疑问|rt30-19
3|0|_ you ever tell a joke?|Do|Does|你有时会讲笑话吗？|问你时用 Do|一般疑问|rt30-0
3|0|_ your sister draw cats?|Does|Do|你的姐姐会画猫吗？|问一个人时用 Does|一般疑问|rt30-1
3|0|My brother often _ the dog.|feeds|feed|我的哥哥经常喂狗。|经常做，单数主语动词变形|动词变化|rt30-2
3|0|We often _ soccer.|play|plays|我们经常踢足球。|we 后面动词用原形|动词变化|rt30-3
3|0|Does he ever _ a picture?|draw|draws|他有时会画画吗？|Does 已经变过，后面用原形|动词变化|rt30-4
3|0|They _ apples on Sundays.|pick|picks|他们每周日摘苹果。|周日做，they 后用原形|动词变化|rt30-5
3|0|_ your friends like soccer?|Do|Does|你的朋友们喜欢足球吗？|问同学们，用 Do|日常喜好|rt30-6
3|0|He _ geography best.|likes|like|他最喜欢地理。|他最喜欢，动词加 s|日常喜好|rt30-7
3|0|Each pie _ fresh.|is|are|每个馅饼都很新鲜。|each 后面只说一个|一件与多件|rt30-8
3|0|Your sweaters _ on the bed.|are|is|你的毛衣在床上。|复数主语搭配 are|一件与多件|rt30-9
3|0|My balloon _ in the box.|is|are|我的气球在盒子里。|一个东西用 is|一件与多件|rt30-10
3|0|Is your dad _ painter?|a|an|你爸爸是油画家吗？|听职业开头的音|介绍职业|rt30-11
3|0|I can draw _ boat.|a|an|我会画小船。|听下一个词的开头|小小冠词|rt30-12
3|0|_ much is the puppet?|How|Who|这个手偶多少钱？|how much 用来问价钱|常用疑问|rt30-13
3|0|Where _ my dancer now?|is|are|我的舞者现在在哪儿？|问一位家人用 is|指人问句|rt30-14
3|0|Can your friend _ the drums?|play|plays|你的朋友会打鼓吗？|can 后用原形|本领问句|rt30-15
3|0|He usually _ a card.|makes|make|他通常做贺卡。|he 后习惯动作变形|日常喜好|rt30-16
3|0|_ your best friend like apples?|Does|Do|你的好朋友喜欢苹果吗？|一个人时用 Does|一般疑问|rt30-17
3|0|My friend _ a stamp.|needs|need|我的朋友需要一枚邮票。|单数主语用 needs|表达需要|rt30-18
3|0|_ they have a wolf?|Do|Does|他们有狼吗？|they 前用 Do|一般疑问|rt30-19
3|0|_ you ever buy a gift?|Do|Does|你有时会买礼物吗？|问你时用 Do|一般疑问|rt30-0
3|0|_ your sister feed the dog?|Does|Do|你的姐姐会喂狗吗？|问一个人时用 Does|一般疑问|rt30-1
3|0|My brother often _ a puzzle.|does|do|我的哥哥经常拼拼图。|经常做，单数主语动词变形|动词变化|rt30-2
3|0|We often _ the piano.|play|plays|我们经常弹钢琴。|we 后面动词用原形|动词变化|rt30-3
3|0|Does he ever _ rice?|cook|cooks|他有时会煮饭吗？|Does 已经变过，后面用原形|动词变化|rt30-4
3|0|They _ in a tent on Sundays.|sleep|sleeps|他们每周日在帐篷里过夜。|周日做，they 后用原形|动词变化|rt30-5
3|0|_ your friends like math?|Do|Does|你的朋友们喜欢数学吗？|问同学们，用 Do|日常喜好|rt30-6
3|0|He _ biology best.|likes|like|他最喜欢生物。|他最喜欢，动词加 s|日常喜好|rt30-7
3|0|Each carrot _ fresh.|is|are|每根胡萝卜都很新鲜。|each 后面只说一个|一件与多件|rt30-8
3|0|Your stamps _ on the bed.|are|is|你的邮票在床上。|复数主语搭配 are|一件与多件|rt30-9
3|0|My fork _ in the box.|is|are|我的叉子在盒子里。|一个东西用 is|一件与多件|rt30-10
3|0|Is your dad _ coach?|a|an|你爸爸是教练吗？|听职业开头的音|介绍职业|rt30-11
3|0|I can draw _ swan.|a|an|我会画天鹅。|听下一个词的开头|小小冠词|rt30-12
3|0|_ much is the balloon?|How|Who|这个气球多少钱？|how much 用来问价钱|常用疑问|rt30-13
3|0|Where _ my best friend now?|is|are|我的好朋友现在在哪儿？|问一位家人用 is|指人问句|rt30-14
3|0|Can your friend _ a meal?|cook|cooks|你的朋友会做饭吗？|can 后用原形|本领问句|rt30-15
3|0|He usually _ Chinese.|speaks|speak|他通常说中文。|he 后习惯动作变形|日常喜好|rt30-16
3|0|_ your brother like apples?|Does|Do|你的哥哥喜欢苹果吗？|一个人时用 Does|一般疑问|rt30-17
3|0|My friend _ a doll.|needs|need|我的朋友需要一个玩偶。|单数主语用 needs|表达需要|rt30-18
3|0|_ they have a horse?|Do|Does|他们有马吗？|they 前用 Do|一般疑问|rt30-19
3|0|_ you ever read maps?|Do|Does|你有时会看地图吗？|问你时用 Do|一般疑问|rt30-0
3|0|_ your sister play the drums?|Does|Do|你的姐姐会打鼓吗？|问一个人时用 Does|一般疑问|rt30-1
3|0|My brother often _ bread.|bakes|bake|我的哥哥经常烤面包。|经常做，单数主语动词变形|动词变化|rt30-2
3|0|We often _ the table.|set|sets|我们经常摆餐具。|we 后面动词用原形|动词变化|rt30-3
3|0|Does he ever _ tennis?|play|plays|他有时会打网球吗？|Does 已经变过，后面用原形|动词变化|rt30-4
3|0|They _ the sunset on Sundays.|watch|watches|他们每周日看日落。|周日做，they 后用原形|动词变化|rt30-5
3|0|_ your friends like art?|Do|Does|你的朋友们喜欢美术吗？|问同学们，用 Do|日常喜好|rt30-6
3|0|He _ English best.|likes|like|他最喜欢英语。|他最喜欢，动词加 s|日常喜好|rt30-7
3|0|Each pizza _ fresh.|is|are|每张披萨都很新鲜。|each 后面只说一个|一件与多件|rt30-8
3|0|Your shoes _ on the bed.|are|is|你的鞋在床上。|复数主语搭配 are|一件与多件|rt30-9
3|0|My toy train _ in the box.|is|are|我的玩具火车在盒子里。|一个东西用 is|一件与多件|rt30-10
3|0|Is your dad _ dancer?|a|an|你爸爸是舞者吗？|听职业开头的音|介绍职业|rt30-11
3|0|I can draw _ bat.|a|an|我会画蝙蝠。|听下一个词的开头|小小冠词|rt30-12
3|0|_ much is the notebook?|How|Who|这本笔记本多少钱？|how much 用来问价钱|常用疑问|rt30-13
3|0|Where _ my teacher now?|is|are|我的老师现在在哪儿？|问一位家人用 is|指人问句|rt30-14
3|0|Can your friend _ a kite?|make|makes|你的朋友会做风筝吗？|can 后用原形|本领问句|rt30-15
3|0|He usually _ the story.|finishes|finish|他通常写完故事。|he 后习惯动作变形|日常喜好|rt30-16
3|0|_ your grandma like apples?|Does|Do|你的奶奶喜欢苹果吗？|一个人时用 Does|一般疑问|rt30-17
3|0|My friend _ a balloon.|needs|need|我的朋友需要一个气球。|单数主语用 needs|表达需要|rt30-18
3|0|_ they have a pig?|Do|Does|他们有猪吗？|they 前用 Do|一般疑问|rt30-19
3|0|_ you ever catch a ball?|Do|Does|你有时会接球吗？|问你时用 Do|一般疑问|rt30-0
3|0|_ your sister help at home?|Does|Do|你的姐姐会做家务吗？|问一个人时用 Does|一般疑问|rt30-1
3|0|My brother often _ the kitchen.|cleans|clean|我的哥哥经常打扫厨房。|经常做，单数主语动词变形|动词变化|rt30-2
3|0|We often _ at home.|help|helps|我们经常做家务。|we 后面动词用原形|动词变化|rt30-3
3|0|Does he ever _ math?|study|studies|他有时会学数学吗？|Does 已经变过，后面用原形|动词变化|rt30-4
3|0|They _ photos on Sundays.|take|takes|他们每周日拍照。|周日做，they 后用原形|动词变化|rt30-5
3|0|_ your friends like biology?|Do|Does|你的朋友们喜欢生物吗？|问同学们，用 Do|日常喜好|rt30-6
3|0|He _ art best.|likes|like|他最喜欢美术。|他最喜欢，动词加 s|日常喜好|rt30-7
3|0|Each cookie _ fresh.|is|are|每块饼干都很新鲜。|each 后面只说一个|一件与多件|rt30-8
3|0|Your bags _ on the bed.|are|is|你的包在床上。|复数主语搭配 are|一件与多件|rt30-9
3|0|My plate _ in the box.|is|are|我的盘子在盒子里。|一个东西用 is|一件与多件|rt30-10
3|0|Is your dad _ cook?|a|an|你爸爸是厨师吗？|听职业开头的音|介绍职业|rt30-11
3|0|I can draw _ squirrel.|a|an|我会画松鼠。|听下一个词的开头|小小冠词|rt30-12
3|0|_ much is the drum?|How|Who|这面鼓多少钱？|how much 用来问价钱|常用疑问|rt30-13
3|0|Where _ my sister now?|is|are|我的姐姐现在在哪儿？|问一位家人用 is|指人问句|rt30-14
3|0|He usually _ the kitchen.|cleans|clean|他通常打扫厨房。|he 后习惯动作变形|日常喜好|rt30-16
3|0|_ your mom like apples?|Does|Do|你的妈妈喜欢苹果吗？|一个人时用 Does|一般疑问|rt30-17
3|0|My friend _ a kite.|needs|need|我的朋友需要一只风筝。|单数主语用 needs|表达需要|rt30-18
3|0|_ they have a bear?|Do|Does|他们有熊吗？|they 前用 Do|一般疑问|rt30-19
3|0|_ you ever tell stories?|Do|Does|你有时会讲故事吗？|问你时用 Do|一般疑问|rt30-0
3|0|_ your sister sing songs?|Does|Do|你的姐姐会唱歌吗？|问一个人时用 Does|一般疑问|rt30-1
3|0|My brother often _ a question.|asks|ask|我的哥哥经常提问。|经常做，单数主语动词变形|动词变化|rt30-2
3|0|We often _ rice.|cook|cooks|我们经常煮饭。|we 后面动词用原形|动词变化|rt30-3
3|0|Does he ever _ the question?|answer|answers|他有时会回答问题吗？|Does 已经变过，后面用原形|动词变化|rt30-4
3|0|They _ a game on Sundays.|play|plays|他们每周日玩游戏。|周日做，they 后用原形|动词变化|rt30-5
3|0|_ your friends like history?|Do|Does|你的朋友们喜欢历史吗？|问同学们，用 Do|日常喜好|rt30-6
3|0|He _ tennis best.|likes|like|他最喜欢网球。|他最喜欢，动词加 s|日常喜好|rt30-7
3|0|Each pear _ fresh.|is|are|每个梨都很新鲜。|each 后面只说一个|一件与多件|rt30-8
3|0|Your pens _ on the bed.|are|is|你的钢笔在床上。|复数主语搭配 are|一件与多件|rt30-9
3|0|My spoon _ in the box.|is|are|我的勺子在盒子里。|一个东西用 is|一件与多件|rt30-10
3|0|Is your dad _ reporter?|a|an|你爸爸是记者吗？|听职业开头的音|介绍职业|rt30-11
3|0|I can draw _ bee.|a|an|我会画蜜蜂。|听下一个词的开头|小小冠词|rt30-12
3|0|_ much is the camera?|How|Who|这台相机多少钱？|how much 用来问价钱|常用疑问|rt30-13
3|0|Where _ my artist now?|is|are|我的画家现在在哪儿？|问一位家人用 is|指人问句|rt30-14
3|0|Can your friend _ apples?|pick|picks|你的朋友会摘苹果吗？|can 后用原形|本领问句|rt30-15
3|0|He usually _ at home.|helps|help|他通常做家务。|he 后习惯动作变形|日常喜好|rt30-16
3|0|_ your classmate like apples?|Does|Do|你的同学喜欢苹果吗？|一个人时用 Does|一般疑问|rt30-17
3|0|My friend _ a pen.|needs|need|我的朋友需要一支钢笔。|单数主语用 needs|表达需要|rt30-18
3|0|_ they have a kangaroo?|Do|Does|他们有袋鼠吗？|they 前用 Do|一般疑问|rt30-19
3|0|_ you ever cook rice?|Do|Does|你有时会煮饭吗？|问你时用 Do|一般疑问|rt30-0
3|0|_ your sister set the table?|Does|Do|你的姐姐会摆餐具吗？|问一个人时用 Does|一般疑问|rt30-1
3|0|My brother often _ a poem.|writes|write|我的哥哥经常写诗。|经常做，单数主语动词变形|动词变化|rt30-2
3|0|We often _ magic.|do|does|我们经常变魔术。|we 后面动词用原形|动词变化|rt30-3
3|0|Does he ever _ Chinese?|speak|speaks|他有时会说中文吗？|Does 已经变过，后面用原形|动词变化|rt30-4
3|0|They _ an island on Sundays.|visit|visits|他们每周日游览海岛。|周日做，they 后用原形|动词变化|rt30-5
3|0|_ your friends like geography?|Do|Does|你的朋友们喜欢地理吗？|问同学们，用 Do|日常喜好|rt30-6
3|0|He _ table tennis best.|likes|like|他最喜欢乒乓球。|他最喜欢，动词加 s|日常喜好|rt30-7
3|0|Each tomato _ fresh.|is|are|每个番茄都很新鲜。|each 后面只说一个|一件与多件|rt30-8
3|0|Your boots _ on the bed.|are|is|你的靴子在床上。|复数主语搭配 are|一件与多件|rt30-9
3|0|My toy car _ in the box.|is|are|我的玩具车在盒子里。|一个东西用 is|一件与多件|rt30-10
3|0|Is your dad _ actor?|an|a|你爸爸是演员吗？|听职业开头的音|介绍职业|rt30-11
3|0|I can draw _ submarine.|a|an|我会画潜艇。|听下一个词的开头|小小冠词|rt30-12
3|0|_ much is the stamp?|How|Who|这枚邮票多少钱？|how much 用来问价钱|常用疑问|rt30-13
3|0|Where _ my driver now?|is|are|我的司机现在在哪儿？|问一位家人用 is|指人问句|rt30-14
3|0|Can your friend _ outside?|play|plays|你的朋友会在外面玩吗？|can 后用原形|本领问句|rt30-15
3|0|He usually _ the board.|cleans|clean|他通常擦黑板。|he 后习惯动作变形|日常喜好|rt30-16
3|0|_ your neighbor like apples?|Does|Do|你的邻居喜欢苹果吗？|一个人时用 Does|一般疑问|rt30-17
3|0|My friend _ a ball.|needs|need|我的朋友需要一个球。|单数主语用 needs|表达需要|rt30-18
3|0|_ they have a seal?|Do|Does|他们有海豹吗？|they 前用 Do|一般疑问|rt30-19
3|0|_ you ever watch a movie?|Do|Does|你有时会看电影吗？|问你时用 Do|一般疑问|rt30-0
3|0|_ your sister water the plants?|Does|Do|你的姐姐会给植物浇水吗？|问一个人时用 Does|一般疑问|rt30-1
3|0|My brother often _ the dishes.|washes|wash|我的哥哥经常洗碗。|经常做，单数主语动词变形|动词变化|rt30-2
3|0|We often _ out the trash.|take|takes|我们经常倒垃圾。|we 后面动词用原形|动词变化|rt30-3
3|0|Does he ever _ a card?|make|makes|他有时会做贺卡吗？|Does 已经变过，后面用原形|动词变化|rt30-4
3|0|They _ a snowman on Sundays.|make|makes|他们每周日堆雪人。|周日做，they 后用原形|动词变化|rt30-5
3|0|_ your friends like Spanish?|Do|Does|你的朋友们喜欢西班牙语吗？|问同学们，用 Do|日常喜好|rt30-6
3|0|He _ volleyball best.|likes|like|他最喜欢排球。|他最喜欢，动词加 s|日常喜好|rt30-7
3|0|Each plum _ fresh.|is|are|每个李子都很新鲜。|each 后面只说一个|一件与多件|rt30-8
3|0|Your rulers _ on the bed.|are|is|你的尺子在床上。|复数主语搭配 are|一件与多件|rt30-9
3|0|My puzzle _ in the box.|is|are|我的拼图在盒子里。|一个东西用 is|一件与多件|rt30-10
3|0|Is your dad _ player?|a|an|你爸爸是选手吗？|听职业开头的音|介绍职业|rt30-11
3|0|I can draw _ sailboat.|a|an|我会画帆船。|听下一个词的开头|小小冠词|rt30-12
3|0|_ much is the key?|How|Who|这把钥匙多少钱？|how much 用来问价钱|常用疑问|rt30-13
3|0|Where _ my cook now?|is|are|我的厨师现在在哪儿？|问一位家人用 is|指人问句|rt30-14
3|0|Can your friend _ maps?|read|reads|你的朋友会看地图吗？|can 后用原形|本领问句|rt30-15
3|0|He usually _ a picture.|paints|paint|他通常画画。|he 后习惯动作变形|日常喜好|rt30-16
3|0|_ your aunt like apples?|Does|Do|你的阿姨喜欢苹果吗？|一个人时用 Does|一般疑问|rt30-17
3|0|My friend _ a ruler.|needs|need|我的朋友需要一把尺子。|单数主语用 needs|表达需要|rt30-18
3|0|_ they have a duck?|Do|Does|他们有鸭子吗？|they 前用 Do|一般疑问|rt30-19
3|0|_ you ever sing a song?|Do|Does|你有时会唱歌吗？|问你时用 Do|一般疑问|rt30-0
3|0|_ your sister play the piano?|Does|Do|你的姐姐会弹钢琴吗？|问一个人时用 Does|一般疑问|rt30-1
3|0|My brother often _ the story.|finishes|finish|我的哥哥经常写完故事。|经常做，单数主语动词变形|动词变化|rt30-2
3|0|We often _ a kite.|fly|flies|我们经常放风筝。|we 后面动词用原形|动词变化|rt30-3
3|0|Does he ever _ a friend?|help|helps|他有时会帮助朋友吗？|Does 已经变过，后面用原形|动词变化|rt30-4
3|0|They _ a kite on Sundays.|make|makes|他们每周日做风筝。|周日做，they 后用原形|动词变化|rt30-5
3|0|_ your friends like Chinese?|Do|Does|你的朋友们喜欢语文吗？|问同学们，用 Do|日常喜好|rt30-6
3|0|He _ computer science best.|likes|like|他最喜欢计算机科学。|他最喜欢，动词加 s|日常喜好|rt30-7
3|0|Each kiwi _ fresh.|is|are|每个猕猴桃都很新鲜。|each 后面只说一个|一件与多件|rt30-8
3|0|Your socks _ on the bed.|are|is|你的袜子在床上。|复数主语搭配 are|一件与多件|rt30-9
3|0|My block _ in the box.|is|are|我的积木在盒子里。|一个东西用 is|一件与多件|rt30-10
3|0|Is your dad _ writer?|a|an|你爸爸是作家吗？|听职业开头的音|介绍职业|rt30-11
3|0|I can draw _ woodpecker.|a|an|我会画啄木鸟。|听下一个词的开头|小小冠词|rt30-12
3|0|_ much is the spoon?|How|Who|这把勺子多少钱？|how much 用来问价钱|常用疑问|rt30-13
3|0|Where _ my aunt now?|is|are|我的阿姨现在在哪儿？|问一位家人用 is|指人问句|rt30-14
3|0|Can your friend _ stories?|write|writes|你的朋友会写故事吗？|can 后用原形|本领问句|rt30-15
3|0|He usually _ a puzzle.|does|do|他通常拼拼图。|he 后习惯动作变形|日常喜好|rt30-16
3|0|_ your grandpa like apples?|Does|Do|你的爷爷喜欢苹果吗？|一个人时用 Does|一般疑问|rt30-17
3|0|My friend _ a puppet.|needs|need|我的朋友需要一个手偶。|单数主语用 needs|表达需要|rt30-18
3|0|_ they have a tiger?|Do|Does|他们有老虎吗？|they 前用 Do|一般疑问|rt30-19
3|0|_ you ever play chess?|Do|Does|你有时会下国际象棋吗？|问你时用 Do|一般疑问|rt30-0
3|0|_ your sister speak English?|Does|Do|你的姐姐会说英语吗？|问一个人时用 Does|一般疑问|rt30-1
3|0|My brother often _ math.|studies|study|我的哥哥经常学数学。|经常做，单数主语动词变形|动词变化|rt30-2
3|0|We often _ the dishes.|wash|washes|我们经常洗碗。|we 后面动词用原形|动词变化|rt30-3
3|0|Does he ever _ the board?|clean|cleans|他有时会擦黑板吗？|Does 已经变过，后面用原形|动词变化|rt30-4
3|0|They _ in the sea on Sundays.|swim|swims|他们每周日在海里游泳。|周日做，they 后用原形|动词变化|rt30-5
3|0|_ your friends like science?|Do|Does|你的朋友们喜欢科学吗？|问同学们，用 Do|日常喜好|rt30-6
3|0|He _ basketball best.|likes|like|他最喜欢篮球。|他最喜欢，动词加 s|日常喜好|rt30-7
3|0|Each orange _ fresh.|is|are|每个橙子都很新鲜。|each 后面只说一个|一件与多件|rt30-8
3|0|Your pictures _ on the bed.|are|is|你的画在床上。|复数主语搭配 are|一件与多件|rt30-9
3|0|My button _ in the box.|is|are|我的纽扣在盒子里。|一个东西用 is|一件与多件|rt30-10
3|0|Is your dad _ driver?|a|an|你爸爸是司机吗？|听职业开头的音|介绍职业|rt30-11
3|0|I can draw _ snail.|a|an|我会画蜗牛。|听下一个词的开头|小小冠词|rt30-12
3|0|_ much is the ring?|How|Who|这枚戒指多少钱？|how much 用来问价钱|常用疑问|rt30-13
3|0|Where _ my worker now?|is|are|我的工人现在在哪儿？|问一位家人用 is|指人问句|rt30-14
3|0|He usually _ the table.|sets|set|他通常摆餐具。|he 后习惯动作变形|日常喜好|rt30-16
3|0|_ your sister like apples?|Does|Do|你的姐姐喜欢苹果吗？|一个人时用 Does|一般疑问|rt30-17
3|0|My friend _ a toy car.|needs|need|我的朋友需要一辆玩具车。|单数主语用 needs|表达需要|rt30-18
3|0|_ they have a hamster?|Do|Does|他们有仓鼠吗？|they 前用 Do|一般疑问|rt30-19
3|0|_ you ever visit the zoo?|Do|Does|你有时会逛动物园吗？|问你时用 Do|一般疑问|rt30-0
3|0|_ your sister write stories?|Does|Do|你的姐姐会写故事吗？|问一个人时用 Does|一般疑问|rt30-1
3|0|My brother often _ the plants.|waters|water|我的哥哥经常给植物浇水。|经常做，单数主语动词变形|动词变化|rt30-2
3|0|We often _ the drums.|play|plays|我们经常打鼓。|we 后面动词用原形|动词变化|rt30-3
3|0|Does he ever _ a letter?|write|writes|他有时会写信吗？|Does 已经变过，后面用原形|动词变化|rt30-4
3|0|They _ a bridge on Sundays.|cross|crosses|他们每周日过桥。|周日做，they 后用原形|动词变化|rt30-5
3|0|_ your friends like hockey?|Do|Does|你的朋友们喜欢冰球吗？|问同学们，用 Do|日常喜好|rt30-6
3|0|He _ chess best.|likes|like|他最喜欢国际象棋。|他最喜欢，动词加 s|日常喜好|rt30-7
3|0|Each coconut _ fresh.|is|are|每个椰子都很新鲜。|each 后面只说一个|一件与多件|rt30-8
3|0|Your jackets _ on the bed.|are|is|你的夹克在床上。|复数主语搭配 are|一件与多件|rt30-9
3|0|My fan _ in the box.|is|are|我的扇子在盒子里。|一个东西用 is|一件与多件|rt30-10
3|0|Is your dad _ teacher?|a|an|你爸爸是老师吗？|听职业开头的音|介绍职业|rt30-11
3|0|I can draw _ crab.|a|an|我会画螃蟹。|听下一个词的开头|小小冠词|rt30-12
3|0|_ much is the crayon?|How|Who|这支蜡笔多少钱？|how much 用来问价钱|常用疑问|rt30-13
3|0|Where _ my grandpa now?|is|are|我的爷爷现在在哪儿？|问一位家人用 is|指人问句|rt30-14
3|0|Can your friend _ a movie?|watch|watches|你的朋友会看电影吗？|can 后用原形|本领问句|rt30-15
3|0|He usually _ out the trash.|takes|take|他通常倒垃圾。|he 后习惯动作变形|日常喜好|rt30-16
3|0|_ your cousin like apples?|Does|Do|你的表弟喜欢苹果吗？|一个人时用 Does|一般疑问|rt30-17
3|0|My friend _ a sticker.|needs|need|我的朋友需要一张贴纸。|单数主语用 needs|表达需要|rt30-18
3|0|_ they have a cat?|Do|Does|他们有猫吗？|they 前用 Do|一般疑问|rt30-19
3|0|_ your sister walk the dog?|Does|Do|你的姐姐会遛狗吗？|问一个人时用 Does|一般疑问|rt30-1
3|0|My brother often _ dinner.|cooks|cook|我的哥哥经常做晚饭。|经常做，单数主语动词变形|动词变化|rt30-2
3|0|We often _ maps.|read|reads|我们经常看地图。|we 后面动词用原形|动词变化|rt30-3
3|0|Does he ever _ the story?|finish|finishes|他有时会写完故事吗？|Does 已经变过，后面用原形|动词变化|rt30-4
3|0|They _ a tree on Sundays.|climb|climbs|他们每周日爬树。|周日做，they 后用原形|动词变化|rt30-5
3|0|_ your friends like chess?|Do|Does|你的朋友们喜欢国际象棋吗？|问同学们，用 Do|日常喜好|rt30-6
3|0|He _ baseball best.|likes|like|他最喜欢棒球。|他最喜欢，动词加 s|日常喜好|rt30-7
3|0|Each apple _ fresh.|is|are|每个苹果都很新鲜。|each 后面只说一个|一件与多件|rt30-8
3|0|Your scarves _ on the bed.|are|is|你的围巾在床上。|复数主语搭配 are|一件与多件|rt30-9
3|0|My cup _ in the box.|is|are|我的杯子在盒子里。|一个东西用 is|一件与多件|rt30-10
3|0|Is your dad _ photographer?|a|an|你爸爸是摄影师吗？|听职业开头的音|介绍职业|rt30-11
3|0|I can draw _ ship.|a|an|我会画轮船。|听下一个词的开头|小小冠词|rt30-12
3|0|_ much is the robot?|How|Who|这个机器人多少钱？|how much 用来问价钱|常用疑问|rt30-13
3|0|Where _ my brother now?|is|are|我的哥哥现在在哪儿？|问一位家人用 is|指人问句|rt30-14
3|0|Can your friend _ magic?|do|does|你的朋友会变魔术吗？|can 后用原形|本领问句|rt30-15
3|0|He usually _ the plants.|waters|water|他通常给植物浇水。|he 后习惯动作变形|日常喜好|rt30-16
3|0|_ your friend like apples?|Does|Do|你的朋友喜欢苹果吗？|一个人时用 Does|一般疑问|rt30-17
3|0|My friend _ a block.|needs|need|我的朋友需要一块积木。|单数主语用 needs|表达需要|rt30-18
3|1|Our game is _ Tuesday.|on|in|我们的比赛在星期二。|星期几前用 on|时间介词|rt31-0
3|1|We have art _ Friday.|on|at|我们星期五上美术课。|星期几前用 on|时间介词|rt31-1
3|1|My birthday is _ July.|in|on|我的生日在七月。|月份前用 in|时间介词|rt31-2
3|1|Our term ends _ October.|in|at|我们这学期在十月结束。|月份前用 in|时间介词|rt31-3
3|1|The bus leaves _ nine.|at|on|公交车九点出发。|几点钟前面用 at|时间介词|rt31-4
3|1|The show begins _ half past nine.|at|of|演出九点半开始。|几点钟前面用 at|时间介词|rt31-5
3|1|Please give me _ pen.|my|I|请把我的钢笔给我。|my 用在名词前|物主代词|rt31-6
3|1|Can you show _ your drum?|me|I|你能给我看看你的鼓吗？|show 后指我用 me|宾格|rt31-7
3|1|Please take _ to the museum.|us|we|请带我们去博物馆。|take 后指我们用 us|宾格|rt31-8
3|1|She gives _ a sticker.|him|he|她给他一张贴纸。|动词后指他用 him|宾格|rt31-9
3|1|These are _ stamps.|our|us|这些是我们的邮票。|our 用在名词前|表示归属|rt31-10
3|1|Is that _ whistle?|their|they|那是他们的哨子吗？|their 表示他们的|表示归属|rt31-11
3|1|_ is the ruler? On the left.|Where|When|尺子在哪里？在左边。|问地点用 Where|问位置|rt31-12
3|1|_ is singing? My aunt.|Who|When|谁在唱歌？我的阿姨。|问人用 Who|问人物|rt31-13
3|1|_ color is the giraffe?|What|Where|这只长颈鹿是什么颜色的？|什么颜色用 What color|问颜色|rt31-14
3|1|_ is Joe? At the playground.|Where|When|乔在哪儿？在操场。|问哪里，回答是地点|问地点|rt31-15
3|1|_ is it? It is seven.|What time|Who|几点了？七点。|问几点用 What time|问时间|rt31-16
3|1|Would you _ some lemonade?|like|likes|你想要些柠檬水吗？|想要用 would like|礼貌问句|rt31-17
3|1|How _ sweaters do you have?|many|much|你有多少毛衣？|能数的名词用 many|问数量|rt31-18
3|1|How _ money do we need?|much|many|我们需要多少钱？|不能直接数的名词用 much|问数量|rt31-19
3|1|Are you good _ badminton?|at|of|你擅长羽毛球吗？|be good at 表示擅长|日常喜好|rt31-20
3|1|Where _ the nearest bookstore?|is|are|最近的书店在哪儿？|问单个地点用 is|问位置|rt31-21
3|1|Our game is _ Saturday.|on|in|我们的比赛在星期六。|星期几前用 on|时间介词|rt31-0
3|1|We have art _ Sunday.|on|at|我们星期日上美术课。|星期几前用 on|时间介词|rt31-1
3|1|My birthday is _ January.|in|on|我的生日在一月。|月份前用 in|时间介词|rt31-2
3|1|Our term ends _ September.|in|at|我们这学期在九月结束。|月份前用 in|时间介词|rt31-3
3|1|The bus leaves _ eight.|at|on|公交车八点出发。|几点钟前面用 at|时间介词|rt31-4
3|1|The show begins _ eight fifteen.|at|of|演出八点十五分开始。|几点钟前面用 at|时间介词|rt31-5
3|1|Please give me _ coin.|my|I|请把我的硬币给我。|my 用在名词前|物主代词|rt31-6
3|1|Can you show _ your camera?|me|I|你能给我看看你的相机吗？|show 后指我用 me|宾格|rt31-7
3|1|Please take _ to the playground.|us|we|请带我们去操场。|take 后指我们用 us|宾格|rt31-8
3|1|She gives _ a pear.|him|he|她给他一个梨。|动词后指他用 him|宾格|rt31-9
3|1|These are _ erasers.|our|us|这些是我们的橡皮。|our 用在名词前|表示归属|rt31-10
3|1|Is that _ notebook?|their|they|那是他们的笔记本吗？|their 表示他们的|表示归属|rt31-11
3|1|_ is the mirror? On the left.|Where|When|镜子在哪里？在左边。|问地点用 Where|问位置|rt31-12
3|1|_ is singing? My teacher.|Who|When|谁在唱歌？我的老师。|问人用 Who|问人物|rt31-13
3|1|_ color is the mouse?|What|Where|这只老鼠是什么颜色的？|什么颜色用 What color|问颜色|rt31-14
3|1|_ is Joe? At the cinema.|Where|When|乔在哪儿？在电影院。|问哪里，回答是地点|问地点|rt31-15
3|1|_ is it? It is half past nine.|What time|Who|几点了？九点半。|问几点用 What time|问时间|rt31-16
3|1|Would you _ some tea?|like|likes|你想要些茶吗？|想要用 would like|礼貌问句|rt31-17
3|1|How _ pencil cases do you have?|many|much|你有多少铅笔盒？|能数的名词用 many|问数量|rt31-18
3|1|How _ salad do we need?|much|many|我们需要多少沙拉？|不能直接数的名词用 much|问数量|rt31-19
3|1|Are you good _ biology?|at|of|你擅长生物吗？|be good at 表示擅长|日常喜好|rt31-20
3|1|Where _ the nearest train station?|is|are|最近的火车站在哪儿？|问单个地点用 is|问位置|rt31-21
3|1|Our game is _ Sunday.|on|in|我们的比赛在星期日。|星期几前用 on|时间介词|rt31-0
3|1|We have art _ Saturday.|on|at|我们星期六上美术课。|星期几前用 on|时间介词|rt31-1
3|1|My birthday is _ December.|in|on|我的生日在十二月。|月份前用 in|时间介词|rt31-2
3|1|Our term ends _ April.|in|at|我们这学期在四月结束。|月份前用 in|时间介词|rt31-3
3|1|The bus leaves _ seven.|at|on|公交车七点出发。|几点钟前面用 at|时间介词|rt31-4
3|1|The show begins _ ten.|at|of|演出十点开始。|几点钟前面用 at|时间介词|rt31-5
3|1|Please give me _ brush.|my|I|请把我的画笔给我。|my 用在名词前|物主代词|rt31-6
3|1|Can you show _ your toy car?|me|I|你能给我看看你的玩具车吗？|show 后指我用 me|宾格|rt31-7
3|1|Please take _ to the shop.|us|we|请带我们去商店。|take 后指我们用 us|宾格|rt31-8
3|1|She gives _ an orange.|him|he|她给他一个橙子。|动词后指他用 him|宾格|rt31-9
3|1|These are _ cameras.|our|us|这些是我们的相机。|our 用在名词前|表示归属|rt31-10
3|1|Is that _ computer?|their|they|那是他们的电脑吗？|their 表示他们的|表示归属|rt31-11
3|1|_ is the box? On the left.|Where|When|盒子在哪里？在左边。|问地点用 Where|问位置|rt31-12
3|1|_ is singing? My classmate.|Who|When|谁在唱歌？我的同学。|问人用 Who|问人物|rt31-13
3|1|_ color is the lion?|What|Where|这头狮子是什么颜色的？|什么颜色用 What color|问颜色|rt31-14
3|1|_ is Joe? At the bookstore.|Where|When|乔在哪儿？在书店。|问哪里，回答是地点|问地点|rt31-15
3|1|_ is it? It is six thirty.|What time|Who|几点了？六点三十分。|问几点用 What time|问时间|rt31-16
3|1|Would you _ some ice cream?|like|likes|你想要些冰淇淋吗？|想要用 would like|礼貌问句|rt31-17
3|1|How _ crayons do you have?|many|much|你有多少蜡笔？|能数的名词用 many|问数量|rt31-18
3|1|How _ pork do we need?|much|many|我们需要多少猪肉？|不能直接数的名词用 much|问数量|rt31-19
3|1|Are you good _ volleyball?|at|of|你擅长排球吗？|be good at 表示擅长|日常喜好|rt31-20
3|1|Where _ the nearest playground?|is|are|最近的操场在哪儿？|问单个地点用 is|问位置|rt31-21
3|1|Our game is _ Friday.|on|in|我们的比赛在星期五。|星期几前用 on|时间介词|rt31-0
3|1|We have art _ Monday.|on|at|我们星期一上美术课。|星期几前用 on|时间介词|rt31-1
3|1|My birthday is _ February.|in|on|我的生日在二月。|月份前用 in|时间介词|rt31-2
3|1|Our term ends _ November.|in|at|我们这学期在十一月结束。|月份前用 in|时间介词|rt31-3
3|1|The bus leaves _ half past six.|at|on|公交车六点半出发。|几点钟前面用 at|时间介词|rt31-4
3|1|The show begins _ seven.|at|of|演出七点开始。|几点钟前面用 at|时间介词|rt31-5
3|1|Please give me _ crayon.|my|I|请把我的蜡笔给我。|my 用在名词前|物主代词|rt31-6
3|1|Can you show _ your puppet?|me|I|你能给我看看你的手偶吗？|show 后指我用 me|宾格|rt31-7
3|1|Please take _ to the bus stop.|us|we|请带我们去公交站。|take 后指我们用 us|宾格|rt31-8
3|1|She gives _ a banana.|him|he|她给他一根香蕉。|动词后指他用 him|宾格|rt31-9
3|1|These are _ rings.|our|us|这些是我们的戒指。|our 用在名词前|表示归属|rt31-10
3|1|Is that _ window?|their|they|那是他们的窗吗？|their 表示他们的|表示归属|rt31-11
3|1|_ is the shelf? On the left.|Where|When|架子在哪里？在左边。|问地点用 Where|问位置|rt31-12
3|1|_ is singing? My sister.|Who|When|谁在唱歌？我的姐姐。|问人用 Who|问人物|rt31-13
3|1|_ color is the hamster?|What|Where|这只仓鼠是什么颜色的？|什么颜色用 What color|问颜色|rt31-14
3|1|_ is Joe? At the science museum.|Where|When|乔在哪儿？在科技馆。|问哪里，回答是地点|问地点|rt31-15
3|1|_ is it? It is six.|What time|Who|几点了？六点。|问几点用 What time|问时间|rt31-16
3|1|Would you _ some warm water?|like|likes|你想要些温水吗？|想要用 would like|礼貌问句|rt31-17
3|1|How _ boots do you have?|many|much|你有多少靴子？|能数的名词用 many|问数量|rt31-18
3|1|How _ tea do we need?|much|many|我们需要多少茶？|不能直接数的名词用 much|问数量|rt31-19
3|1|Are you good _ football?|at|of|你擅长橄榄球吗？|be good at 表示擅长|日常喜好|rt31-20
3|1|Where _ the nearest harbor?|is|are|最近的海港在哪儿？|问单个地点用 is|问位置|rt31-21
3|1|Our game is _ Thursday.|on|in|我们的比赛在星期四。|星期几前用 on|时间介词|rt31-0
3|1|We have art _ Wednesday.|on|at|我们星期三上美术课。|星期几前用 on|时间介词|rt31-1
3|1|My birthday is _ March.|in|on|我的生日在三月。|月份前用 in|时间介词|rt31-2
3|1|Our term ends _ June.|in|at|我们这学期在六月结束。|月份前用 in|时间介词|rt31-3
3|1|The bus leaves _ eight fifteen.|at|on|公交车八点十五分出发。|几点钟前面用 at|时间介词|rt31-4
3|1|The show begins _ a quarter to six.|at|of|演出五点四十五分开始。|几点钟前面用 at|时间介词|rt31-5
3|1|Please give me _ spoon.|my|I|请把我的勺子给我。|my 用在名词前|物主代词|rt31-6
3|1|Can you show _ your spoon?|me|I|你能给我看看你的勺子吗？|show 后指我用 me|宾格|rt31-7
3|1|Please take _ to the bank.|us|we|请带我们去银行。|take 后指我们用 us|宾格|rt31-8
3|1|She gives _ a pencil case.|him|he|她给他一个铅笔盒。|动词后指他用 him|宾格|rt31-9
3|1|These are _ pens.|our|us|这些是我们的钢笔。|our 用在名词前|表示归属|rt31-10
3|1|Is that _ wallet?|their|they|那是他们的钱包吗？|their 表示他们的|表示归属|rt31-11
3|1|_ is the stamp? On the left.|Where|When|邮票在哪里？在左边。|问地点用 Where|问位置|rt31-12
3|1|_ is singing? My little brother.|Who|When|谁在唱歌？我的弟弟。|问人用 Who|问人物|rt31-13
3|1|_ color is the cow?|What|Where|这头奶牛是什么颜色的？|什么颜色用 What color|问颜色|rt31-14
3|1|_ is Joe? At the market.|Where|When|乔在哪儿？在市场。|问哪里，回答是地点|问地点|rt31-15
3|1|_ is it? It is nine.|What time|Who|几点了？九点。|问几点用 What time|问时间|rt31-16
3|1|Would you _ some yogurt?|like|likes|你想要些酸奶吗？|想要用 would like|礼貌问句|rt31-17
3|1|How _ coats do you have?|many|much|你有多少大衣？|能数的名词用 many|问数量|rt31-18
3|1|How _ rice do we need?|much|many|我们需要多少米饭？|不能直接数的名词用 much|问数量|rt31-19
3|1|Are you good _ science?|at|of|你擅长科学吗？|be good at 表示擅长|日常喜好|rt31-20
3|1|Where _ the nearest airport?|is|are|最近的机场在哪儿？|问单个地点用 is|问位置|rt31-21
3|1|Our game is _ Wednesday.|on|in|我们的比赛在星期三。|星期几前用 on|时间介词|rt31-0
3|1|We have art _ Thursday.|on|at|我们星期四上美术课。|星期几前用 on|时间介词|rt31-1
3|1|My birthday is _ May.|in|on|我的生日在五月。|月份前用 in|时间介词|rt31-2
3|1|Our term ends _ March.|in|at|我们这学期在三月结束。|月份前用 in|时间介词|rt31-3
3|1|The bus leaves _ ten.|at|on|公交车十点出发。|几点钟前面用 at|时间介词|rt31-4
3|1|The show begins _ eight.|at|of|演出八点开始。|几点钟前面用 at|时间介词|rt31-5
3|1|Please give me _ button.|my|I|请把我的纽扣给我。|my 用在名词前|物主代词|rt31-6
3|1|Can you show _ your towel?|me|I|你能给我看看你的毛巾吗？|show 后指我用 me|宾格|rt31-7
3|1|Please take _ to the airport.|us|we|请带我们去机场。|take 后指我们用 us|宾格|rt31-8
3|1|She gives _ a pineapple.|him|he|她给他一个菠萝。|动词后指他用 him|宾格|rt31-9
3|1|These are _ pencil cases.|our|us|这些是我们的铅笔盒。|our 用在名词前|表示归属|rt31-10
3|1|Is that _ rope?|their|they|那是他们的绳子吗？|their 表示他们的|表示归属|rt31-11
3|1|_ is the sticker? On the left.|Where|When|贴纸在哪里？在左边。|问地点用 Where|问位置|rt31-12
3|1|_ is singing? My brother.|Who|When|谁在唱歌？我的哥哥。|问人用 Who|问人物|rt31-13
3|1|_ color is the chick?|What|Where|这只小鸡是什么颜色的？|什么颜色用 What color|问颜色|rt31-14
3|1|_ is Joe? At the art gallery.|Where|When|乔在哪儿？在美术馆。|问哪里，回答是地点|问地点|rt31-15
3|1|_ is it? It is eight fifteen.|What time|Who|几点了？八点十五分。|问几点用 What time|问时间|rt31-16
3|1|Would you _ some fish?|like|likes|你想要些鱼肉吗？|想要用 would like|礼貌问句|rt31-17
3|1|How _ rulers do you have?|many|much|你有多少尺子？|能数的名词用 many|问数量|rt31-18
3|1|How _ sugar do we need?|much|many|我们需要多少糖？|不能直接数的名词用 much|问数量|rt31-19
3|1|Are you good _ math?|at|of|你擅长数学吗？|be good at 表示擅长|日常喜好|rt31-20
3|1|Where _ the nearest supermarket?|is|are|最近的超市在哪儿？|问单个地点用 is|问位置|rt31-21
3|1|Our game is _ Monday.|on|in|我们的比赛在星期一。|星期几前用 on|时间介词|rt31-0
3|1|We have art _ Tuesday.|on|at|我们星期二上美术课。|星期几前用 on|时间介词|rt31-1
3|1|My birthday is _ November.|in|on|我的生日在十一月。|月份前用 in|时间介词|rt31-2
3|1|Our term ends _ August.|in|at|我们这学期在八月结束。|月份前用 in|时间介词|rt31-3
3|1|The bus leaves _ half past nine.|at|on|公交车九点半出发。|几点钟前面用 at|时间介词|rt31-4
3|1|The show begins _ noon.|at|of|演出中午开始。|几点钟前面用 at|时间介词|rt31-5
3|1|Please give me _ watch.|my|I|请把我的手表给我。|my 用在名词前|物主代词|rt31-6
3|1|Can you show _ your doll?|me|I|你能给我看看你的玩偶吗？|show 后指我用 me|宾格|rt31-7
3|1|Please take _ to the post office.|us|we|请带我们去邮局。|take 后指我们用 us|宾格|rt31-8
3|1|She gives _ a grape.|him|he|她给他一颗葡萄。|动词后指他用 him|宾格|rt31-9
3|1|These are _ rulers.|our|us|这些是我们的尺子。|our 用在名词前|表示归属|rt31-10
3|1|Is that _ door?|their|they|那是他们的门吗？|their 表示他们的|表示归属|rt31-11
3|1|_ is the TV? On the left.|Where|When|电视机在哪里？在左边。|问地点用 Where|问位置|rt31-12
3|1|_ is singing? My neighbor.|Who|When|谁在唱歌？我的邻居。|问人用 Who|问人物|rt31-13
3|1|_ color is the bear?|What|Where|这只熊是什么颜色的？|什么颜色用 What color|问颜色|rt31-14
3|1|_ is Joe? At the airport.|Where|When|乔在哪儿？在机场。|问哪里，回答是地点|问地点|rt31-15
3|1|_ is it? It is five twenty.|What time|Who|几点了？五点二十分。|问几点用 What time|问时间|rt31-16
3|1|Would you _ some apple juice?|like|likes|你想要些苹果汁吗？|想要用 would like|礼貌问句|rt31-17
3|1|How _ socks do you have?|many|much|你有多少袜子？|能数的名词用 many|问数量|rt31-18
3|1|How _ music do we need?|much|many|我们需要多少音乐？|不能直接数的名词用 much|问数量|rt31-19
3|1|Are you good _ computer science?|at|of|你擅长计算机科学吗？|be good at 表示擅长|日常喜好|rt31-20
3|1|Where _ the nearest art gallery?|is|are|最近的美术馆在哪儿？|问单个地点用 is|问位置|rt31-21
3|1|My birthday is _ October.|in|on|我的生日在十月。|月份前用 in|时间介词|rt31-2
3|1|Our term ends _ May.|in|at|我们这学期在五月结束。|月份前用 in|时间介词|rt31-3
3|1|The bus leaves _ six thirty.|at|on|公交车六点三十分出发。|几点钟前面用 at|时间介词|rt31-4
3|1|The show begins _ five twenty.|at|of|演出五点二十分开始。|几点钟前面用 at|时间介词|rt31-5
3|1|Please give me _ ring.|my|I|请把我的戒指给我。|my 用在名词前|物主代词|rt31-6
3|1|Can you show _ your ring?|me|I|你能给我看看你的戒指吗？|show 后指我用 me|宾格|rt31-7
3|1|Please take _ to the theater.|us|we|请带我们去剧院。|take 后指我们用 us|宾格|rt31-8
3|1|She gives _ a picture.|him|he|她给他一幅画。|动词后指他用 him|宾格|rt31-9
3|1|These are _ stickers.|our|us|这些是我们的贴纸。|our 用在名词前|表示归属|rt31-10
3|1|Is that _ sofa?|their|they|那是他们的沙发吗？|their 表示他们的|表示归属|rt31-11
3|1|_ is the lamp? On the left.|Where|When|灯在哪里？在左边。|问地点用 Where|问位置|rt31-12
3|1|_ is singing? My little sister.|Who|When|谁在唱歌？我的妹妹。|问人用 Who|问人物|rt31-13
3|1|_ color is the zebra?|What|Where|这匹斑马是什么颜色的？|什么颜色用 What color|问颜色|rt31-14
3|1|_ is Joe? At the bakery.|Where|When|乔在哪儿？在面包店。|问哪里，回答是地点|问地点|rt31-15
3|1|_ is it? It is a quarter to six.|What time|Who|几点了？五点四十五分。|问几点用 What time|问时间|rt31-16
3|1|Would you _ some grape juice?|like|likes|你想要些葡萄汁吗？|想要用 would like|礼貌问句|rt31-17
3|1|How _ caps do you have?|many|much|你有多少鸭舌帽？|能数的名词用 many|问数量|rt31-18
3|1|How _ ice do we need?|much|many|我们需要多少冰？|不能直接数的名词用 much|问数量|rt31-19
3|1|Are you good _ history?|at|of|你擅长历史吗？|be good at 表示擅长|日常喜好|rt31-20
3|1|Where _ the nearest swimming pool?|is|are|最近的游泳池在哪儿？|问单个地点用 is|问位置|rt31-21
3|1|My birthday is _ August.|in|on|我的生日在八月。|月份前用 in|时间介词|rt31-2
3|1|Our term ends _ February.|in|at|我们这学期在二月结束。|月份前用 in|时间介词|rt31-3
3|1|The bus leaves _ noon.|at|on|公交车中午出发。|几点钟前面用 at|时间介词|rt31-4
3|1|The show begins _ nine.|at|of|演出九点开始。|几点钟前面用 at|时间介词|rt31-5
3|1|Please give me _ bottle.|my|I|请把我的瓶子给我。|my 用在名词前|物主代词|rt31-6
3|1|Can you show _ your coin?|me|I|你能给我看看你的硬币吗？|show 后指我用 me|宾格|rt31-7
3|1|Please take _ to the music hall.|us|we|请带我们去音乐厅。|take 后指我们用 us|宾格|rt31-8
3|1|She gives _ a kiwi.|him|he|她给他一个猕猴桃。|动词后指他用 him|宾格|rt31-9
3|1|These are _ coins.|our|us|这些是我们的硬币。|our 用在名词前|表示归属|rt31-10
3|1|Is that _ chair?|their|they|那是他们的椅子吗？|their 表示他们的|表示归属|rt31-11
3|1|_ is the clock? On the left.|Where|When|钟在哪里？在左边。|问地点用 Where|问位置|rt31-12
3|1|_ is singing? My best friend.|Who|When|谁在唱歌？我的好朋友。|问人用 Who|问人物|rt31-13
3|1|_ color is the pig?|What|Where|这头猪是什么颜色的？|什么颜色用 What color|问颜色|rt31-14
3|1|_ is Joe? At the bus stop.|Where|When|乔在哪儿？在公交站。|问哪里，回答是地点|问地点|rt31-15
3|1|_ is it? It is noon.|What time|Who|几点了？中午。|问几点用 What time|问时间|rt31-16
3|1|Would you _ some chocolate?|like|likes|你想要些巧克力吗？|想要用 would like|礼貌问句|rt31-17
3|1|How _ maps do you have?|many|much|你有多少地图？|能数的名词用 many|问数量|rt31-18
3|1|How _ milk do we need?|much|many|我们需要多少牛奶？|不能直接数的名词用 much|问数量|rt31-19
3|1|Are you good _ soccer?|at|of|你擅长足球吗？|be good at 表示擅长|日常喜好|rt31-20
3|1|Where _ the nearest music hall?|is|are|最近的音乐厅在哪儿？|问单个地点用 is|问位置|rt31-21
3|1|My birthday is _ September.|in|on|我的生日在九月。|月份前用 in|时间介词|rt31-2
3|1|Our term ends _ July.|in|at|我们这学期在七月结束。|月份前用 in|时间介词|rt31-3
3|1|The bus leaves _ five twenty.|at|on|公交车五点二十分出发。|几点钟前面用 at|时间介词|rt31-4
3|1|The show begins _ six.|at|of|演出六点开始。|几点钟前面用 at|时间介词|rt31-5
3|1|Please give me _ picture.|my|I|请把我的画给我。|my 用在名词前|物主代词|rt31-6
3|1|Can you show _ your plate?|me|I|你能给我看看你的盘子吗？|show 后指我用 me|宾格|rt31-7
3|1|Please take _ to the station.|us|we|请带我们去车站。|take 后指我们用 us|宾格|rt31-8
3|1|She gives _ a lemon.|him|he|她给他一个柠檬。|动词后指他用 him|宾格|rt31-9
3|1|These are _ bags.|our|us|这些是我们的包。|our 用在名词前|表示归属|rt31-10
3|1|Is that _ piano?|their|they|那是他们的钢琴吗？|their 表示他们的|表示归属|rt31-11
3|1|_ is the map? On the left.|Where|When|地图在哪里？在左边。|问地点用 Where|问位置|rt31-12
3|1|_ is singing? My uncle.|Who|When|谁在唱歌？我的叔叔。|问人用 Who|问人物|rt31-13
3|1|_ color is the owl?|What|Where|这只猫头鹰是什么颜色的？|什么颜色用 What color|问颜色|rt31-14
3|1|_ is Joe? At the supermarket.|Where|When|乔在哪儿？在超市。|问哪里，回答是地点|问地点|rt31-15
3|1|_ is it? It is half past six.|What time|Who|几点了？六点半。|问几点用 What time|问时间|rt31-16
3|1|Would you _ some salad?|like|likes|你想要些沙拉吗？|想要用 would like|礼貌问句|rt31-17
3|1|How _ notebooks do you have?|many|much|你有多少笔记本？|能数的名词用 many|问数量|rt31-18
3|1|How _ salt do we need?|much|many|我们需要多少盐？|不能直接数的名词用 much|问数量|rt31-19
3|1|Are you good _ chess?|at|of|你擅长国际象棋吗？|be good at 表示擅长|日常喜好|rt31-20
3|1|Where _ the nearest garden?|is|are|最近的花园在哪儿？|问单个地点用 is|问位置|rt31-21
3|1|My birthday is _ June.|in|on|我的生日在六月。|月份前用 in|时间介词|rt31-2
3|1|Our term ends _ December.|in|at|我们这学期在十二月结束。|月份前用 in|时间介词|rt31-3
3|1|The bus leaves _ six.|at|on|公交车六点出发。|几点钟前面用 at|时间介词|rt31-4
3|1|The show begins _ half past six.|at|of|演出六点半开始。|几点钟前面用 at|时间介词|rt31-5
3|1|Please give me _ ruler.|my|I|请把我的尺子给我。|my 用在名词前|物主代词|rt31-6
3|1|Can you show _ your cup?|me|I|你能给我看看你的杯子吗？|show 后指我用 me|宾格|rt31-7
3|1|Please take _ to the science museum.|us|we|请带我们去科技馆。|take 后指我们用 us|宾格|rt31-8
3|1|She gives _ a cherry.|him|he|她给他一颗樱桃。|动词后指他用 him|宾格|rt31-9
3|1|These are _ spoons.|our|us|这些是我们的勺子。|our 用在名词前|表示归属|rt31-10
3|1|Is that _ basket?|their|they|那是他们的篮子吗？|their 表示他们的|表示归属|rt31-11
3|1|_ is the brush? On the left.|Where|When|画笔在哪里？在左边。|问地点用 Where|问位置|rt31-12
3|1|_ is singing? My dad.|Who|When|谁在唱歌？我的爸爸。|问人用 Who|问人物|rt31-13
3|1|_ color is the tiger?|What|Where|这只老虎是什么颜色的？|什么颜色用 What color|问颜色|rt31-14
3|1|_ is Joe? At the stadium.|Where|When|乔在哪儿？在体育场。|问哪里，回答是地点|问地点|rt31-15
3|1|_ is it? It is ten.|What time|Who|几点了？十点。|问几点用 What time|问时间|rt31-16
3|1|Would you _ some corn?|like|likes|你想要些玉米吗？|想要用 would like|礼貌问句|rt31-17
3|1|How _ brushes do you have?|many|much|你有多少画笔？|能数的名词用 many|问数量|rt31-18
3|1|How _ time do we need?|much|many|我们需要多少时间？|不能直接数的名词用 much|问数量|rt31-19
3|1|Are you good _ Spanish?|at|of|你擅长西班牙语吗？|be good at 表示擅长|日常喜好|rt31-20
3|1|Where _ the nearest stadium?|is|are|最近的体育场在哪儿？|问单个地点用 is|问位置|rt31-21
3|1|My birthday is _ April.|in|on|我的生日在四月。|月份前用 in|时间介词|rt31-2
3|1|Our term ends _ January.|in|at|我们这学期在一月结束。|月份前用 in|时间介词|rt31-3
3|1|The bus leaves _ a quarter to six.|at|on|公交车五点四十五分出发。|几点钟前面用 at|时间介词|rt31-4
3|1|The show begins _ six thirty.|at|of|演出六点三十分开始。|几点钟前面用 at|时间介词|rt31-5
3|1|Please give me _ fan.|my|I|请把我的扇子给我。|my 用在名词前|物主代词|rt31-6
3|1|Can you show _ your puzzle?|me|I|你能给我看看你的拼图吗？|show 后指我用 me|宾格|rt31-7
3|1|Please take _ to the beach.|us|we|请带我们去海滩。|take 后指我们用 us|宾格|rt31-8
3|1|She gives _ a brush.|him|he|她给他一支画笔。|动词后指他用 him|宾格|rt31-9
3|1|These are _ plates.|our|us|这些是我们的盘子。|our 用在名词前|表示归属|rt31-10
3|1|Is that _ compass?|their|they|那是他们的指南针吗？|their 表示他们的|表示归属|rt31-11
3|1|_ is the piano? On the left.|Where|When|钢琴在哪里？在左边。|问地点用 Where|问位置|rt31-12
3|1|_ is singing? My mom.|Who|When|谁在唱歌？我的妈妈。|问人用 Who|问人物|rt31-13
3|1|_ color is the otter?|What|Where|这只水獭是什么颜色的？|什么颜色用 What color|问颜色|rt31-14
3|1|_ is Joe? At the garden.|Where|When|乔在哪儿？在花园。|问哪里，回答是地点|问地点|rt31-15
3|1|_ is it? It is eight.|What time|Who|几点了？八点。|问几点用 What time|问时间|rt31-16
3|1|Would you _ some water?|like|likes|你想要些水吗？|想要用 would like|礼貌问句|rt31-17
3|1|How _ dresses do you have?|many|much|你有多少连衣裙？|能数的名词用 many|问数量|rt31-18
3|1|How _ oil do we need?|much|many|我们需要多少油？|不能直接数的名词用 much|问数量|rt31-19
3|1|Are you good _ music?|at|of|你擅长音乐吗？|be good at 表示擅长|日常喜好|rt31-20
3|1|Where _ the nearest market?|is|are|最近的市场在哪儿？|问单个地点用 is|问位置|rt31-21
3|1|Please give me _ camera.|my|I|请把我的相机给我。|my 用在名词前|物主代词|rt31-6
3|1|Can you show _ your block?|me|I|你能给我看看你的积木吗？|show 后指我用 me|宾格|rt31-7
3|1|Please take _ to the stadium.|us|we|请带我们去体育场。|take 后指我们用 us|宾格|rt31-8
3|1|She gives _ a strawberry.|him|he|她给他一颗草莓。|动词后指他用 him|宾格|rt31-9
3|1|These are _ watches.|our|us|这些是我们的手表。|our 用在名词前|表示归属|rt31-10
3|1|Is that _ raincoat?|their|they|那是他们的雨衣吗？|their 表示他们的|表示归属|rt31-11
3|1|_ is the desk? On the left.|Where|When|书桌在哪里？在左边。|问地点用 Where|问位置|rt31-12
3|1|_ is singing? My friend.|Who|When|谁在唱歌？我的朋友。|问人用 Who|问人物|rt31-13
3|1|_ color is the snake?|What|Where|这条蛇是什么颜色的？|什么颜色用 What color|问颜色|rt31-14
3|1|_ is Joe? At the harbor.|Where|When|乔在哪儿？在海港。|问哪里，回答是地点|问地点|rt31-15
3|1|Would you _ some pork?|like|likes|你想要些猪肉吗？|想要用 would like|礼貌问句|rt31-17
3|1|How _ umbrellas do you have?|many|much|你有多少伞？|能数的名词用 many|问数量|rt31-18
3|1|How _ paper do we need?|much|many|我们需要多少纸？|不能直接数的名词用 much|问数量|rt31-19
3|1|Are you good _ English?|at|of|你擅长英语吗？|be good at 表示擅长|日常喜好|rt31-20
3|1|Where _ the nearest beach?|is|are|最近的海滩在哪儿？|问单个地点用 is|问位置|rt31-21
3|1|Please give me _ pencil case.|my|I|请把我的铅笔盒给我。|my 用在名词前|物主代词|rt31-6
3|1|Can you show _ your toy boat?|me|I|你能给我看看你的玩具船吗？|show 后指我用 me|宾格|rt31-7
3|1|Please take _ to the art gallery.|us|we|请带我们去美术馆。|take 后指我们用 us|宾格|rt31-8
3|1|She gives _ a pen.|him|he|她给他一支钢笔。|动词后指他用 him|宾格|rt31-9
3|1|These are _ crayons.|our|us|这些是我们的蜡笔。|our 用在名词前|表示归属|rt31-10
3|1|Is that _ clock?|their|they|那是他们的钟吗？|their 表示他们的|表示归属|rt31-11
3|1|_ is the window? On the left.|Where|When|窗在哪里？在左边。|问地点用 Where|问位置|rt31-12
3|2|She is _ the clothes now.|folding|folds|她现在正在叠衣服。|is 后用现在分词|进行时|rt32-0
3|2|Are they _ chess now?|playing|play|他们现在正在下国际象棋吗？|正在做，找 ing 形式|进行时|rt32-1
3|2|_ your brother building a tower?|Is|Are|你的哥哥正在搭高塔吗？|看主语，问一个人用 Is|进行时|rt32-2
3|2|The children _ making a model.|are|is|孩子们正在做模型。|孩子们是复数|进行时|rt32-3
3|2|Is there _ chicken left?|much|many|剩下的鸡肉多吗？|不能一件件数，用 much|数量表达|rt32-4
3|2|Are there _ fans on the desk?|many|much|书桌上有很多扇子吗？|能数清件数用 many|数量表达|rt32-5
3|2|There _ some hamsters nearby.|are|is|附近有一些仓鼠。|some 加复数，用 are|数量表达|rt32-6
3|2|There _ some sunlight here.|is|are|这里有一些阳光。|不可数名词用 is|数量表达|rt32-7
3|2|How often does she _ a puzzle?|do|does|她多久拼拼图一次？|does 后面的动词用原形|动词还原|rt32-8
3|2|We don't _ the piano at night.|play|playing|我们晚上不弹钢琴。|否定词后面用原形|动词还原|rt32-9
3|2|I want to _ a gift.|buy|buys|我想买礼物。|想做某事，用 to 加原形|动词还原|rt32-10
3|2|Would you _ this word, please?|read|reading|请你读这个词，好吗？|Would you 后动词用原形|礼貌请求|rt32-11
3|2|Can I have one _ these oranges?|of|at|我可以拿其中一个橙子吗？|one of 表示其中之一|表达分享|rt32-12
3|2|Our home is next _ the shop.|to|of|我们家在商店旁边。|next to 表示紧挨着|位置介词|rt32-13
3|2|_ your parents pilots?|Are|Is|你的父母是飞行员吗？|your parents 是复数|一般疑问|rt32-14
3|2|Whose socks _ these?|are|is|这些袜子是谁的？|东西有好几件|表示归属|rt32-15
3|2|Whose gift _ that?|is|are|那份礼物是谁的？|只有一件东西|表示归属|rt32-16
3|2|My mom helps _ at home.|us|we|我的妈妈在家帮我们。|指我们，放在动词后用 us|宾格|rt32-17
3|2|Why _ you like history?|do|does|你为什么喜欢历史？|do 与 you 搭档|询问喜好|rt32-18
3|2|Let's _ a model together.|make|makes|我们一起做模型吧。|建议一起做，动词用原形|动词还原|rt32-19
3|2|She is _ the plants now.|watering|waters|她现在正在给植物浇水。|is 后用现在分词|进行时|rt32-0
3|2|Are they _ soccer now?|playing|play|他们现在正在踢足球吗？|正在做，找 ing 形式|进行时|rt32-1
3|2|_ your brother playing the piano?|Is|Are|你的哥哥正在弹钢琴吗？|看主语，问一个人用 Is|进行时|rt32-2
3|2|The children _ making a card.|are|is|孩子们正在做贺卡。|孩子们是复数|进行时|rt32-3
3|2|Is there _ bread left?|much|many|剩下的面包多吗？|不能一件件数，用 much|数量表达|rt32-4
3|2|Are there _ books on the desk?|many|much|书桌上有很多书吗？|能数清件数用 many|数量表达|rt32-5
3|2|There _ some owls nearby.|are|is|附近有一些猫头鹰。|some 加复数，用 are|数量表达|rt32-6
3|2|There _ some music here.|is|are|这里有一些音乐。|不可数名词用 is|数量表达|rt32-7
3|2|How often does she _ stories?|write|writes|她多久写故事一次？|does 后面的动词用原形|动词还原|rt32-8
3|2|We don't _ at home at night.|help|helping|我们晚上不做家务。|否定词后面用原形|动词还原|rt32-9
3|2|I want to _ apples.|pick|picks|我想摘苹果。|想做某事，用 to 加原形|动词还原|rt32-10
3|2|Would you _ your hands, please?|clap|clapping|请你拍手，好吗？|Would you 后动词用原形|礼貌请求|rt32-11
3|2|Can I have one _ these mushrooms?|of|at|我可以拿其中一个蘑菇吗？|one of 表示其中之一|表达分享|rt32-12
3|2|Our home is next _ the restaurant.|to|of|我们家在餐馆旁边。|next to 表示紧挨着|位置介词|rt32-13
3|2|_ your parents singers?|Are|Is|你的父母是歌手吗？|your parents 是复数|一般疑问|rt32-14
3|2|Whose erasers _ these?|are|is|这些橡皮是谁的？|东西有好几件|表示归属|rt32-15
3|2|Whose toy boat _ that?|is|are|那艘玩具船是谁的？|只有一件东西|表示归属|rt32-16
3|2|My teacher helps _ at home.|us|we|我的老师在家帮我们。|指我们，放在动词后用 us|宾格|rt32-17
3|2|Why _ you like tennis?|do|does|你为什么喜欢网球？|do 与 you 搭档|询问喜好|rt32-18
3|2|Let's _ the dishes together.|wash|washes|我们一起洗碗吧。|建议一起做，动词用原形|动词还原|rt32-19
3|2|She is _ the zoo now.|visiting|visits|她现在正在逛动物园。|is 后用现在分词|进行时|rt32-0
3|2|Are they _ cats now?|drawing|draw|他们现在正在画猫吗？|正在做，找 ing 形式|进行时|rt32-1
3|2|_ your brother riding a bike?|Is|Are|你的哥哥正在骑自行车吗？|看主语，问一个人用 Is|进行时|rt32-2
3|2|The children _ studying math.|are|is|孩子们正在学数学。|孩子们是复数|进行时|rt32-3
3|2|Is there _ pork left?|much|many|剩下的猪肉多吗？|不能一件件数，用 much|数量表达|rt32-4
3|2|Are there _ gifts on the desk?|many|much|书桌上有很多礼物吗？|能数清件数用 many|数量表达|rt32-5
3|2|There _ some elephants nearby.|are|is|附近有一些大象。|some 加复数，用 are|数量表达|rt32-6
3|2|There _ some wood here.|is|are|这里有一些木材。|不可数名词用 is|数量表达|rt32-7
3|2|How often does she _ magic?|do|does|她多久变魔术一次？|does 后面的动词用原形|动词还原|rt32-8
3|2|We don't _ cakes at night.|make|making|我们晚上不做蛋糕。|否定词后面用原形|动词还原|rt32-9
3|2|I want to _ a song.|sing|sings|我想唱歌。|想做某事，用 to 加原形|动词还原|rt32-10
3|2|Would you _ down, please?|sit|sitting|请你坐下，好吗？|Would you 后动词用原形|礼貌请求|rt32-11
3|2|Can I have one _ these cookies?|of|at|我可以拿其中一块饼干吗？|one of 表示其中之一|表达分享|rt32-12
3|2|Our home is next _ the farm.|to|of|我们家在农场旁边。|next to 表示紧挨着|位置介词|rt32-13
3|2|_ your parents pianists?|Are|Is|你的父母是钢琴家吗？|your parents 是复数|一般疑问|rt32-14
3|2|Whose brushes _ these?|are|is|这些画笔是谁的？|东西有好几件|表示归属|rt32-15
3|2|Whose bowl _ that?|is|are|那个碗是谁的？|只有一件东西|表示归属|rt32-16
3|2|My little sister helps _ at home.|us|we|我的妹妹在家帮我们。|指我们，放在动词后用 us|宾格|rt32-17
3|2|Why _ you like basketball?|do|does|你为什么喜欢篮球？|do 与 you 搭档|询问喜好|rt32-18
3|2|Let's _ at home together.|help|helps|我们一起做家务吧。|建议一起做，动词用原形|动词还原|rt32-19
3|2|She is _ a tower now.|building|builds|她现在正在搭高塔。|is 后用现在分词|进行时|rt32-0
3|2|Are they _ a friend now?|helping|help|他们现在正在帮助朋友吗？|正在做，找 ing 形式|进行时|rt32-1
3|2|_ your brother playing tennis?|Is|Are|你的哥哥正在打网球吗？|看主语，问一个人用 Is|进行时|rt32-2
3|2|The children _ cleaning the kitchen.|are|is|孩子们正在打扫厨房。|孩子们是复数|进行时|rt32-3
3|2|Is there _ milk left?|much|many|剩下的牛奶多吗？|不能一件件数，用 much|数量表达|rt32-4
3|2|Are there _ keys on the desk?|many|much|书桌上有很多钥匙吗？|能数清件数用 many|数量表达|rt32-5
3|2|There _ some bears nearby.|are|is|附近有一些熊。|some 加复数，用 are|数量表达|rt32-6
3|2|There _ some bread here.|is|are|这里有一些面包。|不可数名词用 is|数量表达|rt32-7
3|2|How often does she _ Chinese?|speak|speaks|她多久说中文一次？|does 后面的动词用原形|动词还原|rt32-8
3|2|We don't _ stories at night.|tell|telling|我们晚上不讲故事。|否定词后面用原形|动词还原|rt32-9
3|2|I want to _ the zoo.|visit|visits|我想逛动物园。|想做某事，用 to 加原形|动词还原|rt32-10
3|2|Would you _ up, please?|look|looking|请你抬头看，好吗？|Would you 后动词用原形|礼貌请求|rt32-11
3|2|Can I have one _ these strawberries?|of|at|我可以拿其中一颗草莓吗？|one of 表示其中之一|表达分享|rt32-12
3|2|Our home is next _ the hospital.|to|of|我们家在医院旁边。|next to 表示紧挨着|位置介词|rt32-13
3|2|_ your parents painters?|Are|Is|你的父母是油画家吗？|your parents 是复数|一般疑问|rt32-14
3|2|Whose notebooks _ these?|are|is|这些笔记本是谁的？|东西有好几件|表示归属|rt32-15
3|2|Whose puzzle _ that?|is|are|那盒拼图是谁的？|只有一件东西|表示归属|rt32-16
3|2|My uncle helps _ at home.|us|we|我的叔叔在家帮我们。|指我们，放在动词后用 us|宾格|rt32-17
3|2|Why _ you like geography?|do|does|你为什么喜欢地理？|do 与 you 搭档|询问喜好|rt32-18
3|2|Let's _ the clothes together.|fold|folds|我们一起叠衣服吧。|建议一起做，动词用原形|动词还原|rt32-19
3|2|She is _ apples now.|picking|picks|她现在正在摘苹果。|is 后用现在分词|进行时|rt32-0
3|2|Are they _ a picture now?|drawing|draw|他们现在正在画画吗？|正在做，找 ing 形式|进行时|rt32-1
3|2|_ your brother buying a gift?|Is|Are|你的哥哥正在买礼物吗？|看主语，问一个人用 Is|进行时|rt32-2
3|2|The children _ walking the dog.|are|is|孩子们正在遛狗。|孩子们是复数|进行时|rt32-3
3|2|Is there _ salad left?|much|many|剩下的沙拉多吗？|不能一件件数，用 much|数量表达|rt32-4
3|2|Are there _ forks on the desk?|many|much|书桌上有很多叉子吗？|能数清件数用 many|数量表达|rt32-5
3|2|There _ some foxes nearby.|are|is|附近有一些狐狸。|some 加复数，用 are|数量表达|rt32-6
3|2|There _ some soup here.|is|are|这里有一些汤。|不可数名词用 is|数量表达|rt32-7
3|2|How often does she _ a bike?|ride|rides|她多久骑自行车一次？|does 后面的动词用原形|动词还原|rt32-8
3|2|We don't _ chess at night.|play|playing|我们晚上不下国际象棋。|否定词后面用原形|动词还原|rt32-9
3|2|I want to _ in the sea.|swim|swims|我想在海里游泳。|想做某事，用 to 加原形|动词还原|rt32-10
3|2|Would you _ the ball, please?|pass|passing|请你传球，好吗？|Would you 后动词用原形|礼貌请求|rt32-11
3|2|Can I have one _ these plums?|of|at|我可以拿其中一个李子吗？|one of 表示其中之一|表达分享|rt32-12
3|2|Our home is next _ the park.|to|of|我们家在公园旁边。|next to 表示紧挨着|位置介词|rt32-13
3|2|_ your parents musicians?|Are|Is|你的父母是音乐家吗？|your parents 是复数|一般疑问|rt32-14
3|2|Whose sweaters _ these?|are|is|这些毛衣是谁的？|东西有好几件|表示归属|rt32-15
3|2|Whose block _ that?|is|are|那块积木是谁的？|只有一件东西|表示归属|rt32-16
3|2|My best friend helps _ at home.|us|we|我的好朋友在家帮我们。|指我们，放在动词后用 us|宾格|rt32-17
3|2|Why _ you like math?|do|does|你为什么喜欢数学？|do 与 you 搭档|询问喜好|rt32-18
3|2|Let's _ the book together.|open|opens|我们一起打开书吧。|建议一起做，动词用原形|动词还原|rt32-19
3|2|She is _ the dog now.|feeding|feeds|她现在正在喂狗。|is 后用现在分词|进行时|rt32-0
3|2|Are they _ the question now?|answering|answer|他们现在正在回答问题吗？|正在做，找 ing 形式|进行时|rt32-1
3|2|_ your brother telling a joke?|Is|Are|你的哥哥正在讲笑话吗？|看主语，问一个人用 Is|进行时|rt32-2
3|2|The children _ cleaning the board.|are|is|孩子们正在擦黑板。|孩子们是复数|进行时|rt32-3
3|2|Is there _ fish left?|much|many|剩下的鱼肉多吗？|不能一件件数，用 much|数量表达|rt32-4
3|2|Are there _ maps on the desk?|many|much|书桌上有很多地图吗？|能数清件数用 many|数量表达|rt32-5
3|2|There _ some hens nearby.|are|is|附近有一些母鸡。|some 加复数，用 are|数量表达|rt32-6
3|2|There _ some time here.|is|are|这里有一些时间。|不可数名词用 is|数量表达|rt32-7
3|2|How often does she _ the board?|clean|cleans|她多久擦黑板一次？|does 后面的动词用原形|动词还原|rt32-8
3|2|We don't _ magic at night.|do|doing|我们晚上不变魔术。|否定词后面用原形|动词还原|rt32-9
3|2|I want to _ a meal.|cook|cooks|我想做饭。|想做某事，用 to 加原形|动词还原|rt32-10
3|2|Would you _ the door, please?|open|opening|请你开门，好吗？|Would you 后动词用原形|礼貌请求|rt32-11
3|2|Can I have one _ these sandwiches?|of|at|我可以拿其中一个三明治吗？|one of 表示其中之一|表达分享|rt32-12
3|2|Our home is next _ the supermarket.|to|of|我们家在超市旁边。|next to 表示紧挨着|位置介词|rt32-13
3|2|_ your parents workers?|Are|Is|你的父母是工人吗？|your parents 是复数|一般疑问|rt32-14
3|2|Whose jackets _ these?|are|is|这些夹克是谁的？|东西有好几件|表示归属|rt32-15
3|2|Whose fan _ that?|is|are|那把扇子是谁的？|只有一件东西|表示归属|rt32-16
3|2|My neighbor helps _ at home.|us|we|我的邻居在家帮我们。|指我们，放在动词后用 us|宾格|rt32-17
3|2|Why _ you like Spanish?|do|does|你为什么喜欢西班牙语？|do 与 you 搭档|询问喜好|rt32-18
3|2|Let's _ a card together.|make|makes|我们一起做贺卡吧。|建议一起做，动词用原形|动词还原|rt32-19
3|2|She is _ a gift now.|buying|buys|她现在正在买礼物。|is 后用现在分词|进行时|rt32-0
3|2|Are they _ stories now?|writing|write|他们现在正在写故事吗？|正在做，找 ing 形式|进行时|rt32-1
3|2|_ your brother singing songs?|Is|Are|你的哥哥正在唱歌吗？|看主语，问一个人用 Is|进行时|rt32-2
3|2|The children _ washing the car.|are|is|孩子们正在洗车。|孩子们是复数|进行时|rt32-3
3|2|Are there _ brushes on the desk?|many|much|书桌上有很多画笔吗？|能数清件数用 many|数量表达|rt32-5
3|2|There _ some parrots nearby.|are|is|附近有一些鹦鹉。|some 加复数，用 are|数量表达|rt32-6
3|2|There _ some money here.|is|are|这里有一些钱。|不可数名词用 is|数量表达|rt32-7
3|2|How often does she _ a poem?|write|writes|她多久写诗一次？|does 后面的动词用原形|动词还原|rt32-8
3|2|We don't _ a kite at night.|fly|flying|我们晚上不放风筝。|否定词后面用原形|动词还原|rt32-9
3|2|I want to _ a whale.|see|sees|我想看到鲸鱼。|想做某事，用 to 加原形|动词还原|rt32-10
3|2|Would you _ a seat, please?|take|taking|请你入座，好吗？|Would you 后动词用原形|礼貌请求|rt32-11
3|2|Can I have one _ these coconuts?|of|at|我可以拿其中一个椰子吗？|one of 表示其中之一|表达分享|rt32-12
3|2|Our home is next _ the train station.|to|of|我们家在火车站旁边。|next to 表示紧挨着|位置介词|rt32-13
3|2|_ your parents astronauts?|Are|Is|你的父母是宇航员吗？|your parents 是复数|一般疑问|rt32-14
3|2|Whose boxes _ these?|are|is|这些盒子是谁的？|东西有好几件|表示归属|rt32-15
3|2|Whose puppet _ that?|is|are|那个手偶是谁的？|只有一件东西|表示归属|rt32-16
3|2|My brother helps _ at home.|us|we|我的哥哥在家帮我们。|指我们，放在动词后用 us|宾格|rt32-17
3|2|Why _ you like football?|do|does|你为什么喜欢橄榄球？|do 与 you 搭档|询问喜好|rt32-18
3|2|Let's _ bread together.|bake|bakes|我们一起烤面包吧。|建议一起做，动词用原形|动词还原|rt32-19
3|2|She is _ a song now.|singing|sings|她现在正在唱歌。|is 后用现在分词|进行时|rt32-0
3|2|Are they _ a song now?|learning|learn|他们现在正在学唱歌吗？|正在做，找 ing 形式|进行时|rt32-1
3|2|_ your brother writing stories?|Is|Are|你的哥哥正在写故事吗？|看主语，问一个人用 Is|进行时|rt32-2
3|2|The children _ sweeping the floor.|are|is|孩子们正在扫地。|孩子们是复数|进行时|rt32-3
3|2|Is there _ butter left?|much|many|剩下的黄油多吗？|不能一件件数，用 much|数量表达|rt32-4
3|2|Are there _ stamps on the desk?|many|much|书桌上有很多邮票吗？|能数清件数用 many|数量表达|rt32-5
3|2|There _ some geese nearby.|are|is|附近有一些鹅。|some 加复数，用 are|数量表达|rt32-6
3|2|There _ some chicken here.|is|are|这里有一些鸡肉。|不可数名词用 is|数量表达|rt32-7
3|2|We don't _ the plants at night.|water|watering|我们晚上不给植物浇水。|否定词后面用原形|动词还原|rt32-9
3|2|I want to _ a game.|play|plays|我想玩游戏。|想做某事，用 to 加原形|动词还原|rt32-10
3|2|Would you _ the window, please?|close|closing|请你关窗，好吗？|Would you 后动词用原形|礼貌请求|rt32-11
3|2|Can I have one _ these kiwis?|of|at|我可以拿其中一个猕猴桃吗？|one of 表示其中之一|表达分享|rt32-12
3|2|Our home is next _ the science museum.|to|of|我们家在科技馆旁边。|next to 表示紧挨着|位置介词|rt32-13
3|2|_ your parents designers?|Are|Is|你的父母是设计师吗？|your parents 是复数|一般疑问|rt32-14
3|2|Whose skirts _ these?|are|is|这些裙子是谁的？|东西有好几件|表示归属|rt32-15
3|2|Whose bell _ that?|is|are|那个铃铛是谁的？|只有一件东西|表示归属|rt32-16
3|2|My friend helps _ at home.|us|we|我的朋友在家帮我们。|指我们，放在动词后用 us|宾格|rt32-17
3|2|Why _ you like French?|do|does|你为什么喜欢法语？|do 与 you 搭档|询问喜好|rt32-18
3|2|Let's _ a poem together.|write|writes|我们一起写诗吧。|建议一起做，动词用原形|动词还原|rt32-19
3|2|She is _ dinner now.|cooking|cooks|她现在正在做晚饭。|is 后用现在分词|进行时|rt32-0
3|2|Are they _ Chinese now?|speaking|speak|他们现在正在说中文吗？|正在做，找 ing 形式|进行时|rt32-1
3|2|_ your brother doing magic?|Is|Are|你的哥哥正在变魔术吗？|看主语，问一个人用 Is|进行时|rt32-2
3|2|The children _ folding the clothes.|are|is|孩子们正在叠衣服。|孩子们是复数|进行时|rt32-3
3|2|Is there _ apple juice left?|much|many|剩下的苹果汁多吗？|不能一件件数，用 much|数量表达|rt32-4
3|2|Are there _ stickers on the desk?|many|much|书桌上有很多贴纸吗？|能数清件数用 many|数量表达|rt32-5
3|2|There _ some camels nearby.|are|is|附近有一些骆驼。|some 加复数，用 are|数量表达|rt32-6
3|2|There _ some beef here.|is|are|这里有一些牛肉。|不可数名词用 is|数量表达|rt32-7
3|2|How often does she _ a song?|learn|learns|她多久学唱歌一次？|does 后面的动词用原形|动词还原|rt32-8
3|2|I want to _ a boat.|sail|sails|我想驾驶帆船。|想做某事，用 to 加原形|动词还原|rt32-10
3|2|Would you _ your hand, please?|raise|raising|请你举手，好吗？|Would you 后动词用原形|礼貌请求|rt32-11
3|2|Can I have one _ these potatoes?|of|at|我可以拿其中一个土豆吗？|one of 表示其中之一|表达分享|rt32-12
3|2|Our home is next _ the music hall.|to|of|我们家在音乐厅旁边。|next to 表示紧挨着|位置介词|rt32-13
3|2|_ your parents runners?|Are|Is|你的父母是跑步选手吗？|your parents 是复数|一般疑问|rt32-14
3|2|Whose pens _ these?|are|is|这些钢笔是谁的？|东西有好几件|表示归属|rt32-15
3|2|Whose drum _ that?|is|are|那面鼓是谁的？|只有一件东西|表示归属|rt32-16
3|2|My classmate helps _ at home.|us|we|我的同学在家帮我们。|指我们，放在动词后用 us|宾格|rt32-17
3|2|Why _ you like chess?|do|does|你为什么喜欢国际象棋？|do 与 you 搭档|询问喜好|rt32-18
3|2|Let's _ a letter together.|write|writes|我们一起写信吧。|建议一起做，动词用原形|动词还原|rt32-19
3|2|She is _ a movie now.|watching|watches|她现在正在看电影。|is 后用现在分词|进行时|rt32-0
3|2|Are they _ math now?|studying|study|他们现在正在学数学吗？|正在做，找 ing 形式|进行时|rt32-1
3|2|_ your brother taking photos?|Is|Are|你的哥哥正在拍照吗？|看主语，问一个人用 Is|进行时|rt32-2
3|2|The children _ washing the dishes.|are|is|孩子们正在洗碗。|孩子们是复数|进行时|rt32-3
3|2|Is there _ grape juice left?|much|many|剩下的葡萄汁多吗？|不能一件件数，用 much|数量表达|rt32-4
3|2|Are there _ towels on the desk?|many|much|书桌上有很多毛巾吗？|能数清件数用 many|数量表达|rt32-5
3|2|There _ some turtles nearby.|are|is|附近有一些乌龟。|some 加复数，用 are|数量表达|rt32-6
3|2|There _ some snow here.|is|are|这里有一些雪。|不可数名词用 is|数量表达|rt32-7
3|2|How often does she _ a model?|make|makes|她多久做模型一次？|does 后面的动词用原形|动词还原|rt32-8
3|2|We don't _ the clothes at night.|fold|folding|我们晚上不叠衣服。|否定词后面用原形|动词还原|rt32-9
3|2|I want to _ a kite.|make|makes|我想做风筝。|想做某事，用 to 加原形|动词还原|rt32-10
3|2|Would you _ your nose, please?|touch|touching|请你摸摸鼻子，好吗？|Would you 后动词用原形|礼貌请求|rt32-11
3|2|Can I have one _ these pies?|of|at|我可以拿其中一个馅饼吗？|one of 表示其中之一|表达分享|rt32-12
3|2|Our home is next _ the zoo.|to|of|我们家在动物园旁边。|next to 表示紧挨着|位置介词|rt32-13
3|2|_ your parents swimmers?|Are|Is|你的父母是游泳运动员吗？|your parents 是复数|一般疑问|rt32-14
3|2|Whose stickers _ these?|are|is|这些贴纸是谁的？|东西有好几件|表示归属|rt32-15
3|2|Whose watch _ that?|is|are|那块手表是谁的？|只有一件东西|表示归属|rt32-16
3|2|My cousin helps _ at home.|us|we|我的表弟在家帮我们。|指我们，放在动词后用 us|宾格|rt32-17
3|2|Why _ you like volleyball?|do|does|你为什么喜欢排球？|do 与 you 搭档|询问喜好|rt32-18
3|2|Let's _ a picture together.|paint|paints|我们一起画画吧。|建议一起做，动词用原形|动词还原|rt32-19
3|2|She is _ a boat now.|painting|paints|她现在正在给小船刷漆。|is 后用现在分词|进行时|rt32-0
3|2|Are they _ the book now?|opening|open|他们现在正在打开书吗？|正在做，找 ing 形式|进行时|rt32-1
3|2|_ your brother reading maps?|Is|Are|你的哥哥正在看地图吗？|看主语，问一个人用 Is|进行时|rt32-2
3|2|The children _ helping at home.|are|is|孩子们正在做家务。|孩子们是复数|进行时|rt32-3
3|2|Is there _ chocolate left?|much|many|剩下的巧克力多吗？|不能一件件数，用 much|数量表达|rt32-4
3|2|Are there _ buttons on the desk?|many|much|书桌上有很多纽扣吗？|能数清件数用 many|数量表达|rt32-5
3|2|There _ some goats nearby.|are|is|附近有一些山羊。|some 加复数，用 are|数量表达|rt32-6
3|2|There _ some sand here.|is|are|这里有一些沙子。|不可数名词用 is|数量表达|rt32-7
3|2|How often does she _ soccer?|play|plays|她多久踢足球一次？|does 后面的动词用原形|动词还原|rt32-8
3|2|We don't _ the dog at night.|feed|feeding|我们晚上不喂狗。|否定词后面用原形|动词还原|rt32-9
3|2|I want to _ a tree.|climb|climbs|我想爬树。|想做某事，用 to 加原形|动词还原|rt32-10
3|2|Would you _ the apple, please?|wash|washing|请你洗苹果，好吗？|Would you 后动词用原形|礼貌请求|rt32-11
3|2|Can I have one _ these carrots?|of|at|我可以拿其中一根胡萝卜吗？|one of 表示其中之一|表达分享|rt32-12
3|2|Our home is next _ the aquarium.|to|of|我们家在水族馆旁边。|next to 表示紧挨着|位置介词|rt32-13
3|2|_ your parents guides?|Are|Is|你的父母是导游吗？|your parents 是复数|一般疑问|rt32-14
3|2|Whose pencil cases _ these?|are|is|这些铅笔盒是谁的？|东西有好几件|表示归属|rt32-15
3|2|Whose toy _ that?|is|are|那件玩具是谁的？|只有一件东西|表示归属|rt32-16
3|2|My grandpa helps _ at home.|us|we|我的爷爷在家帮我们。|指我们，放在动词后用 us|宾格|rt32-17
3|2|Why _ you like baseball?|do|does|你为什么喜欢棒球？|do 与 you 搭档|询问喜好|rt32-18
3|2|Let's _ the dog together.|feed|feeds|我们一起喂狗吧。|建议一起做，动词用原形|动词还原|rt32-19
3|2|She is _ bread now.|baking|bakes|她现在正在烤面包。|is 后用现在分词|进行时|rt32-0
3|2|Are they _ English now?|speaking|speak|他们现在正在说英语吗？|正在做，找 ing 形式|进行时|rt32-1
3|2|_ your brother playing a game?|Is|Are|你的哥哥正在玩游戏吗？|看主语，问一个人用 Is|进行时|rt32-2
3|2|The children _ asking a question.|are|is|孩子们正在提问。|孩子们是复数|进行时|rt32-3
3|2|Is there _ tea left?|much|many|剩下的茶多吗？|不能一件件数，用 much|数量表达|rt32-4
3|2|Are there _ pens on the desk?|many|much|书桌上有很多钢笔吗？|能数清件数用 many|数量表达|rt32-5
3|2|There _ some giraffes nearby.|are|is|附近有一些长颈鹿。|some 加复数，用 are|数量表达|rt32-6
3|2|There _ some chocolate here.|is|are|这里有一些巧克力。|不可数名词用 is|数量表达|rt32-7
3|2|How often does she _ a card?|make|makes|她多久做贺卡一次？|does 后面的动词用原形|动词还原|rt32-8
3|2|We don't _ the car at night.|wash|washing|我们晚上不洗车。|否定词后面用原形|动词还原|rt32-9
3|2|I want to _ a tower.|build|builds|我想搭高塔。|想做某事，用 to 加原形|动词还原|rt32-10
3|2|Would you _ a star, please?|draw|drawing|请你画星星，好吗？|Would you 后动词用原形|礼貌请求|rt32-11
3|2|Can I have one _ these watermelons?|of|at|我可以拿其中一个西瓜吗？|one of 表示其中之一|表达分享|rt32-12
3|2|Our home is next _ the playground.|to|of|我们家在操场旁边。|next to 表示紧挨着|位置介词|rt32-13
3|2|_ your parents players?|Are|Is|你的父母是选手吗？|your parents 是复数|一般疑问|rt32-14
3|2|Whose bags _ these?|are|is|这些包是谁的？|东西有好几件|表示归属|rt32-15
3|2|Whose balloon _ that?|is|are|那个气球是谁的？|只有一件东西|表示归属|rt32-16
3|2|My grandma helps _ at home.|us|we|我的奶奶在家帮我们。|指我们，放在动词后用 us|宾格|rt32-17
3|2|Why _ you like biology?|do|does|你为什么喜欢生物？|do 与 you 搭档|询问喜好|rt32-18
3|2|She is _ out the trash now.|taking|takes|她现在正在倒垃圾。|is 后用现在分词|进行时|rt32-0
3|2|Are they _ the piano now?|playing|play|他们现在正在弹钢琴吗？|正在做，找 ing 形式|进行时|rt32-1
3|2|_ your brother cooking rice?|Is|Are|你的哥哥正在煮饭吗？|看主语，问一个人用 Is|进行时|rt32-2
3|2|The children _ making lunch.|are|is|孩子们正在做午饭。|孩子们是复数|进行时|rt32-3
3|2|Is there _ ice cream left?|much|many|剩下的冰淇淋多吗？|不能一件件数，用 much|数量表达|rt32-4
3|2|Are there _ bags on the desk?|many|much|书桌上有很多包吗？|能数清件数用 many|数量表达|rt32-5
3|2|There _ some otters nearby.|are|is|附近有一些水獭。|some 加复数，用 are|数量表达|rt32-6
3|2|There _ some yogurt here.|is|are|这里有一些酸奶。|不可数名词用 is|数量表达|rt32-7
3|2|How often does she _ songs?|sing|sings|她多久唱歌一次？|does 后面的动词用原形|动词还原|rt32-8
3|2|We don't _ cats at night.|draw|drawing|我们晚上不画猫。|否定词后面用原形|动词还原|rt32-9
3|2|I want to _ a movie.|watch|watches|我想看电影。|想做某事，用 to 加原形|动词还原|rt32-10
3|2|Would you _ me your book, please?|show|showing|请你给我看看你的书，好吗？|Would you 后动词用原形|礼貌请求|rt32-11
3|2|Can I have one _ these pancakes?|of|at|我可以拿其中一张煎饼吗？|one of 表示其中之一|表达分享|rt32-12
3|2|Our home is next _ the bus stop.|to|of|我们家在公交站旁边。|next to 表示紧挨着|位置介词|rt32-13
3|2|_ your parents sailors?|Are|Is|你的父母是水手吗？|your parents 是复数|一般疑问|rt32-14
3|2|Whose coats _ these?|are|is|这些大衣是谁的？|东西有好几件|表示归属|rt32-15
3|2|Whose toy train _ that?|is|are|那列玩具火车是谁的？|只有一件东西|表示归属|rt32-16
3|2|My aunt helps _ at home.|us|we|我的阿姨在家帮我们。|指我们，放在动词后用 us|宾格|rt32-17
3|2|Why _ you like table tennis?|do|does|你为什么喜欢乒乓球？|do 与 you 搭档|询问喜好|rt32-18
3|2|Let's _ the story together.|finish|finishes|我们一起写完故事吧。|建议一起做，动词用原形|动词还原|rt32-19
3|2|She is _ a game now.|playing|plays|她现在正在玩游戏。|is 后用现在分词|进行时|rt32-0
3|2|Are they _ a puzzle now?|doing|do|他们现在正在拼拼图吗？|正在做，找 ing 形式|进行时|rt32-1
3|2|_ your brother speaking English?|Is|Are|你的哥哥正在说英语吗？|看主语，问一个人用 Is|进行时|rt32-2
3|2|The children _ finishing the story.|are|is|孩子们正在写完故事。|孩子们是复数|进行时|rt32-3
3|2|Is there _ cheese left?|much|many|剩下的奶酪多吗？|不能一件件数，用 much|数量表达|rt32-4
3|2|Are there _ bells on the desk?|many|much|书桌上有很多铃铛吗？|能数清件数用 many|数量表达|rt32-5
3|2|There _ some wolves nearby.|are|is|附近有一些狼。|some 加复数，用 are|数量表达|rt32-6
3|2|There _ some butter here.|is|are|这里有一些黄油。|不可数名词用 is|数量表达|rt32-7
3|2|How often does she _ a friend?|help|helps|她多久帮助朋友一次？|does 后面的动词用原形|动词还原|rt32-8
3|2|We don't _ English at night.|speak|speaking|我们晚上不说英语。|否定词后面用原形|动词还原|rt32-9
3|2|Can I have one _ these bananas?|of|at|我可以拿其中一根香蕉吗？|one of 表示其中之一|表达分享|rt32-12
3|2|Our home is next _ the airport.|to|of|我们家在机场旁边。|next to 表示紧挨着|位置介词|rt32-13
3|2|_ your parents writers?|Are|Is|你的父母是作家吗？|your parents 是复数|一般疑问|rt32-14
3|2|Whose boots _ these?|are|is|这些靴子是谁的？|东西有好几件|表示归属|rt32-15
3|2|Whose button _ that?|is|are|那颗纽扣是谁的？|只有一件东西|表示归属|rt32-16
3|2|My sister helps _ at home.|us|we|我的姐姐在家帮我们。|指我们，放在动词后用 us|宾格|rt32-17
3|2|Why _ you like soccer?|do|does|你为什么喜欢足球？|do 与 you 搭档|询问喜好|rt32-18
3|2|Let's _ the kitchen together.|clean|cleans|我们一起打扫厨房吧。|建议一起做，动词用原形|动词还原|rt32-19
3|2|She is _ the car now.|washing|washes|她现在正在洗车。|is 后用现在分词|进行时|rt32-0
3|2|Are they _ a kite now?|flying|fly|他们现在正在放风筝吗？|正在做，找 ing 形式|进行时|rt32-1
4|0|My cousin always _ magic.|does|do|我表弟总是变魔术。|单数主语，动词要变形|日常频率|rt40-0
4|0|My friends often _ tennis.|play|plays|我的朋友们经常打网球。|friends 表示好几个人|日常频率|rt40-1
4|0|When _ your friend do a puzzle?|does|do|你的朋友什么时候拼拼图？|一个人作主语，用 does|日常频率|rt40-2
4|0|How often _ they play outside?|do|does|他们多久在外面玩一次？|they 是复数|日常频率|rt40-3
4|0|We want to _ to the art gallery.|go|going|我们想去美术馆。|want to 后面动词用原形|常用搭配|rt40-4
4|0|She is interested _ art.|in|at|她对美术感兴趣。|interested in 对…感兴趣|常用搭配|rt40-5
4|0|Thank you _ watering the plants.|for|at|谢谢你给植物浇水。|Thank you for 表示感谢|常用搭配|rt40-6
4|0|Should we _ cats today?|draw|draws|我们今天应该画猫吗？|should 后用原形|情态动词|rt40-7
4|0|We must _ the floor today.|sweep|sweeping|我们今天必须扫地。|must 后用动词原形|情态动词|rt40-8
4|0|Could we _ a ball tomorrow?|catch|catches|我们明天能接球吗？|could 后用动词原形|情态动词|rt40-9
4|0|My little brother _ to bed early.|goes|go|我的弟弟很早就睡觉。|一个人作主语用 goes|动词变化|rt40-10
4|0|The scientist _ near the sea.|lives|live|这位科学家住在海边。|这位是一个人，用 lives|动词变化|rt40-11
4|0|Two musicians _ on this street.|live|lives|两名音乐家住在这条街上。|两个人，动词用原形|动词变化|rt40-12
4|0|The coin _ under the chair.|is|are|硬币在椅子下面。|主语只有一件，用 is|物品位置|rt40-13
4|0|Three dogs _ in the garden.|are|is|花园里有三只狗。|三只动物，用 are|物品位置|rt40-14
4|0|Some hot chocolate _ on the table.|is|are|桌上有些热巧克力。|some 加不可数，用 is|搭配选择|rt40-15
4|0|How can I get _ the music hall?|to|of|我怎么去音乐厅？|get to 表示到达|问路|rt40-16
4|0|Will you _ the book with me?|open|opens|你愿意和我一起打开书吗？|will 后面用原形|动词还原|rt40-17
4|0|My grandma has a gift for _.|him|he|我的奶奶有礼物送他。|介词后用宾格|指代选择|rt40-18
4|0|We have music _ Monday morning.|on|in|我们星期一上午上音乐课。|星期几的早晨用 on|时间介词|rt40-19
4|0|My cousin always _ stories.|tells|tell|我表弟总是讲故事。|单数主语，动词要变形|日常频率|rt40-0
4|0|My friends often _ English.|speak|speaks|我的朋友们经常说英语。|friends 表示好几个人|日常频率|rt40-1
4|0|When _ your friend fold the clothes?|does|do|你的朋友什么时候叠衣服？|一个人作主语，用 does|日常频率|rt40-2
4|0|How often _ they play a game?|do|does|他们多久玩游戏一次？|they 是复数|日常频率|rt40-3
4|0|We want to _ to the post office.|go|going|我们想去邮局。|want to 后面动词用原形|常用搭配|rt40-4
4|0|She is interested _ biology.|in|at|她对生物感兴趣。|interested in 对…感兴趣|常用搭配|rt40-5
4|0|Thank you _ cleaning the board.|for|at|谢谢你擦黑板。|Thank you for 表示感谢|常用搭配|rt40-6
4|0|Should we _ maps today?|read|reads|我们今天应该看地图吗？|should 后用原形|情态动词|rt40-7
4|0|We must _ the kitchen today.|clean|cleaning|我们今天必须打扫厨房。|must 后用动词原形|情态动词|rt40-8
4|0|Could we _ a train tomorrow?|take|takes|我们明天能坐火车吗？|could 后用动词原形|情态动词|rt40-9
4|0|My teacher _ to bed early.|goes|go|我的老师很早就睡觉。|一个人作主语用 goes|动词变化|rt40-10
4|0|The sailor _ near the sea.|lives|live|这位水手住在海边。|这位是一个人，用 lives|动词变化|rt40-11
4|0|Two astronauts _ on this street.|live|lives|两名宇航员住在这条街上。|两个人，动词用原形|动词变化|rt40-12
4|0|The pencil _ under the chair.|is|are|铅笔在椅子下面。|主语只有一件，用 is|物品位置|rt40-13
4|0|Three squirrels _ in the garden.|are|is|花园里有三只松鼠。|三只动物，用 are|物品位置|rt40-14
4|0|Some beef _ on the table.|is|are|桌上有些牛肉。|some 加不可数，用 is|搭配选择|rt40-15
4|0|How can I get _ the park?|to|of|我怎么去公园？|get to 表示到达|问路|rt40-16
4|0|Will you _ a bike with me?|ride|rides|你愿意和我一起骑自行车吗？|will 后面用原形|动词还原|rt40-17
4|0|My little brother has a gift for _.|him|he|我的弟弟有礼物送他。|介词后用宾格|指代选择|rt40-18
4|0|We have music _ Thursday morning.|on|in|我们星期四上午上音乐课。|星期几的早晨用 on|时间介词|rt40-19
4|0|My cousin always _ maps.|reads|read|我表弟总是看地图。|单数主语，动词要变形|日常频率|rt40-0
4|0|My friends often _ a kite.|fly|flies|我的朋友们经常放风筝。|friends 表示好几个人|日常频率|rt40-1
4|0|When _ your friend finish the story?|does|do|你的朋友什么时候写完故事？|一个人作主语，用 does|日常频率|rt40-2
4|0|How often _ they cook a meal?|do|does|他们多久做饭一次？|they 是复数|日常频率|rt40-3
4|0|We want to _ to the beach.|go|going|我们想去海滩。|want to 后面动词用原形|常用搭配|rt40-4
4|0|She is interested _ soccer.|in|at|她对足球感兴趣。|interested in 对…感兴趣|常用搭配|rt40-5
4|0|Thank you _ studying math.|for|at|谢谢你学数学。|Thank you for 表示感谢|常用搭配|rt40-6
4|0|Should we _ outside today?|play|plays|我们今天应该在外面玩吗？|should 后用原形|情态动词|rt40-7
4|0|We must _ bikes today.|repair|repairing|我们今天必须修理自行车。|must 后用动词原形|情态动词|rt40-8
4|0|Could we _ a meal tomorrow?|cook|cooks|我们明天能做饭吗？|could 后用动词原形|情态动词|rt40-9
4|0|My sister _ to bed early.|goes|go|我的姐姐很早就睡觉。|一个人作主语用 goes|动词变化|rt40-10
4|0|The player _ near the sea.|lives|live|这位选手住在海边。|这位是一个人，用 lives|动词变化|rt40-11
4|0|Two dancers _ on this street.|live|lives|两名舞者住在这条街上。|两个人，动词用原形|动词变化|rt40-12
4|0|The box _ under the chair.|is|are|盒子在椅子下面。|主语只有一件，用 is|物品位置|rt40-13
4|0|Three ducks _ in the garden.|are|is|花园里有三只鸭子。|三只动物，用 are|物品位置|rt40-14
4|0|Some butter _ on the table.|is|are|桌上有些黄油。|some 加不可数，用 is|搭配选择|rt40-15
4|0|How can I get _ the bookstore?|to|of|我怎么去书店？|get to 表示到达|问路|rt40-16
4|0|Will you _ a song with me?|learn|learns|你愿意和我一起学唱歌吗？|will 后面用原形|动词还原|rt40-17
4|0|My dad has a gift for _.|him|he|我的爸爸有礼物送他。|介词后用宾格|指代选择|rt40-18
4|0|We have music _ Wednesday morning.|on|in|我们星期三上午上音乐课。|星期几的早晨用 on|时间介词|rt40-19
4|0|My cousin always _ a kite.|flies|fly|我表弟总是放风筝。|单数主语，动词要变形|日常频率|rt40-0
4|0|My friends often _ a gift.|buy|buys|我的朋友们经常买礼物。|friends 表示好几个人|日常频率|rt40-1
4|0|When _ your friend clean the windows?|does|do|你的朋友什么时候擦窗户？|一个人作主语，用 does|日常频率|rt40-2
4|0|How often _ they catch a ball?|do|does|他们多久接球一次？|they 是复数|日常频率|rt40-3
4|0|We want to _ to the music hall.|go|going|我们想去音乐厅。|want to 后面动词用原形|常用搭配|rt40-4
4|0|She is interested _ football.|in|at|她对橄榄球感兴趣。|interested in 对…感兴趣|常用搭配|rt40-5
4|0|Thank you _ folding the clothes.|for|at|谢谢你叠衣服。|Thank you for 表示感谢|常用搭配|rt40-6
4|0|Should we _ stories today?|write|writes|我们今天应该写故事吗？|should 后用原形|情态动词|rt40-7
4|0|We must _ the birds today.|feed|feeding|我们今天必须喂鸟。|must 后用动词原形|情态动词|rt40-8
4|0|Could we _ a kite tomorrow?|make|makes|我们明天能做风筝吗？|could 后用动词原形|情态动词|rt40-9
4|0|My grandma _ to bed early.|goes|go|我的奶奶很早就睡觉。|一个人作主语用 goes|动词变化|rt40-10
4|0|The nurse _ near the sea.|lives|live|这位护士住在海边。|这位是一个人，用 lives|动词变化|rt40-11
4|0|Two scientists _ on this street.|live|lives|两名科学家住在这条街上。|两个人，动词用原形|动词变化|rt40-12
4|0|The plate _ under the chair.|is|are|盘子在椅子下面。|主语只有一件，用 is|物品位置|rt40-13
4|0|Three chicks _ in the garden.|are|is|花园里有三只小鸡。|三只动物，用 are|物品位置|rt40-14
4|0|Some water _ on the table.|is|are|桌上有些水。|some 加不可数，用 is|搭配选择|rt40-15
4|0|How can I get _ the shop?|to|of|我怎么去商店？|get to 表示到达|问路|rt40-16
4|0|Will you _ a puzzle with me?|do|does|你愿意和我一起拼拼图吗？|will 后面用原形|动词还原|rt40-17
4|0|My classmate has a gift for _.|him|he|我的同学有礼物送他。|介词后用宾格|指代选择|rt40-18
4|0|We have music _ Tuesday morning.|on|in|我们星期二上午上音乐课。|星期几的早晨用 on|时间介词|rt40-19
4|0|My cousin always _ the floor.|sweeps|sweep|我表弟总是扫地。|单数主语，动词要变形|日常频率|rt40-0
4|0|My friends often _ a ball.|catch|catches|我的朋友们经常接球。|friends 表示好几个人|日常频率|rt40-1
4|0|When _ your friend water the plants?|does|do|你的朋友什么时候给植物浇水？|一个人作主语，用 does|日常频率|rt40-2
4|0|How often _ they make a kite?|do|does|他们多久做风筝一次？|they 是复数|日常频率|rt40-3
4|0|We want to _ to the library.|go|going|我们想去图书馆。|want to 后面动词用原形|常用搭配|rt40-4
4|0|She is interested _ table tennis.|in|at|她对乒乓球感兴趣。|interested in 对…感兴趣|常用搭配|rt40-5
4|0|Thank you _ learning a song.|for|at|谢谢你学唱歌。|Thank you for 表示感谢|常用搭配|rt40-6
4|0|Should we _ chess today?|play|plays|我们今天应该下国际象棋吗？|should 后用原形|情态动词|rt40-7
4|0|We must _ bottles today.|recycle|recycling|我们今天必须回收瓶子。|must 后用动词原形|情态动词|rt40-8
4|0|Could we _ photos tomorrow?|take|takes|我们明天能拍照吗？|could 后用动词原形|情态动词|rt40-9
4|0|My dad _ to bed early.|goes|go|我的爸爸很早就睡觉。|一个人作主语用 goes|动词变化|rt40-10
4|0|The actor _ near the sea.|lives|live|这位演员住在海边。|这位是一个人，用 lives|动词变化|rt40-11
4|0|Two farmers _ on this street.|live|lives|两名农民住在这条街上。|两个人，动词用原形|动词变化|rt40-12
4|0|The spoon _ under the chair.|is|are|勺子在椅子下面。|主语只有一件，用 is|物品位置|rt40-13
4|0|Three grasshoppers _ in the garden.|are|is|花园里有三只蚱蜢。|三只动物，用 are|物品位置|rt40-14
4|0|Some orange juice _ on the table.|is|are|桌上有些橙汁。|some 加不可数，用 is|搭配选择|rt40-15
4|0|How can I get _ the playground?|to|of|我怎么去操场？|get to 表示到达|问路|rt40-16
4|0|Will you _ magic with me?|do|does|你愿意和我一起变魔术吗？|will 后面用原形|动词还原|rt40-17
4|0|My best friend has a gift for _.|him|he|我的好朋友有礼物送他。|介词后用宾格|指代选择|rt40-18
4|0|We have music _ Friday morning.|on|in|我们星期五上午上音乐课。|星期几的早晨用 on|时间介词|rt40-19
4|0|My cousin always _ the clothes.|folds|fold|我表弟总是叠衣服。|单数主语，动词要变形|日常频率|rt40-0
4|0|My friends often _ a game.|play|plays|我的朋友们经常玩游戏。|friends 表示好几个人|日常频率|rt40-1
4|0|When _ your friend walk the dog?|does|do|你的朋友什么时候遛狗？|一个人作主语，用 does|日常频率|rt40-2
4|0|How often _ they make a model?|do|does|他们多久做模型一次？|they 是复数|日常频率|rt40-3
4|0|We want to _ to the farm.|go|going|我们想去农场。|want to 后面动词用原形|常用搭配|rt40-4
4|0|She is interested _ music.|in|at|她对音乐感兴趣。|interested in 对…感兴趣|常用搭配|rt40-5
4|0|Thank you _ making a card.|for|at|谢谢你做贺卡。|Thank you for 表示感谢|常用搭配|rt40-6
4|0|Should we _ photos today?|take|takes|我们今天应该拍照吗？|should 后用原形|情态动词|rt40-7
4|0|We must _ water today.|save|saving|我们今天必须节约用水。|must 后用动词原形|情态动词|rt40-8
4|0|Could we _ a hill tomorrow?|climb|climbs|我们明天能爬山吗？|could 后用动词原形|情态动词|rt40-9
4|0|My classmate _ to bed early.|goes|go|我的同学很早就睡觉。|一个人作主语用 goes|动词变化|rt40-10
4|0|The dancer _ near the sea.|lives|live|这位舞者住在海边。|这位是一个人，用 lives|动词变化|rt40-11
4|0|Two actors _ on this street.|live|lives|两名演员住在这条街上。|两个人，动词用原形|动词变化|rt40-12
4|0|The watch _ under the chair.|is|are|手表在椅子下面。|主语只有一件，用 is|物品位置|rt40-13
4|0|Three bats _ in the garden.|are|is|花园里有三只蝙蝠。|三只动物，用 are|物品位置|rt40-14
4|0|Some bread _ on the table.|is|are|桌上有些面包。|some 加不可数，用 is|搭配选择|rt40-15
4|0|How can I get _ the zoo?|to|of|我怎么去动物园？|get to 表示到达|问路|rt40-16
4|0|Will you _ the piano with me?|play|plays|你愿意和我一起弹钢琴吗？|will 后面用原形|动词还原|rt40-17
4|0|My cousin has a gift for _.|him|he|我的表弟有礼物送他。|介词后用宾格|指代选择|rt40-18
4|0|We have music _ Saturday morning.|on|in|我们星期六上午上音乐课。|星期几的早晨用 on|时间介词|rt40-19
4|0|My cousin always _ dinner.|cooks|cook|我表弟总是做晚饭。|单数主语，动词要变形|日常频率|rt40-0
4|0|My friends often _ a map.|draw|draws|我的朋友们经常画地图。|friends 表示好几个人|日常频率|rt40-1
4|0|When _ your friend cook dinner?|does|do|你的朋友什么时候做晚饭？|一个人作主语，用 does|日常频率|rt40-2
4|0|How often _ they paint a picture?|do|does|他们多久画画一次？|they 是复数|日常频率|rt40-3
4|0|We want to _ to the bookstore.|go|going|我们想去书店。|want to 后面动词用原形|常用搭配|rt40-4
4|0|She is interested _ Chinese.|in|at|她对语文感兴趣。|interested in 对…感兴趣|常用搭配|rt40-5
4|0|Thank you _ doing a puzzle.|for|at|谢谢你拼拼图。|Thank you for 表示感谢|常用搭配|rt40-6
4|0|Should we _ tennis today?|play|plays|我们今天应该打网球吗？|should 后用原形|情态动词|rt40-7
4|0|We must _ dinner today.|cook|cooking|我们今天必须做晚饭。|must 后用动词原形|情态动词|rt40-8
4|0|Could we _ outside tomorrow?|play|plays|我们明天能在外面玩吗？|could 后用动词原形|情态动词|rt40-9
4|0|My friend _ to bed early.|goes|go|我的朋友很早就睡觉。|一个人作主语用 goes|动词变化|rt40-10
4|0|The engineer _ near the sea.|lives|live|这位工程师住在海边。|这位是一个人，用 lives|动词变化|rt40-11
4|0|Two reporters _ on this street.|live|lives|两名记者住在这条街上。|两个人，动词用原形|动词变化|rt40-12
4|0|The pen _ under the chair.|is|are|钢笔在椅子下面。|主语只有一件，用 is|物品位置|rt40-13
4|0|Three spiders _ in the garden.|are|is|花园里有三只蜘蛛。|三只动物，用 are|物品位置|rt40-14
4|0|Some soup _ on the table.|is|are|桌上有些汤。|some 加不可数，用 is|搭配选择|rt40-15
4|0|How can I get _ the school?|to|of|我怎么去学校？|get to 表示到达|问路|rt40-16
4|0|Will you _ tennis with me?|play|plays|你愿意和我一起打网球吗？|will 后面用原形|动词还原|rt40-17
4|0|My little sister has a gift for _.|him|he|我的妹妹有礼物送他。|介词后用宾格|指代选择|rt40-18
4|0|We have music _ Sunday morning.|on|in|我们星期日上午上音乐课。|星期几的早晨用 on|时间介词|rt40-19
4|0|My cousin always _ the piano.|plays|play|我表弟总是弹钢琴。|单数主语，动词要变形|日常频率|rt40-0
4|0|My friends often _ a tower.|build|builds|我的朋友们经常搭高塔。|friends 表示好几个人|日常频率|rt40-1
4|0|When _ your friend feed the dog?|does|do|你的朋友什么时候喂狗？|一个人作主语，用 does|日常频率|rt40-2
4|0|How often _ they take photos?|do|does|他们多久拍照一次？|they 是复数|日常频率|rt40-3
4|0|We want to _ to the theater.|go|going|我们想去剧院。|want to 后面动词用原形|常用搭配|rt40-4
4|0|She is interested _ math.|in|at|她对数学感兴趣。|interested in 对…感兴趣|常用搭配|rt40-5
4|0|Thank you _ taking out the trash.|for|at|谢谢你倒垃圾。|Thank you for 表示感谢|常用搭配|rt40-6
4|0|We must _ flowers today.|grow|growing|我们今天必须种花。|must 后用动词原形|情态动词|rt40-8
4|0|Could we _ a snowman tomorrow?|make|makes|我们明天能堆雪人吗？|could 后用动词原形|情态动词|rt40-9
4|0|My uncle _ to bed early.|goes|go|我的叔叔很早就睡觉。|一个人作主语用 goes|动词变化|rt40-10
4|0|The musician _ near the sea.|lives|live|这位音乐家住在海边。|这位是一个人，用 lives|动词变化|rt40-11
4|0|Two vets _ on this street.|live|lives|两名兽医住在这条街上。|两个人，动词用原形|动词变化|rt40-12
4|0|The map _ under the chair.|is|are|地图在椅子下面。|主语只有一件，用 is|物品位置|rt40-13
4|0|Three snails _ in the garden.|are|is|花园里有三只蜗牛。|三只动物，用 are|物品位置|rt40-14
4|0|Some warm water _ on the table.|is|are|桌上有些温水。|some 加不可数，用 is|搭配选择|rt40-15
4|0|How can I get _ the farm?|to|of|我怎么去农场？|get to 表示到达|问路|rt40-16
4|0|Will you _ stories with me?|tell|tells|你愿意和我一起讲故事吗？|will 后面用原形|动词还原|rt40-17
4|0|My uncle has a gift for _.|him|he|我的叔叔有礼物送他。|介词后用宾格|指代选择|rt40-18
4|0|My cousin always _ English.|speaks|speak|我表弟总是说英语。|单数主语，动词要变形|日常频率|rt40-0
4|0|My friends often _ rice.|cook|cooks|我的朋友们经常煮饭。|friends 表示好几个人|日常频率|rt40-1
4|0|When _ your friend study math?|does|do|你的朋友什么时候学数学？|一个人作主语，用 does|日常频率|rt40-2
4|0|How often _ they ask a question?|do|does|他们多久提问一次？|they 是复数|日常频率|rt40-3
4|0|We want to _ to the playground.|go|going|我们想去操场。|want to 后面动词用原形|常用搭配|rt40-4
4|0|She is interested _ volleyball.|in|at|她对排球感兴趣。|interested in 对…感兴趣|常用搭配|rt40-5
4|0|Thank you _ writing a poem.|for|at|谢谢你写诗。|Thank you for 表示感谢|常用搭配|rt40-6
4|0|Should we _ a meal today?|cook|cooks|我们今天应该做饭吗？|should 后用原形|情态动词|rt40-7
4|0|We must _ energy today.|save|saving|我们今天必须节约能源。|must 后用动词原形|情态动词|rt40-8
4|0|Could we _ an island tomorrow?|visit|visits|我们明天能游览海岛吗？|could 后用动词原形|情态动词|rt40-9
4|0|My neighbor _ to bed early.|goes|go|我的邻居很早就睡觉。|一个人作主语用 goes|动词变化|rt40-10
4|0|The teacher _ near the sea.|lives|live|这位老师住在海边。|这位是一个人，用 lives|动词变化|rt40-11
4|0|Two sailors _ on this street.|live|lives|两名水手住在这条街上。|两个人，动词用原形|动词变化|rt40-12
4|0|The stamp _ under the chair.|is|are|邮票在椅子下面。|主语只有一件，用 is|物品位置|rt40-13
4|0|Three dragonflies _ in the garden.|are|is|花园里有三只蜻蜓。|三只动物，用 are|物品位置|rt40-14
4|0|Some tea _ on the table.|is|are|桌上有些茶。|some 加不可数，用 is|搭配选择|rt40-15
4|0|How can I get _ the library?|to|of|我怎么去图书馆？|get to 表示到达|问路|rt40-16
4|0|Will you _ a card with me?|make|makes|你愿意和我一起做贺卡吗？|will 后面用原形|动词还原|rt40-17
4|0|My neighbor has a gift for _.|him|he|我的邻居有礼物送他。|介词后用宾格|指代选择|rt40-18
4|0|My cousin always _ out the trash.|takes|take|我表弟总是倒垃圾。|单数主语，动词要变形|日常频率|rt40-0
4|0|My friends often _ songs.|sing|sings|我的朋友们经常唱歌。|friends 表示好几个人|日常频率|rt40-1
4|0|When _ your friend clean the board?|does|do|你的朋友什么时候擦黑板？|一个人作主语，用 does|日常频率|rt40-2
4|0|How often _ they speak Chinese?|do|does|他们多久说中文一次？|they 是复数|日常频率|rt40-3
4|0|We want to _ to the station.|go|going|我们想去车站。|want to 后面动词用原形|常用搭配|rt40-4
4|0|She is interested _ English.|in|at|她对英语感兴趣。|interested in 对…感兴趣|常用搭配|rt40-5
4|0|Thank you _ helping at home.|for|at|谢谢你做家务。|Thank you for 表示感谢|常用搭配|rt40-6
4|0|Should we _ a movie today?|watch|watches|我们今天应该看电影吗？|should 后用原形|情态动词|rt40-7
4|0|We must _ rainwater today.|collect|collecting|我们今天必须收集雨水。|must 后用动词原形|情态动词|rt40-8
4|0|Could we _ the sunset tomorrow?|watch|watches|我们明天能看日落吗？|could 后用动词原形|情态动词|rt40-9
4|0|My cousin _ to bed early.|goes|go|我的表弟很早就睡觉。|一个人作主语用 goes|动词变化|rt40-10
4|0|The pianist _ near the sea.|lives|live|这位钢琴家住在海边。|这位是一个人，用 lives|动词变化|rt40-11
4|0|Two players _ on this street.|live|lives|两名选手住在这条街上。|两个人，动词用原形|动词变化|rt40-12
4|0|The bowl _ under the chair.|is|are|碗在椅子下面。|主语只有一件，用 is|物品位置|rt40-13
4|0|Three hens _ in the garden.|are|is|花园里有三只母鸡。|三只动物，用 are|物品位置|rt40-14
4|0|Some milk _ on the table.|is|are|桌上有些牛奶。|some 加不可数，用 is|搭配选择|rt40-15
4|0|How can I get _ the harbor?|to|of|我怎么去海港？|get to 表示到达|问路|rt40-16
4|0|Will you _ the drums with me?|play|plays|你愿意和我一起打鼓吗？|will 后面用原形|动词还原|rt40-17
4|0|My teacher has a gift for _.|him|he|我的老师有礼物送他。|介词后用宾格|指代选择|rt40-18
4|0|My cousin always _ the drums.|plays|play|我表弟总是打鼓。|单数主语，动词要变形|日常频率|rt40-0
4|0|My friends often _ outside.|play|plays|我的朋友们经常在外面玩。|friends 表示好几个人|日常频率|rt40-1
4|0|When _ your friend sweep the floor?|does|do|你的朋友什么时候扫地？|一个人作主语，用 does|日常频率|rt40-2
4|0|How often _ they watch a movie?|do|does|他们多久看电影一次？|they 是复数|日常频率|rt40-3
4|0|We want to _ to the zoo.|go|going|我们想去动物园。|want to 后面动词用原形|常用搭配|rt40-4
4|0|She is interested _ chess.|in|at|她对国际象棋感兴趣。|interested in 对…感兴趣|常用搭配|rt40-5
4|0|Thank you _ writing a letter.|for|at|谢谢你写信。|Thank you for 表示感谢|常用搭配|rt40-6
4|0|Should we _ a kite today?|make|makes|我们今天应该做风筝吗？|should 后用原形|情态动词|rt40-7
4|0|We must _ animals today.|protect|protecting|我们今天必须保护动物。|must 后用动词原形|情态动词|rt40-8
4|0|Could we _ a game tomorrow?|play|plays|我们明天能玩游戏吗？|could 后用动词原形|情态动词|rt40-9
4|0|My aunt _ to bed early.|goes|go|我的阿姨很早就睡觉。|一个人作主语用 goes|动词变化|rt40-10
4|0|The writer _ near the sea.|lives|live|这位作家住在海边。|这位是一个人，用 lives|动词变化|rt40-11
4|0|Two pilots _ on this street.|live|lives|两名飞行员住在这条街上。|两个人，动词用原形|动词变化|rt40-12
4|0|The crayon _ under the chair.|is|are|蜡笔在椅子下面。|主语只有一件，用 is|物品位置|rt40-13
4|0|Three turtles _ in the garden.|are|is|花园里有三只乌龟。|三只动物，用 are|物品位置|rt40-14
4|0|Some black tea _ on the table.|is|are|桌上有些红茶。|some 加不可数，用 is|搭配选择|rt40-15
4|0|How can I get _ the bus stop?|to|of|我怎么去公交站？|get to 表示到达|问路|rt40-16
4|0|Will you _ chess with me?|play|plays|你愿意和我一起下国际象棋吗？|will 后面用原形|动词还原|rt40-17
4|0|My aunt has a gift for _.|him|he|我的阿姨有礼物送他。|介词后用宾格|指代选择|rt40-18
4|0|My cousin always _ lunch.|makes|make|我表弟总是做午饭。|单数主语，动词要变形|日常频率|rt40-0
4|0|My friends often _ cats.|draw|draws|我的朋友们经常画猫。|friends 表示好几个人|日常频率|rt40-1
4|0|When _ your friend set the table?|does|do|你的朋友什么时候摆餐具？|一个人作主语，用 does|日常频率|rt40-2
4|0|How often _ they help a friend?|do|does|他们多久帮助朋友一次？|they 是复数|日常频率|rt40-3
4|0|We want to _ to the airport.|go|going|我们想去机场。|want to 后面动词用原形|常用搭配|rt40-4
4|0|She is interested _ hockey.|in|at|她对冰球感兴趣。|interested in 对…感兴趣|常用搭配|rt40-5
4|0|Thank you _ finishing the story.|for|at|谢谢你写完故事。|Thank you for 表示感谢|常用搭配|rt40-6
4|0|Should we _ English today?|speak|speaks|我们今天应该说英语吗？|should 后用原形|情态动词|rt40-7
4|0|We must _ bread today.|bake|baking|我们今天必须烤面包。|must 后用动词原形|情态动词|rt40-8
4|0|Could we _ camping tomorrow?|go|goes|我们明天能去露营吗？|could 后用动词原形|情态动词|rt40-9
4|0|My best friend _ to bed early.|goes|go|我的好朋友很早就睡觉。|一个人作主语用 goes|动词变化|rt40-10
4|0|The inventor _ near the sea.|lives|live|这位发明家住在海边。|这位是一个人，用 lives|动词变化|rt40-11
4|0|Two singers _ on this street.|live|lives|两名歌手住在这条街上。|两个人，动词用原形|动词变化|rt40-12
4|0|The pencil case _ under the chair.|is|are|铅笔盒在椅子下面。|主语只有一件，用 is|物品位置|rt40-13
4|0|Three beetles _ in the garden.|are|is|花园里有三只甲虫。|三只动物，用 are|物品位置|rt40-14
4|0|Some green tea _ on the table.|is|are|桌上有些绿茶。|some 加不可数，用 is|搭配选择|rt40-15
4|0|How can I get _ the bakery?|to|of|我怎么去面包店？|get to 表示到达|问路|rt40-16
4|0|Will you _ cakes with me?|make|makes|你愿意和我一起做蛋糕吗？|will 后面用原形|动词还原|rt40-17
4|0|My grandpa has a gift for _.|him|he|我的爷爷有礼物送他。|介词后用宾格|指代选择|rt40-18
4|0|My cousin always _ the table.|sets|set|我表弟总是摆餐具。|单数主语，动词要变形|日常频率|rt40-0
4|0|My friends often _ stories.|write|writes|我的朋友们经常写故事。|friends 表示好几个人|日常频率|rt40-1
4|0|When _ your friend help a friend?|does|do|你的朋友什么时候帮助朋友？|一个人作主语，用 does|日常频率|rt40-2
4|0|How often _ they buy a gift?|do|does|他们多久买礼物一次？|they 是复数|日常频率|rt40-3
4|0|We want to _ to the science museum.|go|going|我们想去科技馆。|want to 后面动词用原形|常用搭配|rt40-4
4|0|She is interested _ Spanish.|in|at|她对西班牙语感兴趣。|interested in 对…感兴趣|常用搭配|rt40-5
4|0|Thank you _ speaking Chinese.|for|at|谢谢你说中文。|Thank you for 表示感谢|常用搭配|rt40-6
4|0|Should we _ a joke today?|tell|tells|我们今天应该讲笑话吗？|should 后用原形|情态动词|rt40-7
4|0|We must _ the beach today.|clean|cleaning|我们今天必须清理海滩。|must 后用动词原形|情态动词|rt40-8
4|0|Could we _ in the sea tomorrow?|swim|swims|我们明天能在海里游泳吗？|could 后用动词原形|情态动词|rt40-9
4|0|My little sister _ to bed early.|goes|go|我的妹妹很早就睡觉。|一个人作主语用 goes|动词变化|rt40-10
4|0|The runner _ near the sea.|lives|live|这位跑步选手住在海边。|这位是一个人，用 lives|动词变化|rt40-11
4|0|Two runners _ on this street.|live|lives|两名跑步选手住在这条街上。|两个人，动词用原形|动词变化|rt40-12
4|0|The bottle _ under the chair.|is|are|瓶子在椅子下面。|主语只有一件，用 is|物品位置|rt40-13
4|0|Three kittens _ in the garden.|are|is|花园里有三只小猫。|三只动物，用 are|物品位置|rt40-14
4|0|Some lemonade _ on the table.|is|are|桌上有些柠檬水。|some 加不可数，用 is|搭配选择|rt40-15
4|0|How can I get _ the airport?|to|of|我怎么去机场？|get to 表示到达|问路|rt40-16
4|0|Will you _ English with me?|speak|speaks|你愿意和我一起说英语吗？|will 后面用原形|动词还原|rt40-17
4|0|My friend has a gift for _.|him|he|我的朋友有礼物送他。|介词后用宾格|指代选择|rt40-18
4|0|My cousin always _ the windows.|cleans|clean|我表弟总是擦窗户。|单数主语，动词要变形|日常频率|rt40-0
4|0|When _ your friend learn a song?|does|do|你的朋友什么时候学唱歌？|一个人作主语，用 does|日常频率|rt40-2
4|0|How often _ they build a tower?|do|does|他们多久搭高塔一次？|they 是复数|日常频率|rt40-3
4|0|We want to _ to the bus stop.|go|going|我们想去公交站。|want to 后面动词用原形|常用搭配|rt40-4
4|0|She is interested _ basketball.|in|at|她对篮球感兴趣。|interested in 对…感兴趣|常用搭配|rt40-5
4|0|Thank you _ cleaning the kitchen.|for|at|谢谢你打扫厨房。|Thank you for 表示感谢|常用搭配|rt40-6
4|0|Should we _ the zoo today?|visit|visits|我们今天应该逛动物园吗？|should 后用原形|情态动词|rt40-7
4|0|We must _ birds today.|watch|watching|我们今天必须观察鸟类。|must 后用动词原形|情态动词|rt40-8
4|0|Could we _ a song tomorrow?|sing|sings|我们明天能唱歌吗？|could 后用动词原形|情态动词|rt40-9
4|0|My grandpa _ to bed early.|goes|go|我的爷爷很早就睡觉。|一个人作主语用 goes|动词变化|rt40-10
4|0|The designer _ near the sea.|lives|live|这位设计师住在海边。|这位是一个人，用 lives|动词变化|rt40-11
4|0|Two swimmers _ on this street.|live|lives|两名游泳运动员住在这条街上。|两个人，动词用原形|动词变化|rt40-12
4|0|The bag _ under the chair.|is|are|包在椅子下面。|主语只有一件，用 is|物品位置|rt40-13
4|0|Three birds _ in the garden.|are|is|花园里有三只鸟。|三只动物，用 are|物品位置|rt40-14
4|0|Some juice _ on the table.|is|are|桌上有些果汁。|some 加不可数，用 is|搭配选择|rt40-15
4|0|How can I get _ the station?|to|of|我怎么去车站？|get to 表示到达|问路|rt40-16
4|0|Will you _ a picture with me?|draw|draws|你愿意和我一起画画吗？|will 后面用原形|动词还原|rt40-17
4|0|My brother has a gift for _.|him|he|我的哥哥有礼物送他。|介词后用宾格|指代选择|rt40-18
4|0|My cousin always _ the kitchen.|cleans|clean|我表弟总是打扫厨房。|单数主语，动词要变形|日常频率|rt40-0
4|0|My friends often _ magic.|do|does|我的朋友们经常变魔术。|friends 表示好几个人|日常频率|rt40-1
4|0|When _ your friend make lunch?|does|do|你的朋友什么时候做午饭？|一个人作主语，用 does|日常频率|rt40-2
4|0|How often _ they make a card?|do|does|他们多久做贺卡一次？|they 是复数|日常频率|rt40-3
4|0|We want to _ to the school.|go|going|我们想去学校。|want to 后面动词用原形|常用搭配|rt40-4
4|1|My neighbor _ busy yesterday.|was|were|我的邻居昨天很忙。|说昨天，一个人用 was|过去状态|rt41-0
4|1|Both runners _ here last night.|were|was|两名跑步选手昨晚都在这儿。|复数主语，过去用 were|过去状态|rt41-1
4|1|_ you at the farm yesterday?|Were|Was|你昨天在农场吗？|you 在过去用 were|过去状态|rt41-2
4|1|_ your eraser in the car?|Was|Were|你的橡皮当时在车里吗？|过去只有一件，用 was|过去状态|rt41-3
4|1|_ bottle is beside the door?|Whose|Who|门边的瓶子是谁的？|whose 问谁的|问归属|rt41-4
4|1|_ caps are on the bed?|Whose|Whom|床上的鸭舌帽是谁的？|whose 后接名词|问归属|rt41-5
4|1|_ often do you play a game?|How|Why|你多久玩游戏一次？|how often 表示多久一次|问频率|rt41-6
4|1|How _ do you go to the theater?|often|many|你多久去一次剧院？|询问频率用 How often|问频率|rt41-7
4|1|_ was she thirsty last night?|Why|How many|她昨晚为什么渴？|为什么用 Why|发问原因|rt41-8
4|1|I am proud _ my aunt.|of|at|我为我的阿姨自豪。|be proud of 表示为某人自豪|常用搭配|rt41-9
4|1|We live far _ the stadium.|from|to|我们住得离体育场很远。|far from 表示离得远|常用搭配|rt41-10
4|1|Can you help me look _ my map?|for|of|你能帮我找地图吗？|look for 表示寻找|常用搭配|rt41-11
4|1|They _ at home yesterday.|helped|helps|他们昨天做家务了。|昨天做过，用过去式|一般过去|rt41-12
4|1|She _ a tower last Sunday.|built|builds|她上周日搭高塔了。|上个星期天是过去|一般过去|rt41-13
4|1|He didn't _ stories this morning.|tell|tells|他今天上午没讲故事。|没有做，用动词原形|否定句|rt41-14
4|1|Did you _ a song last week?|sing|sang|你上周唱歌了吗？|did 后用原形|过去问句|rt41-15
4|1|She sometimes _ cakes.|makes|make|她有时会做蛋糕。|频率词后注意主语是她|日常频率|rt41-16
4|1|How about _ magic together?|doing|does|一起变魔术怎么样？|about 后动词加 ing|邀请建议|rt41-17
4|1|The train arrived _ a quarter to six.|at|in|火车在五点四十五分到了。|具体时刻前用 at|时间介词|rt41-18
4|1|I met him _ Thursday afternoon.|on|at|我星期四下午见到了他。|星期几的下午用 on|时间介词|rt41-19
4|1|My dad _ busy yesterday.|was|were|我的爸爸昨天很忙。|说昨天，一个人用 was|过去状态|rt41-0
4|1|Both writers _ here last night.|were|was|两名作家昨晚都在这儿。|复数主语，过去用 were|过去状态|rt41-1
4|1|_ you at the science museum yesterday?|Were|Was|你昨天在科技馆吗？|you 在过去用 were|过去状态|rt41-2
4|1|_ your pencil case in the car?|Was|Were|你的铅笔盒当时在车里吗？|过去只有一件，用 was|过去状态|rt41-3
4|1|_ whistle is beside the door?|Whose|Who|门边的哨子是谁的？|whose 问谁的|问归属|rt41-4
4|1|_ teddy bears are on the bed?|Whose|Whom|床上的玩具熊是谁的？|whose 后接名词|问归属|rt41-5
4|1|_ often do you play outside?|How|Why|你多久在外面玩一次？|how often 表示多久一次|问频率|rt41-6
4|1|How _ do you go to the playground?|often|many|你多久去一次操场？|询问频率用 How often|问频率|rt41-7
4|1|_ was she lucky last night?|Why|How many|她昨晚为什么幸运？|为什么用 Why|发问原因|rt41-8
4|1|I am proud _ my sister.|of|at|我为我的姐姐自豪。|be proud of 表示为某人自豪|常用搭配|rt41-9
4|1|We live far _ the swimming pool.|from|to|我们住得离游泳池很远。|far from 表示离得远|常用搭配|rt41-10
4|1|Can you help me look _ my flag?|for|of|你能帮我找旗帜吗？|look for 表示寻找|常用搭配|rt41-11
4|1|They _ a friend yesterday.|helped|helps|他们昨天帮助朋友了。|昨天做过，用过去式|一般过去|rt41-12
4|1|She _ a hill last Sunday.|climbed|climbs|她上周日爬山了。|上个星期天是过去|一般过去|rt41-13
4|1|He didn't _ songs this morning.|sing|sings|他今天上午没唱歌。|没有做，用动词原形|否定句|rt41-14
4|1|Did you _ a bridge last week?|cross|crossed|你上周过桥了吗？|did 后用原形|过去问句|rt41-15
4|1|She sometimes _ bikes.|repairs|repair|她有时会修理自行车。|频率词后注意主语是她|日常频率|rt41-16
4|1|How about _ tennis together?|playing|plays|一起打网球怎么样？|about 后动词加 ing|邀请建议|rt41-17
4|1|The train arrived _ seven.|at|in|火车在七点到了。|具体时刻前用 at|时间介词|rt41-18
4|1|I met him _ Monday afternoon.|on|at|我星期一下午见到了他。|星期几的下午用 on|时间介词|rt41-19
4|1|My mom _ busy yesterday.|was|were|我的妈妈昨天很忙。|说昨天，一个人用 was|过去状态|rt41-0
4|1|Both reporters _ here last night.|were|was|两名记者昨晚都在这儿。|复数主语，过去用 were|过去状态|rt41-1
4|1|_ you at the shop yesterday?|Were|Was|你昨天在商店吗？|you 在过去用 were|过去状态|rt41-2
4|1|_ your book in the car?|Was|Were|你的书当时在车里吗？|过去只有一件，用 was|过去状态|rt41-3
4|1|_ fan is beside the door?|Whose|Who|门边的扇子是谁的？|whose 问谁的|问归属|rt41-4
4|1|_ toy trains are on the bed?|Whose|Whom|床上的玩具火车是谁的？|whose 后接名词|问归属|rt41-5
4|1|_ often do you write stories?|How|Why|你多久写故事一次？|how often 表示多久一次|问频率|rt41-6
4|1|How _ do you go to the market?|often|many|你多久去一次市场？|询问频率用 How often|问频率|rt41-7
4|1|_ was she friendly last night?|Why|How many|她昨晚为什么友好？|为什么用 Why|发问原因|rt41-8
4|1|I am proud _ my little brother.|of|at|我为我的弟弟自豪。|be proud of 表示为某人自豪|常用搭配|rt41-9
4|1|We live far _ the hotel.|from|to|我们住得离酒店很远。|far from 表示离得远|常用搭配|rt41-10
4|1|Can you help me look _ my compass?|for|of|你能帮我找指南针吗？|look for 表示寻找|常用搭配|rt41-11
4|1|They _ a model yesterday.|made|makes|他们昨天做模型了。|昨天做过，用过去式|一般过去|rt41-12
4|1|She _ hiking last Sunday.|went|goes|她上周日去徒步了。|上个星期天是过去|一般过去|rt41-13
4|1|He didn't _ a question this morning.|ask|asks|他今天上午没提问。|没有做，用动词原形|否定句|rt41-14
4|1|Did you _ a tree last week?|climb|climbed|你上周爬树了吗？|did 后用原形|过去问句|rt41-15
4|1|She sometimes _ the trash.|sorts|sort|她有时会分类垃圾。|频率词后注意主语是她|日常频率|rt41-16
4|1|How about _ the floor together?|sweeping|sweeps|一起扫地怎么样？|about 后动词加 ing|邀请建议|rt41-17
4|1|The train arrived _ five twenty.|at|in|火车在五点二十分到了。|具体时刻前用 at|时间介词|rt41-18
4|1|I met him _ Wednesday afternoon.|on|at|我星期三下午见到了他。|星期几的下午用 on|时间介词|rt41-19
4|1|My grandma _ busy yesterday.|was|were|我的奶奶昨天很忙。|说昨天，一个人用 was|过去状态|rt41-0
4|1|Both dancers _ here last night.|were|was|两名舞者昨晚都在这儿。|复数主语，过去用 were|过去状态|rt41-1
4|1|_ you at the hotel yesterday?|Were|Was|你昨天在酒店吗？|you 在过去用 were|过去状态|rt41-2
4|1|_ your notebook in the car?|Was|Were|你的笔记本当时在车里吗？|过去只有一件，用 was|过去状态|rt41-3
4|1|_ boots are on the bed?|Whose|Whom|床上的靴子是谁的？|whose 后接名词|问归属|rt41-5
4|1|_ often do you climb a tree?|How|Why|你多久爬树一次？|how often 表示多久一次|问频率|rt41-6
4|1|How _ do you go to the restaurant?|often|many|你多久去一次餐馆？|询问频率用 How often|问频率|rt41-7
4|1|_ was she ready last night?|Why|How many|她昨晚为什么准备好了？|为什么用 Why|发问原因|rt41-8
4|1|I am proud _ my best friend.|of|at|我为我的好朋友自豪。|be proud of 表示为某人自豪|常用搭配|rt41-9
4|1|We live far _ the zoo.|from|to|我们住得离动物园很远。|far from 表示离得远|常用搭配|rt41-10
4|1|Can you help me look _ my glove?|for|of|你能帮我找手套吗？|look for 表示寻找|常用搭配|rt41-11
4|1|They _ a question yesterday.|asked|asks|他们昨天提问了。|昨天做过，用过去式|一般过去|rt41-12
4|1|She _ a whale last Sunday.|saw|sees|她上周日看到鲸鱼了。|上个星期天是过去|一般过去|rt41-13
4|1|He didn't _ the book this morning.|open|opens|他今天上午没打开书。|没有做，用动词原形|否定句|rt41-14
4|1|Did you _ a tower last week?|build|built|你上周搭高塔了吗？|did 后用原形|过去问句|rt41-15
4|1|She sometimes _ cats.|draws|draw|她有时会画猫。|频率词后注意主语是她|日常频率|rt41-16
4|1|How about _ songs together?|singing|sings|一起唱歌怎么样？|about 后动词加 ing|邀请建议|rt41-17
4|1|The train arrived _ nine.|at|in|火车在九点到了。|具体时刻前用 at|时间介词|rt41-18
4|1|I met him _ Friday afternoon.|on|at|我星期五下午见到了他。|星期几的下午用 on|时间介词|rt41-19
4|1|My grandpa _ busy yesterday.|was|were|我的爷爷昨天很忙。|说昨天，一个人用 was|过去状态|rt41-0
4|1|Both players _ here last night.|were|was|两名选手昨晚都在这儿。|复数主语，过去用 were|过去状态|rt41-1
4|1|_ you at the music hall yesterday?|Were|Was|你昨天在音乐厅吗？|you 在过去用 were|过去状态|rt41-2
4|1|_ your whistle in the car?|Was|Were|你的哨子当时在车里吗？|过去只有一件，用 was|过去状态|rt41-3
4|1|_ camera is beside the door?|Whose|Who|门边的相机是谁的？|whose 问谁的|问归属|rt41-4
4|1|_ robots are on the bed?|Whose|Whom|床上的机器人是谁的？|whose 后接名词|问归属|rt41-5
4|1|_ often do you do magic?|How|Why|你多久变魔术一次？|how often 表示多久一次|问频率|rt41-6
4|1|How _ do you go to the zoo?|often|many|你多久去一次动物园？|询问频率用 How often|问频率|rt41-7
4|1|_ was she strong last night?|Why|How many|她昨晚为什么强壮？|为什么用 Why|发问原因|rt41-8
4|1|I am proud _ my classmate.|of|at|我为我的同学自豪。|be proud of 表示为某人自豪|常用搭配|rt41-9
4|1|We live far _ the music hall.|from|to|我们住得离音乐厅很远。|far from 表示离得远|常用搭配|rt41-10
4|1|Can you help me look _ my envelope?|for|of|你能帮我找信封吗？|look for 表示寻找|常用搭配|rt41-11
4|1|They _ the dishes yesterday.|washed|washes|他们昨天洗碗了。|昨天做过，用过去式|一般过去|rt41-12
4|1|She _ in a tent last Sunday.|slept|sleeps|她上周日在帐篷里过夜了。|上个星期天是过去|一般过去|rt41-13
4|1|He didn't _ a kite this morning.|fly|flies|他今天上午没放风筝。|没有做，用动词原形|否定句|rt41-14
4|1|Did you _ the sunset last week?|watch|watched|你上周看日落了吗？|did 后用原形|过去问句|rt41-15
4|1|She sometimes _ a tree.|plants|plant|她有时会种树。|频率词后注意主语是她|日常频率|rt41-16
4|1|How about _ soccer together?|playing|plays|一起踢足球怎么样？|about 后动词加 ing|邀请建议|rt41-17
4|1|The train arrived _ half past six.|at|in|火车在六点半到了。|具体时刻前用 at|时间介词|rt41-18
4|1|I met him _ Tuesday afternoon.|on|at|我星期二下午见到了他。|星期几的下午用 on|时间介词|rt41-19
4|1|My sister _ busy yesterday.|was|were|我的姐姐昨天很忙。|说昨天，一个人用 was|过去状态|rt41-0
4|1|Both vets _ here last night.|were|was|两名兽医昨晚都在这儿。|复数主语，过去用 were|过去状态|rt41-1
4|1|_ you at the bookstore yesterday?|Were|Was|你昨天在书店吗？|you 在过去用 were|过去状态|rt41-2
4|1|_ your sticker in the car?|Was|Were|你的贴纸当时在车里吗？|过去只有一件，用 was|过去状态|rt41-3
4|1|_ backpack is beside the door?|Whose|Who|门边的背包是谁的？|whose 问谁的|问归属|rt41-4
4|1|_ skirts are on the bed?|Whose|Whom|床上的裙子是谁的？|whose 后接名词|问归属|rt41-5
4|1|_ often do you cook a meal?|How|Why|你多久做饭一次？|how often 表示多久一次|问频率|rt41-6
4|1|How _ do you go to the park?|often|many|你多久去一次公园？|询问频率用 How often|问频率|rt41-7
4|1|_ was she busy last night?|Why|How many|她昨晚为什么忙？|为什么用 Why|发问原因|rt41-8
4|1|I am proud _ my dad.|of|at|我为我的爸爸自豪。|be proud of 表示为某人自豪|常用搭配|rt41-9
4|1|We live far _ the post office.|from|to|我们住得离邮局很远。|far from 表示离得远|常用搭配|rt41-10
4|1|Can you help me look _ my bag?|for|of|你能帮我找包吗？|look for 表示寻找|常用搭配|rt41-11
4|1|They _ the windows yesterday.|cleaned|cleans|他们昨天擦窗户了。|昨天做过，用过去式|一般过去|rt41-12
4|1|She _ a tree last Sunday.|climbed|climbs|她上周日爬树了。|上个星期天是过去|一般过去|rt41-13
4|1|He didn't _ the drums this morning.|play|plays|他今天上午没打鼓。|没有做，用动词原形|否定句|rt41-14
4|1|Did you _ apples last week?|pick|picked|你上周摘苹果了吗？|did 后用原形|过去问句|rt41-15
4|1|She sometimes _ a bike.|rides|ride|她有时会骑自行车。|频率词后注意主语是她|日常频率|rt41-16
4|1|How about _ bread together?|baking|bakes|一起烤面包怎么样？|about 后动词加 ing|邀请建议|rt41-17
4|1|The train arrived _ noon.|at|in|火车在中午到了。|具体时刻前用 at|时间介词|rt41-18
4|1|I met him _ Saturday afternoon.|on|at|我星期六下午见到了他。|星期几的下午用 on|时间介词|rt41-19
4|1|My uncle _ busy yesterday.|was|were|我的叔叔昨天很忙。|说昨天，一个人用 was|过去状态|rt41-0
4|1|Both inventors _ here last night.|were|was|两名发明家昨晚都在这儿。|复数主语，过去用 were|过去状态|rt41-1
4|1|_ you at the station yesterday?|Were|Was|你昨天在车站吗？|you 在过去用 were|过去状态|rt41-2
4|1|_ flag is beside the door?|Whose|Who|门边的旗帜是谁的？|whose 问谁的|问归属|rt41-4
4|1|_ blocks are on the bed?|Whose|Whom|床上的积木是谁的？|whose 后接名词|问归属|rt41-5
4|1|_ often do you tell stories?|How|Why|你多久讲故事一次？|how often 表示多久一次|问频率|rt41-6
4|1|How _ do you go to the science museum?|often|many|你多久去一次科技馆？|询问频率用 How often|问频率|rt41-7
4|1|_ was she proud last night?|Why|How many|她昨晚为什么自豪？|为什么用 Why|发问原因|rt41-8
4|1|I am proud _ my grandma.|of|at|我为我的奶奶自豪。|be proud of 表示为某人自豪|常用搭配|rt41-9
4|1|We live far _ the playground.|from|to|我们住得离操场很远。|far from 表示离得远|常用搭配|rt41-10
4|1|Can you help me look _ my raincoat?|for|of|你能帮我找雨衣吗？|look for 表示寻找|常用搭配|rt41-11
4|1|They _ math yesterday.|studied|studies|他们昨天学数学了。|昨天做过，用过去式|一般过去|rt41-12
4|1|She _ the sunset last Sunday.|watched|watches|她上周日看日落了。|上个星期天是过去|一般过去|rt41-13
4|1|He didn't _ tennis this morning.|play|plays|他今天上午没打网球。|没有做，用动词原形|否定句|rt41-14
4|1|Did you _ an island last week?|visit|visited|你上周游览海岛了吗？|did 后用原形|过去问句|rt41-15
4|1|She sometimes _ books.|shares|share|她有时会分享书籍。|频率词后注意主语是她|日常频率|rt41-16
4|1|How about _ the birds together?|feeding|feeds|一起喂鸟怎么样？|about 后动词加 ing|邀请建议|rt41-17
4|1|The train arrived _ eight fifteen.|at|in|火车在八点十五分到了。|具体时刻前用 at|时间介词|rt41-18
4|1|I met him _ Sunday afternoon.|on|at|我星期日下午见到了他。|星期几的下午用 on|时间介词|rt41-19
4|1|My little brother _ busy yesterday.|was|were|我的弟弟昨天很忙。|说昨天，一个人用 was|过去状态|rt41-0
4|1|Both astronauts _ here last night.|were|was|两名宇航员昨晚都在这儿。|复数主语，过去用 were|过去状态|rt41-1
4|1|_ you at the harbor yesterday?|Were|Was|你昨天在海港吗？|you 在过去用 were|过去状态|rt41-2
4|1|_ your flag in the car?|Was|Were|你的旗帜当时在车里吗？|过去只有一件，用 was|过去状态|rt41-3
4|1|_ helmet is beside the door?|Whose|Who|门边的头盔是谁的？|whose 问谁的|问归属|rt41-4
4|1|_ tops are on the bed?|Whose|Whom|床上的陀螺是谁的？|whose 后接名词|问归属|rt41-5
4|1|_ often do you make a kite?|How|Why|你多久做风筝一次？|how often 表示多久一次|问频率|rt41-6
4|1|How _ do you go to the post office?|often|many|你多久去一次邮局？|询问频率用 How often|问频率|rt41-7
4|1|_ was she young last night?|Why|How many|她昨晚为什么年轻？|为什么用 Why|发问原因|rt41-8
4|1|I am proud _ my brother.|of|at|我为我的哥哥自豪。|be proud of 表示为某人自豪|常用搭配|rt41-9
4|1|We live far _ the cinema.|from|to|我们住得离电影院很远。|far from 表示离得远|常用搭配|rt41-10
4|1|Can you help me look _ my bottle?|for|of|你能帮我找瓶子吗？|look for 表示寻找|常用搭配|rt41-11
4|1|They _ the kitchen yesterday.|cleaned|cleans|他们昨天打扫厨房了。|昨天做过，用过去式|一般过去|rt41-12
4|1|She _ in the sea last Sunday.|swam|swims|她上周日在海里游泳了。|上个星期天是过去|一般过去|rt41-13
4|1|He didn't _ a model this morning.|make|makes|他今天上午没做模型。|没有做，用动词原形|否定句|rt41-14
4|1|Did you _ a whale last week?|see|saw|你上周看到鲸鱼了吗？|did 后用原形|过去问句|rt41-15
4|1|She sometimes _ flowers.|grows|grow|她有时会种花。|频率词后注意主语是她|日常频率|rt41-16
4|1|How about _ rice together?|cooking|cooks|一起煮饭怎么样？|about 后动词加 ing|邀请建议|rt41-17
4|1|The train arrived _ eight.|at|in|火车在八点到了。|具体时刻前用 at|时间介词|rt41-18
4|1|My classmate _ busy yesterday.|was|were|我的同学昨天很忙。|说昨天，一个人用 was|过去状态|rt41-0
4|1|Both photographers _ here last night.|were|was|两名摄影师昨晚都在这儿。|复数主语，过去用 were|过去状态|rt41-1
4|1|_ you at the hospital yesterday?|Were|Was|你昨天在医院吗？|you 在过去用 were|过去状态|rt41-2
4|1|_ your map in the car?|Was|Were|你的地图当时在车里吗？|过去只有一件，用 was|过去状态|rt41-3
4|1|_ cup is beside the door?|Whose|Who|门边的杯子是谁的？|whose 问谁的|问归属|rt41-4
4|1|_ coats are on the bed?|Whose|Whom|床上的大衣是谁的？|whose 后接名词|问归属|rt41-5
4|1|_ often do you take photos?|How|Why|你多久拍照一次？|how often 表示多久一次|问频率|rt41-6
4|1|How _ do you go to the cinema?|often|many|你多久去一次电影院？|询问频率用 How often|问频率|rt41-7
4|1|_ was she smart last night?|Why|How many|她昨晚为什么聪明？|为什么用 Why|发问原因|rt41-8
4|1|I am proud _ my neighbor.|of|at|我为我的邻居自豪。|be proud of 表示为某人自豪|常用搭配|rt41-9
4|1|We live far _ the hospital.|from|to|我们住得离医院很远。|far from 表示离得远|常用搭配|rt41-10
4|1|Can you help me look _ my sticker?|for|of|你能帮我找贴纸吗？|look for 表示寻找|常用搭配|rt41-11
4|1|They _ a song yesterday.|learned|learns|他们昨天学唱歌了。|昨天做过，用过去式|一般过去|rt41-12
4|1|She _ an island last Sunday.|visited|visits|她上周日游览海岛了。|上个星期天是过去|一般过去|rt41-13
4|1|He didn't _ Chinese this morning.|speak|speaks|他今天上午没说中文。|没有做，用动词原形|否定句|rt41-14
4|1|Did you _ camping last week?|go|went|你上周去露营了吗？|did 后用原形|过去问句|rt41-15
4|1|She sometimes _ insects.|studies|study|她有时会研究昆虫。|频率词后注意主语是她|日常频率|rt41-16
4|1|How about _ the clothes together?|folding|folds|一起叠衣服怎么样？|about 后动词加 ing|邀请建议|rt41-17
4|1|The train arrived _ six.|at|in|火车在六点到了。|具体时刻前用 at|时间介词|rt41-18
4|1|My cousin _ busy yesterday.|was|were|我的表弟昨天很忙。|说昨天，一个人用 was|过去状态|rt41-0
4|1|Both designers _ here last night.|were|was|两名设计师昨晚都在这儿。|复数主语，过去用 were|过去状态|rt41-1
4|1|_ you at the theater yesterday?|Were|Was|你昨天在剧院吗？|you 在过去用 were|过去状态|rt41-2
4|1|_ your box in the car?|Was|Were|你的盒子当时在车里吗？|过去只有一件，用 was|过去状态|rt41-3
4|1|_ coin is beside the door?|Whose|Who|门边的硬币是谁的？|whose 问谁的|问归属|rt41-4
4|1|_ hats are on the bed?|Whose|Whom|床上的帽子是谁的？|whose 后接名词|问归属|rt41-5
4|1|_ often do you play chess?|How|Why|你多久下国际象棋一次？|how often 表示多久一次|问频率|rt41-6
4|1|How _ do you go to the library?|often|many|你多久去一次图书馆？|询问频率用 How often|问频率|rt41-7
4|1|_ was she surprised last night?|Why|How many|她昨晚为什么惊讶？|为什么用 Why|发问原因|rt41-8
4|1|I am proud _ my cousin.|of|at|我为我的表弟自豪。|be proud of 表示为某人自豪|常用搭配|rt41-9
4|1|We live far _ the shop.|from|to|我们住得离商店很远。|far from 表示离得远|常用搭配|rt41-10
4|1|Can you help me look _ my pen?|for|of|你能帮我找钢笔吗？|look for 表示寻找|常用搭配|rt41-11
4|1|They _ lunch yesterday.|made|makes|他们昨天做午饭了。|昨天做过，用过去式|一般过去|rt41-12
4|1|She _ a movie last Sunday.|watched|watches|她上周日看电影了。|上个星期天是过去|一般过去|rt41-13
4|1|He didn't _ soccer this morning.|play|plays|他今天上午没踢足球。|没有做，用动词原形|否定句|rt41-14
4|1|Did you _ in the sea last week?|swim|swam|你上周在海里游泳了吗？|did 后用原形|过去问句|rt41-15
4|1|She sometimes _ the beach.|cleans|clean|她有时会清理海滩。|频率词后注意主语是她|日常频率|rt41-16
4|1|How about _ the car together?|washing|washes|一起洗车怎么样？|about 后动词加 ing|邀请建议|rt41-17
4|1|The train arrived _ half past nine.|at|in|火车在九点半到了。|具体时刻前用 at|时间介词|rt41-18
4|1|My aunt _ busy yesterday.|was|were|我的阿姨昨天很忙。|说昨天，一个人用 was|过去状态|rt41-0
4|1|Both dentists _ here last night.|were|was|两名牙医昨晚都在这儿。|复数主语，过去用 were|过去状态|rt41-1
4|1|_ you at the bank yesterday?|Were|Was|你昨天在银行吗？|you 在过去用 were|过去状态|rt41-2
4|1|_ your bottle in the car?|Was|Were|你的瓶子当时在车里吗？|过去只有一件，用 was|过去状态|rt41-3
4|1|_ gift is beside the door?|Whose|Who|门边的礼物是谁的？|whose 问谁的|问归属|rt41-4
4|1|_ umbrellas are on the bed?|Whose|Whom|床上的伞是谁的？|whose 后接名词|问归属|rt41-5
4|1|_ often do you fly a kite?|How|Why|你多久放风筝一次？|how often 表示多久一次|问频率|rt41-6
4|1|How _ do you go to the bus stop?|often|many|你多久去一次公交站？|询问频率用 How often|问频率|rt41-7
4|1|_ was she quiet last night?|Why|How many|她昨晚为什么安静？|为什么用 Why|发问原因|rt41-8
4|1|I am proud _ my friend.|of|at|我为我的朋友自豪。|be proud of 表示为某人自豪|常用搭配|rt41-9
4|1|We live far _ the restaurant.|from|to|我们住得离餐馆很远。|far from 表示离得远|常用搭配|rt41-10
4|1|Can you help me look _ my card?|for|of|你能帮我找卡片吗？|look for 表示寻找|常用搭配|rt41-11
4|1|They _ a card yesterday.|made|makes|他们昨天做贺卡了。|昨天做过，用过去式|一般过去|rt41-12
4|1|She _ a gift last Sunday.|bought|buys|她上周日买礼物了。|上个星期天是过去|一般过去|rt41-13
4|1|He didn't _ the story this morning.|finish|finishes|他今天上午没写完故事。|没有做，用动词原形|否定句|rt41-14
4|1|Did you _ hiking last week?|go|went|你上周去徒步了吗？|did 后用原形|过去问句|rt41-15
4|1|She sometimes _ animals.|protects|protect|她有时会保护动物。|频率词后注意主语是她|日常频率|rt41-16
4|1|How about _ dinner together?|cooking|cooks|一起做晚饭怎么样？|about 后动词加 ing|邀请建议|rt41-17
4|1|The train arrived _ ten.|at|in|火车在十点到了。|具体时刻前用 at|时间介词|rt41-18
4|1|My friend _ busy yesterday.|was|were|我的朋友昨天很忙。|说昨天，一个人用 was|过去状态|rt41-0
4|1|Both engineers _ here last night.|were|was|两名工程师昨晚都在这儿。|复数主语，过去用 were|过去状态|rt41-1
4|1|_ you at the playground yesterday?|Were|Was|你昨天在操场吗？|you 在过去用 were|过去状态|rt41-2
4|1|_ your stopwatch in the car?|Was|Were|你的秒表当时在车里吗？|过去只有一件，用 was|过去状态|rt41-3
4|1|_ towel is beside the door?|Whose|Who|门边的毛巾是谁的？|whose 问谁的|问归属|rt41-4
4|1|_ balls are on the bed?|Whose|Whom|床上的球是谁的？|whose 后接名词|问归属|rt41-5
4|1|_ often do you play soccer?|How|Why|你多久踢足球一次？|how often 表示多久一次|问频率|rt41-6
4|1|How _ do you go to the train station?|often|many|你多久去一次火车站？|询问频率用 How often|问频率|rt41-7
4|1|_ was she worried last night?|Why|How many|她昨晚为什么担心？|为什么用 Why|发问原因|rt41-8
4|1|I am proud _ my mom.|of|at|我为我的妈妈自豪。|be proud of 表示为某人自豪|常用搭配|rt41-9
4|1|We live far _ the bank.|from|to|我们住得离银行很远。|far from 表示离得远|常用搭配|rt41-10
4|1|Can you help me look _ my brush?|for|of|你能帮我找画笔吗？|look for 表示寻找|常用搭配|rt41-11
4|1|They _ the table yesterday.|set|sets|他们昨天摆餐具了。|昨天做过，用过去式|一般过去|rt41-12
4|1|She _ a bridge last Sunday.|crossed|crosses|她上周日过桥了。|上个星期天是过去|一般过去|rt41-13
4|1|He didn't _ a picture this morning.|draw|draws|他今天上午没画画。|没有做，用动词原形|否定句|rt41-14
4|1|Did you _ a ball last week?|catch|caught|你上周接球了吗？|did 后用原形|过去问句|rt41-15
4|1|She sometimes _ rainwater.|collects|collect|她有时会收集雨水。|频率词后注意主语是她|日常频率|rt41-16
4|1|How about _ out the trash together?|taking|takes|一起倒垃圾怎么样？|about 后动词加 ing|邀请建议|rt41-17
4|1|The train arrived _ six thirty.|at|in|火车在六点三十分到了。|具体时刻前用 at|时间介词|rt41-18
4|1|My best friend _ busy yesterday.|was|were|我的好朋友昨天很忙。|说昨天，一个人用 was|过去状态|rt41-0
4|1|Both pilots _ here last night.|were|was|两名飞行员昨晚都在这儿。|复数主语，过去用 were|过去状态|rt41-1
4|1|_ you at the airport yesterday?|Were|Was|你昨天在机场吗？|you 在过去用 were|过去状态|rt41-2
4|1|_ your compass in the car?|Was|Were|你的指南针当时在车里吗？|过去只有一件，用 was|过去状态|rt41-3
4|1|_ bell is beside the door?|Whose|Who|门边的铃铛是谁的？|whose 问谁的|问归属|rt41-4
4|1|_ shoe boxes are on the bed?|Whose|Whom|床上的鞋盒是谁的？|whose 后接名词|问归属|rt41-5
4|1|_ often do you play tennis?|How|Why|你多久打网球一次？|how often 表示多久一次|问频率|rt41-6
4|1|How _ do you go to the art gallery?|often|many|你多久去一次美术馆？|询问频率用 How often|问频率|rt41-7
4|1|_ was she careful last night?|Why|How many|她昨晚为什么细心？|为什么用 Why|发问原因|rt41-8
4|1|I am proud _ my little sister.|of|at|我为我的妹妹自豪。|be proud of 表示为某人自豪|常用搭配|rt41-9
4|1|We live far _ the airport.|from|to|我们住得离机场很远。|far from 表示离得远|常用搭配|rt41-10
4|1|Can you help me look _ my eraser?|for|of|你能帮我找橡皮吗？|look for 表示寻找|常用搭配|rt41-11
4|1|They _ a puzzle yesterday.|did|does|他们昨天拼拼图了。|昨天做过，用过去式|一般过去|rt41-12
4|1|She _ a joke last Sunday.|told|tells|她上周日讲笑话了。|上个星期天是过去|一般过去|rt41-13
4|1|He didn't _ a song this morning.|learn|learns|他今天上午没学唱歌。|没有做，用动词原形|否定句|rt41-14
4|1|Did you _ a boat last week?|paint|painted|你上周给小船刷漆了吗？|did 后用原形|过去问句|rt41-15
4|1|She sometimes _ up litter.|picks|pick|她有时会捡垃圾。|频率词后注意主语是她|日常频率|rt41-16
4|1|How about _ English together?|speaking|speaks|一起说英语怎么样？|about 后动词加 ing|邀请建议|rt41-17
4|1|My little sister _ busy yesterday.|was|were|我的妹妹昨天很忙。|说昨天，一个人用 was|过去状态|rt41-0
4|1|Both cooks _ here last night.|were|was|两名厨师昨晚都在这儿。|复数主语，过去用 were|过去状态|rt41-1
4|1|_ you at the bakery yesterday?|Were|Was|你昨天在面包店吗？|you 在过去用 were|过去状态|rt41-2
4|1|_ your stamp in the car?|Was|Were|你的邮票当时在车里吗？|过去只有一件，用 was|过去状态|rt41-3
4|1|_ bowl is beside the door?|Whose|Who|门边的碗是谁的？|whose 问谁的|问归属|rt41-4
4|1|_ sweaters are on the bed?|Whose|Whom|床上的毛衣是谁的？|whose 后接名词|问归属|rt41-5
4|1|_ often do you paint a boat?|How|Why|你多久给小船刷漆一次？|how often 表示多久一次|问频率|rt41-6
4|1|How _ do you go to the garden?|often|many|你多久去一次花园？|询问频率用 How often|问频率|rt41-7
4|1|_ was she polite last night?|Why|How many|她昨晚为什么有礼貌？|为什么用 Why|发问原因|rt41-8
4|1|I am proud _ my teacher.|of|at|我为我的老师自豪。|be proud of 表示为某人自豪|常用搭配|rt41-9
4|1|We live far _ the market.|from|to|我们住得离市场很远。|far from 表示离得远|常用搭配|rt41-10
4|1|Can you help me look _ my pencil case?|for|of|你能帮我找铅笔盒吗？|look for 表示寻找|常用搭配|rt41-11
4|1|They _ the clothes yesterday.|folded|folds|他们昨天叠衣服了。|昨天做过，用过去式|一般过去|rt41-12
4|1|She _ a drone last Sunday.|flew|flies|她上周日操控无人机了。|上个星期天是过去|一般过去|rt41-13
4|1|He didn't _ magic this morning.|do|does|他今天上午没变魔术。|没有做，用动词原形|否定句|rt41-14
4|1|Did you _ a kite last week?|make|made|你上周做风筝了吗？|did 后用原形|过去问句|rt41-15
4|1|She sometimes _ bottles.|recycles|recycle|她有时会回收瓶子。|频率词后注意主语是她|日常频率|rt41-16
4|1|How about _ the dog together?|walking|walks|一起遛狗怎么样？|about 后动词加 ing|邀请建议|rt41-17
4|1|My teacher _ busy yesterday.|was|were|我的老师昨天很忙。|说昨天，一个人用 was|过去状态|rt41-0
4|1|Both workers _ here last night.|were|was|两名工人昨晚都在这儿。|复数主语，过去用 were|过去状态|rt41-1
4|1|_ you at the garden yesterday?|Were|Was|你昨天在花园吗？|you 在过去用 were|过去状态|rt41-2
4|1|_ your wallet in the car?|Was|Were|你的钱包当时在车里吗？|过去只有一件，用 was|过去状态|rt41-3
4|1|_ spoon is beside the door?|Whose|Who|门边的勺子是谁的？|whose 问谁的|问归属|rt41-4
4|1|_ shoes are on the bed?|Whose|Whom|床上的鞋是谁的？|whose 后接名词|问归属|rt41-5
4|1|_ often do you cook rice?|How|Why|你多久煮饭一次？|how often 表示多久一次|问频率|rt41-6
4|2|What time did you _ a song?|sing|sang|你几点唱歌的？|助动词 did 后用原形|过去问句|rt42-0
4|2|He _ a postcard last month.|sent|send|他上个月寄明信片了。|上个月的事，用过去式|一般过去|rt42-1
4|2|We _ a prize yesterday.|won|win|我们昨天获奖了。|昨天的事，用过去式|一般过去|rt42-2
4|2|I am going to _ the book.|open|opening|我打算打开书。|going to 后接原形|将来计划|rt42-3
4|2|They _ going to pick up litter.|are|is|他们打算捡垃圾。|复数主语搭配 are|将来计划|rt42-4
4|2|I want _ a painter.|to be|being|我想成为一名油画家。|want to be 想成为|愿望表达|rt42-5
4|2|My friends enjoy _ rice.|cooking|cook|我的朋友们喜欢煮饭。|enjoy 后面动词加 ing|动词搭配|rt42-6
4|2|Would you like to _ math?|study|studies|你想学数学吗？|would like to 后用原形|动词搭配|rt42-7
4|2|Would you mind _ the plants?|watering|water|你介意给植物浇水吗？|mind 后用动词的 ing 形式|动词搭配|rt42-8
4|2|Can we learn to _ cats?|draw|drawing|我们能学着画猫吗？|learn to 后用原形|动词搭配|rt42-9
4|2|Why _ your aunt late yesterday?|was|were|你的阿姨昨天为什么迟到？|问昨天的感受用 was|过去状态|rt42-10
4|2|One of the artists _ my aunt.|is|are|其中一名画家是我的阿姨。|主语是其中一个人|人物关系|rt42-11
4|2|There _ only one basket left.|was|were|当时只剩下一个篮子。|一件物品，用 was|数量判断|rt42-12
4|2|There _ many tigers in the picture.|were|was|画中有许多老虎。|好几只，过去用 were|数量判断|rt42-13
4|2|My brother is good _ math.|at|of|我的哥哥擅长数学。|be good at 表示擅长|常用搭配|rt42-14
4|2|She is fond _ telling stories.|of|to|她喜欢讲故事。|be fond of 表示喜欢|表达喜好|rt42-15
4|2|I didn't _ a song at school.|sing|sang|我在学校没唱歌。|did 后面动词用原形|否定句|rt42-16
4|2|How _ is it to the harbor?|far|many|去海港有多远？|how far 问距离|询问位置|rt42-17
4|2|How _ runners were there?|many|much|当时有多少跑步选手？|how many 后用可数名词复数|问句搭配|rt42-18
4|2|Will you help me _ tennis?|play|plays|你愿意帮我打网球吗？|help 加人再接动词原形|动词搭配|rt42-19
4|2|What time did you _ hiking?|go|went|你几点去徒步的？|助动词 did 后用原形|过去问句|rt42-0
4|2|He _ a museum last month.|visited|visit|他上个月参观博物馆了。|上个月的事，用过去式|一般过去|rt42-1
4|2|We _ a comet yesterday.|saw|see|我们昨天看到彗星了。|昨天的事，用过去式|一般过去|rt42-2
4|2|I am going to _ the board.|clean|cleaning|我打算擦黑板。|going to 后接原形|将来计划|rt42-3
4|2|They _ going to fold the clothes.|are|is|他们打算叠衣服。|复数主语搭配 are|将来计划|rt42-4
4|2|I want _ a farmer.|to be|being|我想成为一名农民。|want to be 想成为|愿望表达|rt42-5
4|2|My friends enjoy _ the piano.|playing|play|我的朋友们喜欢弹钢琴。|enjoy 后面动词加 ing|动词搭配|rt42-6
4|2|Would you like to _ a ball?|catch|catches|你想接球吗？|would like to 后用原形|动词搭配|rt42-7
4|2|Would you mind _ at home?|helping|help|你介意做家务吗？|mind 后用动词的 ing 形式|动词搭配|rt42-8
4|2|Can we learn to _ the drums?|play|playing|我们能学着打鼓吗？|learn to 后用原形|动词搭配|rt42-9
4|2|Why _ your cousin late yesterday?|was|were|你的表弟昨天为什么迟到？|问昨天的感受用 was|过去状态|rt42-10
4|2|One of the painters _ my aunt.|is|are|其中一名油画家是我的阿姨。|主语是其中一个人|人物关系|rt42-11
4|2|There _ only one piano left.|was|were|当时只剩下一架钢琴。|一件物品，用 was|数量判断|rt42-12
4|2|There _ many eagles in the picture.|were|was|画中有许多鹰。|好几只，过去用 were|数量判断|rt42-13
4|2|My brother is good _ biology.|at|of|我的哥哥擅长生物。|be good at 表示擅长|常用搭配|rt42-14
4|2|She is fond _ cleaning the beach.|of|to|她喜欢清理海滩。|be fond of 表示喜欢|表达喜好|rt42-15
4|2|I didn't _ a movie at school.|watch|watched|我在学校没看电影。|did 后面动词用原形|否定句|rt42-16
4|2|How _ is it to the restaurant?|far|many|去餐馆有多远？|how far 问距离|询问位置|rt42-17
4|2|How _ singers were there?|many|much|当时有多少歌手？|how many 后用可数名词复数|问句搭配|rt42-18
4|2|Will you help me _ a puzzle?|do|does|你愿意帮我拼拼图吗？|help 加人再接动词原形|动词搭配|rt42-19
4|2|What time did you _ apples?|pick|picked|你几点摘苹果的？|助动词 did 后用原形|过去问句|rt42-0
4|2|He _ a ticket last month.|bought|buy|他上个月买票了。|上个月的事，用过去式|一般过去|rt42-1
4|2|We _ an island yesterday.|visited|visit|我们昨天游览海岛了。|昨天的事，用过去式|一般过去|rt42-2
4|2|I am going to _ cakes.|make|making|我打算做蛋糕。|going to 后接原形|将来计划|rt42-3
4|2|They _ going to make lunch.|are|is|他们打算做午饭。|复数主语搭配 are|将来计划|rt42-4
4|2|I want _ a cook.|to be|being|我想成为一名厨师。|want to be 想成为|愿望表达|rt42-5
4|2|My friends enjoy _ soccer.|playing|play|我的朋友们喜欢踢足球。|enjoy 后面动词加 ing|动词搭配|rt42-6
4|2|Would you like to _ a question?|ask|asks|你想提问吗？|would like to 后用原形|动词搭配|rt42-7
4|2|Would you mind _ the clothes?|folding|fold|你介意叠衣服吗？|mind 后用动词的 ing 形式|动词搭配|rt42-8
4|2|Can we learn to _ tennis?|play|playing|我们能学着打网球吗？|learn to 后用原形|动词搭配|rt42-9
4|2|Why _ your sister late yesterday?|was|were|你的姐姐昨天为什么迟到？|问昨天的感受用 was|过去状态|rt42-10
4|2|One of the coaches _ my aunt.|is|are|其中一名教练是我的阿姨。|主语是其中一个人|人物关系|rt42-11
4|2|There _ only one plate left.|was|were|当时只剩下一个盘子。|一件物品，用 was|数量判断|rt42-12
4|2|There _ many butterflies in the picture.|were|was|画中有许多蝴蝶。|好几只，过去用 were|数量判断|rt42-13
4|2|My brother is good _ Chinese.|at|of|我的哥哥擅长语文。|be good at 表示擅长|常用搭配|rt42-14
4|2|She is fond _ playing the piano.|of|to|她喜欢弹钢琴。|be fond of 表示喜欢|表达喜好|rt42-15
4|2|I didn't _ apples at school.|pick|picked|我在学校没摘苹果。|did 后面动词用原形|否定句|rt42-16
4|2|How _ is it to the shop?|far|many|去商店有多远？|how far 问距离|询问位置|rt42-17
4|2|How _ doctors were there?|many|much|当时有多少医生？|how many 后用可数名词复数|问句搭配|rt42-18
4|2|Will you help me _ a song?|learn|learns|你愿意帮我学唱歌吗？|help 加人再接动词原形|动词搭配|rt42-19
4|2|What time did you _ a ball?|catch|caught|你几点接球的？|助动词 did 后用原形|过去问句|rt42-0
4|2|He _ a lion last month.|drew|draw|他上个月画狮子了。|上个月的事，用过去式|一般过去|rt42-1
4|2|We _ a postcard yesterday.|sent|send|我们昨天寄明信片了。|昨天的事，用过去式|一般过去|rt42-2
4|2|I am going to _ a card.|make|making|我打算做贺卡。|going to 后接原形|将来计划|rt42-3
4|2|They _ going to use less paper.|are|is|他们打算少用纸。|复数主语搭配 are|将来计划|rt42-4
4|2|I want _ a player.|to be|being|我想成为一名选手。|want to be 想成为|愿望表达|rt42-5
4|2|My friends enjoy _ energy.|saving|save|我的朋友们喜欢节约能源。|enjoy 后面动词加 ing|动词搭配|rt42-6
4|2|Would you like to _ a game?|play|plays|你想玩游戏吗？|would like to 后用原形|动词搭配|rt42-7
4|2|Would you mind _ the birds?|feeding|feed|你介意喂鸟吗？|mind 后用动词的 ing 形式|动词搭配|rt42-8
4|2|Can we learn to _ songs?|sing|singing|我们能学着唱歌吗？|learn to 后用原形|动词搭配|rt42-9
4|2|Why _ your dad late yesterday?|was|were|你的爸爸昨天为什么迟到？|问昨天的感受用 was|过去状态|rt42-10
4|2|One of the nurses _ my aunt.|is|are|其中一名护士是我的阿姨。|主语是其中一个人|人物关系|rt42-11
4|2|There _ only one cup left.|was|were|当时只剩下一个杯子。|一件物品，用 was|数量判断|rt42-12
4|2|There _ many ladybugs in the picture.|were|was|画中有许多瓢虫。|好几只，过去用 were|数量判断|rt42-13
4|2|My brother is good _ baseball.|at|of|我的哥哥擅长棒球。|be good at 表示擅长|常用搭配|rt42-14
4|2|She is fond _ recycling bottles.|of|to|她喜欢回收瓶子。|be fond of 表示喜欢|表达喜好|rt42-15
4|2|I didn't _ a picture at school.|draw|drew|我在学校没画画。|did 后面动词用原形|否定句|rt42-16
4|2|How _ is it to the market?|far|many|去市场有多远？|how far 问距离|询问位置|rt42-17
4|2|How _ musicians were there?|many|much|当时有多少音乐家？|how many 后用可数名词复数|问句搭配|rt42-18
4|2|Will you help me _ a picture?|draw|draws|你愿意帮我画画吗？|help 加人再接动词原形|动词搭配|rt42-19
4|2|What time did you _ the sunset?|watch|watched|你几点看日落的？|助动词 did 后用原形|过去问句|rt42-0
4|2|He _ a cave last month.|discovered|discover|他上个月发现山洞了。|上个月的事，用过去式|一般过去|rt42-1
4|2|We _ a key yesterday.|lost|lose|我们昨天丢钥匙了。|昨天的事，用过去式|一般过去|rt42-2
4|2|I am going to _ a model.|make|making|我打算做模型。|going to 后接原形|将来计划|rt42-3
4|2|They _ going to save energy.|are|is|他们打算节约能源。|复数主语搭配 are|将来计划|rt42-4
4|2|I want _ a teacher.|to be|being|我想成为一名老师。|want to be 想成为|愿望表达|rt42-5
4|2|My friends enjoy _ bikes.|repairing|repair|我的朋友们喜欢修理自行车。|enjoy 后面动词加 ing|动词搭配|rt42-6
4|2|Would you like to _ photos?|take|takes|你想拍照吗？|would like to 后用原形|动词搭配|rt42-7
4|2|Would you mind _ a puzzle?|doing|do|你介意拼拼图吗？|mind 后用动词的 ing 形式|动词搭配|rt42-8
4|2|Can we learn to _ the piano?|play|playing|我们能学着弹钢琴吗？|learn to 后用原形|动词搭配|rt42-9
4|2|Why _ your classmate late yesterday?|was|were|你的同学昨天为什么迟到？|问昨天的感受用 was|过去状态|rt42-10
4|2|One of the engineers _ my aunt.|is|are|其中一名工程师是我的阿姨。|主语是其中一个人|人物关系|rt42-11
4|2|There _ only one lamp left.|was|were|当时只剩下一盏灯。|一件物品，用 was|数量判断|rt42-12
4|2|There _ many wolves in the picture.|were|was|画中有许多狼。|好几只，过去用 were|数量判断|rt42-13
4|2|My brother is good _ music.|at|of|我的哥哥擅长音乐。|be good at 表示擅长|常用搭配|rt42-14
4|2|She is fond _ saving water.|of|to|她喜欢节约用水。|be fond of 表示喜欢|表达喜好|rt42-15
4|2|I didn't _ a boat at school.|paint|painted|我在学校没给小船刷漆。|did 后面动词用原形|否定句|rt42-16
4|2|How _ is it to the museum?|far|many|去博物馆有多远？|how far 问距离|询问位置|rt42-17
4|2|How _ photographers were there?|many|much|当时有多少摄影师？|how many 后用可数名词复数|问句搭配|rt42-18
4|2|Will you help me _ stories?|write|writes|你愿意帮我写故事吗？|help 加人再接动词原形|动词搭配|rt42-19
4|2|What time did you _ in the sea?|swim|swam|你几点在海里游泳的？|助动词 did 后用原形|过去问句|rt42-0
4|2|He _ a bridge last month.|built|build|他上个月建桥了。|上个月的事，用过去式|一般过去|rt42-1
4|2|We _ a train yesterday.|took|take|我们昨天坐火车了。|昨天的事，用过去式|一般过去|rt42-2
4|2|I am going to _ a question.|ask|asking|我打算提问。|going to 后接原形|将来计划|rt42-3
4|2|They _ going to clean the windows.|are|is|他们打算擦窗户。|复数主语搭配 are|将来计划|rt42-4
4|2|I want _ a writer.|to be|being|我想成为一名作家。|want to be 想成为|愿望表达|rt42-5
4|2|My friends enjoy _ flowers.|growing|grow|我的朋友们喜欢种花。|enjoy 后面动词加 ing|动词搭配|rt42-6
4|2|Would you like to _ apples?|pick|picks|你想摘苹果吗？|would like to 后用原形|动词搭配|rt42-7
4|2|Would you mind _ Chinese?|speaking|speak|你介意说中文吗？|mind 后用动词的 ing 形式|动词搭配|rt42-8
4|2|Can we learn to _ chess?|play|playing|我们能学着下国际象棋吗？|learn to 后用原形|动词搭配|rt42-9
4|2|Why _ your brother late yesterday?|was|were|你的哥哥昨天为什么迟到？|问昨天的感受用 was|过去状态|rt42-10
4|2|One of the reporters _ my aunt.|is|are|其中一名记者是我的阿姨。|主语是其中一个人|人物关系|rt42-11
4|2|There _ only one watch left.|was|were|当时只剩下一块手表。|一件物品，用 was|数量判断|rt42-12
4|2|There _ many lions in the picture.|were|was|画中有许多狮子。|好几只，过去用 were|数量判断|rt42-13
4|2|My brother is good _ volleyball.|at|of|我的哥哥擅长排球。|be good at 表示擅长|常用搭配|rt42-14
4|2|She is fond _ sorting the trash.|of|to|她喜欢分类垃圾。|be fond of 表示喜欢|表达喜好|rt42-15
4|2|I didn't _ a model at school.|make|made|我在学校没做模型。|did 后面动词用原形|否定句|rt42-16
4|2|How _ is it to the library?|far|many|去图书馆有多远？|how far 问距离|询问位置|rt42-17
4|2|How _ farmers were there?|many|much|当时有多少农民？|how many 后用可数名词复数|问句搭配|rt42-18
4|2|Will you help me _ a card?|make|makes|你愿意帮我做贺卡吗？|help 加人再接动词原形|动词搭配|rt42-19
4|2|What time did you _ a bridge?|cross|crossed|你几点过桥的？|助动词 did 后用原形|过去问句|rt42-0
4|2|He _ a report last month.|wrote|write|他上个月写报告了。|上个月的事，用过去式|一般过去|rt42-1
4|2|We _ a boat yesterday.|sailed|sail|我们昨天驾驶帆船了。|昨天的事，用过去式|一般过去|rt42-2
4|2|I am going to _ a kite.|fly|flying|我打算放风筝。|going to 后接原形|将来计划|rt42-3
4|2|They _ going to share books.|are|is|他们打算分享书籍。|复数主语搭配 are|将来计划|rt42-4
4|2|I want _ a scientist.|to be|being|我想成为一名科学家。|want to be 想成为|愿望表达|rt42-5
4|2|My friends enjoy _ maps.|reading|read|我的朋友们喜欢看地图。|enjoy 后面动词加 ing|动词搭配|rt42-6
4|2|Would you like to _ a kite?|make|makes|你想做风筝吗？|would like to 后用原形|动词搭配|rt42-7
4|2|Would you mind _ the kitchen?|cleaning|clean|你介意打扫厨房吗？|mind 后用动词的 ing 形式|动词搭配|rt42-8
4|2|Can we learn to _ magic?|do|doing|我们能学着变魔术吗？|learn to 后用原形|动词搭配|rt42-9
4|2|Why _ your neighbor late yesterday?|was|were|你的邻居昨天为什么迟到？|问昨天的感受用 was|过去状态|rt42-10
4|2|One of the scientists _ my aunt.|is|are|其中一名科学家是我的阿姨。|主语是其中一个人|人物关系|rt42-11
4|2|There _ only one bowl left.|was|were|当时只剩下一个碗。|一件物品，用 was|数量判断|rt42-12
4|2|There _ many penguins in the picture.|were|was|画中有许多企鹅。|好几只，过去用 were|数量判断|rt42-13
4|2|My brother is good _ basketball.|at|of|我的哥哥擅长篮球。|be good at 表示擅长|常用搭配|rt42-14
4|2|She is fond _ caring for trees.|of|to|她喜欢养护树木。|be fond of 表示喜欢|表达喜好|rt42-15
4|2|I didn't _ a friend at school.|help|helped|我在学校没帮助朋友。|did 后面动词用原形|否定句|rt42-16
4|2|How _ is it to the aquarium?|far|many|去水族馆有多远？|how far 问距离|询问位置|rt42-17
4|2|How _ players were there?|many|much|当时有多少选手？|how many 后用可数名词复数|问句搭配|rt42-18
4|2|Will you help me _ chess?|play|plays|你愿意帮我下国际象棋吗？|help 加人再接动词原形|动词搭配|rt42-19
4|2|What time did you _ the zoo?|visit|visited|你几点逛动物园的？|助动词 did 后用原形|过去问句|rt42-0
4|2|He _ a video last month.|made|make|他上个月制作视频了。|上个月的事，用过去式|一般过去|rt42-1
4|2|We _ a test yesterday.|took|take|我们昨天参加测验了。|昨天的事，用过去式|一般过去|rt42-2
4|2|I am going to _ a puzzle.|do|doing|我打算拼拼图。|going to 后接原形|将来计划|rt42-3
4|2|They _ going to study insects.|are|is|他们打算研究昆虫。|复数主语搭配 are|将来计划|rt42-4
4|2|I want _ a swimmer.|to be|being|我想成为一名游泳运动员。|want to be 想成为|愿望表达|rt42-5
4|2|My friends enjoy _ the trash.|sorting|sort|我的朋友们喜欢分类垃圾。|enjoy 后面动词加 ing|动词搭配|rt42-6
4|2|Would you like to _ a song?|sing|sings|你想唱歌吗？|would like to 后用原形|动词搭配|rt42-7
4|2|Would you mind _ the dishes?|washing|wash|你介意洗碗吗？|mind 后用动词的 ing 形式|动词搭配|rt42-8
4|2|Can we learn to _ stories?|write|writing|我们能学着写故事吗？|learn to 后用原形|动词搭配|rt42-9
4|2|Why _ your uncle late yesterday?|was|were|你的叔叔昨天为什么迟到？|问昨天的感受用 was|过去状态|rt42-10
4|2|One of the sailors _ my aunt.|is|are|其中一名水手是我的阿姨。|主语是其中一个人|人物关系|rt42-11
4|2|There _ only one button left.|was|were|当时只剩下一颗纽扣。|一件物品，用 was|数量判断|rt42-12
4|2|There _ many bats in the picture.|were|was|画中有许多蝙蝠。|好几只，过去用 were|数量判断|rt42-13
4|2|My brother is good _ geography.|at|of|我的哥哥擅长地理。|be good at 表示擅长|常用搭配|rt42-14
4|2|She is fond _ playing the drums.|of|to|她喜欢打鼓。|be fond of 表示喜欢|表达喜好|rt42-15
4|2|I didn't _ a poem at school.|write|wrote|我在学校没写诗。|did 后面动词用原形|否定句|rt42-16
4|2|How _ is it to the bus stop?|far|many|去公交站有多远？|how far 问距离|询问位置|rt42-17
4|2|How _ coaches were there?|many|much|当时有多少教练？|how many 后用可数名词复数|问句搭配|rt42-18
4|2|Will you help me _ magic?|do|does|你愿意帮我变魔术吗？|help 加人再接动词原形|动词搭配|rt42-19
4|2|What time did you _ an island?|visit|visited|你几点游览海岛的？|助动词 did 后用原形|过去问句|rt42-0
4|2|He _ a group last month.|led|lead|他上个月带领小组了。|上个月的事，用过去式|一般过去|rt42-1
4|2|We _ in the sea yesterday.|swam|swim|我们昨天在海里游泳了。|昨天的事，用过去式|一般过去|rt42-2
4|2|I am going to _ tennis.|play|playing|我打算打网球。|going to 后接原形|将来计划|rt42-3
4|2|They _ going to cook dinner.|are|is|他们打算做晚饭。|复数主语搭配 are|将来计划|rt42-4
4|2|I want _ an inventor.|to be|being|我想成为一名发明家。|want to be 想成为|愿望表达|rt42-5
4|2|My friends enjoy _ the drums.|playing|play|我的朋友们喜欢打鼓。|enjoy 后面动词加 ing|动词搭配|rt42-6
4|2|Would you like to _ the board?|clean|cleans|你想擦黑板吗？|would like to 后用原形|动词搭配|rt42-7
4|2|Would you mind _ lunch?|making|make|你介意做午饭吗？|mind 后用动词的 ing 形式|动词搭配|rt42-8
4|2|Can we learn to _ rice?|cook|cooking|我们能学着煮饭吗？|learn to 后用原形|动词搭配|rt42-9
4|2|Why _ your best friend late yesterday?|was|were|你的好朋友昨天为什么迟到？|问昨天的感受用 was|过去状态|rt42-10
4|2|One of the players _ my aunt.|is|are|其中一名选手是我的阿姨。|主语是其中一个人|人物关系|rt42-11
4|2|There _ only one camera left.|was|were|当时只剩下一台相机。|一件物品，用 was|数量判断|rt42-12
4|2|There _ many beetles in the picture.|were|was|画中有许多甲虫。|好几只，过去用 were|数量判断|rt42-13
4|2|My brother is good _ football.|at|of|我的哥哥擅长橄榄球。|be good at 表示擅长|常用搭配|rt42-14
4|2|She is fond _ reading maps.|of|to|她喜欢看地图。|be fond of 表示喜欢|表达喜好|rt42-15
4|2|I didn't _ a letter at school.|write|wrote|我在学校没写信。|did 后面动词用原形|否定句|rt42-16
4|2|How _ is it to the post office?|far|many|去邮局有多远？|how far 问距离|询问位置|rt42-17
4|2|How _ sailors were there?|many|much|当时有多少水手？|how many 后用可数名词复数|问句搭配|rt42-18
4|2|Will you help me _ Chinese?|speak|speaks|你愿意帮我说中文吗？|help 加人再接动词原形|动词搭配|rt42-19
4|2|What time did you _ a farm?|visit|visited|你几点参观农场的？|助动词 did 后用原形|过去问句|rt42-0
4|2|He _ a train last month.|caught|catch|他上个月赶上火车了。|上个月的事，用过去式|一般过去|rt42-1
4|2|I am going to _ a bike.|ride|riding|我打算骑自行车。|going to 后接原形|将来计划|rt42-3
4|2|They _ going to feed the birds.|are|is|他们打算喂鸟。|复数主语搭配 are|将来计划|rt42-4
4|2|I want _ an engineer.|to be|being|我想成为一名工程师。|want to be 想成为|愿望表达|rt42-5
4|2|My friends enjoy _ a kite.|flying|fly|我的朋友们喜欢放风筝。|enjoy 后面动词加 ing|动词搭配|rt42-6
4|2|Would you like to _ a letter?|write|writes|你想写信吗？|would like to 后用原形|动词搭配|rt42-7
4|2|Would you mind _ a letter?|writing|write|你介意写信吗？|mind 后用动词的 ing 形式|动词搭配|rt42-8
4|2|Can we learn to _ a kite?|fly|flying|我们能学着放风筝吗？|learn to 后用原形|动词搭配|rt42-9
4|2|Why _ your little sister late yesterday?|was|were|你的妹妹昨天为什么迟到？|问昨天的感受用 was|过去状态|rt42-10
4|2|One of the dancers _ my aunt.|is|are|其中一名舞者是我的阿姨。|主语是其中一个人|人物关系|rt42-11
4|2|There _ only one bed left.|was|were|当时只剩下一张床。|一件物品，用 was|数量判断|rt42-12
4|2|There _ many spiders in the picture.|were|was|画中有许多蜘蛛。|好几只，过去用 were|数量判断|rt42-13
4|2|My brother is good _ Spanish.|at|of|我的哥哥擅长西班牙语。|be good at 表示擅长|常用搭配|rt42-14
4|2|She is fond _ flying a kite.|of|to|她喜欢放风筝。|be fond of 表示喜欢|表达喜好|rt42-15
4|2|I didn't _ a joke at school.|tell|told|我在学校没讲笑话。|did 后面动词用原形|否定句|rt42-16
4|2|How _ is it to the playground?|far|many|去操场有多远？|how far 问距离|询问位置|rt42-17
4|2|How _ pilots were there?|many|much|当时有多少飞行员？|how many 后用可数名词复数|问句搭配|rt42-18
4|2|Will you help me _ math?|study|studies|你愿意帮我学数学吗？|help 加人再接动词原形|动词搭配|rt42-19
4|2|What time did you _ a hill?|climb|climbed|你几点爬山的？|助动词 did 后用原形|过去问句|rt42-0
4|2|He _ a robot last month.|designed|design|他上个月设计机器人了。|上个月的事，用过去式|一般过去|rt42-1
4|2|We _ a whale yesterday.|saw|see|我们昨天看到鲸鱼了。|昨天的事，用过去式|一般过去|rt42-2
4|2|I am going to _ a song.|learn|learning|我打算学唱歌。|going to 后接原形|将来计划|rt42-3
4|2|They _ going to take out the trash.|are|is|他们打算倒垃圾。|复数主语搭配 are|将来计划|rt42-4
4|2|I want _ an artist.|to be|being|我想成为一名画家。|want to be 想成为|愿望表达|rt42-5
4|2|My friends enjoy _ stories.|telling|tell|我的朋友们喜欢讲故事。|enjoy 后面动词加 ing|动词搭配|rt42-6
4|2|Would you like to _ a meal?|cook|cooks|你想做饭吗？|would like to 后用原形|动词搭配|rt42-7
4|2|Would you mind _ a model?|making|make|你介意做模型吗？|mind 后用动词的 ing 形式|动词搭配|rt42-8
4|2|Can we learn to _ maps?|read|reading|我们能学着看地图吗？|learn to 后用原形|动词搭配|rt42-9
4|2|Why _ your grandma late yesterday?|was|were|你的奶奶昨天为什么迟到？|问昨天的感受用 was|过去状态|rt42-10
4|2|One of the firefighters _ my aunt.|is|are|其中一名消防员是我的阿姨。|主语是其中一个人|人物关系|rt42-11
4|2|There _ only one gift left.|was|were|当时只剩下一份礼物。|一件物品，用 was|数量判断|rt42-12
4|2|There _ many camels in the picture.|were|was|画中有许多骆驼。|好几只，过去用 were|数量判断|rt42-13
4|2|My brother is good _ computer science.|at|of|我的哥哥擅长计算机科学。|be good at 表示擅长|常用搭配|rt42-14
4|2|She is fond _ doing magic.|of|to|她喜欢变魔术。|be fond of 表示喜欢|表达喜好|rt42-15
4|2|I didn't _ the zoo on Sunday.|visit|visited|我星期天没逛动物园。|did 后面动词用原形|否定句|rt42-16
4|2|How _ is it to the swimming pool?|far|many|去游泳池有多远？|how far 问距离|询问位置|rt42-17
4|2|How _ designers were there?|many|much|当时有多少设计师？|how many 后用可数名词复数|问句搭配|rt42-18
4|2|Will you help me _ the story?|finish|finishes|你愿意帮我写完故事吗？|help 加人再接动词原形|动词搭配|rt42-19
4|2|What time did you _ a boat?|sail|sailed|你几点驾驶帆船的？|助动词 did 后用原形|过去问句|rt42-0
4|2|He _ a game last month.|invented|invent|他上个月发明游戏了。|上个月的事，用过去式|一般过去|rt42-1
4|2|We _ hiking yesterday.|went|go|我们昨天去徒步了。|昨天的事，用过去式|一般过去|rt42-2
4|2|I am going to _ maps.|read|reading|我打算看地图。|going to 后接原形|将来计划|rt42-3
4|2|They _ going to watch birds.|are|is|他们打算观察鸟类。|复数主语搭配 are|将来计划|rt42-4
4|2|I want _ a reporter.|to be|being|我想成为一名记者。|want to be 想成为|愿望表达|rt42-5
4|2|My friends enjoy _ a bike.|riding|ride|我的朋友们喜欢骑自行车。|enjoy 后面动词加 ing|动词搭配|rt42-6
4|2|Would you like to _ a tower?|build|builds|你想搭高塔吗？|would like to 后用原形|动词搭配|rt42-7
4|2|Would you mind _ bread?|baking|bake|你介意烤面包吗？|mind 后用动词的 ing 形式|动词搭配|rt42-8
4|2|Why _ your little brother late yesterday?|was|were|你的弟弟昨天为什么迟到？|问昨天的感受用 was|过去状态|rt42-10
4|2|One of the designers _ my aunt.|is|are|其中一名设计师是我的阿姨。|主语是其中一个人|人物关系|rt42-11
4|2|There _ only one clock left.|was|were|当时只剩下一个钟。|一件物品，用 was|数量判断|rt42-12
4|2|There _ many swans in the picture.|were|was|画中有许多天鹅。|好几只，过去用 were|数量判断|rt42-13
4|2|My brother is good _ soccer.|at|of|我的哥哥擅长足球。|be good at 表示擅长|常用搭配|rt42-14
4|2|She is fond _ watching birds.|of|to|她喜欢观察鸟类。|be fond of 表示喜欢|表达喜好|rt42-15
4|2|I didn't _ Chinese at school.|speak|spoke|我在学校没说中文。|did 后面动词用原形|否定句|rt42-16
4|2|How _ is it to the music hall?|far|many|去音乐厅有多远？|how far 问距离|询问位置|rt42-17
4|2|How _ actors were there?|many|much|当时有多少演员？|how many 后用可数名词复数|问句搭配|rt42-18
4|2|Will you help me _ the question?|answer|answers|你愿意帮我回答问题吗？|help 加人再接动词原形|动词搭配|rt42-19
4|2|He _ a problem last month.|solved|solve|他上个月解决问题了。|上个月的事，用过去式|一般过去|rt42-1
4|2|We _ the sunset yesterday.|watched|watch|我们昨天看日落了。|昨天的事，用过去式|一般过去|rt42-2
4|2|I am going to _ stories.|tell|telling|我打算讲故事。|going to 后接原形|将来计划|rt42-3
4|2|They _ going to protect animals.|are|is|他们打算保护动物。|复数主语搭配 are|将来计划|rt42-4
4|2|I want _ an actor.|to be|being|我想成为一名演员。|want to be 想成为|愿望表达|rt42-5
4|2|My friends enjoy _ magic.|doing|do|我的朋友们喜欢变魔术。|enjoy 后面动词加 ing|动词搭配|rt42-6
4|2|Would you like to _ the book?|open|opens|你想打开书吗？|would like to 后用原形|动词搭配|rt42-7
4|2|Would you mind _ a card?|making|make|你介意做贺卡吗？|mind 后用动词的 ing 形式|动词搭配|rt42-8
4|2|Can we learn to _ English?|speak|speaking|我们能学着说英语吗？|learn to 后用原形|动词搭配|rt42-9
4|2|Why _ your grandpa late yesterday?|was|were|你的爷爷昨天为什么迟到？|问昨天的感受用 was|过去状态|rt42-10
4|2|One of the cooks _ my aunt.|is|are|其中一名厨师是我的阿姨。|主语是其中一个人|人物关系|rt42-11
4|2|There _ only one shelf left.|was|were|当时只剩下一个架子。|一件物品，用 was|数量判断|rt42-12
4|2|There _ many seals in the picture.|were|was|画中有许多海豹。|好几只，过去用 were|数量判断|rt42-13
4|2|My brother is good _ science.|at|of|我的哥哥擅长科学。|be good at 表示擅长|常用搭配|rt42-14
4|2|She is fond _ playing tennis.|of|to|她喜欢打网球。|be fond of 表示喜欢|表达喜好|rt42-15
4|2|I didn't _ outside at school.|play|played|我在学校没在外面玩。|did 后面动词用原形|否定句|rt42-16
4|2|How _ is it to the bank?|far|many|去银行有多远？|how far 问距离|询问位置|rt42-17
4|2|How _ guides were there?|many|much|当时有多少导游？|how many 后用可数名词复数|问句搭配|rt42-18
4|2|What time did you _ a kite?|make|made|你几点做风筝的？|助动词 did 后用原形|过去问句|rt42-0
4|2|He _ a shell last month.|found|find|他上个月找到贝壳了。|上个月的事，用过去式|一般过去|rt42-1
4|2|We _ a mistake yesterday.|made|make|我们昨天犯错了。|昨天的事，用过去式|一般过去|rt42-2
4|2|I am going to _ the question.|answer|answering|我打算回答问题。|going to 后接原形|将来计划|rt42-3
4|2|They _ going to walk the dog.|are|is|他们打算遛狗。|复数主语搭配 are|将来计划|rt42-4
4|2|I want _ a vet.|to be|being|我想成为一名兽医。|want to be 想成为|愿望表达|rt42-5
4|2|My friends enjoy _ animals.|protecting|protect|我的朋友们喜欢保护动物。|enjoy 后面动词加 ing|动词搭配|rt42-6
4|2|Would you like to _ a friend?|help|helps|你想帮助朋友吗？|would like to 后用原形|动词搭配|rt42-7
4|2|Would you mind _ the question?|answering|answer|你介意回答问题吗？|mind 后用动词的 ing 形式|动词搭配|rt42-8
4|2|Can we learn to _ cakes?|make|making|我们能学着做蛋糕吗？|learn to 后用原形|动词搭配|rt42-9
4|2|Why _ your friend late yesterday?|was|were|你的朋友昨天为什么迟到？|问昨天的感受用 was|过去状态|rt42-10
4|2|One of the pilots _ my aunt.|is|are|其中一名飞行员是我的阿姨。|主语是其中一个人|人物关系|rt42-11
4|2|There _ only one computer left.|was|were|当时只剩下一台电脑。|一件物品，用 was|数量判断|rt42-12
4|2|There _ many dragonflies in the picture.|were|was|画中有许多蜻蜓。|好几只，过去用 were|数量判断|rt42-13
4|2|My brother is good _ chess.|at|of|我的哥哥擅长国际象棋。|be good at 表示擅长|常用搭配|rt42-14
4|2|She is fond _ riding a bike.|of|to|她喜欢骑自行车。|be fond of 表示喜欢|表达喜好|rt42-15
4|2|I didn't _ a meal at school.|cook|cooked|我在学校没做饭。|did 后面动词用原形|否定句|rt42-16
4|2|How _ is it to the park?|far|many|去公园有多远？|how far 问距离|询问位置|rt42-17
4|2|How _ firefighters were there?|many|much|当时有多少消防员？|how many 后用可数名词复数|问句搭配|rt42-18
4|2|Will you help me _ a model?|make|makes|你愿意帮我做模型吗？|help 加人再接动词原形|动词搭配|rt42-19
5|0|Where did your friend _ a language?|learn|learned|你的朋友在哪儿学习一门语言的？|did 后面动词不用过去式|过去问句|rt50-0
5|0|On Saturday we _ a story.|told|tells|星期六我们讲故事了。|上周六是过去，动词用过去式|一般过去|rt50-1
5|0|My sister _ rainwater an hour ago.|collected|collect|我姐姐一小时前收集雨水了。|一小时前是过去|一般过去|rt50-2
5|0|They didn't _ a picture yesterday.|draw|drew|他们昨天没画画。|助动词 did 后跟原形|过去否定|rt50-3
5|0|Your backpack is _ than mine.|newer|new|你的背包比我的新。|看见 than 找比较级|情况比较|rt50-4
5|0|This toy is _ than that one.|bigger|biggest|这件玩具比那件玩具大。|两件物品放在一起比较|情况比较|rt50-5
5|0|Which motorboat is _, mine or yours?|heavier|heavy|哪艘快艇更重，我的还是你的？|比较双方时形容词要变形|情况比较|rt50-6
5|0|My dictionary was _ than his.|cheaper|cheap|我的词典比他的便宜。|than 前形容词要变形|情况比较|rt50-7
5|0|The musician is younger _ my dad.|than|then|这位音乐家比我爸爸年轻。|than 后说比较对象|情况比较|rt50-8
5|0|The red map is _ than the white one.|smaller|small|红色地图比白色地图小。|比较两者，than 前要变形|情况比较|rt50-9
5|0|The inventor sat next to _ at lunch.|her|she|午饭时发明家坐在她旁边。|介词后指她用宾格|宾格|rt50-10
5|0|Can I borrow this picture _ you?|from|of|我能向你借这幅画吗？|borrow from 指向谁借|宾格|rt50-11
5|0|We met in front _ the music hall.|of|at|我们在音乐厅前见面了。|in front of 表示在前面|位置介词|rt50-12
5|0|My brother _ at home yesterday morning.|was|is|我的哥哥昨天早上在家。|yesterday 描述过去|过去状态|rt50-13
5|0|She would like _ sing songs.|to|for|她想唱歌。|would like 后用 to 加原形|动词搭配|rt50-14
5|0|We learned _ table tennis in class.|about|at|我们在课上了解了乒乓球。|learn about 了解某个主题|介词搭配|rt50-15
5|0|How often does he _ out the trash at home?|take|takes|他在家多久倒一次垃圾？|does 后面的动词用原形|询问频率|rt50-16
5|0|Dad told us _ study math.|to|for|爸爸让我们学数学。|tell 加人再加 to 加动词|动词搭配|rt50-17
5|0|We _ in the park last Monday.|were|are|上星期一我们在公园里。|last 表示上一个|过去状态|rt50-18
5|0|How _ hamburgers did you buy yesterday?|many|much|你昨天买了多少汉堡？|how many 后面接复数|数量表达|rt50-19
5|0|Where did your friend _ a plan?|draw|drew|你的朋友在哪儿画设计图的？|did 后面动词不用过去式|过去问句|rt50-0
5|0|On Saturday we _ the sunset.|watched|watches|星期六我们看日落了。|上周六是过去，动词用过去式|一般过去|rt50-1
5|0|My sister _ bread an hour ago.|baked|bake|我姐姐一小时前烤面包了。|一小时前是过去|一般过去|rt50-2
5|0|They didn't _ a kite yesterday.|make|made|他们昨天没做风筝。|助动词 did 后跟原形|过去否定|rt50-3
5|0|Your helmet is _ than mine.|newer|new|你的头盔比我的新。|看见 than 找比较级|情况比较|rt50-4
5|0|This puppet is _ than that one.|bigger|biggest|这个手偶比那个手偶大。|两件物品放在一起比较|情况比较|rt50-5
5|0|Which raincoat is _, mine or yours?|heavier|heavy|哪件雨衣更重，我的还是你的？|比较双方时形容词要变形|情况比较|rt50-6
5|0|My video was _ than his.|cheaper|cheap|我的视频比他的便宜。|than 前形容词要变形|情况比较|rt50-7
5|0|The coach is younger _ my dad.|than|then|这位教练比我爸爸年轻。|than 后说比较对象|情况比较|rt50-8
5|0|The red puzzle is _ than the white one.|smaller|small|红色拼图比白色拼图小。|比较两者，than 前要变形|情况比较|rt50-9
5|0|The sailor sat next to _ at lunch.|her|she|午饭时水手坐在她旁边。|介词后指她用宾格|宾格|rt50-10
5|0|Can I borrow this envelope _ you?|from|of|我能向你借这个信封吗？|borrow from 指向谁借|宾格|rt50-11
5|0|We met in front _ the beach.|of|at|我们在海滩前见面了。|in front of 表示在前面|位置介词|rt50-12
5|0|My aunt _ at home yesterday morning.|was|is|我的阿姨昨天早上在家。|yesterday 描述过去|过去状态|rt50-13
5|0|She would like _ fly a kite.|to|for|她想放风筝。|would like 后用 to 加原形|动词搭配|rt50-14
5|0|We learned _ Spanish in class.|about|at|我们在课上了解了西班牙语。|learn about 了解某个主题|介词搭配|rt50-15
5|0|How often does he _ rainwater at home?|collect|collects|他在家多久收集一次雨水？|does 后面的动词用原形|询问频率|rt50-16
5|0|Dad told us _ answer the question.|to|for|爸爸让我们回答问题。|tell 加人再加 to 加动词|动词搭配|rt50-17
5|0|We _ in the park last Sunday.|were|are|上星期日我们在公园里。|last 表示上一个|过去状态|rt50-18
5|0|How _ cherries did you buy yesterday?|many|much|你昨天买了多少樱桃？|how many 后面接复数|数量表达|rt50-19
5|0|Where did your friend _ a lion?|draw|drew|你的朋友在哪儿画狮子的？|did 后面动词不用过去式|过去问句|rt50-0
5|0|On Saturday we _ a mistake.|made|makes|星期六我们犯错了。|上周六是过去，动词用过去式|一般过去|rt50-1
5|0|My sister _ dinner an hour ago.|cooked|cook|我姐姐一小时前做晚饭了。|一小时前是过去|一般过去|rt50-2
5|0|They didn't _ a map yesterday.|draw|drew|他们昨天没画地图。|助动词 did 后跟原形|过去否定|rt50-3
5|0|Your raincoat is _ than mine.|newer|new|你的雨衣比我的新。|看见 than 找比较级|情况比较|rt50-4
5|0|This doll is _ than that one.|bigger|biggest|这个玩偶比那个玩偶大。|两件物品放在一起比较|情况比较|rt50-5
5|0|Which compass is _, mine or yours?|heavier|heavy|哪个指南针更重，我的还是你的？|比较双方时形容词要变形|情况比较|rt50-6
5|0|My model was _ than his.|cheaper|cheap|我的模型比他的便宜。|than 前形容词要变形|情况比较|rt50-7
5|0|The driver is younger _ my dad.|than|then|这位司机比我爸爸年轻。|than 后说比较对象|情况比较|rt50-8
5|0|The red block is _ than the white one.|smaller|small|红色积木比白色积木小。|比较两者，than 前要变形|情况比较|rt50-9
5|0|The pianist sat next to _ at lunch.|her|she|午饭时钢琴家坐在她旁边。|介词后指她用宾格|宾格|rt50-10
5|0|Can I borrow this brush _ you?|from|of|我能向你借这支画笔吗？|borrow from 指向谁借|宾格|rt50-11
5|0|We met in front _ the cinema.|of|at|我们在电影院前见面了。|in front of 表示在前面|位置介词|rt50-12
5|0|My uncle _ at home yesterday morning.|was|is|我的叔叔昨天早上在家。|yesterday 描述过去|过去状态|rt50-13
5|0|She would like _ play soccer.|to|for|她想踢足球。|would like 后用 to 加原形|动词搭配|rt50-14
5|0|We learned _ geography in class.|about|at|我们在课上了解了地理。|learn about 了解某个主题|介词搭配|rt50-15
5|0|How often does he _ the clothes at home?|fold|folds|他在家多久叠一次衣服？|does 后面的动词用原形|询问频率|rt50-16
5|0|Dad told us _ make a card.|to|for|爸爸让我们做贺卡。|tell 加人再加 to 加动词|动词搭配|rt50-17
5|0|We _ in the park last Wednesday.|were|are|上星期三我们在公园里。|last 表示上一个|过去状态|rt50-18
5|0|How _ hot dogs did you buy yesterday?|many|much|你昨天买了多少热狗？|how many 后面接复数|数量表达|rt50-19
5|0|Where did your friend _ a race?|win|won|你的朋友在哪儿赢得赛跑的？|did 后面动词不用过去式|过去问句|rt50-0
5|0|On Saturday we _ a ticket.|bought|buys|星期六我们买票了。|上周六是过去，动词用过去式|一般过去|rt50-1
5|0|My sister _ the kitchen an hour ago.|cleaned|clean|我姐姐一小时前打扫厨房了。|一小时前是过去|一般过去|rt50-2
5|0|They didn't _ a joke yesterday.|tell|told|他们昨天没讲笑话。|助动词 did 后跟原形|过去否定|rt50-3
5|0|Your wallet is _ than mine.|newer|new|你的钱包比我的新。|看见 than 找比较级|情况比较|rt50-4
5|0|This door is _ than that one.|bigger|biggest|这扇门比那扇门大。|两件物品放在一起比较|情况比较|rt50-5
5|0|Which mask is _, mine or yours?|heavier|heavy|哪个面罩更重，我的还是你的？|比较双方时形容词要变形|情况比较|rt50-6
5|0|My newspaper was _ than his.|cheaper|cheap|我的报纸比他的便宜。|than 前形容词要变形|情况比较|rt50-7
5|0|The guide is younger _ my dad.|than|then|这位导游比我爸爸年轻。|than 后说比较对象|情况比较|rt50-8
5|0|The red doll is _ than the white one.|smaller|small|红色玩偶比白色玩偶小。|比较两者，than 前要变形|情况比较|rt50-9
5|0|The writer sat next to _ at lunch.|her|she|午饭时作家坐在她旁边。|介词后指她用宾格|宾格|rt50-10
5|0|Can I borrow this compass _ you?|from|of|我能向你借这个指南针吗？|borrow from 指向谁借|宾格|rt50-11
5|0|We met in front _ the airport.|of|at|我们在机场前见面了。|in front of 表示在前面|位置介词|rt50-12
5|0|My best friend _ at home yesterday morning.|was|is|我的好朋友昨天早上在家。|yesterday 描述过去|过去状态|rt50-13
5|0|We learned _ art in class.|about|at|我们在课上了解了美术。|learn about 了解某个主题|介词搭配|rt50-15
5|0|How often does he _ bikes at home?|repair|repairs|他在家多久修一次自行车？|does 后面的动词用原形|询问频率|rt50-16
5|0|Dad told us _ learn a song.|to|for|爸爸让我们学唱歌。|tell 加人再加 to 加动词|动词搭配|rt50-17
5|0|We _ in the park last Friday.|were|are|上星期五我们在公园里。|last 表示上一个|过去状态|rt50-18
5|0|How _ cucumbers did you buy yesterday?|many|much|你昨天买了多少黄瓜？|how many 后面接复数|数量表达|rt50-19
5|0|Where did your friend _ a prize?|win|won|你的朋友在哪儿获奖的？|did 后面动词不用过去式|过去问句|rt50-0
5|0|On Saturday we _ a fish.|caught|catches|星期六我们钓到鱼了。|上周六是过去，动词用过去式|一般过去|rt50-1
5|0|My sister _ the clothes an hour ago.|folded|fold|我姐姐一小时前叠衣服了。|一小时前是过去|一般过去|rt50-2
5|0|They didn't _ a song yesterday.|learn|learned|他们昨天没学唱歌。|助动词 did 后跟原形|过去否定|rt50-3
5|0|Your sticker is _ than mine.|newer|new|你的贴纸比我的新。|看见 than 找比较级|情况比较|rt50-4
5|0|This basket is _ than that one.|bigger|biggest|这个篮子比那个篮子大。|两件物品放在一起比较|情况比较|rt50-5
5|0|Which truck is _, mine or yours?|heavier|heavy|哪辆卡车更重，我的还是你的？|比较双方时形容词要变形|情况比较|rt50-6
5|0|My poster was _ than his.|cheaper|cheap|我的海报比他的便宜。|than 前形容词要变形|情况比较|rt50-7
5|0|The dancer is younger _ my dad.|than|then|这位舞者比我爸爸年轻。|than 后说比较对象|情况比较|rt50-8
5|0|The red box is _ than the white one.|smaller|small|红色盒子比白色盒子小。|比较两者，than 前要变形|情况比较|rt50-9
5|0|The astronaut sat next to _ at lunch.|her|she|午饭时宇航员坐在她旁边。|介词后指她用宾格|宾格|rt50-10
5|0|Can I borrow this bottle _ you?|from|of|我能向你借这个瓶子吗？|borrow from 指向谁借|宾格|rt50-11
5|0|We met in front _ the harbor.|of|at|我们在海港前见面了。|in front of 表示在前面|位置介词|rt50-12
5|0|My neighbor _ at home yesterday morning.|was|is|我的邻居昨天早上在家。|yesterday 描述过去|过去状态|rt50-13
5|0|She would like _ ride a bike.|to|for|她想骑自行车。|would like 后用 to 加原形|动词搭配|rt50-14
5|0|We learned _ English in class.|about|at|我们在课上了解了英语。|learn about 了解某个主题|介词搭配|rt50-15
5|0|How often does he _ the floor at home?|sweep|sweeps|他在家多久扫一次地？|does 后面的动词用原形|询问频率|rt50-16
5|0|Dad told us _ walk the dog.|to|for|爸爸让我们遛狗。|tell 加人再加 to 加动词|动词搭配|rt50-17
5|0|We _ in the park last Tuesday.|were|are|上星期二我们在公园里。|last 表示上一个|过去状态|rt50-18
5|0|How _ lemons did you buy yesterday?|many|much|你昨天买了多少柠檬？|how many 后面接复数|数量表达|rt50-19
5|0|Where did your friend _ a robot?|design|designed|你的朋友在哪儿设计机器人的？|did 后面动词不用过去式|过去问句|rt50-0
5|0|On Saturday we _ hiking.|went|goes|星期六我们去徒步了。|上周六是过去，动词用过去式|一般过去|rt50-1
5|0|My sister _ the trash an hour ago.|sorted|sort|我姐姐一小时前分类垃圾了。|一小时前是过去|一般过去|rt50-2
5|0|They didn't _ the board yesterday.|clean|cleaned|他们昨天没擦黑板。|助动词 did 后跟原形|过去否定|rt50-3
5|0|Your pencil case is _ than mine.|newer|new|你的铅笔盒比我的新。|看见 than 找比较级|情况比较|rt50-4
5|0|This shelf is _ than that one.|bigger|biggest|这个架子比那个架子大。|两件物品放在一起比较|情况比较|rt50-5
5|0|Which notebook is _, mine or yours?|heavier|heavy|哪本笔记本更重，我的还是你的？|比较双方时形容词要变形|情况比较|rt50-6
5|0|My cup was _ than his.|cheaper|cheap|我的杯子比他的便宜。|than 前形容词要变形|情况比较|rt50-7
5|0|The photographer is younger _ my dad.|than|then|这位摄影师比我爸爸年轻。|than 后说比较对象|情况比较|rt50-8
5|0|The red sticker is _ than the white one.|smaller|small|红色贴纸比白色贴纸小。|比较两者，than 前要变形|情况比较|rt50-9
5|0|The coach sat next to _ at lunch.|her|she|午饭时教练坐在她旁边。|介词后指她用宾格|宾格|rt50-10
5|0|Can I borrow this bag _ you?|from|of|我能向你借这个包吗？|borrow from 指向谁借|宾格|rt50-11
5|0|We met in front _ the hotel.|of|at|我们在酒店前见面了。|in front of 表示在前面|位置介词|rt50-12
5|0|My grandma _ at home yesterday morning.|was|is|我的奶奶昨天早上在家。|yesterday 描述过去|过去状态|rt50-13
5|0|She would like _ play the drums.|to|for|她想打鼓。|would like 后用 to 加原形|动词搭配|rt50-14
5|0|We learned _ biology in class.|about|at|我们在课上了解了生物。|learn about 了解某个主题|介词搭配|rt50-15
5|0|How often does he _ the plants at home?|water|waters|他在家多久给植物浇一次水？|does 后面的动词用原形|询问频率|rt50-16
5|0|Dad told us _ wash the car.|to|for|爸爸让我们洗车。|tell 加人再加 to 加动词|动词搭配|rt50-17
5|0|We _ in the park last Saturday.|were|are|上星期六我们在公园里。|last 表示上一个|过去状态|rt50-18
5|0|How _ pies did you buy yesterday?|many|much|你昨天买了多少馅饼？|how many 后面接复数|数量表达|rt50-19
5|0|Where did your friend _ a train?|catch|caught|你的朋友在哪儿赶上火车的？|did 后面动词不用过去式|过去问句|rt50-0
5|0|On Saturday we _ a bridge.|crossed|crosses|星期六我们过桥了。|上周六是过去，动词用过去式|一般过去|rt50-1
5|0|My sister _ the plants an hour ago.|watered|water|我姐姐一小时前给植物浇水了。|一小时前是过去|一般过去|rt50-2
5|0|They didn't _ a meal yesterday.|cook|cooked|他们昨天没做饭。|助动词 did 后跟原形|过去否定|rt50-3
5|0|Your card is _ than mine.|newer|new|你的卡片比我的新。|看见 than 找比较级|情况比较|rt50-4
5|0|This block is _ than that one.|bigger|biggest|这块积木比那块积木大。|两件物品放在一起比较|情况比较|rt50-5
5|0|Which helicopter is _, mine or yours?|heavier|heavy|哪架直升机更重，我的还是你的？|比较双方时形容词要变形|情况比较|rt50-6
5|0|My button was _ than his.|cheaper|cheap|我的纽扣比他的便宜。|than 前形容词要变形|情况比较|rt50-7
5|0|The astronaut is younger _ my dad.|than|then|这位宇航员比我爸爸年轻。|than 后说比较对象|情况比较|rt50-8
5|0|The red top is _ than the white one.|smaller|small|红色陀螺比白色陀螺小。|比较两者，than 前要变形|情况比较|rt50-9
5|0|The photographer sat next to _ at lunch.|her|she|午饭时摄影师坐在她旁边。|介词后指她用宾格|宾格|rt50-10
5|0|Can I borrow this mask _ you?|from|of|我能向你借这个面罩吗？|borrow from 指向谁借|宾格|rt50-11
5|0|We met in front _ the library.|of|at|我们在图书馆前见面了。|in front of 表示在前面|位置介词|rt50-12
5|0|My little brother _ at home yesterday morning.|was|is|我的弟弟昨天早上在家。|yesterday 描述过去|过去状态|rt50-13
5|0|She would like _ paint a boat.|to|for|她想给小船刷漆。|would like 后用 to 加原形|动词搭配|rt50-14
5|0|We learned _ volleyball in class.|about|at|我们在课上了解了排球。|learn about 了解某个主题|介词搭配|rt50-15
5|0|How often does he _ the windows at home?|clean|cleans|他在家多久擦一次窗户？|does 后面的动词用原形|询问频率|rt50-16
5|0|Dad told us _ ask a question.|to|for|爸爸让我们提问。|tell 加人再加 to 加动词|动词搭配|rt50-17
5|0|We _ in the park last Thursday.|were|are|上星期四我们在公园里。|last 表示上一个|过去状态|rt50-18
5|0|How _ dumplings did you buy yesterday?|many|much|你昨天买了多少饺子？|how many 后面接复数|数量表达|rt50-19
5|0|Where did your friend _ a comet?|see|saw|你的朋友在哪儿看到彗星的？|did 后面动词不用过去式|过去问句|rt50-0
5|0|On Saturday we _ a drone.|flew|flies|星期六我们操控无人机了。|上周六是过去，动词用过去式|一般过去|rt50-1
5|0|My sister _ a tree an hour ago.|planted|plant|我姐姐一小时前种树了。|一小时前是过去|一般过去|rt50-2
5|0|Your pencil is _ than mine.|newer|new|你的铅笔比我的新。|看见 than 找比较级|情况比较|rt50-4
5|0|This toy train is _ than that one.|bigger|biggest|这列玩具火车比那列玩具火车大。|两件物品放在一起比较|情况比较|rt50-5
5|0|Which bicycle is _, mine or yours?|heavier|heavy|哪辆单车更重，我的还是你的？|比较双方时形容词要变形|情况比较|rt50-6
5|0|My gift was _ than his.|cheaper|cheap|我的礼物比他的便宜。|than 前形容词要变形|情况比较|rt50-7
5|0|The farmer is younger _ my dad.|than|then|这位农民比我爸爸年轻。|than 后说比较对象|情况比较|rt50-8
5|0|The red book is _ than the white one.|smaller|small|红色书比白色书小。|比较两者，than 前要变形|情况比较|rt50-9
5|0|The guide sat next to _ at lunch.|her|she|午饭时导游坐在她旁边。|介词后指她用宾格|宾格|rt50-10
5|0|Can I borrow this book _ you?|from|of|我能向你借这本书吗？|borrow from 指向谁借|宾格|rt50-11
5|0|We met in front _ the aquarium.|of|at|我们在水族馆前见面了。|in front of 表示在前面|位置介词|rt50-12
5|0|My grandpa _ at home yesterday morning.|was|is|我的爷爷昨天早上在家。|yesterday 描述过去|过去状态|rt50-13
5|0|She would like _ tell stories.|to|for|她想讲故事。|would like 后用 to 加原形|动词搭配|rt50-14
5|0|We learned _ football in class.|about|at|我们在课上了解了橄榄球。|learn about 了解某个主题|介词搭配|rt50-15
5|0|How often does he _ at home?|help|helps|他在家多久做一次家务？|does 后面的动词用原形|询问频率|rt50-16
5|0|Dad told us _ take out the trash.|to|for|爸爸让我们倒垃圾。|tell 加人再加 to 加动词|动词搭配|rt50-17
5|0|How _ pineapples did you buy yesterday?|many|much|你昨天买了多少菠萝？|how many 后面接复数|数量表达|rt50-19
5|0|Where did your friend _ a bridge?|build|built|你的朋友在哪儿建桥的？|did 后面动词不用过去式|过去问句|rt50-0
5|0|On Saturday we _ a comet.|saw|sees|星期六我们看到彗星了。|上周六是过去，动词用过去式|一般过去|rt50-1
5|0|My sister _ flowers an hour ago.|grew|grow|我姐姐一小时前种花了。|一小时前是过去|一般过去|rt50-2
5|0|They didn't _ a gift yesterday.|buy|bought|他们昨天没买礼物。|助动词 did 后跟原形|过去否定|rt50-3
5|0|Your map is _ than mine.|newer|new|你的地图比我的新。|看见 than 找比较级|情况比较|rt50-4
5|0|This drum is _ than that one.|bigger|biggest|这面鼓比那面鼓大。|两件物品放在一起比较|情况比较|rt50-5
5|0|Which map is _, mine or yours?|heavier|heavy|哪张地图更重，我的还是你的？|比较双方时形容词要变形|情况比较|rt50-6
5|0|My ticket was _ than his.|cheaper|cheap|我的票比他的便宜。|than 前形容词要变形|情况比较|rt50-7
5|0|The runner is younger _ my dad.|than|then|这位跑步选手比我爸爸年轻。|than 后说比较对象|情况比较|rt50-8
5|0|The red pen is _ than the white one.|smaller|small|红色钢笔比白色钢笔小。|比较两者，than 前要变形|情况比较|rt50-9
5|0|The worker sat next to _ at lunch.|her|she|午饭时工人坐在她旁边。|介词后指她用宾格|宾格|rt50-10
5|0|Can I borrow this flag _ you?|from|of|我能向你借这面旗帜吗？|borrow from 指向谁借|宾格|rt50-11
5|0|We met in front _ the art gallery.|of|at|我们在美术馆前见面了。|in front of 表示在前面|位置介词|rt50-12
5|0|My classmate _ at home yesterday morning.|was|is|我的同学昨天早上在家。|yesterday 描述过去|过去状态|rt50-13
5|0|She would like _ tell a joke.|to|for|她想讲笑话。|would like 后用 to 加原形|动词搭配|rt50-14
5|0|We learned _ chess in class.|about|at|我们在课上了解了国际象棋。|learn about 了解某个主题|介词搭配|rt50-15
5|0|How often does he _ bottles at home?|recycle|recycles|他在家多久回收一次瓶子？|does 后面的动词用原形|询问频率|rt50-16
5|0|Dad told us _ set the table.|to|for|爸爸让我们摆餐具。|tell 加人再加 to 加动词|动词搭配|rt50-17
5|0|How _ watermelons did you buy yesterday?|many|much|你昨天买了多少西瓜？|how many 后面接复数|数量表达|rt50-19
5|0|Where did your friend _ a video?|make|made|你的朋友在哪儿制作视频的？|did 后面动词不用过去式|过去问句|rt50-0
5|0|On Saturday we _ a horse.|rode|rides|星期六我们骑马了。|上周六是过去，动词用过去式|一般过去|rt50-1
5|0|My sister _ at home an hour ago.|helped|help|我姐姐一小时前做家务了。|一小时前是过去|一般过去|rt50-2
5|0|They didn't _ a tower yesterday.|build|built|他们昨天没搭高塔。|助动词 did 后跟原形|过去否定|rt50-3
5|0|Your notebook is _ than mine.|newer|new|你的笔记本比我的新。|看见 than 找比较级|情况比较|rt50-4
5|0|This teddy bear is _ than that one.|bigger|biggest|这只玩具熊比那只玩具熊大。|两件物品放在一起比较|情况比较|rt50-5
5|0|Which taxi is _, mine or yours?|heavier|heavy|哪辆出租车更重，我的还是你的？|比较双方时形容词要变形|情况比较|rt50-6
5|0|My postcard was _ than his.|cheaper|cheap|我的明信片比他的便宜。|than 前形容词要变形|情况比较|rt50-7
5|0|The reporter is younger _ my dad.|than|then|这位记者比我爸爸年轻。|than 后说比较对象|情况比较|rt50-8
5|0|The red pencil is _ than the white one.|smaller|small|红色铅笔比白色铅笔小。|比较两者，than 前要变形|情况比较|rt50-9
5|0|The farmer sat next to _ at lunch.|her|she|午饭时农民坐在她旁边。|介词后指她用宾格|宾格|rt50-10
5|0|Can I borrow this helmet _ you?|from|of|我能向你借这顶头盔吗？|borrow from 指向谁借|宾格|rt50-11
5|0|We met in front _ the post office.|of|at|我们在邮局前见面了。|in front of 表示在前面|位置介词|rt50-12
5|0|My cousin _ at home yesterday morning.|was|is|我的表弟昨天早上在家。|yesterday 描述过去|过去状态|rt50-13
5|0|She would like _ write stories.|to|for|她想写故事。|would like 后用 to 加原形|动词搭配|rt50-14
5|0|We learned _ baseball in class.|about|at|我们在课上了解了棒球。|learn about 了解某个主题|介词搭配|rt50-15
5|0|How often does he _ the car at home?|wash|washes|他在家多久洗一次车？|does 后面的动词用原形|询问频率|rt50-16
5|0|Dad told us _ sweep the floor.|to|for|爸爸让我们扫地。|tell 加人再加 to 加动词|动词搭配|rt50-17
5|0|How _ cakes did you buy yesterday?|many|much|你昨天买了多少蛋糕？|how many 后面接复数|数量表达|rt50-19
5|0|Where did your friend _ a book?|choose|chose|你的朋友在哪儿选书的？|did 后面动词不用过去式|过去问句|rt50-0
5|0|On Saturday we _ camping.|went|goes|星期六我们去露营了。|上周六是过去，动词用过去式|一般过去|rt50-1
5|0|My sister _ the beach an hour ago.|cleaned|clean|我姐姐一小时前清理海滩了。|一小时前是过去|一般过去|rt50-2
5|0|They didn't _ the book yesterday.|open|opened|他们昨天没打开书。|助动词 did 后跟原形|过去否定|rt50-3
5|0|Your whistle is _ than mine.|newer|new|你的哨子比我的新。|看见 than 找比较级|情况比较|rt50-4
5|0|This table is _ than that one.|bigger|biggest|这张桌子比那张桌子大。|两件物品放在一起比较|情况比较|rt50-5
5|0|Which whistle is _, mine or yours?|heavier|heavy|哪个哨子更重，我的还是你的？|比较双方时形容词要变形|情况比较|rt50-6
5|0|My painting was _ than his.|cheaper|cheap|我的油画比他的便宜。|than 前形容词要变形|情况比较|rt50-7
5|0|The swimmer is younger _ my dad.|than|then|这位游泳运动员比我爸爸年轻。|than 后说比较对象|情况比较|rt50-8
5|0|The red drum is _ than the white one.|smaller|small|红色鼓比白色鼓小。|比较两者，than 前要变形|情况比较|rt50-9
5|0|The runner sat next to _ at lunch.|her|she|午饭时跑步选手坐在她旁边。|介词后指她用宾格|宾格|rt50-10
5|0|Can I borrow this sticker _ you?|from|of|我能向你借这张贴纸吗？|borrow from 指向谁借|宾格|rt50-11
5|0|We met in front _ the science museum.|of|at|我们在科技馆前见面了。|in front of 表示在前面|位置介词|rt50-12
5|0|My little sister _ at home yesterday morning.|was|is|我的妹妹昨天早上在家。|yesterday 描述过去|过去状态|rt50-13
5|0|She would like _ buy a gift.|to|for|她想买礼物。|would like 后用 to 加原形|动词搭配|rt50-14
5|0|We learned _ basketball in class.|about|at|我们在课上了解了篮球。|learn about 了解某个主题|介词搭配|rt50-15
5|0|How often does he _ the dishes at home?|wash|washes|他在家多久洗一次碗？|does 后面的动词用原形|询问频率|rt50-16
5|0|Dad told us _ help at home.|to|for|爸爸让我们做家务。|tell 加人再加 to 加动词|动词搭配|rt50-17
5|0|How _ tomatoes did you buy yesterday?|many|much|你昨天买了多少番茄？|how many 后面接复数|数量表达|rt50-19
5|0|Where did your friend _ a test?|take|took|你的朋友在哪儿参加测验的？|did 后面动词不用过去式|过去问句|rt50-0
5|0|On Saturday we _ a snowman.|made|makes|星期六我们堆雪人了。|上周六是过去，动词用过去式|一般过去|rt50-1
5|0|My sister _ the windows an hour ago.|cleaned|clean|我姐姐一小时前擦窗户了。|一小时前是过去|一般过去|rt50-2
5|0|They didn't _ a puzzle yesterday.|do|did|他们昨天没拼拼图。|助动词 did 后跟原形|过去否定|rt50-3
5|0|Your flag is _ than mine.|newer|new|你的旗帜比我的新。|看见 than 找比较级|情况比较|rt50-4
5|0|This top is _ than that one.|bigger|biggest|这个陀螺比那个陀螺大。|两件物品放在一起比较|情况比较|rt50-5
5|0|Which bottle is _, mine or yours?|heavier|heavy|哪个瓶子更重，我的还是你的？|比较双方时形容词要变形|情况比较|rt50-6
5|0|My project was _ than his.|cheaper|cheap|我的项目比他的便宜。|than 前形容词要变形|情况比较|rt50-7
5|0|The cook is younger _ my dad.|than|then|这位厨师比我爸爸年轻。|than 后说比较对象|情况比较|rt50-8
5|0|The red puppet is _ than the white one.|smaller|small|红色手偶比白色手偶小。|比较两者，than 前要变形|情况比较|rt50-9
5|0|The designer sat next to _ at lunch.|her|she|午饭时设计师坐在她旁边。|介词后指她用宾格|宾格|rt50-10
5|0|Can I borrow this notebook _ you?|from|of|我能向你借这本笔记本吗？|borrow from 指向谁借|宾格|rt50-11
5|0|We met in front _ the theater.|of|at|我们在剧院前见面了。|in front of 表示在前面|位置介词|rt50-12
5|0|My mom _ at home yesterday morning.|was|is|我的妈妈昨天早上在家。|yesterday 描述过去|过去状态|rt50-13
5|0|She would like _ take photos.|to|for|她想拍照。|would like 后用 to 加原形|动词搭配|rt50-14
5|0|We learned _ hockey in class.|about|at|我们在课上了解了冰球。|learn about 了解某个主题|介词搭配|rt50-15
5|0|How often does he _ dinner at home?|cook|cooks|他在家多久做一次晚饭？|does 后面的动词用原形|询问频率|rt50-16
5|0|Dad told us _ feed the dog.|to|for|爸爸让我们喂狗。|tell 加人再加 to 加动词|动词搭配|rt50-17
5|0|How _ coconuts did you buy yesterday?|many|much|你昨天买了多少椰子？|how many 后面接复数|数量表达|rt50-19
5|0|Where did your friend _ a key?|lose|lost|你的朋友在哪儿丢钥匙的？|did 后面动词不用过去式|过去问句|rt50-0
5|0|On Saturday we _ a train.|caught|catches|星期六我们赶上火车了。|上周六是过去，动词用过去式|一般过去|rt50-1
5|0|My sister _ up litter an hour ago.|picked|pick|我姐姐一小时前捡垃圾了。|一小时前是过去|一般过去|rt50-2
5|0|This robot is _ than that one.|bigger|biggest|这个机器人比那个机器人大。|两件物品放在一起比较|情况比较|rt50-5
5|0|Which wallet is _, mine or yours?|heavier|heavy|哪个钱包更重，我的还是你的？|比较双方时形容词要变形|情况比较|rt50-6
5|0|My textbook was _ than his.|cheaper|cheap|我的课本比他的便宜。|than 前形容词要变形|情况比较|rt50-7
5|0|The painter is younger _ my dad.|than|then|这位油画家比我爸爸年轻。|than 后说比较对象|情况比较|rt50-8
5|0|The red kite is _ than the white one.|smaller|small|红色风筝比白色风筝小。|比较两者，than 前要变形|情况比较|rt50-9
5|0|The driver sat next to _ at lunch.|her|she|午饭时司机坐在她旁边。|介词后指她用宾格|宾格|rt50-10
5|0|Can I borrow this eraser _ you?|from|of|我能向你借这块橡皮吗？|borrow from 指向谁借|宾格|rt50-11
5|0|We met in front _ the school.|of|at|我们在学校前见面了。|in front of 表示在前面|位置介词|rt50-12
5|0|My teacher _ at home yesterday morning.|was|is|我的老师昨天早上在家。|yesterday 描述过去|过去状态|rt50-13
5|0|She would like _ watch a movie.|to|for|她想看电影。|would like 后用 to 加原形|动词搭配|rt50-14
5|0|We learned _ tennis in class.|about|at|我们在课上了解了网球。|learn about 了解某个主题|介词搭配|rt50-15
5|0|How often does he _ the kitchen at home?|clean|cleans|他在家多久打扫一次厨房？|does 后面的动词用原形|询问频率|rt50-16
5|0|Dad told us _ make a model.|to|for|爸爸让我们做模型。|tell 加人再加 to 加动词|动词搭配|rt50-17
5|0|How _ melons did you buy yesterday?|many|much|你昨天买了多少甜瓜？|how many 后面接复数|数量表达|rt50-19
5|0|Where did your friend _ a group?|lead|led|你的朋友在哪儿带领小组的？|did 后面动词不用过去式|过去问句|rt50-0
5|0|On Saturday we _ in a tent.|slept|sleeps|星期六我们在帐篷里过夜了。|上周六是过去，动词用过去式|一般过去|rt50-1
5|0|My sister _ lunch an hour ago.|made|make|我姐姐一小时前做午饭了。|一小时前是过去|一般过去|rt50-2
5|0|They didn't _ apples yesterday.|pick|picked|他们昨天没摘苹果。|助动词 did 后跟原形|过去否定|rt50-3
5|0|Your rope is _ than mine.|newer|new|你的绳子比我的新。|看见 than 找比较级|情况比较|rt50-4
5|0|This computer is _ than that one.|bigger|biggest|这台电脑比那台电脑大。|两件物品放在一起比较|情况比较|rt50-5
5|0|Which van is _, mine or yours?|heavier|heavy|哪辆面包车更重，我的还是你的？|比较双方时形容词要变形|情况比较|rt50-6
5|0|My coin was _ than his.|cheaper|cheap|我的硬币比他的便宜。|than 前形容词要变形|情况比较|rt50-7
5|0|The artist is younger _ my dad.|than|then|这位画家比我爸爸年轻。|than 后说比较对象|情况比较|rt50-8
5|0|The red stamp is _ than the white one.|smaller|small|红色邮票比白色邮票小。|比较两者，than 前要变形|情况比较|rt50-9
5|0|The actor sat next to _ at lunch.|her|she|午饭时演员坐在她旁边。|介词后指她用宾格|宾格|rt50-10
5|0|Can I borrow this map _ you?|from|of|我能向你借这张地图吗？|borrow from 指向谁借|宾格|rt50-11
5|0|We met in front _ the zoo.|of|at|我们在动物园前见面了。|in front of 表示在前面|位置介词|rt50-12
5|0|My friend _ at home yesterday morning.|was|is|我的朋友昨天早上在家。|yesterday 描述过去|过去状态|rt50-13
5|0|She would like _ climb a tree.|to|for|她想爬树。|would like 后用 to 加原形|动词搭配|rt50-14
5|0|We learned _ Chinese in class.|about|at|我们在课上了解了语文。|learn about 了解某个主题|介词搭配|rt50-15
5|0|How often does he _ the birds at home?|feed|feeds|他在家多久喂一次鸟？|does 后面的动词用原形|询问频率|rt50-16
5|0|Dad told us _ write a letter.|to|for|爸爸让我们写信。|tell 加人再加 to 加动词|动词搭配|rt50-17
5|0|How _ sandwiches did you buy yesterday?|many|much|你昨天买了多少三明治？|how many 后面接复数|数量表达|rt50-19
5|0|Where did your friend _ a problem?|solve|solved|你的朋友在哪儿解决问题的？|did 后面动词不用过去式|过去问句|rt50-0
5|0|On Saturday we _ a writer.|met|meets|星期六我们见到作家了。|上周六是过去，动词用过去式|一般过去|rt50-1
5|0|My sister _ the floor an hour ago.|swept|sweep|我姐姐一小时前扫地了。|一小时前是过去|一般过去|rt50-2
5|0|They didn't _ a card yesterday.|make|made|他们昨天没做贺卡。|助动词 did 后跟原形|过去否定|rt50-3
5|0|Your box is _ than mine.|newer|new|你的盒子比我的新。|看见 than 找比较级|情况比较|rt50-4
5|0|This radio is _ than that one.|bigger|biggest|这台收音机比那台收音机大。|两件物品放在一起比较|情况比较|rt50-5
5|0|Which stopwatch is _, mine or yours?|heavier|heavy|哪块秒表更重，我的还是你的？|比较双方时形容词要变形|情况比较|rt50-6
5|1|The picture on the table is _.|mine|my|桌上的画是我的。|后面没有名词，用 mine|物主代词|rt51-0
5|1|Is the bottle by the window _?|yours|your|窗边的瓶子是你的吗？|独立表示你的用 yours|物主代词|rt51-1
5|1|Those videos over there are _.|ours|our|那边那些视频是我们的。|后面没有名词，用 ours|物主代词|rt51-2
5|1|They left _ flags at home.|their|theirs|他们把旗帜落在了家里。|后面还有名词，用 their|物主代词|rt51-3
5|1|I think the blue skirt is _.|hers|her|我觉得蓝色裙子是她的。|hers 可以单独表示她的|物主代词|rt51-4
5|1|We only have a _ water left.|little|few|我们只剩一点水了。|不可数名词前用 a little|少量表达|rt51-5
5|1|I bought a _ potatoes after school.|few|little|我放学后买了几个土豆。|可数名词复数前用 a few|少量表达|rt51-6
5|1|There are too _ envelopes here.|many|much|这里的信封太多了。|可数名词复数用 many|数量表达|rt51-7
5|1|How _ milk would you like?|much|many|你想要多少牛奶？|不可数名词前用 much|数量表达|rt51-8
5|1|As soon as we get home, we will _ the dog.|walk|walked|我们一到家就会遛狗。|主句用 will 加原形|时间从句|rt51-9
5|1|I will _ photos if I have time.|take|takes|有时间我就会拍照。|will 后面跟原形|情态搭配|rt51-10
5|1|She asked me _ make lunch.|to|for|她请我做午饭。|ask 加人再加 to 加动词|动词搭配|rt51-11
5|1|Can you teach me how to _ animals?|protect|protecting|你能教我怎么保护动物吗？|how to 后面用原形|动词搭配|rt51-12
5|1|Call me before _ the bookstore.|leaving|leave|离开书店前给我打电话。|before 后接动词的 ing 形式|出行顺序|rt51-13
5|1|The engineer usually _ the bus to work.|takes|take|这位工程师通常坐公交上班。|主语是一个人，动词变形|日常叙述|rt51-14
5|1|One of the geese _ under a tree.|is|are|其中一只鹅在树下。|one of 作主语指一只|位置关系|rt51-15
5|1|This wave is as _ as that one.|big|bigger|这道海浪和那道海浪一样大。|as 和 as 之间用原级|相等比较|rt51-16
5|1|I could _ soccer when I was eight.|play|played|我八岁时会踢足球。|when 引导过去的经历|谈经历|rt51-17
5|1|My little sister _ cooking when I got home.|was|were|我到家时妹妹正在做饭。|过去正在做，一个人用 was|过去进行|rt51-18
5|1|She was _ a poem when I came in.|writing|wrote|我进来时她正在写诗。|was 后接现在分词|过去进行|rt51-19
5|1|The pencil on the table is _.|mine|my|桌上的铅笔是我的。|后面没有名词，用 mine|物主代词|rt51-0
5|1|Is the wallet by the window _?|yours|your|窗边的钱包是你的吗？|独立表示你的用 yours|物主代词|rt51-1
5|1|Those reports over there are _.|ours|our|那边那些报告是我们的。|后面没有名词，用 ours|物主代词|rt51-2
5|1|They left _ toy boats at home.|their|theirs|他们把玩具船落在了家里。|后面还有名词，用 their|物主代词|rt51-3
5|1|I think the blue coat is _.|hers|her|我觉得蓝色大衣是她的。|hers 可以单独表示她的|物主代词|rt51-4
5|1|We only have a _ paint left.|little|few|我们只剩一点颜料了。|不可数名词前用 a little|少量表达|rt51-5
5|1|I bought a _ tomatoes after school.|few|little|我放学后买了几个番茄。|可数名词复数前用 a few|少量表达|rt51-6
5|1|There are too _ pencil cases here.|many|much|这里的铅笔盒太多了。|可数名词复数用 many|数量表达|rt51-7
5|1|How _ water would you like?|much|many|你想要多少水？|不可数名词前用 much|数量表达|rt51-8
5|1|As soon as we get home, we will _ the car.|wash|washed|我们一到家就会洗车。|主句用 will 加原形|时间从句|rt51-9
5|1|I will _ outside if I have time.|play|plays|有时间我就会在外面玩。|will 后面跟原形|情态搭配|rt51-10
5|1|She asked me _ read maps.|to|for|她请我看地图。|ask 加人再加 to 加动词|动词搭配|rt51-11
5|1|Can you teach me how to _ bikes?|repair|repairing|你能教我怎么修理自行车吗？|how to 后面用原形|动词搭配|rt51-12
5|1|Call me before _ the market.|leaving|leave|离开市场前给我打电话。|before 后接动词的 ing 形式|出行顺序|rt51-13
5|1|The guide usually _ the bus to work.|takes|take|这位导游通常坐公交上班。|主语是一个人，动词变形|日常叙述|rt51-14
5|1|One of the pandas _ under a tree.|is|are|其中一只熊猫在树下。|one of 作主语指一只|位置关系|rt51-15
5|1|This seagull is as _ as that one.|big|bigger|这只海鸥和那只海鸥一样大。|as 和 as 之间用原级|相等比较|rt51-16
5|1|I could _ cakes when I was eight.|make|made|我八岁时会做蛋糕。|when 引导过去的经历|谈经历|rt51-17
5|1|My uncle _ cooking when I got home.|was|were|我到家时叔叔正在做饭。|过去正在做，一个人用 was|过去进行|rt51-18
5|1|She was _ a ball when I came in.|catching|caught|我进来时她正在接球。|was 后接现在分词|过去进行|rt51-19
5|1|The robot on the table is _.|mine|my|桌上的机器人是我的。|后面没有名词，用 mine|物主代词|rt51-0
5|1|Is the flashlight by the window _?|yours|your|窗边的手电筒是你的吗？|独立表示你的用 yours|物主代词|rt51-1
5|1|Those postcards over there are _.|ours|our|那边那些明信片是我们的。|后面没有名词，用 ours|物主代词|rt51-2
5|1|They left _ gloves at home.|their|theirs|他们把手套落在了家里。|后面还有名词，用 their|物主代词|rt51-3
5|1|I think the blue sock is _.|hers|her|我觉得蓝色袜子是她的。|hers 可以单独表示她的|物主代词|rt51-4
5|1|We only have a _ salad left.|little|few|我们只剩一点沙拉了。|不可数名词前用 a little|少量表达|rt51-5
5|1|I bought a _ bananas after school.|few|little|我放学后买了几个香蕉。|可数名词复数前用 a few|少量表达|rt51-6
5|1|There are too _ pencils here.|many|much|这里的铅笔太多了。|可数名词复数用 many|数量表达|rt51-7
5|1|How _ corn would you like?|much|many|你想要多少玉米？|不可数名词前用 much|数量表达|rt51-8
5|1|As soon as we get home, we will _ bread.|bake|baked|我们一到家就会烤面包。|主句用 will 加原形|时间从句|rt51-9
5|1|I will _ a ball if I have time.|catch|catches|有时间我就会接球。|will 后面跟原形|情态搭配|rt51-10
5|1|She asked me _ sweep the floor.|to|for|她请我扫地。|ask 加人再加 to 加动词|动词搭配|rt51-11
5|1|Can you teach me how to _ insects?|study|studying|你能教我怎么研究昆虫吗？|how to 后面用原形|动词搭配|rt51-12
5|1|Call me before _ the theater.|leaving|leave|离开剧院前给我打电话。|before 后接动词的 ing 形式|出行顺序|rt51-13
5|1|The vet usually _ the bus to work.|takes|take|这位兽医通常坐公交上班。|主语是一个人，动词变形|日常叙述|rt51-14
5|1|One of the zebras _ under a tree.|is|are|其中一匹斑马在树下。|one of 作主语指一只|位置关系|rt51-15
5|1|This submarine is as _ as that one.|big|bigger|这艘潜艇和那艘潜艇一样大。|as 和 as 之间用原级|相等比较|rt51-16
5|1|I could _ rice when I was eight.|cook|cooked|我八岁时会煮饭。|when 引导过去的经历|谈经历|rt51-17
5|1|My brother _ cooking when I got home.|was|were|我到家时哥哥正在做饭。|过去正在做，一个人用 was|过去进行|rt51-18
5|1|She was _ Chinese when I came in.|speaking|spoke|我进来时她正在说中文。|was 后接现在分词|过去进行|rt51-19
5|1|The eraser on the table is _.|mine|my|桌上的橡皮是我的。|后面没有名词，用 mine|物主代词|rt51-0
5|1|Is the glove by the window _?|yours|your|窗边的手套是你的吗？|独立表示你的用 yours|物主代词|rt51-1
5|1|Those pencils over there are _.|ours|our|那边那些铅笔是我们的。|后面没有名词，用 ours|物主代词|rt51-2
5|1|They left _ helmets at home.|their|theirs|他们把头盔落在了家里。|后面还有名词，用 their|物主代词|rt51-3
5|1|I think the blue lamp is _.|hers|her|我觉得蓝色灯是她的。|hers 可以单独表示她的|物主代词|rt51-4
5|1|We only have a _ snow left.|little|few|我们只剩一点雪了。|不可数名词前用 a little|少量表达|rt51-5
5|1|I bought a _ hamburgers after school.|few|little|我放学后买了几个汉堡。|可数名词复数前用 a few|少量表达|rt51-6
5|1|There are too _ wallets here.|many|much|这里的钱包太多了。|可数名词复数用 many|数量表达|rt51-7
5|1|How _ beef would you like?|much|many|你想要多少牛肉？|不可数名词前用 much|数量表达|rt51-8
5|1|I will _ math if I have time.|study|studies|有时间我就会学数学。|will 后面跟原形|情态搭配|rt51-10
5|1|She asked me _ do magic.|to|for|她请我变魔术。|ask 加人再加 to 加动词|动词搭配|rt51-11
5|1|Can you teach me how to _ a plan?|draw|drawing|你能教我怎么画设计图吗？|how to 后面用原形|动词搭配|rt51-12
5|1|Call me before _ the bank.|leaving|leave|离开银行前给我打电话。|before 后接动词的 ing 形式|出行顺序|rt51-13
5|1|The inventor usually _ the bus to work.|takes|take|这位发明家通常坐公交上班。|主语是一个人，动词变形|日常叙述|rt51-14
5|1|One of the frogs _ under a tree.|is|are|其中一只青蛙在树下。|one of 作主语指一只|位置关系|rt51-15
5|1|This bat is as _ as that one.|big|bigger|这只蝙蝠和那只蝙蝠一样大。|as 和 as 之间用原级|相等比较|rt51-16
5|1|I could _ the piano when I was eight.|play|played|我八岁时会弹钢琴。|when 引导过去的经历|谈经历|rt51-17
5|1|My dad _ cooking when I got home.|was|were|我到家时爸爸正在做饭。|过去正在做，一个人用 was|过去进行|rt51-18
5|1|She was _ a gift when I came in.|buying|bought|我进来时她正在买礼物。|was 后接现在分词|过去进行|rt51-19
5|1|The toy boat on the table is _.|mine|my|桌上的玩具船是我的。|后面没有名词，用 mine|物主代词|rt51-0
5|1|Is the ring by the window _?|yours|your|窗边的戒指是你的吗？|独立表示你的用 yours|物主代词|rt51-1
5|1|Those crayons over there are _.|ours|our|那边那些蜡笔是我们的。|后面没有名词，用 ours|物主代词|rt51-2
5|1|They left _ drums at home.|their|theirs|他们把鼓落在了家里。|后面还有名词，用 their|物主代词|rt51-3
5|1|I think the blue desk is _.|hers|her|我觉得蓝色书桌是她的。|hers 可以单独表示她的|物主代词|rt51-4
5|1|We only have a _ chicken left.|little|few|我们只剩一点鸡肉了。|不可数名词前用 a little|少量表达|rt51-5
5|1|I bought a _ pumpkins after school.|few|little|我放学后买了几个南瓜。|可数名词复数前用 a few|少量表达|rt51-6
5|1|There are too _ compasses here.|many|much|这里的指南针太多了。|可数名词复数用 many|数量表达|rt51-7
5|1|How _ bread would you like?|much|many|你想要多少面包？|不可数名词前用 much|数量表达|rt51-8
5|1|As soon as we get home, we will _ the birds.|feed|fed|我们一到家就会喂鸟。|主句用 will 加原形|时间从句|rt51-9
5|1|I will _ the book if I have time.|open|opens|有时间我就会打开书。|will 后面跟原形|情态搭配|rt51-10
5|1|She asked me _ make cakes.|to|for|她请我做蛋糕。|ask 加人再加 to 加动词|动词搭配|rt51-11
5|1|Can you teach me how to _ a project?|finish|finishing|你能教我怎么完成项目吗？|how to 后面用原形|动词搭配|rt51-12
5|1|Call me before _ the music hall.|leaving|leave|离开音乐厅前给我打电话。|before 后接动词的 ing 形式|出行顺序|rt51-13
5|1|The nurse usually _ the bus to work.|takes|take|这位护士通常坐公交上班。|主语是一个人，动词变形|日常叙述|rt51-14
5|1|One of the camels _ under a tree.|is|are|其中一头骆驼在树下。|one of 作主语指一只|位置关系|rt51-15
5|1|This snail is as _ as that one.|big|bigger|这只蜗牛和那只蜗牛一样大。|as 和 as 之间用原级|相等比较|rt51-16
5|1|I could _ songs when I was eight.|sing|sang|我八岁时会唱歌。|when 引导过去的经历|谈经历|rt51-17
5|1|My best friend _ cooking when I got home.|was|were|我到家时好朋友正在做饭。|过去正在做，一个人用 was|过去进行|rt51-18
5|1|She was _ a puzzle when I came in.|doing|did|我进来时她正在拼拼图。|was 后接现在分词|过去进行|rt51-19
5|1|The card on the table is _.|mine|my|桌上的卡片是我的。|后面没有名词，用 mine|物主代词|rt51-0
5|1|Is the envelope by the window _?|yours|your|窗边的信封是你的吗？|独立表示你的用 yours|物主代词|rt51-1
5|1|Those tickets over there are _.|ours|our|那边那些票是我们的。|后面没有名词，用 ours|物主代词|rt51-2
5|1|They left _ ropes at home.|their|theirs|他们把绳子落在了家里。|后面还有名词，用 their|物主代词|rt51-3
5|1|I think the blue mirror is _.|hers|her|我觉得蓝色镜子是她的。|hers 可以单独表示她的|物主代词|rt51-4
5|1|We only have a _ homework left.|little|few|我们只剩一点作业了。|不可数名词前用 a little|少量表达|rt51-5
5|1|I bought a _ lemons after school.|few|little|我放学后买了几个柠檬。|可数名词复数前用 a few|少量表达|rt51-6
5|1|There are too _ erasers here.|many|much|这里的橡皮太多了。|可数名词复数用 many|数量表达|rt51-7
5|1|How _ butter would you like?|much|many|你想要多少黄油？|不可数名词前用 much|数量表达|rt51-8
5|1|As soon as we get home, we will _ at home.|help|helped|我们一到家就会做家务。|主句用 will 加原形|时间从句|rt51-9
5|1|I will _ a picture if I have time.|draw|draws|有时间我就会画画。|will 后面跟原形|情态搭配|rt51-10
5|1|She asked me _ sing songs.|to|for|她请我唱歌。|ask 加人再加 to 加动词|动词搭配|rt51-11
5|1|Can you teach me how to _ a race?|win|winning|你能教我怎么赢得赛跑吗？|how to 后面用原形|动词搭配|rt51-12
5|1|Call me before _ the supermarket.|leaving|leave|离开超市前给我打电话。|before 后接动词的 ing 形式|出行顺序|rt51-13
5|1|The worker usually _ the bus to work.|takes|take|这位工人通常坐公交上班。|主语是一个人，动词变形|日常叙述|rt51-14
5|1|One of the chicks _ under a tree.|is|are|其中一只小鸡在树下。|one of 作主语指一只|位置关系|rt51-15
5|1|This ladybug is as _ as that one.|big|bigger|这只瓢虫和那只瓢虫一样大。|as 和 as 之间用原级|相等比较|rt51-16
5|1|I could _ tennis when I was eight.|play|played|我八岁时会打网球。|when 引导过去的经历|谈经历|rt51-17
5|1|My mom _ cooking when I got home.|was|were|我到家时妈妈正在做饭。|过去正在做，一个人用 was|过去进行|rt51-18
5|1|She was _ a game when I came in.|playing|played|我进来时她正在玩游戏。|was 后接现在分词|过去进行|rt51-19
5|1|The notebook on the table is _.|mine|my|桌上的笔记本是我的。|后面没有名词，用 mine|物主代词|rt51-0
5|1|Is the raincoat by the window _?|yours|your|窗边的雨衣是你的吗？|独立表示你的用 yours|物主代词|rt51-1
5|1|Those pencil cases over there are _.|ours|our|那边那些铅笔盒是我们的。|后面没有名词，用 ours|物主代词|rt51-2
5|1|They left _ backpacks at home.|their|theirs|他们把背包落在了家里。|后面还有名词，用 their|物主代词|rt51-3
5|1|I think the blue cap is _.|hers|her|我觉得蓝色鸭舌帽是她的。|hers 可以单独表示她的|物主代词|rt51-4
5|1|We only have a _ cheese left.|little|few|我们只剩一点奶酪了。|不可数名词前用 a little|少量表达|rt51-5
5|1|I bought a _ melons after school.|few|little|我放学后买了几个甜瓜。|可数名词复数前用 a few|少量表达|rt51-6
5|1|There are too _ stickers here.|many|much|这里的贴纸太多了。|可数名词复数用 many|数量表达|rt51-7
5|1|How _ juice would you like?|much|many|你想要多少果汁？|不可数名词前用 much|数量表达|rt51-8
5|1|As soon as we get home, we will _ lunch.|make|made|我们一到家就会做午饭。|主句用 will 加原形|时间从句|rt51-9
5|1|She asked me _ water the plants.|to|for|她请我给植物浇水。|ask 加人再加 to 加动词|动词搭配|rt51-11
5|1|Can you teach me how to _ a video?|make|making|你能教我怎么制作视频吗？|how to 后面用原形|动词搭配|rt51-12
5|1|Call me before _ the school.|leaving|leave|离开学校前给我打电话。|before 后接动词的 ing 形式|出行顺序|rt51-13
5|1|The pianist usually _ the bus to work.|takes|take|这位钢琴家通常坐公交上班。|主语是一个人，动词变形|日常叙述|rt51-14
5|1|One of the birds _ under a tree.|is|are|其中一只鸟在树下。|one of 作主语指一只|位置关系|rt51-15
5|1|This lighthouse is as _ as that one.|big|bigger|这座灯塔和那座灯塔一样大。|as 和 as 之间用原级|相等比较|rt51-16
5|1|I could _ a kite when I was eight.|fly|flew|我八岁时会放风筝。|when 引导过去的经历|谈经历|rt51-17
5|1|My cousin _ cooking when I got home.|was|were|我到家时表弟正在做饭。|过去正在做，一个人用 was|过去进行|rt51-18
5|1|She was _ the board when I came in.|cleaning|cleaned|我进来时她正在擦黑板。|was 后接现在分词|过去进行|rt51-19
5|1|The map on the table is _.|mine|my|桌上的地图是我的。|后面没有名词，用 mine|物主代词|rt51-0
5|1|Is the camera by the window _?|yours|your|窗边的相机是你的吗？|独立表示你的用 yours|物主代词|rt51-1
5|1|Those notebooks over there are _.|ours|our|那边那些笔记本是我们的。|后面没有名词，用 ours|物主代词|rt51-2
5|1|They left _ kites at home.|their|theirs|他们把风筝落在了家里。|后面还有名词，用 their|物主代词|rt51-3
5|1|I think the blue clock is _.|hers|her|我觉得蓝色钟是她的。|hers 可以单独表示她的|物主代词|rt51-4
5|1|We only have a _ meat left.|little|few|我们只剩一点肉了。|不可数名词前用 a little|少量表达|rt51-5
5|1|I bought a _ carrots after school.|few|little|我放学后买了几个胡萝卜。|可数名词复数前用 a few|少量表达|rt51-6
5|1|There are too _ helmets here.|many|much|这里的头盔太多了。|可数名词复数用 many|数量表达|rt51-7
5|1|How _ cheese would you like?|much|many|你想要多少奶酪？|不可数名词前用 much|数量表达|rt51-8
5|1|As soon as we get home, we will _ the table.|set|sets|我们一到家就会摆餐具。|主句用 will 加原形|时间从句|rt51-9
5|1|I will _ a gift if I have time.|buy|buys|有时间我就会买礼物。|will 后面跟原形|情态搭配|rt51-10
5|1|She asked me _ set the table.|to|for|她请我摆餐具。|ask 加人再加 to 加动词|动词搭配|rt51-11
5|1|Can you teach me how to _ rainwater?|collect|collecting|你能教我怎么收集雨水吗？|how to 后面用原形|动词搭配|rt51-12
5|1|Call me before _ the park.|leaving|leave|离开公园前给我打电话。|before 后接动词的 ing 形式|出行顺序|rt51-13
5|1|The coach usually _ the bus to work.|takes|take|这位教练通常坐公交上班。|主语是一个人，动词变形|日常叙述|rt51-14
5|1|One of the hamsters _ under a tree.|is|are|其中一只仓鼠在树下。|one of 作主语指一只|位置关系|rt51-15
5|1|This lizard is as _ as that one.|big|bigger|这只蜥蜴和那只蜥蜴一样大。|as 和 as 之间用原级|相等比较|rt51-16
5|1|I could _ cats when I was eight.|draw|drew|我八岁时会画猫。|when 引导过去的经历|谈经历|rt51-17
5|1|My classmate _ cooking when I got home.|was|were|我到家时同学正在做饭。|过去正在做，一个人用 was|过去进行|rt51-18
5|1|She was _ the question when I came in.|answering|answered|我进来时她正在回答问题。|was 后接现在分词|过去进行|rt51-19
5|1|The book on the table is _.|mine|my|桌上的书是我的。|后面没有名词，用 mine|物主代词|rt51-0
5|1|Is the compass by the window _?|yours|your|窗边的指南针是你的吗？|独立表示你的用 yours|物主代词|rt51-1
5|1|Those stickers over there are _.|ours|our|那边那些贴纸是我们的。|后面没有名词，用 ours|物主代词|rt51-2
5|1|They left _ toy cars at home.|their|theirs|他们把玩具车落在了家里。|后面还有名词，用 their|物主代词|rt51-3
5|1|I think the blue glove is _.|hers|her|我觉得蓝色手套是她的。|hers 可以单独表示她的|物主代词|rt51-4
5|1|We only have a _ oil left.|little|few|我们只剩一点油了。|不可数名词前用 a little|少量表达|rt51-5
5|1|I bought a _ pizzas after school.|few|little|我放学后买了几个披萨。|可数名词复数前用 a few|少量表达|rt51-6
5|1|There are too _ notebooks here.|many|much|这里的笔记本太多了。|可数名词复数用 many|数量表达|rt51-7
5|1|How _ hot chocolate would you like?|much|many|你想要多少热巧克力？|不可数名词前用 much|数量表达|rt51-8
5|1|As soon as we get home, we will _ dinner.|cook|cooked|我们一到家就会做晚饭。|主句用 will 加原形|时间从句|rt51-9
5|1|I will _ a model if I have time.|make|makes|有时间我就会做模型。|will 后面跟原形|情态搭配|rt51-10
5|1|She asked me _ play the drums.|to|for|她请我打鼓。|ask 加人再加 to 加动词|动词搭配|rt51-11
5|1|Can you teach me how to _ a group?|lead|leading|你能教我怎么带领小组吗？|how to 后面用原形|动词搭配|rt51-12
5|1|Call me before _ the art gallery.|leaving|leave|离开美术馆前给我打电话。|before 后接动词的 ing 形式|出行顺序|rt51-13
5|1|The runner usually _ the bus to work.|takes|take|这位跑步选手通常坐公交上班。|主语是一个人，动词变形|日常叙述|rt51-14
5|1|One of the goats _ under a tree.|is|are|其中一只山羊在树下。|one of 作主语指一只|位置关系|rt51-15
5|1|This island is as _ as that one.|big|bigger|这座岛和那座岛一样大。|as 和 as 之间用原级|相等比较|rt51-16
5|1|I could _ English when I was eight.|speak|spoke|我八岁时会说英语。|when 引导过去的经历|谈经历|rt51-17
5|1|My friend _ cooking when I got home.|was|were|我到家时朋友正在做饭。|过去正在做，一个人用 was|过去进行|rt51-18
5|1|She was _ a joke when I came in.|telling|told|我进来时她正在讲笑话。|was 后接现在分词|过去进行|rt51-19
5|1|The balloon on the table is _.|mine|my|桌上的气球是我的。|后面没有名词，用 mine|物主代词|rt51-0
5|1|Is the flag by the window _?|yours|your|窗边的旗帜是你的吗？|独立表示你的用 yours|物主代词|rt51-1
5|1|Those erasers over there are _.|ours|our|那边那些橡皮是我们的。|后面没有名词，用 ours|物主代词|rt51-2
5|1|They left _ tops at home.|their|theirs|他们把陀螺落在了家里。|后面还有名词，用 their|物主代词|rt51-3
5|1|I think the blue table is _.|hers|her|我觉得蓝色桌子是她的。|hers 可以单独表示她的|物主代词|rt51-4
5|1|We only have a _ ice cream left.|little|few|我们只剩一点冰淇淋了。|不可数名词前用 a little|少量表达|rt51-5
5|1|I bought a _ mushrooms after school.|few|little|我放学后买了几个蘑菇。|可数名词复数前用 a few|少量表达|rt51-6
5|1|There are too _ maps here.|many|much|这里的地图太多了。|可数名词复数用 many|数量表达|rt51-7
5|1|How _ ice cream would you like?|much|many|你想要多少冰淇淋？|不可数名词前用 much|数量表达|rt51-8
5|1|As soon as we get home, we will _ the floor.|sweep|swept|我们一到家就会扫地。|主句用 will 加原形|时间从句|rt51-9
5|1|I will _ the question if I have time.|answer|answers|有时间我就会回答问题。|will 后面跟原形|情态搭配|rt51-10
5|1|She asked me _ tell stories.|to|for|她请我讲故事。|ask 加人再加 to 加动词|动词搭配|rt51-11
5|1|Can you teach me how to _ energy?|save|saving|你能教我怎么节约能源吗？|how to 后面用原形|动词搭配|rt51-12
5|1|Call me before _ the aquarium.|leaving|leave|离开水族馆前给我打电话。|before 后接动词的 ing 形式|出行顺序|rt51-13
5|1|The pilot usually _ the bus to work.|takes|take|这位飞行员通常坐公交上班。|主语是一个人，动词变形|日常叙述|rt51-14
5|1|One of the owls _ under a tree.|is|are|其中一只猫头鹰在树下。|one of 作主语指一只|位置关系|rt51-15
5|1|This ant is as _ as that one.|big|bigger|这只蚂蚁和那只蚂蚁一样大。|as 和 as 之间用原级|相等比较|rt51-16
5|1|I could _ stories when I was eight.|tell|told|我八岁时会讲故事。|when 引导过去的经历|谈经历|rt51-17
5|1|My little brother _ cooking when I got home.|was|were|我到家时弟弟正在做饭。|过去正在做，一个人用 was|过去进行|rt51-18
5|1|She was _ a letter when I came in.|writing|wrote|我进来时她正在写信。|was 后接现在分词|过去进行|rt51-19
5|1|The stamp on the table is _.|mine|my|桌上的邮票是我的。|后面没有名词，用 mine|物主代词|rt51-0
5|1|Is the watch by the window _?|yours|your|窗边的手表是你的吗？|独立表示你的用 yours|物主代词|rt51-1
5|1|Those projects over there are _.|ours|our|那边那些项目是我们的。|后面没有名词，用 ours|物主代词|rt51-2
5|1|They left _ envelopes at home.|their|theirs|他们把信封落在了家里。|后面还有名词，用 their|物主代词|rt51-3
5|1|I think the blue sofa is _.|hers|her|我觉得蓝色沙发是她的。|hers 可以单独表示她的|物主代词|rt51-4
5|1|We only have a _ milk left.|little|few|我们只剩一点牛奶了。|不可数名词前用 a little|少量表达|rt51-5
5|1|I bought a _ apples after school.|few|little|我放学后买了几个苹果。|可数名词复数前用 a few|少量表达|rt51-6
5|1|There are too _ flags here.|many|much|这里的旗帜太多了。|可数名词复数用 many|数量表达|rt51-7
5|1|How _ soup would you like?|much|many|你想要多少汤？|不可数名词前用 much|数量表达|rt51-8
5|1|I will _ a game if I have time.|play|plays|有时间我就会玩游戏。|will 后面跟原形|情态搭配|rt51-10
5|1|She asked me _ fold the clothes.|to|for|她请我叠衣服。|ask 加人再加 to 加动词|动词搭配|rt51-11
5|1|Can you teach me how to _ a pilot?|interview|interviewing|你能教我怎么采访飞行员吗？|how to 后面用原形|动词搭配|rt51-12
5|1|Call me before _ the library.|leaving|leave|离开图书馆前给我打电话。|before 后接动词的 ing 形式|出行顺序|rt51-13
5|1|The cook usually _ the bus to work.|takes|take|这位厨师通常坐公交上班。|主语是一个人，动词变形|日常叙述|rt51-14
5|1|One of the otters _ under a tree.|is|are|其中一只水獭在树下。|one of 作主语指一只|位置关系|rt51-15
5|1|This bee is as _ as that one.|big|bigger|这只蜜蜂和那只蜜蜂一样大。|as 和 as 之间用原级|相等比较|rt51-16
5|1|I could _ a bike when I was eight.|ride|rode|我八岁时会骑自行车。|when 引导过去的经历|谈经历|rt51-17
5|1|My teacher _ cooking when I got home.|was|were|我到家时老师正在做饭。|过去正在做，一个人用 was|过去进行|rt51-18
5|1|She was _ a tree when I came in.|climbing|climbed|我进来时她正在爬树。|was 后接现在分词|过去进行|rt51-19
5|1|The toy car on the table is _.|mine|my|桌上的玩具车是我的。|后面没有名词，用 mine|物主代词|rt51-0
5|1|Is the button by the window _?|yours|your|窗边的纽扣是你的吗？|独立表示你的用 yours|物主代词|rt51-1
5|1|Those books over there are _.|ours|our|那边那些书是我们的。|后面没有名词，用 ours|物主代词|rt51-2
5|1|They left _ balloons at home.|their|theirs|他们把气球落在了家里。|后面还有名词，用 their|物主代词|rt51-3
5|1|I think the blue piano is _.|hers|her|我觉得蓝色钢琴是她的。|hers 可以单独表示她的|物主代词|rt51-4
5|1|We only have a _ money left.|little|few|我们只剩一点钱了。|不可数名词前用 a little|少量表达|rt51-5
5|1|I bought a _ grapes after school.|few|little|我放学后买了几个葡萄。|可数名词复数前用 a few|少量表达|rt51-6
5|1|There are too _ gloves here.|many|much|这里的手套太多了。|可数名词复数用 many|数量表达|rt51-7
5|1|How _ orange juice would you like?|much|many|你想要多少橙汁？|不可数名词前用 much|数量表达|rt51-8
5|1|I will _ a boat if I have time.|paint|paints|有时间我就会给小船刷漆。|will 后面跟原形|情态搭配|rt51-10
5|1|She asked me _ wash the car.|to|for|她请我洗车。|ask 加人再加 to 加动词|动词搭配|rt51-11
5|1|Can you teach me how to _ a game?|invent|inventing|你能教我怎么发明游戏吗？|how to 后面用原形|动词搭配|rt51-12
5|1|Call me before _ the train station.|leaving|leave|离开火车站前给我打电话。|before 后接动词的 ing 形式|出行顺序|rt51-13
5|1|The actor usually _ the bus to work.|takes|take|这位演员通常坐公交上班。|主语是一个人，动词变形|日常叙述|rt51-14
5|1|One of the lions _ under a tree.|is|are|其中一头狮子在树下。|one of 作主语指一只|位置关系|rt51-15
5|1|This grasshopper is as _ as that one.|big|bigger|这只蚱蜢和那只蚱蜢一样大。|as 和 as 之间用原级|相等比较|rt51-16
5|1|I could _ chess when I was eight.|play|played|我八岁时会下国际象棋。|when 引导过去的经历|谈经历|rt51-17
5|1|My aunt _ cooking when I got home.|was|were|我到家时阿姨正在做饭。|过去正在做，一个人用 was|过去进行|rt51-18
5|1|She was _ a friend when I came in.|helping|helped|我进来时她正在帮助朋友。|was 后接现在分词|过去进行|rt51-19
5|1|The top on the table is _.|mine|my|桌上的陀螺是我的。|后面没有名词，用 mine|物主代词|rt51-0
5|1|Is the notebook by the window _?|yours|your|窗边的笔记本是你的吗？|独立表示你的用 yours|物主代词|rt51-1
5|1|Those maps over there are _.|ours|our|那边那些地图是我们的。|后面没有名词，用 ours|物主代词|rt51-2
5|1|They left _ dolls at home.|their|theirs|他们把玩偶落在了家里。|后面还有名词，用 their|物主代词|rt51-3
5|1|I think the blue window is _.|hers|her|我觉得蓝色窗是她的。|hers 可以单独表示她的|物主代词|rt51-4
5|1|We only have a _ grass left.|little|few|我们只剩一点草了。|不可数名词前用 a little|少量表达|rt51-5
5|1|I bought a _ pineapples after school.|few|little|我放学后买了几个菠萝。|可数名词复数前用 a few|少量表达|rt51-6
5|1|There are too _ whistles here.|many|much|这里的哨子太多了。|可数名词复数用 many|数量表达|rt51-7
5|1|How _ salad would you like?|much|many|你想要多少沙拉？|不可数名词前用 much|数量表达|rt51-8
5|1|I will _ a map if I have time.|draw|draws|有时间我就会画地图。|will 后面跟原形|情态搭配|rt51-10
5|1|She asked me _ cook dinner.|to|for|她请我做晚饭。|ask 加人再加 to 加动词|动词搭配|rt51-11
5|1|Can you teach me how to _ birds?|watch|watching|你能教我怎么观察鸟类吗？|how to 后面用原形|动词搭配|rt51-12
5|1|Call me before _ the science museum.|leaving|leave|离开科技馆前给我打电话。|before 后接动词的 ing 形式|出行顺序|rt51-13
5|1|The player usually _ the bus to work.|takes|take|这位选手通常坐公交上班。|主语是一个人，动词变形|日常叙述|rt51-14
5|1|One of the wolves _ under a tree.|is|are|其中一匹狼在树下。|one of 作主语指一只|位置关系|rt51-15
5|1|This octopus is as _ as that one.|big|bigger|这只章鱼和那只章鱼一样大。|as 和 as 之间用原级|相等比较|rt51-16
5|1|I could _ the drums when I was eight.|play|played|我八岁时会打鼓。|when 引导过去的经历|谈经历|rt51-17
5|1|My grandpa _ cooking when I got home.|was|were|我到家时爷爷正在做饭。|过去正在做，一个人用 was|过去进行|rt51-18
5|1|She was _ a movie when I came in.|watching|watched|我进来时她正在看电影。|was 后接现在分词|过去进行|rt51-19
5|1|The block on the table is _.|mine|my|桌上的积木是我的。|后面没有名词，用 mine|物主代词|rt51-0
5|1|Is the backpack by the window _?|yours|your|窗边的背包是你的吗？|独立表示你的用 yours|物主代词|rt51-1
5|1|Those brushes over there are _.|ours|our|那边那些画笔是我们的。|后面没有名词，用 ours|物主代词|rt51-2
5|1|They left _ blocks at home.|their|theirs|他们把积木落在了家里。|后面还有名词，用 their|物主代词|rt51-3
5|1|I think the blue dress is _.|hers|her|我觉得蓝色连衣裙是她的。|hers 可以单独表示她的|物主代词|rt51-4
5|1|We only have a _ ice left.|little|few|我们只剩一点冰了。|不可数名词前用 a little|少量表达|rt51-5
5|1|I bought a _ pies after school.|few|little|我放学后买了几个馅饼。|可数名词复数前用 a few|少量表达|rt51-6
5|1|There are too _ rulers here.|many|much|这里的尺子太多了。|可数名词复数用 many|数量表达|rt51-7
5|1|How _ pork would you like?|much|many|你想要多少猪肉？|不可数名词前用 much|数量表达|rt51-8
5|1|I will _ a friend if I have time.|help|helps|有时间我就会帮助朋友。|will 后面跟原形|情态搭配|rt51-10
5|1|She asked me _ bake bread.|to|for|她请我烤面包。|ask 加人再加 to 加动词|动词搭配|rt51-11
5|1|Can you teach me how to _ a robot?|design|designing|你能教我怎么设计机器人吗？|how to 后面用原形|动词搭配|rt51-12
5|1|Call me before _ the swimming pool.|leaving|leave|离开游泳池前给我打电话。|before 后接动词的 ing 形式|出行顺序|rt51-13
5|1|The doctor usually _ the bus to work.|takes|take|这位医生通常坐公交上班。|主语是一个人，动词变形|日常叙述|rt51-14
5|1|One of the pigs _ under a tree.|is|are|其中一头猪在树下。|one of 作主语指一只|位置关系|rt51-15
5|1|This dragonfly is as _ as that one.|big|bigger|这只蜻蜓和那只蜻蜓一样大。|as 和 as 之间用原级|相等比较|rt51-16
5|1|I could _ magic when I was eight.|do|did|我八岁时会变魔术。|when 引导过去的经历|谈经历|rt51-17
5|1|My sister _ cooking when I got home.|was|were|我到家时姐姐正在做饭。|过去正在做，一个人用 was|过去进行|rt51-18
5|1|She was _ photos when I came in.|taking|took|我进来时她正在拍照。|was 后接现在分词|过去进行|rt51-19
5|1|The sticker on the table is _.|mine|my|桌上的贴纸是我的。|后面没有名词，用 mine|物主代词|rt51-0
5|1|Is the bell by the window _?|yours|your|窗边的铃铛是你的吗？|独立表示你的用 yours|物主代词|rt51-1
5|2|This is the _ frog of the three.|smallest|smaller|这是三只青蛙中最小的。|of the three 表示三者中|最高级|rt52-0
5|2|Which is the _ lamp in this group?|oldest|older|这组中哪盏灯最旧？|一组之中最旧的一件|最高级|rt52-1
5|2|She is the _ sailor on our team.|youngest|younger|她是队里最年轻的水手。|最年轻用 youngest|最高级|rt52-2
5|2|Is this the _ train station in town?|largest|larger|这是镇上最大的火车站吗？|全城中比较，选最高级|最高级|rt52-3
5|2|This is the _ useful guidebook of all.|most|more|这是所有指南中最有用的。|多个之中比较用 most|最高级|rt52-4
5|2|My grandpa, with two friends, _ here.|is|are|我的爷爷和两位朋友在这里。|with 后的人不改变主语|主谓关系|rt52-5
5|2|Each of the pearls _ a number.|has|have|每颗珍珠都有一个编号。|each 作主语表示每一个|主谓关系|rt52-6
5|2|Neither of these brushes _ mine.|is|be|这两支画笔都不是我的。|these 修饰复数名词|主谓关系|rt52-7
5|2|Most of the salt _ gone.|is|are|大部分盐都没了。|some 后面是不可数名词|主谓关系|rt52-8
5|2|All the cakes in the basket _ fresh.|are|is|篮子里的蛋糕都很新鲜。|all 后面是可数名词复数|主谓关系|rt52-9
5|2|After _ the question, I went outside.|answering|answer|我回答问题后就出去了。|after 后动词用 ing 形式|动作顺序|rt52-10
5|2|We made a plan before _ for trees.|caring|care|我们在养护树木之前做了计划。|before 后接动词的 ing 形式|动作顺序|rt52-11
5|2|Our class decided _ grow flowers.|to|for|我们班决定种花。|决定做某事用 decide to|不定式|rt52-12
5|2|He hopes to _ a movie this week.|watch|watches|他希望本周看电影。|hope 后接 to 加原形|不定式|rt52-13
5|2|Why do they keep _ the birds?|feeding|feed|他们为什么一直喂鸟？|keep 后面用 ing 形式|动词搭配|rt52-14
5|2|Is science different _ what you expected?|from|of|科学和你预想的不一样吗？|different from 与…不同|介词搭配|rt52-15
5|2|She wrote a letter _ the driver.|to|of|她给这位司机写了封信。|写给某人，接 to|介词搭配|rt52-16
5|2|I was too tired _ play the piano.|to|for|我太累了，没法弹钢琴。|too 后面的结果用 to 引出|不定式|rt52-17
5|2|Did they really _ a lion last year?|draw|drew|他们去年真的画狮子了吗？|did 后面用动词原形|过去问句|rt52-18
5|2|Are you planning _ write stories?|to|of|你计划写故事吗？|plan 后接 to 加原形|将来计划|rt52-19
5|2|This is the _ parrot of the three.|smallest|smaller|这是三只鹦鹉中最小的。|of the three 表示三者中|最高级|rt52-0
5|2|Which is the _ toy car in this group?|oldest|older|这组中哪辆玩具车最旧？|一组之中最旧的一件|最高级|rt52-1
5|2|She is the _ photographer on our team.|youngest|younger|她是队里最年轻的摄影师。|最年轻用 youngest|最高级|rt52-2
5|2|Is this the _ supermarket in town?|largest|larger|这是镇上最大的超市吗？|全城中比较，选最高级|最高级|rt52-3
5|2|This is the _ useful stopwatch of all.|most|more|这是所有秒表中最有用的。|多个之中比较用 most|最高级|rt52-4
5|2|My brother, with two friends, _ here.|is|are|我的哥哥和两位朋友在这里。|with 后的人不改变主语|主谓关系|rt52-5
5|2|Each of the shells _ a number.|has|have|每枚贝壳都有一个编号。|each 作主语表示每一个|主谓关系|rt52-6
5|2|Neither of these bottles _ mine.|is|be|这两个瓶子都不是我的。|these 修饰复数名词|主谓关系|rt52-7
5|2|Most of the ice _ gone.|is|are|大部分冰都没了。|some 后面是不可数名词|主谓关系|rt52-8
5|2|All the pears in the basket _ fresh.|are|is|篮子里的梨都很新鲜。|all 后面是可数名词复数|主谓关系|rt52-9
5|2|After _ a picture, I went outside.|drawing|draw|我画画后就出去了。|after 后动词用 ing 形式|动作顺序|rt52-10
5|2|We made a plan before _ a speech.|giving|give|我们在发表演讲之前做了计划。|before 后接动词的 ing 形式|动作顺序|rt52-11
5|2|Our class decided _ use less paper.|to|for|我们班决定少用纸。|决定做某事用 decide to|不定式|rt52-12
5|2|He hopes to _ a boat this week.|paint|paints|他希望本周给小船刷漆。|hope 后接 to 加原形|不定式|rt52-13
5|2|Why do they keep _ English?|speaking|speak|他们为什么一直说英语？|keep 后面用 ing 形式|动词搭配|rt52-14
5|2|Is geography different _ what you expected?|from|of|地理和你预想的不一样吗？|different from 与…不同|介词搭配|rt52-15
5|2|She wrote a letter _ the vet.|to|of|她给这位兽医写了封信。|写给某人，接 to|介词搭配|rt52-16
5|2|I was too tired _ play chess.|to|for|我太累了，没法下国际象棋。|too 后面的结果用 to 引出|不定式|rt52-17
5|2|Did they really _ a drone last year?|fly|flew|他们去年真的操控无人机了吗？|did 后面用动词原形|过去问句|rt52-18
5|2|Are you planning _ speak English?|to|of|你计划说英语吗？|plan 后接 to 加原形|将来计划|rt52-19
5|2|This is the _ panda of the three.|smallest|smaller|这是三只熊猫中最小的。|of the three 表示三者中|最高级|rt52-0
5|2|Which is the _ ball in this group?|oldest|older|这组中哪个球最旧？|一组之中最旧的一件|最高级|rt52-1
5|2|She is the _ runner on our team.|youngest|younger|她是队里最年轻的跑步选手。|最年轻用 youngest|最高级|rt52-2
5|2|Is this the _ hospital in town?|largest|larger|这是镇上最大的医院吗？|全城中比较，选最高级|最高级|rt52-3
5|2|This is the _ useful painting of all.|most|more|这是所有油画中最有用的。|多个之中比较用 most|最高级|rt52-4
5|2|My best friend, with two friends, _ here.|is|are|我的好朋友和两位朋友在这里。|with 后的人不改变主语|主谓关系|rt52-5
5|2|Each of the ants _ a number.|has|have|每只蚂蚁都有一个编号。|each 作主语表示每一个|主谓关系|rt52-6
5|2|Neither of these stamps _ mine.|is|be|这两枚邮票都不是我的。|these 修饰复数名词|主谓关系|rt52-7
5|2|Most of the grass _ gone.|is|are|大部分草都没了。|some 后面是不可数名词|主谓关系|rt52-8
5|2|All the melons in the basket _ fresh.|are|is|篮子里的甜瓜都很新鲜。|all 后面是可数名词复数|主谓关系|rt52-9
5|2|After _ a puzzle, I went outside.|doing|do|我拼拼图后就出去了。|after 后动词用 ing 形式|动作顺序|rt52-10
5|2|We made a plan before _ water.|saving|save|我们在节约用水之前做了计划。|before 后接动词的 ing 形式|动作顺序|rt52-11
5|2|Our class decided _ lead a group.|to|for|我们班决定带领小组。|决定做某事用 decide to|不定式|rt52-12
5|2|He hopes to _ a joke this week.|tell|tells|他希望本周讲笑话。|hope 后接 to 加原形|不定式|rt52-13
5|2|Why do they keep _ lunch?|making|make|他们为什么一直做午饭？|keep 后面用 ing 形式|动词搭配|rt52-14
5|2|Is badminton different _ what you expected?|from|of|羽毛球和你预想的不一样吗？|different from 与…不同|介词搭配|rt52-15
5|2|She wrote a letter _ the musician.|to|of|她给这位音乐家写了封信。|写给某人，接 to|介词搭配|rt52-16
5|2|I was too tired _ play tennis.|to|for|我太累了，没法打网球。|too 后面的结果用 to 引出|不定式|rt52-17
5|2|Did they really _ in a tent last year?|sleep|slept|他们去年真的在帐篷里过夜了吗？|did 后面用动词原形|过去问句|rt52-18
5|2|Are you planning _ make a card?|to|of|你计划做贺卡吗？|plan 后接 to 加原形|将来计划|rt52-19
5|2|This is the _ duck of the three.|smallest|smaller|这是三只鸭子中最小的。|of the three 表示三者中|最高级|rt52-0
5|2|Which is the _ shelf in this group?|oldest|older|这组中哪个架子最旧？|一组之中最旧的一件|最高级|rt52-1
5|2|She is the _ musician on our team.|youngest|younger|她是队里最年轻的音乐家。|最年轻用 youngest|最高级|rt52-2
5|2|Is this the _ shop in town?|largest|larger|这是镇上最大的商店吗？|全城中比较，选最高级|最高级|rt52-3
5|2|This is the _ useful newspaper of all.|most|more|这是所有报纸中最有用的。|多个之中比较用 most|最高级|rt52-4
5|2|My grandma, with two friends, _ here.|is|are|我的奶奶和两位朋友在这里。|with 后的人不改变主语|主谓关系|rt52-5
5|2|Each of the beetles _ a number.|has|have|每只甲虫都有一个编号。|each 作主语表示每一个|主谓关系|rt52-6
5|2|Neither of these keys _ mine.|is|be|这两把钥匙都不是我的。|these 修饰复数名词|主谓关系|rt52-7
5|2|Most of the rain _ gone.|is|are|大部分雨都没了。|some 后面是不可数名词|主谓关系|rt52-8
5|2|All the grapes in the basket _ fresh.|are|is|篮子里的葡萄都很新鲜。|all 后面是可数名词复数|主谓关系|rt52-9
5|2|After _ the car, I went outside.|washing|wash|我洗车后就出去了。|after 后动词用 ing 形式|动作顺序|rt52-10
5|2|We made a plan before _ a problem.|solving|solve|我们在解决问题之前做了计划。|before 后接动词的 ing 形式|动作顺序|rt52-11
5|2|Our class decided _ clean the beach.|to|for|我们班决定清理海滩。|决定做某事用 decide to|不定式|rt52-12
5|2|He hopes to _ outside this week.|play|plays|他希望本周在外面玩。|hope 后接 to 加原形|不定式|rt52-13
5|2|Why do they keep _ the clothes?|folding|fold|他们为什么一直叠衣服？|keep 后面用 ing 形式|动词搭配|rt52-14
5|2|Is music different _ what you expected?|from|of|音乐和你预想的不一样吗？|different from 与…不同|介词搭配|rt52-15
5|2|She wrote a letter _ the dancer.|to|of|她给这位舞者写了封信。|写给某人，接 to|介词搭配|rt52-16
5|2|I was too tired _ make cakes.|to|for|我太累了，没法做蛋糕。|too 后面的结果用 to 引出|不定式|rt52-17
5|2|Did they really _ a bridge last year?|cross|crossed|他们去年真的过桥了吗？|did 后面用动词原形|过去问句|rt52-18
5|2|Are you planning _ clean the board?|to|of|你计划擦黑板吗？|plan 后接 to 加原形|将来计划|rt52-19
5|2|This is the _ zebra of the three.|smallest|smaller|这是三匹斑马中最小的。|of the three 表示三者中|最高级|rt52-0
5|2|Which is the _ desk in this group?|oldest|older|这组中哪张书桌最旧？|一组之中最旧的一件|最高级|rt52-1
5|2|She is the _ firefighter on our team.|youngest|younger|她是队里最年轻的消防员。|最年轻用 youngest|最高级|rt52-2
5|2|Is this the _ restaurant in town?|largest|larger|这是镇上最大的餐馆吗？|全城中比较，选最高级|最高级|rt52-3
5|2|This is the _ useful raincoat of all.|most|more|这是所有雨衣中最有用的。|多个之中比较用 most|最高级|rt52-4
5|2|My cousin, with two friends, _ here.|is|are|我的表弟和两位朋友在这里。|with 后的人不改变主语|主谓关系|rt52-5
5|2|Each of the swans _ a number.|has|have|每只天鹅都有一个编号。|each 作主语表示每一个|主谓关系|rt52-6
5|2|Neither of these buttons _ mine.|is|be|这两颗纽扣都不是我的。|these 修饰复数名词|主谓关系|rt52-7
5|2|Most of the water _ gone.|is|are|大部分水都没了。|some 后面是不可数名词|主谓关系|rt52-8
5|2|All the lemons in the basket _ fresh.|are|is|篮子里的柠檬都很新鲜。|all 后面是可数名词复数|主谓关系|rt52-9
5|2|After _ Chinese, I went outside.|speaking|speak|我说中文后就出去了。|after 后动词用 ing 形式|动作顺序|rt52-10
5|2|We made a plan before _ books.|sharing|share|我们在分享书籍之前做了计划。|before 后接动词的 ing 形式|动作顺序|rt52-11
5|2|Our class decided _ repair bikes.|to|for|我们班决定修理自行车。|决定做某事用 decide to|不定式|rt52-12
5|2|He hopes to _ a kite this week.|make|makes|他希望本周做风筝。|hope 后接 to 加原形|不定式|rt52-13
5|2|Why do they keep _ soccer?|playing|play|他们为什么一直踢足球？|keep 后面用 ing 形式|动词搭配|rt52-14
5|2|Is chess different _ what you expected?|from|of|国际象棋和你预想的不一样吗？|different from 与…不同|介词搭配|rt52-15
5|2|She wrote a letter _ the worker.|to|of|她给这位工人写了封信。|写给某人，接 to|介词搭配|rt52-16
5|2|I was too tired _ play a game.|to|for|我太累了，没法玩游戏。|too 后面的结果用 to 引出|不定式|rt52-17
5|2|Did they really _ a prize last year?|win|won|他们去年真的获奖了吗？|did 后面用动词原形|过去问句|rt52-18
5|2|Are you planning _ tell stories?|to|of|你计划讲故事吗？|plan 后接 to 加原形|将来计划|rt52-19
5|2|This is the _ cat of the three.|smallest|smaller|这是三只猫中最小的。|of the three 表示三者中|最高级|rt52-0
5|2|Which is the _ basket in this group?|oldest|older|这组中哪个篮子最旧？|一组之中最旧的一件|最高级|rt52-1
5|2|She is the _ coach on our team.|youngest|younger|她是队里最年轻的教练。|最年轻用 youngest|最高级|rt52-2
5|2|Is this the _ aquarium in town?|largest|larger|这是镇上最大的水族馆吗？|全城中比较，选最高级|最高级|rt52-3
5|2|This is the _ useful whistle of all.|most|more|这是所有哨子中最有用的。|多个之中比较用 most|最高级|rt52-4
5|2|My teacher, with two friends, _ here.|is|are|我的老师和两位朋友在这里。|with 后的人不改变主语|主谓关系|rt52-5
5|2|Each of the boats _ a number.|has|have|每艘小船都有一个编号。|each 作主语表示每一个|主谓关系|rt52-6
5|2|Neither of these erasers _ mine.|is|be|这两块橡皮都不是我的。|these 修饰复数名词|主谓关系|rt52-7
5|2|Most of the wood _ gone.|is|are|大部分木材都没了。|some 后面是不可数名词|主谓关系|rt52-8
5|2|All the eggs in the basket _ fresh.|are|is|篮子里的鸡蛋都很新鲜。|all 后面是可数名词复数|主谓关系|rt52-9
5|2|After _ a letter, I went outside.|writing|write|我写信后就出去了。|after 后动词用 ing 形式|动作顺序|rt52-10
5|2|We made a plan before _ the trash.|sorting|sort|我们在分类垃圾之前做了计划。|before 后接动词的 ing 形式|动作顺序|rt52-11
5|2|Our class decided _ care for trees.|to|for|我们班决定养护树木。|决定做某事用 decide to|不定式|rt52-12
5|2|He hopes to _ a map this week.|draw|draws|他希望本周画地图。|hope 后接 to 加原形|不定式|rt52-13
5|2|Why do they keep _ stories?|writing|write|他们为什么一直写故事？|keep 后面用 ing 形式|动词搭配|rt52-14
5|2|Is basketball different _ what you expected?|from|of|篮球和你预想的不一样吗？|different from 与…不同|介词搭配|rt52-15
5|2|She wrote a letter _ the player.|to|of|她给这位选手写了封信。|写给某人，接 to|介词搭配|rt52-16
5|2|I was too tired _ speak English.|to|for|我太累了，没法说英语。|too 后面的结果用 to 引出|不定式|rt52-17
5|2|Did they really _ a key last year?|lose|lost|他们去年真的丢钥匙了吗？|did 后面用动词原形|过去问句|rt52-18
5|2|Are you planning _ draw cats?|to|of|你计划画猫吗？|plan 后接 to 加原形|将来计划|rt52-19
5|2|This is the _ seal of the three.|smallest|smaller|这是三只海豹中最小的。|of the three 表示三者中|最高级|rt52-0
5|2|Which is the _ puppet in this group?|oldest|older|这组中哪个手偶最旧？|一组之中最旧的一件|最高级|rt52-1
5|2|She is the _ swimmer on our team.|youngest|younger|她是队里最年轻的游泳运动员。|最年轻用 youngest|最高级|rt52-2
5|2|Is this the _ garden in town?|largest|larger|这是镇上最大的花园吗？|全城中比较，选最高级|最高级|rt52-3
5|2|This is the _ useful compass of all.|most|more|这是所有指南针中最有用的。|多个之中比较用 most|最高级|rt52-4
5|2|My uncle, with two friends, _ here.|is|are|我的叔叔和两位朋友在这里。|with 后的人不改变主语|主谓关系|rt52-5
5|2|Each of the octopuses _ a number.|has|have|每只章鱼都有一个编号。|each 作主语表示每一个|主谓关系|rt52-6
5|2|Neither of these boxes _ mine.|is|be|这两个盒子都不是我的。|these 修饰复数名词|主谓关系|rt52-7
5|2|Most of the pork _ gone.|is|are|大部分猪肉都没了。|some 后面是不可数名词|主谓关系|rt52-8
5|2|All the pizzas in the basket _ fresh.|are|is|篮子里的披萨都很新鲜。|all 后面是可数名词复数|主谓关系|rt52-9
5|2|After _ a friend, I went outside.|helping|help|我帮助朋友后就出去了。|after 后动词用 ing 形式|动作顺序|rt52-10
5|2|We made a plan before _ a robot.|designing|design|我们在设计机器人之前做了计划。|before 后接动词的 ing 形式|动作顺序|rt52-11
5|2|Our class decided _ learn to dive.|to|for|我们班决定学习潜水。|决定做某事用 decide to|不定式|rt52-12
5|2|He hopes to _ a picture this week.|paint|paints|他希望本周画画。|hope 后接 to 加原形|不定式|rt52-13
5|2|Why do they keep _ magic?|doing|do|他们为什么一直变魔术？|keep 后面用 ing 形式|动词搭配|rt52-14
5|2|Is hockey different _ what you expected?|from|of|冰球和你预想的不一样吗？|different from 与…不同|介词搭配|rt52-15
5|2|She wrote a letter _ the reporter.|to|of|她给这位记者写了封信。|写给某人，接 to|介词搭配|rt52-16
5|2|I was too tired _ climb a tree.|to|for|我太累了，没法爬树。|too 后面的结果用 to 引出|不定式|rt52-17
5|2|Did they really _ a writer last year?|meet|met|他们去年真的见到作家了吗？|did 后面用动词原形|过去问句|rt52-18
5|2|Are you planning _ play the piano?|to|of|你计划弹钢琴吗？|plan 后接 to 加原形|将来计划|rt52-19
5|2|This is the _ penguin of the three.|smallest|smaller|这是三只企鹅中最小的。|of the three 表示三者中|最高级|rt52-0
5|2|Which is the _ teddy bear in this group?|oldest|older|这组中哪只玩具熊最旧？|一组之中最旧的一件|最高级|rt52-1
5|2|She is the _ painter on our team.|youngest|younger|她是队里最年轻的油画家。|最年轻用 youngest|最高级|rt52-2
5|2|Is this the _ airport in town?|largest|larger|这是镇上最大的机场吗？|全城中比较，选最高级|最高级|rt52-3
5|2|This is the _ useful glove of all.|most|more|这是所有手套中最有用的。|多个之中比较用 most|最高级|rt52-4
5|2|My little brother, with two friends, _ here.|is|are|我的弟弟和两位朋友在这里。|with 后的人不改变主语|主谓关系|rt52-5
5|2|Each of the sailboats _ a number.|has|have|每艘帆船都有一个编号。|each 作主语表示每一个|主谓关系|rt52-6
5|2|Neither of these cards _ mine.|is|be|这两张卡片都不是我的。|these 修饰复数名词|主谓关系|rt52-7
5|2|Most of the paint _ gone.|is|are|大部分颜料都没了。|some 后面是不可数名词|主谓关系|rt52-8
5|2|All the oranges in the basket _ fresh.|are|is|篮子里的橙子都很新鲜。|all 后面是可数名词复数|主谓关系|rt52-9
5|2|After _ a card, I went outside.|making|make|我做贺卡后就出去了。|after 后动词用 ing 形式|动作顺序|rt52-10
5|2|We made a plan before _ insects.|studying|study|我们在研究昆虫之前做了计划。|before 后接动词的 ing 形式|动作顺序|rt52-11
5|2|Our class decided _ save energy.|to|for|我们班决定节约能源。|决定做某事用 decide to|不定式|rt52-12
5|2|He hopes to _ a card this week.|make|makes|他希望本周做贺卡。|hope 后接 to 加原形|不定式|rt52-13
5|2|Why do they keep _ the drums?|playing|play|他们为什么一直打鼓？|keep 后面用 ing 形式|动词搭配|rt52-14
5|2|Is math different _ what you expected?|from|of|数学和你预想的不一样吗？|different from 与…不同|介词搭配|rt52-15
5|2|She wrote a letter _ the farmer.|to|of|她给这位农民写了封信。|写给某人，接 to|介词搭配|rt52-16
5|2|I was too tired _ visit the zoo.|to|for|我太累了，没法逛动物园。|too 后面的结果用 to 引出|不定式|rt52-17
5|2|Did they really _ a horse last year?|ride|rode|他们去年真的骑马了吗？|did 后面用动词原形|过去问句|rt52-18
5|2|Are you planning _ write a poem?|to|of|你计划写诗吗？|plan 后接 to 加原形|将来计划|rt52-19
5|2|This is the _ otter of the three.|smallest|smaller|这是三只水獭中最小的。|of the three 表示三者中|最高级|rt52-0
5|2|Which is the _ toy boat in this group?|oldest|older|这组中哪艘玩具船最旧？|一组之中最旧的一件|最高级|rt52-1
5|2|She is the _ dancer on our team.|youngest|younger|她是队里最年轻的舞者。|最年轻用 youngest|最高级|rt52-2
5|2|Is this the _ art gallery in town?|largest|larger|这是镇上最大的美术馆吗？|全城中比较，选最高级|最高级|rt52-3
5|2|This is the _ useful map of all.|most|more|这是所有地图中最有用的。|多个之中比较用 most|最高级|rt52-4
5|2|My classmate, with two friends, _ here.|is|are|我的同学和两位朋友在这里。|with 后的人不改变主语|主谓关系|rt52-5
5|2|Each of the bats _ a number.|has|have|每只蝙蝠都有一个编号。|each 作主语表示每一个|主谓关系|rt52-6
5|2|Neither of these spoons _ mine.|is|be|这两把勺子都不是我的。|these 修饰复数名词|主谓关系|rt52-7
5|2|Most of the chocolate _ gone.|is|are|大部分巧克力都没了。|some 后面是不可数名词|主谓关系|rt52-8
5|2|All the pumpkins in the basket _ fresh.|are|is|篮子里的南瓜都很新鲜。|all 后面是可数名词复数|主谓关系|rt52-9
5|2|After _ out the trash, I went outside.|taking|take|我倒垃圾后就出去了。|after 后动词用 ing 形式|动作顺序|rt52-10
5|2|We made a plan before _ a game.|inventing|invent|我们在发明游戏之前做了计划。|before 后接动词的 ing 形式|动作顺序|rt52-11
5|2|Our class decided _ win a race.|to|for|我们班决定赢得赛跑。|决定做某事用 decide to|不定式|rt52-12
5|2|Why do they keep _ bread?|baking|bake|他们为什么一直烤面包？|keep 后面用 ing 形式|动词搭配|rt52-14
5|2|Is football different _ what you expected?|from|of|橄榄球和你预想的不一样吗？|different from 与…不同|介词搭配|rt52-15
5|2|She wrote a letter _ the inventor.|to|of|她给这位发明家写了封信。|写给某人，接 to|介词搭配|rt52-16
5|2|I was too tired _ tell a joke.|to|for|我太累了，没法讲笑话。|too 后面的结果用 to 引出|不定式|rt52-17
5|2|Did they really _ an island last year?|visit|visited|他们去年真的游览海岛了吗？|did 后面用动词原形|过去问句|rt52-18
5|2|Are you planning _ speak Chinese?|to|of|你计划说中文吗？|plan 后接 to 加原形|将来计划|rt52-19
5|2|This is the _ kitten of the three.|smallest|smaller|这是三只小猫中最小的。|of the three 表示三者中|最高级|rt52-0
5|2|Which is the _ doll in this group?|oldest|older|这组中哪个玩偶最旧？|一组之中最旧的一件|最高级|rt52-1
5|2|She is the _ vet on our team.|youngest|younger|她是队里最年轻的兽医。|最年轻用 youngest|最高级|rt52-2
5|2|Is this the _ market in town?|largest|larger|这是镇上最大的市场吗？|全城中比较，选最高级|最高级|rt52-3
5|2|This is the _ useful flashlight of all.|most|more|这是所有手电筒中最有用的。|多个之中比较用 most|最高级|rt52-4
5|2|My mom, with two friends, _ here.|is|are|我的妈妈和两位朋友在这里。|with 后的人不改变主语|主谓关系|rt52-5
5|2|Each of the seagulls _ a number.|has|have|每只海鸥都有一个编号。|each 作主语表示每一个|主谓关系|rt52-6
5|2|Neither of these rulers _ mine.|is|be|这两把尺子都不是我的。|these 修饰复数名词|主谓关系|rt52-7
5|2|Most of the sunlight _ gone.|is|are|大部分阳光都没了。|some 后面是不可数名词|主谓关系|rt52-8
5|2|All the pies in the basket _ fresh.|are|is|篮子里的馅饼都很新鲜。|all 后面是可数名词复数|主谓关系|rt52-9
5|2|After _ the plants, I went outside.|watering|water|我给植物浇水后就出去了。|after 后动词用 ing 形式|动作顺序|rt52-10
5|2|We made a plan before _ a group.|leading|lead|我们在带领小组之前做了计划。|before 后接动词的 ing 形式|动作顺序|rt52-11
5|2|Our class decided _ join a team.|to|for|我们班决定加入队伍。|决定做某事用 decide to|不定式|rt52-12
5|2|He hopes to _ a letter this week.|write|writes|他希望本周写信。|hope 后接 to 加原形|不定式|rt52-13
5|2|Why do they keep _ chess?|playing|play|他们为什么一直下国际象棋？|keep 后面用 ing 形式|动词搭配|rt52-14
5|2|Is tennis different _ what you expected?|from|of|网球和你预想的不一样吗？|different from 与…不同|介词搭配|rt52-15
5|2|She wrote a letter _ the astronaut.|to|of|她给这位宇航员写了封信。|写给某人，接 to|介词搭配|rt52-16
5|2|I was too tired _ play outside.|to|for|我太累了，没法在外面玩。|too 后面的结果用 to 引出|不定式|rt52-17
5|2|Did they really _ in the sea last year?|swim|swam|他们去年真的在海里游泳了吗？|did 后面用动词原形|过去问句|rt52-18
5|2|Are you planning _ play tennis?|to|of|你计划打网球吗？|plan 后接 to 加原形|将来计划|rt52-19
5|2|This is the _ wolf of the three.|smallest|smaller|这是三匹狼中最小的。|of the three 表示三者中|最高级|rt52-0
5|2|Which is the _ sofa in this group?|oldest|older|这组中哪张沙发最旧？|一组之中最旧的一件|最高级|rt52-1
5|2|She is the _ astronaut on our team.|youngest|younger|她是队里最年轻的宇航员。|最年轻用 youngest|最高级|rt52-2
5|2|Is this the _ hotel in town?|largest|larger|这是镇上最大的酒店吗？|全城中比较，选最高级|最高级|rt52-3
5|2|This is the _ useful report of all.|most|more|这是所有报告中最有用的。|多个之中比较用 most|最高级|rt52-4
5|2|My friend, with two friends, _ here.|is|are|我的朋友和两位朋友在这里。|with 后的人不改变主语|主谓关系|rt52-5
5|2|Each of the grasshoppers _ a number.|has|have|每只蚱蜢都有一个编号。|each 作主语表示每一个|主谓关系|rt52-6
5|2|Neither of these coins _ mine.|is|be|这两枚硬币都不是我的。|these 修饰复数名词|主谓关系|rt52-7
5|2|Most of the corn _ gone.|is|are|大部分玉米都没了。|some 后面是不可数名词|主谓关系|rt52-8
5|2|All the hamburgers in the basket _ fresh.|are|is|篮子里的汉堡都很新鲜。|all 后面是可数名词复数|主谓关系|rt52-9
5|2|After _ the board, I went outside.|cleaning|clean|我擦黑板后就出去了。|after 后动词用 ing 形式|动作顺序|rt52-10
5|2|We made a plan before _ energy.|saving|save|我们在节约能源之前做了计划。|before 后接动词的 ing 形式|动作顺序|rt52-11
5|2|Our class decided _ collect rainwater.|to|for|我们班决定收集雨水。|决定做某事用 decide to|不定式|rt52-12
5|2|He hopes to _ a song this week.|learn|learns|他希望本周学唱歌。|hope 后接 to 加原形|不定式|rt52-13
5|2|Why do they keep _ rice?|cooking|cook|他们为什么一直煮饭？|keep 后面用 ing 形式|动词搭配|rt52-14
5|2|Is soccer different _ what you expected?|from|of|足球和你预想的不一样吗？|different from 与…不同|介词搭配|rt52-15
5|2|She wrote a letter _ the runner.|to|of|她给这位跑步选手写了封信。|写给某人，接 to|介词搭配|rt52-16
5|2|I was too tired _ draw cats.|to|for|我太累了，没法画猫。|too 后面的结果用 to 引出|不定式|rt52-17
5|2|Did they really _ a snowman last year?|make|made|他们去年真的堆雪人了吗？|did 后面用动词原形|过去问句|rt52-18
5|2|Are you planning _ draw a picture?|to|of|你计划画画吗？|plan 后接 to 加原形|将来计划|rt52-19
5|2|This is the _ goat of the three.|smallest|smaller|这是三只山羊中最小的。|of the three 表示三者中|最高级|rt52-0
5|2|Which is the _ chair in this group?|oldest|older|这组中哪把椅子最旧？|一组之中最旧的一件|最高级|rt52-1
5|2|She is the _ player on our team.|youngest|younger|她是队里最年轻的选手。|最年轻用 youngest|最高级|rt52-2
5|2|Is this the _ swimming pool in town?|largest|larger|这是镇上最大的游泳池吗？|全城中比较，选最高级|最高级|rt52-3
5|2|This is the _ useful project of all.|most|more|这是所有项目中最有用的。|多个之中比较用 most|最高级|rt52-4
5|2|My aunt, with two friends, _ here.|is|are|我的阿姨和两位朋友在这里。|with 后的人不改变主语|主谓关系|rt52-5
5|2|Each of the woodpeckers _ a number.|has|have|每只啄木鸟都有一个编号。|each 作主语表示每一个|主谓关系|rt52-6
5|2|Neither of these cups _ mine.|is|be|这两个杯子都不是我的。|these 修饰复数名词|主谓关系|rt52-7
5|2|Most of the salad _ gone.|is|are|大部分沙拉都没了。|some 后面是不可数名词|主谓关系|rt52-8
5|2|All the plums in the basket _ fresh.|are|is|篮子里的李子都很新鲜。|all 后面是可数名词复数|主谓关系|rt52-9
5|2|After _ math, I went outside.|studying|study|我学数学后就出去了。|after 后动词用 ing 形式|动作顺序|rt52-10
5|2|We made a plan before _ a team.|joining|join|我们在加入队伍之前做了计划。|before 后接动词的 ing 形式|动作顺序|rt52-11
5|2|Our class decided _ pick up litter.|to|for|我们班决定捡垃圾。|决定做某事用 decide to|不定式|rt52-12
5|2|He hopes to _ the question this week.|answer|answers|他希望本周回答问题。|hope 后接 to 加原形|不定式|rt52-13
5|2|Why do they keep _ a kite?|flying|fly|他们为什么一直放风筝？|keep 后面用 ing 形式|动词搭配|rt52-14
5|2|Is Spanish different _ what you expected?|from|of|西班牙语和你预想的不一样吗？|different from 与…不同|介词搭配|rt52-15
5|2|She wrote a letter _ the pilot.|to|of|她给这位飞行员写了封信。|写给某人，接 to|介词搭配|rt52-16
5|2|I was too tired _ write stories.|to|for|我太累了，没法写故事。|too 后面的结果用 to 引出|不定式|rt52-17
5|2|Did they really _ a shell last year?|find|found|他们去年真的找到贝壳了吗？|did 后面用动词原形|过去问句|rt52-18
5|2|Are you planning _ cook rice?|to|of|你计划煮饭吗？|plan 后接 to 加原形|将来计划|rt52-19
5|2|This is the _ goose of the three.|smallest|smaller|这是三只鹅中最小的。|of the three 表示三者中|最高级|rt52-0
5|2|Which is the _ drum in this group?|oldest|older|这组中哪面鼓最旧？|一组之中最旧的一件|最高级|rt52-1
5|2|She is the _ designer on our team.|youngest|younger|她是队里最年轻的设计师。|最年轻用 youngest|最高级|rt52-2
5|2|Is this the _ farm in town?|largest|larger|这是镇上最大的农场吗？|全城中比较，选最高级|最高级|rt52-3
5|2|This is the _ useful flag of all.|most|more|这是所有旗帜中最有用的。|多个之中比较用 most|最高级|rt52-4
5|2|My neighbor, with two friends, _ here.|is|are|我的邻居和两位朋友在这里。|with 后的人不改变主语|主谓关系|rt52-5
5|2|Each of the islands _ a number.|has|have|每座岛都有一个编号。|each 作主语表示每一个|主谓关系|rt52-6
5|2|Neither of these watches _ mine.|is|be|这两块手表都不是我的。|these 修饰复数名词|主谓关系|rt52-7
5|2|Most of the snow _ gone.|is|are|大部分雪都没了。|some 后面是不可数名词|主谓关系|rt52-8
5|2|All the hot dogs in the basket _ fresh.|are|is|篮子里的热狗都很新鲜。|all 后面是可数名词复数|主谓关系|rt52-9
5|2|We made a plan before _ flowers.|growing|grow|我们在种花之前做了计划。|before 后接动词的 ing 形式|动作顺序|rt52-11
5|2|Our class decided _ share books.|to|for|我们班决定分享书籍。|决定做某事用 decide to|不定式|rt52-12
5|2|Why do they keep _ dinner?|cooking|cook|他们为什么一直做晚饭？|keep 后面用 ing 形式|动词搭配|rt52-14
5|2|Is French different _ what you expected?|from|of|法语和你预想的不一样吗？|different from 与…不同|介词搭配|rt52-15
5|2|She wrote a letter _ the guide.|to|of|她给这位导游写了封信。|写给某人，接 to|介词搭配|rt52-16
5|2|I was too tired _ make a kite.|to|for|我太累了，没法做风筝。|too 后面的结果用 to 引出|不定式|rt52-17
5|2|Did they really _ a hill last year?|climb|climbed|他们去年真的爬山了吗？|did 后面用动词原形|过去问句|rt52-18
5|2|Are you planning _ make a model?|to|of|你计划做模型吗？|plan 后接 to 加原形|将来计划|rt52-19
5|2|This is the _ fox of the three.|smallest|smaller|这是三只狐狸中最小的。|of the three 表示三者中|最高级|rt52-0
5|2|Which is the _ computer in this group?|oldest|older|这组中哪台电脑最旧？|一组之中最旧的一件|最高级|rt52-1
5|2|She is the _ pilot on our team.|youngest|younger|她是队里最年轻的飞行员。|最年轻用 youngest|最高级|rt52-2
5|2|Is this the _ school in town?|largest|larger|这是镇上最大的学校吗？|全城中比较，选最高级|最高级|rt52-3
5|2|This is the _ useful ticket of all.|most|more|这是所有票中最有用的。|多个之中比较用 most|最高级|rt52-4
5|2|My little sister, with two friends, _ here.|is|are|我的妹妹和两位朋友在这里。|with 后的人不改变主语|主谓关系|rt52-5
5|2|Each of the squirrels _ a number.|has|have|每只松鼠都有一个编号。|each 作主语表示每一个|主谓关系|rt52-6
5|2|Neither of these pens _ mine.|is|be|这两支钢笔都不是我的。|these 修饰复数名词|主谓关系|rt52-7
5|2|Most of the money _ gone.|is|are|大部分钱都没了。|some 后面是不可数名词|主谓关系|rt52-8
5|2|All the cucumbers in the basket _ fresh.|are|is|篮子里的黄瓜都很新鲜。|all 后面是可数名词复数|主谓关系|rt52-9
5|2|After _ a song, I went outside.|learning|learn|我学唱歌后就出去了。|after 后动词用 ing 形式|动作顺序|rt52-10
5|2|We made a plan before _ a pilot.|interviewing|interview|我们在采访飞行员之前做了计划。|before 后接动词的 ing 形式|动作顺序|rt52-11
5|2|Our class decided _ give a speech.|to|for|我们班决定发表演讲。|决定做某事用 decide to|不定式|rt52-12
5|2|He hopes to _ math this week.|study|studies|他希望本周学数学。|hope 后接 to 加原形|不定式|rt52-13
5|2|Why do they keep _ the dog?|feeding|feed|他们为什么一直喂狗？|keep 后面用 ing 形式|动词搭配|rt52-14
5|2|Is baseball different _ what you expected?|from|of|棒球和你预想的不一样吗？|different from 与…不同|介词搭配|rt52-15
5|2|She wrote a letter _ the doctor.|to|of|她给这位医生写了封信。|写给某人，接 to|介词搭配|rt52-16
5|2|I was too tired _ sing songs.|to|for|我太累了，没法唱歌。|too 后面的结果用 to 引出|不定式|rt52-17
5|2|Did they really _ hiking last year?|go|went|他们去年真的去徒步了吗？|did 后面用动词原形|过去问句|rt52-18
6|0|Last year my best friend _ a plan.|drew|draws|去年我的好朋友画设计图了。|last year 表示已经过去|动作顺序|rt60-0
6|0|We _ a bridge when we were in Spain.|crossed|cross|我们在西班牙时过桥了。|when 后面的事已经发生|过去经历|rt60-1
6|0|When did your team _ a song?|teach|taught|你们队是什么时候教唱歌的？|did 后面的动作要用原形|过去经历|rt60-2
6|0|We worked together _ discover a cave.|to|of|我们合作发现山洞。|共同做某事用 to 接动作|动词搭配|rt60-3
6|0|I spent some time _ soccer.|playing|play|我花了点时间踢足球。|spend time 后动词加 ing|动词搭配|rt60-4
6|0|She got better at _ a model.|making|make|她更擅长做模型了。|介词后动词用 ing 形式|动词搭配|rt60-5
6|0|Can you tell me where the science museum _?|is|are|你能告诉我科技馆在哪儿吗？|单数地点，谓语动词用 is|地点从句|rt60-6
6|0|Her boot is as _ as mine.|new|newer|她的靴子和我的一样新。|两个 as 之间用形容词原形|同级比较|rt60-7
6|0|My ferry is not as _ as yours.|big|bigger|我的渡船没有你的大。|as 后面用原级|同级比较|rt60-8
6|0|Is the nurse as _ as your uncle?|tall|taller|这位护士和你叔叔一样高吗？|as 与 as 之间不用比较级|同级比较|rt60-9
6|0|When I was six, my grandma _ here.|lived|lives|我六岁时奶奶住在这里。|when 引导过去的时间|动词变化|rt60-10
6|0|That bottle by the door must be _.|theirs|their|门边的瓶子一定是他们的。|后面没有名词，选独立形式|物主代词|rt60-11
6|0|Please remind me _ take out the trash.|to|of|请提醒我倒垃圾。|提醒某人做某事，用 to|不定式|rt60-12
6|0|It is fun to _ books with others.|share|sharing|和别人一起分享书籍很有趣。|It is fun to 后用原形|不定式|rt60-13
6|0|We rested instead of _ a boat.|painting|paint|我们没给小船刷漆，改为休息。|instead of 后动词加 ing|动词搭配|rt60-14
6|0|She has as _ hamburgers as I do.|many|much|她和我的汉堡一样多。|复数名词前面用 as many|数量比较|rt60-15
6|0|We need as _ pork as they do.|much|many|我们需要的猪肉和他们一样多。|不可数名词前面用 as much|数量比较|rt60-16
6|0|I bought a new brush for _.|them|they|我给他们买了新画笔。|介词后用宾格 them|宾格搭配|rt60-17
6|0|Only one of the pianists _ French.|speaks|speak|只有一位钢琴家会说法语。|one 是单数，动词要变形|主谓关系|rt60-18
6|0|Who taught you to _ the drums?|play|played|谁教你打鼓的？|teach 加人后接 to 加原形|动词搭配|rt60-19
6|0|Last year my best friend _ to dive.|learned|learns|去年我的好朋友学习潜水了。|last year 表示已经过去|动作顺序|rt60-0
6|0|We _ a ball when we were in Spain.|caught|catch|我们在西班牙时接球了。|when 后面的事已经发生|过去经历|rt60-1
6|0|When did your team _ a postcard?|send|sent|你们队是什么时候寄明信片的？|did 后面的动作要用原形|过去经历|rt60-2
6|0|We worked together _ save water.|to|of|我们合作节约用水。|共同做某事用 to 接动作|动词搭配|rt60-3
6|0|I spent some time _ magic.|doing|do|我花了点时间变魔术。|spend time 后动词加 ing|动词搭配|rt60-4
6|0|She got better at _ the drums.|playing|play|她更擅长打鼓了。|介词后动词用 ing 形式|动词搭配|rt60-5
6|0|Can you tell me where the stadium _?|is|are|你能告诉我体育场在哪儿吗？|单数地点，谓语动词用 is|地点从句|rt60-6
6|0|Her hat is as _ as mine.|new|newer|她的帽子和我的一样新。|两个 as 之间用形容词原形|同级比较|rt60-7
6|0|My bike is not as _ as yours.|big|bigger|我的自行车没有你的大。|as 后面用原级|同级比较|rt60-8
6|0|Is the photographer as _ as your uncle?|tall|taller|这位摄影师和你叔叔一样高吗？|as 与 as 之间不用比较级|同级比较|rt60-9
6|0|When I was six, my little sister _ here.|lived|lives|我六岁时妹妹住在这里。|when 引导过去的时间|动词变化|rt60-10
6|0|That towel by the door must be _.|theirs|their|门边的毛巾一定是他们的。|后面没有名词，选独立形式|物主代词|rt60-11
6|0|Please remind me _ draw a picture.|to|of|请提醒我画画。|提醒某人做某事，用 to|不定式|rt60-12
6|0|It is fun to _ for trees with others.|care|caring|和别人一起养护树木很有趣。|It is fun to 后用原形|不定式|rt60-13
6|0|We rested instead of _ a gift.|buying|buy|我们没买礼物，改为休息。|instead of 后动词加 ing|动词搭配|rt60-14
6|0|She has as _ plums as I do.|many|much|她和我的李子一样多。|复数名词前面用 as many|数量比较|rt60-15
6|0|We need as _ lemonade as they do.|much|many|我们需要的柠檬水和他们一样多。|不可数名词前面用 as much|数量比较|rt60-16
6|0|I bought a new ruler for _.|them|they|我给他们买了新尺子。|介词后用宾格 them|宾格搭配|rt60-17
6|0|Only one of the artists _ French.|speaks|speak|只有一位画家会说法语。|one 是单数，动词要变形|主谓关系|rt60-18
6|0|Who taught you to _ a kite?|make|made|谁教你做风筝的？|teach 加人后接 to 加原形|动词搭配|rt60-19
6|0|Last year my best friend _ a problem.|solved|solves|去年我的好朋友解决问题了。|last year 表示已经过去|动作顺序|rt60-0
6|0|We _ photos when we were in Spain.|took|take|我们在西班牙时拍照了。|when 后面的事已经发生|过去经历|rt60-1
6|0|When did your team _ the question?|answer|answered|你们队是什么时候回答问题的？|did 后面的动作要用原形|过去经历|rt60-2
6|0|We worked together _ lead a group.|to|of|我们合作带领小组。|共同做某事用 to 接动作|动词搭配|rt60-3
6|0|I spent some time _ energy.|saving|save|我花了点时间节约能源。|spend time 后动词加 ing|动词搭配|rt60-4
6|0|She got better at _ a card.|making|make|她更擅长做贺卡了。|介词后动词用 ing 形式|动词搭配|rt60-5
6|0|Can you tell me where the airport _?|is|are|你能告诉我机场在哪儿吗？|单数地点，谓语动词用 is|地点从句|rt60-6
6|0|Her skirt is as _ as mine.|new|newer|她的裙子和我的一样新。|两个 as 之间用形容词原形|同级比较|rt60-7
6|0|My toy train is not as _ as yours.|big|bigger|我的玩具火车没有你的大。|as 后面用原级|同级比较|rt60-8
6|0|Is the teacher as _ as your uncle?|tall|taller|这位老师和你叔叔一样高吗？|as 与 as 之间不用比较级|同级比较|rt60-9
6|0|When I was six, my best friend _ here.|lived|lives|我六岁时好朋友住在这里。|when 引导过去的时间|动词变化|rt60-10
6|0|That gift by the door must be _.|theirs|their|门边的礼物一定是他们的。|后面没有名词，选独立形式|物主代词|rt60-11
6|0|Please remind me _ sweep the floor.|to|of|请提醒我扫地。|提醒某人做某事，用 to|不定式|rt60-12
6|0|It is fun to _ insects with others.|study|studying|和别人一起研究昆虫很有趣。|It is fun to 后用原形|不定式|rt60-13
6|0|We rested instead of _ a bike.|riding|ride|我们没骑自行车，改为休息。|instead of 后动词加 ing|动词搭配|rt60-14
6|0|She has as _ mushrooms as I do.|many|much|她和我的蘑菇一样多。|复数名词前面用 as many|数量比较|rt60-15
6|0|We need as _ warm water as they do.|much|many|我们需要的温水和他们一样多。|不可数名词前面用 as much|数量比较|rt60-16
6|0|I bought a new poster for _.|them|they|我给他们买了新海报。|介词后用宾格 them|宾格搭配|rt60-17
6|0|Only one of the drivers _ French.|speaks|speak|只有一位司机会说法语。|one 是单数，动词要变形|主谓关系|rt60-18
6|0|Who taught you to _ rice?|cook|cooked|谁教你煮饭的？|teach 加人后接 to 加原形|动词搭配|rt60-19
6|0|Last year my best friend _ a mistake.|made|makes|去年我的好朋友犯错了。|last year 表示已经过去|动作顺序|rt60-0
6|0|We _ a song when we were in Spain.|sang|sing|我们在西班牙时唱歌了。|when 后面的事已经发生|过去经历|rt60-1
6|0|When did your team _ a card?|make|made|你们队是什么时候做贺卡的？|did 后面的动作要用原形|过去经历|rt60-2
6|0|We worked together _ use less paper.|to|of|我们合作少用纸。|共同做某事用 to 接动作|动词搭配|rt60-3
6|0|I spent some time _ animals.|protecting|protect|我花了点时间保护动物。|spend time 后动词加 ing|动词搭配|rt60-4
6|0|She got better at _ maps.|reading|read|她更擅长看地图了。|介词后动词用 ing 形式|动词搭配|rt60-5
6|0|Can you tell me where the art gallery _?|is|are|你能告诉我美术馆在哪儿吗？|单数地点，谓语动词用 is|地点从句|rt60-6
6|0|Her belt is as _ as mine.|new|newer|她的腰带和我的一样新。|两个 as 之间用形容词原形|同级比较|rt60-7
6|0|My teddy bear is not as _ as yours.|big|bigger|我的玩具熊没有你的大。|as 后面用原级|同级比较|rt60-8
6|0|Is the vet as _ as your uncle?|tall|taller|这位兽医和你叔叔一样高吗？|as 与 as 之间不用比较级|同级比较|rt60-9
6|0|When I was six, my brother _ here.|lived|lives|我六岁时哥哥住在这里。|when 引导过去的时间|动词变化|rt60-10
6|0|That cup by the door must be _.|theirs|their|门边的杯子一定是他们的。|后面没有名词，选独立形式|物主代词|rt60-11
6|0|Please remind me _ water the plants.|to|of|请提醒我给植物浇水。|提醒某人做某事，用 to|不定式|rt60-12
6|0|It is fun to _ water with others.|save|saving|和别人一起节约用水很有趣。|It is fun to 后用原形|不定式|rt60-13
6|0|We rested instead of _ soccer.|playing|play|我们没踢足球，改为休息。|instead of 后动词加 ing|动词搭配|rt60-14
6|0|She has as _ sandwiches as I do.|many|much|她和我的三明治一样多。|复数名词前面用 as many|数量比较|rt60-15
6|0|We need as _ meat as they do.|much|many|我们需要的肉和他们一样多。|不可数名词前面用 as much|数量比较|rt60-16
6|0|I bought a new pencil for _.|them|they|我给他们买了新铅笔。|介词后用宾格 them|宾格搭配|rt60-17
6|0|Only one of the singers _ French.|speaks|speak|只有一位歌手会说法语。|one 是单数，动词要变形|主谓关系|rt60-18
6|0|Who taught you to _ a map?|draw|drew|谁教你画地图的？|teach 加人后接 to 加原形|动词搭配|rt60-19
6|0|Last year my best friend _ a prize.|won|wins|去年我的好朋友获奖了。|last year 表示已经过去|动作顺序|rt60-0
6|0|We _ a game when we were in Spain.|played|play|我们在西班牙时玩游戏了。|when 后面的事已经发生|过去经历|rt60-1
6|0|When did your team _ Chinese?|speak|spoke|你们队是什么时候说中文的？|did 后面的动作要用原形|过去经历|rt60-2
6|0|We worked together _ study insects.|to|of|我们合作研究昆虫。|共同做某事用 to 接动作|动词搭配|rt60-3
6|0|I spent some time _ stories.|writing|write|我花了点时间写故事。|spend time 后动词加 ing|动词搭配|rt60-4
6|0|She got better at _ a kite.|flying|fly|她更擅长放风筝了。|介词后动词用 ing 形式|动词搭配|rt60-5
6|0|Can you tell me where the music hall _?|is|are|你能告诉我音乐厅在哪儿吗？|单数地点，谓语动词用 is|地点从句|rt60-6
6|0|Her umbrella is as _ as mine.|new|newer|她的伞和我的一样新。|两个 as 之间用形容词原形|同级比较|rt60-7
6|0|My taxi is not as _ as yours.|big|bigger|我的出租车没有你的大。|as 后面用原级|同级比较|rt60-8
6|0|Is the guide as _ as your uncle?|tall|taller|这位导游和你叔叔一样高吗？|as 与 as 之间不用比较级|同级比较|rt60-9
6|0|When I was six, my little brother _ here.|lived|lives|我六岁时弟弟住在这里。|when 引导过去的时间|动词变化|rt60-10
6|0|That rope by the door must be _.|theirs|their|门边的绳子一定是他们的。|后面没有名词，选独立形式|物主代词|rt60-11
6|0|Please remind me _ feed the birds.|to|of|请提醒我喂鸟。|提醒某人做某事，用 to|不定式|rt60-12
6|0|It is fun to _ stories with others.|write|writing|和别人一起写故事很有趣。|It is fun to 后用原形|不定式|rt60-13
6|0|We rested instead of _ apples.|picking|pick|我们没摘苹果，改为休息。|instead of 后动词加 ing|动词搭配|rt60-14
6|0|She has as _ watermelons as I do.|many|much|她和我的西瓜一样多。|复数名词前面用 as many|数量比较|rt60-15
6|0|We need as _ chocolate as they do.|much|many|我们需要的巧克力和他们一样多。|不可数名词前面用 as much|数量比较|rt60-16
6|0|I bought a new pen for _.|them|they|我给他们买了新钢笔。|介词后用宾格 them|宾格搭配|rt60-17
6|0|Only one of the runners _ French.|speaks|speak|只有一位跑步选手会说法语。|one 是单数，动词要变形|主谓关系|rt60-18
6|0|Who taught you to _ a boat?|paint|painted|谁教你给小船刷漆的？|teach 加人后接 to 加原形|动词搭配|rt60-19
6|0|Last year my best friend _ a ticket.|bought|buys|去年我的好朋友买票了。|last year 表示已经过去|动作顺序|rt60-0
6|0|We _ a tower when we were in Spain.|built|build|我们在西班牙时搭高塔了。|when 后面的事已经发生|过去经历|rt60-1
6|0|When did your team _ a prize?|win|won|你们队是什么时候获奖的？|did 后面的动作要用原形|过去经历|rt60-2
6|0|We worked together _ interview a pilot.|to|of|我们合作采访飞行员。|共同做某事用 to 接动作|动词搭配|rt60-3
6|0|I spent some time _ the beach.|cleaning|clean|我花了点时间清理海滩。|spend time 后动词加 ing|动词搭配|rt60-4
6|0|She got better at _ the piano.|playing|play|她更擅长弹钢琴了。|介词后动词用 ing 形式|动词搭配|rt60-5
6|0|Can you tell me where the shop _?|is|are|你能告诉我商店在哪儿吗？|单数地点，谓语动词用 is|地点从句|rt60-6
6|0|Her bag is as _ as mine.|new|newer|她的包和我的一样新。|两个 as 之间用形容词原形|同级比较|rt60-7
6|0|My tractor is not as _ as yours.|big|bigger|我的拖拉机没有你的大。|as 后面用原级|同级比较|rt60-8
6|0|Is the painter as _ as your uncle?|tall|taller|这位油画家和你叔叔一样高吗？|as 与 as 之间不用比较级|同级比较|rt60-9
6|0|When I was six, my teacher _ here.|lived|lives|我六岁时老师住在这里。|when 引导过去的时间|动词变化|rt60-10
6|0|That fan by the door must be _.|theirs|their|门边的扇子一定是他们的。|后面没有名词，选独立形式|物主代词|rt60-11
6|0|Please remind me _ write a poem.|to|of|请提醒我写诗。|提醒某人做某事，用 to|不定式|rt60-12
6|0|It is fun to _ energy with others.|save|saving|和别人一起节约能源很有趣。|It is fun to 后用原形|不定式|rt60-13
6|0|We rested instead of _ the drums.|playing|play|我们没打鼓，改为休息。|instead of 后动词加 ing|动词搭配|rt60-14
6|0|She has as _ peaches as I do.|many|much|她和我的桃子一样多。|复数名词前面用 as many|数量比较|rt60-15
6|0|We need as _ black tea as they do.|much|many|我们需要的红茶和他们一样多。|不可数名词前面用 as much|数量比较|rt60-16
6|0|I bought a new postcard for _.|them|they|我给他们买了新明信片。|介词后用宾格 them|宾格搭配|rt60-17
6|0|Only one of the inventors _ French.|speaks|speak|只有一位发明家会说法语。|one 是单数，动词要变形|主谓关系|rt60-18
6|0|Who taught you to _ outside?|play|played|谁教你在外面玩的？|teach 加人后接 to 加原形|动词搭配|rt60-19
6|0|Last year my best friend _ a key.|lost|loses|去年我的好朋友丢钥匙了。|last year 表示已经过去|动作顺序|rt60-0
6|0|We _ a tree when we were in Spain.|climbed|climb|我们在西班牙时爬树了。|when 后面的事已经发生|过去经历|rt60-1
6|0|When did your team _ a letter?|write|wrote|你们队是什么时候写信的？|did 后面的动作要用原形|过去经历|rt60-2
6|0|We worked together _ care for trees.|to|of|我们合作养护树木。|共同做某事用 to 接动作|动词搭配|rt60-3
6|0|I spent some time _ flowers.|growing|grow|我花了点时间种花。|spend time 后动词加 ing|动词搭配|rt60-4
6|0|She got better at _ cakes.|making|make|她更擅长做蛋糕了。|介词后动词用 ing 形式|动词搭配|rt60-5
6|0|Can you tell me where the bakery _?|is|are|你能告诉我面包店在哪儿吗？|单数地点，谓语动词用 is|地点从句|rt60-6
6|0|Her sweater is as _ as mine.|new|newer|她的毛衣和我的一样新。|两个 as 之间用形容词原形|同级比较|rt60-7
6|0|My plane is not as _ as yours.|big|bigger|我的飞机没有你的大。|as 后面用原级|同级比较|rt60-8
6|0|Is the cook as _ as your uncle?|tall|taller|这位厨师和你叔叔一样高吗？|as 与 as 之间不用比较级|同级比较|rt60-9
6|0|When I was six, my dad _ here.|lived|lives|我六岁时爸爸住在这里。|when 引导过去的时间|动词变化|rt60-10
6|0|That flag by the door must be _.|theirs|their|门边的旗帜一定是他们的。|后面没有名词，选独立形式|物主代词|rt60-11
6|0|Please remind me _ answer the question.|to|of|请提醒我回答问题。|提醒某人做某事，用 to|不定式|rt60-12
6|0|We rested instead of _ a song.|singing|sing|我们没唱歌，改为休息。|instead of 后动词加 ing|动词搭配|rt60-14
6|0|She has as _ eggs as I do.|many|much|她和我的鸡蛋一样多。|复数名词前面用 as many|数量比较|rt60-15
6|0|We need as _ grape juice as they do.|much|many|我们需要的葡萄汁和他们一样多。|不可数名词前面用 as much|数量比较|rt60-16
6|0|I bought a new project for _.|them|they|我给他们买了新项目。|介词后用宾格 them|宾格搭配|rt60-17
6|0|Only one of the swimmers _ French.|speaks|speak|只有一位游泳运动员会说法语。|one 是单数，动词要变形|主谓关系|rt60-18
6|0|Who taught you to _ chess?|play|played|谁教你下国际象棋的？|teach 加人后接 to 加原形|动词搭配|rt60-19
6|0|Last year my best friend _ a project.|finished|finishes|去年我的好朋友完成项目了。|last year 表示已经过去|动作顺序|rt60-0
6|0|We _ a hill when we were in Spain.|climbed|climb|我们在西班牙时爬山了。|when 后面的事已经发生|过去经历|rt60-1
6|0|When did your team _ the story?|finish|finished|你们队是什么时候写完故事的？|did 后面的动作要用原形|过去经历|rt60-2
6|0|We worked together _ join a team.|to|of|我们合作加入队伍。|共同做某事用 to 接动作|动词搭配|rt60-3
6|0|I spent some time _ a bike.|riding|ride|我花了点时间骑自行车。|spend time 后动词加 ing|动词搭配|rt60-4
6|0|She got better at _ a question.|asking|ask|她更擅长提问了。|介词后动词用 ing 形式|动词搭配|rt60-5
6|0|Can you tell me where the school _?|is|are|你能告诉我学校在哪儿吗？|单数地点，谓语动词用 is|地点从句|rt60-6
6|0|Her crayon is as _ as mine.|new|newer|她的蜡笔和我的一样新。|两个 as 之间用形容词原形|同级比较|rt60-7
6|0|My ball is not as _ as yours.|big|bigger|我的球没有你的大。|as 后面用原级|同级比较|rt60-8
6|0|Is the pianist as _ as your uncle?|tall|taller|这位钢琴家和你叔叔一样高吗？|as 与 as 之间不用比较级|同级比较|rt60-9
6|0|When I was six, my friend _ here.|lived|lives|我六岁时朋友住在这里。|when 引导过去的时间|动词变化|rt60-10
6|0|That bowl by the door must be _.|theirs|their|门边的碗一定是他们的。|后面没有名词，选独立形式|物主代词|rt60-11
6|0|Please remind me _ bake bread.|to|of|请提醒我烤面包。|提醒某人做某事，用 to|不定式|rt60-12
6|0|It is fun to _ a kite with others.|fly|flying|和别人一起放风筝很有趣。|It is fun to 后用原形|不定式|rt60-13
6|0|We rested instead of _ the piano.|playing|play|我们没弹钢琴，改为休息。|instead of 后动词加 ing|动词搭配|rt60-14
6|0|She has as _ pears as I do.|many|much|她和我的梨一样多。|复数名词前面用 as many|数量比较|rt60-15
6|0|We need as _ tea as they do.|much|many|我们需要的茶和他们一样多。|不可数名词前面用 as much|数量比较|rt60-16
6|0|I bought a new crayon for _.|them|they|我给他们买了新蜡笔。|介词后用宾格 them|宾格搭配|rt60-17
6|0|Only one of the astronauts _ French.|speaks|speak|只有一位宇航员会说法语。|one 是单数，动词要变形|主谓关系|rt60-18
6|0|Who taught you to _ photos?|take|took|谁教你拍照的？|teach 加人后接 to 加原形|动词搭配|rt60-19
6|0|Last year my best friend _ a lion.|drew|draws|去年我的好朋友画狮子了。|last year 表示已经过去|动作顺序|rt60-0
6|0|We _ a joke when we were in Spain.|told|tell|我们在西班牙时讲笑话了。|when 后面的事已经发生|过去经历|rt60-1
6|0|When did your team _ a puzzle?|do|did|你们队是什么时候拼拼图的？|did 后面的动作要用原形|过去经历|rt60-2
6|0|We worked together _ plant a tree.|to|of|我们合作种树。|共同做某事用 to 接动作|动词搭配|rt60-3
6|0|I spent some time _ less paper.|using|use|我花了点时间少用纸。|spend time 后动词加 ing|动词搭配|rt60-4
6|0|She got better at _ stories.|writing|write|她更擅长写故事了。|介词后动词用 ing 形式|动词搭配|rt60-5
6|0|Can you tell me where the theater _?|is|are|你能告诉我剧院在哪儿吗？|单数地点，谓语动词用 is|地点从句|rt60-6
6|0|Her ruler is as _ as mine.|new|newer|她的尺子和我的一样新。|两个 as 之间用形容词原形|同级比较|rt60-7
6|0|My balloon is not as _ as yours.|big|bigger|我的气球没有你的大。|as 后面用原级|同级比较|rt60-8
6|0|Is the engineer as _ as your uncle?|tall|taller|这位工程师和你叔叔一样高吗？|as 与 as 之间不用比较级|同级比较|rt60-9
6|0|When I was six, my classmate _ here.|lived|lives|我六岁时同学住在这里。|when 引导过去的时间|动词变化|rt60-10
6|0|Please remind me _ speak Chinese.|to|of|请提醒我说中文。|提醒某人做某事，用 to|不定式|rt60-12
6|0|It is fun to _ magic with others.|do|doing|和别人一起变魔术很有趣。|It is fun to 后用原形|不定式|rt60-13
6|0|We rested instead of _ a joke.|telling|tell|我们没讲笑话，改为休息。|instead of 后动词加 ing|动词搭配|rt60-14
6|0|She has as _ lemons as I do.|many|much|她和我的柠檬一样多。|复数名词前面用 as many|数量比较|rt60-15
6|0|We need as _ apple juice as they do.|much|many|我们需要的苹果汁和他们一样多。|不可数名词前面用 as much|数量比较|rt60-16
6|0|I bought a new sticker for _.|them|they|我给他们买了新贴纸。|介词后用宾格 them|宾格搭配|rt60-17
6|0|Only one of the reporters _ French.|speaks|speak|只有一位记者会说法语。|one 是单数，动词要变形|主谓关系|rt60-18
6|0|Who taught you to _ a meal?|cook|cooked|谁教你做饭的？|teach 加人后接 to 加原形|动词搭配|rt60-19
6|0|Last year my best friend _ a group.|led|leads|去年我的好朋友带领小组了。|last year 表示已经过去|动作顺序|rt60-0
6|0|We _ a fish when we were in Spain.|caught|catch|我们在西班牙时钓到鱼了。|when 后面的事已经发生|过去经历|rt60-1
6|0|When did your team _ a picture?|draw|drew|你们队是什么时候画画的？|did 后面的动作要用原形|过去经历|rt60-2
6|0|We worked together _ draw a plan.|to|of|我们合作画设计图。|共同做某事用 to 接动作|动词搭配|rt60-3
6|0|I spent some time _ books.|sharing|share|我花了点时间分享书籍。|spend time 后动词加 ing|动词搭配|rt60-4
6|0|She got better at _ a poem.|writing|write|她更擅长写诗了。|介词后动词用 ing 形式|动词搭配|rt60-5
6|0|Can you tell me where the museum _?|is|are|你能告诉我博物馆在哪儿吗？|单数地点，谓语动词用 is|地点从句|rt60-6
6|0|Her glove is as _ as mine.|new|newer|她的手套和我的一样新。|两个 as 之间用形容词原形|同级比较|rt60-7
6|0|My puppet is not as _ as yours.|big|bigger|我的手偶没有你的大。|as 后面用原级|同级比较|rt60-8
6|0|Is the scientist as _ as your uncle?|tall|taller|这位科学家和你叔叔一样高吗？|as 与 as 之间不用比较级|同级比较|rt60-9
6|0|When I was six, my neighbor _ here.|lived|lives|我六岁时邻居住在这里。|when 引导过去的时间|动词变化|rt60-10
6|0|That notebook by the door must be _.|theirs|their|门边的笔记本一定是他们的。|后面没有名词，选独立形式|物主代词|rt60-11
6|0|Please remind me _ learn a song.|to|of|请提醒我学唱歌。|提醒某人做某事，用 to|不定式|rt60-12
6|0|It is fun to _ maps with others.|read|reading|和别人一起看地图很有趣。|It is fun to 后用原形|不定式|rt60-13
6|0|We rested instead of _ a map.|drawing|draw|我们没画地图，改为休息。|instead of 后动词加 ing|动词搭配|rt60-14
6|0|She has as _ strawberries as I do.|many|much|她和我的草莓一样多。|复数名词前面用 as many|数量比较|rt60-15
6|0|We need as _ bread as they do.|much|many|我们需要的面包和他们一样多。|不可数名词前面用 as much|数量比较|rt60-16
6|0|I bought a new magazine for _.|them|they|我给他们买了新杂志。|介词后用宾格 them|宾格搭配|rt60-17
6|0|Only one of the painters _ French.|speaks|speak|只有一位油画家会说法语。|one 是单数，动词要变形|主谓关系|rt60-18
6|0|Who taught you to _ the zoo?|visit|visited|谁教你逛动物园的？|teach 加人后接 to 加原形|动词搭配|rt60-19
6|0|Last year my best friend _ a song.|taught|teaches|去年我的好朋友教唱歌了。|last year 表示已经过去|动作顺序|rt60-0
6|0|We _ camping when we were in Spain.|went|go|我们在西班牙时去露营了。|when 后面的事已经发生|过去经历|rt60-1
6|0|When did your team _ a key?|lose|lost|你们队是什么时候丢钥匙的？|did 后面的动作要用原形|过去经历|rt60-2
6|0|We worked together _ invent a game.|to|of|我们合作发明游戏。|共同做某事用 to 接动作|动词搭配|rt60-3
6|0|I spent some time _ rainwater.|collecting|collect|我花了点时间收集雨水。|spend time 后动词加 ing|动词搭配|rt60-4
6|0|She got better at _ the book.|opening|open|她更擅长打开书了。|介词后动词用 ing 形式|动词搭配|rt60-5
6|0|Can you tell me where the playground _?|is|are|你能告诉我操场在哪儿吗？|单数地点，谓语动词用 is|地点从句|rt60-6
6|0|Her shoe is as _ as mine.|new|newer|她的鞋和我的一样新。|两个 as 之间用形容词原形|同级比较|rt60-7
6|0|My drum is not as _ as yours.|big|bigger|我的鼓没有你的大。|as 后面用原级|同级比较|rt60-8
6|0|Is the artist as _ as your uncle?|tall|taller|这位画家和你叔叔一样高吗？|as 与 as 之间不用比较级|同级比较|rt60-9
6|0|When I was six, my cousin _ here.|lived|lives|我六岁时表弟住在这里。|when 引导过去的时间|动词变化|rt60-10
6|0|That camera by the door must be _.|theirs|their|门边的相机一定是他们的。|后面没有名词，选独立形式|物主代词|rt60-11
6|0|Please remind me _ clean the kitchen.|to|of|请提醒我打扫厨房。|提醒某人做某事，用 to|不定式|rt60-12
6|0|It is fun to _ cakes with others.|make|making|和别人一起做蛋糕很有趣。|It is fun to 后用原形|不定式|rt60-13
6|0|We rested instead of _ a tree.|climbing|climb|我们没爬树，改为休息。|instead of 后动词加 ing|动词搭配|rt60-14
6|0|She has as _ pizzas as I do.|many|much|她和我的披萨一样多。|复数名词前面用 as many|数量比较|rt60-15
6|0|We need as _ cheese as they do.|much|many|我们需要的奶酪和他们一样多。|不可数名词前面用 as much|数量比较|rt60-16
6|0|I bought a new bag for _.|them|they|我给他们买了新包。|介词后用宾格 them|宾格搭配|rt60-17
6|0|Only one of the dancers _ French.|speaks|speak|只有一位舞者会说法语。|one 是单数，动词要变形|主谓关系|rt60-18
6|0|Who taught you to _ a ball?|catch|caught|谁教你接球的？|teach 加人后接 to 加原形|动词搭配|rt60-19
6|0|Last year my best friend _ a game.|invented|invents|去年我的好朋友发明游戏了。|last year 表示已经过去|动作顺序|rt60-0
6|0|We _ a farm when we were in Spain.|visited|visit|我们在西班牙时参观农场了。|when 后面的事已经发生|过去经历|rt60-1
6|0|When did your team _ a lion?|draw|drew|你们队是什么时候画狮子的？|did 后面的动作要用原形|过去经历|rt60-2
6|0|We worked together _ design a robot.|to|of|我们合作设计机器人。|共同做某事用 to 接动作|动词搭配|rt60-3
6|0|I spent some time _ insects.|studying|study|我花了点时间研究昆虫。|spend time 后动词加 ing|动词搭配|rt60-4
6|0|She got better at _ magic.|doing|do|她更擅长变魔术了。|介词后动词用 ing 形式|动词搭配|rt60-5
6|0|Can you tell me where the zoo _?|is|are|你能告诉我动物园在哪儿吗？|单数地点，谓语动词用 is|地点从句|rt60-6
6|0|Her box is as _ as mine.|new|newer|她的盒子和我的一样新。|两个 as 之间用形容词原形|同级比较|rt60-7
6|0|My toy car is not as _ as yours.|big|bigger|我的玩具车没有你的大。|as 后面用原级|同级比较|rt60-8
6|0|Is the driver as _ as your uncle?|tall|taller|这位司机和你叔叔一样高吗？|as 与 as 之间不用比较级|同级比较|rt60-9
6|0|When I was six, my sister _ here.|lived|lives|我六岁时姐姐住在这里。|when 引导过去的时间|动词变化|rt60-10
6|0|That watch by the door must be _.|theirs|their|门边的手表一定是他们的。|后面没有名词，选独立形式|物主代词|rt60-11
6|0|Please remind me _ make lunch.|to|of|请提醒我做午饭。|提醒某人做某事，用 to|不定式|rt60-12
6|0|It is fun to _ chess with others.|play|playing|和别人一起下国际象棋很有趣。|It is fun to 后用原形|不定式|rt60-13
6|0|We rested instead of _ tennis.|playing|play|我们没打网球，改为休息。|instead of 后动词加 ing|动词搭配|rt60-14
6|0|She has as _ dumplings as I do.|many|much|她和我的饺子一样多。|复数名词前面用 as many|数量比较|rt60-15
6|0|We need as _ soup as they do.|much|many|我们需要的汤和他们一样多。|不可数名词前面用 as much|数量比较|rt60-16
6|0|I bought a new model for _.|them|they|我给他们买了新模型。|介词后用宾格 them|宾格搭配|rt60-17
6|0|Only one of the guides _ French.|speaks|speak|只有一位导游会说法语。|one 是单数，动词要变形|主谓关系|rt60-18
6|0|Who taught you to _ stories?|write|wrote|谁教你写故事的？|teach 加人后接 to 加原形|动词搭配|rt60-19
6|0|Last year my best friend _ a comet.|saw|sees|去年我的好朋友看到彗星了。|last year 表示已经过去|动作顺序|rt60-0
6|0|We _ a map when we were in Spain.|drew|draw|我们在西班牙时画地图了。|when 后面的事已经发生|过去经历|rt60-1
6|0|When did your team _ a test?|take|took|你们队是什么时候参加测验的？|did 后面的动作要用原形|过去经历|rt60-2
6|0|We worked together _ learn a language.|to|of|我们合作学习一门语言。|共同做某事用 to 接动作|动词搭配|rt60-3
6|0|I spent some time _ a kite.|flying|fly|我花了点时间放风筝。|spend time 后动词加 ing|动词搭配|rt60-4
6|0|She got better at _ the board.|cleaning|clean|她更擅长擦黑板了。|介词后动词用 ing 形式|动词搭配|rt60-5
6|0|Can you tell me where the supermarket _?|is|are|你能告诉我超市在哪儿吗？|单数地点，谓语动词用 is|地点从句|rt60-6
6|0|Her jacket is as _ as mine.|new|newer|她的夹克和我的一样新。|两个 as 之间用形容词原形|同级比较|rt60-7
6|0|My doll is not as _ as yours.|big|bigger|我的玩偶没有你的大。|as 后面用原级|同级比较|rt60-8
6|0|Is the firefighter as _ as your uncle?|tall|taller|这位消防员和你叔叔一样高吗？|as 与 as 之间不用比较级|同级比较|rt60-9
6|0|When I was six, my aunt _ here.|lived|lives|我六岁时阿姨住在这里。|when 引导过去的时间|动词变化|rt60-10
6|0|That mask by the door must be _.|theirs|their|门边的面罩一定是他们的。|后面没有名词，选独立形式|物主代词|rt60-11
6|0|Please remind me _ help a friend.|to|of|请提醒我帮助朋友。|提醒某人做某事，用 to|不定式|rt60-12
6|0|It is fun to _ the trash with others.|sort|sorting|和别人一起分类垃圾很有趣。|It is fun to 后用原形|不定式|rt60-13
6|0|We rested instead of _ maps.|reading|read|我们没看地图，改为休息。|instead of 后动词加 ing|动词搭配|rt60-14
6|0|She has as _ cakes as I do.|many|much|她和我的蛋糕一样多。|复数名词前面用 as many|数量比较|rt60-15
6|0|We need as _ water as they do.|much|many|我们需要的水和他们一样多。|不可数名词前面用 as much|数量比较|rt60-16
6|0|I bought a new card for _.|them|they|我给他们买了新卡片。|介词后用宾格 them|宾格搭配|rt60-17
6|0|Only one of the doctors _ French.|speaks|speak|只有一位医生会说法语。|one 是单数，动词要变形|主谓关系|rt60-18
6|0|Who taught you to _ a tree?|climb|climbed|谁教你爬树的？|teach 加人后接 to 加原形|动词搭配|rt60-19
6|0|Last year my best friend _ a shell.|found|finds|去年我的好朋友找到贝壳了。|last year 表示已经过去|动作顺序|rt60-0
6|0|We _ a gift when we were in Spain.|bought|buy|我们在西班牙时买礼物了。|when 后面的事已经发生|过去经历|rt60-1
6|0|We worked together _ collect rainwater.|to|of|我们合作收集雨水。|共同做某事用 to 接动作|动词搭配|rt60-3
6|0|I spent some time _ up litter.|picking|pick|我花了点时间捡垃圾。|spend time 后动词加 ing|动词搭配|rt60-4
6|0|She got better at _ math.|studying|study|她更擅长学数学了。|介词后动词用 ing 形式|动词搭配|rt60-5
6|0|Can you tell me where the library _?|is|are|你能告诉我图书馆在哪儿吗？|单数地点，谓语动词用 is|地点从句|rt60-6
6|0|Her sticker is as _ as mine.|new|newer|她的贴纸和我的一样新。|两个 as 之间用形容词原形|同级比较|rt60-7
6|0|My robot is not as _ as yours.|big|bigger|我的机器人没有你的大。|as 后面用原级|同级比较|rt60-8
6|0|Is the designer as _ as your uncle?|tall|taller|这位设计师和你叔叔一样高吗？|as 与 as 之间不用比较级|同级比较|rt60-9
6|0|When I was six, my uncle _ here.|lived|lives|我六岁时叔叔住在这里。|when 引导过去的时间|动词变化|rt60-10
6|0|That glove by the door must be _.|theirs|their|门边的手套一定是他们的。|后面没有名词，选独立形式|物主代词|rt60-11
6|0|Please remind me _ set the table.|to|of|请提醒我摆餐具。|提醒某人做某事，用 to|不定式|rt60-12
6|0|It is fun to _ the drums with others.|play|playing|和别人一起打鼓很有趣。|It is fun to 后用原形|不定式|rt60-13
6|0|We rested instead of _ outside.|playing|play|我们没在外面玩，改为休息。|instead of 后动词加 ing|动词搭配|rt60-14
6|0|She has as _ cucumbers as I do.|many|much|她和我的黄瓜一样多。|复数名词前面用 as many|数量比较|rt60-15
6|0|We need as _ coconut water as they do.|much|many|我们需要的椰子水和他们一样多。|不可数名词前面用 as much|数量比较|rt60-16
6|0|I bought a new video for _.|them|they|我给他们买了新视频。|介词后用宾格 them|宾格搭配|rt60-17
6|0|Only one of the engineers _ French.|speaks|speak|只有一位工程师会说法语。|one 是单数，动词要变形|主谓关系|rt60-18
6|1|If my grandpa _, tell me right away.|calls|call|我的爷爷来电就立刻告诉我。|if 后一般现在时，一个人用 calls|条件句|rt61-0
6|1|Call me when you _ the airport.|reach|reaches|你到机场时给我打电话。|we 后面动词用原形|时间从句|rt61-1
6|1|We will wait until the designer _.|arrives|arrive|我们会等到这位设计师来。|等一个人，用 arrives|时间从句|rt61-2
6|1|Will you help if I _ the clothes?|fold|folds|如果我叠衣服你会帮忙吗？|if 后看主语，第一人称用原形|条件句|rt61-3
6|1|I will watch when she _ chess.|plays|will play|她下国际象棋时我会看。|表将来，when 后用一般现在时|时间从句|rt61-4
6|1|If he _ bottles, I will help.|recycles|recycle|如果他回收瓶子我就会帮忙。|if 后面用一般现在时|条件句|rt61-5
6|1|We bought _ bananas than last time.|fewer|little|我们买的香蕉比上次少。|可数名词复数用 fewer|数量比较|rt61-6
6|1|My friend has _ notebooks than I do.|fewer|few|我朋友的笔记本比我的少。|复数名词前用 fewer|数量比较|rt61-7
6|1|We have _ bread than we need.|less|fewer|我们的面包比需要的少。|不可数名词前用 less|数量比较|rt61-8
6|1|They used _ pork than before.|less|fewer|他们用的猪肉比以前少。|不能逐件数，选 less|数量比较|rt61-9
6|1|We need _ drums than they do.|more|many|我们需要的鼓比他们多。|比较数量用 more|数量比较|rt61-10
6|1|They helped us _ a puzzle last week.|do|doing|他们上周帮我们拼拼图。|动词 help 后可以用原形|动词搭配|rt61-11
6|1|We look forward to _ camping.|going|go|我们期待去露营。|表示期待时 to 后动词加 ing|动词搭配|rt61-12
6|1|I would rather _ a hill than stay home.|climb|climbing|我宁愿爬山也不想待在家。|would rather 后面用原形|动词搭配|rt61-13
6|1|How did you manage to _ a game?|invent|invented|你是怎样成功发明游戏的？|did 后面用动词原形|过去问句|rt61-14
6|1|Do you know why my dad _ late?|is|are|你知道我的爸爸为什么迟到吗？|句中问句先放主语再放动词|句中问句|rt61-15
6|1|Do you know how far the shop _?|is|are|你知道商店有多远吗？|地点是单数，动词用 is|句中问句|rt61-16
6|1|How did you get interested _ hockey?|in|of|你怎么对冰球产生兴趣的？|interested in 对…感兴趣|介词搭配|rt61-17
6|1|We need time in order to _ the trash.|sort|sorts|为了分类垃圾我们需要时间。|in order to 后接原形|目的表达|rt61-18
6|1|It rained while she was _ the clothes.|folding|folded|她叠衣服时下雨了。|while 提示过去正在进行|时间从句|rt61-19
6|1|If my grandma _, tell me right away.|calls|call|我的奶奶来电就立刻告诉我。|if 后一般现在时，一个人用 calls|条件句|rt61-0
6|1|Call me when you _ the library.|reach|reaches|你到图书馆时给我打电话。|we 后面动词用原形|时间从句|rt61-1
6|1|We will wait until the player _.|arrives|arrive|我们会等到这位选手来。|等一个人，用 arrives|时间从句|rt61-2
6|1|Will you help if I _ math?|study|studies|如果我学数学你会帮忙吗？|if 后看主语，第一人称用原形|条件句|rt61-3
6|1|I will watch when she _ cats.|draws|will draw|她画猫时我会看。|表将来，when 后用一般现在时|时间从句|rt61-4
6|1|If he _ dinner, I will help.|cooks|cook|如果他做晚饭我就会帮忙。|if 后面用一般现在时|条件句|rt61-5
6|1|We bought _ coconuts than last time.|fewer|little|我们买的椰子比上次少。|可数名词复数用 fewer|数量比较|rt61-6
6|1|My friend has _ projects than I do.|fewer|few|我朋友的项目比我的少。|复数名词前用 fewer|数量比较|rt61-7
6|1|We have _ meat than we need.|less|fewer|我们的肉比需要的少。|不可数名词前用 less|数量比较|rt61-8
6|1|They used _ cheese than before.|less|fewer|他们用的奶酪比以前少。|不能逐件数，选 less|数量比较|rt61-9
6|1|We need _ wallets than they do.|more|many|我们需要的钱包比他们多。|比较数量用 more|数量比较|rt61-10
6|1|They helped us _ a language last week.|learn|learning|他们上周帮我们学习一门语言。|动词 help 后可以用原形|动词搭配|rt61-11
6|1|We look forward to _ a boat.|painting|paint|我们期待给小船刷漆。|表示期待时 to 后动词加 ing|动词搭配|rt61-12
6|1|I would rather _ a tower than stay home.|build|building|我宁愿搭高塔也不想待在家。|would rather 后面用原形|动词搭配|rt61-13
6|1|How did you manage to _ a mistake?|make|made|你是怎样成功犯错的？|did 后面用动词原形|过去问句|rt61-14
6|1|Do you know why my little brother _ late?|is|are|你知道我的弟弟为什么迟到吗？|句中问句先放主语再放动词|句中问句|rt61-15
6|1|Do you know how far the bookstore _?|is|are|你知道书店有多远吗？|地点是单数，动词用 is|句中问句|rt61-16
6|1|How did you get interested _ art?|in|of|你怎么对美术产生兴趣的？|interested in 对…感兴趣|介词搭配|rt61-17
6|1|We need time in order to _ a model.|make|makes|为了做模型我们需要时间。|in order to 后接原形|目的表达|rt61-18
6|1|It rained while she was _ the windows.|cleaning|cleaned|她擦窗户时下雨了。|while 提示过去正在进行|时间从句|rt61-19
6|1|If my brother _, tell me right away.|calls|call|我的哥哥来电就立刻告诉我。|if 后一般现在时，一个人用 calls|条件句|rt61-0
6|1|Call me when you _ the theater.|reach|reaches|你到剧院时给我打电话。|we 后面动词用原形|时间从句|rt61-1
6|1|We will wait until the teacher _.|arrives|arrive|我们会等到这位老师来。|等一个人，用 arrives|时间从句|rt61-2
6|1|Will you help if I _ out the trash?|take|takes|如果我倒垃圾你会帮忙吗？|if 后看主语，第一人称用原形|条件句|rt61-3
6|1|I will watch when she _ outside.|plays|will play|她在外面玩时我会看。|表将来，when 后用一般现在时|时间从句|rt61-4
6|1|If he _ bread, I will help.|bakes|bake|如果他烤面包我就会帮忙。|if 后面用一般现在时|条件句|rt61-5
6|1|We bought _ lemons than last time.|fewer|little|我们买的柠檬比上次少。|可数名词复数用 fewer|数量比较|rt61-6
6|1|My friend has _ books than I do.|fewer|few|我朋友的书比我的少。|复数名词前用 fewer|数量比较|rt61-7
6|1|We have _ yogurt than we need.|less|fewer|我们的酸奶比需要的少。|不可数名词前用 less|数量比较|rt61-8
6|1|They used _ salad than before.|less|fewer|他们用的沙拉比以前少。|不能逐件数，选 less|数量比较|rt61-9
6|1|We need _ backpacks than they do.|more|many|我们需要的背包比他们多。|比较数量用 more|数量比较|rt61-10
6|1|They helped us _ to dive last week.|learn|learning|他们上周帮我们学习潜水。|动词 help 后可以用原形|动词搭配|rt61-11
6|1|We look forward to _ a map.|drawing|draw|我们期待画地图。|表示期待时 to 后动词加 ing|动词搭配|rt61-12
6|1|I would rather _ a drone than stay home.|fly|flying|我宁愿操控无人机也不想待在家。|would rather 后面用原形|动词搭配|rt61-13
6|1|How did you manage to _ a postcard?|send|sent|你是怎样成功寄明信片的？|did 后面用动词原形|过去问句|rt61-14
6|1|Do you know why my best friend _ late?|is|are|你知道我的好朋友为什么迟到吗？|句中问句先放主语再放动词|句中问句|rt61-15
6|1|Do you know how far the station _?|is|are|你知道车站有多远吗？|地点是单数，动词用 is|句中问句|rt61-16
6|1|How did you get interested _ computer science?|in|of|你怎么对计算机科学产生兴趣的？|interested in 对…感兴趣|介词搭配|rt61-17
6|1|We need time in order to _ a question.|ask|asks|为了提问我们需要时间。|in order to 后接原形|目的表达|rt61-18
6|1|It rained while she was _ a joke.|telling|told|她讲笑话时下雨了。|while 提示过去正在进行|时间从句|rt61-19
6|1|If my little brother _, tell me right away.|calls|call|我的弟弟来电就立刻告诉我。|if 后一般现在时，一个人用 calls|条件句|rt61-0
6|1|Call me when you _ the science museum.|reach|reaches|你到科技馆时给我打电话。|we 后面动词用原形|时间从句|rt61-1
6|1|We will wait until the runner _.|arrives|arrive|我们会等到这位跑步选手来。|等一个人，用 arrives|时间从句|rt61-2
6|1|Will you help if I _ the board?|clean|cleans|如果我擦黑板你会帮忙吗？|if 后看主语，第一人称用原形|条件句|rt61-3
6|1|I will watch when she _ cakes.|makes|will make|她做蛋糕时我会看。|表将来，when 后用一般现在时|时间从句|rt61-4
6|1|If he _ energy, I will help.|saves|save|如果他节约能源我就会帮忙。|if 后面用一般现在时|条件句|rt61-5
6|1|We bought _ cucumbers than last time.|fewer|little|我们买的黄瓜比上次少。|可数名词复数用 fewer|数量比较|rt61-6
6|1|My friend has _ videos than I do.|fewer|few|我朋友的视频比我的少。|复数名词前用 fewer|数量比较|rt61-7
6|1|We have _ milk than we need.|less|fewer|我们的牛奶比需要的少。|不可数名词前用 less|数量比较|rt61-8
6|1|They used _ rice than before.|less|fewer|他们用的米饭比以前少。|不能逐件数，选 less|数量比较|rt61-9
6|1|We need _ toy boats than they do.|more|many|我们需要的玩具船比他们多。|比较数量用 more|数量比较|rt61-10
6|1|They helped us _ a question last week.|ask|asking|他们上周帮我们提问。|动词 help 后可以用原形|动词搭配|rt61-11
6|1|We look forward to _ hiking.|going|go|我们期待去徒步。|表示期待时 to 后动词加 ing|动词搭配|rt61-12
6|1|I would rather _ a map than stay home.|draw|drawing|我宁愿画地图也不想待在家。|would rather 后面用原形|动词搭配|rt61-13
6|1|How did you manage to _ a key?|lose|lost|你是怎样成功丢钥匙的？|did 后面用动词原形|过去问句|rt61-14
6|1|Do you know why my little sister _ late?|is|are|你知道我的妹妹为什么迟到吗？|句中问句先放主语再放动词|句中问句|rt61-15
6|1|Do you know how far the garden _?|is|are|你知道花园有多远吗？|地点是单数，动词用 is|句中问句|rt61-16
6|1|How did you get interested _ French?|in|of|你怎么对法语产生兴趣的？|interested in 对…感兴趣|介词搭配|rt61-17
6|1|We need time in order to _ insects.|study|studies|为了研究昆虫我们需要时间。|in order to 后接原形|目的表达|rt61-18
6|1|It rained while she was _ dinner.|cooking|cooked|她做晚饭时下雨了。|while 提示过去正在进行|时间从句|rt61-19
6|1|If my mom _, tell me right away.|calls|call|我的妈妈来电就立刻告诉我。|if 后一般现在时，一个人用 calls|条件句|rt61-0
6|1|Call me when you _ the art gallery.|reach|reaches|你到美术馆时给我打电话。|we 后面动词用原形|时间从句|rt61-1
6|1|We will wait until the engineer _.|arrives|arrive|我们会等到这位工程师来。|等一个人，用 arrives|时间从句|rt61-2
6|1|Will you help if I _ a puzzle?|do|does|如果我拼拼图你会帮忙吗？|if 后看主语，第一人称用原形|条件句|rt61-3
6|1|I will watch when she _ a tree.|climbs|will climb|她爬树时我会看。|表将来，when 后用一般现在时|时间从句|rt61-4
6|1|If he _ less paper, I will help.|uses|use|如果他少用纸我就会帮忙。|if 后面用一般现在时|条件句|rt61-5
6|1|We bought _ eggs than last time.|fewer|little|我们买的鸡蛋比上次少。|可数名词复数用 fewer|数量比较|rt61-6
6|1|My friend has _ guidebooks than I do.|fewer|few|我朋友的指南比我的少。|复数名词前用 fewer|数量比较|rt61-7
6|1|We have _ hot chocolate than we need.|less|fewer|我们的热巧克力比需要的少。|不可数名词前用 less|数量比较|rt61-8
6|1|They used _ water than before.|less|fewer|他们用的水比以前少。|不能逐件数，选 less|数量比较|rt61-9
6|1|We need _ puzzles than they do.|more|many|我们需要的拼图比他们多。|比较数量用 more|数量比较|rt61-10
6|1|They helped us _ a race last week.|win|winning|他们上周帮我们赢得赛跑。|动词 help 后可以用原形|动词搭配|rt61-11
6|1|We look forward to _ a train.|taking|take|我们期待坐火车。|表示期待时 to 后动词加 ing|动词搭配|rt61-12
6|1|I would rather _ a game than stay home.|play|playing|我宁愿玩游戏也不想待在家。|would rather 后面用原形|动词搭配|rt61-13
6|1|How did you manage to _ a speech?|give|gave|你是怎样成功发表演讲的？|did 后面用动词原形|过去问句|rt61-14
6|1|Do you know why my neighbor _ late?|is|are|你知道我的邻居为什么迟到吗？|句中问句先放主语再放动词|句中问句|rt61-15
6|1|Do you know how far the music hall _?|is|are|你知道音乐厅有多远吗？|地点是单数，动词用 is|句中问句|rt61-16
6|1|How did you get interested _ history?|in|of|你怎么对历史产生兴趣的？|interested in 对…感兴趣|介词搭配|rt61-17
6|1|We need time in order to _ Chinese.|speak|speaks|为了说中文我们需要时间。|in order to 后接原形|目的表达|rt61-18
6|1|It rained while she was _ a song.|singing|sang|她唱歌时下雨了。|while 提示过去正在进行|时间从句|rt61-19
6|1|If my dad _, tell me right away.|calls|call|我的爸爸来电就立刻告诉我。|if 后一般现在时，一个人用 calls|条件句|rt61-0
6|1|Call me when you _ the bank.|reach|reaches|你到银行时给我打电话。|we 后面动词用原形|时间从句|rt61-1
6|1|We will wait until the coach _.|arrives|arrive|我们会等到这位教练来。|等一个人，用 arrives|时间从句|rt61-2
6|1|Will you help if I _ at home?|help|helps|如果我做家务你会帮忙吗？|if 后看主语，第一人称用原形|条件句|rt61-3
6|1|I will watch when she _ a movie.|watches|will watch|她看电影时我会看。|表将来，when 后用一般现在时|时间从句|rt61-4
6|1|If he _ the windows, I will help.|cleans|clean|如果他擦窗户我就会帮忙。|if 后面用一般现在时|条件句|rt61-5
6|1|We bought _ strawberries than last time.|fewer|little|我们买的草莓比上次少。|可数名词复数用 fewer|数量比较|rt61-6
6|1|My friend has _ erasers than I do.|fewer|few|我朋友的橡皮比我的少。|复数名词前用 fewer|数量比较|rt61-7
6|1|We have _ water than we need.|less|fewer|我们的水比需要的少。|不可数名词前用 less|数量比较|rt61-8
6|1|They used _ soup than before.|less|fewer|他们用的汤比以前少。|不能逐件数，选 less|数量比较|rt61-9
6|1|We need _ toy cars than they do.|more|many|我们需要的玩具车比他们多。|比较数量用 more|数量比较|rt61-10
6|1|They helped us _ Chinese last week.|speak|speaking|他们上周帮我们说中文。|动词 help 后可以用原形|动词搭配|rt61-11
6|1|We look forward to _ a whale.|seeing|see|我们期待看到鲸鱼。|表示期待时 to 后动词加 ing|动词搭配|rt61-12
6|1|I would rather _ a boat than stay home.|sail|sailing|我宁愿驾驶帆船也不想待在家。|would rather 后面用原形|动词搭配|rt61-13
6|1|How did you manage to _ a story?|tell|told|你是怎样成功讲故事的？|did 后面用动词原形|过去问句|rt61-14
6|1|Do you know why my friend _ late?|is|are|你知道我的朋友为什么迟到吗？|句中问句先放主语再放动词|句中问句|rt61-15
6|1|Do you know how far the school _?|is|are|你知道学校有多远吗？|地点是单数，动词用 is|句中问句|rt61-16
6|1|How did you get interested _ Spanish?|in|of|你怎么对西班牙语产生兴趣的？|interested in 对…感兴趣|介词搭配|rt61-17
6|1|We need time in order to _ bottles.|recycle|recycles|为了回收瓶子我们需要时间。|in order to 后接原形|目的表达|rt61-18
6|1|It rained while she was _ a ball.|catching|caught|她接球时下雨了。|while 提示过去正在进行|时间从句|rt61-19
6|1|If my cousin _, tell me right away.|calls|call|我的表弟来电就立刻告诉我。|if 后一般现在时，一个人用 calls|条件句|rt61-0
6|1|Call me when you _ the music hall.|reach|reaches|你到音乐厅时给我打电话。|we 后面动词用原形|时间从句|rt61-1
6|1|We will wait until the pianist _.|arrives|arrive|我们会等到这位钢琴家来。|等一个人，用 arrives|时间从句|rt61-2
6|1|Will you help if I _ the question?|answer|answers|如果我回答问题你会帮忙吗？|if 后看主语，第一人称用原形|条件句|rt61-3
6|1|I will watch when she _ a kite.|flies|will fly|她放风筝时我会看。|表将来，when 后用一般现在时|时间从句|rt61-4
6|1|If he _ the dog, I will help.|walks|walk|如果他遛狗我就会帮忙。|if 后面用一般现在时|条件句|rt61-5
6|1|We bought _ cakes than last time.|fewer|little|我们买的蛋糕比上次少。|可数名词复数用 fewer|数量比较|rt61-6
6|1|My friend has _ paintings than I do.|fewer|few|我朋友的油画比我的少。|复数名词前用 fewer|数量比较|rt61-7
6|1|We have _ salad than we need.|less|fewer|我们的沙拉比需要的少。|不可数名词前用 less|数量比较|rt61-8
6|1|They used _ ice cream than before.|less|fewer|他们用的冰淇淋比以前少。|不能逐件数，选 less|数量比较|rt61-9
6|1|We need _ ropes than they do.|more|many|我们需要的绳子比他们多。|比较数量用 more|数量比较|rt61-10
6|1|They helped us _ a video last week.|make|making|他们上周帮我们制作视频。|动词 help 后可以用原形|动词搭配|rt61-11
6|1|We look forward to _ a farm.|visiting|visit|我们期待参观农场。|表示期待时 to 后动词加 ing|动词搭配|rt61-12
6|1|I would rather _ a ball than stay home.|catch|catching|我宁愿接球也不想待在家。|would rather 后面用原形|动词搭配|rt61-13
6|1|How did you manage to _ a report?|write|wrote|你是怎样成功写报告的？|did 后面用动词原形|过去问句|rt61-14
6|1|Do you know why my sister _ late?|is|are|你知道我的姐姐为什么迟到吗？|句中问句先放主语再放动词|句中问句|rt61-15
6|1|Do you know how far the playground _?|is|are|你知道操场有多远吗？|地点是单数，动词用 is|句中问句|rt61-16
6|1|How did you get interested _ football?|in|of|你怎么对橄榄球产生兴趣的？|interested in 对…感兴趣|介词搭配|rt61-17
6|1|We need time in order to _ a friend.|help|helps|为了帮助朋友我们需要时间。|in order to 后接原形|目的表达|rt61-18
6|1|It rained while she was _ a tower.|building|built|她搭高塔时下雨了。|while 提示过去正在进行|时间从句|rt61-19
6|1|If my classmate _, tell me right away.|calls|call|我的同学来电就立刻告诉我。|if 后一般现在时，一个人用 calls|条件句|rt61-0
6|1|Call me when you _ the playground.|reach|reaches|你到操场时给我打电话。|we 后面动词用原形|时间从句|rt61-1
6|1|We will wait until the actor _.|arrives|arrive|我们会等到这位演员来。|等一个人，用 arrives|时间从句|rt61-2
6|1|Will you help if I _ the story?|finish|finishes|如果我写完故事你会帮忙吗？|if 后看主语，第一人称用原形|条件句|rt61-3
6|1|I will watch when she _ stories.|tells|will tell|她讲故事时我会看。|表将来，when 后用一般现在时|时间从句|rt61-4
6|1|If he _ rainwater, I will help.|collects|collect|如果他收集雨水我就会帮忙。|if 后面用一般现在时|条件句|rt61-5
6|1|We bought _ apples than last time.|fewer|little|我们买的苹果比上次少。|可数名词复数用 fewer|数量比较|rt61-6
6|1|My friend has _ calendars than I do.|fewer|few|我朋友的日历比我的少。|复数名词前用 fewer|数量比较|rt61-7
6|1|They used _ meat than before.|less|fewer|他们用的肉比以前少。|不能逐件数，选 less|数量比较|rt61-9
6|1|We need _ blocks than they do.|more|many|我们需要的积木比他们多。|比较数量用 more|数量比较|rt61-10
6|1|They helped us _ a museum last week.|visit|visiting|他们上周帮我们参观博物馆。|动词 help 后可以用原形|动词搭配|rt61-11
6|1|We look forward to _ a tower.|building|build|我们期待搭高塔。|表示期待时 to 后动词加 ing|动词搭配|rt61-12
6|1|I would rather _ a whale than stay home.|see|seeing|我宁愿看到鲸鱼也不想待在家。|would rather 后面用原形|动词搭配|rt61-13
6|1|How did you manage to _ a team?|join|joined|你是怎样成功加入队伍的？|did 后面用动词原形|过去问句|rt61-14
6|1|Do you know why my teacher _ late?|is|are|你知道我的老师为什么迟到吗？|句中问句先放主语再放动词|句中问句|rt61-15
6|1|Do you know how far the hotel _?|is|are|你知道酒店有多远吗？|地点是单数，动词用 is|句中问句|rt61-16
6|1|How did you get interested _ biology?|in|of|你怎么对生物产生兴趣的？|interested in 对…感兴趣|介词搭配|rt61-17
6|1|We need time in order to _ for trees.|care|cares|为了养护树木我们需要时间。|in order to 后接原形|目的表达|rt61-18
6|1|It rained while she was _ the plants.|watering|watered|她给植物浇水时下雨了。|while 提示过去正在进行|时间从句|rt61-19
6|1|If my best friend _, tell me right away.|calls|call|我的好朋友来电就立刻告诉我。|if 后一般现在时，一个人用 calls|条件句|rt61-0
6|1|Call me when you _ the harbor.|reach|reaches|你到海港时给我打电话。|we 后面动词用原形|时间从句|rt61-1
6|1|We will wait until the artist _.|arrives|arrive|我们会等到这位画家来。|等一个人，用 arrives|时间从句|rt61-2
6|1|Will you help if I _ a friend?|help|helps|如果我帮助朋友你会帮忙吗？|if 后看主语，第一人称用原形|条件句|rt61-3
6|1|I will watch when she _ a joke.|tells|will tell|她讲笑话时我会看。|表将来，when 后用一般现在时|时间从句|rt61-4
6|1|If he _ the birds, I will help.|feeds|feed|如果他喂鸟我就会帮忙。|if 后面用一般现在时|条件句|rt61-5
6|1|We bought _ hot dogs than last time.|fewer|little|我们买的热狗比上次少。|可数名词复数用 fewer|数量比较|rt61-6
6|1|My friend has _ reports than I do.|fewer|few|我朋友的报告比我的少。|复数名词前用 fewer|数量比较|rt61-7
6|1|We have _ soup than we need.|less|fewer|我们的汤比需要的少。|不可数名词前用 less|数量比较|rt61-8
6|1|They used _ yogurt than before.|less|fewer|他们用的酸奶比以前少。|不能逐件数，选 less|数量比较|rt61-9
6|1|We need _ masks than they do.|more|many|我们需要的面罩比他们多。|比较数量用 more|数量比较|rt61-10
6|1|They helped us _ a letter last week.|write|writing|他们上周帮我们写信。|动词 help 后可以用原形|动词搭配|rt61-11
6|1|We look forward to _ a kite.|making|make|我们期待做风筝。|表示期待时 to 后动词加 ing|动词搭配|rt61-12
6|1|I would rather _ camping than stay home.|go|going|我宁愿去露营也不想待在家。|would rather 后面用原形|动词搭配|rt61-13
6|1|How did you manage to _ a language?|learn|learned|你是怎样成功学习一门语言的？|did 后面用动词原形|过去问句|rt61-14
6|1|Do you know why my classmate _ late?|is|are|你知道我的同学为什么迟到吗？|句中问句先放主语再放动词|句中问句|rt61-15
6|1|Do you know how far the post office _?|is|are|你知道邮局有多远吗？|地点是单数，动词用 is|句中问句|rt61-16
6|1|How did you get interested _ volleyball?|in|of|你怎么对排球产生兴趣的？|interested in 对…感兴趣|介词搭配|rt61-17
6|1|We need time in order to _ the board.|clean|cleans|为了擦黑板我们需要时间。|in order to 后接原形|目的表达|rt61-18
6|1|It rained while she was _ apples.|picking|picked|她摘苹果时下雨了。|while 提示过去正在进行|时间从句|rt61-19
6|1|If my sister _, tell me right away.|calls|call|我的姐姐来电就立刻告诉我。|if 后一般现在时，一个人用 calls|条件句|rt61-0
6|1|Call me when you _ the swimming pool.|reach|reaches|你到游泳池时给我打电话。|we 后面动词用原形|时间从句|rt61-1
6|1|We will wait until the nurse _.|arrives|arrive|我们会等到这位护士来。|等一个人，用 arrives|时间从句|rt61-2
6|1|Will you help if I _ the dog?|walk|walks|如果我遛狗你会帮忙吗？|if 后看主语，第一人称用原形|条件句|rt61-3
6|1|I will watch when she _ English.|speaks|will speak|她说英语时我会看。|表将来，when 后用一般现在时|时间从句|rt61-4
6|1|If he _ the trash, I will help.|sorts|sort|如果他分类垃圾我就会帮忙。|if 后面用一般现在时|条件句|rt61-5
6|1|We bought _ oranges than last time.|fewer|little|我们买的橙子比上次少。|可数名词复数用 fewer|数量比较|rt61-6
6|1|My friend has _ pencil cases than I do.|fewer|few|我朋友的铅笔盒比我的少。|复数名词前用 fewer|数量比较|rt61-7
6|1|We have _ butter than we need.|less|fewer|我们的黄油比需要的少。|不可数名词前用 less|数量比较|rt61-8
6|1|They used _ honey than before.|less|fewer|他们用的蜂蜜比以前少。|不能逐件数，选 less|数量比较|rt61-9
6|1|We need _ toy trains than they do.|more|many|我们需要的玩具火车比他们多。|比较数量用 more|数量比较|rt61-10
6|1|They helped us _ a bridge last week.|build|building|他们上周帮我们建桥。|动词 help 后可以用原形|动词搭配|rt61-11
6|1|We look forward to _ a bridge.|crossing|cross|我们期待过桥。|表示期待时 to 后动词加 ing|动词搭配|rt61-12
6|1|I would rather _ a tree than stay home.|climb|climbing|我宁愿爬树也不想待在家。|would rather 后面用原形|动词搭配|rt61-13
6|1|How did you manage to _ a lion?|draw|drew|你是怎样成功画狮子的？|did 后面用动词原形|过去问句|rt61-14
6|1|Do you know why my grandpa _ late?|is|are|你知道我的爷爷为什么迟到吗？|句中问句先放主语再放动词|句中问句|rt61-15
6|1|Do you know how far the market _?|is|are|你知道市场有多远吗？|地点是单数，动词用 is|句中问句|rt61-16
6|1|How did you get interested _ table tennis?|in|of|你怎么对乒乓球产生兴趣的？|interested in 对…感兴趣|介词搭配|rt61-17
6|1|We need time in order to _ the story.|finish|finishes|为了写完故事我们需要时间。|in order to 后接原形|目的表达|rt61-18
6|1|It rained while she was _ a tree.|climbing|climbed|她爬树时下雨了。|while 提示过去正在进行|时间从句|rt61-19
6|1|If my friend _, tell me right away.|calls|call|我的朋友来电就立刻告诉我。|if 后一般现在时，一个人用 calls|条件句|rt61-0
6|1|Call me when you _ the supermarket.|reach|reaches|你到超市时给我打电话。|we 后面动词用原形|时间从句|rt61-1
6|1|We will wait until the writer _.|arrives|arrive|我们会等到这位作家来。|等一个人，用 arrives|时间从句|rt61-2
6|1|Will you help if I _ the car?|wash|washes|如果我洗车你会帮忙吗？|if 后看主语，第一人称用原形|条件句|rt61-3
6|1|I will watch when she _ a gift.|buys|will buy|她买礼物时我会看。|表将来，when 后用一般现在时|时间从句|rt61-4
6|1|If he _ the car, I will help.|washes|wash|如果他洗车我就会帮忙。|if 后面用一般现在时|条件句|rt61-5
6|1|We bought _ onions than last time.|fewer|little|我们买的洋葱比上次少。|可数名词复数用 fewer|数量比较|rt61-6
6|1|My friend has _ newspapers than I do.|fewer|few|我朋友的报纸比我的少。|复数名词前用 fewer|数量比较|rt61-7
6|1|We have _ tea than we need.|less|fewer|我们的茶比需要的少。|不可数名词前用 less|数量比较|rt61-8
6|1|They used _ chicken than before.|less|fewer|他们用的鸡肉比以前少。|不能逐件数，选 less|数量比较|rt61-9
6|1|We need _ envelopes than they do.|more|many|我们需要的信封比他们多。|比较数量用 more|数量比较|rt61-10
6|1|They helped us _ the story last week.|finish|finishing|他们上周帮我们写完故事。|动词 help 后可以用原形|动词搭配|rt61-11
6|1|We look forward to _ outside.|playing|play|我们期待在外面玩。|表示期待时 to 后动词加 ing|动词搭配|rt61-12
6|1|I would rather _ a song than stay home.|sing|singing|我宁愿唱歌也不想待在家。|would rather 后面用原形|动词搭配|rt61-13
6|1|How did you manage to _ a comet?|see|saw|你是怎样成功看到彗星的？|did 后面用动词原形|过去问句|rt61-14
6|1|Do you know why my aunt _ late?|is|are|你知道我的阿姨为什么迟到吗？|句中问句先放主语再放动词|句中问句|rt61-15
6|1|Do you know how far the park _?|is|are|你知道公园有多远吗？|地点是单数，动词用 is|句中问句|rt61-16
6|1|How did you get interested _ baseball?|in|of|你怎么对棒球产生兴趣的？|interested in 对…感兴趣|介词搭配|rt61-17
6|1|We need time in order to _ a letter.|write|writes|为了写信我们需要时间。|in order to 后接原形|目的表达|rt61-18
6|1|It rained while she was _ the birds.|feeding|fed|她喂鸟时下雨了。|while 提示过去正在进行|时间从句|rt61-19
6|1|If my little sister _, tell me right away.|calls|call|我的妹妹来电就立刻告诉我。|if 后一般现在时，一个人用 calls|条件句|rt61-0
6|1|Call me when you _ the farm.|reach|reaches|你到农场时给我打电话。|we 后面动词用原形|时间从句|rt61-1
6|1|We will wait until the worker _.|arrives|arrive|我们会等到这位工人来。|等一个人，用 arrives|时间从句|rt61-2
6|1|Will you help if I _ the table?|set|sets|如果我摆餐具你会帮忙吗？|if 后看主语，第一人称用原形|条件句|rt61-3
6|1|I will watch when she _ apples.|picks|will pick|她摘苹果时我会看。|表将来，when 后用一般现在时|时间从句|rt61-4
6|1|If he _ lunch, I will help.|makes|make|如果他做午饭我就会帮忙。|if 后面用一般现在时|条件句|rt61-5
6|1|We bought _ hamburgers than last time.|fewer|little|我们买的汉堡比上次少。|可数名词复数用 fewer|数量比较|rt61-6
6|1|My friend has _ crayons than I do.|fewer|few|我朋友的蜡笔比我的少。|复数名词前用 fewer|数量比较|rt61-7
6|1|We have _ cheese than we need.|less|fewer|我们的奶酪比需要的少。|不可数名词前用 less|数量比较|rt61-8
6|1|They used _ bread than before.|less|fewer|他们用的面包比以前少。|不能逐件数，选 less|数量比较|rt61-9
6|1|We need _ flashlights than they do.|more|many|我们需要的手电筒比他们多。|比较数量用 more|数量比较|rt61-10
6|1|They helped us _ a cave last week.|discover|discovering|他们上周帮我们发现山洞。|动词 help 后可以用原形|动词搭配|rt61-11
6|1|We look forward to _ the zoo.|visiting|visit|我们期待逛动物园。|表示期待时 to 后动词加 ing|动词搭配|rt61-12
6|1|I would rather _ outside than stay home.|play|playing|我宁愿在外面玩也不想待在家。|would rather 后面用原形|动词搭配|rt61-13
6|1|How did you manage to _ a shell?|find|found|你是怎样成功找到贝壳的？|did 后面用动词原形|过去问句|rt61-14
6|1|Do you know why my mom _ late?|is|are|你知道我的妈妈为什么迟到吗？|句中问句先放主语再放动词|句中问句|rt61-15
6|1|Do you know how far the harbor _?|is|are|你知道海港有多远吗？|地点是单数，动词用 is|句中问句|rt61-16
6|1|How did you get interested _ music?|in|of|你怎么对音乐产生兴趣的？|interested in 对…感兴趣|介词搭配|rt61-17
6|1|We need time in order to _ bikes.|repair|repairs|为了修理自行车我们需要时间。|in order to 后接原形|目的表达|rt61-18
6|1|It rained while she was _ outside.|playing|played|她在外面玩时下雨了。|while 提示过去正在进行|时间从句|rt61-19
6|1|If my aunt _, tell me right away.|calls|call|我的阿姨来电就立刻告诉我。|if 后一般现在时，一个人用 calls|条件句|rt61-0
6|1|Call me when you _ the bookstore.|reach|reaches|你到书店时给我打电话。|we 后面动词用原形|时间从句|rt61-1
6|1|We will wait until the sailor _.|arrives|arrive|我们会等到这位水手来。|等一个人，用 arrives|时间从句|rt61-2
6|1|Will you help if I _ a poem?|write|writes|如果我写诗你会帮忙吗？|if 后看主语，第一人称用原形|条件句|rt61-3
6|1|I will watch when she _ a game.|plays|will play|她玩游戏时我会看。|表将来，when 后用一般现在时|时间从句|rt61-4
6|1|If he _ the beach, I will help.|cleans|clean|如果他清理海滩我就会帮忙。|if 后面用一般现在时|条件句|rt61-5
6|1|We bought _ carrots than last time.|fewer|little|我们买的胡萝卜比上次少。|可数名词复数用 fewer|数量比较|rt61-6
6|1|My friend has _ tickets than I do.|fewer|few|我朋友的票比我的少。|复数名词前用 fewer|数量比较|rt61-7
6|1|We have _ corn than we need.|less|fewer|我们的玉米比需要的少。|不可数名词前用 less|数量比较|rt61-8
6|1|They used _ chocolate than before.|less|fewer|他们用的巧克力比以前少。|不能逐件数，选 less|数量比较|rt61-9
6|1|We need _ flags than they do.|more|many|我们需要的旗帜比他们多。|比较数量用 more|数量比较|rt61-10
6|1|They helped us _ the board last week.|clean|cleaning|他们上周帮我们擦黑板。|动词 help 后可以用原形|动词搭配|rt61-11
6|1|We look forward to _ a meal.|cooking|cook|我们期待做饭。|表示期待时 to 后动词加 ing|动词搭配|rt61-12
6|1|I would rather _ the zoo than stay home.|visit|visiting|我宁愿逛动物园也不想待在家。|would rather 后面用原形|动词搭配|rt61-13
6|1|How did you manage to _ a boat?|build|built|你是怎样成功造船的？|did 后面用动词原形|过去问句|rt61-14
6|1|Do you know why my grandma _ late?|is|are|你知道我的奶奶为什么迟到吗？|句中问句先放主语再放动词|句中问句|rt61-15
6|1|Do you know how far the bank _?|is|are|你知道银行有多远吗？|地点是单数，动词用 is|句中问句|rt61-16
6|1|How did you get interested _ tennis?|in|of|你怎么对网球产生兴趣的？|interested in 对…感兴趣|介词搭配|rt61-17
6|1|We need time in order to _ the book.|open|opens|为了打开书我们需要时间。|in order to 后接原形|目的表达|rt61-18
6|1|It rained while she was _ a meal.|cooking|cooked|她做饭时下雨了。|while 提示过去正在进行|时间从句|rt61-19
6|1|If my neighbor _, tell me right away.|calls|call|我的邻居来电就立刻告诉我。|if 后一般现在时，一个人用 calls|条件句|rt61-0
6|1|Call me when you _ the aquarium.|reach|reaches|你到水族馆时给我打电话。|we 后面动词用原形|时间从句|rt61-1
6|1|We will wait until the vet _.|arrives|arrive|我们会等到这位兽医来。|等一个人，用 arrives|时间从句|rt61-2
6|1|I will watch when she _ soccer.|plays|will play|她踢足球时我会看。|表将来，when 后用一般现在时|时间从句|rt61-4
6|1|If he _ the kitchen, I will help.|cleans|clean|如果他打扫厨房我就会帮忙。|if 后面用一般现在时|条件句|rt61-5
6|1|We bought _ peaches than last time.|fewer|little|我们买的桃子比上次少。|可数名词复数用 fewer|数量比较|rt61-6
6|1|My friend has _ magazines than I do.|fewer|few|我朋友的杂志比我的少。|复数名词前用 fewer|数量比较|rt61-7
6|1|They used _ tea than before.|less|fewer|他们用的茶比以前少。|不能逐件数，选 less|数量比较|rt61-9
6|1|We need _ puppets than they do.|more|many|我们需要的手偶比他们多。|比较数量用 more|数量比较|rt61-10
6|1|They helped us _ a picture last week.|draw|drawing|他们上周帮我们画画。|动词 help 后可以用原形|动词搭配|rt61-11
6|1|We look forward to _ a fish.|catching|catch|我们期待钓到鱼。|表示期待时 to 后动词加 ing|动词搭配|rt61-12
6|1|I would rather _ a kite than stay home.|make|making|我宁愿做风筝也不想待在家。|would rather 后面用原形|动词搭配|rt61-13
6|1|How did you manage to _ to dive?|learn|learned|你是怎样成功学习潜水的？|did 后面用动词原形|过去问句|rt61-14
6|1|Do you know why my uncle _ late?|is|are|你知道我的叔叔为什么迟到吗？|句中问句先放主语再放动词|句中问句|rt61-15
6|1|Do you know how far the museum _?|is|are|你知道博物馆有多远吗？|地点是单数，动词用 is|句中问句|rt61-16
6|1|How did you get interested _ Chinese?|in|of|你怎么对语文产生兴趣的？|interested in 对…感兴趣|介词搭配|rt61-17
6|1|We need time in order to _ math.|study|studies|为了学数学我们需要时间。|in order to 后接原形|目的表达|rt61-18
6|2|Have you ever _ a whale before?|seen|see|你以前看到过鲸鱼吗？|have 后面接过去分词|经历与完成|rt62-0
6|2|She has already _ a museum.|visited|visit|她已经参观博物馆了。|has 后面接过去分词|经历与完成|rt62-1
6|2|They have just _ a train.|caught|catches|他们刚刚赶上火车了。|have 后面接过去分词|经历与完成|rt62-2
6|2|_ you ever flown a kite?|Have|Has|你曾经放过风筝吗？|你做过吗，完成时主语是你|经历与完成|rt62-3
6|2|My friend _ never made a video.|has|have|我的朋友从未制作过视频。|主语是一个人，用 has|经历与完成|rt62-4
6|2|I met the scientist _ won the prize.|who|which|我见到了那位获奖的科学家。|先行词是人，选 who|修饰人物|rt62-5
6|2|Is that the musician _ helped us?|who|which|那就是帮助我们的音乐家吗？|指代人作主语，用 who|修饰人物|rt62-6
6|2|This is the crayon _ I bought in June.|that|who|这就是我六月买的蜡笔。|修饰物品用 that|修饰物品|rt62-7
6|2|Is this the compass _ you lost?|which|who|这是你弄丢的指南针吗？|先行词是物，选 which|修饰物品|rt62-8
6|2|The balloon _ broke was mine.|that|who|坏掉的气球是我的。|物品不可以用 who 来指代|修饰物品|rt62-9
6|2|Could you tell me how far _ to the harbor?|it is|is it|请问到海港有多远？|句中问句按陈述顺序|句中问句|rt62-10
6|2|Do you know where my brother _?|lives|live|你知道我的哥哥住在哪儿吗？|看主语，一个人动词加 s|句中问句|rt62-11
6|2|Can you tell me why _ sing songs?|they|do they|你知道他们为什么唱歌吗？|句中问句先放主语再放动词|句中问句|rt62-12
6|2|I wonder how _ watch birds.|we can|can we|我想知道我们怎样才能观察鸟类。|句中问句用陈述语序|句中问句|rt62-13
6|2|Do you know when _ sail a boat?|he will|will he|你知道他何时会驾驶帆船吗？|when 引出陈述语序|句中问句|rt62-14
6|2|One of the pineapples we bought _ bad.|was|were|我们买的菠萝中有一个坏了。|one of 的中心词是 one|从句判断|rt62-15
6|2|The astronauts who _ here know my dad.|work|works|在此工作的宇航员认识我爸爸。|修饰的人是复数，动词用原形|从句判断|rt62-16
6|2|How long _ your grandpa lived here?|has|have|你的爷爷在这儿住了多久？|一个人，完成时用 has|经历与完成|rt62-17
6|2|We took photos after _ a plan.|drawing|drew|我们画设计图之后拍了照片。|after 后接动词的 ing 形式|动作顺序|rt62-18
6|2|What _ they doing near the bank at noon?|were|was|中午他们在银行附近做什么？|复数主语，过去进行用 were|过去进行|rt62-19
6|2|Have you ever _ a horse before?|ridden|ride|你以前骑过马吗？|have 后面接过去分词|经历与完成|rt62-0
6|2|She has already _ the beach.|cleaned|clean|她已经清理海滩了。|has 后面接过去分词|经历与完成|rt62-1
6|2|They have just _ a book.|chosen|chooses|他们刚刚选书了。|have 后面接过去分词|经历与完成|rt62-2
6|2|_ you ever gone hiking?|Have|Has|你曾经去徒步过吗？|你做过吗，完成时主语是你|经历与完成|rt62-3
6|2|My friend _ never asked a question.|has|have|我的朋友从未提过问。|主语是一个人，用 has|经历与完成|rt62-4
6|2|I met the cook _ won the prize.|who|which|我见到了那位获奖的厨师。|先行词是人，选 who|修饰人物|rt62-5
6|2|Is that the photographer _ helped us?|who|which|那就是帮助我们的摄影师吗？|指代人作主语，用 who|修饰人物|rt62-6
6|2|This is the invitation _ I bought in June.|that|who|这就是我六月买的邀请函。|修饰物品用 that|修饰物品|rt62-7
6|2|Is this the stopwatch _ you lost?|which|who|这是你弄丢的秒表吗？|先行词是物，选 which|修饰物品|rt62-8
6|2|The basket _ broke was mine.|that|who|坏掉的篮子是我的。|物品不可以用 who 来指代|修饰物品|rt62-9
6|2|Could you tell me how far _ to the farm?|it is|is it|请问到农场有多远？|句中问句按陈述顺序|句中问句|rt62-10
6|2|Do you know where my teacher _?|lives|live|你知道我的老师住在哪儿吗？|看主语，一个人动词加 s|句中问句|rt62-11
6|2|Can you tell me why _ read maps?|they|do they|你知道他们为什么看地图吗？|句中问句先放主语再放动词|句中问句|rt62-12
6|2|I wonder how _ recycle bottles.|we can|can we|我想知道我们怎样才能回收瓶子。|句中问句用陈述语序|句中问句|rt62-13
6|2|Do you know when _ visit a museum?|he will|will he|你知道他何时会参观博物馆吗？|when 引出陈述语序|句中问句|rt62-14
6|2|One of the cherries we bought _ bad.|was|were|我们买的樱桃中有一个坏了。|one of 的中心词是 one|从句判断|rt62-15
6|2|The sailors who _ here know my dad.|work|works|在此工作的水手认识我爸爸。|修饰的人是复数，动词用原形|从句判断|rt62-16
6|2|How long _ your dad lived here?|has|have|你的爸爸在这儿住了多久？|一个人，完成时用 has|经历与完成|rt62-17
6|2|We took photos after _ a hill.|climbing|climbed|我们爬山之后拍了照片。|after 后接动词的 ing 形式|动作顺序|rt62-18
6|2|What _ they doing near the stadium at noon?|were|was|中午他们在体育场附近做什么？|复数主语，过去进行用 were|过去进行|rt62-19
6|2|Have you ever _ a prize before?|won|win|你以前获过奖吗？|have 后面接过去分词|经历与完成|rt62-0
6|2|She has already _ animals.|protected|protect|她已经保护动物了。|has 后面接过去分词|经历与完成|rt62-1
6|2|They have just _ a song.|sung|sings|他们刚刚唱歌了。|have 后面接过去分词|经历与完成|rt62-2
6|2|_ you ever played the piano?|Have|Has|你曾经弹过钢琴吗？|你做过吗，完成时主语是你|经历与完成|rt62-3
6|2|My friend _ never learned to dive.|has|have|我的朋友从未学过潜水。|主语是一个人，用 has|经历与完成|rt62-4
6|2|I met the nurse _ won the prize.|who|which|我见到了那位获奖的护士。|先行词是人，选 who|修饰人物|rt62-5
6|2|Is that the pianist _ helped us?|who|which|那就是帮助我们的钢琴家吗？|指代人作主语，用 who|修饰人物|rt62-6
6|2|This is the project _ I bought in June.|that|who|这就是我六月买的项目。|修饰物品用 that|修饰物品|rt62-7
6|2|Is this the bell _ you lost?|which|who|这是你弄丢的铃铛吗？|先行词是物，选 which|修饰物品|rt62-8
6|2|The toy _ broke was mine.|that|who|坏掉的玩具是我的。|物品不可以用 who 来指代|修饰物品|rt62-9
6|2|Could you tell me how far _ to the cinema?|it is|is it|请问到电影院有多远？|句中问句按陈述顺序|句中问句|rt62-10
6|2|Do you know where my best friend _?|lives|live|你知道我的好朋友住在哪儿吗？|看主语，一个人动词加 s|句中问句|rt62-11
6|2|Can you tell me why _ play a game?|they|do they|你知道他们为什么玩游戏吗？|句中问句先放主语再放动词|句中问句|rt62-12
6|2|I wonder how _ sort the trash.|we can|can we|我想知道我们怎样才能分类垃圾。|句中问句用陈述语序|句中问句|rt62-13
6|2|Do you know when _ draw a plan?|he will|will he|你知道他何时会画设计图吗？|when 引出陈述语序|句中问句|rt62-14
6|2|One of the hamburgers we bought _ bad.|was|were|我们买的汉堡中有一个坏了。|one of 的中心词是 one|从句判断|rt62-15
6|2|The runners who _ here know my dad.|work|works|在此工作的跑步选手认识我爸爸。|修饰的人是复数，动词用原形|从句判断|rt62-16
6|2|How long _ your uncle lived here?|has|have|你的叔叔在这儿住了多久？|一个人，完成时用 has|经历与完成|rt62-17
6|2|We took photos after _ a language.|learning|learned|我们学习一门语言之后拍了照片。|after 后接动词的 ing 形式|动作顺序|rt62-18
6|2|What _ they doing near the park at noon?|were|was|中午他们在公园附近做什么？|复数主语，过去进行用 were|过去进行|rt62-19
6|2|Have you ever _ a mistake before?|made|make|你以前犯过错吗？|have 后面接过去分词|经历与完成|rt62-0
6|2|She has already _ flowers.|grown|grow|她已经种花了。|has 后面接过去分词|经历与完成|rt62-1
6|2|They have just _ a ball.|caught|catches|他们刚刚接球了。|have 后面接过去分词|经历与完成|rt62-2
6|2|_ you ever cooked rice?|Have|Has|你曾经煮过饭吗？|你做过吗，完成时主语是你|经历与完成|rt62-3
6|2|My friend _ never interviewed a pilot.|has|have|我的朋友从未采访过飞行员。|主语是一个人，用 has|经历与完成|rt62-4
6|2|I met the dentist _ won the prize.|who|which|我见到了那位获奖的牙医。|先行词是人，选 who|修饰人物|rt62-5
6|2|Is that the sailor _ helped us?|who|which|那就是帮助我们的水手吗？|指代人作主语，用 who|修饰人物|rt62-6
6|2|This is the picture _ I bought in June.|that|who|这就是我六月买的画。|修饰物品用 that|修饰物品|rt62-7
6|2|Is this the cup _ you lost?|which|who|这是你弄丢的杯子吗？|先行词是物，选 which|修饰物品|rt62-8
6|2|The doll _ broke was mine.|that|who|坏掉的玩偶是我的。|物品不可以用 who 来指代|修饰物品|rt62-9
6|2|Could you tell me how far _ to the bus stop?|it is|is it|请问到公交站有多远？|句中问句按陈述顺序|句中问句|rt62-10
6|2|Do you know where my aunt _?|lives|live|你知道我的阿姨住在哪儿吗？|看主语，一个人动词加 s|句中问句|rt62-11
6|2|Can you tell me why _ ride a bike?|they|do they|你知道他们为什么骑自行车吗？|句中问句先放主语再放动词|句中问句|rt62-12
6|2|I wonder how _ save water.|we can|can we|我想知道我们怎样才能节约用水。|句中问句用陈述语序|句中问句|rt62-13
6|2|Do you know when _ climb a hill?|he will|will he|你知道他何时会爬山吗？|when 引出陈述语序|句中问句|rt62-14
6|2|One of the sandwiches we bought _ bad.|was|were|我们买的三明治中有一个坏了。|one of 的中心词是 one|从句判断|rt62-15
6|2|The engineers who _ here know my dad.|work|works|在此工作的工程师认识我爸爸。|修饰的人是复数，动词用原形|从句判断|rt62-16
6|2|How long _ your best friend lived here?|has|have|你的好朋友在这儿住了多久？|一个人，完成时用 has|经历与完成|rt62-17
6|2|We took photos after _ a train.|taking|took|我们坐火车之后拍了照片。|after 后接动词的 ing 形式|动作顺序|rt62-18
6|2|What _ they doing near the beach at noon?|were|was|中午他们在海滩附近做什么？|复数主语，过去进行用 were|过去进行|rt62-19
6|2|Have you ever _ in a tent before?|slept|sleep|你以前在帐篷里睡过觉吗？|have 后面接过去分词|经历与完成|rt62-0
6|2|She has already _ a cave.|discovered|discover|她已经发现山洞了。|has 后面接过去分词|经历与完成|rt62-1
6|2|They have just _ a tower.|built|builds|他们刚刚搭高塔了。|have 后面接过去分词|经历与完成|rt62-2
6|2|_ you ever told stories?|Have|Has|你曾经讲过故事吗？|你做过吗，完成时主语是你|经历与完成|rt62-3
6|2|My friend _ never written a letter.|has|have|我的朋友从未写过信。|主语是一个人，用 has|经历与完成|rt62-4
6|2|I met the actor _ won the prize.|who|which|我见到了那位获奖的演员。|先行词是人，选 who|修饰人物|rt62-5
6|2|Is that the farmer _ helped us?|who|which|那就是帮助我们的农民吗？|指代人作主语，用 who|修饰人物|rt62-6
6|2|This is the pen _ I bought in June.|that|who|这就是我六月买的钢笔。|修饰物品用 that|修饰物品|rt62-7
6|2|Is this the envelope _ you lost?|which|who|这是你弄丢的信封吗？|先行词是物，选 which|修饰物品|rt62-8
6|2|The desk _ broke was mine.|that|who|坏掉的书桌是我的。|物品不可以用 who 来指代|修饰物品|rt62-9
6|2|Could you tell me how far _ to the library?|it is|is it|请问到图书馆有多远？|句中问句按陈述顺序|句中问句|rt62-10
6|2|Do you know where my little sister _?|lives|live|你知道我的妹妹住在哪儿吗？|看主语，一个人动词加 s|句中问句|rt62-11
6|2|Can you tell me why _ pick apples?|they|do they|你知道他们为什么摘苹果吗？|句中问句先放主语再放动词|句中问句|rt62-12
6|2|I wonder how _ speak Chinese.|we can|can we|我想知道我们怎样才能说中文。|句中问句用陈述语序|句中问句|rt62-13
6|2|Do you know when _ learn a language?|he will|will he|你知道他何时会学习一门语言吗？|when 引出陈述语序|句中问句|rt62-14
6|2|One of the hot dogs we bought _ bad.|was|were|我们买的热狗中有一个坏了。|one of 的中心词是 one|从句判断|rt62-15
6|2|The drivers who _ here know my dad.|work|works|在此工作的司机认识我爸爸。|修饰的人是复数，动词用原形|从句判断|rt62-16
6|2|How long _ your neighbor lived here?|has|have|你的邻居在这儿住了多久？|一个人，完成时用 has|经历与完成|rt62-17
6|2|We took photos after _ a boat.|sailing|sailed|我们驾驶帆船之后拍了照片。|after 后接动词的 ing 形式|动作顺序|rt62-18
6|2|What _ they doing near the farm at noon?|were|was|中午他们在农场附近做什么？|复数主语，过去进行用 were|过去进行|rt62-19
6|2|Have you ever _ a song before?|taught|teach|你以前教过唱歌吗？|have 后面接过去分词|经历与完成|rt62-0
6|2|She has already _ birds.|watched|watch|她已经观察鸟类了。|has 后面接过去分词|经历与完成|rt62-1
6|2|They have just _ a tree.|climbed|climbs|他们刚刚爬树了。|have 后面接过去分词|经历与完成|rt62-2
6|2|_ you ever flown a drone?|Have|Has|你曾经操控过无人机吗？|你做过吗，完成时主语是你|经历与完成|rt62-3
6|2|My friend _ never written a poem.|has|have|我的朋友从未写过诗。|主语是一个人，用 has|经历与完成|rt62-4
6|2|I met the player _ won the prize.|who|which|我见到了那位获奖的选手。|先行词是人，选 who|修饰人物|rt62-5
6|2|Is that the vet _ helped us?|who|which|那就是帮助我们的兽医吗？|指代人作主语，用 who|修饰人物|rt62-6
6|2|This is the textbook _ I bought in June.|that|who|这就是我六月买的课本。|修饰物品用 that|修饰物品|rt62-7
6|2|Is this the coin _ you lost?|which|who|这是你弄丢的硬币吗？|先行词是物，选 which|修饰物品|rt62-8
6|2|The toy boat _ broke was mine.|that|who|坏掉的玩具船是我的。|物品不可以用 who 来指代|修饰物品|rt62-9
6|2|Could you tell me how far _ to the museum?|it is|is it|请问到博物馆有多远？|句中问句按陈述顺序|句中问句|rt62-10
6|2|Do you know where my uncle _?|lives|live|你知道我的叔叔住在哪儿吗？|看主语，一个人动词加 s|句中问句|rt62-11
6|2|Can you tell me why _ take photos?|they|do they|你知道他们为什么拍照吗？|句中问句先放主语再放动词|句中问句|rt62-12
6|2|I wonder how _ finish the story.|we can|can we|我想知道我们怎样才能写完故事。|句中问句用陈述语序|句中问句|rt62-13
6|2|Do you know when _ build a bridge?|he will|will he|你知道他何时会建桥吗？|when 引出陈述语序|句中问句|rt62-14
6|2|One of the kiwis we bought _ bad.|was|were|我们买的猕猴桃中有一个坏了。|one of 的中心词是 one|从句判断|rt62-15
6|2|The dancers who _ here know my dad.|work|works|在此工作的舞者认识我爸爸。|修饰的人是复数，动词用原形|从句判断|rt62-16
6|2|How long _ your little sister lived here?|has|have|你的妹妹在这儿住了多久？|一个人，完成时用 has|经历与完成|rt62-17
6|2|We took photos after _ camping.|going|went|我们去露营之后拍了照片。|after 后接动词的 ing 形式|动作顺序|rt62-18
6|2|What _ they doing near the bookstore at noon?|were|was|中午他们在书店附近做什么？|复数主语，过去进行用 were|过去进行|rt62-19
6|2|Have you ever _ a test before?|taken|take|你以前参加过测验吗？|have 后面接过去分词|经历与完成|rt62-0
6|2|She has already _ insects.|studied|study|她已经研究昆虫了。|has 后面接过去分词|经历与完成|rt62-1
6|2|They have just _ a test.|taken|takes|他们刚刚参加测验了。|have 后面接过去分词|经历与完成|rt62-2
6|2|_ you ever drawn cats?|Have|Has|你曾经画过猫吗？|你做过吗，完成时主语是你|经历与完成|rt62-3
6|2|My friend _ never drawn a plan.|has|have|我的朋友从未画过设计图。|主语是一个人，用 has|经历与完成|rt62-4
6|2|I met the artist _ won the prize.|who|which|我见到了那位获奖的画家。|先行词是人，选 who|修饰人物|rt62-5
6|2|Is that the astronaut _ helped us?|who|which|那就是帮助我们的宇航员吗？|指代人作主语，用 who|修饰人物|rt62-6
6|2|This is the ruler _ I bought in June.|that|who|这就是我六月买的尺子。|修饰物品用 that|修饰物品|rt62-7
6|2|Is this the backpack _ you lost?|which|who|这是你弄丢的背包吗？|先行词是物，选 which|修饰物品|rt62-8
6|2|The puzzle _ broke was mine.|that|who|坏掉的拼图是我的。|物品不可以用 who 来指代|修饰物品|rt62-9
6|2|Could you tell me how far _ to the aquarium?|it is|is it|请问到水族馆有多远？|句中问句按陈述顺序|句中问句|rt62-10
6|2|Do you know where my classmate _?|lives|live|你知道我的同学住在哪儿吗？|看主语，一个人动词加 s|句中问句|rt62-11
6|2|Can you tell me why _ paint a boat?|they|do they|你知道他们为什么给小船刷漆吗？|句中问句先放主语再放动词|句中问句|rt62-12
6|2|I wonder how _ draw a picture.|we can|can we|我想知道我们怎样才能画画。|句中问句用陈述语序|句中问句|rt62-13
6|2|Do you know when _ make a video?|he will|will he|你知道他何时会制作视频吗？|when 引出陈述语序|句中问句|rt62-14
6|2|One of the lemons we bought _ bad.|was|were|我们买的柠檬中有一个坏了。|one of 的中心词是 one|从句判断|rt62-15
6|2|The pilots who _ here know my dad.|work|works|在此工作的飞行员认识我爸爸。|修饰的人是复数，动词用原形|从句判断|rt62-16
6|2|How long _ your brother lived here?|has|have|你的哥哥在这儿住了多久？|一个人，完成时用 has|经历与完成|rt62-17
6|2|We took photos after _ a race.|winning|won|我们赢得赛跑之后拍了照片。|after 后接动词的 ing 形式|动作顺序|rt62-18
6|2|What _ they doing near the aquarium at noon?|were|was|中午他们在水族馆附近做什么？|复数主语，过去进行用 were|过去进行|rt62-19
6|2|Have you ever _ in the sea before?|swum|swim|你以前在海里游过泳吗？|have 后面接过去分词|经历与完成|rt62-0
6|2|She has already _ a robot.|designed|design|她已经设计机器人了。|has 后面接过去分词|经历与完成|rt62-1
6|2|They have just _ a movie.|watched|watches|他们刚刚看电影了。|have 后面接过去分词|经历与完成|rt62-2
6|2|_ you ever crossed a bridge?|Have|Has|你曾经走过桥吗？|你做过吗，完成时主语是你|经历与完成|rt62-3
6|2|My friend _ never studied math.|has|have|我的朋友从未学过数学。|主语是一个人，用 has|经历与完成|rt62-4
6|2|I met the swimmer _ won the prize.|who|which|我见到了那位获奖的游泳运动员。|先行词是人，选 who|修饰人物|rt62-5
6|2|Is that the artist _ helped us?|who|which|那就是帮助我们的画家吗？|指代人作主语，用 who|修饰人物|rt62-6
6|2|This is the comic book _ I bought in June.|that|who|这就是我六月买的漫画书。|修饰物品用 that|修饰物品|rt62-7
6|2|Is this the fork _ you lost?|which|who|这是你弄丢的叉子吗？|先行词是物，选 which|修饰物品|rt62-8
6|2|The chair _ broke was mine.|that|who|坏掉的椅子是我的。|物品不可以用 who 来指代|修饰物品|rt62-9
6|2|Could you tell me how far _ to the beach?|it is|is it|请问到海滩有多远？|句中问句按陈述顺序|句中问句|rt62-10
6|2|Do you know where my sister _?|lives|live|你知道我的姐姐住在哪儿吗？|看主语，一个人动词加 s|句中问句|rt62-11
6|2|Can you tell me why _ climb a tree?|they|do they|你知道他们为什么爬树吗？|句中问句先放主语再放动词|句中问句|rt62-12
6|2|I wonder how _ protect animals.|we can|can we|我想知道我们怎样才能保护动物。|句中问句用陈述语序|句中问句|rt62-13
6|2|Do you know when _ swim in the sea?|he will|will he|你知道他何时会在海里游泳吗？|when 引出陈述语序|句中问句|rt62-14
6|2|One of the bananas we bought _ bad.|was|were|我们买的香蕉中有一个坏了。|one of 的中心词是 one|从句判断|rt62-15
6|2|The doctors who _ here know my dad.|work|works|在此工作的医生认识我爸爸。|修饰的人是复数，动词用原形|从句判断|rt62-16
6|2|How long _ your classmate lived here?|has|have|你的同学在这儿住了多久？|一个人，完成时用 has|经历与完成|rt62-17
6|2|We took photos after _ a museum.|visiting|visited|我们参观博物馆之后拍了照片。|after 后接动词的 ing 形式|动作顺序|rt62-18
6|2|What _ they doing near the theater at noon?|were|was|中午他们在剧院附近做什么？|复数主语，过去进行用 were|过去进行|rt62-19
6|2|Have you ever _ the sunset before?|watched|watch|你以前看过日落吗？|have 后面接过去分词|经历与完成|rt62-0
6|2|She has already _ energy.|saved|save|她已经节约能源了。|has 后面接过去分词|经历与完成|rt62-1
6|2|They have just _ the zoo.|visited|visits|他们刚刚逛动物园了。|have 后面接过去分词|经历与完成|rt62-2
6|2|_ you ever played tennis?|Have|Has|你曾经打过网球吗？|你做过吗，完成时主语是你|经历与完成|rt62-3
6|2|My friend _ never spoken Chinese.|has|have|我的朋友从未说过中文。|主语是一个人，用 has|经历与完成|rt62-4
6|2|I met the runner _ won the prize.|who|which|我见到了那位获奖的跑步选手。|先行词是人，选 who|修饰人物|rt62-5
6|2|Is that the player _ helped us?|who|which|那就是帮助我们的选手吗？|指代人作主语，用 who|修饰人物|rt62-6
6|2|This is the model _ I bought in June.|that|who|这就是我六月买的模型。|修饰物品用 that|修饰物品|rt62-7
6|2|Is this the map _ you lost?|which|who|这是你弄丢的地图吗？|先行词是物，选 which|修饰物品|rt62-8
6|2|The radio _ broke was mine.|that|who|坏掉的收音机是我的。|物品不可以用 who 来指代|修饰物品|rt62-9
6|2|Could you tell me how far _ to the market?|it is|is it|请问到市场有多远？|句中问句按陈述顺序|句中问句|rt62-10
6|2|Do you know where my little brother _?|lives|live|你知道我的弟弟住在哪儿吗？|看主语，一个人动词加 s|句中问句|rt62-11
6|2|Can you tell me why _ play outside?|they|do they|你知道他们为什么在外面玩吗？|句中问句先放主语再放动词|句中问句|rt62-12
6|2|I wonder how _ ask a question.|we can|can we|我想知道我们怎样才能提问。|句中问句用陈述语序|句中问句|rt62-13
6|2|Do you know when _ interview a pilot?|he will|will he|你知道他何时会采访飞行员吗？|when 引出陈述语序|句中问句|rt62-14
6|2|One of the onions we bought _ bad.|was|were|我们买的洋葱中有一个坏了。|one of 的中心词是 one|从句判断|rt62-15
6|2|The workers who _ here know my dad.|work|works|在此工作的工人认识我爸爸。|修饰的人是复数，动词用原形|从句判断|rt62-16
6|2|How long _ your cousin lived here?|has|have|你的表弟在这儿住了多久？|一个人，完成时用 has|经历与完成|rt62-17
6|2|We took photos after _ a group.|leading|led|我们带领小组之后拍了照片。|after 后接动词的 ing 形式|动作顺序|rt62-18
6|2|What _ they doing near the hospital at noon?|were|was|中午他们在医院附近做什么？|复数主语，过去进行用 were|过去进行|rt62-19
6|2|Have you ever _ a boat before?|built|build|你以前造过船吗？|have 后面接过去分词|经历与完成|rt62-0
6|2|She has already _ a group.|led|lead|她已经带领小组了。|has 后面接过去分词|经历与完成|rt62-1
6|2|They have just _ a map.|drawn|draws|他们刚刚画地图了。|have 后面接过去分词|经历与完成|rt62-2
6|2|_ you ever played the drums?|Have|Has|你曾经打过鼓吗？|你做过吗，完成时主语是你|经历与完成|rt62-3
6|2|My friend _ never discovered a cave.|has|have|我的朋友从未发现过山洞。|主语是一个人，用 has|经历与完成|rt62-4
6|2|I met the farmer _ won the prize.|who|which|我见到了那位获奖的农民。|先行词是人，选 who|修饰人物|rt62-5
6|2|Is that the inventor _ helped us?|who|which|那就是帮助我们的发明家吗？|指代人作主语，用 who|修饰人物|rt62-6
6|2|This is the poster _ I bought in June.|that|who|这就是我六月买的海报。|修饰物品用 that|修饰物品|rt62-7
6|2|Is this the bottle _ you lost?|which|who|这是你弄丢的瓶子吗？|先行词是物，选 which|修饰物品|rt62-8
6|2|The table _ broke was mine.|that|who|坏掉的桌子是我的。|物品不可以用 who 来指代|修饰物品|rt62-9
6|2|Could you tell me how far _ to the garden?|it is|is it|请问到花园有多远？|句中问句按陈述顺序|句中问句|rt62-10
6|2|Do you know where my grandpa _?|lives|live|你知道我的爷爷住在哪儿吗？|看主语，一个人动词加 s|句中问句|rt62-11
6|2|Can you tell me why _ fly a kite?|they|do they|你知道他们为什么放风筝吗？|句中问句先放主语再放动词|句中问句|rt62-12
6|2|I wonder how _ save energy.|we can|can we|我想知道我们怎样才能节约能源。|句中问句用陈述语序|句中问句|rt62-13
6|2|Do you know when _ take a train?|he will|will he|你知道他何时会坐火车吗？|when 引出陈述语序|句中问句|rt62-14
6|2|One of the pizzas we bought _ bad.|was|were|我们买的披萨中有一个坏了。|one of 的中心词是 one|从句判断|rt62-15
6|2|The reporters who _ here know my dad.|work|works|在此工作的记者认识我爸爸。|修饰的人是复数，动词用原形|从句判断|rt62-16
6|2|How long _ your sister lived here?|has|have|你的姐姐在这儿住了多久？|一个人，完成时用 has|经历与完成|rt62-17
6|2|We took photos after _ a game.|inventing|invented|我们发明游戏之后拍了照片。|after 后接动词的 ing 形式|动作顺序|rt62-18
6|2|What _ they doing near the school at noon?|were|was|中午他们在学校附近做什么？|复数主语，过去进行用 were|过去进行|rt62-19
6|2|Have you ever _ a key before?|lost|lose|你以前丢过钥匙吗？|have 后面接过去分词|经历与完成|rt62-0
6|2|She has already _ water.|saved|save|她已经节约用水了。|has 后面接过去分词|经历与完成|rt62-1
6|2|_ you ever made cakes?|Have|Has|你曾经做过蛋糕吗？|你做过吗，完成时主语是你|经历与完成|rt62-3
6|2|My friend _ never learned a language.|has|have|我的朋友从未学过一门语言。|主语是一个人，用 has|经历与完成|rt62-4
6|2|I met the firefighter _ won the prize.|who|which|我见到了那位获奖的消防员。|先行词是人，选 who|修饰人物|rt62-5
6|2|Is that the driver _ helped us?|who|which|那就是帮助我们的司机吗？|指代人作主语，用 who|修饰人物|rt62-6
6|2|This is the calendar _ I bought in June.|that|who|这就是我六月买的日历。|修饰物品用 that|修饰物品|rt62-7
6|2|Is this the wallet _ you lost?|which|who|这是你弄丢的钱包吗？|先行词是物，选 which|修饰物品|rt62-8
6|2|The robot _ broke was mine.|that|who|坏掉的机器人是我的。|物品不可以用 who 来指代|修饰物品|rt62-9
6|2|Could you tell me how far _ to the zoo?|it is|is it|请问到动物园有多远？|句中问句按陈述顺序|句中问句|rt62-10
6|2|Do you know where my neighbor _?|lives|live|你知道我的邻居住在哪儿吗？|看主语，一个人动词加 s|句中问句|rt62-11
6|2|Can you tell me why _ visit the zoo?|they|do they|你知道他们为什么逛动物园吗？|句中问句先放主语再放动词|句中问句|rt62-12
6|2|Do you know when _ lead a group?|he will|will he|你知道他何时会带领小组吗？|when 引出陈述语序|句中问句|rt62-14
6|2|One of the carrots we bought _ bad.|was|were|我们买的胡萝卜中有一个坏了。|one of 的中心词是 one|从句判断|rt62-15
6|2|The firefighters who _ here know my dad.|work|works|在此工作的消防员认识我爸爸。|修饰的人是复数，动词用原形|从句判断|rt62-16
6|2|How long _ your mom lived here?|has|have|你的妈妈在这儿住了多久？|一个人，完成时用 has|经历与完成|rt62-17
6|2|We took photos after _ to dive.|learning|learned|我们学习潜水之后拍了照片。|after 后接动词的 ing 形式|动作顺序|rt62-18
6|2|What _ they doing near the cinema at noon?|were|was|中午他们在电影院附近做什么？|复数主语，过去进行用 were|过去进行|rt62-19
6|2|Have you ever _ hiking before?|gone|go|你以前去徒步过吗？|have 后面接过去分词|经历与完成|rt62-0
6|2|She has already _ less paper.|used|use|她已经少用纸了。|has 后面接过去分词|经历与完成|rt62-1
6|2|They have just _ a joke.|told|tells|他们刚刚讲笑话了。|have 后面接过去分词|经历与完成|rt62-2
6|2|_ you ever ridden a horse?|Have|Has|你曾经骑过马吗？|你做过吗，完成时主语是你|经历与完成|rt62-3
6|2|My friend _ never visited a museum.|has|have|我的朋友从未参观过博物馆。|主语是一个人，用 has|经历与完成|rt62-4
6|2|I met the dancer _ won the prize.|who|which|我见到了那位获奖的舞者。|先行词是人，选 who|修饰人物|rt62-5
6|2|Is that the doctor _ helped us?|who|which|那就是帮助我们的医生吗？|指代人作主语，用 who|修饰人物|rt62-6
6|2|This is the pencil case _ I bought in June.|that|who|这就是我六月买的铅笔盒。|修饰物品用 that|修饰物品|rt62-7
6|2|Is this the camera _ you lost?|which|who|这是你弄丢的相机吗？|先行词是物，选 which|修饰物品|rt62-8
6|2|The lamp _ broke was mine.|that|who|坏掉的灯是我的。|物品不可以用 who 来指代|修饰物品|rt62-9
6|2|Could you tell me how far _ to the hotel?|it is|is it|请问到酒店有多远？|句中问句按陈述顺序|句中问句|rt62-10
6|2|Do you know where my grandma _?|lives|live|你知道我的奶奶住在哪儿吗？|看主语，一个人动词加 s|句中问句|rt62-11
6|2|Can you tell me why _ tell a joke?|they|do they|你知道他们为什么讲笑话吗？|句中问句先放主语再放动词|句中问句|rt62-12
6|2|I wonder how _ make a card.|we can|can we|我想知道我们怎样才能做贺卡。|句中问句用陈述语序|句中问句|rt62-13
6|2|Do you know when _ ride a horse?|he will|will he|你知道他何时会骑马吗？|when 引出陈述语序|句中问句|rt62-14
6|2|One of the strawberries we bought _ bad.|was|were|我们买的草莓中有一个坏了。|one of 的中心词是 one|从句判断|rt62-15
6|2|The coaches who _ here know my dad.|work|works|在此工作的教练认识我爸爸。|修饰的人是复数，动词用原形|从句判断|rt62-16
6|2|How long _ your friend lived here?|has|have|你的朋友在这儿住了多久？|一个人，完成时用 has|经历与完成|rt62-17
6|2|We took photos after _ in a tent.|sleeping|slept|我们在帐篷里过夜之后拍了照片。|after 后接动词的 ing 形式|动作顺序|rt62-18
6|2|What _ they doing near the airport at noon?|were|was|中午他们在机场附近做什么？|复数主语，过去进行用 were|过去进行|rt62-19
6|2|Have you ever _ a train before?|caught|catch|你以前赶上过火车吗？|have 后面接过去分词|经历与完成|rt62-0
6|2|She has already _ a pilot.|interviewed|interview|她已经采访飞行员了。|has 后面接过去分词|经历与完成|rt62-1
6|2|They have just _ a prize.|won|wins|他们刚刚获奖了。|have 后面接过去分词|经历与完成|rt62-2
6|2|_ you ever taken a train?|Have|Has|你曾经坐过火车吗？|你做过吗，完成时主语是你|经历与完成|rt62-3
6|2|My friend _ never won a race.|has|have|我的朋友从未赢过赛跑。|主语是一个人，用 has|经历与完成|rt62-4
6|2|I met the teacher _ won the prize.|who|which|我见到了那位获奖的老师。|先行词是人，选 who|修饰人物|rt62-5
6|2|Is that the firefighter _ helped us?|who|which|那就是帮助我们的消防员吗？|指代人作主语，用 who|修饰人物|rt62-6
6|2|This is the card _ I bought in June.|that|who|这就是我六月买的卡片。|修饰物品用 that|修饰物品|rt62-7
6|2|Is this the raincoat _ you lost?|which|who|这是你弄丢的雨衣吗？|先行词是物，选 which|修饰物品|rt62-8
6|2|The mirror _ broke was mine.|that|who|坏掉的镜子是我的。|物品不可以用 who 来指代|修饰物品|rt62-9
6|2|Could you tell me how far _ to the hospital?|it is|is it|请问到医院有多远？|句中问句按陈述顺序|句中问句|rt62-10
6|2|Do you know where my friend _?|lives|live|你知道我的朋友住在哪儿吗？|看主语，一个人动词加 s|句中问句|rt62-11
6|2|Can you tell me why _ watch a movie?|they|do they|你知道他们为什么看电影吗？|句中问句先放主语再放动词|句中问句|rt62-12
6|2|I wonder how _ study insects.|we can|can we|我想知道我们怎样才能研究昆虫。|句中问句用陈述语序|句中问句|rt62-13
6|2|Do you know when _ solve a problem?|he will|will he|你知道他何时会解决问题吗？|when 引出陈述语序|句中问句|rt62-14
6|2|One of the pies we bought _ bad.|was|were|我们买的馅饼中有一个坏了。|one of 的中心词是 one|从句判断|rt62-15
6|2|The photographers who _ here know my dad.|work|works|在此工作的摄影师认识我爸爸。|修饰的人是复数，动词用原形|从句判断|rt62-16
6|2|How long _ your grandma lived here?|has|have|你的奶奶在这儿住了多久？|一个人，完成时用 has|经历与完成|rt62-17
6|2|We took photos after _ an island.|visiting|visited|我们游览海岛之后拍了照片。|after 后接动词的 ing 形式|动作顺序|rt62-18
6|2|What _ they doing near the museum at noon?|were|was|中午他们在博物馆附近做什么？|复数主语，过去进行用 were|过去进行|rt62-19
6|2|Have you ever _ a bridge before?|crossed|cross|你以前走过桥吗？|have 后面接过去分词|经历与完成|rt62-0
6|2|She has already _ a game.|invented|invent|她已经发明游戏了。|has 后面接过去分词|经历与完成|rt62-1
6|2|They have just _ a postcard.|sent|sends|他们刚刚寄明信片了。|have 后面接过去分词|经历与完成|rt62-2
6|2|_ you ever visited a farm?|Have|Has|你曾经参观过农场吗？|你做过吗，完成时主语是你|经历与完成|rt62-3
6|2|My friend _ never answered the question.|has|have|我的朋友从未回答过问题。|主语是一个人，用 has|经历与完成|rt62-4
6|2|I met the engineer _ won the prize.|who|which|我见到了那位获奖的工程师。|先行词是人，选 who|修饰人物|rt62-5
6|2|Is that the runner _ helped us?|who|which|那就是帮助我们的跑步选手吗？|指代人作主语，用 who|修饰人物|rt62-6
6|2|This is the painting _ I bought in June.|that|who|这就是我六月买的油画。|修饰物品用 that|修饰物品|rt62-7
6|2|Is this the key _ you lost?|which|who|这是你弄丢的钥匙吗？|先行词是物，选 which|修饰物品|rt62-8
6|2|The toy car _ broke was mine.|that|who|坏掉的玩具车是我的。|物品不可以用 who 来指代|修饰物品|rt62-9
6|2|Could you tell me how far _ to the park?|it is|is it|请问到公园有多远？|句中问句按陈述顺序|句中问句|rt62-10
6|2|Do you know where my dad _?|lives|live|你知道我的爸爸住在哪儿吗？|看主语，一个人动词加 s|句中问句|rt62-11
6|2|Can you tell me why _ do magic?|they|do they|你知道他们为什么变魔术吗？|句中问句先放主语再放动词|句中问句|rt62-12
6|2|I wonder how _ plant a tree.|we can|can we|我想知道我们怎样才能种树。|句中问句用陈述语序|句中问句|rt62-13
6|2|Do you know when _ win a race?|he will|will he|你知道他何时会赢得赛跑吗？|when 引出陈述语序|句中问句|rt62-14
6|2|One of the eggs we bought _ bad.|was|were|我们买的鸡蛋中有一个坏了。|one of 的中心词是 one|从句判断|rt62-15
6|2|The cooks who _ here know my dad.|work|works|在此工作的厨师认识我爸爸。|修饰的人是复数，动词用原形|从句判断|rt62-16
6|2|How long _ your little brother lived here?|has|have|你的弟弟在这儿住了多久？|一个人，完成时用 has|经历与完成|rt62-17`;
  for(const row of rows.split("\n")){
    const [g,d,text,a,b,zh,tip,skill,family]=row.split("|");
    globalThis.ROUTES.push({g:+g,d:+d,text,a,b,zh,tip,skill,family});
  }
})();
// Shore additions · generated with tools/shore.cjs
(()=>{const rows="1|0|Hello, little _!|puppy|puppies|你好呀小狗！|一只动物用单数|认小动物|rt10-900\n1|0|_ map is mine.|This|These|这张地图是我的。|单个东西用this|指近处|rt10-901\n1|0|Just one _.|pumpkin|pumpkins|只要一个南瓜。|一个食物用单数|打开餐盒|rt10-902\n1|0|_ my ring!|Find|Finds|找到我的戒指！|动作放在句首|听指令|rt10-903\n1|0|Two little _!|tigers|tiger|两只小老虎！|两只动物要用复数|小小发现|rt10-904\n1|0|Is it _ shoe box?|my|I|这是我的鞋盒吗？|我的物品用my|物品归属|rt10-905\n1|0|The rabbits _ here!|are|is|那些兔子在这儿！|多个动物要用are|数量与动作|rt10-906\n1|0|Where _ my towel?|is|am|我的毛巾在哪儿？|一个物品用is|询问位置|rt10-907\n1|0|_ you for the stamp!|Thank|Thanks|谢谢你给的邮票！|谢谢你用thank you|说谢谢|rt10-908\n1|0|_ the crab.|Draw|Draws|画出那只螃蟹。|请别人做事用动词原形|一起画画|rt10-909\n1|0|_ key is mine.|This|These|这把钥匙是我的。|单个东西用this|指近处|rt10-901\n1|0|_ my notebook!|Find|Finds|找到我的笔记本！|动作放在句首|听指令|rt10-903\n1|0|Is it _ chair?|my|I|这是我的椅子吗？|我的物品用my|物品归属|rt10-905\n1|0|The elephants _ here!|are|is|那些大象在这儿！|多个动物要用are|数量与动作|rt10-906\n1|0|Where _ my backpack?|is|am|我的背包在哪儿？|一个物品用is|询问位置|rt10-907\n1|0|_ you for the watch!|Thank|Thanks|谢谢你给的手表！|谢谢你用thank you|说谢谢|rt10-908\n1|0|_ the harbor.|Draw|Draws|画出那座港口。|请别人做事用动词原形|一起画画|rt10-909\n1|0|_ glove is mine.|This|These|这只手套是我的。|单个东西用this|指近处|rt10-901\n1|0|_ my towel!|Find|Finds|找到我的毛巾！|动作放在句首|听指令|rt10-903\n1|0|Is it _ shoe?|my|I|这是我的鞋吗？|我的物品用my|物品归属|rt10-905\n1|0|The giraffes _ here!|are|is|那些长颈鹿在这儿！|多个动物要用are|数量与动作|rt10-906\n1|0|Where _ my brush?|is|am|我的刷子在哪儿？|一个物品用is|询问位置|rt10-907\n1|0|_ you for the bag!|Thank|Thanks|谢谢你给的包！|谢谢你用thank you|说谢谢|rt10-908\n1|0|_ the cave.|Draw|Draws|画出那个洞穴。|请别人做事用动词原形|一起画画|rt10-909\n1|0|_ badge is mine.|This|These|这枚徽章是我的。|单个东西用this|指近处|rt10-901\n1|0|_ my bowl!|Find|Finds|找到我的碗！|动作放在句首|听指令|rt10-903\n1|0|Is it _ piano?|my|I|这是我的钢琴吗？|我的物品用my|物品归属|rt10-905\n1|0|The penguins _ here!|are|is|那些企鹅在这儿！|多个动物要用are|数量与动作|rt10-906\n1|0|Where _ my camera?|is|am|我的相机在哪儿？|一个物品用is|询问位置|rt10-907\n1|0|_ you for the coin!|Thank|Thanks|谢谢你给的硬币！|谢谢你用thank you|说谢谢|rt10-908\n1|0|_ the net.|Draw|Draws|画出那张渔网。|请别人做事用动词原形|一起画画|rt10-909\n1|0|_ cap is mine.|This|These|这顶帽子是我的。|单个东西用this|指近处|rt10-901\n1|0|_ my sticker!|Find|Finds|找到我的贴纸！|动作放在句首|听指令|rt10-903\n1|0|Is it _ jacket?|my|I|这是我的夹克吗？|我的物品用my|物品归属|rt10-905\n1|0|The turtles _ here!|are|is|那些乌龟在这儿！|多个动物要用are|数量与动作|rt10-906\n1|0|Where _ my whistle?|is|am|我的哨子在哪儿？|一个物品用is|询问位置|rt10-907\n1|0|_ you for the brush!|Thank|Thanks|谢谢你给的画笔！|谢谢你用thank you|说谢谢|rt10-908\n1|0|_ the beach.|Draw|Draws|画出那片沙滩。|请别人做事用动词原形|一起画画|rt10-909\n1|0|_ whistle is mine.|This|These|这个哨子是我的。|单个东西用this|指近处|rt10-901\n1|0|_ my bell!|Find|Finds|找到我的铃铛！|动作放在句首|听指令|rt10-903\n1|0|Is it _ dress?|my|I|这是我的连衣裙吗？|我的物品用my|物品归属|rt10-905\n1|0|The horses _ here!|are|is|那些马在这儿！|多个动物要用are|数量与动作|rt10-906\n1|0|Where _ my cap?|is|am|我的帽子在哪儿？|一个物品用is|询问位置|rt10-907\n1|0|_ you for the bowl!|Thank|Thanks|谢谢你给的碗！|谢谢你用thank you|说谢谢|rt10-908\n1|0|_ the shell.|Draw|Draws|画出那枚贝壳。|请别人做事用动词原形|一起画画|rt10-909\n1|0|_ ruler is mine.|This|These|这把尺子是我的。|单个东西用this|指近处|rt10-901\n1|0|_ my map!|Find|Finds|找到我的地图！|动作放在句首|听指令|rt10-903\n1|0|Is it _ belt?|my|I|这是我的腰带吗？|我的物品用my|物品归属|rt10-905\n1|0|The lions _ here!|are|is|那些狮子在这儿！|多个动物要用are|数量与动作|rt10-906\n1|0|Where _ my rope?|is|am|我的绳子在哪儿？|一个物品用is|询问位置|rt10-907\n1|0|_ you for the ruler!|Thank|Thanks|谢谢你给的尺子！|谢谢你用thank you|说谢谢|rt10-908\n1|0|_ the submarine.|Draw|Draws|画出那艘潜艇。|请别人做事用动词原形|一起画画|rt10-909\n1|0|_ ticket is mine.|This|These|这张票是我的。|单个东西用this|指近处|rt10-901\n1|0|_ my cup!|Find|Finds|找到我的杯子！|动作放在句首|听指令|rt10-903\n1|0|Is it _ coat?|my|I|这是我的大衣吗？|我的物品用my|物品归属|rt10-905\n1|0|The hens _ here!|are|is|那些母鸡在这儿！|多个动物要用are|数量与动作|rt10-906\n1|0|Where _ my umbrella?|is|am|我的伞在哪儿？|一个物品用is|询问位置|rt10-907\n1|0|_ you for the crayon!|Thank|Thanks|谢谢你给的蜡笔！|谢谢你用thank you|说谢谢|rt10-908\n1|0|_ the buoy.|Draw|Draws|画出那个浮标。|请别人做事用动词原形|一起画画|rt10-909\n1|0|_ umbrella is mine.|This|These|这把伞是我的。|单个东西用this|指近处|rt10-901\n1|0|_ my camera!|Find|Finds|找到我的相机！|动作放在句首|听指令|rt10-903\n1|0|Is it _ computer?|my|I|这是我的电脑吗？|我的物品用my|物品归属|rt10-905\n1|0|The bears _ here!|are|is|那些熊在这儿！|多个动物要用are|数量与动作|rt10-906\n1|0|Where _ my bell?|is|am|我的铃铛在哪儿？|一个物品用is|询问位置|rt10-907\n1|0|_ you for the bell!|Thank|Thanks|谢谢你给的铃铛！|谢谢你用thank you|说谢谢|rt10-908\n1|0|_ the starfish.|Draw|Draws|画出那只海星。|请别人做事用动词原形|一起画画|rt10-909\n1|0|_ lantern is mine.|This|These|这盏灯笼是我的。|单个东西用this|指近处|rt10-901\n1|0|_ my box!|Find|Finds|找到我的盒子！|动作放在句首|听指令|rt10-903\n1|0|Is it _ cap?|my|I|这是我的鸭舌帽吗？|我的物品用my|物品归属|rt10-905\n1|0|The otters _ here!|are|is|那些水獭在这儿！|多个动物要用are|数量与动作|rt10-906\n1|0|Where _ my compass?|is|am|我的指南针在哪儿？|一个物品用is|询问位置|rt10-907\n1|0|_ you for the pen!|Thank|Thanks|谢谢你给的钢笔！|谢谢你用thank you|说谢谢|rt10-908\n1|0|_ the reef.|Draw|Draws|画出那片礁石。|请别人做事用动词原形|一起画画|rt10-909\n1|0|_ coat is mine.|This|These|这件外套是我的。|单个东西用this|指近处|rt10-901\n1|0|_ my button!|Find|Finds|找到我的纽扣！|动作放在句首|听指令|rt10-903\n1|0|Is it _ scarf?|my|I|这是我的围巾吗？|我的物品用my|物品归属|rt10-905\n1|0|The snakes _ here!|are|is|那些蛇在这儿！|多个动物要用are|数量与动作|rt10-906\n1|0|Where _ my mask?|is|am|我的面具在哪儿？|一个物品用is|询问位置|rt10-907\n1|0|_ you for the fan!|Thank|Thanks|谢谢你给的扇子！|谢谢你用thank you|说谢谢|rt10-908\n1|0|_ the dock.|Draw|Draws|画出那座码头。|请别人做事用动词原形|一起画画|rt10-909\n1|0|_ coin is mine.|This|These|这枚硬币是我的。|单个东西用this|指近处|rt10-901\n1|0|_ my crayon!|Find|Finds|找到我的蜡笔！|动作放在句首|听指令|rt10-903\n1|0|Is it _ hat?|my|I|这是我的帽子吗？|我的物品用my|物品归属|rt10-905\n1|0|The pandas _ here!|are|is|那些熊猫在这儿！|多个动物要用are|数量与动作|rt10-906\n1|0|Where _ my basket?|is|am|我的篮子在哪儿？|一个物品用is|询问位置|rt10-907\n1|0|_ you for the map!|Thank|Thanks|谢谢你给的地图！|谢谢你用thank you|说谢谢|rt10-908\n1|0|_ the whale.|Draw|Draws|画出那头鲸。|请别人做事用动词原形|一起画画|rt10-909\n1|0|_ notebook is mine.|This|These|这本笔记本是我的。|单个东西用this|指近处|rt10-901\n1|0|_ my card!|Find|Finds|找到我的卡片！|动作放在句首|听指令|rt10-903\n1|0|Is it _ TV?|my|I|这是我的电视机吗？|我的物品用my|物品归属|rt10-905\n1|0|The wolves _ here!|are|is|那些狼在这儿！|多个动物要用are|数量与动作|rt10-906\n1|0|Where _ my coin?|is|am|我的硬币在哪儿？|一个物品用is|询问位置|rt10-907\n1|0|_ you for the spoon!|Thank|Thanks|谢谢你给的勺子！|谢谢你用thank you|说谢谢|rt10-908\n1|0|_ the wave.|Draw|Draws|画出那道海浪。|请别人做事用动词原形|一起画画|rt10-909\n1|0|_ brush is mine.|This|These|这把刷子是我的。|单个东西用this|指近处|rt10-901\n1|0|_ my pen!|Find|Finds|找到我的钢笔！|动作放在句首|听指令|rt10-903\n1|0|Is it _ bed?|my|I|这是我的床吗？|我的物品用my|物品归属|rt10-905\n1|0|The dogs _ here!|are|is|那些狗在这儿！|多个动物要用are|数量与动作|rt10-906\n1|0|Where _ my ticket?|is|am|我的票在哪儿？|一个物品用is|询问位置|rt10-907\n1|0|_ you for the cup!|Thank|Thanks|谢谢你给的杯子！|谢谢你用thank you|说谢谢|rt10-908\n1|0|_ the cabin.|Draw|Draws|画出那间船舱。|请别人做事用动词原形|一起画画|rt10-909\n1|0|_ stamp is mine.|This|These|这枚邮票是我的。|单个东西用this|指近处|rt10-901\n1|0|_ my eraser!|Find|Finds|找到我的橡皮！|动作放在句首|听指令|rt10-903\n1|0|Is it _ glove?|my|I|这是我的手套吗？|我的物品用my|物品归属|rt10-905\n1|0|The camels _ here!|are|is|那些骆驼在这儿！|多个动物要用are|数量与动作|rt10-906\n1|0|Where _ my pouch?|is|am|我的小袋在哪儿？|一个物品用is|询问位置|rt10-907\n1|0|_ you for the picture!|Thank|Thanks|谢谢你给的画！|谢谢你用thank you|说谢谢|rt10-908\n1|0|_ the island.|Draw|Draws|画出那座岛。|请别人做事用动词原形|一起画画|rt10-909\n1|0|_ compass is mine.|This|These|这个指南针是我的。|单个东西用this|指近处|rt10-901\n1|0|_ my fork!|Find|Finds|找到我的叉子！|动作放在句首|听指令|rt10-903\n1|0|Is it _ mirror?|my|I|这是我的镜子吗？|我的物品用my|物品归属|rt10-905\n1|0|The foxes _ here!|are|is|那些狐狸在这儿！|多个动物要用are|数量与动作|rt10-906\n1|0|Where _ my bottle?|is|am|我的瓶子在哪儿？|一个物品用is|询问位置|rt10-907\n1|0|_ you for the plate!|Thank|Thanks|谢谢你给的盘子！|谢谢你用thank you|说谢谢|rt10-908\n1|0|_ the cliff.|Draw|Draws|画出那处悬崖。|请别人做事用动词原形|一起画画|rt10-909\n1|0|_ scarf is mine.|This|These|这条围巾是我的。|单个东西用this|指近处|rt10-901\n1|0|_ my fan!|Find|Finds|找到我的扇子！|动作放在句首|听指令|rt10-903\n1|0|Is it _ radio?|my|I|这是我的收音机吗？|我的物品用my|物品归属|rt10-905\n1|0|The kangaroos _ here!|are|is|那些袋鼠在这儿！|多个动物要用are|数量与动作|rt10-906\n1|0|Where _ my badge?|is|am|我的徽章在哪儿？|一个物品用is|询问位置|rt10-907\n1|0|_ you for the notebook!|Thank|Thanks|谢谢你给的笔记本！|谢谢你用thank you|说谢谢|rt10-908\n1|0|_ the dolphin.|Draw|Draws|画出那只海豚。|请别人做事用动词原形|一起画画|rt10-909\n1|0|_ ribbon is mine.|This|These|这条丝带是我的。|单个东西用this|指近处|rt10-901\n1|0|_ my gift!|Find|Finds|找到我的礼物！|动作放在句首|听指令|rt10-903\n1|0|Is it _ desk?|my|I|这是我的书桌吗？|我的物品用my|物品归属|rt10-905\n1|0|The geese _ here!|are|is|那些鹅在这儿！|多个动物要用are|数量与动作|rt10-906\n1|0|Where _ my postcard?|is|am|我的明信片在哪儿？|一个物品用is|询问位置|rt10-907\n1|0|_ you for the towel!|Thank|Thanks|谢谢你给的毛巾！|谢谢你用thank you|说谢谢|rt10-908\n1|0|_ the lighthouse.|Draw|Draws|画出那座灯塔。|请别人做事用动词原形|一起画画|rt10-909\n1|0|_ towel is mine.|This|These|这条毛巾是我的。|单个东西用this|指近处|rt10-901\n1|0|_ my pencil case!|Find|Finds|找到我的铅笔盒！|动作放在句首|听指令|rt10-903\n1|0|Is it _ shelf?|my|I|这是我的架子吗？|我的物品用my|物品归属|rt10-905\n1|0|The seals _ here!|are|is|那些海豹在这儿！|多个动物要用are|数量与动作|rt10-906\n1|0|Where _ my lantern?|is|am|我的灯笼在哪儿？|一个物品用is|询问位置|rt10-907\n1|0|_ you for the eraser!|Thank|Thanks|谢谢你给的橡皮！|谢谢你用thank you|说谢谢|rt10-908\n1|0|_ the seal.|Draw|Draws|画出那只海豹。|请别人做事用动词原形|一起画画|rt10-909\n1|0|_ pencil is mine.|This|These|这支铅笔是我的。|单个东西用this|指近处|rt10-901\n1|0|_ my brush!|Find|Finds|找到我的画笔！|动作放在句首|听指令|rt10-903\n1|0|Is it _ lamp?|my|I|这是我的灯吗？|我的物品用my|物品归属|rt10-905\n1|0|The ducks _ here!|are|is|那些鸭子在这儿！|多个动物要用are|数量与动作|rt10-906\n1|0|Where _ my key?|is|am|我的钥匙在哪儿？|一个物品用is|询问位置|rt10-907\n1|0|_ you for the key!|Thank|Thanks|谢谢你给的钥匙！|谢谢你用thank you|说谢谢|rt10-908\n1|0|_ the canoe.|Draw|Draws|画出那艘独木舟。|请别人做事用动词原形|一起画画|rt10-909\n1|0|_ rope is mine.|This|These|这条绳子是我的。|单个东西用this|指近处|rt10-901\n1|0|_ my pencil!|Find|Finds|找到我的铅笔！|动作放在句首|听指令|rt10-903\n1|0|Is it _ table?|my|I|这是我的桌子吗？|我的物品用my|物品归属|rt10-905\n1|0|The monkeys _ here!|are|is|那些猴子在这儿！|多个动物要用are|数量与动作|rt10-906\n1|0|Where _ my scarf?|is|am|我的围巾在哪儿？|一个物品用is|询问位置|rt10-907\n1|0|_ you for the bottle!|Thank|Thanks|谢谢你给的瓶子！|谢谢你用thank you|说谢谢|rt10-908\n1|0|_ the seagull.|Draw|Draws|画出那只海鸥。|请别人做事用动词原形|一起画画|rt10-909\n1|0|_ basket is mine.|This|These|这个篮子是我的。|单个东西用this|指近处|rt10-901\n1|0|_ my stamp!|Find|Finds|找到我的邮票！|动作放在句首|听指令|rt10-903\n1|0|Is it _ window?|my|I|这是我的窗吗？|我的物品用my|物品归属|rt10-905\n1|0|The birds _ here!|are|is|那些鸟在这儿！|多个动物要用are|数量与动作|rt10-906\n1|0|Where _ my notebook?|is|am|我的笔记本在哪儿？|一个物品用is|询问位置|rt10-907\n1|0|_ you for the card!|Thank|Thanks|谢谢你给的卡片！|谢谢你用thank you|说谢谢|rt10-908\n1|0|_ the ferry.|Draw|Draws|画出那艘渡轮。|请别人做事用动词原形|一起画画|rt10-909\n1|0|_ bell is mine.|This|These|这个铃铛是我的。|单个东西用this|指近处|rt10-901\n1|0|_ my plate!|Find|Finds|找到我的盘子！|动作放在句首|听指令|rt10-903\n1|0|Is it _ basket?|my|I|这是我的篮子吗？|我的物品用my|物品归属|rt10-905\n1|0|The tigers _ here!|are|is|那些老虎在这儿！|多个动物要用are|数量与动作|rt10-906\n1|0|Where _ my ribbon?|is|am|我的丝带在哪儿？|一个物品用is|询问位置|rt10-907\n1|0|_ you for the box!|Thank|Thanks|谢谢你给的盒子！|谢谢你用thank you|说谢谢|rt10-908\n1|0|_ the sailboat.|Draw|Draws|画出那艘帆船。|请别人做事用动词原形|一起画画|rt10-909\n1|0|_ camera is mine.|This|These|这台相机是我的。|单个东西用this|指近处|rt10-901\n1|0|_ my bottle!|Find|Finds|找到我的瓶子！|动作放在句首|听指令|rt10-903\n1|0|Is it _ shirt?|my|I|这是我的衬衣吗？|我的物品用my|物品归属|rt10-905\n1|0|The mice _ here!|are|is|那些老鼠在这儿！|多个动物要用are|数量与动作|rt10-906\n1|0|Where _ my pencil?|is|am|我的铅笔在哪儿？|一个物品用is|询问位置|rt10-907\n1|0|_ you for the pencil!|Thank|Thanks|谢谢你给的铅笔！|谢谢你用thank you|说谢谢|rt10-908\n1|0|_ the sail.|Draw|Draws|画出那张船帆。|请别人做事用动词原形|一起画画|rt10-909\n1|0|_ postcard is mine.|This|These|这张明信片是我的。|单个东西用this|指近处|rt10-901\n1|0|_ my key!|Find|Finds|找到我的钥匙！|动作放在句首|听指令|rt10-903\n1|0|Is it _ door?|my|I|这是我的门吗？|我的物品用my|物品归属|rt10-905\n1|0|The cats _ here!|are|is|那些猫在这儿！|多个动物要用are|数量与动作|rt10-906\n1|0|_ the flag.|Draw|Draws|画出那面旗帜。|请别人做事用动词原形|一起画画|rt10-909\n1|0|_ backpack is mine.|This|These|这个背包是我的。|单个东西用this|指近处|rt10-901\n1|0|_ my bag!|Find|Finds|找到我的包！|动作放在句首|听指令|rt10-903\n1|0|Is it _ skirt?|my|I|这是我的裙子吗？|我的物品用my|物品归属|rt10-905\n1|0|The puppies _ here!|are|is|那些小狗在这儿！|多个动物要用are|数量与动作|rt10-906\n1|0|_ the pearl.|Draw|Draws|画出那颗珍珠。|请别人做事用动词原形|一起画画|rt10-909\n1|0|_ bottle is mine.|This|These|这个瓶子是我的。|单个东西用this|指近处|rt10-901\n1|0|_ my book!|Find|Finds|找到我的书！|动作放在句首|听指令|rt10-903\n1|0|Is it _ boot?|my|I|这是我的靴子吗？|我的物品用my|物品归属|rt10-905\n1|0|The pigs _ here!|are|is|那些猪在这儿！|多个动物要用are|数量与动作|rt10-906\n1|0|_ the fin.|Draw|Draws|画出那片鱼鳍。|请别人做事用动词原形|一起画画|rt10-909\n1|0|_ mask is mine.|This|These|这个面具是我的。|单个东西用this|指近处|rt10-901\n1|0|_ my coin!|Find|Finds|找到我的硬币！|动作放在句首|听指令|rt10-903\n1|0|Is it _ umbrella?|my|I|这是我的伞吗？|我的物品用my|物品归属|rt10-905\n1|0|The hamsters _ here!|are|is|那些仓鼠在这儿！|多个动物要用are|数量与动作|rt10-906\n1|0|_ the anchor.|Draw|Draws|画出那个船锚。|请别人做事用动词原形|一起画画|rt10-909\n1|0|_ pouch is mine.|This|These|这个小袋是我的。|单个东西用this|指近处|rt10-901\n1|1|My frog _ blue.|is|are|我的青蛙是蓝色的。|单个名词搭配is|发现颜色|rt11-900\n1|1|_ ruler looks nice.|This|These|这把尺子真好看。|单数物品用this|欣赏物品|rt11-901\n1|1|_ you want a melon?|Do|Does|你想要一个甜瓜吗？|一般疑问用do|询问拥有|rt11-902\n1|1|Pass me _ mask.|that|those|把那个面具递给我。|一件物品用that|双人协作|rt11-903\n1|1|_ your key.|Keep|Keeps|收好你的钥匙。|请别人行动用动词原形|提醒同伴|rt11-904\n1|1|How _ penguins?|many|much|有多少只企鹅？|复数前用many|问数量|rt11-905\n1|1|That whale _ big!|is|am|那头鲸真大！|一个名词用is|看图识物|rt11-906\n1|1|I want an egg _.|too|two|我也想要一枚鸡蛋。|表示也用too|同时拥有|rt11-907\n1|1|Is that _ doll?|your|you|那是你的玩偶吗？|你的物品用your|物品主人|rt11-908\n1|1|_ wolves are cute!|These|This|这些狼真可爱！|复数开头用these|观察伙伴|rt11-909\n1|1|My rabbit _ blue.|is|are|我的兔子是蓝色的。|单个名词搭配is|发现颜色|rt11-900\n1|1|_ boot looks nice.|This|These|这只靴子真好看。|单数物品用this|欣赏物品|rt11-901\n1|1|_ you want a potato?|Do|Does|你想要一个土豆吗？|一般疑问用do|询问拥有|rt11-902\n1|1|Pass me _ whistle.|that|those|把那个哨子递给我。|一件物品用that|双人协作|rt11-903\n1|1|_ your gift.|Keep|Keeps|收好你的礼物。|请别人行动用动词原形|提醒同伴|rt11-904\n1|1|How _ frogs?|many|much|有多少只青蛙？|复数前用many|问数量|rt11-905\n1|1|That bay _ big!|is|am|那处海湾真大！|一个名词用is|看图识物|rt11-906\n1|1|I want a coconut _.|too|two|我也想要一个椰子。|表示也用too|同时拥有|rt11-907\n1|1|Is that _ block?|your|you|那是你的积木吗？|你的物品用your|物品主人|rt11-908\n1|1|_ cats are cute!|These|This|这些猫真可爱！|复数开头用these|观察伙伴|rt11-909\n1|1|My zebra _ blue.|is|are|我的斑马是蓝色的。|单个名词搭配is|发现颜色|rt11-900\n1|1|_ sweater looks nice.|This|These|这件毛衣真好看。|单数物品用this|欣赏物品|rt11-901\n1|1|_ you want a banana?|Do|Does|你想要一根香蕉吗？|一般疑问用do|询问拥有|rt11-902\n1|1|Pass me _ backpack.|that|those|把那个背包递给我。|一件物品用that|双人协作|rt11-903\n1|1|_ your bell.|Keep|Keeps|收好你的铃铛。|请别人行动用动词原形|提醒同伴|rt11-904\n1|1|How _ puppies?|many|much|有多少只小狗？|复数前用many|问数量|rt11-905\n1|1|That cabin _ big!|is|am|那间船舱真大！|一个名词用is|看图识物|rt11-906\n1|1|I want a lemon _.|too|two|我也想要一个柠檬。|表示也用too|同时拥有|rt11-907\n1|1|Is that _ teddy bear?|your|you|那是你的玩具熊吗？|你的物品用your|物品主人|rt11-908\n1|1|_ turtles are cute!|These|This|这些乌龟真可爱！|复数开头用these|观察伙伴|rt11-909\n1|1|My turtle _ blue.|is|are|我的乌龟是蓝色的。|单个名词搭配is|发现颜色|rt11-900\n1|1|_ scarf looks nice.|This|These|这条围巾真好看。|单数物品用this|欣赏物品|rt11-901\n1|1|_ you want a cookie?|Do|Does|你想要一块饼干吗？|一般疑问用do|询问拥有|rt11-902\n1|1|Pass me _ bottle.|that|those|把那个瓶子递给我。|一件物品用that|双人协作|rt11-903\n1|1|_ your watch.|Keep|Keeps|收好你的手表。|请别人行动用动词原形|提醒同伴|rt11-904\n1|1|How _ goats?|many|much|有多少只山羊？|复数前用many|问数量|rt11-905\n1|1|That raft _ big!|is|am|那只木筏真大！|一个名词用is|看图识物|rt11-906\n1|1|I want a strawberry _.|too|two|我也想要一颗草莓。|表示也用too|同时拥有|rt11-907\n1|1|Is that _ pencil case?|your|you|那是你的铅笔盒吗？|你的物品用your|物品主人|rt11-908\n1|1|_ lions are cute!|These|This|这些狮子真可爱！|复数开头用these|观察伙伴|rt11-909\n1|1|My goat _ blue.|is|are|我的山羊是蓝色的。|单个名词搭配is|发现颜色|rt11-900\n1|1|_ stamp looks nice.|This|These|这枚邮票真好看。|单数物品用this|欣赏物品|rt11-901\n1|1|_ you want a carrot?|Do|Does|你想要一根胡萝卜吗？|一般疑问用do|询问拥有|rt11-902\n1|1|Pass me _ bell.|that|those|把那个铃铛递给我。|一件物品用that|双人协作|rt11-903\n1|1|_ your map.|Keep|Keeps|收好你的地图。|请别人行动用动词原形|提醒同伴|rt11-904\n1|1|How _ bears?|many|much|有多少只熊？|复数前用many|问数量|rt11-905\n1|1|That cave _ big!|is|am|那个洞穴真大！|一个名词用is|看图识物|rt11-906\n1|1|I want a cake _.|too|two|我也想要一块蛋糕。|表示也用too|同时拥有|rt11-907\n1|1|Is that _ top?|your|you|那是你的陀螺吗？|你的物品用your|物品主人|rt11-908\n1|1|_ puppies are cute!|These|This|这些小狗真可爱！|复数开头用these|观察伙伴|rt11-909\n1|1|My wolf _ blue.|is|are|我的狼是蓝色的。|单个名词搭配is|发现颜色|rt11-900\n1|1|_ bag looks nice.|This|These|这个包真好看。|单数物品用this|欣赏物品|rt11-901\n1|1|_ you want a pumpkin?|Do|Does|你想要一个南瓜吗？|一般疑问用do|询问拥有|rt11-902\n1|1|Pass me _ map.|that|those|把那张地图递给我。|一件物品用that|双人协作|rt11-903\n1|1|_ your card.|Keep|Keeps|收好你的卡片。|请别人行动用动词原形|提醒同伴|rt11-904\n1|1|How _ pandas?|many|much|有多少只熊猫？|复数前用many|问数量|rt11-905\n1|1|That crab _ big!|is|am|那只螃蟹真大！|一个名词用is|看图识物|rt11-906\n1|1|I want a melon _.|too|two|我也想要一个甜瓜。|表示也用too|同时拥有|rt11-907\n1|1|Is that _ stamp?|your|you|那是你的邮票吗？|你的物品用your|物品主人|rt11-908\n1|1|_ mice are cute!|These|This|这些老鼠真可爱！|复数开头用these|观察伙伴|rt11-909\n1|1|My chick _ blue.|is|are|我的小鸡是蓝色的。|单个名词搭配is|发现颜色|rt11-900\n1|1|_ map looks nice.|This|These|这张地图真好看。|单数物品用this|欣赏物品|rt11-901\n1|1|_ you want a peach?|Do|Does|你想要一个桃子吗？|一般疑问用do|询问拥有|rt11-902\n1|1|Pass me _ lantern.|that|those|把那盏灯笼递给我。|一件物品用that|双人协作|rt11-903\n1|1|_ your eraser.|Keep|Keeps|收好你的橡皮。|请别人行动用动词原形|提醒同伴|rt11-904\n1|1|How _ wolves?|many|much|有多少只狼？|复数前用many|问数量|rt11-905\n1|1|That harbor _ big!|is|am|那座港口真大！|一个名词用is|看图识物|rt11-906\n1|1|I want a pumpkin _.|too|two|我也想要一个南瓜。|表示也用too|同时拥有|rt11-907\n1|1|Is that _ book?|your|you|那是你的书吗？|你的物品用your|物品主人|rt11-908\n1|1|_ tigers are cute!|These|This|这些老虎真可爱！|复数开头用these|观察伙伴|rt11-909\n1|1|My bird _ blue.|is|are|我的鸟是蓝色的。|单个名词搭配is|发现颜色|rt11-900\n1|1|_ crayon looks nice.|This|These|这支蜡笔真好看。|单数物品用this|欣赏物品|rt11-901\n1|1|_ you want a pineapple?|Do|Does|你想要一个菠萝吗？|一般疑问用do|询问拥有|rt11-902\n1|1|Pass me _ cap.|that|those|把那顶帽子递给我。|一件物品用that|双人协作|rt11-903\n1|1|_ your towel.|Keep|Keeps|收好你的毛巾。|请别人行动用动词原形|提醒同伴|rt11-904\n1|1|How _ horses?|many|much|有多少只马？|复数前用many|问数量|rt11-905\n1|1|That shell _ big!|is|am|那枚贝壳真大！|一个名词用is|看图识物|rt11-906\n1|1|I want a carrot _.|too|two|我也想要一根胡萝卜。|表示也用too|同时拥有|rt11-907\n1|1|Is that _ toy train?|your|you|那是你的玩具火车吗？|你的物品用your|物品主人|rt11-908\n1|1|_ penguins are cute!|These|This|这些企鹅真可爱！|复数开头用these|观察伙伴|rt11-909\n1|1|My otter _ blue.|is|are|我的水獭是蓝色的。|单个名词搭配is|发现颜色|rt11-900\n1|1|_ pencil case looks nice.|This|These|这个铅笔盒真好看。|单数物品用this|欣赏物品|rt11-901\n1|1|_ you want a grape?|Do|Does|你想要一颗葡萄吗？|一般疑问用do|询问拥有|rt11-902\n1|1|Pass me _ camera.|that|those|把那台相机递给我。|一件物品用that|双人协作|rt11-903\n1|1|_ your camera.|Keep|Keeps|收好你的相机。|请别人行动用动词原形|提醒同伴|rt11-904\n1|1|How _ rabbits?|many|much|有多少只兔子？|复数前用many|问数量|rt11-905\n1|1|That dock _ big!|is|am|那座码头真大！|一个名词用is|看图识物|rt11-906\n1|1|I want a mushroom _.|too|two|我也想要一朵蘑菇。|表示也用too|同时拥有|rt11-907\n1|1|Is that _ brush?|your|you|那是你的画笔吗？|你的物品用your|物品主人|rt11-908\n1|1|_ bears are cute!|These|This|这些熊真可爱！|复数开头用these|观察伙伴|rt11-909\n1|1|My puppy _ blue.|is|are|我的小狗是蓝色的。|单个名词搭配is|发现颜色|rt11-900\n1|1|_ jacket looks nice.|This|These|这件夹克真好看。|单数物品用this|欣赏物品|rt11-901\n1|1|_ you want a pear?|Do|Does|你想要一个梨吗？|一般疑问用do|询问拥有|rt11-902\n1|1|Pass me _ ticket.|that|those|把那张票递给我。|一件物品用that|双人协作|rt11-903\n1|1|_ your sticker.|Keep|Keeps|收好你的贴纸。|请别人行动用动词原形|提醒同伴|rt11-904\n1|1|How _ foxes?|many|much|有多少只狐狸？|复数前用many|问数量|rt11-905\n1|1|That pearl _ big!|is|am|那颗珍珠真大！|一个名词用is|看图识物|rt11-906\n1|1|I want a dumpling _.|too|two|我也想要一个饺子。|表示也用too|同时拥有|rt11-907\n1|1|Is that _ card?|your|you|那是你的卡片吗？|你的物品用your|物品主人|rt11-908\n1|1|_ rabbits are cute!|These|This|这些兔子真可爱！|复数开头用these|观察伙伴|rt11-909\n1|1|My hamster _ blue.|is|are|我的仓鼠是蓝色的。|单个名词搭配is|发现颜色|rt11-900\n1|1|_ skirt looks nice.|This|These|这条裙子真好看。|单数物品用this|欣赏物品|rt11-901\n1|1|_ you want an onion?|Do|Does|你想要一个洋葱吗？|一般疑问用do|询问拥有|rt11-902\n1|1|Pass me _ coat.|that|those|把那件外套递给我。|一件物品用that|双人协作|rt11-903\n1|1|_ your ring.|Keep|Keeps|收好你的戒指。|请别人行动用动词原形|提醒同伴|rt11-904\n1|1|How _ turtles?|many|much|有多少只乌龟？|复数前用many|问数量|rt11-905\n1|1|That submarine _ big!|is|am|那艘潜艇真大！|一个名词用is|看图识物|rt11-906\n1|1|I want a tomato _.|too|two|我也想要一个番茄。|表示也用too|同时拥有|rt11-907\n1|1|Is that _ sticker?|your|you|那是你的贴纸吗？|你的物品用your|物品主人|rt11-908\n1|1|_ cows are cute!|These|This|这些奶牛真可爱！|复数开头用these|观察伙伴|rt11-909\n1|1|My mouse _ blue.|is|are|我的老鼠是蓝色的。|单个名词搭配is|发现颜色|rt11-900\n1|1|_ picture looks nice.|This|These|这幅画真好看。|单数物品用this|欣赏物品|rt11-901\n1|1|_ you want a cucumber?|Do|Does|你想要一根黄瓜吗？|一般疑问用do|询问拥有|rt11-902\n1|1|Pass me _ ruler.|that|those|把那把尺子递给我。|一件物品用that|双人协作|rt11-903\n1|1|_ your bag.|Keep|Keeps|收好你的包。|请别人行动用动词原形|提醒同伴|rt11-904\n1|1|How _ camels?|many|much|有多少只骆驼？|复数前用many|问数量|rt11-905\n1|1|That net _ big!|is|am|那张渔网真大！|一个名词用is|看图识物|rt11-906\n1|1|I want a cookie _.|too|two|我也想要一块饼干。|表示也用too|同时拥有|rt11-907\n1|1|Is that _ puppet?|your|you|那是你的手偶吗？|你的物品用your|物品主人|rt11-908\n1|1|_ pigs are cute!|These|This|这些猪真可爱！|复数开头用these|观察伙伴|rt11-909\n1|1|My owl _ blue.|is|are|我的猫头鹰是蓝色的。|单个名词搭配is|发现颜色|rt11-900\n1|1|_ hat looks nice.|This|These|这顶帽子真好看。|单数物品用this|欣赏物品|rt11-901\n1|1|_ you want a cake?|Do|Does|你想要一块蛋糕吗？|一般疑问用do|询问拥有|rt11-902\n1|1|Pass me _ key.|that|those|把那把钥匙递给我。|一件物品用that|双人协作|rt11-903\n1|1|_ your bottle.|Keep|Keeps|收好你的瓶子。|请别人行动用动词原形|提醒同伴|rt11-904\n1|1|How _ otters?|many|much|有多少只水獭？|复数前用many|问数量|rt11-905\n1|1|That lighthouse _ big!|is|am|那座灯塔真大！|一个名词用is|看图识物|rt11-906\n1|1|I want an onion _.|too|two|我也想要一个洋葱。|表示也用too|同时拥有|rt11-907\n1|1|Is that _ pencil?|your|you|那是你的铅笔吗？|你的物品用your|物品主人|rt11-908\n1|1|_ pandas are cute!|These|This|这些熊猫真可爱！|复数开头用these|观察伙伴|rt11-909\n1|1|My elephant _ blue.|is|are|我的大象是蓝色的。|单个名词搭配is|发现颜色|rt11-900\n1|1|_ shoe box looks nice.|This|These|这个鞋盒真好看。|单数物品用this|欣赏物品|rt11-901\n1|1|_ you want a coconut?|Do|Does|你想要一个椰子吗？|一般疑问用do|询问拥有|rt11-902\n1|1|Pass me _ postcard.|that|those|把那张明信片递给我。|一件物品用that|双人协作|rt11-903\n1|1|_ your box.|Keep|Keeps|收好你的盒子。|请别人行动用动词原形|提醒同伴|rt11-904\n1|1|How _ hamsters?|many|much|有多少只仓鼠？|复数前用many|问数量|rt11-905\n1|1|That fin _ big!|is|am|那片鱼鳍真大！|一个名词用is|看图识物|rt11-906\n1|1|I want an orange _.|too|two|我也想要一个橙子。|表示也用too|同时拥有|rt11-907\n1|1|Is that _ ball?|your|you|那是你的球吗？|你的物品用your|物品主人|rt11-908\n1|1|_ parrots are cute!|These|This|这些鹦鹉真可爱！|复数开头用these|观察伙伴|rt11-909\n1|1|My panda _ blue.|is|are|我的熊猫是蓝色的。|单个名词搭配is|发现颜色|rt11-900\n1|1|_ sock looks nice.|This|These|这只袜子真好看。|单数物品用this|欣赏物品|rt11-901\n1|1|_ you want a strawberry?|Do|Does|你想要一颗草莓吗？|一般疑问用do|询问拥有|rt11-902\n1|1|Pass me _ glove.|that|those|把那只手套递给我。|一件物品用that|双人协作|rt11-903\n1|1|_ your button.|Keep|Keeps|收好你的纽扣。|请别人行动用动词原形|提醒同伴|rt11-904\n1|1|How _ cats?|many|much|有多少只猫？|复数前用many|问数量|rt11-905\n1|1|That buoy _ big!|is|am|那个浮标真大！|一个名词用is|看图识物|rt11-906\n1|1|I want a pancake _.|too|two|我也想要一块薄饼。|表示也用too|同时拥有|rt11-907\n1|1|Is that _ box?|your|you|那是你的盒子吗？|你的物品用your|物品主人|rt11-908\n1|1|_ hamsters are cute!|These|This|这些仓鼠真可爱！|复数开头用these|观察伙伴|rt11-909\n1|1|My hen _ blue.|is|are|我的母鸡是蓝色的。|单个名词搭配is|发现颜色|rt11-900\n1|1|_ cap looks nice.|This|These|这顶鸭舌帽真好看。|单数物品用this|欣赏物品|rt11-901\n1|1|_ you want an egg?|Do|Does|你想要一枚鸡蛋吗？|一般疑问用do|询问拥有|rt11-902\n1|1|Pass me _ stamp.|that|those|把那枚邮票递给我。|一件物品用that|双人协作|rt11-903\n1|1|_ your picture.|Keep|Keeps|收好你的画。|请别人行动用动词原形|提醒同伴|rt11-904\n1|1|How _ parrots?|many|much|有多少只鹦鹉？|复数前用many|问数量|rt11-905\n1|1|That sailboat _ big!|is|am|那艘帆船真大！|一个名词用is|看图识物|rt11-906\n1|1|I want a cucumber _.|too|two|我也想要一根黄瓜。|表示也用too|同时拥有|rt11-907\n1|1|Is that _ ruler?|your|you|那是你的尺子吗？|你的物品用your|物品主人|rt11-908\n1|1|_ geese are cute!|These|This|这些鹅真可爱！|复数开头用these|观察伙伴|rt11-909\n1|1|My penguin _ blue.|is|are|我的企鹅是蓝色的。|单个名词搭配is|发现颜色|rt11-900\n1|1|_ eraser looks nice.|This|These|这块橡皮真好看。|单数物品用this|欣赏物品|rt11-901\n1|1|_ you want a mushroom?|Do|Does|你想要一朵蘑菇吗？|一般疑问用do|询问拥有|rt11-902\n1|1|Pass me _ scarf.|that|those|把那条围巾递给我。|一件物品用that|双人协作|rt11-903\n1|1|_ your fan.|Keep|Keeps|收好你的扇子。|请别人行动用动词原形|提醒同伴|rt11-904\n1|1|How _ lions?|many|much|有多少只狮子？|复数前用many|问数量|rt11-905\n1|1|That seal _ big!|is|am|那只海豹真大！|一个名词用is|看图识物|rt11-906\n1|1|I want a peach _.|too|two|我也想要一个桃子。|表示也用too|同时拥有|rt11-907\n1|1|Is that _ map?|your|you|那是你的地图吗？|你的物品用your|物品主人|rt11-908\n1|1|_ frogs are cute!|These|This|这些青蛙真可爱！|复数开头用these|观察伙伴|rt11-909\n1|1|My dog _ blue.|is|are|我的狗是蓝色的。|单个名词搭配is|发现颜色|rt11-900\n1|1|_ umbrella looks nice.|This|These|这把伞真好看。|单数物品用this|欣赏物品|rt11-901\n1|1|_ you want an apple?|Do|Does|你想要一个苹果吗？|一般疑问用do|询问拥有|rt11-902\n1|1|Pass me _ umbrella.|that|those|把那把伞递给我。|一件物品用that|双人协作|rt11-903\n1|1|_ your pencil.|Keep|Keeps|收好你的铅笔。|请别人行动用动词原形|提醒同伴|rt11-904\n1|1|How _ owls?|many|much|有多少只猫头鹰？|复数前用many|问数量|rt11-905\n1|1|That sail _ big!|is|am|那张船帆真大！|一个名词用is|看图识物|rt11-906\n1|1|I want a sandwich _.|too|two|我也想要一个三明治。|表示也用too|同时拥有|rt11-907\n1|1|Is that _ toy boat?|your|you|那是你的玩具船吗？|你的物品用your|物品主人|rt11-908\n1|1|_ horses are cute!|These|This|这些马真可爱！|复数开头用these|观察伙伴|rt11-909\n1|1|My tiger _ blue.|is|are|我的老虎是蓝色的。|单个名词搭配is|发现颜色|rt11-900\n1|1|_ belt looks nice.|This|These|这条腰带真好看。|单数物品用this|欣赏物品|rt11-901\n1|1|_ you want a dumpling?|Do|Does|你想要一个饺子吗？|一般疑问用do|询问拥有|rt11-902\n1|1|Pass me _ brush.|that|those|把那把刷子递给我。|一件物品用that|双人协作|rt11-903\n1|1|_ your bowl.|Keep|Keeps|收好你的碗。|请别人行动用动词原形|提醒同伴|rt11-904\n1|1|How _ cows?|many|much|有多少只奶牛？|复数前用many|问数量|rt11-905\n1|1|That wave _ big!|is|am|那道海浪真大！|一个名词用is|看图识物|rt11-906\n1|1|I want a grape _.|too|two|我也想要一颗葡萄。|表示也用too|同时拥有|rt11-907\n1|1|Is that _ eraser?|your|you|那是你的橡皮吗？|你的物品用your|物品主人|rt11-908\n1|1|_ ducks are cute!|These|This|这些鸭子真可爱！|复数开头用these|观察伙伴|rt11-909\n1|1|My kitten _ blue.|is|are|我的小猫是蓝色的。|单个名词搭配is|发现颜色|rt11-900\n1|1|_ dress looks nice.|This|These|这条连衣裙真好看。|单数物品用this|欣赏物品|rt11-901\n1|2|Look at those little _!|mice|mouse|快看那些小老鼠！|小动物是复数|打招呼|rt12-900\n1|2|I need one _.|camera|cameras|我需要一台相机。|已经说明一个物品|找东西|rt12-901\n1|2|_ I have a cake?|May|Am|我能要一块蛋糕吗？|可以用may开头|礼貌要物|rt12-902\n1|2|_ this a whale?|Is|Are|这是一头鲸吗？|问一个物体用is|看图提问|rt12-903\n1|2|Let _ find the box.|us|we|我们一起找盒子吧。|一起来用let us|邀请同伴|rt12-904\n1|2|I count three _.|elephants|elephant|我数到三只大象。|三只动物用复数|说数量|rt12-905\n1|2|I like _ umbrella.|my|me|我喜欢自己的伞。|后面是物品要用my|指定物品|rt12-906\n1|2|My _ picture!|first|one|我的第一幅画！|第一个用first|先后顺序|rt12-907\n1|2|_ he like carrots?|Does|Do|他喜欢吃胡萝卜吗？|单数主语用does|询问喜好|rt12-908\n1|2|The otter _ happy.|looks|look|那只水獭看起来很开心。|一只动物动词要变形|小小观察|rt12-909\n1|2|_ I have an egg?|May|Am|我能要一枚鸡蛋吗？|可以用may开头|礼貌要物|rt12-902\n1|2|_ this a seal?|Is|Are|这是一只海豹吗？|问一个物体用is|看图提问|rt12-903\n1|2|Let _ find the bag.|us|we|我们一起找包吧。|一起来用let us|邀请同伴|rt12-904\n1|2|I like _ window.|my|me|我喜欢自己的窗。|后面是物品要用my|指定物品|rt12-906\n1|2|My _ top!|first|one|我的第一个陀螺！|第一个用first|先后顺序|rt12-907\n1|2|_ he like strawberries?|Does|Do|他喜欢吃草莓吗？|单数主语用does|询问喜好|rt12-908\n1|2|The monkey _ happy.|looks|look|那只猴子看起来很开心。|一只动物动词要变形|小小观察|rt12-909\n1|2|_ I have a pineapple?|May|Am|我能要一个菠萝吗？|可以用may开头|礼貌要物|rt12-902\n1|2|_ this a cave?|Is|Are|这是一个洞穴吗？|问一个物体用is|看图提问|rt12-903\n1|2|Let _ find the brush.|us|we|我们一起找画笔吧。|一起来用let us|邀请同伴|rt12-904\n1|2|I like _ boot.|my|me|我喜欢自己的靴子。|后面是物品要用my|指定物品|rt12-906\n1|2|My _ ball!|first|one|我的第一个球！|第一个用first|先后顺序|rt12-907\n1|2|_ he like cookies?|Does|Do|他喜欢吃饼干吗？|单数主语用does|询问喜好|rt12-908\n1|2|The hamster _ happy.|looks|look|那只仓鼠看起来很开心。|一只动物动词要变形|小小观察|rt12-909\n1|2|_ I have a carrot?|May|Am|我能要一根胡萝卜吗？|可以用may开头|礼貌要物|rt12-902\n1|2|_ this a lighthouse?|Is|Are|这是一座灯塔吗？|问一个物体用is|看图提问|rt12-903\n1|2|Let _ find the sticker.|us|we|我们一起找贴纸吧。|一起来用let us|邀请同伴|rt12-904\n1|2|I like _ shelf.|my|me|我喜欢自己的架子。|后面是物品要用my|指定物品|rt12-906\n1|2|My _ toy!|first|one|我的第一件玩具！|第一个用first|先后顺序|rt12-907\n1|2|_ he like mangoes?|Does|Do|他喜欢吃芒果吗？|单数主语用does|询问喜好|rt12-908\n1|2|The seal _ happy.|looks|look|那只海豹看起来很开心。|一只动物动词要变形|小小观察|rt12-909\n1|2|_ I have a lemon?|May|Am|我能要一个柠檬吗？|可以用may开头|礼貌要物|rt12-902\n1|2|_ this a reef?|Is|Are|这是一片礁石吗？|问一个物体用is|看图提问|rt12-903\n1|2|Let _ find the camera.|us|we|我们一起找相机吧。|一起来用let us|邀请同伴|rt12-904\n1|2|I like _ bed.|my|me|我喜欢自己的床。|后面是物品要用my|指定物品|rt12-906\n1|2|My _ block!|first|one|我的第一块积木！|第一个用first|先后顺序|rt12-907\n1|2|_ he like cucumbers?|Does|Do|他喜欢吃黄瓜吗？|单数主语用does|询问喜好|rt12-908\n1|2|The duck _ happy.|looks|look|那只鸭子看起来很开心。|一只动物动词要变形|小小观察|rt12-909\n1|2|_ I have a tomato?|May|Am|我能要一个番茄吗？|可以用may开头|礼貌要物|rt12-902\n1|2|_ this a canoe?|Is|Are|这是一艘独木舟吗？|问一个物体用is|看图提问|rt12-903\n1|2|Let _ find the book.|us|we|我们一起找书吧。|一起来用let us|邀请同伴|rt12-904\n1|2|I like _ clock.|my|me|我喜欢自己的钟。|后面是物品要用my|指定物品|rt12-906\n1|2|My _ kite!|first|one|我的第一只风筝！|第一个用first|先后顺序|rt12-907\n1|2|_ he like plums?|Does|Do|他喜欢吃李子吗？|单数主语用does|询问喜好|rt12-908\n1|2|The chick _ happy.|looks|look|那只小鸡看起来很开心。|一只动物动词要变形|小小观察|rt12-909\n1|2|_ I have a sandwich?|May|Am|我能要一个三明治吗？|可以用may开头|礼貌要物|rt12-902\n1|2|_ this a beach?|Is|Are|这是一片沙滩吗？|问一个物体用is|看图提问|rt12-903\n1|2|Let _ find the towel.|us|we|我们一起找毛巾吧。|一起来用let us|邀请同伴|rt12-904\n1|2|I like _ cap.|my|me|我喜欢自己的鸭舌帽。|后面是物品要用my|指定物品|rt12-906\n1|2|My _ robot!|first|one|我的第一个机器人！|第一个用first|先后顺序|rt12-907\n1|2|_ he like mushrooms?|Does|Do|他喜欢吃蘑菇吗？|单数主语用does|询问喜好|rt12-908\n1|2|The camel _ happy.|looks|look|那只骆驼看起来很开心。|一只动物动词要变形|小小观察|rt12-909\n1|2|_ I have a coconut?|May|Am|我能要一个椰子吗？|可以用may开头|礼貌要物|rt12-902\n1|2|_ this a sailboat?|Is|Are|这是一艘帆船吗？|问一个物体用is|看图提问|rt12-903\n1|2|Let _ find the cup.|us|we|我们一起找杯子吧。|一起来用let us|邀请同伴|rt12-904\n1|2|I like _ scarf.|my|me|我喜欢自己的围巾。|后面是物品要用my|指定物品|rt12-906\n1|2|My _ toy train!|first|one|我的第一列玩具火车！|第一个用first|先后顺序|rt12-907\n1|2|_ he like grapes?|Does|Do|他喜欢吃葡萄吗？|单数主语用does|询问喜好|rt12-908\n1|2|The panda _ happy.|looks|look|那只熊猫看起来很开心。|一只动物动词要变形|小小观察|rt12-909\n1|2|_ I have an orange?|May|Am|我能要一个橙子吗？|可以用may开头|礼貌要物|rt12-902\n1|2|_ this a buoy?|Is|Are|这是一个浮标吗？|问一个物体用is|看图提问|rt12-903\n1|2|Let _ find the bell.|us|we|我们一起找铃铛吧。|一起来用let us|邀请同伴|rt12-904\n1|2|I like _ sofa.|my|me|我喜欢自己的沙发。|后面是物品要用my|指定物品|rt12-906\n1|2|My _ ruler!|first|one|我的第一把尺子！|第一个用first|先后顺序|rt12-907\n1|2|_ he like potatoes?|Does|Do|他喜欢吃土豆吗？|单数主语用does|询问喜好|rt12-908\n1|2|The wolf _ happy.|looks|look|那只狼看起来很开心。|一只动物动词要变形|小小观察|rt12-909\n1|2|_ I have a dumpling?|May|Am|我能要一个饺子吗？|可以用may开头|礼貌要物|rt12-902\n1|2|_ this a starfish?|Is|Are|这是一只海星吗？|问一个物体用is|看图提问|rt12-903\n1|2|Let _ find the fork.|us|we|我们一起找叉子吧。|一起来用let us|邀请同伴|rt12-904\n1|2|I like _ skirt.|my|me|我喜欢自己的裙子。|后面是物品要用my|指定物品|rt12-906\n1|2|My _ doll!|first|one|我的第一个玩偶！|第一个用first|先后顺序|rt12-907\n1|2|_ he like oranges?|Does|Do|他喜欢吃橙子吗？|单数主语用does|询问喜好|rt12-908\n1|2|The mouse _ happy.|looks|look|那只老鼠看起来很开心。|一只动物动词要变形|小小观察|rt12-909\n1|2|_ I have a peach?|May|Am|我能要一个桃子吗？|可以用may开头|礼貌要物|rt12-902\n1|2|_ this a submarine?|Is|Are|这是一艘潜艇吗？|问一个物体用is|看图提问|rt12-903\n1|2|Let _ find the watch.|us|we|我们一起找手表吧。|一起来用let us|邀请同伴|rt12-904\n1|2|I like _ belt.|my|me|我喜欢自己的腰带。|后面是物品要用my|指定物品|rt12-906\n1|2|My _ teddy bear!|first|one|我的第一只玩具熊！|第一个用first|先后顺序|rt12-907\n1|2|_ he like cherries?|Does|Do|他喜欢吃樱桃吗？|单数主语用does|询问喜好|rt12-908\n1|2|The goose _ happy.|looks|look|那只鹅看起来很开心。|一只动物动词要变形|小小观察|rt12-909\n1|2|_ I have a pumpkin?|May|Am|我能要一个南瓜吗？|可以用may开头|礼貌要物|rt12-902\n1|2|_ this a fin?|Is|Are|这是一片鱼鳍吗？|问一个物体用is|看图提问|rt12-903\n1|2|Let _ find the gift.|us|we|我们一起找礼物吧。|一起来用let us|邀请同伴|rt12-904\n1|2|I like _ TV.|my|me|我喜欢自己的电视机。|后面是物品要用my|指定物品|rt12-906\n1|2|My _ toy boat!|first|one|我的第一艘玩具船！|第一个用first|先后顺序|rt12-907\n1|2|_ he like pumpkins?|Does|Do|他喜欢吃南瓜吗？|单数主语用does|询问喜好|rt12-908\n1|2|The snake _ happy.|looks|look|那只蛇看起来很开心。|一只动物动词要变形|小小观察|rt12-909\n1|2|_ I have an onion?|May|Am|我能要一个洋葱吗？|可以用may开头|礼貌要物|rt12-902\n1|2|_ this a cabin?|Is|Are|这是一间船舱吗？|问一个物体用is|看图提问|rt12-903\n1|2|Let _ find the ring.|us|we|我们一起找戒指吧。|一起来用let us|邀请同伴|rt12-904\n1|2|I like _ piano.|my|me|我喜欢自己的钢琴。|后面是物品要用my|指定物品|rt12-906\n1|2|My _ toy car!|first|one|我的第一辆玩具车！|第一个用first|先后顺序|rt12-907\n1|2|_ he like tomatoes?|Does|Do|他喜欢吃番茄吗？|单数主语用does|询问喜好|rt12-908\n1|2|The kitten _ happy.|looks|look|那只小猫看起来很开心。|一只动物动词要变形|小小观察|rt12-909\n1|2|_ I have a grape?|May|Am|我能要一颗葡萄吗？|可以用may开头|礼貌要物|rt12-902\n1|2|_ this a dolphin?|Is|Are|这是一只海豚吗？|问一个物体用is|看图提问|rt12-903\n1|2|Let _ find the notebook.|us|we|我们一起找笔记本吧。|一起来用let us|邀请同伴|rt12-904\n1|2|I like _ mirror.|my|me|我喜欢自己的镜子。|后面是物品要用my|指定物品|rt12-906\n1|2|My _ puppet!|first|one|我的第一个手偶！|第一个用first|先后顺序|rt12-907\n1|2|_ he like bananas?|Does|Do|他喜欢吃香蕉吗？|单数主语用does|询问喜好|rt12-908\n1|2|The giraffe _ happy.|looks|look|那只长颈鹿看起来很开心。|一只动物动词要变形|小小观察|rt12-909\n1|2|_ I have a cucumber?|May|Am|我能要一根黄瓜吗？|可以用may开头|礼貌要物|rt12-902\n1|2|_ this a net?|Is|Are|这是一张渔网吗？|问一个物体用is|看图提问|rt12-903\n1|2|Let _ find the coin.|us|we|我们一起找硬币吧。|一起来用let us|邀请同伴|rt12-904\n1|2|I like _ glove.|my|me|我喜欢自己的手套。|后面是物品要用my|指定物品|rt12-906\n1|2|My _ drum!|first|one|我的第一面鼓！|第一个用first|先后顺序|rt12-907\n1|2|_ he like lemons?|Does|Do|他喜欢吃柠檬吗？|单数主语用does|询问喜好|rt12-908\n1|2|The kangaroo _ happy.|looks|look|那只袋鼠看起来很开心。|一只动物动词要变形|小小观察|rt12-909\n1|2|_ I have a strawberry?|May|Am|我能要一颗草莓吗？|可以用may开头|礼貌要物|rt12-902\n1|2|_ this a ferry?|Is|Are|这是一艘渡轮吗？|问一个物体用is|看图提问|rt12-903\n1|2|Let _ find the plate.|us|we|我们一起找盘子吧。|一起来用let us|邀请同伴|rt12-904\n1|2|I like _ chair.|my|me|我喜欢自己的椅子。|后面是物品要用my|指定物品|rt12-906\n1|2|My _ puzzle!|first|one|我的第一盒拼图！|第一个用first|先后顺序|rt12-907\n1|2|_ he like pancakes?|Does|Do|他喜欢吃薄饼吗？|单数主语用does|询问喜好|rt12-908\n1|2|The pig _ happy.|looks|look|那只猪看起来很开心。|一只动物动词要变形|小小观察|rt12-909\n1|2|_ I have a banana?|May|Am|我能要一根香蕉吗？|可以用may开头|礼貌要物|rt12-902\n1|2|_ this a bay?|Is|Are|这是一处海湾吗？|问一个物体用is|看图提问|rt12-903\n1|2|Let _ find the bottle.|us|we|我们一起找瓶子吧。|一起来用let us|邀请同伴|rt12-904\n1|2|I like _ shirt.|my|me|我喜欢自己的衬衣。|后面是物品要用my|指定物品|rt12-906\n1|2|My _ balloon!|first|one|我的第一个气球！|第一个用first|先后顺序|rt12-907\n1|2|_ he like peaches?|Does|Do|他喜欢吃桃子吗？|单数主语用does|询问喜好|rt12-908\n1|2|The fox _ happy.|looks|look|那只狐狸看起来很开心。|一只动物动词要变形|小小观察|rt12-909\n1|2|_ I have a cookie?|May|Am|我能要一块饼干吗？|可以用may开头|礼貌要物|rt12-902\n1|2|_ this a flag?|Is|Are|这是一面旗帜吗？|问一个物体用is|看图提问|rt12-903\n1|2|Let _ find the stamp.|us|we|我们一起找邮票吧。|一起来用let us|邀请同伴|rt12-904\n1|2|I like _ shoe.|my|me|我喜欢自己的鞋。|后面是物品要用my|指定物品|rt12-906\n1|2|_ he like coconuts?|Does|Do|他喜欢吃椰子吗？|单数主语用does|询问喜好|rt12-908\n1|2|The lion _ happy.|looks|look|那只狮子看起来很开心。|一只动物动词要变形|小小观察|rt12-909\n1|2|_ I have a cherry?|May|Am|我能要一颗樱桃吗？|可以用may开头|礼貌要物|rt12-902\n1|2|_ this a harbor?|Is|Are|这是一座港口吗？|问一个物体用is|看图提问|rt12-903\n1|2|Let _ find the pen.|us|we|我们一起找钢笔吧。|一起来用let us|邀请同伴|rt12-904\n1|2|I like _ jacket.|my|me|我喜欢自己的夹克。|后面是物品要用my|指定物品|rt12-906\n1|2|_ he like melons?|Does|Do|他喜欢吃甜瓜吗？|单数主语用does|询问喜好|rt12-908\n1|2|The owl _ happy.|looks|look|那只猫头鹰看起来很开心。|一只动物动词要变形|小小观察|rt12-909\n1|2|_ I have a pancake?|May|Am|我能要一块薄饼吗？|可以用may开头|礼貌要物|rt12-902\n1|2|_ this a cliff?|Is|Are|这是一处悬崖吗？|问一个物体用is|看图提问|rt12-903\n1|2|Let _ find the crayon.|us|we|我们一起找蜡笔吧。|一起来用let us|邀请同伴|rt12-904\n1|2|I like _ table.|my|me|我喜欢自己的桌子。|后面是物品要用my|指定物品|rt12-906\n1|2|_ he like eggs?|Does|Do|他喜欢吃鸡蛋吗？|单数主语用does|询问喜好|rt12-908\n1|2|The horse _ happy.|looks|look|那只马看起来很开心。|一只动物动词要变形|小小观察|rt12-909\n1|2|_ I have a mango?|May|Am|我能要一个芒果吗？|可以用may开头|礼貌要物|rt12-902\n1|2|_ this a shell?|Is|Are|这是一枚贝壳吗？|问一个物体用is|看图提问|rt12-903\n1|2|Let _ find the ruler.|us|we|我们一起找尺子吧。|一起来用let us|邀请同伴|rt12-904\n1|2|I like _ sweater.|my|me|我喜欢自己的毛衣。|后面是物品要用my|指定物品|rt12-906\n1|2|_ he like cakes?|Does|Do|他喜欢吃蛋糕吗？|单数主语用does|询问喜好|rt12-908\n1|2|The zebra _ happy.|looks|look|那只斑马看起来很开心。|一只动物动词要变形|小小观察|rt12-909\n1|2|_ I have a potato?|May|Am|我能要一个土豆吗？|可以用may开头|礼貌要物|rt12-902\n1|2|_ this an island?|Is|Are|这是一座岛吗？|问一个物体用is|看图提问|rt12-903\n1|2|Let _ find the bowl.|us|we|我们一起找碗吧。|一起来用let us|邀请同伴|rt12-904\n1|2|I like _ door.|my|me|我喜欢自己的门。|后面是物品要用my|指定物品|rt12-906\n1|2|_ he like sandwiches?|Does|Do|他喜欢吃三明治吗？|单数主语用does|询问喜好|rt12-908\n1|2|The puppy _ happy.|looks|look|那只小狗看起来很开心。|一只动物动词要变形|小小观察|rt12-909\n1|2|_ I have a plum?|May|Am|我能要一个李子吗？|可以用may开头|礼貌要物|rt12-902\n1|2|_ this a crab?|Is|Are|这是一只螃蟹吗？|问一个物体用is|看图提问|rt12-903\n1|2|Let _ find the map.|us|we|我们一起找地图吧。|一起来用let us|邀请同伴|rt12-904\n1|2|I like _ sock.|my|me|我喜欢自己的袜子。|后面是物品要用my|指定物品|rt12-906\n1|2|_ he like apples?|Does|Do|他喜欢吃苹果吗？|单数主语用does|询问喜好|rt12-908\n1|2|The penguin _ happy.|looks|look|那只企鹅看起来很开心。|一只动物动词要变形|小小观察|rt12-909\n1|2|_ I have a mushroom?|May|Am|我能要一朵蘑菇吗？|可以用may开头|礼貌要物|rt12-902\n1|2|_ this an anchor?|Is|Are|这是一个船锚吗？|问一个物体用is|看图提问|rt12-903\n1|2|Let _ find the button.|us|we|我们一起找纽扣吧。|一起来用let us|邀请同伴|rt12-904\n1|2|I like _ basket.|my|me|我喜欢自己的篮子。|后面是物品要用my|指定物品|rt12-906\n1|2|_ he like dumplings?|Does|Do|他喜欢吃饺子吗？|单数主语用does|询问喜好|rt12-908\n1|2|The rabbit _ happy.|looks|look|那只兔子看起来很开心。|一只动物动词要变形|小小观察|rt12-909\n1|2|_ I have a melon?|May|Am|我能要一个甜瓜吗？|可以用may开头|礼貌要物|rt12-902\n1|2|_ this a pearl?|Is|Are|这是一颗珍珠吗？|问一个物体用is|看图提问|rt12-903\n1|2|Let _ find the key.|us|we|我们一起找钥匙吧。|一起来用let us|邀请同伴|rt12-904\n1|2|I like _ computer.|my|me|我喜欢自己的电脑。|后面是物品要用my|指定物品|rt12-906\n1|2|_ he like pineapples?|Does|Do|他喜欢吃菠萝吗？|单数主语用does|询问喜好|rt12-908\n1|2|The goat _ happy.|looks|look|那只山羊看起来很开心。|一只动物动词要变形|小小观察|rt12-909\n1|2|_ I have a pear?|May|Am|我能要一个梨吗？|可以用may开头|礼貌要物|rt12-902\n1|2|_ this a seagull?|Is|Are|这是一只海鸥吗？|问一个物体用is|看图提问|rt12-903\n1|2|Let _ find the eraser.|us|we|我们一起找橡皮吧。|一起来用let us|邀请同伴|rt12-904\n1|2|I like _ shoe box.|my|me|我喜欢自己的鞋盒。|后面是物品要用my|指定物品|rt12-906\n1|2|_ he like onions?|Does|Do|他喜欢吃洋葱吗？|单数主语用does|询问喜好|rt12-908\n1|2|The elephant _ happy.|looks|look|那只大象看起来很开心。|一只动物动词要变形|小小观察|rt12-909\n1|2|_ I have an apple?|May|Am|我能要一个苹果吗？|可以用may开头|礼貌要物|rt12-902\n1|2|_ this a dock?|Is|Are|这是一座码头吗？|问一个物体用is|看图提问|rt12-903\n1|2|Let _ find the card.|us|we|我们一起找卡片吧。|一起来用let us|邀请同伴|rt12-904\n1|2|I like _ hat.|my|me|我喜欢自己的帽子。|后面是物品要用my|指定物品|rt12-906\n1|2|_ he like pears?|Does|Do|他喜欢吃梨吗？|单数主语用does|询问喜好|rt12-908\n1|2|The dog _ happy.|looks|look|那只狗看起来很开心。|一只动物动词要变形|小小观察|rt12-909\n1|2|_ this a raft?|Is|Are|这是一只木筏吗？|问一个物体用is|看图提问|rt12-903\n1|2|Let _ find the pencil.|us|we|我们一起找铅笔吧。|一起来用let us|邀请同伴|rt12-904\n1|2|I like _ radio.|my|me|我喜欢自己的收音机。|后面是物品要用my|指定物品|rt12-906\n1|2|The cow _ happy.|looks|look|那只奶牛看起来很开心。|一只动物动词要变形|小小观察|rt12-909\n1|2|_ this a sail?|Is|Are|这是一张船帆吗？|问一个物体用is|看图提问|rt12-903\n1|2|Let _ find the picture.|us|we|我们一起找画吧。|一起来用let us|邀请同伴|rt12-904\n1|2|I like _ lamp.|my|me|我喜欢自己的灯。|后面是物品要用my|指定物品|rt12-906\n1|2|The parrot _ happy.|looks|look|那只鹦鹉看起来很开心。|一只动物动词要变形|小小观察|rt12-909\n1|2|_ this a wave?|Is|Are|这是一道海浪吗？|问一个物体用is|看图提问|rt12-903\n1|2|Let _ find the fan.|us|we|我们一起找扇子吧。|一起来用let us|邀请同伴|rt12-904\n2|0|Those goats _ hungry.|look|looks|那些山羊看起来饿了。|一群动物用动词原形|动物观察|rt20-900\n2|0|Let us _ the umbrella.|share|shares|我们分享这把伞吧。|一起行动用let us|邀请伙伴|rt20-901\n2|0|_ you see the bay?|Do|Does|你看到那处海湾了吗？|你作主语时用do|询问见闻|rt20-902\n2|0|My sister _ pancakes.|likes|like|妹妹喜欢吃薄饼。|说妹妹的喜好时用likes|三人称用法|rt20-903\n2|0|Where _ the blocks?|are|is|那些积木在哪里？|多个物品用are|问物品位置|rt20-904\n2|0|Is she _ singer?|a|an|她是歌手吗？|一个职业前面用冠词|认识职业|rt20-905\n2|0|Here _ one more duck.|is|are|这里还有一只鸭子。|一只动物用here is|动物数量|rt20-906\n2|0|Please _ a new brush.|bring|brings|请带一支新画笔。|提醒同伴用动词原形|轻声提醒|rt20-907\n2|0|I like the lamp. _ is nice.|It|They|我喜欢这盏灯。它很好看。|这个东西用it|物品指代|rt20-908\n2|0|Look at _ big museum.|the|an|看看那座大博物馆。|特指的地点用the|说地点|rt20-909\n2|0|Those pigs _ hungry.|look|looks|那些猪看起来饿了。|一群动物用动词原形|动物观察|rt20-900\n2|0|Let us _ the notebook.|share|shares|我们分享这本笔记本吧。|一起行动用let us|邀请伙伴|rt20-901\n2|0|_ you see the wave?|Do|Does|你看到那道海浪了吗？|你作主语时用do|询问见闻|rt20-902\n2|0|My sister _ strawberries.|likes|like|妹妹喜欢吃草莓。|说妹妹的喜好时用likes|三人称用法|rt20-903\n2|0|Where _ the brushes?|are|is|那些画笔在哪里？|多个物品用are|问物品位置|rt20-904\n2|0|Is she _ vet?|a|an|她是兽医吗？|一个职业前面用冠词|认识职业|rt20-905\n2|0|Here _ one more mouse.|is|are|这里还有一只老鼠。|一只动物用here is|动物数量|rt20-906\n2|0|Please _ a new crayon.|bring|brings|请带一支新蜡笔。|提醒同伴用动词原形|轻声提醒|rt20-907\n2|0|I like the sock. _ is nice.|It|They|我喜欢这只袜子。它很好看。|这个东西用it|物品指代|rt20-908\n2|0|Look at _ big park.|the|an|看看那座大公园。|特指的地点用the|说地点|rt20-909\n2|0|Those chicks _ hungry.|look|looks|那些小鸡看起来饿了。|一群动物用动词原形|动物观察|rt20-900\n2|0|Let us _ the box.|share|shares|我们分享这个盒子吧。|一起行动用let us|邀请伙伴|rt20-901\n2|0|_ you see the whale?|Do|Does|你看到那头鲸了吗？|你作主语时用do|询问见闻|rt20-902\n2|0|My sister _ plums.|likes|like|妹妹喜欢吃李子。|说妹妹的喜好时用likes|三人称用法|rt20-903\n2|0|Where _ the toy cars?|are|is|那些玩具车在哪里？|多个物品用are|问物品位置|rt20-904\n2|0|Is she _ painter?|a|an|她是油画家吗？|一个职业前面用冠词|认识职业|rt20-905\n2|0|Here _ one more goose.|is|are|这里还有一只鹅。|一只动物用here is|动物数量|rt20-906\n2|0|Please _ a new fan.|bring|brings|请带一把新扇子。|提醒同伴用动词原形|轻声提醒|rt20-907\n2|0|I like the basket. _ is nice.|It|They|我喜欢这个篮子。它很好看。|这个东西用it|物品指代|rt20-908\n2|0|Look at _ big pool.|the|an|看看那个大水池。|特指的地点用the|说地点|rt20-909\n2|0|Those parrots _ hungry.|look|looks|那些鹦鹉看起来饿了。|一群动物用动词原形|动物观察|rt20-900\n2|0|Let us _ the bottle.|share|shares|我们分享这个瓶子吧。|一起行动用let us|邀请伙伴|rt20-901\n2|0|_ you see the seal?|Do|Does|你看到那只海豹了吗？|你作主语时用do|询问见闻|rt20-902\n2|0|My sister _ pumpkins.|likes|like|妹妹喜欢吃南瓜。|说妹妹的喜好时用likes|三人称用法|rt20-903\n2|0|Where _ the balls?|are|is|那些球在哪里？|多个物品用are|问物品位置|rt20-904\n2|0|Is she _ pilot?|a|an|她是飞行员吗？|一个职业前面用冠词|认识职业|rt20-905\n2|0|Here _ one more tiger.|is|are|这里还有一只老虎。|一只动物用here is|动物数量|rt20-906\n2|0|Please _ a new key.|bring|brings|请带一把新钥匙。|提醒同伴用动词原形|轻声提醒|rt20-907\n2|0|I like the mirror. _ is nice.|It|They|我喜欢这面镜子。它很好看。|这个东西用it|物品指代|rt20-908\n2|0|Look at _ big clinic.|the|an|看看那家大诊所。|特指的地点用the|说地点|rt20-909\n2|0|Those geese _ hungry.|look|looks|那些鹅看起来饿了。|一群动物用动词原形|动物观察|rt20-900\n2|0|Let us _ the pen.|share|shares|我们分享这支钢笔吧。|一起行动用let us|邀请伙伴|rt20-901\n2|0|_ you see the reef?|Do|Does|你看到那片礁石了吗？|你作主语时用do|询问见闻|rt20-902\n2|0|My sister _ potatoes.|likes|like|妹妹喜欢吃土豆。|说妹妹的喜好时用likes|三人称用法|rt20-903\n2|0|Where _ the notebooks?|are|is|那些笔记本在哪里？|多个物品用are|问物品位置|rt20-904\n2|0|Is she _ coach?|a|an|她是教练吗？|一个职业前面用冠词|认识职业|rt20-905\n2|0|Here _ one more fox.|is|are|这里还有一只狐狸。|一只动物用here is|动物数量|rt20-906\n2|0|Please _ a new towel.|bring|brings|请带一条新毛巾。|提醒同伴用动词原形|轻声提醒|rt20-907\n2|0|I like the glove. _ is nice.|It|They|我喜欢这只手套。它很好看。|这个东西用it|物品指代|rt20-908\n2|0|Look at _ big gate.|the|an|看看那扇大大门。|特指的地点用the|说地点|rt20-909\n2|0|Those tigers _ hungry.|look|looks|那些老虎看起来饿了。|一群动物用动词原形|动物观察|rt20-900\n2|0|Let us _ the bag.|share|shares|我们分享这个包吧。|一起行动用let us|邀请伙伴|rt20-901\n2|0|_ you see the ferry?|Do|Does|你看到那艘渡轮了吗？|你作主语时用do|询问见闻|rt20-902\n2|0|My sister _ tomatoes.|likes|like|妹妹喜欢吃番茄。|说妹妹的喜好时用likes|三人称用法|rt20-903\n2|0|Where _ the dolls?|are|is|那些玩偶在哪里？|多个物品用are|问物品位置|rt20-904\n2|0|Is she _ driver?|a|an|她是司机吗？|一个职业前面用冠词|认识职业|rt20-905\n2|0|Here _ one more horse.|is|are|这里还有一只马。|一只动物用here is|动物数量|rt20-906\n2|0|Please _ a new gift.|bring|brings|请带一份新礼物。|提醒同伴用动词原形|轻声提醒|rt20-907\n2|0|I like the scarf. _ is nice.|It|They|我喜欢这条围巾。它很好看。|这个东西用it|物品指代|rt20-908\n2|0|Look at _ big playground.|the|an|看看那座大操场。|特指的地点用the|说地点|rt20-909\n2|0|Those camels _ hungry.|look|looks|那些骆驼看起来饿了。|一群动物用动词原形|动物观察|rt20-900\n2|0|Let us _ the mask.|share|shares|我们分享这个面具吧。|一起行动用let us|邀请伙伴|rt20-901\n2|0|_ you see the buoy?|Do|Does|你看到那个浮标了吗？|你作主语时用do|询问见闻|rt20-902\n2|0|My sister _ coconuts.|likes|like|妹妹喜欢吃椰子。|说妹妹的喜好时用likes|三人称用法|rt20-903\n2|0|Where _ the robots?|are|is|那些机器人在哪里？|多个物品用are|问物品位置|rt20-904\n2|0|Is she _ guide?|a|an|她是导游吗？|一个职业前面用冠词|认识职业|rt20-905\n2|0|Here _ one more bird.|is|are|这里还有一只鸟。|一只动物用here is|动物数量|rt20-906\n2|0|Please _ a new ruler.|bring|brings|请带一把新尺子。|提醒同伴用动词原形|轻声提醒|rt20-907\n2|0|I like the jacket. _ is nice.|It|They|我喜欢这件夹克。它很好看。|这个东西用it|物品指代|rt20-908\n2|0|Look at _ big shop.|the|an|看看那家大商店。|特指的地点用the|说地点|rt20-909\n2|0|Those bears _ hungry.|look|looks|那些熊看起来饿了。|一群动物用动词原形|动物观察|rt20-900\n2|0|Let us _ the map.|share|shares|我们分享这张地图吧。|一起行动用let us|邀请伙伴|rt20-901\n2|0|_ you see the island?|Do|Does|你看到那座岛了吗？|你作主语时用do|询问见闻|rt20-902\n2|0|My sister _ dumplings.|likes|like|妹妹喜欢吃饺子。|说妹妹的喜好时用likes|三人称用法|rt20-903\n2|0|Where _ the maps?|are|is|那些地图在哪里？|多个物品用are|问物品位置|rt20-904\n2|0|Is she _ runner?|a|an|她是跑步选手吗？|一个职业前面用冠词|认识职业|rt20-905\n2|0|Here _ one more wolf.|is|are|这里还有一只狼。|一只动物用here is|动物数量|rt20-906\n2|0|Please _ a new camera.|bring|brings|请带一台新相机。|提醒同伴用动词原形|轻声提醒|rt20-907\n2|0|I like the sofa. _ is nice.|It|They|我喜欢这张沙发。它很好看。|这个东西用it|物品指代|rt20-908\n2|0|Look at _ big tunnel.|the|an|看看那条大隧道。|特指的地点用the|说地点|rt20-909\n2|0|Those zebras _ hungry.|look|looks|那些斑马看起来饿了。|一群动物用动词原形|动物观察|rt20-900\n2|0|Let us _ the coat.|share|shares|我们分享这件外套吧。|一起行动用let us|邀请伙伴|rt20-901\n2|0|_ you see the dock?|Do|Does|你看到那座码头了吗？|你作主语时用do|询问见闻|rt20-902\n2|0|My sister _ mangoes.|likes|like|妹妹喜欢吃芒果。|说妹妹的喜好时用likes|三人称用法|rt20-903\n2|0|Where _ the toy trains?|are|is|那些玩具火车在哪里？|多个物品用are|问物品位置|rt20-904\n2|0|Is she _ pianist?|a|an|她是钢琴家吗？|一个职业前面用冠词|认识职业|rt20-905\n2|0|Here _ one more chick.|is|are|这里还有一只小鸡。|一只动物用here is|动物数量|rt20-906\n2|0|Please _ a new button.|bring|brings|请带一颗新纽扣。|提醒同伴用动词原形|轻声提醒|rt20-907\n2|0|I like the belt. _ is nice.|It|They|我喜欢这条腰带。它很好看。|这个东西用it|物品指代|rt20-908\n2|0|Look at _ big village.|the|an|看看那座大村庄。|特指的地点用the|说地点|rt20-909\n2|0|Those pandas _ hungry.|look|looks|那些熊猫看起来饿了。|一群动物用动词原形|动物观察|rt20-900\n2|0|Let us _ the pencil case.|share|shares|我们分享这个铅笔盒吧。|一起行动用let us|邀请伙伴|rt20-901\n2|0|_ you see the seagull?|Do|Does|你看到那只海鸥了吗？|你作主语时用do|询问见闻|rt20-902\n2|0|My sister _ oranges.|likes|like|妹妹喜欢吃橙子。|说妹妹的喜好时用likes|三人称用法|rt20-903\n2|0|Where _ the pens?|are|is|那些钢笔在哪里？|多个物品用are|问物品位置|rt20-904\n2|0|Is she _ musician?|a|an|她是音乐家吗？|一个职业前面用冠词|认识职业|rt20-905\n2|0|Here _ one more otter.|is|are|这里还有一只水獭。|一只动物用here is|动物数量|rt20-906\n2|0|Please _ a new pencil case.|bring|brings|请带一个新铅笔盒。|提醒同伴用动词原形|轻声提醒|rt20-907\n2|0|I like the bed. _ is nice.|It|They|我喜欢这张床。它很好看。|这个东西用it|物品指代|rt20-908\n2|0|Look at _ big bridge.|the|an|看看那座大桥。|特指的地点用the|说地点|rt20-909\n2|0|Those owls _ hungry.|look|looks|那些猫头鹰看起来饿了。|一群动物用动词原形|动物观察|rt20-900\n2|0|Let us _ the ticket.|share|shares|我们分享这张票吧。|一起行动用let us|邀请伙伴|rt20-901\n2|0|_ you see the cave?|Do|Does|你看到那个洞穴了吗？|你作主语时用do|询问见闻|rt20-902\n2|0|My sister _ cucumbers.|likes|like|妹妹喜欢吃黄瓜。|说妹妹的喜好时用likes|三人称用法|rt20-903\n2|0|Where _ the stickers?|are|is|那些贴纸在哪里？|多个物品用are|问物品位置|rt20-904\n2|0|Is she _ writer?|a|an|她是作家吗？|一个职业前面用冠词|认识职业|rt20-905\n2|0|Here _ one more goat.|is|are|这里还有一只山羊。|一只动物用here is|动物数量|rt20-906\n2|0|Please _ a new coin.|bring|brings|请带一枚新硬币。|提醒同伴用动词原形|轻声提醒|rt20-907\n2|0|I like the table. _ is nice.|It|They|我喜欢这张桌子。它很好看。|这个东西用it|物品指代|rt20-908\n2|0|Look at _ big beach.|the|an|看看那片大海滩。|特指的地点用the|说地点|rt20-909\n2|0|Those elephants _ hungry.|look|looks|那些大象看起来饿了。|一群动物用动词原形|动物观察|rt20-900\n2|0|Let us _ the eraser.|share|shares|我们分享这块橡皮吧。|一起行动用let us|邀请伙伴|rt20-901\n2|0|_ you see the beach?|Do|Does|你看到那片沙滩了吗？|你作主语时用do|询问见闻|rt20-902\n2|0|My sister _ pears.|likes|like|妹妹喜欢吃梨。|说妹妹的喜好时用likes|三人称用法|rt20-903\n2|0|Where _ the pencil cases?|are|is|那些铅笔盒在哪里？|多个物品用are|问物品位置|rt20-904\n2|0|Is she _ artist?|an|a|她是画家吗？|一个职业前面用冠词|认识职业|rt20-905\n2|0|Here _ one more turtle.|is|are|这里还有一只乌龟。|一只动物用here is|动物数量|rt20-906\n2|0|Please _ a new fork.|bring|brings|请带一把新叉子。|提醒同伴用动词原形|轻声提醒|rt20-907\n2|0|I like the skirt. _ is nice.|It|They|我喜欢这条裙子。它很好看。|这个东西用it|物品指代|rt20-908\n2|0|Look at _ big cafe.|the|an|看看那家大咖啡馆。|特指的地点用the|说地点|rt20-909\n2|0|Those frogs _ hungry.|look|looks|那些青蛙看起来饿了。|一群动物用动词原形|动物观察|rt20-900\n2|0|Let us _ the key.|share|shares|我们分享这把钥匙吧。|一起行动用let us|邀请伙伴|rt20-901\n2|0|_ you see the lighthouse?|Do|Does|你看到那座灯塔了吗？|你作主语时用do|询问见闻|rt20-902\n2|0|My sister _ grapes.|likes|like|妹妹喜欢吃葡萄。|说妹妹的喜好时用likes|三人称用法|rt20-903\n2|0|Where _ the teddy bears?|are|is|那些玩具熊在哪里？|多个物品用are|问物品位置|rt20-904\n2|0|Is she _ actor?|an|a|她是演员吗？|一个职业前面用冠词|认识职业|rt20-905\n2|0|Here _ one more kitten.|is|are|这里还有一只小猫。|一只动物用here is|动物数量|rt20-906\n2|0|Please _ a new eraser.|bring|brings|请带一块新橡皮。|提醒同伴用动词原形|轻声提醒|rt20-907\n2|0|I like the umbrella. _ is nice.|It|They|我喜欢这把伞。它很好看。|这个东西用it|物品指代|rt20-908\n2|0|Look at _ big classroom.|the|an|看看那间大教室。|特指的地点用the|说地点|rt20-909\n2|0|Those seals _ hungry.|look|looks|那些海豹看起来饿了。|一群动物用动词原形|动物观察|rt20-900\n2|0|Let us _ the card.|share|shares|我们分享这张卡片吧。|一起行动用let us|邀请伙伴|rt20-901\n2|0|_ you see the crab?|Do|Does|你看到那只螃蟹了吗？|你作主语时用do|询问见闻|rt20-902\n2|0|My sister _ melons.|likes|like|妹妹喜欢吃甜瓜。|说妹妹的喜好时用likes|三人称用法|rt20-903\n2|0|Where _ the erasers?|are|is|那些橡皮在哪里？|多个物品用are|问物品位置|rt20-904\n2|0|Is she _ scientist?|a|an|她是科学家吗？|一个职业前面用冠词|认识职业|rt20-905\n2|0|Here _ one more bear.|is|are|这里还有一只熊。|一只动物用here is|动物数量|rt20-906\n2|0|Please _ a new watch.|bring|brings|请带一块新手表。|提醒同伴用动词原形|轻声提醒|rt20-907\n2|0|I like the shirt. _ is nice.|It|They|我喜欢这件衬衣。它很好看。|这个东西用it|物品指代|rt20-908\n2|0|Look at _ big cave.|the|an|看看那个大洞穴。|特指的地点用the|说地点|rt20-909\n2|0|Those kangaroos _ hungry.|look|looks|那些袋鼠看起来饿了。|一群动物用动词原形|动物观察|rt20-900\n2|0|Let us _ the bell.|share|shares|我们分享这个铃铛吧。|一起行动用let us|邀请伙伴|rt20-901\n2|0|_ you see the cabin?|Do|Does|你看到那间船舱了吗？|你作主语时用do|询问见闻|rt20-902\n2|0|My sister _ onions.|likes|like|妹妹喜欢吃洋葱。|说妹妹的喜好时用likes|三人称用法|rt20-903\n2|0|Where _ the puzzles?|are|is|那些拼图在哪里？|多个物品用are|问物品位置|rt20-904\n2|0|Is she _ sailor?|a|an|她是水手吗？|一个职业前面用冠词|认识职业|rt20-905\n2|0|Here _ one more panda.|is|are|这里还有一只熊猫。|一只动物用here is|动物数量|rt20-906\n2|0|Please _ a new sticker.|bring|brings|请带一张新贴纸。|提醒同伴用动词原形|轻声提醒|rt20-907\n2|0|I like the door. _ is nice.|It|They|我喜欢这扇门。它很好看。|这个东西用it|物品指代|rt20-908\n2|0|Look at _ big garden.|the|an|看看那座大花园。|特指的地点用the|说地点|rt20-909\n2|0|Those horses _ hungry.|look|looks|那些马看起来饿了。|一群动物用动词原形|动物观察|rt20-900\n2|0|Let us _ the crayon.|share|shares|我们分享这支蜡笔吧。|一起行动用let us|邀请伙伴|rt20-901\n2|0|_ you see the starfish?|Do|Does|你看到那只海星了吗？|你作主语时用do|询问见闻|rt20-902\n2|0|My sister _ peaches.|likes|like|妹妹喜欢吃桃子。|说妹妹的喜好时用likes|三人称用法|rt20-903\n2|0|Where _ the toy boats?|are|is|那些玩具船在哪里？|多个物品用are|问物品位置|rt20-904\n2|0|Is she _ teacher?|a|an|她是老师吗？|一个职业前面用冠词|认识职业|rt20-905\n2|0|Here _ one more hen.|is|are|这里还有一只母鸡。|一只动物用here is|动物数量|rt20-906\n2|0|Please _ a new bowl.|bring|brings|请带一个新碗。|提醒同伴用动词原形|轻声提醒|rt20-907\n2|0|I like the clock. _ is nice.|It|They|我喜欢这个钟。它很好看。|这个东西用it|物品指代|rt20-908\n2|0|Look at _ big tower.|the|an|看看那座大塔。|特指的地点用the|说地点|rt20-909\n2|0|Those dogs _ hungry.|look|looks|那些狗看起来饿了。|一群动物用动词原形|动物观察|rt20-900\n2|0|Let us _ the coin.|share|shares|我们分享这枚硬币吧。|一起行动用let us|邀请伙伴|rt20-901\n2|0|_ you see the canoe?|Do|Does|你看到那艘独木舟了吗？|你作主语时用do|询问见闻|rt20-902\n2|0|Where _ the tops?|are|is|那些陀螺在哪里？|多个物品用are|问物品位置|rt20-904\n2|0|Is she _ photographer?|a|an|她是摄影师吗？|一个职业前面用冠词|认识职业|rt20-905\n2|0|Here _ one more penguin.|is|are|这里还有一只企鹅。|一只动物用here is|动物数量|rt20-906\n2|0|Please _ a new card.|bring|brings|请带一张新卡片。|提醒同伴用动词原形|轻声提醒|rt20-907\n2|0|I like the coat. _ is nice.|It|They|我喜欢这件大衣。它很好看。|这个东西用it|物品指代|rt20-908\n2|0|Look at _ big castle.|the|an|看看那座大城堡。|特指的地点用the|说地点|rt20-909\n2|0|Those giraffes _ hungry.|look|looks|那些长颈鹿看起来饿了。|一群动物用动词原形|动物观察|rt20-900\n2|0|Let us _ the stamp.|share|shares|我们分享这枚邮票吧。|一起行动用let us|邀请伙伴|rt20-901\n2|0|_ you see the sailboat?|Do|Does|你看到那艘帆船了吗？|你作主语时用do|询问见闻|rt20-902\n2|0|Where _ the puppets?|are|is|那些手偶在哪里？|多个物品用are|问物品位置|rt20-904\n2|0|Is she _ dancer?|a|an|她是舞者吗？|一个职业前面用冠词|认识职业|rt20-905\n2|0|Here _ one more owl.|is|are|这里还有一只猫头鹰。|一只动物用here is|动物数量|rt20-906\n2|0|Please _ a new book.|bring|brings|请带一本新书。|提醒同伴用动词原形|轻声提醒|rt20-907\n2|0|I like the chair. _ is nice.|It|They|我喜欢这把椅子。它很好看。|这个东西用it|物品指代|rt20-908\n2|0|Look at _ big market.|the|an|看看那个大市场。|特指的地点用the|说地点|rt20-909\n2|0|Those wolves _ hungry.|look|looks|那些狼看起来饿了。|一群动物用动词原形|动物观察|rt20-900\n2|0|Let us _ the pencil.|share|shares|我们分享这支铅笔吧。|一起行动用let us|邀请伙伴|rt20-901\n2|0|_ you see the flag?|Do|Does|你看到那面旗帜了吗？|你作主语时用do|询问见闻|rt20-902\n2|0|Where _ the rulers?|are|is|那些尺子在哪里？|多个物品用are|问物品位置|rt20-904\n2|0|Is she _ swimmer?|a|an|她是游泳运动员吗？|一个职业前面用冠词|认识职业|rt20-905\n2|0|Here _ one more elephant.|is|are|这里还有一只大象。|一只动物用here is|动物数量|rt20-906\n2|0|Please _ a new box.|bring|brings|请带一个新盒子。|提醒同伴用动词原形|轻声提醒|rt20-907\n2|0|I like the shoe box. _ is nice.|It|They|我喜欢这个鞋盒。它很好看。|这个东西用it|物品指代|rt20-908\n2|0|Look at _ big station.|the|an|看看那座大车站。|特指的地点用the|说地点|rt20-909\n2|0|Those hamsters _ hungry.|look|looks|那些仓鼠看起来饿了。|一群动物用动词原形|动物观察|rt20-900\n2|0|Let us _ the brush.|share|shares|我们分享这把刷子吧。|一起行动用let us|邀请伙伴|rt20-901\n2|0|_ you see the sail?|Do|Does|你看到那张船帆了吗？|你作主语时用do|询问见闻|rt20-902\n2|0|Where _ the kites?|are|is|那些风筝在哪里？|多个物品用are|问物品位置|rt20-904\n2|0|Is she _ firefighter?|a|an|她是消防员吗？|一个职业前面用冠词|认识职业|rt20-905\n2|1|I want to _ a driver.|be|am|我想成为司机。|表示想成为要用be|描述工作|rt21-900\n2|1|_ she want a mango?|Does|Do|她想要一个芒果吗？|问她用does|询问偏好|rt21-901\n2|1|Can you see _ nets?|those|that|你看得到那些渔网吗？|多个物品用those|复数搭配|rt21-902\n2|1|The bird _ a name.|has|have|这只鸟有名字。|单数主语后面用has|谁在行动|rt21-903\n2|1|_ crayon is this?|Whose|Who|这支蜡笔是谁的？|名词前说谁的用whose|询问归属|rt21-904\n2|1|Please put _ toy cars here.|these|this|请把这些玩具车放在这里。|指多个用these|指定对象|rt21-905\n2|1|_ your bed new?|Is|Are|你的床是新的吗？|一个物品用is|询问状态|rt21-906\n2|1|You and I _ a map.|have|has|你和我有一张地图。|两个人用have|共同拥有|rt21-907\n2|1|We both _ monkeys.|love|loves|我们都很喜欢猴子。|我们用动词原形|说共同喜好|rt21-908\n2|1|How do I get _ the garden?|to|at|我怎么去花园？|去哪里前用to|问路|rt21-909\n2|1|I want to _ a musician.|be|am|我想成为音乐家。|表示想成为要用be|描述工作|rt21-900\n2|1|_ she want a potato?|Does|Do|她想要一个土豆吗？|问她用does|询问偏好|rt21-901\n2|1|Can you see _ reefs?|those|that|你看得到那些礁石吗？|多个物品用those|复数搭配|rt21-902\n2|1|The owl _ a name.|has|have|这只猫头鹰有名字。|单数主语后面用has|谁在行动|rt21-903\n2|1|_ map is this?|Whose|Who|这张地图是谁的？|名词前说谁的用whose|询问归属|rt21-904\n2|1|Please put _ blocks here.|these|this|请把这些积木放在这里。|指多个用these|指定对象|rt21-905\n2|1|_ your shoe box new?|Is|Are|你的鞋盒是新的吗？|一个物品用is|询问状态|rt21-906\n2|1|You and I _ a pen.|have|has|你和我有一支钢笔。|两个人用have|共同拥有|rt21-907\n2|1|We both _ seals.|love|loves|我们都很喜欢海豹。|我们用动词原形|说共同喜好|rt21-908\n2|1|How do I get _ the cafe?|to|at|我怎么去咖啡馆？|去哪里前用to|问路|rt21-909\n2|1|I want to _ a runner.|be|am|我想成为跑步选手。|表示想成为要用be|描述工作|rt21-900\n2|1|_ she want a lemon?|Does|Do|她想要一个柠檬吗？|问她用does|询问偏好|rt21-901\n2|1|Can you see _ seals?|those|that|你看得到那些海豹吗？|多个物品用those|复数搭配|rt21-902\n2|1|The panda _ a name.|has|have|这只熊猫有名字。|单数主语后面用has|谁在行动|rt21-903\n2|1|_ umbrella is this?|Whose|Who|这把伞是谁的？|名词前说谁的用whose|询问归属|rt21-904\n2|1|Please put _ puppets here.|these|this|请把这些手偶放在这里。|指多个用these|指定对象|rt21-905\n2|1|_ your sock new?|Is|Are|你的袜子是新的吗？|一个物品用is|询问状态|rt21-906\n2|1|You and I _ a bottle.|have|has|你和我有一个瓶子。|两个人用have|共同拥有|rt21-907\n2|1|We both _ hens.|love|loves|我们都很喜欢母鸡。|我们用动词原形|说共同喜好|rt21-908\n2|1|How do I get _ the pier?|to|at|我怎么去栈桥？|去哪里前用to|问路|rt21-909\n2|1|I want to _ a designer.|be|am|我想成为设计师。|表示想成为要用be|描述工作|rt21-900\n2|1|_ she want a sandwich?|Does|Do|她想要一个三明治吗？|问她用does|询问偏好|rt21-901\n2|1|Can you see _ docks?|those|that|你看得到那些码头吗？|多个物品用those|复数搭配|rt21-902\n2|1|The puppy _ a name.|has|have|这只小狗有名字。|单数主语后面用has|谁在行动|rt21-903\n2|1|_ brush is this?|Whose|Who|这把刷子是谁的？|名词前说谁的用whose|询问归属|rt21-904\n2|1|Please put _ balloons here.|these|this|请把这些气球放在这里。|指多个用these|指定对象|rt21-905\n2|1|_ your basket new?|Is|Are|你的篮子是新的吗？|一个物品用is|询问状态|rt21-906\n2|1|You and I _ a fork.|have|has|你和我有一把叉子。|两个人用have|共同拥有|rt21-907\n2|1|We both _ chicks.|love|loves|我们都很喜欢小鸡。|我们用动词原形|说共同喜好|rt21-908\n2|1|How do I get _ the tunnel?|to|at|我怎么去隧道？|去哪里前用to|问路|rt21-909\n2|1|I want to _ a guide.|be|am|我想成为导游。|表示想成为要用be|描述工作|rt21-900\n2|1|_ she want a strawberry?|Does|Do|她想要一颗草莓吗？|问她用does|询问偏好|rt21-901\n2|1|Can you see _ beaches?|those|that|你看得到那些沙滩吗？|多个物品用those|复数搭配|rt21-902\n2|1|The wolf _ a name.|has|have|这只狼有名字。|单数主语后面用has|谁在行动|rt21-903\n2|1|_ camera is this?|Whose|Who|这台相机是谁的？|名词前说谁的用whose|询问归属|rt21-904\n2|1|Please put _ cameras here.|these|this|请把这些相机放在这里。|指多个用these|指定对象|rt21-905\n2|1|_ your sweater new?|Is|Are|你的毛衣是新的吗？|一个物品用is|询问状态|rt21-906\n2|1|You and I _ an eraser.|have|has|你和我有一块橡皮。|两个人用have|共同拥有|rt21-907\n2|1|We both _ turtles.|love|loves|我们都很喜欢乌龟。|我们用动词原形|说共同喜好|rt21-908\n2|1|How do I get _ the beach?|to|at|我怎么去海滩？|去哪里前用to|问路|rt21-909\n2|1|I want to _ a photographer.|be|am|我想成为摄影师。|表示想成为要用be|描述工作|rt21-900\n2|1|_ she want an apple?|Does|Do|她想要一个苹果吗？|问她用does|询问偏好|rt21-901\n2|1|Can you see _ cabins?|those|that|你看得到那些船舱吗？|多个物品用those|复数搭配|rt21-902\n2|1|The cow _ a name.|has|have|这只奶牛有名字。|单数主语后面用has|谁在行动|rt21-903\n2|1|_ ribbon is this?|Whose|Who|这条丝带是谁的？|名词前说谁的用whose|询问归属|rt21-904\n2|1|Please put _ puzzles here.|these|this|请把这些拼图放在这里。|指多个用these|指定对象|rt21-905\n2|1|_ your piano new?|Is|Are|你的钢琴是新的吗？|一个物品用is|询问状态|rt21-906\n2|1|You and I _ a towel.|have|has|你和我有一条毛巾。|两个人用have|共同拥有|rt21-907\n2|1|We both _ snakes.|love|loves|我们都很喜欢蛇。|我们用动词原形|说共同喜好|rt21-908\n2|1|How do I get _ the classroom?|to|at|我怎么去教室？|去哪里前用to|问路|rt21-909\n2|1|I want to _ a pianist.|be|am|我想成为钢琴家。|表示想成为要用be|描述工作|rt21-900\n2|1|_ she want a grape?|Does|Do|她想要一颗葡萄吗？|问她用does|询问偏好|rt21-901\n2|1|Can you see _ islands?|those|that|你看得到那些岛吗？|多个物品用those|复数搭配|rt21-902\n2|1|The duck _ a name.|has|have|这只鸭子有名字。|单数主语后面用has|谁在行动|rt21-903\n2|1|_ bag is this?|Whose|Who|这个包是谁的？|名词前说谁的用whose|询问归属|rt21-904\n2|1|Please put _ watches here.|these|this|请把这些手表放在这里。|指多个用these|指定对象|rt21-905\n2|1|_ your umbrella new?|Is|Are|你的伞是新的吗？|一个物品用is|询问状态|rt21-906\n2|1|You and I _ a pencil case.|have|has|你和我有一个铅笔盒。|两个人用have|共同拥有|rt21-907\n2|1|We both _ mice.|love|loves|我们都很喜欢老鼠。|我们用动词原形|说共同喜好|rt21-908\n2|1|How do I get _ the pool?|to|at|我怎么去水池？|去哪里前用to|问路|rt21-909\n2|1|I want to _ an astronaut.|be|am|我想成为宇航员。|表示想成为要用be|描述工作|rt21-900\n2|1|_ she want a pineapple?|Does|Do|她想要一个菠萝吗？|问她用does|询问偏好|rt21-901\n2|1|Can you see _ shells?|those|that|你看得到那些贝壳吗？|多个物品用those|复数搭配|rt21-902\n2|1|The monkey _ a name.|has|have|这只猴子有名字。|单数主语后面用has|谁在行动|rt21-903\n2|1|_ backpack is this?|Whose|Who|这个背包是谁的？|名词前说谁的用whose|询问归属|rt21-904\n2|1|Please put _ robots here.|these|this|请把这些机器人放在这里。|指多个用these|指定对象|rt21-905\n2|1|_ your mirror new?|Is|Are|你的镜子是新的吗？|一个物品用is|询问状态|rt21-906\n2|1|You and I _ a card.|have|has|你和我有一张卡片。|两个人用have|共同拥有|rt21-907\n2|1|We both _ foxes.|love|loves|我们都很喜欢狐狸。|我们用动词原形|说共同喜好|rt21-908\n2|1|How do I get _ the castle?|to|at|我怎么去城堡？|去哪里前用to|问路|rt21-909\n2|1|I want to _ a sailor.|be|am|我想成为水手。|表示想成为要用be|描述工作|rt21-900\n2|1|_ she want a pumpkin?|Does|Do|她想要一个南瓜吗？|问她用does|询问偏好|rt21-901\n2|1|Can you see _ caves?|those|that|你看得到那些洞穴吗？|多个物品用those|复数搭配|rt21-902\n2|1|The otter _ a name.|has|have|这只水獭有名字。|单数主语后面用has|谁在行动|rt21-903\n2|1|_ whistle is this?|Whose|Who|这个哨子是谁的？|名词前说谁的用whose|询问归属|rt21-904\n2|1|Please put _ rings here.|these|this|请把这些戒指放在这里。|指多个用these|指定对象|rt21-905\n2|1|_ your belt new?|Is|Are|你的腰带是新的吗？|一个物品用is|询问状态|rt21-906\n2|1|You and I _ a key.|have|has|你和我有一把钥匙。|两个人用have|共同拥有|rt21-907\n2|1|We both _ wolves.|love|loves|我们都很喜欢狼。|我们用动词原形|说共同喜好|rt21-908\n2|1|How do I get _ the cave?|to|at|我怎么去洞穴？|去哪里前用to|问路|rt21-909\n2|1|I want to _ a nurse.|be|am|我想成为护士。|表示想成为要用be|描述工作|rt21-900\n2|1|_ she want a pear?|Does|Do|她想要一个梨吗？|问她用does|询问偏好|rt21-901\n2|1|Can you see _ canoes?|those|that|你看得到那些独木舟吗？|多个物品用those|复数搭配|rt21-902\n2|1|The horse _ a name.|has|have|这只马有名字。|单数主语后面用has|谁在行动|rt21-903\n2|1|_ picture is this?|Whose|Who|这幅画是谁的？|名词前说谁的用whose|询问归属|rt21-904\n2|1|Please put _ keys here.|these|this|请把这些钥匙放在这里。|指多个用these|指定对象|rt21-905\n2|1|_ your shoe new?|Is|Are|你的鞋是新的吗？|一个物品用is|询问状态|rt21-906\n2|1|You and I _ a watch.|have|has|你和我有一块手表。|两个人用have|共同拥有|rt21-907\n2|1|We both _ zebras.|love|loves|我们都很喜欢斑马。|我们用动词原形|说共同喜好|rt21-908\n2|1|How do I get _ the tower?|to|at|我怎么去塔？|去哪里前用to|问路|rt21-909\n2|1|I want to _ a coach.|be|am|我想成为教练。|表示想成为要用be|描述工作|rt21-900\n2|1|_ she want an onion?|Does|Do|她想要一个洋葱吗？|问她用does|询问偏好|rt21-901\n2|1|Can you see _ rafts?|those|that|你看得到那些木筏吗？|多个物品用those|复数搭配|rt21-902\n2|1|The goat _ a name.|has|have|这只山羊有名字。|单数主语后面用has|谁在行动|rt21-903\n2|1|_ notebook is this?|Whose|Who|这本笔记本是谁的？|名词前说谁的用whose|询问归属|rt21-904\n2|1|Please put _ toys here.|these|this|请把这些玩具放在这里。|指多个用these|指定对象|rt21-905\n2|1|_ your skirt new?|Is|Are|你的裙子是新的吗？|一个物品用is|询问状态|rt21-906\n2|1|You and I _ a plate.|have|has|你和我有一个盘子。|两个人用have|共同拥有|rt21-907\n2|1|We both _ puppies.|love|loves|我们都很喜欢小狗。|我们用动词原形|说共同喜好|rt21-908\n2|1|How do I get _ the gate?|to|at|我怎么去大门？|去哪里前用to|问路|rt21-909\n2|1|I want to _ a firefighter.|be|am|我想成为消防员。|表示想成为要用be|描述工作|rt21-900\n2|1|_ she want an egg?|Does|Do|她想要一枚鸡蛋吗？|问她用does|询问偏好|rt21-901\n2|1|Can you see _ buoys?|those|that|你看得到那些浮标吗？|多个物品用those|复数搭配|rt21-902\n2|1|The pig _ a name.|has|have|这只猪有名字。|单数主语后面用has|谁在行动|rt21-903\n2|1|_ scarf is this?|Whose|Who|这条围巾是谁的？|名词前说谁的用whose|询问归属|rt21-904\n2|1|Please put _ toy boats here.|these|this|请把这些玩具船放在这里。|指多个用these|指定对象|rt21-905\n2|1|_ your clock new?|Is|Are|你的钟是新的吗？|一个物品用is|询问状态|rt21-906\n2|1|You and I _ a fan.|have|has|你和我有一把扇子。|两个人用have|共同拥有|rt21-907\n2|1|We both _ cats.|love|loves|我们都很喜欢猫。|我们用动词原形|说共同喜好|rt21-908\n2|1|How do I get _ the village?|to|at|我怎么去村庄？|去哪里前用to|问路|rt21-909\n2|1|_ she want a carrot?|Does|Do|她想要一根胡萝卜吗？|问她用does|询问偏好|rt21-901\n2|1|Can you see _ harbors?|those|that|你看得到那些港口吗？|多个物品用those|复数搭配|rt21-902\n2|1|The zebra _ a name.|has|have|这只斑马有名字。|单数主语后面用has|谁在行动|rt21-903\n2|1|_ pencil case is this?|Whose|Who|这个铅笔盒是谁的？|名词前说谁的用whose|询问归属|rt21-904\n2|1|Please put _ teddy bears here.|these|this|请把这些玩具熊放在这里。|指多个用these|指定对象|rt21-905\n2|1|_ your coat new?|Is|Are|你的大衣是新的吗？|一个物品用is|询问状态|rt21-906\n2|1|You and I _ a camera.|have|has|你和我有一台相机。|两个人用have|共同拥有|rt21-907\n2|1|We both _ rabbits.|love|loves|我们都很喜欢兔子。|我们用动词原形|说共同喜好|rt21-908\n2|1|How do I get _ the lighthouse?|to|at|我怎么去灯塔？|去哪里前用to|问路|rt21-909\n2|1|_ she want a peach?|Does|Do|她想要一个桃子吗？|问她用does|询问偏好|rt21-901\n2|1|Can you see _ waves?|those|that|你看得到那些海浪吗？|多个物品用those|复数搭配|rt21-902\n2|1|The dog _ a name.|has|have|这只狗有名字。|单数主语后面用has|谁在行动|rt21-903\n2|1|_ stamp is this?|Whose|Who|这枚邮票是谁的？|名词前说谁的用whose|询问归属|rt21-904\n2|1|Please put _ bottles here.|these|this|请把这些瓶子放在这里。|指多个用these|指定对象|rt21-905\n2|1|_ your table new?|Is|Are|你的桌子是新的吗？|一个物品用is|询问状态|rt21-906\n2|1|You and I _ a stamp.|have|has|你和我有一枚邮票。|两个人用have|共同拥有|rt21-907\n2|1|We both _ ducks.|love|loves|我们都很喜欢鸭子。|我们用动词原形|说共同喜好|rt21-908\n2|1|How do I get _ the harbor?|to|at|我怎么去港口？|去哪里前用to|问路|rt21-909\n2|1|_ she want a plum?|Does|Do|她想要一个李子吗？|问她用does|询问偏好|rt21-901\n2|1|Can you see _ seagulls?|those|that|你看得到那些海鸥吗？|多个物品用those|复数搭配|rt21-902\n2|1|The elephant _ a name.|has|have|这只大象有名字。|单数主语后面用has|谁在行动|rt21-903\n2|1|_ pouch is this?|Whose|Who|这个小袋是谁的？|名词前说谁的用whose|询问归属|rt21-904\n2|1|Please put _ plates here.|these|this|请把这些盘子放在这里。|指多个用these|指定对象|rt21-905\n2|1|_ your cap new?|Is|Are|你的鸭舌帽是新的吗？|一个物品用is|询问状态|rt21-906\n2|1|You and I _ a coin.|have|has|你和我有一枚硬币。|两个人用have|共同拥有|rt21-907\n2|1|We both _ cows.|love|loves|我们都很喜欢奶牛。|我们用动词原形|说共同喜好|rt21-908\n2|1|How do I get _ the bridge?|to|at|我怎么去桥？|去哪里前用to|问路|rt21-909\n2|1|_ she want a coconut?|Does|Do|她想要一个椰子吗？|问她用does|询问偏好|rt21-901\n2|1|Can you see _ pearls?|those|that|你看得到那些珍珠吗？|多个物品用those|复数搭配|rt21-902\n2|1|The parrot _ a name.|has|have|这只鹦鹉有名字。|单数主语后面用has|谁在行动|rt21-903\n2|1|_ pencil is this?|Whose|Who|这支铅笔是谁的？|名词前说谁的用whose|询问归属|rt21-904\n2|1|Please put _ forks here.|these|this|请把这些叉子放在这里。|指多个用these|指定对象|rt21-905\n2|1|_ your sofa new?|Is|Are|你的沙发是新的吗？|一个物品用is|询问状态|rt21-906\n2|1|You and I _ a gift.|have|has|你和我有一份礼物。|两个人用have|共同拥有|rt21-907\n2|1|We both _ kangaroos.|love|loves|我们都很喜欢袋鼠。|我们用动词原形|说共同喜好|rt21-908\n2|1|How do I get _ the clinic?|to|at|我怎么去诊所？|去哪里前用to|问路|rt21-909\n2|1|_ she want a mushroom?|Does|Do|她想要一朵蘑菇吗？|问她用does|询问偏好|rt21-901\n2|1|Can you see _ submarines?|those|that|你看得到那些潜艇吗？|多个物品用those|复数搭配|rt21-902\n2|1|The camel _ a name.|has|have|这只骆驼有名字。|单数主语后面用has|谁在行动|rt21-903\n2|1|_ sticker is this?|Whose|Who|这张贴纸是谁的？|名词前说谁的用whose|询问归属|rt21-904\n2|1|Please put _ toy trains here.|these|this|请把这些玩具火车放在这里。|指多个用these|指定对象|rt21-905\n2|1|_ your scarf new?|Is|Are|你的围巾是新的吗？|一个物品用is|询问状态|rt21-906\n2|1|You and I _ a bowl.|have|has|你和我有一个碗。|两个人用have|共同拥有|rt21-907\n2|1|We both _ bears.|love|loves|我们都很喜欢熊。|我们用动词原形|说共同喜好|rt21-908\n2|1|_ she want a cucumber?|Does|Do|她想要一根黄瓜吗？|问她用does|询问偏好|rt21-901\n2|1|Can you see _ dolphins?|those|that|你看得到那些海豚吗？|多个物品用those|复数搭配|rt21-902\n2|1|The chick _ a name.|has|have|这只小鸡有名字。|单数主语后面用has|谁在行动|rt21-903\n2|1|_ mask is this?|Whose|Who|这个面具是谁的？|名词前说谁的用whose|询问归属|rt21-904\n2|1|Please put _ towels here.|these|this|请把这些毛巾放在这里。|指多个用these|指定对象|rt21-905\n2|1|_ your shelf new?|Is|Are|你的架子是新的吗？|一个物品用is|询问状态|rt21-906\n2|1|You and I _ a brush.|have|has|你和我有一支画笔。|两个人用have|共同拥有|rt21-907\n2|1|We both _ giraffes.|love|loves|我们都很喜欢长颈鹿。|我们用动词原形|说共同喜好|rt21-908\n2|1|_ she want an orange?|Does|Do|她想要一个橙子吗？|问她用does|询问偏好|rt21-901\n2|1|Can you see _ sailboats?|those|that|你看得到那些帆船吗？|多个物品用those|复数搭配|rt21-902\n2|1|The goose _ a name.|has|have|这只鹅有名字。|单数主语后面用has|谁在行动|rt21-903\n2|1|_ eraser is this?|Whose|Who|这块橡皮是谁的？|名词前说谁的用whose|询问归属|rt21-904\n2|1|Please put _ fans here.|these|this|请把这些扇子放在这里。|指多个用these|指定对象|rt21-905\n2|1|_ your TV new?|Is|Are|你的电视机是新的吗？|一个物品用is|询问状态|rt21-906\n2|1|You and I _ a bell.|have|has|你和我有一个铃铛。|两个人用have|共同拥有|rt21-907\n2|1|We both _ horses.|love|loves|我们都很喜欢马。|我们用动词原形|说共同喜好|rt21-908\n2|1|_ she want a cake?|Does|Do|她想要一块蛋糕吗？|问她用does|询问偏好|rt21-901\n2|1|Can you see _ whales?|those|that|你看得到那些鲸吗？|多个物品用those|复数搭配|rt21-902\n2|1|The rabbit _ a name.|has|have|这只兔子有名字。|单数主语后面用has|谁在行动|rt21-903\n2|1|_ bottle is this?|Whose|Who|这个瓶子是谁的？|名词前说谁的用whose|询问归属|rt21-904\n2|1|Please put _ kites here.|these|this|请把这些风筝放在这里。|指多个用these|指定对象|rt21-905\n2|1|_ your hat new?|Is|Are|你的帽子是新的吗？|一个物品用is|询问状态|rt21-906\n2|1|You and I _ a notebook.|have|has|你和我有一本笔记本。|两个人用have|共同拥有|rt21-907\n2|1|We both _ pandas.|love|loves|我们都很喜欢熊猫。|我们用动词原形|说共同喜好|rt21-908\n2|1|_ she want a tomato?|Does|Do|她想要一个番茄吗？|问她用does|询问偏好|rt21-901\n2|1|Can you see _ flags?|those|that|你看得到那些旗帜吗？|多个物品用those|复数搭配|rt21-902\n2|1|The bear _ a name.|has|have|这只熊有名字。|单数主语后面用has|谁在行动|rt21-903\n2|1|_ pen is this?|Whose|Who|这支钢笔是谁的？|名词前说谁的用whose|询问归属|rt21-904\n2|2|I would like two _.|sandwiches|sandwich|我想要两个三明治。|想要两份用复数|点餐数量|rt22-900\n2|2|I am _ the tigers.|watching|watch|我正在观察那些老虎。|正在看用watching|正在观察|rt22-901\n2|2|Is the pencil _?|his|he|那支铅笔是他的吗？|物品是他的用his|指明归属|rt22-902\n2|2|My neighbor _ a coach.|is|am|我的邻居是教练。|一个职业用is|认识他人|rt22-903\n2|2|Meet me _ the cave.|at|to|在洞穴和我碰面。|到地点碰面用at|约定地点|rt22-904\n2|2|Shall we _ the bags?|pack|packs|我们一起打包行李好吗？|一起行动用动词原形|提出建议|rt22-905\n2|2|She is _ a dog.|drawing|draws|她正在画一只狗。|正在画用drawing|画动物|rt22-906\n2|2|We will _ the boats.|count|counts|我们将数小船。|将来会做用will加原形|提前计划|rt22-907\n2|2|Where is _ computer now?|her|she|她的电脑现在在哪儿？|她的物品用her|所属关系|rt22-908\n2|2|I need the postcard. Give _ to me.|it|its|我需要明信片。把它给我。|单个东西用it|说物品功能|rt22-909\n2|2|I am _ the dogs.|watching|watch|我正在观察那些狗。|正在看用watching|正在观察|rt22-901\n2|2|Is the coin _?|his|he|那枚硬币是他的吗？|物品是他的用his|指明归属|rt22-902\n2|2|My neighbor _ a painter.|is|am|我的邻居是油画家。|一个职业用is|认识他人|rt22-903\n2|2|Meet me _ the zoo.|at|to|在动物园和我碰面。|到地点碰面用at|约定地点|rt22-904\n2|2|Shall we _ apples?|pick|picks|我们一起摘苹果好吗？|一起行动用动词原形|提出建议|rt22-905\n2|2|She is _ a hen.|drawing|draws|她正在画一只母鸡。|正在画用drawing|画动物|rt22-906\n2|2|We will _ a raft.|test|tests|我们将测试木筏。|将来会做用will加原形|提前计划|rt22-907\n2|2|Where is _ basket now?|her|she|她的篮子现在在哪儿？|她的物品用her|所属关系|rt22-908\n2|2|I need the brush. Give _ to me.|it|its|我需要刷子。把它给我。|单个东西用it|说物品功能|rt22-909\n2|2|I am _ the seals.|watching|watch|我正在观察那些海豹。|正在看用watching|正在观察|rt22-901\n2|2|Is the map _?|his|he|那张地图是他的吗？|物品是他的用his|指明归属|rt22-902\n2|2|My neighbor _ a guide.|is|am|我的邻居是导游。|一个职业用is|认识他人|rt22-903\n2|2|Meet me _ the castle.|at|to|在城堡和我碰面。|到地点碰面用at|约定地点|rt22-904\n2|2|Shall we _ photos?|take|takes|我们一起拍照好吗？|一起行动用动词原形|提出建议|rt22-905\n2|2|She is _ a wolf.|drawing|draws|她正在画一只狼。|正在画用drawing|画动物|rt22-906\n2|2|We will _ a wave.|draw|draws|我们将画海浪。|将来会做用will加原形|提前计划|rt22-907\n2|2|Where is _ shoe box now?|her|she|她的鞋盒现在在哪儿？|她的物品用her|所属关系|rt22-908\n2|2|I need the camera. Give _ to me.|it|its|我需要相机。把它给我。|单个东西用it|说物品功能|rt22-909\n2|2|I am _ the goats.|watching|watch|我正在观察那些山羊。|正在看用watching|正在观察|rt22-901\n2|2|Is the box _?|his|he|那个盒子是他的吗？|物品是他的用his|指明归属|rt22-902\n2|2|My neighbor _ a photographer.|is|am|我的邻居是摄影师。|一个职业用is|认识他人|rt22-903\n2|2|Meet me _ the cafe.|at|to|在咖啡馆和我碰面。|到地点碰面用at|约定地点|rt22-904\n2|2|Shall we _ the zoo?|visit|visits|我们一起逛动物园好吗？|一起行动用动词原形|提出建议|rt22-905\n2|2|She is _ a cow.|drawing|draws|她正在画一只奶牛。|正在画用drawing|画动物|rt22-906\n2|2|We will _ shells.|collect|collects|我们将收集贝壳。|将来会做用will加原形|提前计划|rt22-907\n2|2|Where is _ sock now?|her|she|她的袜子现在在哪儿？|她的物品用her|所属关系|rt22-908\n2|2|I need the pencil case. Give _ to me.|it|its|我需要铅笔盒。把它给我。|单个东西用it|说物品功能|rt22-909\n2|2|I am _ the wolves.|watching|watch|我正在观察那些狼。|正在看用watching|正在观察|rt22-901\n2|2|Is the brush _?|his|he|那把刷子是他的吗？|物品是他的用his|指明归属|rt22-902\n2|2|My neighbor _ an actor.|is|am|我的邻居是演员。|一个职业用is|认识他人|rt22-903\n2|2|Meet me _ the garden.|at|to|在花园和我碰面。|到地点碰面用at|约定地点|rt22-904\n2|2|Shall we _ the votes?|count|counts|我们一起计票好吗？|一起行动用动词原形|提出建议|rt22-905\n2|2|She is _ a zebra.|drawing|draws|她正在画一只斑马。|正在画用drawing|画动物|rt22-906\n2|2|We will _ the bay.|visit|visits|我们将游览海湾。|将来会做用will加原形|提前计划|rt22-907\n2|2|Where is _ belt now?|her|she|她的腰带现在在哪儿？|她的物品用her|所属关系|rt22-908\n2|2|I need the towel. Give _ to me.|it|its|我需要毛巾。把它给我。|单个东西用it|说物品功能|rt22-909\n2|2|I am _ the kangaroos.|watching|watch|我正在观察那些袋鼠。|正在看用watching|正在观察|rt22-901\n2|2|Is the notebook _?|his|he|那本笔记本是他的吗？|物品是他的用his|指明归属|rt22-902\n2|2|My neighbor _ a sailor.|is|am|我的邻居是水手。|一个职业用is|认识他人|rt22-903\n2|2|Meet me _ the market.|at|to|在市场和我碰面。|到地点碰面用at|约定地点|rt22-904\n2|2|Shall we _ the gate?|open|opens|我们一起打开大门好吗？|一起行动用动词原形|提出建议|rt22-905\n2|2|She is _ a parrot.|drawing|draws|她正在画一只鹦鹉。|正在画用drawing|画动物|rt22-906\n2|2|We will _ a leaf.|measure|measures|我们将测量叶子。|将来会做用will加原形|提前计划|rt22-907\n2|2|Where is _ shoe now?|her|she|她的鞋现在在哪儿？|她的物品用her|所属关系|rt22-908\n2|2|I need the stamp. Give _ to me.|it|its|我需要邮票。把它给我。|单个东西用it|说物品功能|rt22-909\n2|2|I am _ the snakes.|watching|watch|我正在观察那些蛇。|正在看用watching|正在观察|rt22-901\n2|2|Is the stamp _?|his|he|那枚邮票是他的吗？|物品是他的用his|指明归属|rt22-902\n2|2|My neighbor _ a cook.|is|am|我的邻居是厨师。|一个职业用is|认识他人|rt22-903\n2|2|Meet me _ the hotel.|at|to|在酒店和我碰面。|到地点碰面用at|约定地点|rt22-904\n2|2|Shall we _ the keys?|collect|collects|我们一起收集钥匙好吗？|一起行动用动词原形|提出建议|rt22-905\n2|2|She is _ a goat.|drawing|draws|她正在画一只山羊。|正在画用drawing|画动物|rt22-906\n2|2|We will _ to birds.|listen|listens|我们将听鸟叫。|将来会做用will加原形|提前计划|rt22-907\n2|2|Where is _ door now?|her|she|她的门现在在哪儿？|她的物品用her|所属关系|rt22-908\n2|2|I need the crayon. Give _ to me.|it|its|我需要蜡笔。把它给我。|单个东西用it|说物品功能|rt22-909\n2|2|I am _ the geese.|watching|watch|我正在观察那些鹅。|正在看用watching|正在观察|rt22-901\n2|2|Is the eraser _?|his|he|那块橡皮是他的吗？|物品是他的用his|指明归属|rt22-902\n2|2|My neighbor _ a nurse.|is|am|我的邻居是护士。|一个职业用is|认识他人|rt22-903\n2|2|Meet me _ the theater.|at|to|在剧院和我碰面。|到地点碰面用at|约定地点|rt22-904\n2|2|Shall we _ a ball?|catch|catches|我们一起接球好吗？|一起行动用动词原形|提出建议|rt22-905\n2|2|She is _ a turtle.|drawing|draws|她正在画一只乌龟。|正在画用drawing|画动物|rt22-906\n2|2|We will _ the chart.|copy|copies|我们将抄录图表。|将来会做用will加原形|提前计划|rt22-907\n2|2|Where is _ radio now?|her|she|她的收音机现在在哪儿？|她的物品用her|所属关系|rt22-908\n2|2|I need the scarf. Give _ to me.|it|its|我需要围巾。把它给我。|单个东西用it|说物品功能|rt22-909\n2|2|I am _ the lions.|watching|watch|我正在观察那些狮子。|正在看用watching|正在观察|rt22-901\n2|2|Is the whistle _?|his|he|那个哨子是他的吗？|物品是他的用his|指明归属|rt22-902\n2|2|My neighbor _ a designer.|is|am|我的邻居是设计师。|一个职业用is|认识他人|rt22-903\n2|2|Meet me _ the farm.|at|to|在农场和我碰面。|到地点碰面用at|约定地点|rt22-904\n2|2|Shall we _ a flag?|design|designs|我们一起设计旗帜好吗？|一起行动用动词原形|提出建议|rt22-905\n2|2|She is _ a kangaroo.|drawing|draws|她正在画一只袋鼠。|正在画用drawing|画动物|rt22-906\n2|2|We will _ the seals.|count|counts|我们将数海豹。|将来会做用will加原形|提前计划|rt22-907\n2|2|Where is _ shirt now?|her|she|她的衬衣现在在哪儿？|她的物品用her|所属关系|rt22-908\n2|2|I need the basket. Give _ to me.|it|its|我需要篮子。把它给我。|单个东西用it|说物品功能|rt22-909\n2|2|I am _ the chicks.|watching|watch|我正在观察那些小鸡。|正在看用watching|正在观察|rt22-901\n2|2|Is the coat _?|his|he|那件外套是他的吗？|物品是他的用his|指明归属|rt22-902\n2|2|My neighbor _ a firefighter.|is|am|我的邻居是消防员。|一个职业用is|认识他人|rt22-903\n2|2|Meet me _ the aquarium.|at|to|在水族馆和我碰面。|到地点碰面用at|约定地点|rt22-904\n2|2|Shall we _ a movie?|watch|watches|我们一起看电影好吗？|一起行动用动词原形|提出建议|rt22-905\n2|2|She is _ a horse.|drawing|draws|她正在画一只马。|正在画用drawing|画动物|rt22-906\n2|2|We will _ the boat.|name|names|我们将给船取名。|将来会做用will加原形|提前计划|rt22-907\n2|2|Where is _ window now?|her|she|她的窗现在在哪儿？|她的物品用her|所属关系|rt22-908\n2|2|I need the notebook. Give _ to me.|it|its|我需要笔记本。把它给我。|单个东西用it|说物品功能|rt22-909\n2|2|I am _ the mice.|watching|watch|我正在观察那些老鼠。|正在看用watching|正在观察|rt22-901\n2|2|Is the pen _?|his|he|那支钢笔是他的吗？|物品是他的用his|指明归属|rt22-902\n2|2|My neighbor _ a vet.|is|am|我的邻居是兽医。|一个职业用is|认识他人|rt22-903\n2|2|Meet me _ the village.|at|to|在村庄和我碰面。|到地点碰面用at|约定地点|rt22-904\n2|2|Shall we _ a song?|sing|sings|我们一起唱歌好吗？|一起行动用动词原形|提出建议|rt22-905\n2|2|She is _ a camel.|drawing|draws|她正在画一只骆驼。|正在画用drawing|画动物|rt22-906\n2|2|We will _ the rope.|check|checks|我们将检查绳子。|将来会做用will加原形|提前计划|rt22-907\n2|2|Where is _ table now?|her|she|她的桌子现在在哪儿？|她的物品用her|所属关系|rt22-908\n2|2|I need the box. Give _ to me.|it|its|我需要盒子。把它给我。|单个东西用it|说物品功能|rt22-909\n2|2|I am _ the rabbits.|watching|watch|我正在观察那些兔子。|正在看用watching|正在观察|rt22-901\n2|2|Is the glove _?|his|he|那只手套是他的吗？|物品是他的用his|指明归属|rt22-902\n2|2|My neighbor _ an inventor.|is|am|我的邻居是发明家。|一个职业用is|认识他人|rt22-903\n2|2|Meet me _ the harbor.|at|to|在港口和我碰面。|到地点碰面用at|约定地点|rt22-904\n2|2|Shall we _ a story?|share|shares|我们一起分享故事好吗？|一起行动用动词原形|提出建议|rt22-905\n2|2|She is _ a pig.|drawing|draws|她正在画一只猪。|正在画用drawing|画动物|rt22-906\n2|2|We will _ a whale.|draw|draws|我们将画鲸鱼。|将来会做用will加原形|提前计划|rt22-907\n2|2|Where is _ piano now?|her|she|她的钢琴现在在哪儿？|她的物品用her|所属关系|rt22-908\n2|2|I need the whistle. Give _ to me.|it|its|我需要哨子。把它给我。|单个东西用it|说物品功能|rt22-909\n2|2|I am _ the pigs.|watching|watch|我正在观察那些猪。|正在看用watching|正在观察|rt22-901\n2|2|Is the sticker _?|his|he|那张贴纸是他的吗？|物品是他的用his|指明归属|rt22-902\n2|2|My neighbor _ a player.|is|am|我的邻居是选手。|一个职业用is|认识他人|rt22-903\n2|2|Meet me _ the park.|at|to|在公园和我碰面。|到地点碰面用at|约定地点|rt22-904\n2|2|Shall we _ a map?|draw|draws|我们一起画地图好吗？|一起行动用动词原形|提出建议|rt22-905\n2|2|She is _ a goose.|drawing|draws|她正在画一只鹅。|正在画用drawing|画动物|rt22-906\n2|2|We will _ the radio.|test|tests|我们将测试电台。|将来会做用will加原形|提前计划|rt22-907\n2|2|Where is _ scarf now?|her|she|她的围巾现在在哪儿？|她的物品用her|所属关系|rt22-908\n2|2|I need the glove. Give _ to me.|it|its|我需要手套。把它给我。|单个东西用it|说物品功能|rt22-909\n2|2|I am _ the puppies.|watching|watch|我正在观察那些小狗。|正在看用watching|正在观察|rt22-901\n2|2|Is the ruler _?|his|he|那把尺子是他的吗？|物品是他的用his|指明归属|rt22-902\n2|2|My neighbor _ a worker.|is|am|我的邻居是工人。|一个职业用is|认识他人|rt22-903\n2|2|Meet me _ the playground.|at|to|在操场和我碰面。|到地点碰面用at|约定地点|rt22-904\n2|2|Shall we _ a sign?|paint|paints|我们一起画标牌好吗？|一起行动用动词原形|提出建议|rt22-905\n2|2|She is _ a penguin.|drawing|draws|她正在画一只企鹅。|正在画用drawing|画动物|rt22-906\n2|2|We will _ the path.|follow|follows|我们将沿小路走。|将来会做用will加原形|提前计划|rt22-907\n2|2|Where is _ glove now?|her|she|她的手套现在在哪儿？|她的物品用her|所属关系|rt22-908\n2|2|I need the ticket. Give _ to me.|it|its|我需要票。把它给我。|单个东西用it|说物品功能|rt22-909\n2|2|I am _ the cows.|watching|watch|我正在观察那些奶牛。|正在看用watching|正在观察|rt22-901\n2|2|Is the crayon _?|his|he|那支蜡笔是他的吗？|物品是他的用his|指明归属|rt22-902\n2|2|My neighbor _ a runner.|is|am|我的邻居是跑步选手。|一个职业用is|认识他人|rt22-903\n2|2|Meet me _ the library.|at|to|在图书馆和我碰面。|到地点碰面用at|约定地点|rt22-904\n2|2|Shall we _ a tree?|climb|climbs|我们一起爬树好吗？|一起行动用动词原形|提出建议|rt22-905\n2|2|She is _ a hamster.|drawing|draws|她正在画一只仓鼠。|正在画用drawing|画动物|rt22-906\n2|2|We will _ the box.|carry|carries|我们将搬箱子。|将来会做用will加原形|提前计划|rt22-907\n2|2|Where is _ coat now?|her|she|她的大衣现在在哪儿？|她的物品用her|所属关系|rt22-908\n2|2|I need the ribbon. Give _ to me.|it|its|我需要丝带。把它给我。|单个东西用it|说物品功能|rt22-909\n2|2|I am _ the zebras.|watching|watch|我正在观察那些斑马。|正在看用watching|正在观察|rt22-901\n2|2|Is the towel _?|his|he|那条毛巾是他的吗？|物品是他的用his|指明归属|rt22-902\n2|2|My neighbor _ an astronaut.|is|am|我的邻居是宇航员。|一个职业用is|认识他人|rt22-903\n2|2|Meet me _ the pool.|at|to|在水池和我碰面。|到地点碰面用at|约定地点|rt22-904\n2|2|Shall we _ the game?|start|starts|我们一起开始游戏好吗？|一起行动用动词原形|提出建议|rt22-905\n2|2|She is _ a panda.|drawing|draws|她正在画一只熊猫。|正在画用drawing|画动物|rt22-906\n2|2|We will _ the deck.|clean|cleans|我们将打扫甲板。|将来会做用will加原形|提前计划|rt22-907\n2|2|Where is _ mirror now?|her|she|她的镜子现在在哪儿？|她的物品用her|所属关系|rt22-908\n2|2|I need the pencil. Give _ to me.|it|its|我需要铅笔。把它给我。|单个东西用it|说物品功能|rt22-909\n2|2|I am _ the owls.|watching|watch|我正在观察那些猫头鹰。|正在看用watching|正在观察|rt22-901\n2|2|Is the ribbon _?|his|he|那条丝带是他的吗？|物品是他的用his|指明归属|rt22-902\n2|2|My neighbor _ a singer.|is|am|我的邻居是歌手。|一个职业用is|认识他人|rt22-903\n2|2|Meet me _ the tunnel.|at|to|在隧道和我碰面。|到地点碰面用at|约定地点|rt22-904\n2|2|Shall we _ the desks?|tidy|tidies|我们一起整理桌子好吗？|一起行动用动词原形|提出建议|rt22-905\n2|2|She is _ a bird.|drawing|draws|她正在画一只鸟。|正在画用drawing|画动物|rt22-906\n2|2|We will _ a model.|build|builds|我们将制作模型。|将来会做用will加原形|提前计划|rt22-907\n2|2|Where is _ boot now?|her|she|她的靴子现在在哪儿？|她的物品用her|所属关系|rt22-908\n2|2|I need the backpack. Give _ to me.|it|its|我需要背包。把它给我。|单个东西用it|说物品功能|rt22-909\n2|2|I am _ the foxes.|watching|watch|我正在观察那些狐狸。|正在看用watching|正在观察|rt22-901\n2|2|Is the pencil case _?|his|he|那个铅笔盒是他的吗？|物品是他的用his|指明归属|rt22-902\n2|2|My neighbor _ a teacher.|is|am|我的邻居是老师。|一个职业用is|认识他人|rt22-903\n2|2|Meet me _ the pier.|at|to|在栈桥和我碰面。|到地点碰面用at|约定地点|rt22-904\n2|2|Shall we _ the score?|record|records|我们一起记录比分好吗？|一起行动用动词原形|提出建议|rt22-905\n2|2|She is _ a chick.|drawing|draws|她正在画一只小鸡。|正在画用drawing|画动物|rt22-906\n2|2|We will _ the stars.|study|studies|我们将研究星星。|将来会做用will加原形|提前计划|rt22-907\n2|2|Where is _ dress now?|her|she|她的连衣裙现在在哪儿？|她的物品用her|所属关系|rt22-908\n2|2|I need the mask. Give _ to me.|it|its|我需要面具。把它给我。|单个东西用it|说物品功能|rt22-909\n2|2|I am _ the bears.|watching|watch|我正在观察那些熊。|正在看用watching|正在观察|rt22-901\n2|2|Is the badge _?|his|he|那枚徽章是他的吗？|物品是他的用his|指明归属|rt22-902\n2|2|My neighbor _ a reporter.|is|am|我的邻居是记者。|一个职业用is|认识他人|rt22-903\n2|2|Meet me _ the school.|at|to|在学校和我碰面。|到地点碰面用at|约定地点|rt22-904\n2|2|Shall we _ the job?|finish|finishes|我们一起完成任务好吗？|一起行动用动词原形|提出建议|rt22-905\n2|2|She is _ a tiger.|drawing|draws|她正在画一只老虎。|正在画用drawing|画动物|rt22-906\n2|2|We will _ leaves.|collect|collects|我们将收集树叶。|将来会做用will加原形|提前计划|rt22-907\n2|2|Where is _ lamp now?|her|she|她的灯现在在哪儿？|她的物品用her|所属关系|rt22-908\n2|2|I need the umbrella. Give _ to me.|it|its|我需要伞。把它给我。|单个东西用it|说物品功能|rt22-909\n2|2|I am _ the cats.|watching|watch|我正在观察那些猫。|正在看用watching|正在观察|rt22-901\n2|2|Is the book _?|his|he|那本书是他的吗？|物品是他的用his|指明归属|rt22-902\n2|2|My neighbor _ a farmer.|is|am|我的邻居是农民。|一个职业用is|认识他人|rt22-903\n2|2|Meet me _ the beach.|at|to|在海滩和我碰面。|到地点碰面用at|约定地点|rt22-904\n2|2|Shall we _ the flag?|carry|carries|我们一起举旗子好吗？|一起行动用动词原形|提出建议|rt22-905\n2|2|She is _ a puppy.|drawing|draws|她正在画一只小狗。|正在画用drawing|画动物|rt22-906\n2|2|We will _ the wind.|check|checks|我们将查看风向。|将来会做用will加原形|提前计划|rt22-907\n2|2|Where is _ clock now?|her|she|她的钟现在在哪儿？|她的物品用her|所属关系|rt22-908\n2|2|I need the cap. Give _ to me.|it|its|我需要帽子。把它给我。|单个东西用it|说物品功能|rt22-909\n2|2|I am _ the elephants.|watching|watch|我正在观察那些大象。|正在看用watching|正在观察|rt22-901\n2|2|Is the bag _?|his|he|那个包是他的吗？|物品是他的用his|指明归属|rt22-902\n2|2|My neighbor _ a writer.|is|am|我的邻居是作家。|一个职业用is|认识他人|rt22-903\n2|2|Meet me _ the bakery.|at|to|在面包店和我碰面。|到地点碰面用at|约定地点|rt22-904\n2|2|Shall we _ the light?|test|tests|我们一起测试灯光好吗？|一起行动用动词原形|提出建议|rt22-905\n2|2|She is _ a frog.|drawing|draws|她正在画一只青蛙。|正在画用drawing|画动物|rt22-906\n2|2|We will _ a sunset.|paint|paints|我们将画日落。|将来会做用will加原形|提前计划|rt22-907\n2|2|Where is _ cap now?|her|she|她的鸭舌帽现在在哪儿？|她的物品用her|所属关系|rt22-908\n2|2|I need the book. Give _ to me.|it|its|我需要书。把它给我。|单个东西用it|说物品功能|rt22-909\n2|2|I am _ the otters.|watching|watch|我正在观察那些水獭。|正在看用watching|正在观察|rt22-901\n2|2|Is the compass _?|his|he|那个指南针是他的吗？|物品是他的用his|指明归属|rt22-902\n3|0|Is the lighthouse _ here?|near|nearly|灯塔在附近吗？|地点在附近用near|路线确认|rt30-900\n3|0|There _ two whales ahead.|are|is|前面有两头鲸。|两个以上用thereare|码头见闻|rt30-901\n3|0|I _ need your umbrella.|may|am|我可能需要你的伞。|表示也许可以用may|借用物品|rt30-902\n3|0|This apple is _ you.|for|at|这个苹果是给你的。|表示分给某人用for|分享食物|rt30-903\n3|0|It is my _ to visit the bay.|turn|turns|轮到我游览海湾了。|轮到谁用turn|组队任务|rt30-904\n3|0|The otter _ sleeping now.|is|am|那只水獭正在睡觉。|一只动物用is|动作描述|rt30-905\n3|0|Do you plan _ check the list?|to|at|你打算核对清单吗？|你计划做什么用plan to|询问计划|rt30-906\n3|0|She _ to be an astronaut.|wants|want|她想当宇航员。|想成为用wants to|职业理想|rt30-907\n3|0|Those _ are mine.|pictures|picture|那些画是我的。|那些要配复数|表示距离|rt30-908\n3|0|Can we _ the wheel?|test|tests|我们可以测试车轮吗？|我们可以用can加原形|探索邀请|rt30-909\n3|0|Is the clinic _ here?|near|nearly|诊所在附近吗？|地点在附近用near|路线确认|rt30-900\n3|0|There _ two cabins ahead.|are|is|前面有两间船舱。|两个以上用thereare|码头见闻|rt30-901\n3|0|I _ need your ribbon.|may|am|我可能需要你的丝带。|表示也许可以用may|借用物品|rt30-902\n3|0|This lemon is _ you.|for|at|这个柠檬是给你的。|表示分给某人用for|分享食物|rt30-903\n3|0|It is my _ to build a model.|turn|turns|轮到我制作模型了。|轮到谁用turn|组队任务|rt30-904\n3|0|The duck _ sleeping now.|is|am|那只鸭子正在睡觉。|一只动物用is|动作描述|rt30-905\n3|0|Do you plan _ finish the job?|to|at|你打算完成任务吗？|你计划做什么用plan to|询问计划|rt30-906\n3|0|She _ to be a photographer.|wants|want|她想当摄影师。|想成为用wants to|职业理想|rt30-907\n3|0|Can we _ the idea?|test|tests|我们可以检验想法吗？|我们可以用can加原形|探索邀请|rt30-909\n3|0|Is the bridge _ here?|near|nearly|桥在附近吗？|地点在附近用near|路线确认|rt30-900\n3|0|There _ two bays ahead.|are|is|前面有两处海湾。|两个以上用thereare|码头见闻|rt30-901\n3|0|I _ need your whistle.|may|am|我可能需要你的哨子。|表示也许可以用may|借用物品|rt30-902\n3|0|This dumpling is _ you.|for|at|这个饺子是给你的。|表示分给某人用for|分享食物|rt30-903\n3|0|It is my _ to watch the waves.|turn|turns|轮到我看海浪了。|轮到谁用turn|组队任务|rt30-904\n3|0|The goose _ sleeping now.|is|am|那只鹅正在睡觉。|一只动物用is|动作描述|rt30-905\n3|0|Do you plan _ borrow a book?|to|at|你打算借书吗？|你计划做什么用plan to|询问计划|rt30-906\n3|0|She _ to be an inventor.|wants|want|她想当发明家。|想成为用wants to|职业理想|rt30-907\n3|0|Can we _ the fish?|measure|measures|我们可以测量鱼身吗？|我们可以用can加原形|探索邀请|rt30-909\n3|0|Is the hotel _ here?|near|nearly|酒店在附近吗？|地点在附近用near|路线确认|rt30-900\n3|0|There _ two islands ahead.|are|is|前面有两座岛。|两个以上用thereare|码头见闻|rt30-901\n3|0|I _ need your pencil case.|may|am|我可能需要你的铅笔盒。|表示也许可以用may|借用物品|rt30-902\n3|0|This peach is _ you.|for|at|这个桃子是给你的。|表示分给某人用for|分享食物|rt30-903\n3|0|It is my _ to check the rope.|turn|turns|轮到我检查绳子了。|轮到谁用turn|组队任务|rt30-904\n3|0|The giraffe _ sleeping now.|is|am|那只长颈鹿正在睡觉。|一只动物用is|动作描述|rt30-905\n3|0|Do you plan _ share a story?|to|at|你打算分享故事吗？|你计划做什么用plan to|询问计划|rt30-906\n3|0|She _ to be a painter.|wants|want|她想当油画家。|想成为用wants to|职业理想|rt30-907\n3|0|Can we _ the soil?|check|checks|我们可以检查土壤吗？|我们可以用can加原形|探索邀请|rt30-909\n3|0|Is the cafe _ here?|near|nearly|咖啡馆在附近吗？|地点在附近用near|路线确认|rt30-900\n3|0|There _ two buoys ahead.|are|is|前面有两个浮标。|两个以上用thereare|码头见闻|rt30-901\n3|0|I _ need your bag.|may|am|我可能需要你的包。|表示也许可以用may|借用物品|rt30-902\n3|0|This pineapple is _ you.|for|at|这个菠萝是给你的。|表示分给某人用for|分享食物|rt30-903\n3|0|It is my _ to check the map.|turn|turns|轮到我核对地图了。|轮到谁用turn|组队任务|rt30-904\n3|0|The wolf _ sleeping now.|is|am|那只狼正在睡觉。|一只动物用is|动作描述|rt30-905\n3|0|Do you plan _ clean the room?|to|at|你打算打扫房间吗？|你计划做什么用plan to|询问计划|rt30-906\n3|0|She _ to be a doctor.|wants|want|她想当医生。|想成为用wants to|职业理想|rt30-907\n3|0|Can we _ the lamp?|move|moves|我们可以移动台灯吗？|我们可以用can加原形|探索邀请|rt30-909\n3|0|Is the museum _ here?|near|nearly|博物馆在附近吗？|地点在附近用near|路线确认|rt30-900\n3|0|There _ two anchors ahead.|are|is|前面有两个船锚。|两个以上用thereare|码头见闻|rt30-901\n3|0|I _ need your coin.|may|am|我可能需要你的硬币。|表示也许可以用may|借用物品|rt30-902\n3|0|This cookie is _ you.|for|at|这块饼干是给你的。|表示分给某人用for|分享食物|rt30-903\n3|0|It is my _ to watch the tide.|turn|turns|轮到我观察潮汐了。|轮到谁用turn|组队任务|rt30-904\n3|0|The lion _ sleeping now.|is|am|那只狮子正在睡觉。|一只动物用is|动作描述|rt30-905\n3|0|Do you plan _ pick apples?|to|at|你打算摘苹果吗？|你计划做什么用plan to|询问计划|rt30-906\n3|0|She _ to be a pilot.|wants|want|她想当飞行员。|想成为用wants to|职业理想|rt30-907\n3|0|Can we _ the date?|record|records|我们可以记录日期吗？|我们可以用can加原形|探索邀请|rt30-909\n3|0|Is the station _ here?|near|nearly|车站在附近吗？|地点在附近用near|路线确认|rt30-900\n3|0|There _ two starfish ahead.|are|is|前面有两只海星。|两个以上用thereare|码头见闻|rt30-901\n3|0|I _ need your map.|may|am|我可能需要你的地图。|表示也许可以用may|借用物品|rt30-902\n3|0|This onion is _ you.|for|at|这个洋葱是给你的。|表示分给某人用for|分享食物|rt30-903\n3|0|It is my _ to draw a wave.|turn|turns|轮到我画海浪了。|轮到谁用turn|组队任务|rt30-904\n3|0|The camel _ sleeping now.|is|am|那只骆驼正在睡觉。|一只动物用is|动作描述|rt30-905\n3|0|Do you plan _ climb a tree?|to|at|你打算爬树吗？|你计划做什么用plan to|询问计划|rt30-906\n3|0|She _ to be a sailor.|wants|want|她想当水手。|想成为用wants to|职业理想|rt30-907\n3|0|Can we _ the water?|heat|heats|我们可以给水加热吗？|我们可以用can加原形|探索邀请|rt30-909\n3|0|Is the bakery _ here?|near|nearly|面包店在附近吗？|地点在附近用near|路线确认|rt30-900\n3|0|There _ two ferries ahead.|are|is|前面有两艘渡轮。|两个以上用thereare|码头见闻|rt30-901\n3|0|I _ need your ruler.|may|am|我可能需要你的尺子。|表示也许可以用may|借用物品|rt30-902\n3|0|This pumpkin is _ you.|for|at|这个南瓜是给你的。|表示分给某人用for|分享食物|rt30-903\n3|0|It is my _ to test a raft.|turn|turns|轮到我测试木筏了。|轮到谁用turn|组队任务|rt30-904\n3|0|The penguin _ sleeping now.|is|am|那只企鹅正在睡觉。|一只动物用is|动作描述|rt30-905\n3|0|Do you plan _ wash the cups?|to|at|你打算洗杯子吗？|你计划做什么用plan to|询问计划|rt30-906\n3|0|She _ to be a reporter.|wants|want|她想当记者。|想成为用wants to|职业理想|rt30-907\n3|0|Can we _ the rocks?|sort|sorts|我们可以给岩石分类吗？|我们可以用can加原形|探索邀请|rt30-909\n3|0|Is the shop _ here?|near|nearly|商店在附近吗？|地点在附近用near|路线确认|rt30-900\n3|0|There _ two sailboats ahead.|are|is|前面有两艘帆船。|两个以上用thereare|码头见闻|rt30-901\n3|0|I _ need your box.|may|am|我可能需要你的盒子。|表示也许可以用may|借用物品|rt30-902\n3|0|This strawberry is _ you.|for|at|这颗草莓是给你的。|表示分给某人用for|分享食物|rt30-903\n3|0|It is my _ to check the wind.|turn|turns|轮到我查看风向了。|轮到谁用turn|组队任务|rt30-904\n3|0|The parrot _ sleeping now.|is|am|那只鹦鹉正在睡觉。|一只动物用is|动作描述|rt30-905\n3|0|Do you plan _ cook a meal?|to|at|你打算做饭吗？|你计划做什么用plan to|询问计划|rt30-906\n3|0|She _ to be a worker.|wants|want|她想当工人。|想成为用wants to|职业理想|rt30-907\n3|0|Can we _ the ice?|observe|observes|我们可以观察冰块吗？|我们可以用can加原形|探索邀请|rt30-909\n3|0|Is the park _ here?|near|nearly|公园在附近吗？|地点在附近用near|路线确认|rt30-900\n3|0|There _ two beaches ahead.|are|is|前面有两片沙滩。|两个以上用thereare|码头见闻|rt30-901\n3|0|I _ need your camera.|may|am|我可能需要你的相机。|表示也许可以用may|借用物品|rt30-902\n3|0|This mushroom is _ you.|for|at|这朵蘑菇是给你的。|表示分给某人用for|分享食物|rt30-903\n3|0|It is my _ to carry the box.|turn|turns|轮到我搬箱子了。|轮到谁用turn|组队任务|rt30-904\n3|0|The bird _ sleeping now.|is|am|那只鸟正在睡觉。|一只动物用is|动作描述|rt30-905\n3|0|Do you plan _ open the gate?|to|at|你打算打开大门吗？|你计划做什么用plan to|询问计划|rt30-906\n3|0|She _ to be a musician.|wants|want|她想当音乐家。|想成为用wants to|职业理想|rt30-907\n3|0|Can we _ the sound?|record|records|我们可以录音吗？|我们可以用can加原形|探索邀请|rt30-909\n3|0|Is the harbor _ here?|near|nearly|港口在附近吗？|地点在附近用near|路线确认|rt30-900\n3|0|There _ two caves ahead.|are|is|前面有两个洞穴。|两个以上用thereare|码头见闻|rt30-901\n3|0|I _ need your brush.|may|am|我可能需要你的刷子。|表示也许可以用may|借用物品|rt30-902\n3|0|This grape is _ you.|for|at|这颗葡萄是给你的。|表示分给某人用for|分享食物|rt30-903\n3|0|It is my _ to listen to birds.|turn|turns|轮到我听鸟叫了。|轮到谁用turn|组队任务|rt30-904\n3|0|The goat _ sleeping now.|is|am|那只山羊正在睡觉。|一只动物用is|动作描述|rt30-905\n3|0|Do you plan _ tidy the desks?|to|at|你打算整理桌子吗？|你计划做什么用plan to|询问计划|rt30-906\n3|0|She _ to be a designer.|wants|want|她想当设计师。|想成为用wants to|职业理想|rt30-907\n3|0|Can we _ rain?|measure|measures|我们可以测量雨量吗？|我们可以用can加原形|探索邀请|rt30-909\n3|0|Is the garden _ here?|near|nearly|花园在附近吗？|地点在附近用near|路线确认|rt30-900\n3|0|There _ two lighthouses ahead.|are|is|前面有两座灯塔。|两个以上用thereare|码头见闻|rt30-901\n3|0|I _ need your card.|may|am|我可能需要你的卡片。|表示也许可以用may|借用物品|rt30-902\n3|0|This potato is _ you.|for|at|这个土豆是给你的。|表示分给某人用for|分享食物|rt30-903\n3|0|It is my _ to study the stars.|turn|turns|轮到我研究星星了。|轮到谁用turn|组队任务|rt30-904\n3|0|The turtle _ sleeping now.|is|am|那只乌龟正在睡觉。|一只动物用is|动作描述|rt30-905\n3|0|Do you plan _ play outside?|to|at|你打算在外面玩吗？|你计划做什么用plan to|询问计划|rt30-906\n3|0|She _ to be a vet.|wants|want|她想当兽医。|想成为用wants to|职业理想|rt30-907\n3|0|Can we _ leaves?|compare|compares|我们可以比较叶子吗？|我们可以用can加原形|探索邀请|rt30-909\n3|0|Is the market _ here?|near|nearly|市场在附近吗？|地点在附近用near|路线确认|rt30-900\n3|0|There _ two pearls ahead.|are|is|前面有两颗珍珠。|两个以上用thereare|码头见闻|rt30-901\n3|0|I _ need your pencil.|may|am|我可能需要你的铅笔。|表示也许可以用may|借用物品|rt30-902\n3|0|This pancake is _ you.|for|at|这块薄饼是给你的。|表示分给某人用for|分享食物|rt30-903\n3|0|It is my _ to follow the path.|turn|turns|轮到我沿小路走了。|轮到谁用turn|组队任务|rt30-904\n3|0|The elephant _ sleeping now.|is|am|那只大象正在睡觉。|一只动物用is|动作描述|rt30-905\n3|0|Do you plan _ make a kite?|to|at|你打算做风筝吗？|你计划做什么用plan to|询问计划|rt30-906\n3|0|She _ to be a runner.|wants|want|她想当跑步选手。|想成为用wants to|职业理想|rt30-907\n3|0|Can we _ a magnet?|test|tests|我们可以测试磁铁吗？|我们可以用can加原形|探索邀请|rt30-909\n3|0|Is the pier _ here?|near|nearly|栈桥在附近吗？|地点在附近用near|路线确认|rt30-900\n3|0|There _ two dolphins ahead.|are|is|前面有两只海豚。|两个以上用thereare|码头见闻|rt30-901\n3|0|I _ need your pen.|may|am|我可能需要你的钢笔。|表示也许可以用may|借用物品|rt30-902\n3|0|This cake is _ you.|for|at|这块蛋糕是给你的。|表示分给某人用for|分享食物|rt30-903\n3|0|It is my _ to copy the chart.|turn|turns|轮到我抄录图表了。|轮到谁用turn|组队任务|rt30-904\n3|0|The cat _ sleeping now.|is|am|那只猫正在睡觉。|一只动物用is|动作描述|rt30-905\n3|0|Do you plan _ prepare lunch?|to|at|你打算准备午餐吗？|你计划做什么用plan to|询问计划|rt30-906\n3|0|She _ to be a dancer.|wants|want|她想当舞者。|想成为用wants to|职业理想|rt30-907\n3|0|Can we _ the scale?|check|checks|我们可以检查秤吗？|我们可以用can加原形|探索邀请|rt30-909\n3|0|Is the village _ here?|near|nearly|村庄在附近吗？|地点在附近用near|路线确认|rt30-900\n3|0|There _ two reefs ahead.|are|is|前面有两片礁石。|两个以上用thereare|码头见闻|rt30-901\n3|0|I _ need your mask.|may|am|我可能需要你的面具。|表示也许可以用may|借用物品|rt30-902\n3|0|This pear is _ you.|for|at|这个梨是给你的。|表示分给某人用for|分享食物|rt30-903\n3|0|It is my _ to paint a sunset.|turn|turns|轮到我画日落了。|轮到谁用turn|组队任务|rt30-904\n3|0|The kangaroo _ sleeping now.|is|am|那只袋鼠正在睡觉。|一只动物用is|动作描述|rt30-905\n3|0|Do you plan _ buy a gift?|to|at|你打算买礼物吗？|你计划做什么用plan to|询问计划|rt30-906\n3|0|She _ to be an engineer.|wants|want|她想当工程师。|想成为用wants to|职业理想|rt30-907\n3|0|Can we _ rocks?|compare|compares|我们可以比较岩石吗？|我们可以用can加原形|探索邀请|rt30-909\n3|0|Is the aquarium _ here?|near|nearly|水族馆在附近吗？|地点在附近用near|路线确认|rt30-900\n3|0|There _ two fins ahead.|are|is|前面有两片鱼鳍。|两个以上用thereare|码头见闻|rt30-901\n3|0|I _ need your towel.|may|am|我可能需要你的毛巾。|表示也许可以用may|借用物品|rt30-902\n3|0|This coconut is _ you.|for|at|这个椰子是给你的。|表示分给某人用for|分享食物|rt30-903\n3|0|It is my _ to paint the boat.|turn|turns|轮到我给船上色了。|轮到谁用turn|组队任务|rt30-904\n3|0|The hen _ sleeping now.|is|am|那只母鸡正在睡觉。|一只动物用is|动作描述|rt30-905\n3|0|Do you plan _ count the votes?|to|at|你打算计票吗？|你计划做什么用plan to|询问计划|rt30-906\n3|0|She _ to be an actor.|wants|want|她想当演员。|想成为用wants to|职业理想|rt30-907\n3|0|Can we _ the box?|weigh|weighs|我们可以给箱子称重吗？|我们可以用can加原形|探索邀请|rt30-909\n3|0|Is the zoo _ here?|near|nearly|动物园在附近吗？|地点在附近用near|路线确认|rt30-900\n3|0|There _ two harbors ahead.|are|is|前面有两座港口。|两个以上用thereare|码头见闻|rt30-901\n3|0|I _ need your key.|may|am|我可能需要你的钥匙。|表示也许可以用may|借用物品|rt30-902\n3|0|This egg is _ you.|for|at|这枚鸡蛋是给你的。|表示分给某人用for|分享食物|rt30-903\n3|0|It is my _ to measure a leaf.|turn|turns|轮到我测量叶子了。|轮到谁用turn|组队任务|rt30-904\n3|0|The chick _ sleeping now.|is|am|那只小鸡正在睡觉。|一只动物用is|动作描述|rt30-905\n3|0|Do you plan _ paint a boat?|to|at|你打算给小船刷漆吗？|你计划做什么用plan to|询问计划|rt30-906\n3|0|She _ to be a pianist.|wants|want|她想当钢琴家。|想成为用wants to|职业理想|rt30-907\n3|0|Can we _ shadows?|compare|compares|我们可以比较影子吗？|我们可以用can加原形|探索邀请|rt30-909\n3|0|Is the tower _ here?|near|nearly|塔在附近吗？|地点在附近用near|路线确认|rt30-900\n3|0|There _ two nets ahead.|are|is|前面有两张渔网。|两个以上用thereare|码头见闻|rt30-901\n3|0|I _ need your basket.|may|am|我可能需要你的篮子。|表示也许可以用may|借用物品|rt30-902\n3|0|This cherry is _ you.|for|at|这颗樱桃是给你的。|表示分给某人用for|分享食物|rt30-903\n3|0|It is my _ to count the seals.|turn|turns|轮到我数海豹了。|轮到谁用turn|组队任务|rt30-904\n3|0|The fox _ sleeping now.|is|am|那只狐狸正在睡觉。|一只动物用is|动作描述|rt30-905\n3|0|Do you plan _ check the time?|to|at|你打算核对时间吗？|你计划做什么用plan to|询问计划|rt30-906\n3|0|She _ to be a swimmer.|wants|want|她想当游泳运动员。|想成为用wants to|职业理想|rt30-907\n3|0|Can we _ a shadow?|trace|traces|我们可以描画影子吗？|我们可以用can加原形|探索邀请|rt30-909\n3|0|Is the cave _ here?|near|nearly|洞穴在附近吗？|地点在附近用near|路线确认|rt30-900\n3|0|There _ two submarines ahead.|are|is|前面有两艘潜艇。|两个以上用thereare|码头见闻|rt30-901\n3|0|I _ need your book.|may|am|我可能需要你的书。|表示也许可以用may|借用物品|rt30-902\n3|0|This plum is _ you.|for|at|这个李子是给你的。|表示分给某人用for|分享食物|rt30-903\n3|0|It is my _ to name the boat.|turn|turns|轮到我给船取名了。|轮到谁用turn|组队任务|rt30-904\n3|0|The zebra _ sleeping now.|is|am|那只斑马正在睡觉。|一只动物用is|动作描述|rt30-905\n3|0|Do you plan _ design a flag?|to|at|你打算设计旗帜吗？|你计划做什么用plan to|询问计划|rt30-906\n3|0|She _ to be a guide.|wants|want|她想当导游。|想成为用wants to|职业理想|rt30-907\n3|0|Can we _ the ants?|observe|observes|我们可以观察蚂蚁吗？|我们可以用can加原形|探索邀请|rt30-909\n3|0|Is the farm _ here?|near|nearly|农场在附近吗？|地点在附近用near|路线确认|rt30-900\n3|0|There _ two crabs ahead.|are|is|前面有两只螃蟹。|两个以上用thereare|码头见闻|rt30-901\n3|0|I _ need your pouch.|may|am|我可能需要你的小袋。|表示也许可以用may|借用物品|rt30-902\n3|0|This cucumber is _ you.|for|at|这根黄瓜是给你的。|表示分给某人用for|分享食物|rt30-903\n3|0|It is my _ to record the time.|turn|turns|轮到我记录时间了。|轮到谁用turn|组队任务|rt30-904\n3|0|The pig _ sleeping now.|is|am|那只猪正在睡觉。|一只动物用is|动作描述|rt30-905\n3|0|Do you plan _ pass the ball?|to|at|你打算传球吗？|你计划做什么用plan to|询问计划|rt30-906\n3|0|She _ to be a scientist.|wants|want|她想当科学家。|想成为用wants to|职业理想|rt30-907\n3|0|Can we _ the moon?|study|studies|我们可以研究月球吗？|我们可以用can加原形|探索邀请|rt30-909\n3|0|Is the school _ here?|near|nearly|学校在附近吗？|地点在附近用near|路线确认|rt30-900\n3|0|There _ two seals ahead.|are|is|前面有两只海豹。|两个以上用thereare|码头见闻|rt30-901\n3|0|I _ need your ticket.|may|am|我可能需要你的票。|表示也许可以用may|借用物品|rt30-902\n3|0|This melon is _ you.|for|at|这个甜瓜是给你的。|表示分给某人用for|分享食物|rt30-903\n3|0|It is my _ to count the boats.|turn|turns|轮到我数小船了。|轮到谁用turn|组队任务|rt30-904\n3|0|The hamster _ sleeping now.|is|am|那只仓鼠正在睡觉。|一只动物用is|动作描述|rt30-905\n3|0|Do you plan _ tell a joke?|to|at|你打算讲笑话吗？|你计划做什么用plan to|询问计划|rt30-906\n3|0|She _ to be a driver.|wants|want|她想当司机。|想成为用wants to|职业理想|rt30-907\n3|0|Can we _ the seeds?|count|counts|我们可以数种子吗？|我们可以用can加原形|探索邀请|rt30-909\n3|0|Is the library _ here?|near|nearly|图书馆在附近吗？|地点在附近用near|路线确认|rt30-900\n3|0|There _ two canoes ahead.|are|is|前面有两艘独木舟。|两个以上用thereare|码头见闻|rt30-901\n3|1|The bus is _ front of the tunnel.|in|on|公交车在隧道前面。|位于前面要用in front|方位表达|rt31-900\n3|1|Look _ the fin in my picture.|at|to|看看我画里的鱼鳍。|看单个景物用look at|取景构图|rt31-901\n3|1|_ pencil did you find?|Whose|Who|你找到了谁的铅笔？|谁的东西由whose提问|失物认领|rt31-902\n3|1|We are _ a leaf now.|measuring|measure|我们现在正在测量叶子。|正在行动用现在分词|现在进行|rt31-903\n3|1|Is it a fox _ a toy?|or|so|这是狐狸还是玩具？|二选一用or|选择问题|rt31-904\n3|1|_ your uncle a vet?|Is|Are|你叔叔是兽医吗？|他作主语时用is|身份提问|rt31-905\n3|1|She plans to _ the cups.|wash|washes|她计划洗杯子。|计划做用plan to|安排任务|rt31-906\n3|1|_ strawberry do you want?|Which|Who|你想要哪颗草莓？|单数物品用which|餐点选择|rt31-907\n3|1|_ color is his belt?|What|Who|他的腰带是什么颜色？|问颜色用what color|颜色询问|rt31-908\n3|1|Tell _ to start the game.|him|he|叫他开始游戏。|告诉某人后面用宾格|转达指令|rt31-909\n3|1|The bus is _ front of the station.|in|on|公交车在车站前面。|位于前面要用in front|方位表达|rt31-900\n3|1|Look _ the flag in my picture.|at|to|看看我画里的旗帜。|看单个景物用look at|取景构图|rt31-901\n3|1|_ brush did you find?|Whose|Who|你找到了谁的刷子？|谁的东西由whose提问|失物认领|rt31-902\n3|1|We are _ a whale now.|drawing|draw|我们现在正在画鲸鱼。|正在行动用现在分词|现在进行|rt31-903\n3|1|Is it a goat _ a toy?|or|so|这是山羊还是玩具？|二选一用or|选择问题|rt31-904\n3|1|_ your uncle a guide?|Is|Are|你叔叔是导游吗？|他作主语时用is|身份提问|rt31-905\n3|1|She plans to _ a story.|share|shares|她计划分享故事。|计划做用plan to|安排任务|rt31-906\n3|1|_ pancake do you want?|Which|Who|你想要哪块薄饼？|单数物品用which|餐点选择|rt31-907\n3|1|_ color is his shirt?|What|Who|他的衬衣是什么颜色？|问颜色用what color|颜色询问|rt31-908\n3|1|Tell _ to record the score.|him|he|叫他记录比分。|告诉某人后面用宾格|转达指令|rt31-909\n3|1|The bus is _ front of the library.|in|on|公交车在图书馆前面。|位于前面要用in front|方位表达|rt31-900\n3|1|Look _ the whale in my picture.|at|to|看看我画里的鲸。|看单个景物用look at|取景构图|rt31-901\n3|1|_ towel did you find?|Whose|Who|你找到了谁的毛巾？|谁的东西由whose提问|失物认领|rt31-902\n3|1|We are _ the boats now.|counting|count|我们现在正在数小船。|正在行动用现在分词|现在进行|rt31-903\n3|1|Is it a wolf _ a toy?|or|so|这是狼还是玩具？|二选一用or|选择问题|rt31-904\n3|1|_ your uncle a writer?|Is|Are|你叔叔是作家吗？|他作主语时用is|身份提问|rt31-905\n3|1|She plans to _ the team.|help|helps|她计划帮助队伍。|计划做用plan to|安排任务|rt31-906\n3|1|_ cookie do you want?|Which|Who|你想要哪块饼干？|单数物品用which|餐点选择|rt31-907\n3|1|_ color is his sticker?|What|Who|他的贴纸是什么颜色？|问颜色用what color|颜色询问|rt31-908\n3|1|Tell _ to design a flag.|him|he|叫他设计旗帜。|告诉某人后面用宾格|转达指令|rt31-909\n3|1|The bus is _ front of the theater.|in|on|公交车在剧院前面。|位于前面要用in front|方位表达|rt31-900\n3|1|Look _ the net in my picture.|at|to|看看我画里的渔网。|看单个景物用look at|取景构图|rt31-901\n3|1|_ notebook did you find?|Whose|Who|你找到了谁的笔记本？|谁的东西由whose提问|失物认领|rt31-902\n3|1|We are _ the chart now.|copying|copy|我们现在正在抄录图表。|正在行动用现在分词|现在进行|rt31-903\n3|1|Is it a kitten _ a toy?|or|so|这是小猫还是玩具？|二选一用or|选择问题|rt31-904\n3|1|_ your uncle an inventor?|Is|Are|你叔叔是发明家吗？|他作主语时用is|身份提问|rt31-905\n3|1|She plans to _ the room.|clean|cleans|她计划打扫房间。|计划做用plan to|安排任务|rt31-906\n3|1|_ cake do you want?|Which|Who|你想要哪块蛋糕？|单数物品用which|餐点选择|rt31-907\n3|1|_ color is his dress?|What|Who|他的连衣裙是什么颜色？|问颜色用what color|颜色询问|rt31-908\n3|1|Tell _ to check the list.|him|he|叫他核对清单。|告诉某人后面用宾格|转达指令|rt31-909\n3|1|The bus is _ front of the bakery.|in|on|公交车在面包店前面。|位于前面要用in front|方位表达|rt31-900\n3|1|Look _ the raft in my picture.|at|to|看看我画里的木筏。|看单个景物用look at|取景构图|rt31-901\n3|1|_ map did you find?|Whose|Who|你找到了谁的地图？|谁的东西由whose提问|失物认领|rt31-902\n3|1|We are _ the map now.|checking|check|我们现在正在核对地图。|正在行动用现在分词|现在进行|rt31-903\n3|1|Is it a chick _ a toy?|or|so|这是小鸡还是玩具？|二选一用or|选择问题|rt31-904\n3|1|_ your uncle a nurse?|Is|Are|你叔叔是护士吗？|他作主语时用is|身份提问|rt31-905\n3|1|She plans to _ the guide.|call|calls|她计划联系向导。|计划做用plan to|安排任务|rt31-906\n3|1|_ cherry do you want?|Which|Who|你想要哪颗樱桃？|单数物品用which|餐点选择|rt31-907\n3|1|_ color is his stamp?|What|Who|他的邮票是什么颜色？|问颜色用what color|颜色询问|rt31-908\n3|1|Tell _ to share a story.|him|he|叫他分享故事。|告诉某人后面用宾格|转达指令|rt31-909\n3|1|The bus is _ front of the classroom.|in|on|公交车在教室前面。|位于前面要用in front|方位表达|rt31-900\n3|1|Look _ the wave in my picture.|at|to|看看我画里的海浪。|看单个景物用look at|取景构图|rt31-901\n3|1|_ eraser did you find?|Whose|Who|你找到了谁的橡皮？|谁的东西由whose提问|失物认领|rt31-902\n3|1|We are _ the radio now.|testing|test|我们现在正在测试电台。|正在行动用现在分词|现在进行|rt31-903\n3|1|Is it a rabbit _ a toy?|or|so|这是兔子还是玩具？|二选一用or|选择问题|rt31-904\n3|1|_ your uncle a player?|Is|Are|你叔叔是选手吗？|他作主语时用is|身份提问|rt31-905\n3|1|She plans to _ the gate.|open|opens|她计划打开大门。|计划做用plan to|安排任务|rt31-906\n3|1|_ dumpling do you want?|Which|Who|你想要哪个饺子？|单数物品用which|餐点选择|rt31-907\n3|1|_ color is his bag?|What|Who|他的包是什么颜色？|问颜色用what color|颜色询问|rt31-908\n3|1|Tell _ to welcome the team.|him|he|叫他迎接队伍。|告诉某人后面用宾格|转达指令|rt31-909\n3|1|The bus is _ front of the castle.|in|on|公交车在城堡前面。|位于前面要用in front|方位表达|rt31-900\n3|1|Look _ the dolphin in my picture.|at|to|看看我画里的海豚。|看单个景物用look at|取景构图|rt31-901\n3|1|_ glove did you find?|Whose|Who|你找到了谁的手套？|谁的东西由whose提问|失物认领|rt31-902\n3|1|We are _ a wave now.|drawing|draw|我们现在正在画海浪。|正在行动用现在分词|现在进行|rt31-903\n3|1|Is it a kangaroo _ a toy?|or|so|这是袋鼠还是玩具？|二选一用or|选择问题|rt31-904\n3|1|_ your uncle a coach?|Is|Are|你叔叔是教练吗？|他作主语时用is|身份提问|rt31-905\n3|1|She plans to _ a seed.|plant|plants|她计划播种。|计划做用plan to|安排任务|rt31-906\n3|1|_ carrot do you want?|Which|Who|你想要哪根胡萝卜？|单数物品用which|餐点选择|rt31-907\n3|1|_ color is his pencil?|What|Who|他的铅笔是什么颜色？|问颜色用what color|颜色询问|rt31-908\n3|1|Tell _ to watch a movie.|him|he|叫他看电影。|告诉某人后面用宾格|转达指令|rt31-909\n3|1|The bus is _ front of the lighthouse.|in|on|公交车在灯塔前面。|位于前面要用in front|方位表达|rt31-900\n3|1|Look _ the reef in my picture.|at|to|看看我画里的礁石。|看单个景物用look at|取景构图|rt31-901\n3|1|_ stamp did you find?|Whose|Who|你找到了谁的邮票？|谁的东西由whose提问|失物认领|rt31-902\n3|1|We are _ the stars now.|studying|study|我们现在正在研究星星。|正在行动用现在分词|现在进行|rt31-903\n3|1|Is it a snake _ a toy?|or|so|这是蛇还是玩具？|二选一用or|选择问题|rt31-904\n3|1|_ your uncle a sailor?|Is|Are|你叔叔是水手吗？|他作主语时用is|身份提问|rt31-905\n3|1|She plans to _ the light.|test|tests|她计划测试灯光。|计划做用plan to|安排任务|rt31-906\n3|1|_ plum do you want?|Which|Who|你想要哪个李子？|单数物品用which|餐点选择|rt31-907\n3|1|_ color is his skirt?|What|Who|他的裙子是什么颜色？|问颜色用what color|颜色询问|rt31-908\n3|1|Tell _ to test the light.|him|he|叫他测试灯光。|告诉某人后面用宾格|转达指令|rt31-909\n3|1|The bus is _ front of the pier.|in|on|公交车在栈桥前面。|位于前面要用in front|方位表达|rt31-900\n3|1|Look _ the sailboat in my picture.|at|to|看看我画里的帆船。|看单个景物用look at|取景构图|rt31-901\n3|1|_ compass did you find?|Whose|Who|你找到了谁的指南针？|谁的东西由whose提问|失物认领|rt31-902\n3|1|We are _ shells now.|collecting|collect|我们现在正在收集贝壳。|正在行动用现在分词|现在进行|rt31-903\n3|1|Is it a seal _ a toy?|or|so|这是海豹还是玩具？|二选一用or|选择问题|rt31-904\n3|1|_ your uncle a cook?|Is|Are|你叔叔是厨师吗？|他作主语时用is|身份提问|rt31-905\n3|1|She plans to _ a magnet.|test|tests|她计划测试磁铁。|计划做用plan to|安排任务|rt31-906\n3|1|_ coconut do you want?|Which|Who|你想要哪个椰子？|单数物品用which|餐点选择|rt31-907\n3|1|_ color is his scarf?|What|Who|他的围巾是什么颜色？|问颜色用what color|颜色询问|rt31-908\n3|1|Tell _ to play outside.|him|he|叫他在外面玩。|告诉某人后面用宾格|转达指令|rt31-909\n3|1|The bus is _ front of the museum.|in|on|公交车在博物馆前面。|位于前面要用in front|方位表达|rt31-900\n3|1|Look _ the submarine in my picture.|at|to|看看我画里的潜艇。|看单个景物用look at|取景构图|rt31-901\n3|1|_ ruler did you find?|Whose|Who|你找到了谁的尺子？|谁的东西由whose提问|失物认领|rt31-902\n3|1|We are _ the seals now.|counting|count|我们现在正在数海豹。|正在行动用现在分词|现在进行|rt31-903\n3|1|Is it a goose _ a toy?|or|so|这是鹅还是玩具？|二选一用or|选择问题|rt31-904\n3|1|_ your uncle a scientist?|Is|Are|你叔叔是科学家吗？|他作主语时用is|身份提问|rt31-905\n3|1|She plans to _ rain.|measure|measures|她计划测量雨量。|计划做用plan to|安排任务|rt31-906\n3|1|_ banana do you want?|Which|Who|你想要哪根香蕉？|单数物品用which|餐点选择|rt31-907\n3|1|_ color is his crayon?|What|Who|他的蜡笔是什么颜色？|问颜色用what color|颜色询问|rt31-908\n3|1|Tell _ to climb a tree.|him|he|叫他爬树。|告诉某人后面用宾格|转达指令|rt31-909\n3|1|The bus is _ front of the harbor.|in|on|公交车在港口前面。|位于前面要用in front|方位表达|rt31-900\n3|1|Look _ the cave in my picture.|at|to|看看我画里的洞穴。|看单个景物用look at|取景构图|rt31-901\n3|1|_ basket did you find?|Whose|Who|你找到了谁的篮子？|谁的东西由whose提问|失物认领|rt31-902\n3|1|We are _ the path now.|following|follow|我们现在正在沿小路走。|正在行动用现在分词|现在进行|rt31-903\n3|1|Is it a zebra _ a toy?|or|so|这是斑马还是玩具？|二选一用or|选择问题|rt31-904\n3|1|_ your uncle a designer?|Is|Are|你叔叔是设计师吗？|他作主语时用is|身份提问|rt31-905\n3|1|She plans to _ the flag.|carry|carries|她计划举旗子。|计划做用plan to|安排任务|rt31-906\n3|1|_ orange do you want?|Which|Who|你想要哪个橙子？|单数物品用which|餐点选择|rt31-907\n3|1|_ color is his pencil case?|What|Who|他的铅笔盒是什么颜色？|问颜色用what color|颜色询问|rt31-908\n3|1|Tell _ to borrow a book.|him|he|叫他借书。|告诉某人后面用宾格|转达指令|rt31-909\n3|1|The bus is _ front of the clinic.|in|on|公交车在诊所前面。|位于前面要用in front|方位表达|rt31-900\n3|1|Look _ the seagull in my picture.|at|to|看看我画里的海鸥。|看单个景物用look at|取景构图|rt31-901\n3|1|_ badge did you find?|Whose|Who|你找到了谁的徽章？|谁的东西由whose提问|失物认领|rt31-902\n3|1|We are _ the time now.|recording|record|我们现在正在记录时间。|正在行动用现在分词|现在进行|rt31-903\n3|1|Is it a penguin _ a toy?|or|so|这是企鹅还是玩具？|二选一用or|选择问题|rt31-904\n3|1|_ your uncle a swimmer?|Is|Are|你叔叔是游泳运动员吗？|他作主语时用is|身份提问|rt31-905\n3|1|She plans to _ the desks.|tidy|tidies|她计划整理桌子。|计划做用plan to|安排任务|rt31-906\n3|1|_ mango do you want?|Which|Who|你想要哪个芒果？|单数物品用which|餐点选择|rt31-907\n3|1|_ color is his cap?|What|Who|他的鸭舌帽是什么颜色？|问颜色用what color|颜色询问|rt31-908\n3|1|Tell _ to finish the job.|him|he|叫他完成任务。|告诉某人后面用宾格|转达指令|rt31-909\n3|1|The bus is _ front of the park.|in|on|公交车在公园前面。|位于前面要用in front|方位表达|rt31-900\n3|1|Look _ the shell in my picture.|at|to|看看我画里的贝壳。|看单个景物用look at|取景构图|rt31-901\n3|1|_ lantern did you find?|Whose|Who|你找到了谁的灯笼？|谁的东西由whose提问|失物认领|rt31-902\n3|1|We are _ the wind now.|checking|check|我们现在正在查看风向。|正在行动用现在分词|现在进行|rt31-903\n3|1|Is it an elephant _ a toy?|or|so|这是大象还是玩具？|二选一用or|选择问题|rt31-904\n3|1|_ your uncle a photographer?|Is|Are|你叔叔是摄影师吗？|他作主语时用is|身份提问|rt31-905\n3|1|She plans to _ a shadow.|trace|traces|她计划描画影子。|计划做用plan to|安排任务|rt31-906\n3|1|_ grape do you want?|Which|Who|你想要哪颗葡萄？|单数物品用which|餐点选择|rt31-907\n3|1|_ color is his notebook?|What|Who|他的笔记本是什么颜色？|问颜色用what color|颜色询问|rt31-908\n3|1|Tell _ to count the votes.|him|he|叫他计票。|告诉某人后面用宾格|转达指令|rt31-909\n3|1|The bus is _ front of the market.|in|on|公交车在市场前面。|位于前面要用in front|方位表达|rt31-900\n3|1|Look _ the cabin in my picture.|at|to|看看我画里的船舱。|看单个景物用look at|取景构图|rt31-901\n3|1|_ coat did you find?|Whose|Who|你找到了谁的外套？|谁的东西由whose提问|失物认领|rt31-902\n3|1|We are _ a shell now.|studying|study|我们现在正在研究贝壳。|正在行动用现在分词|现在进行|rt31-903\n3|1|Is it a pig _ a toy?|or|so|这是猪还是玩具？|二选一用or|选择问题|rt31-904\n3|1|_ your uncle a farmer?|Is|Are|你叔叔是农民吗？|他作主语时用is|身份提问|rt31-905\n3|1|She plans to _ leaves.|compare|compares|她计划比较叶子。|计划做用plan to|安排任务|rt31-906\n3|1|_ pumpkin do you want?|Which|Who|你想要哪个南瓜？|单数物品用which|餐点选择|rt31-907\n3|1|_ color is his book?|What|Who|他的书是什么颜色？|问颜色用what color|颜色询问|rt31-908\n3|1|Tell _ to print the map.|him|he|叫他打印地图。|告诉某人后面用宾格|转达指令|rt31-909\n3|1|The bus is _ front of the hotel.|in|on|公交车在酒店前面。|位于前面要用in front|方位表达|rt31-900\n3|1|Look _ the anchor in my picture.|at|to|看看我画里的船锚。|看单个景物用look at|取景构图|rt31-901\n3|1|_ pen did you find?|Whose|Who|你找到了谁的钢笔？|谁的东西由whose提问|失物认领|rt31-902\n3|1|We are _ leaves now.|collecting|collect|我们现在正在收集树叶。|正在行动用现在分词|现在进行|rt31-903\n3|1|Is it a bird _ a toy?|or|so|这是鸟还是玩具？|二选一用or|选择问题|rt31-904\n3|1|_ your uncle a firefighter?|Is|Are|你叔叔是消防员吗？|他作主语时用is|身份提问|rt31-905\n3|1|She plans to _ the chart.|color|colors|她计划给图表上色。|计划做用plan to|安排任务|rt31-906\n3|1|_ potato do you want?|Which|Who|你想要哪个土豆？|单数物品用which|餐点选择|rt31-907\n3|1|_ color is his pen?|What|Who|他的钢笔是什么颜色？|问颜色用what color|颜色询问|rt31-908\n3|1|Tell _ to cook a meal.|him|he|叫他做饭。|告诉某人后面用宾格|转达指令|rt31-909\n3|1|The bus is _ front of the aquarium.|in|on|公交车在水族馆前面。|位于前面要用in front|方位表达|rt31-900\n3|1|Look _ the bay in my picture.|at|to|看看我画里的海湾。|看单个景物用look at|取景构图|rt31-901\n3|1|_ bag did you find?|Whose|Who|你找到了谁的包？|谁的东西由whose提问|失物认领|rt31-902\n3|1|We are _ a model now.|building|build|我们现在正在制作模型。|正在行动用现在分词|现在进行|rt31-903\n3|1|Is it a giraffe _ a toy?|or|so|这是长颈鹿还是玩具？|二选一用or|选择问题|rt31-904\n3|1|_ your uncle a dentist?|Is|Are|你叔叔是牙医吗？|他作主语时用is|身份提问|rt31-905\n3|1|She plans to _ the water.|test|tests|她计划检测水质。|计划做用plan to|安排任务|rt31-906\n3|1|_ melon do you want?|Which|Who|你想要哪个甜瓜？|单数物品用which|餐点选择|rt31-907\n3|1|_ color is his hat?|What|Who|他的帽子是什么颜色？|问颜色用what color|颜色询问|rt31-908\n3|1|Tell _ to tidy the desks.|him|he|叫他整理桌子。|告诉某人后面用宾格|转达指令|rt31-909\n3|1|The bus is _ front of the village.|in|on|公交车在村庄前面。|位于前面要用in front|方位表达|rt31-900\n3|1|Look _ the harbor in my picture.|at|to|看看我画里的港口。|看单个景物用look at|取景构图|rt31-901\n3|1|_ camera did you find?|Whose|Who|你找到了谁的相机？|谁的东西由whose提问|失物认领|rt31-902\n3|1|We are _ to birds now.|listening|listen|我们现在正在听鸟叫。|正在行动用现在分词|现在进行|rt31-903\n3|1|Is it an owl _ a toy?|or|so|这是猫头鹰还是玩具？|二选一用or|选择问题|rt31-904\n3|1|_ your uncle a runner?|Is|Are|你叔叔是跑步选手吗？|他作主语时用is|身份提问|rt31-905\n3|1|She plans to _ the box.|weigh|weighs|她计划给箱子称重。|计划做用plan to|安排任务|rt31-906\n3|1|_ onion do you want?|Which|Who|你想要哪个洋葱？|单数物品用which|餐点选择|rt31-907\n3|1|_ color is his eraser?|What|Who|他的橡皮是什么颜色？|问颜色用what color|颜色询问|rt31-908\n3|1|Tell _ to collect the keys.|him|he|叫他收集钥匙。|告诉某人后面用宾格|转达指令|rt31-909\n3|1|The bus is _ front of the garden.|in|on|公交车在花园前面。|位于前面要用in front|方位表达|rt31-900\n3|1|Look _ the pearl in my picture.|at|to|看看我画里的珍珠。|看单个景物用look at|取景构图|rt31-901\n3|1|_ card did you find?|Whose|Who|你找到了谁的卡片？|谁的东西由whose提问|失物认领|rt31-902\n3|1|We are _ the waves now.|watching|watch|我们现在正在看海浪。|正在行动用现在分词|现在进行|rt31-903\n3|1|Is it a parrot _ a toy?|or|so|这是鹦鹉还是玩具？|二选一用or|选择问题|rt31-904\n3|1|_ your uncle a worker?|Is|Are|你叔叔是工人吗？|他作主语时用is|身份提问|rt31-905\n3|1|She plans to _ a flower.|sketch|sketches|她计划画花的草图。|计划做用plan to|安排任务|rt31-906\n3|1|_ egg do you want?|Which|Who|你想要哪枚鸡蛋？|单数物品用which|餐点选择|rt31-907\n3|1|_ color is his umbrella?|What|Who|他的伞是什么颜色？|问颜色用what color|颜色询问|rt31-908\n3|1|Tell _ to draw a map.|him|he|叫他画地图。|告诉某人后面用宾格|转达指令|rt31-909\n3|1|The bus is _ front of the beach.|in|on|公交车在海滩前面。|位于前面要用in front|方位表达|rt31-900\n3|1|Look _ the cliff in my picture.|at|to|看看我画里的悬崖。|看单个景物用look at|取景构图|rt31-901\n3|1|_ book did you find?|Whose|Who|你找到了谁的书？|谁的东西由whose提问|失物认领|rt31-902\n3|1|We are _ the crabs now.|counting|count|我们现在正在数螃蟹。|正在行动用现在分词|现在进行|rt31-903\n3|1|Is it a duck _ a toy?|or|so|这是鸭子还是玩具？|二选一用or|选择问题|rt31-904\n3|1|_ your uncle a pianist?|Is|Are|你叔叔是钢琴家吗？|他作主语时用is|身份提问|rt31-905\n3|1|She plans to _ the sound.|record|records|她计划录音。|计划做用plan to|安排任务|rt31-906\n3|1|_ apple do you want?|Which|Who|你想要哪个苹果？|单数物品用which|餐点选择|rt31-907\n3|1|_ color is his map?|What|Who|他的地图是什么颜色？|问颜色用what color|颜色询问|rt31-908\n3|1|Tell _ to pick apples.|him|he|叫他摘苹果。|告诉某人后面用宾格|转达指令|rt31-909\n3|1|The bus is _ front of the zoo.|in|on|公交车在动物园前面。|位于前面要用in front|方位表达|rt31-900\n3|1|Look _ the sail in my picture.|at|to|看看我画里的船帆。|看单个景物用look at|取景构图|rt31-901\n3|2|_ lighthouses look small from here.|These|This|从这里看这些灯塔很小。|近处多个用these|远近判断|rt32-900\n3|2|Please ask _ you test a raft.|before|because|测试木筏前请先问。|做完再做用before|行动先后|rt32-901\n3|2|_ can I reach the school?|How|Who|我怎样能到达学校？|问怎样到达用how|指路问答|rt32-902\n3|2|Do we need _ strawberries?|these|this|我们需要这些草莓吗？|复数前用these|一份与多份|rt32-903\n3|2|Is that brush _ or mine?|yours|your|那把刷子是你的还是我的？|物主代词单独使用|物品所属|rt32-904\n3|2|We _ the box every week.|weigh|weighs|我们每周都给箱子称重。|每天做的事用原形|分工安排|rt32-905\n3|2|How _ rabbits can you see?|many|much|你能看到多少只兔子？|数量问句用how many|询问数量|rt32-906\n3|2|Thank you _ the new ring.|for|to|谢谢你送的新戒指。|感谢某人用thank you|感谢帮助|rt32-907\n3|2|He _ to become a nurse.|wants|want|他想成为护士。|他想成为用wants to|朋友计划|rt32-908\n3|2|Could you help _ wash the cups?|us|we|你能帮我们洗杯子吗？|帮我们用help us|传递请求|rt32-909\n3|2|_ pearls look small from here.|These|This|从这里看这些珍珠很小。|近处多个用these|远近判断|rt32-900\n3|2|Please ask _ you check the map.|before|because|核对地图前请先问。|做完再做用before|行动先后|rt32-901\n3|2|_ can I reach the lighthouse?|How|Who|我怎样能到达灯塔？|问怎样到达用how|指路问答|rt32-902\n3|2|Do we need _ peaches?|these|this|我们需要这些桃子吗？|复数前用these|一份与多份|rt32-903\n3|2|Is that camera _ or mine?|yours|your|那台相机是你的还是我的？|物主代词单独使用|物品所属|rt32-904\n3|2|We _ the chart every week.|color|colors|我们每周都给图表上色。|每天做的事用原形|分工安排|rt32-905\n3|2|How _ pigs can you see?|many|much|你能看到多少只猪？|数量问句用how many|询问数量|rt32-906\n3|2|Thank you _ the new TV.|for|to|谢谢你送的新电视机。|感谢某人用thank you|感谢帮助|rt32-907\n3|2|He _ to become a vet.|wants|want|他想成为兽医。|他想成为用wants to|朋友计划|rt32-908\n3|2|Could you help _ wash the dishes?|us|we|你能帮我们洗碗吗？|帮我们用help us|传递请求|rt32-909\n3|2|_ shells look small from here.|These|This|从这里看这些贝壳很小。|近处多个用these|远近判断|rt32-900\n3|2|Please ask _ you carry the box.|before|because|搬箱子前请先问。|做完再做用before|行动先后|rt32-901\n3|2|_ can I reach the pool?|How|Who|我怎样能到达水池？|问怎样到达用how|指路问答|rt32-902\n3|2|Do we need _ potatoes?|these|this|我们需要这些土豆吗？|复数前用these|一份与多份|rt32-903\n3|2|Is that lantern _ or mine?|yours|your|那盏灯笼是你的还是我的？|物主代词单独使用|物品所属|rt32-904\n3|2|We _ the lamp every week.|move|moves|我们每周都移动台灯。|每天做的事用原形|分工安排|rt32-905\n3|2|How _ giraffes can you see?|many|much|你能看到多少只长颈鹿？|数量问句用how many|询问数量|rt32-906\n3|2|Thank you _ the new bell.|for|to|谢谢你送的新铃铛。|感谢某人用thank you|感谢帮助|rt32-907\n3|2|He _ to become an actor.|wants|want|他想成为演员。|他想成为用wants to|朋友计划|rt32-908\n3|2|Could you help _ carry the flag?|us|we|你能帮我们举旗子吗？|帮我们用help us|传递请求|rt32-909\n3|2|_ crabs look small from here.|These|This|从这里看这些螃蟹很小。|近处多个用these|远近判断|rt32-900\n3|2|Please ask _ you study the stars.|before|because|研究星星前请先问。|做完再做用before|行动先后|rt32-901\n3|2|_ can I reach the tower?|How|Who|我怎样能到达塔？|问怎样到达用how|指路问答|rt32-902\n3|2|Do we need _ pineapples?|these|this|我们需要这些菠萝吗？|复数前用these|一份与多份|rt32-903\n3|2|Is that box _ or mine?|yours|your|那个盒子是你的还是我的？|物主代词单独使用|物品所属|rt32-904\n3|2|We _ the ice every week.|observe|observes|我们每周都观察冰块。|每天做的事用原形|分工安排|rt32-905\n3|2|How _ cats can you see?|many|much|你能看到多少只猫？|数量问句用how many|询问数量|rt32-906\n3|2|Thank you _ the new shelf.|for|to|谢谢你送的新架子。|感谢某人用thank you|感谢帮助|rt32-907\n3|2|He _ to become a scientist.|wants|want|他想成为科学家。|他想成为用wants to|朋友计划|rt32-908\n3|2|Could you help _ share a story?|us|we|你能帮我们分享故事吗？|帮我们用help us|传递请求|rt32-909\n3|2|_ rafts look small from here.|These|This|从这里看这些木筏很小。|近处多个用these|远近判断|rt32-900\n3|2|Please ask _ you collect leaves.|before|because|收集树叶前请先问。|做完再做用before|行动先后|rt32-901\n3|2|_ can I reach the shop?|How|Who|我怎样能到达商店？|问怎样到达用how|指路问答|rt32-902\n3|2|Do we need _ onions?|these|this|我们需要这些洋葱吗？|复数前用these|一份与多份|rt32-903\n3|2|Is that stamp _ or mine?|yours|your|那枚邮票是你的还是我的？|物主代词单独使用|物品所属|rt32-904\n3|2|We _ the fish every week.|measure|measures|我们每周都测量鱼身。|每天做的事用原形|分工安排|rt32-905\n3|2|How _ seals can you see?|many|much|你能看到多少只海豹？|数量问句用how many|询问数量|rt32-906\n3|2|Thank you _ the new radio.|for|to|谢谢你送的新收音机。|感谢某人用thank you|感谢帮助|rt32-907\n3|2|He _ to become a designer.|wants|want|他想成为设计师。|他想成为用wants to|朋友计划|rt32-908\n3|2|Could you help _ sweep the floor?|us|we|你能帮我们扫地吗？|帮我们用help us|传递请求|rt32-909\n3|2|_ caves look small from here.|These|This|从这里看这些洞穴很小。|近处多个用these|远近判断|rt32-900\n3|2|Please ask _ you check the rope.|before|because|检查绳子前请先问。|做完再做用before|行动先后|rt32-901\n3|2|_ can I reach the village?|How|Who|我怎样能到达村庄？|问怎样到达用how|指路问答|rt32-902\n3|2|Do we need _ pumpkins?|these|this|我们需要这些南瓜吗？|复数前用these|一份与多份|rt32-903\n3|2|Is that pencil _ or mine?|yours|your|那支铅笔是你的还是我的？|物主代词单独使用|物品所属|rt32-904\n3|2|We _ the light every week.|test|tests|我们每周都测试灯光。|每天做的事用原形|分工安排|rt32-905\n3|2|How _ puppies can you see?|many|much|你能看到多少只小狗？|数量问句用how many|询问数量|rt32-906\n3|2|Thank you _ the new coin.|for|to|谢谢你送的新硬币。|感谢某人用thank you|感谢帮助|rt32-907\n3|2|He _ to become an artist.|wants|want|他想成为画家。|他想成为用wants to|朋友计划|rt32-908\n3|2|Could you help _ call the guide?|us|we|你能帮我们联系向导吗？|帮我们用help us|传递请求|rt32-909\n3|2|_ dolphins look small from here.|These|This|从这里看这些海豚很小。|近处多个用these|远近判断|rt32-900\n3|2|Please ask _ you record the time.|before|because|记录时间前请先问。|做完再做用before|行动先后|rt32-901\n3|2|_ can I reach the harbor?|How|Who|我怎样能到达港口？|问怎样到达用how|指路问答|rt32-902\n3|2|Do we need _ eggs?|these|this|我们需要这些鸡蛋吗？|复数前用these|一份与多份|rt32-903\n3|2|Is that notebook _ or mine?|yours|your|那本笔记本是你的还是我的？|物主代词单独使用|物品所属|rt32-904\n3|2|We _ rain every week.|measure|measures|我们每周都测量雨量。|每天做的事用原形|分工安排|rt32-905\n3|2|How _ parrots can you see?|many|much|你能看到多少只鹦鹉？|数量问句用how many|询问数量|rt32-906\n3|2|Thank you _ the new basket.|for|to|谢谢你送的新篮子。|感谢某人用thank you|感谢帮助|rt32-907\n3|2|He _ to become a firefighter.|wants|want|他想成为消防员。|他想成为用wants to|朋友计划|rt32-908\n3|2|Could you help _ fold the clothes?|us|we|你能帮我们叠衣服吗？|帮我们用help us|传递请求|rt32-909\n3|2|_ beaches look small from here.|These|This|从这里看这些沙滩很小。|近处多个用these|远近判断|rt32-900\n3|2|Please ask _ you paint a sunset.|before|because|画日落前请先问。|做完再做用before|行动先后|rt32-901\n3|2|_ can I reach the castle?|How|Who|我怎样能到达城堡？|问怎样到达用how|指路问答|rt32-902\n3|2|Do we need _ cakes?|these|this|我们需要这些蛋糕吗？|复数前用these|一份与多份|rt32-903\n3|2|Is that ruler _ or mine?|yours|your|那把尺子是你的还是我的？|物主代词单独使用|物品所属|rt32-904\n3|2|We _ the group every week.|lead|leads|我们每周都带队。|每天做的事用原形|分工安排|rt32-905\n3|2|How _ frogs can you see?|many|much|你能看到多少只青蛙？|数量问句用how many|询问数量|rt32-906\n3|2|Thank you _ the new chair.|for|to|谢谢你送的新椅子。|感谢某人用thank you|感谢帮助|rt32-907\n3|2|He _ to become a reporter.|wants|want|他想成为记者。|他想成为用wants to|朋友计划|rt32-908\n3|2|Could you help _ print the map?|us|we|你能帮我们打印地图吗？|帮我们用help us|传递请求|rt32-909\n3|2|_ submarines look small from here.|These|This|从这里看这些潜艇很小。|近处多个用these|远近判断|rt32-900\n3|2|Please ask _ you follow the path.|before|because|沿小路走前请先问。|做完再做用before|行动先后|rt32-901\n3|2|_ can I reach the beach?|How|Who|我怎样能到达海滩？|问怎样到达用how|指路问答|rt32-902\n3|2|Do we need _ oranges?|these|this|我们需要这些橙子吗？|复数前用these|一份与多份|rt32-903\n3|2|Is that basket _ or mine?|yours|your|那个篮子是你的还是我的？|物主代词单独使用|物品所属|rt32-904\n3|2|We _ the ants every week.|observe|observes|我们每周都观察蚂蚁。|每天做的事用原形|分工安排|rt32-905\n3|2|How _ otters can you see?|many|much|你能看到多少只水獭？|数量问句用how many|询问数量|rt32-906\n3|2|Thank you _ the new camera.|for|to|谢谢你送的新相机。|感谢某人用thank you|感谢帮助|rt32-907\n3|2|He _ to become an engineer.|wants|want|他想成为工程师。|他想成为用wants to|朋友计划|rt32-908\n3|2|Could you help _ feed the birds?|us|we|你能帮我们喂鸟吗？|帮我们用help us|传递请求|rt32-909\n3|2|_ canoes look small from here.|These|This|从这里看这些独木舟很小。|近处多个用these|远近判断|rt32-900\n3|2|Please ask _ you listen to birds.|before|because|听鸟叫前请先问。|做完再做用before|行动先后|rt32-901\n3|2|_ can I reach the bridge?|How|Who|我怎样能到达桥？|问怎样到达用how|指路问答|rt32-902\n3|2|Do we need _ melons?|these|this|我们需要这些甜瓜吗？|复数前用these|一份与多份|rt32-903\n3|2|Is that pencil case _ or mine?|yours|your|那个铅笔盒是你的还是我的？|物主代词单独使用|物品所属|rt32-904\n3|2|We _ the cups every week.|wash|washes|我们每周都洗杯子。|每天做的事用原形|分工安排|rt32-905\n3|2|How _ elephants can you see?|many|much|你能看到多少只大象？|数量问句用how many|询问数量|rt32-906\n3|2|Thank you _ the new bed.|for|to|谢谢你送的新床。|感谢某人用thank you|感谢帮助|rt32-907\n3|2|He _ to become a musician.|wants|want|他想成为音乐家。|他想成为用wants to|朋友计划|rt32-908\n3|2|Could you help _ help the team?|us|we|你能帮我们帮助队伍吗？|帮我们用help us|传递请求|rt32-909\n3|2|_ fins look small from here.|These|This|从这里看这些鱼鳍很小。|近处多个用these|远近判断|rt32-900\n3|2|Please ask _ you clean the deck.|before|because|打扫甲板前请先问。|做完再做用before|行动先后|rt32-901\n3|2|_ can I reach the cafe?|How|Who|我怎样能到达咖啡馆？|问怎样到达用how|指路问答|rt32-902\n3|2|Do we need _ sandwiches?|these|this|我们需要这些三明治吗？|复数前用these|一份与多份|rt32-903\n3|2|Is that badge _ or mine?|yours|your|那枚徽章是你的还是我的？|物主代词单独使用|物品所属|rt32-904\n3|2|We _ the wheel every week.|test|tests|我们每周都测试车轮。|每天做的事用原形|分工安排|rt32-905\n3|2|How _ tigers can you see?|many|much|你能看到多少只老虎？|数量问句用how many|询问数量|rt32-906\n3|2|Thank you _ the new door.|for|to|谢谢你送的新门。|感谢某人用thank you|感谢帮助|rt32-907\n3|2|He _ to become a singer.|wants|want|他想成为歌手。|他想成为用wants to|朋友计划|rt32-908\n3|2|Could you help _ record the score?|us|we|你能帮我们记录比分吗？|帮我们用help us|传递请求|rt32-909\n3|2|_ islands look small from here.|These|This|从这里看这些岛很小。|近处多个用these|远近判断|rt32-900\n3|2|Please ask _ you watch the tide.|before|because|观察潮汐前请先问。|做完再做用before|行动先后|rt32-901\n3|2|_ can I reach the park?|How|Who|我怎样能到达公园？|问怎样到达用how|指路问答|rt32-902\n3|2|Do we need _ cookies?|these|this|我们需要这些饼干吗？|复数前用these|一份与多份|rt32-903\n3|2|Is that pen _ or mine?|yours|your|那支钢笔是你的还是我的？|物主代词单独使用|物品所属|rt32-904\n3|2|We _ a book every week.|borrow|borrows|我们每周都借书。|每天做的事用原形|分工安排|rt32-905\n3|2|How _ cows can you see?|many|much|你能看到多少只奶牛？|数量问句用how many|询问数量|rt32-906\n3|2|Thank you _ the new clock.|for|to|谢谢你送的新钟。|感谢某人用thank you|感谢帮助|rt32-907\n3|2|He _ to become a farmer.|wants|want|他想成为农民。|他想成为用wants to|朋友计划|rt32-908\n3|2|Could you help _ return the books?|us|we|你能帮我们还书吗？|帮我们用help us|传递请求|rt32-909\n3|2|_ sailboats look small from here.|These|This|从这里看这些帆船很小。|近处多个用these|远近判断|rt32-900\n3|2|Please ask _ you visit the pier.|before|because|参观栈桥前请先问。|做完再做用before|行动先后|rt32-901\n3|2|_ can I reach the museum?|How|Who|我怎样能到达博物馆？|问怎样到达用how|指路问答|rt32-902\n3|2|Do we need _ grapes?|these|this|我们需要这些葡萄吗？|复数前用these|一份与多份|rt32-903\n3|2|Is that book _ or mine?|yours|your|那本书是你的还是我的？|物主代词单独使用|物品所属|rt32-904\n3|2|We _ the idea every week.|test|tests|我们每周都检验想法。|每天做的事用原形|分工安排|rt32-905\n3|2|How _ horses can you see?|many|much|你能看到多少只马？|数量问句用how many|询问数量|rt32-906\n3|2|Thank you _ the new computer.|for|to|谢谢你送的新电脑。|感谢某人用thank you|感谢帮助|rt32-907\n3|2|He _ to become a cook.|wants|want|他想成为厨师。|他想成为用wants to|朋友计划|rt32-908\n3|2|Could you help _ make lunch?|us|we|你能帮我们做午饭吗？|帮我们用help us|传递请求|rt32-909\n3|2|_ starfish look small from here.|These|This|从这里看这些海星很小。|近处多个用these|远近判断|rt32-900\n3|2|Please ask _ you study a shell.|before|because|研究贝壳前请先问。|做完再做用before|行动先后|rt32-901\n3|2|_ can I reach the classroom?|How|Who|我怎样能到达教室？|问怎样到达用how|指路问答|rt32-902\n3|2|Do we need _ mushrooms?|these|this|我们需要这些蘑菇吗？|复数前用these|一份与多份|rt32-903\n3|2|Is that ticket _ or mine?|yours|your|那张票是你的还是我的？|物主代词单独使用|物品所属|rt32-904\n3|2|We _ the soil every week.|check|checks|我们每周都检查土壤。|每天做的事用原形|分工安排|rt32-905\n3|2|How _ mice can you see?|many|much|你能看到多少只老鼠？|数量问句用how many|询问数量|rt32-906\n3|2|Thank you _ the new key.|for|to|谢谢你送的新钥匙。|感谢某人用thank you|感谢帮助|rt32-907\n3|2|He _ to become a photographer.|wants|want|他想成为摄影师。|他想成为用wants to|朋友计划|rt32-908\n3|2|Could you help _ clean the room?|us|we|你能帮我们打扫房间吗？|帮我们用help us|传递请求|rt32-909\n3|2|_ cliffs look small from here.|These|This|从这里看这些悬崖很小。|近处多个用these|远近判断|rt32-900\n3|2|Please ask _ you test the radio.|before|because|测试电台前请先问。|做完再做用before|行动先后|rt32-901\n3|2|_ can I reach the garden?|How|Who|我怎样能到达花园？|问怎样到达用how|指路问答|rt32-902\n3|2|Do we need _ pancakes?|these|this|我们需要这些薄饼吗？|复数前用these|一份与多份|rt32-903\n3|2|Is that card _ or mine?|yours|your|那张卡片是你的还是我的？|物主代词单独使用|物品所属|rt32-904\n3|2|We _ the ball every week.|pass|passes|我们每周都传球。|每天做的事用原形|分工安排|rt32-905\n3|2|How _ kangaroos can you see?|many|much|你能看到多少只袋鼠？|数量问句用how many|询问数量|rt32-906\n3|2|Thank you _ the new bottle.|for|to|谢谢你送的新瓶子。|感谢某人用thank you|感谢帮助|rt32-907\n3|2|He _ to become a writer.|wants|want|他想成为作家。|他想成为用wants to|朋友计划|rt32-908\n3|2|Could you help _ open the gate?|us|we|你能帮我们打开大门吗？|帮我们用help us|传递请求|rt32-909\n3|2|_ cabins look small from here.|These|This|从这里看这些船舱很小。|近处多个用these|远近判断|rt32-900\n3|2|Please ask _ you collect shells.|before|because|收集贝壳前请先问。|做完再做用before|行动先后|rt32-901\n3|2|_ can I reach the cave?|How|Who|我怎样能到达洞穴？|问怎样到达用how|指路问答|rt32-902\n3|2|Do we need _ lemons?|these|this|我们需要这些柠檬吗？|复数前用these|一份与多份|rt32-903\n3|2|Is that coin _ or mine?|yours|your|那枚硬币是你的还是我的？|物主代词单独使用|物品所属|rt32-904\n3|2|We _ leaves every week.|compare|compares|我们每周都比较叶子。|每天做的事用原形|分工安排|rt32-905\n3|2|How _ foxes can you see?|many|much|你能看到多少只狐狸？|数量问句用how many|询问数量|rt32-906\n3|2|Thank you _ the new table.|for|to|谢谢你送的新桌子。|感谢某人用thank you|感谢帮助|rt32-907\n3|2|He _ to become a painter.|wants|want|他想成为油画家。|他想成为用wants to|朋友计划|rt32-908\n3|2|Could you help _ clean the windows?|us|we|你能帮我们擦窗户吗？|帮我们用help us|传递请求|rt32-909\n3|2|_ anchors look small from here.|These|This|从这里看这些船锚很小。|近处多个用these|远近判断|rt32-900\n3|2|Please ask _ you count the seals.|before|because|数海豹前请先问。|做完再做用before|行动先后|rt32-901\n3|2|_ can I reach the clinic?|How|Who|我怎样能到达诊所？|问怎样到达用how|指路问答|rt32-902\n3|2|Do we need _ carrots?|these|this|我们需要这些胡萝卜吗？|复数前用these|一份与多份|rt32-903\n3|2|Is that backpack _ or mine?|yours|your|那个背包是你的还是我的？|物主代词单独使用|物品所属|rt32-904\n3|2|We _ the seeds every week.|count|counts|我们每周都数种子。|每天做的事用原形|分工安排|rt32-905\n3|2|How _ camels can you see?|many|much|你能看到多少只骆驼？|数量问句用how many|询问数量|rt32-906\n3|2|Thank you _ the new spoon.|for|to|谢谢你送的新勺子。|感谢某人用thank you|感谢帮助|rt32-907\n3|2|He _ to become a runner.|wants|want|他想成为跑步选手。|他想成为用wants to|朋友计划|rt32-908\n3|2|Could you help _ wash the car?|us|we|你能帮我们洗车吗？|帮我们用help us|传递请求|rt32-909\n3|2|_ seagulls look small from here.|These|This|从这里看这些海鸥很小。|近处多个用these|远近判断|rt32-900\n3|2|Please ask _ you visit the bay.|before|because|游览海湾前请先问。|做完再做用before|行动先后|rt32-901\n3|2|_ can I reach the aquarium?|How|Who|我怎样能到达水族馆？|问怎样到达用how|指路问答|rt32-902\n3|2|Do we need _ pears?|these|this|我们需要这些梨吗？|复数前用these|一份与多份|rt32-903\n3|2|Is that sticker _ or mine?|yours|your|那张贴纸是你的还是我的？|物主代词单独使用|物品所属|rt32-904\n3|2|We _ shadows every week.|compare|compares|我们每周都比较影子。|每天做的事用原形|分工安排|rt32-905\n3|2|How _ bears can you see?|many|much|你能看到多少只熊？|数量问句用how many|询问数量|rt32-906\n3|2|Thank you _ the new window.|for|to|谢谢你送的新窗。|感谢某人用thank you|感谢帮助|rt32-907\n3|2|He _ to become a sailor.|wants|want|他想成为水手。|他想成为用wants to|朋友计划|rt32-908\n3|2|Could you help _ welcome the team?|us|we|你能帮我们迎接队伍吗？|帮我们用help us|传递请求|rt32-909\n3|2|_ seals look small from here.|These|This|从这里看这些海豹很小。|近处多个用these|远近判断|rt32-900\n3|2|Please ask _ you name the boat.|before|because|给船取名前请先问。|做完再做用before|行动先后|rt32-901\n3|2|_ can I reach the gate?|How|Who|我怎样能到达大门？|问怎样到达用how|指路问答|rt32-902\n3|2|Do we need _ cherries?|these|this|我们需要这些樱桃吗？|复数前用these|一份与多份|rt32-903\n3|2|Is that map _ or mine?|yours|your|那张地图是你的还是我的？|物主代词单独使用|物品所属|rt32-904\n3|2|We _ a trip every week.|plan|plans|我们每周都规划旅行。|每天做的事用原形|分工安排|rt32-905\n3|2|How _ snakes can you see?|many|much|你能看到多少只蛇？|数量问句用how many|询问数量|rt32-906\n3|2|Thank you _ the new cup.|for|to|谢谢你送的新杯子。|感谢某人用thank you|感谢帮助|rt32-907\n3|2|He _ to become a guide.|wants|want|他想成为导游。|他想成为用wants to|朋友计划|rt32-908\n3|2|Could you help _ cook dinner?|us|we|你能帮我们做晚饭吗？|帮我们用help us|传递请求|rt32-909\n3|2|_ harbors look small from here.|These|This|从这里看这些港口很小。|近处多个用these|远近判断|rt32-900\n3|2|Please ask _ you draw a whale.|before|because|画鲸鱼前请先问。|做完再做用before|行动先后|rt32-901\n4|0|Yesterday we _ leaves.|collected|collect|昨天我们收集树叶了。|昨天的动作要用过去式|观察过去|rt40-900\n4|0|The beach _ beside a lake.|stands|stand|海滩坐落在湖边。|一处地点配单数动词|方位追踪|rt40-901\n4|0|Please give _ the pencil back.|me|I|请把铅笔还给我。|给别人东西用宾格|归还物品|rt40-902\n4|0|We enjoy _ the clouds.|watching|watch|我们喜欢观察云朵。|喜欢做某事用动名词|表达兴趣|rt40-903\n4|0|There _ a reef here yesterday.|was|were|昨天这里有一片礁石。|昨天的单个物品用was|回忆见闻|rt40-904\n4|0|Those parrots _ moving slowly.|are|is|那些鹦鹉正在缓慢移动。|复数主语进行时用are|描写动作|rt40-905\n4|0|I would like _ print the map.|to|at|我愿意打印地图。|愿意做用would like to|提供帮助|rt40-906\n4|0|Is that writer _ friend?|her|she|那位作家是她的朋友吗？|她的职业用her表示|所属关系|rt40-907\n4|0|_ we need any more melons?|Do|Does|我们还需要一些甜瓜吗？|问我们是否需要用do|描述需求|rt40-908\n4|0|She can _ to birds without help.|listen|listens|她能独自听鸟叫。|情态后面用原形|能力确认|rt40-909\n4|0|Yesterday we _ the pier.|visited|visit|昨天我们参观栈桥了。|昨天的动作要用过去式|观察过去|rt40-900\n4|0|The tunnel _ beside a lake.|stands|stand|隧道坐落在湖边。|一处地点配单数动词|方位追踪|rt40-901\n4|0|Please give _ the brush back.|me|I|请把画笔还给我。|给别人东西用宾格|归还物品|rt40-902\n4|0|We enjoy _ a cell.|drawing|draw|我们喜欢画细胞。|喜欢做某事用动名词|表达兴趣|rt40-903\n4|0|There _ an island here yesterday.|was|were|昨天这里有一座岛。|昨天的单个物品用was|回忆见闻|rt40-904\n4|0|Those elephants _ moving slowly.|are|is|那些大象正在缓慢移动。|复数主语进行时用are|描写动作|rt40-905\n4|0|I would like _ plan a trip.|to|at|我愿意规划旅行。|愿意做用would like to|提供帮助|rt40-906\n4|0|Is that coach _ friend?|her|she|那位教练是她的朋友吗？|她的职业用her表示|所属关系|rt40-907\n4|0|_ we need any more potatoes?|Do|Does|我们还需要一些土豆吗？|问我们是否需要用do|描述需求|rt40-908\n4|0|She can _ a flag without help.|design|designs|她能独自设计旗帜。|情态后面用原形|能力确认|rt40-909\n4|0|Yesterday we _ the boat.|named|name|昨天我们给船取名了。|昨天的动作要用过去式|观察过去|rt40-900\n4|0|The gate _ beside a lake.|stands|stand|大门坐落在湖边。|一处地点配单数动词|方位追踪|rt40-901\n4|0|Please give _ the stamp back.|me|I|请把邮票还给我。|给别人东西用宾格|归还物品|rt40-902\n4|0|We enjoy _ the idea.|testing|test|我们喜欢检验想法。|喜欢做某事用动名词|表达兴趣|rt40-903\n4|0|There _ a bay here yesterday.|was|were|昨天这里有一处海湾。|昨天的单个物品用was|回忆见闻|rt40-904\n4|0|Those giraffes _ moving slowly.|are|is|那些长颈鹿正在缓慢移动。|复数主语进行时用are|描写动作|rt40-905\n4|0|I would like _ check the time.|to|at|我愿意核对时间。|愿意做用would like to|提供帮助|rt40-906\n4|0|Is that runner _ friend?|her|she|那位跑步选手是她的朋友吗？|她的职业用her表示|所属关系|rt40-907\n4|0|_ we need any more mangoes?|Do|Does|我们还需要一些芒果吗？|问我们是否需要用do|描述需求|rt40-908\n4|0|She can _ the tide without help.|watch|watches|她能独自观察潮汐。|情态后面用原形|能力确认|rt40-909\n4|0|Yesterday we _ the wind.|checked|check|昨天我们查看风向了。|昨天的动作要用过去式|观察过去|rt40-900\n4|0|The clinic _ beside a lake.|stands|stand|诊所坐落在湖边。|一处地点配单数动词|方位追踪|rt40-901\n4|0|Please give _ the map back.|me|I|请把地图还给我。|给别人东西用宾格|归还物品|rt40-902\n4|0|We enjoy _ the sound.|recording|record|我们喜欢录音。|喜欢做某事用动名词|表达兴趣|rt40-903\n4|0|There _ a lighthouse here yesterday.|was|were|昨天这里有一座灯塔。|昨天的单个物品用was|回忆见闻|rt40-904\n4|0|Those turtles _ moving slowly.|are|is|那些乌龟正在缓慢移动。|复数主语进行时用are|描写动作|rt40-905\n4|0|I would like _ carry the flag.|to|at|我愿意举旗子。|愿意做用would like to|提供帮助|rt40-906\n4|0|Is that vet _ friend?|her|she|那位兽医是她的朋友吗？|她的职业用her表示|所属关系|rt40-907\n4|0|_ we need any more pineapples?|Do|Does|我们还需要一些菠萝吗？|问我们是否需要用do|描述需求|rt40-908\n4|0|She can _ the cups without help.|wash|washes|她能独自洗杯子。|情态后面用原形|能力确认|rt40-909\n4|0|Yesterday we _ the box.|carried|carry|昨天我们搬箱子了。|昨天的动作要用过去式|观察过去|rt40-900\n4|0|The station _ beside a lake.|stands|stand|车站坐落在湖边。|一处地点配单数动词|方位追踪|rt40-901\n4|0|Please give _ the rope back.|me|I|请把绳子还给我。|给别人东西用宾格|归还物品|rt40-902\n4|0|We enjoy _ the scale.|checking|check|我们喜欢检查秤。|喜欢做某事用动名词|表达兴趣|rt40-903\n4|0|There _ a dock here yesterday.|was|were|昨天这里有一座码头。|昨天的单个物品用was|回忆见闻|rt40-904\n4|0|Those hens _ moving slowly.|are|is|那些母鸡正在缓慢移动。|复数主语进行时用are|描写动作|rt40-905\n4|0|I would like _ open the gate.|to|at|我愿意打开大门。|愿意做用would like to|提供帮助|rt40-906\n4|0|Is that scientist _ friend?|her|she|那位科学家是她的朋友吗？|她的职业用her表示|所属关系|rt40-907\n4|0|_ we need any more coconuts?|Do|Does|我们还需要一些椰子吗？|问我们是否需要用do|描述需求|rt40-908\n4|0|She can _ a model without help.|build|builds|她能独自制作模型。|情态后面用原形|能力确认|rt40-909\n4|0|Yesterday we _ the stars.|studied|study|昨天我们研究星星了。|昨天的动作要用过去式|观察过去|rt40-900\n4|0|The cave _ beside a lake.|stands|stand|洞穴坐落在湖边。|一处地点配单数动词|方位追踪|rt40-901\n4|0|Please give _ the picture back.|me|I|请把画还给我。|给别人东西用宾格|归还物品|rt40-902\n4|0|We enjoy _ the wheel.|testing|test|我们喜欢测试车轮。|喜欢做某事用动名词|表达兴趣|rt40-903\n4|0|There _ a seal here yesterday.|was|were|昨天这里有一只海豹。|昨天的单个物品用was|回忆见闻|rt40-904\n4|0|Those lions _ moving slowly.|are|is|那些狮子正在缓慢移动。|复数主语进行时用are|描写动作|rt40-905\n4|0|I would like _ check the list.|to|at|我愿意核对清单。|愿意做用would like to|提供帮助|rt40-906\n4|0|Is that dancer _ friend?|her|she|那位舞者是她的朋友吗？|她的职业用her表示|所属关系|rt40-907\n4|0|_ we need any more onions?|Do|Does|我们还需要一些洋葱吗？|问我们是否需要用do|描述需求|rt40-908\n4|0|She can _ shells without help.|collect|collects|她能独自收集贝壳。|情态后面用原形|能力确认|rt40-909\n4|0|Yesterday we _ a shell.|studied|study|昨天我们研究贝壳了。|昨天的动作要用过去式|观察过去|rt40-900\n4|0|The tower _ beside a lake.|stands|stand|塔坐落在湖边。|一处地点配单数动词|方位追踪|rt40-901\n4|0|Please give _ the bottle back.|me|I|请把瓶子还给我。|给别人东西用宾格|归还物品|rt40-902\n4|0|We enjoy _ the rocks.|sorting|sort|我们喜欢给岩石分类。|喜欢做某事用动名词|表达兴趣|rt40-903\n4|0|There _ a whale here yesterday.|was|were|昨天这里有一头鲸。|昨天的单个物品用was|回忆见闻|rt40-904\n4|0|Those otters _ moving slowly.|are|is|那些水獭正在缓慢移动。|复数主语进行时用are|描写动作|rt40-905\n4|0|I would like _ take out the trash.|to|at|我愿意倒垃圾。|愿意做用would like to|提供帮助|rt40-906\n4|0|Is that pianist _ friend?|her|she|那位钢琴家是她的朋友吗？|她的职业用her表示|所属关系|rt40-907\n4|0|_ we need any more oranges?|Do|Does|我们还需要一些橙子吗？|问我们是否需要用do|描述需求|rt40-908\n4|0|She can _ the map without help.|check|checks|她能独自核对地图。|情态后面用原形|能力确认|rt40-909\n4|0|Yesterday we _ the boats.|counted|count|昨天我们数小船了。|昨天的动作要用过去式|观察过去|rt40-900\n4|0|The pool _ beside a lake.|stands|stand|水池坐落在湖边。|一处地点配单数动词|方位追踪|rt40-901\n4|0|Please give _ the towel back.|me|I|请把毛巾还给我。|给别人东西用宾格|归还物品|rt40-902\n4|0|We enjoy _ the ants.|observing|observe|我们喜欢观察蚂蚁。|喜欢做某事用动名词|表达兴趣|rt40-903\n4|0|There _ a sail here yesterday.|was|were|昨天这里有一张船帆。|昨天的单个物品用was|回忆见闻|rt40-904\n4|0|Those zebras _ moving slowly.|are|is|那些斑马正在缓慢移动。|复数主语进行时用are|描写动作|rt40-905\n4|0|I would like _ start the game.|to|at|我愿意开始游戏。|愿意做用would like to|提供帮助|rt40-906\n4|0|Is that nurse _ friend?|her|she|那位护士是她的朋友吗？|她的职业用her表示|所属关系|rt40-907\n4|0|_ we need any more pumpkins?|Do|Does|我们还需要一些南瓜吗？|问我们是否需要用do|描述需求|rt40-908\n4|0|She can _ the boat without help.|paint|paints|她能独自给船上色。|情态后面用原形|能力确认|rt40-909\n4|0|Yesterday we _ the deck.|cleaned|clean|昨天我们打扫甲板了。|昨天的动作要用过去式|观察过去|rt40-900\n4|0|The cafe _ beside a lake.|stands|stand|咖啡馆坐落在湖边。|一处地点配单数动词|方位追踪|rt40-901\n4|0|Please give _ the whistle back.|me|I|请把哨子还给我。|给别人东西用宾格|归还物品|rt40-902\n4|0|We enjoy _ rocks.|comparing|compare|我们喜欢比较岩石。|喜欢做某事用动名词|表达兴趣|rt40-903\n4|0|There _ a cave here yesterday.|was|were|昨天这里有一个洞穴。|昨天的单个物品用was|回忆见闻|rt40-904\n4|0|Those tigers _ moving slowly.|are|is|那些老虎正在缓慢移动。|复数主语进行时用are|描写动作|rt40-905\n4|0|I would like _ lead the group.|to|at|我愿意带队。|愿意做用would like to|提供帮助|rt40-906\n4|0|Is that inventor _ friend?|her|she|那位发明家是她的朋友吗？|她的职业用her表示|所属关系|rt40-907\n4|0|_ we need any more cherries?|Do|Does|我们还需要一些樱桃吗？|问我们是否需要用do|描述需求|rt40-908\n4|0|She can _ the keys without help.|collect|collects|她能独自收集钥匙。|情态后面用原形|能力确认|rt40-909\n4|0|Yesterday we _ a whale.|drew|draw|昨天我们画鲸鱼了。|昨天的动作要用过去式|观察过去|rt40-900\n4|0|The theater _ beside a lake.|stands|stand|剧院坐落在湖边。|一处地点配单数动词|方位追踪|rt40-901\n4|0|Please give _ the cap back.|me|I|请把帽子还给我。|给别人东西用宾格|归还物品|rt40-902\n4|0|We enjoy _ a shadow.|tracing|trace|我们喜欢描画影子。|喜欢做某事用动名词|表达兴趣|rt40-903\n4|0|There _ a beach here yesterday.|was|were|昨天这里有一片沙滩。|昨天的单个物品用was|回忆见闻|rt40-904\n4|0|Those seals _ moving slowly.|are|is|那些海豹正在缓慢移动。|复数主语进行时用are|描写动作|rt40-905\n4|0|I would like _ repair the bike.|to|at|我愿意修自行车。|愿意做用would like to|提供帮助|rt40-906\n4|0|Is that pilot _ friend?|her|she|那位飞行员是她的朋友吗？|她的职业用her表示|所属关系|rt40-907\n4|0|_ we need any more pears?|Do|Does|我们还需要一些梨吗？|问我们是否需要用do|描述需求|rt40-908\n4|0|She can _ the seals without help.|count|counts|她能独自数海豹。|情态后面用原形|能力确认|rt40-909\n4|0|Yesterday we _ the rope.|checked|check|昨天我们检查绳子了。|昨天的动作要用过去式|观察过去|rt40-900\n4|0|The museum _ beside a lake.|stands|stand|博物馆坐落在湖边。|一处地点配单数动词|方位追踪|rt40-901\n4|0|Please give _ the pencil case back.|me|I|请把铅笔盒还给我。|给别人东西用宾格|归还物品|rt40-902\n4|0|We enjoy _ the soil.|checking|check|我们喜欢检查土壤。|喜欢做某事用动名词|表达兴趣|rt40-903\n4|0|There _ a buoy here yesterday.|was|were|昨天这里有一个浮标。|昨天的单个物品用was|回忆见闻|rt40-904\n4|0|Those rabbits _ moving slowly.|are|is|那些兔子正在缓慢移动。|复数主语进行时用are|描写动作|rt40-905\n4|0|I would like _ sweep the floor.|to|at|我愿意扫地。|愿意做用would like to|提供帮助|rt40-906\n4|0|Is that photographer _ friend?|her|she|那位摄影师是她的朋友吗？|她的职业用her表示|所属关系|rt40-907\n4|0|_ we need any more lemons?|Do|Does|我们还需要一些柠檬吗？|问我们是否需要用do|描述需求|rt40-908\n4|0|She can _ the tail without help.|measure|measures|她能独自测量尾巴。|情态后面用原形|能力确认|rt40-909\n4|0|Yesterday we _ a raft.|tested|test|昨天我们测试木筏了。|昨天的动作要用过去式|观察过去|rt40-900\n4|0|The zoo _ beside a lake.|stands|stand|动物园坐落在湖边。|一处地点配单数动词|方位追踪|rt40-901\n4|0|Please give _ the eraser back.|me|I|请把橡皮还给我。|给别人东西用宾格|归还物品|rt40-902\n4|0|We enjoy _ the sky.|studying|study|我们喜欢研究天空。|喜欢做某事用动名词|表达兴趣|rt40-903\n4|0|There _ a submarine here yesterday.|was|were|昨天这里有一艘潜艇。|昨天的单个物品用was|回忆见闻|rt40-904\n4|0|Those monkeys _ moving slowly.|are|is|那些猴子正在缓慢移动。|复数主语进行时用are|描写动作|rt40-905\n4|0|I would like _ cook dinner.|to|at|我愿意做晚饭。|愿意做用would like to|提供帮助|rt40-906\n4|0|Is that farmer _ friend?|her|she|那位农民是她的朋友吗？|她的职业用her表示|所属关系|rt40-907\n4|0|_ we need any more apples?|Do|Does|我们还需要一些苹果吗？|问我们是否需要用do|描述需求|rt40-908\n4|0|She can _ the path without help.|follow|follows|她能独自沿小路走。|情态后面用原形|能力确认|rt40-909\n4|0|Yesterday we _ the tide.|watched|watch|昨天我们观察潮汐了。|昨天的动作要用过去式|观察过去|rt40-900\n4|0|The harbor _ beside a lake.|stands|stand|港口坐落在湖边。|一处地点配单数动词|方位追踪|rt40-901\n4|0|Please give _ the backpack back.|me|I|请把背包还给我。|给别人东西用宾格|归还物品|rt40-902\n4|0|We enjoy _ the fish.|measuring|measure|我们喜欢测量鱼身。|喜欢做某事用动名词|表达兴趣|rt40-903\n4|0|There _ a sailboat here yesterday.|was|were|昨天这里有一艘帆船。|昨天的单个物品用was|回忆见闻|rt40-904\n4|0|Those kangaroos _ moving slowly.|are|is|那些袋鼠正在缓慢移动。|复数主语进行时用are|描写动作|rt40-905\n4|0|I would like _ prepare lunch.|to|at|我愿意准备午餐。|愿意做用would like to|提供帮助|rt40-906\n4|0|Is that singer _ friend?|her|she|那位歌手是她的朋友吗？|她的职业用her表示|所属关系|rt40-907\n4|0|_ we need any more plums?|Do|Does|我们还需要一些李子吗？|问我们是否需要用do|描述需求|rt40-908\n4|0|She can _ the team without help.|welcome|welcomes|她能独自迎接队伍。|情态后面用原形|能力确认|rt40-909\n4|0|Yesterday we _ the waves.|watched|watch|昨天我们看海浪了。|昨天的动作要用过去式|观察过去|rt40-900\n4|0|The library _ beside a lake.|stands|stand|图书馆坐落在湖边。|一处地点配单数动词|方位追踪|rt40-901\n4|0|Please give _ the sticker back.|me|I|请把贴纸还给我。|给别人东西用宾格|归还物品|rt40-902\n4|0|We enjoy _ the ice.|observing|observe|我们喜欢观察冰块。|喜欢做某事用动名词|表达兴趣|rt40-903\n4|0|There _ a net here yesterday.|was|were|昨天这里有一张渔网。|昨天的单个物品用was|回忆见闻|rt40-904\n4|0|Those foxes _ moving slowly.|are|is|那些狐狸正在缓慢移动。|复数主语进行时用are|描写动作|rt40-905\n4|0|I would like _ pack the bags.|to|at|我愿意打包行李。|愿意做用would like to|提供帮助|rt40-906\n4|0|Is that firefighter _ friend?|her|she|那位消防员是她的朋友吗？|她的职业用her表示|所属关系|rt40-907\n4|0|_ we need any more cucumbers?|Do|Does|我们还需要一些黄瓜吗？|问我们是否需要用do|描述需求|rt40-908\n4|0|She can _ a note without help.|send|sends|她能独自送便条。|情态后面用原形|能力确认|rt40-909\n4|0|Yesterday we _ a model.|built|build|昨天我们制作模型了。|昨天的动作要用过去式|观察过去|rt40-900\n4|0|The market _ beside a lake.|stands|stand|市场坐落在湖边。|一处地点配单数动词|方位追踪|rt40-901\n4|0|Please give _ the postcard back.|me|I|请把明信片还给我。|给别人东西用宾格|归还物品|rt40-902\n4|0|We enjoy _ the box.|weighing|weigh|我们喜欢给箱子称重。|喜欢做某事用动名词|表达兴趣|rt40-903\n4|0|There _ a starfish here yesterday.|was|were|昨天这里有一只海星。|昨天的单个物品用was|回忆见闻|rt40-904\n4|0|Those penguins _ moving slowly.|are|is|那些企鹅正在缓慢移动。|复数主语进行时用are|描写动作|rt40-905\n4|0|I would like _ clean the windows.|to|at|我愿意擦窗户。|愿意做用would like to|提供帮助|rt40-906\n4|0|Is that actor _ friend?|her|she|那位演员是她的朋友吗？|她的职业用her表示|所属关系|rt40-907\n4|0|_ we need any more bananas?|Do|Does|我们还需要一些香蕉吗？|问我们是否需要用do|描述需求|rt40-908\n4|0|She can _ the boats without help.|count|counts|她能独自数小船。|情态后面用原形|能力确认|rt40-909\n4|0|Yesterday we _ the radio.|tested|test|昨天我们测试电台了。|昨天的动作要用过去式|观察过去|rt40-900\n4|0|The shop _ beside a lake.|stands|stand|商店坐落在湖边。|一处地点配单数动词|方位追踪|rt40-901\n4|0|Please give _ the card back.|me|I|请把卡片还给我。|给别人东西用宾格|归还物品|rt40-902\n4|0|We enjoy _ a magnet.|testing|test|我们喜欢测试磁铁。|喜欢做某事用动名词|表达兴趣|rt40-903\n4|0|There _ a ferry here yesterday.|was|were|昨天这里有一艘渡轮。|昨天的单个物品用was|回忆见闻|rt40-904\n4|0|Those cows _ moving slowly.|are|is|那些奶牛正在缓慢移动。|复数主语进行时用are|描写动作|rt40-905\n4|0|I would like _ water the plants.|to|at|我愿意给植物浇水。|愿意做用would like to|提供帮助|rt40-906\n4|0|Is that engineer _ friend?|her|she|那位工程师是她的朋友吗？|她的职业用her表示|所属关系|rt40-907\n4|0|_ we need any more eggs?|Do|Does|我们还需要一些鸡蛋吗？|问我们是否需要用do|描述需求|rt40-908\n4|0|She can _ the gate without help.|open|opens|她能独自打开大门。|情态后面用原形|能力确认|rt40-909\n4|0|Yesterday we _ to birds.|listened|listen|昨天我们听鸟叫了。|昨天的动作要用过去式|观察过去|rt40-900\n4|0|The school _ beside a lake.|stands|stand|学校坐落在湖边。|一处地点配单数动词|方位追踪|rt40-901\n4|0|Please give _ the bell back.|me|I|请把铃铛还给我。|给别人东西用宾格|归还物品|rt40-902\n4|0|We enjoy _ the date.|recording|record|我们喜欢记录日期。|喜欢做某事用动名词|表达兴趣|rt40-903\n4|0|There _ a pearl here yesterday.|was|were|昨天这里有一颗珍珠。|昨天的单个物品用was|回忆见闻|rt40-904\n4|0|Those bears _ moving slowly.|are|is|那些熊正在缓慢移动。|复数主语进行时用are|描写动作|rt40-905\n4|0|I would like _ paint a sign.|to|at|我愿意画标牌。|愿意做用would like to|提供帮助|rt40-906\n4|0|Is that reporter _ friend?|her|she|那位记者是她的朋友吗？|她的职业用her表示|所属关系|rt40-907\n4|0|_ we need any more sandwiches?|Do|Does|我们还需要一些三明治吗？|问我们是否需要用do|描述需求|rt40-908\n4|0|She can _ lunch without help.|prepare|prepares|她能独自准备午餐。|情态后面用原形|能力确认|rt40-909\n4|0|Yesterday we _ the crabs.|counted|count|昨天我们数螃蟹了。|昨天的动作要用过去式|观察过去|rt40-900\n4|0|The hotel _ beside a lake.|stands|stand|酒店坐落在湖边。|一处地点配单数动词|方位追踪|rt40-901\n4|0|Please give _ the crayon back.|me|I|请把蜡笔还给我。|给别人东西用宾格|归还物品|rt40-902\n4|0|We enjoy _ the water.|testing|test|我们喜欢检测水质。|喜欢做某事用动名词|表达兴趣|rt40-903\n4|0|There _ a flag here yesterday.|was|were|昨天这里有一面旗帜。|昨天的单个物品用was|回忆见闻|rt40-904\n4|0|Those horses _ moving slowly.|are|is|那些马正在缓慢移动。|复数主语进行时用are|描写动作|rt40-905\n4|0|I would like _ wash the dishes.|to|at|我愿意洗碗。|愿意做用would like to|提供帮助|rt40-906\n4|0|Is that musician _ friend?|her|she|那位音乐家是她的朋友吗？|她的职业用her表示|所属关系|rt40-907\n4|0|_ we need any more dumplings?|Do|Does|我们还需要一些饺子吗？|问我们是否需要用do|描述需求|rt40-908\n4|0|She can _ the chart without help.|copy|copies|她能独自抄录图表。|情态后面用原形|能力确认|rt40-909\n4|0|Yesterday we _ shells.|collected|collect|昨天我们收集贝壳了。|昨天的动作要用过去式|观察过去|rt40-900\n4|0|The garden _ beside a lake.|stands|stand|花园坐落在湖边。|一处地点配单数动词|方位追踪|rt40-901\n4|0|Please give _ the ticket back.|me|I|请把票还给我。|给别人东西用宾格|归还物品|rt40-902\n4|0|We enjoy _ the lamp.|moving|move|我们喜欢移动台灯。|喜欢做某事用动名词|表达兴趣|rt40-903\n4|0|There _ a cabin here yesterday.|was|were|昨天这里有一间船舱。|昨天的单个物品用was|回忆见闻|rt40-904\n4|0|Those snakes _ moving slowly.|are|is|那些蛇正在缓慢移动。|复数主语进行时用are|描写动作|rt40-905\n4|0|I would like _ fold the clothes.|to|at|我愿意叠衣服。|愿意做用would like to|提供帮助|rt40-906\n4|0|Is that painter _ friend?|her|she|那位油画家是她的朋友吗？|她的职业用her表示|所属关系|rt40-907\n4|0|_ we need any more cakes?|Do|Does|我们还需要一些蛋糕吗？|问我们是否需要用do|描述需求|rt40-908\n4|0|She can _ a leaf without help.|measure|measures|她能独自测量叶子。|情态后面用原形|能力确认|rt40-909\n4|0|Yesterday we _ the chart.|copied|copy|昨天我们抄录图表了。|昨天的动作要用过去式|观察过去|rt40-900\n4|0|The lighthouse _ beside a lake.|stands|stand|灯塔坐落在湖边。|一处地点配单数动词|方位追踪|rt40-901\n4|1|We will not _ the bags today.|pack|packs|今天我们不会打包行李。|否定将来用will not|小组计划|rt41-900\n4|1|_ you at the tower yesterday?|Were|Was|昨天你在塔吗？|昨天在哪里用were|问过去地点|rt41-901\n4|1|_ left this brush on the bus?|Who|Whose|谁把这支画笔落在车上了？|谁留下物品用who|询问主人|rt41-902\n4|1|Mia wants to see _ kittens.|some|much|米娅想看几只小猫。|想看几个用some|表达愿望|rt41-903\n4|1|Did you _ a model yesterday?|build|builds|你昨天制作模型了吗？|过去疑问后面动词用原形|昨日经历|rt41-904\n4|1|I came here _ move the lamp.|to|at|我来这里是为了移动台灯。|表示目的用to|探究目的|rt41-905\n4|1|Can you find _ canoe in this photo?|the|these|你能找出照片里的独木舟吗？|特指照片里的景物用the|空间观察|rt41-906\n4|1|My friends _ to be sailors.|want|wants|我的朋友想当水手。|复数主语用want|描述志愿|rt41-907\n4|1|There _ no dumplings in the box.|were|was|盒子里当时没有饺子。|复数物品用were|过去数量|rt41-908\n4|1|Do not forget _ paint a sign.|to|at|别忘了画标牌。|别忘记做用forget to|提醒同伴|rt41-909\n4|1|We will not _ a trip today.|plan|plans|今天我们不会规划旅行。|否定将来用will not|小组计划|rt41-900\n4|1|_ you at the cave yesterday?|Were|Was|昨天你在洞穴吗？|昨天在哪里用were|问过去地点|rt41-901\n4|1|_ left this key on the bus?|Who|Whose|谁把这把钥匙落在车上了？|谁留下物品用who|询问主人|rt41-902\n4|1|Mia wants to see _ seals.|some|much|米娅想看几只海豹。|想看几个用some|表达愿望|rt41-903\n4|1|Did you _ the deck yesterday?|clean|cleans|你昨天打扫甲板了吗？|过去疑问后面动词用原形|昨日经历|rt41-904\n4|1|I came here _ study the moon.|to|at|我来这里是为了研究月球。|表示目的用to|探究目的|rt41-905\n4|1|Can you find _ flag in this photo?|the|these|你能找出照片里的旗帜吗？|特指照片里的景物用the|空间观察|rt41-906\n4|1|My friends _ to be runners.|want|wants|我的朋友想当跑步选手。|复数主语用want|描述志愿|rt41-907\n4|1|There _ no eggs in the box.|were|was|盒子里当时没有鸡蛋。|复数物品用were|过去数量|rt41-908\n4|1|Do not forget _ wash the car.|to|at|别忘了洗车。|别忘记做用forget to|提醒同伴|rt41-909\n4|1|We will not _ a game today.|organize|organizes|今天我们不会组织游戏。|否定将来用will not|小组计划|rt41-900\n4|1|_ you at the beach yesterday?|Were|Was|昨天你在海滩吗？|昨天在哪里用were|问过去地点|rt41-901\n4|1|_ left this bell on the bus?|Who|Whose|谁把这个铃铛落在车上了？|谁留下物品用who|询问主人|rt41-902\n4|1|Mia wants to see _ ducks.|some|much|米娅想看几只鸭子。|想看几个用some|表达愿望|rt41-903\n4|1|Did you _ shells yesterday?|collect|collects|你昨天收集贝壳了吗？|过去疑问后面动词用原形|昨日经历|rt41-904\n4|1|I came here _ trace a shadow.|to|at|我来这里是为了描画影子。|表示目的用to|探究目的|rt41-905\n4|1|Can you find _ ferry in this photo?|the|these|你能找出照片里的渡轮吗？|特指照片里的景物用the|空间观察|rt41-906\n4|1|My friends _ to be photographers.|want|wants|我的朋友想当摄影师。|复数主语用want|描述志愿|rt41-907\n4|1|There _ no potatoes in the box.|were|was|盒子里当时没有土豆。|复数物品用were|过去数量|rt41-908\n4|1|Do not forget _ feed the birds.|to|at|别忘了喂鸟。|别忘记做用forget to|提醒同伴|rt41-909\n4|1|We will not _ the team today.|help|helps|今天我们不会帮助队伍。|否定将来用will not|小组计划|rt41-900\n4|1|_ you at the village yesterday?|Were|Was|昨天你在村庄吗？|昨天在哪里用were|问过去地点|rt41-901\n4|1|_ left this badge on the bus?|Who|Whose|谁把这枚徽章落在车上了？|谁留下物品用who|询问主人|rt41-902\n4|1|Mia wants to see _ foxes.|some|much|米娅想看几只狐狸。|想看几个用some|表达愿望|rt41-903\n4|1|Did you _ the wind yesterday?|check|checks|你昨天查看风向了吗？|过去疑问后面动词用原形|昨日经历|rt41-904\n4|1|I came here _ mark the level.|to|at|我来这里是为了标记水位。|表示目的用to|探究目的|rt41-905\n4|1|Can you find _ harbor in this photo?|the|these|你能找出照片里的港口吗？|特指照片里的景物用the|空间观察|rt41-906\n4|1|My friends _ to be dentists.|want|wants|我的朋友想当牙医。|复数主语用want|描述志愿|rt41-907\n4|1|There _ no pumpkins in the box.|were|was|盒子里当时没有南瓜。|复数物品用were|过去数量|rt41-908\n4|1|Do not forget _ check the list.|to|at|别忘了核对清单。|别忘记做用forget to|提醒同伴|rt41-909\n4|1|We will not _ the light today.|test|tests|今天我们不会测试灯光。|否定将来用will not|小组计划|rt41-900\n4|1|_ you at the cafe yesterday?|Were|Was|昨天你在咖啡馆吗？|昨天在哪里用were|问过去地点|rt41-901\n4|1|_ left this umbrella on the bus?|Who|Whose|谁把这把伞落在车上了？|谁留下物品用who|询问主人|rt41-902\n4|1|Mia wants to see _ parrots.|some|much|米娅想看几只鹦鹉。|想看几个用some|表达愿望|rt41-903\n4|1|Did you _ a sunset yesterday?|paint|paints|你昨天画日落了吗？|过去疑问后面动词用原形|昨日经历|rt41-904\n4|1|I came here _ observe the ice.|to|at|我来这里是为了观察冰块。|表示目的用to|探究目的|rt41-905\n4|1|Can you find _ cliff in this photo?|the|these|你能找出照片里的悬崖吗？|特指照片里的景物用the|空间观察|rt41-906\n4|1|My friends _ to be dancers.|want|wants|我的朋友想当舞者。|复数主语用want|描述志愿|rt41-907\n4|1|There _ no cookies in the box.|were|was|盒子里当时没有饼干。|复数物品用were|过去数量|rt41-908\n4|1|Do not forget _ call the guide.|to|at|别忘了联系向导。|别忘记做用forget to|提醒同伴|rt41-909\n4|1|We will not _ shadows today.|compare|compares|今天我们不会比较影子。|否定将来用will not|小组计划|rt41-900\n4|1|_ you at the tunnel yesterday?|Were|Was|昨天你在隧道吗？|昨天在哪里用were|问过去地点|rt41-901\n4|1|_ left this card on the bus?|Who|Whose|谁把这张卡片落在车上了？|谁留下物品用who|询问主人|rt41-902\n4|1|Mia wants to see _ tigers.|some|much|米娅想看几只老虎。|想看几个用some|表达愿望|rt41-903\n4|1|Did you _ the waves yesterday?|watch|watches|你昨天看海浪了吗？|过去疑问后面动词用原形|昨日经历|rt41-904\n4|1|I came here _ watch the clouds.|to|at|我来这里是为了观察云朵。|表示目的用to|探究目的|rt41-905\n4|1|Can you find _ island in this photo?|the|these|你能找出照片里的岛吗？|特指照片里的景物用the|空间观察|rt41-906\n4|1|My friends _ to be drivers.|want|wants|我的朋友想当司机。|复数主语用want|描述志愿|rt41-907\n4|1|There _ no carrots in the box.|were|was|盒子里当时没有胡萝卜。|复数物品用were|过去数量|rt41-908\n4|1|Do not forget _ lead the group.|to|at|别忘了带队。|别忘记做用forget to|提醒同伴|rt41-909\n4|1|We will not _ a note today.|send|sends|今天我们不会送便条。|否定将来用will not|小组计划|rt41-900\n4|1|_ you at the castle yesterday?|Were|Was|昨天你在城堡吗？|昨天在哪里用were|问过去地点|rt41-901\n4|1|_ left this ruler on the bus?|Who|Whose|谁把这把尺子落在车上了？|谁留下物品用who|询问主人|rt41-902\n4|1|Mia wants to see _ wolves.|some|much|米娅想看几只狼。|想看几个用some|表达愿望|rt41-903\n4|1|Did you _ the tide yesterday?|watch|watches|你昨天观察潮汐了吗？|过去疑问后面动词用原形|昨日经历|rt41-904\n4|1|I came here _ plant a seed.|to|at|我来这里是为了播种。|表示目的用to|探究目的|rt41-905\n4|1|Can you find _ whale in this photo?|the|these|你能找出照片里的鲸吗？|特指照片里的景物用the|空间观察|rt41-906\n4|1|My friends _ to be farmers.|want|wants|我的朋友想当农民。|复数主语用want|描述志愿|rt41-907\n4|1|There _ no melons in the box.|were|was|盒子里当时没有甜瓜。|复数物品用were|过去数量|rt41-908\n4|1|Do not forget _ record the score.|to|at|别忘了记录比分。|别忘记做用forget to|提醒同伴|rt41-909\n4|1|We will not _ a flag today.|design|designs|今天我们不会设计旗帜。|否定将来用will not|小组计划|rt41-900\n4|1|_ you at the library yesterday?|Were|Was|昨天你在图书馆吗？|昨天在哪里用were|问过去地点|rt41-901\n4|1|_ left this pencil on the bus?|Who|Whose|谁把这支铅笔落在车上了？|谁留下物品用who|询问主人|rt41-902\n4|1|Mia wants to see _ lions.|some|much|米娅想看几只狮子。|想看几个用some|表达愿望|rt41-903\n4|1|Did you _ the crabs yesterday?|count|counts|你昨天数螃蟹了吗？|过去疑问后面动词用原形|昨日经历|rt41-904\n4|1|I came here _ check the soil.|to|at|我来这里是为了检查土壤。|表示目的用to|探究目的|rt41-905\n4|1|Can you find _ beach in this photo?|the|these|你能找出照片里的沙滩吗？|特指照片里的景物用the|空间观察|rt41-906\n4|1|My friends _ to be swimmers.|want|wants|我的朋友想当游泳运动员。|复数主语用want|描述志愿|rt41-907\n4|1|There _ no coconuts in the box.|were|was|盒子里当时没有椰子。|复数物品用were|过去数量|rt41-908\n4|1|Do not forget _ organize a game.|to|at|别忘了组织游戏。|别忘记做用forget to|提醒同伴|rt41-909\n4|1|We will not _ rocks today.|compare|compares|今天我们不会比较岩石。|否定将来用will not|小组计划|rt41-900\n4|1|_ you at the bridge yesterday?|Were|Was|昨天你在桥吗？|昨天在哪里用were|问过去地点|rt41-901\n4|1|_ left this whistle on the bus?|Who|Whose|谁把这个哨子落在车上了？|谁留下物品用who|询问主人|rt41-902\n4|1|Mia wants to see _ chicks.|some|much|米娅想看几只小鸡。|想看几个用some|表达愿望|rt41-903\n4|1|Did you _ to birds yesterday?|listen|listens|你昨天听鸟叫了吗？|过去疑问后面动词用原形|昨日经历|rt41-904\n4|1|I came here _ observe the ants.|to|at|我来这里是为了观察蚂蚁。|表示目的用to|探究目的|rt41-905\n4|1|Can you find _ sailboat in this photo?|the|these|你能找出照片里的帆船吗？|特指照片里的景物用the|空间观察|rt41-906\n4|1|My friends _ to be musicians.|want|wants|我的朋友想当音乐家。|复数主语用want|描述志愿|rt41-907\n4|1|There _ no onions in the box.|were|was|盒子里当时没有洋葱。|复数物品用were|过去数量|rt41-908\n4|1|Do not forget _ prepare lunch.|to|at|别忘了准备午餐。|别忘记做用forget to|提醒同伴|rt41-909\n4|1|We will not _ the water today.|heat|heats|今天我们不会给水加热。|否定将来用will not|小组计划|rt41-900\n4|1|_ you at the gate yesterday?|Were|Was|昨天你在大门吗？|昨天在哪里用were|问过去地点|rt41-901\n4|1|_ left this towel on the bus?|Who|Whose|谁把这条毛巾落在车上了？|谁留下物品用who|询问主人|rt41-902\n4|1|Mia wants to see _ camels.|some|much|米娅想看几只骆驼。|想看几个用some|表达愿望|rt41-903\n4|1|Did you _ leaves yesterday?|collect|collects|你昨天收集树叶了吗？|过去疑问后面动词用原形|昨日经历|rt41-904\n4|1|I came here _ record the date.|to|at|我来这里是为了记录日期。|表示目的用to|探究目的|rt41-905\n4|1|Can you find _ pearl in this photo?|the|these|你能找出照片里的珍珠吗？|特指照片里的景物用the|空间观察|rt41-906\n4|1|My friends _ to be singers.|want|wants|我的朋友想当歌手。|复数主语用want|描述志愿|rt41-907\n4|1|There _ no tomatoes in the box.|were|was|盒子里当时没有番茄。|复数物品用were|过去数量|rt41-908\n4|1|Do not forget _ take out the trash.|to|at|别忘了倒垃圾。|别忘记做用forget to|提醒同伴|rt41-909\n4|1|We will not _ the sound today.|record|records|今天我们不会录音。|否定将来用will not|小组计划|rt41-900\n4|1|_ you at the clinic yesterday?|Were|Was|昨天你在诊所吗？|昨天在哪里用were|问过去地点|rt41-901\n4|1|_ left this sticker on the bus?|Who|Whose|谁把这张贴纸落在车上了？|谁留下物品用who|询问主人|rt41-902\n4|1|Mia wants to see _ pandas.|some|much|米娅想看几只熊猫。|想看几个用some|表达愿望|rt41-903\n4|1|Did you _ the bay yesterday?|visit|visits|你昨天游览海湾了吗？|过去疑问后面动词用原形|昨日经历|rt41-904\n4|1|I came here _ compare rocks.|to|at|我来这里是为了比较岩石。|表示目的用to|探究目的|rt41-905\n4|1|Can you find _ raft in this photo?|the|these|你能找出照片里的木筏吗？|特指照片里的景物用the|空间观察|rt41-906\n4|1|My friends _ to be pianists.|want|wants|我的朋友想当钢琴家。|复数主语用want|描述志愿|rt41-907\n4|1|There _ no sandwiches in the box.|were|was|盒子里当时没有三明治。|复数物品用were|过去数量|rt41-908\n4|1|Do not forget _ clean the kitchen.|to|at|别忘了打扫厨房。|别忘记做用forget to|提醒同伴|rt41-909\n4|1|We will not _ rain today.|measure|measures|今天我们不会测量雨量。|否定将来用will not|小组计划|rt41-900\n4|1|_ you at the museum yesterday?|Were|Was|昨天你在博物馆吗？|昨天在哪里用were|问过去地点|rt41-901\n4|1|_ left this map on the bus?|Who|Whose|谁把这张地图落在车上了？|谁留下物品用who|询问主人|rt41-902\n4|1|Mia wants to see _ dogs.|some|much|米娅想看几只狗。|想看几个用some|表达愿望|rt41-903\n4|1|Did you _ the tail yesterday?|measure|measures|你昨天测量尾巴了吗？|过去疑问后面动词用原形|昨日经历|rt41-904\n4|1|I came here _ compare shadows.|to|at|我来这里是为了比较影子。|表示目的用to|探究目的|rt41-905\n4|1|Can you find _ net in this photo?|the|these|你能找出照片里的渔网吗？|特指照片里的景物用the|空间观察|rt41-906\n4|1|My friends _ to be reporters.|want|wants|我的朋友想当记者。|复数主语用want|描述志愿|rt41-907\n4|1|There _ no strawberries in the box.|were|was|盒子里当时没有草莓。|复数物品用were|过去数量|rt41-908\n4|1|Do not forget _ set the table.|to|at|别忘了摆餐具。|别忘记做用forget to|提醒同伴|rt41-909\n4|1|We will not _ the level today.|mark|marks|今天我们不会标记水位。|否定将来用will not|小组计划|rt41-900\n4|1|_ you at the park yesterday?|Were|Was|昨天你在公园吗？|昨天在哪里用were|问过去地点|rt41-901\n4|1|_ left this scarf on the bus?|Who|Whose|谁把这条围巾落在车上了？|谁留下物品用who|询问主人|rt41-902\n4|1|Mia wants to see _ otters.|some|much|米娅想看几只水獭。|想看几个用some|表达愿望|rt41-903\n4|1|Did you _ the chart yesterday?|copy|copies|你昨天抄录图表了吗？|过去疑问后面动词用原形|昨日经历|rt41-904\n4|1|I came here _ test the water.|to|at|我来这里是为了检测水质。|表示目的用to|探究目的|rt41-905\n4|1|Can you find _ cave in this photo?|the|these|你能找出照片里的洞穴吗？|特指照片里的景物用the|空间观察|rt41-906\n4|1|My friends _ to be firefighters.|want|wants|我的朋友想当消防员。|复数主语用want|描述志愿|rt41-907\n4|1|There _ no mushrooms in the box.|were|was|盒子里当时没有蘑菇。|复数物品用were|过去数量|rt41-908\n4|1|Do not forget _ borrow a book.|to|at|别忘了借书。|别忘记做用forget to|提醒同伴|rt41-909\n4|1|We will not _ the seeds today.|count|counts|今天我们不会数种子。|否定将来用will not|小组计划|rt41-900\n4|1|_ you at the pool yesterday?|Were|Was|昨天你在水池吗？|昨天在哪里用were|问过去地点|rt41-901\n4|1|_ left this box on the bus?|Who|Whose|谁把这个盒子落在车上了？|谁留下物品用who|询问主人|rt41-902\n4|1|Mia wants to see _ birds.|some|much|米娅想看几只鸟。|想看几个用some|表达愿望|rt41-903\n4|1|Did you _ a wave yesterday?|draw|draws|你昨天画海浪了吗？|过去疑问后面动词用原形|昨日经历|rt41-904\n4|1|I came here _ compare leaves.|to|at|我来这里是为了比较叶子。|表示目的用to|探究目的|rt41-905\n4|1|Can you find _ reef in this photo?|the|these|你能找出照片里的礁石吗？|特指照片里的景物用the|空间观察|rt41-906\n4|1|My friends _ to be astronauts.|want|wants|我的朋友想当宇航员。|复数主语用want|描述志愿|rt41-907\n4|1|There _ no mangoes in the box.|were|was|盒子里当时没有芒果。|复数物品用were|过去数量|rt41-908\n4|1|Do not forget _ plan a trip.|to|at|别忘了规划旅行。|别忘记做用forget to|提醒同伴|rt41-909\n4|1|We will not _ the lamp today.|move|moves|今天我们不会移动台灯。|否定将来用will not|小组计划|rt41-900\n4|1|_ you at the classroom yesterday?|Were|Was|昨天你在教室吗？|昨天在哪里用were|问过去地点|rt41-901\n4|1|_ left this notebook on the bus?|Who|Whose|谁把这本笔记本落在车上了？|谁留下物品用who|询问主人|rt41-902\n4|1|Mia wants to see _ snakes.|some|much|米娅想看几只蛇。|想看几个用some|表达愿望|rt41-903\n4|1|Did you _ a leaf yesterday?|measure|measures|你昨天测量叶子了吗？|过去疑问后面动词用原形|昨日经历|rt41-904\n4|1|I came here _ test a magnet.|to|at|我来这里是为了测试磁铁。|表示目的用to|探究目的|rt41-905\n4|1|Can you find _ bay in this photo?|the|these|你能找出照片里的海湾吗？|特指照片里的景物用the|空间观察|rt41-906\n4|1|My friends _ to be inventors.|want|wants|我的朋友想当发明家。|复数主语用want|描述志愿|rt41-907\n4|1|There _ no grapes in the box.|were|was|盒子里当时没有葡萄。|复数物品用were|过去数量|rt41-908\n4|1|Do not forget _ print the map.|to|at|别忘了打印地图。|别忘记做用forget to|提醒同伴|rt41-909\n4|1|We will not _ the game today.|start|starts|今天我们不会开始游戏。|否定将来用will not|小组计划|rt41-900\n4|1|_ you at the pier yesterday?|Were|Was|昨天你在栈桥吗？|昨天在哪里用were|问过去地点|rt41-901\n4|1|_ left this camera on the bus?|Who|Whose|谁把这台相机落在车上了？|谁留下物品用who|询问主人|rt41-902\n4|1|Mia wants to see _ geese.|some|much|米娅想看几只鹅。|想看几个用some|表达愿望|rt41-903\n4|1|Did you _ the boats yesterday?|count|counts|你昨天数小船了吗？|过去疑问后面动词用原形|昨日经历|rt41-904\n4|1|I came here _ check the scale.|to|at|我来这里是为了检查秤。|表示目的用to|探究目的|rt41-905\n4|1|Can you find _ seagull in this photo?|the|these|你能找出照片里的海鸥吗？|特指照片里的景物用the|空间观察|rt41-906\n4|1|My friends _ to be pilots.|want|wants|我的朋友想当飞行员。|复数主语用want|描述志愿|rt41-907\n4|1|There _ no cakes in the box.|were|was|盒子里当时没有蛋糕。|复数物品用were|过去数量|rt41-908\n4|1|Do not forget _ collect the keys.|to|at|别忘了收集钥匙。|别忘记做用forget to|提醒同伴|rt41-909\n4|1|We will not _ the scale today.|check|checks|今天我们不会检查秤。|否定将来用will not|小组计划|rt41-900\n4|1|_ you at the aquarium yesterday?|Were|Was|昨天你在水族馆吗？|昨天在哪里用were|问过去地点|rt41-901\n4|1|_ left this mask on the bus?|Who|Whose|谁把这个面具落在车上了？|谁留下物品用who|询问主人|rt41-902\n4|1|Mia wants to see _ kangaroos.|some|much|米娅想看几只袋鼠。|想看几个用some|表达愿望|rt41-903\n4|1|Did you _ the stars yesterday?|study|studies|你昨天研究星星了吗？|过去疑问后面动词用原形|昨日经历|rt41-904\n4|1|I came here _ measure the fish.|to|at|我来这里是为了测量鱼身。|表示目的用to|探究目的|rt41-905\n4|1|Can you find _ seal in this photo?|the|these|你能找出照片里的海豹吗？|特指照片里的景物用the|空间观察|rt41-906\n4|1|My friends _ to be coaches.|want|wants|我的朋友想当教练。|复数主语用want|描述志愿|rt41-907\n4|1|There _ no lemons in the box.|were|was|盒子里当时没有柠檬。|复数物品用were|过去数量|rt41-908\n4|1|Do not forget _ fold the clothes.|to|at|别忘了叠衣服。|别忘记做用forget to|提醒同伴|rt41-909\n4|1|We will not _ a seed today.|plant|plants|今天我们不会播种。|否定将来用will not|小组计划|rt41-900\n4|1|_ you at the school yesterday?|Were|Was|昨天你在学校吗？|昨天在哪里用were|问过去地点|rt41-901\n4|1|_ left this crayon on the bus?|Who|Whose|谁把这支蜡笔落在车上了？|谁留下物品用who|询问主人|rt41-902\n4|1|Mia wants to see _ goats.|some|much|米娅想看几只山羊。|想看几个用some|表达愿望|rt41-903\n4|1|Did you _ the radio yesterday?|test|tests|你昨天测试电台了吗？|过去疑问后面动词用原形|昨日经历|rt41-904\n4|1|I came here _ test the wheel.|to|at|我来这里是为了测试车轮。|表示目的用to|探究目的|rt41-905\n4|1|Can you find _ dock in this photo?|the|these|你能找出照片里的码头吗？|特指照片里的景物用the|空间观察|rt41-906\n4|1|My friends _ to be teachers.|want|wants|我的朋友想当老师。|复数主语用want|描述志愿|rt41-907\n4|1|There _ no oranges in the box.|were|was|盒子里当时没有橙子。|复数物品用were|过去数量|rt41-908\n4|1|Do not forget _ sweep the floor.|to|at|别忘了扫地。|别忘记做用forget to|提醒同伴|rt41-909\n4|1|We will not _ the idea today.|test|tests|今天我们不会检验想法。|否定将来用will not|小组计划|rt41-900\n4|1|_ you at the market yesterday?|Were|Was|昨天你在市场吗？|昨天在哪里用were|问过去地点|rt41-901\n4|1|_ left this pen on the bus?|Who|Whose|谁把这支钢笔落在车上了？|谁留下物品用who|询问主人|rt41-902\n4|1|Mia wants to see _ zebras.|some|much|米娅想看几只斑马。|想看几个用some|表达愿望|rt41-903\n4|1|Did you _ the box yesterday?|carry|carries|你昨天搬箱子了吗？|过去疑问后面动词用原形|昨日经历|rt41-904\n4|1|I came here _ weigh the box.|to|at|我来这里是为了给箱子称重。|表示目的用to|探究目的|rt41-905\n4|1|Can you find _ submarine in this photo?|the|these|你能找出照片里的潜艇吗？|特指照片里的景物用the|空间观察|rt41-906\n4|1|My friends _ to be designers.|want|wants|我的朋友想当设计师。|复数主语用want|描述志愿|rt41-907\n4|1|There _ no cherries in the box.|were|was|盒子里当时没有樱桃。|复数物品用were|过去数量|rt41-908\n4|1|Do not forget _ pass the ball.|to|at|别忘了传球。|别忘记做用forget to|提醒同伴|rt41-909\n4|1|We will not _ a sign today.|paint|paints|今天我们不会画标牌。|否定将来用will not|小组计划|rt41-900\n4|1|_ you at the zoo yesterday?|Were|Was|昨天你在动物园吗？|昨天在哪里用were|问过去地点|rt41-901\n4|2|It is _ turn to visit the pier.|their|them|轮到他们参观栈桥了。|轮到他们用their|实地记录|rt42-900\n4|2|Ask me before _ the scale.|checking|checks|检查秤之前先问我。|在行动前用before加动名词|实验步骤|rt42-901\n4|2|_ you pass the pier last night?|Did|Do|昨晚你经过栈桥了吗？|过去提问用did|路线回忆|rt42-902\n4|2|_ harbor is closest to us?|Which|Who|哪座港口离我们最近？|谈论一个景物用which|识别图像|rt42-903\n4|2|We stopped _ I lost my towel.|because|of|我们停下只因我丢了毛巾。|因为后面跟完整的原因|说明缘由|rt42-904\n4|2|It was _ job to pack the bags.|his|he|打包行李曾是他的任务。|他的任务用his|分配任务|rt42-905\n4|2|There are _ ducks here than there.|more|much|这里的鸭子比那里多。|比较数量用more|动物特征|rt42-906\n4|2|_ you always a vet?|Were|Was|你一直是兽医吗？|询问对方是否曾经用were|职业采访|rt42-907\n4|2|Please bring three _ for us.|strawberries|strawberry|请给我们带三颗草莓。|请带来三个用复数|请求数量|rt42-908\n4|2|Everyone should _ a flag.|design|designs|每个人都应该设计旗帜。|提建议用should加原形|行动建议|rt42-909\n4|2|It is _ turn to watch the tide.|their|them|轮到他们观察潮汐了。|轮到他们用their|实地记录|rt42-900\n4|2|Ask me before _ the rocks.|sorting|sorts|给岩石分类之前先问我。|在行动前用before加动名词|实验步骤|rt42-901\n4|2|_ you pass the tower last night?|Did|Do|昨晚你经过塔了吗？|过去提问用did|路线回忆|rt42-902\n4|2|_ buoy is closest to us?|Which|Who|哪个浮标离我们最近？|谈论一个景物用which|识别图像|rt42-903\n4|2|We stopped _ I lost my ribbon.|because|of|我们停下只因我丢了丝带。|因为后面跟完整的原因|说明缘由|rt42-904\n4|2|It was _ job to pass the ball.|his|he|传球曾是他的任务。|他的任务用his|分配任务|rt42-905\n4|2|There are _ snakes here than there.|more|much|这里的蛇比那里多。|比较数量用more|动物特征|rt42-906\n4|2|_ you always a pilot?|Were|Was|你一直是飞行员吗？|询问对方是否曾经用were|职业采访|rt42-907\n4|2|Everyone should _ up litter.|pick|picks|每个人都应该捡垃圾。|提建议用should加原形|行动建议|rt42-909\n4|2|It is _ turn to carry the box.|their|them|轮到他们搬箱子了。|轮到他们用their|实地记录|rt42-900\n4|2|Ask me before _ the clouds.|watching|watches|观察云朵之前先问我。|在行动前用before加动名词|实验步骤|rt42-901\n4|2|_ you pass the castle last night?|Did|Do|昨晚你经过城堡了吗？|过去提问用did|路线回忆|rt42-902\n4|2|_ shell is closest to us?|Which|Who|哪枚贝壳离我们最近？|谈论一个景物用which|识别图像|rt42-903\n4|2|We stopped _ I lost my key.|because|of|我们停下只因我丢了钥匙。|因为后面跟完整的原因|说明缘由|rt42-904\n4|2|It was _ job to start the game.|his|he|开始游戏曾是他的任务。|他的任务用his|分配任务|rt42-905\n4|2|There are _ geese here than there.|more|much|这里的鹅比那里多。|比较数量用more|动物特征|rt42-906\n4|2|_ you always a writer?|Were|Was|你一直是作家吗？|询问对方是否曾经用were|职业采访|rt42-907\n4|2|Everyone should _ the trash.|sort|sorts|每个人都应该分类垃圾。|提建议用should加原形|行动建议|rt42-909\n4|2|It is _ turn to listen to birds.|their|them|轮到他们听鸟叫了。|轮到他们用their|实地记录|rt42-900\n4|2|Ask me before _ a seed.|planting|plants|播种之前先问我。|在行动前用before加动名词|实验步骤|rt42-901\n4|2|_ you pass the garden last night?|Did|Do|昨晚你经过花园了吗？|过去提问用did|路线回忆|rt42-902\n4|2|_ wave is closest to us?|Which|Who|哪道海浪离我们最近？|谈论一个景物用which|识别图像|rt42-903\n4|2|We stopped _ I lost my camera.|because|of|我们停下只因我丢了相机。|因为后面跟完整的原因|说明缘由|rt42-904\n4|2|It was _ job to finish the job.|his|he|完成任务曾是他的任务。|他的任务用his|分配任务|rt42-905\n4|2|There are _ elephants here than there.|more|much|这里的大象比那里多。|比较数量用more|动物特征|rt42-906\n4|2|_ you always a player?|Were|Was|你一直是选手吗？|询问对方是否曾经用were|职业采访|rt42-907\n4|2|Everyone should _ bottles.|recycle|recycles|每个人都应该回收瓶子。|提建议用should加原形|行动建议|rt42-909\n4|2|It is _ turn to study the stars.|their|them|轮到他们研究星星了。|轮到他们用their|实地记录|rt42-900\n4|2|Ask me before _ the idea.|testing|tests|检验想法之前先问我。|在行动前用before加动名词|实验步骤|rt42-901\n4|2|_ you pass the park last night?|Did|Do|昨晚你经过公园了吗？|过去提问用did|路线回忆|rt42-902\n4|2|_ submarine is closest to us?|Which|Who|哪艘潜艇离我们最近？|谈论一个景物用which|识别图像|rt42-903\n4|2|We stopped _ I lost my coat.|because|of|我们停下只因我丢了外套。|因为后面跟完整的原因|说明缘由|rt42-904\n4|2|It was _ job to organize a game.|his|he|组织游戏曾是他的任务。|他的任务用his|分配任务|rt42-905\n4|2|There are _ chicks here than there.|more|much|这里的小鸡比那里多。|比较数量用more|动物特征|rt42-906\n4|2|_ you always a nurse?|Were|Was|你一直是护士吗？|询问对方是否曾经用were|职业采访|rt42-907\n4|2|Everyone should _ the time.|check|checks|每个人都应该核对时间。|提建议用should加原形|行动建议|rt42-909\n4|2|It is _ turn to count the crabs.|their|them|轮到他们数螃蟹了。|轮到他们用their|实地记录|rt42-900\n4|2|Ask me before _ the water.|heating|heats|给水加热之前先问我。|在行动前用before加动名词|实验步骤|rt42-901\n4|2|_ you pass the hotel last night?|Did|Do|昨晚你经过酒店了吗？|过去提问用did|路线回忆|rt42-902\n4|2|_ starfish is closest to us?|Which|Who|哪只海星离我们最近？|谈论一个景物用which|识别图像|rt42-903\n4|2|We stopped _ I lost my postcard.|because|of|我们停下只因我丢了明信片。|因为后面跟完整的原因|说明缘由|rt42-904\n4|2|It was _ job to prepare lunch.|his|he|准备午餐曾是他的任务。|他的任务用his|分配任务|rt42-905\n4|2|There are _ puppies here than there.|more|much|这里的小狗比那里多。|比较数量用more|动物特征|rt42-906\n4|2|_ you always a designer?|Were|Was|你一直是设计师吗？|询问对方是否曾经用were|职业采访|rt42-907\n4|2|Everyone should _ the flag.|carry|carries|每个人都应该举旗子。|提建议用should加原形|行动建议|rt42-909\n4|2|It is _ turn to check the rope.|their|them|轮到他们检查绳子了。|轮到他们用their|实地记录|rt42-900\n4|2|Ask me before _ the lamp.|moving|moves|移动台灯之前先问我。|在行动前用before加动名词|实验步骤|rt42-901\n4|2|_ you pass the classroom last night?|Did|Do|昨晚你经过教室了吗？|过去提问用did|路线回忆|rt42-902\n4|2|_ cliff is closest to us?|Which|Who|哪处悬崖离我们最近？|谈论一个景物用which|识别图像|rt42-903\n4|2|We stopped _ I lost my bottle.|because|of|我们停下只因我丢了瓶子。|因为后面跟完整的原因|说明缘由|rt42-904\n4|2|It was _ job to share a story.|his|he|分享故事曾是他的任务。|他的任务用his|分配任务|rt42-905\n4|2|There are _ pandas here than there.|more|much|这里的熊猫比那里多。|比较数量用more|动物特征|rt42-906\n4|2|_ you always a coach?|Were|Was|你一直是教练吗？|询问对方是否曾经用were|职业采访|rt42-907\n4|2|Everyone should _ water.|save|saves|每个人都应该节约用水。|提建议用should加原形|行动建议|rt42-909\n4|2|It is _ turn to collect shells.|their|them|轮到他们收集贝壳了。|轮到他们用their|实地记录|rt42-900\n4|2|Ask me before _ the ants.|observing|observes|观察蚂蚁之前先问我。|在行动前用before加动名词|实验步骤|rt42-901\n4|2|_ you pass the beach last night?|Did|Do|昨晚你经过海滩了吗？|过去提问用did|路线回忆|rt42-902\n4|2|_ dock is closest to us?|Which|Who|哪座码头离我们最近？|谈论一个景物用which|识别图像|rt42-903\n4|2|We stopped _ I lost my stamp.|because|of|我们停下只因我丢了邮票。|因为后面跟完整的原因|说明缘由|rt42-904\n4|2|It was _ job to return the books.|his|he|还书曾是他的任务。|他的任务用his|分配任务|rt42-905\n4|2|There are _ hens here than there.|more|much|这里的母鸡比那里多。|比较数量用more|动物特征|rt42-906\n4|2|_ you always a firefighter?|Were|Was|你一直是消防员吗？|询问对方是否曾经用were|职业采访|rt42-907\n4|2|Everyone should _ a sign.|paint|paints|每个人都应该画标牌。|提建议用should加原形|行动建议|rt42-909\n4|2|It is _ turn to test the radio.|their|them|轮到他们测试电台了。|轮到他们用their|实地记录|rt42-900\n4|2|Ask me before _ a cell.|drawing|draws|画细胞之前先问我。|在行动前用before加动名词|实验步骤|rt42-901\n4|2|_ you pass the harbor last night?|Did|Do|昨晚你经过港口了吗？|过去提问用did|路线回忆|rt42-902\n4|2|_ sail is closest to us?|Which|Who|哪张船帆离我们最近？|谈论一个景物用which|识别图像|rt42-903\n4|2|We stopped _ I lost my ring.|because|of|我们停下只因我丢了戒指。|因为后面跟完整的原因|说明缘由|rt42-904\n4|2|It was _ job to test the light.|his|he|测试灯光曾是他的任务。|他的任务用his|分配任务|rt42-905\n4|2|There are _ hamsters here than there.|more|much|这里的仓鼠比那里多。|比较数量用more|动物特征|rt42-906\n4|2|_ you always a guide?|Were|Was|你一直是导游吗？|询问对方是否曾经用were|职业采访|rt42-907\n4|2|Everyone should _ for trees.|care|cares|每个人都应该养护树木。|提建议用should加原形|行动建议|rt42-909\n4|2|It is _ turn to count the boats.|their|them|轮到他们数小船了。|轮到他们用their|实地记录|rt42-900\n4|2|Ask me before _ the soil.|checking|checks|检查土壤之前先问我。|在行动前用before加动名词|实验步骤|rt42-901\n4|2|_ you pass the playground last night?|Did|Do|昨晚你经过操场了吗？|过去提问用did|路线回忆|rt42-902\n4|2|_ canoe is closest to us?|Which|Who|哪艘独木舟离我们最近？|谈论一个景物用which|识别图像|rt42-903\n4|2|We stopped _ I lost my rope.|because|of|我们停下只因我丢了绳子。|因为后面跟完整的原因|说明缘由|rt42-904\n4|2|It was _ job to tidy the desks.|his|he|整理桌子曾是他的任务。|他的任务用his|分配任务|rt42-905\n4|2|There are _ wolves here than there.|more|much|这里的狼比那里多。|比较数量用more|动物特征|rt42-906\n4|2|_ you always a dentist?|Were|Was|你一直是牙医吗？|询问对方是否曾经用were|职业采访|rt42-907\n4|2|Everyone should _ rainwater.|collect|collects|每个人都应该收集雨水。|提建议用should加原形|行动建议|rt42-909\n4|2|It is _ turn to record the time.|their|them|轮到他们记录时间了。|轮到他们用their|实地记录|rt42-900\n4|2|Ask me before _ the chart.|coloring|colors|给图表上色之前先问我。|在行动前用before加动名词|实验步骤|rt42-901\n4|2|_ you pass the bakery last night?|Did|Do|昨晚你经过面包店了吗？|过去提问用did|路线回忆|rt42-902\n4|2|_ flag is closest to us?|Which|Who|哪面旗帜离我们最近？|谈论一个景物用which|识别图像|rt42-903\n4|2|We stopped _ I lost my whistle.|because|of|我们停下只因我丢了哨子。|因为后面跟完整的原因|说明缘由|rt42-904\n4|2|It was _ job to wash the cups.|his|he|洗杯子曾是他的任务。|他的任务用his|分配任务|rt42-905\n4|2|There are _ frogs here than there.|more|much|这里的青蛙比那里多。|比较数量用more|动物特征|rt42-906\n4|2|_ you always a pianist?|Were|Was|你一直是钢琴家吗？|询问对方是否曾经用were|职业采访|rt42-907\n4|2|Everyone should _ the ball.|pass|passes|每个人都应该传球。|提建议用should加原形|行动建议|rt42-909\n4|2|It is _ turn to study a shell.|their|them|轮到他们研究贝壳了。|轮到他们用their|实地记录|rt42-900\n4|2|Ask me before _ the moon.|studying|studies|研究月球之前先问我。|在行动前用before加动名词|实验步骤|rt42-901\n4|2|_ you pass the aquarium last night?|Did|Do|昨晚你经过水族馆了吗？|过去提问用did|路线回忆|rt42-902\n4|2|_ raft is closest to us?|Which|Who|哪只木筏离我们最近？|谈论一个景物用which|识别图像|rt42-903\n4|2|We stopped _ I lost my glove.|because|of|我们停下只因我丢了手套。|因为后面跟完整的原因|说明缘由|rt42-904\n4|2|It was _ job to borrow a book.|his|he|借书曾是他的任务。|他的任务用his|分配任务|rt42-905\n4|2|There are _ dogs here than there.|more|much|这里的狗比那里多。|比较数量用more|动物特征|rt42-906\n4|2|_ you always a runner?|Were|Was|你一直是跑步选手吗？|询问对方是否曾经用were|职业采访|rt42-907\n4|2|Everyone should _ birds.|watch|watches|每个人都应该观察鸟类。|提建议用should加原形|行动建议|rt42-909\n4|2|It is _ turn to follow the path.|their|them|轮到他们沿小路走了。|轮到他们用their|实地记录|rt42-900\n4|2|Ask me before _ the fish.|measuring|measures|测量鱼身之前先问我。|在行动前用before加动名词|实验步骤|rt42-901\n4|2|_ you pass the library last night?|Did|Do|昨晚你经过图书馆了吗？|过去提问用did|路线回忆|rt42-902\n4|2|_ dolphin is closest to us?|Which|Who|哪只海豚离我们最近？|谈论一个景物用which|识别图像|rt42-903\n4|2|We stopped _ I lost my gift.|because|of|我们停下只因我丢了礼物。|因为后面跟完整的原因|说明缘由|rt42-904\n4|2|It was _ job to count the votes.|his|he|计票曾是他的任务。|他的任务用his|分配任务|rt42-905\n4|2|There are _ seals here than there.|more|much|这里的海豹比那里多。|比较数量用more|动物特征|rt42-906\n4|2|_ you always an engineer?|Were|Was|你一直是工程师吗？|询问对方是否曾经用were|职业采访|rt42-907\n4|2|Everyone should _ the light.|test|tests|每个人都应该测试灯光。|提建议用should加原形|行动建议|rt42-909\n4|2|It is _ turn to check the map.|their|them|轮到他们核对地图了。|轮到他们用their|实地记录|rt42-900\n4|2|Ask me before _ a shadow.|tracing|traces|描画影子之前先问我。|在行动前用before加动名词|实验步骤|rt42-901\n4|2|_ you pass the lighthouse last night?|Did|Do|昨晚你经过灯塔了吗？|过去提问用did|路线回忆|rt42-902\n4|2|_ anchor is closest to us?|Which|Who|哪个船锚离我们最近？|谈论一个景物用which|识别图像|rt42-903\n4|2|We stopped _ I lost my badge.|because|of|我们停下只因我丢了徽章。|因为后面跟完整的原因|说明缘由|rt42-904\n4|2|It was _ job to send a note.|his|he|送便条曾是他的任务。|他的任务用his|分配任务|rt42-905\n4|2|There are _ rabbits here than there.|more|much|这里的兔子比那里多。|比较数量用more|动物特征|rt42-906\n4|2|_ you always a musician?|Were|Was|你一直是音乐家吗？|询问对方是否曾经用were|职业采访|rt42-907\n4|2|Everyone should _ the votes.|count|counts|每个人都应该计票。|提建议用should加原形|行动建议|rt42-909\n4|2|It is _ turn to copy the chart.|their|them|轮到他们抄录图表了。|轮到他们用their|实地记录|rt42-900\n4|2|Ask me before _ shadows.|comparing|compares|比较影子之前先问我。|在行动前用before加动名词|实验步骤|rt42-901\n4|2|_ you pass the village last night?|Did|Do|昨晚你经过村庄了吗？|过去提问用did|路线回忆|rt42-902\n4|2|_ bay is closest to us?|Which|Who|哪处海湾离我们最近？|谈论一个景物用which|识别图像|rt42-903\n4|2|We stopped _ I lost my basket.|because|of|我们停下只因我丢了篮子。|因为后面跟完整的原因|说明缘由|rt42-904\n4|2|It was _ job to check the time.|his|he|核对时间曾是他的任务。|他的任务用his|分配任务|rt42-905\n4|2|There are _ otters here than there.|more|much|这里的水獭比那里多。|比较数量用more|动物特征|rt42-906\n4|2|_ you always an actor?|Were|Was|你一直是演员吗？|询问对方是否曾经用were|职业采访|rt42-907\n4|2|Everyone should _ the bags.|pack|packs|每个人都应该打包行李。|提建议用should加原形|行动建议|rt42-909\n4|2|It is _ turn to build a model.|their|them|轮到他们制作模型了。|轮到他们用their|实地记录|rt42-900\n4|2|Ask me before _ petals.|counting|counts|数花瓣之前先问我。|在行动前用before加动名词|实验步骤|rt42-901\n4|2|_ you pass the school last night?|Did|Do|昨晚你经过学校了吗？|过去提问用did|路线回忆|rt42-902\n4|2|_ beach is closest to us?|Which|Who|哪片沙滩离我们最近？|谈论一个景物用which|识别图像|rt42-903\n4|2|We stopped _ I lost my watch.|because|of|我们停下只因我丢了手表。|因为后面跟完整的原因|说明缘由|rt42-904\n4|2|It was _ job to open the gate.|his|he|打开大门曾是他的任务。|他的任务用his|分配任务|rt42-905\n4|2|There are _ penguins here than there.|more|much|这里的企鹅比那里多。|比较数量用more|动物特征|rt42-906\n4|2|_ you always a dancer?|Were|Was|你一直是舞者吗？|询问对方是否曾经用were|职业采访|rt42-907\n4|2|Everyone should _ less paper.|use|uses|每个人都应该少用纸。|提建议用should加原形|行动建议|rt42-909\n4|2|It is _ turn to name the boat.|their|them|轮到他们给船取名了。|轮到他们用their|实地记录|rt42-900\n4|2|Ask me before _ the box.|weighing|weighs|给箱子称重之前先问我。|在行动前用before加动名词|实验步骤|rt42-901\n4|2|_ you pass the bridge last night?|Did|Do|昨晚你经过桥了吗？|过去提问用did|路线回忆|rt42-902\n4|2|_ island is closest to us?|Which|Who|哪座岛离我们最近？|谈论一个景物用which|识别图像|rt42-903\n4|2|We stopped _ I lost my fork.|because|of|我们停下只因我丢了叉子。|因为后面跟完整的原因|说明缘由|rt42-904\n4|2|It was _ job to welcome the team.|his|he|迎接队伍曾是他的任务。|他的任务用his|分配任务|rt42-905\n4|2|There are _ giraffes here than there.|more|much|这里的长颈鹿比那里多。|比较数量用more|动物特征|rt42-906\n4|2|_ you always an inventor?|Were|Was|你一直是发明家吗？|询问对方是否曾经用were|职业采访|rt42-907\n4|2|Everyone should _ insects.|study|studies|每个人都应该研究昆虫。|提建议用should加原形|行动建议|rt42-909\n4|2|It is _ turn to collect leaves.|their|them|轮到他们收集树叶了。|轮到他们用their|实地记录|rt42-900\n4|2|Ask me before _ the sky.|studying|studies|研究天空之前先问我。|在行动前用before加动名词|实验步骤|rt42-901\n4|2|_ you pass the gate last night?|Did|Do|昨晚你经过大门了吗？|过去提问用did|路线回忆|rt42-902\n4|2|_ cave is closest to us?|Which|Who|哪个洞穴离我们最近？|谈论一个景物用which|识别图像|rt42-903\n4|2|We stopped _ I lost my notebook.|because|of|我们停下只因我丢了笔记本。|因为后面跟完整的原因|说明缘由|rt42-904\n4|2|It was _ job to plan a trip.|his|he|规划旅行曾是他的任务。|他的任务用his|分配任务|rt42-905\n4|2|There are _ cats here than there.|more|much|这里的猫比那里多。|比较数量用more|动物特征|rt42-906\n4|2|_ you always an artist?|Were|Was|你一直是画家吗？|询问对方是否曾经用were|职业采访|rt42-907\n4|2|Everyone should _ flowers.|grow|grows|每个人都应该种花。|提建议用should加原形|行动建议|rt42-909\n4|2|It is _ turn to draw a whale.|their|them|轮到他们画鲸鱼了。|轮到他们用their|实地记录|rt42-900\n4|2|Ask me before _ rocks.|comparing|compares|比较岩石之前先问我。|在行动前用before加动名词|实验步骤|rt42-901\n4|2|_ you pass the pool last night?|Did|Do|昨晚你经过水池了吗？|过去提问用did|路线回忆|rt42-902\n4|2|_ crab is closest to us?|Which|Who|哪只螃蟹离我们最近？|谈论一个景物用which|识别图像|rt42-903\n4|2|We stopped _ I lost my plate.|because|of|我们停下只因我丢了盘子。|因为后面跟完整的原因|说明缘由|rt42-904\n4|2|It was _ job to collect the keys.|his|he|收集钥匙曾是他的任务。|他的任务用his|分配任务|rt42-905\n4|2|There are _ goats here than there.|more|much|这里的山羊比那里多。|比较数量用more|动物特征|rt42-906\n4|2|_ you always a reporter?|Were|Was|你一直是记者吗？|询问对方是否曾经用were|职业采访|rt42-907\n4|2|Everyone should _ books.|share|shares|每个人都应该分享书籍。|提建议用should加原形|行动建议|rt42-909\n4|2|It is _ turn to visit the bay.|their|them|轮到他们游览海湾了。|轮到他们用their|实地记录|rt42-900\n4|2|Ask me before _ the date.|recording|records|记录日期之前先问我。|在行动前用before加动名词|实验步骤|rt42-901\n4|2|_ you pass the cave last night?|Did|Do|昨晚你经过洞穴了吗？|过去提问用did|路线回忆|rt42-902\n4|2|_ lighthouse is closest to us?|Which|Who|哪座灯塔离我们最近？|谈论一个景物用which|识别图像|rt42-903\n4|2|We stopped _ I lost my mask.|because|of|我们停下只因我丢了面具。|因为后面跟完整的原因|说明缘由|rt42-904\n4|2|It was _ job to lead the group.|his|he|带队曾是他的任务。|他的任务用his|分配任务|rt42-905\n4|2|There are _ cows here than there.|more|much|这里的奶牛比那里多。|比较数量用more|动物特征|rt42-906\n4|2|_ you always a doctor?|Were|Was|你一直是医生吗？|询问对方是否曾经用were|职业采访|rt42-907\n4|2|Everyone should _ a book.|borrow|borrows|每个人都应该借书。|提建议用should加原形|行动建议|rt42-909\n4|2|It is _ turn to paint the boat.|their|them|轮到他们给船上色了。|轮到他们用their|实地记录|rt42-900\n4|2|Ask me before _ a flower.|sketching|sketches|画花的草图之前先问我。|在行动前用before加动名词|实验步骤|rt42-901\n4|2|_ you pass the cafe last night?|Did|Do|昨晚你经过咖啡馆了吗？|过去提问用did|路线回忆|rt42-902\n4|2|_ seal is closest to us?|Which|Who|哪只海豹离我们最近？|谈论一个景物用which|识别图像|rt42-903\n4|2|We stopped _ I lost my coin.|because|of|我们停下只因我丢了硬币。|因为后面跟完整的原因|说明缘由|rt42-904\n4|2|It was _ job to clean the room.|his|he|打扫房间曾是他的任务。|他的任务用his|分配任务|rt42-905\n4|2|There are _ kangaroos here than there.|more|much|这里的袋鼠比那里多。|比较数量用more|动物特征|rt42-906\n4|2|_ you always a swimmer?|Were|Was|你一直是游泳运动员吗？|询问对方是否曾经用were|职业采访|rt42-907\n4|2|Everyone should _ a tree.|plant|plants|每个人都应该种树。|提建议用should加原形|行动建议|rt42-909\n4|2|It is _ turn to count the seals.|their|them|轮到他们数海豹了。|轮到他们用their|实地记录|rt42-900\n4|2|Ask me before _ the seeds.|counting|counts|数种子之前先问我。|在行动前用before加动名词|实验步骤|rt42-901\n5|0|We are ready _ check the wind.|to|at|我们准备好查看风向了。|准备好做某事用ready to|活动开始|rt50-900\n5|0|Can you show me _ to test the idea?|how|who|能教我怎样检验想法吗？|学会怎样做用how to|学习方法|rt50-901\n5|0|Our team is going to _ the keys.|collect|collects|我们队打算收集钥匙。|打算做用going to|工作计划|rt50-902\n5|0|_ they visit the theater last week?|Did|Do|他们上周去过剧院吗？|提问过去经历用did|目的地问答|rt50-903\n5|0|The brush on the chair is _.|mine|my|椅子上的刷子是我的。|表示东西属于谁用mine|区别所有格|rt50-904\n5|0|We saw _ pearls this time.|fewer|less|这次见到的珍珠更少。|复数可数名词用fewer|数量比较|rt50-905\n5|0|How about _ the moon together?|studying|studies|一起研究月球怎么样？|建议后用动名词|共同建议|rt50-906\n5|0|How _ away is the nearest fox?|far|many|最近的狐狸离这儿多远？|问距离时用how far|提问距离|rt50-907\n5|0|Can I ask the artist _ join us?|to|for|能请那位画家加入我们吗？|希望别人做用ask加人和to|采访礼貌|rt50-908\n5|0|_ way leads to the farm?|Which|Who|哪条路通往农场？|问路线用which way|路线判断|rt50-909\n5|0|We are ready _ study the stars.|to|at|我们准备好研究星星了。|准备好做某事用ready to|活动开始|rt50-900\n5|0|Can you show me _ to observe the ice?|how|who|能教我怎样观察冰块吗？|学会怎样做用how to|学习方法|rt50-901\n5|0|Our team is going to _ the votes.|count|counts|我们队打算计票。|打算做用going to|工作计划|rt50-902\n5|0|_ they visit the gate last week?|Did|Do|他们上周去过大门吗？|提问过去经历用did|目的地问答|rt50-903\n5|0|The pen on the chair is _.|mine|my|椅子上的钢笔是我的。|表示东西属于谁用mine|区别所有格|rt50-904\n5|0|We saw _ docks this time.|fewer|less|这次见到的码头更少。|复数可数名词用fewer|数量比较|rt50-905\n5|0|How about _ flowers together?|growing|grows|一起种花怎么样？|建议后用动名词|共同建议|rt50-906\n5|0|How _ away is the nearest puppy?|far|many|最近的小狗离这儿多远？|问距离时用how far|提问距离|rt50-907\n5|0|Can I ask the reporter _ join us?|to|for|能请那位记者加入我们吗？|希望别人做用ask加人和to|采访礼貌|rt50-908\n5|0|_ way leads to the bridge?|Which|Who|哪条路通往桥？|问路线用which way|路线判断|rt50-909\n5|0|We are ready _ paint a sunset.|to|at|我们准备好画日落了。|准备好做某事用ready to|活动开始|rt50-900\n5|0|Can you show me _ to test the wheel?|how|who|能教我怎样测试车轮吗？|学会怎样做用how to|学习方法|rt50-901\n5|0|Our team is going to _ the light.|test|tests|我们队打算测试灯光。|打算做用going to|工作计划|rt50-902\n5|0|_ they visit the tunnel last week?|Did|Do|他们上周去过隧道吗？|提问过去经历用did|目的地问答|rt50-903\n5|0|The backpack on the chair is _.|mine|my|椅子上的背包是我的。|表示东西属于谁用mine|区别所有格|rt50-904\n5|0|We saw _ seals this time.|fewer|less|这次见到的海豹更少。|复数可数名词用fewer|数量比较|rt50-905\n5|0|How about _ insects together?|studying|studies|一起研究昆虫怎么样？|建议后用动名词|共同建议|rt50-906\n5|0|How _ away is the nearest otter?|far|many|最近的水獭离这儿多远？|问距离时用how far|提问距离|rt50-907\n5|0|Can I ask the writer _ join us?|to|for|能请那位作家加入我们吗？|希望别人做用ask加人和to|采访礼貌|rt50-908\n5|0|_ way leads to the garden?|Which|Who|哪条路通往花园？|问路线用which way|路线判断|rt50-909\n5|0|We are ready _ collect leaves.|to|at|我们准备好收集树叶了。|准备好做某事用ready to|活动开始|rt50-900\n5|0|Can you show me _ to study the sky?|how|who|能教我怎样研究天空吗？|学会怎样做用how to|学习方法|rt50-901\n5|0|Our team is going to _ the ball.|pass|passes|我们队打算传球。|打算做用going to|工作计划|rt50-902\n5|0|_ they visit the castle last week?|Did|Do|他们上周去过城堡吗？|提问过去经历用did|目的地问答|rt50-903\n5|0|The sticker on the chair is _.|mine|my|椅子上的贴纸是我的。|表示东西属于谁用mine|区别所有格|rt50-904\n5|0|We saw _ seagulls this time.|fewer|less|这次见到的海鸥更少。|复数可数名词用fewer|数量比较|rt50-905\n5|0|How about _ up litter together?|picking|picks|一起捡垃圾怎么样？|建议后用动名词|共同建议|rt50-906\n5|0|How _ away is the nearest penguin?|far|many|最近的企鹅离这儿多远？|问距离时用how far|提问距离|rt50-907\n5|0|Can I ask the painter _ join us?|to|for|能请那位油画家加入我们吗？|希望别人做用ask加人和to|采访礼貌|rt50-908\n5|0|_ way leads to the aquarium?|Which|Who|哪条路通往水族馆？|问路线用which way|路线判断|rt50-909\n5|0|We are ready _ test the radio.|to|at|我们准备好测试电台了。|准备好做某事用ready to|活动开始|rt50-900\n5|0|Can you show me _ to trace a shadow?|how|who|能教我怎样描画影子吗？|学会怎样做用how to|学习方法|rt50-901\n5|0|Our team is going to _ the cups.|wash|washes|我们队打算洗杯子。|打算做用going to|工作计划|rt50-902\n5|0|_ they visit the farm last week?|Did|Do|他们上周去过农场吗？|提问过去经历用did|目的地问答|rt50-903\n5|0|The umbrella on the chair is _.|mine|my|椅子上的伞是我的。|表示东西属于谁用mine|区别所有格|rt50-904\n5|0|We saw _ whales this time.|fewer|less|这次见到的鲸更少。|复数可数名词用fewer|数量比较|rt50-905\n5|0|How about _ energy together?|saving|saves|一起节约能源怎么样？|建议后用动名词|共同建议|rt50-906\n5|0|How _ away is the nearest duck?|far|many|最近的鸭子离这儿多远？|问距离时用how far|提问距离|rt50-907\n5|0|Can I ask the vet _ join us?|to|for|能请那位兽医加入我们吗？|希望别人做用ask加人和to|采访礼貌|rt50-908\n5|0|_ way leads to the library?|Which|Who|哪条路通往图书馆？|问路线用which way|路线判断|rt50-909\n5|0|We are ready _ test a raft.|to|at|我们准备好测试木筏了。|准备好做某事用ready to|活动开始|rt50-900\n5|0|Can you show me _ to observe the ants?|how|who|能教我怎样观察蚂蚁吗？|学会怎样做用how to|学习方法|rt50-901\n5|0|Our team is going to _ a trip.|plan|plans|我们队打算规划旅行。|打算做用going to|工作计划|rt50-902\n5|0|_ they visit the aquarium last week?|Did|Do|他们上周去过水族馆吗？|提问过去经历用did|目的地问答|rt50-903\n5|0|The key on the chair is _.|mine|my|椅子上的钥匙是我的。|表示东西属于谁用mine|区别所有格|rt50-904\n5|0|We saw _ cabins this time.|fewer|less|这次见到的船舱更少。|复数可数名词用fewer|数量比较|rt50-905\n5|0|How about _ bikes together?|repairing|repairs|一起修理自行车怎么样？|建议后用动名词|共同建议|rt50-906\n5|0|How _ away is the nearest cow?|far|many|最近的奶牛离这儿多远？|问距离时用how far|提问距离|rt50-907\n5|0|Can I ask the inventor _ join us?|to|for|能请那位发明家加入我们吗？|希望别人做用ask加人和to|采访礼貌|rt50-908\n5|0|_ way leads to the hotel?|Which|Who|哪条路通往酒店？|问路线用which way|路线判断|rt50-909\n5|0|We are ready _ measure a leaf.|to|at|我们准备好测量叶子了。|准备好做某事用ready to|活动开始|rt50-900\n5|0|Can you show me _ to test the water?|how|who|能教我怎样检测水质吗？|学会怎样做用how to|学习方法|rt50-901\n5|0|Our team is going to _ the game.|start|starts|我们队打算开始游戏。|打算做用going to|工作计划|rt50-902\n5|0|_ they visit the cafe last week?|Did|Do|他们上周去过咖啡馆吗？|提问过去经历用did|目的地问答|rt50-903\n5|0|The lantern on the chair is _.|mine|my|椅子上的灯笼是我的。|表示东西属于谁用mine|区别所有格|rt50-904\n5|0|We saw _ caves this time.|fewer|less|这次见到的洞穴更少。|复数可数名词用fewer|数量比较|rt50-905\n5|0|How about _ the clouds together?|watching|watches|一起观察云朵怎么样？|建议后用动名词|共同建议|rt50-906\n5|0|How _ away is the nearest zebra?|far|many|最近的斑马离这儿多远？|问距离时用how far|提问距离|rt50-907\n5|0|Can I ask the scientist _ join us?|to|for|能请那位科学家加入我们吗？|希望别人做用ask加人和to|采访礼貌|rt50-908\n5|0|_ way leads to the theater?|Which|Who|哪条路通往剧院？|问路线用which way|路线判断|rt50-909\n5|0|We are ready _ draw a wave.|to|at|我们准备好画海浪了。|准备好做某事用ready to|活动开始|rt50-900\n5|0|Can you show me _ to record the date?|how|who|能教我怎样记录日期吗？|学会怎样做用how to|学习方法|rt50-901\n5|0|Our team is going to _ a book.|borrow|borrows|我们队打算借书。|打算做用going to|工作计划|rt50-902\n5|0|_ they visit the station last week?|Did|Do|他们上周去过车站吗？|提问过去经历用did|目的地问答|rt50-903\n5|0|The stamp on the chair is _.|mine|my|椅子上的邮票是我的。|表示东西属于谁用mine|区别所有格|rt50-904\n5|0|We saw _ anchors this time.|fewer|less|这次见到的船锚更少。|复数可数名词用fewer|数量比较|rt50-905\n5|0|How about _ water together?|saving|saves|一起节约用水怎么样？|建议后用动名词|共同建议|rt50-906\n5|0|How _ away is the nearest kitten?|far|many|最近的小猫离这儿多远？|问距离时用how far|提问距离|rt50-907\n5|0|Can I ask the player _ join us?|to|for|能请那位选手加入我们吗？|希望别人做用ask加人和to|采访礼貌|rt50-908\n5|0|_ way leads to the zoo?|Which|Who|哪条路通往动物园？|问路线用which way|路线判断|rt50-909\n5|0|We are ready _ listen to birds.|to|at|我们准备好听鸟叫了。|准备好做某事用ready to|活动开始|rt50-900\n5|0|Can you show me _ to check the scale?|how|who|能教我怎样检查秤吗？|学会怎样做用how to|学习方法|rt50-901\n5|0|Our team is going to _ the room.|clean|cleans|我们队打算打扫房间。|打算做用going to|工作计划|rt50-902\n5|0|_ they visit the harbor last week?|Did|Do|他们上周去过港口吗？|提问过去经历用did|目的地问答|rt50-903\n5|0|The pencil case on the chair is _.|mine|my|椅子上的铅笔盒是我的。|表示东西属于谁用mine|区别所有格|rt50-904\n5|0|We saw _ submarines this time.|fewer|less|这次见到的潜艇更少。|复数可数名词用fewer|数量比较|rt50-905\n5|0|How about _ petals together?|counting|counts|一起数花瓣怎么样？|建议后用动名词|共同建议|rt50-906\n5|0|How _ away is the nearest wolf?|far|many|最近的狼离这儿多远？|问距离时用how far|提问距离|rt50-907\n5|0|Can I ask the nurse _ join us?|to|for|能请那位护士加入我们吗？|希望别人做用ask加人和to|采访礼貌|rt50-908\n5|0|_ way leads to the village?|Which|Who|哪条路通往村庄？|问路线用which way|路线判断|rt50-909\n5|0|We are ready _ count the seals.|to|at|我们准备好数海豹了。|准备好做某事用ready to|活动开始|rt50-900\n5|0|Can you show me _ to count petals?|how|who|能教我怎样数花瓣吗？|学会怎样做用how to|学习方法|rt50-901\n5|0|Our team is going to _ the score.|record|records|我们队打算记录比分。|打算做用going to|工作计划|rt50-902\n5|0|_ they visit the school last week?|Did|Do|他们上周去过学校吗？|提问过去经历用did|目的地问答|rt50-903\n5|0|The scarf on the chair is _.|mine|my|椅子上的围巾是我的。|表示东西属于谁用mine|区别所有格|rt50-904\n5|0|We saw _ harbors this time.|fewer|less|这次见到的港口更少。|复数可数名词用fewer|数量比较|rt50-905\n5|0|How about _ a magnet together?|testing|tests|一起测试磁铁怎么样？|建议后用动名词|共同建议|rt50-906\n5|0|How _ away is the nearest pig?|far|many|最近的猪离这儿多远？|问距离时用how far|提问距离|rt50-907\n5|0|Can I ask the doctor _ join us?|to|for|能请那位医生加入我们吗？|希望别人做用ask加人和to|采访礼貌|rt50-908\n5|0|_ way leads to the cave?|Which|Who|哪条路通往洞穴？|问路线用which way|路线判断|rt50-909\n5|0|We are ready _ copy the chart.|to|at|我们准备好抄录图表了。|准备好做某事用ready to|活动开始|rt50-900\n5|0|Can you show me _ to compare shadows?|how|who|能教我怎样比较影子吗？|学会怎样做用how to|学习方法|rt50-901\n5|0|Our team is going to _ the bags.|pack|packs|我们队打算打包行李。|打算做用going to|工作计划|rt50-902\n5|0|_ they visit the hotel last week?|Did|Do|他们上周去过酒店吗？|提问过去经历用did|目的地问答|rt50-903\n5|0|The pouch on the chair is _.|mine|my|椅子上的小袋是我的。|表示东西属于谁用mine|区别所有格|rt50-904\n5|0|We saw _ nets this time.|fewer|less|这次见到的渔网更少。|复数可数名词用fewer|数量比较|rt50-905\n5|0|How about _ a tree together?|planting|plants|一起种树怎么样？|建议后用动名词|共同建议|rt50-906\n5|0|How _ away is the nearest chick?|far|many|最近的小鸡离这儿多远？|问距离时用how far|提问距离|rt50-907\n5|0|Can I ask the cook _ join us?|to|for|能请那位厨师加入我们吗？|希望别人做用ask加人和to|采访礼貌|rt50-908\n5|0|_ way leads to the tower?|Which|Who|哪条路通往塔？|问路线用which way|路线判断|rt50-909\n5|0|We are ready _ draw a whale.|to|at|我们准备好画鲸鱼了。|准备好做某事用ready to|活动开始|rt50-900\n5|0|Can you show me _ to sort the rocks?|how|who|能教我怎样给岩石分类吗？|学会怎样做用how to|学习方法|rt50-901\n5|0|Our team is going to _ the group.|lead|leads|我们队打算带队。|打算做用going to|工作计划|rt50-902\n5|0|_ they visit the bridge last week?|Did|Do|他们上周去过桥吗？|提问过去经历用did|目的地问答|rt50-903\n5|0|The notebook on the chair is _.|mine|my|椅子上的笔记本是我的。|表示东西属于谁用mine|区别所有格|rt50-904\n5|0|We saw _ shells this time.|fewer|less|这次见到的贝壳更少。|复数可数名词用fewer|数量比较|rt50-905\n5|0|How about _ shadows together?|comparing|compares|一起比较影子怎么样？|建议后用动名词|共同建议|rt50-906\n5|0|How _ away is the nearest hen?|far|many|最近的母鸡离这儿多远？|问距离时用how far|提问距离|rt50-907\n5|0|Can I ask the pianist _ join us?|to|for|能请那位钢琴家加入我们吗？|希望别人做用ask加人和to|采访礼貌|rt50-908\n5|0|_ way leads to the market?|Which|Who|哪条路通往市场？|问路线用which way|路线判断|rt50-909\n5|0|We are ready _ build a model.|to|at|我们准备好制作模型了。|准备好做某事用ready to|活动开始|rt50-900\n5|0|Can you show me _ to plant a seed?|how|who|能教我怎样播种吗？|学会怎样做用how to|学习方法|rt50-901\n5|0|Our team is going to _ the list.|check|checks|我们队打算核对清单。|打算做用going to|工作计划|rt50-902\n5|0|_ they visit the cave last week?|Did|Do|他们上周去过洞穴吗？|提问过去经历用did|目的地问答|rt50-903\n5|0|The bag on the chair is _.|mine|my|椅子上的包是我的。|表示东西属于谁用mine|区别所有格|rt50-904\n5|0|We saw _ reefs this time.|fewer|less|这次见到的礁石更少。|复数可数名词用fewer|数量比较|rt50-905\n5|0|How about _ the sound together?|recording|records|一起录音怎么样？|建议后用动名词|共同建议|rt50-906\n5|0|How _ away is the nearest camel?|far|many|最近的骆驼离这儿多远？|问距离时用how far|提问距离|rt50-907\n5|0|Can I ask the runner _ join us?|to|for|能请那位跑步选手加入我们吗？|希望别人做用ask加人和to|采访礼貌|rt50-908\n5|0|_ way leads to the tunnel?|Which|Who|哪条路通往隧道？|问路线用which way|路线判断|rt50-909\n5|0|We are ready _ count the boats.|to|at|我们准备好数小船了。|准备好做某事用ready to|活动开始|rt50-900\n5|0|Can you show me _ to test a magnet?|how|who|能教我怎样测试磁铁吗？|学会怎样做用how to|学习方法|rt50-901\n5|0|Our team is going to _ the team.|welcome|welcomes|我们队打算迎接队伍。|打算做用going to|工作计划|rt50-902\n5|0|_ they visit the market last week?|Did|Do|他们上周去过市场吗？|提问过去经历用did|目的地问答|rt50-903\n5|0|The towel on the chair is _.|mine|my|椅子上的毛巾是我的。|表示东西属于谁用mine|区别所有格|rt50-904\n5|0|We saw _ canoes this time.|fewer|less|这次见到的独木舟更少。|复数可数名词用fewer|数量比较|rt50-905\n5|0|How about _ the chart together?|coloring|colors|一起给图表上色怎么样？|建议后用动名词|共同建议|rt50-906\n5|0|How _ away is the nearest giraffe?|far|many|最近的长颈鹿离这儿多远？|问距离时用how far|提问距离|rt50-907\n5|0|Can I ask the firefighter _ join us?|to|for|能请那位消防员加入我们吗？|希望别人做用ask加人和to|采访礼貌|rt50-908\n5|0|_ way leads to the museum?|Which|Who|哪条路通往博物馆？|问路线用which way|路线判断|rt50-909\n5|0|We are ready _ watch the tide.|to|at|我们准备好观察潮汐了。|准备好做某事用ready to|活动开始|rt50-900\n5|0|Can you show me _ to compare rocks?|how|who|能教我怎样比较岩石吗？|学会怎样做用how to|学习方法|rt50-901\n5|0|Our team is going to _ the desks.|tidy|tidies|我们队打算整理桌子。|打算做用going to|工作计划|rt50-902\n5|0|_ they visit the classroom last week?|Did|Do|他们上周去过教室吗？|提问过去经历用did|目的地问答|rt50-903\n5|0|The whistle on the chair is _.|mine|my|椅子上的哨子是我的。|表示东西属于谁用mine|区别所有格|rt50-904\n5|0|We saw _ crabs this time.|fewer|less|这次见到的螃蟹更少。|复数可数名词用fewer|数量比较|rt50-905\n5|0|How about _ the trash together?|sorting|sorts|一起分类垃圾怎么样？|建议后用动名词|共同建议|rt50-906\n5|0|How _ away is the nearest bird?|far|many|最近的鸟离这儿多远？|问距离时用how far|提问距离|rt50-907\n5|0|Can I ask the photographer _ join us?|to|for|能请那位摄影师加入我们吗？|希望别人做用ask加人和to|采访礼貌|rt50-908\n5|0|_ way leads to the pier?|Which|Who|哪条路通往栈桥？|问路线用which way|路线判断|rt50-909\n5|0|We are ready _ carry the box.|to|at|我们准备好搬箱子了。|准备好做某事用ready to|活动开始|rt50-900\n5|0|Can you show me _ to weigh the box?|how|who|能教我怎样给箱子称重吗？|学会怎样做用how to|学习方法|rt50-901\n5|0|Our team is going to _ the gate.|open|opens|我们队打算打开大门。|打算做用going to|工作计划|rt50-902\n5|0|_ they visit the garden last week?|Did|Do|他们上周去过花园吗？|提问过去经历用did|目的地问答|rt50-903\n5|0|The crayon on the chair is _.|mine|my|椅子上的蜡笔是我的。|表示东西属于谁用mine|区别所有格|rt50-904\n5|0|We saw _ sailboats this time.|fewer|less|这次见到的帆船更少。|复数可数名词用fewer|数量比较|rt50-905\n5|0|How about _ the lamp together?|moving|moves|一起移动台灯怎么样？|建议后用动名词|共同建议|rt50-906\n5|0|How _ away is the nearest frog?|far|many|最近的青蛙离这儿多远？|问距离时用how far|提问距离|rt50-907\n5|0|Can I ask the dentist _ join us?|to|for|能请那位牙医加入我们吗？|希望别人做用ask加人和to|采访礼貌|rt50-908\n5|0|_ way leads to the beach?|Which|Who|哪条路通往海滩？|问路线用which way|路线判断|rt50-909\n5|0|We are ready _ clean the deck.|to|at|我们准备好打扫甲板了。|准备好做某事用ready to|活动开始|rt50-900\n5|0|Can you show me _ to heat the water?|how|who|能教我怎样给水加热吗？|学会怎样做用how to|学习方法|rt50-901\n5|0|Our team is going to _ lunch.|prepare|prepares|我们队打算准备午餐。|打算做用going to|工作计划|rt50-902\n5|0|_ they visit the bakery last week?|Did|Do|他们上周去过面包店吗？|提问过去经历用did|目的地问答|rt50-903\n5|0|The map on the chair is _.|mine|my|椅子上的地图是我的。|表示东西属于谁用mine|区别所有格|rt50-904\n5|0|We saw _ dolphins this time.|fewer|less|这次见到的海豚更少。|复数可数名词用fewer|数量比较|rt50-905\n5|0|How about _ the level together?|marking|marks|一起标记水位怎么样？|建议后用动名词|共同建议|rt50-906\n5|0|How _ away is the nearest owl?|far|many|最近的猫头鹰离这儿多远？|问距离时用how far|提问距离|rt50-907\n5|0|Can I ask the musician _ join us?|to|for|能请那位音乐家加入我们吗？|希望别人做用ask加人和to|采访礼貌|rt50-908\n5|0|_ way leads to the castle?|Which|Who|哪条路通往城堡？|问路线用which way|路线判断|rt50-909\n5|0|We are ready _ measure the tail.|to|at|我们准备好测量尾巴了。|准备好做某事用ready to|活动开始|rt50-900\n5|0|Can you show me _ to count the seeds?|how|who|能教我怎样数种子吗？|学会怎样做用how to|学习方法|rt50-901\n5|0|Our team is going to _ a sign.|paint|paints|我们队打算画标牌。|打算做用going to|工作计划|rt50-902\n5|0|_ they visit the shop last week?|Did|Do|他们上周去过商店吗？|提问过去经历用did|目的地问答|rt50-903\n5|0|The compass on the chair is _.|mine|my|椅子上的指南针是我的。|表示东西属于谁用mine|区别所有格|rt50-904\n5|0|We saw _ islands this time.|fewer|less|这次见到的岛更少。|复数可数名词用fewer|数量比较|rt50-905\n5|0|How about _ the scale together?|checking|checks|一起检查秤怎么样？|建议后用动名词|共同建议|rt50-906\n5|0|How _ away is the nearest cat?|far|many|最近的猫离这儿多远？|问距离时用how far|提问距离|rt50-907\n5|0|Can I ask the pilot _ join us?|to|for|能请那位飞行员加入我们吗？|希望别人做用ask加人和to|采访礼貌|rt50-908\n5|0|_ way leads to the school?|Which|Who|哪条路通往学校？|问路线用which way|路线判断|rt50-909\n5|0|We are ready _ check the rope.|to|at|我们准备好检查绳子了。|准备好做某事用ready to|活动开始|rt50-900\n5|0|Can you show me _ to sketch a flower?|how|who|能教我怎样画花的草图吗？|学会怎样做用how to|学习方法|rt50-901\n5|0|Our team is going to _ the bike.|repair|repairs|我们队打算修自行车。|打算做用going to|工作计划|rt50-902\n5|0|_ they visit the village last week?|Did|Do|他们上周去过村庄吗？|提问过去经历用did|目的地问答|rt50-903\n5|0|The badge on the chair is _.|mine|my|椅子上的徽章是我的。|表示东西属于谁用mine|区别所有格|rt50-904\n5|0|We saw _ flags this time.|fewer|less|这次见到的旗帜更少。|复数可数名词用fewer|数量比较|rt50-905\n5|0|How about _ a flower together?|sketching|sketches|一起画花的草图怎么样？|建议后用动名词|共同建议|rt50-906\n5|0|How _ away is the nearest goose?|far|many|最近的鹅离这儿多远？|问距离时用how far|提问距离|rt50-907\n5|0|Can I ask the engineer _ join us?|to|for|能请那位工程师加入我们吗？|希望别人做用ask加人和to|采访礼貌|rt50-908\n5|0|_ way leads to the classroom?|Which|Who|哪条路通往教室？|问路线用which way|路线判断|rt50-909\n5|0|We are ready _ paint the boat.|to|at|我们准备好给船上色了。|准备好做某事用ready to|活动开始|rt50-900\n5|0|Can you show me _ to watch the clouds?|how|who|能教我怎样观察云朵吗？|学会怎样做用how to|学习方法|rt50-901\n5|1|Have you _ the box yet?|weighed|weighing|你已经给箱子称重了吗？|现在完成时用过去分词|进度确认|rt51-900\n5|1|We were _ shells at noon.|collecting|collects|中午我们正在收集贝壳。|过去进行时用were加动词进行式|团队记录|rt51-901\n5|1|I promise _ paint a sign today.|to|at|我保证今天画标牌。|答应做某事用promise to|表达承诺|rt51-902\n5|1|Turn left _ you see the zoo.|when|what|看到动物园时向左转。|转弯后面直接接方向|方向提醒|rt51-903\n5|1|I found your pencil case and kept _ safe.|it|its|我找到了你的铅笔盒并收好。|宾格代词指代物品|物品追踪|rt51-904\n5|1|How many seals _ there before?|were|was|以前有多少只海豹？|过去复数的存在句用were|数量提问|rt51-905\n5|1|You and I _ seen that starfish.|have|has|你我都见过那只海星。|你和我作主语用have|共同观察|rt51-906\n5|1|_ helped you check the list?|Who|Whose|谁帮你核对清单了？|问谁帮了忙要用who|分工问答|rt51-907\n5|1|Could you let me _ the boat first?|name|names|可以先让我给船取名吗？|允许别人做某事后接原形|请求许可|rt51-908\n5|1|These melons cost more _ those.|than|then|这些甜瓜比那些贵。|两者比较要用than|购物比较|rt51-909\n5|1|Have you _ the clouds yet?|watched|watching|你已经观察云朵了吗？|现在完成时用过去分词|进度确认|rt51-900\n5|1|We were _ the tail at noon.|measuring|measures|中午我们正在测量尾巴。|过去进行时用were加动词进行式|团队记录|rt51-901\n5|1|I promise _ set the table today.|to|at|我保证今天摆餐具。|答应做某事用promise to|表达承诺|rt51-902\n5|1|Turn left _ you see the garden.|when|what|看到花园时向左转。|转弯后面直接接方向|方向提醒|rt51-903\n5|1|I found your map and kept _ safe.|it|its|我找到了你的地图并收好。|宾格代词指代物品|物品追踪|rt51-904\n5|1|How many foxes _ there before?|were|was|以前有多少只狐狸？|过去复数的存在句用were|数量提问|rt51-905\n5|1|You and I _ seen that shell.|have|has|你我都见过那枚贝壳。|你和我作主语用have|共同观察|rt51-906\n5|1|_ helped you print the map?|Who|Whose|谁帮你打印地图了？|问谁帮了忙要用who|分工问答|rt51-907\n5|1|Could you let me _ the team first?|help|helps|可以先让我帮助队伍吗？|允许别人做某事后接原形|请求许可|rt51-908\n5|1|These cakes cost more _ those.|than|then|这些蛋糕比那些贵。|两者比较要用than|购物比较|rt51-909\n5|1|Have you _ the water yet?|tested|testing|你已经检测水质了吗？|现在完成时用过去分词|进度确认|rt51-900\n5|1|We were _ the map at noon.|checking|checks|中午我们正在核对地图。|过去进行时用were加动词进行式|团队记录|rt51-901\n5|1|I promise _ welcome the team today.|to|at|我保证今天迎接队伍。|答应做某事用promise to|表达承诺|rt51-902\n5|1|Turn left _ you see the market.|when|what|看到市场时向左转。|转弯后面直接接方向|方向提醒|rt51-903\n5|1|I found your rope and kept _ safe.|it|its|我找到了你的绳子并收好。|宾格代词指代物品|物品追踪|rt51-904\n5|1|How many giraffes _ there before?|were|was|以前有多少只长颈鹿？|过去复数的存在句用were|数量提问|rt51-905\n5|1|You and I _ seen that reef.|have|has|你我都见过那片礁石。|你和我作主语用have|共同观察|rt51-906\n5|1|_ helped you sketch a flower?|Who|Whose|谁帮你画花的草图了？|问谁帮了忙要用who|分工问答|rt51-907\n5|1|Could you let me _ lunch first?|prepare|prepares|可以先让我准备午餐吗？|允许别人做某事后接原形|请求许可|rt51-908\n5|1|These lemons cost more _ those.|than|then|这些柠檬比那些贵。|两者比较要用than|购物比较|rt51-909\n5|1|Have you _ rain yet?|measured|measuring|你已经测量雨量了吗？|现在完成时用过去分词|进度确认|rt51-900\n5|1|We were _ the boats at noon.|counting|counts|中午我们正在数小船。|过去进行时用were加动词进行式|团队记录|rt51-901\n5|1|I promise _ test the light today.|to|at|我保证今天测试灯光。|答应做某事用promise to|表达承诺|rt51-902\n5|1|Turn left _ you see the shop.|when|what|看到商店时向左转。|转弯后面直接接方向|方向提醒|rt51-903\n5|1|I found your pencil and kept _ safe.|it|its|我找到了你的铅笔并收好。|宾格代词指代物品|物品追踪|rt51-904\n5|1|How many pigs _ there before?|were|was|以前有多少只猪？|过去复数的存在句用were|数量提问|rt51-905\n5|1|You and I _ seen that dolphin.|have|has|你我都见过那只海豚。|你和我作主语用have|共同观察|rt51-906\n5|1|_ helped you study the sky?|Who|Whose|谁帮你研究天空了？|问谁帮了忙要用who|分工问答|rt51-907\n5|1|Could you let me _ the job first?|finish|finishes|可以先让我完成任务吗？|允许别人做某事后接原形|请求许可|rt51-908\n5|1|These grapes cost more _ those.|than|then|这些葡萄比那些贵。|两者比较要用than|购物比较|rt51-909\n5|1|Have you _ a magnet yet?|tested|testing|你已经测试磁铁了吗？|现在完成时用过去分词|进度确认|rt51-900\n5|1|We were _ the bay at noon.|visiting|visits|中午我们正在游览海湾。|过去进行时用were加动词进行式|团队记录|rt51-901\n5|1|I promise _ take out the trash today.|to|at|我保证今天倒垃圾。|答应做某事用promise to|表达承诺|rt51-902\n5|1|Turn left _ you see the lighthouse.|when|what|看到灯塔时向左转。|转弯后面直接接方向|方向提醒|rt51-903\n5|1|I found your ruler and kept _ safe.|it|its|我找到了你的尺子并收好。|宾格代词指代物品|物品追踪|rt51-904\n5|1|How many horses _ there before?|were|was|以前有多少只马？|过去复数的存在句用were|数量提问|rt51-905\n5|1|You and I _ seen that whale.|have|has|你我都见过那头鲸。|你和我作主语用have|共同观察|rt51-906\n5|1|_ helped you finish the job?|Who|Whose|谁帮你完成任务了？|问谁帮了忙要用who|分工问答|rt51-907\n5|1|Could you let me _ a raft first?|test|tests|可以先让我测试木筏吗？|允许别人做某事后接原形|请求许可|rt51-908\n5|1|These cherries cost more _ those.|than|then|这些樱桃比那些贵。|两者比较要用than|购物比较|rt51-909\n5|1|Have you _ a cell yet?|drawn|drawing|你已经画细胞了吗？|现在完成时用过去分词|进度确认|rt51-900\n5|1|We were _ a leaf at noon.|measuring|measures|中午我们正在测量叶子。|过去进行时用were加动词进行式|团队记录|rt51-901\n5|1|I promise _ pack the bags today.|to|at|我保证今天打包行李。|答应做某事用promise to|表达承诺|rt51-902\n5|1|Turn left _ you see the farm.|when|what|看到农场时向左转。|转弯后面直接接方向|方向提醒|rt51-903\n5|1|I found your notebook and kept _ safe.|it|its|我找到了你的笔记本并收好。|宾格代词指代物品|物品追踪|rt51-904\n5|1|How many kangaroos _ there before?|were|was|以前有多少只袋鼠？|过去复数的存在句用were|数量提问|rt51-905\n5|1|You and I _ seen that cliff.|have|has|你我都见过那处悬崖。|你和我作主语用have|共同观察|rt51-906\n5|1|_ helped you heat the water?|Who|Whose|谁帮你给水加热了？|问谁帮了忙要用who|分工问答|rt51-907\n5|1|Could you let me _ the flag first?|carry|carries|可以先让我举旗子吗？|允许别人做某事后接原形|请求许可|rt51-908\n5|1|These mangoes cost more _ those.|than|then|这些芒果比那些贵。|两者比较要用than|购物比较|rt51-909\n5|1|Have you _ the ice yet?|observed|observing|你已经观察冰块了吗？|现在完成时用过去分词|进度确认|rt51-900\n5|1|We were _ a wave at noon.|drawing|draws|中午我们正在画海浪。|过去进行时用were加动词进行式|团队记录|rt51-901\n5|1|I promise _ clean the kitchen today.|to|at|我保证今天打扫厨房。|答应做某事用promise to|表达承诺|rt51-902\n5|1|Turn left _ you see the harbor.|when|what|看到港口时向左转。|转弯后面直接接方向|方向提醒|rt51-903\n5|1|I found your sticker and kept _ safe.|it|its|我找到了你的贴纸并收好。|宾格代词指代物品|物品追踪|rt51-904\n5|1|How many cows _ there before?|were|was|以前有多少只奶牛？|过去复数的存在句用were|数量提问|rt51-905\n5|1|You and I _ seen that pearl.|have|has|你我都见过那颗珍珠。|你和我作主语用have|共同观察|rt51-906\n5|1|_ helped you borrow a book?|Who|Whose|谁帮你借书了？|问谁帮了忙要用who|分工问答|rt51-907\n5|1|Could you let me _ the ball first?|pass|passes|可以先让我传球吗？|允许别人做某事后接原形|请求许可|rt51-908\n5|1|These mushrooms cost more _ those.|than|then|这些蘑菇比那些贵。|两者比较要用than|购物比较|rt51-909\n5|1|Have you _ the fish yet?|measured|measuring|你已经测量鱼身了吗？|现在完成时用过去分词|进度确认|rt51-900\n5|1|We were _ a whale at noon.|drawing|draws|中午我们正在画鲸鱼。|过去进行时用were加动词进行式|团队记录|rt51-901\n5|1|I promise _ return the books today.|to|at|我保证今天还书。|答应做某事用promise to|表达承诺|rt51-902\n5|1|Turn left _ you see the bakery.|when|what|看到面包店时向左转。|转弯后面直接接方向|方向提醒|rt51-903\n5|1|I found your brush and kept _ safe.|it|its|我找到了你的刷子并收好。|宾格代词指代物品|物品追踪|rt51-904\n5|1|How many bears _ there before?|were|was|以前有多少只熊？|过去复数的存在句用were|数量提问|rt51-905\n5|1|You and I _ seen that fin.|have|has|你我都见过那片鱼鳍。|你和我作主语用have|共同观察|rt51-906\n5|1|_ helped you measure rain?|Who|Whose|谁帮你测量雨量了？|问谁帮了忙要用who|分工问答|rt51-907\n5|1|Could you let me _ the cups first?|wash|washes|可以先让我洗杯子吗？|允许别人做某事后接原形|请求许可|rt51-908\n5|1|These pancakes cost more _ those.|than|then|这些薄饼比那些贵。|两者比较要用than|购物比较|rt51-909\n5|1|Have you _ a seed yet?|planted|planting|你已经播种了吗？|现在完成时用过去分词|进度确认|rt51-900\n5|1|We were _ the waves at noon.|watching|watches|中午我们正在看海浪。|过去进行时用were加动词进行式|团队记录|rt51-901\n5|1|I promise _ water the plants today.|to|at|我保证今天给植物浇水。|答应做某事用promise to|表达承诺|rt51-902\n5|1|Turn left _ you see the village.|when|what|看到村庄时向左转。|转弯后面直接接方向|方向提醒|rt51-903\n5|1|I found your towel and kept _ safe.|it|its|我找到了你的毛巾并收好。|宾格代词指代物品|物品追踪|rt51-904\n5|1|How many rabbits _ there before?|were|was|以前有多少只兔子？|过去复数的存在句用were|数量提问|rt51-905\n5|1|You and I _ seen that buoy.|have|has|你我都见过那个浮标。|你和我作主语用have|共同观察|rt51-906\n5|1|_ helped you collect the keys?|Who|Whose|谁帮你收集钥匙了？|问谁帮了忙要用who|分工问答|rt51-907\n5|1|Could you let me _ a shell first?|study|studies|可以先让我研究贝壳吗？|允许别人做某事后接原形|请求许可|rt51-908\n5|1|These potatoes cost more _ those.|than|then|这些土豆比那些贵。|两者比较要用than|购物比较|rt51-909\n5|1|Have you _ the seeds yet?|counted|counting|你已经数种子了吗？|现在完成时用过去分词|进度确认|rt51-900\n5|1|We were _ a raft at noon.|testing|tests|中午我们正在测试木筏。|过去进行时用were加动词进行式|团队记录|rt51-901\n5|1|I promise _ share a story today.|to|at|我保证今天分享故事。|答应做某事用promise to|表达承诺|rt51-902\n5|1|Turn left _ you see the hotel.|when|what|看到酒店时向左转。|转弯后面直接接方向|方向提醒|rt51-903\n5|1|I found your stamp and kept _ safe.|it|its|我找到了你的邮票并收好。|宾格代词指代物品|物品追踪|rt51-904\n5|1|How many penguins _ there before?|were|was|以前有多少只企鹅？|过去复数的存在句用were|数量提问|rt51-905\n5|1|You and I _ seen that anchor.|have|has|你我都见过那个船锚。|你和我作主语用have|共同观察|rt51-906\n5|1|_ helped you paint a sign?|Who|Whose|谁帮你画标牌了？|问谁帮了忙要用who|分工问答|rt51-907\n5|1|Could you let me _ the game first?|start|starts|可以先让我开始游戏吗？|允许别人做某事后接原形|请求许可|rt51-908\n5|1|These eggs cost more _ those.|than|then|这些鸡蛋比那些贵。|两者比较要用than|购物比较|rt51-909\n5|1|Have you _ the wheel yet?|tested|testing|你已经测试车轮了吗？|现在完成时用过去分词|进度确认|rt51-900\n5|1|We were _ a model at noon.|building|builds|中午我们正在制作模型。|过去进行时用were加动词进行式|团队记录|rt51-901\n5|1|I promise _ plan a trip today.|to|at|我保证今天规划旅行。|答应做某事用promise to|表达承诺|rt51-902\n5|1|Turn left _ you see the gate.|when|what|看到大门时向左转。|转弯后面直接接方向|方向提醒|rt51-903\n5|1|I found your card and kept _ safe.|it|its|我找到了你的卡片并收好。|宾格代词指代物品|物品追踪|rt51-904\n5|1|How many wolves _ there before?|were|was|以前有多少只狼？|过去复数的存在句用were|数量提问|rt51-905\n5|1|You and I _ seen that bay.|have|has|你我都见过那处海湾。|你和我作主语用have|共同观察|rt51-906\n5|1|_ helped you mark the level?|Who|Whose|谁帮你标记水位了？|问谁帮了忙要用who|分工问答|rt51-907\n5|1|Could you let me _ a sign first?|paint|paints|可以先让我画标牌吗？|允许别人做某事后接原形|请求许可|rt51-908\n5|1|These coconuts cost more _ those.|than|then|这些椰子比那些贵。|两者比较要用than|购物比较|rt51-909\n5|1|Have you _ leaves yet?|compared|comparing|你已经比较叶子了吗？|现在完成时用过去分词|进度确认|rt51-900\n5|1|We were _ the pier at noon.|visiting|visits|中午我们正在参观栈桥。|过去进行时用were加动词进行式|团队记录|rt51-901\n5|1|I promise _ check the list today.|to|at|我保证今天核对清单。|答应做某事用promise to|表达承诺|rt51-902\n5|1|Turn left _ you see the cave.|when|what|看到洞穴时向左转。|转弯后面直接接方向|方向提醒|rt51-903\n5|1|I found your coat and kept _ safe.|it|its|我找到了你的外套并收好。|宾格代词指代物品|物品追踪|rt51-904\n5|1|How many mice _ there before?|were|was|以前有多少只老鼠？|过去复数的存在句用were|数量提问|rt51-905\n5|1|You and I _ seen that submarine.|have|has|你我都见过那艘潜艇。|你和我作主语用have|共同观察|rt51-906\n5|1|_ helped you record the sound?|Who|Whose|谁帮你录音了？|问谁帮了忙要用who|分工问答|rt51-907\n5|1|Could you let me _ the score first?|record|records|可以先让我记录比分吗？|允许别人做某事后接原形|请求许可|rt51-908\n5|1|These pumpkins cost more _ those.|than|then|这些南瓜比那些贵。|两者比较要用than|购物比较|rt51-909\n5|1|Have you _ the sky yet?|studied|studying|你已经研究天空了吗？|现在完成时用过去分词|进度确认|rt51-900\n5|1|We were _ the box at noon.|carrying|carries|中午我们正在搬箱子。|过去进行时用were加动词进行式|团队记录|rt51-901\n5|1|I promise _ feed the birds today.|to|at|我保证今天喂鸟。|答应做某事用promise to|表达承诺|rt51-902\n5|1|Turn left _ you see the museum.|when|what|看到博物馆时向左转。|转弯后面直接接方向|方向提醒|rt51-903\n5|1|I found your backpack and kept _ safe.|it|its|我找到了你的背包并收好。|宾格代词指代物品|物品追踪|rt51-904\n5|1|How many monkeys _ there before?|were|was|以前有多少只猴子？|过去复数的存在句用were|数量提问|rt51-905\n5|1|You and I _ seen that cave.|have|has|你我都见过那个洞穴。|你和我作主语用have|共同观察|rt51-906\n5|1|_ helped you wash the cups?|Who|Whose|谁帮你洗杯子了？|问谁帮了忙要用who|分工问答|rt51-907\n5|1|Could you let me _ the crabs first?|count|counts|可以先让我数螃蟹吗？|允许别人做某事后接原形|请求许可|rt51-908\n5|1|These carrots cost more _ those.|than|then|这些胡萝卜比那些贵。|两者比较要用than|购物比较|rt51-909\n5|1|Have you _ rocks yet?|compared|comparing|你已经比较岩石了吗？|现在完成时用过去分词|进度确认|rt51-900\n5|1|We were _ the chart at noon.|copying|copies|中午我们正在抄录图表。|过去进行时用were加动词进行式|团队记录|rt51-901\n5|1|I promise _ feed the dog today.|to|at|我保证今天喂狗。|答应做某事用promise to|表达承诺|rt51-902\n5|1|Turn left _ you see the beach.|when|what|看到海滩时向左转。|转弯后面直接接方向|方向提醒|rt51-903\n5|1|I found your coin and kept _ safe.|it|its|我找到了你的硬币并收好。|宾格代词指代物品|物品追踪|rt51-904\n5|1|How many kittens _ there before?|were|was|以前有多少只小猫？|过去复数的存在句用were|数量提问|rt51-905\n5|1|You and I _ seen that flag.|have|has|你我都见过那面旗帜。|你和我作主语用have|共同观察|rt51-906\n5|1|_ helped you observe the ice?|Who|Whose|谁帮你观察冰块了？|问谁帮了忙要用who|分工问答|rt51-907\n5|1|Could you let me _ shells first?|collect|collects|可以先让我收集贝壳吗？|允许别人做某事后接原形|请求许可|rt51-908\n5|1|These tomatoes cost more _ those.|than|then|这些番茄比那些贵。|两者比较要用than|购物比较|rt51-909\n5|1|Have you _ the level yet?|marked|marking|你已经标记水位了吗？|现在完成时用过去分词|进度确认|rt51-900\n5|1|We were _ to birds at noon.|listening|listens|中午我们正在听鸟叫。|过去进行时用were加动词进行式|团队记录|rt51-901\n5|1|I promise _ prepare lunch today.|to|at|我保证今天准备午餐。|答应做某事用promise to|表达承诺|rt51-902\n5|1|Turn left _ you see the cafe.|when|what|看到咖啡馆时向左转。|转弯后面直接接方向|方向提醒|rt51-903\n5|1|I found your bottle and kept _ safe.|it|its|我找到了你的瓶子并收好。|宾格代词指代物品|物品追踪|rt51-904\n5|1|How many hens _ there before?|were|was|以前有多少只母鸡？|过去复数的存在句用were|数量提问|rt51-905\n5|1|You and I _ seen that sailboat.|have|has|你我都见过那艘帆船。|你和我作主语用have|共同观察|rt51-906\n5|1|_ helped you return the books?|Who|Whose|谁帮你还书了？|问谁帮了忙要用who|分工问答|rt51-907\n5|1|Could you let me _ the path first?|follow|follows|可以先让我沿小路走吗？|允许别人做某事后接原形|请求许可|rt51-908\n5|1|These pineapples cost more _ those.|than|then|这些菠萝比那些贵。|两者比较要用than|购物比较|rt51-909\n5|1|Have you _ petals yet?|counted|counting|你已经数花瓣了吗？|现在完成时用过去分词|进度确认|rt51-900\n5|1|We were _ the deck at noon.|cleaning|cleans|中午我们正在打扫甲板。|过去进行时用were加动词进行式|团队记录|rt51-901\n5|1|I promise _ clean the windows today.|to|at|我保证今天擦窗户。|答应做某事用promise to|表达承诺|rt51-902\n5|1|Turn left _ you see the tower.|when|what|看到塔时向左转。|转弯后面直接接方向|方向提醒|rt51-903\n5|1|I found your box and kept _ safe.|it|its|我找到了你的盒子并收好。|宾格代词指代物品|物品追踪|rt51-904\n5|1|How many turtles _ there before?|were|was|以前有多少只乌龟？|过去复数的存在句用were|数量提问|rt51-905\n5|1|You and I _ seen that crab.|have|has|你我都见过那只螃蟹。|你和我作主语用have|共同观察|rt51-906\n5|1|_ helped you check the scale?|Who|Whose|谁帮你检查秤了？|问谁帮了忙要用who|分工问答|rt51-907\n5|1|Could you let me _ the time first?|record|records|可以先让我记录时间吗？|允许别人做某事后接原形|请求许可|rt51-908\n5|1|These strawberries cost more _ those.|than|then|这些草莓比那些贵。|两者比较要用than|购物比较|rt51-909\n5|1|Have you _ a shadow yet?|traced|tracing|你已经描画影子了吗？|现在完成时用过去分词|进度确认|rt51-900\n5|1|We were _ leaves at noon.|collecting|collects|中午我们正在收集树叶。|过去进行时用were加动词进行式|团队记录|rt51-901\n5|1|I promise _ pass the ball today.|to|at|我保证今天传球。|答应做某事用promise to|表达承诺|rt51-902\n5|1|Turn left _ you see the bridge.|when|what|看到桥时向左转。|转弯后面直接接方向|方向提醒|rt51-903\n5|1|I found your crayon and kept _ safe.|it|its|我找到了你的蜡笔并收好。|宾格代词指代物品|物品追踪|rt51-904\n5|1|How many otters _ there before?|were|was|以前有多少只水獭？|过去复数的存在句用were|数量提问|rt51-905\n5|1|You and I _ seen that net.|have|has|你我都见过那张渔网。|你和我作主语用have|共同观察|rt51-906\n5|1|_ helped you prepare lunch?|Who|Whose|谁帮你准备午餐了？|问谁帮了忙要用who|分工问答|rt51-907\n5|1|Could you let me _ the rope first?|check|checks|可以先让我检查绳子吗？|允许别人做某事后接原形|请求许可|rt51-908\n5|1|These sandwiches cost more _ those.|than|then|这些三明治比那些贵。|两者比较要用than|购物比较|rt51-909\n5|1|Have you _ the lamp yet?|moved|moving|你已经移动台灯了吗？|现在完成时用过去分词|进度确认|rt51-900\n5|1|We were _ the wind at noon.|checking|checks|中午我们正在查看风向。|过去进行时用were加动词进行式|团队记录|rt51-901\n5|1|I promise _ finish the job today.|to|at|我保证今天完成任务。|答应做某事用promise to|表达承诺|rt51-902\n5|1|Turn left _ you see the tunnel.|when|what|看到隧道时向左转。|转弯后面直接接方向|方向提醒|rt51-903\n5|1|I found your umbrella and kept _ safe.|it|its|我找到了你的伞并收好。|宾格代词指代物品|物品追踪|rt51-904\n5|1|How many ducks _ there before?|were|was|以前有多少只鸭子？|过去复数的存在句用were|数量提问|rt51-905\n5|1|You and I _ seen that raft.|have|has|你我都见过那只木筏。|你和我作主语用have|共同观察|rt51-906\n5|1|_ helped you compare rocks?|Who|Whose|谁帮你比较岩石了？|问谁帮了忙要用who|分工问答|rt51-907\n5|1|Could you let me _ the box first?|carry|carries|可以先让我搬箱子吗？|允许别人做某事后接原形|请求许可|rt51-908\n5|1|These dumplings cost more _ those.|than|then|这些饺子比那些贵。|两者比较要用than|购物比较|rt51-909\n5|1|Have you _ the soil yet?|checked|checking|你已经检查土壤了吗？|现在完成时用过去分词|进度确认|rt51-900\n5|1|We were _ the crabs at noon.|counting|counts|中午我们正在数螃蟹。|过去进行时用were加动词进行式|团队记录|rt51-901\n5|1|I promise _ make lunch today.|to|at|我保证今天做午饭。|答应做某事用promise to|表达承诺|rt51-902\n5|1|Turn left _ you see the clinic.|when|what|看到诊所时向左转。|转弯后面直接接方向|方向提醒|rt51-903\n5|1|I found your compass and kept _ safe.|it|its|我找到了你的指南针并收好。|宾格代词指代物品|物品追踪|rt51-904\n5|1|How many elephants _ there before?|were|was|以前有多少只大象？|过去复数的存在句用were|数量提问|rt51-905\n5|1|You and I _ seen that seal.|have|has|你我都见过那只海豹。|你和我作主语用have|共同观察|rt51-906\n5|1|_ helped you check the soil?|Who|Whose|谁帮你检查土壤了？|问谁帮了忙要用who|分工问答|rt51-907\n5|1|Could you let me _ a story first?|share|shares|可以先让我分享故事吗？|允许别人做某事后接原形|请求许可|rt51-908\n5|1|These cookies cost more _ those.|than|then|这些饼干比那些贵。|两者比较要用than|购物比较|rt51-909\n5|1|Have you _ the sound yet?|recorded|recording|你已经录音了吗？|现在完成时用过去分词|进度确认|rt51-900\n5|1|We were _ the tide at noon.|watching|watches|中午我们正在观察潮汐。|过去进行时用were加动词进行式|团队记录|rt51-901\n5|2|If we _ time, we will draw a wave.|have|has|有时间我们就画海浪。|如果有时间用if加现在时|条件安排|rt52-900\n5|2|Do you mind _ the ants again?|observing|observe|介意再观察蚂蚁一次吗？|mind后接动名词|实验请求|rt52-901\n5|2|We can rest after _ animals.|protecting|protects|保护动物之后能休息。|在做某事之后用after加动名词|时间先后|rt52-902\n5|2|Is this the scarf _ you lost?|that|who|这就是你丢的围巾吗？|关系代词修饰物品用that|物品认领|rt52-903\n5|2|The beach _ closed when we arrived.|was|were|我们到时海滩已关闭。|过去见闻搭配was|时间回忆|rt52-904\n5|2|She is the swimmer _ taught us.|who|which|她是教过我们的游泳运动员。|描述人物时用who|认出人物|rt52-905\n5|2|The island looks bigger _ before.|than|then|那座岛看起来比以前大。|比从前用than|观察变化|rt52-906\n5|2|They asked _ to help the team again.|us|we|他们请我们再帮助队伍一次。|谁会帮忙要用宾格|帮忙转述|rt52-907\n5|2|We hope we can _ petals soon.|count|counts|希望我们很快能数花瓣。|主语是我们用动词原形|共同计划|rt52-908\n5|2|The ducks _ resting when I came.|were|was|我来时鸭子们在休息。|听说发生在当时用were|动作进行|rt52-909\n5|2|If we _ time, we will measure a leaf.|have|has|有时间我们就测量叶子。|如果有时间用if加现在时|条件安排|rt52-900\n5|2|Do you mind _ the clouds again?|watching|watch|介意再观察云朵一次吗？|mind后接动名词|实验请求|rt52-901\n5|2|We can rest after _ bottles.|recycling|recycles|回收瓶子之后能休息。|在做某事之后用after加动名词|时间先后|rt52-902\n5|2|Is this the book _ you lost?|that|who|这就是你丢的书吗？|关系代词修饰物品用that|物品认领|rt52-903\n5|2|The garden _ closed when we arrived.|was|were|我们到时花园已关闭。|过去见闻搭配was|时间回忆|rt52-904\n5|2|She is the sailor _ taught us.|who|which|她是教过我们的水手。|描述人物时用who|认出人物|rt52-905\n5|2|The raft looks bigger _ before.|than|then|那只木筏看起来比以前大。|比从前用than|观察变化|rt52-906\n5|2|They asked _ to borrow a book again.|us|we|他们请我们再借书一次。|谁会帮忙要用宾格|帮忙转述|rt52-907\n5|2|We hope we can _ the ants soon.|observe|observes|希望我们很快能观察蚂蚁。|主语是我们用动词原形|共同计划|rt52-908\n5|2|The puppies _ resting when I came.|were|was|我来时小狗们在休息。|听说发生在当时用were|动作进行|rt52-909\n5|2|If we _ time, we will watch the waves.|have|has|有时间我们就看海浪。|如果有时间用if加现在时|条件安排|rt52-900\n5|2|Do you mind _ the fish again?|measuring|measure|介意再测量鱼身一次吗？|mind后接动名词|实验请求|rt52-901\n5|2|We can rest after _ a book.|borrowing|borrows|借书之后能休息。|在做某事之后用after加动名词|时间先后|rt52-902\n5|2|Is this the card _ you lost?|that|who|这就是你丢的卡片吗？|关系代词修饰物品用that|物品认领|rt52-903\n5|2|The bridge _ closed when we arrived.|was|were|我们到时桥已关闭。|过去见闻搭配was|时间回忆|rt52-904\n5|2|She is the musician _ taught us.|who|which|她是教过我们的音乐家。|描述人物时用who|认出人物|rt52-905\n5|2|The shell looks bigger _ before.|than|then|那枚贝壳看起来比以前大。|比从前用than|观察变化|rt52-906\n5|2|They asked _ to open the gate again.|us|we|他们请我们再打开大门一次。|谁会帮忙要用宾格|帮忙转述|rt52-907\n5|2|We hope we can _ the soil soon.|check|checks|希望我们很快能检查土壤。|主语是我们用动词原形|共同计划|rt52-908\n5|2|The goats _ resting when I came.|were|was|我来时山羊们在休息。|听说发生在当时用were|动作进行|rt52-909\n5|2|If we _ time, we will collect leaves.|have|has|有时间我们就收集树叶。|如果有时间用if加现在时|条件安排|rt52-900\n5|2|Do you mind _ shadows again?|comparing|compare|介意再比较影子一次吗？|mind后接动名词|实验请求|rt52-901\n5|2|We can rest after _ the team.|helping|helps|帮助队伍之后能休息。|在做某事之后用after加动名词|时间先后|rt52-902\n5|2|Is this the pencil _ you lost?|that|who|这就是你丢的铅笔吗？|关系代词修饰物品用that|物品认领|rt52-903\n5|2|The village _ closed when we arrived.|was|were|我们到时村庄已关闭。|过去见闻搭配was|时间回忆|rt52-904\n5|2|She is the singer _ taught us.|who|which|她是教过我们的歌手。|描述人物时用who|认出人物|rt52-905\n5|2|The buoy looks bigger _ before.|than|then|那个浮标看起来比以前大。|比从前用than|观察变化|rt52-906\n5|2|They asked _ to count the votes again.|us|we|他们请我们再计票一次。|谁会帮忙要用宾格|帮忙转述|rt52-907\n5|2|We hope we can _ a tree soon.|plant|plants|希望我们很快能种树。|主语是我们用动词原形|共同计划|rt52-908\n5|2|The pandas _ resting when I came.|were|was|我来时熊猫们在休息。|听说发生在当时用were|动作进行|rt52-909\n5|2|If we _ time, we will visit the bay.|have|has|有时间我们就游览海湾。|如果有时间用if加现在时|条件安排|rt52-900\n5|2|Do you mind _ the water again?|testing|test|介意再检测水质一次吗？|mind后接动名词|实验请求|rt52-901\n5|2|We can rest after _ the game.|starting|starts|开始游戏之后能休息。|在做某事之后用after加动名词|时间先后|rt52-902\n5|2|Is this the notebook _ you lost?|that|who|这就是你丢的笔记本吗？|关系代词修饰物品用that|物品认领|rt52-903\n5|2|The market _ closed when we arrived.|was|were|我们到时市场已关闭。|过去见闻搭配was|时间回忆|rt52-904\n5|2|She is the photographer _ taught us.|who|which|她是教过我们的摄影师。|描述人物时用who|认出人物|rt52-905\n5|2|The anchor looks bigger _ before.|than|then|那个船锚看起来比以前大。|比从前用than|观察变化|rt52-906\n5|2|They asked _ to plan a trip again.|us|we|他们请我们再规划旅行一次。|谁会帮忙要用宾格|帮忙转述|rt52-907\n5|2|We hope we can _ leaves soon.|compare|compares|希望我们很快能比较叶子。|主语是我们用动词原形|共同计划|rt52-908\n5|2|The otters _ resting when I came.|were|was|我来时水獭们在休息。|听说发生在当时用were|动作进行|rt52-909\n5|2|If we _ time, we will visit the pier.|have|has|有时间我们就参观栈桥。|如果有时间用if加现在时|条件安排|rt52-900\n5|2|Do you mind _ a shadow again?|tracing|trace|介意再描画影子一次吗？|mind后接动名词|实验请求|rt52-901\n5|2|We can rest after _ up litter.|picking|picks|捡垃圾之后能休息。|在做某事之后用after加动名词|时间先后|rt52-902\n5|2|Is this the towel _ you lost?|that|who|这就是你丢的毛巾吗？|关系代词修饰物品用that|物品认领|rt52-903\n5|2|The park _ closed when we arrived.|was|were|我们到时公园已关闭。|过去见闻搭配was|时间回忆|rt52-904\n5|2|She is the guide _ taught us.|who|which|她是教过我们的导游。|描述人物时用who|认出人物|rt52-905\n5|2|The dock looks bigger _ before.|than|then|那座码头看起来比以前大。|比从前用than|观察变化|rt52-906\n5|2|They asked _ to print the map again.|us|we|他们请我们再打印地图一次。|谁会帮忙要用宾格|帮忙转述|rt52-907\n5|2|We hope we can _ rocks soon.|compare|compares|希望我们很快能比较岩石。|主语是我们用动词原形|共同计划|rt52-908\n5|2|The hamsters _ resting when I came.|were|was|我来时仓鼠们在休息。|听说发生在当时用were|动作进行|rt52-909\n5|2|If we _ time, we will count the boats.|have|has|有时间我们就数小船。|如果有时间用if加现在时|条件安排|rt52-900\n5|2|Do you mind _ rain again?|measuring|measure|介意再测量雨量一次吗？|mind后接动名词|实验请求|rt52-901\n5|2|We can rest after _ for trees.|caring|cares|养护树木之后能休息。|在做某事之后用after加动名词|时间先后|rt52-902\n5|2|Is this the box _ you lost?|that|who|这就是你丢的盒子吗？|关系代词修饰物品用that|物品认领|rt52-903\n5|2|The station _ closed when we arrived.|was|were|我们到时车站已关闭。|过去见闻搭配was|时间回忆|rt52-904\n5|2|She is the inventor _ taught us.|who|which|她是教过我们的发明家。|描述人物时用who|认出人物|rt52-905\n5|2|The dolphin looks bigger _ before.|than|then|那只海豚看起来比以前大。|比从前用than|观察变化|rt52-906\n5|2|They asked _ to lead the group again.|us|we|他们请我们再带队一次。|谁会帮忙要用宾格|帮忙转述|rt52-907\n5|2|We hope we can _ a flower soon.|sketch|sketches|希望我们很快能画花的草图。|主语是我们用动词原形|共同计划|rt52-908\n5|2|The geese _ resting when I came.|were|was|我来时鹅们在休息。|听说发生在当时用were|动作进行|rt52-909\n5|2|If we _ time, we will test a raft.|have|has|有时间我们就测试木筏。|如果有时间用if加现在时|条件安排|rt52-900\n5|2|Do you mind _ the moon again?|studying|study|介意再研究月球一次吗？|mind后接动名词|实验请求|rt52-901\n5|2|We can rest after _ the bike.|repairing|repairs|修自行车之后能休息。|在做某事之后用after加动名词|时间先后|rt52-902\n5|2|Is this the rope _ you lost?|that|who|这就是你丢的绳子吗？|关系代词修饰物品用that|物品认领|rt52-903\n5|2|The library _ closed when we arrived.|was|were|我们到时图书馆已关闭。|过去见闻搭配was|时间回忆|rt52-904\n5|2|She is the nurse _ taught us.|who|which|她是教过我们的护士。|描述人物时用who|认出人物|rt52-905\n5|2|The crab looks bigger _ before.|than|then|那只螃蟹看起来比以前大。|比从前用than|观察变化|rt52-906\n5|2|They asked _ to design a flag again.|us|we|他们请我们再设计旗帜一次。|谁会帮忙要用宾格|帮忙转述|rt52-907\n5|2|We hope we can _ the rocks soon.|sort|sorts|希望我们很快能给岩石分类。|主语是我们用动词原形|共同计划|rt52-908\n5|2|The frogs _ resting when I came.|were|was|我来时青蛙们在休息。|听说发生在当时用were|动作进行|rt52-909\n5|2|If we _ time, we will check the rope.|have|has|有时间我们就检查绳子。|如果有时间用if加现在时|条件安排|rt52-900\n5|2|Do you mind _ rocks again?|comparing|compare|介意再比较岩石一次吗？|mind后接动名词|实验请求|rt52-901\n5|2|We can rest after _ the room.|cleaning|cleans|打扫房间之后能休息。|在做某事之后用after加动名词|时间先后|rt52-902\n5|2|Is this the picture _ you lost?|that|who|这就是你丢的画吗？|关系代词修饰物品用that|物品认领|rt52-903\n5|2|The gate _ closed when we arrived.|was|were|我们到时大门已关闭。|过去见闻搭配was|时间回忆|rt52-904\n5|2|She is the runner _ taught us.|who|which|她是教过我们的跑步选手。|描述人物时用who|认出人物|rt52-905\n5|2|The ferry looks bigger _ before.|than|then|那艘渡轮看起来比以前大。|比从前用than|观察变化|rt52-906\n5|2|They asked _ to wash the cups again.|us|we|他们请我们再洗杯子一次。|谁会帮忙要用宾格|帮忙转述|rt52-907\n5|2|We hope we can _ bikes soon.|repair|repairs|希望我们很快能修理自行车。|主语是我们用动词原形|共同计划|rt52-908\n5|2|The chicks _ resting when I came.|were|was|我来时小鸡们在休息。|听说发生在当时用were|动作进行|rt52-909\n5|2|If we _ time, we will carry the box.|have|has|有时间我们就搬箱子。|如果有时间用if加现在时|条件安排|rt52-900\n5|2|Do you mind _ the sound again?|recording|record|介意再录音一次吗？|mind后接动名词|实验请求|rt52-901\n5|2|We can rest after _ the beach.|cleaning|cleans|清理海滩之后能休息。|在做某事之后用after加动名词|时间先后|rt52-902\n5|2|Is this the badge _ you lost?|that|who|这就是你丢的徽章吗？|关系代词修饰物品用that|物品认领|rt52-903\n5|2|The shop _ closed when we arrived.|was|were|我们到时商店已关闭。|过去见闻搭配was|时间回忆|rt52-904\n5|2|She is the doctor _ taught us.|who|which|她是教过我们的医生。|描述人物时用who|认出人物|rt52-905\n5|2|The canoe looks bigger _ before.|than|then|那艘独木舟看起来比以前大。|比从前用than|观察变化|rt52-906\n5|2|They asked _ to share a story again.|us|we|他们请我们再分享故事一次。|谁会帮忙要用宾格|帮忙转述|rt52-907\n5|2|We hope we can _ the moon soon.|study|studies|希望我们很快能研究月球。|主语是我们用动词原形|共同计划|rt52-908\n5|2|The penguins _ resting when I came.|were|was|我来时企鹅们在休息。|听说发生在当时用were|动作进行|rt52-909\n5|2|If we _ time, we will count the seals.|have|has|有时间我们就数海豹。|如果有时间用if加现在时|条件安排|rt52-900\n5|2|Do you mind _ the date again?|recording|record|介意再记录日期一次吗？|mind后接动名词|实验请求|rt52-901\n5|2|We can rest after _ a game.|organizing|organizes|组织游戏之后能休息。|在做某事之后用after加动名词|时间先后|rt52-902\n5|2|Is this the glove _ you lost?|that|who|这就是你丢的手套吗？|关系代词修饰物品用that|物品认领|rt52-903\n5|2|The farm _ closed when we arrived.|was|were|我们到时农场已关闭。|过去见闻搭配was|时间回忆|rt52-904\n5|2|She is the dancer _ taught us.|who|which|她是教过我们的舞者。|描述人物时用who|认出人物|rt52-905\n5|2|The sailboat looks bigger _ before.|than|then|那艘帆船看起来比以前大。|比从前用than|观察变化|rt52-906\n5|2|They asked _ to repair the bike again.|us|we|他们请我们再修自行车一次。|谁会帮忙要用宾格|帮忙转述|rt52-907\n5|2|We hope we can _ the beach soon.|clean|cleans|希望我们很快能清理海滩。|主语是我们用动词原形|共同计划|rt52-908\n5|2|The owls _ resting when I came.|were|was|我来时猫头鹰们在休息。|听说发生在当时用were|动作进行|rt52-909\n5|2|If we _ time, we will draw a whale.|have|has|有时间我们就画鲸鱼。|如果有时间用if加现在时|条件安排|rt52-900\n5|2|Do you mind _ a seed again?|planting|plant|介意再播种一次吗？|mind后接动名词|实验请求|rt52-901\n5|2|We can rest after _ the bags.|packing|packs|打包行李之后能休息。|在做某事之后用after加动名词|时间先后|rt52-902\n5|2|Is this the eraser _ you lost?|that|who|这就是你丢的橡皮吗？|关系代词修饰物品用that|物品认领|rt52-903\n5|2|The hotel _ closed when we arrived.|was|were|我们到时酒店已关闭。|过去见闻搭配was|时间回忆|rt52-904\n5|2|She is the worker _ taught us.|who|which|她是教过我们的工人。|描述人物时用who|认出人物|rt52-905\n5|2|The sail looks bigger _ before.|than|then|那张船帆看起来比以前大。|比从前用than|观察变化|rt52-906\n5|2|They asked _ to welcome the team again.|us|we|他们请我们再迎接队伍一次。|谁会帮忙要用宾格|帮忙转述|rt52-907\n5|2|We hope we can _ the level soon.|mark|marks|希望我们很快能标记水位。|主语是我们用动词原形|共同计划|rt52-908\n5|2|The bears _ resting when I came.|were|was|我来时熊们在休息。|听说发生在当时用were|动作进行|rt52-909\n5|2|If we _ time, we will paint a sunset.|have|has|有时间我们就画日落。|如果有时间用if加现在时|条件安排|rt52-900\n5|2|Do you mind _ the box again?|weighing|weigh|介意再给箱子称重一次吗？|mind后接动名词|实验请求|rt52-901\n5|2|We can rest after _ water.|saving|saves|节约用水之后能休息。|在做某事之后用after加动名词|时间先后|rt52-902\n5|2|Is this the lantern _ you lost?|that|who|这就是你丢的灯笼吗？|关系代词修饰物品用that|物品认领|rt52-903\n5|2|The clinic _ closed when we arrived.|was|were|我们到时诊所已关闭。|过去见闻搭配was|时间回忆|rt52-904\n5|2|She is the reporter _ taught us.|who|which|她是教过我们的记者。|描述人物时用who|认出人物|rt52-905\n5|2|The fin looks bigger _ before.|than|then|那片鱼鳍看起来比以前大。|比从前用than|观察变化|rt52-906\n5|2|They asked _ to check the time again.|us|we|他们请我们再核对时间一次。|谁会帮忙要用宾格|帮忙转述|rt52-907\n5|2|We hope we can _ a cell soon.|draw|draws|希望我们很快能画细胞。|主语是我们用动词原形|共同计划|rt52-908\n5|2|The elephants _ resting when I came.|were|was|我来时大象们在休息。|听说发生在当时用were|动作进行|rt52-909\n5|2|If we _ time, we will copy the chart.|have|has|有时间我们就抄录图表。|如果有时间用if加现在时|条件安排|rt52-900\n5|2|Do you mind _ the idea again?|testing|test|介意再检验想法一次吗？|mind后接动名词|实验请求|rt52-901\n5|2|We can rest after _ the trash.|sorting|sorts|分类垃圾之后能休息。|在做某事之后用after加动名词|时间先后|rt52-902\n5|2|Is this the pencil case _ you lost?|that|who|这就是你丢的铅笔盒吗？|关系代词修饰物品用that|物品认领|rt52-903\n5|2|The pier _ closed when we arrived.|was|were|我们到时栈桥已关闭。|过去见闻搭配was|时间回忆|rt52-904\n5|2|She is the pilot _ taught us.|who|which|她是教过我们的飞行员。|描述人物时用who|认出人物|rt52-905\n5|2|The bay looks bigger _ before.|than|then|那处海湾看起来比以前大。|比从前用than|观察变化|rt52-906\n5|2|They asked _ to test the light again.|us|we|他们请我们再测试灯光一次。|谁会帮忙要用宾格|帮忙转述|rt52-907\n5|2|We hope we can _ a seed soon.|plant|plants|希望我们很快能播种。|主语是我们用动词原形|共同计划|rt52-908\n5|2|The lions _ resting when I came.|were|was|我来时狮子们在休息。|听说发生在当时用were|动作进行|rt52-909\n5|2|If we _ time, we will clean the deck.|have|has|有时间我们就打扫甲板。|如果有时间用if加现在时|条件安排|rt52-900\n5|2|Do you mind _ the scale again?|checking|check|介意再检查秤一次吗？|mind后接动名词|实验请求|rt52-901\n5|2|We can rest after _ flowers.|growing|grows|种花之后能休息。|在做某事之后用after加动名词|时间先后|rt52-902\n5|2|Is this the brush _ you lost?|that|who|这就是你丢的画笔吗？|关系代词修饰物品用that|物品认领|rt52-903\n5|2|The school _ closed when we arrived.|was|were|我们到时学校已关闭。|过去见闻搭配was|时间回忆|rt52-904\n5|2|She is the driver _ taught us.|who|which|她是教过我们的司机。|描述人物时用who|认出人物|rt52-905\n5|2|The cliff looks bigger _ before.|than|then|那处悬崖看起来比以前大。|比从前用than|观察变化|rt52-906\n5|2|They asked _ to record the score again.|us|we|他们请我们再记录比分一次。|谁会帮忙要用宾格|帮忙转述|rt52-907\n5|2|We hope we can _ animals soon.|protect|protects|希望我们很快能保护动物。|主语是我们用动词原形|共同计划|rt52-908\n5|2|The seals _ resting when I came.|were|was|我来时海豹们在休息。|听说发生在当时用were|动作进行|rt52-909\n5|2|If we _ time, we will check the wind.|have|has|有时间我们就查看风向。|如果有时间用if加现在时|条件安排|rt52-900\n5|2|Do you mind _ the seeds again?|counting|count|介意再数种子一次吗？|mind后接动名词|实验请求|rt52-901\n5|2|We can rest after _ rainwater.|collecting|collects|收集雨水之后能休息。|在做某事之后用after加动名词|时间先后|rt52-902\n5|2|Is this the stamp _ you lost?|that|who|这就是你丢的邮票吗？|关系代词修饰物品用that|物品认领|rt52-903\n5|2|The zoo _ closed when we arrived.|was|were|我们到时动物园已关闭。|过去见闻搭配was|时间回忆|rt52-904\n5|2|She is the teacher _ taught us.|who|which|她是教过我们的老师。|描述人物时用who|认出人物|rt52-905\n5|2|The starfish looks bigger _ before.|than|then|那只海星看起来比以前大。|比从前用than|观察变化|rt52-906\n5|2|They asked _ to collect the keys again.|us|we|他们请我们再收集钥匙一次。|谁会帮忙要用宾格|帮忙转述|rt52-907\n5|2|We hope we can _ flowers soon.|grow|grows|希望我们很快能种花。|主语是我们用动词原形|共同计划|rt52-908\n5|2|The birds _ resting when I came.|were|was|我来时鸟们在休息。|听说发生在当时用were|动作进行|rt52-909\n5|2|If we _ time, we will collect shells.|have|has|有时间我们就收集贝壳。|如果有时间用if加现在时|条件安排|rt52-900\n5|2|Do you mind _ the soil again?|checking|check|介意再检查土壤一次吗？|mind后接动名词|实验请求|rt52-901\n5|2|We can rest after _ the guide.|calling|calls|联系向导之后能休息。|在做某事之后用after加动名词|时间先后|rt52-902\n5|2|Is this the ruler _ you lost?|that|who|这就是你丢的尺子吗？|关系代词修饰物品用that|物品认领|rt52-903\n5|2|The harbor _ closed when we arrived.|was|were|我们到时港口已关闭。|过去见闻搭配was|时间回忆|rt52-904\n5|2|She is the firefighter _ taught us.|who|which|她是教过我们的消防员。|描述人物时用who|认出人物|rt52-905\n5|2|The pearl looks bigger _ before.|than|then|那颗珍珠看起来比以前大。|比从前用than|观察变化|rt52-906\n5|2|They asked _ to finish the job again.|us|we|他们请我们再完成任务一次。|谁会帮忙要用宾格|帮忙转述|rt52-907\n5|2|We hope we can _ bottles soon.|recycle|recycles|希望我们很快能回收瓶子。|主语是我们用动词原形|共同计划|rt52-908\n5|2|The snakes _ resting when I came.|were|was|我来时蛇们在休息。|听说发生在当时用were|动作进行|rt52-909\n5|2|If we _ time, we will study a shell.|have|has|有时间我们就研究贝壳。|如果有时间用if加现在时|条件安排|rt52-900\n5|2|Do you mind _ the wheel again?|testing|test|介意再测试车轮一次吗？|mind后接动名词|实验请求|rt52-901\n5|2|We can rest after _ a tree.|planting|plants|种树之后能休息。|在做某事之后用after加动名词|时间先后|rt52-902\n5|2|Is this the pen _ you lost?|that|who|这就是你丢的钢笔吗？|关系代词修饰物品用that|物品认领|rt52-903\n5|2|The theater _ closed when we arrived.|was|were|我们到时剧院已关闭。|过去见闻搭配was|时间回忆|rt52-904\n5|2|She is the artist _ taught us.|who|which|她是教过我们的画家。|描述人物时用who|认出人物|rt52-905\n5|2|The cave looks bigger _ before.|than|then|那个洞穴看起来比以前大。|比从前用than|观察变化|rt52-906\n5|2|They asked _ to tidy the desks again.|us|we|他们请我们再整理桌子一次。|谁会帮忙要用宾格|帮忙转述|rt52-907\n5|2|We hope we can _ a magnet soon.|test|tests|希望我们很快能测试磁铁。|主语是我们用动词原形|共同计划|rt52-908\n5|2|The hens _ resting when I came.|were|was|我来时母鸡们在休息。|听说发生在当时用were|动作进行|rt52-909\n5|2|If we _ time, we will build a model.|have|has|有时间我们就制作模型。|如果有时间用if加现在时|条件安排|rt52-900\n5|2|Do you mind _ the lamp again?|moving|move|介意再移动台灯一次吗？|mind后接动名词|实验请求|rt52-901\n5|2|We can rest after _ the list.|checking|checks|核对清单之后能休息。|在做某事之后用after加动名词|时间先后|rt52-902\n5|2|Is this the coat _ you lost?|that|who|这就是你丢的外套吗？|关系代词修饰物品用that|物品认领|rt52-903\n5|2|The playground _ closed when we arrived.|was|were|我们到时操场已关闭。|过去见闻搭配was|时间回忆|rt52-904\n5|2|She is the farmer _ taught us.|who|which|她是教过我们的农民。|描述人物时用who|认出人物|rt52-905\n5|2|The lighthouse looks bigger _ before.|than|then|那座灯塔看起来比以前大。|比从前用than|观察变化|rt52-906\n5|2|They asked _ to call the guide again.|us|we|他们请我们再联系向导一次。|谁会帮忙要用宾格|帮忙转述|rt52-907\n5|2|We hope we can _ up litter soon.|pick|picks|希望我们很快能捡垃圾。|主语是我们用动词原形|共同计划|rt52-908\n5|2|The kittens _ resting when I came.|were|was|我来时小猫们在休息。|听说发生在当时用were|动作进行|rt52-909\n5|2|If we _ time, we will test the radio.|have|has|有时间我们就测试电台。|如果有时间用if加现在时|条件安排|rt52-900\n5|2|Do you mind _ a flower again?|sketching|sketch|介意再画花的草图一次吗？|mind后接动名词|实验请求|rt52-901\n6|0|I _ the lamp twice yesterday.|moved|moves|我昨天移动台灯两次。|刚才做过用过去时|实验复核|rt60-900\n6|0|Call me as _ as you measure the tail.|soon|early|你一测量尾巴就给我打电话。|一做完就用as soon as|观察顺序|rt60-901\n6|0|We volunteered _ pick up litter.|to|for|我们自愿捡垃圾。|自愿做用volunteer to|主动承担|rt60-902\n6|0|Do you know _ the station is open?|if|whose|你知道车站是否开放吗？|是否用if引出完整句|询问安排|rt60-903\n6|0|Can you tell me where my pencil case _?|is|am|能告诉我铅笔盒在哪儿吗？|宾语从句要用陈述语序|失物追踪|rt60-904\n6|0|I remember _ a ferry near here.|seeing|see|我记得在附近见过渡轮。|能否记得用remember doing|细节回忆|rt60-905\n6|0|Most of the kittens _ still asleep.|were|was|大多数小猫当时还在睡觉。|过去的复数主语用were|观察记录|rt60-906\n6|0|Would you _ to meet a local guide?|like|likes|你想见当地的导游吗？|愿意做某事用would like|采访意愿|rt60-907\n6|0|We did not _ leaves until noon.|collect|collects|我们到中午才收集树叶。|过去否定后用动词原形|过去否定|rt60-908\n6|0|We do not need _ more dumplings.|any|no|我们不用再买饺子了。|不再需要更多用any more|选择数量|rt60-909\n6|0|I _ rocks twice yesterday.|compared|compares|我昨天比较岩石两次。|刚才做过用过去时|实验复核|rt60-900\n6|0|Call me as _ as you collect shells.|soon|early|你一收集贝壳就给我打电话。|一做完就用as soon as|观察顺序|rt60-901\n6|0|We volunteered _ send a note.|to|for|我们自愿送便条。|自愿做用volunteer to|主动承担|rt60-902\n6|0|Do you know _ the classroom is open?|if|whose|你知道教室是否开放吗？|是否用if引出完整句|询问安排|rt60-903\n6|0|Can you tell me where my cap _?|is|am|能告诉我帽子在哪儿吗？|宾语从句要用陈述语序|失物追踪|rt60-904\n6|0|I remember _ a crab near here.|seeing|see|我记得在附近见过螃蟹。|能否记得用remember doing|细节回忆|rt60-905\n6|0|Most of the kangaroos _ still asleep.|were|was|大多数袋鼠当时还在睡觉。|过去的复数主语用were|观察记录|rt60-906\n6|0|Would you _ to meet a local vet?|like|likes|你想见当地的兽医吗？|愿意做某事用would like|采访意愿|rt60-907\n6|0|We did not _ the votes until noon.|count|counts|我们到中午才计票。|过去否定后用动词原形|过去否定|rt60-908\n6|0|We do not need _ more plums.|any|no|我们不用再买李子了。|不再需要更多用any more|选择数量|rt60-909\n6|0|I _ the wheel twice yesterday.|tested|tests|我昨天测试车轮两次。|刚才做过用过去时|实验复核|rt60-900\n6|0|Call me as _ as you listen to birds.|soon|early|你一听鸟叫就给我打电话。|一做完就用as soon as|观察顺序|rt60-901\n6|0|We volunteered _ clean the beach.|to|for|我们自愿清理海滩。|自愿做用volunteer to|主动承担|rt60-902\n6|0|Do you know _ the gate is open?|if|whose|你知道大门是否开放吗？|是否用if引出完整句|询问安排|rt60-903\n6|0|Can you tell me where my map _?|is|am|能告诉我地图在哪儿吗？|宾语从句要用陈述语序|失物追踪|rt60-904\n6|0|I remember _ an island near here.|seeing|see|我记得在附近见过岛。|能否记得用remember doing|细节回忆|rt60-905\n6|0|Most of the hamsters _ still asleep.|were|was|大多数仓鼠当时还在睡觉。|过去的复数主语用were|观察记录|rt60-906\n6|0|Would you _ to meet a local singer?|like|likes|你想见当地的歌手吗？|愿意做某事用would like|采访意愿|rt60-907\n6|0|We did not _ a whale until noon.|draw|draws|我们到中午才画鲸鱼。|过去否定后用动词原形|过去否定|rt60-908\n6|0|We do not need _ more bananas.|any|no|我们不用再买香蕉了。|不再需要更多用any more|选择数量|rt60-909\n6|0|I _ the idea twice yesterday.|tested|tests|我昨天检验想法两次。|刚才做过用过去时|实验复核|rt60-900\n6|0|Call me as _ as you study the stars.|soon|early|你一研究星星就给我打电话。|一做完就用as soon as|观察顺序|rt60-901\n6|0|We volunteered _ borrow a book.|to|for|我们自愿借书。|自愿做用volunteer to|主动承担|rt60-902\n6|0|Do you know _ the tower is open?|if|whose|你知道塔是否开放吗？|是否用if引出完整句|询问安排|rt60-903\n6|0|Can you tell me where my scarf _?|is|am|能告诉我围巾在哪儿吗？|宾语从句要用陈述语序|失物追踪|rt60-904\n6|0|I remember _ a sailboat near here.|seeing|see|我记得在附近见过帆船。|能否记得用remember doing|细节回忆|rt60-905\n6|0|Most of the ducks _ still asleep.|were|was|大多数鸭子当时还在睡觉。|过去的复数主语用were|观察记录|rt60-906\n6|0|Would you _ to meet a local pilot?|like|likes|你想见当地的飞行员吗？|愿意做某事用would like|采访意愿|rt60-907\n6|0|We did not _ a raft until noon.|test|tests|我们到中午才测试木筏。|过去否定后用动词原形|过去否定|rt60-908\n6|0|We do not need _ more mangoes.|any|no|我们不用再买芒果了。|不再需要更多用any more|选择数量|rt60-909\n6|0|I _ the water twice yesterday.|tested|tests|我昨天检测水质两次。|刚才做过用过去时|实验复核|rt60-900\n6|0|Call me as _ as you check the wind.|soon|early|你一查看风向就给我打电话。|一做完就用as soon as|观察顺序|rt60-901\n6|0|We volunteered _ save energy.|to|for|我们自愿节约能源。|自愿做用volunteer to|主动承担|rt60-902\n6|0|Do you know _ the market is open?|if|whose|你知道市场是否开放吗？|是否用if引出完整句|询问安排|rt60-903\n6|0|Can you tell me where my rope _?|is|am|能告诉我绳子在哪儿吗？|宾语从句要用陈述语序|失物追踪|rt60-904\n6|0|I remember _ an anchor near here.|seeing|see|我记得在附近见过船锚。|能否记得用remember doing|细节回忆|rt60-905\n6|0|Most of the camels _ still asleep.|were|was|大多数骆驼当时还在睡觉。|过去的复数主语用were|观察记录|rt60-906\n6|0|Would you _ to meet a local engineer?|like|likes|你想见当地的工程师吗？|愿意做某事用would like|采访意愿|rt60-907\n6|0|We did not _ the cups until noon.|wash|washes|我们到中午才洗杯子。|过去否定后用动词原形|过去否定|rt60-908\n6|0|We do not need _ more pancakes.|any|no|我们不用再买薄饼了。|不再需要更多用any more|选择数量|rt60-909\n6|0|I _ the scale twice yesterday.|checked|checks|我昨天检查秤两次。|刚才做过用过去时|实验复核|rt60-900\n6|0|Call me as _ as you test the radio.|soon|early|你一测试电台就给我打电话。|一做完就用as soon as|观察顺序|rt60-901\n6|0|We volunteered _ organize a game.|to|for|我们自愿组织游戏。|自愿做用volunteer to|主动承担|rt60-902\n6|0|Do you know _ the clinic is open?|if|whose|你知道诊所是否开放吗？|是否用if引出完整句|询问安排|rt60-903\n6|0|Can you tell me where my pencil _?|is|am|能告诉我铅笔在哪儿吗？|宾语从句要用陈述语序|失物追踪|rt60-904\n6|0|I remember _ a net near here.|seeing|see|我记得在附近见过渔网。|能否记得用remember doing|细节回忆|rt60-905\n6|0|Most of the monkeys _ still asleep.|were|was|大多数猴子当时还在睡觉。|过去的复数主语用were|观察记录|rt60-906\n6|0|Would you _ to meet a local firefighter?|like|likes|你想见当地的消防员吗？|愿意做某事用would like|采访意愿|rt60-907\n6|0|We did not _ the guide until noon.|call|calls|我们到中午才联系向导。|过去否定后用动词原形|过去否定|rt60-908\n6|0|We do not need _ more carrots.|any|no|我们不用再买胡萝卜了。|不再需要更多用any more|选择数量|rt60-909\n6|0|I _ petals twice yesterday.|counted|counts|我昨天数花瓣两次。|刚才做过用过去时|实验复核|rt60-900\n6|0|Call me as _ as you build a model.|soon|early|你一制作模型就给我打电话。|一做完就用as soon as|观察顺序|rt60-901\n6|0|We volunteered _ call the guide.|to|for|我们自愿联系向导。|自愿做用volunteer to|主动承担|rt60-902\n6|0|Do you know _ the museum is open?|if|whose|你知道博物馆是否开放吗？|是否用if引出完整句|询问安排|rt60-903\n6|0|Can you tell me where my sticker _?|is|am|能告诉我贴纸在哪儿吗？|宾语从句要用陈述语序|失物追踪|rt60-904\n6|0|I remember _ a whale near here.|seeing|see|我记得在附近见过鲸。|能否记得用remember doing|细节回忆|rt60-905\n6|0|Most of the chicks _ still asleep.|were|was|大多数小鸡当时还在睡觉。|过去的复数主语用were|观察记录|rt60-906\n6|0|Would you _ to meet a local runner?|like|likes|你想见当地的跑步选手吗？|愿意做某事用would like|采访意愿|rt60-907\n6|0|We did not _ the chart until noon.|copy|copies|我们到中午才抄录图表。|过去否定后用动词原形|过去否定|rt60-908\n6|0|We do not need _ more lemons.|any|no|我们不用再买柠檬了。|不再需要更多用any more|选择数量|rt60-909\n6|0|I _ shadows twice yesterday.|compared|compares|我昨天比较影子两次。|刚才做过用过去时|实验复核|rt60-900\n6|0|Call me as _ as you visit the bay.|soon|early|你一游览海湾就给我打电话。|一做完就用as soon as|观察顺序|rt60-901\n6|0|We volunteered _ welcome the team.|to|for|我们自愿迎接队伍。|自愿做用volunteer to|主动承担|rt60-902\n6|0|Do you know _ the bridge is open?|if|whose|你知道桥是否开放吗？|是否用if引出完整句|询问安排|rt60-903\n6|0|Can you tell me where my camera _?|is|am|能告诉我相机在哪儿吗？|宾语从句要用陈述语序|失物追踪|rt60-904\n6|0|I remember _ a dolphin near here.|seeing|see|我记得在附近见过海豚。|能否记得用remember doing|细节回忆|rt60-905\n6|0|Most of the parrots _ still asleep.|were|was|大多数鹦鹉当时还在睡觉。|过去的复数主语用were|观察记录|rt60-906\n6|0|Would you _ to meet a local artist?|like|likes|你想见当地的画家吗？|愿意做某事用would like|采访意愿|rt60-907\n6|0|We did not _ a shell until noon.|study|studies|我们到中午才研究贝壳。|过去否定后用动词原形|过去否定|rt60-908\n6|0|We do not need _ more oranges.|any|no|我们不用再买橙子了。|不再需要更多用any more|选择数量|rt60-909\n6|0|I _ a shadow twice yesterday.|traced|traces|我昨天描画影子两次。|刚才做过用过去时|实验复核|rt60-900\n6|0|Call me as _ as you check the map.|soon|early|你一核对地图就给我打电话。|一做完就用as soon as|观察顺序|rt60-901\n6|0|We volunteered _ repair bikes.|to|for|我们自愿修理自行车。|自愿做用volunteer to|主动承担|rt60-902\n6|0|Do you know _ the pool is open?|if|whose|你知道水池是否开放吗？|是否用if引出完整句|询问安排|rt60-903\n6|0|Can you tell me where my glove _?|is|am|能告诉我手套在哪儿吗？|宾语从句要用陈述语序|失物追踪|rt60-904\n6|0|I remember _ a flag near here.|seeing|see|我记得在附近见过旗帜。|能否记得用remember doing|细节回忆|rt60-905\n6|0|Most of the wolves _ still asleep.|were|was|大多数狼当时还在睡觉。|过去的复数主语用were|观察记录|rt60-906\n6|0|Would you _ to meet a local designer?|like|likes|你想见当地的设计师吗？|愿意做某事用would like|采访意愿|rt60-907\n6|0|We did not _ the ball until noon.|pass|passes|我们到中午才传球。|过去否定后用动词原形|过去否定|rt60-908\n6|0|We do not need _ more cherries.|any|no|我们不用再买樱桃了。|不再需要更多用any more|选择数量|rt60-909\n6|0|I _ a cell twice yesterday.|drew|draws|我昨天画细胞两次。|刚才做过用过去时|实验复核|rt60-900\n6|0|Call me as _ as you follow the path.|soon|early|你一沿小路走就给我打电话。|一做完就用as soon as|观察顺序|rt60-901\n6|0|We volunteered _ grow flowers.|to|for|我们自愿种花。|自愿做用volunteer to|主动承担|rt60-902\n6|0|Do you know _ the cafe is open?|if|whose|你知道咖啡馆是否开放吗？|是否用if引出完整句|询问安排|rt60-903\n6|0|Can you tell me where my ribbon _?|is|am|能告诉我丝带在哪儿吗？|宾语从句要用陈述语序|失物追踪|rt60-904\n6|0|I remember _ a shell near here.|seeing|see|我记得在附近见过贝壳。|能否记得用remember doing|细节回忆|rt60-905\n6|0|Most of the otters _ still asleep.|were|was|大多数水獭当时还在睡觉。|过去的复数主语用were|观察记录|rt60-906\n6|0|Would you _ to meet a local cook?|like|likes|你想见当地的厨师吗？|愿意做某事用would like|采访意愿|rt60-907\n6|0|We did not _ shells until noon.|collect|collects|我们到中午才收集贝壳。|过去否定后用动词原形|过去否定|rt60-908\n6|0|We do not need _ more eggs.|any|no|我们不用再买鸡蛋了。|不再需要更多用any more|选择数量|rt60-909\n6|0|I _ a seed twice yesterday.|planted|plants|我昨天播种两次。|刚才做过用过去时|实验复核|rt60-900\n6|0|Call me as _ as you collect leaves.|soon|early|你一收集树叶就给我打电话。|一做完就用as soon as|观察顺序|rt60-901\n6|0|We volunteered _ watch birds.|to|for|我们自愿观察鸟类。|自愿做用volunteer to|主动承担|rt60-902\n6|0|Do you know _ the village is open?|if|whose|你知道村庄是否开放吗？|是否用if引出完整句|询问安排|rt60-903\n6|0|Can you tell me where my card _?|is|am|能告诉我卡片在哪儿吗？|宾语从句要用陈述语序|失物追踪|rt60-904\n6|0|I remember _ a raft near here.|seeing|see|我记得在附近见过木筏。|能否记得用remember doing|细节回忆|rt60-905\n6|0|Most of the seals _ still asleep.|were|was|大多数海豹当时还在睡觉。|过去的复数主语用were|观察记录|rt60-906\n6|0|Would you _ to meet a local painter?|like|likes|你想见当地的油画家吗？|愿意做某事用would like|采访意愿|rt60-907\n6|0|We did not _ a wave until noon.|draw|draws|我们到中午才画海浪。|过去否定后用动词原形|过去否定|rt60-908\n6|0|We do not need _ more pears.|any|no|我们不用再买梨了。|不再需要更多用any more|选择数量|rt60-909\n6|0|I _ the seeds twice yesterday.|counted|counts|我昨天数种子两次。|刚才做过用过去时|实验复核|rt60-900\n6|0|Call me as _ as you draw a wave.|soon|early|你一画海浪就给我打电话。|一做完就用as soon as|观察顺序|rt60-901\n6|0|We volunteered _ repair the bike.|to|for|我们自愿修自行车。|自愿做用volunteer to|主动承担|rt60-902\n6|0|Do you know _ the bakery is open?|if|whose|你知道面包店是否开放吗？|是否用if引出完整句|询问安排|rt60-903\n6|0|Can you tell me where my bag _?|is|am|能告诉我包在哪儿吗？|宾语从句要用陈述语序|失物追踪|rt60-904\n6|0|I remember _ a cabin near here.|seeing|see|我记得在附近见过船舱。|能否记得用remember doing|细节回忆|rt60-905\n6|0|Most of the puppies _ still asleep.|were|was|大多数小狗当时还在睡觉。|过去的复数主语用were|观察记录|rt60-906\n6|0|Would you _ to meet a local nurse?|like|likes|你想见当地的护士吗？|愿意做某事用would like|采访意愿|rt60-907\n6|0|We did not _ the group until noon.|lead|leads|我们到中午才带队。|过去否定后用动词原形|过去否定|rt60-908\n6|0|We do not need _ more strawberries.|any|no|我们不用再买草莓了。|不再需要更多用any more|选择数量|rt60-909\n6|0|I _ the sound twice yesterday.|recorded|records|我昨天录音两次。|刚才做过用过去时|实验复核|rt60-900\n6|0|Call me as _ as you measure a leaf.|soon|early|你一测量叶子就给我打电话。|一做完就用as soon as|观察顺序|rt60-901\n6|0|We volunteered _ plan a trip.|to|for|我们自愿规划旅行。|自愿做用volunteer to|主动承担|rt60-902\n6|0|Do you know _ the school is open?|if|whose|你知道学校是否开放吗？|是否用if引出完整句|询问安排|rt60-903\n6|0|Can you tell me where my compass _?|is|am|能告诉我指南针在哪儿吗？|宾语从句要用陈述语序|失物追踪|rt60-904\n6|0|I remember _ a cave near here.|seeing|see|我记得在附近见过洞穴。|能否记得用remember doing|细节回忆|rt60-905\n6|0|Most of the giraffes _ still asleep.|were|was|大多数长颈鹿当时还在睡觉。|过去的复数主语用were|观察记录|rt60-906\n6|0|Would you _ to meet a local coach?|like|likes|你想见当地的教练吗？|愿意做某事用would like|采访意愿|rt60-907\n6|0|We did not _ the radio until noon.|test|tests|我们到中午才测试电台。|过去否定后用动词原形|过去否定|rt60-908\n6|0|We do not need _ more melons.|any|no|我们不用再买甜瓜了。|不再需要更多用any more|选择数量|rt60-909\n6|0|I _ the level twice yesterday.|marked|marks|我昨天标记水位两次。|刚才做过用过去时|实验复核|rt60-900\n6|0|Call me as _ as you watch the tide.|soon|early|你一观察潮汐就给我打电话。|一做完就用as soon as|观察顺序|rt60-901\n6|0|We volunteered _ protect animals.|to|for|我们自愿保护动物。|自愿做用volunteer to|主动承担|rt60-902\n6|0|Do you know _ the playground is open?|if|whose|你知道操场是否开放吗？|是否用if引出完整句|询问安排|rt60-903\n6|0|Can you tell me where my badge _?|is|am|能告诉我徽章在哪儿吗？|宾语从句要用陈述语序|失物追踪|rt60-904\n6|0|I remember _ a wave near here.|seeing|see|我记得在附近见过海浪。|能否记得用remember doing|细节回忆|rt60-905\n6|0|Most of the horses _ still asleep.|were|was|大多数马当时还在睡觉。|过去的复数主语用were|观察记录|rt60-906\n6|0|Would you _ to meet a local inventor?|like|likes|你想见当地的发明家吗？|愿意做某事用would like|采访意愿|rt60-907\n6|0|We did not _ the desks until noon.|tidy|tidies|我们到中午才整理桌子。|过去否定后用动词原形|过去否定|rt60-908\n6|0|We do not need _ more coconuts.|any|no|我们不用再买椰子了。|不再需要更多用any more|选择数量|rt60-909\n6|0|I _ the box twice yesterday.|weighed|weighs|我昨天给箱子称重两次。|刚才做过用过去时|实验复核|rt60-900\n6|0|Call me as _ as you clean the deck.|soon|early|你一打扫甲板就给我打电话。|一做完就用as soon as|观察顺序|rt60-901\n6|0|We volunteered _ pass the ball.|to|for|我们自愿传球。|自愿做用volunteer to|主动承担|rt60-902\n6|0|Do you know _ the zoo is open?|if|whose|你知道动物园是否开放吗？|是否用if引出完整句|询问安排|rt60-903\n6|0|Can you tell me where my coat _?|is|am|能告诉我外套在哪儿吗？|宾语从句要用陈述语序|失物追踪|rt60-904\n6|0|I remember _ a canoe near here.|seeing|see|我记得在附近见过独木舟。|能否记得用remember doing|细节回忆|rt60-905\n6|0|Most of the birds _ still asleep.|were|was|大多数鸟当时还在睡觉。|过去的复数主语用were|观察记录|rt60-906\n6|0|Would you _ to meet a local reporter?|like|likes|你想见当地的记者吗？|愿意做某事用would like|采访意愿|rt60-907\n6|0|We did not _ the deck until noon.|clean|cleans|我们到中午才打扫甲板。|过去否定后用动词原形|过去否定|rt60-908\n6|0|We do not need _ more peaches.|any|no|我们不用再买桃子了。|不再需要更多用any more|选择数量|rt60-909\n6|0|I _ the clouds twice yesterday.|watched|watches|我昨天观察云朵两次。|刚才做过用过去时|实验复核|rt60-900\n6|0|Call me as _ as you test a raft.|soon|early|你一测试木筏就给我打电话。|一做完就用as soon as|观察顺序|rt60-901\n6|0|We volunteered _ wash the cups.|to|for|我们自愿洗杯子。|自愿做用volunteer to|主动承担|rt60-902\n6|0|Do you know _ the beach is open?|if|whose|你知道海滩是否开放吗？|是否用if引出完整句|询问安排|rt60-903\n6|0|Can you tell me where my notebook _?|is|am|能告诉我笔记本在哪儿吗？|宾语从句要用陈述语序|失物追踪|rt60-904\n6|0|I remember _ a reef near here.|seeing|see|我记得在附近见过礁石。|能否记得用remember doing|细节回忆|rt60-905\n6|0|Most of the frogs _ still asleep.|were|was|大多数青蛙当时还在睡觉。|过去的复数主语用were|观察记录|rt60-906\n6|0|Would you _ to meet a local farmer?|like|likes|你想见当地的农民吗？|愿意做某事用would like|采访意愿|rt60-907\n6|0|We did not _ the boats until noon.|count|counts|我们到中午才数小船。|过去否定后用动词原形|过去否定|rt60-908\n6|0|We do not need _ more cucumbers.|any|no|我们不用再买黄瓜了。|不再需要更多用any more|选择数量|rt60-909\n6|0|I _ the sky twice yesterday.|studied|studies|我昨天研究天空两次。|刚才做过用过去时|实验复核|rt60-900\n6|0|Call me as _ as you count the boats.|soon|early|你一数小船就给我打电话。|一做完就用as soon as|观察顺序|rt60-901\n6|0|We volunteered _ lead the group.|to|for|我们自愿带队。|自愿做用volunteer to|主动承担|rt60-902\n6|0|Do you know _ the cave is open?|if|whose|你知道洞穴是否开放吗？|是否用if引出完整句|询问安排|rt60-903\n6|0|Can you tell me where my box _?|is|am|能告诉我盒子在哪儿吗？|宾语从句要用陈述语序|失物追踪|rt60-904\n6|0|I remember _ a seal near here.|seeing|see|我记得在附近见过海豹。|能否记得用remember doing|细节回忆|rt60-905\n6|0|Most of the foxes _ still asleep.|were|was|大多数狐狸当时还在睡觉。|过去的复数主语用were|观察记录|rt60-906\n6|0|Would you _ to meet a local sailor?|like|likes|你想见当地的水手吗？|愿意做某事用would like|采访意愿|rt60-907\n6|0|We did not _ lunch until noon.|prepare|prepares|我们到中午才准备午餐。|过去否定后用动词原形|过去否定|rt60-908\n6|0|We do not need _ more cakes.|any|no|我们不用再买蛋糕了。|不再需要更多用any more|选择数量|rt60-909\n6|0|I _ the fish twice yesterday.|measured|measures|我昨天测量鱼身两次。|刚才做过用过去时|实验复核|rt60-900\n6|0|Call me as _ as you name the boat.|soon|early|你一给船取名就给我打电话。|一做完就用as soon as|观察顺序|rt60-901\n6|0|We volunteered _ count the votes.|to|for|我们自愿计票。|自愿做用volunteer to|主动承担|rt60-902\n6|0|Do you know _ the aquarium is open?|if|whose|你知道水族馆是否开放吗？|是否用if引出完整句|询问安排|rt60-903\n6|0|Can you tell me where my stamp _?|is|am|能告诉我邮票在哪儿吗？|宾语从句要用陈述语序|失物追踪|rt60-904\n6|0|I remember _ a starfish near here.|seeing|see|我记得在附近见过海星。|能否记得用remember doing|细节回忆|rt60-905\n6|0|Most of the hens _ still asleep.|were|was|大多数母鸡当时还在睡觉。|过去的复数主语用were|观察记录|rt60-906\n6|0|Would you _ to meet a local writer?|like|likes|你想见当地的作家吗？|愿意做某事用would like|采访意愿|rt60-907\n6|0|We did not _ the score until noon.|record|records|我们到中午才记录比分。|过去否定后用动词原形|过去否定|rt60-908\n6|0|We do not need _ more potatoes.|any|no|我们不用再买土豆了。|不再需要更多用any more|选择数量|rt60-909\n6|0|I _ the moon twice yesterday.|studied|studies|我昨天研究月球两次。|刚才做过用过去时|实验复核|rt60-900\n6|0|Call me as _ as you count the crabs.|soon|early|你一数螃蟹就给我打电话。|一做完就用as soon as|观察顺序|rt60-901\n6|0|We volunteered _ prepare lunch.|to|for|我们自愿准备午餐。|自愿做用volunteer to|主动承担|rt60-902\n6|0|Do you know _ the harbor is open?|if|whose|你知道港口是否开放吗？|是否用if引出完整句|询问安排|rt60-903\n6|0|Can you tell me where my eraser _?|is|am|能告诉我橡皮在哪儿吗？|宾语从句要用陈述语序|失物追踪|rt60-904\n6|0|I remember _ a sail near here.|seeing|see|我记得在附近见过船帆。|能否记得用remember doing|细节回忆|rt60-905\n6|0|Most of the dogs _ still asleep.|were|was|大多数狗当时还在睡觉。|过去的复数主语用were|观察记录|rt60-906\n6|0|Would you _ to meet a local pianist?|like|likes|你想见当地的钢琴家吗？|愿意做某事用would like|采访意愿|rt60-907\n6|0|We did not _ the seals until noon.|count|counts|我们到中午才数海豹。|过去否定后用动词原形|过去否定|rt60-908\n6|0|We do not need _ more sandwiches.|any|no|我们不用再买三明治了。|不再需要更多用any more|选择数量|rt60-909\n6|0|I _ a magnet twice yesterday.|tested|tests|我昨天测试磁铁两次。|刚才做过用过去时|实验复核|rt60-900\n6|0|Call me as _ as you paint a sunset.|soon|early|你一画日落就给我打电话。|一做完就用as soon as|观察顺序|rt60-901\n6|1|Our guide asked _ to paint a sunset.|us|we|向导请我们画日落。|老师要求我们去做用ask us to|转述要求|rt61-900\n6|1|Both Mia and Leo _ to carry the flag.|plan|plans|米娅和利奥都计划举旗子。|由两人负责用both|分工协调|rt61-901\n6|1|Please explain _ to color the chart.|how|what|请说明怎样给图表上色。|解释怎样做用how to|研究方法|rt61-902\n6|1|If it rains, we will _ rainwater later.|collect|collects|如果下雨就晚点收集雨水。|计划将来用will加原形|未来条件|rt61-903\n6|1|Text me when you _ the classroom.|reach|reaches|到教室时给我发消息。|时间从句中用一般现在时|约会变更|rt61-904\n6|1|The towel _ I bought was very useful.|that|who|我买的毛巾很有用。|说清哪一件物品用that|修饰物品|rt61-905\n6|1|How many harbors _ you count yesterday?|did|does|昨天你数到多少座港口？|用过去时询问数量|远处观察|rt61-906\n6|1|When _ the worker start working here?|did|does|那位工人何时来这工作的？|过去的经历用did|职业访谈|rt61-907\n6|1|We saw as _ seals as last time.|many|much|我们见到的海豹和上次一样多。|复数名词前面用as many|比较描述|rt61-908\n6|1|I was late _ I had to carry the box.|because|of|我因要搬箱子而迟到。|引出完整原因用because|解释原因|rt61-909\n6|1|Our guide asked _ to count the seals.|us|we|向导请我们数海豹。|老师要求我们去做用ask us to|转述要求|rt61-900\n6|1|Both Mia and Leo _ to print the map.|plan|plans|米娅和利奥都计划打印地图。|由两人负责用both|分工协调|rt61-901\n6|1|Please explain _ to weigh the box.|how|what|请说明怎样给箱子称重。|解释怎样做用how to|研究方法|rt61-902\n6|1|If it rains, we will _ water later.|save|saves|如果下雨就晚点节约用水。|计划将来用will加原形|未来条件|rt61-903\n6|1|Text me when you _ the zoo.|reach|reaches|到动物园时给我发消息。|时间从句中用一般现在时|约会变更|rt61-904\n6|1|The basket _ I bought was very useful.|that|who|我买的篮子很有用。|说清哪一件物品用that|修饰物品|rt61-905\n6|1|How many whales _ you count yesterday?|did|does|昨天你数到多少头鲸？|用过去时询问数量|远处观察|rt61-906\n6|1|When _ the reporter start working here?|did|does|那位记者何时来这工作的？|过去的经历用did|职业访谈|rt61-907\n6|1|We saw as _ chicks as last time.|many|much|我们见到的小鸡和上次一样多。|复数名词前面用as many|比较描述|rt61-908\n6|1|I was late _ I had to paint a sunset.|because|of|我因要画日落而迟到。|引出完整原因用because|解释原因|rt61-909\n6|1|Our guide asked _ to check the map.|us|we|向导请我们核对地图。|老师要求我们去做用ask us to|转述要求|rt61-900\n6|1|Both Mia and Leo _ to help the team.|plan|plans|米娅和利奥都计划帮助队伍。|由两人负责用both|分工协调|rt61-901\n6|1|Please explain _ to record the date.|how|what|请说明怎样记录日期。|解释怎样做用how to|研究方法|rt61-902\n6|1|If it rains, we will _ the time later.|check|checks|如果下雨就晚点核对时间。|计划将来用will加原形|未来条件|rt61-903\n6|1|Text me when you _ the station.|reach|reaches|到车站时给我发消息。|时间从句中用一般现在时|约会变更|rt61-904\n6|1|The camera _ I bought was very useful.|that|who|我买的相机很有用。|说清哪一件物品用that|修饰物品|rt61-905\n6|1|How many fins _ you count yesterday?|did|does|昨天你数到多少片鱼鳍？|用过去时询问数量|远处观察|rt61-906\n6|1|When _ the musician start working here?|did|does|那位音乐家何时来这工作的？|过去的经历用did|职业访谈|rt61-907\n6|1|We saw as _ snakes as last time.|many|much|我们见到的蛇和上次一样多。|复数名词前面用as many|比较描述|rt61-908\n6|1|I was late _ I had to measure rain.|because|of|我因要测量雨量而迟到。|引出完整原因用because|解释原因|rt61-909\n6|1|Our guide asked _ to watch the tide.|us|we|向导请我们观察潮汐。|老师要求我们去做用ask us to|转述要求|rt61-900\n6|1|Both Mia and Leo _ to check the time.|plan|plans|米娅和利奥都计划核对时间。|由两人负责用both|分工协调|rt61-901\n6|1|Please explain _ to count the seeds.|how|what|请说明怎样数种子。|解释怎样做用how to|研究方法|rt61-902\n6|1|If it rains, we will _ the score later.|record|records|如果下雨就晚点记录比分。|计划将来用will加原形|未来条件|rt61-903\n6|1|Text me when you _ the playground.|reach|reaches|到操场时给我发消息。|时间从句中用一般现在时|约会变更|rt61-904\n6|1|The bowl _ I bought was very useful.|that|who|我买的碗很有用。|说清哪一件物品用that|修饰物品|rt61-905\n6|1|How many crabs _ you count yesterday?|did|does|昨天你数到多少只螃蟹？|用过去时询问数量|远处观察|rt61-906\n6|1|When _ the guide start working here?|did|does|那位导游何时来这工作的？|过去的经历用did|职业访谈|rt61-907\n6|1|We saw as _ kangaroos as last time.|many|much|我们见到的袋鼠和上次一样多。|复数名词前面用as many|比较描述|rt61-908\n6|1|I was late _ I had to weigh the box.|because|of|我因要给箱子称重而迟到。|引出完整原因用because|解释原因|rt61-909\n6|1|Our guide asked _ to copy the chart.|us|we|向导请我们抄录图表。|老师要求我们去做用ask us to|转述要求|rt61-900\n6|1|Both Mia and Leo _ to welcome the team.|plan|plans|米娅和利奥都计划迎接队伍。|由两人负责用both|分工协调|rt61-901\n6|1|Please explain _ to draw a cell.|how|what|请说明怎样画细胞。|解释怎样做用how to|研究方法|rt61-902\n6|1|If it rains, we will _ the books later.|return|returns|如果下雨就晚点还书。|计划将来用will加原形|未来条件|rt61-903\n6|1|Text me when you _ the museum.|reach|reaches|到博物馆时给我发消息。|时间从句中用一般现在时|约会变更|rt61-904\n6|1|The bottle _ I bought was very useful.|that|who|我买的瓶子很有用。|说清哪一件物品用that|修饰物品|rt61-905\n6|1|How many islands _ you count yesterday?|did|does|昨天你数到多少座岛？|用过去时询问数量|远处观察|rt61-906\n6|1|When _ the dentist start working here?|did|does|那位牙医何时来这工作的？|过去的经历用did|职业访谈|rt61-907\n6|1|We saw as _ mice as last time.|many|much|我们见到的老鼠和上次一样多。|复数名词前面用as many|比较描述|rt61-908\n6|1|I was late _ I had to count the seeds.|because|of|我因要数种子而迟到。|引出完整原因用because|解释原因|rt61-909\n6|1|Our guide asked _ to check the rope.|us|we|向导请我们检查绳子。|老师要求我们去做用ask us to|转述要求|rt61-900\n6|1|Both Mia and Leo _ to record the score.|plan|plans|米娅和利奥都计划记录比分。|由两人负责用both|分工协调|rt61-901\n6|1|Please explain _ to compare rocks.|how|what|请说明怎样比较岩石。|解释怎样做用how to|研究方法|rt61-902\n6|1|If it rains, we will _ the desks later.|tidy|tidies|如果下雨就晚点整理桌子。|计划将来用will加原形|未来条件|rt61-903\n6|1|Text me when you _ the cafe.|reach|reaches|到咖啡馆时给我发消息。|时间从句中用一般现在时|约会变更|rt61-904\n6|1|The coin _ I bought was very useful.|that|who|我买的硬币很有用。|说清哪一件物品用that|修饰物品|rt61-905\n6|1|How many sails _ you count yesterday?|did|does|昨天你数到多少张船帆？|用过去时询问数量|远处观察|rt61-906\n6|1|When _ the writer start working here?|did|does|那位作家何时来这工作的？|过去的经历用did|职业访谈|rt61-907\n6|1|We saw as _ lions as last time.|many|much|我们见到的狮子和上次一样多。|复数名词前面用as many|比较描述|rt61-908\n6|1|I was late _ I had to collect leaves.|because|of|我因要收集树叶而迟到。|引出完整原因用because|解释原因|rt61-909\n6|1|Our guide asked _ to watch the waves.|us|we|向导请我们看海浪。|老师要求我们去做用ask us to|转述要求|rt61-900\n6|1|Both Mia and Leo _ to return the books.|plan|plans|米娅和利奥都计划还书。|由两人负责用both|分工协调|rt61-901\n6|1|Please explain _ to compare leaves.|how|what|请说明怎样比较叶子。|解释怎样做用how to|研究方法|rt61-902\n6|1|If it rains, we will _ the flag later.|carry|carries|如果下雨就晚点举旗子。|计划将来用will加原形|未来条件|rt61-903\n6|1|Text me when you _ the beach.|reach|reaches|到海滩时给我发消息。|时间从句中用一般现在时|约会变更|rt61-904\n6|1|The fan _ I bought was very useful.|that|who|我买的扇子很有用。|说清哪一件物品用that|修饰物品|rt61-905\n6|1|How many shells _ you count yesterday?|did|does|昨天你数到多少枚贝壳？|用过去时询问数量|远处观察|rt61-906\n6|1|When _ the sailor start working here?|did|does|那位水手何时来这工作的？|过去的经历用did|职业访谈|rt61-907\n6|1|We saw as _ puppies as last time.|many|much|我们见到的小狗和上次一样多。|复数名词前面用as many|比较描述|rt61-908\n6|1|I was late _ I had to test a magnet.|because|of|我因要测试磁铁而迟到。|引出完整原因用because|解释原因|rt61-909\n6|1|Our guide asked _ to listen to birds.|us|we|向导请我们听鸟叫。|老师要求我们去做用ask us to|转述要求|rt61-900\n6|1|Both Mia and Leo _ to open the gate.|plan|plans|米娅和利奥都计划打开大门。|由两人负责用both|分工协调|rt61-901\n6|1|Please explain _ to measure rain.|how|what|请说明怎样测量雨量。|解释怎样做用how to|研究方法|rt61-902\n6|1|If it rains, we will _ books later.|share|shares|如果下雨就晚点分享书籍。|计划将来用will加原形|未来条件|rt61-903\n6|1|Text me when you _ the pool.|reach|reaches|到水池时给我发消息。|时间从句中用一般现在时|约会变更|rt61-904\n6|1|The scarf _ I bought was very useful.|that|who|我买的围巾很有用。|说清哪一件物品用that|修饰物品|rt61-905\n6|1|How many caves _ you count yesterday?|did|does|昨天你数到多少个洞穴？|用过去时询问数量|远处观察|rt61-906\n6|1|When _ the nurse start working here?|did|does|那位护士何时来这工作的？|过去的经历用did|职业访谈|rt61-907\n6|1|We saw as _ elephants as last time.|many|much|我们见到的大象和上次一样多。|复数名词前面用as many|比较描述|rt61-908\n6|1|I was late _ I had to record the time.|because|of|我因要记录时间而迟到。|引出完整原因用because|解释原因|rt61-909\n6|1|Our guide asked _ to check the wind.|us|we|向导请我们查看风向。|老师要求我们去做用ask us to|转述要求|rt61-900\n6|1|Both Mia and Leo _ to lead the group.|plan|plans|米娅和利奥都计划带队。|由两人负责用both|分工协调|rt61-901\n6|1|Please explain _ to check the soil.|how|what|请说明怎样检查土壤。|解释怎样做用how to|研究方法|rt61-902\n6|1|If it rains, we will _ the gate later.|open|opens|如果下雨就晚点打开大门。|计划将来用will加原形|未来条件|rt61-903\n6|1|Text me when you _ the harbor.|reach|reaches|到港口时给我发消息。|时间从句中用一般现在时|约会变更|rt61-904\n6|1|The glove _ I bought was very useful.|that|who|我买的手套很有用。|说清哪一件物品用that|修饰物品|rt61-905\n6|1|How many dolphins _ you count yesterday?|did|does|昨天你数到多少只海豚？|用过去时询问数量|远处观察|rt61-906\n6|1|When _ the astronaut start working here?|did|does|那位宇航员何时来这工作的？|过去的经历用did|职业访谈|rt61-907\n6|1|We saw as _ cats as last time.|many|much|我们见到的猫和上次一样多。|复数名词前面用as many|比较描述|rt61-908\n6|1|I was late _ I had to study the stars.|because|of|我因要研究星星而迟到。|引出完整原因用because|解释原因|rt61-909\n6|1|Our guide asked _ to study a shell.|us|we|向导请我们研究贝壳。|老师要求我们去做用ask us to|转述要求|rt61-900\n6|1|Both Mia and Leo _ to paint a sign.|plan|plans|米娅和利奥都计划画标牌。|由两人负责用both|分工协调|rt61-901\n6|1|Please explain _ to count petals.|how|what|请说明怎样数花瓣。|解释怎样做用how to|研究方法|rt61-902\n6|1|If it rains, we will _ up litter later.|pick|picks|如果下雨就晚点捡垃圾。|计划将来用will加原形|未来条件|rt61-903\n6|1|Text me when you _ the aquarium.|reach|reaches|到水族馆时给我发消息。|时间从句中用一般现在时|约会变更|rt61-904\n6|1|The cap _ I bought was very useful.|that|who|我买的帽子很有用。|说清哪一件物品用that|修饰物品|rt61-905\n6|1|How many starfish _ you count yesterday?|did|does|昨天你数到多少只海星？|用过去时询问数量|远处观察|rt61-906\n6|1|When _ the swimmer start working here?|did|does|那位游泳运动员何时来这工作的？|过去的经历用did|职业访谈|rt61-907\n6|1|We saw as _ giraffes as last time.|many|much|我们见到的长颈鹿和上次一样多。|复数名词前面用as many|比较描述|rt61-908\n6|1|I was late _ I had to check the wind.|because|of|我因要查看风向而迟到。|引出完整原因用because|解释原因|rt61-909\n6|1|Our guide asked _ to collect leaves.|us|we|向导请我们收集树叶。|老师要求我们去做用ask us to|转述要求|rt61-900\n6|1|Both Mia and Leo _ to prepare lunch.|plan|plans|米娅和利奥都计划准备午餐。|由两人负责用both|分工协调|rt61-901\n6|1|Please explain _ to mark the level.|how|what|请说明怎样标记水位。|解释怎样做用how to|研究方法|rt61-902\n6|1|If it rains, we will _ the group later.|lead|leads|如果下雨就晚点带队。|计划将来用will加原形|未来条件|rt61-903\n6|1|Text me when you _ the bridge.|reach|reaches|到桥时给我发消息。|时间从句中用一般现在时|约会变更|rt61-904\n6|1|The ribbon _ I bought was very useful.|that|who|我买的丝带很有用。|说清哪一件物品用that|修饰物品|rt61-905\n6|1|How many submarines _ you count yesterday?|did|does|昨天你数到多少艘潜艇？|用过去时询问数量|远处观察|rt61-906\n6|1|When _ the firefighter start working here?|did|does|那位消防员何时来这工作的？|过去的经历用did|职业访谈|rt61-907\n6|1|We saw as _ owls as last time.|many|much|我们见到的猫头鹰和上次一样多。|复数名词前面用as many|比较描述|rt61-908\n6|1|I was late _ I had to test the wheel.|because|of|我因要测试车轮而迟到。|引出完整原因用because|解释原因|rt61-909\n6|1|Our guide asked _ to carry the box.|us|we|向导请我们搬箱子。|老师要求我们去做用ask us to|转述要求|rt61-900\n6|1|Both Mia and Leo _ to plan a trip.|plan|plans|米娅和利奥都计划规划旅行。|由两人负责用both|分工协调|rt61-901\n6|1|Please explain _ to sort the rocks.|how|what|请说明怎样给岩石分类。|解释怎样做用how to|研究方法|rt61-902\n6|1|If it rains, we will _ a story later.|share|shares|如果下雨就晚点分享故事。|计划将来用will加原形|未来条件|rt61-903\n6|1|Text me when you _ the garden.|reach|reaches|到花园时给我发消息。|时间从句中用一般现在时|约会变更|rt61-904\n6|1|The ring _ I bought was very useful.|that|who|我买的戒指很有用。|说清哪一件物品用that|修饰物品|rt61-905\n6|1|How many docks _ you count yesterday?|did|does|昨天你数到多少座码头？|用过去时询问数量|远处观察|rt61-906\n6|1|When _ the engineer start working here?|did|does|那位工程师何时来这工作的？|过去的经历用did|职业访谈|rt61-907\n6|1|We saw as _ pigs as last time.|many|much|我们见到的猪和上次一样多。|复数名词前面用as many|比较描述|rt61-908\n6|1|I was late _ I had to count petals.|because|of|我因要数花瓣而迟到。|引出完整原因用because|解释原因|rt61-909\n6|1|Our guide asked _ to measure the tail.|us|we|向导请我们测量尾巴。|老师要求我们去做用ask us to|转述要求|rt61-900\n6|1|Both Mia and Leo _ to pass the ball.|plan|plans|米娅和利奥都计划传球。|由两人负责用both|分工协调|rt61-901\n6|1|Please explain _ to observe the ice.|how|what|请说明怎样观察冰块。|解释怎样做用how to|研究方法|rt61-902\n6|1|If it rains, we will _ the ball later.|pass|passes|如果下雨就晚点传球。|计划将来用will加原形|未来条件|rt61-903\n6|1|Text me when you _ the gate.|reach|reaches|到大门时给我发消息。|时间从句中用一般现在时|约会变更|rt61-904\n6|1|The gift _ I bought was very useful.|that|who|我买的礼物很有用。|说清哪一件物品用that|修饰物品|rt61-905\n6|1|How many ferries _ you count yesterday?|did|does|昨天你数到多少艘渡轮？|用过去时询问数量|远处观察|rt61-906\n6|1|When _ the runner start working here?|did|does|那位跑步选手何时来这工作的？|过去的经历用did|职业访谈|rt61-907\n6|1|We saw as _ horses as last time.|many|much|我们见到的马和上次一样多。|复数名词前面用as many|比较描述|rt61-908\n6|1|I was late _ I had to heat the water.|because|of|我因要给水加热而迟到。|引出完整原因用because|解释原因|rt61-909\n6|1|Our guide asked _ to paint the boat.|us|we|向导请我们给船上色。|老师要求我们去做用ask us to|转述要求|rt61-900\n6|1|Both Mia and Leo _ to send a note.|plan|plans|米娅和利奥都计划送便条。|由两人负责用both|分工协调|rt61-901\n6|1|Please explain _ to test the wheel.|how|what|请说明怎样测试车轮。|解释怎样做用how to|研究方法|rt61-902\n6|1|If it rains, we will _ a book later.|borrow|borrows|如果下雨就晚点借书。|计划将来用will加原形|未来条件|rt61-903\n6|1|Text me when you _ the clinic.|reach|reaches|到诊所时给我发消息。|时间从句中用一般现在时|约会变更|rt61-904\n6|1|The ticket _ I bought was very useful.|that|who|我买的票很有用。|说清哪一件物品用that|修饰物品|rt61-905\n6|1|How many buoys _ you count yesterday?|did|does|昨天你数到多少个浮标？|用过去时询问数量|远处观察|rt61-906\n6|1|When _ the pilot start working here?|did|does|那位飞行员何时来这工作的？|过去的经历用did|职业访谈|rt61-907\n6|1|We saw as _ wolves as last time.|many|much|我们见到的狼和上次一样多。|复数名词前面用as many|比较描述|rt61-908\n6|1|I was late _ I had to compare shadows.|because|of|我因要比较影子而迟到。|引出完整原因用because|解释原因|rt61-909\n6|1|Our guide asked _ to build a model.|us|we|向导请我们制作模型。|老师要求我们去做用ask us to|转述要求|rt61-900\n6|1|Both Mia and Leo _ to call the guide.|plan|plans|米娅和利奥都计划联系向导。|由两人负责用both|分工协调|rt61-901\n6|1|Please explain _ to check the scale.|how|what|请说明怎样检查秤。|解释怎样做用how to|研究方法|rt61-902\n6|1|If it rains, we will _ bottles later.|recycle|recycles|如果下雨就晚点回收瓶子。|计划将来用will加原形|未来条件|rt61-903\n6|1|Text me when you _ the shop.|reach|reaches|到商店时给我发消息。|时间从句中用一般现在时|约会变更|rt61-904\n6|1|The stamp _ I bought was very useful.|that|who|我买的邮票很有用。|说清哪一件物品用that|修饰物品|rt61-905\n6|1|How many flags _ you count yesterday?|did|does|昨天你数到多少面旗帜？|用过去时询问数量|远处观察|rt61-906\n6|1|When _ the doctor start working here?|did|does|那位医生何时来这工作的？|过去的经历用did|职业访谈|rt61-907\n6|1|We saw as _ bears as last time.|many|much|我们见到的熊和上次一样多。|复数名词前面用as many|比较描述|rt61-908\n6|1|I was late _ I had to measure the fish.|because|of|我因要测量鱼身而迟到。|引出完整原因用because|解释原因|rt61-909\n6|1|Our guide asked _ to count the crabs.|us|we|向导请我们数螃蟹。|老师要求我们去做用ask us to|转述要求|rt61-900\n6|1|Both Mia and Leo _ to test the light.|plan|plans|米娅和利奥都计划测试灯光。|由两人负责用both|分工协调|rt61-901\n6|1|Please explain _ to move the lamp.|how|what|请说明怎样移动台灯。|解释怎样做用how to|研究方法|rt61-902\n6|1|If it rains, we will _ the keys later.|collect|collects|如果下雨就晚点收集钥匙。|计划将来用will加原形|未来条件|rt61-903\n6|1|Text me when you _ the school.|reach|reaches|到学校时给我发消息。|时间从句中用一般现在时|约会变更|rt61-904\n6|1|The map _ I bought was very useful.|that|who|我买的地图很有用。|说清哪一件物品用that|修饰物品|rt61-905\n6|1|How many anchors _ you count yesterday?|did|does|昨天你数到多少个船锚？|用过去时询问数量|远处观察|rt61-906\n6|1|When _ the coach start working here?|did|does|那位教练何时来这工作的？|过去的经历用did|职业访谈|rt61-907\n6|1|We saw as _ hamsters as last time.|many|much|我们见到的仓鼠和上次一样多。|复数名词前面用as many|比较描述|rt61-908\n6|1|I was late _ I had to study the sky.|because|of|我因要研究天空而迟到。|引出完整原因用because|解释原因|rt61-909\n6|1|Our guide asked _ to measure a leaf.|us|we|向导请我们测量叶子。|老师要求我们去做用ask us to|转述要求|rt61-900\n6|1|Both Mia and Leo _ to share a story.|plan|plans|米娅和利奥都计划分享故事。|由两人负责用both|分工协调|rt61-901\n6|1|Please explain _ to watch the clouds.|how|what|请说明怎样观察云朵。|解释怎样做用how to|研究方法|rt61-902\n6|1|If it rains, we will _ flowers later.|grow|grows|如果下雨就晚点种花。|计划将来用will加原形|未来条件|rt61-903\n6|1|Text me when you _ the lighthouse.|reach|reaches|到灯塔时给我发消息。|时间从句中用一般现在时|约会变更|rt61-904\n6|1|The compass _ I bought was very useful.|that|who|我买的指南针很有用。|说清哪一件物品用that|修饰物品|rt61-905\n6|1|How many canoes _ you count yesterday?|did|does|昨天你数到多少艘独木舟？|用过去时询问数量|远处观察|rt61-906\n6|1|When _ the pianist start working here?|did|does|那位钢琴家何时来这工作的？|过去的经历用did|职业访谈|rt61-907\n6|1|We saw as _ rabbits as last time.|many|much|我们见到的兔子和上次一样多。|复数名词前面用as many|比较描述|rt61-908\n6|1|I was late _ I had to check the rope.|because|of|我因要检查绳子而迟到。|引出完整原因用because|解释原因|rt61-909\n6|1|Our guide asked _ to study the stars.|us|we|向导请我们研究星星。|老师要求我们去做用ask us to|转述要求|rt61-900\n6|1|Both Mia and Leo _ to pack the bags.|plan|plans|米娅和利奥都计划打包行李。|由两人负责用both|分工协调|rt61-901\n6|1|Please explain _ to test a magnet.|how|what|请说明怎样测试磁铁。|解释怎样做用how to|研究方法|rt61-902\n6|1|If it rains, we will _ for trees later.|care|cares|如果下雨就晚点养护树木。|计划将来用will加原形|未来条件|rt61-903\n6|1|Text me when you _ the hotel.|reach|reaches|到酒店时给我发消息。|时间从句中用一般现在时|约会变更|rt61-904\n6|1|The notebook _ I bought was very useful.|that|who|我买的笔记本很有用。|说清哪一件物品用that|修饰物品|rt61-905\n6|1|How many lighthouses _ you count yesterday?|did|does|昨天你数到多少座灯塔？|用过去时询问数量|远处观察|rt61-906\n6|1|When _ the singer start working here?|did|does|那位歌手何时来这工作的？|过去的经历用did|职业访谈|rt61-907\n6|1|We saw as _ ducks as last time.|many|much|我们见到的鸭子和上次一样多。|复数名词前面用as many|比较描述|rt61-908\n6|1|I was late _ I had to count the boats.|because|of|我因要数小船而迟到。|引出完整原因用because|解释原因|rt61-909\n6|1|Our guide asked _ to test the radio.|us|we|向导请我们测试电台。|老师要求我们去做用ask us to|转述要求|rt61-900\n6|1|Both Mia and Leo _ to borrow a book.|plan|plans|米娅和利奥都计划借书。|由两人负责用both|分工协调|rt61-901\n6|1|Please explain _ to study the sky.|how|what|请说明怎样研究天空。|解释怎样做用how to|研究方法|rt61-902\n6|1|If it rains, we will _ the map later.|print|prints|如果下雨就晚点打印地图。|计划将来用will加原形|未来条件|rt61-903\n6|1|Text me when you _ the village.|reach|reaches|到村庄时给我发消息。|时间从句中用一般现在时|约会变更|rt61-904\n6|1|The plate _ I bought was very useful.|that|who|我买的盘子很有用。|说清哪一件物品用that|修饰物品|rt61-905\n6|1|How many cliffs _ you count yesterday?|did|does|昨天你数到多少处悬崖？|用过去时询问数量|远处观察|rt61-906\n6|1|When _ the scientist start working here?|did|does|那位科学家何时来这工作的？|过去的经历用did|职业访谈|rt61-907\n6|1|We saw as _ camels as last time.|many|much|我们见到的骆驼和上次一样多。|复数名词前面用as many|比较描述|rt61-908\n6|1|I was late _ I had to draw a whale.|because|of|我因要画鲸鱼而迟到。|引出完整原因用because|解释原因|rt61-909\n6|1|Our guide asked _ to draw a whale.|us|we|向导请我们画鲸鱼。|老师要求我们去做用ask us to|转述要求|rt61-900\n6|1|Both Mia and Leo _ to start the game.|plan|plans|米娅和利奥都计划开始游戏。|由两人负责用both|分工协调|rt61-901\n6|2|Mia _ already learned to measure the fish.|has|have|米娅已经学会测量鱼身。|第三人称完成时用has|实验发现|rt62-900\n6|2|I wonder _ you decided to measure a leaf.|why|whose|我想知道你为何决定测量叶子。|间接问句用正常陈述顺序|参观回忆|rt62-901\n6|2|Please remember _ carry the flag tomorrow.|to|at|请记得明天举旗子。|记得去做用remember to|承诺兑现|rt62-902\n6|2|This is the lighthouse _ we first met.|where|which|这是我们初次见面的灯塔。|地点作状语用where|修饰地点|rt62-903\n6|2|I wonder whose notebook _ could be.|this|these|我想知道这是谁的笔记本。|宾语从句里用主格|判断归属|rt62-904\n6|2|I know a cook who _ near here.|works|work|我认识附近工作的厨师。|第三人称单数用works|转述职业|rt62-905\n6|2|They _ been trying to carry the flag.|have|has|他们一直在尝试举旗子。|完成时主语为they用have|反问确认|rt62-906\n6|2|We found _ bears than we expected.|fewer|less|我们发现的熊比预想少。|数得清的事物用fewer|比较与数量|rt62-907\n6|2|I still remember what the dock _ like.|looked|looking|我还记得那座码头的样子。|宾语从句用陈述语序|海岸回忆|rt62-908\n6|2|We can leave once we finish _ the job.|finishing|finish|等我们完成任务完就能走。|完成做某事用finish加动名词|完成后计划|rt62-909\n6|2|Mia _ already learned to study the sky.|has|have|米娅已经学会研究天空。|第三人称完成时用has|实验发现|rt62-900\n6|2|I wonder _ you decided to count the seals.|why|whose|我想知道你为何决定数海豹。|间接问句用正常陈述顺序|参观回忆|rt62-901\n6|2|Please remember _ test the light tomorrow.|to|at|请记得明天测试灯光。|记得去做用remember to|承诺兑现|rt62-902\n6|2|This is the tunnel _ we first met.|where|which|这是我们初次见面的隧道。|地点作状语用where|修饰地点|rt62-903\n6|2|I wonder whose camera _ could be.|this|these|我想知道这是谁的相机。|宾语从句里用主格|判断归属|rt62-904\n6|2|I know a painter who _ near here.|works|work|我认识附近工作的油画家。|第三人称单数用works|转述职业|rt62-905\n6|2|They _ been trying to count petals.|have|has|他们一直在尝试数花瓣。|完成时主语为they用have|反问确认|rt62-906\n6|2|We found _ penguins than we expected.|fewer|less|我们发现的企鹅比预想少。|数得清的事物用fewer|比较与数量|rt62-907\n6|2|I still remember what the cabin _ like.|looked|looking|我还记得那间船舱的样子。|宾语从句用陈述语序|海岸回忆|rt62-908\n6|2|We can leave once we finish _ the bay.|visiting|visit|等我们游览海湾完就能走。|完成做某事用finish加动名词|完成后计划|rt62-909\n6|2|Mia _ already learned to weigh the box.|has|have|米娅已经学会给箱子称重。|第三人称完成时用has|实验发现|rt62-900\n6|2|I wonder _ you decided to visit the bay.|why|whose|我想知道你为何决定游览海湾。|间接问句用正常陈述顺序|参观回忆|rt62-901\n6|2|Please remember _ check the time tomorrow.|to|at|请记得明天核对时间。|记得去做用remember to|承诺兑现|rt62-902\n6|2|This is the bridge _ we first met.|where|which|这是我们初次见面的桥。|地点作状语用where|修饰地点|rt62-903\n6|2|I wonder whose basket _ could be.|this|these|我想知道这是谁的篮子。|宾语从句里用主格|判断归属|rt62-904\n6|2|I know a nurse who _ near here.|works|work|我认识附近工作的护士。|第三人称单数用works|转述职业|rt62-905\n6|2|They _ been trying to test the water.|have|has|他们一直在尝试检测水质。|完成时主语为they用have|反问确认|rt62-906\n6|2|We found _ monkeys than we expected.|fewer|less|我们发现的猴子比预想少。|数得清的事物用fewer|比较与数量|rt62-907\n6|2|I still remember what the pearl _ like.|looked|looking|我还记得那颗珍珠的样子。|宾语从句用陈述语序|海岸回忆|rt62-908\n6|2|We can leave once we finish _ the wind.|checking|check|等我们查看风向完就能走。|完成做某事用finish加动名词|完成后计划|rt62-909\n6|2|Mia _ already learned to move the lamp.|has|have|米娅已经学会移动台灯。|第三人称完成时用has|实验发现|rt62-900\n6|2|I wonder _ you decided to name the boat.|why|whose|我想知道你为何决定给船取名。|间接问句用正常陈述顺序|参观回忆|rt62-901\n6|2|Please remember _ pass the ball tomorrow.|to|at|请记得明天传球。|记得去做用remember to|承诺兑现|rt62-902\n6|2|This is the pool _ we first met.|where|which|这是我们初次见面的水池。|地点作状语用where|修饰地点|rt62-903\n6|2|I wonder whose map _ could be.|this|these|我想知道这是谁的地图。|宾语从句里用主格|判断归属|rt62-904\n6|2|I know a photographer who _ near here.|works|work|我认识附近工作的摄影师。|第三人称单数用works|转述职业|rt62-905\n6|2|They _ been trying to check the scale.|have|has|他们一直在尝试检查秤。|完成时主语为they用have|反问确认|rt62-906\n6|2|We found _ cows than we expected.|fewer|less|我们发现的奶牛比预想少。|数得清的事物用fewer|比较与数量|rt62-907\n6|2|I still remember what the reef _ like.|looked|looking|我还记得那片礁石的样子。|宾语从句用陈述语序|海岸回忆|rt62-908\n6|2|We can leave once we finish _ the gate.|opening|open|等我们打开大门完就能走。|完成做某事用finish加动名词|完成后计划|rt62-909\n6|2|Mia _ already learned to observe the ice.|has|have|米娅已经学会观察冰块。|第三人称完成时用has|实验发现|rt62-900\n6|2|I wonder _ you decided to copy the chart.|why|whose|我想知道你为何决定抄录图表。|间接问句用正常陈述顺序|参观回忆|rt62-901\n6|2|Please remember _ clean the beach tomorrow.|to|at|请记得明天清理海滩。|记得去做用remember to|承诺兑现|rt62-902\n6|2|This is the museum _ we first met.|where|which|这是我们初次见面的博物馆。|地点作状语用where|修饰地点|rt62-903\n6|2|I wonder whose rope _ could be.|this|these|我想知道这是谁的绳子。|宾语从句里用主格|判断归属|rt62-904\n6|2|I know a vet who _ near here.|works|work|我认识附近工作的兽医。|第三人称单数用works|转述职业|rt62-905\n6|2|They _ been trying to measure the fish.|have|has|他们一直在尝试测量鱼身。|完成时主语为they用have|反问确认|rt62-906\n6|2|We found _ horses than we expected.|fewer|less|我们发现的马比预想少。|数得清的事物用fewer|比较与数量|rt62-907\n6|2|I still remember what the cave _ like.|looked|looking|我还记得那个洞穴的样子。|宾语从句用陈述语序|海岸回忆|rt62-908\n6|2|We can leave once we finish _ the cups.|washing|wash|等我们洗杯子完就能走。|完成做某事用finish加动名词|完成后计划|rt62-909\n6|2|Mia _ already learned to record the sound.|has|have|米娅已经学会录音。|第三人称完成时用has|实验发现|rt62-900\n6|2|I wonder _ you decided to draw a wave.|why|whose|我想知道你为何决定画海浪。|间接问句用正常陈述顺序|参观回忆|rt62-901\n6|2|Please remember _ use less paper tomorrow.|to|at|请记得明天少用纸。|记得去做用remember to|承诺兑现|rt62-902\n6|2|This is the school _ we first met.|where|which|这是我们初次见面的学校。|地点作状语用where|修饰地点|rt62-903\n6|2|I wonder whose pencil _ could be.|this|these|我想知道这是谁的铅笔。|宾语从句里用主格|判断归属|rt62-904\n6|2|I know a designer who _ near here.|works|work|我认识附近工作的设计师。|第三人称单数用works|转述职业|rt62-905\n6|2|They _ been trying to study the sky.|have|has|他们一直在尝试研究天空。|完成时主语为they用have|反问确认|rt62-906\n6|2|We found _ rabbits than we expected.|fewer|less|我们发现的兔子比预想少。|数得清的事物用fewer|比较与数量|rt62-907\n6|2|I still remember what the buoy _ like.|looked|looking|我还记得那个浮标的样子。|宾语从句用陈述语序|海岸回忆|rt62-908\n6|2|We can leave once we finish _ the deck.|cleaning|clean|等我们打扫甲板完就能走。|完成做某事用finish加动名词|完成后计划|rt62-909\n6|2|Mia _ already learned to heat the water.|has|have|米娅已经学会给水加热。|第三人称完成时用has|实验发现|rt62-900\n6|2|I wonder _ you decided to follow the path.|why|whose|我想知道你为何决定沿小路走。|间接问句用正常陈述顺序|参观回忆|rt62-901\n6|2|Please remember _ pick up litter tomorrow.|to|at|请记得明天捡垃圾。|记得去做用remember to|承诺兑现|rt62-902\n6|2|This is the beach _ we first met.|where|which|这是我们初次见面的海滩。|地点作状语用where|修饰地点|rt62-903\n6|2|I wonder whose stamp _ could be.|this|these|我想知道这是谁的邮票。|宾语从句里用主格|判断归属|rt62-904\n6|2|I know a runner who _ near here.|works|work|我认识附近工作的跑步选手。|第三人称单数用works|转述职业|rt62-905\n6|2|They _ been trying to compare rocks.|have|has|他们一直在尝试比较岩石。|完成时主语为they用have|反问确认|rt62-906\n6|2|We found _ hens than we expected.|fewer|less|我们发现的母鸡比预想少。|数得清的事物用fewer|比较与数量|rt62-907\n6|2|I still remember what the seagull _ like.|looked|looking|我还记得那只海鸥的样子。|宾语从句用陈述语序|海岸回忆|rt62-908\n6|2|We can leave once we finish _ the light.|testing|test|等我们测试灯光完就能走。|完成做某事用finish加动名词|完成后计划|rt62-909\n6|2|Mia _ already learned to study the moon.|has|have|米娅已经学会研究月球。|第三人称完成时用has|实验发现|rt62-900\n6|2|I wonder _ you decided to watch the waves.|why|whose|我想知道你为何决定看海浪。|间接问句用正常陈述顺序|参观回忆|rt62-901\n6|2|Please remember _ welcome the team tomorrow.|to|at|请记得明天迎接队伍。|记得去做用remember to|承诺兑现|rt62-902\n6|2|This is the library _ we first met.|where|which|这是我们初次见面的图书馆。|地点作状语用where|修饰地点|rt62-903\n6|2|I wonder whose sticker _ could be.|this|these|我想知道这是谁的贴纸。|宾语从句里用主格|判断归属|rt62-904\n6|2|I know a writer who _ near here.|works|work|我认识附近工作的作家。|第三人称单数用works|转述职业|rt62-905\n6|2|They _ been trying to study the moon.|have|has|他们一直在尝试研究月球。|完成时主语为they用have|反问确认|rt62-906\n6|2|We found _ geese than we expected.|fewer|less|我们发现的鹅比预想少。|数得清的事物用fewer|比较与数量|rt62-907\n6|2|I still remember what the ferry _ like.|looked|looking|我还记得那艘渡轮的样子。|宾语从句用陈述语序|海岸回忆|rt62-908\n6|2|We can leave once we finish _ the tail.|measuring|measure|等我们测量尾巴完就能走。|完成做某事用finish加动名词|完成后计划|rt62-909\n6|2|Mia _ already learned to test the idea.|has|have|米娅已经学会检验想法。|第三人称完成时用has|实验发现|rt62-900\n6|2|I wonder _ you decided to paint a sunset.|why|whose|我想知道你为何决定画日落。|间接问句用正常陈述顺序|参观回忆|rt62-901\n6|2|Please remember _ open the gate tomorrow.|to|at|请记得明天打开大门。|记得去做用remember to|承诺兑现|rt62-902\n6|2|This is the playground _ we first met.|where|which|这是我们初次见面的操场。|地点作状语用where|修饰地点|rt62-903\n6|2|I wonder whose box _ could be.|this|these|我想知道这是谁的盒子。|宾语从句里用主格|判断归属|rt62-904\n6|2|I know a sailor who _ near here.|works|work|我认识附近工作的水手。|第三人称单数用works|转述职业|rt62-905\n6|2|They _ been trying to observe the ants.|have|has|他们一直在尝试观察蚂蚁。|完成时主语为they用have|反问确认|rt62-906\n6|2|We found _ mice than we expected.|fewer|less|我们发现的老鼠比预想少。|数得清的事物用fewer|比较与数量|rt62-907\n6|2|I still remember what the crab _ like.|looked|looking|我还记得那只螃蟹的样子。|宾语从句用陈述语序|海岸回忆|rt62-908\n6|2|We can leave once we finish _ the keys.|collecting|collect|等我们收集钥匙完就能走。|完成做某事用finish加动名词|完成后计划|rt62-909\n6|2|Mia _ already learned to test a magnet.|has|have|米娅已经学会测试磁铁。|第三人称完成时用has|实验发现|rt62-900\n6|2|I wonder _ you decided to study the stars.|why|whose|我想知道你为何决定研究星星。|间接问句用正常陈述顺序|参观回忆|rt62-901\n6|2|Please remember _ check the list tomorrow.|to|at|请记得明天核对清单。|记得去做用remember to|承诺兑现|rt62-902\n6|2|This is the garden _ we first met.|where|which|这是我们初次见面的花园。|地点作状语用where|修饰地点|rt62-903\n6|2|I wonder whose brush _ could be.|this|these|我想知道这是谁的刷子。|宾语从句里用主格|判断归属|rt62-904\n6|2|I know an actor who _ near here.|works|work|我认识附近工作的演员。|第三人称单数用works|转述职业|rt62-905\n6|2|They _ been trying to check the soil.|have|has|他们一直在尝试检查土壤。|完成时主语为they用have|反问确认|rt62-906\n6|2|We found _ kangaroos than we expected.|fewer|less|我们发现的袋鼠比预想少。|数得清的事物用fewer|比较与数量|rt62-907\n6|2|I still remember what the raft _ like.|looked|looking|我还记得那只木筏的样子。|宾语从句用陈述语序|海岸回忆|rt62-908\n6|2|We can leave once we finish _ the desks.|tidying|tidy|等我们整理桌子完就能走。|完成做某事用finish加动名词|完成后计划|rt62-909\n6|2|Mia _ already learned to count the seeds.|has|have|米娅已经学会数种子。|第三人称完成时用has|实验发现|rt62-900\n6|2|I wonder _ you decided to watch the tide.|why|whose|我想知道你为何决定观察潮汐。|间接问句用正常陈述顺序|参观回忆|rt62-901\n6|2|Please remember _ collect rainwater tomorrow.|to|at|请记得明天收集雨水。|记得去做用remember to|承诺兑现|rt62-902\n6|2|This is the shop _ we first met.|where|which|这是我们初次见面的商店。|地点作状语用where|修饰地点|rt62-903\n6|2|I wonder whose ruler _ could be.|this|these|我想知道这是谁的尺子。|宾语从句里用主格|判断归属|rt62-904\n6|2|I know a guide who _ near here.|works|work|我认识附近工作的导游。|第三人称单数用works|转述职业|rt62-905\n6|2|They _ been trying to prepare lunch.|have|has|他们一直在尝试准备午餐。|完成时主语为they用have|反问确认|rt62-906\n6|2|We found _ turtles than we expected.|fewer|less|我们发现的乌龟比预想少。|数得清的事物用fewer|比较与数量|rt62-907\n6|2|I still remember what the bay _ like.|looked|looking|我还记得那处海湾的样子。|宾语从句用陈述语序|海岸回忆|rt62-908\n6|2|We can leave once we finish _ a leaf.|measuring|measure|等我们测量叶子完就能走。|完成做某事用finish加动名词|完成后计划|rt62-909\n6|2|Mia _ already learned to watch the clouds.|has|have|米娅已经学会观察云朵。|第三人称完成时用has|实验发现|rt62-900\n6|2|I wonder _ you decided to count the boats.|why|whose|我想知道你为何决定数小船。|间接问句用正常陈述顺序|参观回忆|rt62-901\n6|2|Please remember _ sort the trash tomorrow.|to|at|请记得明天分类垃圾。|记得去做用remember to|承诺兑现|rt62-902\n6|2|This is the village _ we first met.|where|which|这是我们初次见面的村庄。|地点作状语用where|修饰地点|rt62-903\n6|2|I wonder whose badge _ could be.|this|these|我想知道这是谁的徽章。|宾语从句里用主格|判断归属|rt62-904\n6|2|I know a musician who _ near here.|works|work|我认识附近工作的音乐家。|第三人称单数用works|转述职业|rt62-905\n6|2|They _ been trying to compare shadows.|have|has|他们一直在尝试比较影子。|完成时主语为they用have|反问确认|rt62-906\n6|2|We found _ zebras than we expected.|fewer|less|我们发现的斑马比预想少。|数得清的事物用fewer|比较与数量|rt62-907\n6|2|I still remember what the flag _ like.|looked|looking|我还记得那面旗帜的样子。|宾语从句用陈述语序|海岸回忆|rt62-908\n6|2|We can leave once we finish _ the team.|helping|help|等我们帮助队伍完就能走。|完成做某事用finish加动名词|完成后计划|rt62-909\n6|2|Mia _ already learned to test the water.|has|have|米娅已经学会检测水质。|第三人称完成时用has|实验发现|rt62-900\n6|2|I wonder _ you decided to listen to birds.|why|whose|我想知道你为何决定听鸟叫。|间接问句用正常陈述顺序|参观回忆|rt62-901\n6|2|Please remember _ repair bikes tomorrow.|to|at|请记得明天修理自行车。|记得去做用remember to|承诺兑现|rt62-902\n6|2|This is the market _ we first met.|where|which|这是我们初次见面的市场。|地点作状语用where|修饰地点|rt62-903\n6|2|I wonder whose glove _ could be.|this|these|我想知道这是谁的手套。|宾语从句里用主格|判断归属|rt62-904\n6|2|I know a pianist who _ near here.|works|work|我认识附近工作的钢琴家。|第三人称单数用works|转述职业|rt62-905\n6|2|They _ been trying to repair the bike.|have|has|他们一直在尝试修自行车。|完成时主语为they用have|反问确认|rt62-906\n6|2|We found _ owls than we expected.|fewer|less|我们发现的猫头鹰比预想少。|数得清的事物用fewer|比较与数量|rt62-907\n6|2|I still remember what the starfish _ like.|looked|looking|我还记得那只海星的样子。|宾语从句用陈述语序|海岸回忆|rt62-908\n6|2|We can leave once we finish _ the ball.|passing|pass|等我们传球完就能走。|完成做某事用finish加动名词|完成后计划|rt62-909\n6|2|Mia _ already learned to test the wheel.|has|have|米娅已经学会测试车轮。|第三人称完成时用has|实验发现|rt62-900\n6|2|I wonder _ you decided to draw a whale.|why|whose|我想知道你为何决定画鲸鱼。|间接问句用正常陈述顺序|参观回忆|rt62-901\n6|2|Please remember _ share a story tomorrow.|to|at|请记得明天分享故事。|记得去做用remember to|承诺兑现|rt62-902\n6|2|This is the farm _ we first met.|where|which|这是我们初次见面的农场。|地点作状语用where|修饰地点|rt62-903\n6|2|I wonder whose cap _ could be.|this|these|我想知道这是谁的帽子。|宾语从句里用主格|判断归属|rt62-904\n6|2|I know an engineer who _ near here.|works|work|我认识附近工作的工程师。|第三人称单数用works|转述职业|rt62-905\n6|2|They _ been trying to pack the bags.|have|has|他们一直在尝试打包行李。|完成时主语为they用have|反问确认|rt62-906\n6|2|We found _ dogs than we expected.|fewer|less|我们发现的狗比预想少。|数得清的事物用fewer|比较与数量|rt62-907\n6|2|I still remember what the net _ like.|looked|looking|我还记得那张渔网的样子。|宾语从句用陈述语序|海岸回忆|rt62-908\n6|2|We can leave once we finish _ the box.|carrying|carry|等我们搬箱子完就能走。|完成做某事用finish加动名词|完成后计划|rt62-909\n6|2|Mia _ already learned to plant a seed.|has|have|米娅已经学会播种。|第三人称完成时用has|实验发现|rt62-900\n6|2|I wonder _ you decided to check the rope.|why|whose|我想知道你为何决定检查绳子。|间接问句用正常陈述顺序|参观回忆|rt62-901\n6|2|Please remember _ lead the group tomorrow.|to|at|请记得明天带队。|记得去做用remember to|承诺兑现|rt62-902\n6|2|This is the cafe _ we first met.|where|which|这是我们初次见面的咖啡馆。|地点作状语用where|修饰地点|rt62-903\n6|2|I wonder whose whistle _ could be.|this|these|我想知道这是谁的哨子。|宾语从句里用主格|判断归属|rt62-904\n6|2|I know an inventor who _ near here.|works|work|我认识附近工作的发明家。|第三人称单数用works|转述职业|rt62-905\n6|2|They _ been trying to record the score.|have|has|他们一直在尝试记录比分。|完成时主语为they用have|反问确认|rt62-906\n6|2|We found _ elephants than we expected.|fewer|less|我们发现的大象比预想少。|数得清的事物用fewer|比较与数量|rt62-907\n6|2|I still remember what the seal _ like.|looked|looking|我还记得那只海豹的样子。|宾语从句用陈述语序|海岸回忆|rt62-908\n6|2|We can leave once we finish _ the radio.|testing|test|等我们测试电台完就能走。|完成做某事用finish加动名词|完成后计划|rt62-909\n6|2|Mia _ already learned to compare rocks.|has|have|米娅已经学会比较岩石。|第三人称完成时用has|实验发现|rt62-900\n6|2|I wonder _ you decided to test a raft.|why|whose|我想知道你为何决定测试木筏。|间接问句用正常陈述顺序|参观回忆|rt62-901\n6|2|Please remember _ paint a sign tomorrow.|to|at|请记得明天画标牌。|记得去做用remember to|承诺兑现|rt62-902\n6|2|This is the cave _ we first met.|where|which|这是我们初次见面的洞穴。|地点作状语用where|修饰地点|rt62-903\n6|2|I wonder whose key _ could be.|this|these|我想知道这是谁的钥匙。|宾语从句里用主格|判断归属|rt62-904\n6|2|I know a worker who _ near here.|works|work|我认识附近工作的工人。|第三人称单数用works|转述职业|rt62-905\n6|2|They _ been trying to compare leaves.|have|has|他们一直在尝试比较叶子。|完成时主语为they用have|反问确认|rt62-906\n6|2|We found _ snakes than we expected.|fewer|less|我们发现的蛇比预想少。|数得清的事物用fewer|比较与数量|rt62-907\n6|2|I still remember what the sailboat _ like.|looked|looking|我还记得那艘帆船的样子。|宾语从句用陈述语序|海岸回忆|rt62-908\n6|2|We can leave once we finish _ a sunset.|painting|paint|等我们画日落完就能走。|完成做某事用finish加动名词|完成后计划|rt62-909\n6|2|Mia _ already learned to color the chart.|has|have|米娅已经学会给图表上色。|第三人称完成时用has|实验发现|rt62-900\n6|2|I wonder _ you decided to check the wind.|why|whose|我想知道你为何决定查看风向。|间接问句用正常陈述顺序|参观回忆|rt62-901\n6|2|Please remember _ record the score tomorrow.|to|at|请记得明天记录比分。|记得去做用remember to|承诺兑现|rt62-902\n6|2|This is the harbor _ we first met.|where|which|这是我们初次见面的港口。|地点作状语用where|修饰地点|rt62-903\n6|2|I wonder whose compass _ could be.|this|these|我想知道这是谁的指南针。|宾语从句里用主格|判断归属|rt62-904\n6|2|I know an astronaut who _ near here.|works|work|我认识附近工作的宇航员。|第三人称单数用works|转述职业|rt62-905\n6|2|They _ been trying to count the seeds.|have|has|他们一直在尝试数种子。|完成时主语为they用have|反问确认|rt62-906\n6|2|We found _ pandas than we expected.|fewer|less|我们发现的熊猫比预想少。|数得清的事物用fewer|比较与数量|rt62-907\n6|2|I still remember what the cliff _ like.|looked|looking|我还记得那处悬崖的样子。|宾语从句用陈述语序|海岸回忆|rt62-908\n6|2|We can leave once we finish _ the room.|cleaning|clean|等我们打扫房间完就能走。|完成做某事用finish加动名词|完成后计划|rt62-909\n6|2|Mia _ already learned to record the date.|has|have|米娅已经学会记录日期。|第三人称完成时用has|实验发现|rt62-900\n6|2|I wonder _ you decided to measure the tail.|why|whose|我想知道你为何决定测量尾巴。|间接问句用正常陈述顺序|参观回忆|rt62-901\n6|2|Please remember _ return the books tomorrow.|to|at|请记得明天还书。|记得去做用remember to|承诺兑现|rt62-902\n6|2|This is the castle _ we first met.|where|which|这是我们初次见面的城堡。|地点作状语用where|修饰地点|rt62-903\n6|2|I wonder whose picture _ could be.|this|these|我想知道这是谁的画。|宾语从句里用主格|判断归属|rt62-904\n6|2|I know a reporter who _ near here.|works|work|我认识附近工作的记者。|第三人称单数用works|转述职业|rt62-905\n6|2|They _ been trying to call the guide.|have|has|他们一直在尝试联系向导。|完成时主语为they用have|反问确认|rt62-906\n6|2|We found _ frogs than we expected.|fewer|less|我们发现的青蛙比预想少。|数得清的事物用fewer|比较与数量|rt62-907\n6|2|I still remember what the beach _ like.|looked|looking|我还记得那片沙滩的样子。|宾语从句用陈述语序|海岸回忆|rt62-908\n6|2|We can leave once we finish _ a shell.|studying|study|等我们研究贝壳完就能走。|完成做某事用finish加动名词|完成后计划|rt62-909\n6|2|Mia _ already learned to observe the ants.|has|have|米娅已经学会观察蚂蚁。|第三人称完成时用has|实验发现|rt62-900\n6|2|I wonder _ you decided to collect leaves.|why|whose|我想知道你为何决定收集树叶。|间接问句用正常陈述顺序|参观回忆|rt62-901\n6|2|Please remember _ wash the cups tomorrow.|to|at|请记得明天洗杯子。|记得去做用remember to|承诺兑现|rt62-902\n6|2|This is the tower _ we first met.|where|which|这是我们初次见面的塔。|地点作状语用where|修饰地点|rt62-903\n6|2|I wonder whose umbrella _ could be.|this|these|我想知道这是谁的伞。|宾语从句里用主格|判断归属|rt62-904\n6|2|I know a singer who _ near here.|works|work|我认识附近工作的歌手。|第三人称单数用works|转述职业|rt62-905\n6|2|They _ been trying to welcome the team.|have|has|他们一直在尝试迎接队伍。|完成时主语为they用have|反问确认|rt62-906\n6|2|We found _ seals than we expected.|fewer|less|我们发现的海豹比预想少。|数得清的事物用fewer|比较与数量|rt62-907\n6|2|I still remember what the harbor _ like.|looked|looking|我还记得那座港口的样子。|宾语从句用陈述语序|海岸回忆|rt62-908\n6|2|We can leave once we finish _ the guide.|calling|call|等我们联系向导完就能走。|完成做某事用finish加动名词|完成后计划|rt62-909\n6|2|Mia _ already learned to mark the level.|has|have|米娅已经学会标记水位。|第三人称完成时用has|实验发现|rt62-900\n6|2|I wonder _ you decided to check the map.|why|whose|我想知道你为何决定核对地图。|间接问句用正常陈述顺序|参观回忆|rt62-901";for(const row of rows.split("\n")){const [g,d,text,a,b,zh,tip,skill,family]=row.split("|"); globalThis.ROUTES.push({g:+g,d:+d,text,a,b,zh,tip,skill,family});}})();
