// The ships and people of battle.yaml, 05:45 to 19:00 on 21 October 1805,
// from notes/forces.md (every ship: rate, length, captain, crew, place in the
// columns and the line, opponents, fate), notes/chronology.md (B5-B37 and
// the table of ship-against-ship actions; the map clock), notes/people.md
// (who was where, and what befell them), notes/positions.md (the anchor
// table, from research/anchors.mjs) and notes/time-of-day.md (the clock:
// local apparent time, the first shot at the Royal Sovereign at 12:00).
//
// Places are metres east (x) and north (y) of the origin of positions.mjs,
// the Bucentaure at noon (36° 08' N, 6° 23' W); directions are true. Times
// are "HH:MM" on 21 October.
//
// How it is laid out:
// - The allied line: the anchor table's crescent at noon, the other ships
//   placed by their order in forces.md 3 between the named ones, those the
//   notes put to leeward or to windward set off a cable or so. In the
//   morning the whole line stands south on the starboard tack and drifts
//   (positions.md 4), each ship wears in her place between 08:05 and 09:35
//   (chronology B7), and the line falls to leeward to its noon place.
// - The British: the two flagships on the anchor table's tracks; at dawn the
//   others in a loose mass round them (Corbett p. 341), forming astern of
//   Nelson in line ahead and on Collingwood's starboard quarter in a line of
//   bearing by 09:30, the slow ships dropping back so that the tails are the
//   3-4 miles astern the notes give at noon (positions.md 5); each ship then
//   leaves her column for her own course to the place and time she broke
//   in or opened fire (chronology B13-B18 and the table).
// - The mêlée: from 12:30 every ship in it is placed in a frame that drifts
//   east-north-east on the swell at 6 m a minute (about 0.2 knot), between
//   the anchor table's 17:00 mass and positions.md 4's "0.5-1 kn"; ships
//   lying alongside each other are 20-30 m apart, centre to centre.
// - Dumanoir's squadron and Gravina's group sail in true positions (the
//   anchor table's 14:30, 15:30 and 17:00 points; courses from positions.md 4).
//
// Run by tools/research/assemble.mjs; built and printed with
// tools/research/tracks.mjs.
import { fileURLToPath } from 'node:url';
import { tracks } from '../tools/research/tracks.mjs';
import { kx, ky, ORIGIN } from './positions.mjs';
import { ANCHORS, LINE_12 } from './anchors.mjs';

const T = tracks({ origin: ORIGIN, kx, ky, day: '1805-10-21' });
const { minutes, hhmm, dist, bearing, add, U, P, where, ev } = T;
const NM = 1852;
const nm = (p) => [p[0] * NM, p[1] * NM];
const rad = (d) => (d * Math.PI) / 180;
const dir = (d) => [Math.sin(rad(d)), Math.cos(rad(d))];
const mul = (a, k) => [a[0] * k, a[1] * k];
const lerp = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
const anchor = (t, what) => nm(ANCHORS.find((a) => a.t === t && a.what.startsWith(what)).p);
/** A repeatable jitter in [-1, 1] for ship i and channel c. */
const jit = (i, c) => { const s = Math.sin(i * 12.9898 + c * 78.233) * 43758.5453; return (s - Math.floor(s)) * 2 - 1; };

// ---- The drifting frame of the mêlée (see the header).
const DRIFT_FROM = minutes('12:30'), DRIFT_M_PER_MIN = 6, DRIFT_DIR = 70;
const dr = (m) => mul(dir(DRIFT_DIR), Math.max(0, m - DRIFT_FROM) * DRIFT_M_PER_MIN);

// ---- Ships. A track is a list of [time, place, facing, state, note]; place is
// L(x, y), in the mêlée frame (equal to true metres up to 12:30), or W(x, y), true.
const L = (x, y) => ({ l: [x, y] }), W = (x, y) => ({ w: [x, y] });
const toW = (t, p) => (p.w ? p.w : add(p.l, dr(minutes(t))));
const SHIPS = new Map();
/** A ship: id, side, name, short, echelon, crew, length (m), beam (m), commander (person id or null). */
function ship(id, side, name, short, echelon, crew, len, beam, cmd = null) { const s = { id, side, name, short, echelon, crew, len, beam, cmd, pts: [] }; SHIPS.set(id, s); return s; }
/** Adds points [t, place, facing, state, note] to ship id. A place of null is filled in at the end, straight between
 *  its neighbours; a state of null carries on the one before; a point at a time the ship already has is merged into it;
 *  a stretch in the mêlée frame across 12:30 gets a point at 12:30. */
function go(id, pts) {
  const s = SHIPS.get(id);
  for (const p of pts) {
    const m = minutes(p[0]), same = s.pts.find((q) => q.m === m);
    if (same) { if (p[1]) same.place = p[1]; if (p[2] != null) same.facing = p[2]; if (p[3]) same.state = p[3]; if (p[4]) same.note = p[4]; continue; }
    const q = s.pts.filter((x) => x.place && x.m < m).at(-1);
    if (q && q.place.l && p[1]?.l && q.m < DRIFT_FROM && m > DRIFT_FROM && !s.pts.some((x) => x.m === DRIFT_FROM)) {
      const k = (DRIFT_FROM - q.m) / (m - q.m);
      s.pts.push({ t: hhmm(DRIFT_FROM), m: DRIFT_FROM, place: L(...lerp(q.place.l, p[1].l, k)), facing: q.facing, state: null, note: null });
    }
    s.pts.push({ t: p[0], m, place: p[1] ?? null, facing: p[2] ?? null, state: p[3] ?? null, note: p[4] ?? null });
    s.pts.sort((x, y) => x.m - y.m);
  }
}
/** Where ship id is at time t, in true metres (from the points so far). */
function at(id, t) {
  const s = SHIPS.get(id), m = minutes(t), P = s.pts.filter((p) => p.place).map((p) => ({ m: p.m, x: toW(p.t, p.place) }));
  let i = 0; while (i < P.length - 1 && P[i + 1].m <= m) i++;
  const a = P[i], b = P[i + 1]; if (!b || m <= a.m) return a.x;
  return lerp(a.x, b.x, (m - a.m) / (b.m - a.m));
}
/** The same in the mêlée frame. */
const atL = (id, t) => sub(at(id, t), dr(minutes(t)));

// =============================== The allied line ===============================
// forces.md 3, "The line at noon": van (north) to rear (south); squadrons, captains, crews (Fraser's
// returns for the Spanish, Wikipedia's complements for the French, Redoutable's procès-verbal), gun-deck lengths.
// [index, id, side, name, short, echelon, crew, length, commander, set-off east (+, to leeward) in m]
const LINE = [
  [1, 'neptuno', 'es', 'Neptuno (80), Commodore Cayetano Valdés', 'Neptuno', 'third-rate', 800, 54, 'valdes', 0],
  [2, 'scipion', 'fr', 'Scipion (74), Captain Charles Bérenger', 'Scipion', 'third-rate', 755, 55.9, null, 0],
  [3, 'intrepide', 'fr', 'Intrépide (74), Captain Louis-Antoine-Cyprien Infernet', 'Intrépide', 'third-rate', 745, 55.9, 'infernet', 0],
  [4, 'rayo', 'es', 'Rayo (100), Commodore Enrique MacDonell', 'Rayo', 'second-rate', 830, 56, null, 0],
  [5, 'formidable', 'fr', 'Formidable (80), flag of Rear-Admiral Dumanoir le Pelley; Captain Jean-Marie Letellier', 'Formidable', 'third-rate', 690, 59.3, 'dumanoir', 0],
  [6, 'duguay-trouin', 'fr', 'Duguay-Trouin (74), Captain Claude Touffet', 'Duguay-Trouin', 'third-rate', 755, 55.3, null, 250],
  [7, 'mont-blanc', 'fr', 'Mont-Blanc (74), Captain Guillaume-Jean-Noël La Villegris', 'Mont-Blanc', 'third-rate', 755, 55.9, null, -150],
  [8, 'san-francisco', 'es', 'San Francisco de Asís (74), Captain Luis Antonio de Flores', 'S. Francisco', 'third-rate', 677, 54.5, null, 120],
  [9, 'san-agustin', 'es', 'San Agustín (74), Commodore Felipe Jado Cagigal', 'S. Agustín', 'third-rate', 711, 52.9, null, 200],
  [10, 'heros', 'fr', 'Héros (74), Captain Jean-Baptiste Poulain', 'Héros', 'third-rate', 690, 55.9, null, -100],
  [11, 'trinidad', 'es', 'Santísima Trinidad (136), flag of Rear-Admiral Cisneros; Commodore Francisco Javier de Uriarte', 'S. Trinidad', 'first-rate', 1160, 60, 'cisneros', 0],
  [12, 'bucentaure', 'fr', 'Bucentaure (80), flag of Vice-Admiral Villeneuve; Captain Jean-Jacques Magendie', 'Bucentaure', 'third-rate', 840, 59.3, 'magendie', 0],
  [13, 'neptune-fr', 'fr', 'Neptune (80), Captain Esprit-Tranquille Maistral', 'Neptune (F)', 'third-rate', 690, 59.5, null, 0],
  [14, 'redoutable', 'fr', 'Redoutable (74), Captain Jean-Jacques-Étienne Lucas', 'Redoutable', 'third-rate', 643, 55.9, 'lucas', 0],
  [15, 'san-leandro', 'es', 'San Leandro (64), Captain José de Quevedo', 'S. Leandro', 'third-rate', 606, 50.4, null, 0],
  [16, 'san-justo', 'es', 'San Justo (74), Captain Miguel María Gastón', 'S. Justo', 'third-rate', 694, 52.9, null, 0],
  [17, 'indomptable', 'fr', 'Indomptable (80), Captain Jean-Joseph Hubert', 'Indomptable', 'third-rate', 780, 59.3, null, 0],
  [18, 'santa-ana', 'es', 'Santa Ana (112), flag of Vice-Admiral Álava; Captain José de Gardoqui', 'Santa Ana', 'first-rate', 1188, 59.5, 'alava', 0],
  [19, 'fougueux', 'fr', 'Fougueux (74), Captain Louis-Alexis Baudoin', 'Fougueux', 'third-rate', 755, 55.9, null, 0],
  [20, 'monarca', 'es', 'Monarca (74), Captain Teodoro de Argumosa', 'Monarca', 'third-rate', 667, 52.9, null, 200],
  [21, 'pluton', 'fr', 'Pluton (74), Commodore Julien-Marie Cosmao-Kerjulien', 'Pluton', 'third-rate', 755, 54, 'cosmao', -150],
  [22, 'algesiras', 'fr', 'Algésiras (74), flag of Rear-Admiral Magon; Captain Laurent Le Tourneur', 'Algésiras', 'third-rate', 600, 55.4, 'magon', 0],
  [23, 'bahama', 'es', 'Bahama (74), Commodore Dionisio Alcalá Galiano', 'Bahama', 'third-rate', 690, 50.8, 'galiano', 0],
  [24, 'aigle', 'fr', 'Aigle (74), Captain Pierre-Paulin Gourrège', 'Aigle', 'third-rate', 755, 55.9, null, 200],
  [25, 'montanes', 'es', 'Montañés (74), Captain Francisco Alcedo', 'Montañés', 'third-rate', 715, 52.9, null, 200],
  [26, 'argonauta', 'es', 'Argonauta (80), Captain Antonio Pareja', 'Argonauta', 'third-rate', 780, 53.5, null, 200],
  [27, 'swiftsure-fr', 'fr', 'Swiftsure (74), Captain Charles-Eusèbe L\'Hospitalier-Villemadrin', 'Swiftsure (F)', 'third-rate', 755, 51.4, null, 0],
  [28, 'argonaute', 'fr', 'Argonaute (74), Captain Jacques Épron', 'Argonaute', 'third-rate', 755, 55.9, null, 200],
  [29, 'san-ildefonso', 'es', 'San Ildefonso (74), Commodore José Ramón de Vargas', 'S. Ildefonso', 'third-rate', 746, 52.9, null, 0],
  [30, 'achille-fr', 'fr', 'Achille (74), Captain Louis-Gabriel Deniéport', 'Achille (F)', 'third-rate', 700, 55.9, null, 200],
  [31, 'principe', 'es', 'Príncipe de Asturias (112), flag of Admiral Gravina; Captain Rafael de Hore', 'Príncipe', 'first-rate', 1113, 56.1, 'gravina', 0],
  [32, 'berwick', 'fr', 'Berwick (74), Captain Jean-Gilles Filhol-Camas', 'Berwick', 'third-rate', 755, 51.4, null, 0],
  [33, 'san-juan', 'es', 'San Juan Nepomuceno (74), Commodore Cosme Damián Churruca', 'S. Juan', 'third-rate', 693, 54.6, 'churruca', 0],
];
// The anchor table's named ships (anchors.mjs LINE_12) at their places in forces.md's order.
const named = Object.fromEntries(Object.entries(LINE_12).map(([k, v]) => [k.split(' (')[0], nm(v)]));
const CTRL = [[1, named.Neptuno], [5, named.Formidable], [11, named['Santísima Trinidad']], [12, named.Bucentaure], [14, named.Redoutable],
  [18, named['Santa Ana']], [19, named.Fougueux], [22, named['Algésiras']], [31, named['Príncipe de Asturias']]];
