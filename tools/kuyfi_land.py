"""Landscape objects at 2x (Dec 13 pilot: the lof) -> src/kuyland.js (KYLAND).
Input: art/kuyfi/land_<group>.png, Gemini drawings on magenta; a group sheet holds its variants side by side:
  land_tree_pewen.png  3 trees  -> tree_pewen_0..2
  land_rock.png        2 rocks  -> rock_0, rock_1
  land_ruka_3x2.png    1 ruka   -> ruka_3x2
Each drawing is fitted into exactly twice the box of the classic object (tools/land_boxes.json, exported from the game),
standing on the same ground line and centred the same way, so it takes the classic object's place pixel for pixel.
Usage: python3 tools/kuyfi_land.py"""
import os, sys, json, io, base64
from PIL import Image
sys.path.insert(0, os.path.dirname(__file__))
from kuyfi_sprites import key_out, largest_blob
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
SRC = os.path.join(ROOT, 'art', 'kuyfi'); OUT = os.path.join(ROOT, 'src', 'kuyland.js')
GROUPS = {'tree_pewen': ['tree_pewen_0', 'tree_pewen_1', 'tree_pewen_2'], 'rock': ['rock_0', 'rock_1'], 'ruka_3x2': ['ruka_3x2']}
BOX = json.load(open(os.path.join(HERE, 'land_boxes.json')))

def uri(im):
    b = io.BytesIO(); im.save(b, 'PNG'); return 'data:image/png;base64,' + base64.b64encode(b.getvalue()).decode()

def fit(obj, key):
    w, h, (x0, y0, x1, y1) = BOX[key]['w'], BOX[key]['h'], BOX[key]['bb']
    bw, bh = (x1 - x0) * 2, (y1 - y0) * 2
    k = min(bw / obj.width, bh / obj.height); W = max(1, round(obj.width * k)); H = max(1, round(obj.height * k))
    o = obj.resize((W, H), Image.LANCZOS); px = o.load()
    for y in range(H):
        for x in range(W):
            c = px[x, y]; px[x, y] = (c[0], c[1], c[2], 255 if c[3] > 110 else 0)
    cv = Image.new('RGBA', (w * 2, h * 2), (0, 0, 0, 0))
    cv.paste(o, (x0 * 2 + (bw - W) // 2, y1 * 2 - H), o)          # centred in the classic box, standing on its bottom line
    return cv

def main():
    data = {}
    for g, keys in GROUPS.items():
        p = os.path.join(SRC, 'land_' + g + '.png')
        if not os.path.exists(p): continue
        im = key_out(Image.open(p)); W, H = im.size; n = len(keys); cw = W // n
        for i, k in enumerate(keys):
            cell = largest_blob(im.crop((i * cw, 0, (i + 1) * cw, H))); bb = cell.getbbox()
            if not bb: print('empty', k); continue
            data[k] = uri(fit(cell.crop(bb), k)); print(k, 'ok')
    open(OUT, 'w', encoding='utf-8').write('/* built by tools/kuyfi_land.py from art/kuyfi/land_<name>.png: landscape objects at 2x (each exactly twice its classic canvas) */\nconst KYLAND=' + json.dumps(data, separators=(',', ':')) + ';\n')
    print('wrote', OUT, len(data), 'objects')

if __name__ == '__main__':
    main()
