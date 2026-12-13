// The anchor points of notes/positions.md, in nautical miles east (x) and
// north (y) of the origin (positions.mjs ORIGIN: the Bucentaure at noon).
// Directions are true (the logs' compass courses and bearings less 20° W
// variation). Change the model here and run
//   node research/positions.mjs anchors
// to print the table in metres and lon/lat.

const rad = (d) => (d * Math.PI) / 180;
const dir = (d) => [Math.sin(rad(d)), Math.cos(rad(d))];
const add = (p, d, nm) => { const [a, b] = dir(d); return [p[0] + a * nm, p[1] + b * nm]; };

// --- The model (notes/positions.md, section 5)
export const COURSE = 70;          // both British columns, true (about east by compass)
export const V_KN = 1.9;           // the weather column's speed made good 06:50-12:00
export const RS_KN = 2.1;          // the lee column's
export const BEAR_UP = 6 + 50 / 60; // the Victory's signal to bear up, 06:50
export const PRE = 351;            // 04:00-06:50 course N by E by compass, 351° true
export const PRE_NM = 1.4;         // 06:00-06:50 run on it

// The allied line at noon (a crescent convex to leeward; ship centres).
const B = [0, 0];
export const LINE_12 = {
  'Neptuno (van, 1st)': [-0.35, 1.95],
  'Formidable (Dumanoir, 4th)': [-0.22, 1.5],
  'Santísima Trinidad (11th)': [-0.01, 0.16],
  'Bucentaure (Villeneuve, 12th)': B,
  'Redoutable (13th)': [0.0, -0.17],
  'Santa Ana (Álava, 18th)': [-0.08, -0.98],
  'Fougueux (19th)': [-0.15, -1.14],
  'Algésiras (Magon, 22nd)': [-0.4, -1.65],
  'Príncipe de Asturias (Gravina, 33rd)': [-1.1, -2.75],
};
const SA_STERN = [-0.1, -1.05], TRIN_BOW = [-0.02, 0.18], BUC_STERN = [0.02, -0.04];

// Heads of the columns
const V12 = add(TRIN_BOW, COURSE + 180, 2.0);   // 2 miles short of the line, steering for ahead of the Santísima Trinidad
const RS12 = add(SA_STERN, COURSE + 180, 0.6);  // Belleisle: "At noon, distant from the Enemy's Line three quarters of a mile"
const back = (p, kn, t) => add(p, COURSE + 180, kn * (12 - t));
const V0650 = back(V12, V_KN, BEAR_UP), RS0650 = back(RS12, RS_KN, BEAR_UP);
const pre = (p) => add(p, PRE + 180, PRE_NM);
const V1215 = add(V12, COURSE, 0.6);            // 2.4 kn for a quarter of an hour, then the turn to starboard
const turn = Math.atan2(BUC_STERN[0] - V1215[0], BUC_STERN[1] - V1215[1]) * 180 / Math.PI;
const V1230 = add(V1215, turn, 0.6);

export const ANCHORS = [
  { t: '06:00', what: 'Victory (head of the weather column), course N by E by compass', p: pre(V0650) },
  { t: '06:00', what: 'Royal Sovereign (head of the lee column)', p: pre(RS0650) },
  { t: '06:00', what: 'Allied centre (body of the fleet), heading about S on the starboard tack', p: [-0.8, -0.5] },
  { t: '06:50', what: 'Victory bears up', p: V0650 },
  { t: '06:50', what: 'Royal Sovereign bears up', p: RS0650 },
  { t: '09:00', what: 'Victory', p: back(V12, V_KN, 9) },
  { t: '09:00', what: 'Royal Sovereign', p: back(RS12, RS_KN, 9) },
  { t: '11:00', what: 'Victory', p: back(V12, V_KN, 11) },
  { t: '11:00', what: 'Royal Sovereign', p: back(RS12, RS_KN, 11) },
  { t: '12:00', what: 'Victory', p: V12 },
  { t: '12:00', what: 'Royal Sovereign', p: RS12 },
  ...Object.entries(LINE_12).map(([what, p]) => ({ t: '12:00', what, p })),
  { t: '12:10', what: 'Royal Sovereign breaks the line astern of the Santa Ana', p: SA_STERN },
  { t: '12:15', what: 'Victory turns to starboard', p: V1215 },
  { t: '12:30', what: 'Victory', p: V1230 },
  { t: '12:45', what: 'Victory breaks the line astern of the Bucentaure (12:20-13:00 in the sources)', p: BUC_STERN },
  { t: '14:30', what: 'Allied van (Formidable) begins to wear', p: [0.1, 1.9] },
  { t: '15:30', what: 'Dumanoir\'s ships passing to windward of the centre', p: [-1.0, 0.6] },
  { t: '17:00', what: 'Dumanoir\'s four ships, standing SSW on the starboard tack', p: [-1.9, -2.3] },
  { t: '17:00', what: 'Gravina\'s ships (about 11 sail) running NE for Cádiz', p: [1.8, 0.6] },
  { t: '17:00', what: 'The mass of prizes and British ships (centre)', p: [0.4, -0.5] },
  { t: '18:00', what: 'Defence by her log: Cape Trafalgar ESE 3 leagues, 22 fathoms (corrected bearing)', p: null, lonlat: [-6.2199, 36.1894] },
];
for (const a of ANCHORS) a.p = a.p && a.p.map((v) => Math.round(v * 100) / 100);
for (const a of ANCHORS) if (!a.p && a.lonlat) a.lonlat = a.lonlat;
export const HEADINGS = { turn: Math.round(turn) };
