const G='गर्भ उपनिषद',B='भागवत पुराण',GP='गरुड़ पुराण';
// ---------- v6 test: rigged baby, depth layers, light, dissolves (promise chapter)
const D2R=Math.PI/180;
function limb(x,y,a1,l1,a2,l2,w){const ex=x+Math.cos(a1*D2R)*l1,ey=y+Math.sin(a1*D2R)*l1,hx=ex+Math.cos((a1+a2)*D2R)*l2,hy=ey+Math.sin((a1+a2)*D2R)*l2;
 return {ex,ey,hx,hy,svg:`<path d="M${x} ${y} L${ex} ${ey} L${hx} ${hy}" fill="none" stroke="${INK}" stroke-width="${w+11}" stroke-linecap="round" stroke-linejoin="round"/><path d="M${x} ${y} L${ex} ${ey} L${hx} ${hy}" fill="none" stroke="${BABY}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`}}
// pose: head(deg) bow(0..1) fold(0..1) hug(0..1) reach(0..1) eyes mouth(0..1) look(-1..1)
function rbaby(x,y,sc,t,P={}){const br=Math.sin(t*1.8)*2.5,bow=P.bow||0,fold=P.fold||0,hug=P.hug||0,reach=P.reach||0;
 const e=P.eyes||'closed',bl=((t*.29)%1)<.05&&e!='closed';
 const torsoRot=-bow*28+ (P.turn||0)*0, headRot=(P.head||0)-bow*18;
 // arms: rest -> fold -> hug -> reach, by blending angles
 const lerp=(a,b,k)=>a+(b-a)*k;
 let aF=[110,-70],aN=[120,-80];        // rest (pointing down/forward)
 aF=[lerp(aF[0],168,fold),lerp(aF[1],-66,fold)];aN=[lerp(aN[0],160,fold),lerp(aN[1],-58,fold)];
 aF=[lerp(aF[0],70,hug),lerp(aF[1],80,hug)];aN=[lerp(aN[0],62,hug),lerp(aN[1],86,hug)];
 aN=[lerp(aN[0],195,reach),lerp(aN[1],0,reach)];
 const far=limb(-36,-6,aF[0],62,aF[1],56,34),near=limb(-24,4,aN[0],66,aN[1],58,38);
 const m=P.mouth||0;
 const eyes=(e=='closed'||bl)?`<path d="M-96 -6 q12 9 24 0 M-54 -14 q12 9 24 0" fill="none" ${S(5)}/>`
  :e=='wide'?`<circle cx="-84" cy="-8" r="15" fill="#fff" ${S(4)}/><circle cx="-44" cy="-16" r="15" fill="#fff" ${S(4)}/><circle cx="${-87+(P.look||0)*5}" cy="-8" r="7" fill="${INK}"/><circle cx="${-47+(P.look||0)*5}" cy="-16" r="7" fill="${INK}"/>`
  :`<ellipse cx="${-84+(P.look||0)*4}" cy="-8" rx="8" ry="10" fill="${INK}"/><ellipse cx="${-44+(P.look||0)*4}" cy="-16" rx="8" ry="10" fill="${INK}"/><circle cx="${-81+(P.look||0)*4}" cy="-12" r="3" fill="#fff"/><circle cx="${-41+(P.look||0)*4}" cy="-20" r="3" fill="#fff"/>`;
 const mouth=m>.08?`<ellipse cx="-66" cy="34" rx="${9+m*5}" ry="${3+m*11}" fill="${INK}"/>`:P.sad?`<path d="M-78 40 q14 -9 28 0" fill="none" ${S(5)}/>`:`<path d="M-76 32 q12 7 24 0" fill="none" ${S(5)}/>`;
 const palms=fold>.85?`<g transform="translate(${(far.hx+near.hx)/2},${(far.hy+near.hy)/2-26}) rotate(${-14-bow*20}) scale(1.2)"><path d="M0 34 Q-36 14 -28 -30 Q-16 -66 0 -70 Q16 -66 28 -30 Q36 14 0 34Z" fill="${BABY}" stroke="${INK}" stroke-width="4"/><path d="M0 -62 V28" stroke="${INK}" stroke-width="3"/><path d="M-20 -40 q6 -18 14 -22" fill="none" stroke="#fff6d8" stroke-width="5" opacity=".8"/></g>`:`<circle cx="${near.hx}" cy="${near.hy}" r="21" fill="${BABY}" ${S(5)}/>`;
 const body=`<path d="M-60 -20 Q40 -70 110 0 Q150 90 70 140 Q-20 175 -70 110 Q-105 45 -60 -20Z" fill="${BABY}" ${S()}/><path d="M-60 -20 Q40 -70 110 0 Q150 90 70 140 Q-20 175 -70 110 Q-105 45 -60 -20Z" fill="url(#rimR)"/>`;
 const leg=`<path d="M20 140 Q${110-hug*20} ${178-hug*14} ${140-hug*40} ${105-hug*20} Q135 55 85 65 Q45 85 20 140Z" fill="${BABY}" ${S()}/><ellipse cx="${146-hug*44}" cy="${130-hug*24}" rx="30" ry="20" fill="${BABY}" ${S(5)} transform="rotate(-20 ${146-hug*44} ${130-hug*24})"/>`;
 return `<g transform="translate(${x},${y}) scale(${sc})">
 <ellipse cx="30" cy="190" rx="190" ry="34" fill="#2a0f1a" opacity=".35"/>
 <g transform="translate(60,120) rotate(${torsoRot}) translate(-60,-120)">
  <g>${far.svg}</g>${body}${leg}
  <g transform="translate(-30,-30) rotate(${headRot+Math.sin(t*1.1)*2}) translate(30,30)">
   <g transform="translate(-30,-70)"><circle cx="0" cy="0" r="${98+br}" fill="${BABY}" ${S()}/><circle cx="0" cy="0" r="${98+br}" fill="url(#rimR)"/>
   <path d="M-20 -92 q10 -22 30 -16" fill="none" ${S(5)}/><circle cx="42" cy="6" r="16" fill="${BABY2}" ${S(4)}/>
   <ellipse cx="-94" cy="14" rx="14" ry="9" fill="${TERRA}" opacity=".4"/>
   ${P.tear?`<path d="M-88 ${4+((t*50)%50)} q-7 12 0 17 q7 -5 0 -17Z" fill="#9fd3f0" ${S(3)}/>`:''}
   <g transform="translate(-4,-6)">${eyes}${mouth}</g></g>
  </g>
  ${near.svg}${palms}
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
