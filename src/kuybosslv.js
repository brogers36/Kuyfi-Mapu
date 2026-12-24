/* ============================================================
   Dec 20 (Brandon: "bosses should get progressively harder and level up with the player").
   1. The ladder. The eight cave bosses had been softened one by one (KY_TUNE, src/kuyfixes.js), which left the order uneven: the Ash hit
      softer than the Ifünche before it, the Burner softer than the Liar, the Spider harder than the Echo after it. Now each one has more
      newen and hits harder than the one before (what you actually meet, at the level the game expects you to be):
                    newen   blow                      newen   blow
        Ifünche      104     7.0        Lüpümfe        188    10.4
        Trufken      120     7.2        Fitruñ         211    11.9
        Mangiñ       152     8.3        Fütra llalliñ  238    13.2
        Koylatufe    168     9.4        Weda Awkiñ     264    14.4
      (before the season's own bonus, which is the same for all). Losing to one still softens it a little for the next try (kyLossK).
   2. Levels. Every boss of Kuyfi has the kimün the game expects you to reach it with (KY_BLV, from the master checkpoints). For each level
      you are above that, it has 6 % more newen and its blows are 4 % harder, up to 12 levels (x1.72 newen, x1.48 blows). So a boss met late,
      a secret boss left for the end, and the rematches in the weichawe grow with you. Never weaker than written; not in weichafe mode,
      which has its own scaling.
   ============================================================ */
ET.fitrun.hp=270;ET.fitrun.atk=14;ET.fllallin.hp=290;ET.fllallin.atk=15;ET.awkin.hp=330;ET.awkin.atk=16;
Object.assign(KY_TUNE,{ifunche:{hp:.8},trufken:{hp:.8,dmg:.8},mangin:{hp:.8,dmg:.75},koylatufe:{hp:.8,dmg:.78},lupumfe:{hp:.75,dmg:.8},fitrun:{hp:.78,dmg:.85},fllallin:{hp:.82,dmg:.88},awkin:{hp:.8,dmg:.9}});
const KY_BLV={fiura:7,ftrewa:7,ngurufe:8,ifunche:9,ftrangli:10,trufken:11,ftromu:11,mangin:14,fkuchifilu:14,koylatufe:16,fkuruf:16,fkoypu:16,fpinda:17,lupumfe:18,fdewu:18,fllufken:19,
  fitrun:20,fmanke:20,faliwen:21,fnguru:21,fllallin:22,fpudu:22,fkilkil:23,awkin:24,ed_noon:24,ed_counter:24,ed_aeon:24,ed_late:24,ktrapial:25,nf_walk:25,nf_fly:25,nf_veil:25,
  ed_heart0:26,ng_ad1:26,ng_ad2:26,ng_ad3:26,ng_wound:26,tw_coil:26,tw_hand_grab:26,tw_hand_crush:26,tw_vent:27,tw_sphere:27,tw_crown:28,ngoyisl:28};
function kyBossUp(t){if(!S||S.hm||KY_BLV[t]==null||!(S.flags&&S.flags.ky_open))return 0;return Math.max(0,Math.min(12,(S.lvl||1)-KY_BLV[t]))}
{const _mk=mkEnemy;mkEnemy=function(t){const e=_mk.apply(this,arguments),d=kyBossUp(t);
  if(d){e.hp=e.max=Math.max(1,Math.round(e.max*(1+.06*d)));e.am=+((e.am||1)*(1+.04*d)).toFixed(3);e.kyUp=d}return e}}
/* ============================================================
   Dec 22 (Brandon: do steps 1 to 4 · 2: rebalance the bosses). The fights were played out in the real battle code, with no cheats, by a player
   who answers right 85 times in 100 (and by one who gets 60): tools/bal.js. Measured with the ladder above, nobody was ever below two thirds
   of their newen, the Spider left you at 90 % and the Echo was over in six rounds: on paper the bosses rose, in play they did not, because what
   you learn (roots, Liwen, Nawel, the songs) grows faster. KY_LAD is a second factor, [newen, blow], set from what was measured, so that each
   cave boss leaves you a little lower than the one before. The late secret bosses, the eddy's and the first fog's forms were as easy, and go
   up too; the two first secret ones, which were lost most of the time, hit a little less.
   With the Kimeltuchefe in the party (kq_book_done) every boss has 20 % more newen and hits 10 % harder: she takes a turn of her own, and the
   fight should not be shorter for having found her book, only fuller. Losing still softens a story boss (kyLossK).
   ============================================================ */
const KY_LAD={ifunche:[1.05,1.3],trufken:[1.1,1.2],mangin:[1.25,1.1],koylatufe:[1.1,1.35],lupumfe:[1.65,1],fitrun:[1.25,1.35],fllallin:[1.75,1.4],awkin:[1.85,1.4],
  ftrangli:[.9,.85],ftromu:[.8,.9],fkuruf:[.9,.9],fpinda:[1.3,1.6],fdewu:[1.3,1.15],fllufken:[1.25,1.2],faliwen:[1.8,1.6],fnguru:[1.85,1.8],fpudu:[1.75,1.8],ktrapial:[1.9,1.7],
  ngurufe:[.85,1],ed_noon:[2.2,2.2],ed_counter:[2.1,2],ed_heart0:[1.3,1.7],ed_heart1:[1.3,1.7],ed_heart2:[1.3,1.7],nf_walk:[1.3,1.7],nf_fly:[1.3,1.7],nf_veil:[1.3,1.7],
  /* Dec 23, measured where they are met, with the kuku: the villain's three borrowed forms and the wounded one in the metro left you at 85 % or more */
  ng_ad1:[1.4,1.7],ng_ad2:[1.3,1.6],ng_ad3:[1.2,1.6],ng_wound:[1,1.5]};
{const _mk=mkEnemy;mkEnemy=function(t){const e=_mk.apply(this,arguments);if(!S||S.hm||!(S.flags&&S.flags.ky_open)||!(KY_LAD[t]||KY_BLV[t]!=null))return e;
  const L=KY_LAD[t]||[1,1],k=S.flags.kq_book_done?[1.2,1.1]:[1,1];
  e.hp=e.max=Math.max(1,Math.round(e.max*L[0]*k[0]));e.am=+((e.am||1)*L[1]*k[1]).toFixed(3);return e}}
