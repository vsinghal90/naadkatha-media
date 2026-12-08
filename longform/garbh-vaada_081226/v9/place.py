import json,re,subprocess,numpy as np,soundfile as sf,os
SR=44100
tl=json.loads(re.sub(r'^window.TL=|;\s*$','',open('/tmp/wv/aud3/timeline.js',encoding='utf-8').read().strip()))
L=tl['lines'];N=int(tl['total']*SR)+SR
bed,_=sf.read('/tmp/wv/bed_stem.wav');N=len(bed)
v=np.zeros(N);rep=[]
for i,l in enumerate(L):
    n=l['n'];f=f'/tmp/wv/en/raw/k{n:02d}_e1.mp3'
    nxt=L[i+1]['start'] if i+1<len(L) else tl['total']-0.3
    win=nxt-l['start']-0.15
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f,'-af','silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse','-ar',str(SR),'-ac','1','/tmp/wv/en/t.wav'])
    a,_=sf.read('/tmp/wv/en/t.wav');d=len(a)/SR;k=1.0
    if d>win:
        k=d/win
        subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/wv/en/t.wav','-af',f'atempo={min(k,2):.4f}','/tmp/wv/en/t2.wav']);a,_=sf.read('/tmp/wv/en/t2.wav')
    st=int(l['start']*SR);a=a[:max(0,N-st)];a[:200]*=np.linspace(0,1,200)[:len(a[:200])];a[-400:]*=np.linspace(1,0,len(a[-400:]))
    v[st:st+len(a)]+=a/max(1e-6,np.abs(a).max())*0.5
    rep.append((n,round(d,2),round(win,2),round(k,2),l.get('en','')[:50]))
sf.write('/tmp/wv/en/voice_en.wav',v,SR)
for r in rep:
    if r[3]>1.0: print('FAST',r)
print('lines',len(rep),'max tempo',max(r[3] for r in rep))
