// Chapter 10 content. To rebuild the pages after an edit: node lectures/source/build.js
const { M, N, EQ, esc, C, t, wide, p, pts, steps, box, svg, tx, table, cut, cutInline, hand, bolt, S, POLLS, slide, live, vote } = require('./kit.js')('');
const mid = 'text-anchor="middle"', fat = 'font-weight="800"';
const tk = ([t, u, x]) => ({ t, u, x }), F = (n, d) => ({ n: n.map(tk), d: d.map(tk) });
const work = (id, parts, say, cls = '') => EQ(parts, { step: 1, id, cls: ('wait ' + cls).trim() }).replace('<span class="ans', cutInline(id, say) + '<span class="ans');
const big = (s, z = 4.4) => `<p style="font-size:${z}rem;font-weight:700;color:${C.blue}">${N(s)}</p>`;
const line = (lab, s, z = 3.0, cls = '') => `<p class="${cls}" style="font-size:${z}rem"><b>${lab}</b> ${N(s)}</p>`;
const vArrow = (x, y1, y2, c = C.ink, w = 6) => { const hd = y2 > y1 ? -18 : 18; return `<path d="M${x} ${y1}V${y2 + hd}" stroke="${c}" stroke-width="${w}"/><path d="M${x} ${y2}l-15 ${hd}h30z" fill="${c}"/>`; };
const SEC = { a: '10.1 Energy and energy changes', b: '10.2 Introduction to thermodynamics', c: '10.3 Enthalpy', d: '10.4 Calorimetry', e: '10.5 Hess’s law', f: '10.6 Standard enthalpies of formation', g: '10.7 Bond enthalpy and the stability of covalent molecules', h: '10.8 Lattice energy and the stability of ionic solids' };

/* ---------------------------------------------------------------- opening */
S.push({ id: 'cover', kind: 'cover', title: 'Energy Changes in Chemical Reactions', notes: 'A burning gas warms a beaker of water: heat leaves the system and the surroundings warm up. This chapter is about measuring and predicting that heat. The chapter opener, page 416, is about biofuels such as biodiesel, made from vegetable oils like sunflower oil.',
  body: `<div class="art" data-lab="cover10"><canvas role="img" aria-label="A gas flame heats a beaker of water. A thermometer in the water rises from 22 to 80 degrees Celsius. The caption changes from heat leaves the burning gas to the surroundings warm up." style="width:100%;height:100%;object-fit:cover"></canvas></div><button type="button" class="motion">Play motion</button><div class="ttl" style="max-width:96rem"><h1 id="h-cover" tabindex="-1" style="font-size:8.4rem">Energy Changes <br>in Chemical <br>Reactions</h1><p>Chapter 10 of Burdge and Overby, <br><i>Chemistry: Atoms First</i></p><p><b>General Chemistry I, Prof. John Picione</b><br>Seminole State College of Florida</p><p class="fine">Instructor’s own course material, not an official college publication.</p></div>` });

slide('how', 'Welcome', 'Energy in every change', `
${p('Every physical and chemical change absorbs or releases energy. This chapter measures that energy, then predicts it without a measurement.', 'lead')}
<div class="two">${box('Measuring heat', `${p('**10.1** Energy and energy changes')}${p('**10.2** The first law of thermodynamics')}${p('**10.3** Enthalpy')}${p('**10.4** Calorimetry')}`)}${box('Predicting heat', `${p('**10.5** Hess’s law')}${p('**10.6** Standard enthalpies of formation')}${p('**10.7** Bond enthalpies')}${p('**10.8** Lattice energy')}`)}</div>
<div class="three">${box('White: take notes', '', '')}${box('Gold: vote on your phone', '', 'gold')}${box('Blue: live lab', '', 'blue')}</div>
${p('**You will need:** balanced equations and moles (Chapter 8), Lewis structures (Chapter 6), and ionization energy and electron affinity (Chapter 4).')}`,
  { notes: 'About three lectures. Sign conventions cause most of the trouble in this chapter: every sign is from the point of view of the system. Say it early and often.' });

vote('heatpack', 'Warm-up', 'A hand warmer gets hot when iron inside it starts to rust. For the rusting iron, the system, the process is:', { c: ['Exothermic', 'Endothermic', 'Neither: no heat flows', 'It depends on the point of view'], a: 1, why: 'Heat leaves the reacting iron and warms your hands, which are part of the surroundings. Heat out of the system is exothermic.', notes: 'Choice 4 mixes points of view: the warmer feels endothermic to your hand. Exothermic and endothermic always describe the system.' });

