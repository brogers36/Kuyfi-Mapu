/* ============================================================
   KUYFI MAPU: MORE MAPUDUNGUN (Dec 22, Brandon: "more mapudungun lessons and learning throughout via npc conversations, trawun
   lessons, Mapudungun engraved walls in caves or inside rukas ... a side quest where they have to reassemble a grammar book with a
   given number of chapters. Each time they find a new chapter, it's a new lesson (perhaps taken from the other app
   Mapudunguke[a]iñ). Once they assemble the book, they get a special item or a bonus party member called simply
   'kimeltuchefe' that can help them in battle").
   Words, glosses and wrong answers come from Mapudungukeaiñ (src/kuylecdata.js, made by tools/kuyfi_lecciones.js); the
   explanations are its rules, shortened.
     KIMELTUWE CHILLKA  the Kimeltuchefe of Pukem lof lost the book of the lof to the fog: eight loose leaves, two a season (the
                        last ones, in autumn, in lands of winter and spring). Each leaf is a lesson; the eight go into the Chillka of
                        the menu. Sewing them back asks one thing of each; then the Kimeltuchefe walks with you.
     THE KIMELTUCHEFE   a turn of her own in battle, at the back where the wekufü do not reach: Kimeltun (a question from the
                        book: right, it hits all of them and gives newen) and Tukulpan (heals and brings back swallowed words).
                        In today's lof, the eddy and Santiago she cannot come; the book itself takes her turn.
     WIRIN              ten carved lessons: one in each cave, two in rukas.
     TRAWÜN             a second lesson in four of the trawün (one of them new, in Trafkintuwe's ruka of the lonko).
     NÜTRAM             six people who strike up a conversation, twice each: once when you meet, again when the season has turned.
   ============================================================ */
