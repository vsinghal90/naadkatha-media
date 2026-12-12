// v7: upgrade old shots to the rigged baby + parallax womb + grade
window.__mood=null;
function moodFor(n,o){if(o&&o.dark>=.25)return 'dark';return n<26?'gold':'rose'}
function wombBG(t,o={}){const m=moodFor(window.__n||0,o);window.__mood=m;window.__womb=1;
 const w=pwomb(t,{x:Math.sin(t*.3)*40,y:Math.cos(t*.23)*25,z:1},m);const hb=1+Math.pow(Math.max(0,Math.sin(t*5.2)),10)*.012;
 return `<g transform="translate(960,540) scale(${hb}) translate(-960,-540)">${w.back}</g>`+(o.dark?`<rect width="1920" height="1080" fill="#120a14" opacity="${o.dark}"/>`:'')}
function baby(x,y,sc,t,o={}){const cry=o.eyes=='cry';
 return `${o.glow!==0?`<circle cx="${x}" cy="${y}" r="${(300+Math.sin(t*1.8)*10)*sc}" fill="url(#lampg)" opacity="${o.glow??.8}"/>`:''}<g transform="translate(${x},${y}) rotate(${o.rot||0}) scale(${sc}) translate(${-x},${-y})">${rbaby(x,y+20,1,t,{fold:o.fold?1:0,eyes:cry?'closed':(o.eyes||'closed'),sad:o.sad||cry,tear:o.tear||cry,mouth:cry?.45+.55*Math.abs(Math.sin(t*7)):0,head:o.fold?6:0,look:o.eyes=='open'||o.eyes=='wide'?-.5:0})}</g>`}
