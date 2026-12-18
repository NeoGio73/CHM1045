// Chapter 4 content. To rebuild the pages after an edit: node lectures/source/build.js
const { M, N, EQ, OB, esc, C, t, wide, p, pts, steps, box, svg, tx, table, cut, cutInline, hand, bolt, S, POLLS, slide, live, vote } = require('./kit.js')('moseley ex-se ex-radius ex-pull ex-ion ex-iso iondef');
const mid = 'text-anchor="middle"', fat = 'font-weight="800"';
const tk = ([t, u, x]) => ({ t, u, x }), F = (n, d) => ({ n: n.map(tk), d: d.map(tk) });
const work = (id, parts, say, cls = '') => EQ(parts, { step: 1, id, cls: ('wait ' + cls).trim() }).replace('<span class="ans', cutInline(id, say) + '<span class="ans');
const big = (s, z = 4.4) => `<p style="font-size:${z}rem;font-weight:700;color:${C.blue}">${N(s)}</p>`;
/* a picture of orbital boxes. g: [label, boxes, options] */
const boxes = (g, o = {}) => { const r = OB.row(10, 6, g, 64, o.gap || 40), w = Math.max(o.w || 0, r.w + 20); return svg(w, 112, (o.pre || '') + g.map(([l, b]) => OB.say(l.replace(/\^\d+/, ''), b)).join(' '), r.svg); };
const orb = (Z, o) => boxes(OB.outer(Z).map(([s, n]) => [s + '^' + n, OB.boxes(s, n)]), o);

/* ---------------------------------------------------------------- opening */
S.push({ id: 'cover', kind: 'cover', title: 'Periodic Trends of the Elements', notes: 'The circles are the main group atoms, drawn to one scale and added in order of atomic number. The motion lasts under five seconds. Ask two questions and take guesses: what happens to size along a row, and down a column? Gold marks the noble gases. By the end, students can explain both answers.',
  body: `<div class="art" data-lab="cover4"><canvas role="img" aria-label="Circles for 42 main group atoms, drawn to one scale and set out like the periodic table. They shrink from left to right and grow from top to bottom." style="width:100%;height:100%;object-fit:cover"></canvas></div><button type="button" class="motion">Play motion</button><div class="ttl" style="max-width:96rem"><h1 id="h-cover" tabindex="-1">Periodic Trends <br>of the Elements</h1><p>Chapter 4 of Burdge and Overby, <br><i>Chemistry: Atoms First</i></p><p><b>General Chemistry I, Prof. John Picione</b><br>Seminole State College of Florida</p><p class="fine">Instructor’s own course material, not an official college publication.</p></div>` });

slide('how', 'Welcome', 'One table, two questions', `
${p('Chapter 3 gave electrons their addresses. Fill them in order, and the periodic table builds itself.', 'lead')}
<div class="two">${box('Why is the table that shape?', `${p('**4.1** Development of the periodic table')}${p('**4.2** Electron configurations')}${p('**4.3** Configurations and the modern table')}`)}${box('What can it predict?', `${p('**4.4** Effective nuclear charge')}${p('**4.5** Size, ionization energy, electron affinity')}${p('**4.6** Electron configurations of ions')}${p('**4.7** Ionic radius')}`)}</div>
<div class="three">${box('White: take notes', '', '')}${box('Gold: vote', '', 'gold')}${box('Blue: live lab', '', 'blue')}</div>
${p('**One idea to carry through:** opposite charges attract, more strongly when the charges are larger and closer.')}`,
  { notes: 'Two lectures of material, roughly: Sections 4.1 to 4.3 explain the shape of the table, and 4.4 to 4.7 use it. The one idea at the bottom is Coulomb’s law, which the book writes as Equation 4.2 on page 139. Everything after Section 4.4 is an application of it.' });

vote('group', 'Warm-up', 'Which element should behave most like calcium?', { c: ['Potassium', 'Scandium', 'Strontium', 'Argon'], a: 3, why: 'Strontium is in the same group, one row down. Sharing a column matters more than being next-door neighbors.', notes: 'Choices 1 and 2 are calcium’s neighbors in the row. This likeness has real consequences: the last topic of the chapter is what happens when bones take up strontium in place of calcium.' });

/* ---------------------------------------------------------------- 4.1 */
slide('mendeleev', '4.1 Development of the periodic table', 'Mendeleev left gaps on purpose', `
<div class="two l4060 mid"><div class="stack">${box('Dmitri Mendeleev, 1869', `${p('About 65 elements were known. He put them in order of atomic mass, and similar elements came around again and again: they were **periodic**.')}${p('Where nothing fit, he left a space and predicted what would fill it.')}`)}
${box('', p('He trusted behavior over the numbers. That is why his table lasted.'), 'gold')}</div>
${table('The element under silicon', ['Property', 'Predicted, 1871', 'Germanium, 1886'], [['Atomic mass', '72', '72.6'], ['Density', '{5.5 g/cm^3}', '{5.32 g/cm^3}'], ['Color', 'Gray', 'Gray'], ['Boiling point of its chloride', 'Under {100 °C}', '{86.5 °C}']], { reveal: 2 })}</div>
${p('Gallium (1875) and scandium (1879) filled two more of his gaps.')}`,
  { notes: 'Pages 114 and 115. The book tells the gallium story; germanium is used here so that students see a second case. Show the prediction column first, then uncover the real values one at a time. Mendeleev called the missing element eka-silicon. He worked by comparing the neighbors, which is what the next lab does.' });

live('lab-gap', '4.1 Development of the periodic table', 'Play Mendeleev: predict a missing element', 'You know its neighbors above and below. What would you write in the gap?', 'gap', 'Take a guess from the room, set the slider, then reveal. Averaging the two neighbors works well for atomic mass and surprisingly well for the rest. Order that works: germanium mass and density, then gallium, then the boiling point of bromine. Reference densities are for room temperature.');

slide('moseley', '4.1 Development of the periodic table', 'Two pairs refused to line up', `
<div class="two mid">${table('Order by mass puts these the wrong way around', ['Pair', 'Atomic mass', 'Protons'], [['Argon, Ar', '39.95 amu', '18'], ['Potassium, K', '39.10 amu', '19'], { c: ['Tellurium, Te', '127.6 amu', '52'], hi: 1 }, { c: ['Iodine, I', '126.9 amu', '53'], hi: 1 }], { reveal: 2 })}
<div class="stack">${box('Mendeleev', p('He put tellurium and iodine where their behavior belonged, and blamed the masses.'))}${box('Henry Moseley, 1913', p('X rays from each element gave its true place in line: the **atomic number**.'))}</div></div>
<div class="box gold step">${p('**Periodic law:** put the elements in order of **atomic number**, and their properties repeat.')}</div>`,
  { notes: 'Page 115. Let students find the problem before you uncover the protons: by mass, argon would sit under sodium. Cobalt and nickel are a third pair: 58.93 and 58.69 amu. Moseley was killed at Gallipoli in 1915.' });

vote('next', '4.1 Development of the periodic table', 'Suppose a laboratory makes element 119. Which element should it resemble most?', { c: ['Radon', 'Francium', 'Radium', 'Astatine'], a: 2, why: 'Element 118 ends period 7, so 119 would start period 8, in Group 1, right under francium.', notes: 'Ask students to point to the empty place first. Teams in Japan and Russia have been trying to make element 119, so check for news before class. Follow up: where would element 120 go? Group 2, under radium.' });

