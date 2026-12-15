import json,re,subprocess,numpy as np,soundfile as sf,sys
L=open('script_v2_hi.txt').read().strip().split('\n')[1:]
pick=json.load(open('pick.json')) if __import__('os').path.exists('pick.json') else {}; pick={int(k):v for k,v in pick.items()}
who={8:'baby',10:'baby'}
def syl(t): return len(re.findall(r'[क-हक़-य़](?!्)',t))+len(re.findall(r'[अ-औ]',t))
C=[];rep=[]
for i,t in enumerate(L,1):
    src=f"vo/{pick.get(i,f'l{i:02d}_0')}.wav"
    x,sr=sf.read(src); x=x if x.ndim==1 else x.mean(1)
    fr=int(sr*.01); e=np.array([np.sqrt(np.mean(x[k:k+fr]**2)) for k in range(0,len(x)-fr,fr)])
    th=max(e)*0.04; v=e>th
    s=np.argmax(v); en=len(v)-np.argmax(v[::-1])
    runs=[];k=s
    while k<en:
        if not v[k]:
            j=k
            while j<en and not v[j]: j+=1
            if j-k>=10: runs.append((k,j))
            k=j
        else:k+=1
    np_=t.count('...')+t.count('।')-(1 if t.rstrip().endswith('।') else 0)+t.count(',')
    keep=set(sorted(runs,key=lambda r:r[0]-r[1])[:max(0,np_)])
    out=[];prev=s
    for r in runs:
        out.append(x[prev*fr:r[0]*fr]); g=0.30 if r in keep else 0.06
        out.append(np.zeros(int(sr*g))); prev=r[1]
    out.append(x[prev*fr:en*fr+int(sr*.05)])
    y=np.concatenate(out); dur=len(y)/sr; rate=syl(t)/dur
    tgt=6.5; a=min(1.10,max(1.0,tgt/rate))
    sf.write('/tmp/p.wav',y,sr)
    subprocess.run(['ffmpeg','-v','0','-y','-i','/tmp/p.wav','-af',f'atempo={a:.3f}','-ar','44100',f'vo/n{i:02d}.wav'])
    d2=float(subprocess.check_output(['ffprobe','-v','0','-show_entries','format=duration','-of','csv=p=0',f'vo/n{i:02d}.wav']))
    C.append([f'n{i:02d}',who.get(i,'narrator'),t]); rep.append((i,round(rate,2),round(a,3),round(syl(t)/d2,2),round(d2,2)))
json.dump({"C":C},open('script.json','w'),ensure_ascii=False,indent=0)
for r in rep: print(r)
print('total',sum(r[4] for r in rep))
