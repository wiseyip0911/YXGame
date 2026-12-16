(()=>{
  const metrics=window.IslandMetrics;
  if(!metrics)return;
  const open=document.createElement('button');
  open.id='privacy-toggle';
  open.type='button';
  open.setAttribute('aria-haspopup','dialog');
  open.setAttribute('aria-controls','privacy');
  open.innerHTML='<span class="tool-icon" aria-hidden="true"><svg viewBox="0 0 20 22" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="2"><path d="M10 2 2 5v5q0 6 8 10 8-4 8-10V5Z"/><path d="m6 10 3 3 5-6"/></svg></span>隐私';
  const panel=document.createElement('dialog');
  panel.id='privacy';panel.setAttribute('aria-labelledby','privacy-title');
  panel.innerHTML=`<form method="dialog"><header><h2 id="privacy-title">隐私与统计</h2><button aria-label="关闭" autofocus>×</button></header>
    <strong>给家长</strong>
    <div>为了改进游戏，本站会汇总游客和账号的访问、游玩时间、科目、年级、难度、知识点、判题结果和提示使用情况，也会统计来源、设备类别、加载和报错类型。</div>
    <div>统计不上传手机号、具体答案、输入内容或完整网址。浏览器使用每日更换的随机标记，保留首访和最近访问、游玩日期。本站服务器短暂保存统计事件，隔日汇总后删除标记，汇总保留 180 天。管理页只显示汇总。</div>
    <div>关闭后，本浏览器将停止上报并清除统计标记，不影响游戏进度、成长记录或休息设置。已汇总的数字和账号注册、登录、注销计数会保留。</div>
    <output role="status"></output>
    <button id="privacy-action" type="button"></button>
    <button class="privacy-done">返回选科</button></form>`;
  document.querySelector('main').append(open);
  document.body.append(panel);
  const action=panel.querySelector('#privacy-action');
  function refresh(){
    const on=metrics.enabled();
    panel.querySelector('output').textContent=metrics.system?'浏览器已要求停用统计':on?'本浏览器的网站统计已开启':'本浏览器的网站统计已关闭';
    action.hidden=metrics.system;
    action.textContent=on?'关闭网站统计':'开启网站统计';
  }
  open.onclick=()=>{refresh();panel.showModal();panel.scrollTop=0};
  action.onclick=()=>{metrics.set(!metrics.enabled());refresh()};
  addEventListener('storage',()=>{if(panel.open)refresh()});
})();
