"""Calculations behind the Chapter 7 figures (PySCF). Writes data/h2curve.json, data/polar.json and data/mo.json.

  h2curve  H2 potential energy curve: coupled cluster with singles and doubles (exact for two electrons in the basis),
           aug-cc-pVQZ, relative to two separate H atoms in the same basis.
  polar    charge maps: B3LYP/6-31G* geometries, B3LYP/6-31+G* electrostatic potential on the
           0.002 e/bohr^3 density surface.
  mo       valence molecular orbitals of O2 (triplet) and N2 at their measured bond lengths: B3LYP/6-311G*.

Run:  python3 compute.py [h2curve] [polar] [mo]
"""
import base64, json, sys
from pathlib import Path
import numpy as np
from pyscf import gto, scf, dft, cc
from skimage import measure

BOHR, HART = 0.529177210903, 2625.4996
OUT = Path(__file__).resolve().parent / "data"
b64 = lambda a: base64.b64encode(a.tobytes()).decode()

def pack(v, f, s):
    assert len(v) < 65536
    return {"p": b64(np.round(v / 8.0 * 32767).astype("<i2")), "i": b64(f.astype("<u2")), "w": 2,
            "esp": b64(np.clip(np.round(s * 40000), -32767, 32767).astype("<i2")), "n": int(len(v)), "t": int(len(f))}

def grid(xyz, pad, step):
    lo, hi = xyz.min(0) - pad, xyz.max(0) + pad
    n = [int(np.ceil((hi[i] - lo[i]) / step)) + 1 for i in range(3)]
    ax = [lo[i] + step * np.arange(n[i]) for i in range(3)]
    return lo, n, np.stack(np.meshgrid(*ax, indexing="ij"), -1).reshape(-1, 3) / BOHR

def h2curve():
    basis, pts = "aug-cc-pvqz", []
    eH = scf.UHF(gto.M(atom="H", basis=basis, spin=1, verbose=0)).kernel()
    rs = sorted(set([round(x, 3) for x in list(np.arange(0.40, 1.2, 0.04)) + list(np.arange(1.2, 2.4, 0.1)) + list(np.arange(2.4, 4.01, 0.2))] + [0.735, 0.7414, 0.75]))
    for r in rs:
        m = gto.M(atom=f"H 0 0 0; H 0 0 {r}", basis=basis, verbose=0); mf = scf.RHF(m).run()
        c = cc.CCSD(mf); c.conv_tol = 1e-8; c.max_cycle = 200; c.kernel(); assert c.converged, r; e = c.e_tot
        pts.append([r, round((e - 2 * eH) * HART, 2)]); print(r, pts[-1][1], flush=True)
    json.dump({"basis": basis, "points": pts}, open(OUT / "h2curve.json", "w"))

START = {
    "CO2": ("carbon dioxide", "C 0 0 0; O 1.16 0 0; O -1.16 0 0"),
    "CCl4": ("carbon tetrachloride", "C 0 0 0; Cl 1.02 1.02 1.02; Cl -1.02 -1.02 1.02; Cl -1.02 1.02 -1.02; Cl 1.02 -1.02 -1.02"),
    "CHCl3": ("chloroform", "C 0 0 0; H 0 0 1.09; Cl 1.67 0 -0.55; Cl -0.835 1.446 -0.55; Cl -0.835 -1.446 -0.55"),
    "CH2Cl2": ("dichloromethane", "C 0 0 0; Cl 1.48 0 -0.99; Cl -1.48 0 -0.99; H 0 0.9 0.62; H 0 -0.9 0.62"),
    "cisDCE": ("cis-1,2-dichloroethylene", "C 0.665 0 0; C -0.665 0 0; Cl 1.66 1.42 0; Cl -1.66 1.42 0; H 1.2 -0.94 0; H -1.2 -0.94 0"),
    "transDCE": ("trans-1,2-dichloroethylene", "C 0.665 0 0; C -0.665 0 0; Cl 1.62 1.45 0; Cl -1.62 -1.45 0; H 1.24 -0.92 0; H -1.24 0.92 0"),
}
def rks(m):
    mf = dft.RKS(m).density_fit(); mf.xc = "b3lyp"; mf.grids.level = 3; mf.conv_tol = 1e-9; return mf

