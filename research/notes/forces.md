# Forces: the battle of Trafalgar, 21 October 1805

Notes for `battle.yaml` (ships, rates, lengths, captains, crews, places in the columns and the line,
opponents, fates, losses). Each claim is marked:

- **[attested: source, place]**: written by a participant, or printed from the papers of the day:
  Collingwood's dispatch of 22 October and its lists, the London Gazette casualty return (both in
  Nicolas vol. 7), the ships' logs (Jackson, *Logs of the Great Sea Fights* II; Nicolas vol. 7),
  Beatty's *Authentic Narrative* (1807), Blackwood's and Pasco's accounts as Nicolas prints them,
  the French and Spanish reports (Desbrière 1907 prints them; Ferrer de Couto 1851 and Fernández
  Duro use the Spanish ones). William James (1822–24, 1837 edition reprinted 1902) is counted as
  attested for the British figures, which he took from the official returns and from officers
  he questioned, and as modern for the allied side, which he had at second hand.
- **[modern: who, work, place]**: a later study: Clowes, *The Royal Navy* V (1900); Corbett,
  *The Campaign of Trafalgar* (1910); Fraser, *The Enemy at Trafalgar* (1906); Wikipedia ("Battle
  of Trafalgar order of battle", after Goodwin 2005 and Adkin 2005, and the ship articles, after
  Winfield).
- **[inferred]**: my own reckoning from the figures beside it.

**Files.** In `research/downloads/` (fetched by `research/fetch.d/forces.sh`; several are shared,
under the same names, with `fetch.d/chronology.sh`). Quotations are from these files; the page is
the printed page where the OCR shows it.

