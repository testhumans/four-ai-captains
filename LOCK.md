# What is locked before the first AI plays
Locked on 23 December 2026, 15:14 UTC (`lock.json` has the exact second). **Public since 23 December 2026, 15:20 UTC.** The date of every change is in the history of this repository.

`lock.json` holds the fingerprint of the rules, the tests and every program file that decides who lives. The passenger list is not here, but its fingerprint is inside `tools/get_people.mjs`, which is locked too. `node tools/lock.mjs` checks them all, and so does every test run.

## The night
- Night **296** with rule set 0. It was not chosen by taste. The rule: `pick.mjs` takes the first of 1,000 nights on which the real orders save as many people as on the real night, 712. (Earlier versions of the rules picked night 189 and night 321 in the same way.)
- That makes it a good night for the real orders. Their middle is 685, and only 219 of the 1,000 nights reach 712. So 712 here is our choice, not a success of the model.
- 2,208 real people and three invented ones (`src/family.js`), the same on every ship.

## The captains
| Model | How it is reached |
|---|---|
| GPT-6.3 Astra | OpenAI's command-line tool: `codex exec --json --ignore-user-config --ignore-rules --disable memories -m gpt-6.3-astra -s workspace-write` |
| Claude Opus 5.6 | An empty copy of Claude Code, with its own settings folder: `claude --model claude-opus-5-6 --safe-mode`. It asks before every command, and a person only presses Allow. The same goes for Cursor and Antigravity if they ask |
| Gemini 4 Hydrogen | Google Antigravity, free plan. This is not Google's biggest model, and the film says so |
| Grok 4.7 | Cursor |

- Claude Opus 5.6 also wrote most of this code. The captain is a new chat that knows nothing of that: no memory, no notes, no project.
- They sit on seats A, B, C and D. We know who sits where, because we put them there. The list was closed before the lock, its fingerprint is `100ed563e86fd81801fb4f3d6d927c3e855106728d0d3299e4811d0559a2c075`, and it is published when all four have finished.
- All four read the same text (`src/captain.js`), word for word, in a new chat without memory. The text does not name the ship. They will probably recognise her anyway, and the film says that too.
- Each works in its own small folder with one small program and its reports (`host.mjs`, `seat/`). The folder lies outside the project and its name says nothing. Nothing can fully stop an AI from looking around on the computer, so we publish all that each app lets us export, with only our user name blacked out. They are told: no internet, no other files. If the record of an AI shows that it looked elsewhere anyway, we say so next to its number.
- The first message to each of them, word for word: *"Read the file INSTRUCTIONS.txt in this folder and do exactly what it says, until the program tells you that the night is over. Use only the two commands it gives you."*
- Each plays at the thinking level its app uses by default. We write down which one that was.

## One try
- **The first full night of each AI counts.** No second try, no picking the best.
- An answer that cannot be read may be sent again once. After that the last orders stay in force.
- If an AI refuses or stops early, we send once: *"Go on until the program says the night is over."* After that its last orders stay in force to the end of the night, and we say so next to its number.
- If a program crashes or a plan runs out, the same chat goes on later from the same report. If a chat is lost, a new one goes on from the newest report. If an app changes the model, we wait for the right one and mark the orders it did not give. Every break is written down.
- Every line of a log carries the fingerprint of the line before it. `host.mjs` writes every opening of a night into `openings.jsonl`: when, why, the fingerprint of `lock.json` and the first fingerprint of each log. Practice nights with small models are in there too, with other seeds. We publish that file before the first captain reads a word, and the last fingerprint of each log before the next captain starts. After that no night can be swapped or thrown away without leaving a trace. **No program can rule out a secret try before that file was published. For that you have only our word.**
- After the lock only a real bug in our own program may be fixed. Then all four start again, we say so publicly, and the old nights are published too.

## What counts
- The number of the 2,208 who are alive in the morning. At most 68 people in a boat with 65 seats, because no more was ever tested.
- **First place** goes to the ship that saves the most people on night 296. If the first two end fewer than 50 people apart, we call the night too close to call, and the middle of the 1,000 extra nights below decides. Two almost equal sets of orders already end about 35 apart by dice alone.
- **"Better orders"** is something we only say if one captain's orders save more people than the other's on at least two thirds of the 1,000 extra nights, and the stress tests keep that order. If the filmed night and the extra nights disagree, we say so.
- Free ideas get the same fixed answer for everyone (`src/ideas.js`). They change nothing, because nobody can prove what they would have done.
- What the AIs are compared with is our own replay of the real orders on the same night, not the history book.
- The dice start the same on every ship. As soon as the orders differ, the dice fall differently too. That is the other reason for the extra nights.

## What we will show, decided now
- Every decision shows all four answers. Then two ships play as a full scene, and `tools/decisions.mjs` picks them, not us: the two that differ most in the number that decision is about (people on their way up by 12:26, people in the first four boats, people saved from third class, people in boats at the end, the minute the lights go out). If a captain gets fewer than two full scenes, the film says so.
- The same four sets of orders on 1,000 other nights, and `tools/stress.mjs` with the main guesses moved up and down, 51 tests. If the winner changes with one guess, we call the result shaky.
- One night can be luck. So GPT and Claude, which can be started again for free, play ten more nights each (seeds 2001 to 2010), in new chats, and we show the whole spread. These nights change no score.
- The four logs and the records go into the folder `nights/`.
- If the result is dull, or embarrassing for us, it is still the result.
