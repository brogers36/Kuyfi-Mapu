/* ============================================================
   KUYFI MAPU: the party battle (Dec 10)
   When Liwen is beside you, the battle is about the team and the verb forms say how:
     Femyu   (-yu / -iñ)  what we do now, together            (the combos; the whole lof once per fight)
     Femayu  (-a-)        what we will do: a promise, kept at the start of your next turn (costs 1 newen)
     Femkey  (-ke-)       what a wekufü usually does: its habit, its blows at half (the reading)
     Femley  (-le-)       what a wekufü is doing right now: its opening, a heavy blow
   plus Chemkün and Lef. Dungun (-nge/-mu/-mün) and Newen are for when you are alone:
   before Liwen, when she has fallen, and where the party is split (the frozen lake, the dark forest),
   and then Femchi (-chi, "let me...") reviews the first person.
   Unlocks: Femyu with Liwen; Femkey from the kimche papay; Femley from the hunter on the plain (or after the
   Ifünche); Femayu from the lonko of Wente lof.
   ============================================================ */
const KY_PARTY=()=>!!(B&&B.pt&&B.pt.hp>0);
{const _st=kyStart;kyStart=function(){_st.apply(this,arguments);if(B&&M&&M.solo)B.pt=null;if(B){B.promise=null;B.coverHero=0;B.coverPt=0}}}
function kyMenuKeep(v){if(!KY_PARTY())return true;return v!=='d'&&v!=='s'}
function kyMenuOpts(en){const o=[],F=S.flags||{};
  if(KY_PARTY()){
    o.push({m:'Femyu',g:en?'now, together: -yu · -iñ':'ahora, juntos: -yu · -iñ',v:'kyyu'});
    if(F.ky_a)o.push({m:'Femayu',g:B.promise?(en?'a promise is pending':'ya hay una promesa'):(S.sp||0)<1?(en?'needs 1 newen':'necesita 1 newen'):(en?'we will: -a- · 1 newen':'lo haremos: -a- · 1 newen'),v:'kya',dis:!!B.promise||(S.sp||0)<1});
    if(F.kimke)o.push({m:'Femkey',g:en?'its habit: -ke-':'su costumbre: -ke-',v:'kyke'});
    if(F.ky_le)o.push({m:'Femley',g:en?'what it is doing: -le-':'lo que está haciendo: -le-',v:'kyle'});
  }else if(F.ky_open)o.push({m:'Femchi',g:en?'let me: -chi':'déjame: -chi',v:'kychi'});
  return o}
function kyMenuPick(v){if(v==='kyyu'){kyPickCombo();return true}if(v==='kyke'){kyPickRead();return true}
  if(v==='kya'){kyPickPromise();return true}if(v==='kyle'){kyPickNow();return true}if(v==='kychi'){kyPickSolo();return true}return false}

/* ---------- Femyu: verb, then -yu (the two of us) or -iñ (the whole lof); -mu is the trap ---------- */
function kyPickEnd(r){const en=S.gloss==='en',h=!!S.hints,kw=kyKomWhy(r,en);
  const who={yu:en?'you and '+B.pt.name:'tú y '+B.pt.name,'iñ':en?'the whole lof':'todo el lof',mu:en?'to two others':'a otros dos'};
  const eff={yu:KY_SHORT[r][en?1:0].split(' · ').slice(1).join(' · '),'iñ':KY_KOMSHORT[r]?KY_KOMSHORT[r][en?1:0].split(' · ').slice(1).join(' · '):'—',mu:''};
  const opts=['yu','iñ','mu'].map(e=>{const why=e==='iñ'?kw:'';return{m:r+e,g:why||(e==='mu'?(h?who.mu:''):(h?who[e]+' · ':'')+eff[e]),v:e,dis:!!why}}).concat([{m:en?'Back':'Volver',v:'x'}]);
  choose({m:r+'___',es:'¿Quiénes lo hacen? La terminación lo dice.',en:'Who does it? The ending says.'},opts,e=>{
    if(e===null||e==='x')return kyPickCombo();
    if(e==='mu'){sfx('bad');return say([L(S.name,r+'mu!','…','…'),L(B.pt.name,'Iñchiw!','-mu les habla a otros dos («ustedes dos»). Nosotros dos: -yu.','-mu speaks to two others ("you two"). The two of us: -yu.')],()=>kyPickEnd(r))}
    if(e==='iñ')return kyKom(r);
    kyCombo(r)},true)}

