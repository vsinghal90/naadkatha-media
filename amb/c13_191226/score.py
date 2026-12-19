import json,sys,random,subprocess,pretty_midi as pm
W=sys.argv[1]; tl=json.load(open(W+'tl.json')); TOT=tl['TOT']; st={k:a for a,b,k in tl['lines']}
mid=pm.PrettyMIDI(initial_tempo=84)
def inst(p,nm): i=pm.Instrument(program=p,name=nm); mid.instruments.append(i); return i
TP=inst(104,'tanpura'); PD=inst(89,'pad'); CE=inst(42,'cello'); ST=inst(48,'strings'); TI=inst(47,'timp')
FL=inst(73,'flute'); HP=inst(46,'harp'); BL=inst(14,'bells'); CH=inst(52,'choir'); TK=inst(116,'taiko'); PZ=inst(45,'pizz')
def n(i,p,t,d,v):
    if d>0 and 0<=t<TOT: i.notes.append(pm.Note(velocity=int(max(1,min(127,v))),pitch=int(p),start=t,end=min(TOT,t+d)))
def chord(i,t,d,ps,v): [n(i,p,t,d,v) for p in ps]
Sa=50
MI=lambda k:Sa+[0,2,3,5,7,8,10][k%7]+12*(k//7)   # natural minor (tension, no augmented 2nd)
MA=lambda k:Sa+[0,2,4,5,7,9,11][k%7]+12*(k//7)   # major (grace)
t=0
while t<TOT-2:
    for j,(p,v) in enumerate([(Sa+7,30),(Sa+12,26),(Sa+12,26),(Sa,34)]): n(TP,p,t+j*1.2,4.4,v)
    t+=4.8
def chase(a,b,v=1.0):
    t=a
    while t<b-0.2:
        n(TK,36,t,0.3,int(96*v)); n(TK,36,t+0.36,0.2,int(70*v)); n(TK,38,t+0.72,0.2,int(80*v))
        n(CE,MI(0)-12,t,0.3,int(72*v)); n(CE,MI(1)-12,t+0.36,0.3,int(60*v)); n(CE,MI(2)-12,t+0.72,0.3,int(64*v)); t+=1.08
    chord(ST,a,b-a,[MI(0)-12,MI(2),MI(4)],int(44*v))
# motif: rising bansuri phrase like the spinning chakra
def motif(t,base=MA,v=58,oct_=12):
    for k,(deg,d) in enumerate([(0,.3),(2,.3),(4,.3),(7,1.2)]): n(FL,base(deg)+oct_,t,d*1.05,v); t+=d
A=st['n04']; chase(0,A-0.3); n(TK,36,0,1.5,112); n(TI,Sa-12,0,2.5,100); motif(st['n03']+0.2,MI,52)
# palace calm
chord(PD,A,st['n09a']-A,[Sa-12,Sa+7,MA(2)+12],34)
for k in range(8): n(HP,MA(k)+12,A+k*0.2,1.8,46)
t=st['n06']
while t<st['n09a']-0.6: n(PZ,MA(4),t,0.2,40); n(PZ,MA(3),t+0.6,0.2,36); t+=1.2   # ticking time
# fire hit
F=st['n09a']; E=st['n12']
n(TK,36,F+0.1,1.5,100); n(TI,Sa-12,F,2.5,90); chord(CH,F,E-F,[MI(0),MI(2)+12],40); chord(PD,F,E-F,[Sa-12,Sa-7,MI(2)],44)
for k in range(12): n(TI,Sa-12,st['n09b']-1.2+k*0.1,0.2,48+k*5)
n(TK,36,st['n11']+0.05,1.2,110); n(BL,Sa+24,st['n11']+0.05,3,64)
# chase drums again
chase(E,st['n14']-0.3,1.0)
# waiting drone (seasons)
S14=st['n14']; chord(PD,S14,st['n15']-S14,[Sa-12,Sa+7],30); motif(S14+0.5,MI,40,0)
# Vishnu: warm strings + harp, quiet under the voice
V=st['n15']; chord(ST,V,st['n18']-V,[MA(0)-12,MA(4),MA(7)],40)
t=V
while t<st['n18']-0.5:
    for k,deg in enumerate([0,4,7,11]): n(HP,MA(deg)+12,t+k*0.3,1.6,36)
    t+=2.4
n(BL,Sa+24,st['v16']-0.1,3,50)
# grace: sage at feet, prayer (soft), chakra calms (swell), bhojan
G=st['n18']; chord(PD,G,st['n20']-G,[Sa-12,Sa+7],30); chord(CE,G,st['n20']-G,[MA(0)-12],32)
C=st['n20']; motif(C+0.1,MA,62); chord(ST,C,TOT-C,[MA(0)-12,MA(4),MA(7)],48)
for k in range(10): n(HP,MA(k)+12,C+0.6+k*0.22,1.6,48)
t=st['n22']+0.3
for deg,d in [(4,1.0),(5,.6),(7,1.6),(9,.6),(7,1.0),(4,1.8)]:
    n(FL,MA(deg)+12,t,d*1.05,44); t+=d
motif(st['n23']+0.6,MA,54); n(BL,Sa+24,TOT-3.0,3,50)
mid.write(W+'score.mid')
subprocess.run(['fluidsynth','-ni','-g','0.8','-r','48000','-F',W+'score_raw.wav','/usr/share/sounds/sf2/FluidR3_GM.sf2',W+'score.mid'],check=True,capture_output=True)
subprocess.run(['ffmpeg','-y','-v','error','-i',W+'score_raw.wav','-t',f'{TOT:.3f}','-ac','1','-ar','48000','-af','afade=t=out:st=%.2f:d=1.5'%(TOT-1.6),W+'score.wav'],check=True)
print('score ok')