/* ---------------------------------------------------------------- 4.2 */
slide('split', '4.2 Electron configurations', 'More than one electron changes the ladder', `
<div class="two l6040 mid"><figure>${(() => {
    const lev = [['1s', 0, 1, 470], ['2s', 0, 1, 378], ['2p', 1, 3, 330], ['3s', 0, 1, 252], ['3p', 1, 3, 204], ['4s', 0, 1, 140], ['3d', 2, 5, 96], ['4p', 1, 3, 36]], X = [120, 290, 590], col = [C.gold, '#BBD9F3', '#fff'];
    return svg(1000, 530, 'Energy diagram for an atom with many electrons. From the lowest energy up: 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p. The 4s orbital lies just below the five 3d orbitals.', `<path d="M50 510V30" stroke="${C.navy}" stroke-width="6"/><path d="M50 14l-14 28h28z" fill="${C.navy}"/><text transform="translate(30 270) rotate(-90)" text-anchor="middle" font-size="30" font-weight="700" fill="${C.ink}">Energy</text>${lev.map(([n, c, k, y]) => Array.from({ length: k }, (_, i) => `<rect x="${X[c] + i * 66}" y="${y}" width="58" height="40" rx="6" fill="${col[c]}" stroke="${C.navy}" stroke-width="4"/>`).join('') + tx(X[c] - 14, y + 30, n, 30, 'text-anchor="end" ' + fat)).join('')}`);
  })()}</figure>
<div class="stack">${box('Hydrogen: one electron', p('Only n matters. 3s, 3p and 3d are equal.'))}${box('Every other atom', p('Electrons repel, and the levels **split**. Within a shell, s is lowest, then p, then d.'))}${box('The twist', `${big('4s is below 3d')}`, 'gold')}</div></div>
${p('Orbitals with the same energy, like the three 2p orbitals, are called **degenerate**.')}`,
  { notes: 'Pages 117 and 118, Figure 4.2. Remind students of the hydrogen picture from the end of Chapter 3, where every box in a shell was at the same height. The spacing is not to scale; the order is what counts. Evidence for 4s before 3d: potassium behaves like sodium, not like a d-block metal (page 122).' });

slide('rules', '4.2 Electron configurations', 'Three rules for seating electrons', `
<div class="three">${[['1', 'Aufbau principle', 'Fill the lowest energy first.', 'Lithium: the third electron goes into 2s.', boxes([['1s^2', [2]], ['2s^1', [1]]], { w: 240 })], ['2', 'Pauli exclusion principle', 'Two electrons at most in one orbital, with **opposite spins**.', 'No two electrons share all four quantum numbers.', boxes([['1s^2', [2]]], { w: 240 })], ['3', 'Hund’s rule', 'Among equal orbitals, one electron each before any pair.', 'Nitrogen: three 2p electrons, three boxes.', boxes([['2p^3', [1, 1, 1]]], { w: 240 })]].map(([n, h, a, b, f]) => `<div class="box">${`<h3>${n}. ${h}</h3>`}${p(a)}<figure style="width:100%">${f}</figure>${p(b)}</div>`).join('')}</div>
<div class="box gold step">${p('**Think of a bus.** Front seats fill first. Two people to a seat at most. And nobody sits next to a stranger while a seat is empty.')}</div>
${p('An **electron configuration** lists the result: {1s^2 2s^2 2p^3}. Read it “one s two, two s two, two p three.”')}`,
  { notes: 'Pages 118 to 121. Aufbau is German for building up. The small raised number counts electrons; it is not an exponent, so do not say "squared". The bus comparison covers all three rules, and students can retell it on an exam.' });

live('lab-fill', '4.2 Electron configurations', 'Build an atom, one electron at a time', 'Everyone draws the boxes on paper first. Then one row at a time calls out the next electron.', 'fill', 'Ten atoms in rising order of difficulty: N, Mg, Si, S, K, Ti, Fe, Se, then chromium and copper, which break the rules. Check names the rule that was broken instead of only saying wrong. For Cr and Cu, let the class build what the rules predict and press Check. The next slides explain why they fail. Boxes also work with Tab and Enter.');

slide('order', '4.2 Electron configurations', 'Read the filling order from the table', `
<div class="two l6040">${table('One row of the table at a time, left to right', ['Period', 'Subshells, in order', 'Elements'], [['1', '1s', '2'], ['2', '2s, 2p', '2 + 6 = 8'], ['3', '3s, 3p', '2 + 6 = 8'], { c: ['4', '4s, **3d**, 4p', '2 + 10 + 6 = 18'], hi: 1 }, { c: ['5', '5s, **4d**, 5p', '2 + 10 + 6 = 18'], hi: 1 }, ['6', '6s, **4f**, **5d**, 6p', '2 + 14 + 10 + 6 = 32'], ['7', '7s, **5f**, **6d**, 7p', '2 + 14 + 10 + 6 = 32']], { reveal: 2 })}
<div class="stack">${box('How many fit?', table('Electrons in each kind of subshell', ['Subshell', 'Orbitals', 'Electrons'], [['s', '1', '2'], ['p', '3', '6'], ['d', '5', '10'], ['f', '7', '14']], { hide: 1 }))}
${box('', p('d runs **one** behind the period. f runs **two** behind.'), 'gold')}</div></div>`,
  { notes: 'The book’s Figure 4.4 (page 121) uses the diagonal-arrow chart. Reading the order from the periodic table gives the same answer, and students have a table on every exam. Ask: why does period 4 have 18 elements and not 8? Because the 3d orbitals fill there.' });

slide('ex-si', '4.2 Electron configurations', 'Worked problem: silicon', `
${p('Write the electron configuration of silicon (Z = 14) and draw its orbital diagram.', 'lead')}
<div class="stack" style="gap:1.6rem"><h3>Step 1. Fill in order until 14 electrons are placed</h3>
${table('Counting down from 14', ['Subshell', '1s', '2s', '2p', '3s', '3p'], [['Electrons', '2', '2', '6', '2', '2'], ['Left to place', '12', '10', '4', '2', '0']], { hide: 1, reveal: 1 })}
<h3>Step 2. Write it</h3><p class="step" style="font-size:4.6rem;font-weight:700;color:${C.blue}">${N('1s^2 2s^2 2p^6 3s^2 3p^2')}</p>
<h3>Step 3. Draw it, with Hund’s rule in 3p</h3><figure class="step" style="max-width:104rem">${boxes(OB.full(14).map(([s, n]) => [s + '^' + n, OB.boxes(s, n)]))}</figure></div>
${p('**Check:** 2 + 2 + 6 + 2 + 2 = 14 electrons. Two of them are unpaired.')}`,
  { notes: 'Worked Example 4.2, page 121, does aluminum. Common slip: drawing both 3p electrons as a pair in the first box. The third box stays empty. For more practice: rubidium and bromine, page 122.' });

vote('hund', '4.2 Electron configurations', 'Where do phosphorus’s three 3p electrons go?', { c: ['One in each, same spin', 'One in each, mixed spins', 'One pair, one single', 'All in one orbital'], a: 1, why: 'Hund’s rule: spread out first, and keep the spins the same. Choice 3 waits until there is a fourth electron, as in sulfur.', notes: 'Choice 2 is the subtle one. The rule is about the number of electrons with the same spin, so all three arrows point the same way. Choice 4 breaks the Pauli principle.' });

