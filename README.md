# Kuyfi Mapu

*Kuyfi Mapu* is the second game of the *Kewün Newen* trilogy, a retro RPG for learning Mapudungun. A voice is carrying words away; the hero is pulled from the present-day lof into the past, into the youth of their own grandparents (young Liwen is their kuku), lives a year there from pukem to pukem recovering what is missing, and finally follows the voice into a cyberpunk future to take the stolen words back. Grammar: combos with the party (-yu, -iñ), area spells (-pe), declarations (-a-), undoing (-we-la-), associated motion (-me-, -pa-), reported speech (-rke-) and conditional triggers (-l-).

The design document is `docs/Kuyfi_Mapu_diseno.docx`.

## Status

Engine: a fork of the Kewün Newen engine, kept in step with it (last sync: Kewün's Ngoyman ñi lolo and the painted boss defeats). Kuyfi's own code lives in `src/kuyfi.js` (battle layer), `src/kuystage.js` (the Pukem stage: wekufü, items, tiles, quests), `src/kuyworld.js` (maps and people), `src/kuytime.js` (the jump into the past) and `src/kuyart.js` (sprites drawn for Kuyfi).

**Battle:** Liwen fights beside the hero with her own hearts; **Iñchiw** builds a -yu combo with her (each one's effect is shown in the menu; kewayu, wirarüyu and ütrüftuyu deal damage); **Iñchiñ** calls the whole lof once per fight (verb + -iñ: wirarüiñ, kewaiñ, trawüiñ, ülkantuiñ), once the three errands of the lof of the past are done; **Kimün** reads a wekufü's habit with -ke-; the first fight beside Liwen is a step-by-step tutorial. New games start with every Kewün Newen verb and -kil-.

**The present (prologue), `kp_*` maps:** the hero starts alone on the sea road and the kuku calls them to the lof. Before she sends them anywhere she asks for three errands, each a lost word: the papay's fire (three bundles of firewood, then *kütralnge*), the hidden child (*tripange*) and the weaver's dog on the beach (*küpange*). Then she gives them her blank chillka and sends them west: the threshold, the stolen coast, the broken gate, the five floors of **Ngoyman ñi lolo in ruins** (doors broken, braziers cold; five torn pages of the chillka to put right, one per floor) and the ruined hall where the whirl of stolen words pulls the hero in. Enemies there are weaker shades (*ñi püllü*) of Game 1's wekufü.

**The jump into the past** (`src/kuytime.js`): the hall freezes and shakes while the whirl drags the hero in and stolen endings spiral out of it; the picture of the present shatters into shards that fly into the whirl; the fall through rings of light and flying words while the seasons run backwards and the years count up; the past assembles itself out of shards; the hero falls into the snow, lies there and gets up.

**Pukem, the first stage** (`tools/kuyfi_maps.py` → `src/kuyrows.js`): the hero wakes in Pire mawida, fights beside Liwen for the first time and learns her name. The lof of the past (eight rukas, a palin cancha with a playable match, a kimche papay, a storyteller, a herbalist, a shepherd and his sheep, a trader, palin players, a spinner, a mother, a dog), Pire mawida (snow forest), Pukem menoko (frozen wetland, the -ke- stone, the foye tree), Winkul (the hill) and **Pire lafken**, a frozen lake where the ice slides you until something stops you (a sliding puzzle that guards the kullkull). Under the empty ruka, **Ifünche ñi lolo**: braziers in season order, blocks and plates, the -yu stone, two konew, the thief fox as a mini-boss and the **Ifünche** as the stage boss (it sews Liwen's mouth shut, swallows the hero's last word and hops on its one leg; Kimün stops the thread).

**New wekufü**, all of them: nothing from Game 1 walks the past. All fourteen are drawn by Gemini (`art/kuyfi/*.png` → `tools/kuyfi_sprites.py` → `src/kuyart.js`; `tools/kuyfi_paint.py` keeps the hand-built fallbacks; prompts in `docs/Kuyfi_Mapu_sprites_Gemini.docx` and `docs/gemini_prompts_pukem.txt`, importer `tools/kuyfi_sprites.py`). Ordinary: trangliñ wekufü (frost: blocks Iñchiw), kuchifilu (marsh pig-snake: mud armour), llüfkeñ wekufü (lightning: flies, strikes hard), pire trewa (snow dogs: bite harder in a pack), kürüf wekufü (wind: scatters and hides, then shoves), tromü wekufü (low cloud: a word slips away), kilkil (chuncho owl: its cry costs newen and startles Liwen), aliwen wekufü (walking dead pewen: towers until wüñotreka-), pire piru (snow grubs, three at a time). Mini-bosses: the Fiura (her breath curses), the Weñefe ngürü (steals items and hides, gives them back), the Fütra pire trewa (howls up its pack). Boss: the Ifünche. Secret boss: the Fütra trangliñ.

**Side quests:** the shepherd's three sheep (*wüñotrekayu*; reward a makuñ), the sick child and the foye (then the Fiura), the storyteller's epew with -ke- questions, the child's snowball game, the weaver's wool, the lonko's gift. **Items and gear:** mürke (heals Liwen), foye, the kullkull (calls Liwen back when she has fallen). A secret Fütra trangliñ waits on the hill after the Ifünche.

**The time travel art** (`docs/Kuyfi_Mapu_viaje_Gemini.docx`, `docs/gemini_prompts_viaje.txt`): the sequence uses Gemini's art when it arrives (fall_<hero> tumble sheets, tt_portal, tt_tunnel_cold/warm, tt_snow, cut by `tools/kuyfi_sprites.py`) and falls back to the drawn version until then; the doc also has a video prompt for the whole sequence.

**Intro film:** `www/intro.mp4` plays at the start of a new game, skippable (`tools/film/kuyfi/`).

## Build

    python3 build.py           # player version -> www/index.html
    python3 build.py --master  # testing copy  -> master/index.html

© 2026 Brandon M. A. Rogers. All rights reserved.
