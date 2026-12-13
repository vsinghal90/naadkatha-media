import numpy as np,soundfile as sf,json,subprocess
SR=48000;H=480;TH=10**(-40/20)
TL=json.load(open('/home/user/jd/v4/vo/timeline.json'));ls=TL['lines']
slot={l['n']:(ls[i+1]['start'] if i+1<len(ls) else TL['total']-0.6)-l['start']-0.12 for i,l in enumerate(ls)}
def clean(x):
    e=np.array([np.abs(x[i:i+H]).max() for i in range(0,len(x)-H,H)]);on=np.where(e>TH)[0];a,b=on[0],on[-1]+1
    out=[];k=a;i=a
    while i<b:
        if e[i]<=TH:
            j=i
            while j<b and e[j]<=TH:j+=1
            out.append(x[k*H:i*H]);g=(j-i)*H/SR;L=int(min(g,0.38)*SR);out.append(x[i*H:i*H+L]);k=j;i=j
        else:i+=1
    out.append(x[k*H:b*H]);y=np.concatenate(out);f=240;y[:f]*=np.linspace(0,1,f);y[-f:]*=np.linspace(1,0,f)
    a=y[np.abs(y)>.02];return np.clip(y*0.115/np.sqrt(np.mean(a**2)),-.98,.98)
res={}
for n in range(1,22):
    cands=[f'raw/e06s_{k}.wav' for k in (1,2)] if n==6 else [f'raw/e{n:02d}_{k}.wav' for k in ((3,4,5) if n in (8,9) else (1,2))]
    best=None
    for c in cands:
        x,_=sf.read(c);y=clean(x.astype(float));d=len(y)/SR;r=d/slot[n]
        res.setdefault(n,[]).append((c,round(d,2),round(r,2)))
        if best is None or d<best[1]:best=(c,d,y)
    c,d,y=best;sf.write('tmp.wav',y,SR);t=max(1.0,d/slot[n])
    if t>1.0:subprocess.run(['ffmpeg','-v','error','-y','-i','tmp.wav','-af',f'atempo={t:.3f}','-ar','48000',f'proc/l{n:02d}.wav'],check=True)
    else:sf.write(f'proc/l{n:02d}.wav',y,SR)
    print(n,c,round(d,2),'slot',round(slot[n],2),'tempo',round(t,2))
