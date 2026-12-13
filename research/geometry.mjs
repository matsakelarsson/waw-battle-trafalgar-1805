// The sea, the coast and the soundings round the battle, as notes/topography.md
// decides: the land from Copernicus GLO-30 above 0.5 m (the tiles
// tools/terrain.mjs fetched into .terrain-cache), the sea flooded in from the
// west up to it; lines of equal depth at 10, 20, 30, 50 and 100 fathoms and
// the two shoals off the cape from the EMODnet bathymetry
// (downloads/emodnet-bathy.tif, research/fetch.d/topography.sh); the towers
// and towns standing in 1805 from Wikidata positions (topography.md 1, 2, 4).
//   node research/geometry.mjs   (assemble.mjs runs it, into downloads/geometry.json)
import { fromFile } from 'geotiff';
import { contours } from 'd3-contour';
import { writeFileSync } from 'node:fs';
import { makeGrid } from '../tools/research/grid.mjs';
import { item, raw } from '../tools/research/features.mjs';

const here = (f) => new URL(f, import.meta.url).pathname;
// The terrain frame (view 62 × 40 km round [-6.27, 36.17] and its margins), a little over.
const frame = { w: -6.68, e: -5.86, s: 35.952, n: 36.39 };
const G = makeGrid(frame, 60);

async function raster(file) {
  const im = await (await fromFile(file)).getImage();
  const [w, s, e, n] = im.getBoundingBox();
  const [data] = await im.readRasters();
  return { w, s, e, n, nx: im.getWidth(), ny: im.getHeight(), data };
}
const sample = (r, [lon, lat]) => {
  const i = Math.floor(((lon - r.w) / (r.e - r.w)) * r.nx), j = Math.floor(((r.n - lat) / (r.n - r.s)) * r.ny);
  return i >= 0 && j >= 0 && i < r.nx && j < r.ny ? r.data[j * r.nx + i] : NaN;
};
const tiles = [await raster(here('../.terrain-cache/Copernicus_DSM_COG_10_N36_00_W007_00_DEM.tif')), await raster(here('../.terrain-cache/Copernicus_DSM_COG_10_N36_00_W006_00_DEM.tif'))];
const height = (p) => { for (const t of tiles) { const v = sample(t, p); if (!Number.isNaN(v)) return v; } return 0; };
const bathy = await raster(here('downloads/emodnet-bathy.tif'));

// ---- The land and the sea.
const land = G.grid();
for (let c = 0; c < land.length; c++) land[c] = height(G.lonlat(c)) > 0.5 ? 1 : 0;
const sea = G.flood([[-6.6, 36.0]], (c) => !land[c]);
const seaShare = sea.reduce((a, b) => a + b, 0) / sea.length;
if (seaShare < 0.4 || seaShare > 0.9) throw new Error(`the sea floods ${(seaShare * 100).toFixed(0)} % of the frame`);
const ring = (r) => `[${r.map(([x, y]) => `[${x.toFixed(5)}, ${y.toFixed(5)}]`).join(', ')}]`;
const poly = (rings) => raw(`[${rings.map(ring).join(', ')}]`);
// The open sea goes on past the frame to the west, south and a little north,
// so that neither the land drawn beyond the relief nor an edge of the sea
// shows when the map is zoomed out: points on those edges of the frame are
// pushed out (the coast meets the frame only to the north and east).
const tolDeg = (2 * G.CELL) / G.kx;
const push = ([lon, lat]) => [
  Math.abs(lon - frame.w) < tolDeg ? frame.w - 0.25 : Math.abs(lon - frame.e) < tolDeg && lat < 36.17 ? frame.e + 0.15 : lon,
  Math.abs(lat - frame.s) < tolDeg ? frame.s - 0.12 : Math.abs(lat - frame.n) < tolDeg ? frame.n + 0.08 : lat,
];
const seaRings = G.polygons(sea, 5, 30).map((p) => [p[0].map(push), ...p.slice(1)]).flat();
const features = [], areas = [], excludes = [];
features.push(`    - ${item({ kind: 'water', name: 'Atlantic', aliases: ['the sea', 'the open sea'], polygons: poly(seaRings), source: 'Coast: Copernicus GLO-30 above 0.5 m (notes/topography.md 5); at this scale the coast of 1805' })}`);

