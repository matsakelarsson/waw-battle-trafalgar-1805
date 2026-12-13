# Where the fleets were, 21 October 1805

Where to put the ships off Cape Trafalgar, in metres and in lon/lat: the
battle's position, the fleets' geometry at the key times, the plans, the
courses and speeds, and a table of anchor points to lay the ships out from.
Coordinates are `[lon, lat]` (WGS 84); x and y are metres (or nautical miles,
nmi, 1,852 m) east and north of the origin. A league is 3 nmi, English and
French alike.

Sources are marked **[attested: source, place]**, **[modern: who, work,
place]** or **[inferred]**. Short forms: *Logs ii* = T. Sturges Jackson (ed.),
*Logs of the Great Sea Fights 1794–1805*, vol. II (Navy Records Society,
1900); *Nicolas vii* = N. H. Nicolas, *Dispatches and Letters of Lord Nelson*,
vol. VII (1846); *James iii* = W. James, *Naval History of Great Britain*,
new ed. (1902), vol. III (Trafalgar is there; the 1902 vol. IV, fetched by
the other notes as `james-1902-4.txt`, begins in 1806); *Corbett* = J. S.
Corbett, *The Campaign of Trafalgar* (1910); *Desbrière* = É. Desbrière,
*La campagne maritime de 1805: Trafalgar* (1907), narrative or annexes
(separately paged). Files in `research/downloads/`.

The numbers here are reproducible: `node research/positions.mjs fixes`
works out every fix below, `node research/positions.mjs anchors` prints the
anchor table of section 5 from the model in `research/anchors.mjs`. Change
the model there, not the table here.

Times are as the sources give them (ships' clocks differed by up to an hour:
Logs ii 141; Nicolas vii 157 n.). The chronology note decides the clock; this
note keys the geometry to events (bearing up, breaking the line) and gives
clock times only as a guide.

## 0. Compass bearings: correct them by 20° W

Logs give bearings, courses and winds by compass (magnetic). The variation
off Cádiz was 20° W: Montañés's diary on 20 October, "Al ponerse el sol, se
observó la variacion de la aguja 20° N.O." [attested: Montañés, Desbrière
annexes p. 375], and the same diary takes its bearings "todo de la aguja"
(all by compass) [attested: same, p. 373]. Corbett corrects Nelson's diary
the same way: "'Cadiz bearing E.N.E. by compass [i.e. magnetic) 16 leagues.'
The variation as recorded in the log of the Montañes was 20° West
(Desbrière, Trafalgar, App. 374). E.N.E. magnetic was therefore about N.E.
true" [modern: Corbett p. 333 n.]. The Pilot of 1913 still notes "Var. 14°
50′ W." [attested: Mediterranean Pilot I (1913), p. 81].

So **true = compass − 20°**. This turns the familiar figures:

| As the sources give them (compass) | True |
|---|---|
| British signal "bear up and steer ENE" (Conqueror, Ajax: Logs ii 257, 286) | NE (47°) |
| Victory's course 08:00–noon, E by N (Logs ii 183) | NE by E (59°) |
| The columns' "mean direction about east" (Corbett p. 376) | ENE (70°) |
| Royal Sovereign's course S 80° E (Corbett p. 379 n.) | E by N (80°) |
| Allied line "forming from NNE to SSW" (Victory, Logs ii 183); "mean alignment ... about N.N.E. and S.S.W." (Corbett p. 377) | N (2°) and S |
| Wind NW to WNW in the morning (Victory, Logs ii 183) | WNW to W |
| Cape Trafalgar "E by S" from the Victory | E by N (81°) |

Some fixes fit better uncorrected (Phoebe's two-bearing fix at 20:45, below),
so a master may have corrected his; I correct all and say where it matters
[inferred]. Desbrière, reading the ENE course, says it led "à peu près à
mi-chemin entre San Fernando et Chiclana" [attested: Desbrière p. 188]:
from the battle that is about 45° true, i.e. he read the course as corrected.

## 1. The battle's position, and the origin

### What the sources give

At daybreak:

- "On Monday the 21st instant, at daylight, when Cape Trafalgar bore E. by S.
  about seven leagues, the Enemy was discovered six or seven miles to the
  eastward, the wind about west, and very light" [attested: Collingwood's
  dispatch, Nicolas vii 212].
- "The day having dawned, Cape Trafalgar bearing E. by S., distant about
  twenty-one miles, the Enemy were observed also bearing E. by S., between ten
  or twelve miles" [attested: Nicolas vii 137, from the Victory's log]; the
  log itself: "At 6, observed the enemy E by S, distance 10 or 12 miles"
  [attested: Victory's log, Logs ii 183]; Nelson's diary, "At daylight saw the
  enemy's Combined Fleet from east to east-south-east" [attested: Corbett
  p. 363, Nicolas vii 137].
