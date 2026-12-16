/* Honors Chemistry · Unit 3: Atomic Structure, Light & Electrons
   Sources (Harris): Unit 3 Quiz 1 Review (atomic structure & light) and the Electron Configuration warm-ups.
   Constants as given on the quiz: h = 6.626 × 10⁻³⁴ J·s, c = 3.0 × 10⁸ m/s. Valence electrons follow the class:
   the s and p electrons in the highest energy level (so transition metals like Mn have 2). */
(() => {
const pick = a => a[Math.floor(Math.random() * a.length)];
const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const sfOf = s => { s = String(s).replace(/^-/, ""); if (s.includes(".")) return s.replace(".", "").replace(/^0+/, "").length; return s.replace(/^0+/, "").replace(/0+$/, "").length; };
const sci = (x, n) => { const [m, e] = x.toExponential(n - 1).split("e"); return `${m}*10^${+e}`; };
const pretty = a => String(a).replace(/\*10\^(-?\d+)/, " × 10^$1").replace(/-/g, "−");
const supNum = n => String(n).replace(/-/g, "⁻").replace(/\d/g, d => "⁰¹²³⁴⁵⁶⁷⁸⁹"[d]);
const sciTxt = (m, e) => `${m} × 10${supNum(e)}`;

/* ---------- element data: Z → [symbol, name, most common mass number] ---------- */
const EL = {1:["H","hydrogen",1],2:["He","helium",4],3:["Li","lithium",7],4:["Be","beryllium",9],5:["B","boron",11],6:["C","carbon",12],7:["N","nitrogen",14],8:["O","oxygen",16],9:["F","fluorine",19],10:["Ne","neon",20],
  11:["Na","sodium",23],12:["Mg","magnesium",24],13:["Al","aluminum",27],14:["Si","silicon",28],15:["P","phosphorus",31],16:["S","sulfur",32],17:["Cl","chlorine",35],18:["Ar","argon",40],19:["K","potassium",39],20:["Ca","calcium",40],
  21:["Sc","scandium",45],22:["Ti","titanium",48],23:["V","vanadium",51],25:["Mn","manganese",55],26:["Fe","iron",56],27:["Co","cobalt",59],28:["Ni","nickel",59],30:["Zn","zinc",65],31:["Ga","gallium",70],32:["Ge","germanium",73],
  33:["As","arsenic",75],34:["Se","selenium",79],35:["Br","bromine",80],36:["Kr","krypton",84],37:["Rb","rubidium",85],38:["Sr","strontium",88],47:["Ag","silver",108],50:["Sn","tin",119],53:["I","iodine",127],56:["Ba","barium",137]};
// common ion charges
const ION = {Li:1, Na:1, K:1, Rb:1, Be:2, Mg:2, Ca:2, Sr:2, Ba:2, Al:3, Ga:3, N:-3, P:-3, As:-3, O:-2, S:-2, Se:-2, F:-1, Cl:-1, Br:-1, I:-1, Fe:3, Co:2, Ni:2, Zn:2, Ag:1, Sn:2, Sc:3};
// electron configurations by the Aufbau order (Z ≤ 38, skipping the Cr and Cu exceptions, which aren't in EL)
const ORDER = ["1s","2s","2p","3s","3p","4s","3d","4p","5s","4d","5p"], CAP = {s:2, p:6, d:10};
const NOBLE = [[2,"He"],[10,"Ne"],[18,"Ar"],[36,"Kr"]];
function config(Z){
  const subs = []; let left = Z;
  for (const o of ORDER){ if (!left) break; const c = Math.min(CAP[o[1]], left); subs.push([o, c]); left -= c; }
  const core = NOBLE.filter(([z]) => z < Z).pop();
  let used = 0, start = 0;
  if (core){ while (used < core[0]){ used += subs[start][1]; start++; } }
  const tail = subs.slice(start).map(([o, c]) => o + c).join(" ");
  const full = subs.map(([o, c]) => o + c).join(" ");
  const top = Math.max(...subs.map(([o]) => +o[0]));
  const valence = subs.filter(([o]) => +o[0] === top && o[1] !== "d").reduce((t, [, c]) => t + c, 0);
  const unpaired = subs.reduce((t, [o, c]) => { const orb = CAP[o[1]] / 2; return t + (c <= orb ? c : 2 * orb - c); }, 0);
  return {abbr: core ? `[${core[1]}] ${tail}` : full, full, valence, unpaired, last: subs[subs.length - 1]};
}
const cfgTxt = s => s.replace(/(\d[spdf])(\d+)/g, (m, o, c) => o + supNum(c));
// Bohr model: 2, 8, 8, 2 for the first 20 elements
const bohr = Z => { const out = []; let left = Z; for (const cap of [2, 8, 8, 2]){ if (!left) break; out.push(Math.min(cap, left)); left -= Math.min(cap, left); } return out; };

Study.addUnit("hchem", {
  id: "u3",
  name: "Unit 3: Atoms, Light & Electrons",
  short: "Unit 3",
  sections: [
    {id:"3.1", name:"3.1 Protons, Neutrons, Electrons: Isotopes & Ions"},
    {id:"3.2", name:"3.2 Bohr Models & Energy Levels"},
    {id:"3.3", name:"3.3 Light: Wavelength, Frequency & Energy"},
    {id:"3.4", name:"3.4 Electron Configuration"}
  ],

  notes: {
    "3.1": [
      {sum:["Atomic number = number of protons. It decides which element it is.", "Mass number = protons + neutrons. Neutrons = mass number − atomic number.", "Neutral atom: electrons = protons.", "Ion: electrons change. Positive ion = lost electrons; negative ion = gained electrons."]},
      {table:{head:["Different number of…", "Makes a(n)…", "Example"], rows:[["protons", "different element", "C (6) vs N (7)"], ["neutrons", "isotope", "Cl-35 vs Cl-37"], ["electrons", "ion", "Br vs Br⁻"]]}},
      {ex:{q:"Co-60 with 24 electrons.", a:["Cobalt is element 27: 27 protons.", "Neutrons = 60 − 27 = 33.", "27 protons, 24 electrons → it lost 3 → charge 3+."]}},
      {ex:{q:"An element has mass number 65 and 35 neutrons. Which is it?", a:["Protons = 65 − 35 = 30.", "Atomic number 30 is zinc (Zn)."]}},
      {warn:"Charge = protons − electrons. Gaining electrons makes it negative: Br⁻ has 36 electrons, not 34."},
      {check:[{q:"How many protons, neutrons and electrons in ⁸⁰Br⁻?", a:"35 protons, 45 neutrons, 36 electrons."}]}
    ],
    "3.2": [
      {sum:["Bohr model: electrons orbit the nucleus in energy levels (n = 1, 2, 3…).", "For the first 20 elements, fill 2, then 8, then 8, then 2.", "Ground state: every electron in the lowest levels it can be. Excited state: an electron has jumped up.", "Electrons ABSORB energy to jump up and RELEASE energy (as light) when they fall back down."]},
      {ex:{q:"Chlorine-35: protons, electrons, neutrons and electrons in the 3rd level?", a:["17 protons, 17 electrons, 35 − 17 = 18 neutrons.", "Levels: 2, 8, 7 → 7 electrons in the 3rd level."]}},
      {p:"The bigger the drop, the more energy the released light carries: higher frequency and shorter wavelength. In hydrogen, a fall from n = 6 to n = 2 gives violet light; a fall from n = 3 to n = 2 is the smallest visible drop and gives red light."},
      {check:[{q:"An electron falls from n = 5 to n = 2. Is energy absorbed or released?", a:"Released, as a photon of light."}]}
    ],
    "3.3": [
      {sum:["c = λν: speed of light = wavelength × frequency. c = 3.0 × 10⁸ m/s.", "E = hν: energy = Planck's constant × frequency. h = 6.626 × 10⁻³⁴ J·s.", "Wavelength and frequency are INDIRECT (inverse): longer wavelength, lower frequency.", "Energy and frequency are DIRECT: higher frequency, more energy."]},
      {table:{head:["Symbol", "Means", "Unit"], rows:[["λ (lambda)", "wavelength", "m"], ["ν (nu)", "frequency", "Hz = 1/s"], ["E", "energy of a photon", "J (joules)"], ["c", "speed of light", "m/s"], ["h", "Planck's constant", "J·s"]]}},
      {p:"Visible light from lowest to highest energy: red, orange, yellow, green, blue, violet. Red has the longest wavelength and lowest frequency; violet has the shortest wavelength, highest frequency and most energy."},
      {ex:{q:"Light has a wavelength of 6.50 × 10⁻⁷ m. Find its frequency and energy.", a:["ν = c ÷ λ = 3.0 × 10⁸ ÷ 6.50 × 10⁻⁷ = 4.6 × 10¹⁴ Hz.", "E = hν = 6.626 × 10⁻³⁴ × 4.6 × 10¹⁴ = 3.1 × 10⁻¹⁹ J."]}},
      {warn:"Wavelengths are often given in nm. Convert to meters first: 1 nm = 10⁻⁹ m, so 650 nm = 6.50 × 10⁻⁷ m."},
      {check:[{q:"Which has more energy per photon: red or blue light?", a:"Blue: higher frequency, so more energy."}]}
    ],
    "3.4": [
      {sum:["Electron configuration lists the sublevels electrons fill, with the number in each as a superscript: 1s² 2s² 2p⁶…", "Fill in order of energy (Aufbau): 1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p.", "Sublevels hold s = 2, p = 6, d = 10 electrons (1, 3, 5 orbitals).", "Abbreviated: start with the noble gas before the element in brackets: S = [Ne] 3s² 3p⁴."]},
      {table:{head:["Rule", "Says"], rows:[["Aufbau", "fill the lowest energy sublevel first"], ["Pauli exclusion", "an orbital holds at most 2 electrons, with opposite spins (↑↓)"], ["Hund's rule", "in a sublevel, put one electron in each orbital before pairing any"]]}},
      {ex:{q:"Manganese (Mn, 25 electrons).", a:["[Ar] 4s² 3d⁵.", "Valence electrons: the highest level is 4, with 2 electrons → 2.", "Orbital diagram: 3d has 5 orbitals with one electron each → 5 unpaired."]}},
      {ex:{q:"Arsenic (As, 33 electrons).", a:["[Ar] 4s² 3d¹⁰ 4p³.", "Level 4 has 4s² 4p³ → 5 valence electrons.", "3 p electrons go in 3 different orbitals → 3 unpaired."]}},
      {tip:"Type configurations here as [Ne] 3s2 3p4. Order and spacing don't matter, and the full form works too."},
      {check:[{q:"How many unpaired electrons does sulfur have?", a:"2: 3p⁴ fills ↑↓ ↑ ↑."}]}
    ]
  },

  problems(k){
    const mc = (sec, src, text, opts, why) => k.choice([sec], src, text, opts, opts[0], [].concat(why), {shuffle:true});
    const nums = (sec, src, text, pairs, why) => k.ask([sec], src, text, pairs.map(([l, a]) => k.F.num(l, a)), [].concat(why));
    const sf = (sec, src, text, a, n, why, l) => k.ask([sec], src, text, [k.F.sci(l || "Answer", a, n)], [].concat(why));
    const Q = "Unit 3 Quiz 1 Review", W = "E. Config. Warm-up", N1 = "3.1 Practice", N2 = "3.2 Practice", N3 = "3.3 Practice", N4 = "3.4 Practice";

    /* ===== 3.1 ===== */
    nums("3.1", Q, "P-31 is neutral. Fill in its protons, neutrons and electrons.", [["Protons", 15], ["Neutrons", 16], ["Electrons", 15]], ["Phosphorus is element 15.", "Neutrons = 31 − 15 = 16. Neutral → 15 electrons."]);
    k.ask(["3.1"], Q, "Co-60 has 24 electrons. Find its protons, neutrons and charge.", [k.F.num("Protons", 27), k.F.num("Neutrons", 33), k.F.charge("Charge", 3)], ["Cobalt is element 27. Neutrons = 60 − 27 = 33.", "27 − 24 = +3."]);
    k.ask(["3.1"], Q, "Element 35 has mass number 80 and a −1 charge. Find its symbol, neutrons and electrons.", [k.F.formula("Symbol", "Br"), k.F.num("Neutrons", 45), k.F.num("Electrons", 36)], ["Element 35 is bromine.", "80 − 35 = 45 neutrons. −1 → gained one → 36 electrons."]);
    nums("3.1", Q, "Chlorine-35 (neutral): protons, neutrons, electrons?", [["Protons", 17], ["Neutrons", 18], ["Electrons", 17]], ["Cl is element 17; 35 − 17 = 18."]);
    k.ask(["3.1"], Q, "An element has a mass number of 65 and 35 neutrons. How many protons, and what is it?", [k.F.num("Protons", 30), k.F.formula("Symbol", "Zn")], ["65 − 35 = 30 protons → element 30, zinc."]);
    mc("3.1", Q, "Which particle is different in an isotope?", ["Neutron", "Proton", "Electron", "None of them"], ["Same element (same protons), different mass → different neutrons."]);
    mc("3.1", Q, "Which particle is different in an ion?", ["Electron", "Proton", "Neutron", "None of them"], ["Ions gain or lose electrons."]);
    mc("3.1", N1, "What tells you which element an atom is?", ["Its number of protons", "Its number of neutrons", "Its number of electrons", "Its mass number"], ["Atomic number = protons."]);
    mc("3.1", N1, "An atom with 12 protons and 10 electrons is", ["a 2+ ion", "a 2− ion", "neutral", "an isotope of neon"], ["12 − 10 = +2."]);
    nums("3.1", N1, "O²⁻ with mass number 18: protons, neutrons, electrons?", [["Protons", 8], ["Neutrons", 10], ["Electrons", 10]], ["O is element 8; 18 − 8 = 10 neutrons.", "2− → gained 2 → 10 electrons."]);
    nums("3.1", N1, "Al³⁺ (mass number 27): protons, neutrons, electrons?", [["Protons", 13], ["Neutrons", 14], ["Electrons", 10]], ["27 − 13 = 14. Lost 3 → 10 electrons."]);
    mc("3.1", N1, "Carbon-12 and carbon-14 are", ["isotopes", "ions", "different elements", "the same atom"], ["Same protons (6), different neutrons (6 vs 8)."]);

    /* ===== 3.2 ===== */
    k.ask(["3.2"], Q, "How many electrons does a neutral chlorine atom have in its 3rd energy level?", [k.F.num("Electrons", 7)], ["17 electrons: 2, 8, 7."]);
    mc("3.2", Q, "When an electron falls to a lower level and gives off light, it moves from the", ["excited state to the ground state", "ground state to the excited state", "nucleus to the first level", "ground state to the nucleus"], ["Releasing energy = falling back toward the ground state."]);
    mc("3.2", N2, "To jump to a higher energy level, an electron must", ["absorb energy", "release energy", "lose a proton", "become a neutron"], ["Going up costs energy; coming down gives it off."]);
    const DROPS = "A hydrogen electron can fall n = 6 → 2, n = 5 → 2, n = 4 → 2 or n = 3 → 2.";
    mc("3.2", Q, `${DROPS} Which releases the LOWEST energy?`, ["n = 3 → 2", "n = 6 → 2", "n = 5 → 2", "n = 4 → 2"], ["The smallest drop releases the least energy."]);
    mc("3.2", Q, `${DROPS} Which releases the SHORTEST wavelength?`, ["n = 6 → 2", "n = 3 → 2", "n = 4 → 2", "n = 5 → 2"], ["Biggest drop → most energy → highest frequency → shortest wavelength."]);
    mc("3.2", Q, `${DROPS} Which most likely gives off red light?`, ["n = 3 → 2", "n = 6 → 2", "n = 5 → 2", "n = 4 → 2"], ["Red is the lowest-energy visible light, from the smallest drop."]);
    mc("3.2", Q, `${DROPS} Which most likely gives off violet light?`, ["n = 6 → 2", "n = 3 → 2", "n = 4 → 2", "n = 5 → 2"], ["Violet is the highest-energy visible light, from the biggest drop."]);
    mc("3.2", N2, "How many electrons fit in the first and second energy levels (Bohr model)?", ["2 and 8", "8 and 8", "2 and 2", "8 and 18"], ["First 20 elements: 2, 8, 8, 2."]);
    mc("3.2", N2, "What is the ground state?", ["Every electron in the lowest energy levels it can occupy", "An electron that has absorbed energy and jumped up a level", "An atom that has lost all of its outer electrons", "The level where electrons are farthest from the nucleus"], ["Excited = an electron bumped to a higher level."]);
    k.ask(["3.2"], N2, "Draw a Bohr model of calcium (Ca). How many electrons are in each level?", [k.F.num("Level 1", 2), k.F.num("Level 2", 8), k.F.num("Level 3", 8), k.F.num("Level 4", 2)], ["20 electrons: 2, 8, 8, 2."]);

    /* ===== 3.3 ===== */
    mc("3.3", Q, "Wavelength and frequency are", ["indirectly (inversely) related", "directly related", "not related at all", "always equal to each other"], ["c = λν: if λ goes up, ν goes down."]);
    mc("3.3", Q, "Energy and frequency are", ["directly related", "indirectly related", "not related", "always equal"], ["E = hν: more frequency, more energy."]);
    mc("3.3", Q, "Of red, orange, yellow, green and blue light, which has the longest wavelength?", ["Red", "Blue", "Green", "Yellow"], ["Red waves are the most stretched out."]);
    mc("3.3", Q, "Of red, orange, yellow, green and blue light, which has the highest frequency?", ["Blue", "Red", "Orange", "Yellow"], ["Shortest wavelength → highest frequency."]);
    mc("3.3", Q, "Of red, orange, yellow, green and blue light, which has the least energy?", ["Red", "Blue", "Green", "Orange"], ["Lowest frequency → lowest energy."]);
    mc("3.3", Q, "In c = λν, what does ν stand for, and what's its unit?", ["Frequency, in Hz (1/s)", "Wavelength, in m", "Energy, in J", "Velocity, in m/s"], ["ν (nu) is frequency."]);
    mc("3.3", Q, "In E = hν, what is the unit of E?", ["Joules (J)", "Hertz (Hz)", "Meters (m)", "J·s"], ["E is the energy of one photon."]);
    mc("3.3", Q, "What does λ stand for, and what unit goes with it in c = λν?", ["Wavelength, in meters", "Frequency, in Hz", "Energy, in joules", "Speed, in m/s"], ["Use meters so it matches c in m/s."]);
    sf("3.3", N3, "Light has a wavelength of 6.50 × 10⁻⁷ m. What is its frequency? (c = 3.0 × 10⁸ m/s)", "4.6*10^14", 2, ["ν = c ÷ λ = 3.0 × 10⁸ ÷ 6.50 × 10⁻⁷ = 4.6 × 10¹⁴ Hz."], "ν (Hz)");
    sf("3.3", N3, "A photon has a frequency of 5.0 × 10¹⁴ Hz. What is its energy? (h = 6.626 × 10⁻³⁴ J·s)", "3.3*10^-19", 2, ["E = hν = 6.626 × 10⁻³⁴ × 5.0 × 10¹⁴ = 3.3 × 10⁻¹⁹ J."], "E (J)");
    sf("3.3", N3, "A photon has an energy of 4.0 × 10⁻¹⁹ J. What is its frequency? (h = 6.626 × 10⁻³⁴ J·s)", "6.0*10^14", 2, ["ν = E ÷ h = 4.0 × 10⁻¹⁹ ÷ 6.626 × 10⁻³⁴ = 6.0 × 10¹⁴ Hz."], "ν (Hz)");
    sf("3.3", N3, "Light has a frequency of 7.5 × 10¹⁴ Hz. What is its wavelength? (c = 3.0 × 10⁸ m/s)", "4.0*10^-7", 2, ["λ = c ÷ ν = 3.0 × 10⁸ ÷ 7.5 × 10¹⁴ = 4.0 × 10⁻⁷ m."], "λ (m)");
    sf("3.3", N3, "Light has a wavelength of 4.5 × 10⁻⁷ m. What is the energy of one photon? (c = 3.0 × 10⁸ m/s, h = 6.626 × 10⁻³⁴ J·s)", "4.4*10^-19", 2, ["ν = c ÷ λ = 6.7 × 10¹⁴ Hz.", "E = hν = 4.4 × 10⁻¹⁹ J."], "E (J)");
    sf("3.3", N3, "A radio station broadcasts at 9.8 × 10⁷ Hz. What is the wavelength? (c = 3.0 × 10⁸ m/s)", "3.1", 2, ["λ = 3.0 × 10⁸ ÷ 9.8 × 10⁷ = 3.06 → 3.1 m."], "λ (m)");
    sf("3.3", N3, "An X-ray has a wavelength of 1.0 × 10⁻¹⁰ m. What is the energy of one photon? (c = 3.0 × 10⁸ m/s, h = 6.626 × 10⁻³⁴ J·s)", "2.0*10^-15", 2, ["ν = 3.0 × 10¹⁸ Hz.", "E = 6.626 × 10⁻³⁴ × 3.0 × 10¹⁸ = 2.0 × 10⁻¹⁵ J."], "E (J)");
    sf("3.3", N3, "Green light has a wavelength of 520 nm. What is its frequency? (c = 3.0 × 10⁸ m/s)", "5.8*10^14", 2, ["520 nm = 5.20 × 10⁻⁷ m.", "ν = 3.0 × 10⁸ ÷ 5.20 × 10⁻⁷ = 5.8 × 10¹⁴ Hz."], "ν (Hz)");

    /* ===== 3.4 ===== */
    [[16, "sulfur"], [25, "manganese"], [37, "rubidium"], [33, "arsenic"]].forEach(([Z, nm]) => {
      const c = config(Z), s = EL[Z][0];
      k.ask(["3.4"], W, `${nm.charAt(0).toUpperCase() + nm.slice(1)} (${s}): write the abbreviated electron configuration, and give the valence and unpaired electrons.`,
        [k.F.econfig("Configuration", c.abbr), k.F.num("Valence e⁻", c.valence), k.F.num("Unpaired e⁻", c.unpaired)],
        [`${s} has ${Z} electrons → ${cfgTxt(c.abbr)}.`, `Valence: electrons in the highest level (s and p) → ${c.valence}.`, `Orbital diagram: fill each orbital once before pairing (Hund's rule) → ${c.unpaired} unpaired.`]);
    });
    mc("3.4", N4, "Which rule says to put one electron in each orbital of a sublevel before pairing them?", ["Hund's rule", "Pauli exclusion principle", "Aufbau principle", "The octet rule"], ["Electrons spread out before they pair."]);
    mc("3.4", N4, "Which rule says an orbital holds at most two electrons, with opposite spins?", ["Pauli exclusion principle", "Hund's rule of spreading out", "Aufbau principle", "Coulomb's law of attraction"], ["↑↓ at most."]);
    mc("3.4", N4, "Which rule says electrons fill the lowest-energy sublevels first?", ["Aufbau principle", "Hund's rule", "Pauli exclusion principle", "Conservation of mass"], ["Aufbau = \"building up\"."]);
    mc("3.4", N4, "Which sublevel fills right after 4s?", ["3d", "4p", "4d", "3p"], ["Order: … 3p 4s 3d 4p …"]);
    mc("3.4", N4, "How many electrons can a d sublevel hold?", ["10", "6", "2", "14"], ["5 orbitals × 2 electrons."]);
    mc("3.4", N4, "How many orbitals are in a p sublevel?", ["3", "1", "5", "6"], ["3 orbitals, 6 electrons."]);
    mc("3.4", N4, "Which noble gas goes in brackets in the abbreviated configuration of iron (Fe)?", ["[Ar]", "[Ne]", "[Kr]", "[He]"], ["The noble gas just before Fe (26) is argon (18)."]);
  },

  drills: {
    // protons, neutrons, electrons for an isotope or ion
    "3.1": k => {
      const Z = +pick(Object.keys(EL)), [s, nm, A0] = EL[Z], A = Math.max(Z, A0 + pick([0, 0, 1, 2, -1])), q = Math.random() < 0.5 && ION[s] ? ION[s] : 0;
      const e = Z - q, tag = `${s}-${A}${q ? ` with a ${Math.abs(q)}${q > 0 ? "+" : "−"} charge` : " (neutral)"}`;
      if (Math.random() < 0.75)
        return {kind:"ask", text:`${tag}: how many protons, neutrons and electrons?`, fields:[k.F.num("Protons", Z), k.F.num("Neutrons", A - Z), k.F.num("Electrons", e)],
          steps:[`${s} is element ${Z} → ${Z} protons.`, `Neutrons = ${A} − ${Z} = ${A - Z}.`, q ? `${q > 0 ? `Lost ${q}` : `Gained ${-q}`} → ${e} electrons.` : `Neutral → ${e} electrons.`]};
      const Zi = +pick(Object.keys(EL).filter(z => ION[EL[z][0]])), [si, ni, Ai] = EL[Zi], qi = ION[si], ei = Zi - qi;
      return {kind:"ask", text:`An ion has ${Zi} protons, ${Ai - Zi} neutrons and ${ei} electrons. What is its symbol, mass number and charge?`, fields:[k.F.formula("Symbol", si), k.F.num("Mass number", Ai), k.F.charge("Charge", qi)],
        steps:[`${Zi} protons → ${ni} (${si}).`, `Mass number = ${Zi} + ${Ai - Zi} = ${Ai}.`, `Charge = ${Zi} − ${ei} = ${qi > 0 ? "+" : "−"}${Math.abs(qi)}.`]};
    },
    // Bohr model electrons by level (first 20)
    "3.2": k => {
      const Z = ri(3, 20), [s, nm] = EL[Z], b = bohr(Z);
      return {kind:"ask", text:`Draw a Bohr model of ${nm} (${s}). How many electrons are in its outermost level, and how many levels are used?`, fields:[k.F.num("Outer level", b[b.length - 1]), k.F.num("Levels", b.length)],
        steps:[`${Z} electrons fill 2, 8, 8, 2 → ${b.join(", ")}.`]};
    },
    // c = λν, E = hν
    "3.3": k => {
      const nm = ri(400, 700), lam = nm * 1e-9, nu = 3.0e8 / lam, E = 6.626e-34 * nu, r = ri(0, 2);
      const lamT = sciTxt((nm / 100).toFixed(2), -7);
      if (r === 0) return {kind:"ask", text:`Light has a wavelength of ${nm} nm. What is its frequency? (c = 3.0 × 10⁸ m/s)`, fields:[k.F.sci("ν (Hz)", sci(nu, 2), 2)], steps:[`${nm} nm = ${lamT} m.`, `ν = c ÷ λ = ${pretty(sci(nu, 2))} Hz.`]};
      if (r === 1) return {kind:"ask", text:`Light has a wavelength of ${nm} nm. What is the energy of one photon? (c = 3.0 × 10⁸ m/s, h = 6.626 × 10⁻³⁴ J·s)`, fields:[k.F.sci("E (J)", sci(E, 2), 2)], steps:[`${nm} nm = ${lamT} m; ν = c ÷ λ.`, `E = hν = ${pretty(sci(E, 2))} J.`]};
      const f = +(nu / 1e14).toFixed(1), Ef = 6.626e-34 * f * 1e14;
      return {kind:"ask", text:`A photon has a frequency of ${sciTxt(f.toFixed(1), 14)} Hz. What is its energy? (h = 6.626 × 10⁻³⁴ J·s)`, fields:[k.F.sci("E (J)", sci(Ef, 2), 2)], steps:[`E = hν = 6.626 × 10⁻³⁴ × ${sciTxt(f.toFixed(1), 14)} = ${pretty(sci(Ef, 2))} J.`]};
    },
    // electron configuration, valence and unpaired electrons
    "3.4": k => {
      const pool = Object.keys(EL).map(Number).filter(z => z <= 38), Z = pick(pool), [s, nm] = EL[Z], c = config(Z);
      if (Math.random() < 0.55)
        return {kind:"ask", text:`Write the abbreviated electron configuration for ${nm} (${s}).`, fields:[k.F.econfig("Configuration", c.abbr)],
          steps:[`${s} has ${Z} electrons. Fill 1s 2s 2p 3s 3p 4s 3d 4p 5s… in order.`, `→ ${cfgTxt(c.abbr)}.`]};
      return {kind:"ask", text:`${nm.charAt(0).toUpperCase() + nm.slice(1)} (${s}) is ${cfgTxt(c.abbr)}. How many valence electrons and unpaired electrons does it have?`, fields:[k.F.num("Valence e⁻", c.valence), k.F.num("Unpaired e⁻", c.unpaired)],
        steps:[`Valence: the s and p electrons in the highest level → ${c.valence}.`, `Unpaired: fill each orbital once before pairing (Hund's rule) → ${c.unpaired}.`]};
    }
  }
});
})();
