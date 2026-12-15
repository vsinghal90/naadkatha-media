# Ekadashi rice long form: 16:9 code-built video. Clips/stills from posted Shorts in a framed centre column,
# code-drawn panels, full code scenes, bilingual caption box. Output: v.mp4 (silent) + shots.json
import json, subprocess, math, random, sys, os
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

W, H, FPS = 1920, 1080, 24
B = '/mnt/project-files/naad-katha-builds/ekadashi-rice_121226/'
PX = B + 'pics/fix_131226/'
LIB = '/mnt/project-files/naad-katha-shot-library/shots/characters/'
FD = '/mnt/project-files/naad-katha-builds/kabir-pothi_071226/tools/fonts/'
HIND, YATRA = FD + 'Hind-Bold.ttf', FD + 'YatraOne-Regular.ttf'
def F(p, s): return ImageFont.truetype(p, s, layout_engine=ImageFont.Layout.RAQM)
GOLD = (242, 120, 75); WHITE = (255, 255, 255); RED = (255, 70, 50)  # kumkum accent, night teal brand
CL = {
 'flee': LIB+'man-of-sin/NK1157__ekadashi-rice__flee.mp4', 'crumble': LIB+'man-of-sin/NK1158__ekadashi-rice__crumble.mp4',
 'souls': LIB+'souls/NK1159__ekadashi-rice__souls.mp4', 'grains': LIB+'none/NK1160__ekadashi-rice__grains.mp4',
 'village': LIB+'villagers/NK1161__ekadashi-rice__village.mp4', 'hells': LIB+'souls/NK1162__ekadashi-rice__hells.mp4',
 'vtears': LIB+'vishnu/NK1163__ekadashi-rice__vishnu.mp4', 'kitchen': LIB+'family/NK1164__ekadashi-rice__kitchen.mp4',
 'plate': LIB+'none/NK1165__ekadashi-rice__plate.mp4', 'yama_ls': LIB+'yama/NK1166__ekadashi-rice__yama_ls.mp4',
 'sin1': LIB+'man-of-sin/NK1167__ekadashi-rice__sin1.mp4', 'vlaugh': LIB+'vishnu/NK1168__ekadashi-rice__vlaugh1.mp4',
 'vis_ls': LIB+'vishnu/NK1169__ekadashi-rice__vis_ls.mp4', 'garuda': LIB+'vishnu/NK0732__garuda-birds-prakat__alive_gemini_v1.mp4',
 'devi_form': LIB+'vishnu/NK0726__utpanna-ekadashi__nk_utp_c5_formation_flow_011226.mp4',
 'devi_walk': LIB+'ekadashi-devi/NK0727__utpanna-ekadashi__nk_utp_canva_herowalk_021226.mp4',
}
def P(n): return PX + n + '_131226.jpg'
SINB = LIB + 'man-of-sin/NK1156__ekadashi-rice__sin_broken_c7.jpg'
IN = (1.0, 1.12, .5, .45, .5, .42); OUT = (1.14, 1.0, .5, .45, .5, .5); UP = (1.15, 1.15, .5, .7, .5, .3)

