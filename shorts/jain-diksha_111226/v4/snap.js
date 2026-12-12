const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const [,,dir,out,...ts]=process.argv;
(async()=>{const br=await chromium.launch();const p=await br.newPage({viewport:{width:1080,height:1920}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()=='error')errs.push(m.text())});
await p.route('http://nk.local/**',r=>{const f=path.join(dir,new URL(r.request().url()).pathname);r.fulfill({path:f})});
await p.goto('http://nk.local/index.html?rec=1');await p.waitForFunction(()=>window.__ready,null,{timeout:10000}).catch(()=>{});await p.waitForTimeout(800);fs.mkdirSync(out,{recursive:true});
for(const t of ts){try{await p.evaluate(t=>window.__frame(t),+t)}catch(e){errs.push(t+': '+e.message)}await p.locator('#stage').screenshot({path:`${out}/t${(+t).toFixed(2).padStart(6,'0')}.jpg`,type:'jpeg',quality:80,scale:'css'})}
console.log(errs.slice(0,10).join('\n'));await br.close()})();
