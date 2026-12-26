// Chapter 11 content. To rebuild the pages after an edit: node lectures/source/build.js
const { M, N, EQ, esc, C, t, wide, p, pts, steps, box, svg, tx, table, cut, cutInline, hand, bolt, S, POLLS, slide, live, vote } = require('./kit.js')('');
const mid = 'text-anchor="middle"', fat = 'font-weight="800"';
const tk = ([t, u, x]) => ({ t, u, x }), F = (n, d) => ({ n: n.map(tk), d: d.map(tk) });
const work = (id, parts, say, cls = '') => EQ(parts, { step: 1, id, cls: ('wait ' + cls).trim() }).replace('<span class="ans', cutInline(id, say) + '<span class="ans');
const big = (s, z = 4.4) => `<p style="font-size:${z}rem;font-weight:700;color:${C.blue}">${N(s)}</p>`;
const line = (lab, s, z = 3.0, cls = '') => `<p class="${cls}" style="font-size:${z}rem"><b>${lab}</b> ${N(s)}</p>`;
const SEC = { a: '11.1 Properties of gases', b: '11.2 The kinetic molecular theory of gases', c: '11.3 Gas pressure', d: '11.4 The gas laws', e: '11.5 The ideal gas equation', f: '11.6 Real gases', g: '11.7 Gas mixtures', h: '11.8 Reactions with gaseous reactants and products' };
const axes = (x0, y0, x1, y1, xl, yl) => `<path d="M${x0} ${y1}V${y0}H${x1}" fill="none" stroke="${C.ink}" stroke-width="4"/>` + tx((x0 + x1) / 2, y0 + 44, xl, 24, `${mid} ${fat}`) + tx(x0 - 24, (y0 + y1) / 2, yl, 24, `${mid} ${fat} transform="rotate(-90 ${x0 - 24} ${(y0 + y1) / 2})"`);

/* ---------------------------------------------------------------- opening */
S.push({ id: 'cover', kind: 'cover', title: 'Gases', notes: 'Gas particles race around a box, far apart, and their collisions with the walls make the pressure. That picture, the kinetic molecular theory, explains every gas law in the chapter. The chapter opener, page 472, is about volcanic gases: water vapor, carbon dioxide, sulfur dioxide and hydrogen sulfide.',
  body: `<div class="art" data-lab="cover11"><canvas role="img" aria-label="Yellow gas particles fly in straight lines around a box and bounce off its walls. The caption changes from fast, far apart, always moving to collisions with the walls: pressure." style="width:100%;height:100%;object-fit:cover"></canvas></div><button type="button" class="motion">Play motion</button><div class="ttl" style="max-width:96rem"><h1 id="h-cover" tabindex="-1" style="font-size:10rem">Gases</h1><p>Chapter 11 of Burdge and Overby, <br><i>Chemistry: Atoms First</i></p><p><b>General Chemistry I, Prof. John Picione</b><br>Seminole State College of Florida</p><p class="fine">Instructor’s own course material, not an official college publication.</p></div>` });

slide('how', 'Welcome', 'The simplest state to describe', `
${p('Every gas, whatever it is made of, follows the same few laws. One picture of moving particles explains all of them.', 'lead')}
<div class="two">${box('How gases behave', `${p('**11.1** Properties of gases')}${p('**11.2** The kinetic molecular theory')}${p('**11.3** Gas pressure')}`)}${box('Calculating with gases', `${p('**11.4** The gas laws')}${p('**11.5** The ideal gas equation')}${p('**11.6** Real gases')}${p('**11.7** Gas mixtures')}${p('**11.8** Reactions with gases')}`)}</div>
<div class="three">${box('White: take notes', '', '')}${box('Gold: vote on your phone', '', 'gold')}${box('Blue: live lab', '', 'blue')}</div>
${p('**You will need:** kelvin temperatures (Chapter 1), and moles, molar mass and stoichiometry (Chapter 8).')}`,
  { notes: 'About two and a half lectures. The single most common error in this chapter is a Celsius temperature in a gas law. Insist on kelvins every time.' });

vote('chips', 'Warm-up', 'A sealed bag of chips is driven from the beach up a high mountain. What happens to the bag?', { c: ['It puffs up', 'It shrinks', 'It stays the same', 'It always bursts'], a: 1, why: 'The air pressure outside drops with altitude, so the air sealed inside the bag expands until its pressure matches.', notes: 'Some students have seen this on a flight. The same idea explains why a diver’s exhaled bubbles grow on the way up.' });

