// Sequences, grid search and optimisation. A board is always replayable from
// the input log. Solvers supply one demonstration. Judges accept alternatives.
(()=>{
  'use strict';
  const {add,btn,copy,esc}=CodeBay;
  const range=n=>Array.from({length:n},(_,i)=>i);
  const total=a=>a.reduce((s,x)=>s+x,0);
  const cost=(ok,n,best,msg,err)=>({ok,optimal:ok&&n===best,msg:ok?msg:err,score:'用了 '+n+' · 最少 '+best});
  const verdict=(ok,good,bad)=>({ok,msg:ok?good:bad});
  const eq=(a,b)=>a.join(',')===b.join(',');
  const rev=a=>a.slice().reverse();
  const uniq=a=>[...new Set(a)];
  const combinations=n=>range(1<<n).map(mask=>range(n).filter(i=>mask>>i&1));
  const pick=(a,I)=>I.map(i=>a[i]);
  const sameText=(a,b)=>a.length===b.length&&a.every((v,i)=>b[i]===v||b[i]==='?');
  const alpha='ABCDE',fill=(c,n,k)=>range(n).map(()=>alpha[c.int(0,k-1)]);
  const word=(a,I)=>pick(a,I).join('');
  const ribbon=(s,n='')=>`<div class="xp-ribbon"><b>${s}</b>${n!==''?'<em>'+n+'</em>':''}</div>`;
  const wrap=(key,...parts)=>`<section class="xp xp-${key}" style="--poster:url(art/${key}.webp)">${parts.join('')}</section>`;
  const tray=(content,cls='')=>`<div class="xp-tray ${cls}">${content}</div>`;
  const bead=(v,label=v)=>`<span class="xp-bead xp-${v}">${label}</span>`;
  const beads=a=>tray(a.map(v=>bead(v)).join(''),'xp-mini');
  const chip=(key,label,on=false,cls='',off=false)=>btn(key,label,'xp-key '+cls+(on?' xp-on':''),off?'disabled':'');
  const row=(a,selected=[],prefix='',cls='')=>tray(a.map((v,i)=>chip(prefix+i,bead(v)+(selected.includes(i)?'<i>'+ (selected.indexOf(i)+1)+'</i>':''),selected.includes(i))).join(''),cls);
  const toggle=(list,i)=>list.includes(i)?list.filter(x=>x!==i):[...list,i].sort((a,b)=>a-b);
  const solve=q=>q.path;
  const tally=(s)=>s.length?s.join(''):'·';
  const switchIndex=(q,b,k)=>toggle(b,+k);
  function seedGame(zone,key,name,brief,skills,spec){
    // A shortest/longest or maximum/minimum objective must actually be met.
    // For movement puzzles a valid route is enough, with a separate efficiency badge.
    const mustOptimise={string:4,palin:4,flags:0,span:1,fuse:1,rise:0,coins:1};
    const coaching={string:'目标串对了，再把首尾往里收一收',palin:'已经对称了，试试保留更多珠子',
      flags:'这段能配上，还有更长的旗语',span:'再移动端点，试试另一段',fuse:'重来试试另一种合并顺序',
      rise:'顺序正确，还有更高分的鱼队',coins:'金额正确，换一组币可以更省'};
    add(zone,key,{name,brief,skills,solve,...spec,judge(q,b){
      const v=spec.judge(q,b);
      if(v.ok&&v.optimal===false&&q.d>=mustOptimise[key])return {...v,ok:false,msg:coaching[key]};
      return v;
    },make(c){
      for(let i=0;i<100;i++){
        const q=spec.make(c);
        if(q&&q.path?.length)return q;
      }
      throw Error('No layout '+key);
    }});
  }
  seedGame(6,'string','彩珠寻串','按样串起彩珠',['连续片段匹配','含通配符的匹配','保持先后找子序列','限制相邻匹配间距','最短子序列窗口'],{
    make(c){
      const {d,n}=c,N=d<2?6:9+n%2,m=2+Math.min(2,d)+(n>1?1:0),a=fill(c,N,3+(d>2));
      const sets=combinations(N).filter(I=>I.length===m&&I.every((x,i)=>!i||x-I[i-1]<=(d<2?1:d===3?2:N)));
      const target=pick(a,c.pick(sets));if(d===1||d===3)target[c.int(0,m-1)]='?';
      const options=sets.filter(I=>sameText(pick(a,I),target));
      options.sort((x,y)=>x.at(-1)-x[0]-y.at(-1)+y[0]);
      const path=options[0];
      return {a,target,start:[],path,goal:['连着选出同样的珠串','连着选，问号可配任意珠','按原顺序选，可跳过','按顺序配串，最多隔一颗','选出跨度最短的目标串'][d],tip:d===3?'点亮下方彩珠，问号配任意珠':'点亮下方彩珠，再点一次取消',test:'串珠',
        hint:'试着从第 '+(path[0]+1)+' 颗开始。'+(d===4?'选好末尾后，向前收紧起点。':'按下方编号从小到大读。'),
        idea:['连续的一段叫子串。','通配符可以匹配任意一个字符。','子序列可以跳过元素，前后顺序不变。','记录上一个位置，就能检查距离。','找到终点后从右往左再找一遍，可以缩小窗口。'][d]};
    },
    html(q,b){return wrap(q.id,ribbon('目标串',q.target.length+' 颗'),beads(q.target),row(q.a,b),ribbon('已选 '+tally(pick(q.a,b)),q.d===4?'跨度 '+(b.length?b.at(-1)-b[0]+1:0):b.length+'/'+q.target.length))},
    move:switchIndex,
    judge(q,b){
      if(!sameText(pick(q.a,b),q.target))return {ok:false,msg:'从左往右读，对比目标的字母和颗数'};
      if(b.some((x,i)=>i&&x-b[i-1]>(q.d<2?1:q.d===3?2:99)))return {ok:false,msg:q.d===3?'两颗之间最多跳过一颗':'珠子要挨在一起'};
      if(q.d!==4)return {ok:true,msg:'目标串已经集齐！'};
      const span=a=>a.at(-1)-a[0]+1;
      return {ok:true,msg:'目标串已经集齐！',optimal:span(b)===span(q.path),score:'跨度 '+span(b)+' · 最短 '+span(q.path)};
    }
  });
  seedGame(6,'palin','海豚镜像','补出左右对称串',['两端对位','奇数回文中心','偶数回文修补','删除生成回文串','最长回文子序列'],{
    make(c){
      const {d,n}=c, size=[4,5,6,7,8][d]+(n%2)*(d===4?1:2), half=fill(c,Math.floor(size/2),d<1?2:3);
      const a=half.concat(size%2?fill(c,1,3):[],rev(half)),open=[],path=[];
      if(d<3){
        for(const i of c.mix(range(half.length)).slice(0,d+1)){
          const j=c.pick([i,size-i-1]);open.push(j);
          for(let count=0;count<=alpha.indexOf(a[j]);count++)path.push(j);
          a[j]='?';
        }
      }else{
        const palette=uniq(a);if(palette.length<2)return;
        for(const i of c.mix(range(size)).slice(0,d-1))a.splice(i,0,c.pick(palette));
        if(eq(a,rev(a)))return;
        const choices=combinations(a.length).filter(I=>eq(pick(a,I),rev(pick(a,I)))).sort((x,y)=>y.length-x.length);
        path.push(...range(a.length).filter(i=>!choices[0].includes(i)));
        if(d===4&&path.length<2)return;
      }
      return {a,open,path,start:d<3?a:[],goal:d<3?'让正读和倒读一样':d===3?'删去最多两颗，拼出回文':'删最少的珠子，拼出回文',tip:d<3?'点问号换字母，对照两头':'点珠子删去，再点可放回',test:'照镜子',
        hint:d<3?'第 '+(open[0]+1)+' 颗要和第 '+(size-open[0])+' 颗一样。':'先试着删掉第 '+(path[0]+1)+' 颗，比较剩下的两端。',
        idea:d<3?'回文从两端往中间看，每一对都相同。':'若两端不同，可以分开考虑去掉左端或右端，保留更长的结果。'};
    },
    html(q,b){
      const left=q.d<3?b:q.a.filter((_,i)=>!b.includes(i));
      return wrap(q.id,ribbon('正读 '+tally(left),'倒读 '+tally(rev(left))),tray((q.d<3?b:q.a).map((v,i)=>chip(i,bead(v),false,q.d>=3&&b.includes(i)?'xp-cross':'',q.d<3&&!q.open.includes(i))).join('')),ribbon(q.d<3?'还差 '+b.filter(v=>v==='?').length+' 颗':'已删去 '+b.length+' 颗',eq(left,rev(left))&&!left.includes('?')?'对称 ✓':'对照两端'));
    },
    move(q,b,k){
      if(q.d>=3)return toggle(b,+k);
      if(!q.open.includes(+k))return null;
      b[k]=alpha[(alpha.indexOf(b[k])+1)%3];return b;
    },
    judge(q,b){
      if(q.d<3)return verdict(!b.includes('?')&&eq(b,rev(b)),'两边完全相同','最左和最右配成一对，再往里看');
      const a=q.a.filter((_,i)=>!b.includes(i));
      return cost(a.length>=2&&eq(a,rev(a))&&(q.d>3||b.length<=2),b.length,q.path.length,'回文出现啦！','至少留两颗，正读和倒读要完全相同');
    }
  });
  const packRuns=(a,limit)=>{const groups=[];for(const v of a){
    const p=groups.at(-1);if(!p||p[0]!==v||p[1]>=limit)groups.push([v,1]);else p[1]++;
  }return groups};
  const codeLine=groups=>groups.map(([v,x])=>bead(v,v+'×'+x)).join('');
  seedGame(6,'zip','海螺短报','展开和压缩信号',['按次数展开','连续字符分段','相邻信号归并','限长游程编码','反向编码与拆段'],{
    make(c){
      const {d,n}=c,k=d===0?2:3+(n%2),limit=d>=3?c.int(2,3):9;
      const a=[];for(let i=0;i<k;i++){
        const v=i===0&&!c.extra?alpha[(n+d)%3]:c.pick(Array.from('ABC').filter(x=>x!==a.at(-1)));
        a.push(...Array(c.int(1,d>=3?4:3)).fill(v));
      }
      if(a.length>13||d>=3&&!packRuns(a,9).some(p=>p[1]>limit))return;
      const goal=d===4?rev(a):a,groups=packRuns(goal,limit);
      if(groups.length>6)return;
      const path=d===0?goal:groups.map(([v,n])=>v+n);
      return {a,groups,path,start:[],limit,goal:['还原海螺里的信号','按段记录相同的字母','把相邻同字母合起来','每段先装满 '+limit+' 个再拆段','从右分段，先装满 '+limit+' 个'][d],
        tip:d===0?'按上方次数，逐个点字母':d>=3?'最后不足一段就按剩余数发':'点字母和次数的组合发送',test:'发报',
        hint:d===0?'第一段要按 '+a[0]+' 共 '+groups[0][1]+' 次。':'第一段发 '+path[0][0]+' × '+path[0][1]+'。相同的字母尽量合在一段。',
        idea:'把一连串相同符号存成符号和次数，就是游程编码。'};
    },
    html(q,b){
      const encoded=q.d>0,letters=encoded?b.map(x=>x[0].repeat(+x[1])).join(''):b.join('');
      return wrap(q.id,encoded?ribbon(q.d===4?'← 倒着读':'顺着读 →',q.d===1?q.groups.map(([v,x])=>v.repeat(x)).join('｜'):q.a.join('')):tray(codeLine(q.groups),'xp-mini'),ribbon('已发 '+(letters||'…'),b.length+' 次'),
        tray(Array.from('ABC',v=>range(encoded?Math.min(3,q.limit):1).map(j=>chip(encoded?v+(j+1):v,bead(v,encoded?v+'×'+(j+1):v))).join('')).join(''),'xp-codekeys'));
    },
    move(q,b,k){return b.length<14?[...b,k]:null},
    judge(q,b){return verdict(eq(q.path,b),'完整信号已送达！',q.d?'同字母尽量装满，再核对方向和数量':'先按第一个字母对应的次数')}
  });
  const pairs=['()','[]','{}'];
  function nesting(list){
    const stack=[];let deep=0;
    for(const v of list){
      if('([{'.includes(v))stack.push(v);
      else if(!pairs.includes(stack.pop()+v))return -1;
      deep=Math.max(deep,stack.length);
    }return stack.length?-1:deep;
  }
  seedGame(6,'bracket','贝壳配对','补齐开合的贝壳',['开合配对','嵌套的先后','多类括号配对','维护未闭合栈','限制最大嵌套层数'],{
    make(c){
      const {d,n}=c,types=d<2?1:d===2?2:3;
      const count=Math.min(5,d+2+n%2),keys=pairs.slice(0,types).join('').split('');
      let a=[];
      for(let i=0;i<count;i++)a.splice(c.int(0,a.length),0,...c.pick(pairs.slice(0,types)));
      const depth=nesting(a);
      if(d===4&&depth<2)return;
      const holes=c.mix(range(a.length)).slice(0,d+1).sort((a,b)=>a-b);
      if(!c.extra&&d<=1&&(n<2)!==(holes[0]<Math.ceil(a.length/2)))return;
      const path=pick(a,holes);for(const i of holes)a[i]='_';
      return {keys,path,a,holes,start:[],depth,goal:d===4?'配对，最深恰好 '+depth+' 层':'让每个左括号正确合上',tip:'依次补空，先合上最里面的一对',test:'配对',
        hint:'第一个空可以填 '+path[0]+'。右括号总要配最近未合上的左括号。',
        idea:'每遇到左括号就入栈，遇到右括号就检查栈顶。'};
    },
    html(q,b){
      const a=q.a.slice();b.forEach((v,i)=>a[q.holes[i]]=v);
      return wrap(q.id,ribbon('从左往右填',b.length+' / '+q.path.length),`<div class="xp-brackets">${a.map((v,i)=>`<b class="${q.holes.includes(i)?'slot':''} ${i===q.holes[b.length]?'cursor':''}">${v}</b>`).join('')}</div>`,tray(q.keys.map(v=>chip(v,v,false,'xp-pair')).join('')));
    },
    move(q,b,k){return b.length<q.path.length?[...b,k]:null},
    judge(q,b){
      const a=q.a.slice();b.forEach((v,i)=>a[q.holes[i]]=v);
      const depth=nesting(a);
      return verdict(depth>0&&(q.d<4||depth===q.depth),'括号全部闭合！',depth<0?'检查空格和每一对括号的方向、种类':'目前最深 '+depth+' 层，目标 '+q.depth+' 层');
    }
  });
  // Find a longest pair of matching flag strips. At tier five gaps are legal.
  function strips(a,d){
    const all=combinations(a.length).filter(v=>v.length&&(d===4||v.at(-1)-v[0]+1===v.length)&&
      (d!==0||v[0]===0)&&(d!==1||v.at(-1)===a.length-1));
    return all.sort((u,v)=>v.length-u.length);
  }
  function agree(a,b,d){
    return a.length===b.length&&a.filter((v,i)=>v!==b[i]).length<=(d===3?1:0);
  }
  seedGame(6,'flags','船旗比对','找两船的共同旗语',['最长公共前缀','最长公共后缀','最长公共子串','容许一次不同的匹配','最长公共子序列'],{
    make(c){
      const {d,n}=c,N=4+(d>0)+(d>=2),x=fill(c,N,4),y=fill(c,N,4),p=c.int(1,N-1);
      if(!d)y.splice(0,p,...x.slice(0,p));if(d===1)y.splice(-p,p,...x.slice(-p));
      const list=strips(x,d);
      for(const I of list)for(const J of list)if(agree(pick(x,I),pick(y,J),d)){
        if(I.length===N||d>=2&&I.length<2)return;
        if(d===4&&[I,J].every(a=>a.at(-1)-a[0]+1===a.length))return;
        return {x,y,path:[...I.map(i=>'x'+i),...J.map(i=>'y'+i)],start:{x:[],y:[]},
          goal:['从左边起，找最长相同旗语','从右边起，找最长相同旗语','两行选最长相同连续段','选最长连续段，允许一处不同','找最长相同旗语，可以跳过'][d],
          tip:'上下两行各点一组旗，按原顺序比',test:'对旗',hint:'上排可以从第 '+(I[0]+1)+' 面旗开始，试着在下排找到对应的旗。',
          idea:['从左端连续匹配的部分叫公共前缀。','从右端连续匹配的部分叫公共后缀。','公共子串的两个起点可以不同。','逐个对齐，只要记录不同的位置数。','选两边都能保持顺序的旗子，就得到了公共子序列。'][d]};
      }
    },
    html(q,b){return wrap(q.id,ribbon('上船 '+(word(q.x,b.x)||'…'),'下船 '+(word(q.y,b.y)||'…')),row(q.x,b.x,'x','xp-flags'),row(q.y,b.y,'y','xp-flags'))},
    move(q,b,k){const [side,i]=k;b[side]=toggle(b[side],+i);return b},
    judge(q,b){
      const good=I=>strips(q.x,q.d).some(z=>eq(z,I));
      if(!good(b.x)||!good(b.y)||!agree(pick(q.x,b.x),pick(q.y,b.y),q.d))return {ok:false,msg:'核对两行的起点、长度和旗语'};
      const best=q.path.length/2;
      return {ok:true,optimal:b.x.length===best,msg:b.x.length===best?'已经找到最长旗语！':'旗语相合，还有更长的解',score:'选了 '+b.x.length+' · 最长 '+best};
    }
  });

  // All grid coordinates are row-major. Search nodes retain paths to support
  // deterministic playback, minimum moves and independent acceptance tests.
  const pos=(i,s)=>[i%s,Math.floor(i/s)];
  const index=(x,y,s)=>x>=0&&x<s&&y>=0&&y<s?x+y*s:-1;
  const dirs=[[0,-1],[1,0],[0,1],[-1,0]],arrows=['↑','→','↓','←'];
  const around=(i,s,diag=false)=>{const [x,y]=pos(i,s);return (diag?dirs.concat([[1,1],[-1,-1],[-1,1],[1,-1]]):dirs).map(([dx,dy])=>index(x+dx,y+dy,s)).filter(i=>i>=0)};
  const grid=(s,cell,cls='')=>`<div class="xp-grid ${cls}" style="--s:${s}">${range(s*s).map(cell).join('')}</div>`;
  function bfs(start,keys,next,won,max=10000){
    const todo=[[start,[]]],visited=new Set([JSON.stringify(start)]);
    for(let t=0;t<todo.length&&t<max;t++){
      const [node,path]=todo[t];
      if(won(node))return path;
      for(const k of keys){
        const branch=next(node,k);if(!branch)continue;
        const token=JSON.stringify(branch);
        if(!visited.has(token)){visited.add(token);todo.push([branch,path.concat(k)])}
      }
    }
  }
  const marker=x=>`<img class="xp-face" src="art/${x}.webp" alt="">`;
  const swatch=v=>`<b class="xp-cell xp-${alpha[v]}">${['◆','★','●','✚','▲'][v]}</b>`;
  const pane=(s,a,small=false)=>grid(s,i=>swatch(a[i]),small?'xp-little':'');
  const recipe={r:'右转',l:'左转',h:'左右翻',v:'上下翻',t:'转置',p:'顶行下移',c:'首列右移'};
  const tileStep=(a,s,k)=>a.map((_,i)=>{
    const [x,y]=pos(i,s);
    const src={r:[y,s-1-x],l:[s-1-y,x],h:[s-1-x,y],v:[x,s-1-y],t:[y,x],p:[x,(y+1)%s],c:[(x+1)%s,y]}[k];
    return a[index(...src,s)];
  });
  seedGame(7,'tile','海岛拼画','转动整块拼图',['平面旋转','水平与垂直对称','组合变换','矩阵的行列互换','行列循环移位'],{
    make(c){
      const {d,n}=c,s=d<1?2:3,keys=['rl','hv','rhv','rth','rpc'][d].split('');
      const a=range(s*s).map(()=>c.int(0,d<2?2:4));
      const ops=range(Math.min(6,1+Math.floor(d/2)+n%2)).map(()=>c.pick(keys));
      const target=ops.reduce((v,k)=>tileStep(v,s,k),a);
      const path=bfs(a,keys,(v,k)=>tileStep(v,s,k),v=>eq(v,target));
      if(!path||path.length<Math.min(d,2)||d===4&&path.length<3||d===3&&!path.includes('t'))return;
      return {a,s,keys,target,path,start:{a,n:0},goal:'把大图变成小图的样子',tip:d===4?'顶行搬到底，首列搬到最右':d===3?'转置把每一行变成对应的列':'点下面的按钮翻转或旋转',test:'拼好',
        hint:'先试「'+recipe[path[0]]+'」，盯住左上角图案的去向。',
        idea:['旋转时，原来的行会变成列。','沿同一条轴镜像两次会回到原图。','相同操作换个顺序，结果可能不同。','转置就是把行号和列号互换。','循环移位把移出的一端接到另一端。'][d]};
    },
    html(q,b){return wrap(q.id,`<div class="xp-panes"><div>目标${pane(q.s,q.target,true)}</div>${pane(q.s,b.a)}</div>`,tray(q.keys.map(k=>chip(k,recipe[k])).join('')))},
    move(q,b,k){return {a:tileStep(b.a,q.s,k),n:b.n+1}},
    judge(q,b){return cost(eq(b.a,q.target),b.n,q.path.length,'拼图对上啦！','对照小图，再看看四个角')}
  });
  function flood(a,s,color,diag){
    if(a[0]===color)return;
    const cells=[0],b=a.slice();
    for(let h=0;h<cells.length;h++){
      const i=cells[h];b[i]=color;
      for(const n of around(i,s,diag))if(a[n]===a[0]&&!cells.includes(n))cells.push(n);
    }
    return b;
  }
  seedGame(7,'paint','章鱼染色','让颜色漫过礁石',['连通块染色','扩展连通区域','八方向连通','指定终点颜色','最少染色操作'],{
    make(c){
      const {d}=c,s=d<2?3:4,keys=range(d===0?2:d<3?3:4),diag=d===2,target=d===3?c.pick(keys):null;
      const a=range(s*s).map(()=>c.pick(keys));
      const path=bfs(a,keys,(a,k)=>flood(a,s,k,diag),a=>a.every(v=>v===(target??a[0])));
      if(!path||path.length<(d===4?4:2))return;
      return {a,s,diag,target,keys,path,start:{a,n:0},goal:target!=null?'全部染成 '+['◆','★','●','✚'][target]:'让全图只剩一种颜色',tip:diag?'点颜料，左上角连同斜角一起扩展':'点颜料，左上角沿相邻同色块扩展',test:'涂好',
        hint:'第一笔选 '+['◆','★','●','✚'][path[0]]+'，把旁边的同色块连起来。',idea:diag?'允许走对角线时，更多格子会连在一起。':'从起点向相邻同色格不断扩展，就是泛洪填充。'};
    },
    html(q,b){return wrap(q.id,ribbon('从金框开始',q.diag?'可斜着连':'上下左右'),grid(q.s,i=>swatch(b.a[i]),'xp-paintbox'),tray(q.keys.map(k=>chip(k,swatch(k),b.a[0]===k,'xp-dye')).join('')))},
    move(q,b,k){const a=flood(b.a,q.s,+k,q.diag);return a?{a,n:b.n+1}:null},
    judge(q,b){return cost(b.a.every(v=>v===(q.target??b.a[0])),b.n,q.path.length,'整片礁石同色了！','左上角先连成一大片，留意角落')}
  });
  function skate(q,b,key){
    const [dx,dy]=dirs[key];let [x,y]=pos(b.i,q.s), i=b.i, stars=b.stars;
    for(;;){
      const n=index(x+dx,y+dy,q.s);
      if(n<0||q.rock.includes(n))break;
      i=n;x+=dx;y+=dy;
      const bit=q.toys.indexOf(i);
      if(bit>=0)stars|=1<<bit;
      if(q.stops.includes(i))break;
    }
    if(i!==b.i)return {i,stars};
  }
  const skated=(q,b)=>b.i===q.end&&b.stars===(1<<q.toys.length)-1;
  seedGame(7,'ice','企鹅冰道','借墙停在冰屋',['滑行到边界','障碍物停靠','中途刹车点','带收集状态的搜索','多目标最短滑行'],{
    make(c){
      const {d}=c,s=d<2?4:5,cells=c.mix(range(s*s)),start={i:cells.pop(),stars:0};
      const end=cells.pop(),toys=cells.splice(0,Math.max(0,d-2)),stops=cells.splice(0,d>=2?2:0);
      const rock=cells.splice(0,[0,3,4,4,5][d]),q={s,end,toys,rock,stops};
      if(!d)q.end=c.pick([0,3,12,15].filter(i=>i!==start.i));
      const path=bfs(start,range(4),(b,k)=>skate(q,b,k),b=>skated(q,b));
      if(!path||path.length<Math.min(d+1,4)||path.length>10)return;
      if(d===2){
        let state=start;
        if(!path.some(k=>{state=skate(q,state,k);return stops.includes(state.i)}))return;
      }
      return {...q,path,start:{...start,n:0},goal:d>2?'集齐星星，停在小屋':'让企鹅停在小屋',tip:d<2?'点方向，滑到边界或石头前才停':'撞墙会停，遇橙色垫也会停',test:'到家',
        hint:'第一步向 '+arrows[path[0]]+' 滑。想想从哪里出发，能刚好停在小屋。',idea:'把每个能停住的地方看作一个点，一次滑行就是一条边。'};
    },
    html(q,b){return wrap(q.id,grid(q.s,i=>`<b class="${q.rock.includes(i)?'rock':q.stops.includes(i)?'mat':i===q.end?'hut':''}">${b.i===i?marker('ice'):q.rock.includes(i)?'⛰':i===q.end?'⌂':q.toys.includes(i)&&!(b.stars>>q.toys.indexOf(i)&1)?'★':q.stops.includes(i)?'⊙':''}</b>`,'xp-rink'),tray(arrows.map((v,i)=>chip(i,v,false,'xp-pair')).join('')))},
    move(q,b,k){const a=skate(q,b,+k);return a?{...a,n:b.n+1}:null},
    judge(q,b){return cost(skated(q,b),b.n,q.path.length,'企鹅平安到家！',b.stars<(1<<q.toys.length)-1?'还漏了星星，试试从旁边滑过':'经过小屋不够，要刚好停住')}
  });
  const twist=(q,a,k)=>a.map((v,i)=>(v+q.links[k][i]+4)%4);
  seedGame(7,'wheel','水轮连轴','转动相连的轮盘',['四个方向循环','相邻同向传动','相邻反向传动','环形传动链','联立模四方程'],{
    make(c){
      const {d}=c,N=[2,3,3,4,5][d];
      const links=range(N).map(i=>range(N).map(j=>i===j?1:!d?0:j===(i+1)%N&&(d>2||j>0)?(d===1?1:-1):d===4&&j===(i+2)%N?1:0));
      const keys=range(N),target=keys.map(()=>c.int(0,3)),q={links,target,keys};
      const a=range(c.int(2,3+d)).reduce(v=>twist(q,v,c.pick(keys)),target);
      const path=bfs(a,keys,(v,k)=>twist(q,v,k),v=>eq(v,target));
      if(!path||path.length<d+1||path.length>12)return;
      return {...q,path,start:{a,n:0},goal:'把水轮箭头对准上方目标',tip:['点水轮，顺时针转一格','点水轮，右邻也顺时针转','点水轮，右邻反向转','右邻反转，末轮会带动首轮','右邻反转，隔一个同向转，首尾相连'][d],test:'送水',
        hint:'先转第 '+(path[0]+1)+' 个轮子。每个轮子转四次等于没转。',
        idea:'同一组轮子转动的总效果只取决于各自的次数。'};
    },
    html(q,b){return wrap(q.id,ribbon('目标方向','转了 '+b.n+' 次'),`<div class="xp-wheels">${b.a.map((v,i)=>`<div><b>${arrows[q.target[i]]}</b>${chip(i,'<span>'+arrows[v]+'</span>',v===q.target[i],'xp-wheel')}<small>${i+1}</small></div>`).join('')}</div>`)},
    move(q,b,k){return {a:twist(q,b.a,+k),n:b.n+1}},
    judge(q,b){return cost(eq(b.a,q.target),b.n,q.path.length,'水流通了！','绿色轮已对准，留意转动的邻居')}
  });
  function clash(q,a,b){
    const [x,y]=pos(a,q.s),[u,v]=pos(b,q.s);
    return x===u||y===v||(q.diag&&Math.abs(x-u)===Math.abs(y-v));
  }
  function queens(q,at=0,used=[]){
    if(at===q.s)return used;
    for(const x of range(q.s)){
      const i=at*q.s+x;
      if(q.block.includes(i)||used.some(j=>clash(q,i,j)))continue;
      if(q.fixed.some(j=>Math.floor(j/q.s)===at&&j!==i))continue;
      const r=queens(q,at+1,used.concat(i));if(r)return r;
    }
  }
  seedGame(7,'crown','海马棋局','在棋盘放皇冠',['行列唯一约束','禁用格排列','锁定位置与排除','四皇后约束','五皇后回溯'],{
    make(c){
      const {d}=c,s=[3,4,4,4,5][d],all=c.mix(range(s*s)),fixed=d===2?[all.shift()]:[],block=all.slice(0,[0,4,5,2,5][d]);
      if(!d)fixed.push(all.shift());
      const q={s,fixed,block,diag:d>=3},path=queens(q)?.filter(i=>!fixed.includes(i));
      return {...q,path,start:fixed,goal:'放 '+s+' 顶皇冠，别冲突',tip:d>=3?'不能同行、同列或同斜线':'每行每列各一顶，灰格不能放',test:'检阅',
        hint:path?'先试第 '+(Math.floor(path[0]/s)+1)+' 行第 '+(path[0]%s+1)+' 格，冲突就退回上一步。':'',
        idea:d>=3?'逐行尝试，没位置时退回上一行换一个位置，就叫回溯。':'一个格子占用一行和一列，可以排除整行整列。'};
    },
    html(q,b){return wrap(q.id,ribbon('已放 '+b.length+'/'+q.s,'红色表示冲突'),grid(q.s,i=>{
      const bad=b.includes(i)&&b.some(j=>j!==i&&clash(q,i,j));
      return chip(i,b.includes(i)?'♛':q.block.includes(i)?'×':'·',b.includes(i),bad?'xp-danger':q.fixed.includes(i)?'xp-fixed':q.block.includes(i)?'xp-closed':'',q.block.includes(i)||q.fixed.includes(i));
    },'xp-chess'))},
    move(q,b,k){if(q.block.includes(+k)||q.fixed.includes(+k))return null;return toggle(b,+k)},
    judge(q,b){return verdict(b.length===q.s&&!b.some(i=>b.some(j=>j!==i&&clash(q,i,j))),'每顶皇冠都有自己的位置！','检查数量和红色冲突格')}
  });


  // Interval counting, optimal merging, subsequences, coin change, sorted runs.
  const sum=(a,ids)=>total(pick(a,ids));
  const interval=(a,b)=>range(Math.abs(a-b)+1).map(i=>i+Math.min(a,b));
  seedGame(8,'span','测量海滩','圈出一段宝物',['区间求和','固定长度窗口','最短达标区间','负权最大子段','区间长度与最优和'],{
    make(c){
      const {d,n}=c,N=d<2?6:9+n%2, len=c.int(2,d<=1?3:5),a=range(N).map(()=>c.int(d<3?1:-8,9));
      const m=c.int(0,N-len), target=total(a.slice(m,m+len)),list=strips(a,2);
      let opts=list.filter(I=>[sum(a,I)===target,I.length===len,sum(a,I)>=target,true,I.length<=len][d]);
      if(d===2)opts.sort((x,y)=>x.length-y.length);
      else if(d)opts.sort((x,y)=>sum(a,y)-sum(a,x));
      const best=opts[0];if(!best||best.length<2||d>=3&&a.every(v=>v>=0))return;
      return {a,target,len,path:[best[0],best.at(-1)],start:[],goal:['圈一段，和为 '+target,'连取 '+len+' 格，和最大','和至少 '+target+'，长度最短','圈出总和最大的一段','最多 '+len+' 格，让和最大'][d],tip:'依次点起点、终点，再点可重选',test:'测量',
        hint:'试试从第 '+(best[0]+1)+' 格开始，向右挪动终点观察总和。',
        idea:['两个位置的前缀和相减，能算出中间这一段的和。','窗口向右滑，减掉左边离开的数，加上右边新来的数。','全是正数时，一旦达标，就可以从左边收缩。','如果之前的累计和为负，从当前位置另起一段更好。','限定了长度，比较时要排除太远的起点。'][d]};
    },
    html(q,b){
      const I=b.length?interval(b[0],b.at(-1)):[];
      return wrap(q.id,ribbon('长度 '+I.length,'总和 '+sum(q.a,I)),tray(q.a.map((v,i)=>chip(i,v,I.includes(i),'xp-calc '+(v<0?'xp-neg':''))).join('')),ribbon(['选起点','再点终点','已圈好'][b.length],b.map(i=>'第'+(i+1)+'格').join(' → ')));
    },
    move(q,b,k){return b.length===1?[...b,+k]:[+k]},
    judge(q,b){
      if(b.length<2)return {ok:false,msg:'还要选好区间的两个端点'};
      const I=interval(...b),v=sum(q.a,I),best=interval(...q.path),n=I.length;
      if(!q.d)return verdict(v===q.target,'区间总数正确！','调整端点，看总和怎样变化');
      if(q.d===2)return cost(v>=q.target,n,best.length,'已经达到目标！','总和还不够大');
      if(q.d===1&&n!==q.len||q.d===4&&n>q.len)return {ok:false,msg:'请检查选中区间的长度'};
      return {ok:true,msg:'测量完毕！',score:'总和 '+v+' · 最高 '+sum(q.a,best),optimal:v===sum(q.a,best)};
    }
  });
  function joinPair(a,i,j){
    const lo=Math.min(i,j),hi=Math.max(i,j);
    return a.filter((_,k)=>k!==hi).map((v,k)=>k===lo?v+a[hi]:v);
  }
  function bubblePlan(a,near=false,big=false,memo=new Map()){
    if(a.length===1)return {cost:0,path:[]};
    if(memo.has(a.join()))return memo.get(a.join());
    let best;
    for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length&&(!near||j===i+1);j++){
      const tail=bubblePlan(joinPair(a,i,j),near,big,memo),cost=tail.cost+a[i]+a[j];
      if(!best||(big?cost>best.cost:cost<best.cost))best={cost,path:[i,j,...tail.path]};
    }
    memo.set(a.join(),best);return best;
  }
  seedGame(8,'fuse','泡泡合并','每次融合两个泡泡',['合并与缩减','合并开销累加','最优合并顺序','最大开销的构造','相邻合并区间规划'],{
    make(c){
      const {d}=c,a=range([3,4,5,5,6][d]).map(()=>c.int(1,5+d*2)),plan=bubblePlan(a,d===4,d===3);
      return {start:{a,cost:0,i:-1},...plan,goal:['把所有泡泡合成一个','合成一个，只花 '+plan.cost+' 点','合成一个，花费最低','合成一个，总分最高','只合相邻，花费最低'][d],
        tip:'点两个泡泡，每次计入两数之和',test:'收泡',
        hint:'先把 '+a[plan.path[0]]+' 和 '+a[plan.path[1]]+' 融在一起。'+(d===4?'注意不能跨过邻居。':'先合的数会被多次算入。'),
        idea:d===4?'限制相邻时，可以枚举最后一次合并的分界点。':d===3?'反复合并最大的两个数，能让大数计入更多次。':'每次合并最小的两个数能让总花费最少，也是哈夫曼编码的思路。'};
    },
    html(q,b){return wrap(q.id,ribbon('还剩 '+b.a.length+' 个',(q.d===3?'总分 ':'总花费 ')+b.cost),tray(b.a.map((v,i)=>chip(i,v,b.i===i,'xp-orb',q.d===4&&b.i>=0&&Math.abs(b.i-i)>1)).join('')),ribbon(b.i<0?'挑第一个泡泡':'已选 '+b.a[b.i],q.d===4?'只能相邻':q.d===1&&b.a.length>1?'最省一对 '+total([...b.a].sort((x,y)=>x-y).slice(0,2)):'点两个合并'))},
    move(q,b,k){
      const j=+k;if(b.i===j)b.i=-1;
      else if(b.i<0)b.i=j;
      else{
        if(q.d===4&&Math.abs(j-b.i)>1)return null;
        b.cost+=b.a[b.i]+b.a[j];b.a=joinPair(b.a,b.i,j);b.i=-1;
      }return b;
    },
    judge(q,b){
      if(b.a.length!==1)return {ok:false,msg:'泡泡还没有合成一个'};
      if(!q.d)return {ok:true,msg:'合成了 '+b.a[0]+' 号大泡泡！'};
      return {ok:true,optimal:b.cost===q.cost,msg:'合并完成！',score:'累计 '+b.cost+(q.d===3?' · 最高 ':' · 最低 ')+q.cost};
    }
  });
  function validJump(d,nums){
    return nums.every((v,i)=>!i||[v>nums[i-1],v<nums[i-1],v>=nums[i-1],v>nums[i-1]&&v-nums[i-1]<=3,v>nums[i-1]][d]);
  }
  seedGame(8,'rise','飞鱼跃浪','选出跳跃的鱼队',['严格递增子序列','递减序列选择','允许相等的递增序列','限制跳跃差值','最大权递增子序列'],{
    make(c){
      const {d}=c,N=d===0?5:d<3?7:9,a=range(N).map(()=>c.int(1,9)),values=a.map(()=>c.int(1,9));
      const score=I=>d===4?sum(values,I):I.length;
      const best=combinations(N).filter(I=>validJump(d,pick(a,I))).sort((x,y)=>score(y)-score(x))[0];
      if(best.length<3||best.length===N||d===2&&uniq(pick(a,best)).length===best.length)return;
      return {a,values,path:best,start:[],best:score(best),goal:['升序选 '+best.length+' 条鱼','降序选 '+best.length+' 条鱼','从小到大选 '+best.length+' 条，可相等','每次升 1 到 3，选 '+best.length+' 条','升序选鱼，收集 '+score(best)+' 星'][d],
        tip:d<4?'从左向右读，可以跳过一些鱼':'大数是高度，小星星是得分',test:'跳跃',
        hint:'一种好走法从第 '+(best[0]+1)+' 条开始，下一条选高度 '+a[best[1]]+'。',
        idea:d<4?'记住以每个位置结尾的最长长度，就能从前往后推算。':'最大得分不一定来自最长的序列，比较之前各条路线的累计收益。'};
    },
    html(q,b){return wrap(q.id,ribbon('鱼队 '+(pick(q.a,b).join('›')||'…'),q.d===4?'★ '+sum(q.values,b):b.length+' 条'),
      tray(q.a.map((v,i)=>chip(i,v+(q.d===4?'<small>★'+q.values[i]+'</small>':''),b.includes(i),'xp-fish')).join('')),
      ribbon(q.d===1?'越游越低 ↘':q.d===2?'一样高也行':'越游越高 ↗',b.length<2?'至少选两条':validJump(q.d,pick(q.a,b))?'顺序正确':'再看看相邻高度'))},
    move:switchIndex,
    judge(q,b){
      if(b.length<2||!validJump(q.d,pick(q.a,b)))return {ok:false,msg:'检查鱼队中每两条鱼的高度'};
      const score=q.d===4?sum(q.values,b):b.length;
      return {ok:true,msg:'整队跃出水面！',optimal:score===q.best,score:'得分 '+score+' · 最高 '+q.best};
    }
  });
  function changePlan(v,stock,goal,cost){
    // Bounded knapsack, one pass per physical coin. Iterate downward to
    // prevent the current coin from being spent twice in the same pass.
    const dp=Array(goal+1);dp[0]={path:[],best:0};
    for(let i=0;i<v.length;i++)for(let j=0;j<stock[i];j++)for(let t=goal;t>=v[i];t--){
      const p=dp[t-v[i]];if(!p)continue;
      if(!dp[t]||dp[t].best>p.best+cost[i])dp[t]={path:[...p.path,i],best:p.best+cost[i]};
    }
    return dp[goal];
  }
  seedGame(8,'coins','金币兑换','用最少的币付款',['重复选取面额','最少硬币数','识别贪心反例','有限数量的兑换','带权兑换成本'],{
    make(c){
      const {d,n}=c,a=d===2&&!c.extra?n+3:c.int(3,10),v=d===2?[1,a,a+c.int(1,a-2)]:[1,...c.mix(range(9).map(i=>i+2)).slice(0,d<2?2:3).sort((x,y)=>x-y)];
      const goal=d===2?2*a:c.int(7+3*d,15+5*d),stock=v.map(()=>d>=3?c.int(1,3):goal),cost=v.map(()=>d===4?c.int(1,6):1);
      const p=changePlan(v,stock,goal,cost);if(!p||p.path.length<2||p.path.length>8||d===2&&a<=2)return;
      return {v,stock,cost,...p,start:[],goalValue:goal,goal:'凑齐 '+goal+' 元'+(d===4?'，运费最低':d?'，用币最少':''),
        tip:d===4?'点金币付款，下方标有余量和运费':d>=3?'点面额付款，留意剩余数量':'同一面额可以点多次',test:'付款',
        hint:'先放一枚 '+v[p.path[0]]+' 元的。'+(d===2?'先拿最大面额可能要多用币。':'想想剩余金额可以怎么凑。'),
        idea:d===4?'只记枚数会忽略运费，要比较到达相同金额的最低费用。':d===2?'总选最大面额不一定最省，可以比较不同的第一枚。':'记下每个较小金额的最少用币数，再推算下一个金额。'};
    },
    html(q,b){return wrap(q.id,ribbon('已付 '+sum(q.v,b)+' / '+q.goalValue+' 元',q.d===4?'运费 '+sum(q.cost,b):b.length+' 枚'),tray(q.v.map((v,i)=>{
      const n=q.stock[i]-b.filter(x=>x===i).length;
      return chip(i,'<b>'+v+'</b>'+(q.d>=3?'<small>剩 '+n+' 枚'+(q.d===4?'<br>运费 '+q.cost[i]:'')+'</small>':''),false,'xp-coin',!n);
    }).join('')),ribbon('钱袋',pick(q.v,b.slice(-9)).join(' + ')||'空'))},
    move(q,b,k){return b.filter(x=>x===+k).length<q.stock[k]?[...b,+k]:null},
    judge(q,b){
      const amount=sum(q.v,b),diff=q.goalValue-amount;
      if(diff)return {ok:false,msg:diff<0?'多付了 '+(-diff)+' 元，撤销一次试试':'还差 '+diff+' 元'};
      return !q.d?{ok:true,msg:'金额刚好！'}:cost(true,sum(q.cost,b),q.best,'正好付清！');
    }
  });
  function streams(q,b){return q.groups.map((a,i)=>a.slice(b.filter(k=>+k===i).length))}
  function flow(q){
    const path=[];
    for(;;){
      const front=streams(q,path).map(a=>a[0]);
      const numbers=front.filter(v=>v!=null);
      if(!numbers.length)return path;
      const best=(q.down?Math.max:Math.min)(...numbers);
      path.push(q.orange?[1,2,0].find(j=>front[j]===best):front.indexOf(best));
    }
  }
  seedGame(8,'merge','双溪汇流','从队头排成一队',['合并两个有序队列','逆序归并','等值稳定归并','三路归并','多级优先归并'],{
    make(c){
      const {d,n}=c,down=d===1,N=d<2?2:3;
      const groups=range(d>=3?3:2).map(()=>range(N).map(()=>c.int(1,9)));
      if(d===2)groups[0][0]=groups[1][1];
      if(d===4)groups[1][1]=groups[0][2]=groups[2][1];
      groups.forEach(a=>a.sort((x,y)=>down?y-x:x-y));
      const q={groups,down,orange:d===4},path=flow(q);
      if(uniq(groups.flat()).length<3||d===4&&eq(path,rev(path)))return;
      return {...q,path,start:[],goal:['两队合成一队，小在前','大在前，小在后','从小到大，同数蓝先出','三队合流，小在前','升序，同数依次橙绿蓝'][d],tip:'点整行，让队头游到出口',test:'放行',
        hint:'先点'+(['蓝','橙','绿'][path[0]])+'队。每回合只比较各队最前面的数。',
        idea:'各队已经有序，所以每次只比较队头。相等时固定先取一队可以保持稳定。'};
    },
    html(q,b){
      const output=b.map((k,t)=>q.groups[k][b.slice(0,t).filter(v=>+v===+k).length]);
      return wrap(q.id,ribbon('出口',output.join(' · ')||'…'),`<div class="xp-streams">${streams(q,b).map((a,i)=>chip(i,`<span>${['蓝','橙','绿'][i]}队</span><b>←</b>${a.map(v=>bead('ABC'[i],v)).join('')}`,false,'xp-stream',!a.length)).join('')}</div>`);
    },
    move(q,b,k){return streams(q,b)[k].length?[...b,+k]:null},
    judge(q,b){
      if(b.length!==q.path.length)return {ok:false,msg:'先让所有队伍到达出口'};
      const p=b.map(Number);
      const valid=p.every((k,t)=>{
        const rows=streams(q,p.slice(0,t)),v=rows[k][0];
        return rows.every((a,j)=>!a.length||a[0]===v?(a[0]!==v||q.d!==2&&q.d!==4||(q.d===4?[2,0,1][k]<=[2,0,1][j]:k<=j)):(q.down?v>a[0]:v<a[0]));
      });
      return verdict(valid,'队伍合流成功！','检查顺序，相同的数字要按指定队伍先后');
    }
  });
})();
