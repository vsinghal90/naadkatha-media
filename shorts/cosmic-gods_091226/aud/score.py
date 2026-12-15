# Own score for "gods in the sky": tanpura drone, pads per act, damru hits, pulsar buzz (real 33.7 ms period), bells on reveals.
import numpy as np, soundfile as sf, json
SR=48000; TL=json.load(open('../vo/timeline.json')); TOT=TL['total']; N=int(TOT*SR); t=np.arange(N)/SR
L={l['n']:l for l in TL['lines']}; NN=lambda n:L[n]['start']; OLD={1:NN(1),2:NN(2),3:NN(3),4:NN(4),5:NN(4)+2,6:NN(4)+3.5,7:NN(5),8:NN(6),9:NN(7),10:NN(8),11:NN(11),12:61.3,13:66.6,14:NN(13),15:NN(14)}; T=lambda n:OLD[n]
out=np.zeros((N,2))
def add(x,start,pan=0.0,g=1.0):
    i=int(start*SR); x=x[:max(0,N-i)]
    out[i:i+len(x),0]+=x*g*(1-pan)*0.5*2**0.5; out[i:i+len(x),1]+=x*g*(1+pan)*0.5*2**0.5
def env(n,a,r): e=np.ones(n); A=int(a*SR); R=int(r*SR); e[:A]=np.linspace(0,1,A); e[-R:]=np.linspace(1,0,R); return e
f0=146.83 # D3 Sa
# tanpura: Pa Sa Sa Sa(low) plucks with rich harmonics, every 1.1 s cycle
def pluck(f,d=3.0):
    n=int(d*SR); tt=np.arange(n)/SR; x=sum((1/k**1.2)*np.sin(2*np.pi*f*k*tt*(1+0.0007*k))*np.exp(-tt*(0.8+0.25*k)) for k in range(1,14)); return x*np.minimum(1,tt*80)
seq=[f0*1.5/2,f0,f0,f0/2]
k=0; s=0.0
while s<77.29:
    add(pluck(seq[k%4]),s,pan=[-.3,.2,.3,-.1][k%4],g=0.03); s+=0.55; k+=1
# pads per act
def pad(freqs,dur,bright=1.0):
    n=int(dur*SR); tt=np.arange(n)/SR; x=np.zeros(n)
    for f in freqs:
        for d in (-0.15,0,0.17): x+=np.sin(2*np.pi*(f+d)*tt+np.random.rand()*6)*(1+0.3*np.sin(tt*0.3))
        x+=0.25*bright*np.sin(2*np.pi*2*f*tt)
    return x/len(freqs)*env(n,2.5,2.5)
np.random.seed(3)
#add(pad([f0,f0*1.2,f0*1.5],T(7)+0.5),0,g=0.05)                       # act 1: D minor colour
#add(pad([f0/2,f0*0.75,f0],T(11)-T(7)+1.0,0.5),T(7)-0.5,g=0.06)       # act 2: deep
#add(pad([f0,f0*1.26,f0*1.5,f0*2],TOT-T(11)+0.5,1.4),T(11)-0.3,g=0.055) # act 3: bright major
# pulsar buzz: click train at the real Crab period (33.7 ms), band-limited
def buzz(dur):
    n=int(dur*SR); x=np.zeros(n); P=int(0.0337*SR)
    click=np.exp(-np.arange(200)/25)*np.sin(np.arange(200)*0.9); 
    for i in range(0,n-200,P): x[i:i+200]+=click
    return x*env(n,0.3,0.8)

# damru hit: two-membrane drum + rattle
def dhak(p=1.0):
    n=int(0.6*SR); tt=np.arange(n)/SR; f=190*p*(1+0.6*np.exp(-tt*30))
    x=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt*9)+0.5*np.sin(2*np.pi*np.cumsum(f*1.48)/SR)*np.exp(-tt*12)
    x+=0.25*np.random.randn(n)*np.exp(-tt*25)
    from scipy.signal import butter,sosfilt
    x+=0.6*sosfilt(butter(2,[1100,2200],'bandpass',fs=SR,output='sos'),np.random.randn(n))*np.exp(-tt*90)  # v8 snap
    tail=np.zeros(int(1.6*SR)); tail[:n]=x; tt2=np.arange(len(tail))/SR
    sh=np.convolve(tail,np.random.randn(int(1.2*SR))*np.exp(-np.arange(int(1.2*SR))/SR*3.5)*0.02,mode='full')[:len(tail)]
    tail=tail+sh; tt3=np.arange(len(tail))/SR; tail[:]+=0.5*np.sin(2*np.pi*(40+30*np.exp(-tt3*8))*tt3)*np.exp(-tt3*3)
    ir=np.random.randn(int(2.4*SR))*np.exp(-np.arange(int(2.4*SR))/SR*2.6); ir/=np.sqrt(np.sum(ir**2))
    wet=np.convolve(tail,ir)[:len(tail)+int(2.4*SR)]; out_=np.zeros(len(wet)); out_[:len(tail)]+=tail; return out_+0.35*wet
# low boom on the damru shape reveal and the third sign
def boom(): n=int(2.5*SR); tt=np.arange(n)/SR; return np.sin(2*np.pi*(45+40*np.exp(-tt*6))*tt)*np.exp(-tt*1.6)
for b in [11.78, 2.64, T(7), T(11)]: add(boom(),b-0.15,g=0.22)
# bells on reveals
def bell(f):
    n=int(4*SR); tt=np.arange(n)/SR; return sum(a*np.sin(2*np.pi*f*r*tt)*np.exp(-tt*dk) for a,r,dk in [(1,1,1.2),(.5,2.76,2),(.3,5.4,3),(.2,8.9,4)])
