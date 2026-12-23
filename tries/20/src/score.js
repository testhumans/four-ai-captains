// What tuning may see: the first ten boats, nothing else.
import { TEN, min } from './facts.js';
export const TENS = Object.entries(TEN).map(([id, [hm, load]]) => ({ id, t: min(hm), load }));
export function tenFit(results) { return TENS.map((r) => { let s = 0, t = 0, c = 0; for (const x of results) { const b = x.boats.find((q) => q.id === r.id); if (b) { s += b.load; t += b.t; c++; } } return { id: r.id, realLoad: r.load, load: c ? s / c : 0, realT: r.t, t: c ? t / c : 200, gone: c / results.length }; }); }
export function trainLoss(results) { return tenFit(results).reduce((a, b) => a + ((b.load - b.realLoad) / 10) ** 2 + ((b.t - b.realT) / 8) ** 2 + 20 * (1 - b.gone), 0) / 20; }