// ---- Depths: EMODnet (metres, negative below the sea) on the grid, sea cells only; land shallow.
const D = new Float64Array(G.NX * G.NY);
for (let c = 0; c < D.length; c++) { const v = sample(bathy, G.lonlat(c)); D[c] = sea[c] ? (Number.isNaN(v) ? -1 : Math.min(-0.5, v)) : 5; }
const FATHOM = 1.8288;
for (const f of [10, 20, 30, 50, 100]) {
  const [mp] = contours().size([G.NX, G.NY]).thresholds([-f * FATHOM])(D);
  const lines = [];
  for (const p of mp.coordinates) for (const r of p) {
    // The contour ring along its sea part only (the frame's edge and the coast are not soundings).
    let cur = [];
    for (const q of r) {
      const [lon, lat] = G.back(q);
      const edge = q[0] < 1 || q[1] < 1 || q[0] > G.NX - 1 || q[1] > G.NY - 1;
      if (edge) { if (cur.length > 2) lines.push(cur); cur = []; } else cur.push([lon, lat]);
    }
    if (cur.length > 2) lines.push(cur);
  }
  const kept = lines.map((l) => G.simplify(l, 60)).filter((l) => l.length > 2 && l.length * 60 > 1500);
  if (kept.length) features.push(`    - ${item({ kind: 'depth', name: `${f} fathoms`, lines: raw(`[${kept.map(ring).join(', ')}]`), source: `EMODnet Bathymetry DTM (EMODnet Bathymetry Consortium, CC BY 4.0): ${f} fathoms = ${Math.round(f * FATHOM)} m today; the soundings of 21 October agree (notes/positions.md 2, topography.md 3, 5)` })}`);
}

// ---- The shoals off the cape: under 5 fathoms on the EMODnet grid, near where the Pilot of 1913 puts them.
const shallow = G.grid();
for (let c = 0; c < D.length; c++) shallow[c] = sea[c] && D[c] > -5 * FATHOM ? 1 : 0;
for (const [name, box, text] of [
  ['La Aceitera', [-6.085, 36.155, -6.045, 36.188], 'A rocky shoal 1½ miles long west of the cape, 3 to 27 feet of water (Pilot 1913, p. 81); with a race over the ridge to the cape.'],
  ['Placer de Meca', [-6.112, 36.168, -6.078, 36.195], 'A rocky bank of 2½ to 5 fathoms (Pilot 1913, p. 81).'],
]) {
  const g = G.grid();
  for (let c = 0; c < g.length; c++) { if (!shallow[c]) continue; const [lon, lat] = G.lonlat(c); if (lon > box[0] && lon < box[2] && lat > box[1] && lat < box[3]) g[c] = 1; }
  const rings = G.polygons(g, 1, 30).flat();
  if (!rings.length) { process.stderr.write(`no shoal found for ${name}\n`); continue; }
  features.push(`    - ${item({ kind: 'shoal', name, aliases: name === 'La Aceitera' ? ['the shoals of Trafalgar'] : undefined, polygons: poly(rings), text, source: 'Under 5 fathoms on the EMODnet grid, where the Mediterranean Pilot (1913, pp. 81-82) places it (notes/topography.md 3)' })}`);
}

