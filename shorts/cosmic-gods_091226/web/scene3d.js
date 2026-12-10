// v11: true 3D scenes (three.js) for the serpent, the Crab and the galaxy. Channel palette: teal / ice / kumkum.
import * as THREE from './three.module.min.js';
const TEAL=0x1aa7b3, KUM=0xff6a3d, ICE=0xe6faff;
function rng(s){return function(){s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function mkR(w,h){const r=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true,premultipliedAlpha:true});r.setPixelRatio(1);r.setSize(w,h,false);r.setClearColor(0x000000,0);r.toneMapping=THREE.ACESFilmicToneMapping;r.outputColorSpace=THREE.SRGBColorSpace;return r;}
function mkCam(w,h,fov=30){const c=new THREE.PerspectiveCamera(fov,w/h,10,20000);c.position.set(0,0,(h/2)/Math.tan(fov*Math.PI/360));c.lookAt(0,0,0);return c;}
const RT=mkR(1080,1920), RS=mkR(1080,1080);
// ---------------- serpent
const sS=new THREE.Scene(), cS=mkCam(1080,1920);
sS.add(new THREE.AmbientLight(0x1d4a52,1.2));
const key=new THREE.DirectionalLight(ICE,2.6);key.position.set(-500,700,900);sS.add(key);
const rim=new THREE.PointLight(KUM,4,0,0);rim.position.set(0,380,-260);sS.add(rim);
const low=new THREE.PointLight(KUM,1.6,0,0);low.position.set(0,-200,250);sS.add(low);
function scaleTex(){const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');g.fillStyle='#06363c';g.fillRect(0,0,512,512);const R=rng(5);
  for(let r=-1;r<12;r++)for(let k=-1;k<11;k++){const x=k*48+(r%2?24:0),y=r*44;const l=0.75+0.35*R();const gr=g.createRadialGradient(x,y-8,3,x,y,26);gr.addColorStop(0,`rgb(${110*l|0},${215*l|0},${215*l|0})`);gr.addColorStop(0.55,`rgb(${30*l|0},${150*l|0},${160*l|0})`);gr.addColorStop(1,'#073c42');g.fillStyle=gr;g.beginPath();g.moveTo(x,y-26);g.quadraticCurveTo(x+25,y-4,x,y+22);g.quadraticCurveTo(x-25,y-4,x,y-26);g.fill();}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;}
const tex=scaleTex();
const pts=[];for(let i=0;i<=160;i++){const u=i/160;if(u<0.72){const v=u/0.72,th=v*3.6*Math.PI,r=340-170*v;pts.push(new THREE.Vector3(Math.cos(th)*r*1.15,-180+v*30,Math.sin(th)*r));}
  else{const v=(u-0.72)/0.28;const th=3.6*Math.PI,r=170;const x0=Math.cos(th)*r*1.15,z0=Math.sin(th)*r;const e=1-Math.pow(1-v,3);pts.push(new THREE.Vector3(x0*(1-e)+Math.sin(v*3)*60*(1-v),-150+v*450,z0*(1-e)+40*v));}}
const curve=new THREE.CatmullRomCurve3(pts);
const tubeG=new THREE.TubeGeometry(curve,700,1,24,false);
{const p=tubeG.attributes.position,n=tubeG.attributes.normal,uv=tubeG.attributes.uv;const v=new THREE.Vector3();for(let i=0;i<p.count;i++){const u=uv.getX(i);const c=curve.getPointAt(Math.min(1,u));const w=62*(1-0.38*u);v.set(n.getX(i),n.getY(i),n.getZ(i));p.setXYZ(i,c.x+v.x*w,c.y+v.y*w,c.z+v.z*w);}p.needsUpdate=true;tubeG.computeVertexNormals();}
tex.repeat.set(16,2);
const skin=new THREE.MeshStandardMaterial({map:tex,color:0xbfe6e8,emissive:0x0a3d44,emissiveIntensity:0.7,roughness:0.45,metalness:0.15,transparent:true});
const tube=new THREE.Mesh(tubeG,skin);
const serp=new THREE.Group();serp.add(tube);
const hoods=new THREE.Group();
function hoodShape(w,h){const sh=new THREE.Shape();sh.moveTo(0,-h*0.5);sh.bezierCurveTo(-w*0.75,-h*0.2,-w*0.6,h*0.55,0,h*0.5);sh.bezierCurveTo(w*0.6,h*0.55,w*0.75,-h*0.2,0,-h*0.5);return sh;}
const htex=scaleTex();htex.repeat.set(0.008,0.008);
function hood(x,y,w,h,rot,main){const g=new THREE.Group();w*=0.78;
  const geo=new THREE.ExtrudeGeometry(hoodShape(w,h),{depth:2,bevelEnabled:true,bevelThickness:9,bevelSize:6,bevelSegments:6,curveSegments:32});geo.translate(0,0,-3);
  const m=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({map:htex,color:0x8fd0d4,emissive:0x0b4a52,emissiveIntensity:main?1.0:0.85,roughness:0.5,metalness:0.12,transparent:true}));g.add(m);
  const rimG=new THREE.ExtrudeGeometry(hoodShape(w*1.07,h*1.05),{depth:2,bevelEnabled:false,curveSegments:32});rimG.translate(0,0,-16);
  const r=new THREE.Mesh(rimG,new THREE.MeshBasicMaterial({color:KUM,transparent:true}));g.add(r);
  if(main){for(const s2 of [-1,1]){const e=new THREE.Mesh(new THREE.SphereGeometry(6,16,12),new THREE.MeshBasicMaterial({color:0xffd6c6,transparent:true}));e.position.set(s2*w*0.16,h*0.36,24);g.add(e);}}
  {const mk=new THREE.Shape();mk.absarc(0,0,1,0,Math.PI*2);const ring=new THREE.Mesh(new THREE.RingGeometry(0.75,1,40),new THREE.MeshBasicMaterial({color:0xe6faff,transparent:true,opacity:0.55}));ring.scale.set(w*0.2,h*0.13,1);ring.position.set(0,h*0.05,13);}
  g.position.set(x,y,main?24:Math.abs(rot)*-40);g.rotation.z=rot;g.rotation.y=-rot*0.7;g.rotation.x=-0.18;hoods.add(g);}