slide('magnets', '4.2 Electron configurations', 'Unpaired electrons make atoms magnetic', `
<div class="two">${box('Paramagnetic', `${p('One or more **unpaired** electrons.')}<figure style="max-width:50rem">${boxes([['2s^2', [2]], ['2p^4', [2, 1, 1]]], { pre: 'Oxygen. ' })}</figure>${p('Oxygen has 2 unpaired electrons. A magnet weakly **attracts** it.')}`)}
${box('Diamagnetic', `${p('Every electron is **paired**.')}<figure style="max-width:50rem">${boxes([['2s^2', [2]], ['2p^6', [2, 2, 2]]], { pre: 'Neon. ' })}</figure>${p('Neon has no unpaired electrons. A magnet weakly **repels** it.')}`)}</div>
<div class="box gold">${p('**To tell:** write the configuration, draw the boxes of the last subshells, and count the single arrows. Full subshells are always paired.')}</div>
${p('**Memory aid:** **para**magnetic atoms have **un**paired electrons. The prefix para- does not mean pair.')}`,
  { notes: 'Page 120. The spins in a pair point in opposite ways, so their magnetism cancels. This is far weaker than an ordinary iron magnet, which needs whole regions of atoms lined up.' });

live('lab-magnet', '4.2 Electron configurations', 'Will the magnet pull it in?', 'Count unpaired electrons from the configuration. Then vote by hands: pulled in or pushed away?', 'magnet', 'The balance shows a change in apparent weight, as in Figure 4.3, page 121. The movement is drawn much larger than life. Try O, Ne, Mg, N, then Cr, which has six unpaired electrons, the most here. Zinc has ten d electrons and still none unpaired. This lab treats single atoms. Real samples such as N₂ gas can act differently, because bonding pairs the electrons.');

/* ---------------------------------------------------------------- 4.3 */
slide('core', '4.3 Configurations and the modern periodic table', 'A shortcut: start from a noble gas', `
<div class="two mid"><div class="stack">${box('Calcium, the long way', big('1s^2 2s^2 2p^6 3s^2 3p^6 4s^2', 3.6))}${box('Calcium, the short way', big('[Ar]4s^2', 6), 'gold')}${p('[Ar] stands for the first 18 electrons.')}</div>
<figure>${svg(820, 500, 'A calcium atom drawn as shells. Inside, the argon core of 18 electrons. Outside, 2 valence electrons in 4s.', `<circle cx="410" cy="240" r="215" fill="none" stroke="${C.line}" stroke-width="5" stroke-dasharray="14 11"/><circle cx="410" cy="240" r="138" fill="#BBD9F3" stroke="${C.blue}" stroke-width="5"/><circle cx="410" cy="240" r="44" fill="${C.gold}" stroke="${C.navy}" stroke-width="5"/>${tx(410, 253, '+20', 34, fat + ' ' + mid)}${tx(410, 150, 'Argon core', 32, fat + ' ' + mid)}${tx(410, 332, '18 electrons', 32, fat + ' ' + mid)}${[-35, 145].map(a => { const X = 410 + 215 * Math.cos(a * Math.PI / 180), Y = 240 + 215 * Math.sin(a * Math.PI / 180); return `<circle cx="${X}" cy="${Y}" r="22" fill="${C.pen}" stroke="#fff" stroke-width="4"/><path d="M${X - 11} ${Y}h22" stroke="#fff" stroke-width="5"/>`; }).join('')}${tx(410, 494, '2 valence electrons, in 4s', 32, fat + ' ' + mid)}`)}</figure></div>
<div class="two">${box('Core electrons', p('The completed inner shells. They stay out of the chemistry.'))}${box('Valence electrons', p('The outermost ones. They decide how the atom reacts.'))}</div>`,
  { notes: 'Page 123. Use the noble gas just before the element, never the element itself: [Ar] is not a correct short form for argon. Every alkali metal is [noble gas]ns¹ and every alkaline earth metal is [noble gas]ns², as in Table 4.1, page 124.' });

slide('map', '4.3 Configurations and the modern periodic table', 'The table is a map of orbitals', `
<figure>${(() => {
    const u = 48, g = 40, x0 = 60, y0 = 46, b = (c, r, w, h, f, l, k) => `<rect x="${x0 + c * u}" y="${y0 + r * g}" width="${w * u - 5}" height="${h * g - 5}" rx="8" fill="${f}" stroke="${C.navy}" stroke-width="4"/>${l ? tx(x0 + (c + w / 2) * u - 2, y0 + (r + h / 2) * g + 4, l, 34, fat + ' ' + mid) : ''}${k ? tx(x0 + (c + w / 2) * u - 2, y0 + (r + h / 2) * g + 38, k, 25, mid) : ''}`;
    return svg(1660, 345, 'The periodic table drawn at full width, 32 columns. From left to right: the s block, 2 columns wide; the f block, 14 columns; the d block, 10 columns; the p block, 6 columns. Helium, at the top right, belongs to the s block.', `${b(0, 1, 2, 6, C.gold, 's', '2')}${b(0, 0, 1, 1, C.gold, '')}${b(2, 5, 14, 2, '#FFF3BF', 'f', '')}${tx(x0 + 10.4 * u, y0 + 6.1 * g, '14 columns', 25)}${b(16, 3, 10, 4, '#fff', 'd', '10 columns')}${b(26, 1, 6, 6, '#BBD9F3', 'p', '6 columns')}${b(31, 0, 1, 1, C.gold, '')}${tx(x0 + 31 * u - 14, y0 + 26, 'helium, 1s', 26, 'text-anchor="end"')}${tx(x0 + 1.2 * u, y0 + 26, 'hydrogen, 1s', 26)}`);
  })()}</figure>
<div class="two">${box('Width tells you capacity', p('2, 6, 10 and 14 columns, because s, p, d and f subshells hold 2, 6, 10 and 14 electrons.'))}${box('Names to know', p('**Main group:** the s and p blocks. **Transition metals:** most of the d block. **Lanthanoids** and **actinoids:** the f block.'))}</div>
<div class="box gold">${p('**Same group, same outer electrons, similar chemistry.** Every halogen ends in {ns^2 np^5}.')}</div>`,
  { notes: 'Pages 124 to 126, Figures 4.6 and 4.7. This is the table at its true width; most printed tables move the f block below to save space. The book counts Group 12 (Zn, Cd, Hg) apart from the transition metals, because their d subshells stay full.' });

live('lab-blocks', '4.3 Configurations and the modern periodic table', 'Read configurations off the map', 'Find the element gives a configuration. Point to the right square before anyone presses it.', 'blocks', 'Press each block button first and connect its width to the number of electrons. In the quiz, the fast way is: noble gas gives the row, last subshell gives the block, and the raised number gives the column. Arrow keys move around the table. Configurations through element 108 follow NIST. For niobium, NIST gives 5s¹ 4d⁴, while Figure 4.5 in the book prints 4d³5s². For lawrencium, NIST gives 7p¹ and the book 6d¹. Past element 108 the configurations are predictions.');

slide('ex-se', '4.3 Configurations and the modern periodic table', 'Worked problem: selenium with a noble gas core', `
${p('Write the configuration of selenium (Z = 34) using a noble gas core.', 'lead')}
${steps(['**Noble gas before it:** argon, with 18 electrons.', '**Electrons left:** 34 − 18 = 16.', '**Place them in order:** 2 in 4s, 10 in 3d, and the last 4 in 4p.'])}
<p class="step"><span class="ans" style="font-size:5.2rem">${N('[Ar]4s^2 3d^10 4p^4')}</span></p>
<figure class="step" style="max-width:112rem">${orb(34)}</figure>
<div class="box gold step">${p('**Check with the map:** row 4, p block, fourth column of the block. That is {4p^4}. It matches.')}</div>`,
  { notes: 'Worked Example 4.3, page 127, does arsenic. The map check takes five seconds and catches most mistakes. Selenium has 6 valence electrons, 4s² and 4p⁴, like sulfur and oxygen. The filled 3d subshell does not count as valence here.' });

