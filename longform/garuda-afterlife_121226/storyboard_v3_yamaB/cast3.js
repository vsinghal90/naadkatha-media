// cast3: Garuda after-death (womb part 2). Same ink storybook style as cast.js.
const YAMA='#2e4a8c',YAMA2='#2c4680',DOOT='#3a3550',DOOT2='#2a2640',SOUL='#cfe9f5',GLOWB='#9fd3f0';
function glowDef(){return `<radialGradient id="soulg"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".4" stop-color="${GLOWB}" stop-opacity=".5"/><stop offset="1" stop-color="${GLOWB}" stop-opacity="0"/></radialGradient>
<linearGradient id="road" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8b36a"/><stop offset="1" stop-color="#b5533c"/></linearGradient>
<linearGradient id="riverg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a2a3a"/><stop offset="1" stop-color="#2a1424"/></linearGradient>
<linearGradient id="snowg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a6a9a"/><stop offset="1" stop-color="#cfe3f0"/></linearGradient>
<linearGradient id="hallg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#02090C"/><stop offset="1" stop-color="#0E3a44"/></linearGradient><linearGradient id="brandg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#02090C"/><stop offset=".6" stop-color="#04141A"/><stop offset="1" stop-color="#0E5C66"/></linearGradient>`}
// the thumb-size being. parts: 0..10 how much of the pinda body is formed (10 = full). o.look: turn head back.
function soulFig(x,y,sc,t,o={}){const f=o.parts??10,bob=Math.sin(t*2.2)*6,on=k=>f>=k?1:.18,look=o.look?-1:1,bl=((t*.33)%1)<.05;
 const body=o.pinda?'#e8c88a':SOUL;const dash=k=>f>=k?'':' fill-opacity="0" stroke-dasharray="10 12" stroke="#f3e4c8"';
 return `<g transform="translate(${x},${y+bob}) scale(${sc*look},${sc})">
 <circle cx="0" cy="-40" r="${190+Math.sin(t*3)*8}" fill="url(#soulg)" opacity="${o.glow??.9}"/>
 <path d="M-26 70 L-30 150 M26 70 L30 150" stroke="${body}" stroke-width="26" stroke-linecap="round" opacity="${on(9)}"/>
 <path d="M-26 70 L-30 150 M26 70 L30 150" fill="none" ${S(5)} opacity="${on(9)*.8}"/>
 <path d="M-46 -30 Q-56 40 -36 80 L36 80 Q56 40 46 -30 Q0 -44 -46 -30Z" fill="${body}" ${S(5)}${dash(4)} opacity="${f>=4?1:.7}"/>
 ${f>=3?`<path d="M-8 -4 q-12 -14 0 -18 q8 -2 8 6 q0 -8 8 -6 q12 4 0 18 l-8 8z" fill="${TERRA}" opacity=".85"/>`:''}
 ${f>=5?`<circle cx="0" cy="40" r="5" fill="${INK}" opacity=".6"/>`:''}
 <path d="M-44 -24 Q-74 20 -70 60 M44 -24 Q74 20 70 60" fill="none" stroke="${body}" stroke-width="20" stroke-linecap="round" opacity="${on(2)}"/>
 <rect x="-16" y="-58" width="32" height="30" rx="10" fill="${body}" ${S(4)}${dash(2)} opacity="${f>=2?1:.7}"/>
 <circle cx="0" cy="-96" r="44" fill="${body}" ${S(5)}${dash(1)} opacity="${f>=1?1:.7}"/>
 ${f>=1?(o.sad?`<path d="M-22 -100 q8 6 14 0 M8 -100 q8 6 14 0" fill="none" ${S(4)}/><path d="M-10 -72 q10 -8 20 0" fill="none" ${S(4)}/>`:(bl?`<path d="M-22 -100 h14 M8 -100 h14" ${S(4)}/>`:`<circle cx="-14" cy="-100" r="6" fill="${INK}"/><circle cx="14" cy="-100" r="6" fill="${INK}"/><path d="M-10 -76 q10 6 20 0" fill="none" ${S(4)}/>`)):''}
 ${o.tears?`<path d="M-16 -88 q-3 10 0 16" stroke="#9fd3f0" stroke-width="5" fill="none"/>`:''}
 ${o.noose?`<path d="M0 -56 q-30 10 -40 0 q-10 -12 10 -16 q30 -4 30 16" fill="none" stroke="#7a5a3a" stroke-width="8"/>`:''}
 </g>`}
