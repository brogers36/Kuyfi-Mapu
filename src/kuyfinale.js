/* ============================================================
   KUYFI MAPU · THE FINALE, STAGES 1-2 (Dec 12; docs/finale-plan.md)
   1. Kom ül, the whole song. On the storm hills, where Weda Awkiñ fell, the sky stays torn. Nawel stays in his own time
      (Brandon, Dec 12): his goodbye (pewkallal, and -n against -iñ: he stays, you two go). Then the three of you sing
      (ülkantuiñ, Nawel from this side), the eight instruments sound together, and the barrier into the very old time opens.
      Far off, something pulls the rings of the sworn oaths away, forward in time (the anchor: stage 3 makes it plain).
   2. Tromü mapu, the land of the very old time, long before Kallfüray, when the forgetting was only weather: a fog that
      came and went. An old man loses a word in it for a moment and gets it back. In a ring of stones the fog first holds
      together: Wüne tromü, the first form. It has no voice of its own yet (Weupin meets silence), and being fog it keeps
      changing its shape in battle (it walks, it flies, it thins to a veil). The whole song, sung in battle, undoes it.
   What follows (the pull into the future, the passage between times) is still to be built: stage 3.
   Placeholder art (Game 1 figures re-tinted) until Gemini's: docs/gemini_prompts_final.txt.
   ============================================================ */

/* ---------------- 1. Kom ül: Nawel's goodbye and the barrier ---------------- */
function kfBarrier(){const F=S.flags;
  if(F.ky_barrier)return;
  say([N('Sobre la cumbre, la tormenta sigue abierta. Por el hueco entre las nubes no se ve cielo: se ve agua quieta, o niebla, o tiempo.','Over the summit the storm is still torn open. Through the gap in the clouds there is no sky: there is still water, or fog, or time.'),
    L('Liwen','Kom ül ngey. Ülkantuaiñ.','Es todo el canto. Vamos a cantar.','It is the whole song. We will sing.'),
    N('Nawel no se acerca. Se queda donde está, con la honda enrollada en la mano y el cordón rojo y negro en la muñeca.','Nawel does not come closer. He stays where he is, the sling coiled in his hand and the red and black cord on his wrist.'),
    L('Nawel','Iñche mülekayan faw.','Yo me voy a quedar aquí.','I am going to stay here.'),
    N('«Mi papá no volvió de la veranada. Si yo también me voy, mi ñuke y mi laku se quedan solos con el invierno. Ustedes vayan. Yo canto desde este lado.»','"My father did not come back from the summer pasture. If I go too, my ñuke and my laku are left alone with the winter. You two go. I will sing from this side."'),
    L('Liwen','Nawel...','Nawel...','Nawel...'),
    N('Busca en su bolsita y te pone en la mano una piedra de honda, lisa, del río de los trigales.','He searches in his little pouch and puts a sling stone in your hand, smooth, from the river of the wheat fields.'),
    L('Nawel','Kiñe kura eluaeyu.','Te doy una piedra.','I give you a stone.')],()=>
    kyAsk({m:'___',es:'Despídete de Nawel',en:'Say goodbye to Nawel'},[['pewkallal','hasta pronto, nos vemos','see you, goodbye'],['amuaiñ','vamos todos','let\'s all go'],['mülekayan','yo me quedaré','I will stay']],'pewkallal',
      {amuaiñ:['-iñ es «todos nosotros», y Nawel se queda. Despídete de él.','-iñ is "all of us", and Nawel is staying. Say goodbye to him.'],_:['-n es «yo». El que se queda es él, no tú.','-n is "I". The one who stays is him, not you.']},
      ()=>{F.ky_nawel_stay=1;persist();
        say([L(S.name,'Pewkallal, Nawel.','Hasta pronto, Nawel.','See you, Nawel.'),L('Nawel','Pewkallal!','¡Hasta pronto!','See you!'),
          N('Se ríe, aunque le brillan los ojos. «Voy a contar el epew de ustedes dos al lado del fuego. Y lo voy a contar bien, con -rke-, porque no lo voy a ver.»','He laughs, though his eyes are bright. "I will tell the epew of you two by the fire. And I will tell it properly, with -rke-, because I will not see it."')],()=>kfSong())}))}
function kfSong(){const F=S.flags;
  say([N('Liwen pone los ocho en el suelo, en círculo: el kultrun, la pifilka, la trutruka, la kaskawilla, la trompe, el küllküll, la wada y el ñolkiñ. Nawel, desde el borde, levanta la mano.','Liwen sets the eight on the ground in a circle: the kultrun, the pifilka, the trutruka, the kaskawilla, the trompe, the küllküll, the wada and the ñolkiñ. Nawel, from the edge, raises his hand.'),
    L('Liwen','Kom!','¡Todos!','All of us!')],()=>
    kyAsk({m:'ülkantu___!',es:'«¡Cantemos todos!» (tú, Liwen y Nawel desde su lado)',en:'"Let\'s all sing!" (you, Liwen, and Nawel from his side)'},[['ülkantuiñ','cantemos todos','let\'s all sing'],['ülkantuyu','cantemos los dos','let\'s sing, the two of us'],['ülkantun','canto','I sing']],'ülkantuiñ',
      {ülkantuyu:['-yu son dos. Nawel también canta, desde su lado: son tres.','-yu is two. Nawel sings too, from his side: you are three.'],_:['-n eres tú solo. Este canto es de todos.','-n is you alone. This song belongs to everyone.']},
      ()=>{F.ky_barrier=1;persist();sfx('lvl');
        const l=L(S.name,'Ülkantuiñ!','¡Cantemos todos!','Let\'s all sing!');l.fx=()=>{sfx('cast')};
        say([l,N('El kultrun marca el pulso y los otros siete entran uno detrás de otro, hasta que no se distingue cuál es cuál. Es un solo sonido, ancho como el valle. Por primera vez, el canto está entero.','The kultrun sets the pulse and the other seven come in one after another, until you cannot tell which is which. It is one sound, as wide as the valley. For the first time, the song is whole.'),
          {...N('El hueco en las nubes se abre como un ojo. Detrás no hay cielo: hay una niebla vieja, más vieja que todo.','The gap in the clouds opens like an eye. Behind it there is no sky: there is an old fog, older than everything.'),fx:()=>kzPan('ilu_barrier')},
          N('Y muy lejos, en otra parte, se oye algo como muchos anillos de piedra que se sueltan a la vez, y muchas voces que alguien arrastra hacia adelante, lejos, lejos.','And very far off, somewhere else, there is a sound like many rings of stone coming loose at once, and many voices being dragged forward, far, far away.'),
          N('Lo último que ves de este lado es a Nawel en la cumbre, con la mano en alto.','The last thing you see on this side is Nawel on the summit, his hand raised.')],()=>{loadMap('kd_deep',2,7,true);
          setTimeout(()=>say([{...N('Aterrizan en un llano gris. No hay lof, ni ruka, ni humo de fogón. Solo niebla que viene y se va, como el tiempo de un día cualquiera.','You land on a grey plain. No lof, no ruka, no hearth smoke. Only fog that comes and goes, like the weather on any day.'),fx:()=>kzPan('ilu_deep')},
            L('Liwen','Kuyfi kuyfi... Kallfüray petu llegulay.','Lo muy antiguo... Kallfüray todavía no ha nacido.','The very old time... Kallfüray has not been born yet.')],()=>kyHidePanel()),500)})}))}

