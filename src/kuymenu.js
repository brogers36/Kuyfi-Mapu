/* ============================================================
   KUYFI MAPU: one word per round, sorted by what it does (Dec 13)
   Brandon: "the battle system is still cumbersome the way it is set up; people will just spam kewayayu or amutunge."
   He chose: one word per round (Liwen and Nawel act only when your word includes them), -yu stops refunding newen, and
   "the categories and functions of all the options need to be more concrete and clear: a category for inflicting damage,
   another for healing, another for state changes such as fear, sleep, retreat, another for summons, and another for items."
   The menu:
     Atacar   amutu- (you say it: -nge to one, -mu to two, -mün to three or more; a right ending gives +1 newen)
              Ütrüftun (Liwen's stone: double on those that fly, brings them down) · Pengenge (Nawel: double on those that hide)
              kewayu (both strike one · 1 newen) · kewayayu (a promise: next round, an enormous blow · 2 newen)
              Wiño (2 newen) · Kürüf (3 newen)
     Curar    Ülkantun (Liwen sings for one of you) · ülkantuyu (both sing: both heal · 1) · trawüyu (share the blows · 1)
              promises: ülkantuayu, kelluaeyu, kelluaen (2) · Lawentun (2)
     Estados  the orders that change what a wekufü does: umawtu- sleep, llüka- fear, lef- run off, nagtu- come down,
              trana- fall, trafo- break, wütre- cold, tripa- come out, ñam- vanish... (-nge/-mu/-mün, -kil- for "don't")
              Weupin (bosses) · Kimün (-ke- -le-, +1 newen) · kintuyu (find the hidden · 1) · awkantuyu (distract · 1)
     Llamar   the lof, -iñ (once per fight) · the weather, -pe (Liwen)
     Cosas    items, the trutruka
   Alone (before Liwen, when she falls, where the party splits) the same five, with -chi ("let me...") in place of -yu.
   The economy: orders said right charge newen; what you do together spends it. So the best word keeps changing.
   ============================================================ */
const KM_ROOTFX={amutu:['tu golpe','your blow'],umawtu:['se duerme','falls asleep'],'llüka':['golpea más débil','hits weaker'],lef:['se va si está débil','leaves if weak'],
  nagtu:['el que vuela baja','a flyer comes down'],trana:['cae: pierde el turno, el próximo golpe pega más','falls: loses its turn, next blow hits harder'],
  trafo:['se le quiebra la coraza','its crust cracks'],'wütre':['tirita y pierde el turno; apaga el fuego','shivers, loses its turn; puts out fire'],
  tripa:['sale de la niebla','comes out of the fog'],'ñam':['se va si está muy débil','vanishes if very weak'],'küpa':['¡se te lanza! (con -kil-: no te alcanza)','rushes at you! (with -kil-: cannot reach you)'],
  llako:['se calma','calms down'],nepe:['despierta','wakes up'],'wüñotreka':['retrocede','steps back']};
