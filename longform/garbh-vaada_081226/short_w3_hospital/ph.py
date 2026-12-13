import json,re,subprocess
s=open('timeline.js').read();TL=json.loads(s[s.index('{'):s.rindex('}')+1])
def pauses(f):
    o=subprocess.run(['ffmpeg','-i',f,'-af','silencedetect=n=-35dB:d=0.18','-f','null','-'],capture_output=True,text=True).stderr
    return list(zip([float(x) for x in re.findall(r'silence_start: ([0-9.]+)',o)],[float(x) for x in re.findall(r'silence_end: ([0-9.]+)',o)]))
for l in TL['lines']:
    parts=[p.strip() for p in re.split(r'\.\.\.\s*|(?<=[।?,])\s+',l['text']) if p.strip()]
    d=l['end']-l['start'];ps=[p for p in pauses(f"vo/n{l['n']:02d}.wav") if p[0]>0.05 and p[1]<d-0.05]
    if len(ps)==len(parts)-1: b=[0]+[(a+c)/2 for a,c in ps]+[d]
    else:
        tot=sum(len(p) for p in parts);acc=0;b=[0]
        for p in parts: acc+=len(p);b.append(d*acc/tot)
    l['ph']=[[parts[i],round(l['start']+b[i],3),round(l['start']+b[i+1],3)] for i in range(len(parts))]
open('timeline.js','w').write('window.TL='+json.dumps(TL,ensure_ascii=False)+';')
