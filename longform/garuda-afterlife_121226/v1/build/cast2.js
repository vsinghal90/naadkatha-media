// ---------- new cast + props for the full build
const BABY='#eaa985',BABY2='#d98e6a',SHIRT='#3f6aa0',VIO='#6b4a9a';
const tx=(s,x,y,sz,col=GOLD,w=800,anchor='middle',sw=6)=>{if(y>830&&sz<110)y=830;return `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="Baloo 2" font-weight="${w}" font-size="${sz}" fill="${col}" stroke="${INK}" stroke-width="${sw}" paint-order="stroke">${s}</text>`};
function baby(x,y,sc,t,o={}){const br=Math.sin(t*1.8)*3,bl=((t*.29)%1)<.05;const e=o.eyes||'closed';
 const eyes=e=='closed'||bl?`<path d="M-108 -84 q12 9 24 0 M-66 -92 q12 9 24 0" fill="none" ${S(5)}/>`
 : e=='cry'?`<path d="M-108 -90 l22 8 l-22 8 M-44 -98 l-22 8 l22 8" fill="none" ${S(5)}/>`
 : e=='wide'?`<circle cx="-96" cy="-86" r="14" fill="#fff" ${S(4)}/><circle cx="-56" cy="-94" r="14" fill="#fff" ${S(4)}/><circle cx="-98" cy="-86" r="7" fill="${INK}"/><circle cx="-58" cy="-94" r="7" fill="${INK}"/>`
 : `<ellipse cx="-96" cy="-86" rx="8" ry="10" fill="${INK}"/><ellipse cx="-56" cy="-94" rx="8" ry="10" fill="${INK}"/><circle cx="-93" cy="-90" r="3" fill="#fff"/><circle cx="-53" cy="-98" r="3" fill="#fff"/>`;
 const mouth=e=='cry'?`<ellipse cx="-74" cy="-40" rx="16" ry="${12+Math.abs(Math.sin(t*7))*6}" fill="${INK}"/>`:o.sad?`<path d="M-90 -36 q16 -10 32 0" fill="none" ${S(5)}/>`:`<path d="M-88 -44 q14 8 28 0" fill="none" ${S(5)}/>`;
 const hands=o.fold?`<g transform="translate(-96,${92+br}) rotate(-8) scale(1.15)"><path d="M-2 30 Q-26 10 -20 -24 Q-10 -54 -2 -58Z" fill="${BABY}" ${S(5)}/><path d="M2 30 Q26 10 20 -24 Q10 -54 2 -58Z" fill="${BABY}" ${S(5)}/></g>`
 : `<path d="M-30 10 Q-70 30 -60 70" fill="none" stroke="${BABY}" stroke-width="40" stroke-linecap="round"/><circle cx="-60" cy="74" r="22" fill="${BABY}" ${S(5)}/>`;
 return `<g transform="translate(${x},${y}) rotate(${o.rot||0}) scale(${sc})">
 ${o.glow!==0?`<circle r="${300+br*4}" fill="url(#lampg)" opacity="${o.glow??.8}"/>`:''}
 ${o.cord?`<path d="M30 60 Q140 120 220 40 T420 ${-40+Math.sin(t)*20}" fill="none" stroke="${GOLD}" stroke-width="10" opacity=".85"/>`:''}
 <path d="M-50 -10 Q50 -60 110 10 Q150 100 70 150 Q-20 185 -70 120 Q-110 50 -50 -10Z" fill="${BABY}" ${S()}/>
 <path d="M30 150 Q120 185 145 115 Q140 60 90 70 Q50 90 30 150Z" fill="${BABY}" ${S()}/>
 <ellipse cx="150" cy="140" rx="30" ry="20" fill="${BABY}" ${S(5)} transform="rotate(-20 150 140)"/>
 <circle cx="-40" cy="-80" r="${96+br}" fill="${BABY}" ${S()}/>
 <path d="M-60 -170 q10 -22 30 -16" fill="none" ${S(5)}/>
 <circle cx="0" cy="-74" r="16" fill="${BABY2}" ${S(4)}/>
 <ellipse cx="-112" cy="-60" rx="14" ry="9" fill="${TERRA}" opacity=".35"/>
 ${eyes}${mouth}
 ${o.tear?`<path d="M-100 ${-70+((t*60)%60)} q-8 14 0 20 q8 -6 0 -20Z" fill="#9fd3f0" ${S(3)}/><path d="M-58 ${-78+((t*60+30)%60)} q-8 14 0 20 q8 -6 0 -20Z" fill="#9fd3f0" ${S(3)}/>`:''}
 ${hands}</g>`}
