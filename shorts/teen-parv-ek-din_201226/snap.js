// node snap.js <webdir> <out.jpg-prefix> t1,t2,...
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
(async()=>{const [web,out,ts]=process.argv.slice(2);const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.route('http://nk.local/**',r=>{const f=path.join(web,new URL(r.request().url()).pathname);r.fulfill({body:fs.readFileSync(f),contentType:f.endsWith('.html')?'text/html':f.endsWith('.js')?'application/javascript':'font/ttf'})});
await p.goto('http://nk.local/index.html');await p.evaluate(async()=>{await document.fonts.load('bold 80px Hind');await document.fonts.load('bold 80px Yatra')});
for(const t of ts.split(',')){const d=await p.evaluate(t=>{window.__frame(+t);return document.getElementById('c').toDataURL('image/jpeg',0.85)},t);fs.writeFileSync(`${out}_${t}.jpg`,Buffer.from(d.split(',')[1],'base64'));}
await b.close();})();
