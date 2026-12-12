// Jain diksha Short v4: storybook cast drawn in code (womb/Shani engine learnings). Vertical 1080x1920.
// Palette: night teal base, sky teal #2EC8D0, ice #E6FAFF, kumkum #FF6A3D. No gold, no violet.
const INK='#0a1c22',TEAL='#2EC8D0',ICE='#E6FAFF',KUM='#FF6A3D',KUM2='#c8452a',NT1='#06262B',NT2='#0B3A40';
const SKIN='#d9996a',SKIN2='#b8784c',SKINL='#f0bf92';
const cl=x=>Math.max(0,Math.min(1,x)),mix=(a,b,k)=>a+(b-a)*k,sm=(a,b,t)=>{const x=cl((t-a)/(b-a));return x*x*(3-2*x)};
const S=(w)=>`stroke="${INK}" stroke-width="${w||6}" stroke-linejoin="round" stroke-linecap="round"`;
const R=(s)=>{let x=Math.sin(s*12.9898)*43758.5453;return x-Math.floor(x)};
const f1=v=>(+v).toFixed(1);
const D2R=Math.PI/180;
// ---------- voice envelope (30 fps) only while this speaker talks ----------
function talk(t,who){const L=window.TL2;t=window.__T??t;for(const l of L.lines)if(l.who==who&&t>=l.start&&t<=l.end){const k=Math.floor(t*30);return Math.min(1,(L.env[k]||0)*1.3)}return 0}
// ---------- parallax camera: shot sets window.__px/__py, layer depth 0 (far) .. 1.5 (near) ----------
window.__px=0;window.__py=0;
const lay=(z,s)=>`<g transform="translate(${f1(window.__px*z)},${f1(window.__py*z)})">${s}</g>`;
// ---------- light ----------
function glow(x,y,r,g,op){return `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="url(#${g||'glowI'})" opacity="${op??1}"/>`}
function rays(x,y,t,o={}){const n=o.n||7,len=o.len||1700,sp=o.spread||60,op=o.op??.5,g=o.k?'rayk':'rayg',a0=o.a??90;let s=`<g opacity="${op}" style="mix-blend-mode:screen">`;
 for(let i=0;i<n;i++){const a=(a0-sp/2+sp*i/(n-1)+Math.sin(t*.4+i*1.7)*2)*D2R,w=(18+R(i*3)*40)*(o.w||1),fl=.55+.45*Math.sin(t*.9+i*2.3);
  const ex=x+Math.cos(a)*len,ey=y+Math.sin(a)*len,nx=-Math.sin(a)*w,ny=Math.cos(a)*w;
  s+=`<path d="M${f1(x)} ${f1(y)} L${f1(ex+nx*4)} ${f1(ey+ny*4)} L${f1(ex-nx*4)} ${f1(ey-ny*4)}Z" fill="url(#${g})" opacity="${fl.toFixed(2)}" transform="rotate(0)"/>`}
 return s+'</g>'}
function grade(m){const G={night:['#04303a',.18],dawn:['#ff8a5a',.22],warm:['#ff6a3d',.16],cool:['#2EC8D0',.18],storm:['#021a20',.45],ice:['#E6FAFF',.12]}[m];if(!G)return '';
 return `<rect width="1080" height="1920" fill="${G[0]}" opacity="${G[1]}" style="mix-blend-mode:soft-light"/>`}
function bokeh(t,n,seed,col,op){let s='';for(let i=0;i<n;i++){const x=(R(i*5+seed)*1200-60+Math.sin(t*.3+i)*40),y=(R(i*9+seed)*2000-40-t*12*(.5+R(i)))%2000;const yy=y<-40?y+2000:y,r=20+R(i*2+seed)*50;
 s+=`<circle cx="${f1(x)}" cy="${f1(yy)}" r="${f1(r)}" fill="${col||ICE}" opacity="${(op||.12)*(.5+.5*Math.sin(t+i))}" filter="url(#blur8)"/>`}return s}
function fgLeaves(t,col){let s='';const P=[[-60,180,260],[1140,260,300],[-80,1820,320],[1160,1760,280]];P.forEach(([x,y,r],i)=>{const sw=Math.sin(t*.9+i)*12;s+=`<g filter="url(#blur8)" opacity=".9"><ellipse cx="${x+sw}" cy="${y}" rx="${r}" ry="${r*.7}" fill="${col||'#0d3a2a'}"/>`+[0,1,2,3,4].map(j=>`<circle cx="${f1(x+sw+(R(i*9+j)-.5)*r*1.4)}" cy="${f1(y+(R(j*5+i)-.5)*r)}" r="${f1(12+R(j)*10)}" fill="${KUM}"/>`).join('')+'</g>'});return lay(1.6,s)}
function fgLamps(t){let s='';[[80,1700],[1000,1650],[180,300],[930,240]].forEach(([x,y],i)=>{s+=glow(x,y,150,'glowK',.35+.15*Math.sin(t*2+i))});return lay(1.5,`<g filter="url(#blur20)">${s}</g>`)}
// ---------- skies ----------
function sky(t,o={}){const top=o.top||'#031a20',bot=o.bot||NT2,id='sk'+(o.id||Math.floor(R(top.length+bot.charCodeAt(2))*1e6));
 let s=`<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="${o.mid??.6}" stop-color="${o.midc||bot}"/><stop offset="1" stop-color="${bot}"/></linearGradient></defs><rect x="-300" y="-300" width="1680" height="2520" fill="url(#${id})"/>`;
 if(o.stars!==false)s+=stars(t,o.n||140,o.seed||1,o.sop??1);return s}
function stars(t,n,seed,op){let s='';for(let i=0;i<n;i++){const z=.3+R(i*7+seed)*.7,x=R(i+seed)*1180-50,y=R(i*3.1+seed)*1300;
 const tw=.55+.45*Math.sin(t*(1.5+R(i)*3)+i),r=.8+z*2.2;s+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${ICE}" opacity="${(tw*z*op).toFixed(2)}"/>`;
 if(z>.94)s+=`<path d="M${f1(x-r*4)} ${f1(y)} H${f1(x+r*4)} M${f1(x)} ${f1(y-r*4)} V${f1(y+r*4)}" stroke="${ICE}" stroke-width="1.5" opacity="${(tw*.6*op).toFixed(2)}"/>`}return s}
function cloud(x,y,sc,col,op){col=col||'#bfe9ee';return `<g transform="translate(${f1(x)},${f1(y)}) scale(${sc})" opacity="${op??1}"><path d="M-260 40 Q-280 -30 -200 -50 Q-190 -130 -100 -120 Q-60 -190 30 -160 Q110 -210 170 -130 Q260 -140 270 -50 Q330 -20 300 40 Z" fill="${col}" ${S(6)}/><path d="M-200 10 Q-120 -30 -40 0 Q60 -40 160 0" fill="none" stroke="#ffffff" stroke-width="10" opacity=".5" stroke-linecap="round"/></g>`}
function moon(x,y,r,ph,op){// ph 0..1 phase
 const k=Math.cos(ph*2*Math.PI);return `<g opacity="${op??1}">${glow(x,y,r*2.4,'glowI',.35)}<circle cx="${x}" cy="${y}" r="${r}" fill="#11343a"/><path d="M${x} ${y-r} A${r} ${r} 0 0 ${ph<.5?1:0} ${x} ${y+r} A${f1(Math.abs(k)*r)} ${r} 0 0 ${(ph<.5)==(k>0)?0:1} ${x} ${y-r}Z" fill="${ICE}"/></g>`}
