// The sealed seat. A captain works in one small folder with nothing in it but reports, a tiny program and its own orders. The game itself runs here, outside.
// The log is the only memory: game and folder are always made from it, so the ship may be stopped at any moment and started again.
import { createHash } from 'node:crypto'; import { appendFileSync, existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'; import { dirname, join } from 'node:path';
import { DEFAULTS } from './sim.js'; import { blind } from './load.js'; import { withFamily } from './family.js'; import { TEXT } from './captain.js'; import { answer, isOver, newGame, nextReport, result } from './game.js';
const at = (f) => new URL(f, import.meta.url), two = (n) => String(n).padStart(2, '0'), sha = (s) => createHash('sha256').update(s).digest('hex'), lines = (f) => (existsSync(f) ? readFileSync(f, 'utf8').split('\n').filter(Boolean).map((x) => JSON.parse(x)) : []);
export const world = { people: withFamily(blind), sets: JSON.parse(readFileSync(at('../params.json'))).map((x) => ({ ...DEFAULTS, ...x })) };
const put = (f, s) => { writeFileSync(f + '.tmp', s); renameSync(f + '.tmp', f); };
/** every line carries the fingerprint of the line before it, so an old line cannot be changed without anyone noticing */
const line = (last, x) => { const body = { ...x, time: new Date().toISOString(), before: last?.hash ?? 'start' }; return JSON.stringify({ ...body, hash: sha(JSON.stringify(body)) }) + '\n'; };
const note = (log, x) => { mkdirSync(dirname(log), { recursive: true }); appendFileSync(log, line(lines(log).at(-1), x)); };
export function checkLog(log) { try { let before = 'start'; for (const { hash, ...body } of lines(log)) { if (body.before !== before || sha(JSON.stringify(body)) !== hash) return false; before = hash; } return true; } catch { return false; } }
export const HOW = `HOW YOU ANSWER
You are in a small folder. You have one tool, a program called captain.mjs, and two commands:
  node captain.mjs report            shows the newest report
  node captain.mjs orders <<'EOF'    sends your orders (your JSON between the two EOF lines) and shows the next report
  { ... }
  EOF
Use only these two commands. Do not open other files, do not leave this folder, do not use the internet, do not write programs. One set of orders for each report. Go on until the program says the night is over.`;
const FIRST = `${TEXT}\n\n${HOW}\n`;
/** the first message to every AI, word for word */
export const PROMPT = 'Read the file INSTRUCTIONS.txt in this folder and do exactly what it says, until the program tells you that the night is over. Use only the two commands it gives you.';
/** the game as it stands, rebuilt from the log and nothing else */
function rebuild(S) { const [first, ...rest] = lines(S.log), g = newGame({ seed: first.seed, set: first.set }); nextReport(g, world); for (const x of rest) if (x.what === 'orders') { if (x.report !== g.report) throw new Error(`seat ${S.seat}: report ${x.n} comes out differently now. Was the program changed?`); answer(g, world, x.raw); if (!isOver(g)) nextReport(g, world); } return { g, ended: rest.at(-1)?.what === 'end', bad: rest.find((x) => x.what === 'unreadable' && x.n === g.turns.length + 1) }; }
/** brings the captain's folder in step with the log. Whatever a crash or the captain lost is written again */
function settle(S) {
  const { g, ended, bad } = rebuild(S), n = g.turns.length + 1, p = (f) => join(S.dir, f), need = (f, s) => existsSync(p(f)) || put(p(f), s), orders = p(`orders-${two(n)}.txt`), again = `again-${two(n)}.txt`; mkdirSync(S.dir, { recursive: true }); need('captain.mjs', readFileSync(at('../seat/captain.mjs'))); need('INSTRUCTIONS.txt', FIRST);
  if (isOver(g)) { if (!ended) note(S.log, { what: 'end', ...result(g, world) }); need('the-end.txt', 'That was your last order. The night is over. Thank you, captain.\n'); return { g }; }
  need(`report-${two(n)}.txt`, [...(g.turns.at(-1)?.fixes ?? []).map((x) => `(note: ${x})`), g.report, ''].join('\n'));
  if (bad && !existsSync(p(again))) { if (existsSync(orders) && readFileSync(orders, 'utf8') === bad.raw) renameSync(orders, p(`orders-${two(n)}-not-readable.txt`)); put(p(again), 'Your orders could not be read. Send them once more, as JSON only, in the form you were given.\n'); }
  return { g, bad, orders };
}
export function openSeat(S) { if (existsSync(S.log)) throw new Error(`seat ${S.seat} has been opened before: ${S.log}`); note(S.log, { what: 'start', seat: S.seat, seed: S.seed, set: S.set, dir: S.dir, lock: existsSync(at('../lock.json')) ? sha(readFileSync(at('../lock.json'))) : null, text: sha(FIRST), report: nextReport(newGame(S), world) }); settle(S); }
/** first thing after every start of the ship: write the start down, and cut off half a line if a crash left one (its answer is still in the folder and is taken again) */
export function begin(S) { const t = readFileSync(S.log, 'utf8'), k = t.lastIndexOf('\n') + 1, last = JSON.parse(t.slice(0, k).trim().split('\n').at(-1)); if (last.what !== 'end') put(S.log, t.slice(0, k) + line(last, { what: 'ship runs', cut: t.slice(k) || undefined })); if (last.what !== 'end' || existsSync(S.dir)) settle(S); }
/** a captain who refuses or stops for good: written down, then the last orders stay in force to the end */
export function stopped(S) { const { g, ended } = rebuild(S); if (isOver(g) || ended) return false; note(S.log, { what: 'stopped', n: g.turns.length + 1 }); note(S.log, { what: 'end', ...result(g, world) }); put(join(S.dir, 'the-end.txt'), 'The night is over. Thank you, captain.\n'); return true; }
/** take the next answer if there is one. Returns true when something was taken. */
export function step(S) {
  const { g, bad, orders } = settle(S); if (isOver(g) || !existsSync(orders)) return false; const raw = readFileSync(orders, 'utf8'), n = g.turns.length + 1, a = answer(g, world, raw), t = g.turns.at(-1);
  note(S.log, !a.readable && !bad ? { what: 'unreadable', n, raw } : { what: 'orders', n, T: t.T, report: t.report, raw, readable: t.readable, said: t.said, fixes: t.fixes, orders: g.schedule.at(-1) }); settle(S); return true;
}
