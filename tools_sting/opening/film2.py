"""The opening film with Gemini's illustrations (Dec 15). Replaces the code-drawn dream, wake, cards and title
with art/opening/op_*.png, moved in code: push-ins, the floating and casting Ngoymalchefe, the portal and the
stolen words, rain, embers, snow, the dream tint. Same cuts and length as before, so op_audio.wav still fits.
  python3 film2.py dream|wake|cards|title|test <frames...>
Writes dream2.mp4 (16 s), wake2.mp4 (7.6 s), cards2.mp4 (20.4 s), title2.mp4 (6.2 s) in the current folder."""
import numpy as np, cv2, math, random, subprocess, sys, os
from PIL import Image, ImageDraw, ImageFont
W,H,FPS=1280,720,30
A=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','art','opening')
FONT='/usr/share/fonts/truetype/google-fonts/ofl/gelasio/Gelasio[wght].ttf'
def F(sz,wt='Regular'):
    f=ImageFont.truetype(FONT,sz)
    try:f.set_variation_by_name(wt)
    except Exception:pass
    return f
def ease(x):x=max(0.,min(1.,x));return x*x*(3-2*x)
def load(k):return cv2.cvtColor(cv2.imread(os.path.join(A,k+'.png')),cv2.COLOR_BGR2RGB)
def view(img,cx,cy,z,rot=0.):
    """the W x H window of img centred on (cx,cy) in img pixels, zoom z = how many output px per img px at 1.0 fit"""
    h,w=img.shape[:2];s=W/w*z
    M=cv2.getRotationMatrix2D((cx,cy),rot,s);M[0,2]+=W/2-cx;M[1,2]+=H/2-cy
    return cv2.warpAffine(img,M,(W,H),flags=cv2.INTER_AREA if s<1 else cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)
def keyed(k):
    a=load(k).astype(np.float32);r,g,b=a[...,0],a[...,1],a[...,2]
    bg=np.clip((g-np.maximum(r,b)-40)/60,0,1)              # 1 = green
    al=1-bg;al=cv2.GaussianBlur(al,(3,3),0)
    a[...,1]=np.minimum(g,np.maximum(r,b)+8)                # despill
    ys,xs=np.nonzero(al>.1);x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1
    keyed.off=(x0,y0)
    return a[y0:y1,x0:x1],al[y0:y1,x0:x1]
def over(dst,src,al,x,y,scale,alpha=1.):
    """alpha-composite a keyed sprite (float rgb, alpha) onto dst (float) at top-left x,y with scale"""
    x,y=int(round(x)),int(round(y));DH,DW=dst.shape[:2]
    sh,sw=src.shape[:2];nw,nh=max(1,int(sw*scale)),max(1,int(sh*scale))
    s=cv2.resize(src,(nw,nh),interpolation=cv2.INTER_AREA);a=cv2.resize(al,(nw,nh),interpolation=cv2.INTER_AREA)*alpha
    x0,y0=max(0,x),max(0,y);x1,y1=min(DW,x+nw),min(DH,y+nh)
    if x1<=x0 or y1<=y0:return
    sa=a[y0-y:y1-y,x0-x:x1-x][...,None];dst[y0:y1,x0:x1]=dst[y0:y1,x0:x1]*(1-sa)+s[y0-y:y1-y,x0-x:x1-x]*sa
yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
VIG=np.clip(((xx-W/2)/(W*.62))**2+((yy-H/2)/(H*.62))**2,0,1)[...,None]
def dream(a,amt):
    g=a.mean(2,keepdims=True);a=a*(1-.22*amt)+g*(.22*amt)
    a=a*np.array([1+.04*amt,1-.08*amt,1+.14*amt],np.float32)
    return a*(1-.55*amt*VIG)
RNG=random.Random(9)
RAIN=[(RNG.uniform(0,W),RNG.uniform(0,H),RNG.uniform(16,30)) for _ in range(300)]
def rain(img,i,al=70,ang=.22,rect=None):
    d=ImageDraw.Draw(img,'RGBA')
    for (x0,y0,v) in RAIN:
        y=(y0+v*i)%H;x=(x0-v*i*ang)%W
        if rect and not(rect[0]<x<rect[2] and rect[1]<y<rect[3]):continue
        d.line([(x,y),(x-3,y+13)],fill=(170,185,255,al),width=1)
