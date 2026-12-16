"""The opening film with Gemini's illustrations (Dec 15). Replaces the code-drawn dream, wake, cards and title
with art/opening/op_*.png, moved in code: push-ins, the floating and casting Ngoymatulfe, the portal and the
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
    return a[y0:y1,x0:x1],al[y0:y1,x0:x1]
def over(dst,src,al,x,y,scale,alpha=1.):
    """alpha-composite a keyed sprite (float rgb, alpha) onto dst (float) at top-left x,y with scale"""
    sh,sw=src.shape[:2];nw,nh=max(1,int(sw*scale)),max(1,int(sh*scale))
    s=cv2.resize(src,(nw,nh),interpolation=cv2.INTER_AREA);a=cv2.resize(al,(nw,nh),interpolation=cv2.INTER_AREA)*alpha
    x0,y0=max(0,x),max(0,y);x1,y1=min(W,x+nw),min(H,y+nh)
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
# ======================= the dream (16 s) =======================
class Dream:
    D=16.0
    def __init__(s):
        s.city=load('op_dream_city');s.eyes=load('op_dream_eyes');s.claw=load('op_claw')
        s.lo,s.loa=keyed('op_ngoy_low');s.hi,s.hia=keyed('op_ngoy_high')
        s.hia=s.hia.copy();n=200;s.hia[:n]*=np.linspace(0,1,n,dtype=np.float32)[:,None]**1.3   # the flames Gemini cut at the edge dissolve into the streams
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
        cap(img,t,0.9,5.4,'Ka kiñe feychi pewmafimi.')
        cap(img,t,13.5,15.5,'Eymi!',gold=True,sz=48)
        return np.asarray(img.convert('RGB'))
    def city_part(s,t,i):
        h,w=s.city.shape[:2]
        z=1.0+.08*t/11;cx=w/2+30*math.sin(t*.25);cy=h*.5
        a=view(s.city,cx,cy,z).astype(np.float32)
        img=Image.fromarray(a.astype(np.uint8)).convert('RGBA')
        # the portal (behind him)
        portal=ease((t-3.4)/1.6);PX,PY=640,92
        if portal>0:
            lay=Image.new('RGBA',(W,H));ld=ImageDraw.Draw(lay);pr=int(40+150*portal)
            for k in range(14):
                a0=(t*120+k*26)%360;r=pr*(1-k/18)
                ld.arc([PX-r,PY-r*.5,PX+r,PY+r*.5],a0,a0+220,fill=(160+k*6,60,255,int(200*portal)),width=4)
            ld.ellipse([PX-pr*.55,PY-pr*.28,PX+pr*.55,PY+pr*.28],fill=(40,10,70,int(150*portal)))
            from PIL import ImageFilter
            img.alpha_composite(lay.filter(ImageFilter.GaussianBlur(3)));img.alpha_composite(lay)
        a=np.asarray(img.convert('RGB'),np.float32).copy()
        # Ngoymatulfe floating: low, then the arms rise (cross-fade), bobbing
        rise=ease((t-3.0)/1.6);bob=math.sin(t*1.6)*7
        Hs=540;sc=Hs/s.lo.shape[0];x=int(640-s.lo.shape[1]*sc/2);y=int(190+bob)
        if rise<1:over(a,s.lo,s.loa,x,y,sc,1-rise)
        if rise>0:
            sc2=Hs/s.hi.shape[0];x2=int(640-s.hi.shape[1]*sc2/2);over(a,s.hi,s.hia,x2,int(190+bob),sc2,rise)
        # the energy from his fingers (Dec 15, "more connected"): one continuous river from each burning palm, wide over
        # the flames and tapering as it bends inward, pouring into the heart of the portal, which flares where they meet
        img=Image.fromarray(np.clip(a,0,255).astype(np.uint8)).convert('RGBA')
        cast=ease((t-4.8)/1.2)
        sc2=Hs/s.hi.shape[0];x2=640-s.hi.shape[1]*sc2/2;ytop=190+bob;wsp=s.hi.shape[1]*sc2
        hands=[(x2+wsp*.165,ytop+92),(x2+wsp*.835,ytop+92)]
        reach=ease((t-3.2)/1.6)
        def path(side,p):
            hx,hy=hands[side];c1=(hx+(PX-hx)*.05,PY+28);c2=(PX+(-1 if side==0 else 1)*70,PY-10)
            q=1-p;return (q**3*hx+3*q*q*p*c1[0]+3*q*p*p*c2[0]+p**3*PX, q**3*hy+3*q*q*p*c1[1]+3*q*p*p*c2[1]+p**3*PY)
        s.path=path
        if reach>0:
            from PIL import ImageFilter
            N=48;wide=Image.new('RGBA',(W,H));wd_=ImageDraw.Draw(wide);core=Image.new('RGBA',(W,H));cd=ImageDraw.Draw(core)
            for side in (0,1):
                ps=[path(side,j/N*reach) for j in range(N+1)]
                # the ribbon: a tapered band along the path
                L=[];R=[]
                for j,(x,y) in enumerate(ps):
                    x0,y0=ps[max(0,j-1)];x1,y1=ps[min(N,j+1)];dx,dy=x1-x0,y1-y0;l=math.hypot(dx,dy) or 1
                    p=j/N*reach;w=(34*(1-p)+7)*(1+.12*math.sin(t*9+j*.7))
                    L.append((x-dy/l*w,y+dx/l*w));R.append((x+dy/l*w,y-dx/l*w))
                wd_.polygon(L+R[::-1],fill=(150,55,255,150))
                # strands twisting round the river's centre
                for strand in range(6):
                    pts=[]
                    for j,(x,y) in enumerate(ps):
                        x0,y0=ps[max(0,j-1)];x1,y1=ps[min(N,j+1)];dx,dy=x1-x0,y1-y0;l=math.hypot(dx,dy) or 1
                        p=j/N*reach;amp=(24*(1-p)+3)*math.sin(p*11-t*8+strand*1.05)
                        pts.append((x-dy/l*amp,y+dx/l*amp))
                    col=[(190,90,255),(215,120,255),(235,150,255),(250,190,255),(200,100,255),(255,230,255)][strand]
                    cd.line(pts,fill=col+(210,),width=[6,5,4,3,4,2][strand],joint='curve')
                cd.line(ps,fill=(255,245,255,235),width=3,joint='curve')   # the bright thread at the heart
            img.alpha_composite(wide.filter(ImageFilter.GaussianBlur(14)))
            img.alpha_composite(core.filter(ImageFilter.GaussianBlur(3)))
            img.alpha_composite(core)
            # where the two rivers meet: the portal's heart flares
            if reach>.9:
                fl=Image.new('RGBA',(W,H));fd=ImageDraw.Draw(fl);r0=26+6*math.sin(t*6)
                fd.ellipse([PX-r0*2.2,PY-r0,PX+r0*2.2,PY+r0],fill=(230,170,255,int(170*min(1,(reach-.9)*10))))
                img.alpha_composite(fl.filter(ImageFilter.GaussianBlur(12)))
            dd=ImageDraw.Draw(img,'RGBA')
            for k in range(30):
                p=((t*.55+k*.113)%1.0)*reach;x,y=path(k%2,p)
                dd.ellipse([x-2,y-2,x+2,y+2],fill=(255,235,255,220))
        if cast>0:
            for k,wd in enumerate(s.words*2):
                st=4.8+k*0.17;p=(t-st)/1.7
                if p<=0 or p>=1:continue
                xw,yw=path(k%2,p*.92)
                col=(int(255-180*p),int(230-200*p),int(150-80*p),int(255*(1-p**3)))
                scw=1-p*.7
                tl=Image.new('RGBA',(260,50));ImageDraw.Draw(tl).text((130,25),wd,font=s.fnt,fill=col,anchor='mm')
                tl=tl.resize((max(1,int(260*scw)),max(1,int(50*scw))))
                img.alpha_composite(tl,(int(xw-tl.width/2),int(yw-tl.height/2)))
        rain(img,i,60)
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
    D=8.8   # Dec 15: longer, so the line can be read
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
        cap(img,t,2.0,7.4,'Trepeymi. Ka kiñe rupa.')
        a=np.asarray(img.convert('RGB'),np.float32)
        wf=1-ease(t/.35)
        if wf>0:a=a*(1-wf)+255*wf
        if .45<t<.52:a=a+60
        a=a*(1-ease((t-7.5)/1.2))
        return np.clip(a,0,255).astype(np.uint8)
# ======================= the cards (20.4 s) =======================
CARDS=[('op_card_words',7.0,(.5,.48,1.0,1.08,-40,0),[('Amurpuley ti ngoyman.','m'),('Tranay ti Fütra Ngoyman,','es'),('welu petu ñamkülerpuy ti kimün ka ti nemül.','es')]),
       ('op_card_force',8.2,(.55,.42,1.04,1.12,30,-10),[('Iney no rume pekelafi.','es'),('Welu Ngoymatulfe feychi kimniefilu kimtukefi:','es'),('kiñe kimnofalchi weda newen','es'),('weñekefilu kimün ka nemül.','es')]),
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
PARTS={'dream':(Dream,'dream2.mp4'),'wake':(Wake,'wake2.mp4'),'cards':(Cards,'cards2.mp4'),'title':(Title,'title2.mp4')}
if __name__=='__main__':
    if sys.argv[1]=='test':
        cls=PARTS[sys.argv[2]][0]();
        for f in sys.argv[3:]:Image.fromarray(np.clip(cls.frame(int(f)),0,255).astype(np.uint8)).save('/tmp/f2_%s_%s.png'%(sys.argv[2],f))
        sys.exit()
    cls,out=PARTS[sys.argv[1]];p=cls();e=enc(out+'.tmp.mp4')
    for i in range(int(round(cls.D*FPS))):e.stdin.write(np.clip(p.frame(i),0,255).astype(np.uint8).tobytes())
    e.stdin.close();e.wait();os.replace(out+'.tmp.mp4',out);print('ok',out)
