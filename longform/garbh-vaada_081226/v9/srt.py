import json,re,subprocess
tl=json.loads(re.sub(r'^window.TL=|;\s*$','',open('/tmp/wv/aud3/timeline.js',encoding='utf-8').read().strip()));L=tl['lines']
def ts(x):h=int(x//3600);m=int(x%3600//60);s=x%60;return f'{h:02d}:{m:02d}:{int(s):02d},{int(round((s-int(s))*1000)):03d}'.replace(',1000',',999')
hi,en=[],[]
for i,l in enumerate(L):
    nxt=L[i+1]['start'] if i+1<len(L) else tl['total']
    f=f"/tmp/wv/en/raw/k{l['n']:02d}_e1.mp3"
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f,'-af','silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse','/tmp/wv/en/d.wav'])
    d=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0','/tmp/wv/en/d.wav'],capture_output=True,text=True).stdout)
    eend=min(l['start']+d,nxt-0.15); eend=max(eend,l['start']+1.2)
    hi.append(f"{i+1}\n{ts(l['start'])} --> {ts(min(l['end']+0.3,nxt-0.05))}\n{l['text']}\n")
    en.append(f"{i+1}\n{ts(l['start'])} --> {ts(min(eend+0.3,nxt-0.05))}\n{l['en']}\n")
D='/home/user/naadkatha-media/longform/garbh-vaada_081226/english/'
open(D+'garbh_hi.srt','w',encoding='utf-8').write('\n'.join(hi));open(D+'garbh_en.srt','w',encoding='utf-8').write('\n'.join(en))
print(len(hi))