/* ---------- Femchi (alone): verb, then -chi; -yu and -nge are the traps ---------- */
function kyPickSolo(){const en=S.gloss==='en',opts=Object.keys(KY_CHI).map(r=>({m:KY_COMBOS[r].m,g:en?KY_COMBOS[r].en:KY_COMBOS[r].es,v:r})).concat([{m:en?'Back':'Volver',v:'x'}]);
  choose({m:'___',es:'Estás solo. ¿Qué haces? Elige el verbo.',en:'You are alone. What do you do? Choose the verb.'},opts,r=>{if(!r||r==='x')return battleMenu();kySoloEnd(r)},true)}
function kySoloEnd(r){const en=S.gloss==='en',h=!!S.hints;
  const opts=['chi','yu','nge'].map(e=>({m:r+e,g:e==='chi'?((h?(en?'just you · ':'tú solo · '):'')+KY_CHI[r][en?1:0]):(h?(e==='yu'?(en?'you and someone':'tú y alguien'):(en?'an order to one':'una orden a uno')):''),v:e})).concat([{m:en?'Back':'Volver',v:'x'}]);
  choose({m:r+'___',es:'¿Quién lo hace?',en:'Who does it?'},opts,e=>{
    if(e===null||e==='x')return kyPickSolo();
    if(e==='yu'){sfx('bad');return say([L(S.name,r+'yu!','…','…'),N('-yu es «tú y yo». Ahora no hay nadie contigo: «déjame...» es -chi.','-yu is "you and I". There is no one with you now: "let me..." is -chi.')],()=>kySoloEnd(r))}
    if(e==='nge'){sfx('bad');return say([L(S.name,r+'nge!','…','…'),N('-nge es una orden a otro. Lo haces tú: -chi, «déjame...».','-nge is an order to someone else. You are the one doing it: -chi, "let me...".')],()=>kySoloEnd(r))}
    kyChi(r)},true)}

/* ---------- Femayu (-a-): a promise. Verb, then the person; kept at the start of your next turn ---------- */
const KY_PROM={kewa:{m:'kewa-',es:'pelear, golpear',en:'fight, strike'},ülkantu:{m:'ülkantu-',es:'cantar',en:'sing'},kellu:{m:'kellu-',es:'ayudar',en:'help'},amutu:{m:'amutu-',es:'irse',en:'go away'}};
const KY_PROMFX={ // [es, en] of what each promise does; missing = not a sensible promise here (explained, choose again)
  'kewa|an':['golpe fuerte','a heavy blow'],'kewa|ayu':['golpe enorme, juntos','an enormous blow, together'],'kewa|aymi':['golpea Liwen','Liwen strikes'],
  'ülkantu|an':['sanas mucho','you heal a lot'],'ülkantu|ayu':['sanan mucho los dos','you both heal a lot'],'ülkantu|aymi':['canta Liwen: sanan un poco','Liwen sings: both heal a little'],
  'ülkantu|aeyu':['le cantas: Liwen sana mucho','you sing to her: she heals a lot'],'ülkantu|aen':['te canta: sanas mucho','she sings to you: you heal a lot'],
  'kellu|aeyu':['cubres a Liwen (2 turnos)','you cover Liwen (2 turns)'],'kellu|aen':['Liwen te cubre (2 turnos)','Liwen covers you (2 turns)'],
  'amutu|aymi':['un wekufü se va','a wekufü leaves'],'amutu|ayu':['huyen los dos','you both flee']};
const KY_PROMNO={'kellu':['kellu- pide a quién: -aeyu (yo a ti) o -aen (tú a mí).','kellu- needs whom: -aeyu (I you) or -aen (you me).'],
  'amutu|an':['Liwen te mira: ¿y te vas solo? Los dos: -ayu. O a un wekufü: -aymi.','Liwen looks at you: going alone? Both of you: -ayu. Or to a wekufü: -aymi.'],
  'kewa|aeyu':['kewayaeyu sería «pelearé contigo», contra Liwen.','kewayaeyu would be "I will fight you", against Liwen.'],'kewa|aen':['kewayaen sería «pelearás conmigo», contra ti.','kewayaen would be "you will fight me", against you.'],
  'amutu|aeyu':['amutu- no lleva a quién: es irse.','amutu- takes no one: it is just going away.'],'amutu|aen':['amutu- no lleva a quién: es irse.','amutu- takes no one: it is just going away.']};
