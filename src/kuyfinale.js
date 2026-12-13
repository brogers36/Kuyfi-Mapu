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
          N('El hueco en las nubes se abre como un ojo. Detrás no hay cielo: hay una niebla vieja, más vieja que todo.','The gap in the clouds opens like an eye. Behind it there is no sky: there is an old fog, older than everything.'),
          N('Y muy lejos, en otra parte, se oye algo como muchos anillos de piedra que se sueltan a la vez, y muchas voces que alguien arrastra hacia adelante, lejos, lejos.','And very far off, somewhere else, there is a sound like many rings of stone coming loose at once, and many voices being dragged forward, far, far away.'),
          N('Lo último que ves de este lado es a Nawel en la cumbre, con la mano en alto.','The last thing you see on this side is Nawel on the summit, his hand raised.')],()=>{loadMap('kd_deep',2,7,true);
          setTimeout(()=>say([N('Aterrizan en un llano gris. No hay lof, ni ruka, ni humo de fogón. Solo niebla que viene y se va, como el tiempo de un día cualquiera.','You land on a grey plain. No lof, no ruka, no hearth smoke. Only fog that comes and goes, like the weather on any day.'),
            L('Liwen','Kuyfi kuyfi... Kallfüray petu llegulay.','Lo muy antiguo... Kallfüray todavía no ha nacido.','The very old time... Kallfüray has not been born yet.')]),500)})}))}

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
  say([N('La primera niebla se abre como un puño que se suelta. Adentro no hay nada: ni cara, ni voz, ni nombre. Solo un frío que se va.','The first fog opens like a fist letting go. Inside there is nothing: no face, no voice, no name. Only a cold that leaves.'),
    N('Pero no se va hacia atrás. Se va hacia adelante: un hilo gris, larguísimo, que tira hacia lo que todavía no ha pasado, como si alguien lo estuviera enrollando desde muy lejos.','But it does not go backward. It goes forward: a grey thread, endlessly long, pulling toward what has not happened yet, as if someone were winding it in from very far away.'),
    L('Liwen','Ngoymatulfe... kuyfi mew ngelay, fewla mew ka ngelay. Ka antü mew müley.','Ngoymatulfe... no está en lo antiguo, y tampoco en el ahora. Está en otro tiempo.','Ngoymatulfe... it is not in the old time, and not in the now either. It is in another time.'),
    N('(Lo que sigue, el tirón hacia el futuro y el paso entre los tiempos, todavía se está construyendo. El lugar donde los dejó el canto, al oeste, los lleva de vuelta.)','(What follows, the pull into the future and the passage between the times, is still being built. The place where the song set you down, to the west, takes you back.)')])}

/* the very old time is drawn pale and cold, like a memory nobody has told yet */
{const _et=kyEraTint;kyEraTint=function(c){if(M&&M.era==='deep'){c.save();c.globalCompositeOperation='color';c.fillStyle='rgba(150,170,190,.38)';c.fillRect(0,0,LW,LH);
    c.globalCompositeOperation='source-over';c.fillStyle='rgba(220,230,240,.10)';c.fillRect(0,0,LW,LH);c.restore();return}return _et.apply(this,arguments)}}

/* Nawel waits on the summit; the quest list and the guide */
kyPushEnts('kr_kuru',[{id:'kf_nawel',kind:'npc',look:'nawel',x:27,y:4,dir:'right',fixed:1,req:'ky_rimu2_done',flag:'ky_barrier',talk:()=>kfBarrier(),bub:['Kom ül...']}]);
{const _ql=questLines;questLines=function(){const F=S.flags;const ls=_ql.apply(this,arguments);if(!F.ky_rimu2_done)return ls;
  const i=ls.findIndex(l=>/Kom ül/.test(l.m||''));if(i>=0)ls.splice(i,1);
  const q=!F.ky_barrier?['Kom ül','En la cumbre de los cerros de la tormenta, Nawel espera junto al cielo roto.','On the summit of the storm hills, Nawel waits by the torn sky.']:!F.ky_first?['Wüne tromü','Al este del llano gris, un anillo de piedras donde la niebla no se va.','East of the grey plain, a ring of stones where the fog does not leave.']:['Kom ül','La primera niebla se deshizo. Lo que sigue se está construyendo.','The first fog came apart. What comes next is being built.'];
  ls.splice(Math.max(0,ls.length-1),0,L('',(F.ky_first?'■ ':'▶ ')+q[0],q[1],q[2]));return ls}}
{const _gt=guideTarget;guideTarget=function(){const F=S.flags;if(F.ky_rimu2_done&&!F.ky_first){if(!F.ky_barrier)return{map:'kr_kuru',q:'Kom ül',es:'Nawel, en la cumbre.',en:'Nawel, on the summit.'};return{map:'kd_deep',q:'Wüne tromü',es:'El anillo de piedras.',en:'The ring of stones.'}}
  return _gt.apply(this,arguments)}}
setTimeout(()=>{if(typeof MCHK==='undefined'||typeof MSET==='undefined')return;
  MSET.kybar=s=>{for(const f of ['ky_rimu','ky_rimu1_done','ky_awkin','ky_rimu2_done','inst_ñolkiñ','ky_barrier','ky_nawel_stay'])s.flags[f]=1;s.flags.inst_n=8};
  const B0=['intro','pentu','kyarc2','kywlof','kymakun','kytruf','kypewun','kvlow','kypewun1','kytraf','kypewun2','kywal1','kywal1d','kywal2d','kyrim','kyrim1d','kyecho'];
  MSET.kybar0=s=>{for(const f of ['ky_awkin','ky_rimu2_done','inst_ñolkiñ'])s.flags[f]=1;s.flags.inst_n=8};
  MCHK.push({m:'Kuyfi · Final 1 · Kom ül',es:'La cumbre: Nawel se despide, el canto abre la barrera',en:'The summit: Nawel says goodbye, the song opens the barrier',lvl:24,at:['kr_kuru',27,5],set:B0.concat(['kybar0'])},
    {m:'Kuyfi · Final 2 · Tromü mapu',es:'Lo muy antiguo, y la primera niebla',en:'The very old time, and the first fog',lvl:25,at:['kd_deep',2,7],set:B0.concat(['kybar0','kybar'])},
    {m:'Kuyfi · Final 2 · Wüne tromü',es:'Prueba: la primera forma',en:'Test: the first form',lvl:25,at:['kd_deep',25,7],set:B0.concat(['kybar0','kybar']),fight:['nf_walk']})},0);
