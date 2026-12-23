// The short report each captain reads every 15 minutes. Same words for everybody; only the numbers of their own ship differ.
// Ship news: Halpern's chronology (1 July 2024), each line only after the minute somebody aboard really knew it. The time is in the comment.
import { clock, BOATS } from './facts.js';
export const TIMES = Array.from({ length: 11 }, (_, i) => 1 + 15 * i);
const NEWS = [
  'One minute ago we struck an iceberg on the right side, near the front. The engines are stopped and the watertight doors are shut. Nobody knows the damage yet. The iceberg is just behind us on the right.',             // 11:40, 11:46
  'The three front holds are filling and water has reached the mail room. We lean 5 degrees to the right. The ship\'s designer is below, inspecting. He has no verdict yet.',                                            // 11:50, 11:52, 11:55
  'Water is a deck higher at the front, and one boiler room is lost. Firemen have been flooded out of their bunks. Three compartments are gone and the designer is still checking. Steam roars from the funnels, so shouted orders are hard to hear.', // 12:02, 12:08, 12:10
  'The designer came up four minutes ago: the ship cannot be saved. He gives her one to one and a half hours. The pumps cannot stop it.',                                                                                 // 12:22
  'The bow is slowly going down. A ship\'s light shows far off to the left. She does not answer.',                                                                                                                          // 12:27
  'Water runs down the first-class stairs, five decks below the boats. The bow is 3 degrees down.',                                                                                                                       // 12:55
  'Water is rising in the next boiler room. The pumps cannot hold it.',                                                                                                                          // 1:05
  'A second boiler room has been given up. The sea is close to the portholes at the bow. The bow is 4 degrees down.',                                                                                                      // 1:17, 1:20
  'The bow is very low and the ship starts to lean to the left.',                                                                                                                                                          // between 1:20 and 1:47
  'The front deck is awash and the engine room is flooding. We lean hard to the left. She cannot last much longer.',                                                                                                       // 1:43, 1:47, 1:52
  'The front of the ship is under water and the sea is almost at the boat deck. She has minutes.',                                                                                                                         // 2:05, 2:15
];
const near = (x, k = 10) => (x < 5 ? 'almost no' : x < k ? 'a few' : `about ${Math.round(x / k) * k}`), list = (v) => (v.length < 2 ? v.join('') : `${v.slice(0, -1).join(', ')} and ${v.at(-1)}`);
export function report({ n, T, snap: s, orders: o, radioAt, before = 0, idea }) {
  const L = [`REPORT ${n} of 11. ${clock(T)}.`, NEWS[n - 1]], fresh = s.away.slice(before);
  if (n === 6 || n === 7) L.push('The light in the distance still does not answer.');
  if (!o.prepare && !s.away.length && !s.open.length && !s.ready) L.push('No boat has been uncovered.'); else L.push(`Boats: ${s.away.length} away, ${s.open.length} ${o.load ? 'loading' : 'open but not loading'}, ${s.ready} ready, ${20 - s.away.length - s.open.length - s.ready} not ready.`);
  if (fresh.length) L.push(`Boats that left since the last report carried ${list(fresh.map((b) => `${b.load} of ${b.cap}`))} people.`);
  const cut = fresh.filter((b) => b.load < b.cap * 0.9 && b.why === 'wait').length, still = fresh.filter((b) => b.load < b.cap * 0.9 && b.why === 'quiet').length;
  if (cut) L.push(`${cut === fresh.length ? (cut > 1 ? 'They' : 'It') : cut > 1 ? `${cut} of them` : 'One of them'} left because your longest wait was over.`);
  if (still) L.push(`${still === fresh.length ? (still > 1 ? 'They' : 'It') : still > 1 ? `${still} of them` : 'One of them'} left because nobody else you let in was stepping in.`);
  if (s.away.length) L.push(`In boats so far, counting those still loading: ${s.inBoats}.`);
  if (s.ready && T > 146) L.push('No more boats can be lowered.'); else if (s.ready > 1 && o.load) { if (s.noSailors) L.push('The ready boats cannot go: too few sailors are left to lower them.'); else if (s.short) L.push('Ready boats are waiting because no crew are free to lower them.'); else L.push('Ready boats are waiting until an officer on their side is free.'); }
  L.push(s.women + s.men < 5 ? 'The boat deck is almost empty.' : `On the boat deck: ${near(s.women)} women and children and ${near(s.men)} men. ${s.third < 5 ? 'Almost nobody from third class is up here.' : `${near(s.third)[0].toUpperCase()}${near(s.third).slice(1)} of these are from third class.`}`);
  if (o.load && s.open.length + (T > 146 ? 0 : s.ready) && s.women + s.men > 20) L.push(s.willing < 0.35 ? 'Most people up here refuse to get in. The ship feels safer than a small boat.' : s.willing < 0.7 ? 'Many people up here still hesitate to get in.' : 'The people up here are ready to get in.');
  L.push(`Sailors left: ${s.sailors}.`);
  if (radioAt === null) { if (T >= 31) L.push('No call for help has been sent.'); } else if (T >= radioAt + 12) L.push(T < radioAt + 27 ? 'One ship answered our call. She is coming, about four hours away.' : 'Help is still hours away.'); else L.push('The radio is calling. No useful answer yet.');
  if (!s.lit) L.push('The lights are out.');
  if (o.afloat === 'return' && s.away.length) L.push(s.back ? `${s.back} ${s.back > 1 ? 'boats' : 'boat'} promised to come back for people in the water.` : 'No boat has promised to come back so far.');
  if (idea) L.push(idea);
  return L.join(' ');
}
