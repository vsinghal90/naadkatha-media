import cv2,numpy as np,json,sys,glob,os
yn=cv2.FaceDetectorYN.create('models/yunet.onnx','',(320,320),0.5,0.3,50)

out={}
for p in sys.argv[1:]:
    im=cv2.imread(p); H,W=im.shape[:2]; faces=[]
    for sc in (0.5,0.33,0.25):
        sm=cv2.resize(im,None,fx=sc,fy=sc); h,w=sm.shape[:2]; yn.setInputSize((w,h))
        _,f=yn.detect(sm)
        if f is not None:
            for r in f:
                x,y,bw,bh=r[:4]/sc; faces.append(dict(src='yunet',x=x/W,y=y/H,w=bw/W,h=bh/H,score=float(r[14]),eyes=[float(r[4]/sc/W),float(r[5]/sc/H),float(r[6]/sc/W),float(r[7]/sc/H)],mouth=[float((r[10]+r[12])/2/sc/W),float((r[11]+r[13])/2/sc/H)]))

    # dedupe yunet by IoU
    keep=[]
    for f in sorted(faces,key=lambda f:-f['score']):
        if all(abs(f['x']+f['w']/2-k['x']-k['w']/2)>k['w']/2 or abs(f['y']+f['h']/2-k['y']-k['h']/2)>k['h']/2 for k in keep): keep.append(f)
    out[os.path.basename(p)]=[{k:(round(v,3) if isinstance(v,float) else v) for k,v in f.items() if k!='eyes'} for f in keep]
    print(os.path.basename(p),[(f['src'],round(f['x']+f['w']/2,2),round(f['y']+f['h']/2,2),round(f['h'],3),round(f['score'],2)) for f in keep])
json.dump(json.loads(json.dumps(out,default=float)),open('faces.json','w'),indent=1)
