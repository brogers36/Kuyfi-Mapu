"""The things you push, in Gemini's drawings (Dec 23) -> src/kuypushart.js (KPA). Input art/kuyfi/push_stones_1.png and _2.png, 2 x 2 cells on
magenta, from docs/Kuyfi_Mapu_push_stones_Gemini.docx. Sized in map pixels x2. Usage: python3 -I tools/kuyfi_push.py"""
import os, sys, io, json, base64
from PIL import Image, ImageEnhance
HERE=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,HERE)
import kuyfi_sprites as KS
ROOT=os.path.dirname(HERE); SRC=os.path.join(ROOT,'art','kuyfi')
SHEETS={'push_stones_1':[('mount',16),('ice',16),('ash',16),('fire',16)],'push_stones_2':[('worn',15),('log',15),('gnaw',15),('sack',16)]}
out={}
for f,names in SHEETS.items():
    im=KS.key_out(Image.open(os.path.join(SRC,f+'.png'))); w,h=im.size
    for i,(k,wd) in enumerate(names):
        c=im.crop(((i%2)*w//2,(i//2)*h//2,(i%2+1)*w//2,(i//2+1)*h//2)); c=c.crop(c.getbbox())
        r=KS.crisp(c.resize((wd*2,round(c.height*wd*2/c.width)),Image.LANCZOS))
        if k=='ice':   # it sank into the grey floor of the ice cave: a little lighter and bluer
            a=r.getchannel('A'); r=ImageEnhance.Color(ImageEnhance.Brightness(r.convert('RGB')).enhance(1.22)).enhance(1.6).convert('RGBA'); r.putalpha(a)
        if k=='ash':   # too close to the dark ashy floor: lighter (Brandon, Dec 23)
            a=r.getchannel('A'); r=ImageEnhance.Brightness(r.convert('RGB')).enhance(1.55).convert('RGBA'); r.putalpha(a)
        b=io.BytesIO(); r.save(b,'WEBP',lossless=True,method=4)
        out[k]=['data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode(),r.width/2,r.height/2]; print(k,c.size,r.size)
open(os.path.join(ROOT,'src','kuypushart.js'),'w').write('/* the things you push, drawn by Gemini (tools/kuyfi_push.py) */\nconst KPA='+json.dumps(out)+';\n')
