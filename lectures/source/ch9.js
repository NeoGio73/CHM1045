// Chapter 9 content. To rebuild the pages after an edit: node lectures/source/build.js
const { M, N, EQ, esc, C, t, wide, p, pts, steps, box, svg, tx, table, cut, cutInline, hand, bolt, S, POLLS, slide, live, vote } = require('./kit.js')('');
const mid = 'text-anchor="middle"', fat = 'font-weight="800"';
const tk = ([t, u, x]) => ({ t, u, x }), F = (n, d) => ({ n: n.map(tk), d: d.map(tk) });
const work = (id, parts, say, cls = '') => EQ(parts, { step: 1, id, cls: ('wait ' + cls).trim() }).replace('<span class="ans', cutInline(id, say) + '<span class="ans');
const big = (s, z = 4.4) => `<p style="font-size:${z}rem;font-weight:700;color:${C.blue}">${N(s)}</p>`;
const line = (lab, s, z = 3.2, cls = '') => `<p class="${cls}" style="font-size:${z}rem"><b>${lab}</b> ${N(s)}</p>`;
const arrow = (x1, y, x2) => `<path d="M${x1} ${y}H${x2 - 18}" stroke="${C.ink}" stroke-width="6"/><path d="M${x2} ${y}l-24 -15v30z" fill="${C.ink}"/>`;

/* ---------------------------------------------------------------- opening */
S.push({ id: 'cover', kind: 'cover', title: 'Chemical Reactions in Aqueous Solutions', notes: 'Yellow solid rains down where two clear solutions meet. That is a precipitation reaction, the first of three kinds of reaction in water this chapter covers. The chapter opener, page 352, is about kidney stones: calcium oxalate precipitating in the kidneys.',
  body: `<div class="art" data-lab="cover9"><canvas role="img" aria-label="A beaker of clear solution. Yellow particles of a solid appear and drift to the bottom. The caption changes from two clear solutions to a precipitate forms." style="width:100%;height:100%;object-fit:cover"></canvas></div><button type="button" class="motion">Play motion</button><div class="ttl" style="max-width:96rem"><h1 id="h-cover" tabindex="-1" style="font-size:8.4rem">Chemical Reactions <br>in Aqueous <br>Solutions</h1><p>Chapter 9 of Burdge and Overby, <br><i>Chemistry: Atoms First</i></p><p><b>General Chemistry I, Prof. John Picione</b><br>Seminole State College of Florida</p><p class="fine">Instructor’s own course material, not an official college publication.</p></div>` });

slide('how', 'Welcome', 'Chemistry in water', `
${p('Most of the chemistry in labs and in living things happens in water. This chapter sorts it into three kinds of reaction, then measures it.', 'lead')}
<div class="two">${box('What happens', `${p('**9.1** Electrolytes: what dissolves as ions')}${p('**9.2** Precipitation')}${p('**9.3** Acids and bases')}${p('**9.4** Oxidation and reduction')}`)}${box('How much', `${p('**9.5** Molarity, dilution and pH')}${p('**9.6** Gravimetric analysis and titration')}`)}</div>
<div class="three">${box('White: take notes', '', '')}${box('Gold: vote on your phone', '', 'gold')}${box('Blue: live lab', '', 'blue')}</div>
${p('**You will need:** the polyatomic ions from Chapter 5 and mole ratios from Chapter 8.')}`,
  { notes: 'A long chapter: about three lectures. Students who cannot name the polyatomic ions on sight will struggle with net ionic equations, so a short quiz on Table 5.10 before 9.2 pays off.' });

vote('glow', 'Warm-up', 'A bulb is wired to two metal plates in a beaker. Which liquid makes it glow brightest?', { c: ['Pure water', 'Sugar water', 'Salt water', 'Rubbing alcohol'], a: 3, why: 'Dissolved salt is all ions, and moving ions carry the current. Sugar and alcohol stay as whole molecules; pure water has almost no ions.', notes: 'Many students pick pure water because tap water conducts. Tap water conducts only because of the dissolved minerals in it.' });

