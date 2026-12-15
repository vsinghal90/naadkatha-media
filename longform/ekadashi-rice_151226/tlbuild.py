import json,subprocess
def dur(f): return float(subprocess.check_output(['ffprobe','-v','0','-show_entries','format=duration','-of','csv=p=0',f]))
segs=[l.rstrip('\n').split('\t') for l in open('vo/segs.tsv')]
t=0.3; tl=[]; prev='N'
for k,w,txt in segs:
    chap=txt.startswith('अध्याय')
    gap = 0.7 if chap else (0.3 if (w!='N' or prev!='N') else 0.12)
    if k=='L01': gap=0.5
    if k in ('L06','L17','L27','L34','L45','L50','L63'): gap=0.6
    t+=gap; d=dur(f'fv/{k}.wav'); tl.append(dict(k=k,w=w,t=round(t,3),d=round(d,3),chap=chap)); t+=d
    if chap: t+=0.5
    prev=w
TOT=round(t+3.0,2)
json.dump(dict(TOT=TOT,L=tl),open('tl.json','w'),ensure_ascii=False)
inp=[];flt=[]
for i,x in enumerate(tl):
    inp+=['-i',f'fv/{x["k"]}.wav']; flt.append(f'[{i}:a]aresample=48000,adelay={int(x["t"]*1000)}:all=1[a{i}]')
flt.append(''.join(f'[a{i}]' for i in range(len(tl)))+f'amix=inputs={len(tl)}:normalize=0,apad,atrim=0:{TOT:.2f}[o]')
open('vo_mix.txt','w').write(';'.join(flt))
subprocess.run(['ffmpeg','-v','error','-y']+inp+['-filter_complex_script','vo_mix.txt','-map','[o]','-ac','1','-ar','48000','vo.wav'],check=True)
print('TOT',TOT)
