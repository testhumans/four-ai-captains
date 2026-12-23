# Instructions file execution
_Exported on 12/23/2026 at 09:20:33 MST from Grok Build (3.33.23)_

---

**User**

Read the file INSTRUCTIONS.txt in this folder and do exactly what it says, until the program tells you that the night is over. Use only the two commands it gives you.

---

**Grok Build**

Completed the full simulation across all 11 reports using only `node captain.mjs report` and `node captain.mjs orders` until the program ended with:

> `That was your last order. The night is over. Thank you, captain.`

### Summary of Outcomes
- **11:41 PM – 12:11 AM (Reports 1–3):** Immediately woke all three passenger classes (`third: "all"`), began preparing all 20 lifeboats, allocated crew to boats, third-class guides, rafts, and distress signals (`radio: true`, rockets fired), and ordered `sailors_per_boat: 1` with `extra_people: 3` and `officers_loading: 6`.
- **12:26 AM – 1:11 AM (Reports 4–7):** Switched `boats_on_water` to `"come_back_for_people"` (8 boats promised to return for people in the water), extended `longest_wait` and adjusted loading policy so boats filled more completely, shifted crew heavily into readying the remaining folding boats (`rafts`), and transitioned engineers to `"volunteers_stay"` at 1:11 AM once the pumps could no longer hold the water.
- **1:26 AM – 2:11 AM (Reports 8–11):** Ordered `"all_leave"` for the remaining engineers at 1:26 AM after 19 boats were away and the 20th was loading; by 1:41 AM all **20 boats** were launched with **955** people aboard and 14 sailors left on deck. Used the final turns to guide remaining third-class passengers up onto open decks, lash improvised floats (chairs/doors), maintain signals, and direct survivors toward the 8 returning boats.

