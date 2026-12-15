import json,numpy as np,soundfile as sf
SR=44100;segs=json.load(open('segs.json'))
F='/mnt/project-files/naad-katha-builds/garuda-afterlife-longform_121226/'
HI=open(F+'script_v1_hi.txt',encoding='utf-8').read().strip().split('\n')[1:]
EN=open(F+'script_v1_en.txt',encoding='utf-8').read().strip().split('\n')[1:]
CH={5,8,16,24,29,33,38,46,53}
LONG={2,4,7,11,13,15,22,23,28,32,36,37,41,45,49,52,54,55}
out=[np.zeros(int(.6*SR))];t=.6;tl=[];segt=[]
for n in range(1,len(HI)+1):
    if n>1:
        g=1.25 if n in CH else (0.7 if n in LONG else 0.42);out.append(np.zeros(int(g*SR)));t+=g
    st=t
    ss=[s for s in segs if s[0]==n]
    for k,(i,j,v,s) in enumerate(ss):
        if k: out.append(np.zeros(int(.3*SR)));t+=.3
        a,_=sf.read(f'wav/l{i:02d}_{j}.wav');segt.append({'n':i,'j':j,'v':v,'start':round(t,3),'end':round(t+len(a)/SR,3)});out.append(a);t+=len(a)/SR
    tl.append({'n':n,'start':round(st,3),'end':round(t,3),'text':HI[n-1],'en':EN[n-1]})
out.append(np.zeros(int(4.5*SR)));t+=4.5
v=np.concatenate(out);v=v/np.abs(v).max()*0.89
sf.write('vo_hi.wav',v,SR)
json.dump({'lines':tl,'segs':segt,'total':round(t,3)},open('tl.json','w'),ensure_ascii=False)
open('/home/user/gwork/timeline.js','w').write('window.TL='+json.dumps({'lines':tl,'total':round(t,3)},ensure_ascii=False)+';')
print('total',round(t,1))
