import parselmouth,sys
from parselmouth.praat import call
f,o,secs,st=sys.argv[1],sys.argv[2],float(sys.argv[3]),float(sys.argv[4])
s=parselmouth.Sound(f); d=s.duration
m=call(s,"To Manipulation",0.01,75,500); pt=call(m,"Extract pitch tier")
n=call(pt,"Get number of points")
P=[(call(pt,"Get time from index",i),call(pt,"Get value at index",i)) for i in range(1,n+1)]
last=max(t for t,_ in P); start=last-secs
v0=[v for t,v in P if t<=start][-1]
call(pt,"Remove points between",0,d)
for t,v in P:
    if t>start: k=(t-start)/secs; v=v0*2**((st*k)/12)
    call(pt,"Add point",t,v)
call([m,pt],"Replace pitch tier"); call(m,"Get resynthesis (overlap-add)").save(o,"WAV")
