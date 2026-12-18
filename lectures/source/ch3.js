// Chapter 3 content. To rebuild the pages after an edit: node lectures/source/build.js
const { M, N, EQ, esc, C, t, wide, p, pts, steps, box, svg, tx, table, cut, cutInline, hand, bolt, S, POLLS, slide, live, vote } = require('./kit.js')('energy ex-ke ex-red ex-photon ex-ejected dual ex-drop ex-wave ex-heis shells ex-4f');
const mid = 'text-anchor="middle"', fat = 'font-weight="800"', green = '#1B6E3C';
// a token is [number, unit, cancelled?] or [number, [[unit, cancelled?], ...]] for units joined by dots
const tk = ([t, u, x]) => Array.isArray(u) ? { t, us: u } : { t, u, x }, F = (n, d) => ({ n: n.map(tk), d: d.map(tk) });
const work = (id, parts, say, cls = '') => EQ(parts, { step: 1, id, cls: ('wait ' + cls).trim() }).replace('<span class="ans', cutInline(id, say) + '<span class="ans');
const big = (s, z = 4.4) => `<p style="font-size:${z}rem;font-weight:700;color:${C.blue}">${N(s)}</p>`;
const sine = (x0, x1, y, A, L, ph = 0) => { let o = ''; for (let x = x0; x <= x1; x += 3) o += (x === x0 ? 'M' : 'L') + x + ' ' + (y - A * Math.cos(6.28318 * ((x - x0) / L + ph))).toFixed(1); return o; };
const HL = [[656.3, '#FF1A1A'], [486.1, '#00D5FF'], [434.0, '#3B33FF'], [410.2, '#8A2BE2']];

/* ---------------------------------------------------------------- opening */
S.push({ id: 'cover', kind: 'cover', title: 'Quantum Theory and the Electronic Structure of Atoms', notes: 'The picture builds itself for five seconds and stops. Each dot is one electron hitting a screen after passing two slits. Ask: do you see particles or waves? (Both: single dots, and stripes.) That puzzle is the whole chapter. Lab 3.5 runs the same experiment one electron at a time.',
  body: `<div class="art" data-lab="cover3"><canvas role="img" aria-label="Small dots, each one an electron hitting a screen, build up into separate vertical stripes" style="width:100%;height:100%;object-fit:cover"></canvas></div><button type="button" class="motion">Play motion</button><div class="ttl" style="max-width:150rem"><h1 id="h-cover" tabindex="-1" style="font-size:8.2rem">Quantum Theory and the <br>Electronic Structure of Atoms</h1><p>Chapter 3 of Burdge and Overby, <i>Chemistry: Atoms First</i></p><p><b>General Chemistry I, Prof. John Picione</b><br>Seminole State College of Florida</p><p class="fine">Instructor’s own course material, not an official college publication.</p></div>` });

slide('how', 'Welcome', 'Where is the electron, and how could we tell?', `
${p('Chapter 2 put the electrons outside the nucleus. This chapter asks what they are doing out there.', 'lead')}
<ol class="four" style="list-style:none;padding:0;gap:2.2rem">${[['3.1', 'Energy'], ['3.2', 'The nature of light'], ['3.3', 'Quantum theory'], ['3.4', 'Bohr’s hydrogen atom'], ['3.5', 'Wave properties of matter'], ['3.6', 'Quantum mechanics'], ['3.7', 'Quantum numbers'], ['3.8', 'Atomic orbitals']].map(([a, b]) => `<li class="box" style="padding:2rem 2.4rem;gap:.2rem"><b style="color:${C.blue};font-size:4rem">${a}</b>${b}</li>`).join('')}</ol>
<div class="three">${box('White: take notes', '', '')}${box('Gold: vote', '', 'gold')}${box('Blue: live lab', '', 'blue')}</div>
${p('**Two letters to keep apart:** ν is the Greek letter nu, for frequency. This book writes velocity as {u}.')}`,
  { notes: 'The story runs in order: light is a wave, light is also particles, light comes out of atoms only at certain energies, electrons are waves too, so we describe them with orbitals. The book uses u for velocity (page 67) to avoid mixing up v and ν.' });

vote('fast', 'Warm-up', 'Which of these crosses empty space at the speed of light?', { c: ['Radio signals', 'X rays', 'The Sun’s warmth', 'All of them'], a: 4, why: 'They are all the same thing, electromagnetic waves. They differ only in wavelength. The warmth you feel from the Sun gets here as light, much of it infrared.', notes: 'A no-stakes opener. Follow up: how long does sunlight take to get here? About 8 minutes, and so do the radio signals from a solar spacecraft.' });

/* ---------------------------------------------------------------- 3.1 */
slide('energy', '3.1 Energy and energy changes', 'Energy: the capacity to do work or transfer heat', `
<div class="two">${box('Kinetic: energy of motion', `${big('E_k = ½mu^2')}${p('{m} is mass, {u} is velocity. **Thermal energy** is the random motion of atoms and molecules. Temperature keeps track of it.')}`)}
${box('Potential: energy of position', `${p('**Chemical energy** is stored in the structure of a substance.')}${p('**Electrostatic energy** comes from charges pulling or pushing on each other:')}${EQ(['E_el ∝', { n: [{ t: 'Q_1 × Q_2' }], d: [{ t: 'd' }] }], { cls: 'sm' })}`)}</div>
<div class="box gold step">${p('**Law of conservation of energy:** energy changes form, but it is never created or destroyed. At the top of a roller coaster it is potential. At the bottom it is kinetic.')}</div>`,
  { notes: 'Page 67. Equations 3.1 and 3.2. The sign of the electrostatic energy carries the meaning: negative for attraction, positive for repulsion. Ask for an energy change that happened in this room in the last minute.' });

slide('joule', '3.1 Energy and energy changes', 'How big is a joule?', `
<div class="two l4060">${box('The SI unit of energy', `${big('1 J = 1 kg·m^2/s^2', 4)}${big('1 kJ = 1000 J', 4)}${p('Lifting an apple by one meter takes about {1 J}.')}`)}
<div class="stack">${p('A {0.145 kg} baseball is thrown at {40.0 m/s}, about {90 mi/h}. What is its kinetic energy?', 'lead')}
${EQ(['E_k = ½ ×', { t: '0.145', u: 'kg' }, '×', '(40.0 m/s)^2', { ans: '116 J' }], { step: 1 })}
<p class="step">${t('The unit comes out on its own: {kg × (m/s)^2 = kg·m^2/s^2}, which is a joule.')}</p></div></div>
${p('**Common slip:** squaring the 40.0 but not the {m/s}. Square both.')}`,
  { notes: 'Page 68. ½ × 0.145 × 1600 = 116. 40.0 m/s is 89.5 mi/h. A 102 g apple raised 1.00 m gains 1.00 J. One food Calorie is 4184 J, so an apple of 95 Calories holds enough chemical energy to lift about 400,000 apples by one meter.' });

