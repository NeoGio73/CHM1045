/* Live labs for Chapter 8. They share their tools with labs.js.
   Every lab runs from ordinary buttons, menus and sliders, every picture has a text description that changes with it,
   and all motion stops by itself within five seconds. Atomic masses follow the textbook (elements.js).
   First ionization energies: the textbook for Li to Ca, Al, Cu, Ag and Au; NIST for Rb, Sr, Cs and Ba. */
(() => {
  const { M, N, $, $$, calm, C, shuffle, press, out, canvas, loop, proc, ticks, R, mn, pw, tx, side, SVG, range } = window.LabKit, Labs = window.Labs, EL = window.EL;
  const mid = 'text-anchor="middle"', fat = 'style="font-weight:800"', btn = (a, t, go) => '<button type="button"' + (go ? ' class="go"' : '') + ' ' + a + '>' + t + '</button>';
  const SUBS = '₀₁₂₃₄₅₆₇₈₉', plain = s => M.uni(String(s).replace(/([A-Za-z)])(\d+)/g, (w, a, d) => a + [...d].map(c => SUBS[c]).join('')));
  const AM = s => +EL.by(s)[2], name = s => EL.by(s)[1].toLowerCase(), say1 = f => /^[A-Z][a-z]?$/.test(f) ? name(f) : M.say(f);
  /* atoms in a formula, with parentheses: Ca3(PO4)2 → {Ca: 3, P: 2, O: 8} */
  function parse(f) {
    const grp = s => { const o = {}; let i = 0; while (i < s.length) { if (s[i] === '(') { let d = 1, j = i + 1; while (d) { d += s[j] === '(' ? 1 : s[j] === ')' ? -1 : 0; j++; } const inner = grp(s.slice(i + 1, j - 1)), m = s.slice(j).match(/^\d*/)[0], n = +(m || 1); for (const k in inner) o[k] = (o[k] || 0) + inner[k] * n; i = j + m.length; } else { const m = s.slice(i).match(/^([A-Z][a-z]?)(\d*)/); o[m[1]] = (o[m[1]] || 0) + +(m[2] || 1); i += m[0].length; } } return o; };
    return grp(f);
  }
  const MM = f => Object.entries(parse(f)).reduce((t, [e, n]) => t + AM(e) * n, 0);
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  /* a balanced equation as text: coefficients of 1 are left out */
  const eqText = (r, p, k) => r.map((f, i) => (k[i] > 1 ? k[i] : '') + f).join(' + ') + ' → ' + p.map((f, i) => (k[r.length + i] > 1 ? k[r.length + i] : '') + f).join(' + ');
  Labs.parse = parse; Labs.MM = MM;

  /* ================= cover: two hydrogen molecules and an oxygen molecule trade partners ================= */
  Labs.cover8 = root => {
    const W = 1920, H = 1080, x = canvas(root, W, H), b = $('button', root.closest('.slide')); let t = 0;
    const ball = (X, Y, r, c) => { const g = x.createRadialGradient(X - r * .35, Y - r * .35, r * .1, X, Y, r); g.addColorStop(0, '#fff'); g.addColorStop(.25, c); g.addColorStop(1, c); x.fillStyle = g; x.beginPath(); x.arc(X, Y, r, 0, 7); x.fill(); x.lineWidth = 4; x.strokeStyle = C.navy; x.stroke(); };
    const ease = u => u < 0 ? 0 : u > 1 ? 1 : u * u * (3 - 2 * u), lerp = (a, c, u) => a + (c - a) * u;
    /* start: H2 at (1250,330) and (1250,760), O2 at (1640,545); end: two H2O at (1330,420) and (1560,700) */
    const S = { O: [[1640, 485], [1640, 605]], H: [[1215, 330], [1305, 330], [1215, 760], [1305, 760]] }, E = { O: [[1380, 430], [1600, 680]], H: [[1310, 500], [1450, 500], [1530, 600], [1670, 600]] };
    function draw(tt) {
      x.clearRect(0, 0, W, H); const u = ease((tt - 1) / 2.4), at = (k, i) => [lerp(S[k][i][0], E[k][i][0], u), lerp(S[k][i][1], E[k][i][1], u)];
      const O = [0, 1].map(i => at('O', i)), Hh = [0, 1, 2, 3].map(i => at('H', i)), bond = (a, c, w) => { x.strokeStyle = '#C3CCD8'; x.lineWidth = w; x.beginPath(); x.moveTo(...a); x.lineTo(...c); x.stroke(); };
      if (u < .5) { const w = 22 * (1 - u * 2); if (w > 1) { bond(Hh[0], Hh[1], w); bond(Hh[2], Hh[3], w); bond(O[0], O[1], w); } }
      else { const w = 22 * (u * 2 - 1); bond(O[0], Hh[0], w); bond(O[0], Hh[1], w); bond(O[1], Hh[2], w); bond(O[1], Hh[3], w); }
      Hh.forEach(p => ball(...p, 46, '#F4F7FB')); O.forEach(p => ball(...p, 66, '#D0453A'));
      x.fillStyle = '#fff'; x.font = '700 62px Open Sans, Arial, sans-serif'; x.textAlign = 'center'; x.fillText(u < .5 ? '2H₂ + O₂' : '2H₂O', 1440, 960);
    }
    const stop = () => { l.off(); b.textContent = t > 4.6 ? 'Play motion again' : 'Play motion'; }, play = () => { if (t > 4.6) t = 0; l.on(); b.textContent = 'Pause motion'; };
    const l = loop(dt => { t += dt; draw(Math.min(t, 4.4)); if (t > 4.6) stop(); });
    b.onclick = () => l.live ? stop() : play(); draw(calm.matches ? 4.4 : 0); if (calm.matches) t = 5; b.textContent = 'Play motion';
    return { show() { if (!calm.matches && t === 0) play(); }, hide: stop };
  };

  /* ================= balance an equation ================= */
  const EQS = [[['Fe', 'O2'], ['Fe2O3'], [4, 3, 2]], [['Al', 'HCl'], ['AlCl3', 'H2'], [2, 6, 2, 3]], [['NaN3'], ['Na', 'N2'], [2, 2, 3]], [['Cu', 'AgNO3'], ['Cu(NO3)2', 'Ag'], [1, 2, 1, 2]], [['C3H6O', 'O2'], ['CO2', 'H2O'], [1, 4, 3, 3]], [['Fe2O3', 'C'], ['Fe', 'CO2'], [2, 3, 4, 3]], [['Ca(OH)2', 'H3PO4'], ['Ca3(PO4)2', 'H2O'], [3, 2, 1, 6]], [['Al2(SO4)3', 'NaOH'], ['Al(OH)3', 'Na2SO4'], [1, 6, 2, 3]], [['Pb(NO3)2', 'KI'], ['PbI2', 'KNO3'], [1, 2, 1, 2]]];
  Labs.balance = root => {
    let q = 0, k = [], tried = false; const solved = new Set();
    side(root, SVG(1120, 640), proc(['<p>Choose an equation.</p><div class="row"><label>Equation <select data-q>' + EQS.map((e, j) => '<option value="' + j + '">' + plain(eqText(e[0], e[1], e[0].concat(e[1]).map(() => 1))) + '</option>').join('') + '</select></label></div>', '<p>Change only the coefficients.</p><div class="coefs" data-k></div>', '<p>Check it. Balance three equations.</p>' + btn('data-c', 'Check', 1)]), 1);
    const s = $('svg', root), o = $('.out', root), tick = ticks(root);
    const all = () => EQS[q][0].concat(EQS[q][1]);
    function tally() { const [r, p] = EQS[q], L = {}, Rt = {}; r.forEach((f, i) => { const a = parse(f); for (const e in a) L[e] = (L[e] || 0) + a[e] * k[i]; }); p.forEach((f, i) => { const a = parse(f); for (const e in a) Rt[e] = (Rt[e] || 0) + a[e] * k[r.length + i]; }); return Object.keys(L).concat(Object.keys(Rt).filter(e => !(e in L))).map(e => [e, L[e] || 0, Rt[e] || 0]); }
    function draw() {
      const [r, p] = EQS[q], T = tally(), ok = T.every(([, a, b]) => a === b);
      let h = tx(560, 80, eqText(r, p, k), 46, mid + ' ' + fat) + tx(290, 160, 'Reactants', 28, mid + ' ' + fat) + tx(560, 160, 'Atom', 28, mid + ' ' + fat) + tx(830, 160, 'Products', 28, mid + ' ' + fat);
      const y0 = 190, dy = Math.min(78, 420 / T.length), mx = Math.max(...T.map(([, a, b]) => Math.max(a, b)), 1), bw = 210 / mx;
      T.forEach(([e, a, b], i) => {
        const y = y0 + i * dy, eq = a === b;
        h += '<rect x="' + (440 - a * bw).toFixed(1) + '" y="' + (y + 8) + '" width="' + (a * bw).toFixed(1) + '" height="' + (dy - 26) + '" rx="6" fill="#8FC0EA" stroke="' + C.navy + '" stroke-width="2"/>' + tx(440 - a * bw - 14, y + dy / 2 + 4, a, 30, 'text-anchor="end" ' + fat);
        h += '<rect x="680" y="' + (y + 8) + '" width="' + (b * bw).toFixed(1) + '" height="' + (dy - 26) + '" rx="6" fill="' + C.gold + '" stroke="' + C.navy + '" stroke-width="2"/>' + tx(680 + b * bw + 14, y + dy / 2 + 4, b, 30, fat);
        h += tx(560, y + dy / 2 + 4, e, 32, mid + ' ' + fat) + tx(560, y + dy / 2 + 32, eq ? '✓ equal' : '✗ not yet', 20, mid);
      });
      s.innerHTML = h; s.setAttribute('aria-label', 'The equation now reads ' + M.say(eqText(r, p, k)) + '. Atom count, reactants then products: ' + T.map(([e, a, b]) => name(e) + ' ' + a + ' and ' + b + (a === b ? ', equal' : ', not equal')).join('; ') + '.');
      $$('[data-o]', root).forEach((e, i) => e.textContent = k[i]);
      return ok;
    }
    function load() { k = all().map(() => 1); tried = false; $('[data-k]', root).innerHTML = all().map((f, i) => '<div class="row stp"><span class="lbl">' + N(f) + '</span>' + btn('data-d="' + i + '" data-v="-1" aria-label="− lower the coefficient of ' + say1(f) + '"', '−') + '<output data-o aria-live="polite">1</output>' + btn('data-d="' + i + '" data-v="1" aria-label="+ raise the coefficient of ' + say1(f) + '"', '+') + '</div>').join('');
      $$('[data-d]', root).forEach(b => b.onclick = () => { const i = +b.dataset.d; k[i] = Math.min(12, Math.max(1, k[i] + +b.dataset.v)); tick(1); draw(); }); draw(); }
    $('[data-q]', root).onchange = e => { q = +e.target.value; tick(0); tick(1, false); load(); o.innerHTML = '<b>' + N(eqText(EQS[q][0], EQS[q][1], all().map(() => 1))) + '.</b> Which atom is furthest from balanced?'; };
    $('[data-c]', root).onclick = () => {
      const ok = draw(), g = k.reduce(gcd); tick(0); tick(1);
      if (!ok) { const T = tally().filter(([, a, b]) => a !== b); o.innerHTML = '<b>Not balanced yet.</b> ' + cap(name(T[0][0])) + ': ' + T[0][1] + ' on the left, ' + T[0][2] + ' on the right.' + (T.length > 1 ? ' ' + (T.length - 1) + ' more ' + (T.length > 2 ? 'elements are' : 'element is') + ' off too.' : ''); return; }
      if (g > 1) { o.innerHTML = '<b>Balanced, but not in lowest terms.</b> Every coefficient divides by ' + g + '.'; return; }
      solved.add(q); tick(2, solved.size >= 3); o.innerHTML = '<b>Balanced: ' + N(eqText(EQS[q][0], EQS[q][1], k)) + '.</b> ' + (solved.size >= 3 ? 'That makes ' + solved.size + '.' : 'Try another.');
    };
    const cap = w => w[0].toUpperCase() + w.slice(1);
    load(); o.innerHTML = '<b>' + N('Fe + O2 → Fe2O3') + '.</b> Which atom is furthest from balanced?'; return {};
  };

  /* ================= combustion analysis ================= */
  const CMP = [['ethanol', 'C2H6O', 1.250, 46, ['C2H6O', 'CH3O', 'C2H5O', 'CH3']], ['acetone', 'C3H6O', 0.850, 58, ['C3H6O', 'CH2O', 'C3H6O2', 'C2H6O']], ['hexane', 'C6H14', 0.600, 86, ['C3H7', 'CH2', 'C6H14', 'CH3']], ['naphthalene', 'C10H8', 0.500, 128, ['C5H4', 'CH', 'C4H5', 'C10H8']], ['octane', 'C8H18', 0.750, 114, ['C4H9', 'CH2', 'C2H5', 'C8H18']], ['vanillin', 'C8H8O3', 1.100, 152, ['C8H8O3', 'CHO', 'C3H3O', 'C4H4O']]];
  const emp = f => { const a = parse(f), g = Object.values(a).reduce(gcd); return Object.entries(a).map(([e, n]) => e + (n / g > 1 ? n / g : '')).join(''); };
  const times = (f, n) => Object.entries(parse(f)).map(([e, m]) => e + (m * n > 1 ? m * n : '')).join('');
  Labs.combust = root => {
    let k = 0, burned = false, st = 0; const done = new Set();
    side(root, SVG(1120, 640), proc(['<p>Choose a sample and burn it in oxygen. The traps catch the water and the carbon dioxide.</p><div class="row"><label>Sample <select data-m>' + CMP.map((c, j) => '<option value="' + j + '">' + c[0] + '</option>').join('') + '</select></label>' + btn('data-b', 'Burn it', 1) + '</div>', '<p>All the C ends up in CO₂, all the H in H₂O, and O is what is left. Pick the empirical formula.</p><div class="row" data-e></div>', '<p>Use the molar mass to pick the molecular formula. Do three samples.</p><div class="row" data-f></div>']), 1);
    const s = $('svg', root), o = $('.out', root), tick = ticks(root); let l = null, t = 0;
    const data = () => { const [nm, f, m] = CMP[k], n = m / MM(f), a = parse(f), co2 = n * a.C * MM('CO2'), h2o = n * a.H / 2 * MM('H2O'); return { nm, f, m, co2: +co2.toFixed(3), h2o: +h2o.toFixed(4) }; };
    function work() {
      const d = data(), mC = d.co2 * AM('C') / MM('CO2'), mH = d.h2o * 2 * AM('H') / MM('H2O'), mO = Math.max(0, d.m - mC - mH), nC = mC / AM('C'), nH = mH / AM('H'), nO = mO / AM('O');
      const rows = [['C', mC, nC], ['H', mH, nH]].concat(mO > .005 ? [['O', mO, nO]] : []), lo = Math.min(...rows.map(r => r[2])), rat = rows.map(r => r[2] / lo);
      let x = 1; for (let n = 1; n <= 6; n++) if (rat.every(v => Math.abs(v * n - Math.round(v * n)) < .08)) { x = n; break; }
      return { d, rows, rat, x, mO };
    }
    function draw(f) {
      const d = data(), u = burned ? Math.min(1, f) : 0, W = work();
      let h = tx(30, 50, d.nm + ': ' + M.sig(d.m, 4) + ' g sample', 32, fat);
      /* the apparatus: oxygen in, furnace, water trap, carbon dioxide trap */
      h += '<path d="M40 210H1080" stroke="' + C.line + '" stroke-width="14" stroke-linecap="round"/>' + tx(60, 180, 'O₂ in', 26, fat);
      h += '<rect x="170" y="150" width="300" height="120" rx="20" fill="' + (burned ? '#F7C873' : '#E4E9F0') + '" stroke="' + C.navy + '" stroke-width="4"/>' + tx(320, 300, 'Furnace', 26, mid + ' ' + fat) + '<rect x="270" y="196" width="100" height="26" rx="6" fill="' + (burned && u > .99 ? '#fff' : '#6B4F2A') + '" stroke="' + C.navy + '" stroke-width="2"/>';
      [[560, 'H₂O trap', d.h2o, 4], [820, 'CO₂ trap', d.co2, 3]].forEach(([X, lab, v, dp]) => { h += '<rect x="' + X + '" y="130" width="180" height="160" rx="18" fill="#fff" stroke="' + C.navy + '" stroke-width="4"/><rect x="' + (X + 14) + '" y="' + (276 - 120 * u) + '" width="152" height="' + 120 * u + '" fill="#8FC0EA"/>' + tx(X + 90, 320, lab, 26, mid + ' ' + fat) + '<rect x="' + (X + 10) + '" y="340" width="160" height="60" rx="10" fill="' + C.navy + '"/>' + '<text x="' + (X + 90) + '" y="382" font-size="28" font-weight="800" fill="#fff" text-anchor="middle">+' + (v * u).toFixed(dp) + ' g</text>'; });
      if (st >= 2) {
        h += tx(40, 460, 'Element', 26, fat) + tx(260, 460, 'Mass', 26, fat) + tx(470, 460, 'Moles', 26, fat) + tx(700, 460, '÷ smallest', 26, fat) + (W.x > 1 ? tx(920, 460, '× ' + W.x, 26, fat) : '');
        W.rows.forEach((r, i) => { const y = 500 + i * 42; h += tx(40, y, r[0], 28, fat) + tx(260, y, M.sig(r[1], 4) + ' g', 26) + tx(470, y, M.sig(r[2], 4) + ' mol', 26) + tx(700, y, W.rat[i].toFixed(2), 26) + (W.x > 1 ? tx(920, y, Math.round(W.rat[i] * W.x), 26, fat) : ''); });
      }
      s.innerHTML = h;
      s.setAttribute('aria-label', 'Combustion analysis of a ' + M.sig(d.m, 4) + ' gram sample of ' + d.nm + '. ' + (burned ? 'The water trap gained ' + (d.h2o * u).toFixed(4) + ' grams and the carbon dioxide trap gained ' + (d.co2 * u).toFixed(3) + ' grams.' : 'Not burned yet.') + (st >= 2 ? ' ' + W.rows.map((r, i) => (r[0] === 'C' ? 'carbon' : r[0] === 'H' ? 'hydrogen' : 'oxygen') + ', ' + M.sig(r[1], 4) + ' grams, ' + M.sig(r[2], 4) + ' moles, ratio ' + W.rat[i].toFixed(2)).join('; ') + (W.x > 1 ? '. Multiply the ratios by ' + W.x + '.' : '.') : ''));
    }
    function choices() {
      const [, f, , mm, E] = CMP[k], e = E[0], n = Math.round(MM(f) / MM(e));
      $('[data-e]', root).innerHTML = shuffle(E).map(c => btn('data-g="' + c + '" disabled', N(c))).join('');
      const opts = shuffle([...new Set([e, times(e, 2), times(e, 3), f])].slice(0, 4));
      $('[data-f]', root).innerHTML = opts.map(c => btn('data-h="' + c + '" disabled', N(c))).join('');
      $$('[data-g]', root).forEach(b => b.onclick = () => { const W = work(), ok = b.dataset.g === e; st = Math.max(st, 2); tick(1); press($$('[data-g]', root), b); draw(1); $$('[data-h]', root).forEach(x => x.disabled = false);
        o.innerHTML = '<b>' + (ok ? 'Yes: ' : 'Not this one. It is ') + N(e) + '.</b> ' + (W.mO > .005 ? 'Oxygen by difference: ' + M.sig(W.d.m, 4) + ' g − ' + M.sig(W.rows[0][1] + W.rows[1][1], 4) + ' g = ' + M.sig(W.mO, 4) + ' g. ' : 'C and H add up to the whole sample, so there is no oxygen. ') + (W.x > 1 ? 'The ratio is not whole numbers yet, so multiply by ' + W.x + '.' : 'Divide by the smallest number of moles.'); });
      $$('[data-h]', root).forEach(b => b.onclick = () => { const ok = b.dataset.h === f; done.add(k); tick(2, done.size >= 3); press($$('[data-h]', root), b);
        o.innerHTML = '<b>' + (ok ? 'Yes: ' : 'Not this one. It is ') + N(f) + '.</b> The empirical formula mass is ' + M.sig(MM(e), 4) + ' g/mol, and ' + mm + ' ÷ ' + M.sig(MM(e), 4) + ' ≈ ' + n + (n > 1 ? ', so multiply every subscript by ' + n + '.' : ', so the two formulas are the same.'); });
    }
    function reset() { burned = false; st = 0; if (l) l.off(); choices(); draw(0); [0, 1, 2].forEach(j => tick(j, false)); $('[data-b]', root).disabled = false; }
    $('[data-m]', root).onchange = e => { k = +e.target.value; reset(); o.innerHTML = '<b>' + cap(CMP[k][0]) + '.</b> Burn the sample to weigh its products. Its molar mass is about ' + CMP[k][3] + ' g/mol.'; };
    $('[data-b]', root).onclick = () => { burned = true; st = 1; tick(0); $('[data-b]', root).disabled = true; $$('[data-g]', root).forEach(x => x.disabled = false); const d = data();
      const fin = () => { draw(1); o.innerHTML = '<b>The water trap gained ' + d.h2o.toFixed(4) + ' g and the CO₂ trap gained ' + d.co2.toFixed(3) + ' g.</b> Work out the empirical formula, then pick it.'; $('[data-g]', root).focus({ preventScroll: true }); };
      if (calm.matches) return fin(); t = 0; l = loop(dt => { t += dt; draw(t / 2.2); if (t > 2.2) { l.off(); fin(); } }); l.on(); };
    const cap = w => w[0].toUpperCase() + w.slice(1);
    reset(); o.innerHTML = '<b>Ethanol.</b> Burn the sample to weigh its products. Its molar mass is about 46 g/mol.'; return { hide() { if (l && l.live) { l.off(); draw(1); } } };
  };

  /* ================= limiting reactant, molecule by molecule ================= */
  const ATOM = { H: ['#F4F7FB', 15], O: ['#D0453A', 21], C: ['#4A4F57', 21] };
  const SHAPE = { H2: [['H', -15, 0], ['H', 15, 0]], O2: [['O', -19, 0], ['O', 19, 0]], H2O: [['O', 0, 0], ['H', -22, 16], ['H', 22, 16]], CH4: [['C', 0, 0], ['H', -21, -16], ['H', 21, -16], ['H', -21, 16], ['H', 21, 16]], CO2: [['O', -30, 0], ['C', 0, 0], ['O', 30, 0]], CO: [['C', -15, 0], ['O', 17, 0]] };
  const RX = [[['H2', 2], ['O2', 1], [['H2O', 2]], 'hydrogen', 'oxygen'], [['CH4', 1], ['O2', 2], [['CO2', 1], ['H2O', 2]], 'methane', 'oxygen'], [['CO', 2], ['O2', 1], [['CO2', 2]], 'carbon monoxide', 'oxygen']];
  Labs.limit = root => {
    let q = 0, a = 3, b = 3, guessed = null, reacted = false; const seen = new Set();
    side(root, SVG(1120, 640), proc(['<p>Choose a reaction and how many molecules of each reactant go in.</p><div class="row"><label>Reaction <select data-q>' + RX.map((r, j) => '<option value="' + j + '">' + plain(eqText([r[0][0], r[1][0]], r[2].map(x => x[0]), [r[0][1], r[1][1], ...r[2].map(x => x[1])])) + '</option>').join('') + '</select></label></div><div class="pair"><div>' + range('la', 'First', 1, 6, 1, a) + '</div><div>' + range('lb', 'Second', 1, 6, 1, b) + '</div></div>', '<p>Which reactant runs out first?</p><div class="row" data-g></div>', '<p>Run the reaction and count what is left. Try three mixtures.</p>' + btn('data-r', 'React', 1)]), 1);
    const s = $('svg', root), o = $('.out', root), tick = ticks(root);
    const amt = () => { const r = RX[q]; return [a * r[0][1], b * r[1][1]]; };
    const res = () => { const r = RX[q], [na, nb] = amt(), ea = na / r[0][1], eb = nb / r[1][1], e = Math.min(ea, eb); return { e, lim: ea === eb ? 2 : ea < eb ? 0 : 1, left: [na - e * r[0][1], nb - e * r[1][1]], made: r[2].map(([f, c]) => [f, e * c]) }; };
    const mols = (n, f) => n + (n === 1 ? ' molecule of ' : ' molecules of ') + M.say(f);
    const molSVG = (f, X, Y) => SHAPE[f].map(([e, dx, dy]) => '<circle cx="' + (X + dx) + '" cy="' + (Y + dy) + '" r="' + ATOM[e][1] + '" fill="' + ATOM[e][0] + '" stroke="' + C.navy + '" stroke-width="2.5"/>').join('');
    function box(x0, title, list) {
      let h = '<rect x="' + x0 + '" y="70" width="520" height="470" rx="20" fill="#fff" stroke="' + C.navy + '" stroke-width="4"/>' + tx(x0 + 260, 50, title, 30, mid + ' ' + fat), i = 0;
      list.forEach(([f, n]) => { for (let j = 0; j < n; j++, i++) { const c = i % 4, r = Math.floor(i / 4); h += molSVG(f, x0 + 75 + c * 123 + (r % 2) * 18, 120 + r * 76); } });
      return h;
    }
    function draw() {
      const r = RX[q], [na, nb] = amt(), R = res(); let h = box(20, 'Before', [[r[0][0], na], [r[1][0], nb]]);
      h += reacted ? box(580, 'After', [...R.made, [r[0][0], R.left[0]], [r[1][0], R.left[1]]].filter(x => x[1] > 0)) : '<rect x="580" y="70" width="520" height="470" rx="20" fill="none" stroke="' + C.line + '" stroke-width="4" stroke-dasharray="14 10"/>' + tx(840, 50, 'After', 30, mid + ' ' + fat) + tx(840, 315, 'Press React', 30, mid);
      h += tx(30, 600, na + ' ' + r[0][0] + ' and ' + nb + ' ' + r[1][0], 28, fat) + (reacted ? tx(1090, 600, R.made.map(([f, n]) => n + ' ' + f).join(' and ') + ' made', 28, 'text-anchor="end" ' + fat) : '');
      s.innerHTML = h;
      s.setAttribute('aria-label', 'Before: ' + mols(na, r[0][0]) + ' and ' + mols(nb, r[1][0]) + '. ' + (reacted ? 'After: ' + R.made.map(([f, n]) => mols(n, f)).join(' and ') + ', with ' + R.left[0] + ' ' + M.say(r[0][0]) + ' and ' + R.left[1] + ' ' + M.say(r[1][0]) + ' left over.' : 'Not reacted yet.'));
      $('#lav', root).textContent = na + ' molecules'; $('#lbv', root).textContent = nb + ' molecules';
      $$('label[for=la], label[for=lb]', root).forEach((e, i) => e.firstChild.textContent = plain(r[i][0]) + ': ');
    }
    function opts() { const r = RX[q]; $('[data-g]', root).innerHTML = btn('data-k="0"', N(r[0][0])) + btn('data-k="1"', N(r[1][0])) + btn('data-k="2"', 'Neither'); $$('[data-k]', root).forEach(x => x.onclick = () => { guessed = +x.dataset.k; tick(1); press($$('[data-k]', root), x); o.textContent = 'Prediction saved. Press React to see.'; }); }
    const change = () => { reacted = false; guessed = null; press($$('[data-k]', root), null); tick(0); draw(); };
    $('[data-q]', root).onchange = e => { q = +e.target.value; opts(); change(); o.innerHTML = '<b>' + N(eqText([RX[q][0][0], RX[q][1][0]], RX[q][2].map(x => x[0]), [RX[q][0][1], RX[q][1][1], ...RX[q][2].map(x => x[1])])) + '.</b> Set the amounts, then predict.'; };
    $('#la', root).oninput = e => { a = +e.target.value; change(); }; $('#lb', root).oninput = e => { b = +e.target.value; change(); };
    $('[data-r]', root).onclick = () => {
      const r = RX[q], [na, nb] = amt(), R = res(); reacted = true; seen.add(q + ':' + a + ':' + b); tick(0); tick(2, seen.size >= 3); draw();
      const need = na / r[0][1] * r[1][1], who = R.lim === 2 ? 'neither' : r[R.lim][0], g = guessed === null ? '' : guessed === R.lim ? '<b>Your prediction was right.</b> ' : '<b>Not what you predicted.</b> ';
      o.innerHTML = g + (R.lim === 2 ? N(na + ' ' + r[0][0]) + ' need exactly ' + N(need + ' ' + r[1][0]) + ': nothing is left over.' : N(na + ' ' + r[0][0]) + ' need ' + N(need + ' ' + r[1][0]) + ', and there ' + (nb === 1 ? 'is ' : 'are ') + nb + '. ' + N(who) + ' runs out first, so it is limiting; ' + (R.left[0] ? N(R.left[0] + ' ' + r[0][0]) : N(R.left[1] + ' ' + r[1][0])) + ' ' + ((R.left[0] || R.left[1]) === 1 ? 'is' : 'are') + ' left over.');
    };
    opts(); draw(); o.innerHTML = '<b>' + N('2H2 + O2 → 2H2O') + '.</b> Set the amounts, then predict.'; return {};
  };

  /* ================= metals in water ================= */
  const MET = [['Li', 520, 2, 'LiOH'], ['Na', 496, 2, 'NaOH'], ['K', 419, 3, 'KOH'], ['Rb', 403, 3, 'RbOH'], ['Cs', 376, 3, 'CsOH'], ['Be', 899, 0], ['Mg', 738, 1], ['Ca', 590, 2, 'Ca(OH)2'], ['Sr', 549, 2, 'Sr(OH)2'], ['Ba', 503, 2, 'Ba(OH)2'], ['Al', 577, 0], ['Cu', 745, 0], ['Ag', 731, 0], ['Au', 890, 0]];
  const LV = ['no reaction', 'slow, only with steam', 'reacts with cold water', 'reacts violently with cold water'];
  Labs.react8 = root => {
    let k = 1, said = null, dropped = false, t = 0; const seen = new Set(); let l = null;
    side(root, SVG(1120, 640), proc(['<p>Choose a metal. The water has an indicator that turns pink when a hydroxide forms.</p><div class="row"><label>Metal <select data-m>' + MET.map((m, j) => '<option value="' + j + '">' + EL.by(m[0])[1] + '</option>').join('') + '</select></label></div>', '<p>Predict what happens in cold water.</p><div class="row">' + btn('data-p="0"', 'Nothing') + btn('data-p="1"', 'Only with steam') + btn('data-p="2"', 'Fizzes in cold water') + '</div>', '<p>Drop it in. Compare four metals from different groups.</p>' + btn('data-d', 'Drop it in', 1)]), 1);
    const s = $('svg', root), o = $('.out', root), tick = ticks(root);
    const eqn = m => m[0] === 'Mg' ? 'Mg(s) + H2O(g) → MgO(s) + H2(g)' : m[3] ? (m[3].includes('(') ? m[0] + '(s) + 2H2O(l) → ' + m[3] + '(aq) + H2(g)' : '2' + m[0] + '(s) + 2H2O(l) → 2' + m[3] + '(aq) + H2(g)') : '';
    function draw(u) {
      const m = MET[k], lv = m[2], go = dropped ? Math.min(1, u) : 0, pink = dropped && m[3] ? go : 0;
      const wc = 'rgb(' + Math.round(140 + 95 * pink) + ',' + Math.round(200 - 80 * pink) + ',' + Math.round(236 - 40 * pink) + ')';
      let h = tx(30, 50, EL.by(m[0])[1] + ', group ' + EL.by(m[0])[4], 32, fat) + tx(30, 90, 'First ionization energy: ' + m[1] + ' kJ/mol', 26);
      h += '<path d="M330 150V560Q330 590 360 590H760Q790 590 790 560V150" fill="none" stroke="' + C.navy + '" stroke-width="6"/><rect x="336" y="250" width="448" height="334" fill="' + wc + '" opacity=".85"/>';
      const my = dropped ? 250 + 260 * Math.min(1, go * 3) : 175; h += '<rect x="535" y="' + (my - 22) + '" width="50" height="34" rx="6" fill="#B9C0C9" stroke="' + C.navy + '" stroke-width="3"/>';
      if (dropped && lv >= 2) { const nb = lv === 3 ? 26 : 12; for (let i = 0; i < nb; i++) { const ph = (i * 0.137 + go * (lv === 3 ? 3 : 2)) % 1, bx = 520 + ((i * 37) % 80), by = my - 30 - ph * (my - 270); h += '<circle cx="' + bx + '" cy="' + by.toFixed(1) + '" r="' + (6 + (i % 3) * 3) + '" fill="#fff" stroke="' + C.navy + '" stroke-width="2"/>'; } }
      if (dropped && lv === 3) h += '<ellipse cx="560" cy="245" rx="' + (90 * go).toFixed(1) + '" ry="' + (40 * go).toFixed(1) + '" fill="#F08A24" opacity=".75"/>';
      /* ionization energy bar */
      h += '<path d="M880 560V170" stroke="' + C.line + '" stroke-width="3"/>' + tx(940, 600, 'IE', 26, mid + ' ' + fat) + '<rect x="905" y="' + (560 - m[1] * .4) + '" width="70" height="' + m[1] * .4 + '" fill="' + C.gold + '" stroke="' + C.navy + '" stroke-width="3"/>' + tx(940, 552 - m[1] * .4, m[1], 26, mid + ' ' + fat);
      if (dropped && u >= 1) h += tx(560, 630, lv ? eqn(m) : 'No visible reaction', 26, mid + ' ' + fat);
      s.innerHTML = h;
      s.setAttribute('aria-label', 'A beaker of water with indicator, and a piece of ' + name(m[0]) + (dropped ? (lv >= 2 ? ' fizzing as hydrogen bubbles rise' + (lv === 3 ? ', with a flame at the surface' : '') + '; the water turns pink.' : lv === 1 ? ' resting on the bottom; in cold water almost nothing happens, but steam reacts slowly.' : ' resting on the bottom; nothing happens.') : ' above the water.') + ' First ionization energy ' + m[1] + ' kilojoules per mole.');
    }
    function reset() { dropped = false; said = null; if (l) l.off(); press($$('[data-p]', root), null); $('[data-d]', root).disabled = false; draw(0); }
    $('[data-m]', root).onchange = e => { k = +e.target.value; tick(0); tick(1, false); reset(); o.innerHTML = '<b>' + EL.by(MET[k][0])[1] + '.</b> Predict, then drop it in.'; };
    $$('[data-p]', root).forEach(b => b.onclick = () => { said = +b.dataset.p; tick(1); press($$('[data-p]', root), b); o.textContent = 'Prediction saved.'; });
    $('[data-d]', root).onclick = () => {
      const m = MET[k]; dropped = true; seen.add(EL.by(m[0])[4]); tick(0); tick(2, seen.size >= 4); $('[data-d]', root).disabled = true; $('[data-m]', root).focus({ preventScroll: true });
      const fin = () => { draw(1); const lv = m[2], cls = Math.min(lv, 2), ok = said === null ? '' : said === cls ? '<b>Your prediction was right.</b> ' : '<b>Not what you predicted.</b> ';
        const why = { Li: 'It reacts steadily: the first member of Group 1 is the least reactive.', Na: 'It fizzes and darts around: low ionization energy.', K: 'Faster than sodium: lower ionization energy still.', Rb: 'Even more violent, lower down the group.', Cs: 'The most violent of all: the lowest ionization energy here.', Be: 'Beryllium does not react with water at all.', Mg: 'Magnesium reacts slowly with steam, not with cold water.', Ca: 'Calcium reacts vigorously with cold water.', Sr: 'Strontium reacts vigorously with cold water.', Ba: 'Barium reacts vigorously with cold water.', Al: 'A thin coat of aluminum oxide protects the metal underneath.', Cu: 'Group 11: the d electrons shield poorly, so the ionization energy is high.', Ag: 'Group 11: high ionization energy, so silver stays unreacted.', Au: 'Gold has the highest ionization energy here: it is found uncombined in nature.' }[m[0]];
        o.innerHTML = ok + '<b>' + cap(LV[lv]) + '.</b> ' + why + (eqn(m) ? ' ' + N(eqn(m)) : ''); };
      if (calm.matches) return fin(); t = 0; l = loop(dt => { t += dt; draw(t / 3.5); if (t > 3.5) { l.off(); fin(); } }); l.on();
    };
    const cap = w => w[0].toUpperCase() + w.slice(1);
    reset(); o.innerHTML = '<b>Sodium.</b> Predict, then drop it in.'; return { hide() { if (l && l.live) { l.off(); draw(1); } } };
  };

  /* ================= Chapter 8 data for the shared labs ================= */
  Labs.sets.chain.ch8 = F => {
    const MMf = (f, m) => F('1', 1, 'mol ' + f, m, +m, 'g ' + f), RT = (a, fa, b, fb) => F(String(a), a, 'mol ' + fa, String(b), b, 'mol ' + fb);
    return [
      { q: 'C2H5OH + 3O2 → 2CO2 + 3H2O. What mass of carbon dioxide forms when 25.0 g of ethanol burns?', s: [['25.0', 25, 'g C2H5OH']], w: 'g CO2', sf: 3, f: [MMf('C2H5OH', '46.07'), RT(2, 'CO2', 1, 'C2H5OH'), MMf('CO2', '44.01'), RT(3, 'O2', 1, 'C2H5OH')] },
      { q: '2NaN3 → 2Na + 3N2. An airbag holds 65.0 g of sodium azide. What mass of nitrogen gas fills it?', s: [['65.0', 65, 'g NaN3']], w: 'g N2', sf: 3, f: [MMf('NaN3', '65.02'), RT(3, 'N2', 2, 'NaN3'), MMf('N2', '28.02'), MMf('Na', '22.99')] },
      { q: '2Al + 3Cl2 → 2AlCl3. What mass of chlorine reacts with 5.00 g of aluminum foil?', s: [['5.00', 5, 'g Al']], w: 'g Cl2', sf: 3, f: [MMf('Al', '26.98'), RT(3, 'Cl2', 2, 'Al'), MMf('Cl2', '70.90'), RT(2, 'AlCl3', 2, 'Al')] },
      { q: '4Fe + 3O2 → 2Fe2O3. What mass of rust forms when 10.0 g of iron rusts completely?', s: [['10.0', 10, 'g Fe']], w: 'g Fe2O3', sf: 3, f: [MMf('Fe', '55.85'), RT(2, 'Fe2O3', 4, 'Fe'), MMf('Fe2O3', '159.70'), RT(3, 'O2', 4, 'Fe')] },
      { q: '2Fe2O3 + 3C → 4Fe + 3CO2. What mass of carbon turns 100. g of iron(III) oxide into iron?', s: [['100.', 100, 'g Fe2O3']], w: 'g C', sf: 3, f: [MMf('Fe2O3', '159.70'), RT(3, 'C', 2, 'Fe2O3'), MMf('C', '12.01'), RT(4, 'Fe', 2, 'Fe2O3')] }];
  };
  Labs.decks.kinds8 = [
    { n: 'Kind of reaction', bins: [['Combination', 'two or more make one'], ['Decomposition', 'one makes two or more'], ['Combustion', 'burns in O2']], c: [['CaO + H2O → Ca(OH)2', 0, 'Two reactants, one product.'], ['4Li + O2 → 2Li2O', 0, 'Two reactants, one product. It uses O2, but no CO2 or H2O forms.'], ['SO3 + H2O → H2SO4', 0, 'Two reactants, one product: the reaction behind acid rain.'], ['2Fe + 3Cl2 → 2FeCl3', 0, 'Two elements combine into one compound.'], ['NH4Cl → NH3 + HCl', 1, 'One reactant splits in two.'], ['2NaN3 → 2Na + 3N2', 1, 'One reactant, two products: the airbag reaction.'], ['CaCO3 → CaO + CO2', 1, 'Heating limestone splits it in two.'], ['2H2O → 2H2 + O2', 1, 'One reactant, two products: running electricity through water.'], ['2C6H6 + 15O2 → 12CO2 + 6H2O', 2, 'Benzene, a hydrocarbon, burns to CO2 and H2O.'], ['2C2H6 + 7O2 → 4CO2 + 6H2O', 2, 'A hydrocarbon burns to CO2 and H2O.'], ['C3H6O + 4O2 → 3CO2 + 3H2O', 2, 'Acetone burns to CO2 and H2O.'], ['C12H22O11 + 12O2 → 12CO2 + 11H2O', 2, 'Sugar burns to CO2 and H2O.']] },
    { n: 'Metal in cold water', proper: 1, bins: [['No reaction', 'nothing visible'], ['Only with steam', 'slow'], ['Reacts with cold water', 'H2 bubbles, a hydroxide forms']], c: [['Be', 0, 'Beryllium does not react with water.'], ['Al', 0, 'Its oxide coat protects it.'], ['Cu', 0, 'A coinage metal: high ionization energy.'], ['Ag', 0, 'A coinage metal: high ionization energy.'], ['Au', 0, 'Found uncombined in nature.'], ['Mg', 1, 'Magnesium reacts slowly with steam.'], ['Li', 2, 'Steady fizzing, the gentlest of Group 1.'], ['Na', 2, 'Group 1: low ionization energy.'], ['K', 2, 'Group 1: even more violent than sodium.'], ['Cs', 2, 'Group 1: the most violent here.'], ['Ca', 2, 'Group 2, below magnesium: reacts with cold water.'], ['Ba', 2, 'Group 2: vigorous with cold water.']] }];
  Labs.sets.board.ch8 = [
    ['Equations', [['What can you change to balance an equation?', 'Only the coefficients'], ['What does (aq) mean?', 'Dissolved in water'], ['Balance: H2 + Cl2 → HCl', 'H2 + Cl2 → 2HCl'], ['What law does balancing obey?', 'Conservation of mass']]],
    ['Combustion analysis', [['Where does the carbon in a burned sample end up?', 'In CO2'], ['Where does the hydrogen end up?', 'In H2O'], ['How do you find the mass of oxygen in the sample?', 'Subtract the C and H from the sample mass'], ['Empirical formula CH2, molar mass 56 g/mol. Molecular formula?', 'C4H8']]],
    ['Stoichiometry', [['Where do mole ratios come from?', 'The coefficients'], ['2H2 + O2 → 2H2O: mol H2O from 3 mol O2?', '6 mol'], ['What step comes between grams of A and moles of B?', 'Moles of A'], ['N2 + 3H2 → 2NH3: mol H2 for 2 mol N2?', '6 mol']]],
    ['Limiting reactant', [['What does the limiting reactant control?', 'How much product forms'], ['What is a percent yield above 100% a sign of?', 'An error, such as a wet product'], ['Percent yield: 8.0 g made, 10.0 g possible?', '80.%'], ['Atom economy of a combination with one product?', '100%']]],
    ['Reactivity', [['Which Group 1 metal reacts most violently with water?', 'Cesium'], ['What gas forms when sodium reacts with water?', 'Hydrogen'], ['Why are Cu, Ag and Au so unreactive?', 'High ionization energies'], ['Which element is diagonal to lithium?', 'Magnesium']]]];
})();