/* ---------------------------------------------------------------- 9.1 */
slide('electro', '9.1 General properties of aqueous solutions', 'Electrolytes: ions in solution', `
<div class="two l6040 mid"><figure>${svg(900, 400, 'Three beakers with conductivity testers. Left: a nonelectrolyte, whole molecules, bulb off. Middle: a weak electrolyte, mostly molecules and a few ions, bulb dim. Right: a strong electrolyte, all ions, bulb bright.', (() => { let h = ''; [['Nonelectrolyte', 0, 0, 8], ['Weak', 1, 2, 6], ['Strong', 2, 10, 0]].forEach(([l, g, ni, nm], i) => { const x = 40 + i * 290; h += `<circle cx="${x + 110}" cy="60" r="46" fill="${g === 2 ? C.gold : g === 1 ? '#F8E39A' : '#fff'}" stroke="${C.navy}" stroke-width="4"/>` + tx(x + 110, 67, g === 2 ? 'bright' : g === 1 ? 'dim' : 'off', 20, mid + ' ' + fat) + `<path d="M${x + 20} 150V330Q${x + 20} 350 ${x + 40} 350H${x + 180}Q${x + 200} 350 ${x + 200} 330V150" fill="${C.mist}" stroke="${C.navy}" stroke-width="5"/>`; for (let k = 0; k < ni; k++) h += `<circle cx="${x + 50 + (k % 4) * 40}" cy="${190 + Math.floor(k / 4) * 50}" r="14" fill="${k % 2 ? C.sky : C.gold}" stroke="${C.navy}" stroke-width="2"/>` + tx(x + 50 + (k % 4) * 40, 197 + Math.floor(k / 4) * 50, k % 2 ? '−' : '+', 22, mid + ' ' + fat); for (let k = 0; k < nm; k++) h += `<ellipse cx="${x + 50 + (k % 4) * 40}" cy="${(ni ? 290 : 200) + Math.floor(k / 4) * 50}" rx="16" ry="10" fill="#C3CCD8" stroke="${C.navy}" stroke-width="2"/>`; h += tx(x + 110, 390, l, 26, mid + ' ' + fat); }); return h; })())}</figure>
<div class="stack">${box('Electrolyte', p('Dissolves to give a solution that conducts electricity, because it contains ions.'))}${box('Two ways to make ions', `${p('**Dissociation:** an ionic compound separates into its ions.')}${p('**Ionization:** a molecular acid or base makes ions with water.')}`, 'gold')}</div></div>`,
  { notes: 'Pages 353 to 356, and Figure 9.1. The bulb’s brightness tracks the number of ions. Even an “insoluble” ionic compound is a strong electrolyte for the tiny amount that dissolves.' });

const fbox = (x, y, w, h2, s, c = C.mist) => `<rect x="${x}" y="${y}" width="${w}" height="${h2}" rx="14" fill="${c}" stroke="${C.navy}" stroke-width="3"/>` + tx(x + w / 2, y + h2 / 2 + 9, s, 24, mid + ' ' + fat);
slide('strong', '9.1 General properties of aqueous solutions', 'Strong, weak or nonelectrolyte?', `
<div class="two l6040 mid"><figure>${svg(900, 470, 'A flowchart. Is the compound ionic? Yes: strong electrolyte. If molecular: is it an acid, a base, or neither? An acid on the list of seven strong acids is a strong electrolyte; any other acid is weak. A base is weak. Neither: nonelectrolyte.', fbox(290, 10, 320, 60, 'Ionic or molecular?') + `<path d="M330 70L190 140M570 70L640 140" stroke="${C.ink}" stroke-width="4"/>` + tx(215, 105, 'ionic', 22, 'text-anchor="end"') + tx(625, 105, 'molecular', 22) + fbox(60, 140, 240, 60, 'Strong', C.gold) + fbox(480, 140, 320, 60, 'Acid, base or neither?') + `<path d="M540 200L360 270M640 200L640 270M760 200L800 380" stroke="${C.ink}" stroke-width="4"/>` + tx(430, 240, 'acid', 22, 'text-anchor="end"') + tx(655, 245, 'base', 22) + tx(800, 260, 'neither', 22) + fbox(220, 270, 260, 60, 'One of the 7?') + fbox(560, 270, 170, 60, 'Weak') + `<path d="M290 330L220 390M410 330L480 390" stroke="${C.ink}" stroke-width="4"/>` + tx(240, 365, 'yes', 22, 'text-anchor="end"') + tx(460, 365, 'no', 22) + fbox(110, 390, 200, 60, 'Strong', C.gold) + fbox(390, 390, 200, 60, 'Weak') + fbox(660, 390, 230, 60, 'Nonelectrolyte'))}</figure>
${table('The seven strong acids, Table 9.1', ['Acid', 'Name'], [['{HCl}', 'hydrochloric'], ['{HBr}', 'hydrobromic'], ['{HI}', 'hydroiodic'], ['{HNO3}', 'nitric'], ['{HClO3}', 'chloric'], ['{HClO4}', 'perchloric'], ['{H2SO4}', 'sulfuric, first H only']])}</div>`,
  { notes: 'Pages 354 to 357, Table 9.1 and Figure 9.2. Memorize the seven; every other acid is weak. Weak bases look like ammonia: nitrogen bonded to H or C, such as methylamine, CH3NH2. The double arrow for a weak acid means both directions happen at once, an equilibrium (Chapters 16 to 18).' });

live('lab-conduct', '9.1 General properties of aqueous solutions', 'Will the bulb light?', 'Predict bright, dim or off, then close the switch.', 'conduct', 'Ten solutes: four strong, three weak and three nonelectrolytes, including pure water. The particle view shows plus and minus ions or whole molecules. Ask for the flowchart step before each prediction.');

vote('acetic', '9.1 General properties of aqueous solutions', 'Acetic acid, HC2H3O2, gives vinegar its sour taste. What kind of electrolyte is it?', { c: ['Strong electrolyte', 'Weak electrolyte', 'Nonelectrolyte', 'It does not dissolve'], a: 2, why: 'It is an acid, but not one of the seven strong acids, so only a small fraction of its molecules ionize.', notes: 'Choice 1 tempts students who think every acid is strong. A sour taste says acid, not strong acid.' });