const kyAF=(r,e)=>r+(/a$/.test(r)?'y':'')+e;   // -a- after a stem in a takes a glide: kewa-y-a-n (as küpayan, mülekayan); kellu-a-eyu without one
const KY_AP={an:['yo','I'],ayu:['nosotros dos','we two'],aymi:['tú','you'],aeyu:['yo a ti','I you'],aen:['tú a mí','you me']};
function kyPickPromise(){const en=S.gloss==='en',opts=Object.keys(KY_PROM).map(r=>({m:KY_PROM[r].m,g:en?KY_PROM[r].en:KY_PROM[r].es,v:r})).concat([{m:en?'Back':'Volver',v:'x'}]);
  choose({m:'___',es:'¿Qué haremos? Elige el verbo.',en:'What will we do? Choose the verb.'},opts,r=>{if(!r||r==='x')return battleMenu();kyPromEnd(r)},true)}
function kyPromEnd(r){const en=S.gloss==='en',h=!!S.hints;
  const opts=['an','ayu','aymi','aeyu','aen'].map(e=>{const f=KY_PROMFX[r+'|'+e];return{m:kyAF(r,e),g:h?(KY_AP[e][en?1:0]+(f?' · '+f[en?1:0]:'')):(f?f[en?1:0]:''),v:e}}).concat([{m:en?'Back':'Volver',v:'x'}]);
  choose({m:r+(/a$/.test(r)?'ya':'a')+'___',es:'¿Quién lo hará? (-a-: después)',en:'Who will do it? (-a-: later)'},opts,e=>{
    if(e===null||e==='x')return kyPickPromise();
    const k=r+'|'+e;if(!KY_PROMFX[k]){sfx('bad');const w=KY_PROMNO[k]||KY_PROMNO[r]||['Esa promesa no tiene sentido aquí.','That promise makes no sense here.'];return say([L(S.name,kyAF(r,e)+'?','…','…'),N(w[0],w[1])],()=>kyPromEnd(r))}
    const go=tg=>{S.sp=Math.max(0,(S.sp||0)-1);B.promise={r,e,t:B.turn,tg:tg?B.en.indexOf(tg):-1};
      const head=L(S.name,kyAF(r,e)+'!',({an:'¡Lo haré!',ayu:'¡Lo haremos los dos!',aymi:'¡Lo harás!',aeyu:'¡Te lo haré!',aen:'¡Me lo harás!'})[e],({an:'I will!',ayu:'We two will!',aymi:'You will!',aeyu:'I will, for you!',aen:'You will, for me!'})[e]);head.fx=()=>{sfx('ok');B.heroA=10};
      const ls=[head];
      if(r==='kellu'){if(e==='aeyu')B.coverHero=2;else B.coverPt=2;B.promise=null;
        ls.push(N(e==='aeyu'?'Te pones delante de '+B.pt.name+': por dos turnos, lo que iba hacia ella te llega a ti.':B.pt.name+' se pone delante de ti: por dos turnos recibe tus golpes, a menos de la mitad... casi.',e==='aeyu'?'You step in front of '+B.pt.name+': for two turns, what was coming at her comes at you.':B.pt.name+' steps in front of you: for two turns she takes your blows, a little softened.'))}
      else ls.push(N('La promesa queda dicha. Se cumple al comienzo de tu próximo turno.','The promise is spoken. It is kept at the start of your next turn.'));
      say(ls,enemyPhase)};
    if(r==='kewa'||(r==='amutu'&&e==='aymi'))return kyPickTarget(go);
    go(null)},true)}
