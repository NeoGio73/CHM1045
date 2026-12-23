/* The live figures of Chapter 7. Each builder returns a <section class="fig">. */
var Figures = (function () {
  "use strict";
  var G = GL3, D = JSON.parse(document.getElementById("figdata").textContent), calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function el(t, c, h) { var e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
  function btn(c, h, fn) { var b = el("button", c, h); b.type = "button"; if (fn) b.addEventListener("click", fn); return b; }
  var SUB = "₀₁₂₃₄₅₆₇₈₉", uid = 0;
  function fm(s) { var q = s.split("^"); return q[0].replace(/\d/g, function (d) { return "<sub>" + d + "</sub>"; }) + (q[1] ? "<sup>" + q[1].replace("-", "−") + "</sup>" : ""); }
  function ft(s) { var q = s.split("^"); return q[0].replace(/\d/g, function (d) { return SUB[d]; }) + (q[1] ? q[1].split("").map(function (c) { return { "-": "⁻", "+": "⁺", "2": "²", "3": "³" }[c]; }).join("") : ""); }
  var COL = { H: "#F3F6F9", C: "#4A5663", N: "#3D63D6", O: "#D6372E", F: "#7FBF3F", Cl: "#2F9E55", Br: "#A6492F", I: "#7B46AA", S: "#E2B713", P: "#E8811A", Xe: "#2FA3A0", Kr: "#4FB3C8", Be: "#8FA35A", B: "#D9948A", As: "#A97BC9", Sb: "#8D6FB5", Se: "#D98E2B", Te: "#B9772B" };
  var RAD = { H: 0.24, C: 0.33, N: 0.32, O: 0.31, F: 0.30, Cl: 0.40, Br: 0.44, I: 0.48, S: 0.42, P: 0.42, Be: 0.34, B: 0.34 };
  var LONE = "#8E5BC0", NAVY = "#003087", BOND = "#8A97A6", PLUS = "#F1B400", MINUS = "#2E6FD0", ARROW = "#D2541B";

  var STAGES = [];
  // ---------- a 3D stage with turn buttons (nothing needs dragging) ----------
  function Stage(label) {
    var me = this, box = this.box = el("div", "stage"), pic = el("div", "pic"), cv = this.cv = el("canvas"), lab = el("div", "labs"); this.scene = null; this.v0 = G.view(-18, 28, 0); this.v = G.view(-18, 28, 0);
    cv.setAttribute("role", "img"); cv.setAttribute("aria-label", label); lab.setAttribute("aria-hidden", "true"); pic.appendChild(cv); pic.appendChild(lab); box.appendChild(pic);
    var bar = el("div", "turn"); bar.setAttribute("role", "group"); bar.setAttribute("aria-label", "Turn the 3D model");
    [["&#8592;", "Turn left", "y", -30], ["&#8594;", "Turn right", "y", 30], ["&#8593;", "Tip up", "x", -30], ["&#8595;", "Tip down", "x", 30]].forEach(function (q) { var b = btn("tb", q[0], function () { me.spin(q[2], q[3]); }); b.setAttribute("aria-label", q[1]); b.title = q[1]; bar.appendChild(b); });
    [["+", "Zoom in", 1.18], ["&minus;", "Zoom out", 1 / 1.18]].forEach(function (q) { var b = btn("tb", q[0], function () { me.v.zoom = Math.max(0.6, Math.min(2.4, me.v.zoom * q[2])); me.draw(); }); b.setAttribute("aria-label", q[1]); b.title = q[1]; bar.appendChild(b); });
    bar.appendChild(btn("tb wide", "Reset", function () { me.v = { r: me.v0.r.slice(), zoom: 1 }; me.draw(); })); box.appendChild(bar);
    var hint = el("p", "hint", "Drag to turn, or use the buttons."); bar.appendChild(hint);
    var last = null; cv.addEventListener("pointerdown", function (e) { last = [e.clientX, e.clientY]; try { cv.setPointerCapture(e.pointerId); } catch (x) {} });
    cv.addEventListener("pointermove", function (e) { if (!last) return; me.v.r = G.mm(G.rot("x", (e.clientY - last[1]) * 0.011), G.mm(G.rot("y", (e.clientX - last[0]) * 0.011), me.v.r)); last = [e.clientX, e.clientY]; me.draw(); });
    ["pointerup", "pointercancel"].forEach(function (k) { cv.addEventListener(k, function () { last = null; }); });
    STAGES.push(this); this.lab = lab; this.pic = pic; this.seen = !("IntersectionObserver" in window);
    if (!this.seen) new IntersectionObserver(function (en) { if (en[en.length - 1].isIntersecting) { me.seen = true; me.draw(); } }, { rootMargin: "300px" }).observe(pic);
    if (window.ResizeObserver) new ResizeObserver(function () { me.draw(); }).observe(pic); else addEventListener("resize", function () { me.draw(); });
  }
  Stage.prototype.look = function (rx, ry, rz) { this.v0 = G.view(rx, ry, rz); this.v = { r: this.v0.r.slice(), zoom: 1 }; };
  Stage.prototype.set = function (s, label) {
    G.free(this.scene); this.scene = s; if (label) this.cv.setAttribute("aria-label", label); this.lab.innerHTML = "";
    s.labels.forEach(function (l) { l.e = el("span", "al " + (l.c || ""), l.t); this.lab.appendChild(l.e); }, this); this.draw();
  };
  Stage.prototype.spin = function (ax, deg) { var me = this, n = calm ? 1 : 10, k = 0; (function go() { me.v.r = G.mm(G.rot(ax, deg / n * Math.PI / 180), me.v.r); me.draw(); if (++k < n) requestAnimationFrame(go); })(); };
  Stage.prototype.draw = function () {
    var w = this.pic.clientWidth, h = this.pic.clientHeight, s = this.scene; if (!s || !w || !this.seen) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2), W = Math.round(w * dpr), H = Math.round(h * dpr); if (this.cv.width !== W || this.cv.height !== H) { this.cv.width = W; this.cv.height = H; }
    if (!G.draw(s, this.v, this.cv.getContext("2d"), w, h, dpr)) { if (!this.off) { this.off = true; this.pic.appendChild(el("p", "nogl", "This browser cannot draw the 3D model. The words beside it give the same information.")); } return; }
    s.labels.forEach(function (l) { var p = G.project(s, this.v, l.p, w, h); l.e.style.transform = "translate(-50%,-50%) translate(" + p[0].toFixed(1) + "px," + p[1].toFixed(1) + "px)"; }, this);
  };

  // on paper: draw every figure, with its labels painted into the picture
  Stage.prototype.paper = function () {
    if (!this.scene || !this.pic.clientWidth) return; this.seen = true; this.draw(); if (this.off) return; var w = this.pic.clientWidth, h = this.pic.clientHeight, x = this.cv.getContext("2d"), k = this.cv.width / w;
    x.save(); x.scale(k, k); x.font = "700 15px 'Open Sans', Arial, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.lineWidth = 4; x.strokeStyle = "#fff"; x.fillStyle = "#0B1730"; x.lineJoin = "round";
    this.scene.labels.forEach(function (l) { var p = G.project(this.scene, this.v, l.p, w, h); x.strokeText(l.t, p[0], p[1]); x.fillText(l.t, p[0], p[1]); }, this); x.restore();
  };
  addEventListener("beforeprint", function () { STAGES.forEach(function (s) { s.paper(); }); }); addEventListener("afterprint", function () { STAGES.forEach(function (s) { s.draw(); }); });

  // ---------- shell: title bar, stage on the left, numbered steps and controls on the right ----------
  function shell(num, title, intro) {
    var f = el("section", "fig"), id = "fig" + (++uid), hd = el("h3", null, '<span class="lt">Live figure ' + num + "</span> " + title); hd.id = id; f.setAttribute("aria-labelledby", id); f.appendChild(hd);
    if (intro) f.appendChild(el("p", "figintro", intro));
    var g = el("div", "figbody"), L = el("div", "figL"), R = el("div", "figR"); g.appendChild(L); g.appendChild(R); f.appendChild(g); return { f: f, L: L, R: R, cap: function (h) { f.appendChild(el("p", "figcap", h)); } };
  }
  function steps(list) {   // numbered procedure; a number turns green when its step is done
    var o = el("ol", "steps"), li = list.map(function (t, i) { var e = el("li", i ? "" : "now", '<span class="num" aria-hidden="true">' + (i + 1) + '</span><span class="tx">' + t + '<span class="sr okmsg"></span></span>'); o.appendChild(e); return e; });
    return { e: o, done: function (i) { if (li[i].classList.contains("done")) return; li[i].classList.add("done"); li[i].querySelector(".okmsg").textContent = " (done)"; li.forEach(function (x) { x.classList.remove("now"); }); for (var k = 0; k < li.length; k++) if (!li[k].classList.contains("done")) { li[k].classList.add("now"); break; } },
      is: function (i) { return li[i].classList.contains("done"); }, reset: function () { li.forEach(function (x, i) { x.classList.remove("done", "now"); x.querySelector(".okmsg").textContent = ""; if (!i) x.classList.add("now"); }); } };
  }
  function choices(label, opts, on, cls) {   // a labeled row of choices, one pressed at a time
    var w = el("div", "ch " + (cls || "")), id = "ch" + (++uid), l = el("span", "chl", label); l.id = id; w.setAttribute("role", "group"); w.setAttribute("aria-labelledby", id); w.appendChild(l);
    var row = el("span", "chr"), bs = opts.map(function (o) { var b = btn("chip", o[1], function () { set(o[0]); on(o[0]); }); if (o[2]) b.setAttribute("aria-label", o[2]); row.appendChild(b); return b; }); w.appendChild(row);
    function set(v) { bs.forEach(function (b, i) { b.setAttribute("aria-pressed", String(opts[i][0] === v)); }); }
    return { e: w, set: set, enable: function (f) { bs.forEach(function (b, i) { b.disabled = !f(opts[i][0]); }); } };
  }
  function toggle(label, on, val) { var b = btn("chip tog", label, function () { val = !val; b.setAttribute("aria-pressed", String(val)); on(val); }); b.setAttribute("aria-pressed", String(!!val)); b.set = function (v) { val = v; b.setAttribute("aria-pressed", String(v)); }; return b; }
  function live() { var e = el("div", "read"); e.setAttribute("aria-live", "polite"); return e; }
  function key(items) { return el("p", "key", items.map(function (k) { return '<span class="k"><span class="sw" style="background:' + k[0] + '"></span>' + k[1] + "</span>"; }).join("")); }

  // draw one bond; order 1, 1.33, 1.5, 2, 3
  function bond(m, a, b, o, r) {
    r = r || 0.075; if (!o || o === 1) return m.stick(a, b, r, BOND); var d = G.unit(G.sub(b, a)), e = Math.abs(d[2]) > 0.9 ? [0, 1, 0] : G.unit(G.cross(d, [0, 0, 1])), g = 0.12;
    if (o === 3) { m.stick(a, b, r * 0.8, BOND); g = 0.18; } m.stick(G.add(a, e, g), G.add(b, e, g), r * 0.8, BOND);
    if (o === 2 || o === 3) m.stick(G.add(a, e, -g), G.add(b, e, -g), r * 0.8, BOND); else m.dashes(G.add(a, e, -g), G.add(b, e, -g), r * 0.7, BOND);
  }
  function molecule(s, atoms, bonds, k) { atoms.forEach(function (a) { s.op.sphere(a.slice(1), (RAD[a[0]] || 0.42) * (k || 1), COL[a[0]]); }); bonds.forEach(function (b) { bond(s.op, atoms[b[0]].slice(1), atoms[b[1]].slice(1), b[2]); }); }
  function near(atoms) { var R = { H: 0.31, C: 0.76, N: 0.71, O: 0.66, F: 0.57, Cl: 1.02, B: 0.84 }, o = []; atoms.forEach(function (a, i) { atoms.forEach(function (b, j) { if (j > i && G.len(G.sub(a.slice(1), b.slice(1))) < 1.22 * (R[a[0]] + R[b[0]])) o.push([i, j, 1]); }); }); return o; }

  // ==================================================== 7.1 shapes
  var Rd = Math.PI / 180, sin = function (x) { return Math.sin(x * Rd); }, cos = function (x) { return Math.cos(x * Rd); };
  var ring = function (t, a) { return a.map(function (p) { return [sin(t) * cos(p), cos(t), sin(t) * sin(p)]; }); };
  var GEO = {
    linear: function () { return { b: [[1, 0, 0], [-1, 0, 0]], l: [], arcs: [[0, 1]] }; },
    trigonal: function () { return { b: [[0, 1, 0], [cos(210), sin(210), 0], [cos(330), sin(330), 0]], l: [], arcs: [[1, 2]] }; },
    bent3: function (a) { a = (a || 117) / 2; return { b: [[sin(a), -cos(a), 0], [-sin(a), -cos(a), 0]], l: [[0, 1, 0]], arcs: [[0, 1]] }; },
    tetra: function () { return { b: [[0, 1, 0]].concat(ring(109.47, [90, 210, 330])), l: [], arcs: [[0, 1]] }; },
    pyramid: function (a) { var al = Math.acos(Math.sqrt((2 * cos(a || 107) + 1) / 3)) / Rd; return { b: ring(180 - al, [90, 210, 330]), l: [[0, 1, 0]], arcs: [[0, 2]] }; },
    bent4: function (a) { a = (a || 104.5) / 2; return { b: [[sin(a), -cos(a), 0], [-sin(a), -cos(a), 0]], l: [[0, cos(57), sin(57)], [0, cos(57), -sin(57)]], arcs: [[0, 1]] }; },
    tbp: function () { return { b: [[0, 1, 0], [0, -1, 0]].concat(ring(90, [0, 120, 240])), l: [], arcs: [[0, 2], [2, 3]] }; },
    seesaw: function (a) { a = a || [173, 102]; var d = (180 - a[0]) / 2, e = a[1] / 2; return { b: [[-sin(d), cos(d), 0], [-sin(d), -cos(d), 0], [-cos(e), 0, sin(e)], [-cos(e), 0, -sin(e)]], l: [[1, 0, 0]], arcs: [[2, 3], [0, 2]] }; },
    tshape: function (a) { var d = 90 - (a || 87.5); return { b: [[-sin(d), cos(d), 0], [-sin(d), -cos(d), 0], [-1, 0, 0]], l: [[cos(60), 0, sin(60)], [cos(60), 0, -sin(60)]], arcs: [[0, 2]] }; },
    linear5: function () { return { b: [[0, 1, 0], [0, -1, 0]], l: ring(90, [0, 120, 240]), arcs: [[0, 1]] }; },
    octa: function () { return { b: [[0, 1, 0], [0, -1, 0], [1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1]], l: [], arcs: [[0, 2]] }; },
    sqpyr: function (a) { return { b: [[0, 1, 0]].concat(ring(a || 85, [45, 135, 225, 315])), l: [[0, -1, 0]], arcs: [[0, 1]] }; },
    sqplanar: function () { return { b: [[1, 0, 0], [0, 0, 1], [-1, 0, 0], [0, 0, -1]], l: [[0, 1, 0], [0, -1, 0]], arcs: [[0, 1]] }; }
  };
  var IDEAL = { 2: "180°", 3: "120°", 4: "109.5°", 5: "90° and 120°", 6: "90°" };
  function arcText(key, e) { var a = e.ba; if (key === "5-1") return [a[1] + "°", null]; if (key === "5-0") return ["90°", "120°"]; if (key[0] === "6" && key !== "6-1") return ["90°"]; if (a) return [a + "°"]; if (/H2CO/.test(e.f)) return ["116.5°"]; return [{ "2": "180°", "3": "120°", "4": "109.5°", "5": "180°" }[key[0]]]; }
  function shapes() {
    var S = shell("7.1", "Build a shape", "Choose how many electron domains surround the central atom, and how many of them are lone pairs."), st = new Stage("3D model"), n = 4, lp = 0, ex = 0, showL = true, key0 = "4-0";
    var todo = steps(["Start with <b>4 domains</b> and <b>0 lone pairs</b>. Read the angle.", "Change to <b>1 lone pair</b>. What happens to the angle?", "Change to <b>2 lone pairs</b>. This is water.", "Now try <b>5 domains</b> with <b>1 lone pair</b>. Look for the roomy spot the lone pair takes."]);
    var c1 = choices("Electron domains", [2, 3, 4, 5, 6].map(function (k) { return [k, String(k)]; }), function (v) { n = v; if (!D.shapes[n + "-" + lp]) { lp = 0; c2.set(0); } ex = 0; show(true); });
    var c2 = choices("Lone pairs", [0, 1, 2, 3].map(function (k) { return [k, String(k)]; }), function (v) { lp = v; ex = 0; show(true); });
    var sel = el("select"), sl = el("label", "sel", "Example "); sl.appendChild(sel); sel.addEventListener("change", function () { ex = Number(sel.value); show(false); });
    var tg = toggle("Show lone pairs", function (v) { showL = v; show(false); }, true), rd = live();
    S.L.appendChild(st.box); S.L.appendChild(key([[LONE, "lone pair"]])); var tw = el("div", "togs"); tw.appendChild(tg); [todo.e, c1.e, c2.e, sl, tw, rd].forEach(function (e) { S.R.appendChild(e); });
    function show(fresh) {
      var key1 = n + "-" + lp, r = D.shapes[key1], e; c1.set(n); c2.set(lp); c2.enable(function (k) { return !!D.shapes[n + "-" + k]; });
      if (fresh) { sel.innerHTML = r.ex.map(function (x, i) { return '<option value="' + i + '">' + ft(x.f) + " (" + x.nm + ")</option>"; }).join(""); }
      e = r.ex[ex]; var g = GEO[r.geo](e.ba), s = G.scene(2.55), c = COL[e.c], L = 1.75; s.op.sphere([0, 0, 0], 0.46, c || "#888888");
      g.b.forEach(function (b, i) { var o = e.bo[i], p = G.mul(b, L); s.op.sphere(p, e.t[i] === "H" ? 0.28 : 0.38, COL[e.t[i]]); bond(s.op, G.mul(b, 0.3), G.mul(b, L - 0.2), o, 0.085); s.labels.push({ p: G.mul(b, L + 0.05), t: e.t[i], c: "at" + (/^(H|F|S|Cl)$/.test(e.t[i]) ? " dk" : "") }); });
      s.labels.push({ p: [0, 0, 0], t: e.c, c: "at" + (/^(S|H|F)$/.test(e.c) ? " dk" : "") });
      if (showL && g.l.length) { var m = new G.Mesh(); g.l.forEach(function (d) { m.drop(G.mul(d, 0.2), d, 1.45, 0.52, LONE); }); s.tr.push({ m: m, a: 0.5 }); }
      var tx = arcText(key1, e); g.arcs.forEach(function (a, i) { if (!tx[i]) return; var q = s.op.arc([0, 0, 0], g.b[a[0]], g.b[a[1]], 0.82, 0.03, NAVY); s.labels.push({ p: q, t: tx[i], c: "ang" }); });
      if (fresh && key1 !== key0) { st.look(r.geo === "bent4" || r.geo === "bent3" || r.geo === "trigonal" ? -14 : r.geo === "pyramid" ? -8 : -18, /seesaw|tshape/.test(r.geo) ? 40 : 28, 0); }
      key0 = key1; st.set(s, "3D model of " + ft(e.f) + ", " + e.nm + ". Molecular geometry: " + r.mg.toLowerCase() + ". " + (lp ? lp + " lone pair" + (lp > 1 ? "s" : "") + " on " + e.c + ". " : "No lone pairs on " + e.c + ". ") + "Bond angle: " + e.ma + ".");
      rd.innerHTML = '<dl class="facts"><dt>Electron-domain geometry</dt><dd>' + r.eg.toLowerCase() + " (ideal " + IDEAL[n] + ")</dd><dt>Molecular geometry</dt><dd><b>" + r.mg.toLowerCase() + "</b></dd><dt>Angle in " + fm(e.f) + "</dt><dd>" + e.ma + "</dd></dl><p>" + r.note + "</p>";
      if (key1 === "4-0") todo.done(0); if (key1 === "4-1" && todo.is(0)) todo.done(1); if (key1 === "4-2" && todo.is(1)) todo.done(2); if (key1 === "5-1") todo.done(3);
    }
    show(true); todo.reset(); todo.done(0);
    S.cap("Angles are measured values, except where the shape fixes the angle by symmetry. The lone pairs are drawn as clouds to show where they point."); return S.f;
  }

  // ==================================================== 7.2 polarity
  var VDW = { H: 1.2, B: 1.92, C: 1.7, N: 1.55, O: 1.52, F: 1.47, Cl: 1.75 };
  var POL = {
    CO2: { part: 0.6, nm: "carbon dioxide", mu: 0, ar: [[0, 1], [0, 2]], why: "The two C=O dipoles are equal and opposite, so they cancel.", ord: 2 },
    H2O: { nm: "water", mu: 1.85, ar: [[1, 0], [2, 0]], why: "Both O–H dipoles point partly toward oxygen, so they add." },
    BF3: { pin: 1, nm: "boron trifluoride", mu: 0, ar: [[1, 0], [1, 2], [1, 3]], why: "Three equal dipoles, 120° apart in one plane, cancel." },
    NH3: { az: 84, tip: 21, nm: "ammonia", mu: 1.48, ar: [[1, 0], [2, 0], [3, 0]], why: "All three N–H dipoles point toward nitrogen, which has a lone pair on the other side. They add." },
    CCl4: { pin: 1, part: 0.52, az: 42, tip: 6, nm: "carbon tetrachloride", mu: 0, ar: [[0, 1], [0, 2], [0, 3], [0, 4]], why: "Four equal dipoles point to the corners of a tetrahedron and cancel." },
    CHCl3: { part: 0.52, az: 84, tip: 28, nm: "chloroform", mu: 1.04, ar: [[0, 2], [0, 3], [0, 4]], why: "The H atom breaks the balance. The three C–Cl dipoles add up to a net dipole that points away from H." },
    cisDCE: { nm: "cis-1,2-dichloroethylene", mu: 1.90, ar: [[0, 2], [1, 3]], why: "Both C–Cl dipoles point to the same side of the molecule, so they add.", dbl: [0, 1] },
    transDCE: { nm: "trans-1,2-dichloroethylene", mu: 0, ar: [[0, 2], [1, 3]], why: "The two C–Cl dipoles point in opposite directions, so they cancel.", dbl: [0, 1] }
  };
  function frame(atoms, x, y) {   // turn a molecule so that direction x lies along the screen's x axis and y points up
    var ex = G.unit(x), ez = G.unit(G.cross(ex, y)), ey = G.cross(ez, ex); return [ex[0], ex[1], ex[2], ey[0], ey[1], ey[2], ez[0], ez[1], ez[2]];
  }
  // Keep every bond-dipole arrow beside its own bond, on a side where, as seen in view V, it touches no atom, no other bond,
  // and no other arrow. A pose is one [turn around the bond in degrees, distance from the bond] per arrow.
  function arrowRoom(A, B, ar, rad, pin, part) {   // pin: put every arrow on the same turn-wise side of its bond, like a pinwheel; otherwise above it where possible
    var at = function (i) { return A[i].slice(1); }, mix = function (a, b, t) { return G.add(G.mul(a, 1 - t), b, t); }, OK = 0.14, HS = [0.4, 0.5, 0.6, 0.75, 0.9];
    var geo = ar.map(function (a) { var p = at(a[0]), d = G.sub(at(a[1]), p), L = G.len(d), u = G.unit(d), e = G.perp(u), l = Math.min(1.1, L * (part || 0.8)); return { u: u, e: e, g: G.cross(u, e), l: l, o: G.add(p, u, (L + rad[A[a[0]][0]] - rad[A[a[1]][0]]) / 2 - l / 2), d: d }; });
    function ends(i, q) { var z = geo[i], x = G.add(G.add(z.o, z.e, q[1] * Math.cos(q[0] * Rd)), z.g, q[1] * Math.sin(q[0] * Rd)); return [x, G.add(x, z.u, z.l)]; }
    function gap(a, b, c, d) { var m = 1e9; for (var i = 0; i <= 8; i++) for (var j = 0; j <= 8; j++) m = Math.min(m, G.len(G.sub(mix(a, b, i / 8), mix(c, d, j / 8)))); return m; }
    function look(V) {   // everything measured in view V
      var flat = function (p) { return [G.dot(V.slice(0, 3), p), G.dot(V.slice(3, 6), p), 0]; }, atoms = A.map(function (q) { return [q.slice(1), flat(q.slice(1)), rad[q[0]] + 0.13]; }), bonds = B.map(function (b) { return [atoms[b[0]][1], atoms[b[1]][1]]; });
      function one(i, q) { var w = ends(i, q), c = w.map(flat), m = 1e9; atoms.forEach(function (z) { m = Math.min(m, gap(c[0], c[1], z[1], z[1]) - z[2], gap(w[0], w[1], z[0], z[0]) - z[2]); }); bonds.forEach(function (b) { m = Math.min(m, gap(c[0], c[1], b[0], b[1]) - 0.24); }); return { q: q, c: c, m: m }; }
      return { one: one, flat: flat, two: function (a, b) { return gap(a.c[0], a.c[1], b.c[0], b.c[1]) - 0.32; } };
    }
    function clear(V, pose) { var k = look(V), w = pose.map(function (q, i) { return k.one(i, q); }), m = 1e9; w.forEach(function (a, i) { m = Math.min(m, a.m); for (var j = 0; j < i; j++) m = Math.min(m, k.two(w[j], a)); }); return m; }
    function best(V, from) {   // a gap counts only up to OK (clear enough); past that, the neater side wins
      var k = look(V), pair = {}, top = -1e9, out = null, n = geo.length, opts = geo.map(function (z, i) {
        var o = [], fb = k.flat(z.d), fl = Math.max(0.2, G.len(fb)); for (var t = 0; t < 360; t += 10) HS.forEach(function (h) { var a = k.one(i, [t, h]), fw = G.sub(a.c[0], k.flat(z.o)); a.n = (pin ? (fb[0] * fw[1] - fb[1] * fw[0]) / fl : fw[1]) - 1.5 * h + (from ? 0.4 * Math.cos((t - from[i][0]) * Rd) : 0); o.push(a); }); return o; });
      function two(i, x, j, y) { var id = i + "," + x + "," + j + "," + y; return pair[id] === undefined ? (pair[id] = k.two(opts[i][x], opts[j][y])) : pair[id]; }
      function worth(pick, i, x) { var o = opts[i][x], m = Math.min(OK, o.m); for (var j = 0; j < n; j++) if (j !== i) m = Math.min(m, i < j ? two(i, x, j, pick[j]) : two(j, pick[j], i, x)); return m * 10 + 0.5 * o.n; }
      for (var st = 0; st < 6; st++) {
        var pick = opts.map(function (o) { var b = 0, f = function (z) { return Math.min(OK, z.m) * 10 + 0.5 * z.n; }; o.forEach(function (q, j) { if (f(q) > f(o[b])) b = j; }); return (b + st * 30) % o.length; });
        for (var r = 0; r < 4; r++) for (var i = 0; i < n; i++) { var t = -1e9, w = pick[i]; for (var j = 0; j < opts[i].length; j++) { if (opts[i][j].m < -0.12) continue; var v = worth(pick, i, j); if (v > t + 1e-9) { t = v; w = j; } } pick[i] = w; }
        var lo = 1e9, sum = 0; pick.forEach(function (x, i) { var c = worth(pick, i, x); lo = Math.min(lo, c); sum += c; }); if (lo + sum > top + 1e-9) { top = lo + sum; out = pick.slice(); } }
      return out.map(function (x, i) { return opts[i][x].q; });
    }
    return { ends: ends, clear: clear, best: best };
  }
  function polar() {
    var S = shell("7.2", "Do the bond dipoles cancel?", "Each orange arrow is one bond dipole. The blue arrow is their total."), st = new Stage("3D model"), k = "CO2", bd = true, net = true, map = false, seen = {}, kept = null;
    var todo = steps(["Look at <b>CO₂</b>. Which way does each arrow point?", "Choose <b>H₂O</b>. Why is there a blue arrow now?", "Compare <b>CCl₄</b> with <b>CHCl₃</b>.", "Compare the <b>cis</b> and <b>trans</b> forms of C₂H₂Cl₂."]);
    var c = choices("Molecule", [["CO2", "CO₂"], ["H2O", "H₂O"], ["BF3", "BF₃"], ["NH3", "NH₃"], ["CCl4", "CCl₄"], ["CHCl3", "CHCl₃"], ["cisDCE", "<i>cis</i>-C₂H₂Cl₂"], ["transDCE", "<i>trans</i>-C₂H₂Cl₂"]], function (v) { k = v; show(true); });
    var tr = el("div", "togs"); tr.setAttribute("role", "group"); tr.setAttribute("aria-label", "What to show"); tr.appendChild(toggle("Bond dipoles", function (v) { bd = v; show(); }, true)); tr.appendChild(toggle("Total", function (v) { net = v; show(); }, true)); tr.appendChild(toggle("Charge map", function (v) { map = v; show(); }, false));
    var rd = live(), kl = key([[ARROW, "bond dipole, + to −"], [NAVY, "total dipole"]]), km = key([["#CC2921", "electron-rich (δ−)"], ["#F2F0E6", "neutral"], ["#2154CC", "electron-poor (δ+)"]]); km.hidden = true;
    S.L.appendChild(st.box); S.L.appendChild(kl); S.L.appendChild(km); [todo.e, c.e, tr, rd].forEach(function (e) { S.R.appendChild(e); });
    function orient(q, A) {
      var at = function (i) { return A[i].slice(1); }, d = function (i, j) { return G.sub(at(j), at(i)); };
      if (k === "CO2") return frame(A, d(2, 1), [0, 1, 0.02]); if (k === "H2O") return frame(A, d(1, 2), G.sub(at(0), G.mul(G.add(at(1), at(2)), 0.5)));
      if (k === "BF3") return frame(A, d(2, 3), d(2, 0)); if (k === "NH3") { var up = G.sub(at(0), G.mul(G.add(G.add(at(1), at(2)), at(3)), 1 / 3)); return frame(A, G.perp(up), up); }
      if (k === "CCl4") return frame(A, d(1, 2), G.add(G.unit(d(0, 1)), G.unit(d(0, 2)))); if (k === "CHCl3") return frame(A, G.perp(d(0, 1)), d(0, 1)); return frame(A, d(1, 0), k === "cisDCE" ? G.sub(G.mul(G.add(at(2), at(3)), 0.5), G.mul(G.add(at(0), at(1)), 0.5)) : G.cross(G.cross(d(1, 0), d(0, 2)), d(1, 0)));
    }
    function show(fresh) {
      var q = POL[k], A = D.surf.mol[k].atoms, s = G.scene(2.4), V = G.mm(G.rot("x", (q.tip || 0) * Rd), G.mm(G.rot("y", (q.az || 0) * Rd), orient(q, A))), cen = [0, 0, 0], B = near(A), tot = [0, 0, 0]; c.set(k);
      A.forEach(function (a) { cen = G.add(cen, a.slice(1), 1 / A.length); });
      molecule(s, A, B.map(function (b) { var dd = (q.ord === 2) || (q.dbl && q.dbl.indexOf(b[0]) >= 0 && q.dbl.indexOf(b[1]) >= 0); return [b[0], b[1], dd ? 2 : 1]; }), map ? 0.8 : 1);
      var room = arrowRoom(A, B, q.ar, RAD, q.pin, q.part), home = room.best(V), pose = fresh || !kept ? home : kept, busy = null, turned = null, L = 0.9 + 0.5 * q.mu, u;
      q.ar.forEach(function (a) { tot = G.add(tot, G.unit(G.sub(A[a[1]].slice(1), A[a[0]].slice(1)))); }); u = G.unit(tot);
      // the total always stands to the right of the molecule, whichever way the molecule is turned
      function lay(r) {
        var right = r.slice(0, 3), lo = 1e9, hi = -1e9, see = function (p, d) { var x = G.dot(G.sub(p, cen), right); lo = Math.min(lo, x - d); hi = Math.max(hi, x + d); }, W = pose.map(function (p, i) { return room.ends(i, p); }), O = cen, T = null;
        A.forEach(function (a) { see(a.slice(1), map ? VDW[a[0]] + 0.25 : RAD[a[0]]); }); W.forEach(function (w) { see(w[0], 0.15); see(w[1], 0.15); });
        if (q.mu) { var x = hi + (map ? 0.35 : 0.5), n0 = G.add(G.add(cen, right, x), u, -L / 2); T = [n0, G.add(n0, u, L)]; O = G.add(cen, right, (lo + x + 0.25) / 2); }
        return { W: W, T: T, O: O };
      }
      function size(r) { var z = lay(r), m = 0, put = function (p, d) { var f = G.sub(p, z.O), a = Math.max(Math.abs(G.dot(r.slice(0, 3), f)), Math.abs(G.dot(r.slice(3, 6), f))) + d; m = Math.max(m, a * (1 + Math.max(0, G.dot(r.slice(6, 9), f)) / 14)); }; A.forEach(function (a) { put(a.slice(1), map ? VDW[a[0]] + 0.2 : RAD[a[0]] + 0.1); }); z.W.concat(z.T ? [z.T] : []).forEach(function (w) { put(w[0], 0.2); put(w[1], 0.1); }); return m; }
      s.R = size(V); for (var rx = -90; rx <= 90; rx += 30) for (var ry = 0; ry < 360; ry += 30) s.R = Math.max(s.R, size(G.mm(G.rot("x", rx * Rd), G.mm(G.rot("y", ry * Rd), V))));   // room for every view, so nothing is cut off
      s.live = function (view) {
        var z = lay(view.r), id = view.r.map(function (x) { return x.toFixed(3); }).join(); s.O = z.O; s.arr = bd ? z.W.map(function (w) { return { a: w[0], b: w[1], r: 0.046, col: ARROW }; }) : []; if (net && z.T) s.arr.push({ a: z.T[0], b: z.T[1], r: 0.075, col: NAVY });
        if (turned !== null && id !== turned && bd) { clearTimeout(busy); busy = setTimeout(settle, 150); } turned = id;
      };
      function settle() {   // after a turn, swing any crowded arrow around its bond to the open side
        if (st.scene !== s) return; var r = st.v.r, atHome = r.every(function (x, i) { return Math.abs(x - V[i]) < 1e-3; }), was = pose, now = room.clear(r, pose), to = home, n = calm ? 1 : 16, f = 0;
        if (!atHome) { if (now > 0.03) return; to = room.best(r, pose); if (room.clear(r, to) < now + 0.03) return; } if (to === was) return; kept = to;
        var go = was.map(function (p, i) { var d = ((to[i][0] - p[0]) % 360 + 540) % 360 - 180; return [d, to[i][1] - p[1]]; });
        (function step() { if (st.scene !== s) return; var t = ++f / n, e = t * t * (3 - 2 * t); pose = f < n ? was.map(function (p, i) { return [p[0] + go[i][0] * e, p[1] + go[i][1] * e]; }) : to; st.draw(); if (f < n) requestAnimationFrame(step); })();
      }
      if (map) s.tr.push({ m: G.surface(D.surf.mol[k].s, G.potential(0.06)), a: 0.62 }); km.hidden = !map;
      A.forEach(function (a) { s.labels.push({ p: a.slice(1), t: a[0], c: "at" + (/^(H|F|S|Cl)$/.test(a[0]) ? " dk" : "") }); });
      if (fresh) { kept = null; st.v0 = { r: V, zoom: 1 }; st.v = { r: V.slice(), zoom: 1 }; }
      var po = q.mu > 0; st.set(s, "3D model of " + q.nm + " with " + q.ar.length + " bond dipoles. " + (po ? "They add up to a total dipole of " + q.mu + " debyes." : "They cancel, so there is no total dipole."));
      rd.innerHTML = '<p class="big"><b>' + (po ? "Polar" : "Nonpolar") + "</b>, dipole moment " + (po ? q.mu.toFixed(2) : "0") + " D</p><p>" + q.why + "</p>";
      seen[k] = 1; todo.done(0); if (k === "H2O") todo.done(1); if (seen.CCl4 && seen.CHCl3) todo.done(2); if (seen.cisDCE && seen.transDCE) todo.done(3);
    }
    show(true);
    S.cap("Dipole moments are measured values. C–H bonds are nearly nonpolar, so they have no arrow. The molecules and their charge maps were computed (B3LYP), not drawn. All of the maps use one color scale, ±158 kJ/mol."); return S.f;
  }

  // ==================================================== 7.3 intermolecular forces
  var BP = { 14: { c: "#5B6B80", d: [["CH₄", -162], ["SiH₄", -112], ["GeH₄", -88], ["SnH₄", -52]] }, 15: { c: "#3D63D6", d: [["NH₃", -33], ["PH₃", -88], ["AsH₃", -62], ["SbH₃", -17]] }, 16: { c: "#C2352C", d: [["H₂O", 100], ["H₂S", -60], ["H₂Se", -41], ["H₂Te", -2]] }, 17: { c: "#2B7A3F", d: [["HF", 20], ["HCl", -85], ["HBr", -67], ["HI", -35]] } };
  function imf() {
    var S = shell("7.3", "What hydrogen bonding does to boiling points", "Each line follows one group of the periodic table, from its lightest hydrogen compound to its heaviest."), pic = el("div", "chart"), on = 14, seen = {}, st = new Stage("3D model of two molecules"), who = null;
    var todo = steps(["Show <b>group 14</b>. Bigger molecules boil at higher temperatures. Which force explains that?", "Show <b>group 16</b>. Which compound breaks the pattern?", "Show <b>groups 15 and 17</b>. Find the other two that break it.", "Look at a pair of <b>water</b> molecules, then a pair of <b>methane</b> molecules."]);
    var c = choices("Boiling points", [[14, "Group 14"], [15, "Group 15"], [16, "Group 16"], [17, "Group 17"]], function (v) { on = v; who = null; c2.set(null); show(); });
    var PR = { water_dimer: ["Two water molecules", 21.0, "The O–H hydrogen of one molecule points at a lone pair on the oxygen of the other: a hydrogen bond (dashed line).", [1, 3]], ammonia_dimer: ["Two ammonia molecules", 13.3, "N–H hydrogen and a nitrogen lone pair. Nitrogen is less electronegative than oxygen, so the attraction is weaker than in water.", null], methane_dimer: ["Two methane molecules", 2.2, "No hydrogen bond here. The H atoms are on carbon, so only dispersion forces act.", null] };
    var c2 = choices("Two molecules up close", [["water_dimer", "H₂O"], ["ammonia_dimer", "NH₃"], ["methane_dimer", "CH₄"]], function (v) { who = v; c.set(null); show(); }), rd = live();
    var km = key([["#CC2921", "electron-rich (δ−)"], ["#2154CC", "electron-poor (δ+)"]]); st.box.hidden = km.hidden = true; S.L.appendChild(pic); S.L.appendChild(st.box); S.L.appendChild(km); [todo.e, c.e, c2.e, rd].forEach(function (e) { S.R.appendChild(e); });
    function chart() {
      var X = function (i) { return 78 + i * 118; }, Y = function (t) { return 24 + (120 - t) * 1.06; }, h = '<svg viewBox="0 0 470 372" role="img" aria-label="Line graph of boiling point against period for the hydrogen compounds of groups 14 to 17. In group 14 the boiling point rises steadily. In groups 15, 16 and 17 the lightest compound (ammonia, water, hydrogen fluoride) boils far above the trend.">';
      for (var t = -200 + 40; t <= 100; t += 20) if (t % 40 === 20 || t % 40 === -20) h += ""; [100, 50, 0, -50, -100, -150].forEach(function (t) { h += '<line x1="58" x2="452" y1="' + Y(t) + '" y2="' + Y(t) + '" class="gl"/><text x="50" y="' + (Y(t) + 5) + '" text-anchor="end">' + String(t).replace("-", "−") + "</text>"; });
      h += '<text x="14" y="178" transform="rotate(-90 14 178)" text-anchor="middle">Boiling point (°C)</text>'; [2, 3, 4, 5].forEach(function (p, i) { h += '<text x="' + X(i) + '" y="346" text-anchor="middle">Period ' + p + "</text>"; });
      Object.keys(BP).sort(function (a, b) { return (Number(a) === on) - (Number(b) === on); }).forEach(function (g) {
        var q = BP[g], hot = Number(g) === on; h += '<g class="' + (hot ? "hot" : "dim") + '"><polyline points="' + q.d.map(function (d, i) { return X(i) + "," + Y(d[1]); }).join(" ") + '" fill="none" stroke="' + (hot ? q.c : "#8A97A6") + '" stroke-width="' + (hot ? 4 : 1.6) + '"/>';
        q.d.forEach(function (d, i) { h += '<circle cx="' + X(i) + '" cy="' + Y(d[1]) + '" r="' + (hot ? 6.5 : 3.5) + '" fill="' + (hot ? q.c : "#8A97A6") + '"/>'; if (hot) h += '<text class="lb" x="' + (X(i) + (i === 3 ? -4 : 10)) + '" y="' + (Y(d[1]) + (i && q.d[i - 1][1] > d[1] ? 24 : -12)) + '" text-anchor="' + (i === 3 ? "middle" : "start") + '">' + d[0] + "</text>"; }); h += "</g>";
      }); return h + "</svg>";
    }
    function show() {
      pic.hidden = !!who; st.box.hidden = km.hidden = !who;
      if (!who) {
        c.set(on); pic.innerHTML = chart(); var d = BP[on].d; seen[on] = 1;
        rd.innerHTML = "<p>" + d.map(function (x) { return x[0] + " " + String(x[1]).replace("-", "−") + " °C"; }).join(", ") + ".</p><p>" + { 14: "All four are nonpolar, so only dispersion forces act. More electrons make a stronger attraction.", 15: "NH₃ boils higher than PH₃ and AsH₃ even though it is the smallest. It can hydrogen bond, and the others cannot.", 16: "Without hydrogen bonding, water would boil somewhere near −80 °C. It boils at 100 °C.", 17: "HF hydrogen bonds, so it boils about 105 °C higher than HCl." }[on] + "</p>";
        if (on === 14) todo.done(0); if (on === 16) todo.done(1); if (seen[15] && seen[17]) todo.done(2);
      } else {
        c2.set(who); var q = PR[who], A = D.surf.mol[who].atoms, s = G.scene(3.1), cen = [0, 0, 0]; A.forEach(function (a) { cen = G.add(cen, a.slice(1), 1 / A.length); }); s.O = cen; s.R = Math.max.apply(null, A.map(function (a) { return G.len(G.sub(a.slice(1), cen)); })) + 1.3;
        molecule(s, A, near(A)); if (q[3]) s.op.dashes(A[q[3][0]].slice(1), A[q[3][1]].slice(1), 0.05, "#111111"); s.tr.push({ m: G.surface(D.surf.mol[who].s, G.potential(0.06)), a: 0.42 }); st.look(-12, 12, 0);
        st.set(s, q[0] + " with their computed charge map. " + q[2]); rd.innerHTML = '<p class="big"><b>' + q[1].toFixed(1) + " kJ/mol</b> to pull them apart</p><p>" + q[2] + "</p><p>Breaking one mole of O–H bonds takes about 463 kJ, so even a hydrogen bond is far weaker than a covalent bond.</p>";
        seen[who] = 1; if (seen.water_dimer && seen.methane_dimer) todo.done(3);
      }
    }
    show();
    S.cap("Boiling points are rounded handbook values. The pairs of molecules and their charge maps were computed. The energies are benchmark values from the S22 set (CCSD(T))."); return S.f;
  }

  // ==================================================== 7.4 valence bond theory: H2 energy curve
  function vb() {
    var S = shell("7.4", "Bring two hydrogen atoms together", "Move the slider and watch the energy of the two atoms."), P = D.h2, top = el("div", "chart"), r = 300, best = false;
    var todo = steps(["Start with the atoms <b>300 pm</b> apart. The energy is close to zero.", "Move them closer until the energy is as <b>low</b> as it gets.", "Now push them <b>too close</b>, below 45 pm."]);
    var sl = el("input"); sl.type = "range"; sl.min = 40; sl.max = 400; sl.step = 1; sl.value = r; var lb = el("label", "rng", "<span>Distance between the nuclei</span>"); lb.appendChild(sl); var rd = live();
    S.L.appendChild(top); S.R.appendChild(todo.e); S.R.appendChild(lb); S.R.appendChild(rd);
    function E(x) { x /= 100; for (var i = 1; i < P.length; i++) if (x <= P[i][0]) { // smooth interpolation through the computed points
        var a = P[Math.max(0, i - 2)], b = P[i - 1], c = P[i], d = P[Math.min(P.length - 1, i + 1)], h = c[0] - b[0], t = (x - b[0]) / h, m1 = a === b ? (c[1] - b[1]) / h : (c[1] - a[1]) / (c[0] - a[0]), m2 = d === c ? (c[1] - b[1]) / h : (d[1] - b[1]) / (d[0] - b[0]);
        return (2 * t * t * t - 3 * t * t + 1) * b[1] + (t * t * t - 2 * t * t + t) * h * m1 + (-2 * t * t * t + 3 * t * t) * c[1] + (t * t * t - t * t) * h * m2; } return 0; }
    var X = function (x) { return 64 + (x - 30) * 1.04; }, Y = function (e) { return 172 + (110 - e) * 0.34; }, line = ""; for (var q = 40; q <= 400; q += 2) line += (line ? " " : "") + X(q).toFixed(1) + "," + Y(E(q)).toFixed(1);
    sl.addEventListener("input", function () { r = Number(sl.value); show(); });
    function show() {
      var e = E(r), dx = r * 0.62 / 2, cx = 246, R = 64, h = '<svg viewBox="0 0 470 408" role="img" aria-label="Two hydrogen 1s orbitals above a graph of energy against distance. The curve starts near zero at large distance, falls to its lowest point at 74 picometers, and rises steeply at shorter distances. The marker is at ' + r + ' picometers.">';
      h += '<defs><radialGradient id="o1"><stop offset="0" stop-color="#2E6FD0" stop-opacity=".85"/><stop offset=".55" stop-color="#2E6FD0" stop-opacity=".35"/><stop offset="1" stop-color="#2E6FD0" stop-opacity="0"/></radialGradient></defs>';
      [-1, 1].forEach(function (k) { h += '<circle cx="' + (cx + k * dx).toFixed(1) + '" cy="76" r="' + R + '" fill="url(#o1)"/>'; }); [-1, 1].forEach(function (k) { h += '<circle cx="' + (cx + k * dx).toFixed(1) + '" cy="76" r="4.5" fill="#001B4E"/>'; });
      h += '<line x1="' + (cx - dx) + '" x2="' + (cx + dx) + '" y1="153" y2="153" stroke="#13223D" stroke-width="1.5"/><text x="' + cx + '" y="146" text-anchor="middle" class="lb">' + r + " pm</text>";
      [100, 0, -100, -200, -300, -400].forEach(function (t) { h += '<line x1="64" x2="452" y1="' + Y(t) + '" y2="' + Y(t) + '" class="gl' + (t === 0 ? " z" : "") + '"/><text x="56" y="' + (Y(t) + 5) + '" text-anchor="end">' + String(t).replace("-", "−") + "</text>"; });
      [100, 200, 300, 400].forEach(function (t) { h += '<text x="' + X(t) + '" y="377" text-anchor="middle">' + t + "</text>"; }); h += '<text x="258" y="399" text-anchor="middle">Distance between nuclei (pm)</text><text x="14" y="266" transform="rotate(-90 14 266)" text-anchor="middle">Energy (kJ/mol)</text>';
      h += '<polyline points="' + line + '" fill="none" stroke="#003087" stroke-width="3"/><circle cx="' + X(r).toFixed(1) + '" cy="' + Y(e).toFixed(1) + '" r="8" fill="#F1C400" stroke="#001B4E" stroke-width="2.5"/></svg>'; top.innerHTML = h;
      var z = r <= 44 ? "Too close. The two nuclei repel, and the energy shoots up." : r < 70 ? "A little too close. The nuclei are starting to push apart." : r <= 78 ? "This is the lowest energy: the bond length of H₂ is 74 pm." : r < 180 ? "The orbitals overlap. Each nucleus attracts both electrons, and the energy falls." : r < 280 ? "The orbitals are just starting to overlap." : "Far apart. The atoms hardly affect each other.";
      rd.innerHTML = '<p class="big"><b>' + (Math.round(e) === 0 ? "0" : String(Math.round(e)).replace("-", "−")) + " kJ/mol</b> at " + r + " pm</p><p>" + z + "</p>"; sl.setAttribute("aria-valuetext", r + " picometers, " + Math.round(e) + " kilojoules per mole");
      if (r >= 290) todo.done(0); if (r >= 72 && r <= 76) todo.done(1); if (r < 45) todo.done(2);
    }
    show();
    S.cap("The curve was computed for two electrons and two protons (CCSD, aug-cc-pVQZ). Its lowest point is −457 kJ/mol. Breaking a real H–H bond takes a little less, 436 kJ/mol, because the molecule is always vibrating and never sits at the very bottom."); return S.f;
  }

  // ==================================================== 7.5 hybrid orbitals
  var HY = {
    C: { el: "C", n: 4, sh: 2, lab: "sp³", mol: "CH₄", dom: 4, s: 2, p: [1, 1, 0], geo: "tetrahedral", x: "H", xo: "1<i>s</i> orbital of H" },
    B: { el: "B", n: 3, sh: 2, lab: "sp²", mol: "BF₃", dom: 3, s: 2, p: [1, 0, 0], geo: "trigonal planar", x: "F", xo: "2<i>p</i> orbital of F" },
    Be: { el: "Be", n: 2, sh: 2, lab: "sp", mol: "BeCl₂", dom: 2, s: 2, p: [0, 0, 0], geo: "linear", x: "Cl", xo: "3<i>p</i> orbital of Cl" },
    P: { el: "P", n: 5, sh: 3, lab: "sp³d", mol: "PCl₅", dom: 5, s: 2, p: [1, 1, 1], geo: "trigonal bipyramidal", x: "Cl", xo: "3<i>p</i> orbital of Cl" },
    S: { el: "S", n: 6, sh: 3, lab: "sp³d²", mol: "SF₆", dom: 6, s: 2, p: [2, 1, 1], geo: "octahedral", x: "F", xo: "2<i>p</i> orbital of F" }
  };
  var DIR = { 2: GEO.linear().b, 3: GEO.trigonal().b, 4: GEO.tetra().b, 5: GEO.tbp().b, 6: GEO.octa().b };
  function eb(n) { return '<span class="ob">' + (n > 0 ? "↑" : "") + (n > 1 ? "↓" : "") + "</span>"; }
  function hybrid() {
    var S = shell("7.5", "Mix the orbitals", "Choose a central atom, then press <b>Next stage</b> and watch the orbitals and the electron boxes."), st = new Stage("3D orbitals"), k = "C", stage = 0, rd = live(), boxes = el("div", "boxes");
    var todo = steps(["<b>Start:</b> look at the atom's own <i>s</i> and <i>p</i> orbitals.", "<b>Promote:</b> move an electron so there are enough unpaired ones.", "<b>Mix:</b> blend the orbitals into identical hybrids.", "<b>Overlap:</b> bond each hybrid to an outer atom."]);
    var c = choices("Central atom", [["C", "C in CH₄"], ["B", "B in BF₃"], ["Be", "Be in BeCl₂"], ["P", "P in PCl₅"], ["S", "S in SF₆"]], function (v) { k = v; stage = 0; todo.reset(); show(true); });
    var bar = el("div", "togs"), nx = btn("btn", "Next stage", function () { if (stage < 3) stage++; show(); }), bk = btn("btn ghost", "Back", function () { if (stage > 0) stage--; show(); }); bar.appendChild(bk); bar.appendChild(nx);
    S.L.appendChild(st.box); S.L.appendChild(key([["#E9A13B", "<i>s</i> orbital"], [MINUS, "<i>p</i> orbital"], [PLUS, "hybrid orbital"]])); [todo.e, c.e, bar, boxes, rd].forEach(function (e) { S.R.appendChild(e); });
    function row(q) {
      var sh = q.sh, nd = Math.max(0, q.dom - 4), nl = Math.min(3, q.dom - 1), h = "", s = q.s, p = q.p.slice(), d = nd ? [0, 0, 0, 0, 0] : [];
      if (stage === 1) { s = 1; p = [0, 1, 2].map(function (i) { return i < nl ? 1 : 0; }); d = d.map(function (x, i) { return i < nd ? 1 : 0; }); }
      var grp = function (lab, a) { return '<span class="og"><span class="obs">' + a.map(eb).join("") + '</span><span class="ol">' + lab + "</span></span>"; };
      if (stage < 2) h = grp(sh + "<i>s</i>", [s]) + grp(sh + "<i>p</i>", p) + (nd ? grp("3<i>d</i>", d) : "");
      else { h = grp(q.lab, DIR[q.dom].map(function () { return stage === 3 ? 2 : 1; })); if (nl < 3) h += grp(sh + "<i>p</i> (not mixed)", new Array(3 - nl).fill(0)); if (nd) h += grp("3<i>d</i> (not mixed)", new Array(5 - nd).fill(0)); } return h;
    }
    function show() {
      var q = HY[k], s = G.scene(2.7), hyb = new G.Mesh(), un = new G.Mesh(), lob = function (m, d, c, L, W) { m.drop([0, 0, 0], d, L, W, c); }; c.set(k); nx.disabled = stage === 3; bk.disabled = stage === 0;
      if (stage < 2) { hyb.sphere([0, 0, 0], 0.72, "#E9A13B"); [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach(function (d) { lob(un, d, MINUS, 1.75, 0.5); lob(un, G.mul(d, -1), "#8DB4EE", 1.75, 0.5); }); s.tr.push({ m: un, a: 0.62 }, { m: hyb, a: 0.6 }); s.op.sphere([0, 0, 0], 0.13, COL[q.el]); s.labels.push({ p: [-0.62, -0.62, 0.5], t: "s", c: "or" }, { p: [2.0, 0, 0], t: "p", c: "or" }, { p: [0, 2.0, 0], t: "p", c: "or" }, { p: [0, 0, 2.0], t: "p", c: "or" }); }
      else {
        DIR[q.dom].forEach(function (d) { lob(hyb, d, PLUS, 1.7, 0.5); });
        if (q.dom < 4) { (q.dom === 3 ? [[0, 0, 1]] : [[0, 1, 0], [0, 0, 1]]).forEach(function (d) { lob(un, d, MINUS, 1.6, 0.42); lob(un, G.mul(d, -1), "#8DB4EE", 1.6, 0.42); }); s.tr.push({ m: un, a: 0.45 }); }
        s.tr.push({ m: hyb, a: 0.7 }); s.op.sphere([0, 0, 0], 0.16, COL[q.el]);
        if (stage === 3) { var out = new G.Mesh(); DIR[q.dom].forEach(function (d) { s.op.sphere(G.mul(d, 2.0), 0.16, COL[q.x]); out.sphere(G.mul(d, 2.0), 0.55, "#7FC8A0"); s.labels.push({ p: G.mul(d, 2.62), t: q.x, c: "or" }); }); s.tr.push({ m: out, a: 0.45 }); s.R = 3.1; }
      }
      st.look(-20, k === "Be" ? 24 : 30, 0); boxes.innerHTML = '<p class="bl">Valence electrons of ' + q.el + (stage === 3 ? " in " + q.mol : "") + "</p>" + row(q);
      var un0 = q.p.filter(function (x) { return x === 1; }).length, nl = Math.min(3, q.dom - 1), mix = "one <i>s</i> and " + ["", "one", "two", "three"][nl] + " <i>p</i>" + (q.dom > 4 ? " and " + ["", "one", "two"][q.dom - 4] + " <i>d</i>" : "");
      rd.innerHTML = "<p>" + [q.el + " starts with " + (un0 ? un0 + " unpaired electron" + (un0 > 1 ? "s" : "") : "no unpaired electrons") + ", but it needs " + q.n + " to form " + q.n + " bonds in " + q.mol + ".",
        "Now " + q.el + " has " + q.n + " unpaired electrons. " + (q.dom > 4 ? "Some of them are in 3<i>d</i> orbitals." : "One moved from 2<i>s</i> to 2<i>p</i>."), "Mixing " + mix + " makes <b>" + ["", "", "two", "three", "four", "five", "six"][q.dom] + " " + q.lab + "</b> orbitals, all alike in energy. They point to the corners of a " + (q.dom === 2 ? "straight line" : q.geo) + (q.dom === 2 ? "" : " shape") + ".",
        "Each " + q.lab + " orbital overlaps a " + q.xo + " and holds one shared pair. " + q.mol + " is " + q.geo + "."][stage].replace("point to the corners of a straight line", "point in opposite directions along a straight line") + "</p>";
      for (var i = 0; i <= stage; i++) todo.done(i);
      st.set(s, ["Before mixing: one s orbital and three p orbitals at right angles.", "After promotion: the orbitals are the same, with one electron in each one needed.", q.dom + " identical hybrid orbitals of " + q.el + ", " + q.geo + ".", q.mol + ": each hybrid orbital overlaps an orbital of an outer atom, " + q.geo + "."][stage]);
    }
    show();
    S.cap("Orbitals are drawn in a simplified shape so the directions are easy to see. The small back lobe of each hybrid is left out, and so are the 3<i>d</i> orbitals of P and S."); return S.f;
  }

  // ==================================================== 7.6 sigma and pi
  function multi() {
    var S = shell("7.6", "See the σ and π bonds", "These are the real shapes of the bonding electron pairs, computed for each molecule."), st = new Stage("3D bond orbitals"), k = "C2H6", on = { s: true, p: false, q: false }, rd = live();
    var todo = steps(["<b>Ethane:</b> look at the σ bond between the two carbons.", "<b>Ethylene:</b> show the π bond. Where are its electrons?", "<b>Acetylene:</b> show both π bonds. How are they turned?", "Turn acetylene until you look straight down the C–C line."]);
    function base() { return k === "C2H2" ? [1, 0, 0, 0, 1, 0, 0, 0, 1] : G.rot("x", -Math.PI / 2); }   // the flat molecules lie flat, so their π electrons are above and below
    var M = { C2H6: ["Ethane, C₂H₆", "ethane", 153.5, 1, "C₂H₆"], C2H4: ["Ethylene, C₂H₄", "ethylene", 133.9, 2, "C₂H₄"], C2H2: ["Acetylene, C₂H₂", "acetylene", 120.3, 3, "C₂H₂"] };
    var c = choices("Molecule", Object.keys(M).map(function (q) { return [q, M[q][4], M[q][0]]; }), function (v) { k = v; on = { s: true, p: false, q: false }; tb.forEach(function (b, i) { b.set(!i); }); show(true); });
    var tr = el("div", "togs"), tb = [["σ bond", "s"], ["π bond", "p"], ["second π bond", "q"]].map(function (q) { var b = toggle(q[0], function (v) { on[q[1]] = v; show(); }, q[1] === "s"); tr.appendChild(b); return b; }); tr.setAttribute("role", "group"); tr.setAttribute("aria-label", "Bonds to show");
    var end = btn("btn ghost", "Look down the C–C line", function () { st.v = { r: G.mm(G.rot("y", 84 * Rd), base()), zoom: 1 }; st.draw(); if (k === "C2H2") todo.done(3); });
    S.L.appendChild(st.box); S.L.appendChild(key([["#1B9E77", "σ electrons"], [PLUS, "π electrons (+ side)"], [MINUS, "π electrons (− side)"]])); var tw = el("div", "togs"); tw.appendChild(end); [todo.e, c.e, tr, tw, rd].forEach(function (e) { S.R.appendChild(e); });
    function show(fresh) {
      var q = M[k], O = D.surf.orb, A = O[k + (k === "C2H6" ? "_s" : "_s")].atoms, s = G.scene(2.7); c.set(k); tb[1].disabled = q[3] < 2; tb[2].disabled = q[3] < 3; tb[0].innerHTML = "σ bond"; tb[1].innerHTML = q[3] === 3 ? "first π bond" : "π bond";
      // put the C–C line on the x axis, and stand the first π bond upright
      var ix = [0, 1, 2, 3, 4, 5, 6, 7].filter(function (i) { return A[i] && A[i][0] === "C"; }), mid = G.mul(G.add(A[ix[0]].slice(1), A[ix[1]].slice(1)), 0.5); s.O = mid;
      molecule(s, A, near(A).map(function (b) { return [b[0], b[1], A[b[0]][0] === "C" && A[b[1]][0] === "C" ? 1 : 1]; }), 0.8); var g = function () { return G.hex("#1B9E77"); };
      if (on.s) s.tr.push({ m: G.surface(O[k + "_s"].s, g), a: 0.6 }); if (on.p && q[3] > 1) s.tr.push({ m: G.surface(O[k + "_p"].s, G.phase(PLUS, MINUS)), a: 0.62 }); if (on.q && q[3] > 2) s.tr.push({ m: G.surface(O[k + "_p"].s, G.phase("#E98A5B", "#7B62C9"), true), a: 0.55 });
      A.forEach(function (a) { s.labels.push({ p: a.slice(1), t: a[0], c: "at" + (a[0] === "H" ? " dk" : "") }); }); if (fresh) { st.v0 = { r: G.mm(G.view(16, 28, 0).r, base()), zoom: 1 }; st.v = { r: st.v0.r.slice(), zoom: 1 }; }
      var sh = [on.s ? "one σ bond" : "", on.p && q[3] > 1 ? "one π bond" : "", on.q && q[3] > 2 ? "a second π bond" : ""].filter(Boolean).join(", ") || "no bond orbitals"; st.set(s, "3D model of " + q[1] + " showing " + sh + " between the carbon atoms.");
      rd.innerHTML = '<p class="big"><b>' + ["", "1 σ", "1 σ + 1 π", "1 σ + 2 π"][q[3]] + "</b>, " + Math.round(q[2]) + " pm long</p><p>" + { C2H6: "The σ electrons lie right on the line between the carbons. The two CH₃ ends can turn freely.", C2H4: "The π electrons lie above and below the flat molecule. Both halves together are one bond.", C2H2: "The two π bonds are at right angles. Together they wrap the C–C line like a sleeve." }[k] + "</p>";
      if (k === "C2H6") todo.done(0); if (k === "C2H4" && on.p) todo.done(1); if (k === "C2H2" && on.p && on.q) todo.done(2);
    }
    show(true);
    S.cap("Bond orbitals computed with B3LYP (intrinsic bond orbitals), from John Picione's <i>Organic Chemistry Live Figures</i>. The two colors of a π bond are the two signs of the wave."); return S.f;
  }

  // ==================================================== 7.7 molecular orbitals
  var SP = [["H2+", 1], ["H2", 2], ["He2+", 3], ["He2", 4], ["Li2", 2], ["Be2", 4], ["B2", 6], ["C2", 8], ["N2+", 9], ["N2", 10], ["O2+", 11], ["O2", 12], ["O2-", 13], ["O2^2-", 14], ["F2", 14], ["Ne2", 16]];
  var ORB = { s1: ["σ₁ₛ", 1, 1], x1: ["σ*₁ₛ", 1, -1], s2s: ["σ₂ₛ", 1, 1], s2sx: ["σ*₂ₛ", 1, -1], s2p: ["σ₂ₚ", 1, 1], p2p: ["π₂ₚ", 2, 1], p2px: ["π*₂ₚ", 2, -1], s2px: ["σ*₂ₚ", 1, -1] };
  function levels(sp) { return /^H/.test(sp) ? ["s1", "x1"] : /^(O|F|Ne)/.test(sp) ? ["s2s", "s2sx", "s2p", "p2p", "p2px", "s2px"] : ["s2s", "s2sx", "p2p", "s2p", "p2px", "s2px"]; }
  function fill(sp, n) { var o = {}; levels(sp).forEach(function (l) { var c = ORB[l][1], a = new Array(c).fill(0); for (var r = 0; r < 2; r++) for (var i = 0; i < c; i++) if (n > 0) { a[i]++; n--; } o[l] = a; }); return o; }
  function tally(sp, n) { var o = fill(sp, n), b = 0, a = 0, u = 0; levels(sp).forEach(function (l) { o[l].forEach(function (x) { if (ORB[l][2] > 0) b += x; else a += x; if (x === 1) u++; }); }); return { b: b, a: a, bo: (b - a) / 2, u: u }; }
  function sname(s) { return ft(s.indexOf("^") < 0 && /[+-]$/.test(s) ? s.slice(0, -1) + "^" + s.slice(-1) : s); }
  var FACT = { "H2+": "Measured: 105 pm, about 255 kJ/mol. One electron is enough for half a bond.", H2: "Measured: 74 pm, 436 kJ/mol.", "He2+": "Measured: 108 pm, about 230 kJ/mol. This ion exists, although He₂ does not form a stable molecule.", He2: "The bond order is 0, so there is no stable He₂ molecule.", Li2: "Measured: 267 pm, about 105 kJ/mol. A long, weak bond.", Be2: "The bond order is 0. Be₂ is held together only very weakly.", B2: "Measured: 159 pm, about 290 kJ/mol. B₂ is paramagnetic, which tells us that π₂ₚ is below σ₂ₚ here.", C2: "Measured: 124 pm, about 620 kJ/mol.", "N2+": "Measured: 112 pm. Losing a bonding electron makes the bond longer than in N₂ (110 pm).", N2: "Measured: 110 pm, about 945 kJ/mol. One of the strongest bonds known.", "O2+": "Measured: 112 pm. Losing an antibonding electron makes the bond shorter than in O₂ (121 pm).", O2: "Measured: 121 pm, about 500 kJ/mol. Two unpaired electrons, so liquid O₂ sticks to a magnet.", "O2-": "Measured: about 135 pm. This is the superoxide ion.", "O2^2-": "Measured: about 149 pm. This is the peroxide ion, with a single bond.", F2: "Measured: 141 pm, about 160 kJ/mol. A weak single bond.", Ne2: "The bond order is 0, so there is no stable Ne₂ molecule." };
  function mo() {
    var S = shell("7.7", "Fill the molecular orbitals", "Choose a molecule or ion. Then add its valence electrons, one at a time, by pressing the orbital boxes."), st = new Stage("3D molecular orbital"), sp = "O2", n = 12, put = 0, occ, look = "p2px", msg = live(), dia = el("div", "mo"), ans = el("div", "moask"), solved = {};
    var todo = steps(["<b>Count</b> the valence electrons.", "<b>Fill</b> the orbitals from the bottom up.", "<b>Calculate</b> the bond order.", "<b>Count</b> the unpaired electrons."]);
    var sel = el("select"), sl = el("label", "sel", "Molecule or ion "); sel.innerHTML = SP.map(function (q) { return '<option value="' + q[0] + '"' + (q[0] === sp ? " selected" : "") + ">" + sname(q[0]) + "</option>"; }).join(""); sl.appendChild(sel); sel.addEventListener("change", function () { sp = sel.value; n = SP.filter(function (q) { return q[0] === sp; })[0][1]; start(); });
    var pickL = el("p", "molook"); S.L.appendChild(dia); S.L.appendChild(pickL); st.box.className = "stage low"; S.L.appendChild(st.box); [sl, todo.e, ans, msg].forEach(function (e) { S.R.appendChild(e); });
    function lv() { return levels(sp); }
    function empty() { occ = {}; lv().forEach(function (l) { occ[l] = new Array(ORB[l][1]).fill(0); }); put = 0; }
    function start() { empty(); todo.reset(); solved = {}; msg.innerHTML = ""; look = /^H/.test(sp) ? "s1" : /^(O|F|Ne)/.test(sp) ? "p2px" : "p2p"; ask(); draw(); pic(); }
    function drop(l, i) {
      if (!solved.count) { msg.innerHTML = "<p>First type how many valence electrons " + sname(sp) + " has.</p>"; return; }
      if (put >= n) { msg.innerHTML = "<p>All " + n + " electrons are placed. Go on to the bond order.</p>"; return; }
      var L = lv(), lo = L.filter(function (q) { return occ[q].some(function (x) { return x < 2; }); })[0];
      if (occ[l][i] === 2) { msg.innerHTML = "<p>That orbital is full. An orbital holds at most two electrons, with opposite spins.</p>"; return; }
      if (L.indexOf(l) > L.indexOf(lo)) { msg.innerHTML = "<p>Not yet. Fill the lowest energy first: " + ORB[lo][0] + " still has room.</p>"; return; }
      if (occ[l][i] === 1 && occ[l].some(function (x) { return x === 0; })) { msg.innerHTML = "<p>These two orbitals have the same energy. Put one electron in each before you pair them.</p>"; return; }
      occ[l][i]++; put++; look = l; msg.innerHTML = "<p>" + put + " of " + n + " electrons placed.</p>"; if (put === n) { todo.done(1); solved.fill = 1; msg.innerHTML = "<p>All " + n + " electrons are placed. Now calculate the bond order.</p>"; ask(true); } draw(l, i); pic();
    }
    function draw(fl, fi) {
      dia.innerHTML = ""; dia.appendChild(el("div", "axis", "<span>Energy</span>")); var g = el("div", "lv"); dia.appendChild(g);
      lv().slice().reverse().forEach(function (l) {
        var r = el("div", "lr " + (ORB[l][2] > 0 ? "bon" : "ant")), nm = btn("nm", ORB[l][0], function () { look = l; draw(); pic(); }); nm.setAttribute("aria-label", "Show a picture of " + ORB[l][0] + ", " + (ORB[l][2] > 0 ? "bonding" : "antibonding")); nm.setAttribute("aria-pressed", String(look === l)); r.appendChild(nm);
        var bx = el("div", "bx"); occ[l].forEach(function (x, i) { var b = btn("orb", "<span>" + (x > 0 ? "↑" : "") + (x > 1 ? "↓" : "") + "</span>", function () { drop(l, i); }); b.setAttribute("aria-label", ORB[l][0] + (occ[l].length > 1 ? ", orbital " + (i + 1) + " of 2" : "") + ", " + x + " electron" + (x === 1 ? "" : "s") + ". Add one."); bx.appendChild(b); if (l === fl && i === fi) setTimeout(function () { b.focus({ preventScroll: true }); }, 0); }); r.appendChild(bx);
        r.appendChild(el("span", "ty", ORB[l][2] > 0 ? "bonding" : "antibonding")); g.appendChild(r);
      });
    }
    function field(id, lab, ok, good, bad) {
      var w = el("div", "askr"), i = el("input"), l = el("label", null, lab + " "), b = btn("btn", "Check"); i.type = "text"; i.inputMode = "decimal"; i.autocomplete = "off"; l.appendChild(i); w.appendChild(l); w.appendChild(b);
      function go() { var v = i.value.trim().replace(",", ".").replace("½", ".5").replace(/^(\d+)\/(\d+)$/, function (m, a, c) { return a / c; }); if (v === "" || !isFinite(v)) { msg.innerHTML = "<p>Type a number.</p>"; return; } if (Math.abs(Number(v) - ok) < 0.01) { solved[id] = 1; msg.innerHTML = "<p>" + good + "</p>"; ask(true); } else msg.innerHTML = "<p><b>Not yet.</b> " + bad + "</p>"; }
      b.addEventListener("click", go); i.addEventListener("keydown", function (e) { if (e.key === "Enter") go(); }); w.inp = i; return w;
    }
    function ask(focus) {
      ans.innerHTML = ""; var t = tally(sp, n), w = null, e = sp.replace(/2.*$/, ""), v = { H: 1, He: 2, Li: 1, Be: 2, B: 3, C: 4, N: 5, O: 6, F: 7, Ne: 8 }[e];
      if (solved.count) todo.done(0); if (solved.bo) todo.done(2); if (solved.un) todo.done(3);
      if (!solved.count) w = field("count", "Valence electrons in " + sname(sp) + ":", n, "Right: " + n + ". Now press the orbital boxes to place them.", "Each " + e + " atom has " + v + " valence electron" + (v > 1 ? "s" : "") + ". Double that" + (/\+$/.test(sp) ? ", then take one away for the + charge." : /2-$/.test(sp) && sp.indexOf("^") > 0 ? ", then add two for the 2− charge." : /-$/.test(sp) ? ", then add one for the − charge." : "."));
      else if (!solved.fill) { ans.appendChild(btn("btn ghost", "Fill the rest for me", function () { occ = fill(sp, n); put = n; solved.fill = 1; todo.done(1); draw(); msg.innerHTML = "<p>All " + n + " electrons are placed. Now calculate the bond order.</p>"; ask(true); })); }
      else if (!solved.bo) w = field("bo", "Bond order:", t.bo, "Right: (" + t.b + " − " + t.a + ")/2 = " + t.bo + ". Now count the unpaired electrons.", "Count the electrons in bonding orbitals, subtract the ones in antibonding (*) orbitals, and divide by 2.");
      else if (!solved.un) w = field("un", "Unpaired electrons:", t.u, "Right: " + t.u + ", so " + sname(sp) + " would be " + (t.u ? "<b>paramagnetic</b> (attracted to a magnet)." : "<b>diamagnetic</b> (not attracted to a magnet).") + " " + FACT[sp], "Look for boxes with a single arrow.");
      else ans.appendChild(btn("btn ghost", "Start this one over", start)); if (w) { ans.appendChild(w); if (focus) w.inp.focus({ preventScroll: true }); }
    }
    function pic() {
      var H = /^H/.test(sp), src = H ? (look === "s1" ? "H2_s" : "H2_sx") : (/^(O|F|Ne)/.test(sp) || look === "s2px" ? "O2_" : "N2_") + look, O = D.surf.orb[src], s = G.scene(H ? 2.0 : look === "s2px" ? 2.15 : 1.75), A = O.atoms, bond2 = ORB[look][1] === 2, who = src.slice(0, 2);
      A.forEach(function (a) { s.op.sphere(a.slice(1), 0.16, H ? "#5B6B80" : COL[a[0]]); }); s.op.stick(A[0].slice(1), A[1].slice(1), 0.035, BOND); s.tr.push({ m: G.surface(O.s, G.phase(PLUS, MINUS)), a: 0.68 }); st.look(-16, 20, 0);
      st.set(s, "Computed shape of the " + ORB[look][0] + " orbital, " + (ORB[look][2] > 0 ? "with electron density between the nuclei." : "with a node between the nuclei."));
      pickL.innerHTML = "<b>" + ORB[look][0] + "</b>: " + (ORB[look][2] > 0 ? "bonding" : "antibonding, with a node between the nuclei") + (bond2 ? ". The second one is the same shape, turned 90°" : "") + ". Computed for " + ft(who) + ".";
    }
    start();
    S.cap("Press an orbital's name to see its shape. The two colors are the two signs of the wave. Shapes computed with B3LYP. Levels are evenly spaced here for clarity and are not to scale."); return S.f;
  }

  // ==================================================== 7.8 benzene
  function deloc() {
    var S = shell("7.8", "Where are benzene's π electrons?", "Compare the two Lewis structures of benzene with the computed molecule."), st = new Stage("3D model of benzene"), k = "A", seen = {}, rd = live();
    var todo = steps(["Look at <b>structure 1</b>, with three double bonds.", "Look at <b>structure 2</b>. Which bonds moved?", "Show the <b>real molecule</b>. Are any two C–C bonds different?", "Look at all three <b>π orbitals</b>. Each one holds two electrons."]);
    var c = choices("Lewis structures", [["A", "Structure 1"], ["B", "Structure 2"]], go), c2 = choices("Computed", [["R", "Real molecule"], ["1", "π orbital 1"], ["2", "π orbital 2"], ["3", "π orbital 3"]], go);
    S.L.appendChild(st.box); S.L.appendChild(key([[PLUS, "+ side of the wave"], [MINUS, "− side of the wave"]])); [todo.e, c.e, c2.e, rd].forEach(function (e) { S.R.appendChild(e); });
    function go(v) { k = v; show(); }
    function show() {
      c.set(k); c2.set(k); var A = D.surf.orb.bz1.atoms, s = G.scene(3.25), lew = k === "A" || k === "B", nb = near(A), cc = nb.filter(function (b) { return A[b[0]][0] === "C" && A[b[1]][0] === "C"; });
      molecule(s, A, nb.map(function (b) { var i = b[0], j = b[1]; if (A[i][0] !== "C" || A[j][0] !== "C") return [i, j, 1]; if (!lew) return [i, j, 1.5]; var m = Math.min(i, j), w = (i === 0 && j === 5) || (i === 5 && j === 0) ? 5 : m; return [i, j, w % 2 === (k === "A" ? 0 : 1) ? 2 : 1]; }), 0.85);
      if (!lew && k !== "R") s.tr.push({ m: G.surface(D.surf.orb["bz" + k].s, G.phase(PLUS, MINUS)), a: 0.62 });
      if (k === "R") cc.forEach(function (b, i) { if (i % 2 === 0) { var m = G.mul(G.add(A[b[0]].slice(1), A[b[1]].slice(1)), 0.5); s.labels.push({ p: G.mul(m, 1.42), t: "140 pm", c: "ang" }); } }); st.look(lew || k === "R" ? -35 : -58, 0, lew || k === "R" ? 0 : 12);
      st.set(s, { A: "Benzene ring drawn with alternating single and double bonds, structure 1.", B: "Benzene ring drawn with the single and double bonds in the other positions, structure 2.", R: "Computed benzene ring. All six carbon-carbon bonds are the same length, 140 picometers.", 1: "Lowest pi orbital of benzene: one ring-shaped lobe above the ring and one below.", 2: "Second pi orbital of benzene, with one node cutting across the ring.", 3: "Third pi orbital of benzene, with one node cutting across the ring in the other direction." }[k]);
      rd.innerHTML = "<p>" + { A: "Three C=C bonds and three C–C bonds. If this were the whole story, the ring would have three short bonds and three long ones.", B: "The same atoms, with every double bond moved by one place. Neither drawing is right by itself.", R: "All six C–C bonds are 140 pm, between a single bond (154 pm) and a double bond (134 pm). The average bond order is 1.5.", 1: "The lowest π orbital runs around the whole ring, above and below it. Its two electrons are shared by all six carbons.", 2: "This orbital also belongs to the whole ring. It has one extra node, so its energy is higher.", 3: "This one has the same energy as π orbital 2, with its node turned. Three orbitals with two electrons each make six delocalized π electrons." }[k] + "</p>";
      seen[k] = 1; todo.done(0); if (seen.B) todo.done(1); if (seen.R) todo.done(2); if (seen[1] && seen[2] && seen[3]) todo.done(3);
    }
    show();
    S.cap("Benzene and its π orbitals were computed with B3LYP, from John Picione's <i>Organic Chemistry Live Figures</i>."); return S.f;
  }
  return { arrowRoom: arrowRoom, near: near, RAD: RAD, levelNames: function (sp) { return levels(sp).map(function (l) { return ORB[l][0]; }).join(", "); }, shapes: shapes, polar: polar, imf: imf, vb: vb, hybrid: hybrid, multi: multi, mo: mo, deloc: deloc, fm: fm, ft: ft, steps: steps, tally: tally, fill: fill, SP: SP, sname: sname, el: el, btn: btn, COL: COL, D: D };
})();
