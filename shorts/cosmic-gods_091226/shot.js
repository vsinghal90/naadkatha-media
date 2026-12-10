// node shot.js <webdir> <out.png> t1 t2 ... -> contact sheet frames
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
(async()=>{const [web,out,...ts]=process.argv.slice(2);const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.route('http://nk.local/**',r=>{const f=path.join(web,new URL(r.request().url()).pathname);r.fulfill({body:fs.readFileSync(f),contentType:f.endsWith('.html')?'text/html':f.endsWith('.js')?'application/javascript':'font/ttf'})});
await p.goto('http://nk.local/index.html');await p.waitForFunction(()=>window.R3,null,{timeout:20000}).catch(()=>console.error('NO R3'));await p.evaluate(()=>document.fonts.load('bold 80px Hind'));
for(const t of ts){await p.evaluate(t=>window.__frame(+t),t);const d=await p.evaluate(()=>document.getElementById('c').toDataURL('image/jpeg',0.8));fs.writeFileSync(`${out}_${t}.jpg`,Buffer.from(d.split(',')[1],'base64'));}
await b.close();})();
