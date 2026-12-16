
/* Bilingual pools for hand-authored patterns. Classifiers and verb forms are explicit where needed. */
'use strict';
const sets = Object.create(null);
const upper=x=>x[0].toUpperCase()+x.slice(1);
const plural=x=>({mouse:'mice',goose:'geese',leaf:'leaves',wife:'wives',wolf:'wolves',shelf:'shelves',knife:'knives',potato:'potatoes',tomato:'tomatoes',person:'people',man:'men',woman:'women',child:'children',foot:'feet',tooth:'teeth',scarf:'scarves'}[x]||(/[^aeiou]y$/.test(x)?x.slice(0,-1)+'ies':/(s|sh|ch|x|z)$/.test(x)?x+'es':x+'s'));
function pool(id,str){
  sets[id]=str.trim().split(/\s+/).map(word=>{
    const [,en,h]=word.match(/^([a-zA-Z_'-]+)([\u4e00-\u9fff]+)$/)||[];
    if(!h)throw Error(id+' '+word);
    const n=en.replaceAll('_',' '),p=plural(n);
    const t=/^[aeiou]/.test(n)?'an':'a';
    return {n,p,t,a:t+' '+n,u:t==='an'?'a':'an',z:h.slice(1),f:h,m:h[0],N:upper(n),P:upper(p),A:upper(t)+' '+n};
  });
}
pool('pet','cat只猫 dog只狗 pig头猪 duck只鸭子 rabbit只兔子 bird只鸟 hen只母鸡 chick只小鸡 mouse只老鼠 frog只青蛙 puppy只小狗 kitten只小猫 turtle只乌龟 goat只山羊 cow头奶牛 hamster只仓鼠 horse匹马 goose只鹅');
pool('zoo','tiger只老虎 fox只狐狸 bear只熊 panda只熊猫 snake条蛇 elephant头大象 monkey只猴子 zebra匹斑马 giraffe只长颈鹿 owl只猫头鹰 penguin只企鹅 kangaroo只袋鼠 lion头狮子 otter只水獭 seal只海豹 camel头骆驼 parrot只鹦鹉 wolf匹狼');
pool('wild','bee只蜜蜂 ant只蚂蚁 butterfly只蝴蝶 dragonfly只蜻蜓 beetle只甲虫 worm条虫子 ladybug只瓢虫 spider只蜘蛛 snail只蜗牛 grasshopper只蚱蜢 woodpecker只啄木鸟 bat只蝙蝠 eagle只鹰 squirrel只松鼠 lizard只蜥蜴 swan只天鹅');
pool('sea','whale头鲸 shark条鲨鱼 dolphin只海豚 crab只螃蟹 lobster只龙虾 octopus只章鱼 shell枚贝壳 pearl颗珍珠 wave道海浪 boat艘小船 ship艘轮船 island座岛 sailboat艘帆船 seagull只海鸥 lighthouse座灯塔 submarine艘潜艇');
pool('bag','bag个包 book本书 pen支钢笔 pencil支铅笔 ruler把尺子 eraser块橡皮 crayon支蜡笔 card张卡片 box个盒子 notebook本笔记本 brush支画笔 sticker张贴纸 picture幅画 map张地图 stamp枚邮票 pencil_case个铅笔盒');
pool('toy','ball个球 doll个玩偶 kite只风筝 toy件玩具 drum面鼓 robot个机器人 balloon个气球 toy_car辆玩具车 teddy_bear只玩具熊 block块积木 puzzle盒拼图 toy_train列玩具火车 toy_boat艘玩具船 top个陀螺 puppet个手偶 yo-yo个悠悠球');
pool('small','cup个杯子 plate个盘子 spoon把勺子 bowl个碗 fork把叉子 key把钥匙 coin枚硬币 ring枚戒指 gift份礼物 bell个铃铛 button颗纽扣 bottle个瓶子 fan把扇子 watch块手表 towel条毛巾 camera台相机');
pool('dress','hat顶帽子 dress条连衣裙 coat件大衣 shirt件衬衣 skirt条裙子 jacket件夹克 sweater件毛衣 scarf条围巾 cap顶鸭舌帽 glove只手套 sock只袜子 shoe只鞋 boot只靴子 shoe_box个鞋盒 umbrella把伞 belt条腰带');
pool('room','desk张书桌 chair把椅子 bed张床 table张桌子 clock个钟 lamp盏灯 sofa张沙发 door扇门 window扇窗 shelf个架子 TV台电视机 computer台电脑 mirror面镜子 basket个篮子 piano架钢琴 radio台收音机');
pool('fruit','apple个苹果 orange个橙子 egg枚鸡蛋 pear个梨 lemon个柠檬 peach个桃子 banana根香蕉 grape颗葡萄 melon个甜瓜 strawberry颗草莓 cherry颗樱桃 coconut个椰子 watermelon个西瓜 plum个李子 pineapple个菠萝 kiwi个猕猴桃');
pool('food','cake个蛋糕 sandwich个三明治 pizza张披萨 cookie块饼干 hamburger个汉堡 pie个馅饼 pancake张煎饼 carrot根胡萝卜 onion个洋葱 tomato个番茄 potato个土豆 cucumber根黄瓜 mushroom个蘑菇 pumpkin个南瓜 dumpling个饺子 hot_dog个热狗');
pool('taste','bread些面包 milk些牛奶 juice些果汁 water些水 tea些茶 cheese些奶酪 meat些肉 rice些米饭 soup些汤 chicken些鸡肉 beef些牛肉 pork些猪肉 fish些鱼肉 ice_cream些冰淇淋 honey些蜂蜜 chocolate些巧克力 yogurt些酸奶 salad些沙拉 butter些黄油 corn些玉米');
pool('drink','milk些牛奶 water些水 tea些茶 lemonade些柠檬水 orange_juice些橙汁 green_tea些绿茶 black_tea些红茶 apple_juice些苹果汁 hot_chocolate些热巧克力 grape_juice些葡萄汁 coconut_water些椰子水 warm_water些温水');
pool('bulk','sand些沙子 snow些雪 rain些雨 grass些草 wood些木材 paper些纸 paint些颜料 oil些油 air些空气 salt些盐 sugar些糖 ice些冰 sunlight些阳光 money些钱 space些空间 time点时间 homework些作业 music些音乐');
pool('nature','tree棵树 flower朵花 plant株植物 leaf片树叶 rock块岩石 star颗星星 cloud朵云 mountain座山 hill座小山 lake个湖 river条河 pond个池塘 rainbow道彩虹 waterfall道瀑布 forest片森林 field片田地');
pool('travel','bus辆公交车 car辆汽车 bike辆自行车 train列火车 taxi辆出租车 truck辆卡车 plane架飞机 helicopter架直升机 van辆面包车 bicycle辆单车 motorcycle辆摩托车 scooter辆滑板车 tractor辆拖拉机 motorboat艘快艇 ferry艘渡船 spaceship艘飞船');
pool('stop','park座公园 zoo座动物园 farm座农场 beach片海滩 shop家商店 market座市场 station座车站 library座图书馆 museum座博物馆 cinema家电影院 hospital家医院 school所学校 hotel家酒店 supermarket家超市 restaurant家餐馆 bookstore家书店');
pool('place','aquarium座水族馆 theater家剧院 garden座花园 bakery家面包店 post_office家邮局 bus_stop个公交站 swimming_pool座游泳池 airport座机场 bank家银行 science_museum座科技馆 stadium座体育场 art_gallery座美术馆 harbor座海港 playground座操场 train_station座火车站 music_hall座音乐厅');
pool('land','bridge座桥 castle座城堡 village座村庄 road条路 tower座塔 building座建筑 tunnel条隧道 fountain座喷泉 wall面墙 path条小路 valley座山谷 tent顶帐篷 windmill座风车 factory家工厂 temple座寺庙 meeting_room间会议室');
pool('job','teacher名老师 doctor名医生 nurse名护士 farmer名农民 singer名歌手 driver名司机 cook名厨师 pilot名飞行员 writer名作家 worker名工人 artist名画家 dancer名舞者 actor名演员 dentist名牙医 vet名兽医 swimmer名游泳运动员');
pool('job2','scientist名科学家 astronaut名宇航员 engineer名工程师 musician名音乐家 coach名教练 reporter名记者 guide名导游 photographer名摄影师 painter名油画家 inventor名发明家 designer名设计师 sailor名水手 player名选手 pianist名钢琴家 firefighter名消防员 runner名跑步选手');
pool('kin','mom位妈妈 dad位爸爸 brother位哥哥 sister位姐姐 grandpa位爷爷 grandma位奶奶 uncle位叔叔 aunt位阿姨 cousin位表弟 friend位朋友 teacher位老师 classmate位同学 neighbor位邻居 little_brother位弟弟 little_sister位妹妹 best_friend位好朋友');
pool('kid','boy个男孩 girl个女孩 baby个婴儿 child个孩子 student名学生 man名男子 woman名女子 pupil名小学生 visitor位游客 guest位客人 friend位朋友 teenager名青少年 passenger名乘客 kid个小孩 classmate名同学 neighbor位邻居');
pool('ideas','idea个主意 dream个梦想 plan个计划 question个问题 answer个答案 story个故事 song首歌 letter封信 word个单词 sentence个句子 lesson节课 game场游戏 painting幅油画 poem首诗 message条消息 photo张照片');
pool('course','English门英语 math门数学 science门科学 music门音乐 art门美术 history门历史 geography门地理 Chinese门语文 French门法语 computer_science门计算机科学 Spanish门西班牙语 biology门生物');
pool('tools','dictionary本词典 guidebook本指南 postcard张明信片 magazine本杂志 calendar本日历 newspaper份报纸 model个模型 painting幅油画 poster张海报 comic_book本漫画书 textbook本课本 report份报告 project个项目 invitation张邀请函 video段视频 ticket张票');
pool('pack','rope根绳子 whistle个哨子 glove只手套 flashlight支手电筒 mask个面罩 pocket口口袋 helmet顶头盔 backpack个背包 bottle个瓶子 compass个指南针 notebook本笔记本 map张地图 flag面旗帜 envelope个信封 stopwatch块秒表 raincoat件雨衣');
pool('colors','red色红色 blue色蓝色 yellow色黄色 green色绿色 white色白色 black色黑色 pink色粉色 purple色紫色 brown色棕色 gray色灰色 orange色橙色');
pool('quality','happy很开心 sad很伤心 tired很累 hungry很饿 thirsty很渴 cold很冷 hot很热 busy很忙 fine很好 sleepy很困 quiet很安静 smart很聪明 young很年轻 nice很友善 ready已准备好了 strong很强壮');
pool('mood','brave很勇敢 kind很善良 friendly很友好 polite很有礼貌 careful很细心 funny很风趣 proud很自豪 excited很兴奋 nervous很紧张 bored很无聊 surprised很惊讶 scared很害怕 worried很担心 angry很生气 honest很诚实 lucky很幸运');
pool('air','warm很温暖 cool很凉快 hot很热 cold很冷 windy有刮风 rainy有下雨 sunny有阳光明媚 snowy有下雪 cloudy有多云 foggy有起雾 dry很干燥 wet很潮湿');
pool('time','seven点七点 eight点八点 six点六点 ten点十点 nine点九点 noon点中午 half_past_six点六点半 half_past_nine点九点半 six_thirty点六点三十分 eight_fifteen点八点十五分 a_quarter_to_six点五点四十五分 five_twenty点五点二十分');
pool('day','Monday日星期一 Tuesday日星期二 Wednesday日星期三 Thursday日星期四 Friday日星期五 Saturday日星期六 Sunday日星期日');
pool('month','January月一月 February月二月 March月三月 April月四月 May月五月 June月六月 July月七月 August月八月 September月九月 October月十月 November月十一月 December月十二月');
pool('sport','soccer项足球 basketball项篮球 volleyball项排球 tennis项网球 table_tennis项乒乓球 football项橄榄球 badminton项羽毛球 baseball项棒球 chess项国际象棋 hockey项冰球');
pool('trip','a_ship艘轮船 a_bus辆公交车 a_bike辆自行车 a_train列火车 a_plane架飞机 a_ferry艘渡船 a_boat艘小船 a_taxi辆出租车');
pool('material','cotton料棉花 silk料丝绸 paper料纸 wood料木头 glass料玻璃 plastic料塑料 metal料金属 rubber料橡胶 stone料石头 wool料羊毛 clay料黏土 bamboo料竹子');

const irregular={skip:'skipped skipping skipped',run:'ran running run',swim:'swam swimming swum',sit:'sat sitting sat',stand:'stood standing stood',write:'wrote writing written',ride:'rode riding ridden',read:'read reading read',go:'went going gone',come:'came coming come',take:'took taking taken',speak:'spoke speaking spoken',draw:'drew drawing drawn',sing:'sang singing sung',feed:'fed feeding fed',fly:'flew flying flown',eat:'ate eating eaten',give:'gave giving given',buy:'bought buying bought',make:'made making made',see:'saw seeing seen',drink:'drank drinking drunk',sleep:'slept sleeping slept',catch:'caught catching caught',meet:'met meeting met',learn:'learned learning learned',do:'did doing done',find:'found finding found',leave:'left leaving left',build:'built building built',keep:'kept keeping kept',teach:'taught teaching taught',bring:'brought bringing brought',choose:'chose choosing chosen',collect:'collected collecting collected',grow:'grew growing grown',plant:'planted planting planted',drive:'drove driving driven',lose:'lost losing lost',get:'got getting gotten',wear:'wore wearing worn',win:'won winning won',send:'sent sending sent',tell:'told telling told',throw:'threw throwing thrown',put:'put putting put',cut:'cut cutting cut',hear:'heard hearing heard',sell:'sold selling sold',pay:'paid paying paid',have:'had having had',hold:'held holding held'};
Object.assign(irregular,{set:'set setting set',sweep:'swept sweeping swept',lead:'led leading led',clap:'clapped clapping clapped',show:'showed showing shown'});
function actions(id,s){
  sets[id]=s.trim().split(/\s+/).map(action=>{
    const [,raw,z]=action.match(/^([A-Za-z_'-]+)([\u4e00-\u9fff]+)$/)||[];
    if(!raw)throw Error(id+' '+action);
    const [v,...rest]=raw.split('_');
    const o=rest.length?' '+rest.join(' '):'';
    const s=({have:'has',go:'goes',do:'does'}[v]||plural(v));
    const reg=/[^aeiou]y$/.test(v)?v.slice(0,-1)+'ied':v.endsWith('e')?v+'d':v+'ed';
    const [b,i,k]=(irregular[v]||reg+' '+v.replace(/e$/,'')+'ing '+reg).split(' ');
    return {v,o,s,b,i,k,z,V:upper(v),S:upper(s),I:upper(i)};
  });
}
actions('move','run跑步 jump跳跃 sing唱歌 dance跳舞 swim游泳 skip跳绳 walk走路 read阅读 write写字 cook做饭 draw画画 climb爬高 skate滑冰 ski滑雪 paint画画 ride骑车');
actions('hobby','play_chess下国际象棋 ride_a_bike骑自行车 play_tennis打网球 play_soccer踢足球 draw_cats画猫 sing_songs唱歌 tell_stories讲故事 speak_English说英语 play_the_piano弹钢琴 play_the_drums打鼓 fly_a_kite放风筝 cook_rice煮饭 make_cakes做蛋糕 read_maps看地图 write_stories写故事 do_magic变魔术');
actions('care','brush_my_teeth刷牙 wash_my_hands洗手 clean_my_room打扫房间 make_my_bed整理床铺 wash_my_face洗脸 comb_my_hair梳头 pack_my_bag收拾书包 take_a_shower洗澡 eat_breakfast吃早饭 do_my_homework写作业 feed_my_cat喂猫 wash_my_socks洗袜子');
actions('home','help_at_home做家务 water_the_plants给植物浇水 feed_the_dog喂狗 clean_the_kitchen打扫厨房 wash_the_dishes洗碗 cook_dinner做晚饭 set_the_table摆餐具 sweep_the_floor扫地 wash_the_car洗车 make_lunch做午饭 walk_the_dog遛狗 take_out_the_trash倒垃圾 clean_the_windows擦窗户 fold_the_clothes叠衣服 bake_bread烤面包 feed_the_birds喂鸟');
actions('fun','make_a_kite做风筝 paint_a_boat给小船刷漆 draw_a_map画地图 build_a_tower搭高塔 cook_a_meal做饭 pick_apples摘苹果 take_photos拍照 visit_the_zoo逛动物园 play_outside在外面玩 sing_a_song唱歌 catch_a_ball接球 buy_a_gift买礼物 watch_a_movie看电影 climb_a_tree爬树 play_a_game玩游戏 tell_a_joke讲笑话');
actions('class','ask_a_question提问 write_a_poem写诗 open_the_book打开书 answer_the_question回答问题 draw_a_picture画画 do_a_puzzle拼拼图 make_a_model做模型 finish_the_story写完故事 paint_a_picture画画 write_a_letter写信 make_a_card做贺卡 clean_the_board擦黑板 learn_a_song学唱歌 help_a_friend帮助朋友 study_math学数学 speak_Chinese说中文');
actions('ask','open_the_door开门 close_the_window关窗 wash_the_apple洗苹果 touch_your_nose摸摸鼻子 clap_your_hands拍手 show_me_your_book给我看看你的书 sit_down坐下 stand_up起立 come_here过来 look_up抬头看 listen_to_me听我说 take_a_seat入座 raise_your_hand举手 pass_the_ball传球 read_this_word读这个词 draw_a_star画星星');
actions('tripdo','visit_a_farm参观农场 see_a_whale看到鲸鱼 ride_a_horse骑马 climb_a_hill爬山 take_a_train坐火车 fly_a_drone操控无人机 catch_a_fish钓到鱼 swim_in_the_sea在海里游泳 go_camping去露营 watch_the_sunset看日落 cross_a_bridge过桥 sail_a_boat驾驶帆船 make_a_snowman堆雪人 sleep_in_a_tent在帐篷里过夜 go_hiking去徒步 visit_an_island游览海岛');
actions('green','plant_a_tree种树 collect_rainwater收集雨水 save_water节约用水 recycle_bottles回收瓶子 study_insects研究昆虫 pick_up_litter捡垃圾 care_for_trees养护树木 clean_the_beach清理海滩 watch_birds观察鸟类 grow_flowers种花 sort_the_trash分类垃圾 use_less_paper少用纸 protect_animals保护动物 save_energy节约能源 share_books分享书籍 repair_bikes修理自行车');
actions('quest','discover_a_cave发现山洞 win_a_race赢得赛跑 design_a_robot设计机器人 build_a_bridge建桥 visit_a_museum参观博物馆 learn_to_dive学习潜水 join_a_team加入队伍 draw_a_plan画设计图 finish_a_project完成项目 solve_a_problem解决问题 give_a_speech发表演讲 learn_a_language学习一门语言 interview_a_pilot采访飞行员 make_a_video制作视频 invent_a_game发明游戏 lead_a_group带领小组');
actions('did','write_a_report写报告 take_a_test参加测验 buy_a_ticket买票 lose_a_key丢钥匙 find_a_shell找到贝壳 meet_a_writer见到作家 see_a_comet看到彗星 catch_a_train赶上火车 make_a_mistake犯错 choose_a_book选书 build_a_boat造船 draw_a_lion画狮子 send_a_postcard寄明信片 teach_a_song教唱歌 tell_a_story讲故事 win_a_prize获奖');

const perfect={
  hobby:'下过国际象棋 骑过自行车 打过网球 踢过足球 画过猫 唱过歌 讲过故事 说过英语 弹过钢琴 打过鼓 放过风筝 煮过饭 做过蛋糕 看过地图 写过故事 变过魔术',
  tripdo:'参观过农场 看到过鲸鱼 骑过马 爬过山 坐过火车 操控过无人机 钓到过鱼 在海里游过泳 去露营过 看过日落 过过桥 开过帆船 堆过雪人 在帐篷里过过夜 去徒步过 游览过海岛',
  did:'写过报告 参加过测验 买过票 丢过钥匙 找到过贝壳 见过作家 看到过彗星 赶上过火车 犯过错 选过书 造过船 画过狮子 寄过明信片 教过唱歌 讲过故事 获过奖',
  quest:'发现过山洞 赢过赛跑 设计过机器人 建过桥 参观过博物馆 学过潜水 加入过队伍 画过设计图 完成过项目 解决过问题 发表过演讲 学过一门语言 采访过飞行员 制作过视频 发明过游戏 带领过小组',
  class:'提过问 写过诗 打开过书 回答过问题 画过画 玩过拼图 做过模型 写完过故事 画过画 写过信 做过贺卡 擦过黑板 学过唱歌 帮助过朋友 学过数学 说过中文'
};
for(const [key,str] of Object.entries(perfect))sets[key].forEach((v,i)=>v.q=str.split(' ')[i]);
const expand=(groups)=>groups.split(' ').flatMap(id=>{if(!sets[id])throw Error(id);return sets[id]});
function fill(template,entry){return template.replace(/#([A-Za-z])/g,(_,key)=>{if(!Object.hasOwn(entry,key))throw Error('No '+key+' in '+template);return entry[key]})}
function shuffle(list,seed){
  let i=list.length;
  while(i>1){const p=(seed=(Math.imul(seed,1664525)+1013904223)>>>0)%i;--i;[list[i],list[p]]=[list[p],list[i]]}
  return list;
}
module.exports={sets,pool,actions,expand,fill,shuffle};

