#!/usr/bin/env python3
"""Draft breakdowns of the words that only Kuyfi Mapu uses (Dec 23): hand-segmented, NOT approved until Brandon says so in the Coding hub.
  python3 tools/desglose_kuyfi.py            writes docs/desglose_kuyfi.json (keeps approvals already there)
The labels are the ones of the approved Kewün list (docs/Kewun_desglose.xlsx); * marks one that is new here.
build.py adds only the approved rows (ok:1) to the player version; the master shows the rest with a warning sign."""
import json,os,re
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));OUT=os.path.join(R,'docs','desglose_kuyfi.json')
NUM=('número / terminación final de sujeto','number / final subject ending');FIN=('número / terminación final de sujeto','final subject ending')
IMP='sujeto (persona, cuando sigue un marcador de número)'
L={'n':FIN,'ün':FIN,'üy':FIN,'y':FIN,'i':FIN,'mi':NUM,'mu':NUM,'mün':NUM,'iñ':NUM,'yu':NUM,'ngu':NUM,'ngün':NUM,
 'Y':(IMP,'subject (person)'),'NGE':('imperativo, segunda persona singular','imperative, 2nd person singular'),'MU':('imperativo, segunda persona dual','imperative, 2nd person dual'),
 'MÜN':('imperativo, segunda persona plural','imperative, 2nd person plural'),'CHI':('imperativo, primera persona singular','imperative, 1st person singular'),'pe':('imperativo de tercera persona (-pe)','3rd-person imperative (-pe)'),
 'nge':('pasiva / agente','passive/agent'),'VNGE':('verbalizador','verbalizer'),'ke':('rasgo constante','constant feature'),'KE':('plural','plural'),'a':('no realizado','non-realized'),'ya':('no realizado','non-realized'),
 'tu':('verbalizador','verbalizer'),'TU':('regreso / direccional','return/directional'),'la':('negación','negation'),'no':('negación','negation'),'kil':('prohibitivo','prohibitive'),
 'le':('estativo / progresivo','stative/progressive'),'küle':('estativo / progresivo','stative/progressive'),'LE':('condicional (él, ella, ellos)','conditional (he, she, they)'),
 'fu':('impeditivo','impeditive'),'rke':('reportativo','reportative'),'ka':('transitivizador / factitivo','transitivizer/factitive'),'KA':('restitutivo / continuativo','restorative/continuative'),
 'e':('inverso (OID)','inverse'),'enew':('inverso (OID)','inverse'),'eymew':('inverso (OID)','inverse'),'eyu':('objeto directo','direct object'),'w':('reflexivo / recíproco','reflexive/reciprocal'),
 'l':('verbalizador','verbalizer'),'el':('causativo','causative'),'m':('causativo','causative'),'fi':('objeto directo (OED)','direct object'),'fiñ':('objeto directo (OED)','direct object'),'fimi':('objeto directo (OED)','direct object'),
 'pa':('hacia acá / locativo','hither/locative'),'pu':('allá (-pu-)','there (-pu-)'),'me':('hacia allá','thither'),'fe':('agentivo (el que hace la acción)','agentive (performer of the verb)'),'WE':('lugar (-we)','place (-we)'),
 'we':('persistencia','persistence'),'nie':('progresivo persistente','persistent progressive'),'chi':('adjetivizador (-chi)','adjectivizer (-chi)'),'che':('gente (-che)','person noun'),
 'fiel':('modo / nominalización','mood/nominalization'),'lu':('modo / nominalización','mood/nominalization'),'ñma':('objeto indirecto (-ñma-)','indirect object (-ñma-)'),'ye':('tener como (-ye-)','have as (-ye-)'),
 'faluw':('fingir (-faluw-)','pretend to (-faluw-)'),'MUI':('de ustedes a nosotros (-mu-)','you to us (-mu-)')}