CTRL.push([33, add(CTRL.at(-1)[1], mul(sub(CTRL.at(-1)[1], CTRL.at(-2)[1]), 2 / 9))]);
const base = (i) => { let k = 0; while (k < CTRL.length - 2 && CTRL[k + 1][0] <= i) k++; const [i0, a] = CTRL[k], [i1, b] = CTRL[k + 1]; return lerp(a, b, (i - i0) / (i1 - i0)); };
const NOON = {}, HEAD = {};
for (const [i, id, , , , , , , , east] of LINE) {
  NOON[id] = add(base(i), [east, 0]);
  const a = base(Math.min(33, i + 1)), b = base(Math.max(1, i - 1));
  HEAD[id] = Math.round((bearing(a, b) + 360) % 360);
}
// Those the notes place apart from the curve (forces.md 3; chronology B13).
NOON['neptune-fr'] = [280, -150]; HEAD['neptune-fr'] = 0;      // "well to leeward", on Bucentaure's lee quarter
NOON['san-leandro'] = [60, -1440]; HEAD['san-leandro'] = 10;   // to leeward, "about 400 yards ahead of Royal Sovereign" (James p. 395)
NOON['san-justo'] = [300, -1640]; HEAD['san-justo'] = 10;      // further to leeward, on Royal Sovereign's starboard bow
NOON['indomptable'] = [250, -2050]; HEAD['indomptable'] = 10;  // to leeward, on Royal Sovereign's starboard quarter

for (const [, id, side, name, short, ech, crew, len, cmd] of LINE) ship(id, side, name, short, ech, crew, len, ech === 'first-rate' ? 16 : 15, cmd);

// ---- The morning: the line stands south on the starboard tack, wears together, falls to leeward (positions.md 2, 4).
// Its drift from its noon place, in nautical miles: the 06:00 centre of the anchor table; south at under a knot
// until the signal to wear (08:00, chronology B7); hardly moving while it wears; then north and to leeward.
const DRIFT_AM = [['05:45', [-0.5, -0.2]], ['08:00', [-0.5, -1.0]], ['10:00', [-0.35, -0.9]], ['12:00', [0, 0]]].map(([t, p]) => [minutes(t), nm(p)]);
const pw = (tab, m) => { let i = 0; while (i < tab.length - 2 && tab[i + 1][0] <= m) i++; const [a, p] = tab[i], [b, q] = tab[i + 1]; return lerp(p, q, Math.max(0, Math.min(1, (m - a) / (b - a)))); };
// "notre armée était à peu près sans ordre, mais dans un peloton assez ramassé" (Dumanoir): each ship off her place
// by up to 120 m east-west in the morning, less as the line forms, none at noon.
const SCATTER = [[minutes('05:45'), 1], [minutes('08:00'), 1], [minutes('10:00'), 0.5], [minutes('12:00'), 0]].map(([m, k]) => [m, [k, k]]);
/** The morning of an allied ship (or frigate) whose noon place is `noon`: points 05:45-12:00. */
function morning(id, i, noon, head, frame = L) {
  const tw = minutes('08:05') + Math.floor(((jit(i, 3) + 1) / 2) * 40);
  const place = (m) => { const k = pw(SCATTER, m)[0]; return frame(...add(add(noon, pw(DRIFT_AM, m)), [jit(i, 1) * 120 * k, jit(i, 2) * 40 * k])); };
  go(id, [
    ['05:45', place(minutes('05:45')), 170, 'moving', 'On the starboard tack, heading south, forming the line "ordre naturel" (chronology B5, B7; positions.md 2).'],
    ['08:00', place(minutes('08:00')), 170],
    [hhmm(tw), place(tw), 170, 'moving', 'Wears with the fleet on Villeneuve\'s signal (chronology B7).'],
    [hhmm(tw + 25), place(tw + 25), 90],
    [hhmm(tw + 50), place(tw + 50), head],
    ['10:00', place(minutes('10:00')), head, 'moving', 'On the larboard tack, in the reversed order: a ragged crescent, two and three deep, lying a point or more off the wind (chronology B7).'],
    ['12:00', place(minutes('12:00')), head],
  ]);
}
const VAN = new Set(['neptuno', 'scipion', 'intrepide', 'rayo', 'formidable', 'duguay-trouin', 'mont-blanc', 'san-francisco']);
for (const [i, id] of LINE) morning(id, i, NOON[id], HEAD[id], VAN.has(id) ? W : L);
// The van ghosts north and to leeward until it wears at 14:30: the anchor table's Formidable at noon and at 14:30.
const VD = (t) => mul(sub(anchor('14:30', 'Allied van'), named.Formidable), Math.min(1, (minutes(t) - 720) / 150));
const VW = (id, t) => W(...add(NOON[id], VD(t)));

// =============================== The British ===============================
// forces.md 2.1-2.3: [id, name, short, echelon, crew, length, commander, column, place astern at noon (nm), set-off to larboard (nm)]
// Weather column: astern of the Victory along her wake; lee column: on the Royal Sovereign's starboard quarter, a line of
// bearing 235° from her (positions.md 5: the tail 3-4 miles to the south-west at noon).
const BRIT = [
  ['victory', 'Victory (100), flag of Vice-Admiral Lord Nelson; Captain Thomas Masterman Hardy', 'Victory', 'first-rate', 821, 56.7, 'hardy', 'W', 0, 0],
  ['temeraire', 'Téméraire (98), Captain Eliab Harvey', 'Téméraire', 'second-rate', 718, 56.4, null, 'W', 0.15, 0],
  ['neptune', 'Neptune (98), Captain Thomas Francis Fremantle', 'Neptune', 'second-rate', 741, 56.4, null, 'W', 0.35, 0],
  ['leviathan', 'Leviathan (74), Captain Henry William Bayntun', 'Leviathan', 'third-rate', 623, 52.5, null, 'W', 0.58, 0.08],
  ['conqueror', 'Conqueror (74), Captain Israel Pellew', 'Conqueror', 'third-rate', 573, 53.6, null, 'W', 0.6, 0],
  ['britannia', 'Britannia (100), flag of Rear-Admiral the Earl of Northesk; Captain Charles Bullen', 'Britannia', 'first-rate', 854, 54.3, 'northesk', 'W', 1.0, 0.15],
  ['agamemnon', 'Agamemnon (64), Captain Sir Edward Berry', 'Agamemnon', 'third-rate', 498, 48.8, null, 'W', 1.1, 0],
  ['ajax', 'Ajax (74), Lieutenant John Pilfold (acting)', 'Ajax', 'third-rate', 702, 55.6, null, 'W', 1.3, 0],
  ['orion', 'Orion (74), Captain Edward Codrington', 'Orion', 'third-rate', 541, 51.8, 'codrington', 'W', 1.7, 0],
  ['minotaur', 'Minotaur (74), Captain Charles John Moore Mansfield', 'Minotaur', 'third-rate', 625, 52.5, null, 'W', 2.6, 0],
  ['spartiate', 'Spartiate (74), Captain Sir Francis Laforey', 'Spartiate', 'third-rate', 620, 55.9, null, 'W', 3.0, 0],
  ['royal-sovereign', 'Royal Sovereign (100), flag of Vice-Admiral Collingwood; Captain Edward Rotheram', 'R. Sovereign', 'first-rate', 826, 55.8, 'collingwood', 'L', 0, 0],
  ['belleisle', 'Belleisle (74), Captain William Hargood', 'Belleisle', 'third-rate', 728, 55.9, null, 'L', 0.35, 0],
  ['mars', 'Mars (74), Captain George Duff', 'Mars', 'third-rate', 615, 53.6, 'duff', 'L', 0.6, 0],
  ['tonnant', 'Tonnant (80), Captain Charles Tyler', 'Tonnant', 'third-rate', 688, 59.2, null, 'L', 0.85, 0],
  ['bellerophon', 'Bellerophon (74), Captain John Cooke', 'Bellerophon', 'third-rate', 522, 51.2, 'cooke', 'L', 1.1, 0],
  ['colossus', 'Colossus (74), Captain James Nicoll Morris', 'Colossus', 'third-rate', 571, 55.2, null, 'L', 1.35, 0],
  ['achille', 'Achille (74), Captain Richard King', 'Achille', 'third-rate', 619, 55.5, null, 'L', 1.6, 0],
  ['revenge', 'Revenge (74), Captain Robert Moorsom', 'Revenge', 'third-rate', 598, 55.4, null, 'L', 2.0, 0],
  ['polyphemus', 'Polyphemus (64), Captain Robert Redmill', 'Polyphemus', 'third-rate', 484, 48.8, null, 'L', 2.4, 0],
  ['dreadnought', 'Dreadnought (98), Captain John Conn', 'Dreadnought', 'second-rate', 725, 56.4, null, 'L', 2.6, 0],
  ['swiftsure', 'Swiftsure (74), Captain William Gordon Rutherfurd', 'Swiftsure', 'third-rate', 570, 52.7, null, 'L', 2.8, 0],
  ['defiance', 'Defiance (74), Captain Philip Charles Durham', 'Defiance', 'third-rate', 577, 51.4, null, 'L', 3.1, 0],
  ['thunderer', 'Thunderer (74), Lieutenant John Stockham (acting)', 'Thunderer', 'third-rate', 611, 52.0, null, 'L', 3.3, 0],
  ['defence', 'Defence (74), Captain George Hope', 'Defence', 'third-rate', 599, 51.2, null, 'L', 3.6, 0],
  ['prince', 'Prince (98), Captain Richard Grindall', 'Prince', 'second-rate', 735, 54.1, null, 'L', 4.0, 0],
];
for (const [id, name, short, ech, crew, len, cmd] of BRIT) ship(id, 'gb', name, short, ech, crew, len, ech === 'third-rate' && len < 50 ? 14 : 15, cmd);
ship('africa', 'gb', 'Africa (64), Captain Henry Digby', 'Africa', 'third-rate', 498, 49.0, 14);
ship('euryalus', 'gb', 'Euryalus (36), Captain the Hon. Henry Blackwood', 'Euryalus', 'fifth-rate', 262, 44.2, 11, 'blackwood');
ship('naiad', 'gb', 'Naiad (38), Captain Thomas Dundas', 'Naiad', 'fifth-rate', 333, 44.8, 11);
ship('phoebe', 'gb', 'Phoebe (36), Captain the Hon. Thomas Bladen Capel', 'Phoebe', 'fifth-rate', 256, 43.5, 11);
ship('sirius', 'gb', 'Sirius (36), Captain William Prowse', 'Sirius', 'fifth-rate', 273, 45.4, 11);
ship('pickle', 'gb', 'Pickle (schooner, 8), Lieutenant John Richards Lapenotière', 'Pickle', 'sixth-rate', 42, 22.3, 6);
ship('entreprenante', 'gb', 'Entreprenante (cutter, 10), Lieutenant Robert Benjamin Young', 'Entreprenante', 'sixth-rate', 41, 20.4, 6);

// ---- The flagships' tracks: the anchor table (positions.md 5; anchors.mjs).
const V0650 = anchor('06:50', 'Victory'), V12 = anchor('12:00', 'Victory'), V1215 = anchor('12:15', 'Victory'), V1230 = anchor('12:30', 'Victory');
const V0545 = add(anchor('06:00', 'Victory'), mul(sub(anchor('06:00', 'Victory'), V0650), 15 / 50));
const VBREAK = [0, -82];   // passing under the Bucentaure's stern at 12:50, raking her (chronology B17)
const RS0650 = anchor('06:50', 'Royal Sovereign'), RS12 = anchor('12:00', 'Royal Sovereign');
const RS0545 = add(anchor('06:00', 'Royal Sovereign'), mul(sub(anchor('06:00', 'Royal Sovereign'), RS0650), 15 / 50));
// The flagships' approach, timed by speed rather than by the anchor table's model times (which run them at 2.4 knots into
// the line): the anchors give the course, and each flagship goes at an even speed from 06:50 that falls off from 11:00 to
// "scarcely a knot and a half" (46 m a minute) at the line (James iii. 397; chronology B15), so that the Victory still
// passes under the Bucentaure's stern at 12:50 and the Royal Sovereign breaks the line at 12:10.
const VBREAK_W = add(VBREAK, dr(minutes('12:50')));
const SLOW = 46;
function paced(pts, mDecl, mSlow, mEnd) {   // arc length run by minute m along `pts`, from 06:50
  const arc = [0]; for (let i = 1; i < pts.length; i++) arc.push(arc[i - 1] + dist(pts[i - 1], pts[i]));
  const m0 = minutes('06:50'), L = arc.at(-1);
  const v0 = (L - SLOW * (mSlow - mDecl) / 2 - SLOW * (mEnd - mSlow)) / (mDecl - m0 + (mSlow - mDecl) / 2);
  const run = (m) => {
    if (m <= mDecl) return v0 * (m - m0);
    const sd = v0 * (mDecl - m0);
    if (m <= mSlow) { const u = m - mDecl; return sd + v0 * u - (v0 - SLOW) * u * u / (2 * (mSlow - mDecl)); }
    return sd + (v0 + SLOW) / 2 * (mSlow - mDecl) + SLOW * (m - mSlow);
  };
  return { pts, arc, v0, run };
}
const VP = paced([V0650, V12, V1215, V1230, VBREAK_W], minutes('11:00'), minutes('12:20'), minutes('12:50'));
const RP = paced([RS0650, anchor('09:00', 'Royal Sovereign'), anchor('11:00', 'Royal Sovereign'), anchor('12:10', 'Royal Sovereign')], minutes('11:00'), minutes('12:10'), minutes('12:10'));
const along = (P, s) => {
  if (s <= 0) return { p: add(P.pts[0], mul(dir(250), -s)), h: 70 };
  let i = 1; while (i < P.arc.length - 1 && P.arc[i] < s) i++;
  const a = P.pts[i - 1], b = P.pts[i], h = bearing(a, b);
  return { p: s > P.arc.at(-1) ? add(b, mul(dir(h), s - P.arc.at(-1))) : lerp(a, b, (s - P.arc[i - 1]) / (P.arc[i] - P.arc[i - 1])), h };
};
const VPATH = VP.pts.map((p) => [0, p]), ARC = VP.arc;
const minutesAtArc = (P, sArc) => { let m = minutes('06:50'); while (P.run(m) < sArc) m += 0.5; return m; };
const leadArc = (m) => VP.run(m);
const onWake = (s) => {
  if (s <= 0) return { p: add(V0650, mul(dir(250), -s)), h: 70 };
  let i = 1; while (i < ARC.length - 1 && ARC[i] < s) i++;
  const a = VPATH[i - 1][1], b = VPATH[i][1], h = bearing(a, b);
  return { p: s > ARC.at(-1) ? add(b, mul(dir(h), s - ARC.at(-1))) : lerp(a, b, (s - ARC[i - 1]) / (ARC[i] - ARC[i - 1])), h };
};
/** Where a weather-column ship sits in line ahead: s m astern of the leader, `lat` m to larboard. */
const wakePos = (m, s, lat) => { const w = onWake(leadArc(m) - s); return add(w.p, mul(dir(w.h - 90), lat)); };
const RSv = (m) => (m <= minutes('06:50') ? lerp(RS0545, RS0650, (m - minutes('05:45')) / 65) : along(RP, RP.run(m)).p);
const Vat = (m) => (m <= minutes('06:50') ? lerp(V0545, V0650, (m - minutes('05:45')) / 65) : wakePos(m, 0, 0));
const V_12 = Vat(720), RS_12 = RSv(720);

