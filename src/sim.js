// One night on the ship. Pure: same people, orders, numbers and seed give the same night. Every rule is listed in RULES.md as SOURCE, LEARNED or GUESS.
import { BOATS, END, LIGHTS_OUT, tilt, lean } from './facts.js'; import { rng } from './rng.js'; import { START } from './orders.js';
export const DEFAULTS = {
  gap: 10, gapBack: 5, four: 20, lower: 9, // one officer in charge of each side (Murdoch right, Lightoller left): minutes before he moves on to his next boat, front and back;
                                        // minutes really lost on boat 4 before the first left boat; minutes a boat's men need to lower it and be free again
  over: 0.05,                           // careful score: at most 5% above the seats, 68 in a 65-seat boat (the most one was tested or lowered with), whatever a captain orders
  perBoat: 9, sailors: 2,               // crew needed at each boat until it is down; two of them deck crew who then leave in it (Lightoller, US Senate day 1: "followed that rule throughout")
  lastStart: 145, lastLower: 150,       // 2:05 AM, the last boat really lowered; 2:10 AM: after that the sea is at the boat deck (bridge under at 2:15)
  ready: 24, rig: 15,                   // minutes to uncover and swing out a boat, many at once; to rig a folding boat once its place is free
  rate: 3.5, hurry: 0.05, min: 18, wait: 15, // people a minute into one boat, faster as fear grows but never above 5; the real officers' smallest load and longest wait
  nerve: 3, spread: 1.5, step: 0.35,    // breaking point in degrees of tilt, middle and spread; chance a minute that a willing person gets in
  sayN: 0.8, rock: 0.4, leanN: 0.3,     // how much plain words, rockets and each degree of leaning to one side count, in degrees of tilt
  guides: 4, party: 28, trip: 45,       // stewards leading third class up; people per group and minutes per round trip (Hart: about 30, then 25 some 45 minutes later)
  go: 0.07, go3: 0.006, goCrew: 0.05, goEngine: 0.12, goTilt: 0.3, // chance a minute of heading up once told (third class: finding the way without a guide); how the tilt adds to it
  climb: [7, 9, 24, 10], front: [0.85, 0.08, 0.3, 0.5], // minutes to the boat deck and share who come out near the front boats: 1st, 2nd, 3rd, crew
  slow: 2, split: 0.6, splitN: 0.8,     // families: extra minutes per member beyond two; a woman is slower to go, and harder to get in, if her men must stay
  rumour: [5, 0.95],                    // minutes after loading starts at the first back boat on the right: "men will be taken off on the port side"; share of passenger men there who cross (Beesley 1912: "almost all", two or three stayed)
  rounds: 15,                           // minutes stewards and stewardesses spend waking passengers before they go up themselves (ordered at 12:15)
  gate: [0.2, 8],                       // third-class men wait behind a gate; once "Everybody" is called: chance a minute of going through, minutes to the boat deck (Abelseth, US Senate day 13)
  goBack: 0.05,                         // chance a minute that a third-class woman or child on deck who still trusts the ship goes back down to the warmth (Hart)
  watch: 1 / 3, bunks: 28,              // share of the engine-room men on duty; 12:08 AM, when the others were flooded out of their bunks in the bow
  rowers: 5, floats: [13, 28], water: 14, back: 5, obey: 0.5, // people lifted from the water; about 5 for each boat that comes back (boats 4 and 14 did); chance that a boat hears the order and obeys
  signal: 0.02, raftHalf: 0.15, fewer: 12, // smallest share of the crew that can fire rockets; share on the rafts that halves the time to rig a folding boat; minutes of light lost when only eight volunteers keep the power on
  crewPow: 1,                           // how strongly more or fewer crew on the boats changes the pace (1 = in proportion); the real 55% gives no change
};
const FOLD = { C: '1', D: '2', A: 'C', B: 'D' }, TILT = Float64Array.from({ length: END + 1 }, (_, t) => tilt(t)), LEANS = Float64Array.from({ length: END + 1 }, (_, t) => lean(t)), known = new WeakMap();
// kinds: 0 first, 1 second, 2 third women and children, 3 third men, 4 stewards and staff, 5 engine room, 6 deck crew
function sort(people) {
  let c = known.get(people); if (c) return c; const n = people.length, kind = new Uint8Array(n), rank = new Uint8Array(n), wc = new Uint8Array(n), grp = new Int32Array(n).fill(-1), own = new Uint8Array(n), fam = [], id = new Map(), eng = [];
  people.forEach((q, i) => { const w = q.sex === 'f' || q.age < 13; wc[i] = w ? 1 : 0; const k = q.cls === '1' ? 0 : q.cls === '2' ? 1 : q.cls === '3' ? (w ? 2 : 3) : q.cls === 'engine' ? 5 : q.cls === 'deck' ? 6 : 4; kind[i] = k; rank[i] = k < 2 ? k : k < 4 ? 2 : 3; if (k === 5 && q.age >= 21) eng.push(i); if (q.grp >= 0) { if (!id.has(q.grp)) { id.set(q.grp, fam.length); fam.push([]); } grp[i] = id.get(q.grp); fam[grp[i]].push(i); } });
  const lead = fam.map((f) => f.find((i) => wc[i]) ?? -1), leadM = fam.map((f) => f.find((i) => !wc[i]) ?? -1), women = fam.map((f) => f.filter((i) => wc[i]).length); fam.forEach((f, g) => { if (lead[g] >= 0 && leadM[g] >= 0) for (const i of f) if (wc[i]) own[i] = 1; });
  const strong = Float64Array.from(people, (q, i) => (q.age < 13 ? 0.05 : wc[i] || q.age > 55 ? 0.3 : 1)), old = Uint8Array.from(people, (q) => (q.age > 60 ? 1 : 0)); c = { n, kind, rank, wc, grp, own, fam, lead, leadM, women, eng, strong, old }; known.set(people, c); return c;
}
export function run({ people, seed, schedule, params, peek }) {   // peek: stop after this minute and return what a captain could see then
  const p = { ...DEFAULTS, ...params }, r = rng(seed), { n, kind, rank, wc, grp, own, fam, lead, leadM, women, eng, strong, old } = sort(people), S = [{ at: -1, ...START }, ...schedule];
  const fate = new Uint8Array(n), state = new Uint8Array(n), zone = new Uint8Array(n), stays = new Uint8Array(n), port = new Uint8Array(n), off = new Uint8Array(n), lag = new Float64Array(n), pace = new Float64Array(n), nerve = new Float64Array(n), will = new Float64Array(n), up = new Float64Array(n), told = new Float64Array(7).fill(1e9);
  for (let i = 0; i < n; i++) { zone[i] = r() < p.front[rank[i]] ? 0 : 1; lag[i] = r() * 14 + 4 * old[i]; pace[i] = Math.max(0.5, r.normal(1, 0.25)); nerve[i] = r.normal(p.nerve, p.spread); will[i] = -Math.log(1 - r()); }
  for (const f of fam) { const a = f[0], l = lag[a] + Math.max(0, f.length - 2) * p.slow; for (const i of f) { zone[i] = zone[a]; lag[i] = l; pace[i] = pace[a]; nerve[i] = nerve[a]; } }
  { let c = 0; while (c < 25) { const i = eng[Math.floor(r() * eng.length)]; if (!stays[i]) stays[i] = ++c; } for (let i = 0; i < n; i++) if (kind[i] === 5 && !stays[i] && r() >= p.watch) off[i] = 1; }                                          // the 25 engineers
  const W = [[], []], M = [[], []], open = [], done = [], line = [], gone = new Set(), queue = BOATS.map((b) => ({ ...b, ready: 1e9 })), turn = [0, 0, 0, 0, 0, 0, 0, 0], lowering = [], coming = []; let below = [], crewUp = 0, deckLeft = kind.reduce((c, k) => c + (k === 6 ? 1 : 0), 0), loadAt = -1, talk = -1, inBoats = 0, dark = LIGHTS_OUT, back = 0, left = false, fewer = false, called = 0;
  for (let i = 0; i < n; i++) if (kind[i] === 6) { state[i] = 1; up[i] = 5 + r() * 15; coming.push(i); } else if (grp[i] < 0 || lead[grp[i]] === i || leadM[grp[i]] === i) below.push(i);
  const board = (i, b) => { state[i] = 3; fate[i] = 1; b.load++; inBoats++; if (!wc[i]) { b.men++; if (kind[i] >= 4) crewUp--; if (kind[i] === 6) deckLeft--; } }, send = (i, t) => { state[i] = 1; up[i] = t + Math.max(2, (kind[i] === 3 && o.to.third === 'all' ? p.gate[1] : p.climb[rank[i]]) * pace[i]); coming.push(i); }, family = (i, t) => { let c = 1; send(i, t); const g = grp[i]; if (g >= 0) for (const j of fam[g]) if (state[j] === 0 && (wc[j] === wc[i] || kind[i] < 2 || o.to.third === 'all')) { send(j, t); c++; } return c; };
  const dT = new Float64Array(7), dA = new Float64Array(7), base = [p.go, p.go, p.go3, p.go3, p.goCrew, p.goEngine, 0]; let o = S[0], next = 1, led = 0; const third = below.filter((i) => rank[i] === 2);
  const refuses = (i, who, alarm) => { const g = grp[i]; return own[i] === 1 && nerve[i] + p.splitN > alarm && (who === 'wc_only' || !fam[g].some((j) => !wc[j] && state[j] === 2)); };   // her men may not come, or are still below
  for (let t = 0; t <= END; t++) {
    while (next < S.length && S[next].at <= t) o = S[next++];
    const a = TILT[t], alarm = a + p.leanN * LEANS[t] + p.sayN * (o.say - 1) + (o.rockets && o.crew.signals >= p.signal ? p.rock : 0); if (o.engineers === 'all_leave' && !left) { left = true; dark = Math.min(dark, t + 10); } else if (o.engineers === 'volunteers' && !fewer) { fewer = true; dark = Math.min(dark, Math.max(t + 10, LIGHTS_OUT - p.fewer)); } const lit = t < dark;
    // 1. boats are uncovered side by side; the officer of each side then goes from boat to boat. Each boat needs its men until it is down.
    const slow = Math.min(3, Math.max(0.7, (0.55 / Math.max(0.05, o.crew.boats)) ** p.crewPow));
    if (o.prepare) for (const b of queue) if (b.ready > 1e8 && (!FOLD[b.id] || gone.has(FOLD[b.id]))) b.ready = t + (FOLD[b.id] ? (r.normal(p.rig, 2) * (b.id === 'A' || b.id === 'B' ? 2 : 1)) / (1 + o.crew.rafts / p.raftHalf) : r() * 8 + r.normal(p.ready, 3)) * slow;
    if (o.load) { if (loadAt < 0) loadAt = t; const most = Math.min(Math.floor(deckLeft / Math.max(p.sailors, o.sailors ?? p.sailors)), Math.floor((crewUp * o.crew.boats) / 0.55 / p.perBoat)); let busy = open.length; for (const x of lowering) if (x > t) busy++;
      for (let c = 0; c < (o.teams ?? 2) && busy < most && t <= p.lastStart; c++) { if (t < Math.max(turn[c], loadAt + (c === 1 ? o.hold ?? 0 : 0))) continue; const x = queue.findIndex((b) => b.side === 'RL'[c & 1] && b.ready <= t); if (x < 0) continue; const zoneB = queue[x].zone; open.push({ ...queue.splice(x, 1)[0], since: t, quiet: 0, acc: 0, load: 0, men: 0, rowers: 0, last: [] }); busy++; turn[c] = t + (zoneB === 'A' ? p.gapBack : p.gap) * slow * (0.6 + 0.8 * r()); } }
    // 2. people hear, decide, climb
    const any = o.to.first || o.to.second || o.to.third !== 'no', now = [o.to.first, o.to.second, o.to.third !== 'no', o.to.third === 'all', any, o.engineers !== 'all_stay'], lift = 1 + p.goTilt * a, loud = 0.6 + 0.4 * o.say; let live = false;
    for (let k = 0; k < 6; k++) { if (now[k] && (o.say > 0 || k === 5) && told[k] > 1e8) told[k] = t; const g = base[k] * (k === 2 || k === 3 ? 1 : lift); dT[k] = k === 3 ? p.gate[0] : g * (k === 5 ? 1 : loud); dA[k] = a >= 3 && k !== 5 ? g * 0.25 : 0; if (told[k] <= t || dA[k] > 0 || t >= p.bunks) live = true; }
    if (live) { let keep = 0; for (let x = 0; x < below.length; x++) {
      const i = below[x]; if (state[i] !== 0) continue; below[keep++] = i; const k = kind[i], g = grp[i], heard = off[i] ? p.bunks + lag[i] / 2 <= t : told[k] + (k === 5 ? 2 : k === 4 ? p.rounds + lag[i] : lag[i]) <= t;
      if (k === 5 && stays[i] && !(o.engineers === 'all_leave' || (o.engineers === 'volunteers' && stays[i] > 8))) continue;
      if (g >= 0 && leadM[g] === i && lead[g] >= 0 && state[lead[g]] === 0 && k !== 3) continue; if (k === 3 && g >= 0 && lead[g] >= 0 && state[lead[g]] === 0 && o.to.third === 'all') continue;
      if ((will[i] -= (heard ? dT[k] : dA[k]) * (k === 2 && own[i] && heard && o.to.third === 'wc' ? p.split : 1)) > 0) continue;
      family(i, t);
    } below.length = keep; }
    if (told[2] + 10 <= t && o.to.third !== 'no') { led += (p.guides * (o.crew.guide / 0.35) * p.party) / p.trip; for (let q = 0; q < 80 && led >= 1 && third.length; q++) { const x = Math.floor(r() * third.length), i = third[x]; if (state[i] !== 0) { third[x] = third[third.length - 1]; third.pop(); continue; } if ((!wc[i] && o.to.third !== 'all') || nerve[i] > alarm || (own[i] && o.to.third === 'wc' && (nerve[i] + p.splitN > alarm || r() >= p.split))) continue; led -= family(i, t); } led = Math.min(led, p.party); }   // a steward leads a group up; some refuse
    { let keep = 0; for (let x = 0; x < coming.length; x++) { const i = coming[x]; if (up[i] <= t) { state[i] = 2; if (wc[i]) W[zone[i]].push(i); else { M[zone[i]].push(i); if (kind[i] >= 4) crewUp++; } } else coming[keep++] = i; } coming.length = keep; }
    for (let z = 0; z < 2; z++) { let went = false; for (const i of W[z]) if (state[i] === 2 && kind[i] === 2 && nerve[i] > alarm && r() < p.goBack) { const g = grp[i]; went = true; let head = -1; for (const j of g >= 0 ? fam[g] : [i]) if (state[j] === 2 && wc[j]) { state[j] = 0; if (head < 0 || lead[g] === j) head = j; } will[head] = -Math.log(1 - r()); below.push(head); if (!third.includes(head)) third.push(head); } if (went) W[z] = W[z].filter((i) => state[i] === 2); }
    if (talk < 0 && open.some((b) => b.side === 'R' && b.zone === 'A')) talk = t + p.rumour[0];
    if (t === talk) for (const i of M[1]) if (kind[i] < 4 && state[i] === 2 && r() < p.rumour[1]) port[i] = 1;
    // 3. boats fill and go
    if (open.length && (o.load || t >= p.lastLower)) { const rate = Math.min(5, p.rate * (1 + p.hurry * Math.max(0, alarm - 3))) * (lit ? 1 : 0.5);
      for (let z = 0; z < 2; z++) {
        const here = open.filter((b) => (b.zone === 'F' ? 0 : 1) === z); if (!here.length) continue;
        for (const b of here) { b.acc = Math.min(b.acc + rate, rate + 1); b.allow = Math.floor(b.acc); b.now = 0; b.max = b.cap + Math.min(o.boats[b.side].extra, Math.round(b.cap * p.over)); b.top = b.max - p.rowers; b.who = o.boats[b.side].who; }
        for (let phase = 0; phase < 2; phase++) { const L = phase ? M[z] : W[z]; let free = 0; const dry = phase === 1 && !W[z].some((i) => state[i] === 2 && nerve[i] <= alarm && !refuses(i, 'wc_first', alarm)), takes = (b) => b.who === 'anyone' || (b.who === 'wc_first' && (dry || b.men - b.rowers < b.load - b.men)); /* right side: about one man per woman, more only when no woman there is ready */ for (const b of here) if (b.load < b.top && b.now < b.allow && (!phase || takes(b))) free++;
          for (let x = 0; x < L.length && free > 0; x++) {
            const y = x + Math.floor(r() * (L.length - x)), i = L[y]; L[y] = L[x]; L[x] = i; if (state[i] !== 2) { L[x] = L[L.length - 1]; L.pop(); x--; continue; }
            if (nerve[i] > alarm) continue; const g = grp[i], m = phase === 0 && g >= 0 ? women[g] : 1; if (r() >= p.step / m) continue;      // still trusts the ship, or not there yet
            const from = Math.floor(r() * here.length); let b = null; for (let q = 0; q < here.length && !b; q++) { const c = here[(from + q) % here.length]; if (c.load < c.top && c.now < c.allow && (!phase || (takes(c) && !(port[i] && c.side === 'R')))) b = c; }
            if (!b || (!phase && refuses(i, b.who, alarm))) continue;
            board(i, b); b.now++; b.last = [i]; if (!phase) { if (g >= 0) for (const j of fam[g]) if (state[j] === 2 && (wc[j] || b.who !== 'wc_only') && b.load < b.top) { board(j, b); b.now++; b.last.push(j); } } if (b.load >= b.top || b.now >= b.allow || (phase && !takes(b))) free--;
          } }
        for (const b of here) { const s = o.boats[b.side]; b.acc -= b.now; b.quiet = b.now < 1 && b.allow > 0 ? b.quiet + 1 : 0; if (!(b.load >= b.top || t - b.since >= s.wait || (b.load >= s.min && b.quiet >= 2) || t >= p.lastLower)) continue;
          let need = Math.min(p.rowers, b.max - b.load); for (let pass = 0; pass < 2 && need > 0; pass++) for (const i of M[z]) { if (need <= 0 || (pass === 0 && b.rowers >= (o.sailors ?? p.sailors))) break; if (state[i] === 2 && (pass ? kind[i] >= 4 : kind[i] === 6)) { board(i, b); b.rowers++; need--; } }
          done.push({ id: b.id, t, load: b.load, men: b.men, rowers: b.rowers, last: b.last, why: b.load - b.rowers >= b.top ? 'full' : t >= p.lastLower ? 'late' : t - b.since >= s.wait ? 'wait' : 'quiet', left: [...W[z], ...M[z]].filter((i) => state[i] === 2).length }); open.splice(open.indexOf(b), 1); lowering.push(t + Math.max(3, r.normal(p.lower, 1.5)) * (lit ? 1 : 2)); gone.add(b.id); }
      } }
    if (o.afloat === 'return') for (; called < done.length; called++) if (r() < p.obey) back = Math.min(8, back + 1);          // boats already away are called back too, each only once
    line.push(inBoats);
    if (t === peek) { const here = [...W[0], ...W[1], ...M[0], ...M[1]].filter((i) => state[i] === 2), ladies = here.filter((i) => wc[i]); return { snap: { t, inBoats, lit, up: state.reduce((c, x) => c + (x > 0 ? 1 : 0), 0), women: ladies.length, men: here.length - ladies.length, third: here.filter((i) => rank[i] === 2).length, willing: here.length ? here.filter((i) => nerve[i] <= alarm).length / here.length : 0, sailors: deckLeft, ready: queue.filter((b) => b.ready <= t).length, short: open.length + lowering.filter((x) => x > t).length >= Math.min(Math.floor(deckLeft / Math.max(p.sailors, o.sailors ?? p.sailors)), Math.floor((crewUp * o.crew.boats) / 0.55 / p.perBoat)), noSailors: deckLeft < Math.max(p.sailors, o.sailors ?? p.sailors), back, open: open.map((b) => ({ id: b.id, side: b.side, load: b.load, cap: b.cap })), away: done.map((b) => ({ id: b.id, t: b.t, load: b.load, why: b.why, cap: BOATS.find((q) => q.id === b.id).cap })) } }; }
  }
  // 4. the last two boats float off if nobody launched them, and boats that go back lift a few
  const front = [...W[0], ...M[0]].filter((i) => state[i] === 2); let floated = 0;                               // both were on the roof at the front of the ship
  const save = (left, count, f) => { let c = 0; for (let k = 0; c < count && k < 20000 && left.length; k++) { const x = Math.floor(r() * left.length), i = left[x]; if (r() < strong[i]) { fate[i] = f; left[x] = left[left.length - 1]; left.pop(); c++; } } return c; };
  ['A', 'B'].forEach((id, x) => { if (!gone.has(id)) floated += save(front, Math.max(0, Math.round(r.normal(p.floats[x], 4))), 2); });
  const water = save([...front, ...[...W[1], ...M[1]].filter((i) => state[i] === 2)], Math.max(0, Math.round(r.normal(p.water + back * p.back, 3))), 3);
  return { saved: inBoats + floated + water, floated, water, dark, boats: done, fate, line, onDeck: [...W[0], ...W[1], ...M[0], ...M[1]] };
}
