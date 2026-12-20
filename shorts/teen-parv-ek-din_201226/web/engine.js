// Teen parv ek din: fully code-drawn Short. window.__frame(t) draws time t (s).
const C=document.getElementById('c'),X=C.getContext('2d'),W=1080,H=1920;
const TL=window.TL, L=TL.lines; // L[i]=[start,end], i=0..14 => script lines 1..15
const TEAL='#2EC8D0',ICE='#E6FAFF',KUM='#FF6A3D',GOLD='#F4C25B',NIGHT='#04121a';
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;
const eo=t=>1-Math.pow(1-cl(t),3),eio=t=>{t=cl(t);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2};
const bounce=t=>{t=cl(t);const n=7.5625,d=2.75;if(t<1/d)return n*t*t;if(t<2/d)return n*(t-=1.5/d)*t+.75;if(t<2.5/d)return n*(t-=2.25/d)*t+.9375;return n*(t-=2.625/d)*t+.984375};
function rng(s){return()=>{s=(s*16807)%2147483647;return s/2147483647}}
const R=rng(7),STARS=[...Array(260)].map(()=>[R()*W,R()*H,R()*1.8+.3,R()*6.28]);
const DUST=[...Array(70)].map(()=>[R()*W,R()*H,R()*2.5+1,R()*.6+.2,R()*6.28]);
// pre-rendered vignette
const VG=document.createElement('canvas');VG.width=W;VG.height=H;{const g=VG.getContext('2d');const r=g.createRadialGradient(W/2,H*.45,H*.2,W/2,H*.5,H*.75);r.addColorStop(0,'rgba(0,0,0,0)');r.addColorStop(1,'rgba(0,0,0,.72)');g.fillStyle=r;g.fillRect(0,0,W,H);}
function bg(t,warm=0,red=0){const g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,'#03101a');g.addColorStop(.55,warm?`rgb(${lerp(8,70,warm)|0},${lerp(40,38,warm)|0},${lerp(52,40,warm)|0})`:'#0a3040');g.addColorStop(1,red?`rgb(${lerp(4,90,red)|0},${lerp(18,12,red)|0},${lerp(26,10,red)|0})`:'#041a22');X.fillStyle=g;X.fillRect(0,0,W,H);
 for(const s of STARS){X.globalAlpha=.35+.35*Math.sin(t*1.7+s[3]);X.fillStyle=ICE;X.beginPath();X.arc(s[0],s[1]*.75,s[2],0,7);X.fill()}X.globalAlpha=1;}