/** A column ship from 05:45 to `leave`: in the mass round her flagship at dawn, in her place in the column from 09:30, the
 *  slow ones dropping back to their noon place astern (positions.md 2, 5; chronology B6, B8). */
function column(id, k, col, s12, lat12, leave) {
  const S12 = s12 * NM, LAT = lat12 * NM;
  const dawn = col === 'W' ? add(mul(dir(340), k * 0.18 * NM), [(k % 2 ? 1 : -1) * 150, 0]) : add(mul(dir(165), k * 0.15 * NM), [(k % 2 ? 1 : -1) * 150, 0]);
  const sAt = (m) => (m >= 720 ? S12 : Math.max(S12 * 0.65, Math.min(S12, 300)) + (S12 - Math.max(S12 * 0.65, Math.min(S12, 300))) * ( (m - minutes('09:30')) / (720 - minutes('09:30'))));
  const station = (m) => { const sm = sAt(Math.max(m, minutes('09:30'))); return col === 'W' ? wakePos(m, sm, LAT) : add(RSv(Math.min(m, 720)), mul(dir(235), sm)); };
  const lead = (m) => (col === 'W' ? Vat(m) : RSv(m));
  const place = (m) => {
    if (m <= minutes('06:50')) return add(lead(m), dawn);
    if (m < minutes('09:30')) return lerp(add(lead(m), dawn), station(m), (m - minutes('06:50')) / (minutes('09:30') - minutes('06:50')));
    return station(m);
  };
  const ts = ['05:45', '06:50', '07:30', '08:10', '08:50', '09:30', '10:30', '11:30', '12:00', '12:15', '12:30', '12:40', '12:50'].map(minutes).filter((m) => m < minutes(leave));
  const PL = (m) => (m > DRIFT_FROM ? L(...place(m)) : W(...place(m)));
  go(id, ts.map((m, j) => [hhmm(m), PL(m), null, j === 0 ? 'moving' : null, j === 0 ? (col === 'W' ? 'In no particular order, Nelson\'s ships about the Victory, steering N by E under easy sail (positions.md 2; Corbett p. 341).' : 'In no particular order, Collingwood\'s ships about the Royal Sovereign, steering N by E under easy sail (positions.md 2; Corbett p. 341).') : m === minutes('09:30') ? (col === 'W' ? 'In line ahead astern of the Victory, under all sail and studding sails at 1½ to 3 knots (chronology B8).' : 'On Collingwood\'s starboard quarter in a line of bearing, "never correctly formed" (chronology B4, B8).') : null]));
  go(id, [[leave, PL(minutes(leave))]]);
}
const Lw = (t, x, y) => L(...sub([x, y], dr(minutes(t))));   // a true place at time t, in the mêlée frame from then on
const hold = (id, t0, t1) => { const s = SHIPS.get(id), q = s.pts.filter((p) => p.place && p.m <= minutes(t0)).at(-1); go(id, [[t1, q.place, q.facing]]); };

// =============================== The weather column ===============================
go('victory', [
  ['05:45', W(...V0545), 351, 'moving', 'Steering N by E under easy sail, the wind WNW (positions.md 2, 4; chronology B3).'],
  ['06:50', W(...V0650), null, 'moving', 'Bears up and leads the weather column for the enemy, signal No. 76 (chronology B6; positions.md 4: ENE by compass, 47-70° true).'],
  ...['08:00', '09:00', '10:00', '11:00', '11:30', '11:45', '12:00', '12:10', '12:20', '12:30', '12:40'].map((t) => [t, W(...Vat(minutes(t)))]),
  ['11:00', null, null, 'moving', `"At 11.0 we were about three miles from the enemy" (Browne; chronology B8). Drawn at an even ${(VP.v0 / 30.87).toFixed(1)} knots from 06:50, falling off to a knot and a half at the line (James iii. 397).`],
  ['11:45', null, null, 'moving', '"England expects that every man will do his duty"; then No. 16, close action (chronology B10, B11).'],
  [hhmm(Math.round(minutesAtArc(VP, VP.arc[2]))), null, null, 'moving', 'Turns to starboard to run down the line for the Bucentaure\'s stern (positions.md 2, Prigny\'s plan).'],
  ['12:20', null, null, 'engaged', '"going scarcely a knot and a half through the water": the Bucentaure\'s first shot falls short; then the whole van fires on her, and she cannot reply (chronology B15).'],
  ['12:30', null, null, 'engaged', 'Opens fire with both broadsides (chronology B16).'],
  ['12:50', L(...VBREAK), 88, 'engaged', 'Passes under the Bucentaure\'s stern; the 68-pounder carronade and her larboard broadside into the cabin windows (chronology B17).'],
  ['13:00', L(50, -145), 75, 'engaged', 'Runs on board the Redoutable (chronology B18).'],
  ['13:10', L(80, -150), 80, 'engaged', 'The two ships alongside, falling off a few points from the wind and drifting to leeward together (chronology B18).'],
  ['14:00', L(80, -150), 80, 'engaged', 'The Redoutable has struck (chronology B20).'],
  ['14:15', L(-40, -110), 30, 'engaged', 'Clear of the Redoutable; her larboard guns on the Santísima Trinidad and the van (forces: Victory; chronology table).'],
  ['15:30', L(-40, -110), 30, 'engaged', 'Fires on Dumanoir\'s four passing to windward (chronology B26).'],
  ['15:45', L(-40, -110), 30, 'moving'],
  ['17:00', L(-40, -110), 30, 'moving', 'Her mizen mast falls (forces: Victory; chronology table: "at 5").'],
  ['19:00', L(-40, -110), 30],
]);
column('temeraire', 1, 'W', 0.15, 0, '12:50');
go('temeraire', [
  ['09:40', null, null, null, 'Ordered to go ahead of the Victory; she cannot get there, and Nelson keeps the lead (chronology B8).'],
  ['12:20', null, null, 'engaged', '"At 18 minutes past noon the enemy began to fire" (chronology B15).'],
  ['13:00', L(-170, -220), 120, 'engaged', 'Steers clear of the Victory and opens on the Santísima Trinidad and the two ships ahead of her (chronology B18).'],
  ['13:20', L(-20, -240), 80],
  ['13:40', L(88.6, -199.2), 80, 'engaged', 'The Redoutable falls alongside her larboard side (chronology B20).'],
  ['14:00', L(88.6, -199.2), 80, 'engaged', 'The Redoutable strikes and is boarded by her officers and men (chronology B20).'],
  ['14:15', L(88.6, -199.2), 80, 'engaged', 'The Fougueux, fallen alongside her other side, is boarded and taken (chronology B21).'],
  ['15:45', L(88.6, -199.2), 80, 'moving', 'After exchanging fire with Dumanoir\'s ships (forces: Téméraire). The two prizes lashed to her (chronology B21).'],
  ['19:00', L(88.6, -199.2), 80],
]);
column('neptune', 2, 'W', 0.35, 0, '12:55');
go('neptune', [
  ['12:30', null, null, 'engaged', 'Under fire (chronology table: ½ past 12).'],
  ['13:00', L(-180, -65), 90, 'engaged', 'Passes astern of the Bucentaure after the Victory, raking her (chronology B18; forces: Neptune).'],
  ['13:10', L(20, -70), 80], ['13:25', L(130, 60), 0],
  ['13:45', L(100, 190), 340, 'engaged', 'Rakes the Santísima Trinidad: her main and mizen masts down, then the foremast (forces: Neptune; chronology B23).'],
  ['16:30', L(100, 190), 340, 'moving', 'Firing ceases (chronology table).'],
  ['19:00', L(100, 190), 340],
]);
column('leviathan', 3, 'W', 0.58, 0.08, '13:00');
go('leviathan', [
  ['13:00', null, null, 'engaged', 'Rakes the Bucentaure "within 30 yards" (forces: Leviathan).'],
  ['13:12', L(-180, -75), 90], ['13:22', L(10, -75), 85],
  ['13:40', L(190, 60), 350, 'engaged', 'Rakes the Santísima Trinidad (forces: Leviathan).'],
  ['14:20', L(250, -50), 20, 'engaged', 'Chases the Neptune (F) away (forces: Leviathan).'],
  ['14:50', L(142, 604), 350, 'engaged'],
  ['15:00', L(142, 604), 350, 'engaged', 'Runs aboard the San Agustín; Lieutenant Baldwin boards and takes her. Raked in passing by the Intrépide (forces: Leviathan).'],
  ['15:30', L(142, 604), 350, 'moving'],
  ['19:00', L(142, 604), 350],
]);
column('conqueror', 4, 'W', 0.6, 0, '13:00');
go('conqueror', [
  ['13:15', null, null, 'engaged', 'Commences action with the Bucentaure (chronology B22: her 1.35, about 13:15).'],
  ['13:28', L(-180, -80), 88],
  ['13:40', L(40, -80), 85, 'engaged', 'Rakes the Bucentaure (forces: Conqueror).'],
  ['13:50', L(140, -40), 0, 'engaged', 'On the Bucentaure\'s lee quarter: shoots away her masts (chronology B22).'],
  ['14:00', L(140, -40), 0, 'engaged', 'The Bucentaure strikes to her; Captain Atcherley of the marines goes aboard to take possession (chronology B22).'],
  ['14:05', L(140, -40), 0],
  ['14:20', L(300, 280), 340, 'engaged', 'Fires on the Santísima Trinidad, which strikes "to the Neptune and Conqueror" (chronology B23).'],
  ['15:30', L(300, 280), 340, 'engaged', 'Two lieutenants killed by one of Dumanoir\'s first shots (forces: Conqueror).'],
  ['16:45', L(420, 620), 0, 'engaged', 'With the Orion and Africa about the Intrépide (forces: Conqueror).'],
  ['17:05', L(420, 620), 0, 'moving', 'The Intrépide strikes (chronology table: her 5.25).'],
  ['19:00', L(420, 620), 0],
]);
column('britannia', 5, 'W', 1.0, 0.15, '12:30');
go('britannia', [
  ['13:30', W(-1900, 300), null, 'engaged', 'A slow ship, late; long-range fire on the centre and van (forces: Britannia; chronology table).'],
  ['14:30', W(-700, 1500)],
  ['15:00', W(200, 2150), 80, 'engaged', '"At 3.0 … passed through the line": engages the San Francisco de Asís, then the Rayo, in the confusion of the wearing van (forces: Britannia).'],
  ['15:30', W(700, 2300)], ['16:15', W(1000, 2200), null, 'moving'], ['19:00', W(1600, 2500)],
]);
column('agamemnon', 6, 'W', 1.1, 0, '12:30');
go('agamemnon', [
  ['13:30', W(-2300, -300), null, 'engaged', 'Long-range fire on the centre and van (chronology table).'],
  ['15:00', W(-600, 1200), 20, 'engaged', 'With the wearing van; hulled below the quarter by one of Dumanoir\'s ships, "four feet water an hour" (forces: Agamemnon).'],
  ['16:00', W(-600, 1200), 20, 'moving'], ['19:00', W(-400, 1300)],
]);
column('ajax', 7, 'W', 1.3, 0, '12:40');
go('ajax', [
  ['13:45', W(-2000, 200), null, 'engaged', 'Long-range fire on the centre and van (chronology table).'],
  ['15:00', W(-300, 1800), 70, 'engaged', 'A few broadsides with the wearing van (forces: Ajax).'],
  ['16:00', W(400, 1750), null, 'moving'],
  ['17:00', W(1500, 1700), 60, 'moving', 'Near the Intrépide at her surrender (forces: Ajax).'], ['19:00', W(1900, 1900)],
]);
column('orion', 8, 'W', 1.7, 0, '13:00');
go('orion', [
  ['13:30', L(-1500, -1500), null, 'engaged', 'Comes into action at the centre (chronology table).'],
  ['14:15', L(-1500, -3000), 120],
  ['14:55', L(-950, -3600), 250, 'engaged', 'A passing broadside brings down the Swiftsure (F)\'s mainmast, and she strikes to the Colossus (forces: Orion, Swiftsure).'],
  ['15:29', L(600, -2600)], ['16:04', L(900, -700)],
  ['16:35', L(520, 950), 300, 'engaged', 'Wears round the Intrépide\'s stern and lies on her lee bow: "in less than a quarter of an hour" her main and mizen fall (people: Codrington). James has her there about 16:15; round the mêlée at under 2 knots she is drawn 20 minutes later.'],
  ['17:00', L(520, 950), 300, 'moving', 'The Intrépide strikes (chronology B31).'],
  ['19:00', L(520, 950), 300],
]);
column('minotaur', 9, 'W', 2.6, 0, '13:30');
go('minotaur', [
  ['15:30', W(-1500, 1450), 110, 'engaged', 'Crosses Dumanoir\'s bows, raking at pistol shot, and heaves to between him and the admirals, exchanging broadsides as his ships pass (chronology B26; forces: Minotaur).'],
  ['16:15', Lw('16:15', -1330, 1640), 20, 'engaged', 'Closes the Neptuno (chronology B31).'],
  ['17:00', Lw('16:15', -1330, 1640), 20, 'moving', 'The Neptuno strikes (chronology B31: her 5.12; Spartiate 5.10).'],
  ['19:00', Lw('16:15', -1330, 1640), 20],
]);
column('spartiate', 10, 'W', 3.0, 0, '13:30');
go('spartiate', [
  ['15:35', W(-1650, 1300), 110, 'engaged', '"At 3.7 the Minotaur and Spartiate commenced close action" with Dumanoir\'s ships passing (forces: Spartiate).'],
  ['16:15', Lw('16:15', -1200, 1830), 290, 'engaged', 'With the Minotaur on the Neptuno; her mizen mast shot away at 4.22 (chronology B31).'],
  ['17:00', Lw('16:15', -1200, 1830), 290, 'moving', 'The Neptuno strikes (chronology B31).'],
  ['19:00', Lw('16:15', -1200, 1830), 290],
]);
go('africa', [
  ['05:45', W(-14000, 2000), 110, 'moving', 'Separated from the fleet in the night; coming in alone from the north (forces: Africa).'],
  ['09:00', W(-8000, 4000)],
  ['11:40', W(-3500, 4200), 150, 'engaged', 'Runs down the allied van from the north, "exchanging broadsides in succession" (forces: Africa; chronology table).'],
  ['12:00', W(-2600, 3700), null, null, '"broad upon the Victory\'s larboard beam, and nearly abreast of the van-ship of the combined line" as the firing begins (forces 2.1).'],
  ['13:00', W(-900, 2000)],
  ['13:45', L(-260, 230), 160, 'engaged', 'Fires on the Santísima Trinidad; her boat is refused: "Non, non" (forces: Africa; chronology B23).'],
  ['15:00', L(-300, 700)],
  ['15:30', L(150, 950), 90, 'engaged', 'Engages the Intrépide "nearly three quarters of an hour" (forces: Africa).'],
  ['17:00', L(150, 950), 90, 'moving', 'The Intrépide strikes (chronology B31).'],
  ['19:00', L(150, 950), 90],
]);

