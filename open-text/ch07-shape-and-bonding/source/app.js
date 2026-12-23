(function () {
  "use strict";
  var L = JSON.parse(document.getElementById("lesson").textContent), F = Figures, el = F.el, btn = F.btn, $ = function (i) { return document.getElementById(i); }, all = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var one = (location.search.match(/[?&]part=([1-8])(&|$)/) || [])[1], KEY = "chm1045-open-text", G = L.page, BASE = location.protocol === "file:" ? "https://neogio73.github.io/CHM1045/open-text/ch07-shape-and-bonding/" : "../";
  function home(n) { return L.pages.filter(function (g) { return g.parts.indexOf("p" + n) >= 0; })[0]; }   // the page that holds section 7.n
  $("kick").textContent = L.course + " · " + L.chapter + ", Section" + (/–/.test(G.sections) ? "s " : " ") + G.sections; $("title").textContent = G.title; $("lede").textContent = G.lede;
  (function () { var k = L.pages.map(function (g) { return g.slug; }).indexOf(G.slug), a = L.pages[k - 1], b = L.pages[k + 1], h = function (g, t, c) { return g ? '<a class="' + c + '" href="' + BASE + g.slug + '/">' + t + g.sections + " " + g.short + "</a>" : "<span></span>"; }; $("booktop").innerHTML = '<a class="all" href="' + BASE + '">Chapter 7 contents</a>' + h(a, "Previous: ", "pv") + h(b, "Next: ", "nx"); $("bookend").innerHTML = h(a, "Previous: ", "btn ghost") + h(b, "Next: ", "btn"); })();
  var prefs = { interest: "book", level: "book" }; try { var sv = JSON.parse(localStorage.getItem(KEY) || "{}"); if (L.interests.some(function (x) { return x.id === sv.interest; })) prefs.interest = sv.interest; if (sv.level === "plain") prefs.level = "plain"; } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(prefs)); } catch (e) {} }
  L.interests.forEach(function (it) { var b = btn("chip", it.id === "book" ? "None" : it.label, function () { prefs.interest = it.id; save(); text(); }); b.setAttribute("data-interest", it.id); $("interests").appendChild(b); });
  all("[data-level]").forEach(function (b) { b.addEventListener("click", function () { prefs.level = b.getAttribute("data-level"); save(); text(); }); });

  // ---- tabs ----
  var tabs = all('[role="tab"]'), stop = function () {};
  function mode(m, focus) { stop(); tabs.forEach(function (t) { var on = t.id === "tab-" + m; t.setAttribute("aria-selected", String(on)); t.tabIndex = on ? 0 : -1; $(t.getAttribute("aria-controls")).hidden = !on; if (on && focus) t.focus(); }); try { var u = new URL(location.href); if (m === "read") u.searchParams.delete("tab"); else u.searchParams.set("tab", m); history.replaceState(null, "", u.pathname + u.search + u.hash); } catch (e) {} }
  tabs.forEach(function (t, i) { t.addEventListener("click", function () { mode(t.id.slice(4)); }); t.addEventListener("keydown", function (e) { var k = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key]; if (k == null) return; e.preventDefault(); mode(tabs[(k + tabs.length) % tabs.length].id.slice(4), true); }); });
  function go(id) { if (!$(id)) { location.href = BASE + home(id.slice(1)).slug + "/?part=" + id.slice(1); return; } mode("read"); var t = $(id), h = t.querySelector("h2"); h.tabIndex = -1; t.scrollIntoView({ block: "start" }); h.focus({ preventScroll: true }); }

  // ---- worked examples: one step at a time ----
  function calc(c) {   // full dimensional analysis; units on top and on the bottom are struck through in pairs
    var top = [{ v: c.start[0][0], u: c.start[0][1] }], bot = [{ v: c.start[1][0], u: c.start[1][1] }]; c.factors.forEach(function (f) { top.push({ v: f[0][0], u: f[0][1] }); bot.push({ v: f[1][0], u: f[1][1] }); });
    bot.forEach(function (b) { var t = top.filter(function (x) { return !x.x && x.u === b.u; })[0]; if (t) t.x = b.x = true; }); var q = function (o) { return o.v + ' <span class="' + (o.x ? "cut" : "") + '">' + o.u + (o.x ? '<span class="sr"> (cancels)</span>' : "") + "</span>"; };
    return '<div class="dim" tabindex="0" role="group" aria-label="Calculation setup">' + top.map(function (t, i) { return (i ? "<span>×</span>" : "") + '<span class="frac"><span class="top">' + q(t) + '</span><span class="sr"> over </span><span class="bot">' + q(bot[i]) + "</span></span>"; }).join("") + "<span>= <b>" + c.result + "</b></span></div>";
  }
  function worked(w) {
    var b = el("section", "worked"), o = el("ol", "steps"), n = 1, id = "w" + Math.random().toString(36).slice(2, 8), h = el("h3", null, w.title); h.id = id; b.setAttribute("aria-labelledby", id); b.appendChild(h);
    var li = w.steps.map(function (s, i) { var e = el("li", "", '<span class="num" aria-hidden="true">' + (i + 1) + '</span><div class="tx">' + (s.text ? s.text + calc(s.calc) : s) + "</div>"); o.appendChild(e); return e; }), bar = el("div", "bar"), nx = btn("btn", "Next step", function () { n++; sync(true); }), al = btn("btn ghost", "Show all", function () { n = li.length; sync(true); }), t = el("span", "note");
    [nx, al, t].forEach(function (e) { bar.appendChild(e); }); b.appendChild(o); b.appendChild(bar);
    function sync(f) { li.forEach(function (e, i) { e.hidden = i >= n; e.className = i < n - 1 || n === li.length ? "done" : "now"; }); nx.disabled = al.disabled = n >= li.length; t.textContent = "Step " + n + " of " + li.length; if (f) { li[n - 1].tabIndex = -1; li[n - 1].focus({ preventScroll: true }); } } sync(); return b;
  }
  function check(c) {
    var b = el("section", "check"), id = "c" + Math.random().toString(36).slice(2, 8), q = el("p", "q", c.q), g = el("div", "col"), fb = el("div", "fb"); b.appendChild(el("h3", null, "Check yourself")); q.id = id; b.appendChild(q); g.setAttribute("role", "group"); g.setAttribute("aria-labelledby", id); fb.setAttribute("aria-live", "polite");
    c.options.forEach(function (o) { var x = btn("opt", o.t, function () { all(".opt", g).forEach(function (y) { y.classList.remove("right", "wrong"); }); x.classList.add(o.ok ? "right" : "wrong"); fb.className = "fb " + (o.ok ? "ok" : "no"); fb.innerHTML = "<b>" + (o.ok ? "Correct." : "Not yet.") + "</b> " + o.fb; }); g.appendChild(x); }); b.appendChild(g); b.appendChild(fb); return b;
  }
  var TT = { shape: "find the shape", polar: "polar or nonpolar?", imf: "forces and boiling points", overlap: "describe the bond", hybrid: "name the hybrid orbitals", sigmapi: "count σ and π bonds", bondorder: "bond order and magnetism", deloc: "delocalized electrons" };
  var slots = []; if (L.parts.length < 2) $("toc").parentNode.hidden = true;
  L.parts.forEach(function (p, i) {
    var li = el("li"), a = el("a", null, "<b>" + p.section + "</b><span>" + p.short + "</span>"); a.href = "#" + p.id; a.addEventListener("click", function (e) { e.preventDefault(); go(p.id); }); li.appendChild(a); $("toc").appendChild(li);
    if (one && p.id !== "p" + one) return;
    var s = el("section", "part"), h = el("h2", null, '<span class="n">' + p.section + "</span>" + p.title), pr = el("div", "prose"), ex = el("div"); s.id = p.id; h.id = p.id + "h"; s.setAttribute("aria-labelledby", h.id); s.appendChild(h); s.appendChild(pr); s.appendChild(ex); slots.push([p, pr, ex]);
    p.visual.forEach(function (v) { var k = v.split(":"); s.appendChild(k[0] === "fig" ? F[k[1]]() : k[0] === "worked" ? worked(p.worked) : Drills.drill(k[1], TT[k[1]])); }); s.appendChild(check(p.check));
    if (one) { var nv = el("nav", "nextpart"); nv.setAttribute("aria-label", "Sections"); [[Number(one) - 1, "Back: "], [Number(one) + 1, "Next: "]].forEach(function (q) { var o = L.index[q[0] - 1]; if (!o) { nv.appendChild(el("span")); return; } var l = el("a", "btn ghost", q[1] + o[0] + " " + o[1]); l.href = BASE + home(q[0]).slug + "/?part=" + q[0]; nv.appendChild(l); }); s.appendChild(nv); }
    $("parts").appendChild(s);
  });
  function text() {
    all("[data-interest]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-interest") === prefs.interest)); }); all("[data-level]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-level") === prefs.level)); });
    var it = L.interests.filter(function (x) { return x.id === prefs.interest; })[0];
    slots.forEach(function (s) { s[1].innerHTML = s[0].text[prefs.level].replace("/*OZONE*/", OZONE); var x = s[0].examples[prefs.interest]; s[2].hidden = !x; s[2].className = "example"; s[2].innerHTML = x ? "<h3>Example: " + it.label + "</h3><p>" + x + "</p>" : ""; });
  }
  // ozone's two resonance structures, formal charges circled
  var OZONE = (function () {
    function o3(x, flip) {
      var c = [x + 90, 50], l = [x + 30, 100], r = [x + 150, 100], h = "", T = function (p, q) { return '<text x="' + p[0] + '" y="' + (p[1] + 8) + '" text-anchor="middle">' + q + "</text>"; }, dot = function (a, b) { return '<circle cx="' + a + '" cy="' + b + '" r="2.7"/>'; }, ch = function (a, b, q) { return '<circle cx="' + a + '" cy="' + b + '" r="8.5" fill="none" stroke="#13223D" stroke-width="1.8"/><text x="' + a + '" y="' + (b + 5) + '" text-anchor="middle" style="font-size:15px">' + q + "</text>"; };
      [[l, !flip, -1], [r, flip, 1]].forEach(function (q) { var p = q[0], dx = p[0] - c[0], dy = p[1] - c[1], n = Math.sqrt(dx * dx + dy * dy), ux = dx / n, uy = dy / n, px = -uy, py = ux; (q[1] ? [-3.6, 3.6] : [0]).forEach(function (k) { h += '<line x1="' + (c[0] + ux * 16 + px * k) + '" y1="' + (c[1] + uy * 16 + py * k) + '" x2="' + (p[0] - ux * 16 + px * k) + '" y2="' + (p[1] - uy * 16 + py * k) + '" stroke="#13223D" stroke-width="2.6"/>'; });
        h += dot(p[0] - 4.5, p[1] + 17) + dot(p[0] + 4.5, p[1] + 17) + dot(p[0] + q[2] * 17, p[1] - 4.5) + dot(p[0] + q[2] * 17, p[1] + 4.5); if (!q[1]) h += dot(p[0] - 4.5, p[1] - 15) + dot(p[0] + 4.5, p[1] - 15) + ch(p[0] + q[2] * 25, p[1] - 21, "−"); });
      return h + dot(c[0] - 4.5, c[1] - 15) + dot(c[0] + 4.5, c[1] - 15) + ch(c[0] + 25, c[1] - 12, "+") + T(c, "O") + T(l, "O") + T(r, "O");
    }
    return '<svg viewBox="0 0 470 134" aria-hidden="true" style="font:600 24px var(--sans);fill:#13223D">' + o3(8, false) + '<path d="M203 78H257M211 71l-9 7 9 7M249 71l9 7-9 7" fill="none" stroke="#13223D" stroke-width="2.4"/>' + o3(272, true) + "</svg>";
  })();

  // ---- narration: a recording that matches the text, or the device's own voice ----
  var synth = window.speechSynthesis || null, voices = [], REC = JSON.parse($("audio-ok").textContent), have = Object.keys(REC).length > 0, clip = null; function lv() { voices = synth.getVoices().filter(function (v) { return /^en(-|_|$)/i.test(v.lang); }); } if (synth) { lv(); if ("onvoiceschanged" in synth) synth.onvoiceschanged = lv; }
  function speak(t, who, done) { if (!synth) { if (done) done(); return; } var u = new SpeechSynthesisUtterance(t), v = voices[Math.min(who === "S" ? 1 : 0, voices.length - 1)]; if (v) u.voice = v; u.rate = who === "S" ? 1.04 : 0.97; u.pitch = who === "S" ? 1.15 : 0.92; u.onend = function () { if (done) done(); }; synth.speak(u); }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function play(id, t, who, done) { if (!REC[id]) return speak(t, who, done); var a = new Audio("audio/" + id + ".mp3"), fell = false, back = function () { if (fell || clip !== a) return; fell = true; speak(t, who, done); }; clip = a; a.addEventListener("ended", function () { if (clip === a) { clip = null; if (done) done(); } }); a.addEventListener("error", back); var p = a.play(); if (p && p.catch) p.catch(back); }

  // ---- slides ----
  var si = 0, sn = $("snote"), VN = have ? "Narration is recorded." : synth ? "Reading aloud uses your device's own voice." : "";
  function norm(s) { return String(s).toLowerCase().replace(/²/g, "2").replace(/³/g, "3").replace(/[\s\-–]/g, "").replace(/^the/, ""); }
  function slide() { var s = L.slides[si], k = 0; $("slide").innerHTML = '<p class="count">Slide ' + (si + 1) + " of " + L.slides.length + "</p><h2>" + s.title + '</h2><p class="sb">' + s.body.replace(/\{\{([^}]+)\}\}/g, function (m, a) { return '<input type="text" autocomplete="off" class="blank" aria-label="Blank ' + (++k) + '" data-a="' + a + '">'; }) + "</p>"; $("sprev").disabled = !si; $("snext").disabled = si === L.slides.length - 1; sn.textContent = "Fill in the blanks, then check. " + VN; }
  $("sprev").addEventListener("click", function () { stop(); si--; slide(); }); $("snext").addEventListener("click", function () { stop(); si++; slide(); });
  $("scheck").addEventListener("click", function () { var b = all(".blank", $("slide")), r = 0; b.forEach(function (x) { var ok = x.dataset.a.split("|").some(function (a) { return norm(a) === norm(x.value); }); if (ok) r++; x.classList.toggle("good", ok); x.classList.toggle("bad", !ok); x.setAttribute("aria-invalid", String(!ok)); }); sn.textContent = r + " of " + b.length + " blanks are right." + (r < b.length ? " The ones with a red line need another try." : ""); });
  $("sshow").addEventListener("click", function () { all(".blank", $("slide")).forEach(function (x) { x.value = x.dataset.a.split("|")[0]; x.classList.add("good"); x.classList.remove("bad"); x.removeAttribute("aria-invalid"); }); sn.textContent = "Answers shown."; });
  $("ssay").addEventListener("click", function () { stop(); play("s" + pad(si + 1), L.slides[si].say, "T"); });

  // ---- conversation ----
  var ln = L.dialogue.map(function (d, i) { var li = el("li", d.who), b = btn("", "<b>" + (d.who === "T" ? "Professor" : "Student") + "</b><span>" + d.text + "</span>", function () { from(i); }); li.appendChild(b); $("lines").appendChild(li); return li; }), run = 0;
  function mark(i) { ln.forEach(function (x, k) { x.classList.toggle("on", k === i); }); if (ln[i]) ln[i].scrollIntoView({ block: "nearest" }); }
  function from(i) { if (!synth && !have) return; stop(); var me = ++run; (function nx(k) { if (me !== run) return; if (k >= L.dialogue.length) { mark(-1); return; } mark(k); play("d" + pad(k + 1), L.dialogue[k].text, L.dialogue[k].who, function () { nx(k + 1); }); })(i); }
  stop = function () { run++; if (clip) { var c = clip; clip = null; c.pause(); } if (synth) synth.cancel(); mark(-1); };
  $("lplay").addEventListener("click", function () { from(0); }); $("lstop").addEventListener("click", function () { stop(); }); if (!synth && !have) { $("lplay").disabled = $("ssay").disabled = true; $("lnote").textContent = "This browser has no built-in voice, so read the conversation below."; }

  // ---- mind map ----
  function link(n) { var a = el("a", null, n.label); a.href = "#" + n.part; a.addEventListener("click", function (e) { e.preventDefault(); go(n.part); }); return a; }
  $("maptop").textContent = L.mindmap.label; L.mindmap.children.forEach(function (c) { var li = el("li"), h = el("h2"), u = el("ul"); h.appendChild(link(c)); li.appendChild(h); c.children.forEach(function (k) { var i = el("li"); i.appendChild(link(k)); u.appendChild(i); }); li.appendChild(u); $("map").appendChild(li); });

  // ---- quiz ----
  var got = {};
  function score() { var n = Object.keys(got).length, r = Object.keys(got).filter(function (k) { return got[k]; }).length; $("score").textContent = n ? r + " right of " + n + " answered" + (n === L.quiz.length ? ". Finished." : ".") : L.quiz.length + " questions. Your first answer counts. Nothing is sent to your instructor."; }
  function quiz() {
    got = {}; var h = $("quiz"); h.innerHTML = ""; L.quiz.forEach(function (q, i) {
      var li = el("li"), id = "q" + i, p = el("p", "q", i + 1 + ". " + q.q), g = el("div", "col"), fb = el("div", "fb"); p.id = id; g.setAttribute("role", "group"); g.setAttribute("aria-labelledby", id); fb.setAttribute("aria-live", "polite"); var bs = q.options.map(function (o, j) { var b = btn("opt", o, function () { if (i in got) return; got[i] = j === q.a; b.classList.add(got[i] ? "right" : "wrong"); if (!got[i]) bs[q.a].classList.add("right"); bs.forEach(function (x) { x.setAttribute("aria-disabled", "true"); }); var pt = L.parts.filter(function (x) { return x.id === q.part; })[0]; fb.className = "fb " + (got[i] ? "ok" : "no"); fb.innerHTML = "<b>" + (got[i] ? "Correct." : "Not this time.") + "</b> " + (got[i] ? "" : "The answer is " + q.options[q.a].replace(/\.$/, "") + ". ") + q.why + " "; var a = el("a", null, "Review " + pt.section + " " + pt.short); a.href = "#" + pt.id; a.addEventListener("click", function (e) { e.preventDefault(); go(pt.id); }); fb.appendChild(a); score(); }); g.appendChild(b); return b; });
      li.appendChild(p); li.appendChild(g); li.appendChild(fb); h.appendChild(li); }); score();
  }
  $("qreset").addEventListener("click", function () { quiz(); $("score").scrollIntoView({ block: "nearest" }); });
  $("printquiz").innerHTML = "<h2>Quiz: " + G.title + "</h2><ol>" + L.quiz.map(function (q) { return "<li>" + q.q + "<br>" + q.options.map(function (o, j) { return "ABCD"[j] + ". " + o; }).join("<br>") + "</li>"; }).join("") + '</ol><div class="key2"><h2>Answer key</h2><ol>' + L.quiz.map(function (q) { return "<li><b>" + "ABCD"[q.a] + ".</b> " + q.why + "</li>"; }).join("") + "</ol></div>";
  $("printbtn").addEventListener("click", function () { window.print(); }); if (location.protocol === "file:") $("dl").hidden = true;

  text(); slide(); quiz(); var t0 = (location.search.match(/[?&]tab=(read|slides|listen|map|quiz)/) || [])[1]; mode(one ? "read" : t0 || "read"); if (!one && /^#p[1-8]$/.test(location.hash) && $(location.hash.slice(1))) go(location.hash.slice(1));
  // when this page is inside a course page, tell that page how tall it is
  if (window.parent !== window && window.ResizeObserver) { var lh = 0; new ResizeObserver(function () { var h = Math.ceil(document.body.getBoundingClientRect().height); if (h !== lh) { lh = h; window.parent.postMessage({ type: "live-figure-height", height: h }, "*"); window.parent.postMessage(JSON.stringify({ subject: "lti.frameResize", height: h + 10 }), "*"); } }).observe(document.body); }
})();
