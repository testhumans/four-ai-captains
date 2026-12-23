# Practice nights
Before the lock, two small Claude models (Haiku 5.5 and Sonnet 5.6) played nine nights to find mistakes in the order form. Both are Claude models, so the form may suit Claude a little; that is one more reason to publish it. They are not part of the contest. The logs are in `practice/`. The four captains of the film did not practise. More nights with small models only tested the closed seats (`host.mjs`); nothing was learned from their results.

| Captain | Saved, middle of 200 nights | 9 in 10 nights |
|---|---|---|
| The real orders, our replay | 685 | 639 to 738 |
| Round 1, first form: Haiku A, Sonnet A, Haiku B | 584, 978, 1,084 | 458 to 1,138 |
| Round 2, repaired form: Sonnet A, Sonnet B, Haiku A, Haiku B | 969, 972, 1,002, 1,087 | 812 to 1,158 |
| Round 3, another night: Sonnet, Haiku | 841, 1,022 | 776 to 1,110 |

These are their old orders on the final rules. You can get the same numbers: `node tools/compare.mjs r2-haiku-a r2-haiku-b r2-sonnet-a r2-sonnet-b` (round 1 is in `round1/`), and `node tools/show.mjs r2-haiku-a` prints one night with the captain's own words. The reports in the saved logs are the ones these captains really read, with the wording of that day.

**What practice and two reviews changed**
- The first text said "a sinking passenger ship". That gave the captains the verdict 40 minutes too early. A test now guards against it.
- Reports now say why a boat left half empty and why ready boats are waiting.
- The form says that the crew shares must add up to 100. One captain had given 310%.
- Free ideas get an answer. Several captains asked for more officers at the boats. That is now on the form for everybody. In round 3 the program still guessed it from free words, which was unfair and was removed.
- The saved logs still hold some wrong sentences that are repaired now, such as "No boat has been uncovered" after 881 people had left, or an answer about the engines to an order for the sailors.

**What practice showed**
- Orders matter, and captains differ. In 51 tests with the main guesses moved up and down, the winner of rounds 1 and 2 never changed. The places behind the winner did, in 30 of the 51 tests of round 2, where the captains were close.
- The same small model reached 584 once and 1,084 another time. One night proves little about a model. That is why ten extra nights are part of the plan in [LOCK.md](LOCK.md).
- Fast is not the same as good. The officer-at-every-boat captain launched quickly, with more than a third of the seats empty, and saved fewer people than a slower one.
