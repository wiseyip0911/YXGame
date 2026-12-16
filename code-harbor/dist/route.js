// Two sea regions, ten manipulable models. All state is serializable.
// The solvers act through the same button keys as a player.
(() => {
  'use strict';
  const {add,btn,copy}=CodeBay;
  const ids=n=>Array.from({length:n},(_,i)=>i);
  const join=(xs,f)=>xs.map(f).join('');
  const sum=xs=>xs.reduce((a,b)=>a+b,0);
  const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  const bit=i=>1<<i;
  const has=(mask,i)=>!!(mask&bit(i));
  const bits=(mask,n)=>ids(n).filter(i=>has(mask,i));
  const no=msg=>({ok:false,msg});
  const ok=msg=>({ok:true,msg});
  const best=(msg,score,min,unit='步')=>({ok:true,msg,optimal:score===min,score:score+unit+' · 最少'+min+unit});
  const idOf=(key,n)=>/^\d+$/.test(key)&&+key<n?+key:-1;
  const colors=['#ff9952','#40ded6','#f8d144','#9bafff','#ff88ac','#9fe276','#8ddcff','#ffd38b','#da98f7','#ffbc73'];
  const tint=i=>colors[(+i+9)%10];
  const pos=(x,y)=>'--x:'+x+'%;--y:'+y+'%;';
  const key=(k,label,title,cl='',style='',disabled=false)=>
    btn(String(k),label,'rt-button '+cl,'aria-label="'+title+'" style="'+style+'"'+(disabled?' disabled':''));
  const mark=(x,i=x)=>'<b class="rt-tag" style="--c:'+tint(i)+'">'+x+'</b>';
  const strip=(a,from=0)=>join(a,(v,i)=>mark(v,Number(v)||i+from));
  const board=(cl,status,inner)=>'<div class="rt rt-'+cl+'"><div class="rt-bar">'+status+'</div>'+inner+'</div>';
  const svg=(body,w=64,h=52)=>'<svg class="rt-art" viewBox="0 0 '+w+' '+h+'" aria-hidden="true" stroke="#083f57" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">'+body+'</svg>';
  const eye=(x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="5.5" fill="white"/><circle cx="'+(x+1)+'" cy="'+y+'" r="2.7" stroke="none" fill="#07334b"/>';
  const crab=c=>svg('<g fill="'+c+'"><path d="M21 40q-8-2-11 3m11-9q-9-2-13 2m35 4q8-2 11 3m-11-9q9-2 13 2" fill="none" stroke-width="4"/><path d="M13 30Q-2 20 8 9l4 7 5-7q6 11-4 16zm38 0Q66 20 56 9l-4 7-5-7q-6 11 4 16z"/><rect x="11" y="14" width="42" height="34" rx="15"/><path d="M17 38Q32 51 47 38Q45 47 32 47T17 38" fill="#5a250d" stroke="none" opacity=".2"/>'+eye(24,11)+eye(40,11)+'</g>');
  const fish=c=>svg('<path d="M44 22Q53 11 61 12L58 25 61 38Q50 39 44 30" fill="#ffc04c"/><path d="M19 11Q31 0 42 7L39 16" fill="#ff9e4c"/><path d="M4 26C4 7 35 3 50 25C37 47 4 44 4 26Z" fill="'+c+'"/><path d="M14 35Q30 38 43 28Q32 42 14 35" fill="#fff" opacity=".5" stroke="none"/>'+eye(14,21)+'<path d="M7 30q3 3 5 0" fill="none"/>');
  const shell=c=>svg('<path fill="'+c+'" d="M31 46C16 46 1 30 4 19Q6 10 14 12Q18 4 24 7Q32 0 40 7Q48 4 51 12Q61 11 60 24Q58 38 39 46Z"/><path d="M13 14 29 42 24 9M50 14 35 42 40 9" stroke="#a35b52" opacity=".4" fill="none"/><path d="M17 35Q32 23 47 35L40 46H24Z" fill="#fff3d4"/><circle cx="32" cy="26" r="13" fill="#fffef8"/><path d="M23 22Q24 15 32 16" fill="none" stroke="#8cd9ea"/>');
  const turtle=()=>svg('<g fill="#7fe387"><path d="M22 24Q2 2 4 22l12 11Q3 49 21 44l6-5h9l6 5q18 5 5-11l12-11q4-19-17 2"/><ellipse cx="32" cy="13" rx="13" ry="11"/><circle cx="24" cy="10" r="1.5"/><circle cx="40" cy="10" r="1.5"/><ellipse cx="32" cy="31" rx="17" ry="17" fill="#10a872"/><path fill="#9ce77e" d="m32 20 10 7-4 12H26l-4-12z"/></g>');
  const sail=()=>svg('<path fill="#f98d38" d="m5 34 54-2-10 13H16Z"/><path d="M30 34V3"/><path d="M28 4 8 29h20z" fill="#fffcc8"/><path d="m34 8 19 19-19 2z" fill="#ff6267"/><path d="M6 48q6-5 12 0t12 0 12 0 12 0" fill="none" stroke="#b7f9ff" stroke-width="4"/>');
  const island=()=>svg('<path d="M2 37Q22 27 59 34Q65 47 35 48Q5 47 2 37Z" fill="#ffd676"/><path d="M25 38Q33 26 26 13H30Q39 30 31 39" fill="#b86132"/><path d="M29 13Q39 1 51 9L38 13Q54 13 51 25L31 17Q32 26 18 27L24 17 8 21Q13 8 23 12L13 5Q25 1 29 13Z" fill="#67dc70"/>');
  const svgNet=inner=>'<svg class="rt-net" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">'+inner+'</svg>';
  const seg=(a,b,cl='')=>'<line class="'+cl+'" x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'"/>';
  const mid=(p,a,b,t=.5)=>p[a].map((x,i)=>x+(p[b][i]-x)*t);
  const place=(p,txt,cl='')=>'<span class="rt-spot '+cl+'" style="'+pos(...p)+'">'+txt+'</span>';
  const badge=(v,cl='')=>'<b class="rt-medal '+cl+'">'+v+'</b>';
  const atlas=(edges,body)=>'<div class="rt-map">'+svgNet(edges)+body+'</div>';
  const order=(arr,names)=>'<div class="rt-run">'+join(arr,(i,j)=>mark(names?names[i]:i+1,j+1))+'</div>';
  const track=(title,arr,names)=>'<span>'+title+'</span>'+order(arr,names);
  const playable=(selected,index)=>selected===index?' rt-hot':'';
  // Unweighted state search. Inputs to neighbors are immutable; predecessors
  // carry only the gestures, so no hidden answer format can bypass the UI.
  function bfs(initial,done,next,stamp=JSON.stringify){
    const queue=[{b:initial,path:[]}],seen=new Set([stamp(initial)]);
    for(let i=0;i<queue.length;i++){
      const {b,path}=queue[i];
      if(done(b))return path;
      for(const [k,v] of next(b)){
        const h=stamp(v);
        if(!seen.has(h)){seen.add(h);queue.push({b:v,path:path.concat(k)})}
      }
    }
    return null;
  }
  const swap=(a,i,j)=>{const v=a.slice();[v[i],v[j]]=[v[j],v[i]];return v};
  // CRAB. Adjacent transpositions, arbitrary swaps, stable grouping, insertion
  // and prefix reversal are five different move sets, not five list sizes.
  function rearrange(a,d,i,j){
    if(d===4)return a.slice(0,i+1).reverse().concat(a.slice(i+1));
    if(d===3){const v=a.slice();v.splice(j,0,v.splice(i,1)[0]);return v}
    return swap(a,i,j);
  }
  function permutations(d,a){
    const moves=[];
    for(const i of ids(a.length)){
      if(d===4){if(i>0)moves.push([String(i),rearrange(a,d,i)]);continue}
      for(const j of ids(a.length)){
        if(i===j||d!==3&&i>j||[0,2].includes(d)&&j!==i+1)continue;
        moves.push([[String(i),String(j)],rearrange(a,d,i,j)]);
      }
    }
    return moves;
  }
  add(2,'crab',{
    name:'螃蟹排排队',brief:'换位、插队、翻转',
    skills:['相邻交换排序','任意两项换位','按类别稳定分组','移出后插入指定位置','前缀翻转排序'],
    make(c){
      const {d,n}=c,N=d===0?4:d===2?6:5;
      const cases=[
        ['0213','2103','1302','3201'],
        ['21043','34012','41302','24130'],
        ['031425','345012','341052','304152'],
        ['20314','42031','13402','30241'],
        ['21043','40213','30421','14302']
      ];
      let arr=Array.from(cases[d][n],Number);
      if(c.extra){do arr=c.mix(ids(N));while(arr.every((x,i)=>x===i))}
      const values=c.mix([1,2,3,4,5,6,7,8,9]).slice(0,N).sort((a,b)=>a-b);
      if(n%2)values.reverse();
      const target=d===2?[...arr.filter(x=>x<3),...arr.filter(x=>x>=3)].map(i=>values[i]):values;
      let start=arr.map(i=>values[i]);
      if(same(start,target))start=swap(start,0,N-1);
      const group=d===2?values.slice(0,3):[];
      if(d===2)target.splice(0,N,...start.filter(x=>group.includes(x)),...start.filter(x=>!group.includes(x)));
      const path=bfs(start,a=>same(a,target),a=>permutations(d,a),a=>a.join(''));
      const first=path[0],hint=d===4?'试试先翻到第'+(+first+1)+'只，把左边这一段倒过来。':
        d===3?'先点'+start[+first]+'号，再点第'+(+path[1]+1)+'格，其他螃蟹会让路。':'先点'+start[+first]+'号和'+start[+path[1]]+'号，看看谁往前走。';
      return {target,group,path,min:d===4?path.length:path.length/2,start:{a:start,pick:-1,moves:0},
        goal:d===2?'红蟹在前，同色不换序':(n%2?'从大到小':'从小到大')+'排好螃蟹',
        tip:['点相邻两只交换位置','依次点两只，交换它们的位置','只换相邻两只，照上排的顺序站好','点一只再点目标格，插队到那一格','点一只，把左端到它全部倒过来'][d],
        hint,idea:['交换相邻的乱序数，能慢慢把最大的挪到末端。','找到目标位置再交换，往往能少走几步。','同组的先后不变，这种整理叫稳定分组。','插入一项时，被挤开的元素会依次移动。','一次翻转会把整段顺序倒过来，可以先安顿末位。'][d],test:'检阅'};
    },
    html(q,b){
      const {d,target,group}=q, tone=x=>d===2?group.includes(x)?'#ff8070':'#55dbef':tint(x);
      return board('crab','<span>已动 '+b.moves+' 次</span><span>最少 '+q.min+' 次</span>',
        '<div class="rt-lineup" style="--n:'+b.a.length+'">'+join(target,(x,i)=>{
          const v=b.a[i],active=b.pick===i,can=b.pick<0||![0,2].includes(d)||Math.abs(b.pick-i)<=1;
          return '<div class="rt-lane"><b class="rt-tag" style="--c:'+tone(x)+'">'+x+'</b><i>'+(v===x?'✓':'↓')+'</i>'+
            key(i,crab(tone(v))+'<strong>'+v+'</strong><small>'+(d===4?(i?'↶'+(i+1):'起点'):i+1)+'</small>',
              d===4?'翻转前'+(i+1)+'只':'第'+(i+1)+'格，'+v+'号蟹','rt-critter'+playable(b.pick,i)+(active?' rt-pop':''),'',!can||d===4&&!i)+'</div>'
        })+'</div>');
    },
    move(q,b,k){
      const j=idOf(k,b.a.length),i=b.pick;
      if(j<0||q.d===4&&!j)return null;
      if(q.d!==4){
        if(i===j){b.pick=-1;return b}
        if(i<0){b.pick=j;return b}
        if([0,2].includes(q.d)&&Math.abs(i-j)!==1)return null;
      }
      b.a=rearrange(b.a,q.d,q.d===4?j:i,j);b.pick=-1;b.moves++;return b;
    },
    solve:q=>q.path,
    judge:(q,b)=>same(q.target,b.a)?best('排好啦！',b.moves,q.min,'次'):no('第'+(b.a.findIndex((v,i)=>v!==q.target[i])+1)+'格还没对齐上面的号码。')
  });

  // STACK. A column is stored bottom to top. Only its last element may move.
  function loadMoves(d,cap,a){
    const moves=[];
    for(let i=0;i<3;i++)if(a[i])for(let j=0;j<3;j++){
      const x=a[i].slice(-1);
      if(i===j||a[j].length===cap||d===3&&Math.abs(i-j)>1||d===4&&a[j]&&a[j].slice(-1)<x)continue;
      const z=a.slice();z[i]=a[i].slice(0,-1);z[j]+=x;
      moves.push([[String(i),String(j)],z]);
    }
    return moves;
  }
  const holds='甲乙丙';
  add(2,'stack',{
    name:'潜艇货舱',brief:'顶层吊箱，调换顺序',
    skills:['栈顶出入与逆序','暂存栈底取货','限制舱位的调度','相邻舱中转','分层递归搬运'],
    make(c){
      const {n,d}=c;
      const scenarios=[
        [['12','',''],['','321',''],['','','123'],['31','2','']],
        [['12','3',''],['132','',''],['2','','31'],['','21','3']],
        [['12','34',''],['','13','42'],['31','2','4'],['1','42','3']],
        [['21','3',''],['','12','3'],['3','','12'],['13','2','']],
        [['321','',''],['','32','1'],['1','','32'],['3','2','1']]
      ];
      const cap=[3,3,2,3,3][d];
      const target=scenarios[d][n].slice();
      if(c.extra&&d!==4){
        const labels=c.mix([1,2,3,4]);
        for(let i=0;i<3;i++)target[i]=target[i].replace(/\d/g,x=>labels[+x-1]);
      }
      // Select a reachable board at a deliberate distance from its goal.
      // All transfers are reversible under the same capacity/order rules.
      const graph=[{a:target,path:[]}],seen=new Set([target.join('/')]);
      const depth=[n===0?2:3,4+n%2,4+n,4+n,7-n%2][d];
      for(let j=0;j<graph.length;j++){
        const {a,path}=graph[j];if(path.length>=depth*2)break;
        for(const [[x,y],v] of loadMoves(d,cap,a)){
          const h=v.join('/');if(seen.has(h))continue;
          seen.add(h);graph.push({a:v,path:[y,x,...path]});
        }
      }
      const far=graph.at(-1).path.length;
      let options=graph.filter(e=>e.path.length===far);
      if(d===0){
        const to=target.findIndex(x=>x.length>1),from=(to+(c.extra?c.int(1,2):1))%3;
        const a=['','',''];a[from]=target[to].split('').reverse().join('');
        if(n===3)a[3-to-from]=target[1];
        const found=graph.find(v=>same(v.a,a));if(found)options=[found];
      }
      const {a,path}=c.pick(options);
      return {cap,target,path,start:{a,pick:-1,moves:0},goal:['把货箱搬成上面的样子','取出底箱，照图重排','每舱限两箱，照图装货','只能搬到相邻舱','小箱压大箱，照图搬好'][d],
        tip:'先点取货舱，再点放货舱，只搬顶箱',
        hint:'第一吊从'+holds[path[0]]+'舱移到'+holds[path[1]]+'舱。'+['最后装入的箱子会先出来。','可先把上面的货放到空舱。','留一个空位给下一吊。','甲和丙之间需要乙舱中转。','先给最大的箱子腾位置。'][d],
        idea:['后放先取，把一摞箱子逐个搬过去，顺序会颠倒。','用空舱暂存顶箱，就能取出被压在下方的箱子。','栈满时不能再压入新元素，先腾空位。','经过中转栈时，注意每次出栈都是最后入栈的先出。','先搬走上面的小塔，再移动底箱，最后搬回小塔。'][d],test:'交货'};
    },
    html(q,b){
      const choices=loadMoves(q.d,q.cap,b.a);
      const pile=a=>'<span class="rt-pile">'+join(a.split(''),v=>'<b style="--c:'+tint(v)+';--w:'+(q.d===4?32+20*v:92)+'%">'+v+'</b>')+'</span>';
      return board('stack','<span>目标 ↓</span><span>'+(q.d===3?'甲 ↔ 乙 ↔ 丙':q.d===4?'上小下大':'每舱 '+q.cap+' 格')+'</span><span>'+b.moves+' 吊</span>',
        '<div class="rt-bays" style="--cap:'+q.cap+'">'+join(b.a,(a,i)=>{
          const can=b.pick<0?choices.some(([[x]])=>+x===i):b.pick===i||choices.some(([[x,y]])=>+x===b.pick&&+y===i);
          return '<div>'+pile(q.target[i])+key(i,pile(a)+'<small>'+holds[i]+' '+(b.pick===i?'↑':can&&b.pick>=0?'↓':a===q.target[i]?'✓':'舱')+'</small>',
            holds[i]+'舱，'+(a?'从下到上'+a:'空舱'),'rt-hold'+playable(b.pick,i),'',!can)+'</div>'
        })+'</div>');
    },
    move(q,b,k){
      const j=idOf(k,3),i=b.pick;if(j<0)return null;
      if(i===j){b.pick=-1;return b}
      const next=loadMoves(q.d,q.cap,b.a).find(([[x,y]])=>i<0?+x===j:+x===i&&+y===j);
      if(!next)return null;
      if(i<0)b.pick=j;
      else{b.a=next[1];b.pick=-1;b.moves++}
      return b;
    },
    solve:q=>q.path,
    judge(q,b){
      const i=b.a.findIndex((x,j)=>x!==q.target[j]);
      return i<0?best('各舱货箱全部就位！',b.moves,q.path.length/2,'吊'):no(holds[i]+'舱还没对齐上方的装货图。');
    }
  });

  // QUEUE. Four ways of moving a front item and a true deque. The two water
  // channels are always read from the left, including after a transfer.
  function flow(a,d,k){
    let [x,y,out]=a;
    if(k==='x'&&x)return [x.slice(1),y,out+x[0]];
    if(k==='y'&&y&&d!==1&&d!==2)return [x,y.slice(1),out+y[0]];
    if(k==='tail'&&d===2&&x.length>1)return [x.slice(0,-1),y,out+x.slice(-1)];
    if(k==='turn'&&d===1&&x.length>1)return [x.slice(1)+x[0],y,out];
    if(k==='down'&&d>=3&&x&&(d===4||y.length<2))return [x.slice(1),y+x[0],out];
    if(k==='up'&&d===4&&y)return [x+y[0],y.slice(1),out];
    return null;
  }
  const sluices=['x','y','tail','turn','down','up'];
  const gates={x:'上队放行',y:'下队放行',tail:'右端出',turn:'队首转队尾',down:'↓ 转下队',up:'↑ 转上队'};
  function guideFlow(d,k){
    if(k==='x')return ['上队放行','队首放行','左端出','主队放行','上队放行'][d];
    if(k==='y'&&d===3)return '支队放行';
    return gates[k];
  }
  add(2,'queue',{
    name:'小鱼过闸',brief:'换队、转圈、排队出闸',
    skills:['先进先出与两队归并','循环队列轮转','双端队列取数','容量为二的缓冲队列','双队列换道调度'],
    make(c){
      const {n,d}=c;
      const rows={0:['xyxy','yxyx','xyyxx','yyxxx'],2:['xtxt','ttxx','xxttt','txtxt'],4:['135','125','354','245']};
      const N=d===0||d===2?(c.extra?c.int(4,5):n<2?4:5):5;
      let sequence=rows[d]?.[n];
      if(c.extra&&(d===0||d===2)){
        const k=c.int(1,N-1);
        sequence=c.mix('x'.repeat(k)+(d===0?'y':'t').repeat(N-k)).join('');
      }
      const nums=Array.from({length:N},(_,i)=>String(i+1));
      const z=c.extra?c.mix(nums):nums;
      const split=d===0?sequence.split('x').length-1:d===4?3:N;
      const a=d===4?[...sequence].map(i=>z[+i-1]):z.slice(0,split);
      const initial=[a.join(''),z.filter(s=>!a.includes(s)).join(''),''];
      const solve=target=>bfs(initial,s=>s[2]===target,s=>sluices.map(k=>[k,flow(s,d,k)]).filter(([,v])=>v&&target.startsWith(v[2])),x=>x.join('/'));
      let target,path;
      if(d===0||d===2){
        let s=initial;
        for(const k of sequence){
          const choice=k==='t'?'tail':k;
          s=flow(s,d,choice)||flow(s,d,'x');
        }
        target=s[2];path=solve(target);
      }else{
        // Enumerate attainable release orders. Filter out trivial FIFO paths.
        const graph=[{s:initial,path:[]}],visited=new Set([initial.join('/')]);
        const want=d===1?[1,2,3,4][n]:d===3?[1,2,2,3][n]:[1,2,3,4][n];
        for(let i=0;i<graph.length;i++){
          const state=graph[i];
          if(state.path.length>=N+want)break;
          for(const k of sluices){
            const next=flow(state.s,d,k);if(!next||visited.has(next.join('/')))continue;
            visited.add(next.join('/'));graph.push({s:next,path:state.path.concat(k)});
          }
        }
        const finished=graph.filter(v=>v.s[2].length===N),depth=finished.at(-1).path.length;
        const take=c.pick(finished.filter(v=>v.path.length===depth));
        target=take.s[2];path=take.path;
      }
      return {target,path,start:{a:initial,moves:0},goal:'照号码顺序放小鱼过闸',
        tip:['点上队或下队，左边第一只先出','点放行，或把左边第一只转到右端','点左端或右端，让那头的小鱼先出','点放行或转队，支队至多两只鱼','点放行或转队，队首移到另一队尾'][d],
        hint:'先选「'+guideFlow(d,path[0])+'」，再选「'+guideFlow(d,path[1])+'」。',
        idea:['队头先出，各队内部的顺序不会改变。','把队首移到队尾，就像绕圆圈依次轮流。','双端队列可以从任一端取出元素。','缓冲队列能让后面的鱼先走，但暂存位有限。','转队会把队首放到另一队末尾，可以调整出队顺序。'][d],test:'查队形'};
    },
    html(q,b){
      const [x,y,out]=b.a,d=q.d;
      const lane=(v,name)=>'<div class="rt-school"><small>'+name+'</small>'+join([...v],i=>'<span>'+fish(tint(i))+'<b>'+i+'</b></span>')+(!v?'<i>空</i>':'')+'</div>';
      const actions=[['x','y'],['x','turn'],['x','tail'],['x','down','y'],['x','down','y','up']][d];
      return board('queue','<span>过闸</span><div class="rt-run">'+join([...q.target],(v,i)=>'<b class="rt-tag '+(out[i]?out[i]===v?'rt-done':'rt-bad':'')+'" style="--c:'+tint(v)+'">'+v+'</b>')+'</div><span>'+out.length+' / '+q.target.length+'</span>',
        '<div class="rt-pool">'+lane(x,['上队','队首','左端','主队','上队'][d])+([1,2].includes(d)?'':lane(y,d===3?'支队':'下队'))+
        '<div class="rt-line">已出闸 '+strip([...out])+'</div></div><div class="rt-actions">'+join(actions,k=>key(k,guideFlow(d,k),guideFlow(d,k),'rt-tool','',!flow(b.a,d,k)))+'</div>');
    },
    move(q,b,k){const a=flow(b.a,q.d,k);if(!a)return null;b.a=a;b.moves++;return b},
    solve:q=>q.path,
    judge(q,b){
      const out=b.a[2];
      if(!q.target.startsWith(out))return no('红色位置的鱼不对，撤销到那里再试。');
      return out===q.target?best('所有小鱼按序通过！',b.moves,q.path.length):no('下一只要通过的是'+q.target[out.length]+'号鱼。');
    }
  });

  // PROBE. A visible half-interval is a consequence of the comparison. For
  // boundary tasks the player must reveal a witness on both sides of the cut.
  function unknown(q,seen){
    const n=q.vals.length,d=q.d,t=q.target;
    const need=(lower)=>{
      let lo=0,hi=n;
      seen.forEach(i=>{
        const x=q.vals[i];
        if(d<2&&x===t){lo=n;hi=0;return}
        const left=d===1?x>t:lower?x<t:x<=t;
        if(left)lo=Math.max(lo,i+1);else hi=Math.min(hi,i);
      });
      return ids(n).slice(lo,hi);
    };
    const left=need(d!==3);
    return left.length||d!==4?left:need(false);
  }
  function direction(q,b,i){
    const x=q.vals[i];
    if(q.d===3)return x<=q.target?'→':'←';
    if(x===q.target)return '★';
    return (x<q.target)===(q.d!==1)?'→':'←';
  }
  add(2,'probe',{
    name:'珍珠探测',brief:'逐次折半找珍珠',
    skills:['升序二分查找','降序二分查找','相等项的左边界','不超过上限的最大值','求相等区间的两端'],
    make(c){
      const {d,n}=c,N=d<2?8:12;
      let x=d===0&&!c.extra&&n===2?1:c.int(1,4);
      let vals=ids(N).map(()=>x+=c.int(1,4));
      if(d===1)vals.reverse();
      const at=c.extra?c.int(0,N-(d<2?1:4)):[[1,6,0,4],[5,0,2,7],[1,4,7,0],[0,6,3,9],[2,5,0,8]][d][n];
      let target=vals[at];
      if(d===2||d===4)for(let j=1;j<2+n%3;j++)vals[at+j]=target;
      if(d===3){vals=vals.map(x=>2*x);target=vals[at]+1}
      const goal=['找到 '+target+' 号珍珠','倒序找到 '+target+' 号珍珠','锁定最靠左的 '+target+' 号','找不超过 '+target+' 的最大数','圈出全部 '+target+' 号珍珠'][d];
      const q={d,target,vals},path=[];
      for(let a=unknown(q,path);a.length;a=unknown(q,path))path.push(a[Math.floor((a.length-1)/2)]);
      const atLeft=vals.indexOf(target),atRight=vals.lastIndexOf(target);
      const answer=d===3?[at]:d===4?ids(atRight-atLeft+1).map(i=>atLeft+i):[atLeft];
      return {vals,target,answer,path:path.map(String),start:{seen:[]},goal,
        tip:['从左到右递增，点贝壳，按行找','从左到右递减，点贝壳，按行找','点亮壳，遇到相等还要往左查','点亮壳，合格往右查，不合格往左','点亮壳，先找左边界，再查右边界'][d],
        hint:'先打开第'+(path[0]+1)+'枚，之后优先点亮壳区域的中间。',test:'确认',
        idea:['有序表先查中间，一次就能排除约一半。','降序表里，值比目标大时，要去右边查。','相等时继续向左缩小范围，可以确定最早位置。','找最后一个合格的位置，要在合格时继续向右查。','较大值第一次出现的位置减去左边界，就是相等项数。'][d]};
    },
    html(q,b){
      const candidates=unknown(q,b.seen),done=!candidates.length;
      const rows=q.vals.length/4,last=b.seen.at(-1);
      return board('probe','<span>'+(q.d===1?'从大到小':'从小到大')+'</span><span>'+(q.d===3?'≤ ':'目标 ')+q.target+'</span><span>已探 '+b.seen.length+' 次</span>',
        '<div class="rt-shells" style="--rows:'+rows+'">'+join(q.vals,(v,i)=>{
          const active=candidates.includes(i),known=b.seen.includes(i),won=done&&q.answer.includes(i);
          return key(i,shell(won?'#ffe258':known?'#a8f9f4':'#ffaaa1')+'<strong>'+(known||won?v:'?')+'</strong><small>'+(i+1)+'</small>'+(i===last?'<i>'+direction(q,b,i)+'</i>':''),
            '第'+(i+1)+'枚'+(known?'，'+v+'号':''),'rt-shell '+(won?'rt-won':known?'rt-seen':active?'':'rt-away'),'',!active)
        })+'</div>');
    },
    move(q,b,k){
      const i=idOf(k,q.vals.length);
      if(!unknown(q,b.seen).includes(i))return null;
      b.seen.push(i);return b;
    },
    solve:q=>q.path,
    judge(q,b){
      if(unknown(q,b.seen).length)return no(q.d>1?'还有亮壳，继续缩小范围，确认边界。':'还没找到，试试亮壳中间的那一枚。');
      return ok(q.d===4?'找到连续的 '+q.answer.length+' 颗珍珠！':'找到了，是第'+(q.answer[0]+1)+'枚！');
    }
  });

  // TREE. Child slots are explicit, including single-child branches.
  function walk(T,i,d){
    if(i==null)return [];
    const [l,r]=T[i],a=walk(T,l,d),b=walk(T,r,d);
    return d===2?[i,...a,...b]:d===3?[...a,i,...b]:[...a,...b,i];
  }
  function branchPath(T,i){
    const p=[i];
    while(i!==0){i=T.findIndex(row=>row.includes(i));p.push(i)}
    return p;
  }
  function coralLayout(T){
    const depths=T.map((_,i)=>branchPath(T,i).length-1),deep=Math.max(...depths);
    const xy=[];
    function lay(i,x,span){
      if(i==null)return;
      xy[i]=[x,11+78*depths[i]/deep];
      const [l,r]=T[i],two=l!=null&&r!=null;
      lay(l,x-span*(two?.25:.075),two?span/2:span);
      lay(r,x+span*(two?.25:.075),two?span/2:span);
    }
    lay(0,50,92);
    return xy;
  }
  add(2,'tree',{
    name:'珊瑚家谱',brief:'沿着分叉收珍珠',
    skills:['从树根寻找节点','沿父子边找到公共祖先','前序遍历','中序遍历','后序遍历'],
    make(c){
      const {d,n}=c;
      const T=copy([
        [[1,2],[3,4],[5,6],[],[],[],[]],
        [[1,2],[3,4],[null,5],[6],[],[],[]],
        [[1,2],[3],[4,5],[],[],[null,6],[]],
        [[1,2],[null,3],[4,5],[6],[],[],[]]
      ][n]);
      if(c.extra)for(const t of T)if(t.length&&c.rand()<.5){if(t.length===1)t.push(null);t.reverse()}
      const names=c.mix(['A','B','C','D','E','F','G']),points=coralLayout(T);
      const leaves=ids(T.length).filter(i=>!T[i].length);
      const end=c.extra?c.pick(leaves):d===0&&n===3?leaves[1]:leaves.at(-1),start=d===1?leaves.find(i=>i!==end):0;
      let path;
      if(d<=1){
        const x=branchPath(T,start),y=branchPath(T,end);
        while(x.length>1&&y.length>1&&x.at(-2)===y.at(-2)){x.pop();y.pop()}
        path=x.concat(y.slice(0,-1).reverse());
      }else path=walk(T,0,d);
      return {T,names,points,path,start:{seen:[]},
        goal:d<2?'从 '+names[start]+' 连到 '+names[end]:['','','根 → 左 → 右 采珠','左 → 根 → 右 采珠','左 → 右 → 根 采珠'][d],
        tip:['从最上面出发，沿分支点到金珠','从绿珠出发，沿分支点到金珠','点根，再走完左树，最后走右树','每一叉都先左、再根、最后右','先走完两边，最后才点这一叉的根'][d],
        hint:'先点 '+path.slice(0,3).map(i=>names[i]).join(' → ')+'。'+(d<2?'每一步都沿着枝条走。':'每个分叉都用相同的顺序。'),
        idea:['从根到每个节点只有一条简单路径。','两点间的路径会经过它们最近的公共祖先。','前序遍历先访问根，再递归处理左右子树。','中序遍历先访问左子树，再访问根和右子树。','后序遍历先处理子树，最后处理根。'][d],test:'收珍珠'};
    },
    html(q,b){
      const p=q.points;
      const lines=join(q.T,(row,i)=>join(row.filter(j=>j!=null),j=>seg(p[i],p[j],b.seen.includes(i)&&b.seen.includes(j)?'lit':'branch')));
      return board('tree',b.seen.length?track('已采',b.seen,q.names):'<span>'+(q.d<2?'绿珠出发 · 金珠到达':'每颗只采一次')+'</span>',
        atlas(lines,join(p,([x,y],i)=>{
          const at=b.seen.indexOf(i),glow=q.d<2?(i===q.path[0]?' rt-from':i===q.path.at(-1)?' rt-to':''):'';
          return key(i,q.names[i]+(at>=0?badge(at+1):''),'珍珠'+q.names[i],'rt-orb'+glow+(at>=0?' rt-collected':''),pos(x,y));
        })));
    },
    move(q,b,k){
      const i=idOf(k,q.names.length);if(i<0)return null;
      const at=b.seen.indexOf(i);
      if(at>=0)b.seen.splice(at);
      else b.seen.push(i);
      return b;
    },
    solve:q=>q.path.map(String),
    judge(q,b){
      if(same(q.path,b.seen))return ok('路线正确，采珠完成！');
      const e=b.seen.findIndex((v,i)=>v!==q.path[i]);
      return no(e<0?'这段顺序正确，还有珍珠没采。':'第'+(e+1)+'颗顺序不对，点它可退回这一步。');
    }
  });


  // SAIL. Shortest route in (island, delivered cargo mask) space. Allow
  // revisiting a junction after delivery and accept longer valid sailings.
  const ports='ABCDEFGHJ';
  const map6=[[11,18],[48,14],[88,21],[12,81],[52,85],[89,78]];
  const map9=ids(9).map(i=>[10+i%3*40,13+Math.floor(i/3)*37]);
  const ring6=[[0,1],[1,2],[2,5],[5,4],[4,3],[3,0]];
  const extra6=[[[1,4],[0,4]],[[1,4],[1,5]],[[1,4],[1,3],[2,4]],[[0,4],[4,2]]];
  const ring9=[[0,1],[1,2],[2,5],[5,8],[8,7],[7,6],[6,3],[3,0]];
  const extra9=[[1,4],[4,5],[4,7],[3,4]];
  const other=(e,v)=>e[0]===v?e[1]:e[1]===v&&!e[3]?e[0]:-1;
  const edgeOf=(q,i,j)=>q.edges.find(e=>other(e,i)===j);
  const delivered=(q,i)=>q.via.includes(i)?bit(i):0;
  const visits=(q,route)=>q.via.every(i=>route.includes(i));
  function shortest(q){
    const live=[{i:q.from,seen:0,cost:0,path:[]}],done=new Set();
    while(live.length){
      live.sort((a,b)=>b.cost-a.cost);
      const u=live.pop(),id=u.i+':'+u.seen;
      if(done.has(id))continue;
      done.add(id);
      if(u.i===q.to&&q.via.every(i=>has(u.seen,i)))return u;
      for(const e of q.edges){
        const j=other(e,u.i);if(j<0)continue;
        live.push({i:j,seen:u.seen|delivered(q,j),cost:u.cost+e[2],path:u.path.concat(String(j))});
      }
    }
    throw Error('Unreachable port');
  }
  function arrow(p,a,b){
    const [x,y]=p[a],[u,v]=p[b];
    return Math.abs(x-u)<9?v>y?'↓':'↑':Math.abs(y-v)<10?u>x?'→':'←':u>x?v>y?'↘':'↗':v>y?'↙':'↖';
  }
  const glow=' rt-lit';
  add(3,'sail',{
    name:'灯塔快航',brief:'穿岛送货，节省燃料',
    skills:['无权图最短路','带权路径代价','有向图可达性','途经指定顶点','多站巡航与顺序优化'],
    make(c){
      const {n,d}=c,wide=d>=3,p=wide?map9:map6;
      const pair=(wide?[[0,8],[6,2],[2,6],[8,0]]:[[0,5],[3,2],[5,0],[2,3]])[n];
      const routes=wide?ring9.concat(extra9):ring6.concat(extra6[n]);
      const [from,to]=c.extra?c.pick(ids(p.length).flatMap(i=>ids(p.length)
        .filter(j=>j!==i&&(wide||!routes.some(e=>e.includes(i)&&e.includes(j)))).map(j=>[i,j]))):pair;
      const edges=routes.map(([a,b],i)=>{
        if(d===2&&((i<6&&n%2===1)||(i>=6&&c.rand()<.5)))[a,b]=[b,a];
        return [a,b,d?c.int(1,8):1,d===2&&(i<6||i===7)];
      });
      const via=c.extra?c.mix(ids(p.length).filter(i=>i!==from&&i!==to)).slice(0,Math.max(0,d-2)):
        d===3?[[2],[7],[1],[6]][n]:d===4?[[2,6],[0,8],[7,0],[1,6]][n]:[];
      const q={p,from,to,via,edges};
      const answer=shortest(q);
      return {...q,path:answer.path,min:answer.cost,start:{route:[from],cost:0},
        goal:(via.length?'经过 '+via.map(i=>ports[i]).join('、')+' 再到 ':'开船到灯塔 ')+ports[to],
        tip:d===0?'点相邻岛开船，尽量少走几段':d===2?'按箭头点相邻岛，数字是油耗':'点相邻岛开船，数字是每段油耗',
        hint:'先开往 '+ports[answer.path[0]]+'。'+['多条路都能到，数数各要走几段。','每段油耗相加，走得少未必省油。','看清单向航道，只能顺箭头走。','先找去货站的省油路线，再去灯塔。','两个货站谁先去？比较两种总油耗。'][d],
        idea:['每段一样长时，逐层向外搜索能找到最少步数。','路线代价等于各段代价之和，最短路不一定边最少。','有向图的边有方向，去程能走未必能原路返回。','指定途中一站时，可以把航程分成两段最短路。','同一个岛是否最值得再去，取决于已经送过哪些货。'][d],test:'靠岸'};
    },
    html(q,b){
      const r=b.route,at=r.at(-1),unit=q.d?'油耗':'航段';
      const used=(x,y)=>r.some((a,i)=>a===x&&r[i-1]===y||a===y&&r[i-1]===x);
      const links=join(q.edges,([a,z])=>seg(q.p[a],q.p[z],used(a,z)?'lit':''));
      const labels=join(q.edges,([a,z,w,dir])=>q.d?place(mid(q.p,a,z),(dir?arrow(q.p,a,z):'')+w,'rt-cost'):'');
      const nodes=join(q.p,([x,y],i)=>{
        const active=at===i,can=!!edgeOf(q,at,i),cargo=q.via.includes(i);
        return key(i,(active?sail():island())+'<b>'+ports[i]+'</b>'+(i===q.to?badge('⚑','flag'):cargo?badge(r.includes(i)?'✓':'箱','load'):''),
          '航向'+ports[i]+'岛','rt-port'+(active?' rt-arrive':can?glow:''),pos(x,y),!can);
      });
      return board('sail','<span>'+unit+' '+b.cost+'</span><span>最省 '+q.min+'</span><span>终点 '+ports[q.to]+' ⚑</span>',atlas(links,labels+nodes));
    },
    move(q,b,k){
      const i=idOf(k,q.p.length);if(i<0)return null;
      const e=edgeOf(q,b.route.at(-1),i);if(!e)return null;
      b.cost+=e[2];b.route.push(i);return b;
    },
    solve:q=>q.path,
    judge(q,b){
      if(!visits(q,b.route))return no('还有货没送到 '+ports[q.via.find(i=>!b.route.includes(i))]+' 岛。');
      return b.route.at(-1)===q.to?best('船已安全到港！',b.cost,q.min,q.d?'油':'段'):no('还要把帆船开到 '+ports[q.to]+' 岛。');
    }
  });

  // CABLE. Evaluate connectivity on the actual selected edge set. Some
  // missions admit relay islands, others require surviving any single cut.
  function linked(q,m){
    let seen=bit(q.home),prior;
    do{
      prior=seen;
      q.edges.forEach(([a,b],i)=>{if(has(m,i)&&(has(seen,a)||has(seen,b)))seen|=bit(a)|bit(b)});
    }while(prior!==seen);
    return seen;
  }
  const cableCost=(q,m)=>sum(q.edges.map((e,i)=>has(m,i)&&!has(q.fixed,i)?e[2]:0));
  function blackout(q,m){
    if((linked(q,m)&q.need)!==q.need)return -2;
    if(q.safe)for(let i=0;i<q.edges.length;i++)if(has(m,i)&&linked(q,m^bit(i))!==q.need)return i;
    return -1;
  }
  add(3,'cable',{
    name:'海岛通电',brief:'铺电线，点亮海岛',
    skills:['连通分量','构造最小生成树','保留已有连线','选取中继节点','单边故障与冗余'],
    make(c){
      const {d,n}=c,home=c.extra?c.int(0,5):[0,3,2,5][n];
      const edges=ring6.concat(extra6[n]).map(([a,b])=>[a,b,d?c.int(1,8):1]);
      if(c.extra&&d===0)edges.splice(c.int(0,5),1);
      const fixed=d===2?bit((n+1)%6)|bit((n+4)%6):0;
      const relays=d===3?c.mix(ids(6).filter(i=>i!==home)).slice(0,2):[];
      const need=63^sum(relays.map(i=>bit(i))),safe=d===4;
      const q={edges,home,fixed,need,safe};
      let min=Infinity,selected=0;
      for(let m=0;m<bit(edges.length);m++){
        if((m&fixed)!==fixed)continue;
        const cost=cableCost(q,m);
        if(cost<min&&blackout(q,m)===-1){min=cost;selected=m}
      }
      // Turn the optimal set into an instructive construction order. Always
      // plug a line into an already powered island before moving farther out.
      const path=[];
      let on=fixed;
      while(on!==selected){
        const lit=linked(q,on);
        const options=bits(selected^on,edges.length).filter(i=>edges[i].slice(0,2).some(j=>has(lit,j)));
        const i=options.find(i=>edges[i].slice(0,2).some(j=>!has(lit,j)))??options[0];
        on|=bit(i);path.push(String(i));
      }
      const [a,z]=edges[path[0]];
      return {...q,min,path,start:{on:fixed},
        goal:['让六座岛都通电','尽量省钱，接通所有岛','保留蓝线，接通所有岛','亮起星标岛，圆岛可借道','断开任一根仍全岛有电'][d],
        tip:['点圆钮接线，再点一次拆线','点数字接线，数字就是造价','点数字接线，蓝线已铺好不用钱','点数字接线，圆岛可帮忙省钱','点数字接线，多铺环路防断电'][d],
        hint:'可先连接 '+ports[a]+' 和 '+ports[z]+'。'+['发电岛连到的地方都会亮。','优先选便宜且能接入新区域的线。','不要浪费钱给已连通的区域重复接线。','不是每座小圆岛都要通电。','只有一条线连着的岛最容易停电。'][d],
        idea:['从电源能沿线到达的岛，属于同一个连通分量。','按代价从小到大连接不同分量，能得到最小生成树。','已有电线可看作零代价边，优先合并相连的岛。','允许经过额外的中继点，有时能显著降低总代价。','一条边只要位于环上，断开后就还能绕路通行。'][d],test:'送电'};
    },
    html(q,b){
      const p=map6,lit=linked(q,b.on),unit=q.d?'花费':'条数';
      const wires=join(q.edges,([a,z],i)=>seg(p[a],p[z],has(q.fixed,i)?'fixed':has(b.on,i)?'lit':''));
      const nodes=join(p,(pt,i)=>place(pt,island()+'<b>'+ports[i]+'</b>'+badge(q.home===i?'ϟ':has(q.need,i)?'★':'○',has(lit,i)?'flag':''),
        'rt-port rt-city'+(has(lit,i)?' rt-current':'')));
      const buttons=join(q.edges,([a,z,w],i)=>key(i,has(q.fixed,i)?'✓':q.d?w:has(b.on,i)?'●':'+',
        (has(b.on,i)?'断开':'连接')+ports[a]+ports[z],'rt-joint'+(has(q.fixed,i)?' rt-fixed':has(b.on,i)?' rt-link':''),pos(...mid(p,a,z)),has(q.fixed,i)));
      return board('cable','<span>'+unit+' '+cableCost(q,b.on)+'</span><span>最低 '+q.min+'</span><span>亮 '+bits(lit&q.need,6).length+'/'+bits(q.need,6).length+'</span>',atlas(wires,nodes+buttons));
    },
    move(q,b,k){const i=idOf(k,q.edges.length);if(i<0||has(q.fixed,i))return null;b.on^=bit(i);return b},
    solve:q=>q.path,
    judge(q,b){
      const f=blackout(q,b.on);
      if(f===-2)return no('看看暗着的星标岛，哪一座还没连到电源？');
      if(f>=0){const [a,z]=q.edges[f];return no('剪断 '+ports[a]+ports[z]+' 这条线就会停电，增加一条绕路吧。')}
      return best('所有目标岛都亮起来了！',cableCost(q,b.on),q.min,q.d?'币':'条');
    }
  });

  // MAZE. Each plan is four rows of five. A move may pick up a key, travel
  // through a paired whirlpool, or be swept several cells by an ocean current.
  const plans=[
    ['S.#..#.#.#......##.F','..#.F.#.#..#...S..#.','..##S.#....#.#.F..#.','S....###.#..#..F...#'],
    ['S..#F.#...K#.##...#.','K...F.###...#..S...#','S.#.K..#.#.....F..#.','F..#S##.#...K...#...'],
    ['S.O#F##.#...##..#O..','O...S.#######O.F....','S..#O.#.#..#.#FO..##','..O#F.#.#.S.##...#O.'],
    ['S>v##.......>v###..F','F....###.^^<.#....<S','S.#.Fv##.^>>v.^.#>..','S....#v#v#.>>v#F.<.#'],
    ['S.K#F##.#^O..#O..##.','K..#O^#.#..#O#.S..#F','O..#K.#.#.v#O..F#.S.','F.<#S##^#vO..#.#.#KO']
  ];
  const dirGlyph={'^':'↑','v':'↓','>':'→','<':'←'};
  const drifts={'^':-5,'v':5,'>':1,'<':-1};
  function adj(i,j){
    return j>=0&&j<20&&(Math.abs(i-j)===5||Math.abs(i-j)===1&&Math.floor(i/5)===Math.floor(j/5));
  }
  function swim(grid,b,i){
    if(!adj(b.i,i)||grid[i]==='#')return null;
    const passed=[];
    while(drifts[grid[i]]){
      if(passed.includes(i))return null;
      passed.push(i);
      const next=i+drifts[grid[i]];
      if(!adj(i,next)||grid[next]==='#')return null;
      i=next;
    }
    if(grid[i]==='O')i=grid.indexOf('O')===i?grid.lastIndexOf('O'):grid.indexOf('O');
    if(grid[i]==='F'&&grid.includes('K')&&!b.got)return null;
    return {i,got:b.got||grid[i]==='K',moves:b.moves+1};
  }
  function mazeSolution(grid){
    const start={i:grid.indexOf('S'),got:false,moves:0};
    const path=bfs(start,b=>grid[b.i]==='F',b=>[1,-1,5,-5].map(k=>[String(b.i+k),swim(grid,b,b.i+k)]).filter(([,v])=>v),b=>b.i+':'+b.got);
    return {start,path};
  }
  function transform(grid,h,v){
    return ids(20).map(i=>{
      let x=i%5,y=Math.floor(i/5);
      const ch=grid[(h?4-x:x)+5*(v?3-y:y)];
      return (h&&{'<':'>','>':'<'}[ch])||(v&&{'^':'v','v':'^'}[ch])||ch;
    }).join('');
  }
  const wall=()=>svg('<path fill="#375f81" d="M2 44 7 21 20 8 40 4 58 17 62 39 49 48 18 48Z"/><path fill="#6e99ac" d="M7 21 20 8 40 4 52 15 42 30 18 32Z"/><path d="M16 20 24 13 38 10" fill="none" stroke="#adced2" stroke-width="4"/>');
  const chest=()=>svg('<path d="M6 43V19Q6 6 19 6H45Q58 6 58 19V43Z" fill="#d57733"/><path fill="#ffd349" d="M5 21H59V28H5ZM12 5H20V45H12ZM44 5H52V45H44Z"/><rect x="25" y="20" width="14" height="14" fill="#ffe06a" rx="3"/><circle cx="32" cy="26" r="2"/>');
  const goldKey=()=>svg('<path d="M30 30A15 15 0 1 1 30 21H59V37H51V30H44V36H37V30Z" fill="#ffe365"/><circle cx="17" cy="25" r="6" fill="#0e607a"/>');
  add(3,'maze',{
    name:'海龟迷宫',brief:'绕礁石，穿过漩涡',
    skills:['网格寻路','携带钥匙的状态搜索','传送边的最短路','单向水流与连续移动','复合状态空间搜索'],
    make(c){
      const {d,n}=c;
      let grid=plans[d][n];
      if(c.extra){
        grid=transform(grid,!!c.int(0,1),!!c.int(0,1));
        const candidates=c.mix(ids(20).filter(i=>'.#'.includes(grid[i])));
        let count=0;
        for(const i of candidates){
          const v=grid.slice(0,i)+(grid[i]==='#'?'.':'#')+grid.slice(i+1);
          const sol=mazeSolution(v);
          if(!sol.path||sol.path.length<3)continue;
          grid=v;if(++count===2)break;
        }
      }
      const {start,path}=mazeSolution(grid);
      if(!path||grid.length!==20)throw Error('Check maze '+d+' '+n+' '+grid);
      return {grid,start,path,goal:grid.includes('K')?'先捡钥匙，再去宝箱':'带海龟找到宝箱',
        tip:['点海龟上下左右的亮格，一次走一格','点旁边的亮格，拿到钥匙才能进宝箱','点相邻亮格，两个漩涡彼此相通','点相邻亮格，箭头会把海龟冲走','点相邻亮格，借水流和漩涡找钥匙'][d],
        hint:'第一步往'+({'1':'右','-1':'左','5':'下','-5':'上'})[+path[0]-start.i]+'。'+['礁石不能通过，也不能走斜线。','拿到钥匙后，可以走回刚才经过的格子。','进入蓝漩涡，就会从另一处漩涡出来。','先顺着水流箭头，看看最后会停在哪儿。','宝箱上锁，先计划拿钥匙的路线。'][d],
        idea:['一格一格向外找，第一次到达终点时步数最少。','拿钥匙前后，同一格对应两种不同状态。','传送门能把两个相隔很远的格子变成近邻。','强制移动的连续几格，可以合成一次状态转移。','搜索时同时记下位置和物品，就能找出可行路线。'][d],test:'开宝箱'};
    },
    html(q,b){
      const labels={O:'漩涡',K:'钥匙',F:'宝箱',S:'起点','#':'礁石'};
      return board('maze','<span>已走 '+b.moves+' 步</span><span>'+(q.grid.includes('K')?b.got?'钥匙 ✓':'缺钥匙':'')+'</span><span>最少 '+q.path.length+' 步</span>',
       '<div class="rt-grid">'+join([...q.grid],(v,i)=>{
         const me=b.i===i,can=!!swim(q.grid,b,i),pic=me?turtle():v==='#'?wall():v==='K'&&!b.got?goldKey():v==='F'?chest():v==='O'?'<i class="rt-vortex">◎</i>':dirGlyph[v]||'';
         return key(i,pic,'第'+(Math.floor(i/5)+1)+'排第'+(i%5+1)+'格'+(me?'海龟':labels[v]||dirGlyph[v]||''),'rt-cell'+(me?' rt-me':can?' rt-open':'')+(v==='O'?' rt-whirl':''),'',!can)
       })+'</div>');
    },
    move(q,b,k){const i=idOf(k,20);return i<0?null:swim(q.grid,b,i)},
    solve:q=>q.path,
    judge(q,b){
      if(q.grid.includes('K')&&!b.got)return no('宝箱还锁着，先拿金钥匙。');
      return q.grid[b.i]==='F'?best('打开宝箱了！',b.moves,q.path.length):no('还没到宝箱，跟着亮格继续走。');
    }
  });

  // SONAR. Precompute graph distances by breadth-first expansion. Mark fish
  // in range of a buoy; at the last tier overlapping signals disturb the fish.
  function wave(edges,source,radius){
    let seen=bit(source);
    for(let i=0;i<radius;i++){
      let next=seen;
      for(const e of edges){
        const [a,b,,one]=e;
        if(has(seen,a))next|=bit(b);
        if(!one&&has(seen,b))next|=bit(a);
      }
      seen=next;
    }
    return seen;
  }
  function scan(q,on){
    let covered=0,overlap=0;
    for(let i=0;i<9;i++)if(has(on,i)){overlap|=covered&q.cover[i];covered|=q.cover[i]}
    return {covered:covered&q.wanted,overlap:overlap&q.wanted};
  }
  function bestScan(q){
    let sol=null;
    for(let m=1;m<512;m++){
      const picks=bits(m,9);
      if(sol&&picks.length>=sol.length)continue;
      const {covered,overlap}=scan(q,m);
      if(covered===q.wanted&&(!q.exact||!overlap))sol=picks;
    }
    return sol;
  }
  add(3,'sonar',{
    name:'声呐搜救',brief:'点亮声呐，搜救小鱼',
    skills:['直接邻接关系','广度优先分层','多源搜索与覆盖','单向扩散路径','无重叠精确覆盖'],
    make(c){
      const {d,n}=c;
      const radius=d===1||d===3?2:1;
      const gaps=c.extra?[c.int(0,7),c.int(8,11)]:[[1,3,5,7][n],[10,11,8,9][n]];
      const edges=ring9.concat(extra9).filter((_,i)=>!gaps.includes(i)).map(([a,b],i)=>{
        if(d===3&&((n%2===1&&i<7)||i>=7&&c.rand()<.5))[a,b]=[b,a];
        return [a,b,1,d===3];
      });
      const cover=ids(9).map(i=>wave(edges,i,radius));
      const exact=d===4;
      // Generate attainable target shapes, not arbitrary unsolvable fish sets.
      let wanted=0,path;
      const samples=d<2?c.mix(ids(9)).map(i=>cover[i]):c.mix(ids(9)).map((_,i)=>511^bit(i)^bit((i+3+n)%9));
      if(c.extra&&d>=2)samples.unshift(...ids(5).map(()=>sum(c.mix(ids(9)).slice(0,c.int(5,8)).map(i=>bit(i)))));
      if(d===0&&!c.extra)samples.unshift(cover[[0,7,8,3][n]]);
      const special=exact?c.mix(ids(511).filter(k=>bits(k,9).length===5)):[];
      for(const candidate of samples.concat(special)){
        const answer=bestScan({cover,wanted:candidate,exact});
        if(!answer||bits(candidate,9).length<3||d>=2&&answer.length<2)continue;
        wanted=candidate;path=answer.map(String);break;
      }
      if(!path)throw Error('No sonar cover');
      return {edges,cover,wanted,path,exact,radius,start:{on:0},
        goal:exact?'每条小鱼只被照到一次':'点亮所有小鱼，少放声呐',
        tip:exact?'点圆点放声呐，照一格，重叠变红':d===3?'点圆点放声呐，沿箭头传两段':'点圆点放声呐，照自己和周围'+radius+'段',
        hint:'先在 '+ports[path[0]]+' 放一枚。'+['找几条鱼共同的邻居。','从那里沿线向外数两段。','下一枚尽量照到更多未救的小鱼。','只有沿着箭头才能传递信号。','红色表示重复到达，点原处可收回。'][d],
        idea:['和一个点直接相连的点，叫作它的邻居。','按距离一圈圈扩散，就是广度优先搜索。','从多个起点同时搜索，能找到离任一起点近的鱼。','单向传播时，反方向的边不属于可走的路径。','每个目标恰好覆盖一次，叫作精确覆盖。'][d],test:'搜救'};
    },
    html(q,b){
      const {covered,overlap}=scan(q,b.on),p=map9;
      const edges=join(q.edges,([a,z])=>seg(p[a],p[z],has(b.on,a)||q.d!==3&&has(b.on,z)?'lit':''));
      const arrows=q.d===3?join(q.edges,([a,z])=>place(mid(p,a,z),arrow(p,a,z),'rt-dir')):'';
      const nodes=join(p,([x,y],i)=>{
        const on=has(b.on,i),show=has(q.wanted,i),saved=has(covered,i),bad=q.exact&&has(overlap,i);
        return key(i,ports[i]+(show?'<i>'+fish(bad?'#ff6e76':saved?'#9adf73':'#ffca42')+'</i>':'')+(bad?badge('×'):saved?badge('✓','flag'):''),
          (on?'收回':'放置')+ports[i]+'声呐'+(show?'，有小鱼':''),'rt-orb rt-radar'+(on?' rt-on':'')+(bad?' rt-over':saved?' rt-ok':''),pos(x,y))
      });
      return board('sonar','<span>小鱼 '+bits(covered,9).length+'/'+bits(q.wanted,9).length+'</span><span>传 '+q.radius+' 段</span><span>声呐 '+bits(b.on,9).length+' / '+q.path.length+'</span>',atlas(edges,arrows+nodes));
    },
    move(q,b,k){const i=idOf(k,9);if(i<0)return null;b.on^=bit(i);return b},
    solve:q=>q.path,
    judge(q,b){
      const {covered,overlap}=scan(q,b.on);
      if(q.exact&&overlap)return no('红鱼听到了两次声呐，再调整一下。');
      if(covered!==q.wanted)return no('还有金色的小鱼，检查声波能否沿线到达。');
      return best('搜救成功！',bits(b.on,9).length,q.path.length,'枚');
    }
  });


  // DOCK. Directed acyclic shipyard plans. A topological order need not be
  // unique. At the last tier the order also schedules two workers.
  const jobs=[
    ['01 12 25 58','63 30 01 12','21 14 45 58','36 67 74 41 12'],
    ['01 12 14 47','14 43 45 58','76 78 63 85','34 45 41 47 12'],
    ['03 14 25 34 54 47','01 21 14 34 47 45','63 74 30 34 41 01','25 85 54 74 43 41'],
    ['01 12 14 34 47 25 58:7','14 34 54 47 30 58:7','03 63 34 74 41 12 45:1','76 78 63 85 34 54 41 30:4'],
    ['03 14 25 36 47 58 67','01 21 14 34 45 47 58','63 74 85 34 41 52 12','03 25 36 58 67 87 14 47']
  ];
  const part='板梁桅舱舵帆灯旗锚';
  function prerequisites(q,i){return q.edges.filter(([,v])=>v===i).map(([v])=>v)}
  function timetable(q,r){
    const dates=Array(9).fill(0);
    let day=0,num=0;
    for(const i of r){
      const ready=1+Math.max(0,...prerequisites(q,i).map(x=>dates[x]));
      if(day<ready||num===2){day=Math.max(day+1,ready);num=0}
      dates[i]=day;num++;
    }
    return {day,dates};
  }
  function planDock(q){
    let cost=Infinity,path=[];
    function search(r){
      if(q.target>=0?r.includes(q.target):r.length===q.nodes.length){
        const value=q.dual?timetable(q,r).day:r.length;
        if(value<cost){cost=value;path=r}
        return;
      }
      for(const i of q.nodes)if(!r.includes(i)&&prerequisites(q,i).every(j=>r.includes(j)))search(r.concat(i));
    }
    search([]);
    if(!path.length)throw Error('Cyclic dock');
    return {path:path.map(String),min:cost};
  }
  add(3,'dock',{
    name:'船坞开工',brief:'按依赖顺序造船',
    skills:['前置工序与链式依赖','分支与多种合法顺序','多项前置条件','反向寻找必要工序','双工位最短工期'],
    make(c){
      const {d,n}=c;
      const [spec,goal]=jobs[d][n].split(':');
      const h=c.extra&&c.rand()<.5,v=c.extra&&c.rand()<.5;
      const map=i=>3*(v?2-Math.floor(i/3):Math.floor(i/3))+(h?2-i%3:i%3);
      const edges=spec.split(' ').map(s=>[...s].map(x=>map(+x)));
      const nodes=c.mix([...new Set(edges.flat())]);
      const names=c.mix([...part]),target=goal?map(+goal):-1;
      const q={nodes,names,edges,target,dual:d===4};
      const {path,min}=planDock(q);
      return {...q,path,min,start:{done:[],blocked:-1},
        goal:target>=0?'只做必要工序，造好「'+names[target]+'」':d===4?'每天两人，尽早造完船':'顺着箭头完成造船',
        tip:['点部件开工，先做箭尾，再做箭头','点部件开工，分叉后两边都要做','点部件，所有指向它的都要先做','先看星标，逆着箭头找它需要的部件','依次点部件，独立任务自动排到同天'][d],
        hint:'先做「'+names[path[0]]+'」，再做「'+names[path[1]]+'」。'+['沿单向箭头向前走。','两条分支可以交替做。','箭头会合时，要等两边都完工。','没有通往星标的部件可以跳过。','优先给后续步骤多的分支开工。'][d],
        idea:['前一项完成后，才可以开始依赖它的下一项。','没有先后依赖的任务，调换顺序也能完成。','所有前置条件都满足才能开始，这叫拓扑排序。','从目标反向搜索，可以找全它直接或间接依赖的工序。','并行能节省时间，但依赖链上的任务必须分天完成。'][d],test:'下水'};
    },
    html(q,b){
      const p=map9,{done,blocked}=b;
      const {day,dates}=timetable(q,done);
      const need=prerequisites(q,blocked).filter(i=>!done.includes(i));
      const links=join(q.edges,([a,z])=>seg(p[a],p[z],done.includes(a)?'lit':blocked===z?'red':''));
      const arrows=join(q.edges,([a,z])=>place(mid(p,a,z),arrow(p,a,z),'rt-dir '+(done.includes(a)?'rt-lit':'')));
      const parts=join(q.nodes,i=>{
        const step=done.indexOf(i),txt=q.names[i];
        return key(i,'<span>'+txt+'</span>'+(step>=0?badge(q.dual?dates[i]+'天':step+1,'flag'):i===q.target?badge('★','load'):''),
          '造船部件'+txt,'rt-piece'+(step>=0?' rt-complete':need.includes(i)?' rt-needed':i===blocked?' rt-blocked':''),pos(...p[i]));
      });
      const bar=need.length?'先做 '+need.map(i=>q.names[i]).join('、')+'，再做 '+q.names[blocked]:
        q.dual?'<span>工期 '+day+' 天</span><span>最快 '+q.min+' 天</span><span>每天最多两件</span>':
        q.target>=0?'<span>已做 '+done.length+' 件</span><span>最少 '+q.min+' 件</span>':
        '<span>已造 '+done.length+' / '+q.nodes.length+'</span><span>箭尾先做</span>';
      return board('dock',bar,atlas(links,arrows+parts));
    },
    move(q,b,k){
      const i=idOf(k,9);if(!q.nodes.includes(i))return null;
      const ix=b.done.indexOf(i);b.blocked=-1;
      if(ix>=0)b.done.splice(ix);
      else if(prerequisites(q,i).some(j=>!b.done.includes(j)))b.blocked=i;
      else b.done.push(i);
      return b;
    },
    solve:q=>q.path,
    judge(q,b){
      if(q.target>=0)return b.done.includes(q.target)?best('指定部件已完工！',b.done.length,q.min,'件'):no('沿着箭头补全星标部件需要的工序。');
      if(b.done.length!==q.nodes.length)return no('还有工序没做完，先找没有前置要求的。');
      return q.dual?best('帆船下水！',timetable(q,b.done).day,q.min,'天'):ok('组装顺序正确，帆船下水！');
    }
  });

})();

