// Where the fleets were off Cape Trafalgar on 21 October 1805
// (notes/positions.md): the fixes the logs and reports give, worked out on a
// flat frame round the chosen origin, read against the sea depths and the
// land.
//   node research/positions.mjs fixes          every fix, as given and corrected for 20° W variation
//   node research/positions.mjs anchors        the anchor table of notes/positions.md (metres and lon/lat)
//   node research/positions.mjs at lon,lat ... depth (EMODnet) or height (GLO-30) at points
//   node research/positions.mjs xy lon,lat ... metres east/north of the origin
//   node research/positions.mjs ll x,y ...     lon/lat of metres east/north of the origin
//   node research/positions.mjs coast          the coast points in LANDMARKS checked against GLO-30
// Reads research/downloads/emodnet-bathy.tif and ../.terrain-cache/ GLO-30
// tiles (research/fetch.d/topography.sh fetches both).
import { fromFile } from 'geotiff';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const NM = 1852; // metres in a nautical mile; a league is 3 miles (English and French sea league alike)
const VARIATION = -20; // degrees east: 20° W, Montañés's diary at sunset on 20 October (Desbrière, annexes p. 375)

// The origin of the battle's frame: see notes/positions.md, "The origin".
export const ORIGIN = [-6 - 23 / 60, 36 + 8 / 60]; // 36° 08′ N, 6° 23′ W
const lat0 = (ORIGIN[1] * Math.PI) / 180;
// Metres in a degree at the origin's latitude (WGS 84 series).
export const kx = 111412.84 * Math.cos(lat0) - 93.5 * Math.cos(3 * lat0);
export const ky = 111132.954 - 559.822 * Math.cos(2 * lat0) + 1.175 * Math.cos(4 * lat0);
export const xy = ([lon, lat]) => [(lon - ORIGIN[0]) * kx, (lat - ORIGIN[1]) * ky];
export const ll = ([x, y]) => [ORIGIN[0] + x / kx, ORIGIN[1] + y / ky];

// Places the logs take bearings of (lon, lat), checked against GLO-30 with `coast`.
export const LANDMARKS = {
  cape: { at: [-6.03555, 36.18309], what: 'Cape Trafalgar: the Torre de Trafalgar on the islet at the end of the tombolo (Wikidata Q16641688); the lighthouse of 1860 stands beside it' },
  cadiz: { at: [-6.31598, 36.52825], what: 'Cádiz, the Castillo de San Sebastián and its tower light ("Cadiz light", "Tour de Saint-Sébastien"; Wikidata Q5050414)' },
  meca: { at: [-6.01371, 36.19457], what: 'Torre de Meca above Los Caños de Meca ("Mecca Tower"; Wikidata Q97618836)' },
};

const POINTS = ['N', 'NbE', 'NNE', 'NEbN', 'NE', 'NEbE', 'ENE', 'EbN', 'E', 'EbS', 'ESE', 'SEbE', 'SE', 'SEbS', 'SSE', 'SbE', 'S', 'SbW', 'SSW', 'SWbS', 'SW', 'SWbW', 'WSW', 'WbS', 'W', 'WbN', 'WNW', 'NWbW', 'NW', 'NWbN', 'NNW', 'NbW'];
/** A compass bearing to degrees: 'SEbE', 'EbS½S', 'N22E', or a number. */
export function deg(b) {
  if (typeof b === 'number') return b;
  let m = b.match(/^([NS])(\d+(?:\.\d+)?)([EW])$/);
  if (m) { const a = +m[2]; return m[1] === 'N' ? (m[3] === 'E' ? a : 360 - a) : (m[3] === 'E' ? 180 - a : 180 + a); }
  m = b.match(/^([A-Za-z]+?)(?:([½¼¾])([NESW]))?$/);
  const i = POINTS.indexOf(m[1]);
  if (i < 0) throw new Error('bearing? ' + b);
  let d = i * 11.25;
  if (m[2]) {
    const f = { '¼': 0.25, '½': 0.5, '¾': 0.75 }[m[2]] * 11.25;
    const toward = { N: 0, E: 90, S: 180, W: 270 }[m[3]];
    const diff = ((toward - d + 540) % 360) - 180;
    d += Math.sign(diff) * f;
  }
  return (d + 360) % 360;
}
/** The point `dist` miles from `from` on true bearing `brg` (flat frame). */
function along(from, brg, dist) {
  const [x, y] = xy(from), r = (brg * Math.PI) / 180;
  return ll([x + Math.sin(r) * dist * NM, y + Math.cos(r) * dist * NM]);
}

