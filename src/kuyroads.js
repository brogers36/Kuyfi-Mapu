/* ============================================================
   KUYFI MAPU: MORE OPEN (Dec 22, Brandon: "I like all 4 of those suggestions. Let's do them all.")
   1) SHORTCUTS: six roads between places that were dead ends. Each is blocked by a rockfall or a fallen tree until the great
      wekufü of that stretch is beaten; then it opens both ways, and you are told.
   2) MAPA: every open side task (◆, with what it is), the roads and doors still closed (a small gate) in places you have seen.
      The drawing is in src/kuyatlas.js; the data comes from kyaTasks() and kyaLocks() here.
   3) Nothing optional closes when a season ends (the season teachers used to leave: src/kuyteach.js).
   4) FREE ROAM: between Weda Awkiñ and the song on the summit the whole past is open, Nawel is still with you, and every kütral
      takes you to every kütral you have seen. Nawel now asks before the end begins.
   ============================================================ */
/* [map, direction, border tiles, arrival] twice, the flag that opens it, and what blocks it */
const KRD=[
 {f:'ky_truf',  a:['k_lafken','right',[[31,6]],[30,6]],      b:['k_kmawida','left',[[0,6],[1,6]],[2,6]],  w:'tree'},
 {f:'ky_pewun1_done',a:['kv_leufu','down',[[2,13],[3,13]],[2,12]],b:['kv_menoko','up',[[2,0],[3,0]],[3,1]],w:'rock'},
 {f:'ky_pewun2_done',a:['kf_rayen','left',[[0,8]],[1,8]],    b:['kf_lafken','up',[[12,0],[13,0]],[12,1]], w:'tree'},
 {f:'ky_walung1_done',a:['k_lil','down',[[7,10]],[7,9]],     b:['kw_pampa','up',[[16,0],[17,0]],[16,1]],  w:'rock'},
 {f:'ky_rimu1_done',a:['kw_manke','left',[[0,5]],[1,5]],     b:['kr_pewen','right',[[33,9]],[32,9]],      w:'rock'},
 {f:'ky_rimu2_done',a:['kr_kuru','right',[[33,8]],[32,8]],   b:['k_lof','left',[[0,8]],[1,8]],            w:'tree'}];
function krdPut(id,x,y){const fix=R=>{if(!R||!R[y]||R[y][x]==='='||typeof R[y]!=='string')return R;const r=R.slice();r[y]=r[y].slice(0,x)+'='+r[y].slice(x+1);return r};
  if(MAPS[id])MAPS[id].rows=fix(MAPS[id].rows);for(const k of [id,id+'_low'])if(typeof KYROWS!=='undefined'&&KYROWS[k])KYROWS[k]=fix(KYROWS[k])}
function krdPlace(id){for(const R of KRD)for(const s of [R.a,R.b]){if(id&&s[0]!==id)continue;for(const [x,y] of s[2])krdPut(s[0],x,y)}}
krdPlace();
for(const R of KRD)for(const [s,o] of [[R.a,R.b],[R.b,R.a]]){const m=MAPS[s[0]];if(!m)continue;const nm=MAPS[o[0]].name;
  m.edges=Object.assign({},m.edges,{[s[1]]:{to:o[0],x:o[3][0],y:o[3][1],req:R.f,krd:1,reqMsg:[R.w==='tree'
    ?N('Por aquí sigue un sendero viejo hacia '+nm+', pero lo cierra un árbol caído, cubierto de una niebla pegajosa. Quizás se abra cuando caiga el gran wekufü que lo cerró.','An old trail goes on from here toward '+nm+', but a fallen tree closes it, covered in a sticky fog. Perhaps it will open when the great wekufü that closed it falls.')
    :N('Por aquí sigue un sendero viejo hacia '+nm+', pero lo cierra un derrumbe, y entre las piedras se mueve una niebla. Quizás se abra cuando caiga el gran wekufü que lo cerró.','An old trail goes on from here toward '+nm+', but a rockfall closes it, and a fog moves between the stones. Perhaps it will open when the great wekufü that closed it falls.')]}})}
{const _lm=loadMap;loadMap=function(id){krdPlace(id);const r=_lm.apply(this,arguments);
  try{const F=S.flags;for(const R of KRD)if(F[R.f]&&!F['krd_'+R.a[0]]&&(R.a[0]===id||R.b[0]===id)){F['krd_'+R.a[0]]=1;const o=R.a[0]===id?R.b[0]:R.a[0];
    if(typeof showBanner==='function')showBanner('Rüpü',S.gloss==='en'?'open: '+MAPS[id].name+' ↔ '+MAPS[o].name:'abierto: '+MAPS[id].name+' ↔ '+MAPS[o].name)}}catch(e){}
  return r}}
