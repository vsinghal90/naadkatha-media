# Own score: tanpura, 3 pad sections (mystery -> stories -> bright), soft flute phrases, hits/locks/chains/door SFX.
import numpy as np, soundfile as sf, json
SR=48000; TL=json.load(open('../vo/timeline.json')); TOT=TL['total']; N=int(TOT*SR)
S={l['n']:l['start'] for l in TL['lines']}
mus=np.zeros((N,2)); fx=np.zeros((N,2)); np.random.seed(5)
def add(buf,x,start,pan=0.0,g=1.0):
    i=int(start*SR); x=x[:max(0,N-i)]
    buf[i:i+len(x),0]+=x*g*(1-pan)*.707; buf[i:i+len(x),1]+=x*g*(1+pan)*.707
def env(n,a,r): e=np.ones(n); A=max(1,int(a*SR)); R=max(1,int(r*SR)); e[:A]=np.linspace(0,1,A); e[-R:]=np.linspace(1,0,R); return e
f0=138.59 # C#3 Sa
def pluck(f,d=3.0):
    n=int(d*SR); tt=np.arange(n)/SR; x=sum((1/k**1.2)*np.sin(2*np.pi*f*k*tt*(1+.0007*k))*np.exp(-tt*(.8+.25*k)) for k in range(1,12)); return x*np.minimum(1,tt*80)
k=0;s=0.0
while s<TOT: add(mus,pluck([f0*.75,f0,f0,f0/2][k%4]),s,[-.3,.2,.3,-.1][k%4],.028); s+=.6; k+=1
def pad(fr,dur,br=1.0):
    n=int(dur*SR); tt=np.arange(n)/SR; x=np.zeros(n)
    for f in fr:
        for d in (-.2,0,.18): x+=np.sin(2*np.pi*(f+d)*tt+np.random.rand()*6)
        x+=.2*br*np.sin(2*np.pi*2*f*tt)
    return x/len(fr)*env(n,1.5,2.0)*(1+.15*np.sin(tt*.5))
A2,A3=S[8]-.15,S[13]-.15
add(mus,pad([f0,f0*1.2,f0*1.5],A2+1.2,.6),0,0,.05)
add(mus,pad([f0*.75,f0,f0*1.2],A3-A2+1.2,.8),A2-.4,0,.055)
add(mus,pad([f0,f0*1.25,f0*1.5,f0*2],TOT-A3,1.3),A3-.3,0,.055)
def flute(notes,start,step=.55,g=.05):
    for i,(m,l) in enumerate(notes):
        f=f0*2*2**(m/12); n=int(l*SR); tt=np.arange(n)/SR; vib=1+.006*np.sin(2*np.pi*5.2*tt)*np.minimum(1,tt*3)
        x=np.sin(2*np.pi*f*np.cumsum(vib)/SR)+.18*np.sin(4*np.pi*f*np.cumsum(vib)/SR)+.02*np.random.randn(n)
        add(mus,x*env(n,.08,.25),start+i*step,.15,g)
# Bhupali S R G P D
flute([(0,.8),(2,.8),(4,1.2),(7,1.6)],S[3]+.2)
flute([(9,.8),(7,.8),(4,1.4)],S[8]+.3)
flute([(4,.8),(7,.8),(9,.8),(12,2.0)],S[14]+.4,.6,.055)
flute([(12,1.0),(9,.8),(7,2.4)],S[15]+.3,.7,.05)
def boom(p=1.,d=1.2):
    n=int(d*SR); tt=np.arange(n)/SR; f=60*p*(1+1.5*np.exp(-tt*18)); return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt*4)+.3*np.random.randn(n)*np.exp(-tt*40)
def bell(f=880,d=2.5):
    n=int(d*SR); tt=np.arange(n)/SR; return sum(a*np.sin(2*np.pi*f*r*tt)*np.exp(-tt*dd) for a,r,dd in [(1,1,1.6),(.6,2.76,2.5),(.4,5.4,4),(.25,8.9,6)])
def click(): n=int(.25*SR); tt=np.arange(n)/SR; return (np.sin(2*np.pi*1800*tt)*np.exp(-tt*60)+np.random.randn(n)*np.exp(-tt*90)*.6+np.sin(2*np.pi*420*tt)*np.exp(-tt*30))
def shatter(): n=int(1.2*SR); tt=np.arange(n)/SR; x=np.random.randn(n)*np.exp(-tt*6); x+=sum(np.sin(2*np.pi*f*tt)*np.exp(-tt*8) for f in (2300,3170,4100,5230))*.5; return x
def rumble(d=2.6): n=int(d*SR); tt=np.arange(n)/SR; x=np.convolve(np.random.randn(n),np.ones(400)/400,'same')*6; return x*env(n,.4,.8)+.4*np.sin(2*np.pi*48*tt)*env(n,.4,.8)
def whoosh(d=.6): n=int(d*SR); tt=np.arange(n)/SR; x=np.random.randn(n); x=np.convolve(x,np.ones(30)/30,'same'); return x*np.sin(np.pi*tt/d)**2
# hook landings (medals land at lt=.42+k*.28 => t = start-.3 offset)
for k in range(3): t=S[1]-.1+.15+k*.28+.42-.3; add(fx,boom(1+k*.15),max(0,t),[-.3,0,.3][k],.55); add(fx,bell(660*2**(k*4/12)),max(0,t),[-.3,0,.3][k],.06)
add(fx,whoosh(),S[2]-.3,0,.25); add(fx,bell(1320,3),S[2]+1.5,0,.07)
add(fx,boom(.8),S[3]-.15,0,.4); add(fx,bell(880,3),S[3]-.1,0,.08)
add(fx,whoosh(.8),S[6]-.2,0,.2)
for k in (1,2): add(fx,boom(1.2,.8),S[7]-.15+1.4+k*.25+.6*.7,0,.35)
add(fx,click(),S[7]-.15+2.6,0,.4); add(fx,bell(1108,3.5),S[7]-.15+2.6,0,.09)
add(fx,boom(.7),S[8]-.15,0,.45)
add(fx,shatter(),S[9]-.15+2.4,0,.18); add(fx,bell(990,3),S[9]-.15+2.6,0,.06)
add(fx,shatter(),S[10]-.15+3.6,0,.2); add(fx,boom(.9),S[10]-.15+3.6,0,.35)
add(fx,rumble(),S[11]-.15+.3,0,.35); add(fx,bell(740,4),S[11]+1.5,0,.07)
for k in range(3): add(fx,click(),S[12]-.15+.15+k*1.05+.25,[-.2,0,.2][k],.35)
add(fx,bell(1480,3),S[13]+2.0,.2,.06)
for k in range(3): add(fx,click(),S[14]-.15+3.2+k*.05,[-.2,0,.2][k],.3)
add(fx,bell(880,4),S[14]-.15+2.8,0,.1)
add(fx,bell(660,5),S[15]+.1,0,.08)
f=int(1.5*SR); mus[-f:]*=np.linspace(1,0,f)[:,None]
sf.write('music.wav',mus,SR); sf.write('fx.wav',fx,SR); print('score',round(TOT,1),'s peaks',round(np.abs(mus).max(),2),round(np.abs(fx).max(),2))
