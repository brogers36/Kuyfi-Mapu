# Playtest report of Dec 18, 2026: what was fixed

Report: `Kuyfi_Mapu_playtest_report.docx` (build 94c2b31). Fixes are in `src/kuyfixes.js` unless another file is named.

## Blockers
| # | Problem | Fix |
|---|---|---|
| 1 | kt2 stairs landed outside kt_den (19,6) | arrive at 8,9 like the other dens (`kuyarc2.js`) |
| 2 | Fütra kuchifilu crashed (no waking text) | waking text added; `say()` no longer crashes on a missing text (`ui.js`) |
| 3 | kv_menoko stairs walled in by water | a two-tile bridge from the stairs pocket to the east bank (`kuyrows.js`, `tools/kuyfi_maps.py`) |
| 4 | no way back to an earlier season | every kütral of the past offers the places already known (Pukem, Pewün, trafkintu, Walüng, Rimü, Wentemapu) |

## Major
| Problem | Fix |
|---|---|
| new game first saved on Kewün's map | saved right after the opening loads kp_rupu (`kuyworld.js`); an unknown map falls back to the last kütral, never to rupu (`boot.js`); saves when the app goes to the background |
| an error freezes a battle | a watchdog brings the battle menu back and shows a short notice |
| two cave pages unobtainable | page keys match the tiles (`kuystage.js`) |
| k_lafken shore sealed | Carmen's stone and the carved stone moved into the tree line; the echo sign moved off the corner path (`kuymore.js`, `kuywall.js`, `kuysecrets.js`) |
| k_lelfun konew unfaceable | moved to the pen's top wall (26,8) |
| post-game unreachable | `ky_done` is set with `ky_cleared` at the end; no gusts or roaming groups on the tower afterwards |
| quest NPCs appear only after leaving the map | they appear as soon as their flag is set |
| Trawün label "-yu ustedes dos" | "-yu tú y yo" |
| only the right endings had a cost tag | no cost tags on endings |
| wrong endings: lose the round in some menus, retry in others | lose the round everywhere (-chi, -a-, -pe too) |
| one word wins every fight | a boss or mini-boss takes about half from the same word said 3 times in a row (a third after 5), and says so; kewa- costs 2 (-yu) and 3 (-iñ) |
| all Trawün verbs from the first fight | kewa- and ülkantu- at first; ütrüftu- after Trufken; wirarü-, trawü- with Pewün; kintu-, awkantu- with Walüng; wüñotreka- with Rimü (✦ marks a new one) |
| stone quizzes: right answer always first | shuffled (all six stone/quiz lists in `scripts.js`) |
| "Kümey!" when the word reached no one | no praise when every target was missed (`battle.js`) |
| eddy after the first stone, at level 5 | only after all seven stones; also reachable from any kütral once open, so it can't be missed; a defeat inside wakes you by its own kütral; no Walüng weather inside |
| tower music glitch, songs overlapping | the scheduler keeps the beat across a stall and looks further ahead; a song switch ducks the old song's queued notes (`audio.js`) |
| Kimün offered "witraleley" | -le- stems take only -y: "witraley" (`kuyparty.js`) |

## Minor
- Present-day kurü toro has no stone crust until trafo- exists; ngoyman ñi püllü hits for 4, not 5.
- Antüray's -afu- examples no longer contain the answer (`kuyheart.js`).
- The mouth stone says both suns are finished after the trawün (`kuyeddy.js`).
- Santiago: the avenue metro gate needs the avenue fight (kn2), the market one the market fight (kn3) (`kuymetro.js`, `maplogic.js`).
- Quest log: the Ifünche cave is under the empty ruka; after Pukem it points to the papay in the lower lof; after Pewün I to Rayen; no more "se está construyendo" lines.
- The pass (k_wechun) can no longer be walked around: the slide wall runs the full height.
- README updated.

## Not done (needs a decision or Mapudungun from Brandon)
- The ~70 Mapudungun questions in the report (Part E and each area). None changed.
- "Weupin", "Kimün", "-a- · Femayu", "-chi · Femchi" labels kept: they are working features with Mapudungun names; say if they should go.
- -pa-/-me- in battle and kuku joint-attack unlocks (Dec 16) not built yet.
- Secret bosses' Weupin lines are all "Dungulaymi / Dungun": each needs its own line (Mapudungun).
- The Fox's line "Kintuyu: se esconde" has Spanish in it.
- Difficulty of the Pukem mini-bosses for a player who never uses -ke- or healing: left as is.

## Round 2 (Dec 18, from Kuyfi_Mapu_playtest_report_round2.docx)
Fixed:
- BLOCKER 1: the fifth carved stone (k_lelfun 14,2) is placed again after kuypewun.js swaps the rows, and on every map load.
- BLOCKER 2: arriving on kf_m1 with kn4 but no ky_raised replays the tower rise.
- MAJOR 3: victory() pays once per battle; the watchdog sends a hero at 0 newen to defeat().
- MAJOR 4, 5 and MINOR 9: fast travel lists only places walked into (new games; older saves keep the old list), never from Kuyfi kuyfi, and the landing spot becomes the wake-up spot.
- MAJOR 6: the repetition count is per root (endings are one word), a turn spent on anything else breaks it, and only that turn's blows feel it; the "?" help explains it.
- MAJOR 7: Liwen's hints name kintu- and ütrüftu- only once they are open (otherwise: nagtunge for flyers, no kintuyu before Fütra tromü).
- MAJOR 8, partly: the lake-shore corridor holds one trangliñ; Trufken 150 newen / 9 (was 170 / 10).
- Round-1 major 5: a new game starts saved on kp_rupu 26,6.
- Game-loop errors: a notice after a moment of failing frames, then the failing scene is let go.
- MINOR 10: Liwen no longer also stands in the Pukem lof once pewün has begun. MINOR 11: help gives kewa-'s costs. MINOR 12: k_lafken pickStyle restored. Climb defeat line: chico/chica.
Also (Brandon): five Wentemapu wekufü mirrored to face the party; Liwen's battle figure uses the heroine's 2x Gemini drawing, dyed.
Left for Brandon: eddy before -a- is taught (13), the thin post-game (14), the Mapudungun questions, menu depth (B7), boss lengths after the penalty change (replay).

## The audit (Dec 18, docs/Kuyfi_Mapu_auditoria.docx): fixed
- Arrows: after the time jump (before Liwen) → the song in k_mawida; the pull through time → the kuku in today's lof; after the end → none; inside the cave of forgetting → the ruined hall; inside the eddy → none.
- Spanish for heroines: sola, dormida, rápida (kySolo() and a gendered KY_WP for trangliñ, kilkil, pinda).
- Plot 1: the old pewen is on the main path: after Rimü I the guide leads to Ñanku, the piñoneo and the old pewen; Weda Awkiñ's crack needs Ayün's cord (mys5) as well as the echoes (flag kr_open2). MAESTRO checkpoints from Rimü II on include it.
- Plot 2: the old woman on the path is "from the coast" only if you met her there; otherwise an unknown woman with a red and black cord.
- Plot 3: at the first form Liwen says it is not Ngoymatulfe yet, only the old forgetting with no voice; one day a mother will lend it hers. The grey plain is "Tromü mapu" in Liwen's line (no longer "Kuyfi kuyfi").
- Plot 4: after the end the kuku is only in the crown (she asks if you want to go home); not in today's lof, between the towers or on the lower floors. The whirl in the ruined hall says it is her song that carries you to her winter.
- Ti Fütra Ngoyman → Ti Fütra Ngoymatulfe in the opening; the kuku's-name line reworded.