/* ---------------------------------------------------------------- 9.2 */
slide('solub', '9.2 Precipitation reactions', 'Solubility guidelines for ionic compounds', `
<div class="two">${table('Soluble compounds, Table 9.2', ['Soluble', 'Except with'], [['Group 1 cations, {NH4^+}', 'no exceptions'], ['nitrate, acetate, chlorate', 'no exceptions'], ['{Cl^−}, {Br^−}, {I^−}', '{Ag^+}, {Hg2^2+}, {Pb^2+}'], ['sulfate, {SO4^2−}', '{Ag^+}, {Hg2^2+}, {Pb^2+}, {Ca^2+}, {Sr^2+}, {Ba^2+}']])}
${table('Insoluble compounds, Table 9.3', ['Insoluble', 'Except with'], [['carbonate, phosphate, chromate, sulfide', 'Group 1 cations, {NH4^+}'], ['hydroxide, {OH^−}', 'Group 1 cations, {Ba^2+}']])}</div>
${p('A **precipitate** is an insoluble solid that separates from a solution. Water pulls an ionic solid apart only if it attracts the ions more strongly than they attract each other.')}`,
  { notes: 'Pages 359 and 360, Tables 9.2 and 9.3, and Figure 9.4 on hydration. The same three groups keep showing up in the exceptions: Group 1 and ammonium; Ag⁺, Hg₂²⁺ and Pb²⁺; and the heavier Group 2 ions. “Insoluble” really means very slightly soluble; books draw the line in slightly different places.' });

slide('neteq', '9.2 Precipitation reactions', 'Molecular, ionic and net ionic equations', `
${p('Hard water: calcium ions meet carbonate ions and limescale forms.', 'lead')}
${line('Molecular:', 'CaCl2(aq) + Na2CO3(aq) → CaCO3(s) + 2NaCl(aq)', 3.1)}
${line('Ionic:', 'Ca^2+(aq) + 2Cl^−(aq) + 2Na^+(aq) + CO3^2−(aq) → CaCO3(s) + 2Na^+(aq) + 2Cl^−(aq)', 2.7, 'step')}
${line('Net ionic:', 'Ca^2+(aq) + CO3^2−(aq) → CaCO3(s)', 3.4, 'step')}
<div class="three">${box('1. Swap partners', p('The cations trade anions. Balance the molecular equation.'))}${box('2. Split the strong electrolytes', p('Write soluble ionic compounds and strong acids as ions. Keep solids, gases, water and weak electrolytes whole.'))}${box('3. Cancel spectators', p('Here {Na^+} and {Cl^−} appear on both sides. If every ion cancels, there is no reaction.'), 'gold')}</div>`,
  { notes: 'Pages 361 to 363, and Worked Example 9.3. The environmental box on page 364 explains hard water and softening. A net ionic equation shows what actually happens: any soluble calcium salt with any soluble carbonate gives the same result.' });

live('lab-mix', '9.2 Precipitation reactions', 'Mix two solutions', 'Predict from the solubility guidelines, then mix and read all three equations.', 'mix', 'Thirty-five combinations: five nitrates with seven sodium or potassium salts. The lab follows the book’s guidelines exactly, so a few borderline cases, such as calcium chromate, count as insoluble although they dissolve somewhat in real life. AgOH stands for the brown silver oxide that really forms.');

vote('insol', '9.2 Precipitation reactions', 'Which of these compounds is insoluble in water?', { c: ['KBr', 'AgBr', 'NaNO3', '(NH4)2SO4'], a: 2, why: 'Bromides are soluble except with {Ag^+}, {Hg2^2+} and {Pb^2+}. The others have a Group 1 cation, ammonium or nitrate.', notes: 'Students who check only the anion pick KBr or AgBr at random. The cation is what decides here.' });

vote('spect', '9.2 Precipitation reactions', 'For Ba(NO3)2(aq) + K2SO4(aq) → BaSO4(s) + 2KNO3(aq), which ions are spectators?', { c: ['Ba^2+ and SO4^2−', 'K^+ and NO3^−', 'Ba^2+ and NO3^−', 'There are none'], a: 2, why: '{K^+} and {NO3^−} are in solution before and after. {Ba^2+} and {SO4^2−} leave as the solid: {Ba^2+ + SO4^2− → BaSO4}.', notes: 'Choice 1 lists the ions that react, the opposite of spectators.' });

/* ---------------------------------------------------------------- 9.3 */
slide('acids', '9.3 Acid–base reactions', 'Strong acids, strong bases, and Brønsted', `
<div class="two l4060 mid">${table('Table 9.4', ['Strong acids', 'Strong bases'], [['{HCl}, {HBr}, {HI}', '{LiOH}, {NaOH}, {KOH}'], ['{HNO3}, {HClO3}, {HClO4}', '{RbOH}, {CsOH}'], ['{H2SO4}', '{Ca(OH)2}, {Sr(OH)2}, {Ba(OH)2}']])}
<div class="stack">${box('Brønsted definitions', `${p('An **acid** donates a proton, {H^+}. A **base** accepts one.')}${big('HCN(aq) + H2O(l) ⇌ H3O^+(aq) + CN^−(aq)', 3)}${p('HCN donates; water accepts and becomes hydronium, {H3O^+}.')}`)}${box('More than one proton', p('{H2SO4} is diprotic, {H3PO4} triprotic; {Ba(OH)2} gives 2 {OH^−} per formula unit.'), 'gold')}</div></div>`,
  { notes: 'Pages 365 to 367, and Table 9.4. H⁺ and H₃O⁺ mean the same aqueous species. Of the Group 2 hydroxides only Ba(OH)₂ dissolves enough to be practical, which is why Table 9.3 lists it as the soluble exception. Hydrogen cyanide is a weak acid.' });