# ---------- shot plan: key -> [(kind, src, arg, frac, overlay)] ----------
S = {
 'L01': [('C','grains',0.0,1,None)],
 'L02': [('C','flee',0.3,1,None)],
 'L03': [('P','p02_sin_master',UP,1,None)],
 'L04': [('P','p14_kitchen',IN,1,None)],
 'L05': [('X','title',(1,'पाप पुरुष','The Man of Sin'),1,None)],
 'L06': [('P','p02_sin_master','BODY',1,('bodyintro',))],
 'L07': [('P','p02_sin_master',(1.0,1.9,.5,.5,.57,.17),1,None)],
 'L08': [('P','p02_sin_master','BODY',1,('body',0))],
 'L09': [('P','p02_sin_master','BODY',1,('body',1))],
 'L10': [('P','p02_sin_master','BODY',1,('body',2))],
 'L11': [('P','p02_sin_master','BODY',1,('body',3))],
 'L12': [('P','p02_sin_master','BODY',1,('body',4))],
 'L13': [('P','p02_sin_master','BODY',1,('body',5))],
 'L14': [('C','village',0.2,.5,None),('P','p06_shadow_village',IN,.5,None)],
 'L15': [('C','hells',0.2,.5,None),('P','p07_hells_yama',OUT,.5,None)],
 'L16': [('X','title',(2,'यमलोक की पुकार','The cry from Yama\'s world'),1,None)],
 'L17': [('C','garuda',0.0,.6,None),('P','p05_vishnu_garuda',IN,.4,None)],
 'L18': [('P','p01_vishnu_yama_gate',IN,1,('embers',))],
 'L19': [('P','p07_hells_yama',(1.25,1.25,.3,.5,.75,.5),1,('compass',))],
 'L20': [('C','hells',1.5,1,('counter',))],
 'L21a': [('P','p01_vishnu_yama_gate',OUT,1,None)],
 'L21b': [('P','p01_vishnu_yama_gate',(1.0,1.2,.5,.5,.35,.35),1,None)],
 'L22': [('P','p02_yama_close',IN,1,None)],
 'L23': [('C','yama_ls',0.0,1,None)],
 'L24': [('P','p07_hells_yama',(1.3,1.1,.7,.5,.5,.5),1,None)],
 'L25': [('P','p11_souls_rise',(1.0,1.2,.5,.8,.5,.6),1,('embers',))],
 'L26': [('X','title',(3,'विष्णु बने एक दिन','Vishnu becomes a day'),1,None)],
 'L27': [('C','vtears',0.3,1,None)],
 'L28': [('P','p08_vishnu_compassion',IN,1,None)],
 'L29': [('X','moon',('flow',),1,None)],
 'L30': [('X','moon',('eleven',),1,None)],
 'L30b': [('C','devi_form',0.3,1,None)],
 'L30c': [('X','moon',('eleven',),1,None)],
 'L31': [('P','p10_family_fast',IN,1,None)],
 'L32': [('C','souls',0.4,1,None)],
 'L33': [('X','title',(4,'पाप पुरुष का डर','The fear of the Man of Sin'),1,None)],
 'L34': [('P','p12_sin_cracking',IN,1,None)],
 'L35': [('C','crumble',0.4,1,None)],
 'L36': [('X','melt',(0.0,0.5),1,None)],
 'L37': [('X','melt',(0.5,1.0),1,None)],
 'L38': [('C','flee',4.2,.5,None),('P','p03_sin_at_feet',IN,.5,None)],
 'L39': [('C','sin1',0.0,1,None)],
 'L40': [('P','SINB',(1.0,1.18,.5,.55,.45,.4),1,('tally',))],
 'L41': [('X','play',(),1,None)],
 'L42': [('X','worlds',(),1,None)],
 'L43': [('P','p03_sin_at_feet',(1.0,1.45,.5,.5,.3,.55),1,None)],
 'L44': [('X','title',(5,'विष्णु की हँसी','Vishnu laughs'),1,None)],
 'L45': [('C','vlaugh',0.0,1,None)],
 'L46': [('C','vis_ls',0.0,1,None)],
 'L47': [('C','devi_form',0.3,1,None)],
 'L48': [('P','p03_sin_at_feet',OUT,1,('vanish',))],
 'L49': [('C','grains',2.0,.55,None),('P','p13_grains_smoke',IN,.45,None)],
 'L50': [('C','plate',0.0,1,None)],
 'L51': [('X','thali',('rice',),1,None)],
 'L52': [('X','thali',('anna',),1,None)],
 'L53': [('X','thali',('all',),1,None)],
 'L54': [('P','p14_kitchen',(1.0,1.25,.5,.6,.45,.72),1,None)],
 'L55': [('X','thali',('rule',),1,None)],
 'L56': [('P','p13_grains_smoke',(1.0,1.2,.5,.6,.5,.45),1,None)],
 'L57': [('C','kitchen',0.2,1,None)],
 'L58': [('X','cal',(0,),1,None)],
 'L59': [('X','cal',(0,),1,None)],
 'L60': [('X','cal',(1,),1,None)],
 'L61': [('X','cal',(2,),1,None)],
 'L62': [('X','title',(7,'एकादशी माँ है','Ekadashi is a mother'),1,None)],
 'L63': [('P','p09_moon',IN,1,None)],
 'L64': [('X','mother',(),1,None)],
 'L65': [('C','devi_walk',0.3,1,None)],
 'L66': [('P','p07_hells_yama',IN,1,None)],
 'L67': [('P','p09_moon',OUT,1,None)],
 'L68': [('P','p03_sin_at_feet',(1.0,1.15,.5,.5,.62,.45),1,None)],
 'L69': [('P','p04_vishnu_palm_grains',IN,1,None)],
 'L70': [('X','moon',('two',),1,None)],
 'L71': [('C','plate',0.1,1,None)],
 'L72': [('P','p15_plate',(1.0,1.2,.5,.5,.5,.55),1,None)],
}
TL = json.load(open('tl.json')); TOT = TL['TOT']; LINES = TL['L']
hi = {}; en = {}
for l in open('vo/segs.tsv'): k, w, t = l.rstrip('\n').split('\t'); hi[k] = t
for l in open('vo/segs_en.tsv'): k, w, t = l.rstrip('\n').split('\t'); en[k] = t

# visual segment boundaries: each line owns [start of line - lead, next line start - lead)
LEAD = 0.15
bounds = []
for i, x in enumerate(LINES):
    a = 0 if i == 0 else LINES[i]['t'] - LEAD
    b = TOT if i == len(LINES) - 1 else LINES[i+1]['t'] - LEAD
    bounds.append((x['k'], a, b))

BT0 = next(a for k, a, b in bounds if k == 'L06'); BT1 = next(b for k, a, b in bounds if k == 'L13')
def bodyz(gt): return 1.0 + 0.14 * max(0, min(1, (gt - BT0) / (BT1 - BT0)))
def dur(f): return float(subprocess.check_output(['ffprobe','-v','0','-show_entries','format=duration','-of','csv=p=0',f]))

# ---------- static layers ----------
rng = np.random.default_rng(3)
def starfield():
    y = np.linspace(0, 1, H)[:, None]; x = np.linspace(0, 1, W)[None, :]
    r = np.sqrt((x - .5) ** 2 + (y - .45) ** 2)
    base = np.stack([6 + 10 * (1 - r), 26 + 26 * (1 - r), 30 + 28 * (1 - r)], -1).clip(0, 255)
    im = base.astype(np.uint8)
    n = 900; xs = rng.integers(0, W, n); ys = rng.integers(0, H, n); br = rng.integers(60, 220, n)
    for a, b, c in zip(xs, ys, br): im[b, a] = (c, min(255, c + 10), min(255, c + 10))
    return im
STAR = starfield()
STARS_TW = (rng.integers(0, W, 120), rng.integers(0, H, 120), rng.random(120) * 6.28)

def frame_layer():
    o = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(o)
    x0, x1 = 656, 656 + 608
    g = Image.new('RGBA', (W, H), (0, 0, 0, 0)); dg = ImageDraw.Draw(g)
    dg.rectangle([x0 - 4, -10, x1 + 4, H + 10], outline=(242, 120, 75, 150), width=6)
    g = g.filter(ImageFilter.GaussianBlur(8)); o.alpha_composite(g)
    d.line([(x0 - 1, 0), (x0 - 1, H)], fill=(250, 150, 105, 230), width=2)
    d.line([(x1, 0), (x1, H)], fill=(250, 150, 105, 230), width=2)
    return np.array(o)
FRAME = frame_layer()

