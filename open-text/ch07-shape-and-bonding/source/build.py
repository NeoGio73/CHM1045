"""Build ../index.html: one self-contained file (text, figures, fonts) that also works offline.
Run:  python3 build.py      (needs fonttools and brotli; FONTS can point to the lectures' fonts folder)
"""
import base64, hashlib, io, json, os, re
from pathlib import Path
from fontTools import subset
from fontTools.ttLib import TTFont
src = Path(__file__).resolve().parent; read = lambda n: (src / n).read_text(encoding="utf-8")
FONTS = Path(os.environ.get("FONTS", src.parents[2] / "lectures" / "assets" / "fonts"))
content, js, page = json.loads(read("content.json")), "\n".join(read(n) for n in ["gl3.js", "figures.js", "drills.js", "app.js"]), read("page.template.html")
fig = {"shapes": json.loads(read("data/shapes.json")), "surf": json.loads(read("data/surfaces.json")), "h2": json.loads(read("data/h2curve.json"))["points"]}
used = set(map(ord, json.dumps(content, ensure_ascii=False) + js + page + json.dumps(fig["shapes"], ensure_ascii=False))) | set(range(32, 127))
faces, covered = [], set()
for fam, w, f in [("Open Sans", "300 800", "open-sans-latin-wght-normal"), ("Open Sans", "300 800", "open-sans-latin-ext-wght-normal"), ("Open Sans", "300 800", "open-sans-greek-wght-normal"), ("Open Sans", "300 800", "open-sans-math-wght-normal"), ("Merriweather", "700", "merriweather-latin-700-normal")]:
    font = TTFont(FONTS / f"{f}.woff2"); have = set(font.getBestCmap()) & used - (covered if fam == "Open Sans" else set())
    if not have: continue
    o = subset.Options(); o.flavor = "woff2"; o.layout_features = ["kern", "liga", "mark", "mkmk", "ccmp", "locl"]; s = subset.Subsetter(o); s.populate(unicodes=have); s.subset(font); b = io.BytesIO(); font.flavor = "woff2"; font.save(b)
    covered |= have if fam == "Open Sans" else set(); rng = ",".join(f"U+{c:X}" for c in sorted(have))
    faces.append(f'@font-face{{font-family:"{fam}";font-weight:{w};font-display:swap;src:url(data:font/woff2;base64,{base64.b64encode(b.getvalue()).decode()}) format("woff2");unicode-range:{rng}}}')
missing = sorted(chr(c) for c in used - covered if c > 126); print("glyphs left to the device's fonts:", " ".join(missing))
texts = {f"s{i:02d}": s["say"] for i, s in enumerate(content["slides"], 1)} | {f"d{i:02d}": d["text"] for i, d in enumerate(content["dialogue"], 1)}
mp = src.parent / "audio" / "manifest.json"; man = json.loads(mp.read_text()) if mp.exists() else {}
ok = {k: 1 for k, t in texts.items() if man.get(k, {}).get("hash") == hashlib.sha256(t.encode()).hexdigest()[:16] and (src.parent / "audio" / f"{k}.mp3").exists()}
data = {"CSS": read("page.css").replace("/*FONTS*/", "\n".join(faces)), "CONTENT": json.dumps(content, ensure_ascii=False, separators=(",", ":")), "FIGDATA": json.dumps(fig, ensure_ascii=False, separators=(",", ":")), "AUDIO": json.dumps(ok), "JS": js,
        "VOICE_NOTE": "Recorded narration uses an AI voice trained on the instructor's own voice (Fish Audio); the student is a licensed Fish Audio library voice. " if ok else ""}
for k in ("CONTENT", "FIGDATA"): assert "</script" not in data[k]
html = re.sub(r"/\*(CSS|CONTENT|FIGDATA|AUDIO|JS|VOICE_NOTE)\*/", lambda m: data[m[1]], page)
(src.parent / "index.html").write_text(html, encoding="utf-8"); print(f"index.html {len(html.encode()) // 1024} KB; recorded clips {len(ok)} of {len(texts)}")