/* ---------------------------------------------------------------- 10.1 */
slide('energy', SEC.a, 'System, surroundings and the direction of heat', `
<div class="two l6040 mid"><figure>${svg(940, 420, 'Two energy diagrams. Left, exothermic: methane and oxygen sit high; carbon dioxide and water sit lower; the drop is heat given off by the system. Right, endothermic: calcium carbonate sits low; calcium oxide and carbon dioxide sit higher; the rise is heat absorbed by the system.', (() => {
  let h = '';
  [[0, 'Exothermic', 110, 'CH4(g) + 2O2(g)', 330, 'CO2(g) + 2H2O(l)', 'heat given off'], [480, 'Endothermic', 330, 'CaCO3(s)', 130, 'CaO(s) + CO2(g)', 'heat absorbed']].forEach(([x, ti, y1, l1, y2, l2, hl]) => {
    h += `<path d="M${x + 30} 390V40" stroke="${C.ink}" stroke-width="4"/><path d="M${x + 30} 26l-11 18h22z" fill="${C.ink}"/>` + tx(x + 20, 230, 'Energy', 22, `${mid} transform="rotate(-90 ${x + 20} 230)"`);
    h += tx(x + 230, 30, ti, 30, `${mid} ${fat}`) + `<path d="M${x + 60} ${y1}H${x + 260}M${x + 60} ${y2}H${x + 260}" stroke="${C.navy}" stroke-width="6"/>` + tx(x + 160, y1 - 14, l1, 24, `${mid} ${fat}`) + tx(x + 160, y2 - 14, l2, 24, `${mid} ${fat}`);
    h += vArrow(x + 300, y1, y2, ti === 'Exothermic' ? C.pen : C.blue) + hl.split(' ').concat(['by the', 'system']).map((w, j) => tx(x + 316, (y1 + y2) / 2 - 30 + j * 26, w, 21, fat)).join('');
  });
  return h; })())}</figure>
<div class="stack">${box('System and surroundings', `${p('The **system** is the part we study, here the reactants and products. The **surroundings** are everything else, in practice the nearby water, container and air.')}`)}${box('Heat', `${p('**Heat** is thermal energy moving between things at different temperatures.')}${p('**Exothermic:** heat flows out of the system. **Endothermic:** heat flows in.')}`, 'gold')}</div></div>`,
  { notes: 'Pages 417 and 418, and Figure 10.2. Energy cannot be created or destroyed, so whatever the system gives off, the surroundings gain. In an exothermic reaction the products sit lower in energy than the reactants.' });

slide('units', SEC.a, 'Joules and calories', `
<div class="two mid"><div class="stack">${box('Definitions', `${line('', '1 cal ≡ 4.184 J')}${line('', '1 Cal = 1000 cal = 4184 J')}${p('The calorie is defined in joules, so 4.184 is exact. A food **Calorie**, with a capital C, is a kilocalorie.')}`)}</div>
${box('A 180 Cal granola bar, in kilojoules', work('q-cal', [{ t: '180', u: 'Cal', x: 1 }, '×', F([['4184', 'J', 1]], [['1', 'Cal', 1]]), '×', F([['1', 'kJ']], [['1000', 'J', 1]]), { ans: '753 kJ' }], 'Food Calories and joules cancel.'), 'gold')}</div>`,
  { notes: 'Pages 418 and 419. The joule is the SI unit: the energy of a 2 kg object moving at 1 m/s. The section review on page 419 has three quick conversions to assign.' });

/* ---------------------------------------------------------------- 10.2 */
slide('systems', SEC.b, 'Kinds of systems, and state functions', `
<figure>${svg(1500, 300, 'Three containers. An open beaker lets both water vapor and heat cross: an open system. A stoppered flask lets heat cross but not matter: a closed system. An insulated flask lets neither cross: an isolated system.', (() => {
  let h = '';
  [['Open', 'matter and energy', 1, 1], ['Closed', 'energy only', 0, 1], ['Isolated', 'neither', 0, 0]].forEach(([n, s, mat, en], i) => {
    const x = 120 + i * 500;
    if (i === 2) h += `<path d="M${x - 16} 70V236Q${x - 16} 252 ${x} 252H${x + 200}Q${x + 216} 252 ${x + 216} 236V70" fill="none" stroke="${C.line}" stroke-width="10"/>`;
    h += `<path d="M${x} 70V230Q${x} 240 ${x + 10} 240H${x + 190}Q${x + 200} 240 ${x + 200} 230V70" fill="none" stroke="${C.navy}" stroke-width="6"/><rect x="${x + 6}" y="140" width="188" height="96" fill="#D9ECFA"/>`;
    if (!mat) h += `<rect x="${x - 8}" y="56" width="216" height="22" rx="6" fill="#C3CCD8" stroke="${C.navy}" stroke-width="4"/>`;
    if (mat) h += `<path d="M${x + 100} 120q14 -16 0 -32t0 -32" fill="none" stroke="${C.line}" stroke-width="5"/>` + tx(x + 150, 40, 'vapor', 22);
    if (en) h += vArrow(x - 60, 220, 140, C.pen, 5) + vArrow(x + 260, 140, 220, C.pen, 5) + tx(x + 230, 260, 'heat', 22, fat);
    h += tx(x + 100, 292, n + ': ' + s, 26, `${mid} ${fat}`);
  });
  return h; })())}</figure>
<div class="two">${box('State function', p('Its value depends only on the present state, not on how the system got there: **energy, pressure, volume, temperature**.'))}${box('A hiking picture', p('Your change in elevation climbing a mountain is the same by any trail. The distance you walk is not.'), 'gold')}</div>`,
  { notes: 'Pages 419 and 420, Figures 10.3 and 10.4. Heat and work are not state functions: they depend on the path. Their sum, the change in internal energy, is.' });