slide('ex-ke', '3.1 Energy and energy changes', 'Worked problem: one fast electron', `
${p('An electron has a mass of {9.11 × 10^−31 kg}. In a hydrogen atom, a typical speed is {2.19 × 10^6 m/s}. What is its kinetic energy?', 'lead')}
${p('**Plan:** use {E_k = ½mu^2}. The mass must be in kilograms, or the answer will not be in joules.')}
${EQ(['E_k = ½ ×', { t: '9.11 × 10^−31', u: 'kg' }, '×', '(2.19 × 10^6 m/s)^2', { ans: '2.18 × 10^−18 J' }], { step: 1 })}
<div class="box gold step">${p('**Does it make sense?** One electron carries almost nothing, so a tiny answer is right. **Keep this number.** It comes back in Section 3.4.')}</div>`,
  { notes: '2.19² = 4.796, times 9.11 ÷ 2 = 21.85, so 2.18 × 10⁻¹⁸ J. It matches the constant in Bohr’s equation (Equation 3.7): the same energy it takes to pull the electron off a hydrogen atom. Worked Example 3.1, page 68, does a helium atom.' });

live('lab-coulomb', '3.1 Energy and energy changes', 'Pull charges apart', 'Before every click: will the energy double, halve or do something else?', 'coulomb', 'Work the steps in order. From +1 and −1 to +2 and −2 gives four times the energy, which surprises people. Doubling the distance cuts it in half. Five pairs to compare at the end; one of them is a tie. Worked Example 3.2, page 69.');

vote('pairs', '3.1 Energy and energy changes', 'Take +1 and −1 at distance d as the standard. How strong is the attraction energy between +2 and −2 at distance 2d?', { c: ['Half as strong', 'Just as strong', 'Twice as strong', 'Four times as strong'], a: 3, why: 'Multiply the charges and divide by the distance: 2 × 2 ÷ 2 = 2. The charges alone would give four times, but twice the distance cuts that in half.', notes: 'Choice 4 is the answer for people who stop after the charges.' });

/* ---------------------------------------------------------------- 3.2 */
slide('wave', '3.2 The nature of light', 'Light is an electromagnetic wave', `
<figure>${svg(1700, 385, 'Two waves with the same amplitude drawn one above the other. The top wave has a long wavelength, marked from crest to crest, and its amplitude is marked from the middle line to a crest. The bottom wave has a wavelength half as long, so twice as many waves pass in the same time.', `
<path d="M40 120H1250M40 310H1250" stroke="${C.line}" stroke-width="3" stroke-dasharray="10 10"/><path d="${sine(40, 1240, 120, 62, 400)}" fill="none" stroke="${C.blue}" stroke-width="9"/><path d="${sine(40, 1240, 310, 62, 200)}" fill="none" stroke="${C.pen}" stroke-width="9"/>
<path d="M440 36H840M440 24v24M840 24v24" stroke="${C.navy}" stroke-width="5"/>${tx(640, 24, 'wavelength, λ', 34, fat + ' ' + mid)}<path d="M1240 120V58M1228 58h24M1228 120h24" stroke="${C.navy}" stroke-width="5"/>${tx(1268, 100, 'amplitude', 34, fat)}${tx(1290, 170, 'Long wave, low frequency', 32)}${tx(1290, 322, 'Short wave, high frequency', 32)}`)}</figure>
<div class="three">${box('Wavelength, λ', p('Crest to crest. Measured in meters, or nanometers for visible light.'))}${box('Frequency, ν', p('Waves passing a point each second. The unit is {s^−1}, also called hertz (Hz).'))}${box('Amplitude', p('Height above the midline. It sets the brightness.'))}</div>
${p('Electric and magnetic fields rise and fall together, at right angles, as the wave moves. Nothing has to carry it.')}`,
  { notes: 'Pages 70 and 71, Figures 3.2 and 3.3. Maxwell proposed this in 1873. Have students label their own sketch before you name the parts.' });

live('lab-wave', '3.2 The nature of light', 'Ten femtoseconds of light', 'Watch the red gate. How many crests get through, and what would change that number?', 'wave', 'A femtosecond is 10⁻¹⁵ s. Light moves 3000 nm in 10 fs, so a 600 nm wave sends 5 crests through and a 300 nm wave sends 10. Run it, halve the wavelength, run it again. Then change only the amplitude: the count stays the same. Each run lasts under four seconds.');

slide('speed', '3.2 The nature of light', 'Every kind of light obeys one equation', `
<div class="two l4060 mid"><div class="box blue" style="align-items:center"><p class="big" style="color:${C.gold}">${N('c = λν')}</p>${p('speed = wavelength × frequency')}${p('{c = 3.00 × 10^8 m/s} in empty space')}</div>
<div class="stack">${table('What happens to the other one?', ['If you', 'then'], [['double the wavelength', 'the frequency is cut in half'], ['cut the wavelength to one-third', 'the frequency triples'], ['make the light brighter', 'neither one changes'], ['switch from red light to violet', 'the speed stays the same']], { reveal: 1 })}</div></div>
<div class="two">${box('Solve for frequency', EQ(['ν =', { n: [{ t: 'c' }], d: [{ t: 'λ' }] }]))}${box('Solve for wavelength', EQ(['λ =', { n: [{ t: 'c' }], d: [{ t: 'ν' }] }]))}</div>`,
  { notes: 'Page 70, Equation 3.3. The exact value is 2.99792458 × 10⁸ m/s. Light goes slower in glass or water, but c here means empty space.' });

slide('ex-red', '3.2 The nature of light', 'Worked problem: the frequency of a red light', `
${p('A red traffic light glows at {625 nm}. What is its frequency?', 'lead')}
${p('**Plan:** {ν = c ÷ λ}. The speed is in meters per second, so the wavelength must be in meters too.')}
${work('q-red', ['ν =', F([['3.00 × 10^8', 'm', 1]], [['1', 's']]), '×', F([['1']], [['625', 'nm', 1]]), '×', F([['1', 'nm', 1]], [['1 × 10^−9', 'm', 1]]), { ans: '4.80 × 10^14 s^−1' }], 'Meters cancel and nanometers cancel. Per second is left.', 'sm')}
<div class="box gold step">${p('**Does it make sense?** Visible light always comes out between about {4 × 10^14} and {8 × 10^14 s^−1}. If you got {10^5}, you forgot to change nanometers to meters.')}</div>`,
  { notes: '3.00 × 10⁸ ÷ 6.25 × 10⁻⁷ = 4.80 × 10¹⁴. Skipping the nanometer conversion is the most common error in the chapter: it gives 4.80 × 10⁵. Worked Example 3.3, page 73.' });

live('lab-spectrum', '3.2 The nature of light', 'Tune across the spectrum', 'Visible light is one thin slice. Where do the waves in your day belong?', 'spectrum', 'Slide from end to end first. Then What is this one? gives seven everyday waves, in random order. Students should turn each wavelength into meters before they point. Edges between regions are conventions, so books differ a little. Figure 3.1, page 70.');

vote('violet', '3.2 The nature of light', 'Compared with red light in empty space, violet light has', { c: ['higher frequency, more speed', 'higher frequency, same speed', 'lower frequency, same speed', 'lower frequency, less speed'], a: 2, why: 'Violet has the shorter wavelength, so more waves pass each second. The speed of light in empty space is the same for every color.', notes: 'Many students think that a higher frequency means a faster wave. If choice 1 is popular, rerun the wave lab at 400 nm and 700 nm.' });