const kmOn=()=>!!(B&&B.o&&!B.o.tut);
const kmPt=()=>KY_PARTY();
const kmPtWhy=(en,sing)=>{const pt=B.pt;if(B.kyFrozen>0)return en?pt.name+' is frozen stiff':pt.name+' está tiesa de escarcha';if(sing&&pt.mute>0)return en?pt.name+' cannot speak':pt.name+' no puede hablar';return ''};
const kmSp=(n,en)=>(S.sp||0)<n?(en?'needs '+n+' newen':'necesita '+n+' newen'):'';
const kmCost=n=>{S.sp=Math.max(0,(S.sp||0)-n)};
const kmNw=()=>typeof kyNw==='function'&&kyNw();
/* each option: m the word, g what it does (plain), v the action, dis + why */
function kmOpt(m,g,v,why){return why?{m,g:why,v,dis:true}:{m,g,v}}
function kmAtk(en){const F=S.flags||{},o=[],pt=kmPt();
  if(S.roots.includes('amutu'))o.push(kmOpt('amutu-',en?'"go away!" · your blow: to one (-nge) or to all (-mu two, -mün three or more) · +1 newen':'«¡vete!» · tu golpe: a uno (-nge) o a todos (-mu dos, -mün tres o más) · +1 newen','amutu'));
  if(pt)o.push(kmOpt('Ütrüftun',en?B.pt.name+'\'s stone at one · double on those that fly, and brings them down':'la piedra de '+B.pt.name+' a uno · el doble a los que vuelan, y los baja','pt_throw',kmPtWhy(en)));
  if(pt&&kmNw())o.push(kmOpt('Pengenge',en?'Nawel at one · double on those that hide, and brings them out':'Nawel a uno · el doble a los que se esconden, y los saca','nw_word'));
  if(pt)o.push(kmOpt('kewayu',en?'you both strike one · a heavy blow · 1 newen':'golpean los dos a uno · golpe grande · 1 newen','yu_kewa',kmPtWhy(en)||kmSp(1,en)));
  if(pt&&F.ky_a)o.push(kmOpt('kewayayu',en?'a promise: next round you both fall on one · an enormous blow · 2 newen':'promesa: la próxima ronda caen los dos sobre uno · golpe enorme · 2 newen','pr_kewa',B.promise?(en?'a promise is pending':'ya hay una promesa'):kmPtWhy(en)||kmSp(2,en)));
  if(!pt&&F.ky_open){o.push(kmOpt('kewachi',en?'"let me fight": you strike one':'«déjame pelear» · golpeas a uno','chi_kewa'));o.push(kmOpt('ütrüftuchi',en?'"let me throw": a stone at one, brings flyers down':'«déjame tirar» · una piedra a uno, baja a los que vuelan','chi_ütrüftu'))}
  o.push(kmOpt('Wiño',en?'newen strike: triple damage to one · 2 newen':'golpe de newen: daño triple a uno · 2 newen','sp_wino',kmSp(2,en)));
  o.push(kmOpt('Kürüf',en?'the wind: hits everyone hard, brings flyers down · 3 newen':'el viento: golpea fuerte a todos, baja a los que vuelan · 3 newen','sp_kuruf',kmSp(3,en)));
  return o}
function kmHeal(en){const F=S.flags||{},o=[],pt=kmPt();
  if(pt){o.push(kmOpt('Ülkantun',en?B.pt.name+' sings for one of you · heals a fifth':B.pt.name+' canta para uno de los dos · cura una quinta parte','pt_sing',kmPtWhy(en,1)));
    o.push(kmOpt('ülkantuyu',en?'you both sing · both heal a third, the wekufü settle · 1 newen':'cantan los dos · curan un tercio los dos, los wekufü se calman · 1 newen','yu_ülkantu',kmPtWhy(en,1)||kmSp(1,en)));
    o.push(kmOpt('trawüyu',en?'you come together · two rounds sharing the blows · 1 newen':'se juntan · dos rondas repartiéndose los golpes · 1 newen','yu_trawü',kmPtWhy(en)||kmSp(1,en)));
    if(F.ky_a){const pw=B.promise?(en?'a promise is pending':'ya hay una promesa'):'';
      o.push(kmOpt('ülkantuayu',en?'a promise: next round you both heal a lot · 2 newen':'promesa: la próxima ronda curan mucho los dos · 2 newen','pr_ülkantu',pw||kmPtWhy(en,1)||kmSp(2,en)));
      o.push(kmOpt('kelluaeyu',en?'"I will help you": you cover '+B.pt.name+', two rounds · 2 newen':'«te ayudaré»: cubres a '+B.pt.name+' dos rondas · 2 newen','pr_kellu_aeyu',pw||kmSp(2,en)));
      o.push(kmOpt('kelluaen',en?'"you will help me": '+B.pt.name+' covers you, two rounds · 2 newen':'«me ayudarás»: '+B.pt.name+' te cubre dos rondas · 2 newen','pr_kellu_aen',pw||kmPtWhy(en)||kmSp(2,en)))}}
  else if(F.ky_open){o.push(kmOpt('ülkantuchi',en?'"let me sing": you heal a little':'«déjame cantar» · te curas un poco','chi_ülkantu'));o.push(kmOpt('wüñotrekachi',en?'"let me step back": this round the walkers hit for half':'«déjame retroceder» · esta ronda los que caminan pegan la mitad','chi_wüñotreka'))}
  o.push(kmOpt('Lawentun',en?'medicine: +2 hearts, lifts the curse · 2 newen':'remedio: +2 piwke, quita la maldición · 2 newen','sp_lawen',kmSp(2,en)));
  if(F.lawW)o.push(kmOpt('Lawentuwün',en?'heal yourself whole (each use heals less) · 1 newen':'sanarte entero (cada vez sana menos) · 1 newen','sp_laww',kmSp(1,en)));
  return o}
