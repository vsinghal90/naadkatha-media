
// 16:9 window over the 1080x1920 storybook: per-shot focus, vector-sharp
window.WOV={0:{cy:740,k:2.34},1:{cy:936,k:1.69},2:{cy:936,k:1.69},3:{cy:910,k:1.95},4:{cy:1040,k:1.95},5:{cy:884,k:1.43},6:{cy:884,k:1.56},7:{cy:650,k:1.3},8:{cy:1300,k:1.82},9:{cy:1365,k:1.82},10:{cy:1495,k:1.82},11:{cy:1365,k:2.21},12:{cy:1365,k:2.21},13:{cy:1105,k:1.56},14:{cy:988,k:1.43},15:{cy:780,k:1.69},16:{cy:1235,k:2.47},17:{cy:1300,k:2.27},18:{cy:1300,k:2.27},19:{cy:962,k:1.95},20:{cy:1131,k:1.56},21:{cy:930,k:1.89},22:{cy:832,k:1.82}};

const _frame=window.__frame;
function win(i){const sh=SHOTS[i];const o=WOV[i]||{};const f=sh.f||[540,960];const k=o.k||1;const w=1080*k,h=607.5*k;
 let cx=o.cx!=null?o.cx:540, cy=(o.cy!=null?o.cy:f[1])+0.07*h;let x=cx-w/2,y=cy-h/2;y=Math.max(0,Math.min(1920-h,y));return [x,y,w,h]}
window.__frame=function(t){_frame(t);let i=0;ST.forEach((s,j)=>{if(t>=s.s)i=j});let j=i;
 if(i<ST.length-1&&t>ST[i].e-XF){const a=sm(ST[i].e-XF,ST[i].e,t);const A=win(i),B=win(i+1);var v=A.map((x,q)=>mix(x,B[q],a))}else var v=win(i);
 document.getElementById('s').setAttribute('viewBox',v.map(x=>x.toFixed(2)).join(' '));
 for(const id of ['vig','grn']){const r=document.getElementById(id);r.setAttribute('x',v[0]);r.setAttribute('y',v[1]);r.setAttribute('width',v[2]);r.setAttribute('height',v[3]);}
 window.__shot=i;};
