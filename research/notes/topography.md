# The coast off Trafalgar, 21 October 1805

What the land and the sea floor were like within about 40 km of the battle,
for drawing `terrain` in `battle.yaml`: the cape and its tombolo, the towers,
the shoals, the coast from Cádiz to Tarifa, the towns as they were in 1805,
what has changed since, and which data to draw the coast and the depths from.
Every coordinate is `[lon, lat]` (WGS 84). Positions in metres are east and
north of the battle's origin, 36° 08′ N 6° 23′ W (`[-6.38333, 36.13333]`,
the Bucentaure at noon: notes/positions.md, section 1), from
`node research/positions.mjs xy lon,lat`.

Sources are marked **[attested: author, work, place]** (a participant, a
contemporary, or a period pilot book), **[modern: who, work, place]**, or
**[inferred]** (my reasoning, with the reason). "Pilot 1913" is the
Admiralty's *Mediterranean Pilot*, vol. I, 5th ed. (1913), which describes
the coast from Cape Trafalgar eastward from surveys of the 19th century; it is
Crown copyright long expired. Its bearings are true; its own chart notes
"Var. 14° 50′ W." for 1913. Downloads are in `research/downloads/`
(`fetch.d/topography.sh` fetches them again).

Ships, people, times and weather are in the other notes; where the fleets were
is in `positions.md`. This note places the land and the sea floor.

## Files

| File | What |
|---|---|
| `research/positions.mjs` | Flat frame round the origin (`xy`, `ll`), depths and heights at points (`at`), the landmarks checked against GLO-30 (`coast`), the fixes and the anchors of positions.md |
| `research/anchors.mjs` | The anchor model of positions.md, section 5 |
| `downloads/emodnet-bathy.tif` | EMODnet Bathymetry DTM, mean depth, 35.95–36.70° N, 6.75–5.55° W, 1/16′ (about 115 × 95 m), float32 heights (negative below the sea) |
| `../.terrain-cache/Copernicus_DSM_COG_10_N36_00_W00{6,7}_00_DEM.tif` | GLO-30 land heights, the two tiles that cover Cádiz to Tarifa (the cache `tools/terrain.mjs` reads) |
| `downloads/topo-wikidata.json` | Wikidata items of the places (coordinates, CC0) |
| `downloads/topo-wp-*.wikitext` | Spanish Wikipedia articles on the cape, the towers, the towns |
| `downloads/ia-1913medpilotvol1ed5.txt` | The Pilot 1913 (OCR) |
| `queries/osm-trafalgar-{places,coastline}.overpassql` → `downloads/osm-trafalgar-*.json` | OpenStreetMap places, towers, shoals and the coastline ways in 35.95–36.70° N, 6.75–5.55° W (Overpass was overloaded while this was written: see "Coastline") |

## 1. Cape Trafalgar

- **The cape is a low islet tied to the land by a double sand tombolo.**
  "a small sandy peninsula scarcely 50 feet above high water. The isthmus,
  which unites the peninsula to the continent, is also low and sandy, so that
  the cape appears at a short distance from the north-west or south-east, like
  an island" [attested: Pilot 1913, p. 80]. "un pequeño islote ... unido al
  continente por un doble tómbolo de arena" [modern: es.wikipedia, "Cabo de
  Trafalgar", Ubicación]. GLO-30 gives 6–16 m on the islet; the islet is
  about 600 m across and the tombolo about 500 m long, with Los Caños de Meca
  beach on its east side and Zahora beach on its west [inferred from GLO-30 and
  the Wikidata positions; draw the outline from the coastline data, section 5].
- **Torre de Trafalgar**, the 16th-century watch tower on the islet, stood in
  1805: "Junto al faro se encuentran los restos de la torre vigía de
  Trafalgar, una de las torres de vigilancia costera ordenadas por Felipe II en
  el siglo XVI" [modern: es.wikipedia, "Cabo de Trafalgar", Patrimonio].
  `[-6.03555, 36.18309]` (Wikidata Q16641688) → (31,305 m E, 5,521 m N).
  This is the "Cape Trafalgar" the logs take bearings of; I use this point for
  the cape in positions.mjs [inferred].
