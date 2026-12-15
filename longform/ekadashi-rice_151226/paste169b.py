# paste169b.py <name> <prefix>: like paste169 but first aligns the widened image to the original centre (ORB similarity)
import sys, glob, numpy as np, cv2
n, pre = sys.argv[1], sys.argv[2]
fp = glob.glob(f'/mnt/user-data/uploads/Claude/{pre}_{n}.*')[0]
g = cv2.resize(cv2.imread(fp), (1920, 1080), interpolation=cv2.INTER_LANCZOS4)
c = cv2.imread(f'op/in/{n}.jpg')
a = c.astype(int); grey = (np.abs(a - 128).max(2) < 3).all(0); xs = np.where(~grey)[0]; x0, x1 = xs[0], xs[-1] + 1
orb = cv2.ORB_create(3000); m0 = np.zeros((1080, 1920), np.uint8); m0[:, x0:x1] = 255
k1, d1 = orb.detectAndCompute(cv2.cvtColor(g, cv2.COLOR_BGR2GRAY), m0); k2, d2 = orb.detectAndCompute(cv2.cvtColor(c, cv2.COLOR_BGR2GRAY), m0)
mt = sorted(cv2.BFMatcher(cv2.NORM_HAMMING, crossCheck=True).match(d1, d2), key=lambda x: x.distance)[:400]
A, inl = cv2.estimateAffinePartial2D(np.float32([k1[x.queryIdx].pt for x in mt]), np.float32([k2[x.trainIdx].pt for x in mt]), method=cv2.RANSAC, ransacReprojThreshold=3)
s = np.sqrt(abs(np.linalg.det(A[:, :2])))
print(n, 'align scale %.3f shift %.1f %.1f inliers %d' % (s, A[0, 2], A[1, 2], int(inl.sum())))
if inl.sum() > 30 and 0.8 < s < 1.25: g = cv2.warpAffine(g, A, (1920, 1080), borderMode=cv2.BORDER_REFLECT)
m = np.zeros((1080, 1920), np.float32); m[:, x0 + 30:x1 - 30] = 1; m = cv2.GaussianBlur(m, (0, 0), 14)[..., None]
out = (c * m + g * (1 - m)).astype(np.uint8); cv2.imwrite(f'op/c_{n}.jpg', out, [cv2.IMWRITE_JPEG_QUALITY, 93])
