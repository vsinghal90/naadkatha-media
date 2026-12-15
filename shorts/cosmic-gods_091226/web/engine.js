// Gods in the sky: fully code-drawn Short (Naad Katha), 1080x1920. window.__frame(t) draws time t (s).
(function(){
const W=1080,H=1920;
const cv=document.getElementById('c'); const X=cv.getContext('2d');
const TL=window.TIMELINE; const L=TL.lines; const ln=n=>L[n-1];
const DHAK=[];
// ---------- helpers
function rng(s){return function(){s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const ss=(a,b,t)=>{t=cl((t-a)/(b-a));return t*t*(3-2*t);};
const lerp=(a,b,t)=>a+(b-a)*t;
const eo=t=>1-Math.pow(1-cl(t),3);
function glow(x,y,r,col,a){const g=X.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col.replace('A',a));g.addColorStop(1,col.replace('A',0));X.fillStyle=g;X.beginPath();X.arc(x,y,r,0,7);X.fill();}
// ---------- star field
const R0=rng(7); const STARS=[]; for(let i=0;i<1600;i++){STARS.push({x:R0()*1.6-0.3,y:R0()*1.6-0.3,z:0.2+R0()*0.8,s:R0(),c:R0()});}
// v10: true 3D star volume with a slow camera dolly, so near stars slide past far ones (depth parallax)
const RZ=rng(17); const S3=[]; for(let i=0;i<1300;i++){S3.push({x:(RZ()-0.5)*2.4,y:(RZ()-0.5)*4.2,z:RZ()*4,s:RZ(),c:RZ()});}
function starfield(t,cx,cy,zoom,rot,alpha){
  X.save(); X.globalCompositeOperation='lighter'; const cz=t*0.045, f=520*zoom;
  for(const s of S3){
    let z=((s.z-cz)%4+4)%4+0.25; const cr=Math.cos(rot),sr=Math.sin(rot); const x=s.x*cr-s.y*sr, y=s.x*sr+s.y*cr;
    const px=W/2+x*f/z, py=H/2+y*f/z; if(px<-10||px>W+10||py<-10||py>H+10)continue;
    const near=Math.min(1,1.2/z); const tw=0.6+0.4*Math.sin(t*(1+s.s*3)+s.s*40);
    const fade=Math.min(1,(4.25-z)*2); const a=alpha*tw*fade*(0.08+0.92*near*near);
    X.fillStyle=s.c<0.12?`rgba(255,180,150,${a})`:s.c<0.4?`rgba(170,235,240,${a})`:`rgba(240,252,255,${a})`;
    const r=0.7+3.2*near*near; if(near>0.8){X.beginPath();X.arc(px,py,r*0.7,0,7);X.fill();}else X.fillRect(px-r/2,py-r/2,r,r);
  }
  X.restore();
}
function bg(top,bot){const g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,top);g.addColorStop(1,bot);X.fillStyle=g;X.fillRect(0,0,W,H);}
// ---------- crab nebula (filaments + synchrotron glow) around pulsar
const R1=rng(11); const FIL=[]; for(let i=0;i<260;i++){let a=R1()*6.283,r=60+R1()*330,pts=[];let x=Math.cos(a)*r*1.25,y=Math.sin(a)*r;for(let k=0;k<14;k++){pts.push([x,y]);a+= (R1()-0.5)*0.5;x+=Math.cos(a)*14;y+=Math.sin(a)*14;}FIL.push({pts,c:R1(),w:1+R1()*2.5});}
function crab(cx,cy,sc,a,t){
  X.save();X.globalCompositeOperation='lighter';for(let k=0;k<5;k++){const ox=Math.sin(t*0.2+k*1.7)*120*(k+1)/3,oy=Math.cos(t*0.17+k)*90;glow(cx+ox-200+k*100,cy+oy-150+k*70,380*sc+100,k%2?'rgba(18,173,198,A)':'rgba(200,70,40,A)',0.10*a);}X.restore();
  if(window.R3&&!window.NO3D){const c=window.R3.crab(t);X.save();X.globalCompositeOperation='lighter';X.globalAlpha=Math.min(1,a);glow(cx,cy,420*sc,'rgba(21,171,198,A)',0.3*a);X.drawImage(c,cx-540*sc,cy-540*sc,1080*sc,1080*sc);X.globalAlpha=1;X.restore();return;}
  X.save();X.translate(cx,cy);X.scale(sc,sc);X.globalCompositeOperation='lighter';
  glow(0,0,420,'rgba(21,200,225,A)',0.35*a); glow(0,0,200,'rgba(45,222,225,A)',0.25*a);
  for(const f of FIL){X.strokeStyle=f.c<0.6?`rgba(255,${90+f.c*120|0},60,${0.35*a})`:`rgba(255,172,148,${0.25*a})`;X.lineWidth=f.w;X.beginPath();f.pts.forEach((p,i)=>{const w=1+0.012*Math.sin(t*0.3+i);i?X.lineTo(p[0]*w,p[1]*w):X.moveTo(p[0]*w,p[1]*w);});X.stroke();}
  X.restore();
}
function pulsar(cx,cy,sc,a,t,beat){
  // spins 30 times a second; on screen shown at 1/12 speed so the beams are visible, flashes keep the 30/s feel
  const ang=t*2*Math.PI*30/12;
  X.save();X.translate(cx,cy);X.globalCompositeOperation='lighter';
  for(const d of [0,Math.PI]){X.save();X.rotate(ang+d+0.4);const g=X.createLinearGradient(0,0,0,-1400*sc);g.addColorStop(0,`rgba(150,245,230,${0.75*a})`);g.addColorStop(1,'rgba(150,245,230,0)');X.fillStyle=g;X.beginPath();X.moveTo(-6*sc,0);X.lineTo(-70*sc,-1400*sc);X.lineTo(70*sc,-1400*sc);X.lineTo(6*sc,0);X.fill();X.restore();}
  const fl=0.5+0.5*Math.cos(ang*2);
  glow(0,0,90*sc*(1+beat*1.6),'rgba(165,245,230,A)',a*(0.6+0.4*fl));
  glow(0,0,26*sc,'rgba(255,255,255,A)',a);
  X.restore();
}
// ---------- hourglass nebula: particle lobes
const R2=rng(21); const HG=[]; for(let i=0;i<5200;i++){const top=R2()<0.5?-1:1;const v=R2();const y=Math.pow(v,0.8)*1.0;const w=0.06+0.42*Math.pow(Math.sin(Math.PI*cl(y/1.0)),0.7);const edge=R2()<0.7;const s=edge?(R2()<0.5?-1:1)*(w+(R2()-0.5)*0.03):(R2()*2-1)*w;HG.push({x:s,y:top*y,edge,c:R2()});}
function hourglass(cx,cy,sc,a,t){
  X.save();X.translate(cx,cy);X.globalCompositeOperation='lighter';
  glow(0,0,90*sc/300,'rgba(235,252,255,A)',a*0.9);
  for(const p of HG){const k=1+0.01*Math.sin(t+p.c*9);const x=p.x*sc*k,y=p.y*sc*1.15*k;const ry=Math.abs(p.y);
    let col=p.edge?(ry>0.55?`rgba(255,${70+p.c*60|0},120,`:`rgba(255,150,120,`):`rgba(30,${160+p.c*50|0},200,`;
    X.fillStyle=col+(a*(p.edge?0.55:0.16))+')';const r=p.edge?2.2:1.6;X.fillRect(x-r/2,y-r/2,r,r);}
  // inner eye
  X.strokeStyle=`rgba(42,222,207,${0.5*a})`;X.lineWidth=3;X.beginPath();X.ellipse(0,0,0.13*sc,0.07*sc,0.5,0,7);X.stroke();
  X.restore();
}
// ---------- damru outline (vertical hourglass drum with heads and cord)
function damru(cx,cy,s,a,col,draw=1,lw=6){
  X.save();X.translate(cx,cy);X.globalCompositeOperation='lighter';X.strokeStyle=col.replace('A',a);X.lineWidth=lw;X.lineJoin='round';X.shadowColor=col.replace('A',1);X.shadowBlur=30;
  const pts=[[-0.5,-1],[-0.08,0],[-0.5,1],[0.5,1],[0.08,0],[0.5,-1],[-0.5,-1]];
  const n=pts.length-1,u=draw*n;X.beginPath();X.moveTo(pts[0][0]*s,pts[0][1]*s*1.15);
  for(let i=1;i<=n;i++){if(i-1>u)break;const f=cl(u-(i-1));const p0=pts[i-1],p1=pts[i];X.lineTo(lerp(p0[0],p1[0],f)*s,lerp(p0[1],p1[1],f)*s*1.15);}X.stroke();
  if(draw>0.85){const q=ss(0.85,1,draw);X.globalAlpha=q;X.beginPath();X.ellipse(0,-1.15*s,0.5*s,0.09*s,0,0,7);X.stroke();X.beginPath();X.ellipse(0,1.15*s,0.5*s,0.09*s,0,0,7);X.stroke();
    // cord + beads
    X.beginPath();X.moveTo(0.06*s,0);X.quadraticCurveTo(0.45*s,0.15*s,0.62*s,0.42*s);X.stroke();glow(0.62*s,0.42*s,0.07*s,col,a*q);X.beginPath();X.moveTo(-0.06*s,0);X.quadraticCurveTo(-0.45*s,-0.15*s,-0.62*s,-0.42*s);X.stroke();glow(-0.62*s,-0.42*s,0.07*s,col,a*q);}
  X.restore();
}
// ---------- serpent (Sheshnaag): a coiled tube of starlight rising into a fan of seven hoods
function spath(u){ if(u<0.72){const v=u/0.72;const th=v*3.6*Math.PI;const r=340-170*v;return [Math.cos(th)*r*1.15,180+Math.sin(th)*r*0.42];}
  const v=(u-0.72)/0.28;const p0=spath(0.7199);return [lerp(p0[0],0,eo(v))+Math.sin(v*3)*60*(1-v),lerp(p0[1],-300,v)];}
const R3=rng(33); const SPK=[]; for(let i=0;i<2600;i++)SPK.push({u:R3(),o:(R3()-0.5),c:R3()});
function hoodPos(k){const n=7,ang=-Math.PI/2+(k-(n-1)/2)*0.3;const r=k===3?0:1;return [Math.cos(ang)*230*r+(k-3)*0*(1-r),-330+Math.sin(ang)*230*r+230*r*1+(k===3?-60:0)];}
function hood(x,y,w,h,rot,a){w*=0.78;X.save();X.translate(x,y);X.rotate(rot);const g=X.createRadialGradient(0,-h*0.2,5,0,0,h);g.addColorStop(0,`rgba(27,173,189,${0.5*a})`);g.addColorStop(1,`rgba(6,73,81,${0.25*a})`);X.fillStyle=g;
  X.beginPath();X.moveTo(0,h*0.5);X.bezierCurveTo(-w*0.75,h*0.2,-w*0.6,-h*0.55,0,-h*0.5);X.bezierCurveTo(w*0.6,-h*0.55,w*0.75,h*0.2,0,h*0.5);X.fill();
  X.strokeStyle=`rgba(255,128,90,${0.75*a})`;X.lineWidth=3;X.stroke();
  X.strokeStyle=`rgba(255,128,90,${0.35*a})`;X.lineWidth=2;X.beginPath();X.moveTo(0,h*0.35);X.quadraticCurveTo(-w*0.25,0,0,-h*0.3);X.quadraticCurveTo(w*0.25,0,0,h*0.35);X.stroke();
  for(let r=-4;r<=3;r++)for(let c=-3;c<=3;c++){const px=c*w*0.12+(r%2)*w*0.06,py=r*h*0.1;if(Math.abs(px)<w*0.5*(1-Math.abs(py)/h)){X.fillStyle=`rgba(142,238,230,${0.35*a})`;X.fillRect(px-1.5,py-1.5,3,3);}}
  X.fillStyle=`rgba(255,210,192,${a})`;X.beginPath();X.arc(-w*0.16,-h*0.36,4.5,0,7);X.arc(w*0.16,-h*0.36,4.5,0,7);X.fill();
  X.strokeStyle=`rgba(255,112,80,${0.8*a})`;X.lineWidth=2.5;X.beginPath();X.moveTo(0,-h*0.5);X.lineTo(0,-h*0.6);X.moveTo(0,-h*0.6);X.lineTo(-6,-h*0.66);X.moveTo(0,-h*0.6);X.lineTo(6,-h*0.66);X.stroke();X.restore();}
function serpent(cx,cy,sc,a,t,vis,hoodA){
  if(window.R3&&!window.NO3D){const A=a*vis;if(A<=0.002)return;const c=window.R3.serpent(t,a<1?a:1,hoodA);X.save();X.translate(cx,cy);X.scale(sc,sc);X.globalAlpha=Math.min(1,A);X.drawImage(c,-540,-960);X.globalAlpha=1;X.globalCompositeOperation='lighter';glow(0,180,240,'rgba(255,106,61,A)',0.22*A);X.restore();return;}
  X.save();X.translate(cx,cy);X.scale(sc,sc);X.globalCompositeOperation='lighter';
  const A=a*vis;
  for(let i=0;i<=700;i++){const u=i/700;const [x,y]=spath(u);const w=64*(1-0.35*u);const back=(u<0.72&&Math.sin(u/0.72*3.6*Math.PI)<0)?0.55:1;
    X.fillStyle=`rgba(18,148,171,${0.05*A*back})`;X.beginPath();X.arc(x,y,w,0,7);X.fill();}
  for(const p of SPK){const [x,y]=spath(p.u);const w=64*(1-0.35*p.u);const tw=0.5+0.5*Math.sin(t*2.2+p.c*40);X.fillStyle=p.c<0.18?`rgba(255,142,104,${0.8*A*tw})`:`rgba(51,222,225,${0.6*A*tw})`;X.fillRect(x+p.o*w*1.6,y+p.o*w*0.6*Math.sin(p.c*9),2.6,2.6);}
  const ha=A*hoodA;
  for(const k of [0,6,1,5,2,4]){const ang=(k-3)*0.32;const x=Math.sin(ang)*240,y=-330-Math.cos(ang)*170+120;hood(x,y,150,220,ang,ha*0.85);}
  hood(0,-420,190,270,0,ha);
  glow(0,180,240,'rgba(255,106,61,A)',0.3*A); // where Vishnu rests: gold light, no figure
  X.restore();
}
// ---------- galaxy with outer stars that escape until the unseen halo appears
const R4=rng(44); const GAL=[]; for(let i=0;i<7000;i++){const arm=i%2;const r=Math.pow(R4(),0.7)*430;const th=arm*Math.PI+Math.log(1+r/40)*2.2+(R4()-0.5)*0.7;GAL.push({r,th,c:R4()});}
function galaxy(cx,cy,sc,a,t,escape,halo){
  if(window.R3&&!window.NO3D){if(a<=0.002)return;const c=window.R3.galaxy(t,escape,halo);X.save();X.globalCompositeOperation='lighter';X.globalAlpha=Math.min(1,a);glow(cx,cy,170*sc,'rgba(255,186,160,A)',0.6*a);X.drawImage(c,cx-540*sc,cy-960*sc,1080*sc,1920*sc);glow(cx,cy,80*sc,'rgba(230,250,255,A)',0.8*a);X.globalAlpha=1;X.restore();return;}
  X.save();X.translate(cx,cy);X.globalCompositeOperation='lighter';
  if(halo>0){for(let k=0;k<3;k++){const g=X.createRadialGradient(0,0,100*sc,0,0,(560+k*60)*sc);g.addColorStop(0,`rgba(18,158,180,0)`);g.addColorStop(0.6,`rgba(24,163,198,${0.12*halo*a})`);g.addColorStop(1,'rgba(18,138,180,0)');X.fillStyle=g;X.beginPath();X.arc(0,0,(560+k*60)*sc,0,7);X.fill();}
    // the halo as a faint coiled serpent: callback to Sheshnaag
    X.strokeStyle=`rgba(42,210,225,${0.22*halo*a})`;X.lineWidth=18*sc;X.beginPath();for(let i=0;i<=200;i++){const th=i/200*4*Math.PI+t*0.1;const r=(470+30*Math.sin(th*3))*sc;const x=Math.cos(th)*r,y=Math.sin(th)*r*0.62;i?X.lineTo(x,y):X.moveTo(x,y);}X.stroke();}
  glow(0,0,170*sc,'rgba(255,186,160,A)',0.7*a);
  for(const p of GAL){const w=0.35*(1-0.3*p.r/430);const th=p.th+t*w;const out=1+escape*Math.pow(p.r/430,1.6)*3.2;const r=p.r*out*sc;const x=Math.cos(th)*r,y=Math.sin(th)*r*0.62;
    X.fillStyle=p.c<0.25?`rgba(255,158,128,${0.7*a})`:p.c>0.97?`rgba(255,112,80,${0.9*a})`:`rgba(51,222,225,${0.6*a})`;const sz=p.c>0.97?4:p.r<80?2.4:1.8;X.fillRect(x,y,sz,sz);}
  glow(0,0,90*sc,'rgba(230,250,255,A)',0.8*a);
  X.restore();
}
// ---------- Shishumara: dolphin-like coiled star figure around the pole star
// outline points (unit coords, y down). Head at the bottom (downward), body coils up, tail tip = pole star.
const SHI=[[0.05,0.95],[-0.18,0.82],[-0.35,0.6],[-0.42,0.32],[-0.38,0.05],[-0.22,-0.2],[0.02,-0.36],[0.26,-0.38],[0.42,-0.24],[0.44,-0.02],[0.32,0.14],[0.14,0.16],[0.04,0.04],[0.06,-0.1],[0.16,-0.14]];
const SHI2=[[0.05,0.95],[0.2,0.78],[0.1,0.6],[-0.12,0.5],[-0.2,0.3],[-0.15,0.08],[0.0,-0.1]];
const DIPPER=[[-0.34,0.18],[-0.27,0.24],[-0.2,0.27],[-0.12,0.28],[-0.1,0.38],[-0.02,0.42],[-0.04,0.32]];
const R5=rng(55); const MW=[]; for(let i=0;i<1400;i++){const u=R5();const p=[lerp(-0.4,-0.05,u)+ (R5()-0.5)*0.12,lerp(0.62,0.02,u)+(R5()-0.5)*0.12];MW.push({p,c:R5()});}
function shishu(cx,cy,s,a,t,draw,parts){
  X.save();X.translate(cx,cy);X.globalCompositeOperation='lighter';
  const P=q=>[q[0]*s,q[1]*s];
  // milky way band on belly
  if(parts.mw>0){for(const m of MW){const [x,y]=P(m.p);X.fillStyle=`rgba(150,242,230,${0.35*parts.mw*a})`;X.fillRect(x,y,2,2);}glow(...P([-0.22,0.32]),0.3*s,'rgba(51,222,225,A)',0.18*parts.mw*a);}
  const line=(arr,d,col,lw)=>{const n=arr.length-1,u=d*n;X.strokeStyle=col;X.lineWidth=lw;X.shadowColor=col;X.shadowBlur=20;X.beginPath();X.moveTo(...P(arr[0]));for(let i=1;i<=n;i++){if(i-1>u)break;const f=cl(u-(i-1));X.lineTo(...P([lerp(arr[i-1][0],arr[i][0],f),lerp(arr[i-1][1],arr[i][1],f)]));}X.stroke();X.shadowBlur=0;};
  line(SHI,draw,`rgba(255,122,82,${0.95*a})`,6.5);line(SHI2,cl(draw*1.2-0.2),`rgba(255,122,82,${0.75*a})`,4.5);
  for(const q of SHI.concat(SHI2)){const [x,y]=P(q);glow(x,y,10,'rgba(255,255,255,A)',a*cl(draw*2));}
  // eye
  glow(...P([-0.08,0.86]),14,'rgba(255,214,198,A)',a*cl(draw*2-1));
  if(parts.sap>0){DIPPER.forEach((q,i)=>{const [x,y]=P(q);glow(x,y,16,'rgba(255,214,198,A)',a*parts.sap);});X.strokeStyle=`rgba(255,214,198,${0.5*parts.sap*a})`;X.lineWidth=2;X.beginPath();DIPPER.forEach((q,i)=>{const [x,y]=P(q);i?X.lineTo(x,y):X.moveTo(x,y)});X.stroke();}
  const tip=P(SHI[SHI.length-1]);
  glow(tip[0],tip[1],40+parts.dh*60,'rgba(230,250,255,A)',a*(0.5+0.5*parts.dh));glow(tip[0],tip[1],12,'rgba(255,255,255,A)',a);
  X.restore();
}
// star trails around the pole star
function trails(cx,cy,a,t,len){X.save();X.globalCompositeOperation='lighter';const r=rng(66);for(let i=0;i<420;i++){const rr=30+Math.pow(r(),0.6)*1300,th0=r()*6.283;const c=r();X.strokeStyle=c<0.2?`rgba(255,152,118,${0.45*a})`:`rgba(142,242,230,${0.4*a})`;X.lineWidth=1.2+r()*1.4;X.beginPath();X.arc(cx,cy,rr,th0+t*0.12,th0+t*0.12+len*(0.2+r()*0.5));X.stroke();}glow(cx,cy,30,'rgba(235,252,255,A)',a);X.restore();}
// a person on a hill (silhouette)
function person(a){X.save();const hg=X.createLinearGradient(0,1500,0,1720);hg.addColorStop(0,'rgba(12,98,99,0)');hg.addColorStop(1,`rgba(21,138,144,${0.6*a})`);X.fillStyle=hg;X.fillRect(0,1500,1080,220);X.fillStyle=`rgba(5,6,14,${a})`;X.beginPath();X.moveTo(0,1700);X.quadraticCurveTo(540,1560,1080,1680);X.lineTo(1080,1920);X.lineTo(0,1920);X.fill();
  X.translate(560,1560);X.scale(1.5,1.5);X.strokeStyle=`rgba(140,235,240,${0.85*a})`;X.lineWidth=2.2;X.shadowColor=`rgba(46,200,208,${a})`;X.shadowBlur=14;X.beginPath();X.arc(0,-118,22,0,7);X.fill();X.stroke();X.beginPath();X.moveTo(-26,-95);X.lineTo(26,-95);X.lineTo(22,-20);X.lineTo(14,30);X.lineTo(-14,30);X.lineTo(-22,-20);X.closePath();X.fill();X.stroke();X.shadowBlur=0;X.restore();}
// ---------- captions
const CAP={1:['पूरे आसमान में भी?',0],2:['ऋग्वेद... विराट पुरुष',1],4:['विराट रूप की आँख',1],5:['शेषनाग',1],6:['सरसों के दाने जैसी धरती',0],7:['अनदेखी चीज़ थामे है',1],8:['आसमान की गंगा',1],9:['विष्णु पद से... आसमान में',0],10:['आकाशगंगा',1],11:['शिशुमार',1],12:['भगवान विष्णु का रूप',1],13:['पूरा आसमान ही उनका रूप',1],14:['ऋषियों की नज़र से',0]};
function caption(t){
  for(const l of L){const c=CAP[l.n];if(!c)continue;if(t<l.start-0.05||t>l.end+0.25)continue;
    const a=ss(l.start-0.05,l.start+0.2,t)*(1-ss(l.end+0.05,l.end+0.25,t));const pop=1+0.08*(1-ss(l.start,l.start+0.25,t));
    X.save();X.translate(W/2,1330);X.scale(pop,pop);X.font='bold 86px Hind';X.textAlign='center';X.textBaseline='middle';
    const tw=X.measureText(c[0]).width;X.fillStyle=`rgba(0,0,10,${0.42*a})`;X.filter='blur(18px)';X.fillRect(-tw/2-40,-60,tw+80,120);X.filter='none';
    X.lineWidth=7;X.strokeStyle=`rgba(0,0,0,${0.85*a})`;X.strokeText(c[0],0,0);X.fillStyle=c[1]?`rgba(255,106,61,${a})`:`rgba(255,255,255,${a})`;X.fillText(c[0],0,0);X.restore();}
}
// v12: source tags (owner 14 Dec: "this video needs references")
const SRC={2:'ऋग्वेद 10.90.13-14 · पुरुष सूक्त',5:'भागवत पुराण 5.25',6:'भागवत पुराण 5.25.2',7:'स्रोत: NASA · डार्क मैटर',9:'भागवत पुराण 5.17.1-3',11:'भागवत पुराण 5.23',12:'भागवत 5.23.4-8 · विष्णु पुराण 2.9'};
function srcTag(t){for(const l of L){const c=SRC[l.n];if(!c)continue;if(t<l.start-0.05||t>l.end+0.3)continue;const a=ss(l.start,l.start+0.3,t)*(1-ss(l.end+0.05,l.end+0.3,t));
  X.save();X.font='bold 38px Hind';X.textAlign='center';X.textBaseline='middle';const w=X.measureText(c).width;
  X.fillStyle=`rgba(2,16,20,${0.62*a})`;X.beginPath();X.roundRect(W/2-w/2-28,232,w+56,62,31);X.fill();X.strokeStyle=`rgba(46,200,208,${0.7*a})`;X.lineWidth=2;X.stroke();
  X.fillStyle=`rgba(230,250,255,${0.95*a})`;X.fillText(c,W/2,264);X.restore();}}
function label(txt,x,y,a,size=44,col='rgba(255,255,255,A)'){if(a<=0)return;X.save();X.font=`bold ${size}px Hind`;X.textAlign='center';X.lineWidth=5;X.strokeStyle=`rgba(0,0,0,${0.8*a})`;X.shadowColor=`rgba(0,0,0,${0.9*a})`;X.shadowBlur=18;X.strokeText(txt,x,y);X.shadowBlur=0;X.fillStyle=col.replace('A',a);X.fillText(txt,x,y);X.restore();}
function beatAt(t,list,dec=0.35){let b=0;for(const d of list){const u=t-d;if(u>=0&&u<dec)b=Math.max(b,1-u/dec);}return b;}
const R9=rng(99);const DUST=[];for(let i=0;i<70;i++)DUST.push({x:R9()*1.4-0.2,y:R9()*1.4-0.2,r:6+R9()*22,s:0.3+R9(),c:R9()});
function neardust(t,a){X.save();X.globalCompositeOperation='lighter';for(const d of DUST){const x=((d.x*W+t*40*d.s+Math.sin(t*0.45)*60*d.s)%(W*1.4)+W*1.4)%(W*1.4)-W*0.2,y=d.y*H+Math.cos(t*0.33)*50*d.s;glow(x,y,d.r*2.2,d.c<0.5?'rgba(45,222,225,A)':'rgba(255,158,124,A)',0.10*a);}X.restore();}
// ---------- main

// ---------- Virat Purusha: a constellation figure with four arms (Rigveda 10.90.13-14)
const PJ={H:[0,-0.40],Nk:[0,-0.33],LS:[-0.12,-0.30],RS:[0.12,-0.30],LE1:[-0.25,-0.37],LH1:[-0.30,-0.50],RE1:[0.25,-0.37],RH1:[0.30,-0.50],
 LE2:[-0.24,-0.20],LH2:[-0.33,-0.08],RE2:[0.24,-0.20],RH2:[0.33,-0.08],C:[0,-0.22],V:[0,-0.07],LP:[-0.09,0.02],RP:[0.09,0.02],LK:[-0.11,0.22],RK:[0.11,0.22],LF:[-0.13,0.44],RF:[0.13,0.44]};
const PE=[['Nk','LS'],['Nk','RS'],['LS','LE1'],['LE1','LH1'],['RS','RE1'],['RE1','RH1'],['LS','LE2'],['LE2','LH2'],['RS','RE2'],['RE2','RH2'],['Nk','C'],['C','V'],['V','LP'],['V','RP'],['LP','LK'],['LK','LF'],['RP','RK'],['RK','RF'],['LS','C'],['RS','C']];
const RPD=rng(123);const PD=[];{const TH={C:0.075,V:0.07,LP:0.045,RP:0.045,LK:0.035,RK:0.035,LE1:0.028,RE1:0.028,LE2:0.028,RE2:0.028};
 PE.forEach(e=>{const w=Math.max(TH[e[0]]||0.03,TH[e[1]]||0.03);const n=Math.round(420*w/0.05);for(let i=0;i<n;i++){const u=RPD();const g=(RPD()+RPD()+RPD()-1.5)/1.5;const a=PJ[e[0]],b=PJ[e[1]];const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy);PD.push({x:a[0]+dx*u-dy/L*g*w,y:a[1]+dy*u+dx/L*g*w,s:RPD(),c:RPD()});}});
 for(let i=0;i<500;i++){const r=Math.sqrt(RPD())*0.06,th=RPD()*6.283;PD.push({x:Math.cos(th)*r,y:-0.40+Math.sin(th)*r,s:RPD(),c:RPD()});}
 for(let i=0;i<900;i++){const g=(RPD()+RPD()-1);PD.push({x:g*0.13,y:-0.30+RPD()*0.30,s:RPD(),c:RPD()});}}
function purushaFig(cx,cy,h,a,t,hl,draw=1){if(a<=0)return;const P=k=>[cx+PJ[k][0]*h,cy+PJ[k][1]*h];
  X.save();X.globalCompositeOperation='lighter';X.lineCap='round';
  // star-dust body: the figure is made of the sky itself
  {const da=a*cl(draw*1.3-0.2);if(da>0){glow(cx,cy-0.15*h,h*0.42,'rgba(20,120,140,A)',0.22*da);const r=Math.max(1.6,h*0.0022);for(const d of PD){const tw=0.55+0.45*Math.sin(t*(1.5+d.s*3)+d.s*50);X.fillStyle=d.c<0.07?`rgba(255,150,120,${0.8*da*tw})`:d.c<0.6?`rgba(90,205,215,${0.45*da*tw})`:`rgba(230,250,255,${0.6*da*tw})`;X.fillRect(cx+d.x*h,cy+d.y*h,r,r);}}}
  PE.forEach((e,i)=>{const d=cl(draw*PE.length-i);if(d<=0)return;const [x1,y1]=P(e[0]),[x2,y2]=P(e[1]);X.strokeStyle=`rgba(120,225,232,${0.55*a})`;X.lineWidth=Math.max(2,h*0.004);X.beginPath();X.moveTo(x1,y1);X.lineTo(x1+(x2-x1)*d,y1+(y2-y1)*d);X.stroke();});
  for(const k in PJ){const [x,y]=P(k);const tw=0.7+0.3*Math.sin(t*3+x*0.05);glow(x,y,h*0.03,'rgba(200,245,250,A)',0.5*a*tw);X.fillStyle=`rgba(240,252,255,${a})`;X.beginPath();X.arc(x,y,Math.max(2.5,h*0.005),0,7);X.fill();}
  // head ring
  {const [x,y]=P('H');X.strokeStyle=`rgba(120,225,232,${0.55*a})`;X.lineWidth=Math.max(2,h*0.004);X.beginPath();X.arc(x,y,h*0.055,0,7);X.stroke();}
  // little symbols in the four hands: conch, disc, mace, lotus as star-dots in kumkum
  for(const k of ['LH1','RH1','LH2','RH2']){const [x,y]=P(k);glow(x,y,h*0.035,'rgba(255,122,82,A)',0.55*a);}
  if(hl){const [hx,hy]=P('H');
    if(hl.moon>0){const m=hl.moon*a;const mx=hx,my=hy-h*0.11;glow(mx,my,h*0.07,'rgba(220,245,255,A)',0.6*m);X.fillStyle=`rgba(235,250,255,${m})`;const R=h*0.03;X.beginPath();X.arc(mx,my,R,0.35*Math.PI,1.65*Math.PI,false);X.bezierCurveTo(mx-R*0.2,my-R*0.6,mx-R*0.2,my+R*0.6,mx+R*Math.cos(0.35*Math.PI),my+R*Math.sin(0.35*Math.PI));X.fill();}
    if(hl.sun>0){const sN=hl.sun*a;const R=h*0.05*(1+hl.big*1.0);glow(hx,hy,R*3.2,'rgba(255,150,110,A)',0.36*sN);glow(hx,hy,R*1.5,'rgba(255,200,170,A)',0.5*sN);X.fillStyle=`rgba(255,228,205,${0.92*sN})`;X.beginPath();X.arc(hx,hy,R*0.7,0,7);X.fill();
      X.strokeStyle=`rgba(255,122,82,${0.6*sN})`;X.lineWidth=3;for(let i=0;i<16;i++){const th=i/16*6.283+t*0.2;X.beginPath();X.moveTo(hx+Math.cos(th)*R*1.1,hy+Math.sin(th)*R*1.1);X.lineTo(hx+Math.cos(th)*R*(1.9+0.2*Math.sin(t*4+i)),hy+Math.sin(th)*R*(1.9+0.2*Math.sin(t*4+i)));X.stroke();}}
    if(hl.sky>0){const [vx,vy]=P('V');const k=hl.sky*a;for(let r=1;r<=3;r++){X.strokeStyle=`rgba(46,200,208,${0.5*k/r})`;X.lineWidth=4;X.beginPath();X.ellipse(vx,vy,h*0.06*r*(1+0.1*Math.sin(t*2)),h*0.035*r,0,0,7);X.stroke();}glow(vx,vy,h*0.12,'rgba(46,200,208,A)',0.35*k);}
    if(hl.earth>0){const ex=cx,ey=cy+h*0.47;const k=hl.earth*a;glow(ex,ey,h*0.05,'rgba(90,190,230,A)',0.5*k);const g=X.createRadialGradient(ex-h*0.008,ey-h*0.008,1,ex,ey,h*0.02);g.addColorStop(0,`rgba(140,220,255,${k})`);g.addColorStop(1,`rgba(20,90,130,${k})`);X.fillStyle=g;X.beginPath();X.arc(ex,ey,h*0.02,0,7);X.fill();}
  }
  X.restore();}
function purushaScene(t,N,A){
  const grow=ss(2.6,4.5,t), h=lerp(560,1400,grow), cy=lerp(900,1010,grow);
  const hl={moon:ss(10.22,10.7,t),sun:ss(11.78,12.2,t),sky:ss(13.1,13.6,t),earth:ss(14.68,15.1,t),big:ss(N(4),N(4)+3.5,t)};
  purushaFig(W/2,cy,h,A*(0.6+0.4*ss(0,0.6,t)),t,hl,0.25+0.75*ss(0,1.6,t));
  const L=(txt,dx,dy,a0,col)=>label(txt,W/2+dx,cy+dy*h,a0*A*(1-ss(N(4)-0.4,N(4),t)),46,col);
  L('चाँद = मन',250,-0.51,ss(10.3,10.8,t)*(1-0.55*ss(11.85,12.3,t)),'rgba(230,250,255,A)');
  L('सूरज = आँखें',-250,-0.40,ss(11.85,12.3,t)*(1-0.55*ss(13.15,13.6,t)),'rgba(255,186,160,A)');
  L('आकाश = नाभि',260,-0.06,ss(13.15,13.6,t)*(1-0.55*ss(14.75,15.2,t)),'rgba(120,225,232,A)');
  L('धरती = पैर',-250,0.47,ss(14.75,15.2,t),'rgba(150,215,255,A)');
  label('विराट पुरुष = भगवान का ब्रह्मांड जितना रूप',W/2,1560,A*ss(N(2)+1.8,N(2)+2.4,t)*(1-ss(N(3)-0.3,N(3)+0.2,t)),48,'rgba(255,214,198,A)');
  // line 4: the sun-eye rises and floods the frame with dawn light
  const dawn=ss(N(4),N(4)+3.2,t)*(1-ss(N(5)-0.4,N(5)+0.3,t));if(dawn>0){X.save();const g=X.createLinearGradient(0,H,0,H*0.3);g.addColorStop(0,`rgba(255,122,82,${0.32*dawn})`);g.addColorStop(1,'rgba(255,122,82,0)');X.fillStyle=g;X.fillRect(0,0,W,H);X.restore();}
}
// ---------- the Ganga of the sky (Bhagavata 5.17): from Vishnu's foot past Dhruva and the Saptarshi into the Milky Way
const GP=[[290,275],[520,300],[800,520],[720,760],[440,900],[360,1150],[560,1460],[840,1820]];
function gpath(u){const n=GP.length-1;const f=cl(u)*n;const i=Math.min(n-1,Math.floor(f)),k=f-i;const p0=GP[Math.max(0,i-1)],p1=GP[i],p2=GP[i+1],p3=GP[Math.min(n,i+2)];
  const c=(a,b,c2,d)=>0.5*((2*b)+(-a+c2)*k+(2*a-5*b+4*c2-d)*k*k+(-a+3*b-3*c2+d)*k*k*k);return [c(p0[0],p1[0],p2[0],p3[0]),c(p0[1],p1[1],p2[1],p3[1])];}
const RG=rng(77);const GPT=[];for(let i=0;i<4200;i++){const g=(RG()+RG()+RG()-1.5)/1.5;GPT.push({u:RG(),o:g,s:0.5+RG(),c:RG()});}
const SAPT=[[330,860],[372,842],[410,860],[452,872],[470,915],[520,930],[512,975]];
function gangaScene(t,N){
  const A=ss(N(8)-0.6,N(8)+0.4,t)*(1-ss(N(11)-0.3,N(11)+0.6,t));if(A<=0)return;
  starfield(t,0,0,1.0,0.015*t,A);
  const foot=ss(N(8)+0.1,N(8)+0.9,t), flow=ss(44.0,52.6,t), band=ss(N(10),N(10)+2.5,t);
  // Vishnu pada: footprint (sole + five toes) in kumkum light
  if(foot>0){X.save();X.translate(255,360);X.rotate(-0.5);X.globalCompositeOperation='lighter';const a=foot*A;glow(0,0,170,'rgba(255,122,82,A)',0.35*a);
    X.strokeStyle=`rgba(255,122,82,${0.9*a})`;X.lineWidth=5;X.beginPath();X.ellipse(0,20,52,95,0,0,7);X.stroke();
    [[-34,-92,13],[-13,-104,14],[10,-106,15],[31,-99,13],[48,-82,11]].forEach(([x,y,r])=>{X.beginPath();X.arc(x,y,r,0,7);X.stroke();});
    X.fillStyle=`rgba(255,214,198,${0.35*a})`;X.beginPath();X.ellipse(0,20,46,88,0,0,7);X.fill();X.restore();
    label('विष्णु पद',255,530,ss(46.5,47.1,t)*A*(1-ss(49.2,49.8,t)),46,'rgba(255,186,160,A)');}
  // the river of light
  X.save();X.globalCompositeOperation='lighter';
  for(const p of GPT){const u=(p.u+t*0.035*p.s)%1;if(u>flow)continue;const [x,y]=gpath(u);const w=(12+170*Math.pow(u,1.4))*(1+band*0.9);
    const fade=Math.min(1,(flow-u)*12)*(0.55+0.45*band);const x2=x+p.o*w,y2=y+p.o*w*0.35;
    X.fillStyle=p.c<0.08?`rgba(255,140,110,${0.9*A*fade})`:p.c<0.55?`rgba(120,225,232,${0.7*A*fade})`:`rgba(235,252,255,${0.8*A*fade})`;const r=p.c<0.08?3.2:2.2;X.fillRect(x2-r/2,y2-r/2,r,r);}
  for(let i=0;i<=60;i++){const u=i/60;if(u>flow)break;const [x,y]=gpath(u);glow(x,y,(30+180*Math.pow(u,1.4))*(1+band*0.9),'rgba(46,200,208,A)',0.05*A*(0.6+band));}
  X.restore();
  // Dhruva and the Saptarshi beside the river
  const dh=ss(49.3,49.9,t)*A, sp=ss(50.4,51.0,t)*A;
  if(dh>0){glow(860,500,70,'rgba(235,252,255,A)',0.8*dh);X.fillStyle=`rgba(255,255,255,${dh})`;X.beginPath();X.arc(860,500,8,0,7);X.fill();label('ध्रुव तारा',860,430,dh*(1-band),44,'rgba(235,252,255,A)');}
  if(sp>0){X.save();X.globalCompositeOperation='lighter';X.strokeStyle=`rgba(255,146,112,${0.6*sp})`;X.lineWidth=3;X.beginPath();SAPT.forEach(([x,y],i)=>i?X.lineTo(x+150,y-10):X.moveTo(x+150,y-10));X.lineTo(SAPT[3][0]+150,SAPT[3][1]-10);X.stroke();
    SAPT.forEach(([x,y])=>{glow(x+150,y-10,22,'rgba(235,252,255,A)',0.7*sp);X.fillStyle=`rgba(255,255,255,${sp})`;X.beginPath();X.arc(x+150,y-10,5,0,7);X.fill();});X.restore();label('सप्तर्षि',600,1010,sp*(1-band),44,'rgba(255,186,160,A)');}
  
}
window.__frame=function(t){
  X.setTransform(1,0,0,1,0,0);X.globalCompositeOperation='source-over';X.globalAlpha=1;X.filter='none';
  bg('#02090c','#04141a');
  const N=n=>ln(n).start;
  const OLD={1:N(1),2:N(2),3:N(3),4:N(4),5:N(4)+2,6:N(4)+3.5,7:N(5),8:N(6),9:N(7),10:N(8),11:N(11),12:61.3,13:66.6,14:N(13),15:N(14)};const T=n=>OLD[n];
  const loopBeats=[];
  const bt=beatAt(t,loopBeats);
  let shake=bt*6; X.translate((Math.sin(t*90)*shake)|0,(Math.cos(t*77)*shake)|0);
  {const z=1.06+0.05*Math.sin(t*0.55),r=0.025*Math.sin(t*0.37);X.translate(W/2+18*Math.sin(t*0.45),H/2+14*Math.cos(t*0.33));X.scale(z,z);X.rotate(r);X.translate(-W/2,-H/2);}
  // v8: punch-in cuts (hard scale steps, 2-frame snap) so the camera grammar is not one continuous drift
  {const P=[[0,1,540,900],[6.4,1.18,540,640],[8.3,1,540,900],[11.78,1.28,540,470],[13.1,1,540,900],[16.9,1.3,540,450],[N(5),1,540,900],
            [N(5)+2.5,1.22,540,620],[N(6),1,540,900],[N(7)+1.6,1.16,540,920],[N(7)+5.55,1,540,920],
            [49.32,1.15,700,700],[51.0,1,540,900],[67.9,1.25,412,760],[69.2,1.25,640,560],[N(13)-0.1,1,540,900]];
   let i=0;while(i+1<P.length&&t>=P[i+1][0])i++;const c=P[i],p=i>0?P[i-1]:c;const k=cl((t-c[0])/0.07);
   const sc=lerp(p[1],c[1],k),px=lerp(p[2],c[2],k),py=lerp(p[3],c[3],k);
   X.translate(px,py);X.scale(sc,sc);X.translate(-px,-py);}
  // ---------- ACT 1: Virat Purusha (lines 1-4), a constellation figure
  if(t<N(5)+0.4){
    const z=1+t*0.015; starfield(t,0,0,z,0.01*t,1-ss(N(5)-0.3,N(5)+0.4,t));
    purushaScene(t,N,1-ss(N(5)-0.3,N(5)+0.4,t));
  }
  // ---------- ACT 2: Sheshnaag (T7 to T11)
  if(t>=T(7)-0.4&&t<N(8)+2.8){
    const a=ss(T(7)-0.4,T(7)+0.8,t);
    starfield(t,0,0,1.05,0.02*t,1);
    if(t<T(9)+0.6){
      const vis=1-0.75*ss(T(8)+3.6,T(8)+5.2,t); // "फिर भी दिखते नहीं": the serpent fades
      const push=ss(T(8),T(8)+2.5,t);
      X.save();X.translate(W/2,960);X.scale(lerp(1,1.7,push),lerp(1,1.7,push));X.translate(0,lerp(0,420,push));
      serpent(0,0,0.95,a*(1-ss(T(9),T(9)+0.6,t)),t,vis,ss(T(7)+0.6,T(7)+2.2,t));
      // Earth like a mustard seed on the middle hood
      const hx=0,hy=-500;const e=ss(T(8)+1.2,T(8)+2.2,t)*(1-ss(T(9),T(9)+0.6,t));
      glow(hx,hy*0.95,22,'rgba(27,222,225,A)',e);X.fillStyle=`rgba(36,222,225,${e})`;X.beginPath();X.arc(hx,hy*0.95,7,0,7);X.fill();label('धरती',hx,hy*0.95-38,e*(1-ss(T(8)+4.5,T(8)+5,t)),40,'rgba(45,222,225,A)');
      X.restore();
      
    }
    if(t>=T(9)){
      const g=ss(T(9),T(9)+0.8,t);
      const esc=ss(T(9)+3.0,T(9)+5.2,t)*(1-ss(T(9)+6.0,T(9)+7.6,t));const halo=ss(T(9)+5.6,T(9)+7.2,t);
      const fade=1-ss(T(10)-0.3,T(10)+0.9,t);
      galaxy(W/2,920,1.05,g*fade,t-T(9),esc,halo);
      label('आकाशगंगा',W/2,450,g*(1-ss(T(9)+2.6,T(9)+3,t)),48,'rgba(165,245,230,A)');
      label('डार्क मैटर',W/2,1560,halo*(1-ss(T(10)-0.2,T(10)+0.3,t)),56,'rgba(51,222,225,A)');
      // "शेष": only the halo-coil remains
      if(false){const r=ss(T(10)+1.2,T(10)+2.6,t);galaxy(W/2,920,1.05,0.001,t-T(9),0,r*(1-ss(T(11)-0.6,T(11),t)));const q=r*(1-ss(T(11)-0.6,T(11),t));if(q>0){X.save();X.globalCompositeOperation='lighter';const rr=rng(91);for(let i=0;i<700;i++){const th=rr()*6.283+(t-T(10))*0.9*(0.5+rr());const rad=200+rr()*420;const yy=920+Math.sin(th)*rad*0.62-((t-T(10))*30*rr())%200;X.fillStyle=`rgba(158,238,230,${q*(0.4+0.6*rr())})`;X.fillRect(W/2+Math.cos(th)*rad,yy,5,5);}X.restore();}}
    }
  }
  // ---------- ACT 2b: the Ganga of the sky (lines 8-10)
  if(t>=N(8)-0.6&&t<N(11)+0.6){gangaScene(t,N);}
  // ---------- ACT 3: Shishumara (T11 on)
  if(t>=T(11)-0.4){
    const a=ss(T(11)-0.4,T(11)+0.4,t);
    const cx=W/2,cy=900;
    starfield(t,0,0,1.1,0.03*(t-T(11)),a);
    const tr=ss(T(11),T(12)+1,t)*(1-ss(T(12)+3.5,T(12)+5,t));
    if(tr>0)trails(cx+0.16*640,640-0.14*640,tr,t-T(11),ss(T(11),T(12)+3,t)*1.6);
    if(t<T(12))label('४',W/2,800,ss(T(11),T(11)+0.3,t)*(1-ss(T(12)-0.3,T(12),t)),240,'rgba(255,122,82,A)');
    if(t>=T(12)){
      const zoomOut=ss(T(14),T(14)+3.5,t);
      const s=lerp(640,520,zoomOut),y=lerp(640,600,zoomOut);
      const parts={mw:ss(T(13),T(13)+0.8,t),sap:ss(T(13)+1.5,T(13)+2.3,t),dh:ss(T(13)+3.2,T(13)+3.8,t)};
      shishu(cx,y,s,a,t,ss(T(12)+2.0,T(12)+7.0,t),parts);
      label('ध्रुव तारा',cx+0.16*s,y-0.14*s-70,Math.min(1,ss(T(12)+0.6,T(12)+1.4,t)*(1-ss(T(12)+2,T(12)+2.6,t))+Math.max(parts.dh,parts.sap))*(1-zoomOut),52,'rgba(255,214,198,A)');
      label('आकाशगंगा',cx-0.42*s,y+0.5*s,parts.mw*(1-zoomOut),50,'rgba(150,242,230,A)');
      label('सप्तर्षि',cx-0.2*s,y+0.14*s,parts.sap*(1-zoomOut),50,'rgba(255,214,198,A)');
      // the whole sky: damru, coil and Shishumara together, a person looking up
      if(zoomOut>0){purushaFig(230,470,300,0.75*zoomOut,t,null);
        X.save();X.globalCompositeOperation='lighter';X.strokeStyle=`rgba(42,210,225,${0.35*zoomOut})`;X.lineWidth=6;X.beginPath();for(let i=0;i<=120;i++){const th=i/120*4*Math.PI+t*0.2;const r=60+i*0.6;const x=850+Math.cos(th)*r,y2=420+Math.sin(th)*r*0.6;i?X.lineTo(x,y2):X.moveTo(x,y2);}X.stroke();X.restore();
        person(zoomOut);}
      if(false){const b=beatAt(t,loopBeats,0.3);X.fillStyle=`rgba(255,186,160,${0.18*b})`;X.fillRect(-20,-20,W+40,H+40);}
    }
  }
  neardust(t,1);
  // v8: soft bloom (downscaled copy, blurred, added back) for lit highlights instead of flat glow
  X.setTransform(1,0,0,1,0,0);
  if(!window.__bc){window.__bc=document.createElement('canvas');window.__bc.width=270;window.__bc.height=480;}
  {const b=window.__bc.getContext('2d');b.globalCompositeOperation='copy';b.filter='blur(5px)';b.drawImage(cv,0,0,270,480);
   X.save();X.globalCompositeOperation='lighter';X.globalAlpha=0.32;X.imageSmoothingQuality='high';X.drawImage(window.__bc,0,0,W,H);X.restore();}
  caption(t);srcTag(t);
  // fade to the loop
  const tot=TL.total; const f=ss(tot-1.0,tot,t); if(f>0){X.setTransform(1,0,0,1,0,0);X.fillStyle=`rgba(3,4,12,${f})`;X.fillRect(0,0,W,H);}
};
})();
