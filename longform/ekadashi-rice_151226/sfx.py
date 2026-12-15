import json,subprocess,numpy as np,soundfile as sf
SR=48000; tl=json.load(open('tl.json')); TOT=tl['TOT']; sh=json.load(open('shots.json'))
exec(open('render.py').read().split('def P(n)')[0].split('W, H, FPS')[0])  # imports only
CLS=json.loads(json.dumps(__import__('re').findall(r"'(\w+)': (LIB\+'[^']+')",open('render.py').read())))
LIB='/mnt/project-files/naad-katha-shot-library/shots/characters/'
CL={k:eval(v) for k,v in CLS}
ST={}
for k,lst in eval(open('render.py').read().split('S = ')[1].split('\nTL =')[0]).items() if False else []: pass
out=np.zeros(int(TOT*SR)+SR,np.float32)
def add(x,t,vol,fi=.08,fo=.4):
    n=len(x); a=np.ones(n,np.float32); fi=int(fi*SR); fo=int(fo*SR)
    a[:fi]=np.linspace(0,1,fi); a[n-fo:]=np.linspace(1,0,fo); i=int(t*SR); out[i:i+n]+=x[:len(out)-i]*a[:len(out)-i]*vol
def clipaud(f,st,d):
    r=subprocess.run(['ffmpeg','-v','error','-ss',str(st),'-t',str(d),'-i',f,'-vn','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True)
    return np.frombuffer(r.stdout,np.float32)
import re
starts={m[0]:float(m[1]) for m in re.findall(r"\('C','(\w+)',([\d.]+)",open('render.py').read())}
plan=re.findall(r"'(L\w+)': \[(.*?)\]\),?\n",open('render.py').read())
for x in sh:
    if x['kind']!='C': continue
    m=re.search(r"\('C','%s',([\d.]+)"%x['src'],dict(plan).get(x['k'],''))
    st=float(m.group(1)) if m else 0
    a=clipaud(CL[x['src']],st,x['d'])
    if len(a)==0 or np.abs(a).max()<1e-3: continue
    a=a/ (np.abs(a).max()+1e-6)
    vol={'hells':.35,'souls':.3,'garuda':.35,'crumble':.4,'grains':.3,'flee':.3}.get(x['src'],.22)
    if x['src'] in ('yama_ls','vis_ls','sin1','vlaugh'): continue
    add(a,x['t'],vol)
rng=np.random.default_rng(1)
def noise(d): return rng.standard_normal(int(d*SR)).astype(np.float32)
def lp(x,a):
    # 16 Dec: was convolved in 4096-sample blocks -> seam every 85 ms = a steady 'meter' rattle; now one pass
    from scipy.signal import fftconvolve
    return fftconvolve(x,np.ones(a,np.float32)/a,mode='same').astype(np.float32)
L={x['k']:x for x in tl['L']}
# fire bed: chapter 2 hells (L15 .. L25 end)
t0=L['L15']['t']-.3; t1=L['L27']['t']-.6; d=t1-t0
fire=lp(noise(d),40)*3; cr=(rng.random(int(d*SR))>.9993).astype(np.float32)*rng.uniform(.3,1,int(d*SR)).astype(np.float32)
fire+=np.convolve(cr,np.exp(-np.arange(400)/60),mode='same').astype(np.float32)*.8
add(fire/np.abs(fire).max(),t0,.13,1.0,1.5)
# wind + wing thrum for Garuda
t0=L['L17']['t']-.2; d=L['L18']['t']-t0
w=lp(noise(d),120); env=(1+.6*np.sin(2*np.pi*1.4*np.arange(len(w))/SR)).astype(np.float32); w=w*env
add(w/np.abs(w).max(),t0,.28,.6,1.0)
# melt sizzle L36-L37
t0=L['L36']['t']-.15; d=L['L38']['t']-t0
z=noise(d); z=z-lp(z,6); sw=(0.5+0.5*np.sin(2*np.pi*.7*np.arange(len(z))/SR))**2
add((z*sw/np.abs(z).max()).astype(np.float32),t0,.2,.5,1.0)
cr=np.zeros(int(d*SR),np.float32); idx=rng.integers(0,len(cr)-400,int(d*9))
for i in idx: cr[i:i+300]+=(rng.standard_normal(300)*np.exp(-np.arange(300)/40)).astype(np.float32)
add(cr/np.abs(cr).max(),t0,.16,.3,1.0)
# low thud under crumble + melt start
th=(np.sin(2*np.pi*48*np.arange(int(1.2*SR))/SR)*np.exp(-np.arange(int(1.2*SR))/(.25*SR))).astype(np.float32)
for k in ('L35','L36'): add(th,L[k]['t']-.05,.5,.005,.3)
# soft tick as each body-part label draws (L08-L13), critic v5
tk=(np.sin(2*np.pi*2400*np.arange(int(.06*SR))/SR)*np.exp(-np.arange(int(.06*SR))/(.012*SR))).astype(np.float32)
for k in ('L08','L09','L10','L11','L12','L13'): add(tk,L[k]['t']+.05,.18,.002,.04)
sf.write('sfx.wav',out[:int(TOT*SR)],SR)
print('sfx ok',np.abs(out).max())