slide('firstlaw', SEC.b, 'The first law: ΔU = q + w', `
<div class="two l4060 mid"><div class="stack">${big('ΔU = q + w', 5.2)}${p('Energy cannot be created or destroyed. The system’s internal energy changes only by heat, {q}, and work, {w}, crossing its boundary.')}
${box('A system releases 125 J of heat while the surroundings do 315 J of work on it', work('q-du', [{ t: 'ΔU = (−125 J) + (+315 J)' }, { ans: '+190 J' }], 'Heat out is negative; work done on the system is positive.', 'sm'), 'gold')}</div>
${table('Sign conventions, Table 10.1', ['Process', 'Sign'], [['Heat absorbed by the system (endothermic)', '{q} positive'], ['Heat released by the system (exothermic)', '{q} negative'], ['Work done on the system, as in a compression', '{w} positive'], ['Work done by the system, as in an expansion', '{w} negative']])}</div>`,
  { notes: 'Pages 420 to 422, Equation 10.1, Table 10.1 and Worked Example 10.1. Every sign is from the system’s point of view: anything that adds energy to the system is positive.' });

vote('statefn', SEC.b, 'Which of these is NOT a state function?', { c: ['Internal energy, U', 'Volume', 'Work, w', 'Temperature'], a: 3, why: 'Work depends on the path, on how the change was carried out. Energy, volume and temperature depend only on the state.', notes: 'Heat is not a state function either, yet ΔU is: different splits between q and w can give the same ΔU.' });

vote('du', SEC.b, 'A gas absorbs 250 J of heat while 180 J of work is done on it. What is ΔU?', { c: ['+430 J', '+70 J', '−70 J', '−430 J'], a: 1, why: 'Both add energy to the gas: {ΔU = (+250 J) + (+180 J) = +430 J}.', notes: 'Choice 2 treats work done on the gas as negative. Work done on the system is positive.' });

/* ---------------------------------------------------------------- 10.3 */
slide('pvwork', SEC.c, 'Pressure–volume work: w = −PΔV', `
<div class="two l4060 mid"><div class="stack">${big('w = −PΔV', 5.2)}${box('Converting units', `${line('', '1 L·atm = 101.3 J')}${p('An expanding gas does work on the surroundings, so {w} is negative. Against a vacuum, {P = 0}, it does no work at all.')}`)}</div>
${box('A gas expands from 1.50 L to 3.75 L against a constant 0.850 atm', `${line('', 'w = −(0.850 atm)(3.75 L − 1.50 L) = −1.91 L·atm', 2.7)}${work('q-pv', [{ t: '−1.91', u: 'L·atm', x: 1 }, '×', F([['101.3', 'J']], [['1', 'L·atm', 1]]), { ans: '−194 J' }], 'Liter-atmospheres cancel.')}`, 'gold')}</div>`,
  { notes: 'Pages 423 to 426, Equation 10.2 and Worked Example 10.2. The exact product is −1.9125 L·atm; keep the extra digit until the end. A real-life example: the gases from burning fuel push the pistons in an engine.' });

live('lab-piston', SEC.c, 'Heat, work and a piston', 'Add or remove heat, let the gas expand or shrink, and watch its energy change.', 'piston', 'The gas starts at 2.00 liters. The bars show q, w and ΔU side by side. One way to get ΔU = 0 while expanding: 1.0 atm, a final volume of 4.00 L, and q = +200 J, since the gas then does 203 J of work. A vacuum makes the work zero whatever the volume does.');

vote('pvsign', SEC.c, 'A piston compresses a gas from 4.0 L to 2.5 L against a constant 2.0 atm. What is w?', { c: ['+304 J', '−304 J', '+3.0 J', '−3.0 J'], a: 1, why: '{ΔV = −1.5 L}, so {w = −PΔV = −(2.0 atm)(−1.5 L) = +3.0 L·atm = +304 J}. Work is done on the gas.', notes: 'Choices 3 and 4 skip the conversion to joules. Choice 2 drops the minus sign of ΔV.' });