/* ---------------- 2. Tromü mapu ---------------- */
WXT.deep=[['tromu',7],['kuruf',2]];
kyMap('kd_deep',{floor:'.',bg:'field',fog:1,pal:'ash',wxk:'deep',trees:'koyam',era:'deep',region:'deep',song:'pew',name:'Tromü mapu',g:{es:'La tierra de lo muy antiguo, cuando el olvido era solo clima',en:'The land of the very old time, when the forgetting was only weather'},
  edges:{},
  signs:{'2,5':()=>say([N('El lugar donde los dejó el canto. Todavía tiembla un poco, como el aire sobre el fuego.','The place where the song set you down. It still trembles a little, like the air over a fire.')],()=>{if(!S.flags.ky_first)return;
      choose({es:'¿Vuelven por el canto?',en:'Go back through the song?'},[{m:'Wiñotuyu',g:G({es:'volvamos los dos',en:'let\'s go back, the two of us'}),v:1},{m:'Mülekayu faw',g:G({es:'quedémonos aquí',en:'let\'s stay here'}),v:0}],v=>{if(v)loadMap('kr_kuru',28,4,true)},true)}),
    '20,4':()=>say([N('Una piedra parada, lisa. Nadie ha tallado nada en ella todavía.','A standing stone, smooth. Nobody has carved anything on it yet.')])},
  ents:[{id:'kd_elder',kind:'npc',look:'elder',x:16,y:5,dir:'down',fixed:1,talk:()=>kfElder(),bub:['Tañi...?']},
    {id:'kd_child',kind:'npc',look:'childf',fem:1,x:19,y:10,path:[[17,10],[21,10]],pause:90,talk:()=>say([L('Pichi domo','Tromü küpay, tromü amuy!','¡La niebla viene, la niebla se va!','The fog comes, the fog goes!'),N('Corre detrás de los jirones de niebla como si fueran mariposas. Cuando uno la toca, se queda quieta un momento, como quien olvidó para qué corría. Después se ríe y sigue.','She runs after the wisps of fog as if they were butterflies. When one touches her she stands still a moment, like someone who forgot why she was running. Then she laughs and runs on.')]),bub:['Tromü!']},
    {id:'kd_first',kind:'enemy',x:29,y:7,party:['nf_walk'],fixed:1,boss:1,flag:'ky_first',
     pre:[N('En el anillo de piedras la niebla no se va. Se junta, y se junta, como agua que encuentra un hoyo. No tiene cara. No tiene voz. Pero algo, por primera vez, se queda.','In the ring of stones the fog does not go. It gathers, and gathers, like water finding a hollow. It has no face. It has no voice. But something, for the first time, stays.'),
       L('Liwen','Fey ta... ñi wüne ngen.','Es eso... su primera forma.','That is it... its first form.'),
       L('Liwen','Kom ül mew! Petu dungulay: ülkantuyu!','¡Con todo el canto! Todavía no habla: ¡cantemos los dos!','With the whole song! It cannot speak yet: let\'s sing, the two of us!')],post:()=>kfFirstWon()}]});
function kfElder(){const F=S.flags;
  if(F.kd_word)return say([L('Chachay','Tromü küpay, tromü amuy.','La niebla viene, la niebla se va.','The fog comes, the fog goes.'),N('«Así ha sido siempre. Se te va una palabra, y vuelve. Nadie se queda sin palabras para siempre.» Mira hacia el anillo de piedras, al este, y frunce la frente.','"That is how it has always been. A word slips away, and comes back. Nobody is left without words forever." He looks toward the ring of stones, to the east, and frowns.')]);
  say([L('Chachay','Tañi... tañi...','Mi... mi...','My... my...'),N('Un anciano señala la loma, donde no hay nada. Un jirón de niebla le pasa por la cara y la palabra se le va. «Mi... eso, donde duermo, donde está el fuego...»','An old man points at the hill, where there is nothing. A wisp of fog crosses his face and the word slips away. "My... that, where I sleep, where the fire is..."')],()=>
    kyAsk({m:'Tami ___',es:'Dale la palabra',en:'Give him the word'},[['ruka','casa','house'],['kütral','fuego','fire'],['mapu','tierra','land']],'ruka',{_:['Él quiere el lugar donde duerme, y donde está el fuego.','He wants the place where he sleeps, and where the fire is.']},
      ()=>{F.kd_word=1;persist();sfx('ok');say([L('Chachay','Ruka! Fey! Tañi ruka.','¡Casa! ¡Eso! Mi casa.','House! That\'s it! My house.'),N('Se ríe. «La niebla viene y se va. A veces se lleva una palabra, y otro te la devuelve. Así es.» Su ruka, dice, está pasada la loma. Desde aquí no se ve.','He laughs. "The fog comes and goes. Sometimes it takes a word, and someone else gives it back. That is how it is." His ruka, he says, is past the hill. From here it cannot be seen.')])}))}

/* the first form: one wekufü that keeps changing its shape */
Object.assign(ET,{
  nf_walk:{name:'Wüne tromü',hp:340,atk:12,xp:400,gold:[160,160],boss:true,bs:104,spres:1,first:1},
  nf_fly:{name:'Wüne tromü',hp:340,atk:12,xp:400,gold:[160,160],boss:true,bs:104,spres:1,first:1,fly:true},
  nf_veil:{name:'Wüne tromü',hp:340,atk:12,xp:400,gold:[160,160],boss:true,bs:104,spres:1,first:1,thick:1}});