def blend(fr, rgba, x=0, y=0):
    h, w = rgba.shape[:2]
    if x >= W or y >= H: return
    x2, y2 = min(W, x + w), min(H, y + h); xs, ys = max(0, x), max(0, y)
    src = rgba[ys - y:y2 - y, xs - x:x2 - x]
    a = src[..., 3:4].astype(np.uint16)
    reg = fr[ys:y2, xs:x2].astype(np.uint16)
    fr[ys:y2, xs:x2] = ((src[..., :3].astype(np.uint16) * a + reg * (255 - a)) // 255).astype(np.uint8)

# ---------- caption box ----------
FH, FE = F(HIND, 46), F(HIND, 32)
def wrap(text, font, maxw, d):
    words = text.split(' '); lines = []; cur = ''
    for w in words:
        t = (cur + ' ' + w).strip()
        if d.textlength(t, font=font) > maxw and cur: lines.append(cur); cur = w
        else: cur = t
    lines.append(cur); return lines
CAPS = {}
def caption(k):
    if k in CAPS: return CAPS[k]
    d = ImageDraw.Draw(Image.new('RGB', (10, 10)))
    hl = wrap(hi[k], FH, 1300, d); el = wrap(en[k], FE, 1300, d)
    hh = 62 * len(hl) + 44 * len(el) + 36
    bw = int(max([d.textlength(s, font=FH) for s in hl] + [d.textlength(s, font=FE) for s in el])) + 90
    im = Image.new('RGBA', (bw + 40, hh + 40), (0, 0, 0, 0)); dr = ImageDraw.Draw(im)
    sh = Image.new('RGBA', im.size, (0, 0, 0, 0)); ImageDraw.Draw(sh).rounded_rectangle([20, 24, bw + 20, hh + 24], 22, fill=(0, 0, 0, 150))
    im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(10)))
    dr.rounded_rectangle([20, 20, bw + 20, hh + 20], 22, fill=(8, 30, 34, 215), outline=(150, 205, 200, 230), width=2)
    y = 34
    for s in hl:
        dr.text((20 + (bw - dr.textlength(s, font=FH)) / 2, y), s, font=FH, fill=WHITE); y += 62
    for s in el:
        dr.text((20 + (bw - dr.textlength(s, font=FE)) / 2, y), s, font=FE, fill=(235, 240, 235)); y += 44
    CAPS[k] = np.array(im); return CAPS[k]

# ---------- code scenes ----------
FT = F(YATRA, 112); FT2 = F(HIND, 44); FS = F(HIND, 34); FL = F(HIND, 40); FB = F(YATRA, 150); FM = F(HIND, 32)
NUMH = ['एक','दो','तीन','चार','पाँच','छह','सात']
def bg_frame(t):
    fr = STAR.copy()
    xs, ys, ph = STARS_TW
    v = (150 + 100 * np.sin(t * 2 + ph)).astype(np.uint8)
    fr[ys, xs] = np.stack([v, v, np.minimum(255, v.astype(int) + 30).astype(np.uint8)], -1)
    return fr
def ease(u): u = max(0, min(1, u)); return u * u * (3 - 2 * u)

