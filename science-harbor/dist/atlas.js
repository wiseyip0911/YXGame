(()=>{
  'use strict';
  const zones=[
    {name:'生命岛',icon:'garden',hint:'动植物 · 人体 · 微观',ids:['garden','wild','body','reef','micro','lab']},
    {name:'地球村',icon:'cosmos',hint:'天气 · 地貌 · 星空',ids:['weather','cosmos','cycle','rock','moon','light']},
    {name:'发明湾',icon:'build',hint:'声音 · 磁力 · 工程',ids:['sound','magnet','build','matter','power','dive']},
    {name:'奇趣岛',icon:'drift',hint:'抓拍 · 漂流 · 寻宝',featured:true,ids:['safari','drift','bloom','ramp','prism','sonar']}
  ];
  const routes=[
    ['雨林寻踪','weather','cycle','garden','wild'],
    ['潜入深蓝','dive','reef','micro','lab'],
    ['海岛建设','rock','matter','build','power'],
    ['星夜领航','magnet','light','moon','cosmos'],
    ['追声之旅','sound','body','wild','weather'],
    ['船长试炼','power','magnet','dive','build'],
    ['海底寻宝','drift','safari','dive','sonar'],
    ['彩虹花园','bloom','garden','light','prism'],
    ['极速挑战','magnet','build','ramp','drift'],
    ['花园访客','garden','bloom','safari','micro'],
    ['感官小队','body','sound','light','lab'],
    ['彩光奇遇','prism','light','weather','moon'],
    ['雨滴远行','weather','cycle','rock','drift'],
    ['深蓝测绘','sonar','dive','matter','reef'],
    ['造船出海','build','power','ramp','drift']
  ];
  const covers=['weather','dive','build','cosmos','sound','magnet','sonar','bloom','ramp','garden','body','prism','cycle','dive','build'];
  const hub=m=>zones.findIndex(z=>z.ids.includes(m));
  const suggest=[['garden','cosmos','sound'],['wild','weather','magnet'],['garden','cycle','sound'],['body','rock','matter'],['reef','light','power'],['lab','weather','build'],['micro','cosmos','dive']];
  // Existing voyages keep using their original cookie paths and generation.
  const shelves=[['reef','dive','light','power','moon','lab'],['garden','wild','body','micro','weather','cycle'],['rock','cosmos','sound','magnet','build','matter']];
  shelves.push(zones[3].ids);
  ['safari','safari','bloom','ramp','prism','drift','sonar'].forEach((m,g)=>suggest[g].push(m));
  const shelf=m=>shelves.findIndex(z=>z.includes(m));
  Object.assign(Science,{zones,routes,covers,hub,suggest,shelf});
})();
