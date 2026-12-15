// Camera plan v1 (camera-movement skill, 15 Dec 2026): ONE move per shot, lands at ~72% then holds; holds where nothing motivates a move.
// key "n" or "n:a" -> {mv, z:[z0,z1], f:[x,y], y:[dy0,dy1], land, e, roll, hits:[p], why}
const CAMS={
 '1':{mv:'push',z:[1.0,1.14],f:[960,560],land:.8,e:'out_cubic',why:'hook: already moving at frame 1'},
 '1:0.5':{mv:'push',z:[1.0,1.1],f:[960,560],e:'inout_sine',why:'the question lands on the soul in the empty throne'},
 '2':{mv:'hold',why:'stern Yama: a still camera = weight'},
 '2:0.5':{mv:'crane',z:[1.15,1.0],f:[960,540],y:[-75,0],e:'inout_sine',land:.8,why:'reveal of the welcoming form: rise from his hands to the face, then pull out'},
 '3':{mv:'pull',z:[1.12,1.0],f:[960,560],why:'callback to part 1: from the baby out to the womb'},
 '4':{mv:'hold'},
 '5:0.35':{mv:'push',z:[1.0,1.08],f:[1180,500],why:'Garuda asks: lean in to the question'},
 '6':{mv:'creep',z:[1.0,1.02],f:[800,640],why:'dialogue: almost locked'},
 '7':{mv:'push',z:[1.0,1.1],f:[960,480],e:'in_quad',land:.85,why:'"you will tremble": tension into the line end'},
 '9':{mv:'hold',why:'deathbed wide, family crying'},
 '9:0.5':{mv:'push',z:[1.0,1.12],f:[520,600],why:'his mind is still on the house'},
 '10':{mv:'push',z:[1.0,1.12],f:[460,640],e:'inout_sine',land:.8,why:'all worlds look the same: slow push to his face'},
 '11':{mv:'push',z:[1.0,1.08],f:[1400,400],e:'in_quad',land:.35,roll:-2.5,hits:[.35],why:'dread: accelerate into the messengers arriving, hit'},
 '12':{mv:'hold',roll:-2,why:'the thumb-sized soul rises: let it move'},
 '12:0.6':{mv:'push',z:[1.0,1.1],f:[900,360],why:'he keeps looking back at his body'},
 '13':{mv:'hold'},
 '13:0.45':{mv:'hold',why:'flight across the sky: subject moves, camera still'},
 '14':{mv:'push',z:[1.0,1.06],f:[960,560],e:'in_quad',land:.7,hits:[.7],why:'noose snaps him back: hit'},
 '15':{mv:'hold',why:'pyre: stillness'},
 '16:0.45':{mv:'push',z:[1.0,1.06],f:[960,700],why:'pinda plate'},
 '22':{mv:'hold'},'23':{mv:'push',z:[1.0,1.08],f:[960,520],why:'13th day: lean in'},
 '24:0.4':{mv:'pull',z:[1.12,1.0],f:[960,620],e:'out_cubic',why:'alone on Yama road: pull back to show how alone'},
 '25':{mv:'hold'},
 '26':{mv:'crane',z:[1.16,1.0],f:[960,540],y:[80,0],e:'inout_sine',why:'tilt down from the twelve suns to the walker'},
 '27':{mv:'hold'},'28':{mv:'hold'},
 '29':{mv:'push',z:[1.0,1.14],f:[960,440],land:.8,why:'he remembers the promise: realization push'},
 '31':{mv:'creep',z:[1.0,1.02],f:[960,540]},'32':{mv:'creep',z:[1.02,1.0],f:[960,540]},
 '33:0.35':{mv:'hold',why:'river 100 yojanas: scale = hold wide'},
 '34':{mv:'creep',z:[1.0,1.02],f:[1100,560]},
 '35':{mv:'hold'},
 '36':{mv:'hold',why:'cold city wide, tiny soul'},
 '37':{mv:'push',z:[1.0,1.1],f:[960,520],land:.8,why:'is anyone of mine left: push to his face'},
 '38:0.35':{mv:'hold'},
 '39':{mv:'pull',z:[1.1,1.0],f:[960,540],e:'out_cubic',why:'three other gates: open the frame'},
 '40':{mv:'push',z:[1.0,1.12],f:[960,560],land:.85,why:'dolly down the jewel road'},
 '41':{mv:'hold'},'42':{mv:'hold'},'42:0.5':{mv:'hold'},'43':{mv:'creep',z:[1.0,1.03],f:[960,600]},
 '44':{mv:'hold'},'44:0.5':{mv:'hold'},'45':{mv:'hold'},
 '46:0.4':{mv:'push',z:[1.0,1.05],f:[960,500],why:'Dharmaraj on his throne: rise from his feet to the crown'},
 '47':{mv:'hold'},'48':{mv:'push',z:[1.0,1.06],f:[960,560]},
 '49':{mv:'hold',why:'the soul walks in: subject moves'},
 '50':{mv:'push',z:[1.0,1.05],f:[1150,540],land:.3,e:'out_back',hits:[.18],why:'Yama RISES: the camera is struck, hit'},
 '51':{mv:'crane',z:[1.16,1.0],f:[960,540],y:[-80,0],e:'inout_sine',land:.85,why:'four-armed form: rise to the face'},
 '52':{mv:'hold'},'52:0.35':{mv:'push',z:[1.0,1.06],f:[950,520]},
 '52:0.6':{mv:'push',z:[1.0,1.12],f:[960,640],land:.85,e:'inout_sine',why:'he washes the feet: slow push, the payoff'},
 '53':{mv:'creep',z:[1.0,1.02],f:[960,560]},
 '54':{mv:'push',z:[1.0,1.06],f:[960,440],land:.85,why:'Yama speaks the line: lean in'},
 '55':{mv:'hold'},
 '56':{mv:'push',z:[1.0,1.08],f:[960,480]},
 '57':{mv:'hold'},'57:0.5':{mv:'pull',z:[1.14,1.0],f:[960,540],e:'inout_sine',land:.7,why:'resolve: pull back and rest for the end'}
};
const EASE={linear:u=>u,in_quad:u=>u*u,out_cubic:u=>1-(1-u)**3,inout_sine:u=>.5-.5*Math.cos(Math.PI*u),out_back:u=>{const c1=1.2,c3=c1+1;return 1+c3*(u-1)**3+c1*(u-1)**2}};
function noise1(seed){const r=[];let s=seed;for(let i=0;i<4096;i++){s=(s*16807)%2147483647;r.push(s/1073741823.5-1)}return x=>{const i=Math.floor(x),f=x-i,a=r[((i%4096)+4096)%4096],b=r[(((i+1)%4096)+4096)%4096],q=f*f*(3-2*f);return a+(b-a)*q}}
const NX=noise1(11),NY=noise1(23),NR=noise1(37);
function camFor(sh,p,dur,tl){const k=sh.a?`${sh.n}:${sh.a}`:`${sh.n}`;const c=CAMS[k];
 let z=1,fx=960,fy=540,dy=0,roll=0,sx=0,sy=0;
 if(c&&c.mv!=='hold'){const u=EASE[c.e||'inout_sine'](Math.min(1,Math.max(0,p/(c.land||.72))));
  z=c.z[0]+(c.z[1]-c.z[0])*u;[fx,fy]=c.f||[960,540];if(c.y)dy=c.y[0]+(c.y[1]-c.y[0])*u}
 else if(!c&&sh.cam&&/title/.test(sh.d.toString())){z=1}
 if(c&&c.roll)roll=c.roll;
 if(c&&c.hits){let tr=0;for(const h of c.hits){const d=(p-h)*dur;if(d>=0&&d<.6)tr=Math.max(tr,1-d/.6)}const s=tr*tr;sx=14*s*NX(tl*14);sy=14*s*NY(tl*14+50);roll+=.45*s*NR(tl*14+99)}
 const zz=Math.max(z,1+Math.abs(roll)*.035+(sx||sy?.035:0));
 return `translate(${fx+sx},${fy+sy+dy}) rotate(${roll}) scale(${zz}) translate(${-fx},${-fy})`}
