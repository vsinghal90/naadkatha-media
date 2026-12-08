document.querySelector('defs').insertAdjacentHTML('beforeend',RIGDEFS);
const TL=window.TL,LN=TL.lines,SH=SHOTS6;
const ST=SH.map(sh=>{const l=LN.find(x=>x.n==sh.n);const a=sh.a??0;return {s:l.start+(l.end-l.start)*a-(a==0?.35:0)}});
const T_END=LN.find(x=>x.n==47).end+.5;ST.forEach((s,i)=>s.e=i<ST.length-1?ST[i+1].s:T_END);
const W1=document.getElementById('world'),W2=document.getElementById('world2'),cap=document.getElementById('cap'),turb=document.getElementById('turb'),gturb=document.getElementById('gturb');
const XF=.4;
function draw(i,t){const st=ST[i];const p=cl((t-st.s)/(st.e-st.s));return SH[i].d(t,p,t)}
function frame(t){let i=0;ST.forEach((s,j)=>{if(t>=s.s)i=j});
 W1.innerHTML=draw(i,t);W2.innerHTML='';W2.style.opacity=0;
 if(i<ST.length-1&&t>ST[i].e-XF){W2.innerHTML=draw(i+1,t);W2.style.opacity=sm(ST[i].e-XF,ST[i].e,t)}
 const hud=document.getElementById('hud');hud.innerHTML='';[...W1.querySelectorAll('.hud'),...W2.querySelectorAll('.hud')].slice(0,1).forEach(n=>hud.appendChild(n));W1.querySelectorAll('.hud').forEach(n=>n.remove());W2.querySelectorAll('.hud').forEach(n=>n.remove());
 turb.setAttribute('seed',1+Math.floor(t*8)%4);gturb.setAttribute('seed',3+Math.floor(t*12)%6);
 const l=LN.find(x=>t>=x.start-.2&&t<=x.end+.4);cap.innerHTML=l?'<span>'+l.text+'</span>':'';cap.style.opacity=l?1:0;}
window.__frame=frame;window.__ready=true;window.RANGE=[ST[0].s,T_END];