for(const k of [0,6,1,5,2,4]){const a=(k-3)*0.27;hood(Math.sin(a)*215,230+Math.cos(a)*160,150,220,-a,false);}
hood(0,420,190,270,0,true);
// starlight speckles on the serpent's skin (the serpent is made of stars)
{const R5=rng(33);const sp=[],sc2=[];const c=new THREE.Color();for(let i=0;i<2600;i++){const u=Math.pow(R5(),0.9);const p=curve.getPointAt(u);const w=62*(1-0.38*u);const th=R5()*6.283;const tng=curve.getTangentAt(u);const n=new THREE.Vector3(0,1,0).cross(tng).normalize();const bn=tng.clone().cross(n).normalize();const q=p.clone().add(n.multiplyScalar(Math.cos(th)*w*1.04)).add(bn.multiplyScalar(Math.sin(th)*w*1.04));sp.push(q.x,q.y,q.z);c.set(R5()<0.15?0xff8e68:0xe6faff);sc2.push(c.r,c.g,c.b,u);}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(sp,3));const cc=[];for(let i=0;i<sc2.length;i+=4)cc.push(sc2[i],sc2[i+1],sc2[i+2]);g.setAttribute('color',new THREE.Float32BufferAttribute(cc,3));
 window.__spU=sc2.filter((_,i)=>i%4===3);
 var speck=new THREE.Points(g,new THREE.PointsMaterial({vertexColors:true,size:9,sizeAttenuation:true,transparent:true,opacity:0.8,blending:THREE.AdditiveBlending,depthWrite:false}));}
serp.add(speck);
hoods.position.z=40;serp.add(hoods);
serp.rotation.x=0.42;sS.add(serp);
function serpent(t,reveal,hoodA){
  serp.rotation.y=0.28*Math.sin(t*0.33);serp.rotation.x=0.42+0.04*Math.sin(t*0.27);
  const n=tubeG.index.count;tubeG.setDrawRange(0,Math.floor(n*Math.max(0.02,Math.min(1,reveal*1.25)))-(Math.floor(n*Math.min(1,reveal*1.25))%3));
  hoods.children.forEach((g,i)=>{g.scale.setScalar(0.6+0.4*hoodA);g.children.forEach(m=>{m.material.opacity=hoodA;});});speck.material.opacity=0.8*Math.min(1,reveal*1.25)*(0.75+0.25*Math.sin(t*2.2));
  hoods.rotation.z=0.03*Math.sin(t*0.6);
  RT.render(sS,cS);return RT.domElement;}
// ---------------- crab (square)
const sC=new THREE.Scene(), cC=mkCam(1080,1080);
const R1=rng(11);const lp=[],lc=[],pp=[],pc=[];const col=new THREE.Color();
for(let i=0;i<420;i++){const u=R1()*2-1,ph=R1()*6.283,s=Math.sqrt(1-u*u);let d=new THREE.Vector3(s*Math.cos(ph)*1.25,s*Math.sin(ph),u*0.9);let r=60+Math.pow(R1(),0.6)*300;let p=d.clone().multiplyScalar(r);
  const warm=R1();col.set(warm<0.6?0xff7a3d:warm<0.85?0xffb08a:0xffd9c6);
  for(let k=0;k<16;k++){const q=p.clone().add(d.clone().multiplyScalar(13)).add(new THREE.Vector3((R1()-0.5)*9,(R1()-0.5)*9,(R1()-0.5)*9));lp.push(p.x,p.y,p.z,q.x,q.y,q.z);lc.push(col.r,col.g,col.b,col.r,col.g,col.b);
    for(let j=0;j<3;j++){const f=j/3;pp.push(p.x+(q.x-p.x)*f,p.y+(q.y-p.y)*f,p.z+(q.z-p.z)*f);pc.push(col.r,col.g,col.b);}p=q;d.add(new THREE.Vector3((R1()-0.5)*0.25,(R1()-0.5)*0.25,(R1()-0.5)*0.25)).normalize();}}
