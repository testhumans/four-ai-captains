# Sources
Short facts and where they come from. Times are ship time. Where experts disagree, we say so and name our pick. Found something wrong? Open an issue.

## Main sources
| Key | What |
|---|---|
| **C** | Samuel Halpern, chronology of the voyage, version of 1 July 2024. Our clock for every order and event: https://www.titanicology.com/Titanica/Chronology01-07-2024.pdf |
| **H** | Samuel Halpern, launch times, list and trim: https://www.titanicology.com/Titanica/LifeboatLaunchTimesList%26TrimPart2.pdf |
| **N** | Fitch, Layton, Wormstedt, the lifeboat launching sequence, a new study, May 2026. Our launch times: https://wormstedt.com/titanic/TITANIC_THE%20LIFEBOAT%20LAUNCHING%20SEQUENCE_A%20NEW%20STUDY_v.%201.3.pdf |
| **O** | Wormstedt, Fitch, lifeboat occupancy, revised 2022. Our people per boat: https://wormstedt.com/Titanic/lifeboats/occupancy.pdf |
| **B** | British inquiry, report and testimony, 1912: boats https://www.titanicinquiry.org/BOTInq/BOTReport/BOTRepBoats.php, third class https://www.titanicinquiry.org/BOTInq/BOTReport/botRep3rdClass.php, all testimony https://www.titanicinquiry.org/BOTInq/BOTInq01Header.php |
| **U** | US Senate inquiry, report and testimony, 1912: https://www.titanicinquiry.org/USInq/USReport/AmInqRep07.php |
| **L** | Lawrence Beesley, *The Loss of the S.S. Titanic*, 1912, chapter III: https://www.gutenberg.org/ebooks/6675 |
| **P** | Passenger and crew list: Encyclopedia Titanica, snapshot of April 2016, through the R package stablelearner: https://cran.r-project.org/package=stablelearner |

## The night
| Fact | Value | From | How sure |
|---|---|---|---|
| Aboard, saved, lost | 2,208, 712, 1,496 (the British inquiry counted 711 of 2,201 in 1912) | https://www.titanicpages.com/numberaboardandlostandsaved, B | high for 712 |
| Struck the ice, lights out, gone | 11:40 PM, about 2:17, 2:20 AM | C | high for 2:20; the order of lights and break-up is argued |
| Captain told she will sink | 12:22 AM, 1 to 1.5 hours left | C | disputed, some say about midnight |
| Crew at the boats, passengers called, women and children loaded | about 12:00, 12:12 to 12:15, 12:25 | C | medium |
| First call for help, heard by the Carpathia, first boat picked up | 12:27, 12:37, about 4:15 AM (4:10 by the Carpathia's own clock) | C | medium |
| Bow angle and lean to the side, minute by minute | the tables in `src/facts.js` | H, C | reconstructions |
| Most engine-room men sent up | about 1:20 | C | medium |

## Boats
| Fact | Value | From |
|---|---|---|
| 20 boats, 1,178 seats | 14 of 65, 2 of 40, 4 folding ones of 47 | B |
| The first ten: minute and people | what the code learns from: `TEN` in `src/facts.js` | N, O |
| The last eight | what it has to guess: `LAST` in `src/hidden.js`. Only the test reads that file | N, O |
| A and B | never launched, floated off. About 13 and 28 people lived on them | O |
| Most people one boat was lowered with | about 68, in boat 15. A sister ship's boat had been tested with the weight of 68 | O, testimony of Edward Wilding, 1913: https://www.titanicinquiry.org/lol/depositions/wilding03.php |
| Two sailors to a boat, "I followed that rule throughout"; one at each rope to lower it. With no sailor left, a steward went | | Lightoller, U, day 1: https://www.titanicinquiry.org/USInq/AmInq01Lightoller05.php and the two pages after it |
| 15 to 20 minutes to uncover boat 4, 6 or 7 more to swing it out and lower it to the next deck, others being uncovered at the same time | | Lightoller, B, day 12, questions 13828 to 13855: https://www.titanicinquiry.org/BOTInq/BOTInq12Lightoller01.php |
| Left side: women and children only. Right side: "almost an equal proportion of men and women" | | U |
| The deck department was 66 people. That includes the captain and seven officers | | B, and the list (P) |
| The rumour that sent the men to the side where no men were let in | | L |

## Third class
| Fact | From |
|---|---|
| A steward was told at about 12:30 to bring women and children up. He led about 30, then about 25, and some would not come or went back down | John Hart, B, day 9: https://www.titanicinquiry.org/BOTInq/BOTInq09Hart01.php |
| Single men were up early, waited behind a gate, women were called first, then everybody | Olaus Abelseth, U, day 13 (he saw no locked gate): https://www.titanicinquiry.org/USInq/AmInq13Abelseth01.php |
| A gate was locked by a man he took for a sailor, and then broken open | Daniel Buckley, U, day 13: https://www.titanicinquiry.org/USInq/AmInq13Buckley01.php |
| No proof of a policy of locking people below; late warning and a long way are well supported | B |

## Cold water
The water was close to freezing. How long people lived in it is disputed; minutes, not hours. About 14 were lifted out alive, 3 to 8 for each boat that came near (O).

## What we do not know
Nobody measured how much an honest warning, more crew or a rocket would have changed. Those numbers are guesses, marked GUESS in [RULES.md](RULES.md), and `tools/stress.mjs` shows how much hangs on them.
