/* Turns the short notation used in the lab pages into HTML. Runs at build time and in the page.
   [[SO4^2-]]                                   a formula or equation
   {{da: 18.62 ~mL~ | 1 L // 1000 ~mL~ => 0.01862 L}}   dimensional analysis; ~unit~ is struck out
   {{eq: density = mass // volume ;; note}}     an equation with a stacked fraction
   1.5e-3                                       (inside da and eq) a power of ten */
(function (root) {
  'use strict';
  function chem(s) {
    return s.replace(/<->/g, '⇌').replace(/->/g, '→')
      .replace(/\^([0-9]*[+-]|\{[^}]*\})/g, function (m, c) { return '<sup>' + c.replace(/[{}]/g, '').replace(/-/g, '−') + '</sup>'; })
      .replace(/([A-Za-z)\]])(\d+)/g, '$1<sub>$2</sub>')
      .replace(/ \* ?/g, ' · ');
  }
  function chemWords(s) { return s.replace(/<->/g, ' in equilibrium with ').replace(/->/g, ' yields ').replace(/\^([0-9]*)([+-])/g, function (m, n, c) { return ' ' + (n ? n + ' ' : '') + (c === '+' ? 'plus' : 'minus') + ' '; }).replace(/\^\{([^}]*)\}/g, ' $1 ').replace(/ \* ?/g, ' dot '); }
  function num(s) {
    return s.replace(/(\d)e(-?)(\d+)/g, function (m, a, b, c) { return a + ' × 10<sup>' + (b ? '−' : '') + c + '</sup>'; }).replace(/(^|[\s(=])-(?=[\d.])/g, '$1−');
  }
  function words(s) {
    return s.replace(/~/g, '').replace(/\[\[(.+?)\]\]/g, function (m, c) { return chemWords(c); }).replace(/<sup>(.*?)<\/sup>/g, ' to the $1 ').replace(/<[^>]+>/g, '')
      .replace(/(\d)e(-?)(\d+)/g, function (m, a, b, c) { return a + ' times 10 to the ' + (b ? 'minus ' : '') + c; }).replace(/−/g, 'minus ').replace(/(^|\s)-(?=\d)/g, '$1minus ').replace(/×/g, 'times').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function inline(s) { return num(s).replace(/~(.+?)~/g, '<span class="x">$1</span>').replace(/\[\[(.+?)\]\]/g, function (m, c) { return chem(c); }); }
  function da(src) {
    var p = src.split('=>'), f = p[0].split('|').map(function (x) { return x.trim(); }), res = (p[1] || '').trim(), gone = [];
    src.replace(/~(.+?)~/g, function (m, u) { var w = words(u); if (gone.indexOf(w) < 0) gone.push(w); });
    var vis = f.map(function (x) {
      var q = x.split('//');
      return q.length > 1 ? '<span class="pf"><span class="t">' + inline(q[0].trim()) + '</span><span class="b">' + inline(q[1].trim()) + '</span></span>' : '<span class="pf"><span>' + inline(x) + '</span></span>';
    }).join('<span class="op">×</span>');
    var say = f.map(function (x) { var q = x.split('//'); return q.length > 1 ? 'the fraction ' + words(q[0]) + ' over ' + words(q[1]) : words(x); }).join(' times ');
    if (res) { vis += '<span class="res"><span class="op">=</span><span class="ans">' + inline(res) + '</span></span>'; say += ' equals ' + words(res); }
    return '<div class="da"><span class="sr">' + say + '.' + (gone.length ? ' Units that cancel: ' + gone.join(', ') + '.' : '') + '</span><span class="vis" aria-hidden="true">' + vis + '</span></div>';
  }
  function frac(s) { // splits "a // b" pieces; a piece runs between = + − × signs with spaces round them
    var held = []; s = s.replace(/\{([^{}]*)\}/g, function (m, c) { held.push(c); return '\u0001' + (held.length - 1) + '\u0002'; }); // {a − b} stays together
    return s.split(/( = | \+ | − | × | ≈ )/).map(function (x) {
      x = x.replace(/\u0001(\d+)\u0002/g, function (m, i) { return held[i]; }); var q = x.split('//'), o = '', c = '';
      if (q.length > 1) { if (/^\s*\(/.test(q[0]) && q[0].indexOf(')') < 0) { o = '<span class="bigp">(</span>'; q[0] = q[0].replace('(', ''); } if (/\)\s*$/.test(q[1]) && q[1].indexOf('(') < 0) { c = '<span class="bigp">)</span>'; q[1] = q[1].replace(/\)\s*$/, ''); } }
      return q.length > 1 ? o + '<span class="frac"><span>' + inline(q[0].trim()) + '</span><span>' + inline(q[1].trim()) + '</span></span>' + c : inline(x);
    }).join('');
  }
  function eq(src) {
    var p = src.split(';;');
    return '<div class="equation"><span class="sr">' + words(p[0].replace(/[{}]/g, '').replace(/\/\//g, ' over ').replace(/=/g, ' equals ')) + '.</span><span class="eq" aria-hidden="true">' + frac(p[0].trim()) + '</span>' + (p[1] ? '<span class="eq-note">' + inline(p[1].trim()) + '</span>' : '') + '</div>';
  }
  function expand(s) {
    return s.replace(/\{\{da:([\s\S]+?)\}\}/g, function (m, x) { return da(x.trim()); }).replace(/\{\{eq:([\s\S]+?)\}\}(?!\})/g, function (m, x) { return eq(x.trim()); })
      .replace(/\{\{rxn:([\s\S]+?)\}\}/g, function (m, x) { var p = x.split(';;'); return '<p class="rxn">' + chem(p[0].trim()) + (p[1] ? '<small>' + inline(p[1].trim()) + '</small>' : '') + '</p>'; })
      .replace(/\[\[(.+?)\]\]/g, function (m, c) { return chem(c); })
      .replace(/(\d\.\d+)e(-?)(\d+)/g, function (m, a, b, c) { return a + ' × 10<sup>' + (b ? '−' : '') + c + '</sup>'; })
      .replace(/<[^>]*>|[₀-₉]+|[⁰¹²³⁴-⁹⁺⁻]+/g, function (m) { if (m.charAt(0) === '<') return m; var t = m.replace(/./g, function (c) { var i = '₀₁₂₃₄₅₆₇₈₉'.indexOf(c), j = '⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻'.indexOf(c); return i >= 0 ? i : '0123456789+−'.charAt(j); }); return /[₀-₉]/.test(m) ? '<sub>' + t + '</sub>' : '<sup>' + t + '</sup>'; })
      .replace(/([−-]?\d[\d.]*) × (10<sup>[^<]*<\/sup>)(?: (?=(?:J|M|m|mol|g|L|s)\b))?/g, function (m, a, b) { return '<span class="nb">' + a + ' × ' + b + '</span>' + (/ $/.test(m) ? '\u00a0' : ''); })
      .replace(/(\d%?) (?=(?:mL|L|g|mol|mmol|M|nm|mm|cm|m|J|K|°C|mmHg|atm|minutes|min|mg|kg)\b)/g, '$1\u00a0').replace(/ ± /g, '\u00a0±\u00a0');
  }
  var api = { chem: chem, num: num, words: words, inline: inline, da: da, eq: eq, expand: expand };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.MK = api;
})(typeof window !== 'undefined' ? window : this);
