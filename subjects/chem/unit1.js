/* Honors Chemistry · Unit 1: Measurement, Density & Earth
   Sources (Harris): Scientific Notation & Significant Figures notes, Unit 1 worksheets (sig figs, math with sig figs,
   calculators, unit conversions, density, density lab), Density Sorting activity, Steel Wool & Systems activity,
   Earth's Layers & Heat activity, Earth Science extension (plate tectonics), Quiz 1 Review, Unit 1 Test Review,
   Phase Diagrams practice.
   Number answers can be typed as 2.5x10^3, 2.5e3 or 2500; "sf" answers must have the right number of sig figs. */
(() => {
const pick = a => a[Math.floor(Math.random() * a.length)];
const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
// significant figures in a written number (no exponent part)
const sfOf = s => { s = String(s).replace(/^-/, ""); if (s.includes(".")) return s.replace(".", "").replace(/^0+/, "").length; return s.replace(/^0+/, "").replace(/0+$/, "").length; };
// x rounded to n sig figs, written so the sig figs show (scientific notation when trailing zeros would be ambiguous)
function show(x, n){
  const r = Number(x.toPrecision(n));
  let t = r.toPrecision(n);
  const std = String(r);
  if (!/e/.test(std) && sfOf(std) === n) return std;
  if (!/e|\./.test(std) && std.replace(/^-/, "").length === n) return std + ".";   // 10. = 2 sig figs
  if (/e/.test(t) || sfOf(t) !== n){ const [m, e] = r.toExponential(n - 1).split("e"); return `${m}*10^${+e}`; }
  return t;
}
const pretty = a => String(a).replace(/\*10\^(-?\d+)/, " × 10^$1").replace(/-/g, "−");

Study.addUnit("hchem", {
  id: "u1",
  name: "Unit 1: Measurement, Density & Earth",
  short: "Unit 1",
  sections: [
    {id:"1.1", name:"1.1 Scientific Notation"},
    {id:"1.2", name:"1.2 Significant Figures & Rounding"},
    {id:"1.3", name:"1.3 Math with Sig Figs & Calculators"},
    {id:"1.4", name:"1.4 Unit Conversions"},
    {id:"1.5", name:"1.5 Density"},
    {id:"1.6", name:"1.6 Percent Error & Measurement"},
    {id:"1.7", name:"1.7 Systems & Conservation of Mass"},
    {id:"1.8", name:"1.8 Earth's Layers & Heat Transfer"},
    {id:"1.9", name:"1.9 Plate Tectonics"},
    {id:"1.10", name:"1.10 Phase Diagrams"}
  ],

  notes: {
    "1.1": [
      {sum:["Scientific notation writes very big or very small numbers as a × 10ⁿ.", "The first number must be at least 1 and less than 10.", "The exponent is how many places the decimal moves.", "A number less than 1 gets a negative exponent; greater than 1, a positive exponent."]},
      {ex:{q:"Write 3,250,000,000 and 0.0000004 in scientific notation.", a:["3,250,000,000: the decimal moves 9 places left → 3.25 × 10⁹.", "0.0000004: the decimal moves 7 places right → 4 × 10⁻⁷."]}},
      {ex:{q:"Write 6.02 × 10⁵ and 5.08 × 10⁻⁵ as regular numbers.", a:["Positive exponent: make it bigger → 602,000.", "Negative exponent: make it smaller than 1 → 0.0000508."]}},
      {tip:"On this site, type scientific notation as 4.5x10^3 or 4.5e3. On a calculator, use the EE (or EXP / ×10ˣ) button and the small negative (−), not the subtraction key."},
      {check:[{q:"Which is bigger: 4.0 × 10⁻³ or 2.09 × 10⁻¹?", a:"2.09 × 10⁻¹ = 0.209, which is bigger than 0.0040."}]}
    ],
    "1.2": [
      {sum:["All nonzero digits are significant.", "Sandwiched zeros count: 305 has 3.", "Trailing zeros count only if there's a decimal point: 350.0 has 4, 350 has 2.", "Leading zeros never count: 0.0035 has 2."]},
      {table:{head:["Number", "Sig figs", "Why"], rows:[["0.0050060", "5", "leading zeros don't count; the rest do (decimal point)"], ["68000", "2", "trailing zeros, no decimal point"], ["68.000", "5", "trailing zeros after a decimal point"], ["4 000.0", "5", "decimal point makes every zero count"], ["409", "3", "sandwiched zero"]]}},
      {h:"Rounding"},
      {p:"Count to the last significant digit you keep, then look at the next digit: 5 or more rounds up. Keep the number the same size by filling with zeros: 23,443 to 2 sig figs is 23,000 (not 23)."},
      {ex:{q:"Round 699.9 to 3 sig figs.", a:["The third digit is 9 and the next is 9, so round up → 700.", "700 only shows 1 sig fig, so write 700. or 7.00 × 10²."]}},
      {check:[{q:"How many sig figs in 0.004040?", a:"4: the leading zeros don't count, the zero between and the trailing zero do."}]}
    ],
    "1.3": [
      {sum:["Multiplying or dividing: the answer gets the fewest sig figs of any number you used.", "Exact counts and defined conversions (1 m = 100 cm) don't limit sig figs.", "Do the whole calculation first, then round once at the end."]},
      {ex:{q:"6.424 × 3500 = ?", a:["The calculator says 22,484.", "3500 has 2 sig figs, the fewest → 22,000 (2.2 × 10⁴)."]}},
      {ex:{q:"(4.2 × 10⁻⁶) ÷ [(7.3 × 10⁻¹⁶)(−7.9 × 10⁷)]", a:["Put the whole bottom in parentheses on the calculator.", "−72.828… → every number has 2 sig figs → −73."]}},
      {warn:"When dividing by two numbers, use parentheses around the bottom, or divide by each one. 4.2E−6 ÷ 7.3E−16 × −7.9E7 multiplies by the last number instead."},
      {check:[{q:"Calculate 12.4 × 12.8 × 16.", a:"2539.52 → 16 has 2 sig figs → 2500 (2.5 × 10³)."}]}
    ],
    "1.4": [
      {sum:["Multiply by conversion factors written as fractions equal to 1.", "Put the unit you want to cancel on the bottom.", "Chain several factors for multi-step conversions.", "Metric: 1 m = 100 cm = 1,000 mm = 10⁶ µm = 10⁹ nm; 1 km = 1,000 m; 1 L = 1,000 mL; 1 kg = 1,000 g."]},
      {ex:{q:"How many meters is 1.0 mile? (1 mi = 5,280 ft, 12 in = 1 ft, 1 in = 2.54 cm)", a:["1.0 mi × 5280 ft/1 mi × 12 in/1 ft × 2.54 cm/1 in × 1 m/100 cm.", "1609.3… m → 2 sig figs → 1600 m (1.6 × 10³ m)."]}},
      {ex:{q:"Convert 19.3 g/cm³ to lb/ft³. (1 lb = 454 g, 1 in³ = 16.4 cm³, 1 ft³ = 1728 in³)", a:["Two units change: grams on top, cm³ on the bottom.", "19.3 g/cm³ × 1 lb/454 g × 16.4 cm³/1 in³ × 1728 in³/1 ft³ = 1.20 × 10³ lb/ft³."]}},
      {check:[{q:"Convert 1,250,000 mg to kg.", a:"÷ 1000 → 1250 g, ÷ 1000 → 1.25 kg."}]}
    ],
    "1.5": [
      {sum:["Density = mass ÷ volume (D = m/V). Units: g/mL or g/cm³ (1 mL = 1 cm³).", "Mass = D × V. Volume = m ÷ D.", "Irregular solid: find volume by water displacement (V final − V initial).", "Less dense things float on more dense things. Density doesn't depend on how much you have."]},
      {ex:{q:"A rock in a graduated cylinder: empty cylinder 50.0 g, with 30.0 mL water 120. g, with the rock the water rises to 75 mL and the mass is 250. g.", a:["Rock mass = 250. − 120. = 130. g.", "Rock volume = 75 − 30.0 = 45 mL.", "D = 130. ÷ 45 = 2.9 g/mL (2 sig figs from 45)."]}},
      {ex:{q:"Zinc has a density of 7.13 g/cm³. What volume is 5 kg?", a:["5 kg × 1 g/0.001 kg × 1 cm³/7.13 g = 701 cm³.", "5 kg has 1 sig fig → 700 cm³."]}},
      {tip:"On a mass-vs-volume graph, the slope is the density."},
      {check:[{q:"Two same-size boxes have densities 5 and 10 g/cm³. Which is heavier?", a:"The 10 g/cm³ box: same volume, more mass packed in."}]}
    ],
    "1.6": [
      {sum:["Percent error = |experimental − accepted| ÷ accepted × 100.", "Read a graduated cylinder at the bottom of the meniscus, at eye level.", "Record every certain digit plus ONE estimated digit."]},
      {ex:{q:"1.84 g of CO₂ should form; a student gets 1.53 g. Percent error?", a:["|1.53 − 1.84| ÷ 1.84 × 100.", "0.31 ÷ 1.84 × 100 = 16.8%."]}},
      {ex:{q:"A ruler is marked every 1 cm and the object ends between 3 and 4. Which reading is valid: 3 cm, 3.2 cm or 3.25 cm?", a:["The marks make the ones digit certain; estimate one more digit.", "3.2 cm is valid (one estimated digit). 3 cm is too few, 3.25 cm too many."]}},
      {check:[{q:"If the marks are every 0.1 cm, how many decimal places should a reading have?", a:"Two: certain to 0.1, plus one estimated digit (like 3.25 cm)."}]}
    ],
    "1.7": [
      {sum:["Open system: matter AND energy can move in or out.", "Closed system: energy can move, matter can't.", "Isolated system: neither matter nor energy moves.", "Law of conservation of mass: in a closed system, the total mass before a reaction equals the total mass after."]},
      {ex:{q:"Steel wool burns in open air (4Fe + 3O₂ → 2Fe₂O₃). Does its mass go up, down or stay the same?", a:["Up: oxygen from the air joins the iron to make iron oxide.", "Mass of oxygen that reacted = mass after − mass before."]}},
      {p:"Stretching the steel wool out doesn't change its mass: the same atoms are just spread farther apart. If the burning happened in a closed or isolated system, the oxygen would already be counted inside, so the total mass wouldn't change."},
      {check:[{q:"A sealed thermos of hot soup is close to which kind of system?", a:"Isolated: no matter and (almost) no heat gets in or out."}]}
    ],
    "1.8": [
      {sum:["Layers from the outside in: atmosphere (gas), crust (solid rock), upper mantle and lower mantle (solid rock that slowly flows), outer core (liquid iron and nickel), inner core (solid iron and nickel).", "Density increases going inward; the inner core is densest, the atmosphere least.", "Temperature also increases toward the center.", "Heat flows from hot to cold."]},
      {table:{head:["Transfer", "How", "Where"], rows:[["Radiation", "electromagnetic waves, no matter needed", "Sun → Earth, through the atmosphere"], ["Conduction", "direct contact, particle to particle", "through the crust and solid inner core; between touching layers"], ["Convection", "hot, less dense material rises; cool, denser material sinks", "mantle, outer core, atmosphere"]]}},
      {p:"The outer core is liquid but denser than the solid mantle because it's made of heavy metals (iron and nickel), while the mantle is rock. The mantle is solid but can convect because, over millions of years, the hot rock flows slowly like putty. That convection is driven by heat from the core and from radioactive decay. Convection of liquid iron in the outer core creates Earth's magnetic field."},
      {check:[{q:"List the layers from least to most dense.", a:"Atmosphere, crust, mantle, outer core, inner core."}]}
    ],
    "1.9": [
      {sum:["The lithosphere (crust + top of the mantle) is broken into plates that move on the mantle, pushed by mantle convection.", "Continental plates move about 0–3 cm/yr; ocean plates up to about 10 cm/yr (measured with GPS).", "Most earthquakes and volcanoes happen at plate boundaries."]},
      {table:{head:["Boundary", "Motion", "Features", "Example"], rows:[["Divergent", "plates move apart", "seafloor spreading, mid-ocean ridges, rift valleys", "Mid-Atlantic Ridge, East Pacific Rise"], ["Convergent", "plates move together; one may subduct", "volcanoes, mountains, trenches, earthquakes", "Andes, Cascades"], ["Transform", "plates slide past each other", "earthquakes (few volcanoes)", "San Andreas Fault"]]}},
      {p:"California sits mostly on a transform boundary between the Pacific and North American plates, so stress from the plates grinding past each other is released as earthquakes. Volcanoes need subduction or upwelling, which happens at convergent and divergent boundaries, so California has fewer of them than other parts of the Ring of Fire."},
      {check:[{q:"Which boundary type makes most of the volcanoes in the Ring of Fire?", a:"Convergent: one plate subducts and melts, and the magma rises."}]}
    ],
    "1.10": [
      {sum:["A phase diagram shows the phase (solid, liquid, gas) at each temperature and pressure.", "Lines are where two phases are in balance; crossing a line is a phase change.", "Triple point: all three phases exist together.", "Critical point: past it, liquid and gas can't be told apart (supercritical fluid).", "\"Normal\" melting/boiling point = at 1 atm."]},
      {table:{head:["Crossing", "Change"], rows:[["solid → liquid", "melting"], ["liquid → solid", "freezing"], ["liquid → gas", "vaporization (boiling)"], ["gas → liquid", "condensation"], ["solid → gas", "sublimation"], ["gas → solid", "deposition"]]}},
      {p:"Read across (left to right) for heating at constant pressure, and down for lowering pressure at constant temperature. Solid is on the left (low T, high P), gas at the bottom right (high T, low P)."},
      {check:[{q:"Below the triple-point pressure, what happens when a solid is heated?", a:"It sublimes straight to a gas; there's no liquid region at that pressure."}]}
    ]
  },

  problems(k){
    const mc = (sec, src, text, opts, why) => k.choice([sec], src, text, opts, opts[0], [].concat(why), {shuffle:true});
    const cnt = (sec, src, num, why) => k.ask([sec], src, `How many significant figures are in ${num}?`, [k.F.num("Sig figs", sfOf(num.replace(/ /g, "")))], [].concat(why));
    // a calculated answer: value a, n sig figs; form "sci"/"std" forces the notation
    const sf = (sec, src, text, a, n, why, l, form) => k.ask([sec], src, text, [k.F.sci(l || "Answer", a, n, form)], [].concat(why));
    const W1 = "WS Sci. Notation & Sig Figs", W2 = "WS Math with Sig Figs", W3 = "WS Calculators & Sig Figs", WC = "WS Unit Conversions", WD = "WS Density Practice",
          N = "Sci. Notation & Sig Figs Notes", TR = "Unit 1 Test Review", QR = "Quiz 1 Review", DS = "Density Sorting", SW = "Steel Wool & Systems", EL = "Earth's Layers & Heat", PT = "Plate Tectonics", PD = "Phase Diagrams Practice";

    /* ===== 1.1 scientific notation ===== */
    [["4500", "4.5*10^3"], ["0.00045", "4.5*10^-4"], ["60000000000000", "6*10^13"], ["0.00625", "6.25*10^-3"], ["73100", "7.31*10^4"], ["0.0000004", "4*10^-7"], ["3250000000", "3.25*10^9"]].forEach(([std, sci]) =>
      sf("1.1", W1, `Write ${Number(std).toLocaleString("en-US", {maximumSignificantDigits: 21})} in scientific notation.`, sci, sfOf(std), [`Move the decimal until one nonzero digit is in front: ${pretty(sci)}.`, +std < 1 ? "The number is less than 1, so the exponent is negative." : "The number is bigger than 1, so the exponent is positive."], "Scientific notation", "sci"));
    [["5.08*10^-5", "0.0000508"], ["7.003*10^3", "7003"], ["4.0*10^-3", "0.0040"], ["2.09*10^-1", "0.209"], ["6.02*10^5", "602000"]].forEach(([sci, std]) =>
      sf("1.1", W1, `Write ${pretty(sci)} as a regular number.`, std, sfOf(std), [+sci.split("^")[1] < 0 ? `Negative exponent: move the decimal ${-sci.split("^")[1]} places left → ${std}.` : `Positive exponent: move the decimal ${sci.split("^")[1]} places right → ${std}.`], "Number", "std"));
    sf("1.1", W1, "Write 5.0 × 10⁴ as a regular number.", "50000", 0, ["Positive exponent: move the decimal 4 places right → 50,000."], "Number", "std");
    mc("1.1", W1, "Order from smallest to largest: 5.08 × 10⁻⁵, 7.003 × 10³, 4.0 × 10⁻³, 5.0 × 10⁴, 2.09 × 10⁻¹", ["5.08 × 10⁻⁵, 4.0 × 10⁻³, 2.09 × 10⁻¹, 7.003 × 10³, 5.0 × 10⁴", "4.0 × 10⁻³, 5.08 × 10⁻⁵, 2.09 × 10⁻¹, 5.0 × 10⁴, 7.003 × 10³", "2.09 × 10⁻¹, 4.0 × 10⁻³, 5.08 × 10⁻⁵, 5.0 × 10⁴, 7.003 × 10³", "5.08 × 10⁻⁵, 2.09 × 10⁻¹, 4.0 × 10⁻³, 7.003 × 10³, 5.0 × 10⁴"], ["Compare the exponents first: −5 < −3 < −1 < 3 < 4."]);
    mc("1.1", N, "A number less than 1 written in scientific notation has", ["a negative exponent", "a positive exponent", "an exponent of 0", "a first number less than 1"], ["0.0000004 = 4 × 10⁻⁷."]);
    mc("1.1", N, "Which is written correctly in scientific notation?", ["8.643 × 10¹¹", "86.43 × 10¹⁰", "0.8643 × 10¹²", "8643 × 10⁸"], ["The first number has to be at least 1 and less than 10."]);
    mc("1.1", N, "The size of an atom, 0.0000000001 m, in scientific notation is", ["1 × 10⁻¹⁰ m", "1 × 10¹⁰ m", "1 × 10⁻⁹ m", "10 × 10⁻¹¹ m"], ["The decimal moves 10 places to the right → 10⁻¹⁰."]);

    /* ===== 1.2 sig figs & rounding ===== */
    [["56700", "Trailing zeros with no decimal point don't count."], ["6.0307", "Sandwiched zeros count."], ["0.004", "Leading zeros never count."], ["89004", "Sandwiched zeros count."], ["68000", "Trailing zeros, no decimal → only 6 and 8."], ["68.000", "Trailing zeros after a decimal point count."], ["3.00060", "Every zero after the 3 is sandwiched or trailing after a decimal."], ["0.000456", "Only 4, 5 and 6."], ["450", "No decimal point, so the trailing zero doesn't count."], ["0.0050060", "Leading zeros don't count; the rest do."], ["40.0", "The decimal point makes both zeros count."], ["400", "No decimal: just the 4."], ["4 000.0", "The decimal point makes all four zeros count."], ["0.004040", "Leading zeros don't; the sandwiched and trailing ones do."], ["506090", "Sandwiched zeros count; the last zero doesn't."]].forEach(([n, w], i) =>
      cnt("1.2", i < 12 ? W1 : TR, n, w));
    [["0.00717", 2, "0.0072"], ["234.9", 3, "235"], ["0.5168", 3, "0.517"], ["699.9", 3, "7.00*10^2"], ["0.0502", 2, "0.050"], ["345.566", 4, "345.6"], ["27.155", 3, "27.2"], ["56678", 3, "56700"], ["450.679", 3, "451"], ["567457", 3, "567000"], ["57", 1, "60"], ["328", 1, "300"], ["926", 2, "930"], ["2.284", 2, "2.3"], ["0.3837", 3, "0.384"], ["8237", 3, "8240"]].forEach(([n, d, a], i) =>
      sf("1.2", i < 10 ? W1 : TR, `Round ${Number(n).toLocaleString("en-US", {maximumFractionDigits: 10})} to ${d} significant figure${d > 1 ? "s" : ""}.`, a, d, [a.includes("*") ? `It rounds to 700, but 700 shows only 1 sig fig. Write 700. or ${pretty(a)}.` : `Keep ${d} digit${d > 1 ? "s" : ""}, look at the next one, and fill with zeros to keep the size → ${a.includes(".") ? a : Number(a).toLocaleString("en-US")}.`], "Rounded"));
    mc("1.2", N, "Which zeros are significant in 0.0030500?", ["The 0 between 3 and 5, and the two trailing zeros", "Only the leading zeros, since they come before the 3", "All of them, because there is a decimal point", "None of them, since zeros never count"], ["Leading zeros never count. Sandwiched zeros count, and trailing zeros count when there's a decimal point."]);
    mc("1.2", TR, "Grams measure ___, mL and cm³ measure ___, and g/mL measures ___.", ["mass, volume, density", "volume, mass, density", "density, volume, mass", "mass, density, volume"], ["g → mass; mL and cm³ → volume; mass per volume → density."]);

    /* ===== 1.3 math with sig figs ===== */
    [["6 × 0.30", 1.8, 1], ["0.03 × 210", 6.3, 1], ["0.040 × 5280", 211.2, 2], ["500.55 ÷ 5.11", 97.955, 3], ["1200 ÷ 8.35", 143.71, 2], ["520 ÷ 30.4", 17.105, 2], ["35.45 × 6.1", 216.245, 2], ["3.30 × 0.033", 0.1089, 2], ["800 ÷ 9.5", 84.21, 1], ["12.4 × 12.8 × 16", 2539.52, 2]].forEach(([e, v, n]) =>
      sf("1.3", W2, `Calculate ${e} and round to the correct number of significant figures.`, show(v, n), n, [`Calculator: ${v}.`, `The fewest sig figs in the problem is ${n} → ${pretty(show(v, n))}.`]));
    [["(6.02 × 10²³)(8.65 × 10⁴)", 6.02e23 * 8.65e4, 3], ["(6.02 × 10²³)(9.63 × 10⁻²)", 6.02e23 * 9.63e-2, 3], ["(6.02 × 10²³)(−1.42 × 10⁻¹⁵)", -6.02e23 * 1.42e-15, 3], ["(6.54 × 10⁻⁶) ÷ (5.6 × 10⁻¹⁸)", 6.54e-6 / 5.6e-18, 2], ["(6.02 × 10²³) ÷ (−5.11 × 10⁻²⁷)", -6.02e23 / 5.11e-27, 3], ["(8.9 × 10⁸)(−8.23 × 10⁵)", -8.9e8 * 8.23e5, 2], ["(−4.12 × 10⁻⁴) ÷ (7.33 × 10¹²)", -4.12e-4 / 7.33e12, 3], ["(3.1 × 10¹⁴) ÷ (4.4 × 10⁷)", 3.1e14 / 4.4e7, 2], ["(1.0 × 10⁻¹⁴)(8.2 × 10⁻³)", 8.2e-17, 2], ["(4.2 × 10⁻⁶) ÷ [(7.3 × 10⁻¹⁶)(−7.9 × 10⁷)]", 4.2e-6 / (7.3e-16 * -7.9e7), 2]].forEach(([e, v, n]) => {
      const a = show(v, n);
      sf("1.3", W3, `Calculate ${e}. Round to the correct sig figs (scientific notation is fine).`, a, n, ["Use the EE button and the small negative.", `The fewest sig figs is ${n} → ${pretty(a)}.`]);
    });
    sf("1.3", TR, "Calculate 23 cm × 432 cm × 19 cm. Give the answer in cm³.", "1.9*10^5", 2, ["188,784 → 2 sig figs → 190,000 cm³ = 1.9 × 10⁵ cm³."], "cm³");
    sf("1.3", TR, "Calculate 1.35 m × 2.467 m. Give the answer in m².", "3.33", 3, ["3.33045 → 3 sig figs."], "m²");
    sf("1.3", TR, "Calculate 1035 m² ÷ 42 m. Give the answer in m.", "25", 2, ["24.64 → 2 sig figs → 25 m."], "m");
    sf("1.3", TR, "Calculate 0.021 cm × 3.2 cm × 100.1 cm. Give the answer in cm³.", "6.7", 2, ["6.7267 → 2 sig figs."], "cm³");
    sf("1.3", TR, "Calculate (1.278 × 10³ m²) ÷ (1.4267 × 10² m). Give the answer in m.", "8.958", 4, ["8.95773 → 4 sig figs."], "m");
    sf("1.3", TR, "A box measures 4.3 cm by 35.5 cm by 10.1 cm. What is its volume in cm³?", "1.5*10^3", 2, ["4.3 × 35.5 × 10.1 = 1541.8.", "4.3 has 2 sig figs → 1.5 × 10³ cm³."], "cm³");
    mc("1.3", W3, "How do you enter (6.54 × 10⁻⁶) ÷ (5.6 × 10⁻¹⁸) on a calculator?", ["6.54 EE (−)6 ÷ 5.6 EE (−)18", "6.54 × 10 ^ − 6 ÷ 5.6 × 10 ^ − 18 using the subtraction key", "6.54 EE 6 ÷ 5.6 EE 18", "6.54 ÷ 5.6 EE (−)24"], ["EE replaces \"× 10^\", and negative exponents need the small negative key."]);

    /* ===== 1.4 unit conversions ===== */
    sf("1.4", WC, "How many miles is 66 km? (1 mile = 1.61 km)", "41", 2, ["66 km × 1 mi/1.61 km = 40.99 → 41 mi."], "miles");
    sf("1.4", WC, "How many gallons is 4.9 × 10⁶ barrels? (1 barrel = 43 gallons)", "2.1*10^8", 2, ["4.9 × 10⁶ × 43 = 2.107 × 10⁸ → 2.1 × 10⁸ gal."], "gallons");
    sf("1.4", WC, "How many feet are 1200 meters? (1 meter = 3.28 feet)", "3.9*10^3", 2, ["1200 × 3.28 = 3936 → 1200 has 2 sig figs → 3.9 × 10³ ft."], "feet");
    sf("1.4", WC, "How many minutes are in 3.25 hours?", "195", 3, ["3.25 h × 60 min/1 h = 195 min (60 is exact)."], "minutes");
    sf("1.4", WC, "How many meters are in 1.0 mile? (1 mile = 5,280 ft, 1 ft = 12 in, 1 in = 2.54 cm)", "1.6*10^3", 2, ["1.0 × 5280 × 12 × 2.54 ÷ 100 = 1609.3 m.", "2 sig figs → 1.6 × 10³ m."], "meters");
    sf("1.4", WC, "Gold's density is 19.3 g/cm³. What is it in lb/ft³? (1 lb = 454 g, 1 in³ = 16.4 cm³, 1 ft³ = 1728 in³)", "1.20*10^3", 3, ["19.3 g/cm³ × 1 lb/454 g × 16.4 cm³/1 in³ × 1728 in³/1 ft³.", "= 1204.7 → 1.20 × 10³ lb/ft³."], "lb/ft³");
    sf("1.4", WC, "How many mL are in 0.65 L?", "650", 2, ["0.65 × 1000 = 650 mL."], "mL");
    sf("1.4", WC, "254 cm is how many meters?", "2.54", 3, ["÷ 100 → 2.54 m."], "meters");
    sf("1.4", WC, "What is 0.00375 g in milligrams?", "3.75", 3, ["× 1000 → 3.75 mg."], "mg");
    sf("1.4", WC, "Convert 1,250,000 mg to kg.", "1.25", 3, ["÷ 1000 → 1250 g, ÷ 1000 → 1.25 kg."], "kg");
    sf("1.4", QR, "How many grams is 275 µg? (10⁶ µg = 1 g)", "2.75*10^-4", 3, ["275 µg × 1 g/10⁶ µg = 2.75 × 10⁻⁴ g."], "grams");
    sf("1.4", QR, "How many kL is 3.5 × 10⁶ mL? (1000 mL = 1 L, 1 L = 0.001 kL)", "3.5", 2, ["3.5 × 10⁶ mL → 3.5 × 10³ L → 3.5 kL."], "kL");
    sf("1.4", QR, "A person is 65 inches tall. How many meters is that? (1 in = 2.54 cm, 1 m = 100 cm)", "1.7", 2, ["65 × 2.54 = 165.1 cm = 1.651 m → 1.7 m."], "meters");
    sf("1.4", QR, "Aluminum's density is 2.7 g/cm³. Convert it to lb/gal. (1 lb = 454 g, 1 gal = 3785 cm³)", "23", 2, ["2.7 g/cm³ × 3785 cm³/1 gal × 1 lb/454 g = 22.5 → 23 lb/gal."], "lb/gal");
    sf("1.4", TR, "How many meters are in 2500 cm?", "25", 2, ["÷ 100 → 25 m."], "meters");
    sf("1.4", TR, "How many grams are in 5.6 kg?", "5.6*10^3", 2, ["× 1000 → 5600 g = 5.6 × 10³ g."], "grams");
    sf("1.4", TR, "How many cL are in 50.0 mL?", "5.00", 3, ["1 cL = 10 mL → 5.00 cL."], "cL");
    sf("1.4", TR, "Someone is 1850 mm tall. How tall are they in inches? (1 in = 2.54 cm)", "72.8", 3, ["1850 mm = 185.0 cm; ÷ 2.54 = 72.83 → 72.8 in."], "inches");
    sf("1.4", TR, "A lake holds 16,000,000 gal. How many mL is that? (1 gal = 3.785 L, 1000 mL = 1 L)", "6.1*10^10", 2, ["16,000,000 × 3.785 × 1000 = 6.056 × 10¹⁰ → 6.1 × 10¹⁰ mL."], "mL");
    sf("1.4", TR, "Water's density is 1.0 g/mL. Convert it to lb/gal. (1 lb = 454 g, 1 gal = 3.79 L, 1 L = 1000 mL)", "8.3", 2, ["1.0 g/mL × 1000 mL/L × 3.79 L/gal × 1 lb/454 g = 8.35 → 8.3 lb/gal."], "lb/gal");
    mc("1.4", WC, "In a conversion factor, where does the unit you want to cancel go?", ["On the bottom", "On the top", "On both", "It doesn't matter"], ["km × (1 mi / 1.61 km): km on the bottom cancels the km you started with."]);

    /* ===== 1.5 density ===== */
    sf("1.5", WD, "An 8.00 cm³ block of brown sugar has a mass of 12.9 g. What is its density in g/cm³?", "1.61", 3, ["12.9 ÷ 8.00 = 1.6125 → 1.61 g/cm³."], "g/cm³");
    sf("1.5", WD, "A 5.0 × 10¹ mL container holds 43.5 g of cooking oil. What is the oil's density in g/mL?", "0.87", 2, ["43.5 ÷ 50 = 0.87 g/mL (2 sig figs from 5.0 × 10¹)."], "g/mL");
    sf("1.5", WD, "An aluminum cube has a mass of 176 g and sides of 4.00 cm. What is its density in g/cm³?", "2.75", 3, ["V = 4.00³ = 64.0 cm³.", "176 ÷ 64.0 = 2.75 g/cm³."], "g/cm³");
    sf("1.5", WD, "A piece of cork displaces 23.5 mL of water and has a mass of 5.7 g. What is its density in g/mL?", "0.24", 2, ["5.7 ÷ 23.5 = 0.243 → 0.24 g/mL."], "g/mL");
    sf("1.5", WD, "An empty graduated cylinder is 50.0 g. With 30.0 mL of water it's 120. g. A rock raises the water to 75 mL and the total to 250. g. What is the rock's density in g/mL?", "2.9", 2, ["Rock mass = 250. − 120. = 130. g; volume = 75 − 30.0 = 45 mL.", "130. ÷ 45 = 2.89 → 2.9 g/mL."], "g/mL");
    mc("1.5", WD, "Fluid A: 2060 g in 2000 mL. Fluid B: 672 g in 850 mL. Fluid C: 990 g in 1100 mL. Combined in a beaker, what's the order from top to bottom?", ["B, C, A", "A, C, B", "C, B, A", "A, B, C"], ["D(A) = 1.03, D(B) = 0.791, D(C) = 0.90 g/mL.", "Least dense floats on top."]);
    const MIN = "(Marble 2.56, quartz 2.64, diamond 3.52, copper 8.92, gold 19.32, platinum 21.4 g/cm³)";
    mc("1.5", WD, `A coin has a mass of 26.76 g and a volume of 3 cm³. What is it made of? ${MIN}`, ["Copper", "Gold", "Platinum", "Quartz"], ["26.76 ÷ 3 = 8.92 g/cm³."]);
    mc("1.5", WD, `A 107 g ring raises the water in a cylinder from 10 mL to 15 mL. What is it made of? ${MIN}`, ["Platinum", "Gold", "Copper", "Diamond"], ["V = 5 mL; 107 ÷ 5 = 21.4 g/mL."]);
    mc("1.5", WD, `A "diamond" has a mass of 5.28 g and a volume of 2 cm³. What is it really? ${MIN}`, ["Quartz", "Diamond", "Marble", "Copper"], ["5.28 ÷ 2 = 2.64 g/cm³: quartz, not diamond (3.52)."]);
    mc("1.5", WD, `A 3 cm × 4 cm × 6 cm block has a mass of 184.32 g. What is it made of? ${MIN}`, ["Marble", "Quartz", "Diamond", "Copper"], ["V = 72 cm³; 184.32 ÷ 72 = 2.56 g/cm³."]);
    sf("1.5", WD, "Density = 9.5 g/mL and mass = 35 g. What is the volume in mL?", "3.7", 2, ["V = m ÷ D = 35 ÷ 9.5 = 3.68 → 3.7 mL."], "mL");
    sf("1.5", WD, "Density = 0.75 g/cm³ and volume = 25 cm³. What is the mass in g?", "19", 2, ["m = D × V = 18.75 → 19 g."], "g");
    sf("1.5", WD, "Density = 2.35 g/mL and mass = 250 g. What is the volume in L?", "0.11", 2, ["250 ÷ 2.35 = 106 mL = 0.106 L → 0.11 L."], "L");
    sf("1.5", WD, "Density = 7.55 g/cm³ and volume = 52.5 mL. What is the mass in g?", "396", 3, ["1 mL = 1 cm³; 7.55 × 52.5 = 396.4 → 396 g."], "g");
    sf("1.5", WD, "Density = 1.4 g/mL and volume = 2.5 L. What is the mass in kg?", "3.5", 2, ["2.5 L = 2500 mL; 1.4 × 2500 = 3500 g = 3.5 kg."], "kg");
    sf("1.5", WD, "Density = 0.45 g/cm³ and mass = 1.75 kg. What is the volume in L?", "3.9", 2, ["1750 g ÷ 0.45 = 3889 cm³ = 3.9 L."], "L");
    sf("1.5", DS, "Iron has a density of 9.3 g/cm³. What is the mass of 15.0 cm³?", "1.4*10^2", 2, ["9.3 × 15.0 = 139.5 → 2 sig figs → 1.4 × 10² g."], "g");
    sf("1.5", DS, "An iron cube (9.3 g/cm³) has a mass of 125 g. What is its volume in cm³?", "13", 2, ["125 ÷ 9.3 = 13.4 → 13 cm³."], "cm³");
    sf("1.5", DS, "Zinc's density is 7.13 g/cm³. What volume (in cm³) does 5 kg of zinc take up?", "7*10^2", 1, ["5000 g ÷ 7.13 = 701 cm³.", "5 kg has 1 sig fig → 7 × 10² cm³."], "cm³");
    mc("1.5", DS, "Which equation gives the mass of an object from its density and volume?", ["m = D × V", "m = D ÷ V", "m = V ÷ D", "m = D + V"], ["D = m/V, so m = D × V."]);
    sf("1.5", TR, "Aluminum (2.7 g/cm³) has a mass of 3.1 g. An iron sample (7.9 g/cm³) has the same volume. What is the iron's mass in g?", "9.1", 2, ["V = 3.1 ÷ 2.7 = 1.15 cm³.", "m = 7.9 × 1.15 = 9.07 → 9.1 g."], "g");
    mc("1.5", TR, "You have 5.00 cm³ each of aluminum (2.7), iron (7.9) and gold (19.3 g/cm³). Order them by increasing mass.", ["Aluminum, iron, gold", "Gold, iron, aluminum", "Iron, aluminum, gold", "They all have the same mass"], ["Same volume, so the densest is heaviest: 14 g, 40. g, 96.5 g."]);
    sf("1.5", TR, "A 7000.0 g chunk of pumice has a density of 0.30000 g/cm³. What is its volume in cm³?", "2.3333*10^4", 5, ["7000.0 ÷ 0.30000 = 23,333 cm³ (5 sig figs)."], "cm³");
    sf("1.5", TR, "300. mL of molten lava has a mass of 1050 g. What is its density in g/mL?", "3.50", 3, ["1050 ÷ 300. = 3.50 g/mL."], "g/mL");
    sf("1.5", TR, "If the box above (4.3 cm × 35.5 cm × 10.1 cm) has a mass of 430 g, what is its density in g/cm³?", "0.28", 2, ["V = 1541.8 cm³; 430 ÷ 1541.8 = 0.279 → 0.28 g/cm³."], "g/cm³");
    sf("1.5", TR, "A mass-vs-volume graph for copper goes through (3.0 cm³, 25 g) and (6.0 cm³, 50 g). What is copper's density?", "8.3", 2, ["Slope = (50 − 25) ÷ (6.0 − 3.0) = 8.3 g/cm³."], "g/cm³");
    mc("1.5", TR, "What does the slope of a mass (y) vs. volume (x) graph represent?", ["Density", "Mass", "Volume", "Percent error"], ["Slope = Δmass/Δvolume = density."]);
    mc("1.5", TR, "Two boxes are the same size. One is 5 g/cm³ and the other 10 g/cm³. Which has more matter in it?", ["The 10 g/cm³ box", "The 5 g/cm³ box", "They have the same", "You can't tell"], ["Same volume, more mass → more matter packed in."]);
    mc("1.5", TR, "Order the states of matter by increasing density (for most substances).", ["Gas, liquid, solid", "Solid, liquid, gas", "Liquid, gas, solid", "Gas, solid, liquid"], ["Gas particles are far apart; solid particles are packed tightest. (Water is an exception: ice floats.)"]);
    mc("1.5", WD, "How can you find the volume of an irregular solid?", ["Water displacement: final volume − initial volume", "Multiply its length × width × height with a ruler", "Weigh it on a balance and read the volume", "Divide its mass by the density of water"], ["The water rises by exactly the object's volume."]);
    mc("1.5", WD, "A big and a small piece of the same pure metal have", ["the same density", "different densities", "the same mass", "the same volume"], ["Density is a property of the material, not the amount."]);

    /* ===== 1.6 percent error & measurement ===== */
    sf("1.6", QR, "1.84 g of CO₂ should be produced, but a student measures 1.53 g. What is the percent error?", "16.8", 3, ["|1.53 − 1.84| ÷ 1.84 × 100 = 16.8%."], "% error");
    sf("1.6", "Density Lab", "A student measures zinc's density as 6.8 g/mL. The accepted value is 7.1 g/mL. What is the percent error?", "4.2", 2, ["|6.8 − 7.1| ÷ 7.1 × 100 = 4.23 → 4.2%."], "% error");
    sf("1.6", "Density Lab", "A student measures nickel's density as 9.2 g/mL. The accepted value is 8.9 g/mL. What is the percent error?", "3.4", 2, ["|9.2 − 8.9| ÷ 8.9 × 100 = 3.37 → 3.4%."], "% error");
    mc("1.6", "Density Lab", "Where do you read the volume in a graduated cylinder?", ["At the bottom of the meniscus, at eye level", "At the top edge of the meniscus, from above", "Where the liquid climbs up the glass wall", "At the highest mark the liquid has passed"], ["The meniscus curves; read its lowest point."]);
    mc("1.6", "WS Measurement & Sig Figs", "A ruler has marks every 1 cm. The object ends between 3 and 4 cm. Which reading is valid?", ["3.2 cm", "3 cm", "3.25 cm", "3.20 cm"], ["Certain digits from the marks (3), plus one estimated digit."]);
    mc("1.6", "WS Measurement & Sig Figs", "A ruler has marks every 0.1 cm. The object ends between 3.2 and 3.3 cm. Which reading is valid?", ["3.25 cm", "3.2 cm", "3 cm", "3.250 cm"], ["Certain to 0.1 cm, then estimate one more digit."]);
    mc("1.6", "Density Lab", "Two metals: nickel (8.9 g/mL) and zinc (7.1 g/mL). Metal A measures 8.6 g/mL and metal B 7.3 g/mL. Which is which?", ["A is nickel, B is zinc", "A is zinc, B is nickel", "Both are nickel", "Both are zinc"], ["Each measured value is closest to one accepted value."]);

    /* ===== 1.7 systems ===== */
    mc("1.7", SW, "In an open system,", ["matter and energy can both move in and out", "only energy can move in and out, not matter", "neither matter nor energy can move in or out", "only matter can move in and out, not energy"], ["Open = everything can cross."]);
    mc("1.7", SW, "In a closed system,", ["energy can move in and out, but matter can't", "matter and energy can both move in and out", "neither matter nor energy can move in or out", "matter can move in and out, but energy can't"], ["A sealed container still lets heat through."]);
    mc("1.7", SW, "In an isolated system,", ["neither matter nor energy moves in or out", "only energy moves in or out, not matter", "only matter moves in or out, not energy", "both matter and energy move in and out"], ["Like an ideal insulated thermos."]);
    mc("1.7", SW, "You stretch a sample of steel wool apart. Its mass", ["stays the same", "increases", "decreases", "becomes zero"], ["Same atoms, just spread out."]);
    mc("1.7", SW, "After burning steel wool in open air, its mass", ["increases", "decreases", "stays the same", "becomes zero"], ["4Fe + 3O₂ → 2Fe₂O₃: oxygen from the air joins the iron."]);
    mc("1.7", SW, "If steel wool burned inside a sealed (closed) container, the total mass of the container would", ["stay the same", "increase", "decrease", "double"], ["The oxygen was already inside, so no matter enters or leaves."]);
    sf("1.7", SW, "Steel wool has a mass of 3.25 g before burning and 3.61 g after. What mass of oxygen reacted?", "0.36", 2, ["Conservation of mass: the extra mass is oxygen.", "3.61 − 3.25 = 0.36 g."], "g of O₂");
    mc("1.7", SW, "The steel wool activity burned the steel wool in what kind of system?", ["Open", "Closed", "Isolated", "Sealed"], ["It was on the open table: air (matter) and heat (energy) moved freely."]);

    /* ===== 1.8 Earth's layers ===== */
    mc("1.8", EL, "Order Earth's layers from least to most dense.", ["Atmosphere, crust, mantle, outer core, inner core", "Inner core, outer core, mantle, crust, atmosphere", "Crust, atmosphere, mantle, inner core, outer core", "Atmosphere, mantle, crust, outer core, inner core"], ["Density increases toward the center."]);
    mc("1.8", EL, "Which layer is liquid?", ["Outer core", "Inner core", "Lower mantle", "Crust"], ["The outer core is liquid iron and nickel; the inner core is solid from the huge pressure."]);
    mc("1.8", EL, "How is the liquid outer core denser than the solid mantle?", ["It's made of heavy metals (iron and nickel), while the mantle is rock", "Liquids are always denser than the solids around them", "It's much colder than the mantle, so its particles pack tighter", "Its particles have more empty space between them"], ["Composition matters more than state here."]);
    mc("1.8", EL, "If the mantle is solid, how can convection happen in it?", ["Over long times the hot rock flows slowly, like putty", "The mantle is really a gas that only looks solid", "Ocean water seeps down and flows through the rock", "Earthquakes shake it hard enough to stir the rock"], ["It's solid but plastic: it creeps a few cm per year."]);
    mc("1.8", EL, "Where does the heat that drives mantle convection come from?", ["The hot core and radioactive decay inside Earth", "Sunlight that soaks down through the crust", "Friction from ocean tides rubbing the seafloor", "Lightning strikes that heat the ground"], ["Heat flows outward from the hot interior."]);
    mc("1.8", EL, "What is one result of convection in the liquid outer core?", ["Earth's magnetic field", "The ocean's tides", "The four seasons", "Day and night"], ["Moving liquid iron makes electric currents and a magnetic field."]);
    mc("1.8", TR, "Heat always moves", ["from hot to cold", "from cold to hot", "from dense to less dense", "only upward"], ["Energy spreads from higher to lower temperature."]);
    mc("1.8", EL, "Heat from the Sun reaches Earth by", ["radiation", "conduction", "convection", "subduction"], ["Space has no matter to carry heat, so only waves work."]);
    mc("1.8", EL, "Heat moving through the solid crust by particles bumping into each other is", ["conduction", "convection", "radiation", "sublimation"], ["Direct contact → conduction."]);
    mc("1.8", EL, "Hot material rising and cool material sinking in a circle is", ["convection", "conduction", "radiation", "deposition"], ["Less dense (hot) rises, denser (cool) sinks."]);
    mc("1.8", EL, "In which layers does convection happen?", ["Mantle, outer core and atmosphere", "Inner core and crust only", "Crust, inner core and mantle", "Only in the solid inner core"], ["Convection needs material that can flow."]);
    mc("1.8", TR, "Which does NOT help explain why California has volcanoes?", ["The plates under California aren't moving, so the mantle rises in one spot", "The mantle under parts of California is hotter than it is in other areas", "Mantle upwelling brings the warmer parts of the mantle closer to the surface", "Tectonic plates along the Ring of Fire move relatively quickly"], ["The plates are moving: the Pacific plate slides past North America."]);

    /* ===== 1.9 plate tectonics ===== */
    mc("1.9", PT, "Which layer is broken into tectonic plates?", ["Lithosphere", "Outer core", "Inner core", "Atmosphere"], ["Lithosphere = crust + the rigid top of the mantle."]);
    mc("1.9", PT, "About how fast do continental plates move?", ["0–3 cm per year", "10 m per year", "1 km per year", "They don't move"], ["Ocean plates are faster, up to about 10 cm/yr."]);
    mc("1.9", PT, "What powers plate motion?", ["Convection currents in the mantle", "Currents in the deep ocean", "Winds in the atmosphere", "Earth's magnetic field"], ["Mantle convection drags and pushes the plates."]);
    mc("1.9", PT, "At a divergent boundary, plates", ["move apart", "move together", "slide past each other", "don't move"], ["Seafloor spreading, mid-ocean ridges, rift valleys."]);
    mc("1.9", PT, "At a convergent boundary, plates", ["move together", "move apart", "slide past each other", "melt completely"], ["Subduction, volcanoes, mountains like the Andes."]);
    mc("1.9", PT, "At a transform boundary, plates", ["slide past each other", "move together", "move apart", "stack on top of each other"], ["Mostly earthquakes, like the San Andreas Fault."]);
    mc("1.9", PT, "Which boundary forms the San Andreas Fault?", ["Transform", "Convergent", "Divergent", "Hot spot"], ["The Pacific and North American plates grind past each other."]);
    mc("1.9", PT, "Which boundary forms the Andes Mountains and their volcanoes?", ["Convergent", "Transform", "Divergent", "None"], ["The Nazca plate subducts under South America."]);
    mc("1.9", PT, "Which boundary forms the Mid-Atlantic Ridge?", ["Divergent", "Convergent", "Transform", "Hot spot"], ["Plates pull apart and new seafloor forms."]);
    mc("1.9", PT, "Why does California have many earthquakes but fewer active volcanoes than other parts of the Ring of Fire?", ["It's mostly on a transform boundary, which builds stress but has no subduction", "It's on a divergent boundary, where plates pull apart and crack the crust", "Its plates don't move, so stress builds up instead of magma", "It's too far from any plate boundary for magma to reach it"], ["Volcanoes need subduction (convergent) or spreading; sliding plates mainly cause earthquakes."]);
    mc("1.9", PT, "Since Earth isn't growing, the new plate area made at divergent boundaries each year is", ["equal to the old plate area destroyed at subduction zones", "added on to Earth's size, so Earth slowly grows", "much bigger than the area that sinks into the mantle", "zero, because plates never really form new crust"], ["Creation and destruction balance out."]);

    /* ===== 1.10 phase diagrams ===== */
    mc("1.10", PD, "What are standard temperature and pressure (STP)?", ["0 °C and 1 atm", "25 °C and 1 atm", "100 °C and 1 atm", "0 °C and 0 atm"], ["\"Normal\" points are read at 1 atm."]);
    mc("1.10", PD, "What is the triple point?", ["The one temperature and pressure where solid, liquid and gas all exist together", "The temperature and pressure where liquid and gas can no longer be told apart", "The temperature where the substance boils at a pressure of 1 atm", "The temperature where the solid melts at standard pressure"], ["All three regions meet at one point."]);
    mc("1.10", PD, "What happens past the critical point?", ["Liquid and gas can no longer be told apart", "The substance turns into a solid", "All three phases exist at once", "The substance can no longer melt"], ["It's a supercritical fluid."]);
    mc("1.10", PD, "On a phase diagram, what does a line between two regions mean?", ["Those two phases are in balance (it's a phase change)", "The substance can't exist at those conditions", "The temperature along it is exactly 0 °C", "Only the gas phase can exist along it"], ["Crossing a line is melting, boiling, sublimation and so on."]);
    mc("1.10", PD, "Lowering the pressure on a solid at a temperature below the triple point makes it", ["sublime (solid → gas)", "melt (solid → liquid)", "freeze", "condense"], ["Below the triple point there's no liquid region, so it goes straight to gas."]);
    mc("1.10", PD, "Cooling a gas below the triple-point pressure turns it into a solid. That change is", ["deposition", "condensation", "sublimation", "freezing"], ["Gas → solid skips the liquid."]);
    mc("1.10", PD, "Heating a liquid at constant pressure until it crosses into the gas region is", ["vaporization (boiling)", "condensation (cooling)", "melting (fusion)", "deposition"], ["Liquid → gas."]);
    mc("1.10", PD, "Where on a phase diagram is the solid phase usually found?", ["Low temperature, high pressure (upper left)", "High temperature, low pressure (lower right)", "High temperature, high pressure (upper right)", "Only at the triple point"], ["Gas is at high T and low P."]);
    mc("1.10", PD, "The \"normal\" boiling point is the boiling temperature at", ["1 atm", "the triple point", "the critical point", "0 atm"], ["\"Normal\" means standard pressure."]);
  },

  drills: {
    // write a random number in scientific notation, or back
    "1.1": k => {
      const n = ri(1, 4); let mi; do { mi = ri(10 ** (n - 1), 10 ** n - 1); } while (n > 1 && mi % 10 === 0);
      const mant = mi / 10 ** (n - 1), e = Math.random() < 0.5 ? -ri(1, 7) : ri(Math.max(2, n - 1), 8);
      const sci = `${mant.toFixed(n - 1)}*10^${e}`, val = mant * 10 ** e;
      const std = e < 0 ? "0." + "0".repeat(-e - 1) + mant.toFixed(n - 1).replace(".", "") : (mant.toFixed(n - 1).replace(".", "") + "0".repeat(Math.max(0, e - (n - 1))));
      if (Math.random() < 0.5){
        const shown = e < 0 ? std : Number(std).toLocaleString("en-US");
        return {kind:"ask", text:`Write ${shown} in scientific notation.`, fields:[k.F.sci("Scientific notation", sci, n, "sci")],
          steps:[`Move the decimal ${Math.abs(e)} place${Math.abs(e) > 1 ? "s" : ""} so one nonzero digit is in front → ${pretty(sci)}.`]};
      }
      return {kind:"ask", text:`Write ${pretty(sci)} as a regular number.`, fields:[k.F.sci("Number", std, 0, "std")],
        steps:[e < 0 ? `Negative exponent: move the decimal ${-e} places left → ${std}.` : `Positive exponent: move the decimal ${e} places right → ${Number(std).toLocaleString("en-US")}.`]};
    },
    // count sig figs, or round
    "1.2": k => {
      const digits = () => { const len = ri(2, 5); let d = String(ri(1, 9)); for (let i = 1; i < len; i++) d += pick(["0", "0", String(ri(1, 9))]); return d; };
      const d = digits(), form = ri(0, 3);
      const num = form === 0 ? d : form === 1 ? "0." + "0".repeat(ri(0, 3)) + d : form === 2 ? d.slice(0, 1) + "." + d.slice(1) + pick(["", "0", "00"]) : d + "0".repeat(ri(1, 3));
      if (Math.random() < 0.6){
        const n = sfOf(num);
        return {kind:"ask", text:`How many significant figures are in ${num}?`, fields:[k.F.num("Sig figs", n)],
          steps:[num.startsWith("0.") ? "Leading zeros don't count." : num.includes(".") ? "There's a decimal point, so trailing zeros count." : /0$/.test(num) ? "No decimal point, so trailing zeros don't count." : "Nonzero digits and sandwiched zeros count.", `→ ${n}.`]};
      }
      const v = +num, tot = sfOf(num), n = Math.max(1, Math.min(tot - 1, ri(1, 3))) || 1, a = show(v, n);
      return {kind:"ask", text:`Round ${num} to ${n} significant figure${n > 1 ? "s" : ""}.`, fields:[k.F.sci("Rounded", a, n)],
        steps:[`Keep ${n} significant digit${n > 1 ? "s" : ""} and round using the next digit → ${pretty(a)}.`]};
    },
    // multiply or divide two measurements
    "1.3": k => {
      const meas = () => { for (;;){ const n = ri(2, 4), t = (ri(10 ** (n - 1), 10 ** n - 1) / 10 ** ri(0, n)).toPrecision(n); if (sfOf(t) === n) return [t, n]; } };
      const [a, na] = meas(), [b, nb] = meas(), mul = Math.random() < 0.5, v = mul ? +a * +b : +a / +b, n = Math.min(na, nb), ans = show(v, n);
      return {kind:"ask", text:`Calculate ${a} ${mul ? "×" : "÷"} ${b} and round to the correct number of significant figures.`, fields:[k.F.sci("Answer", ans, n)],
        steps:[`Calculator: ${+v.toPrecision(8)}.`, `${a} has ${na} and ${b} has ${nb} sig figs; use the fewer (${n}) → ${pretty(ans)}.`]};
    },
    // density, mass or volume
    "1.5": k => {
      let D, V, m;
      do { D = +(ri(50, 900) / 100).toPrecision(3); V = +(ri(200, 999) / 10).toPrecision(3); m = D * V; }
      while (m >= 999 || [D, V, m].some(x => sfOf(x.toPrecision(3)) !== 3));
      const r = ri(0, 2);
      if (r === 0) return {kind:"ask", text:`A sample has a mass of ${m.toPrecision(3)} g and a volume of ${V.toPrecision(3)} mL. What is its density in g/mL?`, fields:[k.F.sci("g/mL", show(+m.toPrecision(3) / V, 3), 3)], steps:["D = m ÷ V.", `${m.toPrecision(3)} ÷ ${V.toPrecision(3)} → 3 sig figs.`]};
      if (r === 1) return {kind:"ask", text:`A liquid has a density of ${D.toPrecision(3)} g/mL. What is the mass of ${V.toPrecision(3)} mL?`, fields:[k.F.sci("g", show(D * V, 3), 3)], steps:["m = D × V.", `${D.toPrecision(3)} × ${V.toPrecision(3)} → 3 sig figs.`]};
      return {kind:"ask", text:`A metal has a density of ${D.toPrecision(3)} g/cm³. What volume does ${m.toPrecision(3)} g take up?`, fields:[k.F.sci("cm³", show(+m.toPrecision(3) / D, 3), 3)], steps:["V = m ÷ D.", `${m.toPrecision(3)} ÷ ${D.toPrecision(3)} → 3 sig figs.`]};
    }
  }
});
})();
