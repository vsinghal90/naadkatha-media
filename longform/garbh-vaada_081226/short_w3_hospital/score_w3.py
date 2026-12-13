import json,subprocess,random,pretty_midi as pm
s=open('timeline.js').read();TL=json.loads(s[s.index('{'):s.rindex('}')+1]);L={l['n']:l for l in TL['lines']};S=lambda n:L[n]['start'];E=lambda n:L[n]['end'];TOT=TL['total']
mid=pm.PrettyMIDI(initial_tempo=66)
def inst(p,nm):i=pm.Instrument(program=p,name=nm);mid.instruments.append(i);return i
SI=inst(104,'tanpura');ST=inst(49,'strings');CE=inst(42,'cello');DU=inst(15,'santoor');CL=inst(8,'celesta');FL=inst(73,'flute');PD=inst(89,'pad');TI=inst(47,'timp');HP=inst(46,'harp')
def n(i,p,t,d,v):
    if d>0 and t<TOT: i.notes.append(pm.Note(velocity=int(max(1,min(127,v))),pitch=int(p),start=max(0,t),end=min(TOT,t+d)))
def phrase(i,t,ns,v):
    for p,d in ns:
        if p:n(i,p,t,d*1.05,v)
        t+=d
t=0
while t<TOT-1:
    for j,(p,v) in enumerate([(43,30),(48,26),(48,26),(36,34)]): n(SI,p,t+j*1.25,4.5,v*(0.55 if S(13)-.5<t<E(14) else 1))
    t+=5
# hook: low heartbeat timpani + dark strings (A minor colour)
for k in range(9): n(TI,33,0.1+k*0.92,0.3,52-k*3)
for tt,ch in [(0,[45,52,57]),(S(3),[41,48,57])]: [n(ST,p,tt,S(4)-tt+.5,38) for p in ch]
# theme: flute motif P D S' (womb video's opening call) at each act start
for t0,v in [(0.4,40),(S(4)-0.2,44),(S(12)-0.5,40)]: phrase(FL,t0,[(67,.5),(69,.5),(72,1.3)],v)
# story: santoor arpeggio + celesta (womb), pad
R=random.Random(5);t=S(4)
while t<S(10):
    for p in [60,64,67,72,69,67,64,62]:
        if t>=S(10):break
        n(DU,p,t,1.1,40);t+=0.34
    t+=0.34
t=S(6)
while t<S(10)-.5: n(CL,R.choice([72,74,76,79,81]),t,1.4,36);t+=R.choice([.7,1.0,1.3])
[n(PD,p,S(4),S(10)-S(4),30) for p in [45,52,60]]
# vow: strings swell under baby + flute answer
[n(ST,p,S(8),E(9)-S(8)+.6,30) for p in [48,55,64]]
phrase(FL,E(9)+.05,[(76,.3),(74,.3),(72,.9)],54)
# birth rush: harp gliss + timp roll
for k in range(16): n(HP,55+k*2,S(10)+k*0.12,0.8,34+k)
for k in range(10): n(TI,36,S(10)+1.4+k*0.11,0.2,44+k*2)
# forgetting: celesta descending, sparse
phrase(CL,S(11)+.4,[(84,.5),(81,.5),(79,.5),(76,.5),(72,.6),(69,1.2)],40)
[n(PD,p,S(11),E(12)-S(11),28) for p in [45,52,57]]
# verse: near silence, a soft held pad only
[n(PD,p,S(13),E(14)-S(13),20) for p in [48,55]]
# answer + home + cremation: warm cello line, minor colour for 16-17
phrase(CE,S(15),[(48,2),(52,2),(55,2.4),(57,2),(55,2),(52,2.6),(45,2.4),(48,3)],46)
[n(ST,p,S(15),E(17)-S(15),30) for p in [45,52,60]]
# katha + Aha: flute melody Bhupali (S R G P D), swell in the pause before Aha, resolve on Sa
phrase(FL,S(18),[(67,.6),(69,.6),(72,1.4),(74,.6),(72,.6),(69,1.6)],26)
phrase(FL,E(18)+.02,[(72,.25),(76,.4)],44)
[n(ST,p,S(19),TOT-S(19),44) for p in [48,55,64,67]]
phrase(FL,E(19)+.1,[(76,.5),(74,.5),(72,2.2)],56)
mid.write('score.mid')
subprocess.run(['fluidsynth','-ni','-F','score_raw.wav','-r','44100','-g','0.7','/usr/share/sounds/sf2/FluidR3_GM.sf2','score.mid'],capture_output=True)
print('ok',TOT)
