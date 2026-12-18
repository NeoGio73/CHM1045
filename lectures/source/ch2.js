// Chapter 2 content. To rebuild the pages after an edit: node lectures/source/build.js
const { M, N, EQ, esc, C, t, wide, p, pts, steps, box, svg, tx, table, cut, cutInline, hand, bolt, S, POLLS, slide, live, vote } = require('./kit.js')('atoms line electron models neutron three ex-count forces dense rules weighted ex-mg box mole weigh ex-ti ex-si ex-one');
const mid = 'text-anchor="middle"', fat = 'font-weight="800"';
const F = (n, d) => ({ n: n.map(([t, u, x]) => ({ t, u, x })), d: d.map(([t, u, x]) => ({ t, u, x })) });
// a worked equation whose units get crossed out on one click and whose answer appears on the next
const work = (id, parts, say, cls = '') => EQ(parts, { step: 1, id, cls: ('wait ' + cls).trim() }).replace('<span class="ans', cutInline(id, say) + '<span class="ans');
const ball = (x, y, r, k) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${k === 'n' ? '#fff' : k === 'e' ? C.blue : C.gold}" stroke="${C.navy}" stroke-width="${Math.max(2.5, r / 6)}"/>${k === 'n' ? '' : `<path d="M${x - r * .5} ${y}h${r}${k === 'p' ? `M${x} ${y - r * .5}v${r}` : ''}" stroke="${k === 'e' ? '#fff' : C.navy}" stroke-width="${Math.max(2.5, r / 5)}"/>`}`;
const cluster = (x, y, r, pr, ne) => { const A = pr + ne; let o = ''; for (let i = A - 1; i >= 0; i--) { const q = A === 1 ? 0 : A === 2 ? r * .95 : r * 1.15 * Math.sqrt(i), a = A === 2 ? i * 3.1416 : i * 2.39996, k = Math.floor((i + 1) * pr / A + 1e-9) > Math.floor(i * pr / A + 1e-9) ? 'p' : 'n'; o += ball(x + q * Math.cos(a), y + q * Math.sin(a), r, k); } return o; };

/* ---------------------------------------------------------------- opening */
S.push({ id: 'cover', kind: 'cover', title: 'Atoms and the Periodic Table', notes: 'The picture builds itself for five seconds and stops: each dot marks a place where an electron might be found around one atom’s nucleus. Ask: which part is the atom? (All of it.) Where is nearly all the mass? (The gold dot, drawn thousands of times too big.)',
  body: `<div class="art" data-lab="cover2"><canvas role="img" aria-label="A cloud of small blue dots, thickest near a tiny gold center and thinning outward: one atom" style="width:100%;height:100%;object-fit:cover"></canvas></div><button type="button" class="motion">Play motion</button><div class="ttl"><h1 id="h-cover" tabindex="-1">Atoms and the<br>Periodic Table</h1><p>Chapter 2 of Burdge and Overby, <i>Chemistry: Atoms First</i></p><p><b>General Chemistry I, Prof. John Picione</b><br>Seminole State College of Florida</p><p class="fine">Instructor’s own course material, not an official college publication.</p></div>` });

slide('how', 'Welcome', 'Nobody has seen an electron. How do we know?', `
${p('Every section of this chapter answers that question with an experiment or a count.', 'lead')}
<ol class="three" style="list-style:none;padding:0;gap:2.2rem">${[['2.1', 'Atoms first'], ['2.2', 'Subatomic particles'], ['2.3', 'Atomic number, mass number, isotopes'], ['2.4', 'Nuclear stability'], ['2.5', 'Average atomic mass'], ['2.6', 'The periodic table'], ['2.7', 'The mole and molar mass']].map(([a, b]) => `<li class="box" style="padding:2rem 2.6rem;gap:.2rem"><b style="color:${C.blue};font-size:4rem">${a}</b>${b}</li>`).join('')}</ol>
<div class="three">${box('White: take notes', '', '')}${box('Gold: vote', '', 'gold')}${box('Blue: live lab', '', 'blue')}</div>`,
  { notes: 'The same three kinds of slides as Chapter 1. If phones are not set up, press Count hands on a vote slide. In the labs, the numbered steps turn green as you finish them.' });

vote('cuts', 'Warm-up', 'You cut a 10 cm copper wire in half, again and again. How many cuts until one atom is left?', { c: ['About 30', 'About 3,000', 'About 3 million', 'About 3 billion'], a: 1, why: 'Only 28 cuts. Each cut halves the length, and halving works fast: 10 cuts already make the wire 1,000 times shorter. We will do it on the next slides.', notes: 'Expect big numbers. Do not explain yet: take the vote, reveal, and let the cutting lab prove it. A second vote after a minute of neighbor talk usually moves the room.' });

/* ---------------------------------------------------------------- 2.1 */
slide('atoms', '2.1 Atoms first', 'Two ideas, 2,200 years apart', `
<div class="two">${box('An idea: Democritus, 5th century BC', `${p('Keep cutting, and you reach a piece that cannot be cut.')}<p>He called it <i lang="grc-Latn">atomos</i>, Greek for “uncuttable.”</p>${p('He had no experiment, and most people did not believe him.')}`)}
${box('Evidence: John Dalton, early 1800s', `${p('A compound always contains its elements in the same proportions by mass. Dalton saw that atoms would explain it.')}${p('His theory could be tested, and it passed.')}`, 'blue')}</div>
<div class="two">${box('Atom', p('The smallest piece of an element that is still that element.'), 'gold')}${box('Element', p('A substance that cannot be broken into simpler substances by chemical means.'), 'gold')}</div>`,
  { notes: 'Pages 39 and 40. The difference between the two men is the difference between an idea and a theory, which links back to Section 1.1.' });

live('lab-cut', '2.1 Atoms first', 'Cut a copper wire down to one atom', 'Count the cuts out loud. Who voted for 30?', 'cutdown', 'Cut in half one at a time for the first few, then use Cut 5 times. Stop at each landmark (a penny, a hair, a red blood cell) and ask which prefix fits. At 25 cuts the atoms appear. At 28 cuts you have one atom.');

slide('line', '2.1 Atoms first', 'Worked problem: atoms in a line', `
${p('A copper atom is {256 pm} across. How many fit side by side along {1.00 mm}?', 'lead')}
${p('**Plan:** millimeters → meters → picometers → atoms')}
${work('q-line', [{ t: '1.00', u: 'mm', x: 1 }, '×', F([['1', 'm', 1]], [['1000', 'mm', 1]]), '×', F([['1 × 10^12', 'pm', 1]], [['1', 'm', 1]]), '×', F([['1', 'atom Cu']], [['256', 'pm', 1]]), { ans: '3.91 × 10^6 atoms Cu' }], 'Millimeters, meters and picometers cancel. Atoms of copper are left.')}
<div class="box gold step">${p('**Does it make sense?** Nearly 4 million atoms in one millimeter. Atoms are far too small to see, so a huge number is right.')}</div>`,
  { notes: '1.00 × 10⁻³ m is 1.00 × 10⁹ pm, and 10⁹ ÷ 256 = 3.91 × 10⁶. First click crosses out the units. Second click shows the answer. The book makes the same point with helium: over 30 million side by side span one millimeter (page 40).' });

