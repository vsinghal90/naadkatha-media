import cv2,numpy as np,subprocess,math,sys
SP='/tmp/claude-0/-home-user/3da757a7-f5f4-57ef-b5d4-d246c1f53f2b/scratchpad'
IN=SP+'/out/lakshmi_v6_clean_031226.mp4'; OUT=sys.argv[1]; W,H=1080,1920
BOX={'A':(459,780,451,656),'B':(852,948,415,597),'C':(459,756,440,645),'D':(856,954,419,600),'E':(841,943,410,600),'F':(457,774,442,655),'G':(853,951,418,597),'H':(454,773,449,653)}
segs=[l.split() for l in open(SP+'/lip/segs.txt')]
lips={};masks={};start={}
for n,a,b,k,ls in segs:
    cap=cv2.VideoCapture(f'{SP}/lipout/{n}_lip.mp4');fr=[]
    while True:
        ok,f=cap.read()
        if not ok:break
        fr.append(f)
    lips[n]=fr; start[n]=math.ceil(float(a)*24-1e-6)
    y0,y1,x0,x1=BOX[n]; m=np.zeros((H,W),np.float32)
    cv2.ellipse(m,((x0+x1)//2,(y0+y1)//2),((x1-x0)//2+10,(y1-y0)//2-2),0,0,360,1,-1)
    masks[n]=cv2.GaussianBlur(m,(0,0),9)[...,None]
dec=subprocess.Popen(['ffmpeg','-v','error','-i',IN,'-f','rawvideo','-pix_fmt','bgr24','-'],stdout=subprocess.PIPE)
enc=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r','24','-i','-','-i',IN,'-map','0:v','-map','1:a','-c:v','libx264','-preset','medium','-crf','18','-pix_fmt','yuv420p','-c:a','copy','-movflags','+faststart',OUT],stdin=subprocess.PIPE)
i=0;used=0
while True:
    b=dec.stdout.read(W*H*3)
    if len(b)<W*H*3:break
    f=np.frombuffer(b,np.uint8).reshape(H,W,3)
    for n in lips:
        k=i-start[n]
        if 0<=k<len(lips[n]):
            m=masks[n]; L=lips[n][k].astype(np.float32); F=f.astype(np.float32); w=m[...,0]>0.3
            L+= (F[w].mean(0)-L[w].mean(0)); f=np.clip(F*(1-m)+L*m,0,255).astype(np.uint8); used+=1
    enc.stdin.write(np.ascontiguousarray(f).tobytes()); i+=1
enc.stdin.close();enc.wait();print('frames',i,'lip frames',used)
