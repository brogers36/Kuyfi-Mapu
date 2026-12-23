/* ============================================================
   Dec 23 (the side quests played as a player finds them, tools/side.js): these people had a task to give, but their purple arrow came on
   only after you had already spoken to them, so the start of the task was found by luck. The arrow now shows from the moment they have
   something to ask, until it is done; the Mapa lists them too (kyaTasks uses the same marks).
   ============================================================ */
const KSD={
 ky_wdau:F=>F.liwen&&!F.kq_dye_done, ky_kona:F=>F.liwen&&!F.kq_wood_done, ky_child2:F=>F.liwen&&!F.kq_hid_done,
 ky_lonko:F=>F.kimke&&!F.kq_lonko_ask&&!F.kq_lonko_done,
 ky_trader:F=>F.kq_arc2&&((!F.kq_peni_ask&&!F.kq_salt_done)||(F.kq_salt_done&&!F.kq_peni_thanks)),
 kq_pesc:F=>F.kp_task&&!F.kq_pesc_done, kq_gath:F=>F.kp_task&&!F.kq_dau_done,
 kq_papay2:F=>F.kq_arc2&&!F.kq_papay2_done, kq_wchild:F=>F.kq_arc2&&!F.kq_wchild_done, ky_weaver:F=>F.ky_kolo&&!F.ky_q_wool};
for(const k in KSD){const o=KQM[k],n=KSD[k];KQM[k]=F=>!!(n(F)||(o&&o(F)))}   // the machi's errands (kuymachi.js) keep their own marks
for(const k of ['ky_trader','kq_papay2','kq_wchild','ky_weaver'])KQS.add(k);
Object.assign(KYA_TXT,{kq_papay2:['Una papay quiere recordar las costumbres de su marido.','A papay wants to remember her husband\'s habits.'],kq_wchild:['Un niño quiere decir a qué suele jugar.','A child wants to say what he usually plays.'],ky_weaver:['La tejedora espera la lana que robó el zorro.','The weaver is waiting for the wool the fox stole.']});KYA_TXT.ky_trader=['El trafkintufe pregunta por su hermano.','The trader asks after his brother.'];
/* one of the two hidden brothers: no arrow, they are hiding. The firewood count no longer runs past three. */
{const _s=say;say=function(l,cb){if(Array.isArray(l)&&l[0]&&S&&S.flags&&S.flags.kq_wood>3&&/^Un atado de leña seca\. Llevas/.test(l[0].es||''))
  l=[L('','Mamüll','Un atado de leña seca. Ya llevas los tres que pidió el kona.','A bundle of dry firewood. You already have the three the kona asked for.')].concat(l.slice(1));return _s.call(this,l,cb)}}
