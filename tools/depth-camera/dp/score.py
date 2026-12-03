import cv2,json,sys,numpy as np
yn=cv2.FaceDetectorYN.create(sys.argv[2],'',(320,320),0.6,0.3,50)
S=sys.argv[1]
def faces(p):
    im=cv2.imread(p); H,W=im.shape[:2]; sm=cv2.resize(im,(540,960)); yn.setInputSize((540,960)); _,f=yn.detect(sm)
    return [] if f is None else [((r[0]+r[2]/2)/540,(r[1]+r[3]/2)/960,r[3]/960) for r in f]
for P in 'CD':
    sh=json.load(open(f'{S}/{P}_shots.json')); ok=tot=0; rows=[]; lum=[]
    for i,t0,t1,img,k,vid in sh:
        for j in range(3):
            p=f'{S}/{P}_{i:02d}_{j}.jpg'; g=cv2.imread(p,0); lum.append(g.mean()/2.55)
            if vid or k=='k13': continue
            F=faces(p); tot+=1
            main=max(F,key=lambda f:f[2]) if F else None
            good=bool(main) and .12<=main[0]<=.88 and .08<=main[1]<=.62
            ok+=good; rows.append((k,j,None if not main else tuple(round(float(v),2) for v in main),good))
    print(P,f'main face found and inside the safe zone: {ok}/{tot} = {100*ok/tot:.0f}%', 'mean size', round(float(np.mean([r[2][2] for r in rows if r[2]])),3))
    for r in rows:
        if not r[3]: print('   miss',r)