- **The lighthouse is later and must not be drawn**: "El faro de Cabo
  Trafalgar es un faro levantado en 1860 muy próximo a la torre almenara del
  mismo nombre"; designed by Eduardo Saavedra in 1857, 34 m [modern:
  es.wikipedia, "Faro de Trafalgar", Historia]. The Pilot 1913 describes it as
  "a white and red conical tower, 113 feet in height ... at an elevation of
  170 feet above high water" [attested: Pilot 1913, p. 80]. In 1805 there was
  no light on the cape; the nearest lights were Cádiz (San Sebastián) and
  Tarifa [inferred: none of the logs mentions a Trafalgar light, and Phoebe at
  20:45 takes "Cadiz Light" (Logs ii 308)].
- The cape's Arabic name: "Taraf al-Ghar ... o bien ... Taraf al-Gharb"
  [modern: es.wikipedia, "Cabo de Trafalgar", Toponimia]; "named by the
  Romans, Promontorium Junonis" [attested: Pilot 1913, p. 80]. Not needed on
  the map.

## 2. The heights behind the cape: Meca, Tajo, Vejer

Seen from the fleets, the land was the tableland behind the cape, not the
cape itself, which is too low to be seen from more than about 18 nautical
miles [inferred: horizon from a 20 m eye about 9.3 nmi plus 9.3 nmi for a
20 m cape; the Meca ridge at 160–195 m is visible from about 37 nmi]. The logs'
"land about Trafalgar" (Neptune, Logs ii 232) and "the land of Trafalgar"
(Naiad, Logs ii 304) are likely these heights.

- **Altos de Meca**: "a level ridge 558 feet above high water ... which rises
  almost abruptly eastward of the cape at a short distance from it, and
  extends to Patria hills" [attested: Pilot 1913, p. 81]. GLO-30's highest
  point on it is 195 m at `[-5.9770, 36.2275]` [modern: GLO-30, by
  `positions.mjs at`].
- **Torre de Meca**: `[-6.01371, 36.19457]` (Wikidata Q97618836), 162 m by
  GLO-30; "a una altitud de 164 metros" [modern: es.wikipedia, "Torre de
  Meca"]. The Pilot: "about 1¼ miles 57° true from Cape Trafalgar lighthouse,
  is the round white and conspicuous tower of Meca, 570 feet above high water"
  [attested: Pilot 1913, p. 81]. **Doubt about its date**: es.wikipedia says
  "La torre de Meca, por su parte, se erigió siglos más tarde, en 1820", but
  Phoebe's log on 21 October 1805 has "At 6, Mecca Tower E by S ½ S" [attested:
  Logs ii 308], and Montañés on 20 October took "Punta de Meca al N.-E."
  [attested: Montañés's diary, Desbrière annexes p. 373]. Some tower or mark
  stood at Meca in 1805; I would draw the tower, as Phoebe saw one [inferred],
  and say in the notes that the present tower may be a rebuilding of 1820.
- **Torre del Tajo**, on the cliff east of Caños de Meca, built 1585–1588:
  "construido = 1585 - 1588", "al borde de un acantilado de cien metros de
  altura" [modern: es.wikipedia, "Torre del Tajo"]. `[-5.97283, 36.17876]`
  (Wikidata Q113368038) → (36,950 m E, 5,041 m N). "at 3 miles from the cape,
  is Torre Tajo, 150 feet above high water" [attested: Pilot 1913, p. 83].
  Standing in 1805.
- **Vejer de la Frontera** on its hill: "situated 5¼ miles north-eastward
  from Cape Trafalgar. The town being hidden behind the high lands of Meca and
  Patria, can only be seen from Barbate bay, but the windmills on a hill, 722
  feet above high water ... are visible from other directions" [attested:
  Pilot 1913, p. 81]. Not visible from the fleets.