/* ---------------------------------------------------------------- 11.1, 11.2 */
slide('props', SEC.a, 'What makes a gas a gas', `
<div class="two mid">${box('Four properties', `${p('**1.** A gas takes the shape and the volume of its container.')}${p('**2.** Gases are compressible.')}${p('**3.** Gases have low densities, which change a lot with temperature and pressure.')}${p('**4.** Gases mix with one another in any proportion.')}`)}
<div class="stack">${box('Gaseous elements at room temperature', p('{H2}, {N2}, {O2}, {F2}, {Cl2}, and the noble gases, He through Rn.'))}${box('Some gaseous compounds', p('Small molecules with low molar masses: {CO2}, {CH4}, {NH3}, {HCl}, {H2S}, {SO2}, {HCN}.'), 'gold')}</div></div>`,
  { notes: 'Pages 473 and 474, Figure 11.2 and Table 11.1. Hydrogen cyanide and hydrogen sulfide are deadly; carbon monoxide is too, and it has no smell. Most gaseous compounds are molecular with low molar mass.' });

slide('kmt', SEC.b, 'The kinetic molecular theory', `
<div class="two l6040 mid"><div class="stack">${p('**1.** Gas particles are far apart. Their own volume is negligible.')}${p('**2.** They move constantly and randomly in straight lines, and their collisions are perfectly elastic: no energy is lost.')}${p('**3.** They neither attract nor repel one another.')}${p('**4.** Their average kinetic energy is proportional to the absolute temperature.')}
${box('Pressure from collisions', p('Each hit on a wall is a tiny push. Billions per second add up to the gas’s pressure.'), 'gold')}</div>
<figure>${svg(520, 460, 'A box of gas particles moving in straight lines, with arrows showing their directions. One particle bounces off the right wall.', `<rect x="30" y="30" width="460" height="400" fill="${C.mist}" stroke="${C.navy}" stroke-width="6"/>` + [[110, 110, 50, 20], [260, 90, -40, 30], [400, 140, 30, -40], [160, 260, 45, -25], [330, 250, -50, -10], [430, 330, 40, 10], [110, 370, 20, -45], [250, 380, -30, -35], [360, 400, 35, -25]].map(([x, y, dx, dy]) => `<circle cx="${x}" cy="${y}" r="14" fill="${C.blue}"/><path d="M${x} ${y}l${dx * 1.4} ${dy * 1.4}" stroke="${C.pen}" stroke-width="4"/><circle cx="${x + dx * 1.4}" cy="${y + dy * 1.4}" r="5" fill="${C.pen}"/>`).join('') + tx(260, 455, 'mostly empty space', 24, `${mid} ${fat}`))}</figure></div>`,
  { notes: 'Pages 474 and 475. Boltzmann and Maxwell built the theory in the 1800s. Assumptions 1 and 3 are the ones that fail for real gases (Section 11.6). Assumption 4 is why temperature must be in kelvins.' });

slide('speed', SEC.b, 'How fast do gas molecules move?', `
<div class="two mid"><div class="stack">${big('u_rms = √(3RT ÷ ℳ)', 4.4)}${p('Use {R = 8.314 J/K·mol} and the molar mass in **kg/mol**. Faster at higher temperature; slower for heavier molecules.')}
${box('Nitrogen at 25 °C', `${line('', 'u_rms = √(3 × 8.314 × 298.15 ÷ 0.02802) = 515 m/s', 2.4)}${p('Faster than a passenger jet, about 1150 miles per hour.')}`)}</div>
${box('Comparing two gases at the same temperature', `${line('', 'u_rms(1) ÷ u_rms(2) = √(ℳ_2 ÷ ℳ_1)', 2.8)}${line('Hydrogen and oxygen:', '√(32.00 ÷ 2.016) = 3.98', 2.6, 'step')}${p('An {H2} molecule moves almost four times as fast as an {O2} molecule.')}`, 'gold')}</div>`,
  { notes: 'Pages 475 to 477, Equations 11.1 and 11.2, Figure 11.4 and Worked Example 11.1. A joule is kg·m²/s², which is why the molar mass must be in kg/mol to get meters per second.' });