def cap(img,t,a,b,m,gold=False,y0=H-150,sz=34):
    """one line of Mapudungun burned into the film; the translation is the game's subtitle (src/kuyworld.js KY_FILM_SUBS)"""
    if not(a<t<b):return
    k=min(1,(t-a)/.4,(b-t)/.4);d=ImageDraw.Draw(img,'RGBA')
    f=F(sz,'SemiBold');d.text((W/2+2,y0+2),m,font=f,fill=(0,0,0,int(230*k)),anchor='mm');d.text((W/2,y0),m,font=f,fill=(255,208,88,int(255*k)) if gold else (245,238,220,int(255*k)),anchor='mm')
def enc(out):
    return subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','%dx%d'%(W,H),'-r',str(FPS),'-i','-','-c:v','libx264','-preset','veryfast','-crf','20','-pix_fmt','yuv420p',out],stdin=subprocess.PIPE)
# ======================= the flashbacks (9.4 s, Dec 15) =======================
class Flash:
    """the last battle of Kewün, remembered in flashes: op_fb_1..6, 1.5 s each, with a dip to black between them.
    In the black, Brandon's recorded grunts and breathing (aud_fb.py); in the long dark before the ngen rise,
    his voice: «Müley tañi wewafiel...» (debo vencerlo)."""
    SEG=1.5;GAPS=[1.0,1.0,1.0,1.0,3.2];T0=.3
    ST=(lambda T0,SEG,G:[T0+k*SEG+sum(G[:k]) for k in range(6)])(T0,SEG,GAPS);D=round(ST[5]+SEG+.4,2)
    VOX=(ST[4]+SEG+.75,ST[4]+SEG+.75+2.9)     # when «Müley tañi wewafiel» is spoken (the clip placed in aud_fb.py)
    def __init__(s):s.im=[load('op_fb_%d'%k) for k in range(1,7)]
    def frame(s,i):
        t=i/FPS;k=max([j for j in range(6) if t>=s.ST[j]] or [0]);lt=t-s.ST[k]
        if lt>s.SEG or t<s.T0:                                       # the black between memories
            img=Image.new('RGBA',(W,H),(0,0,0,255));cap(img,t,s.VOX[0]-.1,s.VOX[1]+.3,'Müley tañi wewafiel...',y0=H//2)
            return np.asarray(img.convert('RGB'))
        h,w=s.im[k].shape[:2]
        z=1.0+.09*ease(lt/s.SEG)+(.04 if k==4 else 0)*ease(lt/s.SEG);sh=math.sin(i*2.1)*2
        a=view(s.im[k],w/2+sh,h*(.5 if k!=0 else .46),z).astype(np.float32)
        a=dream(a,.75)
        if i%53<2:a[...,0]=np.roll(a[...,0],6,1);a[...,2]=np.roll(a[...,2],-6,1)
        if k>0 and lt<.12:a=a+(1-lt/.12)*150                          # each memory hits like a blow
        a=a*ease(lt/(.5 if k==0 else .22))*(1-ease((lt-(s.SEG-.3))/.3))
        img=Image.fromarray(np.clip(a,0,255).astype(np.uint8)).convert('RGBA')
        cap(img,t,.6,4.6,'Ka kiñe feychi pewmafimi.')
        return np.asarray(img.convert('RGB'))
# ======================= the dream (16 s) =======================
class Dream:
    D=16.0
    def __init__(s):
        s.city=load('op_dream_city');s.eyes=load('op_dream_eyes');s.claw=load('op_claw')
        s.lo,s.loa=keyed('op_ngoy_low');s.lo_off=keyed.off;s.hi,s.hia=keyed('op_ngoy_high');s.hi_off=keyed.off
        # Dec 15: Gemini's painted casting (op_dream_cast, an edit of the city) replaces the code-drawn portal and streams.
        # Everything is built on the 2048 x 1152 plate, then framed by the camera, so the cut-outs line up with the painting.
        s.cast=cv2.resize(load('op_dream_cast'),(2048,1152),interpolation=cv2.INTER_CUBIC).astype(np.float32)
        s.cityf=cv2.resize(s.city,(2048,1152)).astype(np.float32)
        r,g,b=s.cast[...,0],s.cast[...,1],s.cast[...,2]
        s.glow=cv2.GaussianBlur(((r>140)&(b>170)&(g<140)).astype(np.float32),(0,0),6)[...,None]
        # where his eyes and tail are in the painting (plate px), and in each cut-out (its own px): eyes 405, tail 942
        s.EX,s.EY,s.SPAN=1045.,405.,537.
        s.hi_sc=s.SPAN/(1326-618);s.hi_eye=(554,618)
        s.lo_sc=s.SPAN/(1479-283);s.lo_eye=(737.5,283)
        s.PALM=[(692,423),(1353,423)];s.APEX=(1024,159)
        s.fntb=F(40,'Medium')
        s.fnt=F(26,'Medium')
        s.words=['nagtu','nepe','kimün','nemül','mari mari','chaltu may','küme','mapu','newen','piwke','lof','ngen','kewün','lafken','kütral','ruka','wiño','amulepe']
    def frame(s,i):
        t=i/FPS
        if t<11.2:a=s.city_part(t,i)
        else:a=None
        if t>10.6:
            b=s.eyes_part(t,i) if t<13.2 else s.claw_part(t,i)
            if a is not None:k=ease((t-10.6)/.6);a=a*(1-k)+b*k
            else:a=b
        amt=min(1,.6+.4*ease((t-10.6)/2))
        a=dream(a,amt)
        if 13.0<t<13.25:a=a+(1-abs(t-13.12)/.13)*120*np.array([1,.5,1],np.float32)   # the snap from eyes to claw
        if i%71<2:a[...,0]=np.roll(a[...,0],5,1);a[...,2]=np.roll(a[...,2],-5,1)     # worn-tape jitter
        a=a*ease(t/1.0)
        wf=ease((t-15.55)/.4)
        if wf>0:a=a*(1-wf)+255*wf
        img=Image.fromarray(np.clip(a,0,255).astype(np.uint8)).convert('RGBA')
        cap(img,t,13.5,15.5,'Eymi!',gold=True,sz=48)
        return np.asarray(img.convert('RGB'))
    def wpath(s,side,p):
        (hx,hy)=s.PALM[side];ax,ay=s.APEX;sg=-1 if side==0 else 1
        c1=(hx+sg*70,hy-230);c2=(ax+sg*230,ay+70);q=1-p
        return (q**3*hx+3*q*q*p*c1[0]+3*q*p*p*c2[0]+p**3*ax,q**3*hy+3*q*q*p*c1[1]+3*q*p*p*c2[1]+p**3*ay)
    def city_part(s,t,i):
        rise=ease((t-3.0)/1.6);into=ease((t-4.6)/1.4);bob=math.sin(t*1.6)*9*(1-into)
        if into<1:
            a=s.cityf.copy()
            def put(spr,al,off,eye,sc,alpha):
                ox=s.EX-(eye[0]-off[0])*sc;oy=s.EY+bob-(eye[1]-off[1])*sc;over(a,spr,al,ox,oy,sc,alpha)
            if rise<1:put(s.lo,s.loa,s.lo_off,s.lo_eye,s.lo_sc,1-rise)
            if rise>0:put(s.hi,s.hia,s.hi_off,s.hi_eye,s.hi_sc,rise)
            a=a*(1-into)+s.cast*into if into>0 else a
        else:a=s.cast.copy()
        if into>0:   # the painted energy breathes
            pulse=.5+.5*math.sin(t*5.5)
            a=a+s.glow*np.array([90,30,140],np.float32)*(.35+.45*pulse)*into
        img=Image.fromarray(np.clip(a,0,255).astype(np.uint8)).convert('RGBA')
        if t>5.6:   # the stolen words ride up the painted streams into the portal
            for k,wd in enumerate(s.words*2):
                st=5.6+k*0.17;p=(t-st)/1.8
                if p<=0 or p>=1:continue
                xw,yw=s.wpath(k%2,p)
                col=(int(255-120*p),int(235-170*p),int(170-40*p),int(255*(1-p**3)))
                scw=1-p*.65
                tl=Image.new('RGBA',(420,80));ImageDraw.Draw(tl).text((210,40),wd,font=s.fntb,fill=col,anchor='mm')
                tl=tl.resize((max(1,int(420*scw)),max(1,int(80*scw))))
                img.alpha_composite(tl,(int(xw-tl.width/2),int(yw-tl.height/2)))
        a=np.asarray(img.convert('RGB'),np.float32)
        z=1.0+.08*t/11;cx=1024+30*math.sin(t*.25);cy=576
        a=view(a,cx,cy,z).astype(np.float32)
        img=Image.fromarray(np.clip(a,0,255).astype(np.uint8)).convert('RGBA');rain(img,i,55)
        return np.asarray(img.convert('RGB'),np.float32)
    def eyes_part(s,t,i):
        lt=t-10.6;h,w=s.eyes.shape[:2]
        z=1.0+.22*ease(lt/2.6);sh=(math.sin(i*2.3)*2.5*ease(lt/2.6))
        a=view(s.eyes,w/2+sh,h*.5,z).astype(np.float32)
        # the eyes flare: brighten the red of the eyes
        r,g,b=a[...,0],a[...,1],a[...,2];m=((r>170)&(g<110))[...,None].astype(np.float32)
        m=cv2.GaussianBlur(m[...,0],(0,0),9)[...,None]*1.4
        f=.5+.9*ease((lt-.8)/1.6)
        a=a+m*np.array([255,40,110],np.float32)*.55*f
        img=Image.fromarray(np.clip(a,0,255).astype(np.uint8)).convert('RGBA');rain(img,i,55)
        return np.asarray(img.convert('RGB'),np.float32)
    def claw_part(s,t,i):
        lt=t-13.2;h,w=s.claw.shape[:2]
        tipx,tipy=1067,917
        k=ease(lt/2.3)**1.6
        z=1.02+.75*k;cx=w/2+(tipx-w/2)*k*.8;cy=h/2+(tipy-h/2)*k*.8
        sh=math.sin(i*2.9)*5*(.4+k)
        a=view(s.claw,cx+sh,cy,z).astype(np.float32)
        if k>.3:   # motion smear toward the camera
            b=view(s.claw,cx+sh,cy,z*1.04).astype(np.float32);a=a*.6+b*.4
        r,g,b2=a[...,0],a[...,1],a[...,2];m=((r>170)&(g<110))[...,None].astype(np.float32)
        a=a+cv2.GaussianBlur(m[...,0],(0,0),7)[...,None]*np.array([255,40,110],np.float32)*.6
        a[...,0]=a[...,0]*(1+.18*(.5+.5*math.sin(t*9)))
        img=Image.fromarray(np.clip(a,0,255).astype(np.uint8)).convert('RGBA');rain(img,i,60)
        return np.asarray(img.convert('RGB'),np.float32)
# ======================= the wake (7.6 s) =======================
class Wake:
    D=9.6   # Dec 15: longer, so the line can be read; and room for Brandon's recorded «Wewafiel...»
    def __init__(s):s.w1=load('op_wake_1');s.w2=load('op_wake_2')
    def frame(s,i):
        t=i/FPS;h,w=s.w1.shape[:2]
        if t<.45:a=view(s.w1,w/2,h/2,1.0).astype(np.float32)
        else:
            lt=t-.45;jolt=math.exp(-lt*7)*math.sin(lt*60)*7
            z=1.0+.07*ease(lt/6.5)
            a=view(s.w2,w*.53+jolt,h*.46,z).astype(np.float32)
            # breathing: the figure's light rises and falls with the breath
            br=.5+.5*math.sin(t*(5.2-2.4*min(1,lt/5)))
            a=a*(1+.025*br)
        img=Image.fromarray(np.clip(a,0,255).astype(np.uint8)).convert('RGBA')
        # rain on the window, embers
        z0=1.0 if t<.45 else 1.0+.07*ease((t-.45)/6.5)
        rain(img,i,90,.08,rect=(0,40,int(250*W/w*z0),int(470*H/h*z0)))
        fl=.55+.45*math.sin(t*7.3)*math.sin(t*3.1+1)
        gl=Image.new('RGBA',(W,H));gd=ImageDraw.Draw(gl);ex,ey=int(410*W/w),int(760*H/h)
        gd.ellipse([ex-60,ey-34,ex+60,ey+34],fill=(255,110,40,int(42*fl)))
        img.alpha_composite(gl)
        cap(img,t,2.0,8.6,'Trepeymi. Ka kiñe rupa.')
        a=np.asarray(img.convert('RGB'),np.float32)
        wf=1-ease(t/.35)
        if wf>0:a=a*(1-wf)+255*wf
        if .45<t<.52:a=a+60
        a=a*(1-ease((t-(s.D-1.1))/1.1))
        return np.clip(a,0,255).astype(np.uint8)
# ======================= the cards (20.4 s) =======================
CARDS=[('op_card_words',7.0,(.5,.48,1.0,1.08,-40,0),[('Amurpuley ti ngoyman.','m'),('Tranay ti Fütra Ngoyman,','es'),('welu petu ñamkülerpuy ti kimün ka ti nemül.','es')]),
       ('op_card_force',8.2,(.55,.42,1.04,1.12,30,-10),[('Iney no rume pekelafi.','es'),('Welu Ngoymalchefe feychi kimniefilu kimtukefi:','es'),('kiñe kimnofalchi weda newen','es'),('weñekefilu kimün ka nemül.','es')]),
       ('op_card_records',9.2,(.5,.5,1.0,1.1,0,0),[('Femngechi, kuyfi mew müten müleay ti mapudungun.','es'),('Fewla, kiñeke che wirin ka nütram','es'),('kuyfi mew müten kintukefi.','es')]),
       ('op_card_together',5.6,(.5,.62,1.06,1.0,0,-60),[('Tüfachi rupa, pepi femlayaymi kidu.','es2')])]
FRAG=['am_tu...','k_pa-chi','nag__','ne_ül','kim_n','-m_n','ülkantu_u','_ewen']
class Cards:
    D=sum(c[1] for c in CARDS)
    def __init__(s):
        s.im=[load(c[0]) for c in CARDS];s.st=[];acc=0
        for c in CARDS:s.st.append(acc);acc+=c[1]
        r=random.Random(11);s.fp=[(r.uniform(.05,.9),r.uniform(.04,.24),r.uniform(16,26)) for _ in FRAG]
    def pic(s,k,lt):
        im=s.im[k];h,w=im.shape[:2];cx,cy,z0,z1,dx,dy=CARDS[k][2];p=lt/CARDS[k][1]
        return view(im,w*cx+dx*p*2,h*cy+dy*p*2,z0+(z1-z0)*p).astype(np.float32)
    def frame(s,i):
        t=i/FPS;a=None
        for k in range(len(CARDS)):
            lt=t-s.st[k];d=CARDS[k][1]
            if -.6<lt<d:
                b=s.pic(k,max(0,lt));al=ease((lt+.6)/.6) if lt<0 else 1
                a=b if a is None else a*(1-al)+b*al
        # the dark band for the words
        band=np.exp(-((yy-H*.48)/(H*.17))**2)[...,None]
        a=a*(1-.55*band)
        img=Image.fromarray(np.clip(a,0,255).astype(np.uint8)).convert('RGBA');d=ImageDraw.Draw(img,'RGBA')
        for wd,(fx,fy,sz) in zip(FRAG,s.fp):
            x=(fx*W+t*14)%(W+200)-100;y=fy*H+math.sin(t*.5+fx*9)*12
            d.text((x,y),wd,font=F(int(sz),'Medium'),fill=(210,200,230,int(60*(0.6+0.4*math.sin(t*.4+fy*7)))))
        for k in range(len(CARDS)):
            lt=t-s.st[k];dur=CARDS[k][1]
            if 0<lt<dur:
                kk=min(1,ease(lt/.55),ease((dur-lt)/.55));lines=CARDS[k][3]
                tot=sum(52 if c=='m' else 50 if c=='es2' else 44 if c=='es' else 30 for _,c in lines);y=H*.48-tot/2+20
                for (tx,kind) in lines:
                    if kind=='m':f=F(40,'SemiBold');fill=(255,208,88,int(255*kk));dy=52
                    elif kind=='es':f=F(32,'Bold');fill=(243,234,210,int(255*kk));dy=44
                    elif kind=='es2':f=F(40,'Bold');fill=(243,234,210,int(255*kk));dy=50
                    else:f=F(19);fill=(196,190,180,int(235*kk));dy=30
                    d.text((W/2+2,y+2),tx,font=f,fill=(0,0,0,int(230*kk)),anchor='mm');d.text((W/2,y),tx,font=f,fill=fill,anchor='mm');y+=dy
        a=np.asarray(img.convert('RGB'),np.float32)*min(1,ease(t/.8),ease((s.D-t)/.8))
        return np.clip(a,0,255).astype(np.uint8)
# ======================= the title (6.2 s) =======================
SNOW=[(random.Random(k).uniform(0,W*.5),random.Random(k+99).uniform(0,H),random.Random(k+7).uniform(.6,1.8)) for k in range(140)]
class Title:
    D=7.4
    def __init__(s):s.im=load('op_title')
    def frame(s,i):
        t=i/FPS;h,w=s.im.shape[:2]
        z=1.12-.12*ease(t/s.D)
        a=view(s.im,w/2,h*.5,z).astype(np.float32)
        band=np.exp(-((yy-H*.5)/(H*.16))**2)[...,None];a=a*(1-.45*band)
        img=Image.fromarray(np.clip(a,0,255).astype(np.uint8)).convert('RGBA');d=ImageDraw.Draw(img,'RGBA')
        for (x0,y0,v) in SNOW:
            y=(y0+v*i*1.3)%H;x=(x0+math.sin(i*.05+x0)*6)%(W*.5);d.point((x,y),fill=(240,240,255,170));d.point((x+1,y),fill=(240,240,255,90))
        rain(img,i,55,.22,rect=(W*.55,0,W,H))
        k=ease(t/.8);k2=ease((t-.9)/.8)
        d.text((W/2+3,H/2-60+3),'Kuyfi Mapu',font=F(80,'SemiBold'),fill=(0,0,0,int(220*k)),anchor='mm')
        d.text((W/2,H/2-60),'Kuyfi Mapu',font=F(80,'SemiBold'),fill=(248,241,224,int(255*k)),anchor='mm')
        d.text((W/2+1,H/2+5),'Kewün Newen II',font=F(26),fill=(0,0,0,int(200*k)),anchor='mm')
        d.text((W/2,H/2+4),'Kewün Newen II',font=F(26),fill=(215,206,190,int(240*k)),anchor='mm')
        d.text((W/2+2,H/2+70),'Ti kewün ta newen',font=F(34,'SemiBold'),fill=(0,0,0,int(220*k2)),anchor='mm')
        d.text((W/2,H/2+68),'Ti kewün ta newen',font=F(34,'SemiBold'),fill=(255,208,88,int(255*k2)),anchor='mm')
        d.text((W/2+1,H-39),'© 2026 Brandon M. A. Rogers',font=F(15),fill=(0,0,0,int(200*k2)),anchor='mm')
        d.text((W/2,H-40),'© 2026 Brandon M. A. Rogers',font=F(15),fill=(190,182,170,int(220*k2)),anchor='mm')
        a=np.asarray(img.convert('RGB'),np.float32)*(1-ease((t-(s.D-1.1))/1.0))*ease(t/.6)
        return np.clip(a,0,255).astype(np.uint8)
PARTS={'flash':(Flash,'flash2.mp4'),'dream':(Dream,'dream2.mp4'),'wake':(Wake,'wake2.mp4'),'cards':(Cards,'cards2.mp4'),'title':(Title,'title2.mp4')}
if __name__=='__main__':
    if sys.argv[1]=='test':
        cls=PARTS[sys.argv[2]][0]();
        for f in sys.argv[3:]:Image.fromarray(np.clip(cls.frame(int(f)),0,255).astype(np.uint8)).save('/tmp/f2_%s_%s.png'%(sys.argv[2],f))
        sys.exit()
    cls,out=PARTS[sys.argv[1]];p=cls();e=enc(out+'.tmp.mp4')
    for i in range(int(round(cls.D*FPS))):e.stdin.write(np.clip(p.frame(i),0,255).astype(np.uint8).tobytes())
    e.stdin.close();e.wait();os.replace(out+'.tmp.mp4',out);print('ok',out)
