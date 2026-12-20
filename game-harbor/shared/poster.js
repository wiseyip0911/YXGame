// Draw a portable invitation entirely on this device. The preview and the
// QR destination come from the public catalog, never a screenshot or a save.
import qrcode from './vendor/qrcode.js';
import captions from './captions.js';

function rows(ctx, text, width) {
  const lines=[];
  let row='';
  for (const part of text.match(/[a-z0-9]+(?:['’]+[a-z]+)?|./ig) || []) {
    if(row && ctx.measureText(row+part).width>width && !'。！、？，”'.includes(part)){
      lines.push(row.trim()); row='';
    }
    row+=part;
  }
  if(row)lines.push(row.trim());
  return lines;
}
export default async function poster({cover,qr,path,game}){
  const image = new Image();
  image.src=cover;
  await image.decode();
  const canvas=document.createElement('canvas');
  canvas.width=1200; canvas.height=1060;
  const ctx=canvas.getContext('2d');
  ctx.fillStyle='#fff9e8';ctx.fillRect(0,0,1200,1060);
  ctx.drawImage(image,0,0,1200,630);
  ctx.fillStyle='#ffd05b';ctx.fillRect(0,630,1200,9);
  const font='"PingFang SC","Microsoft YaHei","Noto Sans SC",sans-serif';
  ctx.fillStyle='#ae530d';ctx.font='bold 37px '+font;
  ctx.fillText(game?'★  热身一题':'★  研象科学园',56,724);
  ctx.fillStyle='#004e67';
  const challenge = game ? captions[path] : path==='/' || path==='/games/' ?
    '捞鱼、拼词、找宝箱，和小象一起出海吧！' : captions[path]+'，来试试吧！';
  let size=50, lines;
  do{
    ctx.font='bold '+size+'px '+font;
    lines=rows(ctx,challenge,678);
    if (lines.length<=3)break;
    size-=2;
  }while(size>=30);
  lines.forEach((line,i)=>ctx.fillText(line,55,802+i*(size+13),695));
  ctx.fillStyle='#087771';ctx.font='bold 36px '+font;
  ctx.fillText('手机扫码就能玩  ·  免费无广告',56,1002);
  const code=qrcode(0,'M');
  code.addData(qr);code.make();
  const n=code.getModuleCount(), scale=Math.floor(380/(n+8));
  const x=Math.round(971-n*scale/2),y=Math.round(846-n*scale/2);
  ctx.fillStyle='white';ctx.fillRect(780,655,382,382);
  ctx.fillStyle='#00263d';
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){
    if(code.isDark(i,j))ctx.fillRect(x+j*scale,y+i*scale,scale,scale);
  }
  return canvas.toDataURL('image/jpeg',.94);
}