// messenger of Yama: dark, spiky hair, noose + rod; cartoon, not gore.
function yamadoot(x,y,sc,t,o={}){const sw=Math.sin(t*1.7+(o.ph||0))*4,bl=((t*.29+(o.ph||0))%1)<.05;
 return `<g transform="translate(${x},${y}) scale(${o.flip?-sc:sc},${sc})">
 <ellipse cx="0" cy="250" rx="150" ry="30" fill="${INK}" opacity=".3"/>
 <path d="M-40 140 L-50 245 M40 140 L50 245" stroke="${DOOT}" stroke-width="38" stroke-linecap="round"/><path d="M-40 140 L-50 245 M40 140 L50 245" fill="none" ${S(5)} opacity=".6"/>
 <path d="M-90 -20 Q-110 80 -70 150 L70 150 Q110 80 90 -20 Q0 -50 -90 -20Z" fill="${DOOT}" ${S()}/>
 <path d="M-70 150 L70 150 L60 110 L-60 110Z" fill="#6b3b24" ${S(5)}/>
 <path d="M90 -10 Q150 ${40+sw} 170 ${110+sw}" stroke="${DOOT}" stroke-width="30" stroke-linecap="round" fill="none"/>
 <path d="M170 ${-150+sw} L170 ${200+sw}" stroke="#6b3b24" stroke-width="16" stroke-linecap="round"/><path d="M170 ${-150+sw} L170 ${200+sw}" fill="none" ${S(4)} opacity=".7"/><circle cx="170" cy="${110+sw}" r="18" fill="${DOOT2}" ${S(4)}/>
 <path d="M-90 -10 Q-150 30 -160 90" stroke="${DOOT}" stroke-width="30" stroke-linecap="round" fill="none"/><circle cx="-162" cy="100" r="18" fill="${DOOT2}" ${S(4)}/>
 <path d="M-160 110 q-40 60 0 110 q50 30 60 -20 q4 -40 -40 -30" fill="none" stroke="#c9a05a" stroke-width="9"/>
 <rect x="-20" y="-70" width="40" height="40" rx="12" fill="${DOOT}" ${S(4)}/>
 <ellipse cx="0" cy="-120" rx="62" ry="66" fill="${DOOT}" ${S()}/>
 <path d="M-62 -140 l-20 -60 l40 30 l10 -60 l25 50 l20 -60 l15 60 l30 -40 l-5 70Z" fill="${DOOT2}" ${S(5)}/>
 ${bl?`<path d="M-34 -122 h22 M12 -122 h22" ${S(5)}/>`:`<circle cx="-22" cy="-122" r="11" fill="#f2c35b" ${S(3)}/><circle cx="22" cy="-122" r="11" fill="#f2c35b" ${S(3)}/><circle cx="-22" cy="-122" r="4" fill="${INK}"/><circle cx="22" cy="-122" r="4" fill="${INK}"/>`}
 <path d="M-36 -142 l24 8 M36 -142 l-24 8" ${S(6)}/>
 <path d="M-22 -86 q22 ${o.talk?10+Math.abs(Math.sin(t*9))*10:-6} 44 0" fill="${o.talk?INK:'none'}" ${S(5)}/>
 </g>`}
// Yama: blue-cloud skin, crown, earrings; seated (o.seat) or standing; o.four = four-armed welcoming form; o.kneel = washing feet
function yama(x,y,sc,t,o={}){const bl=((t*.27)%1)<.04,br=Math.sin(t*1.2)*3,talk=o.talk?Math.abs(Math.sin(t*8))*7:0;
 const crown=`<path d="M-62 -200 L-50 -270 L-25 -230 L0 -290 L25 -230 L50 -270 L62 -200Z" fill="${GOLD}" ${S(5)}/><circle cx="0" cy="-246" r="10" fill="${TERRA}" ${S(3)}/>`;
 const head=`<ellipse cx="0" cy="-150" rx="66" ry="74" fill="${YAMA}" ${S()}/>${crown}<circle cx="-66" cy="-140" r="12" fill="${GOLD}" ${S(3)}/><circle cx="66" cy="-140" r="12" fill="${GOLD}" ${S(3)}/>
  ${bl?`<path d="M-36 -152 h22 M14 -152 h22" ${S(5)}/>`:`<ellipse cx="-24" cy="-154" rx="9" ry="11" fill="#fff" ${S(3)}/><ellipse cx="24" cy="-154" rx="9" ry="11" fill="#fff" ${S(3)}/><circle cx="-23" cy="-152" r="5" fill="${INK}"/><circle cx="25" cy="-152" r="5" fill="${INK}"/>`}
  <path d="M-40 -178 q16 -8 30 0 M10 -178 q16 -8 30 0" fill="none" ${S(5)}/><path d="M0 -146 q-6 14 6 16" fill="none" ${S(4)}/>
  <path d="M-30 -112 q30 ${-4+talk} 60 0 q-30 ${o.smile?20:8} -60 0Z" fill="${talk>3?INK:'#2a2640'}"/><path d="M-36 -116 q36 -14 72 0" fill="none" stroke="#1c2a50" stroke-width="10" stroke-linecap="round"/>
  <path d="M-4 -190 v-22 M4 -190 v-22" stroke="#2EC8D0" stroke-width="4"/>`;
 const torso=`<path d="M-120 140 Q-130 20 -80 -50 L80 -50 Q130 20 120 140Z" fill="${YAMA}" ${S()}/><path d="M-80 -50 Q0 30 80 -50" fill="none" stroke="${GOLD}" stroke-width="14"/><path d="M-60 -40 Q0 60 60 -40" fill="none" stroke="${TERRA}" stroke-width="8"/>
  <path d="M-124 120 Q0 160 124 120 L140 250 Q0 290 -140 250Z" fill="${o.robe||'#a3382f'}" ${S()}/><rect x="-22" y="-80" width="44" height="40" rx="12" fill="${YAMA}" ${S(4)}/>`;
 const arm=(sx,ex,ey,item,w=30)=>`<path d="M${sx} -30 Q${(sx+ex)/2+(sx<0?-40:40)} ${(ey-30)/2} ${ex} ${ey}" stroke="${YAMA}" stroke-width="${w}" stroke-linecap="round" fill="none"/><circle cx="${ex}" cy="${ey}" r="${w*.62}" fill="${YAMA}" ${S(4)}/>${item}`;
 const conch=(x,y)=>`<path d="M${x-14} ${y-40} q40 10 20 50 q-20 20 -34 -6 q-6 -30 14 -44z" fill="#fbf3e1" ${S(4)}/>`;
 const disc=(x,y)=>`<g transform="translate(${x},${y-40}) rotate(${t*90})"><circle r="34" fill="${GOLD}" ${S(4)}/><circle r="12" fill="${TERRA}" ${S(3)}/>${[...Array(8)].map((_,i)=>`<path d="M0 -34 l6 -12 l-12 0z" transform="rotate(${i*45})" fill="${GOLD}" ${S(2)}/>`).join('')}</g>`;
 const mace=(x,y)=>`<path d="M${x} ${y} L${x} ${y-120}" stroke="#8a6a3a" stroke-width="12"/><circle cx="${x}" cy="${y-136}" r="30" fill="${GOLD}" ${S(4)}/>`;
 const rod=(x,y)=>`<path d="M${x} ${y+60} L${x} ${y-170}" stroke="#4a3a2a" stroke-width="14" stroke-linecap="round"/><path d="M${x-20} ${y-170} h40" ${S(10)}/>`;
 let arms;
 if(o.four){const w=Math.sin(t*1.5)*6;arms=arm(-80,-210,-150+w,conch(-210,-150+w),26)+arm(80,210,-150-w,disc(210,-150-w),26)+arm(-90,-180,40,mace(-180,40),26)+arm(90,150,10+w,`<path d="M140 ${10+w} q40 -30 70 -20" ${S(4)} fill="none"/>`,26)}
 else if(o.nam){const L=(d)=>`<path d="${d}" stroke="${INK}" stroke-width="40" stroke-linecap="round" fill="none"/><path d="${d}" stroke="#4a6cb0" stroke-width="30" stroke-linecap="round" fill="none"/>`;
  arms=L('M-86 -34 Q-130 50 -26 62')+L('M86 -34 Q130 50 26 62')+`<path d="M-70 40 l14 30 M70 40 l-14 30" stroke="${GOLD}" stroke-width="12"/><path d="M0 80 Q-34 40 -26 -6 Q-14 -44 0 -52 Q14 -44 26 -6 Q34 40 0 80Z" fill="#5a7cc0" ${S(5)}/><path d="M0 76 V-48" ${S(4)}/>`}
 else if(o.wash){arms=arm(-80,-190,170,'',30)+arm(80,-120,200,'',30)}
 else arms=arm(-80,-170,60,o.seat?rod(-170,60):rod(-170,60))+arm(80,170,40,o.noose?`<path d="M170 60 q40 60 0 110 q-50 30 -60 -20 q-4 -40 40 -30" fill="none" stroke="#c9a05a" stroke-width="9"/>`:'');
 const legs=o.wash?`<path d="M-90 250 Q-40 330 90 320 L200 330" fill="none" stroke="${o.robe||'#a3382f'}" stroke-width="70" stroke-linecap="round"/>`:o.seat?`<path d="M-120 250 Q-40 300 40 290 L60 340 M120 250 Q60 300 0 300" fill="none" stroke="${o.robe||'#a3382f'}" stroke-width="60" stroke-linecap="round"/>`:`<path d="M-50 260 L-60 400 M50 260 L60 400" stroke="${YAMA}" stroke-width="44" stroke-linecap="round"/><path d="M-90 410 h60 M30 410 h60" ${S(14)}/>`;
 return `<g transform="translate(${x},${y+br}) scale(${o.flip?-sc:sc},${sc})${o.wash?' rotate(-18)':''}">${o.halo?`<circle cx="0" cy="-60" r="${360+br*4}" fill="url(#lampg)" opacity="${o.halo}"/>`:''}${legs}${torso}${arms}${head}</g>`}
