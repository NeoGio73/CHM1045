/* Live labs for Chapter 11. They share their tools with labs.js.
   Every lab runs from ordinary buttons, menus, sliders and text boxes, every picture has a text description that changes with it,
   and all motion stops by itself within five seconds. R = 0.08206 L·atm/K·mol and 8.314 J/K·mol, as in the textbook;
   van der Waals constants follow its Table 11.5 and the vapor pressure of water its Table 11.6. */
(() => {
  const { M, N, $, $$, calm, C, shuffle, press, canvas, loop, proc, ticks, pw, side, SVG, range } = window.LabKit, Labs = window.Labs;
  const mid = 'text-anchor="middle"', end = 'text-anchor="end"', fat = 'style="font-weight:800"';
  const btn = (a, t, go) => '<button type="button"' + (go ? ' class="go"' : '') + ' ' + a + '>' + t + '</button>';
  const T = (x, y, s, z, o = '', fill = C.ink) => '<text x="' + x + '" y="' + y + '" font-size="' + z + '" font-weight="600" fill="' + fill + '" ' + o + '>' + pw(s, z) + '</text>';
  const num = (id, label, unit) => '<div class="row"><label for="' + id + '">' + label + '</label><input id="' + id + '" class="num" type="text" inputmode="decimal" autocomplete="off" spellcheck="false">' + (unit ? '<span class="unit">' + unit + '</span>' : '') + '</div>';
  const val = el => { const v = parseFloat(String(el.value).replace(/[−–]/g, '-').replace(/[,\s]/g, '')); return isFinite(v) ? v : NaN; };
  const close = (a, b, f) => Math.abs(a - b) <= Math.abs(b) * f;
  const ease = u => 1 - Math.pow(1 - Math.min(1, Math.max(0, u)), 3);
  const Rl = 0.08206, RJ = 8.314, cap = w => w[0].toUpperCase() + w.slice(1);
  const SUBS = '₀₁₂₃₄₅₆₇₈₉', plain = s => String(s).replace(/([A-Za-z)])(\d+)/g, (w, a, d) => a + [...d].map(c => SUBS[c]).join(''));
  const dots = (x0, y0, w, h, n, r, fill, seed = 1, shape = 'c') => { let s = ''; for (let i = 0; i < n; i++) { const fr = z => z - Math.floor(z), px = x0 + r + fr(Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453) * (w - 2 * r), py = y0 + r + fr(Math.sin(i * 39.3468 + seed * 11.135) * 24634.6345) * (h - 2 * r); s += shape === 's' ? '<rect x="' + (px - r).toFixed(1) + '" y="' + (py - r).toFixed(1) + '" width="' + 2 * r + '" height="' + 2 * r + '" fill="' + fill + '" stroke="' + C.navy + '" stroke-width="2"/>' : shape === 't' ? '<path d="M' + px.toFixed(1) + ' ' + (py - r * 1.2).toFixed(1) + 'l' + r * 1.1 + ' ' + r * 2 + 'h' + (-r * 2.2) + 'z" fill="' + fill + '" stroke="' + C.navy + '" stroke-width="2"/>' : '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="' + r + '" fill="' + fill + '"/>'; } return s; };

  /* ================= cover: gas particles bounce around a box ================= */
  Labs.cover11 = root => {
    const W = 1920, H = 1080, x = canvas(root, W, H), b = $('button', root.closest('.slide')); let t = 0;
    const box = [1120, 300, 1760, 900];
    const P = Array.from({ length: 46 }, (_, i) => { const a = i * 2.39996; return { x0: box[0] + 30 + ((i * 137) % 580), y0: box[1] + 30 + ((i * 89) % 540), vx: Math.cos(a) * (220 + (i % 5) * 70), vy: Math.sin(a) * (220 + (i % 5) * 70) }; });
    const pos = (p, tt) => { const L = box[2] - box[0] - 40, Hh = box[3] - box[1] - 40, fold = (v, m) => { v = ((v % (2 * m)) + 2 * m) % (2 * m); return v > m ? 2 * m - v : v; }; return [box[0] + 20 + fold(p.x0 - box[0] - 20 + p.vx * tt, L), box[1] + 20 + fold(p.y0 - box[1] - 20 + p.vy * tt, Hh)]; };
    function draw(tt) {
      x.clearRect(0, 0, W, H); x.lineWidth = 10; x.strokeStyle = '#fff'; x.strokeRect(box[0], box[1], box[2] - box[0], box[3] - box[1]);
      x.fillStyle = '#F1C400'; P.forEach(p => { const [px, py] = pos(p, tt); x.beginPath(); x.arc(px, py, 14, 0, 7); x.fill(); });
      if (tt > 2.2) { x.strokeStyle = 'rgba(255,255,255,.8)'; x.lineWidth = 6; P.forEach(p => { const [px, py] = pos(p, tt); if (px < box[0] + 40) { x.beginPath(); x.moveTo(box[0] - 10, py - 20); x.lineTo(box[0] - 30, py); x.lineTo(box[0] - 10, py + 20); x.stroke(); } if (px > box[2] - 40) { x.beginPath(); x.moveTo(box[2] + 10, py - 20); x.lineTo(box[2] + 30, py); x.lineTo(box[2] + 10, py + 20); x.stroke(); } }); }
      x.fillStyle = '#fff'; x.font = '700 56px Open Sans, Arial, sans-serif'; x.textAlign = 'center'; x.fillText(tt > 2.2 ? 'Collisions with the walls: pressure' : 'Fast, far apart, always moving', 1440, 220);
    }
    const stop = () => { l.off(); b.textContent = t > 4.6 ? 'Play motion again' : 'Play motion'; }, play = () => { if (t > 4.6) t = 0; l.on(); b.textContent = 'Pause motion'; };
    const l = loop(dt => { t += dt; draw(Math.min(t, 4.4)); if (t > 4.6) stop(); });
    b.onclick = () => l.live ? stop() : play(); draw(calm.matches ? 4.4 : 0); if (calm.matches) t = 5; b.textContent = 'Play motion';
    return { show() { if (!calm.matches && t === 0) play(); }, hide: stop };
  };

  /* ================= molecular speeds: the Maxwell distribution ================= */
  const GS = [['helium', 'He', 4.003], ['neon', 'Ne', 20.18], ['nitrogen', 'N2', 28.02], ['oxygen', 'O2', 32.00], ['carbon dioxide', 'CO2', 44.01], ['chlorine', 'Cl2', 70.90], ['xenon', 'Xe', 131.3]];
  Labs.speeds = root => {
    let a = 2, b = 5, TK = 300; const hit = new Set();
    const opts = sel => GS.map((g, j) => '<option value="' + j + '"' + (j === sel ? ' selected' : '') + '>' + g[0] + '</option>').join('');
    side(root, SVG(1120, 640), proc(['<p>Choose two gases.</p><div class="row"><label>Gas A <select data-a>' + opts(a) + '</select></label><label>Gas B <select data-b>' + opts(b) + '</select></label></div>',
      '<p>Change the temperature and watch the curves.</p>' + range('st', 'Temperature (K)', 100, 1000, 10, TK),
      '<p>Find a gas moving faster than 1000 m/s on average, and one slower than 300 m/s.</p>']), 1);
    const s = $('svg', root), o = $('.out', root), tick = ticks(root);
    const f = (v, Mk) => 4 * Math.PI * Math.pow(Mk / (2 * Math.PI * RJ * TK), 1.5) * v * v * Math.exp(-Mk * v * v / (2 * RJ * TK));
    const urms = Mk => Math.sqrt(3 * RJ * TK / Mk);
    function draw() {
      const X0 = 90, X1 = 1080, Y0 = 560, Y1 = 90, vmax = 2500, xs = v => X0 + v / vmax * (X1 - X0);
      const G = [[a, C.blue, 'A'], [b, C.pen, 'B']], peak = Math.max(...G.map(([k]) => { const Mk = GS[k][2] / 1000, vp = Math.sqrt(2 * RJ * TK / Mk); return f(vp, Mk); }));
      const ys = y => Y0 - y / (peak * 1.15) * (Y0 - Y1);
      let h = '<path d="M' + X0 + ' ' + Y1 + 'V' + Y0 + 'H' + X1 + '" fill="none" stroke="' + C.ink + '" stroke-width="3"/>';
      for (let v = 0; v <= vmax; v += 500) h += '<path d="M' + xs(v) + ' ' + Y0 + 'v10" stroke="' + C.ink + '" stroke-width="3"/>' + T(xs(v), Y0 + 36, String(v), 22, mid);
      h += T((X0 + X1) / 2, 630, 'molecular speed (m/s)', 24, mid + ' ' + fat) + T(40, 330, 'fraction of molecules', 22, mid + ' transform="rotate(-90 40 330)"');
      G.forEach(([k, c, l], gi) => { const Mk = GS[k][2] / 1000; let d = ''; for (let v = 0; v <= vmax; v += 10) d += (v ? 'L' : 'M') + xs(v).toFixed(1) + ' ' + ys(f(v, Mk)).toFixed(1); h += '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="6"' + (gi ? ' stroke-dasharray="16 8"' : '') + '/>';
        const u = urms(Mk); if (u < vmax) h += '<path d="M' + xs(u) + ' ' + Y0 + 'V' + (Y1 + 10) + '" stroke="' + c + '" stroke-width="2" stroke-dasharray="6 6"/>';
        h += T(1080, 60 + gi * 40, l + ': ' + GS[k][1] + ', u(rms) = ' + Math.round(u) + ' m/s', 26, end + ' ' + fat, c); });
      h += T(X0 + 10, 60, TK + ' K', 30, fat);
      s.innerHTML = h;
      const say = k => GS[k][0] + ', root-mean-square speed ' + Math.round(urms(GS[k][2] / 1000)) + ' meters per second';
      s.setAttribute('aria-label', 'Speed distributions at ' + TK + ' kelvins. Gas A, solid line: ' + say(a) + '. Gas B, dashed line: ' + say(b) + '. The lighter gas has the broader curve that peaks at a higher speed.');
      $('#stv', root).textContent = TK;
      [a, b].forEach(k => { const u = urms(GS[k][2] / 1000); if (u > 1000) hit.add('f'); if (u < 300) hit.add('s'); }); tick(2, hit.size === 2);
    }
    const msg = () => { const ua = urms(GS[a][2] / 1000), ub = urms(GS[b][2] / 1000); o.innerHTML = a === b ? 'Same gas, same curve.' : N(cap(GS[ua > ub ? a : b][0]) + ' is faster: √(' + GS[ua > ub ? b : a][2] + ' ÷ ' + GS[ua > ub ? a : b][2] + ') = ' + (Math.max(ua, ub) / Math.min(ua, ub)).toFixed(2) + ' times the speed.'); };
    $('[data-a]', root).onchange = e => { a = +e.target.value; tick(0); draw(); msg(); }; $('[data-b]', root).onchange = e => { b = +e.target.value; tick(0); draw(); msg(); };
    $('#st', root).oninput = e => { TK = +e.target.value; tick(1); draw(); o.textContent = 'Higher temperature: the curves spread out and shift to higher speeds.'; };
    draw(); msg(); return {};
  };

  /* ================= gas laws: a cylinder and a graph ================= */
  const LAW = [{ n: 'Boyle’s law: change P at constant T and n', x: 'P', y: 'V', k: 'PV' }, { n: 'Charles’s law: change T at constant P and n', x: 'T', y: 'V', k: 'V/T' }, { n: 'Avogadro’s law: change n at constant P and T', x: 'n', y: 'V', k: 'V/n' }, { n: 'Pressure and temperature: change T at constant V and n', x: 'T', y: 'P', k: 'P/T' }];
  const XR = { P: [0.5, 3, 0.05, 'pressure (atm)'], T: [150, 600, 5, 'temperature (K)'], n: [0.05, 0.3, 0.005, 'amount (mol)'] };
  Labs.gaslaws = root => {
    let L = 0, P = 1, TK = 300, n = 0.1, V = 2.462, pts = []; const V0 = 2.462, P0 = 1, doubled = new Set();
    side(root, SVG(1120, 640), proc(['<p>Choose a law. The gas starts at 1.00 atm, 300 K and 0.100 mol: 2.46 L.</p><div class="row"><label>Law <select data-l>' + LAW.map((q, j) => '<option value="' + j + '">' + q.n + '</option>').join('') + '</select></label></div>',
      '<p>Move the slider. Each stop adds a point to the graph.</p><div data-k></div>', '<p>Double the volume, or for the last law the pressure. Do it for two laws.</p>']), 1);
    const s = $('svg', root), o = $('.out', root), tick = ticks(root);
    const solve = () => { if (L === 3) P = n * Rl * TK / V; else V = n * Rl * TK / P; };
    function draw() {
      const q = LAW[L], yp = 560 - Math.min(4.9, V) / 5 * 420;
      let h = '<rect x="60" y="140" width="250" height="420" fill="' + C.mist + '"/><rect x="66" y="' + yp + '" width="238" height="' + (560 - yp) + '" fill="#D9ECFA"/>' + dots(70, yp + 6, 230, 548 - yp, Math.round(n * 120), 8, C.blue, 3);
      h += '<path d="M60 120V560H310V120" fill="none" stroke="' + C.navy + '" stroke-width="7"/><rect x="63" y="' + (yp - 24) + '" width="244" height="24" fill="#9AA8BC" stroke="' + C.navy + '" stroke-width="4"/>';
      if (L === 3) h += '<path d="M64 ' + (yp - 24) + 'H306" stroke="' + C.pen + '" stroke-width="6"/>' + T(185, yp - 40, 'piston locked', 20, mid, C.pen);
      h += T(30, 50, 'P = ' + P.toFixed(2) + ' atm', 26, fat) + T(30, 85, 'V = ' + V.toFixed(2) + ' L', 26, fat) + T(210, 50, 'T = ' + TK + ' K', 26, fat) + T(210, 85, 'n = ' + n.toFixed(3) + ' mol', 26, fat);
      const kv = { PV: P * V, 'V/T': V / TK, 'V/n': V / n, 'P/T': P / TK }[q.k], kd = q.k === 'V/T' || q.k === 'P/T' ? kv.toExponential(3).replace('e-', ' × 10^−').replace('e+', ' × 10^') : kv.toFixed(3);
      h += T(185, 610, q.k + ' = ' + kd, 26, mid + ' ' + fat, C.blue);
      const [lo, hi, , xl] = XR[q.x], ymax = q.y === 'V' ? 8 : 4, GX0 = 440, GX1 = 1080, GY0 = 560, GY1 = 120, gx = v => GX0 + (v - lo) / (hi - lo) * (GX1 - GX0), gy = v => GY0 - Math.min(v, ymax) / ymax * (GY0 - GY1);
      h += '<path d="M' + GX0 + ' ' + GY1 + 'V' + GY0 + 'H' + GX1 + '" fill="none" stroke="' + C.ink + '" stroke-width="3"/>' + T((GX0 + GX1) / 2, 625, xl, 22, mid + ' ' + fat) + T(GX0 - 50, 340, q.y === 'V' ? 'volume (L)' : 'pressure (atm)', 22, mid + ' transform="rotate(-90 ' + (GX0 - 50) + ' 340)"');
      [lo, (lo + hi) / 2, hi].forEach(v => { h += T(gx(v), GY0 + 30, String(+v.toFixed(3)), 20, mid); }); [0, ymax / 2, ymax].forEach(v => { h += T(GX0 - 10, gy(v) + 7, String(v), 20, end); });
      let d = ''; for (let i = 0; i <= 80; i++) { const xv = lo + (hi - lo) * i / 80, yv = q.x === 'P' ? n * Rl * TK / xv : q.x === 'T' ? (q.y === 'V' ? n * Rl * xv / P : n * Rl * xv / V) : xv * Rl * TK / P; d += (i ? 'L' : 'M') + gx(xv).toFixed(1) + ' ' + gy(yv).toFixed(1); }
      h += '<path d="' + d + '" fill="none" stroke="' + C.line + '" stroke-width="3" stroke-dasharray="10 8"/>';
      pts.forEach(([xv, yv]) => { h += '<circle cx="' + gx(xv).toFixed(1) + '" cy="' + gy(yv).toFixed(1) + '" r="9" fill="' + C.gold + '" stroke="' + C.navy + '" stroke-width="3"/>'; });
      const cx = { P, T: TK, n }[q.x], cy = q.y === 'V' ? V : P; h += '<circle cx="' + gx(cx).toFixed(1) + '" cy="' + gy(cy).toFixed(1) + '" r="13" fill="' + C.pen + '" stroke="' + C.navy + '" stroke-width="3"/>';
      s.innerHTML = h;
      s.setAttribute('aria-label', 'A gas in a cylinder with a piston' + (L === 3 ? ', locked in place' : '') + ', beside a graph of ' + (q.y === 'V' ? 'volume' : 'pressure') + ' against ' + xl.replace(/ \(.*\)/, '') + '. Now: ' + P.toFixed(2) + ' atmospheres, ' + V.toFixed(2) + ' liters, ' + TK + ' kelvins, ' + n.toFixed(3) + ' moles. ' + q.k.replace('/', ' over ') + ' = ' + M.say(kd) + '. ' + pts.length + ' points recorded.');
    }
    function load() { const q = LAW[L], [lo, hi, st] = XR[q.x]; P = P0; TK = 300; n = 0.1; V = V0; pts = [[{ P, T: TK, n }[q.x], q.y === 'V' ? V : P]];
      $('[data-k]', root).innerHTML = range('gx', { P: 'Pressure (atm)', T: 'Temperature (K)', n: 'Amount (mol)' }[q.x], lo, hi, st, { P, T: TK, n }[q.x]);
      $('#gxv', root).textContent = { P: P.toFixed(2), T: TK, n: n.toFixed(3) }[q.x];
      $('#gx', root).oninput = e => { const v = +e.target.value; if (q.x === 'P') P = v; else if (q.x === 'T') TK = v; else n = v; solve(); pts.push([v, q.y === 'V' ? V : P]); if (pts.length > 40) pts.shift(); $('#gxv', root).textContent = { P: P.toFixed(2), T: TK, n: n.toFixed(3) }[q.x]; tick(1); draw();
        const dbl = q.y === 'V' ? V / V0 : P / P0; if (Math.abs(dbl - 2) < 0.03) { doubled.add(L); tick(2, doubled.size >= 2); }
        o.innerHTML = (Math.abs(dbl - 2) < 0.03 ? '<b>Doubled.</b> ' : '') + N({ 0: 'Pressure up, volume down: PV stays ' + (P * V).toFixed(3) + ' L·atm.', 1: 'In kelvins, V/T stays the same: double T, double V.', 2: 'More gas, more volume: V/n stays ' + (V / n).toFixed(1) + ' L/mol.', 3: 'The piston cannot move, so the pressure rises with T: P/T stays constant.' }[L]); };
      draw(); }
    $('[data-l]', root).onchange = e => { L = +e.target.value; tick(0); tick(1, false); load(); o.textContent = 'Back to 1.00 atm, 300 K and 0.100 mol.'; };
    load(); o.textContent = 'Move the slider to change the pressure.'; return {};
  };

  /* ================= molar mass of a volatile liquid ================= */
  const LIQ = [['acetone', 'C3H6O', 58.08], ['methanol', 'CH3OH', 32.04], ['ethanol', 'C2H5OH', 46.07], ['hexane', 'C6H14', 86.18], ['dichloromethane', 'CH2Cl2', 84.93], ['2-propanol', 'C3H8O', 60.10]];
  Labs.dumas = root => {
    let k = 0, Vf = 150, Pb = 755, Tb = 99.8, m0 = 70, m1 = 70.3, u = 0, done = false, l = null; const found = new Set();
    side(root, SVG(1120, 640), proc(['<p>Get an unknown liquid. A few milliliters go into a weighed flask with a pinhole cap.</p><div class="row">' + btn('data-g', 'New unknown') + '</div>',
      '<p>Heat the flask in boiling water until the liquid is all vapor, then cool it and weigh it again.</p><div class="row">' + btn('data-h', 'Heat, cool and weigh', 1) + '</div>',
      '<p>Find the molar mass and name the liquid. Identify two.</p>' + num('dm', 'Molar mass', 'g/mol') + '<div class="row"><label>Liquid <select data-n><option value="">choose</option>' + LIQ.map((x, j) => '<option value="' + j + '">' + x[0] + '</option>').join('') + '</select></label>' + btn('data-c', 'Check', 1) + '</div>']), 1);
    const s = $('svg', root), o = $('.out', root), tick = ticks(root);
    function draw() {
      const liq = done ? 0 : 1 - ease(u);
      let h = '<rect x="80" y="330" width="420" height="250" rx="12" fill="#D9ECFA" stroke="' + C.navy + '" stroke-width="5"/>';
      if (u > 0 && !done) for (let i = 0; i < 9; i++) h += '<circle cx="' + (110 + (i * 47) % 360) + '" cy="' + (560 - ((i * 53 + u * 600) % 200)) + '" r="8" fill="#fff" stroke="' + C.line + '" stroke-width="2"/>';
      h += '<path d="M250 160V240L180 470Q170 520 220 520H380Q430 520 420 470L350 240V160Z" fill="rgba(255,255,255,.7)" stroke="' + C.navy + '" stroke-width="5"/><rect x="240" y="140" width="120" height="24" rx="4" fill="#C3CCD8" stroke="' + C.navy + '" stroke-width="3"/>' + T(300, 130, 'pinhole cap', 20, mid);
      if (liq > 0.01) h += '<path d="M' + (200 - 10 * liq) + ' ' + (515 - 40 * liq) + 'H' + (400 + 10 * liq) + 'L405 505Q410 520 380 520H220Q190 520 195 505Z" fill="#B68AD6" stroke="' + C.navy + '" stroke-width="2"/>';
      h += T(290, 610, done ? 'flask full of vapor, then condensed' : u > 0 ? 'boiling water bath' : 'liquid in the flask', 22, mid + ' ' + fat);
      const X = 560; h += T(X, 70, 'Flask volume: ' + Vf.toFixed(1) + ' mL', 28, fat) + T(X, 115, 'Bath: ' + Tb.toFixed(1) + ' °C', 28, fat) + T(X, 160, 'Barometer: ' + Pb + ' mmHg', 28, fat) + T(X, 230, 'Empty flask and cap: ' + m0.toFixed(3) + ' g', 26);
      if (done) h += T(X, 275, 'After heating and cooling: ' + m1.toFixed(3) + ' g', 26) + T(X, 330, 'Mass of vapor: ' + (m1 - m0).toFixed(3) + ' g', 28, fat, C.blue) + T(X, 400, 'ℳ = mRT ÷ PV', 30, fat);
      s.innerHTML = h;
      s.setAttribute('aria-label', 'A ' + Vf.toFixed(1) + ' milliliter flask with a pinhole cap' + (done ? ' that was heated in a ' + Tb.toFixed(1) + ' degree Celsius water bath until its liquid became vapor filling the flask, then cooled. Empty flask ' + m0.toFixed(3) + ' grams; afterward ' + m1.toFixed(3) + ' grams. Barometric pressure ' + Pb + ' millimeters of mercury.' : u > 0 ? ' in boiling water; the liquid is evaporating.' : ' holding a few milliliters of an unknown liquid. Empty flask ' + m0.toFixed(3) + ' grams.'));
    }
    function fresh() { k = Math.floor(Math.random() * LIQ.length); Vf = [125.4, 142.8, 156.0, 250.3][Math.floor(Math.random() * 4)]; Pb = 742 + Math.floor(Math.random() * 28); Tb = Math.round((100 - (760 - Pb) / 27.2) * 10) / 10; m0 = Math.round((68 + Math.random() * 12) * 1000) / 1000;
      const mv = (Pb / 760) * (Vf / 1000) * LIQ[k][2] / (Rl * (Tb + 273.15)); m1 = Math.round((m0 + mv) * 1000) / 1000; done = false; u = 0; if (l) l.off(); $('#dm', root).value = ''; $('[data-n]', root).value = ''; tick(1, false); draw(); }
    $('[data-g]', root).onclick = () => { fresh(); tick(0); o.textContent = 'A new unknown liquid in a ' + Vf.toFixed(1) + ' mL flask.'; };
    $('[data-h]', root).onclick = () => { if (done) return; tick(1); const fin = () => { done = true; u = 1; draw(); o.innerHTML = N('Mass of vapor: ' + (m1 - m0).toFixed(3) + ' g.') + ' The vapor filled the flask at the bath’s temperature and the room’s pressure.'; };
      if (calm.matches) return fin(); let t = 0; l = loop(dt => { t += dt; u = t / 3; draw(); if (t > 3) { l.off(); fin(); } }); l.on(); o.textContent = 'Heating.'; };
    $('[data-c]', root).onclick = () => { if (!done) { o.textContent = 'Heat the flask first.'; return; }
      const mc = (m1 - m0) * Rl * (Tb + 273.15) / ((Pb / 760) * (Vf / 1000)), v = val($('#dm', root)), pick = $('[data-n]', root).value;
      if (!isFinite(v)) { o.textContent = 'Type the molar mass as a number of grams per mole.'; return; }
      if (!close(v, mc, 0.03)) { o.innerHTML = '<b>Not quite.</b> ' + N('Use P in atm (' + Pb + ' mmHg ÷ 760), V in liters (' + (Vf / 1000).toFixed(4) + ' L), and T in kelvins (' + (Tb + 273.15).toFixed(2) + ' K).'); return; }
      if (pick === '' || +pick !== k) { o.innerHTML = '<b>' + N('Your molar mass is right: ' + M.sig(mc, 3) + ' g/mol.') + '</b> Which liquid has that molar mass?'; return; }
      found.add(k); tick(2, found.size >= 2); o.innerHTML = '<b>' + N('Yes: ' + M.sig(mc, 3) + ' g/mol, ' + LIQ[k][0] + ', ' + LIQ[k][1] + '.') + '</b> ' + N('Its formula gives ' + LIQ[k][2] + ' g/mol.'); };
    fresh(); o.textContent = 'A few milliliters of an unknown liquid sit in the flask.'; return { hide() { if (l && l.live) { l.off(); done = true; u = 1; draw(); } } };
  };

  /* ================= real gases: van der Waals ================= */
  const VW = [['helium', 'He', 0.034, 0.0237], ['hydrogen', 'H2', 0.244, 0.0266], ['nitrogen', 'N2', 1.39, 0.0391], ['oxygen', 'O2', 1.36, 0.0318], ['methane', 'CH4', 2.25, 0.0428], ['carbon dioxide', 'CO2', 3.59, 0.0427]];
  Labs.realgas = root => {
    let g = 5, TK = 320, Pp = 50; const hit = new Set();
    side(root, SVG(1120, 640), proc(['<p>Choose a gas: 1.00 mol of it.</p><div class="row"><label>Gas <select data-g>' + VW.map((x, j) => '<option value="' + j + '"' + (j === g ? ' selected' : '') + '>' + x[0] + '</option>').join('') + '</select></label></div>',
      '<p>Set the temperature and the pressure.</p><div class="pair"><div>' + range('rt', 'Temperature (K)', 320, 800, 10, TK) + '</div><div>' + range('rp', 'Pressure (atm)', 1, 400, 1, Pp) + '</div></div>',
      '<p>Find a case where the real volume is more than 10% off the ideal volume, and one within 1%.</p>']), 1);
    const s = $('svg', root), o = $('.out', root), tick = ticks(root);
    const Pv = (V, a, b) => Rl * TK / (V - b) - a / (V * V);
    const Vreal = (P, a, b) => { let lo = b * 1.0001, hi = 200; for (let i = 0; i < 80; i++) { const m = Math.sqrt(lo * hi); if (Pv(m, a, b) > P) lo = m; else hi = m; } return Math.sqrt(lo * hi); };
    function draw() {
      const [nm, f, a, b] = VW[g], X0 = 110, X1 = 1080, Y0 = 560, Y1 = 110, px = P => X0 + P / 400 * (X1 - X0), zy = Z => Y0 - (Z - 0.2) / 1.6 * (Y0 - Y1);
      let h = '<path d="M' + X0 + ' ' + Y1 + 'V' + Y0 + 'H' + X1 + '" fill="none" stroke="' + C.ink + '" stroke-width="3"/>';
      [0, 100, 200, 300, 400].forEach(P => { h += T(px(P), Y0 + 32, String(P), 22, mid); }); [0.2, 0.6, 1.0, 1.4, 1.8].forEach(Z => { h += T(X0 - 12, zy(Z) + 8, Z.toFixed(1), 22, end); });
      h += T((X0 + X1) / 2, 625, 'pressure (atm)', 24, mid + ' ' + fat) + T(40, 335, 'PV ÷ nRT', 24, mid + ' ' + fat + ' transform="rotate(-90 40 335)"');
      h += '<path d="M' + X0 + ' ' + zy(1) + 'H' + X1 + '" stroke="' + C.line + '" stroke-width="4" stroke-dasharray="12 8"/>' + T(X1, zy(1) - 12, 'ideal gas', 22, end + ' ' + fat, C.line);
      let d = ''; for (let i = 0; i <= 100; i++) { const P = 1 + 399 * i / 100, V = Vreal(P, a, b), Z = P * V / (Rl * TK); d += (i ? 'L' : 'M') + px(P).toFixed(1) + ' ' + zy(Math.max(0.2, Math.min(1.8, Z))).toFixed(1); }
      h += '<path d="' + d + '" fill="none" stroke="' + C.blue + '" stroke-width="6"/>';
      const V = Vreal(Pp, a, b), Vi = Rl * TK / Pp, Z = Pp * V / (Rl * TK);
      h += '<circle cx="' + px(Pp).toFixed(1) + '" cy="' + zy(Math.max(0.2, Math.min(1.8, Z))).toFixed(1) + '" r="13" fill="' + C.pen + '" stroke="' + C.navy + '" stroke-width="3"/>';
      h += T(X0 + 20, 50, nm + ', ' + TK + ' K, ' + Pp + ' atm', 28, fat) + T(X0 + 20, 92, 'ideal V = ' + (Vi * 1000 >= 1000 ? Vi.toFixed(3) + ' L' : (Vi * 1000).toFixed(1) + ' mL') + ';  real V = ' + (V * 1000 >= 1000 ? V.toFixed(3) + ' L' : (V * 1000).toFixed(1) + ' mL') + ';  PV ÷ nRT = ' + Z.toFixed(3), 24, fat, C.blue);
      s.innerHTML = h;
      s.setAttribute('aria-label', 'A graph of PV over nRT against pressure for 1.00 mole of ' + nm + ' at ' + TK + ' kelvins, with a dashed line at 1 for an ideal gas. At ' + Pp + ' atmospheres the ideal volume is ' + M.say(M.sig(Vi, 3) + ' L') + ' and the van der Waals volume is ' + M.say(M.sig(V, 3) + ' L') + '; the ratio is ' + Z.toFixed(3) + '.');
      $('#rtv', root).textContent = TK; $('#rpv', root).textContent = Pp;
      const dev = Math.abs(V / Vi - 1); if (dev > 0.1) hit.add('big'); if (dev < 0.01) hit.add('small'); tick(2, hit.size === 2);
      o.innerHTML = Z < 0.995 ? 'Below the line: attractions pull the molecules together, so the gas takes up less room than an ideal gas.' : Z > 1.005 ? 'Above the line: the molecules’ own volume matters, so the gas takes up more room than an ideal gas.' : 'On the line: this gas behaves almost ideally here.';
    }
    $('[data-g]', root).onchange = e => { g = +e.target.value; tick(0); draw(); };
    $('#rt', root).oninput = e => { TK = +e.target.value; tick(1); draw(); }; $('#rp', root).oninput = e => { Pp = +e.target.value; tick(1); draw(); };
    draw(); return {};
  };

  /* ================= Dalton's law: a mixture in a box ================= */
  const MIX = [['N2', 'nitrogen', C.blue, 'c'], ['O2', 'oxygen', C.pen, 's'], ['Ar', 'argon', '#E6A700', 't']];
  Labs.dalton = root => {
    let nn = [0.2, 0.1, 0], TK = 298; const Vb = 10.0, did = new Set();
    side(root, SVG(1120, 640), proc(['<p>Put gases into the 10.0 L box.</p><div class="pair">' + MIX.map(([f, n], i) => '<div>' + range('dn' + i, cap(n) + ' (mol)', 0, 0.4, 0.01, nn[i]) + '</div>').join('') + '</div>',
      '<p>Change the temperature.</p>' + range('dt', 'Temperature (K)', 250, 400, 1, TK),
      '<p>Make oxygen’s partial pressure 0.21 atm at a total of 1.00 atm, like air.</p>']), 1);
    const s = $('svg', root), o = $('.out', root), tick = ticks(root);
    function draw() {
      const p = nn.map(x => x * Rl * TK / Vb), Pt = p.reduce((a, b) => a + b, 0), nt = nn.reduce((a, b) => a + b, 0);
      let h = '<rect x="40" y="80" width="460" height="460" fill="' + C.mist + '" stroke="' + C.navy + '" stroke-width="7"/>';
      MIX.forEach(([f, n, c, sh], i) => { h += dots(50, 90, 440, 440, Math.round(nn[i] * 100), 10, c, i * 7 + 2, sh); });
      h += T(270, 590, '10.0 L at ' + TK + ' K', 26, mid + ' ' + fat);
      const B0 = 560, k = 380 / 1.5, x = 640; let y = B0;
      p.forEach((pp, i) => { const hh = Math.min(pp, 1.5) * k; if (hh > 0.5) h += '<rect x="' + x + '" y="' + (y - hh).toFixed(1) + '" width="140" height="' + hh.toFixed(1) + '" fill="' + MIX[i][2] + '" stroke="' + C.navy + '" stroke-width="3"/>'; y -= hh; });
      h += '<path d="M600 ' + B0 + 'H820M620 ' + (B0 - k) + 'H800" stroke="' + C.ink + '" stroke-width="3"/>' + T(610, B0 - k + 7, '1 atm', 20, end) + T(710, Math.max(70, y - 14), 'total ' + Pt.toFixed(3) + ' atm', 24, mid + ' ' + fat);
      MIX.forEach(([f, n, c], i) => { const yy = 200 + i * 90; h += '<rect x="850" y="' + (yy - 22) + '" width="26" height="26" fill="' + c + '" stroke="' + C.navy + '" stroke-width="2"/>' + T(888, yy, f + ': ' + p[i].toFixed(3) + ' atm', 26, fat) + T(888, yy + 34, 'χ = ' + (nt ? (nn[i] / nt).toFixed(3) : '0'), 22); });
      s.innerHTML = h;
      s.setAttribute('aria-label', 'A 10.0 liter box at ' + TK + ' kelvins holding ' + MIX.map(([f, n], i) => nn[i].toFixed(2) + ' moles of ' + n).join(', ') + '. Partial pressures: ' + MIX.map(([f, n], i) => n + ' ' + p[i].toFixed(3)).join(', ') + ' atmospheres; total ' + Pt.toFixed(3) + ' atmospheres. Stacked bars add the partial pressures.');
      MIX.forEach((m, i) => { $('#dn' + i + 'v', root).textContent = nn[i].toFixed(2); }); $('#dtv', root).textContent = TK;
      if (Math.abs(p[1] - 0.21) <= 0.015 && Math.abs(Pt - 1) <= 0.03) { tick(2); o.innerHTML = '<b>Like air:</b> ' + N('P_O2 = ' + p[1].toFixed(2) + ' atm, a mole fraction of ' + (nn[1] / nt).toFixed(2) + '.'); }
      else o.innerHTML = N('P_total = ' + MIX.map(([f], i) => 'P_' + f).join(' + ') + ' = ' + Pt.toFixed(3) + ' atm.') + ' Each gas pushes as if it were alone.';
    }
    MIX.forEach((m, i) => { $('#dn' + i, root).oninput = e => { nn[i] = +e.target.value; tick(0); draw(); }; });
    $('#dt', root).oninput = e => { TK = +e.target.value; tick(1); draw(); };
    draw(); return {};
  };

  /* ================= collecting hydrogen over water ================= */
  const VP = { 20: 17.5, 25: 23.8, 30: 31.9 };
  Labs.overwater = root => {
    let mg = 0.035, TC = 25, Pb = 760, Vml = 35, u = 0, done = false, l = null; const ok = new Set();
    side(root, SVG(1120, 640), proc(['<p>Get a strip of magnesium.</p><div class="row">' + btn('data-g', 'New strip') + '</div>',
      '<p>Let it react and collect the hydrogen over water.</p><div class="row">' + btn('data-r', 'React', 1) + '</div>',
      '<p>Find the mass of magnesium that reacted. Do two strips.</p>' + num('wm', 'Mass of Mg', 'g') + '<div class="row">' + btn('data-c', 'Check', 1) + '</div>']), 1);
    const s = $('svg', root), o = $('.out', root), tick = ticks(root);
    function draw() {
      const g = done ? Vml : Vml * ease(u), gy = 120 + g * 6;
      let h = '<rect x="60" y="380" width="460" height="200" rx="10" fill="#D9ECFA" stroke="' + C.navy + '" stroke-width="5"/>';
      h += '<rect x="220" y="100" width="120" height="430" fill="#D9ECFA"/><rect x="220" y="100" width="120" height="' + (gy - 100).toFixed(1) + '" fill="#fff"/><path d="M220 530V100H340V530" fill="none" stroke="' + C.navy + '" stroke-width="5"/>';
      for (let m = 0; m <= 50; m += 5) { const y = 120 + m * 6; h += '<path d="M220 ' + y + 'h' + (m % 10 ? 14 : 26) + '" stroke="' + C.navy + '" stroke-width="2"/>' + (m % 10 ? '' : T(214, y + 7, String(m), 18, end)); }
      h += '<path d="M220 ' + gy.toFixed(1) + 'H340" stroke="' + C.navy + '" stroke-width="3"/>' + T(360, 90, 'mL', 20);
      if (!done) h += '<rect x="255" y="' + (500 - 30 * (1 - ease(u))).toFixed(0) + '" width="50" height="' + (8 + 22 * (1 - ease(u))).toFixed(0) + '" fill="#9AA8BC" stroke="' + C.navy + '" stroke-width="2"/>';
      if (u > 0 && !done) for (let i = 0; i < 7; i++) h += '<circle cx="' + (250 + (i * 23) % 60) + '" cy="' + (500 - ((i * 61 + u * 700) % 330)) + '" r="6" fill="#fff" stroke="' + C.line + '" stroke-width="2"/>';
      const X = 580; h += T(X, 600, 'Mg(s) + 2HCl(aq) → MgCl2(aq) + H2(g)', 22, fat) + T(X, 70, 'Magnesium: a strip of unknown mass', 26, fat) + T(X, 120, 'Water temperature: ' + TC.toFixed(1) + ' °C', 26, fat) + T(X, 165, 'Barometer: ' + Pb + ' torr', 26, fat);
      if (done) h += T(X, 235, 'Gas collected: ' + Vml.toFixed(1) + ' mL', 28, fat, C.blue) + T(X, 300, 'The gas is H₂ plus water vapor:', 24) + T(X, 340, 'P_total = P_H2 + P_H2O', 26, fat) + T(X, 400, 'Vapor pressure of water, Table 11.6:', 22) + T(X, 432, '20 °C: 17.5 torr   25 °C: 23.8 torr', 22) + T(X, 462, '30 °C: 31.9 torr', 22);
      s.innerHTML = h;
      s.setAttribute('aria-label', 'An inverted graduated tube in a water bath at ' + TC.toFixed(1) + ' degrees Celsius. ' + (done ? 'A strip of magnesium reacted with acid, and ' + Vml.toFixed(1) + ' milliliters of gas collected over the water. Barometric pressure ' + Pb + ' torr.' : u > 0 ? 'Hydrogen bubbles rise into the tube.' : 'A strip of magnesium waits at the bottom.'));
    }
    function fresh() { mg = Math.round((0.025 + Math.random() * 0.02) * 10000) / 10000; TC = [20, 25, 30][Math.floor(Math.random() * 3)]; Pb = 745 + Math.floor(Math.random() * 25); const nH = mg / 24.31, PH = (Pb - VP[TC]) / 760; Vml = Math.round(nH * Rl * (TC + 273.15) / PH * 10000) / 10; done = false; u = 0; if (l) l.off(); $('#wm', root).value = ''; tick(1, false); draw(); }
    $('[data-g]', root).onclick = () => { fresh(); tick(0); o.textContent = 'A new strip of magnesium.'; };
    $('[data-r]', root).onclick = () => { if (done) return; tick(1); const fin = () => { done = true; u = 1; draw(); o.innerHTML = N(Vml.toFixed(1) + ' mL of gas at ' + TC.toFixed(1) + ' °C and ' + Pb + ' torr.') + ' Not all of that pressure is hydrogen.'; };
      if (calm.matches) return fin(); let t = 0; l = loop(dt => { t += dt; u = t / 3.5; draw(); if (t > 3.5) { l.off(); fin(); } }); l.on(); o.textContent = 'Reacting.'; };
    $('[data-c]', root).onclick = () => { if (!done) { o.textContent = 'Let the magnesium react first.'; return; }
      const PH = (Pb - VP[TC]) / 760, nH = PH * (Vml / 1000) / (Rl * (TC + 273.15)), mc = nH * 24.31, wrongV = (Pb / 760) * (Vml / 1000) / (Rl * (TC + 273.15)) * 24.31, v = val($('#wm', root));
      if (!isFinite(v)) { o.textContent = 'Type the mass in grams, such as 0.03.'; return; }
      if (close(v, mc, 0.02)) { ok.add(mg); tick(2, ok.size >= 2); o.innerHTML = '<b>' + N('Yes: ' + M.sig(mc, 3) + ' g Mg.') + '</b> ' + N('P_H2 = ' + Pb + ' − ' + VP[TC] + ' = ' + (Pb - VP[TC]).toFixed(1) + ' torr, so n = ' + M.sig(nH, 3) + ' mol H2.'); return; }
      o.innerHTML = close(v, wrongV, 0.01) ? '<b>Almost.</b> Subtract the vapor pressure of water first: the hydrogen’s own pressure is less than the barometer’s.' : '<b>Not quite.</b> ' + N('Find P_H2, then n = PV ÷ RT, then 1 mol Mg per mol H2 and 24.31 g/mol.'); };
    fresh(); o.textContent = 'A strip of magnesium waits under the tube.'; return { hide() { if (l && l.live) { l.off(); done = true; u = 1; draw(); } } };
  };

  /* ================= review: sorting cards and the showdown ================= */
  Labs.decks.kinds11 = [
    { n: 'Which gas law?', bins: [['Boyle', 'P and V'], ['Charles', 'V and T'], ['Avogadro', 'V and n']], proper: 1, c: [['A balloon shrinks in a freezer', 1, 'Lower temperature, smaller volume, at constant pressure.'], ['You push the plunger of a sealed syringe', 0, 'Smaller volume, higher pressure, at constant temperature.'], ['You blow more air into a balloon', 2, 'More moles, more volume.'], ['A diver’s exhaled bubbles grow as they rise', 0, 'The water pressure falls as the bubbles rise.'], ['A bag of chips puffs up on a mountain', 0, 'The outside pressure is lower up high.'], ['A hot-air balloon swells as the burner fires', 1, 'Hotter air takes up more room.'], ['A basketball left in a cold car goes soft', 1, 'Cooler air inside takes up less room.'], ['Two equal balloons at the same T and P hold the same number of molecules', 2, 'Equal volumes, equal moles.']] },
    { n: 'Close to ideal?', bins: [['Close to ideal', 'low P, high T'], ['Far from ideal', 'high P or low T']], c: [['Helium at 25 °C and 1 atm', 0, 'Tiny, barely attracted atoms at low pressure.'], ['Carbon dioxide at 50 atm', 1, 'High pressure: molecular volume and attractions matter.'], ['Nitrogen in the air you breathe', 0, 'Low pressure, well above its boiling point.'], ['Ammonia just above its boiling point', 1, 'Near condensation, attractions are strong.'], ['Hydrogen in a weather balloon', 0, 'Low pressure and small molecules.'], ['Gas in a scuba tank at 200 atm', 1, 'At high pressure the molecules’ own volume matters.'], ['Water vapor at 105 °C', 1, 'Just above the boiling point, with hydrogen bonds pulling molecules together.'], ['Argon in a light bulb at low pressure', 0, 'Low pressure: an ideal gas.']] }];
  Labs.sets.board.ch11 = [
    ['Kinetic theory', [['Do ideal gas molecules attract each other?', 'No'], ['Average kinetic energy is proportional to…?', 'The absolute temperature'], ['Lighter gases move…?', 'Faster'], ['The escape of a gas through a tiny hole?', 'Effusion']]],
    ['Pressure', [['1 atm in mmHg?', '760 mmHg'], ['SI unit of pressure?', 'The pascal'], ['1 atm in pascals?', '101,325 Pa'], ['What measures atmospheric pressure?', 'A barometer']]],
    ['Gas laws', [['Double P at constant T: V…?', 'Halves'], ['Temperatures in gas laws must be in…?', 'Kelvins'], ['Equal volumes at the same T and P hold…?', 'Equal numbers of molecules'], ['Absolute zero in °C?', '−273.15 °C']]],
    ['Ideal gas', [['The ideal gas equation?', 'PV = nRT'], ['R in L·atm/K·mol?', '0.08206'], ['Volume of 1 mol at STP?', '22.41 L'], ['Real gases deviate most at…?', 'High pressure and low temperature']]],
    ['Mixtures and reactions', [['P(total) for 0.3 atm N2 and 0.2 atm O2?', '0.5 atm'], ['Mole fraction of O2 in air?', 'About 0.21'], ['Gas collected over water also holds…?', 'Water vapor'], ['Liters of O2 at STP to burn 1 mol CH4?', '44.8 L']]]];
})();
