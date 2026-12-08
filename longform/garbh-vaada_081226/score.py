# Code-composed score with real recorded samples (FluidR3_GM soundfont, MIT licence).
# Raag Bhupali feel on Sa=C (C D E G A); A-minor colour (same notes) for memory; chapter cues follow the voice timeline.
# usage: python3 score.py <timeline.js> <out.wav>
import json,sys,subprocess,pretty_midi as pm
TLF,OUT=sys.argv[1:3]
s=open(TLF,encoding='utf-8').read(); TL=json.loads(s[s.index('{'):s.rindex('}')+1])
L={l['n']:l for l in TL['lines']}; S=lambda n:L[n]['start']; E=lambda n:L[n]['end']; TOT=TL['total']
mid=pm.PrettyMIDI(initial_tempo=66)
def inst(prog,name,ch=None):
    i=pm.Instrument(program=prog,name=name); mid.instruments.append(i); return i
FL=inst(73,'flute'); SH=inst(77,'shakuhachi'); ST=inst(49,'slow strings'); STT=inst(44,'tremolo strings')
CE=inst(42,'cello'); HP=inst(46,'harp'); DU=inst(15,'dulcimer/santoor'); CL=inst(8,'celesta')
SI=inst(104,'sitar tanpura'); TI=inst(47,'timpani'); MB=inst(10,'music box'); PD=inst(89,'warm pad'); GL=inst(9,'glockenspiel')
def n(i,p,t,d,v):
    if d>0 and t<TOT: i.notes.append(pm.Note(velocity=int(max(1,min(127,v))),pitch=int(p),start=max(0,t),end=min(TOT,t+d)))
def phrase(i,t,notes,v=70,leg=1.08):
    for p,d in notes:
        if p: n(i,p,t,d*leg,v)
        t+=d
    return t
def chord(i,t,d,ps,v): [n(i,p,t,d,v) for p in ps]
C,Am,G6,Cadd=[48,55,64],[45,52,60],[43,50,64],[48,55,62,64]
# --- tanpura from sitar plucks (P S' S' S), whole piece except the birth rush and silence
t=0.0
while t<TOT-3:
    if not (S(49)<t<S(54)+1):
        for j,(p,v) in enumerate([(43,34),(48,30),(48,30),(36,38)]): n(SI,p,t+j*1.25,4.5,v)
    t+=5.0
# --- ch1 question: one long shakuhachi call, then the opening motif P D S'
phrase(SH,0.3,[(67,1.6),(69,0.8),(72,2.6)],58)
# --- ch2 three texts: santoor arpeggios + low strings
def arp(t0,t1,roots,v=46,step=0.32):
    t=t0;k=0
    while t<t1:
        r=roots[k%len(roots)]; pat=[r,r+7,r+12,r+16,r+19,r+16,r+12,r+7] if r%12==0 else [r,r+7,r+12,r+15,r+19,r+15,r+12,r+7]
        for p in pat:
            if t>=t1: break
            n(DU,p,t,1.2,v); t+=step
        t+=step*2;k+=1
arp(S(2)-0.3,S(9)-1,[60,57,55,60])
for k,(tt,ch) in enumerate([(S(2),C),(S(4),Am),(S(6),G6),(S(7)+3,C)]): chord(ST,tt,9,ch,40)
# --- ch3 first night: celesta twinkles + harp, flute fragments in the gaps
import random; R=random.Random(3)
t=S(9)
while t<S(16)-1:
    n(CL,R.choice([72,74,76,79,81,84]),t,1.5,42); t+=R.choice([0.6,0.9,1.2])
for k in (11,12,13,15): phrase(FL,E(k)+0.05,[(79,0.5),(76,0.5),(74,1.4)],52)
chord(PD,S(9),S(16)-S(9),[48,55,60],30)
# --- ch4 months: growth, harp ostinato + strings that thicken month by month
t=S(16);k=0
while t<S(26)-0.5:
    for p in ([48,55,60,64] if k%2==0 else [45,52,57,60]): n(HP,p,t,2.0,40+min(20,k)); t+=0.42
    k+=1
for j,nn in enumerate((16,20,22,24)):
    chord(ST,S(nn),S(nn+4 if nn<24 else 26)-S(nn)+1,[48,55,64]+([67] if j>1 else [])+([72] if j>2 else []),38+j*5)