live('lab-speeds', SEC.b, 'Molecular speeds', 'Compare two gases and change the temperature.', 'speeds', 'The Maxwell distribution for seven gases from 100 to 1000 K, with the root-mean-square speed marked. The area under each curve is the same; heating spreads it out. Helium beats 1000 m/s even at room temperature; xenon falls below 300 m/s.');

slide('effuse', SEC.b, 'Diffusion and effusion', `
<div class="two mid"><div class="stack">${box('Two kinds of spreading', `${p('**Diffusion:** gases mixing through random motion.')}${p('**Effusion:** gas escaping through a tiny hole into a vacuum.')}`)}${box('Graham’s law', `${line('', 'rate ∝ 1 ÷ √ℳ', 3)}${p('Lighter gases diffuse and effuse faster. It restates the speed equation.')}`, 'gold')}</div>
${box('Enriching uranium', `${p('Uranium is turned into the gas {UF6}, and the lighter isotope escapes a little faster.')}${line('', 'rate(²³⁵UF6) ÷ rate(²³⁸UF6) = √(352.05 ÷ 349.04) = 1.0043', 2.4)}${p('A difference of 0.43% per stage, so it takes thousands of stages.')}`)}</div>`,
  { notes: 'Pages 477 and 478, Figures 11.5 and 11.6. Diffusion is much slower than the molecular speed suggests because each molecule collides billions of times per second and changes direction. That is why perfume takes seconds to cross a room, not milliseconds.' });

vote('faster', SEC.b, 'At the same temperature, which gas has the highest average speed?', { c: ['He', 'N2', 'CO2', 'SF6'], a: 1, why: 'All four have the same average kinetic energy at the same temperature, so the lightest, helium, moves fastest.', notes: 'Choice 4 tempts students who think bigger molecules carry more energy. They do carry the same energy, at lower speed.' });

/* ---------------------------------------------------------------- 11.3 */
slide('pressure', SEC.c, 'Pressure and its units', `
<div class="two l6040 mid"><div class="stack">
${table('Pressure is force ÷ area. Units, Table 11.2, with 1 Pa = 1 N/m²', ['Unit', 'Equal to 1 atm'], [['atmosphere (atm)', '1 atm, pressure at sea level'], ['pascal (Pa)', '101,325 Pa'], ['mmHg or torr', '760 mmHg = 760 torr'], ['bar', '1.01325 bar'], ['pounds per square inch', '14.7 psi']])}
${box('745 mmHg, in atmospheres and kilopascals', work('q-mm', [{ t: '745', u: 'mmHg', x: 1 }, '×', F([['1', 'atm']], [['760', 'mmHg', 1]]), { ans: '0.980 atm = 99.3 kPa' }], 'Millimeters of mercury cancel.', 'sm'), 'gold')}</div>
<figure>${svg(420, 470, 'A barometer: a glass tube of mercury inverted in a dish of mercury. The column stands 760 millimeters high at sea level, held up by the atmosphere pushing on the dish.', `<rect x="60" y="350" width="300" height="70" rx="8" fill="#B8BFC9" stroke="${C.navy}" stroke-width="5"/><rect x="180" y="30" width="60" height="380" fill="#fff" stroke="${C.navy}" stroke-width="5"/><rect x="185" y="100" width="50" height="310" fill="#9AA0AA"/><path d="M290 100V350M280 100h20M280 350h20" stroke="${C.ink}" stroke-width="3"/>` + tx(305, 230, '760', 26, fat) + tx(305, 260, 'mm', 26, fat) + tx(210, 70, 'vacuum', 15, mid) + [100, 145, 275, 320].map(x => `<path d="M${x} 285V335" stroke="${C.pen}" stroke-width="5"/><path d="M${x} 345l-10 -16h20z" fill="${C.pen}"/>`).join('') + tx(210, 458, 'air pushes on the dish', 22, `${mid} ${fat}`))}</figure></div>`,
  { notes: 'Pages 479 to 482, Table 11.2, Figures 11.7 to 11.10, and Worked Example 11.2. Torricelli’s barometer: the atmosphere holds up a 760 mm column of mercury. A manometer works the same way to measure the pressure of a gas in a flask. A tire gauge reads pressure above the atmosphere’s.' });

vote('units', SEC.c, 'Which of these pressures is the largest?', { c: ['1.00 atm', '750 mmHg', '100 kPa', '14.0 psi'], a: 1, why: '1.00 atm = 760 mmHg = 101.3 kPa = 14.7 psi. The others are 0.987, 0.987 and 0.952 atm.', notes: 'Choice 3 looks big because of the 100. Comparing in one unit settles it.' });