/* what blocks the road, drawn over its border tiles while it is closed */
{const _dm=drawMainMarks;drawMainMarks=function(c,cx,cy){try{if(S&&S.flags&&M)for(const R of KRD){if(S.flags[R.f])continue;for(const s of [R.a,R.b]){if(s[0]!==CUR)continue;
    for(const [x,y] of s[2]){const X=x*T-cx,Y=y*T-cy+VY;ell(c,X+8,Y+14,9,3,'rgba(0,0,0,.35)');
      if(R.w==='tree'){R_(c,X-2,Y+4,20,8,'#3a2616');R_(c,X-2,Y+5,20,5,'#6a4a2c');R_(c,X-2,Y+5,20,1,'#8a6a44');ell(c,X+17,Y+8,3,4,'#a8845a');ell(c,X+17,Y+8,1.5,2,'#6a4a2c');R_(c,X+4,Y,2,5,'#4a3220');R_(c,X+10,Y+10,2,5,'#4a3220')}
      else{ell(c,X+5,Y+10,6,5,'#4a4a50');ell(c,X+5,Y+9,5,4,'#7a7a80');ell(c,X+12,Y+11,5,4,'#44444a');ell(c,X+12,Y+10,4,3,'#6e6e76');ell(c,X+8,Y+4,5,4,'#4e4e56');ell(c,X+8,Y+3,4,3,'#8a8a90')}
      const g=.36+.12*Math.sin(frame/22+x);ell(c,X+8,Y+7,11,6,'rgba(190,196,214,'+g+')')}}}}catch(e){}
  return _dm.apply(this,arguments)}}
function R_(c,x,y,w,h,k){R(c,x,y,w,h,k)}

/* ---------- after a great wekufü: the road that opened ---------- */
const krdNews=f=>KRD.filter(R=>S.flags[R.f]&&!S.flags['krdn_'+R.a[0]]);
{const _ns=kyNextSay;kyNextSay=function(auto){if(!auto)return _ns.apply(this,arguments);
  const F=S.flags,nw=krdNews(),free=kyFree();if(!nw.length)return _ns.apply(this,arguments);
  /* an old save can have several open at once: they are told together, once */
  for(const R of nw)F['krdn_'+R.a[0]]=1;const j=nw.map(R=>MAPS[R.a[0]].name+' ↔ '+MAPS[R.b[0]].name).join(' · '),ls=[];
  ls.push(N((nw.length>1?'Se abrieron caminos: ':'Se abrió un camino: ')+j+'. Míralo en el Mapa.',(nw.length>1?'Roads have opened: ':'A road has opened: ')+j+'. See it on the Mapa.'));
  if(free&&!F.ky_freeSaid){F.ky_freeSaid=1;const n=kyaTasks().length;
    ls.push(N('Ya no queda ningún gran wekufü en las cuatro estaciones: todo Kuyfi está abierto. Desde cualquier kütral puedes ir a cualquier kütral que hayas visto.','No great wekufü is left in the four seasons: all of Kuyfi is open. From any kütral you can go to any kütral you have seen.'),
      N('Cuando Nawel y ustedes canten en la cumbre, empieza el final, y Nawel se queda en su tiempo. Si quieres terminar algo antes, este es el momento.'+(n?' En el Mapa, ◆ marca lo que queda: '+n+'.':''),'When you and Nawel sing on the summit, the end begins, and Nawel stays in his own time. If you want to finish anything first, this is the moment.'+(n?' On the Mapa, ◆ marks what is left: '+n+'.':'')))}
  persist();say(ls,()=>_ns.call(this,auto))}}

/* ---------- the free stretch before the end ---------- */
const kyFree=()=>!!(S&&S.flags&&S.flags.ky_rimu2_done&&!S.flags.ky_barrier);
{const _kb=kfBarrier;kfBarrier=function(){const F=S.flags;if(F.ky_barrier)return;const n=kyaTasks().length,en=S.gloss==='en';
  say([L('Nawel','Kom ül...','El canto entero...','The whole song...'),N('Nawel mira el cielo roto. «Cuando cantemos, empieza el final», dice, «y yo me quedo en mi tiempo. ¿Vamos ya?»'+(n?' Todavía hay cosas abiertas en Kuyfi: '+n+' (en el Mapa, ◆).':''),'Nawel looks at the torn sky. "When we sing, the end begins," he says, "and I stay in my own time. Do we go now?"'+(n?' There are still things open in Kuyfi: '+n+' (on the Mapa, ◆).':''))],()=>
    choose({m:'Ülkantuaiñ?',es:'¿Cantamos?',en:'Shall we sing?'},[{m:'Petu',g:en?'Not yet: we keep walking through Kuyfi':'Todavía no: seguimos recorriendo Kuyfi',v:0},{m:'May',g:en?'Yes: let us sing (the end begins)':'Sí: cantemos (empieza el final)',v:1}],v=>{if(v)_kb()},true,true))}}