- Allied side: "le cap Trafalgar a été aussi aperçu à l'E.-S.-E., à 4 lieues"
  [attested: Villeneuve's report, Desbrière annexes p. 129]; "la terre à
  l'E.-S.-E., distante de 6 à 8 lieues ... au point du jour, on aperçut
  l'armée anglaise au vent à 3 lieues 1/2 dans l'Ouest" [attested:
  Dumanoir's report, Desbrière annexes p. 149]; Montañés saw the British "à
  unas dos leguas de distancia" [attested: Desbrière annexes p. 375].

At noon (no observation in most ships: "Scarcely any two Ships' Logs agree in
the Bearings and Distance at Noon on the 21st, and no Observation was taken"
[attested: Nicolas vii 151 n.]):

| Who | What they give | Source |
|---|---|---|
| Bucentaure | "A midi, nous étions par les 36°8′ de latitude Nord, le cap Trafalgar me restant à l'E.-S.-E., distant quatre lieues" | Magendie, Desbrière annexes p. 179 (his second report, sent because the first was "pas bien correct, tant pour toutes les positions ...", p. 177 n.) |
| Prince (far astern in the lee column) | "At noon, Cape Trafalgar East 9 leagues ... Latitude observed, 36° 05′ N." | Logs ii 228–229 |
| Victory | "Cape Trafalgar at noon bore from the Victory about E. b. S. eighteen or twenty miles" | Nicolas vii 151 |
| Euryalus (on Victory's larboard quarter) | "Cape Trafalgar SE by E, about 5 leagues" | Logs ii 150 |
| Belleisle (2nd in the lee column) | "Cape Trafalgar, S.E. b. E. 5 leagues" | Nicolas vii 163 |
| Neptune (3rd in the weather column) | "the land about Trafalgar E by S ½ S 5 or 6 leagues" | Logs ii 232 |
| Polyphemus / Revenge (lee column) | "Cape Trafalgar E by S 6 or 7 leagues" / "E. b. S. 7 or 8 leagues" | Logs ii 293; Nicolas vii 201 |
| Defence, Swiftsure | "Cape Trafalgar ESE, 4 or 5 leagues" | Logs ii 262, 282 |
| Britannia | "Cape Trafalgar ESE 7 leagues" | Logs ii 211 |
| Defiance | "Land east 5 or 6 leagues" | Logs ii 253 |
| Ajax | "Cadiz bore NE 7 or 8 leagues" | Logs ii 286 |
| Phoebe | "San Sebastian N 22 E, distant 6 or 7 leagues" | Logs ii 307 |
| Furet (brig, allied) | "dans le S.-1/4 S.-O. de Cadix, distance 10 lieues, par les 36° de latitude N. et par 10° 55′ longitude O." | Demay, Desbrière annexes p. 174 (the longitude fits nothing; perhaps a misprint) |
| Hermione (frigate, allied) | 12:15, "neuf lieues dans le S.-S.-O. de Cadix" | Mahé, Desbrière annexes p. 243 |
| Major-général (allied staff) | "L'armée combinée se trouvant à environ trois lieues du cap Trafalgar qu'elle relevait à l'E.-S.-E." (during the approach) | Desbrière annexes p. 134 |

Soundings: Euryalus at 2.36 p.m. "Sounded in 50 fathoms" (Logs ii 152);
Victory after 5 p.m. "Wore ship and sounded in 32 fathoms, sandy bottom.
Stood to the southward ... Sounded from 19 to 13 fathoms" (Logs ii 185–186);
Defence at 6 p.m. "Cape Trafalgar ESE, 3 leagues. 22 fathoms" (Logs ii 262);
Phoebe at 8.45 p.m. "Sounded in 26 fathoms. Cape Trafalgar E by N, 5
leagues. Cadiz Light N ½ E, 22 miles" (Logs ii 308); James: "the ships were
then in 13 fathoms water, with the shoals of Trafalgar but a few miles to
leeward" (James iii 452).

### Modern estimates

- **Wikipedia** (en, "Battle of Trafalgar", infobox): `{{coord|36.25|N|6.20|W}}`,
  36° 15′ N 6° 12′ W — not 36° 17′ N 6° 15′ W. That point is 9 nmi WNW of the
  cape (16.5 km E, 12.9 km N of my origin), in 15 fathoms by EMODnet: about
  where the fleets were in the evening (Defence's 6 p.m. fix), not where they
  fought [modern: Wikipedia; EMODnet].
- **The 1913 Admiralty Committee** (Cd. 7120, with "a Report by Captain T.H.
  Tizard on the track of the British fleet" and the first plans drawn to scale)
  is not online that I could find (not on archive.org, HathiTrust refused a
  script; the 1913 RUSI Journal vol. 57 pp. 1504–1517 reprint is paywalled).
  **Not consulted**: it is the one source that would settle this section.

### The fixes worked out (`positions.mjs fixes`)

Corrected for variation, the noon fixes scatter over about 12 × 12 nmi. Three
groups:

1. **The E by S, 18–22 nmi group** (Victory per Nicolas, Neptune, Polyphemus,
   Revenge, Collingwood at daybreak): 36.12–36.13° N, 6.42–6.49° W. The
   Victory's noon fix falls 1.9 nmi west of the origin chosen below, where the
   model of section 5 puts her.
2. **The ESE / SE by E, 12–15 nmi group** (Magendie's bearing, Defence,
   Swiftsure, Euryalus, Belleisle): 36.19–36.24° N, 6.28–6.34° W.
3. **The latitudes and Cádiz bearings** (Magendie 36° 08′, Prince 36° 05′
   observed, Furet 36° 00′, Hermione 9 leagues SSW of Cádiz → 36.08° N):
   36.00–36.13° N.

### The origin I would use: 36° 08′ N, 6° 23′ W, the Bucentaure at noon

`ORIGIN = [-6.38333, 36.13333]`. It is 17.1 nmi from the Torre de Trafalgar,
the cape bearing 80° true (E by S by compass) from it; Cádiz (San Sebastián)
bears 6° true, 25 nmi.

Reasons:

- **Latitude**: two independent noon latitudes, one "observed": Magendie's
  36° 08′ for the Bucentaure and the Prince's 36° 05′ a few miles astern and to
  leeward of the lee column, i.e. south-west of the line's centre. I take
  Magendie's figure as it stands [inferred].
- **Bearing and distance of the cape**: E by S by compass at 17–19 nmi is what
  the Victory (Nicolas), Neptune and Polyphemus give, and what Collingwood
  gives at daybreak. The ESE / SE by E group at 12–15 nmi puts the line 3–5
  nmi closer to the cape and 4–6 nmi further north, in conflict with the
  latitudes.
- **Soundings**: the origin is in 35 fathoms (EMODnet 64 m); the Victory sounded
  32 fathoms, sandy bottom, after 5 p.m. near where she fought; the Euryalus's
  50 fathoms at 2.36 p.m. fits a frigate 2–4 nmi to windward. At the
  ESE-group position the sea is 18–20 fathoms, which no ship sounded until the
  evening drift [modern: EMODnet].
- **Evening**: from the origin the fleets drifted east-north-east on the
  westerly swell to the 6 p.m. fixes (Defence: cape ESE 3 leagues, 22 fathoms,
  14.7 km E and 6.2 km N of the origin), a drift of 8–9 nmi in 6 hours at
  under a knot and a half, plausible for dismasted ships on a swell and a
  wind freshening to WSW [inferred].

What it does not fit: the daybreak distance. If the allied fleet hardly moved
(as all the allied reports say, "pris par le calme"), the British began 10–12
nmi west of it, i.e. 27–29 nmi from the cape, not the "seven leagues" of
Collingwood and the Victory's log; and Villeneuve's "4 lieues" at daybreak
puts the allied body 5 nmi nearer the cape than the noon latitudes allow.
Distances to a low cape seen over the horizon were estimates; I trust
bearings, latitudes and soundings over them [inferred]. The uncertainty of the
origin is about ±4 nmi east–west and ±3 nmi north–south.

## 2. The fleets at the key times

### Daybreak (06:00–06:50)

- Distance and bearing: "the Enemy were observed also bearing E. by S.,
  between ten or twelve miles" (Victory; Nicolas vii 137); "six or seven miles
  to the eastward" (Collingwood); "the body of the enemy's fleet ESE 5 or 6
  miles. English fleet WSW" (Euryalus, then to windward of the allies, Logs ii
  149); Corbett: "The fleets were now bearing from one another about
  south-west and north-east, and some eight or nine miles apart" (p. 341),
  and later "The body of them bore from the flagship a little south of east,
  some nine miles away as estimated in the Victory's Log" (p. 359). The
  Victory's log at 8: "Body of the enemy's fleet E by S, 9 miles" (Logs ii 183).
- The British: at 4 a.m. "the British Fleet wore, and steered under easy sail
  N. by E., having the wind from the W.N.W." (Nicolas vii 137); in no order:
  "a confused mass of vessels 'in no particular order' stretching about
  south-east and north-west, with the two flagships near each other about the
  centre" (Corbett p. 341, from the French reports and Prigny's plan); the
  Royal Sovereign "must therefore have been little south of Victory" (Corbett
  p. 341 n.). 06:40 signals to form two columns and prepare for battle, 06:50
  to bear up (Nicolas vii 137; James iii 390).
- The allies: on the starboard tack heading south, forming the "ordre
  naturel": "J'ai fait signal ... à l'armée de former la ligne de bataille,
  tribord amures, ordre naturel" (Villeneuve, Desbrière annexes p. 129);
  "notre armée était à peu près sans ordre, mais dans un peloton assez ramassé"
  (Dumanoir, annexes p. 150). Order from the van (south end) on that tack, per
  James: Príncipe de Asturias, Achille, San Ildefonso, San Juan Nepomuceno,
  Berwick, Argonauta, Montañés, Argonaute, Swiftsure, Aigle, Bahama, Algésiras,
  Pluton, Monarca, Fougueux, Santa Ana, Indomptable, San Justo, Redoutable,
  San Leandro, Neptune, Bucentaure, Santísima Trinidad, Héros, San Agustín, San
  Francisco de Asís, Mont-Blanc, Duguay-Trouin, Formidable, Rayo, Intrépide,
  Scipion, Neptuno; "extending over a space, admitting a cable's length, or
  200 yards, to be betwixt each ship, of nearly five miles" (James iii 389,
  after a French account).

### The allied wear (about 08:00–10:00) and the crescent

- "the French admiral, at 8 h. 30 m. a.m., made the signal for his ships to
  wear together, and form the line in close order upon the larboard tack ...
  It was near 10 a.m. before the manoeuvre was completed; and then owing to the
  lightness of the wind, the partial flaws from off the land, the heavy
  ground-swell ... the Franco-Spanish line was very irregularly formed: so
  much so that, instead of being straight, it was curved or crescent-like; and
  ... For the most part, indeed, the ships were two, and in a few cases three,
  deep ... The ships, generally, were under topsails and topgallant-sails, with
  the main topsail shivering, and lay a point, or rather more, off the wind"
  (James iii 390–391). Montañés: "A las 8, hizo el general la señal de virar
  por redondo a un tiempo toda la escuadra" (Desbrière annexes p. 376); Mahé
  (Hermione): 8.15 (annexes p. 243); Villeneuve "says at 9.0" and the French
  abstract "as late as 11.0" for when the British were seen forming two lines
  (Corbett p. 376 n.).
- Collingwood: "it formed a crescent convexing to leeward ... Before the fire
  opened, every alternate Ship was about a cables length to windward of her
  second a-head and a-stern, forming a kind of double line" (Nicolas vii
  212–213).
- Corbett's reading: the wind "settled at about west ... the general
  alignment of the van half of the line was about north and south, but a
  little west of north in the extreme van as it is shown in all the French
  official plans. The rest of the fleet would have had an alignment curving
  gradually from the centre to almost south-west in the extreme rear" (p. 377);
  "The extremities of the allied fleet bore from each other roughly about
  north-north-east and south-south-west, with an increasing sag to leeward"
  (p. 376). Euryalus at noon: the enemy line "forming in one line from NNE to
  SSE" (Logs ii 150).
- **Which to draw**: Corbett's directions come from the logs, so by compass;
  corrected, the van half runs about north–south true (the extreme van to
  about 345° true), the centre bulges east (to leeward) by about half a mile
  from the chord, and the rear half curves to about 210° true. Chord van–rear
  4.8 nmi (James's "nearly five miles") [inferred].

### The British approach (06:50–12:00)

- Two columns, the weather (Nelson, Victory leading) to the north, the lee
  (Collingwood, Royal Sovereign) to the south; Collingwood's division as "an
  irregular bow-and-quarter line disposed steeply on his starboard quarter"
  (Corbett p. 375); Nelson's ships "coming into line from his larboard
  quarter" (p. 376).
- Distance between the columns: at about noon, when the Fougueux opened
  fire, the Royal Sovereign was "bearing from the Victory south-east, distant
  about two miles, and from her own second astern, the Belleisle, about west by
  south three quarters of a mile" (James, quoted in Nicolas vii 151); the
  model (section 5) has 1.1–1.4 nmi, the columns parallel about a mile apart,
  the Royal Sovereign drawing ahead.
- Distances to the line: "At 8, observed the British fleet forming their
  lines, the headmost ships from the enemy's centre 8 or 9 miles" (Euryalus,
  Logs ii 149); "At 11.0 we were about three miles from the enemy" (Lt. Browne
  of the Victory, Logs ii 197, quoted by Corbett p. 378 n.); Belleisle at noon
  "distant from the Enemy's Line three quarters of a mile ... Distance from the
  Royal Sovereign two cables' length" (Nicolas vii 163).
- Speeds: "though all possible sail was set, our Ships did not advance at a
  greater rate than a mile and a half an hour" (Nicolas vii 151); "scarcely
  going, with studding-sails set, three knots an hour" (James iii 391); "The
  fastest ships were doing a little over three knots, the slower ones about
  two" (Corbett p. 378 n., from the logs). The Victory's log, hourly (knots
  and fathoms, 8 fathoms to the knot): 1 a.m. 2¾ WSW; 2 a.m. 2¾ SW; 3–4 a.m.
  3 and 2½; 5–6 a.m. 3, N by E; 7 a.m. 3, ENE; 8–11 a.m. 3, E by N; noon
  2½ (Logs ii 183–184, read from the page image; the OCR text garbles the
  table). Log speeds through the water overstate the run made good in a swell;
  the model uses 1.9 kn made good for the Victory and 2.1 kn for the Royal
  Sovereign [inferred: the speed that brings each from the daybreak distance
  to the line by the break].
