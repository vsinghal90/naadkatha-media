# Garuda after-death: own score + SFX, numpy synth (Sa = C3). Writes bed.wav (music+sfx), mix_hi.wav, mix_en.wav
import json,numpy as np,soundfile as sf
from scipy.ndimage import uniform_filter1d
from scipy.signal import butter,sosfilt
SR=44100;T=json.load(open('tl.json'));L={l['n']:l for l in T['lines']};TOT=T['total'];N=int(TOT*SR);t=np.arange(N)/SR
S=lambda n:L[n]['start'];E=lambda n:L[n]['end'];rng=np.random.default_rng(5)
def lp(x,f):return sosfilt(butter(2,f/(SR/2),'low',output='sos'),x)
def hp(x,f):return sosfilt(butter(2,f/(SR/2),'high',output='sos'),x)
def bp(x,a,b):return sosfilt(butter(2,[a/(SR/2),b/(SR/2)],'band',output='sos'),x)
def env(keys):return np.interp(t,[k[0] for k in keys],[k[1] for k in keys])
sa=130.81
def tone(f,h=(1,.5,.25,.12)):return sum(a*np.sin(2*np.pi*f*(i+1)*t+i) for i,a in enumerate(h))
# 1 drone: Sa+Pa, always, colour changes per chapter
dr=(tone(sa/2)+.7*tone(sa*.75)+.5*tone(sa)+.3*tone(sa*1.003))*(1+.004*np.sin(2*np.pi*.17*t))
dr=lp(dr,900)
drg=env([(0,.5),(S(8),.6),(S(11),.25),(S(12),.7),(S(16),.45),(S(24),.7),(S(33),.6),(S(38),.4),(S(46),.55),(S(53),.5),(TOT-3,.4),(TOT,0)])
# 2 tanpura plucks (Pa Sa Sa sa_low), 5 s cycle
def pluck(f,dur=4.5):
    n=int(dur*SR);tt=np.arange(n)/SR;s=np.zeros(n)
    for h in range(1,14):s+=(1/h)**.9*(1+.6*np.sin(h*1.7))*np.exp(-tt*(.35+.09*h))*np.sin(2*np.pi*f*h*tt)
    return s*np.minimum(1,tt/.01)
tp=np.zeros(N+SR*6);P=[pluck(f) for f in [sa*1.5,sa*2,sa*2,sa]];x=0
while x<TOT:
    for j in range(4):
        st=int((x+j*1.25)*SR);p=P[j];e=min(len(tp),st+len(p));tp[st:e]+=p[:e-st]
    x+=5
tp=tp[:N]/np.abs(tp).max()
tpg=env([(0,.35),(S(8),.35),(S(9),0),(S(16),0),(S(16)+1,.45),(S(24),.0),(S(38),0),(S(38)+1,.4),(S(46),.45),(S(53),.6),(TOT-3,.5),(TOT,0)])
# 3 pads: dark minor (komal Re/Ga) for the road, bright for gates & sabha
dark=lp(tone(sa*16/15)*.5+tone(sa*6/5)*.6+tone(sa*1.5)*.5,700)
bright=lp(tone(sa*2)*.5+tone(sa*2.5)*.45+tone(sa*3)*.4+tone(sa*1.5)*.5,1600)
dkg=env([(0,0),(S(9),0),(S(10),.35),(S(15),.3),(S(16),0),(S(24),0),(S(25),.45),(S(37)+3,.45),(S(38),0),(TOT,0)])
brg=env([(0,.15),(S(5),.2),(S(8),0),(S(38),0),(S(40),.35),(S(46),.3),(S(49),.4),(S(50),.6),(S(52),.85),(S(53),.4),(S(57),.6),(TOT-3,.5),(TOT,0)])
# 4 noises: wind on road + cold city, water at Vaitarani and the washing
nz=rng.standard_normal(N)
wind=bp(nz,200,900)*(1+.6*np.sin(2*np.pi*.11*t)+.3*np.sin(2*np.pi*.37*t))
wg=env([(0,0),(S(24),0),(S(24)+2,.5),(S(33),.25),(S(36),.7),(S(38),0),(TOT,0)])
water=bp(rng.standard_normal(N),500,4000)*(.6+.4*np.abs(np.sin(2*np.pi*.6*t)))
wag=env([(0,0),(S(33),0),(S(33)+1,.35),(S(35),.15),(S(36),0),(S(52)+ (E(52)-S(52))*.6,0),(S(52)+(E(52)-S(52))*.65,.4),(E(52)+.5,.3),(E(52)+1.2,0),(TOT,0)])
mus=dr*drg*.55+tp*tpg*.9+dark*dkg*.35+bright*brg*.3
mus=mus/np.abs(mus).max()
sfx=wind*wg*.22+water*wag*.12
def put(buf,sig,ts,g):
    st=int(ts*SR);e=min(N,st+len(sig))
    if 0<=st<N:buf[st:e]+=sig[:e-st]*g
def bell(f=sa*4,dur=5):
    n=int(dur*SR);tt=np.arange(n)/SR;return sum(a*np.exp(-tt*d)*np.sin(2*np.pi*f*r*tt) for r,a,d in [(1,1,.9),(2.76,.5,1.6),(5.4,.3,2.6),(8.9,.15,3.5)])*np.minimum(1,tt/.003)