/* every kütral seen, from any kütral */
const KRF_SKIP=/^(kz_|kd_|kp_|wn_|ed_)/;
{const _wo=kyfWarpOpts;kyfWarpOpts=function(){const o=_wo.apply(this,arguments);if(!kyFree())return o;const F=S.flags,have=new Set(o.map(x=>Array.isArray(x.v)?x.v[0]:''));
  for(const id in MAPS){const m=MAPS[id];if(have.has(id)||m.era!=='past'||m.kc||m.interior||m.indoor||m.solo||KRF_SKIP.test(id)||!F['vm:'+id]||!m.rows)continue;
    let at=null;m.rows.forEach((r,y)=>{const x=r.indexOf('F');if(!at&&x>=0)for(const [dx,dy] of [[0,1],[1,0],[-1,0],[0,-1]]){const ch=(m.rows[y+dy]||'')[x+dx];if(ch&&(ch===m.floor||ch==='.'||ch==='='||ch==='"')){at=[id,x+dx,y+dy];break}}});
    if(at)o.push({m:m.name,g:m.g?G(m.g):'',v:at})}
  return o}}

/* ---------- what the Mapa shows ---------- */
const KYA_TXT={ky_wdau:['La hija de la tejedora necesita colores para teñir.','The weaver\'s daughter needs colours for dyeing.'],ky_kona:['Un kona pide leña.','A kona asks for firewood.'],ky_child2:['Una niña busca a sus hermanos escondidos.','A girl is looking for her hidden brothers.'],
 ky_lonko:['El lonko tiene un recado.','The lonko has an errand.'],ky_palin1:['Los palife esperan la palabra del lonko.','The palife await the lonko\'s word.'],ky_palin2:['Los palife esperan la palabra del lonko.','The palife await the lonko\'s word.'],ky_gran:['La abuela que hila quiere oír cantar al lof.','The grandmother who spins wants to hear the lof sing.'],
 ky_child:['Un niño quiere conversar.','A child wants to talk.'],kq_hunt:['El cazador sigue a un zorro ladrón.','The hunter is after a thieving fox.'],kq_peni:['El hermano del trafkintufe.','The trader\'s brother.'],kq_cook2:['La cocinera del fogón grande espera sal.','The cook at the big hearth is waiting for salt.'],
 kvk_gran:['La abuela de los sacos de semilla.','The grandmother with the seed bags.'],kv_appr:['El ayudante de Antünao pregunta por el tiempo.','Antünao\'s helper asks about the weather.'],kv_ox:['El buey de Rayen quedó en el islote.','Rayen\'s ox is stuck on the islet.'],
 kf_wenu:['Un recado entre la costa y el prado.','An errand between the coast and the meadow.'],kf_aylla:['Un recado entre la costa y el prado.','An errand between the coast and the meadow.'],kf_pot:['La alfarera y sus tres cántaros.','The potter and her three jars.'],kf_chuchu:['Los nietos escondidos de la abuela.','The grandmother\'s hidden grandchildren.'],
 kf_jar1p:['Un cántaro por entregar.','A jar to deliver.'],kf_jar2p:['Un cántaro por entregar.','A jar to deliver.'],kf_jar3p:['Un cántaro por entregar.','A jar to deliver.'],
 kw_thresh:['En la trilla necesitan contar.','They need to count at the threshing.'],kw_baker:['La panadera necesita ayuda.','The baker needs help.'],kw_birds:['Los tordos se comen el trigo.','The blackbirds are eating the wheat.'],kw_birds2:['Los tordos se comen el trigo.','The blackbirds are eating the wheat.'],
 kw_herder:['El niño de las cabras perdió una.','The goat boy has lost one.'],kw_goat:['La cabrita perdida.','The lost kid goat.'],kr_roof:['Hay un techo que arreglar.','There is a roof to mend.'],kr_kuku:['La kuku y la niña piden ayuda.','The kuku and the girl ask for help.'],kr_small:['La kuku y la niña piden ayuda.','The kuku and the girl ask for help.'],kr_lizard:['Una lagartija que habla.','A lizard that talks.'],
 kyt_pewun:['Una papay busca quien la ayude con sus ovejas.','A papay is looking for help with her sheep.'],kyt_walung:['Un kona busca su caballo.','A kona is looking for his horse.'],kyt_rimu:['Una ñuke teje junto a quien canta.','A ñuke weaves beside someone singing.'],
 wn_d1:['Alguien ya no sueña.','Someone no longer dreams.'],wn_d2:['Alguien ya no sueña.','Someone no longer dreams.'],wn_d3:['Alguien ya no sueña.','Someone no longer dreams.']};