function kmState(en){const F=S.flags||{},o=[],pt=kmPt();
  if(typeof kyWpBoss==='function'&&kyWpBoss()){const w=kyWpOpt(en);o.push(Object.assign(w,{m:'Weupin',g:w.dis?w.g:(en?'answer the boss in words: its guard drops two rounds · +1 newen':'contéstale al jefe con palabras: se le cae la guardia dos rondas · +1 newen')}))}
  if(F.kimke)o.push(kmOpt('Kimün',F.ky_le?(en?'say its habit (-ke-) or what it is doing (-le-) · +1 newen':'di su costumbre (-ke-) o lo que hace ahora (-le-) · +1 newen'):(en?'say its habit (-ke-): its blows land at half · +1 newen':'di su costumbre (-ke-): sus golpes llegan a la mitad · +1 newen'),'kim'));
  if(pt){o.push(kmOpt('kintuyu',en?'you both look: find the hidden and their weak points · 1 newen':'buscan los dos: encuentran a los escondidos y sus puntos débiles · 1 newen','yu_kintu',kmPtWhy(en)||kmSp(1,en)));
    o.push(kmOpt('awkantuyu',en?'you both play and make noise: some lose their turn · 1 newen':'juegan y hacen ruido los dos: algunos pierden su turno · 1 newen','yu_awkantu',kmPtWhy(en)||kmSp(1,en)))}
  else if(F.ky_open){o.push(kmOpt('kintuchi',en?'"let me look": you find the hidden':'«déjame buscar» · encuentras a los escondidos','chi_kintu'));o.push(kmOpt('awkantuchi',en?'"let me play": distract one':'«déjame jugar» · distraes a uno','chi_awkantu'));
    o.push(kmOpt('wirarüchi',en?'"let me shout": they flinch':'«déjame gritar» · se encogen de miedo','chi_wirarü'))}
  const kil=S.runes.includes('kil'),kon=kil&&!!B.kilOn;
  if(kil)o.push({m:kon?'-kil- ✓':'-kil- ·',g:kon?(en?"on: don't...! (tap to turn off)":'activado: ¡no...! (toca para quitarlo)'):(en?"off: tap to add don't...!":'desactivado: toca para agregar ¡no...!'),v:'__kil'});
  for(const r of S.roots){if(r==='amutu')continue;const R=ROOTS[r];if(!R)continue;const gone=B.kyGone&&B.kyGone[r]>0,fx=KM_ROOTFX[r];
    o.push({m:kon?R.m.replace(/-$/,'')+'kil-':R.m,g:gone?(en?'(swallowed by the Ifünche)':'(tragada por el Ifünche)'):(en?R.en:R.es)+(fx?' → '+fx[en?1:0]:''),v:'r_'+r,dis:gone})}
  return o}
function kmCall(en){const F=S.flags||{},o=[],pt=kmPt();
  if(pt&&F.ky_kom)for(const r of ['kewa','ülkantu','trawü']){const w=typeof kyKomWhy==='function'?kyKomWhy(r,en):'';o.push(kmOpt(r+'iñ',(en?'the whole lof: ':'todo el lof: ')+(KY_KOMSHORT[r]?KY_KOMSHORT[r][en?1:0]:''),'kom_'+r,w))}
  if(F.ky_pe&&F.ky_open)o.push(kmOpt('-pe · Mawün',(pt?(en?B.pt.name+' calls':B.pt.name+' llama'):(en?'you call':'llamas'))+(en?' the weather (antüpe, kürüftupe...) · 1 newen':' al clima (antüpe, kürüftupe...) · 1 newen'),'pe',(pt?kmPtWhy(en,1):'')||kmSp(1,en)));
  return o}
