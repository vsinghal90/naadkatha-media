// Jain diksha "then and now" Short, fully code-drawn. 1080x1920. window.__frame(t) draws time t (s).
(function(){
const W=1080,H=1920;
const cv=document.getElementById('c'); const X=cv.getContext('2d');
const TL=window.TIMELINE; const L=TL.lines; const S=n=>L[n-1].start, E=n=>L[n-1].end;
const ENV=TL.env;
// palette
const C={night:'#06262B',deep:'#041A1E',mid:'#0B3A40',teal:'#2EC8D0',ice:'#E6FAFF',kum:'#FF6A3D',kumD:'#B8401F',sil:'#031417'};
// helpers
function rng(s){return function(){s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const ss=(a,b,t)=>{t=cl((t-a)/(b-a));return t*t*(3-2*t);};
const lerp=(a,b,t)=>a+(b-a)*t;
const eo=t=>1-Math.pow(1-cl(t),3);
const rgba=(hex,a)=>{const n=parseInt(hex.slice(1),16);return `rgba(${n>>16},${n>>8&255},${n&255},${a})`;};
function glow(x,y,r,hex,a){if(a<=0||r<=0)return;const g=X.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,rgba(hex,a));g.addColorStop(1,rgba(hex,0));X.fillStyle=g;X.beginPath();X.arc(x,y,r,0,7);X.fill();}
function bg(top,bot){const g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,top);g.addColorStop(1,bot);X.fillStyle=g;X.fillRect(0,0,W,H);}
const talk=t=>{const i=Math.floor(t*30);return ENV[i]||0;};
// dust motes (always moving)
const RD=rng(5); const DUST=[];for(let i=0;i<220;i++)DUST.push({x:RD()*W,y:RD()*H,s:RD(),v:0.3+RD()});
function dust(t,hex,a){X.save();X.globalCompositeOperation='lighter';for(const d of DUST){const y=(d.y-t*18*d.v+H*4)%H;const x=d.x+Math.sin(t*0.4+d.s*20)*24;const tw=0.5+0.5*Math.sin(t*2+d.s*30);X.fillStyle=rgba(hex,a*tw*(0.3+0.7*d.s));X.fillRect(x,y,1.5+d.s*2.5,1.5+d.s*2.5);}X.restore();}
// manuscript border strips (top/bottom), scrolling motif
function border(t,a){X.save();X.globalAlpha=a;for(const y0 of [0,H-70]){X.fillStyle=C.deep;X.fillRect(0,y0,W,70);X.strokeStyle=rgba(C.kum,0.8);X.lineWidth=3;X.beginPath();X.moveTo(0,y0+(y0?4:66));X.lineTo(W,y0+(y0?4:66));X.stroke();
  const off=(t*20)%60;for(let x=-60+off;x<W+60;x+=60){X.save();X.translate(x,y0+35);X.rotate(Math.PI/4);X.strokeStyle=rgba(C.teal,0.7);X.lineWidth=2.5;X.strokeRect(-11,-11,22,22);X.restore();X.fillStyle=rgba(C.kum,0.9);X.beginPath();X.arc(x+30,y0+35,4,0,7);X.fill();}}
  X.restore();}
// ---------- figures
// standing silhouette. o: {h, walk, face(1 right/-1 left), crown, orn, robe(white), armF(front arm raise 0..1), armB, alpha, rim, bare}
function person(x,y,o){const h=o.h||420,a=o.alpha==null?1:o.alpha;if(a<=0)return;const f=o.face||1,wp=o.walk||0;
  X.save();X.translate(x,y);X.scale(f,1);X.globalAlpha=a;
  const hr=h*0.075, hy=-h+hr, sw=Math.sin(wp)*0.35;
  const fill=o.robe?C.ice:C.sil;
  X.shadowColor=o.rim||C.kum;X.shadowBlur=o.blur==null?28:o.blur;X.fillStyle=fill;X.strokeStyle=fill;X.lineCap='round';X.lineJoin='round';
  // legs
  X.lineWidth=h*0.075;for(const s of [sw,-sw]){X.beginPath();X.moveTo(0,-h*0.47);X.lineTo(Math.sin(s)*h*0.47,-h*0.47+Math.cos(s)*h*0.47);X.stroke();}
  // robe / torso
  X.beginPath();if(o.robe){X.moveTo(-h*0.07,-h*0.84);X.lineTo(h*0.08,-h*0.84);X.quadraticCurveTo(h*0.16,-h*0.4,h*0.15,-h*0.05);X.lineTo(-h*0.15,-h*0.05);X.quadraticCurveTo(-h*0.15,-h*0.4,-h*0.07,-h*0.84);}
  else{X.moveTo(-h*0.08,-h*0.84);X.lineTo(h*0.09,-h*0.84);X.lineTo(h*0.07,-h*0.45);X.lineTo(-h*0.07,-h*0.45);}X.fill();
  if(!o.robe&&o.dhoti){X.beginPath();X.moveTo(-h*0.09,-h*0.48);X.lineTo(h*0.09,-h*0.48);X.lineTo(h*0.12,-h*0.22);X.lineTo(-h*0.12,-h*0.22);X.fill();}
  // arms
  X.lineWidth=h*0.055;const ab=o.armB||0,af=o.armF||0;
  X.beginPath();X.moveTo(-h*0.03,-h*0.8);X.lineTo(-h*0.03-Math.sin(-sw*0.6+ab*2.4)*h*0.36,-h*0.8+Math.cos(-sw*0.6+ab*2.4)*h*0.36);X.stroke();
  X.beginPath();X.moveTo(h*0.03,-h*0.8);X.lineTo(h*0.03+Math.sin(sw*0.6+af*2.4)*h*0.36,-h*0.8+Math.cos(sw*0.6+af*2.4)*h*0.36);X.stroke();
  // head
  X.beginPath();X.arc(0,hy,hr,0,7);X.fill();X.beginPath();X.moveTo(-hr*0.4,hy+hr*0.8);X.lineTo(hr*0.4,hy+hr*0.8);X.lineTo(hr*0.3,hy+hr*1.6);X.lineTo(-hr*0.3,hy+hr*1.6);X.fill();
  X.shadowBlur=0;
  if(o.crown){const c=o.crown;X.globalAlpha=a*c;X.fillStyle=C.kum;X.beginPath();X.moveTo(-hr*0.9,hy-hr*0.6);for(let k=0;k<=4;k++){X.lineTo(-hr*0.9+k*hr*0.45,hy-hr*(k%2?1.1:1.7));}X.lineTo(hr*0.9,hy-hr*0.6);X.fill();X.globalAlpha=a;}
  if(o.orn){X.globalAlpha=a*o.orn;X.strokeStyle=C.kum;X.lineWidth=5;X.beginPath();X.arc(0,-h*0.83,h*0.07,0.2,Math.PI-0.2);X.stroke();X.fillStyle=C.kum;X.beginPath();X.arc(hr*0.15,hy+hr*0.55,6,0,7);X.fill();X.globalAlpha=a;}
  X.restore();}
// seated frontal figure (padmasana, Jain meditation pose); mouth glow opens with m (0..1); bare head
function seated(x,y,s,o){o=o||{};const a=o.alpha==null?1:o.alpha;X.save();X.translate(x,y);X.scale(s,s);X.globalAlpha=a;
  if(o.halo){X.save();X.globalCompositeOperation='lighter';X.strokeStyle=rgba(C.kum,0.8*o.halo);X.lineWidth=6;X.beginPath();X.arc(0,-330,110,0,7);X.stroke();glow(0,-330,170,C.kum,0.35*o.halo);X.restore();}
  X.shadowColor=o.rim||C.kum;X.shadowBlur=34;X.fillStyle=C.sil;
  // crossed legs: wide lens
  X.beginPath();X.moveTo(-200,0);X.quadraticCurveTo(0,-90,200,0);X.quadraticCurveTo(0,40,-200,0);X.fill();
  X.beginPath();X.ellipse(0,-10,205,44,0,0,7);X.fill();
  // torso: shoulders to waist
  X.beginPath();X.moveTo(-95,-250);X.quadraticCurveTo(-120,-240,-118,-200);X.lineTo(-70,-40);X.lineTo(70,-40);X.lineTo(118,-200);X.quadraticCurveTo(120,-240,95,-250);X.closePath();X.fill();
  // arms down to hands resting in lap
  X.lineCap='round';X.strokeStyle=C.sil;X.lineWidth=40;for(const sd of [-1,1]){X.beginPath();X.moveTo(sd*105,-225);X.quadraticCurveTo(sd*150,-120,sd*60,-45);X.stroke();}
  X.beginPath();X.ellipse(0,-45,75,24,0,0,7);X.fill();
  // neck, head, long ears
  X.fillRect(-24,-300,48,60);X.beginPath();X.ellipse(0,-345,52,62,0,0,7);X.fill();
  X.beginPath();X.ellipse(-52,-338,10,30,0,0,7);X.fill();X.beginPath();X.ellipse(52,-338,10,30,0,0,7);X.fill();
  X.shadowBlur=0;
  const m=o.m||0;X.fillStyle=rgba(C.kum,0.25+0.6*m);X.beginPath();X.ellipse(0,-312,12,2+m*7,0,0,7);X.fill();
  // srivatsa-like chest mark (Jain iconography) as a small diamond
  X.fillStyle=rgba(C.kum,0.7);X.beginPath();X.moveTo(0,-200);X.lineTo(10,-186);X.lineTo(0,-172);X.lineTo(-10,-186);X.fill();
  X.restore();}
// light figure (god): glowing robed shape
function lightFig(x,y,h,a,hex,t){if(a<=0)return;X.save();X.globalCompositeOperation='lighter';glow(x,y-h*0.5,h*0.9,hex,0.18*a);
  X.globalAlpha=a;X.fillStyle=rgba(C.ice,0.55);X.beginPath();X.arc(x,y-h,h*0.09,0,7);X.fill();
  X.beginPath();X.moveTo(x-h*0.09,y-h*0.86);X.quadraticCurveTo(x-h*0.3,y-h*0.3,x-h*0.22+Math.sin(t*2)*10,y);X.lineTo(x+h*0.22+Math.sin(t*2+1)*10,y);X.quadraticCurveTo(x+h*0.3,y-h*0.3,x+h*0.09,y-h*0.86);X.fill();
  glow(x,y-h,h*0.25,hex,0.6*a);X.restore();}
// ---------- text
function keyText(txt,x,y,size,a,hex,back){if(a<=0)return;X.save();X.globalAlpha=a;X.font=`bold ${size}px Hind`;X.textAlign='center';X.textBaseline='middle';
  const w=X.measureText(txt).width;if(back!==false){const g=X.createRadialGradient(x,y,0,x,y,w*0.7);g.addColorStop(0,'rgba(2,14,16,0.62)');g.addColorStop(1,'rgba(2,14,16,0)');X.fillStyle=g;X.fillRect(x-w,y-size*1.4,w*2,size*2.8);}
  X.lineWidth=size*0.09;X.strokeStyle='rgba(2,14,16,0.95)';X.strokeText(txt,x,y);X.fillStyle=hex||C.ice;X.fillText(txt,x,y);X.restore();}
function tag(kind,a){if(a<=0)return;X.save();X.globalAlpha=a;const col=kind==='तब'?C.kum:C.ice;X.fillStyle='rgba(2,14,16,0.7)';X.beginPath();X.roundRect(60,150,170,86,43);X.fill();X.strokeStyle=col;X.lineWidth=4;X.stroke();X.font='bold 54px Hind';X.textAlign='center';X.textBaseline='middle';X.fillStyle=col;X.fillText(kind,145,196);X.restore();}
// line window helpers
const lw=(n,t,fi=0.25,fo=0.3)=>ss(S(n)-0.05,S(n)+fi,t)*(1-ss(E(n)+0.1,E(n)+0.1+fo,t));
// ---------- props
function doorway(cx,cy,t,open,warm){ // house front with lit door
  X.save();X.fillStyle='#08303A';X.fillRect(cx-420,cy-760,840,900);
  // roof line
  X.fillStyle='#062830';X.beginPath();X.moveTo(cx-480,cy-760);X.lineTo(cx,cy-920);X.lineTo(cx+480,cy-760);X.fill();
  // door light
  const dw=260,dh=520;X.globalCompositeOperation='lighter';glow(cx,cy-dh*0.5,520,C.kum,0.25*warm);X.globalCompositeOperation='source-over';
  const g=X.createLinearGradient(0,cy-dh,0,cy);g.addColorStop(0,rgba('#FFB089',warm));g.addColorStop(1,rgba(C.kum,warm*0.9));X.fillStyle=g;X.fillRect(cx-dw/2,cy-dh,dw,dh);
  // door leaf swinging
  X.fillStyle='#04181C';const lw_=dw/2*(1-open*0.85);X.fillRect(cx-dw/2,cy-dh,lw_,dh);X.fillRect(cx+dw/2-lw_,cy-dh,lw_,dh);
  // frame pattern
  X.strokeStyle=rgba(C.teal,0.8);X.lineWidth=8;X.strokeRect(cx-dw/2-14,cy-dh-14,dw+28,dh+14);
  // windows
  for(const s of [-1,1]){X.fillStyle=rgba('#FFB089',0.35*warm);X.fillRect(cx+s*290-60,cy-560,120,150);X.strokeStyle=rgba(C.teal,0.6);X.lineWidth=5;X.strokeRect(cx+s*290-60,cy-560,120,150);}
  // ground
  X.fillStyle='#03191D';X.fillRect(0,cy,W,H-cy);X.restore();}
function namePlate(cx,cy,a,dis,t){ // nameplate beside door; dis = dissolve 0..1
  if(a<=0)return;X.save();X.globalAlpha=a;X.fillStyle='#0E4A52';X.strokeStyle=C.teal;X.lineWidth=4;X.beginPath();X.roundRect(cx-120,cy-38,240,76,10);X.fill();X.stroke();X.restore();
  if(dis<1){X.save();X.globalAlpha=a*(1-dis);X.font='bold 44px Hind';X.textAlign='center';X.textBaseline='middle';X.fillStyle=C.ice;X.fillText('नाम',cx,cy+2);X.restore();}
  if(dis>0&&dis<1.2){const R=rng(9);X.save();X.globalCompositeOperation='lighter';for(let i=0;i<160;i++){const sx=cx-70+R()*140,sy=cy-20+R()*40;const d=dis*(1+R());X.fillStyle=rgba(C.ice,a*(1-cl(dis*0.9))*0.9);X.fillRect(sx+d*(160+R()*380),sy-d*(60+R()*260)+Math.sin(t*3+i)*6,3,3);}X.restore();}}
function palace(cx,cy,a,t){if(a<=0)return;X.save();X.globalAlpha=a;X.fillStyle='#0A3940';
  X.fillRect(cx-460,cy-520,920,520);for(let k=-2;k<=2;k++){X.fillStyle='#0D4650';X.beginPath();X.moveTo(cx+k*190-70,cy-520);X.quadraticCurveTo(cx+k*190,cy-720-(k===0?120:0),cx+k*190+70,cy-520);X.fill();glow(cx+k*190,cy-735-(k===0?120:0),20,C.kum,0.9);}
  for(let k=-3;k<=3;k++){X.fillStyle=rgba('#FFB089',0.45+0.15*Math.sin(t*1.3+k));X.beginPath();X.moveTo(cx+k*125-34,cy-120);X.lineTo(cx+k*125-34,cy-300);X.quadraticCurveTo(cx+k*125,cy-350,cx+k*125+34,cy-300);X.lineTo(cx+k*125+34,cy-120);X.fill();}
  X.fillStyle='#03191D';X.fillRect(0,cy,W,H-cy);X.restore();}
function ashokaTree(cx,cy,a,t){if(a<=0)return;X.save();X.globalAlpha=a;X.strokeStyle='#0A2A2E';X.lineCap='round';
  const br=(x,y,ang,len,w,d)=>{if(d>6)return;const x2=x+Math.cos(ang)*len,y2=y+Math.sin(ang)*len;X.lineWidth=w;X.beginPath();X.moveTo(x,y);X.lineTo(x2,y2);X.stroke();br(x2,y2,ang-0.42+Math.sin(d*7)*0.1,len*0.74,w*0.68,d+1);br(x2,y2,ang+0.38,len*0.72,w*0.66,d+1);};
  br(cx,cy,-Math.PI/2,300,46,0);
  const R=rng(41);X.globalCompositeOperation='lighter';for(let i=0;i<340;i++){const ang=-Math.PI/2+(R()-0.5)*2.6,r=180+R()*420;const x=cx+Math.cos(ang)*r*1.05,y=cy-300+Math.sin(ang)*r*0.75;X.fillStyle=R()<0.55?rgba(C.kum,0.55):rgba('#1C7F7A',0.5);const s=8+R()*12+Math.sin(t*2+i)*2;X.beginPath();X.arc(x,y,s,0,7);X.fill();}
  X.restore();}
function petals(t,a,seed){const R=rng(seed||77);X.save();X.globalCompositeOperation='lighter';for(let i=0;i<70;i++){const x0=R()*W,sp=40+R()*60,ph=R()*30;const y=((t*sp+ph*60)%(H+200))-100;const x=x0+Math.sin(t*1.3+i)*50;X.save();X.translate(x,y);X.rotate(t*2+i);X.fillStyle=rgba(C.kum,0.7*a);X.beginPath();X.ellipse(0,0,10,5,0,0,7);X.fill();X.restore();}X.restore();}
function diamondVessel(x,y,s,a,t){if(a<=0)return;X.save();X.translate(x,y);X.scale(s,s);X.globalAlpha=a;X.globalCompositeOperation='lighter';
  const pts=[[-90,0],[-60,-30],[60,-30],[90,0],[0,90]];X.fillStyle=rgba(C.teal,0.35);X.strokeStyle=rgba(C.ice,0.95);X.lineWidth=3;X.beginPath();pts.forEach((p,i)=>i?X.lineTo(...p):X.moveTo(...p));X.closePath();X.fill();X.stroke();
  for(const p of [[-60,-30],[60,-30],[-90,0],[90,0]]){X.beginPath();X.moveTo(...p);X.lineTo(0,90);X.stroke();}X.beginPath();X.moveTo(-90,0);X.lineTo(90,0);X.stroke();
  const sp=0.5+0.5*Math.sin(t*5);glow(30,-20,40,C.ice,0.7*sp);X.restore();}
function vowIcon(k,x,y,s,a,t){if(a<=0)return;X.save();X.translate(x,y);X.scale(s,s);X.globalAlpha=a;X.strokeStyle=C.ice;X.fillStyle=C.ice;X.lineWidth=7;X.lineCap='round';X.lineJoin='round';X.shadowColor=C.teal;X.shadowBlur=24;
  if(k===0){ // ahimsa: raised palm with a wheel
    X.beginPath();X.moveTo(-45,70);X.lineTo(-45,-10);for(let f=0;f<4;f++){const fx=-45+f*30;X.lineTo(fx,-70+(f===0||f===3?15:0));X.lineTo(fx+22,-70+(f===0||f===3?15:0));X.lineTo(fx+22,-10);}X.lineTo(55,70);X.closePath();X.stroke();X.beginPath();X.arc(5,25,22,0,7);X.stroke();for(let r=0;r<8;r++){X.beginPath();X.moveTo(5,25);X.lineTo(5+Math.cos(r*0.785+t)*22,25+Math.sin(r*0.785+t)*22);X.stroke();}}
  if(k===1){ // truth: steady flame
    X.beginPath();X.moveTo(0,-80-6*Math.sin(t*6));X.quadraticCurveTo(50,0,0,60);X.quadraticCurveTo(-50,0,0,-80-6*Math.sin(t*6));X.stroke();X.fillStyle=rgba(C.kum,0.8);X.beginPath();X.ellipse(0,20,14,30,0,0,7);X.fill();}
  if(k===2){ // take nothing not given: open hand palm-down giving, empty
    X.beginPath();X.moveTo(-70,10);X.quadraticCurveTo(0,-40,70,10);X.quadraticCurveTo(0,40,-70,10);X.stroke();X.beginPath();X.moveTo(-40,50);X.lineTo(40,50);X.stroke();X.setLineDash([6,10]);X.beginPath();X.moveTo(0,25);X.lineTo(0,80);X.stroke();X.setLineDash([]);}
  if(k===3){ // brahmacharya: lotus
    for(const r of [-0.9,-0.45,0,0.45,0.9]){X.save();X.rotate(r);X.beginPath();X.moveTo(0,40);X.quadraticCurveTo(28,-20,0,-75);X.quadraticCurveTo(-28,-20,0,40);X.stroke();X.restore();}X.beginPath();X.moveTo(-80,45);X.lineTo(80,45);X.stroke();}
  if(k===4){ // aparigraha: empty bowl
    X.beginPath();X.arc(0,-10,75,0.1,Math.PI-0.1);X.stroke();X.beginPath();X.moveTo(-78,-10);X.lineTo(78,-10);X.stroke();X.beginPath();X.moveTo(-30,72);X.lineTo(30,72);X.stroke();}
  X.restore();}
function picchi(x,y,s,a,t){if(a<=0)return;X.save();X.translate(x,y);X.scale(s,s);X.globalAlpha=a;X.strokeStyle='#C9B79A';X.lineWidth=8;X.beginPath();X.moveTo(0,160);X.lineTo(0,-20);X.stroke();
  for(let i=0;i<13;i++){const ang=-Math.PI/2+(i-6)*0.17+Math.sin(t*1.5+i)*0.02;X.save();X.rotate(ang+Math.PI/2);X.strokeStyle=rgba('#2D8F86',0.9);X.lineWidth=3;X.beginPath();X.moveTo(0,-20);X.lineTo(0,-200);X.stroke();X.fillStyle='#167A7A';X.beginPath();X.ellipse(0,-200,20,30,0,0,7);X.fill();X.fillStyle=C.kum;X.beginPath();X.ellipse(0,-198,9,14,0,0,7);X.fill();X.fillStyle='#0B2F5C';X.beginPath();X.arc(0,-196,5,0,7);X.fill();X.restore();}
  X.restore();}
function kamandalu(x,y,s,a){if(a<=0)return;X.save();X.translate(x,y);X.scale(s,s);X.globalAlpha=a;X.fillStyle='#7A4A2A';X.shadowColor=C.kum;X.shadowBlur=18;X.beginPath();X.ellipse(0,0,70,62,0,0,7);X.fill();X.fillRect(-18,-90,36,40);X.beginPath();X.moveTo(60,-20);X.quadraticCurveTo(120,-40,130,-90);X.lineTo(118,-92);X.quadraticCurveTo(105,-50,55,-35);X.fill();X.strokeStyle='#7A4A2A';X.lineWidth=8;X.beginPath();X.arc(0,-80,50,Math.PI*1.1,Math.PI*1.9);X.stroke();X.restore();}
function footprints(x0,y0,t,a,n){X.save();X.globalAlpha=a;X.fillStyle=rgba(C.ice,0.5);for(let i=0;i<n;i++){const x=x0+(i%2?30:-30),y=y0-i*120;X.beginPath();X.ellipse(x,y,16,30,0,0,7);X.fill();}X.restore();}
function broom(x,y,s,a){if(a<=0)return;X.save();X.translate(x,y);X.scale(s,s);X.globalAlpha=a;X.strokeStyle='#E8D9C0';X.lineWidth=7;X.beginPath();X.moveTo(0,0);X.lineTo(0,-150);X.stroke();for(let i=-6;i<=6;i++){X.beginPath();X.moveTo(0,0);X.lineTo(i*6,40);X.stroke();}X.restore();}
function moon(x,y,r,ph,a){X.save();X.globalAlpha=a;X.fillStyle=C.ice;X.beginPath();X.arc(x,y,r,0,7);X.fill();X.globalCompositeOperation='destination-out';X.beginPath();X.arc(x+r*2*ph-r,y,r,0,7);X.fill();X.restore();}
function lion(x,y,s,a){if(a<=0)return;X.save();X.translate(x,y);X.scale(s,s);X.globalAlpha=a;X.strokeStyle=C.kum;X.fillStyle=rgba(C.kum,0.15);X.lineWidth=6;X.shadowColor=C.kum;X.shadowBlur=20;
  // simple lion emblem in profile: body, mane, tail
  X.beginPath();X.ellipse(20,0,110,48,0,0,7);X.fill();X.stroke();X.beginPath();for(let i=0;i<12;i++){const ang=i/12*6.283;X.lineTo(-95+Math.cos(ang)*(62+(i%2)*14),-30+Math.sin(ang)*(62+(i%2)*14));}X.closePath();X.fill();X.stroke();
  X.beginPath();X.arc(-110,-34,30,0,7);X.stroke();for(const lx of [-50,-10,70,105]){X.beginPath();X.moveTo(lx,35);X.lineTo(lx,95);X.stroke();}X.beginPath();X.moveTo(128,-10);X.quadraticCurveTo(190,-40,175,-90);X.stroke();X.restore();}
// ---------- scenes. Each draws a full frame for time t.
function sHook(t,t0){ // lines 1-2 (and callback at 19)
  const u=t-t0;bg('#04161A','#0B3A40');
  // stars over the house
  const R=rng(3);X.save();for(let i=0;i<120;i++){X.fillStyle=rgba(C.ice,0.3+0.3*Math.sin(t*2+i));X.fillRect(R()*W,R()*700,2,2);}X.restore();
  const cam=1+u*0.012;X.save();X.translate(W/2,1240);X.scale(cam,cam);X.translate(-W/2,-1240);
  doorway(W/2,1240,t,ss(0,0.6,u),1);
  namePlate(W/2+300,880,1,t>=S(2)+4.1&&t<S(3)?ss(S(2)+4.1,S(2)+5.3,t):(t>=S(19)?1:0),t);
  X.restore();
  // walker: steps out of the door, walks toward camera-left and away down the path
  if(t<S(2)){const p=ss(0.1,4.6,u);person(W/2-p*230,1240+p*380,{h:420+p*260,walk:u*5.2,face:-1,alpha:1,rim:C.kum});}
  if(t>=S(2)&&t<S(3)){const v=t-S(2);person(W/2-60,1600,{h:700,robe:true,alpha:ss(0,0.8,v),rim:C.teal,blur:40});person(W/2+130,1640,{h:640,robe:true,alpha:ss(0.4,1.2,v)*0.9,rim:C.teal,blur:40,face:-1});}
  dust(t,C.kum,0.4);
}
function sYears(t){const u=t-S(3);bg('#03151A','#0A3238');
  X.save();X.globalCompositeOperation='lighter';for(let k=0;k<14;k++){const z=((k*0.5-u*1.4)%7+7)%7+0.3;const r=900/z;X.strokeStyle=rgba(k%3?C.teal:C.kum,cl(0.8/z));X.lineWidth=6/z+1;X.beginPath();X.arc(W/2,820,r,0,7);X.stroke();}X.restore();
  const n=Math.round(lerp(0,2500,eo(ss(0,2.8,u))));keyText(n.toLocaleString('en-IN')+' साल पहले',W/2,820,92,ss(0.1,0.5,u)*(1-ss(3.3,3.8,u)),C.ice);
  const pa=ss(3.0,4.0,u);palace(W/2,1500,pa,t);person(W/2,1500,{h:480,crown:1,orn:1,alpha:pa,dhoti:1});
  keyText('राजकुमार वर्धमान',W/2,1640,72,ss(3.6,4.2,u),C.kum);dust(t,C.teal,0.3);}
function sPalace(t){const u=t-S(4);bg('#05202A','#0B3A40');
  const cam=1.05+u*0.02;X.save();X.translate(W/2,1500);X.scale(cam,cam);X.translate(-W/2,-1500);palace(W/2,1500,1,t);
  const fam=1-ss(3.6,4.4,u);person(250,1520,{h:380,alpha:fam,blur:16,rim:C.teal});person(370,1520,{h:350,alpha:fam,blur:16,rim:C.teal,robe:false});person(820,1520,{h:400,alpha:fam,face:-1,blur:16,rim:C.teal});
  const turn=ss(2.6,3.6,u);person(W/2+20,1540,{h:520,crown:1,orn:1,dhoti:1,face:turn>0.5?-1:1});
  X.restore();
  // window + moon he turns to
  moon(230,560,70,0.25,0.9);glow(230,560,200,C.ice,0.2);
  const heart=ss(4.0,5.4,u);X.save();X.globalCompositeOperation='lighter';glow(W/2+20,1540-0.8*520*cam,140*heart+10,C.kum,0.8*heart);X.restore();
  keyText('महल... परिवार... सब कुछ',W/2,760,70,ss(0.2,0.6,u)*(1-ss(3.4,3.8,u)),C.ice);
  keyText('घर छोड़ने का समय',W/2,760,76,ss(4.0,4.5,u),C.kum);dust(t,C.kum,0.3);}
function sGods(t){const u=t-S(5);bg('#05252C','#0E4650');
  // sky opening
  X.save();X.globalCompositeOperation='lighter';const op=ss(0,1.5,u);glow(W/2,300,900*op,C.ice,0.35*op);for(let r=0;r<24;r++){const a=r/24*6.283+u*0.05;X.strokeStyle=rgba(C.teal,0.12*op);X.lineWidth=18;X.beginPath();X.moveTo(W/2,300);X.lineTo(W/2+Math.cos(a)*1400,300+Math.sin(a)*1400);X.stroke();}X.restore();
  const N=8,leave=1-ss(E(6)-0.2,E(6)+0.4,t),voice=(t>=S(6)&&t<=E(6))?talk(t):0;
  for(let k=0;k<N;k++){const ang=k/N*Math.PI*2+u*0.1;const d=ss(0.2+k*0.08,2.2+k*0.08,u);const x=W/2+Math.cos(ang)*330,y=lerp(-200,920,d)+Math.sin(ang)*90;lightFig(x,y,260,leave*d*(0.8+0.6*voice),C.teal,t+k);}
  person(W/2,1640,{h:520,crown:1,orn:1,dhoti:1,rim:C.ice,blur:40});
  keyText('"जागो प्रभु..."',W/2,1180,96,lw(6,t),C.ice);keyText('सब जीवों के लिए',W/2,1300,60,lw(6,t)*ss(S(6)+1.6,S(6)+2.0,t),C.teal);
  dust(t,C.ice,0.4);}
function sGive(t){const u=t-S(7);bg('#06262B','#0D4248');
  person(W/2,1250,{h:560,crown:1,orn:1,dhoti:1,armF:0.45+0.1*Math.sin(t*4),armB:0.45+0.1*Math.cos(t*4)});
  // stream of grains/coins from hands outward
  X.save();X.globalCompositeOperation='lighter';const R=rng(12);for(let i=0;i<260;i++){const ph=(R()+u*0.7)%1;const side=R()<0.5?-1:1;const x=W/2+side*(120+ph*480)+(R()-0.5)*60;const y=1000-Math.sin(ph*Math.PI)*260+ph*520;X.fillStyle=R()<0.5?rgba(C.kum,0.9*(1-ph)):rgba(C.ice,0.8*(1-ph));X.beginPath();X.arc(x,y,4+R()*5,0,7);X.fill();}X.restore();
  // many hands receiving
  for(let k=0;k<7;k++){const x=120+k*140;X.save();X.fillStyle=C.sil;X.shadowColor=C.teal;X.shadowBlur=14;X.beginPath();X.ellipse(x,1580+Math.sin(t*2+k)*8,42,20,0,0,7);X.fill();X.fillRect(x-14,1580,28,300);X.restore();}
  const day=Math.max(1,Math.round(lerp(1,365,ss(0.3,2.8,u))));keyText('दिन '+day,W/2,520,96,ss(0,0.3,u),C.kum);keyText('सब कुछ दान',W/2,650,70,ss(0.5,0.9,u),C.ice);
  tag('तब',ss(0,0.3,u));dust(t,C.kum,0.3);}
function sProcession(t){const u=t-S(8);bg('#04161A','#0A3238');
  // street, lamps
  X.fillStyle='#03191D';X.fillRect(0,1460,W,H);for(let k=0;k<6;k++){const x=((k*260-u*90)%1560+1560)%1560-240;glow(x,900,90,C.kum,0.5);X.fillStyle='#062A30';X.fillRect(x-6,900,12,560);}
  // decorated cart moving left to right slowly
  const cx=W/2+lerp(-80,80,u/5);X.save();X.fillStyle='#0A333A';X.strokeStyle=C.kum;X.lineWidth=5;X.beginPath();X.roundRect(cx-260,1180,520,200,20);X.fill();X.stroke();
  for(let i=0;i<9;i++){X.fillStyle=rgba(i%2?C.kum:C.teal,0.9);X.beginPath();X.arc(cx-240+i*60,1180,12,0,7);X.fill();}
  for(const s of [-1,1]){X.save();X.translate(cx+s*180,1400);X.rotate(u*2);X.strokeStyle=C.teal;X.lineWidth=8;X.beginPath();X.arc(0,0,70,0,7);X.stroke();for(let r=0;r<6;r++){X.beginPath();X.moveTo(0,0);X.lineTo(Math.cos(r)*70,Math.sin(r)*70);X.stroke();}X.restore();}X.restore();
  // giver on cart throwing in arcs
  const throwP=(u*1.6)%1;person(cx,1180,{h:380,armF:0.3+0.6*Math.sin(throwP*Math.PI),rim:C.kum});
  X.save();X.globalCompositeOperation='lighter';const R=rng(31);for(let i=0;i<150;i++){const ph=(R()+u*0.8)%1;const dir=R()<0.5?-1:1;const x=cx+dir*ph*(300+R()*260);const y=860-Math.sin(ph*Math.PI)*300+ph*700;X.fillStyle=rgba(R()<0.6?C.ice:C.kum,(1-ph)*0.9);X.fillRect(x,y,5,5);}X.restore();
  // crowd silhouettes
  for(let k=0;k<9;k++){person(60+k*125,1900,{h:300+(k%3)*30,alpha:0.95,blur:10,rim:C.teal,armF:k%2?0.6+0.15*Math.sin(t*3+k):0,face:k<4?1:-1});}
  keyText('दान का जुलूस',W/2,560,90,ss(0.1,0.5,u),C.ice);keyText('खुले हाथ से',W/2,690,66,ss(S(8)+2.6,S(8)+3.0,t),C.kum);
  tag('आज',ss(0,0.3,u));}
function sTree(t){const u=t-S(9);bg('#06303A','#0E4A52');
  ashokaTree(W/2,1420,1,t);petals(t,0.8,7);X.fillStyle='#03191D';X.fillRect(0,1420,W,H);
  const orn=1-ss(2.2,2.9,u), crown=1-ss(2.0,2.6,u);
  // falling ornaments
  if(u>2.0&&u<4.5){const f=u-2.0;X.save();X.fillStyle=C.kum;X.globalAlpha=1-ss(1.8,2.5,f);X.beginPath();X.arc(W/2+40+f*60,1420-560+f*f*300,16,0,7);X.fill();X.beginPath();X.arc(W/2-50-f*40,1420-480+f*f*340,10,0,7);X.fill();X.restore();}
  // fists: 5 counts across ~2.6 s from 3.0 s
  const fistT=[3.6,4.1,4.6,5.1,5.6];let cnt=0;for(const ft of fistT)if(u>ft)cnt++;
  const pull=cnt>0?Math.sin(Math.min(1,(u-fistT[cnt-1])/0.5)*Math.PI):0;
  person(W/2,1420,{h:600,crown:crown,orn:orn,dhoti:1,armF:u>3.0?0.95-0.25*pull:0.1,armB:u>3.0?0.95-0.25*pull:0.1});
  // glowing strands rising from head on each pull
  X.save();X.globalCompositeOperation='lighter';for(let k=0;k<cnt;k++){const age=u-fistT[k];for(let s=0;s<14;s++){const x=W/2+(s-7)*6+Math.sin(age*3+s)*20*age;const y=1420-600-age*90-s*3;X.strokeStyle=rgba(C.ice,cl(1-age*0.35)*0.8);X.lineWidth=2;X.beginPath();X.moveTo(x,y);X.quadraticCurveTo(x+12,y-30,x+4,y-60);X.stroke();}}X.restore();
  if(cnt>0)keyText(['एक','दो','तीन','चार','पाँच'][cnt-1]+' मुट्ठी',W/2,520,100,1,C.kum);else keyText(u<1.9?'अशोक का पेड़':'गहने उतारे',W/2,520,90,ss(0.2,0.5,u),u<1.9?C.kum:C.ice);
  tag('तब',1);}
function sIndra(t){const u=t-S(10);bg('#07323A','#10525A');ashokaTree(W/2,1700,0.45,t);
  X.save();X.globalCompositeOperation='lighter';glow(W/2,200,800,C.ice,0.25*ss(0,1,u));X.restore();
  const d=eo(ss(0,1.8,u));lightFig(W/2,lerp(100,1000,d),520,1,C.ice,t);
  // vessel in Indra's hands; strands flow into it
  const vy=lerp(100,1000,d)-200;diamondVessel(W/2,vy,1.1,ss(0.8,1.4,u),t);
  X.save();X.globalCompositeOperation='lighter';for(let s=0;s<40;s++){const ph=((s/40)+u*0.5)%1;const x=lerp(W/2+(s%9-4)*30,W/2,ph);const y=lerp(1500,vy,ph);X.fillStyle=rgba(C.ice,0.8*(1-ss(2.8,3.6,u)));X.fillRect(x,y,3,10);}X.restore();
  keyText('देवताओं के राजा इंद्र',W/2,1500,74,ss(0.2,0.6,u),C.ice);keyText('हीरे का पात्र',W/2,1620,70,ss(2.2,2.6,u),C.teal);
  tag('तब',1);}
function sLoch(t){const u=t-S(11);bg('#04181C','#0A3238');
  // head from behind, big; hand lifting a tuft
  X.save();X.translate(W/2,1250);const sc=1+u*0.02;X.scale(sc,sc);X.fillStyle=C.sil;X.shadowColor=C.ice;X.shadowBlur=40;
  X.beginPath();X.ellipse(0,0,260,300,0,0,7);X.fill();X.fillRect(-140,220,280,260);X.beginPath();X.ellipse(0,620,520,220,0,Math.PI,0);X.fill();
  // hand
  const lf=0.5+0.5*Math.sin(u*2.2);X.translate(150,-260-lf*60);X.rotate(-0.4);X.beginPath();X.ellipse(0,0,70,46,0,0,7);X.fill();X.fillRect(30,10,40,240);X.restore();
  X.save();X.globalCompositeOperation='lighter';for(let s=0;s<10;s++){const x=W/2+120+s*5,y=1250-300-lift(u)*60;X.strokeStyle=rgba(C.ice,0.7);X.lineWidth=2;X.beginPath();X.moveTo(x,y+40);X.lineTo(x+8,y-20);X.stroke();}X.restore();
  keyText('केश लोच',W/2,560,120,ss(1.0,1.4,u),C.ice);keyText('हाथ से',W/2,700,72,ss(0.3,0.7,u),C.kum);tag('आज',1);}
const lift=u=>0.5+0.5*Math.sin(u*2.2);
function sVow(t){const u=t-S(12);bg('#062A30','#0D4248');
  X.save();X.globalCompositeOperation='lighter';glow(W/2,1150,560,C.kum,0.18);X.restore();
  const m=(t>=S(13)&&t<=E(13))?talk(t):0;const s=1.7+u*0.02;seated(W/2,1500,s,{m:m});
  keyText('"आज से..."',W/2,560,96,lw(13,t),C.ice);keyText('हर पाप का काम... छोड़ता हूँ',W/2,690,64,lw(13,t)*ss(S(13)+0.8,S(13)+1.2,t),C.kum);
  tag('तब',1);dust(t,C.kum,0.25);}
function sVows(t){const u=t-S(14);bg('#05232A','#0B3A40');
  // icons appear on their words: estimated word times within line 14 (8.76 s): list starts ~3.4 s
  const tt=[3.5,4.93,5.52,7.02,7.82];person(W/2,1650,{h:620,robe:true,rim:C.teal,blur:40,armF:0.22,armB:0.22,alpha:1-ss(3.2,3.8,u)});X.save();X.globalCompositeOperation='lighter';glow(W/2,1650-500,260,C.kum,0.5*ss(1.84,2.4,u)*(1-ss(3.2,3.8,u)));X.restore();const names=['अहिंसा','सच','चोरी नहीं','ब्रह्मचर्य','अपरिग्रह'];
  const pos=[[W/2,560],[260,900],[820,900],[300,1300],[780,1300]];
  keyText(u<1.84?'वही प्रण':'पाँच व्रत',W/2,320,96,ss(0,0.3,u),C.kum);
  for(let k=0;k<5;k++){const a=ss(tt[k],tt[k]+0.35,u);const sc=1+0.25*(1-eo(ss(tt[k],tt[k]+0.5,u)));vowIcon(k,pos[k][0],pos[k][1],sc*1.3,a,t);keyText(names[k],pos[k][0],pos[k][1]+150,52,a,C.ice,false);}
  tag('आज',1);dust(t,C.teal,0.3);}
function sSplit(t,phase){ // 15-17: left Shvetambara, right Digambara
  bg('#05232A','#0B3A40');X.fillStyle=rgba(C.ice,0.5*(phase===15?ss(S(15)+0.9,S(15)+1.3,t):1));X.fillRect(W/2-2,240,4,1540);
  const u15=t-S(15);keyText('श्वेतांबर',W*0.25,380,68,ss(S(15)+2.65,S(15)+2.95,t),C.ice);keyText('दिगंबर',W*0.75,380,68,ss(S(15)+3.3,S(15)+3.6,t),C.teal);
  if(phase===15){keyText(u15<0.9?'वस्त्र':'दो परंपराएँ',W/2,600,90,ss(0,0.3,u15),C.kum);
    X.save();X.globalAlpha=1-ss(0.9,1.3,u15);X.fillStyle=C.ice;X.shadowColor=C.teal;X.shadowBlur=30;X.beginPath();X.moveTo(W/2-160,1100+Math.sin(t*2)*20);X.quadraticCurveTo(W/2,1040,W/2+160,1100-Math.sin(t*2)*20);X.lineTo(W/2+140,1400);X.quadraticCurveTo(W/2,1360,W/2-140,1400);X.fill();X.restore();
    person(W*0.25,1500,{h:520,dhoti:1,alpha:ss(1.0,1.6,u15)});person(W*0.75,1500,{h:520,dhoti:1,face:-1,alpha:ss(1.2,1.8,u15)});}
  if(phase===16){const u=t-S(16);
    // left: cloth on shoulder, 13 moons pass, cloth slips
    const dimL=0.35+0.65*(1-ss(3.9,4.3,u)),dimR=0.35+0.65*ss(3.9,4.3,u);X.save();X.fillStyle=rgba(C.deep,0.55*(1-dimR));X.fillRect(W/2,240,W/2,1540);X.fillStyle=rgba(C.deep,0.55*(1-dimL));X.fillRect(0,240,W/2,1540);X.restore();const moons=Math.min(13,Math.floor(ss(0.7,2.9,u)*13.99));for(let k=0;k<moons;k++){moon(70+(k%7)*66,560+Math.floor(k/7)*80,24,0.3,0.85);}
    keyText(moons+' महीने',W*0.25,780,60,ss(0.5,0.8,u),C.kum,false);
    const slip=ss(3.0,3.8,u);person(W*0.25,1500,{h:520,dhoti:1});
    X.save();X.globalAlpha=1-ss(3.5,4.2,u);X.fillStyle=C.ice;X.beginPath();X.moveTo(W*0.25-40,1500-430+slip*300);X.quadraticCurveTo(W*0.25+60,1500-380+slip*300,W*0.25+50,1500-250+slip*340);X.lineTo(W*0.25-30,1500-260+slip*340);X.fill();X.restore();
    // right: at once, cloth falls; seen from behind at distance under open sky
    X.save();X.globalCompositeOperation='lighter';glow(W*0.75,700,360,C.teal,0.35);X.restore();
    person(W*0.75,1500,{h:420,dhoti:0,alpha:1,rim:C.teal,blur:50});
    const f2=ss(5.0,5.8,u);X.save();X.globalAlpha=1-f2;X.fillStyle=C.ice;X.fillRect(W*0.75-46,1500-330+f2*300,92,120);X.restore();
    keyText('उसी पल',W*0.75,780,60,ss(4.9,5.2,u),C.teal,false);}
  if(phase===17){const u=t-S(17);
    // left: white-robed monks walking with broom (rajoharan)
    for(let k=0;k<3;k++){const x=W*0.25+(k-1)*120+Math.sin(u*0.5)*8,y=1520+k*40;person(x,y,{h:440-k*30,robe:true,walk:u*4+k,rim:C.teal,blur:30});broom(x+60,y-140,0.9,1);}
    keyText('सफ़ेद वस्त्र',W*0.25,780,60,ss(0.3,0.7,u),C.ice,false);
    // right: no body. whisk, pot, footprints only
    footprints(W*0.75,1760,t,ss(3.0,3.4,u),Math.min(6,Math.floor(ss(3.0,5.0,u)*6.99)));picchi(W*0.75-60,1260,1.1,ss(3.0,3.4,u),t);kamandalu(W*0.75+110,1460,0.9,ss(3.3,3.7,u));
    keyText('दिशाएँ ही वस्त्र',W*0.75,780,60,ss(4.15,4.5,u),C.teal,false);}
  tag(phase===17?'आज':'तब',1);}
function sName(t){const u=t-S(18);
  if(u<2.3){bg('#05232A','#0D4248');X.save();X.globalCompositeOperation='lighter';glow(W/2,1100,420,C.kum,0.25*ss(1.5,2.1,u));X.restore();
    keyText('दीक्षा का आख़िरी कदम',W/2,700,80,ss(0,0.3,u),C.ice);keyText('नाम',W/2,1100,200,ss(1.55,1.85,u),C.kum);tag('आज',1);}
  else if(u<4.05){bg('#062A30','#0D4248');seated(W/2,1550,1.5,{});keyText('कोई गुरु नहीं',W/2,600,90,ss(2.4,2.7,u),C.ice);tag('तब',1);}
  else if(u<6.65){bg('#05232A','#0D4248');
    X.save();X.globalCompositeOperation='lighter';glow(W/2,1000,500,C.kum,0.2);X.restore();
    person(W/2+170,1580,{h:640,robe:true,face:-1,rim:C.teal,armF:0.75});
    X.save();X.fillStyle=C.ice;X.shadowColor=C.teal;X.shadowBlur=30;X.beginPath();X.ellipse(W/2-170,1420,120,150,0.3,0,7);X.fill();X.beginPath();X.arc(W/2-110,1240,70,0,7);X.fill();X.restore();
    X.save();X.globalCompositeOperation='lighter';const pulse=ss(5.2,5.8,u);glow(W/2-60,1160,160*pulse,C.kum,0.8*pulse);X.restore();
    keyText('गुरु',W/2,560,90,ss(4.1,4.4,u),C.ice);keyText('नया नाम',W/2,700,100,ss(5.3,5.6,u),C.kum);tag('आज',1);}
  else{const v=u-6.65;bg('#04161A','#0B3A40');doorway(W/2,1240,t,1,0.6);namePlate(W/2+300,880,1,1,t);
    keyText('पुराना नाम...',W/2,520,84,ss(0,0.3,v),C.ice);keyText('घर पर ही',W/2,640,72,ss(0.95,1.25,v),C.kum);}
  dust(t,C.kum,0.25);}
function sQuestion(t){const u=t-S(19);bg('#04161A','#0B3A40');doorway(W/2,1240,t,1,0.75-0.2*ss(0,3,u));namePlate(W/2+300,880,1,1,t);
  person(W/2,1700-u*40,{h:520-u*30,robe:true,rim:C.teal,face:-1,walk:u*3});
  keyText('नाम के लिए?',W/2,560,110,ss(0.1,0.4,u)*(1-ss(1.6,2.0,u)),C.ice);keyText('नाम ही छोड़ आए',W/2,560,96,ss(1.9,2.3,u),C.kum);dust(t,C.ice,0.3);}
function sMahavira(t){const u=t-S(20);const storm=ss(2.1,2.5,u)*(1-ss(3.7,4.3,u));
  bg(storm>0.1?'#021014':'#06303A',storm>0.1?'#05262C':'#0E4A52');
  // rain + wind
  if(storm>0){X.save();X.strokeStyle=rgba(C.ice,0.35*storm);X.lineWidth=2;const R=rng(55);for(let i=0;i<260;i++){const x=(R()*W*1.4+t*900)%(W*1.4)-200,y=(R()*H+t*1800)%H;X.beginPath();X.moveTo(x,y);X.lineTo(x-40,y+90);X.stroke();}X.restore();
    const fl=(Math.sin(t*23)>0.96)?1:0;if(fl){X.fillStyle=rgba(C.ice,0.25*storm);X.fillRect(0,0,W,H);}}
  const calm=ss(3.8,4.6,u);for(let k=0;k<6;k++){const ang=k/6*Math.PI*2+u*0.2;lightFig(W/2+Math.cos(ang)*380,700+Math.sin(ang)*120,200,ss(3.9,4.5,u)*(1-ss(5.6,6.0,u)),C.teal,t+k);}X.save();X.globalCompositeOperation='lighter';glow(W/2,900,700*calm+10,C.kum,0.35*calm);for(let r=0;r<28;r++){const a=r/28*6.283+u*0.1;X.strokeStyle=rgba(C.kum,0.10*calm);X.lineWidth=14;X.beginPath();X.moveTo(W/2,1050);X.lineTo(W/2+Math.cos(a)*1300,1050+Math.sin(a)*1300);X.stroke();}X.restore();
  const s=1.6+u*0.03;seated(W/2,1500,s,{rim:calm>0.3?C.kum:C.ice,halo:calm});
  lion(W/2,1690,0.8,calm);
  keyText(u<2.2?'नाम पीछे छोड़ा':'अडिग',W/2,560,90,ss(0,0.3,u)*(1-ss(3.7,4.0,u)),C.ice);
  keyText('महावीर',W/2,620,190,ss(5.84,6.1,u),C.kum);
  tag('तब',1-ss(5.6,5.9,u));}
function sAha(t){const u=t-S(21);bg('#04161A','#0B3A40');
  doorway(W/2,1240,t,1,ss(0,2.5,u)*0.9+0.1);
  // threads loosening from open hands and flying up as light
  X.save();X.globalCompositeOperation='lighter';const R=rng(66);for(let i=0;i<60;i++){const ph=cl(u/3+R()*0.3);const x0=W/2+(R()-0.5)*200,y0=1500;const x=x0+(R()-0.5)*600*ph,y=y0-ph*1100;X.strokeStyle=rgba(i%2?C.kum:C.ice,0.7*(1-ph*0.6));X.lineWidth=2.5;X.beginPath();X.moveTo(x,y);X.quadraticCurveTo(x+30*Math.sin(t*3+i),y+40,x,y+80);X.stroke();}X.restore();
  X.save();X.fillStyle=C.sil;X.shadowColor=C.kum;X.shadowBlur=30;for(const s of [-1,1]){X.beginPath();X.ellipse(W/2+s*90,1560,90,40,s*0.3,0,7);X.fill();}X.restore();
  keyText('जो छोड़ना सीख ले...',W/2,520,80,ss(0.1,0.5,u),C.ice);keyText('उसे कोई चीज़ बाँध नहीं पाती',W/2,640,64,ss(1.4,1.8,u),C.kum);
  X.save();X.font='bold 40px Hind';X.fillStyle=rgba(C.kum,ss(0.1,0.5,u));X.textAlign='center';X.fillText('Aha!',W/2,420);X.restore();}
// ---------- master
const CUTS=[[0,sHook],[S(3)-0.15,sYears],[S(4)-0.1,sPalace],[S(5)-0.1,sGods],[S(7)-0.1,sGive],[S(8)-0.1,sProcession],[S(9)-0.1,sTree],[S(10)-0.1,sIndra],[S(11)-0.1,sLoch],[S(12)-0.1,sVow],[S(14)-0.1,sVows],[S(15)-0.1,t=>sSplit(t,15)],[S(16)-0.1,t=>sSplit(t,16)],[S(17)-0.1,t=>sSplit(t,17)],[S(18)-0.1,sName],[S(19)-0.1,sQuestion],[S(20)-0.1,sMahavira],[S(21)-0.1,sAha]];
window.__frame=function(t){X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;X.globalCompositeOperation='source-over';X.shadowBlur=0;
  let k=0;for(let i=0;i<CUTS.length;i++)if(t>=CUTS[i][0])k=i;
  // v3 camera: slow push-in + drift per scene (alternating direction), so no shot sits still
  const st=CUTS[k][0],en=k+1<CUTS.length?CUTS[k+1][0]:TL.total,pu=cl((t-st)/Math.max(1,en-st));
  const zc=1+0.07*ss(0,1,pu)+0.02*Math.sin(t*0.7),dx=(k%2?1:-1)*30*(pu-0.5),dy=-20*(pu-0.5);
  X.save();X.translate(W/2+dx,H*0.55+dy);X.scale(zc,zc);X.translate(-W/2,-H*0.55);
  CUTS[k][1](t,0);
  X.restore();
  // flash-dissolve into each new scene
  const since=t-CUTS[k][0];if(k>0&&since<0.25){X.fillStyle=rgba(C.night,1-since/0.25);X.fillRect(0,0,W,H);}
  border(t,1);
  // end fade for loop
  const endA=ss(TL.total-1.0,TL.total,t);if(endA>0){X.fillStyle=rgba('#04161A',endA*0.6);X.fillRect(0,0,W,H);}
};
window.__ready=true;
})();
