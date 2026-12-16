"""Seated sheets at 2x (Dec 16) -> src/kuysitart.js (KYSIT).
Input: art/kuyfi/sit_<look>.png, Gemini sheets of 2 columns x 3 rows on magenta: row 1 seated facing the viewer (down),
row 2 facing LEFT, row 3 facing away (up); column 1 at rest, column 2 the idle (a nod). The figure includes its stool.
One scale per sheet: the seated front frame is SEAT x the look's standing 2x height (the stool's feet on the ground line).
Usage: python3 tools/kuyfi_sit.py [look ...]"""
import os, sys, json, io, base64
from PIL import Image
sys.path.insert(0, os.path.dirname(__file__))
from kuyfi_sprites import key_out, largest_blob
from kuyfi_ow import uri, crisp
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
SRC = os.path.join(ROOT, 'art', 'kuyfi'); OUT = os.path.join(ROOT, 'src', 'kuysitart.js')
SEAT = 0.8; STAND = {'elder': 64}
def sheet(path, target):
    im = key_out(Image.open(path)); w, h = im.size; cw, ch = w // 2, h // 3
    cells = [[largest_blob(im.crop((c * cw, r * ch, (c + 1) * cw, (r + 1) * ch))) for c in range(2)] for r in range(3)]
    bbs = [[cl.getbbox() for cl in row] for row in cells]
    k = target / (bbs[0][0][3] - bbs[0][0][1]); out = {}
    for r, d in enumerate(['down', 'left', 'up']):
        x0 = min(b[0] for b in bbs[r]); y0 = min(b[1] for b in bbs[r]); x1 = max(b[2] for b in bbs[r]); y1 = max(b[3] for b in bbs[r])
        out[d] = [uri(crisp(cl.crop((x0, y0, x1, y1)).resize((max(1, round((x1 - x0) * k)), max(1, round((y1 - y0) * k))), Image.LANCZOS))) for cl in cells[r]]
    return out
def main(looks):
    data = {}
    if os.path.exists(OUT):
        s = open(OUT, encoding='utf-8').read(); data, _ = json.JSONDecoder().raw_decode(s[s.index('{'):])
    if not looks: looks = sorted(f[4:-4] for f in os.listdir(SRC) if f.startswith('sit_') and f.endswith('.png'))
    for lk in looks:
        data[lk] = sheet(os.path.join(SRC, 'sit_' + lk + '.png'), round(STAND.get(lk, 64) * SEAT)); print(lk, 'ok')
    open(OUT, 'w', encoding='utf-8').write('/* built by tools/kuyfi_sit.py from art/kuyfi/sit_<look>.png: seated NPCs at 2x (down / left / up; rest, nod) */\nconst KYSIT=' + json.dumps(data, separators=(',', ':')) + ';\n')
    print('wrote', OUT, len(data), 'looks')
if __name__ == '__main__': main(sys.argv[1:])