// ---- Towers and towns standing in 1805 (topography.md 1, 2, 4; Wikidata positions).
const blob = ([lon, lat], rx, ry = rx) => { const out = []; for (let k = 0; k < 16; k++) { const a = (k / 16) * 2 * Math.PI, wob = 1 + 0.12 * Math.sin(3 * a + lon * 50); out.push([lon + (Math.cos(a) * rx * wob) / G.kx, lat + (Math.sin(a) * ry * wob) / G.ky]); } return [out]; };
const towns = [
  ['town', 'Vejer de la Frontera', [-5.96333, 36.25222], 420, 300, 'Hill town, seat of the district; 8,360 people in 1842 (es.wikipedia census). Hidden from the sea behind the heights of Meca.'],
  ['village', 'Conil', [-6.0877, 36.27559], 330, 260, 'Small town on the shore with the Torre de Guzmán; 3,542 people in 1842 (es.wikipedia census).'],
  ['village', 'Barbate', [-5.9201, 36.18997], 160, 120, 'A fishing and tunny hamlet of Vejer by the river mouth: about 250 people even in 1913 (Pilot 1913, p. 83).'],
];
for (const [kind, name, at, rx, ry, text] of towns) features.push(`    - ${item({ kind, name, polygons: poly(blob(at, rx, ry)), text, source: `Wikidata position; size from the 1842 census (notes/topography.md 4), drawn as the old centre only`, estimate: true })}`);
for (const [name, at, text] of [
  ['Torre de Trafalgar', [-6.03555, 36.18309], "The 16th-century watch tower on the cape's islet: the \"Cape Trafalgar\" the logs take bearings of. The lighthouse beside it is of 1860."],
  ['Torre de Meca', [-6.01371, 36.19457], 'On the heights behind the cape, 162 m up; Phoebe saw "Mecca Tower" on the day (the tower standing now may be a rebuilding of 1820).'],
  ['Torre del Tajo', [-5.97283, 36.17876], 'Watch tower of 1585-88 on the cliff east of Caños de Meca.'],
  ['Torre de Castilnovo', [-6.08048, 36.25386], 'Watch tower south of Conil.'],
  ['Torre de Roche', [-6.13583, 36.29333], 'Watch tower on Cabo Roche.'],
]) features.push(`    - ${item({ kind: 'castle', name, at: raw(`[${at[0]}, ${at[1]}]`), text, source: 'Wikidata position (notes/topography.md 1, 2, 4)' })}`);
features.push(`    - ${item({ kind: 'cape', name: 'Cape Trafalgar', aliases: ['the cape', 'Trafalgar'], at: raw('[-6.0405, 36.1795]'), source: 'notes/topography.md 1' })}`);
features.push(`    - ${item({ kind: 'cape', name: 'Cabo Roche', at: raw('[-6.142, 36.2925]'), source: 'notes/topography.md 2' })}`);
features.push(`    - ${item({ kind: 'hill', name: 'Heights of Meca', at: raw('[-5.985, 36.215]'), source: 'Pilot 1913, p. 81: "a level ridge 558 feet above high water" (notes/topography.md 2)' })}`);

// ---- The ground: the dunes and beaches along the shore (land within 150 m of the sea).
const dist = G.distance(sea);
const sand = G.grid();
for (let c = 0; c < sand.length; c++) sand[c] = land[c] && dist[c] * G.CELL <= 150 ? 1 : 0;
areas.push(`      - ${item({ kind: 'sand', name: 'The beaches', polygons: poly(G.polygons(sand, 2, 30).flat()), text: 'Sand beaches and dunes from Conil to the cape; low cliffs at Roche and Meca.', source: 'Along the GLO-30 coast (notes/topography.md 4)', estimate: true })}`);
excludes.push(`      - ${item({ name: 'Barbate harbour and town', polygon: raw('[[-5.935, 36.178], [-5.905, 36.178], [-5.905, 36.20], [-5.935, 36.20]]'), source: 'notes/topography.md 4', why: 'The harbour moles and the town are of the 20th century; in 1805 Barbate was a hamlet' })}`);

writeFileSync(here('downloads/geometry.json'), JSON.stringify({ excludes, areas, features }));
process.stderr.write(`sea ${(seaShare * 100).toFixed(0)} %, ${features.length} features, ${areas.length} areas\n`);
