// Chapter 8 content. To rebuild the pages after an edit: node lectures/source/build.js
const { M, N, EQ, esc, C, t, wide, p, pts, steps, box, svg, tx, table, cut, cutInline, hand, bolt, S, POLLS, slide, live, vote } = require('./kit.js')('');
const mid = 'text-anchor="middle"', fat = 'font-weight="800"';
const tk = ([t, u, x]) => ({ t, u, x }), F = (n, d) => ({ n: n.map(tk), d: d.map(tk) });
const work = (id, parts, say, cls = '') => EQ(parts, { step: 1, id, cls: ('wait ' + cls).trim() }).replace('<span class="ans', cutInline(id, say) + '<span class="ans');
const big = (s, z = 4.4) => `<p style="font-size:${z}rem;font-weight:700;color:${C.blue}">${N(s)}</p>`;
const arrow = (x1, y, x2) => `<path d="M${x1} ${y}H${x2 - 18}" stroke="${C.ink}" stroke-width="6"/><path d="M${x2} ${y}l-24 -15v30z" fill="${C.ink}"/>`;

/* ---------------------------------------------------------------- opening */
S.push({ id: 'cover', kind: 'cover', title: 'Chemical Reactions', notes: 'Two hydrogen molecules and one oxygen molecule trade partners and become two water molecules. Count the atoms before and after: four H and two O both times. That count is the whole of balancing, and the rest of the chapter is arithmetic built on it.',
  body: `<div class="art" data-lab="cover8"><canvas role="img" aria-label="Two hydrogen molecules and one oxygen molecule break apart and recombine into two water molecules. The label changes from 2 H 2 plus O 2 to 2 H 2 O." style="width:100%;height:100%;object-fit:cover"></canvas></div><button type="button" class="motion">Play motion</button><div class="ttl"><h1 id="h-cover" tabindex="-1">Chemical <br>Reactions</h1><p>Chapter 8 of Burdge and Overby, <br><i>Chemistry: Atoms First</i></p><p><b>General Chemistry I, Prof. John Picione</b><br>Seminole State College of Florida</p><p class="fine">Instructor’s own course material, not an official college publication.</p></div>` });

slide('how', 'Welcome', 'Counting atoms through a reaction', `
${p('Atoms are not created or destroyed in a reaction, only rearranged. Everything in this chapter follows from that.', 'lead')}
<div class="two">${box('Writing reactions', `${p('**8.1** Chemical equations and balancing')}${p('**8.2** Combustion analysis')}${p('**8.5** Trends in reactivity')}`)}${box('Reaction arithmetic', `${p('**8.3** How much reacts, how much forms')}${p('**8.4** Limiting reactants, yield and atom economy')}`)}</div>
<div class="three">${box('White: take notes', '', '')}${box('Gold: vote on your phone', '', 'gold')}${box('Blue: live lab', '', 'blue')}</div>
${p('**Tools you already have:** formulas (Chapter 5) and molar mass (Chapters 2 and 5).')}`,
  { notes: 'Two lectures. Sections 8.3 and 8.4 are the core of the course from here on: every later chapter uses mole ratios. The chapter opener, page 308, is about tetrodotoxin from fugu fish: one synthesis takes 32 steps with an overall yield of 0.52 percent. Come back to it on the yield slide.' });

vote('ash', 'Warm-up', 'A 1 kg log burns down to a few grams of ash. Where did the rest of the mass go?', { c: ['Fire destroyed it', 'Into gases: CO2 and water vapor', 'It turned into heat and light', 'Ash is denser, so it weighs less'], a: 2, why: 'The atoms are all still there. Most of them left as carbon dioxide and water vapor, which together weigh more than the log, because oxygen from the air joined them.', notes: 'Choice 3 is the popular wrong answer. The energy released corresponds to a mass far too small to weigh. The surprise is the explanation: the gases outweigh the log.' });

/* ---------------------------------------------------------------- 8.1 */
slide('equation', '8.1 Chemical equations', 'Reading a chemical equation', `
${big('2Ca(s) + O2(g) → 2CaO(s)', 5.2)}
${p('“Calcium and oxygen react to produce calcium oxide.” Reactants on the left, products on the right.')}
<div class="two">${table('Symbols in an equation', ['Symbol', 'Meaning'], [['+', 'and'], ['→', 'react to produce'], ['(s), (l), (g)', 'solid, liquid, gas'], ['(aq)', 'aqueous: dissolved in water'], ['Δ over the arrow', 'heat is added']])}
${box('How elements are written', `${p('**Metals and metalloids:** the symbol alone, as {Fe} or {Si}.')}${p('**Diatomic elements:** {H2}, {N2}, {O2}, {F2}, {Cl2}, {Br2}, {I2}.')}${p('Also {P4} and {S}; noble gases as single atoms, {He}.')}`, 'gold')}</div>`,
  { notes: 'Pages 309 and 310. The number in front of a formula is a coefficient; the small number inside is a subscript, which belongs to the formula. Read a couple of equations aloud as sentences; students who say them remember the states.' });

