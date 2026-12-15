import json,re,subprocess,sys,time,urllib.request,os
F='/mnt/project-files/naad-katha-builds/garuda-afterlife-longform_121226/script_v1_en.txt'
L=open(F,encoding='utf-8').read().strip().split('\n')[1:]
V={'N':'Yashraj','G':'Jalaj','V':'Vikrant','S':'Avinash','D':'Harshad','B':'Prakash','Y':'Devansh'}
def split(n,txt):
    q={6:'G',29:'S',30:'S',32:'D'}
    if n in q: return [(q[n],txt.strip('"'))]
    sp={7:'V',31:'D',34:'B',37:'S',53:'Y'}
    if n in sp:
        a,b=txt.split('"',1); return [('N',a.strip()),(sp[n],b.strip().strip('"'))]
    if n==54: return [('Y',txt.strip('"'))]
    return [('N',txt)]
segs=[]
for i,t in enumerate(L,1):
    for j,(v,s) in enumerate(split(i,t)): segs.append((i,j,v,s))
json.dump(segs,open('segs_en.json','w'),ensure_ascii=False,indent=0)
only=set(sys.argv[1:])
for i,j,v,s in segs:
    fn=f'rawen/l{i:02d}_{j}_{v}.mp3'
    if os.path.exists(fn) and f'{i}' not in only: continue
    os.makedirs('rawen',exist_ok=True)
    for k in range(4):
        try:
            req=urllib.request.Request('https://node.curvet.in/api/v1/playground/audio',data=json.dumps({'model':'gnani-timbre-3','prompt':s,'voice':V[v]}).encode(),headers={'Content-Type':'application/json'})
            r=json.load(urllib.request.urlopen(req,timeout=60));u=r['audioUrl']
            urllib.request.urlretrieve(u,fn);break
        except Exception as e: print('retry',i,e);time.sleep(3)
    print(i,j,v,os.path.getsize(fn) if os.path.exists(fn) else 'FAIL',flush=True)
