import subprocess, json, os, sys
FX='/home/user/ad/fix_nospark/'; VO='/home/user/ad/vo/final11/'; W=sys.argv[1] if len(sys.argv)>1 else '/home/user/ad/c1/'
CL='/home/user/ad/clips/'
def pic(n): return n if n.startswith('/') else FX+n+'.jpg'
IN=(1.0,1.15,.5,.45,.5,.42); OUT=(1.18,1.0,.5,.45,.5,.5); UP=(1.2,1.2,.5,.7,.5,.35); DN=(1.2,1.2,.5,.35,.5,.65)
def P(n,mv=IN,fr=1): return ('P',n,mv,fr)
def Cc(f,st,fr=1,vol=0): return ('C',CL+f,st,fr,vol)
def pickc(f,alt): return alt if not os.path.exists(CL+f[1]) else f
EXTRA=json.load(open(W+'clips.json')) if os.path.exists(W+'clips.json') else {}
L=[
 ('n01',[P('p01_chase_clouds',(1.0,1.25,.5,.45,.5,.5))]),
 ('n02',[P('durvasa_angry_closeup',(1.0,1.3,.5,.4,.5,.36),.55),P('p01_chase_clouds',(1.5,1.7,.55,.6,.5,.55),.45)]),
 ('n03',[P('water_drop_palm',(1.0,1.2,.5,.6,.5,.62))]),
 ('n04',[P('king_master',(1.25,1.0,.5,.35,.5,.5))]),
 ('n05',[P('sage_arrives_gate',(1.0,1.15,.45,.5,.4,.45),.58),P('sage_to_yamuna',(1.15,1.0,.6,.55,.5,.5),.42)]),
 ('n06',[P('water_clock',(1.0,1.3,.5,.75,.5,.72))]),
 ('n07',[P('dilemma_plate_gate',(1.3,1.3,.3,.75,.62,.4))]),
 ('n08',[P('king_sips_water',(1.0,1.25,.5,.35,.5,.3),.5),P('king_sips_water',(1.35,1.1,.6,.75,.5,.6),.5)]),
 ('n09a',[P('durvasa_angry_closeup',(1.1,1.4,.5,.38,.5,.33),.45),P('fire_demoness_from_hair',(1.0,1.2,.3,.6,.55,.4),.55)]),
 ('n09b',[P('fire_demoness_from_hair',(1.2,1.35,.55,.4,.7,.3))]),
 ('n10',[P('king_calm_fire',(1.0,1.3,.6,.4,.62,.32))]),
 ('n11',[P('chakra_burns_demoness',(1.25,1.0,.5,.4,.5,.5),.6),P('p01_chase_clouds',(1.0,1.2,.5,.5,.5,.4),.4)]),
 ('n12',[P('chase_ocean_underworld',(1.0,1.25,.5,.4,.5,.55))]),
 ('n13',[P('brahma_refuses',(1.0,1.2,.5,.55,.5,.45),.5),P('kailash_shiva_refuses',(1.2,1.0,.5,.45,.5,.5),.5)]),
 ('n14',[P('king_waits_seasons',(1.3,1.0,.5,.4,.5,.5))]),
 ('n15',[P('vaikuntha_sage_at_vishnu_feet',(1.0,1.2,.5,.55,.5,.6))]),
 ('v16',[P('vishnu_talking',(1.25,1.4,.5,.33,.5,.3))]),
 ('n17',[P('king_calm_fire',(1.3,1.1,.62,.32,.5,.45))]),
 ('n18',[P('sage_at_king_feet',(1.0,1.2,.5,.6,.5,.55))]),
 ('n19',[P('sage_at_king_feet',(1.2,1.4,.55,.45,.62,.32))]),
 ('k19',[P('king_prayer_closeup',(1.0,1.15,.5,.42,.5,.4))]),
 ('n20',[P('chakra_calms_palace',(1.0,1.15,.5,.3,.5,.4))]),
 ('n21',[P('king_serves_sage',(1.0,1.2,.45,.5,.4,.45))]),
 ('n22',[P('modern_parana_sip',(1.0,1.2,.45,.4,.45,.35))]),
 ('n23',[P('king_prayer_closeup',(1.3,1.0,.5,.4,.5,.5))]),
]
L=[x for x in L if x[0]!='n17']
L=[(k,[tuple(x) if x[0]=='P' else tuple(x) for x in EXTRA.get(k,sh)]) for k,sh in L]
def dur(f): return float(subprocess.check_output(['ffprobe','-v','0','-show_entries','format=duration','-of','csv=p=0',f]))
GAP={'n09b':0.05,'v16':0.25,'k19':0.2,'n20':0.3,'n01':0.0,'n02':0.25,'n04':0.2,'n12':0.15,'n14':0.25,'n17':0.2,'n22':0.25,'n23':0.3}
t=0; tl=[]; al=[]
for k,shots in L:
    f=VO+k+'.wav'; gb=GAP.get(k,0.10); d=dur(f)+gb+0.05; al.append((f,gb,d)); tl.append((t,d,shots,k)); t+=d