SH={'NGE':'nge','MU':'mu','MÜN':'mün','CHI':'chi','VNGE':'nge','KE':'ke','TU':'tu','LE':'le','KA':'ka','WE':'we','MUI':'mu'}
T="""
af acabarse|to end: af-i afwey=af-we-y
afü cocerse|to be cooked: afü-y
allkü oír|to hear: allkü-fimi allkü-fiñ allkü-ke-fi allkü-tu-a-e-n
amu ir|to go: amu-CHI amu-la-ya-Y-mu amu-LE amu-le-a-n amu-le-pe amu-le-y amu-me-a-iñ amu-MU amu-MÜN amu-pe
antü sol, día|sun, day: antü-pe
are fiebre, calor|fever, heat: are-le-n
awkantu jugar|to play: awkantu-a-iñ awkantu-a-yu awkantu-ke-n
ayü gustar, querer|to like, to love: ayü-a-fu-y ayü-ke-fi-yu
challwa pescar, pez|to fish, fish: challwa-a-n
chillka escritura, carta|writing, letter: chillka-tu-a-iñ chillka-tu-WE
chong apagarse|to go out (fire): chong-i chong-ke-la-fu-y chong-ke-y chong-LE
chum hacer qué, cómo|to do what, how: chum-le-y
deuma ya; hacer|already; to make: deuma-we-y
dewma hacer|to make: dewma-fi-lu dewma-ke-fu-n
duam querer, necesitar|to want, to need: duam-fi duam-ün
dungu hablar|to speak: dungu-a-n dungu-ke-a-iñ dungu-ke-fu-y dungu-la-ya-y dungu-LE dungu-no-lu dungu-pe
ella bonito|pretty: ella-VNGE-chi?1
ellka esconder|to hide: ellka-w-a-iñ ellka-w-küle-Y-ngu
elu dar|to give: elu-a-eymew elu-a-fiñ elu-a-Y-mi
epew epew, relato|epew, tale: epew-ke-fu-y epew-ke-iñ
fem hacer así|to do so: fem-a-n fem-CHI fem-ke-y fem-ke-Y-mi fem-kil-NGE
füw hilar|to spin: füw-küle-n
i comer|to eat: i-a-iñ iyayu=i-ya-yu iyey=iy-e-y?2 iyiñ=iy-iñ
ina seguir|to follow: ina-ya-fi ina-ya-yu
kachü pasto; comer pasto|grass; to graze: kachü-ye-y?3
katrü cortar|to cut: katrü-a-iñ
kellu ayudar|to help: kellu-CHI kellu-eyu
ketra arar, sembrar|to plough, to sow: ketra-n ketra-WE
kewa pelear|to fight: kewa-ya-iñ kewa-ya-yu
kim saber|to know: kim-el-tu-a-n kim-el-tu-WE kim-e-yu?4 kim-ke-n kim-ke-no-lu kim-la-ya-y kim-nie-a-fiel kim-nie-a-yu kim-nie-la-fiñ kim-nie-Y-mi
kintu buscar|to look for: kintu-a-fiel kintu-a-iñ kintu-a-yu kintu-enew kintu-ke-y kintu-me-a-iñ kintu-NGE
kiñe uno|one: kiñe-KE
kiñew juntarse, ser uno|to come together: kiñew-ün?5
kon entrar|to enter: kon-a-n kon-la-ya-n kon-la-ya-Y-mi kon-MU kon-pa-y kon-pa-ya-fu-Y-mi kon-pa-Y-mi
koyla mentir, mentira|to lie, lie: koyla-ke-y koyla-tu-fe koyla-y
kutran enfermo, enfermedad|ill, illness: kutran-faluw-i kutran-i kutran-küle-n kutran-tu-NGE kutran-we-la-y
kuyfi antes|long ago: kuyfi-KE-che
küdaw trabajo, trabajar|work, to work: küdaw-ke-fu-iñ
küme bueno|good: küme-la-y küme-l-ka-le-a-fu-Y-mi küme-l-ka-le-y
küpa venir|to come: küpa-a-y küpa-la-Y-mi küpa-rke-y küpa-ya-iñ
kürüf viento|wind: kürüf-tu-pe
kütral fuego|fire: kütral-tu-NGE kütral-tu-pe kütral-WE
langüm matar|to kill: langüm-nge-la-ya-y
lawen remedio|medicine: lawen-tu-n lawen-tu-che-fe
leli mirar|to look at: leli-ñma-ya-fiel
lleg nacer, crecer|to be born, to grow: lleg-la-y
llüka tener miedo|to be afraid: llüka-la-iñ
lüpüm quemar|to burn: lüpüm-a-fiñ lüpüm-ke-y lüpüm-nge-chi lüpüm-we-la-y
lüy caer (hojas)|to fall (leaves): lüy-ke-y?6
mawün lluvia, llover|rain, to rain: mawün-kil-pe mawün-la-y mawün-le-y mawün-pe
mawü llover|to rain: mawü-a-ya-y?7 mawü-LE?7
miyaw andar|to go about: miyaw-ke-rke-y miyaw-ke-y
mongele vivir|to live: mongele-chi
müle estar, haber|to be, there is: müle-a-n müle-a-y müle-fu-LE müle-KA-y müle-KA-ya-yu müle-pa-n müle-Y-ngu müle-Y-ngün
mütrüm llamar|to call: mütrüm-MUI-iñ mütrüm-ün
nentu sacar|to take out: nentu-y nentu-yu
nepe despertar|to wake: nepe-a-n nepe-a-Y-mi
neyen aliento, respirar|breath, to breathe: neyen-tu-kil-NGE
nge ser, haber|to be, there is: nge-iñ nge-ke-la-y ngenean=nge-ne-a-n?8 nge-Y-mün
ngilla comprar|to buy: ngilla-la-yu ngilla-Y-mi
ngillatu pedir, rogar|to ask, to pray: ngillatu-ke-n ngillatu-la-Y-mi
ngoy olvidar|to forget: ngoy-a-Y-mi
ngoyma olvidar|to forget: ngoyma-fi ngoyma-fiñ ngoyma-ke-lu ngoyma-la-ya-n ngoyma-ya-Y-mi
ngülam aconsejar|to advise: ngülam-ke-fi?9
ngünen engaño, engañar|deceit, to deceive: ngünen-ma-y?10
ngüreka tejer|to weave: ngüreka-ke-y
ngüñü tener hambre|to be hungry: ngüñü-a-Y-mün ngüñü-la-ya-iñ ngüñü-la-ya-y
nie tener|to have: nie-rke-y
nü tomar, agarrar|to take, to grasp: nü-nge-la-y
nütram conversación|conversation: nütram-ka-ke-y nütram-ka-la-ya-y nütram-ka-ya-yu
pali bola del palin|palin ball: pali-fe
pe ver|to see: pe-fi-ngu pe-nge-ke-la-y pe-nge-n pe-nge-NGE pe-nge-nge-y?11 pe-nge-pe pe-nge-we-la-y pe-w-a-iñ
pengel mostrar|to show: pengel-e-n
pewma soñar, sueño|to dream, dream: pewma-n pewma-we-la-n
pichi pequeño|small: pichi-ke-y?12
pi decir|to say: pi-ke-enew pi-NGE pi-nge-ke-n pi-ngu pi-pe
pire nieve, nevar|snow, to snow: pire-ke-y pire-pe
puru bailar|to dance: puru-ke-y
puw llegar (allá)|to arrive (there): puw-we-y
püna pegarse|to stick: püna-le-y
püra subir|to climb: püra-ke-fu-y püra-n püra-we-la-y püra-ya-yu
pürümpürüm rápido (reduplicado)|quickly (reduplicated): pürümpürüm-ke-y
pütu beber, tomar|to drink: pütu-a-n pütu-a-Y-mi
rakiduam pensar, pensamiento|to think, thought: rakiduam-fiel rakiduam-ke-y
ramtu preguntar|to ask: ramtu-a-eyu
rewrew juntar en un rewe|to gather at a rewe: rewrew-nge-pe?13
rungküm enterrar|to bury: rungküm-fiñ rungküm-i
rupa pasar|to pass, to happen: rupa-y
trafkin trocar|to barter: trafkin-tu-a-iñ trafkin-tu-fe trafkin-tu-ke-y trafkin-tu-WE
tralka trueno|thunder: tralka-tu-n?14
trangliñ escarcha, helar|frost, to freeze: trangliñ-ke-y
trarü atar|to tie: trarü-nge-y
trawatraw pegar, dar golpes|to beat: trawatraw-nge-ke-y
trawü juntarse|to gather: trawü-a-iñ trawü-a-yu trawü-iñ trawü-ke-fu-y trawü-ke-y trawü-LE trawü-y
trem crecer|to grow: trem-fu-y
trepe despertar|to wake: trepe-ke-y
tripa salir|to go out: tripa-la-ya-n tripa-pa-NGE
trül trillar|to thresh: trül-ke-y
tuku poner|to put: tuku-ka-WE
tukulpa recordar|to remember: tukulpa-la-ya-y tukulpa-n
umaw sueño, dormir|sleep, to sleep: umaw-ke-y umaw-tu-a-Y-mi umaw-tu-ke-y
waria ciudad|city: waria-che
wef aparecer|to appear: wef-ün
wenüy amigo|friend: wenüy-ye-a-iñ
wew ganar, vencer|to win, to defeat: wew-fimi wew-fi-mu wew-fi-mün
wewpi hacer un discurso|to make a speech: wewpi-n
weycha pelear|to fight: weycha-yu
weñe robar|to steal: weñe-a-fiñ weñe-fe weñe-ke-y
wirar gritar|to shout: wirar-ke-y
wirarü gritar|to shout: wirarü-ke-y
wirin escribir, rayar|to write, to draw lines: wirin-tu-nge-chi
witra levantarse, estar de pie|to get up, to stand: witra-ke-y witra-la-y witra-le-y witra-NGE
wiño volver|to return: wiño-ke-y wiño-la-ya-y wiño-TU-a-n wiño-TU-a-yu wiño-TU-ke-y wiño-TU-la-ya-Y-mi wiño-TU-y wiño-TU-Y-mi
wütre frío, tener frío|cold, to be cold: wütre-kil-NGE
wüño volver|to return: wüño-ke-y wüño-la-y wüño-MU
ye llevar|to carry: ye-nie-y ye-pe-fi?15 ye-ñma-rke-enew
ñam perderse|to get lost: ñam-a-ya-y?7 ñam-fu-y ñam-küle-lu ñam-la-n ñam-la-y ñam-la-ya-y ñam-lu ñam-üy
ülkantu cantar|to sing: ülkantu-a-iñ ülkantu-a-yu ülkantu-ke-n ülkantu-la-ya-y
ürkütu descansar|to rest: ürkütu-a-n
ütrüftu tirar, lanzar|to throw: ütrüftu-n
üy encenderse|to be lit: üy-küle-y
üyüm encender|to light: üyüm-a-yu
"""
Q={'1':'¿ella-nge-chi, o una sola pieza con -ngechi?','2':'La -e- no la sé explicar: ¿i-y-e-y, o debe ser «iy»?','3':'¿kachü-ye-y, o debe ser «kachüy»?','4':'«Los dos sabemos» en el juego: ¿debe ser «kimyu»?','5':'¿kiñe-w-ün (uno + reflexivo)?',
'6':'Raíz dudosa: ¿lüy- «caer (hojas)»?','7':'¿Por qué -a-ya-y y no solo -a-y? ¿Y mawü- en vez de mawün-?','8':'No sé qué es -ne-: ¿debe ser «ngean»?','9':'En el juego: «hace ese nudo». La raíz no calza con «aconsejar».','10':'¿ngünen-ma-y (experimentante) o ngünen-ñma-y?',
'11':'¿pe-nge-nge-y o pengen-nge-y («ser visible»)?','12':'pichi-ke-y: ¿así, o pichi-nge-ke-y?','13':'Glosa de la raíz por confirmar.','14':'En el juego: «lo enterré junto al…». Revisar qué forma es.','15':'¿ye-pe-fi con proximidad (-pe-)?'}
def rows():
    out=[]
    for ln in T.strip().split('\n'):
        head,forms=ln.split(': ',1);root,gl=head.split(' ',1);es,en=gl.split('|')
        for f in forms.split():
            f,_,q=f.partition('?');key,eq,seg=f.partition('=');seg=seg if eq else f
            P=seg.split('-');sh=[SH.get(p,'y' if p=='Y' else p) for p in P]
            w=''.join(sh)
            if eq:
                assert key==w,(key,w)
            m=[];note=Q.get(q,'')
            for p in P[1:]:
                if p=='pe' and q=='15':lab=('proximidad','proximity')
                elif p=='ma':lab=('experimentante / objeto oblicuo','experiencer / oblique object')
                elif p=='ne':lab=('?','?')
                else:lab=L[p]
                m.append(list(lab))
            out.append({'w':w,'p':sh,'r':[es,en],'m':m,'ok':0,'note':note})
    return out
