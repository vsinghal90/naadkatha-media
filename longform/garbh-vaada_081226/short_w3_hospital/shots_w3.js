// W3 hospital bed Short: one entry per phrase/picture. Window = x 656..1263 (cx 960), y 0..1080; keep subjects in y 100..840 (captions below).
const EN_ON=false;
const W=(t,o)=>wombBG(t,o);
// heart monitor drawn in code: green trace that spikes, beep flash
function monitor(x,y,sc,t,o={}){const sp=o.spike||0;let d='';for(let i=0;i<=60;i++){const u=i/60,ph=(u*3+t*1.1)%1;let v=0;
  if(ph>.42&&ph<.46)v=-(70+sp*80);else if(ph>.46&&ph<.5)v=40+sp*30;else if(ph>.38&&ph<.42)v=12;d+=(i?'L':'M')+(-230+u*460)+' '+v}
 const beep=((t*1.1)%1)<.12;
 return `<g transform="translate(${x},${y}) scale(${sc})"><rect x="-270" y="-150" width="540" height="300" rx="26" fill="#14202a" ${S(7)}/><rect x="-240" y="-120" width="480" height="240" rx="12" fill="#0b1418"/>
 <path d="${d}" fill="none" stroke="#5cf0a0" stroke-width="7" stroke-linejoin="round"/><circle cx="200" cy="-95" r="12" fill="${beep?'#ff6a3d':'#5a2a20'}"/>
 <text x="-215" y="100" font-family="'Baloo 2'" font-weight="800" font-size="40" fill="#5cf0a0">${o.bpm||72}</text></g>`}