TAIL=1.6; tl[-1]=(tl[-1][0],tl[-1][1]+TAIL,tl[-1][2],tl[-1][3]); al[-1]=(al[-1][0],al[-1][1],al[-1][2]+TAIL); TOT=t+TAIL
inp=[];flt=[]
for k,(f,gb,d) in enumerate(al):
    inp+=['-i',f]; flt.append(f'[{k}:a]aresample=48000,aformat=channel_layouts=mono,adelay={int(gb*1000)},apad,atrim=0:{d:.3f}[a{k}]')
flt.append(''.join(f'[a{i}]' for i in range(len(al)))+f'concat=n={len(al)}:v=0:a=1[out]')
subprocess.run(['ffmpeg','-y','-v','error']+inp+['-filter_complex',';'.join(flt),'-map','[out]','-ar','48000',W+'vo.wav'],check=True)
parts=[];sfx=[];log=[];n=0;tt=0
for t0,d,shots,k in tl:
    for sh in shots:
        frac=sh[3]; sd=d*frac; nf=max(2,round(sd*30)); out=W+f's{n:02d}.mp4'
        if sh[0]=='C':
            f,st=sh[1],sh[2]; cd=dur(f); sp=1.0
            if st+sd>cd: sp=max(0.5,(cd-st)/sd)
            subprocess.run(['ffmpeg','-y','-v','error','-ss',str(st),'-i',f,'-vf',f'setpts=PTS/{sp},scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=30,setsar=1','-frames:v',str(nf),'-an','-c:v','libx264','-crf','19','-pix_fmt','yuv420p',out],check=True)
            log.append((n,round(tt,2),f.split('/')[-1],'CLIP',round(sd,2),round(sp,2)))
        else:
            name,mv=sh[1],sh[2]; z0,z1,cx0,cy0,cx1,cy1=mv
            zf=f"({z0}+({z1}-{z0})*on/{nf-1})"; cx=f"({cx0}+({cx1}-{cx0})*on/{nf-1})"; cy=f"({cy0}+({cy1}-{cy0})*on/{nf-1})"
            vf=f"scale=2160:3840,zoompan=z='{zf}':x='max(0,min(iw-iw/zoom,{cx}*iw-iw/zoom/2))':y='max(0,min(ih-ih/zoom,{cy}*ih-ih/zoom/2))':d={nf}:s=1080x1920:fps=30,setsar=1"
            subprocess.run(['ffmpeg','-y','-v','error','-loop','1','-i',pic(name),'-frames:v',str(nf),'-vf',vf,'-c:v','libx264','-crf','19','-pix_fmt','yuv420p',out],check=True)
            log.append((n,round(tt,2),name,'STILL',round(sd,2),1))
        parts.append(out); n+=1; tt+=nf/30
open(W+'list.txt','w').write(''.join(f"file '{p}'\n" for p in parts))
subprocess.run(['ffmpeg','-y','-v','error','-f','concat','-safe','0','-i',W+'list.txt','-c','copy',W+'v.mp4'],check=True)
json.dump({'TOT':TOT,'lines':[(round(a,2),round(b,2),k) for a,b,_,k in tl],'shots':log},open(W+'tl.json','w'))
clip=sum(x[4] for x in log if x[3]=='CLIP'); print('TOT',round(TOT,1),'clip share',round(100*clip/TOT),'%')