slide('except', '4.3 Configurations and the modern periodic table', 'Two exceptions worth memorizing', `
<div class="two">${[['Chromium, Z = 24', '[Ar]4s^2 3d^4', [['4s^2', [2]], ['3d^4', [1, 1, 1, 1, 0]]], '[Ar]4s^1 3d^5', 24, 'Half-filled 3d'], ['Copper, Z = 29', '[Ar]4s^2 3d^9', [['4s^2', [2]], ['3d^9', [2, 2, 2, 2, 1]]], '[Ar]4s^1 3d^10', 29, 'Completely filled 3d']].map(([h, w, g, r, Z, y]) => box(h, `${p('The rules predict {' + w + '}')}<figure style="max-width:62rem">${boxes(g, { pre: 'Predicted. ' })}</figure><div class="step stack" style="gap:1.2rem">${p('**Nature does** {' + r + '}')}<figure style="max-width:62rem">${orb(Z, { pre: 'Actual. ' })}</figure>${p(y + '.')}</div>`)).join('')}</div>
<div class="box gold step">${p('A half-filled or completely filled d subshell is slightly more stable, and 4s and 3d are so close in energy that one electron can move.')}</div>`,
  { notes: 'Page 125. Other exceptions exist lower in the table, such as silver, [Kr]5s¹4d¹⁰, but chromium and copper are the two the book asks for. Connect to the magnet lab: chromium has six unpaired electrons because of this.' });

vote('alike', '4.3 Configurations and the modern periodic table', 'Why do F, Cl and Br react in similar ways?', { c: ['Same size', 'Same outer arrangement', 'Same electron count', 'Same period'], a: 2, why: 'All three end in {ns^2 np^5}. Outer electrons do the chemistry, so the same arrangement gives similar reactions.', notes: 'Choice 4 mixes up period and group. If it is popular, take ten seconds: groups go down, periods go across.' });

/* ---------------------------------------------------------------- 4.4 */
slide('zeff', '4.4 Effective nuclear charge', 'Outer electrons do not feel the whole nucleus', `
<div class="two mid"><figure>${svg(860, 420, 'Left: a helium atom, nucleus plus 2, with two electrons that push on each other. Removing one takes 3.94 times 10 to the minus 18 joules. Right: a helium ion with one electron. Removing it takes 8.72 times 10 to the minus 18 joules.', `
${[[210, [-30, 150], '3.94 × 10^−18 J'], [650, [-30], '8.72 × 10^−18 J']].map(([X, a, e], i) => `<circle cx="${X}" cy="170" r="130" fill="${C.mist}" stroke="${C.line}" stroke-width="5"/><circle cx="${X}" cy="170" r="38" fill="${C.gold}" stroke="${C.navy}" stroke-width="5"/>${tx(X, 182, '+2', 32, fat + ' ' + mid)}${a.map(d => { const q = X + 130 * Math.cos(d * Math.PI / 180), y = 170 + 130 * Math.sin(d * Math.PI / 180); return `<circle cx="${q}" cy="${y}" r="20" fill="${C.blue}" stroke="#fff" stroke-width="4"/><path d="M${q - 10} ${y}h20" stroke="#fff" stroke-width="5"/>`; }).join('')}${tx(X, 352, i ? 'Remove the second:' : 'Remove the first:', 30, mid)}${tx(X, 396, e, 34, fat + ' ' + mid)}`).join('')}`)}</figure>
<div class="stack">${box('Shielding', p('Electrons repel one another, and that cancels part of the pull of the nucleus. Core electrons shield best.'))}${box('Effective nuclear charge', `${big('Z_eff = Z − σ', 5.4)}${p('{Z} is the number of protons. {σ} (sigma) is the shielding.')}`)}</div></div>
<div class="box gold step">${p('Helium’s second electron has nothing to shield it. It feels the full +2, and removing it takes more than twice the energy.')}</div>`,
  { notes: 'Page 129, Figure 4.8 and Equation 4.1 on page 130. Hydrogen is the only neutral atom in which Zeff equals Z. 8.72 ÷ 3.94 = 2.21. A picture that works: at a concert, people standing in front of you block part of the view.' });

live('lab-shield', '4.4 Effective nuclear charge', 'How much of the nucleus gets through?', 'Add a proton and an electron at each step. How much more pull does an outer electron feel?', 'shield', 'Vote first: up by 1, by more or by less? From lithium to fluorine the average step is 0.64. The gray part of the second bar is the shielding. Then choose period 3: sodium has eight more protons than lithium, yet Zeff only doubles. Period 2 values through fluorine are the ones on page 130. Neon and period 3 come from the same published calculation, by Clementi and Raimondi.');

vote('zeff', '4.4 Effective nuclear charge', 'Why does effective nuclear charge rise from left to right across a period?', { c: ['A new shell is added', 'The core gains electrons', 'More protons, same core', 'The atoms lose electrons'], a: 3, why: 'Each step adds one proton. The new electron joins the outer shell, where it shields its neighbors poorly, so more of the nucleus gets through.', notes: 'This one sentence explains the left-to-right half of every trend in Section 4.5. Ask two students to repeat it in their own words.' });

/* ---------------------------------------------------------------- 4.5 */
slide('radius', '4.5 Periodic trends: atomic radius', 'How do you measure something with no edge?', `
<div class="two">${box('Metals: metallic radius', `<figure>${svg(700, 300, 'Two sodium atoms side by side in a metal. The distance between their nuclei is 372 picometers, and half of it is 186.', `<circle cx="240" cy="110" r="105" fill="#D5DCE6" stroke="${C.navy}" stroke-width="5"/><circle cx="450" cy="110" r="105" fill="#D5DCE6" stroke="${C.navy}" stroke-width="5"/><circle cx="240" cy="110" r="8" fill="${C.navy}"/><circle cx="450" cy="110" r="8" fill="${C.navy}"/><path d="M240 110V246M450 110V246" stroke="${C.pen}" stroke-width="3" stroke-dasharray="8 7"/><path d="M240 246H450" stroke="${C.pen}" stroke-width="7"/>${tx(345, 288, '372 pm', 34, fat + ' ' + mid)}`)}</figure>${p('Half the distance between neighbors. Sodium: {372 pm ÷ 2 = 186 pm}')}`)}
${box('Nonmetals: covalent radius', `<figure>${svg(700, 300, 'A chlorine molecule, two overlapping spheres. The distance between their nuclei is 198 picometers, and half of it is 99.', `<circle cx="280" cy="110" r="100" fill="#CFE8CF" stroke="${C.navy}" stroke-width="5"/><circle cx="410" cy="110" r="100" fill="#CFE8CF" stroke="${C.navy}" stroke-width="5"/><circle cx="280" cy="110" r="8" fill="${C.navy}"/><circle cx="410" cy="110" r="8" fill="${C.navy}"/><path d="M280 110V246M410 110V246" stroke="${C.pen}" stroke-width="3" stroke-dasharray="8 7"/><path d="M280 246H410" stroke="${C.pen}" stroke-width="7"/>${tx(345, 288, '198 pm', 34, fat + ' ' + mid)}`)}</figure>${p('Half the distance between bonded twins. Chlorine: {198 pm ÷ 2 = 99 pm}')}`)}</div>
<div class="box gold">${p('An electron cloud fades out with no edge (Section 3.8), so we measure between two nuclei and take **half**.')}</div>`,
  { notes: 'Page 130, Figure 4.9. Because there are two definitions, tables from different sources do not agree exactly. The values in these slides are the ones in Figure 4.10, page 131.' });

