// Shani margi Short: storybook cast drawn in code (9 Dec 2026). Vertical 1080x1920.
const INK='#1d1a2b',GOLD='#f2c35b',GOLD2='#c98a2e';
const cl=x=>Math.max(0,Math.min(1,x)),mix=(a,b,k)=>a+(b-a)*k,sm=(a,b,t)=>{const x=cl((t-a)/(b-a));return x*x*(3-2*x)};
const S=(w)=>`stroke="${INK}" stroke-width="${w||6}" stroke-linejoin="round" stroke-linecap="round"`;
const R=(s)=>{let x=Math.sin(s*12.9898)*43758.5453;return x-Math.floor(x)};
const f1=v=>v.toFixed(1);
// voice envelope at time t (0..1), only when speaker spk is talking
function talk(t,spk){const L=window.TL;for(const l of L.lines)for(const s of l.segs)if(s.spk==spk&&t>=s.s&&t<=s.e){const k=Math.floor(t*30);return L.env[k]||0}return 0}
// ---------- sky ----------
function sky(t,o={}){const top=o.top||'#0b0d2a',bot=o.bot||'#2b1e4f';
 let s=`<defs><linearGradient id="skyg${o.id||''}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bot}"/></linearGradient></defs><rect x="-1200" width="3480" height="1920" fill="url(#skyg${o.id||''})"/>`;
 // nebula clouds
 s+=`<ellipse cx="${300+Math.sin(t*.05)*30}" cy="600" rx="520" ry="260" fill="url(#neb1)" opacity=".55"/><ellipse cx="${820-Math.sin(t*.04)*30}" cy="1250" rx="560" ry="300" fill="url(#neb2)" opacity=".45"/>`;
 s+=stars(t,o.n||170,o.drift||0,1);return s}
