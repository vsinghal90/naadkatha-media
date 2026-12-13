const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+process.cwd()+'/'+(process.argv[2]||'index916.html')+'?en=0');await p.waitForFunction('window.__ready');
for(const t of process.argv.slice(3)){await p.evaluate(t=>window.__frame(+t),t);await p.waitForTimeout(150);await p.screenshot({path:`s_${t}.jpg`,type:'jpeg',quality:70});}
await b.close()})();