// =============================== The lee column ===============================
const SA_STERN = anchor('12:10', 'Royal Sovereign');
go('royal-sovereign', [
  ['05:45', W(...RS0545), 351, 'moving', 'Steering N by E under easy sail, a little south of the Victory (positions.md 2).'],
  ['06:50', W(...RS0650), null, 'moving', 'Bears up and leads the lee column (chronology B6).'],
  ...['08:00', '09:00', '10:00', '11:00', '11:30', '12:00'].map((t) => [t, W(...RSv(minutes(t)))]),
  ['11:00', null, null, 'moving', `Studding sails set; far ahead of her column (positions.md 4; forces 2.1). Drawn at an even ${(RP.v0 / 30.87).toFixed(1)} knots from 06:50 (a fast ship; "the fastest ships were doing a little over three knots", Corbett), falling off to a knot and a half at the line.`],
  ['12:00', null, null, 'engaged', 'The Fougueux opens the battle on her, then the Santa Ana; she holds on without replying (chronology B12).'],
  ['12:10', W(...SA_STERN), null, 'engaged', 'Breaks the line close under the Santa Ana\'s stern, raking her with guns double-shotted and the Fougueux with the other broadside (chronology B13).'],
  ['12:20', L(-124, -1821), 14, 'engaged', 'Alongside the Santa Ana\'s starboard side, so close their lower sails touch; fired on also by the Fougueux, San Leandro, San Justo and Indomptable (chronology B13; forces 6).'],
  ['14:15', L(-124, -1821), 14, 'engaged', 'The Santa Ana strikes to her (chronology B24).'],
  ['14:30', L(-124, -1821), 14, 'moving', 'Her main mast goes, carrying the mizen with it; scarcely manageable (chronology B24).'],
  ['15:30', L(-124, -1821), 60, 'moving', 'Taken in tow by the Euryalus (forces: Royal Sovereign).'],
  ['17:45', L(80, -1700), 60, 'moving', 'Collingwood shifts his flag to the Euryalus: "the Sovereign being without masts could not make my signals" (chronology B35).'],
  ['19:00', L(80, -1700), 60],
]);
const LEE = (id, k, d) => column(id, k, 'L', d, 0, '12:00');
LEE('belleisle', 1, 0.35);
go('belleisle', [
  ['12:13', null, null, 'engaged', 'Opens fire after 20 minutes under the fire of the rear (forces: Belleisle; chronology table).'],
  ['12:40', L(-200, -1990), 90, 'engaged', 'Breaks through between the Santa Ana and the Fougueux (chronology B14; forces: Belleisle).'],
  ['12:45', L(-180, -2010), 60],
  ['13:00', L(-180, -2010), 60, 'engaged', 'The Fougueux runs aboard her; her mizen goes at 13:10, the mainmast at 14:10, the foremast at 14:45 (forces: Belleisle).'],
  ['15:30', L(-180, -2010), 60, 'moving', 'Relieved by the Polyphemus, Defiance and Swiftsure, totally dismasted; her master takes possession of the Argonauta (forces: Belleisle).'],
  ['19:00', L(-180, -2010), 60],
]);
LEE('mars', 2, 0.6);
go('mars', [
  ['12:00', null, null, 'engaged', 'Raked coming down by the San Juan Nepomuceno, Pluton, Monarca and Algésiras (forces: Mars).'],
  ['12:45', L(-560, -2500), 300, 'engaged', 'Comes head to wind to avoid the Santa Ana, her stern exposed; engaged by the Pluton (forces: Mars).'],
  ['13:15', L(-560, -2500), 300, 'engaged', 'Captain Duff killed by a shot from the Pluton; Lieutenant Hennah takes command (people: Duff).'],
  ['14:45', L(-560, -2500), 300, 'moving', 'Ungovernable, her foremast gone (forces: Mars; chronology table).'],
  ['19:00', L(-560, -2500), 300],
]);
LEE('tonnant', 3, 0.85);
go('tonnant', [
  ['12:35', null, null, 'engaged', 'Opens on the Monarca and the Algésiras (chronology table).'],
  ['12:45', L(-900, -3000), 60, 'engaged', 'Rakes the Algésiras (forces: Tonnant).'],
  ['13:00', L(-760, -3045), 29, 'engaged', 'Runs the Algésiras aboard; her boarders are beaten off; the Monarca strikes to her at 13:07 and hoists her colours again. Captain Tyler wounded about 13:40 (forces: Tonnant).'],
  ['14:15', L(-760, -3045), 29, 'engaged', 'The Algésiras strikes: Lieutenant Bennett and 48 men take possession (forces: Tonnant).'],
  ['14:30', L(-760, -3045), 29, 'moving', 'The San Juan Nepomuceno hails her surrender, but her boat sinks (forces: Tonnant).'],
  ['19:00', L(-760, -3045), 29],
]);
LEE('bellerophon', 4, 1.1);
// Under the Monarca's stern, then luffing up on her lee quarter, where the Aigle runs foul of her starboard bow with
// her larboard quarter (James p. 413).
const BEL = add(add(NOON.monarca, mul(dir(116), 90)), mul(dir(206), 40)), AIG = add(add(BEL, mul(dir(116), 26)), mul(dir(26), 30));
go('bellerophon', [
  ['12:20', null, null, 'engaged', 'Opens fire (chronology table).'],
  ['12:45', L(...add(NOON.monarca, mul(dir(206), 75))), null, 'engaged', 'Passes under the Monarca\'s stern (forces: Bellerophon).'],
  ['13:00', L(...BEL), 30, 'engaged', 'Runs foul of the Aigle, yards locked; fired on by the Montañés, Swiftsure (F) and Bahama (forces: Bellerophon).'],
  ['13:11', L(...BEL), 30, 'engaged', 'Captain Cooke killed; Lieutenant Cumby takes command (people: Cooke).'],
  ['13:45', L(...BEL), 30, 'engaged', 'The Monarca strikes to her "for the last time" (forces: Monarca).'],
  ['14:50', L(...BEL), 30, 'moving'],
  ['19:00', L(...BEL), 30],
]);
LEE('colossus', 5, 1.35);
go('colossus', [
  ['12:30', null, null, 'engaged', 'Under fire coming down (chronology table).'],
  ['13:00', L(-1369, -4243), 32, 'engaged', 'Runs past the Swiftsure (F) and locks yards with the Argonaute for ten minutes (forces: Colossus).'],
  ['13:25', L(-1300, -3650), 110, 'engaged', 'Between the Swiftsure (F) and the Bahama; Captain Morris hit above the knee (forces: Colossus).'],
  ['15:00', L(-1300, -3650), 110, 'engaged', 'The Bahama and the Swiftsure (F) strike to her (forces: Colossus).'],
  ['15:10', L(-1300, -3650), 110, 'moving', 'Her mizen and main masts gone; 40 killed and 160 wounded (forces: Colossus).'],
  ['19:00', L(-1300, -3650), 110],
]);
LEE('achille', 6, 1.6);
go('achille', [
  ['12:00', null, null, 'engaged', 'Under fire coming down (chronology table).'],
  ['12:40', L(-1150, -3800), 90, 'engaged', 'Engages the Montañés for a quarter of an hour (forces: Achille).'],
  ['13:15', L(-1260, -3920), 32, 'engaged', 'Engages the Argonauta for an hour, until she shows an English jack (forces: Achille).'],
  ['15:00', L(-1260, -3920), 32, 'engaged', 'The Berwick alongside "upwards of an hour" (forces: Achille).'],
  ['16:00', L(-1260, -3920), 32, 'moving', 'The Berwick strikes to her (forces: Berwick).'],
  ['19:00', L(-1260, -3920), 32],
]);
LEE('revenge', 7, 2.0);
go('revenge', [
  ['12:10', null, null, 'engaged', 'Opens fire (chronology table: her 12.35).'],
  ['12:40', L(-1721, -4753), 80, 'engaged', 'Breaks through by the San Ildefonso (chronology table).'],
  ['13:00', L(-1550, -4850), 20, 'engaged', 'Raked by the Príncipe de Asturias and others until the Dreadnought and Thunderer come up; Captain Moorsom wounded (forces: Revenge).'],
  ['17:25', L(-1550, -4850), 20, 'moving', 'The action ceases for her (chronology B34: her 5.50).'],
  ['19:00', L(-1550, -4850), 20],
]);
LEE('polyphemus', 8, 2.4);
go('polyphemus', [
  ['14:00', L(-750, -2350), 45, 'engaged', 'Engages the Achille (F) and the Neptune (F) (chronology table).'],
  ['15:15', L(-600, -2150), 30, 'engaged', 'Takes the Belleisle\'s place on the Achille (F)\'s weather quarter; the Achille waves a jack (forces: Polyphemus).'],
  ['16:00', L(-600, -2150), 30, 'moving'],
  ['19:00', L(-600, -2150), 30],
]);
LEE('dreadnought', 9, 2.6);
go('dreadnought', [
  ['13:15', L(-550, -3480), 60, 'engaged', 'A heavy sailer, late; engages the San Juan Nepomuceno (chronology B27; forces: Dreadnought).'],
  ['14:15', L(-419, -3388), 32, 'engaged', 'Runs aboard the San Juan Nepomuceno and takes her (forces: Dreadnought).'],
  ['14:35', L(-419, -3388), 210, 'engaged'],
  ['15:20', L(-1700, -4950), 220, 'engaged', 'Fires on the Príncipe de Asturias: her last broadside shatters Gravina\'s arm (chronology B28).'],
  ['15:30', L(-1700, -4950), 220, 'moving'],
  ['19:00', L(-1700, -4950), 220],
]);
LEE('swiftsure', 10, 2.8);
go('swiftsure', [
  ['14:30', L(-1300, -2600)],
  ['15:25', L(-260, -2080), 45, 'engaged', 'Passes astern of the Belleisle, cheered, and engages the Achille (F) (forces: Swiftsure).'],
  ['15:35', L(-300, -2180), 30, 'engaged'],
  ['16:05', L(-300, -2180), 30, 'moving', 'The Achille (F) ceases firing and catches fire; she hauls off (forces: Swiftsure; chronology B32).'],
  ['16:25', L(-80, -2250), 160], ['19:00', L(-80, -2250), 160],
]);
LEE('defiance', 11, 3.1);
go('defiance', [
  ['14:10', L(-1900, -5250), 40, 'engaged', 'Engages the Príncipe de Asturias (chronology table).'],
  ['14:35', L(-1900, -5250), 40, 'moving'],
  ['15:20', L(-169, -3739), 30, 'engaged', 'Lashes herself to the Aigle; her boarders driven off after five minutes; then 25 minutes\' cannonade (forces: Defiance).'],
  ['15:30', L(-169, -3739), 30, 'moving', 'The Aigle calls for quarter; Defiance later takes possession of the San Juan Nepomuceno (forces: Defiance, Aigle).'],
  ['19:00', L(-169, -3739), 30],
]);
LEE('thunderer', 12, 3.3);
go('thunderer', [
  ['13:10', null, null, 'engaged', 'Fires on the allied rear (chronology table).'],
  ['15:00', L(-1960, -4980), 120, 'engaged', 'Wears athwart the Príncipe de Asturias\'s hawse and rakes her; the Neptune (F) comes to her aid (forces: Thunderer).'],
  ['15:45', L(-1960, -4980), 120, 'moving', 'Bears up (forces: Thunderer).'],
  ['19:00', L(-1960, -4980), 120],
]);
LEE('defence', 13, 3.6);
go('defence', [
  ['14:10', null, null, 'engaged', 'Into action (chronology B14).'],
  ['14:30', L(-1850, -4450), 60, 'engaged', 'Engages the Berwick for half an hour (forces: Defence).'],
  ['15:15', L(-1870, -4580), 30, 'engaged', 'Then the San Ildefonso (forces: Defence).'],
  ['16:00', L(-1870, -4580), 30, 'moving', 'The San Ildefonso strikes to her "after an hour and 10 minutes" (chronology table).'],
  ['19:00', L(-1870, -4580), 30],
]);
LEE('prince', 14, 4.0);
go('prince', [
  ['15:15', L(-2500, -5400), 40, 'engaged', 'The last to arrive: two broadsides into the Príncipe de Asturias (forces: Prince).'],
  ['15:50', L(-1900, -3800)], ['16:20', L(-700 - 280 * Math.sin(rad(95)), -1950 - 280 * Math.cos(rad(95)))],
  ['16:30', L(-700, -1950), 120, 'engaged', 'A broadside into the burning Achille (F) cuts her mast in two; the flaming wreck falls on the boats in her waist (chronology B32).'],
  ['16:40', L(-700, -1950), 120, 'moving', 'Lowers her boats to save the Achille\'s men: 140 saved (chronology B32).'],
  ['17:45', L(-700, -1950), 120],
  ['19:00', L(150, -50), null, 'moving', 'Making for the Santísima Trinidad, of which she takes possession that evening (chronology B23; forces: Prince, Santísima Trinidad).'],
]);