const KM_CAT={atk:kmAtk,heal:kmHeal,st:kmState,call:kmCall};
const KM_IN={yu_kewa:'atk',pr_kewa:'atk',amutu:'atk',pt_throw:'atk'};   // for the tutorials' kyOnly
function kmTop(){const en=S.gloss==='en',pt=kmPt();B.cursor=null;B.kmCat=null;if(B)B.turnOf='hero';
  const n=k=>KM_CAT[k](en).filter(o=>o.v!=='__kil').length,o=[];   // a category is closed only when it is empty
  if(typeof kyMenuOpts==='function')for(const x of kyMenuOpts(en))if(!KM_OLD.has(x.v))o.push(Object.assign({},x,{v:'ko_'+x.v}));
  if(B.lanBoon)o.push({m:'Epu wiño!',g:en?'Gift of the lof: a double wiño strike, no newen needed (this round only)':'Regalo del lof: doble golpe de wiño, sin gastar newen (solo esta ronda)',v:'ww'});
  o.push({m:en?'Attack':'Atacar',g:en?'damage: your blow, '+(pt?B.pt.name+'\'s stone, together...':'-chi, newen...'):'daño: tu golpe, '+(pt?'la piedra de '+B.pt.name+', juntos...':'-chi, newen...'),v:'c_atk'});
  o.push({m:en?'Heal':'Curar',g:en?'life and cover: songs, protection, medicine':'vida y protección: cantos, cubrirse, remedio',v:'c_heal',dis:!n('heal')});
  o.push({m:en?'States':'Estados',g:(typeof kyWpBoss==='function'&&kyWpBoss()?'Weupin · ':'')+(en?'sleep, fear, run off, come down... (orders give newen)':'dormir, miedo, huir, bajar... (las órdenes dan newen)'),v:'c_st'});
  if(n('call'))o.push({m:en?'Call':'Llamar',g:en?'the lof (-iñ), the weather (-pe)':'el lof (-iñ), el clima (-pe)',v:'c_call'});
  o.push({m:en?'Items':'Cosas',g:(en?'what you carry':'lo que llevas')+(S.gear.trutruka?(en?', the trutruka':', la trutruka'):''),v:'i'});
  if(!(B.o.boss||B.o.mini))o.push({m:en?'Run':'Huir',g:'Lef',v:'r'});
  o.push({m:'?',g:en?'what each one does':'qué hace cada una',v:'kyq'});
  if(B.kyOnly){const c=KM_IN[B.kyOnly];for(const x of o)if(x.v!=='c_'+c)x.dis=true}
  B.actor=null;
  const fr=typeof kyFront==='function'?kyFront(en):'';
  choose({es:(fr||'¿Qué haces?')+' · una palabra por ronda',en:(fr||'What do you do?')+' · one word a round'},o,v=>{
    if(v!=='ww')B.lanBoon=0;
    if(v==='ww'){const tg=aliveE().find(x=>/^ngoyman/.test(x.t))||aliveE()[0];return doSpecial('wino2',tg)}
    if(v&&v.startsWith('ko_')){if(!kyMenuPick(v.slice(3)))kmTop();return}
    if(v&&v.startsWith('c_'))return kmCatMenu(v.slice(2));
    if(v==='i')return kmItems();
    if(v==='kyq')return kyHelp();
    if(v==='r'){if(B.o.arena)return say([L('','Lef!','Sales del Weichawe.','You leave the Weichawe.')],()=>endBattle('flee'));
      if(Math.random()<.65)return say([L('','Lef!','Huyes corriendo.','You run away.')],()=>endBattle('flee'));sfx('bad');return say([N('¡No pudiste escapar!','You could not get away!')],enemyPhase)}
    kmTop()},false)}
