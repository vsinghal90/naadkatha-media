import json,soundfile as sf,numpy as np,subprocess,re
SR=48000;old=json.load(open('timeline.json'));p3={}
for l in open('p3/lines.txt'):
    m=re.match(r'(\d+)\. (.*)',l)
    if m:p3[int(m.group(1))]=m.group(2)
p3[1]=p3[1].replace('बेटियाँ...','बेटियाँ')
t=0.6;lines=[];segs=[]
for l in old['lines']:
    n=l['n'];x,_=sf.read(f'gate3/vo/l{n:02d}.wav');d=len(x)/SR
    lines.append(dict(n=n,start=round(t,3),end=round(t+d,3),text=p3.get(n,l['text']),who=l['who']));segs.append((t,x))
    t+=d+(0.45 if n in (5,12,13,20) else 0.30)
tot=t+2.0-0.30;v=np.zeros(int(tot*SR))
for s,x in segs:i=int(s*SR);v[i:i+len(x)]+=x
sf.write('voice_full_v3.wav',v,SR)
env=[float(np.sqrt(np.mean(v[int(k/30*SR):int((k+1)/30*SR)]**2))) for k in range(int(tot*30))];mx=max(env)
new=dict(lines=lines,total=round(tot,2),env=[round(e/mx,3) for e in env]);json.dump(new,open('timeline_v3.json','w'),ensure_ascii=False)
def pauses(f):
    o=subprocess.run(['ffmpeg','-i',f,'-af','silencedetect=n=-35dB:d=0.2','-f','null','-'],capture_output=True,text=True).stderr
    return [float(x) for x in re.findall(r'silence_(?:start|end): ([0-9.]+)',o)]
K=[(0,0)];O={l['n']:l for l in old['lines']};N={l['n']:l for l in lines}
manual={1:[(2.64,None),(2.92,None)],16:[(3.52,3.76),(3.82,4.07)],18:[(1.31,1.39),(1.58,1.72),(2.03,2.13),(2.32,2.47),(3.71,3.86),(4.19,4.18),(6.72,6.81),(7.0,7.25)]}
for n in O:
    lo,ln=O[n],N[n];K.append((lo['start'],ln['start']))
    po=pauses(f'gate/vo/l{n:02d}.wav');pn=pauses(f'gate3/vo/l{n:02d}.wav')
    if n==1: K+=[(lo['start']+2.64,ln['start']+pn[0]),(lo['start']+2.92,ln['start']+pn[1])]
    elif n in manual: K+=[(lo['start']+a,ln['start']+b) for a,b in manual[n]]
    elif len(po)==len(pn) and len(po)%2==0: K+=[(lo['start']+a,ln['start']+b) for a,b in zip(po,pn)]
    K.append((lo['end'],ln['end']))
K.append((old['total'],tot));K=sorted(set(K))
K=[k for i,k in enumerate(K) if i==0 or (k[0]>K[i-1][0] and k[1]>K[i-1][1])]
json.dump(K,open('warp.json','w'));print('total',round(tot,2),'knots',len(K))