- `james-1902-3.txt`: James, *Naval History* vol. **3** of the 1902 reprint (= vol. 4 of the 1837
  edition the task names): the battle pp. 381–473. (`james-1902-4.txt` is the next volume: Strachan's
  action of 4 November with Dumanoir's four, pp. 1–10. The battle itself is not in it.)
- `clowes-1900-5.txt`: Clowes vol. 5. The table of both fleets on **p. 131** is printed sideways and
  the OCR loses it; I read it from the page image (archive.org `royalnavyhistory05clowuoft`, leaf
  n164). It is transcribed in full below.
- `corbett-1910.txt`: Corbett, with the order of 10 October and his "probable order of battle"
  (pp. 352–354) and Appendix E on the plans (pp. 450–453).
- `nicolas-1846-7.txt`: Nicolas vol. 7: Collingwood's dispatch and "the order in which the ships
  … attacked" (p. 215), his list of the allied ships "showing how they are disposed of" (pp. 220–221),
  the flag officers (p. 222), the Gazette abstract of killed and wounded (pp. 222–223) and the names
  of officers (pp. 223–224), Pasco's account of the signal (p. 150).
- `beatty-1807.txt`, `collingwood-1829.txt` (Newnham Collingwood, *Correspondence*), `desbriere-1907.txt`,
  `ferrer-1851.txt`, `ia-enemyattrafalgar00frasuoft.txt` (Fraser), `ia-logsofgreatseafi02jack.txt`
  (Jackson), `wpen-Trafalgar_order_of_battle.*`, `wpen-ships-british.json` (33 ship articles, wikitext),
  `wpen-people-british.json`; the French and Spanish files are listed in §5 and §6.
- **Not found**: the 1913 Admiralty Committee report (Cd. 7120) is not on archive.org or HathiTrust
  under any title I tried; Corbett's Appendix E (written 1910) covers the same plans and lists. Marliani
  (1850): see §6.

**Clocks.** Every ship kept its own time and the logs differ by up to about 50 minutes. James
gives "the average time noted down on board the different ships" (p. 394): fire opens at noon,
Royal Sovereign breaks the line at 12:10, Victory is fired on at 12:20, Nelson falls at 13:25.
Beatty uses Victory's clock: fire opens on Royal Sovereign at 11:30, on Victory at 11:50, Victory
opens at 12:04, Nelson falls at "about fifteen minutes past one" (pp. 26–33). Clowes uses James's
scale and notes Victory's time beside it ("4.40 P.M." for the death, "Victory's time, 4.30 P.M.
Log", p. 145). The times in these notes are James's scale unless marked (V) for Victory's clock.
Which scale the map keeps is for `chronology.md`.

## 1. Totals

| | British | French | Spanish | Allied total |
|---|---|---|---|---|
| Ships of the line | 27 | 18 | 15 | 33 |
| Frigates | 4 (Euryalus, Naiad, Phoebe, Sirius) | 5 (Cornélie, Hermione, Hortense, Rhin, Thémis) | 0 | 5 |
| Small craft | schooner Pickle, cutter Entreprenante | brigs Argus, Furet | 0 | 2 |
| Guns, ships of the line (rated) | 2,148 | 1,360 | 1,280 | 2,640 |

Guns are the rated guns summed from Clowes's table, p. 131 (Trinidad 140, Neptune and Indomptable 84) [inferred: sums]; carronades and obusiers are not counted.

- The British: "the following 27 sail of the line, four frigates, one schooner, and one cutter"
  [attested: James, p. 384]. Seven three-deckers (Victory 100, Royal Sovereign 100, Britannia 100,
  Téméraire 98, Prince 98, Neptune 98, Dreadnought 98), one 80 (Tonnant), sixteen 74s, three 64s
  (Africa, Agamemnon, Polyphemus) [attested: James, p. 384; Clowes, p. 131].
- The allies: "33 sail of the line, five frigates, and two brigs" [attested: James, p. 385, from the
  British frigates' count on 20 Oct.]. One four-decker (Santísima Trinidad, 130 in James, 140 in
  Clowes, 136 in Wikipedia), three Spanish 112s/100 (Príncipe de Asturias 112, Santa Ana 112, Rayo
  100), four French 80s (Bucentaure, Formidable, Neptune, Indomptable), two Spanish 80s (Neptuno,
  Argonauta), one Spanish 64 (San Leandro), the rest 74s [attested: James, p. 386; Clowes, p. 131].
  Clowes rates Neptune and Indomptable 84 and Neptuno 80 (Collingwood's list: Neptuno 84).
- **Men.** British crews summed from Wikipedia's complements: about 17,000; allied about 26,000
  (Goodwin's figures) [modern: Wikipedia, order of battle tables] [inferred: sums]. Villeneuve's own
  remark: "their 74-gun ships have not 500 men on board" [attested: Villeneuve's instructions, as
  James translates them, p. 388].
- **British killed and wounded**: the Gazette abstract (Collingwood) gives "21 Officers, 16 Petty
  Officers, 299 Seamen, and 113 Marines, killed; 43 Officers, 59 Petty Officers, 900 Seamen, and 212
  Marines, wounded. Total, 1663" [attested: Nicolas vii, p. 223]. James's table gives 449 killed,
  1,241 wounded, 1,690 [attested: James, p. 443 note]: the 27 more are the Victory's men who
  "reported themselves to the surgeon after the returns had been drawn up" (p. 425). Wikipedia's
  table differs for a few ships (Mars 27/71, Belleisle 33/94, Bellerophon 28/127, Ajax 2/10) without
  saying why. **I would draw James's** (= Gazette + the 27).
- **Allied losses**: James could not give them ("of the many that were captured, not one has her loss
  stated in the British official account", p. 444). Figures per ship are in §5–6, with the French
  and Spanish returns. Usual modern totals: about 4,400 killed and 2,500 wounded, and about 7,000
  prisoners [modern: Wikipedia, "Battle of Trafalgar" infobox] — these include the drowned of the gale.
- **Result, 21 October**: "nine French (including one burnt), and nine Spanish sail of the line
  captured, total 18, and nine French, and six Spanish sail of the line escaped, total 15: of which
  latter number four French ships got away to the southward, and 11 … reached the bay of Cadiz"
  [attested: James, p. 405]. After the gale and the sortie of 23 October only four prizes reached
  Gibraltar (San Ildefonso, San Juan Nepomuceno, Bahama, Swiftsure) [attested: Collingwood's list,
  Nicolas vii, p. 220; James, p. 457].

## 2. The British fleet

### 2.1 The order of the two columns

Three lists, which differ:

1. **Collingwood's list**, "The order in which the ships of the British squadron attacked"
   [attested: Nicolas vii, p. 215]: Van: Victory, Temeraire, Neptune, Conqueror, Leviathan, Ajax,
   Orion, Agamemnon, Minotaur, Spartiate, Britannia, Africa. Rear: Royal Sovereign, Mars, Belleisle,
   Tonnant, Bellerophon, Colossus, Achille, Polyphemus, Revenge, Swiftsure, Defence, Thunderer,
   Defiance, Prince, Dreadnought. (A list of the order of sailing; Corbett calls it a list
   "attached to Collingwood's official despatch", Appendix E, p. 450.)
2. **James's table** "ranged in the order in which they appear to have bore down to the attack"
   [attested: James, p. 442 note, judged "from the variety of times noted down in their logs", p. 405],
   which Clowes copies as "the intended order" (p. 131 and p. 134 note): Weather: Victory, Téméraire,
   Neptune, Leviathan, Britannia, Conqueror, Africa, Agamemnon, Ajax, Orion, Minotaur, Spartiate.
   Lee: Royal Sovereign, Belleisle, Mars, Tonnant, Bellerophon, Colossus, Achille, Dreadnought,
   Polyphemus, Revenge, Swiftsure, Defiance, Thunderer, Defence, Prince. This is the order of
   **getting into action**, not the order of sailing (Africa was not in the column at all).
3. **Corbett's "probable order of battle"**, the order of 10 October with the absent ships closed up
   and Northesk moved to Calder's place [modern: Corbett, pp. 353–354]: Weather: Téméraire, Victory,
   Neptune, Conqueror, Leviathan, Africa (?), Britannia, Ajax, Orion, Agamemnon, Minotaur, Spartiate.
   Lee: Prince, Mars, Royal Sovereign, Tonnant, Belleisle, Bellerophon, Colossus, Achille,
   Dreadnought, Polyphemus, Revenge, Swiftsure, Defence, Thunderer, Defiance. Corbett adds that on the
   day Britannia, Prince and Dreadnought ("being heavy sailers", James p. 389) fell out of their places,
   and that Victory led.

What the narratives agree on for the approach, which is what the map needs:

- **Weather column**, in the order it reached the line: Victory leads, Téméraire close astern of her
  (ordered ahead at about 9:40 but never got there; "I'll thank you, Captain Harvey, to keep in your
  proper station, which is astern of the Victory", [attested: Chamier's note in James, p. 391]);
  then Neptune; Leviathan and Conqueror: "Captain Blackwood boarded the Leviathan, then the fifth
  ship of the weather-column" (James, p. 392), "From her station astern of the Conqueror, the
  Leviathan immediately crowded all sail … did not get further ahead than just abreast of the
  Conqueror" (p. 426–427), and at 13:45 "the Leviathan had resumed her station in the line, and was
  close in the wake of the Neptune, and a short distance ahead of the Conqueror" (p. 427). So at noon:
  **Victory, Téméraire, Neptune, Leviathan (abreast of Conqueror), Conqueror**, then **Britannia**
  (hauled out to windward, being passed by Agamemnon, on the Craig and Harbin plans [modern: Corbett,
  p. 452]), **Ajax, Agamemnon, Orion, Minotaur, Spartiate** strung out astern. **Africa** was not in
  the column: she had lost the fleet in the night and was "broad upon the Victory's larboard beam,
  and nearly abreast of the van-ship of the combined line" when the firing began [attested: James,
  p. 428], i.e. alone to the north.
- **Lee column**, in a line of bearing (not line ahead) per Corbett and the Harbin plan [modern:
  Corbett, pp. 451–453]: **Royal Sovereign** far ahead (alone in action for 15 minutes, James p. 396),
  then **Belleisle** ("her own second astern, the Belleisle, about west by south three-quarters of a
  mile", James p. 394), **Mars, Tonnant, Bellerophon, Colossus, Achille**, then **Revenge,
  Polyphemus, Dreadnought, Swiftsure, Defiance, Thunderer, Defence**, and **Prince** last
  ("Prince: none" killed or wounded; she reached the action at about 16:30, James p. 441).
  Collingwood's own list puts Mars second and Belleisle third; James's narrative is clear that
  Belleisle followed Royal Sovereign through the line first (p. 406), and Mars came down "astern of
  the Belleisle" (p. 409). **I would draw** RS, Belleisle, Mars, Tonnant, Bellerophon, Colossus,
  Achille, then the rear seven in the order they engaged: Revenge, Dreadnought, Polyphemus,
  Swiftsure, Defiance, Thunderer, Defence, Prince.

### 2.2 Ships of the line

Lengths: the gun deck, from each ship's Wikipedia infobox (after Winfield), converted at 0.3048 m a
foot [modern: Wikipedia ship articles] [inferred: conversion]. Crews: Wikipedia's "complement"
column (Goodwin 2005; nominal where no muster is known) [modern: Wikipedia, order of battle].
Killed/wounded: James's table [attested: James, p. 443 note], with the Gazette (G) where it differs
[attested: Nicolas vii, pp. 222–223]. Times on James's scale.

**Weather column (Nelson)**

| # | Ship | Rate, guns | Gun deck | Captain | Crew | Fought, and when | Fate | K / W |
|---|---|---|---|---|---|---|---|---|
| 1 | **Victory** (flag of Vice-Adm. Lord Nelson, vice-admiral of the white, flag at the fore) | first-rate, 100 | 56.7 m (186 ft) | Capt. Thomas Masterman Hardy | 821 (nominal 850) | Fired on by "seven or eight of the weathermost ships" from 12:20 without replying (p. 397); 13:00 rakes Bucentaure's stern with her larboard broadside ("nearly 400" of Bucentaure's men down, p. 401); raked by Neptune (F); runs aboard Redoutable ~13:10, the two locked together (p. 402); Nelson shot 13:25; Redoutable's boarding attempt beaten off ~13:35 (p. 422); disengages 14:15 (p. 424); exchanges distant shot with Dumanoir's ships passing to windward ~15:30 (p. 436) | Mizen topmast shot away, wheel smashed, steered from the gunroom (James pp. 398, 424–425) | 57 / 102 (G 57 / 75) |
| 2 | **Téméraire** | second-rate, 98 | 56.4 m | Capt. Eliab Harvey | 718 (nominal 750) | Fires at Neptune (F) and Redoutable ~13:00; raked by Neptune (F); Redoutable falls aboard her larboard side ~13:40 (p. 420); Fougueux runs aboard her starboard side ~14:00, boarded and taken by Lt Kennedy and 28 men by 14:10 (pp. 423–424); takes possession of Redoutable 14:20 (p. 424); exchanges fire with Dumanoir ~15:30 | Badly cut up, towed out; Redoutable's and Fougueux's prize crews lost in the gale | 47 / 76 |
| 3 | **Neptune** | second-rate, 98 | 56.4 m | Capt. Thomas Francis Fremantle | 741 | "1 h. 45 m. p.m. before the English Neptune became closely engaged" (p. 427): rakes Bucentaure (main and mizen masts down), then Santísima Trinidad (main and mizen down; foremast ~14:30, p. 428); raked by the allied van as it wore ~15:00 | Took Royal Sovereign in tow 22 Oct (p. 452) | 10 / 34 |
| 4 | **Leviathan** | third-rate, 74 | 52.5 m | Capt. Henry William Bayntun | 623 | Rakes Bucentaure "within 30 yards" and Santísima Trinidad ~13:50; chases Neptune (F) away ~14:20; ~15:00 runs aboard and takes **San Agustín** (Lt John Baldwin boarded), raked in passing by Intrépide (pp. 429–430) | Took Rayo/Monarca 24 Oct (p. 456); burnt San Agustín 28–30 Oct (p. 457) | 4 / 22 |
| 5 | **Conqueror** | third-rate, 74 | 53.6 m | Capt. Israel Pellew | 573 | Rakes Bucentaure, lies on her lee quarter, shoots away her foremast; **Bucentaure strikes to her** (Capt. of Marines James Atcherley takes Villeneuve, p. 427); distant fire on Santísima Trinidad; two lieutenants killed by one of Dumanoir's first shots ~15:30 (p. 435); with Orion/Africa near Intrépide ~16:45 (p. 432) | — | 3 / 9 |
| 6 | **Britannia** (flag of Rear-Adm. the Earl of Northesk, rear-admiral of the white) | first-rate, 100 | 54.3 m | Capt. Charles Bullen | 854 | A slow ship, late; engages San Francisco de Asís, then Rayo, in the confusion of the wearing van ~15:00 (p. 433); her log: "At 3.0 … passed through the line" (Corbett, p. 391) | Burnt Intrépide 28–30 Oct (p. 457) | 10 / 42 |
| 7 | **Ajax** | third-rate, 74 | 55.6 m | Lt John Pilfold (acting; Capt. William Brown away at Calder's court-martial, James p. 384 note) | 702 | A few broadsides with the wearing van ~15:00 (p. 433); near Intrépide at her surrender | Scuttled Argonauta 28–30 Oct (p. 457) | 2 / 9 |
| 8 | **Agamemnon** | third-rate, 64 | 48.8 m | Capt. Sir Edward Berry | 498 | With the wearing van ~15:00; hulled below the quarter by one of Dumanoir's ships, "four feet water an hour" (p. 434); towed Colossus after the battle (p. 416 note) | — | 2 / 8 (G 2 / 7) |
| 9 | **Orion** | third-rate, 74 | 51.8 m | Capt. Edward Codrington | 541 | Passing broadside brings down Swiftsure (F)'s mainmast ~15:00 (p. 415); engages **Intrépide** after Africa ~16:15, "in less than a quarter of an hour" her main and mizen fall; Intrépide strikes at 17:00 (pp. 431–432) | Helped burn San Agustín (p. 457) | 1 / 23 |
| 10 | **Minotaur** | third-rate, 74 | 52.5 m | Capt. Charles John Moore Mansfield | 625 | Rearmost of the column; ~15:10 lies to and exchanges broadsides with Formidable, Duguay-Trouin, Mont-Blanc, Scipion as they pass; cuts off **Neptuno**, closes her at 16:00; Neptuno strikes ~17:10 (pp. 436–437) | — | 3 / 22 |
| 11 | **Spartiate** | third-rate, 74 (French-built, taken at the Nile) | 55.9 m (172 pieds) | Capt. Sir Francis Laforey, Bt | 620 | As Minotaur; her log is "one of the best kept in the fleet" (James, p. 399 note); "At 3.7 the Minotaur and Spartiate commenced close action" (her log, Nicolas vii, p. 168) | — | 3 / 20 |
| — | **Africa** | third-rate, 64 | 49.0 m | Capt. Henry Digby | 498 | Separated in the night, ran down the allied van from the north "exchanging broadsides in succession", ~13:30–14:00; sent a boat to Santísima Trinidad, refused; engages **Intrépide** ~15:30 for "nearly three quarters of an hour" (pp. 428, 431) | — | 18 / 44 |

**Lee column (Collingwood)**

| # | Ship | Rate, guns | Gun deck | Captain | Crew | Fought, and when | Fate | K / W |
|---|---|---|---|---|---|---|---|---|
| 1 | **Royal Sovereign** (flag of Vice-Adm. Cuthbert Collingwood, vice-admiral of the blue) | first-rate, 100 | 55.8 m (183 ft) | Capt. Edward Rotheram | 826 | Fougueux opens fire on her at noon; 12:10 passes under Santa Ana's stern raking her ("nearly 400" down, 14 guns disabled, p. 395) and rakes Fougueux; alongside Santa Ana, fired on by Fougueux, San Leandro, San Justo, Indomptable for ~15 minutes (pp. 395–396); **Santa Ana strikes to her at ~14:15** as her own mizen falls; then main mast (pp. 405–406); towed by Euryalus from ~15:30 (p. 435) and 18:15 | Dismasted, towed to Gibraltar | 47 / 94 |
| 2 | **Belleisle** | third-rate, 74 (French-built, ex-Formidable) | 55.9 m (172 pieds) | Capt. William Hargood | 728 | 20 minutes under fire of the rear before breaking through ~12:15 by Monarca/Fougueux; broadside into Santa Ana's lee quarter; Indomptable; San Juan Nepomuceno; 12:45 main topmast; 13:00 Fougueux aboard her, mizen 13:10; Achille (F) on her quarter from 13:30, Aigle; San Justo, San Leandro passing; 14:10 mainmast; 14:30 Neptune (F) across her bow; 14:45 foremast and bowsprit; relieved by Polyphemus 15:15, Defiance 15:20, Swiftsure 15:25 (pp. 406–408); takes possession of **Argonauta** (p. 408) | Totally dismasted; towed to Gibraltar by Naiad | 33 / 93 |
| 3 | **Mars** | third-rate, 74 | 53.6 m | Capt. George Duff (killed ~13:15), then Lt William Hennah | 615 | Raked coming down by San Juan Nepomuceno, Pluton, Monarca, Algésiras; engaged by Pluton; comes head to wind to avoid Santa Ana; Fougueux; **Duff killed by a shot from Pluton ~13:15** (p. 409) | Lost foremast; Villeneuve brought aboard her by Conqueror's boat (p. 427) | 29 / 69 |
| 4 | **Tonnant** | third-rate, 80 (French-built, taken at the Nile) | 59.2 m (194 ft 2 in) | Capt. Charles Tyler (wounded ~13:40), then Lt John Bedford | 688 | ~12:45 rakes Algésiras, engages Monarca (strikes ~13:07 and rehoists, p. 410); runs Algésiras aboard; Algésiras's boarders beaten off; **Algésiras strikes ~14:15** (Lt Charles Bennett and 48 men); San Juan Nepomuceno hails her surrender ~14:30 but her boat sinks (pp. 410–412); fires at Dumanoir passing | — | 26 / 50 |
| 5 | **Bellerophon** | third-rate, 74 | 51.2 m | Capt. John Cooke (killed 13:11), then Lt William Pryce Cumby | 522 | ~12:50 passes under Monarca's stern and runs foul of **Aigle** (yards locked); fired on by Montañés, Swiftsure (F), Bahama; main and mizen topmasts down 13:00; master killed 13:05, **Cooke 13:11**; Aigle drops astern ~13:40; **Monarca strikes to her** (p. 414) | — | 27 / 123 |
| 6 | **Colossus** | third-rate, 74 | 55.2 m | Capt. James Nicoll Morris (wounded) | 571 | ~13:00 runs past Swiftsure (F) and locks yards with **Argonaute** (10 minutes, Argonaute goes off); Morris hit above the knee; Swiftsure (F) and Bahama; **Bahama strikes** (shows a jack after her mainmast falls) and **Swiftsure (F) strikes** after Orion's broadside, ~15:00 (pp. 415–416) | Mizenmast and mainmast lost; towed by Agamemnon | 40 / 160 |
| 7 | **Achille** | third-rate, 74 | 55.5 m | Capt. Richard King | 619 | Montañés (a quarter-hour); **Argonauta** for an hour (shows an English jack); Achille (F) passes; **Berwick** alongside "upwards of an hour", strikes to her ~15:30–16:00 (pp. 416–417) | — | 13 / 59 |
| 8 | **Revenge** | third-rate, 74 | 55.4 m | Capt. Robert Moorsom (wounded) | 598 | Two broadsides into Aigle's bows while entangled; raked by Príncipe de Asturias and "probably" Neptune (F), Indomptable, San Justo until Dreadnought and Thunderer came up (pp. 438–439) | — | 28 / 51 |
| 9 | **Dreadnought** | second-rate, 98 | 56.4 m | Capt. John Conn | 725 | ~14:00 engages **San Juan Nepomuceno** (surrounded by Príncipe, San Justo, Indomptable); "in about 15 minutes" runs aboard and takes her; fires at Príncipe de Asturias, whose shot struck off Gravina's arm, and the Príncipe escapes (p. 437) | — | 7 / 26 |
| 10 | **Polyphemus** | third-rate, 64 | 48.8 m | Capt. Robert Redmill | 484 | Yaws for Dreadnought; 15:15 between Belleisle and Neptune (F); Achille (F)'s weather quarter, Achille waves a jack (p. 438); stands to San Ildefonso, which strikes first | — | 2 / 4 |
| 11 | **Swiftsure** | third-rate, 74 | 52.7 m | Capt. William Gordon Rutherfurd | 570 | 15:25 passes astern of Belleisle (cheered), engages **Achille (F)** about 40 minutes until she ceases firing and catches fire (pp. 408, 438) | Rescued Achille's and Redoutable's men; towed Redoutable until she sank 22–23 Oct (p. 453) | 9 / 8 |
| 12 | **Defiance** | third-rate, 74 | 51.4 m | Capt. Philip Charles Durham (slightly wounded) | 577 | 15:20 takes off Aigle's fire from Belleisle; ~15:00(?) lashes to **Aigle**, boards, driven off after five minutes; cannonade 25 minutes, Aigle calls for quarter; takes possession of San Juan Nepomuceno (pp. 440–441) | Tried to hold Aigle in the gale (p. 457) | 17 / 53 |
| 13 | **Thunderer** | third-rate, 74 | 52.0 m | Lt John Stockham (acting; Capt. William Lechmere at Calder's court-martial) | 611 | ~15:00 wears athwart Príncipe de Asturias's hawse and rakes her; Neptune (F) comes to her aid; both bear up (pp. 439–440) | — | 4 / 12 |
| 14 | **Defence** | third-rate, 74 | 51.2 m | Capt. George Hope | 599 | 14:30 Berwick (half an hour), then **San Ildefonso**, which strikes after an hour (~16:00) (p. 439) | Anchored that evening with her prize and rode out the gale (p. 457) | 7 / 29 |
| 15 | **Prince** | second-rate, 98 | 54.1 m | Capt. Richard Grindall | 735 | Last to arrive: two broadsides into Príncipe de Asturias; 16:30 a broadside into **Achille (F)** cuts her burning foremast, which sets her on fire; lowers boats to save her men (p. 441) | Took Santísima Trinidad in tow 17:30 (p. 428); scuttled her with Neptune 24 Oct (p. 457) | 0 / 0 |

### 2.3 Frigates and small craft

None fired a shot: "In the battle of Trafalgar, neither the French nor the British frigates fired a
shot" [attested: James vol. 4 (1902), p. 9]. They lay to windward of the columns repeating signals.

| Ship | Rate, guns | Length | Captain | Crew | What it did | K / W |
|---|---|---|---|---|---|---|
| **Euryalus** | fifth-rate, 36 | 44.2 m (145 ft 2 in, overall in the infobox) | Capt. Hon. Henry Blackwood | 262 | Shadowed the allies from Cádiz 19–20 Oct; Blackwood aboard Victory from ~6:00 till ordered away as the shot began to pass over (~12:00); towed Royal Sovereign ~15:30 and 18:15–08:00 next day; **Collingwood shifted his flag to her at 18:00** (James, p. 452) and took Villeneuve aboard | 0 |
| **Naiad** | fifth-rate, 38 | 44.8 m (147 ft) | Capt. Thomas Dundas | 333 | Towed Belleisle to Gibraltar; destroyed the grounded Monarca [modern: Wikipedia, HMS Naiad] | 0 |
| **Phoebe** | fifth-rate, 36 | 43.5 m (142 ft 9 in overall) | Capt. Hon. Thomas Bladen Capel | 256 | Helped save the Swiftsure (F) and Bahama in the gale (James, p. 457) | 0 |
| **Sirius** | fifth-rate, 36 | 45.4 m (148 ft 10 in) | Capt. William Prowse | 273 | With Euryalus watching Cádiz; Prowse aboard Victory with Blackwood until the firing began (Nicolas vii, p. 150) | 0 |
| **Pickle** | schooner, 8 (sixth-rate is the nearest echelon) | 22.3 m (73 ft) | Lt John Richards Lapenotière | 42 | Saved men of the burning Achille (F) (James, p. 441); carried Collingwood's dispatch home, Falmouth 4 Nov [modern: Wikipedia, HMS Pickle] | 0 |
| **Entreprenante** | cutter, 10 | 20.4 m (67 ft overall) | Lt Robert Benjamin Young | 41 | Saved men of Achille (F) (James, p. 441); took dispatches to Faro [modern: Wikipedia] | 0 |

## 3. The allied line at noon

**Formation.** On 20 Oct. Villeneuve formed "five columns": a line of battle of 21 ships in three
squadrons (van under Álava, centre under himself, rear under Dumanoir) and a "corps de réserve" or
squadron of observation of 12 under Gravina and Magon [attested: James, p. 387; Clowes, p. 130].
Before daybreak on the 21st he ordered the three squadrons "without regard to priority of rank among
the ships, to form in close line of battle on the starboard tack, upon the leewardmost division,
consisting of the 12 ships in advance under Admiral Gravina and Rear-admiral Magon" (James, p. 389).
At 8:30 he signalled to wear together onto the larboard tack; "it was near 10 a.m. before the
manoeuvre was completed", which reversed the order: Neptuno led (north), Príncipe de Asturias was last
(south). The line was "curved or crescent-like … For the most part, indeed, the ships were two, and
in a few cases three, deep" (James, pp. 390–391); "much of the column being two and even three ships
deep, and part of its centre sagging away to leeward. The frigates formed a second line to leeward"
(Clowes, p. 134). Gravina's 12, once the head, were now the rear.

**The order.** James gives the order on the starboard tack, van first, "according to a credible
French account" (*Précis des événements* xiii, p. 187) [attested at one remove: James, p. 389]:
"Principe-de-Asturias, Achille, San-Ildefonso, San-Juan-Nepomuceno, Berwick, Argonauta, Montanez,
Argonaute, Swiftsure, Aigle, Bahama, Algesiras, Pluton, Monarca, Fougueux, Santa-Ana, Indomptable,
San-Justo, Redoubtable, San-Leandro, Neptune, Bucentaure, Santisima-Trinidad, Heros, San-Augustin,
San-Francisco-de-Asis, Mont-Blanc, Duguay-Trouin, Formidable, Rayo, Intrepide, Scipion, Neptuno".
Clowes's table (p. 131) has the same order **except** that Intrépide stands in Álava's squadron
between Redoutable and San Justo, and San Francisco de Asís between Duguay-Trouin and Mont-Blanc;
his note: "Chevalier, 199, puts the Intrépide between the Scipion and the Rayo, and the San Francisco
d'Asis between the Mont Blanc and the San Agustin. … There is no question that the Intrépide, if
not originally stationed in Dumanoir's division, rapidly joined it. I incline to think that she was
not originally there."

Two more orders, both from the allied side:

- **Desbrière's table** "Ligne de bataille … avec les changements indiqués dans les rapports de M.
  Prigny et dans les journaux" [attested: Desbrière, Doc. p. 124]: the same 33 names in the same order
  as the *Précis*, but marking who was doubled or to leeward; he warns that for the rear "on ignore
  si les vaisseaux se suivaient dans l'ordre où ils sont écrits" (we do not know whether the ships
  followed in the order written). In his narrative (pp. 173, 203) the rear is different: Argonaute,
  San Ildefonso, Achille, Príncipe de Asturias, and Berwick and San Juan Nepomuceno "fermaient la
  marche" (brought up the rear).
- **The Spanish staff journal** ("Diario de la Mayoría General", with Marliani's plan) as Ferrer
  prints it [attested: Ferrer, p. 137]: "Neptuno = Scipion = Intrepide = Rayo = Formidable, con la
  insignia de Dumanoir = Duguay-Trouin, sotaventado = Mont-Blanc, fuera de su puesto natural,
  ocupando á barlovento el del anterior = Asis = San Agustin = Héros = Santísima Trinidad … =
  Bucentaure … = Neptune, sotaventado, dejando en claro su puesto = Redoutable, fuera de su lugar,
  bien que alineado algunos cables mas á vanguardia = San Leandro, caído á sotavento = San Justo,
  también sotaventado harto mas que el anterior = Indomptable, caido como el San Justo = Santa Ana,
  en su puesto … = Fougueux = Monarca = Pluton = Bahama = Aigle, sotaventado = Montañés = Algeciras,
  con la insignia de Magon = Argonauta = Swiftsure = Argonaute, sotaventado = San Ildefonso =
  Achile, sotaventado = Príncipe de Asturias … = Berwick = y San Juan Nepomuceno" (sotaventado =
  fallen to leeward; barlovento = to windward). Ferrer's ship pages agree: San Juan Nepomuceno last
  ("Cerrábala el San Juan Nepomuceno", p. 141), San Ildefonso "el segundo á vanguardia del Príncipe"
  (p. 157).

James himself, in his narrative, supports the Spanish end of the line: the Dreadnought went "on to
the Spanish three-decker, then the rearmost enemy's ship by two" (p. 438), though on p. 394 he calls
Gravina "the rearmost ship of the fleet". Desbrière finds no large gap ahead of the centre: Conor's
report "dément celle d'après laquelle un grand vide aurait existé entre l'escadre du centre et celle
de Dumanoir" [attested: Desbrière, p. 212 n.]. He thinks the line, at a cable a ship 6,400 m, was
"probablement … ne dépassait pas 5 kilomètres" when the firing began (pp. 174–175), and concave
towards the British, NE–SW (pp. 168–170); at about 11:30 Gravina's ships "qui arrivait pour prendre
les eaux de la ligne" were told to keep the wind (Prigny, p. 170), i.e. the rear was still bearing
down into its place, to windward.

The line at noon, van (north) to rear (south), as I would draw it: Ferrer's staff-journal sequence
(which is the *Précis* sequence through Pluton) and the doubling from both Ferrer and Desbrière,
with the squadrons of 20 October:

| Pos. (from N) | Ship | Nation | Squadron of 20 Oct | Doubled, to leeward, gaps |
|---|---|---|---|---|
| 1 | Neptuno | ES | rear (Dumanoir) | |
| 2 | Scipion | FR | rear | |
| 3 | Intrépide | FR | rear (Précis, Ferrer, Chevalier) or van (Clowes) | |
| 4 | Rayo | ES | rear | |
| 5 | Formidable (Dumanoir) | FR | rear | Desbrière: 5–8 to leeward |
| 6 | Duguay-Trouin | FR | rear | to leeward (Ferrer) |
| 7 | Mont-Blanc | FR | rear | to windward, in Duguay-Trouin's place (Ferrer) |
| 8 | San Francisco de Asís | ES | rear | (Clowes has her between Duguay-Trouin and Mont-Blanc) |
| 9 | San Agustín | ES | centre | to leeward (Desbrière) |
| 10 | Héros | FR | centre | on Santísima Trinidad's larboard bow (Conor, Desbrière p. 171) |
| 11 | Santísima Trinidad (Cisneros) | ES | centre | "the commander-in-chief in the Bucentaure, with the Santisima-Trinidad as his second ahead, was directly in front of the Victory" (James, p. 393); Cisneros closed up on Bucentaure (Ferrer, p. 139) |
| 12 | Bucentaure (Villeneuve) | FR | centre | |
| 13 | Neptune | FR | centre | well to leeward, leaving her place empty (Ferrer; Desbrière); on Bucentaure's lee quarter at 13:00 (James, p. 399) |
| 14 | Redoutable | FR | centre | a few cables ahead of her place, closed up until "son beaupré [touchait] le couronnement du vaisseau amiral" (Desbrière, p. 209): she fills the gap astern of Bucentaure |
| 15 | San Leandro | ES | centre | to leeward; about 400 yards ahead of Royal Sovereign and wore to rake her (James, p. 395) |
| 16 | San Justo | ES | van (Álava) | further to leeward; on Royal Sovereign's starboard bow (James, p. 395) |
| 17 | Indomptable | FR | van | to leeward, as San Justo; on Royal Sovereign's starboard quarter |
| — | (gap) | | | "an interval … of at least three-quarters of a mile" (James, p. 398), between Redoutable and Santa Ana as I read it |
| 18 | Santa Ana (Álava) | ES | van | "en su puesto" (Ferrer); "a little abaft the centre of the combined line" (James, p. 394) |
| — | (gap) | | | Fougueux "suivait d'assez loin" (Desbrière) |
| 19 | Fougueux | FR | van | "the second astern of the Santa-Ana" (James, p. 394) |
| 20 | Monarca | ES | van | to leeward and lying to (Desbrière) |
| 21 | Pluton | FR | van | to windward of the line (James, p. 409) |
| 22 | Algésiras (Magon) | FR | observation | Précis and Desbrière put her here, "very near to her present leader, the Monarca" (James, p. 410); Ferrer puts her 25th. Desbrière: "a large gap astern of her" |
| 23 | Bahama | ES | observation | |
| 24 | Aigle | FR | observation | to leeward (Ferrer) |
| 25 | Montañés | ES | observation | to leeward (Desbrière) |
| 26 | Argonauta | ES | observation | to leeward (Desbrière); "alineado sobre la popa del Algeciras" (Ferrer, p. 156) |
| 27 | Swiftsure | FR | observation | |
| 28 | Argonaute | FR | observation | to leeward (Ferrer) |
| 29 | San Ildefonso | ES | observation | |
| 30 | Achille | FR | observation | to leeward (Ferrer); had fouled Príncipe de Asturias (Desbrière) |
| 31 | Príncipe de Asturias (Gravina) | ES | observation | "the rearmost enemy's ship by two" (James, p. 438) |
| 32 | Berwick | FR | observation | |
| 33 | San Juan Nepomuceno | ES | observation | last (Ferrer; Desbrière's narrative) |

**Doubt.** James's narrative puts San Juan Nepomuceno near the head of the rear: Belleisle engaged her
"at some distance on her starboard beam" at about 12:30 (p. 407), and the Mars steered "to cut the
line between" the San Juan and Pluton, "the Pluton, who was to windward of the San-Juan" (p. 409).
Either the ship the British took for San Juan was another, or she had pressed up from the rear to
leeward of the line. Ferrer quotes Marliani that five or six British ships fought her (p. 141), which
fits either. I would keep her last in the noon order and move her up to leeward from ~12:15 [inferred].

**Frigates and brigs** lay "in an inner line considerably to leeward of the fighting line" (James,
p. 394), each abreast of a squadron (Desbrière, pp. 173–174): Cornélie to leeward of Formidable;
Hortense (Villeneuve's repeater) and Furet to leeward of the first squadron (the centre); Rhin
abreast of Santa Ana ("believed to have been the Rhin, was so near as to be seen by the Royal
Sovereign repeating signals", James p. 394); Hermione level with Algésiras; Thémis and Argus to
leeward of Príncipe de Asturias (Thémis was to windward with Hermione until about 10:00). The brig
Observateur stayed in Cádiz. Furet's noon position: 36°N, 10°55′W (Paris), "10 lieues S¼SW de
Cadix" (Desbrière, p. 174 n.) [attested].

**The gap.** When Victory headed for the line, "the French and Spanish ships ahead of the British
weather-column closed like a forest. This movement, headed by the stoppage in the headway of the
Santa-Ana, and by the bearing up of the two Spanish ships ahead of her … divided the combined line
nearly in the centre, leaving, including the Redoutable from her station astern of the San-Leandro,
14 ships in the van, and 10 in the rear, with an interval between them of at least three-quarters of
a mile" [attested: James, p. 398]. (14 + 10 counts the ships still in line, leaving out those to
leeward: I read it as Neptuno … Redoutable, then the gap, then Santa Ana onward [inferred].)
James's general result: "Of the [14] ships of the combined line, reckoning to the Redoutable
inclusive, three only were captured in their places. The remaining 11 wore out of the line. Of these
11, three were captured, and eight escaped; four, by hauling to windward and four by running for
Cadiz. Of the 19 rear-ships, 12, including one burnt, were taken, and seven escaped into Cadiz"
(p. 404–405).


## 4. Flags

| Admiral | Flag | Ship |
|---|---|---|
| Vice-Adm. Horatio, Viscount Nelson, vice-admiral of the white | white flag at the fore | Victory [attested: James, p. 384 "Vice-admiral (w.)"; flag hoisted when the firing began, p. 394] |
| Vice-Adm. Cuthbert Collingwood, vice-admiral of the blue | blue at the fore | Royal Sovereign; to Euryalus at 18:00 (James, p. 452); to Queen 31 Oct (p. 458) |
| Rear-Adm. William, Earl of Northesk, rear-admiral of the white | white at the mizen | Britannia |
| All British ships | white ensign (St George's), union jack at the fore topmast stay and fore topgallant stay | "a measure adopted to prevent any confusion" (James, p. 394; Beatty, p. 24) |
| Vice-Adm. Pierre de Villeneuve | not hoisted until late: "no French flag at the fore" could be seen from Victory (James, p. 397) | Bucentaure |
| Admiral Federico Gravina | | Príncipe de Asturias (with Rear-Adm. Antonio de Escaño, his chief of staff) |
| Vice-Adm. Ignacio María de Álava | | Santa Ana |
| Rear-Adm. Baltasar Hidalgo de Cisneros | "The four-decker's flag at the mizen could be made out" (James, p. 397) | Santísima Trinidad |
| Rear-Adm. Pierre Dumanoir le Pelley | | Formidable |
| Rear-Adm. Charles Magon de Médine | | Algésiras |
| Spanish ships | ensign, and "hung to the end of the spanker-boom a large wooden cross" (James, p. 394) | all |

## 5. The French ships

Sources: Desbrière 1907 (`desbriere-1907.txt`): "p. N" is the narrative, "Doc. p. N" the separately
numbered documents (the captains' reports, Archives de la Marine BB4 230–237); many document page
heads are garbled, and pages marked "~" are reckoned from the nearest legible head (±1). Fraser 1906
(`ia-enemyattrafalgar00frasuoft.txt`). en/fr Wikipedia (`wpen-french-ships.json`,
`wpfr-ordre-de-bataille.wikitext`). **French clocks run about an hour behind the British logs**:
the British put Algésiras's surrender at 2.20, "une heure plus tard disent les français" (an hour
later, the French say) [Desbrière, p. 201]. Times below are marked (F) for French reports.

Echelon: every French 80 and 74 is `third-rate` (the British rated their 80s so) [inferred]; the
frigates `fifth-rate`, the brigs `sixth-rate` as the nearest. Lengths: en Wikipedia infoboxes; the
Téméraire-class 74 is 55.87 m (172 pieds) [modern: Wikipedia]. Crews: only Redoutable's is attested
(643); others are nominal complements from en Wikipedia [modern].

| Ship | Guns | Gun deck | Captain (flag) | Crew | Fought, struck | Fate | Killed and wounded |
|---|---|---|---|---|---|---|---|
| **Bucentaure** | 80 (86 with obusiers) | 59.3 m | Vice-Adm. Pierre-Charles-Jean-Baptiste-Silvestre de Villeneuve (flag); Capt. Jean-Jacques Magendie; chief of staff capitaine de frégate Prigny [James p. 386; Fraser p. 141] | 840 (nominal) | Raked by Victory ~13:00, then Neptune (GB), Leviathan, Conqueror. Struck to **Conqueror at 2.5** [attested: Conqueror's log in Fraser, p. 139: "At 2.5, the Bucentaure struck"]; Magendie: "après trois heures et un quart de combat" [Doc. p. 181–182] | Retaken by her prisoners 22 Oct ~16:30, anchored off Cádiz, lost 23 Oct ("vers 3 heures … presque entièrement couvert", Prigny, Doc. p. ~185); James: wrecked "on the Puerques" 22 Oct (p. 454). Survivors put into Indomptable and lost with her | "près de 450 hommes tant tués que blessés" [Magendie, Doc. p. 181]; "upwards of 400" [James p. 429]; 197 / 85 [modern: en WP]. **Draw ~450** |
| **Formidable** | 80 | 59.3 m | Rear-Adm. Pierre-Étienne-René-Marie Dumanoir le Pelley (flag); Capt. Jean-Marie Letellier | 690 (nominal) | Van; distant fire with Nelson's column "pendant 40 minutes" from 12:15 (F) [Dumanoir, Doc. p. ~150]; wore with her boats' help; passed Minotaur and Spartiate at pistol shot ~15:10; stood off SW ~15:30–16:00 | **Escaped** (Dumanoir's four); taken 4 Nov off Cape Ortegal, struck to Namur ~15:00 [James vol. 4, pp. 7–8] | "plus de 60" [Rigodit, Doc. p. ~163]; James found none in the rôles (vol. 4, pp. 1–2); 22 / 45 [modern: en WP] |
| **Neptune** | 80 (Clowes 84) | 59.5 m | Capt. Esprit-Tranquille Maistral | 690 (nominal) | Fell to leeward of Bucentaure; raked Victory ~13:00 and Téméraire; 14:30 across Belleisle's bow; with Príncipe de Asturias and San Justo against Revenge, Thunderer ~15:00 (James pp. 407, 439); recalled by Gravina ~16:00 (F) [Desbrière p. 210 n. 2] | **Escaped to Cádiz**; in the sortie of 23 Oct | 15 / 39 [modern: en WP] |
| **Indomptable** | 80 (Clowes 84) | 59.3 m | Capt. Jean-Joseph Hubert (drowned 24 Oct) | 780 (nominal) | To leeward of Santa Ana; fired on Royal Sovereign and Belleisle; "son rapport manque" [Desbrière p. 200] | **Escaped**; sortie of 23 Oct; **wrecked off Rota 24 Oct** with Bucentaure's survivors: "1100 or 1200 souls, of whom not more than 100 are represented to have been saved" [James pp. 455–456]; "il ne survécut que 2 officiers et 178 hommes" [Desbrière p. 200] | Battle: "slight" (Clowes); ~1,000 drowned |
| **Redoutable** | 74 | 55.87 m | Capt. Jean-Jacques-Étienne Lucas (wounded) | **643** ("sur 643 h. d'équipage", procès-verbal of 23 Oct, Fraser p. 153; James p. 426) | Closed up on Bucentaure; Victory fell aboard ~13:10; musketry and grenades ("Plus de 200 grenades", Fraser p. 151); boarding attempt ~13:35; Téméraire aboard her other side ~13:40; struck **2.30** ("à 2 hs 1/2 après midi", procès-verbal, Fraser p. 153) | Towed by Swiftsure (GB); sank 22 Oct, "10 h. 30 m. p.m. … stern entirely under water" (James p. 453); ~170 saved, 70 of them wounded | 300 killed, 222 wounded = 522 of 643 [procès-verbal; James p. 426] |
| **Fougueux** | 74 | 55.87 m | Capt. Louis-Alexis Baudoin (mortally wounded), then capitaine de frégate François Bazin | 755 (nominal) | **Opened the battle** on Royal Sovereign: "le commandant Beaudoin fit hisser le pavillon et la flamme française qui furent salués d'une bordée entière sur l'ennemi" [Bazin, Desbrière p. 198]; 11:45 (F) = noon (James); then Belleisle (aboard her 13:00), Mars; boarded by Téméraire ~14:00, taken 14:10 (James pp. 423–424); "à 2 h. 1/2" (F) (Bazin, Doc. p. ~215) | Wrecked 22 Oct between Torre Bermeja and Sancti Petri: "loss of all on board, except about 25" (James p. 453), with 30 of Téméraire's men | "les trois quarts des hommes destinés à combattre ont été tués ou blessés" [Bazin]; James's "40" (p. 426) is wrong; Clowes 400 |
| **Pluton** | 74 | 53.97 m | Commodore (capitaine de vaisseau) Julien-Marie Cosmao-Kerjulien | 755 (nominal) | Passed to windward of Monarca; fought **Mars** (killed Duff ~13:15); went to Gravina's rally ~17:30 (F) [Cosmao, Desbrière p. 201] | **Escaped**; anchored off Rota 03:30 on 22 Oct; led the sortie of 23 Oct | "280 hommes, tant tués que blessés" [Cosmao, Doc. p. ~222]; Clowes 300 |
| **Algésiras** | 74 | 55.44 m | Rear-Adm. Charles-René Magon de Médine (flag, killed); capitaine de frégate Laurent Le Tourneur (badly wounded). James names "Captain Gabriel-Auguste Brouard" (p. 386), Collingwood "Monsieur Bruaro"; the reports are signed by Le Tourneur | ~600 aboard after the battle (James p. 453) | Raked by Tonnant ~12:45, fouled her; boarding attempt beaten off; struck to **Tonnant ~14:15** (James p. 411); "amarinés à 4 heures moins un quart" (F) [Le Tourneur, Doc. p. ~229] | Retaken by her crew 22 Oct and brought into Cádiz (James pp. 453–454) | 77 / 142 [Desbrière p. 201]; "environ 160 hommes tués … 180 blessés" [Le Tourneur]; 216 (Clowes, Fraser p. 186). **Draw ~220** |
| **Aigle** | 74 | 55.87 m | Capt. Pierre-Paulin Gourrège (killed), then Lt Asmus Classen | 755 (nominal) | Fouled Bellerophon ~12:50 (Cooke killed), grenades from her tops; Revenge; Defiance boarded her ~15:00 and was driven off; struck to **Defiance** ~15:30 (James p. 440) or ~16:00 (F) [Desbrière pp. 203, 205] | Lost in the gale: stranded off Puerto Santa María night of 25 Oct (James p. 457); "se perdit le 23" (Chevalier, in Desbrière p. 221) | "les deux tiers de l'équipage hors de combat" [Classen, Doc. p. ~225]; "nearly two-thirds" (James p. 414); 270 (Clowes) |
| **Swiftsure** | 74 (ex-British) | 51.4 m | Capt. Charles-Eusèbe L'Hospitalier-Villemadrin | 755 (nominal) | Bellerophon, Colossus (from ~13:00), Achille (GB), Defence; struck to **Colossus** ~15:00 after Orion's broadside (James p. 415); "3 h. 40" (F) [Villemadrin, Doc. p. ~248] | Prize; rode out the gale at anchor; to Gibraltar (James p. 457) | "de 260 à 300 hommes tant tués que blessés" [Villemadrin]; 250 (Clowes); 68 / 123 [en WP] |
| **Argonaute** | 74 | 55.87 m | Capt. Jacques Épron(-Desjardins) | 755 (nominal) | Yards locked with Colossus ~13:00, "une demi-heure de combat sanglant" [Épron, Doc. p. ~250] (10 minutes, James p. 415); left the line ~15:15 (F); Hermione flew her number with the signal to engage for an hour (James p. 416) | **Escaped to Cádiz** | 190 [Épron]; 185 [Relation, Doc. p. ~254]; "nearly 100" (James p. 416); 160 (Clowes) |
| **Achille** | 74 | 55.87 m | Capt. Louis-Gabriel Deniéport (killed); then enseigne Charles-Alexandre Cauchard (died in the explosion) | "originally numbering 700" (James p. 451, from her officers) | Montañés's neighbour; Belleisle's quarter from 13:30; Achille (GB); Swiftsure (GB) from 15:25, Polyphemus; "made signs of submission" (James p. 442) — her officers say the colours were never struck; caught fire in the foretop; Prince's broadside 16:30 cut the burning mast | **Blew up** ~17:45 (James p. 442), 17:30 (F) [Lachasse and Clamart, Doc. p. ~265] | 480 killed and wounded [Lachasse and Clamart]; about 200 saved (James p. 451); boats picked up 114 (Desbrière p. 204 n. 3) |
| **Berwick** | 74 (ex-British) | 51.4 m | Capt. Jean-Gilles Filhol-Camas (killed) | 755 (nominal) | Defence from 14:30 (half an hour), then **Achille (GB)** "upwards of an hour"; struck ~16:00 (James pp. 417, 439; Desbrière p. 206) | Prize; wrecked off Sanlúcar ~28–30 Oct when prisoners cut the cables, "about 200 persons" perished (James p. 457) | "ayant perdu 250 hommes" [Desbrière p. 206]; 51 dead counted and "nearly 200" wounded (James p. 417) |
| **Intrépide** | 74 | ~55.9 m [inferred: French 74] | Capt. Louis-Antoine-Cyprien Infernet | 745 (nominal) | Van; wore with her one boat, fouled Mont-Blanc, headed for Bucentaure ("Lou capou sur lou Bucentaurot", Desbrière p. 216 n. 3); raked Leviathan ~15:00; Africa from 15:30, Orion ~16:15; struck **17:00** (James p. 432); Infernet: four ships on her at 3.00 (F), five at 3.45, foremast 5.35, "la moitié de mon équipage tué ou blessé"; Orion's boat at 6.00 [Doc. p. ~207] | Prize; **burnt by Britannia** 28–30 Oct (James p. 457) | "nearly 200" (James p. 432); half the crew [Infernet]; 306 (Clowes) |
| **Héros** | 74 | 55.87 m | Capt. Jean-Baptiste-Joseph-René Poulain (killed in the opening fire), then Lt Conor | 690 (nominal) | On Santísima Trinidad's larboard bow; under fire as Nelson's column came down; wore ~14:35 (F); rallied to Príncipe [Desbrière pp. 212–214] | **Escaped to Cádiz**; Rosily's flag later (Collingwood's list) | "no other loss of consequence" (James p. 434); 12 / 24 [en WP] |
| **Scipion** | 74 | 55.87 m | Capt. Charles Bérenger | 755 (nominal) | Van; with Dumanoir | **Escaped**; taken 4 Nov, struck 15:10 (James vol. 4 p. 8) | "36 hommes hors de combat" [Bérenger, Doc. p. ~158] |
| **Duguay-Trouin** | 74 | 55.3 m | Capt. Claude Touffet (killed 4 Nov) | 755 (nominal) | With Dumanoir | **Escaped**; taken 4 Nov, kept as HMS Implacable | "35 hommes hors de combat" [Rigodit, Doc. p. ~163] |
| **Mont-Blanc** | 74 | 55.87 m | Capt. Guillaume-Jean-Noël La Villegris | 755 (nominal) | With Dumanoir | **Escaped**; taken 4 Nov | about as Duguay-Trouin [Rigodit]; Clowes "none" |

Dumanoir's four lost 730 killed and wounded off Cape Ortegal on 4 Nov (James vol. 4 p. 9). fr WP's "3
novembre" is a day off; Clowes's footnote "Nov. 3" likewise.

**Frigates and brigs** (none engaged; all escaped; all in the sortie of 23 Oct; captains from
Villeneuve's état, Desbrière Doc. p. ~86, and the reports):

| Ship | Guns | Length | Captain | Station, and what it did |
|---|---|---|---|---|
| Hortense | 40 (28×18, 12×8) | 48.75 m | Capt. Louis-Charles-Auguste Delamarre de La Meillerie (senior frigate captain) | Villeneuve's repeater, to leeward of the centre with Furet; did not try to tow Bucentaure (Fraser p. 138) |
| Cornélie | 40 | 47.4 m | Capt. André-Jules-François de Martineng | To leeward of Formidable, repeating for the van |
| Rhin | 40 | 47.4 m | Capt. Michel Chesneau | Abreast of Santa Ana; seen repeating signals by Royal Sovereign (James p. 394) |
| Hermione | 40 | 48.75 m | Capt. Jean-Michel Mahé | Level with Algésiras; Argonaute's number with the signal to engage for an hour (James p. 416). Fraser p. 138 wrongly names her captain Jugan |
| Thémis | 40 (12-pdr) | 42.8 m | Capt. Nicolas-Joseph-Pierre Jugan | To leeward of Príncipe de Asturias with Argus; **towed Príncipe de Asturias** out from ~16:45 (Desbrière pp. 174, 205, 219; Fraser pp. 245–246); retook and towed Santa Ana into Cádiz after the sortie (Ferrer p. 159) |
| Furet (brig) | 16 | 32 m | Lt de vaisseau Demay [report, Doc. p. ~173] (Clowes "Dumay") | To leeward of the centre |
| Argus (brig) | 16 | 29.2 m | Lt de vaisseau Taillard [report, Doc. p. ~267] | With Thémis. (fr WP swaps the two brigs' captains; Desbrière's reports and Clowes agree with these) |

## 6. The Spanish ships

Sources: Ferrer de Couto 1851 (`ferrer-1851.txt`), who prints the Spanish official papers (Escaño's
report, the "Diario de la Mayoría General") and quotes Marliani's *Vindicación* (1850) whole on the
San Juan Nepomuceno (pp. 141–144); Fraser 1906 quoting "the Spanish official Trafalgar returns";
Cagigal's own report on San Agustín (Ferrer pp. 163–164); es Wikipedia ship articles
(`wpes-trafalgar-spanish-ships.json`) and the battle article's table after Kovařík 2013 [modern];
O'Donnell 2005 (`odonnell-2005-fuerzas-aliadas.pdf`) [modern]. **Fernández Duro's tomo VIII was not
found** in any public scan (archive.org has tomos IV, VI, VII; Cervantes Virtual and HathiTrust gave
nothing usable); es Wikipedia cites it once (Trinidad's crew of 1,160, Fernández Duro 1902, p. 318).
Ferrer's page numbers are from the OCR page heads. Losses: "Fr" = Fraser's official returns,
"Fe" = Ferrer's ship pages, "K" = Kovařík.

Echelon: Santísima Trinidad `first-rate`; Príncipe de Asturias, Santa Ana `first-rate` (112);
Rayo `second-rate` (100, a rebuilt 80); Neptuno and Argonauta `third-rate` (80); the 74s
`third-rate`; San Leandro `third-rate` (64) [inferred: British equivalents].

| Ship | Guns | Gun deck (eslora) | Captain (flag) | Crew 21 Oct | Fought, struck | Fate | Killed / wounded |
|---|---|---|---|---|---|---|---|
| **Santísima Trinidad** | 136 (Ferrer p. 126); 130 James; 140 Clowes and es WP | 59.5 m (1769 dimensions, es WP after Aragón Martín; O'Donnell's "52 × 16 m" is probably the keel). **Draw ~60 m** | Commodore (brigadier) Francisco Javier de Uriarte y Borja; flag of Rear-Adm. Baltasar Hidalgo de Cisneros | 1,160 (Fernández Duro via es WP); 1,161 (K) | Closed up on Bucentaure (Ferrer p. 139); Victory's passing fire; raked by Neptune, Leviathan, Conqueror; main and mizen 14:20–14:25, foremast 14:34 (Neptune's and Conqueror's logs, Jackson); Africa's boat refused ("Non, non", James p. 428); struck: "como á las cuatro de la tarde" (Ferrer p. 153); Prince took possession 17:30 (James p. 428) | Sunk by the British, 24 Oct, "al amanecer del 24, á distancia de ocho leguas en la mar al S. de Cádiz" (Ferrer p. 153); scuttled by Neptune and Prince, 28 wounded drowned (James p. 457) | Fe 205 / 108 (pp. 153, 162); K 205 / 108; a Prince officer: "254 killed, and 173 wounded" (Fraser p. 272) |
| **Príncipe de Asturias** | 112 (James); 118 (Ferrer) | 56.1 m (es WP; doubtful beside Santa Ana's 59.5 m, same class) | Capt. Rafael de Hore (Ferrer p. 127); flag of Adm. Federico Gravina, with Rear-Adm. Antonio de Escaño as mayor general (chief of staff) | 1,113 (Fr p. 247); 1,142 (K) | Defiance, Revenge (raked her ~13:30), Dreadnought (~14:15; Gravina's arm), Polyphemus, Thunderer (~15:00), two broadsides from Prince; signalled the rally ~15:30; towed off by Thémis | **Escaped to Cádiz**; lost main and mizen masts at anchor (James p. 455) | Fr 52 / 110; "a lieutenant and 40 men killed, and 107 men badly wounded" (James p. 439); Clowes 41 / 107 |
| **Santa Ana** | 112 (James); 120 (Ferrer) | 59.5 m | Capt. José de Gardoqui; flag of Vice-Adm. Ignacio María de Álava | 1,188 (Fr p. 258); 1,102 (K) | Raked by Royal Sovereign at 12:10, then broadside to broadside, so close "que sus velas bajas se tocaban" (Ferrer p. 138); Belleisle's broadside; struck to **Royal Sovereign ~14:15** (James p. 405; Clowes p. 149), "half-past two" (Fraser p. 253) | Retaken 23 Oct in the sortie (Thunderer cast off her tow, Fraser p. 305); entered Cádiz in tow of Thémis | Fr "15 officers and 97 men were killed, and 4 officers and 141 men were wounded"; Fe 97 / 147 (p. 159); Clowes 97 / 141 |
| **Rayo** | 100 (an 80 rebuilt 1803) | ~56 m [inferred]; es WP 55 m, "60,76 m tras la reforma de 1803" (doubtful) | Commodore Enrique MacDonell | 830 (Fr p. 296); 813 (K) | In Dumanoir's van; wore late, "su socorro llegó tarde" (Ferrer p. 165); Britannia engaged her ~15:00 (James p. 433) | **Escaped**; sortie of 23 Oct; anchored off Sanlúcar, struck to Donegal ~10:00 on 24 Oct (James p. 456); wrecked on the Arenas Gordas; burnt by Naiad 31 Oct–1 Nov (Fraser p. 311) | Fe 4 / 14 (p. 165) |
| **Neptuno** | 80 (Collingwood 84) | ~54 m [inferred: Montañés class]; es WP gives 60.9 m but also the class | Commodore Cayetano Valdés | 800 (Fr p. 294); 797 (K) | Van ship; wore with Intrépide to help the centre ("Où allez-vous ?" — "Au feu !", Desbrière p. 216 n. 1); cut off by Minotaur and Spartiate ~15:10, closed at 16:00, struck **~17:10**, "the last Spanish, ship that struck" (James p. 437) | Drifted aboard Téméraire; broke adrift from Minotaur 22 Oct, retaken by a French frigate 23 Oct (Fraser p. 305; James p. 455); wrecked between Rota and Santa Catalina (Collingwood's list) | Fe 42 / 47 (p. 166) |
| **Argonauta** | 80 | 53.5 m | Capt. Antonio Pareja (wounded) | 780 (Fr p. 295); 801 (K) | Belleisle's passing fire; Achille (GB) for an hour from ~13:15; "threw an English jack or ensign over her larboard quarter" (James p. 417); Belleisle's master took possession ~15:30 (p. 408). Ferrer p. 157 has her rally to the Príncipe and founder: wrong against the British logs | Scuttled by Ajax 28–30 Oct (James p. 457; Leviathan's log, Fraser p. 310) | Fe "sobre cien" killed, 201 wounded (p. 157); Fr 300 "the killed making exactly a third"; Clowes 400 |
| **Bahama** | 74 | 50.8 m | Commodore Dionisio Alcalá Galiano (killed) | 690 (Fr p. 290) | Bellerophon's stern ~12:50; Colossus from ~13:20; struck when her mainmast fell, showing "an English jack from the hen-coops on her poop" ~15:00 (James p. 415) | Prize; to Gibraltar (Collingwood's list); Ferrer and Marliani say she sank: wrong | Fe 75 / 67 (p. 155); Fr 75 / 66; Clowes 400 (James "nearly 400") |
| **Montañés** | 74 | 52.9 m | Capt. Francisco Alcedo (Alsedo y Bustamante) (killed); his second Antonio Castaños killed; Lt Alejo Gutiérrez de Rubalcava took command. James's "Josef Salzedo" is wrong | 715 (Fr); 749 (K) | Fired on Bellerophon (James p. 413); Achille (GB) "in less than a quarter of an hour the Montanez sheered off" (p. 416) | **Escaped to Cádiz** | Fe 22 / 33 (p. 156); Fr 49 in all |
| **San Agustín** | 74 | 52.9 m | Commodore Felipe Jado Cagigal (wounded) | 711 (Fr p. 296); 730 (K) | Fired the first shot at 11:45 (Spanish clock): "Las doce menos cuarto … el San Agustín disparó el primer cañonazo" (Ferrer p. 138); bore down at Trinidad's signal; raked and boarded by **Leviathan ~15:00** (James p. 430); Cagigal: fought "hasta mas de las cinco y media de la tarde … después de cinco horas y cuarto de combate" (Ferrer pp. 163–164) | Prize; burnt by Leviathan and Orion 28–30 Oct (James p. 457) | "ciento ochenta muertos, doscientos heridos" (Cagigal, Ferrer p. 164); Fr 180 / 200; James "160 in killed and wounded" (p. 431) |
| **San Ildefonso** | 74 | 52.9 m | Commodore José Ramón de Vargas y Varáez (wounded) | 746 (Fr); 719 (K) | Defiance, Revenge, Dreadnought, Polyphemus, Thunderer (Ferrer p. 140); struck to **Defence** after an hour's action, ~16:00 (James p. 439) | Prize; anchored with Defence, rode out the gale; to Gibraltar | Fe 34 / 126 (p. 157); Fr 34 / 126; K 34 / 136 |
| **San Juan Nepomuceno** | 74 | 54.6 m | Commodore Cosme Damián Churruca (killed) | 693 on 19 Oct (Fr p. 283 n.); 702 (K) | Belleisle (~12:30), Mars, Tonnant, Bellerophon, Defiance; Dreadnought "á medio tiro de pistola" by 14:00 (Marliani via Ferrer p. 141); surrendered to Tonnant by hail ~14:30 (James p. 412), boarded by Dreadnought ~14:15 (p. 437); Defiance took possession (p. 440) | Prize; reached Gibraltar 27 Oct; kept as a hulk | Marliani via Ferrer p. 141: Churruca, second and 1 officer + 100 killed, 7 officers + 150 wounded; Fr 100 / 150; K 128 / 147 |
| **Monarca** | 74 | 52.9 m | Capt. Teodoro de Argumosa (wounded) | 667 (Fr); 672 (K) | Struck to **Tonnant** ~13:07 and rehoisted ("At 1 h. 7 m. a Spanish two-decker struck to the Tonnant", Spartiate's log, James p. 410); struck to **Bellerophon** "for the last time" after 13:40 (p. 414) | Retaken by her crew in the gale 22 Oct; Leviathan took most off 24 Oct; wrecked off Sanlúcar (James p. 456; Collingwood's list) | Fe 37 / 63 (p. 159, a family memoir); Fr 100 / 150. Give both |
| **San Francisco de Asís** | 74 | 54.5 m | Capt. Luis Antonio de Flores | 677 (Fr); 657 (K) | Hardly engaged (Ferrer p. 165); Britannia engaged her briefly ~15:00 (James p. 433) | **Escaped**; sortie of 23 Oct; parted her cables and drove ashore near Fort Santa Catalina 23 Oct (James p. 456; Fraser p. 306) | Fe 5 / 12 |
| **San Justo** | 74 | 52.9 m | Capt. Miguel María Gastón | 694 (Fr); 685 (K) | Fell to leeward; fired on Royal Sovereign at 12:10–12:25 and on Belleisle passing; with Príncipe late (Ferrer p. 161) | **Escaped to Cádiz**, "has a foremast only" (Collingwood's list) | 0 / 7: "siete heridos" (Fe p. 161) |
| **San Leandro** | 64 | 50.4 m | Capt. José de Quevedo | 606 (Fr); 607 (K) | To leeward; wore to rake Royal Sovereign at 12:10 (James p. 395); fired at the Victory–Bucentaure mêlée and at the rally (Ferrer pp. 161–162) | **Escaped to Cádiz**, dismasted (Collingwood's list) | Fe 8 / 22 (p. 162) |

Spanish totals: "Durante la pelea murieron 1022 hombres" and wounded "sobre mil y trescientos", plus
14 senior officers [attested: Ferrer pp. 167–168 n.]. Crews from Fraser's returns add to about
11,300 [inferred]; Kovařík 12,053 [modern]. **I would draw Fraser's official returns**; Ferrer agrees
with them for most ships. First shots: Ferrer has San Agustín at 11:45 and the general fire from the
Monarca at 11:50 (Spanish clock, p. 138); James has Fougueux open "by signal" at noon (p. 394);
Escaño has the line broken at "eight minutes to noon" (Fraser p. 242).

## 6a. Fates, in one list

| Ship | 21 Oct | Afterwards |
|---|---|---|
| Achille (F) | blew up ~17:45 | — |
| Redoutable (F) | taken by Téméraire 14:20 | sank in tow 22 Oct, 22:30 |
| Fougueux (F) | taken by Téméraire 14:10 | wrecked 22 Oct near Sancti Petri |
| Bucentaure (F) | taken by Conqueror ~14:05 | retaken 22 Oct, wrecked 22/23 Oct off Cádiz |
| Algésiras (F) | taken by Tonnant ~14:15 | retaken by her crew 22 Oct, into Cádiz |
| Aigle (F) | taken by Defiance ~15:30 | stranded off Puerto Santa María 23 or 25 Oct |
| Swiftsure (F) | taken by Colossus ~15:00 | to Gibraltar |
| Berwick (F) | taken by Achille ~16:00 | wrecked off Sanlúcar 28–30 Oct |
| Intrépide (F) | taken 17:00 (Orion) | burnt by Britannia 28–30 Oct |
| Santa Ana (S) | taken by Royal Sovereign ~14:15 | retaken 23 Oct, into Cádiz |
| Santísima Trinidad (S) | dismasted ~14:30, struck ~16:00, boarded 17:30 | sunk by Neptune and Prince 24 Oct |
| San Juan Nepomuceno (S) | taken ~14:30 (Dreadnought) | to Gibraltar |
| Monarca (S) | taken by Bellerophon ~13:45 | retaken 22 Oct, wrecked off Sanlúcar ~24–25 Oct |
| Bahama (S) | taken by Colossus ~15:00 | to Gibraltar |
| Argonauta (S) | taken (Achille, Belleisle) ~15:30 | scuttled by Ajax 28–30 Oct |
| San Agustín (S) | taken by Leviathan ~15:00 | burnt by Leviathan and Orion 28–30 Oct |
| San Ildefonso (S) | taken by Defence ~16:00 | to Gibraltar |
| Neptuno (S) | taken by Minotaur and Spartiate ~17:10 | retaken 23 Oct, wrecked between Rota and Santa Catalina |
| Formidable, Duguay-Trouin, Mont-Blanc, Scipion (F) | escaped south-west with Dumanoir ~16:00 | taken 4 Nov off Cape Ortegal by Strachan |
| Neptune, Pluton, Héros, Argonaute (F); Príncipe de Asturias, Montañés, San Justo, San Leandro (S) | escaped to Cádiz | kept |
| Indomptable (F); Rayo, San Francisco de Asís (S) | escaped to Cádiz | in the sortie of 23 Oct; Indomptable wrecked off Rota 24 Oct, San Francisco ashore 23 Oct, Rayo taken 24 Oct and wrecked |

## 7. Clowes's table, p. 131, transcribed

British, as printed (column, ship, guns, commander, killed, wounded):
Weather column: Victory 100 V.-Adm. Lord Nelson, K.B. (W.)†, Capt. Thomas Masterman Hardy, 57, 102 ·
Temeraire 98 Capt. Eliab Harvey 47, 76 · Neptune 98 Thomas Francis Fremantle 10, 34 · Leviathan 74
Henry William Bayntun 4, 22 · Britannia 100 R.-Adm. William Earl of Northesk (W.), Capt. Charles
Bullen 10, 42 · Conqueror 74 Israel Pellew 3, 9 · Africa 64 Henry Digby 18, 44 · Agamemnon 64 Sir
Edward Berry 2, 8 · Ajax 74 Lieut. John Pilfold (actg.) 2, 9 · Orion 74 Edward Codrington 1, 23 ·
Minotaur 74 Charles John Moore Mansfield 3, 22 · Spartiate 74 Sir Francis Laforey, Bt. 3, 20.
Lee column: Royal Sovereign 100 V.-Adm. Cuthbert Collingwood (B.), Capt. Edward Rotheram 47, 94 ·
Belleisle 74 William Hargood 33, 93 · Mars 74 George Duff† 29, 69 · Tonnant 80 Charles Tyler 26, 50 ·
Bellerophon 74 John Cooke† 27, 123 · Colossus 74 James Nicoll Morris 40, 160 · Achille 74 Richard
King 13, 59 · Dreadnought 98 John Conn 7, 26 · Polyphemus 64 Robert Redmill 2, 4 · Revenge 74 Robert
Moorsom 28, 51 · Swiftsure 74 William Gordon Rutherfurd 9, 8 · Defiance 74 Philip Charles Durham
17, 53 · Thunderer 74 Lieut. John Stockham (actg.) 4, 12 · Defence 74 George Hope 7, 29 · Prince 98
Richard Grindall 0, 0. Frigates: Euryalus 36 Hon. Henry Blackwood · Naiad 38 Thomas Dundas · Phoebe
36 Hon. Thomas Bladen Capell · Sirius 36 William Prowse · Pickle schooner Lieut. John Richards La
Penotière · Entreprenante Lieut. Robert Benjamin Young.

Allied ("Ships, guns, commanders, losses killed | wounded, fate"; T taken, R retaken, W wrecked,
B burnt, D destroyed, S sunk, Bl blown up; (1) taken by Strachan Nov. 3 [sic: 4], (2) wrecked off
Rota Oct. 24–25):
Rear: Neptuno* 80 Capt. Don H. Cayetano Valdès, serious, T. R. · Scipion 74 Capt. Charles Bellanger
[Bérenger], none, (1) · Rayo* 100 Capt. Don Enrique Macdonel, —, T. 24th, W. · Formidable 80
R.-Adm. P. R. M. E. Dumanoir Le Pelley, Capt. J. M. Letellier, 65, (1) · Duguay Trouin 74 Capt.
Claude Touffet, trivial, (1) · San Francisco de Asis* 74 Capt. Don Luis de Florès, slight · Mont
Blanc 74 Capt. J. G. N. La Villegris, none, (1).
Centre: San Agustin* 74 Capt. Don F. X. Cagigal, 160, T. B. · Héros 74 Capt. J. B. J. R. Poulain†,
slight · Santisima Trinidad* 140 R.-Adm. Don B. H. de Cisneros, Commod. Don F. X. de Uriarte, heavy,
T. D. · Bucentaure 80 V.-Adm. P. C. J. B. S. Villeneuve, Capt. J. J. Magendie, 209, T. R. W. ·
Neptune 84 Commod. E. T. Maistral · San Leandro* 64 Capt. Don Jose Quevedo · Redoutable 74 Capt.
J. J. E. Lucas, 300 | 222, T. S.
Van: Intrépide 74 Capt. L. A. C. Infernet, 306, T. B. · San Justo* 74 Capt. Don M. Gaston · Indomptable
80 Capt. J. J. Hubert, slight, (2) · Santa Ana* 112 V.-Adm. Don I. M. de Alava, Capt. Don Jose
Gardoqui, 97 | 141, T. R. · Fougueux 74 Capt. L. A. Baudoin†, 400, T. W. · Monarca* 74 Capt. Don T.
Argumosa, heavy, T. W. · Pluton 74 Commod. J. M. Cosmao-Kerjulien, 300.
Squadron of observation: Algésiras 74 R.-Adm. C. Magon de Médine†, Capt. Le Tourneur†, 216, T. R. ·
Bahama* 74 Commod. Don D. A. Galiano†, 400, T. · Aigle 74 Capt. P. P. Gourrège†, 270, T. W. · Swiftsure
74 Capt. C. E. l'Hôpitalier-Villemadrin, 250, T. · Argonaute 74 Capt. J. Epron, 160 · Montañez* 74
Capt. Don J. Alcedo, slight · Argonauta* 80 Capt. Don A. Parejo, 400, T. S. · Berwick 74 Capt. J. G.
Filhol-Camas†, 250, T. W. · San Juan Nepomuceno* 74 Capt. Don Cosme Churruca†, 300, T. · San
Ildefonso 74 Commod. Don Jose de Varga, heavy, T. · Achille 74 Capt. G. Deniéport†, nearly all,
T. Bl. · Principe de Asturias* 112 Adm. Don Federico Gravina†, R.-Adm. Don A. Escaño, 41 | 107.
Frigates and brigs: Rhin 40 Capt. Chesneau · Hortense 40 Capt. La Marre La Meillerie · Cornélie 40
Capt. de Martinenq · Thémis 40 Capt. Jugan · Hermione 40 Capt. Mahé · Furet 18 Lieut. Dumay · Argus 16
Lieut. Taillard.
(Clowes's single loss figure is killed and wounded together unless two are given.)
