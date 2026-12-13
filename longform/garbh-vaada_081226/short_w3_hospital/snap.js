const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()=='error')errs.push(m.text())});
await p.goto('file://'+process.cwd()+'/index.html');await p.waitForFunction('window.__ready',{timeout:15000}).catch(()=>{});
for(const t of process.argv.slice(2)){await p.evaluate(t=>window.__frame(+t),t);await p.waitForTimeout(120);await p.screenshot({path:`snap3/s_${t}.jpg`,type:'jpeg',quality:70});}
console.log(errs.slice(0,5).join('\n'));await b.close()})();