const KCH_T={
 puke:{mt:'pu · -ke',t:['Uno o varios','One or several'],l:[['Un sustantivo solo no dice cuántos hay: «che» es persona o gente. «Pu» delante dice que son varios, sobre todo con personas: pu che, pu lamngen.','A noun alone does not say how many: «che» is a person or people. «Pu» in front says there are several, above all with people: pu che, pu lamngen.'],['«-ke» va en adjetivos y números, «cada uno, varios»: kümeke che, gente buena; kiñeke che, algunas personas.','«-ke» goes on adjectives and numbers, "each one, several": kümeke che, good people; kiñeke che, some people.']]},
 am:{mt:'am?',t:['Preguntar con am','Asking with am'],l:[['«Am» acompaña muchas preguntas. Se usa cuando ya sabes algo y quieres un dato más preciso, o para mostrar sorpresa.','«Am» goes with many questions. You use it when you already know something and want a more precise answer, or to show surprise.'],['Va después de la palabra para preguntar (chem am, chew am) o al final (Chumlefuymi am?). Se parece a «pues», «entonces».','It follows the question word (chem am, chew am) or comes at the end (Chumlefuymi am?). It is close to "so...?", "then...?".']]},
 derive:{mt:'ruka → rukan',t:['Un nombre se vuelve verbo','A noun becomes a verb'],l:[['Con «-n» (tras consonante, «-ün») se hace lo que el nombre dice: ruka, casa; rukan, hacer una casa.','With «-n» (after a consonant, «-ün») you make what the noun says: ruka, house; rukan, to build a house.'],['Con «-tun» se come o se usa: kofken es hacer pan; kofketun, comer pan.','With «-tun» you eat it or use it: kofken is to make bread; kofketun, to eat bread.']]},
 fe:{mt:'-fe',t:['El que lo hace','The one who does it'],l:[['«-fe» nombra a quien hace algo por oficio o costumbre: wewpife, orador; weñefe, ladrón.','«-fe» names the one who does something as a trade or a habit: wewpife, orator; weñefe, thief.'],['Con «-che-» (gente) antes, lo hace a otras personas: lawentuchefe, quien da remedios a la gente; kimeltuchefe, quien enseña.','With «-che-» (people) before it, it is done for others: lawentuchefe, who gives people remedies; kimeltuchefe, who teaches.']]},
 we:{mt:'-we',t:['El lugar o el medio','The place or the means'],l:[['«-we» nombra el lugar donde se hace algo, o aquello con que se hace: paliwe, cancha de palin; trariwe, faja, lo que amarra.','«-we» names the place where something is done, or what it is done with: paliwe, palin field; trariwe, sash, what ties.'],['Compara: ngillatun, la rogativa; ngillatufe, quien la hace; ngillatuwe, el lugar.','Compare: ngillatun, the prayer; ngillatufe, who leads it; ngillatuwe, the place.']]},
 kiaw:{mt:'-(k)iaw-',t:['Andar haciendo','Going about doing'],l:[['«-(k)iaw-» dice que algo se hace andando de un lado a otro, sin rumbo fijo: lefkiawi, anda corriendo; küdawkiawi, anda trabajando.','«-(k)iaw-» says something is done while going from place to place, with no fixed direction: lefkiawi, goes running around; küdawkiawi, goes about working.'],['Después de vocal es «-yaw-»: trekayawi, pasea. Viene de miawün, andar.','After a vowel it is «-yaw-»: trekayawi, walks around. It comes from miawün, to go about.']]},
 inv:{mt:'-e-...-ew',t:['Cuando me lo hacen a mí','When it is done to me'],l:[['Si otra persona actúa sobre mí o sobre ti, el verbo se da vuelta: peenew, me vio; peeymew, te vio.','If someone else acts on me or on you, the verb turns around: peenew, she saw me; peeymew, she saw you.'],['Con «-fi-» es al revés, actúas tú sobre otro: pefiñ, lo vi.','With «-fi-» it is the other way, you act on someone: pefiñ, I saw it.']]},
 ael:{mt:'ñi ... -ael',t:['Para que..., quiero que...','So that..., I want you to...'],l:[['Un posesivo y un verbo con «-ael» hablan de lo que todavía no pasa: un propósito, un deseo, una obligación. El posesivo dice quién lo hace.','A possessive and a verb with «-ael» speak of what has not happened yet: a purpose, a wish, an obligation. The possessive says who does it.'],['Müley mi amuael: tienes que ir. Ayün mi küpayael: quiero que vengas.','Müley mi amuael: you have to go. Ayün mi küpayael: I want you to come.']]},
 pu:{mt:'-pu-',t:['Allá','Over there'],l:[['«-pu-» dice que algo pasa allá, lejos de quien habla: konpuy, entró allá. «-pa-» es hacia acá: konpay, entró acá.','«-pu-» says something happens over there, away from the speaker: konpuy, went in over there. «-pa-» is toward here: konpay, came in.']]},
 compu:{mt:'lef + kon',t:['Dos verbos en uno','Two verbs in one'],l:[['Dos raíces se unen y las terminaciones van solo al final. La primera dice cómo; la segunda, hacia dónde: lef, correr, y kon, entrar: lefkonün, entrar corriendo.','Two roots join and the endings go only at the end. The first says how; the second, where to: lef, run, and kon, enter: lefkonün, to run in.']]},
 redup:{mt:'ngüma-ngüma-',t:['La raíz dos veces','The root twice'],l:[['Repetir la raíz dice que algo se repite o sigue y sigue: tripay, salió; tripatripangi, salía y salía.','Repeating the root says something repeats or goes on and on: tripay, it came out; tripatripangi, it kept coming out.']]},
 kantu:{mt:'-kantu- · -faluw-',t:['De juego, o para engañar','In play, or to deceive'],l:[['«-kantu-» es de juego, y todos lo saben: feypikantuy, lo dijo en broma. «-faluw-» es fingir para que otros lo crean: kutranfaluwi, se hizo el enfermo.','«-kantu-» is in play, and everyone knows it: feypikantuy, said it as a joke. «-faluw-» is pretending so that others believe it: kutranfaluwi, pretended to be ill.']]},
 rpu:{mt:'-rpa- · -rpu-',t:['De paso','On the way'],l:[['«-rpa-» es de paso, viniendo hacia acá: yerpay, pasó a buscarlo. «-rpu-» es de paso, yendo hacia allá, y a menudo «llegar a»: felerpuy, resultó así.','«-rpa-» is in passing, on the way here: yerpay, stopped by to fetch it. «-rpu-» is in passing, on the way there, and often "end up": felerpuy, it turned out that way.']]},
 nma:{mt:'-ñma-',t:['A alguien le afecta','Someone is affected'],l:[['«-ñma-» agrega a la persona afectada, la dueña de lo que se nombra: nentungen, me sacaron a mí; nentuñmangen, me lo sacaron.','«-ñma-» adds the person affected, whose thing it is: nentungen, they took me out; nentuñmangen, they took it from me.']]},
 fule:{mt:'-fu-l-',t:['Si fuera, si hubiera','If it were, if it had been'],l:[['«-l-» pone una condición: müleli, si estoy. Con «-fu-» delante, la condición no es real o ya pasó: niefuli, si tuviera; kimnofuli, si no supiera.','«-l-» sets a condition: müleli, if I am there. With «-fu-» before it, the condition is not real or is already past: niefuli, if I had; kimnofuli, if I did not know.']]},
 kilno:{mt:'-la- · -kil- · -no-',t:['Tres maneras de decir no','Three ways to say no'],l:[['«-la-» niega lo que se cuenta: amulay, no fue. «-kil-» prohíbe: amukilnge, no vayas. «-no-» niega en las formas de «el que», «si» y «lo que»: kimnolu, el que no sabe.','«-la-» denies what is told: amulay, did not go. «-kil-» forbids: amukilnge, do not go. «-no-» denies in the forms for "the one who", "if" and "what": kimnolu, the one who does not know.']]},
 pl3:{mt:'(-ngün)',t:['Ellos, sin decirlo dos veces','They, without saying it twice'],l:[['Si ya se ve que son varios, por «pu» o por «kom», lo normal es dejar el verbo sin «-ngün»: nütramkay ta pu wentru, conversan los hombres. Con «-ngün» también es correcto.','If it is already clear there are several, from «pu» or «kom», the verb is normally left without «-ngün»: nütramkay ta pu wentru, the men talk. With «-ngün» it is also correct.']]},
 lu:{mt:'-lu',t:['El que..., cuando...','The one who..., when...'],l:[['«-lu» nombra a quien hace algo: kimlu, el que sabe; nielu, el que tiene. También dice cuándo: akulu, cuando llegó. Se niega con «-no-»: kimnolu.','«-lu» names the one who does something: kimlu, the one who knows; nielu, the one who has. It also says when: akulu, when she arrived. It is denied with «-no-»: kimnolu.']]},
 fu:{mt:'-fu-',t:['Lo hizo, pero...','It happened, but...'],l:[['«-fu-» dice que algo pasó, pero no resultó como se esperaba; muchas veces sigue «welu», pero.','«-fu-» says something happened but did not turn out as expected; often «welu», but, comes next.'],['Con algo que dura, dice que ya terminó: mülefuy, había y ya no hay.','With something lasting, it says it is over: mülefuy, there was and there no longer is.']]},
 amlu:{mt:'am ... -lu',t:['Como..., ya que...','Since..., as...'],l:[['En una pregunta, «am» pide precisión. Junto a un verbo en «-lu» da la causa: iñchiñ am kimnolu, como nosotros no sabemos.','In a question, «am» asks for precision. With a verb in «-lu» it gives the cause: iñchiñ am kimnolu, since we do not know.']]},
 verbal:{mt:'küme → kümey',t:['Casi todo puede ser verbo','Almost anything can be a verb'],l:[['Adjetivo y persona, sin más: küme, bueno; kümey, es bueno. Nombre y «-nge-», ser: machi; machingen, soy machi.','Adjective plus person, nothing else: küme, good; kümey, it is good. Noun plus «-nge-», to be: machi; machingen, I am a machi.'],['Nombre y «-tu-», comer o usar: ilo, carne; ilotun, comer carne.','Noun plus «-tu-», to eat or use: ilo, meat; ilotun, to eat meat.']]},
 dm:{mt:'nga · may · ta · chi · kay',t:['Las palabritas que guían la conversación','The little words that guide a conversation'],l:[['«Nga» recuerda algo pasado, a menudo con pena. «May» busca un sí o suaviza una orden. «Ta» señala algo que ya sabes. «Chi» expresa duda. «Kay» contrasta o propone: eymi kay?, ¿y tú?','«Nga» recalls something past, often with sorrow. «May» invites a yes or softens a command. «Ta» points to something you already know. «Chi» expresses doubt. «Kay» contrasts or proposes: eymi kay?, and you?']]}};
const kchGl=(k,f)=>{const g=KYLEC[k].G[f];return g&&!/\*/.test(g[0])?g:null};
/* a question from a set: r = one row [form, wrong forms]; dir 0 asks what it means, dir 1 asks how to say it */
function kchQ(k,r,dir){const en=S.gloss==='en',i=en?1:0;
  if(r.length===4){const o=kyShuf([r[1]].concat(kyShuf(['nga','may','ta','chi','kay','am'].filter(x=>x!==r[1]&&!(r[1]==='ta'&&x==='nga'))).slice(0,2)));return{q:{m:r[0],es:r[2],en:r[3]},o,a:r[1],show:L('',r[0].replace('___',r[1]),r[2],r[3])}}
  const g=KYLEC[k].G[r[0]],wr=r[1].filter(w=>w!==r[0]),wg=wr.filter(w=>kchGl(k,w)&&kchGl(k,w)[i]!==g[i]);if(wg.length<2)dir=1;if(/ .* /.test(r[0]))dir=0;
  const show=L('',r[0],g[0],g[1]);
  if(!dir)return{q:{m:r[0],es:'¿Qué significa?',en:'What does it mean?'},o:kyShuf([g[i]].concat(wg.slice(0,2).map(w=>kchGl(k,w)[i]))),a:g[i],show};
  return{q:{m:'___',es:'¿Cómo se dice «'+g[0]+'»?',en:'How do you say "'+g[1]+'"?'},o:kyShuf([r[0]].concat(wr.slice(0,2))),a:r[0],show}}
