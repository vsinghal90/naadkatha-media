import numpy as np, soundfile as sf, subprocess, json, os, re
SR=48000; TH=10**(-40/20); MAXP=0.28; HOP=int(0.01*SR); TEMPO=float(os.environ.get('TEMPO','1.10')); GAP=0.30
def env(x):
    n=len(x)//HOP; return np.array([np.abs(x[k*HOP:(k+1)*HOP]).max() for k in range(n)])
def tidy(x):
    e=env(x); on=np.where(e>TH)[0]
    x=x[max(0,on[0]*HOP-int(.04*SR)):min(len(x),(on[-1]+1)*HOP+int(.08*SR))]
    e=env(x); out=[]; k=0; n=len(e); maxf=int(MAXP*100)
    while k<n:
        if e[k]<=TH:
            j=k
            while j<n and e[j]<=TH: j+=1
            out.append(x[k*HOP:(k+min(j-k,maxf))*HOP]); k=j
        else: out.append(x[k*HOP:(k+1)*HOP]); k+=1
    out.append(x[n*HOP:]); y=np.concatenate(out); f=int(.01*SR); y[:f]*=np.linspace(0,1,f); y[-f:]*=np.linspace(1,0,f); return y
txt={int(m.group(1)):m.group(2) for m in (re.match(r'(\d+)\. (.*)',l) for l in open('lines.txt')) if m}
os.makedirs('out',exist_ok=True); t=0.6; lines=[]; full=[np.zeros(int(0.6*SR))]
syl=0;speech=0
for i in sorted(txt):
    x,_=sf.read(f'raw/{i:02d}_0.wav'); y=tidy(x.astype(float))
    a=y[np.abs(y)>0.02]; y=np.clip(y*0.115/np.sqrt(np.mean(a**2)),-.98,.98); sf.write('tmp.wav',y,SR)
    subprocess.run(['ffmpeg','-v','error','-y','-i','tmp.wav','-af',f'atempo={1.0 if i in (6,13) else TEMPO}','-ar','48000',f'out/{i:02d}.wav'],check=True)
    z,_=sf.read(f'out/{i:02d}.wav'); d=len(z)/SR
    s=len(re.findall(r'[अ-औ]|[क-हक़-य़](?!्)',txt[i])); syl+=s; speech+=d
    lines.append({'n':i,'start':round(t,3),'end':round(t+d,3),'text':txt[i]}); full+= [z,np.zeros(int(GAP*SR))]; t+=d+GAP
    print(i,round(d,2),round(s/d,2))
v=np.concatenate(full); sf.write('voice_full.wav',v,SR)
hop=SR//30; e=[float(np.sqrt(np.mean(v[k*hop:(k+1)*hop]**2))) for k in range(len(v)//hop)]; mx=np.percentile(e,97)
json.dump({'lines':lines,'total':round(len(v)/SR+2.0,2),'env':[round(min(1,q/mx),2) for q in e]},open('timeline.json','w'),ensure_ascii=False)
print('total',round(len(v)/SR,2),'syl/s',round(syl/speech,2))