slide('neutral', '9.3 Acid–base reactions', 'Neutralization: acid + base → salt + water', `
<div class="two">${box('Strong acid with strong base', `${line('Molecular:', 'HClO4(aq) + NaOH(aq) → NaClO4(aq) + H2O(l)', 2.6)}${line('Net ionic:', 'H^+(aq) + OH^−(aq) → H2O(l)', 3)}${p('Every strong acid–strong base pair has this same net ionic equation.')}`)}
${box('Weak acid with strong base', `${line('Molecular:', 'HC2H3O2(aq) + NaOH(aq) → NaC2H3O2(aq) + H2O(l)', 2.6)}${line('Net ionic:', 'HC2H3O2(aq) + OH^−(aq) → C2H3O2^−(aq) + H2O(l)', 2.6)}${p('The weak acid stays whole: it is mostly molecules.')}`, 'gold')}</div>
${p('A **salt** is the ionic compound of the base’s cation and the acid’s anion. With stoichiometric amounts, nothing acidic or basic is left.')}`,
  { notes: 'Page 368, and Worked Example 9.4 on milk of magnesia. With ammonia as the base, no water appears in the molecular equation, because ammonia makes its hydroxide by taking a proton from water.' });

vote('bronsted', '9.3 Acid–base reactions', 'In CH3NH2(aq) + H2O(l) ⇌ CH3NH3^+(aq) + OH^−(aq), which species is the Brønsted acid?', { c: ['CH3NH2', 'H2O', 'CH3NH3^+', 'OH^−'], a: 2, why: 'Water donates a proton to methylamine and is left as {OH^−}. Methylamine accepts the proton: it is the base.', notes: 'Water can act as either an acid or a base. Here it is the acid; with HCN on the previous slide it was the base.' });

/* ---------------------------------------------------------------- 9.4 */
slide('redox', '9.4 Oxidation–reduction reactions', 'Redox: electrons move from one reactant to another', `
${big('Mg(s) + Cu^2+(aq) → Mg^2+(aq) + Cu(s)', 4.4)}
<div class="two">${box('Two half-reactions', `${line('Oxidation:', 'Mg(s) → Mg^2+(aq) + 2e^−', 3)}${line('Reduction:', 'Cu^2+(aq) + 2e^− → Cu(s)', 3)}${p('They happen together: the electrons one loses, the other gains.')}`)}
${box('Who does what', `${p('**Oxidation** is loss of electrons; **reduction** is gain.')}${p('{Mg} is the **reducing agent**: it gives the electrons.')}${p('{Cu^2+} is the **oxidizing agent**: it takes them.')}`, 'gold')}</div>`,
  { notes: 'Pages 370 and 371, and Figure 9.6, which shows zinc in copper(II) sulfate. A memory aid: OIL RIG, oxidation is loss, reduction is gain. The agent is named for what it does to the other reactant.' });

slide('oxnum', '9.4 Oxidation–reduction reactions', 'Oxidation numbers: a way to keep track', `
<div class="two l4060 mid"><div class="stack">${box('Two rules', `${p('**1.** An element alone has oxidation number 0.')}${p('**2.** The numbers add up to the charge: 0 for a compound.')}`)}
${table('Reliable values, highest priority first, Table 9.5', ['Element', 'Oxidation number'], [['F', '−1'], ['Group 1, Group 2', '+1, +2'], ['H', '+1 (−1 with a metal)'], ['O', '−2 (not always)'], ['Group 17', '−1 (not always)']])}</div>
<figure>${svg(820, 380, 'Circle and box method for potassium dichromate, K 2, C R 2, O 7. Potassium: oxidation number plus 1, two atoms contribute plus 2. Oxygen: minus 2, seven atoms contribute minus 14. Chromium must contribute plus 12, so each chromium is plus 6.', tx(410, 80, 'K2Cr2O7', 64, mid + ' ' + fat) + [['K', '+1', '+2', 180], ['Cr', '+6', '+12', 410], ['O', '−2', '−14', 640]].map(([e, a, b, x]) => tx(x, 150, e, 30, mid + ' ' + fat) + `<circle cx="${x}" cy="215" r="44" fill="#fff" stroke="${C.navy}" stroke-width="4"/>` + tx(x, 227, a, 32, mid + ' ' + fat) + `<rect x="${x - 55}" y="280" width="110" height="70" rx="10" fill="${C.mist}" stroke="${C.navy}" stroke-width="4"/>` + tx(x, 327, b, 32, mid + ' ' + fat)).join('') + tx(410, 375, '+2 + 12 − 14 = 0', 26, mid + ' ' + fat))}</figure></div>`,
  { notes: 'Pages 371 to 374, Table 9.5, and Worked Example 9.5. Circles hold oxidation numbers, boxes hold each element’s total contribution. Fill in the most reliable element first and solve for the last one. An increase in oxidation number is oxidation; a decrease is reduction.' });