slide('enthalpy', SEC.c, 'Enthalpy: the heat at constant pressure', `
<div class="two mid"><div class="stack">${line('Enthalpy:', 'H = U + PV', 3.4)}${line('At constant pressure:', 'ΔH = ΔU + PΔV', 3.4)}${line('So:', 'q_P = ΔH', 3.4)}${p('Most reactions in the lab run open to the air, at constant pressure, so the heat they exchange is {ΔH}.')}
${box('Signs', p('{ΔH < 0}: exothermic. {ΔH > 0}: endothermic.'), 'gold')}</div>
${table('Typical values at constant pressure, Table 10.3', ['Process', 'ΔH (kJ/mol)'], [['Neutralization: {HCl(aq) + NaOH(aq) → H2O(l) + NaCl(aq)}', '−58.8'], ['Melting ice: {H2O(s) → H2O(l)}', '+6.01'], ['Boiling water at 25 °C: {H2O(l) → H2O(g)}', '+44.0']])}</div>`,
  { notes: 'Pages 426 and 427, Equations 10.5 to 10.9, Table 10.3 and Figure 10.7. Enthalpy is a state function. For reactions of solids and liquids, ΔU and ΔH are almost equal; they differ noticeably only when the moles of gas change.' });

slide('thermoeq', SEC.c, 'Thermochemical equations', `
${big('C3H8(g) + 5O2(g) → 3CO2(g) + 4H2O(l)', 3.4)}${line('', 'ΔH = −2219.9 kJ/mol', 3.2)}
<div class="two mid">${box('Rules', `${p('**1.** {ΔH} is for the reaction as written, in moles.')}${p('**2.** Multiply the equation by {n}: multiply {ΔH} by {n}.')}${p('**3.** Reverse it: change the sign of {ΔH}.')}${p('**4.** States matter: {H2O(l)} and {H2O(g)} give different values.')}`)}
${box('Heat released by burning 10.0 g of propane', work('q-pr', [{ t: '10.0', u: 'g C3H8', x: 1 }, '×', F([['1', 'mol C3H8', 1]], [['44.09', 'g C3H8', 1]]), '×', F([['2219.9', 'kJ']], [['1', 'mol C3H8', 1]]), { ans: '503 kJ released' }], 'Grams and moles of propane cancel.', 'sm'), 'gold')}</div>`,
  { notes: 'Pages 427 to 429 and Worked Example 10.3. Read the kJ/mol as “per mole of reaction”: here per mole of propane, or per 5 moles of oxygen. The propane value comes from Appendix 2, as Section 10.6 will show.' });

vote('reverse', SEC.c, '2H2(g) + O2(g) → 2H2O(l) has ΔH = −571.6 kJ/mol. What is ΔH for H2O(l) → H2(g) + ½O2(g)?', { c: ['+285.8 kJ/mol', '−285.8 kJ/mol', '+571.6 kJ/mol', '−1143.2 kJ/mol'], a: 1, why: 'Reversing changes the sign, to +571.6 kJ/mol, and halving the equation halves it: +285.8 kJ/mol.', notes: 'Choice 2 halves but forgets to flip the sign; choice 3 flips but forgets to halve.' });

/* ---------------------------------------------------------------- 10.4 */
slide('spheat', SEC.d, 'Specific heat and heat capacity', `
<div class="two l6040 mid"><div class="stack">${box('Two ways to say it', `${p('**Specific heat**, {s}: the heat to raise 1 g of a substance by 1 °C. **Heat capacity**, {C = ms}: the heat to raise a whole object by 1 °C.')}${line('', 'q = smΔT', 3.2)}${line('', 'q = CΔT', 3.2)}`)}
${box('Heat to warm 350. g of water from 21.0 °C to 85.0 °C', work('q-sh', [{ t: '350.', u: 'g', x: 1 }, '×', F([['4.184', 'J']], [['1', 'g', 1], ['', '°C', 1]]), '×', { t: '64.0', u: '°C', x: 1 }, { ans: '9.37 × 10^4 J' }], 'Grams and degrees Celsius cancel. That is 93.7 kilojoules.', 'sm'), 'gold')}</div>
${table('Specific heats in J/g·°C, Table 10.2', ['Substance', 's'], [['{Al(s)}', '0.900'], ['{Fe(s)}', '0.444'], ['{Cu(s)}', '0.385'], ['{Au(s)}', '0.129'], ['{C2H5OH(l)}, ethanol', '2.46'], ['{H2O(l)}', '4.184']])}</div>`,
  { notes: 'Pages 429 to 431, Equations 10.11 and 10.12, and Worked Example 10.4. Specific heat is intensive; heat capacity is extensive. Water’s large specific heat is why the ocean warms and cools so slowly.' });

live('lab-spheat', SEC.d, 'Same heat, different warming', 'Pick two samples, predict which warms more, then heat both.', 'spheat', 'Eight substances from Table 10.2, 50.0 g each. Gold and mercury warm fastest; water barely moves. Each thermometer shows ΔT = q ÷ (sm), so students can check the arithmetic.');

