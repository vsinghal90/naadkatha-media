import json,numpy as np,soundfile as sf,sys
SR=48000; T=json.load(open('timeline.json')); N=int(T['total']*SR)
VOD=sys.argv[1] if len(sys.argv)>1 else 'vo/vo'; OUT=sys.argv[2] if len(sys.argv)>2 else 'mix'
v=np.zeros(N)
for l in T['lines']:
    y,_=sf.read(f'{VOD}/{l["n"]:02d}.wav'); a=int(l['start']*SR); y=y[:N-a]; v[a:a+len(y)]+=y
m,_=sf.read('score.wav'); m=m.mean(1) if m.ndim>1 else m; m=np.pad(m,(0,max(0,N-len(m))))[:N]
m=m/ (np.sqrt(np.mean(m**2))+1e-9)*0.05
# voice-active mask with 1.2 s hold, then glide
H=480; k=N//H; act=np.abs(v[:k*H]).reshape(k,H).max(1)>0.01
hold=int(1.2*SR/H); a2=act.copy()
for i in np.where(act)[0]: a2[i:i+hold]=True; a2[max(0,i-8):i]=True
g=np.where(a2,10**(-15/20),10**(-3/20)).astype(float)
# glide 0.25 s
w=int(0.25*SR/H); g=np.convolve(g,np.ones(w)/w,mode='same'); g=np.repeat(g,H); g=np.pad(g,(0,N-len(g)),mode='edge')
bed=m*g; mix=v*1.0+bed
mix=mix/np.max(np.abs(mix))*0.89
sf.write(f'{OUT}.wav',mix,SR); sf.write(f'{OUT}_voice.wav',v,SR); sf.write(f'{OUT}_bed.wav',bed,SR)
print('done',len(mix)/SR)
