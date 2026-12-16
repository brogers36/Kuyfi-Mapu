"""Splice the flashbacks' sound (14.7 s) into op_audio.wav at 3.6 s -> op_audio2.wav.
Pictures: .3 + k*2.5, 1.5 s each (k = 0..5); black gaps of 1.0 s between them.
Under the pictures: a low rumble, a heavy heartbeat, a deep hit as each form appears.
In the black gaps: exhausted, ragged breathing and a grunt of pain (synthesised: a breathy voice through vowel formants,
pitched in the middle so it does not say boy or girl)."""
import numpy as np,wave,scipy.signal as sg
SR=44100
w=wave.open('op_audio.wav');n=w.getnframes();x=np.frombuffer(w.readframes(n),np.int16).reshape(-1,2).astype(np.float32)/32767;w.close()
T0,SEG=.3,1.5;GAPS=[1.0,1.0,1.0,1.0,3.2];ST=[T0+k*SEG+sum(GAPS[:k]) for k in range(6)];D=round(ST[5]+SEG+.4,2);m=int(D*SR);t=np.arange(m)/SR;rng=np.random.default_rng(12)
lp=lambda v,a:sg.lfilter([a],[1,-(1-a)],v)
def bp(v,f0,q):b,a=sg.iirpeak(f0/(SR/2),q);return sg.lfilter(b,a,v)
y=np.zeros(m)
def add(at,sig,g=1.):
    i0=int(at*SR);L=min(len(sig),m-i0)
    if L>0 and i0>=0:y[i0:i0+L]+=sig[:L]*g
starts=ST;gaps=[s+SEG for s in starts[:5]]
# under the pictures: drone + rumble that duck in the gaps
duck=np.ones(m)
for g,G_ in zip(gaps,GAPS):duck*=1-.8*np.clip(np.minimum((t-g)/.15,(g+G_-t)/.15),0,1)
y+=(np.sin(2*np.pi*49*t)+.5*np.sin(2*np.pi*73.4*t))*.09*duck*np.interp(t,[0,.8,D-.6,D],[0,1,1,.3])
y+=lp(rng.standard_normal(m),.03)*.5*duck*np.interp(t,[0,1,D-.4,D],[0,1,1,0])
for k,s in enumerate(starts):                                   # heartbeat under each picture, the hit of each new form
    for b2 in (s+.15,s+.85):
        L=int(.12*SR);tt=np.arange(L)/SR;th=np.sin(2*np.pi*(56-80*tt)*tt)*np.exp(-tt*24);add(b2,th,.5);add(b2+.22,th,.35)
    if k>0:
        L2=int(1.2*SR);tt=np.arange(L2)/SR
        add(s,np.sin(2*np.pi*(52-22*tt)*tt)*np.exp(-tt*3.2)*.6+lp(rng.standard_normal(L2),.06)*np.exp(-tt*4)*.5)
# the voice in the dark
def breath(dur,inhale,amp):
    L=int(dur*SR);tt=np.arange(L)/SR;nz=rng.standard_normal(L)
    v=bp(nz,2600 if inhale else 1300,1.2)+.5*bp(nz,900 if inhale else 600,1.5)
    env=np.interp(tt,[0,dur*(.3 if inhale else .15),dur*.7,dur],[0,1,.8,0])*(1+.25*np.sin(2*np.pi*13*tt))   # ragged
    return v*env*amp
def grunt(dur,f0,vowel,amp):
    L=int(dur*SR);tt=np.arange(L)/SR
    f=f0*np.interp(tt,[0,dur],[1.08,.82])*(1+.02*rng.standard_normal(L).cumsum()/np.sqrt(np.arange(1,L+1)))
    ph=np.cumsum(f/SR);src=2*(ph%1)-1                                             # glottal-ish saw
    src=src*.7+rng.standard_normal(L)*.55                                           # breathy, strained
    F={'uh':(560,1150,2450),'ng':(320,1700,2600),'ah':(720,1240,2550)}[vowel]
    v=bp(src,F[0],4)+.6*bp(src,F[1],6)+.3*bp(src,F[2],8)
    env=np.interp(tt,[0,.03,dur*.45,dur],[0,1,.8,0])
    return np.tanh(v*env*3)*amp
# Dec 15: Brandon's own recordings (voice/*.wav, from his .m4a): a grunt, then ragged breath, in each black gap
def clip(name,a,b,peak=.55,fade=.04):
    w=wave.open('voice/%s.wav'%name);v=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32767;w.close()
    v=v[int(a*SR):int(b*SR)].copy();v=sg.lfilter(*sg.butter(2,80/(SR/2),'high'),v)
    f=int(fade*SR);v[:f]*=np.linspace(0,1,f);v[-f:]*=np.linspace(1,0,f)
    return v/(np.abs(v).max()+1e-9)*peak
GR=[('Grunt_2',.7,1.5),('Grunt_1',2.65,3.25),('Grunt_1',1.8,2.15),('Grunt_1',3.75,4.1),('Grunt_1',4.65,5.2)]
BR=[('Breath_1',1.55,2.2),('Breath_1',2.25,2.65),('Breath_1',2.85,3.25),('Breath_1',3.65,4.05),('Breath_1',4.2,4.6)]
for k,g in enumerate(gaps):
    gc=clip(*GR[k],peak=.6);add(g+.02,gc)
    add(g+.02+len(gc)/SR-.05,clip(*BR[k],peak=.38))
# in the long dark before the ngen rise: «Müley tañi wewafiel...» (the words, 1.5-4.4 s of the recording; film2.py Flash.VOX)
add(gaps[4]+.75,clip('Wewafiel',1.45,4.4,.62,fade=.06))
add(gaps[4]+.75+2.95,clip('Breath_1',2.85,3.25,.3))
y=np.tanh(y*1.3)*.8;y=y/np.max(np.abs(y))*.82
y*=np.interp(t,[0,.15,D-.15,D],[0,1,1,0])
# the wake (19.6 s in op_audio.wav): the gasp on the jolt, then «Wewafiel...» with its breathing (film2.py Wake: words on screen 2.6-4.8)
def mixin(at,v):
    i0=int(at*SR);L=min(len(v),len(x)-i0);x[i0:i0+L]+=v[:L,None]
mixin(19.6+.40,clip('Breath_1',.4,1.35,.5))
mixin(19.6+1.45,clip('Breath_1',1.55,2.65,.34));mixin(19.6+2.7,clip('Breath_1',3.6,4.65,.28))   # panting on waking
i3=int(3.6*SR);f=int(.15*SR)
a=x[:i3].copy();a[-f:]*=np.linspace(1,0,f)[:,None]
b=x[i3:].copy();b[:f]*=np.linspace(0,1,f)[:,None]
Y=np.stack([y,np.concatenate([[0]*36,y[:-36]])],1)
out=np.clip(np.concatenate([a,Y,b]),-1,1)
w=wave.open('op_audio2.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((out*32767).astype(np.int16).tobytes());w.close();print('ok',D,len(out)/SR)
