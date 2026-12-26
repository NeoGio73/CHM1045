/* Live labs for Chapter 6. They share their tools with labs.js and draw Lewis structures with lewis.js.
   Every lab runs from ordinary buttons and menus (the atoms and bonds of the Lewis structure builder are buttons too),
   every picture has a text description that changes with it, and all motion stops by itself within five seconds.
   Electronegativities: Burdge and Overby, Figure 6.4. Gas-phase dipole moments: NIST CCCBDB; bond lengths: NIST diatomic data. */
(() => {
  const { M, N, $, $$, calm, C, shuffle, press, out, canvas, loop, proc, ticks, R, mn, pw, tx, side, SVG, range } = window.LabKit, Labs = window.Labs, EL = window.EL, LW = window.LW;
  const green = '#1B6E3C', mid = 'text-anchor="middle"', fat = 'style="font-weight:800"', btn = (a, t, go) => '<button type="button"' + (go ? ' class="go"' : '') + ' ' + a + '>' + t + '</button>';
  const name = s => EL.by(s)[1].toLowerCase(), cap = s => s[0].toUpperCase() + s.slice(1);
  const SUBS = '₀₁₂₃₄₅₆₇₈₉', plain = s => M.uni(String(s).replace(/([A-Za-z)])(\d+)/g, (w, a, d) => a + [...d].map(c => SUBS[c]).join('')));
  const EN = { H: 2.2, Li: 1.0, Be: 1.6, B: 2.0, C: 2.6, N: 3.0, O: 3.4, F: 4.0, Na: 0.9, Mg: 1.3, Al: 1.6, Si: 1.9, P: 2.2, S: 2.6, Cl: 3.2, K: 0.8, Ca: 1.0, Br: 3.0, I: 2.7, Cs: 0.8 };
  const dEN = (a, b) => Math.round(Math.abs(EN[a] - EN[b]) * 10) / 10, kind = d => d >= 2 ? 'ionic' : d >= .5 ? 'polar' : 'nonpolar';
  const KN = { nonpolar: 'nonpolar covalent', polar: 'polar covalent', ionic: 'ionic' };
  const clone = m => ({ ...m, atoms: m.atoms.map(a => [...a]), bonds: m.bonds.map(b => [...b]) });
  const at = (m, dx, dy) => ({ ...m, atoms: m.atoms.map(a => [a[0], a[1] + dx, a[2] + dy, a[3]]) });
  Labs.EN = EN;

  /* ================= cover: Lewis structures appear one after another ================= */
  Labs.cover6 = root => {
    const W = 1920, H = 1080, x = canvas(root, W, H), b = $('button', root.closest('.slide')), z = 58;
    const L = [
      { atoms: [['O', 1190, 210, 2], ['H', 1080, 300, 0], ['H', 1300, 300, 0]], bonds: [[0, 1, 1], [0, 2, 1]] },
      { atoms: [['O', 1470, 240, 2], ['C', 1610, 240, 0], ['O', 1750, 240, 2]], bonds: [[0, 1, 2], [1, 2, 2]] },
      { atoms: [['N', 1190, 520, 1], ['H', 1080, 600, 0], ['H', 1190, 640, 0], ['H', 1300, 600, 0]], bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1]] },
      { atoms: [['H', 1470, 560, 0], ['C', 1600, 560, 0], ['N', 1730, 560, 1]], bonds: [[0, 1, 1], [1, 2, 3]] },
      { atoms: [['C', 1190, 860, 0], ['H', 1190, 750, 0], ['H', 1080, 860, 0], ['H', 1300, 860, 0], ['H', 1190, 970, 0]], bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]] },
      { atoms: [['O', 1470, 920, 3], ['O', 1610, 830, 1], ['O', 1750, 920, 2]], bonds: [[0, 1, 1], [1, 2, 2]] }];
    let t = 0;
    const one = (m, a) => {
      const P = LW.layout(m, { z, fc: true }); x.globalAlpha = a; x.lineCap = 'round';
      x.strokeStyle = C.sky; x.lineWidth = z * .07; P.L.forEach(([a1, b1, c1, d1]) => { x.beginPath(); x.moveTo(a1, b1); x.lineTo(c1, d1); x.stroke(); });
      x.fillStyle = C.gold; P.D.forEach(([u, v, r]) => { x.beginPath(); x.arc(u, v, r * 1.15, 0, 7); x.fill(); });
      x.fillStyle = '#fff'; x.textAlign = 'center'; x.font = '800 ' + z + 'px "Open Sans",Arial'; P.X.forEach(([u, v, s]) => x.fillText(s, u, v));
      P.Rg.forEach(([u, v, r, s]) => { x.beginPath(); x.arc(u, v, r, 0, 7); x.strokeStyle = '#fff'; x.lineWidth = 3; x.stroke(); x.font = '800 ' + (r * 1.4) + 'px "Open Sans",Arial'; x.fillText(s, u, v + r * .48); });
      x.globalAlpha = 1;
    };
    const draw = k => { x.clearRect(0, 0, W, H); L.forEach((m, i) => { const a = Math.max(0, Math.min(1, (k - i * .7) / .35)); if (a > 0) one(m, a); }); };
    const stop = () => { l.off(); b.textContent = t > 4.6 ? 'Play motion again' : 'Play motion'; }, play = () => { if (t > 4.6) t = 0; l.on(); b.textContent = 'Pause motion'; };
    const l = loop(dt => { t += dt; draw(t); if (t > 4.6) stop(); });
    b.onclick = () => l.live ? stop() : play(); if (calm.matches) { t = 5; draw(9); } b.textContent = 'Play motion'; document.fonts?.ready.then(() => { if (t > 4.6) draw(9); });
    return { show() { if (!calm.matches && t === 0) play(); }, hide: stop };
  };

  /* ================= polar, nonpolar or ionic? ================= */
  Labs.polar = root => {
    const LIST = ['H', 'Li', 'B', 'C', 'N', 'O', 'F', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'K', 'Ca', 'Br', 'I', 'Cs'];
    let A = 'C', B = 'O', shown = false; const found = new Set();
    const sel = (d, v, l) => '<label>' + l + ' <select data-' + d + '>' + LIST.map(s => '<option value="' + s + '"' + (s === v ? ' selected' : '') + '>' + s + '  ' + name(s) + ' (' + EN[s].toFixed(1) + ')</option>').join('') + '</select></label>';
    side(root, SVG(1120, 640), proc(['<p>Choose two atoms to bond.</p><div class="row">' + sel('a', A, 'First') + sel('b', B, 'Second') + '</div>', '<p>Predict the kind of bond. Then check.</p><div class="row">' + ['nonpolar', 'polar', 'ionic'].map(k => btn('data-k="' + k + '"', cap(k))).join('') + '</div>', '<p>Find one bond of each kind.</p>']), 1);
    const s = $('svg', root), o = $('.out', root), tick = ticks(root);
    function draw() {
      const d = dEN(A, B), k = kind(d), lo = EN[A] <= EN[B] ? 0 : 1, X = [380, 740], same = A === B; let h = '';
      if (shown && k === 'ionic') {
        [A, B].forEach((e, j) => { const plus = j === lo; h += '<circle cx="' + X[j] + '" cy="220" r="' + (plus ? 70 : 100) + '" fill="' + (plus ? C.gold : C.sky) + '" stroke="' + C.navy + '" stroke-width="5"/>' + tx(X[j], 238, e + '^' + (plus ? '+' : '−'), 52, mid + ' ' + fat); });
      } else {
        const f = shown ? Math.min(d / 2, 1) * (lo ? -1 : 1) : 0;
        if (shown) h += '<ellipse cx="' + (560 + f * 170) + '" cy="220" rx="' + (300 - Math.abs(f) * 90) + '" ry="' + (110 - Math.abs(f) * 15) + '" fill="#BBD9F3" stroke="' + C.navy + '" stroke-width="3" stroke-dasharray="10 8"/>';
        [A, B].forEach((e, j) => h += '<circle cx="' + X[j] + '" cy="220" r="78" fill="#fff" stroke="' + C.navy + '" stroke-width="5"/>' + tx(X[j], 240, e, 58, mid + ' ' + fat));
        h += '<path d="M458 220H662" stroke="' + C.navy + '" stroke-width="8"/>';
        if (shown && k === 'polar') { h += tx(X[lo], 110, 'δ+', 44, mid + ' ' + fat) + tx(X[1 - lo], 110, 'δ−', 44, mid + ' ' + fat); const a = X[lo] + (lo ? -1 : 1) * 40, b2 = X[1 - lo] + (lo ? 1 : -1) * 40; h += '<path d="M' + a + ' 345H' + b2 + '" stroke="' + C.ink + '" stroke-width="6" marker-end="url(#dp)"/><path d="M' + (a + (lo ? -24 : 24)) + ' 328v34" stroke="' + C.ink + '" stroke-width="6"/>'; }
      }
      [A, B].forEach((e, j) => h += tx(X[j], 400, 'EN ' + EN[e].toFixed(1), 32, mid));
      const x0 = 80, sc = 960 / 3.5, Y = 500, band = (a, b, f, t) => '<rect x="' + (x0 + a * sc) + '" y="' + Y + '" width="' + (b - a) * sc + '" height="50" fill="' + f + '" stroke="' + C.navy + '" stroke-width="2"/>' + tx(x0 + (a + b) / 2 * sc, Y + 34, t, 24, mid + ' ' + fat);
      h += band(0, .5, '#fff', 'Nonpolar') + band(.5, 2, '#D6E8F7', 'Polar covalent') + band(2, 3.5, '#FBE7A1', 'Ionic');
      [0, .5, 1, 1.5, 2, 2.5, 3, 3.5].forEach(v => h += tx(x0 + v * sc, Y + 82, v.toFixed(1), 22, mid));
      h += tx(560, Y - 20, 'Electronegativity difference', 26, mid + ' ' + fat);
      if (shown) h += '<path d="M' + (x0 + d * sc) + ' ' + (Y - 4) + 'l-16 -26h32z" fill="' + C.ink + '"/>' + tx(Math.min(Math.max(x0 + d * sc, 140), 980), Y + 120, 'Difference: ' + d.toFixed(1), 28, mid + ' ' + fat);
      s.innerHTML = '<defs><marker id="dp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="' + C.ink + '"/></marker></defs>' + h;
      s.setAttribute('aria-label', 'A bond between ' + name(A) + ', electronegativity ' + EN[A].toFixed(1) + ', and ' + name(B) + ', ' + EN[B].toFixed(1) + '. ' + (shown ? 'Difference ' + d.toFixed(1) + ': ' + KN[k] + '. ' + (k === 'ionic' ? cap(name([A, B][lo])) + ' becomes the positive ion and ' + name([A, B][1 - lo]) + ' the negative ion.' : k === 'polar' ? 'The shared electrons sit closer to ' + name([A, B][1 - lo]) + ', which gets a partial negative charge. The arrow points toward it.' : same ? 'The electrons are shared equally.' : 'The electrons are shared almost equally.') : 'Make a prediction to see how the electrons are shared.'));
      $$('[data-k]', root).forEach(x => x.setAttribute('aria-pressed', 'false'));
    }
    const pick = () => { shown = false; o.textContent = cap(name(A)) + ' and ' + name(B) + ': predict the kind of bond.'; draw(); };
    $('[data-a]', root).onchange = e => { A = e.target.value; tick(0); pick(); }; $('[data-b]', root).onchange = e => { B = e.target.value; tick(0); pick(); };
    $$('[data-k]', root).forEach(x => x.onclick = () => {
      const d = dEN(A, B), k = kind(d), ok = x.dataset.k === k; shown = true; tick(0); tick(1); found.add(k); tick(2, found.size === 3); draw(); press($$('[data-k]', root), x);
      o.innerHTML = '<b>' + (ok ? 'Yes: ' : 'Not this time: ') + KN[k] + '.</b> ' + EN[A].toFixed(1) + ' and ' + EN[B].toFixed(1) + ' differ by ' + d.toFixed(1) + (k === 'ionic' ? ', which is 2.0 or more.' : k === 'polar' ? ', between 0.5 and 2.0.' : ', less than 0.5.') + (found.size < 3 ? ' Still to find: ' + ['nonpolar', 'polar', 'ionic'].filter(q => !found.has(q)).join(', ') + '.' : '');
    });
    pick(); return {};
  };

  /* ================= how ionic is the bond? gas-phase molecules ================= */
  Labs.ionic = root => {
    const D = [['BrCl', 'Br', 'Cl', 0.519, 2.136], ['ClF', 'Cl', 'F', 0.880, 1.628], ['LiCl', 'Li', 'Cl', 7.085, 2.021], ['KBr', 'K', 'Br', 10.603, 2.821], ['NaCl', 'Na', 'Cl', 8.971, 2.361], ['KCl', 'K', 'Cl', 10.239, 2.667], ['LiF', 'Li', 'F', 6.284, 1.564], ['NaF', 'Na', 'F', 8.123, 1.926]];
    const calc = ([f, a, b, mu, r]) => { const cm = 1.6022e-19 * r * 1e-10, Dion = cm / 3.336e-30; return { cm, Dion, pct: 100 * mu / Dion, d: dEN(a, b) }; };
    let i = -1, guessed = false; const seen = new Set();
    side(root, SVG(1120, 640), proc(['<p>Choose a gas-phase molecule.</p><div class="row ions">' + D.map(([f], k) => btn('data-m="' + k + '" aria-label="' + f + '"', N(f))).join('') + '</div>', '<p>Predict: more or less than 50% ionic? Then check.</p><div class="row">' + btn('data-g="0"', 'Less than 50%') + btn('data-g="1"', 'More than 50%') + '</div>', '<p>Try all eight. Where does 50% fall?</p>']), 1);
    const s = $('svg', root), o = $('.out', root), tick = ticks(root);
    function draw() {
      const x0 = 90, x1 = 560, y0 = 560, y1 = 70, X = d => x0 + d / 3.5 * (x1 - x0), Y = p => y0 - p / 100 * (y0 - y1); let h = '';
      h += '<path d="M' + x0 + ' ' + y1 + 'V' + y0 + 'H' + x1 + '" fill="none" stroke="' + C.navy + '" stroke-width="4"/><path d="M' + x0 + ' ' + Y(50) + 'H' + x1 + '" stroke="' + C.line + '" stroke-width="3" stroke-dasharray="10 8"/>' + tx(x1, Y(50) - 10, '50%', 22, 'text-anchor="end" ' + fat);
      [0, 1, 2, 3].forEach(v => h += tx(X(v), y0 + 30, v, 22, mid)); [0, 25, 50, 75, 100].forEach(v => h += tx(x0 - 10, Y(v) + 8, v, 22, 'text-anchor="end"'));
      h += tx((x0 + x1) / 2, y0 + 64, 'Electronegativity difference', 24, mid + ' ' + fat) + '<text x="26" y="' + (y0 + y1) / 2 + '" font-size="24" font-weight="800" fill="' + C.ink + '" text-anchor="middle" transform="rotate(-90 26 ' + (y0 + y1) / 2 + ')">Percent ionic character</text>';
      [...seen].forEach(k => { const c = calc(D[k]), on = k === i; h += '<circle cx="' + X(c.d) + '" cy="' + Y(c.pct) + '" r="' + (on ? 14 : 9) + '" fill="' + (on ? C.gold : C.sky) + '" stroke="' + C.navy + '" stroke-width="3"/>' + (on ? tx(X(c.d) + (c.d > 2.5 ? -20 : 20), Y(c.pct) - 18, D[k][0], 24, (c.d > 2.5 ? 'text-anchor="end" ' : '') + fat) : ''); });
      if (i >= 0) {
        const [f, , , mu, r] = D[i], c = calc(D[i]), L = [[f + ', measured: ' + mu.toFixed(3) + ' D', 1], ['If fully ionic, μ = Q × r:', 0]];
        if (guessed) L.push(['Q = 1.602 × 10^−19 C', 0], ['r = ' + r.toFixed(3) + ' × 10^−10 m', 0], ['μ = ' + M.sig(c.cm, 4) + ' C·m', 0], ['   = ' + c.Dion.toPrecision(4) + ' D', 0], ['Percent ionic character:', 1], [mu.toFixed(3) + ' D ÷ ' + c.Dion.toPrecision(4) + ' D × 100%', 0], ['= ' + c.pct.toFixed(1) + '%', 1]);
        else L.push(['Predict first.', 0]);
        L.forEach(([t, b], j) => h += tx(620, 90 + j * 56, t, 26, b ? fat : ''));
      } else h += tx(620, 90, 'Choose a molecule.', 28, fat);
      s.innerHTML = h;
      s.setAttribute('aria-label', 'Graph of percent ionic character against electronegativity difference, with a dashed line at 50 percent. ' + ([...seen].map(k => { const c = calc(D[k]); return D[k][0] + ': difference ' + c.d.toFixed(1) + ', ' + c.pct.toFixed(1) + ' percent ionic'; }).join('; ') || 'No points yet') + '.');
      $$('[data-m]', root).forEach(x => x.setAttribute('aria-pressed', +x.dataset.m === i)); $$('[data-g]', root).forEach(x => x.disabled = i < 0 || guessed);
    }
    $$('[data-m]', root).forEach(x => x.onclick = () => { i = +x.dataset.m; guessed = false; tick(0); o.innerHTML = '<b>' + N(D[i][0]) + '.</b> Electronegativity difference ' + calc(D[i]).d.toFixed(1) + '. More or less than 50% ionic?'; draw(); });
    $$('[data-g]', root).forEach(x => x.onclick = () => { const c = calc(D[i]), ok = (+x.dataset.g === 1) === (c.pct > 50); guessed = true; seen.add(i); tick(1); tick(2, seen.size === D.length); draw(); $('[data-m="' + i + '"]', root).focus({ preventScroll: true });
      o.innerHTML = '<b>' + (ok ? 'Yes: ' : 'Not this time: ') + c.pct.toFixed(1) + '% ionic.</b> ' + (c.pct > 50 ? 'Mostly ionic, but not 100%: even here the electrons are shared a little.' : 'Mostly covalent: the electrons are shared, unequally.') + (seen.size === D.length ? ' The jump past 50% happens between differences of 0.8 and 2.2, close to the book’s line of 2.0 for ionic bonds.' : ''); });
    draw(); o.textContent = 'Choose a molecule.'; return {};
  };

  /* ================= build a Lewis structure ================= */
  const MOLS = [
    { f: 'H2O', n: 'water', a: [['O', 560, 240], ['H', 400, 360], ['H', 720, 360]], b: [[0, 1], [0, 2]] },
    { f: 'NH3', n: 'ammonia', a: [['N', 560, 220], ['H', 400, 340], ['H', 560, 400], ['H', 720, 340]], b: [[0, 1], [0, 2], [0, 3]] },
    { f: 'CO2', n: 'carbon dioxide', a: [['O', 330, 300], ['C', 560, 300], ['O', 790, 300]], b: [[0, 1], [1, 2]] },
    { f: 'HCN', n: 'hydrogen cyanide', a: [['H', 330, 300], ['C', 560, 300], ['N', 790, 300]], b: [[0, 1], [1, 2]] },
    { f: 'N2', n: 'nitrogen', a: [['N', 460, 300], ['N', 660, 300]], b: [[0, 1]] },
    { f: 'C2H2', n: 'acetylene', a: [['H', 250, 300], ['C', 450, 300], ['C', 670, 300], ['H', 870, 300]], b: [[0, 1], [1, 2], [2, 3]] },
    { f: 'HOCl', n: 'hypochlorous acid', a: [['H', 360, 360], ['O', 540, 250], ['Cl', 750, 360]], b: [[0, 1], [1, 2]] },
    { f: 'COCl2', n: 'phosgene', a: [['C', 560, 310], ['O', 560, 150], ['Cl', 380, 420], ['Cl', 740, 420]], b: [[0, 1], [0, 2], [0, 3]] },
    { f: 'NH4^+', n: 'ammonium ion', q: 1, a: [['N', 560, 280], ['H', 560, 140], ['H', 410, 280], ['H', 710, 280], ['H', 560, 420]], b: [[0, 1], [0, 2], [0, 3], [0, 4]] },
    { f: 'CN^−', n: 'cyanide ion', q: -1, a: [['C', 470, 300], ['N', 650, 300]], b: [[0, 1]] },
    { f: 'O3', n: 'ozone', a: [['O', 380, 360], ['O', 560, 240], ['O', 740, 360]], b: [[0, 1], [1, 2]] },
    { f: 'NO2^−', n: 'nitrite ion', q: -1, a: [['O', 380, 360], ['N', 560, 240], ['O', 740, 360]], b: [[0, 1], [1, 2]] }];
  const make = d => ({ f: d.f, n: d.n, q: d.q || 0, atoms: d.a.map(([s, x, y]) => [s, x, y, 0]), bonds: d.b.map(([i, j]) => [i, j, 1]) });
  /* every structure with octets (duets for H) and the right number of electrons */
  function solutions(m) {
    const res = [], nb = m.bonds.length, T = LW.total(m);
    for (let c = 0; c < 3 ** nb; c++) {
      const t = clone(m); let k = c, bad = false; t.bonds.forEach(b => { b[2] = k % 3 + 1; k = Math.floor(k / 3); });
      t.bonds.forEach(b => { if ((t.atoms[b[0]][0] === 'H' || t.atoms[b[1]][0] === 'H') && b[2] > 1) bad = true; }); if (bad) continue;
      t.atoms.forEach((a, i) => { const r = LW.need(a[0]) - 2 * LW.shared(t, i); if (r < 0 || r % 2) bad = true; a[3] = r / 2; }); if (bad || LW.placed(t) !== T) continue;
      res.push({ m: t, sum: t.atoms.reduce((s, a, i) => s + Math.abs(LW.fc(t, i)), 0) });
    }
    return res;
  }
  Labs.lewis = root => {
    let k = 0, m = make(MOLS[0]), showT = false, showF = false, done = false, sol = solutions(m), best = Math.min(...sol.map(x => x.sum)), edited = false;
    side(root, SVG(1120, 640), proc(['<p>Choose a molecule. Count its valence electrons, then check your count.</p><div class="row"><label>Molecule <select data-mol>' + MOLS.map((d, j) => '<option value="' + j + '">' + plain(d.f) + '  ' + d.n + '</option>').join('') + '</select></label>' + btn('data-t', 'Show the count') + '</div>', '<p>Press an atom to add a lone pair. Press a bond to make it double or triple.</p>', '<p>Check it: an octet for every atom, 2 for H, and every electron used.</p><div class="row">' + btn('data-c', 'Check', 1) + btn('data-f aria-pressed="false"', 'Formal charges') + btn('data-x', 'Start over') + '</div>']), 1);
    const s = $('svg', root), o = $('.out', root), tick = ticks(root); s.setAttribute('role', 'group');
    const nm = i => { const t = m.atoms[i][0], many = m.atoms.filter(a => a[0] === t).length > 1; return name(t) + (many ? ' ' + (m.atoms.slice(0, i).filter(a => a[0] === t).length + 1) : ''); };
    function draw(focus) {
      const z = 64, T = LW.total(m), P = LW.placed(m); let h = LW.svg(m, { z, fc: showF, bracket: true });
      m.atoms.forEach((a, i) => { const lab = cap(nm(i)) + ': ' + (a[0] === 'H' ? 'hydrogen takes no lone pairs' : a[3] + ' lone ' + (a[3] === 1 ? 'pair' : 'pairs')) + ', ' + LW.around(m, i) + ' electrons around it.' + (a[0] === 'H' ? '' : ' Press to add a lone pair.'); h += '<g role="button" tabindex="0" data-a="' + i + '" aria-label="' + lab + '"><circle class="ring" cx="' + a[1] + '" cy="' + a[2] + '" r="' + z * .62 + '"/><circle class="hit" cx="' + a[1] + '" cy="' + a[2] + '" r="' + z * .62 + '"/></g>'; });
      m.bonds.forEach(([i, j, q], n) => { const A = m.atoms[i], B = m.atoms[j], cx = (A[1] + B[1]) / 2, cy = (A[2] + B[2]) / 2, t = Math.atan2(B[2] - A[2], B[1] - A[1]) * 180 / Math.PI, len = Math.hypot(B[1] - A[1], B[2] - A[2]) - z * 1.25; h += '<g role="button" tabindex="0" data-b="' + n + '" aria-label="Bond from ' + nm(i) + ' to ' + nm(j) + ': ' + LW.ORD[q] + '. Press to change it." transform="translate(' + cx + ' ' + cy + ') rotate(' + t + ')"><rect class="ring" x="' + -len / 2 + '" y="-26" width="' + len + '" height="52" rx="14"/><rect class="hit" x="' + -len / 2 + '" y="-30" width="' + len + '" height="60"/></g>'; });
      h += tx(560, 560, 'Electrons placed: ' + P + (showT ? ' of ' + T : ''), 30, mid + ' ' + fat) + tx(560, 608, 'Around each atom: ' + m.atoms.map((a, i) => a[0] + ' ' + LW.around(m, i)).join(' · '), 26, mid);
      s.innerHTML = h; s.setAttribute('aria-label', 'Lewis structure of ' + M.say(m.f) + ', ' + m.n + '. ' + LW.say(m, { fc: showF, bracket: true }) + ' Electrons placed: ' + P + (showT ? ' of ' + T : '') + '. Each atom and bond is a button.');
      $$('[data-a]', s).forEach(g => { g.onclick = () => atom(+g.dataset.a); g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); atom(+g.dataset.a); } }; });
      $$('[data-b]', s).forEach(g => { g.onclick = () => bond(+g.dataset.b); g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); bond(+g.dataset.b); } }; });
      if (focus) $(focus, s)?.focus({ preventScroll: true });
      $('[data-f]', root).setAttribute('aria-pressed', showF);
    }
    const status = () => { const T = LW.total(m), P = LW.placed(m); return P === T ? 'Every electron placed.' : showT ? (P < T ? (T - P) + ' still to place.' : 'Too many by ' + (P - T) + '.') : P + ' placed.'; };
    function atom(i) {
      const a = m.atoms[i]; if (a[0] === 'H') { o.textContent = 'Hydrogen takes no lone pairs: one bond already gives it 2 electrons.'; return; }
      a[3] = (a[3] + 1) % 4; edited = true; done = false; tick(1); draw('[data-a="' + i + '"]'); o.textContent = cap(nm(i)) + ': ' + a[3] + ' lone ' + (a[3] === 1 ? 'pair' : 'pairs') + ', ' + LW.around(m, i) + ' electrons around it. ' + status();
    }
    function bond(n) {
      const b = m.bonds[n]; if (m.atoms[b[0]][0] === 'H' || m.atoms[b[1]][0] === 'H') { o.textContent = 'A bond to hydrogen is always single.'; return; }
      b[2] = b[2] % 3 + 1; edited = true; done = false; tick(1); draw('[data-b="' + n + '"]'); o.textContent = 'Bond from ' + nm(b[0]) + ' to ' + nm(b[1]) + ': ' + LW.ORD[b[2]] + '. ' + status();
    }
    function load(j) { k = j; m = make(MOLS[k]); sol = solutions(m); best = Math.min(...sol.map(x => x.sum)); showT = false; done = false; edited = false; [0, 1, 2].forEach(q => tick(q, false)); draw(); o.innerHTML = '<b>' + N(m.f) + ', ' + m.n + '.</b> How many valence electrons' + (m.q ? ', with the charge,' : '') + ' are there?'; }
    $('[data-mol]', root).onchange = e => load(+e.target.value);
    $('[data-t]', root).onclick = () => { showT = true; tick(0); draw(); const parts = m.atoms.reduce((acc, a) => { acc[a[0]] = (acc[a[0]] || 0) + 1; return acc; }, {}); o.innerHTML = '<b>' + LW.total(m) + ' valence electrons.</b> ' + Object.entries(parts).map(([e, c]) => (c > 1 ? c + ' × ' : '') + LW.val(e) + ' from ' + name(e)).join(', ') + (m.q ? (m.q < 0 ? ', plus ' + -m.q + ' for the negative charge' : ', minus ' + m.q + ' for the positive charge') : '') + '.'; };
    $('[data-f]', root).onclick = () => { showF = !showF; draw(); o.textContent = showF ? 'Formal charges are shown in circles. Atoms with none have a formal charge of zero.' : 'Formal charges hidden.'; };
    $('[data-x]', root).onclick = () => load(k);
    $('[data-c]', root).onclick = () => {
      const T = LW.total(m), P = LW.placed(m), off = m.atoms.map((a, i) => [i, LW.around(m, i), LW.need(a[0])]).filter(([, h, n]) => h !== n);
      if (P !== T) { o.innerHTML = '<b>Count again:</b> the structure has ' + P + ' electrons, and ' + m.n + ' has ' + T + '. ' + (P < T ? 'Add lone pairs.' : 'Take some lone pairs away.'); showT = true; tick(0); draw(); return; }
      if (off.length) { o.innerHTML = '<b>Not every atom is full:</b> ' + off.map(([i, h, n]) => nm(i) + ' has ' + h + ', not ' + n).join('; ') + '. ' + (off.some(([, h, n]) => h < n) ? 'Try a double or triple bond, moving a lone pair into it.' : ''); return; }
      const sum = m.atoms.reduce((a, t, i) => a + Math.abs(LW.fc(m, i)), 0);
      if (sum > best) { showF = true; draw(); o.innerHTML = '<b>Every atom has an octet, but look at the formal charges.</b> Another arrangement of the bonds gives smaller ones. Try moving a double bond.'; return; }
      done = true; tick(2); const others = sol.filter(x => x.sum === best).length;
      o.innerHTML = '<b>Correct.</b> ' + (others > 1 ? 'Another structure is just as good, with the double bond on the other side: resonance, Section 6.5.' : 'Every atom is full, every electron is used, and the formal charges are as small as possible.') + (m.q ? ' Brackets go around the whole ion.' : '');
    };
    load(0); return {};
  };

  /* ================= formal charges decide: which skeleton is better? ================= */
  Labs.fc = root => {
    const S = {
      HCN: { atoms: [['H', 110, 300, 0], ['C', 270, 300, 0], ['N', 430, 300, 1]], bonds: [[0, 1, 1], [1, 2, 3]] },
      HNC: { atoms: [['H', 110, 300, 0], ['N', 270, 300, 0], ['C', 430, 300, 1]], bonds: [[0, 1, 1], [1, 2, 3]] },
      HOCl: { atoms: [['H', 110, 340, 0], ['O', 260, 240, 2], ['Cl', 430, 340, 3]], bonds: [[0, 1, 1], [1, 2, 1]] },
      HClO: { atoms: [['H', 110, 340, 0], ['Cl', 260, 240, 2], ['O', 430, 340, 3]], bonds: [[0, 1, 1], [1, 2, 1]] },
      NCO: { q: -1, atoms: [['N', 120, 300, 1], ['C', 270, 300, 0], ['O', 420, 300, 3]], bonds: [[0, 1, 3], [1, 2, 1]] },
      CNO: { q: -1, atoms: [['C', 120, 300, 1], ['N', 270, 300, 0], ['O', 420, 300, 3]], bonds: [[0, 1, 3], [1, 2, 1]] },
      OCS: { atoms: [['O', 110, 300, 2], ['C', 270, 300, 0], ['S', 430, 300, 2]], bonds: [[0, 1, 2], [1, 2, 2]] },
      OSC: { atoms: [['O', 110, 300, 2], ['S', 270, 300, 0], ['C', 430, 300, 2]], bonds: [[0, 1, 2], [1, 2, 2]] }};
    const P = shuffle([['HCN', 'HNC', 'All formal charges zero beats any nonzero ones. The atoms are H–C–N in hydrogen cyanide.'], ['HOCl', 'HClO', 'All zero again: the oxygen sits in the middle, H–O–Cl.'], ['NCO', 'CNO', 'Both have a −1 on oxygen, but the other has an extra +1 and −1. The smaller charges win: this is the cyanate ion.'], ['OCS', 'OSC', 'All zero against +2 and −2: large formal charges are a bad sign. Carbon sits in the middle.']]).map(p => Math.random() < .5 ? p : [p[1], p[0], p[2], 1]);
    const LAB = { HCN: 'H–C–N', HNC: 'H–N–C', HOCl: 'H–O–Cl', HClO: 'H–Cl–O', NCO: 'N–C–O', CNO: 'C–N–O', OCS: 'O–C–S', OSC: 'O–S–C' };
    let i = 0, shown = false, pick = -1; const done = new Set();
    side(root, SVG(1120, 640), proc(['<p>Find each formal charge: valence electrons, minus lone-pair electrons, minus one for each bond.</p>' + btn('data-s', 'Show formal charges'), '<p>Which skeleton is better?</p><div class="row">' + btn('data-p="0"', 'Left') + btn('data-p="1"', 'Right') + '</div>', '<p>Do all four pairs.</p>' + btn('data-n', 'Next pair')]), 1);
    const s = $('svg', root), o = $('.out', root), tick = ticks(root);
    const best = p => { const sum = k => S[k].atoms.reduce((a, t, j) => a + Math.abs(LW.fc(S[k], j)), 0); return sum(p[0]) < sum(p[1]) ? 0 : 1; };
    function draw() {
      const p = P[i]; let h = '<path d="M560 40V600" stroke="' + C.line + '" stroke-width="3" stroke-dasharray="10 10"/>';
      [0, 1].forEach(j => { const m = S[p[j]], dx = j * 560 + 10; h += '<g transform="translate(' + dx + ' 0)">' + LW.svg(m, { z: 60, fc: shown, bracket: true }) + '</g>' + tx(dx + 270, 90, (j ? 'Right: ' : 'Left: ') + LAB[p[j]], 34, mid + ' ' + fat); if (shown) h += tx(dx + 270, 520, 'Sum of formal charges: ' + mn(m.atoms.reduce((a, t, q) => a + LW.fc(m, q), 0)), 26, mid); if (pick === j) h += '<rect x="' + (dx + 10) + '" y="40" width="520" height="560" rx="20" fill="none" stroke="' + C.ink + '" stroke-width="6"/>'; });
      s.innerHTML = h; s.setAttribute('aria-label', 'Pair ' + (i + 1) + ' of 4. Left, ' + LAB[p[0]].replace(/–/g, ' ') + ': ' + LW.say(S[p[0]], { fc: shown, bracket: true }) + ' Right, ' + LAB[p[1]].replace(/–/g, ' ') + ': ' + LW.say(S[p[1]], { fc: shown, bracket: true }) + (shown ? '' : ' Formal charges hidden.'));
      $$('[data-p]', root).forEach(b => b.setAttribute('aria-pressed', +b.dataset.p === pick)); $('[data-n]', root).textContent = done.size === 4 ? 'Start again' : 'Next pair';
    }
    $('[data-s]', root).onclick = () => { shown = true; tick(0); draw(); o.textContent = 'Formal charges are in circles; no circle means zero. Each structure’s charges add up to its overall charge.'; };
    $$('[data-p]', root).forEach(b => b.onclick = () => { pick = +b.dataset.p; shown = true; done.add(i); tick(0); tick(1); tick(2, done.size === 4); draw(); const w = best(P[i]); o.innerHTML = '<b>' + (pick === w ? 'Yes: the ' + (w ? 'right' : 'left') + ' one.' : 'Not this time: the ' + (w ? 'right' : 'left') + ' one is better.') + '</b> ' + P[i][2]; });
    $('[data-n]', root).onclick = () => { if (done.size === 4) { done.clear(); [0, 1, 2].forEach(q => tick(q, false)); i = 0; } else i = (i + 1) % 4; shown = false; pick = -1; draw(); o.textContent = 'Pair ' + (i + 1) + ' of 4. Same atoms, different order.'; };
    draw(); o.textContent = 'Pair 1 of 4. Same atoms, different order.'; return {};
  };

  /* ================= resonance structures and the real molecule ================= */
  Labs.res = root => {
    const hexa = (r, cx, cy, k) => [cx + r * Math.cos(Math.PI / 3 * k - Math.PI / 2), cy + r * Math.sin(Math.PI / 3 * k - Math.PI / 2)];
    const benz = d => { const a = []; for (let k = 0; k < 6; k++) a.push(['C', ...hexa(125, 560, 340, k), 0]); for (let k = 0; k < 6; k++) a.push(['H', ...hexa(215, 560, 340, k), 0]); const b = []; for (let k = 0; k < 6; k++) b.push([k, (k + 1) % 6, (k + d) % 2 ? 1 : 2]); for (let k = 0; k < 6; k++) b.push([k, k + 6, 1]); return { atoms: a, bonds: b }; };
    const F = [
      { f: 'O3', n: 'ozone', z: 68, s: [{ atoms: [['O', 380, 350, 3], ['O', 560, 230, 1], ['O', 740, 350, 2]], bonds: [[0, 1, 1], [1, 2, 2]] }, { atoms: [['O', 380, 350, 2], ['O', 560, 230, 1], ['O', 740, 350, 3]], bonds: [[0, 1, 2], [1, 2, 1]] }], half: [0, 1], ch: ['½−', '+', '½−'], len: 'Both O–O bonds are 128 pm: between a single bond (148 pm) and a double bond (121 pm).' },
      { f: 'NO2^−', n: 'nitrite ion', z: 68, q: -1, s: [{ q: -1, atoms: [['O', 380, 350, 3], ['N', 560, 230, 1], ['O', 740, 350, 2]], bonds: [[0, 1, 1], [1, 2, 2]] }, { q: -1, atoms: [['O', 380, 350, 2], ['N', 560, 230, 1], ['O', 740, 350, 3]], bonds: [[0, 1, 2], [1, 2, 1]] }], half: [0, 1], ch: ['½−', null, '½−'], len: 'The two N–O bonds are the same length, and each oxygen carries half of the negative charge.' },
      { f: 'HCO2^−', n: 'formate ion', z: 64, q: -1, s: [{ q: -1, atoms: [['C', 560, 300, 0], ['H', 400, 300, 0], ['O', 680, 190, 2], ['O', 680, 410, 3]], bonds: [[0, 1, 1], [0, 2, 2], [0, 3, 1]] }, { q: -1, atoms: [['C', 560, 300, 0], ['H', 400, 300, 0], ['O', 680, 190, 3], ['O', 680, 410, 2]], bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 2]] }], half: [1, 2], ch: [null, null, '½−', '½−'], len: 'The two C–O bonds are the same length, between a C–O single bond (143 pm) and a C=O double bond (121 pm).' },
      { f: 'C6H6', n: 'benzene', z: 46, s: [benz(0), benz(1)], half: [0, 1, 2, 3, 4, 5], ch: null, len: 'All six C–C bonds are about 140 pm, between C–C (154 pm) and C=C (133 pm).' }];
    let k = 0, j = 0, hyb = false; const seen = new Set();
    side(root, SVG(1120, 640), proc(['<p>Choose a molecule or ion.</p><div class="row">' + F.map((d, q) => btn('data-m="' + q + '" aria-label="' + d.f.replace('^−', ' minus') + ', ' + d.n + '"', N(d.f))).join('') + '</div>', '<p>Step through its resonance structures. What moves?</p>' + btn('data-s', 'Next structure'), '<p>Now show the real molecule.</p>' + btn('data-h aria-pressed="false"', 'The real molecule')]), 1);
    const s = $('svg', root), o = $('.out', root), tick = ticks(root);
    function draw() {
      const d = F[k], m = d.s[j]; let h, say;
      if (hyb) { const half = {}; d.half.forEach(n => half[n] = 1); h = LW.svg({ ...m, q: d.q || 0 }, { z: d.z, half, charges: d.ch || m.atoms.map(() => null), bracket: true }) + tx(560, 70, 'The real ' + d.n + ': one structure, in between', 32, mid + ' ' + fat); say = 'The real ' + d.n + '. ' + LW.say({ ...m, q: d.q || 0 }, { half, charges: d.ch || m.atoms.map(() => null), bracket: true }); }
      else { h = LW.svg(m, { z: d.z, fc: true, bracket: true }) + tx(560, 70, 'Resonance structure ' + (j + 1) + ' of ' + d.s.length, 32, mid + ' ' + fat); say = 'Resonance structure ' + (j + 1) + ' of ' + d.s.length + ' of ' + d.n + '. ' + LW.say(m, { fc: true, bracket: true }); }
      s.innerHTML = h; s.setAttribute('aria-label', say);
      $$('[data-m]', root).forEach(b => b.setAttribute('aria-pressed', +b.dataset.m === k)); $('[data-h]', root).setAttribute('aria-pressed', hyb);
    }
    $$('[data-m]', root).forEach(b => b.onclick = () => { k = +b.dataset.m; j = 0; hyb = false; tick(0); draw(); o.innerHTML = '<b>' + N(F[k].f) + ', ' + F[k].n + '.</b> How many resonance structures can you draw?'; });
    $('[data-s]', root).onclick = () => { hyb = false; j = (j + 1) % F[k].s.length; seen.add(k); tick(0); tick(1); draw(); o.innerHTML = '<b>Structure ' + (j + 1) + ' of ' + F[k].s.length + '.</b> The atoms stay put. Only a lone pair and a pair of bonding electrons have moved.'; };
    $('[data-h]', root).onclick = () => { hyb = !hyb; if (hyb) { tick(2); } draw(); o.innerHTML = hyb ? '<b>Dashed lines mark bonds between single and double.</b> ' + F[k].len : 'Back to resonance structure ' + (j + 1) + '.'; };
    draw(); o.innerHTML = '<b>' + N('O3') + ', ozone.</b> How many resonance structures can you draw?'; return {};
  };

  /* ================= Chapter 6 data for the shared labs ================= */
  Labs.decks.kinds6 = [
    { n: 'What kind of bond?', bins: [['Nonpolar', 'difference under 0.5'], ['Polar covalent', '0.5 up to 2.0'], ['Ionic', '2.0 or more']], c: [['H–H', 0, 'Identical atoms: a difference of 0.'], ['C–H', 0, '2.6 and 2.2: a difference of 0.4.'], ['C–S', 0, '2.6 and 2.6: no difference at all.'], ['B–H', 0, '2.0 and 2.2: a difference of 0.2.'], ['N–H', 1, '3.0 and 2.2: a difference of 0.8.'], ['O–H', 1, '3.4 and 2.2: a difference of 1.2.'], ['C–Cl', 1, '2.6 and 3.2: a difference of 0.6.'], ['Al–Cl', 1, '1.6 and 3.2: a difference of 1.6. A metal and a nonmetal, but not quite ionic by this rule.'], ['K–F', 2, '0.8 and 4.0: a difference of 3.2.'], ['Ca–O', 2, '1.0 and 3.4: a difference of 2.4.'], ['Na–Br', 2, '0.9 and 3.0: a difference of 2.1.']] },
    { n: 'Octet or exception?', proper: 1, bins: [['Octet', 'eight around every atom but H'], ['Fewer than eight', 'Be, B or Al in the middle'], ['Odd electrons', 'a free radical'], ['More than eight', 'period 3 or beyond']], c: [['CH4', 0, 'Carbon has four bonds: 8 electrons.'], ['NH3', 0, 'Three bonds and one lone pair: 8.'], ['CO2', 0, 'Two double bonds: 8 around carbon.'], ['BF3', 1, 'Three bonds and no lone pair: 6 around boron.'], ['BeH2', 1, 'Two bonds: only 4 around beryllium.'], ['AlCl3', 1, 'As a single molecule: 6 around aluminum.'], ['NO', 2, '5 + 6 = 11 valence electrons, an odd number.'], ['NO2', 2, '5 + 6 + 6 = 17, an odd number.'], ['SF6', 3, 'Six bonds: 12 electrons around sulfur.'], ['ClF3', 3, 'Three bonds and two lone pairs: 10 around chlorine.'], ['SF4', 3, 'Four bonds and one lone pair: 10 around sulfur.']] }];
  Labs.sets.board.ch6 = [
    ['Bonds', [['How many electrons are in a double bond?', 'Four: two pairs'], ['Which is shorter, a C–C or a C≡C bond?', 'C≡C, 120 pm against 154 pm'], ['What is a lone pair?', 'A pair of valence electrons that is not shared in a bond'], ['How many lone pairs does the O in H2O have?', 'Two']]],
    ['Electronegativity', [['Which element has the highest electronegativity?', 'Fluorine, 4.0'], ['Is a C–H bond polar or nonpolar?', 'Nonpolar: the difference is 0.4.'], ['Which atom in H–Cl carries the partial negative charge?', 'Chlorine'], ['In what unit are dipole moments usually given?', 'The debye, D']]],
    ['Lewis structures', [['How many valence electrons does CO2 have?', '16'], ['How many valence electrons does NH4^+ have?', '8'], ['How many lone pairs are in the Lewis structure of N2?', 'Two, one on each N'], ['Which atom goes in the middle of HCN?', 'Carbon']]],
    ['Formal charge', [['What is the formal charge on N in NH4^+?', '+1'], ['What must the formal charges in a molecule add up to?', 'Zero'], ['What is the formal charge on C in CN^−?', '−1'], ['Which is better: formal charges of 0, or of +1 and −1?', '0']]],
    ['Exceptions', [['How many electrons surround boron in BF3?', 'Six'], ['Why is NO a free radical?', 'It has 11 valence electrons, an odd number.'], ['Can a period 2 atom have more than eight electrons around it?', 'No'], ['In NH3 + BF3, which molecule is the Lewis acid?', 'BF3, which accepts the lone pair']]]];
})();
