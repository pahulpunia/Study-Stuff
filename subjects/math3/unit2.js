/* Honors Math 3 · Unit 2: Absolute Value, Quadratics, Cubes & Composition
   Sources: 2.1–2.4 Notes, Unit 2 Review, Unit 2 Around the World, U2 AP Calc Prep extension, Fall Final Review.
   Fixes to the class keys: 3x² + x − 10 factors as (3x − 5)(x + 2); 7x² − 8x + 4 = 0 has complex roots
   (the discriminant is −48); (f − h)(4) = 16 for f = x² + 3x − 10, h = √x; the Around the World interval
   is (−8, −5] ∪ [−3, 0). Solutions are checked by tools/verify.js (f.zero / f.orig). */
(() => {
Study.addUnit("math3", {
  id: "u2",
  name: "Unit 2: Abs. Value, Quadratics & Cubes",
  short: "Unit 2",
  sections: [
    {id:"2.1", name:"2.1 Absolute Value Equations & Inequalities"},
    {id:"2.1.2", name:"2.1 Composite Functions"},
    {id:"2.2", name:"2.2 Factoring & Solving Quadratics"},
    {id:"2.2.2", name:"2.2 Imaginary Numbers & |Quadratic| Equations"},
    {id:"2.3", name:"2.3 Sums & Differences of Cubes"},
    {id:"2.4", name:"2.4 Graphing Calculator"}
  ],

  notes: {
    "2.1": [
      {sum:["|x| is the distance from 0, so |x| = 2 means x = 2 or x = −2.", "Isolate the absolute value first: |stuff| = #.", "Positive # → 2 solutions. Zero → 1 solution. Negative # → no solution (∅).", "Less than → AND (between). Greater than → OR (outside). Flip the inequality when multiplying or dividing by a negative."]},
      {steps:["**Isolate** the absolute value: |f(x)| = #.", "**Count** the solutions from the sign of #.", "**Split:** f(x) = # and −f(x) = # (one equation if # is 0).", "**Solve** each."]},
      {ex:{q:"Solve 6 − 2|⅔x + 6| = −10.", a:["−2|⅔x + 6| = −16 → |⅔x + 6| = 8.", "⅔x + 6 = 8 → x = 3.", "−(⅔x + 6) = 8 → ⅔x = −14 → x = −21."]}},
      {table:{head:["Inequality (c > 0)", "Becomes", "Graph"], rows:[["|x| < c or ≤ c", "x < c AND −x < c (between −c and c)", "one segment"], ["|x| > c or ≥ c", "x > c OR −x > c (outside)", "two rays"]]}},
      {table:{head:["If c < 0", "Answer"], rows:[["|x| < c or ≤ c", "no solution (a distance can't be negative)"], ["|x| > c or ≥ c", "always true: all real numbers"]]}},
      {ex:{q:"Solve 4 ≤ 2|x + 1| < 12.", a:["Divide by 2: 2 ≤ |x + 1| < 6.", "Positive side: 2 ≤ x + 1 < 6 → 1 ≤ x < 5.", "Negative side: 2 ≤ −(x + 1) < 6 → −7 < x ≤ −3.", "(−7, −3] ∪ [1, 5)."]}},
      {warn:"Isolate first. In −3|x − 1| ≤ 3, dividing by −3 flips it: |x − 1| ≥ −1, which is always true."},
      {check:[{q:"How many solutions does |x − 1| + 2 = 2 have?", a:"One: |x − 1| = 0 → x = 1."}, {q:"Solve |x + 6| − 2 < −10.", a:"|x + 6| < −8: no solution."}]}
    ],
    "2.1.2": [
      {sum:["(g ∘ f)(x) = g(f(x)): put f(x) in for every x in g.", "f(x) is the inside function; g is the outside.", "Composition isn't commutative: f(g(x)) usually isn't g(f(x)).", "(f · g)(x) means multiply, which is different from (f ∘ g)(x)."]},
      {ex:{q:"f(x) = x² and g(x) = x − 3. Find f(g(x)).", a:["Replace the x in f with x − 3.", "f(g(x)) = (x − 3)²."]}},
      {ex:{q:"f(x) = |3x| and g(x) = x + 2. Solve (f ∘ g)(x) = 12.", a:["f(g(x)) = |3(x + 2)| = 12.", "3(x + 2) = 12 → x = 2. −3(x + 2) = 12 → x = −6."]}},
      {check:[{q:"f(x) = x + 2, g(x) = −2|x − 5| + 1. What is f(g(x))?", a:"−2|x − 5| + 3."}]}
    ],
    "2.2": [
      {sum:["Factor: GCF first, then difference of squares (a² − b² = (a + b)(a − b)), then trinomials.", "Solve by factoring: set = 0, factor, set each factor = 0.", "Solve with square roots: isolate the square, then take ± the square root.", "Quadratic formula: x = (−b ± √(b² − 4ac)) / (2a), after setting the equation to 0."]},
      {ex:{q:"Solve 3x² + 25x = 18.", a:["3x² + 25x − 18 = 0.", "(3x − 2)(x + 9) = 0.", "x = 2/3 or x = −9."]}},
      {ex:{q:"Solve 3(x − 1)² + 4 = 13.", a:["3(x − 1)² = 9 → (x − 1)² = 3.", "|x − 1| = √3 → x − 1 = ±√3.", "x = 1 ± √3."]}},
      {ex:{q:"Simplify √(x² + 8x + 16) for x < −4.", a:["√((x + 4)²) = |x + 4|.", "For x < −4, x + 4 is negative: −(x + 4) = −x − 4."]}},
      {p:"Know the perfect squares to 100, and simplify roots by pulling out a square factor: √12 = √(4 · 3) = 2√3, √75 = 5√3."},
      {warn:"Divide out a common factor, never a variable: 8x² = 16x becomes 8x(x − 2) = 0, so x = 0 is a solution too."},
      {check:[{q:"Factor 3x² + x − 10.", a:"(3x − 5)(x + 2)."}, {q:"Solve 8x² + 2x = 3.", a:"(2x − 1)(4x + 3) = 0 → x = 1/2, −3/4."}]}
    ],
    "2.2.2": [
      {sum:["i = √(−1), so i² = −1. √(−12) = √(4 · 3) · i = 2i√3.", "A negative under the square root in the quadratic formula means two complex (imaginary) solutions.", "To solve |quadratic| = #, split into quadratic = # and quadratic = −#, then solve both."]},
      {ex:{q:"Simplify (6 ± √(−20)) / 2.", a:["√(−20) = 2i√5.", "(6 ± 2i√5)/2 = 3 ± i√5."]}},
      {ex:{q:"Solve |x² − 2x − 15| = 9.", a:["x² − 2x − 15 = 9 → x² − 2x − 24 = 0 → x = 6, −4.", "x² − 2x − 15 = −9 → x² − 2x − 6 = 0 → x = 1 ± √7.", "Four real solutions (the graph crosses y = 9 four times)."]}},
      {ex:{q:"Solve |x² + 2x − 3| = 5.", a:["x² + 2x − 8 = 0 → x = −4, 2.", "x² + 2x + 2 = 0 → x = −1 ± i: not real.", "Real solutions: −4 and 2."]}},
      {tip:"To graph y = |x² − 16|, graph the parabola, then flip the part below the x-axis up. The vertex (0, −16) becomes a peak at (0, 16)."},
      {check:[{q:"Simplify 4 ± √(−12).", a:"4 ± 2i√3."}]}
    ],
    "2.3": [
      {sum:["a³ + b³ = (a + b)(a² − ab + b²). a³ − b³ = (a − b)(a² + ab + b²).", "SOAP: Same sign, Opposite sign, Always Positive.", "Memorize the cubes: 1, 8, 27, 64, 125, 216, 343, 512, 729, 1000.", "The trinomial factor never factors further; it gives 2 imaginary roots (use the quadratic formula)."]},
      {ex:{q:"Factor x³ − 1000.", a:["(x)³ − (10)³.", "(x − 10)(x² + 10x + 100)."]}},
      {ex:{q:"Find all zeros of x⁴ + 27x = 0.", a:["x(x³ + 27) = x(x + 3)(x² − 3x + 9) = 0.", "Real: x = 0, −3.", "x² − 3x + 9 = 0 → x = (3 ± √(−27))/2 = (3 ± 3i√3)/2."]}},
      {ex:{q:"Factor 24x³ − 375.", a:["GCF 3: 3(8x³ − 125).", "3(2x − 5)(4x² + 10x + 25)."]}},
      {h:"Adding and subtracting functions"},
      {p:"(f + g)(x) and (f − g)(x) just add or subtract the expressions, then combine like terms. Distribute the minus to every term of g."},
      {ex:{q:"f(x) = 3x² + x⁴ − 5 and g(x) = −x² + x⁴ + 1. Find (f − g)(x).", a:["3x² + x⁴ − 5 + x² − x⁴ − 1.", "4x² − 6."]}},
      {check:[{q:"Factor 27x³ + 1.", a:"(3x + 1)(9x² − 3x + 1)."}]}
    ],
    "2.4": [
      {sum:["f(x) = g(x) on a graph is where the two curves intersect.", "f(x) − g(x) = 0 is where the single graph of f − g crosses the x-axis (its zeros). Both give the same x-values.", "Round to the nearest thousandth: look at the ten-thousandths digit; 5–9 rounds up, 0–4 stays.", "Truncate: just drop everything after the thousandths."]},
      {p:"Group fractions when you type them: (x + 4)/(x − 3), not x + 4/x − 3. For trig, use Zoom → ZTrig and check degree vs. radian mode."},
      {ex:{q:"Solve (x − 2)² − 3 = |(x − 1)² − 4| to the nearest thousandth.", a:["Graph both sides and find the intersection: (−0.30277…, 2.30277…).", "Rounded: x ≈ −0.303. Truncated: −0.302."]}},
      {check:[{q:"Round 12.9165 and truncate it.", a:"Rounded 12.917, truncated 12.916."}]}
    ]
  },

  problems(k){
    const X = (sec, src, text, a, steps, f = {}) => k.ask([sec], src, text, [Object.assign({l:f.l || "Answer", t:"expr", a}, f)], steps);
    const FAC = (sec, src, orig, a, n, steps, f = {}) => X(sec, src, `Factor completely: {{${orig}}}`, a, steps, Object.assign({orig, factor:n}, f));
    const SET = (sec, src, text, a, zero, steps, f = {}) => k.ask([sec], src, text, [Object.assign({l:"x =", t:"set", a, sol:true, ph:"e.g. 3, -2 or none", zero}, f)], steps);
    const NUM = (sec, src, text, a, steps, f = {}) => k.ask([sec], src, text, [Object.assign({l:f.l || "Answer", t:"num", a:String(a)}, f)], steps);
    const CH = (sec, src, text, opts, steps) => k.choice([sec], src, text, opts, opts[0], steps, {shuffle:true});
    const N1 = "2.1 Notes", N2 = "2.2 Notes", N3 = "2.3 Notes", N4 = "2.4 Notes", R = "Unit 2 Review", AW = "Around the World", AP = "AP Calc Prep U2";

    /* ===== 2.1 equations ===== */
    SET("2.1", N1, "Solve 2|x − 1| = 4.", ["3", "-1"], "2abs(x-1)-4", ["|x − 1| = 2.", "x − 1 = 2 → 3. −(x − 1) = 2 → −1."]);
    SET("2.1", N1, "Solve |x − 1| + 2 = 2.", ["1"], "abs(x-1)", ["|x − 1| = 0, so there's one solution: x = 1."]);
    SET("2.1", N1, "Solve 6 − 2|⅔x + 6| = −10.", ["3", "-21"], "6-2abs(2/3x+6)+10", ["|⅔x + 6| = 8.", "⅔x + 6 = 8 → 3. ⅔x + 6 = −8 → −21."]);
    SET("2.1", R, "Solve 3|x + 1| = 6.", ["1", "-3"], "3abs(x+1)-6", ["|x + 1| = 2 → x = 1 or −3."]);
    SET("2.1", R, "f(x) = |x| and g(x) = 3x + 2. Solve f(g(x)) + 1 = 12.", ["3", "-13/3"], "abs(3x+2)+1-12", ["|3x + 2| = 11.", "3x + 2 = 11 → 3. 3x + 2 = −11 → −13/3."]);
    SET("2.1", R, "Solve −|x/2 − 5| = 4.", [], "abs(x/2-5)+4", ["|x/2 − 5| = −4. An absolute value can't be negative: none."]);
    SET("2.1", R, "f(x) = 2x − 1 and g(x) = 4|x − 2|. Solve ⅓ · g(f(x)) = 20.", ["9", "-6"], "4/3abs(2x-3)-20", ["g(f(x)) = 4|2x − 1 − 2| = 4|2x − 3|.", "(4/3)|2x − 3| = 20 → |2x − 3| = 15.", "x = 9 or x = −6."]);
    SET("2.1", AP, "Solve ¼|2x − 10| = 4.", ["13", "-3"], "1/4abs(2x-10)-4", ["|2x − 10| = 16.", "2x − 10 = 16 → 13. 2x − 10 = −16 → −3."]);
    SET("2.1", N1, "Solve |5 − 2x| = 9.", ["-2", "7"], "abs(5-2x)-9", ["5 − 2x = 9 → −2. 5 − 2x = −9 → 7."]);
    CH("2.1", N1, "How many solutions does 3|x + 4| + 7 = 7 have?", ["1", "2", "0", "Infinitely many"], ["|x + 4| = 0 → one solution, x = −4."]);
    CH("2.1", N1, "How many solutions does 2|x − 3| + 9 = 5 have?", ["0", "1", "2", "Infinitely many"], ["|x − 3| = −2, a negative distance: ∅."]);
    /* inequalities */
    CH("2.1", N1, "Solve |x + 3| ≤ 2.", ["[−5, −1]", "(−5, −1)", "(−∞, −5] ∪ [−1, ∞)", "[−1, 5]"], ["Less than: AND. −2 ≤ x + 3 ≤ 2 → −5 ≤ x ≤ −1."]);
    CH("2.1", N1, "Solve −3|x − 1| ≤ 3.", ["All real numbers", "No solution", "[0, 2]", "(−∞, 0] ∪ [2, ∞)"], ["Divide by −3 and flip: |x − 1| ≥ −1, always true."]);
    CH("2.1", N1, "Solve |x + 6| − 2 < −10.", ["No solution", "All real numbers", "(−14, 2)", "(−∞, −14) ∪ (2, ∞)"], ["|x + 6| < −8: impossible."]);
    CH("2.1", N1, "f(x) = 2x − 1 and g(x) = |x + 3|. Solve ⅓ · g(f(x)) − 1 < 4.", ["(−17/2, 13/2)", "(−∞, −17/2) ∪ (13/2, ∞)", "[−17/2, 13/2]", "(−13/2, 17/2)"], ["⅓|2x + 2| < 5 → |2x + 2| < 15.", "−15 < 2x + 2 < 15 → −17/2 < x < 13/2."]);
    CH("2.1", N1, "Solve |(2 − x)/3| ≥ 4.", ["(−∞, −10] ∪ [14, ∞)", "[−10, 14]", "(−∞, −14] ∪ [10, ∞)", "(−10, 14)"], ["(2 − x)/3 ≥ 4 → x ≤ −10.", "(2 − x)/3 ≤ −4 → x ≥ 14."]);
    CH("2.1", N1, "Solve 4 ≤ 2|x + 1| < 12.", ["(−7, −3] ∪ [1, 5)", "[−7, −3) ∪ (1, 5]", "[1, 5)", "(−7, 5)"], ["2 ≤ |x + 1| < 6.", "1 ≤ x < 5 or −7 < x ≤ −3."]);
    CH("2.1", N1, "g(x) = ½|x − 2|. Solve 1 < g(x) ≤ 3.", ["[−4, 0) ∪ (4, 8]", "(−4, 0] ∪ [4, 8)", "(0, 4)", "[−4, 8]"], ["2 < |x − 2| ≤ 6.", "4 < x ≤ 8 or −4 ≤ x < 0."]);
    CH("2.1", AW, "Solve |3x + 4| ≥ 49.", ["(−∞, −18] ∪ [15, ∞)", "[−18, 15]", "(−∞, −15] ∪ [18, ∞)", "(−18, 15)"], ["3x + 4 ≥ 49 → x ≥ 15.", "3x + 4 ≤ −49 → x ≤ −18."]);
    CH("2.1", AW, "Solve −2|2x − 4| − 4 < 2.", ["All real numbers", "No solution", "(−∞, 0.5) ∪ (3.5, ∞)", "(0.5, 3.5)"], ["−2|2x − 4| < 6 → |2x − 4| > −3 (flip): always true."]);
    CH("2.1", AW, "Solve −2 < −|x + 4| + 2 ≤ 1.", ["(−8, −5] ∪ [−3, 0)", "[−8, −5) ∪ (−3, 0]", "(−8, 0)", "[−5, −3]"], ["−4 < −|x + 4| ≤ −1 → 1 ≤ |x + 4| < 4.", "1 ≤ x + 4 < 4 → −3 ≤ x < 0.", "−4 < x + 4 ≤ −1 → −8 < x ≤ −5."]);
    CH("2.1", R, "Solve 1 ≤ |x + 3| < 4.", ["(−7, −4] ∪ [−2, 1)", "[−7, −4) ∪ (−2, 1]", "(−7, 1)", "[−4, −2]"], ["1 ≤ x + 3 < 4 → −2 ≤ x < 1.", "−4 < x + 3 ≤ −1 → −7 < x ≤ −4."]);
    CH("2.1", R, "Solve 2 − |3x − 10| ≥ 0.", ["[8/3, 4]", "(−∞, 8/3] ∪ [4, ∞)", "(8/3, 4)", "No solution"], ["|3x − 10| ≤ 2 → 8 ≤ 3x ≤ 12."]);
    CH("2.1", R, "Solve −⅔|x + 4| − 1 < −7.", ["(−∞, −13) ∪ (5, ∞)", "(−13, 5)", "[−13, 5]", "(−∞, −5) ∪ (13, ∞)"], ["−⅔|x + 4| < −6 → |x + 4| > 9 (flip).", "x > 5 or x < −13."]);
    CH("2.1", AP, "Solve 2|3x − 5| + 32 > 28.", ["All real numbers", "No solution", "(1, 7/3)", "(−∞, 1) ∪ (7/3, ∞)"], ["|3x − 5| > −2: always true."]);
    CH("2.1", AP, "Solve ⅕|7x + 3| + 10 < 9.", ["No solution", "All real numbers", "(−8/7, 2/7)", "(−∞, −8/7) ∪ (2/7, ∞)"], ["|7x + 3| < −5: impossible."]);
    CH("2.1", R, "Solve 3|2x/3 − 1| + 4 < −2.", ["No solution", "All real numbers", "(−3/2, 9/2)", "(−∞, −3/2) ∪ (9/2, ∞)"], ["|2x/3 − 1| < −2: impossible."]);

    /* ===== 2.1.2 composition ===== */
    X("2.1.2", N1, "f(x) = (x + 4)² and g(x) = 4x − 3. Find g(f(x)).", "4(x+4)^2-3", ["Put f(x) in for x in g: 4(x + 4)² − 3."], {l:"g(f(x)) ="});
    X("2.1.2", N1, "g(x) = −2|x − 5| + 1 and f(x) = x + 2. Find f(g(x)).", "-2abs(x-5)+3", ["(−2|x − 5| + 1) + 2."], {l:"f(g(x)) ="});
    X("2.1.2", AW, "f(x) = ½|3 − x| + 2 and g(x) = −x + 2. Find f(g(x)).", "1/2abs(x+1)+2", ["½|3 − (−x + 2)| + 2 = ½|x + 1| + 2."], {l:"f(g(x)) ="});
    X("2.1.2", N1, "f(x) = x² and g(x) = x − 3. Find f(g(x)).", "(x-3)^2", ["Replace x in f with x − 3."], {l:"f(g(x)) ="});
    X("2.1.2", R, "f(x) = 3x² and g(x) = x − 4. Find f(g(x)).", "3(x-4)^2", ["3(x − 4)²."], {l:"f(g(x)) ="});
    X("2.1.2", R, "f(x) = 3x² + 7x + 2 and g(x) = 3x + 1. Find (f ∘ g)(x) and multiply it out.", "27x^2+39x+12", ["3(3x + 1)² + 7(3x + 1) + 2.", "27x² + 18x + 3 + 21x + 7 + 2 = 27x² + 39x + 12."], {l:"(f ∘ g)(x) =", combine:true});
    X("2.1.2", R, "f(x) = 2x − 4 and g(x) = −x². Find g(f(x)) and multiply it out.", "-4x^2+16x-16", ["−(2x − 4)² = −(4x² − 16x + 16)."], {l:"g(f(x)) =", combine:true});
    X("2.1.2", R, "f(x) = 2x² and g(x) = 3x + 1. Find (f ∘ g)(a − 1) and multiply it out.", "18a^2-24a+8", ["(f ∘ g)(x) = 2(3x + 1)².", "At a − 1: 2(3a − 2)² = 2(9a² − 12a + 4)."], {l:"Answer", v:["a"], combine:true});
    X("2.1.2", R, "f(x) = x² and g(x) = x + 1. Find (f ∘ g)(a) and multiply it out.", "a^2+2a+1", ["(a + 1)²."], {l:"Answer", v:["a"], combine:true});
    NUM("2.1.2", R, "g(x) = x − 2 and f(x) = x² + 3x − 10. Find (g/f)(0).", "1/5", ["g(0) = −2, f(0) = −10.", "−2/−10 = 1/5."]);
    NUM("2.1.2", R, "g(x) = x − 2 and f(x) = x² + 3x − 10. Find (g · f)(−1).", 36, ["g(−1) = −3, f(−1) = 1 − 3 − 10 = −12.", "(−3)(−12) = 36."]);
    NUM("2.1.2", R, "f(x) = x² + 3x − 10 and h(x) = √x. Find (f − h)(4).", 16, ["f(4) = 16 + 12 − 10 = 18. h(4) = 2.", "18 − 2 = 16."]);
    X("2.1.2", R, "h(x) = 1 − 9x² and g(x) = 3x + 1. Simplify h(x)/g(x).", "1-3x", ["1 − 9x² = (1 − 3x)(1 + 3x).", "Cancel 1 + 3x."], {l:"Answer"});
    X("2.1.2", R, "g(x) = 3x + 1 and f(x) = 3x² + 7x + 2. Simplify (g/f)(x).", "1/(x+2)", ["3x² + 7x + 2 = (3x + 1)(x + 2).", "Cancel 3x + 1."], {l:"Answer", r:[0.5, 4]});
    CH("2.1.2", N1, "Which is true about composition?", ["f(g(x)) and g(f(x)) are usually different", "f(g(x)) always equals g(f(x))", "(f ∘ g)(x) means f(x) · g(x)", "The outside function is evaluated first"], ["Composition isn't commutative, and ∘ isn't multiplication."]);

    /* ===== 2.2 factoring and solving ===== */
    FAC("2.2", N2, "3x^2-18x", "3x(x-6)", 2, ["GCF 3x."]);
    FAC("2.2", N2, "x(x-1)+4(x-1)", "(x-1)(x+4)", 2, ["Common binomial (x − 1)."]);
    FAC("2.2", N2, "25x^2-4", "(5x+2)(5x-2)", 2, ["Difference of squares: (5x)² − 2²."]);
    FAC("2.2", N2, "2x^2+11x+5", "(2x+1)(x+5)", 2, ["Check: 2x² + 10x + x + 5."]);
    FAC("2.2", N2, "3x^2+x-10", "(3x-5)(x+2)", 2, ["Need factors of 3 · (−10) = −30 that add to 1: 6 and −5.", "3x² + 6x − 5x − 10 = (3x − 5)(x + 2)."]);
    FAC("2.2", AP, "6x^2-39x-21", "3(2x+1)(x-7)", 2, ["GCF 3: 3(2x² − 13x − 7).", "3(2x + 1)(x − 7)."]);
    FAC("2.2", AP, "2x^3+13x^2+6x", "x(2x+1)(x+6)", 3, ["GCF x: x(2x² + 13x + 6)."]);
    FAC("2.2", AP, "6x^3-20x^2+6x", "2x(3x-1)(x-3)", 3, ["GCF 2x: 2x(3x² − 10x + 3)."]);
    SET("2.2", N2, "Solve 3x² + 25x = 18.", ["2/3", "-9"], "3x^2+25x-18", ["3x² + 25x − 18 = 0 → (3x − 2)(x + 9) = 0."]);
    SET("2.2", N2, "Solve 8x² + 2x = 3.", ["1/2", "-3/4"], "8x^2+2x-3", ["(2x − 1)(4x + 3) = 0."]);
    SET("2.2", N2, "Solve 8x² = 16x.", ["0", "2"], "8x^2-16x", ["8x(x − 2) = 0. Don't divide by x, or you lose x = 0."]);
    SET("2.2", N2, "Solve (x + 2)(2x − 1) = 3.", ["1", "-5/2"], "(x+2)(2x-1)-3", ["2x² + 3x − 5 = 0 → (x − 1)(2x + 5) = 0."]);
    SET("2.2", R, "Solve 14x = 24 − 3x².", ["4/3", "-6"], "3x^2+14x-24", ["3x² + 14x − 24 = 0 → (3x − 4)(x + 6) = 0."]);
    SET("2.2", R, "Solve 26x + 36 = 6x − x².", ["-2", "-18"], "x^2+20x+36", ["x² + 20x + 36 = 0 → (x + 2)(x + 18) = 0."]);
    SET("2.2", N2, "Solve 3(x − 1)² + 4 = 13.", ["1+sqrt(3)", "1-sqrt(3)"], "3(x-1)^2+4-13", ["(x − 1)² = 3 → x − 1 = ±√3."]);
    SET("2.2", N2, "Solve 3(x + 2)² = 24.", ["-2+2sqrt(2)", "-2-2sqrt(2)"], "3(x+2)^2-24", ["(x + 2)² = 8 → x + 2 = ±2√2."]);
    SET("2.2", N2, "Solve 2 + 4(x + 4)² = 18.", ["-2", "-6"], "2+4(x+4)^2-18", ["(x + 4)² = 4 → x + 4 = ±2."]);
    SET("2.2", R, "Solve 3(x − 2)² + 15 = 90.", ["7", "-3"], "3(x-2)^2+15-90", ["(x − 2)² = 25 → x − 2 = ±5."]);
    SET("2.2", R, "Solve 2(x − 5)² − 6 = 120.", ["5+3sqrt(7)", "5-3sqrt(7)"], "2(x-5)^2-126", ["(x − 5)² = 63 → x = 5 ± √63 = 5 ± 3√7."]);
    SET("2.2", R, "f(x) = x² and g(x) = x + 3. Solve −2 · f(g(x)) + 30 = −212.", ["8", "-14"], "-2(x+3)^2+30+212", ["−2(x + 3)² = −242 → (x + 3)² = 121.", "x + 3 = ±11."]);
    SET("2.2", N2, "Solve x(3x − 11) = −5.", ["(11+sqrt(61))/6", "(11-sqrt(61))/6"], "x(3x-11)+5", ["3x² − 11x + 5 = 0.", "x = (11 ± √(121 − 60))/6 = (11 ± √61)/6."]);
    SET("2.2", N2, "Solve 3x² + 9 = 8 − 7x.", ["(-7+sqrt(37))/6", "(-7-sqrt(37))/6"], "3x^2+7x+1", ["3x² + 7x + 1 = 0.", "x = (−7 ± √(49 − 12))/6."]);
    SET("2.2", N2, "Solve x + 3 = 2x² + 6x.", ["1/2", "-3"], "2x^2+5x-3", ["2x² + 5x − 3 = 0 → (2x − 1)(x + 3) = 0."]);
    SET("2.2", N2, "f(x) = x + 3 and g(x) = x − 1. Solve (f · g)(x) = 9.", ["-1+sqrt(13)", "-1-sqrt(13)"], "(x+3)(x-1)-9", ["(x + 3)(x − 1) = 9 → x² + 2x − 12 = 0.", "x = (−2 ± √52)/2 = −1 ± √13."]);
    X("2.2", N2, "Simplify √(x² + 8x + 16) with no absolute value, if x < −4.", "-x-4", ["√((x + 4)²) = |x + 4|.", "x + 4 < 0, so −(x + 4)."], {r:[-9, -4.5]});
    X("2.2", N2, "Simplify √(x² − 10x + 25) with no absolute value, if x > 5.", "x-5", ["|x − 5| = x − 5 when x > 5."], {r:[5.5, 9]});
    X("2.2", R, "Simplify √(x² − 10x + 25) with no absolute value, if x < 5.", "5-x", ["|x − 5| = −(x − 5) when x < 5."], {r:[0, 4.5]});
    X("2.2", R, "Simplify √(x² + 12x + 36) with no absolute value, if x > −6.", "x+6", ["|x + 6| = x + 6 when x > −6."], {r:[-5.5, 3]});
    X("2.2", AW, "Simplify √(x² − 2x + 1) with no absolute value, if x > 1.", "x-1", ["√((x − 1)²) = |x − 1| = x − 1 for x > 1."], {r:[1.5, 6]});

    /* ===== 2.2.2 imaginary and |quadratic| ===== */
    CH("2.2.2", N2, "Simplify 4 ± √(−12).", ["4 ± 2i√3", "4 ± 2√3", "4 ± 3i√2", "2 ± i√3"], ["√(−12) = √4 · √3 · i = 2i√3."]);
    CH("2.2.2", N2, "Simplify (6 ± √(−20)) / 2.", ["3 ± i√5", "3 ± 2i√5", "6 ± i√5", "3 ± √5"], ["√(−20) = 2i√5; divide each term by 2."]);
    CH("2.2.2", N2, "f(x) = x − 1 and g(x) = x². Solve (g ∘ f)(x) + 2 = −10.", ["1 ± 2i√3", "−1 ± 2i√3", "1 ± 2√3", "No solution at all"], ["(x − 1)² = −12 → x − 1 = ±2i√3."]);
    CH("2.2.2", R, "f(x) = 8x − 4 and g(x) = 7x². Solve f(x) = g(x).", ["(4 ± 2i√3)/7", "(4 ± √3)/7", "(8 ± 4√3)/14", "(−4 ± 2i√3)/7"], ["7x² − 8x + 4 = 0. The discriminant is 64 − 112 = −48.", "x = (8 ± 4i√3)/14 = (4 ± 2i√3)/7."]);
    CH("2.2.2", AW, "Solve 3x³ + 24 = 0 for all x, real or imaginary.", ["−2 and 1 ± i√3", "−2 only", "2 and −1 ± i√3", "−2 and −1 ± i√3"], ["3(x + 2)(x² − 2x + 4) = 0.", "x² − 2x + 4 = 0 → x = (2 ± √(−12))/2 = 1 ± i√3."]);
    CH("2.2.2", AW, "Solve x³ = 343 for all x.", ["7 and (−7 ± 7i√3)/2", "7 only", "±7", "7 and (7 ± 7i√3)/2"], ["(x − 7)(x² + 7x + 49) = 0.", "x = (−7 ± √(−147))/2 = (−7 ± 7i√3)/2."]);
    SET("2.2.2", N2, "Find all real solutions of |x² − 2x − 15| = 9.", ["6", "-4", "1+sqrt(7)", "1-sqrt(7)"], "abs(x^2-2x-15)-9", ["x² − 2x − 24 = 0 → 6, −4.", "x² − 2x − 6 = 0 → 1 ± √7."]);
    SET("2.2.2", N2, "Find all real solutions of |x² + 2x − 3| = 5.", ["-4", "2"], "abs(x^2+2x-3)-5", ["x² + 2x − 8 = 0 → −4, 2.", "x² + 2x + 2 = 0 has only complex roots (−1 ± i)."]);
    SET("2.2.2", AW, "Find all real solutions of |x² + 6x + 8| = 3.", ["-1", "-5"], "abs(x^2+6x+8)-3", ["x² + 6x + 5 = 0 → −1, −5.", "x² + 6x + 11 = 0 → −3 ± i√2 (not real)."]);
    SET("2.2.2", AW, "Find all real solutions of |x² − x − 6| = 6.", ["4", "-3", "0", "1"], "abs(x^2-x-6)-6", ["x² − x − 12 = 0 → 4, −3.", "x² − x = 0 → 0, 1."]);
    SET("2.2.2", R, "Find all real solutions of |x² + 4x − 21| = 24.", ["5", "-9", "-1", "-3"], "abs(x^2+4x-21)-24", ["x² + 4x − 45 = 0 → (x + 9)(x − 5) = 0 → −9, 5.", "x² + 4x + 3 = 0 → (x + 1)(x + 3) = 0 → −1, −3."]);
    SET("2.2.2", R, "Find all real solutions of |x² + 6x − 16| = 24.", ["4", "-10", "-2", "-4"], "abs(x^2+6x-16)-24", ["x² + 6x − 40 = 0 → 4, −10.", "x² + 6x + 8 = 0 → −2, −4."]);
    CH("2.2.2", N2, "In y = |x² − 2x − 8|, where is the peak between the two x-intercepts?", ["(1, 9)", "(1, −9)", "(−1, 9)", "(0, 8)"], ["The parabola's vertex is at x = 1: 1 − 2 − 8 = −9.", "Flipping it up makes a peak at (1, 9)."]);
    CH("2.2.2", N2, "How many times does y = |x² − 2x − 15| cross the line y = 9?", ["4", "2", "3", "0"], ["The flipped vertex peaks at 16, above 9, so the line hits all four sides."]);

    /* ===== 2.3 cubes ===== */
    FAC("2.3", N3, "x^3-1000", "(x-10)(x^2+10x+100)", 2, ["(x)³ − (10)³: same, opposite, always positive."]);
    FAC("2.3", N3, "343x^6y^3+1", "(7x^2y+1)(49x^4y^2-7x^2y+1)", 2, ["(7x²y)³ + 1³."], {v:["x", "y"], r:[0.5, 1.3]});
    FAC("2.3", AP, "2x^3-128", "2(x-4)(x^2+4x+16)", 2, ["GCF 2: 2(x³ − 64)."]);
    FAC("2.3", AP, "27x^3+1", "(3x+1)(9x^2-3x+1)", 2, ["(3x)³ + 1³."]);
    FAC("2.3", AP, "24x^3-375", "3(2x-5)(4x^2+10x+25)", 2, ["GCF 3: 3(8x³ − 125)."]);
    FAC("2.3", N3, "16x^3-2", "2(2x-1)(4x^2+2x+1)", 2, ["GCF 2: 2(8x³ − 1)."]);
    FAC("2.3", N3, "x^3+64", "(x+4)(x^2-4x+16)", 2, ["x³ + 4³."]);
    FAC("2.3", N3, "54x^3+2", "2(3x+1)(9x^2-3x+1)", 2, ["GCF 2: 2(27x³ + 1)."]);
    SET("2.3", N3, "Find the real zeros of x⁴ + 27x = 0.", ["0", "-3"], "x^4+27x", ["x(x + 3)(x² − 3x + 9) = 0.", "The trinomial's roots are imaginary."]);
    CH("2.3", N3, "Find the imaginary zeros of x⁴ + 27x = 0.", ["(3 ± 3i√3)/2", "(−3 ± 3i√3)/2", "3 ± 3i√3", "(3 ± i√3)/2"], ["x² − 3x + 9 = 0 → x = (3 ± √(9 − 36))/2 = (3 ± 3i√3)/2."]);
    SET("2.3", N3, "Find the real zeros of x⁶ − 512 = 0.", ["2sqrt(2)", "-2sqrt(2)"], "x^6-512", ["(x²)³ − 8³ = (x² − 8)(x⁴ + 8x² + 64).", "x² = 8 → x = ±2√2."]);
    SET("2.3", R, "Find the real zeros of x⁵ − x² = 0.", ["0", "1"], "x^5-x^2", ["x²(x³ − 1) = x²(x − 1)(x² + x + 1)."]);
    CH("2.3", R, "Find the imaginary zeros of x⁵ − x² = 0.", ["(−1 ± i√3)/2", "(1 ± i√3)/2", "−1 ± i√3", "±i"], ["x² + x + 1 = 0 → x = (−1 ± √(−3))/2."]);
    X("2.3", N3, "f(x) = 3 − x³ and g(x) = x³ − 5x − 2. Find (f + g)(x).", "-5x+1", ["3 − x³ + x³ − 5x − 2."], {l:"(f + g)(x) =", combine:true});
    X("2.3", N3, "f(x) = 3x² + x⁴ − 5 and g(x) = −x² + x⁴ + 1. Find (f − g)(x).", "4x^2-6", ["3x² + x⁴ − 5 + x² − x⁴ − 1."], {l:"(f − g)(x) =", combine:true});
    X("2.3", R, "f(x) = 2x − 4 and g(x) = −x². Find (f + g)(x).", "-x^2+2x-4", ["2x − 4 − x²."], {l:"(f + g)(x) =", combine:true});
    X("2.3", R, "f(x) = 2x − 4 and g(x) = −x². Find (f − g)(x).", "x^2+2x-4", ["2x − 4 + x²."], {l:"(f − g)(x) =", combine:true});
    X("2.3", R, "f(x) = 2x − 4 and g(x) = −x². Find (f · g)(x).", "-2x^3+4x^2", ["(2x − 4)(−x²)."], {l:"(f · g)(x) =", combine:true});
    X("2.3", AP, "Simplify (12x²y²)/(8x⁶y³) · x³/(4y).", "3/(8xy^2)", ["12x⁵y²/(32x⁶y⁴).", "3/(8xy²)."], {v:["x", "y"], r:[0.6, 2]});
    X("2.3", AP, "Simplify (3x³y²)² / (6x⁴y⁵).", "3x^2/(2y)", ["9x⁶y⁴/(6x⁴y⁵) = 3x²/(2y)."], {v:["x", "y"], r:[0.6, 2]});
    X("2.3", AP, "Simplify (6a³b⁵)⁻³ / (8a⁶b³) ÷ a²/(36b⁷).", "1/(48a^17b^11)", ["(6a³b⁵)⁻³ = 1/(216a⁹b¹⁵).", "1/(216 · 8 a¹⁵b¹⁸) · 36b⁷/a².", "36/(1728 a¹⁷b¹¹) = 1/(48a¹⁷b¹¹)."], {v:["a", "b"], r:[0.9, 1.1]});

    /* ===== 2.4 calculator ===== */
    CH("2.4", N4, "What does f(x) = g(x) represent on a graph?", ["The x-values where the two graphs intersect", "The x-intercepts of f", "The y-intercept of g", "Where f is above g"], ["Equal y-values at the same x means the curves meet."]);
    CH("2.4", N4, "What does f(x) − g(x) = 0 represent on a graph?", ["The zeros of the graph of f − g", "The y-intercept of f − g", "Where f and g are both 0", "The vertex of f − g"], ["They're the same x-values as the intersections of f and g."]);
    CH("2.4", N4, "Round 2.30277 to the nearest thousandth, and truncate it.", ["Rounded 2.303, truncated 2.302", "Rounded 2.302, truncated 2.303", "Both 2.303", "Both 2.302"], ["The ten-thousandths digit is 7: round up. Truncating drops it."]);
    CH("2.4", N4, "How should (x + 4)/(x − 3) be typed into a calculator?", ["(x + 4)/(x − 3)", "x + 4/x − 3", "(x + 4)/x − 3", "x + 4/(x − 3)"], ["Group the whole top and the whole bottom."]);
    NUM("2.4", N4, "Solve (x − 2)² − 3 = |(x − 1)² − 4| with a calculator. Give x to the nearest thousandth.", "-0.303", ["Intersection at about (−0.30278, 2.30278)."], {dec:3, l:"x ≈"});
    NUM("2.4", N4, "2eˣ − π = −|x + 5| + 20 has a positive solution. Give it to the nearest thousandth.", "2.083", ["Intersection at about (2.0831, 12.917)."], {dec:3, l:"x ≈"});
    NUM("2.4", N4, "2eˣ − π = −|x + 5| + 20 has a negative solution. Give it to the nearest thousandth.", "-28.142", ["About x = −28.1416 (where 2eˣ is nearly 0)."], {dec:3, l:"x ≈"});
    NUM("2.4", N4, "Solve sin x = 2cos x for 0° ≤ x < 180°, in degrees, to the nearest thousandth.", "63.435", ["tan x = 2 → x = tan⁻¹(2) ≈ 63.435° (degree mode). The other solution is 243.435°."], {dec:3, l:"x ≈"});
    NUM("2.4", R, "Solve 3^(x − 4) = ½x + π. Give the positive solution to the nearest thousandth.", "5.624", ["Intersections near (−6.283, 0) and (5.624, 5.954)."], {dec:3, l:"x ≈"});
    NUM("2.4", R, "Solve eˣ = 4 − x². Give the positive solution to the nearest thousandth.", "1.058", ["Intersections near x = −1.965 and x = 1.058."], {dec:3, l:"x ≈"});
    NUM("2.4", R, "Solve 4ˣ = ½x³ + 3x² − x + 2. Give the negative solution to the nearest thousandth.", "-6.409", ["Intersections near x = −6.409 and x = 2."], {dec:3, l:"x ≈"});
    NUM("2.4", AW, "Solve eˣ − 2x = x³ − 2x + 3. Give the negative solution to the nearest thousandth.", "-1.402", ["It simplifies to eˣ = x³ + 3: x ≈ −1.402 and 4.623."], {dec:3, l:"x ≈"});
    NUM("2.4", AW, "Solve 3^(x − 4) = −2x² + 2x + 12. Give the positive solution to the nearest thousandth.", "2.968", ["Intersections near x = −2.000 and x = 2.968."], {dec:3, l:"x ≈"});

    /* ===== Fall Final Review ===== */
    const FR = "Fall Final Review";
    CH("2.1", FR, "Solve −½|x + 4| + 6 ≥ 10.", ["No solution", "All real numbers", "[−12, 4]", "(−∞, −12] ∪ [4, ∞)"], ["−½|x + 4| ≥ 4 → |x + 4| ≤ −8 (flip): impossible."]);
    CH("2.1", FR, "Solve −2|x + 4| < −10.", ["(−∞, −9) ∪ (1, ∞)", "(−9, 1)", "No solution", "(−∞, −1) ∪ (9, ∞)"], ["|x + 4| > 5 (flip).", "x + 4 > 5 → x > 1. x + 4 < −5 → x < −9."]);
    SET("2.1", FR, "Solve |2x + 5| + 7 = 16.", ["2", "-7"], "abs(2x+5)+7-16", ["|2x + 5| = 9 → 2x + 5 = ±9."]);
    CH("2.1", FR, "Solve 3|x − 1| + 30 ≥ 3.", ["All real numbers", "No solution", "[−8, 10]", "x ≥ 1"], ["|x − 1| ≥ −9: always true."]);
    SET("2.2", FR, "Solve 3x² − x − 3 = 0.", ["(1+sqrt(37))/6", "(1-sqrt(37))/6"], "3x^2-x-3", ["Not factorable: x = (1 ± √(1 + 36))/6."]);
    SET("2.2", FR, "Solve x(3x − 1) = 4.", ["4/3", "-1"], "x(3x-1)-4", ["3x² − x − 4 = 0 → (3x − 4)(x + 1) = 0."]);
    CH("2.2.2", FR, "Solve 2(x + 3)² + 9 = 5.", ["−3 ± i√2", "−3 ± √2", "3 ± i√2", "−3 ± 2i"], ["(x + 3)² = −2 → x + 3 = ±i√2."]);
    SET("2.2", FR, "Solve ½(x − 5)² + 16 = 20.", ["5+2sqrt(2)", "5-2sqrt(2)"], "1/2(x-5)^2+16-20", ["(x − 5)² = 8 → x − 5 = ±2√2."]);
    CH("2.2.2", FR, "Solve 2x² − 6x + 7 = 0.", ["(3 ± i√5)/2", "(3 ± √5)/2", "(6 ± i√5)/4", "(−3 ± i√5)/2"], ["x = (6 ± √(36 − 56))/4 = (6 ± 2i√5)/4."]);
    SET("2.2.2", FR, "Find all real solutions of |x² + 2x − 35| = 36.", ["-1+6sqrt(2)", "-1-6sqrt(2)", "-1"], "abs(x^2+2x-35)-36", ["x² + 2x − 71 = 0 → x = (−2 ± √288)/2 = −1 ± 6√2.", "x² + 2x − 35 = −36 → (x + 1)² = 0 → x = −1."]);
    X("2.3", FR, "f(x) = x² − 4x + 1 and g(x) = x − 2. Find f(x) − g(x).", "x^2-5x+3", ["x² − 4x + 1 − x + 2."], {l:"f(x) − g(x) =", combine:true});
    X("2.1.2", FR, "f(x) = x² − 4x + 1 and g(x) = x − 2. Find (g ∘ f)(x).", "x^2-4x-1", ["(x² − 4x + 1) − 2."], {l:"(g ∘ f)(x) =", combine:true});
    X("2.3", FR, "f(x) = 4x² + x and g(x) = x² − 2x − 3. Find f(x) + g(x).", "5x^2-x-3", ["4x² + x + x² − 2x − 3."], {l:"f(x) + g(x) =", combine:true});
    X("2.1.2", FR, "f(x) = 2x² + 3x and g(x) = x + 1. Find f(g(x)) and multiply it out.", "2x^2+7x+5", ["2(x + 1)² + 3(x + 1) = 2x² + 4x + 2 + 3x + 3."], {l:"f(g(x)) =", combine:true});
  }
});
})();
