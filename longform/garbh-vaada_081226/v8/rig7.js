// ---------- v6 test: rigged baby, depth layers, light, dissolves (promise chapter)
const D2R=Math.PI/180;
function limb(x,y,a1,l1,a2,l2,w){const ex=x+Math.cos(a1*D2R)*l1,ey=y+Math.sin(a1*D2R)*l1,hx=ex+Math.cos((a1+a2)*D2R)*l2,hy=ey+Math.sin((a1+a2)*D2R)*l2;
 return {ex,ey,hx,hy,svg:`<path d="M${x} ${y} L${ex} ${ey} L${hx} ${hy}" fill="none" stroke="${INK}" stroke-width="${w+11}" stroke-linecap="round" stroke-linejoin="round"/><path d="M${x} ${y} L${ex} ${ey} L${hx} ${hy}" fill="none" stroke="${BABY}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`}}
// pose: head(deg) bow(0..1) fold(0..1) hug(0..1) reach(0..1) eyes mouth(0..1) look(-1..1)
function rbaby(x,y,sc,t,P={}){const br=Math.sin(t*1.8)*2,bow=P.bow||0,fold=P.fold||0,hug=P.hug||0,reach=P.reach||0;
 // v8 drawing: faces RIGHT natively; arms start at the shoulders; small hands
 const e=P.eyes||'closed',bl=((t*.29)%1)<.05&&e!='closed',lk=(P.look||0)*4;
 const lerp=(a,b,k)=>a+(b-a)*k,L2=(a,b,k)=>[lerp(a[0],b[0],k),lerp(a[1],b[1],k)];
 const ik=(S,H,l1,l2,s)=>{const dx=H[0]-S[0],dy=H[1]-S[1];let d=Math.hypot(dx,dy);const dd=Math.min(d,l1+l2-1);const a=Math.atan2(dy,dx),c=Math.acos(Math.max(-1,Math.min(1,(l1*l1+dd*dd-l2*l2)/(2*l1*dd))));const b=a+s*c;return [S[0]+Math.cos(b)*l1,S[1]+Math.sin(b)*l1]};
 const arm=(S,H,w,col,s)=>{const E=ik(S,H,52,50,s);const d=`M${S[0].toFixed(1)} ${S[1].toFixed(1)} L${E[0].toFixed(1)} ${E[1].toFixed(1)} L${H[0].toFixed(1)} ${H[1].toFixed(1)}`;
  return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w+9}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`};
 // shoulders (on the torso, under and behind the chin)
 const Sf=[52,-22],Sn=[30,-8];
 // hand targets per pose (blend): rest near chest, fold joined in front of chest, hug round knees, reach forward-up
 let Hf=[98,10],Hn=[90,26];
 Hf=L2(Hf,[118,-6],fold);Hn=L2(Hn,[112,0],fold);
 Hf=L2(Hf,[126,96],hug);Hn=L2(Hn,[112,108],hug);
 Hn=L2(Hn,[170,-70],reach);
 Hf=[Hf[0]+br*.5,Hf[1]];Hn=[Hn[0]+br*.5,Hn[1]];
 const torso=`<path d="M-20 -40 Q60 -70 105 10 Q135 95 80 150 Q10 205 -60 160 Q-120 110 -95 20 Q-80 -25 -20 -40Z" fill="${BABY}" ${S()}/><path d="M-20 -40 Q60 -70 105 10 Q135 95 80 150 Q10 205 -60 160 Q-120 110 -95 20 Q-80 -25 -20 -40Z" fill="url(#rimR)"/>`;
 const kx=-hug*14,ky=-hug*10;
 const leg=`<g transform="translate(${kx},${ky})"><ellipse cx="108" cy="166" rx="25" ry="46" transform="rotate(-28 108 166)" fill="${BABY2}" ${S(5)}/><ellipse cx="80" cy="206" rx="30" ry="15" fill="${BABY2}" ${S(4)}/><ellipse cx="52" cy="128" rx="78" ry="44" transform="rotate(-14 52 128)" fill="${BABY}" ${S()}/><path d="M118 104 q10 8 8 20" fill="none" stroke="#fff6d8" stroke-width="4" opacity=".6"/></g>`;
 const hand=(H,r)=>`<circle cx="${H[0].toFixed(1)}" cy="${H[1].toFixed(1)}" r="${r}" fill="${BABY}" ${S(4)}/>`;
 const joined=fold>.85;
 const palms=joined?`<g transform="translate(${((Hf[0]+Hn[0])/2).toFixed(1)},${((Hf[1]+Hn[1])/2-8).toFixed(1)}) rotate(${8+bow*20})"><path d="M0 18 Q-14 10 -12 -12 Q-8 -30 0 -32 Q8 -30 12 -12 Q14 10 0 18Z" fill="${BABY}" stroke="${INK}" stroke-width="3.5"/><path d="M0 -28 V14" stroke="${INK}" stroke-width="2.5"/></g>`:'';
 const eyes=(e=='closed'||bl)?`<path d="M18 -8 q10 8 20 0 M54 -12 q10 8 20 0" fill="none" ${S(4.5)}/>`
  :e=='wide'?`<circle cx="28" cy="-10" r="13" fill="#fff" ${S(3.5)}/><circle cx="64" cy="-14" r="13" fill="#fff" ${S(3.5)}/><circle cx="${30+lk}" cy="-10" r="6" fill="${INK}"/><circle cx="${66+lk}" cy="-14" r="6" fill="${INK}"/>`
  :`<ellipse cx="${28+lk}" cy="-10" rx="7" ry="9" fill="${INK}"/><ellipse cx="${64+lk}" cy="-14" rx="7" ry="9" fill="${INK}"/><circle cx="${30+lk}" cy="-14" r="2.6" fill="#fff"/><circle cx="${66+lk}" cy="-18" r="2.6" fill="#fff"/>`;
 const m=P.mouth||0;
 const mouth=m>.08?`<ellipse cx="54" cy="30" rx="${7+m*4}" ry="${2.5+m*9}" fill="${INK}"/>`:P.sad?`<path d="M42 36 q12 -8 24 0" fill="none" ${S(4.5)}/>`:`<path d="M42 28 q11 7 22 0" fill="none" ${S(4.5)}/>`;
 const head=`<circle cx="0" cy="0" r="${88+br}" fill="${BABY}" ${S()}/><circle cx="0" cy="0" r="${88+br}" fill="url(#rimR)"/>
  <path d="M-10 -86 q8 -20 28 -14" fill="none" ${S(5)}/><path d="M-44 4 q-14 0 -14 14 q0 14 14 14" fill="${BABY2}" ${S(4)}/>
  <ellipse cx="80" cy="14" rx="12" ry="8" fill="${TERRA}" opacity=".4"/>
  ${P.tear?`<path d="M70 ${(-2+((t*50)%50)).toFixed(1)} q-6 11 0 15 q6 -4 0 -15Z" fill="#9fd3f0" ${S(3)}/>`:''}${eyes}${mouth}`;
 const headRot=-(P.head||0)-8+bow*20+Math.sin(t*1.1)*2;
 return `<g transform="translate(${x},${y}) scale(${sc})">
 ${P.noShadow?"":`<ellipse cx="20" cy="205" rx="180" ry="30" fill="#2a0f1a" opacity=".35"/>`}
 <g transform="translate(-20,150) rotate(${bow*22}) translate(20,-150)">
  ${arm(Sf,Hf,24,BABY2,1)}${hand(Hf,13)}
  ${torso}${leg}
  <g transform="translate(40,-30) rotate(${headRot}) translate(-40,30)"><g transform="translate(20,-120)">${head}</g></g>
  ${arm(Sn,Hn,27,BABY,1)}${joined?'':hand(Hn,14)}${palms}
 </g></g>`}
// parallax womb: cam {x,y,z}; layers move by depth factor
function pwomb(t,cam,mood='rose'){const c=mood=='rose'?['#3a1626','#e8a07a','#c2564a','#7a2438']:mood=='dark'?['#12070e','#8a4a3a','#5a2430','#2a0e18']:['#3a1f2f','#f2c35b','#d9764a','#8e3a3a'];
 const L=(f,inner)=>`<g transform="translate(960,540) scale(${1+(cam.z-1)*f}) translate(${-960-cam.x*f},${-540-cam.y*f})">${inner}</g>`;
 const far=`<rect x="-600" y="-400" width="3120" height="1880" fill="${c[0]}"/><ellipse cx="960" cy="560" rx="980" ry="700" fill="url(#wg_${mood})"/>`;
 let mid='';for(let i=0;i<12;i++){const a=i*30+Math.sin(t*.5)*3;mid+=`<path transform="translate(960,560) rotate(${a}) scale(1.3)" d="M0 -300 Q120 -380 60 -560 Q0 -500 -60 -560 Q-120 -380 0 -300Z" fill="${c[2]}" opacity=".5" ${S(5)}/>`}
 for(let i=0;i<9;i++)mid+=`<path d="M${150+i*210} ${100+(i%2)*60} q40 200 -20 ${420+(i%3)*60}" fill="none" stroke="${c[3]}" stroke-width="8" opacity=".55"/>`;
 let near='';for(let i=0;i<9;i++){const x=(i*397+t*26)%2400-240,y=(i*233)%1080;near+=`<circle cx="${x}" cy="${y}" r="${30+(i%4)*22}" fill="${GOLD}" opacity=".22"/>`}
 near+=`<path d="M-200 1180 Q300 860 -100 620 Z" fill="${c[3]}" opacity=".85"/><path d="M2120 -100 Q1700 160 2120 420 Z" fill="${c[3]}" opacity=".8"/>`;
 return {back:L(.35,far)+L(.7,mid),front:`<g filter="url(#bokeh)">${L(1.6,near)}</g>`}}
function rays(cx,cy,t,k=1,n=7,col='#fff2c8'){let s='';for(let i=0;i<n;i++){const a=-90+(i-(n-1)/2)*9+Math.sin(t*.6+i)*2,w=3+(i%3)*2;
 s+=`<path transform="translate(${cx},${cy}) rotate(${a+90})" d="M0 0 L${-w*14} 1400 L${w*14} 1400Z" fill="url(#rayg)" opacity="${(k*(.35+.25*Math.sin(t*1.3+i*1.7))).toFixed(2)}"/>`}
 return `<g style="mix-blend-mode:screen">${s}<circle cx="${cx}" cy="${cy}" r="${160*k}" fill="url(#halo)" opacity="${k}"/></g>`}
function grade(mood){const g={rose:['#ff9a7a',.10,'#1a0610',.55],dark:['#5a6aa0',.10,'#05020a',.7],gold:['#ffd27a',.12,'#1a0a06',.5]}[mood];
 return `<rect width="1920" height="1080" fill="${g[0]}" opacity="${g[1]}" style="mix-blend-mode:soft-light"/><rect width="1920" height="1080" fill="url(#vig)" opacity="${g[3]}"/>`}
const RIGDEFS=`<linearGradient id="rimR" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff2c8" stop-opacity=".55"/><stop offset=".3" stop-color="#fff2c8" stop-opacity="0"/><stop offset=".7" stop-color="#5a1a2a" stop-opacity="0"/><stop offset="1" stop-color="#5a1a2a" stop-opacity=".35"/></linearGradient>
<radialGradient id="wg_rose" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#ffd2a0"/><stop offset=".4" stop-color="#e07a62"/><stop offset=".8" stop-color="#8a2a3e"/><stop offset="1" stop-color="#3a1626" stop-opacity="0"/></radialGradient>
<radialGradient id="wg_dark" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#b0604a"/><stop offset=".45" stop-color="#5a2430"/><stop offset="1" stop-color="#12070e" stop-opacity="0"/></radialGradient>
<radialGradient id="wg_gold" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#ffe0a0"/><stop offset=".4" stop-color="#e89a5c"/><stop offset=".8" stop-color="#8e3a3a"/><stop offset="1" stop-color="#3a1f2f" stop-opacity="0"/></radialGradient>
<linearGradient id="rayg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6d8" stop-opacity=".9"/><stop offset="1" stop-color="#fff6d8" stop-opacity="0"/></linearGradient>
<radialGradient id="vig" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="1"/></radialGradient>
<filter id="bokeh" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="14"/></filter>
<filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
// lip-sync from narration loudness
function mouthAt(t,n){const E=window.ENV&&ENV[n];if(!E)return 0;const i=Math.floor((t-E.s)*24);const v=E.v[i]||0;return v>.12?Math.min(1,v*1.3):0}
const ease=(a,b,x)=>sm(a,b,x);
function wscene(t,cam,mood,inner,extra=''){const w=pwomb(t,cam,mood);return w.back+`<g transform="translate(960,540) scale(${cam.z}) translate(${-960-cam.x},${-540-cam.y})">${inner}</g>`+w.front+extra+grade(mood)}
const SHOTS6=[
 {n:37,d:(t,p)=>wscene(t,{x:mix(-40,0,p),y:mix(30,-20,p),z:mix(1.25,1.45,ease(0,1,p))},'rose',rbaby(980,600,1.5,t,{fold:ease(.05,.8,p),head:-4,eyes:'closed'}))},
 {n:38,d:(t,p)=>wscene(t,{x:0,y:mix(40,-60,ease(0,1,p)),z:mix(1.15,1.05,p)},'gold',rays(960,-80,t,ease(0,.5,p))+rbaby(980,640,1.35,t,{fold:1,head:mix(-4,16,ease(.2,.7,p)),eyes:p<.5?'closed':'open',look:1}))},
 {n:39,d:(t,p)=>wscene(t,{x:mix(30,-30,p),y:-20,z:1.25},'gold',rays(960,-80,t,.6)+rbaby(980,620,1.35,t,{fold:1,head:10,eyes:'closed'}),chip(G))},
 {n:40,a:0,b:.36,d:(t,p,T)=>wscene(t,{x:mix(80,140,p),y:0,z:mix(1.2,1.3,p)},'rose',`<g transform="translate(1720,560)"><ellipse rx="110" ry="190" fill="#fff2c8" opacity=".35" filter="url(#glow)"/></g>`+rbaby(900,620,1.3,t,{fold:1,head:mix(0,-10,p),eyes:'open',look:-1,mouth:mouthAt(T,40)}))},
 {n:40,a:.36,b:.7,d:(t,p,T)=>wscene(t,{x:0,y:mix(-80,-20,p),z:mix(1.1,1.0,p)},'gold',rays(1300,-60,t,1)+`<g transform="translate(1300,${mix(420,380,p)})" opacity="${ease(0,.3,p)}" filter="url(#glow)">${trishul(0,0,.75,t)}</g>`+rbaby(760,660,1.15,t,{fold:1,bow:ease(.2,.6,p)*.6,head:8,eyes:'open',look:1,mouth:mouthAt(T,40)}),tx('महेश्वर की शरण',1300,830,62,GOLD))},
 {n:40,a:.7,b:1,d:(t,p,T)=>wscene(t,{x:-40,y:40,z:mix(1.3,1.6,ease(0,1,p))},'gold',rbaby(980,620,1.3,t,{fold:1,head:0,eyes:'closed',mouth:mouthAt(T,40)})+`<g transform="translate(905,700)" opacity="${ease(.1,.4,p)}" filter="url(#glow)">${chakra(0,0,.75,t)}</g>`,tx('दिल में विष्णु',960,830,62,GOLD))},
 {n:41,d:(t,p)=>{const z=mix(1.0,1.08,p);let s=`<rect width="1920" height="1080" fill="${NIGHT}"/><g transform="translate(${-p*60},0)">${clouds(t,.4)}</g>${rays(1180,-120,t,.8,9,'#bfe3ff')}<g transform="translate(960,540) scale(${z}) translate(-960,-540)">${vishnuBack(1180,640,1.25,t)}<g transform="translate(${mix(600,640,p)},800) scale(.75)">${garudaKneel(t)}</g></g><g transform="translate(${-p*160},0)" filter="url(#bokeh)">${clouds(t*1.6,.7)}</g>`;return s+grade('dark')+chip(GP)}},
 {n:42,a:0,b:.5,d:(t,p,T)=>wscene(t,{x:mix(-60,40,p),y:mix(-40,0,p),z:mix(1.05,1.15,p)},'gold',rays(1250,-60,t,1)+`<g opacity="${ease(0,.3,p)}">${lotusFeet(1250,420,.7,t)}</g>`+rbaby(720,700,1.05,t,{fold:1,bow:ease(.25,.75,p),head:4,eyes:p<.5?'open':'closed',look:1,mouth:mouthAt(T,42)}))},
 {n:42,a:.5,b:1,d:(t,p,T)=>{const k=ease(0,.8,p);return wscene(t,{x:0,y:mix(0,-120,ease(0,1,p)),z:mix(1.0,1.08,p)},'gold',`<path d="M980 760 Q900 420 980 140 Q1050 -120 960 -400" fill="none" stroke="${GOLD}" stroke-width="30" stroke-linecap="round" stroke-dasharray="${1500*k} 3000" filter="url(#glow)"/>`+rays(960,-400,t,ease(.5,1,p))+rbaby(980,720,.95,t,{fold:1,head:18,eyes:'open',look:1,mouth:mouthAt(T,42)}),tx('मुक्ति का रास्ता',960,200,66,GOLD))}},
 {n:43,d:(t,p)=>`<rect width="1920" height="1080" fill="url(#dusk)"/><g transform="translate(${-p*40},0)"><circle cx="1560" cy="420" r="120" fill="${GOLD}" opacity=".9" filter="url(#glow)"/></g><g transform="translate(960,540) scale(${mix(1,1.07,p)}) translate(-960,-540)"><path d="M-100 800 Q960 760 2020 800 V1180 H-100Z" fill="#7a4a3a" ${S()}/>${devahuti(640,690,1.05,t)}${kapila(1300,680,1.1,t,{talk:1})}${[...Array(14)].map((_,i)=>`<circle cx="${960+Math.cos(i*.45+t)*320}" cy="${330+Math.sin(i*.45+t)*150}" r="9" fill="${GOLD}" filter="url(#glow)"/>`).join('')}${tx('सबसे अनोखा',960,350,80)}</g><g transform="translate(${-p*120},0)" filter="url(#bokeh)">${[0,1,2].map(i=>`<circle cx="${300+i*700}" cy="${900+(i%2)*80}" r="90" fill="${SAFF}" opacity=".35"/>`).join('')}</g>`+grade('gold')+chip(B)},
 {n:44,d:(t,p)=>wscene(t,{x:mix(120,40,p),y:0,z:mix(1.1,1.25,p)},'rose',`<g transform="translate(1700,560)"><ellipse rx="120" ry="200" fill="#fff2c8" opacity="${.25+.1*Math.sin(t*3)}" filter="url(#glow)"/></g>`+rbaby(900,620,1.3,t,{hug:ease(.1,.5,p),head:Math.sin(t*7)*7*ease(.4,.6,p)*(1-ease(.85,1,p)),eyes:'closed',sad:1}))},
 {n:45,a:0,b:.5,d:(t,p)=>`<g transform="translate(960,540) scale(${mix(1,1.15,p)}) translate(-960,-540)">${well(t)}</g>`+grade('dark')+tx('अँधेरा कुआँ',960,830,70,CREAM)},
 {n:45,a:.5,b:1,d:(t,p,T)=>wscene(t,{x:0,y:mix(60,-80,p),z:mix(1.1,1.0,p)},'gold',rays(960,-80,t,ease(.1,.6,p))+rbaby(980,mix(680,560,ease(0,1,p)),1.15,t,{fold:1,head:mix(0,14,p),eyes:'closed',mouth:mouthAt(T,45)}),`<g opacity="${ease(.3,.8,p)}">${tx('अज्ञान से ऊपर',960,160,70,GOLD)}</g>`)},
 {n:46,d:(t,p)=>{const hb=1+Math.pow(Math.max(0,Math.sin(t*6.5)),12)*.03;return wscene(t,{x:mix(-100,-160,p),y:0,z:mix(1.15,1.35,ease(0,1,p))*hb},'dark',rbaby(820,620,1.25,t,{hug:.5,head:-6,eyes:'wide',look:1})+`<g transform="translate(1560,600)"><ellipse rx="${130+Math.sin(t*2)*6}" ry="210" fill="#05020a" ${S(8)}/>${swirl(0,0,t,.45,'#8a7f9a',4)}</g>`)}},
 {n:47,d:(t,p)=>wscene(t,{x:0,y:0,z:mix(1.05,1.12,p)},'dark',`<g opacity="${(1-ease(.25,1,p)).toFixed(2)}">${memFrames(t,.65,1300,480,9,mix(.6,1.6,p))}</g>`+rbaby(760,640,1.15,t,{reach:ease(.15,.5,p),head:8,eyes:'open',look:1,sad:1}))},
];

// v8: baby pushed through the birth tunnel (over the Blender frames); u = seconds into the tunnel (0..6)
function tunnelBaby(u){const pushes=[.5,1.6,2.7,3.7,4.6];let k=0;pushes.forEach((p0,i)=>{k+=0.2*sm(p0,p0+.45,u)});
 const sq=pushes.reduce((a,p0)=>a+Math.max(0,Math.sin(Math.PI*cl((u-p0)/.45))),0);
 const sc=mix(.8,.04,Math.pow(k,1.35)),x=960+Math.sin(u*1.3)*40*(1-k),y=mix(820,520,Math.pow(k,.8)),rot=Math.sin(u*1.7)*10*(1-k);
 const op=1-sm(.9,1,k);
 let streaks='';for(let i=0;i<14;i++){const a=i/14*Math.PI*2+u*.4,r1=mix(260,520,(i%3)/2)*sc+40,r2=r1+160*sc+60;streaks+=`<path d="M${(x+Math.cos(a)*r1).toFixed(0)} ${(y+Math.sin(a)*r1).toFixed(0)} L${(x+Math.cos(a)*r2).toFixed(0)} ${(y+Math.sin(a)*r2).toFixed(0)}" stroke="#fff6e8" stroke-width="${(6*sc+2).toFixed(1)}" stroke-linecap="round" opacity="${(.5*sq).toFixed(2)}"/>`}
 const ring=`<circle cx="960" cy="540" r="${(380+sq*120).toFixed(0)}" fill="none" stroke="#7a2a2a" stroke-width="${(60+sq*80).toFixed(0)}" opacity="${(.25*sq).toFixed(2)}"/>`;
 return ring+`<g opacity="${op.toFixed(2)}">${streaks}<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${(1+sq*.08).toFixed(3)},${(1-sq*.1).toFixed(3)}) translate(${-x.toFixed(1)},${-y.toFixed(1)})">${rbaby(x-40*sc,y-60*sc,sc,u,{hug:1,eyes:'closed',sad:1,head:-10,noShadow:1})}</g></g>`+`<circle cx="960" cy="520" r="${(60+260*sm(.85,1,k)).toFixed(0)}" fill="#fffaf0" opacity="${(.9*sm(.7,1,k)).toFixed(2)}" filter="url(#glow)"/>`}
