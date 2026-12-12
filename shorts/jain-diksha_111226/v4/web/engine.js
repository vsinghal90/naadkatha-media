const TOT=window.TL2.total;const W=window.WARP;function inv(T){for(let i=1;i<W.length;i++)if(T<=W[i][1]){const a=W[i-1],b=W[i];return a[0]+(T-a[1])*(b[0]-a[0])/(b[1]-a[1])}return W[W.length-1][0]+(T-W[W.length-1][1])}
SHOTS.forEach((s,i)=>s.e=i<SHOTS.length-1?SHOTS[i+1].s:window.TL.total);
const W1=document.getElementById('world'),W2=document.getElementById('world2'),cap=document.getElementById('cap'),turb=document.getElementById('turb'),gturb=document.getElementById('gturb');
const XF=.4;let lastW=null;
function draw(i,t){const sh=SHOTS[i];const p=cl((t-sh.s)/(sh.e-sh.s)),q=sm(0,1,p);
 window.__px=sh.px?mix(sh.px[0],sh.px[1],q):mix(-24,24,q);window.__py=sh.py?mix(sh.py[0],sh.py[1],q):0;
 let s=sh.d(t,p);if(sh.fg=='leaves')s+=fgLeaves(t);if(sh.fg=='lamps')s+=fgLamps(t);const z=sh.cam?mix(sh.cam[0],sh.cam[1],q):1,f=sh.f||[540,960];
 s=`<g transform="translate(${f[0]},${f[1]}) scale(${z.toFixed(4)}) translate(${-f[0]},${-f[1]})">${s}</g>`+grade(sh.g);
 let w=null;for(let j=i;j>=0;j--)if(SHOTS[j].w!==undefined){w=SHOTS[j].w;break}
 if(w)s+=tag(w);return s}
function caption(t){for(const c of CAPS)if(t>=c[0]-.1&&t<=c[1]+.2)return c;return null}
function frame(T){window.__T=T;const t=inv(T);let i=0;SHOTS.forEach((s,j)=>{if(t>=s.s)i=j});
 W1.innerHTML=draw(i,t);W2.innerHTML='';W2.style.opacity=0;
 if(i<SHOTS.length-1&&SHOTS[i+1].x&&t>SHOTS[i].e-XF){W2.innerHTML=draw(i+1,t);W2.style.opacity=sm(SHOTS[i].e-XF,SHOTS[i].e,t)}
 const hud=document.getElementById('hud');hud.innerHTML='';const top=(+W2.style.opacity>.5?W2:W1);[...top.querySelectorAll('.hud')].forEach(n=>hud.appendChild(n));W1.querySelectorAll('.hud').forEach(n=>n.remove());W2.querySelectorAll('.hud').forEach(n=>n.remove());
 turb.setAttribute('seed',1+Math.floor(t*8)%4);gturb.setAttribute('seed',3+Math.floor(t*12)%6);
 const c=caption(t);cap.innerHTML=c?'<span>'+c[2]+'</span>':'';cap.style.opacity=c?1:0;cap.className=c&&c[3]?'rev':'';
 document.getElementById('stage').style.filter=`brightness(${(sm(-.05,.08,T)*(1-sm(TOT-.8,TOT,T))).toFixed(3)})`;}
window.__frame=frame;window.__ready=true;window.TOT=TOT;
if(!location.search.includes('rec')){const au=new Audio('mix.mp3');document.body.onclick=()=>au.play();(function loop(){frame(au.currentTime||0);requestAnimationFrame(loop)})()}
