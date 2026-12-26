/* Live labs for Chapter 10. They share their tools with labs.js.
   Every lab runs from ordinary buttons, menus, sliders and text boxes, every picture has a text description that changes with it,
   and all motion stops by itself within five seconds. Specific heats follow the textbook's Table 10.2, bond enthalpies its Table 10.4,
   standard enthalpies of formation its Appendix 2, ionization energies its Figure 4.12 and electron affinities its Figure 4.14. */
(() => {
  const { M, N, $, $$, calm, C, shuffle, press, canvas, loop, proc, ticks, pw, side, SVG, range } = window.LabKit, Labs = window.Labs;
  const mid = 'text-anchor="middle"', end = 'text-anchor="end"', fat = 'style="font-weight:800"';
  const btn = (a, t, go) => '<button type="button"' + (go ? ' class="go"' : '') + ' ' + a + '>' + t + '</button>';
  const T = (x, y, s, z, o = '', fill = C.ink) => '<text x="' + x + '" y="' + y + '" font-size="' + z + '" font-weight="600" fill="' + fill + '" ' + o + '>' + pw(s, z) + '</text>';
  const num = (id, label, unit) => '<div class="row"><label for="' + id + '">' + label + '</label><input id="' + id + '" class="num" type="text" inputmode="decimal" autocomplete="off" spellcheck="false">' + (unit ? '<span class="unit">' + unit + '</span>' : '') + '</div>';
  const val = el => { const v = parseFloat(String(el.value).replace(/[−–]/g, '-').replace(/[,\s]/g, '')); return isFinite(v) ? v : NaN; };
  const sg = (v, d = 1) => (v < 0 ? '−' : '') + Math.abs(v).toFixed(d);
  const sgn = (v, d = 1) => (Math.abs(v) < Math.pow(10, -d) / 2 ? '' : v > 0 ? '+' : '−') + Math.abs(v).toFixed(d);
  const arrowV = (x, y1, y2, c, w = 8) => { const hd = y2 > y1 ? -18 : 18; return Math.abs(y2 - y1) < 20 ? '' : '<path d="M' + x + ' ' + y1 + 'V' + (y2 + hd) + '" stroke="' + c + '" stroke-width="' + w + '"/><path d="M' + x + ' ' + y2 + 'l-16 ' + hd + 'h32z" fill="' + c + '"/>'; };
  const close = (a, b, f) => Math.abs(a - b) <= Math.abs(b) * f;
  const ease = u => 1 - Math.pow(1 - Math.min(1, Math.max(0, u)), 3);

  /* ================= cover: a flame warms a beaker of water ================= */
  Labs.cover10 = root => {
    const W = 1920, H = 1080, x = canvas(root, W, H), b = $('button', root.closest('.slide')); let t = 0;
    function draw(tt) {
      const u = ease(tt / 4.2);
      x.clearRect(0, 0, W, H);
      x.fillStyle = 'rgba(' + Math.round(108 + 120 * u) + ',' + Math.round(172 - 40 * u) + ',' + Math.round(228 - 130 * u) + ',.45)'; x.fillRect(1186, 420, 428, 374);
      x.lineWidth = 10; x.strokeStyle = '#fff'; x.beginPath(); x.moveTo(1180, 300); x.lineTo(1180, 760); x.quadraticCurveTo(1180, 800, 1220, 800); x.lineTo(1580, 800); x.quadraticCurveTo(1620, 800, 1620, 760); x.lineTo(1620, 300); x.stroke();
      x.fillStyle = '#fff'; x.fillRect(1686, 250, 32, 500); x.beginPath(); x.arc(1702, 772, 34, 0, 7); x.fill();
      x.fillStyle = '#D0453A'; const top = 700 - 360 * u; x.fillRect(1693, top, 18, 772 - top); x.beginPath(); x.arc(1702, 772, 26, 0, 7); x.fill();
      x.fillStyle = '#fff'; x.font = '700 52px Open Sans, Arial, sans-serif'; x.textAlign = 'left'; x.fillText(Math.round(22 + 58 * u) + ' °C', 1750, top + 18);
      x.fillStyle = '#C3CCD8'; x.fillRect(1330, 960, 140, 40); x.fillRect(1385, 900, 30, 60);
      for (let k = 0; k < 3; k++) {
        const f = 1 + 0.08 * Math.sin(tt * 9 + k * 2), hgt = (95 - k * 26) * f, wd = 46 - k * 12;
        x.fillStyle = ['#F1C400', '#F59E0B', '#fff'][k]; x.beginPath(); x.moveTo(1400, 895 - hgt); x.quadraticCurveTo(1400 + wd, 880 - hgt / 3, 1400, 895); x.quadraticCurveTo(1400 - wd, 880 - hgt / 3, 1400, 895 - hgt); x.fill();
      }
      x.strokeStyle = '#F1C400'; x.lineWidth = 6;
      [1300, 1400, 1500].forEach((cx, i) => { const y0 = 790 - ((tt * 120 + i * 60) % 260); x.beginPath(); for (let k = 0; k <= 20; k++) { const yy = y0 - k * 5; x.lineTo(cx + 10 * Math.sin(k / 2 + tt * 4), yy); } x.stroke(); });
      x.fillStyle = '#fff'; x.font = '700 56px Open Sans, Arial, sans-serif'; x.textAlign = 'center'; x.fillText(tt > 2.2 ? 'The surroundings warm up' : 'Heat leaves the burning gas', 1440, 220);
    }
    const stop = () => { l.off(); b.textContent = t > 4.6 ? 'Play motion again' : 'Play motion'; }, play = () => { if (t > 4.6) t = 0; l.on(); b.textContent = 'Pause motion'; };
    const l = loop(dt => { t += dt; draw(Math.min(t, 4.4)); if (t > 4.6) stop(); });
    b.onclick = () => l.live ? stop() : play(); draw(calm.matches ? 4.4 : 0); if (calm.matches) t = 5; b.textContent = 'Play motion';
    return { show() { if (!calm.matches && t === 0) play(); }, hide: stop };
  };

  /* ================= the first law: heat, work and a piston ================= */
  Labs.piston = root => {
    let q = 300, P = 1.0, Vf = 3.0, moved = false; const V0 = 2.0, vac = new Set();
    side(root, SVG(1120, 640), proc(['<p>The gas starts at 2.00 L. Set the heat and the final volume.</p><div class="pair"><div>' + range('pq', 'Heat, q (J)', -600, 600, 10, q) + '</div><div>' + range('pv', 'Final volume (L)', 1, 4, 0.05, Vf) + '</div></div>',
      '<p>Set the outside pressure the gas pushes against. Try 0 atm, a vacuum.</p>' + range('pp', 'Outside pressure (atm)', 0, 3, 0.1, P),
      '<p>Make the gas expand with no change in its energy: ' + N('ΔU = 0') + '.</p>']), 1);
    const s = $('svg', root), o = $('.out', root), tick = ticks(root);
    function draw() {
      const dV = Vf - V0, wl = -P * dV, w = wl * 101.3, dU = q + w, yp = 560 - Vf * 100;
      let h = '<rect x="120" y="120" width="320" height="440" fill="' + C.mist + '"/><rect x="126" y="' + yp + '" width="308" height="' + (560 - yp) + '" fill="#D9ECFA"/>';
      for (let i = 0; i < 18; i++) { const px = 150 + ((i * 83) % 260), py = 550 - ((i * 47) % 100) / 100 * (560 - yp - 30) - 8; h += '<circle cx="' + px + '" cy="' + py.toFixed(0) + '" r="9" fill="' + C.blue + '"/>'; }
      h += '<path d="M120 100V560H440V100" fill="none" stroke="' + C.navy + '" stroke-width="8"/><rect x="124" y="' + (yp - 26) + '" width="312" height="26" fill="#9AA8BC" stroke="' + C.navy + '" stroke-width="4"/><rect x="266" y="' + (yp - 96) + '" width="28" height="70" fill="#9AA8BC" stroke="' + C.navy + '" stroke-width="3"/>';
      h += '<path d="M120 360H440" stroke="' + C.line + '" stroke-width="3" stroke-dasharray="10 8"/>' + T(452, 366, 'start', 20);
      if (q > 0) [190, 280, 370].forEach(xx => { h += arrowV(xx, 632, 572, C.pen, 7); }); else if (q < 0) [190, 280, 370].forEach(xx => { h += arrowV(xx, 572, 632, C.blue, 7); });
      if (q) h += T(30, 622, q > 0 ? 'heat in' : 'heat out', 22, fat, q > 0 ? C.pen : C.blue);
      if (P > 0 && Math.abs(dV) > 0.001) h += (dV > 0 ? arrowV(390, yp - 30, yp - 95, C.ink, 6) : arrowV(390, yp - 95, yp - 30, C.ink, 6)) + T(410, yp - 52, dV > 0 ? 'gas pushes out' : 'pushed in', 20);
      h += T(120, 34, 'outside pressure: ' + P.toFixed(1) + ' atm', 24, fat);
      const L = 580; h += T(L, 60, 'q = ' + sgn(q, 0) + ' J', 30, fat) + T(L, 105, 'ΔV = ' + sgn(dV, 2) + ' L', 30, fat) + T(L, 150, 'w = −PΔV = ' + sgn(wl, 2) + ' L·atm', 30, fat) + T(L + 150, 192, '= ' + sgn(w, 0) + ' J', 30, fat) + T(L, 240, 'ΔU = q + w = ' + sgn(dU, 0) + ' J', 34, fat, C.blue);
      const Z = 470, k = 0.22;
      h += '<path d="M600 ' + Z + 'H1080" stroke="' + C.ink + '" stroke-width="3"/>';
      [['q', q, C.pen], ['w', w, C.gold], ['ΔU', dU, C.blue]].forEach(([n, v, c], i) => { const X = 640 + i * 150, hh = Math.max(-160, Math.min(160, v * k)); h += '<rect x="' + X + '" y="' + (hh > 0 ? Z - hh : Z) + '" width="90" height="' + Math.max(2, Math.abs(hh)) + '" fill="' + c + '" stroke="' + C.navy + '" stroke-width="2"/>' + T(X + 45, hh >= 0 ? Z + 34 : Z - 14, n, 26, mid + ' ' + fat); });
      s.innerHTML = h;
      s.setAttribute('aria-label', 'A gas in a cylinder with a piston. It starts at 2.00 liters and ends at ' + Vf.toFixed(2) + ' liters, pushing against ' + P.toFixed(1) + ' atmospheres. ' + (q > 0 ? 'Heat flows in' : q < 0 ? 'Heat flows out' : 'No heat flows') + ': q = ' + M.say(sgn(q, 0) + ' J') + '. Work: w = ' + M.say(sgn(w, 0) + ' J') + '. Change in internal energy: ' + M.say(sgn(dU, 0) + ' J') + '. Bars compare q, w and the change in energy.');
      $('#pqv', root).textContent = sgn(q, 0); $('#pvv', root).textContent = Vf.toFixed(2); $('#ppv', root).textContent = P.toFixed(1);
      let m = '<b>' + (q > 0 ? 'Heat in: q > 0.' : q < 0 ? 'Heat out: q < 0.' : 'No heat: q = 0.') + '</b> ';
      m += P === 0 ? 'Against a vacuum the gas pushes on nothing, so w = 0 even though its volume changes.' : Math.abs(dV) < 0.001 ? 'No volume change, so no work: w = 0.' : dV > 0 ? 'The gas expands and does work on the surroundings: w < 0.' : 'The surroundings compress the gas and do work on it: w > 0.';
      if (Math.abs(dU) <= 6 && dV > 0.001 && P > 0) { m += ' <b>' + N('ΔU ≈ 0') + ':</b> the gas turned the heat it absorbed into work.'; tick(2); }
      o.innerHTML = m;
    }
    $('#pq', root).oninput = e => { q = +e.target.value; tick(0); draw(); };
    $('#pv', root).oninput = e => { Vf = +e.target.value; tick(0); draw(); };
    $('#pp', root).oninput = e => { P = Math.round(+e.target.value * 10) / 10; if (P === 0) { vac.add(1); tick(1); } draw(); };
    draw(); return {};
  };

  /* ================= specific heat: the same heat, two samples ================= */
  const SH = [['water', 'H2O(l)', 4.184], ['aluminum', 'Al(s)', 0.900], ['graphite', 'C (graphite)', 0.720], ['iron', 'Fe(s)', 0.444], ['copper', 'Cu(s)', 0.385], ['mercury', 'Hg(l)', 0.139], ['gold', 'Au(s)', 0.129], ['ethanol', 'C2H5OH(l)', 2.46]];
  Labs.spheat = root => {
    let a = 0, b = 6, q = 0, said = null, judged = false; const m = 50.0, pairs = new Set();
    const opts = sel => SH.map((x, j) => '<option value="' + j + '"' + (j === sel ? ' selected' : '') + '>' + x[0] + '</option>').join('');
    side(root, SVG(1120, 640), proc(['<p>Choose two samples. Each is 50.0 g at 25.0 °C.</p><div class="row"><label>A <select data-a>' + opts(a) + '</select></label><label>B <select data-b>' + opts(b) + '</select></label></div>',
      '<p>Predict: which warms up more when both absorb the same heat?</p><div class="row">' + btn('data-p="a"', 'A') + btn('data-p="b"', 'B') + btn('data-p="s"', 'The same') + '</div>',
      '<p>Heat both. Try three pairs.</p><div class="row">' + btn('data-h', 'Add 250 J to each', 1) + btn('data-r', 'Cool to 25.0 °C') + '</div>']), 1);
    const s = $('svg', root), o = $('.out', root), tick = ticks(root);
    function draw() {
      let h = '<rect x="80" y="430" width="960" height="40" rx="8" fill="#9AA8BC" stroke="' + C.navy + '" stroke-width="4"/>' + T(560, 500, 'hot plate: ' + q + ' J to each sample', 24, mid);
      if (q) for (let i = 0; i < 6; i++) h += '<path d="M' + (150 + i * 160) + ' 425q10 -16 0 -32t0 -32" fill="none" stroke="' + C.pen + '" stroke-width="5"/>';
      [[a, 'A', 260], [b, 'B', 820]].forEach(([k, l, X]) => {
        const [n, f, sp] = SH[k], dT = q / (sp * m), Tn = 25 + dT, liquid = /\(l\)/.test(f);
        h += liquid ? '<path d="M' + (X - 120) + ' 250V420H' + (X + 60) + 'V250" fill="#D9ECFA" stroke="' + C.navy + '" stroke-width="5"/>' : '<rect x="' + (X - 120) + '" y="300" width="180" height="128" rx="10" fill="' + ({ gold: '#E6C25A', copper: '#C9774B', iron: '#8E949C', aluminum: '#C7CDD4', graphite: '#4A4F57' }[n] || '#ccc') + '" stroke="' + C.navy + '" stroke-width="5"/>';
        h += T(X - 30, liquid ? 350 : 372, l, 40, mid + ' ' + fat, n === 'graphite' ? '#fff' : C.ink);
        const top = 400 - Math.min(1, (Tn - 0) / 200) * 300;
        h += '<rect x="' + (X + 110) + '" y="90" width="30" height="320" rx="15" fill="#fff" stroke="' + C.navy + '" stroke-width="4"/><rect x="' + (X + 118) + '" y="' + top.toFixed(1) + '" width="14" height="' + (410 - top).toFixed(1) + '" fill="#D0453A"/><circle cx="' + (X + 125) + '" cy="415" r="22" fill="#D0453A" stroke="' + C.navy + '" stroke-width="4"/>';
        h += T(X + 160, top + 9, Tn.toFixed(1) + ' °C', 26, fat);
        h += T(X - 30, 50, l + ': ' + n, 30, mid + ' ' + fat) + T(X - 30, 550, 's = ' + sp.toFixed(sp < 1 ? 3 : sp > 4 ? 3 : 2) + ' J/g·°C', 24, mid) + T(X - 30, 590, 'ΔT = ' + q + ' J ÷ (' + sp + ' × 50.0 g) = ' + dT.toFixed(1) + ' °C', 20, mid) ;
      });
      s.innerHTML = h;
      const st = k => SH[k][0] + ' at ' + (25 + q / (SH[k][2] * m)).toFixed(1) + ' degrees Celsius';
      s.setAttribute('aria-label', 'Two 50.0 gram samples on a hot plate: A, ' + SH[a][0] + ', and B, ' + SH[b][0] + '. Each has absorbed ' + q + ' joules. A, ' + st(a) + '; B, ' + st(b) + '.');
    }
    const change = () => { q = 0; said = null; judged = false; press($$('[data-p]', root), null); tick(0); draw(); o.innerHTML = '<b>' + SH[a][0][0].toUpperCase() + SH[a][0].slice(1) + ' and ' + SH[b][0] + '.</b> Which has the smaller specific heat?'; };
    $('[data-a]', root).onchange = e => { a = +e.target.value; change(); }; $('[data-b]', root).onchange = e => { b = +e.target.value; change(); };
    $$('[data-p]', root).forEach(x => x.onclick = () => { said = x.dataset.p; judged = false; tick(1); press($$('[data-p]', root), x); o.textContent = 'Prediction saved. Heat both to see.'; });
    $('[data-h]', root).onclick = () => { q = Math.min(1000, q + 250); draw(); const sa = SH[a][2], sb = SH[b][2], ans = sa === sb ? 's' : sa < sb ? 'a' : 'b', w = ans === 's' ? 'Both warm the same: same substance, same specific heat.' : (ans === 'a' ? 'A' : 'B') + ', ' + SH[ans === 'a' ? a : b][0] + ', warms more: its specific heat is smaller, so each gram needs less heat per degree.';
      if (said && !judged) { judged = true; if (said === ans) { pairs.add(Math.min(a, b) + '-' + Math.max(a, b)); tick(2, pairs.size >= 3); } o.innerHTML = (said === ans ? '<b>Your prediction was right.</b> ' : '<b>Not what you predicted.</b> ') + w; } else o.innerHTML = q >= 1000 ? 'That is 1000 J each. Cool them to start again.' : w; };
    $('[data-r]', root).onclick = () => { q = 0; judged = false; draw(); o.textContent = 'Both back to 25.0 °C.'; };
    change(); return {};
  };

  /* ================= coffee-cup calorimeter: identify a metal ================= */
  const MET = [['aluminum', 0.900], ['iron', 0.444], ['copper', 0.385], ['gold', 0.129]];
  Labs.coffee = root => {
    let k = 0, mm = 50, Ti = 22, Tf = 25, u = 0, dropped = false, l = null; const mw = 100.0, found = new Set();
    side(root, SVG(1120, 640), proc(['<p>Get an unknown metal. It has been sitting in boiling water at 100.0 °C.</p><div class="row">' + btn('data-g', 'New unknown') + '</div>',
      '<p>Drop it into 100.0 g of water in the cup and wait for the temperature to settle.</p><div class="row">' + btn('data-d', 'Drop it in', 1) + '</div>',
      '<p>Find its specific heat and name it. Identify two metals.</p>' + num('cs', 'Specific heat', 'J/g·°C') + '<div class="row"><label>Metal <select data-m><option value="">choose</option>' + MET.map((x, j) => '<option value="' + j + '">' + x[0] + '</option>').join('') + '</select></label>' + btn('data-c', 'Check', 1) + '</div>']), 1);
    const s = $('svg', root), o = $('.out', root), tick = ticks(root);
    function draw() {
      const Tn = dropped ? Ti + (Tf - Ti) * ease(u) : Ti, by = dropped ? 150 + 320 * ease(Math.min(1, u * 3)) : 150;
      let h = '<path d="M250 230L280 590H560L590 230Z" fill="#fff" stroke="' + C.navy + '" stroke-width="6"/><path d="M262 250L290 576H550L578 250Z" fill="none" stroke="' + C.line + '" stroke-width="3"/><path d="M272 330L294 576H546L568 330Z" fill="#D9ECFA"/>';
      h += '<rect x="240" y="214" width="360" height="22" rx="6" fill="#C3CCD8" stroke="' + C.navy + '" stroke-width="4"/>';
      if (!dropped || u * 3 < 1) h += '<path d="M370 90V' + by + '" stroke="' + C.ink + '" stroke-width="3"/>';
      h += '<rect x="340" y="' + by.toFixed(0) + '" width="60" height="60" rx="6" fill="#8E949C" stroke="' + C.navy + '" stroke-width="4"/>' + T(370, by + 40, '?', 30, mid + ' ' + fat, '#fff');
      const top = 560 - (Tn - 15) / 25 * 380;
      h += '<rect x="500" y="110" width="28" height="460" rx="14" fill="#fff" stroke="' + C.navy + '" stroke-width="4"/><rect x="507" y="' + top.toFixed(1) + '" width="14" height="' + (566 - top).toFixed(1) + '" fill="#D0453A"/><circle cx="514" cy="572" r="20" fill="#D0453A" stroke="' + C.navy + '" stroke-width="4"/>';
      const X = 650; h += T(X, 70, 'Metal: ' + mm.toFixed(1) + ' g at 100.0 °C', 30, fat) + T(X, 120, 'Water: 100.0 g at ' + Ti.toFixed(1) + ' °C', 30, fat) + T(X, 200, 'Thermometer', 26) + T(X, 250, Tn.toFixed(1) + ' °C', 56, fat, C.blue);
      if (dropped && u >= 1) h += T(X, 330, 'Settled: final temperature ' + Tf.toFixed(1) + ' °C', 26, fat) + T(X, 380, 'Water: ΔT = ' + (Tf - Ti).toFixed(1) + ' °C', 26) + T(X, 420, 'Metal: ΔT = ' + (Tf - 100).toFixed(1) + ' °C', 26) + T(X, 480, 'q(water) = −q(metal)', 26, fat);
      s.innerHTML = h;
      s.setAttribute('aria-label', 'A coffee-cup calorimeter with 100.0 grams of water at ' + Ti.toFixed(1) + ' degrees Celsius. ' + (dropped ? 'A ' + mm.toFixed(1) + ' gram piece of unknown metal from boiling water has been dropped in. The thermometer reads ' + Tn.toFixed(1) + ' degrees Celsius' + (u >= 1 ? ', its final value.' : ' and is rising.') : 'A ' + mm.toFixed(1) + ' gram piece of unknown metal at 100.0 degrees Celsius hangs above the cup.'));
    }
    function fresh() { k = Math.floor(Math.random() * MET.length); mm = [40, 50, 60, 75][Math.floor(Math.random() * 4)]; Ti = Math.round((20 + Math.random() * 4) * 10) / 10; const sp = MET[k][1]; Tf = Math.round((sp * mm * 100 + 4.184 * mw * Ti) / (sp * mm + 4.184 * mw) * 10) / 10; dropped = false; u = 0; if (l) l.off(); $('#cs', root).value = ''; $('[data-m]', root).value = ''; tick(1, false); draw(); }
    $('[data-g]', root).onclick = () => { fresh(); tick(0); o.textContent = 'A new unknown: ' + mm.toFixed(1) + ' g at 100.0 °C.'; };
    $('[data-d]', root).onclick = () => { if (dropped) return; dropped = true; tick(1); const fin = () => { u = 1; draw(); o.innerHTML = N('The water warmed from ' + Ti.toFixed(1) + ' °C to ' + Tf.toFixed(1) + ' °C.') + ' The heat it gained came from the metal.'; };
      if (calm.matches) return fin(); u = 0; let t = 0; l = loop(dt => { t += dt; u = t / 2.6; draw(); if (t > 2.6) { l.off(); fin(); } }); l.on(); o.textContent = 'Watch the thermometer.'; };
    $('[data-c]', root).onclick = () => { if (!dropped || u < 1) { o.textContent = 'Drop the metal in first and let the temperature settle.'; return; }
      const sc = 4.184 * mw * (Tf - Ti) / (mm * (100 - Tf)), v = val($('#cs', root)), pick = $('[data-m]', root).value;
      if (!isFinite(v)) { o.textContent = 'Type the specific heat as a number, such as 0.5.'; return; }
      if (!close(v, sc, 0.04)) { o.innerHTML = '<b>Not quite.</b> ' + N('First the water: q = smΔT = (4.184 J/g·°C)(100.0 g)(' + (Tf - Ti).toFixed(1) + ' °C).') + ' The metal lost that much heat while it cooled from 100.0 °C to ' + Tf.toFixed(1) + ' °C.'; return; }
      if (pick === '' || +pick !== k) { o.innerHTML = '<b>' + N('Your specific heat is right: ' + M.sig(sc, 3) + ' J/g·°C.') + '</b> Now compare it with Table 10.2.'; return; }
      found.add(k); tick(2, found.size >= 2); o.innerHTML = '<b>' + N('Yes: ' + M.sig(sc, 3) + ' J/g·°C, ' + MET[k][0] + '.') + '</b> ' + N('Table 10.2 gives ' + MET[k][1] + ' J/g·°C.') + ' Some heat always escapes, so real measurements come out a little off.'; };
    fresh(); o.textContent = 'An unknown metal at 100.0 °C hangs above the cup.'; return { hide() { if (l && l.live) { l.off(); u = 1; draw(); } } };
  };

  /* ================= bomb calorimeter: energy content of a fuel ================= */
  const FUEL = [['benzoic acid', 26.43], ['sucrose', 16.49], ['glucose', 15.56], ['ethanol', 29.67], ['octane', 47.89]];
  Labs.bomb = root => {
    let k = 1, mass = 1, Ti = 24, dT = 1, u = 0, fired = false, l = null; const Cc = 10.17, done = new Set();
    side(root, SVG(1120, 640), proc(['<p>Choose a sample and weigh it.</p><div class="row"><label>Sample <select data-s>' + FUEL.map((x, j) => '<option value="' + j + '"' + (j === k ? ' selected' : '') + '>' + x[0] + '</option>').join('') + '</select></label>' + btn('data-w', 'Weigh a new sample') + '</div>',
      '<p>Ignite it and watch the water.</p><div class="row">' + btn('data-i', 'Ignite', 1) + '</div>',
      '<p>Find its energy content. Do two samples.</p>' + num('be', 'Energy content', 'kJ/g') + '<div class="row">' + btn('data-c', 'Check', 1) + '</div>']), 1);
    const s = $('svg', root), o = $('.out', root), tick = ticks(root);
    function draw() {
      const Tn = fired ? Ti + dT * ease(u) : Ti, fl = fired ? Math.max(0, 1 - u * 4) : 0;
      let h = '<rect x="150" y="170" width="460" height="420" rx="16" fill="#D9ECFA" stroke="' + C.navy + '" stroke-width="6"/><rect x="290" y="270" width="180" height="270" rx="20" fill="#6B7380" stroke="' + C.navy + '" stroke-width="5"/>';
      h += '<rect x="330" y="460" width="100" height="40" rx="6" fill="#C3CCD8"/><path d="M350 270V150M410 270V150" stroke="' + C.ink + '" stroke-width="4"/>' + T(380, 140, 'ignition wires', 20, mid);
      if (fl) h += '<circle cx="380" cy="440" r="' + (40 + 50 * fl).toFixed(0) + '" fill="rgba(241,196,0,' + (0.9 * fl).toFixed(2) + ')"/>';
      h += '<path d="M200 140V520M180 520H220" stroke="' + C.ink + '" stroke-width="5"/>' + T(200, 130, 'stirrer', 20, mid);
      const top = 560 - (Tn - 20) / 32 * 420;
      h += '<rect x="540" y="80" width="28" height="490" rx="14" fill="#fff" stroke="' + C.navy + '" stroke-width="4"/><rect x="547" y="' + top.toFixed(1) + '" width="14" height="' + (566 - top).toFixed(1) + '" fill="#D0453A"/><circle cx="554" cy="572" r="20" fill="#D0453A" stroke="' + C.navy + '" stroke-width="4"/>';
      const X = 650; h += T(X, 70, 'Calorimeter: C = 10.17 kJ/°C', 28, fat) + T(X, 120, 'Sample: ' + mass.toFixed(3) + ' g of ' + FUEL[k][0], 28, fat) + T(X, 190, 'Thermometer', 26) + T(X, 250, Tn.toFixed(2) + ' °C', 56, fat, C.blue);
      if (fired && u >= 1) h += T(X, 330, 'Water: ' + Ti.toFixed(2) + ' °C → ' + (Ti + dT).toFixed(2) + ' °C', 26) + T(X, 375, 'ΔT = ' + dT.toFixed(2) + ' °C', 30, fat) + T(X, 440, 'q(rxn) = −C(cal)ΔT', 26, fat);
      s.innerHTML = h;
      s.setAttribute('aria-label', 'A bomb calorimeter: a steel bomb under water with a stirrer and a thermometer. The bomb holds ' + mass.toFixed(3) + ' grams of ' + FUEL[k][0] + '. ' + (fired ? (u >= 1 ? 'After the burn the water went from ' + Ti.toFixed(2) + ' to ' + (Ti + dT).toFixed(2) + ' degrees Celsius.' : 'The sample burns and the thermometer reads ' + Tn.toFixed(2) + ' degrees Celsius.') : 'The thermometer reads ' + Ti.toFixed(2) + ' degrees Celsius.'));
    }
    function fresh() { mass = Math.round((0.8 + Math.random() * 0.35) * 1000) / 1000; Ti = Math.round((23.5 + Math.random()) * 100) / 100; dT = Math.round(mass * FUEL[k][1] / Cc * 100) / 100; fired = false; u = 0; if (l) l.off(); $('#be', root).value = ''; tick(1, false); draw(); }
    $('[data-s]', root).onchange = e => { k = +e.target.value; fresh(); tick(0); o.textContent = 'Weighed: ' + mass.toFixed(3) + ' g of ' + FUEL[k][0] + '.'; };
    $('[data-w]', root).onclick = () => { fresh(); tick(0); o.textContent = 'Weighed: ' + mass.toFixed(3) + ' g of ' + FUEL[k][0] + '.'; };
    $('[data-i]', root).onclick = () => { if (fired) return; fired = true; tick(1); const fin = () => { u = 1; draw(); o.innerHTML = N('ΔT = ' + dT.toFixed(2) + ' °C.') + ' All the heat from the burn went into the calorimeter.'; };
      if (calm.matches) return fin(); let t = 0; l = loop(dt => { t += dt; u = t / 3; draw(); if (t > 3) { l.off(); fin(); } }); l.on(); o.textContent = 'Burning.'; };
    $('[data-c]', root).onclick = () => { if (!fired || u < 1) { o.textContent = 'Ignite the sample first and wait for the reading.'; return; }
      const ec = Cc * dT / mass, v = val($('#be', root));
      if (!isFinite(v)) { o.textContent = 'Type the energy content as a number of kilojoules per gram.'; return; }
      if (!close(v, ec, 0.015)) { o.innerHTML = '<b>Not quite.</b> ' + N('Heat released = C(cal) × ΔT = (10.17 kJ/°C)(' + dT.toFixed(2) + ' °C). Then divide by the mass, ' + mass.toFixed(3) + ' g.'); return; }
      done.add(k); tick(2, done.size >= 2); o.innerHTML = '<b>' + N('Yes: ' + M.sig(ec, 3) + ' kJ/g.') + '</b> ' + N('Heat released: ' + (Cc * dT).toFixed(2) + ' kJ ÷ ' + mass.toFixed(3) + ' g.') + (k === 0 ? ' Benzoic acid is the calibration standard.' : k === 4 ? ' Fuels carry far more energy per gram than sugars.' : ''); };
    fresh(); o.textContent = 'Weighed: ' + mass.toFixed(3) + ' g of sucrose.'; return { hide() { if (l && l.live) { l.off(); u = 1; draw(); } } };
  };

  /* ================= Hess's law: combine equations ================= */
  const HS = [
    { n: 'C(graphite) + ½O2(g) → CO(g)', t: { 'C(graphite)': -1, 'O2(g)': -0.5, 'CO(g)': 1 }, sp: ['C(graphite)', 'O2(g)', 'CO(g)', 'CO2(g)'], st: [[{ 'C(graphite)': -1, 'O2(g)': -1, 'CO2(g)': 1 }, -393.5], [{ 'CO(g)': -1, 'O2(g)': -0.5, 'CO2(g)': 1 }, -283.0]] },
    { n: 'S(s) + 3/2 O2(g) → SO3(g)', t: { 'S(s)': -1, 'O2(g)': -1.5, 'SO3(g)': 1 }, sp: ['S(s)', 'O2(g)', 'SO2(g)', 'SO3(g)'], st: [[{ 'S(s)': -1, 'O2(g)': -1, 'SO2(g)': 1 }, -296.8], [{ 'SO2(g)': -2, 'O2(g)': -1, 'SO3(g)': 2 }, -197.8]] },
    { n: 'C(graphite) + 2H2(g) → CH4(g)', t: { 'C(graphite)': -1, 'H2(g)': -2, 'CH4(g)': 1 }, sp: ['C(graphite)', 'H2(g)', 'CH4(g)', 'O2(g)', 'CO2(g)', 'H2O(l)'], st: [[{ 'C(graphite)': -1, 'O2(g)': -1, 'CO2(g)': 1 }, -393.5], [{ 'H2(g)': -1, 'O2(g)': -0.5, 'H2O(l)': 1 }, -285.8], [{ 'CH4(g)': -1, 'O2(g)': -2, 'CO2(g)': 1, 'H2O(l)': 2 }, -890.5]] },
    { n: 'C2H4(g) + H2(g) → C2H6(g)', t: { 'C2H4(g)': -1, 'H2(g)': -1, 'C2H6(g)': 1 }, sp: ['C2H4(g)', 'C2H6(g)', 'H2(g)', 'O2(g)', 'CO2(g)', 'H2O(l)'], st: [[{ 'C2H4(g)': -1, 'O2(g)': -3, 'CO2(g)': 2, 'H2O(l)': 2 }, -1411.0], [{ 'C2H6(g)': -2, 'O2(g)': -7, 'CO2(g)': 4, 'H2O(l)': 6 }, -3120.8], [{ 'H2(g)': -1, 'O2(g)': -0.5, 'H2O(l)': 1 }, -285.8]] },
    { n: 'N2(g) + 2O2(g) → 2NO2(g)', t: { 'N2(g)': -1, 'O2(g)': -2, 'NO2(g)': 2 }, sp: ['N2(g)', 'O2(g)', 'NO(g)', 'NO2(g)'], st: [[{ 'N2(g)': -1, 'O2(g)': -1, 'NO(g)': 2 }, 182.6], [{ 'NO(g)': -1, 'O2(g)': -0.5, 'NO2(g)': 1 }, -58.1]] }];
  const FAC = [[1, 'as given'], [-1, 'reversed'], [2, '× 2'], [0.5, '× ½'], [-2, 'reversed, × 2'], [-0.5, 'reversed, × ½'], [0, 'not used']];
  const fr = c => c === 1 ? '' : c === 0.5 ? '½' : Number.isInteger(c) ? String(c) : Number.isInteger(c * 2) ? (c * 2) + '/2 ' : String(+c.toFixed(3));
  const eqs = (d, order) => { const side = sgn => order.filter(x => Math.abs(d[x] || 0) > 1e-9 && Math.sign(d[x]) === sgn).map(x => fr(Math.abs(d[x])) + x).join(' + ') || 'nothing'; return side(-1) + ' → ' + side(1); };
  Labs.hess = root => {
    let k = 0, f = []; const done = new Set();
    side(root, SVG(1120, 640), proc(['<p>Choose a target equation.</p><div class="row"><label>Target <select data-t>' + HS.map((q, j) => '<option value="' + j + '">' + M.uni(q.n.replace(/([A-Za-z)])(\d+)/g, (w, a, dd) => a + [...dd].map(c => '₀₁₂₃₄₅₆₇₈₉'[c]).join(''))) + '</option>').join('') + '</select></label></div>',
      '<p>Use each given equation as given, reversed or multiplied, until the sum matches the target.</p><div data-k></div>', '<p>Check. Solve two targets.</p><div class="row">' + btn('data-c', 'Check', 1) + '</div>']), 1);
    const s = $('svg', root), o = $('.out', root), tick = ticks(root);
    const sum = () => { const H = HS[k], d = {}; let dh = 0; H.st.forEach(([e, h], i) => { Object.entries(e).forEach(([x, c]) => d[x] = (d[x] || 0) + c * f[i]); dh += h * f[i]; }); Object.keys(d).forEach(x => { if (Math.abs(d[x]) < 1e-9) delete d[x]; }); return [d, Math.round(dh * 10) / 10]; };
    const match = d => { const t = HS[k].t, keys = new Set([...Object.keys(t), ...Object.keys(d)]); return [...keys].every(x => Math.abs((t[x] || 0) - (d[x] || 0)) < 1e-9); };
    function draw() {
      const H = HS[k], [d, dh] = sum(), ok = match(d);
      let h = T(30, 50, 'Target', 26, fat, C.blue) + T(30, 95, H.n, 30, fat) + T(860, 95, 'ΔH = ?', 30, fat);
      H.st.forEach(([e, hh], i) => { const y = 180 + i * 80, sc = {}; Object.entries(e).forEach(([x, c]) => sc[x] = c * f[i]); const g = f[i] === 0;
        h += T(30, y, '(' + (i + 1) + ')', 26, fat, g ? C.line : C.ink) + T(90, y, g ? eqs(e, H.sp) : eqs(sc, H.sp), 26, '', g ? C.line : C.ink) + T(1090, y, g ? 'not used' : 'ΔH = ' + sg(hh * f[i]) + ' kJ/mol', 24, end, g ? C.line : C.ink); });
      const yl = 180 + H.st.length * 80 - 30; h += '<path d="M30 ' + yl + 'H1090" stroke="' + C.ink + '" stroke-width="3"/>';
      h += T(30, yl + 60, 'Sum', 26, fat, C.blue) + T(110, yl + 60, eqs(d, H.sp), 28, fat) + T(1090, yl + 110, 'ΔH = ' + sg(dh) + ' kJ/mol', 30, end + ' ' + fat, C.blue);
      const left = Object.keys(d).filter(x => !(x in H.t));
      h += T(30, yl + 160, ok ? 'The sum matches the target.' : left.length ? 'Still left over: ' + left.join(', ') : 'Same species as the target, but check the coefficients.', 26, fat, ok ? '#1B6B35' : C.pen);
      s.innerHTML = h;
      s.setAttribute('aria-label', 'Hess’s law. Target: ' + M.say(H.n) + '. ' + H.st.map((e, i) => 'Equation ' + (i + 1) + (f[i] === 0 ? ', not used' : ', ' + M.say(FAC.find(z => z[0] === f[i])[1]) + ', with ΔH ' + M.say(sg(e[1] * f[i]) + ' kJ/mol'))).join('. ') + '. The sum is ' + M.say(eqs(d, H.sp)) + ', with ΔH ' + M.say(sg(dh) + ' kJ/mol') + '. ' + (ok ? 'It matches the target.' : left.length ? 'Still left over: ' + left.map(x => M.say(x)).join(', ') + '.' : 'The coefficients do not match yet.'));
    }
    function load() { const H = HS[k]; f = H.st.map(() => 1);
      $('[data-k]', root).innerHTML = H.st.map((e, i) => '<div class="row"><label>Equation ' + (i + 1) + ' <select data-e="' + i + '">' + FAC.map(([v, n]) => '<option value="' + v + '">' + n + '</option>').join('') + '</select></label></div>').join('');
      $$('[data-e]', root).forEach(x => x.onchange = () => { f[+x.dataset.e] = +x.value; tick(1); draw(); }); draw(); }
    $('[data-t]', root).onchange = e => { k = +e.target.value; tick(0); tick(1, false); load(); o.textContent = 'Which given equation has a target species on the correct side?'; };
    $('[data-c]', root).onclick = () => { const [d, dh] = sum(); tick(1);
      if (match(d)) { done.add(k); tick(2, done.size >= 2); o.innerHTML = '<b>' + N('Yes: ΔH = ' + sg(dh) + ' kJ/mol.') + '</b> Reversing an equation changes the sign of ΔH; multiplying it multiplies ΔH.'; return; }
      const left = Object.keys(d).filter(x => !(x in HS[k].t)); o.innerHTML = left.length ? '<b>Not yet.</b> ' + N(left.join(' and ')) + ' must cancel: put ' + (left.length > 1 ? 'each' : 'it') + ' on both sides in equal amounts.' : '<b>Close.</b> The right species, but some coefficients are off. Try multiplying an equation by 2 or ½.'; };
    load(); o.textContent = 'Which given equation has a target species on the correct side?'; return {};
  };

  /* ================= enthalpy of reaction from enthalpies of formation ================= */
  const FR = [
    { n: 'propane burning', e: 'C3H8(g) + 5O2(g) → 3CO2(g) + 4H2O(l)', r: [['C3H8(g)', 1, -103.8], ['O2(g)', 5, 0]], p: [['CO2(g)', 3, -393.5], ['H2O(l)', 4, -285.8]] },
    { n: 'limestone heated', e: 'CaCO3(s) → CaO(s) + CO2(g)', r: [['CaCO3(s)', 1, -1207.6]], p: [['CaO(s)', 1, -634.9], ['CO2(g)', 1, -393.5]] },
    { n: 'thermite', e: '2Al(s) + Fe2O3(s) → Al2O3(s) + 2Fe(s)', r: [['Al(s)', 2, 0], ['Fe2O3(s)', 1, -824.2]], p: [['Al2O3(s)', 1, -1675.7], ['Fe(s)', 2, 0]] },
    { n: 'iron ore and carbon monoxide', e: 'Fe2O3(s) + 3CO(g) → 2Fe(s) + 3CO2(g)', r: [['Fe2O3(s)', 1, -824.2], ['CO(g)', 3, -110.5]], p: [['Fe(s)', 2, 0], ['CO2(g)', 3, -393.5]] },
    { n: 'ammonium chloride heated', e: 'NH4Cl(s) → NH3(g) + HCl(g)', r: [['NH4Cl(s)', 1, -314.4]], p: [['NH3(g)', 1, -45.9], ['HCl(g)', 1, -92.3]] },
    { n: 'methanol burning', e: 'CH3OH(l) + 3/2 O2(g) → CO2(g) + 2H2O(l)', r: [['CH3OH(l)', 1, -239.2], ['O2(g)', 1.5, 0]], p: [['CO2(g)', 1, -393.5], ['H2O(l)', 2, -285.8]] }];
  const tot = L => Math.round(L.reduce((t, [, n, v]) => t + n * v, 0) * 10) / 10;
  Labs.formation = root => {
    let k = 0, shown = false; const done = new Set();
    side(root, SVG(1120, 640), proc(['<p>Choose a reaction.</p><div class="row"><label>Reaction <select data-r>' + FR.map((q, j) => '<option value="' + j + '">' + q.n + '</option>').join('') + '</select></label></div>',
      '<p>Use the table: products minus reactants, each times its coefficient.</p>' + num('fh', 'Enthalpy of reaction', 'kJ/mol') + '<div class="row">' + btn('data-c', 'Check', 1) + '</div>', '<p>Show the enthalpy levels. Do two reactions.</p><div class="row">' + btn('data-l', 'Show the levels') + '</div>']), 1);
    const s = $('svg', root), o = $('.out', root), tick = ticks(root);
    function draw() {
      const R = FR[k], Rs = tot(R.r), Ps = tot(R.p), dH = Math.round((Ps - Rs) * 10) / 10;
      let h = T(30, 50, R.e, 28, fat) + T(30, 110, 'Species', 24, fat, C.blue) + T(300, 110, 'n', 24, mid + ' ' + fat, C.blue) + T(520, 110, 'ΔH°_f (kJ/mol)', 24, end + ' ' + fat, C.blue);
      let y = 150; [['reactants', R.r], ['products', R.p]].forEach(([lab, L]) => { h += T(30, y, lab, 22, '', C.line); y += 40; L.forEach(([sp, n, v]) => { h += T(50, y, sp, 26, fat) + T(300, y, fr(n) === '' ? '1' : fr(n).trim(), 26, mid) + T(520, y, sg(v), 26, end); y += 42; }); y += 10; });
      const vals = [0, Rs, Ps], hi = Math.max(...vals), lo = Math.min(...vals), Y = v => 130 + (hi - v) / ((hi - lo) || 1) * 420;
      h += '<path d="M640 ' + Y(0) + 'H1080" stroke="' + C.ink + '" stroke-width="3" stroke-dasharray="10 8"/>' + T(1080, Y(0) - 10, 'elements: 0 kJ', 22, end);
      if (shown) {
        h += '<path d="M660 ' + Y(Rs) + 'H850" stroke="' + C.navy + '" stroke-width="8"/>' + T(755, Y(Rs) + 32, 'reactants ' + sg(Rs) + ' kJ', 22, mid + ' ' + fat);
        h += '<path d="M880 ' + Y(Ps) + 'H1070" stroke="' + C.pen + '" stroke-width="8"/>' + T(975, Y(Ps) + (Ps > Rs ? -14 : 32), 'products ' + sg(Ps) + ' kJ', 22, mid + ' ' + fat);
        h += arrowV(865, Y(Rs), Y(Ps), C.ink, 6) + T(860, 615, 'ΔH°_rxn = ' + sg(Ps) + ' − (' + sg(Rs) + ') = ' + sg(dH) + ' kJ/mol', 20, mid + ' ' + fat, C.blue);
      } else h += T(860, 400, 'Levels hidden', 26, mid, C.line);
      s.innerHTML = h;
      s.setAttribute('aria-label', 'Standard enthalpies of formation for ' + M.say(R.e) + '. ' + [...R.r, ...R.p].map(([sp, n, v]) => M.say(sp) + ', coefficient ' + (n === 1.5 ? 'three halves' : n) + ', ' + M.say(sg(v) + ' kJ/mol')).join('; ') + '.' + (shown ? ' Reactants total ' + M.say(sg(Rs) + ' kJ') + '; products total ' + M.say(sg(Ps) + ' kJ') + '; ΔH ' + M.say(sg(dH) + ' kJ/mol') + '.' : ''));
    }
    $('[data-r]', root).onchange = e => { k = +e.target.value; shown = false; $('#fh', root).value = ''; tick(0); tick(1, false); draw(); o.innerHTML = N(FR[k].e); };
    $('[data-l]', root).onclick = () => { shown = true; draw(); const dH = tot(FR[k].p) - tot(FR[k].r); o.innerHTML = N('The arrow from reactants to products is ΔH°_rxn: ' + (dH < 0 ? 'downhill, exothermic.' : 'uphill, endothermic.')); };
    $('[data-c]', root).onclick = () => { const R = FR[k], dH = Math.round((tot(R.p) - tot(R.r)) * 10) / 10, v = val($('#fh', root));
      if (!isFinite(v)) { o.textContent = 'Type a number of kilojoules per mole, with its sign.'; return; }
      if (Math.abs(v - dH) <= 0.6) { done.add(k); tick(1); tick(2, done.size >= 2); o.innerHTML = '<b>' + N('Yes: ' + sg(dH) + ' kJ/mol.') + '</b> ' + (dH < 0 ? 'Exothermic.' : 'Endothermic.') + ' Elements in their standard states count as zero.'; return; }
      o.innerHTML = Math.abs(v + dH) <= 0.6 ? '<b>Check the sign.</b> It is products minus reactants.' : '<b>Not quite.</b> Multiply each ΔH°<sub>f</sub> by its coefficient before you add.'; };
    draw(); o.innerHTML = N(FR[0].e); return {};
  };

  /* ================= estimate ΔH from bond enthalpies ================= */
  const BE = { 'H–H': 436, 'H–F': 570, 'H–Cl': 431, 'C–H': 413, 'C–C': 370, 'C=C': 602, 'C≡C': 839, 'C–Cl': 350, 'N–H': 391, 'N≡N': 945, 'N=O': 630, 'O=O': 498, 'F–F': 159, 'Cl–Cl': 243 };
  const MOL = {
    N2: [[['N', 0, 0], ['N', 1.3, 0]], [[0, 1, 3]]], H2: [[['H', 0, 0], ['H', 1.1, 0]], [[0, 1, 1]]], O2: [[['O', 0, 0], ['O', 1.3, 0]], [[0, 1, 2]]], F2: [[['F', 0, 0], ['F', 1.3, 0]], [[0, 1, 1]]], Cl2: [[['Cl', 0, 0], ['Cl', 1.5, 0]], [[0, 1, 1]]],
    NH3: [[['N', 0, 0], ['H', -1.1, 0.4], ['H', 1.1, 0.4], ['H', 0, -1.1]], [[0, 1, 1], [0, 2, 1], [0, 3, 1]]], HF: [[['H', 0, 0], ['F', 1.2, 0]], [[0, 1, 1]]], HCl: [[['H', 0, 0], ['Cl', 1.3, 0]], [[0, 1, 1]]], NO: [[['N', 0, 0], ['O', 1.3, 0]], [[0, 1, 2]]],
    C2H2: [[['H', 0, 0], ['C', 1.1, 0], ['C', 2.4, 0], ['H', 3.5, 0]], [[0, 1, 1], [1, 2, 3], [2, 3, 1]]],
    C2H6: [[['C', 0, 0], ['C', 1.3, 0], ['H', -1.1, 0], ['H', 0, 1.1], ['H', 0, -1.1], ['H', 2.4, 0], ['H', 1.3, 1.1], ['H', 1.3, -1.1]], [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1], [1, 5, 1], [1, 6, 1], [1, 7, 1]]],
    CH4: [[['C', 0, 0], ['H', -1.1, 0], ['H', 1.1, 0], ['H', 0, 1.1], ['H', 0, -1.1]], [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]]],
    CH3Cl: [[['C', 0, 0], ['Cl', 1.5, 0], ['H', -1.1, 0], ['H', 0, 1.1], ['H', 0, -1.1]], [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]]],
    C2H4: [[['C', 0, 0], ['C', 1.3, 0], ['H', -0.8, 0.85], ['H', -0.8, -0.85], ['H', 2.1, 0.85], ['H', 2.1, -0.85]], [[0, 1, 2], [0, 2, 1], [0, 3, 1], [1, 4, 1], [1, 5, 1]]],
    C2H4Cl2: [[['C', 0, 0], ['C', 1.3, 0], ['Cl', -1.5, 0], ['H', 0, 1.1], ['H', 0, -1.1], ['Cl', 2.8, 0], ['H', 1.3, 1.1], ['H', 1.3, -1.1]], [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1], [1, 5, 1], [1, 6, 1], [1, 7, 1]]] };
  const BR = [
    { n: 'ammonia from its elements', e: 'N2(g) + 3H2(g) → 2NH3(g)', r: [[1, 'N2'], [3, 'H2']], p: [[2, 'NH3']], br: { 'N≡N': 1, 'H–H': 3 }, fo: { 'N–H': 6 }, ref: -91.8 },
    { n: 'acetylene and hydrogen', e: 'C2H2(g) + 2H2(g) → C2H6(g)', r: [[1, 'C2H2'], [2, 'H2']], p: [[1, 'C2H6']], br: { 'C–H': 2, 'C≡C': 1, 'H–H': 2 }, fo: { 'C–H': 6, 'C–C': 1 }, ref: -311.4 },
    { n: 'nitrogen and oxygen', e: 'N2(g) + O2(g) → 2NO(g)', r: [[1, 'N2'], [1, 'O2']], p: [[2, 'NO']], br: { 'N≡N': 1, 'O=O': 1 }, fo: { 'N=O': 2 }, ref: 182.6 },
    { n: 'hydrogen and fluorine', e: 'H2(g) + F2(g) → 2HF(g)', r: [[1, 'H2'], [1, 'F2']], p: [[2, 'HF']], br: { 'H–H': 1, 'F–F': 1 }, fo: { 'H–F': 2 }, ref: -546.6 },
    { n: 'methane and chlorine', e: 'CH4(g) + Cl2(g) → CH3Cl(g) + HCl(g)', r: [[1, 'CH4'], [1, 'Cl2']], p: [[1, 'CH3Cl'], [1, 'HCl']], br: { 'C–H': 4, 'Cl–Cl': 1 }, fo: { 'C–H': 3, 'C–Cl': 1, 'H–Cl': 1 }, ref: null },
    { n: 'ethylene and chlorine', e: 'C2H4(g) + Cl2(g) → C2H4Cl2(g)', r: [[1, 'C2H4'], [1, 'Cl2']], p: [[1, 'C2H4Cl2']], br: { 'C–H': 4, 'C=C': 1, 'Cl–Cl': 1 }, fo: { 'C–H': 4, 'C–C': 1, 'C–Cl': 2 }, ref: null }];
  const bsum = d => Object.entries(d).reduce((t, [b, n]) => t + BE[b] * n, 0);
  const drawMol = (key, x0, cy, sc) => { const [A, B] = MOL[key], xs = A.map(a => a[1]), mn = Math.min(...xs), mx = Math.max(...xs); let h = '';
    const P = A.map(([, x, y]) => [x0 + (x - mn) * sc, cy - y * sc]);
    B.forEach(([i, j, n]) => { const [x1, y1] = P[i], [x2, y2] = P[j], L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, tr = 22; for (let m = 0; m < n; m++) { const off = (m - (n - 1) / 2) * 9; h += '<path d="M' + (x1 + ux * tr - uy * off).toFixed(1) + ' ' + (y1 + uy * tr + ux * off).toFixed(1) + 'L' + (x2 - ux * tr - uy * off).toFixed(1) + ' ' + (y2 - uy * tr + ux * off).toFixed(1) + '" stroke="' + C.ink + '" stroke-width="4"/>'; } });
    A.forEach(([e], i) => { h += T(P[i][0], P[i][1] + 12, e, 34, mid + ' ' + fat); }); return [h, (mx - mn) * sc]; };
  Labs.bonds = root => {
    let k = 0, cb = {}, cf = {}, ok = false; const done = new Set();
    side(root, SVG(1120, 640), proc(['<p>Choose a reaction. Lone pairs are not drawn.</p><div class="row"><label>Reaction <select data-r>' + BR.map((q, j) => '<option value="' + j + '">' + q.n + '</option>').join('') + '</select></label></div>',
      '<p>Count every bond broken and every bond formed.</p><div data-k class="tight"></div>', '<p>Check. Do two reactions.</p><div class="row">' + btn('data-c', 'Check', 1) + '</div>']), 1);
    const s = $('svg', root), o = $('.out', root), tick = ticks(root);
    function draw() {
      const R = BR[k]; let h = '', x = 30; const sc = 60, cy = 160;
      const put = (L, last) => L.forEach(([n, key], i) => { if (n > 1) { h += T(x + 12, cy + 13, String(n), 38, mid + ' ' + fat); x += 38; } const [g, w] = drawMol(key, x + 10, cy, sc); h += g; x += w + 40; if (i < L.length - 1) { h += T(x, cy + 12, '+', 34, mid + ' ' + fat); x += 36; } });
      put(R.r); h += T(x + 10, cy + 12, '→', 38, mid + ' ' + fat); x += 60; put(R.p);
      if (ok) {
        const B = bsum(R.br), F = bsum(R.fo), est = B - F, k2 = 0.095, y0 = 590, ya = y0 - B * k2, yp = ya + F * k2;
        h += '<path d="M120 ' + y0 + 'H330" stroke="' + C.navy + '" stroke-width="7"/>' + T(225, y0 + 34 > 640 ? y0 - 12 : y0 + 34, 'reactants', 22, mid + ' ' + fat);
        h += '<path d="M260 ' + ya + 'H720" stroke="' + C.line + '" stroke-width="5" stroke-dasharray="10 8"/>' + T(490, ya - 12, 'separate atoms', 22, mid + ' ' + fat);
        h += '<path d="M650 ' + yp + 'H860" stroke="' + C.pen + '" stroke-width="7"/>' + T(755, yp > 610 ? yp - 12 : yp + 30, 'products', 22, mid + ' ' + fat);
        h += arrowV(300, y0, ya, C.ink, 6) + T(320, (y0 + ya) / 2, '+' + B + ' kJ', 24, fat) + arrowV(690, ya, yp, C.pen, 6) + T(710, (ya + yp) / 2, '−' + F + ' kJ', 24, fat, C.pen);
        h += T(880, 380, 'ΔH ≈ ' + B + ' − ' + F, 26, fat) + T(880, 425, '= ' + sgn(est, 0) + ' kJ/mol', 30, fat, C.blue) + (R.ref !== null ? T(880, 490, 'From ΔH°_f:', 22) + T(880, 525, sg(R.ref) + ' kJ/mol', 24, fat) : T(880, 490, 'No ΔH°_f data', 22, '', C.line));
      }
      s.innerHTML = h;
      s.setAttribute('aria-label', 'Structural formulas for ' + M.say(R.e) + '. Bonds: ' + R.r.map(([n, key]) => n + ' ' + M.say(key)).join(' and ') + ' on the left; ' + R.p.map(([n, key]) => n + ' ' + M.say(key)).join(' and ') + ' on the right.' + (ok ? ' Breaking the bonds takes ' + bsum(R.br) + ' kilojoules; forming the new bonds releases ' + bsum(R.fo) + ' kilojoules. Estimate ' + M.say(sgn(bsum(R.br) - bsum(R.fo), 0) + ' kJ/mol') + (R.ref !== null ? '; from enthalpies of formation, ' + M.say(sg(R.ref) + ' kJ/mol') : '') + '.' : ''));
      $$('[data-o]', root).forEach(e => e.textContent = (e.dataset.o === 'b' ? cb : cf)[e.dataset.b]);
    }
    function load() { const R = BR[k]; ok = false; cb = {}; cf = {}; Object.keys(R.br).forEach(b => cb[b] = 0); Object.keys(R.fo).forEach(b => cf[b] = 0);
      const rows = (lab, d, t) => '<fieldset class="row"><legend>' + lab + '</legend>' + Object.keys(d).map(b => '<div class="row stp"><span class="lbl">' + b + '</span>' + btn('data-s="' + t + '" data-b="' + b + '" data-v="-1" aria-label="− one fewer ' + b + ' bond ' + (t === 'b' ? 'broken' : 'formed') + '"', '−') + '<output data-o="' + t + '" data-b="' + b + '" aria-live="polite">0</output>' + btn('data-s="' + t + '" data-b="' + b + '" data-v="1" aria-label="+ one more ' + b + ' bond ' + (t === 'b' ? 'broken' : 'formed') + '"', '+') + '</div>').join('') + '</fieldset>';
      $('[data-k]', root).innerHTML = '<div class="pair">' + rows('Bonds broken', cb, 'b') + rows('Bonds formed', cf, 'f') + '</div>';
      $$('[data-s]', root).forEach(x => x.onclick = () => { const d = x.dataset.s === 'b' ? cb : cf; d[x.dataset.b] = Math.max(0, Math.min(12, d[x.dataset.b] + +x.dataset.v)); tick(1); ok = false; draw(); }); draw(); }
    $('[data-r]', root).onchange = e => { k = +e.target.value; tick(0); tick(1, false); load(); o.innerHTML = N(BR[k].e) + '. Coefficients count.'; };
    $('[data-c]', root).onclick = () => { const R = BR[k], badB = Object.keys(R.br).filter(b => cb[b] !== R.br[b]), badF = Object.keys(R.fo).filter(b => cf[b] !== R.fo[b]); tick(1);
      if (badB.length || badF.length) { ok = false; draw(); o.innerHTML = '<b>Count again:</b> ' + [...badB.map(b => b + ' broken'), ...badF.map(b => b + ' formed')].join(', ') + '. A coefficient multiplies every bond in its molecule.'; return; }
      ok = true; done.add(k); tick(2, done.size >= 2); draw(); const est = bsum(R.br) - bsum(R.fo);
      o.innerHTML = '<b>' + N('Right: ΔH ≈ ' + sgn(est, 0) + ' kJ/mol.') + '</b> ' + (R.ref !== null ? N('Formation data: ' + sg(R.ref) + ' kJ/mol.') : 'An estimate from average bond enthalpies.'); };
    load(); o.innerHTML = N(BR[0].e) + '. Coefficients count.'; return {};
  };

  /* ================= Born–Haber cycle ================= */
  const BH = [{ f: 'LiCl', m: 'Li', sub: 159.3, ie: 520, hf: -408.6 }, { f: 'NaCl', m: 'Na', sub: 107.5, ie: 495.9, hf: -411.2 }, { f: 'KCl', m: 'K', sub: 89.0, ie: 419, hf: -436.5 }];
  const CLG = 121.3, EA = 349;
  Labs.bornhaber = root => {
    let k = 0, st = 1, solved = false; const done = new Set();
    side(root, SVG(1120, 640), proc(['<p>Choose an ionic compound.</p><div class="row"><label>Compound <select data-x>' + BH.map((q, j) => '<option value="' + j + '">' + q.f + '</option>').join('') + '</select></label></div>',
      '<p>Build the cycle one step at a time.</p><div class="row">' + btn('data-n', 'Next step', 1) + btn('data-z', 'Start over') + '</div>', '<p>Find the lattice energy. Do two compounds.</p>' + num('bl', 'Lattice energy', 'kJ/mol') + '<div class="row">' + btn('data-c', 'Check', 1) + '</div>']), 1);
    const s = $('svg', root), o = $('.out', root), tick = ticks(root);
    const lat = q => Math.round((q.sub + CLG + q.ie - EA - q.hf) * 10) / 10;
    function draw() {
      const q = BH[k], m = q.m, L = [0, q.sub, q.sub + CLG, q.sub + CLG + q.ie, q.sub + CLG + q.ie - EA, q.hf], Y = v => 70 + (820 - v) / 1270 * 520;
      const lab = [m + '(s) + ½Cl2(g)', m + '(g) + ½Cl2(g)', m + '(g) + Cl(g)', m + '^+(g) + e^− + Cl(g)', m + '^+(g) + Cl^−(g)', q.f + '(s)'];
      const vis = [1, st >= 2, st >= 3, st >= 4, st >= 5, 1], AX = [0, 150, 210, 270, 330], LEG = ['ΔH°_f(' + q.f + ') = ' + sg(q.hf), 'sublimation of ' + m + ': +' + q.sub.toFixed(1), '½ Cl–Cl bond: +' + CLG.toFixed(1), 'IE_1(' + m + '): +' + q.ie, 'EA(Cl): −' + EA];
      const badge = (x, y, n) => '<circle cx="' + x + '" cy="' + y + '" r="17" fill="#fff" stroke="' + C.navy + '" stroke-width="3"/>' + T(x, y + 8, String(n), 22, mid + ' ' + fat);
      let h = '';
      L.forEach((v, i) => { if (!vis[i]) return; h += '<path d="M60 ' + Y(v).toFixed(1) + 'H440" stroke="' + (i === 5 ? C.pen : C.navy) + '" stroke-width="6"/>' + T(455, Y(v) + 8, lab[i], 22, fat); });
      h += arrowV(90, Y(0), Y(q.hf), C.pen, 6) + badge(90, (Y(0) + Y(q.hf)) / 2, 1);
      for (let i = 1; i <= 4; i++) if (st > i) h += arrowV(AX[i], Y(L[i - 1]), Y(L[i]), C.ink, 6) + badge(AX[i], (Y(L[i - 1]) + Y(L[i])) / 2, i + 1);
      if (st >= 5) h += (solved ? arrowV(400, Y(L[4]), Y(q.hf), C.blue, 7) : '<path d="M400 ' + Y(L[4]) + 'V' + Y(q.hf) + '" stroke="' + C.blue + '" stroke-width="5" stroke-dasharray="12 10"/>') + badge(400, (Y(L[4]) + Y(q.hf)) / 2, 'U');
      h += T(1090, 40, 'Step ' + Math.min(st, 5) + ' of 5 (kJ/mol)', 22, end + ' ' + fat);
      LEG.forEach((t, i) => { if (i < st) h += badge(780, 110 + i * 62, i + 1) + T(806, 118 + i * 62, t, 20, fat); });
      if (st >= 5) h += badge(780, 110 + 5 * 62, 'U') + T(806, 118 + 5 * 62, 'lattice energy: ' + (solved ? lat(q).toFixed(0) : '?'), 20, fat, C.blue);
      s.innerHTML = h;
      const words = ['the formation of ' + q.f + ' from its elements, ' + M.say(sg(q.hf) + ' kJ/mol'), 'sublimation of ' + m + ', ' + M.say('+' + q.sub.toFixed(1) + ' kJ/mol'), 'breaking half a mole of chlorine bonds, ' + M.say('+121.3 kJ/mol'), 'ionizing ' + m + ', ' + M.say('+' + q.ie + ' kJ/mol'), 'adding an electron to chlorine, ' + M.say('−349 kJ/mol')];
      s.setAttribute('aria-label', 'Born–Haber cycle for ' + q.f + ' as an energy ladder. Shown so far: ' + words.slice(0, Math.min(st, 5)).join('; ') + '.' + (st >= 5 ? ' The remaining drop from the gaseous ions to the solid is the lattice energy' + (solved ? ', ' + lat(q).toFixed(0) + ' kilojoules per mole.' : ', still unknown.') : ''));
    }
    const SAY = ['', '', 'Sublimation: the solid metal becomes gas atoms. Uphill.', 'Half a mole of Cl–Cl bonds breaks to give chlorine atoms. Uphill.', 'The first ionization energy removes an electron from each metal atom. Uphill.', 'Chlorine’s electron affinity: adding the electron releases energy. Downhill. The gap left is the lattice energy.'];
    $('[data-x]', root).onchange = e => { k = +e.target.value; st = 1; solved = false; $('#bl', root).value = ''; tick(0); tick(1, false); draw(); o.innerHTML = N('Start from ' + BH[k].m + '(s) and ½Cl2(g), and the ΔH°_f of ' + BH[k].f + '(s).'); };
    $('[data-n]', root).onclick = () => { if (st >= 5) { o.textContent = 'All five steps are in. Now find the lattice energy.'; return; } st++; tick(1, st >= 5); draw(); o.innerHTML = N(SAY[st]); };
    $('[data-z]', root).onclick = () => { st = 1; solved = false; tick(1, false); draw(); o.innerHTML = N('Start from ' + BH[k].m + '(s) and ½Cl2(g), and the ΔH°_f of ' + BH[k].f + '(s).'); };
    $('[data-c]', root).onclick = () => { const q = BH[k], U = lat(q), v = val($('#bl', root));
      if (!isFinite(v)) { o.textContent = 'Type the lattice energy as a positive number of kilojoules per mole.'; return; }
      if (Math.abs(Math.abs(v) - U) <= 2) { solved = true; st = 5; tick(1); done.add(k); tick(2, done.size >= 2); draw(); o.innerHTML = '<b>' + N('Yes: ' + U.toFixed(0) + ' kJ/mol.') + '</b> ' + N(q.sub.toFixed(1) + ' + 121.3 + ' + q.ie + ' − 349 + ' + Math.abs(q.hf).toFixed(1) + ' = ' + U.toFixed(1) + ' kJ/mol.') + (v < 0 ? ' Lattice energy is written as a positive number: the energy to pull the solid apart.' : ''); return; }
      o.innerHTML = '<b>Not quite.</b> Add the uphill steps, subtract the electron affinity, and add the size of ΔH°<sub>f</sub>: the solid sits that far below the elements.'; };
    draw(); o.innerHTML = N('Start from Li(s) and ½Cl2(g), and the ΔH°_f of LiCl(s).'); return {};
  };

  /* ================= review: sorting cards and the showdown ================= */
  Labs.decks.kinds10 = [
    { n: 'Exothermic or endothermic', bins: [['Exothermic', 'heat out, ΔH < 0'], ['Endothermic', 'heat in, ΔH > 0']], c: [['Burning propane', 0, 'Combustion releases heat.'], ['Ice melting', 1, 'Melting absorbs heat: ΔH_fus = +6.01 kJ/mol.'], ['Water freezing', 0, 'The reverse of melting releases heat.'], ['Sweat evaporating', 1, 'Evaporation absorbs heat from your skin, which cools you.'], ['Steam condensing', 0, 'Condensing releases the heat of vaporization.'], ['A cold pack', 1, 'Ammonium nitrate dissolving absorbs heat.'], ['A hand warmer', 0, 'Iron rusting releases heat.'], ['Photosynthesis', 1, 'Plants store the sun’s energy in glucose.'], ['HCl(aq) + NaOH(aq) → NaCl(aq) + H2O(l)', 0, 'Neutralization releases about 58 kJ per mole of water.'], ['Cl2(g) → 2Cl(g)', 1, 'Breaking a bond always takes energy.'], ['Na(g) → Na^+(g) + e^−', 1, 'Ionization takes energy.'], ['Na^+(g) + Cl^−(g) → NaCl(s)', 0, 'Ions forming a lattice release the lattice energy.'], ['CaCO3(s) → CaO(s) + CO2(g)', 1, 'Limestone must be heated strongly: ΔH = +179.2 kJ/mol.']] },
    { n: 'Kind of system', bins: [['Open', 'matter and energy cross'], ['Closed', 'energy only'], ['Isolated', 'neither']], c: [['Water boiling in an open pot', 0, 'Steam leaves and heat enters.'], ['A sealed can of soda warming in the sun', 1, 'Heat gets in; the soda cannot get out.'], ['Coffee in a perfect sealed vacuum flask', 2, 'An ideal thermos lets nothing in or out.'], ['A person', 0, 'You take in food and air and give off heat.'], ['The sealed steel bomb of a bomb calorimeter', 1, 'Heat flows to the water; no matter escapes.'], ['A burning candle', 0, 'Wax and air are used up, smoke and heat leave.'], ['A sealed balloon in a freezer', 1, 'It loses heat but keeps its gas.'], ['The universe', 2, 'There is nothing outside it to exchange with.']] }];
  Labs.sets.board.ch10 = [
    ['Energy and work', [['1 cal = how many joules?', '4.184 J, exactly'], ['Sign of q when a system absorbs heat?', 'Positive'], ['ΔU when q = −50 J and w = +80 J?', '+30 J'], ['Work done by a gas expanding into a vacuum?', 'Zero']]],
    ['Enthalpy', [['ΔH is the heat exchanged at constant what?', 'Pressure'], ['Sign of ΔH for an exothermic reaction?', 'Negative'], ['A reaction is doubled. What happens to ΔH?', 'It doubles'], ['ΔH to melt 1 mol of ice?', '+6.01 kJ'], ]],
    ['Calorimetry', [['Specific heat of liquid water?', '4.184 J/g·°C'], ['The equation with specific heat?', 'q = smΔT'], ['Which calorimeter works at constant volume?', 'The bomb calorimeter'], ['Heat to warm 10.0 g of water by 5.0 °C?', '209 J']]],
    ['Hess and formation', [['ΔH°_f of O2(g)?', 'Zero'], ['Hess’s law works because enthalpy is a…?', 'State function'], ['ΔH°_rxn = products minus what?', 'Reactants, each times its coefficient'], ['Standard state of carbon?', 'Graphite']]],
    ['Bonds and lattices', [['Breaking a bond: exothermic or endothermic?', 'Endothermic'], ['Strongest: C–C, C=C or C≡C?', 'C≡C'], ['Can lattice energy be measured directly?', 'No: a Born–Haber cycle finds it'], ['Larger lattice energy: NaCl or MgO?', 'MgO']]]];
})();
