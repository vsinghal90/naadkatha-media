document.querySelector('defs').insertAdjacentHTML('beforeend',RIGDEFS);
const TL=window.TL,LN=TL.lines,TOT=TL.total;
const key=sh=>{const l=LN.find(x=>x.n==sh.n);return sh.ph!=null?l.ph[sh.ph][1]:l.start+(l.end-l.start)*(sh.a||0)};
const SH=[...SHOTS].sort((a,b)=>key(a)-key(b));
const ST=SH.map((sh,i)=>{const first=sh.ph?0:(sh.a||0)==0;return {s:i==0?0:key(sh)-(sh.cut?.04:(first?.3:.12))}});
ST.forEach((s,i)=>s.e=i<ST.length-1?ST[i+1].s:TOT);
const W1=document.getElementById('world'),W2=document.getElementById('world2'),cap=document.getElementById('cap'),turb=document.getElementById('turb'),gturb=document.getElementById('gturb');
const XF=.3;
function draw(i,t){const st=ST[i],sh=SH[i];const p=cl((t-st.s)/(st.e-st.s));window.__n=sh.n;window.__womb=0;window.__mood=null;
 if(sh.bl){const k=Math.min(144,Math.max(1,Math.round(p*143)+1));return `<image href="bl/b${String(k).padStart(4,'0')}.jpg" width="1920" height="1080" preserveAspectRatio="none"/>${tunnelBaby(p*6)}<rect width="1920" height="1080" fill="#fff" opacity="${sm(.85,1,p).toFixed(2)}"/>`}
 let s=sh.d(t,p,t);const z=sh.cam?mix(sh.cam[0],sh.cam[1],sm(0,1,p)):1,f=sh.f||[960,540];
 if(sh.cam)s=`<g transform="translate(${f[0]},${f[1]}) scale(${z}) translate(${-f[0]},${-f[1]})">${s}</g>`;
 if(window.__womb){const w=pwomb(t,{x:Math.sin(t*.3)*40,y:Math.cos(t*.23)*25,z:1},window.__mood);s+=w.front+grade(window.__mood)}
 else s+=grade(sh.n>=15&&sh.n<=17?'dark':'gold');
 return s}
// phrase captions: the current phrase of the spoken line (split at "..." and sentence marks), timed by characters
function phraseAt(t){const L2=LN.find(x=>t>=x.start-.15&&t<=x.end+.3);if(L2&&L2.ph){let q=L2.ph[0][0];for(const [w,a] of L2.ph)if(t>=a-.05)q=w;return q}const l=LN.find(x=>t>=x.start-.15&&t<=x.end+.3);if(!l)return '';const parts=l.text.split(/\.\.\.\s*|(?<=[।?])\s+/).map(s=>s.trim()).filter(Boolean);
 const tot=parts.reduce((a,b)=>a+b.length,0);let acc=0;const u=cl((t-l.start)/(l.end-l.start))*tot;for(const p of parts){acc+=p.length;if(u<=acc)return p}return parts[parts.length-1]}
function frame(t){W1.setAttribute('filter','url(#ink)');let i=0;ST.forEach((s,j)=>{if(t>=s.s)i=j});
 W1.innerHTML=draw(i,t);W2.innerHTML='';W2.style.opacity=0;
 if(i<ST.length-1&&!SH[i+1].cut&&t>ST[i].e-XF){W2.innerHTML=draw(i+1,t);W2.style.opacity=sm(ST[i].e-XF,ST[i].e,t)}
 const hud=document.getElementById('hud');hud.innerHTML='';W1.querySelectorAll('.hud').forEach(n=>n.remove());W2.querySelectorAll('.hud').forEach(n=>n.remove());
 turb.setAttribute('seed',1+Math.floor(t*8)%4);gturb.setAttribute('seed',3+Math.floor(t*12)%6);
 const ph=phraseAt(t);cap.innerHTML=ph?'<span>'+ph+'</span>':'';cap.style.opacity=ph?1:0;
 document.getElementById('stage').style.filter=`brightness(${(.55+.45*sm(0,.25,t))*(1-sm(TOT-1.0,TOT,t)*.6)})`;}
window.__frame=t=>{frame(t)};window.__ready=true;window.RANGE=[0,TOT];
