# Code-composed score (FluidR3_GM, MIT). Raag feel: Malkauns-ish (S g m d n) for Shani's night sky, Bhupali warmth for the boon.
import json,subprocess,pretty_midi as pm,random
T=json.load(open('../timeline.json'));L={l['n']:l for l in T['lines']};S=lambda n:L[n]['start'];E=lambda n:L[n]['end'];TOT=T['total']
mid=pm.PrettyMIDI(initial_tempo=72)
def inst(p,n):i=pm.Instrument(program=p,name=n);mid.instruments.append(i);return i
SI=inst(104,'sitar');ST=inst(49,'strings');STT=inst(44,'trem');CE=inst(42,'cello');FL=inst(73,'flute');SH=inst(77,'shaku');CL=inst(8,'celesta');HP=inst(46,'harp');TI=inst(47,'timpani');TA=inst(116,'taiko');BR=inst(60,'horn');PD=inst(89,'pad');BE=inst(14,'tubular bells')
def n(i,p,t,d,v):
    if d>0 and t<TOT: i.notes.append(pm.Note(velocity=int(max(1,min(127,v))),pitch=int(p),start=max(0,t),end=min(TOT,t+d)))
def ph(i,t,ns,v=64,leg=1.05):
    for p,d in ns:
        if p:n(i,p,t,d*leg,v)
        t+=d
    return t
def ch(i,t,d,ps,v):[n(i,p,t,d,v) for p in ps]
# Malkauns on C: C Eb F Ab Bb
# tanpura drone (sitar plucks) under all
t=0
while t<TOT-2:
    for j,(p,v) in enumerate([(43,30),(48,26),(48,26),(36,34)]):n(SI,p,t+j*1.1,4,v)
    t+=4.4
# hook: deep bell + low strings swell, timpani roll into the chariot
n(BE,48,0.1,4,70);ch(ST,0,S(2),[36,43,51],46)
for k in range(10):n(TI,36,0.2+k*0.2,0.2,30+k*7)
# line 2: celesta twinkle slow 'walking' ostinato (slow steps) + low cello
t=S(2)
while t<S(3)-0.4:
    for p in [60,63,65,68]:n(CL,p+12,t,1.0,40);t+=0.55
ph(CE,S(2)+0.2,[(36,2.2),(39,2.2),(41,2.2),(44,2.4)],52)
ch(PD,S(2),S(3)-S(2),[48,55,63],32)
# line 3: backward loop: descending then ascending harp; flash rise to the past
t=S(3)
for p in [84,82,80,77,75,72,70,68]:n(HP,p,t,1.2,46);t+=0.35
for p in [68,70,72,75,77,80,82,84]:n(HP,p,t,1.2,46);t+=0.28
for k,p in enumerate([60,63,65,67,70,72,75,77,79,84]):n(CL,p,at:=S(3)+(E(3)-S(3))*0.7+k*0.06,1.5,50)
# story 4-6: shakuhachi Malkauns phrases + ticking clock (taiko soft) toward Rohini
ph(SH,S(4)+0.2,[(65,1.0),(68,0.6),(70,0.6),(72,2.0)],56)
t=S(4)
while t<E(6):n(TA,41,t,0.2,30 if t<S(5) else 44);t+=0.75
ch(ST,S(4),S(5)-S(4),[41,48,56],40);ch(STT,S(5)-0.8,E(5)-S(5)+1.1,[36,43,51,55],44)
ch(ST,S(6),E(6)-S(6),[34,41,49],40);ph(CE,S(6)+0.3,[(48,1.4),(46,1.0),(44,1.4),(43,2.2)],54)
# 7: the king rises: horns + taiko drive (heroic, still Malkauns)
for k in range(int((E(7)-S(7))/0.375)):
    tt=S(7)+k*0.375;n(TA,36 if k%4==0 else 41,tt,0.2,62 if k%4==0 else 44)
ph(BR,S(7)+0.3,[(60,0.75),(63,0.375),(65,0.375),(68,1.5),(65,0.75),(68,0.375),(70,0.375),(72,2.5)],76)
ch(STT,S(7),E(7)-S(7),[36,48,55,63],56)
# 8: confrontation: tremolo high + timpani hit at the draw
ch(STT,S(8),E(8)-S(8),[48,55,60,63,72],64)
t=S(8)
while t<E(8)-0.5:n(TI,36,t,0.2,40+(t-S(8))*8);t+=max(0.1,0.4-(t-S(8))*0.05)
n(TI,36,E(8)-0.3,1.4,118);n(BE,36,E(8)-0.3,3,80)
# 9: Shani speaks: hush, warm low pad, sparse bells
ch(PD,S(9),E(9)-S(9),[48,55,63],36);n(BE,60,S(9)+0.1,3,40)
# 10: the king asks for all: cello melody turning major (Bhupali C D E G A)
ch(ST,S(10),E(10)-S(10),[36,43,52],38)
ph(CE,S(10)+0.4,[(48,1.2),(50,1.0),(52,1.4),(55,2.0)],50)
# 11-12: boon + Aha: Bhupali flute, harp roll, strings bloom
for j,p in enumerate([48,52,55,60,64,67,72,76]):n(HP,p,S(11)-0.2+j*0.08,3,52)
ch(ST,S(11),E(12)-S(11)+0.5,[36,48,55,64,67],48)
ph(FL,S(11)+0.6,[(72,0.6),(74,0.6),(76,1.2),(79,0.6),(76,0.6),(74,2.0)],58)
ph(FL,S(12)+0.2,[(79,0.5),(81,0.5),(84,2.2),(81,0.6),(79,2.4)],66)
# 13: forward again: the walking ostinato returns in major, resolves
t=S(13)
while t<TOT-1.5:
    for p in [60,62,64,67]:n(CL,p+12,t,1.0,40);t+=0.45
ch(PD,S(13),TOT-S(13),[48,55,64,67],34);n(BE,48,TOT-2.2,3,50)
mid.write('score.mid')
subprocess.run(['fluidsynth','-ni','-g','0.7','-r','48000','-F','score.wav','/usr/share/sounds/sf2/FluidR3_GM.sf2','score.mid'],check=True,capture_output=True)
print('ok',sum(len(i.notes) for i in mid.instruments))
