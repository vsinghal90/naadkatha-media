const {chromium}=require('playwright');const fs=require('fs');
const [,,out,fps,a,b]=process.argv;const F=+fps;
(async()=>{const br=await chromium.launch();const p=await br.newPage({viewport:{width:1920,height:1080}});
await p.goto('http://localhost:8767/index_en.html?rec=1&en=1&bi=1');await p.waitForTimeout(2500);fs.mkdirSync(out,{recursive:true});
for(let f=+a;f<+b;f++){await p.evaluate(t=>window.__frame(t),f/F);if(f/F>=193.75&&f/F<199.9){await p.waitForFunction(()=>{const i=document.querySelector('#world image');return !i||i.getBBox().width>0});await p.waitForTimeout(150)}await p.locator('#stage').screenshot({path:`${out}/f${String(f).padStart(5,'0')}.jpg`,type:'jpeg',quality:90})}
await br.close()})();