## Round 3b (Dec 18): Kimün/-kil- bots and balance
- FREEZE: the round-2 victory guard blocked the second victory() call that bosses with a breaking-apart animation need; the battle froze on the killing blow (confirmed on Mangiñ). Fixed: the guard ignores a call that leaves the animation running. All 16 boss fights end.
- KY_TUNE (story bosses only): Ifünche hp .8; Trufken hp .75 dmg .55; Mangiñ hp .8 dmg .7; Koylatufe hp .65 dmg .65; Lüpümfe hp .6 dmg .5; Fitruñ hp .75 dmg .85; Weda Awkiñ hp .75 dmg .9. Secret Fütra bosses unchanged.
- Trufken: one ayliñ at a time, every sixth round.
- Easing after defeat (story bosses): -10% newen, -7% blows per defeat, up to 3; cleared on victory; saved (S.kyLoss).
- Hint the first time a boss hides: kintuyu in Trawün (narrator text only).
- Liwen: own battle sheet (KYHB.h2.liwen, poses on strike/song/hurt) and walk sheet (KYOW.liwen); magenta defringed.
- tools/bot_battle.js: the battle bot (expert / smart / learner; LOSS=n to simulate defeats).

## Dec 18 (Brandon's notes after round 3b)
- Wewpin (was Weupin) in all menus and help.
- Santiago Ngoymatulfe (ng_ad1-3, ng_wound): Wewpin «Kim mapudungukelaymi.» → «Kim mapudunguken llemay.»
- Santiago plaza/streets battles: the painted backdrop is drawn 24 px higher (KY_BGDY.future) so fighters stand on the street; fliers stay in the air.
- The passage (dodge) has its own song, SONGS.kfDodge (E phrygian, 300 bpm).
- Fütra koypu unchanged in strength; weak to tripa-: pulled onto the bank it takes ×1.6 and cannot gnaw-heal for two rounds; a hint names tripa- after its first heal.
- Liwen (the pull) and the kuku (the passage, the spiral) tumble through time (kyTumbleWho): stand-in from their 2x battle poses until tumble_liwen / tumble_kuku come (docs/Kuyfi_Mapu_Liwen_kuku_tumble_Gemini.docx). The hero tumbles in the passage too.
- Gemini's tumble_liwen and tumble_kuku sheets wired (kuyfi_sprites.py; magenta defringed).
- The kuku's leaving in the end spiral (kyKukuLeave): holds the hero's wrist, lets go (gold burst), rises singing into the crown's gold with motes and notes trailing, melts into the light.
- Time overlays drawn on a 2x canvas; in the passage the hero and kuku are at their art's own size on a dark halo.
- Passage hits cost 20% of max life (red flash, -N, life bar); at 0 the kuku holds you up and the song restarts with full life; you arrive with what is left.
- ilu_kuku_reveal (Millaray, Lienkura): the trapelakucha drawn on the back was removed (cloned over from the hair/shawl beside it).

## Dec 18 · Map of time and the island creature (Brandon)
- Mapa (src/kuyatlas.js): Kewün's Wallmapu atlas replaced by a map of time: eras on a line (Kuyfi kuyfi, Pukem, Pewün, Walüng, Rimü, Wentemapu, Fewla, Ka antü); each era's land stitched from the game's maps by their exits and drawn from their tiles; fog on maps not walked; hero, gold task and purple side task marked, and a task in another era lights its stop.
- Ngoyman mapu (src/kuyisland.js, art from Brandon's sprite via tools/kuyfi_island.py): unlocked by all 14 secret bosses; the fisher in Lafken rüpü (today) or any kütral of the old time; a 60 s crossing in the wampo (stones, walls of water with a gap, whirlpools, logs; 1/6 life per hit; at none, back to shore); once crossed, "the way you know" skips it.
- The fight: party small in the wampo; stone crust (25%) broken by trafo- for five rounds, and the open wound takes x1.5; a wave every 5 rounds (4 when raging) stopped by küpakil-; drinks the sea (+3%) every 6th round unless antüpe; below half it rages (x1.25). Bots: a strategic bot won 1 of 3 (lost two with 24 and 47 HP left on it); an attack-only bot loses.
- Reward: KY_WX.rew «fütra rewrewngepe» (Fütrake rew): a hit to all at x1.15, knocked down, half the small ones stunned, fliers untouched; enemy blows x0.75 while it lasts; wave drawn in code (fx_rew art wired).
- The island is named Kuyfi Mongelechi Wapi (Brandon). Its own boss theme (kyIsl, D minor 172 bpm, two halves). Gemini's fx_rew (six frames, feathered so they join in a wall) and bg_isl wired; prompts for the wampo (crossing per hero, battle), the sea tile, the battle foreground, the hazards and the walls of water (docs/Kuyfi_Mapu_isla2_Gemini.docx), each wired to replace its drawing in code when it comes.
- Gemini's wampo sheets (five heroes and the battle canoe), sea tile, battle foreground strip (top faded into the sea), hazards and wall of water wired.
- Master copy: Kuyfi only (Kewün's checkpoints and maps left out of the menus); the island's two checkpoints after Final 5.
- Crossing graphics: the sea tile drawn in rippling bands, two layers at different speeds, glints; walls of water rippled, bent along their length, top and bottom faded into the sea, soft gap ends, a shadow and spray; whirlpools and splashes keyed to their foam and rotated/ringed; a wake and a roll for the wampo.

## Dec 18 (late): the living island, round 2
- **Island size.** The creature is now 224 px tall at 1x (was 170) and stands at the left, rising off the top of the screen, with its claws reaching toward the wampo; the heroes in the wampo are drawn a little smaller (1.05). (tools/kuyfi_island.py BS, src/render.js, src/kuyisland.js kyFit)
- **Crossing fairness.** A new wall of water now comes only if there is time to row from the last wall's gap to its gap (at least 80 frames between them where you ride, gap within 55% of the rowing distance); otherwise a whirlpool comes instead. A gap is never opened onto a whirlpool that reaches your row at the same moment. Checked on a full 60 s run: 12 walls, none impossible.
- **The call.** The first quiet moment on any map after the 14th secret boss (not at Lafken rüpü itself), the ground shakes, the island roars, and a whirl of time opens above you; stepping in takes you to today's Lafken rüpü beside the wampo, with the way back kept. "Ahora no" closes it; the fisher and the past kütral still work. (F.ky_isl_called)
- Fixed: the return point of a trip through the kütral was saved wrong (tile ÷16), and the temporal map's "you are here" marker had the same error.
- The giant-wave frames no longer show pink at the crests (magenta key bleeding through the resize).

## Dec 18 (later): the living island, round 3
- Heroes in the wampo smaller again (hero 0.6, Liwen 0.3 of her frame, side by side at the same size); the island is now about fourteen times their height.
- After the crossing the screen stays at sea (its own canvas over the map, under the dialogue) until the first blow; the "Remar por el camino que ya conoces" route and the master checkpoint use the same sea scene.
- Liwen's dialogue portrait: she had no WHOLOOK entry, so her lines showed the last villager's face (a chachay). Now her own face, from her 2x walk art.
- The island's health bar, name and tags sit on the right under the party panel (the bar under its feet was hidden by the swell).
- The island calls «Fütrake rew» itself every 7th round: a first wave (hit ×1.25, Liwen −20%), then the waves pound the wampo each round it lasts (−5% life, Liwen −10%). Calling any weather of your own takes the sea back. Its waves do not get the player's ×0.75 damage shield.
- Battle theme rewritten in the game's metal style (like the Santiago bosses): two distorted, detuned chugging saw guitars on root and fifth, distorted square lead on the same melody, triangle bass, double-kick drums with a crash each bar.
- Master copy only: mürke and mate are topped up to 99 four times a second.
- Not re-balanced with the bot: the master's unlimited mürke and mate would make a bot run meaningless; the new waves make the fight harder.

## Dec 18 (night): shanty, defeats, game over
- **Island battle music** rebuilt as sea-shanty metal on the game's kultrun cadence (each beat six quick steps, the kultrun long-short on 1 and 5, which is also the shanty's 6/8 jig): D Dorian, an original verse and a stomping chorus; distorted lead doubled by the trutruka in the chorus, two galloping distorted guitars, a squeezebox drone, kaskawilla, stomp and clap, crash every two bars, pifilka at the end of each half.
- **Island defeat animation** (src/kuyisland.js, through src/defeat.js): it roars once, then sinks leaning into the sea, cut at the waterline; stones fall off its back with splashes, foam boils along the waterline, spray climbs, rings spread where it went down (about 5.7 s; A/B skips).
- **Party defeat animation**: before the defeat screen the hero and Liwen collapse forward (Liwen a beat later); at sea the giant wave comes over and the wampo capsizes and sinks.
- **Defeat screen** brought over from Kewün Newen (src/kuygameover.js, CSS in head.html): «Newe ta newentuwelaymi...», the missed answers, «Ka rupa weichayan» (fight again at full strength) and «Inaltu kütral mew wiñotuan» (back to the fire). As in Kewün, only weichafe mode loses ngülliw (before, every defeat in Kuyfi cost a quarter). Back to the fire: Liwen carries you in Pukem, your kuku elsewhere; at sea the swell throws you on the Lafken rüpü shore (or back to your own time if you came through the whirl). The kuku's song and the loss counter still wrap it.

## Dec 18 (night, later): the defeats, drawn
- Brandon's Gemini sheets are in (art/kuyfi/def_ngoyisl.png, ko_<millaray|llanka|ayelen|kallfurungi|lienkura|liwen>.png, ko_wampo.png), cut by tools/kuyfi_ko.py into src/kuyko_data.js (keyed, a figure's pieces kept with its own cell, at 2x).
- The island's defeat now plays its four painted frames (struck, sinking, going under, asleep), each melting into the next, over the coded foam, falling stones and rings; the asleep island fades into the sea.
- On land each hero and Liwen play their four frames (hit, one knee, falling, fallen), Liwen a beat later and just to the left so they don't land on each other. At sea the two take the first blows in the wampo, then the painted canoe capsizes and sinks (ko_wampo).
- Any look without frames keeps the coded fall.
- In the wampo (battle): the hero and Liwen stand down inside the canoe (feet below the gunwale, the hull over them), and canoe and both of them share one motion (kyBoatXf: the swell's rise and fall plus a slow roll about the hull's middle).
- «Fütrake rew» after the island (Brandon: "I didn't get the rew power in my inventory"): it was already in the battle weather menu (Newen · -pe · Mawün) but nowhere outside battle. Now the weather words are listed under Dungun (words learned), fütra rewrewngepe among them once won, and Chemkün shows «Fütrake rew · fütra rewrewngepe» as a word of power with where to use it.
- -kil- reminder (Brandon: "people can forget they have kil activated"): while it is on, the battle menu's header starts with «⚠ -kil- ACTIVADO: tus órdenes dirán «¡no...!»», Dungun's line says it too, the root list's question says it, and the party panel shows an orange «-kil- ACTIVADO» tag.
- «-pe · Mawün» renamed «-pe · Mütrümün» (Brandon: "people will think it's only for mawün"), glossed «llamados» in the menu. The first party fight's training now ends saying it is coming and what it is (the calls: -pe asks that something happen, the weather called strikes all); the -pe lesson in Pewün and «?» say the same, and that it is not only rain.
- Crossing wake (Brandon: "make the V shaped wake look more realistic"): the coded wake is now a Kelvin wake built from where the canoe has been (two broken foam arms at ~19.5° with a trough on the outer side, transverse crests, a churn behind the stern, a bow wave), so it bends when you steer; the canoe sits higher so the wake has room, and the hint bar is thinner. A painted wake is prompted (docs/Kuyfi_Mapu_estela_Gemini.docx); art/kuyfi/wake.png, when it comes, replaces the coded wake (tools/kuyfi_island.py, kyWake).
- The painted wake is in (art/kuyfi/wake.png): cut from where its churn starts, magenta and violet edges pulled to teal, 80% opaque and fading over its lower half, 56 px wide, hung from the stern and turned toward the canoe's path.
- The painted wake now follows the water, not the canoe (Brandon: "it needs to bend and follow correct physics"): it is laid in thin rows, each placed where the stern was when that water was churned and carried down at the sea's speed since, rows stretched to meet so it never tears, and older water's path smoothed over more neighbours, so steering leaves a curving, snaking trail.
- «Kutrantunge! ¡Enférmate!» opening boss fights (Brandon: Liwen and the kuku kept saying it): the lesson is taught once; it no longer plays if the word is already known, and in the master every checkpoint after Pukem's lof starts knowing kutrantu-.
- The last card's waking («Abres los ojos. Nieve.») is now a subtitle in Mapudungun, «Neperkeymi. Pire...», with its gloss under it.

