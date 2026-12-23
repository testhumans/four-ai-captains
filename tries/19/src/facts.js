// Sourced facts about the night. Minutes count from 11:40 PM. Sources: SOURCES.md (this comment was edited for publishing).
export const END = 160, LIGHTS_OUT = 157;                                  // 2:20 AM, 2:17 AM
export const min = (hm) => { const [h, m] = hm.split(':').map(Number); return ((h * 60 + m + 24 * 60) - (23 * 60 + 40)) % (24 * 60); };
export const clock = (t) => { const m = (23 * 60 + 40 + Math.round(t)) % (24 * 60); return `${((Math.floor(m / 60) + 11) % 12) + 1}:${String(m % 60).padStart(2, '0')} ${m >= 720 ? 'PM' : 'AM'}`; };
// In the order they were made ready. side: L = left (port), R = right (starboard). zone: F = front, A = back of the boat deck.
export const BOATS = [
  ['7', 'R', 'F', 65], ['5', 'R', 'F', 65], ['3', 'R', 'F', 65], ['8', 'L', 'F', 65], ['1', 'R', 'F', 40], ['6', 'L', 'F', 65],
  ['16', 'L', 'A', 65], ['14', 'L', 'A', 65], ['12', 'L', 'A', 65], ['9', 'R', 'A', 65], ['11', 'R', 'A', 65], ['13', 'R', 'A', 65], ['15', 'R', 'A', 65],
  ['2', 'L', 'F', 40], ['10', 'L', 'A', 65], ['4', 'L', 'F', 65], ['C', 'R', 'F', 47], ['D', 'L', 'F', 47], ['A', 'R', 'F', 47], ['B', 'L', 'F', 47],
].map(([id, side, zone, cap]) => ({ id, side, zone, cap }));
// The only boat numbers the tuning may see: the first ten boats. Times: Fitch, Layton, Wormstedt 2026. Loads: Wormstedt, Fitch 2022.
export const TEN = { 7: ['0:40', 28], 5: ['0:43', 36], 3: ['0:55', 32], 8: ['1:00', 27], 1: ['1:05', 12], 6: ['1:10', 23], 16: ['1:20', 53], 14: ['1:25', 40], 12: ['1:30', 42], 9: ['1:32', 40] };
// Bow-down angle in degrees (Halpern, a reconstruction).
const TILT = [[0, 0], [10, 0.8], [30, 1.8], [75, 3.2], [100, 4], [130, 5.5], [145, 6.3], [155, 10], [160, 30]];
export function tilt(t) { for (let i = 1; i < TILT.length; i++) if (t <= TILT[i][0]) { const [a, x] = TILT[i - 1], [b, y] = TILT[i]; return x + ((y - x) * (t - a)) / (b - a); } return 30; }
// How far she leaned to one side, in degrees, whichever side (Halpern; the 2:05 value is argued, so the lower half of the range is used).
const LEAN = [[0, 0], [10, 5], [30, 4], [75, 3], [100, 0], [130, 10], [145, 12], [160, 12]];
const line = (T, t) => { for (let i = 1; i < T.length; i++) if (t <= T[i][0]) { const [a, x] = T[i - 1], [b, y] = T[i]; return x + ((y - x) * (t - a)) / (b - a); } return T.at(-1)[1]; };
export const lean = (t) => line(LEAN, t);