function swaddle(x,y,sc,t,o={}){return `<g transform="translate(${x},${y}) scale(${sc})">
 <path d="M-150 60 Q-170 -60 -60 -90 Q120 -110 170 20 Q160 110 0 120 Q-140 120 -150 60Z" fill="${CREAM}" ${S()}/>
 <path d="M-120 40 Q0 0 150 30" fill="none" stroke="${TERRA}" stroke-width="12"/>
 <circle cx="-70" cy="-60" r="72" fill="${BABY}" ${S()}/>
 ${o.cry?`<path d="M-108 -70 l20 7 l-20 7 M-48 -70 l-20 7 l20 7" fill="none" ${S(5)}/><ellipse cx="-78" cy="-28" rx="16" ry="${10+Math.abs(Math.sin(t*7))*8}" fill="${INK}"/>
 <path d="M-170 -130 q-20 -20 -10 -40 M-190 -90 q-30 -6 -40 -24 M30 -140 q20 -20 10 -40" fill="none" ${S(6)} opacity="${.5+.5*Math.abs(Math.sin(t*7))}"/>`
 :`<path d="M-104 -66 q10 8 20 0 M-60 -66 q10 8 20 0" fill="none" ${S(5)}/><path d="M-86 -36 q10 6 20 0" fill="none" ${S(4)}/>`}
 <path d="M-110 -120 Q-70 -150 -30 -122" fill="none" ${S(5)}/></g>`}
function manBust(x,y,sc,t,o={}){const bl=((t*.33+.2)%1)<.04,br=Math.sin(t*1.3)*3;const e=o.eyes||'open';
 return `<g transform="translate(${x},${y}) scale(${o.flip?-sc:sc},${sc})">
 ${o.glow?`<circle cx="0" cy="-60" r="${260+br*3}" fill="url(#lampg)" opacity="${o.glow}"/>`:''}
 <path d="M-170 260 Q-170 80 -80 50 L80 50 Q170 80 170 260Z" fill="${o.shirt||SHIRT}" ${S()}/>
 <path d="M-30 50 L0 110 L30 50" fill="none" ${S(5)}/>
 ${o.fold?`<g transform="translate(0,${120+br})"><path d="M-2 40 Q-30 20 -24 -14 Q-14 -50 -2 -54Z" fill="${SKIN}" ${S(5)}/><path d="M2 40 Q30 20 24 -14 Q14 -50 2 -54Z" fill="${SKIN}" ${S(5)}/></g>`:''}
 <rect x="-24" y="0" width="48" height="60" rx="14" fill="${SKIN}" ${S(5)}/>
 <ellipse cx="0" cy="-70" rx="74" ry="86" fill="${SKIN}" ${S()}/>
 <path d="M-76 -84 Q-80 -170 0 -166 Q80 -170 76 -84 Q60 -130 0 -126 Q-50 -130 -76 -84Z" fill="${INK}"/>
 ${e=='closed'||bl?`<path d="M-40 -72 q12 8 24 0 M16 -72 q12 8 24 0" fill="none" ${S(5)}/>`:`<circle cx="-28" cy="-74" r="7" fill="${INK}"/><circle cx="28" cy="-74" r="7" fill="${INK}"/>`}
 <path d="M-42 -96 q14 -8 28 0 M14 -96 q14 -8 28 0" fill="none" ${S(4)}/>
 ${o.tear?`<path d="M-30 ${-60+((t*40)%50)} q-7 12 0 17 q7 -5 0 -17Z" fill="#9fd3f0" ${S(3)}/>`:''}
 <path d="M-4 -60 q-6 14 6 16" fill="none" ${S(4)}/>
 ${o.sad?`<path d="M-16 -20 q16 -8 32 0" fill="none" ${S(5)}/>`:`<path d="M-16 -26 q16 8 32 0" fill="none" ${S(5)}/>`}
 </g>`}