slide('balance', '8.1 Chemical equations', 'Balancing: one atom at a time', `
<div class="two l6040 mid">${table('Balancing the combustion of ethane, step by step', ['Step', 'Equation', 'C', 'H', 'O'], [['Start', 'C2H6 + O2 → CO2 + H2O', '2 : 1', '6 : 2', '2 : 3'], ['Carbon first', 'C2H6 + O2 → 2CO2 + H2O', '2 : 2', '6 : 2', '2 : 5'], ['Then hydrogen', 'C2H6 + O2 → 2CO2 + 3H2O', '2 : 2', '6 : 6', '2 : 7'], ['Oxygen last', 'C2H6 + 3½O2 → 2CO2 + 3H2O', '2 : 2', '6 : 6', '7 : 7'], { c: ['Clear the fraction', '2C2H6 + 7O2 → 4CO2 + 6H2O', '4 : 4', '12 : 12', '14 : 14'], hi: 1 }].map(r => (r.c ? { ...r, c: r.c.map((x, i) => i === 1 ? '{' + x + '}' : x) } : r.map((x, i) => i === 1 ? '{' + x + '}' : x))), { reveal: 1 })}
<div class="stack">${box('Rules', pts(['Change only **coefficients**, never subscripts.', 'Balance compounds before free elements.', 'Keep a polyatomic ion whole if it appears on both sides.', 'Finish with the smallest whole numbers.']))}${p('Counts read left : right.')}</div></div>`,
  { notes: 'Pages 311 and 312. The book balances butane the same way. Oxygen is last because it appears alone, as O2, so changing it disturbs nothing else. Doubling at the end clears the fraction; 3½ O2 is fine on the way there.' });

live('lab-balance', '8.1 Chemical equations', 'Balance it yourself', 'Raise and lower the coefficients until every bar matches.', 'balance', 'Nine equations, from Fe + O2 to two with polyatomic ions. The bars show each element’s count on both sides, with a check mark when they match, and the lab refuses answers that are balanced but not in lowest terms. Good order: Fe + O2, Al + HCl, then Ca(OH)2 + H3PO4.');

vote('subs', '8.1 Chemical equations', 'To balance H2 + O2 → H2O, a student changes the product to H2O2. What is wrong with that?', { c: ['Nothing: it balances', 'It makes a different substance', 'It still is not balanced', 'Only O2 may change'], a: 2, why: '{H2O2} is hydrogen peroxide, not water. Subscripts define the substance; only coefficients may change: {2H2 + O2 → 2H2O}.', notes: 'The equation does balance, so choice 1 tempts students who check only the atom count.' });

vote('fecl3', '8.1 Chemical equations', 'Balance Fe + Cl2 → FeCl3 with the smallest whole numbers. What is the coefficient of Cl2?', { c: ['1', '2', '3', '6'], a: 3, why: '{2Fe + 3Cl2 → 2FeCl3}: 6 chlorine atoms on each side.', notes: 'Choice 4 counts the chlorine atoms instead of the Cl2 molecules.' });

slide('types', '8.1 Chemical equations', 'Three patterns to recognize', `
<div class="three">${box('Combination', `${p('Two or more reactants make **one** product.')}${big('CaO(s) + CO2(g) → CaCO3(s)', 3)}`)}${box('Decomposition', `${p('**One** reactant makes two or more products.')}${big('2HgO(s) → 2Hg(l) + O2(g)', 3)}`)}${box('Combustion', `${p('A substance burns in {O2}. With C, H and O, the products are {CO2} and {H2O}.')}${big('C2H5OH(l) + 3O2(g) → 2CO2(g) + 3H2O(l)', 3)}`, 'gold')}</div>
${p('By convention, water from a combustion is written as a liquid. Oxygen is usually supplied in excess.')}`,
  { notes: 'Pages 314 to 316, and Worked Example 8.3. Heating mercury(II) oxide is how Priestley made oxygen in 1774. Ethanol burning is the fuel in E10 gasoline and in a spirit lamp. Chapter 9 adds precipitation, acid–base and redox reactions.' });

