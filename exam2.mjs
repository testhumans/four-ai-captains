// The second blind exam: eight new numbers neither the code nor its author had looked at. Written before the only run. One look, then it is over: running it twice is refused.
import { readFileSync, writeFileSync, existsSync } from 'node:fs'; import { run, DEFAULTS } from './src/sim.js'; import { realNight } from './src/orders.js'; import { people, blind } from './src/load.js';
const at = (f) => new URL(f, import.meta.url), size = new Map(); for (const p of people) if (p.grp >= 0) size.set(p.grp, (size.get(p.grp) || 0) + 1);
const pax = (p) => '123'.includes(p.cls), grown = (p) => pax(p) && p.age >= 13, group = (p) => (p.grp >= 0 ? size.get(p.grp) : 1);
export const EXAM = { within: 10, need: 6, of: [
  ['First-class men under 40', (p) => p.cls === '1' && grown(p) && p.sex === 'm' && p.age < 40], ['First-class men 40 and over', (p) => p.cls === '1' && p.sex === 'm' && p.age >= 40],
  ['Third-class women alone', (p) => p.cls === '3' && grown(p) && p.sex === 'f' && group(p) === 1], ['Third-class women with others', (p) => p.cls === '3' && grown(p) && p.sex === 'f' && group(p) > 1], ['Third class aged 30 and over', (p) => p.cls === '3' && p.age >= 30],
  ['Passengers aged 30 to 49', (p) => pax(p) && p.age >= 30 && p.age < 50], ['Groups of exactly two', (p) => pax(p) && group(p) === 2], ['Groups of three or four', (p) => pax(p) && (group(p) === 3 || group(p) === 4)] ] };
if (process.argv[2] === 'look') {
  if (existsSync(at('./exam2.json'))) { console.log('The exam was already taken. Its result is in exam2.json.'); process.exit(1); }
  const sets = JSON.parse(readFileSync(at('./params.json'))).map((x) => ({ ...DEFAULTS, ...x })), N = 1000, sum = EXAM.of.map(() => 0); for (let s = 1; s <= N; s++) { const p = sets[s % sets.length], r = run({ people: blind, seed: s, schedule: realNight(p), params: p }); EXAM.of.forEach(([, f], i) => { let c = 0; people.forEach((q, j) => { if (f(q) && r.fate[j]) c++; }); sum[i] += c; }); }
  const avg = (100 * people.filter((p) => pax(p) && p.saved).length) / people.filter(pax).length, rows = EXAM.of.map(([name, f], i) => { const g = people.filter(f); return { name, people: g.length, ours: (100 * sum[i]) / N / g.length, real: (100 * g.filter((p) => p.saved).length) / g.length }; }), hit = rows.filter((r) => Math.abs(r.ours - r.real) <= EXAM.within).length, lazy = rows.filter((r) => Math.abs(avg - r.real) <= EXAM.within).length;
  for (const r of rows) console.log(`${r.name.padEnd(36)} ours ${r.ours.toFixed(0).padStart(3)}%  real ${r.real.toFixed(0).padStart(3)}%  (${r.people} people) ${Math.abs(r.ours - r.real) <= EXAM.within ? '' : '  off by ' + Math.abs(r.ours - r.real).toFixed(0)}`);
  console.log(`\n${hit} of 8 within ${EXAM.within} points, needed ${EXAM.need}: ${hit >= EXAM.need ? 'PASSED' : 'NOT PASSED'}. Saying "${avg.toFixed(0)}%" for everybody would get ${lazy}.`); writeFileSync(at('./exam2.json'), JSON.stringify({ rows, hit, need: EXAM.need, lazy, avg }, null, 1));
}