vote('hottest', SEC.d, 'The same 200 J of heat goes into 25 g each of aluminum, copper, gold and water. Which ends up hottest?', { c: ['Aluminum', 'Copper', 'Gold', 'Water'], a: 3, why: 'Gold has the smallest specific heat, 0.129 J/g·°C, so the same heat raises its temperature the most: {ΔT = q ÷ (sm)} = 62.0 °C, against 1.91 °C for water.', notes: 'Water is the usual wrong answer, by intuition that water “holds heat.” It does, which is exactly why it warms the least.' });

slide('cupcal', SEC.d, 'Constant-pressure calorimetry: the coffee cup', `
<div class="two l4060 mid"><figure>${svg(500, 520, 'A coffee-cup calorimeter: two nested foam cups with a lid, a thermometer and a stirrer through the lid, and the reaction mixture inside.', `<path d="M90 140L120 480H380L410 140Z" fill="#fff" stroke="${C.navy}" stroke-width="6"/><path d="M104 160L132 466H368L396 160Z" fill="none" stroke="${C.line}" stroke-width="3"/><path d="M114 250L136 466H364L386 250Z" fill="#D9ECFA"/><rect x="80" y="124" width="340" height="22" rx="6" fill="#C3CCD8" stroke="${C.navy}" stroke-width="4"/><rect x="300" y="30" width="26" height="420" rx="13" fill="#fff" stroke="${C.navy}" stroke-width="4"/><rect x="307" y="260" width="12" height="190" fill="#D0453A"/><path d="M180 40V430M160 430H200" stroke="${C.ink}" stroke-width="5"/>` + tx(340, 40, 'thermometer', 22) + tx(140, 30, 'stirrer', 22, mid) + tx(250, 510, 'two foam cups', 22, `${mid} ${fat}`) + tx(250, 380, 'reaction', 22, mid) + tx(250, 406, 'mixture', 22, mid))}</figure>
<div class="stack">${p('The reaction is the system; the water around it is the surroundings: {q_rxn = −q_water = −smΔT}.')}
${box('50.0 mL of 1.00 M {HCl} + 50.0 mL of 1.00 M {NaOH}, from 22.50 °C to 29.30 °C', `${line('', 'q_water = (4.184 J/g·°C)(100.0 g)(6.80 °C) = 2.85 × 10^3 J', 2.5)}${line('', 'q_rxn = −2.85 kJ for 0.0500 mol of water formed', 2.5)}<p class="step" style="font-size:3rem"><b>${N('ΔH = −2.85 kJ ÷ 0.0500 mol = −56.9 kJ/mol')}</b></p>`, 'gold')}</div></div>`,
  { notes: 'Pages 431 to 435, Equation 10.13, Figures 10.8 to 10.10, and Worked Example 10.5. The assumptions: the solution has the density and specific heat of water, and the cups absorb almost no heat. The result is a little short of Table 10.3’s −58.8 kJ/mol because some heat escapes.' });

live('lab-coffee', SEC.d, 'Identify a metal by its specific heat', 'Drop a hot unknown metal into water and work out what it is.', 'coffee', 'Four metals from Table 10.2, with a random mass and starting temperature each time. Heat gained by the water equals heat lost by the metal. Gold barely warms the water, which shows a real limitation of the method: a small ΔT carries few significant figures.');

vote('cupsign', SEC.d, 'A salt dissolves in a coffee-cup calorimeter and the water gets colder. What is happening?', { c: ['Endothermic: q(water) < 0', 'Endothermic: q(water) > 0', 'Exothermic: q(water) < 0', 'No heat flows at all'], a: 1, why: 'The water loses heat, {q < 0}, to the dissolving salt, which absorbs it. The process is endothermic. This is how a cold pack works.', notes: 'Choice 3 forgets that q for the process is the negative of q for the water.' });

slide('bombcal', SEC.d, 'Constant-volume calorimetry: the bomb', `
<div class="two l4060 mid"><figure>${svg(520, 520, 'A bomb calorimeter: a sealed steel bomb holding the sample sits in a bucket of water with a stirrer, a thermometer and ignition wires.', `<rect x="60" y="130" width="400" height="360" rx="16" fill="#D9ECFA" stroke="${C.navy}" stroke-width="6"/><rect x="180" y="210" width="160" height="240" rx="20" fill="#6B7380" stroke="${C.navy}" stroke-width="5"/><rect x="215" y="390" width="90" height="34" rx="6" fill="#C3CCD8"/><path d="M235 210V100M285 210V100M110 100V460M90 460H130" stroke="${C.ink}" stroke-width="4"/><rect x="390" y="50" width="26" height="400" rx="13" fill="#fff" stroke="${C.navy}" stroke-width="4"/><rect x="397" y="240" width="12" height="210" fill="#D0453A"/>` + tx(260, 90, 'ignition wires', 22, mid) + tx(110, 90, 'stirrer', 22, mid) + tx(403, 40, 'thermometer', 22, mid) + tx(260, 470, 'sample', 20, `${mid} ${fat}`) + tx(260, 515, 'steel bomb in water', 22, `${mid} ${fat}`))}</figure>
<div class="stack">${line('', 'q_rxn = −C_cal ΔT', 3.4)}${p('The calorimeter’s heat capacity, {C_cal}, is found first by burning a standard such as benzoic acid. At constant volume the heat is {ΔU}, but for most reactions {ΔU ≈ ΔH}.')}
${box('1.000 g of sucrose burns; {C_cal = 8.50 kJ/°C} and {ΔT = 1.94 °C}', work('q-bomb', [F([['8.50', 'kJ']], [['1', '°C', 1]]), '×', { t: '1.94', u: '°C', x: 1 }, { ans: '16.5 kJ released' }], 'Degrees Celsius cancel: 16.5 kilojoules per gram, about 3.94 food Calories per gram.', 'sm'), 'gold')}</div></div>`,
  { notes: 'Pages 435 to 440, Equation 10.16, Figure 10.11 and Worked Example 10.6. The water and the steel together make up the calorimeter, so one heat capacity covers both. Food energy values come from measurements like this one.' });