/* ---------------------------------------------------------------- 8.2 */
const rig = (u) => `<path d="M30 130H990" stroke="${C.line}" stroke-width="14" stroke-linecap="round"/>${tx(40, 100, 'O₂ in', 26, fat)}<rect x="140" y="70" width="280" height="120" rx="20" fill="#F7C873" stroke="${C.navy}" stroke-width="4"/>${tx(280, 225, 'Furnace and sample', 24, mid + ' ' + fat)}<rect x="500" y="60" width="180" height="140" rx="18" fill="#fff" stroke="${C.navy}" stroke-width="4"/><rect x="514" y="130" width="152" height="56" fill="#8FC0EA"/>${tx(590, 235, 'H₂O trap', 24, mid + ' ' + fat)}<rect x="760" y="60" width="180" height="140" rx="18" fill="#fff" stroke="${C.navy}" stroke-width="4"/><rect x="774" y="110" width="152" height="76" fill="#8FC0EA"/>${tx(850, 235, 'CO₂ trap', 24, mid + ' ' + fat)}`;
slide('combust', '8.2 Combustion analysis', 'Combustion analysis: burn it, weigh what comes out', `
<figure>${svg(1020, 260, 'A combustion analyzer. Oxygen flows through a furnace holding the sample, then through a trap that absorbs water, then through a trap that absorbs carbon dioxide. Each trap is weighed before and after.', rig())}</figure>
<div class="three">${box('All the carbon', p('ends up in {CO2}. Its mass gives the mass of C.'))}${box('All the hydrogen', p('ends up in {H2O}. Its mass gives the mass of H.'))}${box('Oxygen', p('comes partly from the {O2} gas, so find the sample’s O **by difference**.'), 'gold')}</div>`,
  { notes: 'Pages 317 and 318, and Figure 8.1. The traps are weighed before and after; the gain is the product. Combined, the products can weigh more than the sample, because oxygen from the gas joins them. The profile on page 319 is about Marie-Anne Paulze Lavoisier, who did much of the measuring behind conservation of mass.' });

slide('combwork', '8.2 Combustion analysis', 'Worked example: from trap masses to grams of each element', `
${p('Burning 1.500 g of diacetyl, the butter flavor in microwave popcorn, gives 3.067 g {CO2} and 0.9417 g {H2O}. Diacetyl contains C, H and O.', 'lead')}
${box('Mass of carbon', work('q-mc', [{ t: '3.067', u: 'g CO2', x: 1 }, '×', F([['1', 'mol CO2', 1]], [['44.01', 'g CO2', 1]]), '×', F([['1', 'mol C', 1]], [['1', 'mol CO2', 1]]), '×', F([['12.01', 'g C']], [['1', 'mol C', 1]]), { ans: '0.8370 g C' }], 'Grams of CO2, moles of CO2 and moles of C cancel.', 'sm'))}
${box('Mass of hydrogen: 2 H in each water', work('q-mh', [{ t: '0.9417', u: 'g H2O', x: 1 }, '×', F([['1', 'mol H2O', 1]], [['18.02', 'g H2O', 1]]), '×', F([['2', 'mol H', 1]], [['1', 'mol H2O', 1]]), '×', F([['1.008', 'g H']], [['1', 'mol H', 1]]), { ans: '0.1054 g H' }], 'Grams of water, moles of water and moles of H cancel.', 'sm'))}
<p class="step"><b>Mass of oxygen, by difference:</b> ${N('1.500 g − 0.8370 g − 0.1054 g = 0.5576 g O')}</p>`,
  { notes: 'Page 318, the same steps as the book’s glucose and benzene examples. Keep every digit until the end; the book warns that combustion problems are sensitive to rounding. Diacetyl is 2,3-butanedione.' });

slide('combwork2', '8.2 Combustion analysis', 'Worked example: from grams to formulas', `
<div class="two l6040 mid">${table('Diacetyl: moles of each element', ['Element', 'Mass', 'Moles', '÷ 0.03485 mol'], [['C', '0.8370 g', '0.06969 mol', '2.000'], ['H', '0.1054 g', '0.1046 mol', '3.001'], ['O', '0.5576 g', '0.03485 mol', '1.000']], { reveal: 2 })}
<div class="stack">${box('Empirical formula', big('C2H3O', 4))}<div class="box gold step"><h3>Molecular formula</h3>${p('Molar mass 86.09 g/mol, empirical formula mass 43.04 g/mol.')}${p('86.09 ÷ 43.04 = 2.000, so double every subscript:')}${big('C4H6O2', 4)}</div></div></div>`,
  { notes: 'Page 318 and Worked Example 8.4. This is the Chapter 5 method from Section 5.10 once the masses are known. When a ratio comes out near 1.5 or 1.33, multiply by 2 or 3 rather than rounding.' });

live('lab-combust', '8.2 Combustion analysis', 'Run the analyzer', 'Burn a sample, then work out its empirical and molecular formulas.', 'combust', 'Six samples. Ethanol and acetone are straightforward; hexane, naphthalene and octane need a multiplier because their ratios come out as 2.33 or 1.25 or 2.25; vanillin needs a multiplier of 3. After a guess, the table of masses, moles and ratios appears in the picture.');