function fog(t,col='46,200,208',a=.10){for(let k=0;k<3;k++){const y=H*(.62+k*.12)+Math.sin(t*.3+k)*20;const g=X.createLinearGradient(0,y-160,0,y+160);g.addColorStop(0,`rgba(${col},0)`);g.addColorStop(.5,`rgba(${col},${a})`);g.addColorStop(1,`rgba(${col},0)`);X.fillStyle=g;X.fillRect(0,y-160,W,320)}}
function dust(t,col=GOLD){X.fillStyle=col;for(const d of DUST){const y=(d[1]-t*30*d[3])%H;X.globalAlpha=.25+.25*Math.sin(t*2+d[4]);X.beginPath();X.arc(d[0]+Math.sin(t*.5+d[4])*20,y<0?y+H:y,d[2],0,7);X.fill()}X.globalAlpha=1}
function glow(x,y,r,col,a=1){const g=X.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col.replace('A',a));g.addColorStop(1,col.replace('A',0));X.fillStyle=g;X.beginPath();X.arc(x,y,r,0,7);X.fill()}
function txt(s,x,y,size,col=ICE,font='Hind',a=1,align='center'){X.save();X.globalAlpha=a;X.font=`bold ${size}px ${font}`;X.textAlign=align;X.textBaseline='middle';X.lineWidth=size*.12;X.strokeStyle='rgba(0,10,16,.85)';X.lineJoin='round';X.strokeText(s,x,y);X.fillStyle=col;X.fillText(s,x,y);X.restore()}
// caption: key phrase in a soft band (lower third, clear of right strip)
function cap(s,lt,dur,y=1500,size=64,col=ICE){const a=cl(lt/.25)*cl((dur-lt)/.2);if(a<=0)return;X.save();X.globalAlpha=a*.55;X.fillStyle='#021018';const w=X.measureText?0:0;X.font=`bold ${size}px Hind`;const tw=Math.min(980,X.measureText(s).width+70);X.beginPath();X.roundRect(W/2-tw/2-10,y-size*.85,tw+20,size*1.7,30);X.fill();X.restore();txt(s,W/2-10,y,size,col,'Hind',a)}
// ---- props ----
function moonIcon(x,y,r,ph=.35){X.save();X.beginPath();X.arc(x,y,r,0,7);X.clip();X.fillStyle=ICE;X.fillRect(x-r,y-r,2*r,2*r);X.fillStyle='#0d2c38';X.beginPath();X.arc(x+r*ph*2.2,y-r*.15,r*.92,0,7);X.fill();X.restore()}
function wheel(x,y,r,rot=0,col=GOLD,w=6){X.save();X.translate(x,y);X.rotate(rot);X.strokeStyle=col;X.lineWidth=w;X.beginPath();X.arc(0,0,r,0,7);X.stroke();X.beginPath();X.arc(0,0,r*.18,0,7);X.stroke();for(let k=0;k<8;k++){const a=k*Math.PI/4;X.beginPath();X.moveTo(Math.cos(a)*r*.18,Math.sin(a)*r*.18);X.lineTo(Math.cos(a)*r,Math.sin(a)*r);X.stroke()}X.restore()}
function doorIcon(x,y,r,open=0,col=GOLD){X.save();X.translate(x,y);X.strokeStyle=col;X.lineWidth=r*.08;X.beginPath();X.moveTo(-r*.55,r*.7);X.lineTo(-r*.55,-r*.15);X.quadraticCurveTo(0,-r*.95,r*.55,-r*.15);X.lineTo(r*.55,r*.7);X.closePath();X.stroke();X.fillStyle=`rgba(255,230,160,${.2+open*.8})`;X.fill();X.restore()}
function medal(x,y,r,kind,lab,a=1,rot=0){X.save();X.globalAlpha=a;glow(x,y,r*1.9,kind==0?'rgba(200,240,255,A)':'rgba(255,190,90,A)',.45);const g=X.createRadialGradient(x-r*.3,y-r*.3,r*.1,x,y,r);g.addColorStop(0,'#1d5262');g.addColorStop(1,'#06222c');X.fillStyle=g;X.beginPath();X.arc(x,y,r,0,7);X.fill();X.strokeStyle=GOLD;X.lineWidth=r*.09;X.stroke();
 if(kind==0)moonIcon(x-r*.08,y,r*.5);else if(kind==1)wheel(x,y,r*.55,rot,GOLD,r*.06);else doorIcon(x,y+r*.05,r*.8,.4);
 if(lab)txt(lab,x,y+r*1.42,r*.42,GOLD,'Hind',1);X.restore()}
function padlock(x,y,s,open,icon){X.save();X.translate(x,y);X.strokeStyle=GOLD;X.lineWidth=s*.12;X.beginPath();X.arc(0,-s*.35-open*s*.45,s*.38,Math.PI,0);X.lineTo(s*.38,-s*.1-open*s*.45);X.moveTo(-s*.38,-s*.35-open*s*.45);X.lineTo(-s*.38,-s*.1-(open>.5?open*s*.45:0));X.stroke();X.fillStyle='#b8862e';X.beginPath();X.roundRect(-s*.55,-s*.15,s*1.1,s*.9,s*.12);X.fill();X.strokeStyle='#ffe2a0';X.lineWidth=s*.05;X.stroke();
 if(icon==0)moonIcon(0,s*.3,s*.22);else if(icon==1)wheel(0,s*.3,s*.25,0,'#2a1606',s*.05);else doorIcon(0,s*.33,s*.4,0,'#2a1606');if(open>0)glow(0,s*.3,s*1.6,'rgba(255,220,140,A)',open*.6);X.restore()}