function sickBed(x,y,sc,t,o={}){const drip=(t*1.4)%1;return `<g transform="translate(${x},${y}) scale(${sc})">
 <rect x="-520" y="40" width="1040" height="60" rx="18" fill="#d8d2c6" ${S()}/><path d="M-500 100 v140 M500 100 v140" ${S(14)}/>
 <path d="M-520 40 v-200 h40 v200" fill="#d8d2c6" ${S()}/>
 <ellipse cx="-380" cy="10" rx="120" ry="50" fill="#fbf3e1" ${S()}/>
 <path d="M-300 30 Q-100 -70 200 -40 Q420 -20 500 40Z" fill="#9fc3d8" ${S()}/>
 <circle cx="-370" cy="-60" r="70" fill="${SKIN}" ${S()}/><path d="M-440 -70 Q-430 -140 -360 -132 Q-300 -128 -306 -80Z" fill="#9a948a"/>
 <path d="M-400 -58 q10 6 20 0 M-360 -62 q10 6 20 0" fill="none" ${S(4)}/>
 <g transform="translate(-150,-60)"><path d="M-2 40 Q-30 20 -24 -14 Q-14 -50 -2 -54Z" fill="${SKIN}" ${S(5)}/><path d="M2 40 Q30 20 24 -14 Q14 -50 2 -54Z" fill="${SKIN}" ${S(5)}/></g>
 <g transform="translate(640,-60)"><path d="M0 300 V-300 M-60 -300 H60" ${S(8)}/><rect x="-46" y="-290" width="92" height="130" rx="20" fill="#cfe8f2" ${S(5)}/><circle cx="0" cy="${-150+drip*60}" r="6" fill="#9fd3f0"/></g>
 ${o.diya?lamp(-560,-170,.6,t):''}</g>`}
function pyre(x,y,sc,t){let f='';for(let i=0;i<7;i++){const h=150+Math.sin(t*9+i*2)*40+(i%3)*40,xx=-180+i*60;f+=`<path d="M${xx-40} 0 Q${xx-30} ${-h*.5} ${xx} ${-h} Q${xx+30} ${-h*.5} ${xx+40} 0Z" fill="${i%2?SAFF:GOLD}" ${S(5)}/>`}
 let sm_='';for(let i=0;i<5;i++){const k=((t*.25+i/5)%1);sm_+=`<circle cx="${Math.sin(k*6+i)*60}" cy="${-260-k*520}" r="${40+k*90}" fill="#8a7f9a" opacity="${(.5*(1-k)).toFixed(2)}"/>`}
 return `<g transform="translate(${x},${y}) scale(${sc})">${sm_}<circle cx="0" cy="-80" r="300" fill="url(#lampg)" opacity=".8"/>${f}
 ${[0,1,2].map(r=>`<rect x="-260" y="${r*34}" width="520" height="30" rx="14" fill="#6b3b24" ${S(5)}/>`).join('')}</g>`}
