/* Honors Math 2 · Unit 2: Factoring & Quadratic Functions
   Sources: the Unit 2 notes sections (2.1–2.6) and class questions shared in chat (factor 18x − 9x³ + x⁵,
   the 2.6 solving and graphing questions). Factoring answers must be factored completely (checked by verify.js). */
(() => {
const pick = a => a[Math.floor(Math.random() * a.length)];
const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const sgn = n => n < 0 ? `− ${-n}` : `+ ${n}`;
const lin = (a, r) => `${a === 1 ? "" : a}x ${sgn(r)}`;        // a·x + r

Study.addUnit("hm2", {
  id: "u2",
  name: "Unit 2: Factoring & Quadratics",
  short: "Unit 2",
  sections: [
    {id:"2.1", name:"2.1 Operations with Polynomials"},
    {id:"2.2", name:"2.2 GCF & Trinomial Factoring"},
    {id:"2.3", name:"2.3 Factoring Completely & Special Cases"},
    {id:"2.4", name:"2.4 Factor by Grouping"},
    {id:"2.5", name:"2.5 Sum & Difference of Cubes"},
    {id:"2.6", name:"2.6 Solving & Graphing Quadratics"}
  ],

  notes: {
    "2.1": [
      {sum:["Add/subtract: combine like terms. Distribute a minus sign to EVERY term in the second polynomial.", "Multiply: every term times every term (an area model keeps it organized).", "(a + b)² = a² + 2ab + b², not a² + b²."]},
      {ex:{q:"Multiply (2x − 1)(x² + 3x − 4).", a:["2x · (x² + 3x − 4) = 2x³ + 6x² − 8x.", "−1 · (x² + 3x − 4) = −x² − 3x + 4.", "2x³ + 5x² − 11x + 4."]}},
      {check:[{q:"Expand (3x + 2)².", a:"9x² + 12x + 4."}]}
    ],
    "2.2": [
      {sum:["Always take out the GCF first.", "x² + bx + c: find two numbers that multiply to c and add to b.", "ax² + bx + c: multiply a·c, find two numbers that multiply to ac and add to b, split the middle, then group (or use the area model)."]},
      {ex:{q:"Factor 6x² + 11x + 3.", a:["a·c = 18; 9 and 2 add to 11.", "6x² + 9x + 2x + 3 = 3x(2x + 3) + 1(2x + 3).", "(2x + 3)(3x + 1)."]}},
      {ex:{q:"Factor 3x² − 21x + 36.", a:["GCF 3: 3(x² − 7x + 12).", "3(x − 3)(x − 4)."]}},
      {check:[{q:"Factor x² − 5x − 24.", a:"(x − 8)(x + 3)."}]}
    ],
    "2.3": [
      {sum:["Difference of squares: a² − b² = (a + b)(a − b).", "Perfect square trinomial: a² ± 2ab + b² = (a ± b)².", "A sum of squares like x² + 9 doesn't factor: it's prime.", "Factor completely: keep going until no factor can be broken down further."]},
      {ex:{q:"Factor 16x⁴ − 81 completely.", a:["(4x²)² − 9² = (4x² + 9)(4x² − 9).", "4x² − 9 is another difference of squares.", "(4x² + 9)(2x + 3)(2x − 3)."]}},
      {ex:{q:"Factor 18x − 9x³ + x⁵ completely.", a:["Reorder and take out x: x(x⁴ − 9x² + 18).", "Treat x² like one variable: (x² − 3)(x² − 6).", "x(x² − 3)(x² − 6)."]}},
      {check:[{q:"Is x² + 5x + 3 factorable over the integers?", a:"No: nothing multiplies to 3 and adds to 5. It's prime."}]}
    ],
    "2.4": [
      {sum:["Four terms: group into two pairs, take the GCF of each pair.", "If the leftover binomials match, factor that binomial out.", "Check the result for a difference of squares or other special case."]},
      {ex:{q:"Factor 2x³ − x² − 8x + 4.", a:["x²(2x − 1) − 4(2x − 1).", "(2x − 1)(x² − 4) = (2x − 1)(x + 2)(x − 2)."]}},
      {warn:"When the second pair starts with a minus, take out a negative GCF so the binomials match: −9x + 45 = −9(x − 5)."},
      {check:[{q:"Factor x³ + 3x² + 2x + 6.", a:"x²(x + 3) + 2(x + 3) = (x + 3)(x² + 2)."}]}
    ],
    "2.5": [
      {sum:["a³ + b³ = (a + b)(a² − ab + b²).", "a³ − b³ = (a − b)(a² + ab + b²).", "SOAP for the signs: Same, Opposite, Always Positive.", "Take out the GCF first: 54x³ − 2 = 2(27x³ − 1)."]},
      {ex:{q:"Factor 8x³ + 125.", a:["(2x)³ + 5³.", "(2x + 5)(4x² − 10x + 25)."]}},
      {check:[{q:"Factor x³ − 27.", a:"(x − 3)(x² + 3x + 9)."}]}
    ],
    "2.6": [
      {sum:["Zero Product Property: if ab = 0, then a = 0 or b = 0.", "To solve: get everything on one side = 0, factor, set each factor = 0.", "x-intercepts (roots, zeros) are the solutions of y = 0.", "Vertex: x = −b/(2a), or halfway between the x-intercepts. Vertex form: y = a(x − h)² + k with vertex (h, k)."]},
      {ex:{q:"Solve 6x² − 10 = −7x − 7.", a:["6x² + 7x − 3 = 0.", "(3x − 1)(2x + 3) = 0.", "x = 1/3 or x = −3/2."]}},
      {ex:{q:"Graph y = x² − 2x − 8.", a:["Roots: (x − 4)(x + 2) = 0 → x = 4, −2.", "Vertex x = 1 (halfway); y = 1 − 2 − 8 = −9 → (1, −9).", "y-intercept (0, −8). Opens up (a > 0)."]}},
      {warn:"Never divide both sides by x: 2x² = 8x loses the solution x = 0. Factor instead: 2x(x − 4) = 0."},
      {check:[{q:"What are the x-intercepts of y = (x − 3)(x + 5)?", a:"x = 3 and x = −5."}]}
    ]
  },

  problems(k){
    const X = (sec, src, text, a, steps, f = {}) => k.ask([sec], src, text, [Object.assign({l:f.l || "Answer", t:"expr", a}, f)], [].concat(steps));
    const FAC = (sec, src, orig, a, n, steps, v) => X(sec, src, `Factor completely: {{${orig}}}`, a, steps, Object.assign({orig, factor:n}, v ? {v, r:[0.5, 2]} : {}));
    const SET = (sec, src, text, a, zero, steps) => k.ask([sec], src, text, [{l:"x =", t:"set", a, sol:true, zero, ph:"e.g. 3, -2"}], [].concat(steps));
    const PT = (sec, src, text, pts, steps) => k.ask([sec], src, text, [{l:"Point", t:"pts", a:pts, ph:"(x, y)"}], [].concat(steps));
    const CH = (sec, src, text, opts, steps) => k.choice([sec], src, text, opts, opts[0], [].concat(steps), {shuffle:true});
    const N1 = "2.1 Notes", N2 = "2.2 Notes", N3 = "2.3 Notes", N4 = "2.4 Notes", N5 = "2.5 Notes", N6 = "2.6 Notes", CQ = "Class Question";

    /* ===== 2.1 ===== */
    X("2.1", N1, "Multiply (x + 3)(x − 5).", "x^2-2x-15", ["x² − 5x + 3x − 15."], {combine:true});
    X("2.1", N1, "Multiply (2x − 1)(x² + 3x − 4).", "2x^3+5x^2-11x+4", ["2x³ + 6x² − 8x − x² − 3x + 4."], {combine:true});
    X("2.1", N1, "Expand (3x + 2)².", "9x^2+12x+4", ["(3x)² + 2(3x)(2) + 2²."], {combine:true});
    X("2.1", N1, "Simplify (x² + 4x − 1) − (3x² − x + 6).", "-2x^2+5x-7", ["Distribute the minus: x² + 4x − 1 − 3x² + x − 6."], {combine:true});
    X("2.1", N1, "Multiply (2x + 5)(2x − 5).", "4x^2-25", ["The middle terms cancel: 4x² − 25."], {combine:true});
    X("2.1", N1, "Multiply (x − 4)(x² + 4x + 16).", "x^3-64", ["x³ + 4x² + 16x − 4x² − 16x − 64."], {combine:true});
    X("2.1", N1, "Simplify 3x(x − 2) − 2(x² + 1).", "x^2-6x-2", ["3x² − 6x − 2x² − 2."], {combine:true});
    CH("2.1", N1, "Which equals (x + 4)²?", ["x² + 8x + 16", "x² + 16", "x² + 4x + 16", "2x + 8"], ["(x + 4)(x + 4): don't forget the middle term."]);

    /* ===== 2.2 ===== */
    FAC("2.2", N2, "x^2+7x+12", "(x+3)(x+4)", 2, ["3 · 4 = 12, 3 + 4 = 7."]);
    FAC("2.2", N2, "x^2-5x-24", "(x-8)(x+3)", 2, ["−8 · 3 = −24, −8 + 3 = −5."]);
    FAC("2.2", N2, "x^2+2x-35", "(x+7)(x-5)", 2, ["7 · (−5) = −35, 7 − 5 = 2."]);
    FAC("2.2", N2, "6x^2+11x+3", "(2x+3)(3x+1)", 2, ["ac = 18: 9 and 2.", "6x² + 9x + 2x + 3 = 3x(2x + 3) + (2x + 3)."]);
    FAC("2.2", N2, "4x^2-4x-15", "(2x-5)(2x+3)", 2, ["ac = −60: −10 and 6.", "4x² − 10x + 6x − 15 = 2x(2x − 5) + 3(2x − 5)."]);
    FAC("2.2", N2, "3x^2-21x+36", "3(x-3)(x-4)", 2, ["GCF 3: 3(x² − 7x + 12)."]);
    FAC("2.2", N2, "12x^3+18x^2", "6x^2(2x+3)", 2, ["GCF 6x²."]);
    FAC("2.2", N2, "2x^2+7x-15", "(2x-3)(x+5)", 2, ["ac = −30: 10 and −3.", "2x² + 10x − 3x − 15 = 2x(x + 5) − 3(x + 5)."]);
    FAC("2.2", N2, "5x^3-20x^2-60x", "5x(x-6)(x+2)", 3, ["GCF 5x: 5x(x² − 4x − 12)."]);
    FAC("2.2", N2, "10x^2-x-3", "(5x-3)(2x+1)", 2, ["ac = −30: −6 and 5.", "10x² − 6x + 5x − 3 = 2x(5x − 3) + (5x − 3)."]);

    /* ===== 2.3 ===== */
    FAC("2.3", N3, "x^2-49", "(x+7)(x-7)", 2, ["Difference of squares."]);
    FAC("2.3", N3, "9x^2-12x+4", "(3x-2)^2", 2, ["(3x)² − 2(3x)(2) + 2² → perfect square trinomial."]);
    FAC("2.3", N3, "16x^4-81", "(4x^2+9)(2x+3)(2x-3)", 3, ["(4x² + 9)(4x² − 9), and 4x² − 9 factors again."]);
    FAC("2.3", N3, "2x^3-50x", "2x(x+5)(x-5)", 3, ["GCF 2x: 2x(x² − 25)."]);
    FAC("2.3", CQ, "18x-9x^3+x^5", "x(x^2-3)(x^2-6)", 3, ["Take out x: x(x⁴ − 9x² + 18).", "−3 · −6 = 18, −3 − 6 = −9 → (x² − 3)(x² − 6)."]);
    FAC("2.3", N3, "x^4-13x^2+36", "(x+2)(x-2)(x+3)(x-3)", 4, ["(x² − 4)(x² − 9), then both are differences of squares."]);
    FAC("2.3", N3, "3x^2+30x+75", "3(x+5)^2", 2, ["GCF 3: 3(x² + 10x + 25) = 3(x + 5)²."]);
    CH("2.3", N3, "Which is prime (can't be factored over the integers)?", ["x² + 9", "x² − 9", "x² + 6x + 9", "x² − 6x + 9"], ["A sum of squares doesn't factor."]);
    CH("2.3", N3, "Which is prime?", ["x² + 5x + 3", "x² + 4x + 3", "x² − 2x − 3", "x² + 2x − 3"], ["Nothing multiplies to 3 and adds to 5."]);
    CH("2.3", N3, "Which is a perfect square trinomial?", ["4x² + 20x + 25", "4x² + 10x + 25", "x² + 25", "x² − 10x − 25"], ["(2x)² + 2(2x)(5) + 5²."]);

    /* ===== 2.4 ===== */
    FAC("2.4", N4, "x^3+3x^2+2x+6", "(x+3)(x^2+2)", 2, ["x²(x + 3) + 2(x + 3)."]);
    FAC("2.4", N4, "2x^3-x^2-8x+4", "(2x-1)(x+2)(x-2)", 3, ["x²(2x − 1) − 4(2x − 1) = (2x − 1)(x² − 4)."]);
    FAC("2.4", N4, "x^3-5x^2-9x+45", "(x-5)(x+3)(x-3)", 3, ["x²(x − 5) − 9(x − 5) = (x − 5)(x² − 9)."]);
    FAC("2.4", N4, "3x^3+2x^2-12x-8", "(3x+2)(x+2)(x-2)", 3, ["x²(3x + 2) − 4(3x + 2)."]);
    FAC("2.4", N4, "x^3-x^2+4x-4", "(x-1)(x^2+4)", 2, ["x²(x − 1) + 4(x − 1). x² + 4 is prime."]);
    FAC("2.4", N4, "ax+ay+3x+3y", "(a+3)(x+y)", 2, ["a(x + y) + 3(x + y)."], ["a", "x", "y"]);
    CH("2.4", N4, "When factoring x³ − 5x² − 9x + 45 by grouping, what should you take out of −9x + 45?", ["−9", "9", "−9x", "45"], ["−9(x − 5) matches the first group x²(x − 5)."]);

    /* ===== 2.5 ===== */
    FAC("2.5", N5, "x^3-27", "(x-3)(x^2+3x+9)", 2, ["x³ − 3³: SOAP signs −, +, +."]);
    FAC("2.5", N5, "8x^3+125", "(2x+5)(4x^2-10x+25)", 2, ["(2x)³ + 5³: SOAP signs +, −, +."]);
    FAC("2.5", N5, "54x^3-2", "2(3x-1)(9x^2+3x+1)", 2, ["GCF 2: 2(27x³ − 1)."]);
    FAC("2.5", N5, "x^3+1", "(x+1)(x^2-x+1)", 2, ["x³ + 1³."]);
    FAC("2.5", N5, "64x^3-y^3", "(4x-y)(16x^2+4xy+y^2)", 2, ["(4x)³ − y³."], ["x", "y"]);
    CH("2.5", N5, "In a³ + b³ = (a + b)(a² ___ ab ___ b²), what are the signs?", ["−, +", "+, +", "+, −", "−, −"], ["SOAP: Same, Opposite, Always Positive."]);

    /* ===== 2.6 ===== */
    SET("2.6", CQ, "Solve x² − 3x − 4 = −3x by factoring.", ["2", "-2"], "x^2-4", ["Add 3x: x² − 4 = 0.", "(x + 2)(x − 2) = 0."]);
    SET("2.6", CQ, "Solve 6x² − 10 = −7x − 7 by factoring.", ["1/3", "-3/2"], "6x^2+7x-3", ["6x² + 7x − 3 = 0.", "(3x − 1)(2x + 3) = 0."]);
    SET("2.6", N6, "Solve x² + x − 20 = 0.", ["4", "-5"], "x^2+x-20", ["(x + 5)(x − 4) = 0."]);
    SET("2.6", N6, "Solve 2x² = 8x.", ["0", "4"], "2x^2-8x", ["2x(x − 4) = 0. Don't divide by x."]);
    SET("2.6", N6, "Solve x³ − 9x = 0.", ["0", "3", "-3"], "x^3-9x", ["x(x + 3)(x − 3) = 0."]);
    SET("2.6", N6, "Solve x² − 6x + 9 = 0.", ["3"], "x^2-6x+9", ["(x − 3)² = 0: one solution."]);
    SET("2.6", N6, "Solve 3x² + 5x = 2.", ["1/3", "-2"], "3x^2+5x-2", ["3x² + 5x − 2 = 0 → (3x − 1)(x + 2) = 0."]);
    SET("2.6", N6, "Find the x-intercepts of y = x² − 2x − 8.", ["4", "-2"], "x^2-2x-8", ["(x − 4)(x + 2) = 0."]);
    PT("2.6", CQ, "Find the vertex of y = x² − 2x − 8.", [["1", "-9"]], ["x = −b/(2a) = 2/2 = 1.", "y = 1 − 2 − 8 = −9."]);
    PT("2.6", N6, "Find the vertex of y = 2x² + 8x + 3.", [["-2", "-5"]], ["x = −8/4 = −2.", "y = 8 − 16 + 3 = −5."]);
    PT("2.6", N6, "Find the vertex of y = −x² + 6x − 5.", [["3", "4"]], ["x = −6/(−2) = 3.", "y = −9 + 18 − 5 = 4."]);
    PT("2.6", N6, "What is the vertex of y = −2(x + 1)² + 7?", [["-1", "7"]], ["Vertex form a(x − h)² + k: h = −1, k = 7."]);
    CH("2.6", CQ, "What are the x-intercepts of y = (x − 3)(x + 5)?", ["3 and −5", "−3 and 5", "3 and 5", "−3 and −5"], ["Set each factor to 0: x = 3, x = −5."]);
    CH("2.6", CQ, "A parabola opens down and crosses the x-axis at −1 and 3. Which could be its equation?", ["y = −(x + 1)(x − 3)", "y = (x + 1)(x − 3)", "y = −(x − 1)(x + 3)", "y = (x − 1)(x + 3)"], ["Factors (x + 1)(x − 3) give roots −1 and 3; a < 0 opens down."]);
    CH("2.6", N6, "Where is the axis of symmetry of y = x² − 2x − 8?", ["x = 1", "x = −1", "x = −8", "y = −9"], ["Halfway between the roots −2 and 4."]);
    CH("2.6", N6, "Which is y = x² − 2x − 8 in vertex form?", ["y = (x − 1)² − 9", "y = (x + 1)² − 9", "y = (x − 1)² − 8", "y = (x − 2)² − 8"], ["Vertex (1, −9): y = (x − 1)² − 9. Check: x² − 2x + 1 − 9."]);
  },

  drills: {
    // factor x² + bx + c or ax² + bx + c
    "2.2": k => {
      const g = (x, y) => y ? g(y, x % y) : Math.abs(x);
      let a, r, c2, s, A, B, C;
      do { a = pick([1, 1, 1, 2, 3]); c2 = pick([1, 1, 2, 3]); r = ri(-7, 7); s = ri(-7, 7); A = a * c2; B = a * s + c2 * r; C = r * s; }
      while (!r || !s || !B || g(g(A, B), C) !== 1 || g(a, r) !== 1 || g(c2, s) !== 1);
      const orig = `${A === 1 ? "" : A}x^2${B < 0 ? "" : "+"}${B}x${C < 0 ? "" : "+"}${C}`;
      return {kind:"ask", text:`Factor completely: {{${orig}}}`, fields:[{l:"Answer", t:"expr", a:`(${a === 1 ? "" : a}x${r < 0 ? "" : "+"}${r})(${c2 === 1 ? "" : c2}x${s < 0 ? "" : "+"}${s})`, orig, factor:2}],
        steps:[A === 1 ? `Two numbers that multiply to ${C} and add to ${B}: ${r} and ${s}.` : `ac = ${A * C}; find two numbers that multiply to ${A * C} and add to ${B}, then split the middle and group.`, `→ (${lin(a, r)})(${lin(c2, s)}).`]};
    },
    // solve by factoring
    "2.6": k => {
      const r = ri(-8, 8) || 5, s = ri(-8, 8) || -4, b = -(r + s), c = r * s;
      const eq = `x^2${b === 0 ? "" : (b < 0 ? "" : "+") + (Math.abs(b) === 1 ? (b < 0 ? "-" : "") : b) + "x"}${c === 0 ? "" : (c < 0 ? "" : "+") + c}`;
      return {kind:"ask", text:`Solve {{${eq}}} = 0 by factoring.`, fields:[{l:"x =", t:"set", a:[...new Set([String(r), String(s)])], sol:true, zero:eq}],
        steps:[`Factor: (x ${sgn(-r)})(x ${sgn(-s)}) = 0.`, `x = ${r === s ? r : `${r} or ${s}`}.`]};
    }
  }
});
})();