vote('molform', '8.2 Combustion analysis', 'A compound has the empirical formula CH2O and a molar mass of about 90 g/mol. What is its molecular formula?', { c: ['CH2O', 'C2H4O2', 'C3H6O3', 'C6H12O6'], a: 3, why: '{CH2O} has a mass of 30.03 g/mol, and 90 ÷ 30 = 3, so triple every subscript: {C3H6O3}, lactic acid.', notes: 'Choice 4, glucose, is the familiar CH2O compound, but its molar mass is 180 g/mol.' });

/* ---------------------------------------------------------------- 8.3 */
slide('moles', '8.3 Calculations with balanced equations', 'Coefficients are mole ratios', `
${big('2C2H2(g) + 5O2(g) → 4CO2(g) + 2H2O(l)', 4.6)}
${p('Acetylene, the welding gas: 2 mol {C2H2} ≏ 5 mol {O2} ≏ 4 mol {CO2} ≏ 2 mol {H2O}. The symbol ≏ means “is equivalent to.”')}
<div class="two">${box('Oxygen needed for 0.800 mol acetylene', work('q-mo', [{ t: '0.800', u: 'mol C2H2', x: 1 }, '×', F([['5', 'mol O2']], [['2', 'mol C2H2', 1]]), { ans: '2.00 mol O2' }], 'Moles of acetylene cancel.', 'sm'))}${box('Carbon dioxide made', work('q-mc2', [{ t: '0.800', u: 'mol C2H2', x: 1 }, '×', F([['4', 'mol CO2']], [['2', 'mol C2H2', 1]]), { ans: '1.60 mol CO2' }], 'Moles of acetylene cancel.', 'sm'), 'gold')}</div>`,
  { notes: 'Pages 320 and 321, and Worked Example 8.5. Reactants combined in exactly this ratio are in stoichiometric amounts. The ratio works for molecules and for moles, never directly for grams.' });

slide('map', '8.3 Calculations with balanced equations', 'The road from grams to grams', `
<figure>${svg(1700, 300, 'A road map: grams of A, divide by the molar mass of A, to moles of A; multiply by the mole ratio of B to A from the balanced equation, to moles of B; multiply by the molar mass of B, to grams of B.', (() => { const B = [['grams of A', 110], ['moles of A', 560], ['moles of B', 1010], ['grams of B', 1460]]; let h = ''; B.forEach(([l, x], i) => { h += `<rect x="${x}" y="90" width="230" height="110" rx="20" fill="${i === 1 || i === 2 ? C.gold : C.mist}" stroke="${C.navy}" stroke-width="4"/>` + tx(x + 115, 158, l, 34, mid + ' ' + fat); if (i < 3) h += arrow(x + 240, 145, B[i + 1][1] - 10); }); return h + tx(450, 70, 'molar mass of A', 26, mid + ' ' + fat) + tx(900, 70, 'mole ratio from the equation', 26, mid + ' ' + fat) + tx(1350, 70, 'molar mass of B', 26, mid + ' ' + fat) + tx(900, 260, 'The only step that crosses from A to B is the mole ratio.', 28, mid); })())}</figure>
<div class="two">${box('Each arrow is a conversion factor', p('Write each one so the old unit cancels and the new one is left on top.'))}${box('Check', p('Grams in must equal grams out, counting every reactant and product.'), 'gold')}</div>`,
  { notes: 'Page 322, and Worked Example 8.6. Students who skip the middle box multiply grams of A by a mole ratio, which has no meaning. Have them say the units aloud at each arrow.' });

slide('gramwork', '8.3 Calculations with balanced equations', 'Worked example: grams to grams', `
${p('How many grams of oxygen does it take to burn 25.0 g of ethanol?', 'lead')}
${big('C2H5OH(l) + 3O2(g) → 2CO2(g) + 3H2O(l)', 4)}
${box('Three factors: molar mass, mole ratio, molar mass', work('q-gg', [{ t: '25.0', u: 'g C2H5OH', x: 1 }, '×', F([['1', 'mol C2H5OH', 1]], [['46.07', 'g C2H5OH', 1]]), '×', F([['3', 'mol O2', 1]], [['1', 'mol C2H5OH', 1]]), '×', F([['32.00', 'g O2']], [['1', 'mol O2', 1]]), { ans: '52.1 g O2' }], 'Grams of ethanol, moles of ethanol and moles of oxygen cancel.', 'sm'))}
${p('More oxygen than fuel by mass: each molecule of ethanol uses three of {O2}.')}`,
  { notes: 'Page 322. The answer has three significant figures, like 25.0 g; the coefficients and the 1 mol are exact. The live lab next finds the carbon dioxide from the same 25.0 g.' });

live('lab-stoich', '8.3 Calculations with balanced equations', 'Build the stoichiometry chain', 'Choose each factor and flip it so the units cancel. One factor in each problem is a decoy.', 'chain', 'Five problems: ethanol to CO2, an airbag’s sodium azide to N2, aluminum to chlorine, iron to rust, and iron(III) oxide to carbon. The decoy is a mole ratio to the wrong substance or the molar mass of the wrong one. Answers: 47.8 g, 42.0 g, 19.7 g, 14.3 g, 11.3 g.', 'data-set="ch8"');

