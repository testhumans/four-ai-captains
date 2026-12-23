# Four AIs, one sinking ship

The code behind a film by **Test Humans**: the Titanic sinks four times, on the same night, with the same people aboard. Each time a different AI gives the captain's orders. The number to look at is how many people live. On the real night it was 712.

**Status: all four AIs have played, once each, on 23 December 2026.** Results: [nights/RESULTS.md](nights/RESULTS.md). What happened, with our mistakes: [nights/NOTES.md](nights/NOTES.md). What was locked before: [LOCK.md](LOCK.md).

## What this is
A small program that plays the night of 14 April 1912 in steps of one minute, for 2,208 people. They hear the news, decide, climb, and step into a boat when the ship feels wrong enough. Boats need crew and time. The captain only gives orders.

It is a model, not a time machine. The rules are written down in [RULES.md](RULES.md), each marked as one of three things: **SOURCE** (somebody measured it or testified to it), **LEARNED** (the code kept every value that fits the first ten lifeboats; most of them stay wide open) or **GUESS** (ours). The sources are in [SOURCES.md](SOURCES.md).

## Does it match the real night?
The code may only learn from the first ten lifeboats: how many people, what minute. The numbers in this table were kept away from it. Three things are put in from the record and prove nothing: the order in which all 20 boats were made ready, the last launch at 2:05, and about 55 of our 685 people (those who lived on the two boats that floated off, and those pulled from the water).

| Checked against | Ours | Real | Mark set before the first try |
|---|---|---|---|
| People saved, middle of 1,000 nights | 685 | 712 | 641 to 783: passed |
| The last eight boats, within 15 people | 5 of 8 | | 5 of 8: just passed |
| Women and men of each class and of the crew, within 10 points | 8 of 8 | | 6 of 8: reached |
| The order of those groups: first-class women highest, second- and third-class men lowest | crew women highest | | **missed by 0.1 points**, so this mark is not passed |
| Children under 13 who lived | 65% | 53% | within 15 points: passed |

By our own marks that is three out of four.

It took **21 tries**. Each one is in [tries.jsonl](tries.jsonl) with its reason and its result, also the bad ones. The author saw the misses after every try and changed rules, so this is not a blind test.

**Why we stopped at a miss.** Try 20 had passed all four marks. Then we checked the sources once more and found that we had read one witness wrongly: a rule about third-class wives rested on words about first-class women. We took the rule out and decided, before looking, that try 21 would be the last one whatever it showed. It came closer to the real total and lost one mark by 0.1 points, because the 23 women of the crew come out just ahead of the first-class women. In two repeats with fresh random nights the order was right (`repeats/`). It is a coin toss, and we left it as it fell.

| Blind exam, eight numbers nobody had looked at, one look | Result |
|---|---|
| First, after try 18 | **failed**, 4 of 8 |
| Second, new numbers, after try 20 | **passed**, 7 of 8 |

No correction caused that pass. The older rules also get 7 of 8 in the second exam, and the final rules still get only 4 of 8 in the first. The second exam was simply easier for this model. And to be fair: somebody who knew only the real averages by class and sex would get 6 of 8 in the first exam and 7 of 8 in the second. The code never had those averages.

**Where it is weak:** boats 10 and 15 leave too empty, boats 1 and 2 too full. Too few third-class men live (8% against 15%), and too many third-class women (59% against 49%). Big families get away far too often. How strongly more crew speeds up the boats is a guess, and it matters.

## Run it yourself
You need [Node](https://nodejs.org) 26 and Python 3. Nothing else is installed.
```bash
node tools/get_people.mjs        # fetches the public passenger list (229 KB) and removes every name
node --test                      # all checks
node tools/fingerprint.mjs       # the real night, as one short code. It must be ab429561abc0a073501047e0
node play.mjs new me 42          # be the captain yourself: this prints the first report
node play.mjs orders me < my.json   # your orders from a file, then the next report
```
- `realnight.mjs` compares 1,000 nights with history. `tune.mjs` does the learning (it overwrites the locked `params.json`, so try it in a copy). `pick.mjs` picks the filmed night.
- `host.mjs` runs the ship for an AI that sits in its own small folder and is told to use nothing but its reports.
- `tools/stress.mjs` moves the main guesses up and down, 51 tests, and shows whether the captains keep their order.
- `tools/who.mjs` and `tools/patience.mjs` (added after the filmed night) show who was saved, and what a longer wait at the boats changes.

## The people
2,208 people were aboard and 1,496 of them died. Behind every row is a person, so the list is not in this repository and no name from it is used. The only names here come from public testimony and from the researchers we cite. The program fetches the list from the R package [stablelearner](https://cran.r-project.org/package=stablelearner), which took it from **Encyclopedia Titanica** in 2016. That research is theirs, not ours.

Three passengers are **invented**: a father, a mother and a girl of nine in third class (`src/family.js`). The film follows them so that no real person has to be used for that. They are never counted.

## Who made this
Test Humans, with Claude, an AI made by Anthropic. **Claude Opus 5.6 wrote most of the code, the rules and these texts, and the same model plays one of the four captains**, in a new chat that knows nothing of this. That is why everything is public and locked before any of the four plays, and why every answer will be published word for word.

Other copies of Claude were told to attack the code. They found real mistakes, which are fixed. **No outside person has checked it yet.** If you do, open an issue, whatever you find. Mistakes in the history are the most welcome ones.

None of the companies whose AIs play here has paid for, asked for or approved this.
