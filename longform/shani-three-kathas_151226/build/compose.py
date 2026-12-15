import json,subprocess,numpy as np,sys,os
from PIL import Image,ImageDraw,ImageFont,ImageFilter
from shots import SHOTS
FPS=24; W,H=1920,1080; CW,CH=562,1000; CX,CY=140,40
G='/mnt/project-files/naad-katha-builds/shani-ganesha_061226'
T=json.load(open('timeline.json')); L={l['n']:l for l in T['lines']}; TOT=T['total']
# ---- shot table with absolute times
sh=[]
for (ln,off,src) in SHOTS: sh.append([L[ln]['start']+off,src])
sh[0][0]=0.0
# card intervals
cards=[(c['start'],c['end'],c) for c in T['cards']]
for i,s in enumerate(sh): s.append(sh[i+1][0] if i+1<len(sh) else TOT)
def in_card(t):
    for a,b,c in cards:
        if a<=t<b: return c,(t-a),(b-a)
    return None
# ---- sources
def cover(im,w=CW,h=CH):
    r=max(w/im.width,h/im.height); im=im.resize((int(im.width*r+.5),int(im.height*r+.5)),Image.LANCZOS)
    x=(im.width-w)//2; y=(im.height-h)//2; return im.crop((x,y,x+w,y+h))