vote('ratio', '8.3 Calculations with balanced equations', 'For 2C2H2 + 5O2 → 4CO2 + 2H2O, how many moles of CO2 form when 2.5 mol O2 react?', { c: ['1.0 mol', '2.0 mol', '2.5 mol', '3.1 mol'], a: 2, why: '2.5 mol {O2} × 4 mol {CO2} / 5 mol {O2} = 2.0 mol {CO2}.', notes: 'Choice 4 uses the ratio upside down: 2.5 × 5/4.' });

/* ---------------------------------------------------------------- 8.4 */
const frame = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0L40 -50H90L60 0Z" fill="none" stroke="${C.blue}" stroke-width="8" stroke-linejoin="round"/></g>`;
const wheel = (x, y, r = 30) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${C.ink}" stroke-width="7"/><circle cx="${x}" cy="${y}" r="5" fill="${C.ink}"/>`;
const bike = (x, y) => wheel(x, y) + wheel(x + 110, y) + `<path d="M${x} ${y}L${x + 40} ${y - 50}H${x + 90}L${x + 60} ${y}Z M${x + 90} ${y - 50}L${x + 110} ${y}" fill="none" stroke="${C.blue}" stroke-width="8" stroke-linejoin="round"/>`;
slide('limit', '8.4 Limiting reactants', 'The limiting reactant runs out first', `
<figure>${svg(1700, 330, 'Before: 5 bicycle frames and 8 wheels. Each bicycle needs 1 frame and 2 wheels. After: 4 bicycles built, with 1 frame left over and no wheels. The wheels ran out first.', (() => { let h = tx(380, 40, 'Before: 5 frames, 8 wheels', 30, mid + ' ' + fat); for (let i = 0; i < 5; i++) h += frame(60 + i * 130, 140); for (let i = 0; i < 8; i++) h += wheel(80 + (i % 4) * 150, 210 + Math.floor(i / 4) * 80); h += arrow(750, 190, 880); h += tx(1290, 40, 'After: 4 bicycles, 1 frame left', 30, mid + ' ' + fat); for (let i = 0; i < 4; i++) h += bike(930 + (i % 2) * 210, 150 + Math.floor(i / 2) * 120); h += frame(1420, 220); return h; })())}</figure>
<div class="three">${box('Limiting reactant', p('Used up first. It decides how much product forms: here, the wheels.'))}${box('Excess reactant', p('Some is left over: here, one frame.'))}${box('How to find it', p('Ask how much of B all of A would need, and compare with what you have.'), 'gold')}</div>`,
  { notes: 'Pages 323 and 324. The book uses kabobs; bicycles work the same way. One bicycle needs 1 frame and 2 wheels, like a balanced equation with coefficients 1 and 2. Having fewer frames than wheels does not make frames limiting: the ratio decides.' });

live('lab-limit', '8.4 Limiting reactants', 'Mix, predict, react', 'Set the amounts, predict which reactant runs out, then run the reaction.', 'limit', 'Three reactions drawn molecule by molecule. The sliders move in whole units of each coefficient, so the reaction always uses whole molecules. Try 6 H2 with 5 O2: O2 is the larger pile but H2 runs out. Equal amounts by the ratio leave nothing over.');

slide('limitwork', '8.4 Limiting reactants', 'Worked example: which one limits?', `
${p('10.0 g of aluminum and 35.0 g of chlorine react: {2Al(s) + 3Cl2(g) → 2AlCl3(s)}.', 'lead')}
<div class="two">${box('Moles of aluminum', work('q-al', [{ t: '10.0', u: 'g Al', x: 1 }, '×', F([['1', 'mol Al']], [['26.98', 'g Al', 1]]), { ans: '0.3706 mol Al' }], 'Grams of aluminum cancel.', 'sm'))}${box('Moles of chlorine', work('q-cl', [{ t: '35.0', u: 'g Cl2', x: 1 }, '×', F([['1', 'mol Cl2']], [['70.90', 'g Cl2', 1]]), { ans: '0.4937 mol Cl2' }], 'Grams of chlorine cancel.', 'sm'))}</div>
${box('Chlorine needed for all the aluminum', work('q-need', [{ t: '0.3706', u: 'mol Al', x: 1 }, '×', F([['3', 'mol Cl2']], [['2', 'mol Al', 1]]), { ans: '0.5559 mol Cl2' }], 'Moles of aluminum cancel.', 'sm'), 'gold')}
${p('**Only 0.4937 mol {Cl2} is there, less than 0.5559 mol: chlorine is the limiting reactant.** There is more chlorine by mass, but not enough by the mole ratio.', 'step')}`,
  { notes: 'Pages 324 to 326, and Worked Example 8.7. Figure 8.4 on pages 328 and 329 shows the other method: work out the product each reactant could make, and the smaller answer wins. Both give the same result.' });

