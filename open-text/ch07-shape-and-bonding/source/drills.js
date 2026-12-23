/* Practice for each section: a new problem every time. Each problem is a short numbered procedure; a step's number turns green when it is right. */
var Drills = (function () {
  "use strict";
  var F = Figures, el = F.el, btn = F.btn, fm = F.fm, ft = F.ft;
  // central atom, outer atoms, lone pairs on the central atom, bond orders in one valid Lewis structure, polar?
  var BANK = [
    ["CO2", "C", "O O", 0, "2 2", 0], ["CS2", "C", "S S", 0, "2 2", 0], ["HCN", "C", "H N", 0, "1 3", 1], ["BeCl2", "Be", "Cl Cl", 0, "1 1", 0],
    ["BF3", "B", "F F F", 0, "1 1 1", 0], ["BCl3", "B", "Cl Cl Cl", 0, "1 1 1", 0], ["SO3", "S", "O O O", 0, "2 1 1", 0], ["H2CO", "C", "O H H", 0, "2 1 1", 1], ["COCl2", "C", "O Cl Cl", 0, "2 1 1", 1], ["NO3^-", "N", "O O O", 0, "2 1 1"], ["CO3^2-", "C", "O O O", 0, "2 1 1"],
    ["SO2", "S", "O O", 1, "2 1", 1], ["O3", "O", "O O", 1, "2 1", 1], ["NO2^-", "N", "O O", 1, "2 1"],
    ["CH4", "C", "H H H H", 0, "1 1 1 1", 0], ["CF4", "C", "F F F F", 0, "1 1 1 1", 0], ["SiCl4", "Si", "Cl Cl Cl Cl", 0, "1 1 1 1", 0], ["CHCl3", "C", "H Cl Cl Cl", 0, "1 1 1 1", 1], ["CH3F", "C", "F H H H", 0, "1 1 1 1", 1], ["CH2F2", "C", "F F H H", 0, "1 1 1 1", 1], ["NH4^+", "N", "H H H H", 0, "1 1 1 1"], ["SO4^2-", "S", "O O O O", 0, "1 1 1 1"], ["PO4^3-", "P", "O O O O", 0, "1 1 1 1"],
    ["NH3", "N", "H H H", 1, "1 1 1", 1], ["NF3", "N", "F F F", 1, "1 1 1", 1], ["PCl3", "P", "Cl Cl Cl", 1, "1 1 1", 1], ["H3O^+", "O", "H H H", 1, "1 1 1"], ["ClO3^-", "Cl", "O O O", 1, "1 1 1"], ["SO3^2-", "S", "O O O", 1, "1 1 1"],
    ["H2O", "O", "H H", 2, "1 1", 1], ["H2S", "S", "H H", 2, "1 1", 1], ["OF2", "O", "F F", 2, "1 1", 1], ["SCl2", "S", "Cl Cl", 2, "1 1", 1],
    ["PCl5", "P", "Cl Cl Cl Cl Cl", 0, "1 1 1 1 1", 0], ["AsF5", "As", "F F F F F", 0, "1 1 1 1 1", 0], ["SF4", "S", "F F F F", 1, "1 1 1 1", 1], ["SeF4", "Se", "F F F F", 1, "1 1 1 1", 1], ["ClF3", "Cl", "F F F", 2, "1 1 1", 1], ["BrF3", "Br", "F F F", 2, "1 1 1", 1], ["XeF2", "Xe", "F F", 3, "1 1", 0], ["I3^-", "I", "I I", 3, "1 1"],
    ["SF6", "S", "F F F F F F", 0, "1 1 1 1 1 1", 0], ["PF6^-", "P", "F F F F F F", 0, "1 1 1 1 1 1"], ["BrF5", "Br", "F F F F F", 1, "1 1 1 1 1", 1], ["IF5", "I", "F F F F F", 1, "1 1 1 1 1", 1], ["XeF4", "Xe", "F F F F", 2, "1 1 1 1", 0], ["ICl4^-", "I", "Cl Cl Cl Cl", 2, "1 1 1 1"]
  ].map(function (r) { var o = r[2].split(" "); return { f: r[0], c: r[1], t: o, lp: r[3], bo: r[4].split(" ").map(Number), pol: r[5], n: o.length + r[3] }; });
  var VAL = { H: 1, Be: 2, B: 3, C: 4, Si: 4, N: 5, P: 5, As: 5, O: 6, S: 6, Se: 6, F: 7, Cl: 7, Br: 7, I: 7, Xe: 8 };
  function charge(f) { var q = f.split("^")[1]; if (!q) return 0; var k = parseInt(q, 10) || 1; return /-$/.test(q) ? -k : k; }
  function valence(m) { return VAL[m.c] + m.t.reduce(function (s, a) { return s + VAL[a]; }, 0) - charge(m.f); }
  var EDG = { 2: "linear", 3: "trigonal planar", 4: "tetrahedral", 5: "trigonal bipyramidal", 6: "octahedral" };
  var MG = { "2-0": "linear", "3-0": "trigonal planar", "3-1": "bent", "4-0": "tetrahedral", "4-1": "trigonal pyramidal", "4-2": "bent", "5-0": "trigonal bipyramidal", "5-1": "seesaw", "5-2": "T-shaped", "5-3": "linear", "6-0": "octahedral", "6-1": "square pyramidal", "6-2": "square planar" };
  var ANG = { "2-0": "180°", "3-0": "about 120°", "3-1": "a bit less than 120°", "4-0": "about 109.5°", "4-1": "less than 109.5°", "4-2": "less than 109.5°", "5-0": "90° and 120°", "5-1": "a bit less than 90° and less than 120°", "5-2": "a bit less than 90°", "5-3": "180°", "6-0": "90°", "6-1": "a bit less than 90°", "6-2": "90°" };
  var HYB = { 2: "sp", 3: "sp²", 4: "sp³", 5: "sp³d", 6: "sp³d²" };
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function some(right, pool, n) { return shuffle([right].concat(shuffle(pool.filter(function (x) { return x !== right; })).slice(0, n - 1))); }
  function key(m) { return m.n + "-" + m.lp; }
  function plural(k, w) { return k + " " + w + (k === 1 ? "" : "s"); }
  function why(m) { return plural(m.t.length, "bonded atom") + " + " + plural(m.lp, "lone pair") + " = " + m.n + " domains"; }
  // a sketch of the central atom: bonds, and its own lone pairs
  function sketch(m) {
    var W = 230, H = 190, cx = W / 2, cy = H / 2, n = m.n, h = "", a0 = m.lp ? 90 : -90, R = 66, slots = [], i;
    for (i = 0; i < n; i++) slots.push(a0 + 360 * i / n);
    var lp = m.lp === 0 ? [] : m.lp === 1 ? [slots.indexOf(a0)] : n === 4 ? [0, 1] : n === 5 && m.lp === 2 ? [0, 2] : n === 5 ? [0, 2, 3] : [0, 3], j = 0;
    slots.forEach(function (d, s) {
      var x = Math.cos(d * Math.PI / 180), y = -Math.sin(d * Math.PI / 180) * -1; y = Math.sin(d * Math.PI / 180) * -1; var px = -y, py = x;
      if (lp.indexOf(s) >= 0) { [-5, 5].forEach(function (k) { h += '<circle cx="' + (cx + x * 25 + px * k).toFixed(1) + '" cy="' + (cy + y * 25 + py * k).toFixed(1) + '" r="3" fill="#6B3FA0"/>'; }); return; }
      var o = m.bo[j], off = o === 1 ? [0] : o === 2 ? [-3.5, 3.5] : [-6, 0, 6]; off.forEach(function (k) { h += '<line x1="' + (cx + x * 19 + px * k).toFixed(1) + '" y1="' + (cy + y * 19 + py * k).toFixed(1) + '" x2="' + (cx + x * (R - 15) + px * k).toFixed(1) + '" y2="' + (cy + y * (R - 15) + py * k).toFixed(1) + '" stroke="#13223D" stroke-width="2.4"/>'; });
      h += '<text x="' + (cx + x * R).toFixed(1) + '" y="' + (cy + y * R + 6).toFixed(1) + '" text-anchor="middle">' + m.t[j] + "</text>"; j++;
    });
    return '<figure class="sk"><svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Lewis sketch of ' + ft(m.f) + ": " + m.c + " with " + m.t.map(function (t, k) { return ["", "a single", "a double", "a triple"][m.bo[k]] + " bond to " + t; }).join(", ") + ", and " + plural(m.lp, "lone pair") + ' on ' + m.c + '."><text x="' + cx + '" y="' + (cy + 7) + '" text-anchor="middle" class="c">' + m.c + "</text>" + h + "</svg><figcaption>Lone pairs on the outer atoms are not drawn." + (/\^|SO[23]|O3/.test(m.f) ? " This is one of the ways to draw it." : "") + "</figcaption></figure>";
  }

  // ---------- problem makers: { q, steps: [{ ask, opts:[...], a } or { ask, num, unit }], done } ----------
  var last = {};
  function fresh(k, list) { var x; do { x = pick(list); } while (list.length > 2 && x === last[k]); last[k] = x; return x; }
  var MAKE = {
    shape: function () {
      var g = pick([2, 3, 3, 4, 4, 4, 5, 5, 6, 6]), m = fresh("shape", BANK.filter(function (x) { return x.n === g; })), k = key(m), v = valence(m), q = charge(m.f);
      return { q: "Find the shape of <b>" + fm(m.f) + "</b>. The central atom is " + m.c + ".", steps: [
        { ask: "Count all of the valence electrons.", num: v, ok: m.c + " has " + VAL[m.c] + ", and the outer atoms have " + m.t.map(function (t) { return VAL[t]; }).join(" + ") + (q ? ". The charge " + (q < 0 ? "adds " : "takes away ") + Math.abs(q) : "") + ". Total: " + v + ".", no: "Add the group's valence electrons for every atom." + (q ? " Then " + (q < 0 ? "add one for each negative charge." : "take one away for each positive charge.") : ""), after: sketch(m) },
        { ask: "Count the electron domains on " + m.c + ".", opts: ["2", "3", "4", "5", "6"], a: String(m.n), ok: why(m) + ".", no: "Each lone pair is one domain. Each bond is one domain, even a double or triple bond." },
        { ask: "Name the electron-domain geometry.", opts: [2, 3, 4, 5, 6].map(function (d) { return EDG[d]; }), a: EDG[m.n], ok: m.n + " domains are " + EDG[m.n] + ".", no: "Match the number of domains to the table above." },
        { ask: "Name the molecular geometry.", opts: some(MG[k], m.n < 4 ? ["linear", "bent", "trigonal planar", "tetrahedral"] : m.n === 4 ? ["tetrahedral", "trigonal pyramidal", "bent", "trigonal planar"] : m.n === 5 ? ["trigonal bipyramidal", "seesaw", "T-shaped", "linear"] : ["octahedral", "square pyramidal", "square planar", "tetrahedral"], 4), a: MG[k], ok: (m.lp ? "Leave out the " + (m.lp > 1 ? "lone pairs" : "lone pair") + " and name the shape of the atoms." : "There are no lone pairs, so the two geometries match."), no: "Look only at where the atoms are. " + plural(m.lp, "lone pair") + " on " + m.c + "." },
        { ask: "Estimate the bond angle" + (m.n > 4 && m.lp < 2 ? "s" : "") + ".", opts: some(ANG[k], ["180°", "about 120°", "a bit less than 120°", "about 109.5°", "less than 109.5°", "90°", "a bit less than 90°"].concat(m.n === 5 ? ["90° and 120°", "a bit less than 90° and less than 120°"] : []), 4), a: ANG[k], ok: m.lp && k !== "5-3" && k !== "6-2" ? "Lone pairs push the bonds a little closer together." : k === "5-3" ? "The three lone pairs balance around the middle, so the atoms stay in a straight line." : k === "6-2" ? "The two lone pairs balance each other, so the angles stay at 90°." : "With no lone pairs on " + m.c + ", start from the ideal angle.", no: "Start from the ideal angle for " + m.n + " domains. Then ask whether lone pairs squeeze it." }] };
    },
    polar: function () {
      var want = Math.random() < 0.5 ? 1 : 0, m = fresh("polar", BANK.filter(function (x) { return x.pol === want && x.f !== "O3" && x.f !== "CS2"; })), k = key(m), same = m.t.every(function (t) { return t === m.t[0]; }), bal = m.lp === 0 || k === "5-3" || k === "6-2";
      return { q: "Is <b>" + fm(m.f) + "</b> polar? " + sketch(m), steps: [
        { ask: "Name the molecular geometry.", opts: some(MG[k], ["linear", "bent", "trigonal planar", "trigonal pyramidal", "tetrahedral"].concat(m.n > 4 ? ["seesaw", "T-shaped", "square planar", "square pyramidal", "octahedral"] : []), 4), a: MG[k], ok: why(m) + ".", no: "Count the domains on " + m.c + ", then leave the lone pairs out of the name." },
        { ask: "Are all of the outer atoms the same?", opts: ["Yes", "No"], a: same ? "Yes" : "No", ok: same ? "All of them are " + m.t[0] + "." : "They are different, so the bond dipoles are not equal.", no: "Look at the outer atoms: " + m.t.join(", ") + "." },
        { ask: "Do the bond dipoles cancel?", opts: ["Yes, so it is nonpolar", "No, so it is polar"], a: m.pol ? "No, so it is polar" : "Yes, so it is nonpolar", ok: m.pol ? (same ? "The lone " + (m.lp > 1 ? "pairs leave" : "pair leaves") + " the atoms off balance, so the dipoles add." : "Different outer atoms leave the molecule off balance.") : (m.lp ? "The lone pairs balance each other, and so do the bonds." : "Identical atoms in a balanced shape cancel."), no: bal && same ? "The shape is balanced, and all the outer atoms are the same." : "Something is off balance here. Check the lone pairs and the outer atoms." }] };
    },
    imf: function () {
      if (Math.random() < 0.5) {
        var T = [["CH4", "Dispersion only", "It is nonpolar."], ["Br2", "Dispersion only", "Both atoms are the same, so it is nonpolar."], ["CO2", "Dispersion only", "It is linear, and its bond dipoles cancel."], ["CCl4", "Dispersion only", "It is tetrahedral with four identical atoms, so it is nonpolar."], ["C3H8", "Dispersion only", "Hydrocarbons are nonpolar or very nearly so."], ["Xe", "Dispersion only", "It is a single atom, so it cannot have a permanent dipole."],
          ["HCl", "Dispersion and dipole–dipole", "It is polar, but its H is on Cl, not on N, O, or F."], ["CHCl3", "Dispersion and dipole–dipole", "It is polar, and its H is on carbon."], ["SO2", "Dispersion and dipole–dipole", "It is bent and polar, and it has no H."], ["CH3F", "Dispersion and dipole–dipole", "It is polar. It has F, but every H is on carbon."], ["H2S", "Dispersion and dipole–dipole", "It is bent and polar, but its H is on S."], ["PCl3", "Dispersion and dipole–dipole", "It is a pyramid, so it is polar, and it has no H."],
          ["NH3", "Dispersion, dipole–dipole, and hydrogen bonding", "It has H on N, and N has a lone pair."], ["CH3OH", "Dispersion, dipole–dipole, and hydrogen bonding", "It has H on O."], ["HF", "Dispersion, dipole–dipole, and hydrogen bonding", "It has H on F."], ["H2O2", "Dispersion, dipole–dipole, and hydrogen bonding", "It has H on O."], ["CH3NH2", "Dispersion, dipole–dipole, and hydrogen bonding", "It has H on N."]], r = fresh("imfA", T);
        return { q: "Which intermolecular forces act between molecules of <b>" + fm(r[0]) + "</b>?".replace("molecules of <b>Xe", "atoms of <b>Xe"), steps: [{ ask: "Choose all that apply, as one answer.", opts: ["Dispersion only", "Dispersion and dipole–dipole", "Dispersion, dipole–dipole, and hydrogen bonding"], a: r[1], ok: r[2], no: "Ask two questions. Is the molecule polar? Is there an H on N, O, or F?" }] };
      }
      var B = [["CH4", -162, "SiH4", -112, "Both are nonpolar. SiH₄ has more electrons, so its dispersion forces are stronger."], ["F2", -188, "Cl2", -34, "Both are nonpolar. Cl₂ has more electrons, so its dispersion forces are stronger."], ["Cl2", -34, "Br2", 59, "Both are nonpolar. Br₂ has more electrons, so its dispersion forces are stronger."], ["PH3", -88, "NH3", -33, "NH₃ is smaller, but it can hydrogen bond. PH₃ cannot."], ["H2S", -60, "H2O", 100, "H₂O is smaller, but it can hydrogen bond. H₂S cannot."], ["HCl", -85, "HF", 20, "HF is smaller, but it can hydrogen bond. HCl cannot."], ["C2H6", -89, "CH3OH", 65, "They are close in size, but CH₃OH can hydrogen bond."], ["CH3OCH3", -25, "CH3CH2OH", 78, "They have the same formula, C₂H₆O. Only ethanol has an H on O, so only ethanol can hydrogen bond to itself."], ["CO2", -78, "CS2", 46, "Both are nonpolar. CS₂ has more electrons, so its dispersion forces are stronger."], ["CH4", -162, "CCl4", 77, "Both are nonpolar. CCl₄ has 74 electrons and CH₄ has 10."], ["C3H8", -42, "CH3CHO", 20, "They have the same molar mass, 44 g/mol, but CH₃CHO is polar."]], p = fresh("imfB", B), sub = p[0] === "CO2" ? " (CO₂ turns straight from solid to gas at that temperature.)" : "";
      return { q: "Which has the higher boiling point, <b>" + fm(p[0]) + "</b> or <b>" + fm(p[2]) + "</b>?", steps: [{ ask: "Choose one.", opts: shuffle([fm(p[0]), fm(p[2])]), a: fm(p[2]), ok: p[4] + " " + fm(p[2]) + ": " + String(p[3]).replace("-", "−") + " °C. " + fm(p[0]) + ": " + String(p[1]).replace("-", "−") + " °C." + sub, no: "Look for hydrogen bonding first, then polarity, then the number of electrons." }] };
    },
    overlap: function () {
      var A = { H: ["1s", "1s¹"], F: ["2p", "[He]2s²2p⁵"], Cl: ["3p", "[Ne]3s²3p⁵"], Br: ["4p", "[Ar]4s²3d¹⁰4p⁵"], I: ["5p", "[Kr]5s²4d¹⁰5p⁵"] }, P = [["H2", "H", "H"], ["HF", "H", "F"], ["HCl", "H", "Cl"], ["HBr", "H", "Br"], ["HI", "H", "I"], ["F2", "F", "F"], ["Cl2", "Cl", "Cl"], ["Br2", "Br", "Br"], ["I2", "I", "I"], ["ClF", "Cl", "F"], ["BrCl", "Br", "Cl"]], m = fresh("ov", P), S = function (x) { return x + " " + A[x][0].replace(/([sp])/, "<i>$1</i>"); }, pool = ["1s", "2s", "2p", "3s", "3p", "4s", "4p", "5s", "5p"].map(function (o) { return o.replace(/([sp])/, "<i>$1</i>"); }), st = [];
      [m[1]].concat(m[1] === m[2] ? [] : [m[2]]).forEach(function (x) { var r = A[x][0].replace(/([sp])/, "<i>$1</i>"), nn = A[x][0][0]; st.push({ ask: "Which orbital of " + x + " is half filled?", opts: some(r, x === "H" ? pool.slice(0, 4) : [nn + "<i>s</i>", (nn - 1) + "<i>p</i>", (Number(nn) + 1) + "<i>s</i>", "1<i>s</i>"], 4), a: r, ok: x + " is " + A[x][1] + ".", no: x + " is " + A[x][1] + ". Look for the orbital that has one unpaired electron." }); });
      var ss = m[1] === "H" && m[2] === "H", kind = ss ? "two spheres overlap" : m[1] === "H" ? "a sphere overlaps one end of a <i>p</i> orbital" : "two <i>p</i> orbitals overlap end to end";
      st.push({ ask: "How do the two orbitals meet?", opts: ["two spheres overlap", "a sphere overlaps one end of a <i>p</i> orbital", "two <i>p</i> orbitals overlap end to end"], a: kind, ok: S(m[1]) + " overlaps " + S(m[2]) + ".", no: "An <i>s</i> orbital is a sphere. A <i>p</i> orbital has two lobes along a line." });
      return { q: "Describe the bond in <b>" + fm(m[0]) + "</b> with valence bond theory.", steps: st };
    },
    hybrid: function () {
      var g = pick([2, 3, 4, 4, 4, 5, 6]), m = fresh("hy", BANK.filter(function (x) { return x.n === g; })), left = m.n < 4 ? 4 - m.n : 0;
      var st = [{ ask: "Count the electron domains on " + m.c + ".", opts: ["2", "3", "4", "5", "6"], a: String(m.n), ok: why(m) + ".", no: "Count each lone pair once and each bond once." }, { ask: "Name the hybrid orbitals.", opts: ["sp", "sp²", "sp³", "sp³d", "sp³d²"], a: HYB[m.n], ok: m.n + " domains need " + m.n + " hybrid orbitals.", no: "The number of orbitals mixed has to equal the number of domains, " + m.n + "." }];
      if (m.n < 5) st.push({ ask: "How many <i>p</i> orbitals on " + m.c + " are left unmixed?", opts: ["0", "1", "2", "3"], a: String(left), ok: ["All three <i>p</i> orbitals were mixed.", "One is left. It can make one π bond.", "Two are left. They can make two π bonds."][left], no: "There are three <i>p</i> orbitals to start with. The small number in " + HYB[m.n] + (m.n === 2 ? " (no number means 1)" : "") + " tells how many were mixed." });
      return { q: "What is the hybridization of " + m.c + " in <b>" + fm(m.f) + "</b>? " + sketch(m), steps: st };
    },
    sigmapi: function () {
      var B = [["ethylene", "CH₂=CH₂", 5, 1], ["acetylene", "HC≡CH", 3, 2], ["hydrogen cyanide", "HC≡N", 2, 2], ["formaldehyde", "H₂C=O", 3, 1], ["nitrogen", "N≡N", 1, 2], ["acetonitrile", "CH₃–C≡N", 5, 2], ["acetone", "CH₃–C(=O)–CH₃", 9, 1], ["acrylonitrile", "CH₂=CH–C≡N", 6, 3], ["propene", "CH₃–CH=CH₂", 8, 1], ["propyne", "CH₃–C≡CH", 6, 2], ["acetic acid", "CH₃–C(=O)–O–H", 7, 1], ["1,3-butadiene", "CH₂=CH–CH=CH₂", 9, 2], ["phosgene", "Cl–C(=O)–Cl", 3, 1], ["formic acid", "H–C(=O)–O–H", 4, 1], ["vinyl chloride", "CH₂=CH–Cl", 5, 1]], m = fresh("sp", B);
      return { q: "Count the bonds in " + m[0] + ", <b>" + m[1] + "</b>.", steps: [{ ask: "How many σ bonds?", num: m[2], ok: "One for every pair of bonded atoms.", no: "Count each connection between two atoms once, including every C–H bond." }, { ask: "How many π bonds?", num: m[3], ok: "One for each double bond and two for each triple bond.", no: "A double bond adds one π bond. A triple bond adds two." }] };
    },
    bondorder: function () {
      var X = F.SP.concat([["B2-", 7], ["C2-", 9], ["N2-", 11], ["C2+", 7], ["F2+", 13], ["Li2+", 1], ["F2-", 15]]), s = fresh("bo", X), t = F.tally(s[0], s[1]);
      return { q: "Use molecular orbital theory on <b>" + F.sname(s[0]) + "</b>, which has " + plural(s[1], "valence electron") + ".", steps: [
        { ask: "How many are in bonding orbitals?", num: t.b, ok: "Bonding: " + t.b + ". Antibonding: " + t.a + ".", no: "Fill from the bottom: " + F.levelNames(s[0]) + ". The ones with a star are antibonding." },
        { ask: "What is the bond order?", num: t.bo, ok: "(" + t.b + " − " + t.a + ")/2 = " + t.bo + "." + (t.bo === 0 ? " No stable bond forms." : ""), no: "(bonding − antibonding)/2, and " + s[1] + " − " + t.b + " = " + t.a + " are antibonding." },
        { ask: "Is it paramagnetic or diamagnetic?", opts: ["Paramagnetic", "Diamagnetic"], a: t.u ? "Paramagnetic" : "Diamagnetic", ok: plural(t.u, "unpaired electron") + ".", no: "Paramagnetic means at least one unpaired electron. Remember to put one electron in each π orbital before pairing." }] };
    },
    deloc: function () {
      if (Math.random() < 0.55) {
        var R = [["O3", 3, 2, "O–O"], ["SO2", 3, 2, "S–O"], ["NO2^-", 3, 2, "N–O"], ["NO3^-", 4, 3, "N–O"], ["CO3^2-", 4, 3, "C–O"], ["HCO2^-", 3, 2, "C–O"], ["C6H6", 9, 6, "C–C"]], m = fresh("dlA", R), v = m[1] / m[2];
        return { q: "Find the average bond order of the " + m[3] + " bonds in <b>" + fm(m[0]) + "</b>" + (m[0] === "C6H6" ? " (benzene)" : m[0] === "HCO2^-" ? " (the formate ion)" : "") + ".", steps: [{ ask: "How many " + m[3] + " bonds are in one resonance structure? Count a double bond as 2.", num: m[1], ok: "One structure has " + (m[1] - m[2]) + " double and " + (2 * m[2] - m[1]) + " single: " + (m[1] - m[2]) + "(2) + " + (2 * m[2] - m[1]) + "(1) = " + m[1] + ".", no: "Draw one structure. Count each single bond as 1 and each double bond as 2." }, { ask: "How many places share them?", num: m[2], ok: "There are " + m[2] + " " + m[3] + " connections.", no: "Count the pairs of atoms joined by a " + m[3] + " bond." }, { ask: "What is the average bond order? Use two decimal places if you need them.", num: v, tol: 0.006, ok: m[1] + " ÷ " + m[2] + " = " + (v === 1.5 ? "1.5" : "1.33") + ".", no: "Divide the number of bonds by the number of places." }] };
      }
      var L = [["C2H4", 0, "Its π bond is between two carbons only."], ["H2CO", 0, "Its π bond is between C and O only."], ["C2H2", 0, "Both π bonds are between the same two carbons."], ["HCN", 0, "Both π bonds are between C and N."], ["N2", 0, "It has only two atoms."], ["C6H6", 1, "Six parallel <i>p</i> orbitals overlap around the ring."], ["O3", 1, "Two equivalent resonance structures spread the π electrons over three atoms."], ["NO3^-", 1, "Three equivalent resonance structures spread the π electrons over four atoms."], ["CO3^2-", 1, "Three equivalent resonance structures spread the π electrons over four atoms."], ["SO2", 1, "Two equivalent resonance structures spread the π electrons over three atoms."]], q = fresh("dlB", L);
      return { q: "Are the π electrons in <b>" + fm(q[0]) + "</b> localized or delocalized?", steps: [{ ask: "Choose one.", opts: ["Localized", "Delocalized"], a: q[1] ? "Delocalized" : "Localized", ok: q[2], no: "Ask whether you can draw equivalent resonance structures that move the double bond." }] };
    }
  };
  function drill(kind, title) {
    var box = el("section", "drill"), h = el("h3", null, "Practice: " + title), q = el("div", "dq"), ol = el("ol", "steps"), foot = el("div", "drow"), nx = btn("btn", "New problem", next), tal = el("span", "tally"), cur, clean, done = 0; tal.setAttribute("aria-live", "polite");
    box.setAttribute("aria-label", "Practice: " + title); foot.appendChild(nx); foot.appendChild(tal); [h, q, ol, foot].forEach(function (e) { box.appendChild(e); });
    function next(e) { cur = MAKE[kind](); clean = true; q.innerHTML = cur.q; ol.innerHTML = ""; step(0, !!e); }
    function step(i, focus) {
      var s = cur.steps[i], li = el("li", "now", '<span class="num" aria-hidden="true">' + (i + 1) + "</span>"), b = el("div", "tx"), lab = el("p", "ask", s.ask), fb = el("div", "fb"), id = "dq" + Math.random().toString(36).slice(2, 8), first; lab.id = id; fb.setAttribute("aria-live", "polite"); b.appendChild(lab);
      function right() { li.className = "done"; fb.className = "fb ok"; fb.innerHTML = "<b>Correct.</b> " + s.ok; if (s.after) b.appendChild(el("div", null, s.after)); if (i + 1 < cur.steps.length) step(i + 1, true); else { done++; tal.textContent = (clean ? "Solved with no misses. " : "Solved. ") + done + " finished so far."; nx.focus({ preventScroll: true }); } }
      function wrong() { clean = false; fb.className = "fb no"; fb.innerHTML = "<b>Not yet.</b> " + s.no; }
      if (s.opts) {
        var g = el("div", "opts"); g.setAttribute("role", "group"); g.setAttribute("aria-labelledby", id);
        s.opts.forEach(function (o) { var x = btn("opt", o, function () { if (o === s.a) { Array.prototype.forEach.call(g.children, function (c) { c.disabled = true; }); x.classList.add("right"); x.disabled = false; x.setAttribute("aria-disabled", "true"); x.replaceWith(el("span", "opt right", o)); right(); } else { x.classList.add("wrong"); wrong(); } }); g.appendChild(x); if (!first) first = x; }); b.appendChild(g);
      } else {
        var r = el("div", "drow"), n = el("input"), c = btn("btn", "Check", go); n.type = "text"; n.inputMode = "decimal"; n.autocomplete = "off"; n.setAttribute("aria-labelledby", id); first = n; r.appendChild(n); r.appendChild(c); b.appendChild(r);
        function go() { var v = n.value.trim().replace(",", ".").replace("½", ".5").replace(/^(\d+)\s*\/\s*(\d+)$/, function (m, a, d) { return a / d; }); if (v === "" || !isFinite(v)) { fb.className = "fb no"; fb.innerHTML = "Type a number."; return; } if (Math.abs(Number(v) - s.num) <= (s.tol || 0.001)) { n.readOnly = true; c.disabled = true; right(); } else wrong(); }
        n.addEventListener("keydown", function (e) { if (e.key === "Enter") go(); });
      }
      b.appendChild(fb); li.appendChild(b); ol.appendChild(li); if (focus && first) first.focus({ preventScroll: true });
    }
    next(); return box;
  }
  return { drill: drill, BANK: BANK, valence: valence, MAKE: MAKE, MG: MG, key: key };
})();
