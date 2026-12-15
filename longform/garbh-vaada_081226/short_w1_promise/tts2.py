import json,sys,urllib.request,concurrent.futures as cf,subprocess,os
L=open('script_v2_hi.txt').read().strip().split('\n')[1:]
who={8:'Shivani',10:'Shivani'}
def go(job):
    i,k=job; t=L[i-1]; out=f'vo/l{i:02d}_{k}.wav'
    if os.path.exists(out): return out
    body=json.dumps({"model":"gnani-timbre-3","prompt":t,"voice":who.get(i,'Yashraj')}).encode()
    for a in range(3):
        try:
            r=urllib.request.Request('https://node.curvet.in/api/v1/playground/audio',data=body,headers={'Content-Type':'application/json'})
            j=json.load(urllib.request.urlopen(r,timeout=120)); u=j.get('audioUrl') or j.get('data',{}).get('audioUrl')
            urllib.request.urlretrieve(u,out+'.src'); subprocess.run(['ffmpeg','-v','0','-y','-i',out+'.src','-ac','1','-ar','44100',out]); os.remove(out+'.src'); return out
        except Exception as e: err=e
    return f'FAIL {i} {k} {err} {str(j)[:200] if "j" in dir() else ""}'
import sys
R=[int(x) for x in sys.argv[1].split(',')]
jobs=[(i,k) for i in R for k in range(1,4)]
with cf.ThreadPoolExecutor(6) as ex:
    for r in ex.map(go,jobs): print(r)
