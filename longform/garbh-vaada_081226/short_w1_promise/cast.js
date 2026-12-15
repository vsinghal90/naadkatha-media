const INK='#1d1a2b',NIGHT='#22264a',PLUM='#3a2f4f',TERRA='#b5533c',SAFF='#e89a3c',GOLD='#f2c35b',CREAM='#f3e4c8',TEAL='#2a9d8f',SKIN='#b97a4f',SKIN2='#a86a44';
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),sm=(a,b,x)=>{const t=cl((x-a)/(b-a));return t*t*(3-2*t)},mix=(a,b,k)=>a+(b-a)*k;
const S=(sw=6)=>`stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"`;
// ---------- cast (locked designs)
function kapila(x,y,sc,t,o={}){const bl=((t*0.37)%1)<.04?1:0, hand=Math.sin(t*1.6)*6, talk=o.talk?Math.abs(Math.sin(t*9))*6:0;
return `<g transform="translate(${x},${y}) scale(${sc})">
 <ellipse cx="0" cy="210" rx="210" ry="40" fill="${INK}" opacity=".25"/>
 <path d="M-190 200 Q-170 120 -90 110 L90 110 Q170 120 190 200 Q0 235 -190 200Z" fill="${SAFF}" ${S()}/>
 <path d="M-100 120 Q-120 20 -70 -40 L70 -40 Q120 20 100 120Z" fill="${SAFF}" ${S()}/>
 <path d="M-70 -40 Q-20 40 60 120" fill="none" stroke="${TERRA}" stroke-width="22" opacity=".9"/>
 <path d="M60 -20 Q120 ${-40+hand} 130 ${-110+hand}" fill="none" stroke="${SKIN}" stroke-width="34" stroke-linecap="round"/><path d="M60 -20 Q120 ${-40+hand} 130 ${-110+hand}" fill="none" ${S()} stroke-width="6" opacity=".0"/>
 <circle cx="132" cy="${-128+hand}" r="24" fill="${SKIN}" ${S(5)}/><path d="M122 ${-150+hand} l0 -20 M134 ${-152+hand} l0 -24 M146 ${-148+hand} l0 -18" ${S(9)} stroke="${SKIN}"/><circle cx="118" cy="${-134+hand}" r="9" fill="none" ${S(4)}/>
 <path d="M-60 60 Q-20 90 30 70" fill="none" stroke="${SKIN}" stroke-width="30" stroke-linecap="round"/>
 <rect x="-22" y="-80" width="44" height="50" rx="16" fill="${SKIN}" ${S(5)}/>
 <path d="M-50 -60 q50 30 100 0" fill="none" stroke="#6b3b24" stroke-width="9"/><g fill="#6b3b24">${[-40,-20,0,20,40].map((dx,i)=>`<circle cx="${dx}" cy="${-52+Math.abs(dx)*-.25+12}" r="6"/>`).join('')}</g>
 <ellipse cx="0" cy="-150" rx="70" ry="80" fill="${SKIN}" ${S()}/>
 <path d="M-68 -175 Q-60 -240 0 -238 Q60 -240 68 -175 Q40 -205 0 -200 Q-40 -205 -68 -175Z" fill="${INK}"/>
 <ellipse cx="0" cy="-262" rx="34" ry="28" fill="${INK}"/><circle cx="0" cy="-262" r="10" fill="${SAFF}"/>
 <path d="M-8 -205 v26 M8 -205 v26" stroke="#f3f0e6" stroke-width="5"/><circle cx="0" cy="-188" r="5" fill="${TERRA}"/>
 ${bl?`<path d="M-38 -150 h20 M18 -150 h20" ${S(5)}/>`:`<path d="M-40 -150 q10 -10 20 0 M20 -150 q10 -10 20 0" fill="none" ${S(5)}/>`}
 <path d="M-14 ${-108} q14 ${10+talk} 28 0" fill="${talk>2?INK:'none'}" ${S(5)}/>
 <path d="M-4 -140 q-6 14 6 16" fill="none" ${S(4)}/>
</g>`}
function devahuti(x,y,sc,t,o={}){const bl=((t*0.31+.5)%1)<.045?1:0,br=Math.sin(t*1.2)*3;
return `<g transform="translate(${x},${y}) scale(${sc})">
 <ellipse cx="0" cy="210" rx="200" ry="40" fill="${INK}" opacity=".25"/>
 <path d="M-185 205 Q-165 125 -85 112 L85 112 Q165 125 185 205 Q0 238 -185 205Z" fill="${CREAM}" ${S()}/>
 <path d="M-185 205 Q0 238 185 205" fill="none" stroke="${TERRA}" stroke-width="16"/>
 <path d="M-105 122 Q-120 ${10+br} -60 -50 L60 -50 Q120 ${10+br} 105 122Z" fill="${CREAM}" ${S()}/>
 <path d="M-2 40 Q-30 20 -24 -10 Q-14 -40 -2 -44Z" fill="${SKIN2}" ${S(5)}/><path d="M2 40 Q30 20 24 -10 Q14 -40 2 -44Z" fill="${SKIN2}" ${S(5)}/>
 <path d="M-60 70 Q0 40 60 70" fill="none" stroke="${SKIN2}" stroke-width="28" stroke-linecap="round"/>
 <ellipse cx="0" cy="-140" rx="64" ry="74" fill="${SKIN2}" ${S()}/>
 <path d="M-100 40 Q-110 -150 -60 -215 Q0 -262 60 -215 Q110 -150 100 40 Q80 -60 62 -120 Q50 -190 0 -196 Q-50 -190 -62 -120 Q-80 -60 -100 40Z" fill="${CREAM}" ${S()}/>
 <path d="M-100 40 Q-110 -150 -60 -215 Q0 -262 60 -215 Q110 -150 100 40" fill="none" stroke="${TERRA}" stroke-width="12" opacity=".95"/>
 <path d="M-50 -180 q50 -22 100 0" fill="none" stroke="#d8d2c6" stroke-width="12"/>
 <circle cx="0" cy="-170" r="7" fill="${TERRA}"/>
 ${bl?`<path d="M-36 -140 h18 M18 -140 h18" ${S(5)}/>`:`<circle cx="-26" cy="-140" r="6" fill="${INK}"/><circle cx="26" cy="-140" r="6" fill="${INK}"/><path d="M-40 -154 q12 -8 24 0 M16 -154 q12 -8 24 0" fill="none" ${S(4)}/>`}
 <path d="M-34 -122 q6 6 12 0 M22 -122 q6 6 12 0" fill="none" stroke="${INK}" stroke-width="3" opacity=".6"/>
 <path d="M-12 -100 q12 8 24 0" fill="none" ${S(5)}/><path d="M-2 -132 q-6 12 6 14" fill="none" ${S(4)}/>
</g>`}
function wingSide(k,fl){let s='';for(let j=0;j<8;j++){const a=(-58+j*13)*(Math.PI/180),L=mix(240,400,Math.sin((j+1)/9*Math.PI)),x2=Math.cos(a)*L,y2=Math.sin(a)*L*0.8+fl*(j/7);
 s+=`<path d="M0 0 Q${x2*.5-12} ${y2*.5-20} ${x2} ${y2} Q${x2*.5+18} ${y2*.5+16} 0 0Z" fill="${j%2?TEAL:'#3fb3a3'}" ${S(5)} transform="scale(${k},1)"/>`;
 if(j>1&&j<7)s+=`<path d="M0 0 Q${x2*.3} ${y2*.3-6} ${x2*.55} ${y2*.55}" fill="none" stroke="${GOLD}" stroke-width="6" transform="scale(${k},1)"/>`}return s}
