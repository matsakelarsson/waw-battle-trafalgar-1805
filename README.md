# The Battle of Trafalgar, 21 October 1805

The day off Cape Trafalgar: from the fleets sighting each other at daybreak,
ten miles apart, to Collingwood shifting his flag to the Euryalus at dusk and
Gravina's survivors making for Cádiz. Part of
[World at War](https://matsakelarsson.github.io/world-at-war/#/war/napoleonic-wars/3),
where it opens from the Napoleonic Wars' step "Trafalgar".

**Site:** https://matsakelarsson.github.io/waw-battle-trafalgar-1805/
(`#/t/13:20/follow/nelson` is Nelson on the Victory's quarterdeck).

- 73 ships, every one present. British: 27 of the line in Nelson's and
  Collingwood's columns (with the Africa coming in alone from the north), the
  frigates Euryalus, Naiad, Phoebe and Sirius, the schooner Pickle and the
  cutter Entreprenante. Combined fleet: 18 French and 15 Spanish of the line,
  the five French frigates and the brigs Argus and Furet.
- 25 people to follow: Nelson, Hardy, Scott, Pasco, Beatty, Collingwood,
  Blackwood, Northesk, Codrington, Duff and Cooke; Villeneuve, Magendie,
  Lucas, Infernet, Dumanoir, Magon and Cosmao; Gravina, Escaño, Cisneros,
  Álava, Churruca, Alcalá Galiano and Valdés.
- 22 moments: ten miles apart, the two columns, the allied fleet wearing,
  the crescent, prepare to anchor, "England expects", the first shots,
  Collingwood breaking the line, the Victory under fire, the raking of the
  Bucentaure, the Victory aboard the Redoutable, Nelson shot, the Bucentaure
  striking, the first prizes, the Santísima Trinidad and the San Juan,
  Dumanoir passing to windward, Gravina's rally, Nelson's death, the last to
  strike, the Achille blowing up, Collingwood's flag, and night.

The clock is local apparent time, the British fleet's clock set so that the
first shot at the Royal Sovereign falls at noon (sunrise 06:27, sunset 17:32;
`research/notes/time-of-day.md`). Where the sources disagree (Nelson's death,
the Bucentaure's and the Santísima Trinidad's surrender) the text says so.

## Sources

- The ships' logs and journals (Jackson, *Logs of the Great Sea Fights* ii),
  Nelson's dispatches and letters (Nicolas vii), Beatty's narrative and
  Collingwood's correspondence
- French and Spanish reports: Desbrière (1907), Fraser's *The Enemy at
  Trafalgar* (1906), Ferrer de Couto (1851) and O'Donnell (2005)
- James's *Naval History*, Clowes, Corbett's *Campaign of Trafalgar*, and
  the Wikipedias (en, fr, es)
- EMODnet bathymetry, Copernicus GLO-30 and OpenStreetMap for the coast

What each source says, marked attested, modern or inferred, is in
`research/notes/`.

## The map

About 62 by 40 km of sea west of Cape Trafalgar, with the coast from Conil to
the cape and Barbate, the shoals off the cape and the lines of equal depth.
The battle's place is uncertain by a few nautical miles: the map puts the
Bucentaure at noon at 36° 08′ N, 6° 23′ W, 17 nautical miles west of the cape
(`research/notes/positions.md` § 1). Compass bearings in the logs are
corrected for a variation of 20° W.

**Estimates.** The ships' positions between the anchor points of
`positions.md` § 5, the places of ships within the mêlée, its drift, and the
courses of Dumanoir's and Gravina's ships after 17:00 are estimated; the
notes on the map say so.

## Working on it

`battle.yaml` is made by `node tools/research/assemble.mjs` from
`research/battle.in.yaml` and the scripts beside it; edit those, not
`battle.yaml`. Then `npm run build`. `npm run tracks` lists what the build
does not check (findings the battle means are in `research/check-allow.txt`).
How the research files fit together: `research/README.md`. The rest is in
`BATTLES.md`.

## Licence

GPL-3.0, as World at War, with the attribution terms in NOTICE.md. Bathymetry: EMODnet Bathymetry Consortium.
Elevation: Copernicus GLO-30, © DLR e.V. 2010–2014 and © Airbus Defence and
Space GmbH 2014–2018, provided under COPERNICUS by the European Union and ESA.
Map data © OpenStreetMap contributors (ODbL).