/* ---------------------------------------------------------------- 2.2 */
slide('crt', '2.2 Subatomic particles', 'A mystery ray in an empty tube', `
<div class="two l6040 mid"><figure>${svg(1000, 470, 'A cathode ray tube. A ray leaves the negative cathode at the left, passes through a slit in the positive anode, crosses the empty tube and makes a bright spot on a coated screen at the right.', `
<path d="M40 130H620Q720 130 830 60L900 30V400L830 370Q720 300 620 300H40Z" fill="${C.mist}" stroke="${C.blue}" stroke-width="8" stroke-linejoin="round"/><rect x="70" y="182" width="28" height="66" fill="#C9D3DF" stroke="${C.navy}" stroke-width="5"/><path d="M280 140V200M280 230V290" stroke="${C.navy}" stroke-width="18"/><path d="M98 215H900" stroke="#1B6E3C" stroke-width="10"/><circle cx="900" cy="215" r="18" fill="${C.gold}" stroke="${C.navy}" stroke-width="5"/>
${tx(40, 108, 'Cathode (−)', 32, fat)}${tx(336, 108, 'Anode (+)', 32, fat + ' ' + mid)}${tx(560, 196, 'the ray', 30, mid)}${tx(985, 446, 'Coated screen', 32, fat + ' text-anchor="end"')}${tx(330, 356, 'Nearly all the air is pumped out.', 30, mid)}`)}</figure>
${box('The question', `${p('Connect a high voltage and the screen glows where the ray hits it.')}${p('**Is the ray light, or a stream of particles?**')}`, 'gold')}</div>
${table('Test the ray', ['Test', 'What happened', 'What it means'], [['Bring up charged plates', 'It bends toward the positive plate', 'It carries **negative charge**'], ['Bring up a magnet', 'It bends', 'It is **not light**'], ['Change the cathode metal', 'Nothing changes', 'The particles are in **all matter**']], { hide: 1, reveal: 1 })}`,
  { notes: 'Pages 40 and 41, Figures 2.2 to 2.4. Ask for a prediction before each row: if it were light, what would the plates do? Then run the lab on the next slide. Old television picture tubes were cathode ray tubes.' });

live('lab-crt', '2.2 Subatomic particles', 'Run Thomson’s experiment', 'Predict first: point up or down before each slider moves.', 'crt', 'Work the five steps in order. The paths are calculated from the real charge and mass of the electron. At 200 V the spot moves 2.8 cm up. About 0.38 mT brings it back. That balance let Thomson find the ray’s speed, and then its charge-to-mass ratio. The tube here uses 2000 V to speed up the electrons. Picture distances are not to scale.');

live('lab-oil', '2.2 Subatomic particles', 'Find the smallest piece of charge', 'Millikan measured the charge on tiny oil drops. What block of charge builds every one of them?', 'oil', 'Catch three drops first. A block of 3.20 fits all three, and students will be sure they have it. Drop 4 ruins it. The only block that fits all six drops is 1.60 × 10⁻¹⁹ C. The data here are made up from whole multiples of the accepted value. Page 42, Figure 2.5.');

slide('electron', '2.2 Subatomic particles', 'Two experiments, one tiny mass', `
<div class="two">${box('Thomson: charge per gram', `<p style="font-size:4.4rem;font-weight:700;color:${C.blue}">${N('−1.76 × 10^8 C/g')}</p>`)}${box('Millikan: charge on one electron', `<p style="font-size:4.4rem;font-weight:700;color:${C.blue}">${N('−1.6022 × 10^−19 C')}</p>`)}</div>
${p('Put them together, and you can weigh an electron without ever seeing one.', 'lead')}
${work('q-elec', [{ t: '−1.6022 × 10^−19', u: 'C', x: 1 }, '×', F([['1', 'g']], [['−1.76 × 10^8', 'C', 1]]), { ans: '9.10 × 10^−28 g' }], 'Coulombs cancel, and so do the two minus signs. Grams are left.')}
<div class="box gold step">${p('That is nearly 2,000 times lighter than a hydrogen atom, the lightest atom there is. **So an atom is not uncuttable after all.**')}</div>`,
  { notes: 'Page 42. Neither man could get the mass alone. Ask which number has fewer significant figures (Thomson’s, three), so the answer has three.' });

slide('rays', '2.2 Subatomic particles', 'Some atoms throw out rays of their own', `
<div class="two l6040 mid"><figure>${svg(1000, 560, 'Radiation from a source in a lead block passes between a negative plate at the top and a positive plate at the bottom. Alpha rays bend slightly up toward the negative plate. Beta rays bend sharply down toward the positive plate. Gamma rays go straight.', `
<rect x="30" y="210" width="190" height="140" rx="10" fill="#8E9BAD" stroke="${C.navy}" stroke-width="6"/><circle cx="130" cy="280" r="22" fill="${C.gold}" stroke="${C.navy}" stroke-width="5"/><path d="M152 280H220" stroke="#fff" stroke-width="16"/>${tx(125, 396, 'Radioactive', 28, mid)}${tx(125, 430, 'source in lead', 28, mid)}
<rect x="330" y="92" width="350" height="26" fill="${C.sky}" stroke="${C.navy}" stroke-width="5"/>${tx(505, 72, 'Negative plate (−)', 30, fat + ' ' + mid)}<rect x="330" y="442" width="350" height="26" fill="${C.gold}" stroke="${C.navy}" stroke-width="5"/>${tx(505, 512, 'Positive plate (+)', 30, fat + ' ' + mid)}
<path d="M220 280H900" stroke="#1B6E3C" stroke-width="8" stroke-dasharray="4 14" stroke-linecap="round"/><path d="M220 276H330Q560 272 900 176" fill="none" stroke="${C.pen}" stroke-width="10"/><path d="M220 284H330Q520 290 680 430L716 468" fill="none" stroke="${C.blue}" stroke-width="7" stroke-dasharray="22 10"/>
${tx(915, 180, 'α', 46, fat)}${tx(915, 294, 'γ', 46, fat)}${tx(728, 500, 'β', 46, fat)}`)}</figure>
${table('Three kinds of radiation', ['Ray', 'Charge', 'What it is'], [['α, alpha', 'Positive', 'Heavy particles'], ['β, beta', 'Negative', 'Electrons'], ['γ, gamma', 'None', 'High-energy rays, not particles']], { reveal: 1 })}</div>
${p('Becquerel found this in uranium in 1896. The α particle became the tool that opened up the atom.', 'lead')}`,
  { notes: 'Page 43, Figure 2.6. Which way each one bends gives its charge. How much it bends says something about its mass: α particles are heavy, so they bend less. Röntgen’s X rays came a year earlier and are not bent either.' });

vote('unknown', '2.2 Subatomic particles', 'A mystery beam passes between charged plates and bends slightly toward the negative plate. What is it?', { c: ['Alpha particles', 'Beta particles', 'Gamma rays', 'A cathode ray'], a: 1, why: 'Opposite charges attract, so the beam is positive. Only α particles are. Beta particles and cathode rays are both electrons and bend the other way. Gamma rays have no charge, so they go straight.', notes: 'Choices 2 and 4 are the same particle, which is a good thing to notice out loud.' });