- **Cabo Roche** with the Torre de Roche, between Conil and Sancti Petri:
  `[-6.13583, 36.29333]` (Wikidata Q5637792) → (22,278 m E, 17,753 m N).
  Its lighthouse (Faro de Roche) is modern [inferred: not checked; leave the
  light out].
- **Torre de Castilnovo**, the watch tower by Conil: `[-6.08048, 36.25386]`
  (Wikidata Q43133921).

## 3. The shoals of Trafalgar

The logs and James speak of the "shoals of Trafalgar" (and "of San-Pedro")
as the danger to leeward in the evening: "it had brought the shoals of
San-Pedro and Trafalgar under the lee of both fleets" [attested: James iii
392]; "the ships were then in 13 fathoms water, with the shoals of Trafalgar
but a few miles to leeward" [attested: James iii 452]; Defiance at 9 p.m.
"being near the shoals of Trafalgar, cut the cable and made sail" [attested:
Logs ii 254]. The Pilot 1913 places them (true bearings from the lighthouse,
which stands about 60 m east of the old tower):

| Shoal | Pilot 1913, p. 81-82 | Position worked out | x, y m | Depth |
|---|---|---|---|---|
| La Aceitera | "a rocky and dangerous shoal, lies on the west side of Cape Trafalgar, and is 1½ miles in length, north-west and south-east, with from 3 to 27 feet water, over rocky bottom. From the depth of 5 fathoms, at its north extreme, the lighthouse ... bears 85° true, distance 1⅘ miles; and from a depth of 5 fathoms on its south extreme, the lighthouse bears about 41° true" ("Lat. 36° 11′ N., Long. 6° 4′ W.") | N end `[-6.0725, 36.1805]`, S end about `[-6.057, 36.163]` | (28,000, 5,200) to (29,400, 3,300) | 3–27 ft (1–8 m) |
| The ridge to the cape | "connected with Cape Trafalgar by a rocky ridge about a quarter of a mile wide ... No vessel should pass between La Aceitera and the cape, as over the rocky ridge there is a race" | between the two | | 2½ fathoms and less |
| Placer de Meca | "rocky ... with from 2½ to 5 fathoms water over it, extends 1½ miles in a north-north-west and south-south-east direction. From the north-west end ... Cape Trafalgar lighthouse is in line with Torre Tajo, bearing 94° true, distant 3¼ miles; and from the south-east end, the lighthouse bears 78° true, distant 2½ miles" | NW end about `[-6.102, 36.187]`, SE end about `[-6.086, 36.174]` | (25,500, 6,000) to (26,900, 4,500) | 4–9 m |
| Trafalgar or Phare bank | "Lat. 36° 8′ N., Long. 6° 7′ W. ... a rocky patch, on which are from 7 to 10 fathoms water. From its centre the lighthouse is in line with Torre Meca, bearing 56° true, distant 4⅓ miles" | about `[-6.113, 36.141]` | (24,100, 850) | 13–18 m |
| Little Phare or Hoyo bank | "lies 247° true, distant 15 miles from the cape ... a depth of 9 fathoms, over rock covered with sand, with 12 to 26 fathoms round it" | about `[-6.320, 36.085]` | (5,700, -5,400) | 16 m |

The fractions are partly unreadable in the OCR ("1,8;", "4,4,", "3}"); I read
them as above and they should be checked on the page images before drawing
[inferred]. EMODnet agrees in kind: 11 fathoms (20 m) at the Little Phare
position and less than 5 m on La Aceitera [modern: EMODnet, by
`positions.mjs at`]. **Little Phare bank lies about 3 nmi south-east of the
allied rear at noon** (positions.md), inside the battle frame: worth drawing
as a depth contour, not as a named danger, as no 1805 source names it there
[inferred].

