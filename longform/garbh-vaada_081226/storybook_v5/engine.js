const TL=window.TL,LN=TL.lines,TOT=TL.total;
const shotTimes=SHOTS.map((sh,i)=>{const l=LN.find(x=>x.n==sh.n);const a=sh.a??0,b=sh.b??1;const s=l.start+(l.end-l.start)*a-(a==0?.35:0);return {s:i==0?0:s}});
shotTimes.forEach((st,i)=>{st.e=i<shotTimes.length-1?shotTimes[i+1].s:TOT});
const world=document.getElementById('world'),cap=document.getElementById('cap'),turb=document.getElementById('turb'),gturb=document.getElementById('gturb');
const BL0=189.6,BLN=144;
function frame(t){if(t>=BL0&&t<BL0+BLN/24){const k=Math.min(BLN,Math.max(1,Math.round((t-BL0)*24)+1));world.setAttribute('transform','');world.removeAttribute('filter');const fin=cl((t-BL0)/.25);world.innerHTML=`<image href="bl/b${String(k).padStart(4,'0')}.jpg" width="1920" height="1080" preserveAspectRatio="none"/><rect width="1920" height="1080" fill="#3a1f2f" opacity="${(1-fin).toFixed(2)}"/>`+(t>192.35?chip(GP):'');const hud=document.getElementById('hud');hud.innerHTML='';world.querySelectorAll('.hud').forEach(n=>hud.appendChild(n));const l=LN.find(x=>t>=x.start-.2&&t<=x.end+.4);cap.innerHTML=l?'<span>'+l.text+'</span>':'';cap.style.opacity=l?1:0;document.getElementById('stage').style.filter='';return}let i=0;shotTimes.forEach((st,j)=>{if(t>=st.s)i=j});const st=shotTimes[i],sh=SHOTS[i];const p=cl((t-st.s)/(st.e-st.s));
 const z=mix(sh.cam[0],sh.cam[1],sm(0,1,p)),f=sh.f||[960,540];
 world.setAttribute('transform',`translate(${f[0]},${f[1]}) scale(${z}) translate(${-f[0]},${-f[1]})`);
 world.innerHTML=sh.d(t,p);const hud=document.getElementById('hud');hud.innerHTML='';world.querySelectorAll('.hud').forEach(n=>hud.appendChild(n));
 turb.setAttribute('seed',1+Math.floor(t*8)%4);gturb.setAttribute('seed',3+Math.floor(t*12)%6);
 world.setAttribute('filter','url(#ink)');
 const l=LN.find(x=>t>=x.start-.2&&t<=x.end+.4);cap.innerHTML=l?'<span>'+l.text+'</span>':'';cap.style.opacity=l?1:0;
 document.getElementById('stage').style.filter=`brightness(${sm(0,.4,t)*(1-sm(TOT-1.2,TOT,t))})`;}
window.__frame=frame;window.__ready=true;window.TOT=TOT;window.NSHOTS=SHOTS.length;
if(!location.search.includes('rec')){const au=document.getElementById('au');(function loop(){frame(au.currentTime||0);requestAnimationFrame(loop)})()}