for b,f in [(10.22,f0*4),(13.1,f0*3),(14.68,f0*2),(T(7)+0.3,f0*3),(43.6,f0*4),(49.4,f0*6),(50.5,f0*4),(53.3,f0*3),(T(10)+1.2,f0*3),(T(12),f0*4),(T(13)+3.2,f0*6),(T(14)+0.2,f0*4)]: add(bell(f),b,pan=0.2,g=0.08)
# whoosh when outer stars fly apart, riser into the third sign
def noise_sweep(dur,up=True):
    n=int(dur*SR); x=np.random.randn(n); from scipy.signal import butter,sosfilt
    y=np.zeros(n); seg=int(0.05*SR)
    for i in range(0,n,seg):
        fr=i/n if up else 1-i/n; sos=butter(2,[200+3000*fr,400+5000*fr],'bandpass',fs=SR,output='sos'); y[i:i+seg]=sosfilt(sos,x[i:i+seg])
    return y*env(n,dur*0.6,dur*0.3)
add(noise_sweep(2.4),T(9)+3.0,g=0.12); add(noise_sweep(2.0),T(11)-2.3,g=0.12)

# rising strings into the third sign, and a full bright chord drop on "भगवान का रूप"
def strings(freqs,dur,curve):
    n=int(dur*SR); tt=np.arange(n)/SR; x=np.zeros(n)
    for f in freqs:
        for d in (-0.4,0,0.45):
            ph=2*np.pi*(f+d)*tt+np.random.rand()*6; x+=sum(np.sin(k*ph)/k for k in range(1,8))*(1+0.004*np.sin(tt*5.5))
    from scipy.signal import butter,sosfilt
    x=sosfilt(butter(2,2600,'lowpass',fs=SR,output='sos'),x)
    return x/len(freqs)*curve(tt/dur)
#add(strings([f0,f0*1.5,f0*2,f0*2.4],T(11)-T(9)-0.3,lambda u:u**2*np.minimum(1,(1-u)*30)),T(9)+0.3,g=0.06)
#add(strings([f0,f0*1.26,f0*1.5,f0*2,f0*3],TOT-T(14)+0.3,lambda u:np.minimum(1,u*25)*np.maximum(0,1-u*0.85)),T(14)-0.1,g=0.07)
add(boom(),T(14)-0.15,g=0.25)

# halo reveal: sub rumble swell with a drop as the unseen halo appears
def rumble(dur):
    n=int(dur*SR); tt=np.arange(n)/SR; from scipy.signal import butter,sosfilt
    x=sosfilt(butter(2,90,'lowpass',fs=SR,output='sos'),np.random.randn(n))*6+np.sin(2*np.pi*38*tt)*0.6
    return x*np.minimum(1,tt/(dur*0.7))*np.minimum(1,(dur-tt)/0.4)
add(rumble(4.0),T(9)+1.8,g=0.35); add(boom(),T(9)+5.55,g=0.3)
# v7: rising sub-sweep under the dark-matter halo reveal (ears v6: audio bed static at 0:44-0:50)
def subsweep(dur):
    n=int(dur*SR); tt=np.arange(n)/SR; f=28+50*(tt/dur)**1.5; x=np.sin(2*np.pi*np.cumsum(f)/SR)
    from scipy.signal import butter,sosfilt
    air=sosfilt(butter(2,[300,1200],'bandpass',fs=SR,output='sos'),np.random.randn(n))*0.25*(tt/dur)**2
    return (x+air)*np.minimum(1,tt/(dur*0.8))*np.minimum(1,(dur-tt)/0.25)
add(subsweep(3.6),T(9)+1.9,g=0.22)
o,_=sf.read('orch.wav'); o=o[:N]
de=np.ones(len(o)); a0,a1,b0=int((T(14)+1.4)*SR),int((T(14)+2.2)*SR),int((T(15)+2.1)*SR); de[a0:a1]=np.linspace(1,0.55,a1-a0); de[a1:b0]=0.55; de[b0:b0+SR]=np.linspace(0.55,1,min(SR,len(o)-b0))
out[:len(o)]+=o*0.55*de[:,None]
# v7: clear the bed before the closing thap beats so each hit lands clean
d0,d1=int(77.24*SR),int(77.64*SR); duck=np.ones(N); d0=int(76.69*SR); duck[d0:d1]=np.linspace(1,0.45,d1-d0); duck[d1:]=np.linspace(0.45,0.3,N-d1); out*=duck[:,None]
for b,f in [(77.2,f0*2),(77.9,f0*3),(78.6,f0*4)]: add(bell(f),b,pan=0.1,g=0.12)
irl=np.random.randn(int(3.5*SR))*np.exp(-np.arange(int(3.5*SR))/SR*1.6); irl/=np.sqrt(np.sum(irl**2))
hall=np.convolve(dhak()[:int(0.8*SR)],irl)*0.5
add(boom(),77.15,g=0.22)
from scipy.signal import butter,sosfiltfilt
out=sosfiltfilt(butter(2,35,'highpass',fs=SR,output='sos'),out,axis=0)
out*=0.9/np.abs(out).max(); sf.write('score.wav',out.astype(np.float32),SR); print('ok',TOT)
