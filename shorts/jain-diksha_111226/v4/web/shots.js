// Shots on the v2 voice timeline (absolute seconds). w = then/now tag, x = dissolve into this shot (world change), else hard cut.
const P0=(o)=>Object.assign({crown:1,orn:3,hair:1,eyes:'open'},o);
const NOWSK={top:'#041c22',bot:'#123f46'};
function walkers(t,p,n,o={}){let s='';for(let i=0;i<n;i++){const x=(o.x||540)+(i-(n-1)/2)*(o.gap||170),y=(o.y||1300)-p*(o.rise||0),sc=(o.sc||.5);s+=person(x,y,sc,t+i*.4,{back:1,cloth:'white',sleeves:1,hair:0,hood:(o.hood&&i%2)?1:0,walk:1,seed:i,pose:{R:[150,-20],L:[-132,30],rs:1,ls:-1}})+(o.broom?broom(x+150*sc,y-20*sc,sc*1.1,8):'')}return s}
const SHOTS=[
// L1 hook: two young people walk out of the lit doorway, away from us, into the night
{s:0,w:'now',cam:[1.0,1.12],f:[540,900],g:'night',d:(t,p)=>lay(.2,doorway(t,{open:1}))+person(mix(330,300,p),1900,1.55,t,{c1:TEAL,walk:1,hair:1,seed:1,eyes:'calm',orn:0,warm:1,sepOp:.35,look:.4})+person(mix(770,800,p),1930,1.5,t,{c1:KUM,top:TEAL,fem:1,walk:1,hair:1,seed:2,eyes:'calm',orn:1,warm:1,sepOp:.35,look:-.4})+bokeh(t,8,2,'#ffb07a',.14)+fgLamps(t)},
{s:1.95,cam:[1,.82],f:[540,1100],g:'night',d:(t,p)=>doorway(t,{open:mix(1,.25,p)})+person(mix(420,380,p),mix(1560,1760,p),mix(.66,.8,p),t,{c1:TEAL,walk:1,seed:1,eyes:'calm',orn:0})+person(mix(680,720,p),mix(1580,1780,p),mix(.62,.76,p),t,{c1:KUM,top:TEAL,fem:1,walk:1,seed:2,eyes:'calm',orn:1,look:-.6})},
{s:3.35,cam:[1.5,1.75],f:[840,900],g:'warm',d:(t,p)=>doorway(t,{open:.25,fame:sm(0,.4,p)})},
// L2 sadhu / sadhvi on the day of diksha (faceless, from behind), white cloth arrives; name turns to dust
{s:4.35,w:'now',x:1,cam:[1.05,1.15],f:[540,1000],g:'ice',px:[30,-30],d:(t,p)=>sky(t,{top:'#0a3a40',bot:'#7fc8c8',n:40,sop:.5})+lay(.3,hills(t,1500,'#1a5a5a',120,2))+rays(540,0,t,{n:8,spread:50,op:.35})+lay(.8,walkers(t,p,2,{x:540,y:1500,gap:300,sc:.72,broom:1,hood:1}))+bokeh(t,8,5,ICE,.12)},
{s:6.7,cam:[1.1,1.2],f:[540,900],g:'ice',d:(t,p)=>sky(t,{top:'#0a3a40',bot:'#2a7a7a',n:60})+rays(540,200,t,{n:10,spread:360,a:270,len:900,op:.3})+person(540,1420,.9,t,{back:1,cloth:'white',sleeves:1,hair:0,seed:3,pose:POSE.fold})+`<g transform="translate(540,${f1(mix(400,900,sm(0,.8,p)))}) rotate(${f1(mix(-20,0,p))})" opacity="${f1(1-sm(.7,1,p))}"><path d="M-160 0 Q0 -40 160 0 Q140 120 160 220 Q0 180 -160 220 Q-140 120 -160 0Z" fill="${ICE}" ${S(5)}/></g>`},
{s:7.95,cam:[1.6,1.9],f:[540,900],g:'warm',d:(t,p)=>`<rect x="-300" y="-300" width="1680" height="2520" fill="#0d3238"/>`+nameplate(540,900,2.4,t,{dust:sm(.1,.95,p)})},
// L3 every step repeats one day 2,500 years old
{s:9.9,w:'now',cam:[1,1.1],f:[540,1300],g:'cool',d:(t,p)=>sky(t,{top:'#06262B',bot:'#0f4a50',n:80})+lay(.4,`<path d="M240 1920 L500 900 L580 900 L840 1920Z" fill="#1d5a60" ${S(6)}/>`)+glow(540,1300,500,'glowK',.35)+footprints(t,540,1800,540,950,9,mix(.35,1,sm(0,.9,p)),1.4)},
{s:11.25,cam:[.9,1.6],f:[540,960],g:'cool',d:(t,p)=>{let s=sky(t,{top:'#02161a',bot:'#0a2f35',n:160,seed:9});for(let i=0;i<9;i++){const z=((i/9+p*1.6)%1),r=60+z*z*1300;s+=`<circle cx="540" cy="960" r="${f1(r)}" fill="none" stroke="${i%3?TEAL:KUM}" stroke-width="${f1(3+z*14)}" opacity="${f1(.15+z*.6)}"/>`}
 const yr=Math.round(2025-Math.min(1,p*1.25)*2500);return s+glow(540,960,200,'glowT',.6)+card(540,1000,yr>0?`${yr}`:`ढाई हज़ार साल पहले`,yr>0?150:84,yr>0?ICE:KUM)}},
{s:13.65,fg:'lamps',w:'then',x:1,cam:[1.15,1],f:[540,1000],g:'dawn',d:(t,p)=>palace(t,{y:1250})+lay(1,person(540,1500,.62,t,P0({look:-.3,seed:4})))},
// L4 palace, family, everything; but the mind knew
{s:15.85,fg:'lamps',w:'then',cam:[1,1.12],f:[540,900],px:[-40,40],g:'night',d:(t,p)=>palace(t,{y:1350})+lay(1.2,person(300,1650,.5,t,P0({seed:5,smile:1})))},
{s:18.1,cam:[1.05,1.12],f:[540,1100],px:[30,-30],g:'warm',d:(t,p)=>`<rect x="-300" y="-300" width="1680" height="2520" fill="#3a2a26"/>`+lay(.2,`<rect x="-300" y="400" width="1680" height="900" fill="#5a3a30"/>`+[160,540,920].map(ax=>`<path d="M${ax-130} 1300 L${ax-130} 700 Q${ax} 560 ${ax+130} 700 L${ax+130} 1300Z" fill="#7a4a38" ${S(6)}/>`).join('')+glow(540,800,500,'glowK',.4))
 +lay(.7,person(280,1520,.56,t,{c1:'#2a8a8a',c2:'#1a5a5a',orn:2,hair:1,eyes:'calm',seed:6,crown:.0,pose:POSE.rest})+person(800,1520,.54,t,{c1:'#d86a8a',c2:'#a04a6a',top:'#2a8a8a',fem:1,orn:3,hair:1,eyes:'calm',seed:7,smile:1,pose:POSE.rest}))+lay(1,person(540,1560,.66,t,P0({seed:8,smile:1})))},
{s:19.1,cam:[1.2,1.05],f:[540,1100],px:[60,-60],g:'warm',d:(t,p)=>{let s=`<rect x="-300" y="-300" width="1680" height="2520" fill="#3a2a26"/>`+glow(540,1100,700,'glowK',.5);
 for(let i=0;i<26;i++){const x=R(i)*1100,y=1100+R(i*3)*700,c=[KUM,TEAL,ICE,'#e7b55a'][i%4];s+=lay(.4+R(i*5),`<path d="M${f1(x)} ${f1(y-40)} l40 40 l-40 40 l-40 -40z" fill="${c}" ${S(4)}/>`+glow(x,y,50,'glowI',.3+.3*Math.sin(t*3+i)))}
 return s+lay(1,`<path d="M100 1920 L180 1500 L900 1500 L980 1920Z" fill="#7a4a38" ${S(6)}/>`)}},
{s:20.15,cam:[1.0,1.12],f:[540,850],g:'night',d:(t,p)=>palace(t,{y:1900})+person(540,1700,2.5,t,P0({eyes:p>.45?'calm':'open',seed:9,look:.3}))+glow(540,1300,mix(40,260,sm(.3,1,p)),'glowI',sm(.3,1,p))},
{s:21.5,cam:[1,1.15],f:[540,800],g:'dawn',d:(t,p)=>sky(t,{top:'#06262B',bot:'#2a6a70',n:150})+rays(540,-100,t,{n:8,spread:50,op:.3*p})+lay(.3,`<path d="M-300 1920 L-300 0 L1380 0 L1380 1920 L900 1920 L900 600 Q540 260 180 600 L180 1920Z" fill="#14424a" ${S(8)}/>`)+lay(1,person(540,1800,.95,t,P0({back:1,seed:10})))},
// L5 gods descend from the sky
{s:23.1,w:'then',x:1,cam:[1,1.08],f:[540,700],g:'ice',d:(t,p)=>sky(t,{top:'#0a3a46',bot:'#6ac0c6',n:60})+rays(540,-120,t,{n:12,spread:70,op:.5})+lay(.3,cloud(150,1500,1.4,'#bfe9ee',.8)+cloud(900,1600,1.5,'#bfe9ee',.8))+[0,1,2,3,4].map(i=>god(160+i*190,mix(-300,560+Math.abs(i-2)*90,sm(i*.08,.7+i*.06,p)),.38,t,{seed:i,op:sm(i*.08,.3+i*.08,p)})).join('')},
{s:24.6,cam:[1.15,1.25],f:[540,900],g:'ice',d:(t,p)=>sky(t,{top:'#0a3a46',bot:'#6ac0c6',n:40})+rays(540,-120,t,{n:12,spread:70,op:.5})+[0,1,2].map(i=>god(240+i*300,mix(820,880,p)+(i==1?-40:40),.62,t,{seed:i})).join('')},
// L6 gods speak (chorus, lip-synced), then the path of truth opens
{s:25.55,w:'then',cam:[1.5,1.6],f:[540,700],g:'ice',d:(t,p)=>sky(t,{top:'#0a3a46',bot:'#6ac0c6',n:30})+rays(540,-120,t,{n:10,spread:60,op:.45})+[-1,0,1].map(i=>god(540+i*330,1060+Math.abs(i)*40,.9,t,{seed:i+3,talk:talk(t,'gods'),pose:i==0?POSE.giveBoth:POSE.fold})).join('')},
{s:26.9,cam:[1.15,1.05],f:[540,900],g:'dawn',d:(t,p)=>{let s=sky(t,{top:'#0a3a46',bot:'#ffb08a',mid:.7,midc:'#3a8a8a',n:40});s+=rays(540,1100,t,{n:9,spread:30,a:-90,op:.6*sm(0,.6,p),k:1,len:1200});
 s+=lay(.3,`<path d="M540 1100 L${f1(mix(540,300,sm(0,.7,p)))} 1920 L${f1(mix(540,780,sm(0,.7,p)))} 1920Z" fill="#ffd8b8" opacity=".85"/>`+hills(t,1180,'#3a8a80',60,4));
 ['deer','bird','cow','man'].forEach((a,i)=>{const k=sm(.2+i*.12,.6+i*.1,p),x=[350,720,420,660][i],y=[1300,1250,1620,1500][i];s+=lay(.6,`<g opacity="${f1(k)}">`+devotee(x,y,1,t,{seed:i+20,arm:a=='man'?1:0,c:[TEAL,ICE,KUM,'#7fd7c7'][i]})+'</g>')});
 return s+[-1,0,1].map(i=>god(540+i*300,420+Math.abs(i)*60,.38,t,{seed:i,talk:talk(t,'gods')})).join('')+lay(1.1,person(540,1980,1,t,P0({back:1,seed:11})))}},
// L7 one whole year of giving
{s:29.7,fg:'lamps',w:'then',x:1,cam:[1,1.08],f:[540,900],g:'dawn',d:(t,p)=>{const d=Math.max(1,Math.round(365*sm(0,1,(t-29.7)/3.4)));return palace(t,{y:1500,top:'#0a3040',bot:'#ff9a6a'})+lay(.2,`<g transform="rotate(${f1(p*360)} 540 1500)">${glow(540,500,120,'glowK',1)}<circle cx="540" cy="500" r="60" fill="#ffcf9a" ${S(5)}/></g>`)+card(540,420,`दिन ${d}`,120,KUM)}},
{s:30.85,fg:'lamps',cam:[1.1,1.25],f:[540,1100],g:'warm',d:(t,p)=>{const d=Math.max(1,Math.round(365*sm(0,1,(t-29.7)/3.4)));let s=palace(t,{y:1250,top:'#0a3040',bot:'#ff9a6a'})+person(540,1380,.72,t,P0({pose:POSE.giveBoth,seed:12,smile:1}))+coins(t,540,1200,30,4);
 for(let i=0;i<7;i++)s+=lay(1.3,devotee(80+i*155,1940+Math.sin(t*2+i)*10,.85,t,{seed:i+30,arm:1}));return s+card(540,420,`दिन ${d}`,120,KUM)}},
// L8 today: the giving procession; the one taking diksha gives with open hands
{s:33.4,w:'now',x:1,cam:[1.05,1.15],f:[540,1100],px:[-80,80],g:'warm',d:(t,p)=>{let s=sky(t,{top:'#0a3a46',bot:'#ffb08a',n:20,sop:.4});s+=lay(.3,`<rect x="-300" y="1200" width="1680" height="900" fill="#2a5a5a"/>`+[0,1,2,3,4,5].map(i=>flag(60+i*200,1250,.9,t+i,i%2?KUM:ICE)).join(''));
 s+=lay(.7,cart(540,1360,.95,t)+person(540,1300,.5,t,{c1:KUM,orn:2,hair:1,seed:13,pose:POSE.out,smile:1,crown:0})+rice(t,540,1150,40,140,3,-90));
 for(let i=0;i<9;i++)s+=lay(1.2,devotee(40+i*125,1960,1,t,{seed:i+40,arm:i%3==0?1:0}));return s}},
{s:36.45,cam:[1.3,1.45],f:[540,900],g:'warm',d:(t,p)=>sky(t,{top:'#0a3a46',bot:'#ffb08a',n:10,sop:.3})+bokeh(t,12,7,'#ffcfa0',.18)+`<path d="M-100 1500 Q200 1200 ${f1(mix(400,470,p))} ${f1(mix(1060,980,p))}" stroke="${INK}" stroke-width="130" fill="none" stroke-linecap="round"/><path d="M-100 1500 Q200 1200 ${f1(mix(400,470,p))} ${f1(mix(1060,980,p))}" stroke="${KUM}" stroke-width="112" fill="none" stroke-linecap="round"/>`+handOpen(mix(470,540,p),mix(960,880,p),1.6,mix(40,70,p))+rice(t*1.2,600,820,70,120,5,-50)},
// L9 under the Ashoka tree: ornaments off, then five fistfuls
{s:38.95,fg:'leaves',w:'then',x:1,cam:[1,1.12],f:[540,1000],g:'dawn',d:(t,p)=>sky(t,{top:'#0a3a46',bot:'#ffb08a',mid:.7,midc:'#3a8a8a',n:20,sop:.4})+lay(.3,hills(t,1500,'#1f5a4a',80,1))+lay(.8,ashoka(540,1600,1,t,{fall:30}))+lay(1,person(mix(250,430,p),1700,.5,t,P0({walk:1,seed:14})))},
{s:39.8,fg:'leaves',cam:[1.25,1.35],f:[540,900],g:'dawn',d:(t,p)=>{const k=(t-39.8)/2.3;const orn=k<.3?3:k<.55?2:k<.8?1:0,crown=1-sm(0,.28,k);
 let s=sky(t,{top:'#0a3a46',bot:'#ffb08a',mid:.7,midc:'#3a8a8a',n:0})+lay(.4,ashoka(540,1900,1.4,t,{fall:40}));
 s+=person(540,1560,.92,t,P0({crown:0,orn,seed:15,eyes:'calm',pose:k<.28?POSE.crown(sm(0,.12,k)*(1-sm(.2,.28,k))):POSE.rest}));
 if(k<.28)s+=crownJ(540,1560-.92*400,.92*56,1);else s+=`<g transform="translate(${f1(mix(540,300,sm(.28,.6,k)))},${f1(mix(1190,1760,sm(.28,.6,k)))}) rotate(${f1(sm(.28,.6,k)*-40)})">${crownJ(0,0,.92*56,1)}</g>`;
 return s+`<g transform="translate(260,1800)"><ellipse rx="160" ry="30" fill="#2a1a16" opacity=".4"/>${orn<3?`<circle cx="-40" cy="-20" r="14" fill="${KUM}" ${S(3)}/>`:''}${orn<2?`<circle cx="30" cy="-14" r="30" fill="none" stroke="${KUM}" stroke-width="9"/>`:''}${orn<1?`<path d="M-90 -10 Q0 40 90 -10" stroke="${KUM}" stroke-width="10" fill="none"/>`:''}</g>`}},
{s:42.2,cam:[1,1.08],f:[540,860],g:'dawn',d:(t,p)=>{const F=[43.05,43.6,44.1,44.65,45.15],n=F.filter(x=>t>=x).length;const ph=F.reduce((a,x,i)=>t>=x-.35&&t<x+.25?(t-(x-.35))/.6:a,-1);const up=ph<0?0:(ph<.55?ph/.55:1-(ph-.55)/.45);
 let s=sky(t,{top:'#0a3a46',bot:'#ffb08a',mid:.7,midc:'#3a8a8a',n:0})+lay(.4,ashoka(540,2200,1.6,t,{fall:30}));
 s+=person(540,1720,2.5,t,{crown:0,orn:0,hair:1-n/5,eyes:'calm',seed:16,pose:POSE.head(t<42.75?sm(42.2,42.75,t):mix(.86,1,up))});
 F.forEach((x,i)=>{if(t>=x){const k=cl((t-x)/2.2);s+=hairTuft(mix(600,540+(i-2)*120,k),mix(1720-2.5*430,260,k),1.6,1-k*.3)}});
 return s+(n?card(860,500,['१','२','३','४','५'][n-1],170,KUM):'')}},
{s:44.4,cam:[1,1.06],f:[540,860],g:'ice',d:(t,p)=>sky(t,{top:'#0a3a46',bot:'#ffb08a',mid:.7,midc:'#3a8a8a',n:0})+lay(.4,ashoka(540,2200,1.6,t,{fall:30}))+person(540,1720,2.5,t,{crown:0,orn:0,hair:0,eyes:'closed',seed:17,pose:POSE.rest})+[0,1,2,3,4].map(i=>hairTuft(540+(i-2)*120,mix(360,140,p)-i*20,1.3,.8)).join('')+card(860,500,'५',170,KUM)},
// L10 Indra, king of the gods, catches the hair in a diamond vessel
{s:45.75,w:'then',cam:[1,1.1],f:[540,700],g:'ice',d:(t,p)=>sky(t,{top:'#0a3a46',bot:'#7fd0d4',n:30})+rays(540,-200,t,{n:14,spread:80,op:.6})+indra(540,mix(-200,1000,sm(0,.75,p)),.85,t,{op:sm(0,.25,p)})+[0,1,2,3,4].map(i=>hairTuft(540+(i-2)*130,300+Math.sin(t*2+i)*20,1.1,.8)).join('')},
{s:47.5,cam:[1.4,1.6],f:[540,760],g:'ice',d:(t,p)=>sky(t,{top:'#0a3a46',bot:'#7fd0d4',n:20})+rays(540,-200,t,{n:14,spread:80,op:.5})+indra(540,1120,1.2,t,{hold:1,vessel:1})+[0,1,2,3,4].map(i=>{const k=sm(.05+i*.1,.45+i*.1,p);return hairTuft(mix(540+(i-2)*170,540,k),mix(380,1120-1.2*110-30,k),mix(1.2,.4,k),1-sm(.85,1,k))}).join('')},
// L11 today: kesh loch, hair still removed by hand (from behind, calm)
{s:49.95,w:'now',x:1,cam:[1,1.06],f:[540,1000],g:'cool',d:(t,p)=>`<rect x="-300" y="-300" width="1680" height="2520" fill="#0d3a40"/>`+glow(540,700,600,'glowT',.4)+person(540,1800,2,t,{back:1,cloth:'white',sleeves:1,hair:mix(.8,.5,p),seed:18,pose:POSE.fold})+`<path d="M1180 700 Q900 760 ${f1(mix(640,620,p))} ${f1(mix(1060,980,sm(.2,.8,p)))}" stroke="${INK}" stroke-width="96" fill="none" stroke-linecap="round"/><path d="M1180 700 Q900 760 ${f1(mix(640,620,p))} ${f1(mix(1060,980,sm(.2,.8,p)))}" stroke="${ICE}" stroke-width="82" fill="none" stroke-linecap="round"/>`+palm(mix(610,590,p),mix(1080,1000,sm(.2,.8,p)),42,SKIN,'fist',0)+hairTuft(mix(600,620,p),mix(1060,760,sm(.55,1,p)),1.4,sm(.45,.7,p))},
{s:52.45,cam:[1,1.08],f:[540,1000],g:'cool',d:(t,p)=>`<rect x="-300" y="-300" width="1680" height="2520" fill="#0d3a40"/>`+glow(540,600,600,'glowT',.5)+person(540,1800,2,t,{back:1,cloth:'white',sleeves:1,hair:.45,seed:18,pose:POSE.fold})+[0,1,2].map(i=>hairTuft(500+i*50,mix(1000,420,sm(i*.15,.8,p)),1.3,1-sm(.7,1,p))).join('')+card(540,480,'केश लोच',130,ICE)},
// L12-13 Vardhamana takes the vow (his own voice, lip-synced)
{s:54.0,fg:'leaves',w:'then',x:1,cam:[1,1.1],f:[540,900],g:'dawn',d:(t,p)=>sky(t,{top:'#0a3a46',bot:'#ffb08a',mid:.7,midc:'#3a8a8a',n:0})+lay(.4,ashoka(540,1900,1.3,t,{fall:30}))+lay(1,person(540,1650,.8,t,{hair:0,orn:0,crown:0,eyes:'calm',seed:19,bare:1,pose:POSE.raise}))},
{s:55.35,fg:'leaves',cam:[1,1.08],f:[540,860],g:'dawn',d:(t,p)=>sky(t,{top:'#0a3a46',bot:'#ffb08a',mid:.7,midc:'#3a8a8a',n:0})+lay(.4,ashoka(540,2300,1.8,t,{fall:30}))+glow(540,870,330,'halo',.6)+person(540,1720,2.5,t,{hair:0,orn:0,crown:0,eyes:'open',seed:20,bare:1,talk:talk(t,'vardhamana'),pose:POSE.raise})},
// L14 today: the same vow as five vows, one icon per word
{s:58.95,w:'now',x:1,cam:[1,1.12],f:[540,1300],g:'cool',d:(t,p)=>{let s=`<rect x="-300" y="-300" width="1680" height="2520" fill="#0b3a40"/>`+glow(540,900,700,'glowT',.35)+person(540,1800,1.1,t,{back:1,cloth:'white',sleeves:1,hair:0,seed:21,pose:POSE.fold});
 const T=[62.35,63.8,64.5,65.9,66.85],L=['दया','सच','न चुराना','ब्रह्मचर्य','कुछ अपना नहीं'];
 T.forEach((x,i)=>{const k=sm(x-.15,x+.25,t);if(k>0){const a=(-90+(i-2)*40)*D2R,cx=500+Math.cos(a)*330,cy=1080+Math.sin(a)*330;s+=vowIcon(i,cx,cy,mix(.5,1.15,k)*(i==T.filter(z=>t>=z).length-1?1.15:1),k,t)+card(cx,cy+140,L[i],52,ICE,k)}});
 if(t<62.2)s+=card(540,700,t>60.7?'पाँच व्रत':'',120,KUM);return s}},
{s:62.2,cam:[1.1,1.0],f:[540,900],g:'cool',d:(t,p)=>{let s=`<rect x="-300" y="-300" width="1680" height="2520" fill="#0b3a40"/>`+glow(540,900,700,'glowT',.35)+person(540,1800,1.1,t,{back:1,cloth:'white',sleeves:1,hair:0,seed:21,pose:POSE.fold});
 const T=[62.35,63.8,64.5,65.9,66.85],L=['दया','सच','न चुराना','ब्रह्मचर्य','कुछ अपना नहीं'];
 T.forEach((x,i)=>{const k=sm(x-.15,x+.25,t);if(k>0){const a=(-90+(i-2)*40)*D2R,cx=500+Math.cos(a)*330,cy=1080+Math.sin(a)*330;s+=vowIcon(i,cx,cy,mix(.5,1.15,k)*(i==T.filter(z=>t>=z).length-1?1.15:1),k,t)+card(cx,cy+140,L[i],52,ICE,k)}});
 if(t<62.2)s+=card(540,700,t>60.7?'पाँच व्रत':'',120,KUM);return s}},
// L15 two traditions: Shvetambara (white garment) left, Digambara (sky garment) right
{s:68.1,w:'then',x:1,cam:[1.1,1],f:[540,900],g:'ice',d:(t,p)=>sky(t,{top:'#0a3a46',bot:'#6ac0c6',n:60})+`<g transform="translate(540,${f1(mix(200,1100,p))}) rotate(${f1(Math.sin(t*1.3)*14)})"><path d="M-220 0 Q0 -60 220 0 Q190 160 220 300 Q0 250 -220 300 Q-190 160 -220 0Z" fill="${ICE}" ${S(6)}/></g>`},
{s:70.45,cam:[1,1.05],f:[540,900],g:'ice',d:(t,p)=>{const L=`<rect x="-300" y="-300" width="840" height="2520" fill="#e3f3f2"/>`+`<g transform="translate(270,900)"><path d="M-170 -150 Q0 -200 170 -150 Q150 0 170 180 Q0 140 -170 180 Q-150 0 -170 -150Z" fill="#fff" ${S(6)}/></g>`+card(270,1180,'श्वेतांबर',86,KUM,sm(0,.2,p))+card(270,1270,'सफ़ेद वस्त्र',54,KUM,sm(.2,.4,p));
 const Rr=`<rect x="540" y="-300" width="840" height="2520" fill="#0a2f3a"/>`+stars(t,60,4,1).replace(/cx="(\d+)/g,(m,a)=>`cx="${540+(+a)%540}`)+[0,1,2,3,4,5,6,7].map(i=>{const a=i*45*D2R;return `<path d="M810 900 L${f1(810+Math.cos(a)*220)} ${f1(900+Math.sin(a)*220)}" stroke="${TEAL}" stroke-width="6" opacity=".7"/><circle cx="${f1(810+Math.cos(a)*230)}" cy="${f1(900+Math.sin(a)*230)}" r="10" fill="${ICE}"/>`}).join('')+card(810,1180,'दिगंबर',86,ICE,sm(.1,.3,p))+card(810,1270,'दिशाएँ ही वस्त्र',54,'#7FF0F5',sm(.3,.5,p));
 return L+Rr+`<path d="M540 0 V1920" stroke="${INK}" stroke-width="10"/>`+(p>.75?glow(540,900,300,'glowK',(p-.75)*3):'')}},
// L16 one telling: one cloth on the shoulder, slips after 13 months; the other: all at once
{s:73.35,w:'then',x:1,cam:[1,1.15],f:[540,900],g:'cool',d:(t,p)=>{const m=Math.min(13,1+Math.floor(sm(0,.85,p)*13));return sky(t,{top:'#031a20',bot:'#1f5a5e',n:120})+lay(.2,moon(800,380,70,(m%2?.25:.6)+p*.2,1))+lay(.4,hills(t,1450,'#0f3a3a',140,3))+lay(1,person(470,1650,.72,t,{hair:0,orn:0,crown:0,eyes:'calm',seed:22,bare:1,oneCloth:1-sm(.86,.98,p),pose:POSE.rest}))+card(800,560,`${m} महीने`,80,ICE)}},
{s:77.15,cam:[1.05,.92],f:[540,1100],g:'dawn',d:(t,p)=>{let s=sky(t,{top:'#0a3a46',bot:'#ffcfa0',mid:.6,midc:'#4a9a9a',n:0})+rays(540,1200,t,{n:12,spread:360,a:270,len:1300,op:.55,k:1})+lay(.4,hills(t,1500,'#1f5a5a',100,6));
 s+=`<g opacity="${f1(1-sm(.1,.35,p))}">`+person(540,1560,.5,t,{back:1,cloth:'white',hair:0,seed:23})+'</g>';
 s+=`<g opacity="${f1(sm(.1,.35,p))}">`+glow(540,1300,380,'glowI',.95)+`<path d="M540 1100 m-28 0 a28 32 0 1 0 56 0 a28 32 0 1 0 -56 0 M505 1140 Q540 1130 575 1140 L585 1260 L560 1420 L520 1420 L495 1260Z" fill="#fff6ec" opacity=".95"/></g>`;
 s+=`<g transform="translate(${f1(mix(560,620,sm(.1,.5,p)))},${f1(mix(1400,1580,sm(.1,.5,p)))})" opacity="${f1(sm(.08,.2,p)*(1-sm(.6,.9,p)))}"><path d="M-60 0 Q0 -20 60 0 L50 40 L-50 40Z" fill="${ICE}" ${S(4)}/></g>`;return s}},
// L17 today: Shvetambara sadhus in white; Digambara munis: only picchi, kamandalu and footprints
{s:79.6,w:'now',x:1,cam:[1.05,1.15],f:[540,1100],px:[0,-60],g:'ice',d:(t,p)=>sky(t,{top:'#0a3a40',bot:'#9fdada',n:0})+lay(.3,hills(t,1350,'#3a8a8a',80,8))+lay(.5,`<path d="M380 1920 L520 1320 L560 1320 L700 1920Z" fill="#c9b18a" ${S(5)}/>`)+lay(.9,walkers(t,p,3,{x:540,y:mix(1700,1600,p),gap:200,sc:.5,broom:1}))},
{s:82.7,cam:[1.2,1.3],f:[540,1300],g:'cool',d:(t,p)=>`<rect x="-300" y="-300" width="1680" height="2520" fill="#c9b18a"/>`+`<rect x="-300" y="-300" width="1680" height="1100" fill="#9fdada"/>`+footprints(t,540,1900,560,900,10,sm(0,1,p),1.6)+lay(.6,picchi(300,1500,1.2,-20)+kamandalu(800,1600,1.1))},
{s:83.9,cam:[1.25,1.0],f:[540,1000],g:'night',d:(t,p)=>{let s=sky(t,{top:'#02161a',bot:'#0a3a46',n:200,seed:3});
 for(let i=0;i<10;i++){const a=i*36*D2R+t*.05;s+=`<path d="M540 1000 L${f1(540+Math.cos(a)*1200)} ${f1(1000+Math.sin(a)*1200)}" stroke="${TEAL}" stroke-width="5" opacity="${f1(.25+.3*sm(0,.6,p))}"/>`}
 return s+glow(540,1000,300,'glowT',.6)+footprints(t,540,1200,540,860,4,1,1.4)+picchi(400,1150,.8,-20)+kamandalu(700,1180,.7)}},
{s:86.0,cam:[1.4,1.5],f:[540,1100],g:'cool',d:(t,p)=>`<rect x="-300" y="-300" width="1680" height="2520" fill="#c9b18a"/>`+glow(540,1100,500,'glowI',.35)+picchi(420,1250,1.6,-15)+kamandalu(720,1350,1.4)},
// L18 the last step: the name. He had no guru; today a guru gives a new name; the old name stays home
{s:87.05,w:'now',x:1,cam:[1,1.12],f:[540,1100],g:'cool',d:(t,p)=>sky(t,{top:'#06262B',bot:'#0f4a50',n:80})+[0,1,2,3,4,5].map(i=>`<rect x="${300-i*20}" y="${1700-i*120}" width="${480+i*40}" height="110" fill="${i==5?KUM:'#1d5a60'}" ${S(5)} opacity=".95"/>`).join('')+footprints(t,540,1820,540,1060,8,sm(0,1,p),1)},
{s:88.6,cam:[1.2,1.35],f:[540,900],g:'warm',d:(t,p)=>sky(t,{top:'#06262B',bot:'#0f4a50',n:60})+glow(540,900,400,'glowK',.7)+card(540,960,'नाम',240,KUM)},
{s:89.35,w:'then',cam:[1,1.08],f:[540,1100],g:'night',d:(t,p)=>sky(t,{top:'#031a20',bot:'#1f5a5e',n:180,seed:6})+lay(.3,hills(t,1500,'#0f3a3a',120,2))+lay(1,person(540,1620,.55,t,{seated:1,hair:0,orn:0,crown:0,eyes:'closed',seed:24,bare:1,dhyana:1,pose:POSE.dhyana,aura:.4}))},
{s:91.2,w:'now',cam:[1,1.06],f:[540,1000],g:'cool',d:(t,p)=>`<rect x="-300" y="-300" width="1680" height="2520" fill="#0d3a40"/>`+glow(540,900,600,'glowT',.45)+person(540,1900,2,t,{back:1,cloth:'white',sleeves:1,hair:0,seed:25,pose:POSE.fold})+`<path d="M1200 800 Q900 860 ${f1(mix(760,640,sm(0,.4,p)))} ${f1(mix(1000,1060,sm(0,.4,p)))}" stroke="${INK}" stroke-width="96" fill="none" stroke-linecap="round"/><path d="M1200 800 Q900 860 ${f1(mix(760,640,sm(0,.4,p)))} ${f1(mix(1000,1060,sm(0,.4,p)))}" stroke="${ICE}" stroke-width="82" fill="none" stroke-linecap="round"/>`+handOpen(mix(700,580,sm(0,.4,p)),mix(1060,1110,sm(0,.4,p)),1.1,-100)+glow(540,560,200,'glowI',sm(.4,.8,p))+card(540,600,'नया नाम',120,ICE,sm(.45,.7,p))},
{s:94.0,cam:[1.2,1.45],f:[840,900],g:'night',d:(t,p)=>doorway(t,{open:0,blank:0})},
// L19 callback to the hook
{s:96.1,w:'now',x:1,cam:[1.4,1.6],f:[840,900],g:'warm',d:(t,p)=>doorway(t,{open:0,fame:1-sm(.6,1,p)})},
{s:97.8,cam:[1.6,1.9],f:[840,900],g:'night',d:(t,p)=>doorway(t,{open:0,dust:sm(.1,.9,p)})},
{s:99.25,cam:[1,1.1],f:[540,1000],g:'dawn',d:(t,p)=>sky(t,{top:'#0a3a46',bot:'#ffb08a',mid:.7,midc:'#3a8a8a',n:20})+rays(540,1100,t,{n:9,spread:40,a:-90,op:.5,k:1,len:1200})+lay(.3,hills(t,1250,'#1f5a5a',80,4))+person(540,mix(1650,1500,p),mix(.6,.45,p),t,{back:1,cloth:'white',sleeves:1,hair:0,walk:1,seed:26})},
// L20 he left his name too; unmoved in every hardship; the gods gave him a new name: Mahavira
{s:100.7,fg:'lamps',w:'then',x:1,cam:[1.05,1.12],f:[540,1000],g:'cool',d:(t,p)=>palace(t,{y:1150})+lay(.5,`<rect x="-300" y="1170" width="1680" height="900" fill="#1d4a40"/>`)+footprints(t,540,1350,540,1880,7,sm(0,1,p),1.3)+lay(.5,crownJ(540,1290,40,1))},
{s:103.05,cam:[1.15,1.3],f:[540,1000],g:'storm',d:(t,p)=>{let s=sky(t,{top:'#020c10',bot:'#0a2a30',n:0});const fl=Math.sin(t*11)>.93?1:0;
 if(fl)s+=`<rect x="-300" y="-300" width="1680" height="2520" fill="${ICE}" opacity=".35"/><path d="M${700+R(Math.floor(t*3))*200} 0 l-60 300 l40 0 l-80 320" stroke="${ICE}" stroke-width="9" fill="none"/>`;
 s+=lay(.3,hills(t,1500,'#061e22',80,7))+person(540,1640,.75,t,{seated:1,hair:0,orn:0,crown:0,eyes:'closed',seed:27,bare:1,dhyana:1,pose:POSE.dhyana});
 for(let i=0;i<120;i++){const x=(R(i)*1300-100+t*200)%1300-100,y=(R(i*3)*2000+t*1400*(.7+R(i)*.5))%2000;s+=`<path d="M${f1(x)} ${f1(y)} l-14 44" stroke="#9fdada" stroke-width="3" opacity=".6"/>`}
 return s+[0,1,2,3,4,5].map(i=>`<path d="M${f1(-200+((t*500+i*300)%1500))} ${400+i*230} q80 -30 160 0" stroke="#bfe9ee" stroke-width="5" fill="none" opacity=".4"/>`).join('')}},
{s:104.55,cam:[1,1.1],f:[540,900],g:'ice',d:(t,p)=>sky(t,{top:'#0a3a46',bot:'#6ac0c6',n:40})+rays(540,-100,t,{n:12,spread:70,op:.5*sm(0,.4,p)})+[0,1,2,3,4].map(i=>god(160+i*190,mix(-200,420+Math.abs(i-2)*80,sm(i*.06,.6,p)),.34,t,{seed:i})).join('')+lay(1,person(540,1700,.62,t,{seated:1,hair:0,orn:0,crown:0,eyes:'closed',seed:28,bare:1,dhyana:1,pose:POSE.dhyana,aura:sm(.3,1,p)}))},
{s:106.4,cam:[1.15,1.35],f:[540,900],g:'warm',d:(t,p)=>sky(t,{top:'#1a0e0a',bot:'#ff8a5a',mid:.55,midc:'#7a3a2a',n:0})+rays(540,820,t,{n:16,spread:360,a:270,len:1400,op:.6,k:1})+lion(540,720,mix(.6,1.0,sm(0,.5,p)),sm(0,.25,p))+person(540,1600,.8,t,{seated:1,hair:0,orn:0,crown:0,eyes:'calm',seed:29,bare:1,dhyana:1,pose:POSE.dhyana,aura:1})},
// L21 Aha: whoever learns to let go, nothing can bind again
{s:107.95,w:null,x:1,cam:[1.1,1.25],f:[540,1000],g:'dawn',d:(t,p)=>sky(t,{top:'#0a3a46',bot:'#ffcfa0',mid:.6,midc:'#4a9a9a',n:20})+bokeh(t,10,9,'#ffe0c0',.15)+`<path d="M280 1950 L420 960 M800 1950 L660 960" stroke="${INK}" stroke-width="130" stroke-linecap="round"/><path d="M280 1950 L420 960 M800 1950 L660 960" stroke="${SKIN}" stroke-width="112" stroke-linecap="round"/>`+handOpen(430,860,1.6,-12)+handOpen(650,860,1.6,12)+[0,1,2].map(i=>thread(410,980+i*34,670,980+i*34,sm(1.2+i*.3,3.2+i*.3,t-107.95),t,[KUM,ICE,TEAL][i])).join('')},
{s:111.2,cam:[1,1.08],f:[540,1100],g:'dawn',d:(t,p)=>doorway(t,{open:.6,plate:true})}
];
const CAPS=[[0.6,1.85,'क्यों छोड़ देते बच्चे'],[1.9,3.24,'अपना ही घर<br>हमेशा के लिए?'],[3.52,4.3,'क्या नाम के लिए?',1],
[6.83,7.96,'दीक्षा'],[8.22,9.75,'नाम भी छोड़ देते हैं'],[13.78,15.7,'राजकुमार वर्धमान'],
[20.25,22.95,'घर छोड़ने का समय'],[25.69,29.5,'जागो प्रभु'],[30.93,33.2,'सब कुछ दान'],[33.47,36.3,'दान का जुलूस'],
[39.89,42.05,'गहने उतारे'],[42.3,44.0,'पाँच मुट्ठी'],[45.83,47.3,'देवराज इंद्र'],[47.6,49.8,'हीरे का पात्र'],
[56.0,58.7,'हर पाप का काम छोड़ता हूँ'],[73.44,76.96,'एक वस्त्र... तेरह महीने'],[77.26,79.45,'उसी पल सब छूटा'],
[79.72,82.55,'श्वेतांबर साधु'],[82.81,83.72,'दिगंबर मुनि'],[89.45,90.84,'कोई गुरु नहीं'],[94.13,95.95,'पुराना नाम घर पर'],
[96.22,97.64,'नाम के लिए?'],[97.9,100.5,'जो नाम ही छोड़ आए'],[103.18,104.43,'हर कष्ट में अडिग'],[106.62,108.0,'महावीर',1],
[108.13,109.15,'जो छोड़ना सीख ले...'],[109.35,111.25,'उसे फिर कोई चीज़ बाँध नहीं पाती']];