/* ---------------------------------------------------------------- 11.4 */
slide('boyle', SEC.d, 'Boyle’s law: pressure and volume', `
<div class="two mid"><figure>${svg(560, 440, 'A graph of volume against pressure for a fixed amount of gas at constant temperature. The curve falls steeply, then levels off: doubling the pressure halves the volume.', axes(80, 380, 520, 30, 'pressure', 'volume') + (() => { let d = ''; for (let i = 0; i <= 60; i++) { const P = 0.5 + i * 0.075, V = 1 / P; d += (i ? 'L' : 'M') + (80 + (P - 0.4) / 4.6 * 440).toFixed(1) + ' ' + (380 - V / 2.1 * 340).toFixed(1); } return `<path d="${d}" fill="none" stroke="${C.blue}" stroke-width="6"/>`; })() + `<circle cx="${80 + 0.6 / 4.6 * 440}" cy="${380 - 1 / 2.1 * 340}" r="10" fill="${C.pen}"/><circle cx="${80 + 1.6 / 4.6 * 440}" cy="${380 - 0.5 / 2.1 * 340}" r="10" fill="${C.pen}"/>` + tx(150, 200, 'P, V', 22, fat) + tx(260, 290, '2P, ½V', 22, fat))}</figure>
<div class="stack">${big('P_1V_1 = P_2V_2', 4.4)}${p('At constant temperature and amount, pressure and volume are inversely proportional.')}
${box('A 2.50 L balloon at 1.00 atm rises to where the pressure is 0.650 atm', work('q-boyle', [{ t: 'V_2 = 2.50 L ×' }, F([['1.00', 'atm', 1]], [['0.650', 'atm', 1]]), { ans: '3.85 L' }], 'Atmospheres cancel. Lower pressure, larger volume.', 'sm'), 'gold')}</div></div>`,
  { notes: 'Pages 482 to 485, Equations 11.4 and 11.5, Figure 11.11, Table 11.3 and Worked Example 11.3. In particle terms: squeeze the same particles into half the space and they hit the walls twice as often.' });

slide('charles', SEC.d, 'Charles’s law: volume and temperature', `
<div class="two mid"><figure>${svg(560, 440, 'A graph of volume against temperature in degrees Celsius for three gas samples at constant pressure. Each straight line, extended as a dashed line to zero volume, meets the temperature axis at −273.15 degrees Celsius, absolute zero.', (() => { const X = c => 60 + (c + 300) / 600 * 460, Y = v => 360 - v * 290; let h = `<path d="M60 40V360H520" fill="none" stroke="${C.ink}" stroke-width="4"/>` + tx(290, 420, 'temperature (°C)', 24, `${mid} ${fat}`) + tx(36, 200, 'volume', 24, `${mid} ${fat} transform="rotate(-90 36 200)"`); [-100, 0, 100, 200, 300].forEach(c => { h += tx(X(c), 390, String(c).replace('-', '−'), 20, mid); });
  [0.55, 0.8, 1.05].forEach(k => { const v = c => k * (c + 273.15) / 573.15; h += `<path d="M${X(-273.15)} ${Y(0)}L${X(-100)} ${Y(v(-100))}" stroke="${C.blue}" stroke-width="4" stroke-dasharray="10 8"/><path d="M${X(-100)} ${Y(v(-100))}L${X(300)} ${Y(v(300))}" stroke="${C.blue}" stroke-width="6"/>`; });
  return h + `<circle cx="${X(-273.15)}" cy="${Y(0)}" r="11" fill="${C.pen}"/>` + tx(66, 390, '−273.15', 20, fat); })())}</figure>
<div class="stack">${big('V_1 ÷ T_1 = V_2 ÷ T_2', 4.0)}${p('At constant pressure and amount, volume is proportional to the **absolute** temperature. The lines meet at {−273.15 °C}, absolute zero, 0 K.')}
${box('A 1.80 L balloon at 22 °C goes into a freezer at −18 °C', work('q-ch', [{ t: 'V_2 = 1.80 L ×' }, F([['255.15', 'K', 1]], [['295.15', 'K', 1]]), { ans: '1.56 L' }], 'Kelvins cancel. Colder, smaller.', 'sm'), 'gold')}</div></div>`,
  { notes: 'Pages 485 to 488, Equation 11.6, Figure 11.12 and Worked Example 11.4. Lord Kelvin saw that the extended lines all meet at −273.15 °C. Real gases condense before they get there.' });