const kchRows=k=>kyShuf((k==='dm'?KYLEC.dm.S.filter(r=>!/^___/.test(r[0])):KYLEC[k].L.filter(r=>kchGl(k,r[0]))).slice());
/* n questions; a wrong one shows the answer and comes back at the end */
function kchAsk(k,n,who,cb){const q=kchRows(k).slice(0,n).map((r,i)=>[r,i%2]);let ok=0;
  (function go(){if(!q.length)return cb(ok);const [r,d]=q.shift(),Q=kchQ(k,r,d);
    choose(Q.q,Q.o.map(x=>({m:x,v:x})),v=>{if(v==null){q.unshift([r,d]);return go()}const good=v===Q.a;try{track('kimeltun: '+KCH_T[k].mt,good,Q.q,Q.o,Q.a)}catch(e){}
      if(good){ok++;sfx('ok');return go()}
      sfx('bad');q.push([r,d]);say([L(who,'Feyngelay.','Todavía no. Mira:','Not yet. Look:'),Q.show],go)},false,false)})()}
const kchLines=k=>KCH_T[k].l.map(x=>N(x[0],x[1]));
const kchEx=(k,n)=>k==='dm'?KYLEC.dm.S.slice(0,n).map(r=>L('',r[0].replace('___',r[1]),r[2],r[3])):KYLEC[k].L.filter(r=>kchGl(k,r[0])).slice(0,n).map(r=>L('',r[0],...KYLEC[k].G[r[0]]));
function kchLesson(k,who,n,cb){say([L('',KCH_T[k].mt,KCH_T[k].t[0],KCH_T[k].t[1])].concat(kchLines(k),kchEx(k,3)),()=>kchAsk(k,n,who,cb))}

/* ============================================================ the grammar book ============================================================ */
const KLB=[
 {k:'puke',map:'k_lafken',at:[30,1],req:'ky_ifun',es:'Una hoja voló hasta la orilla del lago helado, en invierno, al fondo, por el lado del este.',en:'A leaf blew to the far shore of the frozen lake, in winter, along the east side.'},
 {k:'am',map:'k_kmawida',at:[24,6],req:'kq_arc2',es:'Una hoja quedó en el monte oscuro, más arriba del paso.',en:'A leaf was left in the dark forest, above the pass.'},
 {k:'derive',map:'kv_menoko',at:[31,11],req:'ky_pewun',es:'Una hoja se posó al fondo del humedal de la primavera, en la orilla del sur.',en:'A leaf settled deep in the spring wetland, on the south shore.'},
 {k:'fe',map:'kf_rayen',at:[30,6],req:'ky_traf',es:'Una hoja anda entre las flores, al norte de Trafkintuwe.',en:'A leaf is among the flowers, north of Trafkintuwe.'},
 {k:'we',map:'kw_manke',at:[30,8],req:'ky_walung1_done',es:'Una hoja llegó a la roca del cóndor, en el verano.',en:'A leaf reached the condor\'s rock, in summer.'},
 {k:'kiaw',map:'k_lil',at:[2,8],req:'ky_walung1_done',es:'El viento del verano llevó una hoja al roquerío de Lil; desde el llano seco hay un camino nuevo.',en:'The summer wind carried a leaf to the rocks of Lil; there is a new road from the dry plain.'},
 {k:'inv',map:'k_wechun',at:[8,11],req:'ky_rimu',es:'El viento del otoño devolvió una hoja al paso de Wechun, donde antes no había nada.',en:'The autumn wind brought a leaf back to the Wechun pass, where there was nothing before.'},
 {k:'ael',map:'kv_leufu',at:[3,10],req:'ky_rimu',es:'El río de la primavera dejó una hoja en su orilla del oeste, ahora que es otoño.',en:'The spring river left a leaf on its west bank, now that it is autumn.'}];
const kchN=()=>KLB.filter((c,i)=>S.flags['kq_ch'+(i+1)]).length;
const kchOpen=()=>{const F=S&&S.flags;if(!F||!F.kq_book)return [];return KLB.filter((c,i)=>F[c.req]&&!F['kq_ch'+(i+1)])};
function kchTasks(){const F=S.flags,o=kchOpen().map(c=>[c.map,'Kimeltuwe chillka: una hoja suelta del libro.','Kimeltuwe chillka: a loose leaf of the book.']);
  return o}
/* the chapters in the menu's Chillka, once found */
KLB.forEach((c,i)=>{BOOK['kch_'+c.k]={m:(i+1)+' · '+KCH_T[c.k].mt,es:KCH_T[c.k].t[0],en:KCH_T[c.k].t[1],req:'kq_ch'+(i+1),lines:kchLines(c.k).concat(kchEx(c.k,8))}});

/* the leaf on the ground */
TILEX['≡']={draw(c,X,Y){const b=Math.sin(frame/18)*1.2;ell(c,X+8,Y+14,6,2,'rgba(0,0,0,.3)');ell(c,X+8,Y+7+b,9,8,'rgba(255,240,170,'+(.16+.08*Math.sin(frame/14)).toFixed(2)+')');
    const im=KIMI.book[3];if(im)R(c,X+8-im.width/2-1,Y+b-1,im.width+2,im.height+2,'#6a4220');if(im)c.drawImage(im,Math.round(X+8-im.width/2),Math.round(Y+b))},
  act(x,y){const i=KLB.findIndex(l=>l.map===CUR&&l.at[0]===x&&l.at[1]===y);if(i>=0)kchFind(i)}};
function kchFind(i){const C=KLB[i],F=S.flags,T0=KCH_T[C.k];sfx('pick');KCHP=3;
  say([N('Una hoja suelta, con letra redonda y tinta café. Es una lección del libro de la Kimeltuchefe: «'+T0.t[0]+'».','A loose leaf, in round handwriting and brown ink. It is a lesson from the Kimeltuchefe\'s book: "'+T0.t[1]+'".')],()=>{KCHP=null;
    kchLesson(C.k,'Chillka',4,()=>{F['kq_ch'+(i+1)]=1;S.xp+=12;S.gold+=20;if(grid[C.at[1]])grid[C.at[1]][C.at[0]]=M.floor;persist();sfx('lvl');const n=kchN();
      if(typeof showBanner==='function')showBanner('Kimeltuwe chillka '+n+'/'+KLB.length,S.gloss==='en'?'leaf recovered':'hoja recuperada');
      say([praise(),N('Guardas la hoja. Puedes releerla en Menú → Chillka. +12 kimün · +20 ngülliw.','You put the leaf away. You can read it again in Menu → Chillka. +12 kimün · +20 ngülliw.'),
        n>=KLB.length?N('Son las ocho. Llévalas a la ruka del trawün de Pukem lof, donde espera la Kimeltuchefe.','That is all eight. Take them to the trawün ruka of Pukem lof, where the Kimeltuchefe is waiting.')
          :N('Tienes '+n+' de '+KLB.length+' hojas.'+(kchOpen().length?' '+kchOpen()[0].es:' Las otras todavía andan con el viento; vuelve a mirar cuando cambie la estación.'),'You have '+n+' of '+KLB.length+' leaves.'+(kchOpen().length?' '+kchOpen()[0].en:' The others are still in the wind; look again when the season changes.'))],()=>{if(S.xp>=xpNeed())levelUpCheck()})})})}

