"""One soundtrack for the whole opening, 53.8 s:
0-3.6 card0 (low drone fades in) | 3.6-19.6 the dream (rain, drone, heartbeat that accelerates,
whispers, the lunge boom at 16.6, white smash at 19.2) | 19.6-27.2 the wake (silence, slowing heart,
rain outside, breath) | 27.2-47.6 the cards (dark pad, wind) | 47.6-53.8 the title (kultrun, warm pad)."""
import numpy as np,wave
SR=44100;W0=19.6;C0=W0+9.6;T0=C0+30.0;D=T0+7.4;n=int(SR*D);t=np.arange(n)/SR
rng=np.random.default_rng(3)
def lpf(x,a):
    import scipy.signal as sg
    b=[a];A=[1,-(1-a)]
    return sg.lfilter(b,A,x)
def seg(a,b):return (t>=a)&(t<b)
def env(pts):
    xs=[p[0] for p in pts];ys=[p[1] for p in pts]
    return np.interp(t,xs,ys)
x=np.zeros(n)
# the drone: a low minor dyad that breathes
dr=(np.sin(2*np.pi*55*t)+.5*np.sin(2*np.pi*82.4*t+.3)+.3*np.sin(2*np.pi*110.6*t))*(1+.25*np.sin(2*np.pi*.4*t))
x+=dr*env([(0,0),(1.2,.05),(3.6,.09),(6,.12),(14,.16),(16.6,.2),(19.2,.22),(19.6,0),(C0,0),(C0+1.3,.07),(T0-1.1,.08),(T0,.05),(T0+1.4,.07),(D-1.2,0),(D,0)])
# rain: filtered noise, in the dream and faint outside the window after the wake
rain=lpf(rng.standard_normal(n),.22)
x+=rain*env([(0,0),(3.6,0),(4.6,.10),(18.8,.10),(19.6,.02),(C0-.8,.03),(C0,0),(D,0)])
# the heartbeat: a dull double thump whose pace rises through the dream, then slows after the wake
hb=np.zeros(n)
def thump(at,amp):
    i0=int(at*SR);L=int(.11*SR)
    if i0+L>=n:return
    tt=np.arange(L)/SR
    hb[i0:i0+L]+=np.sin(2*np.pi*(58-90*tt)*tt)*np.exp(-tt*26)*amp
beat=3.6;amp=.2
while beat<19.2:
    p=min(1,max(0,(beat-8)/8))
    thump(beat,amp*(.5+.9*p));thump(beat+.24-0.06*p,amp*(.35+.7*p))
    beat+=1.05-0.62*p
beat=19.9;k=0
while beat<W0+7.8:
    thump(beat,.5*np.exp(-k*.28));thump(beat+.26,.35*np.exp(-k*.28));beat+=.78+.09*k;k+=1
x+=hb
# whispers: band-passed noise gusts through the dream
wh=lpf(rng.standard_normal(n),.5)-lpf(rng.standard_normal(n),.12)
gust=np.zeros(n)
for at in [5.0,6.8,8.4,9.9,11.2,12.3,13.1,14.0,14.8,15.6,16.2]:
    i0=int(at*SR);L=int(.7*SR)
    if i0+L<n:gust[i0:i0+L]+=np.hanning(L)*(.25+.5*max(0,(at-9)/8))
x+=wh*gust*.16
# the sweep up to the lunge, the lunge boom, and the smash into white
sw=seg(14.6,16.6);f=np.interp(t,[14.6,16.6],[90,1050]);ph=np.cumsum(2*np.pi*f/SR)
x[sw]+=(np.sin(ph[sw])*.07+lpf(rng.standard_normal(n),.08)[sw]*.3)*np.interp(t[sw],[14.6,16.2,16.6],[0,.9,1])*.5
for at,ampb in [(16.6,.7),(19.15,.9)]:
    k2=t>=at;tt=t[k2]-at;bo=np.zeros(n)
    bo[k2]=(np.sin(2*np.pi*(46-18*tt)*tt)*np.exp(-tt*2.2)*.8+lpf(rng.standard_normal(k2.sum()),.05)*np.exp(-tt*3)*.7)
    x+=bo*ampb
# the gasp at the wake: a sharp intake of breath
g0=int(19.6*SR);L=int(.5*SR)
if False:   # Dec 15: the gasp and the breathing are Brandon's recordings now (aud_fb.py)
    tt=np.arange(L)/SR
    x[g0:g0+L]+=(lpf(rng.standard_normal(L),.6)-lpf(rng.standard_normal(L),.2))*np.interp(tt,[0,.12,.3,.5],[0,.5,.2,0])*.5
# breath after the wake: slow filtered swells
br=np.zeros(n)
for at in np.arange(20.4,W0+7.6,1.5):
    i0=int(at*SR);L=int(1.0*SR)
    if i0+L<n:br[i0:i0+L]+=np.hanning(L)*.3
pass   # breathing: recorded (aud_fb.py)
# the cards: a cold wind
wind=lpf(rng.standard_normal(n),.06)*(1+.4*np.sin(2*np.pi*.17*t))
x+=wind*env([(C0,0),(C0+1.8,.16),(T0-1.1,.16),(T0+.9,.05),(D,0)])
# the title: two deep kultrun strokes and a warm fifth
for at in (T0+.3,T0+1.3):
    k2=t>=at;tt=t[k2]-at;dr2=np.zeros(n)
    dr2[k2]=np.sin(2*np.pi*(64-10*tt)*tt)*np.exp(-tt*5.5)*.55
    x+=dr2
pad=(np.sin(2*np.pi*110*t)+.6*np.sin(2*np.pi*165*t)+.3*np.sin(2*np.pi*220*t))
x+=pad*env([(T0+.6,0),(T0+1.9,.05),(D-1.8,.05),(D-.4,0),(D,0)])
x*=env([(0,1),(D-1,1),(D,0)])
x=np.tanh(x*1.4)*.82
x=x/np.max(np.abs(x))*.85
R=np.concatenate([[0]*36,x[:-36]])
st=(np.stack([x,R],1)*32767).astype(np.int16)
w=wave.open('op_audio.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes(st.tobytes());w.close();print('wav ok',D)
