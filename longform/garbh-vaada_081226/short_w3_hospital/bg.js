const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+process.cwd()+'/index.html');await p.waitForFunction('window.__ready');await p.waitForTimeout(500);
await p.evaluate(()=>{window.__frame(0.3);document.getElementById('cap').style.display='none';document.getElementById('stage').style.filter='none'});await p.waitForTimeout(200);
await p.screenshot({path:'/home/user/hb/cover_bg.jpg',type:'jpeg',quality:92});await b.close()})();
