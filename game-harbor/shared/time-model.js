// Time is in milliseconds. The same local clock is shared by all three games.
// Only the server can change a signed-in user's rules.
globalThis.HarborTime=(()=>{
  'use strict';
  const day=86400000,zone=28800000,minute=60000;
  const oldest=now=>Math.floor((now+zone)/day)*day-zone-29*day;
  const labels={
    code:{"":"信息竞赛","pilot":"潜艇寻珠","helm":"海龟舵手","loop":"节拍工坊","signal":"分拣小站","call":"机械海星","switch":"灯塔联动","deduce":"宝箱密码","bits":"星光电报","pattern":"珊瑚图腾","circuit":"电路水母","crab":"螃蟹排排队","stack":"潜艇货舱","queue":"小鱼过闸","probe":"珍珠探测","tree":"珊瑚家谱","sail":"灯塔快航","cable":"海岛通电","maze":"海龟迷宫","sonar":"声呐搜救","dock":"船坞开工","pack":"宝箱装船","berth":"码头排班","vault":"珍珠密锁","stairs":"珊瑚阶梯","nim":"最后一颗星","script":"海龟领航","patch":"螃蟹修理铺","bridge":"拼好潜艇","trace":"双瓶实验室","recur":"深潜回声","string":"彩珠寻串","palin":"海豚镜像","zip":"海螺短报","bracket":"贝壳配对","flags":"船旗比对","tile":"海岛拼画","paint":"章鱼染色","ice":"企鹅冰道","wheel":"水轮连轴","crown":"海马棋局","span":"测量海滩","fuse":"泡泡合并","rise":"飞鱼跃浪","coins":"金币兑换","merge":"双溪汇流"},
    math:{'':'数学',fish:'口算渔湾',buoy:'浮标航线',reef:'珊瑚工坊',dock:'双船码头',radio:'鲸歌电台',"clock":"潮汐时钟","shop":"贝壳商店","craft":"航海拼式","compass":"海图罗盘","pearl":"珍珠研究所"},
    english:{'':'英语',fish:'听音渔湾',pair:'翻贝寻宝',spell:'珍珠拼词',tide:'风帆航线',line:'拼句码头',radio:'鲸歌电台'},
    science:{'':'自然科学',reef:'潮池寻踪',dive:'潜艇探海',light:'灯塔追光',power:'海岛电站',moon:'月亮观测站',lab:'海边实验室',garden:'海岛花园',body:'人体探险',wild:'动物栖息地',micro:'微观观察站',weather:'海岛气象站',rock:'地质探险队',cosmos:'星际航行',cycle:'水滴旅行记',magnet:'磁力探险',sound:'声音工坊',build:'海岛工程',matter:'物质工坊',drift:'洋流漂流',ramp:'斜坡飞车',safari:'礁湖快照',bloom:'花粉接力',prism:'极光调色台',sonar:'声呐寻宝'}
  };
  const label=(s,m='')=>Object.hasOwn(labels,s)?(Object.hasOwn(labels[s],m)?labels[s][m]:labels[s]['']):'';
  const context=(s,c={})=>({
    subject:s,mode:c&&typeof c.mode==='string'&&Object.hasOwn(labels[s],c.mode)?c.mode:'',
    g:Number.isInteger(+c?.g)&&+c.g>=0&&+c.g<=6?+c.g:0,
    d:c?.d!=null&&Number.isInteger(+c.d)&&+c.d>=0&&+c.d<=(s==='code'?4:2)?+c.d:-1
  });
  function clock({limit=0,rest=5,used=0,last=0,until=0,cleared=0,rev=0}={}){
    return {limit,rest,used,last,until,cleared,rev};
  }
  function refresh(c,now){
    if(c.until&&now>=c.until){
      c.last=c.until;c.used=0;c.until=0;
    }
    if(!c.until&&now-c.last>=c.rest*minute)c.used=0;
    return c;
  }
  function rules(c,limit,rest,now){
    refresh(c,now);
    c.limit=limit;c.rest=rest;
    if(!limit){c.until=0}
    else if(!c.until&&c.used>=limit*minute)c.until=now+rest*minute;
    return c;
  }
  // Adjacent fragments are one session, even if they come from other subjects.
  // Concurrent pages can report intersecting spans. Only add the uncovered tail.
  function add(c,start,end){
    start=Math.max(start,c.last,c.until);
    if(start>=end)return;
    refresh(c,start);
    if(c.until)return;
    const left=c.limit?Math.max(0,c.limit*minute-c.used):Infinity;
    const stop=Math.min(start+left,end);
    c.used+=stop-start;c.last=stop;
    if(stop-start===left)c.until=stop+c.rest*minute;
  }
  function normalize(rows,now,cleared=0){
    const from=Math.max(oldest(now),cleared),out=[],seen=new Set();
    let through=from;
    const sections=[];
    for(const row of rows.sort((a,b)=>a.at-b.at)){
      const {kind,at,end,id}=row;
      if(id&&seen.has(id)||end<from||at>now||!Object.hasOwn(labels,row.subject))continue;
      if(id)seen.add(id);
      if(kind!=='time'){
        if(at>=from)out.push(row);
        continue;
      }
      const a=Math.max(through,at),b=Math.min(end,now);
      if(b<=a)continue;
      const prev=sections.at(-1);
      if(prev&&prev.subject===row.subject&&prev.mode===row.mode&&prev.g===row.g&&prev.d===row.d&&prev.end===a)prev.end=b;
      else sections.push({...row,at:a,end:b});
      through=b;
    }
    return out.concat(sections).sort((a,b)=>a.at-b.at);
  }
  return {minute,oldest,labels,label,context,clock,refresh,add,rules,normalize};
})();
