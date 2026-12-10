import json,urllib.request,subprocess,sys,re
def tts(model,voice,text,out):
    for a in range(3):
        try:
            r=json.load(urllib.request.urlopen(urllib.request.Request('https://node.curvet.in/api/v1/playground/audio',data=json.dumps({"model":model,"prompt":text,"voice":voice}).encode(),headers={'Content-Type':'application/json'}),timeout=180)); break
        except Exception as e: print('err',e); r=None
    u=r.get('audioUrl') or r.get('data',{}).get('audioUrl'); urllib.request.urlretrieve(u,out+'.mp3')
    subprocess.run(f'ffmpeg -v error -y -i {out}.mp3 -ar 48000 -ac 1 {out}.wav',shell=True,check=True)
only=set(map(int,sys.argv[2].split(','))) if len(sys.argv)>2 else None
import concurrent.futures as cf
jobs=[]
for l in open(sys.argv[1]).read().splitlines():
    m=re.match(r'(\d+)\. (.*)',l)
    if m and (not only or int(m.group(1)) in only): jobs.append((int(m.group(1)),m.group(2)))
with cf.ThreadPoolExecutor(4) as ex:
    for i,_ in zip([j[0] for j in jobs], ex.map(lambda j: tts('gnani-timbre-3','Yashraj',j[1],f'raw/{j[0]:02d}_0'), jobs)): print('done',i,flush=True)