def polar():
    from pyscf.geomopt.geometric_solver import optimize
    res = {}
    for key, (name, atoms) in START.items():
        eq = optimize(rks(gto.M(atom=atoms, basis="6-31g*", verbose=0)), maxsteps=60)
        sym = [eq.atom_symbol(i) for i in range(eq.natm)]; xyz = eq.atom_coords(unit="Ang"); xyz = xyz - xyz.mean(0)
        m = gto.M(atom=list(zip(sym, xyz)), basis="6-31+g*", verbose=0); mf = rks(m); mf.kernel(); dm = mf.make_rdm1()
        lo, n, G = grid(xyz, 2.9, 0.24)
        rho = np.concatenate([np.einsum("gi,ij,gj->g", a, dm, a) for a in (m.eval_gto("GTOval", G[k:k + 30000]) for k in range(0, len(G), 30000))])
        v, f, *_ = measure.marching_cubes(rho.reshape(n), level=0.002, spacing=(0.24,) * 3); v = v + lo
        P, Z, R = v / BOHR, m.atom_charges().astype(float), m.atom_coords()
        esp = sum(Z[i] / np.linalg.norm(P - R[i], axis=1) for i in range(len(Z)))
        for k in range(0, len(P), 300): esp[k:k + 300] -= np.einsum("gij,ij->g", m.intor("int1e_grids", grids=P[k:k + 300]), dm)
        d = mf.dip_moment(unit="Debye", verbose=0)
        res[key] = {"name": name, "atoms": [{"el": s, "xyz": [round(float(x), 4) for x in c]} for s, c in zip(sym, xyz)],
                    "dipole_D": [round(float(x), 3) for x in d], "esp": [float(esp.min()), float(esp.max())], "surface": pack(v, f, esp)}
        print(key, "dipole", np.round(np.linalg.norm(d), 2), "D  verts", len(v), "esp kJ/mol", round(esp.min() * HART), round(esp.max() * HART), flush=True)
    json.dump(res, open(OUT / "polar.json", "w"))

def mo():
    res = {}
    for key, el, r, spin, first in [("O2", "O", 1.2075, 2, 2), ("N2", "N", 1.0977, 0, 2)]:
        m = gto.M(atom=[(el, (-r / 2, 0, 0)), (el, (r / 2, 0, 0))], basis="6-311g*", spin=spin, verbose=0)
        mf = (dft.ROKS if spin else dft.RKS)(m); mf.xc = "b3lyp"; mf.grids.level = 4; mf.kernel()
        xyz = m.atom_coords(unit="Ang"); step = 0.16; lo, n, G = grid(xyz, 2.6, step)
        ao = m.eval_gto("GTOval", G); S = m.intor("int1e_ovlp"); lab = m.ao_labels(fmt=False); out = []
        C = mf.mo_coeff.copy(); E = mf.mo_energy if np.ndim(mf.mo_energy) == 1 else mf.mo_energy[0]
        iy = [i for i, l in enumerate(lab) if "p" in l[2] and l[3] == "y"]; iz = [i for i, l in enumerate(lab) if "p" in l[2] and l[3] == "z"]
        for k in range(first, first + 7):          # rotate each degenerate pi pair to pure y and pure z
            if abs(E[k] - E[k + 1]) < 1e-4:
                a, b = C[:, k].copy(), C[:, k + 1].copy(); t = np.arctan2(a[iz[-1]] if abs(a[iz[-1]]) + abs(b[iz[-1]]) > 1e-6 else a[iz[0]], -(b[iz[-1]] if abs(a[iz[-1]]) + abs(b[iz[-1]]) > 1e-6 else b[iz[0]]))
                C[:, k], C[:, k + 1] = np.cos(t) * a + np.sin(t) * b, -np.sin(t) * a + np.cos(t) * b
        # character of each valence orbital: angular part and the sign relation between the two atoms
        for k in range(first, first + 8):
            c = C[:, k]; w = {}
            for (a, _e, sh, ml), x in zip(lab, c * (S @ c)):
                t = "s" if sh.endswith("s") else "p" + ml if "p" in sh else "d"; w[t] = w.get(t, 0) + float(x)
            val = (ao @ c).reshape(n); tri = []
            for sgn in (1, -1):
                v, f, *_ = measure.marching_cubes(sgn * val, level=0.07, spacing=(step,) * 3); tri.append((v + lo, f, sgn))
            V = np.concatenate([t[0] for t in tri]); F = np.concatenate([tri[0][1], tri[1][1] + len(tri[0][0])])
            s = np.concatenate([np.full(len(t[0]), 0.5 * t[2]) for t in tri])
            out.append({"k": k, "energy_eV": round(float(E[k]) * 27.2114, 2), "occ": int(mf.mo_occ[k]), "w": {a: round(b, 2) for a, b in w.items() if abs(b) > 0.01}, "surface": pack(V, F, s)})
            print(key, k, out[-1]["energy_eV"], out[-1]["occ"], out[-1]["w"], len(V), flush=True)
        res[key] = {"r_pm": round(r * 100, 1), "atoms": [{"el": el, "xyz": [-r / 2, 0, 0]}, {"el": el, "xyz": [r / 2, 0, 0]}], "mos": out}
    json.dump(res, open(OUT / "mo.json", "w"))

for what in (sys.argv[1:] or ["h2curve", "polar", "mo"]): globals()[what]()
