// Garuda after-death (womb part 2): one shot per line (long lines split a/b). d(t,p) -> svg; cam [z0,z1]; f focus
const EN_ON=/[?&]en=1/.test(location.search);
const GP='गरुड़ पुराण';
const BG=c=>`<rect width="1920" height="1080" fill="${c}"/>`;
const NT=t=>BG(NIGHT)+stars(t);
const ROOM=t=>`<rect width="1920" height="1080" fill="#3a2f4f"/><rect x="0" y="700" width="1920" height="380" fill="#5a3f4a"/><rect x="1380" y="160" width="300" height="360" fill="#22264a" ${S()}/><path d="M1530 160 v360 M1380 340 h300" ${S(6)}/>${lamp(260,700,1,t)}`;
const DEATH=t=>ROOM(t)+sickBed(820,720,.9,t);
const doots=(t,x1=1500,x2=380,sc=.9,k=1)=>`<g opacity="${k}">${yamadoot(x1,640,sc,t)}${yamadoot(x2,640,sc,t,{flip:1,ph:.4})}</g>`;
const day=(n,lab,t,p,parts)=>BG(PLUM)+`<circle cx="960" cy="470" r="${300}" fill="url(#lampg)" opacity=".5"/>`+soulFig(960,520,1.6,t,{parts,pinda:1,glow:.7})+tx(lab,1500,330,92,GOLD)+tx(n,420,330,92,CREAM)+pindaPlate(960,930,.7,t,4);
const SHOTS=[
 // ---- cold open
 {n:1,a:0,b:.5,d:(t,p)=>NT(t)+`<circle cx="960" cy="560" r="${380+Math.sin(t*2)*10}" fill="url(#lampg)" opacity=".35"/>`+yama(960,600,1.2,t,{halo:0})+`<rect width="1920" height="1080" fill="${INK}" opacity="${(.55*(1-sm(0,.6,p))).toFixed(2)}"/>`,cam:[1.15,1.0],f:[960,420]},
 {n:1,a:.5,b:1,d:(t,p)=>hall(t)+throne(960,650,.9)+soulFig(960,520,.7,t,{glow:.9})+`<g transform="translate(${mix(1500,1200,sm(0,1,p))},0)">${kalash(0,780,1,t,1)}</g>`+tx('?',1500,330,220,GOLD),cam:[1.0,1.12],f:[960,600]},
 {n:2,a:0,b:.5,d:(t,p)=>NT(t)+chip(GP)+`<g opacity="${1-sm(.6,1,p)}">${yama(700,620,1,t,{noose:1})}</g>`+`<g opacity="${sm(.2,.6,p)}">${yama(1260,620,1,t,{four:1,halo:.7,smile:1})}</g><path d="M960 160 V980" ${S(8)} opacity=".6"/>`,cam:[1.0,1.06]},
 {n:2,a:.5,b:1,d:(t,p)=>hall(t)+yama(960+mix(-300,0,sm(0,.6,p)),620,1.1,t,{four:1,halo:.8,smile:1})+soulFig(1500,640,.7,t),cam:[1.0,1.08]},
 {n:3,d:(t,p)=>W(t)+baby(960,560,1.4,t,{fold:1,eyes:'closed'})+`<g opacity="${sm(.3,.6,p)}">${heartThread(900,600,1,t)}</g>`+tx('वादा',960,240,110,GOLD),cam:[1.1,1.0]},
 {n:4,d:(t,p)=>BG(PLUM)+swirl(960,540,t,1.2)+`<g opacity="${1-sm(.3,.7,p)}">${swaddle(560,600,1,t,{})}</g><g opacity="${sm(.3,.7,p)}">${soulFig(1360,560,1,t)}</g>`+`<path d="M700 540 Q960 380 1220 540" fill="none" stroke="${GOLD}" stroke-width="10" stroke-dasharray="${1400*sm(0,.8,p)} 2000"/>`,cam:[1.0,1.06]},
 // ---- ch 1 Garuda asks
 {n:5,d:(t,p)=>title('गरुड़ का सवाल','',t,p),cam:[1.0,1.04]},
 {n:5,a:.35,b:1,d:(t,p)=>BG(NIGHT)+clouds(t,.5)+vishnuBack(1180,640,1.25,t)+`<g transform="translate(560,800) scale(.75)">${garudaKneel(t)}</g>`+chip(GP),cam:[1.0,1.06]},
 {n:6,d:(t,p)=>BG(NIGHT)+clouds(t,.5)+`<g transform="translate(760,780) scale(1.05)">${garudaKneel(t)}</g>`+tx('?',1250,380,200,GOLD),cam:[1.06,1.14],f:[800,640]},
 {n:7,d:(t,p)=>BG(NIGHT)+clouds(t,.4)+vishnuBack(960,660,1.5,t)+`<circle cx="960" cy="400" r="${300+Math.sin(t*2)*10}" fill="url(#halo)" opacity=".5"/>`,cam:[1.0,1.1],f:[960,480]},
 // ---- ch 2 final hour
 {n:8,d:(t,p)=>title('आख़िरी घड़ी','',t,p),cam:[1.0,1.04]},
 {n:9,a:0,b:.5,d:(t,p)=>DEATH(t)+familyCry(820,900,.75,t),cam:[1.0,1.08],f:[700,700]},
 {n:9,a:.5,b:1,d:(t,p)=>DEATH(t)+familyCry(820,900,.75,t)+`<g opacity="${sm(0,.4,p)}">${houseIcon(1500,330,.6)}</g>`,cam:[1.12,1.2],f:[500,600]},
 {n:10,d:(t,p)=>DEATH(t)+`<rect width="1920" height="1080" fill="#fff" opacity="${(.15+.5*sm(.2,.7,p)).toFixed(2)}"/>`+`<g opacity="${sm(.2,.6,p)}">${stars(t)}<circle cx="960" cy="400" r="${200+p*200}" fill="url(#halo)"/></g>`,cam:[1.0,1.15],f:[460,640]},
 {n:11,d:(t,p)=>DEATH(t)+`<g opacity="${sm(0,.4,p)}">${doots(t,1520,180,.95)}</g>`,cam:[1.12,1.0]},
 {n:12,a:0,b:.6,d:(t,p)=>DEATH(t)+doots(t,1600,180,.85)+soulFig(mix(470,760,sm(0,.8,p)),mix(640,380,sm(0,.8,p)),.55,t,{look:1,sad:1}),cam:[1.0,1.12],f:[620,520]},
 {n:12,a:.6,b:1,d:(t,p)=>DEATH(t)+soulFig(900,330,.9,t,{look:1,sad:1,tears:1}),cam:[1.2,1.28],f:[700,440]},
 {n:13,a:0,b:.45,d:(t,p)=>desert(t,{sky:'#2a2640'})+soulFig(960,600,.55,t,{sad:1,noose:1})+yamadoot(1180,640,.6,t)+yamadoot(740,640,.6,t,{flip:1})+`<g opacity="${sm(.3,.8,p)}">${yama(960,330,.6,t,{seat:1,halo:.4})}</g>`,cam:[1.0,1.08]},
 {n:13,a:.45,b:1,d:(t,p)=>NT(t)+clouds(t,.5)+soulFig(mix(1600,500,sm(0,1,p)),mix(300,640,sm(0,1,p)),.6,t,{noose:1})+houseIcon(400,820,.8),cam:[1.0,1.06]},
 {n:14,d:(t,p)=>ROOM(t)+`<path d="M200 760 h900 v60 h-900z" fill="#fbf3e1" ${S()}/>`+soulFig(mix(1300,1100,sm(0,.5,p)),520,.8,t,{sad:1,noose:1})+`<path d="M1100 440 Q1350 380 1560 520" fill="none" stroke="#c9a05a" stroke-width="10"/>`+yamadoot(1640,640,.85,t),cam:[1.0,1.08]},
 {n:15,d:(t,p)=>BG('#2a2640')+stars(t)+pyre(960,860,1.2,t)+soulFig(1500,420,.6,t,{sad:1,look:1}),cam:[1.0,1.1],f:[960,700]},
 // ---- ch 3 ten days
 {n:16,a:0,b:.45,d:(t,p)=>title('दस दिन, दस पिंड','',t,p),cam:[1.0,1.04]},
 {n:16,a:.45,b:1,d:(t,p)=>BG(PLUM)+lamp(960,820,1,t)+pindaPlate(960,780,1.1,t,Math.floor(sm(0,.8,p)*4.9))+person(520,700,1,t,{col:TERRA,give:1})+tx('10 दिन',1450,330,92,GOLD),cam:[1.0,1.08]},
 {n:17,d:(t,p)=>day('पहला दिन','सिर',t,p,1),cam:[1.0,1.06]},
 {n:18,d:(t,p)=>day('दूसरा दिन','गर्दन',t,p,2),cam:[1.0,1.06]},
 {n:19,d:(t,p)=>day('तीसरा दिन','दिल',t,p,3),cam:[1.06,1.0]},
 {n:20,d:(t,p)=>day('',['पीठ','नाभि','कमर','जांघें','घुटने','पैर'][Math.min(5,Math.floor(p*6))],t,p,4+Math.floor(p*6)),cam:[1.0,1.05]},
 {n:21,d:(t,p)=>day('दसवाँ दिन','',t,p,10)+`<g opacity="${sm(.2,.4,p)}">${tx('भूख',470,560,84,GOLD)}</g><g opacity="${sm(.55,.75,p)}">${tx('प्यास',1450,560,84,GOLD)}</g>`,cam:[1.0,1.08]},
 {n:22,d:(t,p)=>BG(PLUM)+pindaPlate(960,560,2.0,t,4)+[['शरीर',960,200,[[780,420],[1140,420]]],['यमदूत',400,430,[[860,520]]],['उसका',1590,430,[[1060,520]]]].map(([w,x,y,L],i)=>`<g opacity="${sm(i*.22,i*.22+.12,p)}">${L.map(([lx,ly])=>`<path d="M${x+(x<900?160:x>1000?-160:0)} ${y+(x==960?60:30)} L${lx} ${ly}" stroke="${CREAM}" stroke-width="5" stroke-dasharray="10 12" opacity=".7"/>`).join('')}${tx(w,x,y,70,i==2?GOLD:CREAM)}</g>`).join(''),cam:[1.0,1.04]},
 {n:23,d:(t,p)=>BG(PLUM)+soulFig(960,560,1.2,t,{pinda:1,sad:1})+tx(p<.6?'11 · 12':'13वाँ दिन',960,240,100,p<.6?CREAM:GOLD)+`<g opacity="${sm(.6,1,p)}">${yamadoot(1500,640,.8,t)}</g>`,cam:[1.0,1.1]},
 // ---- ch 4 road
 {n:24,a:0,b:.4,d:(t,p)=>title('यम का मार्ग','',t,p),cam:[1.0,1.04]},
 {n:24,a:.4,b:1,d:(t,p)=>desert(t)+soulFig(960,mix(660,620,p),.85,t,{pinda:1,sad:1,noose:1})+yamadoot(1300,640,.9,t)+yamadoot(620,640,.9,t,{flip:1,ph:.3}),cam:[1.1,1.0],f:[960,640]},
 {n:25,d:(t,p)=>BG('#2a2640')+stars(t)+citiesPath(t,Math.floor(sm(0,1,p)*16))+tx('86,000 योजन',600,200,80,GOLD)+tx('1 साल',1500,900,80,CREAM),cam:[1.0,1.05]},
 {n:26,d:(t,p)=>desert(t,{suns:1})+soulFig(960,640,1.0,t,{pinda:1,sad:1,noose:1}),cam:[1.0,1.1],f:[960,560]},
 {n:27,d:(t,p)=>BG('#2a2640')+stars(t)+citiesPath(t,1+Math.floor(sm(0,1,p)*15),{soul:1})+moonDial(Math.min(10,1+Math.floor(p*10)),t),cam:[1.0,1.06]},
 // ---- ch 5 forgotten promise
 {n:28,d:(t,p)=>desert(t,{sky:'#3a2f4f'})+soulFig(760,640,.7,t,{pinda:1,sad:1})+`<g opacity="${sm(.3,.7,p)}"><circle cx="1300" cy="420" r="230" fill="url(#caveg)" ${S(6)}/>${baby(1300,430,.6,t,{fold:1,glow:0})}</g>`,cam:[1.0,1.08]},
 {n:29,d:(t,p)=>BG(PLUM)+soulFig(960,560,1.4,t,{pinda:1,sad:1,tears:1})+memFrames(t,.7),cam:[1.08,1.18],f:[960,460]},
 {n:30,a:0,b:.4,d:(t,p)=>desert(t,{sky:'#3a2f4f'})+waterPot(960,700,1.4)+tx('पानी',960,330,96,CREAM),cam:[1.0,1.06]},
 {n:30,a:.4,b:.75,d:(t,p)=>BG('#5a3f4a')+cow(960,700,1.4,t),cam:[1.0,1.06]},
 {n:30,a:.75,b:1,d:(t,p)=>BG('#7a3f3a')+lamp(1500,980,1.5,t)+vachak(960,640,1.2,t),cam:[1.0,1.06]},
 {n:31,d:(t,p)=>desert(t,{sky:'#3a2f4f'})+yamadoot(560,660,1,t,{talk:1,flip:1})+soulFig(1300,640,.7,t,{pinda:1,sad:1,noose:1})+`<g opacity="${sm(.3,.6,p)}">${houseIcon(1500,260,.4)}</g>`,cam:[1.0,1.08]},
 {n:32,d:(t,p)=>desert(t,{sky:'#3a2f4f'})+yamadoot(1300,660,1,t,{talk:1})+soulFig(640,640,.7,t,{pinda:1,sad:1,noose:1}),cam:[1.08,1.0]},
 // ---- ch 6 Vaitarani
 {n:33,a:0,b:.35,d:(t,p)=>title('वैतरणी','',t,p),cam:[1.0,1.04]},
 {n:33,a:.35,b:1,d:(t,p)=>river(t)+soulFig(960,430,.5,t,{pinda:1,sad:1,noose:1})+tx('100 योजन',1500,300,80,GOLD),cam:[1.0,1.08]},
 {n:34,d:(t,p)=>river(t)+boat(1100,640,1.3,t,{man:1,talk:1})+soulFig(500,430,.55,t,{pinda:1,sad:1}),cam:[1.08,1.0]},
 {n:35,d:(t,p)=>BG(CREAM)+cow(700,640,1.2,t)+person(1250,600,1.2,t,{col:TERRA,give:1})+`<g opacity="${sm(.4,.8,p)}">${tx('दान',960,240,130,GOLD)}</g>`+`<g opacity="${sm(.6,1,p)}">${boat(1500,950,.6,t)}</g>`,cam:[1.0,1.06]},
 {n:36,d:(t,p)=>coldCity(t)+soulFig(960,700,.6,t,{pinda:1,sad:1,tears:1})+tx('×100',1560,240,100,'#fff'),cam:[1.0,1.08]},
 {n:37,d:(t,p)=>coldCity(t)+soulFig(960,600,1.2,t,{pinda:1,sad:1,tears:1,look:Math.sin(t*1.5)>0}),cam:[1.1,1.0],f:[960,500]},
 // ---- ch 7 four gates
 {n:38,a:0,b:.35,d:(t,p)=>title('चार द्वार','',t,p),cam:[1.0,1.04]},
 {n:38,a:.35,b:1,d:(t,p)=>cityGates(t,p<.4?'s':'nesw'),cam:[1.0,1.05]},
 {n:39,d:(t,p)=>cityGates(t,'new'),cam:[1.05,1.0]},
 {n:40,d:(t,p)=>jewelRoad(t)+chariot(960,mix(1000,760,sm(0,1,p)),.9,t),cam:[1.0,1.1],f:[960,600]},
 {n:41,d:(t,p)=>jewelRoad(t)+tx('?',960,320,200,INK),cam:[1.0,1.06]},
 {n:42,a:0,b:.5,d:(t,p)=>desert(t,{suns:1})+hut(760,700,1)+person(760,700,.9,t,{col:SAFF,old:1})+person(1240,700,.9,t,{col:TEAL,give:1,flip:1}),cam:[1.0,1.06]},
 {n:42,a:.5,b:1,d:(t,p)=>coldCity(t)+fireSmall(960,820,1.6,t)+person(640,760,.9,t,{col:SAFF,old:1})+person(1280,760,.9,t,{col:TERRA,flip:1}),cam:[1.0,1.06]},
 {n:43,d:(t,p)=>ROOM(t)+person(720,700,1.1,t,{col:'#9a6aa0',sad:1})+person(1200,700,1.1,t,{col:TEAL,give:1,flip:1})+`<g opacity="${sm(.4,.8,p)}"><circle cx="960" cy="560" r="300" fill="url(#lampg)" opacity=".5"/></g>`,cam:[1.0,1.08]},
 {n:44,a:0,b:.5,d:(t,p)=>BG(CREAM)+`<path d="M760 380 l60 60 M820 380 l-60 60" ${S(14)} stroke="${TERRA}"/>`+tx('गुस्सा',790,560,80,TERRA)+`<path d="M1100 380 l60 60 M1160 380 l-60 60" ${S(14)} stroke="${TERRA}"/>`+tx('लालच',1130,560,80,TERRA),cam:[1.0,1.06]},
 {n:44,a:.5,b:1,d:(t,p)=>ROOM(t)+person(600,700,1,t,{col:'#9a6aa0',old:1,fem:1})+person(860,700,1,t,{col:SAFF,old:1})+person(1300,700,1.1,t,{col:TEAL,give:1,flip:1}),cam:[1.0,1.06]},
 {n:45,d:(t,p)=>BG(CREAM)+['किसी का बुरा','किसी का धन','किसी की निंदा'].map((w,i)=>`<g opacity="${sm(i*.28,i*.28+.12,p)}">${tx(w,960,300+i*200,72,INK,800,'middle',0)}<path d="M640 ${280+i*200} H1280" stroke="${TERRA}" stroke-width="10" opacity="${sm(i*.28+.1,i*.28+.2,p)}"/></g>`).join(''),cam:[1.0,1.04]},
 // ---- ch 8 assembly
 {n:46,a:0,b:.4,d:(t,p)=>title('धर्मराज की सभा','',t,p),cam:[1.0,1.04]},
 {n:46,a:.4,b:1,d:(t,p)=>hall(t)+throne(960,650,.9)+umbrella(960,250,.9)+yama(960,560,.95,t,{seat:1}),cam:[1.0,1.1],f:[960,500]},
 {n:47,d:(t,p)=>hall(t)+[400,760,1160,1520].map((x,i)=>person(x,700,.9,t,{col:[TEAL,SAFF,'#9a6aa0',TERRA][i],ph:i*.2})).join(''),cam:[1.0,1.06]},
 {n:48,d:(t,p)=>hall(t)+chitragupta(960,640,1.3,t)+tx('चित्रगुप्त',960,250,90,INK,800,'middle',0),cam:[1.08,1.0],f:[960,560]},
 {n:49,d:(t,p)=>hall(t)+soulFig(960,mix(980,620,sm(0,1,p)),.9,t,{glow:1}),cam:[1.0,1.08]},
 {n:50,d:(t,p)=>hall(t)+throne(1300,650,.8)+yama(mix(1300,1000,sm(.2,.9,p)),mix(560,620,sm(0,.4,p)),.9,t,{smile:1})+soulFig(500,640,.8,t,{glow:1}),cam:[1.0,1.06]},
 {n:51,d:(t,p)=>hall(t)+`<circle cx="960" cy="420" r="${sm(0,.4,p)*520}" fill="url(#halo)" opacity=".6"/>`+yama(960,620,1.15,t,{four:1,halo:.8,smile:1}),cam:[1.1,1.0],f:[960,420]},
 {n:52,a:0,b:.35,d:(t,p)=>hall(t)+throne(960,650,.9)+soulFig(960,520,.7,t,{glow:1})+yama(1350,620,.9,t,{smile:1,flip:1}),cam:[1.0,1.06]},
 {n:52,a:.35,b:.6,d:(t,p)=>hall(t)+throne(700,650,.85)+soulFig(700,520,.75,t,{glow:1})+yamaNamaste(1200,600,.95,t),cam:[1.0,1.08],f:[950,500]},
 {n:52,a:.6,b:1,d:(t,p)=>washClose2(t,p),cam:[1.06,1.0]},
 {n:53,d:(t,p)=>hall(t)+yama(960,620,1,t,{talk:1,smile:1})+[300,560,1360,1620].map((x,i)=>`<g opacity="${sm(.2,.6,p)}">${person(x,780,.7,t,{col:[TEAL,SAFF,'#9a6aa0',TERRA][i],ph:i*.3})}</g>`).join(''),cam:[1.0,1.06]},
 {n:54,d:(t,p)=>hall(t)+yama(960,620,1.15,t,{talk:1,smile:1,halo:.5}),cam:[1.12,1.2],f:[960,440]},
 // ---- Aha
 {n:55,d:(t,p)=>NT(t)+`<g opacity="${1-sm(.5,.9,p)}">${yama(700,620,.9,t,{noose:1})}</g>`+`<g opacity="${sm(.1,.4,p)}"><circle cx="1300" cy="420" r="230" fill="url(#caveg)" ${S(6)}/>${baby(1300,430,.6,t,{fold:1,glow:0})}</g>`,cam:[1.0,1.06]},
 {n:56,d:(t,p)=>hall(t)+yama(960,620,1.1,t,{four:1,halo:.9,smile:1})+soulFig(1520,700,.6,t,{glow:1}),cam:[1.0,1.1],f:[960,500]},
 {n:57,a:0,b:.5,d:(t,p)=>desert(t,{suns:1})+person(760,700,1,t,{col:SAFF,old:1})+person(1160,700,1,t,{col:TEAL,give:1,flip:1})+waterPot(1000,720,.6),cam:[1.0,1.08]},
 {n:57,a:.5,b:1,d:(t,p)=>ROOM(t)+person(760,700,1,t,{col:'#9a6aa0',sad:1})+person(1160,700,1,t,{col:TEAL,give:1,flip:1})+`<circle cx="960" cy="540" r="${200+p*500}" fill="url(#lampg)" opacity="${.6*p}"/>`,cam:[1.0,1.15],f:[960,540]},
];
const W=(t,o)=>wombBG(t,o);
