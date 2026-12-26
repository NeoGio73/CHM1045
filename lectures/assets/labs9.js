/* Live labs for Chapter 9. They share their tools with labs.js.
   Every lab runs from ordinary buttons, menus and sliders, every picture has a text description that changes with it,
   and all motion stops by itself within five seconds. Solubility follows the textbook's guidelines (Tables 9.2 and 9.3),
   the activity series its Table 9.6, and typical pH values its Table 9.8. */
(() => {
  const { M, N, $, $$, calm, C, shuffle, press, out, canvas, loop, proc, ticks, R, mn, pw, tx, side, SVG, range } = window.LabKit, Labs = window.Labs, EL = window.EL;
  const mid = 'text-anchor="middle"', fat = 'style="font-weight:800"', btn = (a, t, go) => '<button type="button"' + (go ? ' class="go"' : '') + ' ' + a + '>' + t + '</button>';
  const SUBS = '₀₁₂₃₄₅₆₇₈₉', plain = s => M.uni(String(s).replace(/([A-Za-z)])(\d+)/g, (w, a, d) => a + [...d].map(c => SUBS[c]).join('')));
  const cap = w => w[0].toUpperCase() + w.slice(1), gcd = (a, b) => b ? gcd(b, a % b) : a, co = n => n > 1 ? n : '';
  const sci = (v, n) => M.sig(v, n);
  const T = (x, y, s, z, o = '', fill = C.ink) => '<text x="' + x + '" y="' + y + '" font-size="' + z + '" font-weight="600" fill="' + fill + '" ' + o + '>' + pw(s, z) + '</text>';

  /* ================= cover: a yellow solid forms where two clear solutions meet ================= */
  Labs.cover9 = root => {
    const W = 1920, H = 1080, x = canvas(root, W, H), b = $('button', root.closest('.slide')); let t = 0;
    const P = Array.from({ length: 140 }, (_, i) => ({ x: 1180 + ((i * 97) % 520), y: 420 + ((i * 53) % 240), s: 5 + (i % 4) * 2.5, d: (i % 7) / 7 }));
    function draw(tt) {
      x.clearRect(0, 0, W, H); x.lineWidth = 10; x.strokeStyle = '#fff'; x.beginPath(); x.moveTo(1130, 260); x.lineTo(1130, 900); x.quadraticCurveTo(1130, 950, 1180, 950); x.lineTo(1700, 950); x.quadraticCurveTo(1750, 950, 1750, 900); x.lineTo(1750, 260); x.stroke();
      x.fillStyle = 'rgba(187,217,243,.35)'; x.fillRect(1136, 380, 608, 564);
      P.forEach(p => { const u = Math.max(0, Math.min(1, (tt - p.d * 1.6) / 2.6)); if (u <= 0) return; const y = p.y + (930 - p.s - p.y) * u * u; x.globalAlpha = Math.min(1, u * 3); x.fillStyle = '#F1C400'; x.beginPath(); x.arc(p.x, y, p.s, 0, 7); x.fill(); });
      x.globalAlpha = 1; x.fillStyle = '#fff'; x.font = '700 56px Open Sans, Arial, sans-serif'; x.textAlign = 'center'; x.fillText(tt > 2 ? 'A precipitate forms' : 'Two clear solutions', 1440, 220);
    }
    const stop = () => { l.off(); b.textContent = t > 4.6 ? 'Play motion again' : 'Play motion'; }, play = () => { if (t > 4.6) t = 0; l.on(); b.textContent = 'Pause motion'; };
    const l = loop(dt => { t += dt; draw(Math.min(t, 4.4)); if (t > 4.6) stop(); });
    b.onclick = () => l.live ? stop() : play(); draw(calm.matches ? 4.4 : 0); if (calm.matches) t = 5; b.textContent = 'Play motion';
    return { show() { if (!calm.matches && t === 0) play(); }, hide: stop };
  };

  /* ================= does it conduct? ================= */
  const SOL = [['NaCl', 'sodium chloride', 's', 'Ionic: it dissociates completely into Na⁺ and Cl⁻.'], ['CaCl2', 'calcium chloride', 's', 'Ionic: Ca²⁺ and twice as many Cl⁻ ions.'], ['HBr', 'hydrobromic acid', 's', 'Molecular, but one of the seven strong acids: it ionizes completely.'], ['HNO3', 'nitric acid', 's', 'A strong acid: it ionizes completely.'], ['HC2H3O2', 'acetic acid', 'w', 'A weak acid: only a few molecules ionize.'], ['HCHO2', 'formic acid', 'w', 'A weak acid: not on the list of seven strong acids.'], ['CH3NH2', 'methylamine', 'w', 'A weak base: N bonded to H and C takes a proton from a few water molecules.'], ['C6H12O6', 'glucose', 'n', 'Molecular, not an acid or a base: its molecules stay whole.'], ['C2H5OH', 'ethanol', 'n', 'Molecular, neither acid nor base: no ions.'], ['H2O', 'pure water', 'n', 'Water ionizes so slightly that it counts as a nonelectrolyte.']];
  const KIND = { s: 'strong electrolyte', w: 'weak electrolyte', n: 'nonelectrolyte' };
  Labs.conduct = root => {
    let k = 0, said = null, on = false; const seen = new Set();
    side(root, SVG(1120, 640), proc(['<p>Choose what is dissolved in the water.</p><div class="row"><label>Solute <select data-m>' + SOL.map((q, j) => '<option value="' + j + '">' + q[1] + '</option>').join('') + '</select></label></div>', '<p>Predict how the bulb will glow.</p><div class="row">' + btn('data-p="s"', 'Bright') + btn('data-p="w"', 'Dim') + btn('data-p="n"', 'Off') + '</div>', '<p>Close the switch. Find one of each kind.</p>' + btn('data-c', 'Close the switch', 1)]), 1);
    const s = $('svg', root), o = $('.out', root), tick = ticks(root);
    function draw() {
      const q = SOL[k], kd = q[2], glow = on ? { s: 1, w: .35, n: 0 }[kd] : 0;
      let h = T(30, 50, q[1] + ', ' + q[0], 30, fat);
      h += '<path d="M300 120H180V560H330M790 560H940V120H820" fill="none" stroke="' + C.navy + '" stroke-width="6"/><rect x="150" y="300" width="60" height="110" rx="8" fill="#C3CCD8" stroke="' + C.navy + '" stroke-width="4"/>' + T(180, 440, 'battery', 22, mid);
      h += '<circle cx="560" cy="120" r="62" fill="' + (glow ? 'rgba(241,196,0,' + (0.25 + 0.75 * glow) + ')' : '#fff') + '" stroke="' + C.navy + '" stroke-width="5"/>' + T(560, 132, on ? (glow === 1 ? 'bright' : glow ? 'dim' : 'off') : 'open', 28, mid + ' ' + fat);
      if (glow) for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5, r1 = 80, r2 = 80 + 40 * glow; h += '<path d="M' + (560 + r1 * Math.cos(a)).toFixed(1) + ' ' + (120 + r1 * Math.sin(a)).toFixed(1) + 'L' + (560 + r2 * Math.cos(a)).toFixed(1) + ' ' + (120 + r2 * Math.sin(a)).toFixed(1) + '" stroke="#B88F00" stroke-width="6" stroke-linecap="round"/>'; }
      h += '<path d="M300 120H498M622 120H820" stroke="' + C.navy + '" stroke-width="6"/>' + (on ? '' : '<path d="M820 120L880 80" stroke="' + C.navy + '" stroke-width="6"/>');
      h += '<path d="M330 240V580Q330 610 360 610H760Q790 610 790 580V240" fill="#EAF3FB" stroke="' + C.navy + '" stroke-width="6"/><rect x="420" y="250" width="22" height="300" fill="#6E6E7A"/><rect x="678" y="250" width="22" height="300" fill="#6E6E7A"/><path d="M431 250V560M689 250V560" stroke="none"/><path d="M431 250V170H330M689 250V170H790" fill="none" stroke="' + C.navy + '" stroke-width="5"/>';
      const ions = kd === 's' ? 12 : kd === 'w' ? 2 : 0, mols = kd === 's' ? 0 : kd === 'w' ? 9 : 10;
      for (let i = 0; i < ions; i++) { const X = 470 + (i % 4) * 55, Y = 300 + Math.floor(i / 4) * 85, pl = i % 2 === 0; h += '<circle cx="' + X + '" cy="' + Y + '" r="20" fill="' + (pl ? C.gold : C.sky) + '" stroke="' + C.navy + '" stroke-width="3"/>' + T(X, Y + 9, pl ? '+' : '−', 28, mid + ' ' + fat); }
      for (let i = 0; i < mols; i++) { const X = 470 + (i % 4) * 55 + (kd === 'w' ? 0 : 0), Y = (kd === 'w' ? 390 : 300) + Math.floor(i / 4) * 70; h += '<ellipse cx="' + X + '" cy="' + Y + '" rx="22" ry="14" fill="#C3CCD8" stroke="' + C.navy + '" stroke-width="3"/>'; }
      h += T(1090, 600, kd === 's' ? 'all ions' : kd === 'w' ? 'mostly molecules, a few ions' : 'molecules only, no ions', 24, 'text-anchor="end" ' + fat);
      s.innerHTML = h; s.setAttribute('aria-label', 'Conductivity tester in a beaker of ' + q[1] + '. ' + (kd === 's' ? 'The solution holds many ions, shown as plus and minus circles.' : kd === 'w' ? 'The solution is mostly whole molecules with a few ions.' : 'The solution holds whole molecules and no ions.') + ' The switch is ' + (on ? 'closed and the bulb is ' + (glow === 1 ? 'bright.' : glow ? 'dim.' : 'off.') : 'open.'));
    }
    $('[data-m]', root).onchange = e => { k = +e.target.value; on = false; said = null; press($$('[data-p]', root), null); tick(0); draw(); o.innerHTML = '<b>' + cap(SOL[k][1]) + '.</b> Predict, then close the switch.'; };
    $$('[data-p]', root).forEach(b => b.onclick = () => { said = b.dataset.p; tick(1); press($$('[data-p]', root), b); o.textContent = 'Prediction saved.'; });
    $('[data-c]', root).onclick = () => { const q = SOL[k]; on = true; seen.add(q[2]); tick(0); tick(2, seen.size === 3); draw(); o.innerHTML = (said === null ? '' : said === q[2] ? '<b>Your prediction was right.</b> ' : '<b>Not what you predicted.</b> ') + '<b>' + cap(KIND[q[2]]) + '.</b> ' + q[3]; };
    draw(); o.innerHTML = '<b>Sodium chloride.</b> Predict, then close the switch.'; return {};
  };

  /* ================= mix two solutions: precipitate or not? ================= */
  const CAT = [['AgNO3', 'Ag', 1, 'silver nitrate'], ['Pb(NO3)2', 'Pb', 2, 'lead(II) nitrate'], ['Ba(NO3)2', 'Ba', 2, 'barium nitrate'], ['Ca(NO3)2', 'Ca', 2, 'calcium nitrate'], ['Cu(NO3)2', 'Cu', 2, 'copper(II) nitrate']];
  const AN = [['NaCl', 'Cl', 1, 'Na', 'sodium chloride'], ['NaBr', 'Br', 1, 'Na', 'sodium bromide'], ['Na2SO4', 'SO4', 2, 'Na', 'sodium sulfate'], ['Na2CO3', 'CO3', 2, 'Na', 'sodium carbonate'], ['NaOH', 'OH', 1, 'Na', 'sodium hydroxide'], ['K2CrO4', 'CrO4', 2, 'K', 'potassium chromate'], ['Na3PO4', 'PO4', 3, 'Na', 'sodium phosphate']];
  const COLOR = { AgCl: ['#F7F7F2', 'white'], AgBr: ['#F4ECC8', 'cream'], Ag2SO4: ['#F7F7F2', 'white'], Ag2CO3: ['#F2E6A8', 'pale yellow'], AgOH: ['#7A5B3A', 'brown'], Ag2CrO4: ['#A0402A', 'red-brown'], Ag3PO4: ['#E9C84A', 'yellow'], PbCl2: ['#F7F7F2', 'white'], PbBr2: ['#F7F7F2', 'white'], PbSO4: ['#F7F7F2', 'white'], PbCO3: ['#F7F7F2', 'white'], 'Pb(OH)2': ['#F7F7F2', 'white'], PbCrO4: ['#F1C400', 'yellow'], 'Pb3(PO4)2': ['#F7F7F2', 'white'], BaSO4: ['#F7F7F2', 'white'], BaCO3: ['#F7F7F2', 'white'], BaCrO4: ['#F1C400', 'yellow'], 'Ba3(PO4)2': ['#F7F7F2', 'white'], CaSO4: ['#F7F7F2', 'white'], CaCO3: ['#F7F7F2', 'white'], 'Ca(OH)2': ['#F7F7F2', 'white'], CaCrO4: ['#F1C400', 'yellow'], 'Ca3(PO4)2': ['#F7F7F2', 'white'], CuCO3: ['#5FB59A', 'blue-green'], 'Cu(OH)2': ['#7FB8E8', 'pale blue'], CuCrO4: ['#8A5A2B', 'brown'], 'Cu3(PO4)2': ['#5FA9C9', 'blue-green'] };
  const SOLN = { Cu: '#9CCBF0' }, POLY = x => x.length > 2 || x === 'OH';
  /* Tables 9.2 and 9.3 */
  function soluble(cat, an) {
    if (['Li', 'Na', 'K', 'Rb', 'Cs', 'NH4'].includes(cat)) return true;
    if (['NO3', 'C2H3O2', 'ClO3'].includes(an)) return true;
    if (['Cl', 'Br', 'I'].includes(an)) return !['Ag', 'Hg2', 'Pb'].includes(cat);
    if (an === 'SO4') return !['Ag', 'Hg2', 'Pb', 'Ca', 'Sr', 'Ba'].includes(cat);
    if (an === 'OH') return cat === 'Ba';
    return false; /* carbonate, phosphate, chromate, sulfide */
  }
  const salt = (c, m, a, n) => { const g = gcd(m, n), p = n / g, q = m / g; return c + co(p) + (POLY(a) && q > 1 ? '(' + a + ')' + q : a + co(q)); };
  const ion = (x, z) => x + '^' + (Math.abs(z) > 1 ? Math.abs(z) : '') + (z > 0 ? '+' : '−');
  const RULE = (c, a) => ['NO3'].includes(a) ? 'nitrates are always soluble' : ['Na', 'K'].includes(c) ? 'Group 1 compounds are always soluble' : ['Cl', 'Br'].includes(a) ? (soluble(c, a) ? 'chlorides and bromides are soluble unless the cation is Ag⁺, Hg₂²⁺ or Pb²⁺' : 'Ag⁺, Hg₂²⁺ and Pb²⁺ are the exceptions for chlorides and bromides') : a === 'SO4' ? (soluble(c, a) ? 'sulfates are soluble unless the cation is Ag⁺, Hg₂²⁺, Pb²⁺, Ca²⁺, Sr²⁺ or Ba²⁺' : 'this cation is one of the exceptions for sulfates') : a === 'OH' ? (soluble(c, a) ? 'Ba(OH)₂ is a soluble exception' : 'hydroxides are insoluble except with Group 1 cations or Ba²⁺') : 'carbonates, phosphates and chromates are insoluble except with Group 1 cations or NH₄⁺';
  Labs.mix = root => {
    let i = 0, j = 0, said = null, mixed = false, t = 0, l = null; const seen = new Set();
    side(root, SVG(1120, 640), proc(['<p>Choose two solutions. The cations trade partners.</p><div class="row"><label>First <select data-a>' + CAT.map((c, k) => '<option value="' + k + '">' + plain(c[0]) + '</option>').join('') + '</select></label><label>Second <select data-b>' + AN.map((a, k) => '<option value="' + k + '">' + plain(a[0]) + '</option>').join('') + '</select></label></div>', '<p>Predict, using the solubility guidelines.</p><div class="row">' + btn('data-p="1"', 'A precipitate forms') + btn('data-p="0"', 'No precipitate') + '</div>', '<p>Mix them and read the equations. Find two of each.</p>' + btn('data-x', 'Mix', 1)]), 1);
    const s = $('svg', root), o = $('.out', root), tick = ticks(root);
    function work() {
      const [cs, c, m] = CAT[i], [as, a, n, sp] = AN[j], g = gcd(m, n), p = n / g, q = m / g, ppt = salt(c, m, a, n), side2 = sp + 'NO3', pm = p * m, ok = soluble(c, a);
      const mol = co(p) + cs + '(aq) + ' + co(q) + as + '(aq) → ' + ppt + '(' + (ok ? 'aq' : 's') + ') + ' + co(pm) + side2 + '(aq)';
      const ionic = co(p) + ion(c, m) + '(aq) + ' + co(pm) + 'NO3^−(aq) + ' + co(q * n) + sp + '^+(aq) + ' + co(q) + ion(a, -n) + '(aq) → ' + (ok ? co(p) + ion(c, m) + '(aq) + ' + co(q) + ion(a, -n) + '(aq)' : ppt + '(s)') + ' + ' + co(pm) + sp + '^+(aq) + ' + co(pm) + 'NO3^−(aq)';
      const net = ok ? 'none: every ion is a spectator' : co(p) + ion(c, m) + '(aq) + ' + co(q) + ion(a, -n) + '(aq) → ' + ppt + '(s)';
      return { c, a, sp, ppt, ok, mol, ionic, net, rule: RULE(c, a) };
    }
    function draw(u) {
      const W = work(), sol = mixed && W.ok === false ? 1 : 0, f = Math.min(1, u), col = (COLOR[W.ppt] || ['#fff', 'white'])[0];
      let h = '<path d="M380 60V350Q380 380 410 380H710Q740 380 740 350V60" fill="none" stroke="' + C.navy + '" stroke-width="6"/><rect x="386" y="120" width="348" height="254" fill="' + (SOLN[W.c] || '#EAF3FB') + '" opacity=".8"/>';
      if (mixed && !W.ok) { h += '<rect x="386" y="120" width="348" height="254" fill="' + col + '" opacity="' + (0.35 * (1 - f) + 0.05) + '"/>'; for (let k = 0; k < 60; k++) { const X = 400 + ((k * 61) % 320), Y0 = 140 + ((k * 37) % 200), Y = Y0 + (360 - Y0) * f * f; h += '<circle cx="' + X + '" cy="' + Y.toFixed(1) + '" r="' + (5 + (k % 3) * 2) + '" fill="' + col + '" stroke="' + C.navy + '" stroke-width="1.5"/>'; } }
      h += T(560, 420, mixed ? (W.ok ? 'No precipitate: still clear' : (COLOR[W.ppt] || [, 'white'])[1] + ' ' + W.ppt + '(s) settles') : 'Not mixed yet', 26, mid + ' ' + fat);
      if (mixed && u >= 1) { h += T(20, 478, 'Molecular:', 22, fat) + T(160, 478, W.mol, 22) + T(20, 532, 'Ionic:', 22, fat) + T(160, 532, W.ionic, W.ionic.length > 70 ? 17 : 20) + T(20, 586, 'Net ionic:', 22, fat) + T(160, 586, W.net, 22, fat); if (!W.ok) h += T(160, 626, 'Spectators: ' + W.sp + '^+ and NO3^−', 20); }
      s.innerHTML = h; s.setAttribute('aria-label', 'A beaker with ' + CAT[i][3] + ' and ' + AN[j][4] + (mixed ? (W.ok ? ' mixed: the solution stays clear, no precipitate.' : ' mixed: a ' + (COLOR[W.ppt] || [, 'white'])[1] + ' precipitate of ' + M.say(W.ppt) + ' settles to the bottom.') + (u >= 1 ? ' Molecular equation: ' + M.say(W.mol) + '. Net ionic equation: ' + (W.ok ? 'none.' : M.say(W.net) + '.') : '') : ', not mixed yet.'));
    }
    const change = () => { mixed = false; said = null; if (l) l.off(); press($$('[data-p]', root), null); tick(0); draw(0); o.innerHTML = '<b>' + plain(CAT[i][0]) + ' and ' + plain(AN[j][0]) + '.</b> Swap the partners: will either new compound be insoluble?'; };
    $('[data-a]', root).onchange = e => { i = +e.target.value; change(); }; $('[data-b]', root).onchange = e => { j = +e.target.value; change(); };
    $$('[data-p]', root).forEach(b => b.onclick = () => { said = +b.dataset.p; tick(1); press($$('[data-p]', root), b); o.textContent = 'Prediction saved. Mix to see.'; });
    $('[data-x]', root).onclick = () => { const W = work(); mixed = true; seen.add(W.ok ? 'n' + i + j : 'y' + i + j); tick(0); const ys = [...seen].filter(x => x[0] === 'y').length, ns = seen.size - ys; tick(2, ys >= 2 && ns >= 2);
      const fin = () => { draw(1); o.innerHTML = (said === null ? '' : said === (W.ok ? 0 : 1) ? '<b>Your prediction was right.</b> ' : '<b>Not what you predicted.</b> ') + (W.ok ? '<b>No precipitate.</b> Both possible products are soluble: ' + W.rule + '.' : '<b>' + N(W.ppt) + ' precipitates.</b> The rule: ' + W.rule + '.'); };
      if (calm.matches || W.ok) return fin(); t = 0; l = loop(dt => { t += dt; draw(t / 2.2); if (t > 2.2) { l.off(); fin(); } }); l.on(); };
    change(); o.innerHTML = '<b>' + plain(CAT[0][0]) + ' and ' + plain(AN[0][0]) + '.</b> Swap the partners: will either new compound be insoluble?'; return { hide() { if (l && l.live) { l.off(); draw(1); } } };
  };

  /* ================= oxidation numbers, circle and box ================= */
  const OX = [['NH4^+', 1, [['N', 1, -3], ['H', 4, 1]]], ['NO3^−', -1, [['N', 1, 5], ['O', 3, -2]]], ['ClO4^−', -1, [['Cl', 1, 7], ['O', 4, -2]]], ['SO3^2−', -2, [['S', 1, 4], ['O', 3, -2]]], ['N2O', 0, [['N', 2, 1], ['O', 1, -2]]], ['HNO2', 0, [['H', 1, 1], ['N', 1, 3], ['O', 2, -2]]], ['Fe2O3', 0, [['Fe', 2, 3], ['O', 3, -2]]], ['CH2O', 0, [['C', 1, 0], ['H', 2, 1], ['O', 1, -2]]], ['Na2O2', 0, [['Na', 2, 1], ['O', 2, -1]]], ['K2Cr2O7', 0, [['K', 2, 1], ['Cr', 2, 6], ['O', 7, -2]]]];
  const sg = v => v > 0 ? '+' + v : v < 0 ? '−' + (-v) : '0';
  Labs.oxnum = root => {
    let k = 0, v = []; const done = new Set();
    side(root, SVG(1120, 640), proc(['<p>Choose a formula. Start with the elements you are sure of: F, Group 1 and 2, H, then O.</p><div class="row"><label>Formula <select data-m>' + OX.map((q, j) => '<option value="' + j + '">' + plain(q[0].replace('^', '')) + '</option>').join('') + '</select></label></div>', '<p>Set each oxidation number. The boxes must add up to the charge.</p><div data-k></div>', '<p>Check. Do four formulas.</p>' + btn('data-c', 'Check', 1)]), 1);
    const s = $('svg', root), o = $('.out', root), tick = ticks(root);
    function draw() {
      const [f, z, E] = OX[k], sum = E.reduce((t, e, i) => t + v[i] * e[1], 0), x0 = 560 - (E.length - 1) * 150;
      let h = T(560, 110, f, 64, mid + ' ' + fat) + T(30, 50, 'Charge on the species: ' + sg(z), 28, fat);
      E.forEach(([e, n], i) => { const X = x0 + i * 300; h += T(X, 240, e + (n > 1 ? ' × ' + n : ''), 34, mid + ' ' + fat) + '<circle cx="' + X + '" cy="' + 330 + '" r="56" fill="#fff" stroke="' + C.navy + '" stroke-width="5"/>' + T(X, 345, sg(v[i]), 40, mid + ' ' + fat) + '<rect x="' + (X - 60) + '" y="410" width="120" height="100" rx="10" fill="' + C.mist + '" stroke="' + C.navy + '" stroke-width="5"/>' + T(X, 475, sg(v[i] * n), 40, mid + ' ' + fat); });
      h += T(30, 345, 'oxidation number', 22) + T(30, 465, 'contribution', 22) + T(560, 590, 'Contributions add up to ' + sg(sum) + (sum === z ? ' = the charge' : ', but the charge is ' + sg(z)), 30, mid + ' ' + fat);
      s.innerHTML = h; s.setAttribute('aria-label', 'Circle and box method for ' + M.say(f) + ', charge ' + z + '. ' + E.map(([e, n], i) => EL.by(e)[1] + ': oxidation number ' + v[i] + ', ' + n + ' atom' + (n > 1 ? 's' : '') + ', contribution ' + v[i] * n).join('; ') + '. Sum ' + sum + '.');
      $$('[data-o]', root).forEach((e, i) => e.textContent = sg(v[i]));
    }
    function load() { const E = OX[k][2]; v = E.map(() => 0); $('[data-k]', root).innerHTML = E.map(([e], i) => '<div class="row stp"><span class="lbl">' + e + '</span>' + btn('data-d="' + i + '" data-v="-1" aria-label="− lower the oxidation number of ' + EL.by(e)[1].toLowerCase() + '"', '−') + '<output data-o aria-live="polite">0</output>' + btn('data-d="' + i + '" data-v="1" aria-label="+ raise the oxidation number of ' + EL.by(e)[1].toLowerCase() + '"', '+') + '</div>').join('');
      $$('[data-d]', root).forEach(b => b.onclick = () => { const i = +b.dataset.d; v[i] = Math.max(-4, Math.min(8, v[i] + +b.dataset.v)); tick(1); draw(); }); draw(); }
    $('[data-m]', root).onchange = e => { k = +e.target.value; tick(0); tick(1, false); load(); o.innerHTML = '<b>' + N(OX[k][0]) + '.</b> Which element is highest on the reliable list?'; };
    $('[data-c]', root).onclick = () => { const [f, z, E] = OX[k], sum = E.reduce((t, e, i) => t + v[i] * e[1], 0), ok = E.every((e, i) => v[i] === e[2]); tick(0); tick(1);
      if (ok) { done.add(k); tick(2, done.size >= 4); o.innerHTML = '<b>Yes.</b> ' + E.map(([e], i) => e + ' ' + sg(v[i])).join(', ') + '.' + (f === 'Na2O2' ? ' A peroxide: O is −1 here, because Na ranks higher on the list.' : f === 'CH2O' ? ' Carbon can be 0 in a compound.' : ''); return; }
      if (sum !== z) { o.innerHTML = '<b>Not yet.</b> The contributions add up to ' + sg(sum) + ', but they must add up to ' + sg(z) + '.'; return; }
      const bad = E.find((e, i) => v[i] !== e[2]); o.innerHTML = '<b>The sum works, but not every number does.</b> Start with ' + (['Na', 'K'].includes(E[0][0]) ? 'the Group 1 metal, always +1' : E.some(e => e[0] === 'H') ? 'hydrogen, +1 with nonmetals' : 'oxygen, −2') + ', then solve for the rest.'; };
    load(); o.innerHTML = '<b>' + N('NH4^+') + '.</b> Which element is highest on the reliable list?'; return {};
  };

  /* ================= activity series: metal in a solution ================= */
  const ACT = ['Li', 'K', 'Ba', 'Ca', 'Na', 'Mg', 'Al', 'Mn', 'Zn', 'Cr', 'Fe', 'Cd', 'Co', 'Ni', 'Sn', 'Pb', 'H', 'Cu', 'Ag', 'Hg', 'Pd', 'Pt', 'Au'];
  const METS = [['Mg', 2, '#C9CED6'], ['Al', 3, '#D6DADF'], ['Zn', 2, '#A9B1B9'], ['Fe', 2, '#5F646B'], ['Pb', 2, '#6E6E7A'], ['Cu', 2, '#B5651D'], ['Ag', 1, '#E3E3E3']];
  const IONS = [['Mg', 2, 'Mg(NO3)2'], ['Al', 3, 'Al(NO3)3'], ['Zn', 2, 'Zn(NO3)2'], ['Fe', 2, 'Fe(NO3)2'], ['Pb', 2, 'Pb(NO3)2'], ['H', 1, 'HCl'], ['Cu', 2, 'Cu(NO3)2'], ['Ag', 1, 'AgNO3']];
  const ICOL = { Cu: '#7FB8E8', Fe: '#CFE8B8' };
  Labs.activity = root => {
    let a = 2, b = 6, said = null, dipped = false, t = 0, l = null; const seen = new Set();
    side(root, SVG(1120, 640), proc(['<p>Choose a metal strip and a solution.</p><div class="row"><label>Metal <select data-a>' + METS.map((m, k) => '<option value="' + k + '">' + EL.by(m[0])[1] + '</option>').join('') + '</select></label><label>Solution <select data-b>' + IONS.map((q, k) => '<option value="' + k + '">' + plain(q[2]) + '</option>').join('') + '</select></label></div>', '<p>Is the metal above the ion in the activity series? Predict.</p><div class="row">' + btn('data-p="1"', 'It reacts') + btn('data-p="0"', 'No reaction') + '</div>', '<p>Dip it in. Find two reactions and two that do not happen.</p>' + btn('data-d', 'Dip the strip', 1)]), 1);
    const s = $('svg', root), o = $('.out', root), tick = ticks(root);
    function work() {
      const [m, z1, mc] = METS[a], [x, z2, form] = IONS[b], go = m !== x && ACT.indexOf(m) < ACT.indexOf(x), H = x === 'H', e2 = H ? 2 : z2, g = gcd(z1, e2), cm = e2 / g, cn = z1 / g;
      const red = H ? co(2 * cn) + 'H^+(aq)' : co(cn) + x + '^' + (z2 > 1 ? z2 : '') + '+(aq)', prod = H ? co(cn) + 'H2(g)' : co(cn) + x + '(s)';
      const eq = co(cm) + m + '(s) + ' + red + ' → ' + co(cm) + m + '^' + (z1 > 1 ? z1 : '') + '+(aq) + ' + prod;
      return { m, x, go, eq, H, half: [m + '(s) → ' + m + '^' + (z1 > 1 ? z1 : '') + '+(aq) + ' + (z1 > 1 ? z1 : '') + 'e^−', H ? '2H^+(aq) + 2e^− → H2(g)' : x + '^' + (z2 > 1 ? z2 : '') + '+(aq) + ' + (z2 > 1 ? z2 : '') + 'e^− → ' + x + '(s)'], mult: [cm, cn] };
    }
    function draw(u) {
      const W = work(), f = dipped && W.go ? Math.min(1, u) : 0, [m, , mc] = METS[a], [x] = IONS[b], dep = W.H ? null : (METS.find(q => q[0] === x) || [, , '#999'])[2];
      const sc = ICOL[x] || '#EAF3FB', ec = W.go ? (ICOL[m] || '#EAF3FB') : sc;
      let h = T(30, 50, EL.by(m)[1] + ' strip in ' + IONS[b][2], 30, fat);
      h += '<path d="M330 120V560Q330 590 360 590H760Q790 590 790 560V120" fill="none" stroke="' + C.navy + '" stroke-width="6"/><rect x="336" y="220" width="448" height="364" fill="' + sc + '" opacity=".85"/>';
      if (f) h += '<rect x="336" y="220" width="448" height="364" fill="' + ec + '" opacity="' + (0.85 * f).toFixed(2) + '"/>';
      const sy = dipped ? 160 : 60; h += '<rect x="530" y="' + sy + '" width="60" height="330" rx="6" fill="' + mc + '" stroke="' + C.navy + '" stroke-width="3"/>';
      if (f && dep) { for (let k = 0; k < 26; k++) { const X = 526 + (k % 5) * 17, Y = sy + 70 + Math.floor(k / 5) * 46; h += '<circle cx="' + X + '" cy="' + Y + '" r="' + (9 * f).toFixed(1) + '" fill="' + dep + '" stroke="' + C.navy + '" stroke-width="1.5"/>'; } }
      if (f && W.H) for (let k = 0; k < 14; k++) { const ph = (k * .143 + f * 2) % 1, X = 520 + (k * 23) % 80, Y = 470 - ph * 240; h += '<circle cx="' + X + '" cy="' + Y.toFixed(1) + '" r="' + (6 + k % 3 * 2) + '" fill="#fff" stroke="' + C.navy + '" stroke-width="2"/>'; }
      /* the activity series, with the two elements marked */
      const L = ['Mg', 'Al', 'Zn', 'Fe', 'Pb', 'H', 'Cu', 'Ag']; h += T(960, 110, 'Easier to oxidize', 20, mid + ' ' + fat);
      L.forEach((e, k) => { const y = 150 + k * 52, hi = e === m || e === x; h += '<rect x="900" y="' + (y - 34) + '" width="120" height="44" rx="8" fill="' + (e === m ? C.gold : e === x ? C.sky : '#fff') + '" stroke="' + C.navy + '" stroke-width="' + (hi ? 4 : 2) + '"/>' + T(960, y - 4, e + (e === m ? ' metal' : e === x ? ' ion' : ''), 22, mid + (hi ? ' ' + fat : '')); });
      h += T(560, 630, dipped && u >= 1 ? (W.go ? W.eq : 'No reaction') : '', 24, mid + ' ' + fat);
      s.innerHTML = h; s.setAttribute('aria-label', 'A strip of ' + EL.by(m)[1].toLowerCase() + ' ' + (dipped ? 'in' : 'above') + ' a solution of ' + M.say(IONS[b][2]) + '. In the activity series shown, ' + EL.by(m)[1].toLowerCase() + ' is ' + (ACT.indexOf(m) < ACT.indexOf(x) ? 'above' : m === x ? 'the same element as' : 'below') + ' ' + (x === 'H' ? 'hydrogen' : EL.by(x)[1].toLowerCase()) + '. ' + (dipped ? (W.go ? (W.H ? 'Hydrogen bubbles rise from the strip.' : 'A coating of ' + EL.by(x)[1].toLowerCase() + ' grows on the strip.') + ' ' + M.say(W.eq) : 'Nothing happens.') : ''));
    }
    const change = () => { dipped = false; said = null; if (l) l.off(); press($$('[data-p]', root), null); tick(0); draw(0); o.innerHTML = '<b>' + EL.by(METS[a][0])[1] + ' in ' + plain(IONS[b][2]) + '.</b> Find both in the activity series.'; };
    $('[data-a]', root).onchange = e => { a = +e.target.value; change(); }; $('[data-b]', root).onchange = e => { b = +e.target.value; change(); };
    $$('[data-p]', root).forEach(x => x.onclick = () => { said = +x.dataset.p; tick(1); press($$('[data-p]', root), x); o.textContent = 'Prediction saved.'; });
    $('[data-d]', root).onclick = () => { const W = work(); dipped = true; seen.add((W.go ? 'y' : 'n') + a + b); tick(0); const ys = [...seen].filter(q => q[0] === 'y').length; tick(2, ys >= 2 && seen.size - ys >= 2);
      const fin = () => { draw(1); const ok = said === null ? '' : said === (W.go ? 1 : 0) ? '<b>Your prediction was right.</b> ' : '<b>Not what you predicted.</b> ';
        o.innerHTML = ok + (W.go ? '<b>' + EL.by(W.m)[1] + ' is oxidized; ' + (W.H ? 'H⁺ is reduced to H₂' : N(W.x + '^' + IONS[b][1] + '+').replace('^1+', '+') + ' is reduced') + '.</b> ' + (W.mult[0] > 1 || W.mult[1] > 1 ? 'Multiply the half-reactions by ' + W.mult[0] + ' and ' + W.mult[1] + ' so the electrons cancel.' : 'The electrons already match.') : '<b>No reaction.</b> ' + (W.m === W.x ? 'A metal does not react with its own ions.' : EL.by(W.m)[1] + ' is below ' + (W.x === 'H' ? 'hydrogen' : EL.by(W.x)[1].toLowerCase()) + ' in the series, so its ions cannot oxidize it.')); };
      if (calm.matches || !W.go) return fin(); t = 0; l = loop(dt => { t += dt; draw(t / 3); if (t > 3) { l.off(); fin(); } }); l.on(); };
    $('[data-a]', root).value = a; $('[data-b]', root).value = b; change(); return { hide() { if (l && l.live) { l.off(); draw(1); } } };
  };

  /* ================= make a dilution ================= */
  const TGT = [[0.0500, 100.0], [0.125, 250.0], [0.200, 50.0], [0.0250, 250.0]], STOCK = 0.500;
  Labs.dilute = root => {
    let q = 0, vc = 5.0, vf = 100.0; const done = new Set();
    side(root, SVG(1120, 640), proc(['<p>Choose a target. The stock is 0.500 M copper(II) sulfate.</p><div class="row"><label>Target <select data-t>' + TGT.map((x, k) => '<option value="' + k + '">' + x[1].toFixed(1) + ' mL of ' + M.sig(x[0], 3) + ' M</option>').join('') + '</select></label></div>', '<p>Choose the flask, then the volume of stock.</p><div class="row" data-f>' + [50.0, 100.0, 250.0].map(v => btn('data-v="' + v + '"', v.toFixed(0) + ' mL')).join('') + '</div><div class="row">' + btn('data-s="-1"', '−1.00') + btn('data-s="-0.1"', '−0.10') + btn('data-s="0.1"', '+0.10') + btn('data-s="1"', '+1.00') + '</div>', '<p>Check. Make two targets.</p>' + btn('data-c', 'Check', 1)]), 1);
    const s = $('svg', root), o = $('.out', root), tick = ticks(root);
    $$('[data-s]', root).forEach(b => b.setAttribute('aria-label', b.textContent + ' milliliters of stock'));
    function draw() {
      const md = STOCK * vc / vf, a = Math.min(1, md / STOCK), fh = { 50: 150, 100: 200, 250: 270 }[vf];
      let h = T(30, 50, 'Target: ' + TGT[q][1].toFixed(1) + ' mL of ' + M.sig(TGT[q][0], 3) + ' M', 30, fat);
      h += '<path d="M120 150V420Q120 440 140 440H280Q300 440 300 420V150" fill="none" stroke="' + C.navy + '" stroke-width="5"/><rect x="125" y="200" width="170" height="236" fill="#2F7FC1"/>' + T(210, 480, 'stock, 0.500 M', 24, mid + ' ' + fat);
      const cx = 690, base = 470; h += '<path d="M' + (cx - 20) + ' ' + (base - fh - 110) + 'V' + (base - fh) + 'L' + (cx - fh * .55) + ' ' + base + 'H' + (cx + fh * .55) + 'L' + (cx + 20) + ' ' + (base - fh) + 'V' + (base - fh - 110) + '" fill="rgba(47,127,193,' + (0.08 + 0.85 * a).toFixed(3) + ')" stroke="' + C.navy + '" stroke-width="5"/><path d="M' + (cx - 30) + ' ' + (base - fh - 70) + 'H' + (cx + 30) + '" stroke="' + C.pen + '" stroke-width="4"/>' + T(cx + 40, base - fh - 64, 'mark', 22) + T(cx, base + 40, vf.toFixed(1) + ' mL flask', 24, mid + ' ' + fat);
      h += '<path d="M330 260H480" stroke="' + C.ink + '" stroke-width="5"/><path d="M500 260l-24 -14v28z" fill="' + C.ink + '"/>' + T(410, 240, vc.toFixed(2) + ' mL', 26, mid + ' ' + fat);
      h += T(560, 580, M.sig(STOCK, 3) + ' M × ' + vc.toFixed(2) + ' mL = M_d × ' + vf.toFixed(1) + ' mL', 30, mid + ' ' + fat) + T(560, 625, 'M_d = ' + M.sig(md, 3) + ' M', 30, mid + ' ' + fat);
      s.innerHTML = h; s.setAttribute('aria-label', vc.toFixed(2) + ' milliliters of 0.500 molar stock diluted to ' + vf.toFixed(1) + ' milliliters gives ' + M.sig(md, 3) + ' molar. The flask is ' + (a > .5 ? 'deep blue' : a > .15 ? 'medium blue' : 'pale blue') + '.');
      press($$('[data-v]', root), $('[data-v="' + vf + '"]', root));
    }
    $('[data-t]', root).onchange = e => { q = +e.target.value; tick(0); draw(); o.innerHTML = N('Volume of stock = target molarity × target volume ÷ 0.500 M.'); };
    const say = () => o.innerHTML = N(vc.toFixed(2) + ' mL of stock diluted to ' + vf.toFixed(1) + ' mL gives ' + M.sig(STOCK * vc / vf, 3) + ' M.');
    $$('[data-v]', root).forEach(b => b.onclick = () => { vf = +b.dataset.v; tick(1); draw(); say(); });
    $$('[data-s]', root).forEach(b => b.onclick = () => { vc = Math.max(0, Math.min(100, Math.round((vc + +b.dataset.s) * 100) / 100)); tick(1); draw(); say(); });
    $('[data-c]', root).onclick = () => { const md = STOCK * vc / vf, [tm, tv] = TGT[q], need = tm * tv / STOCK; tick(0); tick(1);
      if (vf !== tv) { o.innerHTML = '<b>Wrong flask.</b> The target is ' + tv.toFixed(1) + ' mL of solution.'; return; }
      if (Math.abs(md - tm) / tm > .005) { o.innerHTML = '<b>' + N(M.sig(md, 3) + ' M, not ' + M.sig(tm, 3) + ' M.') + '</b> ' + N('You need ' + M.sig(tm, 3) + ' M × ' + tv.toFixed(1) + ' mL ÷ 0.500 M of stock.'); return; }
      done.add(q); tick(2, done.size >= 2); o.innerHTML = '<b>Right: ' + need.toFixed(2) + ' mL of stock, filled to ' + tv.toFixed(1) + ' mL.</b> The moles of solute did not change; only the volume did.'; };
    draw(); o.innerHTML = N('Volume of stock = target molarity × target volume ÷ 0.500 M.'); return {};
  };

  /* ================= the pH scale ================= */
  const FL = [['stomach acid', 1.0], ['lemon juice', 2.0], ['vinegar', 3.0], ['orange juice', 3.5], ['clean rainwater', 5.5], ['milk', 6.5], ['pure water', 7.0], ['blood', 7.4], ['milk of magnesia', 10.6], ['household ammonia', 11.5]];
  Labs.phscale = root => {
    let A = 3.0, B = 7.0; const moved = new Set();
    side(root, SVG(1120, 640), proc(['<p>Set solution A, or jump to a common fluid.</p>' + range('pa', 'Solution A, pH', 0, 14, 0.05, A) + '<div class="row"><label>Jump A to <select data-f><option value="">choose a fluid</option>' + FL.map((f, k) => '<option value="' + k + '">' + f[0] + '</option>').join('') + '</select></label></div>', '<p>Set solution B.</p>' + range('pb', 'Solution B, pH', 0, 14, 0.05, B), '<p>How many times more H₃O⁺ does the more acidic one have? Try a difference of exactly 1, then 2.</p>']), 1);
    const s = $('svg', root), o = $('.out', root), tick = ticks(root), X = p => 70 + p * 70;
    const conc = p => M.sig(Math.pow(10, -p), 2);
    const fr = r => r >= 100 && r < 1e7 ? Math.round(r).toLocaleString('en-US') : M.sig(r, 2);
    function draw() {
      let h = '<defs><linearGradient id="phg" x1="0" x2="1"><stop offset="0" stop-color="#D0453A"/><stop offset=".5" stop-color="#7BC67B"/><stop offset="1" stop-color="#5B4BB0"/></linearGradient></defs><rect x="70" y="250" width="980" height="60" rx="10" fill="url(#phg)" stroke="' + C.navy + '" stroke-width="3"/>';
      for (let p = 0; p <= 14; p++) h += '<path d="M' + X(p) + ' 310V330" stroke="' + C.navy + '" stroke-width="3"/>' + T(X(p), 360, p, 22, mid);
      h += T(X(3), 395, 'acidic', 24, mid + ' ' + fat) + T(X(7), 395, 'neutral', 24, mid + ' ' + fat) + T(X(11), 395, 'basic', 24, mid + ' ' + fat);
      FL.forEach(([n, p], k) => { const y = 228 - (k % 4) * 30; h += '<path d="M' + X(p) + ' 250V' + (y + 6) + '" stroke="' + C.line + '" stroke-width="2"/>' + T(X(p), y, n, 17, mid); });
      [[A, 'A', C.gold, 450], [B, 'B', C.sky, 520]].forEach(([p, l, c, y]) => { h += '<path d="M' + X(p) + ' 312L' + (X(p) - 18) + ' 350H' + (X(p) + 18) + 'Z" fill="' + c + '" stroke="' + C.navy + '" stroke-width="3"/>' + T(X(p), y - 70 + 40, '', 1) + T(70, y, l + ': pH ' + p.toFixed(2) + '   [H3O^+] = ' + conc(+p.toFixed(2)) + ' M', 30, fat); });
      const d = Math.abs(A - B), r = Math.pow(10, d); h += T(70, 600, d < .001 ? 'Same pH, same [H3O^+]' : (A < B ? 'A' : 'B') + ' has ' + fr(r) + ' times the [H3O^+] of ' + (A < B ? 'B' : 'A'), 30, fat);
      s.innerHTML = h; s.setAttribute('aria-label', 'A pH scale from 0 to 14, acidic on the left and basic on the right, with common fluids marked. Solution A is at pH ' + A.toFixed(2) + ', hydronium concentration ' + M.say(conc(+A.toFixed(2)) + ' M') + '. Solution B is at pH ' + B.toFixed(2) + ', ' + M.say(conc(+B.toFixed(2)) + ' M') + '. ' + (d < .001 ? 'They are the same.' : (A < B ? 'A' : 'B') + ' has ' + M.say(fr(r)) + ' times as much hydronium.'));
      $('#pav', root).textContent = A.toFixed(2); $('#pbv', root).textContent = B.toFixed(2);
    }
    const chk = () => { const d = Math.round(Math.abs(A - B) * 100) / 100; if (d === 1) moved.add(1); if (d === 2) moved.add(2); tick(2, moved.size === 2); };
    $('#pa', root).oninput = e => { A = +e.target.value; tick(0); chk(); draw(); }; $('#pb', root).oninput = e => { B = +e.target.value; tick(1); chk(); draw(); };
    $('[data-f]', root).onchange = e => { if (e.target.value === '') return; const f = FL[+e.target.value]; A = f[1]; $('#pa', root).value = A; tick(0); chk(); draw(); o.innerHTML = '<b>' + cap(f[0]) + ': pH ' + f[1].toFixed(1) + '.</b> Each step of 1 on the scale is a factor of 10 in [H₃O⁺].'; };
    draw(); o.innerHTML = 'pH = −log[H₃O⁺]. Lower pH means more H₃O⁺.'; return {};
  };

  /* ================= titration ================= */
  const ACID = [['HCl', 'hydrochloric acid', 1, .08, .12], ['H2SO4', 'sulfuric acid', 2, .045, .065], ['HC2H3O2', 'acetic acid (diluted vinegar)', 1, .08, .11]], NB = 0.1000, VA = 25.00;
  Labs.titrate = root => {
    let k = 0, Ma = 0, v = 0, rec = false; const done = new Set();
    side(root, SVG(1120, 640), proc(['<p>Choose the acid: 25.00 mL, with phenolphthalein. The burette holds 0.1000 M NaOH.</p><div class="row"><label>Acid <select data-m>' + ACID.map((a, j) => '<option value="' + j + '">' + a[1] + '</option>').join('') + '</select></label></div>', '<p>Add base. Slow down near the end: one drop makes it pink.</p><div class="row">' + btn('data-v="5"', '+5 mL') + btn('data-v="1"', '+1 mL') + btn('data-v="0.1"', '+0.1 mL') + btn('data-v="0.05"', '+1 drop') + '</div>', '<p>When the pink stays, record the endpoint. Do two acids.</p><div class="row">' + btn('data-r', 'Record endpoint', 1) + btn('data-n', 'Start over') + '</div>']), 1);
    const s = $('svg', root), o = $('.out', root), tick = ticks(root);
    const veq = () => ACID[k][2] * Ma * VA / NB;
    function draw() {
      const e = veq(), past = v - e, pink = past >= -1e-9 ? (past <= .1 + 1e-9 ? .35 : Math.min(1, .5 + past / 4)) : 0;
      let h = '<rect x="520" y="40" width="44" height="420" rx="6" fill="#fff" stroke="' + C.navy + '" stroke-width="4"/>';
      const lv = 50 + 400 * Math.min(1, v / 50); h += '<rect x="524" y="' + lv.toFixed(1) + '" width="36" height="' + (452 - lv).toFixed(1) + '" fill="' + C.sky + '"/><path d="M522 ' + lv.toFixed(1) + 'H562" stroke="' + C.navy + '" stroke-width="4"/>';
      for (let m = 0; m <= 50; m += 5) { const y = 50 + m * 8; h += '<path d="M520 ' + y + 'H' + (m % 10 ? 536 : 546) + '" stroke="' + C.navy + '" stroke-width="2"/>' + (m % 10 ? '' : T(510, y + 8, m, 20, 'text-anchor="end"')); }
      h += '<path d="M536 460V500H548V460" fill="#fff" stroke="' + C.navy + '" stroke-width="3"/>' + T(600, 90, 'NaOH, 0.1000 M', 24, fat) + T(600, 130, 'Burette reading: ' + v.toFixed(2) + ' mL', 26, fat);
      h += '<path d="M520 520L440 620H640L560 520V500H520Z" fill="' + (pink ? 'rgba(226,77,160,' + pink.toFixed(2) + ')' : '#F4F7FB') + '" stroke="' + C.navy + '" stroke-width="4"/>' + T(700, 590, '25.00 mL ' + ACID[k][0], 24, fat) + T(700, 625, pink ? (pink < .4 ? 'faint pink' : 'deep pink') : 'colorless', 24, fat);
      s.innerHTML = h; s.setAttribute('aria-label', 'Titration of 25.00 milliliters of ' + ACID[k][1] + ' with 0.1000 molar sodium hydroxide. Burette reading ' + v.toFixed(2) + ' milliliters. The flask is ' + (pink ? (pink < .4 ? 'faint pink.' : 'deep pink.') : 'colorless.'));
    }
    function fresh() { Ma = Math.round((ACID[k][3] + Math.random() * (ACID[k][4] - ACID[k][3])) * 10000) / 10000; v = 0; rec = false; draw(); }
    $('[data-m]', root).onchange = e => { k = +e.target.value; tick(0); tick(1, false); fresh(); o.innerHTML = '<b>' + cap(ACID[k][1]) + '.</b> ' + (ACID[k][2] === 2 ? 'Diprotic: each molecule gives 2 H⁺.' : 'Monoprotic: one H⁺ per molecule.') + ' Add base.'; };
    $$('[data-v]', root).forEach(b => b.onclick = () => { if (v >= 50) return; v = Math.min(50, Math.round((v + +b.dataset.v) * 100) / 100); tick(1); draw(); const past = v - veq(); o.textContent = past < 0 ? (past > -1 ? 'A pink swirl fades: getting close.' : 'Colorless.') : past <= .1 ? 'Faint pink that stays: the endpoint.' : 'Deep pink: you went past the endpoint.'; });
    $('[data-n]', root).onclick = () => { fresh(); o.textContent = 'Refilled: a new sample of the same acid, at an unknown concentration.'; };
    $('[data-r]', root).onclick = () => { const e = veq(), past = v - e, n = ACID[k][2], mb = NB * v, ma = mb / n, Mx = ma / VA; tick(1);
      if (past < -1e-9) { o.innerHTML = '<b>Not yet.</b> The solution is still colorless, so acid is left.'; return; }
      done.add(k); tick(2, done.size >= 2);
      o.innerHTML = '<b>' + N(M.sig(Mx, 4) + ' M ' + ACID[k][0] + '.') + '</b> ' + N('0.1000 M × ' + v.toFixed(2) + ' mL = ' + M.sig(mb, 4) + ' mmol NaOH' + (n === 2 ? ' ÷ 2 = ' + M.sig(ma, 4) + ' mmol H2SO4' : '') + '; then ÷ 25.00 mL.') + (past > .1 + 1e-9 ? ' <b>' + N('You overshot by ' + past.toFixed(2) + ' mL; the real value is ' + M.sig(Ma, 4) + ' M.') + '</b>' : ''); };
    fresh(); o.innerHTML = '<b>Hydrochloric acid.</b> Monoprotic: one H⁺ per molecule. Add base.'; return {};
  };

  /* ================= Chapter 9 data for the shared labs ================= */
  Labs.decks.kinds9 = [
    { n: 'Kind of electrolyte', bins: [['Strong', 'all ions'], ['Weak', 'a few ions'], ['Nonelectrolyte', 'no ions']], c: [['KBr', 0, 'Ionic and soluble.'], ['Ca(NO3)2', 0, 'Ionic and soluble.'], ['Na2SO4', 0, 'Ionic and soluble.'], ['NH4Cl', 0, 'Ionic: the ammonium ion counts as a cation.'], ['HNO3', 0, 'One of the seven strong acids.'], ['HClO4', 0, 'One of the seven strong acids.'], ['HC2H3O2', 1, 'A weak acid.'], ['HNO2', 1, 'A weak acid: not on the strong list.'], ['H3PO4', 1, 'A weak acid, even though it has three H.'], ['CH3NH2', 1, 'A weak base, like ammonia.'], ['C6H12O6', 2, 'Molecular; neither acid nor base.'], ['CH3OH', 2, 'Molecular; neither acid nor base.'], ['C2H5OH', 2, 'Molecular; neither acid nor base.']] },
    { n: 'Kind of reaction', bins: [['Precipitation', 'an insoluble solid forms'], ['Acid–base', 'H⁺ moves to a base'], ['Redox', 'electrons move']], c: [['AgNO3 + KBr → AgBr + KNO3', 0, 'AgBr is insoluble.'], ['BaCl2 + Na2SO4 → BaSO4 + 2NaCl', 0, 'BaSO4 is insoluble.'], ['CaCl2 + Na2CO3 → CaCO3 + 2NaCl', 0, 'CaCO3, limescale, is insoluble.'], ['Pb(NO3)2 + 2KI → PbI2 + 2KNO3', 0, 'Yellow PbI2 settles out.'], ['HBr + NaOH → NaBr + H2O', 1, 'A strong acid and a strong base make water and a salt.'], ['H3PO4 + 3NaOH → Na3PO4 + 3H2O', 1, 'All three protons go to hydroxide.'], ['HC2H3O2 + NH3 → NH4C2H3O2', 1, 'Acetic acid gives a proton to ammonia.'], ['Zn + 2HCl → ZnCl2 + H2', 2, 'Zinc goes from 0 to +2; hydrogen from +1 to 0.'], ['Cu + 2AgNO3 → Cu(NO3)2 + 2Ag', 2, 'Copper is oxidized and silver ions are reduced.'], ['2Al + 3Cl2 → 2AlCl3', 2, 'A combination that is also a redox reaction.'], ['CH4 + 2O2 → CO2 + 2H2O', 2, 'Every combustion is a redox reaction.']] }];
  Labs.sets.board.ch9 = [
    ['Electrolytes', [['Is sugar water an electrolyte?', 'No: no ions'], ['How many strong acids are there?', 'Seven'], ['Strong or weak: HF?', 'Weak'], ['Why does NaCl(aq) conduct?', 'It is all ions']]],
    ['Precipitation', [['Are all nitrates soluble?', 'Yes'], ['Soluble or not: AgCl?', 'Insoluble'], ['What is a spectator ion?', 'An ion that does not take part'], ['Net ionic equation for BaSO4 forming?', 'Ba^2+ + SO4^2− → BaSO4']]],
    ['Acids and bases', [['What does a Brønsted acid do?', 'Donates a proton'], ['Name a strong base.', 'NaOH, KOH or Ba(OH)2'], ['Net ionic equation: strong acid + strong base?', 'H^+ + OH^− → H2O'], ['How many H^+ does H2SO4 give in a titration?', 'Two']]],
    ['Redox', [['Oxidation number of O in most compounds?', '−2'], ['Is oxidation a gain or loss of electrons?', 'Loss'], ['Oxidation number of S in SO4^2−?', '+6'], ['Will Zn react with Cu^2+?', 'Yes: Zn is above Cu']]],
    ['Concentration', [['What is molarity?', 'Moles of solute per liter of solution'], ['Moles in 2.0 L of 0.50 M?', '1.0 mol'], ['pH of pure water at 25 °C?', '7.00'], ['Dilution: what stays the same?', 'Moles of solute']]]];
})();