function garudaFig(fl,kneel){return `
 <g transform="translate(-40,-40)">${wingSide(-1,fl)}</g><g transform="translate(40,-40)">${wingSide(1,fl)}</g>
 <path d="M-62 -50 Q-78 60 -52 ${kneel?120:150} L52 ${kneel?120:150} Q78 60 62 -50Z" fill="${GOLD}" ${S()}/>
 <path d="M-56 ${kneel?100:110} L56 ${kneel?100:110} L62 ${kneel?160:210} L-62 ${kneel?160:210}Z" fill="${TERRA}" ${S()}/>
 <path d="M-50 -40 q50 34 100 0" fill="none" stroke="${SAFF}" stroke-width="12"/>
 <path d="M-26 34 L0 -18 L26 34 Q0 46 -26 34Z" fill="#e3b04a" ${S(5)}/><path d="M0 -18 L0 40" ${S(4)}/>
 <ellipse cx="0" cy="-108" rx="54" ry="60" fill="${GOLD}" ${S()}/>
 <path d="M24 -118 Q92 -122 78 -78 Q66 -60 46 -76 Q36 -86 24 -84Z" fill="${SAFF}" ${S(5)}/><path d="M60 -96 q14 6 18 18" fill="none" ${S(4)}/>
 <circle cx="10" cy="-122" r="13" fill="#fff" ${S(4)}/><circle cx="14" cy="-122" r="6" fill="${INK}"/><path d="M-8 -146 q22 -14 40 0" fill="none" ${S(6)}/>
 <path d="M-46 -150 L-40 -196 L-20 -170 L0 -214 L20 -170 L40 -196 L46 -150Z" fill="${TERRA}" ${S(5)}/><circle cx="0" cy="-176" r="9" fill="${GOLD}" ${S(3)}/>
 <path d="M-48 -160 L48 -160" ${S(8)} stroke="${GOLD}"/>`}
