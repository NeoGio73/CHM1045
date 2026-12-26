/* Live labs for Chapter 5. They share their tools with labs.js. Every lab runs from ordinary buttons and menus,
   every picture has a text description that changes with it, and all motion stops by itself within five seconds.
   Lattice energies: Burdge and Overby, Table 5.1. Ionic radii: Shannon, for six neighbors.
   Atomic masses: the table in Burdge and Overby, as in elements.js. */
(() => {
  const { M, N, $, $$, calm, C, shuffle, press, out, canvas, loop, proc, ticks, R, mn, pw, tx, side, SVG, range } = window.LabKit, Labs = window.Labs, EL = window.EL;
  const green = '#1B6E3C', mid = 'text-anchor="middle"', fat = 'style="font-weight:800"', btn = (a, t, go) => '<button type="button"' + (go ? ' class="go"' : '') + ' ' + a + '>' + t + '</button>';
  const name = s => EL.by(s)[1].toLowerCase(), cap = s => s[0].toUpperCase() + s.slice(1), mass = s => +EL.by(s)[2], ms = s => EL.by(s)[2];
  const ion = (s, q) => s + '^' + (Math.abs(q) > 1 ? Math.abs(q) : '') + (q > 0 ? '+' : '−');
  const SUBS = '₀₁₂₃₄₅₆₇₈₉', plain = s => M.uni(String(s).replace(/([A-Za-z)])(\d+)/g, (w, a, d) => a + [...d].map(c => SUBS[c]).join('')));
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  const wrap = (s, n) => s.split(' ').reduce((L, w) => { if ((L[L.length - 1] + ' ' + w).trim().length > n) L.push(w); else L[L.length - 1] = (L[L.length - 1] + ' ' + w).trim(); return L; }, ['']);
  const box = (x, y, w, h, on, r = 18) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + (on ? C.gold : '#fff') + '" stroke="' + C.navy + '" stroke-width="' + (on ? 7 : 3) + '"/>';
  /* atoms counted from a formula, in the order they first appear: Ca(OH)2 gives Ca 1, O 2, H 2 */
  function parse(f) {
    const tot = new Map(), add = (m, e, n) => m.set(e, (m.get(e) || 0) + n);
    f.split('·').forEach(part => {
      let k = 1; part = part.replace(/^(\d+)/, (w, d) => { k = +d; return ''; }); const st = [new Map()];
      part.replace(/([A-Z][a-z]?)(\d*)|(\()|\)(\d*)/g, (w, e, n, o, m) => { if (e) add(st[st.length - 1], e, +n || 1); else if (o) st.push(new Map()); else { const g = st.pop(), t = +m || 1; g.forEach((v, x) => add(st[st.length - 1], x, v * t)); } return ''; });
      st[0].forEach((v, x) => add(tot, x, v * k));
    });
    return [...tot];
  }
  /* formula mass the way the book adds it: each product to four significant figures, the sum to the fewest decimal places */
  function fmass(f) {
    const rows = parse(f).map(([e, n]) => { const s = n === 1 ? ms(e) : (n * mass(e)).toPrecision(4); return { e, n, m: ms(e), s, v: +s }; });
    const dp = Math.min(...rows.map(r => (r.s.split('.')[1] || '').length)), tot = rows.reduce((a, r) => a + r.v, 0);
    return { rows, tot: tot.toFixed(dp), v: +tot.toFixed(dp) };
  }
  Labs.fmass = fmass; Labs.parse = parse;

  /* ================= cover: a sodium chloride crystal builds up, one ion at a time ================= */
  Labs.cover5 = root => {
    const W = 1920, H = 1080, x = canvas(root, W, H), b = $('button', root.closest('.slide')), n = 4, L = [];
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) for (let k = 0; k < n; k++) L.push({ i, j, k, na: (i + j + k) % 2 === 0 });
    const P = ({ i, j, k }) => { const s = 128; return [1440 + (i - k) * s * .866, 525 + (i + k) * s * .5 - j * s * .92]; };
    L.sort((a, c) => (a.i + a.k - a.j * .01) - (c.i + c.k - c.j * .01) || a.j - c.j);
    const ball = (X, Y, r, f, e) => { const g = x.createRadialGradient(X - r * .35, Y - r * .4, r * .1, X, Y, r); g.addColorStop(0, '#fff'); g.addColorStop(.35, f); g.addColorStop(1, e); x.beginPath(); x.arc(X, Y, r, 0, 7); x.fillStyle = g; x.fill(); x.lineWidth = 3; x.strokeStyle = C.navy; x.stroke(); };
    let t = 0;
    const draw = m => { x.clearRect(0, 0, W, H); L.slice(0, m).sort((a, c) => (a.i + a.k + a.j) - (c.i + c.k + c.j)).forEach(a => { const [X, Y] = P(a); a.na ? ball(X, Y, 34, C.gold, '#B88F00') : ball(X, Y, 62, C.sky, '#2F6FA8'); }); };
    const stop = () => { l.off(); b.textContent = t > 4.6 ? 'Play motion again' : 'Play motion'; }, play = () => { if (t > 4.6) t = 0; l.on(); b.textContent = 'Pause motion'; };
    const l = loop(dt => { t += dt; draw(Math.round(L.length * Math.min(1, t / 4.4))); if (t > 4.6) stop(); });
    b.onclick = () => l.live ? stop() : play(); if (calm.matches) { t = 5; draw(99); } b.textContent = 'Play motion';
    return { show() { if (!calm.matches && t === 0) play(); }, hide: stop };
  };

  /* ================= Lewis dot symbols, and the ions they make ================= */
  Labs.dots = root => {
    const T = [['Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne'], ['Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar'], ['K', 'Ca', 'Ga', '', '', 'Se', 'Br', 'Kr']];
    const NG = { 2: 'helium', 10: 'neon', 18: 'argon', 36: 'krypton' }, Zof = s => EL.E.findIndex(e => e[0] === s) + 1;
    let e = 'Mg', shown = false, made = false; const did = { m: 0, n: 0 };
    side(root, SVG(1120, 640), proc(['<p>Pick an element. Say how many dots, then show them.</p><div class="ptab" role="group" aria-label="Elements">' + T.map(r => r.map(s => s ? btn('data-e="' + s + '" aria-label="' + s + ', ' + name(s) + '"', s) : '<span></span>').join('')).join('') + '</div>' + btn('data-d', 'Show the dots', 1), '<p>Lose dots or gain them? Make its ion.</p>' + btn('data-i', 'Make the ion', 1), '<p>Make an ion from a metal and from a nonmetal. Which noble gas matches each?</p>']), 1);
    const s = $('svg', root), o = $('.out', root), tick = ticks(root);
    const val = s => { const g = EL.by(s)[4]; return g > 12 ? g - 10 : g; };
    const kind = s => { const v = val(s); if (v === 8) return 0; if (v <= 3 && s !== 'B') return v; if (v >= 5) return v - 8; return null; };
    const SPOT = [[0, -1], [1, 0], [0, 1], [-1, 0]];
    function dots(X, Y, sym, n, gain = 0, z = 150) {
      // one dot per side first (top, right, bottom, left), then pairs. Gained electrons are open rings.
      const w = sym.length > 1 ? z * .62 : z * .36, h = z * .52; let g = tx(X, Y + z * .34, sym, z, mid + ' ' + fat), k = 0;
      for (let pass = 0; pass < 2; pass++) for (let q = 0; q < 4; q++) { if (k >= n + gain) break; const [dx, dy] = SPOT[q], off = n + gain > 4 || pass ? (pass ? 1 : -1) * 22 : 0, px = X + dx * (w + 36) + (dy ? off : 0), py = Y + dy * (h + 34) + (dx ? off : 0), ring = k >= n; g += '<circle cx="' + px + '" cy="' + py + '" r="' + (ring ? 13 : 15) + '" fill="' + (ring ? '#fff' : C.navy) + '" stroke="' + C.navy + '" stroke-width="' + (ring ? 6 : 0) + '"/>'; k++; }
      return g;
    }
    function draw() {
      const v = val(e), q = kind(e), nm = cap(name(e)); let h = tx(280, 70, 'Atom', 36, mid + ' ' + fat) + tx(840, 70, 'Ion', 36, mid + ' ' + fat), say = nm + ' atom: ';
      if (shown) { h += dots(280, 300, e, v); say += v + ' valence ' + (v > 1 ? 'electrons' : 'electron') + ', drawn as dots around the symbol ' + e + '.'; }
      else { h += tx(280, 351, e, 150, mid + ' ' + fat) + tx(280, 470, 'How many dots?', 32, mid); say += 'symbol ' + e + ', dots hidden.'; }
      if (made) {
        if (q === 0) { h += tx(840, 300, 'No ion', 46, mid + ' ' + fat) + tx(840, 360, 'It already has 8.', 32, mid); say += ' It already has eight valence electrons, so it does not form an ion.'; }
        else if (q === null) { h += tx(840, 280, 'No simple ion', 44, mid + ' ' + fat) + tx(840, 340, 'It shares electrons instead.', 32, mid); say += ' It rarely forms a simple ion. It shares electrons instead.'; }
        else if (q > 0) { h += tx(840, 351, ion(e, q), 150, mid + ' ' + fat) + '<path d="M500 300h150" stroke="' + C.navy + '" stroke-width="6" marker-end="url(#ar5)"/>' + tx(575, 270, 'loses ' + q, 30, mid + ' ' + fat); say += ' The ion, ' + M.say(ion(e, q)) + ', has lost ' + (q > 1 ? 'all ' + q + ' dots' : 'its only dot') + '.'; }
        else { const g = -q, X = 840; h += dots(X, 300, e, v, g, 140) + '<path d="M' + (X - 190) + ' 140h-26v320h26M' + (X + 190) + ' 140h26v320h-26" fill="none" stroke="' + C.navy + '" stroke-width="7"/>' + tx(X + 250, 160, (g > 1 ? g : '') + '−', 60, mid + ' ' + fat) + '<path d="M500 300h100" stroke="' + C.navy + '" stroke-width="6" marker-end="url(#ar5)"/>' + tx(550, 270, 'gains ' + g, 30, mid + ' ' + fat); say += ' The ion, ' + M.say(ion(e, q)) + ', has gained ' + g + ', shown as ' + (g > 1 ? g + ' open circles' : 'an open circle') + '. Brackets go around all eight dots, with the charge outside.'; }
        if (q) { const z = Zof(e) - q; if (NG[z]) { h += tx(560, 590, 'Same number of electrons as ' + NG[z] + ': ' + z, 32, mid + ' ' + fat); say += ' It now has ' + z + ' electrons, like ' + NG[z] + '.'; } else { h += tx(560, 590, z + ' electrons: argon’s 18, plus a full 3d subshell', 30, mid + ' ' + fat); say += ' It now has ' + z + ' electrons: the 18 of argon plus a full 3d subshell.'; } }
      }
      h += '<g aria-hidden="true"><circle cx="70" cy="532" r="13" fill="' + C.navy + '"/>' + tx(96, 542, 'its own electron', 26) + '<circle cx="380" cy="532" r="12" fill="#fff" stroke="' + C.navy + '" stroke-width="6"/>' + tx(406, 542, 'gained electron', 26) + '</g>';
      s.innerHTML = '<defs><marker id="ar5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="' + C.navy + '"/></marker></defs>' + h; s.setAttribute('aria-label', say);
      $$('[data-e]', root).forEach(b => b.setAttribute('aria-pressed', b.dataset.e === e)); $('[data-i]', root).disabled = !shown;
    }
    $$('[data-e]', root).forEach(b => b.onclick = () => { e = b.dataset.e; shown = made = false; o.textContent = cap(name(e)) + ': how many dots?'; draw(); });
    $('[data-d]', root).onclick = () => { shown = true; tick(0); const v = val(e), g = EL.by(e)[4]; o.innerHTML = '<b>' + v + (v > 1 ? ' dots.' : ' dot.') + '</b> ' + cap(name(e)) + ' is in Group ' + g + ', so it has ' + v + ' valence ' + (v > 1 ? 'electrons' : 'electron') + '. ' + (v > 4 ? 'After one dot on each side, the rest pair up.' : 'One dot per side until all four sides have one.'); draw(); };
    $('[data-i]', root).onclick = () => {
      made = true; tick(1); const q = kind(e), nm = cap(name(e));
      if (q > 0) did.m = 1; if (q < 0) did.n = 1; tick(2, did.m && did.n);
      o.innerHTML = q === 0 ? '<b>' + nm + ' is a noble gas.</b> Eight valence electrons already, so no ion.' : q === null ? '<b>' + nm + ' rarely forms a simple ion.</b> It shares electrons in covalent bonds instead.' : q > 0 ? '<b>' + N(ion(e, q)) + ':</b> a metal loses its ' + (q > 1 ? q + ' valence electrons' : 'valence electron') + '. No dots are left.' + (e === 'Ga' ? ' The ion is not like a noble gas: under the lost electrons is a full 3d subshell.' : '') : '<b>' + N(ion(e, q)) + ':</b> a nonmetal gains ' + (-q) + ' to reach eight. Brackets show that all eight belong to the ion.';
      draw();
    };
    o.textContent = 'Magnesium: how many dots?'; draw(); return {};
  };

  /* ================= lattice energy: which crystal holds together more strongly? ================= */
  Labs.lattice = root => {
    const RAD = { Li: 76, Na: 102, K: 138, Mg: 72, F: 133, Cl: 181, Br: 196, I: 220, O: 140 };
    const LE = { LiF: [1017, '845 °C'], LiI: [732, '450 °C'], NaCl: [788, '801 °C'], KCl: [699, '772 °C'], KBr: [689, '735 °C'], KI: [632, '680 °C'], MgO: [3890, '2800 °C'], Na2O: [2570, 'none: it sublimes at 1275 °C'], MgCl2: [2527, '714 °C'] };
    const IONS = { LiF: [['Li', 1], ['F', -1]], LiI: [['Li', 1], ['I', -1]], NaCl: [['Na', 1], ['Cl', -1]], KCl: [['K', 1], ['Cl', -1]], KBr: [['K', 1], ['Br', -1]], KI: [['K', 1], ['I', -1]], MgO: [['Mg', 2], ['O', -2]], Na2O: [['Na', 1], ['O', -2]], MgCl2: [['Mg', 2], ['Cl', -1]] };
    const CN = { LiF: 'lithium fluoride', LiI: 'lithium iodide', NaCl: 'sodium chloride', KCl: 'potassium chloride', KBr: 'potassium bromide', KI: 'potassium iodide', MgO: 'magnesium oxide', Na2O: 'sodium oxide', MgCl2: 'magnesium chloride' };
    const PAIRS = [['LiF', 'LiI', 'Same charges. Iodide is much larger, so its ions sit farther apart.'], ['NaCl', 'KCl', 'Same charges. Sodium ions are smaller than potassium ions, so the ions are closer.'], ['NaCl', 'MgO', 'Charges first: 2 × 2 = 4 against 1 × 1 = 1. MgO also has the closer ions.'], ['KBr', 'KI', 'Same charges. Bromide is smaller than iodide.'], ['NaCl', 'Na2O', 'The oxide ion has twice the charge of chloride. Charge beats size.'], ['MgCl2', 'NaCl', 'The magnesium ion has twice the charge of the sodium ion.']].map(p => Math.random() < .5 ? p : [p[1], p[0], p[2]]);
    let i = 0, pick = null; const done = new Set();
    side(root, SVG(1120, 640), proc(['<p>Tap the compound you predict has the larger lattice energy.</p><div class="row" data-ch></div>', '<p>Check the reason: compare the charges first, then the distance between ion centers.</p>', '<p>Do all six pairs.</p>' + btn('data-n', 'Next pair')]), 1);
    const s = $('svg', root), o = $('.out', root), tick = ticks(root), K = .5;
    function pair(f, X0, show) {
      const [[a, qa], [b, qb]] = IONS[f], ra = RAD[a] * K, rb = RAD[b] * K, w = 2 * ra + 2 * rb, x0 = X0 - w / 2, ya = 250;
      let h = tx(X0, 76, f, 52, mid + ' ' + fat);
      h += '<circle cx="' + (x0 + ra) + '" cy="' + ya + '" r="' + ra + '" fill="' + C.gold + '" stroke="' + C.navy + '" stroke-width="4"/><circle cx="' + (x0 + 2 * ra + rb) + '" cy="' + ya + '" r="' + rb + '" fill="' + C.sky + '" stroke="' + C.navy + '" stroke-width="4"/>';
      h += tx(x0 + ra, ya + 11, ion(a, qa), ra < 45 ? 26 : 32, mid + ' ' + fat) + tx(x0 + 2 * ra + rb, ya + 12, ion(b, qb), 34, mid + ' ' + fat);
      const d = RAD[a] + RAD[b]; h += '<path d="M' + (x0 + ra) + ' 380h' + (ra + rb) + '" stroke="' + C.navy + '" stroke-width="4"/><path d="M' + (x0 + ra) + ' 366v28M' + (x0 + 2 * ra + rb) + ' 366v28" stroke="' + C.navy + '" stroke-width="4"/>' + tx(X0, 424, 'r = ' + d + ' pm', 30, mid + ' ' + fat) + tx(X0, 466, 'Charges: ' + Math.abs(qa) + ' × ' + Math.abs(qb) + ' = ' + Math.abs(qa * qb), 30, mid);
      if (show) { const v = LE[f][0], L = 400 * v / 3890; h += '<rect x="' + (X0 - 200) + '" y="508" width="' + Math.max(L, 6) + '" height="48" fill="' + (f === win() ? C.gold : '#C3CCD8') + '" stroke="' + C.navy + '" stroke-width="3"/>' + tx(X0 - 200 + Math.max(L, 6) + 12 > X0 + 120 ? X0 - 190 : X0 - 200 + Math.max(L, 6) + 12, 545, v + ' kJ/mol', 28, fat); }
      else h += tx(X0, 545, 'Lattice energy: ?', 30, mid + ' ' + fat);
      return { h, say: f + ': ' + M.say(ion(a, qa)) + ' and ' + M.say(ion(b, qb)) + ', centers ' + d + ' picometers apart; charges multiply to ' + Math.abs(qa * qb) + (show ? '; lattice energy ' + LE[f][0] + ' kilojoules per mole' : '') + '.' };
    }
    const win = () => { const [a, b] = PAIRS[i]; return LE[a][0] > LE[b][0] ? a : b; };
    function draw() {
      const [a, b] = PAIRS[i], A = pair(a, 280, pick), B = pair(b, 840, pick);
      s.innerHTML = '<path d="M560 40V600" stroke="' + C.line + '" stroke-width="3" stroke-dasharray="10 10"/>' + A.h + B.h; s.setAttribute('aria-label', 'Pair ' + (i + 1) + ' of 6, ions drawn to scale. ' + A.say + ' ' + B.say);
      $('[data-ch]', root).innerHTML = [a, b].map(f => btn('data-f="' + f + '" aria-pressed="' + (pick === f) + '" aria-label="' + f + ', ' + CN[f] + '"', N(f))).join(''); $$('[data-f]', root).forEach(x => x.onclick = () => choose(x.dataset.f));
      $('[data-n]', root).textContent = done.size === 6 ? 'Start again' : 'Next pair';
    }
    function choose(f) {
      pick = f; done.add(i); tick(0); tick(1); tick(2, done.size === 6); draw(); $('[data-f="' + f + '"]', root).focus({ preventScroll: true });
      const w = win(), [a, b] = PAIRS[i], lo = w === a ? b : a; o.innerHTML = '<b>' + (f === w ? 'Yes: ' : 'Not this time: ') + N(w) + ', ' + LE[w][0] + ' kJ/mol, against ' + LE[lo][0] + '.</b> ' + N(PAIRS[i][2]);
    }
    $('[data-n]', root).onclick = () => { if (done.size === 6) { done.clear(); [0, 1, 2].forEach(k => tick(k, false)); i = 0; } else i = (i + 1) % 6; pick = null; o.textContent = 'Pair ' + (i + 1) + ' of 6. Which crystal is harder to pull apart?'; draw(); };
    o.textContent = 'Pair 1 of 6. Which crystal is harder to pull apart?'; draw(); return {};
  };

  /* ================= build an ionic compound: add ions until the charges cancel ================= */
  const CAT = [['Na', 1, 'sodium'], ['K', 1, 'potassium'], ['Mg', 2, 'magnesium'], ['Ca', 2, 'calcium'], ['Al', 3, 'aluminum'], ['Fe', 2, 'iron(II)'], ['Fe', 3, 'iron(III)'], ['Cu', 2, 'copper(II)'], ['NH4', 1, 'ammonium']];
  const AN = [['Cl', 1, 'chloride'], ['O', 2, 'oxide'], ['S', 2, 'sulfide'], ['N', 3, 'nitride'], ['OH', 1, 'hydroxide'], ['NO3', 1, 'nitrate'], ['SO4', 2, 'sulfate'], ['CO3', 2, 'carbonate'], ['PO4', 3, 'phosphate']];
  const NOPE = new Set(['NH41O', 'NH41N', 'Al3CO3', 'Fe3CO3', 'Fe2N', 'Fe3N', 'Cu2N']); // combinations with no stable compound
  const poly = s => /\d|[A-Z].*[A-Z]/.test(s), part = (s, n) => n === 1 ? s : poly(s) ? '(' + s + ')' + n : s + n;
  Labs.formula = root => {
    let c = 4, a = 1, nc = 1, na = 1; const seen = new Set();
    side(root, SVG(1120, 640), proc(['<p>Choose the two ions.</p><div class="row"><label>Cation <select data-c>' + CAT.map(([s, q, nm], j) => '<option value="' + j + '">' + plain(ion(s, q)) + '  ' + nm + '</option>').join('') + '</select></label><label>Anion <select data-a>' + AN.map(([s, q, nm], j) => '<option value="' + j + '">' + plain(ion(s, -q)) + '  ' + nm + '</option>').join('') + '</select></label></div>', '<p>Add ions until the total charge is zero.</p><div class="row">' + btn('data-p="c"', 'Add a cation') + btn('data-p="a"', 'Add an anion') + btn('data-x', 'Clear') + '</div>', '<p>Read the formula and the name. Then make one that needs parentheses.</p>']), 1);
    $('[data-c]', root).value = c; $('[data-a]', root).value = a;
    const s = $('svg', root), o = $('.out', root), tick = ticks(root);
    function draw() {
      const [cs, cq, cn] = CAT[c], [as, aq, an] = AN[a], pos = nc * cq, neg = na * aq, tot = pos - neg; let h = '';
      h += tx(40, 60, 'Cations', 30, fat) + tx(40, 300, 'Anions', 30, fat);
      for (let k = 0; k < nc; k++) h += '<circle cx="' + (110 + k * 120) + '" cy="160" r="52" fill="' + C.gold + '" stroke="' + C.navy + '" stroke-width="4"/>' + tx(110 + k * 120, 170, ion(cs, cq), cs.length > 2 ? 24 : 30, mid + ' ' + fat);
      for (let k = 0; k < na; k++) h += '<circle cx="' + (110 + k * 120) + '" cy="400" r="56" fill="' + C.sky + '" stroke="' + C.navy + '" stroke-width="4"/>' + tx(110 + k * 120, 410, ion(as, -aq), as.length > 1 ? 24 : 30, mid + ' ' + fat);
      if (!nc) h += tx(110, 170, 'none yet', 28); if (!na) h += tx(110, 410, 'none yet', 28);
      const bar = (y, v, t) => '<rect x="40" y="' + y + '" width="' + Math.max(v * 52, 4) + '" height="34" fill="' + (t ? C.gold : C.sky) + '" stroke="' + C.navy + '" stroke-width="3"/>' + tx(Math.max(v * 52, 4) + 56, y + 28, (t ? '+' : '−') + v, 28, fat);
      h += tx(40, 512, 'Positive charge', 26) + bar(520, pos, 1) + tx(40, 584, 'Negative charge', 26) + bar(592, neg, 0);
      const f = part(cs, nc / gcd(nc, na) || 1) + part(as, na / gcd(nc, na) || 1);
      h += tx(1080, 548, 'Total: ' + (tot > 0 ? '+' : tot < 0 ? '−' : '') + Math.abs(tot), 44, 'text-anchor="end" ' + fat);
      if (!tot && nc) h += tx(1080, 612, f, 52, 'text-anchor="end" ' + fat);
      s.innerHTML = h; s.setAttribute('aria-label', nc + ' ' + cn + (nc === 1 ? ' ion' : ' ions') + ', ' + M.say(ion(cs, cq)) + ', and ' + na + ' ' + an + (na === 1 ? ' ion' : ' ions') + ', ' + M.say(ion(as, -aq)) + '. Positive charge ' + pos + ', negative charge ' + neg + ', total ' + (tot > 0 ? 'plus ' : tot < 0 ? 'minus ' : '') + Math.abs(tot) + '.' + (!tot && nc ? ' Formula: ' + M.say(f) + '.' : ''));
      $$('[data-p]', root).forEach(b => b.disabled = (b.dataset.p === 'c' ? nc : na) >= 6);
      return { tot, f, cn, an };
    }
    function msg() {
      const r = draw(), g = gcd(nc, na);
      if (!nc || !na) return o.textContent = 'Add both kinds of ion.';
      if (r.tot) return o.innerHTML = 'Total charge ' + (r.tot > 0 ? '+' : '−') + Math.abs(r.tot) + '. Add ' + (r.tot > 0 ? 'an anion.' : 'a cation.');
      tick(1); tick(0);
      const cs = CAT[c][0], as = AN[a][0]; if ((poly(cs) && nc / g > 1) || (poly(as) && na / g > 1)) seen.add('p'); tick(2, seen.has('p'));
      o.innerHTML = '<b>' + N(r.f) + ', ' + cap(r.cn) + ' ' + r.an + '.</b> ' + (g > 1 ? 'Neutral, but a formula uses the smallest whole numbers, so divide both counts by ' + g + '. ' : '') + (poly(cs) || poly(as) ? 'Parentheses go around a polyatomic ion only when there is more than one of it. ' : '') + 'The name never says how many: the charges already decide that.' + (NOPE.has(CAT[c][0] + CAT[c][1] + AN[a][0]) ? ' <b>One warning:</b> this formula follows the rules, but the compound is not stable enough to make. A correct formula does not prove that a compound exists.' : '');
    }
    $('[data-c]', root).onchange = e => { c = +e.target.value; nc = na = 1; msg(); }; $('[data-a]', root).onchange = e => { a = +e.target.value; nc = na = 1; msg(); };
    $$('[data-p]', root).forEach(b => b.onclick = () => { if (b.dataset.p === 'c') nc++; else na++; msg(); if (b.disabled) $('[data-p]:not([disabled])', root)?.focus(); });
    $('[data-x]', root).onclick = () => { nc = na = 0; msg(); }; msg(); return {};
  };

  /* ================= name a compound, one decision at a time ================= */
  Labs.namer = root => {
    const L = shuffle([['KBr', 1, 0, 'potassium bromide', 'Potassium is in Group 1, so it is always K^+. No numeral.'], ['CaCl2', 1, 0, 'calcium chloride', 'Ionic names never use prefixes. The 2 follows from the charges.'], ['FeCl3', 1, 1, 'iron(III) chloride', 'Three chloride ions make −3, so the iron ion must be Fe^3+.'], ['CuO', 1, 1, 'copper(II) oxide', 'One oxide ion is −2, so the copper ion must be Cu^2+.'], ['Cu2O', 1, 1, 'copper(I) oxide', 'One oxide ion is −2, shared by two copper ions, so each is Cu^+.'], ['PbO2', 1, 1, 'lead(IV) oxide', 'Two oxide ions make −4, so the lead ion must be Pb^4+.'], ['Mg(NO3)2', 1, 0, 'magnesium nitrate', 'Nitrate, NO3^−, keeps its own name. Magnesium is always Mg^2+.'], ['NH4Cl', 1, 0, 'ammonium chloride', 'No metal, but NH4^+ is a cation, so the compound is ionic.'], ['N2O5', 0, 2, 'dinitrogen pentoxide', 'Penta- drops its a before oxide.'], ['PCl3', 0, 1, 'phosphorus trichloride', 'There is one phosphorus atom, and mono- is never used for the first element.'], ['CO', 0, 1, 'carbon monoxide', 'Mono- does appear on the second element, and its o drops before oxide.'], ['SF6', 0, 1, 'sulfur hexafluoride', 'Hexa- means 6.'], ['Cl2O7', 0, 2, 'dichlorine heptoxide', 'Hepta- means 7. Its a drops before oxide.'], ['SO3', 0, 1, 'sulfur trioxide', 'Tri- means 3. There is one sulfur atom, so no prefix on sulfur.']]);
    let i = 0, st = 0, a1 = null, a2 = null; const did = new Set();
    side(root, SVG(1120, 640), proc(['<p>Is there a metal, or the ammonium ion, NH4^+?</p><div class="row">' + btn('data-q1="1"', 'Yes') + btn('data-q1="0"', 'No') + '</div>', '<p data-l2>Next question</p><div class="row">' + btn('data-q2="1"', 'Yes') + btn('data-q2="0"', 'No') + '</div>', '<p>Say the name out loud. Then show it.</p><div class="row">' + btn('data-s', 'Show the name', 1) + btn('data-n', 'Next compound') + '</div>']), 1);
    $('.proc li:first-child p', root).innerHTML = N('Is there a metal, or the ammonium ion, NH4^+?');
    const s = $('svg', root), o = $('.out', root), tick = ticks(root);
    function draw() {
      const [f, ionic, r, nm] = L[i], q1 = st >= 1, q2 = st >= 2, path = a => q1 && ionic === a, show = st >= 3;
      let h = tx(560, 70, f, 64, mid + ' ' + fat);
      h += box(330, 100, 460, 92, !q1) + tx(560, 158, 'Metal or NH4^+?', 34, mid + ' ' + fat);
      h += '<path d="M450 192L280 248M670 192L840 248" stroke="' + C.navy + '" stroke-width="4"/>' + tx(330, 225, 'Yes', 28, mid + ' ' + fat) + tx(790, 225, 'No', 28, mid + ' ' + fat);
      h += box(30, 250, 500, 110, path(1) && !q2) + tx(280, 296, 'Ionic. Can the cation', 30, mid + ' ' + fat) + tx(280, 336, 'have more than one charge?', 30, mid + ' ' + fat);
      h += box(590, 250, 500, 110, path(0) && !q2) + tx(840, 296, 'Molecular. Is there more', 30, mid + ' ' + fat) + tx(840, 336, 'than one of the first atom?', 30, mid + ' ' + fat);
      const leaf = (x, w, t1, t2, on) => box(x, 410, w, 100, on) + tx(x + w / 2, 452, t1, 28, mid + ' ' + fat) + tx(x + w / 2, 490, t2, 26, mid);
      h += '<path d="M160 360v50M400 360v50M720 360v50M960 360v50" stroke="' + C.navy + '" stroke-width="4"/>';
      h += leaf(30, 250, 'Yes', 'Roman numeral', q2 && ionic && r === 1) + leaf(290, 240, 'No', 'no numeral', q2 && ionic && r === 0) + leaf(590, 250, 'Yes', 'di-, tri-, tetra-…', q2 && !ionic && r === 2) + leaf(850, 240, 'No', 'no prefix first', q2 && !ionic && r === 1);
      h += show ? tx(560, 600, nm, 50, mid + ' ' + fat) : tx(560, 600, 'Name: ?', 40, mid + ' ' + fat);
      s.innerHTML = h;
      const where = !q1 ? 'First question: is there a metal or ammonium ion?' : q2 ? (ionic ? (r ? 'Ionic, with a Roman numeral.' : 'Ionic, no numeral.') : (r === 2 ? 'Molecular, with a prefix on the first element too.' : 'Molecular, no prefix on the first element.')) : (ionic ? 'Ionic. Next: can the cation have more than one charge?' : 'Molecular. Next: is there more than one atom of the first element?');
      s.setAttribute('aria-label', 'Naming flowchart for ' + M.say(f) + '. ' + where + (show ? ' Name: ' + nm + '.' : ''));
      $('[data-l2]', root).textContent = !q1 ? 'Next question appears here.' : ionic ? 'Can the cation have more than one charge?' : 'Is there more than one atom of the first element?';
      $$('[data-q2]', root).forEach(b => b.disabled = !q1 || q2); $$('[data-q1]', root).forEach(b => b.disabled = q1); $('[data-s]', root).disabled = !q2 || show;
      press($$('[data-q1]', root), $$('[data-q1]', root).find(b => +b.dataset.q1 === a1)); press($$('[data-q2]', root), $$('[data-q2]', root).find(b => +b.dataset.q2 === a2));
    }
    $$('[data-q1]', root).forEach(b => b.onclick = () => { const v = +b.dataset.q1, [f, ionic] = L[i]; if (v === ionic) { a1 = v; st = 1; tick(0); o.innerHTML = '<b>' + (ionic ? 'Ionic.' : 'Molecular.') + '</b> ' + (ionic ? (f.startsWith('NH4') ? 'The ammonium ion counts as the cation.' : 'A metal cation and an anion.') : 'Nonmetals only, sharing electrons.'); draw(); $('[data-q2="1"]', root).focus({ preventScroll: true }); } else o.innerHTML = '<b>Look again.</b> ' + (ionic ? 'Find the metal, or NH4^+, at the start of the formula.' : 'Every element in it is a nonmetal.').replace('NH4^+', N('NH4^+')); });
    $$('[data-q2]', root).forEach(b => b.onclick = () => { const v = +b.dataset.q2, [, ionic, r] = L[i], ok = ionic ? v === r : v === (r === 2 ? 1 : 0); if (ok) { a2 = v; st = 2; tick(1); o.innerHTML = '<b>Right.</b> ' + (ionic ? (r ? 'This metal can form more than one cation, so the name needs its charge in Roman numerals.' : L[i][0].startsWith('NH4') ? 'Ammonium has only one charge, +1, so no numeral.' : 'This metal forms only one cation, so no numeral.') : (r === 2 ? 'Use a prefix for both elements.' : 'No prefix for the first element. Use one for the second.')); draw(); $('[data-s]', root).focus({ preventScroll: true }); } else o.innerHTML = '<b>Not quite.</b> ' + (ionic ? 'Main group metals in Groups 1 and 2, and aluminum, have one charge. Most transition metals, and tin and lead, have more than one.' : 'Count the atoms of the first element in the formula.'); });
    $('[data-s]', root).onclick = () => { st = 3; did.add(i); tick(2, did.size >= 3); o.innerHTML = '<b>' + cap(L[i][3]) + '.</b> ' + N(L[i][4]); draw(); $('[data-n]', root).focus({ preventScroll: true }); };
    $('[data-n]', root).onclick = () => { i = (i + 1) % L.length; st = 0; a1 = a2 = null; [0, 1].forEach(k => tick(k, false)); o.textContent = 'Compound ' + (i + 1) + ' of ' + L.length + '.'; draw(); $('[data-q1="1"]', root).focus({ preventScroll: true }); };
    o.textContent = 'Compound 1 of ' + L.length + '.'; draw(); return {};
  };

  /* ================= oxoanions and oxoacids ================= */
  Labs.oxo = root => {
    const FAM = [{ e: 'Cl', b: 'chlor', ac: 'chlor', ate: 3, q: 1, lo: 1, hi: 4 }, { e: 'N', b: 'nitr', ac: 'nitr', ate: 3, q: 1, lo: 2, hi: 3 }, { e: 'S', b: 'sulf', ac: 'sulfur', ate: 4, q: 2, lo: 3, hi: 4 }, { e: 'C', b: 'carbon', ac: 'carbon', ate: 3, q: 2, lo: 3, hi: 3 }, { e: 'P', b: 'phosph', ac: 'phosphor', ate: 4, q: 3, lo: 4, hi: 4 }];
    let F = FAM[0], nO = 3, nH = 0; const acids = new Set();
    side(root, SVG(1120, 640), proc(['<p>Start at the -ate ion. Take away one O at a time.</p><div class="row">' + FAM.map((f, k) => btn('data-f="' + k + '"', cap(name(f.e)))).join('') + '</div><div class="row">' + btn('data-o="-1"', 'Take away an O') + btn('data-o="1"', 'Add an O') + '</div>', '<p>Add H^+ ions one at a time. Watch the charge and the name.</p><div class="row">' + btn('data-h="1"', 'Add a hydrogen ion') + btn('data-h="-1"', 'Take one away') + '</div>', '<p>Add H^+ until the charge is zero: that is the acid. Make acids from an -ate ion and from an -ite ion.</p>']), 1);
    $$('.proc p', root).forEach(p => p.innerHTML = N(p.textContent));
    const s = $('svg', root), o = $('.out', root), tick = ticks(root);
    const end = k => k > 0 ? ['per', 'ate'] : k === 0 ? ['', 'ate'] : k === -1 ? ['', 'ite'] : ['hypo', 'ite'];
    const anion = (f, n) => { const [p, e] = end(n - f.ate); return p + f.b + e; };
    const acid = (f, n) => { const [p, e] = end(n - f.ate); return p + f.ac + (e === 'ate' ? 'ic' : 'ous') + ' acid'; };
    const formula = (f, n, h) => (h ? 'H' + (h > 1 ? h : '') : '') + f.e + 'O' + (n > 1 ? n : '') + (f.q - h ? '^' + (f.q - h > 1 ? f.q - h : '') + '−' : '');
    const label = (f, n, h) => h === f.q ? acid(f, n) : (h ? (h > 1 ? 'dihydrogen ' : 'hydrogen ') : '') + anion(f, n) + ' ion';
    function draw() {
      let h = tx(40, 56, 'Rungs for ' + name(F.e), 30, fat);
      [1, 0, -1, -2].forEach((k, j) => { const n = F.ate + k, y = 84 + j * 128, ok = n >= F.lo && n <= F.hi, on = n === nO; h += box(40, y, 400, 104, on) + tx(240, y + 44, ['per-…-ate', '-ate', '-ite', 'hypo-…-ite'][j], 30, mid + ' ' + fat) + tx(240, y + 86, ok ? formula(F, n, 0) : 'not common', 28, mid + (ok ? '' : ' style="font-style:italic"')); });
      const f = formula(F, nO, nH), q = F.q - nH; h += tx(790, 190, f, 96, mid + ' ' + fat) + tx(790, 280, label(F, nO, nH), 40, mid + ' ' + fat) + tx(790, 340, q ? 'Charge: ' + (q > 1 ? q : '') + '−' : 'No charge: an acid', 32, mid);
      for (let k = 0; k < F.q; k++) h += '<circle cx="' + (790 + (k - (F.q - 1) / 2) * 96) + '" cy="440" r="36" fill="' + (k < nH ? C.gold : '#fff') + '" stroke="' + C.navy + '" stroke-width="4"' + (k < nH ? '' : ' stroke-dasharray="8 6"') + '/>' + tx(790 + (k - (F.q - 1) / 2) * 96, 451, k < nH ? 'H^+' : '', 28, mid + ' ' + fat);
      h += tx(790, 530, nH + ' of ' + F.q + ' places for H^+ filled', 28, mid);
      s.innerHTML = h; s.setAttribute('aria-label', 'Oxoanions of ' + name(F.e) + '. Current species: ' + M.say(f) + ', ' + label(F, nO, nH) + '. ' + (q ? 'Charge ' + q + ' minus.' : 'No charge.') + ' ' + nH + ' of ' + F.q + ' hydrogen ions added.');
      $('[data-o="-1"]', root).disabled = nO <= F.lo; $('[data-o="1"]', root).disabled = nO >= F.hi; $('[data-h="1"]', root).disabled = nH >= F.q; $('[data-h="-1"]', root).disabled = nH <= 0;
      $$('[data-f]', root).forEach(b => b.setAttribute('aria-pressed', FAM[+b.dataset.f] === F));
    }
    const say = t => { o.innerHTML = t; draw(); };
    $$('[data-f]', root).forEach(b => b.onclick = () => { F = FAM[+b.dataset.f]; nO = F.ate; nH = 0; say('<b>' + N(formula(F, nO, 0)) + ', ' + anion(F, nO) + '.</b> ' + (F.lo === F.hi ? 'This one has no common -ite ion. Go straight to adding H^+.'.replace('H^+', N('H^+')) : 'Learn this -ate ion. The others follow from it.')); });
    $$('[data-o]', root).forEach(b => b.onclick = () => { nO += +b.dataset.o; nH = 0; tick(0, nO !== F.ate); const k = nO - F.ate; say('<b>' + N(formula(F, nO, 0)) + ', ' + anion(F, nO) + '.</b> ' + (k > 0 ? 'One more O than the -ate ion: per-…-ate.' : k === 0 ? 'Back at the -ate ion.' : k === -1 ? 'One O fewer than the -ate ion: -ite.' : 'Two O fewer: hypo-…-ite.') + ' The charge stays the same.'); if (b.disabled) $('[data-o]:not([disabled])', root)?.focus(); });
    $$('[data-h]', root).forEach(b => b.onclick = () => { nH += +b.dataset.h; tick(1); const f = formula(F, nO, nH); if (nH === F.q) { acids.add(nO - F.ate >= 0 ? 'ic' : 'ous'); tick(2, acids.size === 2); }
      say('<b>' + N(f) + ', ' + label(F, nO, nH) + '.</b> ' + (nH === F.q ? (nO - F.ate >= 0 ? 'An -ate ion becomes an -ic acid.' : 'An -ite ion becomes an -ous acid.') + ' Any per- or hypo- stays.' : nH ? 'Each H^+ cancels one negative charge, and the name tells how many H are left.'.replace('H^+', N('H^+')) : 'Back to the ion.')); if (b.disabled) $('[data-h]:not([disabled])', root)?.focus(); });
    say('<b>' + N('ClO3^−') + ', chlorate.</b> Take away one O at a time.'); return {};
  };

  /* ================= formula mass and percent composition ================= */
  Labs.mass = root => {
    const L = [['H2O', 'water'], ['CO2', 'carbon dioxide'], ['NaCl', 'sodium chloride'], ['Ca(OH)2', 'calcium hydroxide'], ['Al2(SO4)3', 'aluminum sulfate'], ['C12H22O11', 'sucrose'], ['C2H5OH', 'ethanol'], ['CuSO4·5H2O', 'copper(II) sulfate pentahydrate']];
    const ION = new Set(['NaCl', 'Ca(OH)2', 'Al2(SO4)3', 'CuSO4·5H2O']); let k = 3, st = 0; const seen = new Set();
    side(root, SVG(1120, 640), proc(['<p>Choose a compound. Count the atoms of each element.</p><div class="row"><label>Compound <select data-c>' + L.map(([f, n], j) => '<option value="' + j + '">' + plain(f) + '  ' + n + '</option>').join('') + '</select></label>' + btn('data-s="1"', 'Count atoms') + '</div>', '<p>Multiply each count by its atomic mass. Then add.</p>' + btn('data-s="2"', 'Multiply and add'), '<p>Divide each mass by the total to get percent by mass. Do two compounds.</p>' + btn('data-s="3"', 'Show percents')]), 1);
    const s = $('svg', root), o = $('.out', root), tick = ticks(root); $('[data-c]', root).value = k;
    const PAL = [C.sky, C.gold, '#C3CCD8', '#8FC0EA'];
    function draw() {
      const [f, nm] = L[k], R0 = fmass(f), ionic = ION.has(f), X = [40, 300, 520, 770, 1080]; let h = tx(40, 52, f, 46, fat) + tx(1080, 52, nm.split(',')[0], 30, 'text-anchor="end"');
      ['Element', 'Atoms', '× Atomic mass', '= Mass', 'Percent'].forEach((t, j) => h += tx(X[j], 110, t, 26, (j === 4 ? 'text-anchor="end" ' : j ? mid + ' ' : '') + fat));
      h += '<path d="M30 124H1090" stroke="' + C.navy + '" stroke-width="3"/>';
      R0.rows.forEach((r, j) => { const y = 170 + j * 60; h += tx(X[0], y, r.e + '  ' + name(r.e), 28) + tx(X[1], y, st >= 1 ? r.n : '?', 30, mid + ' ' + fat) + tx(X[2], y, r.m + ' amu', 28, mid) + tx(X[3], y, st >= 2 ? r.s + ' amu' : '', 28, mid + ' ' + fat) + tx(X[4], y, st >= 3 ? (100 * r.v / R0.v).toPrecision(4) + '%' : '', 28, 'text-anchor="end" ' + fat); });
      const yT = 170 + R0.rows.length * 60; h += '<path d="M640 ' + (yT - 34) + 'H900" stroke="' + C.navy + '" stroke-width="3"/>' + tx(X[2], yT, (ionic ? 'Formula' : 'Molecular') + ' mass:', 28, mid + ' ' + fat) + tx(X[3], yT, st >= 2 ? R0.tot + ' amu' : '?', 32, mid + ' ' + fat);
      if (st >= 3) { let x0 = 40; R0.rows.forEach((r, j) => { const w = 1040 * r.v / R0.v; h += '<rect x="' + x0 + '" y="540" width="' + w + '" height="64" fill="' + PAL[j % 4] + '" stroke="' + C.navy + '" stroke-width="3"/>' + (w > 34 ? tx(x0 + w / 2, 582, r.e, w > 60 ? 30 : 24, mid + ' ' + fat) : ''); x0 += w; }); h += tx(40, 528, 'Share of the mass', 26, fat); }
      s.innerHTML = h;
      s.setAttribute('aria-label', M.say(f) + ', ' + nm + '. ' + R0.rows.map(r => name(r.e) + ': ' + (st >= 1 ? r.n + (r.n > 1 ? ' atoms' : ' atom') : 'count hidden') + ' times ' + r.m + ' amu' + (st >= 2 ? ' equals ' + r.s + ' amu' : '') + (st >= 3 ? ', ' + (100 * r.v / R0.v).toPrecision(4) + ' percent' : '')).join('. ') + '.' + (st >= 2 ? ' ' + (ionic ? 'Formula' : 'Molecular') + ' mass ' + R0.tot + ' amu.' : ''));
      $$('[data-s]', root).forEach(b => b.disabled = +b.dataset.s !== st + 1);
      return R0;
    }
    $('[data-c]', root).onchange = e => { k = +e.target.value; st = 0; o.textContent = 'Count the atoms first.'; draw(); };
    $$('[data-s]', root).forEach(b => b.onclick = () => {
      st = +b.dataset.s; tick(st - 1); const R0 = draw(), [f] = L[k];
      if (st === 1) o.innerHTML = /\(/.test(f) ? '<b>Watch the parentheses.</b> The number after them multiplies every atom inside.' : /·/.test(f) ? '<b>Count the water too.</b> 5H2O adds 10 H and 5 O.'.replace('5H2O', N('5H2O')) : '<b>Counted.</b> A subscript belongs to the atom just before it.';
      if (st === 2) o.innerHTML = '<b>' + (ION.has(f) ? 'Formula' : 'Molecular') + ' mass: ' + R0.tot + ' amu.</b> So 1 mol has a mass of ' + R0.tot + ' g: the molar mass is ' + N(R0.tot + ' g/mol') + '.';
      if (st === 3) { seen.add(k); tick(2, seen.size >= 2); const big = R0.rows.reduce((a, r) => r.v > a.v ? r : a); o.innerHTML = '<b>' + cap(name(big.e)) + ' is ' + (100 * big.v / R0.v).toPrecision(3) + '% of the mass.</b> Percents add up to 100, give or take rounding.'; }
      const nx = $('[data-s="' + (st + 1) + '"]', root); if (nx) nx.focus({ preventScroll: true });
    });
    o.textContent = 'Count the atoms first.'; draw(); return {};
  };

  /* ================= empirical formula from percent composition ================= */
  Labs.empir = root => {
    const P = [
      { q: 'Ribose, the sugar in RNA, is 40.00% C, 6.71% H and 53.29% O. Its molar mass is 150.1 g/mol.', el: [['C', 40.00], ['H', 6.71], ['O', 53.29]], mm: 150.1 },
      { q: 'A gas used to make plastics is 85.63% C and 14.37% H. Its molar mass is 56.11 g/mol.', el: [['C', 85.63], ['H', 14.37]], mm: 56.11 },
      { q: 'Rust is an ionic compound: 69.94% Fe and 30.06% O.', el: [['Fe', 69.94], ['O', 30.06]] },
      { q: 'Propane fuel is 81.71% C and 18.29% H. Its molar mass is 44.09 g/mol.', el: [['C', 81.71], ['H', 18.29]], mm: 44.09 },
      { q: 'A white powder that pulls water out of the air is 43.64% P and 56.36% O. Its molar mass is 283.9 g/mol.', el: [['P', 43.64], ['O', 56.36]], mm: 283.9 },
      { q: 'An orange ionic solid is 26.58% K, 35.35% Cr and 38.07% O.', el: [['K', 26.58], ['Cr', 35.35], ['O', 38.07]] }];
    let p = 0, st = 0, mult = 0;
    side(root, SVG(1120, 640), proc(['<p>Assume 100 g: percent becomes grams.</p>' + btn('data-s="1"', 'Percent to grams'), '<p>Divide by the atomic mass: moles.</p>' + btn('data-s="2"', 'Find moles'), '<p>Divide by the smallest.</p>' + btn('data-s="3"', 'Divide by the smallest'), '<p>Make whole numbers. Multiply if you need to.</p><div class="row" data-m>' + [1, 2, 3, 4].map(m => btn('data-x="' + m + '"', '× ' + m)).join('') + '</div>', '<p>Molecular? Compare with the molar mass.</p><div class="row">' + btn('data-s="5"', 'Check the molar mass') + btn('data-n', 'Next problem') + '</div>']), 1);
    const s = $('svg', root), o = $('.out', root), tick = ticks(root); $('.proc', root).style.gap = '1rem';
    const solve = P0 => { const mol = P0.el.map(([e, pc]) => pc / mass(e)), lo = Math.min(...mol), rat = mol.map(m => m / lo), need = [1, 2, 3, 4].find(m => rat.every(r => Math.abs(r * m - Math.round(r * m)) < .06)), sub = rat.map(r => Math.round(r * need)); const emp = P0.el.map(([e], j) => e + (sub[j] > 1 ? sub[j] : '')).join(''), em = fmass(emp); const k = P0.mm ? Math.round(P0.mm / em.v) : 1; return { mol, rat, need, sub, emp, em, k, mf: P0.el.map(([e], j) => e + (sub[j] * k > 1 ? sub[j] * k : '')).join('') }; };
    const f4 = v => v.toPrecision(4);
    function draw() {
      const P0 = P[p], S0 = solve(P0), X = [40, 220, 410, 610, 810, 980]; let h = wrap('Problem ' + (p + 1) + ' of ' + P.length + '. ' + P0.q, 64).map((l, j) => tx(30, 40 + j * 38, l, 28, j ? '' : fat)).join('');
      ['Element', 'Percent', 'Grams', 'Moles', '÷ smallest', '× ' + (mult || 'n')].forEach((t, j) => h += tx(X[j], 140, t, 27, (j ? mid + ' ' : '') + fat));
      h += '<path d="M30 158H1090" stroke="' + C.navy + '" stroke-width="3"/>';
      P0.el.forEach(([e, pc], j) => { const y = 206 + j * 64; h += tx(X[0], y, e, 30, fat) + tx(X[1], y, pc.toFixed(2) + '%', 28, mid) + tx(X[2], y, st >= 1 ? pc.toFixed(2) + ' g' : '', 28, mid) + tx(X[3], y, st >= 2 ? f4(S0.mol[j]) + ' mol' : '', 28, mid) + tx(X[4], y, st >= 3 ? S0.rat[j].toFixed(3) : '', 28, mid + ' ' + fat) + tx(X[5], y, mult ? (S0.rat[j] * mult).toFixed(2) : '', 28, mid + ' ' + fat); });
      const y0 = 206 + P0.el.length * 64 - 10; const ok = mult === S0.need;
      if (st >= 2 && !ok) { const [e, pc] = P0.el[0], w = q => q.length * 17.6, a = pc.toFixed(2), u = 'g ' + e, y = y0 + 110, ln = (x, l) => '<path d="M' + (x - 6) + ' ' + (y - 6) + 'L' + (x + l + 6) + ' ' + (y - 26) + '" stroke="' + C.pen + '" stroke-width="5" stroke-linecap="round"/>';
        let x = 40; h += tx(40, y0 + 40, 'The setup for ' + name(e) + ':', 28, fat) + tx(x, y, a, 32); x += w(a) + 12; h += tx(x, y, u, 32) + ln(x, w(u)); x += w(u) + 26; h += tx(x, y, '×', 32); x += 40;
        const top = '1 mol ' + e, bn = ms(e), fw = Math.max(w(top), w(bn) + 12 + w(u)) + 16; h += tx(x + fw / 2, y - 26, top, 32, mid) + '<path d="M' + x + ' ' + (y - 12) + 'h' + fw + '" stroke="' + C.ink + '" stroke-width="3"/>' + tx(x + 8, y + 32, bn, 32); const ux = x + 8 + w(bn) + 12; h += tx(ux, y + 32, u, 32) + '<path d="M' + (ux - 6) + ' ' + (y + 26) + 'L' + (ux + w(u) + 6) + ' ' + (y + 6) + '" stroke="' + C.pen + '" stroke-width="5" stroke-linecap="round"/>'; x += fw + 24;
        h += tx(x, y, '= ' + f4(S0.mol[0]) + ' mol ' + e, 32, fat); }
      if (ok) h += tx(40, y0 + 30, 'Empirical formula:', 32, fat) + tx(420, y0 + 30, S0.emp, 48, fat) + tx(40, y0 + 80, 'Empirical formula mass: ' + S0.em.tot + ' g/mol', 30);
      if (st >= 5) h += P0.mm ? tx(40, y0 + 130, P0.mm + ' ÷ ' + S0.em.tot + ' = ' + (P0.mm / S0.em.v).toFixed(2), 30) + tx(40, y0 + 186, 'Molecular formula:', 32, fat) + tx(420, y0 + 186, S0.mf, 48, fat) : tx(40, y0 + 130, 'Ionic: the empirical formula is the formula.', 30, fat);
      s.innerHTML = h;
      s.setAttribute('aria-label', 'Problem ' + (p + 1) + ' of ' + P.length + '. ' + M.say(P0.q) + ' ' + P0.el.map(([e, pc], j) => name(e) + ' ' + pc.toFixed(2) + ' percent' + (st >= 1 ? ', ' + pc.toFixed(2) + ' grams' : '') + (st >= 2 ? ', ' + f4(S0.mol[j]) + ' moles' : '') + (st >= 3 ? ', ratio ' + S0.rat[j].toFixed(3) : '') + (mult ? ', times ' + mult + ' gives ' + (S0.rat[j] * mult).toFixed(2) : '')).join('. ') + '.' + (st >= 2 && !ok ? ' The setup for ' + name(P0.el[0][0]) + ': ' + M.say(P0.el[0][1].toFixed(2) + ' g ' + P0.el[0][0]) + ' times the fraction 1 mole of ' + name(P0.el[0][0]) + ' over ' + M.say(ms(P0.el[0][0]) + ' g ' + P0.el[0][0]) + ' equals ' + f4(S0.mol[0]) + ' moles. Grams of ' + name(P0.el[0][0]) + ' cancel.' : '') + (ok ? ' Empirical formula ' + M.say(S0.emp) + ', ' + S0.em.tot + ' grams per mole.' : '') + (st >= 5 ? (P0.mm ? ' Molecular formula ' + M.say(S0.mf) + '.' : ' Ionic, so the empirical formula is the formula.') : ''));
      $$('[data-s]', root).forEach(b => b.disabled = +b.dataset.s === 5 ? !ok || st >= 5 : +b.dataset.s !== st + 1); $$('[data-x]', root).forEach(b => { b.disabled = st < 3 || ok; b.setAttribute('aria-pressed', +b.dataset.x === mult); });
      return S0;
    }
    $$('[data-s]', root).forEach(b => b.onclick = () => {
      st = +b.dataset.s; tick(st === 5 ? 4 : st - 1); const S0 = draw(), P0 = P[p], [e, pc] = P0.el[0], lo = P0.el[S0.mol.indexOf(Math.min(...S0.mol))][0];
      if (st === 1) o.innerHTML = '<b>In 100 g, ' + pc.toFixed(2) + '% is ' + pc.toFixed(2) + ' g.</b> 100 g makes this step free.';
      if (st === 2) o.innerHTML = '<b>' + cap(name(e)) + ': ' + f4(S0.mol[0]) + ' mol.</b> The setup is under the table.';
      if (st === 3) o.innerHTML = '<b>Smallest: ' + name(lo) + ', ' + f4(Math.min(...S0.mol)) + ' mol.</b> ' + (S0.need === 1 ? 'Are the others whole numbers?' : 'Not all whole. Near .5: ×2. Near .33 or .67: ×3. Near .25 or .75: ×4.');
      if (st === 5) o.innerHTML = P0.mm ? '<b>' + N(S0.mf) + '.</b> ' + (S0.k === 1 ? 'The molar mass equals the empirical formula mass.' : 'The molar mass is ' + S0.k + ' times larger: multiply each subscript by ' + S0.k + '.') : '<b>' + N(S0.emp) + '.</b> Ionic formulas are already the smallest ratio.';
      const nx = st === 3 ? $('[data-x="1"]', root) : $('[data-s="' + (st + 1) + '"]', root) || $('[data-n]', root); if (nx && !nx.disabled) nx.focus({ preventScroll: true });
    });
    $$('[data-x]', root).forEach(b => b.onclick = () => { mult = +b.dataset.x; const S0 = solve(P[p]); if (mult === S0.need) { tick(3); draw(); o.innerHTML = '<b>Whole numbers: ' + N(S0.emp) + '.</b> ' + (mult > 1 ? '× ' + mult + ' turned ' + S0.rat.map(r => r.toFixed(2)).join(' : ') + ' into ' + S0.sub.join(' : ') + '.' : 'Round only within a few hundredths.'); $('[data-s="5"]', root).focus({ preventScroll: true }); } else { draw(); o.innerHTML = '<b>Not yet.</b> With × ' + mult + ' the numbers are ' + S0.rat.map(r => (r * mult).toFixed(2)).join(', ') + '. ' + (mult < S0.need ? 'Try a larger multiplier.' : 'A smaller one works.'); } });
    $('[data-n]', root).onclick = () => { p = (p + 1) % P.length; st = 0; mult = 0; [0, 1, 2, 3, 4].forEach(k => tick(k, false)); o.textContent = 'Problem ' + (p + 1) + '. Start with step 1.'; draw(); $('[data-s="1"]', root).focus({ preventScroll: true }); };
    o.textContent = 'Problem 1. Start with step 1.'; draw(); return {};
  };

  /* ================= Chapter 5 data for the shared labs ================= */
  Labs.sets.chain.ch5 = F => {
    const MM = (f, m) => F('1', 1, 'mol ' + f, m, +m, 'g ' + f), NA = (f, w = 'molecules') => F('6.022 × 10^23', 6.022e23, w + ' ' + f, '1', 1, 'mol ' + f);
    return [
      { q: 'A pellet of dry ice is 2.50 g of CO2. How many moles is that?', s: [['2.50', 2.5, 'g CO2']], w: 'mol CO2', sf: 3, f: [MM('CO2', '44.01'), NA('CO2'), F('1', 1, 'mol C', '12.01', 12.01, 'g C')] },
      { q: 'A recipe needs 0.250 mol of table salt, NaCl. How many grams is that?', s: [['0.250', 0.25, 'mol NaCl']], w: 'g NaCl', sf: 3, f: [MM('NaCl', '58.44'), NA('NaCl', 'formula units'), F('1', 1, 'mol Na', '22.99', 22.99, 'g Na')] },
      { q: 'How many water molecules are in a 15.0 g sip of water?', s: [['15.0', 15, 'g H2O']], w: 'molecules H2O', sf: 3, f: [MM('H2O', '18.02'), NA('H2O'), F('2', 2, 'mol H', '1', 1, 'mol H2O')] },
      { q: 'How many oxygen atoms are in 5.00 g of CO2?', s: [['5.00', 5, 'g CO2']], w: 'atoms O', sf: 3, f: [MM('CO2', '44.01'), F('2', 2, 'mol O', '1', 1, 'mol CO2'), NA('O', 'atoms'), F('1', 1, 'mol O', '16.00', 16, 'g O')] },
      { q: 'An aspirin tablet holds 325 mg of aspirin, C9H8O4. How many molecules is that?', s: [['325', 325, 'mg C9H8O4']], w: 'molecules C9H8O4', sf: 3, f: [F('1', 1, 'g C9H8O4', '1000', 1000, 'mg C9H8O4'), MM('C9H8O4', '180.2'), NA('C9H8O4')] }];
  };
  Labs.decks.kinds5 = [
    { n: 'Ionic, molecular or acid?', bins: [['Ionic', 'a metal or ammonium, with an anion'], ['Molecular', 'nonmetals only'], ['Acid', 'H first, in water']], c: [['KBr', 0, 'A Group 1 metal with a nonmetal.'], ['CaO', 0, 'Ca^2+ and O^2−.'], ['NH4NO3', 0, 'No metal, but two polyatomic ions: NH4^+ and NO3^−.'], ['Fe2O3', 0, 'Iron is a metal: iron(III) oxide.'], ['NaHCO3', 0, 'It has hydrogen, but it starts with a metal: sodium hydrogen carbonate, baking soda.'], ['N2O4', 1, 'Two nonmetals: dinitrogen tetroxide.'], ['CCl4', 1, 'Two nonmetals: carbon tetrachloride.'], ['CH4', 1, 'Methane. H comes last, and it is not an acid.'], ['H2O', 1, 'Water. H comes first, but water is not an acid in this sense.'], ['HCl, in water', 2, 'Hydrochloric acid.'], ['HNO3, in water', 2, 'Nitric acid, from the nitrate ion.'], ['H2SO4, in water', 2, 'Sulfuric acid, from the sulfate ion.']] },
    { n: 'Already empirical?', bins: [['Already empirical', 'smallest whole-number ratio'], ['Not empirical', 'the subscripts share a factor']], c: [['N2H4', 1, 'Divide by 2: NH2.'], ['B2H6', 1, 'Divide by 2: BH3.'], ['C6H12', 1, 'Divide by 6: CH2.'], ['C2H4O2', 1, 'Divide by 2: CH2O.'], ['C4H8', 1, 'Divide by 4: CH2.'], ['P4O10', 1, 'Divide by 2: P2O5.'], ['CO2', 0, '1 and 2 share no factor.'], ['SO3', 0, '1 and 3 share no factor.'], ['C5H12', 0, '5 and 12 share no factor.'], ['MgCl2', 0, 'Ionic formulas are always empirical.'], ['C2H5OH', 0, 'Count first: C2H6O. 2, 6 and 1 share no factor.']] }];
  Labs.sets.board.ch5 = [
    ['Ions and dots', [['How many dots are in the Lewis symbol of phosphorus?', 'Five'], ['What ion does sulfur form?', 'S^2−'], ['Which noble gas has the same number of electrons as Ca^2+?', 'Argon'], ['Why does carbon rarely form a simple ion?', 'It would have to lose or gain four electrons, so it shares them instead.']]],
    ['Lattice energy', [['Which has the larger lattice energy, NaF or NaI?', 'NaF. Fluoride is smaller, so the ions are closer.'], ['Which has the larger lattice energy, MgO or NaCl?', 'MgO. Its charges are +2 and −2.'], ['What does lattice energy measure?', 'The energy to separate 1 mol of an ionic solid into ions in the gas phase'], ['Which has the larger lattice energy, Na2O or Na2S?', 'Na2O. Oxide is smaller than sulfide.']]],
    ['Names', [['Name CuCl2.', 'Copper(II) chloride'], ['Write the formula of aluminum sulfate.', 'Al2(SO4)3'], ['Name N2O5.', 'Dinitrogen pentoxide'], ['Name ClO2^−.', 'Chlorite ion']]],
    ['Acids', [['Name HNO3 in water.', 'Nitric acid'], ['Write the formula of carbonic acid.', 'H2CO3'], ['An -ite ion gives an acid with what ending?', '-ous acid'], ['Name HClO in water.', 'Hypochlorous acid']]],
    ['Mass and moles', [['What is the molar mass of H2O?', '18.02 g/mol'], ['How many moles are in 88.02 g of CO2?', '2.000 mol'], ['What percent of the mass of H2O is hydrogen?', '11.19%'], ['What is the empirical formula of C6H6?', 'CH']]]];
})();