live('lab-oxnum', '9.4 Oxidation–reduction reactions', 'Circle and box', 'Set each oxidation number until the boxes add up to the charge.', 'oxnum', 'Ten formulas, from ammonium to dichromate. Sodium peroxide and formaldehyde are the surprises: O is −1 in a peroxide, and carbon can be 0 in a compound. The lab spots answers whose sum works but whose numbers do not.');

slide('activity', '9.4 Oxidation–reduction reactions', 'The activity series predicts displacement', `
<div class="two l4060 mid">${table('Part of the activity series, Table 9.6, easiest to oxidize first', ['Metal', 'Oxidation'], [['Li, K, Ba, Ca, Na', 'the active metals'], ['{Mg}', '{Mg → Mg^2+ + 2e^−}'], ['{Al}', '{Al → Al^3+ + 3e^−}'], ['{Zn}', '{Zn → Zn^2+ + 2e^−}'], ['{Fe}', '{Fe → Fe^2+ + 2e^−}'], ['{Pb}', '{Pb → Pb^2+ + 2e^−}'], ['{H2}', '{H2 → 2H^+ + 2e^−}'], ['{Cu}', '{Cu → Cu^2+ + 2e^−}'], ['{Ag}, Hg, Pt, Au', 'the noble metals']])}
<div class="stack">${box('The rule', p('A metal is oxidized by the ions of any element **below** it in the series.'))}${box('Hydrogen displacement', p('Metals above hydrogen dissolve in acid and release {H2} gas.'), 'gold')}${p('Copper is below zinc, so {Cu} in a {Zn^2+} solution does nothing.')}</div></div>`,
  { notes: 'Pages 374 and 375, and Table 9.6, which also lists Mn, Cr, Cd, Co, Ni, Sn, Hg, Pd and Pt. The active metals are never found free in nature; the noble metals at the bottom are the ones used for jewelry and coins.' });

live('lab-activity', '9.4 Oxidation–reduction reactions', 'Dip a metal into a solution', 'Find both in the series, predict, then dip the strip.', 'activity', 'Seven metals and eight solutions. A reaction grows a coating of the displaced metal, or hydrogen bubbles in acid; copper turns a silver nitrate solution blue as copper(II) ions form. The balanced net ionic equation appears afterward.');

slide('balredox', '9.4 Oxidation–reduction reactions', 'Balancing redox equations: count electrons too', `
${big('Al(s) + Cu^2+(aq) → Al^3+(aq) + Cu(s)', 3.8)}
${p('Atoms balance, but charge does not: +2 on the left, +3 on the right.', 'lead')}
<div class="two">${box('Make the electrons match', `${line('× 2:', 'Al(s) → Al^3+(aq) + 3e^−', 2.8)}${line('× 3:', 'Cu^2+(aq) + 2e^− → Cu(s)', 2.8, 'step')}${p('6 electrons lost, 6 gained.', 'step')}`)}
<div class="box gold step"><h3>Add, and the electrons cancel</h3>${big('2Al(s) + 3Cu^2+(aq) → 2Al^3+(aq) + 3Cu(s)', 3)}${p('Charge: +6 on each side.')}</div></div>`,
  { notes: 'Page 376, and Worked Examples 9.6 and 9.7. This is the half-reaction method; Chapter 19 extends it to reactions that need water, H⁺ or OH⁻ to balance. Electrons never appear in the final equation.' });

vote('agent', '9.4 Oxidation–reduction reactions', 'In Mg(s) + 2Ag^+(aq) → Mg^2+(aq) + 2Ag(s), what is the oxidizing agent?', { c: ['Mg', 'Ag^+', 'Mg^2+', 'Ag'], a: 2, why: '{Ag^+} takes electrons from magnesium, so it oxidizes magnesium and is itself reduced to silver.', notes: 'Choice 1 confuses the substance oxidized with the oxidizing agent. The oxidizing agent is the one that gets reduced.' });

slide('other', '9.4 Oxidation–reduction reactions', 'Many familiar reactions are redox', `
<div class="two">${box('Combination', `${big('2Al(s) + 3Br2(l) → 2AlBr3(s)', 2.8)}${p('Al: 0 → +3. Br: 0 → −1.')}`)}${box('Decomposition', `${big('2HgO(s) → 2Hg(l) + O2(g)', 2.8)}${p('Hg: +2 → 0. O: −2 → 0.')}`)}</div>
<div class="two">${box('Combustion', `${big('C2H5OH + 3O2 → 2CO2 + 3H2O', 2.8)}${p('C: −2 → +4. O: 0 → −2. Every combustion is a redox reaction.')}`)}${box('Disproportionation', `${big('Cl2 + 2OH^− → Cl^− + ClO^− + H2O', 2.8)}${p('One element goes both ways: Cl 0 → −1 and 0 → +1. This makes bleach.')}`, 'gold')}</div>`,
  { notes: 'Pages 378 to 380, Figures 9.7 and 9.8. In ethanol the average oxidation number of carbon is −2. The book’s disproportionation example is hydrogen peroxide decomposing, where O goes from −1 to −2 and to 0. Precipitation and acid–base reactions are not redox: no oxidation numbers change.' });