function umbrella(x,y,sc){return `<g transform="translate(${x},${y}) scale(${sc})"><path d="M0 0 V260" ${S(10)}/><path d="M-200 0 Q0 -150 200 0Z" fill="#f7f0e0" ${S()}/>${[-150,-75,0,75,150].map(d=>`<path d="M${d} ${-Math.abs(d)*.2} v28" ${S(5)}/><circle cx="${d}" cy="${30-Math.abs(d)*.2}" r="8" fill="${GOLD}" ${S(3)}/>`).join('')}</g>`}
function throne(x,y,sc,col=GOLD){return `<g transform="translate(${x},${y}) scale(${sc})"><path d="M-200 -360 Q0 -480 200 -360 L200 120 L-200 120Z" fill="${col}" ${S()}/><path d="M-160 -330 Q0 -420 160 -330 L160 60 L-160 60Z" fill="#a3382f" ${S(5)}/><rect x="-250" y="60" width="500" height="80" rx="16" fill="${col}" ${S()}/><path d="M-230 140 v120 M230 140 v120" ${S(18)}/></g>`}
function chitragupta(x,y,sc,t){const pen=Math.sin(t*6)*8,bl=((t*.31)%1)<.05;return `<g transform="translate(${x},${y}) scale(${sc})">
 <rect x="-260" y="120" width="520" height="40" rx="12" fill="#6b3b24" ${S(5)}/><path d="M-230 160 v100 M230 160 v100" ${S(14)}/>
 <path d="M-200 120 q200 -30 400 0 v-20 q-200 -30 -400 0z" fill="#fbf3e1" ${S(5)}/>${[0,1,2,3].map(i=>`<path d="M${-160+i*12} ${100-i*6} h${120-i*10}" ${S(3)} opacity=".4"/>`).join('')}
 <path d="M-130 120 Q-140 0 -80 -40 L80 -40 Q140 0 130 120Z" fill="${CREAM}" ${S()}/>
 <path d="M70 -20 Q120 40 ${60+pen} 100" stroke="${SKIN}" stroke-width="28" fill="none" stroke-linecap="round"/><path d="M${60+pen} 100 l30 -90" stroke="${INK}" stroke-width="6"/><path d="M${90+pen} 10 l14 -40 l-4 30z" fill="${TEAL}" ${S(3)}/>
 <rect x="-20" y="-70" width="40" height="36" rx="12" fill="${SKIN}" ${S(4)}/><ellipse cx="0" cy="-120" rx="60" ry="64" fill="${SKIN}" ${S()}/><path d="M-62 -140 Q-50 -200 0 -196 Q50 -200 62 -140 Q30 -170 0 -166 Q-30 -170 -62 -140Z" fill="${INK}"/>
 <path d="M-50 -176 Q0 -230 50 -176 L40 -150 Q0 -170 -40 -150Z" fill="${SAFF}" ${S(4)}/>
 ${bl?`<path d="M-30 -116 h18 M12 -116 h18" ${S(4)}/>`:`<path d="M-32 -112 q10 -8 20 0 M12 -112 q10 -8 20 0" fill="none" ${S(4)}/>`}<path d="M-12 -84 q12 6 24 0" fill="none" ${S(4)}/><path d="M-6 -150 v18 M6 -150 v18" stroke="#fff" stroke-width="4"/></g>`}
