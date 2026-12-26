/* Live labs for Chapter 7. They share their tools with labs.js; orbital boxes come from orbitals.js and Lewis structures from lewis.js.
   Every lab runs from ordinary buttons, menus, check boxes and sliders, every picture has a text description that changes
   with it, and all motion stops by itself within five seconds. The 3D models turn only when a slider moves.
   Geometries and bond angles: Burdge and Overby, Section 7.1. Boiling points: standard reference values, and Tables 7.3 and 7.4
   for the compounds listed there. Period 2 diatomic data: Figure 7.23. Electronegativities: Figure 6.4. */
(() => {
  const { M, N, $, $$, calm, C, shuffle, press, out, canvas, loop, proc, ticks, R, mn, pw, tx, side, SVG, range } = window.LabKit, Labs = window.Labs, EL = window.EL, OB = window.OB, LW = window.LW;
  const green = '#1B6E3C', mid = 'text-anchor="middle"', fat = 'style="font-weight:800"', btn = (a, t, go) => '<button type="button"' + (go ? ' class="go"' : '') + ' ' + a + '>' + t + '</button>';
  const name = s => EL.by(s)[1].toLowerCase(), cap = s => s[0].toUpperCase() + s.slice(1);
  const SUBS = '₀₁₂₃₄₅₆₇₈₉', plain = s => M.uni(String(s).replace(/([A-Za-z)])(\d+)/g, (w, a, d) => a + [...d].map(c => SUBS[c]).join('')));
  const EN = window.VS.EN;

  const { DIRS, LP, EDG, GEO, ANG, model, net } = window.VS;

  /* ================= cover: three molecules turn once and stop ================= */
  Labs.cover7 = root => {
    const W = 1920, H = 1080, x = canvas(root, W, H), b = $('button', root.closest('.slide')), host = document.createElement('div'); let t = 0;
    const L = [{ m: { c: 'S', t: ['F', 'F', 'F', 'F', 'F', 'F'], d: 6, l: 0 }, cx: 1430, cy: 470, s: 210 }, { m: { c: 'C', t: ['H', 'H', 'H', 'H'], d: 4, l: 0 }, cx: 1140, cy: 820, s: 140 }, { m: { c: 'O', t: ['H', 'H'], d: 4, l: 2 }, cx: 1720, cy: 840, s: 140 }];
    const img = new Image(); let busy = false;
    const draw = a => { if (busy) return; busy = true; const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" font-family="Open Sans, Arial, sans-serif">' + L.map(q => model(q.m, { cx: q.cx, cy: q.cy, s: q.s, yaw: 25 + a * 360 / 4.4 * .5, pitch: 18 })).join('') + '</svg>'; img.onload = () => { x.clearRect(0, 0, W, H); x.drawImage(img, 0, 0, W, H); busy = false; }; img.onerror = () => { busy = false; }; img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); };
    const stop = () => { l.off(); b.textContent = t > 4.6 ? 'Play motion again' : 'Play motion'; }, play = () => { if (t > 4.6) t = 0; l.on(); b.textContent = 'Pause motion'; };
    const l = loop(dt => { t += dt; draw(Math.min(t, 4.4)); if (t > 4.6) stop(); });
    b.onclick = () => l.live ? stop() : play(); draw(calm.matches ? 4.4 : 0); if (calm.matches) t = 5; b.textContent = 'Play motion';
    return { show() { if (!calm.matches && t === 0) play(); }, hide: stop };
  };

  /* ================= VSEPR: from electron domains to molecular geometry ================= */
  const SHAPES = [['BeCl2', 'Be', ['Cl', 'Cl'], 2, 0, ''], ['BF3', 'B', ['F', 'F', 'F'], 3, 0, ''], ['O3', 'O', ['O', 'O'], 3, 1, 'About 117°, a little under 120°.'], ['CF4', 'C', ['F', 'F', 'F', 'F'], 4, 0, ''], ['NH3', 'N', ['H', 'H', 'H'], 4, 1, 'About 107°: the lone pair squeezes the bonds.'], ['H2O', 'O', ['H', 'H'], 4, 2, 'About 104.5°: two lone pairs squeeze harder.'], ['PF5', 'P', ['F', 'F', 'F', 'F', 'F'], 5, 0, ''], ['SF4', 'S', ['F', 'F', 'F', 'F'], 5, 1, 'The lone pair sits equatorial, with more room.'], ['ClF3', 'Cl', ['F', 'F', 'F'], 5, 2, 'Both lone pairs are equatorial.'], ['I3^−', 'I', ['I', 'I'], 5, 3, 'Three equatorial lone pairs leave a straight line.'], ['SF6', 'S', ['F', 'F', 'F', 'F', 'F', 'F'], 6, 0, ''], ['IF5', 'I', ['F', 'F', 'F', 'F', 'F'], 6, 1, ''], ['ICl4^−', 'I', ['Cl', 'Cl', 'Cl', 'Cl'], 6, 2, 'The lone pairs sit opposite each other.']];
  const an = w => (/^[aeiou]/.test(w) ? 'an ' : 'a ') + w;
  const ALLG = ['linear', 'bent', 'trigonal planar', 'trigonal pyramidal', 'T-shaped', 'tetrahedral', 'seesaw', 'square planar', 'square pyramidal', 'trigonal bipyramidal', 'octahedral'];
  Labs.vsepr = root => {
    let k = 4, yaw = 30, pitch = 15, showLP = true, named = false; const seen = new Set();
    side(root, SVG(1120, 640), proc(['<p>Choose a molecule. Count its domains.</p><div class="row"><label>Molecule <select data-m>' + SHAPES.map((q, j) => '<option value="' + j + '">' + plain(q[0]) + '</option>').join('') + '</select></label></div>', '<p>Name its shape. Try three molecules.</p><div class="row" data-ch></div>', '<p>Turn it, or hide the lone pairs.</p>' + '<div class="pair"><div>' + range('vy', 'Turn', -180, 180, 5, yaw) + '</div><div>' + range('vp', 'Tilt', -90, 90, 5, pitch) + '</div></div>' + btn('data-l aria-pressed="false"', 'Hide lone pairs')]), 1);
    $('[data-m]', root).value = k; const s = $('svg', root), o = $('.out', root), tick = ticks(root);
    const cur = () => { const [f, c, t, d, l, note] = SHAPES[k]; return { f, c, t, d, l, note, m: { c, t, d, l } }; };
    function choices() { const q = cur(), right = GEO[q.d][q.l], pool = shuffle(ALLG.filter(g => g !== right)).slice(0, 2); return shuffle([right, ...pool]); }
    function draw() {
      const q = cur(); let h = model(q.m, { yaw, pitch, lp: showLP, s: 235, cy: 340 }) + tx(30, 50, q.f, 44, fat) + tx(30, 92, q.d + ' electron domains, ' + q.l + ' lone ' + (q.l === 1 ? 'pair' : 'pairs'), 26);
      if (named) h += tx(1090, 50, cap(GEO[q.d][q.l]), 36, 'text-anchor="end" ' + fat) + tx(1090, 90, 'Electron domains: ' + EDG[q.d], 24, 'text-anchor="end"') + tx(1090, 600, 'Ideal angle' + (q.d === 5 ? 's' : '') + ': ' + ANG[q.d], 26, 'text-anchor="end" ' + fat);
      s.innerHTML = h; s.setAttribute('aria-label', '3D model of ' + M.say(q.f) + ': a central ' + name(q.c) + ' atom with ' + q.t.length + ' bonded atoms and ' + q.l + ' lone ' + (q.l === 1 ? 'pair' : 'pairs') + (showLP || !q.l ? '' : ', lone pairs hidden') + '. ' + (named ? 'Electron-domain geometry: ' + EDG[q.d] + '. Molecular geometry: ' + GEO[q.d][q.l] + '. ' : '') + 'Turned ' + yaw + ' degrees and tilted ' + pitch + ' degrees.');
      $('#vyv', root).textContent = yaw + '°'; $('#vpv', root).textContent = pitch + '°'; $('[data-l]', root).setAttribute('aria-pressed', !showLP);
    }
    function load() { named = false; const ch = choices(); $('[data-ch]', root).innerHTML = ch.map(g => btn('data-g="' + g + '"', cap(g))).join(''); $$('[data-g]', root).forEach(b => b.onclick = () => guess(b)); draw(); }
    function guess(b) { const q = cur(), right = GEO[q.d][q.l], ok = b.dataset.g === right; named = true; tick(0); press($$('[data-g]', root), b); seen.add(right); tick(1, seen.size >= 3); draw(); o.innerHTML = '<b>' + (ok ? 'Yes: ' : 'Not this time: ') + right + '.</b> ' + (q.note || (q.l ? 'Lone pairs shape it, but its name leaves them out.' : 'Every domain is a bond, so the shape matches the domains.')); }
    $('[data-m]', root).onchange = e => { k = +e.target.value; tick(0); load(); o.innerHTML = '<b>' + N(cur().f) + '.</b> Count the domains around ' + name(cur().c) + '. A double or triple bond counts as one.'; };
    $('#vy', root).oninput = e => { yaw = +e.target.value; tick(2); draw(); }; $('#vp', root).oninput = e => { pitch = +e.target.value; tick(2); draw(); };
    $('[data-l]', root).onclick = () => { showLP = !showLP; tick(2); draw(); o.textContent = showLP ? 'Lone pairs shown as gold lobes.' : 'Lone pairs hidden: the molecular geometry is the shape the atoms make.'; };
    load(); o.innerHTML = '<b>' + N('NH3') + '.</b> Count the domains around nitrogen.'; return {};
  };

  /* ================= do the bond dipoles cancel? ================= */
  const POL = [['BeCl2', 'Be', ['Cl', 'Cl'], 2, 0], ['BF3', 'B', ['F', 'F', 'F'], 3, 0], ['NH3', 'N', ['H', 'H', 'H'], 4, 1], ['CCl4', 'C', ['Cl', 'Cl', 'Cl', 'Cl'], 4, 0], ['CHCl3', 'C', ['H', 'Cl', 'Cl', 'Cl'], 4, 0], ['H2O', 'O', ['H', 'H'], 4, 2], ['SF4', 'S', ['F', 'F', 'F', 'F'], 5, 1], ['SF6', 'S', ['F', 'F', 'F', 'F', 'F', 'F'], 6, 0]];
  Labs.dipoles = root => {
    let k = 0, yaw = 30, pitch = 15, shown = false; const seen = new Set();
    side(root, SVG(1120, 640), proc(['<p>Choose a molecule. Each gold arrow is a bond dipole, pointing to the more electronegative atom.</p><div class="row"><label>Molecule <select data-m>' + POL.map((q, j) => '<option value="' + j + '">' + plain(q[0]) + '</option>').join('') + '</select></label></div>', '<p>Do the arrows cancel? Predict, then check.</p><div class="row">' + btn('data-p="1"', 'Polar') + btn('data-p="0"', 'Nonpolar') + '</div>', '<p>Turn the model. Find two polar and two nonpolar molecules.</p>' + '<div class="pair"><div>' + range('dy', 'Turn', -180, 180, 5, yaw) + '</div><div>' + range('dp', 'Tilt', -90, 90, 5, pitch) + '</div></div>']), 1);
    const s = $('svg', root), o = $('.out', root), tick = ticks(root);
    const cur = () => { const [f, c, t, d, l] = POL[k]; return { f, m: { c, t, d, l } }; };
    function draw() {
      const q = cur(), v = net(q.m), L = Math.hypot(...v); let h = model(q.m, { yaw, pitch, dip: true, net: shown ? v : null, s: 235, cy: 340 }) + tx(30, 50, q.f, 44, fat);
      if (shown) h += tx(1090, 50, L > .05 ? 'Polar' : 'Nonpolar', 40, 'text-anchor="end" ' + fat) + tx(1090, 90, L > .05 ? 'black arrow: the net dipole' : 'the arrows cancel', 24, 'text-anchor="end"');
      s.innerHTML = h; s.setAttribute('aria-label', '3D model of ' + M.say(q.f) + ' with bond dipole arrows pointing toward ' + [...new Set(q.m.t.filter(t => EN[t] > EN[q.m.c]))].map(name).concat(EN[q.m.t[0]] < EN[q.m.c] ? [name(q.m.c)] : []).join(' and ') + '. ' + (shown ? (L > .05 ? 'They do not cancel: the molecule is polar.' : 'They cancel: the molecule is nonpolar.') : 'Predict whether they cancel.'));
      $('#dyv', root).textContent = yaw + '°'; $('#dpv', root).textContent = pitch + '°';
    }
    $('[data-m]', root).onchange = e => { k = +e.target.value; shown = false; tick(0); draw(); press($$('[data-p]', root), null); o.innerHTML = '<b>' + N(cur().f) + '.</b> Polar or nonpolar?'; };
    $$('[data-p]', root).forEach(b => b.onclick = () => { const q = cur(), pol = Math.hypot(...net(q.m)) > .05, ok = (+b.dataset.p === 1) === pol; shown = true; seen.add(k + (pol ? 'p' : 'n')); tick(0); tick(1); const P = [...seen].filter(x => x.endsWith('p')).length, Nn = [...seen].filter(x => x.endsWith('n')).length; tick(2, P >= 2 && Nn >= 2); press($$('[data-p]', root), b); draw();
      o.innerHTML = '<b>' + (ok ? 'Yes: ' : 'Not this time: ') + (pol ? 'polar' : 'nonpolar') + '.</b> ' + (pol ? (q.m.l ? 'The lone pair' + (q.m.l > 1 ? 's leave' : ' leaves') + ' the shape lopsided, so the bond dipoles cannot cancel.' : 'The bonds are not all alike, so the dipoles cannot cancel.') : 'The same bonds point in symmetric directions, so they cancel. Polar bonds, nonpolar molecule.'); });
    $('#dy', root).oninput = e => { yaw = +e.target.value; draw(); }; $('#dp', root).oninput = e => { pitch = +e.target.value; draw(); };
    draw(); o.innerHTML = '<b>' + N('BeCl2') + '.</b> Polar or nonpolar?'; return {};
  };

  /* ================= intermolecular forces and boiling points ================= */
  const SUB = [['CH4', 'methane', -161.5, 'd'], ['Kr', 'krypton', -153.4, 'd'], ['HCl', 'hydrogen chloride', -85.1, 'dp'], ['CH3F', 'fluoromethane', -78.4, 'dp', 'It has fluorine, but the F is bonded to C, not H: no hydrogen bonds.'], ['NH3', 'ammonia', -33.3, 'dph'], ['CH3OCH3', 'dimethyl ether', -25, 'dp', 'It has oxygen, but no H is bonded to it: no hydrogen bonds between its molecules.'], ['HF', 'hydrogen fluoride', 19.5, 'dph'], ['Br2', 'bromine', 59, 'd', 'Nonpolar, but big: lots of electrons make strong dispersion forces.'], ['CH3OH', 'methanol', 64.7, 'dph'], ['H2O', 'water', 100.0, 'dph', 'Each molecule can make up to four hydrogen bonds.'], ['C8H18', 'octane', 125.6, 'd', 'Only dispersion forces, but a long molecule has many electrons and lots of contact.'], ['KBr in water', 'potassium bromide dissolved in water', null, 'dphi', 'Water molecules turn their partial charges toward each ion: ion–dipole forces, plus all of water’s own forces.']];
  const FN = { d: 'dispersion', p: 'dipole–dipole', h: 'hydrogen bonding', i: 'ion–dipole' };
  Labs.imf = root => {
    let k = 0; const done = new Set();
    side(root, SVG(1120, 640), proc(['<p>Choose a substance.</p><div class="row"><label>Substance <select data-m>' + SUB.map((q, j) => '<option value="' + j + '">' + plain(q[0]) + '  ' + q[1].split(' dissolved')[0] + '</option>').join('') + '</select></label></div>', '<p>Check every force that acts between its particles. Then check your answer.</p><fieldset class="row"><legend class="sr">Forces</legend>' + Object.entries(FN).map(([c, n]) => '<label class="chk"><input type="checkbox" data-f="' + c + '"> ' + cap(n) + '</label>').join('') + '</fieldset>' + btn('data-c', 'Check', 1), '<p>Do six. Which forces push the boiling point up the most?</p>']), 1);
    const s = $('svg', root), o = $('.out', root), tick = ticks(root);
    function draw() {
      const L = SUB.map((q, j) => [q, j]).filter(([q, j]) => q[2] !== null && done.has(j)).sort((a, b) => a[0][2] - b[0][2]), X = v => 330 + (v + 200) * 2, y0 = 70; let h = tx(30, 46, 'Boiling points of the substances you have checked (°C)', 26, fat);
      [-200, -150, -100, -50, 0, 50, 100, 150].forEach(v => h += '<path d="M' + X(v) + ' ' + y0 + 'V590" stroke="' + (v ? '#D3DBE5' : C.navy) + '" stroke-width="' + (v ? 2 : 4) + '"/>' + tx(X(v), 620, v, 22, mid));
      L.forEach(([q, j], i) => { const y = y0 + 14 + i * 42, on = j === k, x1 = X(Math.min(q[2], 0)), x2 = X(Math.max(q[2], 0)); h += '<rect x="' + x1 + '" y="' + y + '" width="' + Math.max(x2 - x1, 3) + '" height="32" fill="' + (on ? C.gold : q[3].includes('h') ? '#8FC0EA' : '#C3CCD8') + '" stroke="' + C.navy + '" stroke-width="2"/>' + tx(310, y + 25, q[0], 24, 'text-anchor="end" ' + fat) + tx(q[2] < 0 ? x1 - 8 : x2 + 8, y + 25, q[2], 22, q[2] < 0 ? 'text-anchor="end"' : ''); });
      if (!L.length) h += tx(560, 330, 'Check a substance to add its bar.', 30, mid);
      s.innerHTML = h; s.setAttribute('aria-label', L.length ? 'Boiling points in degrees Celsius, lowest first: ' + L.map(([q]) => M.say(q[0]) + ', ' + M.say(mn(q[2])) + (q[3].includes('h') ? ', with hydrogen bonds' : '')).join('; ') + '.' : 'No substances checked yet.');
    }
    $('[data-m]', root).onchange = e => { k = +e.target.value; $$('[data-f]', root).forEach(c => c.checked = false); tick(0); o.innerHTML = '<b>' + N(SUB[k][0]) + ', ' + SUB[k][1] + '.</b> Which forces act between its particles?'; draw(); };
    $('[data-c]', root).onclick = () => {
      const q = SUB[k], want = q[3], got = $$('[data-f]', root).filter(c => c.checked).map(c => c.dataset.f).join(''), ok = [...'dphi'].every(c => want.includes(c) === got.includes(c));
      tick(0); tick(1); done.add(k); tick(2, done.size >= 6); draw();
      o.innerHTML = '<b>' + (ok ? 'Yes: ' : 'Not quite. It has ') + [...want].map(c => FN[c]).join(', ') + '.</b> ' + (q[4] || (want === 'd' ? 'Nonpolar: dispersion forces only.' : want.includes('h') ? 'H is bonded to N, O or F, so there is hydrogen bonding on top of the rest.' : 'A polar molecule: dipole–dipole forces plus dispersion.')) + (q[2] !== null ? ' Boils at ' + N(mn(q[2]) + ' °C') + '.' : '');
    };
    draw(); o.innerHTML = '<b>' + N('CH4') + ', methane.</b> Which forces act between its molecules?'; return {};
  };

  /* ================= hybrid orbitals, step by step ================= */
  const HYB = [['BeCl2', 'Be', 2, '2', [[2, [0, 0, 0]], [1, [1, 0, 0]], ['sp', [1, 1], [0, 0]]], 'Cl'], ['BF3', 'B', 3, '2', [[2, [1, 0, 0]], [1, [1, 1, 0]], ['sp^2', [1, 1, 1], [0]]], 'F'], ['CH4', 'C', 4, '2', [[2, [1, 1, 0]], [1, [1, 1, 1]], ['sp^3', [1, 1, 1, 1], []]], 'H'], ['NH3', 'N', 4, '2', [[2, [1, 1, 1]], null, ['sp^3', [2, 1, 1, 1], []]], 'H'], ['H2O', 'O', 4, '2', [[2, [2, 1, 1]], null, ['sp^3', [2, 2, 1, 1], []]], 'H'], ['PF5', 'P', 5, '3', [[2, [1, 1, 1], [0, 0, 0, 0, 0]], [1, [1, 1, 1], [1, 0, 0, 0, 0]], ['sp^3d', [1, 1, 1, 1, 1], [0, 0, 0, 0]]], 'F'], ['SF6', 'S', 6, '3', [[2, [2, 1, 1], [0, 0, 0, 0, 0]], [1, [1, 1, 1], [1, 1, 0, 0, 0]], ['sp^3d^2', [1, 1, 1, 1, 1, 1], [0, 0, 0]]], 'F']];
  const HG = { 2: 'linear, 180°', 3: 'trigonal planar, 120°', 4: 'tetrahedral, 109.5°', 5: 'trigonal bipyramidal, 90° and 120°', 6: 'octahedral, 90°' };
  Labs.hybrid = root => {
    let k = 2, st = 0;
    side(root, SVG(1120, 640), proc(['<p>Choose a molecule. Count the electron domains on the central atom: that many hybrid orbitals.</p><div class="row"><label>Molecule <select data-m>' + HYB.map((q, j) => '<option value="' + j + '">' + plain(q[0]) + '</option>').join('') + '</select></label></div>', '<p>Promote an electron if the atom needs more unpaired ones. Then mix the orbitals.</p><div class="row">' + btn('data-s="1"', 'Promote') + btn('data-s="2"', 'Mix') + '</div>', '<p>Form the bonds. Where are the lone pairs?</p>' + btn('data-s="3"', 'Form bonds', 1)]), 1);
    $('[data-m]', root).value = k; const s = $('svg', root), o = $('.out', root), tick = ticks(root);
    function rowOf(q, stage) {
      const n = q[3], [g, pr, hy] = q[4]; if (stage === 0) { const a = [[n + 's', [g[0]]], [n + 'p', g[1]]]; if (g[2]) a.push([n + 'd', g[2]]); return a; }
      if (stage === 1) { const p = pr || g; const a = [[n + 's', [p[0]]], [n + 'p', p[1]]]; if (p[2]) a.push([n + 'd', p[2]]); return a; }
      const a = [[hy[0], hy[1]]]; if (hy[2].length) a.push([n === '3' ? '3d' : '2p', hy[2]]); return a;
    }
    function draw() {
      const q = cur(), Ls = ['Ground state', q[4][1] ? 'An electron promoted' : 'No promotion needed', q[2] + ' hybrid orbitals', 'Bonds formed']; let h = tx(30, 50, q[0] + ': central ' + name(q[1]) + ', ' + q[2] + ' electron domains', 32, fat), say = [];
      [0, 1, 2].forEach(j => { if (j > st && !(j === 0)) return; const r = OB.row(0, 0, rowOf(q, j), 52, 34), y = 90 + j * 150; h += tx(30, y + 34, Ls[j], 26, fat) + '<g transform="translate(330 ' + (y + 4) + ')">' + r.svg + '</g>'; say.push(Ls[j] + ': ' + rowOf(q, j).map(([l, b]) => OB.say(l.replace(/\^/g, ''), b)).join(' ')); });
      if (st >= 3) { const [hl, hb] = q[4][2], bonds = hb.filter(v => v === 1).length, lps = hb.filter(v => v === 2).length; h += tx(30, 590, 'Each half-filled ' + hl + ' orbital overlaps one from ' + q[5] + ': ' + bonds + ' σ bonds' + (lps ? ', ' + lps + ' lone ' + (lps > 1 ? 'pairs' : 'pair') : '') + '.', 28, fat) + tx(30, 626, 'Shape of the domains: ' + HG[q[2]], 24); say.push('Bonds formed: ' + bonds + ' sigma bonds' + (lps ? ' and ' + lps + ' lone ' + (lps > 1 ? 'pairs' : 'pair') : '') + '. Shape of the domains: ' + HG[q[2]] + '.'); }
      s.innerHTML = h; s.setAttribute('aria-label', 'Orbital boxes for the central ' + name(q[1]) + ' atom of ' + M.say(q[0]) + '. ' + say.join(' '));
      $('[data-s="1"]', root).disabled = st !== 0; $('[data-s="2"]', root).disabled = st !== 1; $('[data-s="3"]', root).disabled = st !== 2;
    }
    const cur = () => HYB[k];
    $('[data-m]', root).onchange = e => { k = +e.target.value; st = 0; [0, 1, 2].forEach(j => tick(j, false)); tick(0); draw(); o.innerHTML = '<b>' + N(cur()[0]) + '.</b> ' + cur()[2] + ' electron domains, so ' + cur()[2] + ' hybrid orbitals. Promote first?'; };
    $$('[data-s]', root).forEach(b => b.onclick = () => { st = +b.dataset.s; const q = cur(); tick(0); if (st >= 2) tick(1); if (st === 3) tick(2); draw();
      if (st === 1) o.innerHTML = q[4][1] ? '<b>Promoted.</b> Now ' + name(q[1]) + ' has ' + q[4][2][1].filter(v => v === 1).length + ' unpaired electrons, one for each bond it will make.' : '<b>No promotion needed.</b> ' + cap(name(q[1])) + ' already has enough unpaired electrons; its lone ' + (q[1] === 'O' ? 'pairs stay' : 'pair stays') + ' paired.';
      if (st === 2) o.innerHTML = '<b>' + q[2] + ' ' + N(q[4][2][0]) + ' orbitals.</b> Mixing makes them identical in energy and shape, in ' + an(HG[q[2]].split(',')[0]) + ' arrangement.' + (q[4][2][2].length ? ' The orbitals not used stay as they were.' : '');
      if (st === 3) o.innerHTML = '<b>Bonds formed.</b> ' + (q[4][2][1].includes(2) ? 'The filled hybrid orbitals hold the lone pairs, which is why they count as domains.' : 'Every hybrid orbital makes one σ bond.');
      const nx = $('[data-s="' + (st + 1) + '"]', root) || $('[data-m]', root); nx.focus({ preventScroll: true }); });
    draw(); o.innerHTML = '<b>' + N('CH4') + '.</b> 4 electron domains, so 4 hybrid orbitals. Promote first?'; return {};
  };

  /* ================= count sigma and pi bonds ================= */
  const SP = [
    { f: 'C2H4', n: 'ethylene', m: { atoms: [['C', 470, 300, 0], ['C', 650, 300, 0], ['H', 380, 210, 0], ['H', 380, 390, 0], ['H', 740, 210, 0], ['H', 740, 390, 0]], bonds: [[0, 1, 2], [0, 2, 1], [0, 3, 1], [1, 4, 1], [1, 5, 1]] } },
    { f: 'C2H2', n: 'acetylene', m: { atoms: [['H', 320, 300, 0], ['C', 480, 300, 0], ['C', 640, 300, 0], ['H', 800, 300, 0]], bonds: [[0, 1, 1], [1, 2, 3], [2, 3, 1]] } },
    { f: 'HCOOH', n: 'formic acid', m: { atoms: [['C', 520, 310, 0], ['H', 380, 310, 0], ['O', 620, 200, 2], ['O', 620, 420, 2], ['H', 760, 420, 0]], bonds: [[0, 1, 1], [0, 2, 2], [0, 3, 1], [3, 4, 1]] } },
    { f: 'CH3CHO', n: 'acetaldehyde', m: { atoms: [['C', 430, 320, 0], ['C', 610, 320, 0], ['H', 430, 190, 0], ['H', 300, 320, 0], ['H', 430, 450, 0], ['O', 720, 210, 2], ['H', 720, 430, 0]], bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1], [1, 5, 2], [1, 6, 1]] } },
    { f: 'CH2CHCN', n: 'acrylonitrile', m: { atoms: [['C', 300, 330, 0], ['C', 460, 330, 0], ['C', 620, 330, 0], ['N', 780, 330, 1], ['H', 220, 240, 0], ['H', 220, 420, 0], ['H', 460, 200, 0]], bonds: [[0, 1, 2], [1, 2, 1], [2, 3, 3], [0, 4, 1], [0, 5, 1], [1, 6, 1]] } }];
  Labs.sigma = root => {
    let k = 0, sg = 0, pi = 0, shown = false; const done = new Set();
    const step = (v, n) => '<div class="row stp"><span class="lbl">' + n + '</span>' + btn('data-d="' + v + '" data-v="-1" aria-label="− one fewer ' + n + ' bond"', '−') + '<output data-o="' + v + '" aria-live="polite">0</output>' + btn('data-d="' + v + '" data-v="1" aria-label="+ one more ' + n + ' bond"', '+') + '</div>';
    side(root, SVG(1120, 640), proc(['<p>Choose a molecule. Every single bond is one σ bond.</p><div class="row"><label>Molecule <select data-m>' + SP.map((q, j) => '<option value="' + j + '">' + plain(q.f) + '  ' + q.n + '</option>').join('') + '</select></label></div>', '<p>A double bond is σ + π. A triple bond is σ + 2π. Count them all.</p>' + step('s', 'σ') + step('p', 'π'), '<p>Check your count. Do all five.</p>' + btn('data-c', 'Check', 1)]), 1);
    const s = $('svg', root), o = $('.out', root), tick = ticks(root);
    const tally = m => m.bonds.reduce((a, b) => [a[0] + 1, a[1] + b[2] - 1], [0, 0]);
    function draw() {
      const q = SP[k], [S, P] = tally(q.m); let h = LW.svg(q.m, { z: 58 }) + tx(30, 50, q.f + ', ' + q.n, 34, fat);
      if (shown) { q.m.bonds.forEach(([i, j, b]) => { const A = q.m.atoms[i], B = q.m.atoms[j]; h += tx((A[1] + B[1]) / 2, (A[2] + B[2]) / 2 - 22, b === 1 ? 'σ' : b === 2 ? 'σπ' : 'σππ', 22, mid + ' ' + fat + ' fill="#7A5A00"'); }); h += tx(560, 600, S + ' σ bonds and ' + P + ' π ' + (P === 1 ? 'bond' : 'bonds'), 32, mid + ' ' + fat); }
      s.innerHTML = h; s.setAttribute('aria-label', 'Lewis structure of ' + q.n + '. ' + LW.say(q.m) + (shown ? ' ' + S + ' sigma bonds and ' + P + (P === 1 ? ' pi bond.' : ' pi bonds.') : ''));
      $('[data-o="s"]', root).textContent = sg; $('[data-o="p"]', root).textContent = pi;
    }
    $('[data-m]', root).onchange = e => { k = +e.target.value; sg = pi = 0; shown = false; tick(0); draw(); o.innerHTML = '<b>' + N(SP[k].f) + ', ' + SP[k].n + '.</b> Count the σ and π bonds.'; };
    $$('[data-d]', root).forEach(b => b.onclick = () => { if (b.dataset.d === 's') sg = Math.max(0, sg + +b.dataset.v); else pi = Math.max(0, pi + +b.dataset.v); shown = false; tick(1); draw(); });
    $('[data-c]', root).onclick = () => { const [S, P] = tally(SP[k].m), ok = S === sg && P === pi; shown = true; tick(0); tick(1); if (ok) done.add(k); tick(2, done.size === SP.length); draw(); o.innerHTML = ok ? '<b>Yes: ' + S + ' σ and ' + P + ' π.</b> Each bond line counts once as σ; the extra lines are π.' : '<b>Not yet: ' + S + ' σ and ' + P + ' π.</b> ' + (sg !== S ? 'Count every line between two atoms once for σ, including bonds to H.' : 'Each double bond adds one π, each triple bond adds two.'); };
    draw(); o.innerHTML = '<b>' + N('C2H4') + ', ethylene.</b> Count the σ and π bonds.'; return {};
  };

  /* ================= molecular orbital diagrams ================= */
  const MOA = ['σ_2s', 'σ*_2s', 'σ_2p', 'π_2p', 'π*_2p', 'σ*_2p'], MOB = ['σ_2s', 'σ*_2s', 'π_2p', 'σ_2p', 'π*_2p', 'σ*_2p'], MO1 = ['σ_1s', 'σ*_1s'];
  const DIA = [['H2', 2, MO1], ['He2', 4, MO1], ['Li2', 2, MOB, 267, 104.6], ['Be2', 4, MOB], ['B2', 6, MOB, 159, 288.7], ['C2', 8, MOB, 131, 627.6], ['N2', 10, MOB, 110, 941.4], ['O2', 12, MOA, 121, 498.7], ['F2', 14, MOA, 142, 156.9], ['Ne2', 16, MOA], ['H2^+', 1, MO1], ['He2^+', 3, MO1], ['N2^+', 9, MOB], ['O2^+', 11, MOA], ['O2^−', 13, MOA], ['O2^2−', 14, MOA]];
  Labs.mo = root => {
    let k = 7, e = 0, said = null; const done = new Set();
    side(root, SVG(1120, 640), proc(['<p>Choose a molecule or ion. How many valence electrons go in?</p><div class="row"><label>Species <select data-m>' + DIA.map((q, j) => '<option value="' + j + '">' + plain(q[0]) + '</option>').join('') + '</select></label></div>', '<p>Fill from the bottom: one electron per box before any pairs.</p><div class="row">' + btn('data-a', 'Add an electron') + btn('data-f', 'Fill all') + btn('data-x', 'Empty') + '</div>', '<p>Full? Predict, then see the bond order.</p><div class="row">' + btn('data-p="1"', 'Paramagnetic') + btn('data-p="0"', 'Diamagnetic') + '</div>']), 1);
    $('[data-m]', root).value = k; const s = $('svg', root), o = $('.out', root), tick = ticks(root);
    /* electrons in each box, filled one at a time */
    function fill(L, n) { const box = L.map(l => l[0] === 'π' ? [0, 0] : [0]); let left = n; for (let i = 0; i < L.length && left > 0; i++) { const b = box[i]; for (let pass = 0; pass < 2 && left > 0; pass++) for (let j = 0; j < b.length && left > 0; j++) if (b[j] === pass) { b[j]++; left--; } } return box; }
    function result(L, box) { let bo = 0, un = 0; L.forEach((l, i) => box[i].forEach(v => { bo += (l.includes('*') ? -v : v); if (v === 1) un++; })); return { bo: bo / 2, un }; }
    function draw() {
      const q = DIA[k], L = q[2], box = fill(L, e), full = e === q[1], r = result(L, box); let h = tx(30, 50, q[0], 44, fat) + tx(30, 90, e + ' of ' + q[1] + ' valence electrons placed', 26);
      const y0 = 580, dy = (y0 - 140) / (L.length - 1 || 1); L.forEach((l, i) => { const y = y0 - i * dy - 30, w = box[i].length; box[i].forEach((v, j) => h += OB.box(460 - (w * 70) / 2 + j * 70, y, 60, v)); h += tx(460 - (w * 70) / 2 - 20, y + 42, l, 30, 'text-anchor="end" ' + fat) + tx(460 + (w * 70) / 2 + 14, y + 40, l.includes('*') ? 'antibonding' : 'bonding', 22, ''); });
      h += '<path d="M150 ' + (y0 + 30) + 'V120" stroke="' + C.line + '" stroke-width="3"/><path d="M150 112l-12 22h24z" fill="' + C.line + '"/>' + '<text x="118" y="370" font-size="24" fill="' + C.ink + '" text-anchor="middle" transform="rotate(-90 118 370)">Energy</text>';
      if (full && said !== null) { h += tx(1090, 50, 'Bond order ' + (r.bo % 1 ? r.bo.toFixed(1) : r.bo), 36, 'text-anchor="end" ' + fat) + tx(1090, 90, r.un ? r.un + ' unpaired: paramagnetic' : 'all paired: diamagnetic', 26, 'text-anchor="end"'); if (q[3]) h += tx(1090, 130, 'Measured: ' + q[3] + ' pm, ' + q[4] + ' kJ/mol', 24, 'text-anchor="end"'); }
      s.innerHTML = h; s.setAttribute('aria-label', 'Molecular orbital diagram of ' + M.say(q[0]) + ', from lowest energy: ' + L.map((l, i) => M.say(l) + ': ' + box[i].map(v => ['empty', 'one electron', 'a pair'][v]).join(' and ')).join('; ') + '.' + (full && said !== null ? ' Bond order ' + r.bo + '. ' + (r.un ? r.un + ' unpaired electrons, paramagnetic.' : 'All electrons paired, diamagnetic.') : ''));
      $('[data-a]', root).disabled = $('[data-f]', root).disabled = full; $$('[data-p]', root).forEach(b => b.disabled = !full);
    }
    const reset = () => { e = 0; said = null; press($$('[data-p]', root), null); draw(); };
    $('[data-m]', root).onchange = ev => { k = +ev.target.value; tick(0); reset(); o.innerHTML = '<b>' + N(DIA[k][0]) + '.</b> ' + (DIA[k][2] === MO1 ? 'Only 1s orbitals take part.' : DIA[k][2] === MOA ? 'For O and F, σ2p lies below the π2p pair.' : 'For B, C and N, the π2p pair lies below σ2p.') + ' How many valence electrons?'; };
    $('[data-a]', root).onclick = () => { e++; tick(1); draw(); o.textContent = e === DIA[k][1] ? 'All ' + e + ' electrons placed. Predict the magnetism.' : e + ' placed.'; if (e === DIA[k][1]) $('[data-p="1"]', root).focus({ preventScroll: true }); };
    $('[data-f]', root).onclick = () => { e = DIA[k][1]; tick(1); draw(); o.textContent = 'All ' + e + ' electrons placed. Predict the magnetism.'; $('[data-p="1"]', root).focus({ preventScroll: true }); };
    $('[data-x]', root).onclick = reset;
    $$('[data-p]', root).forEach(b => b.onclick = () => { const q = DIA[k], r = result(q[2], fill(q[2], q[1])), pa = r.un > 0, ok = (+b.dataset.p === 1) === pa; said = +b.dataset.p; done.add(k); tick(0); tick(1); tick(2, done.size >= 3); press($$('[data-p]', root), b); draw();
      o.innerHTML = '<b>' + (ok ? 'Yes: ' : 'Not this time: ') + (pa ? 'paramagnetic' : 'diamagnetic') + '. Bond order ' + r.bo + '.</b> ' + (r.bo === 0 ? 'Bonding and antibonding electrons cancel: the molecule should not exist.' : q[0] === 'O2' ? 'Two unpaired π* electrons: liquid oxygen sticks to a magnet, which no Lewis structure explains.' : 'Bond order = (bonding − antibonding) ÷ 2.'); });
    draw(); o.innerHTML = '<b>' + N('O2') + '.</b> For O and F, σ2p lies below the π2p pair. How many valence electrons?'; return {};
  };

  /* ================= Chapter 7 data for the shared labs ================= */
  Labs.decks.kinds7 = [
    { n: 'Strongest force between molecules', proper: 1, bins: [['Dispersion only', 'nonpolar'], ['Dipole–dipole', 'polar, no H on N, O or F'], ['Hydrogen bonding', 'H on N, O or F']], c: [['Ne', 0, 'A single atom: dispersion only.'], ['I2', 0, 'Nonpolar, with many electrons.'], ['C6H14', 0, 'Hexane: carbon and hydrogen only.'], ['CO2', 0, 'Polar bonds, but they cancel.'], ['CH3Cl', 1, 'Polar, and no H on N, O or F.'], ['SO2', 1, 'Bent, so polar.'], ['HBr', 1, 'Polar; Br is not N, O or F.'], ['CH3CN', 1, 'Very polar (2.9 D), but its H atoms are on C.'], ['NH3', 2, 'H bonded to N.'], ['CH3OH', 2, 'H bonded to O.'], ['CH3NH2', 2, 'H bonded to N.'], ['H2O', 2, 'H bonded to O.']] },
    { n: 'Hybridization of the central atom', proper: 1, bins: [['sp', '2 domains'], ['sp2', '3 domains'], ['sp3', '4 domains'], ['sp3d or sp3d2', '5 or 6 domains']], c: [['BeCl2', 0, 'Two bonds, no lone pairs.'], ['C in C2H2', 0, 'A single bond and a triple bond: two domains.'], ['BF3', 1, 'Three bonds.'], ['SO3', 1, 'Three domains around S.'], ['C in C2H4', 1, 'A double bond and two single bonds: three domains.'], ['CH4', 2, 'Four bonds.'], ['NH3', 2, 'Three bonds and a lone pair.'], ['H2O', 2, 'Two bonds and two lone pairs.'], ['PF5', 3, 'Five domains: sp3d.'], ['SF6', 3, 'Six domains: sp3d2.'], ['XeF4', 3, 'Four bonds and two lone pairs: sp3d2.']] }];
  Labs.sets.board.ch7 = [
    ['Shapes', [['What is the shape of BF3?', 'Trigonal planar'], ['What is the bond angle in a tetrahedral molecule?', '109.5°'], ['NH3 has 4 electron domains. What is its molecular geometry?', 'Trigonal pyramidal'], ['In SF4, is the lone pair axial or equatorial?', 'Equatorial']]],
    ['Polarity', [['Is CCl4 polar?', 'No. Its four bond dipoles cancel.'], ['Is H2O polar?', 'Yes. It is bent.'], ['Can a molecule with polar bonds be nonpolar?', 'Yes, if the bond dipoles cancel'], ['Which is polar: BF3 or NH3?', 'NH3']]],
    ['Forces', [['Which force acts between all molecules?', 'Dispersion'], ['Which has the higher boiling point, F2 or I2?', 'I2, with more electrons'], ['What must a molecule have to hydrogen bond with itself?', 'H bonded to N, O or F'], ['Which force holds water around a Na^+ ion?', 'Ion–dipole']]],
    ['Hybrid orbitals', [['What is the hybridization of C in CH4?', 'sp^3'], ['How many hybrid orbitals does an sp^2 atom have?', 'Three'], ['How many π bonds are in a triple bond?', 'Two'], ['What is the hybridization of each C in C2H2?', 'sp']]],
    ['MO theory', [['What is the bond order of H2?', '1'], ['Why does He2 not exist?', 'Its bond order is 0.'], ['Is O2 paramagnetic or diamagnetic?', 'Paramagnetic'], ['What is the bond order of N2?', '3']]]];
})();
