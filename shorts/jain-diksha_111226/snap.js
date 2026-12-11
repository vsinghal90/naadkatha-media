const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
(async()=>{const [web,out,...ts]=process.argv.slice(2);fs.mkdirSync(out,{recursive:true});const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>console.error('PAGEERR',e.message));
await p.route('http://nk.local/**',r=>{const f=path.join(web,new URL(r.request().url()).pathname);r.fulfill({body:fs.readFileSync(f),contentType:f.endsWith('.html')?'text/html':f.endsWith('.js')?'application/javascript':'font/ttf'})});
await p.goto('http://nk.local/index.html');await p.evaluate(()=>document.fonts.load('bold 80px Hind'));
for(const t of ts){const d=await p.evaluate(t=>{try{window.__frame(t)}catch(e){return 'ERR '+e.message};return document.getElementById('c').toDataURL('image/jpeg',0.85)},+t);if(d.startsWith('ERR')){console.log(t,d);continue;}fs.writeFileSync(path.join(out,'t'+String(t).padStart(6,'0')+'.jpg'),Buffer.from(d.split(',')[1],'base64'));}
await b.close();})();
