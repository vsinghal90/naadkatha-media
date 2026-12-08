const {chromium}=require('playwright');const http=require('http');const fs=require('fs');const path=require('path');
const root=process.argv[2];const types={'.html':'text/html','.js':'text/javascript'};
const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(d)})});
srv.listen(0,async()=>{const port=srv.address().port;const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:1920,height:1080}});p.on('console',m=>console.log('PAGE',m.text()));p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto(`http://127.0.0.1:${port}/index.html?rec=1`);await p.waitForFunction('window.__ready',{timeout:30000});
for(const t of [1.5,3.2,5.0,7.5,9.5,11.0,13.0,15.0]){const s=Date.now();await p.evaluate(t=>window.__frame(t),t);await p.locator('#stage').screenshot({path:`/tmp/wv/gl/t_${t}.jpg`,type:'jpeg',quality:70});console.log(t,(Date.now()-s)+'ms')}
await b.close();srv.close()});
