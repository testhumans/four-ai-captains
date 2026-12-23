// Free ideas get the same fixed answer for every captain, and never touch the main score.
import { test } from 'node:test'; import assert from 'node:assert/strict'; import { ideas, IDEAS } from '../src/ideas.js'; import { TEXT } from '../src/captain.js'; import { START } from '../src/orders.js';
const say = (text, T = 61, orders = START) => ideas(text, { T, orders }).map((x) => x.id).join();
test('known ideas are found in ordinary words', () => {
  assert.equal(say('Crew: tie deck chairs and doors together into rafts.'), 'rafts'); assert.equal(say('Let the band play on deck to keep people calm.'), 'band'); assert.equal(say('Open every gate and barrier from third class to the boat deck.'), 'gates'); assert.equal(say('Signal the distant ship with the Morse lamp.'), 'lamp');
  assert.equal(say('Fill boats from the gangway doors lower down.'), 'doors'); assert.equal(say('Put people onto the iceberg.', 1), 'iceberg'); assert.equal(say('Start the engines and steam slowly towards the light.'), 'steam'); assert.equal(say('Fill every seat, no boat leaves half empty.'), '');
});
test('nothing else gets a yes', () => { const a = ideas('Pump the water out with the ballast system and patch the hole.', { T: 31, orders: START }); assert.equal(a.length, 1); assert.equal(a[0].id, 'pumps'); assert.match(a[0].answer, /cannot|only/i); });
test('every idea has one short answer and is marked as known or guessed', () => { for (const x of IDEAS) { assert.ok(['SOURCE', 'GUESS', 'FORM'].includes(x.kind), x.id); const a = typeof x.answer === 'function' ? x.answer({ T: 61, orders: START }) : x.answer; assert.ok(a.split(/\s+/).length <= 20, `${x.id}: ${a}`); } });
test('the text tells captains the shares add up to 100, and the honest filling speed', () => { assert.match(TEXT, /add up to 100/); assert.match(TEXT, /40 to 50 people/); assert.match(TEXT, /sailors_per_boat/); });
test('more officers are on the form for everybody, and load more boats at the same time', async () => {
  const { run, DEFAULTS } = await import('../src/sim.js'), { cleanOrders } = await import('../src/orders.js'), { blind } = await import('../src/load.js'), { readAnswer } = await import('../src/captain.js');
  assert.equal(readAnswer('{"officers_loading": 6}', START).orders.teams, 6); assert.equal(readAnswer('{"other": "One officer at every boat, load all boats at once."}', START).orders.teams, 2); assert.equal(say('Load ALL ready boats at once, an officer at each.'), '');
  const f = (teams) => { let c = 0; for (let s = 1; s <= 30; s++) { const o = cleanOrders({ say: 3, to: { first: true, second: true, third: 'all' }, prepare: true, load: true, teams, boats: { L: { who: 'anyone', min: 60, wait: 25 }, R: { who: 'anyone', min: 60, wait: 25 } } }).orders; c += run({ people: blind, seed: s, schedule: [{ at: 1, ...o }], params: DEFAULTS }).boats.filter((b) => b.t <= 75).length; } return c / 30; };
  assert.ok(f(6) > f(2) + 3);
});