vote('notredox', '9.4 Oxidation–reduction reactions', 'Which of these is NOT a redox reaction?', { c: ['2Al + 3Br2 → 2AlBr3', 'Zn + 2H^+ → Zn^2+ + H2', 'AgNO3 + NaBr → AgBr + NaNO3', '2H2 + O2 → 2H2O'], a: 3, why: 'In the precipitation, every element keeps its oxidation number: Ag +1, Br −1, Na +1, N +5, O −2.', notes: 'Choice 4 is a combination and a combustion; both are redox.' });

/* ---------------------------------------------------------------- 9.5 */
slide('molarity', '9.5 Concentration of solutions', 'Molarity: moles per liter of solution', `
<div class="two l4060 mid"><div class="stack">${box('Equation 9.1', big('M = mol solute ÷ L solution', 3.6))}${p('Rearranged: {mol = M × L} and {L = mol ÷ M}. Molarity counts liters of **solution**, not of water.')}${p('To make one, dissolve the solid in a volumetric flask, then fill to the mark.')}</div>
<div class="stack">${box('Grams of NaCl for 250.0 mL of 0.150 M', work('q-nacl', [{ t: '0.2500', u: 'L', x: 1 }, '×', F([['0.150', 'mol NaCl', 1]], [['1', 'L', 1]]), '×', F([['58.44', 'g NaCl']], [['1', 'mol NaCl', 1]]), { ans: '2.19 g NaCl' }], 'Liters and moles of sodium chloride cancel.', 'sm'))}${box('Molarity of 5.00 g KCl in 200.0 mL', work('q-kcl', [F([['5.00 g KCl ÷ 74.55 g/mol']], [['0.2000 L']]), { ans: '0.335 M KCl' }], '0.06707 mol in 0.2000 L.', 'sm'), 'gold')}</div></div>`,
  { notes: 'Pages 381 to 385, Equation 9.1, Worked Example 9.8 and Figure 9.10. Molarity is also millimoles per milliliter, which saves a step in titrations.' });

slide('dilution', '9.5 Concentration of solutions', 'Dilution: same moles, more volume', `
<div class="two l4060 mid"><div class="stack">${box('Equation 9.4', big('M_c × mL_c = M_d × mL_d', 3.6))}${p('Moles of solute before = moles after (Equation 9.2). Only the volume changes.')}${box('Safety', p('Add concentrated acid to water, never water to acid.'), 'gold')}</div>
<div class="stack">${box('How much 6.00 M NaOH for 500.0 mL of 0.300 M?', work('q-dil', [F([['0.300 M × 500.0 mL']], [['6.00 M']]), { ans: '25.0 mL' }], 'Measure 25.0 mL of the stock and dilute to 500.0 mL.', 'sm'))}
<figure>${svg(820, 220, 'A serial dilution: four flasks, each made by diluting 10.00 milliliters of the one before to 100.00 milliliters. The concentrations are 0.200, 0.0200, 0.00200 and 0.000200 molar, and the color fades each time.', [['0.200 M', .95], ['2.00 × 10^−2 M', .45], ['2.00 × 10^−3 M', .18], ['2.00 × 10^−4 M', .06]].map(([l, a], i) => { const x = 110 + i * 200; return `<path d="M${x - 14} 30V80L${x - 70} 160H${x + 70}L${x + 14} 80V30" fill="rgba(124,58,160,${a})" stroke="${C.navy}" stroke-width="4"/>` + tx(x, 200, l, 22, mid + ' ' + fat) + (i < 3 ? arrow(x + 70, 110, x + 130) : ''); }).join(''))}</figure></div></div>`,
  { notes: 'Pages 383 to 387, Equations 9.2 to 9.4, Worked Examples 9.9 and 9.10, and Figure 9.12 on serial dilution. Serial dilutions make the standards for the visible spectrophotometry box on page 388.' });

live('lab-dilute', '9.5 Concentration of solutions', 'Make a dilution', 'Choose the flask and the volume of stock, then check.', 'dilute', 'Four targets from a 0.500 M copper(II) sulfate stock. The flask’s color fades with concentration. Answers: 10.00, 62.50, 20.00 and 12.50 mL of stock. Students who pick the wrong flask get the right concentration only by accident.');

slide('ph', '9.5 Concentration of solutions', 'The pH scale', `
<div class="two l4060 mid"><div class="stack">${box('Equations 9.5 and 9.6', `${big('pH = −log[H3O^+]', 3.4)}${big('[H3O^+] = 10^−pH', 3.4)}`)}${p('At 25 °C, pure water is pH 7.00. Below 7 is acidic, above 7 is basic. Each unit is a factor of 10.')}</div>
<div class="stack">${box('[{H3O^+}] = {2.5 × 10^−4 M}', work('q-ph', [{ t: '−log(2.5 × 10^−4)' }, { ans: '3.60' }], 'Two significant figures give two decimal places.', 'sm'))}${box('pH = 9.30', work('q-h', [{ t: '10^−9.30' }, { ans: '5.0 × 10^−10 M' }], 'Two decimal places give two significant figures.', 'sm'), 'gold')}${p('In a pH, only the digits after the decimal point are significant.')}</div></div>`,
  { notes: 'Pages 390 to 392, Tables 9.7 and 9.8, and Worked Examples 9.11 and 9.12. The benchmark table is a sanity check: 2.5 × 10⁻⁴ M lies between 10⁻⁴ and 10⁻³ M, so the pH must lie between 3 and 4.' });

