import numpy as np, soundfile as sf, subprocess, re, json, glob, os
SR=48000; TH=10**(-40/20); HOP=480; MAXP=0.28
def env(x): n=len(x)//HOP; return np.array([np.abs(x[k*HOP:(k+1)*HOP]).max() for k in range(n)])
def tidy(x):
    e=env(x); on=np.where(e>TH)[0]; x=x[max(0,on[0]*HOP-1920):min(len(x),(on[-1]+1)*HOP+3840)]
    e=env(x); out=[]; k=0; n=len(e); maxf=int(MAXP*100)
    while k<n:
        if e[k]<=TH:
            j=k
            while j<n and e[j]<=TH: j+=1
            out.append(x[k*HOP:(k+min(j-k,maxf))*HOP]); k=j
        else: out.append(x[k*HOP:(k+1)*HOP]); k+=1
    y=np.concatenate(out); f=480; y[:f]*=np.linspace(0,1,f); y[-f:]*=np.linspace(1,0,f); return y
txt={int(m.group(1)):re.sub(r'<\w+>','',m.group(2)) for m in (re.match(r'(\d+)\. (.*)',l) for l in open('lines_y.txt')) if m}
res={}
for i in sorted(txt):
    s=len(re.findall(r'[\u0905-\u0914]|[\u0915-\u0939\u0958-\u095F](?!\u094D)',txt[i])); res[i]=[]
    for k in (1,2,3):
        x,_=sf.read(f'raw/y{i:02d}_{k}.wav'); y=tidy(x.astype(float)); a=y[np.abs(y)>0.02]; y=np.clip(y*0.115/np.sqrt(np.mean(a**2)),-.98,.98)
        sf.write('tmp.wav',y,SR); o=f'proc/y{i:02d}_{k}.wav'
        subprocess.run(['ffmpeg','-v','error','-y','-i','tmp.wav','-af','atempo=1.10','-ar','48000',o],check=True)
        d=sf.info(o).duration
        tc=subprocess.run(['python3','/mnt/project-files/naad-katha-skills/voice/tonecheck.py',o],capture_output=True,text=True).stdout
        res[i].append((k,round(s/d,2),'FLAG' if 'FLAG' in tc else 'ok',round(d,2)))
    print(i,res[i])
json.dump(res,open('pick.json','w'))