/* the Kimeltuchefe of Pukem lof */
{const e=(MAPS.k_lof_trawun&&MAPS.k_lof_trawun.ents||[]).find(e=>e.id==='kyl_trw_k_lof');if(e){e.look='teacher';e.fem=1}}
KQM.kyl_trw_k_lof=F=>!!(F.ky_ifun&&(!F.kq_book||(!F.kq_book_done&&kchN()>=KLB.length)));KQS.add('kyl_trw_k_lof');KYA_TXT.kyl_trw_k_lof=['La Kimeltuchefe, en la ruka del trawün, te espera por su libro.','The Kimeltuchefe, in the trawün ruka, is waiting for you about her book.'];
function kchTalk(back){const F=S.flags,K='Kimeltuchefe',en=S.gloss==='en',n=kchN();
  if(!F.kq_book){F.kq_book=1;persist();return say([L(K,'Mari mari, '+nm()+'.','Buenas, '+nm()+'.','Hello, '+nm()+'.'),
    N('«Mi libro», dice. «Ocho lecciones, cosidas con lana roja. Lo escribí para que los niños aprendan aunque yo no esté. La niebla entró anoche por la puerta, y cuando se fue quedaban las tapas y el hilo.»','"My book," she says. "Eight lessons, sewn with red wool. I wrote it so that the children can learn even when I am not here. Last night the fog came in through the door, and when it left there were only the covers and the thread."'),
    N('Las hojas andan sueltas por todo Kuyfi, dos por estación. Cada una es una lección: apréndela y la hoja vuelve a su lugar.','The leaves are loose all over Kuyfi, two for each season. Each one is a lesson: learn it, and the leaf returns to its place.'),
    N(kchOpen().map(c=>c.es).join(' '),kchOpen().map(c=>c.en).join(' ')),
    N('Tienes una nueva tarea en el Küdaw: Kimeltuwe chillka.','You have a new task in the Küdaw: Kimeltuwe chillka.')],back)}
  if(n<KLB.length){const o=kchOpen();return say([L(K,'Mari mari, '+nm()+'.','Buenas, '+nm()+'.','Hello, '+nm()+'.'),N('Llevas '+n+' de '+KLB.length+' hojas.','You have '+n+' of '+KLB.length+' leaves.'),
    o.length?N(o.map(c=>c.es).join(' '),o.map(c=>c.en).join(' ')):N('«Las que faltan todavía no han bajado a tierra. Cuando cambie la estación, el viento las soltará.»','"The ones that are missing have not come down yet. When the season changes, the wind will let them go."')],back)}
  if(!F.kq_book_done)return kchSew();
  say([N('Saca el libro de debajo del brazo y lo abre. «¿Qué lección repasamos?»','She takes the book from under her arm and opens it. "Which lesson shall we go over?"')],()=>
    choose({m:'Kimeltuwe chillka',es:'Elige una lección',en:'Choose a lesson'},KLB.map((c,i)=>({m:(i+1)+' · '+KCH_T[c.k].mt,g:G({es:KCH_T[c.k].t[0],en:KCH_T[c.k].t[1]}),v:c.k})).concat([{m:en?'Leave':'Salir',v:'x'}]),v=>{if(!v||v==='x')return back&&back();
      kchLesson(v,K,4,()=>{S.xp+=3;persist();say([L(K,'Kümey!','¡Muy bien!','Very good!')],()=>{if(S.xp>=xpNeed())levelUpCheck()})})},true))}
function kchSew(){const K='Kimeltuchefe',F=S.flags;
  say([N('Pones las ocho hojas junto al fuego. Ella enhebra una aguja con lana roja. «Yo coso», dice. «Pero cada hoja entra cuando tú me digas lo que enseña.»','You lay the eight leaves by the fire. She threads a needle with red wool. "I sew," she says. "But each leaf goes in when you tell me what it teaches."')],function go(i){i=i||0;
    if(i>=KLB.length)return kchDone();const C=KLB[i];
    say([L('',(i+1)+' · '+KCH_T[C.k].mt,KCH_T[C.k].t[0],KCH_T[C.k].t[1])],()=>kchAsk(C.k,1,K,()=>{sfx('pick');go(i+1)}))})}
function kchDone(){const F=S.flags,K='Kimeltuchefe';F.kq_book_done=1;S.xp+=40;S.items.lawen=(S.items.lawen||0)+2;persist();sfx('lvl');KCHP=0;
  say([N('La última puntada. El libro se cierra solo, pesado, tibio, como un pan recién salido.','The last stitch. The book closes by itself, heavy and warm, like bread just out of the ashes.'),
    L(K,'Kümey!','¡Muy bien!','Very good!'),
    N('«La niebla se lo llevó una vez porque estaba guardado», dice. «Un libro guardado no enseña a nadie. Voy con ustedes.» Le encarga el trawün a su sobrina y toma su manta.','"The fog took it once because it was put away," she says. "A book put away teaches no one. I am coming with you." She leaves the trawün to her niece and takes her blanket.'),
    N('¡La Kimeltuchefe se une al grupo! En las peleas tiene su propio turno, después de ustedes: «Kimeltun» (una pregunta del libro: si aciertas, golpea a todos y da newen) y «Tukulpan» (cura y devuelve palabras tragadas). Se queda atrás, donde los wekufü no la alcanzan.','The Kimeltuchefe joins the party! In battle she has her own turn, after yours: «Kimeltun» (a question from the book: if you get it right, it hits them all and gives newen) and «Tukulpan» (heals, and brings back swallowed words). She stays at the back, where the wekufü do not reach her.'),
    N('Fuera de Kuyfi ella no puede ir, pero te presta el libro: allá el libro toma su turno. +40 kimün · 2 lawen.','She cannot go outside Kuyfi, but she lends you the book: there, the book takes her turn. +40 kimün · 2 lawen.')],()=>{KCHP=null;kykNiece();if(S.xp>=xpNeed())levelUpCheck()})}

/* once she walks with you, her niece holds the trawün */
function kykNiece(){if(!S.flags.kq_book_done)return;const e=ents.find(e=>e.id==='kyl_trw_k_lof');if(e)e.look='gatherer'}
function kykTalk(){kchTalk()}

/* the quest log */
{const _ql=questLines;questLines=function(){const ls=_ql.apply(this,arguments),F=S.flags||{};if(!F.kq_book)return ls;const n=kchN(),o=kchOpen(),d=!!F.kq_book_done;
  const es=d?'El libro está entero, y la Kimeltuchefe camina con ustedes.':n>=KLB.length?'Tienes las ocho hojas: llévalas a la Kimeltuchefe, en la ruka del trawün de Pukem lof.':o.length?o.map(c=>c.es).join(' '):'Las hojas que faltan todavía andan con el viento: vuelve a mirar cuando cambie la estación.',
    en=d?'The book is whole, and the Kimeltuchefe walks with you.':n>=KLB.length?'You have the eight leaves: take them to the Kimeltuchefe, in the trawün ruka of Pukem lof.':o.length?o.map(c=>c.en).join(' '):'The missing leaves are still in the wind: look again when the season changes.';
  const t='Kimeltuwe chillka · '+n+'/'+KLB.length;QL.push({t,done:d,es,en});ls.push(L('',(d?'■ ':'▶ ')+t,es,en));return ls}}