slide('models', '2.2 Subatomic particles', 'What does the inside of an atom look like?', `
<div class="two mid"><figure>${svg(900, 470, 'Two models of the atom. Left, the plum-pudding model: a ball of spread-out positive charge with electrons dotted through it. Right, a question mark inside an empty circle.', `
<circle cx="225" cy="215" r="180" fill="#FFE680" stroke="${C.navy}" stroke-width="6"/>${[[150, 120], [280, 110], [215, 200], [110, 220], [335, 215], [170, 300], [290, 300], [225, 355], [372, 140 + 150]].slice(0, 8).map(([x, y]) => ball(x, y, 20, 'e')).join('')}${tx(225, 446, 'Plum pudding', 36, fat + ' ' + mid)}<circle cx="675" cy="215" r="180" fill="#fff" stroke="${C.navy}" stroke-width="6" stroke-dasharray="18 12"/>${tx(675, 270, '?', 160, fat + ' ' + mid)}${tx(675, 446, 'Something else', 36, fat + ' ' + mid)}`)}</figure>
<div class="stack">${box('Thomson’s model', p('Atoms are neutral, so the negative electrons must sit in something positive. Perhaps the positive charge fills the whole atom, like the batter in a blueberry muffin.'))}${box('Rutherford’s test', p('Fire heavy, positive α particles at gold foil so thin that light comes through. Watch where they land.'), 'blue')}</div></div>
<div class="box gold">${p('**Predict in your notes:** if the positive charge is spread thin, what will the α particles do?')}</div>`,
  { notes: 'Page 43. Give them a full minute to draw the paths. The plum-pudding prediction: nearly straight through, every time, because spread-out charge pushes too weakly to turn a fast, heavy particle.' });

live('lab-foil', '2.2 Subatomic particles', 'Fire α particles at gold', 'Two models, the same 200 shots. Which one could send a particle back?', 'foil', 'Each run lasts under four seconds. Fire at the plum pudding first. The paths use the real repulsion law, with nuclei made far too large so the rare events show up in 200 shots. Rutherford reported about 1 in 20,000 turned through an average of 90 degrees (Philosophical Magazine, 1911). Figure 2.7, page 44.');

vote('empty', '2.2 Subatomic particles', 'Most α particles went straight through the gold foil. What does that tell you?', { c: ['Atoms carry no charge', 'Atoms are mostly empty', 'Charge is spread evenly', 'α particles are very light'], a: 2, why: 'They met nothing heavy on the way through. The few that bounced back show that the positive charge and nearly all of the mass sit in one tiny center, the nucleus.', notes: 'Choice 3 is the plum pudding again. It does explain the ones that go straight, but it cannot explain even one that comes back.' });

slide('nucleus', '2.2 Subatomic particles', 'How small is the nucleus?', `
<figure>${svg(1700, 400, 'Two football fields end to end, 200 meters in all, with a single blueberry at the center. The blueberry is the nucleus and the 200 meters is the width of the atom.', `
<rect x="20" y="60" width="1660" height="250" rx="16" fill="#DDEBD9" stroke="${C.navy}" stroke-width="5"/>${Array.from({ length: 19 }, (_, i) => `<path d="M${103 + i * 83} 62V308" stroke="#fff" stroke-width="5"/>`).join('')}<path d="M850 62V308" stroke="${C.navy}" stroke-width="5"/><circle cx="850" cy="185" r="9" fill="${C.blue}" stroke="${C.navy}" stroke-width="2"/><path d="M1010 132L868 178" stroke="${C.navy}" stroke-width="5"/><rect x="1014" y="92" width="420" height="62" rx="12" fill="#fff" stroke="${C.navy}" stroke-width="4"/>${tx(1224, 135, 'nucleus: one blueberry', 32, fat + ' ' + mid)}<path d="M20 344V376M1680 344V376M20 360H700M1000 360H1680" stroke="${C.navy}" stroke-width="5"/>${tx(850, 372, 'atom: 200 m', 36, fat + ' ' + mid)}`)}</figure>
<div class="two">${box('The numbers', `${p('Radius of an atom: about {100 pm}. Of its nucleus: about {5 × 10^−3 pm}.')}${EQ(['atom ÷ nucleus =', F([['100', 'pm', 1]], [['5 × 10^−3', 'pm', 1]]), '= 2 × 10^4'], { cls: 'sm' })}`)}
${box('Scale it up', `${p('Make the nucleus a blueberry {1 cm} across. Then the atom is')}${EQ([{ t: '1', u: 'cm' }, '× 2 × 10^4 =', { t: '2 × 10^4', u: 'cm' }, '=', { t: '200', u: 'm' }], { cls: 'sm' })}${p('wide, over two football fields. The blueberry holds nearly all the mass.')}`)}</div>`,
  { notes: 'Page 44. The book uses a marble in the Superdome. The ratio has no unit because picometers cancel. A field of play is 91 m long, so 200 m is a little over two. The blueberry in the picture is still drawn too big.' });

slide('neutron', '2.2 Subatomic particles', 'Helium weighs too much', `
<div class="two mid"><figure>${svg(900, 430, 'Hydrogen has one proton and a mass of 1. Helium has two protons, so you might expect a mass of 2, but its measured mass is 4. Two question marks stand for the missing mass.', `
<rect x="10" y="20" width="390" height="390" rx="28" fill="${C.mist}"/><rect x="440" y="20" width="450" height="390" rx="28" fill="${C.mist}"/>${tx(205, 78, 'Hydrogen', 38, fat + ' ' + mid)}${ball(205, 190, 46, 'p')}${tx(205, 320, '1 proton', 34, mid)}${tx(205, 372, 'mass 1', 40, fat + ' ' + mid)}
${tx(665, 78, 'Helium', 38, fat + ' ' + mid)}${ball(560, 190, 46, 'p')}${ball(660, 190, 46, 'p')}<circle cx="775" cy="190" r="62" fill="#fff" stroke="${C.pen}" stroke-width="6" stroke-dasharray="14 10"/>${tx(775, 212, '?', 64, fat + ' ' + mid)}${tx(665, 320, '2 protons', 34, mid)}${tx(665, 372, 'mass 4, not 2', 40, fat + ' ' + mid)}`)}</figure>
<div class="stack">${p('Twice the protons should mean twice the mass. The measured ratio is 4 to 1.', 'lead')}<div class="box step">${p('**1932:** James Chadwick fired α particles at a thin sheet of beryllium. Out came particles with no charge and slightly more mass than a proton.')}</div><div class="box gold step">${p('**The neutron.** Helium has two of them.')}</div><p class="step">${t('**Why so late?** Every earlier experiment found particles by pushing them with charge. A neutron does not feel the push.')}</p></div></div>`,
  { notes: 'Page 45. Ask the class to propose an explanation for the missing mass before the first click. Some will suggest extra proton and electron pairs in the nucleus, which is what many physicists believed until 1932.' });

slide('three', '2.2 Subatomic particles', 'Three particles build every atom', `
${table('Subatomic particles', ['Particle', 'Where', 'Charge', 'Mass in amu', 'Mass in grams'], [['Proton', 'Nucleus', '+1', '{1.0073 amu}', '{1.67262 × 10^−24 g}'], ['Neutron', 'Nucleus', '0', '{1.0087 amu}', '{1.67493 × 10^−24 g}'], ['Electron', 'Around it', '−1', '{5.4858 × 10^−4 amu}', '{9.10938 × 10^−28 g}']], { hide: 1, reveal: 1 })}
<div class="three">${box('Mass', p('Protons and neutrons weigh about {1 amu} each. Electrons hardly count.'))}${box('Charge', p('+1 means {+1.6022 × 10^−19 C}. −1 means the same size, opposite sign.'))}${box('Size', p('The electrons take up nearly all of the space.'))}</div>
<div class="box gold step">${p('**In a neutral atom,** the number of electrons equals the number of protons.')}</div>`,
  { notes: 'Table 2.1, page 45. Learn the first four columns; nobody needs to memorize the grams. The amu is defined in Section 2.5. For now, 1 amu is about the mass of one proton.' });

