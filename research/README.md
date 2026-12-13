# Research for the Battle of Trafalgar (1805)

`downloads/` is git-ignored. Rebuild it with:

```sh
sh tools/research/fetch.sh            # fetch what is missing
REFETCH=1 sh tools/research/fetch.sh  # fetch everything again
```

`tools/research/fetch.sh` runs each block in `fetch.d/*.sh` in turn
(`chronology.sh`, `forces.sh`, `topography.sh`): the logs, dispatches and
histories as Internet Archive OCR text, the Wikipedia articles, O'Donnell's
paper, the EMODnet bathymetry and the OpenStreetMap answers to
`queries/*.overpassql`. The header of each block lists what it fetches.

## Notes

| File | What it holds |
|---|---|
| `notes/chronology.md` | The sources and how they are cited; the clock; the day step by step (B1–B38, from the sortie from Cádiz to the gale), each with the time to draw on the map's clock; the ship-to-ship actions in a table. Every claim marked attested, modern or inferred, with the French and Spanish and a translation. |
| `notes/time-of-day.md` | What clock each log and report keeps and its offset from the map's; sun and twilight off the cape on 21 October (sunrise 06:27, sunset 17:32 local apparent time); the clock the map uses (§ 5–6). |
| `notes/forces.md` | Totals; the British columns and every ship (rate, guns, length, captain, crew, opponents, fate, losses); the allied line at noon; flags; the French and Spanish ships; fates in one list; Clowes's table. |
| `notes/people.md` | Each person to follow, British, French and Spanish: role, ship, a timed list of what happened to them, and which has a World at War commander page (Nelson only). |
| `notes/positions.md` | Compass variation (20° W); the battle's place and the origin chosen; the fleets at the key times; the plans; headings and speeds; the anchor points (§ 5); open doubts (§ 6). |
| `notes/topography.md` | Cape Trafalgar, the heights behind it, the shoals, the coast from Cádiz to Tarifa and its towns in 1805, what has changed since, and the coastline and depth data used. |
| `notes/weather.md` | Wind through the day, the swell and the coming gale, light, cloud, haze and smoke, and the `weather` block drawn from them. |

## Scripts

| File | What it does |
|---|---|
| `positions.mjs` | The flat frame round the origin (the Bucentaure at noon, 36° 08′ N, 6° 23′ W): the logs' fixes corrected for variation, depths and heights at points, metres to lon/lat. `fixes`, `anchors`, `at`, `xy`, `ll`, `coast`. |
| `anchors.mjs` | The anchor table of `positions.md` § 5 (the flagships' approach, the noon line, Dumanoir and Gravina) and the noon line `LINE_12`, in metres from the origin; `units.mjs` reads both. |
| `geometry.mjs` | The sea, the lines of equal depth, the shoals off the cape, the capes, towers and towns, from GLO-30, EMODnet and Wikidata; `assemble.mjs` runs it into `downloads/geometry.json`. |
| `units.mjs` | The ships and people, built and printed with `tools/research/tracks.mjs`, in metres east and north of the origin. The British columns follow their flagships' paths from the anchor table; the allied line wears at about 08:00 and drifts to its noon places; from 12:30 the mêlée is drawn in coordinates that drift east-north-east at 6 m a minute, so ships alongside each other drift together. Every point's note names the notes it comes from. Ships are as wide as their beam and as long as their gun deck. Nelson's link to World at War's commander `horatio-nelson` is added to the printed people, since `tracks.mjs` has no field for it. |
| `battle.in.yaml` | `battle.yaml` is made, not written by hand: `battle.in.yaml` holds everything but the generated parts (`@@EXCLUDES@@`, `@@AREAS@@`, `@@FEATURES@@`, `@@UNITS@@`, `@@PEOPLE@@`), and `node tools/research/assemble.mjs` fills them in. Each moment's `t:` names the notes it is written from. |
| `check-allow.txt` | The findings of `npm run tracks` (`tools/check-tracks.mjs`) this battle means; the pre-commit hook and the Pages workflow fail on any other. It names the French and Spanish as allies and lists no finding: ships alongside each other are drawn engaged or captured, and none overlap. |

After a change: `node tools/research/assemble.mjs && npm run build && npm run tracks`.
