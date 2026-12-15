import json,subprocess,numpy as np,sys,os
from PIL import Image,ImageDraw,ImageFont,ImageFilter
from shots import SHOTS
FPS=24; W,H=1920,1080
T=json.load(open('timeline.json')); L={l['n']:l for l in T['lines']}; TOT=T['total']
sh=[]
for (ln,off,src) in SHOTS: sh.append([L[ln]['start']+off,src])
sh[0][0]=0.0
cards=[(c['start'],c['end'],c) for c in T['cards']]
for i,s in enumerate(sh): s.append(sh[i+1][0] if i+1<len(sh) else TOT)
def in_card(t):
    for a,b,c in cards:
        if a<=t<b: return c,(t-a),(b-a)
    return None
# clip -> wide plate (outpainted from the clip's own frame or its matching still)
PLATE={'glance':'s_k05_glance','cry':'s_k06_flash','pre_birth':'s_k02_birth','veo_twoshot':'s_k04_parvati_asks',
 'trishul':'s_k07_trishul_surya','pre_qshani':'s_k03_shani_lowered','cry2':'v_cry2','curse':'v_curse','fall':'v_fall',
 'pre_kcurse':'v_curse','pre_pxboon':'v_pre_pxboon','pre_pxcurse':'v_pre_pxcurse','pre_trishul':'v_pre_trishul','garuda':'v_garuda'}
def wide(name):
    p=f'wide/{name}.png'
    return Image.open(p).convert('RGB') if os.path.exists(p) else None
_pl={}
def plate(name):
    if name not in _pl:
        im=wide('bg_'+name)
        assert im is not None, 'missing empty background bg_'+name
        if im is None: _pl[name]=None
        else: _pl[name]=im.resize((int(W*1.12),int(H*1.12)),Image.LANCZOS)
    return _pl[name]
