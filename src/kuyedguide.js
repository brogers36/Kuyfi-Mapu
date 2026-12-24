/* ============================================================
   KUYFI MAPU · THE EDDY SHOWS THE WAY (Dec 23, from playing it in order): inside Ellkachi Mapu the guide still pointed at the
   story outside (or at nothing), and most of its people had no arrow; only Antüray, if you thought of asking her again, said
   what came next. Now the guide, the Küdaw list and the arrows follow the same steps she tells (rmAnturay, src/kuyeddy.js).
   Nothing here gives an answer: what to say, and at what hour, is still the player's to work out.
   ============================================================ */
{const id=(m,look,i,n)=>{let k=0;for(const e of (MAPS[m]&&MAPS[m].ents)||[])if(e.look===look&&!e.id&&(n==null||k++===n))e.id=i};
 id('ed_lof','childf','ed_antu',0);id('ed_lof','lonko','ed_lonk',0);id('ed_lof','weaver','ed_weav',0);id('ed_lof','cook','ed_cook',0);
 id('ed_kelf','dog','ed_dog1',0);id('ed_kelf','ofisa','ed_ofi',0)}
const kegHere=F=>F.ed_counter_won&&!F.ed_done;
Object.assign(KQM,{
 ed_antu:F=>!F.ed_met||(kegHere(F)&&!F.ed_h_anturay), ed_lonk:F=>kegHere(F)&&!F.ed_h_lonko, ed_weav:F=>kegHere(F)&&!F.ed_h_weaver, ed_cook:F=>kegHere(F)&&!F.ed_h_cook,
 ed_dog1:F=>F.ed_met&&!F.ed_dog, ed_ofi:F=>F.ed_met&&F.ed_dog&&!F.ed_sheep,
 ed_ox:F=>F.ed_met&&!F.edl_ox&&!F.ed_noon_won, ed_boatman:F=>F.ed_met&&!F.edl_boat&&!F.ed_boat_sealed, ed_papay:F=>F.ed_met&&!F.ed_we,
 ed_kuse:F=>F.ed_met&&!F.edl_path&&!F.ed_path_sealed&&!F.ed_counter_won});
function kegStep(){const F=S.flags,g=(map,es,en)=>({map,q:'Ñamlu antü',es,en});
  if(!F.ed_met)return g('ed_lof','La niña que cuenta piedras, en el lof, sabe qué pasa aquí.','The girl counting stones, in the lof, knows what is happening here.');
  if(!F.ed_dog)return g('ed_kelf','Al este, en el potrero: el perro que nunca duerme. Dale una costumbre.','To the east, in the pasture: the dog that never sleeps. Give it a habit.');
  if(!F.ed_sheep)return g('ed_kelf','En el potrero, más allá del perro: las ovejas que tapan el camino.','In the pasture, beyond the dog: the sheep that block the path.');
  if(!F.ed_le_ox)return g('ed_leuf','Al oeste, en el río: el buey que nunca se queda quieto.','To the west, at the river: the ox that never stays still.');
  if(!F.ed_noon_won)return g('ed_leuf','Al otro lado del río: alguien sostiene el sol del mediodía.','Across the river: someone is holding up the noon sun.');
  if(!F.ed_we)return g('ed_lafk','Al norte, en la laguna: el balsero, y en la isla la papay.','To the north, at the lake: the boatman, and on the island the papay.');
  if(!F.ed_counter_won)return g('ed_pilla','Al sur, por el camino viejo: el sendero que cuenta la abuela, y el que cuenta las piedras.','To the south, along the old road: the path the grandmother tells of, and the one who counts the stones.');
  const miss=RM_WHO.filter(k=>!F['ed_h_'+k]).length;
  if(miss)return g('ed_lof','En el lof: '+(miss>1?'faltan '+miss+' personas':'falta una persona')+' para la reunión.','In the lof: '+miss+(miss>1?' people are':' person is')+' still missing for the gathering.');
  if(rmPh()<2)return g('ed_lof','Ya están todos. Descansa en el kütral hasta que sea konün antü.','Everyone is here. Rest by the kütral until it is konün antü.');
  return g('ed_lof','En el centro del campo, el día perdido.','In the middle of the field, the lost day.')}
const kegOn=()=>!!(S&&S.flags&&!S.flags.ed_done&&M&&M.region==='eddy');
{const _gt=guideTarget;guideTarget=function(){return kegOn()?kegStep():_gt.apply(this,arguments)}}
{const _ql=questLines;questLines=function(){const ls=_ql.apply(this,arguments);if(kegOn()){const g=kegStep();QL.unshift({t:'Ñamlu antü · Ellkachi Mapu',done:false,es:g.es,en:g.en});ls.unshift(L('','▶ Ñamlu antü · Ellkachi Mapu',g.es,g.en))}return ls}}
/* The way into the tower (Dec 23, same pass): once it has risen the guide aimed at the tower itself, which no path on any map leads to
   (your kuku takes you in, from the street between the glass towers), so whoever came down again or walked back to the plaza had no arrow. */
{const _gt=guideTarget;guideTarget=function(){const g=_gt.apply(this,arguments),F=S.flags;
  if(g&&/^kx[1-5]$/.test(g.map)&&F.ky_raised&&!/^kx/.test(CUR)&&M&&M.era==='future'){const n=g.map.slice(2);
    return CUR==='kf_m1'?{map:'kf_torres',q:g.q,es:'La escalera de emergencia, al fondo del andén, sube a la calle.',en:'The emergency stairs, at the end of the platform, lead up to the street.'}
      :{map:'kf_torres',q:g.q,es:'Tu kuku, en la calle entre las torres de vidrio (se sale por el metro): con ella se sube a la torre, parte '+n+'.',en:'Your kuku, in the street between the glass towers (you come out through the metro): with her you climb the tower, part '+n+'.'}}
  return g}}
KQM.kf_kuku=F=>!!(F.ky_raised&&F.kx_reveal&&!F.ky_done&&!F.ky_cleared);
