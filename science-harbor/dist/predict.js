(()=>{
  'use strict';
  const {modes,button,img,array,stamp}=Science;
  const compass=['右边 →','下边 ↓','左边 ←','上边 ↑'];
  const motion=['下沉 ↓','悬浮 ＝','上浮 ↑'];
  const labScenes={plant:'嫩苗',boat:'帆船',car:'小车',pan:'蒸发',sugar:'溶糖',flask:'保温'};
  const predict={
    light(c,make){
      const frame=make({...c,l:[1,5,11][c.d],n:0});
      const mirrors=frame.mirrors.slice(0,[1,2,4][c.d]);
      const board={...frame,mirrors,end:-1,rocks:[]};
      // A ray with a source at the boundary is reversible and exits the grid.
      const direction=modes.light.trace(board,frame.answer).d;
      return {board,fixed:frame.answer,correct:direction,choices:compass,skill:'预测反射方向',
        goal:'光从哪一边出去？',instruction:'沿着箭头，在心里转个弯',
        tip:'每遇一面斜镜，光会拐一个直角',idea:'光路可逆，沿原路反向照也能返回'};
    },
    power(c,make){
      const board=make({...c,l:[4,8,15][c.d],n:c.d===1?0:1});
      const actual=c.pick([board.answer,board.start]);
      const lamps=modes.power.active(board,actual);
      const code=lamps.reduce((a,x,i)=>a+(x<<i),0);
      const options=c.mix(array(2**lamps.length).filter(v=>v!==code)).slice(0,3);
      const shuffled=c.mix([code,...options]);
      return {board,fixed:actual,correct:shuffled.indexOf(code),choices:shuffled.map(n=>!n?'全不亮':n===2**lamps.length-1?'全部亮':array(lamps.length).filter(i=>n&(1<<i)).map(i=>i+1).join('、')+'号'),
        goal:'哪些灯会亮？',skill:'识别闭合回路',instruction:'开关已经摆好 · 选完再通电',
        tip:board.master?'先看总开关，再找连通的支路':'从电池出发，看看哪条路能绕回来',
        idea:'要有经过灯泡和电池的闭合回路'};
    },
    dive(c){
      const mass=c.int(5,11);
      const actions=[['进水',-1,'重力增加'],['排水',1,'重力减小'],['鼓起气囊',1,'浮力增加'],['收起气囊',-1,'浮力减小']];
      const action=c.pick(actions.slice(0,c.d?4:2)),unit=c.d===0?1:c.int(1,3);
      const offset=c.d===0?0:c.pick([0,-unit*action[1],-action[1]*(unit+1)]);
      const lift=mass+offset,correct=Math.sign(offset+unit*action[1])+1;
      return {mass,lift,action,unit,correct,choices:motion,goal:action[0]+'后会怎样？',skill:'预测浮沉',
        instruction:'潜艇全浸水中 · 松手前静止',
        tip:'比一比调节后的浮力和重力',idea:action[2]+'后，潜艇会'+['下沉','悬浮','上浮'][correct]};
    },
    moon(c){
      const a=c.pick(c.d===0?[0,2,4,6]:array(8)),gap=c.d===0?2:c.pick([1,2]);
      const options=c.mix([a,(a+gap)%8,(a+gap*2)%8,(a+gap*3)%8]);
      return {a,gap,correct:options.indexOf((a+gap*2)%8),choices:options.map(i=>modes.moon.disc(i)),
        goal:'接上下一次月相',skill:'月相变化顺序',instruction:'北半球 · 每次间隔相同',
        tip:'新月后右边渐亮，满月后右边渐暗',idea:'月相从新月到满月渐盈，再渐亏'};
    }
  };
  function picture(q,k,show){
    if(k==='dive')return `<div class="prediction-sub">
      <div><b>↑ 浮力 ${q.lift}</b>${img('sub')}<b>↓ 重力 ${q.mass}</b></div>
      <strong>${q.action[0]} · ${q.action[2]} ${q.unit} 格</strong></div>`;
    if(k==='moon')return `<div class="prediction-moon">${[q.a,(q.a+q.gap)%8,show?(q.a+q.gap*2)%8:null].map(i=>i==null?'<div class="unknown">?</div>':`<div>${modes.moon.disc(i)}<span>${modes.moon.names[i]}</span></div>`).join('<b>→</b>')}</div>`;
  }
  function adapt(c,k){
    if(c.version<2)return c;
    let l=c.l;
    const j=c.n%4;
    if(k==='lab'){
      if(j===0&&Math.floor(c.n/4)%3===0)l=c.d?2:0;
      if(j===1)l=c.d===0?6:c.d===1?9:12;
      if(j===2)l=c.d===0?3:c.d===1?7:11;
      if(j===3)l=[10,14,16][c.d];
    }
    if(k==='reef'){
      if(j===0&&Math.floor(c.n/4)%3===0)l=[1,6,13][c.d];
      if(j===1)l=[4,7,11][c.d];
      if(j===3)l=[7,11,16][c.d];
    }
    if(k==='moon'){
      if(j===0)l=[2,5,10][c.d];
      if(j===3)l=[4,10,17][c.d];
    }
    return {...c,l};
  }
  for(const k of ['light','dive','moon','power','reef','lab']){
    const s=modes[k],base={...s};
    s.predictSkill={light:'预测反射方向',dive:'预测浮沉',moon:'月相变化顺序',power:'识别闭合回路'}[k];
    s.make=c=>{
      if(c.version===2&&c.n%4===2&&predict[k]){
        const p=predict[k](c,base.make);
        return {...p,key:stamp([k,p.board?.key,p.a,p.gap,p.correct,p.action,p.mass,p.unit,p.lift]),prediction:true,start:[],answer:[p.correct]};
      }
      const q=base.make(adapt(c,k));
      if(c.version===2){
        if(k==='lab')q.skill=labScenes[q.scene]+'·'+({tune:'调条件',pair:'找对照',infer:'读证据'})[q.type];
        if(k==='power'&&q.branches.some(a=>a.type==='or')&&!q.limit)q.skill='并联开关';
        if(k==='light'&&c.d===2&&c.n%4===3){
          q.delayed=true;q.instruction='先转镜子再发光 · 试着照亮星星';q.skill='规划多次反射';
        }
      }
      return q;
    };
    if(!predict[k])continue;
    const controls=(q,b)=>q.choices.map((choice,i)=>button(i,choice,'forecast-choice',`aria-label="${k==='moon'?'月相选项'+(i+1):choice}" aria-pressed="${b[0]===i}"`)).join('');
    s.html=(q,b,reveal=false)=>{
      if(!q.prediction){
        const original=base.html(q,b);
        return q.delayed&&!reveal?original.replace(/<svg.*?<\/svg>/,'').replaceAll('reflector lit','reflector').replace('optics spark','optics'):original;
      }
      let pic=picture(q,k,reveal);
      if(q.board){
        pic=base.html(q.board,q.fixed,!reveal).replaceAll('data-act="change"','disabled').replace(/<span class="lamp-star".*?<\/span>/,'');
        if(!reveal&&k==='light')pic=pic.replace(/<svg.*?<\/svg>/,'').replaceAll('reflector lit','reflector').replace('optics spark','optics');
      }
      return `<div class="forecast for-${k}"><div class="forecast-picture" inert>${pic}</div><div class="forecast-row">${controls(q,b)}</div></div>`;
    };
    s.apply=(q,b,v)=>q.prediction?(/^\d$/.test(v)&&+v<q.choices.length?[+v]:undefined):base.apply(q,b,v);
    s.check=(q,b)=>q.prediction?b[0]===q.correct:base.check(q,b);
    s.solve=(q,b)=>q.prediction?(s.check(q,b)?[]:[String(q.correct)]):base.solve(q,b);
    s.clue=(q,b)=>q.prediction?q.tip:base.clue(q,b);
    s.error=(q,b)=>q.prediction?(b.length?q.tip:'先选一个预测，再验证'):base.error(q,b);
  }
})();