// =============================== The allied afternoon ===============================
const N = (id, dx = 0, dy = 0) => L(NOON[id][0] + dx, NOON[id][1] + dy);
// The van (forces 3, positions 9-1 from the south): fires on Nelson's column "pendant 40 minutes", then ghosts north.
for (const id of VAN) go(id, [
  ['12:15', VW(id, '12:15'), HEAD[id], 'engaged', 'The van fires on Nelson\'s column "pendant 40 minutes" (people: Dumanoir).'],
  ['12:55', VW(id, '12:55'), HEAD[id], 'moving', 'Ghosting north, with no enemy to engage (chronology B25).'],
]);
// Dumanoir's four: the anchor table's 14:30, 15:30 and 17:00 points, SSW at 1.5-2 knots after (positions.md 4).
const D17 = anchor('17:00', 'Dumanoir');
// The anchor table's course (14:30, 15:30, 17:00 points; positions.md 4-5), run at a knot and a half from 14:45 in the
// light airs ("almost breathless", Corbett), so the 15:30 and 17:00 points are reached later than the table's model times.
const DP = (() => { const pts = [[100, 3300], anchor('15:30', 'Dumanoir'), D17, add(D17, mul(dir(200), 9000))]; const arc = [0]; for (let i = 1; i < pts.length; i++) arc.push(arc[i - 1] + dist(pts[i - 1], pts[i])); return { pts, arc }; })();
const dpath = (m) => along(DP, SLOW * (m - minutes('14:45'))).p;
const DCORNER = [1, 2].map((i) => minutes('14:45') + DP.arc[i] / SLOW);
['formidable', 'duguay-trouin', 'mont-blanc', 'scipion'].forEach((id, j) => {
  const d = 5 * j;
  go(id, [
    ['14:30', VW(id, '14:30'), HEAD[id], 'moving', j === 0 ? 'Begins to wear, her boats towing her round; Duguay-Trouin, Mont-Blanc and Scipion follow (chronology B25; positions.md 2).' : null],
    [hhmm(minutes('14:45') + d), W(...dpath(minutes('14:45'))), null, 'moving'],
    [hhmm(minutes('15:00') + d), W(...dpath(minutes('15:00'))), null, 'engaged', j === 0 ? 'Passes to windward of the British centre: raked by the Minotaur and Spartiate at pistol shot, firing on the Victory, Téméraire and Royal Sovereign at long range (chronology B26).' : null],
    [hhmm(minutes('15:30') + d), W(...dpath(minutes('15:30')))],
    [hhmm(Math.round(DCORNER[0]) + d), W(...dpath(Math.round(DCORNER[0]))), null, 'moving', j === 0 ? '"tenir le vent avec le Formidable, le Mont Blanc, le Duguay-Trouin et le Scipion, et porter au Sud" (Dumanoir; chronology B26). At a knot and a half, at the anchor table\'s 15:30 point about 15:50.' : null],
    [hhmm(Math.round(DCORNER[1]) + d), W(...dpath(Math.round(DCORNER[1])))],
    ['19:00', W(...dpath(minutes('19:00') - d))],
  ]);
});
go('neptuno', [
  ['14:30', VW('neptuno', '14:30'), HEAD.neptuno, 'moving', 'Wears to follow Dumanoir: "le Neptuno seul se rangea au vent" (chronology B25).'],
  ['15:15', W(100, 3300), 200], ['15:45', W(...dpath(minutes('15:15'))), null, 'engaged', 'Cut off by the Minotaur and Spartiate (chronology B26; forces: Neptuno).'],
  ['16:15', Lw('16:15', -1300, 1750), 200, 'engaged', 'Closed by the Minotaur and Spartiate (chronology B31).'],
  ['17:00', Lw('16:15', -1300, 1750), 200, 'captured', 'Strikes: the last Spanish ship to strike (chronology B31: Spartiate 5.10, Minotaur 5.12; Collingwood ½ past 4).'],
  ['19:00', Lw('16:15', -1300, 1750), 200],
]);
go('intrepide', [
  ['14:15', VW('intrepide', '14:15'), HEAD.intrepide, 'moving', 'Wears with her one boat, fouls the Mont-Blanc and heads for the Bucentaure: "Lou capou sur lou Bucentaurot" (forces: Intrépide).'],
  ['15:00', null, null, 'engaged', 'Rakes the Leviathan in passing (forces: Intrépide).'],
  ['15:15', L(380, 850), 0, 'engaged', 'Engaged by the Africa from 15:30 and the Orion from about 16:15; four ships on her, then five (forces: Intrépide).'],
  ['17:00', L(380, 850), 0, 'captured', 'Strikes, the last French ship to do so: "la moitié de mon équipage tué ou blessé" (chronology B31; forces: Intrépide).'],
  ['19:00', L(380, 850), 0],
]);
go('rayo', [
  ['14:30', VW('rayo', '14:30'), HEAD.rayo, 'moving', 'Wears late, "su socorro llegó tarde", and runs to leeward (forces: Rayo; chronology B25).'],
  ['15:00', W(500, 3200), null, 'engaged', 'The Britannia engages her (forces: Rayo).'], ['15:30', W(1000, 2800), null, 'moving'],
]);
go('san-francisco', [
  ['14:30', VW('san-francisco', '14:30'), HEAD['san-francisco'], 'moving', 'Hardly engaged; runs to leeward (forces: San Francisco de Asís; chronology B25).'],
  ['15:00', W(800, 2000), null, 'engaged', 'The Britannia engages her briefly (forces: San Francisco de Asís).'], ['15:15', W(1000, 1900), null, 'moving'],
]);
go('san-agustin', [
  ['12:20', N('san-agustin'), HEAD['san-agustin'], 'engaged', 'Fires on Nelson\'s column; Ferrer has her fire the first shot of the day at 11:45 by the Spanish clock (forces: San Agustín).'],
  ['14:30', N('san-agustin'), HEAD['san-agustin'], 'engaged', 'Bears down at the Santísima Trinidad\'s signal (forces: San Agustín).'],
  ['14:50', L(120, 600), 170, 'engaged'],
  ['15:00', L(120, 600), 170, 'captured', 'Raked and boarded by the Leviathan (forces: San Agustín; Conqueror\'s log has 3.50). 180 killed and 200 wounded by Cagigal\'s report.'],
  ['19:00', L(120, 600), 170],
]);
go('heros', [
  ['12:20', N('heros'), HEAD.heros, 'engaged', 'On the Santísima Trinidad\'s larboard bow, firing on Nelson\'s column; Captain Poulain killed in the opening fire (forces: Héros).'],
  ['13:30', N('heros'), HEAD.heros, 'moving'],
  ['14:15', N('heros'), HEAD.heros, 'moving', 'Wears and runs to leeward to join Gravina (forces: Héros).'],
  ['14:45', L(600, 750), 90], ['15:15', L(900, 600), 120],
]);
go('trinidad', [
  ['12:20', N('trinidad'), HEAD.trinidad, 'engaged', 'Fires on the Victory as she comes down (chronology B15).'],
  ['12:45', L(-10, 150), 0, 'engaged', 'Closes up on the Bucentaure so that Nelson cannot pass ahead of her (forces 3; people: Cisneros).'],
  ['14:15', L(-10, 150), 0, 'engaged', 'Her main and mizen masts shot away, then the foremast (chronology B23).'],
  ['14:30', L(-10, 150), 0, 'captured', 'Totally dismasted and silent: struck by the British logs; the Spanish account has her fight on until 4 o\'clock, and the Prince takes possession that evening (chronology B23).'],
  ['19:00', L(-10, 150), 0],
]);
go('bucentaure', [
  ['12:20', N('bucentaure'), HEAD.bucentaure, 'engaged', 'Fires the first shot at the Victory, which falls short (chronology B15).'],
  ['12:50', N('bucentaure'), HEAD.bucentaure, 'engaged', 'Raked through her stern by the Victory: "nearly 400" of her men down and 20 guns dismounted, by her officers (chronology B17).'],
  ['14:00', N('bucentaure'), HEAD.bucentaure, 'captured', 'Dismasted, strikes to the Conqueror (chronology B22: Conqueror 2.5, Spartiate 1.42; Magendie "après trois heures et un quart de combat").'],
  ['19:00', N('bucentaure'), HEAD.bucentaure],
]);
go('redoutable', [
  ['12:30', N('redoutable'), HEAD.redoutable, 'engaged', 'Opens on the Victory coming down (chronology B15).'],
  ['12:45', L(0, -160), 0, 'engaged', 'Closes up astern of the Bucentaure, "son beaupré [touchait] le couronnement du vaisseau amiral" (forces 3).'],
  ['13:00', L(56.5, -169), 75, 'engaged', 'The Victory runs on board her; musketry and grenades from her tops (chronology B18; people: Lucas).'],
  ['13:10', L(84.3, -174.6), 80, 'engaged', 'Locked to the Victory, drifting to leeward (chronology B18).'],
  ['13:35', L(84.3, -174.6), 80, 'engaged', 'Her men try to board the Victory (chronology B20).'],
  ['13:40', L(84.3, -174.6), 80, 'engaged', 'The Téméraire falls aboard her other side (chronology B20).'],
  ['14:00', L(84.3, -174.6), 80, 'captured', 'Strikes; boarded from the Téméraire. 300 killed and 222 wounded of 643 (chronology B20: Victory\'s log 1.30, the procès-verbal "à 2 hs 1/2"; forces: Redoutable).'],
  ['19:00', L(84.3, -174.6), 80],
]);
go('neptune-fr', [
  ['12:20', N('neptune-fr'), 0, 'engaged', 'Fallen well to leeward of her place, on the Bucentaure\'s lee quarter (forces 3).'],
  ['13:00', L(330, -120), 350, 'engaged', 'Rakes the Victory\'s bows, then the Téméraire (chronology B17; forces: Neptune).'],
  ['13:50', L(330, -120), 350], ['14:10', L(200, -900)],
  ['14:30', L(80, -1960), 175, 'engaged', 'Across the Belleisle\'s bow (forces: Belleisle).'],
  ['14:35', L(80, -1960), 170], ['15:05', L(300, -3000)], ['15:40', L(-300, -4600)],
  ['16:05', L(-1300, -5200), 300, 'engaged', 'With the Príncipe de Asturias and San Justo against the Revenge and Thunderer (forces: Neptune).'],
  ['16:15', L(-1300, -5200), 300, 'moving', 'Recalled by Gravina (forces: Neptune).'],
]);
go('san-leandro', [
  ['12:05', N('san-leandro'), HEAD['san-leandro'], 'engaged', 'Wears to rake the Royal Sovereign (forces: San Leandro).'],
  ['13:30', L(250, -1300), 10, 'engaged', 'Fires on the mêlée about the Victory and Bucentaure (forces: San Leandro).'],
  ['14:30', L(250, -1300), 10, 'moving'],
]);
go('san-justo', [
  ['12:05', N('san-justo'), HEAD['san-justo'], 'engaged', 'Fires on the Royal Sovereign, then on the Belleisle passing (forces: San Justo).'],
  ['13:30', L(550, -1600), 10, 'engaged'], ['14:00', L(550, -1600), 10, 'moving'],
]);
go('indomptable', [
  ['12:05', N('indomptable'), HEAD.indomptable, 'engaged', 'Fires on the Royal Sovereign and the Belleisle (forces: Indomptable; her report is lost).'],
  ['13:30', L(500, -2150), 10, 'engaged'], ['14:00', L(500, -2150), 10, 'moving'],
]);
go('santa-ana', [
  ['12:00', N('santa-ana'), HEAD['santa-ana'], 'engaged', 'Fires on the Royal Sovereign coming down (chronology B12).'],
  ['12:10', N('santa-ana'), HEAD['santa-ana'], 'engaged', 'Raked through her stern by the Royal Sovereign: "nearly 400" down, 14 guns disabled (forces: Royal Sovereign).'],
  ['14:05', N('santa-ana'), HEAD['santa-ana'], 'engaged'],
  ['14:15', L(-40, -1700), 40, 'captured', 'Crosses ahead of the Royal Sovereign, broaches to, loses her masts and strikes (chronology B24: Collingwood 2.20, James about 2.15). 97 killed and 141 wounded (Clowes).'],
  ['19:00', L(-40, -1700), 40],
]);
go('fougueux', [
  ['12:00', N('fougueux'), HEAD.fougueux, 'engaged', 'Opens the battle: her colours hoisted and saluted "d\'une bordée entière" at the Royal Sovereign (chronology B12; forces: Fougueux).'],
  ['12:10', N('fougueux'), HEAD.fougueux, 'engaged', 'Raked by the Royal Sovereign\'s other broadside (chronology B13).'],
  ['12:50', N('fougueux'), HEAD.fougueux],
  ['13:00', L(-167.5, -2031.7), 60, 'engaged', 'Runs aboard the Belleisle (forces: Belleisle).'],
  ['13:20', L(-167.5, -2031.7), 60], ['13:56', L(93 - 220 * Math.sin(rad(70)), -223.8 - 220 * Math.cos(rad(70)))],
  ['14:10', L(93, -223.8), 80, 'engaged', 'Falls alongside the Téméraire\'s starboard side (chronology B21).'],
  ['14:15', L(93, -223.8), 80, 'captured', 'Boarded and taken by the Téméraire\'s men; Captain Baudoin mortally wounded (chronology B21; forces: Fougueux).'],
  ['19:00', L(93, -223.8), 80],
]);
go('monarca', [
  ['12:30', N('monarca'), HEAD.monarca, 'engaged', 'Fires on the Mars and the Tonnant coming down (forces: Mars).'],
  ['13:07', N('monarca'), HEAD.monarca, 'engaged', 'Strikes to the Tonnant, and hoists her colours again (forces: Monarca).'],
  ['13:45', N('monarca'), HEAD.monarca, 'captured', 'Strikes to the Bellerophon "for the last time" (forces: Monarca).'],
  ['19:00', N('monarca'), HEAD.monarca],
]);
go('pluton', [
  ['12:30', N('pluton'), HEAD.pluton, 'engaged', 'Passes to windward of the Monarca and closes on the Fougueux (people: Cosmao).'],
  ['12:45', L(-380, -2620), 20, 'engaged', 'Fights the Mars (forces: Pluton).'],
  ['13:30', L(-380, -2620), 20, 'engaged', 'Stands away south-east to join Gravina (people: Cosmao).'],
  ['13:45', L(-150, -2650)], ['14:05', L(-150, -3150), 180, 'engaged'],
  ['16:15', L(-150, -3150), 180, 'moving', 'Goes to Gravina\'s rally (forces: Pluton).'],
]);
go('algesiras', [
  ['12:40', N('algesiras'), HEAD.algesiras, 'engaged', 'Raked by the Tonnant (forces: Tonnant).'],
  ['13:00', N('algesiras'), HEAD.algesiras, 'engaged', 'Fouls the Tonnant; Magon leads the boarders, who are beaten off (people: Magon).'],
  ['14:15', N('algesiras'), HEAD.algesiras, 'captured', 'Strikes to the Tonnant (forces: Algésiras: "une heure plus tard disent les français"). 77 killed and 142 wounded (Desbrière).'],
  ['19:00', N('algesiras'), HEAD.algesiras],
]);
go('bahama', [
  ['12:45', N('bahama'), HEAD.bahama, 'engaged', 'Fires on the Bellerophon, then the Colossus (forces: Bahama).'],
  ['15:00', N('bahama'), HEAD.bahama, 'captured', 'Her mainmast gone, shows "an English jack from the hen-coops on her poop": struck to the Colossus (forces: Bahama).'],
  ['19:00', N('bahama'), HEAD.bahama],
]);
go('aigle', [
  ['12:30', N('aigle'), HEAD.aigle, 'engaged'],
  ['12:50', L(...AIG), 30, 'engaged', 'Fouls the Bellerophon, yards locked; grenades from her tops (forces: Aigle).'],
  ['13:40', L(...AIG), 30, 'engaged', 'Drops astern of the Bellerophon (forces: Bellerophon).'],
  ['14:10', L(-150, -3750), 30, 'engaged', 'Engaged by the Revenge in passing (forces: Revenge).'],
  ['15:30', L(-150, -3750), 30, 'captured', 'Strikes to the Defiance (forces: Aigle, Defiance; James about 15:30). "les deux tiers de l\'équipage hors de combat".'],
  ['19:00', L(-150, -3750), 30],
]);
go('montanes', [
  ['12:40', N('montanes'), HEAD.montanes, 'engaged', 'Fires on the Bellerophon and the Achille (forces: Montañés).'],
  ['12:55', N('montanes'), HEAD.montanes, 'engaged', '"in less than a quarter of an hour the Montanez sheered off" (forces: Montañés).'],
  ['13:30', L(-500, -4000), 60, 'moving'],
]);
go('argonauta', [
  ['12:40', N('argonauta'), HEAD.argonauta, 'engaged', 'Fires on the Belleisle passing, then the Achille for an hour (forces: Argonauta).'],
  ['14:15', N('argonauta'), HEAD.argonauta, 'captured', 'Throws "an English jack or ensign over her larboard quarter"; the Belleisle\'s master takes possession about 15:30 (forces: Argonauta).'],
  ['19:00', N('argonauta'), HEAD.argonauta],
]);
go('swiftsure-fr', [
  ['12:50', N('swiftsure-fr'), HEAD['swiftsure-fr'], 'engaged', 'Fires on the Bellerophon (forces: Swiftsure (F)).'],
  ['13:20', L(-1430, -3900), 32, 'engaged', 'Fights the Colossus (forces: Colossus).'],
  ['15:00', L(-1430, -3900), 32, 'captured', 'Her mainmast brought down by the Orion\'s passing broadside; strikes to the Colossus (forces: Swiftsure (F); her captain "3 h. 40").'],
  ['19:00', L(-1430, -3900), 32],
]);
go('argonaute', [
  ['12:50', N('argonaute'), HEAD.argonaute, 'engaged'],
  ['13:00', L(-1350, -4255), 32, 'engaged', 'Yards locked with the Colossus: "une demi-heure de combat sanglant" by her captain, ten minutes by James (forces: Argonaute).'],
  ['13:10', L(-1350, -4255), 32],
  ['13:40', L(-900, -4350), 60, 'engaged', 'Draws off to leeward; the Hermione flies her number with the signal to engage (forces: Argonaute).'],
  ['15:15', L(-900, -4350), 60, 'moving', 'Leaves the line (forces: Argonaute).'],
]);
go('san-ildefonso', [
  ['12:35', N('san-ildefonso'), HEAD['san-ildefonso'], 'engaged', 'Engaged by the Revenge, then the Defiance, Dreadnought, Polyphemus and Thunderer in passing (forces: San Ildefonso).'],
  ['16:00', N('san-ildefonso'), HEAD['san-ildefonso'], 'captured', 'Strikes to the Defence after an hour\'s action (forces: San Ildefonso).'],
  ['19:00', N('san-ildefonso'), HEAD['san-ildefonso']],
]);
const ACH = [-400, -2080];  // the French Achille from 14:00 until she blew up
go('achille-fr', [
  ['12:30', N('achille-fr'), HEAD['achille-fr'], 'engaged'],
  ['12:40', N('achille-fr'), HEAD['achille-fr'], 'engaged', 'Passes the British Achille (forces: Achille).'],
  ['13:00', L(-1350, -4350)], ['13:20', L(-700, -3750)], ['13:40', L(-480, -2850)],
  ['14:00', L(...ACH), 30, 'engaged', 'On the Belleisle\'s quarter, then fought by the Polyphemus and the Swiftsure (forces: Belleisle, Achille (F)).'],
  ['16:00', L(...ACH), 30, 'moving', 'Silenced; on fire in her fore-top, her engine destroyed by shot. Her officers say her colours never came down (chronology B32; forces: Achille (F)).'],
  ['16:30', L(...ACH), 30, 'moving', 'A broadside from the Prince cuts the burning mast in two; it falls on the boats in her waist (chronology B32).'],
  ['17:40', L(...ACH), 30, 'destroyed', 'Blows up (chronology B32: nine logs give 5.10 to 6.15; James 5.45). About 200 saved of some 700 (forces: Achille (F)).'],
  ['19:00', L(...ACH), 30],
]);
go('principe', [
  ['12:30', N('principe'), HEAD.principe, 'engaged', 'Engaged in turn by the Revenge, Defiance, Dreadnought, Polyphemus, Thunderer and Prince (forces: Príncipe de Asturias).'],
  ['15:20', N('principe'), HEAD.principe, 'engaged', 'Gravina\'s left arm shattered (chronology B28).'],
  ['15:30', N('principe'), HEAD.principe, 'engaged', 'Hoists the signal for a general rally, preparatory to a withdrawal to Cádiz (chronology B28).'],
  ['16:00', N('principe'), HEAD.principe, 'moving', '"dragging herself very slowly off to leeward" (Jugan; chronology B29).'],
]);
const PR16 = at('principe', '16:00'), PR1645 = add(PR16, mul(dir(100), 1350)), PR19 = add(PR1645, mul(dir(40), 35 * 135));
go('principe', [['16:45', W(...PR1645), 40, 'moving', 'Taken in tow by the Thémis (chronology B29).'], ['19:00', W(...PR19), 40]]);
go('berwick', [
  ['13:30', N('berwick'), HEAD.berwick, 'moving'], ['14:00', L(-2000, -4800)],
  ['14:30', L(-1600, -4450), 32, 'engaged', 'Engaged by the Defence for half an hour (forces: Defence).'],
  ['15:00', L(-1241, -3932), 32, 'engaged', 'Alongside the British Achille "upwards of an hour" (forces: Achille).'],
  ['16:00', L(-1241, -3932), 32, 'captured', 'Strikes to the Achille; Captain Filhol-Camas killed; "ayant perdu 250 hommes" (forces: Berwick).'],
  ['19:00', L(-1241, -3932), 32],
]);
go('san-juan', [
  ['12:15', N('san-juan'), HEAD['san-juan'], 'moving', 'Last in the line; presses up to leeward of it (forces 3, "Doubt").'],
  ['12:35', L(-1500, -5300), null, 'engaged'],
  ['13:15', L(-400, -3400), 32, 'engaged', 'Fought in turn by the Belleisle, Mars, Tonnant, Bellerophon and Dreadnought (forces: San Juan Nepomuceno).'],
  ['14:00', L(-400, -3400), 32, 'engaged', 'Churruca\'s right leg almost taken off by a round shot: "It is nothing — go on firing!" (chronology B27, after Galdós).'],
  ['14:30', L(-400, -3400), 32, 'captured', 'Hails her surrender to the Tonnant; the Dreadnought takes possession (chronology B27).'],
  ['19:00', L(-400, -3400), 32],
]);