slide('limitwork2', '8.4 Limiting reactants', 'Worked example: how much forms, and what is left', `
${box('Product, from the limiting reactant', work('q-pr', [{ t: '0.4937', u: 'mol Cl2', x: 1 }, '×', F([['2', 'mol AlCl3', 1]], [['3', 'mol Cl2', 1]]), '×', F([['133.33', 'g AlCl3']], [['1', 'mol AlCl3', 1]]), { ans: '43.9 g AlCl3' }], 'Moles of chlorine and moles of aluminum chloride cancel.', 'sm'))}
<div class="two">${box('Aluminum used', work('q-used', [{ t: '0.4937', u: 'mol Cl2', x: 1 }, '×', F([['2', 'mol Al', 1]], [['3', 'mol Cl2', 1]]), '×', F([['26.98', 'g Al']], [['1', 'mol Al', 1]]), { ans: '8.88 g Al' }], 'Moles of chlorine and moles of aluminum cancel.', 'sm'))}<div class="box gold step"><h3>Left over, and a check</h3>${p('10.0 g − 8.88 g = 1.1 g Al left over.')}${p('In: 10.0 g + 35.0 g = 45.0 g. Out: 43.9 g + 1.1 g = 45.0 g.')}</div></div>`,
  { notes: 'Page 326. Always start the product calculation from the limiting reactant. The mass check is the book’s “Think About It” habit, and it catches most setup errors.' });

vote('lim', '8.4 Limiting reactants', 'In 2H2 + O2 → 2H2O, you mix 4.0 mol H2 with 3.0 mol O2. Which is the limiting reactant?', { c: ['H2', 'O2', 'Neither', 'Both'], a: 1, why: '4.0 mol {H2} needs only 2.0 mol {O2}, and there are 3.0 mol. Hydrogen runs out first; 1.0 mol {O2} is left.', notes: 'Choice 2 picks the smaller number, the most common mistake. Compare by the ratio, not by the raw amounts.' });

slide('yield', '8.4 Limiting reactants', 'Theoretical, actual and percent yield', `
<div class="two l4060 mid"><div class="stack">${box('Theoretical yield', p('The most product the limiting reactant can make, by calculation.'))}${box('Actual yield', p('What you really collect. Almost always less: side reactions, unreacted material, product lost in transfers.'))}</div>
<div class="stack">${box('Percent yield, Equation 8.1', `${big('% yield = actual yield ÷ theoretical yield × 100%', 3.4)}`)}${box('Our aluminum chloride', work('q-yld', [F([['38.6', 'g AlCl3', 1]], [['43.9', 'g AlCl3', 1]]), '× 100%', { ans: '87.9%' }], 'Grams of aluminum chloride cancel.', 'sm'), 'gold')}${p('A percent yield can never be above 100%.')}</div></div>`,
  { notes: 'Page 326, and Worked Example 8.8 on aspirin. Yields multiply over many steps: the chapter opener’s 32-step synthesis of tetrodotoxin ends at 0.52 percent, even though each step does reasonably well.' });

vote('pct', '8.4 Limiting reactants', 'The theoretical yield is 20.0 g, and you collect 16.5 g. What is the percent yield?', { c: ['16.5%', '82.5%', '121%', '3.5%'], a: 2, why: '16.5 g ÷ 20.0 g × 100% = 82.5%.', notes: 'Choice 3 divides the wrong way round; a yield above 100 percent is the sign.' });

vote('over', '8.4 Limiting reactants', 'A student reports a percent yield of 108%. What is the most likely reason?', { c: ['The reaction made extra atoms', 'The product was still wet or impure', 'The theoretical yield was too large', 'Some product spilled'], a: 2, why: 'Water or leftover reactant in the product adds mass that is not product. Atoms cannot appear from nowhere.', notes: 'Choice 4 lowers the yield; choice 3 would also lower it. Only extra weight in the product pushes it above 100 percent.' });

slide('atomecon', '8.4 Limiting reactants', 'Atom economy: how much ends up where you want it', `
<div class="two l4060 mid"><div class="stack">${box('Atom economy, Equation 8.2', `${p('Mass of the desired product as a share of the mass of all the reactants, each times its coefficient.')}`)}${box('Why it matters', p('A reaction can have a high percent yield and still make mostly waste. Green chemistry tries to raise both.'), 'gold')}</div>
<div class="stack">${box('Making iron: {Fe2O3 + 3CO → 2Fe + 3CO2}', work('q-ae', [F([['2(55.85 g/mol)']], [['159.70 g/mol + 3(28.01 g/mol)']]), '× 100%', { ans: '45.83%' }], 'More than half of the reactant mass leaves as carbon dioxide.', 'sm'))}${p('A combination reaction with a single product has an atom economy of 100%.')}${p('Ibuprofen: the 1960s process was just over 40%; the 1990s BHC process is over 77%.')}</div></div>`,
  { notes: 'Pages 330 to 332, and Worked Example 8.9. Barry Trost introduced atom economy in the 1990s; the green chemistry box on page 331 adds reaction mass efficiency and the E-factor. The ibuprofen numbers are the book’s.' });

