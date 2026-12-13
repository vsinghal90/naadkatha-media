// one shot per line (long lines split a/b). d(t,p) -> svg; cam [z0,z1]; f = focus point
const EN_ON=/[?&]en=1/.test(location.search);
const G='गर्भ उपनिषद',B='भागवत पुराण',GP='गरुड़ पुराण';
const W=(t,o)=>wombBG(t,o);
const SHOTS=[
 // 1 hook: promise in the womb, then the wind and the crying newborn
 {n:1,a:0,b:.55,d:(t,p)=>W(t)+baby(960,560,1.5,t,{fold:1,eyes:'closed'})+`<g opacity="${sm(.4,1,p)}">${heartThread(900,600,1,t)}</g>`,cam:[1.15,1.0]},
 {n:1,a:.55,b:1,d:(t,p)=>`<rect width="1920" height="1080" fill="${PLUM}"/>${swirl(960,540,t,1.6)}${swaddle(960,600,1.4,t,{cry:1})}<rect width="1920" height="1080" fill="#fff" opacity="${(1-sm(0,.25,p)).toFixed(2)}"/>`,cam:[1.0,1.1]},
 {n:2,d:(t,p)=>`<rect width="1920" height="1080" fill="url(#sky)"/>${stars(t)}${tx('?',960,560,mix(420,260,sm(0,.5,p)),GOLD,800,'middle',12)}${[0,1,2].map(i=>`<g opacity="${sm(.35+i*.15,.6+i*.15,p)}">${scroll(560+i*400,820)}</g>`).join('')}`,cam:[1.0,1.05]},
 {n:3,d:(t,p)=>`<rect width="1920" height="1080" fill="${NIGHT}"/>${stars(t)}${[G,B,GP].map((nm,i)=>`<g opacity="${sm(i*.28,i*.28+.12,p)}">${bookCard(400+i*560,480,nm,.95,i==Math.min(2,Math.floor(p*3.2))?.7:0)}</g>`).join('')}`,cam:[1.0,1.04]},
 {n:4,d:(t,p)=>`<rect width="1920" height="1080" fill="url(#sky)"/>${stars(t)}<path d="M0 760 Q480 700 960 740 T1920 720 V1080 H0Z" fill="${PLUM}" ${S()}/>${lamp(960,760,1.4,t)}<g opacity=".95">${silh(820,780,.5)}${silh(1100,780,.5,1)}</g>`,cam:[1.0,1.12]},
 {n:5,d:(t,p)=>`<rect width="1920" height="1080" fill="url(#dusk)"/><circle cx="1500" cy="430" r="120" fill="${GOLD}" opacity=".9"/><path d="M0 640 Q600 600 1200 640 T1920 630 V1080 H0Z" fill="#6f3f4f"/><path d="M0 700 H1920 V820 H0Z" fill="${TEAL}" opacity=".55"/><path d="M0 800 Q960 760 1920 800 V1080 H0Z" fill="#7a4a3a" ${S()}/>${tree(420,820,1.1)}${devahuti(700,690,1.05,t)}${kapila(1230,680,1.1,t,{talk:p<.8})}${lamp(960,880,.7,t)}${chip(B)}`,cam:[1.0,1.08]},
 {n:6,a:0,b:.5,d:(t,p)=>`<rect width="1920" height="1080" fill="#7a3f3a"/>${lamp(1500,980,1.5,t)}${devahuti(820,760,2.5,t)}`,cam:[1.0,1.06]},
 {n:6,a:.5,b:1,d:(t,p)=>`<rect width="1920" height="1080" fill="#8a4a36"/>${lamp(400,980,1.5,t)}${kapila(1060,800,2.4,t,{talk:true})}<g opacity="${sm(.3,.6,p)}"><circle cx="420" cy="330" r="170" fill="url(#caveg)" ${S(6)}/>${baby(420,340,.5,t,{glow:0})}</g>`,cam:[1.04,1.0]},
 {n:7,a:0,b:.5,d:(t,p)=>`<rect width="1920" height="1080" fill="url(#sky)"/>${clouds(t)}${garuda(mix(700,1060,p),mix(560,500,p),1.2,t)}${chip(GP)}`,cam:[1.0,1.1]},
 {n:7,a:.5,b:1,d:(t,p)=>`<rect width="1920" height="1080" fill="${NIGHT}"/>${clouds(t,.5)}${vishnuBack(1180,640,1.25,t)}<g transform="translate(560,800) scale(.75)">${garudaKneel(t)}</g>`,cam:[1.0,1.06]},
 {n:8,d:(t,p)=>`<rect width="1920" height="1080" fill="${CREAM}"/><g transform="translate(960,${EN_ON?440:470})"><rect x="-600" y="${EN_ON?-270:-230}" width="1200" height="${EN_ON?520:400}" rx="30" fill="#fbf3e1" ${S()}/>${scroll(-380,EN_ON?10:-20)}<text x="0" y="${EN_ON?-185:-150}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="64" fill="${INK}">ग्रंथों का वर्णन</text><text x="0" y="${EN_ON?150:130}" text-anchor="middle" font-family="Baloo 2" font-weight="600" font-size="46" fill="${TERRA}">आज की चिकित्सा नहीं</text>${steth(EN_ON?360:300,EN_ON?20:-10)}</g>`,cam:[1.0,1.04]},
 {n:9,d:(t,p)=>`<rect width="1920" height="1080" fill="${PLUM}"/><ellipse cx="960" cy="560" rx="${mix(260,520,p)}" ry="${mix(300,600,p)}" fill="url(#caveg)" ${S(8)}/>${petals(960,560,mix(.6,.95,p),t,p)}${path9(t,p)}`,cam:[1.0,1.25]},
 {n:10,d:(t,p)=>`<rect width="1920" height="1080" fill="url(#sky)"/>${stars(t)}<circle cx="960" cy="420" r="90" fill="${CREAM}" ${S()}/><circle cx="995" cy="400" r="82" fill="${NIGHT}"/>${tx('पहली रात',960,700,120)}`,cam:[1.06,1.0]},
 {n:11,d:(t,p)=>W(t)+drop(960,560,1+Math.sin(t*3)*.03,t)+chip(G),cam:[1.0,1.15]},
 {n:12,d:(t,p)=>W(t)+bubble(960,560,sm(0,.5,p),t)+tx('7 रातें',960,860,70,CREAM),cam:[1.05,1.12]},
 {n:13,d:(t,p)=>W(t)+ball(960,570,sm(0,.5,p),t)+tx('आधा महीना',960,860,70,CREAM),cam:[1.08,1.18]},
 // two counts
 {n:14,d:(t,p)=>`<rect width="1920" height="1080" fill="${NIGHT}"/>${stars(t)}${bookCard(EN_ON?470:560,470,B,.95)}${bookCard(EN_ON?1450:1360,470,GP,.95)}${tx('गिनती',960,720,90,CREAM)}${[0,1,2,3,4].map(i=>`<circle cx="${760+i*100}" cy="${EN_ON?900:800}" r="20" fill="${i<Math.floor(p*6)?GOLD:'none'}" ${S(4)}/>`).join('')}`,cam:[1.0,1.05]},
 {n:15,a:0,b:.4,d:(t,p)=>W(t)+ball(960,560,1,t)+`<circle cx="960" cy="420" r="0"/>`+tx('5 रातें',960,860,70,CREAM)+chip(B+' · '+GP),cam:[1.1,1.0]},
 {n:15,a:.4,b:1,d:(t,p)=>W(t)+`<g transform="translate(700,560)">${ball(0,0,1,t)}</g><g transform="translate(1240,560) scale(${sm(0,.3,p)})"><ellipse rx="95" ry="80" fill="#c9862e" ${S(6)}/><ellipse cx="-30" cy="-26" rx="26" ry="16" fill="#f2c35b" opacity=".7"/><path d="M0 -80 q10 -40 40 -46" fill="none" stroke="#5b3a2a" stroke-width="10"/><path d="M40 -126 q40 -10 60 20 q-40 10 -60 -20Z" fill="#2f5d4a" ${S(4)}/></g>`+tx('= बेर',1240,760,64,GOLD)+tx('10 दिन',960,900,70,CREAM),cam:[1.0,1.06]},
 {n:16,d:(t,p)=>title('पहला महीना','',t,p)+moonDial(1,t),cam:[1.0,1.04]},
 {n:17,d:(t,p)=>W(t)+form(960,560,1.3,t,1,sm(0,.6,p))+chip(GP)+moonDial(1,t),cam:[1.0,1.1]},
 {n:18,d:(t,p)=>W(t,{dark:.15})+form(960,560,1.3,t,1,sm(0,.6,p))+chip(G)+moonDial(2,t),cam:[1.1,1.0]},
 {n:19,d:(t,p)=>`<rect width="1920" height="1080" fill="${PLUM}"/><rect x="0" width="955" height="1080" fill="#5a3a5a"/>${bookCard(480,330,GP,.7)}${tx('सिर · पहला महीना',480,720,60,CREAM)}${bookCard(1440,330,G,.7)}${tx('सिर · दूसरा महीना',1440,720,60,CREAM)}<path d="M960 0 V1080" ${S(10)}/><g opacity="${sm(.4,.7,p)}">${tx('दो गिनती',960,860,64,GOLD)}</g>`,cam:[1.0,1.03]},
 {n:20,d:(t,p)=>W(t)+form(960,560,1.3,t,2,sm(0,.7,p))+moonDial(2,t),cam:[1.05,1.12]},
 {n:21,d:(t,p)=>W(t)+form(960,560,1.15,t,3,1)+['नाखून','बाल','हड्डी','त्वचा'].map((w,i)=>`<g opacity="${sm(i*.2,i*.2+.12,p)}"><circle cx="${[420,1500,420,1500][i]}" cy="${[330,330,770,770][i]}" r="110" fill="${CREAM}" ${S(6)}/>${tx(w,[420,1500,420,1500][i],[350,350,790,790][i],54,INK,800,'middle',0)}</g>`).join('')+moonDial(3,t),cam:[1.0,1.04]},
 {n:22,d:(t,p)=>W(t)+[...Array(7)].map((_,i)=>`<circle cx="960" cy="560" r="${300+i*40}" fill="none" stroke="${['#f2c35b','#e89a3c','#b5533c','#f3e4c8','#2a9d8f','#9fd3f0','#f2a0b0'][i]}" stroke-width="16" opacity="${sm(i/8,i/8+.1,p)}" stroke-dasharray="${2400*sm(i/8,i/8+.2,p)} 4000"/>`).join('')+form(960,560,1.0,t,3,1)+tx('7 धातुएँ',960,980,70,GOLD)+moonDial(4,t),cam:[1.08,1.0]},
 {n:23,d:(t,p)=>W(t)+baby(960,580,1.25,t,{eyes:'open',glow:.5})+`<g opacity="${sm(.25,.4,p)}"><g transform="translate(470,330)"><path d="M-80 0 Q0 80 80 0Z" fill="${TERRA}" ${S(6)}/><path d="M-90 0 h180" ${S(8)}/></g>${tx('भूख',470,470,64,GOLD)}</g><g opacity="${sm(.65,.8,p)}"><path transform="translate(1450,320)" d="M0 -70 Q50 0 40 30 Q30 70 0 70 Q-30 70 -40 30 Q-50 0 0 -70Z" fill="#bfe3ef" ${S(6)}/>${tx('प्यास',1450,470,64,GOLD)}</g>`+moonDial(5,t),cam:[1.0,1.06]},
 {n:24,d:(t,p)=>title('छठा महीना','',t,p)+moonDial(6,t),cam:[1.0,1.04]},
 {n:25,d:(t,p)=>W(t)+baby(960+Math.sin(t*1.6)*220,580,1.1,t,{rot:Math.sin(t*1.6)*14,eyes:'closed'})+moonDial(6,t),cam:[1.0,1.08]},
 // seventh month
 {n:26,d:(t,p)=>title('सातवाँ महीना','',t,p)+`<circle cx="960" cy="560" r="${200+p*500}" fill="url(#lampg)" opacity="${.5*p}"/>`+moonDial(7,t),cam:[1.0,1.08]},
 {n:27,d:(t,p)=>`<rect width="1920" height="1080" fill="${NIGHT}"/>${stars(t)}${[G,B,GP].map((nm,i)=>bookCard(mix(400+i*560,960+(i-1)*330,sm(.2,.8,p)),mix(480,420,sm(.2,.8,p)),nm,mix(.9,.7,sm(.2,.8,p)))).join('')}<circle cx="960" cy="450" r="${sm(.6,1,p)*420}" fill="url(#lampg)"/>`,cam:[1.0,1.06]},
 {n:28,d:(t,p)=>W(t)+baby(960,580,1.6,t,{eyes:p<.45?'closed':'open',glow:mix(.3,1,sm(.4,.6,p))})+moonDial(7,t),cam:[1.2,1.05],f:[860,480]},
 {n:29,d:(t,p)=>W(t)+baby(960,600,1.2,t,{eyes:'closed',glow:mix(.2,1,sm(.5,.8,p))})+`<g transform="translate(${960},${mix(-60,480,sm(.1,.7,p))})" opacity="${1-sm(.75,.9,p)}"><circle r="90" fill="url(#halo)"/><circle r="26" fill="#fff6d8"/></g>`+chip(G)+moonDial(7,t),cam:[1.0,1.06]},
 {n:30,d:(t,p)=>`<rect width="1920" height="1080" fill="url(#dusk)"/><path d="M0 800 Q960 760 1920 800 V1080 H0Z" fill="#7a4a3a" ${S()}/>${devahuti(560,690,1.05,t)}${kapila(1400,680,1.1,t,{talk:1})}<g transform="translate(960,330)"><circle r="190" fill="url(#caveg)" ${S(6)}/>${baby(0,10,.55,t,{eyes:'open',glow:.9})}</g>${chip(B)}`,cam:[1.0,1.05]},
 {n:31,d:(t,p)=>W(t)+baby(960,600,1.25,t,{eyes:'open'})+`<g opacity="${sm(.3,1,p)}">${memFrames(t,.6,960,540,5,1.3)}</g>`,cam:[1.0,1.1]},
 {n:32,d:(t,p)=>`<rect width="1920" height="1080" fill="#1a1024"/>${memFrames(t,sm(0,.5,p),960,540,10,.9)}${tx('याद',960,600,200,GOLD,800,'middle',10)}`,cam:[1.12,1.0]},
 {n:33,d:(t,p)=>W(t,{dark:.35})+memFrames(t,1,960,540,Math.floor(mix(4,22,sm(0,.8,p))),1.1)+baby(960,600,.9,t,{eyes:'wide',glow:.4})+chip(GP)+tx('सैकड़ों जन्म',960,960,70,CREAM),cam:[1.0,1.12]},
 {n:34,d:(t,p)=>W(t,{dark:.3})+baby(960,600,1.6,t,{eyes:'cry',tear:1,glow:.3}),cam:[1.05,1.15],f:[880,480]},
 {n:35,a:0,b:.5,d:(t,p)=>W(t,{dark:.3})+baby(1100,640,1.1,t,{eyes:'open',sad:1,glow:.3})+`<g transform="translate(560,320)"><circle cx="160" cy="200" r="16" fill="${CREAM}" ${S(4)}/><circle cx="110" cy="140" r="26" fill="${CREAM}" ${S(4)}/><ellipse rx="260" ry="150" fill="${CREAM}" ${S(6)}/>${tx('मैंने क्या किया?',0,22,62,INK,800,'middle',0)}</g>`+chip(G),cam:[1.0,1.05]},
 {n:35,a:.5,b:1,d:(t,p)=>W(t,{dark:.3})+baby(820,640,1.1,t,{eyes:'open',sad:1,glow:.3})+`<g transform="translate(1360,320)"><circle cx="-160" cy="200" r="16" fill="${CREAM}" ${S(4)}/><circle cx="-110" cy="140" r="26" fill="${CREAM}" ${S(4)}/><ellipse rx="280" ry="150" fill="${CREAM}" ${S(6)}/>${tx('क्या नहीं किया?',0,22,62,INK,800,'middle',0)}</g>`,cam:[1.05,1.0]},
 {n:36,d:(t,p)=>`<rect width="1920" height="1080" fill="#0e0810"/><g transform="translate(960,560) scale(${mix(1.2,.75,sm(0,1,p))}) translate(-960,-560)">${womb(t)}</g><rect width="1920" height="1080" fill="#0e0810" opacity=".45"/>${memFrames(t,.5,960,540,12,1.25)}${baby(960,600,.85,t,{eyes:'closed',sad:1,glow:.2})}`,cam:[1.0,1.0]},
 // promise
 {n:37,d:(t,p)=>W(t)+baby(960,560,1.8,t,{fold:1,eyes:'closed',glow:mix(.3,1,p)}),cam:[1.2,1.05],f:[850,520]},
 {n:38,d:(t,p)=>W(t)+`<path d="M760 -40 L1160 -40 L1060 1080 L860 1080Z" fill="#fff6d8" opacity="${.15+.15*sm(0,.5,p)}"/>`+baby(960,620,1.2,t,{fold:1,eyes:'open',glow:1})+heartThread(900,640,sm(.4,.8,p),t),cam:[1.0,1.08]},
 {n:39,d:(t,p)=>W(t)+baby(960,600,1.35,t,{fold:1,eyes:'closed',glow:1})+chip(G),cam:[1.08,1.0]},
 {n:40,a:0,b:.35,d:(t,p)=>W(t)+baby(960,600,1.3,t,{fold:1,eyes:'closed'})+`<g opacity="${sm(0,.5,p)}">${tx('इस गर्भ से छूट गया...',960,160,70,CREAM)}</g>`,cam:[1.0,1.06]},
 {n:40,a:.35,b:.7,d:(t,p)=>`<rect width="1920" height="1080" fill="url(#sky)"/>${stars(t)}${trishul(1300,560,1.1,t)}${baby(640,620,1.0,t,{fold:1,eyes:'open',rot:-8})}${tx('महेश्वर की शरण',1300,960,64,GOLD)}`,cam:[1.0,1.05]},
 {n:40,a:.7,b:1,d:(t,p)=>W(t)+baby(960,600,1.3,t,{fold:1,eyes:'closed'})+`<g transform="translate(880,640)">${chakra(0,0,.9,t)}</g>`+tx('दिल में विष्णु',960,980,64,GOLD),cam:[1.06,1.14],f:[900,620]},
 {n:41,d:(t,p)=>`<rect width="1920" height="1080" fill="${NIGHT}"/>${clouds(t,.5)}${vishnuBack(1180,640,1.25,t)}<g transform="translate(560,800) scale(.75)">${garudaKneel(t)}</g>${chip(GP)}`,cam:[1.06,1.0]},
 {n:42,a:0,b:.5,d:(t,p)=>`<rect width="1920" height="1080" fill="${NIGHT}"/>${lotusFeet(1200,640,1.0,t)}${baby(560,660,.9,t,{fold:1,eyes:'closed',rot:mix(0,22,sm(.2,.8,p))})}`,cam:[1.0,1.05]},
 {n:42,a:.5,b:1,d:(t,p)=>`<rect width="1920" height="1080" fill="url(#sky)"/>${stars(t)}<path d="M960 1080 Q900 700 960 480 Q1010 320 960 140" fill="none" stroke="${GOLD}" stroke-width="${30}" stroke-dasharray="${1400*sm(0,.8,p)} 2000" stroke-linecap="round"/><circle cx="960" cy="140" r="${120*sm(.6,1,p)}" fill="url(#halo)"/>${tx('मुक्ति का रास्ता',960,1000,64,GOLD)}`,cam:[1.0,1.08]},
 {n:43,d:(t,p)=>`<rect width="1920" height="1080" fill="url(#dusk)"/><path d="M0 800 Q960 760 1920 800 V1080 H0Z" fill="#7a4a3a" ${S()}/>${devahuti(640,690,1.05,t)}${kapila(1300,680,1.1,t,{talk:1})}${[...Array(12)].map((_,i)=>`<circle cx="${960+Math.cos(i*.52+t)*300}" cy="${330+Math.sin(i*.52+t)*160}" r="9" fill="${GOLD}"/>`).join('')}${tx('सबसे अनोखा',960,350,80)}${chip(B)}`,cam:[1.0,1.08]},
 {n:44,d:(t,p)=>W(t)+`<ellipse cx="960" cy="1040" rx="160" ry="60" fill="#120a14" ${S(6)}/>`+baby(960,520,1.2,t,{eyes:'closed',sad:1,rot:mix(0,-160,sm(0,.5,p))}),cam:[1.0,1.05]},
 {n:45,a:0,b:.5,d:(t,p)=>well(t)+tx('अँधेरा कुआँ',960,1000,70,CREAM),cam:[1.0,1.15]},
 {n:45,a:.5,b:1,d:(t,p)=>W(t)+baby(960,mix(640,520,p),1.1,t,{eyes:'closed',fold:1,glow:mix(.4,1,p)})+`<g opacity="${sm(.3,.8,p)}">${tx('अज्ञान से ऊपर',960,160,70,GOLD)}</g>`,cam:[1.0,1.08]},
 {n:46,d:(t,p)=>W(t,{dark:.25})+baby(760,600,1.2,t,{eyes:'wide',glow:.3,rot:6})+`<g transform="translate(1500,620)"><ellipse rx="${120+Math.sin(t*2)*6}" ry="${200}" fill="#0e0810" ${S(8)}/>${swirl(0,0,t,.4,'#8a7f9a',4)}</g>`,cam:[1.0,1.08]},
 {n:47,d:(t,p)=>W(t,{dark:.2})+baby(960,620,1.0,t,{eyes:'open',sad:1,glow:.3})+`<g opacity="${1-sm(.2,1,p)}">${memFrames(t,.6,960,540,10,mix(1,1.8,p))}</g>`,cam:[1.0,1.06]},
 // birth
 {n:48,d:(t,p)=>title('दसवाँ महीना','',t,p)+moonDial(10,t),cam:[1.0,1.06]},
 {n:49,d:(t,p)=>W(t)+swirl(960,540,t*1.4,1.5,CREAM,8)+baby(960,560,1.0,t,{eyes:'closed',rot:mix(0,170,sm(.1,.8,p))})+`<path d="M960 820 l0 160 M920 940 l40 40 l40 -40" fill="none" stroke="${GOLD}" stroke-width="14" stroke-linecap="round" opacity="${sm(.5,.8,p)}"/>`,cam:[1.0,1.1]},
 {n:50,a:0,b:.5,d:(t,p)=>tunnel(t,p)+baby(960,mix(420,560,p),mix(.5,.9,p),t,{eyes:'cry',rot:180,glow:.4})+chip(GP),cam:[1.0,1.15]},
 {n:50,a:.5,b:1,d:(t,p)=>`<rect width="1920" height="1080" fill="${CREAM}"/><rect width="1920" height="1080" fill="#fff" opacity="${(1-sm(0,.3,p)).toFixed(2)}"/>${memFrames(t,1-sm(.2,.9,p),960,540,12,mix(1,2.4,p))}${swaddle(960,600,1.2,t,{cry:1})}`,cam:[1.0,1.05]},
 {n:51,d:(t,p)=>`<rect width="1920" height="1080" fill="#8a4a36"/>${lamp(1520,960,1.4,t)}<g transform="translate(860,600) scale(1.35)">${devahutiHold(t)}</g>${chip(B)}`,cam:[1.0,1.05]},
 {n:52,d:(t,p)=>`<rect width="1920" height="1080" fill="${PLUM}"/>${swirl(960,520,t,1.4,'#bfe3ef',7)}${swaddle(960,620,1.1,t,{cry:1})}${tx('इस हवा का नाम?',960,200,80)}${chip(G)}`,cam:[1.0,1.06]},
 {n:53,d:(t,p)=>`<rect width="1920" height="1080" fill="#1a1440"/>${swirl(960,540,t*2,2.2,'#bfe3ef',8)}<rect width="1920" height="1080" fill="#fff" opacity="${(1-sm(0,.35,p))*.9}"/>${tx('वैष्णवी वायु',960,580,170,GOLD,800,'middle',10)}`,cam:[1.1,1.0]},
 {n:54,d:(t,p)=>`<rect width="1920" height="1080" fill="${PLUM}"/>${swaddle(1000,620,1.6,t,{cry:p<.4})}${swirl(700,380,t*1.5,.9,'#bfe3ef',6)}<g opacity="${1-sm(.3,.9,p)}">${memFrames(t,.7,900,420,8,mix(.6,1.6,p))}</g>`,cam:[1.0,1.08]},
 {n:55,d:(t,p)=>`<rect width="1920" height="1080" fill="${INK}"/>${['जन्म','मृत्यु','अच्छे कर्म','बुरे कर्म'].map((w,i)=>{const k=sm(.45+i*.1,.75+i*.1,p);return `<g transform="translate(${360+i*400},${540-k*80})" opacity="${(sm(i*.1,i*.1+.1,p)*(1-k)).toFixed(2)}"><circle r="150" fill="${[CREAM,'#8a7f9a',GOLD,TERRA][i]}" ${S(6)}/>${tx(w,0,20,50,INK,800,'middle',0)}</g>`}).join('')}${tx('सब',960,940,90,GOLD)}`,cam:[1.0,1.05]},
 {n:56,d:(t,p)=>home(t)+`<g transform="translate(960,760) scale(1.1)">${swaddle(0,0,.8,t,{})}</g>`+mayaVeil(t,p)+chip(GP),cam:[1.0,1.06]},
 {n:57,d:(t,p)=>`<rect width="1920" height="1080" fill="url(#sky)"/>${stars(t)}<g transform="translate(960,480) scale(4) translate(-960,-480)">${heartThread(960,480,1-sm(0,.8,p)*.7,t)}</g>${tx('गलती नहीं',960,820,90,CREAM)}`,cam:[1.0,1.08]},
 {n:58,d:(t,p)=>`<rect width="1920" height="1080" fill="${PLUM}"/>${swaddle(960,620,1.5,t,{})}${mayaVeil(t,.6+p*.4)}<path d="M${mix(1500,1080,sm(0,.7,p))} 380 q-60 40 -40 110" fill="none" stroke="#e7d4ff" stroke-width="22" stroke-linecap="round"/>${tx('माया का स्पर्श',960,1000,70,'#e7d4ff')}`,cam:[1.0,1.08]},
 // four places
 {n:59,d:(t,p)=>`<rect width="1920" height="1080" fill="url(#sky)"/>${stars(t)}${manBust(960,700,1.5,t,{eyes:'open'})}${heartThread(960,880,.35+.25*Math.sin(t*3),t)}${tx('?',1300,380,200,GOLD,800,'middle',10)}`,cam:[1.0,1.06]},
 {n:60,d:(t,p)=>`<rect width="1920" height="1080" fill="url(#sky)"/>${clouds(t,.5)}${vishnuBack(1180,640,1.25,t)}<g transform="translate(560,800) scale(.75)">${garudaKneel(t)}</g>${tx('छठा अध्याय',560,240,70,CREAM)}${chip(GP)}`,cam:[1.0,1.06]},
 {n:61,d:(t,p)=>fourPanels(t,1+Math.floor(cl(p*4.4,0,3.99))),cam:[1.0,1.0]},
 {n:62,d:(t,p)=>fourPanels(t,4,sm(.2,1,p)),cam:[1.0,1.08]},
 {n:63,d:(t,p)=>`<rect width="1920" height="1080" fill="url(#sky)"/>${stars(t)}${[0,1,2,3].map(i=>lamp(420+i*360,720,1.1,t+i)).join('')}${tx('चार जगहें',960,380,130)}`,cam:[1.0,1.05]},
 {n:64,d:(t,p)=>`<rect width="1920" height="1080" fill="url(#sky)"/>${stars(t)}${['गर्भ','बीमारी','श्मशान','कथा'].map((w,i)=>`<g opacity="${sm(i*.2,i*.2+.1,p)}">${lamp(420+i*360,660,1.1,t+i)}${tx(w,420+i*360,820,64,CREAM)}</g>`).join('')}`,cam:[1.0,1.05]},
 {n:65,d:(t,p)=>room(t,'#4a5a7a','#6a6a7a')+sickBed(900,640,1.15,t,{diya:1}),cam:[1.0,1.08]},
 {n:66,d:(t,p)=>river(t)+pyre(1260,800,.9,t)+backFig(620,780,1.1,{col:'#f3f0e6'})+backFig(420,820,.9,{col:'#f3f0e6',hair:'#6b6b6b'}),cam:[1.0,1.06]},
 {n:67,d:(t,p)=>home(t)+manBust(mix(300,860,sm(0,.6,p)),760,.9,t,{shirt:SHIRT})+heartThread(mix(300,860,sm(0,.6,p)),850,1-sm(.4,1,p),t),cam:[1.0,1.05]},
 {n:68,d:(t,p)=>`<rect width="1920" height="1080" fill="${PLUM}"/>${swaddle(560,560,1.1,t,{cry:1})}${manBust(1340,680,1.1,t,{})}${tx('=',960,600,180,GOLD)}`,cam:[1.0,1.05]},
 // katha
 {n:69,d:(t,p)=>`<rect width="1920" height="1080" fill="#3a2230"/><g transform="translate(960,660)"><path d="M-260 140 Q-300 40 -200 0 Q-120 -20 -60 40 L60 40 Q120 -20 200 0 Q300 40 260 140Z" fill="${SKIN}" ${S()}/>${lamp(0,40,1.8,t)}</g>`,cam:[1.0,1.1]},
 {n:70,d:(t,p)=>`<rect width="1920" height="1080" fill="url(#sky)"/>${stars(t)}${tx('कथा',960,600,220,GOLD,800,'middle',10)}`,cam:[1.08,1.0]},
 {n:71,d:(t,p)=>`<rect width="1920" height="1080" fill="#5a3a2a"/><rect y="820" width="1920" height="260" fill="#7a4a3a" ${S()}/>${vachak(960,520,1.15,t)}${lamp(700,800,.8,t)}${lamp(1220,800,.8,t)}${[220,1700].map(x=>backFig(x,900,.8,{col:x<900?'#e89a3c':'#f3e4c8'})).join('')}<g opacity="${sm(.3,.7,p)}"><circle cx="960" cy="1040" r="${200+Math.sin(t*3)*10}" fill="url(#caveg)" opacity=".5"/></g>${manBustBack(960,960,.9,t,sm(.3,.8,p))}`,cam:[1.0,1.06]},
 {n:72,d:(t,p)=>`<rect width="1920" height="1080" fill="#3a2230"/>${lamp(1400,900,1.3,t)}${manBust(900,700,1.4,t,{fold:1,eyes:'closed',glow:.6})}${heartThread(900,790,sm(.2,.8,p),t)}`,cam:[1.0,1.08],f:[900,700]},
 {n:73,d:(t,p)=>`<rect width="1920" height="1080" fill="#2a1a28"/>${lamp(960,980,1.8,t)}${manBust(960,820,1.5,t,{eyes:'open',glow:.5})}`,cam:[1.0,1.1],f:[960,560]},
];
function form(x,y,sc,t,stage,k){// growing form: 1 head bud, 2 limbs, 3 full curled baby
 if(stage>=3)return baby(x,y,sc,t,{eyes:'closed',glow:.5});
 const r=90+Math.sin(t*1.8)*3;
 return `<g transform="translate(${x},${y}) scale(${sc})"><circle r="260" fill="url(#lampg)" opacity=".6"/>
 <ellipse cx="20" cy="40" rx="${mix(90,120,k)}" ry="${mix(90,110,k)}" fill="${BABY}" ${S()}/>
 <circle cx="-50" cy="-60" r="${mix(30,r,k)}" fill="${BABY}" ${S()}/>
 ${stage>=2?`<path d="M-10 40 Q-60 ${mix(40,90,k)} -50 ${mix(60,120,k)}" fill="none" stroke="${BABY}" stroke-width="${mix(4,34,k)}" stroke-linecap="round"/><path d="M80 100 Q${mix(80,140,k)} 140 ${mix(90,150,k)} 160" fill="none" stroke="${BABY}" stroke-width="${mix(4,40,k)}" stroke-linecap="round"/>`:''}
 <circle cx="-80" cy="-70" r="${6*k}" fill="${INK}" opacity=".7"/></g>`}
function tunnel(t,p){let s=`<rect width="1920" height="1080" fill="#3a1f2f"/>`;for(let i=0;i<12;i++){const k=((t*.9+i/12)%1),r=k*k*1500;s+=`<ellipse cx="960" cy="540" rx="${r}" ry="${r*.7}" fill="none" stroke="${i%2?'#b5533c':'#e89a3c'}" stroke-width="${8+k*50}" opacity="${(.9*(1-k*.4)).toFixed(2)}"/>`}
 return s+`<circle cx="960" cy="540" r="${120+p*240}" fill="#fff6d8" opacity=".85"/>`}
function devahutiHold(t){return `${devahuti(0,0,1,t)}<g transform="translate(10,30) scale(.55)">${swaddle(0,0,1,t,{cry:1})}</g>`}
function manBustBack(x,y,sc,t,k){return `<g transform="translate(${x},${y}) scale(${sc})"><circle cy="-80" r="${200+80*k}" fill="url(#lampg)" opacity="${k}"/><path d="M-170 200 Q-170 20 -80 -10 L80 -10 Q170 20 170 200Z" fill="${SHIRT}" ${S()}/><ellipse cx="0" cy="-90" rx="74" ry="86" fill="${INK}" ${S()}/></g>`}
