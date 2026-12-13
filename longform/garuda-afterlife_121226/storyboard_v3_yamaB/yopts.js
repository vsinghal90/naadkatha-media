const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/user/gwork/yopts.html');await p.waitForTimeout(800);
const lab=(s,x)=>`'<text x="${x}" y="1044" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="50" fill="#E6FAFF">${s}</text>'`;
const code="hall(1)+yama(220,560,.95,1,{smile:1})+yamaB(680,540,.95,1)+yamaC(1270,560,.9,1)+yamaD(1690,560,.95,1)+"+[['A  अभी वाला',220],['B  लाइब्रेरी जैसा',690],['C  कठोर न्यायाधीश',1230],['D  सौम्य धर्मराज',1700]].map(([s,x])=>`'<rect x=\"${x-215}\" y=\"990\" width=\"430\" height=\"74\" rx=\"16\" fill=\"#02090C\" opacity=\".85\"/>'+`+lab(s,x)).join('+');
await p.evaluate(c=>window.show(c),code);await p.screenshot({path:'/tmp/yopts.jpg',type:'jpeg',quality:85});
console.log(errs.join('\n'));await b.close()})();