live('lab-bomb', SEC.d, 'Burn a sample in a bomb calorimeter', 'Weigh it, ignite it, and work out the energy content per gram.', 'bomb', 'Five samples: benzoic acid, the calibration standard, then sucrose, glucose, ethanol and octane. One calorimeter throughout, C = 10.17 kJ/°C. Octane carries about three times the energy of sugar per gram, which is why fuels are hydrocarbons.');

/* ---------------------------------------------------------------- 10.5 */
slide('hess', SEC.e, 'Hess’s law: add up the steps', `
${p('Enthalpy is a state function, so ΔH for a reaction is the sum of ΔH for any steps that add up to it. This finds ΔH for reactions that are hard to run directly.', 'lead')}
<div class="two l6040 mid">${table('Hydrogen peroxide from its elements', ['Step', 'ΔH (kJ/mol)'], [['{H2(g) + ½O2(g) → H2O(l)}', '−285.8'], ['{H2O(l) + ½O2(g) → H2O2(l)}, reversed from the decomposition', '+98.0'], ['**Sum:** {H2(g) + O2(g) → H2O2(l)}', '**−187.8**']], { reveal: 1 })}
${box('The rules', `${p('Reverse an equation: change the sign of {ΔH}.')}${p('Multiply it: multiply {ΔH}.')}${p('A species on both sides in equal amounts cancels, here {H2O(l)}.')}`, 'gold')}</div>`,
  { notes: 'Pages 440 to 442 and Worked Example 10.7. The decomposition 2H2O2(l) → 2H2O(l) + O2(g) runs on its own, slowly, and is easy to measure; making peroxide from the elements is not. The sum matches Appendix 2’s value for H2O2(l).' });

live('lab-hess', SEC.e, 'Combine equations', 'Reverse and multiply the given equations until they add up to the target.', 'hess', 'Five targets. Answers: carbon monoxide −110.5, sulfur trioxide −395.7, methane −74.6, ethane from ethylene −136.4, nitrogen dioxide +66.4 kJ/mol; all match Appendix 2. The sum and its ΔH update as students choose, so the class can watch a species cancel.');

vote('hessrule', SEC.e, 'A given equation has ΔH = +90 kJ/mol. To use it, you reverse it and multiply it by 2. What ΔH do you use?', { c: ['−180 kJ/mol', '+180 kJ/mol', '−45 kJ/mol', '+90 kJ/mol'], a: 1, why: 'Reversing flips the sign to −90 kJ/mol, and doubling gives −180 kJ/mol.', notes: 'Choice 3 divides instead of multiplying.' });

/* ---------------------------------------------------------------- 10.6 */
slide('formation', SEC.f, 'Standard enthalpies of formation, ΔH°_f', `
<div class="two mid"><div class="stack">${box('Definition', `${p('The heat when **1 mol** of a compound forms from its elements in their **standard states**: 1 atm, usually 25 °C.')}${line('For CO₂:', 'C(graphite) + O2(g) → CO2(g)', 2.6)}`)}
${box('Zero by definition', p('An element in its standard state has {ΔH°_f = 0}: {O2(g)}, {C(graphite)}, {Br2(l)}, {Na(s)}. Other forms do not: {O3(g)} is +142.7 and {C(diamond)} is +1.90 kJ/mol.'), 'gold')}</div>
${table('From Appendix 2, kJ/mol', ['Substance', '{ΔH°_f}'], [['{CO2(g)}', '−393.5'], ['{H2O(l)}', '−285.8'], ['{H2O(g)}', '−241.8'], ['{CH4(g)}', '−74.6'], ['{NH3(g)}', '−45.9'], ['{NO(g)}', '+91.3']])}</div>`,
  { notes: 'Pages 442 to 444 and Appendix 2. The degree sign means standard conditions. A negative value means the compound sits lower in enthalpy than its elements.' });