function kmCatMenu(cat){const en=S.gloss==='en';B.kmCat=cat;const o=KM_CAT[cat](en);
  if(B.kyOnly)for(const x of o)if(x.v!==B.kyOnly)x.dis=true;
  const T={atk:['Atacar · daño','Attack · damage'],heal:['Curar · vida y protección','Heal · life and cover'],st:['Estados · cambia lo que hace el wekufü','States · change what the wekufü does'],call:['Llamar','Call']}[cat];
  choose({es:T[0]+' · newen '+(S.sp||0)+'/'+SPMAX,en:T[1]+' · newen '+(S.sp||0)+'/'+SPMAX},o.concat([{m:en?'Back':'Volver',v:'x'}]),v=>{
    if(!v||v==='x'){B.kmCat=null;return kmTop()}
    kmDo(v)},true)}
function kmItems(){const en=S.gloss==='en';
  choose({es:'Cosas',en:'Items'},itemOpts().concat(S.gear.trutruka?[{m:'Trutruka',g:en?'Blow the horn: stuns all (once per fight)':'Tocar la trutruka: aturde a todos (1 vez por pelea)',v:'t',dis:!!B.trut}]:[]).concat([{m:en?'Back':'Volver',v:'x'}]),k=>{
    if(!k||k==='x')return kmTop();if(k==='t')return bTrut();const l=useItem(k);say([l],enemyPhase)},true)}
/* doing it */
function kmDo(v){const back=()=>kmCatMenu(B.kmCat);
  if(v==='__kil'){B.kilOn=!B.kilOn;sfx('move');return back()}
  if(v==='amutu')return pickTarget('amutu',0);
  if(v.startsWith('r_'))return pickTarget(v.slice(2),S.runes.includes('kil')&&B.kilOn?1:0);
  if(v==='pt_throw')return kmThrow();
  if(v==='nw_word')return kmNawel();
  if(v==='pt_sing')return kmSing();
  if(v.startsWith('yu_'))return kyCombo(v.slice(3));
  if(v.startsWith('chi_'))return kyChi(v.slice(4));
  if(v.startsWith('kom_'))return kyKom(v.slice(4));
  if(v.startsWith('pr_')){const p=v.slice(3).split('_');return kmPromise(p[0],p[1]||'ayu')}
  if(v==='pe')return kyPickWx();
  if(v==='kim')return kyPickKnow();
  if(v==='kywp')return kyWeupin();
  if(v.startsWith('sp_')){const k=v.slice(3);if(k==='wino'){const al=aliveE();if(al.length===1)return doSpecial(k,al[0]);
      return choose({es:'¿A cuál?',en:'Which one?'},al.map(e=>({m:e.label,v:B.en.indexOf(e)})),i=>{B.cursor=null;if(i===null)return back();doSpecial(k,B.en[i])},true,false,(i,o)=>{B.cursor=o.v})}
    return doSpecial(k)}
  back()}
/* back from a verb's "whom / which ending" goes to the category it came from */
{const _pr=pickRoot;pickRoot=function(){if(kmOn()&&B.kmCat)return kmCatMenu(B.kmCat);return _pr.apply(this,arguments)}}
/* Liwen's stone, Nawel's voice, Liwen's song: one word each, said in the round */
function kmThrow(){const pt=B.pt;kyPickTarget(tg=>{const fx=[],fxe=[],air=ET[tg.t].fly&&!(tg.gr>0),dbl=kyKind(tg.t)==='fly';let d=atk()+rnd(4)+1;if(dbl)d*=2;
  const head=L(pt.name,'Ütrüftun!','¡Tiro!','I throw!');head.fx=()=>{sfx('cast');pt.hit=0};
  if(air){tg.gr=2;fx.push('La piedra alcanza a '+tg.label+' en el aire: baja al suelo.');fxe.push('The stone catches '+tg.label+' in the air: it comes down to the ground.')}
  if(dbl){fx.push('¡Le pega justo! Contra los que vuelan, su piedra vale el doble.');fxe.push('A clean hit! Against those that fly, her stone counts double.')}
  kyHit(tg,d,fx,fxe);const eff=N(fx.join('\n'),fxe.join('\n'));eff.fx=kyHitFx;kyAfterHits([head,eff])})}
