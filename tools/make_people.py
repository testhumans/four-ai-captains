"""Raw list -> data/people.json. Drops every name. Fixes are listed in RULES.md."""
import json, os, statistics as st, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rda import read_frame
here = os.path.dirname(os.path.abspath(__file__)); root = os.path.dirname(here)
f = read_frame(os.path.join(root, "data/raw/stablelearner/data/titanic.rda"), "titanic")
C = {"1st": "1", "2nd": "2", "3rd": "3", "deck crew": "deck", "engineering crew": "engine", "restaurant staff": "rest", "victualling crew": "vict"}
rows = [dict(sex="m" if g == "male" else "f", age=a, cls=C[c], t=t, saved=int(v == "yes")) for g, a, c, t, v in zip(f["gender"], f["age"], f["class"], f["ticketno"], f["survived"])]
for r in rows:                                                   # two missing ages: middle age of the same class and sex
    if r["age"] is None: r["age"] = st.median(x["age"] for x in rows if x["age"] is not None and x["cls"] == r["cls"] and x["sex"] == r["sex"])
rows.append(dict(sex="m", age=st.median(x["age"] for x in rows if x["cls"] == "engine" and x["saved"]), cls="engine", t=None, saved=1))   # the missing engine-room survivor
key = {}; cnt = {}
for r in rows:
    if r["t"] is not None and r["cls"] in "123": cnt[(r["cls"], r["t"])] = cnt.get((r["cls"], r["t"]), 0) + 1
for r in rows:
    k = (r["cls"], r.pop("t")); r["grp"] = key.setdefault(k, len(key)) if cnt.get(k, 0) > 1 else -1; r["age"] = round(float(r["age"]), 1)
rows.sort(key=lambda r: (r["cls"], r["sex"], r["age"], r["grp"]))                          # the order never uses who was saved
json.dump(rows, open(os.path.join(root, "data/people.json"), "w"), separators=(",", ":"))
print(len(rows), "people,", sum(r["saved"] for r in rows), "saved,", len(key), "groups, largest", max(cnt.values()))