/* the promise is kept when your next turn begins: a free act, then you choose as usual */
function kyKeepPromise(){const P0=B.promise;B.promise=null;const en=S.gloss==='en',pt=B.pt,fx=[],fxe=[];let tg=P0.tg>=0?B.en[P0.tg]:null;
  if(tg&&(tg.dead||tg.hp<=0))tg=aliveE()[0]||null;
  if(P0.e!=='an'&&!KY_PARTY()){return say([N('La promesa queda en el aire: '+(pt?pt.name:'Liwen')+' no puede cumplirla ahora.','The promise hangs in the air: '+(pt?pt.name:'Liwen')+' cannot keep it now.')],battleMenu)}
  if(P0.r==='kewa'){if(!tg)return battleMenu();const m={an:1.7,ayu:2.8,aymi:1.3}[P0.e];kyHit(tg,Math.round((atk()+rnd(4)+2)*m),fx,fxe);
    const l=N((P0.e==='aymi'?pt.name+' cumple: golpea a '+tg.label+'.\n':P0.e==='ayu'?'Cumplen los dos: caen juntos sobre '+tg.label+'.\n':'Cumples: golpeas a '+tg.label+' con todo.\n')+fx.join('\n'),(P0.e==='aymi'?pt.name+' keeps it: she strikes '+tg.label+'.\n':P0.e==='ayu'?'You both keep it: you fall on '+tg.label+' together.\n':'You keep it: you strike '+tg.label+' with everything.\n')+fxe.join('\n'));
    l.fx=()=>{kyHitFx();B.shake=6};return say([l],()=>{for(const e of B.en)if(e.hp<=0&&!e.dead&&!quizPend(e)){e.dead=true;e.fadeT=20}bossSweep();if(!aliveE().some(x=>x.hp>0))return victory();battleMenu()})}
  if(P0.r==='ülkantu'){let a=0,b=0;
    if(P0.e==='an'){a=Math.ceil(maxHP()*.45)}else if(P0.e==='ayu'){a=Math.ceil(maxHP()*.4);b=Math.ceil(pt.max*.4);for(const e of aliveE())e.fear=Math.max(e.fear||0,1)}
    else if(P0.e==='aymi'){a=Math.ceil(maxHP()*.25);b=Math.ceil(pt.max*.25)}else if(P0.e==='aeyu'){b=Math.ceil(pt.max*.6)}else if(P0.e==='aen'){a=Math.ceil(maxHP()*.6)}
    S.hp=Math.min(maxHP(),S.hp+a);if(pt&&b)pt.hp=Math.min(pt.max,pt.hp+b);
    return say([Object.assign(N('Lo prometido: el ül.'+(a?' Tú +'+a+'.':'')+(b?' '+pt.name+' +'+b+'.':''),'As promised: the ül.'+(a?' You +'+a+'.':'')+(b?' '+pt.name+' +'+b+'.':'')),{fx:()=>sfx('heal')})],battleMenu)}
  if(P0.r==='amutu'){
    if(P0.e==='ayu'){if(B.en.some(e=>ET[e.t].boss)||B.o.boss||B.o.mini)return say([N('Lo prometieron, pero este wekufü no los deja ir.','You promised it, but this wekufü will not let you go.')],battleMenu);
      return say([N('Cumplen: se van los dos, corriendo por la nieve.','You keep it: you both run off through the snow.')],()=>endBattle('run'))}
    if(!tg)return battleMenu();
    if(ET[tg.t].boss||ET[tg.t].mini){tg.stun=1;return say([N(tg.label+' no se va, pero tu palabra lo hace dudar: pierde su próximo turno.',tg.label+' does not leave, but your word makes it hesitate: it loses its next turn.')],battleMenu)}
    tg.hp=0;tg.dead=true;tg.fadeT=20;return say([Object.assign(N(tg.label+' se va, como se lo dijiste.',tg.label+' leaves, as you told it to.'),{fx:()=>sfx('ok')})],()=>{if(!aliveE().some(x=>x.hp>0))return victory();battleMenu()})}
  battleMenu()}
{const _bm=battleMenu;battleMenu=function(){if(B&&B.promise&&B.turn>B.promise.t&&!active&&!(B.ngenA&&!B.ngenA.done)&&!(B.defA&&!B.defA.done))return kyKeepPromise();return _bm.apply(this,arguments)}}
/* the cover of kellu-: who takes the blows */
{const _rd=kyRedirect;kyRedirect=function(e,d,fx,fxe,hitsFx){const pt=B.pt;
  if(pt&&pt.hp>0&&B.coverPt>0){const k=Math.max(1,Math.round(d*.7));pt.hp=Math.max(0,pt.hp-k);hitsFx.push(()=>{e.lunge=16;pt.hit=10;pop(LW-70,60,'-'+k,'#ff9070')});
    fx.push(e.label+' golpea, pero '+pt.name+' se pone delante (−'+k+').');fxe.push(e.label+' strikes, but '+pt.name+' steps in front (−'+k+').');return{skip:true}}
  if(pt&&B.coverHero>0){B.pt=null;try{return _rd.apply(this,arguments)}finally{B.pt=pt}}   // you stand in front of her: nothing reaches her
  return _rd.apply(this,arguments)}}
{const _post=kyEnemyPost;kyEnemyPost=function(){if(B.coverHero>0)B.coverHero--;if(B.coverPt>0)B.coverPt--;return _post.apply(this,arguments)}}