live('lab-sizes', '4.5 Periodic trends: atomic radius', 'Uncover the atoms, drawn to scale', 'Commit first: along a row, do atoms get larger or smaller? Down a column?', 'sizes', 'Most students expect atoms to grow along a row, since electrons are being added. Get the wrong prediction out in the open, then uncover period 3. All circles share one scale, in picometers. Below period 4 the p block has small exceptions, such as tellurium and lead, so keep questions to periods 2 through 4.');

slide('why-size', '4.5 Periodic trends: atomic radius', 'Why atoms shrink along a row', `
<div class="two l6040">${table('Period 2: same shell, stronger pull', ['Element', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F'], [['Pull on an outer electron', '+1.28', '+1.91', '+2.42', '+3.14', '+3.83', '+4.45', '+5.10'], ['Outer electrons', '1', '2', '3', '4', '5', '6', '7'], { c: ['Radius (pm)', '152', '112', '85', '77', '75', '73', '72'], hi: 1 }]).replace('<table>', '<table style="font-size:2.7rem">').replace(/<td>/g, '<td style="padding-inline:1rem">')}
<div class="stack">${box('Across: smaller', p('More pull, and the new electrons go into the **same** shell.'))}${box('Down: larger', p('Each row adds a shell, farther out.'))}</div></div>
<figure>${(() => { let x = 40; return svg(1700, 190, 'Seven circles drawn to scale, from lithium, the largest, to fluorine, the smallest.', [['Li', 152], ['Be', 112], ['B', 85], ['C', 77], ['N', 75], ['O', 73], ['F', 72]].map(([s, r]) => { const R = r * .58, X = x + R; x += 2 * R + 82; return `<circle cx="${X}" cy="94" r="${R}" fill="${C.sky}" stroke="${C.navy}" stroke-width="5"/>${tx(X, 106, s, 34, fat + ' ' + mid)}`; }).join('') + `<path d="M${x} 94H1600" stroke="${C.pen}" stroke-width="9"/><path d="M1640 94l-44 -24v48z" fill="${C.pen}"/>${tx((x + 1600) / 2, 70, 'smaller', 34, fat + ' ' + mid)}`); })()}</figure>`,
  { notes: 'Pages 130 to 132, Figure 4.11. Adding electrons does not make the atom bigger as long as they go into the same shell. The shrinking levels off: the drop from Li to Be is 40 pm, and from O to F only 1 pm.' });

slide('ex-radius', '4.5 Periodic trends: atomic radius', 'Worked problem: rank three atoms by size', `
${p('Put magnesium, sulfur and calcium in order of increasing atomic radius. Use only a periodic table.', 'lead')}
${steps(['**Compare two at a time.** Magnesium and sulfur share period 3. Sulfur is farther right, so S < Mg.', '**Next pair.** Magnesium and calcium share Group 2. Calcium is lower, so Mg < Ca.', '**Put them together.**'])}
<p class="step"><span class="ans" style="font-size:5.2rem">${N('S < Mg < Ca')}</span></p>
<div class="box gold step">${p('**When the table is not enough:** silicon and bromine. Going right says Br is smaller. Going down says Br is larger. You need data: Si is {118 pm}, Br is {114 pm}.')}</div>`,
  { notes: 'Measured radii: S 103, Mg 160, Ca 197 pm. Worked Example 4.5, page 132, ranks P, S and O, and its Think About It makes the same point about Si and Br.' });

vote('radius', '4.5 Periodic trends: atomic radius', 'Which atom is the largest?', { c: ['Na', 'Cl', 'Br', 'K'], a: 4, why: 'Potassium is the farthest toward the lower left. It is below sodium, and far to the left of bromine in the same row.', notes: 'Radii: Na 186, Cl 99, Br 114, K 227 pm. Choosing bromine usually means counting electrons: more electrons, bigger atom.' });

slide('iondef', '4.5 Periodic trends: ionization energy', 'Ionization energy: the price of an electron', `
${big('Na(g) → Na^+(g) + e^−', 6)}
${p('**Ionization energy, IE:** the least energy needed to remove an electron from an atom in the gas phase. For sodium, {IE_1 = 496 kJ/mol}.')}
<div class="two">${box('Across a period: IE goes up', p('{Z_eff} rises and the atom shrinks, so each electron is held more tightly.'))}${box('Down a group: IE goes down', p('The outer electron is farther away, so it is easier to take.'))}</div>
<div class="box gold step">${p('**It mirrors size.** Small atoms hold their electrons tightly. Large atoms let go.')}</div>`,
  { notes: 'Pages 132 to 134. The (g) matters: the atoms start out separated, so nothing else is being broken. The result is a cation, an ion with a positive charge. Ionization always costs energy.' });

slide('ex-one', '4.5 Periodic trends: ionization energy', 'Worked problem: one sodium atom, one photon', `
${p('Ionizing sodium takes {495.8 kJ/mol}. What wavelength of light carries just enough energy for one atom?', 'lead')}
<div class="stack"><h3>Step 1. From a mole to one atom</h3>${work('q-one', ['E =', F([['495.8', 'kJ', 1]], [['1', 'mol', 1]]), '×', F([['1000', 'J']], [['1', 'kJ', 1]]), '×', F([['1', 'mol', 1]], [['6.022 × 10^23', 'atoms']]), { ans: '8.233 × 10^−19 J/atom' }], 'Kilojoules cancel and moles cancel. Joules per atom are left.', 'sm')}
<h3>Step 2. From energy to wavelength: ${N('λ = hc ÷ E')}</h3>${EQ(['λ =', { n: [{ t: '6.63 × 10^−34', us: [['J', 1], ['s', 1]] }], d: [{ t: '1' }] }, '×', F([['3.00 × 10^8', 'm']], [['1', 's', 1]]), '×', F([['1']], [['8.233 × 10^−19', 'J', 1]]), { ans: '2.42 × 10^−7 m' }], { step: 1, id: 'q-two', cls: 'wait sm' }).replace('<span class="ans', cutInline('q-two', 'Joules cancel and seconds cancel. Meters are left.') + '<span class="ans')}</div>
<div class="box gold step">${p('**Does it make sense?** {242 nm} is ultraviolet. Visible light does not carry enough energy to ionize sodium gas.')}</div>`,
  { notes: 'This ties Chapters 2, 3 and 4 together. 495.8 × 1000 ÷ 6.022 × 10²³ = 8.233 × 10⁻¹⁹ J. Then 6.63 × 10⁻³⁴ × 3.00 × 10⁸ ÷ 8.233 × 10⁻¹⁹ = 2.416 × 10⁻⁷ m. Students may notice that solid sodium needed only 3.78 × 10⁻¹⁹ J in the photoelectric lab. In the metal, the outer electrons are shared, so one is easier to free.' });

