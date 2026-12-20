import json,time,urllib.request,os,sys
from concurrent.futures import ThreadPoolExecutor
V={'N':'Yashraj','G':'Jalaj','V':'Vikrant','S':'Avinash','D':'Harshad','B':'Prakash','Y':'Devansh'}
jobs=[]
for i,j,v,s in json.load(open('segs.json')):
    if v in 'DY': jobs.append((f'raw/l{i:02d}_{j}_{v}.mp3',v,s))
for i,j,v,s in json.load(open('segs_en.json')):
    if i==2: continue
    jobs.append((f'rawen/l{i:02d}_{j}_{v}.mp3',v,s))
os.makedirs('rawen',exist_ok=True)
def go(job):
    fn,v,s=job
    if os.path.exists(fn): return
    for k in range(5):
        try:
            req=urllib.request.Request('https://node.curvet.in/api/v1/playground/audio',data=json.dumps({'model':'gnani-timbre-3','prompt':s,'voice':V[v]}).encode(),headers={'Content-Type':'application/json','Authorization':'Bearer x'})
            r=json.load(urllib.request.urlopen(req,timeout=90));urllib.request.urlretrieve(r['audioUrl'],fn);return
        except Exception as e: print('retry',fn,e,flush=True);time.sleep(4)
    print('FAIL',fn)
with ThreadPoolExecutor(4) as ex: list(ex.map(go,jobs))
print(len(jobs),'done',len(os.listdir('rawen')))