if __name__=='__main__':
    old={r['w']:r for r in json.load(open(OUT,encoding='utf-8'))} if os.path.exists(OUT) else {}
    r=[old[x['w']] if old.get(x['w'],{}).get('ok') else x for x in rows()]
    assert len({x['w'] for x in r})==len(r),[x['w'] for x in r if sum(y['w']==x['w'] for y in r)>1]
    D={x['w']:{'p':x['p'],'r':x['r'],'m':x['m'],'ok':x['ok']} for x in r}
    open(os.path.join(R,'src','kuydesg.js'),'w',encoding='utf-8').write('''/* generated by tools/desglose_kuyfi.py from docs/desglose_kuyfi.json; do not edit by hand. Rows with ok:0 show only in the master, with a warning sign. */
{const K='''+json.dumps(D,ensure_ascii=False,separators=(',',':'))+''';for(const w in K)if(!DESG[w])DESG[w]=K[w];
/* Kewün writes the endings with i (amuimi, amuingu); Kuyfi still writes y: an approved word is found under both spellings (Dec 23) */
for(const w of Object.keys(DESG)){const d=DESG[w],n=d.p.length;if(n<3||d.p[n-2]!=='i'||!/[aeouü]i(mi|mu|mün|ngu|ngün)$/.test(w))continue;
  const v=w.replace(/i(mi|mu|mün|ngu|ngün)$/,'y$1');if(!DESG[v]||!DESG[v].ok)DESG[v]=Object.assign({},d,{p:d.p.slice(0,-2).concat(['y',d.p[n-1]])})}}
''');json.dump(r,open(OUT,'w',encoding='utf-8'),ensure_ascii=False,indent=0);print(len(r),'words,',sum(x['ok'] for x in r),'approved,',sum(bool(x['note']) for x in r),'with a doubt')