def boom(dur=2.5):
    n=int(dur*SR);tt=np.arange(n)/SR;return (np.sin(2*np.pi*42*tt*(1-tt*.15))*np.exp(-tt*2.2)+lp(rng.standard_normal(n),180)*np.exp(-tt*5)*.6)
def snap():
    n=int(.4*SR);tt=np.arange(n)/SR;return hp(rng.standard_normal(n),1500)*np.exp(-tt*25)
def heart():
    n=int(.14*SR);tt=np.arange(n)/SR;return np.sin(2*np.pi*48*tt*(1-tt*2))*np.exp(-tt*28)
for k in [5,8,16,24,33,38,46,53]:put(sfx,bell(),S(k)-.8,.10)
for k in range(17,22):put(sfx,bell(sa*6,3),S(k),.05)   # one small bell per day
# heartbeat on the deathbed, slowing, stops at line 11
x=S(9)-1;gap=1.0;hb=np.zeros(N);g=1.0
while x<S(11)+1.2:
    for o,a in [(0,1),(.30+rng.uniform(-.03,.05),.55)]:put(hb,heart(),x+o,a*.6*g)
    x+=gap+rng.uniform(-.05,.18);gap*=1.08;g*=.95
sfx+=lp(hb,160)*1.4
# shot-time hits (same formula as engine: start = line.start + dur*a - .35 if a==0)
def shot(n,a,b,p):
    ls,le=S(n),E(n);s=ls+(le-ls)*a-(.35 if a==0 else 0);e=ls+(le-ls)*b
    return s+(e-s)*p
HITS=[shot(11,0,1,.35),shot(50,0,1,.18)]
for h in HITS:put(sfx,boom(),h,.55)
put(sfx,snap(),shot(14,0,1,.7),.35)
put(sfx,boom(1.6),shot(51,0,1,0)+.1,.25)  # four-armed form swell
json.dump(HITS,open('hits.json','w'))


# ---- Gemini music bed (paid, 20 Dec 2026) replaces the numpy score
from scipy.ndimage import uniform_filter1d as uf
g,_=sf.read('music_gem.wav')
def seg(a,b):return g[int(a*SR):int(b*SR)]
X=int(6*SR)
parts=[seg(0,144),seg(26,144),seg(120.2,165.48)]
bedm=parts[0]
for p in parts[1:]:
    w=np.linspace(0,1,X)[:,None];w=np.sin(w*np.pi/2)**2
    bedm=np.concatenate([bedm[:-X],bedm[-X:]*(1-w)+p[:X]*w,p[X:]])
bedm=np.pad(bedm,((0,max(0,N-len(bedm))),(0,0)))[:N]
bedm=bedm/np.sqrt(np.mean(bedm**2))*0.05
put(sfx,boom(),0.02,.6)   # danger hit at 0.0 s
nzR=rng.standard_normal(N)
windR=bp(nzR,200,900)*(1+.6*np.sin(2*np.pi*.13*t+1)+.3*np.sin(2*np.pi*.31*t))
rumble=lp(rng.standard_normal(N),90)*3
waterR=bp(rng.standard_normal(N),500,4000)*(.6+.4*np.abs(np.sin(2*np.pi*.53*t)))
w0=S(52)+(E(52)-S(52))*.6
pourg=env([(0,0),(w0,0),(w0+.15,1),(E(52)+.3,.8),(E(52)+1.0,0),(TOT,0)])
pour=hp(rng.standard_normal(N),1200)*(.7+.3*np.sin(2*np.pi*7*t))
base=sfx-wind*wg*.22-water*wag*.12
sL=base+wind*wg*.3+rumble*wg*.12+water*wag*.14+pour*pourg*.05
sR=base+windR*wg*.3+rumble*wg*.12+waterR*wag*.14+pour*pourg*.05
fade=np.clip(t/0.05,0,1)*np.clip((TOT-t)/3,0,1)
for lang in ['hi','en']:
    v,_=sf.read(f'vo_{lang}.wav');v=np.pad(v,(0,max(0,N-len(v))))[:N]
    v=v/np.sqrt(np.mean(v[np.abs(v)>0.02]**2))*0.12
    act=uf((np.abs(v)>0.01).astype(float),int(0.25*SR))>0.02
    act=uf(act.astype(float),int(0.5*SR))   # smooth duck
    duck=1-0.5*act                           # -6 dB under voice
    mL=bedm[:,0]*duck;mR=bedm[:,1]*duck
    L_=(mL+sL*0.8)*fade;R_=(mR+sR*0.8)*fade
    if lang=='en':sf.write('bed.wav',np.stack([L_,R_],1),SR)
    m=np.stack([v+L_,v+R_],1);m=m/np.abs(m).max()*.89;sf.write(f'mix_{lang}.wav',m,SR)
    # voice-over-music check
    va=v[act>0.9];ma=mL[act>0.9]
    print(lang,'voice over music dB',round(20*np.log10(np.sqrt(np.mean(va**2))/np.sqrt(np.mean(ma**2))),1))
print('ok')
