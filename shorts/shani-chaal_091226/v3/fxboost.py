import soundfile as sf, numpy as np, sys
K=float(sys.argv[1]); D=float(sys.argv[2])
b,sr=sf.read('bed_stem3.wav'); f,_=sf.read('fx.wav'); v,_=sf.read('voice_stem.wav')
t=np.arange(len(b))/sr
def dip(a,c,db,r=.5):
    k=10**(db/20); w=np.clip(np.minimum((t-(a-r))/r,((c+r)-t)/r),0,1); return 1-(1-k)*w
g=dip(39.2,52.8,D)
sh=lambda x,g: x*(g[:,None] if x.ndim>1 else g)
f2=f if f.ndim==b.ndim else (np.repeat(f[:,None],2,1) if b.ndim>1 else f.mean(1))
gf=dip(43.3,46.2,-5,.3)*((t>38)&(t<54))
b4=sh(b,g)+sh(f2,gf)*K
# Shani voice: stereo reverb tail 55.1-60.6
vv=v if v.ndim>1 else np.repeat(v[:,None],2,1)
seg=np.zeros(len(t)); m=(t>55.0)&(t<60.7); seg[m]=1
src=vv*seg[:,None]
rng=np.random.default_rng(1); L=int(1.8*sr)
irL=rng.standard_normal(L)*np.exp(-np.arange(L)/sr*3.8); irR=rng.standard_normal(L)*np.exp(-np.arange(L)/sr*3.8)
pd=int(.03*sr); irL=np.concatenate([np.zeros(pd),irL]); irR=np.concatenate([np.zeros(pd+int(.011*sr)),irR])
from scipy.signal import fftconvolve
wl=fftconvolve(src[:,0],irL)[:len(t)]; wr=fftconvolve(src[:,1],irR)[:len(t)]
wet=np.stack([wl,wr],1); wet*=0.28*np.sqrt((src**2).sum())/ (np.sqrt((wet**2).sum())+1e-9)
v2=vv+wet if v.ndim>1 else vv+wet
sf.write('bed_stem4.wav',b4,sr); sf.write('voice_stem4.wav',v2,sr); sf.write('mix_raw4.wav',v2+b4 if b4.ndim>1 else v2+b4[:,None],sr)
