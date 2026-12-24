"""Build the game from src/.
  python3 build.py           -> www/index.html  (the player version, Chrono Trigger-style)
  python3 build.py --master  -> master/index.html (testing copy: start at any region; not committed)
"""
import os,sys,subprocess,time
ROOT=os.path.dirname(os.path.abspath(__file__))
ORDER=['core1','audio','ui','spot','state','desglose','kuydesg','spr','spr2','paintbg','retro','urban','polish','maprows','maps','mapstate','weather','maplogic','cutlogic','scripts','pause','learn','waria','battle','kuygameover','kuyfi','ngoyun','kompa','arena','atlas','render','defeat','cutart','gemanim','gemini','defseq','dog','walkdata','kuywalkart','walkcyc','animdata','animwalk','fdungeon','ngwall','kuyrows','kuyart','kuyart2x','kuyowart','kuysitart','kuyfistart','kuybodyart','kuyghostart','kuyland','kuyhd','kuystage','kuyworld','kuytime','kuymore','kuytouch','kuyquest','kuywall','kuyarc2','kuysecrets','kuypanels','kuyparty','kuycine','kuylangum','kuypewun','kuyoath','kuyhybrid','kuytraf','kuyseason','kuypewun2','kuywalung2','kuyrimu2','kuywekufu','kuylof','kuypeople','kuynawel','kuyherob_data','kuyherob','kuybgs','kuyfinale','kuyhud','kuydefseq','kuyttl','kuyvortex','kuyclimbart','kuyclimb','kuycyber','kuystgo2x','kuychase','kuyextra','kuyrise','kuymetro','kuymetroart_data','kuymetroart','kuytwfoe','kuymetal','kuymenu','kuybattle2x','kuykwart','kuyclimbfight','kuyclimblive','kuycrownhead','kuyvfx','kuycore','kuyeddyart','kuyeddy','kuyheart','kuyatlas','kuyfixes','kuyisland_data','kuyko_data','kuyisland','kuyturns','kuyteach','kuykch','kuyresume','kuybossq','kuyfollow','kuybgk','kuymarks','kuylofs','kuyfeel','kuyketrawe','kuydungeons','kuycavedata','kuycaves','kuycaveart','kuycavepaint','kuyfogart','kuyfog','kuydgart','kuydec20','kuybosslv','kuymusic','kuyanimdata','kuyanim','kuybpos','kuydec20b','kuydec21','kuypinda','kuynext','kuytrafl','kuyfox','kuywenedata','kuywene','kuyroads','kuylecdata','kuykimelart','kuykimelwalk','kuychillka','kuymachi','kuydefeats','kuysouth','kuypushart','kuypush','kuyside','kuyedguide','kuyloss','kuymapartdata','kuymapart','kuymaster','boot','padnav']
MASTER='--master' in sys.argv
src=lambda f:open(os.path.join(ROOT,'src',f),encoding='utf-8').read()
try:BUILD=subprocess.run(['git','rev-parse','--short','HEAD'],cwd=ROOT,capture_output=True,text=True).stdout.strip() or time.strftime('%Y%m%d%H%M%S')
except Exception:BUILD=time.strftime('%Y%m%d%H%M%S')
BUILD+='-'+time.strftime('%Y%m%d%H%M')
js='\n'.join(src(f+'.js') for f in ORDER).replace('</script>\n</body>\n</html>\n','')
import hashlib
try:FILMV=hashlib.md5(open(os.path.join(ROOT,'www','intro.mp4'),'rb').read()).hexdigest()[:10]
except Exception:FILMV='KY_FILM_V_ID'
# Dec 18: every embedded PNG goes into the page as lossless WebP when that is smaller (the same pixels, alpha and the
# colours under it kept exactly). The sources and the art tools keep their PNGs; results are cached in .webpcache/.
def webpify(js):
    import re,base64,io
    try:from PIL import Image
    except Exception:return js
    cd=os.path.join(ROOT,'.webpcache');os.makedirs(cd,exist_ok=True);n=[0,0,0]
    def rep(m):
        b64=m.group(1);h=hashlib.md5(b64.encode()).hexdigest();f=os.path.join(cd,h+'.b64')
        if os.path.exists(f):out=open(f).read()
        else:
            try:
                im=Image.open(io.BytesIO(base64.b64decode(b64)));im.load()
                if getattr(im,'is_animated',False):out=''
                else:
                    if im.mode not in('RGBA','RGB'):im=im.convert('RGBA')
                    bb=io.BytesIO();im.save(bb,'WEBP',lossless=True,quality=100,method=4,exact=True);w=base64.b64encode(bb.getvalue()).decode()
                    out=w if len(w)<len(b64)*.95 else ''
            except Exception:out=''
            open(f,'w').write(out)
        n[0]+=1
        if out:n[1]+=len(b64)-len(out);return 'data:image/webp;base64,'+out
        return m.group(0)
    js=re.sub(r'data:image/png;base64,([A-Za-z0-9+/=]+)',rep,js)
    print('webp: %d images, %.1f MB saved'%(n[0],n[1]/1e6));return js
