(() => {
  'use strict';
  const one = sel => document.querySelector(sel);
  const main = one('[data-game]');
  if (main) {
    const grade=one('#year'), level=one('#level'), launch=one('.launch');
    const start=launch.getAttribute('href');
    const update=()=>{
      const values=grade.value || level.value ? '/'+(grade.value||'-')+'/'+(level.value||'-') : '';
      launch.setAttribute('href',start+values);
    };
    for(const field of [grade,level]) field.addEventListener('change',update);
    window.addEventListener('pageshow',update);
    one('.options').hidden=false;
    const answer=one('[data-right=true]'), result=one('.reason');
    const why=one('#why').content.textContent;
    one('.guesses').hidden=false;
    one('.guesses').addEventListener('click',e=>{
      const choice=e.target.closest('button');
      if(!choice)return;
      const right=choice===answer;
      for(const btn of one('.guesses').children) {
        btn.setAttribute('aria-pressed',String(btn===choice));
        btn.classList.toggle('correct',btn===answer);
        btn.classList.toggle('retry',btn===choice && !right);
      }
      result.replaceChildren();
      const title=document.createElement('b');
      title.textContent=right?'答对啦！':'答案是「'+answer.textContent+'」。';
      result.append(title,why);
    });
    return;
  }

  // Every link is in the HTML. Search only the local list, including synonyms
  // children use, without putting the query in the address or a tracking event.
  const search=one('input[type=search]');
  if(!search)return;
  const groups=[...document.querySelectorAll('.group')];
  const nav=one('.tools nav'), status=one('#match');
  const normalize=s=>s.normalize('NFKC').toLowerCase().replace(/\s/g,'');
  const tags={
    math:'数学计算',english:'英语英文外语',science:'自然科学科普',code:'信息竞赛编程算法计算机'
  };
  const alias={
    '/math/fish.html':'加法 减法 乘法 除法 加减乘除 乘法口诀 速算 心算',
    '/math/clock.html':'钟表 时间 时分秒', '/math/reef.html':'几何 面积 周长 体积 对称',
    '/math/shop.html':'人民币 钱币 买东西 打折', '/math/dock.html':'比和比例 分数 货船',
    '/english/fish.html':'听力 单词 听音捞鱼', '/english/spell.html':'拼单词 字母 词汇',
    '/english/line.html':'造句 组句 句子', '/science/reef.html':'动物 植物 海洋生物',
    '/science/sonar.html':'声波 声音 声纳', '/science/light.html':'镜面反射 物理',
    '/science/rock.html':'地理 岩石', '/science/cosmos.html':'天文 宇宙 星球',
    '/code/maze.html':'最短路 广度优先 BFS', '/code/patch.html':'找错 改错 bug C++',
    '/code/coins.html':'动态规划 贪心 DP', '/code/stairs.html':'动态规划 DP'
  };
  const items=groups.map(group=>[group,[...group.querySelectorAll('.tile')].map(link=>({
    link,text:normalize([tags[group.id],link.textContent,link.dataset.search,alias[link.pathname]].join(' '))
  }))]);
  function filter(){
    const scope=groups.some(g=>'#'+g.id===location.hash)?location.hash:'#all';
    const query=normalize(search.value);
    let count=0;
    for(const a of nav.children){
      if(a.hash===scope)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');
    }
    for(const [group,tiles] of items){
      let found=0;
      const active=scope==='#all'||scope==='#'+group.id;
      for(const {link,text} of tiles){
        link.hidden=!active||!text.includes(query);
        if(!link.hidden)found++;
      }
      group.hidden=!found;
      group.querySelector('h2 small').textContent=found+' 款';
      count+=found;
    }
    one('#empty').hidden=!!count;
    status.textContent=query?'找到 '+count+' 款游戏':'';
  }
  function select(hash){
    history.replaceState(null,'',location.pathname+location.search+hash);
    filter(); window.scrollTo(0,0);
  }
  nav.addEventListener('click',e=>{
    const a=e.target.closest('a');
    if(!a||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
    e.preventDefault();select(a.hash);
  });
  one('#empty button').addEventListener('click',()=>{search.value='';select('#all');search.focus()});
  search.parentElement.hidden=false;
  search.addEventListener('input',()=>{filter(); window.scrollTo(0,0)});
  window.addEventListener('hashchange',filter);
  window.addEventListener('pageshow',filter);
  filter();
})();
