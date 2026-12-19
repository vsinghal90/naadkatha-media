import json,soundfile as sf,numpy as np,subprocess
tl=json.load(open('/home/user/ad/c13/tl.json')); TOT=tl['TOT']; sr=48000
out=np.zeros(int((TOT+1)*sr)); prev=0; log=[]; lines=tl['lines']
for i,(s,l,k) in enumerate(lines):
    x,_=sf.read(f'tight/{k}.wav'); d=len(x)/sr
    nxt=lines[i+1][0] if i+1<len(lines) else TOT-0.3
    st=max(s,prev+0.06); room=nxt-st; sp=1.0
    if d>room: sp=min(1.12,d/room)
    if sp>1.001:
        subprocess.run(['ffmpeg','-y','-v','error','-i',f'tight/{k}.wav','-af',f'atempo={sp:.3f}','-ar','48000','-ac','1','/tmp/_e.wav']); x,_=sf.read('/tmp/_e.wav')
    a=int(st*sr); out[a:a+len(x)]+=x; prev=st+len(x)/sr
    log.append([k,st,prev])
sf.write('voice_en.wav',out[:int(TOT*sr)],sr); json.dump(log,open('place.json','w'))