function hands(x,y,sc,t){const w=Math.sin(t*2)*2;return `<g transform="translate(${x},${y}) scale(${sc}) rotate(${w})"><path d="M-10 120 Q-60 40 -34 -80 Q-20 -130 -4 -84 L-4 120Z" fill="${SKIN}" ${S(6)}/><path d="M10 120 Q60 40 34 -80 Q20 -130 4 -84 L4 120Z" fill="${SKIN}" ${S(6)}/><path d="M-60 120 h120 v60 h-120Z" fill="#9fc3d8" ${S(6)}/></g>`}
function ward(t){return `<rect width="1920" height="1080" fill="#2a3448"/><rect x="656" y="0" width="608" height="700" fill="#33405a"/><rect x="1040" y="120" width="170" height="240" fill="#1b2436" ${S(6)}/><path d="M1125 120 v240 M1040 240 h170" ${S(5)}/><circle cx="1150" cy="170" r="22" fill="${CREAM}" opacity=".7"/><rect y="700" width="1920" height="380" fill="#24304a"/>`}
function bedScene(t,p,o={}){return ward(t)+monitor(1090,210,o.mon??.5,t,{spike:o.spike||0,bpm:o.bpm})+`<g transform="translate(1180,640) scale(.75)">${sickBed(0,0,1,t,{}).replace('fill="#9a948a"','fill="'+INK+'"')}</g>`+(o.glow?`<circle cx="895" cy="560" r="${160+o.glow*80}" fill="url(#lampg)" opacity="${o.glow}"/>`:'')}
const FOURK=[['गर्भ',(t)=>W(t)+baby(960,470,.8,t,{fold:1,eyes:'closed',glow:.8})],['बीमारी',(t)=>bedScene(t,0,{fold:1})],['श्मशान',(t)=>river(t)+pyre(960,640,.75,t)+backFig(810,700,.6,{col:'#f3f0e6'})],['कथा',(t)=>`<rect width="1920" height="1080" fill="#5a3a2a"/><rect y="760" width="1920" height="320" fill="#7a4a3a" ${S()}/>${vachak(960,430,.95,t)}${lamp(790,700,.6,t)}${lamp(1130,700,.6,t)}`]];
const SHOTS=[
 // 1 hook: ECG spikes, hands fold on the hospital bed
 {n:1,d:(t,p)=>bedScene(t,p,{spike:1-sm(.3,1,p),bpm:Math.round(mix(118,96,p)),fold:p>.35,mon:.6}),cam:[1.18,1.0],f:[930,480]},
 // 2 Kabir's doha on a scroll (the line everyone knows)
 {cut:1,n:2,d:(t,p)=>`<rect width="1920" height="1080" fill="${CREAM}"/><g transform="translate(960,420)"><rect x="-260" y="-260" width="520" height="520" rx="26" fill="#fbf3e1" ${S()}/><rect x="-290" y="-290" width="580" height="50" rx="25" fill="${TERRA}" ${S()}/><rect x="-290" y="240" width="580" height="50" rx="25" fill="${TERRA}" ${S()}/>
  ${tx('दुख में',0,-90,92,TERRA)}${tx('सुमिरन',0,30,110,GOLD,800,'middle',8)}${tx('सब करें',0,150,92,TERRA)}<text x="0" y="225" text-anchor="middle" font-family="'Baloo 2'" font-weight="700" font-size="40" fill="#7a5a4a">संत कबीर</text></g>`,cam:[1.0,1.08],f:[960,420]},
 // 3 why? gold question over the bed, push into the folded hands
 {n:3,d:(t,p)=>bedScene(t,p,{fold:1,glow:sm(.3,1,p)*.8})+`<g opacity="${sm(0,.3,p)}">${tx('क्यों?',960,260,150,GOLD,800,'middle',10)}</g>`,cam:[1.0,1.3],f:[900,540]},
 // 4 Garuda flies to Vishnu (two parts)
 {cut:1,n:4,ph:0,d:(t,p)=>`<rect width="1920" height="1080" fill="url(#sky)"/>${clouds(t)}${garuda(mix(820,1000,p),mix(520,440,p),.75,t)}`,cam:[1.0,1.08],f:[960,460]},
 {n:4,ph:1,d:(t,p)=>`<rect width="1920" height="1080" fill="${NIGHT}"/>${stars(t)}${clouds(t,.5)}<g transform="translate(960,330) scale(.62) translate(-1180,-640)">${vishnuBack(1180,640,1.25,t)}</g><g transform="translate(860,700) scale(.5)">${garudaKneel(t)}</g>`,cam:[1.0,1.05],f:[960,500]},
 // 5 Garuda asks (his own voice): close on Garuda, Vishnu's light above
 {n:5,d:(t,p)=>`<rect width="1920" height="1080" fill="${NIGHT}"/>${stars(t)}<circle cx="1120" cy="120" r="300" fill="url(#halo)" opacity=".8"/><g transform="translate(980,600) scale(.85)">${garudaKneel(t)}</g>${tx('?',1150,330,120,GOLD)}`,cam:[1.05,1.15],f:[980,520]},
 // 6 seventh month, the baby wakes
 {n:6,d:(t,p)=>W(t)+baby(960,480,1.0,t,{eyes:p<.55?'closed':'open',glow:mix(.3,1,sm(.4,.8,p))})+`<g opacity="${sm(0,.25,p)}">${tx('सातवाँ महीना',960,150,70,CREAM)}</g>`,cam:[1.0,1.08],f:[960,480]},
 // 7 dark, tight, hundreds of past births
 {n:7,ph:0,d:(t,p)=>W(t,{dark:mix(.2,.5,p)})+baby(960,480,1.15,t,{eyes:'wide',glow:.25}),cam:[1.12,1.0],f:[960,480]},
 {n:7,ph:2,d:(t,p)=>W(t,{dark:.35})+memFrames(t,1,960,440,Math.floor(mix(4,18,sm(0,.8,p))),.62)+baby(960,520,.75,t,{eyes:'wide',glow:.4})+tx('सैकड़ों जन्म',960,150,70,CREAM),cam:[1.0,1.1],f:[960,480]},
 // 8 cries, folds hands, promises
 {n:8,ph:0,d:(t,p)=>W(t,{dark:.3})+baby(960,480,1.25,t,{eyes:'cry',tear:1,glow:.3}),cam:[1.05,1.15],f:[960,440]},
 {n:8,ph:1,d:(t,p)=>W(t)+`<path d="M860 -40 L1060 -40 L1010 1080 L910 1080Z" fill="#fff6d8" opacity="${.15+.2*sm(0,.5,p)}"/>`+baby(960,500,1.15,t,{fold:1,eyes:'closed',glow:mix(.4,1,p)})+heartThread(940,520,sm(.4,.9,p),t),cam:[1.0,1.1],f:[960,480]},
 // 9 baby's vow (own voice): lotus feet above, baby bowing below
 {n:9,d:(t,p)=>`<rect width="1920" height="1080" fill="${NIGHT}"/>${stars(t)}<g transform="translate(960,260) scale(.55) translate(-1200,-640)">${lotusFeet(1200,640,1.0,t)}</g>${baby(960,640,.8,t,{fold:1,eyes:'closed',rot:mix(0,-18,sm(.3,.9,p))})}`,cam:[1.0,1.06],f:[960,460]},
 // 10 the birth wind pushes the baby out: Blender tunnel frames (engine BL) + flash
 {cut:1,n:10,bl:1,d:(t,p)=>tunnel(t,p)+baby(960,mix(420,560,p),mix(.5,.9,p),t,{eyes:'cry',rot:180,glow:.4}),cam:[1.0,1.1]},
 // 11 memory wiped... the promise too
 {n:11,ph:0,d:(t,p)=>`<rect width="1920" height="1080" fill="${CREAM}"/><rect width="1920" height="1080" fill="#fff" opacity="${(1-sm(0,.25,p)).toFixed(2)}"/>${memFrames(t,1-sm(.15,.9,p),960,430,12,mix(.6,1.5,p))}${swaddle(960,560,.95,t,{cry:1})}`,cam:[1.0,1.06],f:[960,500]},
 {n:11,ph:2,d:(t,p)=>`<rect width="1920" height="1080" fill="${PLUM}"/>${swaddle(960,600,.9,t,{})}<g opacity="${1-sm(.1,.9,p)}">${heartThread(960,380,1-p,t)}</g>${tx('वादा भी',960,200,80,CREAM)}`,cam:[1.0,1.05],f:[960,480]},
 // 12 Vishnu tells Garuda one more thing
 {n:12,d:(t,p)=>`<rect width="1920" height="1080" fill="${NIGHT}"/>${stars(t)}${clouds(t,.5)}<g transform="translate(960,330) scale(.62) translate(-1180,-640)">${vishnuBack(1180,640,1.25,t)}</g><g transform="translate(860,760) scale(.5)">${garudaKneel(t)}</g>`,cam:[1.06,1.0],f:[960,500]},
 // 13 Vishnu's verse: one picture per place, as each is named (4 phrases)
 ...[0,1,2,3].map(i=>({cut:1,n:13,ph:i,d:(t,p)=>FOURK[i][1](t)+`<g opacity="${sm(0,.15,p)}">${tx(FOURK[i][0],960,120,90,GOLD,800,'middle',8)}</g>`,cam:[1.0,1.08],f:[960,480]})),
 // 14 if that mind stayed... four lights become one
 {n:14,d:(t,p)=>`<rect width="1920" height="1080" fill="url(#sky)"/>${stars(t)}${['गर्भ','बीमारी','श्मशान','कथा'].map((w,i)=>{const x0=840+(i%2)*240,y0=300+Math.floor(i/2)*300,k=sm(.45,.9,p),x=mix(x0,960,k),y=mix(y0,450,k);return `${lamp(x,y,.8,t+i)}<g opacity="${1-k}">${tx(w,x0,y0+130,50,CREAM)}</g>`}).join('')}<circle cx="960" cy="450" r="${sm(.6,1,p)*380}" fill="url(#lampg)" opacity="${sm(.6,1,p)}"/>`,cam:[1.0,1.06],f:[960,450]},
 // 15 the answer: back on the bed, the womb light inside the patient
 {cut:1,n:15,ph:0,d:(t,p)=>bedScene(t,p,{fold:1,glow:.7,bpm:84}),cam:[1.0,1.12],f:[900,520]},
 {n:15,ph:2,d:(t,p)=>`<rect width="1920" height="1080" fill="#3a2230"/>${manBust(960,560,1.0,t,{fold:1,eyes:'closed',glow:.6})}<g opacity="${sm(.1,.5,p)}" transform="translate(960,560) scale(.32) translate(-960,-480)"><circle cx="960" cy="480" r="300" fill="url(#caveg)" ${S(6)}/>${baby(960,480,.9,t,{fold:1,glow:0})}</g>${tx('कुछ दिन',960,150,80,GOLD)}`,cam:[1.0,1.08],f:[960,480]},
 // 16 well again, back home, forgets, like at birth
 {n:16,ph:0,d:(t,p)=>home(t)+manBust(mix(780,960,sm(0,.6,p)),620,.75,t,{shirt:SHIRT})+heartThread(mix(780,960,sm(0,.6,p)),690,1-sm(.4,1,p),t),cam:[1.0,1.05],f:[960,520]},
 {n:16,ph:2,d:(t,p)=>`<rect width="1920" height="1080" fill="${PLUM}"/>${swaddle(960,300,.62,t,{cry:1})}${manBust(960,720,.7,t,{})}${tx('=',960,520,120,GOLD)}`,cam:[1.0,1.05],f:[960,500]},
 // 17 back from the cremation ground, same
 {n:17,d:(t,p)=>river(t)+pyre(1120,620,.6,t)+backFig(mix(960,760,p),760,.8,{col:'#f3f0e6'})+backFig(mix(860,700,p),790,.65,{col:'#f3f0e6',hair:'#6b6b6b'}),cam:[1.0,1.06],f:[960,560]},
 // 18 the fourth place is in our hands: katha
 {cut:1,n:18,ph:0,d:(t,p)=>`<rect width="1920" height="1080" fill="url(#sky)"/>${stars(t)}${tx('कथा',960,460,230,GOLD,800,'middle',10)}`,cam:[1.08,1.0],f:[960,420]},
 {n:18,ph:3,d:(t,p)=>FOURK[3][1](t)+backFig(760,880,.6,{col:'#e89a3c'})+backFig(1160,880,.6,{col:'#2a9d8f'}),cam:[1.0,1.06],f:[960,480]},
 // 19 Aha: no hospital bed needed... at home, hands folded, listening
 {n:19,ph:0,d:(t,p)=>`<g opacity="${1-sm(.3,1,p)}">${bedScene(t,p,{bpm:72})}</g><g opacity="${sm(.3,1,p)}"><rect width="1920" height="1080" fill="#3a2230"/></g>`,cam:[1.0,1.04],f:[960,480]},
 {n:19,ph:2,d:(t,p)=>`<rect width="1920" height="1080" fill="#3a2230"/>${lamp(1120,760,1.0,t)}${manBust(900,600,1.0,t,{fold:1,eyes:'closed',glow:.6})}${heartThread(900,690,sm(.1,.7,p),t)}<g opacity="${sm(.3,.7,p)}">${tx('एक कथा',960,150,90,GOLD)}</g>`,cam:[1.0,1.08],f:[920,520]},
];