live('lab-slits', '3.2 The nature of light', 'Two slits, and far more than two bands', 'Draw what you expect on the screen when the second slit opens. Then look.', 'slits', 'This is the evidence that light is a wave. Crest meeting crest is constructive interference; crest meeting trough is destructive. The distances given are for a screen 1.00 m away: band spacing is wavelength times screen distance, divided by slit spacing. The waves in the picture are drawn far too long. Figure 3.4, page 72. Remember this pattern, because electrons will make it too.');

/* ---------------------------------------------------------------- 3.3 */
slide('quantum', '3.3 Quantum theory', 'Energy comes in packets', `
<div class="two mid"><figure>${svg(900, 470, 'A ramp beside a staircase. A ball can rest at any height on the ramp, but only at the height of a step on the stairs.', `
<path d="M30 420L400 110V420Z" fill="${C.mist}" stroke="${C.blue}" stroke-width="7" stroke-linejoin="round"/><circle cx="196" cy="250" r="30" fill="${C.gold}" stroke="${C.navy}" stroke-width="5"/>${tx(215, 462, 'Ramp: any height', 34, fat + ' ' + mid)}<path d="M490 420V342H590V264H690V186H790V108H880V420Z" fill="${C.mist}" stroke="${C.blue}" stroke-width="7" stroke-linejoin="round"/><circle cx="640" cy="231" r="30" fill="${C.gold}" stroke="${C.navy}" stroke-width="5"/>${tx(690, 462, 'Stairs: steps only', 34, fat + ' ' + mid)}`)}</figure>
<div class="stack">${box('Planck, 1900', `${p('Hot objects glow. No theory could match the colors, until Planck let energy leave only in whole packets. One packet is a **quantum**.')}${big('E = hν')}${p('Planck’s constant: {h = 6.63 × 10^−34 J·s}')}`)}${box('', p('You can buy 1 egg or 2 eggs, but not 1.37 eggs. Energy is sold the same way.'), 'gold')}</div></div>
${p('Higher frequency means a bigger packet. The packets are so small that everyday energy looks smooth.', 'lead')}`,
  { notes: 'Pages 74 and 75, Equation 3.4. Other everyday examples of quantization: piano keys, coins, page numbers. Because h is so tiny, nobody noticed before 1900.' });

slide('ex-photon', '3.3 Quantum theory', 'Worked problem: the energy of one red photon', `
${p('The red traffic light again: {ν = 4.80 × 10^14 s^−1}. How much energy does one photon carry?', 'lead')}
${p('A **photon** is one packet of light. Use {E = hν}, and write “per second” as a fraction.')}
${work('q-ph', ['E =', { t: '6.63 × 10^−34', us: [['J'], ['s', 1]] }, '×', F([['4.80 × 10^14']], [['1', 's', 1]]), { ans: '3.18 × 10^−19 J' }], 'Seconds cancel, and joules are left.')}
<div class="box step">${p('**Starting from the wavelength?** Join the two equations: {E = hc ÷ λ}. A blue LED at {470. nm} gives {4.23 × 10^−19 J} for each photon, about one-third more than red.')}</div>
<div class="box gold step">${p('**Does it make sense?** Photons of visible light always carry between about {3 × 10^−19} and {5 × 10^−19 J}.')}</div>`,
  { notes: '6.63 × 4.80 = 31.8. For the blue LED: 6.63 × 10⁻³⁴ × 3.00 × 10⁸ ÷ 4.70 × 10⁻⁷ = 4.23 × 10⁻¹⁹ J. A 1-watt red LED sends out about 3 × 10¹⁸ photons every second. Worked Example 3.4, page 77.' });

vote('lamps', '3.3 Quantum theory', 'A bright red lamp and a dim blue lamp are on. Which one sends out photons with more energy each?', { c: ['The bright red lamp', 'The dim blue lamp', 'They are the same', 'It depends on distance'], a: 2, why: 'The energy of one photon depends only on its frequency, and blue has the higher frequency. Bright means more photons, not bigger ones.', notes: 'This vote sets up the photoelectric effect. Give a minute of neighbor talk and vote again if the room splits.' });

slide('photoelec', '3.3 Quantum theory', 'Light can knock electrons out of metal', `
${p('Shine light on clean metal and electrons may fly off: the **photoelectric effect**. Waves predict one thing. Here is what happened.', 'lead')}
${table('Prediction against result', ['Try this', 'If light were only a wave', 'What really happens'], [['Very bright red light', 'Electrons come out', '**Nothing**, at any brightness'], ['Dim violet light', 'You must wait for energy to build up', 'Electrons come out **at once**'], ['Same color, brighter', 'Faster electrons', '**More** electrons, same energy'], ['Higher frequency', 'No difference', '**Faster** electrons']], { hide: 1, reveal: 2 })}
<div class="box gold step">${p('**Einstein, 1905:** light is a stream of photons. One photon frees one electron, or it does not. Below the **threshold frequency**, no photon has enough energy.')}</div>`,
  { notes: 'Pages 75 to 77, Figure 3.5. Uncover the last column one row at a time and ask for votes by hands first. Garage-door safety beams, museum alarms and night-vision goggles all rest on this effect (page 76). Einstein’s Nobel Prize was for this work, not for relativity.' });

live('lab-photo', '3.3 Quantum theory', 'Free some electrons', 'Choose: brighter or bluer? Vote with your hands before each shot.', 'photo', 'Start with red light at brightness 1 or 2, then 4 or 5: nothing either time. Shorten the wavelength until electrons appear: just below 526 nm for sodium. Then change one thing at a time. The two bars show the energy balance: photon energy equals W plus the kinetic energy. Work functions: cesium 3.43, sodium 3.78, magnesium 5.86 and silver 6.82, all × 10⁻¹⁹ J. Each run lasts under five seconds.');

slide('ex-ejected', '3.3 Quantum theory', 'Worked problem: how much energy is left over?', `
${p('Light of {300. nm} hits sodium, with a work function {W = 3.78 × 10^−19 J}. What is the greatest kinetic energy of an electron that leaves?', 'lead')}
<div class="stack"><h3>Step 1. Energy of one photon</h3>${work('q-ej', ['E =', { t: '6.63 × 10^−34', us: [['J'], ['s', 1]] }, '×', F([['3.00 × 10^8', 'm', 1]], [['1', 's', 1]]), '×', F([['1']], [['3.00 × 10^−7', 'm', 1]]), { ans: '6.63 × 10^−19 J' }], 'Seconds cancel and meters cancel. Joules are left.', 'sm')}
<h3>Step 2. Pay the metal its share</h3>${EQ(['E_k = hν − W =', { t: '6.63 × 10^−19', u: 'J' }, '−', { t: '3.78 × 10^−19', u: 'J' }, { ans: '2.85 × 10^−19 J' }], { step: 1, cls: 'sm' })}</div>
<div class="box gold step">${p('**Think of admission.** {W} is the ticket price. The photon pays once, and the electron keeps the change.')}</div>`,
  { notes: 'Equation 3.5, page 76: hν = Ek + W. The numbers are chosen so that step 1 is easy to check by eye. Compare with the lab: set 300 nm on sodium and read the same value. If the work function is given in electron volts, 1 eV = 1.602 × 10⁻¹⁹ J.' });

