const {chromium}=require('playwright');const fs=require('fs');
const [,,out,fps,a,b]=process.argv;const F=+fps;
(async()=>{const br=await chromium.launch();const p=await br.newPage({viewport:{width:1920,height:1080}});
await p.goto('http://localhost:8790/index_g.html?rec=1&en=1&bi=1');await p.waitForTimeout(2500);fs.mkdirSync(out,{recursive:true});
for(let f=+a;f<+b;f++){await p.evaluate(t=>window.__frame(t),f/F);await p.locator('#stage').screenshot({path:`${out}/f${String(f).padStart(5,'0')}.jpg`,type:'jpeg',quality:88})}
await br.close()})();
