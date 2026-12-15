import json,urllib.request,subprocess,os,sys
from concurrent.futures import ThreadPoolExecutor
def tts(model,voice,text,out):
    if os.path.exists(out+'.wav'): return 'cached'
    r=None
    for a in range(4):
        try:
            r=json.load(urllib.request.urlopen(urllib.request.Request('https://node.curvet.in/api/v1/playground/audio',data=json.dumps({"model":model,"prompt":text,"voice":voice}).encode(),headers={'Content-Type':'application/json'}),timeout=180)); break
        except Exception as e: print('err',out,e,flush=True)
    md=r.get('outputMetadata',r.get('data',{}).get('outputMetadata',{}))
    u=r.get('audioUrl') or r.get('data',{}).get('audioUrl'); urllib.request.urlretrieve(u,out+'.mp3')
    subprocess.run(f'ffmpeg -v error -y -i {out}.mp3 -ar 48000 -ac 1 {out}.wav',shell=True,check=True)
    return md.get('voice')
plan=json.load(open('plan.json')); os.makedirs('raw',exist_ok=True)
jobs=[]
for i,segs in plan.items():
    for j,(m,v,t) in enumerate(segs):
        if m=='FILE': subprocess.run(f'ffmpeg -v error -y -i {v} -ar 48000 -ac 1 raw/{int(i):02d}_{j}.wav',shell=True); continue
        jobs.append((m,v,t,f'raw/{int(i):02d}_{j}'))
with ThreadPoolExecutor(4) as ex:
    for (m,v,t,o),res in zip(jobs,ex.map(lambda a:tts(*a),jobs)): print(o,v,res,flush=True)