## Dec 18 (night): every party member has a turn (src/kuyturns.js)
Brandon: "all party members should have turns which the player can control. Each party member should have a different arsenal that somewhat can overlap." This reverses the Dec 13 one-word-a-round. His choices: a round goes hero → Liwen (or the kuku) → Nawel → wekufü, and a joint Trawün word uses everyone's turn in it; the drafted lanes; one shared newen; the big wekufü get used to a root counting every member's uses.
- Hero: Dungun (every root, -kil-), Trawün, Newen (Wiño, Kürüf, Lawentun), Wewpin, Chemkün, Lef.
- Liwen: Ütrüftun, Dungun (amutu-, kutrantu-), Ülkantun, -pe · Mütrümün, Kimün, Wewpin, Chemkün.
- Nawel: Pengenge, Dungun (trana-, trafo-), -a- · Femayu, Wewpin, Chemkün.
- Kuku: Ülkantun (heals you; you keep covering her), Chemkün.
- A member's powers go back to the hero when that member is not in the fight (alone you keep -pe and Kimün; without Nawel, -a-).
- -nge (Liwen does it), -yu and -iñ use the partners' turns; a frozen Liwen loses her turn with a line saying so.
- Repetition: each use of a root counts (two members saying amutu- in one round is two); a round without it, or another root, resets.
- The first time a partner's turn comes, one narration line explains the turns. The first-fight tutorial (kytut) keeps its own guided flow. «?» explains the lanes.
- Not re-run: the battle bots (bot3.js) still play the old one-word rounds; balance has not been re-checked for two or three actions a round.

## Dec 18: more Mapudungun teaching (src/kuyteach.js)
- Glosses fade: a Mapudungun line seen three times shows no translation after that; «?» still shows it (counted in S.peek). New setting «Glosas que se desvanecen» (on by default). ui.js, pause.js.
- kyBuild: assemble a word from its parts or a sentence from its words, with ↶ to take a piece back.
- kyComp: a longer line with no gloss, a question on what it meant, then the line again with its gloss.
- Three season teachers (Papay in Ketrawe, Kona in Kachilla mapu, Ñuke in the Rimü lof), each: comprehension question, a short lesson (possession tañi/tami/ñi + pu + mew; -fi-; -lu), two builders, a spiral question on earlier grammar (-mu, -pe, -ke-), then a lawen and 30 ngülliw. They appear only during their season and show in the Küdaw log.
- All new Mapudungun is listed in docs/review.md as drafts.

## Dec 18: Spanish conversations to turn into Mapudungun (Coding hub job «kuyfi-convos»)
- 76 lines in 44 conversations, across every area (Pukem I and II, Pewün and the trafkintu, Walüng, Rimü and Pewen mawida, the stolen day, the sea, the secrets, the finale), that are still spoken in Spanish/English. They are listed in docs/convo_items_kuyfi.json. Brandon writes the Mapudungun in the hub; a task turns each into a Mapudungun line with the old text as its gloss.

