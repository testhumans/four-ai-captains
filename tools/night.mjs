// Opens a played night: a name from practice/, a .json file, or the log of a sealed seat (.jsonl).
import { existsSync, readFileSync } from 'node:fs';
export function openNight(n) { const own = existsSync(n), t = readFileSync(own ? n : new URL(`../practice/${n}.json`, import.meta.url), 'utf8'); if (!own || !n.endsWith('.jsonl')) return JSON.parse(t); const L = t.trim().split('\n').map((x) => JSON.parse(x)), o = L.filter((x) => x.what === 'orders'); return { seed: L[0].seed, set: L[0].set, schedule: o.map((x) => x.orders), turns: o }; }
export const shortName = (n) => n.split('/').at(-1).replace(/\.jsonl?$/, '');