live('lab-who', '2.2 Subatomic particles', 'Who found that out?', 'Hold up 1 to 4 fingers for the bins from left to right.', 'sort', 'Eight cards in random order. The gold card to argue about is the electron’s mass: it needed Millikan’s charge and Thomson’s ratio together.', 'data-deck="who"');

/* ---------------------------------------------------------------- 2.3 */
slide('symbol', '2.3 Atomic number, mass number, isotopes', 'Two numbers describe any nucleus', `
<div class="two mid"><figure>${svg(900, 470, 'The general nuclear symbol: X is the element, A is the mass number at the upper left and Z is the atomic number at the lower left. Beside it, carbon with mass number 12 and atomic number 6.', `
<g fill="${C.blue}" font-weight="800"><text x="250" y="300" font-size="260">X</text><text x="236" y="152" font-size="100" text-anchor="end">A</text><text x="236" y="316" font-size="100" text-anchor="end">Z</text><text x="680" y="300" font-size="260">C</text><text x="666" y="152" font-size="100" text-anchor="end">12</text><text x="666" y="316" font-size="100" text-anchor="end">6</text></g>${tx(20, 50, 'Mass number', 34, fat)}${tx(20, 392, 'Atomic number', 34, fat)}${tx(770, 420, 'carbon-12', 40, fat + ' ' + mid)}<path d="M120 64L160 84M120 356L160 332" stroke="${C.navy}" stroke-width="5"/>`)}</figure>
<div class="stack">${box('Atomic number, Z', p('The number of **protons**. It decides the element: 6 protons is carbon, always.'))}${box('Mass number, A', p('**Protons + neutrons.** It counts particles, so it is always a whole number.'))}${box('', `<p style="font-size:4.4rem;font-weight:700">${N('neutrons = A − Z')}</p>`, 'gold')}</div></div>
${p('Carbon-12 has {12 − 6 = 6} neutrons. The Z is often left off, because the symbol already tells you.', 'lead')}`,
  { notes: 'Page 46. Mass number is a count, not a mass. Students mix it up with atomic mass all semester, so say it now and again in Section 2.5.' });

slide('isotopes', '2.3 Atomic number, mass number, isotopes', 'Same element, different mass', `
<div class="three">${[['Hydrogen-1', 'protium', 1, 0, '[[1 1 H]]', '99.99% of hydrogen atoms'], ['Hydrogen-2', 'deuterium', 1, 1, '[[2 1 H]]', 'about 1 atom in 6,400'], ['Hydrogen-3', 'tritium', 1, 2, '[[3 1 H]]', 'radioactive, only traces']].map(([a, b, q, n, s, d]) => `<div class="box" style="align-items:center;text-align:center"><figure style="width:50%">${svg(300, 150, a + ' nucleus: 1 proton and ' + n + ' neutron' + (n === 1 ? '' : 's'), n === 2 ? ball(150, 50, 32, 'p') + ball(118, 106, 32, 'n') + ball(182, 106, 32, 'n') : cluster(150, 80, 34, q, n))}</figure><h3>${a}, ${b}</h3><p style="font-size:5.4rem;color:${C.blue};font-weight:700;line-height:1.1">${t(s)}</p><p class="small">1 proton, ${n} neutron${n === 1 ? '' : 's'}<br>${d}</p></div>`).join('')}</div>
${p('**Isotopes** are atoms of one element with different numbers of neutrons.', 'lead')}
<div class="two">${box('Almost the same chemistry', p('Chemistry depends on electrons and protons. Isotopes have the same number of both.'))}${box('Different mass, different nucleus', p('One isotope may be stable while another is radioactive.'))}</div>`,
  { notes: 'Page 46. Hydrogen is the only element whose isotopes have names of their own. In the pictures, gold with a plus sign is a proton and white is a neutron. Uranium is the other example in the book: 143 neutrons in uranium-235 and 146 in uranium-238.' });

slide('ex-count', '2.3 Atomic number, mass number, isotopes', 'Worked problem: count the particles', `
${p('Each atom is neutral. Work across the row, then click to check it.', 'lead')}
${table('Particles in four atoms', ['Atom', 'Z', 'A', 'Protons', 'Neutrons, A − Z', 'Electrons'], [['[[19 9 F]], in toothpaste', '9', '19', '9', '{19 − 9 = 10}', '9'], ['[[56 26 Fe]], in steel', '26', '56', '26', '{56 − 26 = 30}', '26'], ['[[60 27 Co]], treats cancer', '27', '60', '27', '{60 − 27 = 33}', '27'], ['[[131 53 I]], treats the thyroid', '53', '131', '53', '{131 − 53 = 78}', '53']], { hide: 1, reveal: 3 })}
<div class="box gold step">${p('**Given only “iodine-131,”** where do you get the 53? From the periodic table.')}</div>`,
  { notes: 'One click per row. The same skill as Worked Example 2.1, page 47. The fluorine in toothpaste is in a compound, so there it is an ion. Here we count the neutral atom.' });

live('lab-atom', '2.3 Atomic number, mass number, isotopes', 'Build an atom', 'Which button changes the element? Which one changes only the mass?', 'atom', 'Eight atoms to build. Let the class call the numbers while one student drives. Check turns each step green when it is right. Press + on the neutrons several times and watch stable change to not stable. Gold with a plus is a proton, white is a neutron, blue with a minus is an electron.');

vote('isotope', '2.3 Atomic number, mass number, isotopes', 'Which two atoms are isotopes of one element? (p = protons, n = neutrons)', { c: ['18 p, 22 n and 20 p, 20 n', '17 p, 18 n and 17 p, 20 n', '8 p, 8 n and 7 p, 8 n', '6 p, 6 n and 12 p, 12 n'], a: 2, why: 'Isotopes have the same number of protons. Both atoms in choice 2 are chlorine: chlorine-35 and chlorine-37. The pair in choice 1 share a mass number, 40, but one is argon and the other is calcium.', notes: 'Choice 1 catches anyone who matches mass numbers. Choice 3 catches anyone who matches neutrons.' });

/* ---------------------------------------------------------------- 2.4 */
slide('forces', '2.4 Nuclear stability', 'Why does a nucleus hold together at all?', `
<div class="two mid"><figure>${svg(900, 440, 'A nucleus with two labeled effects. Arrows pointing apart between two protons show repulsion. A band holding neighboring protons and neutrons together shows short-range attraction.', `
${cluster(225, 190, 38, 6, 7)}${tx(225, 428, 'Protons packed side by side', 30, mid)}
${ball(590, 110, 40, 'p')}${ball(760, 110, 40, 'p')}<path d="M530 110H484M820 110H866" stroke="${C.pen}" stroke-width="10"/><path d="M462 110l30 -18v36zM888 110l-30 -18v36z" fill="${C.pen}"/>${tx(675, 202, 'Repulsion: plus pushes plus', 30, fat + ' ' + mid)}
${ball(640, 300, 40, 'p')}${ball(716, 300, 40, 'n')}<path d="M520 300H566M836 300H790" stroke="${C.blue}" stroke-width="10"/><path d="M592 300l-30 -18v36zM764 300l30 -18v36z" fill="${C.blue}"/>${tx(675, 392, 'Attraction: only to neighbors', 30, fat + ' ' + mid)}`)}</figure>
<div class="stack">${box('A tug of war', `${p('Protons **repel** each other.')}${p('All nuclear particles **attract** their close neighbors.')}${p('If attraction wins, the nucleus is stable. If not, it breaks down and gives off radiation.')}`)}${box('', p('**Neutrons are the glue:** they add attraction and no repulsion.'), 'gold')}</div></div>
${p('**Long reach against short reach:** every proton pushes on every other proton, but attraction stops at the next neighbor. That is why big nuclei need extra neutrons.', 'lead')}`,
  { notes: 'Page 48. The repulsion is the same law that bent the α particles. The attraction acts only over about the width of a nucleon or two. Ask: which grows faster as a nucleus gets bigger?' });