function suns(t,n=12){let s='';for(let i=0;i<n;i++){const x=160+i*145,y=150+Math.sin(i*1.7)*60,r=48+Math.sin(t*3+i)*4;s+=`<circle cx="${x}" cy="${y}" r="${r*1.8}" fill="url(#lampg)" opacity=".6"/><circle cx="${x}" cy="${y}" r="${r}" fill="${GOLD}" ${S(4)}/>`}return s}
function desert(t,o={}){return `<rect width="1920" height="1080" fill="${o.sky||'#04202a'}"/>${o.suns?suns(t):''}<path d="M0 620 Q480 580 960 610 T1920 600 V1080 H0Z" fill="url(#road)" ${S()}/><path d="M860 1080 Q930 800 950 620 L970 620 Q990 800 1060 1080Z" fill="#8a4a36" opacity=".5"/>${[200,520,1460,1700].map((x,i)=>`<path d="M${x} ${700+i*30} l20 -60 l10 40 l14 -30 l8 50" fill="none" ${S(5)}/>`).join('')}`}
function citiesPath(t,k,o={}){let s=`<path d="M160 900 C420 880 360 640 700 660 S1100 860 1300 600 S1640 300 1780 220" fill="none" stroke="${CREAM}" stroke-width="10" stroke-dasharray="4 26" stroke-linecap="round"/>`;
 const P=[[160,900],[260,880],[360,800],[420,700],[560,660],[700,660],[840,700],[980,770],[1100,760],[1220,680],[1300,600],[1400,500],[1500,420],[1600,340],[1690,280],[1780,220]];
 P.forEach(([x,y],i)=>{const on=i<k;s+=`<g transform="translate(${x},${y})"><rect x="-22" y="-40" width="44" height="40" fill="${on?GOLD:'#6a5a7a'}" ${S(4)}/><path d="M-28 -40 L0 -66 L28 -40Z" fill="${on?TERRA:'#4a3a5a'}" ${S(4)}/></g>`});
 if(o.soul){const i=Math.min(15,Math.max(0,k-1)),[x,y]=P[i];s+=soulFig(x,y-110,.45,t,{sad:1,noose:1})}
 return s}
function river(t,o={}){let w='';for(let i=0;i<6;i++){const y=560+i*80,ph=t*(1+i*.2);w+=`<path d="M0 ${y} ${[...Array(9)].map((_,j)=>`Q${j*240+120} ${y+Math.sin(ph+j)*18} ${(j+1)*240} ${y}`).join(' ')}" fill="none" stroke="#8a3a4a" stroke-width="6" opacity=".6"/>`}
 let sm_='';for(let i=0;i<6;i++){const k=((t*.2+i/6)%1);sm_+=`<circle cx="${200+i*300+Math.sin(k*5)*40}" cy="${560-k*300}" r="${40+k*80}" fill="#7a6a8a" opacity="${(.35*(1-k)).toFixed(2)}"/>`}
 return `<rect width="1920" height="1080" fill="#3a2a4a"/><path d="M0 520 H1920 V1080 H0Z" fill="url(#riverg)" ${S()}/>${w}${sm_}<path d="M0 520 Q960 500 1920 520" fill="none" ${S(8)}/>`}
function boat(x,y,sc,t,o={}){const r=Math.sin(t*1.6)*3;return `<g transform="translate(${x},${y}) rotate(${r}) scale(${sc})"><path d="M-260 0 Q0 90 260 0 L230 -30 L-230 -30Z" fill="#8a5a3a" ${S()}/><path d="M-200 -30 v-10 M200 -30 v-10" ${S(5)}/>
 ${o.man?`<g transform="translate(160,-40)"><path d="M-40 0 Q-46 -90 -20 -110 L20 -110 Q46 -90 40 0Z" fill="${TEAL}" ${S(5)}/><circle cx="0" cy="-140" r="34" fill="${SKIN}" ${S(5)}/><path d="M-30 -160 Q0 -190 30 -160Z" fill="${CREAM}" ${S(4)}/><path d="M30 -90 L120 120" stroke="#6b3b24" stroke-width="10"/><path d="M${o.talk?-10:-12} -128 q12 ${o.talk?8+Math.abs(Math.sin(t*9))*6:4} 24 0" fill="${o.talk?INK:'none'}" ${S(3)}/><circle cx="-10" cy="-146" r="4" fill="${INK}"/><circle cx="12" cy="-146" r="4" fill="${INK}"/></g>`:''}</g>`}
