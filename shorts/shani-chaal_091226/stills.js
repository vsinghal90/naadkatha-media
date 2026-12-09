const {chromium}=require('playwright');const path=require('path');const dir=process.argv[2];const ts=process.argv[3].split(',').map(Number);
(async()=>{const br=await chromium.launch();const p=await br.newPage({viewport:{width:1080,height:1920}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()=='error')errs.push(m.text())});
await p.route('http://nk.local/**',r=>{const f=path.join(dir,new URL(r.request().url()).pathname);r.fulfill({path:f}).catch(()=>r.abort())});
await p.goto('http://nk.local/index.html?rec=1');await p.waitForTimeout(1500);
for(const t of ts){await p.evaluate(t=>window.__frame(t),t);await p.locator('#stage').screenshot({path:`/home/user/sm/build/chk/t${t}.jpg`,type:'jpeg',quality:70})}
console.log(errs.join('\n'));await br.close()})();
