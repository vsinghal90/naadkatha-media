const {chromium}=require('playwright');const http=require('http');const fs=require('fs');const path=require('path');
const [root,out,fps,start,end]=[process.argv[2],process.argv[3],+process.argv[4],+process.argv[5],+process.argv[6]];
const types={'.html':'text/html','.js':'text/javascript','.ttf':'font/ttf','.css':'text/css'};
const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(d)})});
srv.listen(0,async()=>{const port=srv.address().port;
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const p=await b.newPage({viewport:{width:1920,height:1080}});p.on('console',m=>console.log('PAGE',m.text()));p.on('pageerror',e=>console.log('ERR',e.message));
 await p.goto(`http://127.0.0.1:${port}/index.html?rec=1`);await p.waitForFunction('window.__ready');await p.evaluate('document.fonts.ready');
 fs.mkdirSync(out,{recursive:true});const st=Date.now();
 for(let f=start;f<end;f++){await p.evaluate(t=>window.__frame(t),f/fps);
  await p.locator('#stage').screenshot({path:`${out}/f${String(f).padStart(4,'0')}.jpg`,type:'jpeg',quality:92});}
 console.log('done',(Date.now()-st)/1000,'s');await b.close();srv.close();});
