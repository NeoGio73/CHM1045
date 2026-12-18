/* Ground-state electron configurations and orbital box diagrams, shared by the slides and the labs.
   Configurations through hassium follow the NIST tables. Past that they are predictions. */
(function (g) {
  const M = typeof module !== 'undefined' ? require('./math.js') : g.M;
  const ORD = ['1s', '2s', '2p', '3s', '3p', '4s', '3d', '4p', '5s', '4d', '5p', '6s', '4f', '5d', '6p', '7s', '5f', '6d', '7p'], CAP = { s: 2, p: 6, d: 10, f: 14 };
  const CORE = [['Rn', 86], ['Xe', 54], ['Kr', 36], ['Ar', 18], ['Ne', 10], ['He', 2]];
  const EX = { 24: '4s1 3d5', 29: '4s1 3d10', 41: '5s1 4d4', 42: '5s1 4d5', 44: '5s1 4d7', 45: '5s1 4d8', 46: '4d10', 47: '5s1 4d10', 57: '6s2 5d1', 58: '6s2 4f1 5d1', 64: '6s2 4f7 5d1', 78: '6s1 4f14 5d9', 79: '6s1 4f14 5d10', 89: '7s2 6d1', 90: '7s2 6d2', 91: '7s2 5f2 6d1', 92: '7s2 5f3 6d1', 93: '7s2 5f4 6d1', 96: '7s2 5f7 6d1', 103: '7s2 5f14 7p1' };
  const rule = (n, from = 0) => { const o = []; for (const s of ORD.slice(from)) { if (n <= 0) break; const k = Math.min(n, CAP[s[1]]); o.push([s, k]); n -= k; } return o; };
  const core = Z => CORE.find(c => c[1] < Z) || ['', 0];
  const start = { 0: 0, 2: 1, 10: 3, 18: 5, 36: 8, 54: 11, 86: 15 };
  const outer = Z => EX[Z] ? EX[Z].split(' ').map(s => [s.slice(0, 2), +s.slice(2)]) : rule(Z - core(Z)[1], start[core(Z)[1]]); // everything after the noble gas core
  const full = Z => [...rule(core(Z)[1]), ...outer(Z)];
  const text = a => a.map(([s, n]) => s + '^' + n).join(' ');
  const short = Z => (core(Z)[0] ? '[' + core(Z)[0] + ']' : '') + text(outer(Z));
  const boxes = (s, n) => { const k = CAP[s[1]] / 2; return Array.from({ length: k }, (_, i) => (i < n ? 1 : 0) + (i < n - k ? 1 : 0)); }; // one electron in each box before any pair
  const unpaired = Z => full(Z).reduce((t, [s, n]) => t + boxes(s, n).filter(v => v === 1).length, 0);
  const W = ['empty', 'one electron', 'a pair'];
  const say = (s, b) => s + ': ' + (b.every(v => v === b[0]) ? (b.length > 1 ? (b[0] ? W[b[0]] + ' in each of ' + b.length + ' boxes' : b.length + ' empty boxes') : W[b[0]]) : b.map(v => W[v]).join(', ')) + '.';
  const up = (x, y, h, c, d) => '<path d="M' + x + ' ' + (y + (d ? -h : h)) + 'V' + (y + (d ? h : -h)) + 'M' + (x - h * .42) + ' ' + (y + (d ? h * .42 : -h * .42)) + 'L' + x + ' ' + (y + (d ? h : -h)) + 'L' + (x + h * .42) + ' ' + (y + (d ? h * .42 : -h * .42)) + '" fill="none" stroke="' + c + '" stroke-width="' + h * .24 + '" stroke-linecap="round" stroke-linejoin="round"/>';
  /* one box: 0, 1 or 2 electrons; hot puts a gold tag behind the electron to point out (1 for the first, 2 for the second) */
  const box = (x, y, s, v, o = {}) => '<rect x="' + x + '" y="' + y + '" width="' + s + '" height="' + s + '" rx="' + s * .1 + '" fill="' + (o.fill || '#fff') + '" stroke="#001B4E" stroke-width="4"/>' + (o.hot ? '<rect x="' + (x + s * ((v > 1 ? (o.hot === 2 ? .67 : .33) : .5) - .16)) + '" y="' + (y + s * .1) + '" width="' + s * .32 + '" height="' + s * .8 + '" rx="' + s * .08 + '" fill="#F1C400" stroke="#001B4E" stroke-width="2.5"/>' : '') + (v ? up(x + s * (v > 1 ? .33 : .5), y + s / 2, s * .31, o.hot === 1 ? '#B3261E' : '#003087') : '') + (v > 1 ? up(x + s * .67, y + s / 2, s * .31, o.hot === 2 ? '#B3261E' : '#003087', 1) : '');
  /* a row of labeled groups of boxes. g: [label, boxes, {hot: [box, electron], fill, sub}] */
  function row(x, y, g, s = 64, gap = 34) {
    let h = '', X = x; g.forEach(([l, b, o = {}]) => { b.forEach((v, i) => h += box(X + i * (s + 6), y, s, v, { fill: o.fill, hot: o.hot && o.hot[0] === i ? o.hot[1] : 0 })); const w = b.length * (s + 6) - 6; h += '<text x="' + (X + w / 2) + '" y="' + (y + s + s * .56) + '" font-size="' + s * .5 + '" font-weight="700" fill="#13223D" text-anchor="middle">' + M.pw(l, s * .5) + '</text>'; X += w + gap; }); return { svg: h, w: X - x - gap };
  }
  const api = { ORD, CAP, EX, core, outer, full, text, short, boxes, unpaired, say, up, box, row };
  if (typeof module !== 'undefined') module.exports = api; else g.OB = api;
})(typeof window !== 'undefined' ? window : globalThis);
