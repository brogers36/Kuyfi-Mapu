"""The nightmare: the end of Kewün Newen seen again in a dream, until Ngoymalchefe points at YOU.
Adapted from tools_sting/sting.py (the post-credits scene generator). 1280x720 @30. Length 15.8 s + 0.2 white.
Usage: python3 nm.py out.mp4   |   python3 nm.py - 120 300 420  (test frames -> /tmp/nm_N.png)"""
import numpy as np, math, random, subprocess, sys
from PIL import Image, ImageDraw, ImageFilter, ImageFont
W,H,FPS=1280,720,30
DUR=16.0; N=int(DUR*FPS)
rng=random.Random(7)
FONT='/usr/share/fonts/truetype/google-fonts/ofl/gelasio/Gelasio[wght].ttf'
def ease(x):x=max(0.,min(1.,x));return x*x*(3-2*x)
def F(sz,wt='Regular'):
    f=ImageFont.truetype(FONT,sz)
    try:f.set_variation_by_name(wt)
    except Exception:pass
    return f
# ---------- the city (from sting.py, unchanged) ----------
def city():
    bg=Image.new('RGB',(W,H));d=ImageDraw.Draw(bg)
    for y in range(H):
        t=y/H;c=(int(14+60*t**2),int(6+10*t),int(34+70*t**1.5));d.line([(0,y),(W,y)],fill=c)
    layers=[(0.58,(40,26,70),(150,120,220),46),(0.46,(24,15,48),(90,220,255),34),(0.34,(10,6,22),(255,70,200),26)]
    for li,(top,col,win,wmin) in enumerate(layers):
        x=-20
        while x<W+20:
            w=rng.randint(wmin,wmin*3);h=int(H*(1-top)+rng.randint(-60,140)*(1+li*.4))
            y0=H-h; d.rectangle([x,y0,x+w,H],fill=col);lit=rng.random()<.6
            d.line([(x,y0),(x+w,y0)],fill=tuple(min(255,v+30) for v in col))
            if rng.random()<.3: d.rectangle([x+w//2-2,y0-rng.randint(20,60),x+w//2+2,y0],fill=col)
            for wy in range(y0+8,H-60,9 if li<2 else 7):
                for wx in range(x+4,x+w-4,7 if li<2 else 6):
                    if lit and rng.random()<(.10 if li==0 else .16):
                        k=rng.random();c=tuple(int(v*(.5+.5*k)) for v in win);d.rectangle([wx,wy,wx+2+li,wy+2+li//2],fill=c)
            x+=w+rng.randint(2,14)
        fog=Image.new('RGBA',(W,H));fd=ImageDraw.Draw(fog)
        for yy in range(H):fd.line([(0,yy),(W,yy)],fill=(70,30,90,int(70*max(0,(yy/H-.35))) ))
        bg=bg.convert('RGBA');bg.alpha_composite(fog);bg=bg.convert('RGB');d=ImageDraw.Draw(bg)
    glow=Image.new('RGB',(W,H));g=ImageDraw.Draw(glow)
    for (x,y,w,h,c) in [(90,330,26,120,(255,40,170)),(1150,300,30,140,(40,230,255)),(240,410,90,18,(120,255,140)),(980,380,110,16,(255,180,40)),(60,470,60,14,(40,230,255)),(1190,470,50,14,(255,40,170))]:
        g.rectangle([x,y,x+w,y+h],outline=c,width=3)
        for k in range(3): g.line([(x+5,y+8+k*(h//3)),(x+w-5,y+8+k*(h//3))],fill=c,width=2)
    for (cx,cy,s,c) in [(330,250,18,(255,60,200)),(950,230,16,(60,220,255))]:
        g.polygon([(cx,cy-s),(cx+s,cy),(cx,cy+s),(cx-s,cy)],outline=c,width=3);g.polygon([(cx,cy-s//2),(cx+s//2,cy),(cx,cy+s//2),(cx-s//2,cy)],outline=c)
    bg=Image.fromarray(np.clip(np.asarray(bg,float)+np.asarray(glow.filter(ImageFilter.GaussianBlur(9)),float)*1.6+np.asarray(glow,float),0,255).astype(np.uint8))
    d=ImageDraw.Draw(bg);d.polygon([(420,600),(860,600),(900,720),(380,720)],fill=(8,4,16));d.line([(420,600),(860,600)],fill=(255,60,200),width=2)
    return bg
BG=np.asarray(city(),float)
# ---------- the wraith (from sting.py) ----------
src=Image.open('/home/claude/film/spr/ngoyman4_0.png').convert('RGBA')
S=3;big=src.resize((src.width*S,src.height*S),Image.NEAREST)
bw,bh=big.size
PAD=160
def _mask(side):
    m=Image.new('L',(bw,bh),0);d=ImageDraw.Draw(m)
    if side=='L':d.polygon([(0,int(bh*.34)),(int(bw*.30),int(bh*.34)),(int(bw*.33),int(bh*.42)),(int(bw*.29),int(bh*.82)),(0,int(bh*.82))],fill=255)
    else:d.polygon([(bw,int(bh*.34)),(int(bw*.70),int(bh*.34)),(int(bw*.67),int(bh*.42)),(int(bw*.71),int(bh*.82)),(bw,int(bh*.82))],fill=255)
    return m
ML,MR=_mask('L'),_mask('R')
CORE=big.copy();_a=np.asarray(CORE).copy();_m=(np.asarray(ML)>0)|(np.asarray(MR)>0);_a[_m,3]=0;CORE=Image.fromarray(_a)
def _piece(m):
    p=Image.new('RGBA',(bw,bh));p.paste(big,(0,0),m);c=Image.new('RGBA',(bw+2*PAD,bh+2*PAD));c.paste(p,(PAD,PAD));return c
PL,PR=_piece(ML),_piece(MR)
def arms_img(a):
    ang=a*100;out=Image.new('RGBA',(bw+2*PAD,bh+2*PAD))
    out.alpha_composite(PL.rotate(-ang,resample=Image.NEAREST,center=(PAD+int(bw*.31),PAD+int(bh*.38))))
    out.alpha_composite(PR.rotate(ang,resample=Image.NEAREST,center=(PAD+int(bw*.69),PAD+int(bh*.38))))
    out.alpha_composite(CORE,(PAD,PAD))
    return out,(PAD,PAD)
WORDS=['nagtu','nepe','kimün','nemül','mari mari','chaltu may','küme','mapu','newen','piwke','lof','ngen','kewün','lafken','kütral','ruka','wiño','amulepe']
FNT=F(26,'Medium')
RAIN=[(rng.uniform(0,W),rng.uniform(0,H),rng.uniform(14,26)) for _ in range(260)]
CARS=[(rng.uniform(0,W),rng.uniform(150,330),rng.choice([-1,1])*rng.uniform(5,11),rng.choice([(255,80,200),(80,220,255),(255,200,80)])) for _ in range(6)]
PX,PY=640,170
# ---------- the dream treatment ----------
yy,xx=np.mgrid[0:H,0:W]
V=np.clip((((xx-W/2)/(W*.62))**2+((yy-H/2)/(H*.62))**2),0,1)[...,None]
def dreamify(a,t,amt):
    g=a.mean(2,keepdims=True);a=a*(1-.3*amt)+g*(.3*amt)
    a[...,0]*=1+.05*amt;a[...,2]*=1+.17*amt;a[...,1]*=1-.1*amt
    a=a*(1-.6*amt*V)
    return a
# ---------- the arm that points at you ----------
# the raised right cloak-arm, cut out once: the claw that will lunge at the lens
PR_UP=PR.rotate(100,resample=Image.NEAREST,center=(PAD+int(bw*.69),PAD+int(bh*.38)))
PR_UP=PR_UP.crop(PR_UP.getbbox())
def lunge_img(img,sc,sh):
    """Ngoymalchefe's own claw sweeps out of the dream at the viewer: its cloak-arm, scaled up as it comes."""
    if sc<=0:return
    base=PR_UP.rotate(-150,resample=Image.NEAREST,expand=True)   # tufts turned to point down-left, at the camera
    for ghost,al in [(max(0,sc-.18),70),(max(0,sc-.09),120),(sc,255)]:
        if ghost<=0:continue
        z=.8+4.2*ghost
        w2,h2=int(base.width*z),int(base.height*z)
        im2=base.resize((w2,h2),Image.NEAREST)
        if al<255:
            a2=im2.split()[3].point(lambda p:p*al//255);im2.putalpha(a2)
        # it comes from the figure's right shoulder (screen right) toward the centre of the lens
        cx2=int(820+sh-(180)*ghost);cy2=int(140+330*ghost)
        img.alpha_composite(im2,(cx2-w2//2,cy2-h2//2))
def cap(img,t,a,b,m,es,en_,gold=False):
    if not(a<t<b):return
    k=min(1,(t-a)/.4,(b-t)/.4);ly=Image.new('RGBA',(W,H));d=ImageDraw.Draw(ly)
    y=H-96
    if m:
        f=F(34 if gold else 30,'SemiBold');d.text((W/2+2,y+2),m,font=f,fill=(0,0,0,int(230*k)),anchor='mm');d.text((W/2,y),m,font=f,fill=(255,208,88,int(255*k)) if gold else (245,238,220,int(255*k)),anchor='mm');y+=36
    if es:
        f=F(27,'Bold');d.text((W/2+2,y+2),es,font=f,fill=(0,0,0,int(230*k)),anchor='mm');d.text((W/2,y),es,font=f,fill=(243,234,210,int(255*k)),anchor='mm');y+=30
    if en_:
        f=F(17);d.text((W/2+1,y+1),en_,font=f,fill=(0,0,0,int(200*k)),anchor='mm');d.text((W/2,y),en_,font=f,fill=(188,182,170,int(230*k)),anchor='mm')
    img.alpha_composite(ly)
def frame(i):
    t=i/FPS
    img=Image.fromarray(BG.astype(np.uint8)).convert('RGBA');d=ImageDraw.Draw(img,'RGBA')
    for (x0,y0,v,c) in CARS:
        x=(x0+v*i)%(W+200)-100;d.line([(x,y0),(x-v*6,y0)],fill=c+(120,),width=2);d.ellipse([x-3,y0-2,x+3,y0+2],fill=c+(230,))
    rise=ease((t-3.0)/1.6); cast=ease((t-4.8)/1.2); portal=ease((t-4.0)/1.8)
    if portal>0:
        pr=int(40+150*portal)
        lay=Image.new('RGBA',(W,H));ld=ImageDraw.Draw(lay)
        for k in range(14):
            a0=(t*120+k*26)%360;r=pr*(1-k/18)
            ld.arc([PX-r,PY-r*.55,PX+r,PY+r*.55],a0,a0+220,fill=(160+k*6,60,255,int(200*portal)),width=4)
        ld.ellipse([PX-pr*.55,PY-pr*.3,PX+pr*.55,PY+pr*.3],fill=(10,0,20,int(240*portal)))
        img.alpha_composite(lay.filter(ImageFilter.GaussianBlur(2)));img.alpha_composite(lay)
        gl=Image.new('RGBA',(W,H));gd=ImageDraw.Draw(gl);gd.ellipse([PX-pr*1.3,PY-pr*.8,PX+pr*1.3,PY+pr*.8],fill=(170,60,255,int(70*portal)));img.alpha_composite(gl.filter(ImageFilter.GaussianBlur(40)))
    wr,(ox,oy)=arms_img(rise);bob=int(math.sin(t*1.6)*6)
    wx=640-(ox+bw//2);wy=600-(oy+bh)+20+bob
    aura=Image.new('RGBA',(W,H));ad=ImageDraw.Draw(aura);ad.ellipse([640-190,wy+60,640+190,wy+oy+bh+40],fill=(120,40,200,int(60+80*rise)));img.alpha_composite(aura.filter(ImageFilter.GaussianBlur(50)))
    img.alpha_composite(wr,(wx,wy))
    flare=rise if t<11 else min(1,rise+ease((t-11)/1.0))
    if flare>0:
        ey=wy+oy+int(bh*.235);ew=Image.new('RGBA',(W,H));edr=ImageDraw.Draw(ew)
        for dx in (-13,13):edr.ellipse([640+dx-8-4*flare,ey-5-3*flare,640+dx+8+4*flare,ey+5+3*flare],fill=(255,60,160,int(min(255,240*flare))))
        img.alpha_composite(ew.filter(ImageFilter.GaussianBlur(6)))
    if cast>0:
        hands=[(640-150-int(40*rise),wy+oy+int(bh*.28)-int(160*rise)),(640+150+int(40*rise),wy+oy+int(bh*.28)-int(160*rise))]
        for k,wd in enumerate(WORDS*2):
            st=4.8+k*0.17; p=(t-st)/1.7
            if p<=0 or p>=1:continue
            hx,hy=hands[k%2];ang=p*3.2+k
            x=hx+(PX-hx)*ease(p)+math.cos(ang)*40*(1-p);y=hy+(PY-hy)*ease(p)+math.sin(ang)*24*(1-p)
            col=(int(255-180*p),int(230-200*p),int(150-80*p),int(255*(1-p**3)))
            sc=1-p*.7
            tl=Image.new('RGBA',(260,50));ImageDraw.Draw(tl).text((130,25),wd,font=FNT,fill=col,anchor='mm')
            tl=tl.resize((max(1,int(260*sc)),max(1,int(50*sc))))
            img.alpha_composite(tl,(int(x-tl.width/2),int(y-tl.height/2)))
        if 5.0<t<10.4:
            ln=Image.new('RGBA',(W,H));lnd=ImageDraw.Draw(ln)
            for (hx,hy) in hands: lnd.line([(hx,hy),(PX,PY)],fill=(220,120,255,int(120*cast)),width=6)
            img.alpha_composite(ln.filter(ImageFilter.GaussianBlur(5)))
    for (x0,y0,v) in RAIN:
        y=(y0+v*i)%H;x=(x0-v*i*.25)%W;d.line([(x,y),(x-3,y+12)],fill=(150,170,255,70),width=1)
    # ---- the dream looks back: zoom onto the wraith, then the arm points at YOU ----
    zoom=1+0.85*ease((t-11.0)/3.4)
    sc=ease((t-13.0)/1.2)
    sh=0
    if sc>0: sh=int(math.sin(i*2.7)*6*sc)
    if zoom>1.001:
        cxz,cyz=640,395
        cw,ch=int(W/zoom),int(H/zoom)
        x0=min(max(0,cxz-cw//2),W-cw);y0=min(max(0,cyz-ch//2),H-ch)
        img=img.crop((x0,y0,x0+cw,y0+ch)).resize((W,H),Image.NEAREST)
    if sc>0: lunge_img(img,sc,sh)
    # captions
    cap(img,t,1.2,4.6,None,'Otra vez el mismo sueño.','The same dream again.')
    cap(img,t,13.4,15.5,'Eymi.','A ti.','You.',gold=True)
    a=np.asarray(img.convert('RGB'),float)
    amt=min(1,.55+.45*ease((t-11)/3))
    a=dreamify(a,t,amt)
    # a worn-tape jitter every couple of seconds
    if i%67<2:
        a[...,0]=np.roll(a[...,0],5,1);a[...,2]=np.roll(a[...,2],-5,1)
        a+= (np.random.default_rng(i).standard_normal((H,1,1))*8).repeat(W,1)
    if sc>0: a=np.clip(a*(1+.1*math.sin(i*2.1)*sc),0,255)
    # red pulse while it points
    if sc>0: a[...,0]=np.clip(a[...,0]*(1+.25*sc*(.5+.5*math.sin(t*9))),0,255)
    fin=ease((t-0.0)/1.0)
    a=a*fin
    # the white smash grows from the talon at the very end
    wf=ease((t-15.55)/.35)
    if wf>0:a=a*(1-wf)+255*wf
    return np.clip(a,0,255).astype(np.uint8)
if __name__=='__main__':
    if len(sys.argv)>2:
        for f in sys.argv[2:]: Image.fromarray(frame(int(f))).save('/tmp/nm_%s.png'%f)
        sys.exit()
    out=sys.argv[1]
    enc=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','%dx%d'%(W,H),'-r',str(FPS),'-i','-','-c:v','libx264','-preset','veryfast','-crf','21','-pix_fmt','yuv420p',out],stdin=subprocess.PIPE)
    for i in range(N): enc.stdin.write(frame(i).tobytes())
    enc.stdin.close();enc.wait();print('ok',N)
