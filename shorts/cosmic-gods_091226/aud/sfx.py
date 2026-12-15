# v15 sound-design layer: shimmer risers into reveals, whooshes at scene changes, sparkle ticks on star points, sub swell under the dark-matter halo
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
SR=48000; DUR=81.9; out=np.zeros((int(DUR*SR),2)); rng=np.random.default_rng(7)
def put(sig,start,pan=0.0,g=1.0):
    i=int(start*SR); j=min(len(out),i+len(sig)); s=sig[:j-i]*g
    out[i:j,0]+=s*np.sqrt(0.5*(1-pan)); out[i:j,1]+=s*np.sqrt(0.5*(1+pan))
def bp(x,lo,hi): return sosfilt(butter(2,[lo,hi],btype='band',fs=SR,output='sos'),x)
def shimmer(d=1.1):
    n=int(d*SR); t=np.arange(n)/SR; e=(t/d)**2.2
    s=sum(np.sin(2*np.pi*f*(1+0.002*np.sin(2*np.pi*5*t+k))*t+k)/(1+k*0.6) for k,f in enumerate([2093,2637,3136,3951,4699]))
    nz=bp(rng.standard_normal(n),3000,9000)*0.5
    tail=np.exp(-np.maximum(t-d,0)); return (s*0.25+nz)*e
def ring(d=3.0):
    n=int(d*SR); t=np.arange(n)/SR; dry=sum(np.sin(2*np.pi*f*t)*np.exp(-t*(1.2+0.5*k))*(1-np.exp(-t*60)) for k,f in enumerate([523.25,784,1046.5]))*0.3
    ir=rng.standard_normal(int(1.8*SR))*np.exp(-np.arange(int(1.8*SR))/SR*3.0); wet=np.convolve(dry,ir)[:n]; wet/=np.abs(wet).max()+1e-9
    return 0.5*dry+0.25*wet
def whoosh(d=1.0):
    n=int(d*SR); t=np.arange(n)/SR; x=rng.standard_normal(n); y=np.zeros(n); seg=n//20
    for i in range(20):
        c=300+2500*np.sin(np.pi*i/20); a,b=i*seg,min(n,(i+1)*seg+seg)
        y[a:b]+=bp(x[a:b],c*0.6,c*1.6)*np.hanning(b-a)
    return y*np.sin(np.pi*t/d)**1.5
def tick(f=4200):
    n=int(0.6*SR); t=np.arange(n)/SR; f=f/2; return np.sin(2*np.pi*f*t)*np.exp(-t*9)*(1-np.exp(-t*200))*0.7
def subswell(d=3.2):
    n=int(d*SR); t=np.arange(n)/SR; return np.sin(2*np.pi*(38+6*t/d)*t)*np.sin(np.pi*t/d)**2
# reveals (time the thing appears)
for r,p in [(4.6,0),(10.22,0.3),(11.78,-0.3),(13.1,0.3),(14.68,-0.3),(16.85,0),(21.4,0),(28.0,0),(37.4,0),(46.6,-0.4),(49.3,0.4),(53.2,0),(61.3,0),(67.9,-0.3),(69.2,0.3),(72.4,0)]:
    put(shimmer(),r-1.1,p,0.10); put(ring(),r,p,0.09)
for w in [21.0,33.5,43.25,57.55,71.0]: put(whoosh(),w-0.55,0,0.16)
for k in range(7): put(tick(3600+k*180),50.4+k*0.09,-0.5+k*0.15,0.07)
for k in range(14): put(tick(3800+(k%5)*250),63.4+k*0.18,-0.4+(k%7)*0.12,0.05)
put(tick(5200),49.3,0.4,0.09)
put(subswell(),36.6,0,0.30); put(subswell(2.6),11.2,0,0.18); put(subswell(3.0),70.6,0,0.22)
sf.write('sfx.wav',out,SR); print('sfx peak',np.abs(out).max())