function backFig(x,y,sc,o={}){return `<g transform="translate(${x},${y}) scale(${sc})"><path d="M-110 260 Q-120 60 -60 30 L60 30 Q120 60 110 260Z" fill="${o.col||CREAM}" ${S()}/><circle cx="0" cy="-30" r="62" fill="${o.hair||INK}" ${S()}/></g>`}
function vachak(x,y,sc,t){const talk=Math.abs(Math.sin(t*8))*5,hand=Math.sin(t*1.4)*8;return `<g transform="translate(${x},${y}) scale(${sc})">
 <rect x="-230" y="150" width="460" height="90" rx="14" fill="${TERRA}" ${S()}/>
 <path d="M-190 160 Q-170 80 -90 70 L90 70 Q170 80 190 160Z" fill="${SAFF}" ${S()}/>
 <path d="M-100 80 Q-120 -10 -70 -60 L70 -60 Q120 -10 100 80Z" fill="#f3f0e6" ${S()}/>
 <path d="M-120 100 L-20 60 L0 100 L20 60 L120 100 L0 130Z" fill="${CREAM}" ${S(5)}/><path d="M0 70 V128" ${S(4)}/>
 <path d="M70 -40 Q130 ${-60+hand} 140 ${-120+hand}" fill="none" stroke="${SKIN}" stroke-width="30" stroke-linecap="round"/><circle cx="142" cy="${-136+hand}" r="22" fill="${SKIN}" ${S(5)}/>
 <ellipse cx="0" cy="-150" rx="68" ry="78" fill="${SKIN}" ${S()}/>
 <path d="M-62 -130 Q-70 -40 0 -20 Q70 -40 62 -130 Q40 -100 0 -104 Q-40 -100 -62 -130Z" fill="#f3f0e6" ${S(5)}/>
 <path d="M-66 -170 Q-60 -236 0 -232 Q60 -236 66 -170 Q40 -196 0 -192 Q-40 -196 -66 -170Z" fill="#f3f0e6" ${S(5)}/>
 <path d="M-30 -210 h60 M-30 -198 h60" stroke="${TERRA}" stroke-width="5"/><circle cx="0" cy="-185" r="6" fill="${TERRA}"/>
 <path d="M-40 -150 q10 -8 20 0 M20 -150 q10 -8 20 0" fill="none" ${S(5)}/>
 <ellipse cx="0" cy="-104" rx="14" ry="${3+talk}" fill="${INK}"/></g>`}
function lotusFeet(x,y,sc,t){return `<g transform="translate(${x},${y}) scale(${sc})"><circle cx="0" cy="-40" r="${380+Math.sin(t*2)*8}" fill="url(#halo)" opacity=".9"/>
 ${[-150,-90,-30,30,90,150].map((a,i)=>`<path transform="rotate(${a*.6})" d="M0 60 Q-70 -30 0 -170 Q70 -30 0 60Z" fill="${i%2?'#f2a0b0':'#f7c2cc'}" ${S(5)}/>`).join('')}
 <path d="M-300 70 Q0 140 300 70 Q0 30 -300 70Z" fill="#2f7a5a" ${S(5)}/>
 ${[-1,1].map(k=>`<g transform="translate(${k*62},-30) scale(${k},1)"><path d="M-34 60 Q-46 -40 -20 -90 Q10 -110 28 -80 Q40 -20 34 60 Q0 76 -34 60Z" fill="#3b6fb6" ${S(5)}/>${[0,1,2,3,4].map(j=>`<circle cx="${-22+j*11}" cy="${60-(j==0?0:4)}" r="${j==0?10:7}" fill="#3b6fb6" ${S(3)}/>`).join('')}<circle cx="2" cy="10" r="10" fill="${GOLD}" opacity=".8"/></g>`).join('')}</g>`}
function trishul(x,y,sc,t){return `<g transform="translate(${x},${y}) scale(${sc})"><circle cy="-120" r="200" fill="url(#lampg)" opacity=".7"/><path d="M0 260 V-180" ${S(14)}/><path d="M0 260 V-180" stroke="${CREAM}" stroke-width="6"/>
 <path d="M-90 -200 Q-90 -100 0 -100 Q90 -100 90 -200 M0 -100 V-260" fill="none" ${S(14)}/><path d="M-90 -200 Q-90 -100 0 -100 Q90 -100 90 -200 M0 -100 V-260" fill="none" stroke="${CREAM}" stroke-width="6"/>
 <path d="M-90 -200 l-14 -30 l28 0Z M90 -200 l-14 -30 l28 0Z M0 -260 l-16 -36 l32 0Z" fill="${CREAM}" ${S(5)}/>
 <g transform="translate(0,-20)"><path d="M-40 -30 L40 30 L40 -30 L-40 30Z" fill="${TERRA}" ${S(5)}/></g>
 <path d="M60 -330 a60 60 0 1 0 50 70 a46 46 0 1 1 -50 -70Z" fill="${CREAM}" ${S(5)}/></g>`}
