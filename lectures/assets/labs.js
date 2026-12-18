/* Live labs for Chapter 1. Every lab runs from ordinary buttons and sliders, so it works by mouse, touch or keyboard,
   and every picture has a text description that changes with it. */
(() => {
  const M = window.M, N = M.N, esc = M.esc, Labs = window.Labs = {};
  const $ = (s, r) => r.querySelector(s), $$ = (s, r) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion:reduce)');
  const C = { blue: '#003087', navy: '#001B4E', gold: '#F1C400', sky: '#6CACE4', mist: '#EAF3FB', pen: '#B3261E', line: '#7C93B3', ink: '#13223D' };
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const press = (bs, on) => bs.forEach(b => b.setAttribute('aria-pressed', b === on));
  const out = '<p class="out" role="status"></p>';
  /* a numbered procedure: each step holds its own controls, and its number turns green when the step is done */
  const proc = items => '<ol class="proc" role="list">' + items.map((h, i) => '<li><span class="pn" aria-hidden="true">' + (i + 1) + '</span><div class="pb"><span class="sr">Step ' + (i + 1) + '<span class="pd"></span>. </span>' + h + '</div></li>').join('') + '</ol>';
  const ticks = root => { const li = $$('.proc > li', root); return (i, on = true) => { if (!li[i]) return; li[i].classList.toggle('done', on); $('.pd', li[i]).textContent = on ? ', done' : ''; }; };
  const T = (x, y, s, o = '') => '<text x="' + x + '" y="' + y + '" font-size="26" font-weight="600" fill="' + C.ink + '" ' + o + '>' + s + '</text>';
  function canvas(root, w, h) {
    const c = $('canvas', root), d = Math.min(2, window.devicePixelRatio || 1); c.width = w * d; c.height = h * d; c.style.aspectRatio = w + '/' + h;
    const x = c.getContext('2d'); x.scale(d, d); return x;
  }
  const loop = fn => { let id = 0, t0; const f = t => { id = requestAnimationFrame(f); fn(Math.min(.05, (t - (t0 || t)) / 1000)); t0 = t; }; return { on() { if (!id) { t0 = 0; id = requestAnimationFrame(f); } }, off() { cancelAnimationFrame(id); id = 0; }, get live() { return !!id; } }; };

  Labs.sets = { chain: {}, board: {} }; // other chapters add their own problems here

  /* ================= cover: a crystal melts, then boils ================= */
  Labs.cover = root => {
    const W = 1920, H = 1080, x = canvas(root, W, H), m = new MD(150, 48, 27, .1, .02), S = 40, b = $('button', root.closest('.slide')); m.lattice(15);
    const draw = () => { x.clearRect(0, 0, W, H); for (let i = 0; i < m.n; i++) { const a = m.x[i] * S, b = m.y[i] * S, clear = innerWidth > 1000 ? Math.max((a - 1210) / 90, (440 - b) / 90) : 1; /* fade out before the title */ if (clear <= 0) continue; x.globalAlpha = Math.min(1, clear); x.beginPath(); x.arc(a, b, 19, 0, 7); x.fillStyle = i % 9 === 0 ? C.gold : C.sky; x.fill(); } x.globalAlpha = 1; };
    for (let i = 0; i < m.n; i++) { m.x[i] += 13; m.y[i] -= 12.5; } m.force();
    let t = 0; const l = loop(dt => { t += dt; m.T = t < .6 ? .1 : t < 2 ? .5 : 2.2; m.step(9, .008, t < 2 ? .6 : 1.4); draw(); if (t > 4.8) stop(); });
    const stop = () => { l.off(); b.textContent = t > 4.8 ? 'Play motion again' : 'Play motion'; };
    const play = () => { if (t > 4.8) { t = 0; m.T = .1; m.lattice(15); for (let i = 0; i < m.n; i++) { m.x[i] += 13; m.y[i] -= 12.5; } m.force(); } l.on(); b.textContent = 'Pause motion'; };
    b.onclick = () => l.live ? stop() : play(); draw();
    return { show() { if (!calm.matches && t === 0) play(); }, hide: stop };
  };

  /* ================= powers of ten ================= */
  Labs.powers = root => {
    const P = [['T', 12], ['G', 9], ['M', 6], ['k', 3], ['', 0], ['d', -1], ['c', -2], ['m', -3], ['µ', -6], ['n', -9], ['p', -12]];
    const O = [['Hydrogen atom', 1.06e-10, '1.06 × 10^−10 m', '106 pm'], ['Buckyball (C₆₀)', 1e-9, '1.0 × 10^−9 m', '1.0 nm'], ['Coronavirus', 1e-7, '1.0 × 10^−7 m', '0.10 µm (or 1.0 × 10^2 nm)'], ['Red blood cell', 8e-6, '8 × 10^−6 m', '8 µm'], ['Human egg cell', 1.2e-4, '1.2 × 10^−4 m', '0.12 mm'], ['Penny', 1.905e-2, '1.905 × 10^−2 m', '1.905 cm'], ['Basketball', 2.4e-1, '2.4 × 10^−1 m', '2.4 dm (or 24 cm)'], ['The Wheel in Orlando', 122, '1.22 × 10^2 m', '0.122 km'], ['Hurricane eye', 4e4, '4 × 10^4 m', '40 km'], ['Moon', 3.47e6, '3.47 × 10^6 m', '3.47 Mm'], ['Earth', 1.27e7, '1.27 × 10^7 m', '12.7 Mm'], ['Sun', 1.39e9, '1.39 × 10^9 m', '1.39 Gm'], ['Earth’s orbit', 2.99e11, '2.99 × 10^11 m', '0.299 Tm']];
    root.className = 'lab side';
    root.innerHTML = '<div class="pic"><canvas role="img"></canvas></div><div class="ctl"><div><label for="pz">Zoom</label><input id="pz" type="range" min="-10.6" max="12" step="0.1" value="-0.2"></div><fieldset><legend>Jump to a scale</legend><div class="row">' + P.map(([p, e]) => '<button type="button" data-e="' + e + '">' + p + 'm</button>').join('') + '</div></fieldset><p class="val"></p><div class="row"><button type="button" class="go" data-q>Which prefix fits?</button><button type="button" data-a hidden>Show answer</button></div>' + out + '</div>';
    const W = 1120, H = 640, x = canvas(root, W, H), z = $('#pz', root), o = $('.out', root), v = $('.val', root), cv = $('canvas', root); let cur = -.2, goal = -.2, q = -1, bag = [];
    const near = e => P.reduce((a, b) => Math.abs(b[1] - e) < Math.abs(a[1] - e) ? b : a);
    const l = loop(dt => { cur += (goal - cur) * Math.min(1, dt * 5); if (Math.abs(goal - cur) < .004) { cur = goal; l.off(); } draw(); });
    function draw() {
      const view = 10 ** cur, s = W / view; x.fillStyle = C.mist; x.fillRect(0, 0, W, H); const vis = [];
      O.map((ob, i) => [ob, i]).reverse().forEach(([[n, d, , a], i]) => {
        const D = d * s; if (D < 5 || D > 9e4) return; const side = i % 2 ? 1 : -1, cx = W / 2 + side * D * .62, cy = H / 2 - 20;
        x.beginPath(); x.arc(cx, cy, D / 2, 0, 7); x.fillStyle = i % 3 === 0 ? '#FFE680' : i % 3 === 1 ? '#FFFFFF' : '#BBD9F3'; x.fill(); x.lineWidth = 4; x.strokeStyle = C.blue; x.stroke();
        if (D > 34 && D < 2600) { x.fillStyle = C.ink; x.textAlign = 'center'; const big = D > 300, ty = big ? cy : cy + D / 2 + 34, tx = big ? Math.max(170, Math.min(W - 170, cx)) : cx + (side < 0 ? D / 2 : -D / 2); if (!big) x.textAlign = side < 0 ? 'right' : 'left'; x.font = '700 28px "Open Sans",Arial'; x.fillText(n, tx, ty); if (q !== i) { x.font = '600 25px "Open Sans",Arial'; x.fillText(M.uni(a.replace(/ \(.*/, '')), tx, ty + 34); } vis.push(n); }
      });
      const e = Math.floor(cur - .25), b = 10 ** e * s; x.strokeStyle = C.navy; x.lineWidth = 6; x.beginPath(); x.moveTo(50, H - 60); x.lineTo(50 + b, H - 60); x.moveTo(50, H - 76); x.lineTo(50, H - 44); x.moveTo(50 + b, H - 76); x.lineTo(50 + b, H - 44); x.stroke();
      x.fillStyle = C.navy; x.textAlign = 'left'; x.font = '700 28px "Open Sans",Arial'; x.fillText(len(e), 62, H - 84);
      const p = near(cur - .4); v.innerHTML = p[1] ? N('1 ' + p[0] + 'm = 10^' + String(p[1]).replace('-', '−') + ' m') : N('1 m'); cv.setAttribute('aria-label', 'Circles drawn to scale. The picture is about ' + M.say(len(Math.round(cur))) + ' wide. In view: ' + (vis.join(', ') || 'nothing yet') + '.');
      z.setAttribute('aria-valuetext', 'about ' + M.say(len(Math.round(cur))) + ' wide');
    }
    const len = e => { const p = [...P].filter(a => a[1] <= e && a[1] % 3 === 0)[0] || P[10], k = e - p[1]; return 10 ** k + ' ' + p[0] + 'm'; };
    const to = e => { goal = e; z.value = e; if (calm.matches) { cur = e; draw(); } else l.on(); };
    z.oninput = () => { goal = +z.value; cur = goal; draw(); };
    $$('[data-e]', root).forEach(b => b.onclick = () => to(+b.dataset.e + .45));
    $('[data-q]', root).onclick = () => { if (!bag.length) bag = shuffle(O.keys()); q = bag.pop(); const ob = O[q]; to(Math.log10(ob[1]) + .5); o.innerHTML = '<b>' + ob[0] + ':</b> ' + N(ob[2]) + ' across. Write it with a prefix.'; $('[data-a]', root).hidden = false; };
    $('[data-a]', root).onclick = e => { const ob = O[q]; o.innerHTML = '<b>' + ob[0] + ':</b> ' + N(ob[2]) + ' is ' + N(ob[3]) + '.'; q = -1; e.target.hidden = true; $('[data-q]', root).focus(); draw(); };
    document.fonts?.ready.then(draw); draw(); return { show: draw, hide: () => l.off() };
  };

  /* ================= three thermometers ================= */
  Labs.thermo = root => {
    const L = [[100, 'Water boils'], [37, 'Human body'], [0, 'Water freezes'], [-78.5, 'Dry ice turns to gas'], [-195.8, 'Nitrogen boils'], [-273.15, 'Absolute zero']];
    root.className = 'lab side';
    root.innerHTML = '<div class="pic"><svg viewBox="0 0 1120 650" role="img"></svg></div><div class="ctl"><div><label for="tz">Temperature</label><input id="tz" type="range" min="-273.15" max="140" step="0.05" value="25"></div><fieldset><legend>Go to</legend><div class="row">' + L.map(([t, n], i) => '<button type="button" data-l="' + i + '">' + n + '</button>').join('') + '</div></fieldset><div class="row"><button type="button" class="go" data-q>Quiz: hide two scales</button><button type="button" data-a hidden>Show all three</button></div>' + out + '</div>';
    const s = $('svg', root), z = $('#tz', root), o = $('.out', root), a = $('[data-a]', root); let t = 25, hide = '';
    const y = c => 560 - (c + 273.15) / 413.15 * 500, f1 = v => (Math.sign(v) * Math.round(Math.abs(v) * 10 + 1e-6) / 10).toFixed(1).replace('-', '−'), K = c => c + 273.15, F = c => c * 9 / 5 + 32;
    function draw() {
      let h = ''; const cols = [['K', 'kelvin', 300, K, c => c - 273.15, [0, 100, 200, 300, 400]], ['°C', 'Celsius', 610, c => c, c => c, [-200, -100, 0, 100]], ['°F', 'Fahrenheit', 920, F, f => (f - 32) * 5 / 9, [-400, -300, -200, -100, 0, 100, 200]]];
      cols.forEach(([u, name, cx, fn, inv, tk]) => {
        const hid = hide && hide !== u; h += '<rect x="' + (cx - 24) + '" y="36" width="48" height="536" rx="24" fill="#fff" stroke="' + C.blue + '" stroke-width="5"/><circle cx="' + cx + '" cy="592" r="40" fill="' + C.blue + '"/><rect x="' + (cx - 12) + '" y="' + y(t) + '" width="24" height="' + (592 - y(t)) + '" fill="' + C.blue + '"/>';
        tk.forEach(v => { const p = y(inv(v)); if (!hid) h += '<line x1="' + (cx + 24) + '" x2="' + (cx + 40) + '" y1="' + p + '" y2="' + p + '" stroke="' + C.blue + '" stroke-width="4"/>' + T(cx + 48, p + 9, String(v).replace('-', '−'), 'style="font-size:24px"'); });
        const py = Math.max(60, Math.min(560, y(t))); h += '<rect x="' + (cx - 196) + '" y="' + (py - 34) + '" width="164" height="68" rx="14" fill="' + C.gold + '" stroke="' + C.navy + '" stroke-width="3"/><text x="' + (cx - 114) + '" y="' + (py + 11) + '" text-anchor="middle" font-size="31" font-weight="700" fill="' + C.navy + '">' + (hid ? '? ' + u : f1(fn(t)) + ' ' + u) + '</text>';
      });
      s.innerHTML = h; const all = [['K', f1(K(t)) + ' K'], ['°C', f1(t) + ' °C'], ['°F', f1(F(t)) + ' °F']].filter(q => !hide || q[0] === hide).map(q => M.say(q[1]));
      s.setAttribute('aria-label', 'Three thermometers side by side, all at the same temperature: ' + all.join(', ') + (hide ? '. The other two scales are hidden.' : '.')); z.setAttribute('aria-valuetext', all.join(', '));
    }
    const work = () => o.innerHTML = N('K: ' + f1(t) + ' °C + 273.15 = ' + f1(K(t)) + ' K') + '<br>' + M.EQ([{ n: [{ t: '9', u: '°F' }], d: [{ t: '5', u: '°C', x: 1 }] }, '×', { t: f1(t), u: '°C', x: 1 }, '+', { t: '32', u: '°F' }, '=', { t: f1(F(t)), u: '°F' }], { cls: 'xs' });
    z.oninput = () => { t = +z.value; hide = ''; a.hidden = true; o.textContent = ''; draw(); };
    $$('[data-l]', root).forEach(b => b.onclick = () => { const [c, n] = L[b.dataset.l]; t = c; z.value = c; hide = ''; a.hidden = true; draw(); o.innerHTML = '<b>' + n + ':</b> ' + N(f1(c) + ' °C = ' + f1(K(c)) + ' K = ' + f1(F(c)) + ' °F'); });
    $('[data-q]', root).onclick = () => { const r = ['K', '°C', '°F'][Math.floor(Math.random() * 3)]; t = Math.round(Math.random() * 380 - 260); z.value = t; hide = r; a.hidden = false; draw(); o.innerHTML = 'You can read only one scale: <b>' + N({ K: f1(K(t)) + ' K', '°C': f1(t) + ' °C', '°F': f1(F(t)) + ' °F' }[r]) + '</b>. Work out the other two.'; };
    a.onclick = () => { hide = ''; a.hidden = true; draw(); work(); $('[data-q]', root).focus(); };
    draw(); return {};
  };

  /* ================= density tank ================= */
  Labs.density = root => {
    const B = [['A', 3.00, '27.0', '13.5', 'Pine wood', .50], ['B', 3.00, '27.0', '24.8', 'Ice', .92], ['C', 2.50, '15.6', '14.8', 'Polyethylene (milk jug)', .95], ['D', 2.00, '8.00', '21.6', 'Aluminum', 2.70], ['E', 1.50, '3.38', '26.6', 'Iron', 7.87], ['F', 1.00, '1.00', '19.3', 'Gold', 19.3]];
    const Q = [['Ethanol', .79, '#FFFFFF'], ['Water', 1.00, '#CFE5F8'], ['Corn syrup', 1.4, '#FFE9A0'], ['Mercury', 13.6, '#B9C3D0']];
    root.className = 'lab side';
    root.innerHTML = '<div class="pic"><svg viewBox="0 0 900 650" role="img"></svg></div><div class="ctl"><fieldset><legend>Mystery block</legend><div class="row">' + B.map((b, i) => '<button type="button" data-b="' + i + '">' + b[0] + '</button>').join('') + '</div></fieldset><fieldset><legend>Liquid</legend><div class="row">' + Q.map((b, i) => '<button type="button" data-q="' + i + '">' + b[0] + '</button>').join('') + '</div></fieldset><p class="given"></p><div class="row"><button type="button" data-d>Show density</button><button type="button" class="go" data-go>Drop it</button></div>' + out + '</div>';
    const s = $('svg', root), o = $('.out', root); let b = 1, q = 1, y = 90, vy = 0, st = 'up', wait = 0;
    const top = 250, bot = 610, size = () => 46 * B[b][1] + 20;
    const goal = () => { const f = B[b][5] / Q[q][1], h = size(); return f < 1 ? top - h + f * h : bot - h; };
    const f2 = (v, n) => v.toFixed(n);
    function draw() {
      const h = size(), f = B[b][5] / Q[q][1]; s.innerHTML = '<rect x="150" y="' + top + '" width="600" height="' + (bot - top) + '" fill="' + Q[q][2] + '"/><line x1="150" x2="750" y1="' + top + '" y2="' + top + '" stroke="' + C.blue + '" stroke-width="4"/><path d="M140 170V620H760V170" fill="none" stroke="' + C.blue + '" stroke-width="9" stroke-linejoin="round"/><rect x="' + (580 - h / 2) + '" y="' + y + '" width="' + h + '" height="' + h + '" rx="8" fill="' + C.gold + '" stroke="' + C.navy + '" stroke-width="6"/><text x="580" y="' + (y + h / 2 + 12) + '" text-anchor="middle" font-size="36" font-weight="800" fill="' + C.navy + '">' + B[b][0] + '</text>' + '<text x="172" y="' + (bot - 18) + '" font-size="27" font-weight="700" fill="' + C.ink + '">' + Q[q][0] + ', ' + Q[q][1].toFixed(q === 3 || q === 2 ? 1 : 2) + ' g/cm³</text>';
      s.setAttribute('aria-label', 'A tank of ' + Q[q][0].toLowerCase() + '. Block ' + B[b][0] + (st === 'up' ? ' is held above the surface.' : f < 1 ? ' floats with about ' + Math.round(100 * f) + ' percent of it under the surface.' : ' rests on the bottom.'));
    }
    const l = loop(dt => {
      const h = size(), f = B[b][5] / Q[q][1]; wait += dt; for (let i = 0; i < 4; i++) { const d = dt / 4, sub = Math.max(0, Math.min(1, (y + h - top) / h)), a = 1500 * (1 - Math.min(sub / f, 6)) - (sub > 0 ? 5.5 * sub : 0) * vy; vy += a * d; y += vy * d; if (y > bot - h) { y = bot - h; vy *= -.15; } }
      if (wait > 4.2 || (wait > .8 && Math.abs(vy) < 4 && Math.abs(y - goal()) < 2)) { y = goal(); l.off(); tell(); } draw();
    });
    const tell = () => { const D = B[b], L = Q[q], f = D[5] / L[1], dl = L[1].toFixed(q > 1 ? 1 : 2), db = D[5] >= 10 ? D[5].toFixed(1) : D[5].toFixed(2); o.innerHTML = '<b>It ' + (f < 1 ? 'floats' : 'sinks') + '.</b> ' + N(db + ' g/cm^3') + ' is ' + (f < 1 ? 'less' : 'greater') + ' than ' + N(dl + ' g/cm^3') + (f < 1 ? ', with about ' + Math.round(100 * f) + '% of the block under the surface.' : '.') + ' Block ' + D[0] + ' is ' + D[4].replace(/^[A-Z]/, c => c.toLowerCase()) + '.'; };
    function pick() {
      l.off(); st = 'up'; y = 250 - size() - 60; vy = 0; wait = 0; press($$('[data-b]', root), $('[data-b="' + b + '"]', root)); press($$('[data-q]', root), $('[data-q="' + q + '"]', root));
      $('.given', root).innerHTML = 'Block ' + B[b][0] + ': edge ' + N(B[b][1].toFixed(2) + ' cm') + ', mass ' + N(B[b][3] + ' g') + '. Will it float or sink?'; o.textContent = ''; draw();
    }
    $$('[data-b]', root).forEach(e => e.onclick = () => { b = +e.dataset.b; pick(); }); $$('[data-q]', root).forEach(e => e.onclick = () => { q = +e.dataset.q; pick(); });
    $('[data-d]', root).onclick = () => { const D = B[b], e = D[1].toFixed(2); o.innerHTML = N('V = (' + e + ' cm)^3 = ' + D[2] + ' cm^3') + M.EQ(['d =', { n: [{ t: D[3], u: 'g' }], d: [{ t: D[2], u: 'cm^3' }] }, '=', { t: D[5] >= 10 ? '19.3' : M.sig(+D[3] / +D[2], 3), u: 'g/cm^3' }], { cls: 'xs' }); };
    $('[data-go]', root).onclick = () => { if (st !== 'up') { const t = o.innerHTML; pick(); } st = 'down'; o.textContent = ''; if (calm.matches) { y = goal(); draw(); tell(); } else l.on(); };
    pick(); return { hide: () => l.off() };
  };

  /* ================= read the ruler, read the cylinder ================= */
  Labs.measure = root => {
    root.className = 'lab side';
    root.innerHTML = '<div class="pic"><svg viewBox="0 0 1120 650" role="img"></svg></div><div class="ctl"><fieldset><legend>Instrument</legend><div class="row"><button type="button" data-m="cm">Ruler marked in cm</button><button type="button" data-m="mm">Ruler marked in mm</button><button type="button" data-m="cyl">Graduated cylinder</button></div></fieldset><p class="ask"></p><div class="row"><button type="button" data-n>New sample</button><button type="button" class="go" data-a>Show the reading</button></div>' + out + '</div>';
    const s = $('svg', root), o = $('.out', root); let mode = 'cm', len = 6.37, vol = 26.4;
    const X = v => 60 + v * 100;
    function draw() {
      let h = '';
      if (mode !== 'cyl') {
        h += '<rect x="60" y="190" width="' + (len * 100) + '" height="110" rx="6" fill="' + C.gold + '" stroke="' + C.navy + '" stroke-width="5"/><line x1="' + X(len) + '" x2="' + X(len) + '" y1="300" y2="' + (mode === 'cm' ? 372 : 372) + '" stroke="' + C.pen + '" stroke-width="3"/><rect x="36" y="310" width="1060" height="170" rx="8" fill="#fff" stroke="' + C.blue + '" stroke-width="5"/>';
        for (let i = 0; i <= 10; i++) { h += '<line x1="' + X(i) + '" x2="' + X(i) + '" y1="312" y2="382" stroke="' + C.ink + '" stroke-width="5"/><text x="' + X(i) + '" y="424" text-anchor="middle" font-size="36" font-weight="700" fill="' + C.ink + '">' + i + '</text>'; if (mode === 'mm' && i < 10) for (let j = 1; j < 10; j++) h += '<line x1="' + X(i + j / 10) + '" x2="' + X(i + j / 10) + '" y1="312" y2="' + (j === 5 ? 362 : 346) + '" stroke="' + C.ink + '" stroke-width="2.5"/>'; }
        h += '<text x="1070" y="466" text-anchor="end" font-size="28" font-weight="700" fill="' + C.ink + '">cm</text><line x1="' + X(len) + '" x2="' + X(len) + '" y1="300" y2="392" stroke="' + C.pen + '" stroke-width="3"/>';
        s.setAttribute('aria-label', 'A gold bar starts at 0 centimeters on a ruler numbered from 0 to 10 centimeters, with a mark every ' + (mode === 'cm' ? 'centimeter. The bar ends between the ' + Math.floor(len) + ' and ' + (Math.floor(len) + 1) + ' centimeter marks, ' + frac(len - Math.floor(len)) : 'millimeter. The bar ends between ' + (Math.floor(len * 10) / 10).toFixed(1) + ' and ' + (Math.floor(len * 10) / 10 + .1).toFixed(1) + ' centimeters, ' + frac(len * 10 - Math.floor(len * 10))) + '.');
      } else {
        const lo = Math.floor(vol / 10) * 10, Y = v => 560 - (v - lo + 1) * 42; h += '<path d="M400 60V620M720 60V620" stroke="' + C.blue + '" stroke-width="9"/><path d="M405 ' + (Y(vol) - 26) + 'Q408 ' + Y(vol) + ' 560 ' + Y(vol) + 'T715 ' + (Y(vol) - 26) + 'V620H405Z" fill="#A9CFF0"/><path d="M405 ' + (Y(vol) - 26) + 'Q408 ' + Y(vol) + ' 560 ' + Y(vol) + 'T715 ' + (Y(vol) - 26) + '" fill="none" stroke="' + C.blue + '" stroke-width="5"/>';
        for (let v = lo - 1; v <= lo + 11; v++) { const big = v % 5 === 0; h += '<line x1="405" x2="' + (big ? 520 : 465) + '" y1="' + Y(v) + '" y2="' + Y(v) + '" stroke="' + C.ink + '" stroke-width="' + (big ? 5 : 3) + '"/>'; if (big) h += '<text x="380" y="' + (Y(v) + 12) + '" text-anchor="end" font-size="36" font-weight="700" fill="' + C.ink + '">' + v + '</text>'; }
        h += '<text x="752" y="92" font-size="28" font-weight="700" fill="' + C.ink + '">mL, marked every 1 mL</text>';
        s.setAttribute('aria-label', 'Close view of a graduated cylinder marked every 1 milliliter. The bottom of the curved surface lies between ' + Math.floor(vol) + ' and ' + (Math.floor(vol) + 1) + ' milliliters, ' + frac(vol - Math.floor(vol)) + '.');
      }
      s.innerHTML = h;
    }
    const frac = f => f < .13 ? 'just past the lower mark' : f < .38 ? 'about a quarter of the way to the next mark' : f < .63 ? 'about halfway to the next mark' : f < .88 ? 'about three quarters of the way to the next mark' : 'just short of the next mark';
    const ask = () => { $('.ask', root).innerHTML = mode === 'cyl' ? 'What volume do you read? Use the <b>bottom</b> of the curve. Write every certain digit, plus one estimated digit.' : 'How long is the gold bar? Write every certain digit, plus one estimated digit.'; };
    const set = m => { mode = m; press($$('[data-m]', root), $('[data-m="' + m + '"]', root)); o.textContent = ''; ask(); draw(); };
    $$('[data-m]', root).forEach(b => b.onclick = () => set(b.dataset.m));
    $('[data-n]', root).onclick = () => { len = Math.round(120 + Math.random() * 840) / 100; vol = Math.round(110 + Math.random() * 380) / 10; o.textContent = 'New sample. Read it, then compare with a neighbor.'; draw(); };
    $('[data-a]', root).onclick = () => {
      const [v, u, d] = mode === 'cm' ? [len, 'cm', 1] : mode === 'mm' ? [len, 'cm', 2] : [vol, 'mL', 1], t = v.toFixed(d), e = (10 ** -d).toFixed(d), sf = t.replace('.', '').replace(/^0+/, '').length;
      o.innerHTML = '<b>' + N(t + ' ' + u) + '</b>, give or take ' + N(e + ' ' + u) + '. Certain: ' + t.slice(0, -1).replace(/\.$/, '') + '. Estimated: the last digit, ' + t.slice(-1) + '. That is ' + sf + ' significant figures' + (mode === 'cm' ? '. Now try the same bar on the finer ruler.' : '.');
    };
    set('cm'); return {};
  };

  /* ================= significant figure spotter ================= */
  Labs.sigfig = root => {
    // marks: s significant, n not significant, a ambiguous
    const A = [['0.00450', 'g', 'nnnsss', 'Zeros in front only place the decimal point. The last zero counts because the number has a decimal point.'], ['305', 'cm', 'sss', 'A zero between nonzero digits always counts.'], ['2.400', 'L', 'ssss', 'Zeros at the end count when there is a decimal point.'], ['70.03', 'mL', 'ssss', 'Both zeros sit between nonzero digits.'], ['1500', 'm', 'ssaa', 'With no decimal point, zeros at the end might or might not count. Scientific notation settles it: 1.5 × 10^3 m has two significant figures, and 1.500 × 10^3 m has four.'], ['0.030', 'm', 'nnsn'.replace(/n$/, 's'), 'The zeros in front do not count. The zero at the end does.'], ['100.0', '°C', 'ssss', 'The decimal point makes every zero here count.'], ['7.00', '× 10^−4 mol', 'sss', 'Every digit in front of the power of ten counts. The power of ten itself never does.'], ['0.5060', 'g', 'nssss', 'The zero in front does not count. The other two do.'], ['20,300', 'kg', 'sssaa', 'The middle zero counts. The two at the end are ambiguous without a decimal point.'], ['12', 'eggs', 'ee', 'You counted these, so 12 is exact. An exact number has no limit on its significant figures and never limits an answer.']];
    root.className = 'lab'; root.style.gridTemplateRows = 'auto 1fr auto';
    root.innerHTML = '<p class="ask"></p><div class="digits" role="group" aria-label="Digits"></div><div class="stack" style="gap:1.6rem"><div class="row"><button type="button" class="go" data-c>Check</button><button type="button" data-n>Next number</button></div>' + out + '</div>';
    const d = $('.digits', root), o = $('.out', root); let i = -1;
    function next() {
      i = (i + 1) % A.length; const [t, u] = A[i]; o.textContent = ''; let k = 0;
      $('.ask', root).innerHTML = '<b>Number ' + (i + 1) + ' of ' + A.length + '.</b> Select every digit that is significant. Call them out from your seat: “counts” or “doesn’t count.”';
      d.innerHTML = [...t].map(c => /\d/.test(c) ? '<button type="button" aria-pressed="false" data-k="' + k++ + '"><span>' + c + '</span><small>&nbsp;</small><span class="sr">digit ' + k + '</span></button>' : '<span class="plain">' + c + '</span>').join('') + '<span class="plain" style="font-size:.5em">' + M.vis(u) + '</span>';
      $$('button', d).forEach(b => b.onclick = () => { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); $('small', b).innerHTML = b.getAttribute('aria-pressed') === 'true' ? 'counts' : '&nbsp;'; });
    }
    $('[data-n]', root).onclick = () => { next(); $('button', d).focus({ preventScroll: true }); };
    $('[data-c]', root).onclick = () => {
      const [t, u, m, why] = A[i]; let ok = true; const n = (m.match(/s/g) || []).length;
      $$('button', d).forEach((b, k) => { const on = b.getAttribute('aria-pressed') === 'true', c = m[k]; if ((c === 's' && !on) || (c === 'n' && on)) ok = false; $('small', b).textContent = { s: 'counts', n: 'does not', a: 'unclear', e: 'exact' }[c]; b.setAttribute('aria-pressed', c === 's' || c === 'e'); });
      const cnt = m.includes('e') ? 'Exact number.' : m.includes('a') ? 'At least ' + n + ' significant figures.' : n + ' significant figure' + (n > 1 ? 's' : '') + '.';
      o.innerHTML = '<b>' + (m.includes('e') || m.includes('a') ? '' : ok ? 'Correct. ' : 'Not quite. ') + cnt + '</b> ' + N(why);
    };
    next(); return {};
  };

  /* ================= darts: accuracy and precision ================= */
  Labs.darts = root => {
    const Y = [[9, 1.1], [0, 1.2], [1.2, 7], [10, 6]], R = 290, cm = R / 20;
    root.className = 'lab side';
    root.innerHTML = '<div class="pic"><svg viewBox="0 0 700 650" role="img"></svg></div><div class="ctl"><fieldset><legend>Mystery thrower</legend><div class="row">' + [1, 2, 3, 4].map(n => '<button type="button" data-t="' + (n - 1) + '">' + n + '</button>').join('') + '<button type="button" data-a>Show the numbers</button></div></fieldset><fieldset><legend style="margin-top:.8rem">Or set your own thrower</legend><label for="dof">Aim: <span id="dofv"></span></label><input id="dof" type="range" min="0" max="14" step="0.5" value="0"><label for="dsp">Scatter: <span id="dspv"></span></label><input id="dsp" type="range" min="0.5" max="8" step="0.5" value="2"><button type="button" class="go" data-g>Throw 6 darts</button></fieldset>' + out + '</div>';
    const s = $('svg', root), o = $('.out', root), a = $('#dof', root), b = $('#dsp', root); let P = [];
    const gs = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(6.283 * Math.random());
    const lab = () => { $('#dofv', root).textContent = (+a.value).toFixed(1) + ' cm off center'; $('#dspv', root).textContent = 'about ' + (+b.value).toFixed(1) + ' cm'; a.setAttribute('aria-valuetext', a.value + ' centimeters off center'); b.setAttribute('aria-valuetext', b.value + ' centimeters'); };
    const st = () => { const mx = P.reduce((q, p) => q + p[0], 0) / P.length, my = P.reduce((q, p) => q + p[1], 0) / P.length; return { off: Math.hypot(mx, my), sp: Math.sqrt(P.reduce((q, p) => q + (p[0] - mx) ** 2 + (p[1] - my) ** 2, 0) / (P.length - 1) / 2) }; };
    function draw() {
      let h = ''; [[20, '#fff'], [15, '#BBD9F3'], [10, '#fff'], [5, '#BBD9F3'], [1.8, C.gold]].forEach(([r, f]) => h += '<circle cx="350" cy="325" r="' + r * cm + '" fill="' + f + '" stroke="' + C.blue + '" stroke-width="4"/>');
      P.forEach(([x, y]) => h += '<circle cx="' + (350 + x * cm) + '" cy="' + (325 + y * cm) + '" r="11" fill="' + C.pen + '" stroke="#fff" stroke-width="4"/>'); s.innerHTML = h;
      if (P.length) { const q = st(); s.setAttribute('aria-label', 'A round target with ' + P.length + ' darts. They are ' + (q.sp < 2.5 ? 'close together' : 'spread out') + ' and, on average, ' + (q.off < 3.2 ? 'centered on the bull’s-eye.' : 'well away from the bull’s-eye.')); } else s.setAttribute('aria-label', 'An empty round target.');
    }
    function thr(off, sp, mystery) { const an = Math.random() * 6.283; do { P = Array.from({ length: 6 }, () => [off * Math.cos(an) + sp * gs(), off * Math.sin(an) + sp * gs()]); var q = st(); } while (P.some(p => Math.hypot(...p) > 19.5) || (mystery && ((off < 3) !== (q.off < 3) || (sp < 2) !== (q.sp < 2)))); o.textContent = ''; draw(); }
    $$('[data-t]', root).forEach(e => e.onclick = () => { press($$('[data-t]', root), e); thr(...Y[e.dataset.t], 1); o.textContent = 'Thrower ' + (+e.dataset.t + 1) + ' has thrown 6 darts. What do you say?'; });
    $('[data-a]', root).onclick = () => { if (!P.length) return o.textContent = 'Throw some darts first.'; const q = st(), A = q.off < 3.2, B = q.sp < 2.5; o.innerHTML = '<b>' + (A && B ? 'Accurate and precise.' : B ? 'Precise, but not accurate.' : A ? 'Accurate on average, but not precise.' : 'Neither accurate nor precise.') + '</b> The average lands ' + N(q.off.toFixed(1) + ' cm') + ' from the center. The darts scatter by about ' + N(q.sp.toFixed(1) + ' cm') + '.'; };
    a.oninput = b.oninput = lab; $('[data-g]', root).onclick = () => { press($$('[data-t]', root), null); thr(+a.value, +b.value); $('[data-a]', root).click(); };
    lab(); draw(); return {};
  };

  /* ================= unit chain: dimensional analysis you build ================= */
  Labs.chain = (root, o0 = {}) => {
    // a factor is [[number text, value, unit], [number text, value, unit], cubed?]
    const F = (a, av, au, b, bv, bu, c) => ({ s: [[a, c ? av ** 3 : av, au], [b, c ? bv ** 3 : bv, bu]], c });
    const PR = o0.set ? Labs.sets.chain[o0.set](F) : [
      { q: 'A finger-stick test needs 120. µL of blood. How many liters is that?', s: [['120.', 120, 'µL']], w: 'L', sf: 3, f: [F('1', 1, 'L', '1000', 1000, 'mL'), F('1', 1, 'mL', '1000', 1000, 'µL'), F('1', 1, 'L', '1.057', 1.057, 'qt')] },
      { q: 'You walk 1.5 mi to class. How many kilometers is that?', s: [['1.5', 1.5, 'mi']], w: 'km', sf: 2, f: [F('1', 1, 'mi', '5280', 5280, 'ft'), F('1', 1, 'ft', '12', 12, 'in'), F('1', 1, 'in', '2.54', 2.54, 'cm'), F('1', 1, 'm', '100', 100, 'cm'), F('1', 1, 'km', '1000', 1000, 'm')] },
      { q: 'You drive I-4 at 65 mi/h. How fast is that in meters per second?', s: [['65', 65, 'mi'], ['1', 1, 'h']], w: 'm/s', sf: 2, f: [F('1', 1, 'mi', '1.609', 1.609, 'km'), F('1', 1, 'km', '1000', 1000, 'm'), F('1', 1, 'h', '60', 60, 'min'), F('1', 1, 'min', '60', 60, 's')] },
      { q: 'Water has a density of 1.00 g/cm^3. What is that in pounds per cubic foot?', s: [['1.00', 1, 'g'], ['1', 1, 'cm^3']], w: 'lb/ft^3', sf: 3, f: [F('1', 1, 'lb', '453.6', 453.6, 'g'), F('2.54', 2.54, 'cm', '1', 1, 'in', 1), F('2.54', 2.54, 'cm', '1', 1, 'in'), F('12', 12, 'in', '1', 1, 'ft', 1)] }];
    
    root.className = 'lab'; root.style.gridTemplateRows = 'auto auto 1fr';
    root.innerHTML = '<div class="row" style="justify-content:space-between;flex-wrap:nowrap"><p class="ask" style="font-size:3.1rem"></p><button type="button" data-n style="flex:none">Next problem</button></div><div class="chain" role="group" aria-label="Your chain"></div><div class="stack" style="gap:1.6rem">' + out + '<fieldset><legend>Conversion factors: flip one over, or add it to the chain</legend><div class="pool" style="margin-top:1rem"></div></fieldset></div>';
    const ch = $('.chain', root), pl = $('.pool', root), o = $('.out', root); let p = 0, c = [], up = [];
    const un = (t, k) => t.c ? k[2] + '^3' : k[2];
    function calc() {
      const P = PR[p], n = [{ o: P.s[0], u: P.s[0][2], i: -1 }], d = P.s[1] ? [{ o: P.s[1], u: P.s[1][2], i: -1 }] : []; let v = P.s[0][1] / (P.s[1] ? P.s[1][1] : 1);
      c.forEach((e, i) => { const f = P.f[e.k], a = f.s[e.f ? 1 : 0], b = f.s[e.f ? 0 : 1]; v *= a[1] / b[1]; n.push({ o: a, u: un(f, a), i, c: f.c }); d.push({ o: b, u: un(f, b), i, c: f.c }); });
      d.forEach(y => { const x = n.find(z => !z.x && z.u === y.u); if (x) x.x = y.x = 1; });
      const ex = {}; n.forEach(z => add(z.u, 1)); d.forEach(z => add(z.u, -1)); function add(u, s) { const [b, e] = u.split('^'); ex[b] = (ex[b] || 0) + s * (+e || 1); }
      const g = s => Object.entries(ex).filter(([, e]) => e * s > 0).map(([u, e]) => u + (Math.abs(e) > 1 ? '^' + Math.abs(e) : '')).join('·'); const top = g(1), bot = g(-1); return { n, d, v, u: (top || '1') + (bot ? '/' + bot : '') };
    }
    const tk = z => ({ t: z.o[0], u: z.o[2], x: z.x, c: z.c });
    function draw(msg) {
      const P = PR[p], R = calc(), parts = []; R.n.forEach((z, i) => { const y = R.d.find(q => q.i === z.i); if (i) parts.push('×'); parts.push(y ? { n: [tk(z)], d: [tk(y)] } : tk(z)); });
      const done = R.u === P.w && c.length > 0, val = M.sig(R.v, P.sf) + ' ' + R.u; if (c.length) { parts.push(done ? { ans: val } : '='); if (!done) parts.push({ t: M.sig(R.v, P.sf), u: R.u }); }
      $('.ask', root).innerHTML = '<b>Problem ' + (p + 1) + ' of ' + PR.length + '.</b> ' + N(P.q); ch.innerHTML = M.EQ(parts) + (c.length ? '<button type="button" data-u>Remove last</button>' : '');
      const ub = $('[data-u]', ch); if (ub) ub.onclick = () => { c.pop(); draw(); ($('[data-u]', ch) || $('button', pl)).focus(); };
      pl.innerHTML = P.f.map((f, k) => { const a = f.s[up[k] ? 1 : 0], b = f.s[up[k] ? 0 : 1], t = q => ({ t: q[0], u: q[2], c: f.c }), nm = M.say(a[0] + ' ' + a[2]) + ' over ' + M.say(b[0] + ' ' + b[2]) + (f.c ? ', cubed' : ''); return '<span class="fcard">' + M.EQ([{ n: [t(a)], d: [t(b)] }]) + '<button type="button" data-f="' + k + '" aria-label="Flip ' + nm + '">Flip</button><button type="button" class="go" data-p="' + k + '" aria-label="Add ' + nm + '">Add</button></span>'; }).join('');
      $$('[data-f]', pl).forEach(b => b.onclick = () => { up[b.dataset.f] = !up[b.dataset.f]; draw(); $('[data-f="' + b.dataset.f + '"]', pl).focus(); });
      $$('[data-p]', pl).forEach(b => b.onclick = () => { if (c.length >= 6) return o.textContent = 'Six factors is the limit. Remove one first.'; c.push({ k: +b.dataset.p, f: !!up[b.dataset.p] }); draw(); $('[data-p="' + b.dataset.p + '"]', pl).focus(); });
      o.innerHTML = msg || (done ? '<b>The units work, so the setup is right:</b> ' + N(val) + '.' : c.length ? 'Units left: <b>' + N(R.u.includes('^') ? '1 ' + R.u : R.u) + '</b>. You want: <b>' + M.vis(P.w) + '</b>.' : 'You want: <b>' + M.vis(P.w) + '</b>. Which factor cancels the unit you start with?');
    }
    const load = i => { p = i; c = []; up = PR[p].f.map(() => Math.random() < .5); draw(); };
    $('[data-n]', root).onclick = () => load((p + 1) % PR.length); load(0); return {};
  };

  /* ================= states of matter: real particle physics ================= */
  Labs.states = root => {
    const J = { solid: [.14, 'Solid', 'Close together in an orderly pattern. Particles jiggle in place, so the sample keeps its own shape.'], liquid: [.42, 'Liquid', 'Still close together, but free to slide past one another. The sample takes the shape of the bottom of its container.'], gas: [1.45, 'Gas', 'Very far apart compared with their size. The sample fills the whole container.'] };
    root.className = 'lab side';
    root.innerHTML = '<div class="pic"><canvas role="img"></canvas></div><div class="ctl"><fieldset><legend>Start from</legend><div class="row">' + Object.entries(J).map(([k, v]) => '<button type="button" data-j="' + k + '">' + v[1] + '</button>').join('') + '</div></fieldset><div><label for="sz">Temperature: cold to hot</label><input id="sz" type="range" min="0.08" max="1.8" step="0.02" value="0.14"></div><div class="row"><button type="button" data-tilt aria-pressed="false">Tilt the container</button><button type="button" data-run></button></div><p>Watch the gold particle. How free is it in each state?</p><button type="button" class="go" data-a>Describe this state</button>' + out + '</div>';
    const W = 1120, H = 650, x = canvas(root, W, H), m = new MD(96, 30, 16.4, .14, .12), S = 33, z = $('#sz', root), o = $('.out', root), r = $('[data-run]', root), cv = $('canvas', root); let tr = [], th = 0, want = false, vis = false; const G = 50;
    const name = () => m.T < .3 ? 'solid' : m.T < .62 ? 'liquid' : 'gas';
    function draw() {
      x.setTransform(1, 0, 0, 1, 0, 0); const d = cv.width / W; x.scale(d, d); x.fillStyle = C.mist; x.fillRect(0, 0, W, H); x.save(); x.translate(W / 2, H / 2); x.rotate(-th); const k = 1 - .22 * Math.abs(th) / .3; x.scale(k, k); x.translate(-15 * S, -8.2 * S);
      x.fillStyle = '#fff'; x.fillRect(0, 0, 30 * S, 16.4 * S); x.strokeStyle = C.blue; x.lineWidth = 8; x.strokeRect(-4, -4, 30 * S + 8, 16.4 * S + 8);
      x.beginPath(); tr.forEach((p, i) => i ? x.lineTo(p[0] * S, p[1] * S) : x.moveTo(p[0] * S, p[1] * S)); x.strokeStyle = C.pen; x.lineWidth = 4; x.stroke();
      for (let i = 0; i < m.n; i++) { x.beginPath(); x.arc(m.x[i] * S, m.y[i] * S, 16, 0, 7); x.fillStyle = i === G ? C.gold : C.sky; x.fill(); x.lineWidth = 3; x.strokeStyle = C.navy; x.stroke(); } x.restore();
    }
    const l = loop(() => { const g = $('[data-tilt]', root).getAttribute('aria-pressed') === 'true' ? .3 : 0; th += (g - th) * .05; m.th = th; m.step(14); tr.push([m.x[G], m.y[G]]); if (tr.length > 260) tr.shift(); draw(); });
    const lab = () => { r.textContent = l.live ? 'Pause motion' : 'Play motion'; press($$('[data-j]', root), $('[data-j="' + name() + '"]', root)); z.setAttribute('aria-valuetext', name() + ' range'); cv.setAttribute('aria-label', 'A box of 96 particles, one of them gold. ' + J[name()][1] + ': ' + J[name()][2]); };
    const go = on => { want = on; on && vis ? l.on() : l.off(); lab(); };
    $$('[data-j]', root).forEach(b => b.onclick = () => { m.T = J[b.dataset.j][0]; z.value = m.T; tr = []; if (b.dataset.j === 'solid') m.lattice(); else m.step(b.dataset.j === 'gas' ? 1500 : 2500); o.textContent = ''; draw(); lab(); });
    z.oninput = () => { m.T = +z.value; o.textContent = ''; lab(); };
    $('[data-tilt]', root).onclick = e => { const on = e.target.getAttribute('aria-pressed') !== 'true'; e.target.setAttribute('aria-pressed', on); if (!l.live) { th = on ? .3 : 0; m.th = th; m.step(3000); draw(); } };
    r.onclick = () => go(!l.live); $('[data-a]', root).onclick = () => { const q = J[name()]; o.innerHTML = '<b>' + q[1] + '.</b> ' + q[2]; };
    want = !calm.matches; draw(); lab(); return { show() { vis = true; go(want); }, hide() { vis = false; l.off(); } };
  };

  /* ================= card sorter, used three times ================= */
  const DECK = {
    method: [{ n: '', bins: [['Observation', 'what you see or measure'], ['Law', 'a reliable pattern, stated briefly'], ['Hypothesis', 'a tentative, testable explanation'], ['Theory', 'a tested explanation of many results']], c: [
      ['Milkmaids seldom caught smallpox during outbreaks.', 0, 'Nobody has explained anything yet. This is just what was seen.'], ['Maybe having had cowpox protects a person from smallpox.', 2, 'It is tentative, and an experiment can test it.'], ['In every reaction measured so far, the total mass stays the same.', 1, 'It states a reliable pattern without saying why it happens.'], ['Matter is made of tiny moving particles, which explains why a gas fills its container.', 3, 'It explains a large body of results and predicts new ones.'], ['The flame turned green when the copper salt went in.', 0, 'Something seen directly.'], ['My plant is yellow. Perhaps it needs nitrogen.', 2, 'A possible explanation you could test with fertilizer.'], ['For a fixed amount of gas at constant temperature, pressure × volume is constant.', 1, 'A short mathematical statement of a pattern: Boyle’s law.'], ['Microorganisms cause infectious diseases, an idea supported by decades of experiments.', 3, 'A well-tested explanation that covers many observations.']] }],
    matter: [{ n: '', bins: [['Pure substance', 'one substance, fixed composition'], ['Homogeneous mixture', 'uniform throughout'], ['Heterogeneous mixture', 'not uniform']], c: [
      ['Table salt, NaCl', 0, 'Only sodium chloride, and always the same composition.'], ['Filtered seawater', 1, 'Salts and other substances dissolved evenly in water.'], ['Trail mix', 2, 'You can pick out the raisins.'], ['Sterling silver', 1, 'Silver and copper, mixed evenly. A mixture can be a solid.'], ['Dry ice', 0, 'Solid carbon dioxide and nothing else.'], ['Oil and vinegar dressing', 2, 'It separates into layers, so it is not uniform.'], ['Clean, dry air', 1, 'Nitrogen, oxygen, argon and other gases, evenly mixed.'], ['Sand mixed with iron filings', 2, 'The grains stay distinct, and a magnet pulls out the iron.'], ['Distilled water', 0, 'Only water.'], ['Clear apple juice', 1, 'Sugars, acids and more, dissolved evenly. Brands differ, so it is a mixture.']] }],
    props: [{ n: 'Physical or chemical change', bins: [['Physical change', 'same substance afterward'], ['Chemical change', 'a different substance forms']], c: [
      ['Ice melts in your cooler', 0, 'Still water. Freeze it and you have the ice back.'], ['A nail rusts', 1, 'Iron becomes a new substance, rust.'], ['Sugar dissolves in iced tea', 0, 'The sugar is still sugar. Evaporate the water to get it back.'], ['A gas stove burns methane', 1, 'Methane and oxygen become carbon dioxide and water.'], ['Dry ice turns into a gas', 0, 'Carbon dioxide before and after.'], ['An antacid tablet fizzes in water', 1, 'The bubbles are a new substance, carbon dioxide.'], ['Gold is hammered into thin leaf', 0, 'A new shape, but the same gold.'], ['Cookies rise in the oven', 1, 'Baking soda reacts and gives off a gas.']] },
      { n: 'Extensive or intensive property', bins: [['Extensive', 'depends on how much you have'], ['Intensive', 'same for any amount']], c: [
      ['Mass', 0, 'Two coins have twice the mass of one.'], ['Density', 1, 'A drop of water and a pool of water have the same density.'], ['Volume', 0, 'Volumes add up.'], ['Boiling point', 1, 'A cup and a pot of pure water boil at the same temperature.'], ['Color', 1, 'A copper coin and a copper roof start out the same color.'], ['Heat given off when a fuel burns completely', 0, 'Burn twice as much, and you get twice the heat.'], ['Melting point', 1, 'Any amount of ice melts at 0 °C.'], ['Length of a copper wire', 0, 'More wire, more length.']] }]
  };
  Labs.decks = DECK;
  Labs.sort = (root, o0) => {
    const R = DECK[o0.deck]; let r = 0, i = 0, list = [], right = 0, locked = false;
    root.className = 'lab'; root.style.gridTemplateRows = 'auto auto 1fr auto';
    root.innerHTML = '<div class="row" style="justify-content:space-between"><div class="row tabs">' + (R.length > 1 ? R.map((q, k) => '<button type="button" data-r="' + k + '">' + q.n + '</button>').join('') : '') + '</div><p class="prog" style="font-weight:700"></p></div><p class="card1" tabindex="-1"></p><div class="bins" role="group" aria-label="Where does it go?"></div><div class="row" style="flex-wrap:nowrap;align-items:stretch"><p class="out" role="status" style="flex:1"></p><button type="button" class="go" data-n style="flex:none">Next card</button></div>';
    const card = $('.card1', root), bins = $('.bins', root), o = $('.out', root), nx = $('[data-n]', root);
    function show(f) {
      const D = R[r]; locked = false; $('.prog', root).textContent = 'Card ' + (i + 1) + ' of ' + list.length; card.innerHTML = N(list[i][0]); o.textContent = ''; nx.disabled = true; nx.textContent = i === list.length - 1 ? 'Start again' : 'Next card';
      bins.innerHTML = D.bins.map(([b, s], k) => '<button type="button" data-k="' + k + '"><span>' + b + '</span><small>' + s + '</small></button>').join('');
      $$('button', bins).forEach(b => b.onclick = () => { if (locked) return; const k = +b.dataset.k, ok = k === list[i][1]; if (ok) { locked = true; press($$('button', bins), b); nx.disabled = false; o.innerHTML = '<b>Yes: ' + (D.proper ? D.bins[k][0] : D.bins[k][0].toLowerCase()) + '.</b> ' + N(list[i][2]); } else o.innerHTML = '<b>Not ' + (D.proper ? D.bins[k][0] : D.bins[k][0].toLowerCase()) + '.</b> Look again. What makes the others different?'; });
      if (f) card.focus({ preventScroll: true });
    }
    const start = k => { r = k; i = 0; list = shuffle(R[r].c); press($$('[data-r]', root), $('[data-r="' + k + '"]', root)); show(); };
    $$('[data-r]', root).forEach(b => b.onclick = () => start(+b.dataset.r)); nx.onclick = () => { if (i === list.length - 1) start(r); else { i++; show(1); } }; start(0); return {};
  };

  /* ================= team review board ================= */
  Labs.showdown = (root, o0 = {}) => {
    const Q = o0.set ? Labs.sets.board[o0.set] : [['Measuring', [['What is the SI base unit of mass?', 'The kilogram, kg'], ['Convert 25 °C to kelvins.', '25 °C + 273 = 298 K'], ['A 10.0 g sample fills 4.00 cm^3. What is its density?', '10.0 g ÷ 4.00 cm^3 = 2.50 g/cm^3'], ['One day it is −40 °C. What is that in degrees Fahrenheit?', '−40 °F. The two scales cross at that temperature.']]], ['Sig figs', [['How many significant figures are in 0.0205 g?', 'Three: 2, 0 and 5'], ['4.50 cm × 2.0 cm', '9.0 cm^2 (two significant figures)'], ['25.50 mL + 3.2 mL', '28.7 mL (one decimal place)'], ['(8.25 g − 8.05 g) ÷ 2.00 mL', '0.10 g/mL. The subtraction leaves 0.20 g, with only two significant figures.']]], ['Units', [['How many millimeters are in 2.5 cm?', '25 mm'], ['Which conversion factor turns centimeters into inches?', '1 in over 2.54 cm'], ['How many seconds are in 3.0 h?', '1.1 × 10^4 s (two significant figures)'], ['How many square centimeters are in 1 m^2?', '1 × 10^4 cm^2. Square the 100 as well as the unit.']]], ['Matter', [['In which state are particles close together but free to move past one another?', 'Liquid'], ['Filtered black coffee: which kind of matter?', 'A homogeneous mixture'], ['Which method separates salt water and keeps both the salt and the water?', 'Distillation'], ['A 40.0 g ring is 92.5% silver by mass, and the rest is copper. How many grams of copper?', '40.0 g × 0.075 = 3.0 g of copper']]], ['Properties', [['Rusting: physical or chemical change?', 'Chemical change'], ['Boiling point: extensive or intensive?', 'Intensive'], ['What do we call a brief statement of a reliable pattern that does not explain why?', 'A law'], ['A metal bar is cut into two unequal pieces. Name one property they share and one they do not.', 'Same density (or melting point, or color). Different mass (or volume).']]]];
    const key = (o0.set || 'ch1') + '.showdown'; let S = { used: {}, b: 0, g: 0 }; try { S = JSON.parse(sessionStorage.getItem(key)) || S; } catch { }
    root.className = 'lab'; root.style.gridTemplateRows = 'auto 1fr';
    root.innerHTML = '<div class="row" style="justify-content:space-between"><div class="score">Team Blue <output data-s="b"></output><button type="button" data-m="b" aria-label="−100 points for Team Blue">−100</button></div><button type="button" data-z>New game</button><div class="score">Team Gold <output data-s="g"></output><button type="button" data-m="g" aria-label="−100 points for Team Gold">−100</button></div></div><div class="area"></div>';
    const A = $('.area', root), save = () => { try { sessionStorage.setItem(key, JSON.stringify(S)); } catch { } ['b', 'g'].forEach(t => $('[data-s="' + t + '"]', root).textContent = S[t]); };
    function board(f) { save(); A.innerHTML = '<div class="board">' + Q.map(c => '<h3>' + c[0] + '</h3>').join('') + [0, 1, 2, 3].map(r => Q.map((c, k) => { const id = k + '-' + r, u = S.used[id]; return '<button type="button" data-id="' + id + '"' + (u ? ' disabled' : '') + ' aria-label="' + c[0] + ' for ' + (r + 1) * 100 + (u ? ', done' : '') + '">' + (u ? 'Done' : (r + 1) * 100) + '</button>'; }).join('')).join('') + '</div>'; $$('[data-id]', A).forEach(b => b.onclick = () => ask(b.dataset.id)); if (f) ($('[data-id="' + f + '"]:not(:disabled)', A) || $('[data-id]:not(:disabled)', A) || $('[data-z]', root)).focus({ preventScroll: true }); }
    function ask(id) {
      const [k, r] = id.split('-').map(Number), [q, a] = Q[k][1][r], p = (r + 1) * 100; A.innerHTML = '<div class="stack"><h3>' + Q[k][0] + ' for ' + p + '</h3><p class="card1" tabindex="-1">' + N(q) + '</p><p class="out" role="status" style="font-size:3.4rem"></p><div class="row"><button type="button" class="go" data-a>Show answer</button><button type="button" data-w="b">Blue gets ' + p + '</button><button type="button" data-w="g">Gold gets ' + p + '</button><button type="button" data-w="">No points</button></div></div>';
      $('.card1', A).focus({ preventScroll: true }); $('[data-a]', A).onclick = () => $('.out', A).innerHTML = '<b>Answer:</b> ' + N(a); $$('[data-w]', A).forEach(b => b.onclick = () => { if (b.dataset.w) S[b.dataset.w] += p; S.used[id] = 1; board(id); });
    }
    $$('[data-m]', root).forEach(b => b.onclick = () => { S[b.dataset.m] -= 100; save(); }); $('[data-z]', root).onclick = () => { S = { used: {}, b: 0, g: 0 }; board(); }; board(); return {};
  };
  /* drawing helpers for the later chapters: text with ^ and _ for raised and lowered characters, a picture beside its controls, and a labeled slider */
  const R = 'role="img"', mn = s => String(s).replace(/-/g, '−');
  const pw = (s, z) => { let o = '', at = 0; for (const p of String(s).split(/(\^[−-]?\d+|_[A-Za-zℓ0-9]+)/)) { if (!p) continue; const k = p[0] === '^' ? -.36 * z : p[0] === '_' ? .22 * z : 0, d = k - at; at = k; o += d || k ? '<tspan dy="' + d + '"' + (k ? ' font-size="' + .68 * z + '"' : '') + '>' + (k ? p.slice(1) : p) + '</tspan>' : p; } return o; };
  const tx = (x, y, s, z = 26, o = '') => '<text x="' + x + '" y="' + y + '" font-size="' + z + '" font-weight="600" fill="' + C.ink + '" ' + o + '>' + pw(s, z) + '</text>';
  const side = (root, svg, ctl, roomy) => { root.className = 'lab side' + (roomy ? ' roomy' : ''); root.innerHTML = '<div class="pic">' + svg + '</div><div class="ctl">' + ctl + out + '</div>'; };
  const SVG = (w, h) => '<svg viewBox="0 0 ' + w + ' ' + h + '" ' + R + '></svg>';
  const range = (id, label, lo, hi, st, v) => '<label for="' + id + '">' + label + ': <span id="' + id + 'v"></span></label><input id="' + id + '" type="range" min="' + lo + '" max="' + hi + '" step="' + st + '" value="' + v + '">';
  window.LabKit = { R, mn, pw, tx, side, SVG, range, M, N, $, $$, calm, C, shuffle, press, out, canvas, loop, proc, ticks };
})();
