"""DP pass (test, 20 Nov 2026): writes part D of shots_dp.js from the face/subject positions.
The script's Camera column still picks the MOVE; the DP decides where it aims, how big the subject is
at the start and end, how fast it gets there, where the focus sits (the subject stays put, the world moves)
and the light (a soft key on the subject, falloff around it, a grade per rasa)."""
import json,re,cv2
WEB='../web/'
F=json.load(open('faces_201126.json'))
def face(img,i=0):
    f=F[img+'_hd.jpg'][i]; d=cv2.imread(WEB+img+'_d.jpg',0)/255.; h,w=d.shape
    cx,cy=f['x']+f['w']/2,f['y']+f['h']/2
    return dict(x=cx,y=cy,h=f['h'],mx=f['mouth'][0],my=f['mouth'][1],D=float(d[int(cy*h),int(cx*w)]))
def clamp_mirror(c):   # same maths as cam() in the template
    lo=min(c['z']*(1-c['k']*c['f']),c['z']*(1+c['k']*(1-c['f'])))
    if lo<1.02: c['z']*=1.02/lo
    s2=min(c['z']*(1-c['k']*c['f']),c['z']*(1+c['k']*(1-c['f']))); mx=.5/s2+.004
    c['cx']=min(1-mx,max(mx,c['cx'])); c['cy']=min(1-mx,max(mx,c['cy'])); return c
def aim(img,z,k,at='face',fy=.40,fx=.5,i=0):
    s=face(img,i); px,py=(s['x'],s['y']-.1*s['h']) if at=='face' else (s['mx'],s['my'])
    c=dict(cx=px+(.5-fx)/z,cy=py+(.5-fy)/z,z=z,k=k,f=round(s['D'],2))
    clamp_mirror(c); return {k_:round(v,3) for k_,v in c.items()}
def where(img,c,i=0):   # frame position and size of the face, crown and chin, for the report
    s=face(img,i); z=c['z']
    return dict(eye=round(.5+(s['y']-.1*s['h']-c['cy'])*z,2),x=round(.5+(s['x']-c['cx'])*z,2),size=round(s['h']*z,2),
                crown=round(.5+(s['y']-1.0*s['h']-c['cy'])*z,2),chin=round(.5+(s['y']+.6*s['h']-c['cy'])*z,2))
def key(img,amt,at='face',i=0):
    s=face(img,i); return [round(s['x'] if at=='face' else s['mx'],3),round((s['y'] if at=='face' else s['my']),3),amt]
J=lambda d:'{'+','.join(f"{k}:{v}" for k,v in d.items())+'}'
def M(a,b,o=None): return f"M({J(a)},{J(b)}{','+o if o else ''})"
cur=open('shots_k.js',encoding='utf-8').read().strip()
C=re.search(r"shots:\[(.*)\]\}\}$",cur,re.S).group(1)
cl={m.group(1):m.group(0) for m in re.finditer(r"\{from:'(k\w+)'.*?\},?\n",C+'\n')}
D=[]; report=[]
def pic(fr,img,a,b,opt,g,pt,kl,title,desc,extra=''):
    D.append(f"{{from:'{fr}'{',at:0' if fr=='k01' else ''},img:'{img}'{'' if fr=='k01' else ',cut:1'},g:{g},pt:{pt},key:{kl},{extra}m:{M(a,b,opt)},title:'{title}',desc:'{desc}'}}")
    report.append((fr,img,where(img,a),where(img,b)))
def keep(fr,g,title=None):
    s=cl[fr].rstrip(',\n'); s=re.sub(r"g:\[[^\]]*\]",'g:'+g,s,1)
    if title: s=re.sub(r"title:'[^']*'","title:'"+title+"'",s)
    D.append(s)