live('lab-gaslaws', SEC.d, 'The gas laws, one at a time', 'Hold two quantities constant, change a third, and watch the fourth.', 'gaslaws', 'Four relationships: Boyle, Charles, Avogadro, and pressure against temperature with the piston locked. The constant (PV, V/T, V/n or P/T) stays put as the slider moves, and the points trace the law’s curve. Doubling needs 0.50 atm, 600 K, 0.200 mol, or 600 K.');

vote('kelvin', SEC.d, 'A gas at 100 °C is heated to 200 °C at constant pressure. What happens to its volume?', { c: ['It doubles', 'It grows by about 27%', 'It grows by 100 L', 'It halves'], a: 2, why: 'In kelvins the temperature goes from 373 K to 473 K, a factor of 1.27, so the volume grows by about 27%.', notes: 'Choice 1 is the classic error: doubling the Celsius number does not double the absolute temperature.' });

slide('avogadro', SEC.d, 'Avogadro’s law: volume and amount', `
<div class="two mid"><div class="stack">${big('V_1 ÷ n_1 = V_2 ÷ n_2', 4.0)}${p('At constant temperature and pressure, volume is proportional to the number of moles. Equal volumes of gases at the same {T} and {P} hold equal numbers of molecules.')}</div>
${box('Reacting volumes', `${line('', '2H2(g) + O2(g) → 2H2O(g)', 2.8)}${p('2 volumes of {H2} + 1 volume of {O2} give 2 volumes of steam, at the same {T} and {P}.')}${line('So 6.0 L of H₂ needs:', '6.0 L × (1 ÷ 2) = 3.0 L O2', 2.6, 'step')}`, 'gold')}</div>`,
  { notes: 'Pages 488 to 490, Equation 11.8, Figure 11.13 and Worked Example 11.5. Gay-Lussac’s law of combining volumes came first; Avogadro explained it. For gases, coefficients give volume ratios directly.' });

slide('combined', SEC.d, 'The combined gas law', `
${big('P_1V_1 ÷ (n_1T_1) = P_2V_2 ÷ (n_2T_2)', 4.0)}
<div class="two mid">${box('A weather balloon: 5.00 L at 1.00 atm and 25 °C rises to 0.350 atm and −45 °C', `${line('', 'V_2 = 5.00 L × (1.00 ÷ 0.350) × (228.15 ÷ 298.15)', 2.6)}<p class="step" style="font-size:3.2rem"><b>${N('V_2 = 10.9 L')}</b></p>`, 'gold')}
${box('The strategy', `${p('Cross out whatever stays constant.')}${p('Change every temperature to kelvins.')}${p('Check the direction: lower pressure means bigger, colder means smaller.')}`)}</div>`,
  { notes: 'Pages 490 to 492, Equation 11.10 and Worked Example 11.6. The balloon grows because the pressure drop beats the cooling. Real weather balloons stretch to several times their launch size before they burst.' });

/* ---------------------------------------------------------------- 11.5 */
slide('ideal', SEC.e, 'The ideal gas equation: PV = nRT', `
<div class="two mid"><div class="stack">${big('PV = nRT', 5.4)}${line('', 'R = 0.08206 L·atm/K·mol = 8.314 J/K·mol', 2.6)}${box('STP', p('**Standard temperature and pressure:** 0 °C (273.15 K) and 1 atm. One mole of an ideal gas then occupies **22.41 L**.'))}</div>
${box('Pressure of 0.500 mol of CO₂ in a 10.0 L tank at 25 °C', `${line('', 'P = nRT ÷ V', 3)}${line('', 'P = (0.500 mol)(0.08206 L·atm/K·mol)(298.15 K) ÷ 10.0 L', 2.3)}<p class="step" style="font-size:3.2rem"><b>${N('P = 1.22 atm')}</b></p>`, 'gold')}</div>`,
  { notes: 'Pages 493 to 495, Equation 11.11 and Worked Example 11.7. Each gas law is this equation with two quantities held constant. Pick the R whose units match: L·atm for gas calculations, J for energy.' });