/* ============================================================ her turn in battle ============================================================ */
const kyKm=()=>!!(B&&B.pt&&S.flags.kq_book_done&&MAPS[CUR]);
const kyKmHere=()=>!!(MAPS[CUR]&&(MAPS[CUR].era==='past'||MAPS[CUR].era==='deep')&&MAPS[CUR].region!=='eddy');
const kyKmName=()=>kyKmHere()?'Kimeltuchefe':'Chillka';
const kyKmNote=en=>B.kmCd>0?'Tukulpan: '+B.kmCd:'Tukulpan ✓';
const kyKmHelp=()=>N(kyKmName()+': «Kimeltun» (una pregunta del libro: bien contestada, golpea a todos y da 1 newen; mal contestada, un golpe pequeño) y «Tukulpan» (cura a los heridos y devuelve las palabras tragadas; cada cuatro rondas). Los wekufü no la alcanzan.',kyKmName()+': «Kimeltun» (a question from the book: answered well, it hits them all and gives 1 newen; answered badly, a small blow) and «Tukulpan» (heals the hurt and brings back swallowed words; every four rounds). The wekufü do not reach her.');
function kyKmMenu(){if(!kyKm()){if(B)B.actor=null;return enemyPhase()}const en=S.gloss==='en';B.actor='km';B.turnOf='km';B.cursor=null;ktState().cur='km';
  const hurt=S.hp<maxHP()||(B.pt&&B.pt.hp<B.pt.max)||(B.nw&&B.nw.hp<B.nw.max),gone=B.kyGone&&Object.keys(B.kyGone).some(r=>B.kyGone[r]>0&&B.kyGone[r]<900);
  choose(ktHead(kyKmName(),en),[{m:'Kimeltun',g:en?'a question from the book: right, it hits them all · +1 newen':'una pregunta del libro: si aciertas, golpea a todos · +1 newen',v:'k'},
    {m:'Tukulpan',g:B.kmCd>0?(en?'again in '+B.kmCd:'otra vez en '+B.kmCd):!(hurt||gone)?(en?'nobody needs it now':'nadie lo necesita ahora'):(en?'heals, and brings back swallowed words':'cura y devuelve palabras tragadas'),v:'t',dis:B.kmCd>0||!(hurt||gone)},
    {m:'Chemkün',g:en?'Items':'Cosas',v:'i'},{m:'?',g:en?'what each one does':'qué hace cada una',v:'q'}],v=>{
    if(v==='k')return kyKmTeach();if(v==='t')return kyKmRemember();if(v==='i')return kmItems();if(v==='q')return kyHelp();kyKmMenu()},false)}
function kyKmTeach(){const C=KLB[rnd(KLB.length)],r=kchRows(C.k)[0],Q=kchQ(C.k,r,rnd(2)),en=S.gloss==='en';
  choose(Q.q,Q.o.map(x=>({m:x,v:x})),v=>{if(v==null)return kyKmTeach();const ok=v===Q.a;try{track('kimeltun: '+KCH_T[C.k].mt,ok,Q.q,Q.o,Q.a)}catch(e){}sfx(ok?'ok':'bad');kmPose(ok?1:3);
    const fx=[],fxe=[];for(const e of aliveE())if(e.hp>0)kyHit(e,Math.max(1,Math.round((atk()*(ok?.55:.18))+rnd(3))),fx,fxe);
    if(ok&&(S.sp||0)<SPMAX){S.sp=(S.sp||0)+1;fx.push('+1 newen.');fxe.push('+1 newen.')}
    const eff=N(fx.join('\n'),fxe.join('\n'));eff.fx=kyHitFx;
    kyAfterHits([ok?L(kyKmName(),'Kümey!','¡Muy bien! La palabra bien dicha les cae encima.','Very good! The word, well said, falls on them.'):L(kyKmName(),'Feyngelay.','Todavía no. Mira:','Not yet. Look:'),...(ok?[]:[Q.show]),eff])},false,false)}
function kyKmRemember(){B.kmCd=4;kmPose(2);sfx('heal');const k=.22,fx=[],fxe=[],up=(nm,h)=>{if(h>0){fx.push(nm+' +'+h);fxe.push(nm+' +'+h)}};
  {const h=Math.min(Math.round(maxHP()*k),maxHP()-S.hp);S.hp+=h;up(S.name,h)}
  if(B.pt&&B.pt.hp>0){const h=Math.min(Math.round(B.pt.max*k),B.pt.max-B.pt.hp);B.pt.hp+=h;up(B.pt.name,h)}
  if(B.nw&&B.nw.hp>0){const h=Math.min(Math.round(B.nw.max*k),B.nw.max-B.nw.hp);B.nw.hp+=h;up('Nawel',h)}
  if(B.kyGone){const g=Object.keys(B.kyGone).filter(r=>B.kyGone[r]>0&&B.kyGone[r]<900);for(const r of g)B.kyGone[r]=0;if(g.length){fx.push('vuelve: '+g.map(r=>r+'-').join(' '));fxe.push('back: '+g.map(r=>r+'-').join(' '))}}
  say([L(kyKmName(),'Tukulpange!','¡Recuerda!','Remember!'),N(fx.join(' · ')+'.',fxe.join(' · ')+'.')],enemyPhase)}
{const _bm=battleMenu;battleMenu=function(){if(B&&B.actor==='km'&&kyKm())return kyKmMenu();return _bm.apply(this,arguments)}}
{const _post=kyEnemyPost;kyEnemyPost=function(){if(B&&B.kmCd>0)B.kmCd--;return _post.apply(this,arguments)}}
/* her figure and her book: Brandon's sheets (Dec 22, src/kuykimelart.js) */
const KIMI={battle:[],book:[],walk:{}};
(function(){if(typeof KYKIM==='undefined')return;const ld=(u,f)=>{const i=new Image();i.onload=()=>f(i);i.src=u};
  const two=(a,k,[u,u2])=>ld(u,i=>{const [cv,c]=mk(i.naturalWidth,i.naturalHeight);c.drawImage(i,0,0);a[k]=cv;ld(u2,h=>{cv._hd2=()=>h})});
  KYKIM.battle.forEach((u,k)=>two(KIMI.battle,k,u));KYKIM.book.forEach((u,k)=>{two(KIMI.book,k,u);ld(u[2],i=>{KIMI['big'+k]=i})});for(const d in KYKIMW){KIMI.walk[d]=[];KYKIMW[d].forEach((u,k)=>ld(u,i=>{KIMI.walk[d][k]=i}))}})();