CH=H; CWc=int(H*9/16+.5)  # clip drawn at full height
fm=np.zeros((CH,CWc),np.float32); e=110
x=np.arange(CWc); ramp=np.clip(np.minimum(x,CWc-1-x)/e,0,1); fm[:]=ramp**1.5
FEATHER=Image.fromarray((fm*255).astype(np.uint8))
_xx=np.arange(W); _d=np.maximum(np.abs(_xx-W/2)-CWc/2,0); _sa=(np.clip(1-_d/260,0,1)**1.6*0.55*255).astype(np.uint8)
SEAM=Image.fromarray(np.repeat(_sa[None,:],H,0))
_cache={}
def clip_frames(path,off,need,desat=False):
    key=(path,off,round(need,2),desat)
    if key in _cache: return _cache[key]
    if len(_cache)>3: _cache.pop(next(iter(_cache)))
    dur=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',path],capture_output=True,text=True).stdout)
    avail=dur-off-0.05; sp=1.0
    if need>avail: sp=max(0.55,avail/need)
    vf=f"setpts=PTS/{sp},fps={FPS},scale={CWc}:{CH}:force_original_aspect_ratio=increase,crop={CWc}:{CH}"+(",hue=s=0.25,eq=brightness=-0.05" if desat else "")
    raw=subprocess.run(['ffmpeg','-v','error','-ss',str(off),'-i',path,'-vf',vf,'-frames:v',str(int(need*FPS)+2),'-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True,check=True).stdout
    fr=np.frombuffer(raw,np.uint8).reshape(-1,CH,CWc,3)
    if len(fr)*1.0/FPS < need-0.4: print('FREEZE WARNING',path,off,need,len(fr)/FPS,file=sys.stderr)
    _cache[key]=fr; return fr
_st={}
def still(name):
    if name not in _st:
        im=wide(name); assert im is not None, name
        _st[name]=im.resize((int(W*1.25),int(H*1.25)),Image.LANCZOS)
    return _st[name]
def kb(im,u,mode):
    if mode=='in': z=1.0+0.16*u; cx,cy=.5,.40
    elif mode=='out': z=1.16-0.16*u; cx,cy=.5,.45
    elif mode=='linga': z=1.30+0.08*u; cx,cy=.62,.72
    else: z=1.03+0.08*u; cx,cy=.5,.5-0.03*u
    w=im.width/1.25/z; h=im.height/1.25/z; x=(im.width-w)*cx; y=(im.height-h)*cy
    return im.resize((W,H),Image.BILINEAR,box=(x,y,x+w,y+h))
CHAAL_DIR='chaal_w'; NCH=len(os.listdir(CHAAL_DIR))
def frame_for(t):
    for s in sh:
        if s[0]<=t<s[2]: a,src,b=s; break
    p=src.split(':'); u=(t-a)/max(.01,b-a); k=int((t-a)*FPS)
    if p[0]=='c':
        fi=min(NCH-1,int(round((float(p[1])+(t-a))*FPS)))
        return Image.open(f'{CHAAL_DIR}/f{fi:05d}.jpg').convert('RGB').resize((W,H))
    if p[0] in('g','lib'):
        if p[0]=='g': name=p[1]; path=f'gclips/{name}.mp4'; off=float(p[2]); ds=len(p)>3 and p[3]=='desat'
        else: name='garuda'; path=':'.join(p[1:-1]); off=float(p[-1]); ds=False
        frs=clip_frames(path,off,b-a,ds); fr=Image.fromarray(frs[min(k,len(frs)-1)])
        pl=plate(PLATE[name])
        if pl is None: bg=fr.resize((160,90)).filter(ImageFilter.GaussianBlur(6)).resize((W,H))
        else:
            z=1.0+0.06*u; w=pl.width/1.12/z; h=pl.height/1.12/z; x=(pl.width-w)/2; y=(pl.height-h)/2
            bg=pl.resize((W,H),Image.BILINEAR,box=(x,y,x+w,y+h))
            if ds: bg=Image.fromarray((np.asarray(bg.convert('L').convert('RGB'))*0.8).astype(np.uint8))
        # seam blend: the clip's own colours, stretched and blurred, fade out from the column edge
        sm=fr.resize((48,27)).filter(ImageFilter.GaussianBlur(3)).resize((W,H),Image.BILINEAR)
        bg=Image.composite(sm,bg,SEAM)
        bg.paste(fr,((W-CWc)//2,0),FEATHER); return bg
    name='s_'+p[1]; mode=p[2] if len(p)>2 else ''
    f=kb(still(name),u,mode)
    if mode=='desat': f=Image.fromarray((np.asarray(f)*0.75).astype(np.uint8)).convert('L').convert('RGB')
    return f
def font(n,s): return ImageFont.truetype(f'fonts/{n}',s,layout_engine=ImageFont.Layout.RAQM)
FH=font('Hind-Bold.ttf',46); FE=font('Hind-Bold.ttf',29); FL=font('Hind-Bold.ttf',26); FT=font('TiroDevanagariHindi.ttf',110); FT2=font('TiroDevanagariHindi.ttf',64)
base=Image.new('RGB',(W,H),(14,12,32))
g=np.linspace(0,1,H)[:,None]*np.ones((1,W)); arr=np.zeros((H,W,3),np.float32); arr[...]=[14,12,32]; arr+=(g[:,:,None]*np.array([10,4,20])); base=Image.fromarray(arr.clip(0,255).astype(np.uint8))
rng=np.random.default_rng(1); st=ImageDraw.Draw(base)
for _ in range(260):
    x,y=rng.integers(0,W),rng.integers(0,H); r=rng.choice([1,1,1,2]); c=int(rng.integers(90,200)); st.ellipse((x,y,x+r,y+r),fill=(c,c,min(255,c+30)))
# bottom shade
sh_a=np.zeros((H,W),np.uint8); yy=np.arange(H); a=np.clip((yy-(H-380))/380,0,1)**1.4*170; sh_a[:]=a[:,None].astype(np.uint8)
SHADE=Image.new('RGBA',(W,H),(6,5,18,0)); SHADE.putalpha(Image.fromarray(sh_a))
def wrap(txt,f,w):
    out=[];cur=''
    for word in txt.split(' '):
        tt=(cur+' '+word).strip()
        if f.getlength(tt)<=w: cur=tt
        else: out.append(cur); cur=word
    out.append(cur); return out
def chap_label(n):
    if n<=4: return None
    if n<18: return 'पहली कथा  ·  The first story'
    if n<34: return 'दूसरी कथा  ·  The second story'
    if n<45: return 'तीसरी कथा  ·  The third story'
    return 'उत्तर  ·  The answer'
_cap={}
def caption(n):
    if n in _cap: return _cap[n]
    l=L[n]; im=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(im)
    MW=1480; hl=wrap(l['hi'],FH,MW); el=wrap(l['en'],FE,MW)
    hh=len(hl)*62; eh=len(el)*40; tot=hh+10+eh; y0=H-60-tot
    bw=max(max(FH.getlength(s) for s in hl),max(FE.getlength(s) for s in el))+80
    d.rounded_rectangle(((W-bw)/2,y0-22,(W+bw)/2,y0+tot+16),24,fill=(10,8,26,150))
    y=y0
    gold=(n in(1,48))
    for s in hl:
        w=FH.getlength(s); d.text(((W-w)/2,y),s,font=FH,fill=(242,195,91) if gold else (255,247,232),stroke_width=2,stroke_fill=(20,16,40)); y+=62
    y+=10
    for s in el:
        w=FE.getlength(s); d.text(((W-w)/2,y),s,font=FE,fill=(215,210,232),stroke_width=1,stroke_fill=(20,16,40)); y+=40
    lab=chap_label(n)
    if lab: d.text((60,44),lab,font=FL,fill=(226,184,92),stroke_width=2,stroke_fill=(14,12,32))
    _cap[n]=im; return im
def line_at(t):
    cur=None
    for l in T['lines']:
        if l['start']-0.15<=t: cur=l['n']
    return cur
def card_img(c,u,dur):
    hi1,hi2,en1,en2=c['txt']; im=base.copy(); d=ImageDraw.Draw(im)
    a=max(0,min(1,u/0.5,(dur-u)/0.5))
    def ct(y,s,f,col):
        w=f.getlength(s); d.text(((W-w)/2,y),s,font=f,fill=tuple(int(cc*a+14*(1-a)) for cc in col))
    ct(250,hi1,FT2,(226,184,92)); ct(370,hi2,FT,(255,247,232)); ct(560,en1.upper(),FL,(226,184,92)); ct(610,en2,FE,(205,200,225))
    return im
def render(f0,f1,out):
    p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p',out],stdin=subprocess.PIPE)
    for fi in range(f0,f1):
        t=fi/FPS; ic=in_card(t)
        if ic: p.stdin.write(card_img(ic[0],ic[1],ic[2]).tobytes()); continue
        im=frame_for(t).convert('RGBA'); im.alpha_composite(SHADE)
        n=line_at(t)
        if n: im.alpha_composite(caption(n))
        p.stdin.write(im.convert('RGB').tobytes())
    p.stdin.close(); p.wait()
def still_at(t,out):
    ic=in_card(t)
    if ic: card_img(*ic).save(out); return
    im=frame_for(t).convert('RGBA'); im.alpha_composite(SHADE); n=line_at(t)
    if n: im.alpha_composite(caption(n))
    im.convert('RGB').save(out,quality=85)
if __name__=='__main__':
    if sys.argv[1]=='still': still_at(float(sys.argv[2]),sys.argv[3])
    else: render(int(sys.argv[1]),int(sys.argv[2]),sys.argv[3])