function calPage(x,y,s,a=1){X.save();X.globalAlpha=a;X.translate(x,y);X.fillStyle='rgba(0,0,0,.35)';X.beginPath();X.roundRect(-s*.5+14,-s*.6+20,s,s*1.2,s*.06);X.fill();X.fillStyle='#f6efe0';X.beginPath();X.roundRect(-s*.5,-s*.6,s,s*1.2,s*.06);X.fill();X.fillStyle=KUM;X.beginPath();X.roundRect(-s*.5,-s*.6,s,s*.28,[s*.06,s*.06,0,0]);X.fill();
 txt('दिसंबर 2026',0,-s*.46,s*.11,'#fff','Hind');txt('20',0,s*.08,s*.5,'#1a2a30','Yatra');txt('रविवार',0,s*.45,s*.1,'#5a3a20','Hind');X.restore()}
function silPerson(x,y,h,opt={}){X.save();X.translate(x,y);X.fillStyle=opt.col||'#020a0e';const s=h/100;X.beginPath();X.arc(0,-88*s,9*s,0,7);X.fill();if(opt.crown){X.beginPath();X.moveTo(-8*s,-95*s);X.lineTo(0,-112*s);X.lineTo(8*s,-95*s);X.fill()}
 X.beginPath();X.moveTo(-14*s,-76*s);X.lineTo(14*s,-76*s);X.lineTo(18*s,-30*s);X.lineTo(opt.sit?26*s:12*s,opt.sit?-6*s:0);X.lineTo(opt.sit?-26*s:-12*s,opt.sit?-6*s:0);X.lineTo(-18*s,-30*s);X.closePath();X.fill();
 X.lineWidth=6*s;X.strokeStyle=X.fillStyle;X.lineCap='round';const arm=opt.arm||0;X.beginPath();X.moveTo(12*s,-70*s);X.lineTo(12*s+Math.cos(-arm)*34*s,-70*s+Math.sin(-arm)*34*s);X.stroke();X.beginPath();X.moveTo(-12*s,-70*s);X.lineTo(-22*s,-40*s);X.stroke();
 if(opt.bow){X.lineWidth=3*s;X.beginPath();X.arc(-30*s,-60*s,34*s,-1.2,1.2);X.stroke()}X.restore()}
function chain(x,y,w,brk,t){X.save();X.strokeStyle='#9aa7ad';X.lineWidth=5;for(let k=0;k<9;k++){const u=k/8;let px=x-w/2+u*w,py=y+Math.sin(u*Math.PI)*24;if(brk>0){const d=(k-4)*brk*60;px+=d;py+=brk*brk*300*(1+Math.abs(k-4)*.2)}X.globalAlpha=1-cl(brk*1.3);X.beginPath();X.ellipse(px,py,14,9,k%2?0:1.2,0,7);X.stroke()}X.restore()}
function gopuram(x,y,s,open){X.save();X.translate(x,y);const tiers=5;X.fillStyle='#0b2530';for(let k=0;k<tiers;k++){const w=s*(1-k*.15),h=s*.18;X.fillRect(-w/2,-s*.5-k*h,w,h+2)}X.beginPath();X.moveTo(-s*.2,-s*.5-tiers*s*.18);X.quadraticCurveTo(0,-s*.5-tiers*s*.18-s*.25,s*.2,-s*.5-tiers*s*.18);X.fill();
 X.fillStyle='#0b2530';X.fillRect(-s*.55,-s*.5,s*1.1,s*.85);const dw=s*.36,dh=s*.62;glow(0,s*.05,s*.9*(.3+open),'rgba(255,225,150,A)',.9*open);X.fillStyle=`rgba(255,236,180,${open})`;X.fillRect(-dw/2,s*.35-dh,dw,dh);X.fillStyle='#5a3a1a';X.fillRect(-dw/2,s*.35-dh,dw/2*(1-open),dh);X.fillRect(dw/2-dw/2*(1-open),s*.35-dh,dw/2*(1-open),dh);X.strokeStyle=GOLD;X.lineWidth=4;X.strokeRect(-dw/2,s*.35-dh,dw,dh);
 if(open>0){X.globalAlpha=open*.35;X.fillStyle='#ffe6a8';X.beginPath();X.moveTo(-dw/2,s*.35);X.lineTo(dw/2,s*.35);X.lineTo(s*1.4,s*1.6);X.lineTo(-s*1.4,s*1.6);X.fill();X.globalAlpha=1}X.restore()}
