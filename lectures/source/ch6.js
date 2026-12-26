// Chapter 6 content. To rebuild the pages after an edit: node lectures/source/build.js
const { M, N, EQ, esc, C, t, wide, p, pts, steps, box, svg, tx, table, cut, cutInline, hand, bolt, S, POLLS, slide, live, vote } = require('./kit.js')('steps fc fewer');
const LW = require('../assets/lewis.js');
const mid = 'text-anchor="middle"', fat = 'font-weight="800"';
const tk = ([t, u, x]) => ({ t, u, x }), F = (n, d) => ({ n: n.map(tk), d: d.map(tk) });
const work = (id, parts, say, cls = '') => EQ(parts, { step: 1, id, cls: ('wait ' + cls).trim() }).replace('<span class="ans', cutInline(id, say) + '<span class="ans');
const big = (s, z = 4.4) => `<p style="font-size:${z}rem;font-weight:700;color:${C.blue}">${N(s)}</p>`;
/* a Lewis structure as a picture: m is a molecule for lewis.js; o.label adds a caption under it */
const mol = (w, h, m, o = {}) => svg(w, h, (o.alt ? o.alt + ' ' : '') + LW.say(m, o), LW.svg(m, o) + (o.extra || ''));
/* a double-headed resonance arrow, and an ordinary reaction arrow, drawn as paths so no font is needed */
const dbl = (x, y, w = 110) => `<path d="M${x - w / 2 + 6} ${y}H${x + w / 2 - 6}" stroke="${C.ink}" stroke-width="6"/><path d="M${x - w / 2} ${y}l22 -14v28zM${x + w / 2} ${y}l-22 -14v28z" fill="${C.ink}"/>`;
const arr = (x, y, w = 110) => `<path d="M${x - w / 2} ${y}H${x + w / 2 - 8}" stroke="${C.ink}" stroke-width="6"/><path d="M${x + w / 2} ${y}l-24 -15v30z" fill="${C.ink}"/>`;

/* molecules used on the slides */
const H2O = { atoms: [['O', 300, 120, 2], ['H', 190, 210, 0], ['H', 410, 210, 0]], bonds: [[0, 1, 1], [0, 2, 1]] };
const F2 = { atoms: [['F', 220, 130, 3], ['F', 380, 130, 3]], bonds: [[0, 1, 1]] };
const N2 = { atoms: [['N', 220, 110, 1], ['N', 380, 110, 1]], bonds: [[0, 1, 3]] };
const CO2 = { atoms: [['O', 160, 110, 2], ['C', 300, 110, 0], ['O', 440, 110, 2]], bonds: [[0, 1, 2], [1, 2, 2]] };
const C2H4 = { atoms: [['C', 240, 110, 0], ['C', 380, 110, 0], ['H', 150, 40, 0], ['H', 150, 180, 0], ['H', 470, 40, 0], ['H', 470, 180, 0]], bonds: [[0, 1, 2], [0, 2, 1], [0, 3, 1], [1, 4, 1], [1, 5, 1]] };
const HCN = (x = 0) => ({ atoms: [['H', 130 + x, 120, 0], ['C', 270 + x, 120, 0], ['N', 410 + x, 120, 1]], bonds: [[0, 1, 1], [1, 2, 3]] });
const HNC = (x = 0) => ({ atoms: [['H', 130 + x, 120, 0], ['N', 270 + x, 120, 0], ['C', 410 + x, 120, 1]], bonds: [[0, 1, 1], [1, 2, 3]] });

/* ---------------------------------------------------------------- opening */
S.push({ id: 'cover', kind: 'cover', title: 'Representing Molecules', notes: 'Six Lewis structures appear one after another: water, carbon dioxide, ammonia, hydrogen cyanide, methane and ozone. Gold dots are lone pairs; the circled signs on ozone are formal charges. Ask: why does carbon end up with four bonds every time, and why does ozone need charges at all? Both answers come today.',
  body: `<div class="art" data-lab="cover6"><canvas role="img" aria-label="Lewis structures appear one after another: water, carbon dioxide, ammonia, hydrogen cyanide, methane and ozone. Lone pairs are gold dots, and ozone shows circled formal charges." style="width:100%;height:100%;object-fit:cover"></canvas></div><button type="button" class="motion">Play motion</button><div class="ttl" style="max-width:96rem"><h1 id="h-cover" tabindex="-1">Representing <br>Molecules</h1><p>Chapter 6 of Burdge and Overby, <br><i>Chemistry: Atoms First</i></p><p><b>General Chemistry I, Prof. John Picione</b><br>Seminole State College of Florida</p><p class="fine">Instructor’s own course material, not an official college publication.</p></div>` });