vote('zero', SEC.f, 'Which of these has ΔH°_f = 0?', { c: ['C(diamond)', 'C(graphite)', 'CO(g)', 'O(g)'], a: 2, why: 'Graphite is carbon’s standard state. Diamond is +1.90 kJ/mol, O(g) is +249.2 kJ/mol, and CO is a compound.', notes: 'Choice 4 tempts students who remember that oxygen counts as zero. Only O₂(g) does.' });

slide('fromf', SEC.f, 'ΔH°_rxn from enthalpies of formation', `
${big('ΔH°_rxn = Σ nΔH°_f(products) − Σ mΔH°_f(reactants)', 3.6)}
${box('Burning ethanol: {C2H5OH(l) + 3O2(g) → 2CO2(g) + 3H2O(l)}', `${line('Products:', '2(−393.5) + 3(−285.8) = −1644.4 kJ', 2.8, 'step')}${line('Reactants:', '(−277.6) + 3(0) = −277.6 kJ', 2.8, 'step')}<p class="step" style="font-size:3.2rem"><b>${N('ΔH°_rxn = −1644.4 − (−277.6) = −1366.8 kJ/mol')}</b></p>`, 'gold')}
${p('Multiply each value by its coefficient. Elements in their standard states drop out as zero.')}`,
  { notes: 'Pages 444 to 446, Equation 10.18, and Worked Examples 10.8 and 10.9. Worked Example 10.9 runs Hess’s law the other way: from combustion data to a ΔH°f. The most common error is forgetting the coefficients; the second is the sign of the reactant sum.' });

live('lab-formation', SEC.f, 'Products minus reactants', 'Use the formation values, then see the enthalpy levels.', 'formation', 'Six reactions. Answers: propane −2219.9, limestone +179.2, thermite −851.5, iron ore with CO −24.8, ammonium chloride +176.2 and methanol −725.9 kJ/mol. The levels show both sums measured from the elements at zero.');

/* ---------------------------------------------------------------- 10.7 */
slide('bondh', SEC.g, 'Bond enthalpy: breaking bonds takes energy', `
<div class="two l6040 mid"><div class="stack">${box('Estimate from bonds', `${p('**Bond enthalpy:** the energy to break 1 mol of a bond in the gas phase. Breaking is always endothermic; forming is always exothermic.')}${line('', 'ΔH° ≈ Σ BE(broken) − Σ BE(formed)', 3)}`)}
${box('Ethylene and hydrogen: {C2H4(g) + H2(g) → C2H6(g)}', `${line('Broken:', 'C=C + H–H + 4 C–H = 602 + 436 + 1652 = 2690 kJ', 2.4, 'step')}${line('Formed:', 'C–C + 6 C–H = 370 + 2478 = 2848 kJ', 2.4, 'step')}<p class="step" style="font-size:2.8rem"><b>${N('ΔH ≈ 2690 − 2848 = −158 kJ/mol')}</b> ${N('(formation data: −136.4)')}</p>`, 'gold')}</div>
${table('Some bond enthalpies in kJ/mol, Table 10.4', ['Bond', 'BE'], [['H–H', '436'], ['C–H', '413'], ['C–C', '370'], ['C=C', '602'], ['C≡C', '839'], ['N≡N', '945'], ['O=O', '498']])}</div>`,
  { notes: 'Pages 446 to 450, Equation 10.19, Figure 10.12 and Worked Example 10.10. Values for polyatomic molecules are averages over many compounds, so the estimate is rough: here 22 kJ off. Use formation data when they exist. Draw the Lewis structure first; it is the only reliable way to count bonds.' });

live('lab-bonds', SEC.g, 'Count bonds to estimate ΔH', 'Count the bonds broken and formed, then compare with formation data.', 'bonds', 'Six reactions. Ammonia, ethane from acetylene, nitrogen monoxide and HF land within 2 kJ of formation data. Counting every bond, or only the ones that change, gives the same estimate, because unchanged C–H bonds cancel.');

vote('hcl', SEC.g, 'Use H–H 436, Cl–Cl 243 and H–Cl 431 kJ/mol to estimate ΔH for H2(g) + Cl2(g) → 2HCl(g).', { c: ['−183 kJ/mol', '+183 kJ/mol', '−248 kJ/mol', '+248 kJ/mol'], a: 1, why: '(436 + 243) − 2(431) = 679 − 862 = −183 kJ/mol. Forming two H–Cl bonds releases more energy than breaking H–H and Cl–Cl takes.', notes: 'Choice 3 forgets the 2 in front of HCl. Choice 2 subtracts the wrong way. Formation data give −184.6 kJ/mol.' });