live('lab-ie', '4.5 Periodic trends: ionization energy', 'Higher or lower?', 'Each new element: is its first ionization energy higher or lower than the one before? Vote with a thumb up or down.', 'ie', 'Seventeen quick calls, from beryllium to calcium. Most rooms get boron and oxygen wrong the first time and then get aluminum and sulfur right, which is the point. Short on time? Stop after neon and press Show them all. Values are from Figure 4.12, page 133, except chlorine: the book prints 1256, and the standard value is 1251 kJ/mol.');

slide('dips', '4.5 Periodic trends: ionization energy', 'The two dips have two reasons', `
<div class="two">${box('Group 13 is below Group 2', `<figure style="max-width:46rem">${boxes([['2s^2', [2], { hot: [0, 2] }], ['2p', [0, 0, 0]]], { pre: 'Beryllium. ' })}</figure>${p('Beryllium loses a 2s electron: {899 kJ/mol}')}<figure style="max-width:46rem">${boxes([['2s^2', [2]], ['2p^1', [1, 0, 0], { hot: [0, 1] }]], { pre: 'Boron. ' })}</figure>${p('Boron loses a **2p** electron: {800 kJ/mol}. A p electron is higher in energy, so it is easier to remove.')}`)}
${box('Group 16 is below Group 15', `<figure style="max-width:46rem">${boxes([['2s^2', [2]], ['2p^3', [1, 1, 1], { hot: [2, 1] }]], { pre: 'Nitrogen. ' })}</figure>${p('Nitrogen loses an electron that is alone in its orbital: {1402 kJ/mol}')}<figure style="max-width:46rem">${boxes([['2s^2', [2]], ['2p^4', [2, 1, 1], { hot: [0, 2] }]], { pre: 'Oxygen. ' })}</figure>${p('Oxygen loses one of a **pair**: {1314 kJ/mol}. Its partner pushes it out.')}`)}</div>
${p('The gold tag marks the electron that leaves. Aluminum and sulfur repeat the same two dips one row down.')}`,
  { notes: 'Pages 133 and 134, Figure 4.13. Two dips, two reasons, and students often swap them. Subshell for Group 13, pairing for Group 16.' });

live('lab-peel', '4.5 Periodic trends: ionization energy', 'Peel off electrons until it hurts', 'A mystery element from period 3. Say “stop” when the price jumps.', 'peel', 'Each electron costs more than the last, because the ion left behind is more positive. The big jump comes when the valence electrons are gone and the next one has to come from the core. The number of bars before the jump is the number of valence electrons. Start with the first mystery, which is aluminum. Table 4.2, page 134, shows the same jump for period 2.');

vote('jump', '4.5 Periodic trends: ionization energy', 'An element’s first four ionization energies are 590, 1145, 4912 and 6491 kJ/mol. Which group is it in?', { c: ['Group 1', 'Group 2', 'Group 13', 'Group 14'], a: 2, why: 'The jump comes after the second electron: 1145 to 4912. So it has two valence electrons. It is calcium.', notes: 'Choice 3 counts the bar after the jump. Follow up: what charge does its ion have? +2.' });

slide('ea', '4.5 Periodic trends: electron affinity', 'Electron affinity: the welcome for one more', `
${big('Cl(g) + e^− → Cl^−(g)', 6)}
${p('**Electron affinity, EA:** the energy **released** when an atom in the gas phase accepts an electron. For chlorine, {EA_1 = 349 kJ/mol}.')}
<div class="two">${box('The trend', p('EA rises from left to right, as {Z_eff} rises. The halogens want an electron most. Down a group it changes less, and less regularly.'))}${box('A second electron', `${p('It always costs energy, because a negative ion pushes it away. For oxygen, {EA_2 = −744 kJ/mol}.')}`)}</div>
<div class="box gold">${p('**Watch the sign.** In this book, a positive EA means energy is released. Some books use the opposite sign for the same numbers.')}</div>`,
  { notes: 'Pages 135 to 137. The product is an anion, an ion with a negative charge. If students look up values online, they will often see chlorine as −349 kJ/mol. Same physics, opposite bookkeeping.' });

live('lab-offer', '4.5 Periodic trends: electron affinity', 'Offer every atom an electron', 'Will it take one? Look at which box the new electron has to use.', 'offer', 'The gold tag marks the new electron. Besides the noble gas, two atoms in each period refuse or nearly refuse: Group 2, where s is full, and Group 15, where every p box already has one. Nitrogen is −7 and phosphorus +72, so phosphorus only dips. Values from Figure 4.14, page 136.');

slide('metal', '4.5 Periodic trends: metallic character', 'Metals let go. Nonmetals hold on.', `
<div class="two mid">${table('Metallic character sums up the trends', ['Property', 'Metals', 'Nonmetals'], [['Ionization energy', 'Low', 'High'], ['Electron affinity', 'Low', 'High'], ['Usually form', '**Cations**, {Na^+}', '**Anions**, {Cl^−}'], ['Solids are', 'Shiny, bendable', 'Dull, brittle'], ['Heat, electricity', 'Conduct well', 'Conduct poorly']], { hide: 1, reveal: 1 }).replace('<table>', '<table style="font-size:2.7rem">').replace(/<t([hd])( scope="row")?>/g, '<t$1$2 style="padding-block:.9rem">')}
<figure>${svg(820, 430, 'An outline of the periodic table with arrows. Atomic radius and metallic character increase toward the lower left. Ionization energy and electron affinity increase toward the upper right.', `<path d="M60 40H105V85H150V130H470V85H715V40H760V390H60Z" fill="${C.mist}" stroke="${C.navy}" stroke-width="6" stroke-linejoin="round"/><path d="M640 262L190 354" stroke="${C.pen}" stroke-width="11"/><path d="M150 362l50 -32 9 44z" fill="${C.pen}"/>${tx(480, 372, 'larger, more metallic', 32, fat + ' ' + mid)}<path d="M180 274L630 182" stroke="${C.blue}" stroke-width="11" stroke-dasharray="26 12"/><path d="M670 174l-50 32 -9 -44z" fill="${C.blue}"/>${tx(310, 186, 'higher IE and EA', 32, fat + ' ' + mid)}`)}</figure></div>
${box('Diagonal relationship', p('Li acts a bit like Mg, Be like Al, and B like Si. Going down makes an ion larger, going right makes it more highly charged, and the two effects nearly cancel.'))}`,
  { notes: 'Pages 138 and 140. Metalloids sit between. The diagonal pairs have ions of similar charge density, meaning charge divided by volume. One picture covers the section: everything about size points to the lower left, and everything about holding electrons points to the upper right.' });

slide('ex-pull', '4.5 Periodic trends and Coulomb’s law', 'Worked problem: compare the pull in O and F', `
${p('Coulomb’s law says {F ∝ Q_1 × Q_2 ÷ d^2}. Which atom holds its outer electron with more force, and by how much?', 'lead')}
${table('From Figures 4.10 and 4.11', ['Atom', 'Z effective', 'Radius', 'Charge × charge ÷ distance squared'], [['Oxygen', '+4.45', '{73 pm}', '{(4.45 × 1) ÷ (73 pm)^2 = 8.35 × 10^−4 pm^−2}'], ['Fluorine', '+5.10', '{72 pm}', '{(5.10 × 1) ÷ (72 pm)^2 = 9.84 × 10^−4 pm^−2}']], { hide: 1, reveal: 3 })}
${EQ(['Ratio, F to O =', { n: [{ t: '9.84 × 10^−4', u: 'pm^−2', x: 1 }], d: [{ t: '8.35 × 10^−4', u: 'pm^−2', x: 1 }] }, { ans: '1.2' }], { step: 1 })}
<div class="box gold step">${p('**Does it make sense?** Fluorine pulls about 1.2 times as hard. Its ionization energy is higher too: {1681 kJ/mol} against {1314 kJ/mol}.')}</div>`,
  { notes: 'Equation 4.2, page 139. Worked Example 4.8 on the same page does C and N. 4.45 ÷ 5329 = 8.351 × 10⁻⁴ and 5.10 ÷ 5184 = 9.838 × 10⁻⁴. The minus sign for attraction is left out because only the sizes are compared, as the book allows on page 140. These are numbers to compare, not forces in newtons. The radii have two significant figures, so the ratio, 1.178, is reported as 1.2.' });

