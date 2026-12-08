# Voice stem + code-made tanpura bed, heartbeat, bells, wind; writes site/mix.mp3 + site/timeline.js
import json,os,subprocess,re,sys,numpy as np,soundfile as sf
from scipy.ndimage import uniform_filter1d
B=os.path.dirname(os.path.abspath(__file__)); VO=sys.argv[1]; OUT=sys.argv[2]; SR=44100
lines=open(f'{B}/script_v2_hi.txt',encoding='utf-8').read().strip().split('\n')[1:]
en=open(f'{B}/script_v2_en.txt',encoding='utf-8').read().strip().split('\n')[1:]
CH={1:'सवाल',2:'तीन ग्रंथ',9:'पहली रात',16:'महीने',26:'सातवाँ महीना',31:'याद',37:'वादा',48:'जन्म',59:'चार जगहें',69:'कथा'}
LONG={2,9,16,26,31,37,48,59,65,69,63,10,24}
tl=[];t=0.6;out=[np.zeros(int(.6*SR))]
for i,l in enumerate(lines,1):
    a,sr=sf.read(f'{VO}/k{i:02d}.wav'); assert sr==SR
    if a.ndim>1:a=a.mean(1)
    gap=1.3 if i in CH else (0.9 if i in LONG else 0.5)
    if i>1: out.append(np.zeros(int(gap*SR))); t+=gap
    tl.append({'n':i,'start':round(t,3),'end':round(t+len(a)/SR,3),'text':l,'en':en[i-1]}); out.append(a); t+=len(a)/SR
out.append(np.zeros(int(4*SR))); t+=4
v=np.concatenate(out); N=len(v)
T=np.arange(N)/SR; S=lambda n:tl[n-1]['start']; E=lambda n:tl[n-1]['end']
sa=130.81; rng=np.random.default_rng(7)
def pluck(f,dur=4.5):
    n=int(dur*SR); tt=np.arange(n)/SR; s=np.zeros(n)
    for h in range(1,16): s+=(1/h)**0.9*(1+0.6*np.sin(h*1.7))*np.exp(-tt*(0.35+0.09*h))*np.sin(2*np.pi*f*h*tt)
    return s*np.minimum(1,tt/0.01)
Pl=[pluck(f) for f in [sa*1.5,sa,sa,sa/2]]; bed=np.zeros(N+SR*6); t0=0
while t0<N/SR+2:
    for j in range(4):
        st=int((t0+j*1.25)*SR); p=Pl[j]; e=min(len(bed),st+len(p)); bed[st:e]+=p[:e-st]*(0.85 if j==3 else 0.6)
    t0+=5.0
bed=bed[:N]/np.abs(bed).max()
# low womb drone (filtered noise + sub) from line 9 to 58
dr=uniform_filter1d(rng.standard_normal(N),400)*6+0.4*np.sin(2*np.pi*55*T)
win=np.clip((T-S(9)+2)/4,0,1)*np.clip((S(59)-T)/3,0,1); bed+=dr*win*0.35
# heartbeat: lub-dub every 1.2 s from line 26 (consciousness) to 58, faint from 16
def thump(f=48,d=.12):
    n=int(d*SR); tt=np.arange(n)/SR; return np.sin(2*np.pi*f*tt*(1-tt*2))*np.exp(-tt*28)
hb=np.zeros(N); x=S(16)
while x<S(59):
    g=0.35 if x<S(26) else 0.8
    for off,a in [(0,1),(0.28,.65)]:
        st=int((x+off)*SR); th=thump(); e=min(N,st+len(th)); hb[st:e]+=th[:e-st]*a*g
    x+=1.2 if x<S(48) else 0.75

# v3 music arc: soft pad on Sa+Pa+Sa', gain follows the story
def padtone(f):
    ph=2*np.pi*f*T; return (np.sin(ph)+0.5*np.sin(2*ph+0.3)+0.25*np.sin(3*ph+1.1))*(1+0.003*np.sin(2*np.pi*0.21*T))
pd=(padtone(sa)+0.7*padtone(sa*1.5)+0.4*padtone(sa*2)+0.6*padtone(sa*1.003)+0.5*padtone(sa*1.5*0.997))
pd=uniform_filter1d(pd,30)
keys=[(0,.15),(S(9),.25),(S(26)-1,.3),(S(28),.7),(S(31),.55),(S(37),.65),(S(46),.8),(S(49),.95),(S(53)-0.9,1.1),(S(53)-0.8,0),(S(53),0),(S(53)+0.2,.6),(S(54),.25),(S(59),.15),(S(63),.3),(S(69),.55),(S(73),.75),(N/SR,0)]
pdg=np.interp(T,[k[0] for k in keys],[k[1] for k in keys]); pd*=pdg
pd/=np.abs(pd).max()
mus=np.zeros(N)
def put(sig,ts,g):
    st=int(ts*SR); e=min(N,st+len(sig))
    if 0<=st<N: mus[st:e]+=sig[:e-st]*g
def bell(dur=5.0):
    n=int(dur*SR); tt=np.arange(n)/SR; s=np.zeros(n)
    for r,a,d in [(1,1,.9),(2.76,.5,1.6),(5.4,.3,2.6),(8.9,.15,3.5)]: s+=a*np.exp(-tt*d)*np.sin(2*np.pi*sa*4*r*tt)
    return s*np.minimum(1,tt/0.003)