slide('how', 'Welcome', 'Drawing what we cannot see', `
${p('Chapter 5 named covalent compounds. Now we draw them: every valence electron, shared or not.', 'lead')}
<div class="two">${box('Sharing electrons', `${p('**6.1** The octet rule and Lewis structures')}${p('**6.2** Electronegativity, polarity and dipole moments')}${p('**6.3** Drawing Lewis structures, step by step')}`)}${box('Choosing the best drawing', `${p('**6.4** Formal charge')}${p('**6.5** Resonance')}${p('**6.6** Exceptions to the octet rule')}`)}</div>
<div class="three">${box('White: take notes', '', '')}${box('Gold: vote on your phone', '', 'gold')}${box('Blue: live lab', '', 'blue')}</div>
${p('**One idea to carry through:** atoms share electrons until each one counts eight around itself.')}`,
  { notes: 'About two lectures. Sections 6.1 to 6.3 get students drawing; 6.4 to 6.6 decide between drawings. Chapter 7 turns these flat drawings into three-dimensional shapes, so time spent here pays off next week. The chapter opener, page 210, is about free radicals and antioxidants, which return in Section 6.6.' });

vote('share', 'Warm-up', 'Which pair of atoms is most likely to share electrons instead of transferring them?', { c: ['Na and Cl', 'Mg and O', 'C and O', 'K and Br'], a: 3, why: 'Carbon and oxygen are both nonmetals, and neither can pull an electron away from the other. The other three pairs are a metal with a nonmetal.', notes: 'A review of Chapter 5. By the end of Section 6.2, students can make this call with numbers: electronegativity differences.' });

/* ---------------------------------------------------------------- 6.1 */
slide('octet', '6.1 The octet rule', 'Share electrons until each atom counts eight', `
<div class="two l4060 mid"><figure>${svg(600, 470, 'Two Lewis structures. Fluorine, F2: one single bond between the F atoms, and three lone pairs on each. Water, H2O: oxygen has single bonds to two hydrogen atoms and two lone pairs.', LW.svg(F2, { z: 70 }) + tx(300, 235, 'one shared pair: a single bond', 26, mid + ' ' + fat) + `<g transform="translate(0 175)">${LW.svg(H2O, { z: 70 })}</g>` + tx(300, 468, 'O counts 8. Each H counts 2.', 26, mid + ' ' + fat))}</figure>
<div class="stack">${box('Octet rule', p('Atoms lose, gain or share electrons until they have the electron count of a noble gas: eight valence electrons, or two for hydrogen.'))}
${box('Lewis structure', p('Each shared pair is a line. Each unshared pair, a **lone pair**, is two dots. Shared electrons count for both atoms.'))}
${box('', p('Fluorine has 7 valence electrons. Sharing one pair gives each F atom 8.'), 'gold')}</div></div>`,
  { notes: 'Pages 211 to 213. Gilbert N. Lewis proposed the octet rule in 1916, the same paper that introduced the dots of Chapter 5. Ask students to count around one F atom out loud: six in lone pairs plus two in the bond. The octet rule works best for period 2 elements; Section 6.6 has the exceptions.' });

slide('multiple', '6.1 The octet rule', 'Two or three shared pairs: double and triple bonds', `
<div class="two mid"><div class="stack"><figure>${mol(600, 200, CO2, { z: 64, alt: 'Carbon dioxide.' })}</figure><figure>${mol(600, 200, N2, { z: 64, alt: 'Nitrogen, N2.' })}</figure>
${box('', p('More shared pairs: a shorter, stronger bond. Breaking 1 mol of H–H bonds takes 436.4 kJ.'), 'gold')}</div>
${table('Average bond lengths from Table 6.1, in pm', ['Atoms', 'Single', 'Double', 'Triple'], [['C and C', '154', '133', '120'], ['N and N', '147', '124', '110'], ['C and O', '143', '121', '113']], { reveal: 2 })}</div>`,
  { notes: 'Pages 213 and 214, Table 6.1. In CO2, each double bond gives carbon four electrons, so carbon counts eight. Most stable carbon compounds have no lone pairs on carbon. Bond energies are enthalpies, which is the subject of Chapter 10.' });

vote('short', '6.1 The octet rule', 'Which bond is the shortest?', { c: ['C–O', 'C=O', 'C≡O', 'C–C'], a: 3, why: 'Three shared pairs pull the atoms closest together: 113 pm, against 121 pm for C=O and 143 pm for C–O.', notes: 'The C≡O triple bond is the one in carbon monoxide. C–C is 154 pm, the longest of the four.' });

