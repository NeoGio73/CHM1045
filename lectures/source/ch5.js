// Chapter 5 content. To rebuild the pages after an edit: node lectures/source/build.js
const { M, N, EQ, esc, C, t, wide, p, pts, steps, box, svg, tx, table, cut, cutInline, hand, bolt, S, POLLS, slide, live, vote } = require('./kit.js')('compound ionname prefixes oxo acids molemap');
const mid = 'text-anchor="middle"', fat = 'font-weight="800"';
const tk = ([t, u, x]) => ({ t, u, x }), F = (n, d) => ({ n: n.map(tk), d: d.map(tk) });
const work = (id, parts, say, cls = '') => EQ(parts, { step: 1, id, cls: ('wait ' + cls).trim() }).replace('<span class="ans', cutInline(id, say) + '<span class="ans');
const big = (s, z = 4.4) => `<p style="font-size:${z}rem;font-weight:700;color:${C.blue}">${N(s)}</p>`;
/* a Lewis dot symbol: one dot per side (top, right, bottom, left), then pairs. ring: how many of the dots are gained electrons */
const SPOT = [[0, -1], [1, 0], [0, 1], [-1, 0]];
const lew = (X, Y, s, n, z = 64, ring = 0) => {
  const w = s.length > 1 ? z * .62 : z * .36, h = z * .52; let g = tx(X, Y + z * .34, s, z, mid + ' ' + fat), k = 0;
  for (let pass = 0; pass < 2; pass++) for (let q = 0; q < 4; q++) { if (k >= n) break; const [dx, dy] = SPOT[q], off = n > 4 || pass ? (pass ? 1 : -1) * z * .15 : 0, px = X + dx * (w + z * .24) + (dy ? off : 0), py = Y + dy * (h + z * .22) + (dx ? off : 0), r = k >= n - ring; g += `<circle cx="${px}" cy="${py}" r="${z * (r ? .085 : .1)}" fill="${r ? '#fff' : C.navy}" stroke="${C.navy}" stroke-width="${r ? z * .05 : 0}"/>`; k++; }
  return g;
};

/* ---------------------------------------------------------------- opening */
S.push({ id: 'cover', kind: 'cover', title: 'Ionic and Covalent Compounds', notes: 'The model is sodium chloride: small gold sodium ions and large blue chloride ions, alternating in every direction. It builds up in under five seconds. Ask: there is no NaCl molecule anywhere in this picture, so what does the formula NaCl actually tell us? By the end of Section 5.4, students can answer: the ratio of ions, one to one.',
  body: `<div class="art" data-lab="cover5"><canvas role="img" aria-label="A model of a sodium chloride crystal. Small gold sodium ions and large blue chloride ions alternate in every direction, stacked into a cube." style="width:100%;height:100%;object-fit:cover"></canvas></div><button type="button" class="motion">Play motion</button><div class="ttl" style="max-width:96rem"><h1 id="h-cover" tabindex="-1">Ionic and Covalent <br>Compounds</h1><p>Chapter 5 of Burdge and Overby, <br><i>Chemistry: Atoms First</i></p><p><b>General Chemistry I, Prof. John Picione</b><br>Seminole State College of Florida</p><p class="fine">Instructor’s own course material, not an official college publication.</p></div>` });

slide('how', 'Welcome', 'From atoms to compounds', `
${p('Chapter 4 explained why atoms gain or lose electrons. Now they do it to each other, or share instead.', 'lead')}
<div class="two">${box('Holding atoms together', `${p('**5.1, 5.2** Compounds and Lewis dot symbols')}${p('**5.3** Ionic bonds and lattice energy')}${p('**5.5** Covalent bonds and molecules')}`)}${box('Naming and counting', `${p('**5.4, 5.6, 5.7** Names and formulas')}${p('**5.8, 5.9** Formula mass and percent composition')}${p('**5.10** Molar mass and moles')}`)}</div>
<div class="three">${box('White: take notes', '', '')}${box('Gold: vote on your phone', '', 'gold')}${box('Blue: live lab', '', 'blue')}</div>
${p('**One idea to carry through:** a formula is a count, first of atoms or ions, and then of moles.')}`,
  { notes: 'This chapter is long: about three lectures. Sections 5.1 to 5.4 are ionic compounds, 5.5 to 5.7 are molecules and polyatomic ions, and 5.8 to 5.10 are the counting that Chapter 8 depends on. The chapter opener, page 162, is a good aside: real iron(II) oxide is closer to Fe0.95O, a nonstoichiometric compound, so even the fixed-ratio rule has exceptions.' });

vote('compound', '5.1 Compounds', 'Which one of these is a compound?', { c: ['O3, ozone', 'Ne, neon gas', 'H2O, water', 'Brass, copper mixed with zinc'], a: 3, why: 'A compound has two or more elements, chemically combined in a fixed ratio. Ozone and neon each have one element. Brass is a mixture, and its ratio can vary.', notes: 'Page 163. Choice 1 catches students who think “molecule” means compound: ozone is a molecule of one element. Choice 4 is a review of mixtures from Chapter 1, Section 1.5.' });

