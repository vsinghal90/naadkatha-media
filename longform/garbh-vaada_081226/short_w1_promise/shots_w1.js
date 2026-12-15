// W1 forgotten womb promise Short: one entry per phrase/picture. Window = x 656..1263 (cx 960), y 0..1080; subjects in y 100..840 (captions below).
const EN_ON=false;
const W=(t,o)=>wombBG(t,o);
const VBLUE='#9fd3f0';
// wind of Vishnu: blue-gold ribbons curling round a point
function vwind(cx,cy,t,k=1,sc=1){let s='';for(let i=0;i<6;i++){const a=t*1.6+i*1.05,r=(150+i*26)*sc;const d=`M${cx+Math.cos(a)*r} ${cy+Math.sin(a)*r*.6} Q${cx+Math.cos(a+1)*r*1.25} ${cy+Math.sin(a+1)*r*.75} ${cx+Math.cos(a+2)*r*.8} ${cy+Math.sin(a+2)*r*.5}`;
 s+=`<path d="${d}" fill="none" stroke="${i%2?GOLD:VBLUE}" stroke-width="${10*sc}" stroke-linecap="round" opacity="${(.85*k).toFixed(2)}" filter="url(#glow)"/>`}return s}
function flash(p,a=0,b=.2){return `<rect width="1920" height="1080" fill="#fff" opacity="${(1-sm(a,b,p)).toFixed(2)}"/>`}
const SHOTS=[
 // 1 hook: the birth push through the tunnel (start at the end)
 {n:1,bl:1,d:()=>''},
 // 2 seventh month, the baby wakes
 {cut:1,n:2,ph:0,d:(t,p)=>W(t,{dark:mix(.45,.2,p)})+baby(960,470,1.05,t,{eyes:'closed',glow:.3})+`<g opacity="${sm(0,.2,p)}">${tx('सातवाँ महीना',960,140,76,GOLD,800,'middle',8)}</g>`,cam:[1.0,1.12],f:[960,450]},
 {n:2,ph:1,d:(t,p)=>W(t)+baby(960,470,1.2,t,{eyes:p<.35?'closed':'open',glow:mix(.3,.9,p)}),cam:[1.15,1.3],f:[970,400]},
 // 3 remembers hundreds of past births
 {n:3,ph:0,d:(t,p)=>W(t)+baby(960,520,1.0,t,{eyes:'wide',glow:.5}),cam:[1.1,1.2],f:[970,420]},
 {n:3,ph:1,d:(t,p)=>W(t,{dark:.25})+memFrames(t,1,960,420,Math.floor(mix(3,18,sm(0,.8,p))),.62)+baby(960,560,.7,t,{eyes:'wide',glow:.4})+tx('सैकड़ों जन्म',960,140,72,CREAM),cam:[1.0,1.1],f:[960,460]},
 // 4 every deed, good and bad, the baby cries
 {n:4,ph:0,d:(t,p)=>W(t,{dark:.3})+memFrames(t,1,960,440,16,mix(.7,.9,p))+tx('हर कर्म',960,140,72,CREAM),cam:[1.0,1.08],f:[960,440]},
 {n:4,ph:1,d:(t,p)=>W(t,{dark:.2})+`<circle cx="960" cy="420" r="230" fill="url(#lampg)"/>`+memFrames(t,1,960,420,5,.4)+tx('अच्छा भी',960,140,76,GOLD),cam:[1.0,1.06],f:[960,420]},
 {cut:1,n:4,ph:2,d:(t,p)=>W(t,{dark:.6})+memFrames(t,.6,960,420,5,.4)+tx('बुरा भी',960,140,76,CREAM),cam:[1.06,1.0],f:[960,420]},
 {n:4,ph:3,d:(t,p)=>W(t,{dark:.35})+baby(960,480,1.25,t,{eyes:'cry',tear:1,glow:.3}),cam:[1.05,1.18],f:[960,440]},
 // 5 dark, tight, weight of past births
 {cut:1,n:5,ph:0,d:(t,p)=>W(t,{dark:.6})+baby(960,480,.9,t,{eyes:'closed',glow:.15}),cam:[1.0,1.1],f:[960,460]},
 {n:5,ph:1,d:(t,p)=>W(t,{dark:.5})+baby(960,480,1.3,t,{eyes:'closed',glow:.15,rot:-8}),cam:[1.2,1.45],f:[960,460]},
 {n:5,ph:2,d:(t,p)=>W(t,{dark:.45})+`<g opacity=".7">${memFrames(t,1,960,260,10,.55)}</g>`+baby(960,600,.8,t,{eyes:'closed',sad:1,glow:.2}),cam:[1.0,1.08],f:[960,480]},
 // 6 joins hands, promises God
 {n:6,ph:0,d:(t,p)=>wscene(t,{x:20,y:mix(30,-20,p),z:mix(1.25,1.45,sm(0,1,p))},'rose',rbaby(980,600,1.5,t,{fold:sm(.05,.8,p),head:-4,eyes:'closed'}))},
 {n:6,ph:1,d:(t,p)=>wscene(t,{x:20,y:mix(40,-60,sm(0,1,p)),z:mix(1.15,1.05,p)},'gold',rays(960,-80,t,sm(0,.5,p))+rbaby(980,640,1.35,t,{fold:1,head:mix(-4,16,sm(.2,.7,p)),eyes:p<.5?'closed':'open',look:1})+`<g opacity="${sm(.3,.7,p)}">${tx('वादा',960,140,90,GOLD,800,'middle',8)}</g>`)},
 // 7 one telling: the baby says
 {n:7,d:(t,p)=>wscene(t,{x:mix(20,0,p),y:-20,z:1.3},'gold',rays(960,-80,t,.6)+rbaby(980,620,1.35,t,{fold:1,head:10,eyes:'closed'}),`<g opacity="${sm(0,.3,p)}">${tx('एक कथा',960,140,70,CREAM)}</g>`)},
 // 8 baby's vow 1 (own voice, lip-synced)
 {n:8,ph:0,d:(t,p,T)=>wscene(t,{x:20,y:0,z:mix(1.35,1.5,p)},'rose',rbaby(980,620,1.3,t,{fold:1,head:mix(0,-8,p),eyes:'open',look:1,mouth:mouthAt(T,8)}))},
 {n:8,ph:1,d:(t,p,T)=>wscene(t,{x:0,y:mix(-40,0,p),z:1.0},'gold',rays(960,-60,t,1)+`<g transform="translate(960,${mix(300,270,p)})" opacity="${sm(0,.3,p)}" filter="url(#glow)">${trishul(0,0,.6,t)}</g>`+rbaby(960,700,.95,t,{fold:1,bow:sm(.2,.6,p)*.6,head:12,eyes:'open',look:1,mouth:mouthAt(T,8)}),tx('शिव की शरण',960,140,70,GOLD))},
 {n:8,ph:2,d:(t,p,T)=>wscene(t,{x:20,y:40,z:mix(1.3,1.6,sm(0,1,p))},'gold',rbaby(980,620,1.3,t,{fold:1,head:0,eyes:'closed',mouth:mouthAt(T,8)})+`<g transform="translate(935,640)" opacity="${sm(.1,.4,p)}" filter="url(#glow)">${chakra(0,0,.75,t)}</g>`,tx('दिल में विष्णु',960,140,70,GOLD))},
 // 9 another telling: the baby speaks to Vishnu
 {cut:1,n:9,d:(t,p)=>{const z=mix(1.0,1.08,p);return `<rect width="1920" height="1080" fill="${NIGHT}"/>${stars(t)}${rays(960,-120,t,.8,9,'#bfe3ff')}<g transform="translate(960,540) scale(${z}) translate(-960,-540)"><g transform="translate(960,400) scale(.56) translate(-1180,-640)">${vishnuBack(1180,640,1.25,t)}</g><circle cx="960" cy="760" r="120" fill="url(#caveg)" ${S(6)}/>${baby(960,765,.33,t,{fold:1,eyes:'closed',glow:0})}</g>${p<.45?tx('दूसरी कथा',960,110,64,CREAM):''}`},g:'dark'},
 // 10 baby's vow 2: feet, liberation path
 {n:10,ph:0,d:(t,p,T)=>wscene(t,{x:20,y:0,z:mix(1.4,1.55,p)},'gold',rays(960,-60,t,.7)+rbaby(980,620,1.3,t,{fold:1,head:10,eyes:'open',look:1,mouth:mouthAt(T,10)}))},
 {n:10,ph:1,d:(t,p,T)=>wscene(t,{x:0,y:mix(-40,0,p),z:1.0},'gold',rays(960,-60,t,1)+`<g opacity="${sm(0,.3,p)}">${lotusFeet(960,330,.6,t)}</g>`+rbaby(960,760,.9,t,{fold:1,bow:sm(.25,.75,p),head:4,eyes:p<.5?'open':'closed',look:1,mouth:mouthAt(T,10)}),tx('चरणों में',960,140,70,GOLD))},
 {n:10,ph:2,d:(t,p,T)=>{const k=sm(0,.8,p);return wscene(t,{x:0,y:mix(0,-120,sm(0,1,p)),z:mix(1.0,1.08,p)},'gold',`<path d="M980 760 Q900 420 980 140 Q1050 -120 960 -400" fill="none" stroke="${GOLD}" stroke-width="30" stroke-linecap="round" stroke-dasharray="${1500*k} 3000" filter="url(#glow)"/>`+rays(960,-400,t,sm(.5,1,p))+rbaby(980,720,.95,t,{fold:1,head:18,eyes:'open',look:1,mouth:mouthAt(T,10)}),tx('मुक्ति का रास्ता',960,200,66,GOLD))}},
 // 11 then the tenth month
 {cut:1,n:11,d:(t,p)=>W(t,{dark:.3})+baby(960,500,1.0,t,{eyes:'wide',glow:.3,rot:mix(0,150,sm(.3,1,p))})+`<g opacity="${sm(.3,.5,p)}">${tx('दसवाँ महीना',960,140,76,GOLD,800,'middle',8)}</g>`,cam:[1.0,1.12],f:[960,480]},
 // 12 the birth wind pushes head first: tunnel again (callback to the hook)
 {cut:1,n:12,bl:1,d:()=>''},
 // 13 gasping, comes out
 {cut:1,n:13,ph:0,d:(t,p)=>`<rect width="1920" height="1080" fill="${CREAM}"/>${swirl(960,500,t,1.2)}${swaddle(960,560,1.05,t,{cry:1})}`+flash(p,0,.3),cam:[1.12,1.0],f:[960,520]},
 {n:13,ph:1,d:(t,p)=>`<rect width="1920" height="1080" fill="${CREAM}"/>${swaddle(960,560,1.15,t,{cry:1})}`,cam:[1.0,1.08],f:[960,520]},
 // 14 at that moment a wind touches the baby
 {n:14,ph:0,d:(t,p)=>`<rect width="1920" height="1080" fill="${PLUM}"/>${swaddle(960,600,1.0,t,{cry:p<.5?1:0})}`,cam:[1.08,1.15],f:[960,560],g:'dark'},
 {n:14,ph:1,d:(t,p)=>`<rect width="1920" height="1080" fill="${PLUM}"/>${vwind(960,560,t,sm(0,.6,p),mix(1.6,1,p))}${swaddle(960,600,1.0,t,{})}`,cam:[1.0,1.08],f:[960,560],g:'dark'},
 // 15 its name: Vaishnavi Vayu (gold reveal + flash), the wind of Vishnu
 {n:15,ph:0,d:(t,p)=>`<rect width="1920" height="1080" fill="${NIGHT}"/>${stars(t)}${vwind(960,480,t,.6,1.2)}${tx('?',960,500,200,GOLD,800,'middle',10)}`,cam:[1.0,1.06],f:[960,480],g:'dark'},
 {cut:1,n:15,ph:1,d:(t,p)=>`<rect width="1920" height="1080" fill="${NIGHT}"/>${stars(t)}${vwind(960,480,t,1,1.3)}<circle cx="960" cy="480" r="${200+120*p}" fill="url(#halo)" opacity=".7"/>${tx('वैष्णवी',960,450,140,GOLD,800,'middle',10)}${tx('वायु',960,600,140,GOLD,800,'middle',10)}`+flash(p,0,.25),cam:[1.1,1.0],f:[960,500],g:'dark'},
 {n:15,ph:2,d:(t,p)=>`<rect width="1920" height="1080" fill="${NIGHT}"/>${stars(t)}${rays(960,-80,t,.8,9,'#bfe3ff')}<g transform="translate(960,420)" filter="url(#glow)">${chakra(0,0,1.0,t)}</g>${vwind(960,420,t,.9,1.1)}${tx('विष्णु की हवा',960,760,72,CREAM)}`,cam:[1.0,1.08],f:[960,460],g:'dark'},
 // 16 at its touch every memory is wiped, the promise too
 {cut:1,n:16,ph:0,d:(t,p)=>`<rect width="1920" height="1080" fill="${CREAM}"/>${vwind(960,520,t,.8,1.2)}${swaddle(960,580,1.0,t,{})}`,cam:[1.0,1.06],f:[960,540]},
 {n:16,ph:1,d:(t,p)=>`<rect width="1920" height="1080" fill="${CREAM}"/>${memFrames(t,1-sm(.4,1,p),960,380,12,mix(.6,1.2,p))}${swaddle(960,620,.8,t,{})}${tx('पिछले जन्म',960,140,66,TERRA)}`,cam:[1.0,1.04],f:[960,480]},
 {n:16,ph:2,d:(t,p)=>`<rect width="1920" height="1080" fill="${CREAM}"/>${memFrames(t,.6-sm(.2,1,p)*.5,960,380,8,1.2)}${swaddle(960,620,.8,t,{})}${tx('पिछली मृत्यु',960,140,66,TERRA)}`,cam:[1.04,1.0],f:[960,480]},
 {n:16,ph:3,d:(t,p)=>`<rect width="1920" height="1080" fill="${CREAM}"/>${memFrames(t,.4-sm(.2,1,p)*.35,960,380,6,1.3)}${swaddle(960,620,.8,t,{})}${tx('अच्छे बुरे कर्म',960,140,66,TERRA)}`,cam:[1.0,1.04],f:[960,480]},
 {n:16,ph:4,d:(t,p)=>`<rect width="1920" height="1080" fill="${CREAM}"/>${vwind(960,520,t,1-p,1.4)}${swaddle(960,600,1.0,t,{})}<rect width="1920" height="1080" fill="#fff" opacity="${(.5*sm(0,.5,p)*(1-sm(.5,1,p))).toFixed(2)}"/>`,cam:[1.0,1.08],f:[960,520]},
 {n:16,ph:5,d:(t,p)=>`<rect width="1920" height="1080" fill="${PLUM}"/>${swaddle(960,620,.9,t,{})}<g opacity="${1-sm(.1,.9,p)}">${heartThread(960,400,1-p,t)}</g>${tx('वादा भी',960,160,80,CREAM)}`,cam:[1.0,1.05],f:[960,480],g:'dark'},
 // 17 out in the world, Vishnu's Maya surrounds the baby: the veil
 {n:17,ph:0,d:(t,p)=>home(t)+swaddle(960,600,.9,t,{}),cam:[1.0,1.06],f:[960,560]},
 {n:17,ph:1,d:(t,p)=>home(t)+swaddle(960,600,.9,t,{})+mayaVeil(t,sm(0,1,p)),cam:[1.06,1.12],f:[960,560]},
 {n:17,ph:2,d:(t,p)=>home(t)+swaddle(960,600,.9,t,{})+mayaVeil(t,1)+tx('परदा',960,160,80,CREAM),cam:[1.12,1.16],f:[960,560]},
 {n:17,ph:3,d:(t,p)=>home(t)+swaddle(960,600,.9,t,{})+mayaVeil(t,1),cam:[1.16,1.22],f:[960,560]},
 // 18 Aha: not the baby's mistake... the touch of Vishnu's Maya
 {cut:1,n:18,ph:0,d:(t,p)=>`<rect width="1920" height="1080" fill="${PLUM}"/>${swaddle(960,560,1.1,t,{})}<g opacity="${.6-p*.4}">${heartThread(960,380,.5,t)}</g>`,cam:[1.0,1.08],f:[960,520],g:'dark'},
 {n:18,ph:1,d:(t,p)=>`<rect width="1920" height="1080" fill="${PLUM}"/><circle cx="960" cy="560" r="300" fill="url(#lampg)" opacity="${sm(0,.5,p)*.7}"/>${swaddle(960,560,1.1,t,{})}${tx('गलती नहीं',960,160,84,GOLD,800,'middle',8)}`,cam:[1.08,1.12],f:[960,520]},
 {n:18,ph:2,d:(t,p)=>`<rect width="1920" height="1080" fill="${NIGHT}"/>${stars(t)}<circle cx="960" cy="520" r="300" fill="url(#halo)" opacity=".6"/>${swaddle(960,560,.9,t,{})}`,cam:[1.0,1.05],f:[960,520],g:'dark'},
 {n:18,ph:3,d:(t,p)=>`<rect width="1920" height="1080" fill="${NIGHT}"/>${stars(t)}<circle cx="960" cy="520" r="${300+60*p}" fill="url(#halo)" opacity=".7"/>${vwind(960,540,t,.7,1.1)}${swaddle(960,560,.9,t,{})}${tx('माया का स्पर्श',960,160,80,GOLD,800,'middle',8)}`,cam:[1.05,1.12],f:[960,520],g:'dark'},
 // 19 we too promise in hard times, forget when it passes... the same wind still blows
 {cut:1,n:19,ph:0,d:(t,p)=>`<rect width="1920" height="1080" fill="#3a2230"/>${lamp(1120,760,1.0,t)}${manBust(940,600,1.0,t,{fold:1,eyes:'closed',glow:.5})}${heartThread(940,690,sm(.1,.6,p),t)}`,cam:[1.0,1.08],f:[940,520]},
 {n:19,ph:1,d:(t,p)=>home(t)+manBust(mix(800,960,sm(0,.6,p)),620,.75,t,{shirt:SHIRT})+heartThread(mix(800,960,sm(0,.6,p)),690,1-sm(.3,1,p),t),cam:[1.0,1.05],f:[960,520]},
 {n:19,ph:2,d:(t,p)=>home(t)+manBust(960,620,.75,t,{shirt:SHIRT})+vwind(960,520,t,sm(0,.5,p),1.1)+`<g opacity="${sm(.3,.7,p)}">${tx('वही हवा',960,150,80,GOLD)}</g>`,cam:[1.0,1.1],f:[960,520]},
 // 20 does that promise ever come back? a small thread of light in the dark
 {cut:1,n:20,d:(t,p)=>`<rect width="1920" height="1080" fill="${NIGHT}"/>${stars(t)}<circle cx="960" cy="480" r="${120+60*sm(.3,1,p)}" fill="url(#lampg)" opacity="${.4+.5*sm(.3,1,p)}"/>${heartThread(960,480,sm(.2,.9,p),t)}<g opacity="${sm(.5,.9,p)}">${tx('?',960,250,150,GOLD,800,'middle',10)}</g>`,cam:[1.0,1.15],f:[960,480],g:'dark'},
];
