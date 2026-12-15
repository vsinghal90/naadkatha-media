import json,soundfile as sf
B='/mnt/project-files/naad-katha-builds/shani-three-kathas_121226'
hi=[x for x in open(B+'/script_v3_hi.txt').read().split('\n')[1:] if x.strip()]
en=[x for x in open(B+'/script_v3_en.txt').read().split('\n')[1:] if x.strip()]
segs=json.load(open('vo/segs.json'))
CARD={5:("पहली कथा","सूर्य का बेटा, छाया की गोद","The first story","The Sun's son, in a shadow's lap"),
      18:("दूसरी कथा","वो एक झलक","The second story","That one glimpse"),
      34:("तीसरी कथा","जब एक राजा ने रास्ता रोका","The third story","When a king blocked the way")}
CARDLEN=3.0; GAP=0.42
t=0.35; lines=[]; cards=[]
for i in range(1,49):
    if i in CARD: cards.append({'n':i,'start':round(t,3),'end':round(t+CARDLEN,3),'txt':CARD[i]}); t+=CARDLEN
    if i==45: t+=0.8
    d=sf.info(f'vo/vo/{i:02d}.wav').duration
    lines.append({'n':i,'start':round(t,3),'end':round(t+d,3),'hi':hi[i-1],'en':en[i-1],'segs':segs[str(i)]}); t+=d+GAP
TOT=round(t+2.5,3)
json.dump({'lines':lines,'cards':cards,'total':TOT},open('timeline.json','w'),ensure_ascii=False,indent=0)
print('total',TOT); [print(c['n'],c['start']) for c in cards]