_cache={}
def clip_frames(path,off,need,desat=False):
    key=(path,off,round(need,2),desat)
    if key in _cache: return _cache[key]
    if len(_cache)>3: _cache.pop(next(iter(_cache)))
    dur=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',path],capture_output=True,text=True).stdout)
    avail=dur-off-0.05; sp=1.0
    if need>avail: sp=max(0.55,avail/need)
    vf=f"setpts=PTS/{sp},fps={FPS},scale={CW}:{CH}:force_original_aspect_ratio=increase,crop={CW}:{CH}"+(",hue=s=0.25,eq=brightness=-0.05" if desat else "")
    raw=subprocess.run(['ffmpeg','-v','error','-ss',str(off),'-i',path,'-vf',vf,'-frames:v',str(int(need*FPS)+2),'-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True,check=True).stdout
    fr=np.frombuffer(raw,np.uint8).reshape(-1,CH,CW,3)
    if len(fr)*1.0/FPS < need-0.4: print('FREEZE WARNING',path,off,need,len(fr)/FPS,file=sys.stderr)
    _cache[key]=fr; return fr
_st={}
def still(path):
    if path not in _st:
        im=Image.open(path).convert('RGB'); im=cover(im,int(CW*1.6),int(CH*1.6)); _st[path]=im
    return _st[path]
def kb(im,u,mode):
    # ken burns: u in 0..1
    if mode=='in': z=1.0+0.18*u; cx,cy=.5,.42
    elif mode=='out': z=1.18-0.18*u; cx,cy=.5,.45
    elif mode=='linga': z=1.35+0.1*u; cx,cy=.5,.68
    else: z=1.04+0.10*u; cx,cy=.5,.5-0.03*u
    w=im.width/z; h=im.height/z; x=(im.width-w)*cx; y=(im.height-h)*cy
    return im.resize((CW,CH),Image.BILINEAR,box=(x,y,x+w,y+h))
CHAAL='chaal_nocap.mp4'
def frame_for(t):
    for s in sh:
        if s[0]<=t<s[2]: a,src,b=s; break
    p=src.split(':'); u=(t-a)/max(.01,b-a); k=int((t-a)*FPS)
    if p[0] in('g','lib','c'):
        if p[0]=='g': path=f'gclips/{p[1]}.mp4'; off=float(p[2]); ds=len(p)>3 and p[3]=='desat'
        elif p[0]=='lib': path=':'.join(p[1:-1]); off=float(p[-1]); ds=False
        else: path=CHAAL; off=float(p[1]); ds=False
        fr=clip_frames(path,off,b-a,ds); return Image.fromarray(fr[min(k,len(fr)-1)])
    if p[0]=='gs': im=still(f'{G}/stills/{p[1]}.jpg'); mode=p[2] if len(p)>2 else ''
    else: im=still(f'new/{p[1]}.png'); mode=p[2] if len(p)>2 else ''
    f=kb(im,u,mode)
    if mode=='desat': f=Image.fromarray((np.asarray(f)*0.75).astype(np.uint8)).convert('L').convert('RGB')
    return f
# ---- static layers
def font(n,s): return ImageFont.truetype(f'fonts/{n}',s,layout_engine=ImageFont.Layout.RAQM)
FH=font('Hind-Bold.ttf',50); FE=font('Hind-Bold.ttf',31); FL=font('Hind-Bold.ttf',28); FT=font('TiroDevanagariHindi.ttf',110); FT2=font('TiroDevanagariHindi.ttf',64)
base=Image.new('RGB',(W,H),(14,12,32))
g=np.linspace(0,1,H)[:,None]*np.ones((1,W)); arr=np.zeros((H,W,3),np.float32); arr[...]=[14,12,32]; arr+= (g[:,:,None]*np.array([10,4,20])); base=Image.fromarray(arr.clip(0,255).astype(np.uint8))
rng=np.random.default_rng(1); st=ImageDraw.Draw(base)
for _ in range(260):
    x,y=rng.integers(0,W),rng.integers(0,H); r=rng.choice([1,1,1,2]); c=int(rng.integers(90,200)); st.ellipse((x,y,x+r,y+r),fill=(c,c,min(255,c+30)))
mask=Image.new('L',(CW,CH),0); ImageDraw.Draw(mask).rounded_rectangle((0,0,CW-1,CH-1),22,fill=255)
frame_ol=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(frame_ol)
d.rounded_rectangle((CX-6,CY-6,CX+CW+5,CY+CH+5),26,outline=(226,184,92,255),width=4)
shadow=Image.new('RGBA',(W,H),(0,0,0,0)); ImageDraw.Draw(shadow).rounded_rectangle((CX+10,CY+16,CX+CW+18,CY+CH+22),26,fill=(0,0,0,150)); shadow=shadow.filter(ImageFilter.GaussianBlur(18))
PX0,PX1=CX+CW+90,W-90; PW=PX1-PX0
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
    hl=wrap(l['hi'],FH,PW-60); el=wrap(l['en'],FE,PW-60)
    hh=len(hl)*72; eh=len(el)*44; tot=hh+24+eh; y0=(H-tot)//2+20
    d.rounded_rectangle((PX0-10,y0-36,PX1+10,y0+tot+30),28,fill=(10,8,26,175),outline=(226,184,92,110),width=2)
    y=y0
    for s in hl:
        gold=(n in(1,48)); d.text((PX0+20,y),s,font=FH,fill=(242,195,91) if gold else (255,247,232),stroke_width=2,stroke_fill=(20,16,40)); y+=72
    y+=24; d.line((PX0+20,y-14,PX0+180,y-14),fill=(226,184,92,160),width=2)
    for s in el: d.text((PX0+20,y),s,font=FE,fill=(205,200,225)); y+=44
    lab=chap_label(n)
    if lab: d.text((PX0+10,70),lab,font=FL,fill=(226,184,92))
    _cap[n]=im; return im
def line_at(t):
    cur=None
    for l in T['lines']:
        if l['start']-0.15<=t: cur=l['n']
    return cur
def card_img(c,u,dur):
    hi1,hi2,en1,en2=c['txt']; im=base.copy(); d=ImageDraw.Draw(im)
    a=min(1,u/0.5,(dur-u)/0.5); a=max(0,a)
    def ct(y,s,f,col):
        w=f.getlength(s); d.text(((W-w)/2,y),s,font=f,fill=tuple(int(cc*a+14*(1-a)) for cc in col))
    ct(250,hi1,FT2,(226,184,92)); ct(370,hi2,FT,(255,247,232)); ct(560,en1.upper(),FL,(226,184,92)); ct(610,en2,FE,(205,200,225))
    return im
def render(f0,f1,out):
    p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p',out],stdin=subprocess.PIPE)
    for fi in range(f0,f1):
        t=fi/FPS; ic=in_card(t)
        if ic: p.stdin.write(card_img(ic[0],ic[1],ic[2]).tobytes()); continue
        fr=frame_for(t)
        amb=fr.resize((160,90),Image.BILINEAR).filter(ImageFilter.GaussianBlur(5)).resize((W,H),Image.BILINEAR)
        im=Image.blend(base,amb,0.33).convert('RGBA')
        im.alpha_composite(shadow); im.paste(fr,(CX,CY),mask); im.alpha_composite(frame_ol)
        n=line_at(t)
        if n: im.alpha_composite(caption(n))
        p.stdin.write(im.convert('RGB').tobytes())
    p.stdin.close(); p.wait()
if __name__=='__main__':
    f0,f1,out=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3]; render(f0,f1,out)