vote('ae', '8.4 Limiting reactants', 'Which kind of reaction has an atom economy of 100%, if its product is the one you want?', { c: ['Combination', 'Decomposition', 'Combustion', 'All of them'], a: 1, why: 'A combination reaction has a single product, so every atom of the reactants ends up in it.', notes: 'Decomposition always has at least two products, so its atom economy is below 100 percent unless all of them are wanted.' });

/* ---------------------------------------------------------------- 8.5 */
const cell = (x, y, s, on, w = 140) => `<rect x="${x}" y="${y}" width="${w}" height="110" rx="12" fill="${on ? C.gold : C.mist}" stroke="${C.navy}" stroke-width="3"/>` + tx(x + w / 2, y + 72, s, 44, mid + ' ' + fat);
slide('trend', '8.5 Periodic trends in reactivity', 'Patterns, and the exceptions to them', `
<div class="two l4060 mid"><figure>${svg(700, 380, 'Part of the periodic table, groups 1, 2, 13 and 14, periods 2 and 3. Diagonal arrows join lithium to magnesium, beryllium to aluminum, and boron to silicon.', (() => { const T = [['Li', 'Be', 'B', 'C'], ['Na', 'Mg', 'Al', 'Si']]; let h = ['1', '2', '13', '14'].map((g, i) => tx(90 + i * 170, 40, 'Group ' + g, 24, mid + ' ' + fat)).join(''); T.forEach((r, j) => r.forEach((e, i) => h += cell(20 + i * 170, 60 + j * 180, e, (j === 0 && i < 3) || (j === 1 && i > 0 && i < 4)))); [0, 1, 2].forEach(i => h += `<path d="M${140 + i * 170} 170L${200 + i * 170} 232" stroke="${C.pen}" stroke-width="7"/><path d="M${212 + i * 170} 244l-8 -26l-18 18z" fill="${C.pen}"/>`); return h + tx(350, 370, 'Diagonal pairs behave alike', 26, mid + ' ' + fat); })())}</figure>
<div class="stack">${box('Same group, similar reactions', p('Members of a group share a valence configuration, so they react alike.'))}${box('First members are different', p('{Li}, {Be}, {B} … are unusually small. Only lithium in Group 1 reacts with {N2}, making {Li3N}.'))}${box('Diagonal relationships', p('{Li} behaves like {Mg}: magnesium also burns in nitrogen, making {Mg3N2}.'), 'gold')}</div></div>`,
  { notes: 'Pages 333 and 334, Figures 8.5 and 8.6. Hydrogen fits no group: like Group 1 it forms H⁺, and like Group 17 it forms the hydride ion H⁻ in compounds such as NaH. Ionic hydrides react with water to give hydrogen gas.' });

slide('active', '8.5 Periodic trends in reactivity', 'The active metals: Groups 1 and 2', `
<div class="two">${box('Group 1, ns¹', `${p('Low ionization energies; never found free in nature.')}${big('2M(s) + 2H2O(l) → 2MOH(aq) + H2(g)', 3)}${p('More violent down the group: sodium, then potassium, then cesium.')}${p('With oxygen: {Li2O}, the peroxide {Na2O2}, the superoxide {KO2}.')}`)}${box('Group 2, ns²', `${p('Somewhat less reactive; form {M^2+} ions.')}${table('Group 2 metals and water', ['Metal', 'With water'], [['{Be}', 'no reaction'], ['{Mg}', 'slowly, with steam'], ['{Ca}, {Sr}, {Ba}', 'vigorously, cold water']])}`, 'gold')}</div>`,
  { notes: 'Pages 334 and 335, Figures 8.7 and 8.8. M stands for any alkali metal. Reactivity tracks ionization energy, which falls down each group. Reactivity toward oxygen also rises from beryllium to barium.' });

live('lab-react', '8.5 Periodic trends in reactivity', 'Drop a metal into water', 'Predict first, then drop it in and compare the ionization energy.', 'react8', 'Fourteen metals from Groups 1, 2, 11 and 13. The water holds an indicator that turns pink when a hydroxide forms. Good sequence: sodium, potassium, magnesium, then copper. Aluminum surprises people: its oxide coat protects it. No flashing: the flame for the heavy alkali metals grows and holds.');

