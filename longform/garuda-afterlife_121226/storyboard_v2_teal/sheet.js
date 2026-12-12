const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
await p.goto('file:///home/user/gwork/sheet.html');await p.waitForTimeout(800);
const S=[
['a',"`<rect width='1920' height='1080' fill='${NIGHT}'/>`+sickBed(700,700,.8,1)+soulFig(1300,450,1,1,{look:1})+yamadoot(1650,640,.9,1)+familyCry(500,880,.6,1)"],
['b',"hall(1)+throne(960,640,1)+umbrella(960,260,1)+yama(960,560,1,1,{seat:1})+chitragupta(1550,760,.8,1)"],
['c',"hall(1)+yama(960,600,1.1,1,{four:1,halo:.8,smile:1})"],
['d',"river(1)+boat(960,620,1.2,1,{man:1,talk:1})+soulFig(700,520,.6,1,{sad:1,noose:1})"],
['e',"desert(1,{suns:1})+soulFig(900,700,.5,1,{sad:1,noose:1})+yamadoot(1150,720,.5,1)+yamadoot(650,720,.5,1,{flip:1})"],
['f',"cityGates(1,'en')"],['g',"jewelRoad(1)+chariot(960,760,.8,1)"],['h',"coldCity(1)+soulFig(960,700,.6,1,{sad:1,tears:1})"],
['i',"`<rect width='1920' height='1080' fill='${PLUM}'/>`+[1,2,3,5,7,10].map((k,i)=>soulFig(220+i*300,600,.8,1,{parts:k,pinda:1})).join('')+pindaPlate(960,950,.8,1,4)"],
];
for(const [n,c] of S){await p.evaluate(c=>window.show(c),c);await p.screenshot({path:`/tmp/sheet_${n}.jpg`,type:'jpeg',quality:70})}
await b.close()})();