// The fixes. `bears` is the bearing of the landmark FROM the ship, as written;
// `of`: the landmark; `miles`: the distance (leagues × 3; the middle of a range);
// `lat`: a latitude the source gives. Ships placed by the fleet's position
// relative to the landmark ("the fleet SSW of Cádiz") have `from` instead of `bears`.
export const FIXES = [
  // Daybreak, 06:00 to 06:40
  { t: '06:00', who: 'Victory', of: 'cape', bears: 'EbS', miles: 21, src: 'Nicolas vii 137 (Victory\'s log: "Cape Trafalgar bearing E. by S., distant about twenty-one miles"); James iii 390 "about seven leagues"' },
  { t: '06:00', who: 'British fleet (Collingwood)', of: 'cape', bears: 'EbS', miles: 21, src: 'Collingwood\'s dispatch, Nicolas vii 212: "when Cape Trafalgar bore E. by S. about seven leagues"' },
  { t: '06:00', who: 'Allied fleet (Villeneuve)', of: 'cape', bears: 'ESE', miles: 12, src: 'Villeneuve\'s report, Desbrière annexes p. 129: "le cap Trafalgar a été aussi aperçu à l\'E.-S.-E., à 4 lieues"' },
  { t: '06:00', who: 'Allied van (Dumanoir, Formidable)', of: 'cape', bears: 'ESE', miles: 21, src: 'Dumanoir\'s report, Desbrière annexes p. 148-149: "la terre à l\'E.-S.-E., distante de 6 à 8 lieues" (land, not the cape)' },
  // Noon
  { t: '12:00', who: 'Euryalus (near Victory)', of: 'cape', bears: 'SEbE', miles: 15, src: 'Euryalus\'s log, Logs ii 150: "Cape Trafalgar SE by E, about 5 leagues"' },
  { t: '12:00', who: 'Victory', of: 'cape', bears: 'EbS', miles: 19, src: 'Nicolas vii 151: "Cape Trafalgar at noon bore from the Victory about E. b. S. eighteen or twenty miles"' },
  { t: '12:00', who: 'Belleisle (2nd in lee column)', of: 'cape', bears: 'SEbE', miles: 15, src: 'Belleisle\'s journal, Nicolas vii 163: "Cape Trafalgar, S.E. b. E. 5 leagues"' },
  { t: '12:00', who: 'Bucentaure (Magendie)', of: 'cape', bears: 'ESE', miles: 12, lat: 36 + 8 / 60, src: 'Magendie\'s report, Desbrière annexes p. 179: "A midi, nous étions par les 36°8\' de latitude Nord, le cap Trafalgar me restant à l\'E.-S.-E., distant quatre lieues"' },
  { t: '12:00', who: 'Defence (connecting ship, north of the lee column)', of: 'cape', bears: 'ESE', miles: 13.5, src: 'Defence\'s log, Logs ii 262: "Cape Trafalgar ESE, 4 or 5 leagues"' },
  { t: '12:00', who: 'Swiftsure (lee column, rear half)', of: 'cape', bears: 'ESE', miles: 13.5, src: 'Swiftsure\'s log, Logs ii 282: "Cape Trafalgar bearing ESE 4 or 5 leagues"' },
  { t: '12:00', who: 'Britannia (weather column)', of: 'cape', bears: 'ESE', miles: 21, src: 'Britannia\'s log, Logs ii 211: "Cape Trafalgar ESE 7 leagues"' },
  { t: '12:00', who: 'Neptune (3rd in weather column)', of: 'cape', bears: 'EbS½S', miles: 16.5, src: 'Neptune\'s log, Logs ii 232: "the land about Trafalgar E by S ½ S 5 or 6 leagues"' },
  { t: '12:00', who: 'Polyphemus (lee column)', of: 'cape', bears: 'EbS', miles: 19.5, src: 'Polyphemus\'s log, Logs ii 293: "Cape Trafalgar E by S 6 or 7 leagues"' },
  { t: '12:00', who: 'Revenge (lee column)', of: 'cape', bears: 'EbS', miles: 22.5, src: 'Revenge\'s log, Nicolas vii 201: "Cape Trafalgar E. b. S. 7 or 8 leagues"' },
  { t: '12:00', who: 'Prince (lee column, far astern)', of: 'cape', bears: 'E', miles: 27, lat: 36 + 5 / 60, src: 'Prince\'s log, Logs ii 228-229: "Cape Trafalgar East 9 leagues ... Latitude observed, 36° 05\' N."' },
  { t: '12:00', who: 'Defiance (lee column)', of: 'cape', bears: 'E', miles: 16.5, src: 'Defiance\'s log, Logs ii 253: "Land east 5 or 6 leagues" (p.m.)' },
  { t: '12:00', who: 'Ajax (weather column)', of: 'cadiz', bears: 'NE', miles: 22.5, src: 'Ajax\'s log, Logs ii 286: "Cadiz bore NE 7 or 8 leagues"' },
  { t: '12:00', who: 'Phoebe (frigate, windward of the columns)', of: 'cadiz', bears: 'N22E', miles: 19.5, src: 'Phoebe\'s log, Logs ii 307: "San Sebastian N 22 E, distant 6 or 7 leagues"' },
  { t: '12:00', who: 'Allied line (Furet, brig, to leeward)', of: 'cadiz', from: 'SbW', miles: 30, lat: 36, src: 'Demay\'s report, Desbrière annexes p. 174: "dans le S.-1/4 S.-O. de Cadix, distance 10 lieues, par les 36° de latitude N."' },
  { t: '12:15', who: 'Allied line (Hermione, frigate, to leeward)', of: 'cadiz', from: 'SSW', miles: 27, src: 'Mahé\'s report, Desbrière annexes p. 243: "neuf lieues dans le S.-S.-O. de Cadix"' },
  // Evening
  { t: '17:15', who: 'Neptune', of: 'cape', bears: 'SEbE', miles: 12, src: 'Neptune\'s log, Logs ii 232-233: "At ½ past 5, saw Cape Trafalgar bearing SE by E about 4 leagues"' },
  { t: '17:00', who: 'Achille', of: 'cape', bears: 'EbS', miles: 12, src: 'Achille\'s log, Logs ii 270: "At 5, Cape Trafalgar E by S, about 4 leagues"' },
  { t: '17:10', who: 'Sirius', of: 'cape', bears: 'EbS', miles: 18, src: 'Sirius\'s log, Logs ii 314: "At 5.10, the firing ceased. Tacked ship. Cape Trafalgar E by S, about 6 leagues"' },
  { t: '18:00', who: 'Colossus', of: 'cape', bears: 'ESE', miles: 15, src: 'Colossus\'s journal, Logs ii 266: "6. Cape Trafalgar ESE, 5 leagues"' },
  { t: '18:00', who: 'Defence', of: 'cape', bears: 'ESE', miles: 9, depth_fm: 22, src: 'Defence\'s log, Logs ii 262: "6. Cape Trafalgar ESE, 3 leagues. 22 fathoms water"' },
  { t: '18:00', who: 'Africa', of: 'cape', bears: 'ENE', miles: 19.5, src: 'Africa\'s journal, Logs ii 298: "At 6, Cape Trafalgar ENE 6 or 7 leagues"' },
  { t: '18:00', who: 'Naiad', of: 'cape', bears: 'EbS', miles: 10, src: 'Naiad\'s log, Logs ii 304: "The land of Trafalgar E by S, about 10 miles"' },
  { t: '18:15', who: 'Euryalus', of: 'cape', bears: 'SEbE', miles: 8, src: 'Euryalus\'s log, Logs ii 153: "saw Cape Trafalgar bearing SE by E about 8 miles"' },
  { t: '20:00', who: 'Mars', of: 'cape', bears: 'ESE', miles: 12, src: 'Mars\'s log, Logs ii 246: "At 8, Cape Trafalgar ESE, 4 leagues"' },
  { t: '20:45', who: 'Phoebe', of: 'cape', bears: 'EbN', miles: 15, depth_fm: 26, src: 'Phoebe\'s log, Logs ii 308: "8.45. Sounded in 26 fathoms. Cape Trafalgar E by N, 5 leagues. Cadiz Light N ½ E, 22 miles"' },
  { t: '20:45', who: 'Phoebe', of: 'cadiz', bears: 'N½E', miles: 22, depth_fm: 26, src: 'the same entry, the second bearing' },
];