Object.assign(KY_ART,{nf_walk:{src:'ngoyam',hue:200,sat:.25,br:1.35,k:1.5},nf_fly:{src:'fmewlen',hue:220,sat:.2,br:1.45,k:1.2},nf_veil:{src:'ngoysum',hue:210,sat:.15,br:1.6,k:1}});
for(const t of ['nf_walk','nf_fly','nf_veil']){const a=KY_ART[t];
  if(typeof SPR2!=='undefined'&&SPR2[a.src]){SPR2[t]=SPR2[a.src];if(SPR2[a.src+'@b'])SPR2[t+'@b']=SPR2[a.src+'@b']}
  if(typeof GEMD!=='undefined'&&GEMD.sz&&GEMD.sz[a.src]&&!GEMD.sz[t]){const z=GEMD.sz[a.src];GEMD.sz[t]={cw:Math.round(z.cw*a.k),ch:Math.round(z.ch*a.k),bw:Math.round(z.bw*a.k),bh:Math.round(z.bh*a.k)}}}
Object.assign(KY_HABIT,{nf_walk:{r:'küpa',pre:'',es:'Suele venir, y suele irse.',en:'It usually comes, and usually goes.'},nf_fly:{r:'küpa',pre:'',es:'Suele venir, y suele irse.',en:'It usually comes, and usually goes.'},nf_veil:{r:'küpa',pre:'',es:'Suele venir, y suele irse.',en:'It usually comes, and usually goes.'}});
if(typeof BEST!=='undefined'){const b=['Wüne tromü, la primera niebla: el momento en que el olvido, que era solo clima, se juntó por primera vez. No tenía voz. Cambiaba de forma. Lo deshizo el canto entero.','Wüne tromü, the first fog: the moment when the forgetting, which was only weather, first held together. It had no voice. It kept changing shape. The whole song undid it.'];BEST.nf_walk=BEST.nf_fly=BEST.nf_veil=b}
const KF_FORMS=['nf_walk','nf_fly','nf_veil'];
const KF_FORMTXT={nf_walk:['La niebla se derrama hacia abajo y echa piernas: ahora camina.','The fog spills downward and grows legs: now it walks.'],nf_fly:['La niebla se levanta en jirones y se queda en el aire: ahora vuela.','The fog rises in wisps and stays in the air: now it flies.'],nf_veil:['La niebla se adelgaza hasta ser un velo: los golpes la atraviesan a medias.','The fog thins to a veil: blows pass half through it.']};
{const _ea=kyEnemyAct;kyEnemyAct=function(e,fx,fxe,hitsFx,hitP){if(!ET[e.t]||!ET[e.t].first)return _ea.apply(this,arguments);
  e.nfT=(e.nfT||0)+1;
  if(e.nfT%2===0){const nt=KF_FORMS[(KF_FORMS.indexOf(e.t)+1)%3];e.t=nt;e.gr=0;fx.push(KF_FORMTXT[nt][0]);fxe.push(KF_FORMTXT[nt][1]);hitsFx.push(()=>{sfx('cast');B.flash=8});return true}
  if(e.nfT%5===0){if((S.sp||0)>0){S.sp--;fx.push('La niebla te pasa por la cara. Por un momento no sabes qué ibas a decir (−✦).');fxe.push('The fog crosses your face. For a moment you do not know what you were going to say (−✦).');hitsFx.push(()=>pop(60,30,'−✦','#c0b8ff'));return true}}
  return false}}
/* it has no voice yet: Weupin meets silence */
{const _wu=kyWeupin;kyWeupin=function(){const bo=B&&aliveE().find(e=>ET[e.t].boss&&e.hp>0);
  if(bo&&ET[bo.t].first){B.wpCd=2;return say([N('Le hablas, y esperas que te conteste algo, lo que sea. No contesta. No es que no quiera: todavía no tiene voz. Ni siquiera una mentira.','You speak to it, and wait for it to answer something, anything. It does not. It is not that it will not: it has no voice yet. Not even a lie.')],enemyPhase)}
  return _wu.apply(this,arguments)}}
/* the whole song: once it is worn thin, the hero can call it */
const kfSongReady=()=>{const bo=B&&aliveE().find(e=>ET[e.t]&&ET[e.t].first&&e.hp>0);return bo&&bo.hp<=bo.max*.35?bo:null};
{const _mo=kyMenuOpts;kyMenuOpts=function(en){const o=_mo.apply(this,arguments);const bo=kfSongReady();
  if(bo)o.unshift({m:'Kom ül',g:en?'the whole song: all eight together':'todo el canto: los ocho juntos',v:'kykomul'});return o}}
{const _mp=kyMenuPick;kyMenuPick=function(v){if(v!=='kykomul')return _mp.apply(this,arguments);const bo=kfSongReady();if(!bo){battleMenu();return true}
  kyAsk({m:'ülkantu___!',es:'Con Liwen: «¡cantemos los dos!»',en:'With Liwen: "let\'s sing, the two of us!"'},[['ülkantuyu','cantemos los dos','let\'s sing, the two of us'],['ülkantuiñ','cantemos todos','let\'s all sing'],['ülkantun','canto','I sing']],'ülkantuyu',
    {ülkantuiñ:['-iñ son tres o más, y Nawel se quedó del otro lado. Aquí son dos.','-iñ is three or more, and Nawel stayed on the other side. Here you are two.'],_:['-n eres tú solo. Liwen canta contigo.','-n is you alone. Liwen sings with you.']},
    ()=>{const head=L(S.name,'Ülkantuyu!','¡Cantemos los dos!','Let\'s sing, the two of us!');head.fx=()=>{sfx('cast');B.flash=16;B.shake=8};
      bo.pend=bo.hp;bo.hp=0;
      const eff=N('Liwen toca el kultrun y tú cantas, y uno por uno los ocho vuelven a sonar: la pifilka, la trutruka, la kaskawilla, la trompe, el küllküll, la wada, el ñolkiñ. La niebla trata de cambiar de forma y no puede: el canto la llena entera, por dentro, como la luz llena un cuarto.','Liwen plays the kultrun and you sing, and one by one the eight sound again: the pifilka, the trutruka, the kaskawilla, the trompe, the küllküll, the wada, the ñolkiñ. The fog tries to change its shape and cannot: the song fills it all, from inside, as light fills a room.');
      eff.fx=kyHitFx;kyAfterHits([head,eff])});return true}}