/* ---------------------------------------------------------------- 5.2 */
const ROWS = [['Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne'], ['Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar']], GR = [1, 2, 13, 14, 15, 16, 17, 18];
slide('lewis', '5.2 Lewis dot symbols', 'Lewis dot symbols show only the valence electrons', `
<div class="two l6040 mid"><figure>${svg(1100, 460, 'Lewis dot symbols for periods 2 and 3. Lithium and sodium: 1 dot. Beryllium and magnesium: 2. Boron and aluminum: 3. Carbon and silicon: 4. Nitrogen and phosphorus: 5. Oxygen and sulfur: 6. Fluorine and chlorine: 7. Neon and argon: 8.', GR.map((g, j) => tx(70 + j * 136, 50, 'Group ' + g, 22, mid + ' ' + fat)).join('') + ROWS.map((r, i) => r.map((s, j) => lew(70 + j * 136, 180 + i * 190, s, [1, 2, 3, 4, 5, 6, 7, 8][j], 60)).join('')).join(''))}</figure>
<div class="stack">${box('Count them', p('Groups 1 and 2: the group number. Groups 13 to 18: the group number minus 10.'))}${box('Draw them', p('One dot on each side first, then start pairing. Eight at most.'))}
${box('', p('Elements in a group have the same number of dots. That is why they react alike.'), 'gold')}</div></div>`,
  { notes: 'Pages 163 and 164. The book’s Figure 5.1 shows all the main group elements. Transition metals are left out, because their valence electrons are harder to define. Helium gets two dots, not eight. Gilbert N. Lewis introduced the symbols in 1916.' });

live('lab-dots', '5.2 Lewis dot symbols', 'Draw the dots, then make the ion', 'Say the answer to your neighbor before each click.', 'dots', 'Start with magnesium, then oxygen, then carbon, then neon. Ask after each one: which noble gas does the ion match? The open circles are the gained electrons, so the picture never depends on color. This is Worked Example 5.1, page 164, with other elements.');

vote('se', '5.2 Lewis dot symbols', 'How many dots are in the Lewis dot symbol of selenium, Se?', { c: ['2', '4', '6', '16'], a: 3, why: 'Selenium is in Group 16, so it has 16 − 10 = 6 valence electrons.', notes: 'Choice 4 is the group number itself; choice 2 is the number of electrons it needs to gain. Follow up: what ion does selenium form? Se²⁻, selenide.' });

/* ---------------------------------------------------------------- 5.3 */
slide('transfer', '5.3 Ionic compounds and bonding', 'Sodium gives an electron, chlorine takes it', `
<figure>${svg(1500, 230, 'A sodium atom with one dot plus a chlorine atom with seven dots gives a sodium ion with no dots and a chloride ion with eight dots inside brackets, charge minus 1. The arrow shows the electron moving from sodium to chlorine.', lew(150, 120, 'Na', 1, 80) + tx(320, 150, '+', 70, mid + ' ' + fat) + lew(500, 120, 'Cl', 7, 80) + `<path d="M162 46C250 -14 384 14 420 116" fill="none" stroke="${C.navy}" stroke-width="5" marker-end="url(#ar)"/><defs><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="${C.navy}"/></marker></defs>` + tx(720, 150, '→', 80, mid + ' ' + fat) + tx(920, 150, 'Na^+', 80, mid + ' ' + fat) + lew(1230, 120, 'Cl', 8, 80, 1) + `<path d="M1112 20h-20v200h20M1348 20h20v200h-20" fill="none" stroke="${C.navy}" stroke-width="6"/>` + tx(1408, 60, '−', 64, mid + ' ' + fat))}</figure>
${table('Energy for each step, per mole', ['Step', 'Energy'], [['Take an electron from sodium: {Na(g) → Na^+(g) + e^−}', '+496 kJ/mol, costs energy'], ['Give it to chlorine: {Cl(g) + e^− → Cl^−(g)}', '−349 kJ/mol, releases energy'], { c: ['The ions pull together into a solid: {Na^+(g) + Cl^−(g) → NaCl(s)}', '−788 kJ/mol, releases energy'], hi: 1 }], { reveal: 1 })}
<div class="box gold step">${p('**Ionic bond:** the attraction between the oppositely charged ions. The ions pay for the transfer: in all, −641 kJ/mol.')}</div>`,
  { notes: 'Pages 165 and 166. The open circle marks the electron that came from sodium. Transferring the electron alone costs 496 − 349 = +147 kJ/mol; it is the attraction of the ions in the solid, the lattice energy, that makes the whole process favorable. This starts from gaseous atoms. Starting from solid sodium and chlorine gas adds two more steps, which return in Chapter 10.' });

slide('lattice', '5.3 Ionic compounds and bonding', 'Lattice energy: how hard it is to pull a crystal apart', `
<div class="two l4060 mid"><div class="stack">${box('Lattice energy', p('The energy needed to separate 1 mol of an ionic solid into its ions in the gas phase. The larger it is, the more stable the compound.'))}
${box('Coulomb’s law decides it', `${p('{E = k × Q_1 × Q_2 ÷ d}')}${p('**Larger charges** and **closer ions** mean a stronger pull. Charge matters most.')}`, 'gold')}</div>
${table('Lattice energies from Table 5.1, in kJ/mol', ['Compound', 'Ion charges', 'Lattice energy'], [['{LiF}', '+1, −1', '1017'], ['{LiI}', '+1, −1', '732'], ['{NaCl}', '+1, −1', '788'], ['{KCl}', '+1, −1', '699'], { c: ['{MgCl2}', '+2, −1', '2527'], hi: 1 }, { c: ['{MgO}', '+2, −2', '3890'], hi: 1 }], { reveal: 2 })}</div>`,
  { notes: 'Pages 166 and 167, Table 5.1 and Figure 5.3. The book compares LiI, NaI and KI: the same charges, so distance decides. Here, read the first four rows as a distance story and the last two as a charge story. ScN, at the bottom of Table 5.1, has charges +3 and −3 and a lattice energy of 7547 kJ/mol.' });

live('lab-lattice', '5.3 Ionic compounds and bonding', 'Which crystal is harder to pull apart?', 'Everyone picks, then I tap the class choice.', 'lattice', 'Six pairs from Table 5.1, in random order. The ions are drawn to scale, using radii for six neighbors. Insist on the order of reasoning: charges first, and only if they match, the distance. The NaCl and Na2O pair surprises students who look only at size.');