for(let i=0;i<5000;i++){const u=R1()*2-1,ph=R1()*6.283,s=Math.sqrt(1-u*u),r=Math.pow(R1(),1.8)*280;pp.push(s*Math.cos(ph)*r*1.2,s*Math.sin(ph)*r,u*r*0.8);col.set(0x5fd6e0);pc.push(col.r,col.g,col.b);}
const lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.Float32BufferAttribute(lp,3));lg.setAttribute('color',new THREE.Float32BufferAttribute(lc,3));
const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.Float32BufferAttribute(pp,3));pg.setAttribute('color',new THREE.Float32BufferAttribute(pc,3));
const crabG=new THREE.Group();
crabG.add(new THREE.LineSegments(lg,new THREE.LineBasicMaterial({vertexColors:true,transparent:true,opacity:0.55,blending:THREE.AdditiveBlending,depthWrite:false})));
crabG.add(new THREE.Points(pg,new THREE.PointsMaterial({vertexColors:true,size:7,sizeAttenuation:true,transparent:true,opacity:0.4,blending:THREE.AdditiveBlending,depthWrite:false})));
sC.add(crabG);
let crabT=-1;
function crab(t){if(t!==crabT){crabG.rotation.y=0.5+t*0.07;crabG.rotation.x=0.25*Math.sin(t*0.13);RS.render(sC,cC);crabT=t;}return RS.domElement;}
// ---------------- galaxy (tall)
const sG=new THREE.Scene(), cG=mkCam(1080,1920);
const R4=rng(44);const N=7000;const G=[];for(let i=0;i<N;i++){const arm=i%2;const r=Math.pow(R4(),0.7)*430;const th=arm*Math.PI+Math.log(1+r/40)*2.2+(R4()-0.5)*0.7;const c=R4();const h=(R4()-0.5)*2*(r<80?50:18*(1-r/430)+4);G.push({r,th,c,h});}
const gp=new Float32Array(N*3),gc=new Float32Array(N*3);
G.forEach((p,i)=>{col.set(p.c<0.25?0xff9e80:p.c>0.97?0xff6a3d:0x33dee1);if(p.r<80)col.set(0xe6faff);gc.set([col.r,col.g,col.b],i*3);});
const gg=new THREE.BufferGeometry();gg.setAttribute('position',new THREE.BufferAttribute(gp,3));gg.setAttribute('color',new THREE.BufferAttribute(gc,3));
const galG=new THREE.Group();galG.add(new THREE.Points(gg,new THREE.PointsMaterial({vertexColors:true,size:11,sizeAttenuation:true,transparent:true,opacity:0.85,blending:THREE.AdditiveBlending,depthWrite:false})));
const haloM=new THREE.ShaderMaterial({transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.FrontSide,uniforms:{a:{value:0}},
  vertexShader:'varying vec3 n;varying vec3 v;void main(){n=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);v=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}',
  fragmentShader:'uniform float a;varying vec3 n;varying vec3 v;void main(){float f=pow(1.-abs(dot(n,v)),2.6);gl_FragColor=vec4(vec3(0.11,0.62,0.70)*f*a*1.6,1.);}'});
const halo=new THREE.Mesh(new THREE.SphereGeometry(440,64,48),haloM);galG.add(halo);
const coilPts=[];for(let i=0;i<=240;i++){const th=i/240*4*Math.PI;const r=400+22*Math.sin(th*3);coilPts.push(new THREE.Vector3(Math.cos(th)*r,Math.sin(th*1.5)*60,Math.sin(th)*r));}
const coilM=new THREE.MeshStandardMaterial({color:0x1aa7b3,emissive:0x0d6b75,emissiveIntensity:1.2,roughness:0.4,transparent:true,opacity:0});
const coil=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(coilPts,true),400,9,10,true),coilM);galG.add(coil);
sG.add(new THREE.AmbientLight(0x406870,1.5));const gk=new THREE.DirectionalLight(ICE,1.5);gk.position.set(-300,600,800);sG.add(gk);
galG.rotation.x=0.9;sG.add(galG);
function galaxy(t,escape,hal){
  G.forEach((p,i)=>{const w=0.35*(1-0.3*p.r/430);const th=p.th+t*w;const out=1+escape*Math.pow(p.r/430,1.6)*3.2;const r=p.r*out;gp[i*3]=Math.cos(th)*r;gp[i*3+1]=p.h*out;gp[i*3+2]=Math.sin(th)*r;});
  gg.attributes.position.needsUpdate=true;
  galG.rotation.y=t*0.05;galG.rotation.x=0.9+0.06*Math.sin(t*0.2);
  haloM.uniforms.a.value=hal;coilM.opacity=0.55*hal;coil.rotation.y=t*0.1;
  RT.render(sG,cG);return RT.domElement;}
window.R3={serpent,crab,galaxy};
