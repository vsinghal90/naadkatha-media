# Question-rise gate (Jain diksha thread, 12 Dec 2026). Owner: "naam k lie is a question but it sounds like a statement".
# usage: python3 question_rise.py <build_dir>   (build_dir has script.json {"C":[[key,who,text]]} and vo/<key>.wav)
# Splits each line at pauses >=0.2 s, matches phrases to the text's sentence marks, and for every phrase whose text
# ends in "?" checks the pitch at the end vs the body. PASS = rise >= +3 semitones. "क्यों/कैसे" questions may fall: listed as WARN.
import sys,json,re,subprocess,numpy as np,librosa
d=sys.argv[1];C=json.load(open(f'{d}/script.json'))['C'];bad=0
def pauses(f):
    o=subprocess.run(['ffmpeg','-i',f,'-af','silencedetect=n=-35dB:d=0.2','-f','null','-'],capture_output=True,text=True).stderr
    return [float(x) for x in re.findall(r'silence_(?:start|end): ([0-9.]+)',o)]
for k,who,txt in C:
    t=re.sub(r'<\w+>','',txt);parts=[p.strip() for p in re.split(r'(?<=[?!।])\s+|\.\.\.',t) if p.strip()]
    if not any(p.endswith('?') for p in parts):continue
    f=f'{d}/vo/{k}.wav';y,sr=librosa.load(f,sr=16000);p=pauses(f);b=[0]+p+[len(y)/sr];segs=[(b[i],b[i+1]) for i in range(0,len(b)-1,2)]
    if len(segs)!=len(parts):print('CHECK',k,'phrases',len(segs),'text parts',len(parts),'(match by hand)');continue
    for (a,c),ph in zip(segs,parts):
        if not ph.endswith('?'):continue
        f0,_,_=librosa.pyin(y[int(a*sr):int(c*sr)],fmin=60,fmax=320,sr=sr,frame_length=1024);f0=f0[~np.isnan(f0)];n=len(f0)
        if n<8:print('CHECK',k,ph,'too short');continue
        r=12*np.log2(np.median(f0[int(n*.8):])/np.median(f0[:int(n*.6)]))
        wh=re.match(r'^(क्यों|कैसे|कब|कहाँ|कौन|किस)',ph) is not None
        st='PASS' if r>=3 else ('WARN' if wh else 'FAIL');bad+=st=='FAIL'
        print(st,k,ph,'%+.1f st'%r)
print('QUESTION RISE:','FAIL' if bad else 'PASS',bad,'flat questions');sys.exit(1 if bad else 0)