/* ---------------------------------------------------------------- 10.8 */
slide('lattice', SEC.h, 'Lattice energy from a Born–Haber cycle', `
${p('**Lattice energy:** the energy to turn 1 mol of an ionic solid into gaseous ions, as in {KCl(s) → K^+(g) + Cl^−(g)}. It cannot be measured directly, so Hess’s law builds it from steps that can.', 'lead')}
<div class="two l6040 mid">${table('Steps for KCl, kJ/mol', ['Step', 'ΔH'], [['{K(s) → K(g)}, sublimation', '+89.0'], ['{½Cl2(g) → Cl(g)}', '+121.3'], ['{K(g) → K^+(g) + e^−}, first ionization energy', '+419'], ['{Cl(g) + e^− → Cl^−(g)}, electron affinity', '−349'], ['{K^+(g) + Cl^−(g) → KCl(s)}', '−(lattice energy)']])}
<div class="stack">${box('The steps add up to {ΔH°_f(KCl) = −436.5 kJ/mol}', `${line('', '89.0 + 121.3 + 419 − 349 − U = −436.5', 2.6, 'step')}<p class="step" style="font-size:3.2rem"><b>${N('U = 716.8 ≈ 717 kJ/mol')}</b></p>`, 'gold')}</div></div>`,
  { notes: 'Pages 450 to 455, Table 10.5, Figure 10.14 and Worked Example 10.11. The potassium value comes from the data in Section Review 10.8. Table 10.6 contrasts NaCl with CCl4: the large lattice energy is why ionic solids have high melting points.' });

live('lab-bornhaber', SEC.h, 'Build a Born–Haber cycle', 'Step through the cycle, then find the lattice energy.', 'bornhaber', 'LiCl, NaCl and KCl. The lattice energy falls as the cation grows: 860, 787 and 717 kJ/mol, because larger ions sit farther apart (Coulomb’s law, Section 5.3). The NaCl numbers match Figure 10.14.');

vote('ea', SEC.h, 'In the Born–Haber cycle for NaCl, which step releases energy?', { c: ['Na(s) → Na(g)', '½Cl2(g) → Cl(g)', 'Na(g) → Na^+(g) + e^−', 'Cl(g) + e^− → Cl^−(g)'], a: 4, why: 'Adding an electron to a chlorine atom releases 349 kJ/mol, its electron affinity. The other three steps all take energy.', notes: 'The last step of all, gaseous ions packing into the solid, releases energy too: that is the lattice energy.' });

/* ---------------------------------------------------------------- close */
live('lab-kinds', 'Review', 'Sort processes and systems', 'Talk it over with a neighbor, then call out the bin together.', 'sort', 'Two rounds: exothermic or endothermic; then open, closed or isolated. Evaporating sweat and the steel bomb of a bomb calorimeter are the ones people argue about.', 'data-deck="kinds10"');

live('showdown', 'Review', 'Chapter 10 showdown', 'Split the room into Team Blue and Team Gold. Everyone writes an answer before anyone speaks.', 'showdown', 'Twenty questions, four from each category. Scores survive a page refresh. Call on a random student for the team answer. If a team misses, the other team can steal.', 'data-set="ch10"');

slide('wrap', 'Review', 'What to take home', `
<div class="two l4060"><div class="stack">${box('The ideas', `${p('**First law:** {ΔU = q + w}, signs from the system’s side.')}${p('**Enthalpy:** {q_P = ΔH}; reverse flips the sign, multiplying multiplies.')}${p('**Calorimetry:** {q = smΔT} and {q_rxn = −q_calorimeter}.')}${p('**Predicting ΔH:** Hess’s law, formation values, bond enthalpies.')}`)}
<div class="box blue">${p('**Exit question:** use {ΔH°_f} values to find {ΔH°_rxn} for {2CO(g) + O2(g) → 2CO2(g)}.')}</div></div>
<div class="stack">${table('Practice in Burdge and Overby, Chapter 10, with page numbers', ['Skill', 'Worked Examples', 'Section Review'], [['Energy, first law', '10.1 (422)', '10.1, 10.2 (419, 423)'], ['Enthalpy', '10.2, 10.3 (425, 428)', '10.3 (429)'], ['Calorimetry', '10.4 to 10.6 (430 to 439)', '10.4 (440)'], ['Hess, formation', '10.7 to 10.9 (441 to 445)', '10.5, 10.6 (442, 446)'], ['Bonds, lattices', '10.10, 10.11 (449, 454)', '10.7, 10.8 (450, 455)']])}</div></div>`,
  { notes: 'Exit answer: 2(−393.5) − [2(−110.5) + 0] = −566.0 kJ/mol. Oxygen is an element in its standard state, so it counts as zero.' });

module.exports = {
  title: 'Chapter 10: Energy Changes in Chemical Reactions', S, POLLS, hand, bolt, scripts: ['math', 'qrcode', 'live', 'elements', 'labs', 'labs10', 'deck'],
  about: 'Interactive lecture slides for General Chemistry I, Chapter 10: energy and heat, the first law of thermodynamics, pressure–volume work, enthalpy and thermochemical equations, calorimetry, Hess’s law, standard enthalpies of formation, bond enthalpies and the Born–Haber cycle.'
};
