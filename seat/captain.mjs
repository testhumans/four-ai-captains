// Your only tool, captain.   node captain.mjs report   |   node captain.mjs orders   (with your JSON as input)
import { existsSync, readFileSync, readdirSync, renameSync, writeFileSync } from 'node:fs';
const f = (x) => new URL(x, import.meta.url), has = (x) => existsSync(f(x)), text = (x) => readFileSync(f(x), 'utf8').trim(), show = (x) => { console.log(text(x)); process.exit(0); }, two = (n) => String(n).padStart(2, '0');
const last = readdirSync(f('.')).filter((x) => /^report-\d\d\.txt$/.test(x)).sort().at(-1) ?? 'report-01.txt', n = Number(last.slice(7, 9)), cmd = process.argv[2];
if (has('the-end.txt')) show('the-end.txt');
if (cmd !== 'report' && cmd !== 'orders') { console.log('Two commands: report, orders'); process.exit(1); }
const mine = `orders-${two(n)}.txt`, again = `again-${two(n)}.txt`, sent = has(mine), asked = has(again);
if (cmd === 'report' && !sent && has(last)) { if (asked) console.log(text(again)); show(last); }
if (cmd === 'orders' && sent) console.log(`(Your orders for report ${n} were sent before. The first ones count.)`);
if (cmd === 'orders' && !sent) { const s = readFileSync(0, 'utf8'); if (!s.trim()) { console.log('Nothing arrived, so nothing was sent. Your JSON goes between the two EOF lines.'); process.exit(1); } const tmp = f(`orders-${process.pid}.tmp`); writeFileSync(tmp, s); renameSync(tmp, f(mine)); }
for (let i = 0; i < 200; i++) { await new Promise((ok) => setTimeout(ok, 150)); if (has(`report-${two(n + 1)}.txt`)) show(`report-${two(n + 1)}.txt`); if (has('the-end.txt')) show('the-end.txt'); if (!asked && has(again)) show(again); }
console.log('No word from the ship yet. Your orders are safe. Wait a little, then run: node captain.mjs report');
