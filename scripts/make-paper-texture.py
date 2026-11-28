"""Cream paper texture B (her choice 27 Nov) from HER reference image. Seamless WITHOUT mirroring:
periodic component of the image (Moisan 'periodic + smooth' decomposition), so no kaleidoscope pattern.
Mean colour re-toned to cream #FEFCF4, grain std softened to 5 levels.
Usage: python3 scripts/make-paper-texture.py <her_image.jpg> [out=public/img/texture-paper-cream.jpg]"""
import sys, numpy as np
from PIL import Image
src = sys.argv[1]; out = sys.argv[2] if len(sys.argv) > 2 else "public/img/texture-paper-cream.jpg"
a = np.asarray(Image.open(src).convert("RGB")).astype(float)
a = a[16:-16, 16:-16]  # her image has a thin white border on its edges: drop it
h, w, _ = a.shape; n = min(h, w)
u = a[(h - n) // 2:(h - n) // 2 + n, (w - n) // 2:(w - n) // 2 + n]
def periodic(c):
    v = np.zeros_like(c)
    v[0, :] += c[-1, :] - c[0, :]; v[-1, :] += c[0, :] - c[-1, :]
    v[:, 0] += c[:, -1] - c[:, 0]; v[:, -1] += c[:, 0] - c[:, -1]
    q = np.arange(n)
    den = 2 * np.cos(2 * np.pi * q[:, None] / n) + 2 * np.cos(2 * np.pi * q[None, :] / n) - 4
    den[0, 0] = 1
    sm = np.fft.fft2(v) / den; sm[0, 0] = 0
    return c - np.real(np.fft.ifft2(sm))
p = np.stack([periodic(u[:, :, i]) for i in range(3)], 2)
d = p - p.reshape(-1, 3).mean(0)
d = d * (5.0 / d.mean(2).std())
img = np.clip(np.array([254, 252, 244], float) + d, 0, 255)
Image.fromarray(img.astype("uint8")).save(out, quality=88)
print(out, img.shape, "std", round(float(img.mean(2).std()), 2))