function stars(t,n,drift,seed){let s='';for(let i=0;i<n*3;i++){const z=.3+R(i*7+seed)*.7;let x=(R(i+seed)*3380-1150+drift*z*t*40);x=((x+1150)%3380+3380)%3380-1150;const y=R(i*3.1+seed)*1920;
 const tw=.55+.45*Math.sin(t*(1.5+R(i)*3)+i);const r=(.8+z*2.4);s+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="#fff6d8" opacity="${(tw*z).toFixed(2)}"/>`;
 if(z>.93)s+=`<path d="M${f1(x-r*4)} ${f1(y)} H${f1(x+r*4)} M${f1(x)} ${f1(y-r*4)} V${f1(y+r*4)}" stroke="#fff6d8" stroke-width="1.5" opacity="${(tw*.6).toFixed(2)}"/>`}return s}
function glow(x,y,r,col,op){return `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="url(#${col||'glowg'})" opacity="${op??1}"/>`}
// Krittika: 7 stars cluster; Rohini: V-shaped cart ring with red Aldebaran
const KRT=[[0,0],[40,-22],[70,8],[28,30],[95,-30],[60,45],[-30,24]];
const ROH=[[0,0],[60,40],[120,78],[178,112],[60,-36],[120,-70],[182,-108],[205,0]];
function krittika(x,y,sc,t,op=1){let s=`<g transform="translate(${x},${y}) scale(${sc})" opacity="${op}">`;s+=glow(35,8,150,'blueg',.5);
 KRT.forEach(([a,b],i)=>{const tw=.8+.2*Math.sin(t*3+i);s+=`<circle cx="${a}" cy="${b}" r="${13*tw}" fill="url(#starg)"/><circle cx="${a}" cy="${b}" r="5" fill="#eaf4ff"/>`});return s+'</g>'}
function rohini(x,y,sc,t,o={}){let s=`<g transform="translate(${x},${y}) scale(${sc})">`;const lit=o.lit||0;
 // the cart ring
 s+=`<path d="M182 -108 L120 -70 L60 -36 L0 0 L60 40 L120 78 L178 112" fill="none" stroke="${GOLD}" stroke-width="${3+lit*5}" stroke-dasharray="${o.dash?'10 14':'none'}" opacity="${.35+lit*.6}"/>`;
 s+=`<ellipse cx="95" cy="0" rx="150" ry="150" fill="none" stroke="${GOLD}" stroke-width="${2+lit*4}" opacity="${.25+lit*.55}" stroke-dasharray="6 12"/>`;
 ROH.forEach(([a,b],i)=>{const big=i==0,tw=.85+.15*Math.sin(t*2.6+i);s+=`<circle cx="${a}" cy="${b}" r="${(big?30:12)*tw}" fill="url(#${big?'redg':'starg'})"/><circle cx="${a}" cy="${b}" r="${big?9:4}" fill="${big?'#ffd2b0':'#fff6e0'}"/>`});
 return s+'</g>'}
// ---------- Saturn planet ----------
function saturn(x,y,r,t,o={}){const tilt=o.tilt??-18;return `<g transform="translate(${x},${y})">${glow(0,0,r*2.6,'blueg',.55)}
 <g transform="rotate(${tilt})"><ellipse cx="0" cy="0" rx="${r*2.15}" ry="${r*.55}" fill="none" stroke="#d9b98a" stroke-width="${r*.22}" opacity=".85" clip-path="url(#backhalf)"/></g>
 <circle r="${r}" fill="url(#satg)" ${S(Math.max(3,r*.05))}/>
 <g opacity=".5">${[-.45,-.15,.2,.5].map((k,i)=>`<path d="M${-r*Math.sqrt(1-k*k)} ${r*k} Q0 ${r*k+r*.08} ${r*Math.sqrt(1-k*k)} ${r*k}" stroke="#7a5a3a" stroke-width="${r*.06}" fill="none"/>`).join('')}</g>
 <g transform="rotate(${tilt})"><path d="M${-r*2.15} 0 A${r*2.15} ${r*.55} 0 0 0 ${r*2.15} 0" fill="none" stroke="#e8cfa0" stroke-width="${r*.22}" opacity=".95"/><path d="M${-r*1.75} 0 A${r*1.75} ${r*.42} 0 0 0 ${r*1.75} 0" fill="none" stroke="#a7865c" stroke-width="${r*.06}"/></g></g>`}
// ---------- people ----------
function mouth(x,y,w,open,col){const h=2+open*w*.55;return `<ellipse cx="${x}" cy="${y+h*.3}" rx="${w*(.55-open*.12)}" ry="${f1(h)}" fill="${col||'#5a1e24'}" ${S(3)}/>`+(open>.25?`<ellipse cx="${x}" cy="${f1(y+h*.75)}" rx="${w*.25}" ry="${f1(h*.25)}" fill="#c0505a"/>`:'')}
function crown(x,y,w,col){col=col||GOLD;return `<path d="M${x-w} ${y} L${x-w*.85} ${y-w*.9} L${x-w*.45} ${y-w*.45} L${x} ${y-w*1.35} L${x+w*.45} ${y-w*.45} L${x+w*.85} ${y-w*.9} L${x+w} ${y} Z" fill="${col}" ${S(5)}/><circle cx="${x}" cy="${y-w*.4}" r="${w*.16}" fill="#2f9fd0" ${S(3)}/><path d="M${x-w} ${y} H${x+w}" stroke="${GOLD2}" stroke-width="${w*.16}"/>`}
// Shani: deep blue skin, eyes lowered, gold crown, dark violet robe, staff. pose: talk 0..1, smile 0..1, bless 0..1, look
function shani(x,y,sc,t,P={}){const br=Math.sin(t*1.6)*3,o=P.talk||0,bl=P.bless||0,fl=P.flip?-1:1;
 const skin='#4262b8',sk2='#7a98e8',robe='#2a1d5a',robe2='#4a3590';
 let s=`<g transform="translate(${x},${y}) scale(${sc*fl},${sc})">`;
 s+=glow(0,-120,420,'blueg',.55*(P.aura??1));
 // staff (danda) in left hand
 s+=`<path d="M-150 -170 L-170 420" stroke="${INK}" stroke-width="22" stroke-linecap="round"/><path d="M-150 -170 L-170 420" stroke="#5b3b22" stroke-width="12" stroke-linecap="round"/><circle cx="-150" cy="-185" r="22" fill="${GOLD}" ${S(5)}/>`;
 // robe body
 s+=`<path d="M-120 ${-40+br} Q-170 180 -150 430 L150 430 Q170 180 120 ${-40+br} Q0 ${-90+br} -120 ${-40+br}Z" fill="${robe}" ${S(7)}/>`;
 s+=`<path d="M-60 ${-30+br} Q0 120 -20 430" stroke="${robe2}" stroke-width="26" fill="none" opacity=".8"/><path d="M-120 ${60+br} Q0 110 120 ${60+br}" stroke="${GOLD}" stroke-width="10" fill="none"/>`;
 // arms: left holds staff, right blesses (raised palm) or rests
 const ra=mix(30,-60,bl);const ex=95+Math.cos(ra*Math.PI/180)*90,ey=-10+br+Math.sin(ra*Math.PI/180)*90;const hx=ex+mix(10,25,bl),hy=ey+mix(90,-70,bl);
 s+=`<path d="M-110 ${-15+br} Q-160 60 -158 120" stroke="${INK}" stroke-width="46" fill="none" stroke-linecap="round"/><path d="M-110 ${-15+br} Q-160 60 -158 120" stroke="${skin}" stroke-width="34" fill="none" stroke-linecap="round"/><circle cx="-160" cy="125" r="24" fill="${skin}" ${S(5)}/>`;
 s+=`<path d="M100 ${-15+br} L${f1(ex)} ${f1(ey)} L${f1(hx)} ${f1(hy)}" stroke="${INK}" stroke-width="46" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M100 ${-15+br} L${f1(ex)} ${f1(ey)} L${f1(hx)} ${f1(hy)}" stroke="${skin}" stroke-width="34" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
 s+=bl>.5?`<path d="M${f1(hx-22)} ${f1(hy+10)} Q${f1(hx-26)} ${f1(hy-48)} ${f1(hx)} ${f1(hy-52)} Q${f1(hx+26)} ${f1(hy-48)} ${f1(hx+22)} ${f1(hy+10)}Z" fill="${skin}" ${S(5)}/>${glow(hx,hy-20,90,'goldg',.6*bl)}`:`<circle cx="${f1(hx)}" cy="${f1(hy)}" r="24" fill="${skin}" ${S(5)}/>`;
 // neck + head
 const hy0=-150+br*1.2;
 s+=`<rect x="-28" y="${hy0+60}" width="56" height="50" fill="${skin}" ${S(5)}/><path d="M-70 ${hy0+108} Q0 ${hy0+150} 70 ${hy0+108}" stroke="${GOLD}" stroke-width="12" fill="none"/>`;
 s+=`<ellipse cx="0" cy="${hy0}" rx="84" ry="98" fill="${skin}" ${S(7)}/><ellipse cx="-30" cy="${hy0-30}" rx="30" ry="40" fill="${sk2}" opacity=".35"/>`;
 // beard (short, dark)
 s+=`<path d="M-62 ${hy0+28} Q-50 ${hy0+112} 0 ${hy0+118} Q50 ${hy0+112} 62 ${hy0+28} Q30 ${hy0+70} 0 ${hy0+66} Q-30 ${hy0+70} -62 ${hy0+28}Z" fill="#2a2862" ${S(4)}/><path d="M-30 ${hy0+86} Q0 ${hy0+98} 30 ${hy0+86}" stroke="#5a58a0" stroke-width="5" fill="none"/>`;
 s+=mouth(0,hy0+52,26,o,'#3a1426');
 if(P.smile&&o<.1)s+=`<path d="M-24 ${hy0+54} Q0 ${hy0+54+14*P.smile} 24 ${hy0+54}" stroke="#d8c3ff" stroke-width="5" fill="none"/>`;
 // eyes lowered (half-closed lids)
 const lk=(P.look||0)*6,bk=((t*.27+.3)%1)<.045;[-32,32].forEach(ex2=>{s+=bk?`<path d="M${ex2-20} ${hy0-4} Q${ex2} ${hy0+4} ${ex2+20} ${hy0-4}" stroke="${INK}" stroke-width="5" fill="none"/>`:`<path d="M${ex2-20} ${hy0-8} Q${ex2} ${hy0+6} ${ex2+20} ${hy0-8}" fill="#f4ecff" ${S(4)}/><circle cx="${ex2+lk}" cy="${hy0-1}" r="6" fill="${INK}"/>`;s+=`<path d="M${ex2-22} ${hy0-10} Q${ex2} ${hy0-20} ${ex2+22} ${hy0-10}" stroke="${INK}" stroke-width="6" fill="none"/>`});
 s+=`<path d="M-50 ${hy0-42} Q-30 ${hy0-50} -12 ${hy0-42} M12 ${hy0-42} Q30 ${hy0-50} 50 ${hy0-42}" stroke="#0d0b22" stroke-width="8" fill="none"/>`;
 s+=`<path d="M0 ${hy0-36} V${hy0-62}" stroke="#e8e0ff" stroke-width="6"/>`; // tilak line
 s+=`<path d="M-86 ${hy0-20} Q-100 ${hy0-90} -60 ${hy0-110} L60 ${hy0-110} Q100 ${hy0-90} 86 ${hy0-20}" fill="#22205a" ${S(5)}/>`;
 s+=crown(0,hy0-96,74);
 s+=`<circle cx="-86" cy="${hy0+10}" r="12" fill="${GOLD}" ${S(3)}/><circle cx="86" cy="${hy0+10}" r="12" fill="${GOLD}" ${S(3)}/>`;
 return s+'</g>'}
// giant crow (Shani's vahana), gliding
function crow(x,y,sc,t,fl=1){const w=Math.sin(t*2.2)*.35;let s=`<g transform="translate(${x},${y}) scale(${sc*fl},${sc})">`;
 const wing=(k)=>`<path d="M-40 0 Q${-180} ${-120+k*160} ${-420} ${-60+k*240} Q-260 ${40+k*80} -40 60Z" fill="#14122a" ${S(6)}/><path d="M-120 10 Q-240 ${-20+k*120} -380 ${-30+k*220}" stroke="#3a3466" stroke-width="6" fill="none"/>`;
 s+=`<g transform="scale(1,1)">${wing(w)}</g><ellipse cx="40" cy="30" rx="170" ry="70" fill="#1a1733" ${S(6)}/><circle cx="210" cy="-10" r="58" fill="#1a1733" ${S(6)}/><path d="M258 -20 L330 0 L258 14Z" fill="#7a6a5a" ${S(4)}/><circle cx="222" cy="-22" r="10" fill="#e9d36a"/><path d="M-120 40 L-260 70 L-240 20Z" fill="#14122a" ${S(5)}/>`;
 s+=`<g transform="scale(-1,1) translate(-80,0)" opacity=".9">${wing(-w*.8)}</g>`;
 return s+'</g>'}
// King Dasharatha: wheat skin, white moustache, gold crown, red-gold robe. P: draw (bow pull 0..1), bowDown, fold (hands joined), talk
function dasharatha(x,y,sc,t,P={}){const br=Math.sin(t*1.7)*2,o=P.talk||0,fl=P.flip?-1:1,dr=P.draw||0,fo=P.fold||0;
 const skin='#e2a877',sk2='#c98a5a',robe='#b8342f',robe2='#7d1f2a';
 let s=`<g transform="translate(${x},${y}) scale(${sc*fl},${sc})">`;
 s+=`<path d="M-110 ${-30+br} Q-150 180 -130 430 L130 430 Q150 180 110 ${-30+br} Q0 ${-80+br} -110 ${-30+br}Z" fill="${robe}" ${S(7)}/><path d="M-110 ${-30+br} L90 300" stroke="${GOLD}" stroke-width="16"/><path d="M-110 ${80} Q0 120 110 80" stroke="${GOLD}" stroke-width="10" fill="none"/><path d="M-60 300 Q0 330 60 300" stroke="${robe2}" stroke-width="18" fill="none"/>`;
 const hy0=-140+br;
 // bow
 const bowOn=P.bow!==false&&fo<.5;
 if(bowOn){const bx=P.bowDown?40:190,by=P.bowDown?260:hy0+110,rot=P.bowDown?80:0;
  const pull=dr*200;
  s+=`<g transform="translate(${bx},${by}) rotate(${rot})"><path d="M0 -230 Q90 0 0 230" fill="none" stroke="${INK}" stroke-width="22" stroke-linecap="round"/><path d="M0 -230 Q90 0 0 230" fill="none" stroke="${GOLD}" stroke-width="12" stroke-linecap="round"/>`+
  `<path d="M0 -230 L${f1(-pull)} 0 L0 230" stroke="#f3ede0" stroke-width="3" fill="none"/>`+(dr>.05?`<path d="M${f1(-pull)} 0 L190 0" stroke="${INK}" stroke-width="9"/><path d="M${f1(-pull)} 0 L190 0" stroke="#e8d7a8" stroke-width="5"/><path d="M190 -14 L232 0 L190 14Z" fill="#ffe08a" ${S(3)}/>${glow(210,0,60,'goldg',.8)}`:'')+`</g>`;
  if(!P.bowDown){// arms: front arm holds bow, back arm pulls string
   s+=`<path d="M80 ${-10+br} Q140 ${hy0+110} 185 ${hy0+110}" stroke="${INK}" stroke-width="42" fill="none" stroke-linecap="round"/><path d="M80 ${-10+br} Q140 ${hy0+110} 185 ${hy0+110}" stroke="${skin}" stroke-width="30" fill="none" stroke-linecap="round"/><circle cx="190" cy="${hy0+110}" r="22" fill="${skin}" ${S(5)}/>`;
   const px=190-dr*200;s+=`<path d="M-80 ${-10+br} Q${f1(px-60)} ${hy0+150} ${f1(px)} ${hy0+110}" stroke="${INK}" stroke-width="42" fill="none" stroke-linecap="round"/><path d="M-80 ${-10+br} Q${f1(px-60)} ${hy0+150} ${f1(px)} ${hy0+110}" stroke="${skin}" stroke-width="30" fill="none" stroke-linecap="round"/><circle cx="${f1(px)}" cy="${hy0+110}" r="22" fill="${skin}" ${S(5)}/>`}
 }
 if(fo>=.5||P.bowDown){// joined palms in front of chest
  const k=fo>=.5?1:0;const jx=mix(60,0,k),jy=mix(120,40,k);
  s+=`<path d="M-90 ${-10+br} Q-60 90 ${jx-14} ${jy+br}" stroke="${INK}" stroke-width="42" fill="none" stroke-linecap="round"/><path d="M-90 ${-10+br} Q-60 90 ${jx-14} ${jy+br}" stroke="${skin}" stroke-width="30" fill="none" stroke-linecap="round"/><path d="M90 ${-10+br} Q60 90 ${jx+14} ${jy+br}" stroke="${INK}" stroke-width="42" fill="none" stroke-linecap="round"/><path d="M90 ${-10+br} Q60 90 ${jx+14} ${jy+br}" stroke="${skin}" stroke-width="30" fill="none" stroke-linecap="round"/>`;
  if(k)s+=`<path d="M${jx-18} ${jy+br+20} Q${jx-22} ${jy+br-50} ${jx} ${jy+br-62} Q${jx+22} ${jy+br-50} ${jx+18} ${jy+br+20}Z" fill="${skin}" ${S(5)}/>`}
 s+=`<rect x="-26" y="${hy0+60}" width="52" height="46" fill="${skin}" ${S(5)}/><path d="M-66 ${hy0+104} Q0 ${hy0+150} 66 ${hy0+104}" stroke="${GOLD}" stroke-width="12" fill="none"/><circle cx="0" cy="${hy0+140}" r="12" fill="#2f9fd0" ${S(3)}/>`;
 s+=`<ellipse cx="0" cy="${hy0}" rx="80" ry="94" fill="${skin}" ${S(7)}/><ellipse cx="28" cy="${hy0-28}" rx="26" ry="34" fill="#f3c69a" opacity=".5"/>`;
 // white beard + moustache (older king)
 s+=`<path d="M-58 ${hy0+20} Q-48 ${hy0+110} 0 ${hy0+122} Q48 ${hy0+110} 58 ${hy0+20} Q30 ${hy0+66} 0 ${hy0+62} Q-30 ${hy0+66} -58 ${hy0+20}Z" fill="#efe9dd" ${S(4)}/>`;
 s+=mouth(0,hy0+50,24,o);
 s+=`<path d="M-40 ${hy0+40} Q-20 ${hy0+28} 0 ${hy0+40} Q20 ${hy0+28} 40 ${hy0+40}" stroke="#efe9dd" stroke-width="12" fill="none" stroke-linecap="round"/>`;
 const lk=(P.look||0)*5,bk=((t*.31)%1)<.045;[-30,30].forEach(ex2=>{s+=bk?`<path d="M${ex2-16} ${hy0-5} Q${ex2} ${hy0+1} ${ex2+16} ${hy0-5}" stroke="${INK}" stroke-width="5" fill="none"/>`:`<ellipse cx="${ex2}" cy="${hy0-6}" rx="16" ry="11" fill="#fff" ${S(4)}/><circle cx="${ex2+lk}" cy="${hy0-5}" r="6.5" fill="${INK}"/>`});
 s+=P.fierce?`<path d="M-52 ${hy0-34} L-12 ${hy0-24} M12 ${hy0-24} L52 ${hy0-34}" stroke="#efe9dd" stroke-width="9"/>`:`<path d="M-50 ${hy0-32} Q-30 ${hy0-40} -12 ${hy0-30} M12 ${hy0-30} Q30 ${hy0-40} 50 ${hy0-32}" stroke="#efe9dd" stroke-width="9" fill="none"/>`;
 s+=`<path d="M-8 ${hy0-30} V${hy0-56} M8 ${hy0-30} V${hy0-56}" stroke="#d84a2a" stroke-width="5"/>`;
 s+=`<path d="M-82 ${hy0-10} Q-96 ${hy0-80} -58 ${hy0-100} L58 ${hy0-100} Q96 ${hy0-80} 82 ${hy0-10}" fill="#efe9dd" ${S(5)}/>`;
 s+=crown(0,hy0-88,78);
 return s+'</g>'}
// sage Vasishtha (bust): long white beard, saffron, jata
function vasishtha(x,y,sc,t,P={}){const o=P.talk||0,br=Math.sin(t*1.4)*2,sh=P.shake?Math.sin(t*7)*6:0;let s=`<g transform="translate(${x},${y}) scale(${sc})">`;
 s+=`<path d="M-200 420 Q-190 60 0 30 Q190 60 200 420Z" fill="#d9822b" ${S(7)}/><path d="M-150 120 Q0 200 150 120" stroke="#8a4a1a" stroke-width="14" fill="none"/>${[0,1,2,3,4,5,6].map(i=>`<circle cx="${-90+i*30}" cy="${150+Math.sin(i*.9)*18}" r="10" fill="#6a3a1a" ${S(3)}/>`).join('')}`;
 s+=`<g transform="rotate(${sh*.4} 0 -90)"><ellipse cx="0" cy="${-90+br}" rx="88" ry="100" fill="#e2a877" ${S(7)}/>`;
 s+=`<path d="M-120 ${-150+br} Q-110 ${-260+br} 0 ${-270+br} Q110 ${-260+br} 120 ${-150+br} Q90 ${-190+br} 0 ${-196+br} Q-90 ${-190+br} -120 ${-150+br}Z" fill="#f3ede0" ${S(5)}/><ellipse cx="0" cy="${-280+br}" rx="58" ry="46" fill="#f3ede0" ${S(5)}/>`;
 s+=`<path d="M-80 ${-70+br} Q-90 ${130+br} 0 ${170+br} Q90 ${130+br} 80 ${-70+br} Q40 ${-20+br} 0 ${-24+br} Q-40 ${-20+br} -80 ${-70+br}Z" fill="#f3ede0" ${S(5)}/>`;
 s+=mouth(0,-46+br,24,o);
 s+=`<path d="M-44 ${-56+br} Q-22 ${-70+br} 0 ${-56+br} Q22 ${-70+br} 44 ${-56+br}" stroke="#f3ede0" stroke-width="13" fill="none" stroke-linecap="round"/>`;
 [-32,32].forEach(ex2=>{s+=`<path d="M${ex2-16} ${-104+br} Q${ex2} ${-94+br} ${ex2+16} ${-104+br}" stroke="${INK}" stroke-width="6" fill="none"/>`});
 s+=`<path d="M-56 ${-124+br} Q-30 ${-138+br} -10 ${-124+br} M10 ${-124+br} Q30 ${-138+br} 56 ${-124+br}" stroke="#f3ede0" stroke-width="11" fill="none"/><path d="M-30 ${-150+br} H30 M-30 ${-142+br} H30 M-30 ${-134+br} H30" stroke="#f3ede0" stroke-width="4"/><circle cx="0" cy="${-140+br}" r="7" fill="#d84a2a"/>`;
 return s+'</g></g>'}
// court astrologer (bust) with palm-leaf chart
function jyotishi(x,y,sc,t,P={}){const o=P.talk||0,br=Math.sin(t*1.5)*2;let s=`<g transform="translate(${x},${y}) scale(${sc})">`;
 s+=`<path d="M-190 420 Q-180 70 0 40 Q180 70 190 420Z" fill="#f0e2c0" ${S(7)}/><path d="M-60 40 L0 200 L60 40" fill="#e8c98a" ${S(4)}/>`;
 s+=`<ellipse cx="0" cy="${-70+br}" rx="84" ry="96" fill="#c98a5a" ${S(7)}/><path d="M-86 ${-90+br} Q-80 ${-190+br} 0 ${-190+br} Q80 ${-190+br} 86 ${-90+br} Q60 ${-150+br} 0 ${-150+br} Q-60 ${-150+br} -86 ${-90+br}Z" fill="#2a2030" ${S(4)}/><path d="M0 ${-190+br} q20 -40 50 -30" stroke="#2a2030" stroke-width="12" fill="none"/>`;
 s+=mouth(0,-30+br,22,o);const bkj=((t*.29+.6)%1)<.045;[-30,30].forEach(ex2=>{s+=bkj?`<path d="M${ex2-15} ${-80+br} H${ex2+15}" stroke="${INK}" stroke-width="5"/>`:`<ellipse cx="${ex2}" cy="${-80+br}" rx="15" ry="10" fill="#fff" ${S(4)}/><circle cx="${ex2}" cy="${-78+br}" r="6" fill="${INK}"/>`});
 s+=`<path d="M-48 ${-104+br} Q-30 ${-116+br} -12 ${-102+br} M12 ${-102+br} Q30 ${-116+br} 48 ${-104+br}" stroke="#2a2030" stroke-width="9" fill="none"/><path d="M-30 ${-128+br} H30" stroke="#f3ede0" stroke-width="6"/><circle cx="0" cy="${-128+br}" r="6" fill="#d84a2a"/>`;
 // palm leaf
 s+=`<g transform="translate(60 230) rotate(-12)"><rect x="-150" y="-28" width="300" height="56" rx="10" fill="#e6c27a" ${S(5)}/>${[0,1,2].map(i=>`<path d="M-130 ${-14+i*14} H130" stroke="#7a4a1a" stroke-width="3" stroke-dasharray="${8+i*3} 6"/>`).join('')}<circle cx="-110" cy="0" r="6" fill="${INK}"/><circle cx="110" cy="0" r="6" fill="${INK}"/></g>`;
 return s+'</g>'}
// golden chariot with swan-white horses
function chariot(x,y,sc,t,P={}){const gal=P.gallop??1,fl=P.flip?-1:1;let s=`<g transform="translate(${x},${y}) scale(${sc*fl},${sc})">`;
 // horses (2 visible, offset)
 const horse=(hx,hy,ph,col)=>{const k=Math.sin(t*9*gal+ph)*gal;let h=`<g transform="translate(${hx},${hy})">`;
  const leg=(lx,a)=>`<path d="M${lx} 40 L${f1(lx+Math.sin(a)*40)} 120 L${f1(lx+Math.sin(a)*40+Math.sin(a+.8)*30)} 170" stroke="${INK}" stroke-width="20" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M${lx} 40 L${f1(lx+Math.sin(a)*40)} 120 L${f1(lx+Math.sin(a)*40+Math.sin(a+.8)*30)} 170" stroke="${col}" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  h+=leg(-90,k*.9)+leg(-60,-k*.9)+leg(80,-k)+leg(110,k);
  h+=`<ellipse cx="10" cy="20" rx="140" ry="62" fill="${col}" ${S(6)}/><path d="M110 0 Q150 ${-90+k*8} 190 ${-120+k*8}" stroke="${INK}" stroke-width="66" stroke-linecap="round" fill="none"/><path d="M110 0 Q150 ${-90+k*8} 190 ${-120+k*8}" stroke="${col}" stroke-width="52" stroke-linecap="round" fill="none"/>`;
  h+=`<ellipse cx="225" cy="${-118+k*8}" rx="62" ry="32" transform="rotate(25 225 ${-118+k*8})" fill="${col}" ${S(6)}/><circle cx="215" cy="${-132+k*8}" r="6" fill="${INK}"/><path d="M150 ${-110+k*8} Q130 ${-60+k*8} 120 -10" stroke="${GOLD}" stroke-width="16" fill="none"/><path d="M-130 10 Q-190 ${30+k*20} -220 ${90+k*20}" stroke="#e8e0f0" stroke-width="18" fill="none" stroke-linecap="round"/>`;
  h+=`<path d="M190 ${-155+k*8} l-14 -30 l24 10z" fill="${col}" ${S(4)}/><path d="M-40 -30 Q10 -45 60 -30" stroke="${GOLD}" stroke-width="12" fill="none"/>`;
  return h+'</g>'};
 s+=horse(300,-40,1.3,'#dcd6ea')+`<path d="M180 -20 L-60 30" stroke="${GOLD2}" stroke-width="12"/>`+horse(380,10,0,'#f7f4fb');
 // car
 s+=`<path d="M-330 -40 Q-340 120 -250 160 L60 160 Q120 120 110 -40Z" fill="${GOLD}" ${S(7)}/><path d="M-310 20 H90 M-300 80 H80" stroke="${GOLD2}" stroke-width="10"/>${[0,1,2,3,4].map(i=>`<circle cx="${-270+i*80}" cy="50" r="14" fill="#c0392b" ${S(3)}/>`).join('')}`;
 // wheel
 const wr=t*4*gal;s+=`<g transform="translate(-160 170) rotate(${f1(wr*57.3)})"><circle r="95" fill="none" stroke="${INK}" stroke-width="26"/><circle r="95" fill="none" stroke="${GOLD}" stroke-width="16"/>${[0,1,2,3,4,5,6,7].map(i=>`<path d="M0 0 L${f1(Math.cos(i*.785)*90)} ${f1(Math.sin(i*.785)*90)}" stroke="${GOLD2}" stroke-width="9"/>`).join('')}<circle r="20" fill="${GOLD}" ${S(5)}/></g>`;
 // flag + umbrella
 s+=`<path d="M-320 -40 V-420" stroke="${INK}" stroke-width="12"/><path d="M-320 -420 Q-230 ${-400+Math.sin(t*6)*20} -150 ${-410+Math.sin(t*6+1)*24} L-320 -340Z" fill="#e0482a" ${S(5)}/>`;
 // bells
 s+=[0,1,2].map(i=>`<path d="M${-260+i*120} 160 v24" stroke="${GOLD2}" stroke-width="4"/><circle cx="${-260+i*120}" cy="${192+Math.sin(t*10+i)*3}" r="11" fill="${GOLD}" ${S(3)}/>`).join('');
 return s+'</g>'}
// earth arc at the bottom; P.dry 0..1 = famine (cracked, brown)
function earth(t,P={}){const d=P.dry||0,y=P.y??1650;const g=d>.5?'#8a5a2a':'#3f8a4a',g2=d>.5?'#5a3a1a':'#2a5f3a';
 let s=`<path d="M-200 ${y+80} Q540 ${y-140} 1280 ${y+80} L1280 2000 L-200 2000Z" fill="${g}" ${S(7)}/><path d="M-200 ${y+150} Q540 ${y-40} 1280 ${y+150}" stroke="${g2}" stroke-width="30" fill="none" opacity=".6"/>`;
 if(d>0){for(let i=0;i<14;i++){const x=R(i*5)*1080,yy=y+40+R(i*9)*240;s+=`<path d="M${f1(x)} ${f1(yy)} l${f1(30+R(i)*40)} ${f1(-10+R(i*2)*30)} l${f1(-10+R(i*3)*30)} ${f1(30)} M${f1(x+20)} ${f1(yy+5)} l${f1(-30)} ${f1(25)}" stroke="#2a1a0a" stroke-width="5" fill="none" opacity="${d}"/>`}}
 return s}
// Ayodhya court backdrop
function court(t){let s=`<rect x="-1200" width="3480" height="1920" fill="#3a1f2f"/><rect x="-1200" y="0" width="3480" height="1920" fill="url(#courtg)"/>`;
 for(let i=0;i<4;i++){const x=90+i*300;s+=`<rect x="${x-40}" y="380" width="80" height="1200" fill="#c99a5a" ${S(6)}/><path d="M${x-70} 380 H${x+70} L${x+50} 340 H${x-50}Z" fill="${GOLD}" ${S(5)}/><rect x="${x-60}" y="1580" width="120" height="50" fill="${GOLD2}" ${S(5)}/>`}
 for(let i=0;i<3;i++){const x=240+i*300;s+=`<path d="M${x-110} 600 Q${x} 420 ${x+110} 600" fill="none" stroke="${GOLD}" stroke-width="14"/>`}
 for(let i=0;i<3;i++){const x=240+i*300,fl=Math.sin(t*9+i)*4;s+=`<path d="M${x} 760 v60" stroke="${GOLD2}" stroke-width="4"/><path d="M${x-30} 820 h60 l-10 26 h-40z" fill="${GOLD}" ${S(4)}/>${glow(x,800,90,'goldg',.7)}<path d="M${x} ${790+fl} q-10 20 0 30 q10 -10 0 -30" fill="#ffd27a"/>`}
 s+=`<rect x="-1200" y="1600" width="3480" height="320" fill="#5a2a2a"/><path d="M-1200 1600 H2280" stroke="${GOLD}" stroke-width="10"/>`;
 return s}
function throne(x,y,sc){return `<g transform="translate(${x},${y}) scale(${sc})"><path d="M-230 -420 Q0 -560 230 -420 L230 200 L-230 200Z" fill="${GOLD}" ${S(7)}/><path d="M-170 -380 Q0 -480 170 -380 L170 120 L-170 120Z" fill="#8e2a3a" ${S(5)}/><rect x="-260" y="160" width="520" height="90" rx="20" fill="${GOLD2}" ${S(6)}/></g>`}
// planet path on the zodiac ring (12 signs)
function zodiac(cx,cy,r,t,o={}){let s=`<g opacity="${o.op??1}"><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${GOLD}" stroke-width="4" opacity=".6"/><circle cx="${cx}" cy="${cy}" r="${r-60}" fill="none" stroke="${GOLD}" stroke-width="2" opacity=".35"/>`;
 for(let i=0;i<12;i++){const a=i*Math.PI/6-Math.PI/2;s+=`<path d="M${f1(cx+Math.cos(a)*(r-60))} ${f1(cy+Math.sin(a)*(r-60))} L${f1(cx+Math.cos(a)*r)} ${f1(cy+Math.sin(a)*r)}" stroke="${GOLD}" stroke-width="3" opacity=".6"/>`;
  const am=a+Math.PI/12,hi=o.hi===i;s+=`<circle cx="${f1(cx+Math.cos(am)*(r-30))}" cy="${f1(cy+Math.sin(am)*(r-30))}" r="${hi?14:7}" fill="${hi?GOLD:'#fff6d8'}" opacity="${hi?1:.5}"/>`}
 return s+'</g>'}