function kfFirstWon(){const F=S.flags;F.ky_first=1;persist();
  say([{...N('La primera niebla se abre como un puño que se suelta. Adentro no hay nada: ni cara, ni voz, ni nombre. Solo un frío que se va.','The first fog opens like a fist letting go. Inside there is nothing: no face, no voice, no name. Only a cold that leaves.'),fx:()=>kzPan('ilu_first_end')},
    N('Pero no se va hacia atrás. Se va hacia adelante: un hilo gris, larguísimo, que tira hacia lo que todavía no ha pasado, como si alguien lo estuviera enrollando desde muy lejos.','But it does not go backward. It goes forward: a grey thread, endlessly long, pulling toward what has not happened yet, as if someone were winding it in from very far away.'),
    L('Liwen','Ngoymatulfe... kuyfi mew ngelay, fewla mew ka ngelay. Ka antü mew müley.','Ngoymatulfe... no está en lo antiguo, y tampoco en el ahora. Está en otro tiempo.','Ngoymatulfe... it is not in the old time, and not in the now either. It is in another time.')],()=>kfPull())}

/* the very old time is drawn pale and cold, like a memory nobody has told yet */
{const _et=kyEraTint;kyEraTint=function(c){if(M&&M.era==='deep'){c.save();c.globalCompositeOperation='color';c.fillStyle='rgba(150,170,190,.38)';c.fillRect(0,0,LW,LH);
    c.globalCompositeOperation='source-over';c.fillStyle='rgba(220,230,240,.10)';c.fillRect(0,0,LW,LH);c.restore();return}return _et.apply(this,arguments)}}

/* Nawel waits on the summit; the quest list and the guide */
kyPushEnts('kr_kuru',[{id:'kf_nawel',kind:'npc',look:'nawel',x:27,y:4,dir:'right',fixed:1,req:'ky_rimu2_done',flag:'ky_barrier',talk:()=>kfBarrier(),bub:['Kom ül...']}]);
{const _ql=questLines;questLines=function(){const F=S.flags;const ls=_ql.apply(this,arguments);if(!F.ky_rimu2_done)return ls;
  const i=ls.findIndex(l=>/Kom ül/.test(l.m||''));if(i>=0)ls.splice(i,1);
  const q=!F.ky_barrier?['Kom ül','En la cumbre de los cerros de la tormenta, Nawel espera junto al cielo roto.','On the summit of the storm hills, Nawel waits by the torn sky.']:!F.ky_first?['Wüne tromü','Al este del llano gris, un anillo de piedras donde la niebla no se va.','East of the grey plain, a ring of stones where the fog does not leave.']:!F.ky_pass?['Kom ül','El hilo gris tira hacia adelante.','The grey thread pulls forward.']:['Santiago','Santiago, en otro tiempo. Lo que sigue (la torre) se está construyendo.','Santiago, in another time. What comes next (the tower) is being built.'];
  ls.splice(Math.max(0,ls.length-1),0,L('',(F.ky_pass?'■ ':'▶ ')+q[0],q[1],q[2]));return ls}}
{const _gt=guideTarget;guideTarget=function(){const F=S.flags;if(F.ky_rimu2_done&&!F.ky_first){if(!F.ky_barrier)return{map:'kr_kuru',q:'Kom ül',es:'Nawel, en la cumbre.',en:'Nawel, on the summit.'};return{map:'kd_deep',q:'Wüne tromü',es:'El anillo de piedras.',en:'The ring of stones.'}}
  return _gt.apply(this,arguments)}}
setTimeout(()=>{if(typeof MCHK==='undefined'||typeof MSET==='undefined')return;
  MSET.kybar=s=>{for(const f of ['ky_rimu','ky_rimu1_done','ky_awkin','ky_rimu2_done','inst_ñolkiñ','ky_barrier','ky_nawel_stay'])s.flags[f]=1;s.flags.inst_n=8};
  const B0=['intro','pentu','kyarc2','kywlof','kymakun','kytruf','kypewun','kvlow','kypewun1','kytraf','kypewun2','kywal1','kywal1d','kywal2d','kyrim','kyrim1d','kyecho'];
  MSET.kybar0=s=>{for(const f of ['ky_awkin','ky_rimu2_done','inst_ñolkiñ'])s.flags[f]=1;s.flags.inst_n=8};
  MCHK.push({m:'Kuyfi · Final 1 · Kom ül',es:'La cumbre: Nawel se despide, el canto abre la barrera',en:'The summit: Nawel says goodbye, the song opens the barrier',lvl:24,at:['kr_kuru',27,5],set:B0.concat(['kybar0'])},
    {m:'Kuyfi · Final 2 · Tromü mapu',es:'Lo muy antiguo, y la primera niebla',en:'The very old time, and the first fog',lvl:25,at:['kd_deep',2,7],set:B0.concat(['kybar0','kybar'])},
    {m:'Kuyfi · Final 2 · Wüne tromü',es:'Prueba: la primera forma',en:'Test: the first form',lvl:25,at:['kd_deep',25,7],set:B0.concat(['kybar0','kybar']),fight:['nf_walk']})},0);


/* ============================================================
   STAGE 3 (Dec 12): the pull, the present, the passage
   - The grey thread drags the hero and Liwen forward through time. Liwen's hand slips; she is flung back toward her own
     time, calling "Ka pewayu!" (we will see each other again, the two of us).
   - The pull passes through the present: the hero falls into today's lof, where the kuku sits by the kütral singing the
     whole song with her eyes closed. She knows it because she sang it as a girl. She shows the faded cord Ayün tied on her
     wrist, and says who she is: "Iñche Liwen. Eymi tañi kuku." (kuku goes both ways, between a woman and her son's child)
   - She grabs the hero's wrist as the thread pulls again ("Amuyu!"), and is carried along. In the passage between the
     times Ngoymatulfe throws what it has (broken rings, threads, hollows that swallow); the hero dodges while the kuku sings
     and calls out where each one comes from (wenu, minche, wele, man). Her song keeps the hero whole: you cannot lose.
   - They land in a Santiago of another time, grey and quiet. Stage 4 (the tower) is next.
   ============================================================ */
