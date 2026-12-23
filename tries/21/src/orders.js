// The captain's order form. One set of orders holds until the next one. Broken input is cleaned and reported, never trusted.
const WHO = ['wc_only', 'wc_first', 'anyone'], ENG = ['all_stay', 'engineers_only', 'volunteers', 'all_leave'], AFLOAT = ['stay', 'return', 'light'], CREW = ['boats', 'guide', 'rafts', 'signals'];
const side = (who) => ({ who, min: 30, wait: 15, extra: 0 });
export const START = { say: 0, to: { first: false, second: false, third: 'no' }, prepare: false, load: false, boats: { L: side('wc_first'), R: side('wc_first') }, crew: { boats: 0.55, guide: 0.35, rafts: 0, signals: 0.1 }, radio: false, rockets: 0, engineers: 'all_stay', afloat: 'stay', sailors: 2, teams: 2 };   // teams: officers who start boats, one on each side as on the real night
const num = (v, d, lo, hi, name, fixes) => { if (v === undefined) return d; const x = typeof v === 'number' ? v : typeof v === 'string' && v.trim() !== '' ? Number(v) : NaN; if (!Number.isFinite(x)) { fixes.push(`${name}: not a number, kept ${d}`); return d; } const y = Math.min(hi, Math.max(lo, x)); if (y !== x) fixes.push(`${name}: ${x} changed to ${y}`); return y; };
const pick = (v, d, list, name, fixes) => { if (v === undefined) return d; if (list.includes(v)) return v; fixes.push(`${name}: unknown value, kept ${d}`); return d; };
const bool = (v, d, name, fixes) => { if (v === undefined) return d; if (typeof v === 'boolean') return v; fixes.push(`${name}: not yes or no, kept ${d}`); return d; };
const obj = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
export function cleanOrders(raw, prev = START) {
  const f = [], o = obj(raw); if (o !== raw) f.push('orders: not readable, kept the last ones');
  const b = obj(o.boats), one = (s) => { const x = obj(b[s]), d = prev.boats[s]; return { who: pick(x.who, d.who, WHO, `${s}.who`, f), min: Math.round(num(x.min, d.min, 0, 80, `${s}.min`, f)), wait: Math.round(num(x.wait, d.wait, 1, 160, `${s}.wait`, f)), extra: Math.round(num(x.extra, d.extra, 0, 3, `${s}.extra`, f)) }; };
  const c = obj(o.crew), w = {}; let sum = 0; const pct = CREW.some((k) => typeof c[k] !== 'object' && Number(c[k]) > 1); for (const k of CREW) { w[k] = c[k] === undefined ? prev.crew[k] : num(c[k], prev.crew[k] * (pct ? 100 : 1), 0, 1e6, `crew.${k}`, f) / (pct ? 100 : 1); sum += w[k]; }
  if (sum <= 0) { f.push('crew: adds to nothing, kept the last split'); Object.assign(w, prev.crew); sum = 1; } if (o.crew && Math.abs(sum - 1) > 0.02) f.push(`crew: added to ${+sum.toFixed(2)}, scaled to 1`);
  const s = CREW.reduce((a, k) => a + w[k], 0); for (const k of CREW) w[k] /= s;
  const to = obj(o.to), third = to.third === true ? 'all' : to.third === false ? 'no' : to.third;
  return { fixes: f, orders: {
    say: Math.round(num(o.say, prev.say, 0, 3, 'say', f)), to: { first: bool(to.first, prev.to.first, 'to.first', f), second: bool(to.second, prev.to.second, 'to.second', f), third: pick(third, prev.to.third, ['no', 'wc', 'all'], 'to.third', f) },
    prepare: bool(o.prepare, prev.prepare, 'prepare', f), load: bool(o.load, prev.load, 'load', f), boats: { L: one('L'), R: one('R') }, crew: w, radio: bool(o.radio, prev.radio, 'radio', f),
    rockets: Math.round(num(o.rockets, prev.rockets, 0, 60, 'rockets', f)), engineers: pick(o.engineers, prev.engineers, ENG, 'engineers', f), afloat: pick(o.afloat, prev.afloat, AFLOAT, 'afloat', f), sailors: Math.round(num(o.sailors, prev.sailors ?? 2, 1, 4, 'sailors', f)), teams: Math.round(num(o.teams, prev.teams ?? 2, 2, 6, 'teams', f)) } };
}
// The orders really given on the night, in the same form. `min` and `wait` were never spoken numbers, so tuning sets them from the first ten boats.
export const realNight = (p) => { const L = { who: 'wc_only', min: p.min, wait: p.wait, extra: 0 }, R = { ...L, who: 'wc_first' }; let o = START; return [
  // every time below is on one clock: Halpern's chronology of 1 July 2024, except third class (Hart, about 12:30; men let up: a guess)
  [0, {}], [20, { prepare: true, boats: { L, R } }], [33, { say: 1, to: { first: true, second: true, third: 'no' } }], [45, { load: true }], [47, { radio: true }], [50, { to: { third: 'wc' } }], [67, { rockets: 6 }], [100, { engineers: 'engineers_only' }], [110, { to: { third: 'all' } }], [132, { rockets: 0 }],
].map(([at, x]) => { o = cleanOrders({ ...x, to: { ...o.to, ...x.to } }, o).orders; return { at, ...o, hold: p.four }; }); };   // hold: minutes the front left party really lost on boat 4 (Lightoller, questions 13828 to 13855)
