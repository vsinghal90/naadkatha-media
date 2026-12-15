const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()=='error'||m.text().startsWith('NO EN'))errs.push(m.text())});
await p.goto('http://localhost:8790/index_g.html?en=1&bi=1');await p.waitForTimeout(1500);
const ts=process.argv.slice(2).map(Number);for(const t of ts){await p.evaluate(t=>window.__frame(t),t);await p.locator('#stage').screenshot({path:`/tmp/gt_${t}.jpg`,type:'jpeg',quality:70})}
console.log([...new Set(errs)].join('\n'));await b.close()})();