function kfPull(){const F=S.flags;
  say([N('El hilo gris se tensa. El suelo se inclina, como si todo el llano se fuera cuesta abajo hacia mañana.','The grey thread goes taut. The ground tilts, as if the whole plain were sliding downhill toward tomorrow.'),
    L('Liwen','Kelluaeyu!','¡Te voy a ayudar!','I will help you!'),
    N('Liwen te agarra de la mano. Y el hilo tira.','Liwen grabs your hand. And the thread pulls.')],()=>kfOverlay('pull',()=>{
      say([L('Liwen','Ka pewayu!','¡Nos vamos a volver a ver, los dos!','We will see each other again, the two of us!'),
        N('Su mano se te escapa de la tuya. La ves caer hacia atrás, hacia una luz tibia que huele a humo de fogón: su tiempo, su lof, sus tardes largas. Te quedas sin ella en el túnel, y el hilo tira, y tira.','Her hand slips from yours. You see her fall backward, toward a warm light that smells of hearth smoke: her time, her lof, her long evenings. You are left alone in the tunnel, and the thread pulls, and pulls.')],()=>kfPresent())}))}
function kfPresent(){const F=S.flags,n=nm();
  loadMap('kp_lof',17,9,true);P.dir='up';
  setTimeout(()=>say([N('Caes de rodillas en tierra conocida. Es el lof de hoy. El kütral está encendido.','You fall to your knees on ground you know. It is the lof of today. The kütral is lit.'),
    N('Junto al fuego está tu kuku, con los ojos cerrados, cantando. No es una canción cualquiera: es el canto entero, el de los ocho. Lo canta bajito, como quien lo sabe desde niña.','By the fire is your kuku, eyes closed, singing. It is not just any song: it is the whole song, the song of the eight. She sings it softly, like someone who has known it since she was a girl.'),
    N('Abre los ojos. Te mira como si te hubiera estado esperando mucho, mucho tiempo.','She opens her eyes. She looks at you as if she had been waiting for you a long, long time.'),
    L('Kuku','Fey ta eymi.','Eres tú.','It is you.'),
    N('Levanta la muñeca. Tiene un cordón rojo y negro, desteñido de tan viejo, con el mismo nudo que Ayün te amarró a ti en el pewen viejo.','She lifts her wrist. There is a red and black cord on it, faded with age, with the same knot Ayün tied on yours at the old pewen.'),
    L('Kuku','Ayün ñi trarin. Iñche ka.','El cordón de Ayün. Yo también.','Ayün\'s cord. Me too.'),
    L(S.name,'... Liwen?','... ¿Liwen?','... Liwen?'),
    L('Kuku','Iñche Liwen. Eymi tañi kuku.','Yo soy Liwen. Tú eres mi kuku.','I am Liwen. You are my kuku.'),
    N('Así se nombran la abuela y los hijos de su hijo: kuku, de ida y de vuelta. Todo este tiempo caminaste al lado de tu kuku, cuando era niña.','That is what a grandmother and her son\'s children call each other: kuku, both ways. All this time you walked beside your kuku, when she was a girl.'),
    N('El hilo gris vuelve a tensarse en tu espalda. El fuego se tuerce hacia un lado.','The grey thread goes taut at your back again. The fire bends to one side.'),
    L('Kuku','Kiñe rupa ka kelluaeyu. Amuyu!','Una vez más te voy a ayudar. ¡Vamos, los dos!','Once more I will help you. Let\'s go, the two of us!')],()=>
    kyAsk({m:'amu___!',es:'Contéstale como le contestabas en el lof antiguo',en:'Answer her as you did in the old lof'},[['amuyu','vamos los dos','let\'s go, the two of us'],['amuiñ','vamos todos','let\'s all go'],['amun','me voy','I go']],'amuyu',
      {amuiñ:['-iñ son tres o más. Esta vez son dos: ella y tú.','-iñ is three or more. This time it is two: her and you.'],_:['-n eres tú solo. Ella viene contigo.','-n is you alone. She is coming with you.']},
      ()=>{F.ky_kuku_known=1;persist();
        say([L(S.name,'Amuyu!','¡Vamos, los dos!','Let\'s go, the two of us!'),{...N('Tu kuku te agarra de la muñeca, fuerte, como agarraba Liwen. El hilo tira, y esta vez arrastra a tu kuku contigo.','Your kuku grabs your wrist, hard, the way Liwen did. The thread pulls, and this time it drags your kuku along with you.'),fx:()=>kzPan('ilu_kuku_reveal')},
          N('(En el paso entre los tiempos, Ngoymatulfe les va a tirar lo que tenga. Tu kuku canta y te avisa de dónde viene cada cosa: wenu, arriba; minche, abajo; wele, a la izquierda; man, a la derecha. Muévete con las flechas, o arrastrando.)','(In the passage between the times Ngoymatulfe will throw whatever it has at you. Your kuku sings and warns you where each thing comes from: wenu, above; minche, below; wele, from the left; man, from the right. Move with the arrows, or by dragging.)')],
          ()=>kfOverlay('dodge',r=>kfArrive(r)))})),500)}
function kfArrive(r){const F=S.flags;F.ky_pass=1;F.ky_pass_hits=r&&r.hits||0;persist();
  loadMap('kf_stgo',17,3,true);P.dir='down';
  setTimeout(()=>say([{...N('Salen del túnel a una calle de Santiago. Es Santiago, pero no es el de hoy: las torres son más altas, los letreros brillan en blanco, sin palabras, y la gente camina rápido, callada, sin mirarse.','You come out of the tunnel onto a street in Santiago. It is Santiago, but not the Santiago of today: the towers are taller, the signs glow white with no words on them, and people walk fast, silent, not looking at each other.'),fx:()=>kzPan('ilu_future_street')},
    N(r&&r.hits<=2?'Tu kuku tiene la voz gastada de tanto cantar, pero no te dejó caer ni una vez.':'Tu kuku tiene la voz gastada de tanto cantar. Te alcanzaron varias veces, pero su canto te mantuvo entero.',r&&r.hits<=2?'Your kuku\'s voice is worn from so much singing, but she did not let you fall once.':'Your kuku\'s voice is worn from so much singing. Several things reached you, but her song kept you whole.'),
    L('Kuku','Faw müley.','Aquí está.','It is here.'),
    N('Muy arriba, sobre las torres, un anillo de niebla violeta gira despacio, enorme. Algo, adentro, los está mirando.','High above, over the towers, a ring of violet fog turns slowly, enormous. Something inside it is watching you.'),
    N('(Lo que sigue, Ngoymatulfe y la torre, todavía se está construyendo.)','(What comes next, Ngoymatulfe and the tower, is still being built.)')],()=>kyHidePanel()),500)}
