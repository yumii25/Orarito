# Orarito ad music (free, synthesized in code): soft felt piano + warm pad + hall reverb, D major, 66 BPM.
# Chords follow the film: room · mirror · every age · her smile · boutique · Orarito.
import sys, wave, numpy as np
out = sys.argv[1]; DUR = float(sys.argv[2])
SR = 48000; N = int(SR*DUR); rng = np.random.default_rng(3)
def hz(m): return 440*2**((m-69)/12)
mix = np.zeros(N); pad = np.zeros(N)
BEAT = 60/66
# (start s, chord for pad, arpeggio notes)
sections = [
  (0.0,  [50,57,62,66,69], [74,69,78,76]),   # D add9 · room
  (3.6,  [47,54,59,62,66], [71,66,74,73]),   # Bm9 · mirror
  (7.5,  [43,50,55,59,62], [71,67,74,72]),   # Gmaj7 · every age
  (11.3, [40,47,52,55,59], [71,67,76,74]),   # Em9 · the zoom, building
  (12.6, [45,52,57,61,64], [73,69,76,78]),   # A6 · her smile, lift
  (13.6, [42,50,54,57,62], [74,69,78,81]),   # D/F# · boutique
  (19.55,[38,50,57,62,66,69], []),           # D · Orarito, final chord
]
def piano(at, m, vel, length=4.0):
    i0 = int(at*SR)
    if i0 >= N: return
    n = min(int(length*SR), N-i0); t = np.arange(n)/SR; f = hz(m)
    w = sum((0.55**h)*np.sin(2*np.pi*f*(h+1)*t*(1+0.0003*h*h)) for h in range(6))
    e = (1-np.exp(-t*90))*np.exp(-t*(1.1+0.0025*f/10))
    mix[i0:i0+n] += 0.085*vel*w*e
for k,(st, chord, arp) in enumerate(sections):
    en = sections[k+1][0] if k+1 < len(sections) else DUR
    # pad: slow swell
    i0 = int(st*SR); n = int((min(en+1.2, DUR)-st)*SR); n = min(n, N-i0); t = np.arange(n)/SR
    e = np.minimum(1, t/1.4) * np.minimum(1, np.maximum(0, (n/SR - t)/1.2))
    for j,m in enumerate(chord):
        f = hz(m)
        pad[i0:i0+n] += 0.03*e*(np.sin(2*np.pi*f*t) + 0.3*np.sin(2*np.pi*f*1.0015*t) + 0.12*np.sin(2*np.pi*2*f*t))*(1+0.06*np.sin(2*np.pi*0.17*t+j))
    # piano: one note per beat, soft, a little humanised
    if arp:
        b = 0; tt = st + 0.15
        while tt < en - 0.2:
            vel = 0.75 if b % 4 == 0 else 0.5
            piano(tt + rng.uniform(-0.015, 0.015), arp[b % len(arp)], vel)
            if b % 4 == 0: piano(tt, chord[0]+12, 0.35, 5)   # soft bass note on the bar
            b += 1; tt += BEAT
    else:
        for j,m in enumerate([62,66,69,74,78]):           # rolled final chord on the logo
            piano(st + 0.12 + j*0.07, m, 0.7, 7)
        piano(st + 0.1, 38, 0.5, 7)
dry = mix + pad
# hall reverb: convolution with a 2.8 s decaying noise tail (lowpassed), mixed 30%
L = int(2.8*SR); tr = np.arange(L)/SR
ir = rng.standard_normal(L)*np.exp(-tr*2.4)
ir = np.convolve(ir, np.ones(24)/24, mode="same"); ir /= np.sqrt(np.sum(ir**2))
M = 1 << int(np.ceil(np.log2(N+L)))
wet = np.fft.irfft(np.fft.rfft(dry, M)*np.fft.rfft(ir, M), M)[:N]
sig = 0.72*dry + 0.30*wet*np.std(dry)/max(np.std(wet), 1e-9)
fade = np.ones(N); fi = int(0.4*SR); fo = int(2.2*SR)
fade[:fi] = np.linspace(0,1,fi); fade[-fo:] = np.linspace(1,0,fo)**1.5
sig *= fade
sig *= (10**(-17/20))/np.sqrt(np.mean(sig**2))
sig = np.tanh(sig*1.05)/np.tanh(1.05)
st = np.stack([sig, np.roll(sig, int(0.011*SR))*0.97], 1)
pcm = (np.clip(st, -0.97, 0.97)*32767).astype(np.int16)
with wave.open(out, "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
print("ok rms dBFS", round(20*np.log10(np.sqrt(np.mean((pcm/32767.)**2))),1), "peak", round(np.abs(pcm).max()/32767,2))
