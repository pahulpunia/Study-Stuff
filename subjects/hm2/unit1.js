/* Honors Math 2 · Unit 1: Exponents, Radicals & Rational Exponents
   Sources: the Unit 1 notes sections (1.1–1.5), radical problems worked in chat, the adding/subtracting radicals
   practice worksheet, and the Final Review Unit 1 items (exponential form and equations with equivalent bases). */
(() => {
const pick = a => a[Math.floor(Math.random() * a.length)];
const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
// largest square factor of n → [outside, inside]
const sq = n => { let o = 1, i = n; for (let f = 2; f * f <= i; f++) while (i % (f * f) === 0){ i /= f * f; o *= f; } return [o, i]; };
const cf = o => o === 1 ? "" : o === -1 ? "-" : o;
const radTxt = (o, i) => i === 1 ? String(o) : `${cf(o)}√${i}`.replace("-", "−");
const radSrc = (o, i) => i === 1 ? String(o) : `${cf(o)}sqrt(${i})`;

Study.addUnit("hm2", {
  id: "u1",
  name: "Unit 1: Exponents & Radicals",
  short: "Unit 1",
  sections: [
    {id:"1.1", name:"1.1 Properties of Exponents"},
    {id:"1.2", name:"1.2 Simplifying Radicals"},
    {id:"1.3", name:"1.3 Multiplying, Adding & Subtracting Radicals"},
    {id:"1.4", name:"1.4 Dividing & Rationalizing"},
    {id:"1.5", name:"1.5 Rational Exponents & Exponential Equations"}
  ],

  notes: {
    "1.1": [
      {sum:["Product: xᵃ · xᵇ = xᵃ⁺ᵇ. Quotient: xᵃ ÷ xᵇ = xᵃ⁻ᵇ.", "Power: (xᵃ)ᵇ = xᵃᵇ, and the power goes to every factor: (2x³)² = 4x⁶.", "Zero: x⁰ = 1. Negative: x⁻ⁿ = 1/xⁿ (move it across the fraction bar).", "Multiply coefficients, add exponents of matching bases."]},
      {ex:{q:"Simplify 4jk²(2j⁴)³.", a:["(2j⁴)³ = 8j¹².", "4jk² · 8j¹² = 32j¹³k²."]}},
      {ex:{q:"Simplify (5f⁵g²)²(2f⁴g⁰)³.", a:["(5f⁵g²)² = 25f¹⁰g⁴.", "(2f⁴g⁰)³ = 8f¹² (g⁰ = 1).", "25 · 8 = 200 → 200f²²g⁴."]}},
      {warn:"A negative exponent makes a fraction, not a negative number: 12⁻³ = 1/1728."},
      {check:[{q:"Simplify x⁻⁴ · x⁷.", a:"x³."}]}
    ],
    "1.2": [
      {sum:["Look for the largest perfect square factor: √72 = √(36 · 2) = 6√2.", "Cube roots use perfect cubes: ∛54 = ∛(27 · 2) = 3∛2.", "Variables: pull out pairs (square roots) or triples (cube roots): √(x⁵) = x²√x.", "√(negative) isn't real, but ∛(negative) is: ∛(−8) = −2."]},
      {table:{head:["Perfect squares", "Perfect cubes"], rows:[["4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144", "8, 27, 64, 125, 216, 343, 512, 729, 1000"]]}},
      {ex:{q:"Simplify √(40xy⁴).", a:["40 = 4 · 10, y⁴ = (y²)².", "2y²√(10x)."]}},
      {check:[{q:"Simplify ∛(−54x⁴y⁷).", a:"−3xy²∛(2xy)."}]}
    ],
    "1.3": [
      {sum:["Multiply: outside × outside, inside × inside, then simplify: 4√7 · 3√3 = 12√21.", "Add or subtract only LIKE radicals (same index, same radicand), like combining like terms.", "Simplify each radical first; hidden like terms appear: √12 + √27 = 2√3 + 3√3 = 5√3."]},
      {ex:{q:"Simplify −2∛(6x³y) · 2x∛(−9xy⁶).", a:["Outside: −2 · 2x = −4x. Inside: 6x³y · (−9xy⁶) = −54x⁴y⁷.", "∛(−54x⁴y⁷) = −3xy²∛(2xy).", "−4x · (−3xy²∛(2xy)) = 12x²y²∛(2xy)."]}},
      {ex:{q:"Simplify 5√48 − 2√27 + √75.", a:["20√3 − 6√3 + 5√3.", "19√3."]}},
      {warn:"√2 + √3 is NOT √5. Unlike radicals can't be combined."},
      {check:[{q:"Simplify 6√2 − √8 + 3√18 − √50.", a:"6√2 − 2√2 + 9√2 − 5√2 = 8√2."}]}
    ],
    "1.4": [
      {sum:["√a ÷ √b = √(a/b): simplify the fraction first if you can.", "Simplest form has no radical in the denominator and no fraction under a radical.", "Monomial denominator: multiply top and bottom by the radical (or what makes a perfect cube).", "Binomial denominator: multiply by the conjugate: (a + √b)(a − √b) = a² − b."]},
      {ex:{q:"Simplify √(25/6).", a:["√25/√6 = 5/√6.", "× √6/√6 → 5√6/6."]}},
      {ex:{q:"Rationalize 1/∛2.", a:["∛2 needs ∛4 to become ∛8 = 2.", "∛4/2."]}},
      {ex:{q:"Rationalize 5/(1 + √2).", a:["Multiply by (1 − √2)/(1 − √2).", "Bottom: 1 − 2 = −1. Top: 5 − 5√2.", "(5 − 5√2)/(−1) = 5√2 − 5."]}},
      {warn:"For a binomial denominator, multiplying by just √2 doesn't clear the radical; you need the conjugate."},
      {check:[{q:"Simplify ∛(8/9).", a:"2/∛9 × ∛3/∛3 = 2∛3/3."}]}
    ],
    "1.5": [
      {sum:["x^(m/n) = ⁿ√(xᵐ) = (ⁿ√x)ᵐ: the bottom is the root, the top is the power.", "Root first usually makes the numbers smaller: 8^(2/3) = (∛8)² = 4.", "Exponential equations: rewrite both sides with the same base, then set the exponents equal.", "The outer exponent multiplies the WHOLE exponent: 9^(x+1) = (3²)^(x+1) = 3^(2x+2)."]},
      {ex:{q:"Solve 9^(x+1) = 27^x.", a:["3^(2x+2) = 3^(3x).", "2x + 2 = 3x → x = 2."]}},
      {ex:{q:"√(9⁵) ÷ ⁸√(9⁴) = 9ˣ. Find x.", a:["√(9⁵) = 9^(5/2). ⁸√(9⁴) = 9^(4/8) = 9^(1/2).", "9^(5/2 − 1/2) = 9² → x = 2."]}},
      {warn:"9^(x+1) is 3^(2x+2), not 3^(x+3) or 3^(3x): distribute the 2 to both terms."},
      {check:[{q:"Evaluate 16^(3/4).", a:"(⁴√16)³ = 2³ = 8."}]}
    ]
  },

  problems(k){
    const X = (sec, src, text, a, steps, f = {}) => k.ask([sec], src, text, [Object.assign({l:f.l || "Answer", t:"expr", a}, f)], [].concat(steps));
    const R = (sec, src, text, a, steps, f = {}) => X(sec, src, text, a, steps, Object.assign({rad:true, v:[]}, f));
    const RV = (sec, src, text, a, vs, steps) => X(sec, src, text, a, steps, {rad:true, v:vs, r:[0.4, 2]});
    const EV = (sec, src, text, a, vs, steps) => X(sec, src, text, a, steps, {v:vs, r:[0.4, 2]});
    const N = (sec, src, text, a, steps, f = {}) => k.ask([sec], src, text, [Object.assign({l:f.l || "Answer", t:"num", a:String(a)}, f)], [].concat(steps));
    const CH = (sec, src, text, opts, steps) => k.choice([sec], src, text, opts, opts[0], [].concat(steps), {shuffle:true});
    const N1 = "1.1 Notes", N2 = "1.2 Notes", N3 = "1.3 Notes", N4 = "1.4 Notes", N5 = "1.5 Notes", CW = "Class Practice", WS = "Adding & Subtracting Radicals Practice", FR = "Final Review #1";

    /* ===== 1.1 ===== */
    EV("1.1", CW, "Simplify 4jk²(2j⁴)³.", "32j^13k^2", ["j","k"], ["(2j⁴)³ = 8j¹².", "4 · 8 = 32, j¹ · j¹² = j¹³ → 32j¹³k²."]);
    EV("1.1", CW, "Simplify (5f⁵g²)²(2f⁴g⁰)³.", "200f^22g^4", ["f","g"], ["(5f⁵g²)² = 25f¹⁰g⁴.", "(2f⁴g⁰)³ = 8f¹² since g⁰ = 1.", "200f²²g⁴."]);
    X("1.1", CW, "Simplify 12⁻³.", "1/1728", ["12⁻³ = 1/12³ = 1/1728."], {v:[]});
    EV("1.1", N1, "Simplify (3x²y)³.", "27x^6y^3", ["x","y"], ["Cube every factor: 3³ x⁶ y³."]);
    EV("1.1", N1, "Simplify (−2a³b)⁴.", "16a^12b^4", ["a","b"], ["(−2)⁴ = 16; a¹²; b⁴."]);
    EV("1.1", N1, "Simplify 12x⁷y³ ÷ 4x²y.", "3x^5y^2", ["x","y"], ["12 ÷ 4 = 3; subtract exponents: x⁵y²."]);
    EV("1.1", N1, "Simplify x⁻⁴ · x⁷. Write it with positive exponents.", "x^3", ["x"], ["Add exponents: −4 + 7 = 3."]);
    EV("1.1", N1, "Simplify (2x⁻³)² with positive exponents.", "4/x^6", ["x"], ["4x⁻⁶ = 4/x⁶."]);
    EV("1.1", N1, "Simplify 6m⁰n⁻² with positive exponents.", "6/n^2", ["m","n"], ["m⁰ = 1; n⁻² = 1/n²."]);
    EV("1.1", N1, "Simplify (4a²b⁻¹)(3a⁻⁵b⁴) with positive exponents.", "12b^3/a^3", ["a","b"], ["12 a⁻³ b³ = 12b³/a³."]);
    EV("1.1", N1, "Simplify (x³y⁻²)⁻² with positive exponents.", "y^4/x^6", ["x","y"], ["Multiply each exponent by −2: x⁻⁶y⁴."]);
    CH("1.1", N1, "Which is equal to 2⁻⁵?", ["1/32", "−32", "−10", "1/10"], ["2⁻⁵ = 1/2⁵."]);
    CH("1.1", N1, "Which is equal to (−3)⁰ + 3⁰?", ["2", "0", "1", "−2"], ["Anything (nonzero) to the 0 is 1: 1 + 1."]);

    /* ===== 1.2 ===== */
    [[72, 6, 2], [50, 5, 2], [48, 4, 3], [98, 7, 2], [75, 5, 3], [180, 6, 5], [12, 2, 3], [200, 10, 2]].forEach(([n, o, i]) =>
      R("1.2", N2, `Simplify √${n}.`, radSrc(o, i), [`${n} = ${o * o} · ${i}.`, `√${o * o} = ${o} → ${radTxt(o, i)}.`]));
    R("1.2", CW, "Simplify −√4.", "-2", ["√4 = 2, then the negative: −2."]);
    R("1.2", N2, "Simplify ∛54.", "3cbrt(2)", ["54 = 27 · 2 → 3∛2."]);
    R("1.2", N2, "Simplify ∛(−250).", "-5cbrt(2)", ["−250 = −125 · 2 → −5∛2."]);
    R("1.2", N2, "Simplify ∛16.", "2cbrt(2)", ["16 = 8 · 2 → 2∛2."]);
    RV("1.2", CW, "Simplify √(40xy⁴). (Assume variables are positive.)", "2y^2sqrt(10x)", ["x","y"], ["40 = 4 · 10; y⁴ is a perfect square.", "2y²√(10x)."]);
    RV("1.2", N2, "Simplify √(x⁵). (x > 0)", "x^2sqrt(x)", ["x"], ["x⁵ = x⁴ · x → x²√x."]);
    RV("1.2", N2, "Simplify √(18a³b²). (a, b > 0)", "3ab*sqrt(2a)", ["a","b"], ["18 = 9 · 2; a³ = a² · a; b² perfect.", "3ab√(2a)."]);
    RV("1.2", N2, "Simplify ∛(−54x⁴y⁷). (x, y > 0)", "-3xy^2cbrt(2xy)", ["x","y"], ["−54 = −27 · 2; x⁴ = x³ · x; y⁷ = y⁶ · y.", "−3xy²∛(2xy)."]);
    RV("1.2", N2, "Simplify ∛(16x⁶). (x > 0)", "2x^2cbrt(2)", ["x"], ["16 = 8 · 2; x⁶ = (x²)³ → 2x²∛2."]);
    CH("1.2", N2, "Which is NOT a real number?", ["√(−16)", "∛(−27)", "−√16", "∛(−8)"], ["Even roots of negatives aren't real; odd roots are fine."]);

    /* ===== 1.3 ===== */
    R("1.3", CW, "Simplify 4√7 · 3√3.", "12sqrt(21)", ["4 · 3 = 12; √7 · √3 = √21."]);
    RV("1.3", CW, "Simplify 3x² · √(40xy⁴). (x, y > 0)", "6x^2y^2sqrt(10x)", ["x","y"], ["√(40xy⁴) = 2y²√(10x).", "3x² · 2y²√(10x) = 6x²y²√(10x)."]);
    RV("1.3", CW, "Simplify −2∛(6x³y) · 2x∛(−9xy⁶). (x, y > 0)", "12x^2y^2cbrt(2xy)", ["x","y"], ["Outside: −4x. Inside: −54x⁴y⁷.", "∛(−54x⁴y⁷) = −3xy²∛(2xy).", "−4x · (−3xy²∛(2xy)) = 12x²y²∛(2xy)."]);
    R("1.3", N3, "Simplify √6 · √15.", "3sqrt(10)", ["√90 = √(9 · 10) = 3√10."]);
    R("1.3", N3, "Simplify (2√5)².", "20", ["4 · 5 = 20."]);
    R("1.3", N3, "Simplify (3 + √2)(3 − √2).", "7", ["Conjugates: 9 − 2 = 7."]);
    R("1.3", N3, "Simplify (1 + √3)².", "4+2sqrt(3)", ["1 + 2√3 + 3."]);
    R("1.3", N3, "Simplify √2(√6 + 4).", "2sqrt(3)+4sqrt(2)", ["√12 + 4√2 = 2√3 + 4√2."]);
    [["5√3 + 2√3", "7sqrt(3)", "Like radicals: 5 + 2 = 7."], ["10∛2 − 4∛2", "6cbrt(2)", "Like cube roots: 10 − 4."], ["√12 + √27", "5sqrt(3)", "2√3 + 3√3."], ["√50 − √18", "2sqrt(2)", "5√2 − 3√2."], ["3√8 + 2√32", "14sqrt(2)", "6√2 + 8√2."], ["√45 − √20 + √80", "5sqrt(5)", "3√5 − 2√5 + 4√5."], ["2√24 + 3√54", "13sqrt(6)", "4√6 + 9√6."], ["√75 − 3√12", "-sqrt(3)", "5√3 − 6√3."], ["5√48 − 2√27 + √75", "19sqrt(3)", "20√3 − 6√3 + 5√3."], ["∛16 + ∛54", "5cbrt(2)", "2∛2 + 3∛2."], ["4√5 + 3√20 − √45", "7sqrt(5)", "4√5 + 6√5 − 3√5."], ["6√2 − √8 + 3√18 − √50", "8sqrt(2)", "6√2 − 2√2 + 9√2 − 5√2."]].forEach(([e, a, w]) =>
      R("1.3", WS, `Simplify ${e}.`, a, ["Simplify each radical, then combine like radicals.", w]));
    RV("1.3", WS, "Simplify √(9x³) + x√(4x). (x > 0)", "5x*sqrt(x)", ["x"], ["3x√x + 2x√x."]);
    RV("1.3", WS, "Simplify 2√(8x²y) − x√(18y). (x, y > 0)", "x*sqrt(2y)", ["x","y"], ["4x√(2y) − 3x√(2y)."]);
    RV("1.3", WS, "Simplify 2∛(24x⁴) − x∛(81x). (x > 0)", "x*cbrt(3x)", ["x"], ["4x∛(3x) − 3x∛(3x)."]);
    CH("1.3", N3, "Which can be combined into one term?", ["2√3 and 5√12", "√2 and √3", "∛5 and √5", "√6 and √8"], ["√12 = 2√3, so 2√3 + 10√3 = 12√3. The others stay unlike."]);

    /* ===== 1.4 ===== */
    R("1.4", CW, "Simplify √14 ÷ √7.", "sqrt(2)", ["√(14/7) = √2."]);
    R("1.4", CW, "Simplify √15 ÷ √20.", "sqrt(3)/2", ["√(15/20) = √(3/4) = √3/2."]);
    R("1.4", CW, "Simplify √(32/50).", "4/5", ["32/50 = 16/25 → 4/5."]);
    R("1.4", CW, "Simplify √(25/6).", "5sqrt(6)/6", ["5/√6 × √6/√6 = 5√6/6."]);
    R("1.4", CW, "Simplify 5/∛25.", "cbrt(5)", ["× ∛5/∛5 → 5∛5/∛125 = 5∛5/5 = ∛5."]);
    R("1.4", CW, "Simplify ∛(8/9).", "2cbrt(3)/3", ["2/∛9 × ∛3/∛3 = 2∛3/∛27 = 2∛3/3."]);
    R("1.4", CW, "Rationalize 1/∛2.", "cbrt(4)/2", ["× ∛4/∛4 → ∛4/∛8 = ∛4/2."]);
    R("1.4", CW, "Rationalize 5/(1 + √2).", "5sqrt(2)-5", ["× (1 − √2)/(1 − √2): (5 − 5√2)/(1 − 2).", "= 5√2 − 5."]);
    R("1.4", N4, "Rationalize 6/√3.", "2sqrt(3)", ["6√3/3 = 2√3."]);
    R("1.4", N4, "Rationalize 4/(3 − √5).", "3+sqrt(5)", ["× (3 + √5): 4(3 + √5)/(9 − 5) = 3 + √5."]);
    R("1.4", N4, "Rationalize 2/(√6 + 2).", "sqrt(6)-2", ["× (√6 − 2): 2(√6 − 2)/(6 − 4) = √6 − 2."]);
    R("1.4", N4, "Rationalize (1 + √3)/(1 − √3).", "-2-sqrt(3)", ["× (1 + √3)/(1 + √3): (1 + 2√3 + 3)/(1 − 3) = (4 + 2√3)/(−2).", "= −2 − √3."]);
    R("1.4", N4, "Rationalize √3/(√3 + √2).", "3-sqrt(6)", ["× (√3 − √2): (3 − √6)/(3 − 2) = 3 − √6."]);
    CH("1.4", N4, "What do you multiply by to rationalize 7/(4 + √3)?", ["(4 − √3)/(4 − √3)", "√3/√3", "(4 + √3)/(4 + √3)", "4/4"], ["The conjugate flips the middle sign."]);
    CH("1.4", N4, "Which is in simplest radical form?", ["3√2/2", "3/√2", "√(9/2)", "√18/2"], ["No radical in the denominator, no fraction under the radical, no perfect squares left."]);

    /* ===== 1.5 ===== */
    N("1.5", N5, "Evaluate 8^(2/3).", 4, ["(∛8)² = 2² = 4."]);
    N("1.5", N5, "Evaluate 16^(3/4).", 8, ["(⁴√16)³ = 2³ = 8."]);
    X("1.5", N5, "Evaluate 27^(−1/3).", "1/3", ["1/27^(1/3) = 1/3."], {v:[]});
    N("1.5", N5, "Evaluate 25^(3/2).", 125, ["(√25)³ = 5³."]);
    X("1.5", N5, "Evaluate 32^(−2/5).", "1/4", ["1/(⁵√32)² = 1/2² = 1/4."], {v:[]});
    CH("1.5", N5, "Write x^(3/4) as a radical.", ["⁴√(x³)", "∛(x⁴)", "x³/4", "3√(x⁴)"], ["Bottom of the fraction is the root, top is the power."]);
    CH("1.5", N5, "Write ∛(x²) with a rational exponent.", ["x^(2/3)", "x^(3/2)", "x^6", "x^(1/6)"], ["Root 3 goes on the bottom."]);
    EV("1.5", N5, "Simplify x^(1/2) · x^(1/3) as one power of x.", "x^(5/6)", ["x"], ["Add exponents: 1/2 + 1/3 = 5/6."]);
    EV("1.5", N5, "Simplify (x^(2/3))^6.", "x^4", ["x"], ["Multiply exponents: 2/3 · 6 = 4."]);
    CH("1.5", N5, "Rewrite 9^(x+1) with base 3.", ["3^(2x+2)", "3^(x+3)", "3^(3x)", "3^(2x+1)"], ["9 = 3², so (3²)^(x+1) = 3^(2(x+1)) = 3^(2x+2)."]);
    CH("1.5", N5, "Rewrite 8^(2x−1) with base 2.", ["2^(6x−3)", "2^(6x−1)", "2^(2x+2)", "2^(5x−1)"], ["8 = 2³: 3(2x − 1) = 6x − 3."]);
    const SOL = (src, eq, a, steps) => k.ask(["1.5"], src, `Solve ${eq}.`, [{l:"x =", t:"num", a:String(a)}], steps);
    SOL(N5, "9^(x+1) = 27^x", 2, ["3^(2x+2) = 3^(3x).", "2x + 2 = 3x → x = 2."]);
    SOL(FR, "4^(x+3) = 8^x", 6, ["2^(2x+6) = 2^(3x).", "2x + 6 = 3x → x = 6."]);
    SOL(FR, "25^(2x) = 125^(x+1)", 3, ["5^(4x) = 5^(3x+3).", "4x = 3x + 3 → x = 3."]);
    SOL(FR, "3^(x−2) = 1/27", -1, ["1/27 = 3⁻³.", "x − 2 = −3 → x = −1."]);
    SOL(FR, "16^x = 2^(x+9)", 3, ["2^(4x) = 2^(x+9).", "4x = x + 9 → x = 3."]);
    SOL(FR, "(1/2)^x = 8", -3, ["(1/2)^x = 2^(−x), 8 = 2³.", "−x = 3 → x = −3."]);
    SOL(FR, "√(9⁵) ÷ ⁸√(9⁴) = 9^x", 2, ["√(9⁵) = 9^(5/2). ⁸√(9⁴) = 9^(1/2).", "5/2 − 1/2 = 2."]);
    CH("1.5", FR, "Three students solved √(9⁵)/⁸√(9⁴) = 9ˣ and got x = 2, x = 3/2 and x = 5/8. Which is right?", ["x = 2", "x = 3/2", "x = 5/8", "None of them"], ["9^(5/2) ÷ 9^(4/8) = 9^(5/2 − 1/2) = 9²."]);
  },

  drills: {
    "1.2": k => {
      const o = ri(2, 9), i = pick([2, 3, 5, 6, 7, 10, 11]), n = o * o * i;
      return {kind:"ask", text:`Simplify √${n}.`, fields:[{l:"Answer", t:"expr", a:radSrc(o, i), rad:true, v:[]}], steps:[`${n} = ${o * o} · ${i}.`, `→ ${radTxt(o, i)}.`]};
    },
    "1.3": k => {
      const i = pick([2, 3, 5]), a = ri(2, 5), b = ri(2, 5), ca = ri(1, 4), cb = ri(1, 4), sg = pick([1, -1]);
      const tot = ca * a + sg * cb * b;
      const tot2 = tot === 0 ? "0" : radSrc(tot, i);
      return {kind:"ask", text:`Simplify ${ca === 1 ? "" : ca}√${a * a * i} ${sg > 0 ? "+" : "−"} ${cb === 1 ? "" : cb}√${b * b * i}.`, fields:[{l:"Answer", t:"expr", a:tot2, rad:true, v:[]}],
        steps:[`√${a * a * i} = ${a}√${i} and √${b * b * i} = ${b}√${i}.`, `${ca * a}√${i} ${sg > 0 ? "+" : "−"} ${cb * b}√${i} = ${tot === 0 ? "0" : radTxt(tot, i)}.`]};
    },
    "1.4": k => {
      const n = ri(1, 9), d = pick([2, 3, 5, 6, 7]), [o, i] = sq(d), g = (x, y) => y ? g(y, x % y) : x, gg = g(n, d);
      const num = n / gg, den = d / gg, ans = den === 1 ? `${cf(num)}sqrt(${d})` : `${cf(num)}sqrt(${d})/${den}`;
      return {kind:"ask", text:`Rationalize ${n}/√${d}.`, fields:[{l:"Answer", t:"expr", a:ans, rad:true, v:[]}], steps:[`× √${d}/√${d} → ${n}√${d}/${d}.`, gg > 1 ? `Reduce ${n}/${d} → ${num}/${den}.` : "That's simplest form."]};
    },
    "1.5": k => {
      let B, p, q, x, c;
      do { [B, p, q] = pick([[2, 2, 3], [2, 3, 2], [2, 2, 4], [3, 2, 3], [5, 2, 3], [2, 1, 3], [3, 1, 2], [2, 4, 3]]); x = ri(1, 6); c = x * (q - p) / p; }
      while (!Number.isInteger(c) || c === 0);
      const L = B ** p, Rr = B ** q;
      return {kind:"ask", text:`Solve ${L}^(x ${c > 0 ? "+" : "−"} ${Math.abs(c)}) = ${Rr}^x.`, fields:[{l:"x =", t:"num", a:String(x)}],
        steps:[`Write both with base ${B}: ${B}^(${p}x ${c > 0 ? "+" : "−"} ${Math.abs(p * c)}) = ${B}^(${q}x).`, `${p}x ${c > 0 ? "+" : "−"} ${Math.abs(p * c)} = ${q}x → x = ${x}.`]};
    }
  }
});
})();
