import sys,subprocess,numpy as np,os,glob
import soundfile as sf
def proc(src,dst,cap=0.28,tempo=1.10):
    x,sr=sf.read(src); x=x if x.ndim==1 else x.mean(1)
    fr=int(0.01*sr); n=len(x)//fr; e=np.array([np.sqrt(np.mean(x[i*fr:(i+1)*fr]**2)) for i in range(n)])
    th=max(10**(-40/20), e.max()*10**(-38/20)); v=e>th
    idx=np.where(v)[0]
    if len(idx)==0: return
    a,b=idx[0],idx[-1]+1; out=[];i=a
    while i<b:
        if v[i]: j=i
        else:
            j=i
            while j<b and not v[j]: j+=1
            L=j-i; keep=min(L,int(cap*100))
            out.append(x[i*fr:(i+keep//2)*fr]); out.append(x[(j-(keep-keep//2))*fr:j*fr]); i=j; continue
        while j<b and v[j]: j+=1
        out.append(x[i*fr:j*fr]); i=j
    y=np.concatenate(out); y=np.concatenate([np.zeros(int(.03*sr)),y,np.zeros(int(.05*sr))])
    sf.write('/tmp/p.wav',y,sr)
    subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/p.wav','-af',f'atempo={tempo}','-ar','24000',dst],check=True)
for tk in ('t1','t2'):
    os.makedirs(f'p_{tk}/vo',exist_ok=True)
    for f in glob.glob(f'g_{tk}/vo/*.wav'): proc(f,f'p_{tk}/vo/'+os.path.basename(f))
    subprocess.run(['cp',f'g_{tk}/script.json',f'p_{tk}/'])