function moonDial(x,y,r,ptr,a=1,spin=0){X.save();X.globalAlpha=a;glow(x,y,r*1.4,'rgba(170,230,255,A)',.25);X.strokeStyle='rgba(230,250,255,.6)';X.lineWidth=4;X.beginPath();X.arc(x,y,r,0,7);X.stroke();
 for(let k=0;k<30;k++){const an=spin+k/30*6.283-Math.PI/2,px=x+Math.cos(an)*r*.84,py=y+Math.sin(an)*r*.84;const ph=k<15?(k+1)/15:(30-k)/15;X.fillStyle='#16343e';X.beginPath();X.arc(px,py,r*.065,0,7);X.fill();X.fillStyle=k==10?GOLD:ICE;X.globalAlpha=a*(k==10?1:.35+.65*ph);X.beginPath();X.arc(px,py,r*.065*Math.max(.25,ph),0,7);X.fill();X.globalAlpha=a}
 const an=ptr-Math.PI/2;X.strokeStyle=GOLD;X.lineWidth=7;X.beginPath();X.moveTo(x,y);X.lineTo(x+Math.cos(an)*r*.7,y+Math.sin(an)*r*.7);X.stroke();moonIcon(x-6,y,r*.16);X.restore()}
const RASHI=['मेष','वृषभ','मिथुन','कर्क','सिंह','कन्या','तुला','वृश्चिक','धनु','मकर','कुंभ','मीन'];
function sunDial(x,y,r,sunA,hi=-1,a=1){X.save();X.globalAlpha=a;X.strokeStyle='rgba(255,200,120,.7)';X.lineWidth=4;X.beginPath();X.arc(x,y,r,0,7);X.stroke();X.beginPath();X.arc(x,y,r*.62,0,7);X.stroke();
 for(let k=0;k<12;k++){const a0=k/12*6.283-Math.PI/2;X.beginPath();X.moveTo(x+Math.cos(a0)*r*.62,y+Math.sin(a0)*r*.62);X.lineTo(x+Math.cos(a0)*r,y+Math.sin(a0)*r);X.stroke();const am=a0+Math.PI/12;if(k==hi){X.fillStyle='rgba(255,106,61,.45)';X.beginPath();X.arc(x,y,r,a0,a0+Math.PI/6);X.arc(x,y,r*.62,a0+Math.PI/6,a0,true);X.fill()}
  txt(RASHI[k],x+Math.cos(am)*r*.81,y+Math.sin(am)*r*.81,r*.085,k==hi?'#fff':'#ffd9a0','Hind',a)}
 const sa=sunA-Math.PI/2,sx=x+Math.cos(sa)*r*1.18,sy=y+Math.sin(sa)*r*1.18;glow(sx,sy,r*.35,'rgba(255,170,60,A)',.9);X.fillStyle='#ffd36b';X.beginPath();X.arc(sx,sy,r*.09,0,7);X.fill();glow(x,y,r*.5,'rgba(255,170,60,A)',.25);X.restore()}
