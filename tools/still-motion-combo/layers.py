# Split a still into subject + filled-in background (LaMa), like Parallax Maker's slice+inpaint step.
# python layers.py name  -> web/<name>_mask.png, web/<name>_bg.jpg, web/<name>_bgd.png
import sys,cv2,numpy as np,onnxruntime as ort
n=sys.argv[1]; im=cv2.imread(f'web/{n}_hd.jpg'); d=cv2.imread(f'web/{n}_dfull.png',0)
t,_=cv2.threshold(d,0,255,cv2.THRESH_BINARY+cv2.THRESH_OTSU)
m=(d>t).astype(np.uint8)
k=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(15,15)); m=cv2.morphologyEx(m,cv2.MORPH_OPEN,k)
cnt,lab,st,_=cv2.connectedComponentsWithStats(m); keep=np.zeros_like(m)
for i in range(1,cnt):
    if st[i,4]>0.01*m.size: keep[lab==i]=1
m=keep
m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(31,31)))
ff=m.copy()*255; h_,w_=ff.shape; fm=np.zeros((h_+2,w_+2),np.uint8); cv2.floodFill(ff,fm,(0,0),128)
m=((ff!=128)).astype(np.uint8)            # fill every hole inside the figure (no background peeking through)
m=cv2.dilate(m,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(21,21)))   # keep stray hair strands on the figure layer
print(n,'otsu',t,'subject share',round(m.mean(),2))
cv2.imwrite(f'web/{n}_mask.png',cv2.GaussianBlur(m*255,(0,0),5))
hole=cv2.dilate(m,np.ones((61,61),np.uint8))   # fill a bit wider than the subject so no halo stays behind
s=ort.InferenceSession('models/lama.onnx',providers=['CPUExecutionProvider'])
W,H=576,1024; ims=cv2.resize(im,(W,H),interpolation=cv2.INTER_AREA); hs=cv2.resize(hole,(W,H),interpolation=cv2.INTER_NEAREST)
out=ims.astype(np.float32).copy(); acc=np.zeros((H,W,1),np.float32); res=np.zeros_like(out)
for y0 in (0,224,448):
    c=ims[y0:y0+576]; hm=hs[y0:y0+576]
    x=cv2.resize(cv2.cvtColor(c,cv2.COLOR_BGR2RGB),(512,512)).astype(np.float32)/255
    mm=cv2.resize(hm,(512,512),interpolation=cv2.INTER_NEAREST).astype(np.float32)
    o=s.run(None,{'image':x.transpose(2,0,1)[None],'mask':mm[None,None]})[0][0].transpose(1,2,0)
    o=o if o.max()>2 else o*255
    o=cv2.cvtColor(cv2.resize(np.clip(o,0,255).astype(np.uint8),(576,576),interpolation=cv2.INTER_CUBIC),cv2.COLOR_RGB2BGR).astype(np.float32)
    w=np.ones((576,1,1),np.float32); w[:96,0,0]=np.linspace(.05,1,96) if y0>0 else 1; w[-96:,0,0]=np.linspace(1,.05,96) if y0<448 else 1
    res[y0:y0+576]+=o*w; acc[y0:y0+576]+=w
res/=acc
big=cv2.resize(res,(1080,1920),interpolation=cv2.INTER_CUBIC)
a=cv2.GaussianBlur(hole.astype(np.float32),(0,0),4)[...,None]
bg=(im*(1-a)+big*a).clip(0,255).astype(np.uint8); cv2.imwrite(f'web/{n}_bg.jpg',bg,[cv2.IMWRITE_JPEG_QUALITY,93])
bd=cv2.inpaint(d,(hole*255).astype(np.uint8),25,cv2.INPAINT_TELEA); cv2.imwrite(f'web/{n}_bgd.png',bd)
