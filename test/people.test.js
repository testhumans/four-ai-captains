import { test } from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs';
const P = JSON.parse(readFileSync(new URL('../data/people.json', import.meta.url)));
const n = (f) => P.filter(f).length, crew = (p) => ['deck', 'engine', 'rest', 'vict'].includes(p.cls);
test('2,208 aboard, 712 saved, 1,496 lost', () => { assert.equal(P.length, 2208); assert.equal(n((p) => p.saved === 1), 712); assert.equal(n((p) => p.saved === 0), 1496); });
test('1,317 passengers and 891 crew', () => { assert.equal(n(crew), 891); assert.equal(n((p) => !crew(p)), 1317); assert.equal(n((p) => p.cls === 'engine'), 325); });
test('only the five allowed fields, so no names can leak', () => { for (const p of P) assert.deepEqual(Object.keys(p).sort(), ['age', 'cls', 'grp', 'saved', 'sex']); });
test('ages are real numbers from 0 to 80', () => { for (const p of P) assert.ok(Number.isFinite(p.age) && p.age >= 0 && p.age <= 80); });
test('children under 13: 109 aboard, 58 saved', () => { assert.equal(n((p) => p.age < 13), 109); assert.equal(n((p) => p.age < 13 && p.saved), 58); });
test('people who share a ticket share a group, and never across classes', () => {
  const g = new Map(); for (const p of P) if (p.grp >= 0) { assert.ok(!g.has(p.grp) || g.get(p.grp) === p.cls); g.set(p.grp, p.cls); }
  assert.ok(n((p) => p.grp < 0) >= 891);
});
