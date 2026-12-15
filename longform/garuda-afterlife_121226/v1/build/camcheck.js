// report: per shot, max speed px/frame (outside hits), black-edge risk, move share
global.window={};const fs=require('fs');eval(fs.readFileSync('timeline.js','utf8'));const TL=window.TL;
eval(fs.readFileSync('cams.js','utf8').replace(/^const /gm,'var ').replace(/^function /gm,'function '));
let holds=0,tot=0;for(const k in CAMS){const c=CAMS[k];const [n,a]=k.split(':');const ln=TL.lines.find(x=>x.n==+n);
 // estimate shot duration roughly as line*(1-a) (upper bound)
 const dur=(ln.end-ln.start)*(1-(+a||0));tot+=dur;if(c.mv=='hold'||c.mv=='creep'){holds+=dur;continue}
 let mx=0,prev=null;for(let f=0;f<=dur*30;f++){const p=f/(dur*30);const u=EASE[c.e||'inout_sine'](Math.min(1,p/(c.land||.72)));const z=c.z[0]+(c.z[1]-c.z[0])*u;const dy=c.y?c.y[0]+(c.y[1]-c.y[0])*u:0;
  const edge=Math.min(540*(z-1)-Math.abs(dy),960*(z-1));if(edge<-0.5)console.log('EDGE',k,p.toFixed(2),edge.toFixed(1));
  const corner=960*z;if(prev){const sp=Math.abs(corner-prev[0])+Math.abs(dy-prev[1]);if(!(c.hits&&c.hits.some(h=>Math.abs(p-h)<.15)))mx=Math.max(mx,sp)}prev=[corner,dy]}
 if(mx>5)console.log('FAST',k,mx.toFixed(1),'px/f dur',dur.toFixed(1))}
console.log('hold/creep share of planned time',(holds/tot*100).toFixed(0)+'%');
