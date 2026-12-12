# Kuyfi Mapu · the full song and the finale (Dec 11)

Status: Brandon's outline, written down. Nothing here is built yet. Items marked ⚠ are open.

## Agreed

- **The hybrid party fight is built** (`src/kuyhybrid.js`). Every party member has a turn and a menu. The hero has *Amutunge* (role word, ×2 against wekufü that walk), *Trawün* (the verb plus -yu for the two of you or -iñ for the whole lof; uses both turns), *Newen* (Kimün -ke-/-le- and Femayu -a-), *Weupin* (bosses only), *?*, *Chemkün* and *Lef*. Liwen has *Ütrüftun* (role word, ×2 against wekufü that fly), *Newen* (*Ülkantun*, her song for 1 newen, and *-pe · Mawün*), *Weupin* and *?*. Fighting alone works as before.
- **Ayün is Liwen's chuchu.** Kallfüray → Ayün → Liwen's mother → Liwen → the hero's father → the hero. Liwen is the hero's kuku.
- **What the full song does** (Brandon): only the song of all eight instruments is strong enough to open the barrier to the distant past, where Ngoymatulfe's origins are.

## The sequence (Brandon's outline)

1. **The eighth instrument.** With the last of the eight (in the current plan, the ñolkiñ from Weda Awkiñ in Rimü II), Liwen has them all. The full song opens the barrier.
2. **The distant past.** Ngoymatulfe's origins are there. ⚠ What they are is still to be worked out (options below).
3. **The first form.** A battle with Ngoymatulfe's very first form.
4. **Defeated in the past and the present.** Once the first form is beaten, Ngoymatulfe no longer exists in the distant past or in the player's present. It still exists in the distant future, and that pulls the player toward future Santiago.
5. **The pass through the present.** On the way the player crosses the present. The kuku is singing the song, and it pulls them in, just long enough for them to see that Liwen is their kuku.
6. **Future Santiago.** Then the player is torn out of the present and into future Santiago, the last act.

## Open questions

- ⚠ **Ngoymatulfe's origins.** These have to fit what the game has already said. The lore document says Ngoymatulfe has "no birthplace and no first day": it is the forgetting from every broken chain of transmission, gathered, and it took a body in the time of the schools and the waria. Kuyfi kuyfi adds that its body is oaths, with Kallfüray's at the centre. Three ways the distant past could fit that:
  - **A. Before the oaths: weather.** The barrier opens on a time long before Kallfüray, when the forgetting was only weather, a fog with no shape, fed by the first breaks (the first elder who died with no one to pass the words to, the first lof scattered). The first form is that fog, the moment it first holds together. When the hero beats it, the forgetting never gathers into anything Kallfüray's oath can attach to. Her oath, which can't be changed, is still spoken, but it stays a single oath instead of becoming a body. This keeps "the past can't be changed" (she still swears) while changing what grows from it.
  - **B. The night of the oath, from inside.** The barrier opens on the same night as Kuyfi kuyfi, but in the instant the fog first leaves Kallfüray's mouth, before it has a ring of its own. The first form is the bare fog, small and still only her voice. Beating it doesn't change the oath; it frees the voice from the body before anything else is wound around it. The risk: it repeats a place the player has already seen and failed in, and the point of Kuyfi kuyfi was that nothing done there changes anything.
  - **C. Where the voice came from.** The first form isn't a time at all but a thing that came before: a kalku who bound the first "they will not speak" with a spell, so that a mother's oath of love became a body. That gives the first form a maker and a motive. The risk: it turns language loss into one villain's fault, which the lore has avoided so far (the lore's line is that "it is not hatred").
  - My lean is **A**: it is closest to the existing lore and keeps Kallfüray a person rather than a cause.
- ⚠ **Who says "Dungupe", and where.** Kuyfi kuyfi's revelation says only someone of Kallfüray's own thread can answer her oath ("the daughter of the daughter of the daughter"). With Ayün as Liwen's chuchu, that is exactly Liwen. The hero descends from Liwen through a son, so the line doesn't describe the hero unless the wording changes. Two ways: (a) the old kuku sings "Dungupe" into the song in the present as the player passes through (step 5), which would also be how she knows the song; (b) reword the revelation to "someone of her own thread", so the hero can answer in future Santiago. ⚠ Brandon to choose. If (b), the line in `src/kuyoath.js` (`kzTruth`) needs rewording.
- ⚠ **What is left of Ngoymatulfe in future Santiago,** and why the future still holds it after the past and present are freed. One reading that fits "it is long in time": the future holds the oaths that were sworn later, in the city, which the first form's defeat doesn't reach. The last act is then about those, and about Kallfüray's voice at the centre of the tower.
- ⚠ **The ninth voice.** Liwen said her song needs one more voice, Kallfüray's. That still has to land somewhere: in the past fight (A or B), in the pass through the present, or at the end in Santiago.