slide('dense', '2.4 Nuclear stability', 'Worked problem: one very heavy grain of sand', `
${p('A nucleus has a density of about {2 × 10^14 g/cm^3}. Suppose a grain of sand, {1 × 10^−3 cm^3}, were packed that tightly. What would it weigh?', 'lead')}
${work('q-dense', [{ t: '1 × 10^−3', u: 'cm^3', x: 1 }, '×', F([['2 × 10^14', 'g']], [['1', 'cm^3', 1]]), { ans: '2 × 10^11 g' }], 'Cubic centimeters cancel, and grams are left.')}
<div class="box gold step">${p('That is 200,000 metric tons, about the mass of **two aircraft carriers**, in one grain of sand. Nearly all of the mass of everything you can touch is packed this way, in specks far too small to see.')}</div>`,
  { notes: 'Page 48. For comparison, iridium, one of the densest elements, is 22.6 g/cm³. 2 × 10¹¹ g is 2 × 10⁸ kg, or 2 × 10⁵ metric tons. A Nimitz-class carrier is about 100,000 tons.' });

slide('rules', '2.4 Nuclear stability', 'Which nuclei last?', `
<div class="two"><div class="stack">${box('Clues to a stable nucleus', steps(['**Enough neutrons.** About 1 for each proton up to Z = 20. Heavier nuclei need more, up to about 1.5.', '**A magic number** of protons or neutrons: 2, 8, 20, 50, 82 or 126.', '**Even numbers** of both.', '**Z of 82 or less.** Every isotope beyond lead is radioactive, and so are all isotopes of technetium (43) and promethium (61).']))}</div>
${table('Stable isotopes, counted by odd and even (Burdge and Overby, Table 2.2)', ['Protons', 'Neutrons', 'Stable isotopes'], [['Odd', 'Odd', '4'], ['Odd', 'Even', '50'], ['Even', 'Odd', '53'], { c: ['Even', 'Even', '164'], hi: 1 }], { reveal: 2 })}</div>
${p('**Tin** has a magic 50 protons and 10 stable isotopes. **Antimony**, next door with 51, has 2.', 'lead')}`,
  { notes: 'Pages 48 and 49. Have them guess the last column first. The four odd-odd survivors are hydrogen-2, lithium-6, boron-10 and nitrogen-14. Bismuth-209 (Z = 83) was thought stable until 2003; its half-life is 2.01 × 10¹⁹ years, about a billion times the age of the universe. Counts vary slightly from source to source, because a few isotopes decay too slowly to agree on.' });

live('lab-belt', '2.4 Nuclear stability', 'Explore the belt of stability', 'Each mark is one stable isotope. Where does the belt leave the line, and where does it end?', 'belt', 'Step 1: try 43, 50, 51, 61 and 82 protons. Step 2 shows where heavier nuclei pull away from equal numbers. Step 3 marks the magic numbers. Step 4 is a ten-question quiz in random order. The lab plots the 253 isotopes that have never been seen to decay; the table in the book counts 271, because it includes a few with immensely long half-lives. Figure 2.9, page 49.');

vote('pet', '2.4 Nuclear stability', 'Three of these are stable. Which one is radioactive? (p = protons, n = neutrons)', { c: ['Oxygen-16: 8 p, 8 n', 'Fluorine-18: 9 p, 9 n', 'Tin-118: 50 p, 68 n', 'Lead-208: 82 p, 126 n'], a: 2, why: 'Both numbers are odd. Half of any sample of fluorine-18 is gone in about 110 minutes, so hospitals make it fresh for PET scans. Every other choice has a magic number.', notes: 'Many will pick lead-208 because it is heavy. It is doubly magic, and it is the heaviest stable isotope.' });

/* ---------------------------------------------------------------- 2.5 */
slide('amu', '2.5 Average atomic mass', 'Atoms get a mass unit of their own', `
<div class="two">${box('One atomic mass unit', `<p style="font-size:4.2rem;font-weight:700;color:${C.blue}">${N('1 amu = 1.6605 × 10^−24 g')}</p>${p('Defined as exactly one-twelfth of the mass of one carbon-12 atom.')}${p('So one carbon-12 atom is exactly {12 amu}.')}`)}
${table('Mass number is not quite mass', ['Isotope', 'A', 'Measured mass'], [['Hydrogen-1', '1', '{1.0078 amu}'], { c: ['Carbon-12', '12', '{12 amu}, exactly'], hi: 1 }, ['Oxygen-16', '16', '{15.9949 amu}'], ['Chlorine-35', '35', '{34.9689 amu}']], { reveal: 2 })}</div>
<div class="two">${box('Mass number', p('A count of particles. Always a whole number, with no unit.'))}${box('Atomic mass', p('A measurement. Close to the mass number, but whole only for carbon-12.'))}</div>
<div class="box gold step">${p('**Then why does the periodic table say {12.01 amu} for carbon?**')}</div>`,
  { notes: 'Page 50. Leave the last question hanging. The answer, about 1% carbon-13, is the next slide’s idea.' });

slide('weighted', '2.5 Average atomic mass', 'You already know this math: it is your grade', `
<div class="two">${box('A course grade', `${p('Homework counts 20%, and you have 95 points. Exams count 80%, and you have 75 points.')}${p('Not {(95 + 75) ÷ 2 = 85}. Exams count more.')}<div class="step">${EQ(['0.20 ×', { t: '95', u: 'points' }, '=', { t: '19', u: 'points' }], { cls: 'sm' })}${EQ(['0.80 ×', { t: '75', u: 'points' }, '=', { t: '60', u: 'points' }], { cls: 'sm' })}<p style="margin-top:1rem"><b>Grade: 79 points</b></p></div>`)}
${box('Chlorine', `${p('75.76% of chlorine atoms are chlorine-35, and 24.24% are chlorine-37.')}${p('The average must sit closer to 35.')}<div class="step">${EQ(['0.7576 ×', { t: '34.9689', u: 'amu' }, '=', { t: '26.49', u: 'amu' }], { cls: 'sm' })}${EQ(['0.2424 ×', { t: '36.9659', u: 'amu' }, '=', { t: '8.96', u: 'amu' }], { cls: 'sm' })}<p style="margin-top:1rem"><b>Average: 35.45 amu</b></p></div>`, 'blue')}</div>
<div class="box gold step"><p><b>Average atomic mass</b> = the sum, over every isotope, of (fraction of atoms) × (mass of that isotope)</p></div>`,
  { notes: 'Pages 50 and 51. Turn each percentage into a fraction first: divide by 100. 26.49 + 8.96 = 35.45. The fractions must add to 1, which is a quick check worth making into a habit.' });

