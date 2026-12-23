"""The written opening: the II card, the four story cards over drifting fog where words lose their letters,
and the title card over the blurred lof. Builds card0.mp4 (3.6 s), cards.mp4 (20.4 s), title.mp4 (6.2 s).
Usage: python3 cards.py all | python3 cards.py test"""
import numpy as np, math, random, subprocess, sys
from PIL import Image, ImageDraw, ImageFilter, ImageFont
W,H,FPS=1280,720,30
rng=random.Random(11)
FONT='/usr/share/fonts/truetype/google-fonts/ofl/gelasio/Gelasio[wght].ttf'
def F(sz,wt='Regular'):
    f=ImageFont.truetype(FONT,sz)
    try:f.set_variation_by_name(wt)
    except Exception:pass
    return f
def ease(x):x=max(0.,min(1.,x));return x*x*(3-2*x)
def enc_to(out):
    return subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','%dx%d'%(W,H),'-r',str(FPS),'-i','-','-c:v','libx264','-preset','veryfast','-crf','21','-pix_fmt','yuv420p',out],stdin=subprocess.PIPE)
# ---------- drifting fog, built once as a big tile ----------
n=np.zeros((H*2,W*2))
r2=np.random.default_rng(4)
for s in (160,80,40):
    small=r2.standard_normal((H*2//s+2,W*2//s+2))
    big=np.asarray(Image.fromarray(((small-small.min())/(np.ptp(small))*255).astype(np.uint8)).resize((W*2,H*2),Image.BILINEAR),float)
    n+=big*(s/160)
n=(n-n.min())/np.ptp(n)
FOG=n
# the words that are being stolen, with letters already missing
FRAG=[('am_tu...',.14),('k_pa-chi',.10),('nag__',.16),('ne_ül',.12),('kim_n',.13),('-m_n',.09),('ülkantu_u',.11),('_ewen',.12)]
FRPOS=[(rng.uniform(.05,.9),rng.uniform(.1,.85),rng.uniform(8,20)) for _ in FRAG]
def fogbg(t,dark=1.0):
    ox=int(t*14)%W;oy=int(t*5)%H
    a=FOG[oy:oy+H,ox:ox+W]
    img=np.stack([a*26+8,a*18+6,a*40+14],-1)*dark
    return img
def frags(img,t,al=1.0):
    d=ImageDraw.Draw(img,'RGBA')
    for (wd,sp),(fx,fy,sz) in zip(FRAG,FRPOS):
        x=(fx*W+t*sp*9)%(W+200)-100;y=fy*H+math.sin(t*.5+fx*9)*16
        k=int(46*al*(0.6+0.4*math.sin(t*.4+fy*7)))
        if H*.3<y<H*.74:k=int(k*.22)   # keep the drifting fragments out of the card's way
        d.text((x,y),wd,font=F(int(sz+8),'Medium'),fill=(170,160,190,max(0,k)))
def text_block(img,lines,cy,k):
    d=ImageDraw.Draw(img,'RGBA')
    y=cy
    for (txt,kind) in lines:
        if kind=='m':f=F(40,'SemiBold');fill=(255,208,88,int(255*k));dy=52
        elif kind=='es':f=F(30,'Bold');fill=(243,234,210,int(255*k));dy=42
        elif kind=='es2':f=F(34,'Bold');fill=(243,234,210,int(255*k));dy=46
        else:f=F(19);fill=(176,170,160,int(230*k));dy=30
        d.text((W/2+2,y+2),txt,font=f,fill=(0,0,0,int(220*k)),anchor='mm')
        d.text((W/2,y),txt,font=f,fill=fill,anchor='mm')
        y+=dy
def card0():
    D=3.6;e=enc_to('card0.mp4')
    for i in range(int(D*FPS)):
        t=i/FPS;a=np.zeros((H,W,3))
        img=Image.fromarray(a.astype(np.uint8)).convert('RGBA')
        k=min(1,ease(t/.8),ease((D-t)/.6))
        d=ImageDraw.Draw(img,'RGBA')
        d.text((W/2,H/2-26),'Kewün Newen',font=F(64,'SemiBold'),fill=(243,234,210,int(255*k)),anchor='mm')
        d.text((W/2,H/2+34),'II',font=F(34),fill=(190,182,166,int(235*k)),anchor='mm')
        e.stdin.write(np.asarray(img.convert('RGB'),np.uint8).tobytes())
    e.stdin.close();e.wait();print('card0 ok')
CARDS=[
 (5.2,[('Amurpuley ti ngoyman.','m'),('Ti Fütra Ngoyman cayó. Pero el kimün y las palabras','es'),('siguen desapareciendo.','es'),
       ('Ti Fütra Ngoyman fell. But kimün and words keep disappearing.','en')]),
 (5.6,[('Nadie la ve. Pero quien conoció al Ngoymalchefe la reconoce:','es'),('una fuerza que roba kimün y nemül.','es'),
       ('No one sees it. But whoever knew the Ngoymalchefe recognizes it:','en'),('a force that steals kimün and nemül.','en')]),
 (5.6,[('A este paso, el mapudungun solo existirá en el pasado.','es'),('Ya hay quienes solo pueden buscarlo en lo escrito','es'),('y lo contado de antes.','es'),
       ('At this rate, Mapudungun will only exist in the past. Some can already','en'),('seek it only in the records of before: the written, the told.','en')]),
 (4.0,[('Esta vez no puedes solo.','es2'),('This time you cannot do it alone.','en')]),
]
def cards():
    D=sum(c[0] for c in CARDS);e=enc_to('cards.mp4');t0=0;i=0;N=int(D*FPS)
    starts=[];acc=0
    for d,_ in CARDS:starts.append(acc);acc+=d
    for i in range(N):
        t=i/FPS
        a=fogbg(t)
        img=Image.fromarray(np.clip(a,0,255).astype(np.uint8)).convert('RGBA')
        frags(img,t)
        for (dur,lines),st in zip(CARDS,starts):
            lt=t-st
            if 0<lt<dur:
                k=min(1,ease(lt/.55),ease((dur-lt)/.55))
                cy=H/2-(len(lines)*40)/2+10
                text_block(img,lines,cy,k)
        arr=np.asarray(img.convert('RGB'),float)
        fin=min(1,ease(t/.8),ease((D-t)/.8))
        arr*=fin
        e.stdin.write(np.clip(arr,0,255).astype(np.uint8).tobytes())
    e.stdin.close();e.wait();print('cards ok',D)
def title():
    D=6.2;e=enc_to('title.mp4')
    lof=Image.open('/home/claude/work/lof_clean.png').convert('RGB').resize((W,int(W*560/1000)))
    base=Image.new('RGB',(W,H),(10,8,14));base.paste(lof,(0,(H-lof.height)//2))
    base=base.filter(ImageFilter.GaussianBlur(7))
    arr0=np.asarray(base,float)*.5
    for i in range(int(D*FPS)):
        t=i/FPS
        img=Image.fromarray(np.clip(arr0,0,255).astype(np.uint8)).convert('RGBA')
        k=min(1,ease(t/.8))
        d=ImageDraw.Draw(img,'RGBA')
        d.text((W/2+3,H/2-60+3),'Kuyfi Mapu',font=F(78,'SemiBold'),fill=(0,0,0,int(210*k)),anchor='mm')
        d.text((W/2,H/2-60),'Kuyfi Mapu',font=F(78,'SemiBold'),fill=(248,241,224,int(255*k)),anchor='mm')
        d.text((W/2,H/2+4),'Kewün Newen II',font=F(26),fill=(205,196,180,int(235*k)),anchor='mm')
        k2=min(1,ease((t-.9)/.8))
        d.text((W/2,H/2+66),'Ti kewün ta newen',font=F(30,'SemiBold'),fill=(255,208,88,int(255*k2)),anchor='mm')
        d.text((W/2,H/2+104),'La lengua es poder · Language is power',font=F(19),fill=(190,182,166,int(230*k2)),anchor='mm')
        d.text((W/2,H-40),'© 2026 Brandon M. A. Rogers',font=F(15),fill=(165,158,146,int(200*k2)),anchor='mm')
        arr=np.asarray(img.convert('RGB'),float)
        arr*=1-ease((t-(D-1.1))/1.0)
        e.stdin.write(np.clip(arr,0,255).astype(np.uint8).tobytes())
    e.stdin.close();e.wait();print('title ok')
if __name__=='__main__':
    if sys.argv[1]=='test':
        # one frame of each for a look
        import types
        D=sum(c[0] for c in CARDS)
        for (nm_,fn,tt) in [('c0',None,None)]:pass
        a=fogbg(2.0);img=Image.fromarray(np.clip(a,0,255).astype(np.uint8)).convert('RGBA');frags(img,2.0)
        text_block(img,CARDS[0][1],H/2-70,1.0);img.convert('RGB').save('/tmp/cd_1.png')
        a=fogbg(17.0);img=Image.fromarray(np.clip(a,0,255).astype(np.uint8)).convert('RGBA');frags(img,17.0)
        text_block(img,CARDS[3][1],H/2-30,1.0);img.convert('RGB').save('/tmp/cd_4.png')
        sys.exit()
    card0();cards();title()
