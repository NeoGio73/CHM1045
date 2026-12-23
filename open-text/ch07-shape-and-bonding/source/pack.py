"""Collect every computed surface the page uses, thin the meshes, and write data/surfaces.json.

Sources: this folder's compute.py (data/polar.json, data/mo.json) and John Picione's Organic Chemistry Live Figures
(ch01/bonding, ch02/polarity, ch15/aromatic-pi), CC BY-NC-SA 4.0. Set ORGO to a clone of that repository.
Run:  ORGO=../../orgo-live-figures python3 pack.py
"""
import base64, json, os
from pathlib import Path
import numpy as np
import pyacvd, pyvista as pv
from scipy.spatial import cKDTree

HERE = Path(__file__).resolve().parent; ORGO = Path(os.environ.get("ORGO", HERE / "orgo-live-figures"))
b64 = lambda a: base64.b64encode(a.tobytes()).decode()
raw = lambda s, t: np.frombuffer(base64.b64decode(s), dtype=t)

def thin(s, n):
    """s: packed surface; n: vertices to aim for. Returns a smaller packed surface (values from the nearest old vertex)."""
    R = s.get("r", 8); v = raw(s["p"], "<i2").astype(float).reshape(-1, 3) * R / 32767.0; f = raw(s["i"], "<u4" if s.get("w") == 4 else "<u2").reshape(-1, 3).astype(np.int32)
    e = raw(s["esp"], "<i2")
    if len(v) > n:
        parts = []
        # keep the two phases of an orbital apart so neither borrows the other's color
        for sel in ([e > 0, e <= 0] if set(np.abs(e)) == {20000} else [np.ones(len(v), bool)]):
            if not sel.any(): continue
            idx = -np.ones(len(v), int); idx[sel] = np.arange(sel.sum()); ff = idx[f[sel[f].all(1)]].astype(np.int32)
            pd = pv.PolyData(v[sel].astype(float), np.c_[np.full(len(ff), 3), ff].ravel()); vo, fo = [], []
            for body in pd.split_bodies():            # spread points evenly over each closed lobe
                body = body.extract_surface(algorithm="dataset_surface").clean(lines_to_points=False, polys_to_lines=False, strips_to_polys=False).triangulate(pass_lines=False); q0 = body.regular_faces if body.is_all_triangles else body.faces.reshape(-1, 4)[:, 1:]; q0 = q0[(q0[:, 0] != q0[:, 1]) & (q0[:, 1] != q0[:, 2]) & (q0[:, 0] != q0[:, 2])]; body = pv.PolyData(body.points, np.c_[np.full(len(q0), 3), q0].ravel()); k = max(60, int(round(n * body.n_points / len(v)))); c = pyacvd.Clustering(body)
                if k * 6 > body.n_points: c.subdivide(2)
                c.cluster(k); r = c.create_mesh(); off0 = sum(len(q) for q in vo); vo.append(np.asarray(r.points)); fo.append(r.faces.reshape(-1, 4)[:, 1:] + off0)
            vo, fo = np.concatenate(vo), np.concatenate(fo)
            parts.append((vo, fo, e[sel][cKDTree(v[sel]).query(vo)[1]]))
        off = np.cumsum([0] + [len(p[0]) for p in parts]); v = np.concatenate([p[0] for p in parts])
        f = np.concatenate([p[1] + off[i] for i, p in enumerate(parts)]); e = np.concatenate([p[2] for p in parts])
    return {"p": b64(np.round(v / 8.0 * 32767).astype("<i2")), "i": b64(f.astype("<u2")), "e": b64(e.astype("<i2"))}

def orgo(path):
    s = (ORGO / path).read_text(); return json.loads(s[s.index("]=") + 2:].rstrip().rstrip(";"))
atoms = lambda d: [[a["el"]] + [round(x, 3) for x in a["xyz"]] for a in d["atoms"]]

out = {"mol": {}, "orb": {}}
het, hb, lew = orgo("ch01/bonding/data/hetero.js"), orgo("ch02/polarity/data/hbond.js"), orgo("ch02/polarity/data/lewis.js")
pol = json.loads((HERE / "data/polar.json").read_text())
for k, d, n in [("H2O", het["H2O"], 750), ("NH3", het["NH3"], 850), ("BF3", lew["BF3"], 1000), ("water_dimer", hb["water_dimer"], 1200), ("ammonia_dimer", hb["ammonia_dimer"], 1300), ("methane_dimer", hb["methane_dimer"], 1500)] + [(k, v, 1300 if k != "CO2" else 800) for k, v in pol.items()]:
    out["mol"][k] = {"atoms": atoms(d), "s": thin(d["surface"], n)}
hyb, mo = orgo("ch01/bonding/data/hybrids.js"), orgo("ch01/bonding/data/mo.js")
for k, d, n in [("CH4_CH", hyb["ibo_CH4_CH"], 500), ("C2H6_s", hyb["ibo_C2H6_CC"], 500), ("C2H4_s", hyb["ibo_C2H4_sigma"], 450), ("C2H4_p", hyb["ibo_C2H4_pi"], 700), ("C2H2_s", hyb["ibo_C2H2_sigma"], 450), ("C2H2_p", hyb["ibo_C2H2_pi1"], 700), ("H2_s", mo["mo_H2_sigma"], 450), ("H2_sx", mo["mo_H2_sigmastar"], 750)]:
    out["orb"][k] = {"atoms": atoms(d), "s": thin(d["surface"], n)}
M = json.loads((HERE / "data/mo.json").read_text())
names = {"O2": ["s2s", "s2sx", "s2p", "p2p", None, "p2px", None, "s2px"], "N2": ["s2s", "s2sx", "p2p", None, "s2p", "p2px", None, None]}
for mol, d in M.items():
    for nm, m in zip(names[mol], d["mos"]):
        if nm: out["orb"][f"{mol}_{nm}"] = {"atoms": atoms(d), "s": thin(m["surface"], 650), "eV": m["energy_eV"]}
s = (ORGO / "ch15/aromatic-pi/pi_data.js").read_text(); bz = json.loads(s[s.index("{"):s.rindex("}") + 1])["mols"][0]
for j, p in enumerate(bz["pi"][:3], 1):
    a, b = p["surf"]["pos"], p["surf"]["neg"]; print("benzene", j, {k: (v if not isinstance(v, str) else len(v)) for k, v in a.items()}, p["eV"], p["nodes"])
    dt = "<u4" if a.get("w") == 4 else "<u2"; va, vb = raw(a["p"], "<i2"), raw(b["p"], "<i2"); fa, fb = raw(a["i"], dt).astype("<u4"), raw(b["i"], "<u4" if b.get("w") == 4 else "<u2").astype("<u4")
    R = a.get("r", 8); assert R == b.get("r", 8)
    merged = {"r": R, "w": 4, "p": b64(np.concatenate([va, vb])), "i": b64(np.concatenate([fa, fb + len(va) // 3]).astype("<u4")), "esp": b64(np.concatenate([np.full(len(va) // 3, 20000), np.full(len(vb) // 3, -20000)]).astype("<i2"))}
    out["orb"][f"bz{j}"] = {"atoms": atoms(bz), "s": thin(merged, 900), "eV": p["eV"]}
t = json.dumps(out, separators=(",", ":")); (HERE / "data/surfaces.json").write_text(t)
for g in out:
    for k, d in out[g].items(): print(g, k, len(d["atoms"]), "atoms", len(raw(d["s"]["p"], "<i2")) // 3, "vertices")
print(len(t) // 1024, "KB")