- Courses by compass from the logs (Corbett p. 379 n.): lee column Tonnant
  E by S throughout; Revenge E by N then E; Swiftsure NE, NE by E, ENE, then
  ESE at 11; Dreadnought ENE, E by N, then E by S ½ S; Prince E, E by N, ENE,
  E; Royal Sovereign S 80 E throughout. Weather column: Victory ENE at 7, E by N
  from 8; Neptune NE by E then E ½ N; Conqueror E ½ S; Orion E by N, E, E by S,
  E by S ½ S, ESE at noon; Spartiate NE by E; Britannia E then ESE. Corrected:
  the lee column about 70–90° true, the weather column about 45–70°, turning
  to 80–90° in the last hour.
- The Victory's target: "Still standing for the enemy's van" (Victory's log,
  Logs ii 183); at 11.40 "I intend to push or go through the end of the
  enemy's line to prevent them from getting into Cadiz" (Euryalus, Logs ii
  149); James: "induced Lord Nelson to steer a trifle more to the northward"
  (iii 392). Corbett: "He was still steering steadily for the centre just
  ahead of the Santísima Trinidad" and "Of Nelson's alleged feint on the van of
  the line there is really no evidence whatever except that of Codrington"
  (p. 379 and n.). Against Corbett, Dumanoir: "A midi 1/4, la colonne ennemie
  du Nord engagea avec notre avant-garde ... une canonnade eut lieu pendant
  40 minutes, mais l'ennemi, trouvant probablement notre ligne trop serrée,
  laissa venir sur tribord et fut couper au centre, en arrière de notre amiral"
  (Desbrière annexes p. 150), and Prigny's plan, panel 2, "About 11.30. Nelson
  steering to pass ahead of S. Trinidad and his subsequent turn to starboard"
  (Corbett facing p. 360). **Draw**: the Victory heading for just ahead of the
  Santísima Trinidad, under fire from the van and centre, then turning to
  starboard (about 80° true) and running down the line to pass under the
  Bucentaure's stern. Not a feint at the head of the van [inferred: Corbett,
  Prigny and Dumanoir agree on this much].

