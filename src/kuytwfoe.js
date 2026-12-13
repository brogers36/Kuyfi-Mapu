/* ============================================================
   THE TOWER'S OWN WEKUFÜ (Dec 13). Brandon: "the tower should have more enemies and some new ones as well."
   Four things the tower sheds as you climb it, each from its own body:
     tw_kutral  kallfü kütral   violet fire out of the cracks   flies, sets you burning; wütre puts it out (fire)
     tw_filu    pañilwe filu    a bronze band come loose        walks, coils round Liwen's mouth (the oath of silence);
                                                                 on the climb, round your legs
     tw_dungu   pichi dungu     a small oath-sphere             flies, takes a word from you (−newen)
     tw_kura    kura changüll   a stone finger broken off       walks, has a crust (trafo cracks it), crushes
   Their art: until Gemini's sheets arrive (art/kuyfi/tw_*.png, prompts in docs/Kuyfi_Mapu_torre_wekufu_Gemini.docx,
   cut by tools/kuyfi_sprites.py) three borrow a Game 1 figure re-tinted (KY_ART), and the pichi dungu is the
   violet sphere cut from the painted giant (src/kuyrise.js).
   Names to check with Brandon: kallfü kütral, pañilwe filu, pichi dungu, kura changüll.
   ============================================================ */
Object.assign(ET,{
  tw_kutral:{name:'kallfü kütral',hp:34,atk:9,xp:30,gold:[12,16],bs:50,fly:true,fire:1,twf:1},
  tw_filu:{name:'pañilwe filu',hp:40,atk:8,xp:30,gold:[12,16],bs:46,twf:1},
  tw_dungu:{name:'pichi dungu',hp:26,atk:7,xp:26,gold:[10,14],bs:40,fly:true,twf:1},
  tw_kura:{name:'kura changüll',hp:46,atk:10,xp:34,gold:[14,18],bs:52,armor:1,twf:1}});
Object.assign(KY_ART,{tw_kutral:{src:'cherrufe',hue:250,sat:1.25,br:1.15,k:.5},tw_filu:{src:'nguruvilu',hue:15,sat:1.5,br:1.05,k:.85},tw_kura:{src:'kura',hue:235,sat:.35,br:1.05,k:1.25}});
for(const t of ['tw_kutral','tw_filu','tw_kura']){const a=KY_ART[t];
  if(typeof SPR2!=='undefined'&&SPR2[a.src]){SPR2[t]=SPR2[a.src];if(SPR2[a.src+'@b'])SPR2[t+'@b']=SPR2[a.src+'@b']}
  if(typeof GEMD!=='undefined'&&GEMD.sz&&GEMD.sz[a.src]&&!GEMD.sz[t]){const z=GEMD.sz[a.src];GEMD.sz[t]={cw:Math.round(z.cw*a.k),ch:Math.round(z.ch*a.k),bw:Math.round(z.bw*a.k),bh:Math.round(z.bh*a.k)}}}
/* the pichi dungu: the giant's violet sphere, small; its second frame a little brighter (the light inside it) */
function twDunguArt(){if(typeof GEMI==='undefined'||!GEMI.en||(typeof KYART!=='undefined'&&KYART.en&&KYART.en.tw_dungu))return;
  const im=typeof KRI!=='undefined'&&KRI.s_violet;if(!im||!im.complete||!im.naturalWidth||GEMI.en.tw_dungu)return;
  const mkC=(h,br)=>{const w=Math.round(im.naturalWidth*h/im.naturalHeight),c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.imageSmoothingEnabled=true;g.filter='brightness('+br+')';g.drawImage(im,0,0,w,h);return c};
  const a=mkC(58,1),b=mkC(58,1.25);GEMI.en.tw_dungu=a;GEMI.idl=GEMI.idl||{};GEMI.idl.tw_dungu=[a,b,a];GEMI.mp=GEMI.mp||{};GEMI.mp.tw_dungu=mkC(30,1);
  if(typeof ECACHE!=='undefined')for(const k in ECACHE)if(k.indexOf('tw_dungu')>=0)delete ECACHE[k]}
setInterval(twDunguArt,1500);
if(typeof KY_HABIT!=='undefined')Object.assign(KY_HABIT,{
  tw_kutral:{r:'tripa',pre:'Kura mew ',es:'De la piedra suele salir.',en:'It usually comes out of the stone.'},
  tw_filu:{r:'küpa',pre:'Pun mew ',es:'De noche suele venir.',en:'At night it usually comes.'},
  tw_dungu:{r:'ñam',pre:'',es:'Suele desaparecer.',en:'It usually vanishes.'},
  tw_kura:{r:'trana',pre:'',es:'Suele caerse.',en:'It usually falls.'}});
