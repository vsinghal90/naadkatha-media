"""Wide 16:9 version of a 9:16 clip: the AI-widened first-frame plate follows the
clip's own camera (tracked frame to frame), its light follows the clip, and the seam
is a wide soft blend. Usage: widen_clip.py <src_key> [<src_key> ...]"""
import sys, subprocess, numpy as np, cv2
sys.path.insert(0, '/home/user/ekl')
OP = '/home/user/ekl/op/'
W, H, CW, X0 = 1920, 1080, 608, 656
FE = 110  # feather width px on each side of the clip

src_txt = open('/home/user/ekl/render.py').read()
ns = {}
exec(src_txt[src_txt.find('B ='):src_txt.find('def P(n)')] if 'B =' in src_txt else '', ns)
CL = ns['CL']

ramp = np.ones(CW, np.float32)
x = np.arange(FE, dtype=np.float32) / FE
ramp[:FE] = 0.5 - 0.5 * np.cos(np.pi * x); ramp[-FE:] = ramp[:FE][::-1]
MASK = np.repeat(ramp[None, :, None], H, 0)
S = np.array([[1, 0, X0], [0, 1, 0], [0, 0, 1]], np.float64); Si = np.linalg.inv(S)
orb = cv2.ORB_create(1500)

def frames(f):
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', f, '-vf',
        f'scale={CW}:{H}:force_original_aspect_ratio=increase,crop={CW}:{H},setsar=1', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-'],
        stdout=subprocess.PIPE)
    while True:
        b = p.stdout.read(CW * H * 3)
        if len(b) < CW * H * 3: break
        yield np.frombuffer(b, np.uint8).reshape(H, CW, 3)

def fps(f):
    r = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=r_frame_rate', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout.strip()
    a, b = r.split('/'); return float(a) / float(b)

def run(key):
    f = CL[key]; plate = cv2.imread(OP + 'c_' + key + '.jpg'); plate = cv2.resize(plate, (W, H))
    pm = plate.astype(np.float32)
    enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', f'{fps(f):.4f}', '-i', '-',
        '-c:v', 'libx264', '-crf', '15', '-preset', 'fast', '-pix_fmt', 'yuv420p', OP + f'w/{key}.mp4'], stdin=subprocess.PIPE)
    M = np.eye(3); prev = None; f0m = None; n = 0; scales = []
    for fr in frames(f):
        g = cv2.cvtColor(fr, cv2.COLOR_BGR2GRAY)
        if prev is not None:
            k1, d1 = orb.detectAndCompute(prev, None); k2, d2 = orb.detectAndCompute(g, None)
            A = None
            if d1 is not None and d2 is not None and len(k1) > 20 and len(k2) > 20:
                m = cv2.BFMatcher(cv2.NORM_HAMMING, crossCheck=True).match(d1, d2)
                if len(m) > 20:
                    a = np.float32([k1[x.queryIdx].pt for x in m]); b = np.float32([k2[x.trainIdx].pt for x in m])
                    A, inl = cv2.estimateAffinePartial2D(a, b, method=cv2.RANSAC, ransacReprojThreshold=2.0)
            if A is not None:
                M = np.vstack([A, [0, 0, 1]]) @ M
        prev = g
        T = S @ M @ Si
        bg = cv2.warpAffine(pm, T[:2], (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
        # light follows the clip: match the clip's edge strips to the plate under them
        clip = fr.astype(np.float32)
        under = bg[:, X0:X0 + CW]
        e = np.concatenate([clip[:, :FE], clip[:, -FE:]], 1).reshape(-1, 3).mean(0)
        u = np.concatenate([under[:, :FE], under[:, -FE:]], 1).reshape(-1, 3).mean(0)
        gain = np.clip(e / np.maximum(u, 1), 0.7, 1.4)
        bg *= gain
        bg[:, X0:X0 + CW] = clip * MASK + bg[:, X0:X0 + CW] * (1 - MASK)
        enc.stdin.write(np.clip(bg, 0, 255).astype(np.uint8).tobytes()); n += 1
        scales.append(float(np.sqrt(abs(np.linalg.det(M[:2, :2])))))
    enc.stdin.close(); enc.wait()
    print(key, n, 'frames, end scale %.2f' % scales[-1], 'shift', np.round(M[:2, 2], 1))

for k in sys.argv[1:]: run(k)