slide('ms', '2.5 Average atomic mass', 'How do we know the percentages?', `
<div class="two l6040 mid"><figure>${svg(1000, 480, 'A mass spectrometer. Atoms enter at the left, are ionized, sped up, and bent by a magnet. Lighter ions bend more and heavier ions bend less, so each isotope hits a different place on the detector.', `
<rect x="10" y="316" width="180" height="108" rx="16" fill="${C.mist}" stroke="${C.blue}" stroke-width="5"/>${tx(100, 362, '1. Ionize', 30, fat + ' ' + mid)}${tx(100, 400, 'the atoms', 27, mid)}<path d="M190 370H226" stroke="${C.navy}" stroke-width="7"/><path d="M238 370l-22 -13v26z" fill="${C.navy}"/><rect x="240" y="316" width="200" height="108" rx="16" fill="${C.mist}" stroke="${C.blue}" stroke-width="5"/>${tx(340, 362, '2. Speed up', 30, fat + ' ' + mid)}${tx(340, 400, 'the ions', 27, mid)}
<rect x="490" y="180" width="230" height="250" rx="12" fill="#D5DCE6" stroke="${C.navy}" stroke-width="5"/>${tx(605, 470, '3. Bend with a magnet', 30, fat + ' ' + mid)}<path d="M870 100V350" stroke="${C.navy}" stroke-width="14"/>${tx(985, 76, '4. Detect and count', 30, fat + ' text-anchor="end"')}
<g fill="none" stroke-width="7"><path d="M440 370H490A400 400 0 0 0 720 297L864 196" stroke="${C.pen}"/><path d="M440 370H490A520 520 0 0 0 720 316L864 245" stroke="#1B6E3C" stroke-dasharray="20 8"/><path d="M440 370H490A700 700 0 0 0 720 331L864 281" stroke="${C.blue}" stroke-dasharray="6 8"/></g>${tx(888, 202, 'lightest', 28)}${tx(888, 250, 'middle', 28)}${tx(888, 298, 'heaviest', 28)}`)}</figure>
<figure>${svg(640, 480, 'Mass spectrum of magnesium: a tall peak at 23.99 atomic mass units, 78.99 percent; a short peak at 24.99, 10.00 percent; and a short peak at 25.98, 11.01 percent.', `
<path d="M50 400H610" stroke="${C.ink}" stroke-width="5"/>${[[130, 78.99, '23.99', '78.99%'], [320, 10, '24.99', '10.00%'], [510, 11.01, '25.98', '11.01%']].map(([x, h, m, q]) => `<rect x="${x - 26}" y="${400 - h * 4}" width="52" height="${h * 4}" fill="${C.gold}" stroke="${C.navy}" stroke-width="4"/>${tx(x, 386 - h * 4, q, 30, fat + ' ' + mid)}${tx(x, 440, m, 30, mid)}`).join('')}${tx(330, 474, 'Mass (amu)', 28, mid)}${tx(390, 90, 'Magnesium', 38, fat + ' ' + mid)}`)}</figure></div>
${p('Same trick as Thomson: a magnet bends a moving charge. A lighter ion bends more, so each isotope lands in its own spot. **The height of a peak tells how common the isotope is.**', 'lead')}`,
  { notes: 'The box on page 51 tells this story with neon, the first element found to have stable isotopes. Mass spectrometers are also used for drug tests, for dating rocks and in protein research.' });

slide('ex-mg', '2.5 Average atomic mass', 'Worked problem: the average mass of magnesium', `
${p('Use the spectrum of magnesium to find its average atomic mass.', 'lead')}
${table('Magnesium isotopes', ['Isotope', 'Percent', 'Fraction', 'Mass', 'Fraction × mass'], [['Magnesium-24', '78.99%', '0.7899', '{23.9850 amu}', '{18.95 amu}'], ['Magnesium-25', '10.00%', '0.1000', '{24.9858 amu}', '{2.499 amu}'], ['Magnesium-26', '11.01%', '0.1101', '{25.9826 amu}', '{2.861 amu}']], { hide: 1, reveal: 4 })}
${EQ(['Average =', { t: '18.95', u: 'amu' }, '+', { t: '2.499', u: 'amu' }, '+', { t: '2.861', u: 'amu' }, { ans: '24.31 amu' }], { step: 1 })}
<div class="box gold step">${p('**Does it make sense?** The answer must lie between {23.99 amu} and {25.98 amu}, and close to the most common isotope. It does.')}</div>`,
  { notes: 'Keep all the digits in the calculator: 18.9458 + 2.4986 + 2.8607 = 24.3051, which rounds to 24.31. Estimate first: mostly 24, so the answer is a little above 24. Worked Example 2.2, page 50, does the same with oxygen.' });

live('lab-mix', '2.5 Average atomic mass', 'Mix isotopes until the average is right', 'Which isotope is more common? Decide from the periodic table mass alone.', 'mix', 'Read the problem backward: the periodic table gives the average, and the class finds the percentages. Chlorine lands near 24% chlorine-37, copper near 31% copper-65, boron near 80% boron-11.');

vote('silver', '2.5 Average atomic mass', 'The periodic table lists silver as 107.9 amu. You pick out one silver atom. What is its mass?', { c: ['Exactly 107.9 amu', '106.9 amu or 108.9 amu', 'Anything in between', '107.9 g'], a: 2, why: 'Natural silver is about half silver-107 and half silver-109. The 107.9 is an average, and no single atom has it, just as no family has 1.9 children.', notes: 'Choice 4 sets up Section 2.7, where 107.9 g turns out to be the mass of a whole mole.' });

/* ---------------------------------------------------------------- 2.6 */
slide('box', '2.6 The periodic table', 'One box, then the whole table', `
<div class="two mid"><figure>${svg(900, 500, 'The periodic table box for copper: atomic number 29 at the top, the symbol Cu, the name Copper, and the average atomic mass 63.55 at the bottom.', `
<rect x="60" y="30" width="360" height="440" rx="20" fill="#fff" stroke="${C.navy}" stroke-width="8"/><text x="96" y="116" font-size="72" font-weight="700" fill="${C.ink}">29</text><text x="240" y="290" font-size="180" font-weight="800" fill="${C.blue}" text-anchor="middle">Cu</text>${tx(240, 362, 'Copper', 46, mid)}${tx(240, 436, '63.55', 56, fat + ' ' + mid)}
<path d="M200 92H500M350 250H500M350 416H500" stroke="${C.line}" stroke-width="5"/>${tx(516, 86, 'Atomic number, Z', 34, fat)}${tx(516, 126, '29 protons', 30)}${tx(516, 244, 'Symbol', 34, fat)}${tx(516, 284, 'from Latin, cuprum', 30)}${tx(516, 410, 'Average atomic mass', 34, fat)}${tx(516, 450, '63.55 amu', 30)}`)}</figure>
<div class="stack">${box('Period', p('A row. Seven of them, read left to right in order of atomic number.'))}${box('Group', p('A column. Elements in a group have **similar chemical properties**.'))}${box('', p('The stair-step line on the right separates **metals** from **nonmetals**. The **metalloids** sit along it.'), 'gold')}</div></div>
${p('118 elements: mostly metals, 17 nonmetals and a handful of metalloids.', 'lead')}`,
  { notes: 'Pages 52 and 53, Figure 2.10. The book counts boron, silicon, germanium, arsenic, antimony, tellurium, polonium and astatine as metalloids. Other sources leave out the last two. The lab follows the book.' });

