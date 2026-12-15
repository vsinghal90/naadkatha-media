# Own score for the Ekadashi rice long form: pretty_midi notes per chapter -> fluidsynth FluidR3_GM.
import json, random, subprocess, pretty_midi as pm
TL = json.load(open('tl.json')); TOT = TL['TOT']; L = {x['k']: x for x in TL['L']}
ch = [0] + [L[k]['t'] - .7 for k in ('L06', 'L17', 'L27', 'L34', 'L45', 'L50', 'L63')] + [TOT]
# sections: 0 hook, 1 sin, 2 yama, 3 vishnu day, 4 fear, 5 laugh, 6 why rice, 7 mother
MOOD = ['dark', 'dark', 'dark', 'warm', 'dark', 'warm', 'warm', 'warm']
mid = pm.PrettyMIDI(initial_tempo=70); R = random.Random(4)
def I(p, n): i = pm.Instrument(program=p, name=n); mid.instruments.append(i); return i
TP = I(104, 'sitar-drone'); PD = I(89, 'pad'); CE = I(42, 'cello'); ST = I(48, 'strings'); FL = I(73, 'flute')
HP = I(46, 'harp'); BL = I(14, 'bells'); TK = I(116, 'taiko'); CH = I(52, 'choir'); TI = I(47, 'timp')
def n(i, p, t, d, v):
    if d > 0 and 0 <= t < TOT: i.notes.append(pm.Note(velocity=int(max(1, min(127, v))), pitch=int(p), start=t, end=min(TOT, t + d)))
Sa = 50
BH = lambda k: Sa + [0, 1, 4, 5, 7, 8, 11][k % 7] + 12 * (k // 7)
YM = lambda k: Sa + [0, 2, 4, 6, 7, 9, 11][k % 7] + 12 * (k // 7)
t = 0
while t < TOT - 2:
    # 16 Dec: owner heard a constant 'meter' -> no more plucked 1.25 s cycle; one soft held drone note per 10 s
    n(PD, Sa - 12, t, 10.4, 22); n(PD, Sa - 5, t, 10.4, 16)
    t += 10
for s in range(8):
    a, b = ch[s], ch[s + 1]; dark = MOOD[s] == 'dark'; sc = BH if dark else YM
    # pad chord changes every 8 s
    t = a
    while t < b - .5:
        root = R.choice([0, 3, 4] if not dark else [0, 1, 4])
        for k in (0, 2, 4): n(PD, sc(root + k) - 12, t, min(8.2, b - t), 40 if dark else 36)
        n(ST, sc(root) - 24, t, min(8.2, b - t), 44 if dark else 40)
        t += 8
    if dark:
        t = a + .4
        while t < b - .6:
            n(CE, sc(0) - 12, t, 3.8, 46); t += 4.0  # held cello, no pulse (was 1.6 s ostinato)
        n(CH, sc(4), a + .5, min(10, b - a), 30)
    else:
        t = a + 1.0; k = 4
        while t < b - 2:
            for j in range(4): n(HP, sc([0, 2, 4, 7][j]) , t + j * .3, 1.4, 40)
            k = max(0, min(9, k + R.choice([-2, -1, 1, 2])))
            n(FL, sc(k) + 12, t + 1.4, 1.8, 48); n(FL, sc(k + R.choice([-1, 1])) + 12, t + 3.3, 2.2, 44)
            t += 6.5
    if s > 0:  # cut 5: no chapter cards; one soft bell marks the story turn
        n(BL, Sa + 31, a + .5, 2.5, 34)
# hits on visible action
for k, dt, v in [('L01', 0.0, 110), ('L35', 0.0, 105), ('L45', 0.0, 80), ('L49', 0.2, 90), ('L23', -.25, 70)]:
    n(TK, 36, L[k]['t'] + dt, 1.5, v); n(TI, Sa - 12, L[k]['t'] + dt, 2.0, v - 10)
mid.write('score.mid')
subprocess.run(['fluidsynth', '-ni', '-g', '0.7', '-F', 'score_raw.wav', '-r', '48000', '/usr/share/sounds/sf2/FluidR3_GM.sf2', 'score.mid'], check=True, capture_output=True)
print('score ok', TOT)
