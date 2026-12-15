"""Wide-subject clip: place the 9:16 clip smaller over an EMPTY widened plate (no figure in it),
soft edges on all sides, plate light matched to the clip, one slow push. Usage: garuda_small.py <key> <plate.png>"""
import sys, subprocess, numpy as np, cv2
sys.path.insert(0, '/home/user/ekl')
src_txt = open('/home/user/ekl/render.py').read(); ns = {}
exec(src_txt[src_txt.find('B ='):src_txt.find('def P(n)')], ns); CL = ns['CL']
def fps(f):
    r = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=r_frame_rate', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout.strip()
    a, b = r.split('/'); return float(a) / float(b)
W, H = 1920, 1080
key, plate_f = sys.argv[1], sys.argv[2]
CH = 900; CWs = int(round(CH * 9 / 16 / 2) * 2); Y0 = 20; X0 = (W - CWs) // 2
plate = cv2.resize(cv2.imread(plate_f), (W, H), interpolation=cv2.INTER_AREA).astype(np.float32)
def cosr(n, f):
    r = np.ones(n, np.float32); x = np.arange(f, dtype=np.float32) / f; r[:f] = .5 - .5 * np.cos(np.pi * x); r[-f:] = r[:f][::-1]; return r
mx = cosr(CWs, 130)
my = np.ones(CH, np.float32); f = 60; x = np.arange(f) / f; my[:f] = .5 - .5 * np.cos(np.pi * x)
a, b = int(.80 * CH), int(.93 * CH); my[a:b] = .5 + .5 * np.cos(np.pi * np.arange(b - a) / (b - a)); my[b:] = 0
MASK = (my[:, None] * mx[None, :])[..., None]
f = CL[key]; R = fps(f)
dec = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', f, '-vf', f'scale={CWs}:{CH}:force_original_aspect_ratio=increase,crop={CWs}:{CH},setsar=1', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-'], stdout=subprocess.PIPE)
enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', f'{R:.4f}', '-i', '-',
    '-c:v', 'libx264', '-crf', '15', '-preset', 'fast', '-pix_fmt', 'yuv420p', f'op/w/{key}.mp4'], stdin=subprocess.PIPE)
N = int(float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout) * R)
n = 0; gain = None
while True:
    buf = dec.stdout.read(CWs * CH * 3)
    if len(buf) < CWs * CH * 3: break
    clip = np.frombuffer(buf, np.uint8).reshape(CH, CWs, 3).astype(np.float32)
    under = plate[Y0:Y0 + CH, X0:X0 + CWs]
    band = np.zeros((CH, CWs), bool); band[60:int(.6 * CH), :40] = True; band[60:int(.6 * CH), -40:] = True
    g = np.clip(clip[band].mean(0) / np.maximum(under[band].mean(0), 1), .75, 1.3)
    gain = g if gain is None else gain * .9 + g * .1
    # light match fades with distance from the clip so the far sky keeps some colour
    xs = np.abs(np.arange(W) - W / 2) / (W / 2); wgt = (1 - .5 * xs)[None, :, None]
    bg = plate * (1 + (gain - 1) * wgt)
    bg[Y0:Y0 + CH, X0:X0 + CWs] = clip * MASK + bg[Y0:Y0 + CH, X0:X0 + CWs] * (1 - MASK)
    z = 1 + .05 * n / max(N, 1)
    M = cv2.getRotationMatrix2D((W / 2, H * .42), 0, z)
    out = cv2.warpAffine(np.clip(bg, 0, 255).astype(np.uint8), M, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
    enc.stdin.write(out.tobytes()); n += 1
enc.stdin.close(); enc.wait(); print(key, n, 'frames, gain', np.round(gain, 2))