slide('density', SEC.e, 'Density and molar mass', `
<div class="two mid"><div class="stack">${line('Density:', 'd = Pℳ ÷ RT', 3.4)}${line('Molar mass:', 'ℳ = dRT ÷ P', 3.4)}${p('A heavier gas is denser. Carbon dioxide, at 44 g/mol, is denser than air, at about 29 g/mol, so it sinks and smothers flames.')}</div>
${box('An unknown gas has a density of 1.96 g/L at STP', `${line('', 'ℳ = (1.96 g/L)(0.08206 L·atm/K·mol)(273.15 K) ÷ 1.00 atm', 2.3)}<p class="step" style="font-size:3.2rem"><b>${N('ℳ = 43.9 g/mol')}</b></p>${p('Possibly {CO2}, {N2O} or {C3H8}, all near 44 g/mol.')}`, 'gold')}</div>`,
  { notes: 'Pages 495 to 497, Equations 11.12 and 11.13, Figure 11.18, and Worked Examples 11.8 and 11.9. The Dumas method in the next lab finds the molar mass of a volatile liquid this way.' });

vote('densest', SEC.e, 'Which gas is densest at STP?', { c: ['CO2', 'N2', 'He', 'CH4'], a: 1, why: 'At the same temperature and pressure, density is proportional to molar mass: {CO2}, 44 g/mol, is the heaviest.', notes: 'Choice 4 tempts students who count atoms instead of mass: methane has five atoms but only 16 g/mol.' });

live('lab-dumas', SEC.e, 'The molar mass of a volatile liquid', 'Vaporize an unknown liquid in a flask and work out what it is.', 'dumas', 'The Dumas method. Six liquids that boil below 100 °C, a random flask size and barometric pressure each time; the water bath boils a little below 100 °C when the pressure is low. Students must convert mmHg to atm, mL to L and °C to K.');

vote('stp', SEC.e, 'What volume does 0.250 mol of an ideal gas occupy at STP?', { c: ['5.60 L', '22.4 L', '89.6 L', '6.11 L'], a: 1, why: '0.250 mol × 22.41 L/mol = 5.60 L. At STP the identity of the gas does not matter.', notes: 'Choice 4 is the volume at 25 °C, not STP. Choice 3 divides instead of multiplying.' });

/* ---------------------------------------------------------------- 11.6 */
slide('real', SEC.f, 'Real gases and the van der Waals equation', `
<div class="two l6040 mid"><div class="stack">${box('When the ideal gas equation fails', `${p('At **high pressure**, the molecules’ own volume is no longer negligible.')}${p('At **low temperature**, attractions between molecules matter.')}`)}${big('(P + an^2/V^2)(V − nb) = nRT', 3.2)}
${box('1.00 mol of CO₂ in 0.500 L at 300 K', `${line('Ideal:', 'P = 49.2 atm', 2.6)}${line('van der Waals:', 'P = 24.618 ÷ 0.4573 − 3.59 ÷ 0.250 = 39.5 atm', 2.4, 'step')}${p('Attractions lower the pressure by about 20%.')}`, 'gold')}</div>
${table('van der Waals constants, Table 11.5', ['Gas', '{a} (atm·L²/mol²)', '{b} (L/mol)'], [['He', '0.034', '0.0237'], ['{N2}', '1.39', '0.0391'], ['{CO2}', '3.59', '0.0427'], ['{NH3}', '4.17', '0.0371'], ['{H2O}', '5.46', '0.0305']])}</div>`,
  { notes: 'Pages 498 to 502, Figures 11.19 to 11.21, Equation 11.14, Table 11.5, and Worked Examples 11.10 and 11.11. The constant a tracks attractions, largest for polar water and ammonia; b tracks size. Near room conditions most gases are within a few percent of ideal.' });

live('lab-real', SEC.f, 'How ideal is it?', 'Choose a gas, then push the pressure up and the temperature down.', 'realgas', 'The van der Waals equation for six gases. Below the dashed line attractions win; above it, molecular volume wins. Carbon dioxide at 320 K dips far below 1; helium barely leaves the line. Temperatures start at 320 K, above carbon dioxide’s critical temperature, so the curves stay smooth.');