vote('redlight', '3.3 Quantum theory', 'Bright red light frees no electrons from a metal. Which change could work?', { c: ['Even brighter red light', 'Red light for an hour', 'Dim violet light', 'Moving the lamp closer'], a: 3, why: 'Every red photon is too weak, and the electron cannot save up energy from several of them. A violet photon carries nearly twice as much, so a single one might be enough.', notes: 'Choices 1, 2 and 4 all do the same thing: send more red photons.' });

slide('dual', '3.3 Quantum theory', 'So what is light?', `
${table('Two experiments, two answers', ['Experiment', 'Light acts like', 'Because'], [['Two slits', '**a wave**', 'Bright and dark bands need crests and troughs'], ['Photoelectric effect', '**particles**', 'One photon frees one electron, or it does not']], { hide: 1, reveal: 1 })}
<div class="two">${box('Both are true', p('What you see depends on what you ask. No picture from everyday life covers both.'))}${box('One equation ties them together', `${big('E = hν')}${p('{E} belongs to a particle. {ν} belongs to a wave.')}`)}</div>
<div class="box gold step">${p('**Wild guess, 1924:** if waves can act like particles, can particles act like waves? Hold that thought until Section 3.5.')}</div>`,
  { notes: 'Page 78. This bothered physicists for years, and it is fine if it bothers students. The last box sets up de Broglie.' });

/* ---------------------------------------------------------------- 3.4 */
slide('spectra', '3.4 Bohr’s theory of the hydrogen atom', 'Glowing gases leave out most colors', `
<figure>${svg(1700, 340, 'A tube of glowing hydrogen gas sends light through a slit and a prism. Instead of a full rainbow, only four separate lines appear on the screen: violet, blue-violet, blue-green and red.', `
<rect x="40" y="70" width="90" height="200" rx="40" fill="#F6C9DA" stroke="${C.navy}" stroke-width="6"/><path d="M85 70V30M85 270V310" stroke="${C.navy}" stroke-width="8"/>${tx(160, 130, 'Hydrogen gas,', 30, fat)}${tx(160, 168, 'high voltage', 30)}<path d="M130 220H560" stroke="${C.line}" stroke-width="10"/><path d="M470 90V205M470 235V300" stroke="${C.navy}" stroke-width="14"/>${tx(470, 76, 'Slit', 30, fat + ' ' + mid)}<path d="M650 110L560 280H740Z" fill="${C.mist}" stroke="${C.blue}" stroke-width="6" stroke-linejoin="round"/>${tx(650, 90, 'Prism', 30, fat + ' ' + mid)}
${[[1500, HL[0][1]], [1230, HL[1][1]], [1090, HL[2][1]], [1020, HL[3][1]]].map(([x, c], i) => `<path d="M690 ${205 + i * 8}L${x} 190" stroke="${C.navy}" stroke-width="${5}" opacity=".35"/>`).join('')}<rect x="960" y="110" width="660" height="130" fill="#05081A" stroke="${C.navy}" stroke-width="5"/>${[[656.3, 0], [486.1, 1], [434.0, 2], [410.2, 3]].map(([w, i]) => `<rect x="${960 + (w - 390) * 2.06 - 4}" y="112" width="9" height="126" fill="${HL[i][1]}"/>${tx(960 + (w - 390) * 2.06 + (i === 3 ? -14 : i === 2 ? 14 : 0), 284, w.toFixed(0), 28, mid)}`).join('')}${tx(1290, 84, 'Only four visible lines', 32, fat + ' ' + mid)}${tx(1290, 326, 'Wavelength (nm)', 28, mid)}`)}</figure>
<div class="three">${box('Continuous spectrum', p('The Sun or a white-hot wire: every color, no gaps.'))}${box('Line spectrum', p('A glowing gas: a few sharp lines. Each element has its own set, like a fingerprint.'))}${box('A formula with no reason', `${EQ([{ n: [{ t: '1' }], d: [{ t: 'λ' }] }, '= R_∞ (', { n: [{ t: '1' }], d: [{ t: 'n_1^2' }] }, '−', { n: [{ t: '1' }], d: [{ t: 'n_2^2' }] }, ')'], { cls: 'xs' }).replace('class="eq xs"', 'class="eq xs" style="font-size:3.1rem"')}${p('Rydberg’s equation fit every hydrogen line. Nobody knew why.')}`, 'gold')}</div>`,
  { notes: 'Pages 79 and 80, Figures 3.7 and 3.8, Equation 3.6. Balmer found the pattern for the visible lines in 1885. The Rydberg constant is 1.097 × 10⁷ per meter. If you have diffraction-grating glasses and a discharge tube, use them here.' });

live('lab-lines', '3.4 Bohr’s theory of the hydrogen atom', 'Read the fingerprints', 'Look at each element once. Then identify the mystery tube from its lines.', 'lines', 'Show all six first. In Mystery tube, students match positions, not just colors: each line is also given in nanometers. This is how helium was discovered in sunlight in 1868. Only the stronger visible lines are drawn. Wavelengths are standard reference values.');

slide('bohr', '3.4 Bohr’s theory of the hydrogen atom', 'Bohr: only certain energies are allowed', `
<div class="two l4060"><div class="stack">${box('1913', `${EQ(['E_n = −2.18 × 10^−18 J ×', { n: [{ t: '1' }], d: [{ t: 'n^2' }] }], { cls: 'sm' })}${p('{n} is a whole number: 1, 2, 3 and so on.')}`)}${box('Why negative?', p('A free electron is set at zero. An electron held by the nucleus has less energy than that.'))}</div>
${table('Energy levels of the hydrogen atom', ['n', 'Energy', 'Name'], [{ c: ['1', '{−2.18 × 10^−18 J}', '**Ground state**, the lowest'], hi: 1 }, ['2', '{−5.45 × 10^−19 J}', 'Excited state'], ['3', '{−2.42 × 10^−19 J}', 'Excited state'], ['4', '{−1.36 × 10^−19 J}', 'Excited state'], ['∞', '{0 J}', 'Electron is free']], { reveal: 1 })}</div>
<div class="two">${box('Up: absorb a photon', p('The photon must match the gap exactly.'))}${box('Down: give off a photon', p('Each gap makes one line in the spectrum.'))}</div>`,
  { notes: 'Pages 81 to 84, Equation 3.7. The number 2.18 × 10⁻¹⁸ J is the one from the electron problem in Section 3.1. Divide by 4, 9 and 16 for the other levels. The staircase from Section 3.3 is back, with uneven steps. Bohr’s circular orbits turned out to be wrong, but the energy levels were right.' });

live('lab-bohr', '3.4 Bohr’s theory of the hydrogen atom', 'Make hydrogen glow', 'Choose a start and an end. Predict first: up or down, big gap or small?', 'bohr', 'The visible lines all end at n = 2: from 3 (656 nm), 4 (486 nm), 5 (434 nm) and 6 (410 nm). Drops to n = 1 are ultraviolet (Lyman series) and drops to 3 or above are infrared (Paschen and Brackett series). Table 3.1 and Figure 3.11, page 85. Levels are drawn to scale.');

