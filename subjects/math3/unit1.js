/* Honors Math 3 · Unit 1: Parent Functions, Piecewise Functions & Absolute Value
   Sources: 1.1–1.5 Notes, the Unit 1 Review and the Fall Final Review (Units 1–2). The final review key gives
   [2, 18] for ½(x − 4)² on −2 < x ≤ 2, but x = −2 is excluded, so the range is [2, 18). Problems are the class examples plus new ones in the same
   style. Solution keys are checked by tools/verify.js (f.zero: each answer solves the equation; f.orig: the
   key equals the original expression). */
(() => {
Study.addUnit("math3", {
  id: "u1",
  name: "Unit 1: Functions & Piecewise",
  short: "Unit 1",
  sections: [
    {id:"1.1", name:"1.1 Domain, Range, One-to-One & Onto"},
    {id:"1.2", name:"1.2 Parent Functions & Systems of Inequalities"},
    {id:"1.3", name:"1.3 Piecewise Functions & Transformations"},
    {id:"1.4", name:"1.4 Analyzing Functions"},
    {id:"1.5", name:"1.5 Absolute Value as a Piecewise Function"}
  ],

  notes: {
    "1.1": [
      {sum:["Domain: every input (x) the function is defined for.", "Range: the outputs (y) that actually come out.", "Codomain: the outputs that could come out. On a graph it's always ℝ.", "Function: every x has exactly one y (passes the vertical line test)."]},
      {table:{head:["", "Mapping", "Graph"], rows:[["One-to-one (1-1)", "every x has one y AND every y has one x", "passes the vertical AND horizontal line tests"], ["Onto", "range = codomain (every B gets an arrow)", "range = ℝ"]]}},
      {table:{head:["Inequality notation", "Interval notation"], rows:[["<, > (open)", "( ) parentheses"], ["≤, ≥ (closed)", "[ ] brackets"], ["commas join pieces", "∪ joins pieces"]]}},
      {ex:{q:"A = {−1, 0, 2}, B = {4, 6, 8, 1}, with −1 → 8, 0 → 4, 2 → 1. Describe it.", a:["Domain {−1, 0, 2}, range {4, 8, 1}, codomain {4, 6, 8, 1}.", "Function, and 1-1 (no output is used twice).", "Not onto: 6 never comes out, so range ≠ codomain."]}},
      {ex:{q:"y = x² − 6 (a parabola with vertex (0, −6)).", a:["Domain ℝ = (−∞, ∞). Range y ≥ −6 = [−6, ∞).", "Function, but fails the horizontal line test: not 1-1.", "Range isn't ℝ: not onto."]}},
      {warn:"∞ always gets a parenthesis: [−6, ∞), never [−6, ∞]."},
      {check:[{q:"Is y = x³ − 4x one-to-one? Onto?", a:"Not 1-1 (it turns, so a horizontal line hits it 3 times). Onto: its range is ℝ."}]}
    ],
    "1.2": [
      {sum:["Every parent function has a locator point (h, k) and a stretch.", "Graph a system of inequalities: draw each boundary, decide dashed or solid, shade, then the overlap is the solution.", "< or > → dashed (the line isn't included). ≤ or ≥ → solid (it is).", "Less than → shade below. Greater than → shade above."]},
      {table:{head:["Function", "Form", "Locator point", "Stretch"], rows:[
        ["Linear", "y = m(x − h) + k", "(h, k)", "m, the slope"],
        ["Absolute value", "y = m|x − h| + k", "vertex (h, k)", "m, then reflect for the other side"],
        ["Quadratic", "y = a(x − h)² + k", "vertex (h, k)", "a: from the vertex go over 1, 2, 3 and up a·1, a·3, a·5"],
        ["Exponential", "y = a · b^(x − h) + k", "(h, k) is an open circle on the asymptote y = k", "1st point up a, 2nd point up a·b, each over 1"]]}},
      {p:"Watch the signs: in y = 2(x + 1) + 3, h is −1 (it's x − (−1)), so the locator point is (−1, 3)."},
      {ex:{q:"Graph y = −2(x − 2)² + 3.", a:["Vertex (2, 3). a = −2, so it opens down.", "From the vertex: over 1 down 2, over 2 down 8 (the pattern −2 · 1, −2 · 3, −2 · 5 between steps).", "Mirror the points on the other side."]}},
      {ex:{q:"Graph y = 2 · (1/4)^(x − 1) − 2.", a:["Locator point (1, −2): an open circle on the asymptote y = −2.", "a = 2, so the first point is up 2 at x = 1: (1, 0).", "b = 1/4: the next point is a · b = 1/2 above the asymptote at x = 2."]}},
      {h:"Systems of inequalities"},
      {steps:["**Rewrite** each inequality as y (or x) on the left.", "**Graph** each boundary using its locator point and stretch.", "**Dashed or solid:** < and > are dashed; ≤ and ≥ are solid.", "**Shade:** less than below (or left for x), greater than above (or right).", "**Overlap:** the region shaded by all of them is the solution. Check a point."]},
      {ex:{q:"Graph y > 2x + 1 and y ≤ 3 − x². Name a solution point.", a:["y > 2x + 1: dashed line through (0, 1), slope 2, shade above.", "y ≤ −x² + 3: solid parabola, vertex (0, 3), shade below.", "(0, 3) works: 3 > 1 and 3 ≤ 3."]}},
      {warn:"x < 2 is a vertical line x = 2, dashed, shaded to the left. Don't shade above or below a vertical line."},
      {check:[{q:"Dashed or solid for y ≥ −2|x − 1|?", a:"Solid, shaded above."}, {q:"Where is the locator point of y = 2^(x + 3) − 1?", a:"(−3, −1), an open circle on the asymptote y = −1."}]}
    ],
    "1.3": [
      {sum:["A piecewise function uses a different rule on each interval of x.", "To evaluate, find which interval the input is in, then use only that piece.", "Domain and range go in interval notation: ( ) for not included, [ ] for included.", "f(x + #) shifts left and f(x − #) shifts right (the opposite of the sign). f(x) + # shifts up."]},
      {ex:{q:"f(x) = 2x² + 1 if x < 3, and −4x − 2 if x ≥ 3. Find f(0), f(5), f(3) and f(−2).", a:["f(0): 0 < 3, so 2(0)² + 1 = 1.", "f(5): 5 ≥ 3, so −4(5) − 2 = −22.", "f(3): 3 ≥ 3, so −4(3) − 2 = −14.", "f(−2): 2(4) + 1 = 9."]}},
      {ex:{q:"Graph f(x) = |x − 2| + 1 for 1 < x ≤ 4 and state the domain and range.", a:["Vertex (2, 1). Open circle at x = 1 (f(1) = 2), closed at x = 4 (f(4) = 3).", "Domain: (1, 4]. Range: [1, 3]."]}},
      {h:"Transformations"},
      {table:{head:["Change", "Function notation", "Mapping"], rows:[
        ["Left / right", "f(x + #) left, f(x − #) right", "(x − #, y) left, (x + #, y) right"],
        ["Up / down", "f(x) + # up, f(x) − # down", "(x, y + #) up, (x, y − #) down"],
        ["Reflect over the x-axis", "−f(x)", "(x, y) → (x, −y)"],
        ["Reflect over the y-axis", "f(−x)", "(x, y) → (−x, y)"]]}},
      {ex:{q:"Describe the change from j(x) = 3 · 2^(x − 3) + 1 to k(x) = 3 · 2^(x − 1) − 2.", a:["Locator points: (3, 1) → (1, −2).", "Left 2, down 3: (x, y) → (x − 2, y − 3)."]}},
      {ex:{q:"f has domain [−5, 3] and range [−4, 0]. Find the domain and range of g(x) = f(x − 3) + 4.", a:["Right 3 moves the domain: [−2, 6].", "Up 4 moves the range: [0, 4]."]}},
      {check:[{q:"What does h(x) = −f(x) do to the range [−4, 0]?", a:"It flips it to [0, 4]."}, {q:"What does f(−x) do to the domain [−5, 3]?", a:"It flips it to [−3, 5]."}]}
    ],
    "1.4": [
      {sum:["Increasing / decreasing / constant describe the y-values as x moves right. Write them as OPEN intervals of x.", "Relative max: changes from increasing to decreasing. Relative min: decreasing to increasing. The point must be defined (no hole).", "x-intercepts (roots, zeros): where y = f(x) = 0. y-intercept: where x = 0, the point (0, f(0)).", "f(x) = g(x) where the graphs intersect; f(x) < g(x) where f is below g."]},
      {ex:{q:"A graph rises to (−1, 3), falls to an open circle at (1, 0), rises to (3, 2), then stays flat. Describe it.", a:["Increasing: (−∞, −1) ∪ (1, 3). Decreasing: (−1, 1). Constant: (3, ∞).", "Relative max: (−1, 3).", "No relative min: the low point at x = 1 is a hole, so it isn't defined."]}},
      {h:"Where must a solution exist?"},
      {p:"For a continuous function, if the value you want is between two outputs in a table, the graph must pass through it somewhere between those inputs."},
      {ex:{q:"f(0) = −2, f(1) = 3, f(2) = 4, f(3) = 1. Where must f(x) = 0 have a solution?", a:["f changes from −2 to 3 between x = 0 and x = 1, so it must cross 0 there.", "f(x) = 5 isn't guaranteed: no listed output is above 4 (the graph might still reach 5, but it doesn't have to)."]}},
      {warn:"f(0) is one number (the y-intercept), so \"how many solutions does f(0) have\" is always 1. f(x) = 0 asks for every x where y is 0."},
      {check:[{q:"Write \"increasing from x = 1 to x = 3\" as an interval.", a:"(1, 3), open."}, {q:"A low point is an open circle. Is it a relative minimum?", a:"No. It must be defined."}]}
    ],
    "1.5": [
      {sum:["|a| = a if a ≥ 0, and −a if a < 0.", "To remove the bars, decide whether the inside is positive or negative. Negative inside → put a minus in front.", "To write |x − h| as a piecewise function, split at x = h."]},
      {ex:{q:"Rewrite |1 − √2| without absolute value.", a:["√2 ≈ 1.4, so 1 − √2 is negative.", "−(1 − √2) = √2 − 1."]}},
      {ex:{q:"Rewrite |2 − π| + |π − 2|.", a:["2 − π is negative → −(2 − π) = π − 2.", "π − 2 is positive → π − 2.", "Total: 2π − 4."]}},
      {ex:{q:"Write y = 5|x − 4| − 1 as a piecewise function.", a:["Split at x = 4.", "x ≥ 4: 5(x − 4) − 1.", "x < 4: −5(x − 4) − 1."]}},
      {ex:{q:"Write y = |x − 4|/(4 − x) as a piecewise function.", a:["Rewrite the bottom: 4 − x = −(x − 4).", "x > 4: (x − 4)/(−(x − 4)) = −1.", "x < 4: −(x − 4)/(−(x − 4)) = 1. (x = 4 is excluded.)"]}},
      {check:[{q:"Simplify |x − 1| for x ≥ 4.", a:"x − 1, since the inside is positive."}, {q:"Simplify |4 − x²| for x ≥ 2.", a:"x² − 4."}]}
    ]
  },

  problems(k){
    const X = (sec, src, text, a, steps, f = {}) => k.ask([sec], src, text, [Object.assign({l:f.l || "Answer", t:"expr", a}, f)], steps);
    const NUM = (sec, src, text, a, steps, f = {}) => k.ask([sec], src, text, [Object.assign({l:f.l || "Answer", t:"num", a:String(a)}, f)], steps);
    const PT = (sec, src, text, pt, steps, l) => k.ask([sec], src, text, [{l:l || "Point", t:"pts", a:[pt], ph:"(x, y)"}], steps);
    const CH = (sec, src, text, opts, steps) => k.choice([sec], src, text, opts, opts[0], steps, {shuffle:true});
    const N2 = "1.2 Notes", N3 = "1.3 Notes", N4 = "1.4 Notes", N5 = "1.5 Notes", R = "Unit 1 Review";
    const N1 = "1.1 Notes", FR = "Fall Final Review";

    /* ===== 1.2 ===== */
    PT("1.2", N2, "What is the locator point of y = −½(x − 2) + 1?", ["2", "1"], ["y = m(x − h) + k: h = 2, k = 1."]);
    PT("1.2", N2, "What is the locator point of y = 2(x + 1) + 3?", ["-1", "3"], ["x + 1 is x − (−1), so h = −1."]);
    PT("1.2", N2, "What is the vertex of y = 3|x + 3| − 2?", ["-3", "-2"], ["y = m|x − h| + k with h = −3, k = −2."]);
    PT("1.2", N2, "What is the vertex of y = ½(x + 1)² − 2?", ["-1", "-2"], ["y = a(x − h)² + k with h = −1, k = −2."]);
    PT("1.2", N2, "What is the locator point of g(x) = −3ˣ + 4?", ["0", "4"], ["No shift in x, so h = 0; k = 4.", "It's an open circle on the asymptote y = 4."]);
    CH("1.2", N2, "What is the asymptote of y = 2 · (1/4)^(x − 1) − 2?", ["y = −2", "y = 2", "x = 1", "y = 0"], ["The asymptote is y = k, and k = −2."]);
    CH("1.2", R, "What is the range of y = 2^(x − 2) + 1?", ["(1, ∞)", "[1, ∞)", "(−∞, 1)", "All real numbers"], ["The asymptote is y = 1 and a is positive, so y stays above 1 without reaching it."]);
    CH("1.2", R, "What is the range of y = −¼ · 3^(x + 3)?", ["(−∞, 0)", "(0, ∞)", "(−∞, 0]", "All real numbers"], ["Asymptote y = 0. A negative a flips the graph below it."]);
    CH("1.2", R, "What is the range of y = −½(x − 1)² + 2?", ["(−∞, 2]", "[2, ∞)", "(−∞, 2)", "All real numbers"], ["Vertex (1, 2) and it opens down, so the highest y is 2 (included)."]);
    CH("1.2", N2, "How do you graph the boundary of y > 2x + 1?", ["Dashed line, shade above", "Solid line, shade above", "Dashed line, shade below", "Solid line, shade below"], ["> means the line isn't included (dashed) and the solution is above."]);
    CH("1.2", N2, "How do you graph the boundary of y ≤ 3 − x²?", ["Solid parabola, shade below", "Dashed parabola, shade below", "Solid parabola, shade above", "Dashed parabola, shade above"], ["≤ includes the curve (solid) and less than means below."]);
    CH("1.2", N2, "How do you graph x < 2?", ["Dashed vertical line at x = 2, shade left", "Solid vertical line at x = 2, shade left", "Dashed horizontal line at y = 2, shade below", "Dashed vertical line at x = 2, shade right"], ["x = 2 is vertical. Less than means smaller x-values, to the left."]);
    CH("1.2", N2, "Which point is a solution of the system y > 2x + 1 and y ≤ 3 − x²?", ["(0, 3)", "(1, 2)", "(0, 0)", "(2, −2)"], ["(0, 3): 3 > 1 and 3 ≤ 3, both true.", "(1, 2) fails 2 > 3; (0, 0) fails 0 > 1; (2, −2) fails −2 > 5."]);
    CH("1.2", N2, "Which point is a solution of the system y ≥ 2 and y < 3ˣ?", ["(2, 3)", "(0, 3)", "(1, 1)", "(−1, 5)"], ["(2, 3): 3 ≥ 2 and 3 < 9."]);
    CH("1.2", N2, "Which point is a solution of x < 2, y ≤ 2 − x and y ≥ ½x − 3?", ["(0, 0)", "(3, 0)", "(0, 3)", "(1, −4)"], ["(0, 0): 0 < 2, 0 ≤ 2 and 0 ≥ −3."]);
    CH("1.2", R, "Which point is a solution of the system y ≤ 4 and y > x?", ["(−2, 1)", "(3, 2)", "(5, 6)", "(0, −1)"], ["(−2, 1): 1 ≤ 4 and 1 > −2."]);
    X("1.2", R, "Write the quadratic with vertex (−3, −1) that passes through (−1, 4).", "5/4(x+3)^2-1", ["y = a(x + 3)² − 1.", "4 = a(−1 + 3)² − 1 → 5 = 4a → a = 5/4."], {l:"y ="});
    X("1.2", R, "Write the quadratic with vertex (1, 2) that passes through (0, 5).", "3(x-1)^2+2", ["y = a(x − 1)² + 2.", "5 = a(1) + 2 → a = 3."], {l:"y ="});
    X("1.2", R, "Write the quadratic with vertex (−2, 0) that passes through (0, −2).", "-1/2(x+2)^2", ["y = a(x + 2)².", "−2 = a(4) → a = −1/2."], {l:"y ="});
    NUM("1.2", R, "y = 9 · b^(x + 7) − 3 passes through (−5, −2). Find b (b > 0).", "1/3", ["−2 = 9b² − 3 → 9b² = 1 → b² = 1/9.", "b = 1/3."], {l:"b ="});
    NUM("1.2", R, "y = bˣ + 1 passes through (1, 3). Find b.", 2, ["3 = b¹ + 1 → b = 2."], {l:"b ="});

    /* ===== 1.3 ===== */
    const PW = "f(x) = 2x² + 1 if x < 3, and −4x − 2 if x ≥ 3.";
    NUM("1.3", N3, PW + " Find f(0).", 1, ["0 < 3: 2(0)² + 1 = 1."], {l:"f(0) ="});
    NUM("1.3", N3, PW + " Find f(5).", -22, ["5 ≥ 3: −4(5) − 2 = −22."], {l:"f(5) ="});
    NUM("1.3", N3, PW + " Find f(3).", -14, ["3 ≥ 3 uses the second piece: −14."], {l:"f(3) ="});
    NUM("1.3", N3, PW + " Find f(−2).", 9, ["−2 < 3: 2(4) + 1 = 9."], {l:"f(−2) ="});
    const PW2 = "g(x) = 3 − ½x if x ≤ 0, and 3 − 2(x − 1)² if x > 0.";
    NUM("1.3", "1.3 Practice", PW2 + " Find g(2).", 1, ["2 > 0: 3 − 2(1)² = 1."], {l:"g(2) ="});
    NUM("1.3", "1.3 Practice", PW2 + " Find g(−2).", 4, ["−2 ≤ 0: 3 − ½(−2) = 4."], {l:"g(−2) ="});
    NUM("1.3", "1.3 Practice", PW2 + " Find g(4).", -15, ["4 > 0: 3 − 2(9) = −15."], {l:"g(4) ="});
    CH("1.3", N3, "f(x) = |x − 2| + 1 for 1 < x ≤ 4. What are the domain and range?", ["D: (1, 4], R: [1, 3]", "D: [1, 4], R: [1, 3]", "D: (1, 4], R: (2, 3]", "D: (1, 4), R: [1, 3)"], ["x = 1 is open and x = 4 is closed.", "The vertex gives the lowest y, 1; f(4) = 3 is the highest."]);
    CH("1.3", N3, "f(x) = 2ˣ − 3 for x ≤ 3. What is the range?", ["(−3, 5]", "[−3, 5]", "(−3, ∞)", "(−∞, 5]"], ["The asymptote y = −3 is never reached.", "f(3) = 8 − 3 = 5 is included."]);
    CH("1.3", N3, "f(x) = −⅓(x − 3)² for x > 1, and 4 for −3 ≤ x < 1. What is the domain?", ["[−3, 1) ∪ (1, ∞)", "[−3, ∞)", "(−3, 1) ∪ (1, ∞)", "[−3, 1] ∪ [1, ∞)"], ["x = 1 isn't in either piece, so it's left out."]);
    CH("1.3", N3, "Describe the transformation from f(x) to g(x) = f(x − 3) + 4.", ["Right 3, up 4", "Left 3, up 4", "Right 3, down 4", "Left 4, up 3"], ["x − 3 moves right (the opposite of the sign); + 4 moves up."]);
    CH("1.3", N3, "Describe the transformation from f(x) to h(x) = −f(x).", ["Reflect over the x-axis", "Reflect over the y-axis", "Shift down 1", "Shift left 1"], ["A minus outside makes every y negative."]);
    CH("1.3", N3, "Describe the transformation from f(x) to j(x) = f(−x).", ["Reflect over the y-axis", "Reflect over the x-axis", "Shift left 1", "Rotate 180°"], ["A minus on x makes every x negative."]);
    CH("1.3", N3, "Describe the transformation from j(x) = 3 · 2^(x − 3) + 1 to k(x) = 3 · 2^(x − 1) − 2.", ["Left 2, down 3", "Right 2, down 3", "Left 2, up 3", "Right 3, down 2"], ["Locator point (3, 1) → (1, −2)."]);
    CH("1.3", N3, "Describe the transformation from b(x) = 3|x + 1| + 4 to c(x) = 3|x| + 2.", ["Right 1, down 2", "Left 1, down 2", "Right 1, up 2", "Left 2, down 1"], ["Vertex (−1, 4) → (0, 2)."]);
    CH("1.3", R, "Describe the transformation from f(x) = 3(x + 2)² − 1 to g(x) = −3(x + 4)² + 2.", ["Reflect over the x-axis, left 2, up 1", "Reflect over the y-axis, left 2, up 3", "Reflect over the x-axis, right 2, up 1", "Left 2, up 3"], ["−f(x + 2) = −3(x + 4)² + 1.", "Then + 1 more gives + 2: up 1."]);
    PT("1.3", N3, "(2, 5) is on the graph of f. Which point must be on g(x) = f(x − 3) + 4?", ["5", "9"], ["Right 3, up 4: (2 + 3, 5 + 4)."]);
    PT("1.3", N3, "(−4, 1) is on the graph of f. Which point must be on h(x) = −f(x)?", ["-4", "-1"], ["(x, y) → (x, −y)."]);
    PT("1.3", N3, "(−4, 1) is on the graph of f. Which point must be on j(x) = f(−x)?", ["4", "1"], ["(x, y) → (−x, y)."]);
    CH("1.3", N3, "f has domain [−5, 3] and range [−4, 0]. What are the domain and range of g(x) = f(x − 3) + 4?", ["D: [−2, 6], R: [0, 4]", "D: [−8, 0], R: [0, 4]", "D: [−2, 6], R: [−8, −4]", "D: [−5, 3], R: [0, 4]"], ["Right 3 shifts the domain; up 4 shifts the range."]);
    CH("1.3", N3, "f has domain [−5, 3] and range [−4, 0]. What are the domain and range of j(x) = f(−x)?", ["D: [−3, 5], R: [−4, 0]", "D: [−5, 3], R: [0, 4]", "D: [−3, 5], R: [0, 4]", "D: [3, −5], R: [−4, 0]"], ["Reflecting over the y-axis flips the domain only."]);
    X("1.3", R, "f(x) = (x − 2)² + 3. Write g(x) = f(−x).", "(x+2)^2+3", ["Replace x with −x: (−x − 2)² + 3.", "(−x − 2)² = (x + 2)², so g(x) = (x + 2)² + 3."], {l:"g(x) ="});
    X("1.3", R, "g(x) = 3(x − 4) − 2. Write h(x) = g(x + 3).", "3(x-1)-2", ["Replace x with x + 3: 3(x + 3 − 4) − 2 = 3(x − 1) − 2."], {l:"h(x) ="});

    /* ===== 1.4 ===== */
    CH("1.4", N4, "What is a relative maximum?", ["A defined point where the graph changes from increasing to decreasing", "Any point higher than the x-axis", "A point where the graph changes from decreasing to increasing", "The highest y-value in the whole range"], ["Increasing then decreasing makes a peak. It must be an actual (defined) point."]);
    CH("1.4", N4, "A graph rises to (−1, 3), falls to an open circle at (1, 0), then rises to (3, 2). What is true at x = 1?", ["There is no relative minimum, because the point is not defined", "(1, 0) is a relative minimum", "(1, 0) is a relative maximum", "f(1) = 0"], ["A relative min must be a defined point; an open circle is a hole."]);
    CH("1.4", N4, "A graph rises on (−∞, −1), falls on (−1, 1), rises on (1, 3), then is flat. On what interval is it decreasing?", ["(−1, 1)", "[−1, 1]", "(−∞, −1)", "(1, 3)"], ["Use open intervals of x."]);
    CH("1.4", N4, "Where are the x-intercepts (roots, zeros) of f?", ["Where f(x) = 0", "Where x = 0", "Where f(x) = x", "Where the graph turns around"], ["x-intercepts are where y = 0."]);
    CH("1.4", N4, "f(0) = 3. What does this tell you?", ["The y-intercept is (0, 3)", "The x-intercept is (3, 0)", "f has a root at x = 3", "f(x) = 0 has 3 solutions"], ["Plugging in x = 0 gives the y-intercept."]);
    CH("1.4", N4, "f and g intersect at the point F. Which equation does F solve?", ["g(x) − f(x) = 0", "f(x) = 0", "g(x) = 0", "x = 0"], ["Intersecting means f(x) = g(x), so g(x) − f(x) = 0."]);
    const TB = "f is continuous with f(0) = −2, f(1) = 3, f(2) = 4, f(3) = 1. g is continuous with g(0) = −6, g(1) = −2, g(2) = 2, g(3) = 4.";
    CH("1.4", N4, TB + " Between which integers must f(x) = 0 have a solution?", ["0 and 1", "1 and 2", "2 and 3", "No solution has to exist"], ["f goes from −2 to 3, so it must pass 0."]);
    CH("1.4", N4, TB + " Between which integers must g(x) = 1 have a solution?", ["1 and 2", "0 and 1", "2 and 3", "No solution has to exist"], ["g goes from −2 to 2, passing 1."]);
    CH("1.4", N4, TB + " Between which integers must f(x) = g(x) have a solution?", ["2 and 3", "0 and 1", "1 and 2", "No solution has to exist"], ["f − g is 2 at x = 2 and −3 at x = 3, so they cross between."]);
    CH("1.4", N4, TB + " Must f(x) = 5 have a solution between 0 and 3?", ["No: no listed value of f is above 4", "Yes, between 2 and 3", "Yes, between 1 and 2", "Yes, between 0 and 1"], ["5 isn't between any two listed outputs, so it isn't guaranteed."]);
    CH("1.4", N4, "f is flat at y = 3 for x < 5, falls through the x-axis at x = 6, bottoms out, and rises through the x-axis at x = 8. How many solutions does f(x) = 0 have?", ["2", "1", "3", "0"], ["It crosses the x-axis at x = 6 and x = 8."]);
    CH("1.4", N4, "How many solutions does f(0) have?", ["1, since f(0) is a single y-value", "As many as there are x-intercepts", "0, since x = 0 is not a root", "It depends on the graph"], ["f(0) is just one number."]);
    CH("1.4", N4, "f(x) is negative on (5.5, 8.5) and positive elsewhere except at the endpoints. Where is f(x) < 0?", ["(5.5, 8.5)", "[5.5, 8.5]", "(−∞, 5.5) ∪ (8.5, ∞)", "(5.5, ∞)"], ["Strict inequality, so open interval."]);

    /* ===== 1.5 ===== */
    NUM("1.5", N5, "Rewrite |1 − √2| without absolute value.", "sqrt(2)-1", ["1 − √2 is negative, so take its opposite: √2 − 1."], {l:"Answer"});
    CH("1.5", N5, "Rewrite |2 − π| + |π − 2| without absolute value.", ["2π − 4", "0", "4 − 2π", "2π + 4"], ["2 − π < 0 → π − 2. π − 2 > 0 → π − 2.", "Total: 2π − 4."]);
    CH("1.5", R, "Rewrite |4 − π| without absolute value.", ["4 − π", "π − 4", "4 + π", "−4 − π"], ["4 − π is positive, so the bars just drop."]);
    NUM("1.5", R, "Rewrite |√20 − 6| − |4 − √5| without absolute value.", "2-sqrt(5)", ["√20 ≈ 4.5, so √20 − 6 < 0 → 6 − 2√5.", "√5 ≈ 2.2, so 4 − √5 > 0 → 4 − √5.", "(6 − 2√5) − (4 − √5) = 2 − √5."]);
    X("1.5", N5, "Rewrite |x − 1| without absolute value, if x ≥ 4.", "x-1", ["For x ≥ 4 the inside is positive."], {r:[4, 9]});
    X("1.5", N5, "Rewrite |4 − x²| without absolute value, if x ≤ −2 or x ≥ 2.", "x^2-4", ["For |x| ≥ 2, x² ≥ 4, so 4 − x² ≤ 0.", "Take the opposite: x² − 4."], {r:[2.2, 5]});
    X("1.5", R, "Rewrite |x² − 6| without absolute value, if −1 < x < 2.", "6-x^2", ["For −1 < x < 2, x² < 4 < 6, so the inside is negative.", "−(x² − 6) = 6 − x²."], {r:[-0.9, 1.9]});
    CH("1.5", N5, "Which piecewise function equals y = 5|x − 4| − 1?", ["5(x − 4) − 1 if x ≥ 4; −5(x − 4) − 1 if x < 4", "5(x − 4) − 1 if x ≥ 4; 5(x − 4) + 1 if x < 4", "5(x − 4) − 1 if x ≥ −4; −5(x − 4) − 1 if x < −4", "−5(x − 4) − 1 if x ≥ 4; 5(x − 4) − 1 if x < 4"], ["Split at x = 4. On the left the inside is negative, so it gets a minus."]);
    CH("1.5", N5, "Which piecewise function equals f(x) = 3 − |x + 1|?", ["−x + 2 if x ≥ −1; x + 4 if x < −1", "x + 4 if x ≥ −1; −x + 2 if x < −1", "−x + 2 if x ≥ 1; x + 4 if x < 1", "−x − 4 if x ≥ −1; x + 2 if x < −1"], ["x ≥ −1: 3 − (x + 1) = −x + 2.", "x < −1: 3 + (x + 1) = x + 4."]);
    CH("1.5", N5, "Which piecewise function equals y = |x − 4|/(4 − x)?", ["−1 if x > 4; 1 if x < 4", "1 if x > 4; −1 if x < 4", "1 for all x ≠ 4", "−1 for all x ≠ 4"], ["4 − x = −(x − 4).", "x > 4: (x − 4)/−(x − 4) = −1. x < 4: −(x − 4)/−(x − 4) = 1."]);
    CH("1.5", N5, "Which piecewise function equals y = (3x + 6)/|x + 2|?", ["3 if x > −2; −3 if x < −2", "−3 if x > −2; 3 if x < −2", "3 for all x ≠ −2", "3 if x > 2; −3 if x < 2"], ["3x + 6 = 3(x + 2), so it's 3(x + 2)/|x + 2|."]);
    CH("1.5", R, "Which piecewise function equals y = −2|x − 2| + 5?", ["−2(x − 2) + 5 if x ≥ 2; 2(x − 2) + 5 if x < 2", "2(x − 2) + 5 if x ≥ 2; −2(x − 2) + 5 if x < 2", "−2(x − 2) + 5 if x ≥ −2; 2(x − 2) + 5 if x < −2", "−2(x − 2) − 5 if x ≥ 2; 2(x − 2) − 5 if x < 2"], ["Split at x = 2; the left side's inside is negative, flipping −2 to +2."]);
    NUM("1.5", R, "y = |x − 5| / (2(x − 5)). What is y when x = 9?", "1/2", ["x > 5, so |x − 5| = x − 5.", "(x − 5)/(2(x − 5)) = 1/2."]);
    NUM("1.5", R, "y = |x − 5| / (2(x − 5)). What is y when x = 1?", "-1/2", ["x < 5, so |x − 5| = −(x − 5).", "That gives −1/2."]);

    /* ===== 1.1 ===== */
    const MAP1 = "A = {−1, 0, 2} maps to B = {4, 6, 8, 1} by −1 → 8, 0 → 4, 2 → 1.";
    CH("1.1", N1, MAP1 + " What is the range?", ["{4, 8, 1}", "{4, 6, 8, 1}", "{−1, 0, 2}", "{6}"], ["The outputs that actually come out."]);
    CH("1.1", N1, MAP1 + " Is it one-to-one and/or onto?", ["1-1 but not onto", "Onto but not 1-1", "Both", "Neither"], ["No output is used twice: 1-1.", "6 never comes out, so range ≠ codomain: not onto."]);
    CH("1.1", N1, "A = {3, 4, 5, 7} maps to B = {5, 8, 9} by 3 → 5, 4 → 8, 5 → 5, 7 → 9. Is it one-to-one and/or onto?", ["Onto but not 1-1", "1-1 but not onto", "Both", "Neither"], ["5 in B comes from two x's: not 1-1.", "Every element of B is used: onto."]);
    CH("1.1", N1, "A = {2, 4, 6, 8} maps to B = {2, 4, 6, 8} by 2 → 2, 4 → 4, 6 → 6, 8 → 8. Is it one-to-one and/or onto?", ["Both", "1-1 only", "Onto only", "Neither"], ["Each x has its own y, and every y is used."]);
    CH("1.1", N1, "A = {−3, 0, 2} maps to B = {5, 7, 8, 0} by −3 → 5, −3 → 8, 0 → 7, 2 → 0. Is it a function?", ["No, because −3 has two outputs", "Yes, and it's 1-1", "Yes, but not 1-1", "No, because 5 has two inputs"], ["A function gives each x exactly one y."]);
    CH("1.1", N1, "A = {1, 3, 6, 9} maps to B = {2, 4, 8} by 1 → 2, 3 → 4, 6 → 2, 9 → 4. Is it one-to-one and/or onto?", ["Neither", "1-1 only", "Onto only", "Both"], ["2 and 4 each have two x's: not 1-1.", "8 is never used: not onto."]);
    CH("1.1", N1, "What is the difference between range and codomain?", ["Range is what actually comes out; codomain is what could come out", "Range is the inputs; codomain is the outputs", "They're always equal", "Codomain is what actually comes out; range is what could"], ["When they're equal, the function is onto."]);
    CH("1.1", N1, "On a graph, how do you test whether a function is one-to-one?", ["It passes both the vertical and horizontal line tests", "It passes only the vertical line test", "Its range is ℝ", "It goes through the origin"], ["Vertical: it's a function. Horizontal: no y repeats."]);
    CH("1.1", N1, "With codomain ℝ, which function is onto?", ["y = x³ − 4x", "y = x² − 6", "y = 2ˣ", "y = |x| + 1"], ["Onto means the range is all of ℝ.", "Only the cubic covers every y-value."]);
    CH("1.1", N1, "Which function is one-to-one?", ["y = 2ˣ − 5", "y = x² − 6", "y = |x − 1|", "y = x³ − 4x"], ["Exponentials always increase, so no y repeats."]);
    CH("1.1", N1, "A graph exists for x < −2 and −2 < x < 5. Write the domain in interval notation.", ["(−∞, −2) ∪ (−2, 5)", "(−∞, 5)", "[−∞, −2) ∪ (−2, 5]", "(−2, 5)"], ["Open at −2 and 5, and ∞ always gets a parenthesis."]);
    CH("1.1", N1, "A graph exists for −5 < x ≤ 1 and 2 < x ≤ 6. Write the domain in interval notation.", ["(−5, 1] ∪ (2, 6]", "[−5, 1) ∪ [2, 6)", "(−5, 6]", "(−5, 1) ∪ (2, 6)"], ["< → parenthesis, ≤ → bracket."]);
    CH("1.1", N1, "What is the range of y = 2ˣ − 5, written in interval notation?", ["(−5, ∞)", "[−5, ∞)", "(−∞, ∞)", "(0, ∞)"], ["2ˣ is always positive, so y > −5 and never reaches it."]);

    /* ===== Fall Final Review ===== */
    CH("1.2", FR, "What is the range of y = −2(x − 3)² + 2?", ["(−∞, 2]", "[2, ∞)", "(−∞, 3]", "ℝ"], ["Vertex (3, 2), opening down."]);
    CH("1.2", FR, "What is the range of y = 3(x + 3)² − 1?", ["[−1, ∞)", "(−∞, −1]", "[−3, ∞)", "ℝ"], ["Vertex (−3, −1), opening up."]);
    CH("1.2", FR, "What is the range of y = −¾|x + 4| + 3?", ["(−∞, 3]", "[3, ∞)", "(−∞, −4]", "ℝ"], ["Vertex (−4, 3), opening down."]);
    CH("1.2", FR, "What is the range of y = ½|x − 3| + 1?", ["[1, ∞)", "(−∞, 1]", "[3, ∞)", "(1, ∞)"], ["Vertex (3, 1), opening up."]);
    CH("1.2", FR, "What is the range of y = 2^(x − 1)?", ["(0, ∞)", "[0, ∞)", "(1, ∞)", "ℝ"], ["A horizontal shift doesn't move the asymptote y = 0."]);
    CH("1.2", FR, "What is the range of f(x) = ⅓|x + 2| for −3 < x ≤ 6?", ["[0, 8/3]", "(1/3, 8/3]", "[0, 8/3)", "[0, ∞)"], ["The vertex (−2, 0) is inside the interval, so 0 is reached.", "f(−3) = 1/3 (open, but lower values are reached). f(6) = 8/3 (closed)."]);
    CH("1.2", FR, "What is the range of f(x) = ½(x − 4)² for −2 < x ≤ 2?", ["[2, 18)", "[2, 18]", "(2, 18]", "[0, 18)"], ["The vertex x = 4 is outside the interval, so f decreases the whole way.", "f(2) = 2 (included). f(−2) = 18, but x = −2 is excluded, so 18 isn't reached."]);
    CH("1.5", FR, "Rewrite f(x) = (4x + 8)/|x + 2| as a piecewise function.", ["−4 if x < −2, 4 if x > −2", "4 if x < −2, −4 if x > −2", "4x + 8 if x > −2", "4 for all x"], ["(4x + 8)/|x + 2| = 4(x + 2)/|x + 2|.", "That's −4 left of −2, 4 right of it, and undefined at −2."]);
    CH("1.5", FR, "Rewrite f(x) = (6 − 2x)/|x − 3| as a piecewise function.", ["2 if x < 3, −2 if x > 3", "−2 if x < 3, 2 if x > 3", "2 for all x", "−2x if x > 3"], ["6 − 2x = −2(x − 3).", "For x < 3, |x − 3| = −(x − 3): −2(x − 3)/(−(x − 3)) = 2."]);
    CH("1.3", FR, "Describe the transformation from f(x) to g(x) = 4 + f(−x).", ["Reflect across the y-axis, up 4", "Reflect across the x-axis, up 4", "Left 4", "Reflect across the y-axis, right 4"], ["f(−x) flips left-right; + 4 outside moves up."]);
    CH("1.3", FR, "Describe the transformation from f(x) to g(x) = −f(x + 1) − 3.", ["Reflect across the x-axis, left 1, down 3", "Reflect across the y-axis, right 1, down 3", "Reflect across the x-axis, right 1, up 3", "Left 1, down 3"], ["Minus outside: x-axis flip. x + 1: left. − 3: down."]);
    CH("1.4", FR, "f is continuous, with f(0) = −1, f(1) = 5, f(2) = 8, f(3) = 3. In which interval(s) must f(x) = 4?", ["(0, 1) and (2, 3)", "(0, 1) only", "(1, 2) only", "(2, 3) only"], ["f crosses 4 going from −1 to 5, and again going from 8 to 3."]);
    CH("1.4", FR, "f is continuous, with f(0) = −1, f(1) = 5, f(2) = 8, f(3) = 3. In which interval must f(x) = 0?", ["(0, 1)", "(1, 2)", "(2, 3)", "None of them"], ["Only between 0 and 1 does f change sign."]);
    CH("1.2", FR, "Which point is in the solution set of y ≥ −¼x + 5 and y < ⅔|x − 1| + 2?", ["(7, 4)", "(0, 5)", "(1, 2)", "(0, 0)"], ["(7, 4): 4 ≥ 3.25 ✓ and 4 < 6 ✓.", "(0, 5) fails the second (5 < 2.67 is false)."]);
  }
});
})();