vote('mostreal', SEC.f, 'Which of these behaves most like an ideal gas?', { c: ['He at 300 K and 1 atm', 'CO2 at 300 K and 50 atm', 'NH3 at 250 K and 10 atm', 'Cl2 at 300 K and 20 atm'], a: 1, why: 'Helium atoms are small and barely attract each other, and 1 atm is a low pressure. The others combine high pressure or low temperature with stronger attractions.', notes: 'Low pressure, high temperature, and small nonpolar particles: the recipe for ideal behavior.' });

/* ---------------------------------------------------------------- 11.7 */
slide('dalton', SEC.g, 'Dalton’s law of partial pressures', `
<div class="two mid"><div class="stack">${line('', 'P_total = P_A + P_B + P_C + …', 3)}${line('Mole fraction:', 'χ_A = n_A ÷ n_total', 3)}${line('', 'P_A = χ_A P_total', 3)}${p('Each gas in a mixture pushes as if it were alone in the container.')}</div>
${box('A 5.00 L flask holds 0.200 mol N₂ and 0.100 mol O₂ at 25 °C', `${line('', 'P_N2 = (0.200)(0.08206)(298.15) ÷ 5.00 = 0.979 atm', 2.3, 'step')}${line('', 'P_O2 = 0.489 atm', 2.5, 'step')}<p class="step" style="font-size:3rem"><b>${N('P_total = 1.47 atm')}</b></p>`, 'gold')}</div>`,
  { notes: 'Pages 502 to 505, Equations 11.15 and 11.16, and Worked Examples 11.12 and 11.13. In air at 1.00 atm, oxygen’s mole fraction is about 0.21, so its partial pressure is about 0.21 atm. Climbers above 8000 m get only a third of that.' });

live('lab-dalton', SEC.g, 'A mixture in a box', 'Add nitrogen, oxygen and argon; the bars stack into the total pressure.', 'dalton', 'Each gas has its own shape in the box: circles for nitrogen, squares for oxygen, triangles for argon. At 298 K, air needs about 0.32 mol N₂ and 0.09 mol O₂ in the 10.0 L box. Raising the temperature scales every partial pressure by the same factor.');

slide('overwater', SEC.h, 'Collecting a gas over water', `
<div class="two l6040 mid"><div class="stack">${p('A gas bubbled into an inverted tube of water picks up water vapor:')}${line('', 'P_total = P_gas + P_H2O', 3.2)}
${box('Oxygen collected over water at 25 °C; total 755.0 torr, 0.250 L', `${line('', 'P_O2 = 755.0 − 23.8 = 731.2 torr = 0.9621 atm', 2.3, 'step')}${line('', 'n = PV ÷ RT = (0.9621)(0.250) ÷ (0.08206 × 298.15)', 2.3, 'step')}<p class="step" style="font-size:3rem"><b>${N('n = 9.83 × 10^−3 mol O2 = 0.315 g')}</b></p>`, 'gold')}</div>
${table('Vapor pressure of water, Table 11.6', ['T (°C)', 'P (torr)'], [['15', '13.64'], ['20', '17.5'], ['25', '23.8'], ['30', '31.9'], ['50', '92.7'], ['100', '760.0']])}</div>`,
  { notes: 'Pages 510 and 511, Figure 11.23, Table 11.6 and Worked Example 11.16. The vapor pressure depends only on temperature. At 100 °C it reaches 760 torr, which is why water boils there at sea level.' });

live('lab-overwater', SEC.h, 'Hydrogen over water', 'React magnesium with acid, collect the hydrogen, and work back to the mass of magnesium.', 'overwater', 'A random strip of magnesium, water at 20, 25 or 30 °C, and a random barometric pressure. The lab spots answers that forgot to subtract the vapor pressure of water. One mole of hydrogen per mole of magnesium.');

vote('partial', SEC.g, 'A mixture holds 0.60 mol N2 and 0.20 mol O2 at a total pressure of 2.00 atm. What is the partial pressure of O2?', { c: ['0.50 atm', '0.40 atm', '1.50 atm', '0.20 atm'], a: 1, why: 'χ(O₂) = 0.20 ÷ 0.80 = 0.25, and 0.25 × 2.00 atm = 0.50 atm.', notes: 'Choice 2 uses 0.20 as the mole fraction. Choice 3 is nitrogen’s partial pressure. Choice 4 reads moles as atmospheres.' });

