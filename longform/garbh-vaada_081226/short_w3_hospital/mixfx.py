import numpy as np,soundfile as sf,json,sys
from scipy.signal import butter,sosfilt,fftconvolve
RT,WD=float(sys.argv[1]),float(sys.argv[2])
sr=44100;TOT=75.26;N=int(TOT*sr)
s=open('timeline.js').read();TL=json.loads(s[s.index('{'):s.rindex('}')+1]);L={l['n']:l for l in TL['lines']}
v,_=sf.read('voice.wav');v=v[:N];m,_=sf.read('score_raw.wav');m=m.mean(1);m=np.pad(m,(0,max(0,N-len(m))))[:N]
def rms(x):return np.sqrt(np.mean(x**2)+1e-12)
VR=rms(v[np.abs(v)>0.01]);m=m/rms(m)*VR*10**(-17/20)
R=np.random.default_rng(1);fx=np.zeros(N)
def env(a,b,fi=.4,fo=.6):
    e=np.zeros(N);A,B=int(a*sr),int(b*sr);e[A:B]=1;fa=int(fi*sr);fb=int(fo*sr)
    e[A:A+fa]=np.linspace(0,1,fa);e[B-fb:B]=np.linspace(1,0,fb);return e
lp=butter(4,400,'low',fs=sr,output='sos');rt=sosfilt(lp,R.standard_normal(N));rt=rt/rms(rt)
fx+=rt*VR*10**(RT/20)*(env(0,9.3)+env(51,53.4)+env(71.4,73.5))
tt=np.arange(int(.09*sr))/sr;beep=np.sin(2*np.pi*1046*tt)*np.exp(-tt*25)
for a0,b0,g in [(0,9.0,1),(51,53.2,.5),(71.4,73.2,.4)]:
    k=0
    while True:
        t=np.ceil(a0*1.1)/1.1+k/1.1
        if t>=b0:break
        A=int(t*sr);fx[A:A+len(beep)]+=beep*(0.12 if t<2.6 else 0.035)*g;k+=1
hb=np.zeros(N);bt=np.arange(int(.12*sr))/sr;th=np.sin(2*np.pi*55*bt)*np.exp(-bt*30)
t=L[7]['start']-.5
while t<L[10]['start']:
    for d,g in [(0,1),(.28,.7)]:
        A=int((t+d)*sr);hb[A:A+len(th)]+=th*g
    t+=0.86
fx+=hb/np.max(np.abs(hb))*VR*10**(-14/20)*1.4*env(L[7]['start']-.5,L[10]['start']+.3,.8,.6)
bp=butter(2,[300,2500],'band',fs=sr,output='sos');w=sosfilt(bp,R.standard_normal(N));w=w/rms(w)
fx+=w*VR*10**(WD/20)*env(L[10]['start'],L[10]['end']+.6,1.4,.7)
ir=np.exp(-np.arange(int(1.2*sr))/sr*4)*R.standard_normal(int(1.2*sr))*0.03
fx=fx+fftconvolve(fx,ir)[:N]*0.5
f=np.ones(N);f[:int(.3*sr)]=np.linspace(0,1,int(.3*sr));f[-int(1.8*sr):]=np.linspace(1,0,int(1.8*sr))
bed=(m+fx)*f;sf.write('bed.wav',bed,sr)
y=v+bed;y=y/np.max(np.abs(y))*0.95;sf.write('mix.wav',y,sr)