// ---- Frigates and brigs: the allies' "in an inner line considerably to leeward of the fighting line", each abreast of
// a squadron (forces 3); the British to windward of the columns, repeating signals (forces 2.3).
const FRIG = [
  ['cornelie', 'Cornélie (40), Captain André-Jules-François de Martineng', 'Cornélie', 'fifth-rate', 330, 47.4, 'formidable', [1700, 0]],
  ['hortense', 'Hortense (40), Captain Delamarre de La Meillerie', 'Hortense', 'fifth-rate', 330, 48.75, 'bucentaure', [1600, -300]],
  ['furet', 'Furet (brig, 16), Lieutenant Demay', 'Furet', 'sixth-rate', 120, 32, 'bucentaure', [1700, -800]],
  ['rhin', 'Rhin (40), Captain Michel Chesneau', 'Rhin', 'fifth-rate', 330, 47.4, 'santa-ana', [1600, 0]],
  ['hermione', 'Hermione (40), Captain Jean-Michel Mahé', 'Hermione', 'fifth-rate', 330, 48.75, 'algesiras', [1600, 0]],
  ['themis', 'Thémis (40), Captain Nicolas-Joseph-Pierre Jugan', 'Thémis', 'fifth-rate', 330, 42.8, 'principe', [1500, 300]],
  ['argus', 'Argus (brig, 16), Lieutenant Taillard', 'Argus', 'sixth-rate', 120, 29.2, 'principe', [1500, -300]],
];
FRIG.forEach(([id, name, short, ech, crew, len, of, off], j) => {
  ship(id, 'fr', name, short, ech, crew, len, ech === 'fifth-rate' ? 11 : 8);
  const p = add(NOON[of], off), van = of === 'formidable';
  morning(id, 40 + j, p, HEAD[of], van ? W : L);
  go(id, [['12:00', null, null, 'moving', j === 0 ? 'To leeward of Dumanoir\'s squadron, repeating signals (forces 3).' : of === 'santa-ana' ? 'Abreast of the Santa Ana, seen repeating signals by the Royal Sovereign (forces 3).' : 'To leeward of the line, repeating signals (forces 3).']]);
  if (van) go(id, [['14:30', W(...add(p, VD('14:30'))), HEAD[of]]]);
  else go(id, [['14:30', L(...p), HEAD[of]]]);
});
/** Two points before a frigate falls in with the fleet at time t at place p, on its course (70) at 63 m a minute: she
 *  runs down to the south of her place, wears (bearing away through south and east, not on the spot) and comes up
 *  astern of it, so a run to the WSW turns into the fleet's ENE in two bends of about 80°. */
