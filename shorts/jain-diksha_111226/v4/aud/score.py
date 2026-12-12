# Jain diksha score: tanpura drone (C# Sa), soft string pads per act, manjira + dhol in the procession, bells on reveals, rise to Mahavira, calm Aha.
import numpy as np, soundfile as sf, json
from scipy.signal import butter,sosfilt
SR=48000; TL=json.load(open('../vo/timeline.json')); TOT=TL['total']; N=int(TOT*SR)
L={l['n']:l for l in TL['lines']}; T=lambda n:L[n]['start']; TE=lambda n:L[n]['end']
out=np.zeros((N,2)); np.random.seed(4)
WK=json.load(open('../web/warp.json')); W=lambda x: float(np.interp(x,[a for a,b in WK],[b for a,b in WK]))
def add(x,start,pan=0.0,g=1.0):
    i=int(start*SR)
    if i<0: x=x[-i:]; i=0
    if i>=N: return
    x=x[:N-i]; out[i:i+len(x),0]+=x*g*(1-pan); out[i:i+len(x),1]+=x*g*(1+pan)
def env(n,a,r): e=np.ones(n); A=max(1,int(a*SR)); R=max(1,int(r*SR)); e[:A]=np.linspace(0,1,A); e[-R:]=np.minimum(e[-R:],np.linspace(1,0,R)); return e
f0=138.59
def pluck(f,d=3.0):
    n=int(d*SR); tt=np.arange(n)/SR; x=sum((1/k**1.2)*np.sin(2*np.pi*f*k*tt*(1+0.0007*k))*np.exp(-tt*(0.8+0.25*k)) for k in range(1,14)); return x*np.minimum(1,tt*80)
seq=[f0*1.5/2,f0,f0,f0/2]; s=0.0; k=0
while s<TOT-1: add(pluck(seq[k%4]),s,pan=[-.3,.2,.3,-.1][k%4],g=0.028); s+=0.6; k+=1
def pad(freqs,dur,bright=1.0):
    n=int(dur*SR); tt=np.arange(n)/SR; x=np.zeros(n)
    for f in freqs:
        for d in (-0.2,0,0.23): x+=np.sin(2*np.pi*(f+d)*tt+np.random.rand()*6)
        x+=0.3*bright*np.sin(2*np.pi*2*f*tt)
    x=sosfilt(butter(2,1800,'low',fs=SR,output='sos'),x); return x/len(freqs)*env(n,1.5,2.0)
Sa,Re,Ga,Ma,Pa,Dha,Ni=f0,f0*9/8,f0*5/4,f0*4/3,f0*3/2,f0*5/3,f0*15/8
acts=[(0,T(3),[Sa,Ga*0.995,Pa],0.6),(T(3),T(5),[Sa/2,Pa/2,Sa],0.8),(T(5),T(7),[Sa,Pa,Sa*2],1.4),(T(7),T(9),[Sa,Ga,Pa],1.0),
      (T(9),T(12),[Sa/2,Ma/2,Sa],0.8),(T(12),T(15),[Sa,Pa,Sa*2],1.0),(T(15),T(18),[Sa,Ga,Dha],1.0),(T(18),T(20),[Sa/2,Pa/2,Ga],0.8),(T(20),TOT,[Sa,Ga,Pa,Sa*2],1.6)]
for a,b,fr,br in acts: add(pad(fr,b-a+2.0,br),a-0.8,g=0.07)
# soft melody (bansuri-like sine with breath) on the hook and the Aha
def note(f,d):
    n=int(d*SR); tt=np.arange(n)/SR; vib=1+0.004*np.sin(2*np.pi*5.2*tt)*np.minimum(1,tt*3)
    x=np.sin(2*np.pi*np.cumsum(f*vib)/SR)+0.12*np.sin(2*np.pi*np.cumsum(2*f*vib)/SR)+0.05*np.random.randn(n)
    return sosfilt(butter(2,3000,'low',fs=SR,output='sos'),x)*env(n,0.08,0.25)
def phrase(st,notes,g=0.05):
    for f,d in notes: add(note(f*2,d),st,pan=0.15,g=g); st+=d
phrase(0.4,[(Pa,0.6),(Dha,0.4),(Pa,0.5),(Ga,0.7),(Re,0.5),(Sa,1.2)],0.045)
phrase(T(21)-0.3,[(Ga,0.6),(Pa,0.6),(Dha,0.8),(Sa*2,1.6),(Pa,1.4)],0.05)
# bells
def bell(f):
    n=int(4*SR); tt=np.arange(n)/SR; return sum(a*np.sin(2*np.pi*f*r*tt)*np.exp(-tt*dk) for a,r,dk in [(1,1,1.2),(.5,2.76,2),(.3,5.4,3),(.2,8.9,4)])
for b,f in [(T(2)+3.72,Sa*4),(T(3)+3.0,Pa*2),(T(6),Sa*4),(T(10),Sa*6),(T(13),Pa*2),(T(18)+2.6,Sa*4),(T(20)+5.82,Sa*4),(T(20)+5.82,Pa*4)]: add(bell(f),b,pan=0.2,g=0.07)
# fists: soft low thuds on each of five counts (sTree fist times 3.0..5.2 s after line 9)
def thud(p=1.0):
    n=int(0.7*SR); tt=np.arange(n)/SR; x=np.sin(2*np.pi*(70*p+60*np.exp(-tt*20))*tt)*np.exp(-tt*7)
    x+=0.35*sosfilt(butter(2,[400*p,1400*p],'bandpass',fs=SR,output='sos'),np.random.randn(n))*np.exp(-tt*35)
    x+=0.9*np.sin(2*np.pi*48*tt)*np.exp(-tt*9)
    return x
