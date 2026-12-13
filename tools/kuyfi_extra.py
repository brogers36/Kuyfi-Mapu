#!/usr/bin/env python3
"""Odd pieces of art cut for the game -> src/kuyextra.js (KXE), Dec 13.
   ng_wound_strip.png: Kewün's credits figure of Fütra Ngoymatulfe, wounded (5 frames, 63 x 145, transparent; the last two
   look at you with red eyes). Cut to a battle figure (bat, two frames: eyes dim and bright) and a map figure (map).
   ng_wound_close.png: its eyes, close up (shown when it turns on you in the metro).
   docs/refs_subida/cast.png: the kuku at full size, for a clearer battle figure than her map sprite doubled."""
import os,io,base64,json
from PIL import Image
import numpy as np
R=os.path.join(os.path.dirname(__file__),'..');A=os.path.join(R,'art','kuyfi');OUT=os.path.join(R,'src','kuyextra.js')
def url(im):
    b=io.BytesIO();im.save(b,'PNG',optimize=False);return 'data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()
def small(im,h):
    w=max(1,round(im.size[0]*h/im.size[1]));im=im.convert('RGBa').resize((w,h),Image.LANCZOS).convert('RGBA');a=np.array(im)
    a[...,3]=np.where(a[...,3]>110,255,0);return Image.fromarray(a,'RGBA')
def crop(im):return im.crop(im.getchannel('A').point(lambda v:255 if v>40 else 0).getbbox())
D={}
st=Image.open(os.path.join(A,'ng_wound_strip.png')).convert('RGBA');fw=st.size[0]//5
fr=[crop(st.crop((i*fw,0,(i+1)*fw,st.size[1]))) for i in range(5)]
D['bat']=[url(small(fr[3],128)),url(small(fr[4],128))];D['map']=url(small(fr[4],44))
cl=Image.open(os.path.join(A,'ng_wound_close.png')).convert('RGBA');D['close']=url(cl)
c=Image.open(os.path.join(R,'docs','refs_subida','cast.png')).convert('RGBA');a=np.array(c)
mag=(a[...,0]>190)&(a[...,2]>190)&(a[...,1]<90);a[...,3]=np.where(mag,0,255);c=Image.fromarray(a,'RGBA').crop((1030,150,1130,295));c=crop(c)
k=small(c,54);a=np.array(k);al=a[...,3]>0;o=np.zeros_like(al)
for dx,dy in ((1,0),(-1,0),(0,1),(0,-1)):o|=np.roll(np.roll(al,dy,0),dx,1)
pad=Image.new('RGBA',(k.size[0]+2,k.size[1]+2),(0,0,0,0));pa=np.array(pad);al2=np.zeros(pa.shape[:2],bool);al2[1:-1,1:-1]=al
o2=np.zeros_like(al2)
for dx,dy in ((1,0),(-1,0),(0,1),(0,-1)):o2|=np.roll(np.roll(al2,dy,0),dx,1)
pa[o2&~al2]=(22,12,34,255);pa[1:-1,1:-1][al]=a[al];D['kuku']=url(Image.fromarray(pa,'RGBA'))   # a dark one-pixel outline: she reads against any backdrop
open(OUT,'w').write('/* built by tools/kuyfi_extra.py: the wounded Ngoymatulfe of Kewün\'s credits, and the kuku at full size */\nconst KXE='+json.dumps(D)+';\n')
print('kuyextra.js',os.path.getsize(OUT)//1024,'KB')
