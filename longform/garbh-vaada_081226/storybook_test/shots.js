const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('http://localhost:8766/index.html?rec=1');await p.waitForTimeout(2500);
const T=[2,6,11,15,18.5,21.5,25,30,32.5,35,39,42];
for(const [i,t] of T.entries()){const s=Date.now();await p.evaluate(t=>window.__frame(t),t);await p.locator('#stage').screenshot({path:`/tmp/wv/sb/s_${String(i).padStart(2,'0')}.jpg`,type:'jpeg',quality:70});if(i==0)console.log('ms',Date.now()-s)}
console.log(await p.evaluate(()=>window.TOT));await b.close()})();