The sea floor beyond: "Northward of Trafalgar, from the line of 100 fathoms
to within 7 miles of the land, the soundings decrease gradually to 25
fathoms, south-westward of the cape, towards Trafalgar or Phare bank and La
Aceitera shoal, the depths shoal more rapidly" and "Between Cadiz and Cape
Trafalgar, at 20 miles from the coast, a depth of 100 fathoms is obtained,
the bottom being ... sand and shell, between that place and Trafalgar; and
coarse sand and gravel, mixed with rocky substances, as Trafalgar is
approached" [attested: Pilot 1913, chap. I, "Depths off-shore, westward of
Gibraltar strait"]. EMODnet shows the same: a broad shelf of 15–25 fathoms
reaching about 15 nmi west of the cape at 36.1–36.3° N, then a slope to 50
fathoms at about 6.42–6.45° W and to 100 fathoms and more west of 6.55° W
[modern: EMODnet]. The battle (positions.md) was fought on the outer part of
that shelf in about 30–45 fathoms.

## 4. The coast from Cádiz to Tarifa, and the towns in 1805

Positions from Wikidata (CC0, `downloads/topo-wikidata.json`); metres from
the origin. Populations: es.wikipedia's census charts begin at 1842; the
nearest figures to 1805 are given and marked as such.

| Place | `[lon, lat]` | x, y m | In 1805 |
|---|---|---|---|
| Cádiz (city) | `[-6.29750, 36.53500]` | (7,700, 44,600) | The fleet's port, walled city on the end of its island. "En el censo de 1787 la ciudad alcanzaba los 71080 habitantes" [modern: es.wikipedia, "Cádiz"]. About 70,000 in 1805 [inferred: the yellow fever of 1800 lies between; not checked]. |
| Castillo de San Sebastián, Cádiz | `[-6.31598, 36.52825]` | (6,060, 43,800) | The fort and tower light at the west end of Cádiz: the logs' "Cadiz light", "St. Sebastian", "Tour de Saint-Sébastien" [attested: Phoebe, Logs ii 308; Euryalus, Logs ii 147; Montañés, Desbrière annexes p. 373] |
| San Fernando (Isla de León) | `[-6.20097, 36.46661]` | (16,400, 37,000) | "Villa de la Real Isla de León" from 1766 [modern: es.wikipedia, "San Fernando (Cádiz)"]; 9,729 in 1842 [modern: same, census chart]. The name San Fernando dates from 1813 [inferred: not checked; call it Isla de León on the map] |
| Castillo de Sancti Petri | `[-6.22007, 36.37975]` | (14,700, 27,300) | The fort on its islet at the mouth of the Sancti Petri channel [modern: Wikidata Q5050413] |
| Chiclana de la Frontera | `[-6.15000, 36.41667]` | (21,000, 31,400) | Town inland of the marshes; 9,144 in 1842 [modern: es.wikipedia, "Chiclana de la Frontera", census chart] |
| Cabo Roche | `[-6.13583, 36.29333]` | (22,300, 17,800) | Cliffed point with a watch tower [inferred] |
| Conil de la Frontera | `[-6.08770, 36.27559]` | (26,600, 15,800) | Small town on the shore, with the Torre de Guzmán; 3,542 in 1842 [modern: es.wikipedia, "Conil de la Frontera", census chart] |
| Torre de Castilnovo | `[-6.08048, 36.25386]` | (27,300, 13,400) | Watch tower south of Conil |
| Cape Trafalgar (Torre de Trafalgar) | `[-6.03555, 36.18309]` | (31,300, 5,500) | Section 1 |
| Los Caños de Meca | `[-6.01139, 36.18583]` | (33,500, 5,800) | No village in 1805 worth drawing: es.wikipedia's Vejer article calls it "antigua localidad perteneciente a Vejer" [modern: es.wikipedia, "Vejer de la Frontera"]; the Pilot 1913 knows only "a small white guard-house" and "the little cove of Varadero de Meca, where there is convenient landing" [attested: Pilot 1913, p. 83]. Draw none [inferred] |
| Torre de Meca | `[-6.01371, 36.19457]` | (33,300, 6,800) | Section 2 |
| Torre del Tajo | `[-5.97283, 36.17876]` | (37,000, 5,000) | Section 2 |
| Vejer de la Frontera | `[-5.96333, 36.25222]` | (37,800, 13,200) | Hill town, the seat of the district (Barbate and Caños belonged to it until 1938); 8,360 in 1842 [modern: es.wikipedia, "Vejer de la Frontera", census chart] |
| Barbate | `[-5.92010, 36.18997]` | (41,700, 6,300) | A fishing and tunny (almadraba) hamlet of Vejer by the river mouth. Even in 1913: "The village of the same name (with about 250 inhabitants) stands on the right bank, about three-quarters of a mile from the entrance" [attested: Pilot 1913, p. 83]; "La localidad se independizó de Vejer de la Frontera el 11 de marzo de 1938"; growth came with the Romeu family's almadrabas at the end of the 19th century [modern: es.wikipedia, "Barbate"]. Draw a handful of houses at most, or none [inferred]. The Castillo de Santiago by the river mouth is "actualmente desaparecido" [modern: same]; whether it stood in 1805 I have not found |
| Río Barbate and its marshes | mouth about `[-5.935, 36.183]` | (40,300, 5,500) | "falls into the sea between low sandy banks; there are 3½ feet over the bar at low water" [attested: Pilot 1913, p. 83] |
| Zahara de los Atunes | `[-5.84583, 36.13611]` | (48,400, 300) | Almadraba hamlet [modern: Wikidata Q140523] |
| Faro de Camarinal (Torre de Gracia) | `[-5.81046, 36.09014]` | (51,600, -4,800) | The watch tower of Cabo de Gracia, now a lighthouse [modern: es.wikipedia, "Torre del Tajo" names "cabo de Gracia (actual faro de Camarinal)"] |
| Tarifa | `[-5.60567, 36.01531]` | (70,000, -13,100) | Walled town on the Strait, 70 km from the origin: outside any sensible frame |

