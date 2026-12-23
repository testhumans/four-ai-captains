// Fetches the public passenger list, removes every name, and checks that you have exactly the list this project used. Nothing is uploaded.
//   node tools/get_people.mjs                 downloads stablelearner 0.1-9 from CRAN (229 KB)
//   node tools/get_people.mjs FILE.tar.gz     uses a file you already have
import { createHash } from 'node:crypto'; import { execFileSync } from 'node:child_process'; import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'; import { fileURLToPath } from 'node:url';
const at = (f) => fileURLToPath(new URL(`../${f}`, import.meta.url)), sha = (f) => createHash('sha256').update(readFileSync(f)).digest('hex'), NAME = 'stablelearner_0.1-9.tar.gz', FILE = '11c7f77249d267194dbcdba0c32d2f12237f214171b402b86a9446010f7485d6', PEOPLE = 'bd6da2e01bd4949094b8a67852a2c38e8b94e25de98d152ce5bc6abe93d56e4a';
if (existsSync(at('data/people.json')) && sha(at('data/people.json')) === PEOPLE) { console.log('The list is already here: 2,208 people, no names.'); process.exit(0); }
mkdirSync(at('data/raw'), { recursive: true }); const own = process.argv[2]; let raw;
if (own) raw = readFileSync(own); else for (const u of [`https://cran.r-project.org/src/contrib/${NAME}`, `https://cran.r-project.org/src/contrib/Archive/stablelearner/${NAME}`]) { const r = await fetch(u); if (r.ok) { raw = Buffer.from(await r.arrayBuffer()); break; } }
if (!raw) { console.log('Could not download the package. Get it from https://cran.r-project.org/package=stablelearner and pass the file.'); process.exit(1); }
writeFileSync(at(`data/raw/${NAME}`), raw); if (sha(at(`data/raw/${NAME}`)) !== FILE) { console.log('This is not the file the project used. Stopped, nothing was unpacked.'); process.exit(1); }
execFileSync('tar', ['-xzf', at(`data/raw/${NAME}`), '-C', at('data/raw'), 'stablelearner/data/titanic.rda']); execFileSync('python3', [at('tools/make_people.py')], { stdio: 'inherit' });
if (sha(at('data/people.json')) !== PEOPLE) { console.log('The list came out differently than ours. Please open an issue with your Python version.'); process.exit(1); } console.log('Same list as ours. No names in it.');
