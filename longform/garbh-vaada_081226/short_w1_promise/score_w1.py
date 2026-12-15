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
    for j,(p,v) in enumerate([(43,30),(48,26),(48,26),(36,34)]): n(SI,p,t+j*1.25,4.5,v)
    t+=5
# hook: birth rush harp + timp roll under the tunnel
for k in range(14): n(HP,55+k*2,0.05+k*0.14,0.8,40+k)
for k in range(12): n(TI,36,0.2+k*0.16,0.2,50+k*2)
# womb waking: santoor arpeggio + celesta + pad, minor colour for past births
R=random.Random(7);t=S(2)
while t<S(6):
    for p in [57,60,64,69,67,64,60,62]:
        if t>=S(6):break
        n(DU,p,t,1.1,38);t+=0.34
    t+=0.34
t=S(3)
while t<E(5): n(CL,R.choice([69,72,74,76,81]),t,1.4,34);t+=R.choice([.7,1.0,1.3])
[n(PD,p,S(2),E(5)-S(2),28) for p in [45,52,57]]
# heartbeat timp in the dark (line 5)
t=S(5)
while t<E(5): n(TI,33,t,.25,44);n(TI,33,t+.28,.2,32);t+=.86
# vow: strings swell under both vows, flute answer after each
[n(ST,p,S(6),E(10)-S(6)+.6,30) for p in [48,55,64]]
phrase(FL,S(6)+.2,[(67,.5),(69,.5),(72,1.3)],34)
phrase(FL,E(8)+.05,[(76,.3),(74,.3),(72,.9)],50)
phrase(FL,E(10)+.05,[(79,.3),(76,.3),(74,.3),(72,1.0)],52)
# tenth month + push: rush again (callback)
for k in range(16): n(HP,55+k*2,S(12)+k*0.12,0.8,36+k)
for k in range(12): n(TI,36,S(12)+1.2+k*0.11,0.2,46+k*2)
# the wind: shimmer (celesta high + pad) then reveal chord on Vaishnavi Vayu
for k in range(18): n(CL,84+(k%5)*2,S(14)+k*.17,.6,30+k)
ph=L[15]['ph'][1][1]
[n(ST,p,ph,E(15)-ph+.8,44) for p in [50,57,62,66,69]]
n(TI,38,ph,.6,70)
# forgetting: celesta falling, sparse pad
phrase(CL,S(16)+.3,[(84,.6),(81,.6),(79,.6),(76,.6),(72,.7),(69,.8),(67,1.4)],38)
[n(PD,p,S(16),E(17)-S(16),26) for p in [45,52,57]]
# Aha + life link: warm cello + flute Bhupali, lift into the Aha
phrase(CE,S(18),[(48,2),(52,2),(55,2.4),(57,2),(55,2),(52,2.6),(48,3)],44)
[n(ST,p,S(18),E(19)-S(18),36) for p in [48,55,64]]
phrase(FL,S(18)+.3,[(67,.6),(69,.6),(72,1.4),(74,.6),(72,.6),(69,1.6)],28)
# open question: suspended, unresolved
[n(ST,p,S(20)-.3,TOT-S(20)+.3,30) for p in [50,57,62,64]]
phrase(FL,E(20)+.1,[(74,.5),(76,1.6)],46)
mid.write('score.mid')
subprocess.run(['fluidsynth','-ni','-F','score_raw.wav','-r','44100','-g','0.7','/usr/share/sounds/sf2/FluidR3_GM.sf2','score.mid'],capture_output=True)
print('ok',TOT)
