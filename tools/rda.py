"""Tiny reader for R .rda files (XDR, versions 2 and 3). Standard library only. Reads data, runs nothing."""
import gzip, bz2, lzma, struct, sys
NA_INT = -2147483648
class Attr(dict): pass
class R:
    def __init__(s, raw):
        for m, f in ((b"\x1f\x8b", gzip.decompress), (b"BZh", bz2.decompress), (b"\xfd7zXZ", lzma.decompress)):
            if raw.startswith(m): raw = f(raw)
        if raw[:5] not in (b"RDX2\n", b"RDX3\n") or raw[5:7] != b"X\n": raise ValueError("not an XDR .rda file")
        s.b, s.p, s.refs = raw, 7, []
        v, _, _ = s.i(), s.i(), s.i()
        if v == 3: s.take(s.i())
    def take(s, n): x = s.b[s.p:s.p+n]; s.p += n; return x
    def i(s): return struct.unpack(">i", s.take(4))[0]
    def attrs(s, x, on):
        a = s.item() if on else None
        return (x, a) if a else (x, {})
    def item(s):
        f = s.i(); t = f & 255; has_attr, has_tag = f & 0x200, f & 0x400
        if t in (254, 253, 242, 241, 251): return None
        if t == 255: return s.refs[((f >> 8) or s.i()) - 1]
        if t == 1: x = s.item(); s.refs.append(x); return x
        if t == 2:
            out = {}
            while True:
                if has_attr: s.item()
                k = s.item() if has_tag else len(out)
                out[k] = s.item(); f = s.i(); t = f & 255
                if t == 254: return out
                if t != 2: raise ValueError(f"odd list end {t}")
                has_attr, has_tag = f & 0x200, f & 0x400
        if t == 9: n = s.i(); return None if n < 0 else s.take(n).decode("utf8", "replace")
        if t == 238: info, state, at = s.item(), s.item(), s.item(); return ({"altrep": True, "state": state}, {})
        n = s.i()
        if t in (10, 13): x = list(struct.unpack(f">{n}i", s.take(4*n))); x = [None if v == NA_INT else v for v in x]
        elif t == 14: x = [None if v != v else v for v in struct.unpack(f">{n}d", s.take(8*n))]
        elif t in (16, 19, 20): x = [s.item() for _ in range(n)]
        else: raise ValueError(f"type {t} not supported")
        return s.attrs(x, has_attr)
def read_frame(path, name):
    d = R(open(path, "rb").read()).item()[name]
    cols, at = d; names = at["names"][0]; out = {}
    for k, c in zip(names, cols):
        v, a = c
        if "levels" in a: lv = a["levels"][0]; v = [None if q is None else lv[q-1] for q in v]
        out[k] = v
    return out
if __name__ == "__main__":
    from collections import Counter
    f = read_frame(sys.argv[1], "titanic"); print({k: len(v) for k, v in f.items()})
    for k in ("gender", "class", "survived", "embarked", "sibsp", "parch"): print(k, dict(Counter(f[k])))
    print("age missing", sum(a is None for a in f["age"]), "range", min(a for a in f["age"] if a is not None), max(a for a in f["age"] if a is not None))
    print("ticket missing", Counter(c for c, t in zip(f["class"], f["ticketno"]) if t is None))
    g = Counter((c, s, v) for c, s, v in zip(f["class"], f["gender"], f["survived"]))
    for c in sorted({x[0] for x in g}): print(f"{c:22}", *(f"{s} {g[(c,s,'yes')]}/{g[(c,s,'yes')]+g[(c,s,'no')]}" for s in ("male", "female")))
    kids = [(v, a) for v, a in zip(f["survived"], f["age"]) if a is not None and a < 13]; print("under 13", len(kids), "saved", sum(v == "yes" for v, _ in kids))
    dup = [n for n, c in Counter(f["name"]).items() if c > 1]; print("repeated names", len(dup))