// ---- scenes ---- each gets lt (local s), d (dur), p (0..1), t (global)
const DAYX=(day)=>120+(day/62)*840; // track: day 0 = 15 Nov ... 62 = 16 Jan
const S=[
(lt,d,p,t)=>{bg(t);fog(t);const sh=[0,1,2].map(k=>cl(1-Math.abs(lt-(.15+k*.28)-.42)/.12));const sk=(sh[0]+sh[1]+sh[2])*10;X.save();X.translate((Math.sin(t*90)*sk)|0,(Math.cos(t*70)*sk)|0);
 calPage(540,1320,560);const pos=[[290,680],[540,620],[790,680]],lab=['मोक्षदा','गीता जयंती','वैकुंठ'];
 for(let k=0;k<3;k++){const f=bounce((lt+.3-k*.28)/.75);const y=lerp(-200,pos[k][1],f);medal(pos[k][0],y,120,k,f>.9?lab[k]:'',1,t*.8)}
 for(let k=0;k<3;k++)if(sh[k]>0)glow(pos[k][0],pos[k][1]+60,300,'rgba(255,220,150,A)',sh[k]*.5);X.restore();
 txt('तीनों आज ही क्यों?',540,300,96,GOLD,'Yatra',cl((lt+.3)/.15))},
(lt,d,p,t)=>{bg(t);fog(t);txt('पिछला साल: दिसंबर 2025',540,520,64,ICE,'Yatra',eo(lt/.4));const x0=90,cw=29;for(let k=1;k<=31;k++){const x=x0+(k-1)*cw+cw/2;X.fillStyle=k==1||k==30?'rgba(255,106,61,.9)':'rgba(230,250,255,.18)';X.fillRect(x-12,900,24,60)}
 const a=eo((lt-.3)/1.6),x1=x0+cw/2,x2=x0+29*cw+cw/2;X.strokeStyle=GOLD;X.lineWidth=6;X.beginPath();for(let u=0;u<=a;u+=.01){const x=lerp(x1,x2,u),y=880-Math.sin(u*Math.PI)*260;u==0?X.moveTo(x,y):X.lineTo(x,y)}X.stroke();
 medal(x1,1080,80,0,'',1);medal(x2,1080,80,2,'',1);txt('1 दिसंबर',x1+40,1220,40,ICE,'Hind',1);txt('30 दिसंबर',x2-40,1220,40,ICE,'Hind',1);txt('उनतीस दिन दूर',540,1380,96,KUM,'Yatra',cl((lt-1.4)/.3))},
(lt,d,p,t)=>{bg(t);fog(t);const a=eo(lt/.5);moonDial(300,960,200,Math.PI*1.3,a,t*.2);sunDial(780,960,210,t*.4,-1,a);txt('दो घड़ियाँ',540,560,110,GOLD,'Yatra',a);txt('चाँद',300,1250,56,ICE,'Hind',a);txt('सूरज',780,1250,56,'#ffd36b','Hind',a)},
(lt,d,p,t)=>{bg(t);fog(t);const z=1+.05*p;X.save();X.translate(540,980);X.scale(z,z);X.translate(-540,-980);const st=eio((lt-.6)/2.6);moonDial(540,980,360,lerp(0,10.5/30*6.283,st),1,0);X.restore();txt('चाँद की घड़ी',540,440,92,ICE,'Yatra',eo(lt/.4));cap('मार्गशीर्ष शुक्ल एकादशी',lt-2.8,d-2.8,1560,66,GOLD)},
(lt,d,p,t)=>{bg(t,.25);fog(t,'255,170,90',.07);const z=1+.05*p;X.save();X.translate(540,980);X.scale(z,z);X.translate(-540,-980);const st=eio((lt-.8)/3);sunDial(540,980,330,lerp(7.3,8.5,st)/12*6.283,st>.55?8:-1,1);X.restore();txt('सूरज की घड़ी',540,440,92,'#ffd36b','Yatra',eo(lt/.4));cap('सूरज धनु में = वैकुंठ एकादशी',lt-3,d-3,1600,60,GOLD)},
(lt,d,p,t)=>{bg(t);fog(t);track(lt,d,t,0)},
(lt,d,p,t)=>{bg(t);fog(t);track(lt,d,t,1)},
(lt,d,p,t)=>{bg(t);fog(t);gopuram(540,1100,560,0);const a=eo(lt/.4);for(let k=0;k<3;k++)padlock(380+k*160,1150,110,0,k);txt('तीन ताले... एक बात',540,420,92,GOLD,'Yatra',a)},
(lt,d,p,t)=>{const br=eio((lt-2.4)/1.2);bg(t,0,1-br*.6);fog(t,'255,90,60',.08*(1-br));const fy=lerp(1500,1180,eio((lt-2.8)/1.6));glow(540,fy-60,240,'rgba(255,230,170,A)',br*.6);glow(540,fy-120,200,'rgba(255,120,80,A)',.35*(1-br));silPerson(540,fy,300,{col:'#120507'});chain(540,fy-160,260,br,t);
 silPerson(540,560,220,{crown:1,arm:.9});const pr=eio((lt-.6)/1.8);X.save();X.globalAlpha=pr*.8;X.strokeStyle='#ffe6a8';X.lineWidth=14;X.setLineDash([2,26]);X.lineDashOffset=-t*120;X.beginPath();X.moveTo(580,500);X.quadraticCurveTo(700,800,540,lerp(560,fy-120,pr));X.stroke();X.restore();
 padlock(140,180,70,br,0);cap('पुण्य से... पिता नरक से छूटे',lt-.3,d-.3,1700,58,ICE)},
(lt,d,p,t)=>{bg(t,.6);glow(540,1150,520,'rgba(255,160,70,A)',.55);fog(t,'255,170,90',.06);const z=1+.06*p;X.save();X.translate(540,1250);X.scale(z,z);X.translate(-540,-1250);
 X.fillStyle='#020a0e';X.fillRect(0,1330,W,600);X.beginPath();X.moveTo(260,1330);X.lineTo(820,1330);X.lineTo(780,1190);X.lineTo(300,1190);X.fill();wheel(340,1330,110,t*.2,'#020a0e',14);wheel(740,1330,110,t*.2,'#020a0e',14);X.fillRect(600,820,8,380);X.beginPath();X.moveTo(608,830);X.lineTo(720,860+Math.sin(t*3)*10);X.lineTo(608,900);X.fill();
 const br=eio((lt-3.6)/1);silPerson(650,1190,300,{arm:.5});silPerson(430,1190,lerp(200,300,br),{sit:br<.5,bow:br>.5,arm:br*1.4});chain(430,1060,200,br,t);X.restore();
 padlock(140,180,70,br,1);txt('नष्टो मोहः',540,430,120,GOLD,'Yatra',cl((lt-3.8)/.4));cap('मेरा मोह नष्ट हो गया',lt-3.9,d-3.9,1700,60,ICE)},
(lt,d,p,t)=>{bg(t);fog(t);const o=eio((lt-.3)/2.4);gopuram(540,1080,620,o);for(let k=0;k<5;k++){const u=cl((lt-.8-k*.3)/2.5);silPerson(lerp(240+k*150,540,u),lerp(1760,1500,u),lerp(120,70,u),{})}padlock(140,180,70,o,2);txt('वैकुंठ का उत्तर द्वार',540,380,90,GOLD,'Yatra',eo(lt/.4))},
(lt,d,p,t)=>{bg(t,.2);fog(t);const lab=['पिता की मुक्ति','मन की मुक्ति','आत्मा की मुक्ति'];for(let k=0;k<3;k++){const o=eio((lt-.15-k*1.05)/.5);padlock(540,620+k*360,150,o,k);txt(lab[k],540,760+k*360,58,o>.1?GOLD:'rgba(230,250,255,.4)','Hind',.4+.6*o)}},
(lt,d,p,t)=>{bg(t);fog(t);X.save();X.fillStyle='#020a0e';X.beginPath();X.moveTo(360,1700);X.bezierCurveTo(340,1400,330,1200,420,1050);X.bezierCurveTo(470,940,640,900,700,1000);X.quadraticCurveTo(730,1060,720,1110);X.lineTo(770,1190);X.lineTo(725,1205);X.quadraticCurveTo(745,1260,715,1290);X.quadraticCurveTo(720,1340,680,1350);X.quadraticCurveTo(640,1380,640,1460);X.lineTo(660,1700);X.fill();X.restore();
 const m=eio((lt-.3)/1.8);glow(540,lerp(1150,700,m),200,'rgba(200,240,255,A)',.5);moonIcon(540,lerp(1150,700,m),70,.35);X.save();X.globalAlpha=m*.6;X.strokeStyle=ICE;X.setLineDash([3,18]);X.lineWidth=6;X.beginPath();X.moveTo(540,1100);X.lineTo(540,lerp(1100,780,m));X.stroke();X.restore();
 const s=eio((lt-2.1)/1.2);glow(690,1040,160*s+1,'rgba(255,190,80,A)',.9*s);txt('चन्द्रमा मनसो जातः',540,380,90,GOLD,'Yatra',cl((lt-.4)/.4));cap(s>.2?'सूरज जगाए बुद्धि':'चाँद... मन से जन्मा',lt-.5,d-.5,1700,60,ICE)},
(lt,d,p,t)=>{bg(t,.15);fog(t);const al=eio((lt-.4)/2.2);moonDial(540,900,230,lerp(2.2,0,al),1,0);sunDial(540,900,340,lerp(4.6,6.283,al),-1,.9);if(al>.95){const f=cl((lt-2.7)/.8);X.save();X.globalAlpha=f;const g=X.createLinearGradient(0,0,0,900);g.addColorStop(0,'rgba(255,230,160,0)');g.addColorStop(1,'rgba(255,230,160,.8)');X.fillStyle=g;X.fillRect(528,0,24,560);X.restore();glow(540,900,600,'rgba(255,220,140,A)',f*.5)}
 const o=eio((lt-3)/.6);for(let k=0;k<3;k++)padlock(380+k*160,1450,100,o,k);cap('मन + बुद्धि = एक दिशा',lt,d,1720,62,GOLD)},
(lt,d,p,t)=>{bg(t,.5);glow(540,1150,600,'rgba(255,150,60,A)',.35);dust(t);X.fillStyle='#7a3a14';X.beginPath();X.ellipse(540,1230,130,48,0,0,Math.PI);X.fill();X.fillStyle='#b8622a';X.beginPath();X.ellipse(540,1230,130,22,0,0,7);X.fill();const fl=1+.06*Math.sin(t*11)+.04*Math.sin(t*17);glow(540,1150,260,'rgba(255,190,80,A)',.8);X.save();X.translate(540,1215);X.scale(1,fl);X.fillStyle='#ffcc55';X.beginPath();X.moveTo(0,-110);X.quadraticCurveTo(38,-30,0,0);X.quadraticCurveTo(-38,-30,0,-110);X.fill();X.fillStyle='#fff6d0';X.beginPath();X.moveTo(0,-60);X.quadraticCurveTo(16,-18,0,0);X.quadraticCurveTo(-16,-18,0,-60);X.fill();X.restore();
 txt('शुभ गीता जयंती',540,560,110,GOLD,'Yatra',eo(lt/.5));txt('और वैकुंठ एकादशी',540,700,76,ICE,'Yatra',eo((lt-1.2)/.5))}
];
// date track: Dhanu line at Dec 16 (day 31); marker years 2023 Dec22(37) -> 2024 Dec11(26) -> 2025 Dec1(16) -> 2026 Dec20(35)
function track(lt,d,t,phase){const y=1120;X.strokeStyle='rgba(230,250,255,.35)';X.lineWidth=4;X.beginPath();X.moveTo(100,y);X.lineTo(980,y);X.stroke();
 const mk=[['नवं',0],['दिसं',16],['जन',47]];for(const [s,dd] of mk){X.fillStyle='rgba(230,250,255,.5)';X.fillRect(DAYX(dd)-2,y-18,4,36);txt(s,DAYX(dd),y+60,38,'rgba(230,250,255,.7)','Hind')}
 const dx=DAYX(31);X.fillStyle='rgba(255,106,61,.18)';X.fillRect(dx,y-420,980-dx,560);X.fillStyle=KUM;X.fillRect(dx-3,y-420,6,560);txt('सूरज धनु में',dx+(980-dx)/2,y-370,48,KUM,'Hind');
 let day,yr,cap1;if(phase==0){const k=lt/d*3.2;const seq=[37,26,16];const i=Math.min(2,Math.floor(k));const f=eio((k-i)/.6);day=i<2?lerp(seq[i],seq[i+1],f):16;yr=['2023','2024','2025'][Math.min(2,i+(f>.5&&i<2?1:0))];
  txt('चाँद का साल: 354 दिन',540,380,66,ICE,'Yatra',eo(lt/.4));txt('सूरज का साल: 365 दिन',540,470,66,'#ffd36b','Yatra',eo((lt-.4)/.4));cap('हर साल ~11 दिन पीछे',lt-1.5,d-1.5,1560,66,GOLD)}
 else{const f=eio((lt-.2)/1.1);day=lerp(16,35,f);yr=f>.5?'2026':'2025';if(lt>.3&&lt<1.4)txt('+ अधिक मास',DAYX(25),y+150,44,'rgba(230,250,255,.8)','Hind');}
 const mx=DAYX(day);medal(mx,y-130,70,0,'',1);txt(yr,mx,y-245,48,ICE,'Hind');
 if(phase==1){const c=eo((lt-1.5)/.5);for(let k=1;k<3;k++){const yy=lerp(-150,y-130-k*0,bounce((lt-1.4-k*.25)/.6));medal(mx+(k==1?-150:150)*(1-c*.0),yy,70,k,'',1,t)}const lk=cl((lt-2.6)/.3);if(lk>0){glow(mx,y-130,420,'rgba(255,220,150,A)',lk*.6);txt('तीनों एक ही दिन',540,1500,100,GOLD,'Yatra',lk)}}}
function frame(t){X.setTransform(1,0,0,1,0,0);X.clearRect(0,0,W,H);let i=0;for(let k=0;k<L.length;k++)if(t>=L[k][0]-(k==0?9:.15))i=k;
 const st=i==0?0:L[i][0]-.15,en=i<L.length-1?L[i+1][0]-.15:TL.total;const d=en-st,lt=t-st;S[i](lt,d,cl(lt/d),t);
 X.drawImage(VG,0,0);const cut=i>0?cl(1-lt/.12):0;if(cut>0&&[2,7,8].includes(i)){X.fillStyle=`rgba(255,240,210,${cut*.5})`;X.fillRect(0,0,W,H)}else if(cut>0){X.fillStyle=`rgba(0,0,0,${cut*.6})`;X.fillRect(0,0,W,H)}
 if(t>TL.total-1)X.fillStyle=`rgba(0,0,0,0)`;}
window.__frame=frame;window.R3=1;
if(!/HeadlessChrome/.test(navigator.userAgent)){let t0=performance.now();(function loop(){frame(((performance.now()-t0)/1000)%TL.total);requestAnimationFrame(loop)})();}