/* ---------- Femley (-le-): what it is doing right now ---------- */
function kyNowState(e){if(e.sl>0)return'umawtu';if(e.hidden)return'ellkaw';if(e.fear>0)return'llüka';return'küpa'}
const KY_NOW={umawtu:['está durmiendo','it is asleep'],ellkaw:['se está escondiendo','it is hiding'],llüka:['tiene miedo ahora','it is afraid now'],küpa:['se está viniendo encima','it is coming at you']};
function kyPickNow(){const en=S.gloss==='en',al=aliveE();
  const go=e=>{const st=kyNowState(e),other=kyShuf(Object.keys(KY_NOW).filter(x=>x!==st))[0],ok=st+'ley';
    const opts=kyShuf([st+'ley',st+'key',other+'ley']).map(o=>({m:o,g:S.hints?(o===st+'key'?(en?'it usually...':'suele...'):(en?'it is ... right now':'está ... ahora')):'',v:o}));
    choose({m:'___',es:'¿Qué está haciendo '+e.label+' ahora mismo?',en:'What is '+e.label+' doing right now?'},opts,v=>{B.cursor=null;if(v===null)return battleMenu();
      if(v!==ok){sfx('bad');return say([L(S.name,v+'.','…','…'),N(v===st+'key'?'Eso es lo que suele hacer (-ke-). Ahora mismo: -le-. Se te pasa la oportunidad.':'No es eso lo que está haciendo. Se te pasa la oportunidad.',v===st+'key'?'That is what it usually does (-ke-). Right now: -le-. The chance slips by.':'That is not what it is doing. The chance slips by.')],enemyPhase)}
      const fx=[],fxe=[];if(e.hidden){e.hidden=0;e.hideT=0}S.sp=Math.min(SPMAX,(S.sp||0)+1);
      const m=st==='umawtu'?2.2:1.8;kyHit(e,Math.round((atk()+rnd(4)+1)*m),fx,fxe);
      const head=L(S.name,ok+'!',e.label+' '+KY_NOW[st][0]+'.',e.label+': '+KY_NOW[st][1]+'.');
      const eff=N('Lo ves venir y aprovechas la abertura.\n'+fx.join('\n'),'You see it and take the opening.\n'+fxe.join('\n'));eff.fx=kyHitFx;kyAfterHits([head,eff])},true,false)};
  if(al.length===1)return go(al[0]);
  choose({es:'¿A quién miras?',en:'Whom do you watch?'},al.map(e=>({m:e.hidden?'? '+e.label:e.label,v:B.en.indexOf(e)})),i=>{B.cursor=null;if(i===null)return battleMenu();go(B.en[i])},true,false,(i,o)=>{B.cursor=o.v})}

/* ---------- the first fight with Liwen, rewritten for the party menu ---------- */
function kyTutStep(){const T=B.kyt||(B.kyt={});const lw=(m,es,en)=>L('Liwen',m,es,en);
  if(!T.a){T.a=1;B.kyOnly='kyyu';return say([
    lw('Epu wekufü!','¡Dos wekufü!','Two wekufü!'),
    N('Ahora no peleas solo. Con Liwen al lado, el menú es del equipo: lo que hacen juntos, y cómo lo dicen.','You are not fighting alone now. With Liwen beside you, the menu belongs to the team: what you do together, and how you say it.'),
    N('«Femyu»: hacen algo juntos, ahora. Eliges un verbo y le pones -yu, «tú y yo».','«Femyu»: you do something together, now. You choose a verb and add -yu, "you and I".'),
    lw('Iñchiw!','¡Los dos! Elige «Femyu».','The two of us! Choose «Femyu».')],battleMenu),true}
  if(T.a&&!T.b&&B.turn>=1){T.b=1;B.kyOnly=null;return say([
    lw('Fentren kümey!','¡Muy bien!','Very good!'),
    N('Cada verbo hace algo distinto; el menú te dice qué. Lo que está activo aparece bajo la barra de Liwen, arriba a la derecha: en amarillo lo que ayuda, en rojo lo que estorba.','Each verb does something different; the menu tells you what. Whatever is active shows under Liwen\'s bar, top right: yellow helps, red hinders.'),
    N('Si Liwen cae, o si se separan, peleas solo: vuelven «Dungun» (órdenes: -nge, -mu, -mün) y «Femchi» (-chi, «déjame...»).','If Liwen falls, or if you are separated, you fight alone: «Dungun» (orders: -nge, -mu, -mün) and «Femchi» (-chi, "let me...") come back.'),
    ...(aliveE().some(e=>ET[e.t].fly&&!(e.gr>0))?[lw('','Si vuelan alto, tiremos piedras: ütrüftuyu.','If they fly high, let\'s throw stones: ütrüftuyu.')]:[])],battleMenu),true}
  return false}

