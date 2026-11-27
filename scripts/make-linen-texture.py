"""Linen 'oat milk' wallpaper texture for the light (cream) areas. Made in code, no AI, no credits.
Reference (look only, nothing copied): the founder's "oat milk" swatch, 27 Nov (fine linen threads both ways + a soft embossed grain).
Seamless tile: noise is shaped in the frequency domain, so the tile wraps without seams.
Usage: python3 scripts/make-linen-texture.py [strength=4.5] [out=public/img/texture-linen-cream.jpg]"""
import sys, numpy as np
from PIL import Image
N = 512
rng = np.random.default_rng(27)
fy = np.fft.fftfreq(N)[:, None]; fx = np.fft.fftfreq(N)[None, :]

def shaped(sx, sy, seed):
    w = np.random.default_rng(seed).standard_normal((N, N))
    g = np.exp(-((fx / sx) ** 2 + (fy / sy) ** 2))
    out = np.real(np.fft.ifft2(np.fft.fft2(w) * g))
    return out / out.std()

threads_h = shaped(0.012, 0.35, 1)   # long along x, thin in y -> horizontal threads
threads_v = shaped(0.35, 0.012, 2)   # vertical threads
grain     = shaped(0.45, 0.45, 3)    # fine fibre grain
emboss    = shaped(0.06, 0.06, 4)    # soft embossed blotches
t = 0.42 * threads_v + 0.30 * threads_h + 0.22 * grain + 0.30 * emboss
t = t / t.std()

strength = float(sys.argv[1]) if len(sys.argv) > 1 else 4.5   # luminance std in 0-255 levels (her swatch: ~6.5)
out = sys.argv[2] if len(sys.argv) > 2 else "public/img/texture-linen-cream.jpg"
cream = np.array([254, 252, 244], float)                      # approved cream #FEFCF4 stays the mean colour
img = cream[None, None, :] + (t * strength)[:, :, None] - strength * 0.15
Image.fromarray(np.clip(img, 0, 255).astype("uint8")).save(out, quality=90)
print(out, "mean", img.reshape(-1, 3).mean(0).round(1), "std", round(float(img.mean(2).std()), 2))