live('lab-duel', '4.5 Periodic trends', 'Trend duel', 'Point left, point right, or cross your arms for “the table alone cannot say”.', 'duel', 'Three properties, with six to nine pairs each in random order. Some pairs need data, because the two trends disagree, such as Si and Br. Some break the trend, such as Mg and Al for ionization energy. Ask for the reason before the answer.');

vote('high', '4.5 Periodic trends', 'Which atom has the highest first ionization energy?', { c: ['Al', 'Si', 'P', 'S'], a: 3, why: 'The trend points to sulfur, but sulfur’s 3p pair makes it dip below phosphorus: 999 against 1012 kJ/mol.', notes: 'All four are in period 3. Al 577, Si 786, P 1012, S 999 kJ/mol. If most of the room chooses sulfur, draw the 3p boxes for both and vote again.' });

/* ---------------------------------------------------------------- 4.6 */
slide('ions', '4.6 Electron configurations of ions', 'Main group atoms aim for a noble gas', `
<div class="two">${box('Metals lose electrons', `${big('Na: [Ne]3s^1', 4)}${big('Na^+: [Ne]', 4)}${p('10 electrons, the same as neon.')}`)}${box('Nonmetals gain electrons', `${big('Cl: [Ne]3s^2 3p^5', 4)}${big('Cl^−: [Ne]3s^2 3p^6 = [Ar]', 4)}${p('18 electrons, the same as argon.')}`)}</div>
${table('Usual charges, read from the group number', ['Group', '1', '2', '13', '15', '16', '17'], [['Charge', '+1', '+2', '+3 (Al)', '−3 (N, P)', '−2', '−1'], ['Example', '{K^+}', '{Ca^2+}', '{Al^3+}', '{N^3−}', '{S^2−}', '{Br^−}']], { hide: 1, reveal: 1 })}
<div class="box gold">${p('**Isoelectronic:** having the same electron configuration. {Na^+}, {Ne} and {F^−} are isoelectronic. {F^−} and {Cl^−} are not.')}</div>`,
  { notes: 'Pages 141 and 142, Figure 4.16. For Groups 15 to 17, the charge is the last digit of the group number minus 8: oxygen, 6 − 8 = −2. Common error: calling F⁻ and Cl⁻ isoelectronic because they look alike outside. They have 10 and 18 electrons.' });

slide('ex-ion', '4.6 Electron configurations of ions', 'Worked problem: two ions, one configuration', `
${p('Write the electron configurations of {K^+} and {S^2−}.', 'lead')}
${table('Start from the atom, then move electrons', ['Wanted', 'Atom', 'Change', 'Ion'], [['{K^+}', '{[Ar]4s^1}', 'Lose 1 electron', '{[Ar]}'], ['{S^2−}', '{[Ne]3s^2 3p^4}', 'Gain 2 electrons', '{[Ne]3s^2 3p^6}, or {[Ar]}']], { hide: 1, reveal: 1 })}
<div class="two">${box('Count to check', p('K: 19 − 1 = 18 electrons. S: 16 + 2 = 18 electrons.'))}${box('What they share', p('Both match argon, so they are isoelectronic. They are still different ions, with 19 and 16 protons.'))}</div>
<div class="box gold">${p('**Sign trap:** a positive ion has **lost** electrons. Take them away.')}</div>`,
  { notes: 'Worked Example 4.9, page 142, does N³⁻, Ba²⁺ and Be²⁺. The sign trap is real: plenty of students add an electron for K⁺ because they see a plus sign.' });

slide('dions', '4.6 Electron configurations of ions', 'In the d block, 4s empties first', `
<div class="stack" style="gap:1.4rem">${[['Fe', '[Ar]4s^2 3d^6', [['4s^2', [2], { fill: '#FFF3BF' }], ['3d^6', [2, 1, 1, 1, 1]]], 'Iron atom, 26 electrons'], ['Fe^2+', '[Ar]3d^6', [['4s', [0], { fill: '#FFF3BF' }], ['3d^6', [2, 1, 1, 1, 1]]], 'Two 4s electrons gone'], ['Fe^3+', '[Ar]3d^5', [['4s', [0], { fill: '#FFF3BF' }], ['3d^5', [1, 1, 1, 1, 1]]], 'One 3d electron gone too']].map(([i, c, g, n], j) => `<div class="two mid${j ? ' step' : ''}" style="grid-template-columns:20rem minmax(0,1fr) minmax(0,1fr);gap:2rem"><p style="font-size:5rem;font-weight:700;color:${C.blue}">${N(i)}</p><div>${big(c, 3.8)}${p(n)}</div><figure style="max-width:66rem">${boxes(g)}</figure></div>`).join('')}</div>
<div class="box gold step">${p('**Filled first, lost first.** Electrons leave from the shell with the highest n, and 4s is outside 3d.')}</div>
${p('That is why so many transition metals form +2 ions: {Mn^2+}, {Fe^2+}, {Co^2+}, {Ni^2+}.')}`,
  { notes: 'Page 143. Almost everyone wants to take the last electrons added, the 3d ones. Give this rule its own moment. Fe³⁺ has a half-filled d subshell, one reason it is so common. Worked Example 4.10 covers Zn²⁺, Mn²⁺ and Cr³⁺.' });

live('lab-ion', '4.6 Electron configurations of ions', 'Turn atoms into ions', 'The boxes start with the neutral atom. Which electrons leave, or where do the new ones go?', 'fill', 'Ten ions: sodium, chloride, magnesium, oxide, iron(II), iron(III), zinc, copper(I), chromium(III) and nitride. Check catches the 3d-first mistake by name. Start over brings back the neutral atom.', 'data-mode="ion"');

vote('iron', '4.6 Electron configurations of ions', 'Which electrons does an iron atom lose to become an iron(II) ion?', { c: ['Two 4s electrons', 'Two 3d electrons', 'One 4s and one 3d electron', 'Two 3p electrons'], a: 1, why: 'Electrons leave from the highest shell first. 4s is in shell 4, so it empties before 3d.', notes: 'Follow up: what does Fe³⁺ lose after that? One 3d electron.' });