function cow(x,y,sc,t){const tl=Math.sin(t*3)*10;return `<g transform="translate(${x},${y}) scale(${sc})"><path d="M-130 -40 Q-140 -100 -60 -110 L90 -110 Q150 -100 140 -30 Q130 10 80 10 L-80 10 Q-130 10 -130 -40Z" fill="#fbf3e1" ${S()}/><circle cx="20" cy="-70" r="22" fill="${TERRA}" opacity=".7"/><path d="M-100 10 v70 M-60 10 v70 M60 10 v70 M100 10 v70" ${S(14)} stroke="#fbf3e1"/><path d="M-100 10 v70 M-60 10 v70 M60 10 v70 M100 10 v70" fill="none" ${S(4)} opacity=".6"/><path d="M140 -60 q30 ${30+tl} 20 70" fill="none" ${S(6)}/><g transform="translate(-150,-100)"><ellipse rx="50" ry="40" fill="#fbf3e1" ${S()}/><path d="M-20 -30 q-20 -40 -40 -40 M20 -30 q20 -40 40 -40" fill="none" ${S(8)}/><circle cx="-16" cy="-4" r="5" fill="${INK}"/><circle cx="16" cy="-4" r="5" fill="${INK}"/><ellipse cy="22" rx="26" ry="14" fill="#f2a0b0" ${S(4)}/></g></g>`}
function snow(t){let s='';for(let i=0;i<70;i++){const x=(i*137)%1920,y=((i*91+t*80*(1+i%3*.3))%1080);s+=`<circle cx="${x}" cy="${y}" r="${3+i%4}" fill="#fff" opacity=".85"/>`}return s}
function coldCity(t){return `<rect width="1920" height="1080" fill="url(#snowg)"/>${[[300,700,220],[640,640,300],[1000,700,260],[1340,620,320],[1680,700,240]].map(([x,y,h])=>`<g transform="translate(${x},${y})"><rect x="-90" y="${-h}" width="180" height="${h}" fill="#9ab8d8" ${S()}/><path d="M-110 ${-h} L0 ${-h-120} L110 ${-h}Z" fill="#e8f2fa" ${S()}/><rect x="-26" y="-90" width="52" height="90" rx="26" fill="#3a4a6a" ${S(5)}/></g>`).join('')}<path d="M0 760 Q960 700 1920 760 V1080 H0Z" fill="#f2f8fc" ${S()}/>${snow(t)}`}
function cityGates(t,hi){const g=(x,y,r,lab,on)=>`<g transform="translate(${x},${y}) rotate(${r})"><rect x="-80" y="-60" width="160" height="120" rx="10" fill="${on?GOLD:'#6a5a7a'}" ${S(6)}/><path d="M-40 60 V0 Q0 -46 40 0 V60" fill="${INK}" opacity=".7"/></g>${tx(lab,x+(x<960?-170:x>960?170:0),y+(y<540?-90:y>540?130:0),54,on?GOLD:CREAM)}`;
 return `<rect width="1920" height="1080" fill="${NIGHT}"/>${stars(t)}<rect x="560" y="140" width="800" height="800" fill="#4a3a5a" ${S(10)}/><rect x="620" y="200" width="680" height="680" fill="#5a4a6a" ${S(6)}/><circle cx="960" cy="540" r="${150+Math.sin(t*2)*6}" fill="url(#lampg)"/><path d="M900 600 v-120 l60 -50 l60 50 v120z" fill="${GOLD}" ${S(6)}/>
 ${g(960,140,0,'उत्तर',hi.includes('n'))}${g(1360,540,90,'पूरब',hi.includes('e'))}${g(960,940,180,'दक्षिण',hi.includes('s'))}${g(560,540,270,'पश्चिम',hi.includes('w'))}`}
function parijata(x,y,sc,t){let f='';for(let i=0;i<14;i++){const a=i*2.4,r=60+(i%4)*30;f+=`<g transform="translate(${Math.cos(a)*r*1.4},${-160+Math.sin(a)*r*.8})"><circle r="16" fill="#fff" ${S(3)}/><circle r="6" fill="${SAFF}"/></g>`}
 const fall=[0,1,2].map(i=>{const k=((t*.3+i/3)%1);return `<g transform="translate(${-60+i*60+Math.sin(k*8)*20},${-80+k*260})" opacity="${1-k}"><circle r="10" fill="#fff" ${S(2)}/><circle r="4" fill="${SAFF}"/></g>`}).join('');
 return `<g transform="translate(${x},${y}) scale(${sc})"><path d="M-14 120 Q-20 0 -6 -80 L6 -80 Q20 0 14 120Z" fill="#6b3b24" ${S(5)}/><ellipse cx="0" cy="-170" rx="190" ry="130" fill="#3f7a5a" ${S()}/>${f}${fall}</g>`}
function jewelRoad(t){let s=`<rect width="1920" height="1080" fill="url(#brandg)"/>${stars(t)}${mandala(960,380,1,t,.14)}<circle cx="960" cy="380" r="260" fill="url(#lampg)"/><path d="M700 1080 L930 440 L990 440 L1220 1080Z" fill="#fbf3e1" ${S()}/>`;
 for(let r=0;r<9;r++)for(let c=0;c<5;c++){const k=r/9,y=470+k*k*610,w=(60+k*500)/5,x=960-(30+k*250)+c*w*1.0+w/2;s+=`<circle cx="${x}" cy="${y}" r="${4+k*18}" fill="${['#2a9d8f','#e89a3c','#b5533c','#9fd3f0','#f2a0b0'][(r+c)%5]}" ${S(2)}/>`}
 return s+parijata(420,760,1.2,t)+parijata(1500,760,1.2,t+1)+parijata(640,560,.6,t+2)+parijata(1280,560,.6,t+3)}
function chariot(x,y,sc,t){const w=t*200;return `<g transform="translate(${x},${y}) scale(${sc})"><path d="M-160 -40 L160 -40 L130 -170 Q0 -230 -130 -170Z" fill="${GOLD}" ${S()}/><path d="M-100 -170 Q0 -300 100 -170" fill="#a3382f" ${S(5)}/>${[-100,100].map(dx=>`<g transform="translate(${dx},0) rotate(${w})"><circle r="56" fill="none" ${S(10)}/>${[0,45,90,135].map(a=>`<path d="M-56 0 H56" transform="rotate(${a})" ${S(5)}/>`).join('')}</g>`).join('')}${soulFig(0,-200,.45,t,{glow:.5})}</g>`}
function hall(t){let s=`<rect width="1920" height="1080" fill="url(#hallg)"/>${mandala(960,430,1.3,t,.16)}<circle cx="960" cy="420" r="520" fill="url(#lampg)" opacity=".7"/>`;
 for(let i=0;i<8;i++){const x=120+i*240;s+=`<rect x="${x-26}" y="150" width="52" height="720" fill="#0E4a54" ${S(6)}/><rect x="${x-8}" y="170" width="16" height="680" fill="${GOLD}" opacity=".35"/><rect x="${x-44}" y="130" width="88" height="34" fill="${GOLD}" ${S(5)}/>`}
 return s+`<path d="M0 860 H1920 V1080 H0Z" fill="#062a32" ${S()}/><path d="M0 870 H1920" stroke="${GOLD}" stroke-width="6" opacity=".6"/><path d="M0 130 H1920 V60 Q960 0 0 60Z" fill="${GOLD}" ${S()}/>`}