function kyaTasks(){const F=S.flags||{},o=[],seen={},add=(map,es,en)=>{const h=kyaHome(map)||map,k=h+es;if(seen[k])return;seen[k]=1;o.push({map:h,es,en})};if(!F.liwen)return o;
  for(const id in MAPS){const m=MAPS[id];if(m.era!=='past'||/^(ed_|kz_|kd_)/.test(id))continue;
    for(const e of (m.ents||[])){if(!e.id||!KQS.has(e.id)||(e.req&&!F[e.req])||(e.flag&&F[e.flag])||!kyMainMarked(e.id))continue;const t=KYA_TXT[e.id]||['Alguien tiene algo que pedirte.','Someone has something to ask of you.'];
      const h=kyaHome(id);if(h!==id||kyaReach(id))add(id,t[0],t[1])}
    if(m.sbt&&!F[m.sbt.flag]&&(!m.sbt.req||F[m.sbt.req])&&F['vm:'+id])add(id,'Aquí despertó un wekufü secreto.','A secret wekufü has woken here.')}
  for(const k in KYT_DEF){const T=KYT_DEF[k];if(F[T.season]&&!F[k+'_done'])add(T.map,KYA_TXT[k][0],KYA_TXT[k][1])}
  if(typeof kchTasks==='function')for(const t of kchTasks())add(t[0],t[1],t[2]);
  return o.filter(t=>kyaReach(t.map))}
/* a season not reached yet keeps its tasks to itself */
function kyaReach(id){const h=kyaHome(id)||id,m=MAPS[h],F=S.flags;if(!m)return false;if(F['vm:'+h]||CUR===h)return true;
  return m.region==='pukem'?(/^k_(wechun|kmawida|wlof|rupu2)$/.test(h)?!!F.kq_arc2:!!F.ky_open):m.region==='pewun'?(/^kf_/.test(h)?!!F.ky_traf:!!F.ky_pewun):m.region==='walung'?(/^kw_(pewen|manke)$/.test(h)?!!F.ky_walung1_done:!!F.ky_walung):m.region==='rimu'?(h==='kr_kuru'?!!F.ky_rimu1_done:!!F.ky_rimu):false}
function kyaLocks(id){const m=MAPS[id],F=S.flags||{},o=[];if(!m||!kyaSeen(id))return o;const D={up:['al norte','to the north'],down:['al sur','to the south'],left:['al oeste','to the west'],right:['al este','to the east']};
  for(const d in m.edges||{}){const E=m.edges[d];if(!E||!E.req||F[E.req])continue;let x=m.w/2,y=m.h/2;const op=[];
      if(d==='left'||d==='right'){const cx=d==='left'?0:m.w-1;m.rows.forEach((r,yy)=>{if(WALK.has(r[cx]))op.push(yy)});x=d==='left'?1:m.w-1;y=op.length?op[op.length>>1]+.5:y}
      else{const cy=d==='up'?0:m.h-1;[...m.rows[cy]].forEach((ch,xx)=>{if(WALK.has(ch))op.push(xx)});y=d==='up'?1:m.h-1;x=op.length?op[op.length>>1]+.5:x}
      o.push({x,y,es:'Camino cerrado '+D[d][0]+'.',en:'Road closed '+D[d][1]+'.'})}
  for(const k in m.doors||{}){const E=m.doors[k];if(!E||!E.req||F[E.req])continue;const [x,y]=k.split(',').map(Number),t=MAPS[E.to];o.push({x:x+.5,y:y+.5,es:'Puerta cerrada'+(t?': '+t.name:'')+'.',en:'Closed door'+(t?': '+t.name:'')+'.'})}
  return o}
/* a closed shortcut does not wear the arrows of an open way out: the rocks or the tree say it */
{const _eo=exitOpenings;exitOpenings=function(){const o=_eo.apply(this,arguments),E=(M&&M.edges)||{},F=S&&S.flags||{};return o.some(x=>E[x.d]&&E[x.d].krd&&!F[E[x.d].req])?o.filter(x=>!(E[x.d]&&E[x.d].krd&&!F[E[x.d].req])):o}}