function chakra(x,y,sc,t){return `<g transform="translate(${x},${y}) rotate(${t*60}) scale(${sc})"><circle r="48" fill="none" stroke="${GOLD}" stroke-width="10"/>${Array.from({length:12},(_,i)=>`<path d="M0 -48 L9 -76 L-9 -76Z" fill="${GOLD}" transform="rotate(${i*30})"/>`).join('')}<circle r="11" fill="${GOLD}"/></g>`}
function chip(name,x=60,y=60){const w=name.length*30+130;return `<g class="hud" transform="translate(${x},${y})"><rect width="${w}" height="84" rx="42" fill="${CREAM}" ${S(5)}/><g transform="translate(52,42) scale(.32)">${scroll(0,0)}</g>${tx(name,98,58,44,INK,800,'start',0)}</g>`}
function bookCard(x,y,name,sc=1,glow=0){return `<g transform="translate(${x},${y}) scale(${sc})">${glow?`<circle r="260" fill="url(#lampg)" opacity="${glow}"/>`:''}<rect x="-200" y="-150" width="400" height="280" rx="24" fill="#fbf3e1" ${S()}/><rect x="-230" y="-176" width="460" height="46" rx="23" fill="${TERRA}" ${S(5)}/><rect x="-230" y="110" width="460" height="46" rx="23" fill="${TERRA}" ${S(5)}/>
 <path d="M-130 -60 h260 M-130 -20 h220 M-130 20 h240 M-130 60 h160" ${S(5)} opacity=".35"/>${tx(name,0,250,62,GOLD)}</g>`}
function title(s,sub,t,p){const k=sm(0,.25,p);return `<rect width="1920" height="1080" fill="url(#sky)"/>${stars(t)}<g transform="translate(960,560) scale(${.8+.2*k})" opacity="${k}">${tx(s,0,40,150,GOLD,800,'middle',8)}${sub?tx(sub,0,140,52,CREAM,600,'middle',5):''}</g>`}
function moonDial(m,t,x=1660,y=110){let s=`<g class="hud" transform="translate(${x},${y})"><rect x="-230" y="-58" width="470" height="116" rx="58" fill="${INK}" opacity=".55"/>`;for(let i=0;i<10;i++){const on=i<m,cur=i==m-1;s+=`<circle cx="${-190+i*42}" cy="0" r="${cur?17+Math.sin(t*5)*2:14}" fill="${on?GOLD:'none'}" stroke="${on?INK:CREAM}" stroke-width="${on?4:3}" opacity="${on?1:.6}"/>`}
 return s+tx(m?`${m}`:'',0,0,1,GOLD,800,'middle',0)+`</g>`}
function wombBG(t,o={}){return womb(t)+(o.dark?`<rect width="1920" height="1080" fill="#120a14" opacity="${o.dark}"/>`:'')}
function swirl(cx,cy,t,k=1,col=CREAM,n=7){let s='';for(let i=0;i<n;i++){const r=60+i*55,a=t*120*(1+i*.12)+i*50;s+=`<path transform="translate(${cx},${cy}) rotate(${a}) scale(${k})" d="M${r} 0 A${r} ${r} 0 0 1 ${-r*.7} ${r*.7}" fill="none" stroke="${i%2?col:GOLD}" stroke-width="${12-i}" stroke-linecap="round" opacity="${(.9-i*.08).toFixed(2)}"/>`}return s}
function memFrames(t,k=1,cx=960,cy=540,n=14,spread=1){const ic=['crown','sword','plough','deer','boat','flower','pot','bow','bird','fish'];let s='';
 for(let i=0;i<n;i++){const a=i*2.4+t*.15,r=(260+(i%4)*110)*spread,x=cx+Math.cos(a)*r*1.5,y=cy+Math.sin(a)*r*.75,sc=(.55+(i%3)*.15)*k;
  s+=`<g transform="translate(${x},${y}) scale(${sc}) rotate(${Math.sin(t+i)*6})" opacity="${Math.min(1,k).toFixed(2)}"><rect x="-80" y="-60" width="160" height="120" rx="14" fill="${CREAM}" ${S(6)}/>${icon(ic[i%ic.length])}</g>`}return s}