/* ---------------------------------------------------------------- 6.2 */
const ENV = [['H', 2.2, 1, 1], ['Li', 1.0, 2, 1], ['Be', 1.6, 2, 2], ['B', 2.0, 2, 3], ['C', 2.6, 2, 4], ['N', 3.0, 2, 5], ['O', 3.4, 2, 6], ['F', 4.0, 2, 7], ['Na', 0.9, 3, 1], ['Mg', 1.3, 3, 2], ['Al', 1.6, 3, 3], ['Si', 1.9, 3, 4], ['P', 2.2, 3, 5], ['S', 2.6, 3, 6], ['Cl', 3.2, 3, 7], ['K', 0.8, 4, 1], ['Ca', 1.0, 4, 2], ['Ga', 1.8, 4, 3], ['Ge', 2.0, 4, 4], ['Se', 2.6, 4, 6], ['Br', 3.0, 4, 7], ['Rb', 0.8, 5, 1], ['Sr', 1.0, 5, 2], ['In', 1.8, 5, 3], ['Sn', 2.0, 5, 4], ['Te', 2.1, 5, 6], ['I', 2.7, 5, 7]];
const shade = v => ['#FFFFFF', '#EAF3FB', '#BBD9F3', '#8FC0EA', '#F7D85C', '#F1C400'][Math.min(5, Math.floor((v - .7) / .6))];
slide('en', '6.2 Electronegativity and polarity', 'Electronegativity: how hard an atom pulls on shared electrons', `
<div class="two l6040 mid"><figure>${svg(900, 560, 'Electronegativities of main group elements, from Figure 6.4. ' + ENV.map(([s, v]) => M.names[s] + ' ' + v.toFixed(1)).join(', ') + '. Values rise from left to right and fall from top to bottom. Fluorine, 4.0, is the highest.', ENV.map(([s, v, r, c]) => { const x = 20 + (c - 1) * 122, y = (r - 1) * 108 + 10; return `<rect x="${x}" y="${y}" width="114" height="100" rx="10" fill="${shade(v)}" stroke="${C.navy}" stroke-width="2"/>` + tx(x + 57, y + 44, s, 34, mid + ' ' + fat) + tx(x + 57, y + 84, v.toFixed(1), 30, mid); }).join(''))}</figure>
<div class="stack">${box('Electronegativity', p('An atom’s ability to draw the electrons of a covalent bond toward itself. Linus Pauling put numbers on it.'))}
${box('The trend', p('It rises across a period and falls down a group, like ionization energy. Fluorine, 4.0, is the most electronegative element.'), 'gold')}
${p('Darker gold: higher values. Every square also shows its number.')}</div></div>`,
  { notes: 'Page 216, Figure 6.4. The values here are the book’s. Atoms with a high electron affinity and a high ionization energy, like fluorine, have high electronegativities. Noble gases are left out because most of them form no bonds to compare.' });