/* Santiago of another time: the plaza of the waria, grey and quiet, the shops shut, the signs blank */
MAPS.kf_stgo=Object.assign({},MAPS.s_plaza,{name:'Santiago · ka antü',g:{es:'Santiago, en otro tiempo',en:'Santiago, in another time'},region:'future',era:'future',fog:1,song:'waria',
  rows:MAPS.s_plaza.rows.map(r=>r.replace(/[@V]/g,',')),edges:{},doors:{},
  bld:Object.fromEntries(Object.entries(MAPS.s_plaza.bld||{}).filter(([k,v])=>!v.mural).map(([k,v])=>[k,Object.assign({},v,{door:undefined})])),
  signs:{'24,10':[N('Un letrero blanco que brilla. No dice nada. Donde antes había un nombre, hay luz.','A white sign that glows. It says nothing. Where a name used to be, there is light.')]},
  ents:[{id:'kf_kuku',kind:'npc',look:'kuku',fem:1,x:18,y:3,dir:'down',fixed:1,talk:()=>say([L('Kuku','Kelluaeyu, kuku.','Te voy a ayudar, kuku.','I will help you, kuku.'),N('Tu kuku mira el anillo violeta en el cielo y no le suelta la mano a la tuya.','Your kuku looks at the violet ring in the sky and does not let go of your hand.')],()=>choose({es:'(Mientras se construye la torre)',en:'(While the tower is being built)'},[{m:'Wiñotuyu',g:G({es:'volver a los cerros de la tormenta',en:'go back to the storm hills'}),v:1},{m:'Mülekayu faw',g:G({es:'quedarse aquí',en:'stay here'}),v:0}],v=>{if(v)loadMap('kr_kuru',28,4,true)},true)),bub:['♪ ...']},
    {id:'kf_walk1',kind:'npc',look:'walker',x:8,y:3,path:[[4,3],[14,3]],pause:20,talk:()=>say([N('Pasa sin mirarte. Cuando le hablas, abre la boca, y no le sale nada.','He walks past without looking at you. When you speak to him, he opens his mouth, and nothing comes out.')])},
    {id:'kf_walk2',kind:'npc',look:'gatherer',fem:1,x:26,y:13,path:[[22,13],[32,13]],pause:30,talk:()=>say([N('Una mujer con un teléfono apagado en la mano. «Yo sabía una canción», dice en castellano, «pero no me acuerdo de cuál.»','A woman with a dark phone in her hand. "I used to know a song," she says in Spanish, "but I cannot remember which."')])}]});
/* another time is drawn grey and violet */
{const _et=kyEraTint;kyEraTint=function(c){if(M&&M.era==='future'){c.save();c.globalCompositeOperation='color';c.fillStyle='rgba(120,100,160,.42)';c.fillRect(0,0,LW,LH);c.globalCompositeOperation='source-over';c.fillStyle='rgba(40,20,60,.12)';c.fillRect(0,0,LW,LH);c.restore();return}return _et.apply(this,arguments)}}

