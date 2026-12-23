import { test } from 'node:test'; import assert from 'node:assert/strict';
import { BOATS, TEN, tilt, min, clock } from '../src/facts.js'; import { cleanOrders, START, realNight } from '../src/orders.js'; import { rng } from '../src/rng.js';
test('20 boats, 1,178 seats', () => { assert.equal(BOATS.length, 20); assert.equal(BOATS.reduce((a, b) => a + b.cap, 0), 1178); assert.equal(new Set(BOATS.map((b) => b.id)).size, 20); });
test('the first ten boats are the ones the study lists', () => { assert.deepEqual(BOATS.slice(0, 10).map((b) => b.id), ['7', '5', '3', '8', '1', '6', '16', '14', '12', '9']); assert.deepEqual(Object.keys(TEN).sort(), BOATS.slice(0, 10).map((b) => b.id).sort()); });
test('the clock works across midnight', () => { assert.equal(min('0:40'), 60); assert.equal(min('2:20'), 160); assert.equal(clock(0), '11:40 PM'); assert.equal(clock(20), '12:00 AM'); assert.equal(clock(160), '2:20 AM'); });
test('the tilt only grows', () => { for (let t = 1; t <= 160; t++) assert.ok(tilt(t) >= tilt(t - 1)); });
test('broken orders from an AI are cleaned and reported, never a crash', () => {
  for (const bad of [null, 'abandon ship', 7, [], { crew: 'all' }, { crew: { boats: 400, guide: -20 } }, { boats: { L: { min: 'lots', wait: -5, extra: 900 }, R: 3 } }, { say: 'LOUD', to: 'everyone', engineers: 'swim', rockets: null, radio: 'yes' }, { crew: { boats: 0, guide: 0, rafts: 0, signals: 0 } }]) {
    const { orders: o, fixes } = cleanOrders(bad); const c = o.crew;
    assert.ok(Math.abs(c.boats + c.guide + c.rafts + c.signals - 1) < 1e-9); for (const v of [o.say, o.rockets, o.boats.L.min, o.boats.L.wait, o.boats.R.extra, ...Object.values(c)]) assert.ok(Number.isFinite(v) && v >= 0);
    assert.ok(o.boats.L.extra <= 15 && o.boats.L.wait >= 1); if (JSON.stringify(bad) !== '[]' || true) assert.ok(fixes.length > 0 || bad?.crew === 'all', JSON.stringify(bad));
  }
});
test('good orders pass through untouched, percent or fraction', () => { const { orders: o, fixes } = cleanOrders({ say: 3, crew: { boats: 50, guide: 40, rafts: 5, signals: 5 }, boats: { L: { who: 'anyone', min: 60, wait: 10, extra: 3 } } }); assert.deepEqual(fixes, []); assert.equal(o.crew.boats, 0.5); assert.deepEqual(o.boats.L, { who: 'anyone', min: 60, wait: 10, extra: 3 }); assert.deepEqual(o.boats.R, START.boats.R); });
test('the real night fits the same form, with a different rule on each side', () => { const N = realNight({ min: 20, wait: 15 }); const last = N.at(-1); assert.equal(last.boats.L.who, 'wc_only'); assert.equal(last.boats.R.who, 'wc_first'); assert.ok(N.every((o, i) => i === 0 || o.at > N[i - 1].at)); assert.equal(N.find((o) => o.load).at, 45); });
test('random numbers repeat for a seed and differ between seeds', () => { const a = rng(5), b = rng(5), c = rng(6); const x = [a(), a(), a.normal()], y = [b(), b(), b.normal()]; assert.deepEqual(x, y); assert.notEqual(x[0], c()); let s = 0; const d = rng(9); for (let i = 0; i < 20000; i++) s += d(); assert.ok(Math.abs(s / 20000 - 0.5) < 0.01); });
test('percent for one job is not mixed up with old fractions', () => { const { orders: o } = cleanOrders({ crew: { boats: 60 } }); assert.ok(Math.abs(o.crew.boats - 0.6 / 1.05) < 1e-9, String(o.crew.boats)); });