vote('ltr', '5.3 Ionic compounds and bonding', 'Which compound should have the largest lattice energy?', { c: ['NaF', 'KF', 'CaO', 'KCl'], a: 3, why: '{CaO} has charges of +2 and −2, so its charge product is 4. The others are all +1 and −1.', notes: 'Choice 1 is the best of the +1, −1 compounds: smallest ions. CaO’s lattice energy is about 3400 kJ/mol. Worked Example 5.2, page 167, puts MgO, CaO and SrO in order.' });

/* ---------------------------------------------------------------- 5.4 */
slide('ionname', '5.4 Naming ions and ionic compounds', 'Naming ions', `
<div class="three">${box('Metal cations', `${p('Name of the element, plus **ion**.')}${big('Na^+ sodium ion', 3.6)}${big('Ca^2+ calcium ion', 3.6)}`)}
${box('More than one charge?', `${p('Put the charge in Roman numerals.')}${big('Fe^2+ iron(II)', 3.6)}${big('Fe^3+ iron(III)', 3.6)}`, 'gold')}
${box('Nonmetal anions', `${p('Change the ending to **-ide**.')}${big('Cl^− chloride', 3.6)}${big('O^2− oxide', 3.6)}`)}</div>
${p('**One charge only:** Groups 1 and 2, aluminum, zinc and silver. **More than one:** most transition metals, plus tin and lead.')}`,
  { notes: 'Pages 169 and 170, Table 5.2. The book uses the Stock system with Roman numerals throughout; ferrous and ferric are the old names for iron(II) and iron(III). Say it out loud: “iron-two chloride.” Nonmetal anions have only one common charge, so their names never need a numeral.' });

slide('formulas', '5.4 Naming ions and ionic compounds', 'The charges have to add up to zero', `
<div class="two l6040 mid">${table('Formulas from charges', ['Ions', 'Charge sum', 'Formula'], [['{Li^+} and {Br^−}', '+1 − 1 = 0', '**{LiBr}**'], ['{Ba^2+} and {Cl^−}', '+2 − 2(1) = 0', '**{BaCl2}**'], ['{Al^3+} and {S^2−}', '2(+3) − 3(2) = 0', '**{Al2S3}**'], ['{Mg^2+} and {O^2−}', '+2 − 2 = 0', '**{MgO}**, not {Mg2O2}']], { reveal: 1 })}
<div class="stack">${box('Shortcut', p('The number of each charge becomes the other ion’s subscript. Then reduce to the smallest whole numbers.'))}
${box('', p('A formula like {Al2S3} means 2 aluminum ions for every 3 sulfide ions. The name never says how many.'), 'gold')}</div></div>`,
  { notes: 'Pages 170 and 171. The book shows the crossing shortcut with potassium bromide, zinc iodide and aluminum oxide; these are other examples. The last row is the trap: crossing gives Mg2O2, which has to be reduced. Ionic formulas are always the smallest whole-number ratio.' });

live('lab-formula', '5.4 Naming ions and ionic compounds', 'Build it until the charges cancel', 'Predict the formula before you add the last ion.', 'formula', 'A good order: sodium and chloride, then aluminum and oxide, then calcium and phosphate. The menus include polyatomic ions from Section 5.7, so come back to this lab there. Two of the same ion with too many of the other is a useful mistake to make on purpose: the bars stay unequal.');

vote('alo', '5.4 Naming ions and ionic compounds', 'What is the formula of aluminum oxide?', { c: ['AlO', 'Al2O3', 'Al3O2', 'AlO3'], a: 2, why: 'Two {Al^3+} give +6, and three {O^2−} give −6.', notes: 'Choice 3 crosses the charges the wrong way. Choice 1 forgets that the charges differ. Aluminum oxide is corundum; with traces of chromium it is ruby.' });

slide('nameit', '5.4 Naming ions and ionic compounds', 'Naming an ionic compound', `
<div class="two mid">${box('Steps', steps(['Name the cation, then the anion.', 'Is the metal one that has more than one charge? Find its charge from the anions.', 'Write that charge in Roman numerals, right after the metal’s name.']))}
<div class="stack">${table('Ionic examples', ['Formula', 'Charge check', 'Name'], [['{SrBr2}', 'Sr is always +2', 'strontium bromide'], ['{MnCl2}', '2 {Cl^−} make −2, so {Mn^2+}', 'manganese(II) chloride'], ['{MnO2}', '2 {O^2−} make −4, so {Mn^4+}', 'manganese(IV) oxide']], { reveal: 2 })}
${box('', p('**No prefixes** in ionic names: {CaCl2} is calcium chloride, not calcium dichloride.'), 'gold')}</div></div>`,
  { notes: 'Page 171, Figure 5.4 and Worked Examples 5.3 and 5.4. Manganese is a good example because it has several common charges: manganese(IV) oxide is the black powder inside alkaline batteries. Students who use prefixes in ionic names are mixing up this section with Section 5.6.' });

vote('roman', '5.4 Naming ions and ionic compounds', 'What is the name of FeO?', { c: ['Iron oxide', 'Iron(I) oxide', 'Iron(II) oxide', 'Iron monoxide'], a: 3, why: 'One {O^2−} is −2, so the iron ion is {Fe^2+}: iron(II).', notes: 'Choice 1 leaves out the charge, which iron needs. Choice 4 uses a prefix, which ionic names never do. Choice 2 counts the iron atoms instead of finding the charge.' });

