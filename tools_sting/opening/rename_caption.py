"""Dec 23, 2026: the opening's caption «Welu Ngoymatulfe feychi...» with the villain's new name (Ngoymalchefe), written over
the finished film: the old line is filled in from around it and the new one set in the same font, place and fade. Sound untouched.
film2.py already carries the new text for the next full render. usage: python3 rename_caption.py in.mp4 out.mp4 [preview_frame ...]"""
import sys,subprocess,numpy as np,cv2
from PIL import Image,ImageDraw,ImageFont
W,H,FPS=1280,720,30
F=ImageFont.truetype('/usr/share/fonts/truetype/google-fonts/ofl/gelasio/Gelasio[wght].ttf',32);F.set_variation_by_name('Bold')
OLD,NEW='Welu Ngoymatulfe feychi kimniefilu kimtukefi:','Welu Ngoymalchefe feychi kimniefilu kimtukefi:'
Y=H*.48-88+20+44;FILL=np.array((243,234,210.))
def layer(t,dx=0,dy=0,sw=0):
    m=Image.new('L',(W,H),0);ImageDraw.Draw(m).text((W/2+dx,Y+dy),t,font=F,fill=255,anchor='mm',stroke_width=sw);return np.asarray(m,np.float32)/255
core=layer(OLD)>.95;hole=cv2.dilate((np.maximum(layer(OLD,0,0,1),layer(OLD,2,2,1))>.02).astype(np.uint8),np.ones((3,3),np.uint8))
nt,ns=layer(NEW)[...,None],layer(NEW,2,2)[...,None]
y0,y1=int(Y-34),int(Y+34)
def render(fi,img):
    if not 1576<=fi<1840:return img   # the frames of this card
    c=img.copy();c[y0:y1]=cv2.inpaint(img[y0:y1],hole[y0:y1],4,cv2.INPAINT_TELEA)
    a=img[core].astype(np.float32).mean(0);b=c[core].astype(np.float32).mean(0);al=float(np.clip(((a-b)/(FILL-b)).mean(),0,1))
    if al<.03:return img
    # only the caption itself: the letters must stand out from the gaps between them
    f=c.astype(np.float32);f=f*(1-ns*al*.9);f=f*(1-nt*al)+FILL*nt*al
    return np.clip(f,0,255).astype(np.uint8)
def frames(src):
    p=subprocess.Popen(['ffmpeg','-v','error','-i',src,'-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
    while True:
        b=p.stdout.read(W*H*3)
        if len(b)<W*H*3:return
        yield np.frombuffer(b,np.uint8).reshape(H,W,3)
if __name__=='__main__':
    src,out,prev=sys.argv[1],sys.argv[2],[int(x) for x in sys.argv[3:]]
    if prev:
        for fi,f in enumerate(frames(src)):
            if fi in prev:Image.fromarray(render(fi,f)).save('/tmp/rv/ky_%04d.png'%fi)
            if fi>=max(prev):break
        sys.exit()
    enc=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','%dx%d'%(W,H),'-r',str(FPS),'-i','-','-i',src,'-map','0:v','-map','1:a','-c:v','libx264','-preset','veryfast','-crf','21','-pix_fmt','yuv420p','-c:a','copy','-movflags','+faststart',out],stdin=subprocess.PIPE)
    n=0
    for fi,f in enumerate(frames(src)):enc.stdin.write(np.ascontiguousarray(render(fi,f)).tobytes());n+=1
    enc.stdin.close();enc.wait();print('frames',n)
