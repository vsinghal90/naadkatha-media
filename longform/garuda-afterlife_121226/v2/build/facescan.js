const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
await p.goto('http://localhost:8790/index_g.html?en=1&bi=1');await p.waitForTimeout(1500);
const step=+(process.argv[2]||0.25);const tot=await p.evaluate(()=>window.RANGE[1]);const hits=[];
for(let t=0;t<tot;t+=step){const r=await p.evaluate(t=>{window.__frame(t);const st=document.getElementById('stage').getBoundingClientRect();
 const sx=1920/st.width;const box=r=>({x:(r.left-st.left)*sx,y:(r.top-st.top)*sx,w:r.width*sx,h:r.height*sx});
 const capEl=document.querySelector('#cap .box');const cap=capEl&&getComputedStyle(document.getElementById('cap')).opacity>0.05?box(capEl.getBoundingClientRect()):null;
 const W2=document.getElementById('world2');const w2o=+(W2.style.opacity||0);
 const faces=[...document.querySelectorAll('rect.fc')].filter(e=>{const inW2=W2.contains(e);return inW2?w2o>.5:w2o<=.5}).map(e=>box(e.getBoundingClientRect())).filter(f=>f.w>8&&f.x<1920&&f.x+f.w>0&&f.y<1080&&f.y+f.h>0);
 const bodies=[...document.querySelectorAll('rect.bd')].filter(e=>{const inW2=W2.contains(e);return inW2?w2o>.5:w2o<=.5}).map(e=>box(e.getBoundingClientRect())).filter(f=>f.w>8&&f.x<1920&&f.x+f.w>0&&f.y<1080&&f.y+f.h>0);
 const texts=[...document.querySelectorAll('#stage svg text')].filter(e=>{const o=+getComputedStyle(e).opacity;let k=1,g=e;while(g&&g.closest){g=g.parentElement&&g.parentElement.closest('g[opacity]');if(g)k*=+g.getAttribute('opacity')}if(e.closest('#world2'))k*=w2o;return k>.3}).map(e=>box(e.getBoundingClientRect())).filter(b=>b.w>10);
 const ov=(a,b)=>{const x=Math.max(0,Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x)),y=Math.max(0,Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y));return x*y/(b.w*b.h)};
 const out=[];faces.forEach((f,i)=>{if(cap&&ov(cap,f)>.08)out.push(['CAP',Math.round(ov(cap,f)*100),Math.round(f.x),Math.round(f.y),Math.round(f.w)]);texts.forEach(tx=>{if(ov(tx,f)>.15)out.push(['TXT',Math.round(ov(tx,f)*100),Math.round(f.x),Math.round(f.y)])})});
 bodies.forEach(f=>{const vis={x:Math.max(0,f.x),y:Math.max(0,f.y),w:Math.min(1920,f.x+f.w)-Math.max(0,f.x),h:Math.min(1080,f.y+f.h)-Math.max(0,f.y)};if(cap&&vis.w>0&&vis.h>0&&ov(cap,vis)>.3)out.push(['BODY',Math.round(ov(cap,vis)*100)])});
 return {n:window.__n,out,cap:cap?Math.round(cap.y):null}},t);if(r.out.length)hits.push([+t.toFixed(2),r.n,r.out])}
require('fs').writeFileSync('/tmp/facescan.json',JSON.stringify(hits));
const byN={};hits.forEach(([t,n,o])=>{(byN[n]=byN[n]||[]).push([t,o.map(x=>x[0]+x[1]).join(',')])});
for(const n in byN)console.log('line',n,byN[n].length,'frames',byN[n][0][0],'-',byN[n].at(-1)[0],byN[n][0][1]);
console.log('TOTAL frames with faces under text:',hits.length);await b.close()})();