/* ---------------------------------------------------------------- 5.5 */
slide('covalent', '5.5 Covalent bonding and molecules', 'Nonmetals share instead', `
<div class="two l4060 mid"><figure>${svg(640, 420, 'Two hydrogen atoms, each with one dot, combine into a hydrogen molecule in which the two dots sit between the atoms as a shared pair.', tx(110, 150, 'H', 90, mid + ' ' + fat) + `<circle cx="170" cy="118" r="10" fill="${C.navy}"/>` + tx(260, 150, '+', 70, mid + ' ' + fat) + `<circle cx="350" cy="118" r="10" fill="${C.navy}"/>` + tx(410, 150, 'H', 90, mid + ' ' + fat) + `<path d="M260 190v50" stroke="${C.navy}" stroke-width="6" marker-end="url(#ar2)"/><defs><marker id="ar2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="${C.navy}"/></marker></defs>` + tx(180, 340, 'H', 90, mid + ' ' + fat) + `<circle cx="246" cy="308" r="10" fill="${C.navy}"/><circle cx="274" cy="308" r="10" fill="${C.navy}"/>` + tx(340, 340, 'H', 90, mid + ' ' + fat) + tx(260, 405, 'a shared pair: H–H', 30, mid + ' ' + fat))}</figure>
<div class="stack">${box('Covalent bond', p('Two atoms share a pair of electrons. Neither can pull it away from the other.'))}${box('Molecule', p('A group of atoms held together by covalent bonds. A molecular compound has two or more elements, like {H2O}.'))}
${box('Seven elements come as pairs', p('{H2}, {N2}, {O2}, {F2}, {Cl2}, {Br2}, {I2}. Oxygen also comes as ozone, {O3}: two **allotropes**.'), 'gold')}</div></div>`,
  { notes: 'Pages 172 to 175. A trick for the seven diatomic elements: start at element 7, nitrogen, and draw a 7 through N, O, F, Cl, Br and I; add hydrogen. Carbon’s allotropes, diamond and graphite, are on page 175. Lewis structures for whole molecules are the subject of Chapter 6.' });

slide('proportions', '5.5 Covalent bonding and molecules', 'Two laws that pointed to atoms', `
<div class="two mid">${box('Definite proportions, Proust', `${p('Every sample of a compound has the same elements in the same ratio by mass.')}${p('Pure water is always 11.19% hydrogen, from a glacier or from a lab.')}`)}
${box('Multiple proportions, Dalton', `${p('When two elements form more than one compound, the masses of one that combine with a fixed mass of the other are in small whole-number ratios.')}`)}</div>
${table('Oxygen per gram of carbon', ['Compound', 'Grams of O per gram of C', 'Ratio'], [['Carbon monoxide, {CO}', '1.33 g', '1'], ['Carbon dioxide, {CO2}', '2.66 g', '2']], { reveal: 2 })}`,
  { notes: 'Pages 173 and 174, and Figure 5.5. The book works this from three samples of each gas. The ratio is 2.66 ÷ 1.33 = 2, which is exactly what one oxygen atom against two predicts. Dalton saw this before anyone could count atoms, and it is part of the evidence he used for atomic theory.' });

vote('mult', '5.5 Covalent bonding and molecules', 'Per gram of sulfur, one oxide has 1.00 g of oxygen and another has 1.50 g. What is the ratio?', { c: ['1 to 1', '2 to 3', '3 to 2', '1 to 1.5, which is not allowed'], a: 2, why: '1.00 to 1.50 is 2 to 3. The compounds are {SO2} and {SO3}.', notes: 'Choice 4 is the useful wrong answer: a ratio of 1 to 1.5 is the same as 2 to 3, so it is allowed. Follow up: which oxide has more oxygen? SO3, sulfur trioxide.' });

slide('emp', '5.5 Covalent bonding and molecules', 'Molecular formula or empirical formula?', `
<div class="two l6040 mid">${table('The same ratio, written two ways', ['Compound', 'Molecular formula, the real count', 'Empirical formula, the simplest ratio'], [['Hydrazine', '{N2H4}', '{NH2}'], ['Ethylene', '{C2H4}', '{CH2}'], ['Ribose', '{C5H10O5}', '{CH2O}'], ['Octane', '{C8H18}', '{C4H9}'], ['Water', '{H2O}', '{H2O}']], { reveal: 2 })}
<div class="stack">${box('Molecular formula', p('Exactly how many atoms of each element are in one molecule.'))}${box('Empirical formula', p('Divide the subscripts by their largest common factor. Ionic formulas are always empirical.'))}
${box('', p('Experiments give the empirical formula first. Section 5.9 shows how.'), 'gold')}</div></div>`,
  { notes: 'Pages 175 to 177, Table 5.4 and Worked Examples 5.5 and 5.6. Octane is a good trap: its empirical formula still has a 9, because 8 and 18 share only the factor 2. Ask why chemists bother with a formula that hides the real count: because elemental analysis measures only ratios.' });

vote('oct', '5.5 Covalent bonding and molecules', 'What is the empirical formula of hexane, C6H14?', { c: ['CH2', 'CH3', 'C3H7', 'C6H14'], a: 3, why: '6 and 14 share a factor of 2, and no larger one: {C3H7}.', notes: 'Choices 1 and 2 round instead of dividing. Choice 4 forgets that the ratio can be reduced. Hexane is a solvent used to extract cooking oil from seeds.' });

/* ---------------------------------------------------------------- 5.6 */
slide('prefixes', '5.6 Naming molecular compounds', 'Molecular names count with prefixes', `
<div class="two l4060 mid">${table('Greek prefixes, Table 5.5', ['Number', 'Prefix', 'Number', 'Prefix'], [['1', 'mono-', '6', 'hexa-'], ['2', 'di-', '7', 'hepta-'], ['3', 'tri-', '8', 'octa-'], ['4', 'tetra-', '9', 'nona-'], ['5', 'penta-', '10', 'deca-']])}
<div class="stack">${box('Rules', steps(['Name the first element. Name the second with -ide.', 'Use a prefix for each number, except **mono-** on the first element.', 'Before **oxide**, drop the a or o at the end of a prefix.']))}
${table('Molecular examples', ['Formula', 'Name'], [['{NO2}', 'nitrogen dioxide'], ['{N2O3}', 'dinitrogen trioxide'], ['{CO}', 'carbon monoxide'], ['{P4S3}', 'tetraphosphorus trisulfide']], { reveal: 1 })}</div></div>`,
  { notes: 'Pages 179 and 180, Tables 5.5 and 5.6, and Worked Examples 5.7 and 5.8. P4S3 is the compound in strike-anywhere match tips. Nitrogen dioxide is the brown gas in smog. Watch for the dropped a in names like dinitrogen tetroxide, N2O4.' });

live('lab-namer', '5.6 Naming molecular compounds', 'Name it, one decision at a time', 'Ionic and molecular compounds, mixed together. Decide before each click.', 'namer', 'Fourteen compounds in random order, ionic and molecular together, so students must make the first decision every time. Have a student say each name out loud before showing it. Lead(IV) oxide is in car batteries.');

vote('p2o5', '5.6 Naming molecular compounds', 'What is the name of P2O5?', { c: ['Phosphorus oxide', 'Diphosphorus pentoxide', 'Phosphorus(V) oxide', 'Diphosphorus pentaoxide'], a: 2, why: 'Two nonmetals, so prefixes for both. Penta- drops its a before oxide.', notes: 'Choice 3 names it as if it were ionic. Choice 4 forgets to drop the a. The real molecule is P4O10, tetraphosphorus decoxide, but the empirical name is in wide use.' });

slide('hydrogen', '5.6 Naming molecular compounds', 'Compounds with hydrogen, and acids', `
<div class="two mid"><div class="stack">${box('Common names that stick', table('Hydrogen compounds', ['Formula', 'Name'], [['{H2O}', 'water'], ['{NH3}', 'ammonia'], ['{CH4}', 'methane'], ['{H2S}', 'hydrogen sulfide']], { hide: 1 }))}</div>
<div class="stack">${box('Acids', p('An acid gives off hydrogen ions, {H^+}, when it dissolves in water.'))}
${table('Binary acids', ['Pure', 'Dissolved in water'], [['{HCl}, hydrogen chloride', 'hydrochloric acid'], ['{HF}, hydrogen fluoride', 'hydrofluoric acid'], ['{HBr}, hydrogen bromide', 'hydrobromic acid']], { reveal: 1 })}
${box('', p('**hydro-** + root + **-ic acid**'), 'gold')}</div></div>`,
  { notes: 'Pages 181 and 182, and Table 5.7. The same formula gets two names: HCl is a gas called hydrogen chloride, and its solution in water is hydrochloric acid. An ionizable hydrogen is one that leaves as H⁺ in water. Methane has four hydrogens, but none of them ionizes, so it is not an acid.' });

slide('organic', '5.6 Naming molecular compounds', 'Organic compounds start with alkanes', `
<div class="two mid">${table('Alkanes, Table 5.8', ['Name', 'Formula', 'Where you meet it'], [['methane', '{CH4}', 'natural gas'], ['ethane', '{C2H6}', 'natural gas'], ['propane', '{C3H8}', 'grill tanks'], ['butane', '{C4H10}', 'lighters'], ['octane', '{C8H18}', 'gasoline']], { reveal: 2 })}
<div class="stack">${box('Alkanes', p('Only carbon and hydrogen, with single bonds. For n carbon atoms, 2n + 2 hydrogen atoms: {C3H8}.'))}
${box('Functional groups', p('Replace an H with a group, and the properties change. **–OH** makes an alcohol: methanol, {CH3OH}, and ethanol, {C2H5OH}.'))}
${box('', p('Organic names follow their own rules. Chapter 23 has them.'), 'gold')}</div></div>`,
  { notes: 'Pages 182 to 184, Tables 5.8 and 5.9. The prefixes meth-, eth-, prop- and but- are historical; from pentane on they follow the Greek numbers. Ask a student to check the general formula on octane: n = 8 gives 2(8) + 2 = 18. The box on naming chlorofluorocarbons, page 183, is a nice aside.' });

/* ---------------------------------------------------------------- 5.7 */
slide('poly', '5.7 Covalent bonding in ionic species', 'Polyatomic ions: covalent inside, ionic outside', `
<div class="two l4060 mid"><div class="stack">${box('Polyatomic ion', p('A group of atoms bonded covalently that carries a charge as a whole.'))}
${box('In a formula', p('It stays together. Use parentheses only if there is more than one: {Ca(OH)2}, but {NaOH}.'))}
${box('', p('Learn the names, formulas and charges in Table 5.10.'), 'gold')}</div>
${table('Polyatomic ions to know first', ['Name', 'Ion', 'Name', 'Ion'], [['ammonium', '{NH4^+}', 'nitrate', '{NO3^−}'], ['hydroxide', '{OH^−}', 'sulfate', '{SO4^2−}'], ['cyanide', '{CN^−}', 'carbonate', '{CO3^2−}'], ['acetate', '{C2H3O2^−}', 'phosphate', '{PO4^3−}'], ['permanganate', '{MnO4^−}', 'hydrogen carbonate', '{HCO3^−}']])}</div>`,
  { notes: 'Pages 184 to 186, Table 5.10. Ammonium, hydronium and mercury(I) are the cations in the table; everything else is an anion. Worked Example 5.9, page 186, writes formulas such as Fe2(SO4)3. Students often write CaOH2: ask what that would mean, and why the parentheses matter.' });

vote('cap', '5.7 Covalent bonding in ionic species', 'What is the formula of calcium phosphate?', { c: ['CaPO4', 'Ca2(PO4)3', 'Ca3(PO4)2', 'Ca3PO42'], a: 3, why: 'Three {Ca^2+} give +6, and two {PO4^3−} give −6.', notes: 'Choice 2 crosses the charges the wrong way. Choice 4 drops the parentheses and so means something else. Calcium phosphate is the mineral in bones and teeth.' });

slide('oxo', '5.7 Covalent bonding in ionic species', 'Oxoanions come in families', `
<div class="two mid">${table('The chlorine family', ['Ion', 'Name', 'Rule'], [['{ClO4^−}', 'perchlorate', 'one more O than -ate'], { c: ['{ClO3^−}', 'chlorate', 'the -ate ion'], hi: 1 }, ['{ClO2^−}', 'chlorite', 'one fewer O'], ['{ClO^−}', 'hypochlorite', 'two fewer O']], { reveal: 1 })}
<div class="stack">${box('Learn the -ate ions', p('Everything else follows from them: {NO3^−} nitrate, so {NO2^−} is nitrite.'))}
${box('Adding {H^+}', p('{HCO3^−} hydrogen carbonate. {H2PO4^−} dihydrogen phosphate.'))}
${box('', p('Taking away an O never changes the charge.'), 'gold')}</div></div>`,
  { notes: 'Pages 186 and 187, Worked Example 5.10. Bleach is a solution of sodium hypochlorite; perchlorates are in fireworks and solid rocket fuel. Hydrogen carbonate is also called bicarbonate, as in baking soda.' });

live('lab-oxo', '5.7 Covalent bonding in ionic species', 'Climb the oxoanion ladder', 'Before each click, predict the next name.', 'oxo', 'Do chlorine first, all four rungs. Then sulfur: take an O away to get sulfite, then add two hydrogen ions to reach sulfurous acid. Phosphorus shows the hydrogen and dihydrogen names. The dashed circles are empty places for hydrogen ions.');

slide('acids', '5.7 Covalent bonding in ionic species', 'Oxoacids: add H^+ until the charge is zero', `
<div class="two mid">${table('From the ion to the acid', ['Ion', 'Acid', 'Name'], [['{NO3^−}, nitrate', '{HNO3}', 'nitric acid'], ['{NO2^−}, nitrite', '{HNO2}', 'nitrous acid'], ['{SO4^2−}, sulfate', '{H2SO4}', 'sulfuric acid'], ['{ClO^−}, hypochlorite', '{HClO}', 'hypochlorous acid']], { reveal: 1 })}
<div class="stack">${box('Endings', `${big('-ate → -ic acid', 3.8)}${big('-ite → -ous acid', 3.8)}`)}
${box('', p('Prefixes stay: perchlorate gives perchloric acid. Sulfur and phosphorus get longer roots: sulfuric, phosphoric.'), 'gold')}</div></div>`,
  { notes: 'Pages 186 to 188, Worked Example 5.11. Two memory lines that students like: “I ate something icky,” for -ate to -ic, and “Sprite is delicious,” for -ite to -ous. Sulfuric and phosphoric acids have more than one ionizable hydrogen: they are polyprotic, a word that returns in Chapter 9.' });

vote('hno2', '5.7 Covalent bonding in ionic species', 'What is the name of HNO2, dissolved in water?', { c: ['Nitric acid', 'Nitrous acid', 'Hydronitric acid', 'Hydrogen nitrate'], a: 2, why: '{NO2^−} is nitrite. An -ite ion gives an -ous acid.', notes: 'Choice 1 is HNO3. Choice 3 uses the binary-acid rule, which is only for acids without oxygen. Choice 4 is the wrong ion and the wrong kind of name.' });

slide('hydrates', '5.7 Covalent bonding in ionic species', 'Hydrates, and names everyone already knows', `
<div class="two mid"><div class="stack">${box('Hydrate', p('An ionic compound with a fixed number of water molecules in its crystal. {CuSO4·5H2O} is copper(II) sulfate pentahydrate.'))}
${box('', p('Heat it, and the water leaves. Blue crystals become a white powder, anhydrous {CuSO4}.'), 'gold')}</div>
${table('Familiar compounds, Table 5.11', ['Formula', 'Common name', 'Systematic name'], [['{NaHCO3}', 'baking soda', 'sodium hydrogen carbonate'], ['{CaCO3}', 'chalk, limestone', 'calcium carbonate'], ['{MgSO4·7H2O}', 'Epsom salt', 'magnesium sulfate heptahydrate'], ['{Mg(OH)2}', 'milk of magnesia', 'magnesium hydroxide'], ['{N2O}', 'laughing gas', 'dinitrogen monoxide']], { reveal: 2 })}</div>`,
  { notes: 'Pages 188 and 189. The color change is a good demonstration if a hot plate is available: copper(II) sulfate pentahydrate is blue, and the anhydrous salt is white. Adding a drop of water turns it blue again. Use goggles: copper sulfate irritates eyes and skin.' });

/* ---------------------------------------------------------------- 5.8 */
slide('fmass', '5.8 Molecular and formula masses', 'Add up the atomic masses', `
<div class="two l6040 mid"><div class="stack">${box('Sucrose, table sugar, {C12H22O11}', work('q-suc', [{ t: '12(12.01 amu) + 22(1.008 amu) + 11(16.00 amu)' }, { ans: '342.3 amu' }], 'Add the three masses: 144.1 plus 22.18 plus 176.0.'))}
${box('Calcium hydroxide, {Ca(OH)2}', work('q-cah', [{ t: '40.08 amu + 2(16.00 amu) + 2(1.008 amu)' }, { ans: '74.10 amu' }], 'The 2 after the parentheses doubles both oxygen and hydrogen.'))}</div>
<div class="stack">${box('Molecular mass', p('The sum for a molecule, like sucrose.'))}${box('Formula mass', p('The sum for one formula unit of an ionic compound, like {Ca(OH)2}. There is no molecule to weigh.'))}
${box('', p('Round the sum to the fewest decimal places.'), 'gold')}</div></div>`,
  { notes: 'Pages 190 to 192, Worked Example 5.12. The answers appear one step at a time. Each product keeps four significant figures, because the counts are exact; the sum is rounded like any addition. Sucrose rounds to one decimal place because 144.1 and 176.0 have only one.' });

live('lab-mass', '5.8 Molecular and formula masses', 'Formula mass, then percent', 'Count the atoms out loud with your neighbor first.', 'mass', 'Start with calcium hydroxide for the parentheses, then ammonium sulfate. The pentahydrate shows that the water counts toward the mass. Percent composition is Section 5.9; the third step previews it.');

vote('cah', '5.8 Molecular and formula masses', 'What is the formula mass of magnesium hydroxide, Mg(OH)2?', { c: ['41.32 amu', '42.33 amu', '57.32 amu', '58.33 amu'], a: 4, why: '24.31 + 2(16.00) + 2(1.008) = 58.33 amu.', notes: 'Choice 1 is MgOH; choice 2 is MgOH2, missing the second oxygen; choice 3 doubles only the oxygen. Milk of magnesia is a suspension of this compound.' });

/* ---------------------------------------------------------------- 5.9 */
slide('percent', '5.9 Percent composition of compounds', 'What fraction of the mass is each element?', `
<div class="two l6040 mid"><div class="stack">${box('Equation 5.1', big('percent by mass = (n × atomic mass ÷ formula mass) × 100%', 3.2))}
${box('Ammonium phosphate, {(NH4)3PO4}, a fertilizer', work('q-pct', [F([['3(14.01 amu)']], [['149.10 amu']]), '× 100%', { ans: '28.19% N' }], 'Three nitrogen atoms in each formula unit, out of 149.10 amu.'))}</div>
<div class="stack">${box('Why farmers care', p('Fertilizers are compared by their percent nitrogen. Ammonia, {NH3}, is 82.27% N, but it is a gas that has to be stored under pressure.'))}${box('', p('The percents of all the elements add up to 100%.'), 'gold')}</div></div>`,
  { notes: 'Pages 192 and 193, Worked Example 5.13. The formula mass is 3(14.01) + 12(1.008) + 30.97 + 4(16.00) = 149.10 amu. For ammonia, 14.01 ÷ 17.03 = 82.27%. Ask which fertilizer delivers more nitrogen per kilogram, and what else ammonium phosphate gives a plant: phosphorus.' });

slide('backwards', '5.9 Percent composition of compounds', 'Running it backwards: percent to formula', `
<div class="two mid">${box('Steps', steps(['Assume 100 g. Each percent becomes grams.', 'Divide each mass by its atomic mass: moles.', 'Divide every mole value by the smallest.', 'Not whole? Multiply all by 2, 3 or 4.', 'Molecular? Divide the molar mass by the empirical formula mass.']))}
<div class="stack">${box('Aspirin: 60.00% C, 4.48% H, 35.52% O', work('q-asp', [{ t: '60.00', u: 'g C', x: 1 }, '×', F([['1', 'mol C']], [['12.01', 'g C', 1]]), { ans: '4.996 mol C' }], 'Grams of carbon cancel, and moles of carbon are left.'))}
${box('', p('Mole ratio C : H : O = 4.996 : 4.444 : 2.220 = 2.25 : 2 : 1. Times 4: {C9H8O4}, the empirical formula.'), 'gold')}</div></div>`,
  { notes: 'Pages 193 and 196, and Worked Example 5.16. Aspirin’s molar mass is 180.2 g/mol, the same as the empirical formula mass, so here the two formulas match. The ratio 2.25 is the one students most often round down to 2 by mistake.' });

live('lab-empir', '5.9 Percent composition of compounds', 'From percent to formula', 'Write each step on paper before you click it.', 'empir', 'Six problems. Three need a multiplier: rust needs 2, propane needs 3, and the orange solid, potassium dichromate, needs 2. The fourth step accepts any multiplier but explains why the smallest working one is right. The moles step shows the dimensional analysis with cancel lines.');

vote('x3', '5.9 Percent composition of compounds', 'A mole ratio comes out 1 : 1.67. What should you multiply by?', { c: ['1, and round 1.67 to 2', '2', '3', '4'], a: 3, why: '1.67 is 5/3, so multiplying by 3 gives 3 : 5.', notes: 'Choice 1 is the common mistake: rounding is only for values within a few hundredths of a whole number. Choice 2 gives 2 : 3.34, still not whole.' });

/* ---------------------------------------------------------------- 5.10 */
slide('molemap', '5.10 Molar mass', 'Molar mass links grams to moles', `
<div class="two l6040 mid"><figure>${svg(900, 420, 'A road map of conversions. Grams of a compound connect to moles by the molar mass. Moles connect to the number of molecules or formula units by Avogadro’s number. Molecules connect to atoms by the subscript in the formula.', [['Grams', 95], ['Moles', 330], ['Molecules', 565], ['Atoms', 800]].map(([n, x]) => `<rect x="${x - 90}" y="140" width="180" height="96" rx="18" fill="${n === 'Moles' ? C.gold : '#fff'}" stroke="${C.navy}" stroke-width="${n === 'Moles' ? 7 : 4}"/>` + tx(x, 200, n, 29, mid + ' ' + fat)).join('') + [[185, 240, 'molar mass', 'g/mol'], [420, 475, 'Avogadro’s', 'number'], [655, 710, 'subscript', 'in formula']].map(([a, b, l1, l2]) => `<path d="M${a} 188H${b}" stroke="${C.navy}" stroke-width="5" marker-end="url(#mm)" marker-start="url(#mm)"/>` + tx((a + b) / 2, 300, l1, 24, mid + ' ' + fat) + tx((a + b) / 2, 330, l2, 24, mid)).join('') + `<defs><marker id="mm" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${C.navy}"/></marker></defs>` + tx(330, 100, 'Every trip goes through moles', 30, mid + ' ' + fat))}</figure>
<div class="stack">${box('Molar mass', p('The mass of 1 mol, in g/mol. It has the same number as the formula mass: {CO2} is 44.01 amu, so 44.01 g/mol.'))}
${box('Avogadro’s number', p('{6.022 × 10^23} molecules, formula units or atoms in 1 mol.'), 'gold')}</div></div>`,
  { notes: 'Pages 193 and 194, and the flowchart in Figure 5.8. Moles sit in the middle because the balanced equations of Chapter 8 are written in moles. Grams and particles never convert into each other directly. The last arrow uses the formula itself: one CO2 molecule has two O atoms.' });

slide('convert', '5.10 Molar mass', 'Every conversion is a chain of factors', `
<div class="stack">${box('How many sodium ions are in 25.0 g of table salt, {NaCl}?', work('q-na', [{ t: '25.0', u: 'g NaCl', x: 1 }, '×', F([['1', 'mol NaCl', 1]], [['58.44', 'g NaCl', 1]]), '×', F([['6.022 × 10^23', 'formula units NaCl', 1]], [['1', 'mol NaCl', 1]]), '×', F([['1', 'Na^+ ion']], [['1', 'formula unit NaCl', 1]]), { ans: '2.58 × 10^23 Na^+ ions' }], 'Grams, moles and formula units of sodium chloride all cancel. Sodium ions are left.'))}
<div class="three">${box('Grams to moles', p('Divide by the molar mass.'))}${box('Moles to particles', p('Multiply by Avogadro’s number.'))}${box('Check', p('Only the unit you want is left.'), 'gold')}</div></div>`,
  { notes: 'Pages 194 and 195, Worked Examples 5.14 and 5.15. Read the cancel lines out loud. 25.0 ÷ 58.44 = 0.4278 mol, times 6.022 × 10²³ = 2.58 × 10²³. Three significant figures, from 25.0 g. The formula unit to sodium ion factor is exact.' });

live('lab-moles', '5.10 Molar mass', 'Build the chain, cancel the units', 'Choose each factor and flip it so the units cancel.', 'chain', 'Five problems, from grams to moles up to atoms of one element in a compound. Each has a decoy factor, such as the molar mass of carbon in a problem about CO2. Ask students to say which unit each factor cancels before they add it.', 'data-set="ch5"');

vote('o12', '5.10 Molar mass', 'How many moles of oxygen atoms are in 1 mol of aluminum sulfate, Al2(SO4)3?', { c: ['4 mol', '7 mol', '12 mol', '17 mol'], a: 3, why: 'Each formula unit has 3 × 4 = 12 oxygen atoms, so 1 mol has 12 mol of O.', notes: 'Choice 1 forgets the 3 after the parentheses. Choice 4 counts all the atoms. Follow up: how many grams of oxygen is that? 12 × 16.00 = 192.0 g.' });

/* ---------------------------------------------------------------- close */
live('lab-kinds', 'Review', 'Sort the compounds', 'Talk it over with a neighbor, then call out the bin together.', 'sort', 'Two rounds: ionic, molecular or acid, and then whether a formula is already empirical. The cards come in random order. NaHCO3 and H2O are the traps in the first round; C2H5OH in the second, because it must be counted before it can be judged.', 'data-deck="kinds5"');

live('showdown', 'Review', 'Chapter 5 showdown', 'Split the room into Team Blue and Team Gold. Everyone writes an answer before anyone speaks.', 'showdown', 'Twenty questions, four from each category. Scores survive a page refresh. Call on a random student for the team answer. If a team misses, the other team can steal.', 'data-set="ch5"');

slide('wrap', 'Review', 'What to take home', `
<div class="two l4060"><div class="stack">${box('The ideas', `${p('**Ionic:** ions held by charge. The formula is the smallest ratio.')}${p('**Covalent:** shared pairs. The formula is the real count.')}${p('**Names:** Roman numerals only for metals with more than one charge. Prefixes only for molecules.')}${p('**Moles:** grams ÷ molar mass.')}`)}
<div class="box blue">${p('**Exit question:** iron forms {FeCl2} and {FeCl3}. Name both. Why do their names need numbers when {CaCl2} does not?')}</div></div>
${table('Practice in Burdge and Overby, Chapter 5', ['Skill', 'Worked Example', 'Section Review'], [['Lewis symbols, lattice energy', '5.1 and 5.2, pages 164 and 167', '5.2 and 5.3, pages 165 and 168'], ['Names and formulas', '5.3, 5.4, 5.7 and 5.8, pages 171 and 180', '5.4 and 5.6, pages 172 and 184'], ['Empirical formulas', '5.5 and 5.6, pages 176 and 177', '5.5, page 179'], ['Polyatomic ions and acids', '5.9 to 5.11, pages 186 to 188', '5.7, page 189'], ['Formula mass, percent', '5.12 and 5.13, pages 190 and 192', '5.8 and 5.9, pages 191 and 193'], ['Moles and formulas', '5.14 to 5.16, pages 195 and 196', '5.10, page 197']])}</div>`,
  { notes: 'A good exit answer: iron(II) chloride and iron(III) chloride. Iron can form ions with different charges, so the name has to say which; calcium is always +2, so the formula already follows from the name. These slides, with every lab, open in any browser in a reading view, so students can go back through them at home.' });

module.exports = {
  title: 'Chapter 5: Ionic and Covalent Compounds', S, POLLS, hand, bolt, scripts: ['math', 'qrcode', 'live', 'elements', 'labs', 'labs5', 'deck'],
  about: 'Interactive lecture slides for General Chemistry I, Chapter 5: Lewis dot symbols, ionic bonding and lattice energy, covalent molecules, naming compounds, formula mass, percent composition, and molar mass.'
};
