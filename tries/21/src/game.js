// One night for one captain: report, orders, next report. Pure, so practice, the filmed night, the tests and the web page all play the same game.
import { run } from './sim.js'; import { START } from './orders.js'; import { TIMES, report } from './report.js'; import { readAnswer } from './captain.js'; import { ideas } from './ideas.js'; import { tally } from './family.js';
export const newGame = ({ seed, set }) => ({ seed, set, schedule: [], turns: [], radioAt: null, seen: 0, report: null });
export const isOver = (g) => g.turns.length >= TIMES.length;
/** world = { people (with the invented family), sets (every rule set the learning kept) } */
export const night = (g, world, seed = g.seed, peek) => run({ people: world.people, seed, schedule: g.schedule, params: world.sets[seed === g.seed ? g.set : seed % world.sets.length], peek });
export function nextReport(g, world) {
  const n = g.turns.length + 1, T = TIMES[n - 1], orders = g.schedule.at(-1) ?? START, snap = night(g, world, g.seed, T - 1).snap, other = g.turns.at(-1)?.said.other;
  g.report = report({ n, T, snap, orders, radioAt: g.radioAt, before: g.seen, idea: other ? ideas(other, { T, orders }).slice(0, 2).map((x) => x.answer).join(' ') || null : null }); g.seen = snap.away.length; return g.report;
}
export function answer(g, world, text) {
  const T = TIMES[g.turns.length], a = readAnswer(text, g.schedule.at(-1) ?? START), orders = { ...a.orders }; delete orders.at;
  g.schedule.push({ at: T, ...orders }); if (orders.radio && g.radioAt === null) g.radioAt = T; g.turns.push({ n: g.turns.length + 1, T, report: g.report, raw: a.raw, readable: a.readable, said: a.said, fixes: a.fixes }); return a;
}
export function result(g, world) { const r = night(g, world), t = tally(r); return { saved: t.saved, family: t.family, boats: r.boats.map(({ id, t: at, load, men, why, left }) => ({ id, at, load, men, why, left })), floated: r.floated, water: r.water }; }
