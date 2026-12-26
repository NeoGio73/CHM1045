/* Lewis structures, drawn the same way on slides (Node) and in the live labs (browser).
   A molecule: { atoms: [[symbol, x, y, lonePairs, unpaired]], bonds: [[i, j, order]], q: overall charge }. unpaired is 0 or 1 (a free radical).
   Formal charges are worked out, never typed in, and drawn inside a circle. */
(function (g) {
  const EL = typeof module !== 'undefined' ? require('./elements.js') : g.EL;
  const val = s => { const k = EL.by(s)[4]; return k > 12 ? k - 10 : k; };
  const name = s => EL.by(s)[1].toLowerCase();
  const of = (m, i) => m.bonds.filter(b => b[0] === i || b[1] === i);
  const shared = (m, i) => of(m, i).reduce((a, b) => a + b[2], 0);
  const lone = (m, i) => 2 * m.atoms[i][3] + (m.atoms[i][4] || 0); // electrons that are not shared
  const around = (m, i) => lone(m, i) + 2 * shared(m, i); // electrons counted toward the octet
  const fc = (m, i) => val(m.atoms[i][0]) - lone(m, i) - shared(m, i);
  const total = m => m.atoms.reduce((a, t) => a + val(t[0]), 0) - (m.q || 0);
  const placed = m => m.atoms.reduce((a, t) => a + 2 * t[3] + (t[4] || 0), 0) + 2 * m.bonds.reduce((a, b) => a + b[2], 0);
  const need = s => s === 'H' || s === 'He' ? 2 : 8;
  const ang = (a, b) => Math.atan2(b[2] - a[2], b[1] - a[1]);
  /* lone pairs go into the widest gaps between bonds */
  function lpAngles(m, i) {
    const n = m.atoms[i][3] + (m.atoms[i][4] || 0); if (!n) return [];
    const B = of(m, i).map(b => ang(m.atoms[i], m.atoms[b[0] === i ? b[1] : b[0]])).sort((a, b) => a - b), T = 2 * Math.PI;
    if (!B.length) return [-Math.PI / 2, 0, Math.PI / 2, Math.PI].slice(0, n);
    const gaps = B.map((a, k) => ({ s: a, w: (k + 1 < B.length ? B[k + 1] : B[0] + T) - a, c: 0 }));
    for (let k = 0; k < n; k++) gaps.reduce((x, y) => y.w / (y.c + 1) > x.w / (x.c + 1) + 1e-9 ? y : x).c++;
    return gaps.flatMap(q => Array.from({ length: q.c }, (_, j) => q.s + q.w * (j + 1) / (q.c + 1)));
  }
  /* shapes to draw: lines, dots, texts, rings (a circled formal charge) */
  function layout(m, o = {}) {
    const z = o.z || 64, L = [], D = [], X = [], Rg = [], half = o.half || {};
    m.bonds.forEach(([i, j, k], n) => {
      const a = m.atoms[i], b = m.atoms[j], t = ang(a, b), c = Math.cos(t), s = Math.sin(t), ra = a[0].length > 1 ? z * .62 : z * .48, rb = b[0].length > 1 ? z * .62 : z * .48;
      const x1 = a[1] + c * ra, y1 = a[2] + s * ra, x2 = b[1] - c * rb, y2 = b[2] - s * rb, gp = z * .13;
      const offs = half[n] ? [-gp / 2, gp / 2] : k === 1 ? [0] : k === 2 ? [-gp / 2, gp / 2] : [-gp, 0, gp];
      offs.forEach((d, q) => L.push([x1 - s * d, y1 + c * d, x2 - s * d, y2 + c * d, half[n] && q === 1 ? 'dash' : '']));
    });
    m.atoms.forEach((a, i) => {
      X.push([a[1], a[2] + z * .36, a[0], z]);
      const R = a[0].length > 1 ? z * .78 : z * .66;
      lpAngles(m, i).forEach((t, q) => { const c = Math.cos(t), s = Math.sin(t), cx = a[1] + c * R, cy = a[2] + s * R; (q < a[3] ? [-1, 1] : [0]).forEach(e => D.push([cx - s * e * z * .11, cy + c * e * z * .11, z * .075])); });
      const f = o.charges ? (o.charges[i] ?? null) : o.fc ? fc(m, i) : 0;
      if (f) {
        const used = [...of(m, i).map(b => ang(a, m.atoms[b[0] === i ? b[1] : b[0]])), ...lpAngles(m, i)];
        const cand = [-Math.PI / 4, -3 * Math.PI / 4, Math.PI / 4, 3 * Math.PI / 4, -Math.PI / 2, 0, Math.PI, Math.PI / 2];
        const dist = t => Math.min(Math.PI, ...used.map(u => { const d = Math.abs(((t - u) % (2 * Math.PI) + 3 * Math.PI) % (2 * Math.PI) - Math.PI); return d; }));
        const lab = typeof f === 'string' ? f : (Math.abs(f) > 1 ? Math.abs(f) : '') + (f > 0 ? '+' : '−'), rr = z * (lab.length > 1 ? .33 : .26);
        const t = cand.reduce((x, y) => dist(y) > dist(x) + .01 ? y : x), Rr = R + z * .14 + rr;
        Rg.push([a[1] + Math.cos(t) * Rr, a[2] + Math.sin(t) * Rr, rr, lab]);
      }
    });
    return { L, D, X, Rg, z };
  }
  const C = { ink: '#13223D', navy: '#001B4E' };
  function svg(m, o = {}) {
    const P = layout(m, o), z = P.z, ink = o.ink || C.ink; let h = '';
    P.L.forEach(([a, b, c, d, k]) => h += `<path d="M${a.toFixed(1)} ${b.toFixed(1)}L${c.toFixed(1)} ${d.toFixed(1)}" stroke="${ink}" stroke-width="${(z * .07).toFixed(1)}" stroke-linecap="round"${k ? ` stroke-dasharray="${(z * .14).toFixed(1)} ${(z * .12).toFixed(1)}"` : ''}/>`);
    P.D.forEach(([x, y, r]) => h += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${o.dot || ink}"/>`);
    P.X.forEach(([x, y, s, f]) => h += `<text x="${x}" y="${y.toFixed(1)}" font-size="${f}" font-weight="800" text-anchor="middle" fill="${ink}">${s}</text>`);
    P.Rg.forEach(([x, y, r, s]) => h += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="#fff" stroke="${ink}" stroke-width="${(z * .045).toFixed(1)}"/><text x="${x.toFixed(1)}" y="${(y + r * (s.length > 1 ? .4 : .5)).toFixed(1)}" font-size="${(r * (s.length > 1 ? 1.12 : 1.45)).toFixed(1)}" font-weight="800" text-anchor="middle" fill="${ink}">${s}</text>`);
    if (o.bracket && m.q) { const xs = m.atoms.map(a => a[1]), ys = m.atoms.map(a => a[2]), x0 = Math.min(...xs) - z * 1.1, x1 = Math.max(...xs) + z * 1.1, y0 = Math.min(...ys) - z * .9, y1 = Math.max(...ys) + z * .9, w = z * .3, sw = (z * .07).toFixed(1); h += `<path d="M${x0 + w} ${y0}H${x0}V${y1}H${x0 + w}M${x1 - w} ${y0}H${x1}V${y1}H${x1 - w}" fill="none" stroke="${ink}" stroke-width="${sw}"/><text x="${x1 + z * .2}" y="${y0 + z * .45}" font-size="${z * .62}" font-weight="800" fill="${ink}">${(Math.abs(m.q) > 1 ? Math.abs(m.q) : '') + (m.q > 0 ? '+' : '−')}</text>`; }
    return h;
  }
  /* words for a screen reader: each atom, its bonds, its lone pairs and any formal charge */
  const ORD = ['', 'single', 'double', 'triple'];
  function say(m, o = {}) {
    const nm = i => { const s = m.atoms[i][0], same = m.atoms.filter(a => a[0] === s).length > 1; return name(s) + (same ? ' ' + (m.atoms.slice(0, i).filter(a => a[0] === s).length + 1) : ''); };
    const b = m.bonds.map(([i, j, k], n) => (o.half && o.half[n] ? 'a bond between single and double' : 'a ' + ORD[k] + ' bond') + ' from ' + nm(i) + ' to ' + nm(j)).join('; ');
    const l = m.atoms.map((a, i) => (a[3] ? nm(i) + ' has ' + a[3] + ' lone ' + (a[3] > 1 ? 'pairs' : 'pair') : '') + (a[4] ? (a[3] ? ' and ' : nm(i) + ' has ') + 'one unpaired electron' : '')).filter(Boolean).join('; ');
    const f = (o.fc || o.charges) ? m.atoms.map((a, i) => { const v = o.charges ? o.charges[i] : fc(m, i); return v ? nm(i) + ' formal charge ' + (typeof v === 'string' ? v.replace('−', ' minus').replace('+', ' plus') : (v > 0 ? 'plus ' : 'minus ') + Math.abs(v)) : ''; }).filter(Boolean).join('; ') : '';
    return [b && b[0].toUpperCase() + b.slice(1), l, f].filter(Boolean).join('. ') + '.' + (m.q && o.bracket ? ' The whole ion has a charge of ' + (m.q > 0 ? 'plus ' : 'minus ') + Math.abs(m.q) + '.' : '');
  }
  const api = { val, name, of, shared, lone, around, fc, total, placed, need, lpAngles, layout, svg, say, ORD };
  if (typeof module !== 'undefined') module.exports = api; else g.LW = api;
})(typeof window !== 'undefined' ? window : globalThis);
