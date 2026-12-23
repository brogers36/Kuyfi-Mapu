#!/usr/bin/env python3
"""Builds new cards for the Coding hub job kuyfi-review (which already holds the 160 cards of Dec 14; those are not touched) with the Kuyfi Mapu Mapudungun still to be ruled on (docs/review.md), as docs/review_hub_job.json.
Sources: the tables and lines of Dec 15 on. Lines already ruled on (approved, confirmed, corrected by Brandon) are left out."""
import json,re,glob,sys
src={f:open(f,encoding='utf-8').read() for f in glob.glob('src/*.js') if not re.search(r'art\.js$|lecdata',f)}
norm=lambda s:re.sub(r'\s+',' ',s.replace('’',"'")).strip()
def where(p):
    q=norm(p).strip(' .!¡¿?…«»"')
    if len(q)<4:return None
    return [f for f,t in src.items() if q in t][:2] or None
items=[]
L=open('docs/review.md',encoding='utf-8').read().split('\n')
start=next(i for i,l in enumerate(L) if l.startswith('## Dec 15 · The opening film'))
done=re.compile(r"approved|Brandon|confirmed|\byours\b|✔|✅|✓|already in the game|ruling",re.I)
SKIP=re.compile(r"^(Your corrections|Brandon's corrections|The tower's third|The time eddy, the loop)")
sec='';hdr=None;n=0
def add(line,w,q,show):
    global n
    n+=1;items.append({'id':'r%d-%d'%(line,n),'w':norm(w),'q':q,'src':sec,'show':[s for s in show if s[1]]+[['Línea en docs/review.md',str(line)]]})
for i in range(start,len(L)):
    l=L[i]
    if re.match(r'##+ ',l): sec=re.sub(r'\s*⚠.*|, please.*|;? drafted by.*|\. ALL DRAFTS.*','',l.lstrip('# ')).strip();hdr=None;continue
    if l.startswith('|'):
        c=[re.sub(r'\*\*','',x).strip() for x in l.strip().strip('|').split('|')]
        if hdr is None: hdr=c;continue
        if set(''.join(c))<=set('-: '): continue
        if done.search(' '.join(c)): continue
        if hdr[0]=='boss': add(i+1,c[1]+' → '+c[2],'Wewpin de '+c[0],[['Dice (it says)',c[1]],['Respuesta correcta',c[2]],['Distractores',c[3]]]);continue
        add(i+1,c[0],c[1] if len(c)>1 else '',[[hdr[k] if k<len(hdr) else 'nota',c[k]] for k in range(2,len(c))]);continue
    if l.startswith(('- ','  - ')):
        t=re.sub(r'\*\*','',l.strip()[2:])
        if sec.startswith('Dec 22: machi'):
            head,_,body=t.partition(':')
            if head.startswith(('Taken from','From Map')): continue
            if head.startswith('Cultural'): add(i+1,'Decisiones culturales (machi)',body.strip(),[]);continue
            for p in re.split(r' · ',body):
                if '✅' in p or len(p.strip())<4: continue
                add(i+1,re.sub(r'\s*\((?:⚠|tañi is).*?\)','',p),'',[['Lof',head],['Nota',' '.join(re.findall(r'\(((?:⚠|tañi is).*?)\)',p))]])
            continue
        qs=re.findall(r'«([^»]{3,160})»(?:\s*\(([^)]{2,140})\))?',t)
        if '✅' in t or '✓' in t:
            if '⚠' not in t: continue
            t=t[t.index('⚠'):] ;qs=re.findall(r'«([^»]{3,160})»(?:\s*\(([^)]{2,140})\))?',t)
        if re.search(r'\((?:Brandon)',t) and '⚠' not in t and 'mine' not in t: continue
        if sec.startswith('Dec 21 (2)'): continue
        if len(qs)>=2 and '⚠' in t:
            for w,g in qs:
                if not done.search(g or ''): add(i+1,w,g or '',[['Contexto',t[:420]]])
        elif '⚠' in t or 'check' in t.lower() or 'mine' in t or '?' in t: add(i+1,(' · '.join(w for w,_ in qs[:6]) or t[:90]),t[:700],[])
DROP={'¡los wekufü se van!','mari mari.','mari mari!','chaltu may.','chaltu may!','may','petu','wirin mamüll','wewfimi pu wekufü!','wewfimu pu wekufü!','wewfimün pu wekufü!','machi pi: «...»','chaltu may! küpay tañi pu ofisa.','kütral mew...','wirin kura'}
AS={'w':'Wewfimün pu wekufü!','q':'¡Vencimos a los wekufü! (tres: con Liwen y Nawel)'}
items.append({'id':'r1039-x','src':'Dec 19 (victory line)','show':[['Contexto','Tus formas: Wewfimi (solo), Wewfimu (con Liwen). La de tres es mía.']],**AS})
def gloss(w):
    q=re.escape(norm(w).strip('«» '))
    for t in src.values():
        m=re.search(r"(['\"])"+q+r"\1\s*,\s*'((?:[^'\\]|\\.){2,160})'",t)
        if m and re.search(r'[a-záéíóúñ]{2}',m.group(2)): return m.group(2).replace("\\'","'")
    return ''
for it in items:
    if not it.get('q'): it['q']=gloss(it['w'])
items=[it for it in items if it['id']=='r1039-x' or it['w'].lower() not in DROP]
seen=set();out=[]
for it in items:
    k=(it['w'].lower(),it.get('q','')[:40])
    if k in seen: continue
    seen.add(k);out.append(it)
json.dump(out,open('docs/review_items_kuyfi_2.json','w',encoding='utf-8'),ensure_ascii=False,indent=0)
print('cards',len(out))
