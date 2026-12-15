import json,urllib.request,os,sys,time,subprocess
from concurrent.futures import ThreadPoolExecutor
jobs=[]
for l in open('segs.tsv'):
    k,who,t=l.rstrip('\n').split('\t')
    if who=='N':
        for tk in ('t1','t2'): jobs.append((k,tk,'Yashraj',t))
os.makedirs('raw',exist_ok=True)
def go(j):
    k,tk,v,t=j; f=f'raw/{k}_{tk}.wav'
    if os.path.exists(f): return
    for a in range(4):
        try:
            r=json.load(urllib.request.urlopen(urllib.request.Request('https://node.curvet.in/api/v1/playground/audio',data=json.dumps({'model':'gnani-timbre-3','prompt':t,'voice':v}).encode(),headers={'Content-Type':'application/json'}),timeout=180))
            if r.get('usage',{}).get('credits',0)>0: print('WARNING credits',r['usage'],flush=True)
            u=r.get('audioUrl') or r.get('data',{}).get('audioUrl')
            open(f+'.mp3','wb').write(urllib.request.urlopen(u,timeout=120).read())
            subprocess.run(f'ffmpeg -v error -y -i {f}.mp3 -ar 24000 -ac 1 {f}',shell=True,check=True); os.remove(f+'.mp3'); print(k,tk,'ok',flush=True); return
        except Exception as e: print(k,tk,'err',e,flush=True); time.sleep(8)
with ThreadPoolExecutor(3) as ex: list(ex.map(go,jobs))
print('DONE')
