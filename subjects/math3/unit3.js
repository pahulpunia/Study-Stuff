/* Honors Math 3 · Unit 3: Polynomial Functions
   Sources: 3.1–3.8 Notes, the 3.1–3.8 HW keys, the Unit 3 Review, Unit 3 Around the World and the U3/U4 Final
   Review. More key fixes: x³ − 12x² + 41x − 42 = (x − 7)(x − 2)(x − 3); 8x³ + 1 = (2x + 1)(4x² − 2x + 1);
   g(x) = (x + 3)(x − 2)²/(x + 1)² is negative at x = −5; (n + 2)²/(n(n + 4)) ≥ 0 also holds at n = −2;
   −2(x + 4)(x + 1)²(x − 3) ≤ 0 also holds at x = −1; ⅓(6 − x)(x + 2)³ is degree 4, so both ends go down. Fixes to the class keys: x⁴ − 5x³ + 3x² + 9x factors as
   x(x + 1)(x − 3)² (zero 3 has multiplicity 2, zero 0 has multiplicity 1), and 3x⁴ + 9x³ − 27x² − 81x as
   3x(x + 3)²(x − 3). Factoring keys are checked against the original by tools/verify.js (f.orig). */
(() => {
Study.addUnit("math3", {
  id: "u3",
  name: "Unit 3: Polynomial Functions",
  short: "Unit 3",
  sections: [
    {id:"3.1", name:"3.1 Degree, Leading Coefficient & End Behavior"},
    {id:"3.2", name:"3.2 Factoring & Graphing Polynomials"},
    {id:"3.3", name:"3.3 Grouping & Transformations"},
    {id:"3.4", name:"3.4 Writing Polynomial Equations"},
    {id:"3.5", name:"3.5 Long & Synthetic Division"},
    {id:"3.6", name:"3.6 Rational Roots Theorem"},
    {id:"3.7", name:"3.7 Complex Conjugate Root Theorem"},
    {id:"3.8", name:"3.8 Inequalities by Number Line Test"}
  ],

  notes: {
    "3.1": [
      {sum:["Degree = highest power (in standard form). It also equals the total number of roots.", "Names: 1 linear, 2 quadratic, 3 cubic, 4 quartic, 5 quintic.", "Leading coefficient (LC) = the coefficient of the highest-power term.", "Even degree: both ends go the same way. Odd degree: opposite ways. Positive LC: the right end goes up."]},
      {p:"In factored form, multiply the leading parts of each factor to get the degree and LC: −(2x + 1)²(x − 1)³ → −1 · (2x)² · x³ = −4x⁵, so it's quintic with LC −4."},
      {table:{head:["", "LC > 0", "LC < 0"], rows:[["Even degree", "up on both ends (L: f → ∞, R: f → ∞)", "down on both ends"], ["Odd degree", "down left, up right", "up left, down right"]]}},
      {h:"Real and complex roots"},
      {p:"Degree = # of real roots + # of complex roots. Complex roots come in conjugate pairs. A turning point that never reaches the x-axis (a local min above it or a local max below it) hides a pair of complex roots."},
      {ex:{q:"A graph rises from the left, dips to a local min above the x-axis, rises to a local max, then falls through the x-axis once and keeps falling. Describe it.", a:["Opposite ends → odd degree; falls on the right → negative LC.", "Two turning points → at least degree 3.", "1 real root (one crossing). The local min that misses the axis hides 2 complex roots."]}},
      {check:[{q:"Degree and LC of y = −2x⁴ − 7x⁵ − 4?", a:"Degree 5 (quintic), LC −7."}, {q:"End behavior for an even degree, negative LC?", a:"Both ends go down."}]}
    ],
    "3.2": [
      {sum:["x-intercepts: set y = 0. If (x − c) is a factor, c is a zero.", "y-intercept: set x = 0.", "Multiplicity = how many times a factor appears. Odd → crosses the x-axis. Even → bounces (touches).", "Multiplicity 3 or more flattens the graph at that intercept."]},
      {ex:{q:"y = 2(x − 1)²(3 − x). Find its features.", a:["Degree 3, LC 2 · (−1) = −2: up left, down right.", "Zeros: 1 (multiplicity 2, bounce) and 3 (multiplicity 1, cross).", "y-intercept: 2(1)(3) = 6. 2 distinct x-intercepts, 3 roots."]}},
      {h:"Factoring a power of 4"},
      {ex:{q:"Factor x⁴ − 17x² + 16.", a:["Let u = x²: u² − 17u + 16 = (u − 1)(u − 16).", "(x² − 1)(x² − 16) = (x + 1)(x − 1)(x + 4)(x − 4)."]}},
      {ex:{q:"Factor x⁴ − 16 and find its zeros.", a:["(x² − 4)(x² + 4) = (x + 2)(x − 2)(x² + 4).", "Real zeros ±2; x² + 4 = 0 gives ±2i."]}},
      {p:"**Concavity** is the bowl shape: concave up like a cup, concave down like a frown. A **point of inflection** is where the concavity changes."},
      {check:[{q:"Does y = 2(x + 3)²(x + 4) cross or bounce at x = −3?", a:"Bounce: multiplicity 2."}, {q:"y-intercept of −(x − 4)²(x + 1)²?", a:"−(16)(1) = −16."}]}
    ],
    "3.3": [
      {sum:["Factor by grouping: split four terms into two pairs, take out each pair's GCF, then factor out the common binomial.", "Always take out the GCF (including a −1 if the LC is negative) first.", "Transformations work the same as before: f(x − 3) right 3, −f(x) + 2 reflect over the x-axis then up 2."]},
      {ex:{q:"Factor x³ + 5x² − 4x − 20.", a:["Group: x²(x + 5) − 4(x + 5).", "(x + 5)(x² − 4) = (x + 5)(x + 2)(x − 2)."]}},
      {ex:{q:"Factor −x⁴ − 4x³ + 9x² + 36x.", a:["Take out −x: −x(x³ + 4x² − 9x − 36).", "Group: −x[x²(x + 4) − 9(x + 4)] = −x(x + 4)(x + 3)(x − 3)."]}},
      {ex:{q:"Key points (−5, 0), (0, 6), (4, 0). Where do they go under f(x + 1) − 1?", a:["Left 1, down 1: (x − 1, y − 1).", "(−6, −1), (−1, 5), (3, −1)."]}},
      {check:[{q:"Factor x³ − 3x² − x + 3.", a:"x²(x − 3) − 1(x − 3) = (x + 1)(x − 1)(x − 3)."}]}
    ],
    "3.4": [
      {sum:["Write f(x) = a(x − zero)(x − zero)…, with each factor raised to its multiplicity.", "\"Write AN equation\": leave a in, just say whether it's positive or negative.", "\"Write THE equation\": use one more point (often the y-intercept) to solve for a.", "A fractional zero like −1/2 becomes the factor (2x + 1)."]},
      {ex:{q:"Write the cubic with zeros 4, 5, −1/5 and y-intercept −10.", a:["f(x) = a(x − 4)(x − 5)(5x + 1).", "−10 = a(−4)(−5)(1) = 20a → a = −1/2.", "f(x) = −½(x − 4)(x − 5)(5x + 1)."]}},
      {ex:{q:"Write the quartic with zero 2 (multiplicity 2), zeros 1/2 and −3, and f(1) = −6.", a:["f(x) = a(x − 2)²(2x − 1)(x + 3).", "−6 = a(1)(1)(4) → a = −3/2."]}},
      {ex:{q:"A graph crosses at 0 and 3, touches at −3, and is above the x-axis between 0 and 3. Write an equation.", a:["f(x) = a · x(x − 3)(x + 3)².", "Test x = 1: (1)(−2)(16) is negative, but the graph is positive there, so a < 0."]}},
      {check:[{q:"What factor gives the zero x = 3/2?", a:"(2x − 3)."}]}
    ],
    "3.5": [
      {sum:["Long division: divide the leading terms, multiply back, subtract, bring down. Repeat.", "Synthetic division works when dividing by (x − c): write c, then the coefficients.", "Fill in a 0 for every missing power: 2x³ − 47x − 15 → 2, 0, −47, −15.", "Remainder 0 means the divisor is a factor (and c is a zero)."]},
      {steps:["**Write** c (for x − c, so x + 5 means −5) and the coefficients.", "**Drop** the first coefficient.", "**Multiply** by c, write it under the next coefficient, and **add**.", "**Repeat.** The last number is the remainder; the others are the quotient, one degree lower."]},
      {ex:{q:"Divide x³ − 3x² + 8x − 6 by x − 1.", a:["1 | 1, −3, 8, −6 → 1, −2, 6 | 0.", "Quotient x² − 2x + 6, remainder 0, so (x − 1) is a factor."]}},
      {ex:{q:"Divide x³ + 2x² − 4x + 3 by x − 2.", a:["2 | 1, 2, −4, 3 → 1, 4, 4 | 11.", "x² + 4x + 4 + 11/(x − 2). Not a factor."]}},
      {ex:{q:"Factor 2x³ − x² − 13x − 6, given that 3 is a zero.", a:["3 | 2, −1, −13, −6 → 2, 5, 2 | 0.", "(x − 3)(2x² + 5x + 2) = (x − 3)(2x + 1)(x + 2)."]}},
      {check:[{q:"Divide x² − 2x − 10 by x + 5.", a:"−5 | 1, −2, −10 → 1, −7 | 25: x − 7 with remainder 25."}]}
    ],
    "3.6": [
      {sum:["Rational Roots Theorem: any rational root h/k has h a factor of the constant and k a factor of the leading coefficient.", "Possible roots = ± (factors of constant) / (factors of LC).", "Test candidates with synthetic division (or a calculator). Each 0 remainder gives a factor and a smaller polynomial.", "Once you're down to a quadratic, factor it or use the quadratic formula."]},
      {ex:{q:"List the possible rational roots of 4x³ − 8x² + x − 6.", a:["Constant 6: 1, 2, 3, 6. LC 4: 1, 2, 4.", "±1, 2, 3, 6, 1/2, 3/2, 1/4, 3/4."]}},
      {ex:{q:"Factor 3x⁴ + 4x³ − 27x² − 16x + 60.", a:["1 fails (remainder 24). 2 works: 3 10 −7 −30.", "−2 works on that: 3 4 −15.", "(x − 2)(x + 2)(3x² + 4x − 15) = (x − 2)(x + 2)(3x − 5)(x + 3)."]}},
      {ex:{q:"Find all roots of x⁴ + x³ − 10x² − 7x + 3.", a:["−1 and 3 work, leaving x² + 3x − 1.", "x = (−3 ± √13)/2.", "Roots: −1, 3, (−3 ± √13)/2."]}},
      {tip:"With a graphing calculator, look at the x-intercepts first: they tell you which candidates to try."},
      {check:[{q:"Possible rational roots of 2x⁴ − 3x³ − 28x² − 33x − 10?", a:"±1, 2, 5, 10, 1/2, 5/2."}]}
    ],
    "3.7": [
      {sum:["i² = −1, so (a − bi)(a + bi) = a² + b².", "Complex Conjugate Root Theorem: with real coefficients, if a + bi is a root, so is a − bi.", "Multiply the pair to get a real quadratic factor, then divide it out with long division."]},
      {ex:{q:"Expand (x − (1 − 5i))(x − (1 + 5i)).", a:["Regroup: ((x − 1) + 5i)((x − 1) − 5i).", "(x − 1)² − 25i² = x² − 2x + 1 + 25 = x² − 2x + 26."]}},
      {ex:{q:"Find all roots of x³ − 8x² + 22x − 20 if 3 + i is a root.", a:["3 − i is a root too: (x − 3)² − i² = x² − 6x + 10.", "(x³ − 8x² + 22x − 20) ÷ (x² − 6x + 10) = x − 2.", "Roots: 3 ± i and 2."]}},
      {warn:"Use long division for a quadratic divisor; synthetic only works for (x − c)."},
      {check:[{q:"If 2i is a root of x³ − 3x² + 4x − 12, what are the others?", a:"−2i and 3: the polynomial is (x² + 4)(x − 3)."}]}
    ],
    "3.8": [
      {sum:["Move everything to one side and factor (top and bottom for a fraction).", "Mark every zero and every excluded value on a number line.", "Test the sign of each factor in each region (or one test point per region).", "≤ / ≥ include the zeros; excluded values (from the denominator) are always open."]},
      {ex:{q:"Solve 3x³ + 7x² − 6x ≤ 0.", a:["x(3x − 2)(x + 3) ≤ 0. Zeros: −3, 0, 2/3.", "Signs from left: −, +, −, +.", "(−∞, −3] ∪ [0, 2/3]."]}},
      {ex:{q:"Solve (x² − 3x + 2)/(x² − 16) < 0.", a:["(x − 2)(x − 1)/((x + 4)(x − 4)). Critical points −4, 1, 2, 4.", "Signs from left: +, −, +, −, +.", "(−4, 1) ∪ (2, 4)."]}},
      {warn:"A squared factor doesn't change sign, but it still makes the expression 0. For ≥ 0 or ≤ 0, that point belongs in the answer even if it's alone, like {−2}."},
      {check:[{q:"Is x(3x − 1)(x + 2)² positive or negative at x = −1?", a:"(−)(−)(+) = positive."}]}
    ]
  },

  problems(k){
    const X = (sec, src, text, a, steps, f = {}) => k.ask([sec], src, text, [Object.assign({l:f.l || "Answer", t:"expr", a}, f)], steps);
    const FAC = (sec, src, orig, a, n, steps, f = {}) => X(sec, src, `Factor completely: {{${orig}}}`, a, steps, Object.assign({orig, factor:n}, f));
    const SET = (sec, src, text, a, zero, steps, f = {}) => k.ask([sec], src, text, [Object.assign({l:f.l || "x =", t:"set", a, sol:true, ph:"e.g. 3, -2 or none", zero}, f)], steps);
    const NUM = (sec, src, text, a, steps, f = {}) => k.ask([sec], src, text, [Object.assign({l:f.l || "Answer", t:"num", a:String(a)}, f)], steps);
    const PT = (sec, src, text, pts, steps) => k.ask([sec], src, text, [{l:"Points", t:"pts", a:pts, ph:"(x, y), (x, y), …"}], steps);
    const CH = (sec, src, text, opts, steps) => k.choice([sec], src, text, opts, opts[0], steps, {shuffle:true});
    const NAMES = ["Linear", "Quadratic", "Cubic", "Quartic", "Quintic"];
    const name = (sec, src, poly, n, steps) => k.choice([sec], src, `What is the name of y = ${poly}?`, NAMES, NAMES[n - 1], steps);
    const N1 = "3.1 Notes", N2 = "3.2 Notes", N3 = "3.3 Notes", N4 = "3.4 Notes", H1 = "3.1 HW", H2 = "3.2 HW", H3 = "3.3 HW", H4 = "3.4 HW";

    /* ===== 3.1 ===== */
    name("3.1", N1, "3x⁴ − 2x³ − 7x² − 1", 4, ["Highest power 4: quartic."]);
    NUM("3.1", N1, "What is the leading coefficient of y = −2x⁴ − 7x⁵ − 4?", -7, ["The highest power is x⁵, with coefficient −7."], {l:"LC ="});
    name("3.1", N1, "−2x⁴ − 7x⁵ − 4", 5, ["Highest power 5: quintic."]);
    NUM("3.1", N1, "What is the leading coefficient of y = ⅓(x + 1)²(x − 2)?", "1/3", ["⅓ · x² · x = ⅓x³."], {l:"LC ="});
    name("3.1", N1, "⅓(x + 1)²(x − 2)", 3, ["⅓x² · x: degree 3, cubic."]);
    NUM("3.1", N1, "What is the leading coefficient of y = −(2x + 1)²(x − 1)³?", -4, ["−1 · (2x)² · x³ = −4x⁵."], {l:"LC ="});
    NUM("3.1", N1, "How many roots does y = −(2x + 1)²(x − 1)³ have (counting multiplicity)?", 5, ["Degree 5, so 5 roots: −1/2 twice and 1 three times."], {l:"Roots ="});
    NUM("3.1", N2, "What is the degree of y = x²(x − 4)(x − 5)(x + 3)³?", 7, ["2 + 1 + 1 + 3 = 7."], {l:"Degree ="});
    NUM("3.1", N2, "How many distinct x-intercepts does y = x²(x − 4)(x − 5)(x + 3)³ have?", 4, ["0, 4, 5 and −3."], {l:"Count ="});
    CH("3.1", N1, "What is the end behavior of a polynomial with even degree and positive leading coefficient?", ["Up on the left and up on the right", "Down on the left and up on the right", "Up on the left and down on the right", "Down on both ends"], ["Even: same direction. Positive LC: the right end goes up, so both go up."]);
    CH("3.1", N1, "What is the end behavior of a polynomial with odd degree and negative leading coefficient?", ["Up on the left, down on the right", "Down on the left, up on the right", "Down on both ends", "Up on both ends"], ["Odd: opposite directions. Negative LC: the right end goes down."]);
    CH("3.1", H1, "What is the end behavior of y = −2x⁷ + 3x² − 1?", ["L: f(x) → ∞, R: f(x) → −∞", "L: f(x) → −∞, R: f(x) → ∞", "L: f(x) → −∞, R: f(x) → −∞", "L: f(x) → ∞, R: f(x) → ∞"], ["Odd degree, negative LC: up left, down right."]);
    CH("3.1", H1, "What is the end behavior of y = 7x⁴ − x³ + 2?", ["L: f(x) → ∞, R: f(x) → ∞", "L: f(x) → −∞, R: f(x) → ∞", "L: f(x) → −∞, R: f(x) → −∞", "L: f(x) → ∞, R: f(x) → −∞"], ["Even degree, positive LC: both ends up."]);
    CH("3.1", N1, "A graph comes down from the upper left, turns twice, and ends going down on the right. What is its minimum degree and the sign of its LC?", ["Degree 3, negative LC", "Degree 2, negative LC", "Degree 3, positive LC", "Degree 4, negative LC"], ["Opposite ends → odd degree. Two turns → at least 3.", "Falls on the right → negative."]);
    CH("3.1", N1, "A W-shaped graph has both ends going up and three turning points. What is its minimum degree and the sign of its LC?", ["Degree 4, positive LC", "Degree 3, positive LC", "Degree 4, negative LC", "Degree 2, positive LC"], ["Same ends → even. Three turns → at least 4. Right end up → positive."]);
    CH("3.1", N1, "A cubic graph crosses the x-axis once, and its local minimum sits above the x-axis. How many real and complex roots does it have?", ["1 real, 2 complex", "3 real, 0 complex", "1 real, 0 complex", "2 real, 1 complex"], ["Degree 3 = real + complex.", "One crossing → 1 real. The local min that misses the axis hides 2 complex."]);
    CH("3.1", N1, "A quartic crosses the x-axis exactly twice and has a local minimum above the axis. How many complex roots does it have?", ["2", "0", "1", "4"], ["Degree 4 with 2 real crossings leaves 2 complex roots."]);
    CH("3.1", N1, "Which statement about complex roots is true?", ["They come in conjugate pairs, so a polynomial has an even number of them", "Every polynomial has at least one complex root", "A cubic can have exactly 1 complex root", "Complex roots show up as x-intercepts"], ["a + bi and a − bi always come together.", "That's why a cubic has either 0 or 2 complex roots."]);

    /* ===== 3.2 ===== */
    NUM("3.2", N2, "What is the y-intercept of y = 2(x + 3)²(x + 4)?", 72, ["2(9)(4) = 72."], {l:"y ="});
    NUM("3.2", N2, "What is the y-intercept of f(x) = −(x − 4)²(x + 1)²?", -16, ["−(16)(1) = −16."], {l:"y ="});
    NUM("3.2", N2, "What is the y-intercept of y = 2(x − 1)²(3 − x)?", 6, ["2(1)(3) = 6."], {l:"y ="});
    NUM("3.2", H2, "What is the y-intercept of h(x) = ¼(x + 2)(x − 3)²(1 − x)?", "9/2", ["¼(2)(9)(1) = 9/2."], {l:"y ="});
    CH("3.2", N2, "Does y = 2(x + 3)²(x + 4) cross or bounce at x = −3?", ["Bounce, since the multiplicity is 2 (even)", "Cross, since the multiplicity is 2", "Cross, since the multiplicity is 1", "Neither; −3 is not a zero"], ["Even multiplicity → touches and turns back."]);
    CH("3.2", N2, "Near x = 4, the graph of y = (x − 4)³(x + 1) looks like what?", ["It crosses and flattens out", "It bounces off the axis", "It crosses in a straight line", "It doesn't touch the axis"], ["Odd multiplicity → crosses; multiplicity 3 → flattens."]);
    CH("3.2", N2, "What is a point of inflection?", ["Where the graph changes concavity", "Where the graph crosses the x-axis", "Where the graph has a local max", "Where the graph has a hole"], ["Concave up ↔ concave down switches there."]);
    FAC("3.2", N2, "3x^3-27x", "3x(x+3)(x-3)", 3, ["GCF 3x, then difference of squares."]);
    FAC("3.2", N2, "x^4-8x^2-9", "(x+3)(x-3)(x^2+1)", 3, ["u = x²: (u − 9)(u + 1).", "(x² − 9)(x² + 1)."]);
    FAC("3.2", N2, "x^4-16", "(x+2)(x-2)(x^2+4)", 3, ["(x² − 4)(x² + 4)."]);
    FAC("3.2", N2, "x^4-17x^2+16", "(x+1)(x-1)(x+4)(x-4)", 4, ["u = x²: (u − 1)(u − 16)."]);
    FAC("3.2", N2, "8x^3-1", "(2x-1)(4x^2+2x+1)", 2, ["(2x)³ − 1³."]);
    FAC("3.2", N2, "-x^4-6x^3-9x^2", "-x^2(x+3)^2", 2, ["Take out −x²: −x²(x² + 6x + 9).", "−x²(x + 3)²."]);
    FAC("3.2", H2, "x^4-10x^2+9", "(x+3)(x-3)(x+1)(x-1)", 4, ["(x² − 9)(x² − 1)."]);
    FAC("3.2", H2, "x^3-16x", "x(x+4)(x-4)", 3, ["x(x² − 16)."]);
    FAC("3.2", H2, "x^2(x^2+2x-15)", "x^2(x+5)(x-3)", 3, ["x² + 2x − 15 = (x + 5)(x − 3)."]);
    FAC("3.2", H2, "2x(2x^3-50x)", "4x^2(x+5)(x-5)", 3, ["4x⁴ − 100x² = 4x²(x² − 25)."]);
    SET("3.2", N2, "What are the real zeros of y = x⁴ − 16?", ["2", "-2"], "x^4-16", ["(x + 2)(x − 2)(x² + 4): x² + 4 = 0 gives ±2i, not real."]);
    SET("3.2", N2, "What are the x-intercepts of y = x²(x − 4)(x + 5)? (list the x-values)", ["0", "4", "-5"], "x^2(x-4)(x+5)", ["Set each factor to 0. 0 has multiplicity 2 (bounce)."]);
    NUM("3.2", N2, "How many complex (non-real) roots does y = 8x³ − 1 have?", 2, ["(2x − 1)(4x² + 2x + 1): 1 real (1/2) and 2 complex."], {l:"Complex ="});

    /* ===== 3.3 ===== */
    FAC("3.3", N3, "2x^4+6x^3-2x^2-6x", "2x(x+3)(x+1)(x-1)", 4, ["GCF 2x: 2x(x³ + 3x² − x − 3).", "Group: 2x[x²(x + 3) − 1(x + 3)] = 2x(x + 3)(x² − 1)."]);
    FAC("3.3", N3, "x^3-3x^2-x+3", "(x+1)(x-1)(x-3)", 3, ["x²(x − 3) − 1(x − 3) = (x² − 1)(x − 3)."]);
    FAC("3.3", N3, "-x^4-4x^3+9x^2+36x", "-x(x+4)(x+3)(x-3)", 4, ["Take out −x: −x(x³ + 4x² − 9x − 36).", "−x[x²(x + 4) − 9(x + 4)]."]);
    FAC("3.3", N3, "x^3+5x^2-4x-20", "(x+5)(x+2)(x-2)", 3, ["x²(x + 5) − 4(x + 5)."]);
    FAC("3.3", N3, "(-2x^4+8x^3)-(-2x^2+8x)", "-2x(x-4)(x+1)(x-1)", 4, ["−2x⁴ + 8x³ + 2x² − 8x = −2x(x³ − 4x² − x + 4).", "−2x[x²(x − 4) − 1(x − 4)] = −2x(x − 4)(x² − 1)."]);
    FAC("3.3", H3, "k^3x+k^2x^3+k+x^2", "(k+x^2)(k^2x+1)", 2, ["Group: k²x(k + x²) + 1(k + x²)."], {v:["k", "x"], r:[0.5, 2]});
    FAC("3.3", H3, "x^3+4x^2-4x-16", "(x+4)(x+2)(x-2)", 3, ["x²(x + 4) − 4(x + 4)."]);
    FAC("3.3", H3, "3x^3+9x^2-27x-81", "3(x+3)^2(x-3)", 2, ["3(x³ + 3x² − 9x − 27) = 3[x²(x + 3) − 9(x + 3)].", "3(x + 3)(x² − 9) = 3(x + 3)²(x − 3)."]);
    FAC("3.3", H3, "2x^3-x^2-10x+5", "(2x-1)(x^2-5)", 2, ["x²(2x − 1) − 5(2x − 1)."]);
    FAC("3.3", H3, "(x^2+x-12)(3x^2-8x-3)", "(x+4)(x-3)^2(3x+1)", 3, ["(x + 4)(x − 3) · (3x + 1)(x − 3)."]);
    FAC("3.3", H3, "-3x^2(2x^2-7x-4)", "-3x^2(2x+1)(x-4)", 3, ["2x² − 7x − 4 = (2x + 1)(x − 4)."]);
    SET("3.3", N3, "Find the x-intercepts of y = x³ + 5x² − 4x − 20.", ["-5", "-2", "2"], "x^3+5x^2-4x-20", ["(x + 5)(x + 2)(x − 2) = 0."]);
    NUM("3.3", N3, "What is the y-intercept of y = x³ + 5x² − 4x − 20?", -20, ["Set x = 0: −20."], {l:"y ="});
    const KP = "A graph has key points (−5, 0), (0, 6) and (4, 0).";
    PT("3.3", N3, KP + " Where do they go under f(x − 3)? List all three.", [["-2", "0"], ["3", "6"], ["7", "0"]], ["Right 3: add 3 to each x."]);
    PT("3.3", N3, KP + " Where do they go under −f(x) + 2? List all three.", [["-5", "2"], ["0", "-4"], ["4", "2"]], ["Reflect: (x, −y). Then up 2: (x, −y + 2)."]);
    PT("3.3", N3, KP + " Where do they go under f(x + 1) − 1? List all three.", [["-6", "-1"], ["-1", "5"], ["3", "-1"]], ["Left 1, down 1: (x − 1, y − 1)."]);
    CH("3.3", H3, "Describe the transformation from f(x) to f(−x).", ["Reflect across the y-axis", "Reflect across the x-axis", "Shift left 1", "Shift down 1"], ["(x, y) → (−x, y)."]);
    CH("3.3", H3, "Describe the transformation from f(x) to −f(x) − 40.", ["Reflect across the x-axis, down 40", "Reflect across the y-axis, down 40", "Reflect across the x-axis, up 40", "Down 40 only"], ["Minus outside reflects over the x-axis; − 40 moves down."]);

    /* ===== 3.4 ===== */
    CH("3.4", N4, "What's the difference between \"write AN equation\" and \"write THE equation\"?", ["AN leaves a in (just its sign); THE solves for a using another point", "AN uses standard form; THE uses factored form", "AN is for cubics; THE is for quartics", "There is no difference"], ["\"An\" is the general family; \"the\" is the one unique function."]);
    CH("3.4", N4, "A cubic bounces at x = 0, crosses at x = 3/2, and its right end goes down. Which is AN equation?", ["f(x) = ax²(2x − 3), a < 0", "f(x) = ax(2x − 3)², a < 0", "f(x) = ax²(2x − 3), a > 0", "f(x) = ax²(2x + 3), a < 0"], ["Bounce at 0 → x². Zero 3/2 → (2x − 3).", "Right end down → a < 0."]);
    CH("3.4", N4, "A graph crosses at 0 and 3, touches at −3, and is above the x-axis between 0 and 3. Which is AN equation?", ["f(x) = ax(x − 3)(x + 3)², a < 0", "f(x) = ax(x − 3)(x + 3)², a > 0", "f(x) = ax²(x − 3)²(x + 3), a < 0", "f(x) = a(x + 3)(x − 3)x², a > 0"], ["Crosses → power 1; touches → power 2.", "At x = 1: x(x − 3)(x + 3)² is negative, but the graph is positive, so a < 0."]);
    CH("3.4", N4, "A graph crosses at −2 and 4, bounces at 1 and 5, and is below the x-axis between −2 and 1. Which is AN equation?", ["f(x) = a(x + 2)(x − 4)(x − 1)²(x − 5)², a > 0", "f(x) = a(x + 2)(x − 4)(x − 1)²(x − 5)², a < 0", "f(x) = a(x − 2)(x + 4)(x + 1)²(x + 5)², a > 0", "f(x) = a(x + 2)²(x − 4)²(x − 1)(x − 5), a > 0"], ["At x = 0: (2)(−4)(1)(25) is negative, and the graph is negative there, so a > 0."]);
    X("3.4", N4, "Write the equation of the cubic with zeros 4, 5 and −1/5 and y-intercept −10.", "-1/2(x-4)(x-5)(5x+1)", ["f(x) = a(x − 4)(x − 5)(5x + 1).", "−10 = a(−4)(−5)(1) = 20a → a = −1/2."], {l:"f(x) ="});
    X("3.4", N4, "Write the equation of the quartic with zero 2 (multiplicity 2), zeros 1/2 and −3, and f(1) = −6.", "-3/2(x-2)^2(2x-1)(x+3)", ["f(x) = a(x − 2)²(2x − 1)(x + 3).", "−6 = a(1)(1)(4) → a = −3/2."], {l:"f(x) ="});
    X("3.4", N4, "Write the equation of the quartic through (−5, 0), (−1, 0), (0, 12), (2, 0) and (6, 0).", "1/5(x+5)(x+1)(x-2)(x-6)", ["f(x) = a(x + 5)(x + 1)(x − 2)(x − 6).", "12 = a(5)(1)(−2)(−6) = 60a → a = 1/5."], {l:"f(x) ="});
    X("3.4", N4, "Write the equation of the cubic through (−1, 0), (0, 3), (2, 0) and (4, 0).", "3/8(x+1)(x-2)(x-4)", ["f(x) = a(x + 1)(x − 2)(x − 4).", "3 = a(1)(−2)(−4) = 8a → a = 3/8."], {l:"f(x) ="});
    X("3.4", N4, "A quartic has zeros −3 (crosses), −1 (bounces) and 1 (crosses), and passes through (−2, −1). Write its equation.", "1/3(x+3)(x+1)^2(x-1)", ["f(x) = a(x + 3)(x + 1)²(x − 1).", "−1 = a(1)(1)(−3) → a = 1/3."], {l:"f(x) ="});
    X("3.4", N4, "A cubic crosses at −1/2, bounces at 1, and has y-intercept 7/4. Write its equation.", "7/4(2x+1)(x-1)^2", ["f(x) = a(2x + 1)(x − 1)².", "7/4 = a(1)(1) → a = 7/4."], {l:"f(x) ="});
    X("3.4", H4, "A cubic has zeros 0, 1 and 2 and passes through (−1, −12). Write its equation.", "2x(x-1)(x-2)", ["−12 = a(−1)(−2)(−3) = −6a → a = 2."], {l:"f(x) ="});
    X("3.4", H4, "A cubic has zero 3/2 and a bouncing zero at −2, and passes through (−1, 10). Write its equation.", "-2(2x-3)(x+2)^2", ["f(x) = a(2x − 3)(x + 2)².", "10 = a(−5)(1) → a = −2."], {l:"f(x) ="});
    X("3.4", H4, "A quartic has zeros −6, −2, 4 and 5 and y-intercept 20. Write its equation.", "1/12(x+6)(x+2)(x-4)(x-5)", ["20 = a(6)(2)(−4)(−5) = 240a → a = 1/12."], {l:"f(x) ="});
    X("3.4", H4, "A cubic has zeros −3, −1 and 2 and y-intercept −6. Write its equation.", "(x+3)(x+1)(x-2)", ["−6 = a(3)(1)(−2) = −6a → a = 1."], {l:"f(x) ="});
    X("3.4", H4, "A quartic bounces at 1/2 and at 6 and has y-intercept 3. Write its equation.", "1/12(2x-1)^2(x-6)^2", ["f(x) = a(2x − 1)²(x − 6)².", "3 = a(1)(36) → a = 1/12."], {l:"f(x) ="});
    FAC("3.4", N4, "x^4-5x^3+3x^2+9x", "x(x+1)(x-3)^2", 3, ["Take out x: x(x³ − 5x² + 3x + 9).", "A calculator shows zeros at −1 and 3 (a bounce at 3).", "x(x + 1)(x − 3)². (The class key's x²(x + 1)(x − 3) expands to x⁴ − 2x³ − 3x², which isn't the same.)"]);
    FAC("3.4", H4, "-2x^4-6x^3+16x^2+24x-32", "-2(x+4)(x+2)(x-1)(x-2)", 4, ["Take out −2, then use a calculator to find the zeros −4, −2, 1, 2."]);
    FAC("3.4", H4, "3x^4+9x^3-27x^2-81x", "3x(x+3)^2(x-3)", 3, ["3x(x³ + 3x² − 9x − 27) = 3x(x + 3)(x² − 9)."]);

    /* ===== Unit 3 Review, Around the World, Final Review (3.1–3.4) ===== */
    const RV = "Unit 3 Review", AW = "Around the World", FN = "U3/U4 Final Review";
    CH("3.1", RV, "What is the end behavior of f(x) = 5x³ − 7x² − 2x + 1?", ["L: f(x) → −∞, R: f(x) → ∞", "L: f(x) → ∞, R: f(x) → −∞", "Both ends → ∞", "Both ends → −∞"], ["Odd degree, positive LC."]);
    CH("3.1", RV, "What is the end behavior of g(x) = −2x⁴ + 9x³ − x² + x − 8?", ["Both ends → −∞", "Both ends → ∞", "L: f(x) → −∞, R: f(x) → ∞", "L: f(x) → ∞, R: f(x) → −∞"], ["Even degree, negative LC."]);
    CH("3.1", RV, "What is the end behavior of y = −10x³ + 3x² − 2x − 11?", ["L: f(x) → ∞, R: f(x) → −∞", "L: f(x) → −∞, R: f(x) → ∞", "Both ends → −∞", "Both ends → ∞"], ["Odd degree, negative LC."]);
    CH("3.1", RV, "What is the end behavior of g(x) = ⅓(6 − x)(x + 2)³?", ["Both ends → −∞", "L: f(x) → ∞, R: f(x) → −∞", "L: f(x) → −∞, R: f(x) → ∞", "Both ends → ∞"], ["Lead terms: ⅓ · (−x) · x³ = −⅓x⁴.", "Even degree, negative LC: both ends go down."]);
    NUM("3.2", RV, "What is the y-intercept of f(x) = 2(x − 3)(x + 2)²(x − 5)?", 120, ["2(−3)(4)(−5) = 120."], {l:"y ="});
    NUM("3.2", RV, "What is the y-intercept of g(x) = ⅓(6 − x)(x + 2)³?", 16, ["⅓(6)(8) = 16."], {l:"y ="});
    NUM("3.2", RV, "How many distinct x-intercepts does f(x) = 7x³(x² + 4)(x − 6) have?", 2, ["Zeros 0 (×3), ±2i, 6. Only 0 and 6 are real."], {l:"Count ="});
    NUM("3.2", AW, "How many roots (counting multiplicity) does f(x) = 7x³(x² + 4)(x − 6) have?", 6, ["Degree 3 + 2 + 1 = 6."], {l:"Roots ="});
    NUM("3.2", AW, "How many distinct x-intercepts does f(x) = x(x² − 16)(x² − 49) have?", 5, ["x(x + 4)(x − 4)(x + 7)(x − 7): 0, ±4, ±7."], {l:"Count ="});
    NUM("3.2", FN, "How many distinct x-intercepts does g(x) = 4(x − 1)²(x² + 1)(x² − 4) have?", 3, ["1, 2 and −2. x² + 1 gives ±i."], {l:"Count ="});
    NUM("3.2", FN, "How many distinct x-intercepts does f(x) = x³(x² − 8)(x² + 8) have?", 3, ["0 and ±2√2. x² + 8 gives imaginary roots."], {l:"Count ="});
    FAC("3.3", RV, "4x^3+20x^2-9x-45", "(x+5)(2x+3)(2x-3)", 3, ["Group: 4x²(x + 5) − 9(x + 5) = (x + 5)(4x² − 9)."]);
    FAC("3.2", RV, "x^5-50x^3+49x", "x(x+7)(x-7)(x+1)(x-1)", 5, ["x(x⁴ − 50x² + 49) = x(x² − 49)(x² − 1)."]);
    FAC("3.2", RV, "x^3-12x^2+36x", "x(x-6)^2", 2, ["x(x² − 12x + 36)."]);
    FAC("3.2", RV, "x^4+9x^2-36", "(x^2-3)(x^2+12)", 2, ["u = x²: (u − 3)(u + 12). Neither factors over the integers."]);
    SET("3.2", RV, "Find the real zeros of f(x) = x⁴ + 9x² − 36.", ["sqrt(3)", "-sqrt(3)"], "x^4+9x^2-36", ["(x² − 3)(x² + 12): x = ±√3. x² + 12 gives ±2i√3."]);
    FAC("3.2", RV, "x^4+x^2-20", "(x^2+5)(x+2)(x-2)", 3, ["(x² + 5)(x² − 4)."]);
    FAC("3.3", RV, "x^3+4x^2-9x-36", "(x+4)(x+3)(x-3)", 3, ["x²(x + 4) − 9(x + 4)."]);
    FAC("3.2", RV, "x^3-x^2-2x", "x(x-2)(x+1)", 3, ["x(x² − x − 2)."]);
    FAC("3.2", RV, "x^3-7x^2+8x+16", "(x-4)^2(x+1)", 2, ["This is (x² − 3x − 4)(x − 4) multiplied out.", "x² − 3x − 4 = (x − 4)(x + 1), so (x − 4)²(x + 1)."]);
    FAC("3.2", RV, "(x^2+2x-3)(x^2-3x-18)", "(x+3)^2(x-1)(x-6)", 3, ["(x + 3)(x − 1)(x − 6)(x + 3)."]);
    FAC("3.2", RV, "(6-5x-x^2)(x^2+3x-4)", "-(x+6)(x-1)^2(x+4)", 3, ["6 − 5x − x² = −(x² + 5x − 6) = −(x + 6)(x − 1).", "x² + 3x − 4 = (x + 4)(x − 1)."]);
    NUM("3.2", RV, "What is the y-intercept of g(x) = (x² + 2x − 3)(x² − 3x − 18)?", 54, ["(−3)(−18) = 54."], {l:"y ="});
    FAC("3.2", AW, "x^4-20x^2+64", "(x+2)(x-2)(x+4)(x-4)", 4, ["(x² − 4)(x² − 16)."]);
    FAC("3.2", FN, "-x^4-4x^3-4x^2", "-x^2(x+2)^2", 2, ["−x²(x² + 4x + 4)."]);
    FAC("3.2", FN, "4x^4-100x^2", "4x^2(x+5)(x-5)", 3, ["4x²(x² − 25)."]);
    FAC("3.3", FN, "x^3+4x^2-4x-16", "(x+4)(x+2)(x-2)", 3, ["x²(x + 4) − 4(x + 4)."]);
    FAC("3.3", FN, "2x^3-10x^2-2x+10", "2(x-5)(x+1)(x-1)", 3, ["2x²(x − 5) − 2(x − 5) = (x − 5)(2x² − 2)."]);
    FAC("3.2", FN, "x^3-10x^2+32x-32", "(x-4)^2(x-2)", 2, ["This is (x² − 6x + 8)(x − 4) multiplied out.", "x² − 6x + 8 = (x − 4)(x − 2), so (x − 4)²(x − 2)."]);
    FAC("3.2", FN, "64x^3-27", "(4x-3)(16x^2+12x+9)", 2, ["(4x)³ − 3³."]);
    FAC("3.2", FN, "8x^3+1", "(2x+1)(4x^2-2x+1)", 2, ["(2x)³ + 1³: Same, Opposite, Always Positive.", "The middle sign is minus. (The final review key has + 2x, which multiplies out to 8x³ + 8x² + 4x + 1.)"]);
    X("3.4", AW, "A quartic crosses at −3 and 5, bounces at 2, and has y-intercept −30. Write its equation.", "1/2(x+3)(x-2)^2(x-5)", ["f(x) = a(x + 3)(x − 2)²(x − 5).", "−30 = a(3)(4)(−5) = −60a → a = 1/2."], {l:"f(x) ="});
    X("3.4", AW, "A 4th-degree polynomial passes through (0, 48), (2, 0) and (−5, 0) and bounces at (3, 0). Write its equation.", "-8/15(x-2)(x+5)(x-3)^2", ["48 = a(−2)(5)(9) = −90a → a = −8/15."], {l:"f(x) ="});
    X("3.4", RV, "A quartic crosses at 0 and 5/2, bounces at 3, and passes through (1, 36). Write its equation.", "-3x(2x-5)(x-3)^2", ["f(x) = ax(2x − 5)(x − 3)².", "36 = a(1)(−3)(4) = −12a → a = −3."], {l:"f(x) ="});
    X("3.4", RV, "A cubic crosses at 3, bounces at −4, and passes through (1, −20). Write its equation.", "2/5(x-3)(x+4)^2", ["−20 = a(−2)(25) = −50a → a = 2/5."], {l:"f(x) ="});
    X("3.4", RV, "A cubic has zeros −1, 2 and 3 and passes through (1, −4). Write its equation.", "-(x+1)(x-2)(x-3)", ["−4 = a(2)(−1)(−2) = 4a → a = −1."], {l:"P(x) ="});
    X("3.4", RV, "A quartic bounces at −5/2, crosses at −1 and 1, and has y-intercept 15. Write its equation.", "-3/5(2x+5)^2(x+1)(x-1)", ["15 = a(25)(1)(−1) → a = −3/5."], {l:"f(x) ="});
    X("3.4", RV, "A cubic has zeros −1/3, 2 and 1/2 and y-intercept −8. Write its equation.", "-4(3x+1)(x-2)(2x-1)", ["−8 = a(1)(−2)(−1) = 2a → a = −4."], {l:"f(x) ="});
    X("3.4", FN, "A cubic bounces at −3, crosses at 4, and has y-intercept −6. Write its equation.", "1/6(x+3)^2(x-4)", ["−6 = a(9)(−4) = −36a → a = 1/6."], {l:"y ="});
    X("3.4", FN, "A quartic crosses at −1 and 2, bounces at 1, and has y-intercept 3. Write its equation.", "-3/2(x+1)(x-1)^2(x-2)", ["3 = a(1)(1)(−2) → a = −3/2."], {l:"y ="});
    CH("3.4", RV, "f(x) = a·x(x + 3)(x − 4). The graph is above the x-axis between −3 and 0. What is the sign of a?", ["Positive", "Negative", "Either one", "a must be 0"], ["At x = −1: (−1)(2)(−5) = 10 > 0, which matches, so a > 0."]);

    /* ===== 3.5 Division ===== */
    const DIV = (src, num, den, q, r, steps) => k.ask(["3.5"], src, `Divide {{${num}}} by {{${den}}}.`, [{l:"Quotient", t:"expr", a:q, combine:true}, {l:"Remainder", t:"num", a:String(r)}], steps);
    const N5 = "3.5 Notes", H5 = "3.5 HW";
    DIV(N5, "x^3-3x^2+8x-6", "x-1", "x^2-2x+6", 0, ["1 | 1, −3, 8, −6", "Bottom row: 1, −2, 6 | 0."]);
    DIV(N5, "x^3+2x^2-4x+3", "x-2", "x^2+4x+4", 11, ["2 | 1, 2, −4, 3", "Bottom row: 1, 4, 4 | 11."]);
    DIV(H5, "2x^3-3x^2-98x-48", "x+5", "2x^2-13x-33", 117, ["−5 | 2, −3, −98, −48", "Bottom row: 2, −13, −33 | 117."]);
    DIV(H5, "x^2-2x-10", "x+5", "x-7", 25, ["−5 | 1, −2, −10 → 1, −7 | 25."]);
    DIV(H5, "x^3-3x^2-16x-12", "x-6", "x^2+3x+2", 0, ["6 | 1, −3, −16, −12 → 1, 3, 2 | 0."]);
    DIV(H5, "x^4-7x^2-18", "x+3", "x^3-3x^2+2x-6", 0, ["Fill in zeros: −3 | 1, 0, −7, 0, −18.", "Bottom row: 1, −3, 2, −6 | 0."]);
    DIV(H5, "2x^3+5x^2-x+7", "x+3", "2x^2-x+2", 1, ["−3 | 2, 5, −1, 7 → 2, −1, 2 | 1."]);
    DIV(N5, "x^3-27", "x-3", "x^2+3x+9", 0, ["3 | 1, 0, 0, −27 → 1, 3, 9 | 0."]);
    CH("3.5", N5, "Dividing x³ + 2x² − 4x + 3 by x − 2 leaves remainder 11. What does that tell you?", ["x − 2 is not a factor, and f(2) = 11", "x − 2 is a factor", "x = 11 is a zero", "f(−2) = 11"], ["A nonzero remainder means not a factor. The remainder also equals f(2)."]);
    CH("3.5", N5, "What goes in the box when you synthetically divide 2x³ − 47x − 15 by x − 5?", ["5 | 2, 0, −47, −15", "5 | 2, −47, −15", "−5 | 2, 0, −47, −15", "5 | 2, 47, 15"], ["Divide by x − 5 → use 5.", "The x² term is missing, so it gets a 0."]);
    FAC("3.5", N5, "x^3-2x^2-11x+12", "(x-4)(x+3)(x-1)", 3, ["x − 4 is a factor: 4 | 1, −2, −11, 12 → 1, 2, −3 | 0.", "(x − 4)(x² + 2x − 3)."]);
    FAC("3.5", N5, "2x^3-47x-15", "(x-5)(2x^2+10x+3)", 2, ["x − 5 is a factor: 5 | 2, 0, −47, −15 → 2, 10, 3 | 0.", "2x² + 10x + 3 doesn't factor."]);
    FAC("3.5", N5, "2x^3-x^2-13x-6", "(x-3)(2x+1)(x+2)", 3, ["3 is a zero: 3 | 2, −1, −13, −6 → 2, 5, 2 | 0.", "(x − 3)(2x² + 5x + 2)."]);
    FAC("3.5", H5, "x^3-12x^2+12x+80", "(x-10)(x-4)(x+2)", 3, ["x − 10 is a factor: 10 | 1, −12, 12, 80 → 1, −2, −8 | 0."]);
    FAC("3.5", H5, "x^3-x^2-21x+45", "(x+5)(x-3)^2", 2, ["x + 5 is a factor: −5 | 1, −1, −21, 45 → 1, −6, 9 | 0.", "x² − 6x + 9 = (x − 3)²."]);
    FAC("3.5", H5, "2x^3+3x^2-39x-20", "(x-4)(2x+1)(x+5)", 3, ["4 is a zero: 4 | 2, 3, −39, −20 → 2, 11, 5 | 0."]);
    FAC("3.5", H5, "x^3-x^2-8x+12", "(x+3)(x-2)^2", 2, ["−3 is a zero: −3 | 1, −1, −8, 12 → 1, −4, 4 | 0."]);
    FAC("3.5", RV, "x^3-12x^2+41x-42", "(x-7)(x-2)(x-3)", 3, ["x − 7 is a factor: 7 | 1, −12, 41, −42 → 1, −5, 6 | 0.", "x² − 5x + 6 = (x − 2)(x − 3). (The review key wrote (x − 6)(x + 1), which is x² − 5x − 6.)"]);
    FAC("3.5", RV, "2x^3+3x^2-89x+120", "(x-5)(2x-3)(x+8)", 3, ["x − 5 is a factor: 5 | 2, 3, −89, 120 → 2, 13, −24 | 0."]);
    FAC("3.5", RV, "x^3+7x^2+34x+66", "(x+3)(x^2+4x+22)", 2, ["−3 is a zero: −3 | 1, 7, 34, 66 → 1, 4, 22 | 0."]);
    CH("3.5", RV, "x³ + 7x² + 34x + 66 = (x + 3)(x² + 4x + 22). What are the other two roots?", ["−2 ± 3i√2", "−2 ± 3√2", "−4 ± 3i√2", "2 ± 3i√2"], ["x = (−4 ± √(16 − 88))/2 = (−4 ± 6i√2)/2."]);
    NUM("3.5", H5, "y = (x − 4)(2x + 1)(x + 5). What is the y-intercept?", -20, ["(−4)(1)(5) = −20."], {l:"y ="});
    NUM("3.5", H5, "y = (x + 3)(x − 2)². What is the y-intercept?", 12, ["(3)(4) = 12."], {l:"y ="});
    FAC("3.5", FN, "2x^4-3x^3-28x^2-33x-10", "(x-5)(x+2)(2x+1)(x+1)", 4, ["5 and −2 are zeros: two synthetic divisions leave 2x² + 3x + 1."]);
    FAC("3.5", FN, "3x^4-11x^3-16x^2+44x+16", "(x-2)(x-4)(3x+1)(x+2)", 4, ["2 and 4 are zeros: two synthetic divisions leave 3x² + 7x + 2."]);

    /* ===== 3.6 Rational Roots Theorem ===== */
    const N6 = "3.6 Notes", H6 = "3.6 HW";
    CH("3.6", AW, "List all possible rational roots of f(x) = 4x³ − 8x² + x − 6.", ["±1, 2, 3, 6, 1/2, 3/2, 1/4, 3/4", "±1, 2, 3, 6", "±1, 2, 4, 1/2, 1/3, 1/6", "±1, 2, 3, 6, 1/2, 1/4"], ["h divides 6: 1, 2, 3, 6. k divides 4: 1, 2, 4.", "Every h/k, reduced."]);
    CH("3.6", FN, "List all possible rational roots of f(x) = 2x⁴ − 3x³ − 28x² − 33x − 10.", ["±1, 2, 5, 10, 1/2, 5/2", "±1, 2, 5, 10", "±1, 2, 1/2, 1/5, 1/10", "±1, 2, 5, 10, 1/2, 1/5"], ["h divides 10, k divides 2."]);
    CH("3.6", FN, "List all possible rational roots of g(x) = 3x⁵ − 2x⁴ + 8x² − 6x + 12.", ["±1, 2, 3, 4, 6, 12, 1/3, 2/3, 4/3", "±1, 2, 3, 4, 6, 12", "±1, 3, 1/2, 1/4, 1/12", "±1, 2, 3, 4, 6, 12, 1/3, 1/2"], ["h divides 12, k divides 3.", "3/3, 6/3 and 12/3 reduce to numbers already listed."]);
    CH("3.6", N6, "List all possible rational roots of y = −x⁵ + 22x³ − 20x² − 21x + 20.", ["±1, 2, 4, 5, 10, 20", "±1, 2, 4, 5, 10, 20, 1/2", "±1, 20", "±1, 2, 5, 10"], ["LC −1: k = 1. Factors of 20."]);
    CH("3.6", N6, "In the Rational Roots Theorem, a root h/k must have…", ["h a factor of the constant term and k a factor of the leading coefficient", "h a factor of the leading coefficient and k a factor of the constant", "h + k equal to the degree", "h and k both factors of the constant"], ["Constant on top, leading coefficient on the bottom."]);
    SET("3.6", N6, "Which values of x are roots of f(x) = 2x⁴ − 9x³ + 9x² + x − 3? (Use a calculator; list each once.)", ["-1/2", "1", "3"], "2x^4-9x^3+9x^2+x-3", ["The graph crosses at −1/2 and 3 and bounces at 1.", "f(x) = (2x + 1)(x − 1)²(x − 3)."]);
    SET("3.6", N6, "Which values of x are roots of f(x) = |x + 2| − x²?", ["-1", "2"], "abs(x+2)-x^2", ["f(−1) = 1 − 1 = 0. f(2) = 4 − 4 = 0."]);
    SET("3.6", H6, "Find the real roots of y = x⁵ + 5x⁴ + 10x³ + 8x² − 8x − 16.", ["-2", "1"], "x^5+5x^4+10x^3+8x^2-8x-16", ["A calculator shows intercepts at −2 and 1."]);
    SET("3.6", H6, "Find the real roots of y = −x⁴ − x³ + 21x² + 41x + 20.", ["-4", "-1", "5"], "-x^4-x^3+21x^2+41x+20", ["The graph crosses at −4 and 5 and bounces at −1."]);
    SET("3.6", H6, "Solve |x + 7| + 5x = 0.", ["-7/6"], "abs(x+7)+5x", ["x + 7 + 5x = 0 → x = −7/6 (check: x + 7 > 0 ✓).", "−(x + 7) + 5x = 0 → x = 7/4, but that needs x < −7: rejected."]);
    FAC("3.6", N6, "-x^5+22x^3-20x^2-21x+20", "-(x+5)(x+1)(x-1)^2(x-4)", 4, ["Test the candidates: −5, −1, 1 (twice) and 4 all give 0.", "The LC is −1, so put a − in front."]);
    FAC("3.6", N6, "3x^4+4x^3-27x^2-16x+60", "(x-2)(x+2)(3x-5)(x+3)", 4, ["2 | 3, 4, −27, −16, 60 → 3, 10, −7, −30 | 0.", "−2 | 3, 10, −7, −30 → 3, 4, −15 | 0.", "3x² + 4x − 15 = (3x − 5)(x + 3)."]);
    FAC("3.6", N6, "x^4+x^3-10x^2-7x+3", "(x+1)(x-3)(x^2+3x-1)", 3, ["−1 and 3 work, leaving x² + 3x − 1 (doesn't factor)."]);
    SET("3.6", N6, "Find all real roots of y = x⁴ + x³ − 10x² − 7x + 3.", ["-1", "3", "(-3+sqrt(13))/2", "(-3-sqrt(13))/2"], "x^4+x^3-10x^2-7x+3", ["(x + 1)(x − 3)(x² + 3x − 1).", "x = (−3 ± √(9 + 4))/2."]);
    FAC("3.6", N6, "2x^4+13x^3+9x^2-40x+16", "(x-1)(x+4)^2(2x-1)", 3, ["1 | 2, 13, 9, −40, 16 → 2, 15, 24, −16 | 0.", "−4 | 2, 15, 24, −16 → 2, 7, −4 | 0.", "2x² + 7x − 4 = (2x − 1)(x + 4)."]);
    FAC("3.6", H6, "x^4-15x^2-10x+24", "(x-1)(x+2)(x-4)(x+3)", 4, ["1 and −2 work, leaving x² − x − 12."]);
    FAC("3.6", H6, "x^4-5x^3-7x^2+29x+30", "(x+1)(x+2)(x-3)(x-5)", 4, ["−1 and −2 work, leaving x² − 8x + 15."]);
    FAC("3.6", H6, "3x^4-4x^3-52x^2+64x+64", "(x-2)(x-4)(3x+2)(x+4)", 4, ["2 and 4 work, leaving 3x² + 14x + 8."]);
    FAC("3.6", H6, "x^4+5x^3-x^2-23x-6", "(x-2)(x+3)(x^2+4x+1)", 3, ["2 and −3 work, leaving x² + 4x + 1."]);
    SET("3.6", H6, "Find all real roots of y = x⁴ + 5x³ − x² − 23x − 6.", ["2", "-3", "-2+sqrt(3)", "-2-sqrt(3)"], "x^4+5x^3-x^2-23x-6", ["(x − 2)(x + 3)(x² + 4x + 1).", "x = (−4 ± √12)/2 = −2 ± √3."]);
    FAC("3.6", RV, "3x^4-16x^3+3x^2+46x+24", "(x+1)(x-4)(3x+2)(x-3)", 4, ["−1 and 4 work, leaving 3x² − 7x − 6 = (3x + 2)(x − 3)."]);
    FAC("3.6", RV, "2x^4+13x^3-25x^2-117x+63", "(x+3)(x-3)(2x-1)(x+7)", 4, ["3 and −3 work, leaving 2x² + 13x − 7."]);
    FAC("3.6", AW, "x^4-3x^3+x^2+12x-20", "(x-2)(x+2)(x^2-3x+5)", 3, ["2 and −2 work, leaving x² − 3x + 5."]);
    CH("3.6", AW, "x⁴ − 3x³ + x² + 12x − 20 = (x − 2)(x + 2)(x² − 3x + 5). What are its imaginary roots?", ["(3 ± i√11)/2", "(−3 ± i√11)/2", "3 ± i√11", "(3 ± √11)/2"], ["x = (3 ± √(9 − 20))/2."]);
    SET("3.6", AW, "Which of −16, −8, −6, −4, −3, −2, −1, 1, 2, 3, 4, 6, 8, 16 are roots of x⁴ − x³ − 46x² + 184x − 192?", ["-8", "2", "3", "4"], "x^4-x^3-46x^2+184x-192", ["The graph crosses at −8, 2, 3 and 4.", "f(x) = (x + 8)(x − 2)(x − 3)(x − 4)."]);

    /* ===== 3.7 Complex conjugates ===== */
    const N7 = "3.7 Notes", H7 = "3.7 HW";
    NUM("3.7", N7, "Expand (1 − 4i)(1 + 4i).", 17, ["1 + 4i − 4i − 16i² = 1 + 16."]);
    X("3.7", N7, "Expand (x − 7i)(x + 7i).", "x^2+49", ["x² − 49i² = x² + 49."], {combine:true});
    X("3.7", N7, "Expand (x − (1 − 5i))(x − (1 + 5i)).", "x^2-2x+26", ["((x − 1) + 5i)((x − 1) − 5i) = (x − 1)² − 25i².", "x² − 2x + 1 + 25."], {combine:true});
    X("3.7", H7, "Expand (x − (−3 + i))(x − (−3 − i)).", "x^2+6x+10", ["((x + 3) − i)((x + 3) + i) = (x + 3)² − i²."], {combine:true});
    X("3.7", H7, "Expand (x − (7 + i))(x − (7 − i)).", "x^2-14x+50", ["(x − 7)² − i² = x² − 14x + 49 + 1."], {combine:true});
    CH("3.7", N7, "A polynomial with real coefficients has 2 − 5i as a root. Which other number must be a root?", ["2 + 5i", "−2 + 5i", "−2 − 5i", "5 − 2i"], ["Complex roots come in conjugate pairs: flip the sign of the imaginary part."]);
    CH("3.7", N7, "Find all roots of f(x) = x³ − 3x² + 4x − 12 if 2i is a root.", ["±2i, 3", "2i, 3", "±2i, −3", "±2, 3"], ["(x − 2i)(x + 2i) = x² + 4.", "(x³ − 3x² + 4x − 12) ÷ (x² + 4) = x − 3."]);
    CH("3.7", N7, "Find all roots of f(x) = x³ − 8x² + 22x − 20 if 3 + i is a root.", ["3 ± i, 2", "3 ± i, −2", "−3 ± i, 2", "3 + i, 2"], ["(x − 3)² − i² = x² − 6x + 10.", "Divide: x − 2."]);
    CH("3.7", AW, "Find all roots of f(x) = 2x³ + 3x² + 50x + 75 if 5i is a root.", ["±5i, −3/2", "±5i, 3/2", "5i, −3/2", "±5, −3/2"], ["(x² + 25)(2x + 3)."]);
    CH("3.7", H7, "Find all roots of f(x) = 4x³ + 23x² + 34x − 10 if −3 + i is a root.", ["−3 ± i, 1/4", "−3 ± i, −1/4", "3 ± i, 1/4", "−3 ± i, 4"], ["(x + 3)² − i² = x² + 6x + 10.", "Divide: 4x − 1."]);
    CH("3.7", H7, "Find all roots of f(x) = x⁴ + 3x³ + 10x² + 6x − 20 if −1 − 3i is a root.", ["−1 ± 3i, −2, 1", "−1 ± 3i, 2, −1", "1 ± 3i, −2, 1", "−1 ± 3i, −2"], ["(x + 1)² − 9i² = x² + 2x + 10.", "Divide: x² + x − 2 = (x + 2)(x − 1)."]);
    CH("3.7", AW, "Find all roots of f(x) = x⁴ − 6x³ + 24x² − 96x + 128 if 4i is a root.", ["±4i, 2, 4", "±4i, −2, −4", "4i, 2, 4", "±4, 2, 4"], ["x² + 16, then divide: x² − 6x + 8 = (x − 2)(x − 4)."]);
    CH("3.7", FN, "Find all roots of q(x) = x⁴ − 12x³ + 54x² − 108x + 80 if 3 + i is a root.", ["3 ± i, 2, 4", "3 ± i, −2, −4", "−3 ± i, 2, 4", "3 ± i, 1, 8"], ["x² − 6x + 10, then divide: x² − 6x + 8."]);
    CH("3.7", FN, "Find all roots of g(x) = x⁴ − 7x³ + 7x² + 33x − 34 if 4 − i is a root.", ["4 ± i, −2, 1", "4 ± i, 2, −1", "−4 ± i, −2, 1", "4 ± i, 17"], ["(x − 4)² − i² = x² − 8x + 17.", "Divide: x² + x − 2 = (x + 2)(x − 1)."]);
    CH("3.7", RV, "Find all roots of f(x) = x⁴ − 9x³ − 16x² + 194x + 200 if 7 + i is a root.", ["7 ± i, −1, −4", "7 ± i, 1, 4", "−7 ± i, −1, −4", "7 ± i, −2, −2"], ["(x − 7)² − i² = x² − 14x + 50.", "Divide: x² + 5x + 4 = (x + 1)(x + 4)."]);
    FAC("3.7", FN, "x^4-12x^3+54x^2-108x+80", "(x^2-6x+10)(x-2)(x-4)", 3, ["3 ± i gives the factor x² − 6x + 10. Divide to get x² − 6x + 8."]);
    FAC("3.7", FN, "x^4-7x^3+7x^2+33x-34", "(x^2-8x+17)(x+2)(x-1)", 3, ["4 ± i gives x² − 8x + 17. Divide to get x² + x − 2."]);

    /* ===== 3.8 Inequalities ===== */
    const N8 = "3.8 Notes", H8 = "3.8 HW";
    const SIGN = (src, f, x, pos, steps) => CH("3.8", src, `Is ${f} positive or negative at x = ${x}?`, pos ? ["Positive", "Negative"] : ["Negative", "Positive"], steps);
    SIGN(N8, "f(x) = (x + 1)(x + 4)", "−2", false, ["(−)(+) = −."]);
    SIGN(N8, "f(x) = (x + 1)(x + 4)", "−5", true, ["(−)(−) = +."]);
    SIGN(N8, "f(x) = x(3x − 1)(x + 2)²", "−1", true, ["(−)(−)(+) = +."]);
    SIGN(N8, "f(x) = eˣ − 7x − 9√x", "3", false, ["e³ ≈ 20.1; 20.1 − 21 − 15.6 < 0."]);
    SIGN(N8, "f(x) = eˣ − 7x − 9√x", "5", true, ["e⁵ ≈ 148; 148 − 35 − 20.1 > 0."]);
    SIGN(N8, "f(x) = |x − 5| − x³ + 4π", "4.5", false, ["0.5 − 91.1 + 12.6 < 0."]);
    SIGN(H8, "g(x) = (x + 3)(x − 2)²/(x + 1)²", "−5", false, ["(−2)(49)/(16): the x + 3 factor is negative, and the squares are positive.", "(The HW key marks this +, but x + 3 = −2 there.)"]);
    SIGN(H8, "g(x) = (x + 3)(x − 2)²/(x + 1)²", "−1/2", true, ["(+)(+)/(+)."]);
    SIGN(H8, "f(x) = x(x + 7)(x − 1)³", "1/2", false, ["(+)(+)(−)³ = −."]);
    SIGN(H8, "f(x) = x(x + 7)(x − 1)³", "−3", true, ["(−)(+)(−) = +."]);
    SIGN(RV, "g(x) = |x² − 3x − 4| + 3(x − 1)³", "−1/3", false, ["|−2.89| + 3(−4/3)³ = 2.89 − 7.11 < 0."]);
    const INEQ = (src, text, opts, steps) => CH("3.8", src, `Solve ${text}.`, opts, steps);
    INEQ(N8, "3x³ + 7x² − 6x ≤ 0", ["(−∞, −3] ∪ [0, 2/3]", "[−3, 0] ∪ [2/3, ∞)", "(−∞, −3) ∪ (0, 2/3)", "[−3, 2/3]"], ["x(3x − 2)(x + 3) ≤ 0. Signs: −, +, −, +."]);
    INEQ(N8, "(x − 3)(x − 4)/((x − 5)(x − 6)) ≤ 0", ["[3, 4] ∪ (5, 6)", "[3, 4] ∪ [5, 6]", "(3, 4) ∪ (5, 6)", "(−∞, 3] ∪ [4, 5) ∪ (6, ∞)"], ["Signs: +, −, +, −, +.", "5 and 6 make the bottom 0, so they're always open."]);
    INEQ(N8, "(x² − 3x + 2)/(x² − 16) < 0", ["(−4, 1) ∪ (2, 4)", "[−4, 1] ∪ [2, 4]", "(−∞, −4) ∪ (1, 2) ∪ (4, ∞)", "(1, 2)"], ["(x − 2)(x − 1)/((x + 4)(x − 4)). Signs: +, −, +, −, +."]);
    INEQ(N8, "3x⁴ + 6x³ − 12x² − 24x > 0", ["(−∞, −2) ∪ (−2, 0) ∪ (2, ∞)", "(−∞, 0) ∪ (2, ∞)", "(−2, 0) ∪ (2, ∞)", "(0, 2)"], ["3x(x + 2)²(x − 2) > 0.", "The squared factor doesn't change sign, but x = −2 gives 0, which isn't > 0."]);
    INEQ(H8, "(x − 1)(x − 2)(x − 4) > 0", ["(1, 2) ∪ (4, ∞)", "(−∞, 1) ∪ (2, 4)", "[1, 2] ∪ [4, ∞)", "(4, ∞)"], ["Signs: −, +, −, +."]);
    INEQ(H8, "x² − 2x − 15 ≤ 0", ["[−3, 5]", "(−3, 5)", "(−∞, −3] ∪ [5, ∞)", "[−5, 3]"], ["(x − 5)(x + 3) ≤ 0."]);
    INEQ(H8, "b⁴ − 16 < 0", ["(−2, 2)", "[−2, 2]", "(−∞, −2) ∪ (2, ∞)", "(−4, 4)"], ["(b + 2)(b − 2)(b² + 4) < 0. b² + 4 is always positive."]);
    INEQ(H8, "x⁴ + 36 ≤ 13x²", ["[−3, −2] ∪ [2, 3]", "[−3, 3]", "(−3, −2) ∪ (2, 3)", "(−∞, −3] ∪ [−2, 2] ∪ [3, ∞)"], ["x⁴ − 13x² + 36 ≤ 0 → (x + 2)(x − 2)(x + 3)(x − 3) ≤ 0."]);
    INEQ(H8, "(n² + 4n + 4)/(n² + 4n) ≥ 0", ["(−∞, −4) ∪ {−2} ∪ (0, ∞)", "(−∞, −4) ∪ (0, ∞)", "(−4, 0)", "(−∞, −4] ∪ [0, ∞)"], ["(n + 2)²/(n(n + 4)). Signs: +, −, −, +.", "At n = −2 the top is 0 and the bottom isn't, so 0 ≥ 0 holds there too."]);
    INEQ(AW, "(x − 1)(x + 2)(x + 3) > 0", ["(−3, −2) ∪ (1, ∞)", "(−∞, −3) ∪ (−2, 1)", "(1, ∞)", "[−3, −2] ∪ [1, ∞)"], ["Signs: −, +, −, +."]);
    INEQ(RV, "(x² + 3x − 10)/(x² + 2x) ≤ 0", ["[−5, −2) ∪ (0, 2]", "[−5, −2] ∪ [0, 2]", "(−5, −2) ∪ (0, 2)", "(−∞, −5] ∪ (−2, 0) ∪ [2, ∞)"], ["(x + 5)(x − 2)/(x(x + 2)). −2 and 0 are excluded: open."]);
    INEQ(FN, "−2(x + 4)(x + 1)²(x − 3) ≤ 0", ["(−∞, −4] ∪ {−1} ∪ [3, ∞)", "(−∞, −4] ∪ [3, ∞)", "[−4, 3]", "[−4, −1] ∪ [3, ∞)"], ["Signs: −, +, +, −. x = −1 makes it 0, so it's included alone."]);
    INEQ(FN, "(x + 5)(x + 2)(x − 4)² > 0", ["(−∞, −5) ∪ (−2, 4) ∪ (4, ∞)", "(−∞, −5) ∪ (−2, ∞)", "(−5, −2)", "(−∞, −5] ∪ [−2, ∞)"], ["Signs: +, −, +, +. x = 4 gives 0, which isn't > 0."]);

  }
});
})();
