"""Build the chapter: ../index.html (contents) and one self-contained page per folder (text, figures, fonts), which also works offline.
Run:  python3 build.py      (needs fonttools and brotli; FONTS can point to the lectures' fonts folder)
"""
import base64, hashlib, html as H, io, json, os, re
from pathlib import Path
from fontTools import subset
from fontTools.ttLib import TTFont
src = Path(__file__).resolve().parent; OUT = src.parent; read = lambda n: (src / n).read_text(encoding="utf-8")
FONTS = Path(os.environ.get("FONTS", src.parents[2] / "lectures" / "assets" / "fonts"))
C, css = json.loads(read("content.json")), read("page.css")
JS = "\n".join(read(n) for n in ["gl3.js", "figures.js", "drills.js", "app.js"])
shapes, surf, h2 = json.loads(read("data/shapes.json")), json.loads(read("data/surfaces.json")), json.loads(read("data/h2curve.json"))["points"]
# the computed surfaces each live figure needs
NEED = {"polar": ("mol", r"^(CO2|H2O|BF3|NH3|CCl4|CHCl3|cisDCE|transDCE)$"), "imf": ("mol", r"_dimer$"), "multi": ("orb", r"^C2H"), "mo": ("orb", r"^(O2|N2|H2)_"), "deloc": ("orb", r"^bz")}
FACES = [("Open Sans", "300 800", "open-sans-latin-wght-normal"), ("Open Sans", "300 800", "open-sans-latin-ext-wght-normal"), ("Open Sans", "300 800", "open-sans-greek-wght-normal"), ("Open Sans", "300 800", "open-sans-math-wght-normal"), ("Merriweather", "700", "merriweather-latin-700-normal")]

def fonts(text):
    used, faces, covered = set(map(ord, text)) | set(range(32, 127)), [], set()
    for fam, w, f in FACES:
        font = TTFont(FONTS / f"{f}.woff2", recalcTimestamp=False); have = set(font.getBestCmap()) & used - (covered if fam == "Open Sans" else set())
        if not have: continue
        o = subset.Options(); o.layout_features = ["kern", "liga", "mark", "mkmk", "ccmp", "locl"]; s = subset.Subsetter(o); s.populate(unicodes=have); s.subset(font); b = io.BytesIO(); font.flavor = "woff2"; font.save(b)
        covered |= have if fam == "Open Sans" else set()
        faces.append(f'@font-face{{font-family:"{fam}";font-weight:{w};font-display:swap;src:url(data:font/woff2;base64,{base64.b64encode(b.getvalue()).decode()}) format("woff2");unicode-range:{",".join(f"U+{c:X}" for c in sorted(have))}}}')
    return "\n".join(faces)

J = lambda o: json.dumps(o, ensure_ascii=False, separators=(",", ":")); plain = lambda s: re.sub(r"<[^>]+>", "", s)
nav = [{k: g[k] for k in ("slug", "title", "short", "sections", "parts")} for g in C["pages"]]
index = [[p["section"], p["short"]] for p in C["parts"]]
for g in C["pages"]:
    parts = [p for p in C["parts"] if p["id"] in g["parts"]]; figs = [v[4:] for p in parts for v in p["visual"] if v.startswith("fig:")]
    lesson = {"chapter": C["chapter"], "course": C["course"], "interests": C["interests"], "pages": nav, "index": index, "page": {k: g[k] for k in ("slug", "title", "sections", "lede")}, "parts": parts, "quiz": g["quiz"], "slides": g["slides"], "dialogue": g["dialogue"], "mindmap": g["mindmap"]}
    fd = {"shapes": shapes if "shapes" in figs else {}, "h2": h2 if "vb" in figs else [], "surf": {"mol": {}, "orb": {}}}
    for f in figs:
        if f in NEED: kind, rx = NEED[f]; fd["surf"][kind].update({k: v for k, v in surf[kind].items() if re.search(rx, k)})
    texts = {f"s{i:02d}": s["say"] for i, s in enumerate(g["slides"], 1)} | {f"d{i:02d}": d["text"] for i, d in enumerate(g["dialogue"], 1)}
    aud = OUT / g["slug"] / "audio"; mp = aud / "manifest.json"; man = json.loads(mp.read_text()) if mp.exists() else {}
    ok = {k: 1 for k, t in texts.items() if man.get(k, {}).get("hash") == hashlib.sha256(t.encode()).hexdigest()[:16] and (aud / f"{k}.mp3").exists()}
    page = read("page.template.html")
    data = {"PAGETITLE": H.escape(f'{g["title"]} (Chapter 7, {g["sections"]})'), "PAGEDESC": H.escape(f'{g["lede"]} Section {g["sections"]} of an open General Chemistry I text, with live 3D figures and practice.', quote=True), "DLNAME": f'CHM 1045 {g["title"]}.html',
            "CONTENT": J(lesson), "FIGDATA": J(fd), "AUDIO": J(ok), "JS": JS, "VOICE_NOTE": "Recorded narration uses an AI voice trained on the instructor's own voice (Fish Audio); the student is a licensed Fish Audio library voice. " if ok else ""}
    assert all("</script" not in data[k] for k in ("CONTENT", "FIGDATA"))
    data["CSS"] = css.replace("/*FONTS*/", fonts(data["CONTENT"] + JS + page + J(fd["shapes"])))
    out = re.sub(r"/\*(PAGETITLE|PAGEDESC|DLNAME|CSS|CONTENT|FIGDATA|AUDIO|JS|VOICE_NOTE)\*/", lambda m: data[m[1]], page)
    (OUT / g["slug"]).mkdir(exist_ok=True); (OUT / g["slug"] / "index.html").write_text(out, encoding="utf-8"); print(f'{g["slug"]}: {len(out.encode()) // 1024} KB, recorded clips {len(ok)} of {len(texts)}')

sec = {p["id"]: p for p in C["parts"]}
cards = "".join(f'<li class="pg"><h2><span class="n">{"Sections" if "–" in g["sections"] else "Section"} {g["sections"]}</span><a href="{g["slug"]}/">{g["title"]}</a></h2><p>{g["lede"]}</p>' + ("" if len(g["parts"]) < 2 else "<ul>" + "".join(f'<li><a href="{g["slug"]}/#{i}"><b>{sec[i]["section"]}</b><span>{sec[i]["short"]}</span></a></li>' for i in g["parts"]) + "</ul>") + "</li>" for g in C["pages"])
t = read("contents.template.html"); d = {"PAGES": cards, "PARTMAP": J({i[1:]: g["slug"] for g in C["pages"] for i in g["parts"]}), "CSS": css.replace("/*FONTS*/", fonts(t + cards))}
out = re.sub(r"/\*(PAGES|PARTMAP|CSS)\*/", lambda m: d[m[1]], t); (OUT / "index.html").write_text(out, encoding="utf-8"); print(f"contents page: {len(out.encode()) // 1024} KB")
