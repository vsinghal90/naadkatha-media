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
# chase: chakra hum + whoosh
hum(0,4.8,0.22); put(load('1490.mp3'),0.05,0.35); hum(7.6,11.5,0.22); put(load('1489.mp3'),7.6,0.3)
put(load('3179.mp3'),12.1,0.30)              # n03 sip
put(load('3109.mp3'),14.5,0.35)              # n04 worship bell
put(load('3179.mp3'),36.0,0.25)              # n08 sip
put(load('1347.mp3'),48.3,0.45)              # demoness appears
put(load('1331.mp3'),52.9,0.20,dur=2.4)      # fire around the king
put(load('1490.mp3'),55.1,0.35); hum(55.1,60.3,0.20,62)  # chakra released
put(load('1343.mp3'),60.3,0.40,dur=3.5)      # demoness burnt
hum(64.5,70.2,0.18); hum(77.5,87.4,0.12)     # chase across the worlds / a year
hum(116.9,118.9,0.15)                        # chakra goes calm (hum fades)
put(load('3109.mp3'),118.3,0.25)
put(load('3109.mp3'),134.8,0.25)             # closing prayer
sf.write(W+'sfx.wav',out,sr); print('sfx peak',np.abs(out).max())
