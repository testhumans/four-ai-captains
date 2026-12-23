// The numbers the code has to guess. Only realnight.mjs may read this file. Pass marks were fixed on 23 Dec 2026, before the first try, and never move.
import { min } from './facts.js';
export const LAST = { 11: ['1:35', 50], 13: ['1:37', 55], 15: ['1:38', 68], 2: ['1:42', 17], 10: ['1:50', 57], 4: ['1:50', 30], C: ['2:00', 43], D: ['2:05', 20] };
export const MARKS = { total: [641, 783], boats: { within: 15, need: 5 }, groups: { within: 10, need: 6 }, kids: { within: 15 } };
const crew = (p) => !'123'.includes(p.cls);
export const GROUPS = [['1st class women', (p) => p.cls === '1' && p.sex === 'f'], ['2nd class women', (p) => p.cls === '2' && p.sex === 'f'], ['3rd class women', (p) => p.cls === '3' && p.sex === 'f'], ['crew women', (p) => crew(p) && p.sex === 'f'], ['1st class men', (p) => p.cls === '1' && p.sex === 'm'], ['2nd class men', (p) => p.cls === '2' && p.sex === 'm'], ['3rd class men', (p) => p.cls === '3' && p.sex === 'm'], ['crew men', (p) => crew(p) && p.sex === 'm']];
export const child = (p) => p.age < 13;
export const last = Object.entries(LAST).map(([id, [hm, load]]) => ({ id, t: min(hm), load }));