/* ---------------------------------------------------------------- 11.8 */
slide('gasstoich', SEC.h, 'Stoichiometry with gases', `
${p('The ideal gas equation is the bridge between liters of gas and moles. Then the coefficients do the rest, as in Chapter 8.', 'lead')}
<div class="two mid">${box('An airbag: 2NaN₃(s) → 2Na(s) + 3N₂(g)', `${p('How much sodium azide fills a 50.0 L bag with {N2} at 25 °C and 1.20 atm?')}${line('', 'n(N2) = PV ÷ RT = (1.20)(50.0) ÷ (0.08206 × 298.15) = 2.452 mol', 2.2, 'step')}${line('', '2.452 mol N2 × (2 mol NaN3 ÷ 3 mol N2) × 65.01 g/mol', 2.2, 'step')}<p class="step" style="font-size:3rem"><b>${N('106 g NaN3')}</b></p>`, 'gold')}
${box('The route', `${p('**Liters of gas** ⇄ moles: {PV = nRT}, or 22.41 L/mol at STP only.')}${p('**Moles** ⇄ moles: the coefficients.')}${p('**Moles** ⇄ grams: the molar mass.')}`)}</div>`,
  { notes: 'Pages 507 to 510, Figure 11.22, and Worked Examples 11.14 and 11.15. Real airbags fill in about 30 milliseconds; the sodium metal formed is trapped by other ingredients. Use 22.41 L/mol only at exactly 0 °C and 1 atm.' });

vote('stpvol', SEC.h, 'How many liters of O2 at STP are needed to burn 1.00 mol of CH4 completely?', { c: ['44.8 L', '22.4 L', '11.2 L', '89.6 L'], a: 1, why: '{CH4 + 2O2 → CO2 + 2H2O}: 2.00 mol {O2} × 22.41 L/mol = 44.8 L.', notes: 'Choice 2 forgets the coefficient 2. Choice 4 doubles twice.' });

/* ---------------------------------------------------------------- close */
live('lab-kinds', 'Review', 'Sort gas situations', 'Talk it over with a neighbor, then call out the bin together.', 'sort', 'Two rounds: which gas law explains it; then close to ideal or far from it. The bag of chips and the diver’s bubbles are both Boyle; the soft basketball in a cold car is Charles.', 'data-deck="kinds11"');

live('showdown', 'Review', 'Chapter 11 showdown', 'Split the room into Team Blue and Team Gold. Everyone writes an answer before anyone speaks.', 'showdown', 'Twenty questions, four from each category. Scores survive a page refresh. Call on a random student for the team answer. If a team misses, the other team can steal.', 'data-set="ch11"');

slide('wrap', 'Review', 'What to take home', `
<div class="two l4060"><div class="stack">${box('The ideas', `${p('**Kinetic theory:** fast, far-apart particles; average kinetic energy tracks kelvins.')}${p('**Gas laws:** {PV = nRT}, with T always in kelvins.')}${p('**Real gases:** they deviate at high pressure and low temperature.')}${p('**Mixtures:** partial pressures add; {P_A = χ_A P_total}.')}`)}
<div class="box blue">${p('**Exit question:** what volume does 4.00 g of helium occupy at 25 °C and 1.00 atm?')}</div></div>
<div class="stack">${table('Practice in Burdge and Overby, Chapter 11, with page numbers', ['Skill', 'Worked Examples', 'Section Review'], [['Kinetic theory, speed', '11.1 (477)', '11.2 (478)'], ['Pressure', '11.2 (481)', '11.3 (482)'], ['Gas laws', '11.3 to 11.6 (484 to 491)', '11.4 (492)'], ['Ideal and real gases', '11.7 to 11.11 (494 to 501)', '11.5, 11.6 (497, 502)'], ['Mixtures, reactions', '11.12 to 11.16 (504 to 511)', '11.7, 11.8 (506, 514)']])}</div></div>`,
  { notes: 'Exit answer: 4.00 g ÷ 4.003 g/mol = 0.999 mol; V = nRT ÷ P = (0.999)(0.08206)(298.15) ÷ 1.00 = 24.4 L.' });

module.exports = {
  title: 'Chapter 11: Gases', S, POLLS, hand, bolt, scripts: ['math', 'qrcode', 'live', 'elements', 'labs', 'labs11', 'deck'],
  about: 'Interactive lecture slides for General Chemistry I, Chapter 11: properties of gases, the kinetic molecular theory, molecular speed and effusion, pressure, the gas laws, the ideal gas equation, real gases, partial pressures and gas stoichiometry.'
};