for k in CH: put(bell(),S(k)-1.0,0.08)
# wind of birth: rising filtered noise 48..56
w=rng.standard_normal(N); wl=uniform_filter1d(w,30)-uniform_filter1d(w,300)
wenv=np.clip((T-S(49)+1)/3,0,1)*np.clip((S(57)-T)/2,0,1)*(0.6+0.4*np.sin(T*1.3))
swell=np.exp(-((T-S(53))/1.2)**2)
mus+=wl*(wenv*0.5+swell*0.9)*3
# shimmer at promise lines and last line
def shimmer(dur=2.0):
    n=int(dur*SR); tt=np.arange(n)/SR; s=np.zeros(n)
    for j,f in enumerate([sa*8,sa*12,sa*16,sa*10]): s+=np.exp(-np.maximum(tt-0.14*j,0)*2.5)*np.sin(2*np.pi*f*tt)*(tt>0.14*j)
    return s*np.minimum(1,(dur-tt)/0.3)
for k in (32,40,42,45,53,70): put(shimmer(),S(k)+0.2,0.03)
env=uniform_filter1d(np.abs(v),int(.3*SR)); speak=uniform_filter1d((env>0.01).astype(float),int(.5*SR))>0
bed*=uniform_filter1d(np.where(speak,10**(-30/20),10**(-22/20)),int(.4*SR))
hb*=10**(-20/20); pd*=uniform_filter1d(np.where(speak,10**(-24/20),10**(-17/20)),int(.4*SR)); mus*=uniform_filter1d(np.where(speak,10**(-8/20),1.0),int(.15*SR))
fi=int(3*SR); dip=1-0.92*np.clip(1-np.abs(T-(S(53)-0.4))/0.45,0,1); amb=(bed+hb+mus+pd)*dip; amb[:fi]*=np.linspace(0,1,fi); amb[-fi:]*=np.linspace(1,0,fi)
SC=sys.argv[3] if len(sys.argv)>3 else None
if SC:
    import soundfile as _sf
    sc,_r=_sf.read(SC); sc=sc.mean(1) if sc.ndim>1 else sc
    sc=np.pad(sc,(0,max(0,N-len(sc))))[:N]; sc/=np.abs(sc).max()
    # smooth ducking (v7b): music rides at one level per spoken stretch, lifts only in pauses >=1.5 s, 0.8 s glides
    from scipy.signal import butter,sosfilt
    from scipy.ndimage import binary_closing,label
    H=int(.01*SR); spd=speak[::H]; spd=binary_closing(np.pad(spd,100),structure=np.ones(100))[100:-100]
    sp=np.repeat(spd,H)[:N]; sp=np.pad(sp,(0,N-len(sp)),mode='edge')
    bp=butter(4,[300,3400],'bandpass',fs=SR,output='sos'); W=int(.4*SR)
    ve=np.sqrt(np.maximum(uniform_filter1d(sosfilt(bp,v*0.92)**2,W),0))+1e-9
    base=(hb*0.5+mus*0.45)*dip
    scb=sosfilt(bp,sc)
    gdb=np.where(sp,-6.0,-3.0)
    gdb=uniform_filter1d(uniform_filter1d(gdb,int(.8*SR)),int(.8*SR))
    amb=base+sc*10**(gdb/20)*dip
    # steady trim: 3 s blocks, cut only where the voice would be <15 dB clear, 1.5 s glides (no pumping)
    ab=sosfilt(bp,amb); B=int(3*SR); trim=np.zeros(N)
    be_all=np.sqrt(np.maximum(uniform_filter1d(ab**2,W),0))+1e-9
    for st in range(0,N,B):
        j=np.arange(st,min(N,st+B),int(.1*SR)); vv=ve[j]; act=vv>0.02*ve.max()
        if act.sum()<3: continue
        marg=20*np.log10(vv[act]/be_all[j][act]); trim[st:st+B]=max(-24,min(0,np.percentile(marg,40)-11))
    from scipy.ndimage import minimum_filter1d
    tr=trim[::441]; tr=minimum_filter1d(tr,150); tr=uniform_filter1d(uniform_filter1d(tr,150),150)
    trim=np.interp(np.arange(N),np.arange(len(tr))*441,tr)
    amb*=10**(trim/20); amb[:fi]*=np.linspace(0,1,fi); amb[-fi:]*=np.linspace(1,0,fi)
    sf.write('/tmp/wv/bed_stem.wav',amb,SR); sf.write('/tmp/wv/voice_stem.wav',v*0.92,SR)
mix=v*0.92+amb; mix/=max(1,np.abs(mix).max()/0.97)
os.makedirs(OUT,exist_ok=True); sf.write('/tmp/wv/mix.wav',mix,SR)
m=subprocess.run(['ffmpeg','-hide_banner','-i','/tmp/wv/mix.wav','-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr
I=float(re.findall(r'I:\s+(-?[\d.]+) LUFS',m)[-1])
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/wv/mix.wav','-af',f'volume={-14-I:.2f}dB,alimiter=limit=0.89:level=disabled','-b:a','160k',f'{OUT}/mix.mp3'])
chap=[{'name':n,'start':S(k)} for k,n in CH.items()]
open(f'{OUT}/timeline.js','w',encoding='utf-8').write('window.TL='+json.dumps({'lines':tl,'total':round(t,2),'chapters':chap},ensure_ascii=False)+';\n')
print('total',round(t,1),'LUFS in',I)