/* ---------------------------------------------------------------- 4.7 */
slide('ionsize', '4.7 Ionic radius', 'Cations shrink. Anions swell.', `
<div class="two">${[['Lose electrons: smaller', 'Na', 186, 'Na^+', 102, 'The whole {n = 3} shell is gone. What is left is held tightly.', '#D5DCE6', C.gold], ['Gain electrons: larger', 'Cl', 99, 'Cl^−', 181, 'Same nucleus, one more electron. The outer electrons push one another apart.', '#CFE8CF', C.sky]].map(([h, a, r, i, q, w, f1, f2]) => box(h, `<figure>${svg(720, 330, `${M.say(a)} atom, radius ${r} picometers, beside ${M.say(i)}, radius ${q} picometers, drawn to the same scale.`, `<circle cx="190" cy="150" r="${r * .74}" fill="${f1}" stroke="${C.navy}" stroke-width="5"/><circle cx="530" cy="150" r="${q * .74}" fill="${f2}" stroke="${C.navy}" stroke-width="5"/>${tx(190, 163, a, 38, fat + ' ' + mid)}${tx(530, 163, i, 38, fat + ' ' + mid)}<path d="M336 150H362" stroke="${C.navy}" stroke-width="8"/><path d="M386 150l-30 -17v34z" fill="${C.navy}"/>${tx(190, 322, r + ' pm', 32, mid)}${tx(530, 322, q + ' pm', 32, mid)}`)}</figure>${p(w)}`)).join('')}</div>
<div class="box gold">${p('Down a group, ions get larger, just as atoms do: {Li^+} {76 pm}, {Na^+} {102 pm}, {K^+} {138 pm}.')}</div>`,
  { notes: 'Pages 145 and 146, Figure 4.17. All four circles share one scale. In table salt, the chloride ion is much larger than the sodium ion, even though the sodium atom started out almost twice the size of the chlorine atom.' });

live('lab-iso', '4.7 Ionic radius', 'Same electrons, more protons', 'Every ion here has the same number of electrons. What happens as protons are added?', 'iso', 'The cleanest demonstration of the chapter: the electrons never change, so the shrinking is due to the nucleus alone. From N³⁻ to Al³⁺ the radius drops from 146 to 54 pm. Neon belongs to the series too, but its radius is measured another way, so it is left out. Finish with Give me three. Figure 4.17, page 146.');

slide('ex-iso', '4.7 Ionic radius', 'Worked problem: rank an isoelectronic series', `
${p('Put {I^−}, {Ba^2+} and {Cs^+} in order of increasing radius.', 'lead')}
${table('Count electrons, then protons', ['Ion', 'Protons', 'Electrons', 'Pull on the electrons'], [['{I^−}', '53', '54', 'Weakest'], ['{Cs^+}', '55', '54', 'Stronger'], ['{Ba^2+}', '56', '54', 'Strongest']], { hide: 1, reveal: 1 })}
<p class="step"><span class="ans" style="font-size:5.2rem">${N('Ba^2+ < Cs^+ < I^−')}</span></p>
<div class="box gold step">${p('**Rule:** same electrons, so **most protons, smallest ion**. The measured radii agree: 135, 167 and 220 pm.')}</div>`,
  { notes: 'Page 146, Worked Example 4.11. All three match xenon, with 54 electrons. First check that the ions really are isoelectronic. If they are not, compare shells instead.' });

vote('iso', '4.7 Ionic radius', 'These ions all have 10 electrons. Which one is the largest?', { c: ['Mg^2+', 'Na^+', 'F^−', 'O^2−'], a: 4, why: 'Oxide has the fewest protons, 8, so it has the weakest hold on its 10 electrons.', notes: 'O²⁻ 140, F⁻ 133, Na⁺ 102, Mg²⁺ 72 pm. Follow up: which is the smallest, and why? Mg²⁺, with 12 protons.' });

slide('bones', '4.7 Ionic radius', 'When the body mistakes one ion for another', `
<div class="two l4060 mid"><figure>${svg(620, 500, 'Three ions drawn to scale: calcium, 100 picometers; strontium, 118; lead, 119. All have a charge of plus 2.', [['Ca^2+', 100, 88, C.gold], ['Sr^2+', 118, 248, C.sky], ['Pb^2+', 119, 414, '#C3CCD8']].map(([n, r, y, f]) => `<circle cx="170" cy="${y}" r="${r * .66}" fill="${f}" stroke="${C.navy}" stroke-width="5"/>${tx(170, y + 13, n, 36, fat + ' ' + mid)}${tx(290, y + 12, r + ' pm', 36, fat)}`).join(''))}</figure>
<div class="stack">${p('Bones take up calcium. Two other ions have the same charge and nearly the same size, so the body can put them in calcium’s place.')}
${box('Lead, Flint, Michigan, 2014', p('A change of water source without proper treatment let lead into the tap water. {Pb^2+} builds up in bone, blood and brain, and it harms children most.'))}
${box('Strontium-90, from nuclear fallout', p('{Sr^2+} settles in bone, and its radiation damages the marrow.'))}</div></div>
<div class="box gold">${p('**Periodic trends at work:** same charge, similar size, similar behavior. Strontium sits right under calcium.')}</div>`,
  { notes: 'Pages 147 and 148. Radii are for ions with six neighbors, from Shannon’s tables. The warm-up vote asked which element is most like calcium, and this is why it matters. No level of lead in a child’s blood is known to be safe, according to the CDC.' });

/* ---------------------------------------------------------------- close */
live('lab-reasons', 'Review', 'Four reasons explain it all', 'Hold up 1 to 4 fingers for the bins from left to right.', 'sort', 'Eleven cards in random order. The goal is the reason, not the fact. On an exam, “because of the trend” earns no credit; one of these four reasons does.', 'data-deck="reasons"');

live('showdown', 'Review', 'Chapter 4 showdown', 'Split the room into Team Blue and Team Gold. Everyone writes an answer before anyone speaks.', 'showdown', 'Twenty questions, four from each category. Scores survive a page refresh. To keep everyone working, call on a random student for the team answer. If a team misses, the other team can steal.', 'data-set="ch4"');

slide('wrap', 'Review', 'What to take home', `
<div class="two l4060"><div class="stack">${box('The trends', `${p('**Lower left:** larger, more metallic')}${p('**Upper right:** higher IE and EA')}${p('**Same electrons:** most protons, smallest ion')}`)}${box('The reason', p('{Z_eff} across. Shells down. Pairs and p electrons for the exceptions.'), 'gold')}</div>
${table('Practice in Burdge and Overby, Chapter 4', ['Skill', 'Worked Example', 'Section Review'], [['Groups', '4.1, page 116', '4.1, page 116'], ['Configurations', '4.2, page 121', '4.2, page 122'], ['Noble gas core, blocks', '4.3 and 4.4, page 127', '4.3, page 128'], ['Atomic radius', '4.5, page 132', '4.5, page 140'], ['Ionization energy', '4.6, page 135', '4.5, page 140'], ['Electron affinity', '4.7, page 137', '4.5, page 140'], ['Coulomb’s law', '4.8, page 139', '4.5, page 140'], ['Ions', '4.9 and 4.10, page 142', '4.6, page 144'], ['Ionic radius', '4.11, page 146', '4.7, page 148']]).replace('<table>', '<table style="font-size:2.6rem;line-height:1.15">')}</div>
<div class="box blue">${p('**Exit question:** fluorine has more electrons than lithium. Why is it the smaller atom? Use **effective nuclear charge** in your answer.')}</div>`,
  { notes: 'A good exit answer: the added electrons go into the same shell, while added protons raise the effective nuclear charge from about 1.3 to 5.1, so the whole shell is pulled in. These slides, with every lab, open in any browser in a reading view, so students can go back through them at home.' });

module.exports = {
  title: 'Chapter 4: Periodic Trends of the Elements', S, POLLS, hand, bolt, scripts: ['math', 'qrcode', 'live', 'elements', 'orbitals', 'labs', 'labs4', 'deck'],
  about: 'Interactive lecture slides for General Chemistry I, Chapter 4: the periodic table, electron configurations, effective nuclear charge, periodic trends, and the sizes of ions.'
};