function kmNawel(){kyPickTarget(tg=>{const fx=[],fxe=[],dbl=kyKind(tg.t)==='fog';let d=atk()+rnd(4);if(dbl)d*=2;
  const head=L('Nawel','Pengenge!','¡Déjate ver!','Let yourself be seen!');head.fx=()=>sfx('cast');
  if(tg.hidden){tg.hidden=0;tg.hideT=0;fx.push(tg.label+' ya no puede esconderse.');fxe.push(tg.label+' can no longer hide.')}
  if(dbl){fx.push('¡Le llega! A los que se esconden, la voz de Nawel los alcanza el doble.');fxe.push('It reaches! Those that hide, Nawel\'s voice catches them twice as hard.')}
  kyHit(tg,d,fx,fxe);const eff=N(fx.join('\n'),fxe.join('\n'));eff.fx=kyHitFx;kyAfterHits([head,eff])})}
function kmSing(){const en=S.gloss==='en',pt=B.pt;
  choose({es:'¿Para quién canta '+pt.name+'?',en:'Whom does '+pt.name+' sing for?'},[{m:S.name,g:S.hp+'/'+maxHP(),v:'h'},{m:pt.name,g:pt.hp+'/'+pt.max,v:'p'},{m:en?'Back':'Volver',v:'x'}],w=>{
    if(!w||w==='x')return kmCatMenu('heal');
    const a=w==='h'?Math.ceil(maxHP()*.2):Math.ceil(pt.max*.2);if(w==='h')S.hp=Math.min(maxHP(),S.hp+a);else pt.hp=Math.min(pt.max,pt.hp+a);
    say([Object.assign(L(pt.name,'Ülkantun.','Canto.','I sing.'),{fx:()=>sfx('heal')}),N(w==='h'?'Canta bajito para ti: +'+a+'.':'Canta para sí misma: +'+a+'.',w==='h'?'She sings softly for you: +'+a+'.':'She sings for herself: +'+a+'.')],enemyPhase)},true)}
/* a promise, said straight from its category (the same promises as kyPromEnd, now one word) */
function kmPromise(r,e){const en=S.gloss==='en';
  const go=tg=>{kmCost(2);B.promise={r,e,t:B.turn,tg:tg?B.en.indexOf(tg):-1};
    const head=L(S.name,kyAF(r,e)+'!',({ayu:'¡Lo haremos los dos!',aeyu:'¡Te ayudaré!',aen:'¡Me ayudarás!'})[e],({ayu:'We two will!',aeyu:'I will help you!',aen:'You will help me!'})[e]);head.fx=()=>{sfx('ok');B.heroA=10};
    const ls=[head];
    if(r==='kellu'){if(e==='aeyu')B.coverHero=2;else B.coverPt=2;B.promise=null;
      ls.push(N(e==='aeyu'?'Te pones delante de '+B.pt.name+': por dos rondas, lo que iba hacia ella te llega a ti.':B.pt.name+' se pone delante de ti: por dos rondas recibe tus golpes, un poco más suaves.',e==='aeyu'?'You step in front of '+B.pt.name+': for two rounds, what was coming at her comes at you.':B.pt.name+' steps in front of you: for two rounds she takes your blows, a little softer.'))}
    else ls.push(N('La promesa queda dicha. Se cumple al comienzo de la próxima ronda.','The promise is spoken. It is kept at the start of the next round.'));
    say(ls,enemyPhase)};
  if(r==='kewa')return kyPickTarget(go);go(null)}
/* the menu itself is called from the base battleMenu (src/battle.js), so every hook before it still runs: the promise kept,
   the küllküll, the tutorials. Special commands other files add through kyMenuOpts (the finale's «Kom ül», «Kuku!») go on top. */
