'use strict';
const challenges = require('./challenges.cjs');
require('../shared/time-model.js');
const {labels} = globalThis.HarborTime;
const brand = '研象科学园';
const subjectKeys = Object.keys(challenges);
const total = Object.values(challenges).reduce((n,table) => n + Object.keys(table).length, 0);
const home = {
  key:'home', path:'/', name:brand, art:'/welcome.webp',
  title:`${brand}｜小学生免费益智游戏，数学、英语、科学与编程`,
  tagline:'和小象一起出海',
  share:`${brand} · ${total} 款免费小游戏，一起出海吧！`,
  description:`${brand}是给小学一至六年级孩子的公益游戏乐园。捞鱼练口算、听英语、做科学实验、带海龟走迷宫。${total} 款小游戏，手机打开就能玩，免费、无广告。`
};
const directory = {
  key:'games', path:'/games/', name:'找游戏', art:'/welcome.webp',
  title:`小学生益智小游戏大全｜按科目和本领找游戏 · ${brand}`,
  tagline:'今天想玩什么？', share:`${total} 款小游戏，挑一个一起玩 · ${brand}`,
  description:`按名字或想练的本领，找一款适合孩子的游戏。小学数学、英语、自然科学、信息竞赛共 ${total} 款，选一道热身题试试，或直接开始游戏。`
};
const subjects = {
  math: {
    title:'小学数学游戏｜口算、时钟、找零与图形', tagline:'捞鱼算数，开店找零',
    share:'数学小游戏 · 分好货箱，让两艘船一起出发！',
    description:'从一年级到六年级，点小鱼练四则运算，拨时钟、找零钱、读统计图，在双船码头挑战分数和比例。10 款小学数学游戏，三档难度任选。'
  },
  english: {
    title:'小学英语游戏｜英语听力、单词拼写与连词成句', tagline:'听音捞鱼，串珠拼词',
    share:'英语小游戏 · 听一听，捞到单词对应的小鱼！',
    description:'听英语捞小鱼，串珍珠拼单词，排词块组成句子，再接一次英文来电。6 款小学英语游戏，按年级和难度练听力、词汇、语法与对话。'
  },
  science: {
    title:'小学科学游戏｜光、电、动植物与趣味科学实验', tagline:'追着回声找宝箱',
    share:'自然科学小游戏 · 点亮灯塔，跟着回声找宝箱！',
    description:'转动镜子让光照到星标，调整潜艇浮沉，跟蜜蜂去传粉。24 款互动科学游戏，探索动植物、地球与宇宙、声音和力，支持按年级或自由探索。'
  },
  code: {
    title:'少儿编程与信息竞赛游戏｜算法、逻辑推理与迷宫', tagline:'给海龟指一条近路',
    share:'海岛编程队 · 帮海龟拿钥匙，找出最短的路！',
    description:'用指令引导小海龟，给螃蟹排序，找一条最省燃料的航线。45 款少儿编程与信息竞赛游戏，从启蒙到竞赛五档难度，练习逻辑、算法与调试。'
  }
};
const englishArt = {fish:'fish-cove', pair:'bay-reef', spell:'pearl', tide:'bay-buoy', line:'bay-dock', radio:'bay-radio'};
const games = [];
for (const subject of subjectKeys) {
  const page = subjects[subject], name = labels[subject][''];
  Object.assign(page,{subject, key:subject, name, path:'/'+subject+'/', art:'/'+subject+'.webp'});
  page.title += ' · ' + brand;
  const table = challenges[subject];
  if (Object.keys(labels[subject]).some(id => id && !Object.hasOwn(table,id))) throw Error('Missing game in '+subject);
  for (const [id,sample] of Object.entries(table)) {
    const game = labels[subject][id];
    if (!game || !/^[a-z]+$/.test(id) || sample.length !== 6 || !sample.every(x=>x?.trim()) || sample[3]===sample[4])
      throw Error('Invalid invitation for '+subject+'/'+id);
    const [skill,action,question,answer,other,explain] = sample;
    const art = subject === 'math' ? (id === 'fish' ? 'fish-cove' : 'bay-'+id) : subject === 'english' ? englishArt[id] : id;
    games.push({
      subject, id, name:game, skill, action, question, answer, other, explain,
      key:subject+'-'+id, path:page.path+id+'.html', art:page.path+'art/'+art+'.webp',
      title:`${game}｜${skill} · ${name}小游戏 · ${brand}`,
      share:`一起玩「${game}」｜${brand} · ${name}`,
      description:`${action} ${question}`
    });
  }
}
const pages = [home,directory,...Object.values(subjects),...games];
for (const p of pages) {
  p.cover = '/covers/'+p.key+'.jpg';
  p.alt = [brand,p.name===brand?'':p.name,p.skill||p.tagline].filter(Boolean).join(' · ');
}
module.exports = {brand,total,home,directory,subjects,games,pages};
