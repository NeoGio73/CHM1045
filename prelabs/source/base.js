/* Shared pieces for the prelab pages: controls, practice problems, sorting, quizzes, graphs and glassware drawings. */
var PRE = (function () {
  'use strict';
  var P = { practices: [], quizzes: [], sorts: [] };
  var $ = P.$ = function (id) { return typeof id === 'string' ? document.getElementById(id) : id; };
  P.reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  P.html = function (s) { return MK.expand(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>'); };
  P.rand = function (a, b) { return a + Math.random() * (b - a); };
  P.pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };
  P.shuffle = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  P.fx = function (v, d) { return (v * (1 + 1e-12)).toFixed(d).replace('-', '−'); };
  // n significant figures, as text the notation understands (1.23e-4 for very small or large numbers)
  P.sig = function (v, n) {
    if (v === 0) return '0'; v *= 1 + 1e-12;
    var e = Number(Math.abs(v).toExponential(n - 1).split('e')[1]), s;
    if (e < -3 || e >= Math.max(n, 5)) { s = v.toExponential(n - 1).split('e'); return s[0] + 'e' + Number(s[1]); }
    return v.toPrecision(n).indexOf('e') >= 0 ? String(Math.round(v)) : v.toPrecision(n);
  };
  P.show = function (v, n) { return MK.num(P.sig(v, n)).replace(/^-/, '−'); };
  P.read = function (raw) {
    var s = String(raw).trim().replace(/,/g, '').replace(/[−–]/g, '-').replace(/\s*[x×*]\s*10\s*\^?\s*/i, 'e');
    var m = s.match(/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?/i); return m ? Number(m[0]) : NaN;
  };
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  P.el = el;

  /* ---- Controls ---- */
  P.range = function (host, o, cb) {
    var id = host + '-r', box = $(host); box.className = 'ctl';
    box.innerHTML = '<label for="' + id + '"><span>' + P.html(o.label) + '</span><output id="' + id + 'o" for="' + id + '"></output></label><input type="range" id="' + id + '" min="' + o.min + '" max="' + o.max + '" step="' + o.step + '" value="' + o.value + '">';
    var r = $(id), show = function () { var t = o.fmt ? o.fmt(+r.value) : r.value; $(id + 'o').innerHTML = MK.num(String(t)); r.setAttribute('aria-valuetext', MK.words(String(t))); };
    r.addEventListener('input', function () { show(); cb(+r.value); }); show();
    return { get value() { return +r.value; }, set: function (v) { r.value = v; show(); cb(+r.value); }, el: r };
  };
  P.choice = function (host, o, cb) {
    var box = $(host), cur = o.value;
    box.innerHTML = '<p class="seg-label" id="' + host + '-l">' + P.html(o.label) + '</p><div class="seg" role="group" aria-labelledby="' + host + '-l">' + o.options.map(function (x) { return '<button type="button" data-v="' + x[0] + '" aria-pressed="' + (String(x[0]) === String(cur)) + '">' + P.html(x[1]) + '</button>'; }).join('') + '</div>';
    box.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; cur = b.dataset.v; box.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); cb(cur); });
    return { get value() { return cur; } };
  };
  P.on = function (id, f) { $(id).addEventListener('click', f); };

  /* ---- Practice: ask, boxes to fill in, worked answer, new numbers ----
     make() returns {ask, fields:[{label, unit, ans, sf|dp, tol, slips:[[value, message]]}], work} */
  P.practice = function (host, title, make) {
    var box = $(host), S; box.className = 'practice';
    box.innerHTML = '<h3><span class="tag">Practice</span> <span>' + P.html(title.replace(/^Practice: (.)/, function (m, x) { return x.toUpperCase(); })) + '</span></h3><div class="ask" id="' + host + '-a"></div><form id="' + host + '-f" novalidate autocomplete="off"></form><p class="say" id="' + host + '-s" role="status"></p><div class="shown" id="' + host + '-w" hidden></div>';
    function shown(f) { return f.text || (f.dp != null ? P.fx(f.ans, f.dp) : P.show(f.ans, f.sf || 3)); }
    function fresh() {
      S = make(); P.practices[ix].S = S; $(host + '-a').innerHTML = P.html(S.ask); $(host + '-w').hidden = true; $(host + '-s').innerHTML = '';
      $(host + '-f').innerHTML = S.fields.map(function (f, i) {
        var id = host + '-i' + i;
        if (f.opts) return '<div class="entry-row"><label for="' + id + '">' + P.html(f.label) + '</label><select id="' + id + '"><option value="">Choose</option>' + f.opts.map(function (o) { return '<option value="' + o + '">' + o + '</option>'; }).join('') + '</select><p class="msg-inline" id="' + id + 'm"></p></div>';
        return '<div class="entry-row"><label for="' + id + '">' + P.html(f.label) + '</label><input type="text" id="' + id + '" inputmode="text" spellcheck="false" aria-describedby="' + id + 'u ' + id + 'm"><span class="unit" id="' + id + 'u">' + P.html(f.unit || '') + '</span><p class="msg-inline" id="' + id + 'm"></p></div>';
      }).join('') + '<div class="buttons"><button class="main" type="submit">Check</button><button type="button" data-a="work">Show the work</button><button type="button" data-a="new">New numbers</button></div>';
    }
    function check() {
      var right = 0, empty = 0;
      S.fields.forEach(function (f, i) {
        var inp = $(host + '-i' + i), msg = $(host + '-i' + i + 'm'), v, ok, m = '';
        inp.removeAttribute('data-state'); inp.removeAttribute('aria-invalid'); msg.textContent = ''; msg.removeAttribute('data-kind');
        if (String(inp.value).trim() === '') { empty++; return; }
        if (f.opts) { ok = inp.value === f.ans; m = ok ? '' : (f.hint || 'Not that one.'); }
        else {
          v = P.read(inp.value);
          if (isNaN(v)) { msg.textContent = 'Enter a number, such as 0.0250 or 2.5e-2.'; empty++; return; }
          var tol = f.tol != null ? f.tol : f.dp != null ? 0.51 * Math.pow(10, -f.dp) : Math.abs(f.ans) * 0.01;
          ok = Math.abs(v - f.ans) <= tol + 1e-12;
          if (!ok) {
            (f.slips || []).some(function (s) { if (isFinite(s[0]) && Math.abs(s[0] - f.ans) > tol && Math.abs(v - s[0]) <= Math.max(tol, Math.abs(s[0]) * 0.006)) { m = s[1]; return true; } return false; });
            if (!m && f.ans && Math.abs(v + f.ans) <= tol) m = 'The number is right. Check the sign.';
            if (!m && f.ans && v / f.ans > 0) { var g = Math.log10(v / f.ans); if (Math.abs(g - Math.round(g)) < 0.004 && Math.round(g) !== 0) m = 'The digits are right, but the decimal point is in the wrong place. Check the units.'; }
            if (!m && Math.abs(v - f.ans) <= 3 * tol) m = 'Close. Keep extra digits until the last step.';
            if (!m) m = f.hint || 'Not yet. Try the setup again.';
          }
        }
        inp.setAttribute('data-state', ok ? 'right' : 'wrong');
        if (ok) { right++; msg.setAttribute('data-kind', 'ok'); msg.innerHTML = f.opts ? 'Right.' : 'Right: ' + shown(f) + (f.unit ? '&nbsp;' + P.html(f.unit) : '') + '.'; } else { inp.setAttribute('aria-invalid', 'true'); msg.innerHTML = P.html(m); }
      });
      $(host + '-s').innerHTML = right === S.fields.length ? '<b class="right">All correct.</b> ' + (S.done ? P.html(S.done) : 'Try it again with new numbers.') : empty === S.fields.length ? 'Fill in the boxes, then check.' : right + ' of ' + S.fields.length + ' right so far.';
    }
    var ix = P.practices.push({ host: host }) - 1;
    $(host + '-f').addEventListener('submit', function (e) { e.preventDefault(); check(); });
    $(host + '-f').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-a]'); if (!b) return;
      if (b.dataset.a === 'new') { fresh(); var n = $(host + '-i0'); if (n) n.focus(); }
      else { var w = $(host + '-w'); w.innerHTML = '<p><strong>The work</strong></p>' + P.html(S.work); w.hidden = false; }
    });
    fresh();
  };
  P.steps = function (list) { return list.map(function (x) { return '<p class="da-label">' + x[0] + '</p>' + (x[1] || '').replace(/<p class="sub">((?:(?!<\/p>)[\s\S])*) = ((?:(?!<\/p>| = |<strong|<span)[\s\S])+)<\/p>/g, '<p class="sub">$1 = <span class="ans">$2</span></p>'); }).join(''); };
  // true on a phone; f runs again when the page crosses that width
  var small = window.matchMedia('(max-width: 620px)');
  P.narrow = function () { return small.matches; };
  P.onsize = function (f) { if (small.addEventListener) small.addEventListener('change', f); };

  /* ---- Sort each item into a group: items [text, answer, why] ---- */
  P.sort = function (host, o) {
    var box = $(host), items; P.sorts.push({ host: host, o: o });
    function draw() {
      items = P.shuffle(o.items).slice(0, o.show || o.items.length);
      box.innerHTML = '<ul class="sortlist">' + items.map(function (it, i) { return '<li><span class="what" id="' + host + '-q' + i + '">' + P.html(it[0]) + '</span><div class="opts" role="group" aria-labelledby="' + host + '-q' + i + '" data-i="' + i + '">' + o.groups.map(function (g) { return '<button type="button" data-g="' + g[0] + '">' + P.html(g[1]) + '</button>'; }).join('') + '</div><p class="fb" role="status"></p></li>'; }).join('') + '</ul>' + (o.show && o.show < o.items.length ? '<div class="buttons"><button type="button" data-more="1">New set</button></div>' : '');
    }
    box.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return; if (b.dataset.more) { draw(); return; }
      var grp = b.parentNode, it = items[grp.dataset.i], ok = b.dataset.g === it[1];
      b.setAttribute('data-state', ok ? 'right' : 'wrong');
      if (ok) grp.querySelectorAll('button').forEach(function (x) { x.disabled = x !== b; });
      grp.nextSibling.innerHTML = ok ? '<b class="right">Right.</b> ' + P.html(it[2]) : '<b class="wrong">Not quite.</b> ' + P.html(o.nudge || 'Try another.');
    });
    draw();
  };

  /* ---- Quiz: [question, [options], index of the answer, [why for each]] ---- */
  P.quiz = function (list) {
    var done = 0, first = 0; P.quizzes = list;
    list.forEach(function (Q, k) {
      var li = el('li', 'q'), tried = false; li.innerHTML = '<p class="q-text" id="q' + k + '">' + P.html(Q[0]) + '</p><div class="options" role="group" aria-labelledby="q' + k + '"></div><p class="feedback" role="status"></p>';
      var opt = li.querySelector('.options'), fb = li.querySelector('.feedback');
      P.shuffle(Q[1].map(function (t, i) { return i; })).forEach(function (i) {
        var b = el('button', '', P.html(Q[1][i])); b.type = 'button'; b.dataset.i = i;
        b.addEventListener('click', function () {
          var ok = i === Q[2]; b.setAttribute('data-state', ok ? 'right' : 'wrong'); fb.innerHTML = '<b class="' + (ok ? 'right">Right.' : 'wrong">Not quite.') + '</b> ' + P.html(Q[3][i]);
          if (ok) { opt.querySelectorAll('button').forEach(function (x) { x.disabled = x !== b; }); done++; if (!tried) first++; if (done === list.length) $('score').textContent = 'Done. You got ' + first + ' of ' + list.length + ' on the first try.'; }
          tried = true;
        }); opt.appendChild(b);
      });
      $('quiz').appendChild(li);
    });
  };

  /* ---- Drawing ---- */
  P.svg = function (host, w, h, alt, inner) { $(host).innerHTML = '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + alt.replace(/"/g, '&quot;') + '">' + inner + '</svg>'; };
  var G = P.G = {}, GL = '#5b7391', WA = '#d5e9f8';
  function a(o) { return Object.keys(o).map(function (k) { return ' ' + k + '="' + o[k] + '"'; }).join(''); }
  G.path = function (d, o) { return '<path d="' + d + '"' + a(o || {}) + '/>'; };
  G.rect = function (x, y, w, h, o) { return '<rect x="' + x + '" y="' + y + '" width="' + Math.max(0, w) + '" height="' + Math.max(0, h) + '"' + a(o || {}) + '/>'; };
  G.line = function (x1, y1, x2, y2, o) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"' + a(o || { stroke: GL, 'stroke-width': 2 }) + '/>'; };
  G.circle = function (x, y, r, o) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '"' + a(o || {}) + '/>'; };
  // Text that may hold ^{..} and _{..}
  G.text = function (x, y, t, o) {
    o = o || {}; var cls = o.c || 'lab-t', back = 0; t = String(t).replace(/_\{([^}]*)\}|\^\{([^}]*)\}/g, function (m, s, p) { return '\u0001' + (s != null ? 's' : 'p') + (s != null ? s : p) + '\u0002'; });
    var out = t.split(/(\u0001[\s\S]*?\u0002)/).map(function (z) { var d = 0; if (z.charAt(0) === '\u0001') { d = z.charAt(1) === 's' ? 4 : -5; z = '<tspan dy="' + (d - back) + '" font-size="75%">' + z.slice(2, -1) + '</tspan>'; } else if (z && back) z = '<tspan dy="' + (-back) + '">' + z + '</tspan>'; if (z) back = d; return z; }).join('');
    return '<text x="' + x + '" y="' + y + '" class="' + cls + '" text-anchor="' + (o.a || 'middle') + '"' + (o.f ? ' style="fill:' + o.f + '"' : '') + (o.r ? ' transform="rotate(' + o.r + ' ' + x + ' ' + y + ')"' : '') + '>' + out + '</text>';
  };
  G.arrow = function (x1, y1, x2, y2, col) { var t = Math.atan2(y2 - y1, x2 - x1), c = col || '#8A4B00', p = function (d) { return (x2 - 9 * Math.cos(t + d)).toFixed(1) + ' ' + (y2 - 9 * Math.sin(t + d)).toFixed(1); }; return G.line(x1, y1, x2, y2, { stroke: c, 'stroke-width': 2.2 }) + G.path('M' + p(0.5) + ' L' + x2 + ' ' + y2 + ' L' + p(-0.5), { fill: 'none', stroke: c, 'stroke-width': 2.2, 'stroke-linejoin': 'round' }); };
  var glass = { fill: 'rgba(255,255,255,.35)', stroke: GL, 'stroke-width': 2.2, 'stroke-linejoin': 'round' };
  // Glassware. x is the center, y the base, f the filled fraction. The gradients (g-...) are defined once in the page.
  var ED = '#6A84A3', n1 = function (v) { return Math.round(v * 10) / 10; };
  G.ell = function (x, y, rx, ry, o) { return '<ellipse cx="' + n1(x) + '" cy="' + n1(y) + '" rx="' + n1(Math.max(0, rx)) + '" ry="' + n1(Math.max(0, ry)) + '"' + a(o || {}) + '/>'; };
  G.shade = function (d, id) { return G.path(d, { fill: 'url(#g-' + (id || 'shine') + ')' }); };
  G.liquid = function (d, col) { return G.path(d, { fill: col || WA }) + G.shade(d, 'liq'); };
  G.surface = function (x, y, rx, ry, col) { return G.ell(x, y, rx, ry, { fill: col || WA }) + G.ell(x, y, rx, ry, { fill: '#fff', opacity: .42 }) + G.ell(x, y, rx, ry, { fill: 'none', stroke: '#2B4E78', 'stroke-opacity': .38, 'stroke-width': 1 }); };
  G.ball = function (x, y, r, col) { return G.circle(n1(x), n1(y), n1(r), { fill: col }) + G.circle(n1(x), n1(y), n1(r), { fill: 'url(#g-ball)' }); };
  G.floor = function (x, y, w) { return G.ell(x, y, w / 2, Math.max(3, w * .045), { fill: 'url(#g-floor)' }); };
  var edge = function (w) { return { fill: 'none', stroke: ED, 'stroke-width': w || 1.7, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }; };
  function rim(x, y, rx, ry) { return G.ell(x, y, rx, ry, { fill: '#fff', 'fill-opacity': .35, stroke: ED, 'stroke-width': 1.5 }); }
  // a straight-sided vessel with a slightly curved floor
  function wall(x, y, w, top, ry, c) { var l = n1(x - w / 2), r = n1(x + w / 2); return 'M' + l + ' ' + n1(top) + ' V' + n1(y - ry - c) + ' Q' + l + ' ' + n1(y - ry * .3) + ' ' + n1(x - w / 2 + c * 1.6) + ' ' + n1(y - ry * .25) + ' Q' + n1(x) + ' ' + n1(y + ry * .55) + ' ' + n1(x + w / 2 - c * 1.6) + ' ' + n1(y - ry * .25) + ' Q' + r + ' ' + n1(y - ry * .3) + ' ' + r + ' ' + n1(y - ry - c) + ' V' + n1(top); }
  G.beaker = function (x, y, w, h, f, col) {
    var ry = Math.max(2.5, w * .055), t = y - h + ry, s = G.floor(x, y, w * 1.25), yl = y - h * f, k;
    if (f) s += G.liquid(wall(x, y - 1.5, w - 4, yl, ry, Math.min(6, w * .08)) + ' Z', col) + G.surface(x, yl, w / 2 - 2, ry * .85, col);
    s += G.shade(wall(x, y, w, t, ry, Math.min(7, w * .09)) + ' Z');
    for (k = .2; k < .82; k += .15) s += G.line(n1(x + w / 2 - w * .2), n1(y - h * k), n1(x + w / 2 - w * .06), n1(y - h * k), { stroke: '#4C6B90', 'stroke-width': 1.2, opacity: .75 });
    return s + G.path(wall(x, y, w, t, ry, Math.min(7, w * .09)), edge()) + rim(x, t, w / 2, ry) + G.path('M' + n1(x - w / 2) + ' ' + n1(t) + ' q-' + n1(w * .07) + ' -1 -' + n1(w * .08) + ' -' + n1(ry * 1.1), edge());
  };
  G.flask = function (x, y, w, h, f, col) {
    var n = w * .15, sh = h * .68, half = function (t) { return w / 2 - (w / 2 - n) * t; }, t = Math.min(f, .98), ry = w * .05, yl = y - sh * t, s = G.floor(x, y, w * 1.2), d;
    d = 'M' + n1(x - n) + ' ' + n1(y - h + 2) + ' V' + n1(y - sh) + ' L' + n1(x - w / 2 + 1) + ' ' + n1(y - 8) + ' Q' + n1(x - w / 2 - 2) + ' ' + n1(y) + ' ' + n1(x - w / 2 + 8) + ' ' + n1(y) + ' Q' + x + ' ' + n1(y + ry * .5) + ' ' + n1(x + w / 2 - 8) + ' ' + n1(y) + ' Q' + n1(x + w / 2 + 2) + ' ' + n1(y) + ' ' + n1(x + w / 2 - 1) + ' ' + n1(y - 8) + ' L' + n1(x + n) + ' ' + n1(y - sh) + ' V' + n1(y - h + 2);
    if (f) s += G.liquid('M' + n1(x - half(t) + 2) + ' ' + n1(yl) + ' L' + n1(x - w / 2 + 3) + ' ' + n1(y - 8) + ' Q' + n1(x - w / 2 + 1) + ' ' + n1(y - 1.5) + ' ' + n1(x - w / 2 + 9) + ' ' + n1(y - 1.5) + ' H' + n1(x + w / 2 - 9) + ' Q' + n1(x + w / 2 - 1) + ' ' + n1(y - 1.5) + ' ' + n1(x + w / 2 - 3) + ' ' + n1(y - 8) + ' L' + n1(x + half(t) - 2) + ' ' + n1(yl) + ' Z', col) + G.surface(x, yl, half(t) - 2, Math.max(1.5, half(t) * .11), col);
    return s + G.shade(d + ' Z') + G.path(d, edge()) + G.ell(x, y - h + 2, n + 2.5, Math.max(1.8, n * .3), { fill: '#fff', 'fill-opacity': .6, stroke: ED, 'stroke-width': 1.6 });
  };
  G.round = function (x, y, r, f, col, neck) {
    var n = r * .3, nh = neck || r * .9, s = '', yl = y - 2 * r * f, dx, ny = y - r - Math.sqrt(r * r - n * n), d = 'M' + n1(x - n) + ' ' + n1(ny - nh) + ' V' + n1(ny) + ' A' + r + ' ' + r + ' 0 1 0 ' + n1(x + n) + ' ' + n1(ny) + ' V' + n1(ny - nh);
    if (f) { var R = r - 1.5; dx = Math.sqrt(Math.max(0, R * R - Math.pow(y - r - yl, 2))); s = G.liquid('M' + n1(x - dx) + ' ' + n1(yl) + ' A' + R + ' ' + R + ' 0 ' + (f > .5 ? 1 : 0) + ' 0 ' + n1(x + dx) + ' ' + n1(yl) + ' Z', col) + G.surface(x, yl, dx, dx * .13, col); }
    return s + G.shade(d + ' Z') + G.path('M' + n1(x - r * .72) + ' ' + n1(y - r * 1.18) + ' q' + n1(r * .08) + ' -' + n1(r * .34) + ' ' + n1(r * .36) + ' -' + n1(r * .5), { fill: 'none', stroke: '#fff', 'stroke-width': Math.max(2, r * .09), 'stroke-linecap': 'round', opacity: .85 }) + G.path(d, edge()) + G.ell(x, ny - nh, n + 1.5, Math.max(1.6, n * .28), { fill: '#fff', 'fill-opacity': .6, stroke: ED, 'stroke-width': 1.5 });
  };
  G.vol = function (x, y, r, f, col) { var n = r * .3, t = y - (f >= 1 ? 2.9 : 2.5) * r; return G.floor(x, y, r * 2) + (f > .93 ? G.liquid('M' + n1(x - n + 1) + ' ' + n1(t) + ' V' + n1(y - 1.85 * r) + ' H' + n1(x + n - 1) + ' V' + n1(t) + ' Q' + x + ' ' + n1(t + 3) + ' ' + n1(x - n + 1) + ' ' + n1(t) + ' Z', col) : '') + G.round(x, y, r, Math.min(f, .93), col, r * 2) + G.line(x - r * .42, y - 2.9 * r, x + r * .42, y - 2.9 * r, { stroke: '#AB2A1C', 'stroke-width': 1.8 }); };
  G.cylinder = function (x, y, w, h, f, col) {
    var ry = Math.max(1.8, w * .09), b = y - 8, t = y - h, yl = b - (h - 14) * f, s = G.floor(x, y, w * 2.2), i;
    s += G.path('M' + n1(x - w * .62) + ' ' + b + ' H' + n1(x + w * .62) + ' L' + n1(x + w * .88) + ' ' + n1(y - 2) + ' Q' + x + ' ' + n1(y + 3) + ' ' + n1(x - w * .88) + ' ' + n1(y - 2) + ' Z', { fill: 'url(#g-metal)', stroke: ED, 'stroke-width': 1.4, 'stroke-linejoin': 'round' });
    if (f) s += G.liquid('M' + n1(x - w / 2 + 1.5) + ' ' + n1(yl) + ' V' + b + ' H' + n1(x + w / 2 - 1.5) + ' V' + n1(yl) + ' Z', col) + G.surface(x, yl, w / 2 - 1.5, ry, col);
    s += G.shade('M' + n1(x - w / 2) + ' ' + t + ' V' + b + ' H' + n1(x + w / 2) + ' V' + t + ' Z');
    for (i = 1; i < 10; i++) s += G.line(n1(x + w / 2 - (i % 5 ? w * .3 : w * .48)), n1(b - (h - 14) * i / 10), n1(x + w / 2 - 2), n1(b - (h - 14) * i / 10), { stroke: '#3F5F86', 'stroke-width': 1.1 });
    return s + G.path('M' + n1(x - w / 2) + ' ' + t + ' V' + b + ' H' + n1(x + w / 2) + ' V' + t, edge()) + rim(x, t, w / 2, ry) + G.path('M' + n1(x - w / 2) + ' ' + t + ' q-3 0 -5 -3', edge());
  };
  G.buret = function (x, y, h, f, col) {
    var s = '', w = 14, b = y - 34, t = y - h, yl = b - (b - t) * f, i, d = 'M' + (x - w / 2) + ' ' + t + ' V' + b + ' L' + (x - 2.6) + ' ' + (b + 9) + ' V' + (y - 5) + ' L' + (x - 1) + ' ' + y + ' H' + (x + 1) + ' L' + (x + 2.6) + ' ' + (y - 5) + ' V' + (b + 9) + ' L' + (x + w / 2) + ' ' + b + ' V' + t;
    if (f) s += G.liquid('M' + (x - w / 2 + 1) + ' ' + n1(yl) + ' V' + b + ' L' + (x - 1.8) + ' ' + (b + 9) + ' H' + (x + 1.8) + ' L' + (x + w / 2 - 1) + ' ' + b + ' V' + n1(yl) + ' Z', col) + G.surface(x, yl, w / 2 - 1, 1.6, col);
    s += G.shade(d + ' Z');
    for (i = 0; i <= 20; i++) s += G.line(x + (i % 4 ? 2.5 : 0), n1(t + 10 + (b - t - 14) * i / 20), x + 6, n1(t + 10 + (b - t - 14) * i / 20), { stroke: '#3F5F86', 'stroke-width': .9 });
    return s + G.path(d, edge(1.5)) + rim(x, t, w / 2, 1.8) + G.rect(x - 6, b + 12, 12, 9, { rx: 2, fill: 'url(#g-metal)', stroke: ED, 'stroke-width': 1 }) + G.rect(x - 14, b + 14, 28, 5, { rx: 2.5, fill: '#003087' });
  };
  G.pipet = function (x, y, h, col) {
    var m = y - h * .5, d = 'M' + (x - 2.5) + ' ' + (y - h) + ' V' + (m - 26) + ' C' + (x - 3) + ' ' + (m - 19) + ' ' + (x - 9) + ' ' + (m - 20) + ' ' + (x - 9) + ' ' + (m - 11) + ' V' + (m + 11) + ' C' + (x - 9) + ' ' + (m + 20) + ' ' + (x - 3) + ' ' + (m + 19) + ' ' + (x - 2.5) + ' ' + (m + 26) + ' V' + (y - 8) + ' L' + (x - .8) + ' ' + y + ' H' + (x + .8) + ' L' + (x + 2.5) + ' ' + (y - 8) + ' V' + (m + 26) + ' C' + (x + 3) + ' ' + (m + 19) + ' ' + (x + 9) + ' ' + (m + 20) + ' ' + (x + 9) + ' ' + (m + 11) + ' V' + (m - 11) + ' C' + (x + 9) + ' ' + (m - 20) + ' ' + (x + 3) + ' ' + (m - 19) + ' ' + (x + 2.5) + ' ' + (m - 26) + ' V' + (y - h) + ' Z';
    return G.liquid(d, col) + G.shade(d) + G.path(d, edge(1.4)) + G.line(x - 7, y - h * .86, x + 7, y - h * .86, { stroke: '#AB2A1C', 'stroke-width': 1.8 });
  };
  G.tube = function (x, y, w, h, f, col, solid) {
    var l = x - w / 2, r = w / 2, ry = Math.max(1.6, w * .09), yl = y - h * f, d = 'M' + n1(l) + ' ' + (y - h) + ' V' + n1(y - r) + ' a' + r + ' ' + r + ' 0 0 0 ' + w + ' 0 V' + (y - h), s = '';
    if (f) s += G.liquid('M' + n1(l + 1.5) + ' ' + n1(yl) + ' V' + n1(y - r) + ' a' + (r - 1.5) + ' ' + (r - 1.5) + ' 0 0 0 ' + (w - 3) + ' 0 V' + n1(yl) + ' Z', col) + G.surface(x, yl, r - 1.5, ry, col);
    if (solid) s += G.path('M' + n1(l + 2) + ' ' + n1(y - r - 3) + ' v3 a' + (r - 2) + ' ' + (r - 2) + ' 0 0 0 ' + (w - 4) + ' 0 v-3 q-' + n1(w * .22) + ' -5 -' + n1((w - 4) / 2) + ' -1.5 q-' + n1(w * .24) + ' -3 -' + n1((w - 4) / 2) + ' 1.5 Z', { fill: solid, stroke: '#7C93B3', 'stroke-width': .9 });
    return s + G.shade(d + ' Z') + G.path(d, edge()) + G.ell(x, y - h, r + 2, ry, { fill: '#fff', 'fill-opacity': .5, stroke: ED, 'stroke-width': 1.5 });
  };
  G.funnel = function (x, y, w, h, f, col) {
    var c = h * .6, d = 'M' + n1(x - w / 2) + ' ' + n1(y - h) + ' L' + (x - 4) + ' ' + n1(y - h + c) + ' V' + (y - 3) + ' l8 -4 V' + n1(y - h + c) + ' L' + n1(x + w / 2) + ' ' + n1(y - h), s = '', yl = y - h + c * (1 - f);
    if (f) s = G.liquid('M' + n1(x - w / 2 * f) + ' ' + n1(yl) + ' L' + x + ' ' + n1(y - h + c - 2) + ' L' + n1(x + w / 2 * f) + ' ' + n1(yl) + ' Z', col) + G.surface(x, yl, w / 2 * f, w * f * .045, col);
    return s + G.shade(d + ' Z') + G.path(d, edge()) + rim(x, y - h, w / 2, w * .045);
  };
  G.hotplate = function (x, y, w) { return G.floor(x, y, w * 1.15) + G.rect(x - w / 2, y - 21, w, 20, { rx: 5, fill: 'url(#g-metal)', stroke: ED, 'stroke-width': 1.4 }) + G.rect(x - w / 2 + 5, y - 26, w - 10, 7, { rx: 2.5, fill: 'url(#g-dark)' }) + G.circle(x + w / 2 - 15, y - 11, 5.5, { fill: '#003087' }) + G.line(x + w / 2 - 15, y - 11, x + w / 2 - 15, y - 15.5, { stroke: '#fff', 'stroke-width': 1.4 }) + G.circle(x - w / 2 + 13, y - 11, 2.6, { fill: '#E4572E' }); };
  G.balance = function (x, y, w, t) { return G.floor(x, y, w * 1.15) + G.rect(x - w / 2, y - 27, w, 26, { rx: 5, fill: 'url(#g-metal)', stroke: ED, 'stroke-width': 1.4 }) + G.rect(x - 7, y - 32, 14, 6, { fill: '#9AA8BA' }) + G.rect(x - w * .36, y - 37, w * .72, 6, { rx: 2.5, fill: 'url(#g-rod)', stroke: ED, 'stroke-width': .8 }) + G.rect(x - w * .27, y - 22, w * .54, 16, { rx: 2.5, fill: '#1B2A22' }) + '<text x="' + x + '" y="' + (y - 10) + '" text-anchor="middle" style="font:600 11.5px ui-monospace,Consolas,monospace;fill:#8DF0A8">' + t + '</text>'; };
  G.stand = function (x, y, h, w) { w = w || 110; return G.floor(x - 14 + w / 2, y, w * 1.1) + G.rect(x - 4, y - h, 6, h - 4, { rx: 2, fill: 'url(#g-rod)' }) + G.rect(x - 14, y - 8, w, 8, { rx: 3, fill: 'url(#g-dark)' }); };
  G.clamp = function (x1, x2, y) { return G.rect(Math.min(x1, x2), y - 2.5, Math.abs(x2 - x1), 5, { rx: 2, fill: 'url(#g-dark)' }) + G.rect(x1 - 6, y - 6, 11, 12, { rx: 2, fill: '#5B6B82' }); };
  G.edge = function (d, w) { return G.path(d, edge(w)); };
  G.thermometer = function (x, top, bottom, f) { var h = bottom - top - 16; return G.rect(x - 5.5, top, 11, bottom - top - 4, { rx: 5.5, fill: '#fff' }) + G.rect(x - 1.8, bottom - 10 - h * f, 3.6, h * f, { fill: '#D2321F' }) + G.rect(x - 5.5, top, 11, bottom - top - 4, { rx: 5.5, fill: 'url(#g-shine)', stroke: ED, 'stroke-width': 1.3 }) + G.ball(x, bottom - 6, 7, '#D2321F'); };
  G.flame = function (x, y, w, h, col, core) { var o = function (k, u) { return 'M' + x + ' ' + y + ' C' + n1(x - w * k) + ' ' + n1(y - h * .2 * u) + ' ' + n1(x - w * .42 * k) + ' ' + n1(y - h * .56 * u) + ' ' + x + ' ' + n1(y - h * u) + ' C' + n1(x + w * .42 * k) + ' ' + n1(y - h * .56 * u) + ' ' + n1(x + w * k) + ' ' + n1(y - h * .2 * u) + ' ' + x + ' ' + y + 'Z'; }; return G.path(o(.82, 1.1), { fill: col, opacity: .16 }) + G.path(o(.66, 1), { fill: col, opacity: .88 }) + G.path(o(.66, 1), { fill: 'url(#g-glow)' }) + G.path(o(.3, .46), { fill: core || '#9CC9F2', opacity: .9 }); };
  G.burner = function (x, y, h) { return G.floor(x, y, 84) + G.path('M' + (x - 34) + ' ' + y + ' Q' + (x - 30) + ' ' + (y - 9) + ' ' + (x - 9) + ' ' + (y - 13) + ' H' + (x + 9) + ' Q' + (x + 30) + ' ' + (y - 9) + ' ' + (x + 34) + ' ' + y + ' Z', { fill: 'url(#g-dark)' }) + G.rect(x - 8, y - h, 16, h - 12, { rx: 2, fill: 'url(#g-rod)' }) + G.rect(x - 11, y - h * .55, 22, 11, { rx: 2, fill: 'url(#g-dark)' }); };
  G.powder = function (d, col) { return G.path(d, { fill: col, stroke: '#7C93B3', 'stroke-width': 1, 'stroke-linejoin': 'round' }); };
  // A graph: P.plot({w,h,x:[min,max,step],y:[min,max,step],xl,yl}) gives {s, X, Y}
  P.plot = function (o) {
    var L = o.l || 56, R = o.w - 14, T = 14, B = o.h - 46, X = function (v) { return L + (v - o.x[0]) / (o.x[1] - o.x[0]) * (R - L); }, Y = function (v) { return B - (v - o.y[0]) / (o.y[1] - o.y[0]) * (B - T); }, s = G.rect(L, T, R - L, B - T, { 'class': 'plot-paper' }), v, k, f = function (z, st) { var d = Math.max(0, -Math.floor(Math.log10(st) + 1e-9)); return P.fx(z, d); };
    for (k = 0; (v = o.x[0] + k * o.x[2]) <= o.x[1] + 1e-9; k++) s += G.line(X(v), T, X(v), B, { 'class': 'grid-major' }) + '<text x="' + X(v) + '" y="' + (B + 18) + '" text-anchor="middle" class="tick-label">' + (o.xf ? o.xf(v) : f(v, o.x[2])) + '</text>';
    for (k = 0; (v = o.y[0] + k * o.y[2]) <= o.y[1] + 1e-9; k++) s += G.line(L, Y(v), R, Y(v), { 'class': 'grid-major' }) + '<text x="' + (L - 7) + '" y="' + (Y(v) + 4) + '" text-anchor="end" class="tick-label">' + (o.yf ? o.yf(v) : f(v, o.y[2])) + '</text>';
    s += G.rect(L, T, R - L, B - T, { 'class': 'plot-frame' }) + '<text x="' + (L + R) / 2 + '" y="' + (o.h - 8) + '" text-anchor="middle" class="axis-title">' + o.xl + '</text><text transform="translate(15 ' + (T + B) / 2 + ') rotate(-90)" text-anchor="middle" class="axis-title">' + o.yl + '</text>';
    return { s: s, X: X, Y: Y, L: L, R: R, T: T, B: B, curve: function (fn, a, b, n, attr) { var d = '', i, x; for (i = 0; i <= n; i++) { x = a + (b - a) * i / n; d += (i ? ' L' : 'M') + X(x).toFixed(1) + ' ' + Y(fn(x)).toFixed(1); } return G.path(d, attr || { 'class': 'curve' }); } };
  };
  P.readouts = function (list) { return '<div class="readouts' + (list.length === 2 || list.length === 4 ? ' two' : '') + '">' + list.map(function (x) { return '<div class="readout"><span>' + P.html(x[0]) + '</span><b>' + MK.num(String(x[1])) + '</b></div>'; }).join('') + '</div>'; };
  // tables marked "stack" turn each row into a card on a phone
  P.stack = function () { document.querySelectorAll('table.stack').forEach(function (t) { var h = [].map.call(t.querySelectorAll('thead th'), function (x) { return x.textContent; }); t.querySelectorAll('tbody tr').forEach(function (r) { [].forEach.call(r.children, function (c, i) { c.setAttribute('data-l', h[i]); }); }); }); };
  document.addEventListener('DOMContentLoaded', P.stack); if (document.readyState !== 'loading') P.stack();
  return P;
})();
