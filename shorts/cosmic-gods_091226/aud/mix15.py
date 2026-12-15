# v15 mix: music 6 dB under voice in pauses, ducked 3.5 dB more under speech; sfx layer; then loudness to -14.5 LUFS
import numpy as np, soundfile as sf, pyloudnorm as pyln
from scipy.ndimage import uniform_filter1d
SR=48000
v,_=sf.read('voice_eq.wav'); m,_=sf.read('score.wav'); s,_=sf.read('sfx.wav')
N=int(81.9*SR)
def fit(x): x=x if x.ndim==2 else np.stack([x,x],1); return np.pad(x,((0,max(0,N-len(x))),(0,0)))[:N]
v,m,s=fit(v),fit(m),fit(s)
meter=pyln.Meter(SR); Lv=meter.integrated_loudness(v); Lm=meter.integrated_loudness(m)
m*=10**(((Lv-6.0)-Lm)/20)
env=np.sqrt(uniform_filter1d(v.mean(1)**2,int(0.05*SR))); sp=(env>0.01).astype(float)
sp=uniform_filter1d(uniform_filter1d(sp,int(0.5*SR)),int(0.5*SR))  # smooth attack/release
m*=(10**(-2.0*sp/20))[:,None]
# widen music a little (Haas 12 ms on the right)
d=int(0.012*SR); m[:,1]=0.7*m[:,1]+0.3*np.concatenate([np.zeros(d),m[:-d,0]])
mix=v+m+s
L=meter.integrated_loudness(mix); mix*=10**((-14.5-L)/20)
sf.write('mix_v15_pre.wav',mix.astype('float32'),SR,subtype='FLOAT'); print('Lv',round(Lv,1),'Lm',round(Lm,1),'out LUFS',round(meter.integrated_loudness(mix),1))