function kalash(x,y,sc,t,pour=0){let d='';if(pour){for(let i=0;i<5;i++){const k=((t*1.5+i/5)%1);d+=`<circle cx="${40+k*30}" cy="${-20+k*180}" r="7" fill="#9fd3f0" opacity="${1-k*.5}"/>`}}
 return `<g transform="translate(${x},${y}) scale(${sc}) rotate(${pour?40:0})"><path d="M-50 0 Q-70 60 -40 100 L40 100 Q70 60 50 0 Q30 -20 50 -40 L-50 -40 Q-30 -20 -50 0Z" fill="#c9862e" ${S(5)}/><path d="M-30 -40 Q0 -80 30 -40" fill="#3f7a5a" ${S(4)}/></g><g transform="translate(${x},${y})">${d}</g>`}
function waterPot(x,y,sc){return `<g transform="translate(${x},${y}) scale(${sc})"><ellipse cx="0" cy="0" rx="70" ry="60" fill="${TERRA}" ${S()}/><rect x="-36" y="-80" width="72" height="30" rx="10" fill="${TERRA}" ${S(5)}/><path d="M-50 0 q50 20 100 0" fill="none" stroke="${GOLD}" stroke-width="8"/></g>`}
function pindaPlate(x,y,sc,t,parts=0){let s=`<g transform="translate(${x},${y}) scale(${sc})"><ellipse rx="230" ry="70" fill="#3f7a5a" ${S()}/><ellipse rx="190" ry="52" fill="#5a9a6a"/>`;
 const P=[[-90,-20],[90,-20],[-30,10],[30,10]];P.forEach(([px,py],i)=>{s+=`<circle cx="${px}" cy="${py-24}" r="44" fill="${i<parts?['#f2c35b','#f2c35b','#8a7f9a','#e89a3c'][i]:'#e8d8b8'}" ${S(5)}/>`});return s+`</g>`}
function fireSmall(x,y,sc,t){let f='';for(let i=0;i<4;i++){const h=60+Math.sin(t*9+i*2)*16+(i%2)*20,xx=-45+i*30;f+=`<path d="M${xx-18} 0 Q${xx-12} ${-h*.5} ${xx} ${-h} Q${xx+12} ${-h*.5} ${xx+18} 0Z" fill="${i%2?SAFF:GOLD}" ${S(4)}/>`}return `<g transform="translate(${x},${y}) scale(${sc})"><circle cy="-30" r="110" fill="url(#lampg)"/>${f}${[0,1].map(r=>`<rect x="-70" y="${r*16}" width="140" height="14" rx="7" fill="#6b3b24" ${S(3)}/>`).join('')}</g>`}
function hut(x,y,sc){return `<g transform="translate(${x},${y}) scale(${sc})"><path d="M-200 0 L0 -160 L200 0Z" fill="#c9a05a" ${S()}/><path d="M-170 0 V180 M170 0 V180" ${S(12)}/><ellipse cx="0" cy="190" rx="220" ry="26" fill="${INK}" opacity=".2"/></g>`}
function person(x,y,sc,t,o={}){const bl=((t*.31+(o.ph||0))%1)<.05,col=o.col||TEAL,skin=o.skin||SKIN;
 return `<g transform="translate(${x},${y}) scale(${o.flip?-sc:sc},${sc})"><path d="M-70 200 Q-80 40 -50 0 L50 0 Q80 40 70 200Z" fill="${col}" ${S(5)}/>
 ${o.give?`<path d="M50 20 Q110 40 140 20" stroke="${skin}" stroke-width="24" fill="none" stroke-linecap="round"/>`:''}${o.sad?`<path d="M-50 20 Q-40 90 0 70" stroke="${skin}" stroke-width="22" fill="none" stroke-linecap="round"/>`:''}
 <rect x="-16" y="-30" width="32" height="34" rx="10" fill="${skin}" ${S(4)}/><circle cx="0" cy="-70" r="${o.old?48:46}" fill="${skin}" ${S(5)}/>
 ${o.old?`<path d="M-48 -80 Q-40 -126 0 -122 Q40 -126 48 -80" fill="#d8d2c6" ${S(4)}/>`:`<path d="M-48 -78 Q-40 -126 0 -122 Q40 -126 48 -78 Q20 -100 -48 -78Z" fill="${INK}"/>`}
 ${o.fem?`<path d="M-50 -80 Q-80 -10 -40 40" fill="none" stroke="${INK}" stroke-width="16"/>`:''}
 ${bl?`<path d="M-24 -72 h14 M10 -72 h14" ${S(4)}/>`:o.sad?`<path d="M-24 -74 q8 6 14 0 M10 -74 q8 6 14 0" fill="none" ${S(4)}/>`:`<circle cx="-16" cy="-72" r="5" fill="${INK}"/><circle cx="16" cy="-72" r="5" fill="${INK}"/>`}
 <path d="M-12 -48 q12 ${o.sad?-6:6} 24 0" fill="none" ${S(4)}/></g>`}
