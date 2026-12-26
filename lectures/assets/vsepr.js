/* VSEPR models drawn in 3D, the same way on slides (Node) and in the live labs (browser).
   A model: { c: central symbol, t: [terminal symbols], d: electron domains, l: lone pairs }. y is up. */
(function (g) {
  const C = { navy: '#001B4E', ink: '#13223D', gold: '#F1C400' };
  const EN = { H: 2.2, Be: 1.6, B: 2.0, C: 2.6, N: 3.0, O: 3.4, F: 4.0, P: 2.2, S: 2.6, Cl: 3.2, Br: 3.0, I: 2.7, Xe: 2.6 };
  /* ================= the five electron-domain geometries, as unit vectors (y is up) ================= */
  const rad = d => d * Math.PI / 180, nv = v => { const l = Math.hypot(...v); return v.map(x => x / l); };
  const ring = (n, t0, tilt) => Array.from({ length: n }, (_, k) => { const a = rad(t0 + 360 * k / n), s = Math.sin(rad(tilt)); return [s * Math.cos(a), Math.cos(rad(tilt)), s * Math.sin(a)]; });
  const DIRS = { 2: [[1, 0, 0], [-1, 0, 0]], 3: [[0, 1, 0], [Math.cos(rad(210)), Math.sin(rad(210)), 0], [Math.cos(rad(330)), Math.sin(rad(330)), 0]], 4: [[0, 1, 0], ...ring(3, 90, 109.47)], 5: [[0, 1, 0], [0, -1, 0], ...ring(3, 90, 90)], 6: [[0, 1, 0], [0, -1, 0], [1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1]] };
  const LP = { 3: [[], [0]], 4: [[], [0], [0, 1]], 5: [[], [2], [2, 3], [2, 3, 4]], 6: [[], [0], [0, 1]], 2: [[]] };
  const EDG = { 2: 'linear', 3: 'trigonal planar', 4: 'tetrahedral', 5: 'trigonal bipyramidal', 6: 'octahedral' };
  const GEO = { 2: ['linear'], 3: ['trigonal planar', 'bent'], 4: ['tetrahedral', 'trigonal pyramidal', 'bent'], 5: ['trigonal bipyramidal', 'seesaw', 'T-shaped', 'linear'], 6: ['octahedral', 'square pyramidal', 'square planar'] };
  const ANG = { 2: '180°', 3: '120°', 4: '109.5°', 5: '90° and 120°', 6: '90°' };
  const COL = { H: ['#FFFFFF', '#13223D'], C: ['#4A4F57', '#FFFFFF'], N: ['#3A62C7', '#FFFFFF'], O: ['#D0453A', '#FFFFFF'], F: ['#9BE08A', '#13223D'], Cl: ['#4FB34A', '#13223D'], Br: ['#A5502B', '#FFFFFF'], I: ['#7B3FA0', '#FFFFFF'], S: ['#F1C400', '#13223D'], P: ['#F08A24', '#13223D'], B: ['#F4B6C2', '#13223D'], Be: ['#C8E86A', '#13223D'], Xe: ['#5AA9B8', '#13223D'] };
  /* draw a 3D model. m: {c: central symbol, t: [terminal symbols], d: domains, l: lone pairs}. o: {yaw, pitch, lp: show lone pairs, dip: dipole arrows, s: scale} */
  function model(m, o) {
    const s = o.s || 190, sc = s / 190, cx = o.cx || 560, cy = o.cy || 300, Y = rad(o.yaw || 0), P = rad(o.pitch || 0), lps = LP[m.d][m.l], dirs = DIRS[m.d];
    const rot = ([x, y, z]) => { const x1 = x * Math.cos(Y) + z * Math.sin(Y), z1 = -x * Math.sin(Y) + z * Math.cos(Y), y2 = y * Math.cos(P) - z1 * Math.sin(P), z2 = y * Math.sin(P) + z1 * Math.cos(P); return [x1, y2, z2]; };
    const scr = ([x, y, z], r = 1) => [cx + x * s * r, cy - y * s * r, z];
    const items = []; let bi = 0;
    dirs.forEach((d, k) => {
      const v = rot(d);
      if (lps.includes(k)) { if (o.lp !== false) items.push({ z: v[2] * .55, h: lobe(v) }); return; }
      const t = m.t[bi++], [X, Yy, Z] = scr(v), [c, ink] = COL[t] || ['#C3CCD8', C.ink], rr = (t === 'H' ? 34 : 44) * sc;
      const dl = Math.hypot(X - cx, Yy - cy), cut = Z < 0 ? Math.max(0, dl - rr * .85) / (dl || 1) : 1, bx = cx + (X - cx) * cut, by = cy + (Yy - cy) * cut;
      if (cut > 0) items.push({ z: Z * .5 - .01, h: '<path d="M' + cx + ' ' + cy + 'L' + bx.toFixed(1) + ' ' + by.toFixed(1) + '" stroke="#8A93A0" stroke-width="' + (16 * sc).toFixed(1) + '" stroke-linecap="round"/>' });
      items.push({ z: Z, h: ball(X, Yy, rr, c, ink, t) });
      if (o.dip) { const dd = (EN[t] - EN[m.c]); if (Math.abs(dd) > .05) { const a = dd > 0 ? [cx, cy] : [X, Yy], b = dd > 0 ? [X, Yy] : [cx, cy]; items.push({ z: Z + .6, h: arrow(a, b, Math.min(1, Math.abs(dd) / 1.4), '#B88F00') }); } }
    });
    items.push({ z: 0, h: ball(cx, cy, 52 * sc, ...(COL[m.c] || ['#C3CCD8', C.ink]), m.c) });
    if (o.dip && o.net) { const v = rot(o.net), L = Math.hypot(...o.net); if (L > .05) { const kn = Math.min(1.25, .45 + L * .5); items.push({ z: 9, h: arrow([cx, cy], [cx + v[0] * s * kn, cy - v[1] * s * kn], 1, C.ink, 9) }); } }
    function lobe(v) { const [X, Yy] = scr(v, .7), a = Math.atan2(-(v[1]), v[0]) * 180 / Math.PI, e = .35 + .65 * Math.hypot(v[0], v[1]); return '<g transform="translate(' + X.toFixed(1) + ' ' + Yy.toFixed(1) + ') rotate(' + a.toFixed(1) + ')"><ellipse rx="' + (58 * e * sc).toFixed(1) + '" ry="' + (34 * sc).toFixed(1) + '" fill="#F1C400" fill-opacity=".45" stroke="#B88F00" stroke-width="' + (3 * sc).toFixed(1) + '" stroke-dasharray="' + (8 * sc).toFixed(1) + ' ' + (6 * sc).toFixed(1) + '"/><circle cx="' + (12 * e * sc).toFixed(1) + '" cy="' + (-9 * sc).toFixed(1) + '" r="' + (6 * sc).toFixed(1) + '" fill="' + C.navy + '"/><circle cx="' + (12 * e * sc).toFixed(1) + '" cy="' + (9 * sc).toFixed(1) + '" r="' + (6 * sc).toFixed(1) + '" fill="' + C.navy + '"/></g>'; }
    function ball(x, y, r, c, ink, t) { const id = 'g' + t + Math.round(r); return '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + r + '" fill="' + c + '" stroke="' + C.navy + '" stroke-width="' + Math.max(2, 3 * sc).toFixed(1) + '"/><circle cx="' + (x - r * .32).toFixed(1) + '" cy="' + (y - r * .34).toFixed(1) + '" r="' + r * .28 + '" fill="#fff" fill-opacity=".35"/><text x="' + x.toFixed(1) + '" y="' + (y + r * .36).toFixed(1) + '" font-size="' + r * .95 + '" font-weight="800" text-anchor="middle" fill="' + ink + '">' + t + '</text>'; }
    function arrow(a, b, f, col, w = 7) { w *= sc; const hd = 24 * sc, hw = 13 * sc; const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, e = [a[0] + dx * (.25 + .7 * f), a[1] + dy * (.25 + .7 * f)], st = [a[0] + dx * .2, a[1] + dy * .2], hx = e[0] - ux * hd, hy = e[1] - uy * hd; return '<path d="M' + st[0].toFixed(1) + ' ' + st[1].toFixed(1) + 'L' + hx.toFixed(1) + ' ' + hy.toFixed(1) + '" stroke="' + col + '" stroke-width="' + w.toFixed(1) + '" stroke-linecap="round"/><path d="M' + e[0].toFixed(1) + ' ' + e[1].toFixed(1) + 'L' + (hx - uy * hw).toFixed(1) + ' ' + (hy + ux * hw).toFixed(1) + 'L' + (hx + uy * hw).toFixed(1) + ' ' + (hy - ux * hw).toFixed(1) + 'z" fill="' + col + '" stroke="' + C.navy + '" stroke-width="1.5"/>'; }
    return items.sort((a, b) => a.z - b.z).map(x => x.h).join('');
  }
  /* the bond dipoles added as vectors (pointing toward the more electronegative atom) */
  const net = m => { let bi = 0; const v = [0, 0, 0]; DIRS[m.d].forEach((d, k) => { if (LP[m.d][m.l].includes(k)) return; const t = m.t[bi++], dd = EN[t] - EN[m.c]; v[0] += d[0] * dd; v[1] += d[1] * dd; v[2] += d[2] * dd; }); return v.map(x => Math.abs(x) < 1e-9 ? 0 : x); };

  const api = { DIRS, LP, EDG, GEO, ANG, COL, EN, model, net };
  if (typeof module !== 'undefined') module.exports = api; else g.VS = api;
})(typeof window !== 'undefined' ? window : globalThis);
