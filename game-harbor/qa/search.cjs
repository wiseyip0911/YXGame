'use strict';
// Static checks are intentionally independent of JS rendering and crawlers.
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const {pages,brand,games,subjects,home,directory}=require('../discover/catalog.cjs');
const publicHost=process.env.ISLAND_PUBLIC_ORIGIN||process.env.ISLAND_ORIGIN;
const origin=publicHost?new URL(publicHost).origin:'';
const root=path.join(__dirname,'../site');
const file=url=>path.join(root,url.endsWith('/')?url+'index.html':url);
const read=url=>fs.readFileSync(file(url),'utf8');
const scoped=new Set(pages.map(p=>p.path));
const links=new Map();
assert.equal(scoped.size,pages.length);
for(const key of ['title','key','description','cover'])assert.equal(new Set(pages.map(p=>p[key])).size,scoped.size,key);
for(const key of ['question','action','explain'])assert.equal(new Set(games.map(p=>p[key])).size,games.length,key);
for(const page of pages){
  const html=read(page.path), head=html.split('</head>')[0];
  const count=(s,expected=1)=>assert.equal(head.split(s).length-1,expected,page.path+' '+s);
  count('<title>'+page.title+'</title>');
  count('<meta name="description" ');count('<title>');
  count('name="robots" content="max-image-preview:large"');
  count('property="og:site_name" content="'+brand+'"');
  count('property="og:title" ');count('property="og:description" ');
  count('name="twitter:card" content="summary_large_image"');
  count('rel="canonical"',origin?1:0);
  count('property="og:image"',origin?1:0);
  count('type="application/ld+json"',origin?1:0);
  if(origin){
    const canonical=origin+page.path;
    count('rel="canonical" href="'+canonical+'"');
    count('property="og:url" content="'+canonical+'"');
    count('property="og:image" content="'+origin+page.cover+'"');
    count('name="twitter:image" content="'+origin+page.cover+'"');
    const structured=JSON.parse(head.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1]);
    assert.equal(structured.url,canonical);
    assert.equal(structured['@type'],page===home?'WebSite':page.id?'VideoGame':'CollectionPage');
    if(page===directory) assert.deepEqual(structured.mainEntity.itemListElement.map(i=>i.url),games.map(g=>origin+g.path));
  }
  const cover=fs.readFileSync(file(page.cover));
  // JPEG SOF0/SOF2 frames encode pixel height followed by width.
  const at=Math.max(cover.indexOf(Buffer.from([0xff,0xc0])),cover.indexOf(Buffer.from([0xff,0xc2])));
  assert(at>0 && cover.readUInt16BE(at+5)===630 && cover.readUInt16BE(at+7)===1200,page.cover);
  assert(cover.length<400000,'Oversize preview '+page.cover);
  const list=[];
  for (const [,ref] of html.matchAll(/ (?:href|src)="([^"]+)"/g)){
    const url=new URL(ref,'https://school.example'+page.path);
    if(url.origin!=='https://school.example')continue;
    assert(fs.existsSync(file(url.pathname)),page.path+' → '+url.pathname);
    if(scoped.has(url.pathname))list.push(url.pathname);
  }
  links.set(page.path,list);
  if(page.id){
    const thumb=fs.readFileSync(file('/thumbs/'+page.key+'.webp'));
    assert.equal(thumb.toString('ascii',8,12),'WEBP');
    assert(thumb.length<=30000,'Heavy thumbnail '+page.key);
    assert.equal((html.match(/data-right="true"/g)||[]).length,1);
    assert(html.includes('./#join/'+page.id+'"'));
    assert(html.includes('<h1>'+page.name+'</h1>'));
  }
}
const reachable=new Set(['/']);
for(const key of reachable)for(const target of links.get(key))reachable.add(target);
assert.deepEqual(reachable,scoped,'Every invitation should be reachable via HTML links');
const robots=read('/robots.txt');
assert(robots.includes('Disallow: /api/'));
if(origin){
  assert(robots.includes('Sitemap: '+origin+'/sitemap.xml'));
  const map=read('/sitemap.xml');
  assert.deepEqual([...map.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]),pages.map(p=>origin+p.path));
}else{
  assert(!robots.includes('Sitemap:'));
  assert(!fs.existsSync(file('/sitemap.xml')));
}
assert(read('/admin/').includes('noindex'));
for(const s of Object.keys(subjects)){
  for(const f of fs.readdirSync(path.join(root,s)).filter(f=>/^save-.*\.html$/.test(f))){
    assert(read('/'+s+'/'+f).includes('noindex'));
  }
}
console.log('Static metadata, covers and internal links checked for',scoped.size,'pages ('+(origin?'HTTPS':'portable')+')');
