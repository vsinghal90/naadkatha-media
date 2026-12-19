import soundfile as sf,numpy as np,glob,os,subprocess,sys
# usage: tight2.py CAP TEMPO OUTDIR files...
CAP=float(sys.argv[1]); TEMPO=sys.argv[2]; OUT=sys.argv[3]; os.makedirs(OUT,exist_ok=True)
for f in sys.argv[4:]:
  x,sr=sf.read(f); x=x if x.ndim==1 else x.mean(1)
  win=int(sr*0.02); e=np.array([np.sqrt(np.mean(x[i:i+win]**2)+1e-12) for i in range(0,len(x),win)])
  db=20*np.log10(e+1e-9); thr=db.max()-38; voiced=db>thr
  idx=np.where(voiced)[0]; a,b=idx[0],idx[-1]+1
  segs=[];i=a
  while i<b:
    j=i
    while j<b and voiced[j]==voiced[i]: j+=1
    seg=x[i*win:j*win]
    if not voiced[i]:
      n=int(CAP*sr)
      if len(seg)>n: seg=np.concatenate([seg[:n//2],seg[-n//2:]])
    segs.append(seg); i=j
  y=np.concatenate([np.zeros(int(0.03*sr))]+segs+[np.zeros(int(0.05*sr))])
  sf.write('/tmp/_t.wav',y,sr)
  af=f'atempo={TEMPO},' if TEMPO!='1' else ''
  subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/_t.wav','-af',af+'afade=t=in:d=0.02,areverse,afade=t=in:d=0.04,areverse','-ar','48000','-ac','1',OUT+'/'+os.path.basename(f)])