def mandala(d, cx, cy, r, ang, col, n=36, a=200):
    for i in range(n):
        th = ang + i * 2 * math.pi / n
        r1 = r - (18 if i % 3 == 0 else 9)
        d.line([(cx + r1 * math.cos(th), cy + r1 * math.sin(th)), (cx + r * math.cos(th), cy + r * math.sin(th))], fill=col + (a,), width=3)
    d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=col + (a,), width=3)
    d.ellipse([cx - r - 26, cy - r - 26, cx + r + 26, cy + r + 26], outline=col + (a // 2,), width=2)

def glowtext(o, xy, s, font, fill, glow=(242, 110, 60), rad=10, anchor='mm'):
    g = Image.new('RGBA', o.size, (0, 0, 0, 0)); ImageDraw.Draw(g).text(xy, s, font=font, fill=glow + (200,), anchor=anchor)
    o.alpha_composite(g.filter(ImageFilter.GaussianBlur(rad))); ImageDraw.Draw(o).text(xy, s, font=font, fill=fill, anchor=anchor)

def moon_disc(d, cx, cy, r, phase, lit=(235, 230, 210), dark=(40, 40, 60)):
    # phase 0..1 waxing (1 = full); draw dark disc then lit part as ellipse combo
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=dark)
    if phase <= 0: return
    w = abs(1 - 2 * phase) * r
    if phase < .5:
        d.pieslice([cx - r, cy - r, cx + r, cy + r], -90, 90, fill=lit); d.ellipse([cx - w, cy - r, cx + w, cy + r], fill=dark)
    else:
        d.pieslice([cx - r, cy - r, cx + r, cy + r], -90, 90, fill=lit); d.ellipse([cx - w, cy - r, cx + w, cy + r], fill=lit)

def scene(name, arg, t, D):
    u = t / max(D, .01)
    fr = bg_frame(t)
    o = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(o)
    if name == 'title':
        n, h_, e_ = arg; a = ease(t / .6)
        mandala(d, W / 2, H / 2 - 20, 330 + 20 * u, t * .15, GOLD, a=int(170 * a))
        mandala(d, W / 2, H / 2 - 20, 250, -t * .22, (110, 200, 195), n=24, a=int(120 * a))
        d.text((W / 2, H / 2 - 150), f'अध्याय {NUMH[n-1]}  ·  Chapter {n}', font=FS, fill=(230, 200, 150, int(255 * a)), anchor='mm')
        glowtext(o, (W / 2, H / 2 - 30), h_, FT, GOLD + (int(255 * a),), rad=14)
        d.text((W / 2, H / 2 + 90), e_, font=FT2, fill=(245, 230, 200, int(255 * a)), anchor='mm')
    elif name == 'moon':
        mode = arg[0]; cx, cy, R = W / 2, 900, 700
        rows = [(cy, 'शुक्ल पक्ष', 'waxing')] if mode != 'two' else [(330, 'शुक्ल पक्ष', 'waxing moon'), (640, 'कृष्ण पक्ष', 'waning moon')]
        for ri, (yy, lh, le) in enumerate(rows):
            for i in range(15):
                th = math.pi + (i + .5) * math.pi / 15
                x = cx + R * math.cos(th); y = (yy if mode == 'two' else cy) + (R * .55) * math.sin(th) * (1 if mode != 'two' else .5)
                if mode == 'two': x = 360 + i * 92; y = (330 if ri == 0 else 640)
                ph = (i + 1) / 15 if ri == 0 else 1 - (i + 1) / 15
                rr = 34
                if mode == 'flow': rr = 34 * ease((t - i * .08) / .4)
                if rr > 2: moon_disc(d, x, y, rr, ph)
                d.text((x, y + 52), str(i + 1), font=FM, fill=(200, 200, 230, 220), anchor='mm')
                hot = (i == 10) and (mode in ('eleven', 'two') or (mode == 'flow' and u > .75))
                if hot:
                    pul = 6 + 4 * math.sin(t * 5)
                    g = Image.new('RGBA', o.size, (0, 0, 0, 0)); ImageDraw.Draw(g).ellipse([x - rr - 24 - pul, y - rr - 24 - pul, x + rr + 24 + pul, y + rr + 24 + pul], outline=GOLD + (255,), width=8)
                    o.alpha_composite(g.filter(ImageFilter.GaussianBlur(6))); d.ellipse([x - rr - 16, y - rr - 16, x + rr + 16, y + rr + 16], outline=GOLD + (255,), width=4)
                    glowtext(o, (x, y - 120 if mode != 'two' else y - 95), 'एकादशी', FL if mode != 'two' else FS, GOLD)
                    if mode != 'two': d.text((x, y - 78), 'Ekadashi · 11th day', font=FM, fill=(245, 225, 180), anchor='mm')
            if mode == 'two': d.text((290, yy - 18), lh, font=FS, fill=(230, 210, 170), anchor='rm'); d.text((290, yy + 22), le, font=FM, fill=(200, 190, 170), anchor='rm')
        if mode == 'flow':
            for j in range(80):
                s = (t * .6 + j / 80) % 1
                x = W / 2 + (cx + R * math.cos(math.pi + 10.5 * math.pi / 15) - W / 2) * s; y = 120 + (cy + R * .55 * math.sin(math.pi + 10.5 * math.pi / 15) - 120) * s
                x += 30 * math.sin(j * 1.7 + t * 3)
                d.ellipse([x - 3, y - 3, x + 3, y + 3], fill=(255, 220, 140, 200))
            glowtext(o, (W / 2, 110), '☀', FL, GOLD) if False else None
            d.text((W / 2, 70), 'विष्णु  →  एक तिथि', font=FL, fill=GOLD + (255,), anchor='mm'); d.text((W / 2, 118), 'Vishnu becomes a day of the moon', font=FM, fill=(235, 220, 190), anchor='mm')
        if mode == 'two':
            d.text((W / 2, 70), 'महीने में दो एकादशी', font=FL, fill=GOLD + (255,), anchor='mm'); d.text((W / 2, 116), 'two Ekadashis every month', font=FM, fill=(235, 220, 190), anchor='mm')
    elif name == 'worlds':
        cx, cy = W / 2, 560; names = [('स्वर्ग', 'Heaven', 120), ('पृथ्वी', 'Earth', 220), ('पाताल', 'Underworld', 320)]
        for i, (h_, e_, r) in enumerate(names):
            seg = i / 3; done = u > seg + .3
            col = (255, 90, 70) if done else GOLD
            d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=col + (230,), width=4)
            an = [-1.25, -0.75, -0.25][i]; lx = cx + (r + 30) * math.cos(an); ly = cy + (r + 30) * math.sin(an)
            d.text((lx, ly - 18), h_, font=FS, fill=col + (255,), anchor='lm'); d.text((lx, ly + 18), e_, font=FM, fill=(230, 220, 200), anchor='lm')
            if seg <= u < seg + .33:
                th = (u - seg) / .33 * 2 * math.pi * 1.2
                x, y = cx + r * math.cos(th), cy + r * math.sin(th)
                g = Image.new('RGBA', o.size, (0, 0, 0, 0)); ImageDraw.Draw(g).ellipse([x - 22, y - 22, x + 22, y + 22], fill=(255, 40, 30, 255))
                o.alpha_composite(g.filter(ImageFilter.GaussianBlur(10))); d.ellipse([x - 9, y - 9, x + 9, y + 9], fill=(255, 120, 90))
            if done:
                xx_, yy_ = cx - r, cy; d.line([(xx_ - 16, yy_ - 16), (xx_ + 16, yy_ + 16)], fill=(255, 90, 70), width=6); d.line([(xx_ - 16, yy_ + 16), (xx_ + 16, yy_ - 16)], fill=(255, 90, 70), width=6)
        d.text((W / 2, 70), 'तीनों लोक... कहीं जगह नहीं', font=FL, fill=GOLD + (255,), anchor='mm'); d.text((W / 2, 116), 'three worlds... nowhere to hide', font=FM, fill=(235, 220, 190), anchor='mm')
    elif name == 'play':
        cx = W / 2
        d.arc([cx - 620, 140, cx + 620, 1100], 180, 360, fill=GOLD + (200,), width=5)
        d.rectangle([cx - 640, 620, cx + 640, 640], fill=(120, 70, 40, 230))
        rg = random.Random(5)
        for j in range(140):
            x0 = cx + rg.uniform(-560, 560); y0 = rg.uniform(380, 600); st = rg.uniform(0, .8)
            s = max(0, (u - st) / .5)
            y = y0 - 700 * ease(s) ; a = int(230 * (1 - ease(s)))
            if a > 5: d.ellipse([x0 - 6, y - 6, x0 + 6, y + 6], fill=(255, 235, 180, a))
        d.text((W / 2, 70), 'खेल का घर', font=FL, fill=GOLD + (255,), anchor='mm'); d.text((W / 2, 116), 'the house of play', font=FM, fill=(235, 220, 190), anchor='mm')
        if u > .6: d.text((W / 2, 520), '?', font=FB, fill=(255, 220, 150, int(255 * ease((u - .6) / .2))), anchor='mm')
    elif name == 'thali':
        mode = arg[0]; cx, cy = W / 2, 500
        d.ellipse([cx - 380, cy - 380, cx + 380, cy + 380], fill=(150, 110, 60), outline=GOLD + (255,), width=10)
        d.ellipse([cx - 330, cy - 330, cx + 330, cy + 330], outline=(210, 170, 90), width=3)
        bowls = [('चावल', 'Rice', (-170, -110), (245, 245, 235)), ('गेहूँ', 'Wheat', (170, -110), (215, 170, 95)), ('दाल', 'Lentils', (0, 170), (235, 160, 40))]
        rg = random.Random(2)
        for i, (h_, e_, (ox, oy), gc) in enumerate(bowls):
            x, y = cx + ox, cy + oy; hot = (mode == 'rice' and i == 0) or mode in ('all', 'rule')
            if hot:
                g = Image.new('RGBA', o.size, (0, 0, 0, 0)); ImageDraw.Draw(g).ellipse([x - 150, y - 150, x + 150, y + 150], fill=(255, 200, 80, 140 + int(60 * math.sin(t * 4))))
                o.alpha_composite(g.filter(ImageFilter.GaussianBlur(24)))
            d.ellipse([x - 120, y - 120, x + 120, y + 120], fill=(110, 75, 40), outline=(230, 190, 110), width=5)
            for _ in range(90):
                a_ = rg.uniform(0, 6.28); rr = 100 * math.sqrt(rg.random()); gx, gy = x + rr * math.cos(a_), y + rr * math.sin(a_)
                d.ellipse([gx - 7, gy - 3, gx + 7, gy + 3], fill=gc)
            d.text((x, y + 150), h_ + '  ·  ' + e_, font=FS, fill=WHITE, anchor='mm')
        if mode == 'rice': d.text((W / 2, 70), 'कथा चावल का नाम नहीं लेती', font=FL, fill=GOLD + (255,), anchor='mm'); d.text((W / 2, 116), 'the story never names rice', font=FM, fill=(235, 220, 190), anchor='mm')
        if mode == 'all': d.text((W / 2, 70), 'हर अनाज... अन्न', font=FL, fill=GOLD + (255,), anchor='mm'); d.text((W / 2, 116), 'every grain... anna', font=FM, fill=(235, 220, 190), anchor='mm')
        if mode == 'anna':
            a = ease(t / .5)
            g = Image.new('RGBA', o.size, (0, 0, 0, 0)); ImageDraw.Draw(g).text((cx, cy - 10), 'अन्न', font=FB, fill=(0, 0, 0, int(200 * a)), anchor='mm')
            o.alpha_composite(g.filter(ImageFilter.GaussianBlur(12)))
            glowtext(o, (cx, cy - 10), 'अन्न', FB, GOLD + (int(255 * a),), rad=16); d.text((cx, cy + 90), 'anna = all grain', font=FS, fill=(255, 240, 210, int(255 * a)), anchor='mm')
        if mode == 'rule':
            d.ellipse([cx - 420, cy - 420, cx + 420, cy + 420], outline=(255, 80, 60, 230), width=10)
            d.text((W / 2, 70), 'नियम पूरे अन्न का', font=FL, fill=GOLD + (255,), anchor='mm'); d.text((W / 2, 116), 'the rule is for all grain', font=FM, fill=(235, 220, 190), anchor='mm')
    elif name == 'cal':
        hl = arg[0]; days = [('दशमी', '10th day', 'एक बार भोजन', 'one meal'), ('एकादशी', 'Ekadashi', 'व्रत + जागरण', 'fast + night vigil'), ('द्वादशी', '12th day', 'सुबह पारण', 'break fast in the morning')]
        for i, (h_, e_, h2, e2) in enumerate(days):
            x = W / 2 + (i - 1) * 460; y = 470; hot = i == hl
            if hot:
                g = Image.new('RGBA', o.size, (0, 0, 0, 0)); ImageDraw.Draw(g).rounded_rectangle([x - 200, y - 260, x + 200, y + 260], 30, fill=(255, 190, 80, 150))
                o.alpha_composite(g.filter(ImageFilter.GaussianBlur(22)))
            d.rounded_rectangle([x - 190, y - 250, x + 190, y + 250], 28, fill=(30, 20, 45, 235), outline=(GOLD if hot else (150, 130, 110)) + (255,), width=5 if hot else 2)
            d.text((x, y - 200), h_, font=FL, fill=(GOLD if hot else (220, 210, 200)) + (255,), anchor='mm'); d.text((x, y - 155), e_, font=FM, fill=(220, 210, 190), anchor='mm')
            ic = (x, y - 10)
            if i == 0:
                d.ellipse([ic[0] - 80, ic[1] - 80, ic[0] + 80, ic[1] + 80], fill=(170, 130, 70), outline=GOLD, width=5); d.text(ic, '1', font=FT, fill=WHITE, anchor='mm')
            elif i == 1:
                moon_disc(d, ic[0], ic[1], 70, 11 / 15); [d.ellipse([ic[0] + 90 * math.cos(k), ic[1] + 90 * math.sin(k), ic[0] + 90 * math.cos(k) + 6, ic[1] + 90 * math.sin(k) + 6], fill=(255, 230, 160)) for k in np.linspace(0, 6.28, 9)]
            else:
                sy = ic[1] + 40 - (30 * ease(t / 1.5) if hot else 0)
                d.pieslice([ic[0] - 80, sy - 80, ic[0] + 80, sy + 80], 180, 360, fill=(255, 190, 70)); d.line([(ic[0] - 110, ic[1] + 42), (ic[0] + 110, ic[1] + 42)], fill=(230, 200, 150), width=4)
            d.text((x, y + 140), h2, font=FS, fill=WHITE, anchor='mm'); d.text((x, y + 185), e2, font=FM, fill=(230, 215, 190), anchor='mm')
    elif name == 'mother':
        a = ease(t / .7); cx = W / 2
        fl = 1 + .08 * math.sin(t * 9) + .05 * math.sin(t * 13)
        g = Image.new('RGBA', o.size, (0, 0, 0, 0)); ImageDraw.Draw(g).ellipse([cx - 160, 560 - 200 * fl, cx + 160, 700], fill=(255, 170, 60, 160))
        o.alpha_composite(g.filter(ImageFilter.GaussianBlur(40)))
        d.chord([cx - 110, 640, cx + 110, 760], 0, 180, fill=(170, 100, 40)); d.polygon([(cx - 22, 660), (cx, 660 - 90 * fl), (cx + 22, 660)], fill=(255, 220, 120))
        d.polygon([(cx - 10, 660), (cx, 660 - 50 * fl), (cx + 10, 660)], fill=(255, 255, 230))
        d.text((cx, 230), 'माँ को ही माँ मत समझो...', font=F(YATRA, 76), fill=(245, 235, 220, int(255 * a)), anchor='mm')
        if t > 1.2: glowtext(o, (cx, 380), 'एकादशी माँ है', F(YATRA, 104), GOLD + (int(255 * ease((t - 1.2) / .5)),), rad=14)
    elif name == 'melt':
        u0, u1 = arg; uu = u0 + (u1 - u0) * u
        img = MELT
        ys, xs, cols, vx, vy, jit = img
        prog = uu
        thr = 1 - prog  # particles with y-norm above thr (from bottom) leave
        yn = ys / 1920.0
        leave = np.clip((yn + jit - (1.05 - prog * 1.15)) / .15, 0, 1)
        sx = 690 + xs * .5 + leave * vx * 260
        sy = 110 + ys * .5 - leave * vy * 520
        alive = (leave < .98) & (sx >= 0) & (sx < W - 2) & (sy >= 0) & (sy < H - 2)
        # sharp figure first: each pixel fades out just as its particles start to leave
        lvp = np.clip((SYN + SJIT - (1.05 - prog * 1.15)) / .15, 0, 1)
        al = (SMAT * (1 - np.clip(lvp * 4, 0, 1)))[..., None]
        reg = fr[110:1070, 690:1230]
        fr[110:1070, 690:1230] = (reg * (1 - al) + SRGB * al).astype(np.uint8)
        alive &= leave > .02
        sx = sx[alive].astype(int); sy = sy[alive].astype(int); c = cols[alive]
        lv = leave[alive][:, None]
        c2 = np.clip(c * 1.7 * (1 - lv) + np.array([255, 140, 60]) * lv, 0, 255).astype(np.uint8)
        for dx in (0, 1):
            for dy in (0, 1): fr[sy + dy, sx + dx] = c2
        d.text((W / 2, 1000 if False else 70), 'हर व्रत... एक पाप कम', font=FL, fill=GOLD + (255,), anchor='mm'); d.text((W / 2, 116), 'every fast... one sin less', font=FM, fill=(235, 220, 190), anchor='mm')
    blend(fr, np.array(o)); return fr