if '--png' not in sys.argv:js=webpify(js)
# Dec 23 (Brandon: split the art into separate files): the player version was one 52 MB page, so every fix made each player download all of
# it again. Every embedded picture now goes into www/a/<hash>.js, named after its contents: a file is downloaded once and kept until its
# pictures change (sw.js). The page keeps the code. Where one file ends and the next begins depends on the pictures themselves, so adding a
# picture changes one or two files and leaves the rest alone. The testing copy stays one file (tools/artsplit.py cuts it for the artifact).
def split_art(js):
    import re,json
    pat=re.compile(r"""(["'])(data:image/[a-z+]+;base64,[A-Za-z0-9+/=]+)\1""")
    where={};files=[[]];size=0
    for m in pat.finditer(js):
        u=m.group(2)
        if u in where:continue
        where[u]=(len(files)-1,len(files[-1]));files[-1].append(u);size+=len(u)
        if size>1800000 or(size>600000 and int(hashlib.md5(u.encode()).hexdigest(),16)%12==0):files.append([]);size=0
    if not files[-1]:files.pop()
    js2=pat.sub(lambda m:' __a%d[%d]'%where[m.group(2)],js)
    assert 'data:image/webp' not in js2,'a picture was left in the code'
    d=os.path.join(ROOT,'www','a');os.makedirs(d,exist_ok=True);names=[]
    for f in files:
        body=json.dumps(f,separators=(',',':'));h=hashlib.md5(body.encode()).hexdigest()[:12];names.append(h)
        fp=os.path.join(d,h+'.js')
        if not os.path.exists(fp):open(fp,'w',encoding='utf-8').write('__art("'+h+'",'+body+');\n')
    # the files of the version now on GitHub stay for one more build: a player may be half way through downloading it
    keep=set(names)
    old=subprocess.run(['git','show','origin/main:www/index.html'],cwd=ROOT,capture_output=True)
    if old.returncode==0:keep|=set(re.findall(r'src="a/([0-9a-f]{12})\.js"',old.stdout.decode('utf-8','replace')))
    for f in os.listdir(d):
        if f.endswith('.js') and f[:-3] not in keep:os.remove(os.path.join(d,f))
    tags='<script>window.__Al='+json.dumps(names,separators=(',',':'))+';\n'+src('artload.js')+'</script>\n'
    tags+='\n'.join('<script src="a/%s.js"></script>'%h for h in names)+'\n'
    pre='if(!__artOK())throw new Error("art files missing");\nconst '+','.join('__a%d=__A["%s"]'%(i,h) for i,h in enumerate(names))+';\n'
    print('art: %d pictures in %d files, %.1f MB; code %.1f MB'%(len(where),len(names),sum(sum(map(len,f)) for f in files)/1e6,len(js2.encode())/1e6))
    return tags,pre,js2
head=src('head.html').replace('KEWUN_BUILD_ID',BUILD).replace("window.KEWUN_BUILD=","window.KY_FILM_V='"+FILMV+"';window.KEWUN_BUILD=",1)
if MASTER:
    js='window.KEWUN_MASTER=1;window.KEWUN_BUILD="'+BUILD+'";\n'+js+'\n'+src('master.js')
    head=head.replace('<title>Kewün Newen','<title>MAESTRO · Kewün Newen',1)
    i0=head.find('<!--PWA-->');i1=head.find('<!--/PWA-->')
    if i0>=0 and i1>=0:head=head[:i0]+head[i1+len('<!--/PWA-->'):]
else:
    tags,pre,js=split_art(js)
    i=head.rindex('<script>');head=head[:i]+tags+head[i:]+pre
out=os.path.join(ROOT,'master' if MASTER else 'www')
os.makedirs(out,exist_ok=True)
open(os.path.join(out,'index.html'),'w',encoding='utf-8').write(head+js+'\n</script>\n</body>\n</html>\n')
# version.txt stays empty for good: copies installed before Dec 23 read it, and would have their old worker save the new page without its art.
# Those copies are moved over by the new worker (www/sw.js, moveOver). The build number is in build.txt.
if not MASTER:
    open(os.path.join(out,'version.txt'),'w').write('')
    open(os.path.join(out,'build.txt'),'w',encoding='utf-8').write(BUILD+'\n')
print('built',os.path.relpath(os.path.join(out,'index.html'),ROOT),BUILD)