live('lab-ph', '9.5 Concentration of solutions', 'Explore the pH scale', 'Move A and B, or jump to a common fluid, and compare their hydronium.', 'phscale', 'Typical values from Table 9.8 are marked on the scale. The point is the factor of 10 per pH unit: lemon juice at pH 2 has a hundred thousand times the H₃O⁺ of pure water.');

slide('ions', '9.5 Concentration of solutions', 'Concentrations of the ions', `
<div class="two">${box('0.120 M potassium phosphate', `${big('K3PO4(s) → 3K^+(aq) + PO4^3−(aq)', 3)}${p('[{K^+}] = 3 × 0.120 M = **0.360 M**; [{PO4^3−}] = **0.120 M**.')}`)}${box('0.40 M magnesium chloride', `${big('MgCl2(s) → Mg^2+(aq) + 2Cl^−(aq)', 3)}${p('[{Mg^2+}] = **0.40 M**; [{Cl^−}] = **0.80 M**.')}`, 'gold')}</div>
${p('Square brackets mean “the concentration of.” Multiply the compound’s molarity by each ion’s subscript.')}`,
  { notes: 'Pages 392 and 393, and Worked Example 9.13. An ion’s concentration is never less than that of the compound it came from. Total particles matter later for colligative properties in Chapter 13.' });

vote('molar', '9.5 Concentration of solutions', 'How many moles of NaOH are in 250. mL of 0.400 M NaOH?', { c: ['0.100 mol', '1.60 mol', '100 mol', '0.0100 mol'], a: 1, why: '0.250 L × 0.400 mol/L = 0.100 mol.', notes: 'Choice 3 forgets to change milliliters to liters. Choice 2 divides instead of multiplying.' });

vote('phcmp', '9.5 Concentration of solutions', 'Solution A has pH 3.0 and solution B has pH 5.0. How do their hydronium concentrations compare?', { c: ['A has 2 times as much', 'A has 100 times as much', 'B has 100 times as much', 'They are about the same'], a: 2, why: 'Two pH units is a factor of 10 × 10 = 100, and the lower pH has more {H3O^+}.', notes: 'Choice 1 treats pH as a linear scale. Choice 3 has the direction backward.' });

/* ---------------------------------------------------------------- 9.6 */
slide('gravi', '9.6 Aqueous reactions and chemical analysis', 'Gravimetric analysis: weigh a precipitate', `
${p('A 0.5000 g sample sold as potassium chloride is dissolved and treated with excess {AgNO3}. The dried {AgCl} weighs 0.9408 g. Is it pure KCl?', 'lead')}
<div class="two">${box('Chlorine in the precipitate', work('q-gr', [{ t: '0.9408', u: 'g AgCl', x: 1 }, '×', F([['35.45', 'g Cl']], [['143.35', 'g AgCl', 1]]), { ans: '0.2327 g Cl' }], 'Grams of silver chloride cancel.', 'sm'))}${box('Percent chlorine in the sample', work('q-pc', [F([['0.2327 g Cl']], [['0.5000 g sample']]), '× 100%', { ans: '46.53% Cl' }], 'The sample is 46.53 percent chlorine.', 'sm'))}</div>
<div class="box gold step">${p('Pure KCl is 47.55% Cl, so the sample is about **97.9% KCl**, if the impurity holds no chloride.')}</div>`,
  { notes: 'Pages 394 to 396, and Worked Example 9.14. Every chloride ion ends up in the AgCl, so silver nitrate must be in excess. Gravimetric analysis is accurate because masses are, but it works only when the precipitate is truly insoluble.' });

