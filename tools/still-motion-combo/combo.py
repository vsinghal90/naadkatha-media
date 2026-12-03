# Combo: DepthFlow moves the filled-in background and the subject separately, then stacks them.
# python combo.py name move out.mp4
import sys,subprocess,cv2,numpy as np
n,mv,out=sys.argv[1:4]; py=sys.executable; t=f'tmp_{n}_{mv}'
subprocess.run([py,'code/df_render.py',f'web/{n}_bg.jpg',f'web/{n}_bgd.png',mv,t+'_bg.mp4'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL,check=True)
subprocess.run([py,'code/df_render.py',f'web/{n}_hd.jpg',f'web/{n}_dfull.png',mv,t+'_fg.mp4'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL,check=True)
mrgb=f'web/{n}_maskrgb.png'; cv2.imwrite(mrgb,cv2.cvtColor(cv2.imread(f'web/{n}_mask.png',0),cv2.COLOR_GRAY2BGR))
subprocess.run([py,'code/df_render.py',mrgb,f'web/{n}_dfull.png',mv,t+'_m.mp4'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL,check=True)
subprocess.run(['ffmpeg','-loglevel','error','-y','-i',t+'_bg.mp4','-i',t+'_fg.mp4','-i',t+'_m.mp4','-filter_complex',
 '[2:v]format=gray,curves=all=0/0 0.35/0 0.65/1 1/1[m];[1:v][m]alphamerge[f];[0:v][f]overlay=format=auto','-c:v','libx264','-crf','20','-pix_fmt','yuv420p',out],check=True)
