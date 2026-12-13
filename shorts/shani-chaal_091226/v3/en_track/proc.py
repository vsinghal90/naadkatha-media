import numpy as np,soundfile as sf,json,subprocess
SR=48000;H=480;TH=10**(-40/20)
T=json.load(open('/home/user/sm/build/timeline.json'))
segs=[(l['n'],j,s['s'],s['e']) for l in T['lines'] for j,s in enumerate(l['segs'])]
def clean(x):
    e=np.array([np.abs(x[i:i+H]).max() for i in range(0,len(x)-H,H)]);on=np.where(e>TH)[0];a,b=on[0],on[-1]+1
    out=[];k=a;i=a
    while i<b:
        if e[i]<=TH:
            j=i
            while j<b and e[j]<=TH:j+=1
            out.append(x[k*H:i*H]);g=(j-i)*H/SR;out.append(x[i*H:i*H+int(min(g,0.30)*SR)]);k=j;i=j
        else:i+=1
    out.append(x[k*H:b*H]);y=np.concatenate(out);f=240;y[:f]*=np.linspace(0,1,f);y[-f:]*=np.linspace(1,0,f)
    a=y[np.abs(y)>.02];return np.clip(y*0.115/np.sqrt(np.mean(a**2)),-.98,.98)
tot=int((T['total'])*SR);V=np.zeros(tot+SR*2);cues=[]
for i,(n,j,s,e) in enumerate(segs):
    nxt=segs[i+1][2] if i+1<len(segs) else T['total']-0.5
    slot=nxt-s-0.10
    best=None
    for k in (1,2):
        x,_=sf.read(f'raw/e{n:02d}_{j}_{k}.wav');y=clean(x.astype(float))
        if best is None or len(y)<len(best[1]):best=(k,y)
    k,y=best;d=len(y)/SR;t=max(1.0,d/slot)
    if t>1.0:
        sf.write('tmp.wav',y,SR);subprocess.run(['ffmpeg','-v','error','-y','-i','tmp.wav','-af',f'atempo={min(t,2):.3f}','-ar','48000','tmp2.wav'],check=True);y,_=sf.read('tmp2.wav')
    p=int(s*SR);V[p:p+len(y)]+=y;cues.append((n,j,s,s+len(y)/SR))
    print(n,j,'take',k,'dur',round(d,2),'slot',round(slot,2),'tempo',round(t,2))
V=V[:tot];sf.write('voice_en.wav',V,SR);json.dump(cues,open('cues.json','w'))