### Breaking the line

- Collingwood: the Royal Sovereign "cut the Enemy's Line astern of a Spanish
  three-decked Ship, bearing a Rear-Admiral's flag" (Belleisle, 0.4 p.m.,
  Nicolas vii 163); James: "close astern of the Santa-Ana" (iii, Nicolas vii
  152). The Santa Ana was **16th from the rear**, i.e. **18th from the van**
  after the wear, in James's order (iii 389) — not 15th/16th from the van.
  Victory's log: "At 11.30, the enemy commenced firing on the Royal Sovereign.
  At 11.40, the Royal Sovereign commenced firing on the enemy" (Logs ii
  183–184); Euryalus: 12.15 enemy opened, 12.22 broke through (Logs ii 150);
  Belleisle 0.4; Phoebe 12.5 (Logs ii 141–142).
- Nelson: the Victory "At 20 minutes past 12, in attempting to pass through
  the enemy's line, fell on board of the 10th and 11th ships of the enemy's
  line" (Victory's log, Logs ii 184); the logs vary "from 12.4 to 12.59"
  (Nicolas vii 157 n.); James follows Spartiate's 12.59. In James's order the
  Bucentaure is 12th from the van and the Santísima Trinidad 11th; the
  Victory raked the Bucentaure's stern and fell aboard the Redoutable
  [modern: James iii; the chronology note fixes the time]. The model puts the
  break at 12:45 (anything 12:20–13:00 moves only the Victory's speed).

### Dumanoir's van (about 14:30–17:00)

- "It was at about 2 h. 30 m. p.m. that the whole of the Franco-Spanish van
  ... began to put about, some by staying, others by wearing ... The
  Formidable, and one or two of the other ships, had to employ their boats to
  tow themselves round ... When the 10 ships did at length get on the
  starboard tack, five (four French and one Spanish), under Rear-admiral
  Dumanoir, hauled their wind, and the remaining five kept away, as if to join
  Admiral Gravina" (James iii 432–433). Logs vary 2.57 to 3.30 (Nicolas vii
  248 n. 6); Victory's log: "At 3.10, observed four sail of the enemy's van
  tack and stood along our line to windward" (Logs ii 185); Euryalus at 2.34:
  "Observed 9 of the enemy's van wear and stand down towards the centre"
  (Logs ii 151). Dumanoir: "je commençai moi-même, le premier, ce mouvement à
  l'aide d'un canot à la mer" (annexes p. 151).
