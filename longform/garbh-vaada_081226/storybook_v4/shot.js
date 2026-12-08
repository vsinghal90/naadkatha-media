const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>{if(m.type()=='error')console.log('CERR',m.text())});
await p.goto('http://localhost:8767/index.html?rec=1');await p.waitForTimeout(2000);
const st=await p.evaluate(()=>shotTimes.map((s,i)=>[i,SHOTS[i].n,+(s.s+(s.e-s.s)*.6).toFixed(2)]));
require('fs').mkdirSync('/tmp/wv/sbf/sh',{recursive:true});
for(const [i,n,t] of st){await p.evaluate(t=>window.__frame(t),t);await p.locator('#stage').screenshot({path:`/tmp/wv/sbf/sh/s_${String(i).padStart(2,'0')}_n${n}.jpg`,type:'jpeg',quality:60,scale:'css'})}
console.log(st.length);await b.close()})();
