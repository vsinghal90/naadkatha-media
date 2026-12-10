const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const [,,dir,out,fps,a,b,scale]=process.argv;const F=+fps,SC=+(scale||1);
(async()=>{const br=await chromium.launch();const p=await br.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:SC});
await p.route('http://nk.local/**',r=>{const f=path.join(dir,new URL(r.request().url()).pathname);r.fulfill({path:f})});
await p.goto('http://nk.local/index.html?rec=1');await p.waitForFunction(()=>window.__ready);await p.waitForTimeout(1500);fs.mkdirSync(out,{recursive:true});
for(let f=+a;f<+b;f++){await p.evaluate(t=>window.__frame(t),f/F);await p.locator('#stage').screenshot({path:`${out}/f${String(f).padStart(5,'0')}.jpg`,type:'jpeg',quality:88})}
await br.close()})();
