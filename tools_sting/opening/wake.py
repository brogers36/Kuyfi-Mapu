"""The sudden wake: white smash -> a dark ruka at night, the player bolts upright in bed, breathing;
rain on the window; fade to black. 7.6 s. Pixel scene at 320x180, shown 4x.
Usage: python3 wake.py out.mp4 | python3 wake.py - 30 90 180"""
import numpy as np, math, random, subprocess, sys
from PIL import Image, ImageDraw, ImageFilter, ImageFont
W,H,FPS=1280,720,30
DUR=7.6;N=int(DUR*FPS)
SW,SH=320,180
rng=random.Random(5)
FONT='/usr/share/fonts/truetype/google-fonts/ofl/gelasio/Gelasio[wght].ttf'
def F(sz,wt='Regular'):
    f=ImageFont.truetype(FONT,sz)
    try:f.set_variation_by_name(wt)
    except Exception:pass
    return f
def ease(x):x=max(0.,min(1.,x));return x*x*(3-2*x)
def scene(t):
    im=Image.new('RGB',(SW,SH));d=ImageDraw.Draw(im)
    # walls of planks, almost black, barely warmed by the embers
    for y in range(SH):
        k=10+int(8*(y/SH));d.line([(0,y),(SW,y)],fill=(k+4,k,k+2))
    for x in range(0,SW,22):d.line([(x,0),(x,SH)],fill=(8,6,8))
    for y in (46,47):d.line([(0,y),(SW,y)],fill=(16,12,12))
    # roof beams
    for x in range(-40,SW,52):d.line([(x,0),(x+30,14)],fill=(6,4,6),width=3)
    # floor
    d.rectangle([0,126,SW,SH],fill=(13,9,8))
    for x in range(0,SW,26):d.line([(x,126),(x,SH)],fill=(9,6,6))
    d.line([(0,126),(SW,126)],fill=(20,14,12))
    # the window, night blue, rain outside, a cold moon-glow
    wx,wy,ww,wh=218,36,58,44
    d.rectangle([wx-3,wy-3,wx+ww+3,wy+wh+3],fill=(24,18,14))
    d.rectangle([wx,wy,wx+ww,wy+wh],fill=(16,20,42))
    for i in range(26):
        rx=(i*37+int(t*60)*(2+i%3))% (ww*3)//3+wx;ry=(i*53+int(t*140))%wh+wy
        d.line([(rx,ry),(rx-1,ry+4)],fill=(90,110,170))
    g=((math.sin(t*.7)+1)/2)
    d.rectangle([wx,wy,wx+ww,wy+10],fill=(26,32,62))
    d.line([(wx+ww//2,wy),(wx+ww//2,wy+wh)],fill=(24,18,14),width=2)
    d.line([(wx,wy+wh//2),(wx+ww,wy+wh//2)],fill=(24,18,14),width=2)
    # moonlight falling onto the floor from the window
    d.polygon([(wx+4,wy+wh),(wx+ww-4,wy+wh),(wx+ww+26,170),(wx-26,170)],fill=(19,21,34))
    # the fogón: embers at the left, a dying flicker
    fx_,fy_=56,120
    fl=.5+.5*math.sin(t*5+1.3)
    d.ellipse([fx_-16,fy_-5,fx_+16,fy_+6],fill=(22,12,8))
    for k in range(6):
        ex=fx_-9+k*3+(k%2);ec=(120+int(70*fl)-k*9,40+int(16*fl),12)
        d.point((ex,fy_-1),fill=ec);d.point((ex+1,fy_),fill=(ec[0]//2,ec[1]//2,8))
    # a soft warm halo over the embers
    # the bed, low, with a woven blanket
    bx,by,bw_,bh_=120,96,92,34
    d.rectangle([bx-4,by+10,bx+bw_+4,by+bh_+6],fill=(30,20,14))      # frame
    d.rectangle([bx,by+8,bx+bw_,by+bh_],fill=(44,22,22))             # blanket
    for x in range(bx,bx+bw_,8):d.line([(x,by+8),(x,by+bh_)],fill=(56,28,24))
    d.line([(bx,by+16),(bx+bw_,by+16)],fill=(62,32,26))
    d.rectangle([bx+bw_-20,by+6,bx+bw_-2,by+14],fill=(58,50,42))     # pillow
    return im,(bx,by)
def figure(d,t,bx,by):
    """the sleeper: lying until .45 s, then bolt upright, then sitting, shoulders breathing"""
    up=ease((t-.45)/.22)
    DK=(5,3,7)
    if up<=0:
        d.ellipse([bx+bw2-16,by+4,bx+bw2-4,by+13],fill=DK)           # head on the pillow
        d.rectangle([bx+10,by+9,bx+bw2-12,by+16],fill=DK)
        return
    br=max(0.,math.sin(t*(5-2.2*min(1,(t-1)/5))))                   # breath, fast then slower
    sh=int(br*2) if t>1 else 0
    hx,hy=bx+58,by-14+int((1-up)*22)
    if hy+12-sh<by+16:d.rectangle([bx+40,hy+10-sh,bx+76,by+18],fill=DK)   # torso, bolt upright
    d.ellipse([hx-7,hy-sh,hx+7,hy+13-sh],fill=DK)                   # head
    if hy+12-sh<by+12:d.rectangle([bx+38,hy+12-sh,bx+44,by+14],fill=DK)   # arms braced
    if hy+12-sh<by+12:d.rectangle([bx+73,hy+12-sh,bx+79,by+14],fill=DK)
    # the blanket thrown over the legs
    d.rectangle([bx+8,by+14,bx+48,by+30],fill=(44,22,22))
bw2=92
def cap(img,t,a,b,es,en_):
    if not(a<t<b):return
    k=min(1,(t-a)/.4,(b-t)/.4);d=ImageDraw.Draw(img,'RGBA')
    f=F(27,'Bold');d.text((W/2+2,H-72+2),es,font=f,fill=(0,0,0,int(230*k)),anchor='mm');d.text((W/2,H-72),es,font=f,fill=(243,234,210,int(255*k)),anchor='mm')
    f=F(17);d.text((W/2+1,H-44+1),en_,font=f,fill=(0,0,0,int(200*k)),anchor='mm');d.text((W/2,H-44),en_,font=f,fill=(188,182,170,int(230*k)),anchor='mm')
def frame(i):
    t=i/FPS
    im,(bx,by)=scene(t)
    d=ImageDraw.Draw(im)
    figure(d,t,bx,by)
    img=im.resize((W,H),Image.NEAREST).convert('RGBA')
    cap(img,t,2.2,6.2,'Despiertas. Otra vez.','You wake. Again.')
    a=np.asarray(img.convert('RGB'),float)
    wf=1-ease(t/.3)                                                  # the white of the smash dies away
    if wf>0:a=a*(1-wf)+255*wf
    fout=1-ease((t-6.3)/1.2)
    a=a*fout
    return np.clip(a,0,255).astype(np.uint8)
if __name__=='__main__':
    if len(sys.argv)>2:
        for f in sys.argv[2:]:Image.fromarray(frame(int(f))).save('/tmp/wk_%s.png'%f)
        sys.exit()
    out=sys.argv[1]
    enc=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','%dx%d'%(W,H),'-r',str(FPS),'-i','-','-c:v','libx264','-preset','veryfast','-crf','21','-pix_fmt','yuv420p',out],stdin=subprocess.PIPE)
    for i in range(N):enc.stdin.write(frame(i).tobytes())
    enc.stdin.close();enc.wait();print('ok',N)
