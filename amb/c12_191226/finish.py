import sys,json,subprocess,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt
from scipy.ndimage import uniform_filter1d
from PIL import Image,ImageDraw,ImageFont,ImageFilter
W=sys.argv[1]; tl=json.load(open(W+'tl.json')); TOT=tl['TOT']; st={k:(a,b) for a,b,k in tl['lines']}
# ---- mix: per-phrase bed gain, target 13 dB
v,sr=sf.read(W+'vo.wav'); m,_=sf.read(W+'score.wav')
v=v if v.ndim==1 else v.mean(1); m=m if m.ndim==1 else m.mean(1); n=len(v)
m=np.pad(m,(0,max(0,n-len(m))))[:n]
s=np.zeros(n)
import os
if os.path.exists(W+'sfx.wav'):
    s,_=sf.read(W+'sfx.wav'); s=s if s.ndim==1 else s.mean(1); s=np.pad(s,(0,max(0,n-len(s))))[:n]
MUS=float(sys.argv[2]) if len(sys.argv)>2 else 0.6
bed=m*MUS+s
sos=butter(2,[300,4000],'bandpass',fs=sr,output='sos'); vf=sosfilt(sos,v); bf=sosfilt(sos,bed)
env=uniform_filter1d(np.abs(v),int(0.05*sr)); on=env>env.max()*0.03
e=np.flatnonzero(np.diff(np.r_[0,on.astype(int),0])); ph=[]
for a,c in zip(e[::2],e[1::2]):
    if ph and a-ph[-1][1]<0.3*sr: ph[-1][1]=c
    else: ph.append([a,c])
ph=[p for p in ph if p[1]-p[0]>0.3*sr]
db=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9)
gains=[(a,c,min(1.0,10**((db(vf[a:c])-db(bf[a:c])-13.5)/20))) for a,c in ph]
pts=[(0,gains[0][2])]
for i,(a,c,gi) in enumerate(gains):
    pa=max(0,a-int(0.12*sr)); pc=min(n,c+int(0.12*sr)); pts+=[(pa,gi),(pc,gi)]
    if i+1<len(gains):
        nx=gains[i+1]
        if (nx[0]-c)/sr<1.2: pts+=[(pc+1,min(gi,nx[2])),(max(pc+2,nx[0]-int(0.12*sr)),min(gi,nx[2]))]
pts+=[(n-1,1.0)]; pts=sorted(pts)
g=np.interp(np.arange(n),[p[0] for p in pts],[p[1] for p in pts]); g=uniform_filter1d(g,int(0.08*sr))
bed2=bed*g; sf.write(W+'bed_stem.wav',bed2,sr); sf.write(W+'voice_stem.wav',v,sr); sf.write(W+'mix_raw.wav',v+bed2,sr)
subprocess.run(['ffmpeg','-y','-v','error','-i',W+'mix_raw.wav','-af','highpass=f=40,loudnorm=I=-15:TP=-1.5:LRA=11,aresample=48000','-ar','48000',W+'mix.wav'],check=True)
r=subprocess.run(['python3','/mnt/project-files/naad-katha-skills/voice/voice_margin.py',W+'voice_stem.wav',W+'bed_stem.wav','10'],capture_output=True,text=True); print(r.stdout.strip().splitlines()[-1])
# ---- captions
CAP=json.load(open(W+'captions.json'))
F=ImageFont.truetype('/home/user/ad/fonts/Hind-Bold.ttf',84,layout_engine=ImageFont.Layout.RAQM)
inp=['-i',W+'v.mp4','-i',W+'mix.wav']; flt=[]; last='0:v'; k=0
for row in CAP:
    key,txt,gold,y=row[:4]; a,b=st[key]; lines=txt.split('|')
    im=Image.new('RGBA',(1080,400),(0,0,0,0)); d=ImageDraw.Draw(im)
    hs=[];ws=[]
    for ln in lines:
        bb=d.textbbox((0,0),ln,font=F); ws.append(bb[2]-bb[0]); hs.append(bb[3]-bb[1])
    H=sum(hs)+30*(len(lines)-1); y0=(400-H)//2
    sh=Image.new('RGBA',(1080,400),(0,0,0,0)); ds=ImageDraw.Draw(sh)
    yy=y0
    for ln,w,h in zip(lines,ws,hs):
        ds.rounded_rectangle(((1080-w)//2-30,yy-10,(1080+w)//2+30,yy+h+40),radius=30,fill=(0,0,0,120)); yy+=h+30
    sh=sh.filter(ImageFilter.GaussianBlur(14)); im=Image.alpha_composite(im,sh); d=ImageDraw.Draw(im); yy=y0
    for ln,w,h in zip(lines,ws,hs):
        d.text(((1080-w)//2,yy-10),ln,font=F,fill=(255,200,60) if gold else (255,255,255),stroke_width=4,stroke_fill=(20,10,0)); yy+=h+30
    pf=W+f'cap{k:02d}.png'; im.save(pf); inp+=['-i',pf]
    t0=a+(row[4]*b if len(row)>4 else (0.2 if key=='n01' else 0.15)); t1=a+b-0.05
    flt.append(f"[{last}][{k+2}:v]overlay=0:{y}:enable='between(t,{t0:.2f},{t1:.2f})'[v{k}]"); last=f'v{k}'; k+=1
subprocess.run(['ffmpeg','-y','-v','error']+inp+['-filter_complex',';'.join(flt),'-map',f'[{last}]','-map','1:a','-c:v','libx264','-crf','20','-preset','veryfast','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-shortest',W+'cut.mp4'],check=True)
print('cut ok')