if(typeof BEST!=='undefined'){const b=(es,en)=>[es,en];
  BEST.tw_kutral=b('Fuego violeta que sale por las grietas de la torre. Lo que toca sigue ardiendo. El frío lo apaga.','Violet fire that comes out of the cracks in the tower. What it touches keeps burning. Cold puts it out.');
  BEST.tw_filu=b('Una banda de bronce que se soltó de un anillo y anda sola, como una culebra. Se enrosca en la boca de quien quiere hablar.','A bronze band come loose from a ring, going about on its own like a snake. It coils round the mouth of whoever wants to speak.');
  BEST.tw_dungu=b('Una esfera chica: un juramento pequeño que la torre todavía no se lleva. Si te roza, se te va una palabra.','A small sphere: a little oath the tower has not yet carried off. If it brushes you, a word slips away from you.');
  BEST.tw_kura=b('Un dedo de piedra que se partió de una de las manos y sigue arrastrándose. Tiene costra: hay que quebrarla.','A stone finger broken off one of the hands, still dragging itself along. It has a crust: it must be cracked.')}
/* what they do */
{const _ea=kyEnemyAct;kyEnemyAct=function(e,fx,fxe,hitsFx,hitP){const T=ET[e.t]||{};if(!T.twf)return _ea.apply(this,arguments);
  e.kt=(e.kt||0)+1;
  if(e.t==='tw_kutral'&&e.kt%3===0){B.kyBurn=2;hitP(e,.9,{es:' te lame con una lengua de fuego violeta: sigue ardiendo',en:' licks you with a tongue of violet fire: it keeps burning'});return true}
  if(e.t==='tw_filu'&&e.kt%3===0){const pt=B.pt&&B.pt.hp>0?B.pt:null;
    if(pt&&!pt.mute){pt.mute=2;fx.push(e.label+' se enrosca en la boca de '+pt.name+': por dos rondas no puede hablar ni cantar.');fxe.push(e.label+' coils round '+pt.name+'\'s mouth: for two rounds she cannot speak or sing.');hitsFx.push(()=>sfx('bad'));return true}
    hitP(e,1.4,{es:' se te enrosca en las piernas y aprieta',en:' coils round your legs and squeezes'});return true}
  if(e.t==='tw_dungu'&&e.kt%2===0){if((S.sp||0)>0){S.sp--;fx.push(e.label+' pasa rozándote, y se te va una palabra (−✦).');fxe.push(e.label+' brushes past you, and a word slips away (−✦).');hitsFx.push(()=>pop(60,30,'−✦','#c0b8ff'));return true}return false}
  if(e.t==='tw_kura'&&e.kt%3===0){hitP(e,1.6,{es:' se deja caer encima de ti con todo su peso de piedra',en:' drops on you with all its weight of stone'});hitsFx.push(()=>{B.shake=7});return true}
  return false}}
/* each tower boss comes with something of its own */
const KF_ADD={tw_coil:['tw_kura'],tw_hand_grab:['tw_filu'],tw_hand_crush:['tw_kura'],tw_vent:['tw_kutral'],tw_sphere:['tw_dungu','tw_dungu']};
for(const id of ['kx1','kx2','kx3','kx4'])for(const e of (MAPS[id]&&MAPS[id].ents)||[])if(e.boss&&e.party&&KF_ADD[e.party[0]])e.party=e.party.concat(KF_ADD[e.party[0]]);
/* more on every floor (tiles checked against the floors' rows) */
const KF_GROUPS={
  kx1:[[16,32,['tw_kura','tw_kura']],[4,26,['tw_filu','tromu']],[15,17,['tw_kutral','tw_kura']]],
  kx2:[[4,22,['tw_kura','tw_kutral']],[16,22,['tw_filu','tw_kura']],[10,9,['tw_dungu','tw_kutral']]],
  kx3:[[14,36,['tw_kutral','tw_kutral']],[5,22,['tw_filu','tw_kura']],[3,17,['tw_kutral','tw_filu']],[15,7,['tw_kura','tw_kutral','tw_kura']]],
  kx4:[[11,35,['tw_dungu','tw_dungu']],[3,30,['tw_dungu','tw_filu']],[16,26,['tw_dungu','tw_kutral']],[7,16,['tw_dungu','tw_dungu','tw_kura']],[13,9,['tw_filu','tw_dungu']]],
  kx5:[[10,30,['tw_dungu','tw_kura']],[3,20,['tw_dungu','tw_kutral','tw_filu']],[17,20,['tw_kura','tw_dungu','tw_kutral']],[10,5,['tw_filu','tw_kutral','tw_dungu']]]};
for(const id in KF_GROUPS){const m=MAPS[id];if(!m)continue;m.ents=m.ents||[];for(const [x,y,party] of KF_GROUPS[id])m.ents.push({kind:'enemy',x,y,party})}
/* when a tower boss is beaten, what came off its body with it crumbles too (otherwise the beaten boss stands waiting
   for its question while you finish the escort, and keeps drawing your blows) */
{const _bs=bossSweep;bossSweep=function(){
  if(B&&B.en.some(e=>ET[e.t]&&ET[e.t].twr&&e.hp<=0))for(const x of B.en)if(!x.dead&&ET[x.t]&&ET[x.t].twf){x.hp=0;x.pend=0;x.dead=true;x.fadeT=20}
  return _bs.apply(this,arguments)}}
