# paste169.py <name> : widened Flow output + original centre pasted back at full res -> op/<name>.jpg (1920x1080)
import sys
from PIL import Image, ImageFilter
n = sys.argv[1]
import glob
fp = glob.glob(f'/mnt/user-data/uploads/Claude/ekl169_{n}.*')[0]
g = Image.open(fp).convert('RGB').resize((1920, 1080), Image.LANCZOS)
c = Image.open(f'op/in/{n}.jpg').convert('RGB')
# centre = non-grey columns of the input canvas
import numpy as np
a = np.asarray(c).astype(int); grey = (np.abs(a - 128).max(2) < 3).all(0)
xs = np.where(~grey)[0]; x0, x1 = xs[0], xs[-1] + 1
m = Image.new('L', (1920, 1080), 0); m.paste(255, (x0 + 30, 0, x1 - 30, 1080)); m = m.filter(ImageFilter.GaussianBlur(14))
import cv2
ga = cv2.cvtColor(np.asarray(g), cv2.COLOR_RGB2BGR); mk = np.zeros(ga.shape[:2], np.uint8); mk[850:950, 1690:1790] = 255
ga = cv2.inpaint(ga, mk, 9, cv2.INPAINT_TELEA) if fp.endswith('.webp') else ga; g = Image.fromarray(cv2.cvtColor(ga, cv2.COLOR_BGR2RGB))
g.paste(c, (0, 0), m); g.save(f'op/{n}.jpg', quality=93); print(n, x0, x1)
