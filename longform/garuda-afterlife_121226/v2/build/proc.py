import json,subprocess,soundfile as sf,numpy as np,re,sys
segs=json.load(open('segs.json'))
SR=44100
def syl(s):
    s=re.sub(r'[^ऀ-ॿ]','',s)
    return len(re.findall(r'[अ-औक-हक़-य़]',s))  # consonants+vowels ~ aksharas
FX={'D':'aresample=44100,rubberband=pitch=0.94:formant=preserved:pitchq=quality,bass=g=3:f=140,aecho=0.8:0.4:30:0.10','Y':'aresample=44100,rubberband=pitch=0.94:formant=preserved:pitchq=quality,bass=g=2:f=120,aecho=0.8:0.6:45:0.18','V':'aecho=0.8:0.5:35:0.12'}
TEMPO=float(sys.argv[1]) if len(sys.argv)>1 else 1.0
tot_s=0;tot_d=0
for i,j,v,s in segs:
    src=f'raw/l{i:02d}_{j}_{v}.mp3';dst=f'wav/l{i:02d}_{j}.wav'
    af='silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.02,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.02,areverse'
    if v in FX: af+=','+FX[v]
    if v=='N' and TEMPO!=1: af+=f',atempo={TEMPO}'
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',src,'-af',af,'-ar','44100','-ac','1',dst],check=True)
    a,_=sf.read(dst);d=len(a)/SR
    # compress long internal pauses: measure gaps
    if v=='N': tot_s+=syl(s);tot_d+=d
print('narrator syl/s',round(tot_s/tot_d,2),'dur',round(tot_d,1))
# pass 2: cap internal pauses at 0.30 s for all segments
def cap(a,thr=0.012,maxgap=0.30,win=0.02):
    n=int(win*SR);env=np.sqrt(np.convolve(a*a,np.ones(n)/n,'same'));q=env<thr
    out=[];i=0;N=len(a)
    while i<N:
        if q[i]:
            j=i
            while j<N and q[j]: j+=1
            g=j-i
            keep=min(g,int(maxgap*SR)) if g>int(0.12*SR) else g
            h=keep//2;out.append(a[i:i+h]);out.append(a[j-(keep-h):j]);i=j
        else:
            j=i
            while j<N and not q[j]: j+=1
            out.append(a[i:j]);i=j
    return np.concatenate(out)
tot_s=0;tot_d=0
for i,j,v,s in segs:
    dst=f'wav/l{i:02d}_{j}.wav';a,_=sf.read(dst);a=cap(a);sf.write(dst,a,SR)
    if v=='N': tot_s+=syl(s);tot_d+=len(a)/SR
print('after cap syl/s',round(tot_s/tot_d,2),'dur',round(tot_d,1))
