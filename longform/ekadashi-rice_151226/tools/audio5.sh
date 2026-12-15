# cut 5 audio: vo_n (Sin lines deessed + lowpassed, -16.4 LUFS), sc_n (steady score -31.5 LUFS), sfx, mix
set -e
python3 - <<'P'
import json,subprocess
t={x['k']:x for x in json.load(open('tl.json'))['L']}
ya=t['L23']['t']-0.05; yb=t['L23']['t']+t['L23']['d']+0.3
a=t['L39']['t']-0.1; b=t['L43']['t']+t['L43']['d']+0.2
f=f"[0:a]asplit=2[x][y];[x]volume='if(between(t,{a:.2f},{b:.2f}),0,1)':eval=frame[n];[y]deesser=i=0.6,lowpass=f=9000,volume='if(between(t,{a:.2f},{b:.2f}),1,0)':eval=frame[s];[n][s]amix=inputs=2:normalize=0,asplit=2[p][q];[p]volume='if(between(t,{ya:.2f},{yb:.2f}),0,1)':eval=frame[p2];[q]highpass=f=90,equalizer=f=150:t=q:w=1.2:g=-5,volume='if(between(t,{ya:.2f},{yb:.2f}),1,0)':eval=frame[q2];[p2][q2]amix=inputs=2:normalize=0,loudnorm=I=-16.4:TP=-2:LRA=11[o]"
subprocess.run(['ffmpeg','-v','error','-y','-i','vo.wav','-filter_complex',f,'-map','[o]','-ar','48000','vo_n.wav'],check=True)
P
ffmpeg -v error -y -i score_raw.wav -af loudnorm=I=-31.5:TP=-9:LRA=9 -ar 48000 sc_n0.wav
python3 - <<'Q'
import json,subprocess
t={x['k']:x for x in json.load(open('tl.json'))['L']}; a=t['L24']['t']-.3; b=t['L24']['t']+t['L24']['d']+.3
subprocess.run(['ffmpeg','-v','error','-y','-i','sc_n0.wav','-af',f"volume='if(between(t,{a:.2f},{b:.2f}),0.7,1)':eval=frame",'sc_n.wav'],check=True)
Q
python3 sfx.py
bash mix.sh vo_n.wav mix5.wav
ffmpeg -hide_banner -i mix5.wav -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+I:|Peak:|LRA:" | head -3