/* ---------------- the overlay: the pull (a short scene) and the passage (the dodge) ---------------- */
function kfOverlay(kind,done){
  const cvG=document.getElementById('cv'),rc=cvG.getBoundingClientRect(),W=LW,H=LH;
  const ov=document.createElement('canvas');ov.width=W;ov.height=H;ov.id='kfov';
  ov.style.cssText='position:fixed;left:'+rc.left+'px;top:'+rc.top+'px;width:'+rc.width+'px;height:'+rc.height+'px;image-rendering:pixelated;z-index:9000;touch-action:none';
  document.body.appendChild(ov);const c=ov.getContext('2d');c.imageSmoothingEnabled=false;
  const en=S.gloss==='en',hints=!!S.hints;
  const sk=document.createElement('button');sk.textContent=en?'Skip ▶':'Saltar ▶';
  sk.style.cssText='position:fixed;right:14px;bottom:14px;z-index:9001;padding:8px 14px;font:600 14px sans-serif;color:#f3ead2;background:rgba(0,0,0,.55);border:1px solid rgba(243,234,210,.5);border-radius:6px;opacity:.7';
  document.body.appendChild(sk);
  const pm=mode;mode='kfpass';let t=0,fin=false,hits=0;
  const okI=i=>i&&i.complete&&i.naturalWidth>0,GA=typeof GEMI!=='undefined'?GEMI:null;
  if(typeof kyHidePanel==='function')kyHidePanel();
  const TUN=kind==='dodge'&&typeof PBGI!=='undefined'&&okI(PBGI.passage)?PBGI.passage:GA&&GA.en&&okI(GA.en.tt_tunnel_cold)?GA.en.tt_tunnel_cold:null;
  const TT=GA&&GA.idl&&GA.idl.tt_attacks&&GA.idl.tt_attacks.length===3&&GA.idl.tt_attacks.every(okI)?GA.idl.tt_attacks:null;   /* Gemini's ring, thread and hollow */
  const heroC=(()=>{try{return ctCharSprite(heroLook(),'down',0)}catch(e){return null}})();
  const liwC=(()=>{try{return ctCharSprite('liwen','down',0)}catch(e){return null}})();
  const kukuC=(()=>{try{return ctCharSprite('kuku','down',0)}catch(e){return null}})();
  const end=()=>{if(fin)return;fin=true;ov.remove();sk.remove();mode=pm==='kfpass'?'map':pm;for(const k in held)held[k]=0;done&&done({hits})};
  sk.onclick=e=>{e.stopPropagation();end()};
  /* the tunnel: the passage art if it has come, else the time-travel tunnel, else rings of light */
  function bg(){c.fillStyle='#120c1e';c.fillRect(0,0,W,H);
    if(TUN){const k=1.15+.08*Math.sin(t/90),w=W*k,h=w*TUN.naturalHeight/TUN.naturalWidth;c.globalAlpha=.85;c.drawImage(TUN,(W-w)/2,(H-h)/2,w,h);c.globalAlpha=1}
    for(let i=0;i<9;i++){const r=((t*1.6+i*28)%260);c.strokeStyle='rgba(200,190,255,'+(.08+.25*(r/260))+')';c.lineWidth=1;c.beginPath();c.ellipse(W/2,H/2,r,r*.72,0,0,6.283);c.stroke()}
    for(let i=0;i<24;i++){const a=i*0.9+t/140,r=((t*2.2+i*37)%180);c.fillStyle='rgba(230,225,255,.5)';c.fillRect(Math.round(W/2+Math.cos(a)*r*1.2),Math.round(H/2+Math.sin(a)*r*.8),1,1)}}
  function cap(s,sub,col){c.save();c.font='bold 11px sans-serif';c.textAlign='center';c.fillStyle='rgba(0,0,0,.55)';c.fillRect(0,H-(sub?34:22),W,sub?34:22);c.fillStyle=col||'#fff4d8';c.fillText(s,W/2,H-(sub?20:8));if(sub){c.font='9px sans-serif';c.fillStyle='#c8c0e0';c.fillText(sub,W/2,H-7)}c.restore()}
  const spr=(im,x,y,a)=>{if(!im)return;c.save();c.globalAlpha=a==null?1:a;c.drawImage(im,Math.round(x-im.width/2),Math.round(y-im.height/2));c.restore()};
  if(kind==='pull'){const D=7.2*60;
    (function loop(){if(fin)return;t++;bg();const k=Math.min(1,t/D);
      const hx=W/2-8+Math.sin(t/30)*6,hy=H/2+Math.cos(t/40)*5;spr(heroC,hx,hy);
      if(t<D*.5){spr(liwC,hx+14,hy+2)}
      else{const u=(t-D*.5)/(D*.5),lx=hx+14+u*120,ly=hy+2-u*70;c.save();c.fillStyle='rgba(255,200,120,'+(.25*u)+')';c.beginPath();c.arc(W-30,30,20+u*30,0,6.283);c.fill();c.restore();spr(liwC,lx,ly,1-u*.6)}
      if(t<D*.5)cap(en?'Liwen holds on to your hand.':'Liwen te tiene de la mano.');else cap('«Ka pewayu!»',hints?(en?'we will see each other again, the two of us':'nos volveremos a ver, los dos'):'');
      if(t>=D)return end();requestAnimationFrame(loop)})();return}
  /* the passage: dodge what Ngoymatulfe throws while the kuku sings */
  const DUR=40*60,SIDES={up:['Wenu!',en?'above':'arriba'],down:['Minche!',en?'below':'abajo'],left:['Wele!',en?'from the left':'por la izquierda'],right:['Man!',en?'from the right':'por la derecha']};
  let px=W/2,py=H/2,ptr=null,next=90,warn=null,flash=0,inv=0;const hz=[];
  ov.addEventListener('pointerdown',e=>{const b=ov.getBoundingClientRect();ptr={x:(e.clientX-b.left)*W/b.width,y:(e.clientY-b.top)*H/b.height};ov.setPointerCapture(e.pointerId)});
  ov.addEventListener('pointermove',e=>{if(!ptr)return;const b=ov.getBoundingClientRect();ptr={x:(e.clientX-b.left)*W/b.width,y:(e.clientY-b.top)*H/b.height}});
  ov.addEventListener('pointerup',()=>{ptr=null});
  function spawn(side){const sp=1.25+Math.min(1.2,t/DUR*1.4),r=Math.random();
    if(r<.42){/* a thread lashing across */const y=Math.max(20,Math.min(H-40,py+(Math.random()-.5)*50)),x=side==='left'?-70:W+70;
      if(side==='left'||side==='right')hz.push({k:'thread',x,y,vx:side==='left'?sp*1.5:-sp*1.5,vy:0,len:64});
      else hz.push({k:'thread',x:Math.max(20,Math.min(W-20,px+(Math.random()-.5)*50)),y:side==='up'?-70:H+70,vx:0,vy:side==='up'?sp*1.5:-sp*1.5,len:64,vert:1})}
    else if(r<.8){/* a broken ring spinning in */const o={k:'ring',a:0};if(side==='left'){o.x=-12;o.y=py;o.vx=sp;o.vy=0}else if(side==='right'){o.x=W+12;o.y=py;o.vx=-sp;o.vy=0}else if(side==='up'){o.x=px;o.y=-12;o.vx=0;o.vy=sp}else{o.x=px;o.y=H+12;o.vx=0;o.vy=-sp}hz.push(o)}
    else{/* a hollow that pulls */hz.push({k:'hollow',x:side==='left'?10:side==='right'?W-10:px,y:side==='up'?10:side==='down'?H-30:py,life:200})}}
  (function loop(){if(fin)return;t++;bg();
    /* move */const spd=1.7;let dx=(held.right?1:0)-(held.left?1:0),dy=(held.down?1:0)-(held.up?1:0);
    if(ptr){const ax=ptr.x-px,ay=ptr.y-py,d=Math.hypot(ax,ay);if(d>2){dx=ax/d;dy=ay/d}}
    px=Math.max(18,Math.min(W-18,px+dx*spd));py=Math.max(18,Math.min(H-44,py+dy*spd));
    /* the kuku calls, then it comes */
    if(!warn&&t>=next&&t<DUR-120){const ss=Object.keys(SIDES);warn={side:ss[Math.floor(Math.random()*4)],t:40}}
    if(warn){warn.t--;const s=warn.side;c.fillStyle='rgba(255,230,140,'+(.35+.35*Math.sin(t/3))+')';
      if(s==='up')c.fillRect(0,0,W,4);if(s==='down')c.fillRect(0,H-40,W,4);if(s==='left')c.fillRect(0,0,4,H-36);if(s==='right')c.fillRect(W-4,0,4,H-36);
      if(warn.t<=0){spawn(s);if(t>DUR*.5&&Math.random()<.35)spawn(s);next=t+Math.max(42,90-Math.floor(t/DUR*48));warn.last=s;kfWarnLast=s;warn=null}}
    /* the hazards */
    for(const h of hz){if(h.dead)continue;
      if(h.k==='thread'&&TT){h.x+=h.vx;h.y+=h.vy;const im=TT[1];c.save();c.translate(h.x,h.y);if(h.vert)c.rotate(Math.PI/2);c.scale(1.6,1.6);c.drawImage(im,-im.width/2,-im.height/2+Math.sin(t/5)*2);c.restore();
        const hit=h.vert?Math.abs(px-h.x)<7&&Math.abs(py-h.y)<h.len/2:Math.abs(py-h.y)<7&&Math.abs(px-h.x)<h.len/2;if(hit&&!inv){hits++;inv=50;flash=12;h.dead=1}
        if(h.x<-120||h.x>W+120||h.y<-120||h.y>H+120)h.dead=1}
      else if(h.k==='thread'){h.x+=h.vx;h.y+=h.vy;c.strokeStyle='#b8b4c8';c.lineWidth=3;c.beginPath();
        if(h.vert){for(let i=0;i<=8;i++){const yy=h.y-h.len/2+i*h.len/8,xx=h.x+Math.sin(i+t/4)*4;i?c.lineTo(xx,yy):c.moveTo(xx,yy)}}else{for(let i=0;i<=8;i++){const xx=h.x-h.len/2+i*h.len/8,yy=h.y+Math.sin(i+t/4)*4;i?c.lineTo(xx,yy):c.moveTo(xx,yy)}}c.stroke();
        const hit=h.vert?Math.abs(px-h.x)<7&&Math.abs(py-h.y)<h.len/2:Math.abs(py-h.y)<7&&Math.abs(px-h.x)<h.len/2;if(hit&&!inv){hits++;inv=50;flash=12;h.dead=1}
        if(h.x<-120||h.x>W+120||h.y<-120||h.y>H+120)h.dead=1}
      else if(h.k==='ring'&&TT){h.x+=h.vx;h.y+=h.vy;h.a+=.15;c.save();c.translate(h.x,h.y);c.rotate(h.a);c.drawImage(TT[0],-TT[0].width/2,-TT[0].height/2);c.restore();
        if(Math.hypot(px-h.x,py-h.y)<13&&!inv){hits++;inv=50;flash=12;h.dead=1}if(h.x<-30||h.x>W+30||h.y<-30||h.y>H+30)h.dead=1}
      else if(h.k==='ring'){h.x+=h.vx;h.y+=h.vy;h.a+=.15;c.save();c.translate(h.x,h.y);c.rotate(h.a);c.strokeStyle='#6a5a48';c.lineWidth=4;c.beginPath();c.arc(0,0,9,0,4.4);c.stroke();c.strokeStyle='#b090ff';c.lineWidth=1;c.beginPath();c.arc(0,0,9,0,4.4);c.stroke();c.restore();
        if(Math.hypot(px-h.x,py-h.y)<13&&!inv){hits++;inv=50;flash=12;h.dead=1}if(h.x<-30||h.x>W+30||h.y<-30||h.y>H+30)h.dead=1}
      else{h.life--;const ax=px-h.x,ay=py-h.y,d=Math.hypot(ax,ay)||1;h.x+=ax/d*.55;h.y+=ay/d*.55;const r=8+Math.sin(t/6)*2;
        if(TT){const im=TT[2],k=(r+4)/(im.width/2);c.save();c.translate(h.x,h.y);c.rotate(t/20);c.scale(k,k);c.drawImage(im,-im.width/2,-im.height/2);c.restore()}else{
        c.fillStyle='rgba(90,90,110,.8)';c.beginPath();c.arc(h.x,h.y,r+4,0,6.283);c.fill();c.fillStyle='#0a0810';c.beginPath();c.arc(h.x,h.y,r-2,0,6.283);c.fill();}
        if(d<12&&!inv){hits++;inv=50;flash=12;h.dead=1}if(h.life<=0)h.dead=1}}
    /* the two of you, and her song around you */
    if(inv>0)inv--;const sh=.25+.15*Math.sin(t/8)+(flash>0?.4:0);if(flash>0)flash--;
    c.strokeStyle='rgba(255,232,150,'+sh+')';c.lineWidth=1;for(let i=0;i<3;i++){c.beginPath();c.arc(px,py,14+i*4+Math.sin(t/7+i)*2,0,6.283);c.stroke()}
    spr(heroC,px-5,py,inv%10>4?.5:1);spr(kukuC,px+8,py+2,inv%10>4?.5:1);
    /* the song meter and her calls */
    const left=Math.max(0,Math.ceil((DUR-t)/60));c.save();c.font='bold 9px sans-serif';c.fillStyle='#fff4d8';c.fillText((en?'Kuku\'s song':'El canto de la kuku')+' · '+left+'s',6,12);c.restore();
    if(warn){const s=SIDES[warn.side];cap('Kuku: «'+s[0]+'»',hints?s[1]:'','#ffe890')}else cap(en?'Move with the arrows, or drag.':'Muévete con las flechas, o arrastrando.');
    if(t>=DUR)return end();requestAnimationFrame(loop)})()}