- Prigny's plan, panels 4–7 (Corbett facing p. 360): 2.30 "Dumanoir
  wearing"; 3.0; 3.30 "Dumanoir's attempt on the rear" with his track passing
  south along the west (windward) side of the mêlée; 4.0 "Retreat of Gravina &
  Dumanoir. The Neptuno isolated", Dumanoir's ships going off SSW on the left,
  Gravina's group to the north-east on the right.

### About 17:00

- "At 4.15 ... 14 sail of the enemy standing towards Cadiz, and 3 sail of the
  enemy standing to the southward" (Victory, Logs ii 185); "At 5 ... of the
  enemy's van and ... of their rear bore up and made all sail to the northward"
  (Euryalus, Logs ii 153); "At half-past 5, the ships of the combined fleets
  that were not taken or destroyed bore up and sailed large to NE, being 10 of
  the line, 2 frigates, and 2 brigs" (Swiftsure, Logs ii 282–283); "At 6, four
  of the French line-of-battle ships retreating to windward with their
  starboard tacks on board, and 14 Spanish to leeward" (Naiad, Logs ii 304);
  Achille blew up 5.10–5.20 (Euryalus, Belleisle).
- Evening fixes (corrected; `positions.mjs fixes`): Achille 5 p.m. cape E by S
  4 leagues; Neptune 5.30 SE by E 4 leagues; Defence 6 p.m. ESE 3 leagues, 22
  fathoms; Euryalus 6.15 "SE by E about 8 miles"; Naiad 6 p.m. "E by S, about
  10 miles"; Mars 8 p.m. ESE 4 leagues. They cluster 5–9 nmi east of the
  origin: the mass drifted east-north-east after 15:00 [inferred].