/** A fix worked out: the ship's lon/lat with the bearing as written and corrected by VARIATION. */
export function solve(f) {
  const L = LANDMARKS[f.of].at;
  const out = {};
  for (const [k, v] of [['as given', 0], ['corrected', VARIATION]]) {
    const b = f.from ? deg(f.from) + v : deg(f.bears) + v + 180;
    out[k] = along(L, (b + 360) % 360, f.miles);
  }
  return out;
}

// --- Rasters
const rasters = {};
async function raster(file) {
  if (!rasters[file]) {
    const im = await (await fromFile(file)).getImage();
    const [w, s, e, n] = im.getBoundingBox();
    const [data] = await im.readRasters();
    rasters[file] = { w, s, e, n, nx: im.getWidth(), ny: im.getHeight(), data };
  }
  return rasters[file];
}
function sample(r, [lon, lat]) {
  const fx = ((lon - r.w) / (r.e - r.w)) * r.nx - 0.5, fy = ((r.n - lat) / (r.n - r.s)) * r.ny - 0.5;
  const i = Math.max(0, Math.min(r.nx - 2, Math.floor(fx))), j = Math.max(0, Math.min(r.ny - 2, Math.floor(fy)));
  const a = fx - i, b = fy - j, d = r.data, k = j * r.nx + i;
  return (1 - a) * (1 - b) * d[k] + a * (1 - b) * d[k + 1] + (1 - a) * b * d[k + r.nx] + a * b * d[k + r.nx + 1];
}
const BATHY = join(HERE, 'downloads/emodnet-bathy.tif');
const glo = (lon) => join(HERE, '../.terrain-cache', `Copernicus_DSM_COG_10_N36_00_W${String(Math.ceil(-lon)).padStart(3, '0')}_00_DEM.tif`);
/** Depth in metres (positive below the sea, EMODnet) and height (GLO-30) at a point. */
export async function at(p) {
  const depth = existsSync(BATHY) ? -sample(await raster(BATHY), p) : NaN;
  const g = glo(p[0]);
  const height = existsSync(g) ? sample(await raster(g), p) : NaN;
  return { depth, height };
}

