import numpy as np,soundfile as sf,json
from scipy.signal import butter,sosfilt,fftconvolve
sr=44100
s=open('timeline.js').read();TL=json.loads(s[s.index('{'):s.rindex('}')+1]);L={l['n']:l for l in TL['lines']};TOT=TL['total'];N=int(TOT*sr)
v,_=sf.read('voice.wav');v=np.pad(v,(0,max(0,N-len(v))))[:N];m,_=sf.read('score_raw.wav');m=m.mean(1);m=np.pad(m,(0,max(0,N-len(m))))[:N]
def rms(x):return np.sqrt(np.mean(x**2)+1e-12)
VR=rms(v[np.abs(v)>0.01]);m=m/rms(m[int(2*sr):])*VR*10**(-18/20)
R=np.random.default_rng(1);fx=np.zeros(N)
def env(a,b,fi=.4,fo=.6):
    e=np.zeros(N);A,B=int(a*sr),min(N,int(b*sr));e[A:B]=1;fa=int(fi*sr);fb=int(fo*sr)
    e[A:A+fa]=np.linspace(0,1,fa);e[B-fb:B]=np.linspace(1,0,fb);return e
noise=R.standard_normal(N)
lp=butter(4,350,'low',fs=sr,output='sos');rush=sosfilt(lp,noise);rush/=rms(rush)
fx+=rush*VR*10**(-20/20)*(env(0,2.6,.05,.5)+env(L[12]['start'],L[12]['end']+.3,.3,.4))
bt=np.arange(int(.12*sr))/sr;th=np.sin(2*np.pi*55*bt)*np.exp(-bt*30);hb=np.zeros(N);t=L[5]['start']
while t<L[6]['start']:
    for d,g in [(0,1),(.28,.7)]:
        A=int((t+d)*sr);hb[A:A+len(th)]+=th*g
    t+=.86
fx+=hb/np.max(np.abs(hb))*VR*10**(-12/20)*1.4
bp=butter(2,[300,2500],'band',fs=sr,output='sos');w=sosfilt(bp,noise);w/=rms(w)
mod=1+.5*np.sin(2*np.pi*.35*np.arange(N)/sr)
fx+=w*mod*VR*10**(-27/20)*env(L[14]['ph'][1][1]-.3,L[16]['end'],.8,1.0)
fx+=w*VR*10**(-29/20)*env(L[15]['ph'][1][1]-.05,L[15]['ph'][1][1]+.9,.05,.8)
ir=np.exp(-np.arange(int(1.2*sr))/sr*4)*R.standard_normal(int(1.2*sr))*0.03
fx=fx+fftconvolve(fx,ir)[:N]*0.5
f=np.ones(N);f[-int(1.8*sr):]=np.linspace(1,0,int(1.8*sr))
bed=(m+fx)*f;sf.write('bed.wav',bed,sr)
y=v+bed;y=y/np.max(np.abs(y))*0.95;sf.write('mix.wav',y,sr)
# margin check: bed under voice in 3 s blocks
for a in np.arange(0,TOT-3,3):
    A,B=int(a*sr),int((a+3)*sr);vv=v[A:B];
    if rms(vv)>VR*.3: 
        mg=20*np.log10(rms(vv)/rms(bed[A:B]))
        if mg<12: print('LOW MARGIN',round(a,1),round(mg,1))
print('ok')