/* B.kmPk: 1 teaching, 2 remembering, 3 "not yet"; 0 between turns */
function kmPose(k){B.kmPose=64;B.kmPk=k}
{const _dp=kyDrawPartner;kyDrawPartner=function(c){if(kyKm())try{const act=B.kmPose>0;if(act)B.kmPose--;const off=(B.intro>0?Math.round(B.intro*1.4):0),k=act?B.kmPk|0:0;c.save();c.imageSmoothingEnabled=false;if(B.actor==='km'&&frame%40<20&&!act)c.globalAlpha=.85;
    if(kyKmHere()){const cv=KIMI.battle[k];if(cv){const X=LW-42+off;ell(c,X,133,13,3,'rgba(0,0,14,.3)');c.drawImage(cv,Math.round(X-KYKIM.fx),134-cv.height)}}
    else{const cv=KIMI.book[act&&k!==3?2:k===3?0:1];if(cv)c.drawImage(cv,LW-40+off,104-cv.height+Math.round(Math.sin(frame/20)*2))}c.restore()}catch(e){}
  return _dp.apply(this,arguments)}}

/* ---------- on the map she walks behind Liwen, by the same trail (src/kuyfollow.js), always with the book under her arm ---------- */
LOOKS.kimel=LOOKS.teacher;for(const g of ['npc','cc','seat','bust'])if(typeof GEMI!=='undefined'&&GEMI[g])Object.defineProperty(GEMI[g],'kimel',{configurable:true,enumerable:false,get(){return this.teacher}});
const KYK={id:'ky_fol2',kind:'npc',look:'kimel',fem:1,fol:1,fixed:1,x:0,y:0,fx:0,fy:0,ox:0,oy:0,dir:'down',mv:false,map:null,rest:0,talk:()=>kykTalk()};
{const _hc=hdChar;hdChar=function(look,dir,fr){if(look!=='kimel')return _hc.apply(this,arguments);
  const d=dir==='right'?'left':dir||'down',mv=DCMV==null?!!fr:DCMV,im=(KIMI.walk[d]||[])[mv?[0,1,0,3][fr%4]:0];if(im)return{im,flip:dir==='right'};
  return _hc.call(this,'teacher',dir,fr)}}
const kykOn=()=>!!(S&&S.flags.kq_book_done&&kyKmHere()&&ents.includes(KYF));
function kykPlace(){const c=[[-(DV[KYF.dir]||[0,0])[0],-(DV[KYF.dir]||[0,0])[1]],[0,1],[-1,0],[1,0],[0,-1]];let x=KYF.x,y=KYF.y;
  for(const [dx,dy] of c){const a=KYF.x+dx,b=KYF.y+dy;if(a>=0&&b>=0&&a<M.w&&b<M.h&&!(a===P.x&&b===P.y)&&walk(a,b)&&!entAt(a,b)){x=a;y=b;break}}
  Object.assign(KYK,{x,y,ox:x,oy:y,fx:x,fy:y,mv:false,map:CUR,dir:KYF.dir,lp:[KYF.x,KYF.y]})}
{const _um=updateMap;updateMap=function(){const r=_um.apply(this,arguments);try{const i=ents.indexOf(KYK);
    if(!kykOn()){if(i>=0)ents.splice(i,1);KYK.map=null;return r}
    if(i<0||KYK.map!==CUR){if(i<0)ents.push(KYK);kykPlace()}
    const lp=KYK.lp;if(lp[0]!==KYF.x||lp[1]!==KYF.y){if(Math.abs(lp[0]-KYF.x)+Math.abs(lp[1]-KYF.y)>1||Math.abs(KYK.x-lp[0])+Math.abs(KYK.y-lp[1])>1)kykPlace();
      else{KYK.ox=KYK.x;KYK.oy=KYK.y;KYK.x=lp[0];KYK.y=lp[1];KYK.lp=[KYF.x,KYF.y];const dx=KYK.x-KYK.ox,dy=KYK.y-KYK.oy;if(dx||dy)KYK.dir=dx>0?'right':dx<0?'left':dy>0?'down':'up'}}
    if(P.moving&&(KYK.ox!==KYK.x||KYK.oy!==KYK.y)){KYK.fx=KYK.ox+(KYK.x-KYK.ox)*P.t;KYK.fy=KYK.oy+(KYK.y-KYK.oy)*P.t;KYK.mv=true;KYK.rest=0}
    else{KYK.fx=KYK.x;KYK.fy=KYK.y;KYK.ox=KYK.x;KYK.oy=KYK.y;KYK.mv=false;KYK.rest++}}catch(e){}return r}}
{const _it=interact;interact=function(){if(ents.includes(KYK)&&!active){const [dx,dy]=DV[P.dir]||[0,0],x=P.x+dx,y=P.y+dy;
  if(KYK.x===x&&KYK.y===y&&!ents.some(e=>e!==KYK&&e.x===x&&e.y===y)){KYK.dir=OPP[P.dir];sfx('ok');TALKER=KYK;return KYK.talk()}}
  return _it.apply(this,arguments)}}
/* the leaf, or the finished book, large over the scene while you read about it */
let KCHP=null;
{const _ov=OVW;OVW=function(c){_ov.apply(this,arguments);if(KCHP==null||!active)return;const im=KIMI['big'+KCHP];if(!im)return;const w=im.naturalWidth/(KCHP===3?1:2),h=im.naturalHeight/(KCHP===3?1:2),x=Math.round((LW-w)/2),y=Math.round(66-h/2)+Math.round(Math.sin(frame/24)*2);
  ell(c,x+w/2,y+h/2,w*.8,h*.75,'rgba(255,240,180,.16)');c.save();c.imageSmoothingEnabled=false;c.drawImage(im,x,y,w,h);c.restore()}}

/* ============================================================ WIRIN: carved lessons ============================================================ */
const KCW=[['kd1',25,12,'pu'],['kt1',27,10,'compu'],['kv1',24,12,'redup'],['kf1',17,8,'kantu'],['kw1',24,4,'rpu'],['kw2',21,4,'nma'],['kr1',12,7,'fule'],['kr2',15,10,'kilno'],['k_ruka6',5,0,'pl3',1],['kf_ruka3',10,0,'lu',1]].map(([map,x,y,k,wood])=>({map,x,y,k,wood}));
const kcwAt=(x,y)=>KCW.findIndex(w=>w.map===CUR&&w.x===x&&w.y===y);
TILEX['Ẃ']={draw(c,X,Y,x,y){const i=kcwAt(x,y);if(i<0)return;const W=KCW[i],rd=S.flags['kcw_'+i],a=W.wood?['#3a2414','#7a5230','#9a6e44']:['#35322e','#6e685c','#908a7a'],g=rd?'#ffe6a0':.5+.5*Math.sin(frame/16)>.5?'#e8c878':'#c8a860';
    R(c,X+1,Y,14,15,a[0]);R(c,X+2,Y+1,12,13,a[1]);R(c,X+2,Y+1,12,1,a[2]);for(const [p,q,w,h] of [[4,3,5,1],[11,3,1,1],[4,5,8,1],[4,7,3,1],[9,7,3,1],[4,9,8,1],[4,11,4,1],[10,11,2,1]])R(c,X+p,Y+q,w,h,g)},
  act(x,y){const i=kcwAt(x,y);if(i>=0)kcwRead(i)}};
