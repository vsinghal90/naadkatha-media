# Own score for Shani's three kathas (pretty_midi -> fluidsynth FluidR3_GM). Malkauns (C Eb F Ab Bb) for Shani's night, Bhupali (C D E G A) for grace.
import json,subprocess,pretty_midi as pm,random
random.seed(3)
T=json.load(open('timeline.json'));L={l['n']:l for l in T['lines']};S=lambda n:L[n]['start'];E=lambda n:L[n]['end'];TOT=T['total']
C={c['n']:c['start'] for c in T['cards']}
mid=pm.PrettyMIDI(initial_tempo=70)
def inst(p,n):i=pm.Instrument(program=p,name=n);mid.instruments.append(i);return i
SI=inst(104,'sitar');ST=inst(49,'strings');TR=inst(44,'trem');CE=inst(42,'cello');FL=inst(73,'flute');SH=inst(77,'shaku');CL=inst(8,'celesta');HP=inst(46,'harp');TI=inst(47,'timp');TA=inst(116,'taiko');BR=inst(60,'horn');PD=inst(89,'pad');BE=inst(14,'bells');CH=inst(52,'choir')
def n(i,p,t,d,v):
    if d>0 and t<TOT: i.notes.append(pm.Note(velocity=int(max(1,min(127,v))),pitch=int(p),start=max(0,t),end=min(TOT,t+d)))
def ch(i,t,d,ps,v):[n(i,p,t,d,v) for p in ps]
def ph(i,t,ns,v=60):
    for p,d in ns:
        if p:n(i,p,t,d*1.05,v)
        t+=d