const wearOnto = (t, p) => { const m = minutes(t), b = add(p, mul(dir(250), 63 * 12)), a = add(b, mul(dir(320), 50 * 10));
  return [[hhmm(m - 22), W(...a), null], [hhmm(m - 12), W(...b), null]]; };
// Frigates and crews are Wikipedia's or nominal (forces 2.3, 5); the French frigates' and brigs' crews are not given in the notes:
// 330 and 120 are left as round figures [estimated].
go('euryalus', [
  ['05:45', W(-11672, -481), 250, 'moving', 'Between the fleets: "the body of the enemy\'s fleet ESE 5 or 6 miles. English fleet WSW" (positions.md 2).'],
  ...wearOnto('08:00', add(Vat(minutes('08:00')), mul(dir(295), 400))),
  ['08:00', W(...add(Vat(minutes('08:00')), mul(dir(295), 400))), 70, 'moving', 'On the Victory\'s larboard quarter; Blackwood aboard the flagship (people: Blackwood).'],
  ['12:00', W(...add(V_12, mul(dir(295), 400))), 70, 'moving', 'Blackwood goes back to her as the shot begins to pass over (people: Blackwood).'],
  ['13:00', L(-1800, -1200), 60, 'moving', 'Repeats Collingwood\'s signals (people: Blackwood).'],
  ['14:55', L(-1800, -1200), 60],
  ['15:30', L(6, -1746), 60, 'moving', 'Takes the Royal Sovereign in tow (forces: Euryalus).'],
  ['17:45', L(210, -1625), 60, 'moving', 'Collingwood hoists his flag in her (chronology B35).'],
  ['19:00', L(210, -1625), 60],
]);
go('sirius', [
  ['05:45', W(-11000, -1800), 250, 'moving', 'With the Euryalus, watching the allies (forces: Sirius).'],
  ...wearOnto('08:00', add(Vat(minutes('08:00')), mul(dir(340), 900))),
  ['08:00', W(...add(Vat(minutes('08:00')), mul(dir(340), 900))), 70],
  ['12:00', W(...add(V_12, mul(dir(340), 1200))), 70],
  ['13:00', L(-2600, 400), 60, 'moving', 'To windward of the centre (forces 2.3).'], ['19:00', L(-2600, 400), 60],
]);
go('phoebe', [
  ['05:45', W(-15000, -2000), 70, 'moving', 'To windward of the columns (forces 2.3).'],
  ['12:00', W(-4400, 1500), 70], ['13:00', L(-2500, 1800), 60], ['19:00', L(-2500, 1800), 60],
]);
go('naiad', [
  ['05:45', W(...add(RS0545, [2500, 1500])), 70, 'moving', 'Repeating signals (forces 2.3).'],
  ['12:00', W(...add(RS_12, [-2200, 500])), 70], ['13:00', L(-2800, -2500), 60], ['19:00', L(-2800, -2500), 60],
]);
for (const [id, off, d] of [['pickle', [1500, -1500], [150, -120]], ['entreprenante', [2000, -800], [-150, -100]]]) go(id, [
  ['05:45', W(...add(RS0545, off)), 351, 'moving', 'With the fleet (forces 2.3).'],
  ['12:00', W(...add(RS_12, [-2500 + off[0] / 5, -3000])), 70],
  ['13:00', L(-2600 + off[0] / 5, -3200), 60], ['16:15', L(-2600 + off[0] / 5, -3200), 60],
  ['17:00', L(...add(ACH, d)), 60, 'moving', 'Her boats save men of the burning Achille (forces 2.3; chronology B32).'],
  ['19:00', L(...add(ACH, d)), 60],
]);
go('themis', [
  ['16:30', null, null, 'moving'],
  ['16:45', W(...add(PR1645, mul(dir(40), 200))), 40, 'moving', 'Takes the Príncipe de Asturias in tow for Cádiz (forces: Thémis; chronology B29).'],
  ['19:00', W(...add(PR19, mul(dir(40), 200))), 40],
]);

// ---- Gravina's group making for Cádiz: the anchor table's 17:00 point taken as its head, NE at 2.5 knots (positions.md 4);
// each ship bears away to leeward first, then takes her place in two loose columns.
const G17 = anchor('17:00', 'Gravina'), GHEAD = (m) => add(G17, mul(dir(40), 40 * (m - minutes('17:00'))));
const slot = (k, m, frig) => add(add(GHEAD(m), mul(dir(40), -(frig ? 250 + 600 * k : 350 * k))), mul(dir(130), frig ? 750 : k % 2 ? 220 : 0));
function escape(id, t0, k, frig = false, note = null) {
  // Bear away 600 m and then make for the ship's place in the group at 19:00, at no more than 1.3 knots ("light variable
  // winds", Euryalus at 16:00): a ship too far back for that strings out behind and is short of her place at 19:00.
  // Lying to, she wears round to the east at 8° a minute (site/battle-time.js, SHIP_TURN) in the second half of the
  // stretch before t0; where that is too short, she wears where she lies for the rest before bearing away.
  const V = 40, m0 = minutes(t0), p0 = atL(id, t0), p1 = [Math.max(p0[0] + 600, 1000), p0[1]];
  const before = SHIPS.get(id).pts.filter((p) => p.m < m0 && p.place).at(-1);
  const f0 = SHIPS.get(id).pts.filter((p) => p.m <= m0 && p.facing != null).at(-1)?.facing ?? 90;
  const lying = before && dist(at(id, before.t), at(id, t0)) / (m0 - before.m) < 10;
  const need = Math.ceil(Math.abs((((90 - f0) % 360) + 540) % 360 - 180) / 8) - (lying ? Math.floor((m0 - before.m) / 2) : 0);
  const mw = m0 + (lying ? Math.max(0, need) : 0);
  const m1 = mw + Math.max(15, Math.ceil(dist(p0, p1) / V)), w1 = add(p1, dr(m1)), goal = slot(k, minutes('19:00'), frig);
  const f = Math.min(1, V * (minutes('19:00') - m1) / dist(w1, goal));
  go(id, [
    [t0, null, f0, 'moving', note],
    ...(mw > m0 ? [[hhmm(mw), L(...p0), 90]] : []),
    [hhmm(m1), L(...p1), null],
    ['19:00', W(...lerp(w1, goal, f)), 40],
  ]);
}
const RALLY = 'Bears away to join Gravina\'s rally and make for Cádiz (chronology B29).';
escape('rayo', '15:30', 0, false, RALLY);
escape('san-francisco', '15:15', 1, false, RALLY);
escape('heros', '15:15', 2, false, 'Rallies to the Príncipe de Asturias (forces: Héros).');
escape('san-leandro', '16:00', 3, false, RALLY);
escape('san-justo', '16:00', 4, false, RALLY);
escape('indomptable', '16:00', 5, false, RALLY);
escape('neptune-fr', '16:15', 6, false, null);
escape('argonaute', '15:30', 7, false, RALLY);
escape('montanes', '16:00', 8, false, RALLY);
escape('pluton', '16:15', 9, false, null);
['cornelie', 'hortense', 'furet', 'rhin', 'hermione', 'argus'].forEach((id, j) => escape(id, '16:00', j, true, j ? null : 'The frigates and brigs follow Gravina towards Cádiz (chronology B29).'));

// =============================== Emit the ships ===============================
for (const s of SHIPS.values()) {
  const P = s.pts;
  // fill places left null, straight between their neighbours (in true metres at their times)
  const known = P.map((p, i) => (p.place ? i : -1)).filter((i) => i >= 0);
  for (let i = 0; i < P.length; i++) if (!P[i].place) {
    const a = known.filter((k) => k < i).at(-1), b = known.find((k) => k > i);
    const A = toW(P[a].t, P[a].place), B = b != null ? toW(P[b].t, P[b].place) : A;
    P[i].place = W(...(b != null ? lerp(A, B, (P[i].m - P[a].m) / (P[b].m - P[a].m)) : A));
  }
  let st = 'moving';
  U(s.id, s.side, s.name, s.short, 'ship', s.echelon, s.crew, s.cmd, P.map((p) => { st = p.state || st; return [p.t, toW(p.t, p.place), p.facing, s.beam, s.len, st, p.note]; }));
}

