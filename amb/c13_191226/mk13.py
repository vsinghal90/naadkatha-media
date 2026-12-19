import numpy as np,soundfile as sf,subprocess,io,sys
W=sys.argv[1]; sr=sf.info(W+'vo.wav').samplerate; n=int(sf.info(W+'vo.wav').frames)
out=np.zeros(n)
def load(f):
    r=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout
    x=np.frombuffer(r,np.float32).astype(float); return x/(np.abs(x).max()+1e-9)
def put(x,t,g,dur=None,fade=0.3):
    if dur: x=x[:int(dur*sr)]
    x=x.copy(); fl=int(fade*sr)
    if fl and len(x)>fl: x[-fl:]*=np.linspace(1,0,fl)
    a=int(t*sr); b=min(n,a+len(x)); out[a:b]+=x[:b-a]*g
def hum(t0,t1,g,f0=55):
    tt=np.arange(int((t1-t0)*sr))/sr
    rot=0.6+0.4*np.sin(2*np.pi*5*tt)
    x=(np.sin(2*np.pi*f0*tt)+0.5*np.sin(2*np.pi*2*f0*tt+0.3)+0.25*np.sin(2*np.pi*3.01*f0*tt))*rot
    e=np.minimum(1,np.minimum(tt/0.4,(tt[-1]-tt)/0.6)); put(x/1.75*e,t0,g,fade=0)
import json
S={k:(a,d) for a,d,k in json.load(open(W+'tl.json'))['lines']}
st=lambda k:S[k][0]; ln=lambda k:S[k][1]
hum(0,st('n02'),0.22); put(load('1490.mp3'),0.05,0.35)
put(load('1343.mp3'),st('n02')+0.37*ln('n02')+0.5,0.30,dur=2.2)
put(load('3179.mp3'),st('n03')+0.6,0.30)
put(load('3109.mp3'),st('n04')+0.1,0.35)
put(load('3179.mp3'),st('n08')+0.8,0.25)
put(load('1347.mp3'),st('n09a')+0.66*ln('n09a'),0.30); put(load('1347.mp3'),st('n09a')+0.79*ln('n09a'),0.45)
put(load('1331.mp3'),st('n10'),0.20,dur=2.2)
hum(st('n11'),st('n11')+0.50*ln('n11'),0.18,62)
put(load('1489.mp3'),st('n11')+0.50*ln('n11')+0.1,0.30)
put(load('1343.mp3'),st('n11')+0.50*ln("n11")+1.35,0.40,dur=3.0)
put(load('1490.mp3'),st('n11')+0.90*ln('n11'),0.35)
hum(st('n12'),st('n13'),0.18); hum(st('n14'),st('n15'),0.12)
hum(st('n20'),st('n21'),0.15); put(load('3109.mp3'),st('n20')+1.0,0.25)
put(load('3109.mp3'),st('n23'),0.25)
sf.write(W+'sfx.wav',out,sr); print('sfx peak',np.abs(out).max())