const f1 = (v) => v.toFixed(1), f4 = (v) => v.toFixed(4), km = (v) => (v / 1000).toFixed(2);
const fm = (m) => (m / 1.8288).toFixed(0);

async function main() {
  const [cmd, ...args] = process.argv.slice(2);
  const pts = args.map((a) => a.split(',').map(Number));
  if (cmd === 'xy') for (const p of pts) console.log(p.join(','), '->', xy(p).map((v) => v.toFixed(0)).join(', '), 'm');
  else if (cmd === 'll') for (const p of pts) console.log(p.join(','), '->', ll(p).map(f4).join(', '));
  else if (cmd === 'at') for (const p of pts) { const r = await at(p); console.log(p.join(','), `depth ${f1(r.depth)} m (${fm(r.depth)} fm), GLO-30 ${f1(r.height)} m`); }
  else if (cmd === 'coast') for (const [k, v] of Object.entries(LANDMARKS)) { const r = await at(v.at); console.log(k, v.at.join(','), `GLO-30 ${f1(r.height)} m, EMODnet ${f1(-r.depth)} m`, '-', v.what); }
  else if (cmd === 'fixes') {
    console.log(`origin ${ORIGIN.join(', ')}; variation ${VARIATION}°; columns: as given | corrected: lon, lat, x km, y km, depth m (fathoms)`);
    for (const f of FIXES) {
      const s = solve(f), cols = [];
      for (const k of ['as given', 'corrected']) {
        const p = s[k], [x, y] = xy(p), r = await at(p);
        cols.push(`${f4(p[0])}, ${f4(p[1])}, ${km(x)}, ${km(y)}, ${r.depth > 0 ? f1(r.depth) + ' m (' + fm(r.depth) + ')' : 'LAND ' + f1(r.height)}`);
      }
      const extra = [f.lat ? `lat given ${f4(f.lat)}` : '', f.depth_fm ? `sounded ${f.depth_fm} fm` : ''].filter(Boolean).join('; ');
      console.log(`${f.t} ${f.who} [${f.of} ${f.bears ? 'bears ' + f.bears : 'from ' + f.from}, ${f.miles} mi]${extra ? ' (' + extra + ')' : ''}\n    as given:  ${cols[0]}\n    corrected: ${cols[1]}`);
    }
  } else if (cmd === 'anchors') {
    const { ANCHORS, HEADINGS } = await import('./anchors.mjs');
    console.log('| Time | What | x nmi | y nmi | x m (E) | y m (N) | lon | lat | depth m (fm) |\n|---|---|---|---|---|---|---|---|---|');
    for (const a of ANCHORS) {
      const m = a.p ? [a.p[0] * NM, a.p[1] * NM] : xy(a.lonlat), p = ll(m), r = await at(p);
      console.log(`| ${a.t} | ${a.what} | ${(m[0] / NM).toFixed(2)} | ${(m[1] / NM).toFixed(2)} | ${Math.round(m[0])} | ${Math.round(m[1])} | ${f4(p[0])} | ${f4(p[1])} | ${r.depth > 0 ? r.depth.toFixed(0) + ' (' + fm(r.depth) + ')' : 'land'} |`);
    }
    console.log('Victory turn to starboard at 12:15 onto', HEADINGS.turn, '° true');
  } else console.log('commands: fixes | anchors | at lon,lat | xy lon,lat | ll x,y | coast');
}
if (process.argv[1] === fileURLToPath(import.meta.url)) await main();