function icon(n){switch(n){
 case 'crown':return `<path d="M-40 20 L-44 -24 L-20 0 L0 -34 L20 0 L44 -24 L40 20Z" fill="${GOLD}" ${S(4)}/>`;
 case 'sword':return `<path d="M-40 30 L30 -40 M-30 10 L-10 30" ${S(8)}/>`;
 case 'plough':return `<path d="M-50 20 L20 -10 L40 30 M20 -10 L40 -40" fill="none" ${S(7)}/>`;
 case 'deer':return `<path d="M-30 30 v-30 h50 v30 M20 0 l14 -24 M28 -18 l10 -18 M28 -18 l-6 -14" fill="none" ${S(6)}/><circle cx="34" cy="-10" r="8" fill="${TERRA}"/>`;
 case 'boat':return `<path d="M-50 10 Q0 40 50 10Z" fill="${TERRA}" ${S(5)}/><path d="M0 10 V-40 L30 0Z" fill="${CREAM}" ${S(4)}/>`;
 case 'flower':return `${[0,72,144,216,288].map(a=>`<ellipse transform="rotate(${a})" cx="0" cy="-20" rx="12" ry="20" fill="#f2a0b0" ${S(3)}/>`).join('')}<circle r="10" fill="${GOLD}" ${S(3)}/>`;
 case 'pot':return `<path d="M-30 -20 Q-50 30 0 34 Q50 30 30 -20Z" fill="${TERRA}" ${S(5)}/><rect x="-24" y="-34" width="48" height="16" rx="6" fill="${TERRA}" ${S(4)}/>`;
 case 'bow':return `<path d="M-20 -40 Q40 0 -20 40 M-20 -40 V40" fill="none" ${S(6)}/>`;
 case 'bird':return `<path d="M-40 0 Q-20 -30 0 0 Q20 -30 40 0" fill="none" ${S(7)}/>`;
 case 'fish':return `<path d="M-40 0 Q0 -30 30 0 Q0 30 -40 0Z M30 0 l20 -16 v32Z" fill="${TEAL}" ${S(4)}/>`;}return ''}
function well(t){let s=`<rect width="1920" height="1080" fill="#2a2238"/><ellipse cx="960" cy="560" rx="640" ry="420" fill="#8a7f6a" ${S(10)}/><ellipse cx="960" cy="560" rx="540" ry="340" fill="#120a14" ${S(8)}/>`;
 for(let i=0;i<6;i++){const k=((t*.18+i/6)%1),r=1-k;s+=`<ellipse cx="960" cy="${560+k*40}" rx="${540*r}" ry="${340*r}" fill="none" stroke="#3a2f4f" stroke-width="6" opacity="${r.toFixed(2)}"/>`}
 for(let i=0;i<8;i++){const a=t*.8+i*.8,k=((t*.12+i/8)%1),r=1-k*.9;s+=`<g transform="translate(${960+Math.cos(a)*420*r},${560+Math.sin(a)*260*r}) scale(${.35*r}) rotate(${a*40})" opacity="${(.9*r).toFixed(2)}">${silh(0,0,1)}</g>`}
 for(let i=0;i<14;i++){s+=`<rect x="${420+((i*83)%1000)}" y="${210+((i*47)%90)}" width="70" height="40" rx="8" fill="#a89a80" ${S(4)} transform="rotate(${(i*29)%40-20} ${455+((i*83)%1000)} ${230+((i*47)%90)})" opacity="0"/>`}return s}
function mayaVeil(t,p,col=VIO){let s='';const off=mix(-2200,0,sm(0,.6,p));for(let i=0;i<3;i++){const y=200+i*260+Math.sin(t*1.5+i)*30;
 s+=`<path transform="translate(${off+i*120},0)" d="M-200 ${y} Q300 ${y-120} 800 ${y} T1800 ${y} T2400 ${y} V${y+300} Q1800 ${y+180} 1200 ${y+300} T0 ${y+300}Z" fill="${col}" opacity="${(.5-i*.08).toFixed(2)}" ${S(5)}/>`}
 for(let i=0;i<40;i++){const x=(i*211+t*60)%1920,y=(i*137)%1080;s+=`<path d="M${x} ${y-9} L${x+3} ${y-3} L${x+9} ${y} L${x+3} ${y+3} L${x} ${y+9} L${x-3} ${y+3} L${x-9} ${y} L${x-3} ${y-3}Z" fill="#e7d4ff" opacity="${(sm(0,.6,p)*Math.abs(Math.sin(t*3+i))).toFixed(2)}"/>`}return s}
