import { test } from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs';
import { trainLoss } from '../src/score.js'; import { run, DEFAULTS } from '../src/sim.js'; import { realNight } from '../src/orders.js'; import { blind } from '../src/load.js'; import { BOATS } from '../src/facts.js';
const src = (f) => readFileSync(new URL(f, import.meta.url), 'utf8');
test('changing the hidden boats, the total or anyone\'s fate does not move the tuning score', () => {
  const R = [1, 2, 3].map((seed) => run({ people: blind, seed, schedule: realNight(DEFAULTS), params: DEFAULTS })), a = trainLoss(R), last = new Set(BOATS.slice(10).map((b) => b.id));
  for (const r of R) { r.saved = 1; r.fate.fill(0); for (const b of r.boats) if (last.has(b.id)) { b.load = 999; b.t = 1; } } assert.equal(trainLoss(R), a);
});
test('the tuning files never import or mention the hidden numbers', () => { for (const f of ['../tune.mjs', '../src/score.js', '../src/sim.js', '../src/facts.js', '../src/orders.js']) assert.doesNotMatch(src(f), /hidden\.js|\.saved\b.*people|load\.js['"].*people\b(?!.*blind)/, f); });
test('a perfect copy of the ten boats scores zero', async () => { const { TENS } = await import('../src/score.js'); assert.equal(trainLoss([{ boats: TENS.map((b) => ({ id: b.id, t: b.t, load: b.load })) }]), 0); });