function garuda(x,y,sc,t){return `<g transform="translate(${x},${y}) scale(${sc})">${garudaFig(Math.sin(t*4)*40,0)}</g>`}
function vishnuBack(x,y,sc,t){const r=t*1.2,SK='#4677c0',SK2='#2d548f',RIM='#fff2c8',PIT='#f2b632',PIT2='#d48b1c';
 const arm=(pts,w)=>{const d='M'+pts.map(p=>p.join(' ')).join(' L');return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w+9}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${SK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`};
 const band=(x0,y0,a=0)=>`<ellipse cx="${x0}" cy="${y0}" rx="26" ry="9" transform="rotate(${a} ${x0} ${y0})" fill="${GOLD}" stroke="${INK}" stroke-width="3"/>`;
 const sway=Math.sin(t*1.3)*3;
 const halo=`<circle cx="0" cy="-130" r="${330+Math.sin(t*2)*8}" fill="url(#halo)"/><circle cx="0" cy="-130" r="250" fill="none" stroke="${GOLD}" stroke-width="5" opacity=".7"/><g transform="translate(0,-130) rotate(${t*6})">${Array.from({length:24},(_,i)=>`<path d="M0 -262 L7 -290 L-7 -290Z" fill="${GOLD}" opacity=".8" transform="rotate(${i*15})"/>`).join('')}</g>`;
 const dhoti=`<path d="M-150 120 Q-175 230 -190 340 L190 340 Q175 230 150 120Z" fill="${PIT}" ${S()}/><path d="M-90 140 Q-100 240 -110 340 M0 140 Q4 240 0 340 M90 140 Q100 240 110 340" fill="none" stroke="${PIT2}" stroke-width="6"/><path d="M-155 118 Q0 150 155 118 L150 140 Q0 172 -150 140Z" fill="#c2412c" ${S(4)}/>`;
 const torso=`<path d="M-150 125 Q-170 40 -135 -15 Q-70 -45 0 -45 Q70 -45 135 -15 Q170 40 150 125 Q0 150 -150 125Z" fill="${SK}" ${S()}/><path d="M-20 -40 Q-10 40 0 120" fill="none" stroke="${SK2}" stroke-width="7" opacity=".6"/><path d="M135 -15 Q170 40 150 125" fill="none" stroke="${RIM}" stroke-width="6" opacity=".5"/>`;
 const garland=`<path d="M-128 -18 Q-150 60 -120 140" fill="none" stroke="#2f7a4a" stroke-width="16" stroke-linecap="round"/><path d="M128 -18 Q150 60 120 140" fill="none" stroke="#2f7a4a" stroke-width="16" stroke-linecap="round"/>${[-1,1].map(s=>[0,1,2,3,4].map(i=>`<circle cx="${s*(130+Math.sin(i)*14)}" cy="${-5+i*32}" r="9" fill="${['#f2a0b0','#fff2c8','#e8643c'][i%3]}" stroke="${INK}" stroke-width="2"/>`).join('')).join('')}`;
 const sash=`<path d="M-140 -10 Q0 60 150 120" fill="none" stroke="#c2412c" stroke-width="22" opacity=".9"/><path d="M-140 -10 Q0 60 150 120" fill="none" stroke="${GOLD}" stroke-width="4" stroke-dasharray="14 10"/>`;
 const arms=arm([[-120,-10],[-215,-55],[-245,-180]],46)+arm([[120,-10],[215,-55],[245,-185]],46)+arm([[-135,30],[-215,95],[-282,55]],44)+arm([[135,30],[215,95],[285,50]],44)
  +band(-170,-35,-25)+band(170,-35,25)+band(-240,-150,80)+band(240,-155,-80)+band(-175,65,35)+band(175,65,-35)+band(-262,70,-30)+band(262,68,30);
 const shankh=`<g transform="translate(-252,-232) rotate(-15)"><path d="M-34 22 Q-46 -30 -2 -52 Q46 -42 36 10 Q18 44 -34 22Z" fill="#f6f1e4" ${S(5)}/><path d="M-12 -24 q18 6 22 26 M-22 -6 q14 4 16 18" fill="none" ${S(3.5)}/><path d="M30 10 q14 8 22 0" fill="none" ${S(4)}/></g>`;
 const chak=`<g transform="translate(250,-250) rotate(${r*57})"><circle r="50" fill="#fff6d8" opacity=".25"/><circle r="48" fill="none" stroke="${GOLD}" stroke-width="10"/><circle r="30" fill="none" stroke="${GOLD}" stroke-width="5"/>${Array.from({length:12},(_,i)=>`<path d="M0 -48 L9 -78 L-9 -78Z" fill="${GOLD}" stroke="${INK}" stroke-width="2" transform="rotate(${i*30})"/><path d="M0 -12 V-30" stroke="${GOLD}" stroke-width="4" transform="rotate(${i*30})"/>`).join('')}<circle r="11" fill="${GOLD}" stroke="${INK}" stroke-width="3"/></g>`;
 const gada=`<g transform="translate(-286,40) rotate(-10)"><path d="M0 0 V190" stroke="${INK}" stroke-width="18" stroke-linecap="round"/><path d="M0 0 V190" stroke="${GOLD}" stroke-width="10" stroke-linecap="round"/><ellipse cx="0" cy="-30" rx="34" ry="42" fill="${GOLD}" ${S(5)}/><path d="M-30 -30 H30 M-24 -50 H24 M-24 -10 H24" stroke="${PIT2}" stroke-width="4"/><circle cx="0" cy="-76" r="9" fill="${GOLD}" ${S(3)}/></g>`;
 const lotus=`<g transform="translate(292,30)">${[-50,-25,0,25,50].map(a=>`<path transform="rotate(${a})" d="M0 0 Q-16 -30 0 -58 Q16 -30 0 0Z" fill="#f2a0b0" stroke="${INK}" stroke-width="3"/>`).join('')}<path d="M0 0 V70" stroke="#2f7a4a" stroke-width="7"/></g>`;
 const hair=`<path d="M-80 -80 Q-110 -20 -95 30 Q-70 10 -60 -30 M80 -80 Q110 -20 95 30 Q70 10 60 -30" fill="#141a2e" ${S(4)}/>${[-1,1].map(s=>`<path d="M${s*70} -60 q${s*22} 20 ${s*10} 50 q${s*-14} 20 ${s*6} 44" fill="none" stroke="#141a2e" stroke-width="14" stroke-linecap="round"/>`).join('')}`;
 const head=`<ellipse cx="0" cy="-110" rx="76" ry="86" fill="#1b2238" ${S()}/><path d="M-60 -150 Q0 -120 60 -150" fill="none" stroke="#2c3656" stroke-width="6"/>${[-1,1].map(s=>`<g transform="translate(${s*78},-78)"><ellipse rx="14" ry="20" fill="${GOLD}" ${S(3)}/><circle cy="6" r="5" fill="#c2412c"/></g>`).join('')}`;
 const crown=`<path d="M-78 -168 L-66 -232 L-40 -246 L-46 -284 L-18 -300 L0 -360 L18 -300 L46 -284 L40 -246 L66 -232 L78 -168Z" fill="${GOLD}" ${S(5)}/><path d="M-78 -168 Q0 -150 78 -168 L74 -150 Q0 -132 -74 -150Z" fill="${PIT2}" ${S(4)}/><path d="M-66 -232 Q0 -216 66 -232 M-46 -284 Q0 -270 46 -284" fill="none" stroke="${PIT2}" stroke-width="5"/>${[[-40,-200,'#c2412c'],[0,-206,'#2f7a4a'],[40,-200,'#c2412c'],[-20,-258,'#2f6fb0'],[20,-258,'#2f6fb0'],[0,-320,'#c2412c']].map(([a,b,c])=>`<circle cx="${a}" cy="${b}" r="9" fill="${c}" stroke="${INK}" stroke-width="2.5"/>`).join('')}<path d="M0 -360 q-6 -16 0 -26 q6 10 0 26" fill="#fff6d8"/>`;
 return `<g transform="translate(${x},${y}) scale(${sc}) rotate(${sway*.3})">${halo}${dhoti}${torso}${sash}${garland}${arms}${shankh}${chak}${gada}${lotus}${hair}${head}${crown}</g>`}
function lamp(x,y,sc,t){const f=1+Math.sin(t*13)*.08+Math.sin(t*7.3)*.06;
return `<g transform="translate(${x},${y}) scale(${sc})"><circle cx="0" cy="-60" r="${170*f}" fill="url(#lampg)"/>
 <path d="M-50 0 Q0 40 50 0 Q30 -14 -30 -14Z" fill="${TERRA}" ${S(5)}/><path d="M0 -14 Q${-14*f} -46 0 ${-78*f} Q${14*f} -46 0 -14Z" fill="${GOLD}" ${S(4)}/></g>`}
function tree(x,y,sc){return `<g transform="translate(${x},${y}) scale(${sc})"><path d="M-30 0 Q-20 -200 -60 -330 M30 0 Q20 -200 70 -320" stroke="#5b3a2a" stroke-width="40" fill="none" stroke-linecap="round"/>
 ${[[-160,-360,170],[60,-420,190],[200,-330,150],[-40,-520,160],[-260,-280,120]].map(([cx,cy,r])=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#2f5d4a" ${S()}/>`).join('')}</g>`}
function stars(t){let s='';for(let i=0;i<70;i++){const x=(i*277)%1920,y=(i*131)%620,a=.4+.6*Math.abs(Math.sin(t*1.5+i));s+=`<path d="M${x} ${y-7} L${x+2} ${y-2} L${x+7} ${y} L${x+2} ${y+2} L${x} ${y+7} L${x-2} ${y+2} L${x-7} ${y} L${x-2} ${y-2}Z" fill="${GOLD}" opacity="${a.toFixed(2)}"/>`}return s}
function clouds(t,o=1){let s='';for(let i=0;i<7;i++){const x=((i*330+t*40*(1+i%3))%2400)-240,y=200+(i*137)%600;s+=`<g transform="translate(${x},${y})" opacity="${o}"><path d="M-160 40 Q-170 -20 -100 -20 Q-80 -80 0 -70 Q60 -110 110 -50 Q180 -50 170 40Z" fill="#c9b6d8" ${S(5)}/></g>`}return s}
function silh(x,y,sc,f=0){return `<g transform="translate(${x},${y}) scale(${f?-sc:sc},${sc})"><path d="M-150 0 Q-120 -110 -60 -120 Q-80 -200 -40 -250 Q0 -300 40 -250 Q80 -200 60 -120 Q120 -110 150 0Z" fill="${INK}"/></g>`}
function garudaKneel(t){return garudaFig(Math.sin(t*1.5)*8,1)}
function scroll(x,y){return `<g transform="translate(${x},${y})"><rect x="-90" y="-60" width="180" height="130" fill="${CREAM}" ${S(5)}/><rect x="-110" y="-74" width="220" height="26" rx="13" fill="${TERRA}" ${S(5)}/><rect x="-110" y="58" width="220" height="26" rx="13" fill="${TERRA}" ${S(5)}/><path d="M-60 -20 h120 M-60 10 h100 M-60 40 h80" ${S(4)} opacity=".6"/></g>`}
function steth(x,y){return `<g transform="translate(${x},${y})"><path d="M-60 -70 Q-70 30 0 40 Q70 30 60 -70" fill="none" ${S(10)}/><path d="M0 40 Q0 90 60 90 Q110 90 110 40" fill="none" ${S(10)}/><circle cx="110" cy="30" r="22" fill="${TEAL}" ${S(6)}/><line x1="-120" y1="-110" x2="140" y2="110" stroke="${TERRA}" stroke-width="16" opacity=".85"/></g>`}
function petals(cx,cy,sc,t,p=1){let s='';for(let i=0;i<9;i++){const a=i*40+Math.sin(t*.6)*3;s+=`<path transform="translate(${cx},${cy}) rotate(${a}) scale(${sc})" d="M0 -300 Q120 -380 60 -560 Q0 -500 -60 -560 Q-120 -380 0 -300Z" fill="${TERRA}" opacity="${(.55*sm(i/9*.8,i/9*.8+.08,p)).toFixed(2)}" ${S(5)}/>`}return s}
function path9(t,p){let s='';for(let i=0;i<9;i++){const k=(i/9+p*.6)%1,r=mix(60,900,k*k);s+=`<circle cx="960" cy="${mix(560,1300,k*k)}" r="${mix(4,22,k)}" fill="${GOLD}" opacity="${(1-k).toFixed(2)}"/>`}return s}
function womb(t){const b=1+Math.pow(Math.max(0,Math.sin(t*5.2)),10)*.015;return `<rect width="1920" height="1080" fill="#3a1f2f"/><g transform="translate(960,560) scale(${b}) translate(-960,-560)"><ellipse cx="960" cy="560" rx="900" ry="620" fill="url(#caveg)" ${S(8)}/>${petals(960,560,1.25,t)}${Array.from({length:8},(_,i)=>`<path d="M${200+i*200} ${120+(i%2)*60} q${40} ${200} ${-20} ${420}" fill="none" stroke="#7a2e34" stroke-width="7" opacity=".6"/>`).join('')}</g>${motes(t)}`}
function motes(t){let s='';for(let i=0;i<26;i++){const x=(i*173+t*20)%1920,y=(i*311-t*14+2000)%1080;s+=`<circle cx="${x}" cy="${y}" r="${3+i%4}" fill="${GOLD}" opacity=".5"/>`}return s}
function drop(x,y,sc,t){return `<g transform="translate(${x},${y}) scale(${sc})"><circle r="150" fill="${GOLD}" opacity=".25"/><path d="M0 -70 Q50 0 40 30 Q30 70 0 70 Q-30 70 -40 30 Q-50 0 0 -70Z" fill="#bfe3ef" ${S(6)}/><path d="M-18 10 q-6 20 8 34" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/></g>`}
function bubble(x,y,k,t){const r=mix(60,110,k)+Math.sin(t*2)*3;return `<g transform="translate(${x},${y})"><circle r="${r*1.8}" fill="${GOLD}" opacity=".22"/><circle r="${r}" fill="#ffe2c0" fill-opacity=".35" ${S(6)}/><path d="M${-r*.55} ${-r*.3} q${r*.2} ${-r*.4} ${r*.6} ${-r*.45}" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/></g>`}
function ball(x,y,k,t){const r=mix(110,90,k);return `<g transform="translate(${x},${y})"><circle r="${r*1.9}" fill="${GOLD}" opacity=".25"/><circle r="${r}" fill="${SAFF}" ${S(6)}/><circle cx="${-r*.3}" cy="${-r*.3}" r="${r*.25}" fill="${GOLD}"/><path d="M${-r*.6} ${r*.3} q${r*.5} ${r*.35} ${r*1.1} 0" fill="none" stroke="${TERRA}" stroke-width="8"/></g>`}