MAL=[60,63,65,68,70]; BHU=[60,62,64,67,69]
def melody(i,a,b,scale,v,base=0,step=(0.6,1.4)):
    t=a; k=2
    while t<b-1:
        k=max(0,min(len(scale)*2-1,k+random.choice([-1,-1,1,1,2,-2,0])))
        p=scale[k%5]+12*(k//5)+base; d=random.uniform(*step); n(i,p,t,d*1.1,v); t+=d
# tanpura drone whole film (sitar plucks Pa Sa Sa Sa_low)
t=0
while t<TOT-2:
    for j,(p,v) in enumerate([(43,26),(48,22),(48,22),(36,30)]):n(SI,p,t+j*1.15,4,v)
    t+=4.6
# OPENING: bell + low strings + timpani swell on the glance; flash hit at head fall (line 2)
n(BE,48,0.05,5,72);ch(ST,0,C[5],[36,43,51],40);ch(PD,0,C[5],[48,55,63],28)
for k in range(8):n(TI,36,0.1+k*0.18,0.2,30+k*8)
n(TA,36,S(2)+0.2,1.5,90);n(BE,60,S(2)+0.2,4,60)
n(TA,36,S(2)+4.3,1.5,95);ch(BR,S(2)+4.3,2.5,[48,55,60],70)
melody(SH,S(3),C[5]-0.5,MAL,50,0,(0.7,1.6))
# CARDS: gong-like bell + harp sweep
for c in C.values():
    n(BE,43,c+0.1,5,80);n(TI,31,c+0.1,2.5,70)
    for k,p in enumerate([60,62,64,67,69,72,74,76]):n(HP,p,c+0.3+k*0.08,1.6,52)
# CH1 sun palace: warm strings Bhupali, then violet mystery (Chhaya, line 6), baby (7) celesta, Kashi (9-10) flute, wife's curse (14) trem hit
ch(ST,S(5),E(5)-S(5)+0.4,[48,55,64],42);melody(FL,S(5),E(5),BHU,46,12)
ch(TR,S(6),E(6)-S(6)+0.4,[51,56,63],38);melody(CL,S(6),E(6),MAL,40,12,(0.4,0.8))
ch(PD,S(7),E(8)-S(7),[48,55,64],30)
t=S(7)
while t<E(8):
    for p in [72,76,79,76]:n(CL,p,t,0.9,34);t+=0.5
ch(ST,S(9),E(10)-S(9)+0.4,[43,50,55],40);melody(FL,S(9),E(10),BHU,44,0,(0.8,1.6))
ch(CE,S(11),E(12)-S(11),[36,43],46);melody(SH,S(11),E(12),MAL,46,0)
ch(ST,S(13),E(13)-S(13),[44,51,60],38);melody(HP,S(13),E(13),BHU,40,12,(0.3,0.6))
ch(TR,S(14)-0.3,E(14)-S(14)+0.5,[36,43,51,58],58);n(TA,36,S(14)+2.0,1.5,88);n(TI,31,S(14)+2.0,3,80)
ch(CE,S(15),E(17)-S(15),[41,48],40);ch(PD,S(15),E(17)-S(15)+1,[53,60,63],30);melody(SH,S(16),E(17),MAL,44,0,(0.9,1.8))
# CH2 Kailash celebration (18-19): bright harp + bells; dialog (20-22) soft; glance (23) trem rise; fall hit (24); silence-ish (25); curse (26)
melody(HP,S(18),E(19),BHU,48,12,(0.25,0.5));ch(ST,S(18),E(19)-S(18),[48,55,64,67],38)
for k in range(6):n(BE,72+[0,4,7][k%3],S(18)+k*0.7,2,34)
ch(PD,S(20),E(22)-S(20),[48,55,63],26);melody(FL,S(20),E(22),BHU,34,0,(1.0,2.0))
ch(TR,S(23),E(23)-S(23),[48,51,55,58],40)
for k in range(10):n(TI,36,S(23)+3.0+k*0.3,0.3,40+k*5)
n(TA,36,S(24)+0.5,2,82);ch(BR,S(24)+0.5,2.5,[36,43,48],58);n(BE,48,S(24)+0.5,5,70)
ch(CE,S(25),E(25)-S(25),[36,39],36)
ch(TR,S(26),E(26)-S(26),[38,45,50],50);n(TI,31,S(26)+0.4,2,70)
# backstory (27-30): drums of the past, trishul hit, Surya falls, Kashyapa curse thunder
ch(PD,S(27),E(27)-S(27),[50,57,62],30);melody(SH,S(27),E(27),MAL,46,0)
t=S(28)
while t<E(28):n(TA,41,t,0.2,44);t+=0.6
n(TA,36,S(28)+5.0,1.5,100);ch(BR,S(28)+5.0,2,[41,48,53],78);n(TI,31,S(28)+8.8,3,85)
ch(TR,S(29),E(29)-S(29),[36,43,51,55],55);n(TA,36,E(29)-4.5,1.5,100);n(BE,43,E(29)-4.5,5,70)
ch(CE,S(30),E(30)-S(30),[36,43],50)
# revival (31-32): Bhupali choir + horns rise; 33 tender
ch(CH,S(31),E(32)-S(31),[60,64,67],48);ch(BR,S(31)+2,E(32)-S(31)-2,[48,55,64],52);melody(FL,S(31),E(32),BHU,52,12,(0.5,1.0))
ch(ST,S(33),E(33)-S(33)+0.5,[45,52,60],38);melody(SH,S(33),E(33),MAL,40,0,(0.9,1.7))
# CH3: royal (34), stars (35), dread (36-37), resolve and flight (38): taiko march; clash (39-40); smile + boon (41-42) Bhupali; promise (43-44)
ch(BR,S(34),E(34)-S(34),[48,55,60],50);ch(ST,S(34),E(34)-S(34),[36,43,52],40)
t=S(35)
while t<E(35):
    for p in [72,75,77,80]:n(CL,p,t,1.0,34);t+=0.6
ch(TR,S(36),E(37)-S(36),[36,43,51,56],46)
t=S(38)
while t<E(40):n(TA,41 if int((t-S(38))/0.45)%4 else 36,t,0.2,52 if t<S(39) else 66);t+=0.45
ch(BR,S(38)+2,E(38)-S(38),[48,55,60,63],62);melody(SH,S(38),E(38),MAL,54,12,(0.4,0.8))
ch(TR,S(39),E(40)-S(39),[36,43,48,51,55],62);n(TI,31,S(39)+3.5,3,90);n(TA,36,S(39)+3.5,1.5,100)
ch(ST,S(41),E(42)-S(41),[48,55,64,67],44);melody(FL,S(41),E(42),BHU,46,12,(0.6,1.3));ch(PD,S(41),E(42)-S(41),[60,64,67],26)
ch(CH,S(43),E(44)-S(43),[60,64,67,72],46);melody(HP,S(43),E(44),BHU,40,12,(0.3,0.6))
# ANSWER (45-48): tender flute over tanpura, final bell on the last words, long tail
ch(PD,S(45),TOT-S(45),[48,55,64],28);melody(FL,S(45),E(47),BHU,44,0,(0.8,1.8));ch(CE,S(47),E(48)-S(47),[36,43],38)
n(BE,48,E(48)-0.4,5,64);ch(ST,E(48)-0.4,TOT-E(48)+0.4,[36,43,52,60],36)
mid.write('score.mid')
subprocess.run(['fluidsynth','-ni','-g','0.7','-r','48000','-F','score.wav','/usr/share/sounds/sf2/FluidR3_GM.sf2','score.mid'],check=True,capture_output=True)
print('ok')