function hills(t,y,col,amp,seed){let d=`M-300 ${y}`;for(let x=-300;x<=1380;x+=60)d+=` L${x} ${f1(y-amp*(.5+.5*Math.sin(x*.006+seed))-amp*.3*Math.sin(x*.017+seed*2))}`;return `<path d="${d} L1380 2300 L-300 2300Z" fill="${col}" ${S(5)}/>`}
// ---------- small parts ----------
function mouth(x,y,w,open){const h=2+open*w*.6;return `<ellipse cx="${f1(x)}" cy="${f1(y+h*.3)}" rx="${f1(w*(.55-open*.12))}" ry="${f1(h)}" fill="#6a2420" ${S(3)}/>`+(open>.25?`<ellipse cx="${f1(x)}" cy="${f1(y+h*.8)}" rx="${f1(w*.24)}" ry="${f1(h*.22)}" fill="#d0605a"/>`:'')}
function crownJ(x,y,w,op,col){col=col||KUM;return `<g opacity="${op??1}"><path d="M${x-w} ${y} L${x-w*.9} ${y-w*.8} L${x-w*.5} ${y-w*.5} L${x-w*.2} ${y-w*1.25} L${x} ${y-w*.7} L${x+w*.2} ${y-w*1.25} L${x+w*.5} ${y-w*.5} L${x+w*.9} ${y-w*.8} L${x+w} ${y} Z" fill="${col}" ${S(5)}/><circle cx="${x}" cy="${y-w*.3}" r="${w*.17}" fill="${ICE}" ${S(3)}/><path d="M${x-w} ${y} H${x+w}" stroke="${ICE}" stroke-width="${w*.12}"/><circle cx="${x-w*.2}" cy="${y-w*1.25}" r="${w*.08}" fill="${ICE}"/><circle cx="${x+w*.2}" cy="${y-w*1.25}" r="${w*.08}" fill="${ICE}"/></g>`}
// IK: two bones from shoulder S to hand H; s = bend side (+1/-1)
function ik(Sx,Sy,Hx,Hy,l1,l2,s){const dx=Hx-Sx,dy=Hy-Sy,d=Math.min(Math.hypot(dx,dy),l1+l2-1),a=Math.atan2(dy,dx),c=Math.acos(Math.max(-1,Math.min(1,(l1*l1+d*d-l2*l2)/(2*l1*d))));const b=a+s*c;
 const Ex=Sx+Math.cos(b)*l1,Ey=Sy+Math.sin(b)*l1;const k=Math.hypot(dx,dy)>l1+l2-1?(l1+l2-1)/Math.hypot(dx,dy):1;return [Ex,Ey,Sx+dx*k,Sy+dy*k]}
function arm(Sx,Sy,Hx,Hy,s,col,w,o={}){const [Ex,Ey,hx,hy]=ik(Sx,Sy,Hx,Hy,o.l1||125,o.l2||120,s);const d=`M${f1(Sx)} ${f1(Sy)} Q${f1(Ex)} ${f1(Ey)} ${f1(hx)} ${f1(hy)}`;const d2=`M${f1(Sx)} ${f1(Sy)} L${f1(Ex)} ${f1(Ey)} L${f1(hx)} ${f1(hy)}`;
 let s2=`<path d="${d2}" fill="none" stroke="${INK}" stroke-width="${w+11}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d2}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
 if(false)s2+=`<circle cx="${f1(mix(Sx,Ex,.45))}" cy="${f1(mix(Sy,Ey,.45))}" r="${w*.62}" fill="none" stroke="${o.band}" stroke-width="7"/>`;
 if(o.sleeve)s2+=`<path d="M${f1(Sx)} ${f1(Sy)} L${f1(mix(Sx,Ex,.9))} ${f1(mix(Sy,Ey,.9))}" stroke="${INK}" stroke-width="${w+22}" stroke-linecap="round"/><path d="M${f1(Sx)} ${f1(Sy)} L${f1(mix(Sx,Ex,.9))} ${f1(mix(Sy,Ey,.9))}" stroke="${o.sleeve}" stroke-width="${w+11}" stroke-linecap="round"/>`;
 return {svg:s2,hx,hy,Ex,Ey}}
// small palm: open (o) shows 4 finger bumps, fist (f) round, flat palm facing viewer (abhaya)
function palm(x,y,r,col,kind,ang){ang=ang||0;if(kind=='fist')return `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${col}" ${S(4)}/><path d="M${f1(x-r*.5)} ${f1(y-r*.2)} h${r}" stroke="${INK}" stroke-width="2.5" opacity=".6"/>`;
 if(kind=='abhaya')return `<g transform="translate(${f1(x)},${f1(y)}) rotate(${ang})"><path d="M${-r*.8} ${r*.6} L${-r*.85} ${-r*.9} Q${-r*.7} ${-r*1.5} ${-r*.45} ${-r*1.05} L${-r*.35} ${-r*1.7} Q${-r*.15} ${-r*2.05} ${r*.05} ${-r*1.7} L${r*.15} ${-r*1.8} Q${r*.35} ${-r*2.1} ${r*.5} ${-r*1.7} L${r*.6} ${-r*1.45} Q${r*.85} ${-r*1.6} ${r*.95} ${-r*1.25} L${r*.9} ${r*.2} Q${r*1.4} ${-r*.3} ${r*1.45} ${0} Q${r} ${r*.9} ${r*.2} ${r*1.1} Z" fill="${col}" ${S(4)}/></g>`;
 return `<g transform="translate(${f1(x)},${f1(y)}) rotate(${ang})"><ellipse cx="0" cy="0" rx="${r}" ry="${r*.8}" fill="${col}" ${S(4)}/>${[-.55,-.18,.18,.55].map(k=>`<ellipse cx="${f1(r*1.05)}" cy="${f1(k*r*1.1)}" rx="${r*.42}" ry="${r*.2}" fill="${col}" ${S(3)}/>`).join('')}</g>`}
