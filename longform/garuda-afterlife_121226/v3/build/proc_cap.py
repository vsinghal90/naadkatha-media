import numpy as np
SR=44100
def cap(a,thr=0.012,maxgap=0.30,win=0.02):
    n=int(win*SR);env=np.sqrt(np.convolve(a*a,np.ones(n)/n,'same'));q=env<thr
    out=[];i=0;N=len(a)
    while i<N:
        if q[i]:
            j=i
            while j<N and q[j]: j+=1
            g=j-i
            keep=min(g,int(maxgap*SR)) if g>int(0.12*SR) else g
            h=keep//2;out.append(a[i:i+h]);out.append(a[j-(keep-h):j]);i=j
        else:
            j=i
            while j<N and not q[j]: j+=1
            out.append(a[i:j]);i=j
    return np.concatenate(out)
