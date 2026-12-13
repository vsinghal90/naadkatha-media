import json,urllib.request,subprocess,concurrent.futures as cf
N=('gnani-timbre-3','Yashraj'); SH=('gnani-timbre-3','Avinash'); DA=('gnani-timbre','Vikrant'); VA=('gnani-timbre','Jalaj'); JY=('gnani-timbre','Pranav')
E={1:[(N,"Shani Dev is back after thirty years... why did a king once stop his walk?")],
2:[(N,"Shani Dev walks the sky as Saturn, the slowest of all... two and a half years a sign... thirty years a round! Thirty years ago he stood right here... and now he is back again.")],
3:[(N,"On every round... he passes close to the ring of the Rohini stars... and once... right there, his path was blocked!")],
4:[(N,"Back then Shani Dev was at the last edge of the Krittika stars... right ahead was the ring of Rohini.")],
5:[(N,"The astrologers told King Dasharatha of Ayodhya..."),(JY,"If Shani Dev cuts through the ring of Rohini... the earth will suffer a famine of twelve years!")],
6:[(N,"The king asked sage Vasishtha for a way out... Vasishtha said..."),(VA,"Not even the gods have a remedy for this.")],
7:[(N,"Then King Dasharatha decided... he would go himself! He lifted his divine bow... sat in his golden chariot... and flew towards the stars!")],
8:[(N,"Shani Dev was about to step into Rohini... when King Dasharatha stood in his path... bow drawn back to his ear!")],
9:[(N,"Shani Dev smiled and said..."),(SH,"King... even great gods fear to stand before me... I am pleased with your courage... ask for a boon!")],
10:[(N,"King Dasharatha asked nothing for himself... he said..."),(DA,"As long as rivers and oceans exist... never cut through the ring of Rohini... never let a twelve-year famine come to the earth!")],
11:[(N,"Shani Dev gave his word... the king lowered his bow... and sang his praise with folded hands.")],
12:[(N,"And that promise still holds today... every thirty years Shani Dev reaches Rohini... and passes by the edge of the ring... never through the middle.")],
13:[(N,"Shani Dev did not stop because of the bow... he stopped for the king... who asked not for himself... but for everyone.")]}
json.dump({k:[t for _,t in v] for k,v in E.items()},open('lines.json','w'),indent=0)
def tts(m,v,t,out):
    for a in range(4):
        try:
            r=json.load(urllib.request.urlopen(urllib.request.Request('https://node.curvet.in/api/v1/playground/audio',data=json.dumps({"model":m,"prompt":t,"voice":v}).encode(),headers={'Content-Type':'application/json'}),timeout=180))
            u=r.get('audioUrl') or r.get('data',{}).get('audioUrl');urllib.request.urlretrieve(u,out+'.mp3');break
        except Exception as e: print('err',out,e)
    subprocess.run(f'ffmpeg -v error -y -i {out}.mp3 -ar 48000 -ac 1 {out}.wav',shell=True,check=True)
J=[(m,v,t,f'raw/e{n:02d}_{j}_{k}') for n,s in E.items() if n in (1,2,6,11) for j,((m,v),t) in enumerate(s) if not (n==6 and j==1) for k in (1,2)]
with cf.ThreadPoolExecutor(6) as ex: list(ex.map(lambda j:tts(*j),J))
print('done',len(J))
