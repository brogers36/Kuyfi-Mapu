"""Ngoyman mapu, the island that is a creature (Dec 18): Brandon's sprite on white -> the battle art.
Input : art/kuyfi/ngoyisl_src.png (on white)   Output: art/kuyfi/ngoyisl.png (cut out) and src/kuyisland_data.js
        (KYISL: the 1x frame at the battle height ET.ngoyisl.bs and the 2x frame, loaded into GEMI / GEMI2)
Usage : python3 tools/kuyfi_island.py"""
import os, io, json, base64
import numpy as np
from PIL import Image
from scipy import ndimage
HERE=os.path.dirname(os.path.abspath(__file__));ROOT=os.path.dirname(HERE)
SRC=os.path.join(ROOT,'art','kuyfi','ngoyisl_src.png');CUT=os.path.join(ROOT,'art','kuyfi','ngoyisl.png');OUT=os.path.join(ROOT,'src','kuyisland_data.js')
BS=170
def uri(im):
    b=io.BytesIO();im.save(b,'WEBP',lossless=True,method=4);return 'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
src=Image.open(SRC);A0=np.array(src.convert('RGBA'))[...,3] if src.mode=='RGBA' else None
a=np.array(src.convert('RGB')).astype(int)
white=(a.min(axis=2)>236)&((a.max(axis=2)-a.min(axis=2))<14)
lab,n=ndimage.label(white);border=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))-{0}
bg=np.isin(lab,list(border))
# soften the edge: pixels next to the background that are nearly white become half transparent
near=ndimage.binary_dilation(bg,iterations=1)&~bg
alpha=np.where(bg,0,255);alpha=np.where(near&(a.min(axis=2)>200),110,alpha)
if A0 is not None:alpha=np.minimum(alpha,A0)   # the sheet came with its own transparency
im=Image.fromarray(np.dstack([a,alpha]).astype('uint8'),'RGBA');im=im.crop(im.getbbox());im.save(CUT)
def fit(h):
    k=h/im.height;r=im.resize((max(1,round(im.width*k)),h),Image.LANCZOS);px=np.array(r);px[...,3]=np.where(px[...,3]>100,255,0);return Image.fromarray(px,'RGBA')
b1=fit(BS).transpose(Image.FLIP_LEFT_RIGHT);b2=fit(BS*2).transpose(Image.FLIP_LEFT_RIGHT)   # the battle mirrors the wekufü to face the hero: stored mirrored so it faces right
js='/* built by tools/kuyfi_island.py from art/kuyfi/ngoyisl_src.png (Brandon\'s sprite, Dec 18) */\n'
js+='const KYISL='+json.dumps({'b1':uri(b1),'b2':uri(b2),'sz':{'cw':b1.width+6,'ch':b1.height+4,'bw':b1.width,'bh':b1.height}})+';\n'
js+=("(function(){if(typeof GEMI==='undefined')return;const ld=(u,f)=>{const i=new Image();i.onload=()=>f(i);i.src=u};"
     "ld(KYISL.b1,i=>{GEMI.en.ngoyisl=i;GEMI.mp.ngoyisl=i;GEMI.mm.ngoyisl=i;GEMI.idl.ngoyisl=[i,i,i];if(typeof GEMD!=='undefined'&&GEMD.sz)GEMD.sz.ngoyisl=KYISL.sz;if(typeof gemFlush==='function')gemFlush()});"
     "if(typeof GEMI2!=='undefined')ld(KYISL.b2,i=>{GEMI2.en.ngoyisl=i;GEMI2.idl.ngoyisl=[i,i,i]})})();\n")
open(OUT,'w').write(js);print('cut',im.size,'1x',b1.size,'2x',b2.size,len(js)//1024,'KB')
