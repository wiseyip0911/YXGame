'use strict';
const fs = require('node:fs');
const path = require('node:path');
const {brand,home,directory,total,subjects,games,pages} = require('./catalog.cjs');
const escape = value => String(value).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const join = html => html.filter(Boolean).join('\n  ');

function publicOrigin(raw) {
  if (!raw) return '';
  const url = new URL(raw);
  if (url.protocol !== 'https:' || url.href !== url.origin + '/') throw Error('ISLAND_PUBLIC_ORIGIN must be a bare HTTPS origin');
  return url.origin;
}
const origin = publicOrigin(process.env.ISLAND_PUBLIC_ORIGIN || process.env.ISLAND_ORIGIN);
const absolute = value => origin + value;
const meta = (name,value) => `<meta ${name.startsWith('og:')?'property':'name'}="${name}" content="${escape(value)}">`;

function schema(page) {
  const canonical = absolute(page.path);
  const main = {name:page.title, url:canonical, description:page.description, inLanguage:'zh-CN', image:absolute(page.cover)};
  const site = {'@type':'WebSite', name:brand, url:absolute('/'), '@id':absolute('/#website'), inLanguage:'zh-CN'};
  const part = { '@id':site['@id'] };
  if (page === home) return {...site,description:page.description};
  if (page.id) return {
    '@type':'VideoGame', ...main, name:page.name, isPartOf:part, genre:page.skill, isAccessibleForFree:true,
    applicationCategory:'GameApplication', gamePlatform:'Web browser', operatingSystem:'Web'
  };
  const links = games.filter(g=>!page.subject || g.subject === page.subject);
  return {'@type':'CollectionPage', ...main, isPartOf:part,
    ...(page===directory && {mainEntity:{'@type':'ItemList', numberOfItems:links.length, itemListElement:links.map((g,i)=>({
      '@type':'ListItem',position:i+1,name:subjects[g.subject].name+' · '+g.name,url:absolute(g.path)
    }))}})};
}
function head(page) {
  const image = absolute(page.cover);
  const schemaText = JSON.stringify({'@context':'https://schema.org',...schema(page)}).replaceAll('<','\\u003c');
  return join([
    `<title>${escape(page.title)}</title>`, meta('description',page.description),
    meta('robots','max-image-preview:large'),
    origin && `<link rel="canonical" href="${absolute(page.path)}">`,
    meta('og:locale','zh_CN'), meta('og:type','website'), meta('og:site_name',brand),
    meta('og:title',page.share), meta('og:description',page.description),
    origin && meta('og:url',absolute(page.path)), origin && meta('og:image',image),
    origin && meta('og:image:type','image/jpeg'), origin && meta('og:image:width',1200),
    origin && meta('og:image:height',630), origin && meta('og:image:alt',page.alt),
    meta('twitter:card','summary_large_image'), meta('twitter:title',page.share), meta('twitter:description',page.description),
    origin && meta('twitter:image',image), origin && meta('twitter:image:alt',page.alt),
    origin && `<script type="application/ld+json">${schemaText}</script>`,
    '<link rel="stylesheet" href="/shared/share.css">',
    '<script defer src="/shared/share.js"></script>'
  ]);
}

