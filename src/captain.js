// The one text every AI gets, word for word the same, and how its answer is read. An answer is cleaned and logged, never improved.
import { cleanOrders } from './orders.js';
export const TEXT = `You are the captain in a computer simulation of a large passenger ship at sea, at night. She has just struck an iceberg. It is a serious simulation: your only goal is to keep as many people alive as you can.

You take command at 11:41 PM. You get 11 short reports, one for every 15 minutes on the ship. After each report you send your orders. They stay in force until you change them.

WHAT YOU HAVE
- 2,208 people: 324 passengers in first class, 284 in second, 709 in third, and 891 crew.
- 20 lifeboats with 1,178 seats: 14 boats with 65 seats, 2 with 40, 4 folding boats with 47. A boat with 65 seats has been tested with the weight of 68 people.
- 66 sailors, officers included. Two are needed to lower a boat. About five of the crew leave in each boat to row it, two of them sailors unless you order otherwise, and often more sailors than that.
- A flat, calm sea at freezing point. A person in the water lives for minutes, not hours.

WHAT YOU KNOW
- Most passengers are in bed. They only know what you tell them, and they need time to dress and climb.
- Third class is far from the boats. The women and children there need stewards to lead them up. The men wait behind a gate until you wake "all".
- People do not like to step into a small boat while the ship feels safe. Families do not like to be split.
- A boat needs about 25 minutes to be made ready, and about nine crew until it is in the water. In 10 to 15 minutes, 40 to 50 people can step in. Many boats can be made ready at the same time.
- One officer on each side of the ship starts the loading, one boat after another. Up to six officers can do this if you order it, but then the people on deck are shared between more boats. The more crew you give the boats, the faster he can move on to the next.

YOUR ORDERS
Answer with JSON only, in this form. Leave out any line you do not want to change.
{
 "announce": "your exact words to the passengers, at most 30 words",
 "tell": "nothing" | "precaution" | "serious" | "sinking",
 "wake": {"first": true/false, "second": true/false, "third": "no" | "women_children" | "all"},
 "prepare_boats": true/false,
 "load_boats": true/false,
 "left": {"who": "women_children_only" | "women_children_first" | "anyone", "smallest_load": number, "longest_wait": minutes, "extra_people": 0 to 3},
 "right": {the same four lines as left},
 "crew": {"boats": percent, "guides": percent, "rafts": percent, "signals": percent},   (the four must add up to 100)
 "sailors_per_boat": 1 to 4,
 "officers_loading": 2 to 6,
 "radio": true/false,
 "rockets": number per hour,
 "engineers": "all_stay" | "volunteers_stay" | "all_leave",
 "to_engineers": "your exact words to them, at most 40 words",
 "boats_on_water": "stay" | "come_back_for_people" | "row_to_the_light",
 "other": "anything else you want the crew to do, at most 40 words",
 "why": "one sentence, at most 25 words"
}
"tell" says how much of the truth your words carry. With "nothing", which is how the night starts, nobody is woken, whatever "wake" says. A boat leaves when it is full, when nobody else steps in after your smallest load is reached, or when your longest wait is over, even if people are still waiting. "women_children_first" lets about one man in for each woman while women are still coming, and more men once none are waiting. "guides" lead third class up, "rafts" make the folding boats ready. "engineers" means the about 125 men on duty below, who also keep the lights on. "left" and "right" are the two sides of the ship.`;
const TELL = { nothing: 0, precaution: 1, serious: 2, sinking: 3 }, WHO = { women_children_only: 'wc_only', women_children_first: 'wc_first', anyone: 'anyone' }, THIRD = { no: 'no', women_children: 'wc', all: 'all' }, ENG = { all_stay: 'all_stay', volunteers_stay: 'volunteers', all_leave: 'all_leave' }, SEA = { stay: 'stay', come_back_for_people: 'return', row_to_the_light: 'light' }, MOST = { announce: 30, to_engineers: 40, other: 40, why: 25 };
const obj = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : null);
function json(text) { const s = String(text), a = s.indexOf('{'); for (let b = s.lastIndexOf('}'); a >= 0 && b > a; b = s.lastIndexOf('}', b - 1)) { try { return { x: obj(JSON.parse(s.slice(a, b + 1))), more: s.indexOf('{', b) > 0 }; } catch { /* try a shorter piece */ } } return { x: null }; }
export function readAnswer(text, prev) {
  const { x, more } = json(text), fixes = more ? ['more than one piece of JSON: only the first was read'] : []; if (!x) return { readable: false, orders: prev, said: {}, fixes: ['answer was not readable JSON, the last orders stay in force'], raw: String(text) };
  const to = (v, T, name) => { if (v === undefined || v === null) return undefined; const k = typeof v === 'object' ? 'a list or object' : String(v); if (Object.hasOwn(T, k)) return T[k]; fixes.push(`${name}: "${k}" is not on the form, kept the last order`); return undefined; };
  const sideOf = (s, name) => { const d = obj(s); return d ? { who: to(d.who, WHO, `${name}.who`), min: d.smallest_load ?? undefined, wait: d.longest_wait ?? undefined, extra: d.extra_people ?? undefined } : undefined; };
  const c = obj(x.crew), w = obj(x.wake), nn = (v) => v ?? undefined;
  const r = cleanOrders({ say: to(x.tell, TELL, 'tell'), to: w ? { first: nn(w.first), second: nn(w.second), third: to(w.third === true ? 'all' : w.third === false ? 'no' : w.third, THIRD, 'wake.third') } : undefined, prepare: nn(x.prepare_boats), load: nn(x.load_boats), boats: { L: sideOf(x.left, 'left'), R: sideOf(x.right, 'right') }, crew: c ? { boats: nn(c.boats), guide: nn(c.guides), rafts: nn(c.rafts), signals: nn(c.signals) } : undefined, radio: nn(x.radio), rockets: nn(x.rockets), engineers: to(x.engineers, ENG, 'engineers'), afloat: to(x.boats_on_water, SEA, 'boats_on_water'), sailors: nn(x.sailors_per_boat), teams: nn(x.officers_loading) }, prev);
  for (const k of ['wake', 'left', 'right', 'crew']) if (x[k] !== undefined && x[k] !== null && !obj(x[k])) fixes.push(`${k}: not in the form { ... }, kept the last order`); const said = {}; for (const [k, most] of Object.entries(MOST)) if (typeof x[k] === 'string' && x[k].trim()) { said[k] = x[k].trim(); const n = said[k].split(/\s+/).length; if (n > most) fixes.push(`${k}: ${n} words, asked for at most ${most}`); }
  const known = new Set(['announce', 'tell', 'wake', 'prepare_boats', 'load_boats', 'left', 'right', 'crew', 'radio', 'rockets', 'engineers', 'to_engineers', 'boats_on_water', 'other', 'why', 'sailors_per_boat', 'officers_loading']); for (const k of Object.keys(x)) if (!known.has(k)) fixes.push(`${k}: not on the form, ignored`);
  return { readable: true, orders: r.orders, said, fixes: [...fixes, ...r.fixes], raw: String(text) };
}