slide('ex-drop', '3.4 Bohr’s theory of the hydrogen atom', 'Worked problem: from n = 6 down to n = 3', `
${p('What wavelength of light does a hydrogen atom give off?', 'lead')}
<div class="stack"><h3>Step 1. Energy lost by the electron</h3>${EQ(['ΔE = −2.18 × 10^−18 J × (', { n: [{ t: '1' }], d: [{ t: '3^2' }] }, '−', { n: [{ t: '1' }], d: [{ t: '6^2' }] }, ')', { ans: '−1.817 × 10^−19 J' }], { step: 1, cls: 'sm' })}
<h3>Step 2. Wavelength of the photon, {λ = hc ÷ E}</h3>`.replace('{λ = hc ÷ E}', N('λ = hc ÷ E')) + `${work('q-drop', ['λ =', { t: '6.63 × 10^−34', us: [['J', 1], ['s', 1]] }, '×', F([['3.00 × 10^8', 'm']], [['1', 's', 1]]), '×', F([['1']], [['1.817 × 10^−19', 'J', 1]]), { ans: '1.09 × 10^−6 m' }], 'Joules cancel and seconds cancel. Meters are left.', 'sm')}</div>
<div class="box gold step">${p('**Does it make sense?** That is {1090 nm}, longer than any visible light, so it is infrared. A small drop gives a long wavelength.')}</div>`,
  { notes: '1/9 − 1/36 = 0.08333. Keep the extra digit in step 1. The minus sign says that the atom loses energy; the photon’s energy is the positive amount. Equations 3.8 and 3.9, pages 84 and 85. Worked Example 3.5, page 86, does it in one step.' });

vote('shortest', '3.4 Bohr’s theory of the hydrogen atom', 'Which drop in a hydrogen atom gives off the shortest wavelength?', { c: ['n = 2 to n = 1', 'n = 3 to n = 2', 'n = 6 to n = 2', 'n = 6 to n = 5'], a: 1, why: 'Shortest wavelength means highest energy, so look for the largest gap. The gap from 2 to 1 is more than three times the gap from 6 to 2, because the levels crowd together as n goes up.', notes: 'Choice 3 looks like the longest fall if you count steps. Show the energy diagram in the lab again: the steps are not even. The gaps, in units of 2.18 × 10⁻¹⁸ J, are 0.750, 0.139, 0.222 and 0.012.' });

/* ---------------------------------------------------------------- 3.5 */
slide('debroglie', '3.5 Wave properties of matter', 'If light can act like particles, can particles act like waves?', `
<div class="two mid"><figure>${svg(900, 470, 'A guitar string fixed at both ends vibrating in one, two and three loops. The points that never move are called nodes.', `
${[[70, 1], [215, 2], [360, 3]].map(([y, n]) => { let a = '', b = ''; for (let x = 0; x <= 560; x += 4) { const v = 46 * Math.sin(Math.PI * n * x / 560); a += (x ? 'L' : 'M') + (40 + x) + ' ' + (y - v).toFixed(1); b += (x ? 'L' : 'M') + (40 + x) + ' ' + (y + v).toFixed(1); } return `<path d="${b}" fill="none" stroke="${C.line}" stroke-width="5" stroke-dasharray="10 8"/><path d="${a}" fill="none" stroke="${C.blue}" stroke-width="8"/>${Array.from({ length: n + 1 }, (_, i) => `<circle cx="${40 + 560 * i / n}" cy="${y}" r="11" fill="${C.gold}" stroke="${C.navy}" stroke-width="4"/>`).join('')}${tx(630, y + 10, n + (n > 1 ? ' loops' : ' loop'), 32, fat)}`; }).join('')}${tx(320, 458, 'Gold dots are nodes: places that never move', 30, mid)}`)}</figure>
<div class="stack">${box('Louis de Broglie, 1924', `${p('A guitar string plays only certain notes, because only certain waves fit. Maybe electrons are waves, and only certain waves fit around an atom.')}${EQ(['λ =', { n: [{ t: 'h' }], d: [{ t: 'mu' }] }])}${p('{m} is mass in kilograms and {u} is velocity.')}`)}${box('', p('That would explain Bohr’s levels: {2πr = nλ}.'), 'gold')}</div></div>
${p('Heavier or faster means a shorter wavelength.', 'lead')}`,
  { notes: 'Page 87, Equations 3.10 and 3.11, Figure 3.12. He proposed it in his doctoral thesis. The next lab shows what it means for a wave to fit.' });

live('lab-standing', '3.5 Wave properties of matter', 'Fit a wave around an atom', 'Slide until the wave meets its own tail. Which sizes are allowed?', 'standing', 'Only whole numbers of waves survive. At 3.5 waves, crest lands on trough in the second lap and the wave cancels. This is de Broglie’s reason for Bohr’s quantum number n. It is a picture of a flat circle; real electron waves fill three dimensions, which is where the next section goes.');

slide('ex-wave', '3.5 Wave properties of matter', 'Worked problem: the wavelength of an electron', `
${p('Find the wavelength of an electron, {9.11 × 10^−31 kg}, moving at {2.19 × 10^6 m/s}.', 'lead')}
${p('**Plan:** {λ = h ÷ mu}. Write {h} as {6.63 × 10^−34 kg·m^2/s} so that the units can cancel.')}
${work('q-wl', ['λ =', F([['6.63 × 10^−34', [['kg', 1], ['m', 1], ['m']]]], [['1', 's', 1]]), '×', F([['1']], [['9.11 × 10^−31', 'kg', 1]]), '×', F([['1', 's', 1]], [['2.19 × 10^6', 'm', 1]]), { ans: '3.32 × 10^−10 m' }], 'Kilograms cancel, seconds cancel and one of the two meters cancels. One meter is left.', 'sm')}
<div class="two"><div class="box gold step">${p('**Now look.** That is {332 pm}. Bohr’s first orbit, with a radius of {52.9 pm}, is {2π × 52.9 pm = 332 pm} around. Exactly one wave fits.')}</div>
<div class="box step">${p('**And you?** A {70.0 kg} person walking at {1.50 m/s} has a wavelength of {6.31 × 10^−36 m}. Nothing could ever detect it.')}</div></div>`,
  { notes: '1 J·s = 1 kg·m²/s. 6.63 × 10⁻³⁴ ÷ (9.11 × 10⁻³¹ × 2.19 × 10⁶) = 3.32 × 10⁻¹⁰ m. For the walker: 6.63 × 10⁻³⁴ ÷ 105. An atomic nucleus is about 10⁻¹⁴ m across, so that wavelength is far smaller than anything. Worked Example 3.6, page 88. Forgetting to use kilograms is the usual slip.' });

live('lab-electrons', '3.5 Wave properties of matter', 'Electrons, one at a time', 'Each electron leaves one dot. What pattern will a thousand of them make?', 'electrons', 'Fire 1, and ask where the next will land. Fire 10. Then Fire 1,000: stripes. Then cover a slit: the stripes are gone. Each electron goes through alone, so it is not bumping into others. In 1927 Davisson and Germer, and separately G.P. Thomson, showed that electrons are diffracted like X rays (page 89). Thomson’s father, J.J., had shown that they are particles.');