## Dec 18: the afeluwuchi choñchoñ (src/kuykch.js), ported from Kewün Newen
- Same art (Brandon's face) and the same Mapudungun lines as in Kewün (already approved there); nothing new to review.
- Comes on outdoor maps when the last finished Wiñochillkatun is more than 3 days old and there is something to review (3 missed questions, or 10 things learned in Kuyfi). It follows you; if it reaches you, review. A wrong answer: it weeps, gives a hint, and the same question comes again. Finish and it says goodbye and fades. Settings: «Afeluwuchi choñchoñ: sí/no».
- Wiñochillkatun now reviews Kuyfi itself: missed questions first, then the stones you have opened, the season teachers you have finished, and short Mapudungun lines you have heard at least twice («¿Qué quiere decir?»), plus one word to build. Kewün's question pool is only used if Kuyfi's is still thin.
- Misses now also come from Kuyfi's three-option questions (kyAsk3) and the season teachers.
- Master menu: «Llamar al afeluwuchi choñchoñ (prueba)».

## Dec 19: Wentelao's cassette was hidden
- The bundle on the sea road (kp_rupu) was under the tree canopy, at the corner where the fullscreen button also covers it. Moved two tiles left (26,11) and, once Wentelao has asked, a small cassette twinkles above the trees until you pick it up (kySparkles in src/kuymore.js; KY_SPARK can list other hidden quest items).

## Dec 19: Liwen's battle size; the lost sheep spread out
- Liwen in battle is drawn at 85% (feet on the same line): her sheet is as tall as the heroes' but her head and shoulders read larger (src/kuyfi.js kyDrawPartner).
- Kamañ's three lost sheep (Pukem I) are no longer all in Pire mawida: one stays in the snowy forest (3,1), one is in the frozen wetland k_menoko (22,2), one up the hill k_winkul (26,12). Kamañ's narration and the quest log say where they scattered.

## Dec 19: Pire lafken (the frozen lake) was a trap
- With the old rocks you could slide in, but after the first slide no stop on the ice led back to the gap in the shore: no way to the chests and no way out. New rocks (tools/kuyfi_lake_gen.py searched layouts; tools/kuyfi_lake_check.py checks): every stop can reach the way out (also once the chests are opened), the chest by the gap takes 5 slides, the far one 6. Played through in the browser with the game's own sliding: both chests, then out.
- The enemies sat in the shore strip under the trees, and the snow dog behind the fire at the west end (reachable only the long way round, under the top panel). Now: the trangliñ at 30,9 and the pirepiru band at 30,4 on the open east path; the snow dog on the open shore at 9,11. All three engage when you walk up.

## Dec 19: opening without (or with a weak) connection
- The service worker fetched the whole 47 MB page from the network first on every launch and used the saved copy only once the network gave up: with a weak connection, a long wait or nothing. Now (www/sw.js, kuyfi-v7) the saved copy opens at once. When version.txt shows a newer build, the page asks the service worker to download it whole in the background; only when it is saved does the game switch (at the title at once, mid-game with the banner). A cut download leaves the saved copy as it was.
- The intro film is not saved on the phone: offline it is skipped, and on a weak connection a film that has not started in 7 s is skipped instead of retried.
- Tested with a local server: first load; launch with a 30 s server delay (opens in ~1.5 s); launch with the server off; update picked up and switched in 2 s; connection cut during an update download (old build still opens offline).
- Installed copies get this after one more launch with a connection (the old service worker is replaced in the background).

## Dec 19: the party hidden behind the battle menu
- On phone screens the battle menu (max 50% of the stage, each option's note on two lines) covered Liwen and the hero. In battle the menu is now capped at 38% and each note sits on one line, cut with … («?» still explains every entry); the grid columns no longer overflow. On the island the wampo and the two in it ride 26 px higher (kyBoatXf) so they stay above the menu. Checked at 844×390 and 390×844 in the Pukem, Walüng and island fights.

## Dec 19 (2): still slow on a weak connection; classic graphics option out
- Found with a local server limited to 150 KB/s and a phone profile that had the old service worker: the old worker streams the 47 MB page from the network, and a new worker cannot take over while that stream is running, so on a weak connection every launch was slow and the fix never arrived. Now: (1) the page registers and checks the service worker as soon as its first bytes arrive, not at 'load'; (2) a new worker installs without downloading the game again (it serves the copy the old worker saved and copies it over in the background); (3) if a new worker is waiting while the page is still arriving, the page stops its own download and reloads once from the saved copy. Measured: the first launch on the slow line with the old worker installed opened in 2.7 s, the next ones in 1.5 s, offline 1.5 s; updates and a cut update download behave as before.
- No background download of a new build when the phone reports a 2g connection or data saver; it checks again on the next launch.
- The «Gráficos: nuevos / clásicos» button is out of the title screen and everyone plays with the new graphics (a stored «classic» choice is ignored). The option is kept on the GitHub branch `classic-graphics-option`; to bring it back, restore the line noted in src/gemini.js and the bGfx button in src/head.html.

## Dec 19 (3): Pire lafken, the near chest had a rock right in front of it
- It could only be opened from its left side, which read as unreachable. New rocks (same search, now also requiring each chest's front tile, the one below it, to be a reachable stop and free of rock): both chests are opened from the front, 5 slides from the shore each; no stop on the ice is a trap, with the chests closed or opened. Played through in the browser: near chest, far chest, out.

## Dec 19 (4): glitches (dark screen, invisible sprites, slow music)
- Most of the game is drawn once into kept canvases and reused (sprites, battle backgrounds, map layers, darkness and vignette masks). Phones drop those when they need the memory (the app in the background, the screen locked); a dropped canvas stays blank. Reproduced by blanking the kept canvases in a battle: dark background, no sprites, exactly as reported. New src/kuyresume.js: when the game comes back after being hidden, or the browser reports a canvas restored, every kept picture is redrawn and the map layers rebuilt; after a longer absence (20 s) or if the sound system is not running cleanly, the sound engine is rebuilt and the song and background sounds restart (a phone's audio can come back at another rate after a call or a headphone switch: slow, low music).
- Less graphics memory and work per frame: at most 2 device pixels per screen pixel (was 3), and the in-between scaling canvas rounded down instead of up (was up to 2800x1600 on a phone, repainted every frame). Measured with a 3x-density phone screen and 4x CPU slowdown in headless Chrome: a battle frame 73 ms → 31 ms, a map frame 96 ms → 62 ms. The pixels stay crisp; the last stretch to the screen is small.
- Checked: core, loading, the island win, all 69 checkpoints, the battle layout on phone sizes.

## Dec 19 (5): which version is on the phone
- Brandon still saw a rock in front of the middle chest: the build here has the chest's front clear (rock above it), so his phone was most likely still on an older copy. Two causes fixed: a phone that reports a slow (2g) connection no longer skips the background download of a new build (only data saver does, unless asked); and Settings now shows «Versión dd/mm hh:mm» (the build time), and choosing it looks for a newer version at once (downloaded while playing, then the banner to switch).

## Dec 19 (6): the empty ruka in Pukem lof could not be entered
- Its doorstep (27,12) was walled in by a boulder at 26,12, and the only way into that corner past the trafkintufe was the tile he stood on (29,9). Boulder removed, trafkintufe at 28,9, the two sheep kept to 22..24 of their row so 25,12 stays free. Walked in the browser: 25,9 → down to 25,12 → right to 27,12 → up into the ruka (k_ruka2). The ruka in the corner (31,10) is reachable again too.

## Dec 19 (7): Wentemapu, wekufü facing away and the sheep behind the dog
- Facing: in battle the wekufü are drawn from the twice-size art (GEMI2), which the Dec 18 mirroring (KY_MIRROR, kuyfixes.js) never touched; and three of the five on that list (ed_circle, ed_stop, ed_morning) already faced the party, so the mirror had turned them away wherever the small art was used. Now KY_MIRROR = ed_counter, ed_late, ed_aeon, applied to both sizes (kuybattle2x.js en2x). Checked all eleven Wentemapu wekufü in battle: each faces the heroes. Mirrored canvases are redrawn from the original on every refresh.
- The sheep: the dog sleeps at its hour, the sheep run off at theirs; with two different hours, reaching the sheep at their hour meant crossing the dog's gap when it was awake again. The shepherd boy now keeps a kütral inside the pasture (ed_kelf 22,6): cross while the dog sleeps, rest there until the sheep's hour. When the sheep get an hour that is not the dog's, the game says so and points to that kütral. Tested: dog morning, sheep noon; crossed in the morning, rested at the new kütral, at noon the sheep were gone and the chest reachable.

## Dec 19 (8): sent to Wentemapu from a kütral by accident
- After resting, every kütral opens its travel list, and «Ñamlu antü» (Wentemapu) was put first in it, where a quick tap lands; and after every time travel a pop-up offered the eddy with «Amuan» first. Now: in the kütral's list «Mülekayan faw» (stay) comes first and Wentemapu after the places of the land; the pop-up only comes the first time, with «stay» first (and says the eddy stays in the kütral's list). Tested by mashing A after resting at a Pukem kütral: you stay put.

## Dec 19 (9)
- inagkülelu (ed_late) taken out of KY_MIRROR: its art already faces the party; mirrored it looked away. Checked in battle at phone size.
- Minibosses that could be walked around: the thief fox (kd2) and the three ayliñ (kt2) now stand in front of the stone door to the stairs (17,5); the three in kd3 stand above the stairs (20,6), with rock added at 19,7. Re-checked with a path search: from the entrance the stairs can no longer be reached without the fight.
- Doors: a path search over every gate, stone door and locked door in Kuyfi found each one closing off something (stairs, chests) and each with a way to open it; waiting on Brandon for the ones he saw.
- Bosses (kuybossq.js): when a boss falls it flickers and a review question comes (missed items first, then Kuyfi's taught items, as in the Wiñochillkatun). Right: it falls. Wrong: it gets back 30% of its strength and the fight goes on; asked again each time it falls.
- Victory line: wewfimi / wewfimu (/ wewfimün) pu wekufü, by party size.
- Liwen: fütra ül allkütungeay.

## Dec 19 (10)
- Liwen walks behind the hero on every map once she has joined (src/kuyfollow.js): one step behind, same pace, takes no room, A while facing her talks to her; the Liwen who stood in the lof is the same one now walking with you.
- ☰ menu button moved from the bottom-left corner to the left side under the HUD (17% from the top).
- Hortative -ayu / -aiñ throughout (see docs/review.md).
- Ifünche cave floor 3: the konew that stood in the open now closes the stairs (20,6); the three wekufü stand in front of it (20,5); the braziers' stone door moved to 19,5 so it opens the way to them. Den stairs land at 20,6.
- Battle backdrops: every Kuyfi battle area has a painting; the ones still using Kewün's older paintings are listed in the art-prompt doc.

## Dec 19 (11): the Trawko as an ordinary encounter
- Brandon asked whether the trawko encounter was intentional. It was not: Kewün's Trawko (a secret boss there: 200 hp, three seals) stood in four ordinary groups in Kuyfi (Kurü mawida ×2, Mawün mawida, Rayen lelfün, Mañke ñi kura), because the season swap only replaced the first of each group and Kurü mawida had none. Now replaced everywhere (kolokolo, kachu, chakay). No Kewün boss is left in any ordinary group (checked over every Kuyfi map).

## Dec 19 (12): Brandon's 12 backdrops are in
- art/kuyfi/bg_k_*.png (his Gemini set), wired by place in src/kuybgk.js. Nine are raised 5-15% in tools/kuyfi_bgs.py (K_RAISE) so the fighters' feet are on sand, shore, bank, stubble or cave floor, not on surf, ice, river, standing wheat or the cave wall. Checked in a battle on one map per backdrop.

## Dec 19 (13)
- Liwen does not follow where she says she stays (maps marked solo: Pire lafken, Kurü mawida). On ice she now slides one tile behind you (her place is read from the hero's position each frame, not from the walk command).
- Arrows (src/kuymarks.js): the list of who gets a quest arrow stopped at the trafkintu and had two wrong names; Walüng, Rimü, the time before, Wentemapu, the season teachers and the missing Pukem/Pewün people added.
- Lof rukas (src/kuylofs.js): Weichawe (after the Ifünche; Kuyfi's eight great wekufü and fourteen secret ones), Trawün and Nemülwe in Pukem lof, Wente lof, Ketrawe, Kachilla mapu, Rimü lof and today's lof. New rukas drawn where there was no door-less one; one child's path in Pukem lof moved.
- Secret wekufü: a dark mist with red motes over the place, from when it can wake until it is beaten (src/kuyfeel.js).
- Pickups: a burst of light and a "+ name" banner on every pickup. The canelo is now a tree on the bank at 3,8 of Pukem menoko (was a chest tile under the tree line), and glints while the errand is open.
- Music (src/kuymusic.js): kyBattle, kyBattle2, kyBoss; Kewün's battle songs no longer play in Kuyfi's past, present lof, Wentemapu.
- dewü, kolokolo: need new Gemini sheets (docs/Kuyfi_dewu_kolokolo_prompts.docx).

## Dec 19 (14)
- dewü and kolokolo: Brandon's new sheets in (art/kuyfi/dewu.png, kolokolo.png, mirrored to the sheet convention), battle 1x and 2x, and on the map (they no longer use Kewün's old walk sheets).
- Ketrawe (src/kuyketrawe.js): nine more people and animals; side quest «Küla fün»; puzzle «Antü ñi rüpü» (three stones, a piwke).
- Ketrawe's sky (src/kuyfeel.js): until Mangiñ falls it cycles rain, thunder and lightning, wind; not in Füta leufü; normal spring sky afterwards.
- Menoko: the stepping path across the water was corner to corner; five tiles added, it now reaches the koypu's lodge.
- Caves (src/kuydungeons.js): eight palettes and cave songs; a miniboss on each of the fourteen floors that had none, in front of the door to the way down.
- Scene pictures (Langümkewünfe and others) go away once the conversation ends on the map.
- pirekey; dunguken / ülkantuken.
- Still open: bigger, differently shaped cave floors with more puzzles; sheep/ox/horse/dog art (docs/Kuyfi_animals_prompts.docx).

## Dec 19 (15): the lof's animals
- Brandon's four Gemini sheets (art/kuyfi/an_ofisa, an_waka, an_kawellu, an_dog) cut by tools/kuyfi_animals.py into src/kuyanimdata.js; src/kuyanim.js draws them at 2x: walk in four directions, look round, graze; the dog sits and wags. The ox is now the brown working ox everywhere a 'waka' stood.

## Dec 20: the caves, redrawn (Brandon: "restructure them so they all look unique… bigger… more puzzles"; "in the order the player visits them")
- All 17 floors have their own plan now (30-32 wide, 15-20 tall; they were all the same 22 x 11 room): tools/kuyfi_cave_floors.py holds the plans,
  tools/kuyfi_caves.py plays each one before it is written (no traps, every door closes something, the miniboss cannot be walked around,
  every chest opens, keys and jars cannot be wasted into a dead end) and writes src/kuycavedata.js; src/kuycaves.js builds the maps.
- Each cave has its own thing, its own rock and its own floor: Ifünche ice; Trufken ash over embers (step on every tile of a patch once);
  Mangiñ a lever that drains and floods; Koylatufe arches with a word and a meaning, one of each set lying; Lüpümfe flames and jars of water;
  Fitruñ smoke and vents; Llalliñ threads; Awkiñ echo stones (touch the meanings in the opposite order).
- What each floor taught is still there (same braziers, talking stones, konew, signs, chests), in new places. The eight dens have their own shapes.
- Wandering wekufü keep off the puzzle tiles. Saves from before start each cave's doors closed again (flag kc_v1); a save standing where
  there is rock now comes in at the floor's entrance.
- No new Mapudungun sentences: the arches and echo stones use words from the lofs' nemülwe lists (NEMW) with their glosses.
- Tests: work/cvmech.js, cvmech2.js (each mechanic in the real game), cvverify.js (every floor against its plan: entrances, landings, chests, konew, stones).

## Dec 20 (2): bosses, and the caves' art prompts
- src/kuybosslv.js: the eight cave bosses now climb in order (newen and blows, see the table in the file); every Kuyfi boss grows with the
  player's kimün above the level the game expects for it (+6 % newen, +4 % blows per level, up to 12 levels). Not in weichafe mode.
- Every cave floor now has its cave's own rocks and floor detail (some had none).
- docs/Kuyfi_Mapu_cuevas_Gemini.docx (tools/build_caves.js, refs in docs/refs_caves/): 10 sheets of cave objects, 9 sheets of floor and wall tiles.

## Dec 20 (3): the caves in Gemini's drawings (Brandon said yes to the preview)
- art/kuyfi/cave_*.png, cavetile_*.png (19 sheets) -> tools/kuyfi_caveart.py -> src/kuycaveart.js; src/kuycavepaint.js lays the floors and walls
  (mirrored, so no seam) and draws the things. The game's own drawings stand in until a picture loads.

## Dec 20 (4): fog, smoke, haze and the darkness in Gemini's drawings (Brandon said yes; the fog is blue-grey over snow, where white did not show)
- art/kuyfi/fog_layer, fog_wisps, smoke_layer, smoke_puffs, haze_layer, dark_edge -> tools/kuyfi_fog.py -> src/kuyfogart.js; src/kuyfog.js draws them
  (tromü weather, Fitruñ's smoke, haze in caves and rukas, the pool of light around the hero, smoke from chimneys and open vents). Kuyfi only (ky_open).
  The pictures in Brandon's document were not in the order of their headings: matched by what they show.

## Dec 20 (5): Brandon's playtest (src/kuydec20.js unless said)
- «ko yeñmarkeenew» for "the water took my seeds" (Ketrawe grandmother, src/kuyketrawe.js; Rayen in Pewün, src/kuypewun.js), replacing yey / yeniey.
- The lofs are safe: no wekufü in k_lof, k_wlof, kv_kellu, kw_kellu, kr_lof, kp_lof, kz_lof, kf_traf (Kilkil's secret-boss mist in Rimü lof stays).
- Wente lof has its own weather (WXT.wlof: mostly rain) and heavier, darker rain that shows on the snow.
- The third fog stone (Kurü mawida) moved from 12,3, under the pines' crowns, to 20,3 in the open.
- Kewün's painted doors (K L E G) and chests (src/kuydgart.js, copied from Kewün's src/dgart.js): each cave uses the nearest Kewün make
  (ifun lafken, truf pewen, mang wil, koyl puel, lupu pewen, fitr ngoy, llal nagche, awki ngoy); other dungeons by region; outside, the plain chest.
  Opened chests stay, open and solid (tile 'ç'), except the two that were a way on once opened (Winkul 11,2; Kuyum 23,5).
- The koypu's lodge (kv_menoko stairs) needs ky_mangin.

## Dec 20 (6): the eddy
- The eddy was already complete (all five districts, both minibosses, the gathering, Ñamlu antü, -afu-, the trawün and its rewards; Dec 17).
  Two things were missing or broken:
  - BLOCKER: Ñamlu antü could not be beaten. The Dec 17 watchdog in src/kuyfixes.js answered only the first victory() of a fight, and
    the heart's second form falls by a second victory(). The guard now lets a fall through when the fight goes on (an enemy still
    standing). The same applies to Langümkewünfe's re-forming fog at the oath. Tested: the heart's three forms, the -afu- question,
    the win and the return to the map.
  - The design promised the eddy's fights in the weichawe after it is done: Rangiantü wekufü, Rakikurafe and Ñamlu antü (all three
    forms and the -afu- question) are now a third group, «Wentemapu», once each is beaten (src/kuylofs.js; group label in src/arena.js).

## Dec 20 (7): full automated run
- Every Kuyfi checkpoint (69) loads cleanly: hero on a walkable tile, no errors, guide targets real maps, no placeholder quest text.
- Every Kuyfi fight (55: bosses, minibosses, secret wekufü) was fought to the end by a test player; all can be won and return to the map with their flag set. ed_counter appears only once the -we- district is done (by design).
- Door, landing and lof round-trip audits: clean.
- Fix: a battle command picked after the battle had already ended no longer throws an error (kuymenu.js, kuycore.js, battle.js).

## Dec 20 (8): plot continuity (Brandon: "fix 1-3")
- Liwen and her chuchu: Liwen now says her chuchu left the lof when she was very small and she does not remember her face (menoko cord; the trarilonko). At Nawel's mother's, Liwen goes quiet looking at Nawel's cord. At the old pewen, after «Chuchu?», a player who never heard it is told once that Liwen's chuchu left one morning without a word. Narration only; no new Mapudungun.
- Nawel is the cheche: the epilogue now has the cheche by the kütral telling his epew of the young man with straw in his hair, the girl with the red and black cord, and someone from very far away; he laughs, and you know the laugh. Narration only.
- The eddy's lof is now Ellkachi Mapu (was Wentemapu) everywhere: map names, warp stone, atlas, arena group, master checkpoint.
- Carmen's "next game" line stays (Brandon: a deliberate 4th-wall breaker).

## Dec 20 (9): battle staging, the whirl stone, the journey
- The hero steps forward when a Dungun order lands (or misses), as in Kewün; before, only Newen strikes and joint attacks did.
- The party stands further in from the right edge: 26 px on the narrowest screen, more on wide ones (src/kuybpos.js). Damage numbers and sparks from the party follow; the wekufü keep clear of the new line. The island boat, the crown, the kuku's fight keep their own staging.
- The whirl stone: «Fey ta kuyfi kura. Ngoymatulfe ñi wüne wefün?» (¿La primera aparición de Ngoymatulfe? / Ngoymatulfe's first appearance?).
- The journey through time keeps to the real clock, so the picture and its sound end together on any screen (on a slow phone the picture ran on for seconds after the sound had finished: the "mute" gap).
- No fight can start while the journey plays; a wekufü of the dry riverbed could walk into the hidden hero, and the time before then loaded on top of the fight (Liwen present, story stuck). Any fight still open on landing is closed (src/kuydec20b.js).

## Dec 20 (10): the oath night
- Her own music, kzLoss (src/kuyloss.js): from the moment the fog turns to stone and tower, through the truth told by the fire, until the journey home. C minor, 88 bpm: a distorted stumbling ostinato, the trutruka as an alarm, a trembling semitone rub, a lament falling through the D♭ and the diminished seventh, the kultrun like a heartbeat. Before, the fight's end switched to the lof's gentle map song.
- The hero's choice «Pewmangen!» (pewmangele is "ojalá") is now «Femkilnge!» («¡no lo hagas!» / "don't do it!").

## Dec 20 (11): Fütra koypu, after the third instrument, the map art
- Fütra koypu no longer floats: bosses marked walk stand on the ground (no hovering, a contact shadow) and its feet are set down to the party's line (ET walk:1, gdy:11; render.js).
- After Mangiñ (the trutruka): the whirl stone glows, breathes out little lights and carries the gold arrow of the story until the oath is done; the first time you are back in the riverbed, narration shows it to you and Liwen points at it with her chin (src/kuydec20b.js; no new Mapudungun).
- docs/Kuyfi_Mapu_mapa_arte_Gemini.docx (+ gemini_prompts_mapart.txt, refs in docs/refs_mapart/ and Kuyfi_Mapu_mapa_arte_refs.zip): eleven prompts for the overworld art still drawn in code: thickets (summer, snow, autumn), sown and grown fields, water, ice, the drained riverbed's puddles, the den stairs, the word stones, the whirl stone (whole and split).

## Dec 20 (12): the gate in Lüpümfe's cave
- kw1b soft lock: walking up into a block from below pushed it against the top wall, where it could never come down, so the iron gate (with the flame and the two jars the floor needs behind it) could never open. Bumping into any gate that has blocks and plates now offers to put the stones back where they started (May / Wüla). Leaving the floor already reset them, but nothing said so (src/kuydec20b.js).

## Dec 20 (13): the map art in; two sheets redone; the kütral
- Brandon's map art (art/kuyfi/map_*.png -> tools/kuyfi_mapart.py -> src/kuymapartdata.js; laid on the map by src/kuymapart.js): thickets in summer and autumn, the grown field (Walüng lof), the water, the ice of Pire lafken, the drained riverbed's puddles, the den stairs and word stones on the overworld, the whirl stone whole and split (the split stone stays in the riverbed after the oath night).
- Held until the redo (KYMA_HOLD): the thickets in snow (they read as piles of snowballs) and the sown field (the sprouts vanish at game size). docs/Kuyfi_Mapu_mapa_arte_rehacer_Gemini.docx has the two prompts.
- The kütral of Ifünche ñi lolo 1 and Trufken ñi lolo 1 moved from the top-left corner (under the menu button and the counters) down to the left room's lower corner, as on the other first floors.

## Dec 21: Trufken ñi lolo 1, the brazier of pun behind the slab
- The slab opens when the ash patch above it is walked whole; played through, it works. But walking into a slab said nothing, its look-at line did not say what moves it, and from the middle of an edge of the 3x3 patch it cannot be done, so a player entering from the corridor below could fail forever. Now walking into (or looking at) a slab says where its ash or speaking stone is; and stepping onto a patch from a tile where it cannot be finished throws you straight back off, with the reason and a hint (src/kuydec21.js).
- (Dec 21) The gold arrows toward the main task lead the way the whole game (before: only until the Pukem lof gathered, after that only when the Küdaw list was opened), and turn toward the new map whenever the main task moves (src/kuydec21.js). After the whirl stone they lead to Rayen in Pewün's lof.

## Dec 21 (arrows, pun stone)
- Arrows stay until each task is done: the wise papay at every season change, Antünao until the rain is asked, the old man and young Ayün and Kallfüray in the time before, the four Rimü tellers.
- New gold arrows over things to touch while their task is open: the rain stone, the three burnt circles, the three smokes, the three echo stones, the pewen to ask and its fallen cones, the old pewen's cords and flat stone.
- A door gets an arrow (gold or purple) when someone with an arrow is inside.
- The gold path now leads down stairs into dens and caves too.
- Ketrawe: the pun stone moved from 11,13 (hidden under the tree line) to 14,8, by the road.
- After the third instrument (back from Kuyfi kuyfi), Rayen in Ketrawe starts the trafkintu but had no arrow, so the next step was very hard to find. She now has a gold arrow until the trafkintu begins.
- Map art: the redone snowy thickets and sown field are in (clean ground under every thicket).

## Dec 21 (fields, Fütra pinda, entry glitch)
- Sown fields and crops (Ketrawe, Rayen lelfün, Wente lof's grown field): the same ragged borders and rounded corners as the coastlines (hdSoften's noise), inside corners filled, a darker furrow rim.
- Entering a field map no longer flashes the old classic fields: the 2x ground is finished before the first frame (about a quarter to half a second, covered by the fade).
- Fütra pinda's defeat: struck in the air (wings stutter and flash), tumbles out of the sky, hits the ground, breaks into feathers that flutter down with green sparks, a small white-gold light rises and fades. Built from its own battle sprite through Game 1's defeat engine (src/kuypinda.js) until a painted sheet exists.
- Fields: the old field patch and its green rim no longer show past the drawn crops (the field tile is drawn as open ground under them).
- Doors on the open land (stone doors, iron grates, locked and riddle doors) use Kewün's painted doors, the mossy forest make.
- Mapudungun: the messenger's line is 3 → 2, -eymew: Wenumañ kiñe challwa eluaeymew / Ayllapan kiñe rayen eluaeymew (and the trade stone's distractor).

## Dec 21 (Trafkintuwe, where next)
- Trafkintuwe: four new rukas, five rukas to enter (potter, coast family, mountain family, lonko's wife, grandmother), and more people outside (salt seller, cook, fisherwoman, old man, two children, a dog, a horse).
- Mini quests: Küla metawe (the potter's jars, eluaeyu) and Tripamün (the hidden grandchildren, tripange / tripamu / tripamün). Purple arrows on the people and on their ruka doors.
- After every story boss, once its scenes are over, Liwen (or the narrator) says where to go next, with the place's name, and the gold arrows turn on. Menu → «¿Y ahora?» says it again any time (holding the Küdaw tab still does too).
- Walüng I blackbirds: amutumün / amutumu (Brandon: váyanse is amutu-). «Hubo sol» is antüngey.
- Lüpümngechi lelfün: the kachilla's walk sheet mixed two drawings (dark and light hair) and flickered at every step: it now walks on the two frames that match its battle look; all walk frames load at the start, so no standing-sprite flash on the first steps in a new direction.
- The fox (Pire lelfün): a trail of fox prints from the hunter to the next track and then to the den; purple arrows on the next track and the den; the den is a visible hole beside the bush (moved off the bush) that opens when you step on it or press A next to it; the Küdaw line says the current step.

## Dec 21 (Weñepewmafe, secret wekufü 15)
- Quest, dream map (Pewma mapu), fight, defeat and reward in src/kuywene.js; art from Brandon's sheets through tools/kuyfi_wene.py (src/kuywenedata.js).
- Opens with Rimü II: three people who no longer dream (Rimü lof new ruka, Trafkintuwe's Pewenche ruka, a ruka in Pukem lof); then rest at any kütral of the past.
- A test player with no healing, items or newen strikes gets it down to a sliver of its newen in about 22 rounds.
- It is not needed for Kuyfi Mongelechi Wapi (still the first fourteen). Rematch in the weichawe.

## Dec 22 (more open, more Mapudungun)
- Six shortcuts, each opened by its area's great wekufü (src/kuyroads.js): Pire lafken ↔ Kurü mawida (Trufken) · Füta leufü ↔ Menoko (Mangiñ) · Rayen lelfün ↔ Lafken mapu (Koylatufe) · Lil ↔ Lüpümngechi lelfün (Lüpümfe) · Mañke ñi kura ↔ Pewen mawida (Fütra llalliñ) · Kurü mawida ↔ Pukem lof (Weda Awkiñ).
- Mapa: every open side task (◆, with a count and what it is), closed roads and doors (▦), and the shortcuts already open.
- The season teachers of Pewün and Walüng no longer leave when the season ends. Two leaves of the book and the second conversations send you back to older areas.
- After Weda Awkiñ the whole past is open: announced once, every kütral seen is offered from any kütral, and Nawel asks before the end begins.
- Kimeltuwe chillka (src/kuychillka.js): eight leaves, eight lessons from Mapudungukeaiñ, then the Kimeltuchefe joins the party (Kimeltun, Tukulpan). Outside Kuyfi the book takes her turn.
- Ten carved lessons (one in each cave, two in rukas), four second lessons in the trawün (Trafkintuwe has one now), six people to talk with, twice each.
- Checkpoints: «todo abierto (antes del final)», «Kimeltuwe chillka · las ocho hojas», «con la Kimeltuchefe · Weda Awkiñ».
- Dec 22 (2): Brandon's sheets of the Kimeltuchefe and her book are in (tools/kuyfi_kimeltuchefe.py): four battle poses, the book in Santiago, the leaf on the map. She also walks behind Liwen on the map; standing still she holds the book, and talking to her opens the lessons. Her niece holds the trawün.
- Dec 22 (3): a machi beside her rewe in every lof (six of the past, Ellkachi Mapu, the lof of today), each with a language quest of her own; afterwards she heals (src/kuymachi.js). Not in Kallfüray's lof (kz_lof), which is a memory that plays once.
- Dec 22 (4): the eight machi look different (cloth, headband and hair dyed from the same sheet: KMQ_DYE); prompts for three with a sheet of their own in docs/Kuyfi_Mapu_machi_Gemini.docx (a file ow_machi_<name>.png takes over by itself after tools/kuyfi_ow.py).

## Dec 23 (the whole story in order, the boss ladder, the last defeats)
- tools/story.js plays the main story following only the guide and the gold arrows (dialogue read at once, wrong answers remembered, fights won at once, cave puzzles skipped: cvmech.js covers those). Found and fixed:
  - South of Pire lelfün: from Walüng on, no gold path and the wrong name on the exit (Ketrawe) for the way to Kachilla mapu and Rimü lof. And the 17 maps of Pewün could no longer be walked to. The road now forks: you choose among the lands you have reached, your main task first (src/kuysouth.js).
  - Rimü I: the spider's thread (kr_lof 8,11), which must be read to open the hole, had no arrow, and the guide already sent you to the hole.
  - Wente lof: the lonko, who starts the quest, had no arrow on arrival; and while the makuñ is being made the guide kept saying «Wente lof» though the wool is with the shepherd of Pukem lof and the kolü in Kurü mawida. Each step now has its own hint and arrow.
  - Liwen in the snow: her arrow went out before the scene was over (lost or left fight), with the way out still shut.
  - Today's lof between the first fog and Santiago: a game closed there came back with the scene gone and no way on. The scene starts again.
- Bosses (KY_LAD, src/kuybosslv.js), measured with tools/bal.js in the real battle code, player right 85 % of the time. Lowest point of your newen in the fight, on average, before → after: Ifünche 71 → 61 %, Trufken 71 → 59, Mangiñ 72 → 46, Koylatufe 78 → 47, Lüpümfe 70 → 41, Fitruñ 76 → 56, Fütra llalliñ 81 → 41, Weda Awkiñ 86 → 33. The best player bot still wins 17 to 20 of every 20. Late secret bosses, the eddy's and the first fog's forms go up too; Fütra trangli, Fütra tromu and Fütra kürüf hit less. With the Kimeltuchefe every boss has 20 % more newen and 10 % harder blows.
- Defeats for every boss that had none (src/kuydefeats.js): Fütra koypu, dewü, mañke, ngürü, püdü; Fiura, Fütra trewa, Ngürüfe; the Keeper of Noon, Rakikurafe, Ñamlu antü.
- 159 new cards in the Coding hub (kuyfi-review), from tools/review_hub.py.
- Prompts for the eight things you push: docs/Kuyfi_Mapu_push_stones_Gemini.docx.

## Dec 23 (the things you push)
- The grey push block is now eight painted things, one per place (Gemini sheets push_stones_1 and _2, tools/kuyfi_push.py, src/kuypush.js): mountain, ice, ash, fired and worn stones, the forest log, the gnawed log, the sack of wheat. A green rim of light shows it is on its plate. The ice stone was made lighter and bluer than drawn. The pull hint names the log or the sack. Approved by Brandon from the preview. The ash stone too was made lighter (Brandon, same day).

## Dec 23 (side quests in order; size and speed on a phone)
- tools/side.js plays the side quests from the purple arrows. Ten tasks started by luck, because the arrow came on only after you had spoken to the person: the weaver's daughter, the kona, the girl with two hidden brothers, the lonko, the trader, the weaver (stolen wool), and in Wente lof the papay and the child; in today's lof the fisherwoman and the woman in the forest. They are marked from the start now, and on the Mapa (src/kuyside.js). The firewood count no longer runs to "4 de 3".
- Checked: the fox's den opens; no cave traps you once its doors are open; all eight machi are reachable.
- tools/phone.js (Pixel 5 screen, CPU slowed 4 times, no graphics chip, so harsher than a real phone): script ready in about 7 s; a first download of 52 MB (36 MB compressed); 460 to 560 MB of memory; about 15 to 32 images a second on the maps, battles smooth.
- Going back to one of the last four maps no longer rebuilds its ground (longest stall 1.5 s -> 0.3 s in that test); the loom is no longer redrawn every frame.

## Dec 23 (art in separate files)
- The player version was one 52 MB page, downloaded whole at every update. Now www/index.html holds the code (5 MB, 1.5 MB compressed) and www/a/ the pictures, in 50 files named after their contents. An update downloads the code and only the art files that changed.
- The code and pictures are the same as in the one-file build (checked by putting the pictures back and comparing).
- www/sw.js saves a new version art first and page last, so the saved game is always whole; a cut download goes on where it stopped. The loading screen shows the percentage.
- Installed copies from before today: version.txt is empty on purpose, so that their old worker does not save half a game; the new worker moves them over. The build number is in www/build.txt. Do not put a number in version.txt again.
- The files of the version now on GitHub are kept for one more build (someone may be downloading it).
- tools/update.js tests it: old copy to new, cut downloads, no connection, a small later update, a new player on a bad line.

## Dec 23 (brought over from Kewün Newen, Petu Mongeleiñ and Ñampulkafe)
From Kewün Newen:
- Word breakdown: Kewün's reviewed list (1,002 approved words). Kuyfi still had the first, unreviewed one, so players never saw the ÷ at all. A word with a breakdown is underlined in the dialogue; tap it.
- Brandon's Dec 21 drawings for the Kewün wekufü that also live here: nguruvilu, kutral, pire, kura, kowek, mewlen, kurü trewa, ngoyman ñi püllü, laftrache, choñchoñ, kuru toro and the fog mewlen in battle (1x and 2x), and six of them walking on the map (tools/kewun_art.py -> src/kuykwart.js). Kolokolo and dewü keep their Kuyfi drawings in battle.
- Battle: routine lines go by on their own (Settings: "Texto en peleas"; a tap hurries the turn); an effect is explained in full the first time and in a few words after; ↻ repeats the whole last order while the count is the same; lef- drives off surely at a third of the newen (40 % up to half; it was always at half); a staggering boss is no longer a target of its own, and the game says to drive the others off first; the orders' animations fade from frame to frame; "Ka rupa weichayan" goes straight back to the fight.
- The spotlight in the first fight with Liwen (Trawün, kewa-, -ayu, then Dungun).
- Game controllers, and the arrow keys on the title screen.
From Ñampulkafe: the hero lying on the ground after the time journey is no longer a giant.
From Petu Mongeleiñ: nothing to bring. Its walk-in fix is for its world map, its quieter bells are for a sound Kuyfi does not use, and its soft edges came from here.
Not brought: Kewün's "Kiñe dungun" and "Epu dungun" (here every member of the party has a turn) and the random states of ordinary groups (Kuyfi has its own).
Checked: tools/bal.js (every boss still beatable, same difficulty), all checkpoints, the defeats, the story from the start to Pukem.

## Dec 23: the end of the story, played in order

- **The eddy (Ellkachi Mapu).** Played step by step to the lost day's evening (tools/eddy.js). Fixed: since the spelling became "Pu liwen", the morning was read as noon, so the morning habits went to the wrong hour. The guide, the Küdaw list and the arrows now follow Antüray's steps (src/kuyedguide.js); before, they pointed outside the eddy.
- **The way into the tower.** After it rises, the guide aimed at the tower itself, which no path leads to. It now leads to the kuku in the street between the glass towers, and from the platform to the emergency stairs.
- **The tower and the ending.** All five parts, their rings, six bosses and both endings' scenes play in order with no errors (tools/tower.js).
- **Bosses (tools/bal.js, 40 fights each, right 85 times in 100).** The villain's three borrowed forms and the wounded one in the metro left you at 85 % or more of your newen; now the lowest point is about 74, 58, 53 and 45 % in turn. Fitruñ has about 20 % more newen. The tower was left as it was: falls there do not end the fight, the kuku lifts you.
- Not covered: cave puzzles in this pass (cvmech.js covers them), and the feel of it in a person's hands.

## Dec 23 (word breakdowns)
- Words Brandon approved for Kewün did not show in Kuyfi when they end in -ymi, -yngu and so on, because Kewün writes those endings with i. Solved by the change below.
- 291 drafts for words only Kuyfi uses: tools/desglose_kuyfi.py -> docs/desglose_kuyfi.json -> src/kuydesg.js. Not approved: players do not see them (the master shows them with a warning sign). Coding hub job kuyfi-desglose.

## Dec 23 (the endings with i, as in Kewün; Brandon)
- -ymi, -ymu, -ymün, -yngu, -yngün are now -imi, -imu, -imün, -ingu, -ingün in all the game's text, lessons, answers and hints (tools/endings_i.py; 563 places, 185 forms). Unchanged on purpose: the pronouns eymi, eymu, eymün, feymu (fey mew), and the third person -y.
- Two explanations reworded, because -imi no longer changes after a consonant (first trawün lesson; one hint in the verb practice).
- Questions saved for review in old games are brought over when the game is opened (kyMissI in src/learn.js).
- The cards of the Coding hub (kuyfi-review, kuyfi-desglose) were brought over too; Brandon's answers were not touched.
