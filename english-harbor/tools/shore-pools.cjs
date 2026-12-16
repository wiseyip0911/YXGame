'use strict';
const {sets,pool,actions}=require('./garden-words.cjs');
pool('coast','anchor个船锚 buoy个浮标 sail张船帆 net张渔网 fin片鱼鳍 reef片礁石 ferry艘渡轮 dock座码头 cliff处悬崖 cabin间船舱 raft只木筏 beach片沙滩 flag面旗帜 starfish只海星 canoe艘独木舟 crab只螃蟹 dolphin只海豚 bay处海湾 island座岛 seal只海豹 shell枚贝壳 pearl颗珍珠 lighthouse座灯塔 cave个洞穴 wave道海浪 sailboat艘帆船 seagull只海鸥 submarine艘潜艇 harbor座港口 whale头鲸');
pool('carry','pouch个小袋 compass个指南针 coin枚硬币 rope条绳子 brush把刷子 bottle个瓶子 key把钥匙 ruler把尺子 backpack个背包 basket个篮子 ribbon条丝带 towel条毛巾 pencil支铅笔 notebook本笔记本 scarf条围巾 map张地图 whistle个哨子 cap顶帽子 bell个铃铛 glove只手套 ticket张票 brush把刷子 postcard张明信片 stamp枚邮票 mask个面具 camera台相机 umbrella把伞 coat件外套 lantern盏灯笼 badge枚徽章');
pool('places','museum座博物馆 bakery家面包店 station座车站 theater家剧院 market个市场 library座图书馆 shop家商店 park座公园 zoo座动物园 aquarium座水族馆 playground座操场 pier座栈桥 lighthouse座灯塔 hotel家酒店 beach片海滩 cave个洞穴 gate扇大门 tunnel条隧道 bridge座桥 garden座花园 tower座塔 castle座城堡 pool个水池 village座村庄 classroom间教室 harbor座港口 school所学校 cafe家咖啡馆 clinic家诊所 farm座农场');
pool('foodies','apple个苹果 orange个橙子 pear个梨 tomato个番茄 lemon个柠檬 mango个芒果 onion个洋葱 banana根香蕉 pineapple个菠萝 grape颗葡萄 potato个土豆 carrot根胡萝卜 cucumber根黄瓜 plum个李子 cherry颗樱桃 coconut个椰子 sandwich个三明治 pancake块薄饼 peach个桃子 egg枚鸡蛋 cookie块饼干 cake块蛋糕 melon个甜瓜 pumpkin个南瓜 mushroom朵蘑菇 strawberry颗草莓 dumpling个饺子');
actions('explore','watch_the_tide观察潮汐 study_a_shell研究贝壳 check_the_map核对地图 draw_a_whale画鲸鱼 collect_shells收集贝壳 paint_the_boat给船上色 count_the_boats数小船 visit_the_pier参观栈桥 measure_a_leaf测量叶子 test_a_raft测试木筏 build_a_model制作模型 record_the_time记录时间 check_the_wind查看风向 count_the_crabs数螃蟹 listen_to_birds听鸟叫 study_the_stars研究星星 paint_a_sunset画日落 name_the_boat给船取名 watch_the_waves看海浪 carry_the_box搬箱子 visit_the_bay游览海湾 clean_the_deck打扫甲板 draw_a_wave画海浪 check_the_rope检查绳子 test_the_radio测试电台 follow_the_path沿小路走 count_the_seals数海豹 collect_leaves收集树叶 measure_the_tail测量尾巴 copy_the_chart抄录图表');
actions('team','check_the_list核对清单 paint_a_sign画标牌 pack_the_bags打包行李 carry_the_flag举旗子 clean_the_room打扫房间 help_the_team帮助队伍 count_the_votes计票 print_the_map打印地图 design_a_flag设计旗帜 plan_a_trip规划旅行 send_a_note送便条 lead_the_group带队 organize_a_game组织游戏 call_the_guide联系向导 share_a_story分享故事 repair_the_bike修自行车 collect_the_keys收集钥匙 prepare_lunch准备午餐 test_the_light测试灯光 open_the_gate打开大门 borrow_a_book借书 pass_the_ball传球 start_the_game开始游戏 record_the_score记录比分 finish_the_job完成任务 welcome_the_team迎接队伍 return_the_books还书 check_the_time核对时间 tidy_the_desks整理桌子 wash_the_cups洗杯子');
actions('science','compare_leaves比较叶子 measure_rain测量雨量 study_the_moon研究月球 test_the_water检测水质 record_the_date记录日期 count_the_seeds数种子 check_the_soil检查土壤 trace_a_shadow描画影子 draw_a_cell画细胞 observe_the_ants观察蚂蚁 sort_the_rocks给岩石分类 test_a_magnet测试磁铁 mark_the_level标记水位 heat_the_water给水加热 sketch_a_flower画花的草图 test_the_wheel测试车轮 study_the_sky研究天空 weigh_the_box给箱子称重 watch_the_clouds观察云朵 plant_a_seed播种 color_the_chart给图表上色 measure_the_fish测量鱼身 record_the_sound录音 compare_rocks比较岩石 check_the_scale检查秤 observe_the_ice观察冰块 count_petals数花瓣 move_the_lamp移动台灯 compare_shadows比较影子 test_the_idea检验想法');
for(const group of Object.values(sets))for(const e of group){
  if(e.n==='starfish')e.p='starfish';
  if(e.n==='mango')e.p='mangoes';
  if(e.v==='plan'){e.b=e.k='planned';e.i='planning'}
  if(e.v==='lead')e.b=e.k='led';
  if(e.v==='send')e.b=e.k='sent';
  if(e.v==='build')e.b=e.k='built';
  if(e.v==='draw'){e.b='drew';e.k='drawn'}
  if(e.v)e.O=e.o.trim();
}
module.exports=require('./garden-words.cjs');
