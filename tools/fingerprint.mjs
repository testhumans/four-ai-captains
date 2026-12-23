// Proves the locked real night is untouched: one hash over who lives, boat by boat, on 60 nights with all kept rule sets.
import { createHash } from 'node:crypto'; import { readFileSync } from 'node:fs';
import { blind as people } from '../src/load.js'; import { run, DEFAULTS } from '../src/sim.js'; import { realNight } from '../src/orders.js';
const sets = JSON.parse(readFileSync(new URL('../params.json', import.meta.url))).map((x) => ({ ...DEFAULTS, ...x })), h = createHash('sha256'); let sum = 0;
for (let s = 0; s < 60; s++) { const params = sets[s % sets.length], x = run({ people, seed: s, schedule: realNight(params), params }); sum += x.saved; h.update(x.fate); h.update(JSON.stringify([x.saved, x.boats.map((b) => [b.id, b.t, b.load, b.men, b.rowers]), x.floated, x.water])); }
console.log(h.digest('hex').slice(0, 24), 'average saved', (sum / 60).toFixed(2));