/* ---------------------------------------------------------------- 3.6 */
slide('uncertain', '3.6 Quantum mechanics', 'The better you know where, the less you know how fast', `
<div class="two mid"><figure>${svg(900, 420, 'Two waves. The first is a short burst: its position is clear but its wavelength is hard to read. The second is a long even wave: its wavelength is clear but its position could be anywhere.', `
${(() => { let a = '', b = ''; for (let x = 0; x <= 800; x += 3) { const g = Math.exp(-(((x - 400) / 60) ** 2)); a += (x ? 'L' : 'M') + (50 + x) + ' ' + (110 - 70 * g * Math.cos((x - 400) / 11)).toFixed(1); b += (x ? 'L' : 'M') + (50 + x) + ' ' + (300 - 46 * Math.cos((x - 400) / 11)).toFixed(1); } return `<path d="${a}" fill="none" stroke="${C.blue}" stroke-width="7"/><path d="${b}" fill="none" stroke="${C.blue}" stroke-width="7"/>`; })()}${tx(450, 220, 'Where? Right here. Which wavelength? Hard to say.', 30, mid)}${tx(450, 396, 'Which wavelength? Easy. Where? Everywhere.', 30, mid)}`)}</figure>
<div class="stack">${box('Heisenberg’s uncertainty principle', `${big('Δx · Δp ≥ h/4π')}${p('{Δx} is the uncertainty in position. {Δp} is the uncertainty in momentum, {p = mu}.')}`)}${box('', p('It is not about clumsy instruments. A wave does not have both at once.'), 'gold')}</div></div>
${p('**So Bohr’s neat orbits cannot be right.** An orbit would tell you exactly where the electron is and exactly how it is moving.', 'lead')}`,
  { notes: 'Page 90, Equations 3.12 and 3.13. The wave picture makes it less mysterious: wavelength gives momentum (λ = h/mu), and a wave with one clean wavelength has no single location.' });

slide('ex-heis', '3.6 Quantum mechanics', 'Worked problem: an electron inside an atom', `
${p('An atom is about {1.0 × 10^−10 m} across, so the electron is somewhere in that space. What is the smallest uncertainty in its velocity?', 'lead')}
${p('**Plan:** {Δu ≥ h ÷ (4π × m × Δx)}')}
${work('q-hs', ['Δu ≥', F([['6.63 × 10^−34', [['kg', 1], ['m', 1], ['m']]]], [['4π × 1', 's']]), '×', F([['1']], [['9.11 × 10^−31', 'kg', 1]]), '×', F([['1']], [['1.0 × 10^−10', 'm', 1]]), { ans: '5.8 × 10^5 m/s' }], 'Kilograms cancel and one of the two meters cancels. Meters per second are left.', 'sm')}
<div class="box gold step">${p('**What it means:** the electron moves at about {2 × 10^6 m/s}, and we cannot know that to better than about one part in four. For a baseball located to within {1 mm}, the limit is {4 × 10^−31 m/s}, far too small to matter.')}</div>`,
  { notes: '6.63 × 10⁻³⁴ ÷ (4π × 9.11 × 10⁻³¹ × 1.0 × 10⁻¹⁰) = 5.79 × 10⁵ m/s. Divided by 2.19 × 10⁶ m/s that is 26%. Baseball: 6.63 × 10⁻³⁴ ÷ (4π × 0.145 × 1 × 10⁻³) = 3.6 × 10⁻³¹ m/s. Worked Example 3.7, page 90, runs the problem the other way.' });