slide('titrate', '9.6 Aqueous reactions and chemical analysis', 'Acid–base titration', `
<div class="two l4060 mid"><figure>${svg(520, 560, 'A burette clamped above a flask. The burette holds a standard base solution; the flask holds the acid and an indicator.', `<rect x="230" y="20" width="50" height="330" rx="6" fill="#EAF3FB" stroke="${C.navy}" stroke-width="4"/>` + [0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M230 ${50 + i * 45}H250" stroke="${C.navy}" stroke-width="2"/>`).join('') + `<path d="M248 350V400H262V350" fill="#fff" stroke="${C.navy}" stroke-width="3"/><path d="M230 430L140 540H370L280 430V410H230Z" fill="rgba(226,77,160,.3)" stroke="${C.navy}" stroke-width="4"/>` + tx(320, 120, 'standard base', 22, fat) + tx(320, 150, 'in a burette', 22) + tx(380, 500, 'acid +', 22, fat) + tx(380, 530, 'indicator', 22))}</figure>
<div class="stack">${box('Titration', p('A **standard solution** of known concentration is added until the reaction is just complete.'))}${box('Equivalence point and endpoint', p('At the **equivalence point**, mol {H^+} = mol {OH^−}. The **endpoint** is the indicator’s color change, which marks it: phenolphthalein turns pink.'))}${box('Watch the ratio', p('{H2SO4} needs 2 {NaOH}; {Ba(OH)2} neutralizes 2 {HCl}.'), 'gold')}</div></div>`,
  { notes: 'Pages 396 to 398, Figure 9.14, and Worked Example 9.15. Sodium hydroxide solutions are standardized against KHP, potassium hydrogen phthalate, a pure monoprotic acid, because NaOH absorbs carbon dioxide from the air.' });

live('lab-titrate', '9.6 Aqueous reactions and chemical analysis', 'Run a titration', 'Add base quickly at first, then drop by drop until the pink stays.', 'titrate', 'Three acids at a random concentration each time: hydrochloric, sulfuric and diluted vinegar. Overshooting is shown honestly, with the size of the error. Sulfuric acid needs twice the base, which catches students who forget the 2:1 ratio.');

slide('titwork', '9.6 Aqueous reactions and chemical analysis', 'Worked example: a diprotic acid', `
${p('28.40 mL of 0.1050 M NaOH neutralizes 20.00 mL of sulfuric acid. What is the molarity of the acid?', 'lead')}
${big('H2SO4(aq) + 2NaOH(aq) → Na2SO4(aq) + 2H2O(l)', 3.4)}
${box('Millimoles, then molarity', work('q-tw', [{ t: '28.40', u: 'mL', x: 1 }, '×', F([['0.1050', 'mmol NaOH', 1]], [['1', 'mL', 1]]), '×', F([['1', 'mmol H2SO4']], [['2', 'mmol NaOH', 1]]), { ans: '1.491 mmol H2SO4' }], 'Milliliters and millimoles of NaOH cancel.', 'sm'))}
<p class="step" style="font-size:3.2rem"><b>${N('1.491 mmol ÷ 20.00 mL = 0.07455 M H2SO4')}</b></p>`,
  { notes: 'Pages 398 and 399, and Worked Examples 9.16 and 9.17. Molarity times milliliters gives millimoles, which avoids converting to liters twice. Worked Example 9.17 runs the same idea backward to find an unknown acid’s molar mass.' });

vote('titr', '9.6 Aqueous reactions and chemical analysis', 'Titrating 25.00 mL of HCl takes 20.00 mL of 0.100 M NaOH. What is the concentration of the HCl?', { c: ['0.0800 M', '0.125 M', '0.100 M', '0.0500 M'], a: 1, why: '20.00 mL × 0.100 M = 2.00 mmol {NaOH} = 2.00 mmol {HCl}, and 2.00 mmol ÷ 25.00 mL = 0.0800 M.', notes: 'Choice 2 divides the volumes the wrong way up. A quick check: less base than acid by volume means the acid is less concentrated than the base.' });

/* ---------------------------------------------------------------- close */
live('lab-kinds', 'Review', 'Sort electrolytes and reactions', 'Talk it over with a neighbor, then call out the bin together.', 'sort', 'Two rounds: strong, weak or nonelectrolyte; then precipitation, acid–base or redox. Phosphoric acid fools people because it has three hydrogens; ammonium chloride because it has no metal.', 'data-deck="kinds9"');

live('showdown', 'Review', 'Chapter 9 showdown', 'Split the room into Team Blue and Team Gold. Everyone writes an answer before anyone speaks.', 'showdown', 'Twenty questions, four from each category. Scores survive a page refresh. Call on a random student for the team answer. If a team misses, the other team can steal.', 'data-set="ch9"');

slide('wrap', 'Review', 'What to take home', `
<div class="two l4060"><div class="stack">${box('The ideas', `${p('**Electrolytes:** ionic and strong acids are strong; other acids and bases weak.')}${p('**Precipitation:** swap partners, check solubility, cancel spectators.')}${p('**Redox:** follow oxidation numbers; use the activity series.')}${p('**Molarity:** {mol = M × L}; dilution keeps moles.')}`)}
<div class="box blue">${p('**Exit question:** write the net ionic equation for mixing lead(II) nitrate and potassium chromate.')}</div></div>
<div class="stack">${table('Practice in Burdge and Overby, Chapter 9, with page numbers', ['Skill', 'Worked Examples', 'Section Review'], [['Electrolytes', '9.1 (357)', '9.1 (358)'], ['Precipitation', '9.2 (361), 9.3 (363)', '9.2 (364)'], ['Acids and bases', '9.4 (368)', '9.3 (369)'], ['Redox', '9.5 to 9.7 (373 to 377)', '9.4 (380)'], ['Concentration, pH', '9.8 to 9.13 (382 to 393)', '9.5 (394)'], ['Analysis, titration', '9.14 to 9.17 (395 to 399)', '9.6 (400)']])}</div></div>`,
  { notes: 'Exit answer: Pb²⁺(aq) + CrO₄²⁻(aq) → PbCrO₄(s), a yellow solid; potassium and nitrate are spectators. This is the old chrome yellow pigment.' });

module.exports = {
  title: 'Chapter 9: Chemical Reactions in Aqueous Solutions', S, POLLS, hand, bolt, scripts: ['math', 'qrcode', 'live', 'elements', 'labs', 'labs9', 'deck'],
  about: 'Interactive lecture slides for General Chemistry I, Chapter 9: electrolytes, precipitation reactions and net ionic equations, acids and bases, oxidation–reduction, molarity, dilution, pH, gravimetric analysis and titration.'
};
