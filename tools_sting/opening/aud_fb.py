"""Splice 9.4 s of flashback sound into op_audio.wav at 3.6 s -> op_audio2.wav.
Under the flashes: a slow heavy heartbeat, a low battle rumble, a whoosh on each white flicker, a deep hit on each new form."""
import numpy as np,wave
SR=44100
w=wave.open('op_audio.wav');n=w.getnframes();x=np.frombuffer(w.readframes(n),np.int16).reshape(-1,2).astype(np.float32)/32767;w.close()
D=9.4;m=int(D*SR);t=np.arange(m)/SR;rng=np.random.default_rng(12)
import scipy.signal as sg
lp=lambda v,a:sg.lfilter([a],[1,-(1-a)],v)
y=np.zeros(m)
y+=(np.sin(2*np.pi*49*t)+.5*np.sin(2*np.pi*73.4*t))*.09*np.interp(t,[0,.8,8.6,D],[0,1,1,.3])        # drone
y+=lp(rng.standard_normal(m),.03)*.5*np.interp(t,[0,1,8.8,D],[0,1,1,0])                              # rumble
def add(at,sig):
    i0=int(at*SR);L=min(len(sig),m-i0)
    if L>0:y[i0:i0+L]+=sig[:L]
for k in range(13):                                                                                    # heartbeat
    at=.35+k*.72;L=int(.12*SR);tt=np.arange(L)/SR;th=np.sin(2*np.pi*(56-80*tt)*tt)*np.exp(-tt*24)
    add(at,th*.5);add(at+.22,th*.35)
for c in range(1,6):                                                                                   # whoosh into each flicker, hit on the new form
    at=.3+c*1.5;L=int(.5*SR);tt=np.arange(L)/SR
    ws=(lp(rng.standard_normal(L),.5)-lp(rng.standard_normal(L),.1))*np.interp(tt,[0,.35,.5],[0,1,0])*.45
    add(at-.4,ws)
    L2=int(1.2*SR);tt=np.arange(L2)/SR;hit=np.sin(2*np.pi*(52-22*tt)*tt)*np.exp(-tt*3.2)*.6+lp(rng.standard_normal(L2),.06)*np.exp(-tt*4)*.5
    add(at,hit)
y=np.tanh(y*1.3)*.8;y=y/np.max(np.abs(y))*.8
y*=np.interp(t,[0,.15,D-.15,D],[0,1,1,0])
i3=int(3.6*SR);f=int(.15*SR)
a=x[:i3].copy();a[-f:]*=np.linspace(1,0,f)[:,None]
b=x[i3:].copy();b[:f]*=np.linspace(0,1,f)[:,None]
Y=np.stack([y,np.concatenate([[0]*36,y[:-36]])],1)
out=np.concatenate([a,Y,b]);out=np.clip(out,-1,1)
w=wave.open('op_audio2.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((out*32767).astype(np.int16).tobytes());w.close();print('ok',len(out)/SR)
