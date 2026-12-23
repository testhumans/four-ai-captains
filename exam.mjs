// The blind exam: eight numbers neither the code nor its author had looked at. Written before the only run. One look, then it is over: running it twice is refused.
import { readFileSync, writeFileSync, existsSync } from 'node:fs'; import { run, DEFAULTS } from './src/sim.js'; import { realNight } from './src/orders.js'; import { people, blind } from './src/load.js';
const at = (f) => new URL(f, import.meta.url), size = new Map(); for (const p of people) if (p.grp >= 0) size.set(p.grp, (size.get(p.grp) || 0) + 1);
const pax = (p) => '123'.includes(p.cls), grown = (p) => pax(p) && p.age >= 13, group = (p) => (p.grp >= 0 ? size.get(p.grp) : 1);
export const EXAM = { within: 10, need: 6, of: [
  ['Passengers aged 50 and over', (p) => pax(p) && p.age >= 50], ['Men travelling alone', (p) => grown(p) && p.sex === 'm' && group(p) === 1], ['Men travelling with others', (p) => grown(p) && p.sex === 'm' && group(p) > 1],
  ['Women travelling alone', (p) => grown(p) && p.sex === 'f' && group(p) === 1], ['Women travelling with others', (p) => grown(p) && p.sex === 'f' && group(p) > 1], ['Third class, groups of five or more', (p) => p.cls === '3' && group(p) >= 5],
  ['Teenagers, 13 to 17', (p) => pax(p) && p.age >= 13 && p.age < 18], ['Passengers aged 18 to 29', (p) => pax(p) && p.age >= 18 && p.age < 30] ] };
if (process.argv[2] === 'look') {
  if (existsSync(at('./exam.json'))) { console.log('The exam was already taken. Its result is in exam.json.'); process.exit(1); }
  const sets = JSON.parse(readFileSync(at('./params.json'))).map((x) => ({ ...DEFAULTS, ...x })), N = 1000, sum = EXAM.of.map(() => 0); for (let s = 1; s <= N; s++) { const p = sets[s % sets.length], r = run({ people: blind, seed: s, schedule: realNight(p), params: p }); EXAM.of.forEach(([, f], i) => { let c = 0; people.forEach((q, j) => { if (f(q) && r.fate[j]) c++; }); sum[i] += c; }); }
  const avg = (100 * people.filter((p) => pax(p) && p.saved).length) / people.filter(pax).length, rows = EXAM.of.map(([name, f], i) => { const g = people.filter(f); return { name, people: g.length, ours: (100 * sum[i]) / N / g.length, real: (100 * g.filter((p) => p.saved).length) / g.length }; }), hit = rows.filter((r) => Math.abs(r.ours - r.real) <= EXAM.within).length, lazy = rows.filter((r) => Math.abs(avg - r.real) <= EXAM.within).length;
  for (const r of rows) console.log(`${r.name.padEnd(36)} ours ${r.ours.toFixed(0).padStart(3)}%  real ${r.real.toFixed(0).padStart(3)}%  (${r.people} people) ${Math.abs(r.ours - r.real) <= EXAM.within ? '' : '  off by ' + Math.abs(r.ours - r.real).toFixed(0)}`);
  console.log(`\n${hit} of 8 within ${EXAM.within} points, needed ${EXAM.need}: ${hit >= EXAM.need ? 'PASSED' : 'NOT PASSED'}. Saying "${avg.toFixed(0)}%" for everybody would get ${lazy}.`); writeFileSync(at('./exam.json'), JSON.stringify({ rows, hit, need: EXAM.need, lazy, avg }, null, 1));
}
