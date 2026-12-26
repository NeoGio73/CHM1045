/* Math and units that look right and read aloud right.
   N("2.75 × 10^6 cm^3")  -> visual superscripts, plus spoken words for screen readers
   EQ([...])              -> a row of fractions; units marked x:1 get a line through them */
(function (g) {
  const U = {
    m: ['meter', 'meters'], km: ['kilometer', 'kilometers'], dm: ['decimeter', 'decimeters'], cm: ['centimeter', 'centimeters'],
    mm: ['millimeter', 'millimeters'], 'µm': ['micrometer', 'micrometers'], nm: ['nanometer', 'nanometers'], pm: ['picometer', 'picometers'],
    Mm: ['megameter', 'megameters'], Gm: ['gigameter', 'gigameters'], Tm: ['terameter', 'terameters'],
    ft: ['foot', 'feet'], in: ['inch', 'inches'], mi: ['mile', 'miles'],
    g: ['gram', 'grams'], kg: ['kilogram', 'kilograms'], mg: ['milligram', 'milligrams'], 'µg': ['microgram', 'micrograms'], lb: ['pound', 'pounds'],
    L: ['liter', 'liters'], qt: ['quart', 'quarts'], mL: ['milliliter', 'milliliters'], 'µL': ['microliter', 'microliters'],
    s: ['second', 'seconds'], min: ['minute', 'minutes'], h: ['hour', 'hours'],
    K: ['kelvin', 'kelvins'], '°C': ['degree Celsius', 'degrees Celsius'], '°F': ['degree Fahrenheit', 'degrees Fahrenheit'],
    drops: ['drop', 'drops'], drop: ['drop', 'drops'], pennies: ['penny', 'pennies'], mol: ['mole', 'moles'], mmol: ['millimole', 'millimoles'], M: ['molar', 'molar'], J: ['joule', 'joules'], atoms: ['atom', 'atoms'], atom: ['atom', 'atoms'], amu: ['atomic mass unit', 'atomic mass units'],
    C: ['coulomb', 'coulombs'], V: ['volt', 'volts'], mT: ['millitesla', 'millitesla'], fm: ['femtometer', 'femtometers'],
    kJ: ['kilojoule', 'kilojoules'], atm: ['atmosphere', 'atmospheres'], 'L·atm': ['liter-atmosphere', 'liter-atmospheres'], 'J/g·°C': ['joule per gram per degree Celsius', 'joules per gram per degree Celsius'], cal: ['calorie', 'calories'], Cal: ['food Calorie', 'food Calories'], eV: ['electron volt', 'electron volts'], fs: ['femtosecond', 'femtoseconds'], Hz: ['hertz', 'hertz'], photon: ['photon', 'photons'], photons: ['photon', 'photons'],
    'J·s': ['joule second', 'joule seconds'], 'kg·m^2/s^2': ['kilogram meter squared per second squared', 'kilogram meters squared per second squared'], 'kg·m^2/s': ['kilogram meter squared per second', 'kilogram meters squared per second'], 'kg·m/s': ['kilogram meter per second', 'kilogram meters per second'], 's^−1': ['per second', 'per second'], 'm^−1': ['per meter', 'per meter']
  };
  const names = {}; // element names by symbol, filled in by elements.js
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  function unit(u, many) {
    if (!u) return '';
    if (U[u]) return U[u][many ? 1 : 0];
    const el = /^(g|mg|kg|mol|atoms?) ([A-Z][a-z]?)$/.exec(u); if (el && names[el[2]]) return unit(el[1], many) + ' of ' + names[el[2]];
    const fm = /^(g|mg|kg|mol|atoms?|molecules?|formula units?) (\S+)$/.exec(u); if (fm && sayF(fm[2]) !== fm[2]) return unit(fm[1], many) + ' of ' + sayF(fm[2]).replace(/\u0002/g, ', ').replace(/\u0001/g, ' ');
    if (/[A-Z][a-z]?\^\d*[+−]/.test(u)) return say(u); // an ion as a unit: Na^+ ion
    if (u.includes('/')) { const [a, b] = u.split('/'); return unit(a, true) + ' per ' + unit(b, false); }
    const [b, p] = u.split('^'), w = U[b]; if (!w) return b;
    const n = many ? w[1] : w[0];
    return p === '2' ? 'square ' + n : p === '3' ? 'cubic ' + n : n;
  }
  const RAISED = /\^(\d+[+−](?!\d)|[−-]?\d+(?:\.\d+)?|[−-]p(?:OH|H)\b|[+−])/g; // 10^−9, Fe^2+ and e^−
  /* chemical formulas: H2O, Ca3(PO4)2, 5H2O. A token counts only if every symbol in it is a real element and a digit follows
     a symbol or a closing parenthesis, so words, units and 4s or 10^23 are left alone. Charges still take ^: SO4^2−. */
  const FORM = /(?<![A-Za-z0-9_^.\/])(\d*)((?:[A-Z][a-z]?\d*|\((?:[A-Z][a-z]?\d*)+\)\d*)+)(\^\d*[+−])?(?![a-z0-9])/g;
  // without a digit, a token counts only with two or more symbols and a two-letter one (NaCl, KBr), or as a short list (CO, KI, HF, HI),
  // so SI and OK stay words
  const isF = f => { const a = f.match(/[A-Z][a-z]?/g); return a.every(x => names[x]) && (/[A-Za-z)]\d/.test(f) || !/[()]/.test(f) && a.length > 1 && (/[a-z]/.test(f) || /^(CO|NO|KI|HF|HI|CN|OH)$/.test(f))); };
  const subF = s => String(s).replace(FORM, (w, k, f, q) => isF(f) ? k + f.replace(/([A-Za-z)])(\d+)/g, '$1_$2') + (q || '') : w);
  // spoken: Ca3(PO4)2 is "C A 3, open parenthesis, P O 4, close parenthesis, 2". The mark \u0001 becomes a space at the end,
  // so the unit rules below do not read "g CO2" as "grams of carbon"
  const sayF = s => String(s).replace(/([A-Za-z0-9)])·(?=\d*[A-Z][a-z]?\d)/g, '$1 dot ').replace(FORM, (w, k, f, q, at, all) => /→/.test(all) && !q && /^[A-Z][a-z]?$/.test(f) && names[f] && (k || /^\s*(\((s|l|g|aq)\)|\+|→)/.test(all.slice(at + w.length)) || /(\+|→)\s*$/.test(all.slice(0, at))) ? (k ? k + ' ' : '') + names[f].toLowerCase() + '\u0001' : !(isF(f) || /→/.test(all) && !/[()]/.test(f) && f.match(/[A-Z][a-z]?/g).length > 1 && f.match(/[A-Z][a-z]?/g).every(x => names[x]) && (k || /^\s*(\((s|l|g|aq)\)|\+|→)/.test(all.slice(at + w.length)) || /(\+|→)\s*$/.test(all.slice(0, at)))) ? w : (k ? k + '\u0002' : '')
    + f.match(/[A-Z][a-z]?\d*|\(|\)\d*/g).map(t => t === '(' ? 'open parenthesis' : t[0] === ')' ? 'close parenthesis' + (t.length > 1 ? ', ' + t.slice(1) : '') : t.replace(/^([A-Z][a-z]?)(\d*)$/, (u, x, n) => x.toUpperCase().split('').join(' ') + (n ? ' ' + n : ''))).join('\u0002').replace(/ /g, '\u0001')
    + (q ? '\u0002' + (q.slice(1, -1) ? q.slice(1, -1) + '\u0001' : '') + (q.slice(-1) === '+' ? 'plus' : 'minus') : ''));
  const vis = s => esc(subF(s)).replace(/ × (?=10\^)/g, '&nbsp;×&nbsp;').replace(RAISED, '<sup>$1</sup>').replace(/_(\d+[a-z](?![A-Za-z])|\d+|[A-Za-zℓ∞][A-Za-z0-9ℓ∞]*)/g, '<sub>$1</sub>').replace(/<\/sup> (?=[A-Za-zµ°])/g, '</sup>&nbsp;').replace(/(\d) (?=[A-Za-zµ°])/g, '$1&nbsp;').replace(/(\bg|mol|atoms?) (?=[A-Z][a-z]?(?![A-Za-z]))/g, '$1&nbsp;');
  const keys = Object.keys(U).sort((a, b) => b.length - a.length).map(k => k.replace(/[\^]/g, '\\^') + '(?:\\^\\d)?').join('|');
  const Q = new RegExp('(?<![\\d.,\\u0001\\u0002])([\\d.,]*\\d)((?: × 10\\^[−-]?\\d+)?)( ?)((?:' + keys + ')(?:/(?:' + keys + '))?)(?![A-Za-z\\u0001\\u0002])', 'g');
  // [H3O^+] is read "the concentration of H 3, O, plus"
  const ions = s => String(s).replace(/(log)?\[([A-Z][A-Za-z0-9()]*\^\d*[+−])\]/g, (w, lg, x, at, all) => (lg ? 'log of ' : at && /\S/.test(all[at - 1]) ? ' ' : '') + 'the concentration of ' + x);
  // thermochemistry: ΔH°_f is "delta H naught sub f", Σ is "the sum of", q = smΔT is "s m delta T", 3/2 O2 is "three halves O 2"
  const thermo = s => String(s).replace(/Δ([A-Z])°/g, 'Δ$1\u00a0naught').replace(/_rxn\b/g, '_reaction').replace(/Σ ?/g, 'the sum of ').replace(/\bsmΔT\b/g, 's m ΔT').replace(/(^|[\s(=])−(?=[A-Za-zΔ(])/g, '$1minus ').replace(/\b([3579])\/2(?= [A-Z])/g, (w, d) => ({ 3: 'three', 5: 'five', 7: 'seven', 9: 'nine' })[d] + ' halves');
  function say(s) {
    return sayF(thermo(ions(s)))
      // hybrid orbitals: sp^3d is read "s p 3 d"
      .replace(/\bsp(\^[23])?(d(\^2)?)?\b/g, (w, n, d, d2) => 's p' + (n ? ' ' + n[1] : '') + (d ? ' d' : '') + (d2 ? ' 2' : ''))
      // electron configurations: 1s^2 is read "one s two". The mark \u0001 keeps "1 s" from being read as a second
      .replace(/\[([A-Z][a-z])\]/g, (w, x) => (names[x] || x) + ' core ').replace(/(\d)([spdf])\^(\d+) ?(?=\d[spdf]\^)/g, '$1\u0001$2\u0001$3, ').replace(/(\d)([spdf])\^(\d+)/g, '$1\u0001$2\u0001$3')
      .replace(/\be\^−/g, 'electron').replace(/(?<![A-Za-z0-9])(\d+)?([A-Z][a-z]?)\^(\d*)([+−])(?!\d)(\((?:s|l|g|aq)\))?/g, (w, k, x, n, c, st) => (k ? k + ' ' : '') + (names[x] || x) + (n ? ' ' + n : '') + (c === '+' ? ' plus' : ' minus') + (k && k !== '1' ? ' ions' : ' ion') + (st ? ', ' + { '(s)': 'solid', '(l)': 'liquid', '(g)': 'gas', '(aq)': 'aqueous' }[st] : '')).replace(/(?<![\u0001\u0002])\b([A-Z][a-z]?)\((g|s|l|aq)\)/g, (w, x, st) => names[x] ? names[x].toLowerCase() + '\u0001(' + st + ')' : w).replace(/\(g\)/g, ' gas').replace(/(?<=[A-Z0-9+−\u0001\u0002])\((s|l|aq)\)/g, (w, x) => ' ' + { s: 'solid', l: 'liquid', aq: 'aqueous' }[x]).replace(/ → /g, ' gives ').replace(/Z_eff/g, 'Z effective')
      .replace(/([\d.,]*\d)((?: × 10\^[−-]?\d+)?) (g|mg|kg|mol|atoms?) ([A-Z][a-z]?)(?![A-Za-z\u0001\u0002])/g, (w, n, e, u, x) => names[x] ? n + e + ' ' + unit(u, n !== '1' || !!e) + ' of ' + names[x] : w)
      .replace(/([\d.,]*\d)((?: × 10\^[−-]?\d+)?) (g|mg|kg|mol) (?=[A-Z][\u0001\u0002]|open\u0001)/g, (w, n, e, u) => n + e + ' ' + unit(u, n !== '1' || !!e) + ' of ')
      .replace(Q, (w, n, e, sp, u) => !sp && (u === 's' || u === 'M') ? w : n + e + ' ' + unit(u, n !== '1' || !!e)) // 2s without a space is an orbital, not two seconds
      .replace(new RegExp('(^|[\\s(])((?:' + keys + ')/(?:' + keys + ')|(?:cm|m|dm|mm|ft|in)\\^[23])(?![A-Za-z])', 'g'), (_, a, u) => a + unit(u, true))
      .replace(/([A-Z])\^(\d*)([+−])(?!\d)/g, (w, x, n, c) => x + ' ' + (n ? n + ' ' : '') + (c === '+' ? 'plus' : 'minus')).replace(/(\d) \^(\d*)([+−])(?!\d)/g, (w, d, n, c) => d + ', ' + (n ? n + ' ' : '') + (c === '+' ? 'plus' : 'minus')).replace(/_(\d+[a-z](?![A-Za-z])|\d+|[A-Za-zℓ∞][A-Za-z0-9ℓ∞]*)/g, ' sub $1').replace(/([σπ])\*/g, '$1 star ').replace(/λ/g, ' lambda ').replace(/ν/g, ' nu ').replace(/ψ/g, ' psi ').replace(/Δ/g, ' delta ').replace(/ℓ/g, 'l').replace(/π/g, ' pi ').replace(/½/g, ' one half ').replace(/∞/g, 'infinity').replace(/ ∝ /g, ' is proportional to ').replace(/ ≥ /g, ' is at least ').replace(/ ≠ /g, ' is not equal to ').replace(/ ⇌ /g, ' is in equilibrium with ').replace(/·/g, ' ')
      .replace(/10\^[−-](\d+(?:\.\d+)?|p(?:OH|H)\b)/g, '10 to the minus $1').replace(/10\^(\d+(?:\.\d+)?)/g, '10 to the $1')
      .replace(/\^2/g, ' squared').replace(/\^3/g, ' cubed')
      .replace(/(^|[\s(])[−-](?=\d)/g, '$1minus ').replace(/(^|[\s(])\+(?=\d)/g, '$1plus ')
      .replace(/ × /g, ' times ').replace(/ ÷ /g, ' divided by ').replace(/ = /g, ' equals ').replace(/^= /, 'equals ').replace(/ ≈ /g, ' is about ')
      .replace(/ \+ /g, ' plus ').replace(/ [−] /g, ' minus ').replace(/ > /g, ' is greater than ').replace(/ < /g, ' is less than ').replace(/σ/g, ' sigma ').replace(/\u0002/g, ', ').replace(/\u0001/g, ' ').replace(/ core (?=[,.]|$)/g, ' core').replace(/(\S) {2,}(?=\S)/g, '$1 ').replace(/^ (?=(lambda|nu|psi|delta|one half))/, '').replace(/ ion (ions?)\b/g, ' $1').replace(/(plus|minus)\((s|l|g|aq)\)/g, (w, c, st) => c + ', ' + { s: 'solid', l: 'liquid', g: 'gas', aq: 'aqueous' }[st]);
  }
  const N = s => /[\^×÷=−±<>λνψΔσℓπ∝∞_]|\[[A-Z][a-z]\]/.test(s) || sayF(s) !== String(s) || s.search(Q) >= 0
    ? '<span class="m"><span aria-hidden="true">' + vis(s) + '</span><span class="sr">' + esc(say(s)) + '</span></span>' : esc(s);

  // token: {t:'12', u:'in', x:1 (cancelled), c:1 (shown cubed, as in (2.54 cm)^3)}
  const tok = k => {
    // us: several units joined by dots, each of which can cancel on its own, as in [['J'], ['s', 1]]
    const u = k.us ? k.us.map(([u, x]) => '<span class="u' + (x ? ' x' : '') + '">' + vis(u) + '</span>').join(' · ') : k.u ? '<span class="u' + (k.x ? ' x' : '') + '">' + vis(k.u) + '</span>' : '';
    const b = '<span class="t">' + vis(k.t || '') + '</span>' + (k.t && u ? ' ' : '') + u;
    return '<span class="tk">' + (k.c ? '(' + b + ')<sup>3</sup>' : b) + '</span>';
  };
  const sayTok = k => k.us ? (say(k.t || '') + ' ' + k.us.map(([u], i, a) => unit(u, i === a.length - 1 && k.t !== '1')).join(' ')).trim() : k.c ? 'open parenthesis ' + say(k.t) + ' ' + unit(k.u, k.t !== '1') + ' close parenthesis cubed' : (say(k.t || '') + ' ' + unit(k.u, k.t !== '1')).trim();
  function EQ(parts, o = {}) {
    let v = '', a = []; const cut = [];
    for (const p of parts) {
      if (typeof p === 'string') { v += '<span class="op">' + vis(p) + '</span>'; a.push(say(' ' + p + ' ').trim().replace(/^×$/, 'times').replace(/^=$/, 'equals').replace(/^\+$/, 'plus').replace(/^−$/, 'minus')); continue; }
      if (p.n) {
        v += '<span class="fr"><span class="nu">' + p.n.map(tok).join('') + '</span><span class="de">' + p.d.map(tok).join('') + '</span></span>';
        a.push('the fraction ' + p.n.map(sayTok).join(' times ') + ' over ' + p.d.map(sayTok).join(' times '));
        [...p.n, ...p.d].forEach(k => (k.us || []).forEach(([u, x]) => x && !cut.includes(unit(u, true)) && cut.push(unit(u, true))));
        [...p.n, ...p.d].forEach(k => k.x && !cut.includes(unit(k.u, true)) && cut.push(unit(k.u, true)));
      } else if (p.ans) { v += '<span class="ans' + (o.step ? ' step' : '') + '"><span class="op">=</span> ' + vis(p.ans) + '</span>'; a.push('equals ' + say(p.ans)); }
      else { v += tok(p); a.push(sayTok(p)); (p.us || []).forEach(([u, x]) => x && !cut.includes(unit(u, true)) && cut.push(unit(u, true))); if (p.x && !cut.includes(unit(p.u, true))) cut.push(unit(p.u, true)); }
    }
    return '<div class="eq' + (o.cls ? ' ' + o.cls : '') + '"' + (o.id ? ' id="' + o.id + '"' : '') + '><span class="eqv" aria-hidden="true">' + v + '</span><span class="sr">' + esc(a.join(' ') + '.' + (cut.length ? ' Units that cancel: ' + cut.join('; ') + '.' : '')) + '</span></div>';
  }
  /* a nuclear symbol such as carbon-14: mass number over atomic number, then the symbol */
  const nuc = (A, Z, X) => '<span class="m"><span class="nuc" aria-hidden="true"><span class="az"><span>' + A + '</span><span>' + (Z || '&nbsp;') + '</span></span>' + X + '</span><span class="sr">' + (names[X] || X) + (A === 'A' ? '' : '-' + A) + (Z && A !== 'A' ? ', atomic number ' + Z : '') + '</span></span>';
  const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '+': '⁺', '−': '⁻', '-': '⁻' };
  /* a number to n significant figures, written "1.5 × 10^3" when plain digits would hide the count */
  function sig(v, n) {
    if (!isFinite(v)) return '';
    const p = v.toPrecision(n), e = v === 0 ? 0 : Math.floor(Math.log10(Math.abs(v)));
    if (p.includes('e') || e < -3 || (n > 1 && e >= n)) { const [m, x] = v.toExponential(n - 1).split('e'); return (m + ' × 10^' + (+x)).replace(/-/g, '−'); }
    return (e >= 0 && e === n - 1 && /0$/.test(p) && !p.includes('.') ? p + '.' : p).replace(/-/g, '−');
  }
  const uni = s => s.replace(RAISED, (w, d) => [...d].every(c => SUP[c]) ? [...d].map(c => SUP[c]).join('') : w);
  /* the same marks inside a drawing, as raised and lowered pieces of SVG text at font size z */
  const pw = (s, z) => { let o = '', at = 0; for (const p of subF(s).split(/(\^\d+[+−](?!\d)|\^[−-]?\d+(?:\.\d+)?|\^[+−]|_\d+[a-z](?![A-Za-z])|_\d+|_[A-Za-zℓ][A-Za-zℓ0-9]*)/)) { if (!p) continue; const k = p[0] === '^' ? -.36 * z : p[0] === '_' ? .22 * z : 0, d = k - at; at = k; o += d || k ? '<tspan dy="' + d + '"' + (k ? ' font-size="' + .68 * z + '"' : '') + '>' + (k ? p.slice(1) : p) + '</tspan>' : p; } return o; };
  const api = { pw, N, EQ, say, vis, unit, sig, esc, uni, U, names, nuc };
  if (typeof module !== 'undefined') module.exports = api; else g.M = api;
})(typeof window !== 'undefined' ? window : globalThis);
