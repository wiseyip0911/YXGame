'use strict';
// Serve dist only on loopback while a deterministic suite is running.
const fs=require('node:fs/promises'),path=require('node:path'),http=require('node:http');
const run=require('node:util').promisify(require('node:child_process').execFile);
const root=path.join(__dirname,'..','dist');
const mime={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',css:'text/css; charset=utf-8',webp:'image/webp',mp3:'audio/mpeg'};
const server=http.createServer(async(req,res)=>{
  const pathname=new URL(req.url,'http://127.0.0.1/').pathname;
  const name=pathname==='/'?'index.html':pathname.slice(1);
  if(!/^(?:[\w-]+\.(?:html|css|js)|art\/[\w-]+\.webp|audio\/[\w-]+\.mp3)$/.test(name)){res.writeHead(404).end();return}
  try{
    const data=await fs.readFile(path.join(root,name));
    res.writeHead(200,{'Content-Type':mime[name.split('.').pop()],'Content-Length':data.length}).end(data);
  }catch{res.writeHead(404).end()}
});
server.listen(0,'127.0.0.1',async()=>{
  process.env.ENGLISH_URL='http://127.0.0.1:'+server.address().port+'/';
  try{
    for(const name of process.argv.slice(2)){
      if(!/^[a-z]+$/.test(name))throw Error(name);
      console.log('Testing',name);
      const {stdout}=await run(process.execPath,[path.join(__dirname,name+'.cjs')],{encoding:'utf8',windowsHide:true});
      console.log(stdout.slice(0,520));
    }
  }catch(e){console.error(e.stderr||e.stdout||e);process.exitCode=1}
  finally{server.close()}
});
