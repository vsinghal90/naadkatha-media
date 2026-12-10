import numpy as np, soundfile as sf, subprocess, json, os
SR=48000; TH=10**(-40/20); MAXP=0.28; HOP=int(0.01*SR)
def load(p):
    x,_=sf.read(p); return x.astype(np.float64)
def env(x):
    n=len(x)//HOP; return np.array([np.abs(x[k*HOP:(k+1)*HOP]).max() for k in range(n)])
def tidy(x):
    e=env(x); on=np.where(e>TH)[0]
    if len(on)==0: return x
    x=x[max(0,on[0]*HOP-int(.04*SR)):min(len(x),(on[-1]+1)*HOP+int(.06*SR))]
    e=env(x); out=[]; k=0; n=len(e); maxf=int(MAXP*100)
    while k<n:
        if e[k]<=TH:
            j=k
            while j<n and e[j]<=TH: j+=1
            run=j-k
            keep=min(run,maxf)
            out.append(x[k*HOP:(k+keep)*HOP]); k=j
        else:
            out.append(x[k*HOP:(k+1)*HOP]); k+=1
    out.append(x[n*HOP:])
    y=np.concatenate(out); f=int(.01*SR); y[:f]*=np.linspace(0,1,f); y[-f:]*=np.linspace(1,0,f); return y
plan=json.load(open('plan.json'))
os.makedirs('/home/user/sm/build/vo/out',exist_ok=True)
for i in range(1,14):
    segs=plan[str(i)]; parts=[]
    for j,(m,v,t) in enumerate(segs):
        y=tidy(load(f'raw/{i:02d}_{j}.wav'))
        a=y[np.abs(y)>0.02]; y=y*0.115/max(1e-9,float(np.sqrt(np.mean(a**2))))
        y=np.clip(y,-0.98,0.98)
        if parts: parts.append(np.zeros(int((0.30 if v!=segs[j-1][1] else 0.2)*SR)))
        parts.append(y)
    y=np.concatenate(parts); sf.write(f'tmp_{i:02d}.wav',y,SR)
    subprocess.run(['ffmpeg','-v','error','-y','-i',f'tmp_{i:02d}.wav','-af','atempo=1.15','-ar','48000',f'/home/user/sm/build/vo/out/{i:02d}.wav'],check=True)
    print(i, round(len(y)/SR/1.15,2))
# --- timeline: line + segment times after tempo, envelope at 30 fps
TEMPO=1.15; GAP=0.32; t=0.25; lines=[]; full=[]
full.append(np.zeros(int(0.25*SR)))
for i in range(1,14):
    segs=plan[str(i)]; cur=0.0; sg=[]
    for j,(m,v,tx) in enumerate(segs):
        y=tidy(load(f'raw/{i:02d}_{j}.wav'))
        if j: cur+=(0.30 if v!=segs[j-1][1] else 0.2)
        d=len(y)/SR; sg.append({'spk':v,'s':round(t+cur/TEMPO,3),'e':round(t+(cur+d)/TEMPO,3),'text':tx}); cur+=d
    x,_=sf.read(f'out/{i:02d}.wav'); d=len(x)/SR
    lines.append({'n':i,'start':round(t,3),'end':round(t+d,3),'segs':sg}); full.append(x); full.append(np.zeros(int(GAP*SR))); t+=d+GAP
v=np.concatenate(full); sf.write('voice_full.wav',v,SR)
hop=SR//30; envv=[float(np.sqrt(np.mean(v[k*hop:(k+1)*hop]**2))) for k in range(len(v)//hop)]
mx=np.percentile(envv,97); envv=[round(min(1,e/mx),2) for e in envv]
total=round(len(v)/SR+1.6,2)
json.dump({'lines':lines,'total':total,'env':envv},open('../timeline.json','w'),ensure_ascii=False)
print('total',total)