slide('families', '2.6 The periodic table', 'Six families worth knowing by name', `
${table('Groups with names', ['Family', 'Group', 'Members you know', 'What they have in common'], [['Alkali metals', '1, not H', 'Li, Na, K', 'Soft metals that react fast with water'], ['Alkaline earth metals', '2', 'Mg, Ca, Ba', 'Reactive metals, found only in compounds'], ['Transition metals', '3 to 11', 'Fe, Cu, Ag, Au', 'Most everyday metals, many colored compounds'], ['Chalcogens', '16', 'O, S, Se', 'From essential (O) to toxic (Po)'], ['Halogens', '17', 'F, Cl, Br, I', 'Very reactive nonmetals'], ['Noble gases', '18', 'He, Ne, Ar', 'Colorless gases that hardly ever react']], { hide: 1, reveal: 2 })}
<div class="two">${box('Metals', p('Good conductors of heat and electricity. Most of the table.'))}${box('Nonmetals', p('Poor conductors. Upper right, plus hydrogen.'))}</div>`,
  { notes: 'Pages 53 and 54. Cover the last two columns and ask for members first. This book counts Groups 3 to 11 as transition metals. Some books include Group 12. Go with the book on tests.' });

live('lab-table', '2.6 The periodic table', 'Find it on the table', 'Light up a family, or race to find an element: first team to point at it gets the point.', 'ptable', 'The buttons across the top light up one kind or one family. Find an element gives a clue such as “the halogen in period 3.” Masses are in amu, to the digits in the book’s table. Keyboard users move through the table with the arrow keys.');

vote('pair', '2.6 The periodic table', 'Which pair would you expect to behave most alike?', { c: ['Calcium and potassium', 'Sulfur and chlorine', 'Calcium and strontium', 'Carbon and nitrogen'], a: 3, why: 'They share Group 2. Elements in the same column have similar chemistry, so the body can put strontium into bone in place of calcium. The other pairs are only neighbors in a row.', notes: 'Have students find all eight elements on their own table before voting.' });

live('lab-kind', '2.6 The periodic table', 'Metal, metalloid or nonmetal?', 'One finger for the left bin, two for the middle, three for the right. Use the table, not a guess.', 'sort', 'Ten cards in random order. Mercury and bromine are the two that are liquid at 25 °C, and they fall in different bins.', 'data-deck="kind"');

/* ---------------------------------------------------------------- 2.7 */
slide('mole', '2.7 The mole and molar mass', 'The mole is a counting word', `
<div class="two">${table('Words that stand for a number', ['Word', 'How many', 'Good for'], [['pair', '2', 'shoes'], ['dozen', '12', 'eggs'], ['ream', '500', 'sheets of paper'], { c: ['**mole**', '{6.022 × 10^23}', 'atoms and molecules'], hi: 1 }], { hide: 1 })}
<div class="stack">${box('Avogadro’s number', `<p style="font-size:4.4rem;font-weight:700;color:${C.blue}">${N('1 mol = 6.022 × 10^23')}</p>${p('That is how many atoms are in exactly {12 g} of carbon-12.')}`)}${box('Why so huge?', p('Because atoms are so small. One mole of aluminum atoms is a lump you can close your hand around.'))}</div></div>
<div class="box gold step">${p('**One mole of pennies,** stacked, would be about 97,000 light-years tall. Our galaxy is about 100,000 light-years across.')}</div>`,
  { notes: 'Page 54. A penny is 1.52 mm thick: 6.022 × 10²³ × 1.52 × 10⁻³ m = 9.15 × 10²⁰ m, and one light-year is 9.46 × 10¹⁵ m, so 97,000 light-years. The exact value in use since 2019 is 6.02214076 × 10²³. One mole of aluminum is 10.0 cm³.' });

slide('weigh', '2.7 The mole and molar mass', 'Count by weighing', `
${p('Nobody counts a jar of pennies one by one. You weigh it.', 'lead')}
<div class="two">${box('Pennies', `${p('One penny has a mass of {2.500 g}. The pennies in a jar weigh {1430. g}.')}${work('q-pen', [{ t: '1430.', u: 'g', x: 1 }, '×', F([['1', 'penny']], [['2.500', 'g', 1]]), { ans: '572 pennies' }], 'Grams cancel, and pennies are left.', 'sm')}`)}
${box('Atoms', `${p('One copper atom averages {63.55 amu}. Too small to weigh, but a mole of them is easy.')}<div class="step">${EQ([{ t: '1', u: 'mol Cu' }, '=', { t: '63.55', u: 'g Cu' }], { cls: 'sm' })}${p('Weigh out {63.55 g} of copper, and you have counted {6.022 × 10^23} atoms.')}</div>`, 'blue')}</div>
${p('A balance is the chemist’s atom counter.', 'lead')}`,
  { notes: 'Page 56 does this with nails. Bank coin machines and hardware stores do it too. A penny made since 1982 is 2.500 g.' });

slide('molar', '2.7 The mole and molar mass', 'Same number, two units', `
${table('Read both masses from one number on the periodic table', ['Element', 'One atom, on average', 'One mole of atoms'], [['Helium', '{4.003 amu}', '{4.003 g}'], ['Carbon', '{12.01 amu}', '{12.01 g}'], ['Aluminum', '{26.98 amu}', '{26.98 g}'], ['Gold', '{197.0 amu}', '{197.0 g}']], { hide: 1, reveal: 2 })}
<div class="two">${box('Molar mass', `${p('The mass of one mole, in grams per mole.')}<p style="font-size:4rem;font-weight:700;color:${C.blue}">${N('Al: 26.98 g/mol')}</p>`)}
${box('Why the numbers match', `${p('Avogadro’s number was chosen that way:')}${EQ([{ t: '6.022 × 10^23', u: 'amu', x: 1 }, '×', F([['1.6605 × 10^−24', 'g']], [['1', 'amu', 1]]), '=', { t: '1.000', u: 'g' }], { cls: 'xs' })}`)}</div>
<div class="box gold">${p('**Every molar mass is a conversion factor:** {26.98 g Al} = {1 mol Al}. Write it either way up.')}</div>`,
  { notes: 'Pages 55 and 56. amu for one atom, grams for one mole. Link back to the silver vote: one atom is about 107 or 109 amu, one mole is 107.9 g.' });

live('lab-mole', '2.7 The mole and molar mass', 'Weigh out some moles', 'Before each change: will the mass go up, go down or stay the same? Will the number of atoms?', 'mole', 'Set 1 mol, then change the element: the atom count stays put while the mass moves. Then line up all six. Block sizes come from real densities, so the gold block is small and heavy. Carbon here is graphite.');

slide('ex-ti', '2.7 The mole and molar mass', 'Worked problem: grams to moles', `
${p('A titanium hip implant has a mass of {125 g}. How many moles of titanium is that? The periodic table gives {47.87 g/mol}.', 'lead')}
${p('**Plan:** grams → moles. Put grams on the bottom so that they cancel.')}
${work('q-ti', [{ t: '125', u: 'g Ti', x: 1 }, '×', F([['1', 'mol Ti']], [['47.87', 'g Ti', 1]]), { ans: '2.61 mol Ti' }], 'Grams of titanium cancel, and moles of titanium are left.')}
<div class="box gold step">${p('**Does it make sense?** {125 g} is between two and three times {47.87 g}, so the answer should be between 2 and 3 moles. It is.')}</div>`,
  { notes: '125 ÷ 47.87 = 2.611, so 2.61 mol with three significant figures. The estimate in the gold box is the habit to build. Compare with Worked Example 2.4, page 57.' });

