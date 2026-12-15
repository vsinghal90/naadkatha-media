const {chromium}=require('playwright');const [a,b,fps,dir]=[+process.argv[2],+process.argv[3],+process.argv[4],process.argv[5]];
(async()=>{const br=await chromium.launch();const p=await br.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:0.6667});
await p.goto('file://'+process.cwd()+'/index.html');await p.waitForFunction('window.__ready');await p.waitForTimeout(800);
for(let f=a;f<b;f++){await p.evaluate(t=>window.__frame(t),f/fps);await p.screenshot({path:`${dir}/f${String(f).padStart(5,'0')}.jpg`,type:'jpeg',quality:82});}
await br.close()})();