# k01 hook: quick push-in, settles on the sleeping face, warm low key
a=aim('p01',1.12,.10); b=aim('p01',1.75,.40,fy=.42)
pic('k01','p01',a,b,"{e:'out',d:.75}",'[1.04,1.03,1.06]',"[['dust',8],['gold',4]]",key('p01',.18),
    'Hook: quick push-in that lands on his sleeping face (DP: aim at the detected face, settles at 75% of the line)','Low key: his face lit, the cave falls into shadow.')
# k02 vertigo: true dolly zoom, mouth stays the same size, the cave stretches
a=aim('p01',1.95,.0,'mouth',fy=.46); b=dict(a,k=.55)
pic('k02','p01',a,b,"{e:'lin'}",'[1.0,1.0,1.08]',"[['dust',6]]",key('p01',.30,'mouth'),
    '"फिसलाई गई थी": true dolly zoom on his mouth (DP: the mouth holds still, only the cave moves)','Focus set at the depth of his mouth, so his face keeps its size while the room stretches.')
keep('k03','[1.08,1.0,1.05]','Tapas: FLOW CLIP F1, fire (DP: hotter, more saturated: vira)')
keep('k04','[.9,.95,1.08]','"देवता काँप उठे": FLOW CLIP F2 (DP: cooler and harder: fear)')
# k06 reveal: from Brahma who calls, across to Saraswati who arrives
a=aim('p06',1.12,.10); b=aim('p06',2.5,.08,fy=.40,i=1)
pic('k06','p06',a,b,"{w:[.012,.008,.6]}",'[1.04,1.04,1.0]',"[['gold',14]]",key('p06',.12,'face',1),
    'Saraswati arrives: wide on both, then the camera finds her (DP: push-in to a close-up of Saraswati)','Starts wide on Brahma and Saraswati, ends on her face, which sat half off the left edge before.',extra='glow:.3,')
a=aim('p06',1.90,.10); b=aim('p06',2.0,.16)
pic('k06b','p06',a,b,"{e:'lin'}",'[1.02,1.05,1.02]',"[['gold',8]]",key('p06',.15),
    'Brahma speaks: near-still close-up, focus on his face','Background drifts, his face holds.')
a=aim('p07',1.15,.10); b=aim('p07',1.75,.30,'mouth',fy=.40)
pic('k07','p07',a,b,None,'[1.02,1.02,1.05]',"[['gold',10]]",key('p07',.30,'mouth'),
    'Viewer knows: slow push-in that ends on the light at his lips (DP: aim at the mouth)','Everything but his mouth sinks into shadow.')
a=aim('p04',1.55,.15); b=aim('p04',2.3,.30)
pic('k08','p04',a,b,"{e:'out',d:.65}",'[1.03,1.05,1.0]',"[['gold',8]]",key('p04',.15),
    '"वर माँगो": quick push-in that lands on the face of Brahma','Settles fast and holds for the command.')
keep('k09','[1.0,1.0,1.02]')
a=aim('p07',1.75,.30,'mouth',fy=.40); b=aim('p07',1.15,.10)
pic('k10','p07',a,b,"{e:'out'}",'[1.02,1.04,1.0]',"[['gold',16]]",key('p07',.20,'mouth'),
    '"तथास्तु": pull-back from his lips as the light leaves','Starts where k07 ended, so the two shots join.',extra='glow:.35,')
keep('k11','[.88,.96,1.04]','His regret: GEMINI CLIP G2 (DP: colour drains a little: karuna)')
a=aim('p01',1.40,.12,fy=.42); b=aim('p01',1.50,.22,fy=.42)
pic('k12','p01',a,b,"{e:'lin'}",'[1.03,1.10,1.0]',"[['gold',10],['dust',4]]",key('p01',.15),
    'Aha, RING ending: near-still on the sleeping face, focus on him','Same face as the hook, now we know why he sleeps.',extra='glow:.3,')
keep('k13','[1.0,.95,1.0]')
out="{C:"+cur[cur.index('{C:')+3:-1]+",D:{hits:[],shots:[\n "+",\n ".join(D)+"]}}"
open('shots_dp.js','w',encoding='utf-8').write(out)
for r in report: print(r)