function familyCry(x,y,sc,t){return [[-260,0,TERRA,1],[-120,30,'#9a6aa0',0],[140,20,TEAL,1],[280,0,SAFF,0]].map(([dx,dy,c,f],i)=>person(x+dx*sc,y+dy*sc,sc*.9,t,{col:c,sad:1,fem:f,ph:i*.2})).join('')}
function houseIcon(x,y,sc){return `<g transform="translate(${x},${y}) scale(${sc})"><rect x="-140" y="-120" width="280" height="200" fill="${TERRA}" ${S()}/><path d="M-180 -110 L0 -260 L180 -110Z" fill="#a3382f" ${S()}/><rect x="-40" y="-10" width="80" height="90" fill="${INK}" opacity=".7"/><rect x="60" y="-80" width="50" height="50" fill="${GOLD}" ${S(4)}/></g>`}
// close-up: the good soul's feet on a footstool, Yama's blue hands pour water from a kalash
function washClose(t,p){const pour=sm(.1,.3,p);let d='';for(let i=0;i<9;i++){const k=((t*1.3+i/9)%1);d+=`<circle cx="${830+Math.sin(i*2)*30+k*40}" cy="${430+k*260}" r="${9-k*3}" fill="#bfe3ef" opacity="${(pour*(1-k*.4)).toFixed(2)}" ${S(2)}/>`}
 const petals=[0,1,2,3,4].map(i=>{const k=((t*.25+i/5)%1);return `<g transform="translate(${500+i*220+Math.sin(k*6+i)*40},${-40+k*1000}) rotate(${k*300})" opacity="${.9-k*.6}"><ellipse rx="16" ry="9" fill="#f2a0b0" ${S(2)}/></g>`}).join('');
 const foot=(x)=>`<path d="M${x-70} 560 Q${x-80} 470 ${x-40} 440 L${x+30} 440 Q${x+60} 520 ${x+170} 590 Q${x+200} 640 ${x+120} 650 L${x-60} 650 Q${x-90} 620 ${x-70} 560Z" fill="${SOUL}" ${S()}/>${[0,1,2,3,4].map(j=>`<circle cx="${x+120+j*-22}" cy="${616-j*6}" r="${15-j*1.5}" fill="${SOUL}" ${S(3)}/>`).join('')}`;
 const hand=(x,y,r)=>`<g transform="translate(${x},${y}) rotate(${r})"><path d="M-160 0 Q-60 -40 40 -30 L40 40 Q-60 50 -160 40Z" fill="${YAMA}" ${S()}/><rect x="-120" y="-34" width="30" height="76" rx="8" fill="${GOLD}" ${S(4)}/>${[0,1,2,3].map(j=>`<path d="M40 ${-24+j*18} q50 ${-6+j*4} 70 ${4+j*2}" stroke="${YAMA}" stroke-width="20" stroke-linecap="round" fill="none"/>`).join('')}</g>`;
 return `<rect width="1920" height="1080" fill="url(#hallg)"/><circle cx="960" cy="420" r="620" fill="url(#lampg)" opacity=".6"/>${petals}
 <rect x="560" y="640" width="800" height="90" rx="24" fill="${GOLD}" ${S()}/><path d="M600 730 v120 M1320 730 v120" ${S(16)}/>
 <ellipse cx="960" cy="900" rx="420" ry="70" fill="#c9862e" ${S()}/><ellipse cx="960" cy="890" rx="360" ry="44" fill="#9fd3f0"/>
 <circle cx="760" cy="560" r="260" fill="url(#soulg)" opacity=".7"/>${foot(700)}${foot(940)}
 ${d}<g transform="translate(${mix(900,840,pour)},${mix(300,330,pour)}) rotate(${mix(0,55,pour)})"><path d="M-70 0 Q-95 80 -55 130 L55 130 Q95 80 70 0 Q40 -26 70 -52 L-70 -52 Q-40 -26 -70 0Z" fill="#c9862e" ${S()}/><path d="M-40 -52 Q0 -100 40 -52" fill="#3f7a5a" ${S(4)}/></g>
 ${hand(1360,360+Math.sin(t*2)*6,200)}${hand(1300,560+Math.sin(t*2+1)*6,170)}`}
// Yama from behind, kneeling, head bowed, holding a kalash forward over the soul's feet
function yamaBackKneel(x,y,sc,t,p){const tilt=mix(0,48,sm(.1,.35,p)),bob=Math.sin(t*1.4)*3;let d='';
 for(let i=0;i<10;i++){const k=((t*1.4+i/10)%1);d+=`<circle cx="${-30+k*14}" cy="${-330+k*200}" r="${8-k*3}" fill="#bfe3ef" opacity="${(sm(.25,.4,p)*(1-k*.3)).toFixed(2)}" ${S(2)}/>`}
 return `<g transform="translate(${x},${y+bob}) scale(${sc})">
 <ellipse cx="0" cy="40" rx="260" ry="50" fill="${INK}" opacity=".25"/>
 <path d="M-230 40 Q-240 -60 -150 -90 L150 -90 Q240 -60 230 40Z" fill="#a3382f" ${S()}/>
 <path d="M-150 -80 Q-190 -220 -110 -300 L110 -300 Q190 -220 150 -80Z" fill="${YAMA}" ${S()}/>
 <path d="M-110 -300 Q-200 -330 -150 -420" stroke="${YAMA}" stroke-width="50" stroke-linecap="round" fill="none"/><path d="M110 -300 Q200 -330 150 -420" stroke="${YAMA}" stroke-width="50" stroke-linecap="round" fill="none"/>
 <path d="M-110 -300 Q0 -250 110 -300" fill="none" stroke="${GOLD}" stroke-width="14"/>
 <g transform="translate(-60,-470) rotate(${-tilt})"><path d="M-70 0 Q-95 80 -55 130 L55 130 Q95 80 70 0 Q40 -26 70 -52 L-70 -52 Q-40 -26 -70 0Z" fill="#c9862e" ${S()}/><path d="M-40 -52 Q0 -100 40 -52" fill="#3f7a5a" ${S(4)}/></g>
 <circle cx="-150" cy="-420" r="34" fill="${YAMA}" ${S(5)}/><circle cx="150" cy="-420" r="34" fill="${YAMA}" ${S(5)}/>
 <g transform="translate(0,${-330+sm(.05,.3,p)*30}) rotate(0)"><ellipse cx="0" cy="0" rx="78" ry="70" fill="#22264a" ${S()}/><path d="M-70 -30 L-60 -110 L-30 -70 L0 -130 L30 -70 L60 -110 L70 -30Z" fill="${GOLD}" ${S(5)}/><circle cx="-80" cy="20" r="12" fill="${GOLD}" ${S(3)}/><circle cx="80" cy="20" r="12" fill="${GOLD}" ${S(3)}/></g>
 <g transform="translate(-40,-300)">${d}</g></g>`}
