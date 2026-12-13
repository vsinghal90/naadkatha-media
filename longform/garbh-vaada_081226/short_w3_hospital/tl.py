import json,numpy as np,soundfile as sf
C=json.load(open('script.json'))['C']
EN=open('/home/user/hb/s/script_v2_en.txt').read().strip().split('\n')[1:]
SKIP={6}
gap={7:.35,4:.55,6:.35,10:.45,12:.6,13:.35,15:.6,16:.35,18:.6,19:.7}
sr=44100;t=0.05;lines=[];buf=[]
for i,(k,who,txt) in enumerate(C,1):
    if i in SKIP: continue
    if i>1: t+=gap.get(i,.28)
    x,_=sf.read(f'vo/{k}.wav'); x=x if x.ndim==1 else x.mean(1)
    lines.append({"n":i,"start":round(t,3),"end":round(t+len(x)/sr,3),"text":txt,"en":EN[i-1],"who":who}); buf.append((t,x)); t+=len(x)/sr
TOT=round(t+2.4,2)
y=np.zeros(int(TOT*sr)+10)
for s,x in buf: a=int(s*sr); y[a:a+len(x)]+=x
y=y/np.max(np.abs(y))*0.89
sf.write('voice.wav',y,sr)
open('timeline.js','w').write('window.TL='+json.dumps({"lines":lines,"total":TOT},ensure_ascii=False)+';')
for l in lines: print(l['n'],l['start'],l['end'],l['who'])
print('TOTAL',TOT)
