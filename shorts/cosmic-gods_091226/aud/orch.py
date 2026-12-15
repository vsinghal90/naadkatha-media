# Orchestral layer (womb way): pretty_midi notes per act -> fluidsynth FluidR3_GM
import pretty_midi as pm, json, numpy as np
TL=json.load(open('../vo/timeline.json')); TOT=TL['total']; L={l['n']:l for l in TL['lines']}; NN=lambda n:L[n]['start']; OLD={1:NN(1),2:NN(2),3:NN(3),4:NN(4),5:NN(4)+2,6:NN(4)+3.5,7:NN(5),8:NN(6),9:NN(7),10:NN(8),11:NN(11),12:61.3,13:66.6,14:NN(13),15:NN(14)}; T=lambda n:OLD[n]
m=pm.PrettyMIDI(initial_tempo=60)
def inst(prog,name,drum=False):
    i=pm.Instrument(program=prog,is_drum=drum,name=name); m.instruments.append(i); return i
def chord(i,notes,s,e,v): [i.notes.append(pm.Note(velocity=v,pitch=p,start=s,end=e)) for p in notes]
def swell(i,s,e,v0,v1,steps=24):
    for k in range(steps+1): i.control_changes.append(pm.ControlChange(11,int(v0+(v1-v0)*k/steps),s+(e-s)*k/steps))
N=pm.note_name_to_number
st=inst(48,'strings'); lo=inst(42,'cello'); ch=inst(52,'choir'); ce=inst(8,'celesta'); hn=inst(60,'horn'); tp=inst(47,'timpani')
# Act 1: D minor
chord(st,[N('D3'),N('A3'),N('F4')],0,T(4),52); swell(st,0,3,60,100)
chord(st,[N('D3'),N('A3'),N('D4'),N('F4')],T(4),T(7)+0.4,58)
chord(lo,[N('D2')],0,T(7)+0.4,60)
pent=[N('D5'),N('F5'),N('A5'),N('C6'),N('D6'),N('A5'),N('F5')]
t=T(4)+0.2;k=0
while t<T(6):
    ce.notes.append(pm.Note(velocity=55,pitch=pent[k%7],start=t,end=t+0.8)); t+=0.6;k+=1
tp.notes.append(pm.Note(velocity=100,pitch=N('D2'),start=T(4)+3.4,end=T(4)+5))
# Act 2: deep, then Bb for the science line, swell into the third sign
chord(lo,[N('D2'),N('A2')],T(7)-0.3,T(9),70); chord(st,[N('D3'),N('A3'),N('D4')],T(7)-0.3,T(9),55)
tp.notes.append(pm.Note(velocity=95,pitch=N('D2'),start=T(7)-0.1,end=T(7)+1.5))
chord(st,[N('Bb2'),N('F3'),N('D4'),N('F4')],T(9),T(11),60); chord(lo,[N('Bb1')],T(9),T(11),70); swell(st,T(9),T(11)-0.2,55,127)
chord(ch,[N('D4'),N('F4'),N('Bb4')],T(9)+5.6,T(11)-0.1,60); swell(ch,T(9)+5.6,T(11)-0.3,40,110)
tp.notes.append(pm.Note(velocity=110,pitch=N('D2'),start=T(11)-0.05,end=T(11)+2))
# Act 3: D major, celesta stars as the Shishumara is drawn, horns on the reveal
chord(st,[N('D3'),N('A3'),N('D4'),N('F#4')],T(11),TOT-0.5,60); chord(lo,[N('D2')],T(11),TOT-0.5,65); swell(st,T(11),T(11)+3,60,95)
chord(ch,[N('A3'),N('D4'),N('F#4')],T(12),TOT-0.5,55); swell(ch,T(12),T(14),50,100)
majp=[N('D5'),N('E5'),N('F#5'),N('A5'),N('B5'),N('D6')]
for j in range(15):
    s=T(12)+2.0+j*0.34; ce.notes.append(pm.Note(velocity=60,pitch=majp[j%6]+(12 if j>8 else 0),start=s,end=s+1.0))
chord(hn,[N('D3'),N('A3'),N('D4'),N('F#4')],T(14)-0.05,TOT-0.8,85); swell(hn,T(14)-0.05,T(14)+1.5,70,120)
tp.notes.append(pm.Note(velocity=115,pitch=N('D2'),start=T(14)-0.1,end=T(14)+2))
for i in m.instruments: swell(i,77.3,78.4,110,0,8) if i.name!='timpani' else None

# bansuri-like motif (GM 73 flute): theme after the hook, again in the third sign, full on the Aha
fl=inst(73,'flute')
def theme(s,shift=0,v=80,stretch=1.0):
    seq=[('A4',0.5),('D5',0.5),('F5',0.75),('E5',0.25),('D5',0.5),('C5',0.5),('D5',1.2)]
    t=s
    for n,d in seq: fl.notes.append(pm.Note(velocity=v,pitch=N(n)+shift,start=t,end=t+d*stretch*0.95)); t+=d*stretch
theme(T(2)+0.3,0,70)
theme(T(4)+0.4,0,62,1.2)
def theme_maj(s,v=90,stretch=1.0):
    seq=[('A4',0.5),('D5',0.5),('F#5',0.75),('E5',0.25),('D5',0.5),('E5',0.5),('A5',0.6),('F#5',0.4),('D5',1.6)]
    t=s
    for n,d in seq: fl.notes.append(pm.Note(velocity=v,pitch=N(n),start=t,end=t+d*stretch*0.95)); t+=d*stretch
theme_maj(T(12)+0.3,70,1.1)
theme_maj(T(14)+0.1,68,1.0)
chord(ch,[N('D4'),N('A4')],T(6)-0.5,T(7)+1.5,52); swell(ch,T(6)-0.5,T(7)+1.5,60,95)
m.write('orch.mid'); print('mid ok')
