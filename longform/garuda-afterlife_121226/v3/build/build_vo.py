import json,subprocess,numpy as np,soundfile as sf
from proc_cap import cap
SR=44100
FX={'D':'aresample=44100,rubberband=pitch=0.94:formant=preserved:pitchq=quality,bass=g=3:f=140,aecho=0.8:0.4:30:0.10','Y':'aresample=44100,rubberband=pitch=0.94:formant=preserved:pitchq=quality,bass=g=2:f=120,aecho=0.8:0.6:45:0.18','V':'aecho=0.8:0.5:35:0.12'}
TRIM='silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.02,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.02,areverse'
def proc(src,v,tempo=1.0):
    af=TRIM+(','+FX[v] if v in FX else '')+(f',atempo={tempo}' if tempo!=1 else '')
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',src,'-af',af,'-ar','44100','-ac','1','/tmp/p.wav'],check=True)
    a,_=sf.read('/tmp/p.wav');return cap(a)
v1=json.load(open('/home/user/nk/longform/garuda-afterlife_121226/v1/build/tl.json'))
old,_=sf.read('vo_v1.wav')
ref=[];seg={}
n_=441;env=np.sqrt(np.convolve(old*old,np.ones(n_)/n_,'same'))[::n_]
for s in v1['segs']:
    k=(s['n'],s['j']);dur=s['end']-s['start']
    lo=int((s['start']-0.6)*100);hi=int((s['start']+0.2)*100);on=None
    for i in range(lo,hi):
        if env[i]>0.01 and not (env[i-15:i]>0.01).any(): on=i/100;break
    if on is None: print('NO ONSET',k);on=s['start']-0.08
    a=old[int((on-0.02)*SR):int((on+dur+0.04)*SR)];seg[k]=a
    if s['v']=='N':ref.append(np.sqrt(np.mean(a**2)))
R=np.median(ref)
def norm(a): return a*R/np.sqrt(np.mean(a**2))
seg[(2,0)]=norm(proc('raw/l02_0_N.mp3','N',1.05))
for n,j,v in [(31,1,'D'),(32,0,'D'),(53,1,'Y'),(54,0,'Y')]:
    a=proc(f'raw/l{n:02d}_{j}_{v}.mp3',v);seg[(n,j)]=norm(a)*0.95
F='/mnt/project-files/naad-katha-builds/garuda-afterlife-longform_121226/'
HI=open(F+'script_v2_hi.txt',encoding='utf-8').read().strip().split('\n')[1:]
EN=open(F+'script_v2_en.txt',encoding='utf-8').read().strip().split('\n')[1:]
segs=json.load(open('segs.json'))
CH={5,8,16,24,29,33,38,46,53}
LONG={2,4,7,11,13,15,22,23,28,32,36,37,41,45,49,52,54,55}
out=[np.zeros(int(.6*SR))];t=.6;tl=[];segt=[]
for n in range(1,len(HI)+1):
    if n>1:
        g=(1.25 if n in CH else (0.7 if n in LONG else 0.42))+{20:0.35,47:1.2}.get(n,0);out.append(np.zeros(int(g*SR)));t+=g
    st=t
    ss=[s for s in segs if s[0]==n]
    for k,(i,j,v,s) in enumerate(ss):
        if k: out.append(np.zeros(int(.3*SR)));t+=.3
        a=seg[(i,j)];segt.append({'n':i,'j':j,'v':v,'start':round(t,3),'end':round(t+len(a)/SR,3)});out.append(a);t+=len(a)/SR
    tl.append({'n':n,'start':round(st,3),'end':round(t,3),'text':HI[n-1],'en':EN[n-1]})
out.append(np.zeros(int(4.5*SR)));t+=4.5
v=np.concatenate(out);v=v/np.abs(v).max()*0.89
sf.write('vo_hi.wav',v,SR)
json.dump({'lines':tl,'segs':segt,'total':round(t,3)},open('tl.json','w'),ensure_ascii=False)
open('timeline.js','w').write('window.TL='+json.dumps({'lines':tl,'total':round(t,3)},ensure_ascii=False)+';')
print('total',round(t,1),'line2',tl[1])
