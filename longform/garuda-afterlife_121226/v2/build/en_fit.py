import json,subprocess,numpy as np,soundfile as sf
SR=44100;T=json.load(open('tl.json'));segs=T['segs'];segs_en=json.load(open('segs_en.json'))
FX={'D':'aresample=44100,rubberband=pitch=0.94:formant=preserved:pitchq=quality,bass=g=3:f=140,aecho=0.8:0.4:30:0.10','Y':'aresample=44100,rubberband=pitch=0.94:formant=preserved:pitchq=quality,bass=g=2:f=120,aecho=0.8:0.6:45:0.18','V':'aecho=0.8:0.5:35:0.12'}
N=int(T['total']*SR);out=np.zeros(N);ent=[]
for k,s in enumerate(segs):
    i,j,v=s['n'],s['j'],s['v'];src=f'rawen/l{i:02d}_{j}_{v}.mp3'
    slot=(segs[k+1]['start'] if k+1<len(segs) else T['total']-1)-s['start']-0.15
    af='silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.02,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.02,areverse'
    if v in FX: af+=','+FX[v]
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',src,'-af',af,'-ar','44100','-ac','1','/tmp/e.wav'],check=True)
    a,_=sf.read('/tmp/e.wav');d=len(a)/SR
    if d>slot:
        sp=min(1.3,d/slot);subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/e.wav','-af',f'atempo={sp:.3f}','/tmp/e2.wav'],check=True);a,_=sf.read('/tmp/e2.wav')
        if sp>=1.3: print('LONG',i,j,round(d,2),round(slot,2))
    st=int(s['start']*SR);e=min(N,st+len(a));out[st:e]+=a[:e-st]
    ent.append({'n':i,'j':j,'start':s['start'],'end':round(s['start']+len(a)/SR,3)})
out=out/np.abs(out).max()*0.89;sf.write('vo_en.wav',out,SR);json.dump(ent,open('tl_en.json','w'))
print('ok')