function soulSeated(x,y,sc,t){const bl=((t*.33)%1)<.05;return `<g transform="translate(${x},${y}) scale(${sc})"><circle cx="0" cy="-60" r="230" fill="url(#soulg)" opacity=".9"/>
 <path d="M-40 60 L-50 170 M40 60 L50 170" stroke="${SOUL}" stroke-width="30" stroke-linecap="round"/><path d="M-80 172 h50 M30 172 h50" stroke="${SOUL}" stroke-width="26" stroke-linecap="round"/><path d="M-80 172 h50 M30 172 h50 M-40 60 L-50 170 M40 60 L50 170" fill="none" ${S(4)} opacity=".5"/>
 <path d="M-90 60 Q-100 -40 -56 -60 L56 -60 Q100 -40 90 60Z" fill="${SOUL}" ${S(5)}/><path d="M-56 -50 Q-90 10 -60 50 M56 -50 Q90 10 60 50" fill="none" stroke="${SOUL}" stroke-width="22" stroke-linecap="round"/>
 <path d="M-10 -10 q-14 -16 0 -20 q10 -2 10 6 q0 -8 10 -6 q14 4 0 20 l-10 8z" fill="${TERRA}" opacity=".85"/>
 <circle cx="0" cy="-110" r="50" fill="${SOUL}" ${S(5)}/>${bl?`<path d="M-24 -114 h14 M10 -114 h14" ${S(4)}/>`:`<path d="M-26 -112 q8 -6 14 0 M12 -112 q8 -6 14 0" fill="none" ${S(4)}/>`}<path d="M-12 -86 q12 8 24 0" fill="none" ${S(4)}/></g>`}
function washClose2(t,p){const tilt=mix(10,60,sm(.05,.3,p));let d='';
 for(let i=0;i<12;i++){const k=((t*1.5+i/12)%1);d+=`<circle cx="${930+k*30+Math.sin(i)*12}" cy="${400+k*330}" r="${10-k*4}" fill="#cfeaf5" opacity="${(sm(.2,.35,p)*(1-k*.3)).toFixed(2)}" ${S(2)}/>`}
 const foot=(x,fl)=>`<g transform="translate(${x},600) scale(${fl},1)"><path d="M-70 120 Q-90 -10 -60 -90 Q-30 -130 20 -120 Q70 -100 70 -20 Q70 80 50 130Z" fill="${SOUL}" ${S()}/>${[[-48,-128,20],[-12,-140,17],[20,-136,15],[46,-122,13],[64,-100,11]].map(([a,b,r])=>`<circle cx="${a}" cy="${b}" r="${r}" fill="${SOUL}" ${S(4)}/>`).join('')}</g>`;
 const petals=[0,1,2,3,4,5].map(i=>{const k=((t*.22+i/6)%1);return `<g transform="translate(${380+i*240+Math.sin(k*6+i)*40},${-40+k*900}) rotate(${k*300})" opacity="${.9-k*.5}"><ellipse rx="16" ry="9" fill="#f2a0b0" ${S(2)}/></g>`}).join('');
 return `<rect width="1920" height="1080" fill="url(#hallg)"/><circle cx="960" cy="480" r="600" fill="url(#lampg)" opacity=".6"/>${petals}
 <ellipse cx="960" cy="760" rx="460" ry="80" fill="#c9862e" ${S()}/><ellipse cx="960" cy="752" rx="400" ry="54" fill="#9fd3f0"/>
 <circle cx="960" cy="560" r="300" fill="url(#soulg)" opacity=".6"/>${foot(850,-1)}${foot(1070,1)}${d}
 <path d="M1980 230 Q1500 250 1180 330" stroke="${YAMA}" stroke-width="90" stroke-linecap="round" fill="none"/><path d="M1980 230 Q1500 250 1180 330" fill="none" ${S(6)} opacity=".0"/><rect x="1260" y="270" width="40" height="110" rx="10" fill="${GOLD}" ${S(4)} transform="rotate(-12 1280 325)"/>
 <g transform="translate(1020,330) rotate(${-tilt})"><path d="M-80 0 Q-105 90 -62 145 L62 145 Q105 90 80 0 Q46 -30 80 -60 L-80 -60 Q-46 -30 -80 0Z" fill="#c9862e" ${S()}/><path d="M-46 -60 Q0 -112 46 -60" fill="#3f7a5a" ${S(4)}/><path d="M-80 40 q80 20 160 0" fill="none" stroke="${GOLD}" stroke-width="8"/></g>
 <path d="M1150 300 q30 10 40 40 M1150 360 q30 0 50 20" stroke="${YAMA}" stroke-width="34" stroke-linecap="round" fill="none"/>`}
function yamaNamaste(x,y,sc,t){return yama(x,y,sc,t,{smile:1,nam:1})}

function mandala(x,y,sc,t,op=.15){let s='';for(let i=0;i<16;i++)s+=`<ellipse cx="0" cy="-150" rx="34" ry="110" fill="none" stroke="#2EC8D0" stroke-width="4" transform="rotate(${i*22.5})"/>`;for(let i=0;i<32;i++)s+=`<circle cx="0" cy="-300" r="10" fill="none" stroke="#2EC8D0" stroke-width="3" transform="rotate(${i*11.25})"/>`;
 return `<g transform="translate(${x},${y}) scale(${sc}) rotate(${t*3})" opacity="${op}"><circle r="320" fill="none" stroke="#2EC8D0" stroke-width="5"/><circle r="250" fill="none" stroke="#2EC8D0" stroke-width="3"/><circle r="60" fill="none" stroke="#2EC8D0" stroke-width="5"/>${s}</g>`}
function BRAND(t){return `<rect width="1920" height="1080" fill="url(#brandg)"/>${stars(t)}${mandala(960,540,1.4,t,.1)}`}
