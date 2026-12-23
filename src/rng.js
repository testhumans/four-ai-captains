// Small seeded random generator (mulberry32). Same seed, same night, on any machine or browser.
export function rng(seed) {
  let a = (Math.imul(seed | 0, 2654435761) ^ 0x9e3779b9) >>> 0;
  const next = () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  let spare = null;
  next.normal = (m = 0, s = 1) => { if (spare !== null) { const v = spare; spare = null; return m + s * v; } let u, v, q; do { u = 2 * next() - 1; v = 2 * next() - 1; q = u * u + v * v; } while (q >= 1 || q === 0); const k = Math.sqrt((-2 * Math.log(q)) / q); spare = v * k; return m + s * u * k; };
  return next;
}
