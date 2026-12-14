"""Landscape objects at 2x (Dec 13 pilot: the lof) -> src/kuyland.js (KYLAND).
Input: art/kuyfi/land_<group>.png, Gemini drawings on magenta; a group sheet holds its variants side by side (GROUPS).
Each drawing is fitted into exactly twice the box of the classic object (tools/land_boxes.json, exported from the game),
standing on the same ground line and centred the same way, so it takes the classic object's place pixel for pixel.
Usage: python3 tools/kuyfi_land.py"""
import os, sys, json, io, base64
from PIL import Image
sys.path.insert(0, os.path.dirname(__file__))
from kuyfi_sprites import key_out, largest_blob
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
SRC = os.path.join(ROOT, 'art', 'kuyfi'); OUT = os.path.join(ROOT, 'src', 'kuyland.js')
# file land_<name>.png -> the keys of its variants, left to right. A key ending in @<region> is used only in that region
# (the snowy ones of Pukem, the autumn koyam of Rimü); the plain key everywhere else.
GROUPS = {
  'tree_pewen': ['tree_pewen_0@pukem', 'tree_pewen_1@pukem', 'tree_pewen_2@pukem'], 'rock': ['rock_0@pukem', 'rock_1@pukem'], 'ruka_3x2': ['ruka_3x2@pukem'],   # the lof pilot: winter
  'tree_pewen_bare': ['tree_pewen_0', 'tree_pewen_1', 'tree_pewen_2'], 'rock_bare': ['rock_0', 'rock_1'], 'ruka_3x2_bare': ['ruka_3x2'], 'ruka_2x2': ['ruka_2x2'],
  'tree_koyam': ['tree_koyam_0', 'tree_koyam_1', 'tree_koyam_2'], 'tree_koyam_autumn': ['tree_koyam_0@rimu', 'tree_koyam_1@rimu', 'tree_koyam_2@rimu'],
  'tree_lafken': ['tree_lafken_0', 'tree_lafken_1', 'tree_lafken_2'], 'tree_mawida': ['tree_mawida_0', 'tree_mawida_1', 'tree_mawida_2'],
  'kulon': ['kulon_0', 'kulon_1'], 'pick_diwen': ['pick_diwen_0', 'pick_diwen_1'], 'board': ['board']}
BOX = json.load(open(os.path.join(HERE, 'land_boxes.json')))

def uri(im):
    b = io.BytesIO(); im.save(b, 'PNG'); return 'data:image/png;base64,' + base64.b64encode(b.getvalue()).decode()

def fit(obj, key):
    key = key.split('@')[0]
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

def berries(im):
    """maqui (Dec 14): the berries are near-black purple and vanish at game size; give them a clear purple and a
    one-pixel shine on each cluster so a player sees there is something to pick"""
    px = im.load(); w, h = im.size; mask = set()
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            if a and b > g + 6 and r >= g - 4 and (r * 3 + g * 6 + b) / 10 < 90: mask.add((x, y))
    for (x, y) in mask:
        r, g, b, a = px[x, y]; L = (r * 3 + g * 6 + b) / 10
        px[x, y] = (95, 40, 140, 255) if L > 45 else (62, 24, 96, 255)
    seen = set()
    for pt in sorted(mask, key=lambda q: (q[1], q[0])):
        if pt in seen: continue
        st = [pt]; comp = []
        while st:
            q = st.pop()
            if q in seen or q not in mask: continue
            seen.add(q); comp.append(q); x, y = q; st += [(x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)]
        if len(comp) >= 2:
            x, y = min(comp, key=lambda q: (q[1], q[0])); px[x, y] = (196, 150, 232, 255)
    return im

def main():
    data = {}
    for g, keys in GROUPS.items():
        p = os.path.join(SRC, 'land_' + g + '.png')
        if not os.path.exists(p): continue
        im = key_out(Image.open(p)); W, H = im.size; n = len(keys); cw = W // n
        for i, k in enumerate(keys):
            cell = largest_blob(im.crop((i * cw, 0, (i + 1) * cw, H))); bb = cell.getbbox()
            if not bb: print('empty', k); continue
            o = fit(cell.crop(bb), k)
            if k.startswith('kulon'): o = berries(o)
            data[k] = uri(o); print(k, 'ok')
    open(OUT, 'w', encoding='utf-8').write('/* built by tools/kuyfi_land.py from art/kuyfi/land_<name>.png: landscape objects at 2x (each exactly twice its classic canvas) */\nconst KYLAND=' + json.dumps(data, separators=(',', ':')) + ';\n')
    print('wrote', OUT, len(data), 'objects')

if __name__ == '__main__':
    main()
