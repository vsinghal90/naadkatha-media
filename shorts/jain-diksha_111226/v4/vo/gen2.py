import json,urllib.request,subprocess,sys,re,concurrent.futures as cf
def tts(text,out):
    for a in range(3):
        try:
            r=json.load(urllib.request.urlopen(urllib.request.Request('https://node.curvet.in/api/v1/playground/audio',data=json.dumps({"model":"gnani-timbre-3","prompt":text,"voice":"Yashraj"}).encode(),headers={'Content-Type':'application/json'}),timeout=180)); break
        except Exception as e: print('err',e); r=None
    u=r.get('audioUrl') or r.get('data',{}).get('audioUrl'); urllib.request.urlretrieve(u,out+'.mp3')
    subprocess.run(f'ffmpeg -v error -y -i {out}.mp3 -ar 48000 -ac 1 {out}.wav',shell=True,check=True); return out
jobs=[]
for l in open(sys.argv[1]).read().splitlines():
    m=re.match(r'(\d+)\. (.*)',l)
    if m:
        for k in (1,2,3): jobs.append((m.group(2),f'raw/y{int(m.group(1)):02d}_{k}'))
with cf.ThreadPoolExecutor(6) as ex: list(ex.map(lambda j: tts(*j), jobs))
print('done',len(jobs))
