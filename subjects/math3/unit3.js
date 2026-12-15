/* Honors Math 3 · Unit 3: Polynomial Functions
   Sources: 3.1–3.4 Notes and the 3.1–3.4 HW keys. Fixes to the class keys: x⁴ − 5x³ + 3x² + 9x factors as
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
    {id:"3.4", name:"3.4 Writing Polynomial Equations"}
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
  }
});
})();
