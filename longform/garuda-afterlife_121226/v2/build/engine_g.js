document.querySelector('defs').insertAdjacentHTML('beforeend',RIGDEFS+glowDef());
const TL=window.TL,LN=TL.lines,TOT=TL.total;
const key=sh=>{const l=LN.find(x=>x.n==sh.n);return l.start+(l.end-l.start)*(sh.a||0)};
const SH=[...SHOTS].sort((a,b)=>key(a)-key(b));
const ST=SH.map((sh,i)=>{const l=LN.find(x=>x.n==sh.n);const a=sh.a??0;return {s:i==0?0:l.start+(l.end-l.start)*a-(a==0?.35:0)}});
ST.forEach((s,i)=>s.e=i<ST.length-1?ST[i+1].s:TOT);
const W1=document.getElementById('world'),W2=document.getElementById('world2'),cap=document.getElementById('cap'),turb=document.getElementById('turb'),gturb=document.getElementById('gturb');
const XF=.4;
function draw(i,t){const st=ST[i],sh=SH[i];const p=cl((t-st.s)/(st.e-st.s));window.__n=sh.n;window.__womb=0;window.__mood=null;
 let s=sh.d(t,p,t);s=`<g transform="${camFor(sh,p,st.e-st.s,t)}">${s}</g>`;
 if(/title\(/.test(sh.d.toString())){const b=(1-sm(0,.18,p))*7;if(b>.2)s=`<g style="filter:blur(${b.toFixed(1)}px)">${s}</g>`}
 if(window.__womb){const w=pwomb(t,{x:Math.sin(t*.3)*40,y:Math.cos(t*.23)*25,z:1},window.__mood);s+=w.front+grade(window.__mood)}
 else s+=grade((sh.n>=9&&sh.n<=37)?'dark':'gold');
 return s}
function frame(t){W1.setAttribute('filter','url(#ink)');let i=0;ST.forEach((s,j)=>{if(t>=s.s)i=j});
 W1.innerHTML=draw(i,t);W2.innerHTML='';W2.style.opacity=0;
 if(i<ST.length-1&&t>ST[i].e-XF){W2.innerHTML=draw(i+1,t);const e=ST[i].e;
  // text in either shot: no cross-dissolve (words would sit on faces); fade out, then fade in
  if(W1.innerHTML.includes('<text')||W2.innerHTML.includes('<text')){W1.innerHTML=`<g opacity="${(1-sm(e-XF,e-XF/2,t)).toFixed(3)}">${W1.innerHTML}</g>`;W2.style.opacity=sm(e-XF/2,e,t)}
  else W2.style.opacity=sm(e-XF,e,t)}
 const hud=document.getElementById('hud');hud.innerHTML='';[...W1.querySelectorAll('.hud'),...W2.querySelectorAll('.hud')].slice(0,1).forEach(n=>hud.appendChild(n));W1.querySelectorAll('.hud').forEach(n=>n.remove());W2.querySelectorAll('.hud').forEach(n=>n.remove());
 turb.setAttribute('seed',1+Math.floor(t*8)%4);gturb.setAttribute('seed',3+Math.floor(t*12)%6);
 const l=LN.find(x=>t>=x.start-.2&&t<=x.end+.4);cap.innerHTML=l?'<span>'+l.text+'</span>':'';cap.style.opacity=l?1:0;
 document.getElementById('stage').style.filter=`brightness(${sm(0,.4,t)*(1-sm(TOT-1.2,TOT,t))})`;}
window.__frame=t=>{frame(t);const st=document.getElementById("stage");enLabels(st);biCap(t);clearCap(st);pillTitles(st);if(NOCAP)cap.style.opacity=0};window.__ready=true;window.RANGE=[0,TOT];