function room(t,c1='#5a4a6a',c2='#7a5a4a'){return `<rect width="1920" height="1080" fill="${c1}"/><rect y="760" width="1920" height="320" fill="${c2}" ${S()}/><rect x="1380" y="180" width="320" height="380" rx="10" fill="#9fc3d8" ${S()}/><path d="M1540 180 v380 M1380 370 h320" ${S(8)}/>`}
function river(t){return `<rect width="1920" height="1080" fill="url(#dusk)"/><circle cx="1500" cy="520" r="110" fill="${GOLD}" opacity=".85"/><path d="M0 600 Q600 570 1200 600 T1920 590 V1080 H0Z" fill="#6f3f4f"/><path d="M0 660 H1920 V780 H0Z" fill="${TEAL}" opacity=".55"/>${[0,1,2,3].map(i=>`<path d="M${(i*530+t*30)%2100-100} ${690+i*20} h120" stroke="${CREAM}" stroke-width="5" opacity=".5"/>`).join('')}<path d="M0 780 Q960 740 1920 780 V1080 H0Z" fill="#5a3a3a" ${S()}/>`}
function home(t){return `<rect width="1920" height="1080" fill="url(#sky)"/>${stars(t)}<path d="M500 420 L960 140 L1420 420Z" fill="${TERRA}" ${S()}/><rect x="560" y="420" width="800" height="460" fill="${CREAM}" ${S()}/><rect x="860" y="560" width="200" height="320" fill="#ffd27a" ${S()}/><rect x="640" y="520" width="140" height="120" fill="#ffd27a" ${S()}/><rect x="1140" y="520" width="140" height="120" fill="#ffd27a" ${S()}/><rect y="880" width="1920" height="200" fill="#3a4a3a" ${S()}/>`}
function heartThread(x,y,k,t){return `<g transform="translate(${x},${y})"><circle r="${30+k*40+Math.sin(t*4)*4}" fill="${GOLD}" opacity="${(.25*k).toFixed(2)}"/><path d="M0 18 C-40 -10 -24 -44 0 -24 C24 -44 40 -10 0 18Z" fill="${GOLD}" opacity="${k.toFixed(2)}" ${S(4)}/></g>`}
function fourPanels(t,n,glowAll=0){const L=[['गर्भ',(x,y)=>baby(x,y+20,.55,t,{fold:1,glow:.6})],['बीमारी',(x,y)=>`<g transform="translate(${x},${y+30}) scale(.32)">${sickBed(0,0,1,t)}</g>`],['श्मशान',(x,y)=>pyre(x,y+90,.42,t)],['कथा',(x,y)=>vachak(x,y+40,.55,t)]];
 let s='';L.forEach(([nm,f],i)=>{const x=480+(i%2)*960,y=290+Math.floor(i/2)*500,on=i<n;s+=`<g opacity="${on?1:.0}"><rect x="${x-430}" y="${y-230}" width="860" height="460" rx="30" fill="${[PLUM,'#4a5a7a','#6f3f4f','#5a3a2a'][i]}" ${S(8)}/><clipPath id="cp${i}"><rect x="${x-430}" y="${y-230}" width="860" height="460" rx="30"/></clipPath><g clip-path="url(#cp${i})">${f(x,y)}</g><text x="${x}" y="${y+205}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="60" fill="${GOLD}" stroke="${INK}" stroke-width="6" paint-order="stroke">${nm}</text></g>`});
 return `<rect width="1920" height="1080" fill="${INK}"/>`+s+(glowAll?`<circle cx="960" cy="540" r="${300+glowAll*400}" fill="url(#lampg)" opacity="${glowAll}"/>`:'')}