slide('density', '3.6 Quantum mechanics', 'From orbits to orbitals', `
<div class="two">${box('Bohr’s orbit', `<figure>${svg(600, 214, 'An electron drawn as a ball on a circular path around the nucleus', `<circle cx="300" cy="107" r="98" fill="none" stroke="${C.blue}" stroke-width="5"/><circle cx="300" cy="107" r="13" fill="${C.gold}" stroke="${C.navy}" stroke-width="4"/><circle cx="383" cy="55" r="15" fill="${C.blue}"/><path d="M375 55h16" stroke="#fff" stroke-width="4"/>`)}</figure>${p('A path, like a planet. It works only for one-electron atoms, and it breaks the uncertainty principle.')}`)}
${box('An atomic orbital', `<figure>${svg(600, 214, 'A cloud of dots around the nucleus, thickest near the center', (() => { let k = 11, o = ''; const r = () => (k = (k * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 420; i++) { const q = -34 * Math.log(r() * r() + 1e-9) * .62, a = 6.283 * r(); if (q < 104) o += `<circle cx="${(300 + q * Math.cos(a)).toFixed(1)}" cy="${(107 + q * Math.sin(a)).toFixed(1)}" r="3.2" fill="${C.blue}"/>`; } return o + `<circle cx="300" cy="107" r="9" fill="${C.gold}" stroke="${C.navy}" stroke-width="4"/>`; })())}</figure>${p('A map of where the electron is likely to be.')}`)}</div>
<div class="two">${box('Schrödinger, 1926', p('His equation treats the electron as a wave. Each solution is a **wave function, {ψ}**, with its own energy.'.replace('**wave function, {ψ}**', '**wave function**, {ψ}')))}${box('Electron density', p('The square, {ψ^2}, gives the chance of finding the electron at each place. High density means a good chance.'))}</div>`,
  { notes: 'Pages 91 and 92. Nobody solves the equation in this course. What matters: the solutions come with quantum numbers (Section 3.7) and shapes (Section 3.8). Figure 3.14 shows the density.' });

live('lab-cloud', '3.6 Quantum mechanics', 'Where is the electron? Keep looking', 'One look gives one dot. What do ten thousand looks give?', 'cloud', 'Look once, several times, and have the class guess the distance. Then 10,000 looks. The most likely distance in the 1s orbital is 52.9 pm, the radius of Bohr’s first orbit (page 96). The 2s orbital has one node and 3s has two: rings where no dots fall. Dots are drawn at random from the real hydrogen wave functions. Figure 3.18, page 97.');

vote('dots', '3.6 Quantum mechanics', 'Each dot is one look at the same hydrogen atom. What does the cloud of dots show?', { c: ['Many electrons', 'The electron’s path', 'Where it is likely to be', 'The size of the nucleus'], a: 3, why: 'There is only one electron. Thick dots mean a high probability of finding it there. The dots say nothing about how it moved from one place to the next.', notes: 'Choices 1 and 2 are both very common. If choice 2 wins, go back to the uncertainty principle: no path can be known.' });

/* ---------------------------------------------------------------- 3.7 */
slide('qn', '3.7 Quantum numbers', 'Four numbers describe every electron', `
${table('Quantum numbers', ['Number', 'Name', 'Tells you', 'Allowed values'], [['{n}', 'Principal', '**Size** (and energy in hydrogen)', '1, 2, 3, …'], ['{ℓ}', 'Angular momentum', '**Shape**', '0 up to {n − 1}'], ['{m_ℓ}', 'Magnetic', '**Direction** in space', '{−ℓ} to {+ℓ}, through 0'], ['{m_s}', 'Electron spin', '**Spin** of the electron', '{+½} or {−½}']], { hide: 1, reveal: 2 })}
<div class="two">${box('Letters for ℓ', `<p style="font-size:3.8rem;font-weight:700">0 = s &nbsp; 1 = p &nbsp; 2 = d &nbsp; 3 = f</p>${p('So {n = 3} with {ℓ = 1} is called 3p.')}`)}${box('Shell and subshell', p('A **shell** is every orbital with the same {n}. A **subshell** has the same {n} and the same {ℓ}.'))}</div>
<div class="box gold">${p('**Like a mailing address:** building, floor, apartment. The first three numbers find the orbital. The fourth tells the two people who live there apart.')}</div>`,
  { notes: 'Pages 92 to 95. The letters come from old names for spectral lines: sharp, principal, diffuse, fundamental. The book uses a cobbler’s cabinets for the same idea (page 94).' });

slide('shells', '3.7 Quantum numbers', 'How many orbitals are in each shell?', `
${table('Fill in the row before you click', ['n', 'ℓ can be', 'Subshells', 'Orbitals in each', 'Total, n²'], [['1', '0', '1s', '1', '**1**'], ['2', '0, 1', '2s, 2p', '1 + 3', '**4**'], ['3', '0, 1, 2', '3s, 3p, 3d', '1 + 3 + 5', '**9**'], ['4', '0, 1, 2, 3', '4s, 4p, 4d, 4f', '1 + 3 + 5 + 7', '**16**']], { reveal: 1 })}
<div class="two">${box('Two patterns', `${p('Shell {n} has {n} subshells and {n^2} orbitals.')}${p('A subshell has {2ℓ + 1} orbitals: 1, 3, 5, 7.')}`)}<div class="box gold step">${p('**Why is there no 2d?** A d orbital needs {ℓ = 2}. When {n = 2}, {ℓ} stops at 1.')}</div></div>`,
  { notes: 'Table 3.2, page 93, and Figure 3.15, page 94. Have them predict the n = 5 row: 25 orbitals, with a new kind, g, that no known atom uses in its ground state.' });

live('lab-address', '3.7 Quantum numbers', 'Find the orbital by its address', 'Set the three numbers. The picture tells you whether that address exists.', 'address', 'Six orbitals to find. Let students break the rules on purpose: set n = 2 and ℓ = 2 and read the message. Ask for the rule in their own words each time. Each step turns green when it is right, after Check.');

slide('ex-4f', '3.7 Quantum numbers', 'Worked problem: every orbital in the 4f subshell', `
${p('List the values of {n}, {ℓ} and {m_ℓ}. How many orbitals are there?', 'lead')}
${table('Read the name, then follow the rules', ['Clue', 'What it gives'], [['The number 4', '{n = 4}'], ['The letter f', '{ℓ = 3}'], ['{m_ℓ} runs from {−ℓ} to {+ℓ}', '{m_ℓ = −3, −2, −1, 0, +1, +2, +3}'], ['Count them', '**7 orbitals**, the same as {2ℓ + 1}']], { hide: 1, reveal: 1 })}
<div class="box gold step">${p('**Your turn:** could there be a 3f orbital? Say which rule decides.')}</div>`,
  { notes: 'Answer: no. With n = 3, ℓ can only be 0, 1 or 2. Worked Example 3.9, page 98, does 4d. Note that no particular value of mℓ belongs to a particular direction such as x or y.' });

slide('spin', '3.7 Quantum numbers', 'Electrons also have spin', `
<div class="two l6040 mid"><figure>${svg(1000, 430, 'A beam of hydrogen atoms leaves an oven, passes through a slit and then between the poles of a magnet. It splits into two beams that make two equal spots on a screen.', `
<rect x="20" y="150" width="150" height="130" rx="14" fill="#8E9BAD" stroke="${C.navy}" stroke-width="6"/>${tx(95, 326, 'Oven', 32, fat + ' ' + mid)}<path d="M290 110V200M290 230V320" stroke="${C.navy}" stroke-width="14"/>${tx(290, 366, 'Slit', 32, fat + ' ' + mid)}<path d="M420 70H650V140L535 180L420 140Z" fill="${C.gold}" stroke="${C.navy}" stroke-width="5"/><path d="M420 290H650V360H420Z" fill="${C.sky}" stroke="${C.navy}" stroke-width="5"/>${tx(535, 124, 'N', 40, fat + ' ' + mid)}${tx(535, 340, 'S', 40, fat + ' ' + mid)}${tx(535, 410, 'Uneven magnet', 32, fat + ' ' + mid)}<path d="M170 215H440" stroke="${C.blue}" stroke-width="9"/><path d="M440 215Q560 212 860 120" fill="none" stroke="${C.blue}" stroke-width="7"/><path d="M440 215Q560 218 860 310" fill="none" stroke="${C.pen}" stroke-width="7" stroke-dasharray="18 9"/><path d="M870 60V370" stroke="${C.navy}" stroke-width="12"/>${tx(890, 130, '+½', 40, fat)}${tx(890, 324, '−½', 40, fat)}`)}</figure>
<div class="stack">${box('Stern and Gerlach', p('Each atom had one unpaired electron. The beam split into **two** spots, never three and never a smear.'))}${box('Two choices only', `${big('m_s = +½ or −½')}${p('An electron acts like a tiny magnet that can point one of two ways.')}`)}</div></div>
<div class="box gold">${p('**Two electrons in one orbital** must have opposite spins. We call them **paired**. Chapter 4 builds the periodic table from this rule.')}</div>`,
  { notes: 'Page 95, Figures 3.16 and 3.17. Picture a spinning ball if it helps, but the electron is not really a rotating ball. The limit of two electrons for each orbital (page 101) leads to electron configurations in Section 4.2.' });

vote('badset', '3.7 Quantum numbers', 'Which set of quantum numbers (n, ℓ, mℓ) is not allowed?', { c: ['4, 2, −2', '3, 0, 0', '2, 2, 1', '5, 1, 0'], a: 3, why: 'With n = 2, ℓ can be only 0 or 1, so ℓ = 2 is impossible. There is no 2d subshell. The other sets are a 4d, a 3s and a 5p orbital.', notes: 'Ask each section of the room to name the orbital for one of the three allowed sets.' });

/* ---------------------------------------------------------------- 3.8 */
slide('shapes', '3.8 Atomic orbitals', 'Letters are shapes', `
<div class="three">${[['s', 'Sphere', '1 in every shell', 'A shaded sphere', `<circle cx="200" cy="130" r="92" fill="${C.sky}" stroke="${C.navy}" stroke-width="5"/>`, '{ℓ = 0}'], ['p', 'Two lobes', '3 in a set, from {n = 2}', 'Two lobes, one above and one below the nucleus', `<path d="M200 130C130 96 138 14 200 14S270 96 200 130C130 164 138 246 200 246S270 164 200 130Z" fill="${C.sky}" stroke="${C.navy}" stroke-width="5"/>`, '{ℓ = 1}'], ['d', 'Mostly four lobes', '5 in a set, from {n = 3}', 'On the left, four lobes in a cloverleaf. On the right, two lobes with a ring around the middle.', `${[45, 135, 225, 315].map(a => `<path transform="translate(108 130) rotate(${a})" d="M0 0C-44 -26 -38 -104 0 -104S44 -26 0 0Z" fill="${C.sky}" stroke="${C.navy}" stroke-width="5"/>`).join('')}<path d="M246 130a62 17 0 0 1 124 0" fill="none" stroke="${C.navy}" stroke-width="24"/><path d="M246 130a62 17 0 0 1 124 0" fill="none" stroke="${C.sky}" stroke-width="15"/><path d="M308 130C262 106 268 22 308 22S354 106 308 130C262 154 268 238 308 238S354 154 308 130Z" fill="${C.sky}" stroke="${C.navy}" stroke-width="5"/><path d="M246 128v4a62 17 0 0 0 124 0v-4" fill="none" stroke="${C.navy}" stroke-width="24"/><path d="M246 128v4a62 17 0 0 0 124 0v-4" fill="none" stroke="${C.sky}" stroke-width="15"/>`, '{ℓ = 2}']].map(([l, a, b, alt, art, q]) => `<div class="box" style="align-items:center;text-align:center"><figure style="width:88%">${svg(400, 260, alt, art)}</figure><h3>${l}: ${a}</h3><p>${t(q)}<br>${t(b)}</p></div>`).join('')}</div>
<div class="two">${box('What the surface means', p('A boundary surface holds the electron about 90% of the time. The cloud itself has no edge.'))}${box('Size goes with n', p('A 3s orbital is a sphere like 1s, but larger, with two nodes hidden inside.'))}</div>`,
  { notes: 'Pages 96 to 98, Figures 3.18 to 3.20. The names px, py and pz give the axis. The f orbitals (seven in a set) matter for elements past atomic number 57, and their shapes are not needed here.' });

live('lab-orbital', '3.8 Atomic orbitals', 'Turn the orbitals around', 'Where are the lobes, and where is the electron never found?', 'orbital', 'Choose each p orbital in turn, with the same view, so that students see one shape pointing three ways. Then the five d orbitals. Mystery orbital hides the name and picks a random view: is it s, p or d? The dots come from the real hydrogen wave functions. Every move works with the sliders, and Spin it once makes one turn and stops.');

slide('levels', '3.8 Atomic orbitals', 'In hydrogen, only n sets the energy', `
<div class="two l6040 mid"><figure>${svg(1000, 520, 'Energy diagram for hydrogen. One box at the bottom for 1s. Higher up, four boxes at the same height: 2s and three 2p. Higher still, nine boxes at the same height: 3s, three 3p and five 3d.', `
<path d="M50 500V30" stroke="${C.navy}" stroke-width="6"/><path d="M50 14l-14 28h28z" fill="${C.navy}"/><text transform="translate(30 270) rotate(-90)" text-anchor="middle" font-size="30" font-weight="700" fill="${C.ink}">Energy</text>
${[[440, [['1s', 1]]], [190, [['2s', 1], ['2p', 3]]], [70, [['3s', 1], ['3p', 3], ['3d', 5]]]].map(([y, g]) => { let x = 100, o = ''; g.forEach(([n, c]) => { for (let i = 0; i < c; i++) o += `<rect x="${x + i * 72}" y="${y}" width="64" height="52" rx="6" fill="${n[1] === 's' ? C.gold : n[1] === 'p' ? '#BBD9F3' : '#fff'}" stroke="${C.navy}" stroke-width="4"/>`; o += tx(x + c * 36 - 4, y - 14, n, 32, fat + ' ' + mid); x += c * 72 + 40; }); return o; }).join('')}`)}</figure>
<div class="stack">${box('Same n, same energy', p('{1s < 2s = 2p < 3s = 3p = 3d}')).replace('<p>', '<p style="font-size:3.6rem;font-weight:700">')}${box('Only for hydrogen', p('With two or more electrons, they push on each other, and 2s, 2p and the rest split apart. That is Chapter 4.'), 'gold')}</div></div>
${p('This is Bohr’s ladder again, now with one, four and nine places to be on each step.', 'lead')}`,
  { notes: 'Page 99, Figure 3.21. Each box is one orbital. The fourth shell has 16 boxes at the same height. Do not let students memorize "2s is lower than 2p" yet: in hydrogen they are equal.' });

vote('same', '3.8 Atomic orbitals', 'In a hydrogen atom, which of these orbitals has the highest energy?', { c: ['3s', '3p', '3d', 'All three are equal'], a: 4, why: 'With only one electron, the energy depends on n alone, and n = 3 for all of them. In atoms with more electrons the three split apart, with 3d highest.', notes: 'Students who have seen electron configurations before will pick 3d. They are thinking of atoms with more than one electron.' });

/* ---------------------------------------------------------------- close */
live('lab-ideas', 'Review', 'Whose idea was it?', 'Hold up 1 to 5 fingers for the bins from left to right.', 'sort', 'Nine cards in random order. The dates run from left to right, so this also reviews the story of the chapter. Schrödinger (1926) is missing on purpose: ask what he added.', 'data-deck="ideas"');

live('showdown', 'Review', 'Chapter 3 showdown', 'Split the room into Team Blue and Team Gold. Everyone writes an answer before anyone speaks.', 'showdown', 'Twenty questions, four from each category. Scores survive a page refresh. To keep everyone working, call on a random student for the team answer. If a team misses, the other team can steal.', 'data-set="ch3"');

slide('wrap', 'Review', 'What to take home', `
<div class="two l4060"><div class="stack">${box('Four equations', `${['c = λν', 'E = hν', 'hν = E_k + W', 'λ = h ÷ mu'].map(s => `<p style="font-size:3.5rem;font-weight:700">${N(s)}</p>`).join('')}`)}${box('One habit', p('Meters, kilograms, seconds, joules. Convert first, then calculate.'), 'gold')}</div>
${table('Practice in Burdge and Overby, Chapter 3', ['Skill', 'Worked Example', 'Section Review'], [['Energy', '3.1 and 3.2, page 68', '3.1, page 69'], ['Wavelength, frequency', '3.3, page 73', '3.2, page 73'], ['Photons', '3.4, page 77', '3.3, page 78'], ['Hydrogen lines', '3.5, page 86', '3.4, page 86'], ['Matter waves', '3.6, page 88', '3.5, page 89'], ['Uncertainty', '3.7, page 90', '3.6, page 92'], ['Quantum numbers', '3.8, page 94', '3.7, page 95'], ['Orbitals', '3.9, page 98', '3.8, page 99']]).replace('<table>', '<table style="font-size:2.7rem;line-height:1.2">')}</div>
<div class="box blue">${p('**Exit question:** why is “the electron orbits the nucleus like a planet” wrong? Use the word **probability** in your answer.')}</div>`,
  { notes: 'A good exit answer: an orbit would give an exact position and velocity at every moment, which the uncertainty principle rules out. An orbital gives only the probability of finding the electron in each place. These slides, with every lab, open in any browser in a reading view, so students can go back through them at home.' });

module.exports = {
  title: 'Chapter 3: Quantum Theory and the Electronic Structure of Atoms', S, POLLS, hand, bolt, scripts: ['math', 'qrcode', 'live', 'labs', 'labs3', 'deck'],
  about: 'Interactive lecture slides for General Chemistry I, Chapter 3: energy, light, photons, the hydrogen atom, matter waves, quantum numbers and atomic orbitals.'
};