### What has changed since 1805

- **The lighthouse on the cape (1860)**: leave it out (section 1).
- **Barbate**: today a town of about 22,700 (2021) with a fishing harbour;
  all of it later than 1938 in its present size ("Fue a partir de la
  segregación de Barbate en 1938 cuando ... se produjo la expansión
  urbanística de Barbate" [modern: es.wikipedia, "Barbate"]). Leave out the
  town and the harbour moles; when the harbour was built I have not checked
  [inferred: 20th century].
- **Los Caños de Meca, Zahora, El Palmar, Conil's beach suburbs, Zahara**:
  modern holiday building along the whole coast; draw none of it.
- **Conil, Vejer, Chiclana**: existed as towns; their present built-up areas
  are several times larger (populations about 3,500, 8,400 and 9,100 in 1842
  against 23,000, 12,800 and 87,000 now [modern: es.wikipedia census charts]).
  If they are drawn, keep the old centres only [inferred].
- **Cádiz and the bay**: the port, the bridges (1969 and 2015) and the fill on
  the bay side are later; the salt pans of the Isla de León and the arsenal of
  La Carraca (1752) existed [inferred: not checked in a source here]. At the
  scale of the battle frame (section 6) the bay is at the edge or outside.
- **The coastline itself**: the cliffs of Meca and Tajo and the sandy beaches
  have moved by tens of metres at most since 1805; the river mouth of the
  Barbate and the tombolo's sand change with storms [inferred]. At the scale
  of a 40–60 km frame today's coastline is right.
- **Inland**: the Laguna de la Janda behind Barbate was drained in the 20th
  century [inferred: well known, not checked here]; it lies outside the
  view of the sea and need not be drawn.

## 5. Coastline and depth data

### Coastline: which to use

1. **OpenStreetMap coastline** (ODbL 1.0, "© OpenStreetMap contributors"):
   the best detail (metres) and the right shape for the tombolo, the river
   mouth and Sancti Petri. Two ways to get it:
   - the `natural=coastline` ways in the frame from Overpass
     (`queries/osm-trafalgar-coastline.overpassql`; small, a few MB). They
     must be joined into land polygons with the land on the left of each way,
     and closed along the frame edge. Overpass's public servers refused
     while this note was written (502 "at capacity"; the kumi and
     private.coffee mirrors answered with a database error);
     `fetch.d/topography.sh` will fetch it on a later run.
   - the ready-made **land polygons** of osmdata.openstreetmap.de
     ("land-polygons-split-4326", ODbL): already closed polygons, but only as
     one world file of about 800 MB, no regional extract. Too heavy for a
     40 km frame; use Overpass.
2. **Copernicus GLO-30 elevation > 0** (the template already fetches the two
   tiles; licence: "© DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH
   2014-2018 provided under COPERNICUS by the European Union and ESA; all
   rights reserved", free to use with that credit). Sea cells are 0; a
   threshold of 0.5 m gives the coast at 30 m resolution, enough for a frame
   40 km and more across. Its weak points are intertidal sand (the tombolo,
   the Barbate mouth) and the salt pans of the bay, which sit near 0 m
   [inferred]. I checked that the three landmarks fall on land: the Torre de
   Trafalgar 8 m, Torre de Meca 162 m, San Sebastián 0.3 m (the fort is on a
   rock at sea level) [modern: `positions.mjs coast`].
3. **Natural Earth** (public domain): 1:10 m scale at best, errors of a
   kilometre or more on this coast. Too coarse.

**I would draw the coast from GLO-30 > 0.5 m** (no new download, same grid as
the relief, a licence the site already credits), **and fix the tombolo and
the Barbate mouth by hand from OSM** once Overpass answers. With the frame
the battle needs (section 6), the coast is 30 km from the centre, and 30 m
cells are finer than anything the reader will see.

### Depths

**EMODnet Bathymetry DTM** (EMODnet Bathymetry Consortium, *EMODnet Digital
Bathymetry (DTM)*, licence CC BY 4.0, credit "EMODnet Bathymetry
Consortium"): fetched from the open WCS
(`https://ows.emodnet-bathymetry.eu/wcs`, coverage `emodnet__mean`) as one
6 MB float32 GeoTIFF over 35.95–36.70° N, 6.75–5.55° W at 1/16′ (1152 ×
720 cells). It is the easy one: GEBCO's 15″ grid has no simple area request
(its download app is interactive), and EMODnet already merges the Spanish
surveys here. Depth at a point: `node research/positions.mjs at lon,lat`.

Depths at fathom contours worth drawing, read from the grid [modern:
EMODnet]: the 10-fathom line hugs the coast within 1–3 nmi from Cádiz to the
cape, with the Aceitera and Placer de Meca shallower; the 20-fathom line runs
about 6.32–6.30° W at 36.15–36.25° N; 30 fathoms about 6.38–6.40° W; 50
fathoms 6.45–6.50° W, swinging east to 6.35° W south of 36.06° N; then the
slope to 100+ fathoms west of 6.55° W. The soundings of 21 October fit this
(positions.md, section 2).

For the site, a few depth contours (10, 20, 30, 50, 100 fathoms) as thin
lines on the sea would show the reader why the evening was dangerous (13–22
fathoms, "shoals ... to leeward") without a shaded sea [inferred].

## 6. The frame

The battle itself (positions.md) spans about 12 nmi east–west (the British
columns at daybreak to the allied line) and 10 nmi north–south, centred about
6 nmi west of the origin in the morning and on the origin from noon. Cape
Trafalgar is 31 km east of the origin, Conil 31 km north-east, Cádiz 45 km
north. So:

- a **battle view** of about 25 × 18 km round `[-6.43, 36.12]` shows the
  approach and the fight, with no land in it [inferred];
- a **wide view** of about 60 × 50 km round `[-6.22, 36.24]` shows the battle
  and the coast from Sancti Petri to Barbate with the cape [inferred];
- the terrain margin should reach the coast, so that the hillshade of the Meca
  heights is there when the reader zooms out.
