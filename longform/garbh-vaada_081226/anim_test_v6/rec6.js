const {chromium}=require('playwright');const fs=require('fs');
const [,,out,fps,a,b]=process.argv;const F=+fps;
(async()=>{const br=await chromium.launch();const p=await br.newPage({viewport:{width:1920,height:1080}});
await p.goto('http://localhost:8767/index6.html?rec=1');await p.waitForTimeout(2500);fs.mkdirSync(out,{recursive:true});
for(let f=+a;f<+b;f++){await p.evaluate(t=>window.__frame(t),f/F);await p.locator('#stage').screenshot({path:`${out}/f${String(f).padStart(5,'0')}.jpg`,type:'jpeg',quality:90})}
await br.close()})();