slide('others', '8.5 Periodic trends in reactivity', 'The rest of the main groups', `
<div class="three">${box('Groups 13 and 14', `${p('Aluminum’s oxide coat stops further reaction.')}${p('{Sn} and {Pb} react with acid, not water. Down Group 14, the +2 ion becomes the more stable one.')}`)}${box('Groups 15 and 16', `${p('Nonmetal oxides plus water make acids:')}${big('SO3(g) + H2O(l) → H2SO4(aq)', 2.8)}${p('the reaction behind acid rain.')}`)}${box('Groups 17 and 18', `${big('H2(g) + X_2(g) → 2HX(g)', 2.8)}${p('Explosive with fluorine, milder down the group. Noble gases do react with {F2}: {XeF4}, {KrF2}.')}`, 'gold')}</div>
${box('Group 1 against Group 11', p('Both have one s valence electron, but {Cu}, {Ag} and {Au} have high ionization energies, 745, 731 and 890 kJ/mol, because d electrons shield the nucleus poorly. These are the coinage metals.'))}`,
  { notes: 'Pages 335 to 339, Figures 8.9 to 8.13. The first noble gas compounds were made in the early 1960s; the argon compound HArF, reported in 2000, survives only below −256 °C. The same reasoning explains why Group 12 differs from Group 2.' });

vote('cs', '8.5 Periodic trends in reactivity', 'Which metal reacts most violently with cold water?', { c: ['Li', 'Na', 'K', 'Cs'], a: 4, why: 'Cesium has the lowest ionization energy of these, so it gives up its electron most easily.', notes: 'Choice 1, lithium, is the least reactive of Group 1: the first member of the group is the odd one out.' });

vote('grp11', '8.5 Periodic trends in reactivity', 'Copper, silver and gold have one s valence electron, like sodium. Why are they so much less reactive?', { c: ['They are heavier', 'Poor shielding by d electrons raises their ionization energy', 'Their valence shell is full', 'They are not metals'], a: 2, why: 'Filled d subshells shield the outer s electron less well than a noble gas core, so it is held more tightly.', notes: 'Choice 1 sounds reasonable, but mass has nothing to do with it; cesium is heavier than copper and far more reactive.' });

/* ---------------------------------------------------------------- close */
live('lab-kinds', 'Review', 'Sort reactions and metals', 'Talk it over with a neighbor, then call out the bin together.', 'sort', 'Two rounds: combination, decomposition or combustion; then how each metal behaves in cold water. In the first round, Li + O2 uses oxygen but is a combination, not a combustion, because no CO2 or water forms.', 'data-deck="kinds8"');

live('showdown', 'Review', 'Chapter 8 showdown', 'Split the room into Team Blue and Team Gold. Everyone writes an answer before anyone speaks.', 'showdown', 'Twenty questions, four from each category. Scores survive a page refresh. Call on a random student for the team answer. If a team misses, the other team can steal.', 'data-set="ch8"');

slide('wrap', 'Review', 'What to take home', `
<div class="two l4060"><div class="stack">${box('The ideas', `${p('**Balance** with coefficients only.')}${p('**Combustion analysis:** C from {CO2}, H from {H2O}, O by difference.')}${p('**Grams → moles → moles → grams;** the mole ratio is the bridge.')}${p('**Limiting reactant** decides the yield.')}`)}
<div class="box blue">${p('**Exit question:** 4.0 g {H2} and 16.0 g {O2} react to make water. Which is limiting, and how many grams of water form?')}</div></div>
<div class="stack">${table('Practice in Burdge and Overby, Chapter 8, with page numbers', ['Skill', 'Worked Examples', 'Section Review'], [['Writing and balancing', '8.1 (312), 8.2 (313)', '8.1 (316)'], ['Kinds of reaction', '8.3 (316)', '8.1 (316)'], ['Combustion analysis', '8.4 (318)', '8.2 (319)'], ['Moles and masses', '8.5 (321), 8.6 (322)', '8.3 (323)'], ['Limiting reactant, yield', '8.7 (325), 8.8 (327)', '8.4 (332)'], ['Atom economy', '8.9 (331)', '8.4 (332)']])}</div></div>`,
  { notes: 'Exit answer: 4.0 g H2 is 1.98 mol and 16.0 g O2 is 0.500 mol. The hydrogen would need 0.99 mol O2, so oxygen is limiting; it makes 1.00 mol of water, 18.0 g. Most students pick hydrogen because 4.0 g is the smaller mass.' });

module.exports = {
  title: 'Chapter 8: Chemical Reactions', S, POLLS, hand, bolt, scripts: ['math', 'qrcode', 'live', 'elements', 'labs', 'labs8', 'deck'],
  about: 'Interactive lecture slides for General Chemistry I, Chapter 8: chemical equations and balancing, combustion analysis, stoichiometry, limiting reactants, percent yield, atom economy, and periodic trends in reactivity.'
};
