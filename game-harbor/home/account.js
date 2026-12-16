// Subject selection stays available even when the account service is offline.
(() => {
  'use strict';
  const A = window.HarborAccount;
  const main = document.querySelector('main');
  if (!main || !A) return;

  const trigger = document.createElement('button');
  trigger.id = 'account-toggle';
  trigger.type = 'button';
  trigger.setAttribute('aria-haspopup', 'dialog');
  trigger.setAttribute('aria-controls', 'account');
  trigger.innerHTML = `<span class="tool-icon" aria-hidden="true"><svg viewBox="0 0 32 32" fill="currentColor">
    <circle cx="16" cy="9.2" r="7"/>
    <path d="M3 26C3 20 9 17 16 17S29 20 29 26V27Q29 29 26 29H6Q3 29 3 27Z"/>
  </svg></span><span class="account-label"></span>`;
  const accountLabel = trigger.querySelector('.account-label');
  main.append(trigger);
  const panel = document.createElement('dialog');
  panel.id = 'account';
  panel.setAttribute('aria-labelledby','account-title');
  panel.innerHTML = `<div class="ac-mast">
    <img src="shared/explorer.png" width="38" height="38" alt="">
    <h2 id="account-title"></h2>
    <button type="button" aria-label="关闭" data-account="close" autofocus>
      <svg viewBox="0 0 20 20" width="17" height="17" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" aria-hidden="true"><path d="m4 4 12 12M16 4 4 16"/></svg>
    </button>
  </div>
  <div class="ac-body">
    <div class="ac-content"></div>
    <div id="account-error" role="alert" hidden></div>
    <div class="ac-actions"></div>
  </div>`;
  const toast = document.createElement('div');
  toast.id = 'account-notice';
  toast.setAttribute('role','status');
  document.body.append(panel, toast);
  const find = selector => panel.querySelector(selector);
  const titles = {login:'欢迎回来',register:'加入研象科学园',profile:'我的账号',password:'修改密码',remove:'注销账号',confirm:'确认注销',waiting:'我的账号',offline:'我的账号'};
  const button = (id,label,style='ac-link',attr='') =>
    `<button type="button" data-account="${id}" class="${style}" ${attr}>${label}</button>`;
  const password = (caption,newPass=false) => {
    const name = newPass ? 'newPassword' : 'password';
    return `<div class="ac-field">
      <label for="ac-${name}">${caption}</label>
      <input type="password" name="${name}" id="ac-${name}" autocomplete="${newPass || panel.dataset.mode==='register' ? 'new-password':'current-password'}"
        required spellcheck="false" autocapitalize="off" placeholder="至少 6 个字符">
      <button type="button" class="ac-eye" data-account="reveal" aria-controls="ac-${name}" aria-label="显示${caption}" aria-pressed="false">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
          <path d="M2 12Q12-3 22 12Q12 27 2 12Z"/><circle cx="12" cy="12" r="3"/><path class="ac-slash" d="M3 3l18 18"/>
        </svg>
      </button>
    </div>`;
  };
  const form = fields => `<form id="account-form" novalidate>${fields}</form>`;
  const submit = (text,style='') => `<button type="submit" class="ac-key ${style}" data-account="submit" form="account-form">${text}</button>`;
  let busy = false, checked = false, toastTimer, viewedAccount;

  function updateTrigger(){
    accountLabel.textContent = A.user ? '我的账号' : '登录 / 注册';
    trigger.classList.toggle('ac-signed',!!A.user);
  }
  function notice(text) {
    clearTimeout(toastTimer);
    toast.textContent = text;
    toastTimer = setTimeout(()=>{toast.textContent=''},2600);
  }
  function error(text='',field){
    const box = find('#account-error');
    box.textContent = text;
    box.hidden = !text;
    if (field) {
      field.setAttribute('aria-invalid','true');
      field.focus({preventScroll:true});
    }
    if (text) box.scrollIntoView({block:'nearest'});
  }
  function render(mode) {
    if(['login','register','profile'].includes(mode))window.IslandMetrics?.point(mode==='register'?'join':mode==='login'?'signin':'profile');
    const phone = find('[name=phone]')?.value || '';
    panel.dataset.mode = mode;
    viewedAccount = A.user?.id;
    find('#account-title').textContent = titles[mode];
    error();
    let content,actions;
    if (mode==='login' || mode==='register') {
      const join = mode==='register';
      content = `<div class="ac-tabs">${button('login','登录','',`aria-pressed="${!join}"`)}${button('register','注册','',`aria-pressed="${join}"`)}</div>`
        + form(`<div class="ac-field"><label for="ac-phone">手机号</label>
          <input name="phone" id="ac-phone" type="tel" inputmode="tel" autocomplete="username" required enterkeyhint="next" placeholder="11 位手机号"></div>`
          + password('密码')
          + (join ? '<label class="ac-copy"><input type="checkbox" name="copyGuest">带上本机游客进度</label>' : ''))
        + `<div class="ac-note">${join ? '请家长使用自己的手机号。无需验证码，不能仅凭号码找回密码。登录后同步四科进度、游玩记录和休息设置。' : '登录后同步四科进度、游玩记录和休息设置。游客成长记录保存在本机。'}首页「隐私」可关闭网站统计。</div>`;
      actions = submit(join?'注册并登录':'登录') + button('guest','先以游客身份玩');
    } else if (mode==='profile') {
      content = `<div class="ac-id"></div><div class="ac-note">四科共用这个账号。用完共用设备，请记得退出登录。</div>`;
      actions = button('password','修改密码','ac-key') + button('logout','退出登录','ac-key ac-light') + button('remove','注销账号','ac-link ac-caution');
    } else if (mode==='password') {
      content = form(password('原密码')+password('新密码',true));
      actions = submit('保存新密码') + button('back','返回');
    } else if (mode==='remove' || mode==='confirm') {
      content = '<div class="ac-id"></div><div class="ac-warning">注销后，账号、四科的云端进度和游玩记录都会被删除，无法恢复。</div>';
      if (mode==='remove') {
        content += form(password('原密码'));
        actions = submit('下一步','ac-light') + button('back','取消');
      } else {
        content += '<strong>确定永久注销这个账号吗？</strong>';
        actions = button('cancel','保留账号','ac-key ac-light') + button('confirm','确认注销','ac-key ac-red');
      }
    } else {
      content = `<div class="ac-note">${mode==='waiting'?'正在查看登录状态…':'暂时连不上账号服务，你仍然可以玩游戏。'}</div>`;
      actions = (mode==='offline'?button('retry','重试','ac-key'):'') + button('guest','返回选科');
    }
    find('.ac-content').innerHTML = content;
    find('.ac-actions').innerHTML = actions;
    if (find('.ac-id')) find('.ac-id').textContent = A.user?.phone || '';
    if (find('[name=phone]')) find('[name=phone]').value = phone;
    panel.scrollTop = 0;
    if (panel.open) find(mode==='confirm'?'[data-account=cancel]':'[data-account=close]').focus({preventScroll:true});
  }
  const initial = () => !checked ? 'waiting' : A.unavailable ? 'offline' : A.user ? 'profile' : 'login';
  function setBusy(on) {
    busy = on;
    panel.setAttribute('aria-busy',String(on));
    for (const el of panel.querySelectorAll('button, input')) el.disabled = on;
  }
  function close(message='') {
    panel.close();
    find('.ac-content').replaceChildren();
    find('.ac-actions').replaceChildren();
    if (message) notice(message);
  }
  async function run(request,message) {
    if (busy) return;
    error();
    setBusy(true);
    try {
      await request();
      if (panel.dataset.mode==='password') {
        render(initial());
        if (A.user) find('.ac-note').textContent = '密码已修改。下次登录请使用新密码。';
        else close('密码已修改，请重新登录');
      } else if (panel.dataset.mode==='offline') render(initial());
      else close(message);
    } catch (e) {
      if (viewedAccount!==A.user?.id || panel.dataset.mode==='confirm') render(A.user?'profile':'login');
      error(e.message || '暂时没有连上，请稍后再试');
    } finally {
      setBusy(false);
      updateTrigger();
    }
  }

  panel.addEventListener('input',e=>{
    e.target.removeAttribute('aria-invalid');
    error();
  });
  panel.addEventListener('submit',e=>{
    e.preventDefault();
    if (busy) return;
    const {phone,password:pass,newPassword,copyGuest} = e.target.elements;
    const number = phone?.value.replace(/[\s-]/g,'').replace(/^\+86/,'');
    if (phone && !/^1[3-9][0-9]{9}$/.test(number)) return error('请填写 11 位手机号',phone);
    for (const input of [pass,newPassword]) {
      if (input && [...input.value].length<6) return error('密码至少需要 6 个字符',input);
    }
    switch(panel.dataset.mode) {
      case 'register':return run(()=>A.register(number,pass.value,copyGuest.checked),'已注册并登录');
      case 'login':return run(()=>A.login(number,pass.value),'登录成功');
      case 'password':return run(()=>A.password(pass.value,newPassword.value));
      case 'remove':
        render('confirm');
        // The original field is detached. Only this one-time confirmation can use its value.
        find('[data-account=confirm]').onclick=()=>run(()=>A.remove(pass.value),'账号已注销');
    }
  });
  panel.addEventListener('click',e=>{
    const btn=e.target.closest('[data-account]');
    if (!btn || busy) return;
    const name=btn.dataset.account;
    switch(name) {
      case 'login':case 'register':case 'password':case 'remove':
        if (panel.dataset.mode!==name) render(name);
        break;
      case 'back':case 'cancel':render(initial());break;
      case 'close':case 'guest':close();break;
      case 'logout':run(()=>A.logout(),'已退出登录');break;
      case 'retry':run(()=>A.refresh());break;
      case 'reveal':{
        const input=btn.previousElementSibling;
        const show=input.type==='password';
        input.type=show?'text':'password';
        btn.setAttribute('aria-pressed',String(show));
        btn.setAttribute('aria-label',(show?'隐藏':'显示')+input.labels[0].textContent);
        break;
      }
    }
  });
  panel.addEventListener('cancel',e=>{e.preventDefault();if(!busy)close()});
  const view=window.visualViewport;
  function fit(){
    if (!view || !panel.open) return;
    panel.style.setProperty('--ac-height',view.height+'px');
    panel.style.setProperty('--ac-top',view.offsetTop+'px');
  }
  view?.addEventListener('resize',fit);
  view?.addEventListener('scroll',fit);
  trigger.addEventListener('click',()=>{
    notice('');
    render(initial());
    panel.showModal();
    fit();
  });
  window.addEventListener('harboraccountchange',()=>{
    updateTrigger();
    if (checked && panel.open && !busy && viewedAccount!==A.user?.id) render(initial());
  });
  updateTrigger();
  A.ready.then(()=>{
    checked=true;
    updateTrigger();
    if (panel.open && !busy) render(initial());
  });
})();