## 3. The plans

| Plan | Where I saw it | What it shows | Scale | Ships named |
|---|---|---|---|---|
| **Prigny** (Villeneuve's chief of staff; "also adopted by Dumanoir"), Archives de la Marine BB4 232 | Corbett facing p. 360, after Desbrière (page image checked: `cu31924027923410` leaf 400) | 7 panels: 06:30 (allied line N–S, British in two loose masses to the west), 11:30, 12:30, 2:30, 3:00, 3:30, 4:00; each with a north arrow | **none** | few (S. Trinidad; Neptuno in note) |
| **Magendie** (Bucentaure), BB4 237, two positions: "Première position de l'armée anglaise au petit jour" and "Deuxième position ... à 9 heures du matin. L'amiral Villeneuve a fait former à la même heure l'armée sur l'ordre renversé bâbord amures" | Desbrière (OCR only: plan not viewed) | the approach | not seen | allied ships named |
| **Dumanoir's figures 1–4** | Desbrière annexes pp. 149–151 (text only) | daybreak; the two columns heading for the van centre and rear head; the Northern column cutting astern of the admiral; his wear | not seen | |
| **Lucas** (Redoutable), **Epron** (Argonaute, "A 7 heures du matin"), and one "from the archives of the Captain-General of Cadiz" | Desbrière (not viewed) | Corbett: Epron's and the Cádiz plan "make Collingwood's attack practically parallel ... so fanciful in other particulars" (p. 452 n.) | | |
| **Naval Chronicle** vol. XIV p. 495 (31 Dec. 1805), "At daylight", "At 9 o'clock", "At 12 o'clock at noon"; "vouched to be correct by Admiral Villeneuve" | described by Corbett pp. 450–451; reproduced in Newbolt, *Year of Trafalgar* p. 98 and Desbrière | columns "almost vertical to the enemy's line, but slightly converging" | | British and allied, with errors in the allied order (Corbett) |
| **Craig** (Orme, 9 Jan. 1806), noon only, "certified ... by the Flag-officers of the Euryalus and Admiral Villeneuve" | described by Corbett pp. 450–452 | "the most authentic plan we have" (Corbett) | | |
| **Harbin** MS (Corbett's frontispiece) | not viewed | the only plan with Collingwood's line of bearing | | |
| **Nicolas** vol. VII p. 301 | not viewed | Gravina's squadron prolonging the rear | | |
| **1913 Admiralty Committee** (Tizard) | not found online | the first plans to scale (Spectator review, 25 Oct. 1913, per search snippet) | to scale | |
| **Spanish**: Marliani's *Combate de Trafalgar* (Madrid 1850) had a chart drawn for it by the Ministry ("fece anche appositamente disegnare una carta del combattimento": Marliani 1867, preface); Museo Naval | not found online | | | |

**How far they disagree**: none of the period plans has a scale or a
position on the chart; they are diagrams. They agree on: an allied line
roughly N–S with a crescent bulging east and ships doubled; two British
columns from the west, the northern one at the centre/van boundary
(S. Trinidad–Bucentaure), the southern at the rear of the centre (Santa
Ana); Gravina's squadron trailing at or doubling the rear. They differ on how
nearly perpendicular the columns were (Epron and the Cádiz plan: nearly
parallel) and on Nelson's track (Prigny: steering ahead of S. Trinidad then
turning to starboard). Prigny's panels give proportions only: in panel 2 the
columns at the line are about a quarter of the line's length apart, which with
a 5 nmi line is 1.2 nmi, matching the model [inferred, measured roughly on the
page image]. Whether their north arrows are true or magnetic is not stated; if
magnetic, Prigny's N–S line would be N 20° W true, which is Corbett's "a
little west of north in the extreme van" taken too far [inferred].

## 4. Headings and speeds of each body

Directions true (compass − 20°); speeds made good.

| Time | Allied line | Weather column (Victory) | Lee column (Royal Sovereign) |
|---|---|---|---|
| 04:00–06:50 | S (about 170°), starboard tack, forming, under 1 kn | N by E by compass = 351°, 2 kn | same |
| 06:50–08:00 | still S, under 1 kn | bears up: ENE by compass = 47°, then 59° | S 80 E by compass = 80° at first (Corbett p. 363 n.) |
| 08:00–10:00 | wearing together, ships turning in their places; about 0 | 59–70°, 1.9 kn | 70–80°, 2.1 kn |
| 10:00–12:00 | heads N (about 350–360°), topsails, main topsail shivering, "lay a point, or rather more, off the wind"; under 1 kn, falling to leeward on the swell | 70°, 1.9 kn | 70–80°, 2.1 kn, studding sails at 11 |
| 12:00–12:15 | near stopped | 70°, 2.4 kn | breaks at 12:10 |
| 12:15–12:45 | | turns to about 80° true, 2.4 kn, breaks at 12:45 | in the mêlée |
| 13:00–15:00 | mêlée drifting ENE, about 0.5–1 kn | | |
| 14:30–17:00 | van wears, Dumanoir's ships S then SSW (190–200°), 1.5–2 kn | | |
| 16:30–18:00 | Gravina's ships NE (about 40°), 2–3 kn, for Cádiz | | |

The model uses one course, 70° true, for both columns. Strictly the logs
make the weather column steer more northerly than the lee column (59° against
80° true), which would put the Victory south of the Royal Sovereign at 06:50
if both met the line where they did; Corbett has them "converging slightly"
(p. 376); so I make them parallel, about a mile apart, the lee column's ships
spreading on Collingwood's starboard quarter [inferred].

## 5. Anchor points

From `node research/positions.mjs anchors` (model in `research/anchors.mjs`;
nmi and metres east/north of the origin; depth from EMODnet). The allied line
at noon: ship centres along a crescent, van to the north; lay the other ships
between the named ones at about 0.16 nmi (300 m) spacing (a cable plus a ship's
length plus slack), doubling some in the centre and rear (Collingwood:
"every alternate Ship was about a cables length to windward").

| Time | What | x nmi | y nmi | x m (E) | y m (N) | lon | lat | depth m (fm) |
|---|---|---|---|---|---|---|---|---|
| 06:00 | Victory (head of the weather column), course N by E by compass | -10.91 | -5.24 | -20205 | -9704 | -6.6078 | 36.0459 | 450 (246) |
| 06:00 | Royal Sovereign (head of the lee column) | -10.64 | -6.35 | -19705 | -11760 | -6.6023 | 36.0273 | 469 (257) |
| 06:00 | Allied centre (body of the fleet), heading about S on the starboard tack | -0.80 | -0.50 | -1482 | -926 | -6.3998 | 36.1250 | 75 (41) |
| 06:50 | Victory bears up | -11.12 | -3.86 | -20594 | -7149 | -6.6121 | 36.0689 | 420 (230) |
| 06:50 | Royal Sovereign bears up | -10.86 | -4.97 | -20113 | -9204 | -6.6068 | 36.0504 | 440 (241) |
| 09:00 | Victory | -7.26 | -2.45 | -13446 | -4537 | -6.5327 | 36.0924 | 182 (99) |
| 09:00 | Royal Sovereign | -6.58 | -3.41 | -12186 | -6315 | -6.5187 | 36.0764 | 171 (94) |
| 11:00 | Victory | -3.68 | -1.15 | -6815 | -2130 | -6.4590 | 36.1141 | 100 (55) |
| 11:00 | Royal Sovereign | -2.64 | -1.97 | -4889 | -3648 | -6.4377 | 36.1005 | 92 (50) |
| 12:00 | Victory | -1.90 | -0.50 | -3519 | -926 | -6.4224 | 36.1250 | 86 (47) |
| 12:00 | Royal Sovereign | -0.66 | -1.26 | -1222 | -2334 | -6.3969 | 36.1123 | 77 (42) |
| 12:00 | Neptuno (van, 1st) | -0.35 | 1.95 | -648 | 3611 | -6.3905 | 36.1659 | 63 (35) |
| 12:00 | Formidable (Dumanoir, 4th) | -0.22 | 1.50 | -407 | 2778 | -6.3879 | 36.1584 | 64 (35) |
| 12:00 | Santísima Trinidad (11th) | -0.01 | 0.16 | -19 | 296 | -6.3835 | 36.1360 | 64 (35) |
| 12:00 | Bucentaure (Villeneuve, 12th) | 0.00 | 0.00 | 0 | 0 | -6.3833 | 36.1333 | 64 (35) |
| 12:00 | Redoutable (13th) | 0.00 | -0.17 | 0 | -315 | -6.3833 | 36.1305 | 64 (35) |
| 12:00 | Santa Ana (Álava, 18th) | -0.08 | -0.98 | -148 | -1815 | -6.3850 | 36.1170 | 70 (38) |
| 12:00 | Fougueux (19th) | -0.15 | -1.14 | -278 | -2111 | -6.3864 | 36.1143 | 71 (39) |
| 12:00 | Algésiras (Magon, 22nd) | -0.40 | -1.65 | -741 | -3056 | -6.3916 | 36.1058 | 77 (42) |
| 12:00 | Príncipe de Asturias (Gravina, 33rd) | -1.10 | -2.75 | -2037 | -5093 | -6.4060 | 36.0874 | 90 (49) |
| 12:10 | Royal Sovereign breaks the line astern of the Santa Ana | -0.10 | -1.05 | -185 | -1945 | -6.3854 | 36.1158 | 70 (38) |
| 12:15 | Victory turns to starboard | -1.34 | -0.30 | -2482 | -556 | -6.4109 | 36.1283 | 80 (44) |
| 12:30 | Victory | -0.75 | -0.19 | -1389 | -352 | -6.3988 | 36.1302 | 73 (40) |
| 12:45 | Victory breaks the line astern of the Bucentaure (12:20-13:00 in the sources) | 0.02 | -0.04 | 37 | -74 | -6.3829 | 36.1327 | 64 (35) |
| 14:30 | Allied van (Formidable) begins to wear | 0.10 | 1.90 | 185 | 3519 | -6.3813 | 36.1650 | 60 (33) |
| 15:30 | Dumanoir's ships passing to windward of the centre | -1.00 | 0.60 | -1852 | 1111 | -6.4039 | 36.1433 | 75 (41) |
| 17:00 | Dumanoir's four ships, standing SSW on the starboard tack | -1.90 | -2.30 | -3519 | -4260 | -6.4224 | 36.0949 | 92 (50) |
| 17:00 | Gravina's ships (about 11 sail) running NE for Cádiz | 1.80 | 0.60 | 3334 | 1111 | -6.3463 | 36.1433 | 46 (25) |
| 17:00 | The mass of prizes and British ships (centre) | 0.40 | -0.50 | 741 | -926 | -6.3751 | 36.1250 | 59 (32) |
| 18:00 | Defence by her log: Cape Trafalgar ESE 3 leagues, 22 fathoms (corrected bearing) | 7.94 | 3.36 | 14711 | 6221 | -6.2199 | 36.1894 | 31 (17) |

Where the columns' tails are at noon: the weather column strung back along
250° true behind the Victory, its last ships (Minotaur, Spartiate) about 3
nmi astern, the Africa apart to the north coming down past the allied van
(Euryalus, Logs ii 150–151); the lee column on Collingwood's starboard
quarter, its tail (Prince, Dreadnought, Defiance, Thunderer) 3–4 nmi to the
south-west, about (-3.6, -3.2) nmi [inferred from Corbett p. 375 and the
Prince's latitude].

How the model was fixed: the noon line from section 2 round the origin; the
Royal Sovereign 0.6 nmi short of the Santa Ana's stern at noon (Belleisle's
"three quarters of a mile"); the Victory 2 nmi short of the line ahead of the
Santísima Trinidad (the corrected Nicolas fix puts her 1.9 nmi west of the
origin); both back along 70° at their speeds to 06:50, and along 351° to
06:00. Check at daybreak: the allied centre then bears 73° true (E by
compass) 11 nmi from the Victory, against "E by S, 10 or 12 miles" (Victory)
and "east to east-south-east" (Nelson's diary): within a point [inferred].

## 6. Open doubts

- The **1913 Admiralty Committee report and Tizard's track** were not found
  online; they would test every number in sections 1 and 5.
- **Daybreak distance from the cape**: the model starts the British 27–29 nmi
  from the cape, against "seven leagues" in Collingwood and the Victory's log
  (section 1).
- **Variation**: corrected throughout; a log kept in true bearings would move
  that ship's fix by 20°, i.e. 5–7 nmi at these distances.
- **The allied fleet's movement from 06:00 to noon** is taken as small; if it
  stood south for two hours at 1–2 kn before wearing and north for two hours
  after, it nearly cancels, but the evidence is thin.
- **Courses of the two columns**: logs make them diverge, Corbett converge;
  the model makes them parallel.
- **Clock times of the breaks** (12:10 and 12:45 here) are for the chronology
  note; they shift the British points along their tracks, not the tracks.
- **Fractions in the Pilot 1913 OCR** for the shoals (topography.md) to be
  checked on the page images.