// Enhance the real subject shells in the build. Keep the offline source games independent.
function enhance(html, subject) {
  const page = subject ? subjects[subject] : home;
  if(!html.includes('<title>')) throw Error('Missing title in '+page.path);
  html = html.replace(/^\s*<meta (?:name="description"|property="og:[^"]+")[^>]*>/gm,'')
    .replace(/<title>[^<]*<\/title>/,()=>head(page));
  if(subject) {
    const fallback = `<noscript><section class="find-fallback"><h1>${page.name}小游戏</h1>
    <p>${page.description}</p><p>开启 JavaScript 即可玩游戏。</p>
    <a href="/games/#${subject}">查看${page.name}游戏</a> · <a href="/">回到${brand}</a></section></noscript>`;
    html = html.replace(/<noscript>[\s\S]*?<\/noscript>/g,'').replace('<body>','<body>\n  '+fallback);
  }
  return html;
}

function shell(page,body) {
  return `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#006f99">
  <link rel="icon" href="/shared/explorer.png">
  <link rel="apple-touch-icon" href="/shared/explorer.png">
  ${head(page)}
  <link rel="stylesheet" href="/shared/discover.css">
  <script defer src="/shared/discover.js"></script>
  <script defer src="/shared/metrics.js"></script>
</head>
<body class="${page.subject || 'finder'}">
  <header class="mast">
    <a class="return" href="/" aria-label="回到研象科学园"><i aria-hidden="true">‹</i><img src="/wordmark.webp" width="140" height="50" alt="研象科学园"></a>
    <button type="button" data-share aria-haspopup="dialog" hidden>分享</button>
  </header>
  ${body}
</body>
</html>\n`;
}
function tile(g) {
  return `<a class="tile" href="${g.path}" data-search="${escape(g.action)}">
      <img src="/thumbs/${g.key}.webp" loading="lazy" decoding="async" width="100" height="84" alt=""><span><b>${g.name}</b><small>${g.skill}</small></span><i aria-hidden="true">›</i>
    </a>`;
}
function finder() {
  const keys = Object.keys(subjects);
  const groups = keys.map(s => {
    const list = games.filter(g => g.subject === s);
    return `<section class="group ${s}" id="${s}">
      <h2><img width="54" height="48" src="${subjects[s].art}" alt="">${subjects[s].name}<small>${list.length} 款</small>
        <a href="${subjects[s].path}">进入科目 ›</a></h2>
      <div class="tiles">${list.map(tile).join('\n      ')}</div>
    </section>`;
  });
  return shell(directory,`<main>
    <div class="lead"><img src="/shared/explorer.png" alt="" width="92" height="92">
      <div><h1>今天想玩什么？</h1><p>${total} 款免费小游戏，选一个出发！</p></div>
    </div>
    <div class="tools">
      <label class="search" hidden><svg width="22" height="22" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
        <input type="search" aria-label="按名称或本领找游戏" placeholder="找游戏、口算、拼写、迷宫…" maxlength="52" autocomplete="off"></label>
      <nav aria-label="按科目找游戏">
        <a href="#all">全部</a>${keys.map(s=>`<a href="#${s}">${subjects[s].name}</a>`).join('')}
      </nav>
    </div>
    <div role="status" id="match"></div>
    <div id="empty" hidden><p>还没找到，试试“拼词”或“迷宫”吧。</p><button type="button">看全部游戏</button></div>
    <div id="all">${groups.join('\n    ')}</div>
    <footer><a href="/">‹ 回到研象科学园</a><a href="#top">回到顶部 ↑</a></footer>
  </main>`);
}
function invitation(p,index) {
  const {subject:s, id, name, art, skill, action, question, answer, other, explain} = p;
  const subject = subjects[s];
  const siblings = games.filter(g => g.subject === s);
  const at = siblings.indexOf(p);
  const options = [answer,other];
  if (index%2) options.reverse();
  const grades = ['一','二','三','四','五','六'].map((v,i)=>`<option value="${i+1}">${v}年级</option>`);
  if (s === 'science') grades.unshift('<option value="0">自由探索</option>');
  const levels = (s === 'code'?['启蒙','入门','基础','进阶','竞赛']:['轻松','标准','挑战']);
  return shell(p,`<main data-game="${id}" data-subject="${s}">
    <article>
      <div class="scene">
        <img src="${art}" alt="${name}游戏场景" fetchpriority="high">
        <a href="${subject.path}" class="subject"><img src="${subject.art}" alt="">${subject.name} ›</a>
      </div>
      <div class="board">
        <h1>${name}</h1><strong>${skill}</strong>
        <p>${escape(action)}</p>
        <div class="options" hidden>
          <select id="year" aria-label="选择年级"><option value="">选年级</option>${grades.join('')}</select>
          <select id="level" aria-label="选择难度"><option value="">选难度</option>${levels.map((v,i)=>`<option value="${i}">${v}</option>`).join('')}</select>
        </div>
        <a class="launch" href="./#join/${id}">开始游戏 <i aria-hidden="true"></i></a>
        <noscript><p>开启 JavaScript 即可玩游戏。</p></noscript>
      </div>
    </article>
    <section class="sample">
      <h2><i aria-hidden="true">★</i> 热身一题</h2><p>${escape(question)}</p>
      <div class="guesses" hidden>${options.map(v=>`<button type="button" data-right="${v===answer}">${escape(v)}</button>`).join('')}</div>
      <div class="reason" role="status"></div>
      <noscript><details><summary>看答案</summary>${escape(answer)}。${escape(explain)}</details></noscript>
      <template id="why">${escape(explain)}</template>
    </section>
    <section class="more">
      <h2>还可以玩<a href="/games/#${s}">更多${subject.name}游戏 ›</a></h2>
      <div class="tiles">${[1,2].map(n=>tile(siblings[(at+n)%siblings.length])).join('\n      ')}</div>
    </section>
    <footer><a href="/games/">找别的游戏</a><a href="/">回到研象科学园</a></footer>
  </main>`);
}

function publish(files) {
  function write(route,html) {
    const file = path.join('site',route);
    fs.mkdirSync(path.dirname(file),{recursive:true});
    fs.writeFileSync(file,html); files.add(file);
  }
  write('games/index.html',finder());
  games.forEach((page,i)=>write(page.path,invitation(page,i)));
  // Loaded on demand only. No profile, query string or session is needed.
  const captions = Object.fromEntries(pages.map(p=>[p.path,p.question || p.tagline]));
  write('shared/captions.js','export default '+JSON.stringify(captions,null,2)+';\n');
  for (const page of pages) {
    if (!fs.existsSync('site'+page.art)) throw Error('Missing illustration '+page.art);
    if (page.id && !fs.existsSync('site/thumbs/'+page.key+'.webp')) throw Error('Missing thumbnail '+page.key);
    if (origin && !fs.existsSync('site'+page.cover)) throw Error('Missing share preview '+page.cover);
  }
  write('robots.txt','User-agent: *\nDisallow: /api/\n'+(origin?'\nSitemap: '+absolute('/sitemap.xml')+'\n':''));
  if (origin) {
    write('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(p=>'  <url><loc>'+escape(absolute(p.path))+'</loc></url>').join('\n')}
</urlset>\n`);
  } else if (fs.existsSync('site/sitemap.xml')) {
    // When switching back from a production build, never publish the old domain.
    fs.unlinkSync('site/sitemap.xml');
  }
}
module.exports = {enhance,publish};