function kcwRead(i){const W=KCW[i],F=S.flags,f='kcw_'+i,done=!!F[f],who=W.wood?'Wirintukungechi mamüll':'Wirintukungechi kura';
  say([N(W.wood?'En la tabla de la pared, alguien talló palabras, línea por línea, para que quien entre las aprenda.':'Alguien talló palabras en la roca, línea por línea, a la altura de los ojos: una lección para quien pase por aquí.',W.wood?'On the wall board someone carved words, line by line, for whoever comes in to learn.':'Someone carved words in the rock, line by line, at eye level: a lesson for whoever passes by.')],()=>
    kchLesson(W.k,who,done?2:3,()=>{if(done)return say([N('Lo recuerdas bien.','You remember it well.')]);F[f]=1;const n=KCW.filter((w,j)=>F['kcw_'+j]).length;S.xp+=8;S.gold+=15;persist();sfx('lvl');
      if(typeof showBanner==='function')showBanner('Wirin '+n+'/'+KCW.length,S.gloss==='en'?'carved lesson learned':'lección tallada aprendida');
      say([praise(),N('Las letras quedan encendidas. +8 kimün · +15 ngülliw.','The letters stay lit. +8 kimün · +15 ngülliw.')],()=>{if(n>=KCW.length&&!F.kcw_all){F.kcw_all=1;return gainPiwke([N('Leíste todas las lecciones talladas de Kuyfi.','You have read every carved lesson of Kuyfi.')])}if(S.xp>=xpNeed())levelUpCheck()})}))}
if(typeof KS_LIST!=='undefined'){const by={kd1:'Pukem I',kt1:'Pukem II',k_ruka6:'Pukem I',kv1:'Pewün I',kf1:'Pewün II',kf_ruka3:'Pewün II',kw1:'Walüng I',kw2:'Walüng II',kr1:'Rimü I',kr2:'Rimü II'};KCW.forEach((w,i)=>{const l=KS_LIST[by[w.map]];if(l)l.push(()=>S.flags['kcw_'+i])})}

/* ============================================================ TRAWÜN: a second lesson ============================================================ */
const KCT={k_lof:'dm',kv_kellu:'fu',kw_kellu:'amlu',kf_traf:'verbal'};
function kctGive(lof,back){const k=KCT[lof],F=S.flags,f='kct_'+lof,K='Kimeltuchefe';kchLesson(k,K,5,()=>{const nw=!F[f];F[f]=1;S.xp+=nw?12:3;if(nw)S.gold+=20;persist();if(nw)sfx('lvl');
  say([L(K,'Fey tati. Pewkayal!','Eso es todo por hoy. ¡Hasta luego!','That is all for today. See you later!'),...(nw?[N('+12 kimün · +20 ngülliw.','+12 kimün · +20 ngülliw.')]:[])],()=>{if(S.xp>=xpNeed())levelUpCheck()})})}
{const _kt=kylTrawun;kylTrawun=function(lof){const F=S.flags,en=S.gloss==='en',o=[],book=lof==='k_lof'&&F.ky_ifun&&!F.kq_book_done;if(!KCT[lof]&&!book)return _kt(lof);
  if(book&&(!F.kq_book||(!F.kq_book_done&&kchN()>=KLB.length)))return kchTalk();
  const D=KYL_TRW[lof],tick=f=>F[f]?' ✓':'';
  o.push({m:en?'First lesson':'Primera lección',g:(en?D.t[1]:D.t[0])+tick('kyl_trw_'+lof),v:'a'},{m:en?'Second lesson':'Segunda lección',g:KCH_T[KCT[lof]].mt+': '+(en?KCH_T[KCT[lof]].t[1]:KCH_T[KCT[lof]].t[0])+tick('kct_'+lof),v:'b'});
  if(book)o.push({m:'Kimeltuwe chillka',g:en?'The book: '+kchN()+'/'+KLB.length+' leaves':'El libro: '+kchN()+'/'+KLB.length+' hojas',v:'c'});o.push({m:'Pewkayal!',g:en?'Leave':'Irte',v:'x'});
  choose({m:'Trawüleaiñ?',es:'¿Qué aprendemos hoy?',en:'What shall we learn today?'},o,v=>{if(v==='a')return _kt(lof);if(v==='b')return kctGive(lof);if(v==='c')return kchTalk()},true)}}
/* Trafkintuwe had no trawün: it is held in the lonko's ruka */
if(MAPS.kf_ruka4)MAPS.kf_ruka4.ents=(MAPS.kf_ruka4.ents||[]).concat([{id:'kct_kf',kind:'npc',look:'lonko2',x:7,y:2,dir:'down',fixed:1,bub:['Trawüleaiñ!'],talk:()=>say([L('Kimeltuchefe',S.flags.kct_kf_traf?'Mari mari! Kimeltuaiñ.':'Küme akunkonpayami fachi trawün.',S.flags.kct_kf_traf?'¡Volviste! ¿Repasamos?':'Bienvenido a este trawün. Mientras dura el trafkintu, enseñamos aquí.',S.flags.kct_kf_traf?'You came back! Shall we go over it again?':'Welcome to this trawün. While the trafkintu lasts, we teach here.')],()=>kctGive('kf_traf'))}]);
KQM.kct_kf=F=>!F.kct_kf_traf;KQS.add('kct_kf');KYA_TXT.kct_kf=['Un trawün en la ruka del lonko.','A trawün in the lonko\'s ruka.'];

/* ============================================================ NÜTRAM: conversations ============================================================
   ans = they ask, you answer; ask = you ask the question that gets that answer; cmp = they ask with no gloss, you say what it was */
const KCV=[
 {map:'k_lof',x:7,y:12,look:'gatherer',fem:1,who:'Lamngen',on:'liwen',next:'ky_pewun',d:[{t:'ans',q:'Chumleymi?'},{t:'cmp',q:'Kom kümelkaley am?'}]},
 {map:'k_wlof',x:29,y:5,look:'walker',who:'Wentru',on:'kq_arc2',next:'ky_walung',d:[{t:'ans',q:'Iney pingeymi?'},{t:'cmp',q:'Chumlefuymi am?'}]},
 {map:'kv_kellu',x:3,y:5,look:'child',who:'Pichi wentru',on:'ky_pewun',next:'ky_walung',d:[{t:'ask',q:'Tunten tripantu nieymi?'},{t:'cmp',q:'Chem dungu am miawülimi?'}]},
 {map:'kf_traf',x:18,y:12,look:'lonko4',who:'Wentru',on:'ky_traf',next:'ky_walung1_done',d:[{t:'ask',q:'Chem nieymi?'},{t:'ask',q:'Chew tuwimi?'}]},
 {map:'kw_kellu',x:13,y:3,look:'childf',fem:1,who:'Pichi domo',on:'ky_walung',next:'ky_rimu',d:[{t:'ask',q:'Tunten trewa nieymi?'},{t:'cmp',q:'Chumimi am?'}]},
 {map:'kr_lof',x:25,y:9,look:'elder2',who:'Füchakeche',on:'ky_rimu',next:'ky_rimu1_done',d:[{t:'cmp',q:'Chem pingi am?'},{t:'cmp',q:'Fey chemmu am?'}]}];