for k,p in enumerate([1.0,0.93,1.07,0.97,0.88]): add(thud(p),W([43.05,43.6,44.1,44.65,45.15][k]),pan=(k-2)*0.08,g=0.25+0.02*k)
# procession: dhol + manjira
def dhol(lo=True):
    n=int(0.4*SR); tt=np.arange(n)/SR; f=(90 if lo else 220)*(1+0.5*np.exp(-tt*30)); return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt*(8 if lo else 16))
def manj():
    n=int(0.5*SR); tt=np.arange(n)/SR; x=sum(np.sin(2*np.pi*f*tt) for f in (3150,4410,5620,7130)); return x*np.exp(-tt*9)*0.25
b=T(8)-0.2; beat=0.36
while b<TE(8)+0.3:
    k=int(round((b-T(8))/beat)); add(dhol(k%4!=2),b,pan=-.2,g=0.16); 
    if k%2==0: add(manj(),b,pan=.3,g=0.10)
    b+=beat
def pulse(d,f,rate):
    n=int(d*SR); tt=np.arange(n)/SR; x=np.sin(2*np.pi*f*tt)+0.4*np.sin(2*np.pi*f*2*tt); return x*(0.55+0.45*np.sin(2*np.pi*rate*tt))*env(n,1.2,0.8)*np.linspace(.5,1,n)
add(pulse(6.0,f0/2,1.6),T(9)+0.5,g=0.06)
# bansuri motif on the gods' descent and before Mahavira
phrase(T(5)-0.4,[(Sa,0.4),(Re,0.3),(Ga,0.4),(Pa,0.6),(Dha,0.3),(Pa,0.5)],0.035)
phrase(T(20)+3.2,[(Pa,0.4),(Dha,0.4),(Sa*2,0.6),(Re*2,0.5),(Sa*2,1.0)],0.045)
# foley: pluck snaps on each fist, whoosh into the time tunnel, rain + thunder under the storm
def snap():
    n=int(0.12*SR); tt=np.arange(n)/SR; return sosfilt(butter(2,[1800,6000],'bandpass',fs=SR,output='sos'),np.random.randn(n))*np.exp(-tt*60)
for k,x_ in enumerate([43.05,43.6,44.1,44.65,45.15]): add(snap(),W(x_)-0.04,pan=(k-2)*0.1,g=0.34)
def whoosh(d):
    n=int(d*SR); tt=np.arange(n)/SR; x=np.random.randn(n); out_=np.zeros(n); 
    for a in range(0,n,2400):
        fc=300+2500*(a/n); seg=sosfilt(butter(2,[fc*.7,fc*1.3],'bandpass',fs=SR,output='sos'),x[a:a+2400]); out_[a:a+len(seg)]=seg
    return out_*np.sin(np.pi*tt/d)**2
add(whoosh(2.2),W(11.1),g=0.10)
rn=int(2.6*SR); rain=sosfilt(butter(2,[800,7000],'bandpass',fs=SR,output='sos'),np.random.randn(rn))*env(rn,0.5,1.0)
add(rain,W(102.95),g=0.05)
def thunder(): n=int(2.0*SR); tt=np.arange(n)/SR; return sosfilt(butter(2,180,'low',fs=SR,output='sos'),np.random.randn(n))*np.exp(-tt*2.2)*np.minimum(1,tt*20)
add(thunder(),W(103.3),g=0.35)
# singing-bowl tones as each vow icon appears
def bowl(f):
    n=int(2.5*SR); tt=np.arange(n)/SR; return (np.sin(2*np.pi*f*tt)+0.5*np.sin(2*np.pi*f*2.71*tt)*np.exp(-tt*2))*np.exp(-tt*1.3)*(1+0.15*np.sin(2*np.pi*4*tt))*np.minimum(1,tt*200)
for k,x_ in enumerate([62.35,63.8,64.5,65.9,66.85]): add(bowl([Sa*2,Re*2,Ga*2,Pa*2,Dha*2][k]),W(x_)-0.1,pan=(k-2)*0.15,g=0.035)
# storm + riser into Mahavira, boom on the name
def noise(d,lo,hi): n=int(d*SR); return sosfilt(butter(2,[lo,hi],'bandpass',fs=SR,output='sos'),np.random.randn(n))*env(n,0.6,1.0)
add(noise(3.0,200,1800),T(20)+2.0,g=0.05)
def boom(): n=int(2.5*SR); tt=np.arange(n)/SR; return np.sin(2*np.pi*(45+40*np.exp(-tt*6))*tt)*np.exp(-tt*1.6)
for b_ in [T(3)+0.1]: add(boom(),b_,g=0.25)
def braam(d=4.0):
    n=int(d*SR); tt=np.arange(n)/SR; x=sum(np.sin(2*np.pi*f*tt+np.random.rand()*6)*(1/(i+1)) for i,f in enumerate([f0/4,f0/4*1.003,f0/2,f0/2*1.5]))
    x=np.tanh(1.6*x)*np.exp(-tt*0.7)*np.minimum(1,tt*30); return sosfilt(butter(2,900,'low',fs=SR,output='sos'),x)
add(braam(),T(20)+5.82,g=0.20); add(boom(),T(20)+5.82,g=0.22)
# Duck the music a bit under character lines (near-silent under vow), tail fade
dk=np.ones(N)
for n_,lv in ((13,0.45),(6,0.7),(21,0.8),(14,0.75)):
    a,b2=int((T(n_)-0.3)*SR),int((TE(n_)+0.2)*SR); dk[a:b2]=lv
dk=np.convolve(dk,np.ones(4800)/4800,mode='same'); out*=dk[:,None]
fo=int(1.5*SR); out[-fo:]*=np.linspace(1,0,fo)[:,None]
out/=np.abs(out).max()*1.05; sf.write('score.wav',out,SR); print('score',TOT)
