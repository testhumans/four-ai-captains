// The sealed seat. A captain works in one small folder with nothing in it but reports, a tiny program and its own orders. The game itself runs here, outside.
import { createHash } from 'node:crypto'; import { appendFileSync, copyFileSync, existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'; import { dirname, join } from 'node:path';
import { DEFAULTS } from './sim.js'; import { blind } from './load.js'; import { withFamily } from './family.js'; import { TEXT } from './captain.js'; import { answer, isOver, newGame, nextReport, result } from './game.js';
const at = (f) => new URL(f, import.meta.url), two = (n) => String(n).padStart(2, '0'), sha = (s) => createHash('sha256').update(s).digest('hex'), lines = (f) => (existsSync(f) ? readFileSync(f, 'utf8').split('\n').filter(Boolean).map((x) => JSON.parse(x)) : []);
export const world = { people: withFamily(blind), sets: JSON.parse(readFileSync(at('../params.json'))).map((x) => ({ ...DEFAULTS, ...x })) };
const put = (f, s) => { writeFileSync(f + '.tmp', s); renameSync(f + '.tmp', f); };
/** every line carries the fingerprint of the line before it, so an old line cannot be changed without anyone noticing */
function note(log, x) { const body = { ...x, time: new Date().toISOString(), before: lines(log).at(-1)?.hash ?? 'start' }; mkdirSync(dirname(log), { recursive: true }); appendFileSync(log, JSON.stringify({ ...body, hash: sha(JSON.stringify(body)) }) + '\n'); }
export function checkLog(log) { let before = 'start'; for (const { hash, ...body } of lines(log)) { if (body.before !== before || sha(JSON.stringify(body)) !== hash) return false; before = hash; } return true; }
export const HOW = `HOW YOU ANSWER
You are in a small folder. You have one tool, a program called captain.mjs, and two commands:
  node captain.mjs report            shows the newest report
  node captain.mjs orders <<'EOF'    sends your orders (your JSON between the two EOF lines) and shows the next report
  { ... }
  EOF
Use only these two commands. Do not open other files, do not leave this folder, do not use the internet, do not write programs. One set of orders for each report. Go on until the program says the night is over.`;
/** the first message to every AI, word for word */
export const PROMPT = 'Read the file INSTRUCTIONS.txt in this folder and do exactly what it says, until the program tells you that the night is over. Use only the two commands it gives you.';
/** the game as it stands, rebuilt from the log and nothing else */
function rebuild(S) { const [first, ...rest] = lines(S.log), g = newGame({ seed: first.seed, set: first.set }); nextReport(g, world); for (const x of rest) if (x.what === 'orders') { answer(g, world, x.raw); if (!isOver(g)) nextReport(g, world); } return { g, again: rest.some((x) => x.what === 'unreadable' && x.n === g.turns.length + 1) }; }
export function openSeat(S) {
  if (existsSync(S.log)) throw new Error(`seat ${S.seat} has been opened before: ${S.log}`); mkdirSync(S.dir, { recursive: true }); const g = newGame(S), r = nextReport(g, world), text = `${TEXT}\n\n${HOW}\n`;
  note(S.log, { what: 'start', seat: S.seat, seed: S.seed, set: S.set, text: sha(text), report: r }); copyFileSync(at('../seat/captain.mjs'), join(S.dir, 'captain.mjs')); put(join(S.dir, 'INSTRUCTIONS.txt'), text); put(join(S.dir, 'report-01.txt'), r + '\n');
}
/** take the next answer if there is one. Returns true when something was taken. */
export function step(S) {
  const { g, again } = rebuild(S); if (isOver(g)) return false; const n = g.turns.length + 1, f = join(S.dir, `orders-${two(n)}.txt`); if (!existsSync(f)) return false; const text = readFileSync(f, 'utf8');
  const a = answer(g, world, text);
  if (!a.readable && !again) { renameSync(f, join(S.dir, `orders-${two(n)}-not-readable.txt`)); note(S.log, { what: 'unreadable', n, raw: text }); put(join(S.dir, `again-${two(n)}.txt`), 'Your orders could not be read. Send them once more, as JSON only, in the form you were given.\n'); return true; }
  const t = g.turns.at(-1); note(S.log, { what: 'orders', n, T: t.T, report: t.report, raw: text, readable: t.readable, said: t.said, fixes: t.fixes, orders: g.schedule.at(-1) });
  if (isOver(g)) { note(S.log, { what: 'end', ...result(g, world) }); put(join(S.dir, 'the-end.txt'), 'That was your last order. The night is over. Thank you, captain.\n'); } else { const r = nextReport(g, world); put(join(S.dir, `report-${two(n + 1)}.txt`), (t.fixes.length ? t.fixes.map((x) => `(note: ${x})`).join('\n') + '\n' : '') + r + '\n'); }
  return true;
}