const KM_OLD=new Set(['kyrole','kyyu','kyab','kywp','kyq','kya','kyke','kychi','kype','kykom']);
/* one word a round: Liwen and Nawel no longer take turns of their own */
{const _ep=enemyPhase;enemyPhase=function(){if(B&&kmOn()){B.ptActed=1;B.nwActed=1;B.actor=null}return _ep.apply(this,arguments)}}
/* -yu spends newen (1) instead of giving it back; the lof's -iñ gives nothing back either (patched in kuyfi.js) */
{const _cd=kyComboDo;kyComboDo=function(){if(kmOn())kmCost(1);return _cd.apply(this,arguments)}}
/* help, for the new menu */
kyHelp=function(){const en=S.gloss==='en',pt=B.pt?B.pt.name:'Liwen';
  say([N('Cada ronda dices una sola palabra. Las palabras están por lo que hacen: Atacar (daño), Curar (vida y protección), Estados (dormir, miedo, huir, bajar…), Llamar (el lof, el clima) y Cosas.','Each round you say a single word. The words are sorted by what they do: Attack (damage), Heal (life and cover), States (sleep, fear, run off, come down…), Call (the lof, the weather) and Items.'),
    N('Las órdenes las dices tú, y la terminación dice a cuántos les hablas: -nge a uno, -mu a dos, -mün a tres o más. Si la terminación está bien, ganas 1 newen.','Orders are yours, and the ending says how many you speak to: -nge to one, -mu to two, -mün to three or more. If the ending is right, you gain 1 newen.'),
    N('La terminación de las otras palabras dice quién lo hace: -yu, '+pt+' y tú (cuesta 1 newen); -a-, una promesa para la próxima ronda (2 newen); -iñ, todo el lof (una vez por pelea). «Ütrüftun» es la piedra de '+pt+'; «Ülkantun», su canto.','The ending of the other words says who does it: -yu, '+pt+' and you (costs 1 newen); -a-, a promise for the next round (2 newen); -iñ, the whole lof (once per fight). «Ütrüftun» is '+pt+'\'s stone; «Ülkantun», her song.'),
    N('Así el newen va y viene: las órdenes bien dichas lo cargan, lo que hacen juntos lo gasta. Arriba dice qué tienes enfrente y cómo se mueve cada uno.','So the newen comes and goes: orders said right charge it, what you do together spends it. The heading says what you are facing and how each one moves.')],kmTop)};
/* the first fight with Liwen, told for the five categories */
{const _ts=kyTutStep;kyTutStep=function(){const T=B.kyt||(B.kyt={});const lw=(m,es,en)=>L('Liwen',m,es,en);
  if(!T.a){T.a=1;B.kyOnly='yu_kewa';S.sp=Math.max(S.sp||0,1);return say([
    lw('Epu wekufü!','¡Dos wekufü!','Two wekufü!'),
    N('Ahora no peleas solo. Cada ronda dices una palabra, y su terminación dice quién lo hace.','You are not fighting alone now. Each round you say one word, and its ending says who does it.'),
    N('Las palabras están por lo que hacen: Atacar, Curar, Estados, Llamar, Cosas. En «Atacar» está «kewayu»: -yu, «tú y yo». Golpean juntos, y cuesta 1 newen.','The words are sorted by what they do: Attack, Heal, States, Call, Items. In «Attack» there is «kewayu»: -yu, "you and I". You strike together, and it costs 1 newen.'),
    lw('Kewayu!','¡Peleemos, tú y yo! Atacar, y después «kewayu».','Let\'s fight, you and I! Attack, then «kewayu».')],kmTop),true}
  if(T.a&&!T.b&&B.turn>=1){T.b=1;B.kyOnly=null;return say([
    lw('Fentren kümey!','¡Muy bien!','Very good!'),
    N('El newen se gasta en lo que hacen juntos, y se carga con órdenes bien dichas. Tu orden es «amutu-» (en Atacar): -nge a uno, -mu a dos, -mün a tres o más.','Newen is spent on what you do together, and charged by orders said right. Your order is «amutu-» (in Attack): -nge to one, -mu to two, -mün to three or more.'),
    N('Mi piedra («Ütrüftun») y mi canto («Ülkantun») no cuestan nada. En «Estados» están las órdenes que duermen, asustan o hacen huir. Y «?» lo explica todo.','My stone («Ütrüftun») and my song («Ülkantun») cost nothing. In «States» are the orders that put them to sleep, frighten them or make them run. And «?» explains it all.')],kmTop),true}
  return false}}