/* ---------- unlocks: -le- from the hunter (or after the Ifünche), -a- from the lonko of Wente lof ---------- */
function kyTeachLe(){const F=S.flags;if(F.ky_le)return[];F.ky_le=1;persist();sfx('lvl');
  return [N('-le- es lo que está pasando ahora mismo: lefley «está corriendo», umawtuley «está durmiendo». -ke- es lo de siempre; -le-, lo de este momento.','-le- is what is happening right now: lefley "it is running", umawtuley "it is sleeping". -ke- is the usual; -le-, this very moment.'),
    Object.assign(L('','Femley!','En las peleas con Liwen aparece «Femley»: dices lo que un wekufü está haciendo ahora y aprovechas la abertura.','In fights with Liwen «Femley» appears: you say what a wekufü is doing right now and take the opening.'),{fx:()=>sfx('lvl')})]}
function kyTeachA(){const F=S.flags;if(F.ky_a)return[];F.ky_a=1;persist();sfx('lvl');
  return [N('-a- es lo que se va a hacer: küpalaeyu «te lo traeré», amuayu «iremos los dos». Lo dicho con -a- es una promesa.','-a- is what is going to be done: küpalaeyu "I will bring it to you", amuayu "the two of us will go". What is said with -a- is a promise.'),
    Object.assign(L('','Femayu!','En las peleas aparece «Femayu»: prometes lo que harán, y se cumple al comienzo de tu próximo turno (cuesta 1 newen).','In battle «Femayu» appears: you promise what you will do, and it is kept at the start of your next turn (costs 1 newen).'),{fx:()=>sfx('lvl')})]}
{const _ht=kqHuntTalk;kqHuntTalk=function(){const F=S.flags;if(F.liwen&&!F.ky_le){
    return say([L('Kona','Pünon kimkey... welu fewla ngürü lefley!','Las huellas dicen lo que suele hacer... ¡pero ahora el zorro está corriendo!','The tracks tell what it usually does... but right now the fox is running!'),...kyTeachLe()],kqHuntTalk)}
  return _ht.apply(this,arguments)}}
{const _iw=kyIfunWon;kyIfunWon=function(){_iw.apply(this,arguments);if(!S.flags.ky_le){S.flags.ky_le=1;persist()}}}
{const _wl=kqWlonkoTalk;kqWlonkoTalk=function(){const F=S.flags,first=!F.kq_makun_ask;_wl.apply(this,arguments);
  if(first&&F.kq_makun_ask&&!F.ky_a){const w=()=>{if(active)return setTimeout(w,200);say([L('Liwen','Makuñ küpalaeyu, lonko!','¡Le traeré un makuñ, lonko!','I will bring you a makuñ, lonko!'),...kyTeachA()])};setTimeout(w,300)}}}

/* ---------- where the party splits: the frozen lake (Liwen will not go on the ice) and the dark forest (she stays with the trader's brother) ---------- */
MAPS.k_lafken.solo=1;MAPS.k_kmawida.solo=1;
{const _lm=loadMap;loadMap=function(id){const r=_lm.apply(this,arguments);const F=S&&S.flags;if(!F||!M||!M.solo||!F.liwen)return r;
  const k='ky_solo_'+id;if(!F[k]){F[k]=1;persist();const w=()=>{if(active)return setTimeout(w,200);
    say(id==='k_lafken'?[L('Liwen','Pire lafken mew amulayan. Mülekayan faw.','Yo no voy al lago helado. Me quedo aquí.','I will not go onto the frozen lake. I will stay here.'),N('Liwen se sienta en la orilla, abrazada a su makuñ. Aquí peleas solo: «Dungun» y «Femchi» (-chi).','Liwen sits down on the shore, wrapped in her makuñ. Here you fight alone: «Dungun» and «Femchi» (-chi).')]
      :[L('Liwen','Mülekayan faw.','Me quedo aquí.','I will stay here.'),N('Liwen se queda en el paso con el hermano del trafkintufe, que no puede caminar. Al monte oscuro entras solo: «Dungun» y «Femchi» (-chi).','Liwen stays on the pass with the trader\'s brother, who cannot walk. Into the dark forest you go alone: «Dungun» and «Femchi» (-chi).')])};setTimeout(w,500)}
  return r}}