// =============================== People (notes/people.md; chronology for the times) ===============================
// A mark stays on the map where an event happened; ships move on, so only wounds, deaths and surrenders keep a place
// (site/people.js draws one for every event with one).
const E = (t, kind, text, at) => ev(t, kind, text, ['killed', 'wounded', 'captured'].includes(kind) ? at : null);
P('nelson', 'Horatio, Viscount Nelson', 'Vice-admiral of the white, commander-in-chief; in the Victory', 'gb', [['05:45', 'victory'], ['19:00', 'victory']], [
  E('06:10', 'command', 'Signals the fleet to form the order of sailing in two columns, then to prepare for battle; at 06:50 to bear up (chronology B6).', 'victory'),
  E('11:30', 'command', 'Signals the fleet to prepare to anchor at the close of day (chronology B9).', 'victory'),
  E('11:45', 'command', '"Mr. Pasco, I wish to say to the Fleet, England confides that every man will do his duty." Pasco substitutes "expects", which is in the vocabulary; then No. 16, close action (chronology B10, B11).', 'victory'),
  E('12:00', 'action', 'Sends Blackwood away as the shot begins to pass over: "God bless you, Blackwood; I shall never speak to you again" (people.md).', 'victory'),
  E('12:30', 'action', '"This is too warm work, Hardy, to last long" (chronology B15).', 'victory'),
  E('12:50', 'action', '"it does not signify which we run on board of; go on board which you please; take your choice" (chronology B17).', 'victory'),
  E('13:20', 'wounded', 'Shot from the Redoutable\'s mizen top while walking the quarterdeck with Hardy: "They have done for me at last, Hardy … my backbone is shot through." Carried below, his face covered with his handkerchief. About 13:15 by Beatty and the Victory\'s log, 13:25 by James (chronology B19).', 'victory'),
  E('14:25', 'action', 'Hardy\'s first visit to the cockpit: "Well, Hardy, how goes the battle? How goes the day with us?" (people.md).', 'victory'),
  E('15:30', 'action', 'Hardy\'s second visit: "That is well, but I bargained for twenty … Anchor, Hardy, anchor!" (people.md; chronology B37).', 'victory'),
  E('16:30', 'killed', 'Dies of his wound, "at thirty minutes past four o\'clock" by Beatty and the Victory\'s log; Collingwood\'s journal and Beatty\'s own reckoning put it nearer four, so the time is uncertain by about half an hour either way (chronology B33).', 'victory'),
], 'horatio-nelson');   // World at War's commander page (people.md)
P('hardy', 'Thomas Masterman Hardy', 'Captain of the Victory', 'gb', [['05:45', 'victory'], ['16:35', 'victory'], ['16:50', 'royal-sovereign'], ['17:05', 'royal-sovereign'], ['17:20', 'victory'], ['19:00', 'victory']], [
  E('12:25', 'action', 'Nelson\'s secretary Scott is killed while talking with him (people.md).', 'victory'),
  E('12:45', 'action', 'A splinter bruises his foot and tears off his shoe buckle (people.md).', 'victory'),
  E('12:50', 'action', 'Tells Nelson it is impracticable to pass through the line without running on board a ship; chooses the Redoutable (chronology B17).', 'victory'),
  E('13:20', 'action', 'Beside Nelson when he falls; has him carried below (people.md).', 'victory'),
  E('13:35', 'action', 'On the near-empty quarterdeck as the Redoutable\'s men try to board (people.md).', 'victory'),
  E('14:25', 'action', 'First visit to Nelson in the cockpit (people.md).', 'victory'),
  E('15:30', 'action', 'Second visit: "fourteen or fifteen having surrendered"; "Kiss me, Hardy" (people.md).', 'victory'),
  E('16:50', 'action', 'Goes with Blackwood to Collingwood with the news of Nelson\'s death (people.md; chronology B33).', 'royal-sovereign'),
]);
P('scott', 'John Scott', 'Nelson\'s public secretary; in the Victory', 'gb', [['05:45', 'victory'], ['12:25', 'victory']], [
  E('12:25', 'killed', 'Killed by a round shot while talking with Hardy, soon after the fire opened on the Victory (people.md).', 'victory'),
]);
P('pasco', 'John Pasco', 'Flag lieutenant of the Victory', 'gb', [['05:45', 'victory'], ['19:00', 'victory']], [
  E('11:45', 'action', 'Hoists "England expects that every man will do his duty", then No. 16 for close action, kept up "until shot away" (chronology B10, B11).', 'victory'),
  E('13:40', 'wounded', 'Wounded; the time is not given (people.md: in the cockpit he tells Nelson of another ship struck).', 'victory'),
]);
P('beatty', 'William Beatty', 'Surgeon of the Victory', 'gb', [['05:45', 'victory'], ['19:00', 'victory']], [
  E('13:30', 'action', 'Tends Nelson in the cockpit until his death; his Authentic Narrative (1807) is the source of the cockpit scenes (people.md).', 'victory'),
  E('16:30', 'action', '"His Lordship had breathed his last, at thirty minutes past four o\'clock" (chronology B33).', 'victory'),
]);
P('collingwood', 'Cuthbert Collingwood', 'Vice-admiral of the blue, second in command; in the Royal Sovereign', 'gb', [['05:45', 'royal-sovereign'], ['17:44', 'royal-sovereign'], ['17:45', 'euryalus'], ['19:00', 'euryalus']], [
  E('12:10', 'action', 'Breaks the line astern of the Santa Ana: "Rotherham, what would Nelson give to be here!" (chronology B13).', 'royal-sovereign'),
  E('14:15', 'action', 'The Santa Ana strikes to him (chronology B24).', 'royal-sovereign'),
  E('15:40', 'command', 'Signals the fleet to come to the wind in succession on the larboard tack (chronology B30).', 'royal-sovereign'),
  E('16:50', 'command', 'Hardy and Blackwood bring him the news of Nelson\'s death and the order to anchor; he commands the fleet (people.md; chronology B33, B37).', 'royal-sovereign'),
  E('17:45', 'command', 'Shifts his flag to the Euryalus, "the Sovereign being without masts could not make my signals" (chronology B35).', 'euryalus'),
]);
P('blackwood', 'Henry Blackwood', 'Captain of the Euryalus, commanding the frigates', 'gb', [['05:45', 'euryalus'], ['08:00', 'euryalus'], ['08:05', 'victory'], ['12:00', 'victory'], ['12:10', 'euryalus'], ['16:15', 'euryalus'], ['16:35', 'victory'], ['16:50', 'royal-sovereign'], ['17:05', 'royal-sovereign'], ['17:10', 'euryalus'], ['19:00', 'euryalus']], [
  E('08:05', 'action', 'Aboard the Victory, called at daybreak with Prowse of the Sirius; the time he came aboard is estimated (people.md).', 'victory'),
  E('09:40', 'action', 'Persuades Nelson to let the Téméraire go ahead; carries the order to her and the Leviathan (people.md; chronology B8).', 'victory'),
  E('12:00', 'action', 'Leaves the Victory as the shot begins to pass over (people.md).', 'victory'),
  E('16:35', 'action', 'Boards the Victory, learns of Nelson\'s death from Hardy and goes with him to Collingwood (people.md).', 'victory'),
]);
P('northesk', 'William Carnegie, Earl of Northesk', 'Rear-admiral of the white, third in command; in the Britannia', 'gb', [['05:45', 'britannia'], ['19:00', 'britannia']], [
  E('15:00', 'action', 'The Britannia passes through the line and engages the San Francisco de Asís, then the Rayo (people.md).', 'britannia'),
]);
P('codrington', 'Edward Codrington', 'Captain of the Orion', 'gb', [['05:45', 'orion'], ['19:00', 'orion']], [
  E('14:55', 'action', 'A passing broadside brings down the Swiftsure (F)\'s mainmast (people.md).', 'orion'),
  E('16:35', 'action', 'Wears round the Intrépide\'s stern and lies on her lee bow (people.md).', 'orion'),
  E('17:00', 'action', 'The Intrépide strikes; Orion\'s boat later takes Infernet off, at 6.00 by his clock (people.md).', 'orion'),
]);
P('duff', 'George Duff', 'Captain of the Mars', 'gb', [['05:45', 'mars'], ['13:15', 'mars']], [
  E('13:15', 'killed', 'Struck on the breast by a cannon-shot from the Pluton at the break of the quarterdeck; the same shot killed two seamen (people.md).', 'mars'),
]);
P('cooke', 'John Cooke', 'Captain of the Bellerophon', 'gb', [['05:45', 'bellerophon'], ['13:11', 'bellerophon']], [
  E('13:11', 'killed', 'Killed by musketry from the Aigle, six minutes after the master (people.md).', 'bellerophon'),
]);
// The Conqueror's boat takes Villeneuve and Magendie off the Bucentaure at 14:15
// and, not finding the Conqueror in the smoke, puts them aboard the Mars at 16:15
// (chronology B22). Its course is not known: drawn as a slow, even pull from the
// one ship to the other over the two hours, not a dash at the end of them.
const BOAT = (() => {
  const a = at('bucentaure', '14:20'), b = at('mars', '16:10'), out = [];
  for (let k = 0; k <= 22; k++) {
    const m = 860 + k * 5, f = k / 22;
    out.push([`${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`, [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]]);
  }
  return out;
})();
P('villeneuve', 'Pierre-Charles Villeneuve', 'Vice-admiral, commander-in-chief of the combined fleet; in the Bucentaure', 'fr', [['05:45', 'bucentaure'], ['14:15', 'bucentaure'], ...BOAT, ['16:15', 'mars'], ['19:00', 'mars']], [
  E('08:00', 'command', 'Signals the fleet to wear together and form the line on the larboard tack in reversed order: "mon seul objet était de garantir l\'arrière-garde" (chronology B7).', 'bucentaure'),
  E('13:50', 'command', 'Signals the ships not engaged to come into action, his last act of command (chronology B25; people.md).', 'bucentaure'),
  E('14:00', 'captured', 'The Bucentaure strikes. To Captain Atcherley of the Conqueror\'s marines: "To whom have I the honour of surrendering?" — "To Captain Pellew of the Conqueror" (people.md; chronology B22).', 'bucentaure'),
  E('14:15', 'action', 'Taken off with Magendie and Prigny in the Conqueror\'s boat, which cannot find the Conqueror in the smoke (chronology B22).', 'bucentaure'),
  E('16:15', 'arrives', 'Put aboard the Mars: "the French Commander-in-Chief, Admiral Villeneuve, with Captain of the fleet and retinue, came on board" (chronology B22).', 'mars'),
]);
P('magendie', 'Jean-Jacques Magendie', 'Captain of the Bucentaure', 'fr', [['05:45', 'bucentaure'], ['14:15', 'bucentaure'], ...BOAT, ['16:15', 'mars'], ['19:00', 'mars']], [
  E('13:00', 'wounded', 'Wounded by a splinter; the time is not given (people.md).', 'bucentaure'),
  E('14:00', 'captured', 'Strikes "après trois heures et un quart de combat"; taken to the Mars with Villeneuve: "Fortune de la guerre", his third capture (people.md).', 'bucentaure'),
]);
P('lucas', 'Jean-Jacques-Étienne Lucas', 'Captain of the Redoutable', 'fr', [['05:45', 'redoutable'], ['19:00', 'redoutable']], [
  E('13:00', 'action', 'The Victory falls aboard; musketry and over 200 grenades from his tops (people.md).', 'redoutable'),
  E('13:35', 'action', 'Has the main yard lowered as a bridge; Midshipman Yon and four seamen get onto the Victory by her anchor, and are beaten off (people.md).', 'redoutable'),
  E('13:40', 'wounded', 'Wounded as the Téméraire\'s broadside puts "plus de 200" out of action; stays on deck (people.md).', 'redoutable'),
  E('14:00', 'captured', 'The Redoutable strikes and is taken by the Téméraire\'s men (people.md; chronology B20).', 'redoutable'),
]);
P('infernet', 'Louis-Antoine-Cyprien Infernet', 'Captain of the Intrépide', 'fr', [['05:45', 'intrepide'], ['19:00', 'intrepide']], [
  E('14:15', 'action', 'Turns back for the Bucentaure: "Lou capou sur lou Bucentaurot" (people.md).', 'intrepide'),
  E('17:00', 'captured', 'Strikes, the last French ship to do so, half his crew killed or wounded (people.md; chronology B31).', 'intrepide'),
]);
P('dumanoir', 'Pierre Dumanoir le Pelley', 'Rear-admiral, commanding the van; in the Formidable', 'fr', [['05:45', 'formidable'], ['19:00', 'formidable']], [
  E('12:15', 'action', 'His van fires on Nelson\'s column "pendant 40 minutes" (people.md).', 'formidable'),
  E('13:45', 'action', 'Signals that the van has no enemy to engage (people.md).', 'formidable'),
  E('14:30', 'command', 'Wears, the first to do so, "à l\'aide d\'un canot à la mer"; only the Duguay-Trouin, Mont-Blanc and Scipion follow (people.md; positions.md 2).', 'formidable'),
  E('15:30', 'action', 'Passes to windward of the British centre: "je trouvai le Bucentaure amariné" (people.md).', 'formidable'),
  E('16:00', 'action', 'Stands away to the south with four ships (chronology B26).', 'formidable'),
]);
P('magon', 'Charles-René Magon de Médine', 'Rear-admiral; in the Algésiras', 'fr', [['05:45', 'algesiras'], ['14:00', 'algesiras']], [
  E('13:00', 'action', 'Leads the boarders against the Tonnant; beaten off by her marines (people.md).', 'algesiras'),
  E('14:00', 'killed', 'Killed before the Algésiras struck, wounded more than once and refusing to leave the deck: "Sauvez, sauvez l\'honneur du pavillon !" is one version of his last words; the time is estimated (people.md).', 'algesiras'),
]);
P('cosmao', 'Julien-Marie Cosmao-Kerjulien', 'Commodore, captain of the Pluton', 'fr', [['05:45', 'pluton'], ['19:00', 'pluton']], [
  E('13:15', 'action', 'A shot from the Pluton kills Captain Duff of the Mars (people.md).', 'pluton'),
  E('13:30', 'action', 'Stands away to join Gravina (people.md).', 'pluton'),
  E('16:15', 'action', 'Joins the rally; on 23 October he will lead the sortie from Cádiz that retakes two prizes (people.md).', 'pluton'),
]);
P('gravina', 'Federico Gravina', 'Admiral, commanding the Spanish fleet; in the Príncipe de Asturias', 'es', [['05:45', 'principe'], ['19:00', 'principe']], [
  E('07:00', 'action', 'Asks Villeneuve leave to act on his own; refused (people.md).', 'principe'),
  E('15:20', 'wounded', 'His left arm shattered as the Dreadnought fires her last broadside; he refuses amputation and dies of the wound on 9 March 1806 (chronology B28; people.md).', 'principe'),
  E('15:30', 'command', 'Hoists the signal for a general rally, preparatory to a withdrawal to Cádiz (chronology B28).', 'principe'),
  E('16:45', 'action', 'The Thémis takes his flagship in tow (chronology B29).', 'principe'),
]);
P('escano', 'Antonio de Escaño', 'Rear-admiral, Gravina\'s chief of staff; in the Príncipe de Asturias', 'es', [['05:45', 'principe'], ['19:00', 'principe']], [
  E('15:20', 'wounded', 'Wounded beside Gravina; the time is not given (people.md). He wrote the Spanish official report.', 'principe'),
]);
P('cisneros', 'Baltasar Hidalgo de Cisneros', 'Rear-admiral; in the Santísima Trinidad', 'es', [['05:45', 'trinidad'], ['19:00', 'trinidad']], [
  E('12:45', 'action', 'Closes up on the Bucentaure so that Nelson cannot cut ahead of her (people.md).', 'trinidad'),
  E('14:20', 'wounded', 'Wounded as the ship is dismasted (people.md).', 'trinidad'),
  E('14:30', 'captured', 'The Santísima Trinidad, dismasted, is taken: struck by the British logs; about 16:00 by the Spanish account; the Prince takes possession that evening (chronology B23).', 'trinidad'),
]);
P('alava', 'Ignacio María de Álava', 'Vice-admiral; in the Santa Ana', 'es', [['05:45', 'santa-ana'], ['19:00', 'santa-ana']], [
  E('12:30', 'wounded', '"herido grave por tres veces" early in the duel with the Royal Sovereign; the time is estimated (people.md).', 'santa-ana'),
  E('14:15', 'captured', 'The Santa Ana strikes. "Wounded severely in the head, taken, but was driven back into Cadiz in the Santa Ana" (Collingwood\'s list; people.md).', 'santa-ana'),
]);
P('churruca', 'Cosme Damián Churruca', 'Commodore, captain of the San Juan Nepomuceno', 'es', [['05:45', 'san-juan'], ['14:25', 'san-juan']], [
  E('11:00', 'action', 'Has the crew absolved on deck (people.md).', 'san-juan'),
  E('14:00', 'wounded', 'A round shot nearly takes off his right leg: "Esto no es nada … siga el fuego"; he has the colours nailed to the mast (people.md; chronology B27, after Galdós).', 'san-juan'),
  E('14:25', 'killed', 'Dies before the ship strikes, aged 44 (people.md).', 'san-juan'),
]);
P('galiano', 'Dionisio Alcalá Galiano', 'Commodore, captain of the Bahama', 'es', [['05:45', 'bahama'], ['14:55', 'bahama']], [
  E('14:55', 'killed', 'Bruised and cut by splinters, then killed by a shot that takes off the top of his head; "Galiano fell about three o\'clock" (people.md).', 'bahama'),
]);
P('valdes', 'Cayetano Valdés', 'Commodore, captain of the Neptuno', 'es', [['05:45', 'neptuno'], ['19:00', 'neptuno']], [
  E('14:30', 'action', 'Wears to go to the centre: "Où allez-vous ?" — "Au feu !" (people.md).', 'neptuno'),
  E('16:30', 'wounded', 'Gravely wounded with his second; the time is not given (people.md).', 'neptuno'),
  E('17:00', 'captured', 'The Neptuno strikes to the Minotaur and Spartiate (people.md; chronology B31).', 'neptuno'),
]);

T.print({ wet: fileURLToPath(new URL('downloads', import.meta.url)), extra: `; ${SHIPS.size} ships` });