// ---------- the main figure (front), origin at hip centre ----------
// P: crown 0..1, orn 0..3 (ornaments left), hair 0..1, cloth 'royal'|'white'|'none-glow', pose {R:[x,y],L:[x,y],rk,lk}, talk, eyes 'open'|'calm'|'closed', look, seated, glowSkin
function person(x,y,sc,t,P={}){const br=Math.sin(t*1.7)*2.5,sk=P.skin||SKIN,sk2=P.skin2||SKIN2,cl1=P.c1||KUM,cl2=P.c2||KUM2,white=P.cloth=='white';
 let s=`<g transform="translate(${f1(x)},${f1(y)}) scale(${sc*(P.flip?-1:1)},${sc})">`;
 if(P.aura)s+=glow(0,-330,260,'halo',P.aura)+glow(0,-200,380,'glowT',.45*P.aura);
 if(!P.noSep)s+=glow(0,-260,360,P.warm?'glowK':'glowI',P.sepOp??.22);
 // legs / lower cloth
 if(P.seated){const lc=white?ICE:cl1;s+=`<path d="M-250 60 Q-270 -10 -150 -40 L0 -20 L150 -40 Q270 -10 250 60 Q200 100 0 96 Q-200 100 -250 60Z" fill="${lc}" ${S(7)}/><path d="M-235 55 Q-120 10 40 40 M235 55 Q120 10 -40 40" fill="none" stroke="${INK}" stroke-width="5" opacity=".55"/><ellipse cx="-60" cy="30" rx="46" ry="18" fill="${sk}" transform="rotate(-12 -60 30)" ${S(4)}/><ellipse cx="60" cy="30" rx="46" ry="18" fill="${sk}" transform="rotate(12 60 30)" ${S(4)}/><ellipse cx="-60" cy="30" rx="26" ry="8" fill="#e8a888" transform="rotate(-12 -60 30)"/><ellipse cx="60" cy="30" rx="26" ry="8" fill="#e8a888" transform="rotate(12 60 30)"/>`}
 else{const st=P.walk?Math.sin(t*5.2):0;s+=`<path d="M-95 -20 L-120 ${300} Q0 ${318} 120 300 L95 -20Z" fill="${white?ICE:cl1}" ${S(7)}/><path d="M-30 0 L-10 300 M40 0 L30 300" stroke="${white?'#bcd9dd':cl2}" stroke-width="10" opacity=".7"/>`;
  s+=`<ellipse cx="${f1(-48+st*10)}" cy="${f1(318-Math.max(0,st)*8)}" rx="36" ry="15" fill="${sk}" ${S(4)}/><ellipse cx="${f1(48-st*10)}" cy="${f1(318-Math.max(0,-st)*8)}" rx="36" ry="15" fill="${sk}" ${S(4)}/>`;
  if(!white)s+=`<path d="M-100 -10 Q0 30 100 -10" stroke="${ICE}" stroke-width="12" fill="none"/>`}
 // torso
 const ty=-12+br*.4;
 s+=`<path d="M-108 ${-238+br} Q-128 -120 -86 ${ty} L86 ${ty} Q128 -120 108 ${-238+br} Q0 ${-266+br} -108 ${-238+br}Z" fill="${white?ICE:sk}" ${S(7)}/><path d="M-108 ${-238+br} Q-128 -120 -86 ${ty} L86 ${ty} Q128 -120 108 ${-238+br}Z" fill="url(#rimR)"/>`;
 if(P.fem)s+=`<path d="M-108 ${-238+br} Q-128 -120 -86 ${ty} L86 ${ty} Q128 -120 108 ${-238+br} Q0 ${-266+br} -108 ${-238+br}Z" fill="${P.top||TEAL}" ${S(7)}/><path d="M-104 ${-232+br} Q-20 -130 70 ${ty} L100 ${ty-30} Q20 -140 -70 ${-245+br}Z" fill="${cl1}" ${S(5)}/>`;
 else if(!white&&!P.bare){// sash
  s+=`<path d="M-104 ${-232+br} Q-20 -130 70 ${ty} L100 ${ty-30} Q20 -140 -70 ${-245+br}Z" fill="${TEAL}" ${S(5)}/>`}
 if(P.oneCloth){// single white cloth over the left shoulder (Shvetambara telling)
  const k=P.oneCloth;s+=`<g transform="translate(${f1((1-k)*-60)},${f1((1-k)*240)}) rotate(${f1((1-k)*-25)})" opacity="${f1(Math.min(1,k*1.5))}"><path d="M-112 ${-240+br} Q-30 -150 40 ${ty} L-10 ${ty+30} Q-120 -60 -126 ${-200+br}Z" fill="${ICE}" ${S(5)}/></g>`}
 if(white)s+=`<path d="M-104 ${-232+br} Q-10 -140 80 ${ty}" stroke="#bcd9dd" stroke-width="8" fill="none"/>`;
 // necklace (orn>=1)
 const orn=P.orn??0;
 if(orn>=1)s+=`<path d="M-70 ${-240+br} Q0 ${-150+br} 70 ${-240+br}" stroke="${KUM}" stroke-width="12" fill="none"/><path d="M-70 ${-240+br} Q0 ${-150+br} 70 ${-240+br}" stroke="${ICE}" stroke-width="4" fill="none" stroke-dasharray="3 12"/><circle cx="0" cy="${-168+br}" r="13" fill="${TEAL}" ${S(3)}/>`;
 // arms
 const pose=P.pose||{R:[132,30],L:[-132,30],rs:1,ls:-1},Rh=pose.R||[132,30],Lh=pose.L||[-132,30];
 const shY=-228+br,armCol=white&&P.sleeves?ICE:sk;
 const aR=arm(100,shY,Rh[0],Rh[1]+br,pose.rs??-1,sk,34,{band:orn>=2?KUM:null,sleeve:P.sleeves?ICE:null}),aL=arm(-100,shY,Lh[0],Lh[1]+br,pose.ls??1,sk,34,{band:orn>=2?KUM:null,sleeve:P.sleeves?ICE:null});
 const front=[],back=[];(pose.rf?front:back).push(aR);(pose.lf?front:back).push(aL);
 const hands=(a,k,side)=>{const kind=pose[side+'k']||'open';if(kind=='fold'||kind=='none')return '';return palm(a.hx,a.hy,21,sk,kind,kind=='abhaya'?(pose[side+'a']||0):Math.atan2(a.hy-a.Ey,a.hx-a.Ex)/D2R)};
 // neck + head
 const hy=-338+br,look=(P.look||0)*6;
 let head=`<rect x="-24" y="${hy+50}" width="48" height="52" fill="${white&&!P.bareNeck?sk:sk}" ${S(5)}/>`;
 if(P.back){// seen from behind: no face, hair or bare head
  head+=`<ellipse cx="0" cy="${hy}" rx="66" ry="76" fill="${sk}" ${S(7)}/>`;
  const hr=P.hair??1;if(hr>0)head+=`<path d="M-66 ${hy+6} Q-70 ${hy-78} 0 ${hy-80} Q70 ${hy-78} 66 ${hy+6} Q${f1(30*hr)} ${hy+70*hr} 0 ${hy+76*hr} Q${f1(-30*hr)} ${hy+70*hr} -66 ${hy+6}Z" fill="#1a1414" ${S(5)} opacity="${f1(Math.min(1,hr*1.4))}"/>`;
  if(P.hood)head+=`<path d="M-78 ${hy+20} Q-84 ${hy-96} 0 ${hy-98} Q84 ${hy-96} 78 ${hy+20} L104 ${hy+110} L-104 ${hy+110}Z" fill="${ICE}" ${S(6)}/><path d="M-40 ${hy-60} Q0 ${hy-74} 40 ${hy-60}" stroke="#bcd9dd" stroke-width="6" fill="none"/>`;
  if(P.long)head+=`<path d="M-50 ${hy+40} Q0 ${hy+190} 50 ${hy+40}" fill="#1a1414" ${S(4)}/>`;
  head+=`<ellipse cx="-66" cy="${hy+8}" rx="10" ry="18" fill="${sk2}" ${S(3)}/><ellipse cx="66" cy="${hy+8}" rx="10" ry="18" fill="${sk2}" ${S(3)}/>`;
 }else{
  head+=`<ellipse cx="-64" cy="${hy+6}" rx="12" ry="20" fill="${sk2}" ${S(3)}/><ellipse cx="64" cy="${hy+6}" rx="12" ry="20" fill="${sk2}" ${S(3)}/>`;
  if(orn>=3)head+=`<circle cx="-66" cy="${hy+34}" r="11" fill="${KUM}" ${S(3)}/><circle cx="66" cy="${hy+34}" r="11" fill="${KUM}" ${S(3)}/>`;
  head+=`<ellipse cx="0" cy="${hy}" rx="64" ry="76" fill="${sk}" ${S(7)}/><ellipse cx="22" cy="${hy-26}" rx="22" ry="30" fill="${SKINL}" opacity=".45"/><path d="M40 ${hy-60} Q70 ${hy} 40 ${hy+60}" stroke="#ffe6cc" stroke-width="7" fill="none" opacity=".55" stroke-linecap="round"/>`;
  // hair: full = dark crown of hair + top knot; fades with P.hair
  const hr=P.hair??1;
  if(hr>0)head+=`<g opacity="${f1(Math.min(1,hr*1.3))}"><path d="M-66 ${hy-6} Q-72 ${hy-86} 0 ${hy-88} Q72 ${hy-86} 66 ${hy-6} Q50 ${hy-52} 0 ${hy-54} Q-50 ${hy-52} -66 ${hy-6}Z" fill="#1a1414" ${S(5)}/>${hr>.5?`<ellipse cx="0" cy="${hy-96}" rx="${f1(34*hr)}" ry="${f1(26*hr)}" fill="#1a1414" ${S(5)}/>`:''}</g>`;
  else head+=`<path d="M-50 ${hy-50} Q0 ${hy-80} 50 ${hy-50}" stroke="#fff" stroke-width="6" opacity=".25" fill="none"/>`;
  // eyes: big almond (Jain painting feel), blink
  const bl=((t*.31+(P.seed||0))%1)<.045,e=P.eyes||'open';
  [-26,26].forEach(ex=>{if(e=='closed'||bl)head+=`<path d="M${ex-15} ${hy-4} Q${ex} ${hy+6} ${ex+15} ${hy-4}" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
   else if(e=='calm')head+=`<path d="M${ex-17} ${hy-6} Q${ex} ${hy-12} ${ex+17} ${hy-6} Q${ex} ${hy+6} ${ex-17} ${hy-6}Z" fill="#fff" ${S(3)}/><circle cx="${ex+look}" cy="${hy-2}" r="5" fill="${INK}"/><path d="M${ex-17} ${hy-6} Q${ex} ${hy-12} ${ex+17} ${hy-6}" stroke="${INK}" stroke-width="5" fill="none"/>`;
   else head+=`<path d="M${ex-18} ${hy-6} Q${ex} ${hy-20} ${ex+20} ${hy-4} Q${ex} ${hy+8} ${ex-18} ${hy-6}Z" fill="#fff" ${S(3)}/><circle cx="${ex+look}" cy="${hy-5}" r="6.5" fill="${INK}"/>`});
  head+=`<path d="M-44 ${hy-28} Q-26 ${hy-36} -10 ${hy-28} M10 ${hy-28} Q26 ${hy-36} 44 ${hy-28}" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  head+=`<path d="M0 ${hy-8} Q-8 ${hy+18} 2 ${hy+22}" stroke="${sk2}" stroke-width="4" fill="none"/>`;
  if(P.fem)head+=`<circle cx="0" cy="${hy-40}" r="6" fill="${KUM}"/><path d="M52 ${hy+10} Q86 ${hy+90} 70 ${hy+230}" stroke="#1a1414" stroke-width="26" fill="none" stroke-linecap="round"/><path d="M52 ${hy+10} Q86 ${hy+90} 70 ${hy+230}" stroke="#3a2a2a" stroke-width="8" fill="none" stroke-dasharray="10 12"/>`;
  if(P.tilak)head+=`<path d="M0 ${hy-46} v14" stroke="${KUM}" stroke-width="7" stroke-linecap="round"/>`;
  head+=mouth(0,hy+40,20,P.talk||0);
  if(P.smile&&!(P.talk>.05))head+=`<path d="M-14 ${hy+38} Q0 ${hy+48} 14 ${hy+38}" stroke="${INK}" stroke-width="3" fill="none"/>`;
  if(P.crown)head+=crownJ(0,hy-62,56,P.crown);
 }
 s+=back.map(a=>a.svg).join('')+head;
 // folded palms (namaste) in front of chest
 if(pose.rk=='fold'){s+=back.map(a=>'').join('');s+=`<path d="M-18 ${-130+br} Q-24 ${-190+br} 0 ${-206+br} Q24 ${-190+br} 18 ${-130+br}Z" fill="${sk}" ${S(5)}/><path d="M0 ${-200+br} V${-134+br}" stroke="${INK}" stroke-width="3"/>`}
 s+=front.map(a=>a.svg).join('');
 s+=hands(aR,0,'r')+hands(aL,0,'l');
 if(P.dhyana){s+=`<ellipse cx="0" cy="${-6+br*.4}" rx="58" ry="22" fill="${sk}" ${S(4)}/><ellipse cx="0" cy="${-14+br*.4}" rx="42" ry="14" fill="${sk}" ${S(4)}/>`}
 return s+'</g>'}
// pose helpers (hand targets, hip-origin units)
const POSE={rest:{R:[132,30],L:[-132,30],rs:1,ls:-1},fold:{R:[14,-150],L:[-14,-150],rk:'fold',lk:'fold',rs:1,ls:-1},
 give:{R:[250,-150],L:[-120,-20],rk:'open',rf:1},giveBoth:{R:[230,-120],L:[-230,-120],rf:1,lf:1},
 out:{R:[240,-200],L:[-240,-200],rf:1,lf:1},
 raise:{R:[172,-205],L:[-132,30],rk:'abhaya',rs:1,ls:-1,rf:1},
 dhyana:{R:[26,-6],L:[-26,-6],rk:'none',lk:'none',rs:-1,ls:1},
 head:(k)=>({R:[mix(132,12,k),mix(30,-452,k)],L:[-132,30],rk:'fist',rs:1,ls:-1,rf:1}),
 crown:(k)=>({R:[mix(118,70,k),mix(-20,-420,k)],L:[mix(-118,-70,k),mix(-20,-420,k)],rs:1,ls:-1,rf:1,lf:1})};
// ---------- seen-from-behind / faceless people (today) ----------
function devotee(x,y,sc,t,P={}){// small faceless crowd figure, front or back, simple
 const c=P.c||[TEAL,KUM,'#e7b55a','#7fd7c7','#d86a8a'][Math.floor(R(P.seed||1)*5)],br=Math.sin(t*2+(P.seed||0))*3,arm=P.arm||0;
 return `<g transform="translate(${f1(x)},${f1(y)}) scale(${sc})"><path d="M-50 0 Q-60 -120 -40 -170 Q0 -190 40 -170 Q60 -120 50 0Z" fill="${c}" ${S(5)}/>${arm?`<path d="M30 -150 L${f1(60+arm*20)} ${f1(-230-arm*40+br)}" stroke="${INK}" stroke-width="22" stroke-linecap="round"/><path d="M30 -150 L${f1(60+arm*20)} ${f1(-230-arm*40+br)}" stroke="${SKIN}" stroke-width="13" stroke-linecap="round"/><circle cx="${f1(60+arm*20)}" cy="${f1(-232-arm*40+br)}" r="11" fill="${SKIN}" ${S(3)}/>`:''}<circle cx="0" cy="-212" r="36" fill="${SKIN}" ${S(5)}/><path d="M-36 -214 Q-30 -254 0 -254 Q30 -254 36 -214 Q20 -236 0 -236 Q-20 -236 -36 -214Z" fill="#1a1414"/></g>`}
// broom (rajoharan) and Digambara signs
function broom(x,y,sc,ang){let s=`<g transform="translate(${f1(x)},${f1(y)}) rotate(${ang||0}) scale(${sc})"><path d="M0 0 L0 -150" stroke="${INK}" stroke-width="18" stroke-linecap="round"/><path d="M0 0 L0 -150" stroke="#f2ead6" stroke-width="10" stroke-linecap="round"/><path d="M-34 -150 Q-50 -260 -20 -300 Q0 -320 20 -300 Q50 -260 34 -150Z" fill="#f7f1e4" ${S(5)}/>`;
 for(let i=0;i<7;i++)s+=`<path d="M${-24+i*8} -160 Q${-30+i*10} -230 ${-16+i*5} -292" stroke="#d9cfba" stroke-width="3" fill="none"/>`;return s+`<rect x="-14" y="-160" width="28" height="18" rx="5" fill="${KUM}" ${S(3)}/></g>`}
function picchi(x,y,sc,ang){let s=`<g transform="translate(${f1(x)},${f1(y)}) rotate(${ang||0}) scale(${sc})"><path d="M0 60 L0 -120" stroke="${INK}" stroke-width="14" stroke-linecap="round"/><path d="M0 60 L0 -120" stroke="#c49a5a" stroke-width="7" stroke-linecap="round"/>`;
 for(let i=0;i<11;i++){const a=(-150+i*12)*D2R,L=150+R(i)*30,ex=Math.cos(a)*L,ey=-110+Math.sin(a)*L;s+=`<path d="M0 -110 Q${f1(ex*.5)} ${f1(-110+(ey+110)*.5-10)} ${f1(ex)} ${f1(ey)}" stroke="#1f6a5a" stroke-width="7" fill="none"/><ellipse cx="${f1(ex)}" cy="${f1(ey)}" rx="20" ry="14" fill="#1f8a7a" ${S(3)}/><ellipse cx="${f1(ex)}" cy="${f1(ey)}" rx="10" ry="7" fill="#2b4fae"/><circle cx="${f1(ex)}" cy="${f1(ey)}" r="4" fill="#e9c56a"/>`}
 return s+'</g>'}
function kamandalu(x,y,sc){return `<g transform="translate(${f1(x)},${f1(y)}) scale(${sc})"><path d="M-60 0 Q-80 -70 -40 -100 L-30 -130 L30 -130 L40 -100 Q80 -70 60 0Z" fill="#8a5a34" ${S(6)}/><path d="M50 -80 Q110 -110 120 -150" stroke="${INK}" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M50 -80 Q110 -110 120 -150" stroke="#8a5a34" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-30 -130 Q0 -190 30 -130" fill="none" stroke="${INK}" stroke-width="7"/><path d="M-45 -60 Q0 -40 45 -60" stroke="#c78a54" stroke-width="7" fill="none"/></g>`}
function foot(x,y,sc,ang,op){return `<g transform="translate(${f1(x)},${f1(y)}) rotate(${ang||0}) scale(${sc})" opacity="${op??1}"><ellipse cx="0" cy="0" rx="22" ry="38" fill="${ICE}" opacity=".85"/>${[-16,-6,4,13,20].map((k,i)=>`<circle cx="${k}" cy="${-44+Math.abs(k-2)*.5}" r="${[8,6.5,6,5,4][i]}" fill="${ICE}" opacity=".85"/>`).join('')}</g>`}
function footprints(t,x0,y0,x1,y1,n,prog,sc){let s='';for(let i=0;i<n;i++){const k=i/(n-1);if(k>prog)break;const x=mix(x0,x1,k)+(i%2?22:-22),y=mix(y0,y1,k);const a=Math.atan2(y1-y0,x1-x0)/D2R+90;s+=foot(x,y,sc*(mix(1,.5,k)),a,.9*cl((prog-k)*6+.2))}return s}
// ---------- places ----------
function doorway(t,o={}){// a home's door at night, warm lamp inside, nameplate
 const open=o.open??1,dx=o.x??540,dy=o.y??1100;let s='';
 s+=`<rect x="-300" y="-300" width="1680" height="2520" fill="#08262c"/>`+stars(t,90,3,.7);
 s+=`<path d="M${dx-420} ${dy+420} L${dx-420} ${dy-520} L${dx+420} ${dy-520} L${dx+420} ${dy+420}Z" fill="#14424a" ${S(8)}/>`;
 for(let i=0;i<5;i++)s+=`<path d="M${dx-420} ${dy-420+i*190} H${dx+420}" stroke="#0e353c" stroke-width="5"/>`;
 // door frame and light
 s+=`<path d="M${dx-170} ${dy+380} L${dx-170} ${dy-260} Q${dx} ${dy-400} ${dx+170} ${dy-260} L${dx+170} ${dy+380}Z" fill="#ffb07a" ${S(9)}/>`+glow(dx,dy,420,'glowK',.55*open);
 s+=`<path d="M${dx-170} ${dy+380} L${dx-170} ${dy-260} Q${dx} ${dy-400} ${dx+170} ${dy-260} L${dx+170} ${dy+380}" fill="none" stroke="${KUM}" stroke-width="18"/>`;
 // door leaves
 const w=170*(1-open*.75);s+=`<path d="M${dx-170} ${dy+380} L${dx-170} ${dy-260} L${f1(dx-170+w)} ${dy-290} L${f1(dx-170+w)} ${dy+380}Z" fill="#5a2e22" ${S(6)}/><path d="M${dx+170} ${dy+380} L${dx+170} ${dy-260} L${f1(dx+170-w)} ${dy-290} L${f1(dx+170-w)} ${dy+380}Z" fill="#5a2e22" ${S(6)}/>`;
 // steps
 s+=`<rect x="${dx-260}" y="${dy+380}" width="520" height="50" fill="#3a6a70" ${S(6)}/><rect x="${dx-330}" y="${dy+430}" width="660" height="60" fill="#2c5a60" ${S(6)}/><rect x="-300" y="${dy+490}" width="1680" height="900" fill="#0a2a30"/>`;
 // toran
 for(let i=0;i<9;i++){const xx=dx-200+i*50;s+=`<path d="M${xx} ${dy-300} q10 50 0 70 q-10 -20 0 -70" fill="${i%2?KUM:'#3fae6a'}" ${S(3)}/>`}
 // lamp on the side
 s+=`<g transform="translate(${dx+290},${dy+40})"><path d="M-30 0 Q0 26 30 0Z" fill="#a8582e" ${S(4)}/>${glow(0,-30,90,'glowK',.9)}<path d="M0 -10 Q-12 -32 0 -56 Q12 -32 0 -10Z" fill="#ffd9a0"/></g>`;
 if(o.plate!==false)s+=nameplate(dx+300,dy-200,1,t,o);
 return s}
function nameplate(x,y,sc,t,o={}){const fame=o.fame||0,dust=o.dust||0,blank=o.blank||0;let s=`<g transform="translate(${x},${y}) scale(${sc})">`;
 if(fame)s+=glow(0,0,260,'glowK',fame*.8)+rays(0,0,t,{n:9,spread:340,a:270,len:900,op:fame*.35,k:1});
 s+=`<rect x="-120" y="-60" width="240" height="120" rx="14" fill="#f3e6cf" ${S(7)}/><rect x="-104" y="-44" width="208" height="88" rx="8" fill="none" stroke="${KUM}" stroke-width="5"/>`;
 // the "name": abstract script strokes so no real name is shown
 const op=1-blank;if(op>0){for(let i=0;i<4;i++){const xx=-80+i*42,k=cl(dust*1.6-i*.12);const gl=[`M${xx} -6 q14 -6 20 6 q-4 22 -18 14`,`M${xx+4} -18 v34 M${xx+4} 2 q14 -4 16 12`,`M${xx} 0 q10 18 24 0 q-6 -10 -14 -4`,`M${xx+10} -18 v34 M${xx} 0 h22`][i];
   s+=`<g opacity="${f1(op*(1-k))}" transform="translate(${f1(k*60*(i%2?1:-1))},${f1(-k*120)})"><path d="M${xx-6} -20 h44" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="${gl}" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round"/></g>`;
   if(k>0&&k<1)for(let j=0;j<6;j++)s+=`<circle cx="${f1(xx+R(i*9+j)*40+k*80*(R(j)-.3))}" cy="${f1(-k*200*R(j*3+i)-10)}" r="${f1(3+R(j)*4)}" fill="${KUM}" opacity="${f1(1-k)}"/>`}}
 return s+'</g>'}
function palace(t,o={}){// night palace with arches, kumkum lamps
 let s=sky(t,{top:o.top||'#05222a',bot:o.bot||'#1f5a5e',n:120,seed:5});
 s+=lay(.15,moon(820,330,52,.5,.9));
 const SAND='#e9cfa6',SAND2='#c9a578';const chh=(cx,cy,w)=>`<path d="M${cx-w} ${cy} L${cx-w} ${cy-w*1.1} M${cx+w} ${cy} L${cx+w} ${cy-w*1.1} M${cx} ${cy} L${cx} ${cy-w*1.1}" stroke="${INK}" stroke-width="7"/><path d="M${cx-w*1.25} ${cy-w*1.1} Q${cx} ${cy-w*1.9} ${cx+w*1.25} ${cy-w*1.1}Z" fill="${TEAL}" ${S(5)}/><path d="M${cx} ${cy-w*1.62} v-${w*.4}" stroke="${INK}" stroke-width="5"/><rect x="${cx-w*1.3}" y="${cy-4}" width="${w*2.6}" height="14" fill="${SAND2}" ${S(4)}/>`;
 const jh=(cx,cy,w,lit)=>`<path d="M${cx-w} ${cy} L${cx-w} ${cy-w*1.3} Q${cx} ${cy-w*2} ${cx+w} ${cy-w*1.3} L${cx+w} ${cy}Z" fill="${lit?'#ffb07a':'#2a5a5e'}" ${S(5)}/><rect x="${cx-w*1.25}" y="${cy}" width="${w*2.5}" height="${w*.35}" fill="${SAND2}" ${S(4)}/>`;
 s+=lay(.3,`<g transform="translate(540,${o.y||1250})">`+`<rect x="-520" y="-420" width="1040" height="440" fill="${SAND}" ${S(8)}/><rect x="-380" y="-680" width="760" height="270" fill="${SAND}" ${S(8)}/><rect x="-200" y="-860" width="400" height="190" fill="${SAND}" ${S(8)}/>`+
  `<path d="M-520 -420 H520 M-380 -680 H380 M-200 -860 H200" stroke="${KUM}" stroke-width="12"/>`+
  [-420,-280,-140,0,140,280,420].map((ax,i)=>jh(ax,-90,42,i%2)+(i%2?glow(ax,-150,110,'glowK',.55+.2*Math.sin(t*2+i)):'')).join('')+[-270,-90,90,270].map((ax,i)=>jh(ax,-470,36,i%2==0)).join('')+[-90,90].map(ax=>jh(ax,-700,30,1)).join('')+
  chh(-470,-420,40)+chh(470,-420,40)+chh(-330,-680,36)+chh(330,-680,36)+chh(-160,-860,32)+chh(160,-860,32)+chh(0,-860,46)+
  `<path d="M0 -950 v-70" stroke="${INK}" stroke-width="6"/><path d="M0 -1020 l44 16 l-44 16z" fill="${KUM}" ${S(3)}/>`+
  `<path d="M-90 20 L-90 -150 Q0 -250 90 -150 L90 20Z" fill="#5a2e22" ${S(6)}/><rect x="-560" y="-10" width="1120" height="40" fill="${SAND2}" ${S(6)}/></g>`);
 s+=lay(.6,`<rect x="-300" y="${(o.y||1250)+20}" width="1680" height="900" fill="#0c3238"/>`);
 return s}
function ashoka(x,y,sc,t,o={}){// Ashoka tree, kumkum blossoms
 let s=`<g transform="translate(${f1(x)},${f1(y)}) scale(${sc})"><path d="M-40 0 Q-30 -260 -80 -420 M40 0 Q30 -260 90 -460 M0 -200 Q60 -320 20 -520" stroke="${INK}" stroke-width="64" fill="none" stroke-linecap="round"/><path d="M-40 0 Q-30 -260 -80 -420 M40 0 Q30 -260 90 -460 M0 -200 Q60 -320 20 -520" stroke="#4a3226" stroke-width="48" fill="none" stroke-linecap="round"/>`;
 const blobs=[[-260,-520,190],[0,-680,230],[260,-540,200],[-130,-420,150],[150,-400,160],[-380,-380,120],[380,-390,130]];
 blobs.forEach(([bx,by,r],i)=>{const sw=Math.sin(t*1.1+i)*8;s+=`<ellipse cx="${bx+sw}" cy="${by}" rx="${r*1.15}" ry="${r}" fill="${i%2?'#1f6a4a':'#2a8a5a'}" ${S(6)}/>`;
  for(let j=0;j<9;j++){const a=R(i*20+j)*6.28,rr=R(j*7+i)*r*.85;s+=`<circle cx="${f1(bx+sw+Math.cos(a)*rr)}" cy="${f1(by+Math.sin(a)*rr*.85)}" r="${f1(10+R(j+i)*9)}" fill="${KUM}" ${S(2)}/>`}});
 s+='</g>';
 if(o.fall)for(let i=0;i<o.fall;i++){const fx=x+(R(i*3)*2-1)*500*sc,fy=((y-650*sc)+((t*60*(.6+R(i)))+R(i*5)*1400)%1500),rot=t*80*(R(i)-.5)+i*40;s+=`<ellipse cx="${f1(fx+Math.sin(t*1.5+i)*30)}" cy="${f1(fy)}" rx="9" ry="5" fill="${KUM}" transform="rotate(${f1(rot)} ${f1(fx)} ${f1(fy)})" opacity=".9"/>`}
 return s}
function vessel(x,y,sc,t,o={}){// faceted diamond vessel
 return `<g transform="translate(${f1(x)},${f1(y)}) scale(${sc})">${glow(0,-20,220,'glowI',.7)}<path d="M-120 -60 L-70 -110 L70 -110 L120 -60 L60 60 L-60 60Z" fill="url(#dia)" ${S(6)}/><path d="M-120 -60 H120 M-70 -110 L-40 -60 L0 -110 L40 -60 L70 -110 M-40 -60 L-60 60 M0 -60 L0 60 M40 -60 L60 60" stroke="#5aa6ae" stroke-width="3" fill="none"/>${[0,1,2,3].map(i=>{const a=t*3+i*1.6;return `<path d="M${f1(Math.cos(a)*90)} ${f1(-120+Math.sin(a)*20)} l6 -16 l6 16 l16 6 l-16 6 l-6 16 l-6 -16 l-16 -6z" fill="#fff" opacity="${f1(.5+.5*Math.sin(a*2))}"/>`}).join('')}</g>`}
function hairTuft(x,y,sc,op){return `<g transform="translate(${f1(x)},${f1(y)}) scale(${sc})" opacity="${op??1}">${glow(0,0,60,'glowI',.7)}<path d="M-18 10 Q-30 -20 -10 -40 Q0 -20 6 -44 Q16 -22 24 -38 Q32 -10 16 12Z" fill="#1a1414" stroke="${ICE}" stroke-width="3"/></g>`}
// gods: light figures on clouds, ice skin, crown, halo
function god(x,y,sc,t,P={}){const s=person(0,0,1,t,{skin:'#cfeff2',skin2:'#93cfd6',c1:P.c1||'#ffffff',c2:'#9fdde2',crown:1,orn:3,pose:P.pose||POSE.fold,talk:P.talk||0,eyes:P.eyes||'calm',aura:1,seed:P.seed||0,smile:1});
 return `<g transform="translate(${f1(x)},${f1(y)}) scale(${sc})" opacity="${P.op??1}">${s}${cloud(0,300,1.1,'#d9f6f8',.95)}${cloud(-170,340,.7,'#bfe9ee',.9)}${cloud(170,350,.75,'#bfe9ee',.9)}</g>`}
function indra(x,y,sc,t,P={}){const k=P.hold||0;
 const pose={R:[mix(170,70,k),mix(-120,-150,k)],L:[mix(-170,-70,k),mix(-120,-150,k)],rf:1,lf:1,rs:1,ls:-1};
 let s=`<g transform="translate(${f1(x)},${f1(y)}) scale(${sc})" opacity="${P.op??1}">`+glow(0,-200,560,'glowT',.6)+rays(0,-330,t,{n:12,spread:360,a:270,len:900,op:.25,w:1.4});
 s+=person(0,0,1,t,{skin:'#e9f9fb',skin2:'#a8dde3',c1:KUM,c2:KUM2,crown:1,orn:3,pose,eyes:'open',aura:1.2,talk:P.talk||0,seed:2,tilak:1});
 // taller crown spire for the king of gods
 s+=`<path d="M-30 -480 L0 -600 L30 -480Z" fill="${KUM}" ${S(5)}/><circle cx="0" cy="-560" r="10" fill="${ICE}"/>`;
 if(P.vessel)s+=vessel(0,-110,.7,t);
 s+=cloud(0,320,1.4,'#e6fafc',.95)+cloud(-230,360,.9,'#c7eef2',.9)+cloud(230,370,.9,'#c7eef2',.9);
 return s+'</g>'}
// lion: Mahavira's emblem, drawn simply
function lion(x,y,sc,op){let m='';for(let i=0;i<16;i++){const a=i/16*6.28;m+=`<path d="M${f1(150+Math.cos(a)*70)} ${f1(-170+Math.sin(a)*80)} L${f1(150+Math.cos(a+.2)*118)} ${f1(-170+Math.sin(a+.2)*125)} L${f1(150+Math.cos(a+.39)*70)} ${f1(-170+Math.sin(a+.39)*80)}Z" fill="${KUM2}" ${S(5)}/>`}
 return `<g transform="translate(${f1(x)},${f1(y)}) scale(${sc})" opacity="${op??1}">${glow(0,-80,460,'glowK',.6)}
 <path d="M-210 40 Q-300 0 -300 -120 Q-290 -170 -260 -150 Q-270 -60 -200 -20" fill="none" stroke="${INK}" stroke-width="22" stroke-linecap="round"/><path d="M-210 40 Q-300 0 -300 -120 Q-290 -170 -260 -150 Q-270 -60 -200 -20" fill="none" stroke="#ff8a5a" stroke-width="12" stroke-linecap="round"/><ellipse cx="-262" cy="-160" rx="22" ry="30" fill="${KUM2}" ${S(4)}/>
 <path d="M-220 60 Q-240 -60 -150 -110 Q0 -160 120 -110 Q180 -40 170 60 Z" fill="#ff8a5a" ${S(7)}/>
 <path d="M-190 40 L-200 130 L-150 130 L-140 50 M100 30 L110 130 L160 130 L150 20" fill="#ff8a5a" ${S(6)}/><rect x="-210" y="118" width="70" height="24" rx="12" fill="#ff8a5a" ${S(5)}/><rect x="100" y="118" width="70" height="24" rx="12" fill="#ff8a5a" ${S(5)}/>
 ${m}<ellipse cx="170" cy="-165" rx="68" ry="74" fill="#ffad80" ${S(6)}/><path d="M200 -150 Q250 -140 248 -110 Q230 -92 200 -100" fill="#ffad80" ${S(5)}/><ellipse cx="244" cy="-128" rx="12" ry="9" fill="${INK}"/><path d="M196 -100 Q220 -86 236 -100" stroke="${INK}" stroke-width="5" fill="none"/>
 <path d="M175 -188 Q195 -200 212 -186" stroke="${INK}" stroke-width="5" fill="none"/><ellipse cx="196" cy="-180" rx="9" ry="7" fill="${INK}"/><path d="M130 -232 q10 -30 30 -10" fill="#ffad80" ${S(4)}/></g>`}
// vow icons
function vowIcon(i,x,y,sc,op,t){const g=`<g transform="translate(${f1(x)},${f1(y)}) scale(${sc})" opacity="${f1(op)}">`+`<circle r="96" fill="#0d3a40" stroke="${ICE}" stroke-width="7"/>`;
 const body=[`${palm(0,10,36,SKIN,'abhaya',0)}<circle cx="2" cy="-4" r="16" fill="none" stroke="${KUM}" stroke-width="5"/>`,
  `<path d="M0 50 Q-40 0 0 -60 Q40 0 0 50Z" fill="${KUM}" ${S(4)}/><path d="M0 40 Q-16 10 0 -20 Q16 10 0 40Z" fill="#ffe0b0"/><rect x="-36" y="50" width="72" height="16" rx="6" fill="#8a5a34" ${S(3)}/>`,
  `${palm(-10,0,38,SKIN,'open',-90)}<circle cx="44" cy="-40" r="20" fill="${KUM}" ${S(4)}/><path d="M20 -64 L68 -16" stroke="${ICE}" stroke-width="8"/>`,
  `${[0,1,2,3,4].map(k=>`<path d="M0 30 Q${-50+k*25} -20 ${-30+k*15} -60 Q${-10+k*5} -20 0 30Z" fill="${k%2?'#ffb0a0':KUM}" ${S(3)}/>`).join('')}`,
  `<path d="M-60 0 Q0 70 60 0Z" fill="#8a5a34" ${S(5)}/><path d="M-60 0 H60" stroke="${INK}" stroke-width="5"/>`][i];
 return g+body+'</g>'}
// hand (big, close-up) scattering rice / giving, from the side
function bigHand(x,y,sc,ang,kind,col){return palm(x,y,60*sc,col||SKIN,kind||'open',ang||0)}
function rice(t,x,y,n,spread,seed,dir){let s='';for(let i=0;i<n;i++){const ph=((t*.8+R(i+seed))%1),a=(dir||-60)+(R(i*3+seed)-.5)*spread;const v=400+R(i*7)*300,xx=x+Math.cos(a*D2R)*v*ph,yy=y+Math.sin(a*D2R)*v*ph+500*ph*ph;s+=`<ellipse cx="${f1(xx)}" cy="${f1(yy)}" rx="5" ry="3" fill="${i%3?ICE:KUM}" opacity="${f1(1-ph)}"/>`}return s}
function coins(t,x,y,n,seed){let s='';for(let i=0;i<n;i++){const ph=((t*.6+R(i+seed))%1),xx=x+(R(i*2+seed)-.5)*700*ph,yy=y+ph*700;s+=`<ellipse cx="${f1(xx)}" cy="${f1(yy)}" rx="${f1(12*Math.abs(Math.cos(t*4+i)))+2}" ry="12" fill="${['#e7b55a',ICE,KUM][i%3]}" ${S(2)} opacity="${f1(1-ph*.6)}"/>`}return s}
function handOpen(x,y,sc,ang,col,curl){col=col||SKIN;curl=curl||0;let s=`<g transform="translate(${f1(x)},${f1(y)}) rotate(${f1(ang||0)}) scale(${sc})">`;
 const F=[[-30,78],[-10,90],[10,86],[29,70]];F.forEach(([fx,L],i)=>{const l=L*(1-curl*.5);s+=`<path d="M${fx} -30 L${fx+(i-1.5)*4} ${f1(-30-l)}" stroke="${INK}" stroke-width="27" stroke-linecap="round"/><path d="M${fx} -30 L${fx+(i-1.5)*4} ${f1(-30-l)}" stroke="${col}" stroke-width="17" stroke-linecap="round"/>`});
 s+=`<path d="M-44 -40 Q-48 30 -24 60 L26 60 Q46 30 42 -40Z" fill="${col}" ${S(5)}/><path d="M-40 10 Q-80 -10 -86 -46" stroke="${INK}" stroke-width="27" stroke-linecap="round" fill="none"/><path d="M-40 10 Q-80 -10 -86 -46" stroke="${col}" stroke-width="17" stroke-linecap="round" fill="none"/><path d="M-20 20 Q0 34 22 18" stroke="${SKIN2}" stroke-width="4" fill="none"/>`;
 return s+'</g>'}
// procession cart (varshidan)
function cart(x,y,sc,t){const b=Math.sin(t*6)*3;return `<g transform="translate(${f1(x)},${f1(y+b)}) scale(${sc})"><path d="M-260 -40 L260 -40 L230 60 L-230 60Z" fill="${KUM}" ${S(7)}/><path d="M-260 -40 L260 -40" stroke="${ICE}" stroke-width="10" stroke-dasharray="20 14"/>${[-160,160].map(wx=>`<g transform="translate(${wx},90) rotate(${f1(t*120)})"><circle r="70" fill="#2a6a70" ${S(7)}/><path d="M-70 0 H70 M0 -70 V70 M-50 -50 L50 50 M-50 50 L50 -50" stroke="${INK}" stroke-width="6"/><circle r="16" fill="${ICE}" ${S(4)}/></g>`).join('')}<path d="M-200 -40 L-200 -330 M200 -40 L200 -330" stroke="${INK}" stroke-width="12"/><path d="M-240 -330 Q0 -460 240 -330Z" fill="${TEAL}" ${S(7)}/>${[...Array(9)].map((_,i)=>`<path d="M${-220+i*55} -340 q12 40 0 60 q-12 -20 0 -60" fill="${i%2?KUM:ICE}" ${S(3)}/>`).join('')}</g>`}
function flag(x,y,sc,t,col){return `<g transform="translate(${f1(x)},${f1(y)}) scale(${sc})"><path d="M0 0 V-300" stroke="${INK}" stroke-width="10"/><path d="M0 -300 Q60 ${f1(-290+Math.sin(t*5)*12)} 120 -280 Q60 ${f1(-250+Math.sin(t*5+1)*12)} 0 -230Z" fill="${col||KUM}" ${S(4)}/></g>`}
// thread / bond for the Aha
function thread(x0,y0,x1,y1,k,t,col){const mx=(x0+x1)/2,my=(y0+y1)/2+40*Math.sin(t*2);if(k<=0)return `<path d="M${x0} ${y0} Q${f1(mx)} ${f1(my)} ${x1} ${y1}" stroke="${col||KUM}" stroke-width="9" fill="none"/>`;
 return `<g opacity="${f1(1-k)}"><path d="M${x0} ${y0} Q${f1(mx-80*k)} ${f1(my-300*k)} ${f1(mix(x0,x1,.45))} ${f1(my-500*k)}" stroke="${col||KUM}" stroke-width="9" fill="none"/><path d="M${x1} ${y1} Q${f1(mx+80*k)} ${f1(my-300*k)} ${f1(mix(x0,x1,.55))} ${f1(my-520*k)}" stroke="${col||KUM}" stroke-width="9" fill="none"/></g>`+glow(mix(x0,x1,.5),my-500*k,120*k,'glowI',k)}
// HUD text card (key text inside the safe zone) and the then/now tag
function card(x,y,txt,sz,col,op){return `<g class="hud" opacity="${op??1}"><text x="${x}" y="${y}" text-anchor="middle" font-family="Hind" font-weight="700" font-size="${sz}" fill="${col||ICE}" stroke="#06202a" stroke-width="${sz*.14}" paint-order="stroke fill">${txt}</text></g>`}
function tag(w){const now=w=='now';return `<g class="hud"><rect x="70" y="250" width="140" height="78" rx="39" fill="${now?'rgba(230,250,255,.92)':'rgba(255,106,61,.95)'}" stroke="#06202a" stroke-width="5"/><text x="140" y="307" text-anchor="middle" font-family="Hind" font-weight="700" font-size="52" fill="#06202a">${now?'आज':'तब'}</text></g>`}