for nn in (17,19,21,23,25): phrase(FL,E(nn)+0.05,[(72,0.45),(74,0.45),(76,1.2)],50)
# --- ch5 seventh month: awakening swell + rising flute
chord(ST,S(26)-0.5,S(31)-S(26)+0.5,[48,55,60,64,67],60)
phrase(FL,S(28)-0.6,[(67,0.5),(69,0.5),(72,0.5),(74,0.5),(76,0.6),(79,2.5)],72)
for k in range(10): n(CL,[72,76,79,84][k%4],S(28)+0.2*k,1.2,40)
# --- ch6 memory: A-minor pentatonic cello lament, low strings
chord(ST,S(31)-0.5,S(37)-S(31)+0.5,[45,52,57],38)
t=S(31)+0.2
for ph in ([(64,1.2),(62,0.8),(60,1.2),(57,2.6)],[(55,1.0),(57,1.0),(60,1.6),(57,2.8)],[(64,1.4),(67,1.0),(64,1.0),(62,1.0),(60,3.2)],[(57,1.5),(55,1.5),(52,1.2),(57,3.5)]):
    t=phrase(CE,t,[(p-12,d) for p,d in ph],62)+0.6
# --- ch7 promise: bansuri-like flute melody over warm strings and harp
chord(ST,S(37)-0.5,10,Cadd,46); chord(ST,S(39),12,[45,52,60,64],44); chord(ST,S(42),12,[48,55,64,67],48); chord(ST,S(44),11,[45,52,57,64],40); chord(ST,S(46),E(47)-S(46)+1,[43,50,55,62],44)
t=S(37)-0.4
for ph in ([(76,0.6),(74,0.6),(72,0.6),(69,1.8)],[(67,0.6),(69,0.6),(72,0.6),(74,0.6),(76,2.2)],[(74,0.7),(72,0.7),(69,0.7),(67,2.4)]):
    t=phrase(FL,t,ph,62)+0.4
for k in (40,42): phrase(FL,E(k)+0.05,[(79,0.5),(76,0.5),(74,0.5),(72,1.6)],60)
phrase(FL,E(45)+0.05,[(67,0.5),(72,0.5),(76,0.6),(79,1.8)],58)
t=S(37)
while t<E(47):
    for p in [60,64,67,72]: n(HP,p,t,1.5,34); t+=0.5
    t+=1.0
# --- ch8 birth: tremolo strings + timpani rising to the silence at line 53, then a fragile music box (forgetting), maya pad
b0,b1=S(48)-0.6,S(53)-0.9
chord(STT,b0,b1-b0,[36,43,48],50); chord(STT,S(50),b1-S(50),[48,55,60,63],62)
t=S(49);v=30
while t<b1-0.1:
    n(TI,36,t,0.2,v); t+=max(0.07,0.25-(t-S(49))*0.012); v=min(105,v+1.6)
n(TI,36,b1-0.12,1.5,120)
phrase(MB,S(53)+0.3,[(84,0.5),(79,0.5),(76,0.5),(72,1.4)],58)
t=S(54)+0.3
for ph in ([(84,0.45),(81,0.45),(79,0.45),(76,1.2)],[(79,0.45),(76,0.45),(74,0.45),(72,1.6)],[(76,0.5),(74,0.5),(72,0.5),(69,0.5),(67,2.0)]):
    t=phrase(MB,t,ph,50)+0.5
chord(PD,S(56)-0.5,S(59)-S(56),[60,67,72,76],40)
for k in range(14): n(GL,[96,91,88,84][k%4],S(56)+0.45*k,0.8,30)
# --- ch9 four places: sombre, sparse: cello long notes + slow strings Am -> C
chord(ST,S(59)-0.5,S(65)-S(59)+0.5,[45,52,60],34); chord(ST,S(65),S(69)-S(65),[41+4,48,55,60],32)
t=S(59)+0.3
for ph in ([(57,2.0),(55,1.4),(52,3.0)],[(55,1.6),(57,1.6),(60,3.2)],[(57,1.8),(52,1.8),(50,1.2),(52,4.0)],[(48,2.0),(52,2.0),(55,4.5)]):
    t=phrase(CE,t,[(p-12,d) for p,d in ph],56)+1.4
# --- ch10 katha: warmth returns; the opening motif comes back on flute, strings C major, harp roll, end
chord(ST,S(69)-0.6,TOT-S(69),[36,48,55,64,67],50)
phrase(FL,S(69)-0.4,[(67,1.2),(69,0.6),(72,2.4)],64)
for j,p in enumerate([48,52,55,60,64,67,72,76,79]): n(HP,p,S(70)-0.3+j*0.09,3,50)
phrase(FL,E(71)+0.1,[(76,0.5),(74,0.5),(72,0.5),(69,0.5),(72,2.2)],60)
phrase(SH,E(73)+0.4,[(67,1.4),(69,0.8),(72,4.0)],56)
mid.write('/tmp/score.mid')
subprocess.run(['fluidsynth','-ni','-g','0.7','-r','44100','-F',OUT,'/usr/share/sounds/sf2/FluidR3_GM.sf2','/tmp/score.mid'],check=True,capture_output=True)
print('ok',OUT,sum(len(i.notes) for i in mid.instruments),'notes')
