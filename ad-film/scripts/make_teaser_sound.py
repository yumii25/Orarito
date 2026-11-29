# Orarito teaser v4 sound, synthesized in code (free, no samples, no credits).
# Warm D-major ambient pad + soft felt-piano notes on the cuts + quiet air/room tone + one glass "ting" in the boutique.
import json, sys, wave, numpy as np
cues = json.load(open(sys.argv[1])); out = sys.argv[2]
SR = 48000; FPS = cues["fps"]; DUR = cues["total"] / FPS
N = int(SR * DUR); t = np.arange(N) / SR
seg = {s[0]: s[1] / FPS for s in cues["segs"]}
rng = np.random.default_rng(7)
def hz(m): return 440 * 2 ** ((m - 69) / 12)
def env(a, d, s_len, r, n):
    e = np.zeros(n); A = int(a*SR); D = int(d*SR); S = int(s_len*SR); R = int(r*SR)
    seg_ = np.concatenate([np.linspace(0,1,A,endpoint=False), np.linspace(1,.7,D,endpoint=False), np.full(S,.7), np.linspace(.7,0,R)])
    e[:min(n,len(seg_))] = seg_[:n]; return e
def lowpass(x, fc):
    a = np.exp(-2*np.pi*fc/SR); y = np.empty_like(x); acc = 0.0
    for i in range(len(x)): acc = (1-a)*x[i] + a*acc; y[i] = acc
    return y
mix = np.zeros(N)
# 1) pad: chords change on the story beats
chords = [(0.0, [50,57,62,66,69]),            # D add9 feel (hook, room)
          (seg["mirror"], [47,54,59,62,66]),  # Bm7 (mirror)
          (seg["women"], [43,50,55,59,64]),   # Gmaj7(add9) (every age)
          (seg["booth"], [45,52,57,61,64]),   # A (boutique, lift)
          (seg["card"], [50,57,62,66,69,74])] # back home to D (end card)
for k,(st,notes) in enumerate(chords):
    en = chords[k+1][0] + 1.5 if k+1 < len(chords) else DUR
    i0 = int(st*SR); n = int((en-st)*SR); n = min(n, N-i0)
    tt = np.arange(n)/SR
    e = env(1.6, 1.0, max(0,(n/SR)-4.2), 1.6, n)
    for j,m in enumerate(notes):
        f = hz(m); det = 1 + (j%2)*0.0015
        w = np.sin(2*np.pi*f*tt) + 0.25*np.sin(2*np.pi*2*f*det*tt) + 0.08*np.sin(2*np.pi*3*f*tt)
        mix[i0:i0+n] += 0.045 * w * e * (1 + 0.08*np.sin(2*np.pi*0.2*tt + j))
# 2) felt-piano notes on the cuts (soft hammer, quick decay)
def pluck(at, m, vel=1.0, length=3.5):
    i0 = int(at*SR); n = min(int(length*SR), N-i0)
    if n <= 0: return
    tt = np.arange(n)/SR; f = hz(m)
    w = sum((0.6**h)*np.sin(2*np.pi*f*(h+1)*tt*(1+0.0004*h)) for h in range(5))
    e = (1-np.exp(-tt*120)) * np.exp(-tt*1.6)
    mix[i0:i0+n] += 0.11*vel*w*e
pluck(0.3, 74, 0.7)                                          # opening
pluck(seg["room"]+0.05, 69, 0.6)
pluck(seg["mirror"]+1.2, 71, 0.55); pluck(seg["mirror"]+2.0, 74, 0.45)
pluck(seg["tray"]+0.02, 78, 0.7)                             # insert: tray
pluck(seg["women"]+0.02, 67, 0.6); pluck(seg["women"]+4.2, 71, 0.45); pluck(seg["women"]+6.9, 74, 0.6); pluck(seg["women"]+7.1, 78, 0.45)  # her smile + the line
pluck(seg["booth"]+2.1, 76, 0.55)
pluck(seg["pouch"]+0.02, 81, 0.65); pluck(seg["pouch"]+0.35, 78, 0.5)  # ORARITO pouch
pluck(seg["card"]+0.9, 74, 0.7, 6); pluck(seg["card"]+1.0, 69, 0.5, 6); pluck(seg["card"]+1.1, 62, 0.5, 6)  # resolve on the logo
# 3) air / room tone, swelling softly through each dissolve
noise = lowpass(rng.standard_normal(N), 900)
air = 0.02*np.ones(N)
for k in ("mirror","booth","card"):
    c = seg[k] + 1.0; air += 0.05*np.exp(-((t-c)/0.9)**2)
mix += noise * air * 0.6
# 4) one glass "ting" when the bottle is lifted in the boutique
def ting(at):
    i0 = int(at*SR); n = min(int(2.5*SR), N-i0); tt = np.arange(n)/SR
    w = sum(a*np.sin(2*np.pi*f*tt) for f,a in [(2637,1),(3951,.5),(5274,.25)])
    mix[i0:i0+n] += 0.035*w*np.exp(-tt*3.2)
ting(seg["booth"]+0.9)
# master: gentle fade in/out, normalise to about -18 dBFS RMS, peak limit
fade = np.ones(N); fi = int(0.25*SR); fo = int(1.8*SR)
fade[:fi] = np.linspace(0,1,fi); fade[-fo:] = np.linspace(1,0,fo)
mix *= fade
rms = np.sqrt(np.mean(mix**2)); mix *= (10**(-18/20))/rms
mix = np.tanh(mix*1.1)/np.tanh(1.1)
st = np.stack([mix, np.roll(mix, int(0.012*SR))*0.96], 1)  # slight stereo width
pcm = (np.clip(st, -0.98, 0.98)*32767).astype(np.int16)
with wave.open(out, "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
print("ok", DUR, "s, rms dBFS", round(20*np.log10(np.sqrt(np.mean((pcm/32767.)**2))),1), "peak", round(np.abs(pcm).max()/32767,2))