const kcvStep=i=>{const F=S.flags,D=KCV[i];if(!F[D.on])return -1;if(!F['kcv_'+i+'_0'])return 0;return F[D.next]&&!F['kcv_'+i+'_1']?1:-1};
const kcvOpen=()=>S&&S.flags?KCV.filter((d,i)=>kcvStep(i)>=0&&(S.flags['vm:'+d.map]||CUR===d.map)):[];
KCV.forEach((D,i)=>{const id='kcv_'+i,m=MAPS[D.map];if(!m)return;m.ents=(m.ents||[]).concat([{id,kind:'npc',look:D.look,fem:D.fem||0,x:D.x,y:D.y,dir:'down',fixed:1,req:D.on,bub:['Mari mari!'],talk:()=>kcvTalk(i)}]);KQM[id]=()=>kcvStep(i)>=0;KQS.add(id);KYA_TXT[id]=['Alguien quiere conversar contigo.','Someone wants to talk with you.']});
function kcvTalk(i){const D=KCV[i],st=kcvStep(i),en=S.gloss==='en',F=S.flags;if(st<0)return say([L(D.who,'Pewkayal, '+nm()+'!','¡Hasta luego, '+nm()+'!','See you, '+nm()+'!')]);
  const d=D.d[st],C=KYLEC.convo.find(c=>c.q===d.q),fin=ok=>{F['kcv_'+i+'_'+st]=1;S.xp+=5;S.gold+=15;persist();sfx('lvl');say([L(D.who,'Kümey! Pewkayal.','¡Muy bien! Hasta luego.','Very good! See you.'),N('+5 kimün · +15 ngülliw.','+5 kimün · +15 ngülliw.')],()=>{if(S.xp>=xpNeed())levelUpCheck()})};
  const hi=L(D.who,'Mari mari!','¡Buenas!','Hello!'),tr=(ok,q,o,a)=>{try{track('nütram',ok,q,o,a)}catch(e){}};
  if(d.t==='cmp'){const g=KYLEC.am.G[d.q],oth=kyShuf(Object.keys(KYLEC.am.G).filter(k=>k!==d.q&&kchGl('am',k))).slice(0,2);
    return say([hi],()=>(function go(){kyComp(D.who,d.q,g[0],g[1],['¿Qué te preguntó?','What did they ask you?'],[['a',g[0],g[1]],...oth.map((k,j)=>['b'+j,...KYLEC.am.G[k]])],'a',ok=>ok?fin():go())})())}
  if(d.t==='ans'){const A=c=>c.q==='Iney pingeymi?'?{m:S.name+' pingen',es:'me llamo '+S.name,en:'my name is '+S.name}:c,mine=A(C),o=kyShuf([mine].concat(kyShuf(KYLEC.convo.filter(c=>c!==C&&c.q!=='Mari mari'&&!(C.q==='Iney pingeymi?'&&c.q==='Chew tuwimi?'))).slice(0,2).map(A)));
    return say([hi,L(D.who,d.q,C.qg.es,C.qg.en)],function go(){const q={m:d.q,es:'Contéstale:',en:'Answer:'};choose(q,o.map(x=>({m:x.m+'.',v:x.m})),v=>{const ok=v===mine.m;tr(ok,q,o.map(x=>x.m),mine.m);if(ok){sfx('ok');return say([L(S.name,mine.m+'.',cap1(mine.es)+'.',cap1(mine.en)+'.')],()=>fin())}
      const w=o.find(x=>x.m===v);sfx('bad');say([N('Eso contesta otra pregunta'+(w?': «'+w.es+'»':'')+'. Prueba otra vez.','That answers another question'+(w?': "'+w.en+'"':'')+'. Try again.')],go)},false,false)})}
  const o=kyShuf([C].concat(kyShuf(KYLEC.convo.filter(c=>c!==C&&c.q!=='Mari mari')).slice(0,2)));
  say([hi,N('Quiere contarte algo de sí, pero espera a que le preguntes. Va a responder: «'+C.es+'».','Someone wants to tell you about themselves, but is waiting to be asked. The answer will be: "'+C.en+'".')],function go(){const q={m:'___?',es:'¿Qué le preguntas?',en:'What do you ask?'};
    choose(q,o.map(x=>({m:x.q,v:x.q})),v=>{const ok=v===C.q,w=o.find(x=>x.q===v);tr(ok,q,o.map(x=>x.q),C.q);if(ok){sfx('ok');return say([L(S.name,C.q,C.qg.es,C.qg.en),L(D.who,C.m+'.',cap1(C.es)+'.',cap1(C.en)+'.')],()=>fin())}
      sfx('bad');say([N('Con eso preguntas «'+(w?w.qg.es:'')+'». Prueba otra vez.','That asks "'+(w?w.qg.en:'')+'". Try again.')],go)},false,false)})}
const cap1=s=>s.replace(/^./,c=>c.toUpperCase());

/* putting the leaves and the carvings on the map as it loads, so the ground under them is painted as always */
{const _lm=loadMap;loadMap=function(id){const r=_lm.apply(this,arguments);try{if(CUR!==id)return r;if(id==='k_lof_trawun')kykNiece();
  for(const c of kchOpen())if(c.map===id&&grid[c.at[1]])grid[c.at[1]][c.at[0]]='≡';
  for(const w of KCW)if(w.map===id&&grid[w.y])grid[w.y][w.x]='Ẃ'}catch(e){}return r}}
{const _dm=drawMainMarks;drawMainMarks=function(c,cx,cy){_dm.apply(this,arguments);if(!S||!S.flags||!M)return;const bob=Math.round(Math.abs(Math.sin(frame/9))*4);
  for(const l of kchOpen())if(l.map===CUR)kyArrowAt(c,l.at[0]*T-cx+8,l.at[1]*T-cy+VY-12-bob,true)}}

/* testing checkpoints */
setTimeout(()=>{if(typeof MCHK==='undefined'||typeof MSET==='undefined')return;const base=n=>MCHK.find(c=>c.m===n);
  const a=base('Kuyfi · Rimü II · sin sueños'),b=base('Kuyfi · Final 1 · Kom ül');if(!a||!b)return;
  MSET.kchall=s=>{s.flags.kq_book=1;KLB.forEach((c,i)=>s.flags['kq_ch'+(i+1)]=1)};MSET.kchdone=s=>{s.flags.kq_book_done=1};
  MCHK.splice(MCHK.indexOf(b),0,Object.assign({},b,{m:'Kuyfi · todo abierto (antes del final)'}),
    Object.assign({},a,{m:'Kuyfi · Kimeltuwe chillka · las ocho hojas',set:a.set.concat(['kchall']),at:['k_lof_trawun',7,4]}),
    Object.assign({},base('Kuyfi · Rimü II · Weda Awkiñ'),{m:'Kuyfi · con la Kimeltuchefe · Weda Awkiñ',set:base('Kuyfi · Rimü II · Weda Awkiñ').set.concat(['kchall','kchdone'])}));
  if(typeof mFill==='function')try{mFill()}catch(e){}},0);
