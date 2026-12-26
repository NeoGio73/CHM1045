# Interactive lecture slides

Web slides for General Chemistry I, with live labs and anonymous in-class voting built in. They run in any browser, with nothing to install.

| Chapter | Slides | Reading view |
| --- | --- | --- |
| 1. Chemistry: The Science of Change | [Present](https://neogio73.github.io/CHM1045/lectures/ch1/) | [Read](https://neogio73.github.io/CHM1045/lectures/ch1/?view=read) |
| 2. Atoms and the Periodic Table | [Present](https://neogio73.github.io/CHM1045/lectures/ch2/) | [Read](https://neogio73.github.io/CHM1045/lectures/ch2/?view=read) |
| 3. Quantum Theory and the Electronic Structure of Atoms | [Present](https://neogio73.github.io/CHM1045/lectures/ch3/) | [Read](https://neogio73.github.io/CHM1045/lectures/ch3/?view=read) |
| 4. Periodic Trends of the Elements | [Present](https://neogio73.github.io/CHM1045/lectures/ch4/) | [Read](https://neogio73.github.io/CHM1045/lectures/ch4/?view=read) |
| 5. Ionic and Covalent Compounds | [Present](https://neogio73.github.io/CHM1045/lectures/ch5/) | [Read](https://neogio73.github.io/CHM1045/lectures/ch5/?view=read) |
| 6. Representing Molecules | [Present](https://neogio73.github.io/CHM1045/lectures/ch6/) | [Read](https://neogio73.github.io/CHM1045/lectures/ch6/?view=read) |
| 7. Molecular Geometry, Intermolecular Forces, and Bonding Theories | [Present](https://neogio73.github.io/CHM1045/lectures/ch7/) | [Read](https://neogio73.github.io/CHM1045/lectures/ch7/?view=read) |
| 8. Chemical Reactions | [Present](https://neogio73.github.io/CHM1045/lectures/ch8/) | [Read](https://neogio73.github.io/CHM1045/lectures/ch8/?view=read) |
| 9. Chemical Reactions in Aqueous Solutions | [Present](https://neogio73.github.io/CHM1045/lectures/ch9/) | [Read](https://neogio73.github.io/CHM1045/lectures/ch9/?view=read) |
| 10. Energy Changes in Chemical Reactions | [Present](https://neogio73.github.io/CHM1045/lectures/ch10/) | [Read](https://neogio73.github.io/CHM1045/lectures/ch10/?view=read) |
| 11. Gases | [Present](https://neogio73.github.io/CHM1045/lectures/ch11/) | [Read](https://neogio73.github.io/CHM1045/lectures/ch11/?view=read) |

Students vote at [neogio73.github.io/CHM1045/vote](https://neogio73.github.io/CHM1045/vote/).

## Running a class

- **Move:** a clicker, the arrow keys, or Page Up and Page Down. Next reveals one step at a time.
- **Colors:** white slides are for notes, gold slides are votes, blue slides are live labs.
- **Votes:** the split stays hidden until you press Next or Show results. Press Vote again after students talk to a neighbor, and both votes are shown together. Without phones, press Count hands.
- **Class code:** opening the slides makes a new code, so every class starts from zero votes. Refreshing the page keeps the code. If the slides stay open between two classes, choose **Voting setup**, then **New class code**.
- **Notes** opens a second window with teaching notes and answers. **Print** gives one slide to a page, with room to write.

## Turning on phone votes (once)

Votes pass through a free Google Firebase Realtime Database. The free plan allows 100 phones at a time.

1. Go to [console.firebase.google.com](https://console.firebase.google.com), sign in with a Google account, and create a project. Google Analytics is not needed.
2. Open **Realtime Database** and choose **Create database**. Pick a United States location and start in **locked mode**.
3. Open the **Rules** tab. Replace everything there with the contents of [`firebase-rules.json`](firebase-rules.json).
4. In the rules, change `PUT-YOUR-PRESENTER-KEY-HERE` to a password of your own, then choose **Publish**. Keep this key private. It must never be saved in this repository.
5. Copy the database address from the **Data** tab. It looks like `https://your-project-default-rtdb.firebaseio.com`. Put it in [`config.js`](config.js) as `db`. The address is not a secret.
6. In the slides, choose **Voting setup**, type the presenter key, and choose **Save and test**.

Each classroom computer needs step 6 once. Or bookmark `.../lectures/ch1/#key=YOURKEY` in your own browser: opening it stores the key and removes it from the address bar.

## Editing the slides

The pages are built from `source/ch1.js` through `source/ch11.js`. After an edit, run `node lectures/source/build.js`.

## What a vote contains

A random ID made by the phone and a number from 1 to 4. No name, email, account or grade. The database rules refuse anything else, refuse votes after voting closes, and let only the presenter key change the question.

## Accessibility

Built to WCAG 2.1 Level AA. See [the accessibility page](https://neogio73.github.io/CHM1045/lectures/accessibility.html) for what was tested and what was not.

## Credits

Follows the order and terms of Chapters 1 to 11 of Burdge and Overby, *Chemistry: Atoms First*, 5th edition (McGraw Hill). The text, examples, drawings and simulations here are original. Fonts: Open Sans and Merriweather (SIL Open Font License). QR codes: qrcode-generator by Kazuhiko Arase (MIT License). Isotope data: the mendeleev package by Lukasz Mentel (MIT License). Average atomic masses follow the table in the textbook. Spectral lines: NIST Handbook of Basic Atomic Spectroscopic Data. Electron configurations: NIST. Atomic radii, electron affinities and first ionization energies follow the textbook, with chlorine and bromine ionization energies from standard tables. Effective nuclear charges: Clementi and Raimondi (1963). Lattice energies follow the textbook; ionic radii for six neighbors are from Shannon (1976). Electronegativities follow the textbook. Gas-phase dipole moments: NIST Computational Chemistry Comparison and Benchmark Database; bond lengths: NIST diatomic data. Boiling points not given in the textbook are standard reference values (CRC Handbook). Period 2 diatomic bond lengths and energies follow the textbook. First ionization energies of rubidium, strontium, cesium and barium: NIST. Solubility guidelines, the strong acids, the activity series and the pH values of common fluids follow the textbook. Specific heats, bond enthalpies and standard enthalpies of formation follow the textbook (Table 10.2, Table 10.4 and Appendix 2); the energy contents of benzoic acid and octane are standard reference values. Van der Waals constants and the vapor pressure of water follow the textbook (Tables 11.5 and 11.6).
