import numpy as np, soundfile as sf, subprocess, json, os
SR=48000; TH=10**(-40/20); MAXP=0.28; HOP=int(0.01*SR)
def env(x):
    n=len(x)//HOP; return np.abs(x[:n*HOP]).reshape(n,HOP).max(1)
def tidy(x):
    e=env(x); on=np.where(e>TH)[0]
    if len(on)==0: return x
    x=x[max(0,on[0]*HOP-int(.04*SR)):min(len(x),(on[-1]+1)*HOP+int(.06*SR))]
    e=env(x); out=[]; k=0; n=len(e); maxf=int(MAXP*100)
    while k<n:
        if e[k]<=TH:
            j=k
            while j<n and e[j]<=TH: j+=1
            out.append(x[k*HOP:(k+min(j-k,maxf))*HOP]); k=j
        else: out.append(x[k*HOP:(k+1)*HOP]); k+=1
    out.append(x[n*HOP:]); y=np.concatenate(out); f=int(.01*SR); y[:f]*=np.linspace(0,1,f); y[-f:]*=np.linspace(1,0,f); return y
plan=json.load(open('plan.json')); os.makedirs('vo',exist_ok=True); segs_t={}
for i,segs in plan.items():
    i=int(i); parts=[]; t=0; st=[]
    for j,(m,v,txt) in enumerate(segs):
        x,_=sf.read(f'raw/{i:02d}_{j}.wav'); y=tidy(x.astype(np.float64))
        a=y[np.abs(y)>0.02]; y=y*0.115/max(1e-9,float(np.sqrt(np.mean(a**2)))); y=np.clip(y,-0.98,0.98)
        tempo=1.08 if v=='Yashraj' else 1.0
        if tempo!=1.0:
            sf.write('/tmp/t.wav',y,SR); subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/t.wav','-af',f'atempo={tempo}','/tmp/t2.wav'],check=True); y,_=sf.read('/tmp/t2.wav')
        if parts: g=np.zeros(int(0.30*SR)); parts.append(g); t+=len(g)/SR
        st.append([round(t,2),v]); parts.append(y); t+=len(y)/SR
    y=np.concatenate(parts); sf.write(f'vo/{i:02d}.wav',y,SR); segs_t[i]=st
    print(i,round(len(y)/SR,2),end=' | ')
json.dump(segs_t,open('segs.json','w'))
