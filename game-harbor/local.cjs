'use strict';
const fs=require('node:fs');
const path=require('node:path');
const http=require('node:http');
const child=require('node:child_process');
const host='127.0.0.1',port=Number(process.env.ISLAND_PORT||41738);
if(!Number.isInteger(port)||port<1||port>65535)throw Error('ISLAND_PORT must be between 1 and 65535.');
const data=process.env.ISLAND_QA_DATA||process.env.ISLAND_DATA||path.join(__dirname,'.local-data');
const python=process.env.ISLAND_PYTHON||(process.platform==='win32'?'python':'python3');
const api=child.spawn(python,['-B',path.join(__dirname,'server','service.py'),'--local',data],{
  stdio:['ignore','pipe','inherit'],windowsHide:true,env:{...process.env,ISLAND_PORT:String(port)}
});
api.once('error',()=>{console.error('找不到 Python 3，请安装 Python 或设置 ISLAND_PYTHON。');process.exit(1)});
api.once('exit',code=>process.exit(code??1));
process.on('exit',()=>api.kill());
process.on('SIGINT',()=>process.exit());
process.on('SIGTERM',()=>process.exit());
if(process.send)process.on('disconnect',()=>process.exit());
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.webp':'image/webp','.png':'image/png','.js':'text/javascript; charset=utf-8','.mp3':'audio/mpeg'};
Object.assign(mime,{'.jpg':'image/jpeg','.xml':'application/xml; charset=utf-8','.txt':'text/plain; charset=utf-8'});
const root=path.join(__dirname,'site');
let backend;
const server=http.createServer((req,res)=>{
  const pathname=(req.url||'').split('?')[0];
  const stop=code=>res.writeHead(code).end();
  if(/^\/api\/[a-z]+$/.test(pathname)){
    const forward=http.request({host,port:backend,path:pathname,headers:req.headers,method:req.method},reply=>{
      res.writeHead(reply.statusCode,reply.headers);reply.pipe(res);
    });
    forward.on('error',()=>stop(503));req.pipe(forward);return;
  }
  if(!['GET','HEAD'].includes(req.method))return stop(405);
  if(/\.(?:txt|xml)$/i.test(pathname)&&!['/robots.txt','/sitemap.xml'].includes(pathname))return stop(404);
  if(!/^\/(?:[a-z]+\/)?(?:[a-z]+\/)?(?:[\w-]+\.[a-z0-9]+)?$/i.test(pathname))return stop(404);
  const file=path.join(root,pathname.endsWith('/')?pathname+'index.html':pathname);
  if(!mime[path.extname(file)]||!fs.existsSync(file))return stop(404);
  res.writeHead(200,{'Content-Type':mime[path.extname(file)],'Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'});
  if(req.method==='HEAD')return res.end();
  fs.createReadStream(file).pipe(res);
});
server.on('error',err=>{console.error('本地服务启动失败',err.code);process.exit(1)});
require('node:readline').createInterface({input:api.stdout}).once('line',line=>{
  backend=Number(line);
  if(!Number.isInteger(backend)||backend<=0||backend>65535)throw Error('Invalid local API port');
  server.listen(port,host,()=>console.log('http://'+host+':'+port+'/'));
});