slide('map', '2.7 The mole and molar mass', 'Every problem passes through moles', `
${wide('Map of conversions')}${svg(1700, 270, 'A map with three boxes in a row: grams, moles and atoms. Between grams and moles, use molar mass. Between moles and atoms, use Avogadro’s number. Arrows run both ways.', `
${[[20, 'Grams', 'what you weigh', C.mist, C.ink], [670, 'Moles', 'the go-between', C.gold, C.navy], [1320, 'Atoms', 'what reacts', C.mist, C.ink]].map(([x, a, b, f, c]) => `<rect x="${x}" y="50" width="360" height="170" rx="26" fill="${f}" stroke="${C.blue}" stroke-width="6"/><text x="${x + 180}" y="130" text-anchor="middle" font-size="56" font-weight="800" fill="${c}">${a}</text><text x="${x + 180}" y="184" text-anchor="middle" font-size="32" fill="${c}">${b}</text>`).join('')}
${[[390, 660, 'Molar mass', '(g/mol)'], [1040, 1310, 'Avogadro’s', 'number']].map(([a, b, n, m]) => `<path d="M${a} 116H${b - 18}M${a + 18} 156H${b}" stroke="${C.blue}" stroke-width="8"/><path d="M${b} 116l-26 -15v30zM${a} 156l26 -15v30z" fill="${C.blue}"/>${tx((a + b) / 2, 78, n, 34, fat + ' ' + mid)}${tx((a + b) / 2, 210, m, 34, fat + ' ' + mid)}`).join('')}`)}</figure>
<div class="two l6040">${box('Two bridges', `${EQ([F([['26.98', 'g Al']], [['1', 'mol Al']]), 'or', F([['1', 'mol Al']], [['26.98', 'g Al']])], { cls: 'sm' })}${EQ([F([['6.022 × 10^23', 'atoms Al']], [['1', 'mol Al']]), 'or', F([['1', 'mol Al']], [['6.022 × 10^23', 'atoms Al']])], { cls: 'sm' })}`)}
${box('How to choose', `${p('Write what you have, with its unit.')}${p('Pick the form that puts that unit on the **other side** of the fraction line.')}${p('There is no direct road from grams to atoms. Go through moles.')}`, 'blue')}</div>`,
  { notes: 'Figure 2.13, page 57. Have students copy this map. It will grow in Chapter 5 (compounds), Chapter 8 (reactions) and beyond, but moles stay in the middle.' });

slide('ex-si', '2.7 The mole and molar mass', 'Worked problem: grams to atoms', `
${p('A small solar cell contains {3.50 g} of silicon, {28.09 g/mol}. How many silicon atoms is that?', 'lead')}
${p('**Plan:** grams → moles → atoms')}
${work('q-si', [{ t: '3.50', u: 'g Si', x: 1 }, '×', F([['1', 'mol Si', 1]], [['28.09', 'g Si', 1]]), '×', F([['6.022 × 10^23', 'atoms Si']], [['1', 'mol Si', 1]]), { ans: '7.50 × 10^22 atoms Si' }], 'Grams of silicon cancel, moles of silicon cancel, and atoms of silicon are left.', 'sm')}
<div class="box gold step">${p('**Does it make sense?** {3.50 g} is about one-eighth of a mole, and one-eighth of {6 × 10^23} is {7.5 × 10^22}. Yes.')}</div>`,
  { notes: '3.50 ÷ 28.09 = 0.1246 mol. Times 6.022 × 10²³ = 7.503 × 10²². Two factors in one line, with no rounding in the middle. Compare with Worked Example 2.5, page 58.' });

slide('ex-one', '2.7 The mole and molar mass', 'Worked problem: the mass of one atom', `
${p('What is the mass, in grams, of one average gold atom? The molar mass of gold is {197.0 g/mol}.', 'lead')}
${p('**Plan:** atoms → moles → grams. This is the map, run backward.')}
${work('q-one', [{ t: '1', u: 'atom Au', x: 1 }, '×', F([['1', 'mol Au', 1]], [['6.022 × 10^23', 'atoms Au', 1]]), '×', F([['197.0', 'g Au']], [['1', 'mol Au', 1]]), { ans: '3.271 × 10^−22 g Au' }], 'Atoms of gold cancel, moles of gold cancel, and grams of gold are left.', 'sm')}
<div class="box gold step">${p('**Does it make sense?** One atom should weigh almost nothing, so a large negative power of ten is right. If you got {10^23} or {10^25}, a factor is upside down.')}</div>`,
  { notes: '197.0 ÷ 6.022 × 10²³ = 3.271 × 10⁻²² g. The most common error is multiplying by Avogadro’s number, which gives an atom heavier than the Moon. (The Moon is 7.3 × 10²⁵ g, and the wrong answer is 1.2 × 10²⁶ g.)' });

live('lab-chain', '2.7 The mole and molar mass', 'Build the conversion yourself', 'Flip a factor over, or add it. The units tell you when you have arrived.', 'chain', 'Five problems: grams to moles, moles to atoms, grams to atoms, atoms to grams, and milligrams to atoms. Ask which unit has to go before anyone touches a button. Wrong factors are allowed, so let the class see the units refuse to cancel.', 'data-set="ch2"');

vote('most', '2.7 The mole and molar mass', 'You have 10.0 g of each element. Which sample has the most atoms?', { c: ['Helium', 'Carbon', 'Iron', 'Gold'], a: 1, why: 'The lightest atoms take the most to reach 10.0 g. That is 2.50 mol of helium, 0.833 mol of carbon, 0.179 mol of iron and 0.0508 mol of gold.', notes: 'A good one to vote on, discuss and vote on again. Gold is the popular wrong answer. Ask: which takes more to fill a bucket, golf balls or basketballs?' });

/* ---------------------------------------------------------------- close */
live('showdown', 'Review', 'Chapter 2 showdown', 'Split the room into Team Blue and Team Gold. Everyone writes an answer before anyone speaks. Keep a periodic table handy.', 'showdown', 'Twenty questions, four from each category. Scores survive a page refresh. To keep everyone working, call on a random student for the team answer. If a team misses, the other team can steal.', 'data-set="ch2"');

slide('wrap', 'Review', 'What to take home', `
<div class="two l4060"><div class="stack">${box('Three things to know cold', `<p style="font-size:3.5rem;font-weight:700">${N('neutrons = A − Z')}</p><p style="font-size:3.5rem;font-weight:700">${N('1 mol = 6.022 × 10^23 atoms')}</p>${p('Average atomic mass in amu = molar mass in {g/mol}')}`)}${box('One habit', p('Grams to atoms, or back again? Go through moles, and let the units cancel.'), 'gold')}</div>
${table('Practice in Burdge and Overby, Chapter 2', ['Skill', 'Worked Examples', 'Section Review'], [['Protons, neutrons, electrons', '2.1 (page 47)', '2.3 (page 47)'], ['Nuclear stability', 'none', '2.4 (page 49)'], ['Average atomic mass', '2.2 (page 50)', '2.5 (page 52)'], ['Periodic table', 'none', '2.6 (page 54)'], ['Moles, grams and atoms', '2.3, 2.4 and 2.5 (pages 55–58)', '2.7 (page 58)']])}</div>
<div class="box blue">${p('**Exit question:** which has more atoms, {10.0 g} of copper or {10.0 g} of silver? Say why, without calculating.')}</div>`,
  { notes: 'Exit answer: copper, because each copper atom is lighter (63.55 amu against 107.9 amu), so it takes more of them to make 10.0 g. These slides, with every lab, open in any browser in a reading view, so students can go back through them at home.' });

module.exports = {
  title: 'Chapter 2: Atoms and the Periodic Table', S, POLLS, hand, bolt, scripts: ['math', 'elements', 'qrcode', 'live', 'labs', 'labs2', 'deck'],
  about: 'Interactive lecture slides for General Chemistry I, Chapter 2: subatomic particles, isotopes, nuclear stability, average atomic mass, the periodic table and the mole.'
};
