SHOTS.sort((a,b)=>at(a.n,a.a||0)-at(b.n,b.a||0));
const TOT=T.total;
const ST=SHOTS.map((sh,i)=>({s:i==0?0:at(sh.n,sh.a||0)-(sh.a?0:.3)}));ST.forEach((s,i)=>s.e=i<ST.length-1?ST[i+1].s:TOT);
const W1=document.getElementById('world'),W2=document.getElementById('world2'),cap=document.getElementById('cap'),turb=document.getElementById('turb'),gturb=document.getElementById('gturb');
const XF=.35;
function draw(i,t){const st=ST[i],sh=SHOTS[i];const p=cl((t-st.s)/(st.e-st.s));let s=sh.d(t,p);
 const z=sh.cam?mix(sh.cam[0],sh.cam[1],sm(0,1,p)):1,f=sh.f||[540,960];
 return `<g transform="translate(${f[0]},${f[1]}) scale(${z.toFixed(4)}) translate(${-f[0]},${-f[1]})">${s}</g>`}
function caption(t){for(const c of CAPS){const l=LINE(c[0]);const a=l.start+(l.end-l.start)*c[1]-.1,b=l.start+(l.end-l.start)*c[2]+.25;if(t>=a&&t<=b)return c}return null}
function frame(t){let i=0;ST.forEach((s,j)=>{if(t>=s.s)i=j});
 W1.innerHTML=draw(i,t);W2.innerHTML='';W2.style.opacity=0;
 if(i<ST.length-1&&t>ST[i].e-XF){W2.innerHTML=draw(i+1,t);W2.style.opacity=sm(ST[i].e-XF,ST[i].e,t)}
 const hud=document.getElementById('hud');hud.innerHTML='';const hs=[...(W2.style.opacity>.5?W2:W1).querySelectorAll('.hud')];hs.forEach(n=>hud.appendChild(n));W1.querySelectorAll('.hud').forEach(n=>n.remove());W2.querySelectorAll('.hud').forEach(n=>n.remove());
 turb.setAttribute('seed',1+Math.floor(t*8)%4);gturb.setAttribute('seed',3+Math.floor(t*12)%6);
 const c=caption(t);cap.innerHTML=c?'<span>'+c[3]+'</span>':'';cap.style.opacity=c?1:0;cap.className=c&&c[4]?'gold':'';
 document.getElementById('stage').style.filter=`brightness(${(sm(-.01,.04,t)*(1-sm(TOT-.8,TOT,t))).toFixed(3)})`;}
window.__frame=frame;window.__ready=true;window.TOT=TOT;
if(!location.search.includes('rec')){const au=new Audio('mix.mp3');let t0=null;document.body.onclick=()=>{au.play();t0=performance.now()-au.currentTime*1000};(function loop(){frame(au.currentTime||0);requestAnimationFrame(loop)})()}