# Man of Sin as particles (from the locked master still)
def make_melt():
    im = Image.open(P('p02_sin_master')).convert('RGB'); a = np.array(im)
    step = 3; sub = a[::step, ::step]; lum = sub.mean(2)
    yy, xx = np.mgrid[0:sub.shape[0], 0:sub.shape[1]]
    # keep figure: center columns band and not background haze (approx)
    red = (sub[...,0].astype(int) - sub[...,2].astype(int) > 60)
    m = (xx * step > 180) & (xx * step < 960) & (yy * step > 80) & (yy * step < 1850) & ((lum < 44) | red)
    mt = np.array(Image.open('/home/user/ekl/op/sin_matte.png'))[::step, ::step] > 128
    m = mt & ((lum < 44) | red | True)
    ys = (yy[m] * step).astype(float); xs = (xx[m] * step).astype(float); cols = sub[m]
    rr = np.random.default_rng(9); return ys, xs, cols, rr.uniform(-1, 1, len(ys)), rr.uniform(.4, 1, len(ys)), rr.uniform(-.06, .06, len(ys))
MELT = make_melt()
def make_sharp():
    im = np.array(Image.open(P('p02_sin_master')).convert('RGB').resize((540, 960), Image.LANCZOS)).astype(np.float32)
    mt = np.array(Image.open('/home/user/ekl/op/sin_matte.png').resize((540, 960), Image.LANCZOS)).astype(np.float32) / 255
    yn = (np.arange(960, dtype=np.float32) / 960)[:, None].repeat(540, 1)
    rr = np.random.default_rng(9); j = rr.uniform(-.06, .06, (960 // 6 + 1, 540 // 6 + 1)).astype(np.float32)
    j = np.array(Image.fromarray(j).resize((540, 960), Image.BILINEAR))
    return im, mt, yn, j
SRGB, SMAT, SYN, SJIT = make_sharp()

# ---------- overlays on centre shots ----------
BODY = [  # (x,y in 1080x1920 still, hi, en, side)
 (640, 270, 'सिर · ब्राह्मण की हत्या', 'head · killing a priest', 'R'),
 (625, 325, 'आँखें · मदिरा', 'eyes · liquor', 'L'),
 (625, 420, 'मुँह · सोने की चोरी', 'mouth · stealing gold', 'R'),
 (630, 372, 'नाक · स्त्री की हत्या', 'nose · killing a woman', 'L'),
 (275, 860, 'भुजाएँ · गाय की हत्या', 'arms · killing a cow', 'L'),
 (600, 860, 'पेट · मित्र की हत्या', 'belly · killing a friend', 'R'),
]
LABY = {0: 200, 1: 300, 2: 420, 3: 470, 4: 760, 5: 860}
def overlay(fr, ov, t, D, gt=None):
    if not ov: return
    o = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(o); name = ov[0]
    if name in ('body',):
        upto = ov[1]
        for i in range(upto + 1):
            x, y, h_, e_, side = BODY[i]; z = bodyz(gt) if gt is not None else 1.0
            px, py = 656 + (x * 608 / 1080 - 304) * z + 304, (y * 1080 / 1920 - .42 * 1080) * z + .42 * 1080
            cur = i == upto; a = ease(t / .4) if cur else .75
            ly = LABY[i]; lx = 600 if side == 'L' else 1320
            pul = 10 + (6 * math.sin(t * 6) if cur else 0)
            g = Image.new('RGBA', o.size, (0, 0, 0, 0)); ImageDraw.Draw(g).ellipse([px - pul - 14, py - pul - 14, px + pul + 14, py + pul + 14], fill=(255, 40, 20, int(220 * a)))
            o.alpha_composite(g.filter(ImageFilter.GaussianBlur(8)))
            d.line([(px, py), (lx, ly)], fill=(255, 200, 120, int(255 * a)), width=3); d.ellipse([px - 5, py - 5, px + 5, py + 5], fill=(255, 230, 180, int(255 * a)))
            anc = 'rm' if side == 'L' else 'lm'; tx = lx - 14 if side == 'L' else lx + 14
            d.text((tx, ly - 20), h_, font=FS, fill=(GOLD if cur else (235, 225, 210)) + (int(255 * a),), anchor=anc)
            d.text((tx, ly + 20), e_, font=FM, fill=(230, 215, 190, int(235 * a)), anchor=anc)
    elif name == 'bodyintro':
        d.text((330, 300), 'पाप पुरुष', font=F(YATRA, 70), fill=GOLD + (int(255 * ease(t / .6)),), anchor='mm'); d.text((330, 370), 'the Man of Sin', font=FS, fill=(235, 220, 190, int(255 * ease(t / .6))), anchor='mm')
    elif name == 'compass':
        cx, cy = 1600, 420; a = ease(t / .5)
        d.ellipse([cx - 150, cy - 150, cx + 150, cy + 150], outline=GOLD + (int(220 * a),), width=4)
        for k, lab in enumerate(['उत्तर', 'पूर्व', 'दक्षिण', 'पश्चिम']):
            th = -math.pi / 2 + k * math.pi / 2; d.text((cx + 190 * math.cos(th), cy + 190 * math.sin(th)), lab, font=FM, fill=((255, 110, 80) if k == 2 else (230, 220, 200)) + (int(255 * a),), anchor='mm')
        th = -math.pi / 2 + min(1, t / 1.2) * math.pi + .05 * math.sin(t * 8)
        d.polygon([(cx + 130 * math.cos(th), cy + 130 * math.sin(th)), (cx + 14 * math.cos(th + 1.6), cy + 14 * math.sin(th + 1.6)), (cx + 14 * math.cos(th - 1.6), cy + 14 * math.sin(th - 1.6))], fill=(255, 90, 60, int(255 * a)))
        for k in range(3):
            rr = ((t * 120 + k * 80) % 240); d.arc([cx - rr, cy + 190 - rr / 3, cx + rr, cy + 190 + rr / 3], 0, 180, fill=(255, 120, 80, int(200 * (1 - rr / 240))), width=3)
        d.text((cx, cy + 300), 'South · the cry', font=FM, fill=(240, 220, 190, int(255 * a)), anchor='mm')
    elif name == 'counter':
        v = int(100 * (10 ** min(1.5, t / max(D, .1) * 2)))
        d.text((330, 420), f'{v:,}', font=F(YATRA, 110), fill=(255, 120, 80, 255), anchor='mm'); d.text((330, 530), 'souls weeping', font=FS, fill=(235, 220, 190), anchor='mm')
        d.text((1590, 420), 'सैकड़ों...', font=FL, fill=(240, 225, 200, 255), anchor='mm'); d.text((1590, 490), 'हज़ारों...', font=FL, fill=(240, 225, 200, int(255 * ease((t - 1) / .4))), anchor='mm')
    elif name == 'tally':
        for i in range(12):
            x = 120 + (i % 4) * 110; y = 300 + (i // 4) * 120; s = ease((t - i * .15) / .3)
            d.ellipse([x - 22, y - 22, x + 22, y + 22], fill=(255, 220, 150, int(200 * s * (1 - ease((t - 1.6 - i * .05) / .4)))), outline=(255, 220, 150, int(120 * s)), width=2)
        d.text((330, 680), 'हज़ारों पुण्य', font=FL, fill=(240, 225, 200), anchor='mm'); d.text((330, 728), 'thousands of good deeds', font=FM, fill=(230, 215, 190), anchor='mm')
        x, y = 1590, 450; pul = 10 * math.sin(t * 4)
        g = Image.new('RGBA', o.size, (0, 0, 0, 0)); ImageDraw.Draw(g).ellipse([x - 90 - pul, y - 90 - pul, x + 90 + pul, y + 90 + pul], fill=(255, 200, 80, 200)); o.alpha_composite(g.filter(ImageFilter.GaussianBlur(20)))
        moon_disc(d, x, y, 70, 11 / 15); d.text((x, y + 140), 'एकादशी', font=FL, fill=GOLD + (255,), anchor='mm'); d.text((x, y + 186), 'Ekadashi', font=FM, fill=(235, 220, 190), anchor='mm')
    elif name in ('embers', 'vanish'):
        rg = random.Random(11)
        for j in range(70):
            x0 = rg.choice([rg.uniform(40, 620), rg.uniform(1300, 1880)]) if name == 'embers' else rg.uniform(1000, 1240); sp = rg.uniform(40, 110); ph = rg.uniform(0, 30)
            y = (1100 - ((t + ph) * sp) % 1200); x = x0 + 20 * math.sin(t + j)
            col = (255, 140, 60) if name == 'embers' else (255, 230, 160)
            d.ellipse([x - 3, y - 3, x + 3, y + 3], fill=col + (180,))
    blend(fr, np.array(o))

# ---------- centre shot reader ----------
def shot_reader(kind, src, arg, n, t0=0):
    if arg == 'BODY': z0, z1 = bodyz(t0), bodyz(t0 + n / FPS); arg = (z0, z1, .5, .42, .5, .42)
    OP = '/home/user/ekl/op/'
    if kind == 'C':
        f = CL[src]; st = arg; cd = dur(f); need = n / FPS; sp = 1.0
        if st + need > cd:
            sp = (cd - st) / need
            if sp < .6: print('FREEZE WARNING', src, round(need, 2), 'clip has', round(cd - st, 2)); sp = max(sp, .3)
        # cut 5: pre-blended 16:9 clip (widen_clip.py: AI-widened plate tracks the clip camera, light matched, 110 px soft seam)
        wf = OP + 'w/' + src + '.mp4'
        flt = f"[0:v]trim=start={st},setpts=(PTS-STARTPTS)/{sp:.4f},fps={FPS},scale=1920:1080,setsar=1,format=rgb24[o]"
        inp = ['-i', wf]
    else:
        wide = OP + ('SINB' if src == 'SINB' else src) + '.jpg'
        z0, z1, cx0, cy0, cx1, cy1 = arg
        cx0, cx1 = (656 + cx0 * 608) / 1920, (656 + cx1 * 608) / 1920
        zf = f"({z0}+({z1}-{z0})*on/{max(1,n-1)})"; cx = f"({cx0}+({cx1}-{cx0})*on/{max(1,n-1)})"; cy = f"({cy0}+({cy1}-{cy0})*on/{max(1,n-1)})"
        flt = f"[0:v]scale=3840:2160,zoompan=z='{zf}':x='max(0,min(iw-iw/zoom,{cx}*iw-iw/zoom/2))':y='max(0,min(ih-ih/zoom,{cy}*ih-ih/zoom/2))':d={n}:s=1920x1080:fps={FPS},setsar=1,format=rgb24[o]"
        inp = ['-loop', '1', '-framerate', str(FPS), '-i', wide]
    cmd = ['ffmpeg', '-v', 'error'] + inp + ['-filter_complex', flt, '-map', '[o]', '-frames:v', str(n), '-f', 'rawvideo', '-']
    p = subprocess.Popen(cmd, stdout=subprocess.PIPE, bufsize=10 ** 8)
    last = None
    for i in range(n):
        b = p.stdout.read(W * H * 3)
        if len(b) < W * H * 3:
            if last is None: last = np.zeros((H, W, 3), np.uint8)
            yield last.copy(); continue
        last = np.frombuffer(b, np.uint8).reshape(H, W, 3).copy(); yield last
    p.stdout.close(); p.wait()

def main(start=0, end=None, out='v.mp4'):
    enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                            '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', out], stdin=subprocess.PIPE)
    log = []; fi = 0
    for (k, a, b) in bounds:
        fa, fb = round(a * FPS), round(b * FPS); n_all = fb - fa
        if end is not None and (fa < start * FPS - 1 or fb > end * FPS + 1): continue
        lt = next(x for x in LINES if x['k'] == k)
        shots = S[k]; tot = sum(s[3] for s in shots); used = 0
        for si, (kind, src, arg, frac, ov) in enumerate(shots):
            n = n_all - used if si == len(shots) - 1 else round(n_all * frac / tot); used += n
            t0 = (fa + used - n) / FPS
            log.append(dict(k=k, t=round(t0, 2), d=round(n / FPS, 2), kind=kind, src=src))
            gen = shot_reader(kind, src, arg, n, t0) if kind in ('C', 'P') else None
            for i in range(n):
                t = i / FPS; gt = t0 + t
                fr = next(gen) if gen else scene(src, arg, t, n / FPS)
                if kind in ('C', 'P'):
                    overlay(fr, ov, t, n / FPS, gt)
                if not lt['chap'] and gt >= lt['t'] - 0.1:
                    c = caption(k); blend(fr, c, (W - c.shape[1]) // 2, H - c.shape[0] - 12)
                if gt < 0.25: fr = (fr.astype(np.uint16) * int(255 * gt / .25) // 255).astype(np.uint8)
                if gt > TOT - 1.2: fr = (fr.astype(np.uint16) * int(255 * max(0, TOT - gt) / 1.2) // 255).astype(np.uint8)
                enc.stdin.write(fr.tobytes())
            print(k, src, round(n / FPS, 2), flush=True)
    enc.stdin.close(); enc.wait()
    json.dump(log, open('shots.json', 'w'), indent=0)

if __name__ == '__main__':
    if len(sys.argv) > 1 and sys.argv[1] == 'part':
        a = next(a for k, a, b in bounds if k == sys.argv[2]); b = next(b for k, a, b in bounds if k == sys.argv[3]); print('PART', a, b); main(a, b, sys.argv[4])
    elif len(sys.argv) > 1 and sys.argv[1] == 'test':
        for k, idx, tt in [('L05', 0, 1.0), ('L10', 0, 1.0), ('L19', 0, 2.0), ('L30', 0, 1.0), ('L37', 0, 1.5), ('L41', 0, 3), ('L42', 0, 3), ('L53', 0, 1), ('L60', 0, 1), ('L64', 0, 2.0), ('L70', 0, 1), ('L40', 0, 2)]:
            kind, src, arg, frac, ov = S[k][idx]
            if kind == 'X': fr = scene(src, arg, tt, 3)
            else:
                g = shot_reader(kind, src, arg, int(tt * FPS) + 1)
                for fr in g: pass
                overlay(fr, ov, tt, 3)
            c = caption(k); blend(fr, c, (W - c.shape[1]) // 2, H - c.shape[0] - 12)
            Image.fromarray(fr).save(f'test_{k}.jpg', quality=85)
    else:
        main()
