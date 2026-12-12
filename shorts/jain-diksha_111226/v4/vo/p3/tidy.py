import numpy as np,soundfile as sf,re,subprocess,json
SR=48000;H=480;TH=10**(-40/20)
txt={int(m.group(1)):m.group(2) for m in (re.match(r'(\d+)\. (.*)',l) for l in open('p3/lines.txt')) if m}
SYL=r'[अ-औ]|[क-हक़-य़](?!्)'
def marks(t):
    t=t.strip();body=re.sub(r'[\s.?!।]+$','',t);return re.findall(r'\.\.\.|[?!।]',body)
def proc(x,K,mk):
    e=np.array([np.abs(x[i:i+H]).max() for i in range(0,len(x)-H,H)]);on=np.where(e>TH)[0];a,b=on[0],on[-1]+1
    gaps=[];k=a
    while k<b:
        if e[k]<=TH:
            j=k
            while j<b and e[j]<=TH:j+=1
            if j-k>=6:gaps.append((k,j))
            k=j
        else:k+=1
    keep=sorted(sorted(gaps,key=lambda g:-(g[1]-g[0]))[:K])
    stray=[g for g in gaps if g not in keep]
    tgt={}
    for i,g in enumerate(keep):tgt[g]=0.30 if mk[i]=='...' else 0.34
    out=[];k=a
    for g in gaps:
        out.append(x[k*H:g[0]*H]);L=int((tgt.get(g,0.05))*SR);seg=x[g[0]*H:g[1]*H]
        out.append(seg[:L] if len(seg)>=L else np.concatenate([seg,np.zeros(L-len(seg))]));k=g[1]
    out.append(x[k*H:b*H]);y=np.concatenate(out)
    y=np.concatenate([np.zeros(int(.02*SR)),y,np.zeros(int(.05*SR))])
    f=480;y[:f]*=np.linspace(0,1,f);y[-f:]*=np.linspace(1,0,f)
    return y,len(keep)<K,sum((g[1]-g[0])*H/SR for g in stray),len(stray)
res={}
for n,t in sorted(txt.items()):
    mk=marks(t);K=len(mk);s=len(re.findall(SYL,re.sub(r'<\w+>','',t)));best=None
    import os
    for k in [k for k in range(1,7) if os.path.exists(f'p3/raw/y{n:02d}_{k}.wav')]:
        x,_=sf.read(f'p3/raw/y{n:02d}_{k}.wav');x=x.astype(float)
        y,miss,sd,sn=proc(x,K,mk);a=y[np.abs(y)>.02];y=np.clip(y*0.115/np.sqrt(np.mean(a**2)),-.98,.98)
        sf.write('tmp.wav',y,SR);o=f'p3/proc/y{n:02d}_{k}.wav'
        subprocess.run(['ffmpeg','-v','error','-y','-i','tmp.wav','-af','atempo=1.10','-ar','48000',o],check=True)
        d=sf.info(o).duration;tc=subprocess.run(['python3','/mnt/project-files/naad-katha-skills/voice/tonecheck.py',o],capture_output=True,text=True).stdout
        sc=(2 if miss else 0)+sd*3+(1 if 'FLAG' in tc else 0)
        r=dict(k=k,sps=round(s/d,2),miss=miss,stray_s=round(sd,2),stray_n=sn,tone='FLAG' if 'FLAG' in tc else 'ok',score=round(sc,2))
        res.setdefault(n,[]).append(r)
    res[n].sort(key=lambda r:r['score']);print(n,K,res[n][0],'| alts',[(r['k'],r['score']) for r in res[n][1:]])
json.dump(res,open('p3/pick.json','w'))
