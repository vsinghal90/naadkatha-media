document.querySelector('defs').insertAdjacentHTML('beforeend',RIGDEFS);
const TL=window.TL,LN=TL.lines,TOT=TL.total;
const key=sh=>{const l=LN.find(x=>x.n==sh.n);return l.start+(l.end-l.start)*(sh.a||0)};
const SH=[...SHOTS.filter(s=>s.n<37||s.n>47),...SHOTS6].sort((a,b)=>key(a)-key(b));
const ST=SH.map((sh,i)=>{const l=LN.find(x=>x.n==sh.n);const a=sh.a??0;return {s:i==0?0:l.start+(l.end-l.start)*a-(a==0?.35:0)}});
const T_END=TOT;ST.forEach((s,i)=>s.e=i<ST.length-1?ST[i+1].s:T_END);
const W1=document.getElementById('world'),W2=document.getElementById('world2'),cap=document.getElementById('cap'),turb=document.getElementById('turb'),gturb=document.getElementById('gturb');
const XF=.4;
function draw(i,t){const st=ST[i],sh=SH[i];const p=cl((t-st.s)/(st.e-st.s));window.__n=sh.n;window.__womb=0;window.__mood=null;
 let s=sh.d(t,p,t);const z=sh.cam?mix(sh.cam[0],sh.cam[1],sm(0,1,p)):1,f=sh.f||[960,540];
 if(sh.cam)s=`<g transform="translate(${f[0]},${f[1]}) scale(${z}) translate(${-f[0]},${-f[1]})">${s}</g>`;
 if(window.__womb){const w=pwomb(t,{x:Math.sin(t*.3)*40,y:Math.cos(t*.23)*25,z:1},window.__mood);s+=w.front+grade(window.__mood)}
 else if(sh.cam)s+=grade(sh.n>=59&&sh.n<=68?'dark':'gold');
 return s}
const BL0=193.8,BLN=144;
function frame(t){if(t>=BL0&&t<BL0+BLN/24){const k=Math.min(BLN,Math.max(1,Math.round((t-BL0)*24)+1));W2.innerHTML='';W1.innerHTML=`<image href="bl/b${String(k).padStart(4,'0')}.jpg" width="1920" height="1080" preserveAspectRatio="none"/>${tunnelBaby(t-BL0)}<rect width="1920" height="1080" fill="#3a1f2f" opacity="${(1-cl((t-BL0)/.25)).toFixed(2)}"/>`;W1.removeAttribute('filter');const hud=document.getElementById('hud');hud.innerHTML=t>196.46?chip(GP):'';hud.querySelectorAll('.hud').forEach(n=>n.classList.remove('hud'));const l=LN.find(x=>t>=x.start-.2&&t<=x.end+.4);cap.innerHTML=l?'<span>'+l.text+'</span>':'';cap.style.opacity=l?1:0;return}
 W1.setAttribute('filter','url(#ink)');let i=0;ST.forEach((s,j)=>{if(t>=s.s)i=j});
 W1.innerHTML=draw(i,t);W2.innerHTML='';W2.style.opacity=0;
 if(i<ST.length-1&&t>ST[i].e-XF){W2.innerHTML=draw(i+1,t);W2.style.opacity=sm(ST[i].e-XF,ST[i].e,t)}
 const hud=document.getElementById('hud');hud.innerHTML='';[...W1.querySelectorAll('.hud'),...W2.querySelectorAll('.hud')].slice(0,1).forEach(n=>hud.appendChild(n));W1.querySelectorAll('.hud').forEach(n=>n.remove());W2.querySelectorAll('.hud').forEach(n=>n.remove());
 turb.setAttribute('seed',1+Math.floor(t*8)%4);gturb.setAttribute('seed',3+Math.floor(t*12)%6);
 const l=LN.find(x=>t>=x.start-.2&&t<=x.end+.4);cap.innerHTML=l?'<span>'+l.text+'</span>':'';cap.style.opacity=l?1:0;
 document.getElementById('stage').style.filter=`brightness(${sm(0,.4,t)*(1-sm(TOT-1.2,TOT,t))})`;}
window.__frame=t=>{frame(t);const st=document.getElementById("stage");enLabels(st);biCap(t);clearCap(st);pillTitles(st);if(NOCAP)cap.style.opacity=0};window.__ready=true;window.RANGE=[ST[0].s,T_END];
