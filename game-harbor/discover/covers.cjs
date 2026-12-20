'use strict';
// Optional maintainer tool. The website serves the resulting JPEGs directly.
// Build the local site first. No remote services are used to render covers.
const {chromium} = require('../../science-harbor/qa/playwright.cjs');
const {pages,subjects,total} = require('./catalog.cjs');
const fs = require('node:fs');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const icons = {math:'dock',english:'spell',science:'sonar',code:'maze'};

(async()=>{
  const browser=await require('../qa/browser.cjs')(chromium);
  const directory=path.join(__dirname,'../home/covers');
  fs.mkdirSync(directory,{recursive:true});
  const thumbs=path.join(__dirname,'../home/thumbs');
  fs.mkdirSync(thumbs,{recursive:true});
  const selected=process.argv.slice(2).filter(s=>!s.startsWith('--'));
  const jobs=pages.filter(p=>!selected.length||selected.includes(p.key));
  try {
    const view=await browser.newPage({viewport:{width:1200,height:630},locale:'zh-CN'});
    await view.goto(pathToFileURL(path.join(__dirname,'cover.html')).href);
    for(const page of jobs){
      const s=page.subject;
      if(page.id){
        // The directory displays small tiles. Don't fetch the large in-game
        // originals with every search, particularly on mobile connections.
        const contents=await view.evaluate(async ({url,width})=>{
          const image=new Image();
          image.src=url;
          await image.decode();
          const canvas=document.createElement('canvas');
          canvas.width=Math.min(width,image.naturalWidth);
          canvas.height=Math.round(canvas.width*image.naturalHeight/image.naturalWidth);
          const ctx=canvas.getContext('2d');
          ctx.imageSmoothingQuality='high';
          ctx.drawImage(image,0,0,canvas.width,canvas.height);
          return canvas.toDataURL('image/webp',.79);
        },{url:'data:image/webp;base64,'+fs.readFileSync(path.join(__dirname,'../site',page.art)).toString('base64'),
          width:s==='code'?160:256});
        if(!contents.startsWith('data:image/webp;base64,'))throw Error('Missing WebP encoder');
        fs.writeFileSync(path.join(thumbs,page.key+'.webp'),Buffer.from(contents.split(',')[1],'base64'));
      }
      if(process.argv.includes('--thumbs-only'))continue;
      const scene=page.id?page.art:pages.find(p=>s&&p.id===icons[s]&&p.subject===s)?.art;
      const title=s?page.name:page.key==='home'?total+' 款免费小游戏':page.tagline;
      await view.evaluate(async ({scene,title,icon,theme,tag,caption})=>{
        const one=sel=>document.querySelector(sel);
        document.body.className=theme;
        one('#scene').src='../site'+scene;
        one('#icon').src='../site'+icon;
        one('b').textContent=tag;
        one('strong').textContent=title;
        one('small').textContent=caption;
        await Promise.all([...document.images].map(el=>el.decode()));
        await document.fonts.ready;
        for (const el of [one('strong'),one('small')]){
          el.style.fontSize='';
          const max=one('#ink').offsetWidth;
          let size=parseFloat(getComputedStyle(el).fontSize);
          while(size>22 && (el.scrollWidth>max || el.offsetWidth>max))el.style.fontSize=(--size)+'px';
          if(el.scrollWidth>max) throw Error('Text too wide for '+title);
        }
      },{scene:scene||'/welcome.webp',title,icon:subjects[s]?.art||'/math.webp',theme:page.id?s:s?'subject':'home',
        tag:page.id?subjects[s].name+'游戏':pages.filter(p=>s&&p.subject===s&&p.id).length+' 款小游戏',
        caption:page.skill||page.tagline});
      await view.screenshot({path:path.join(directory,page.key+'.jpg'),type:'jpeg',quality:88,animations:'disabled'});
    }
    console.log('Rendered '+jobs.filter(p=>p.id).length+' thumbnails');
    if(!process.argv.includes('--thumbs-only'))console.log('Rendered '+jobs.length+' covers at 1200 × 630');
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
