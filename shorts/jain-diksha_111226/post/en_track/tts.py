import json,urllib.request,subprocess,concurrent.futures as cf
L=json.load(open('lines.json'))
def tts(text,voice,model,out):
    for a in range(3):
        try:
            r=json.load(urllib.request.urlopen(urllib.request.Request('https://node.curvet.in/api/v1/playground/audio',data=json.dumps({"model":model,"prompt":text,"voice":voice}).encode(),headers={'Content-Type':'application/json'}),timeout=180));break
        except Exception as e: print('err',e);r=None
    u=r.get('audioUrl') or r.get('data',{}).get('audioUrl');urllib.request.urlretrieve(u,out+'.mp3')
    subprocess.run(f'ffmpeg -v error -y -i {out}.mp3 -ar 48000 -ac 1 {out}.wav',shell=True,check=True)
J=[]
for n,t in L.items():
    n=int(n)
    for k in (1,2):
        if n==6: J+= [(t,'Shivani','gnani-timbre-3',f'raw/e06s_{k}'),(t,'Avinash','gnani-timbre-3',f'raw/e06a_{k}')]
        elif n==13: J.append((t,'Jalaj','gnani-timbre',f'raw/e13_{k}'))
        else: J.append((t,'Yashraj','gnani-timbre-3',f'raw/e{n:02d}_{k}'))
with cf.ThreadPoolExecutor(6) as ex: list(ex.map(lambda j:tts(*j),J))
print('done',len(J))