slide('polar', '6.2 Electronegativity and polarity', 'Nonpolar, polar or ionic? Subtract.', `
<div class="two mid">${table('The difference in electronegativity decides', ['Difference', 'Bond', 'Example'], [['Under 0.5', 'nonpolar covalent', 'C–H: 2.6 − 2.2 = 0.4'], ['0.5 up to 2.0', 'polar covalent', 'O–H: 3.4 − 2.2 = 1.2'], ['2.0 or more', 'ionic', 'Na and Cl: 3.2 − 0.9 = 2.3']], { reveal: 1 })}
<div class="stack"><figure>${svg(560, 230, 'Hydrogen fluoride, with a partial positive charge on hydrogen and a partial negative charge on fluorine. An arrow under the bond points toward fluorine.', tx(170, 120, 'H', 76, mid + ' ' + fat) + tx(390, 120, 'F', 76, mid + ' ' + fat) + `<path d="M216 94H344" stroke="${C.ink}" stroke-width="6"/>` + tx(170, 40, 'δ+', 40, mid + ' ' + fat) + tx(390, 40, 'δ−', 40, mid + ' ' + fat) + `<path d="M190 180H352" stroke="${C.ink}" stroke-width="6" marker-end="url(#ar6)"/><path d="M214 164v32" stroke="${C.ink}" stroke-width="6"/><defs><marker id="ar6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="${C.ink}"/></marker></defs>`)}</figure>
${box('', p('**δ+ and δ−** mark partial charges. The arrow points toward the atom that pulls harder.'), 'gold')}</div></div>`,
  { notes: 'Pages 216 and 217, and Worked Example 6.1. These cutoffs are the book’s, and other books draw them a little differently: the change from polar to ionic is gradual. Figure 6.3 shows electron density maps of H2, HF and NaF, a nice picture of the same idea.' });

live('lab-polar', '6.2 Electronegativity and polarity', 'Polar, nonpolar or ionic?', 'Predict before you check. Say why to your neighbor.', 'polar', 'The first atom menu and the second atom menu show each electronegativity, so students can subtract before predicting. Good pairs: C and H, H and Cl, Na and F, Al and Cl. The last one is a metal with a nonmetal that the rule calls polar.');

vote('mostpolar', '6.2 Electronegativity and polarity', 'Which bond is the most polar?', { c: ['C–H', 'N–H', 'O–H', 'F–F'], a: 3, why: 'O–H has a difference of 3.4 − 2.2 = 1.2. N–H is 0.8, C–H is 0.4, and F–F is 0.', notes: 'O–H bonds are why water and alcohols behave so differently from hydrocarbons. That story continues with intermolecular forces in Chapter 7.' });

slide('dipole', '6.2 Electronegativity and polarity', 'The dipole moment measures polarity', `
<div class="two l4060 mid"><div class="stack">${box('Equation 6.1', big('μ = Q × r', 4.6))}
${p('**Q** is each partial charge and **r** the distance between them. Dipole moments are given in debyes: {1 D = 3.336 × 10^−30 C·m}.')}
${table('Table 6.2, hydrogen halides', ['Molecule', 'Bond length', 'Dipole moment'], [['HF', '0.92 Å', '1.82 D'], ['HCl', '1.27 Å', '1.08 D'], ['HBr', '1.41 Å', '0.82 D'], ['HI', '1.61 Å', '0.44 D']])}</div>
<div class="stack">${box('ClF: μ = 0.880 D, r = 1.628 Å. How big is each partial charge?', `${work('q-clf', [{ t: '0.880', u: 'D', x: 1 }, '×', { n: [{ t: '3.336 × 10^−30', us: [['C', 0], ['m', 1]] }], d: [{ t: '1', u: 'D', x: 1 }] }, '×', F([['1']], [['1.628 × 10^−10', 'm', 1]]), { ans: '1.803 × 10^−20 C' }], 'Debyes cancel, and so do meters. Coulombs are left.')}${work('q-clf2', [{ t: '1.803 × 10^−20', u: 'C', x: 1 }, '×', F([['1', 'e']], [['1.6022 × 10^−19', 'C', 1]]), { ans: '0.113 e' }], 'Coulombs cancel. The charge is about one ninth of an electron’s.')}`)}</div></div>`,
  { notes: 'Pages 218 and 219, Table 6.2. ClF data: dipole moment 0.880 D from NIST’s CCCBDB, and bond length 1.628 Å. Each partial charge is 0.113 of an electron’s charge. Worked Example 6.2 does the same for HF. The cancel lines and answers appear one step at a time.' });

slide('percent', '6.2 Electronegativity and polarity', 'Percent ionic character', `
<div class="two mid"><div class="stack">${box('Equation 6.2', big('percent ionic = μ(measured) ÷ μ(if fully ionic) × 100%', 3.2))}
${box('ClF, if the charges were a whole +1 and −1', work('q-ion', [{ t: '(1.6022 × 10^−19 C)(1.628 × 10^−10 m)' }, { ans: '2.608 × 10^−29 C·m = 7.819 D' }], 'One whole electron charge times the bond length.'))}</div>
<div class="stack">${box('So', work('q-pct6', [F([['0.880', 'D', 1]], [['7.819', 'D', 1]]), '× 100%', { ans: '11.3% ionic' }], 'Debyes cancel.'))}
${box('', p('The same 0.113 as the partial charge. Bonds with differences near 2.0 come out about 50% ionic.'), 'gold')}</div></div>`,
  { notes: 'Pages 220 and 221, Equation 6.2 and Figure 6.6. Worked Example 6.3 does HI. Percent ionic character and the partial charge in units of e are the same number, which is a quick check. No bond is 100% ionic, not even in NaF gas.' });

live('lab-ionic', '6.2 Electronegativity and polarity', 'How ionic is the bond?', 'Before each one: more or less than 50% ionic?', 'ionic', 'Eight gas-phase molecules, from BrCl to NaF. Dipole moments are NIST values; bond lengths are NIST equilibrium distances. The plot builds up point by point, and the jump past 50% comes near a difference of 2. Even NaF, the most ionic, is under 90%.');

vote('hcl', '6.2 Electronegativity and polarity', 'Which molecule has the larger dipole moment?', { c: ['HCl', 'HI', 'They are equal', 'Neither has one'], a: 1, why: 'Chlorine is more electronegative than iodine, so the charges in HCl are larger: 1.08 D against 0.44 D in Table 6.2.', notes: 'HI has the longer bond, which would raise μ, but its partial charges are much smaller. Polarity wins.' });

/* ---------------------------------------------------------------- 6.3 */
slide('steps', '6.3 Drawing Lewis structures', 'Six steps for any Lewis structure', `
<div class="two l6040">${box('Steps', `<ol style="padding-left:4rem;display:grid;gap:1.2rem">${['Count the valence electrons. Add one per negative charge; take one away per positive charge.', 'Draw the skeleton: the least electronegative atom in the middle, H always outside.', 'Take away two electrons for each bond.', 'Complete the octets of the outer atoms.', 'Put any leftover electrons on the central atom.', 'Still short of eight? Turn a lone pair into a double or triple bond.'].map(x => `<li class="step">${t(x)}</li>`).join('')}</ol>`)}
<div class="stack">${box('Check every drawing', p('Each atom has 8, each H has 2, and the electron count matches step 1.'), 'gold')}${box('Carbon', p('Carbon almost always ends up with four bonds and no lone pairs.'))}</div></div>`,
  { notes: 'Pages 222 and 223. The book’s six steps, in other words. Step 6 is where students get stuck; the next slide shows it with HCN. Worked Example 6.4 draws CS2.' });

const hcn1 = { atoms: [['H', 120, 100, 0], ['C', 260, 100, 0], ['N', 400, 100, 3]], bonds: [[0, 1, 1], [1, 2, 1]] };
slide('hcn', '6.3 Drawing Lewis structures', 'Worked example: hydrogen cyanide, HCN', `
<div class="three"><div class="box">${p('**Count:** 1 + 4 + 5 = **10** valence electrons. Skeleton H–C–N uses 4.')}<figure>${svg(520, 200, 'Skeleton: H single bonded to C, single bonded to N.', LW.svg({ atoms: [['H', 120, 100, 0], ['C', 260, 100, 0], ['N', 400, 100, 0]], bonds: [[0, 1, 1], [1, 2, 1]] }, { z: 60 }))}</figure></div>
<div class="box step">${p('**Place** the other 6 on N, the outer atom. N has 8, but C has only **4**.')}<figure>${mol(520, 200, hcn1, { z: 60, alt: 'Step 2.' })}</figure></div>
<div class="box gold step">${p('**Move** two lone pairs from N into the C–N bond. Now C has 8 and N has 8.')}<figure>${mol(520, 200, HCN(-10), { z: 60, alt: 'Finished.' })}</figure></div></div>
${p('Check: 2 + 6 + 2 = 10 electrons, H has 2, C has 8, N has 8.')}`,
  { notes: 'Each panel appears with a click. The common mistake is to stop at the middle panel because the count is right. Ask: what does carbon count there? Only four.' });

live('lab-lewis', '6.3 Drawing Lewis structures', 'Build the Lewis structure', 'Press atoms to add lone pairs; press bonds to make them double or triple.', 'lewis', 'Twelve molecules and ions, from water to the nitrite ion. Every atom and bond is a button, so the lab works from the keyboard. The Check button rejects octets that work but have larger formal charges than needed, as in O≡C–O for CO2, which previews Section 6.4. Ozone and nitrite have two correct answers.');

vote('nh4', '6.3 Drawing Lewis structures', 'How many valence electrons go into the Lewis structure of NH4^+?', { c: ['8', '9', '10', '11'], a: 1, why: '5 from nitrogen plus 4 from hydrogen is 9. Take one away for the positive charge: 8.', notes: 'Choice 2 forgets the charge, and choice 3 adds it instead of subtracting it. All 8 electrons are in the four N–H bonds.' });

vote('lpco2', '6.3 Drawing Lewis structures', 'How many lone pairs are in the Lewis structure of CO2?', { c: ['0', '2', '4', '6'], a: 3, why: 'Two on each oxygen, none on carbon. The other 8 electrons are in the two double bonds.', notes: 'Choice 4 comes from drawing single bonds, which leaves carbon with only 4 electrons. Ask a student to count 16 electrons in the final drawing.' });

slide('ions', '6.3 Drawing Lewis structures', 'Polyatomic ions: brackets and a charge', `
<div class="two mid"><figure>${mol(560, 260, { q: -1, atoms: [['C', 210, 130, 1], ['N', 350, 130, 1]], bonds: [[0, 1, 3]] }, { z: 66, bracket: true, alt: 'The cyanide ion.' })}</figure><figure>${mol(560, 340, { q: 1, atoms: [['O', 280, 175, 1], ['H', 170, 255, 0], ['H', 390, 255, 0], ['H', 280, 80, 0]], bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1]] }, { z: 62, bracket: true, alt: 'The hydronium ion.' })}</figure></div>
<div class="two">${box('Cyanide, CN⁻', p('4 + 5 + 1 = 10 electrons. Same count, and same drawing, as N2.'))}${box('Hydronium, H₃O⁺', p('6 + 3 − 1 = 8 electrons. Three bonds and one lone pair on O.'), 'gold')}</div>`,
  { notes: 'Page 223. The brackets show that the charge belongs to the whole ion, not one atom. Which atom carries it, in bookkeeping terms, is the formal charge of Section 6.4. Cyanide and N2 are isoelectronic, a word from Chapter 4.' });

/* ---------------------------------------------------------------- 6.4 */
const H3O = { q: 1, atoms: [['O', 280, 175, 1], ['H', 170, 255, 0], ['H', 390, 255, 0], ['H', 280, 80, 0]], bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1]] };
slide('fc', '6.4 Lewis structures and formal charge', 'Formal charge: electron bookkeeping', `
<div class="two mid"><div class="stack">${box('Equation 6.3', big('formal charge = valence electrons − lone-pair electrons − bonds', 3.1))}
${table('Hydronium, H₃O⁺', ['Atom', 'Valence', 'Lone-pair e⁻', 'Bonds', 'Formal charge'], [['O', '6', '2', '3', '**+1**'], ['each H', '1', '0', '1', '0']], { reveal: 4 })}
${box('', p('The formal charges add up to the charge of the molecule or ion.'), 'gold')}</div>
<div class="stack"><figure>${mol(560, 340, H3O, { z: 62, fc: true, bracket: true, alt: 'Hydronium with formal charges.' })}</figure>
${p('Each atom keeps all of its lone-pair electrons and half of each shared pair. Formal charges are drawn in a circle.')}</div></div>`,
  { notes: 'Pages 224 and 225, Equation 6.3, and Worked Example 6.5. Formal charges are not real charges: in hydronium, the positive charge is spread over the whole ion. They are a tool for choosing between drawings, which is the next slide.' });

slide('best', '6.4 Lewis structures and formal charge', 'When two drawings both have octets', `
<div class="two mid"><div class="stack">${box('Choose the structure with', steps(['formal charges of zero, if possible,', 'small formal charges, 0 and ±1, rather than ±2 or more,', 'any negative formal charge on the most electronegative atom.']))}</div>
<div class="stack"><figure>${svg(560, 450, 'Two drawings with the same atoms. H–C–N: every formal charge is zero. H–N–C: nitrogen plus 1, carbon minus 1.', `<g transform="translate(0 10)">${LW.svg(HCN(-60), { z: 62, fc: true })}</g>` + tx(280, 205, 'H–C–N: all zero. Better.', 28, mid + ' ' + fat) + `<g transform="translate(0 230)">${LW.svg(HNC(-60), { z: 62, fc: true })}</g>` + tx(280, 430, 'H–N–C: +1 and −1', 28, mid + ' ' + fat))}</figure></div></div>`,
  { notes: 'Page 226, and Worked Example 6.6. HNC does exist, in interstellar space, but on Earth hydrogen cyanide is H–C–N. The third guideline settles cases like the cyanate ion in the lab.' });

live('lab-fc', '6.4 Lewis structures and formal charge', 'Which skeleton is better?', 'Work out the formal charges on paper before you show them.', 'fc', 'Four pairs: HCN against HNC, HOCl against HClO, the cyanate ion against the fulminate ion, and OCS against OSC. The pairs come in random order and sides. Fulminates are explosive; cyanates are not.');

vote('fcco', '6.4 Lewis structures and formal charge', 'Carbon monoxide is drawn :C≡O: What is the formal charge on carbon?', { c: ['−1', '0', '+1', '+2'], a: 1, why: '4 valence electrons − 2 in the lone pair − 3 bonds = −1. Oxygen is +1, so they add up to zero.', notes: 'This is the one well-known molecule where the negative formal charge sits on the less electronegative atom. It is still the best drawing: it is the only one with an octet on both atoms.' });

/* ---------------------------------------------------------------- 6.5 */
const FOR = d => ({ q: -1, atoms: [['C', 230, 175, 0], ['H', 90, 175, 0], ['O', 330, 85, d ? 3 : 2], ['O', 330, 265, d ? 2 : 3]], bonds: [[0, 1, 1], [0, 2, d ? 1 : 2], [0, 3, d ? 2 : 1]] });
slide('res', '6.5 Resonance', 'One ion, two drawings: resonance', `
<figure>${svg(1500, 380, 'Two resonance structures of the formate ion, joined by a double-headed arrow. In the first, the upper oxygen has the double bond; in the second, the lower oxygen does. A third drawing shows the real ion, with both carbon-oxygen bonds drawn as one and a half bonds and half a negative charge on each oxygen.', `<g transform="translate(0 10)">${LW.svg(FOR(0), { z: 60, fc: true, bracket: true })}</g>` + dbl(520, 185) + `<g transform="translate(560 10)">${LW.svg(FOR(1), { z: 60, fc: true, bracket: true })}</g>` + tx(1080, 207, '=', 70, mid + ' ' + fat) + `<g transform="translate(1110 10)">${LW.svg(FOR(0), { z: 60, half: { 1: 1, 2: 1 }, charges: [null, null, '½−', '½−'], bracket: true })}</g>` + tx(1340, 374, 'the real formate ion', 26, mid + ' ' + fat))}</figure>
<div class="three">${box('Resonance structures', p('Two or more valid Lewis structures with the same atoms in the same places. Only electrons move.'))}${box('The real ion', p('It is never one structure or the other. Both C–O bonds are identical, between single and double.'), 'gold')}${box('An analogy', p('A mule is not a horse part of the time and a donkey the rest. It is always a mule.'))}</div>`,
  { notes: 'Pages 228 and 229, and Worked Example 6.7. The book uses ozone; formate, the ion of the acid in ant stings, is the same idea. The dashed line means a bond order of 1.5. A common misconception is that the ion flips between the two structures. It does not.' });

live('lab-res', '6.5 Resonance', 'Step through the resonance structures', 'Watch what moves and what stays put.', 'res', 'Ozone, nitrite, formate and benzene. Ozone’s bond length, 128 pm, is the book’s; benzene’s is about 140 pm. The real-molecule view shows half charges in circles.');

vote('no2res', '6.5 Resonance', 'How many resonance structures, each with an octet on every atom, does the nitrite ion, NO2^−, have?', { c: ['1', '2', '3', '4'], a: 2, why: 'The N=O double bond can go to either oxygen. Everything else stays the same.', notes: 'Follow up: are the two N–O bonds the same length in the real ion? Yes, and between single and double.' });

/* ---------------------------------------------------------------- 6.6 */
const BF3 = { atoms: [['B', 240, 180, 0], ['F', 240, 70, 3], ['F', 130, 250, 3], ['F', 350, 250, 3]], bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1]] };
const BF4 = { q: -1, atoms: [['B', 240, 180, 0], ['F', 240, 75, 3], ['F', 130, 180, 3], ['F', 350, 180, 3], ['F', 240, 285, 3]], bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]] };
slide('fewer', '6.6 Exceptions to the octet rule', 'Fewer than eight, and Lewis acids', `
<figure>${svg(1500, 335, 'Boron trifluoride, with only six electrons around boron, plus a fluoride ion with four lone pairs, gives the tetrafluoroborate ion, BF4 minus, in which boron has eight.', `<g transform="translate(0 0)">${LW.svg(BF3, { z: 60 })}</g>` + tx(500, 200, '+', 70, mid + ' ' + fat) + `<g transform="translate(450 0)">${LW.svg({ q: -1, atoms: [['F', 170, 180, 4]], bonds: [] }, { z: 60, bracket: true })}</g>` + arr(780, 180) + `<g transform="translate(860 0)">${LW.svg(BF4, { z: 60, bracket: true })}</g>`)}</figure>
<div class="three">${box('Incomplete octets', p('Be, B and Al can end up with fewer than eight. Boron in {BF3} has six.'))}${box('Coordinate covalent bond', p('One atom supplies both electrons of the bond. Here the fluoride ion gives a lone pair to boron.'))}${box('Lewis acid and base', p('The base donates a lone pair: {F^−}. The acid accepts it: {BF3}.'), 'gold')}</div>`,
  { notes: 'Pages 230 and 231. The book uses NH3 and BF3; fluoride works the same way. Once it forms, the new B–F bond is identical to the other three. Lewis acids and bases return with acids and bases in later courses.' });

const NO = { atoms: [['N', 200, 120, 1, 1], ['O', 340, 120, 2]], bonds: [[0, 1, 2]] };
const NO2 = { atoms: [['O', 140, 190, 3], ['N', 280, 100, 0, 1], ['O', 420, 190, 2]], bonds: [[0, 1, 1], [1, 2, 2]] };
slide('odd', '6.6 Exceptions to the octet rule', 'An odd number of electrons: free radicals', `
<div class="two mid"><div class="stack"><figure>${mol(560, 230, NO, { z: 66, alt: 'Nitrogen monoxide, NO, with 11 electrons.' })}</figure><figure>${mol(560, 280, NO2, { z: 66, fc: true, alt: 'Nitrogen dioxide, NO2, with 17 electrons.' })}</figure></div>
<div class="stack">${box('Free radical', p('A molecule with an unpaired electron. With an odd number of electrons, some atom must be short of eight.'))}
${table('Count the electrons', ['Molecule', 'Valence electrons'], [['NO', '5 + 6 = **11**'], ['NO2', '5 + 2(6) = **17**']], { reveal: 1 })}
${box('', p('Radicals react fast. Antioxidants in fruits and vegetables help the body deal with them.'), 'gold')}</div></div>`,
  { notes: 'Pages 231 and 232, and Worked Example 6.8 on ClO2. The single dot is the unpaired electron. NO is a signaling molecule in the body; NO2 is the brown gas in smog. Two NO2 molecules pair up their odd electrons to form N2O4.' });

const SF4 = { atoms: [['S', 250, 190, 1], ['F', 250, 60, 3], ['F', 110, 190, 3], ['F', 390, 190, 3], ['F', 250, 320, 3]], bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]] };
slide('expanded', '6.6 Exceptions to the octet rule', 'More than eight: period 3 and beyond', `
<div class="two l4060 mid"><figure>${mol(500, 390, SF4, { z: 60, alt: 'Sulfur tetrafluoride, SF4: four S–F bonds and one lone pair on sulfur, 10 electrons around sulfur.' })}</figure>
<div class="stack">${box('Expanded octet', p('Atoms from period 3 on have empty 3d orbitals, so they can hold more than eight: 10 in {SF4}, 12 in {SF6}.'))}
${box('Not in period 2', p('Carbon, nitrogen, oxygen and fluorine have only 2s and 2p orbitals. They never go past eight.'), 'gold')}
${p('Count for {SF4}: 6 + 4(7) = 34 electrons. 32 complete the F atoms and the bonds, and 2 more go on sulfur.')}</div></div>`,
  { notes: 'Pages 232 and 233, and Worked Example 6.9. SF6 is so stable that it is used as an insulating gas in high-voltage equipment. The explanation with d orbitals is the book’s; more advanced courses refine it.' });

vote('exp', '6.6 Exceptions to the octet rule', 'Which molecule has an atom with more than eight electrons around it?', { c: ['NF3', 'CF4', 'SF4', 'OF2'], a: 3, why: 'Sulfur, in period 3, has four bonds and a lone pair: 10 electrons. N, C and O are in period 2 and cannot go past eight.', notes: 'Choice 2 has eight exactly. Ask for the lone pairs on the central atom of each: NF3 one, CF4 none, SF4 one, OF2 two.' });

vote('rad', '6.6 Exceptions to the octet rule', 'Which one is a free radical?', { c: ['NO2', 'NO2^−', 'NO3^−', 'N2O4'], a: 1, why: 'NO2 has 17 valence electrons, an odd number. The extra electron makes nitrite even, 18.', notes: 'N2O4 is two NO2 radicals joined by their odd electrons. Nitrite and nitrate are ions from Chapter 5.' });

/* ---------------------------------------------------------------- close */
live('lab-kinds', 'Review', 'Sort the bonds and the octets', 'Talk it over with a neighbor, then call out the bin together.', 'sort', 'Two rounds: what kind of bond, by the electronegativity difference, and whether a molecule follows the octet rule. Al–Cl is the trap in the first round; AlCl3 is the trap in the second.', 'data-deck="kinds6"');

live('showdown', 'Review', 'Chapter 6 showdown', 'Split the room into Team Blue and Team Gold. Everyone writes an answer before anyone speaks.', 'showdown', 'Twenty questions, four from each category. Scores survive a page refresh. Call on a random student for the team answer. If a team misses, the other team can steal.', 'data-set="ch6"');

slide('wrap', 'Review', 'What to take home', `
<div class="two l4060"><div class="stack">${box('The ideas', `${p('**Octets:** shared electrons count for both atoms.')}${p('**Polarity:** subtract electronegativities. 0.5 and 2.0 are the lines.')}${p('**Best structure:** octets first, then the smallest formal charges.')}${p('**Resonance:** only electrons move. The real molecule is in between.')}`)}
<div class="box blue">${p('**Exit question:** draw the Lewis structure of {COCl2}, phosgene, and show that every formal charge is zero.')}</div></div>
${table('Practice in Burdge and Overby, Chapter 6', ['Skill', 'Worked Example', 'Section Review'], [['Polarity, electronegativity', '6.1, page 217', '6.2, page 222'], ['Dipole moments, percent ionic', '6.2 and 6.3, pages 219 and 221', '6.2, page 222'], ['Drawing Lewis structures', '6.4, page 223', '6.3, page 224'], ['Formal charge', '6.5 and 6.6, pages 225 and 226', '6.4, page 228'], ['Resonance', '6.7, page 229', '6.5, page 230'], ['Exceptions to the octet rule', '6.8 and 6.9, pages 232 and 233', '6.6, page 235']])}</div>`,
  { notes: 'A good exit answer: carbon in the middle with a double bond to oxygen and single bonds to both chlorines; 24 electrons; oxygen has two lone pairs, each chlorine three; all formal charges zero. Phosgene is in the lab as well. These slides, with every lab, open in any browser in a reading view.' });

module.exports = {
  title: 'Chapter 6: Representing Molecules', S, POLLS, hand, bolt, scripts: ['math', 'qrcode', 'live', 'elements', 'lewis', 'labs', 'labs6', 'deck'],
  about: 'Interactive lecture slides for General Chemistry I, Chapter 6: the octet rule, electronegativity and polarity, dipole moments, Lewis structures, formal charge, resonance, and exceptions to the octet rule.'
};
