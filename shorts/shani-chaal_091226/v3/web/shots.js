// Shots per line (n = line, a = start as a fraction of the line). d(t,p) returns SVG for 1080x1920.
const T=window.TL,LINE=n=>T.lines.find(l=>l.n==n);
const at=(n,a)=>{const l=LINE(n);return l.start+(l.end-l.start)*a};
// retrograde path: forward, a backward loop in the middle, forward again
const loopP=u=>({x:150+780*u+130*Math.sin(2*Math.PI*u),y:820-110*Math.cos(2*Math.PI*u)+40*u});
function loopPath(u0,u1,col,w,dash){let d='';for(let k=0;k<=60;k++){const u=mix(u0,u1,k/60),p=loopP(u);d+=(k?'L':'M')+f1(p.x)+' '+f1(p.y)}return `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" ${dash?`stroke-dasharray="${dash}"`:''} stroke-linecap="round"/>`}
function hudCard(x,y,txt,sz,col){return `<g class="hud"><text x="${x}" y="${y}" text-anchor="middle" font-family="'Baloo 2'" font-weight="800" font-size="${sz}" fill="${col||GOLD}" stroke="${INK}" stroke-width="${sz*.14}" paint-order="stroke fill">${txt}</text></g>`}
let SHOTS=[
// 1 hook: the king's chariot swoops in, bow aimed at Shani on his crow
{n:1,a:0,cam:[1.25,1.05],f:[540,900],d:(t,p)=>sky(t,{drift:-1})+crow(330,620,.75,t,1)+shani(300,420,.62,t,{look:.6,aura:1})
 +chariot(mix(900,820,sm(0,.55,p)),1260,.62,t,{flip:true})+dasharatha(mix(840,760,sm(0,.55,p))-90*.62,1080,.62,t,{flip:true,draw:mix(.6,1,sm(0,.6,p)),fierce:1,look:1})+saturn(840,250,46,t)+hudCard(540,200,'30 साल',120)},
// 2a saturn on the zodiac ring, one sign = 2.5 years
{n:2,a:0,cam:[1,1.08],f:[540,960],d:(t,p)=>{const u=.02+p*.09,a=u*2*Math.PI-Math.PI/2;return sky(t,{n:140})+zodiac(540,960,430,t,{hi:Math.floor(u*12)})+saturn(540+Math.cos(a)*430,960+Math.sin(a)*430,70,t)
 +(p>.22?hudCard(540,960,'1 राशि = ढाई साल',92):'')}},
// 2b fast forward: the full round = 30 years
{n:2,a:.3,cam:[1.05,1],f:[540,960],d:(t,p)=>{const u=.11+sm(0,.8,p)*.89,a=u*2*Math.PI-Math.PI/2;let tr='';for(let k=0;k<40;k++){const uu=u-k*.012;if(uu<.11)break;const aa=uu*2*Math.PI-Math.PI/2;tr+=`<circle cx="${f1(540+Math.cos(aa)*430)}" cy="${f1(960+Math.sin(aa)*430)}" r="${20-k*.4}" fill="${GOLD}" opacity="${(.5-k*.012).toFixed(2)}"/>`}
 const yrs=Math.round(2.5+27.5*sm(0,.8,p));return sky(t,{n:140})+zodiac(540,960,430,t,{hi:Math.min(11,Math.floor(u*12))})+tr+saturn(540+Math.cos(a)*430,960+Math.sin(a)*430,70,t)+hudCard(540,1000,`${yrs} साल`,150,p>.8?GOLD:'#fff6d8')}},
// 2c thirty years ago here, now back here
{n:2,a:.6,cam:[1.05,1.15],f:[540,700],d:(t,p)=>{const a=-.25*2*Math.PI-Math.PI/2+0.0,x=540+Math.cos(-Math.PI/2)*430,y=960-430;let s=sky(t,{n:140})+zodiac(540,960,430,t,{hi:0});
 s+=`<g opacity="${(.55*(1-sm(.55,.75,p))).toFixed(2)}">${saturn(x,y,60,t)}</g>`+hudCard(x,y-120,'1996',70,'#cfc6ff');
 const u=sm(.25,.85,p),aa=-Math.PI/2+u*2*Math.PI;let tr='';for(let k=0;k<30;k++){const uu=u-k*.02;if(uu<0)break;const a2=-Math.PI/2+uu*2*Math.PI;tr+=`<circle cx="${f1(540+Math.cos(a2)*430)}" cy="${f1(960+Math.sin(a2)*430)}" r="${16-k*.4}" fill="${GOLD}" opacity="${(.45-k*.014).toFixed(2)}"/>`}
 s+=tr+saturn(540+Math.cos(aa)*430,960+Math.sin(aa)*430,64,t);if(p>.85)s+=hudCard(x,y+150,'2026',80,GOLD);return s+hudCard(540,1000,'30 साल',140,p>.85?GOLD:'#fff6d8')}},
// 3 every round passes Rohini; once blocked there
{n:3,a:0,cam:[1,1.1],f:[540,960],d:(t,p)=>{const u=.30+sm(0,.7,p)*.62,a=u*2*Math.PI-Math.PI/2,ra=.47*2*Math.PI-Math.PI/2;
 return sky(t,{n:140})+zodiac(540,960,430,t,{})+rohini(540+Math.cos(ra)*520-90,960+Math.sin(ra)*520,.8,t,{lit:.4+.4*sm(.3,.5,p)})+saturn(540+Math.cos(a)*430,960+Math.sin(a)*430,60,t)+hudCard(540,960,'रोहिणी',90)
 +`<rect width="1080" height="1920" fill="#f2c35b" opacity="${(sm(.74,.82,p)*(1-sm(.82,1,p))*.8).toFixed(2)}"/>`}},
{n:3,a:.8,cam:[1.3,1.1],f:[540,900],d:(t,p)=>sky(t,{top:'#1a1230',bot:'#4a2a3a'})+crow(560,1100,1,t)+shani(540,850,.85,t,{})+`<rect width="1080" height="1920" fill="#f2c35b" opacity="${(.6*(1-sm(0,.5,p))).toFixed(2)}"/>`},
// 4 to the edge of Krittika; Rohini ahead
{n:4,a:0,cam:[1,1.15],f:[560,800],d:(t,p)=>sky(t,{drift:.6,top:'#120f2e',bot:'#3a2546'})+krittika(mix(560,330,p),700,1.6,t)+rohini(760,620,1.2,t,{lit:.3})+crow(mix(80,300,p),1180,.7,t)+shani(mix(70,290,p),1010,.58,t,{look:1})},
{n:4,a:.62,cam:[1.2,1.35],f:[700,660],d:(t,p)=>sky(t,{top:'#120f2e',bot:'#3a2546'})+krittika(200,660,1.4,t)+rohini(620,620,1.6,t,{lit:.6+.3*Math.sin(t*3)})+hudCard(800,430,'रोहिणी',90)},
// 5 the court: astrologers warn the king
{n:5,a:0,cam:[1,1.08],f:[540,1000],d:(t,p)=>court(t)+throne(540,1300,1)+dasharatha(540,1150,.8,t,{bow:false,look:-.4})+jyotishi(230,1650,.9,t,{talk:talk(t,'Pranav')})},
{n:5,a:.4,cam:[1.05,1.15],f:[540,1100],d:(t,p)=>court(t)+jyotishi(540,1350,1.6,t,{talk:talk(t,'Pranav')})+(p>.45?`<g><circle cx="540" cy="520" r="${f1(300*sm(.45,.6,p))}" fill="#e9c27a" ${S(8)}/><clipPath id="vc"><circle cx="540" cy="520" r="${f1(292*sm(.45,.6,p))}"/></clipPath><g clip-path="url(#vc)"><rect x="200" y="200" width="700" height="700" fill="#e8b86a"/>${earth(t,{dry:1,y:500})}<circle cx="700" cy="330" r="60" fill="#ffefb0"/></g></g>`+hudCard(540,920,'12 साल का अकाल',86,'#ffb08a'):'')},
// 6 the guru: no remedy
{n:6,a:0,cam:[1.05,1],f:[540,1000],d:(t,p)=>court(t)+vasishtha(700,1300,1.05,t,{})+dasharatha(330,1250,.75,t,{bow:false,fold:1,look:1})},
{n:6,a:.68,cam:[1.15,1.25],f:[540,1100],d:(t,p)=>court(t)+vasishtha(540,1300,1.55,t,{talk:talk(t,'Jalaj'),shake:1})},
// 7 the king takes the bow and flies to the stars
{n:7,a:0,cam:[1.3,1.15],f:[540,800],d:(t,p)=>court(t)+dasharatha(540,1150,1.25,t,{fierce:1,draw:0,look:0})+`<rect width="1080" height="1920" fill="#ffd27a" opacity="${(sm(.0,.15,p)*(1-sm(.15,.4,p))*.35).toFixed(2)}"/>`},
{n:7,a:.38,cam:[1,1.1],f:[540,1100],d:(t,p)=>{const y=mix(1550,700,sm(.1,1,p));return sky(t,{top:'#1a2048',bot:'#d9764a'})+`<g opacity="${(1-sm(.3,.9,p)).toFixed(2)}"><path d="M0 1600 L180 1400 L360 1600 L540 1300 L720 1600 L900 1400 L1080 1600 V1920 H0Z" fill="#7a3a3a" ${S(7)}/><path d="M540 1300 V1180" stroke="${GOLD}" stroke-width="10"/></g>`+chariot(520,y,.6,t)+dasharatha(440,y-190,.6,t,{fierce:1})}},
{n:7,a:.72,cam:[1,1.06],f:[540,960],d:(t,p)=>{let s=sky(t,{drift:-6,n:90});for(let i=0;i<40;i++){const y=R(i)*1920,x=((R(i*3)*1400-t*900*(.5+R(i*7)))%1400+1400)%1400-160;s+=`<path d="M${f1(x)} ${f1(y)} h${f1(120+R(i)*160)}" stroke="#fff6d8" stroke-width="3" opacity=".5"/>`}
 return s+chariot(520,1100+Math.sin(t*2)*20,.7,t)+dasharatha(430,880+Math.sin(t*2)*20,.7,t,{fierce:1,look:1})}},
// 8 he stands in Shani's path, bow drawn to the ear
{n:8,a:0,cam:[1,1.1],f:[540,900],d:(t,p)=>sky(t,{top:'#120f2e',bot:'#3a2546'})+rohini(700,500,1.1,t,{lit:.5})+crow(mix(260,360,p),1150,.62,t)+shani(mix(250,350,p),980,.52,t,{look:1})+chariot(mix(1500,880,sm(.35,.85,p)),1500,.55,t,{flip:true})+dasharatha(mix(1500,880,sm(.35,.85,p))-50,1335,.55,t,{flip:true,fierce:1,look:1,draw:sm(.6,.95,p)})},
{n:8,a:.62,cam:[1.15,1.35],f:[620,820],d:(t,p)=>sky(t,{top:'#120f2e',bot:'#3a2546'})+dasharatha(700,1000,1.25,t,{flip:true,fierce:1,look:1,draw:mix(.55,1,sm(0,.4,p))})},
// 9 Shani smiles and speaks
{n:9,a:0,cam:[1.15,1.3],f:[540,760],d:(t,p)=>sky(t,{top:'#0e0f30',bot:'#2b2a5a'})+shani(540,1150,1.35,t,{smile:sm(0,.25,p),talk:talk(t,'Avinash'),bless:sm(.85,.95,p)})},
// 10 the king asks nothing for himself
{n:10,a:0,cam:[1.2,1.3],f:[540,760],d:(t,p)=>sky(t,{top:'#120f2e',bot:'#4a2a3a'})+dasharatha(540,1150,1.35,t,{talk:talk(t,'Vikrant'),bowDown:1,look:-1})},
{n:10,a:.55,cam:[1,1.08],f:[540,1100],d:(t,p)=>sky(t,{top:'#1a1a40',bot:'#2a5a6a'})+earth(t,{y:1300})+`<path d="M200 1500 Q400 1420 520 1560 T900 1500" stroke="#7ac8f0" stroke-width="26" fill="none" ${''}/><path d="M-50 1800 Q540 1700 1130 1800 V1920 H-50Z" fill="#2f78b0" ${S(6)}/>`+dasharatha(540,700,.7,t,{talk:talk(t,'Vikrant'),bowDown:1,look:-1})},
// 11 two boons; bow laid down; palms joined in prayer
{n:11,a:0,cam:[1,1.08],f:[540,960],d:(t,p)=>sky(t,{top:'#151238',bot:'#4a3050'})+crow(300,1180,.6,t)+shani(290,1000,.55,t,{bless:1,smile:.6,look:1})+chariot(840,1460,.5,t,{flip:true,gallop:.1})+dasharatha(800,1310,.5,t,{flip:true,bowDown:p<.45?1:0,fold:sm(.45,.6,p)>.5?1:0,look:1})},
// 13 Aha: grace
{n:13,a:0,cam:[1.1,1],f:[540,900],d:(t,p)=>sky(t,{top:'#1a1640',bot:'#7a4a5a'})+rohini(620,480,1.3,t,{lit:1})+earth(t,{y:1580})+crow(330,1060,.45,t)+shani(320,930,.4,t,{bless:1,smile:.6,look:1})+chariot(800,1250,.4,t,{flip:true,gallop:.1})+dasharatha(770,1130,.4,t,{flip:true,fold:1,look:1})+glow(540,1300,700,'goldg',.35)},
// 12 today: every 30 years he passes the edge of Rohini, never through
{n:12,a:0,cam:[1,1.12],f:[540,800],d:(t,p)=>{const x=mix(1050,60,sm(.05,.95,p)),y=520+Math.sin(p*3)*6;return sky(t,{n:150,top:'#0a0c26',bot:'#1d2250'})+rohini(380,760,1.9,t,{lit:.8})+`<path d="M1050 520 L60 520" stroke="#fff6d8" stroke-width="4" stroke-dasharray="2 14" opacity=".6"/>`+saturn(x,y,52,t)+hudCard(540,330,'आज भी... किनारे से',76,GOLD)+earth(t,{y:1720})}},
];
// captions: [line, from(a), to(a), text, gold]
const CAPS=[[1,0,1,'30 साल बाद लौटे शनि देव...<br>राजा ने चाल क्यों रोकी?'],[2,0,.6,'एक राशि... ढाई साल'],[2,.62,1,'30 साल पहले... ठीक यहीं'],[3,0,.75,'हर चक्कर में... रोहिणी के पास'],[3,.8,1,'एक बार... रास्ता रोका गया!',1],
[4,0,1,'आगे था रोहिणी का घेरा'],[5,.4,1,'बारह साल का अकाल!'],[6,.6,1,'उपाय देवताओं के पास भी नहीं'],[7,.38,1,'राजा खुद उड़ चले!'],[8,.6,1,'धनुष कान तक तना हुआ!'],
[9,.8,1,'वर माँगो!',1],[10,0,.4,'अपने लिए कुछ नहीं माँगा'],[10,.55,1,'अकाल कभी मत आने देना'],[11,0,1,'वचन दे दिया'],[12,.1,1,'वचन आज भी चल रहा है'],[13,.2,1,'सबके लिए माँगा',1]];
