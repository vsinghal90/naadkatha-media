// node rec.js <webdir> <outdir> <fps> <start> <end>  -> numbered jpgs
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
(async()=>{const [web,out,fps,s,e]=process.argv.slice(2);fs.mkdirSync(out,{recursive:true});const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.route('http://nk.local/**',r=>{const f=path.join(web,new URL(r.request().url()).pathname);r.fulfill({body:fs.readFileSync(f),contentType:f.endsWith('.html')?'text/html':f.endsWith('.js')?'application/javascript':'font/ttf'})});
await p.goto('http://nk.local/index.html');await p.waitForFunction(()=>window.R3,null,{timeout:20000}).catch(()=>console.error('NO R3'));await p.evaluate(()=>document.fonts.load('bold 80px Hind'));
for(let i=+s;i<+e;i++){const d=await p.evaluate(t=>{window.__frame(t);return document.getElementById('c').toDataURL('image/jpeg',0.92)},i/ +fps);fs.writeFileSync(path.join(out,String(i).padStart(5,'0')+'.jpg'),Buffer.from(d.split(',')[1],'base64'));}
await b.close();})();