let kfWarnLast=null;
setTimeout(()=>{if(typeof MCHK==='undefined'||typeof MSET==='undefined')return;
  MSET.kyfirst=s=>{for(const f of ['ky_first','kd_word'])s.flags[f]=1};
  const B0=['intro','pentu','kyarc2','kywlof','kymakun','kytruf','kypewun','kvlow','kypewun1','kytraf','kypewun2','kywal1','kywal1d','kywal2d','kyrim','kyrim1d','kyecho','kybar0','kybar','kyfirst'];
  MCHK.push({m:'Kuyfi · Final 3 · el tirón y la kuku',es:'Tras la primera niebla: el hilo, Liwen, la kuku de hoy, el paso',en:'After the first fog: the thread, Liwen, the kuku of today, the passage',lvl:25,at:['kd_deep',25,7],set:B0})},0);

/* coming back to the very old time after the first fog (a reload, a checkpoint): the thread is still pulling */
{const _lm=loadMap;loadMap=function(id){const r=_lm.apply(this,arguments);const F=S&&S.flags;if(id==='kd_deep'&&F&&F.ky_first&&!F.ky_pass&&!kfPulling){kfPulling=1;setTimeout(()=>{kfPulling=0;if(CUR==='kd_deep'&&!active)kfPull()},700)}return r}}
let kfPulling=0;

/* Gemini's backdrop for the very old time (src/kuybgs.js): used once it has loaded, else the greyed field */
{const _lm=loadMap;loadMap=function(id){if(id==='kd_deep'&&MAPS.kd_deep&&typeof paintedBG==='function'&&paintedBG('deep')){MAPS.kd_deep.bg='deep';MAPS.kd_deep.fog=0}return _lm.apply(this,arguments)}}
