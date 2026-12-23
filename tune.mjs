// Learns the rule numbers from the first ten boats only, and keeps every set of numbers that explains them about equally well.
// Prints nothing about the rest of the night. Fixed amount of work, so a busy computer gives the same answer.
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads'; import { writeFileSync } from 'node:fs';
import { run, DEFAULTS } from './src/sim.js'; import { realNight } from './src/orders.js'; import { blind } from './src/load.js'; import { trainLoss, tenFit } from './src/score.js'; import { rng } from './src/rng.js'; import { clock } from './src/facts.js';
export const RANGE = { gap: [2, 16], gapBack: [1, 16], four: [0, 45], lower: [6, 15], rate: [3, 5], hurry: [0, 0.2], min: [5, 35], wait: [10, 40], nerve: [1, 8], spread: [0.3, 4], go: [0.03, 0.2], guides: [2, 8], goTilt: [0, 0.6] };
const KEY = Object.keys(RANGE), LOG = new Set(['guides', 'go']), LIM = KEY.map((k) => RANGE[k].map((v) => (LOG.has(k) ? Math.log(v) : v)));
const real = (u) => { const x = { ...DEFAULTS }; KEY.forEach((k, j) => { const v = LIM[j][0] + u[j] * (LIM[j][1] - LIM[j][0]); x[k] = LOG.has(k) ? Math.exp(v) : v; }); x.min = Math.round(x.min); x.wait = Math.round(x.wait); return x; };
const nights = (x, n, from = 1) => { const s = realNight(x); return Array.from({ length: n }, (_, i) => run({ people: blind, seed: from + i, schedule: s, params: x })); };
if (!isMainThread) {                                                                                           // differential evolution: mix good settings, keep a change only if it fits better
  const { seed, gens, size } = workerData, r = rng(seed * 977), loss = (u) => trainLoss(nights(real(u), 6)); let P = Array.from({ length: size }, () => { const u = KEY.map(() => r()); return { u, l: loss(u) }; });
  for (let g = 0; g < gens; g++) for (let i = 0; i < size; i++) { const [a, b, c] = [0, 0, 0].map(() => P[Math.floor(r() * size)].u), best = P.reduce((m, q) => (q.l < m.l ? q : m)).u, j0 = Math.floor(r() * KEY.length), F = 0.4 + 0.4 * r();
    const u = KEY.map((_, j) => { if (j !== j0 && r() > 0.75) return P[i].u[j]; let v = P[i].u[j] + (r() < 0.5 ? 0.3 * (best[j] - P[i].u[j]) : 0) + F * (a[j] - b[j]) + 0.1 * F * (c[j] - P[i].u[j]); if (v < 0) v = r() * P[i].u[j]; if (v > 1) v = 1 - r() * (1 - P[i].u[j]); return v; }), l = loss(u); if (l <= P[i].l) P[i] = { u, l }; }
  parentPort.postMessage(P.sort((a, b) => a.l - b.l).slice(0, 20).map((q) => ({ x: real(q.u), l: trainLoss(nights(real(q.u), 24, 5000)) })));
} else {
  const gens = +(process.argv[2] ?? 34), W = +(process.argv[3] ?? 4), out = await Promise.all(Array.from({ length: W }, (_, i) => new Promise((ok, no) => { const w = new Worker(new URL(import.meta.url), { workerData: { seed: i + 1 + +(process.argv[4] ?? 0) * 10, gens, size: 40 } }); w.on('message', ok); w.on('error', no); })));
  const all = out.flat().sort((a, b) => a.l - b.l), keep = all.filter((b) => b.l <= all[0].l + 0.15).slice(0, 40), per = out.map((o) => Math.min(...o.map((b) => b.l)).toFixed(2));
  console.log(`settings tried ${W * 40 * (gens + 1)} | best of each search ${per.join(' ')} | kept ${keep.length} sets that fit within 0.15 of the best (${all[0].l.toFixed(2)})`);
  console.log(KEY.map((k) => { const v = keep.map((b) => b.x[k]).sort((a, b) => a - b), f = (z) => +z.toPrecision(3); return `${k} ${f(v[0])}-${f(v.at(-1))}`; }).join(' · ')); const R = keep.flatMap((b, i) => nights(b.x, 3, 9000 + i * 10)); console.log('boat  people ours/real   time ours/real');
  for (const b of tenFit(R)) console.log(`${b.id.padStart(4)}  ${b.load.toFixed(0).padStart(4)} / ${String(b.realLoad).padStart(2)}        ${clock(b.t)} / ${clock(b.realT)}  left in ${(100 * b.gone).toFixed(0)}% of nights`);
  const clean = (x) => Object.fromEntries(Object.entries(x).map(([k, v]) => [k, typeof v === 'number' ? +v.toFixed(4) : v])); writeFileSync(new URL(process.argv[5] ?? './params.json', import.meta.url), JSON.stringify(keep.map((b) => ({ loss: +b.l.toFixed(3), ...clean(b.x) }))));
}
