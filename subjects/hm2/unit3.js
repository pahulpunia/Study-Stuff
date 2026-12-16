/* Honors Math 2 · Unit 3: Triangles & Geometric Proofs
   Sources: notes 3.0–3.4 and Worksheets 3.0–3.4A (angle equations, congruence statements, isosceles and
   equilateral triangles, proof reasons, quadrilateral properties), plus proof reasons worked in chat. */
(() => {
const pick = a => a[Math.floor(Math.random() * a.length)];
const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

Study.addUnit("hm2", {
  id: "u3",
  name: "Unit 3: Triangles & Proofs",
  short: "Unit 3",
  sections: [
    {id:"3.0", name:"3.0 Angles, Parallel Lines & Transformations"},
    {id:"3.1", name:"3.1 Triangle Congruence & Flowchart Proofs"},
    {id:"3.2", name:"3.2 Triangle Relationships"},
    {id:"3.3", name:"3.3 Two-Column Proofs & CPCTC"},
    {id:"3.4", name:"3.4 Quadrilaterals"}
  ],

  notes: {
    "3.0": [
      {sum:["Complementary angles add to 90°; supplementary angles (a linear pair) add to 180°.", "Vertical angles are congruent.", "Parallel lines cut by a transversal: corresponding and alternate interior angles are congruent; same-side interior angles are supplementary.", "Triangle Angle-Sum: the three angles add to 180°."]},
      {table:{head:["Transformation", "Rule"], rows:[["Rotate 90° counterclockwise about the origin", "(x, y) → (−y, x)"], ["Rotate 90° clockwise", "(x, y) → (y, −x)"], ["Rotate 180°", "(x, y) → (−x, −y)"], ["Reflect across the x-axis", "(x, y) → (x, −y)"], ["Reflect across the y-axis", "(x, y) → (−x, y)"]]}},
      {p:"Slopes help prove shapes on a grid: parallel lines have equal slopes, perpendicular slopes are negative reciprocals (product −1), and the distance formula shows sides are congruent."},
      {check:[{q:"Two angles 5x + 13 and 3x + 7 form a linear pair. Find x.", a:"8x + 20 = 180 → x = 20."}]}
    ],
    "3.1": [
      {sum:["Congruence shortcuts: SSS, SAS, ASA (postulates), AAS and HL (theorems).", "SAS needs the INCLUDED angle (between the two sides); ASA needs the included side.", "SSA and AAA do NOT prove congruence.", "Third Angle Theorem: if two angles match, the third angles match too.", "Reflexive property: a shared side is congruent to itself (mark it with an X)."]},
      {p:"Flowchart proofs: put each pair of congruent parts in its own bubble with its reason, then draw arrows to the conclusion bubble with the triangle congruence and its shortcut. The order of letters in a congruence statement must match the corresponding vertices."},
      {ex:{q:"m∠P = (2x²)° and m∠T = (4x² − 32)° are corresponding angles of congruent triangles. Find the angle.", a:["2x² = 4x² − 32 → 2x² = 32 → x = ±4.", "m∠P = 2(16) = 32°."]}},
      {check:[{q:"Two triangles share a side and have two pairs of congruent sides. Which shortcut?", a:"SSS (the shared side by the reflexive property)."}]}
    ],
    "3.2": [
      {sum:["By sides: equilateral (all 3), isosceles (at least 2), scalene (none). An equilateral triangle also counts as isosceles.", "By angles: acute, right, obtuse, equiangular.", "Isosceles Triangle Theorem: the base angles (opposite the congruent legs) are congruent.", "Equilateral = equiangular: every angle is 60°.", "The longest side is across from the largest angle, and the shortest side across from the smallest."]},
      {ex:{q:"An isosceles triangle has a 40° vertex angle. Find the base angles.", a:["(180 − 40) ÷ 2 = 70° each."]}},
      {ex:{q:"An equilateral triangle has sides 4x − 3 and 2x + 11. Find its perimeter.", a:["4x − 3 = 2x + 11 → x = 7.", "Side = 25, perimeter = 75."]}},
      {check:[{q:"In △ABC, AB = 4, BC = 9, AC = 12. Which angle is largest?", a:"∠B, across from the longest side AC."}]}
    ],
    "3.3": [
      {sum:["Two-column proof: statements on the left, reasons on the right. Start with the givens, end with the prove statement.", "Common reasons: Given, Reflexive property, Vertical angles are congruent, Alternate interior angles theorem, Definition of midpoint / angle bisector / perpendicular.", "CPCTC: corresponding parts of congruent triangles are congruent. Use it AFTER proving the triangles congruent.", "Overlapping triangles: redraw them separately and look for a shared side or angle."]},
      {ex:{q:"Given: BA ∥ CD and BA ≅ DC. Prove △ABD ≅ △CDB.", a:["BA ∥ CD, BA ≅ DC (Given).", "∠ABD ≅ ∠CDB (Alternate interior angles theorem).", "BD ≅ DB (Reflexive property).", "△ABD ≅ △CDB (SAS)."]}},
      {warn:"You can't use CPCTC to prove the triangles themselves are congruent; it only comes after."},
      {check:[{q:"Given AE ≅ CE and BE ≅ DE where the segments cross at E. What gives the third part?", a:"∠AEB ≅ ∠CED (vertical angles) → SAS."}]}
    ],
    "3.4": [
      {sum:["Parallelogram: opposite sides parallel and congruent, opposite angles congruent, consecutive angles supplementary, diagonals bisect each other.", "Rectangle: a parallelogram with 4 right angles; diagonals are congruent.", "Rhombus: a parallelogram with 4 congruent sides; diagonals are perpendicular and bisect the angles.", "Square: both a rectangle and a rhombus.", "Trapezoid: exactly one pair of parallel sides. Isosceles trapezoid: congruent legs, congruent base angles, congruent diagonals."]},
      {ex:{q:"In a parallelogram, m∠B = (x² + 7x + 2)° and m∠D = (2x² + 3x + 2)° are opposite angles. Find x (x > 0) and the angle.", a:["Opposite angles are congruent: 2x² + 3x + 2 = x² + 7x + 2.", "x² − 4x = 0 → x = 4.", "m∠B = 16 + 28 + 2 = 46°."]}},
      {check:[{q:"Is every square a rhombus?", a:"Yes: it's a parallelogram with 4 congruent sides."}]}
    ]
  },

  problems(k){
    const N = (sec, src, text, a, steps, l) => k.ask([sec], src, text, [{l:l || "Answer", t:"num", a:String(a)}], [].concat(steps));
    const NS = (sec, src, text, pairs, steps) => k.ask([sec], src, text, pairs.map(([l, a]) => ({l, t:"num", a:String(a)})), [].concat(steps));
    const PT = (sec, src, text, pts, steps) => k.ask([sec], src, text, [{l:"Point", t:"pts", a:pts, ph:"(x, y)"}], [].concat(steps));
    const R = (sec, src, text, a, steps) => k.ask([sec], src, text, [{l:"Answer", t:"expr", a, rad:true, v:[]}], [].concat(steps));
    const CH = (sec, src, text, opts, steps) => k.choice([sec], src, text, opts, opts[0], [].concat(steps), {shuffle:true});
    const W0 = "Worksheet 3.0", W1 = "Worksheet 3.1", W2 = "Worksheet 3.2", W3 = "Worksheet 3.3", W4 = "Worksheet 3.4A", N1 = "3.1 Notes", N2 = "3.2 Notes", N3 = "3.3 Notes", N4 = "3.4 Notes", N0 = "3.0 Notes";
    const SHORT = ["SSS", "SAS", "ASA", "AAS", "HL", "Not enough information"];
    const why = (sec, src, text, a, steps) => k.choice([sec], src, text, SHORT, a, [].concat(steps));

    /* ===== 3.0 ===== */
    N("3.0", W0, "Angles 6x and 4x + 10 are complementary. Find x.", 8, ["6x + 4x + 10 = 90 → 10x = 80."], "x =");
    N("3.0", W0, "Angles 5x + 13 and 3x + 7 form a linear pair. Find x.", 20, ["8x + 20 = 180 → x = 20."], "x =");
    N("3.0", W0, "A triangle has angles x, 40° and 80°. Find x.", 60, ["180 − 40 − 80."], "x =");
    N("3.0", W0, "A triangle has angles 96°, 2x and x + 12. Find x.", 24, ["96 + 3x + 12 = 180 → 3x = 72."], "x =");
    N("3.0", N0, "Vertical angles measure (3x + 5)° and (5x − 57)°. Find x.", 31, ["3x + 5 = 5x − 57 → 2x = 62."], "x =");
    N("3.0", N0, "Two parallel lines are cut by a transversal. Same-side interior angles are (2x + 10)° and (3x − 5)°. Find x.", 35, ["Same-side interior angles are supplementary: 5x + 5 = 180."], "x =");
    N("3.0", N0, "Alternate interior angles are (4x − 18)° and (2x + 30)°. Find x.", 24, ["They're congruent: 4x − 18 = 2x + 30."], "x =");
    PT("3.0", W0, "Rotate C(5, 3) 90° counterclockwise about the origin.", [["-3", "5"]], ["(x, y) → (−y, x)."]);
    PT("3.0", W0, "Rotate A(8, −4) 180° about the origin.", [["-8", "4"]], ["(x, y) → (−x, −y)."]);
    PT("3.0", W0, "Rotate B(8, 1) 90° clockwise about the origin.", [["1", "-8"]], ["(x, y) → (y, −x)."]);
    PT("3.0", W0, "Reflect C(5, 3) across the line x = 1.", [["-3", "3"]], ["5 is 4 to the right of x = 1, so go 4 to the left: x = −3."]);
    PT("3.0", W0, "Translate C(5, 3) 5 units down and 12 units right.", [["17", "-2"]], ["(5 + 12, 3 − 5)."]);
    CH("3.0", W0, "A(1, 1), B(2, 3), C(5, 3), D(4, 1). Why is ABCD a parallelogram?", ["AB and CD both have slope 2, and BC and DA both have slope 0", "All four of its sides have the same slope of 2", "AB and BC are perpendicular, so the angles are right", "Its diagonals are congruent and cross at their midpoints"], ["Opposite sides with equal slopes are parallel."]);
    CH("3.0", W0, "A rhombus has vertices A(1, 4), B(6, 6), C(4, 1), D(−1, −1). What are the slopes of diagonals AC and BD?", ["−1 and 1, so they're perpendicular", "1 and 1, so they're parallel", "−1 and −1, so they're parallel", "2 and −1/2, so they're perpendicular"], ["AC: (1 − 4)/(4 − 1) = −1. BD: (−1 − 6)/(−1 − 6) = 1.", "Product −1 → perpendicular."]);
    R("3.0", W0, "Find the length of side AB for A(1, 4) and B(6, 6). Give the exact value.", "sqrt(29)", ["√(5² + 2²) = √29."]);
    CH("3.0", N0, "Perpendicular lines have slopes that are", ["negative reciprocals", "equal to each other", "opposites (same size, other sign)", "reciprocals (flipped)"], ["Like 2 and −1/2: their product is −1."]);

    /* ===== 3.1 ===== */
    NS("3.1", N1, "Corresponding angles of congruent triangles measure (2x²)° and (4x² − 32)°. Find x (positive) and the angle.", [["x =", 4], ["Angle", 32]], ["2x² = 32 → x = ±4.", "2(16) = 32°."]);
    NS("3.1", W1, "Corresponding angles measure (y²)° and (3y² − 72)°. Find y (positive) and the angle.", [["y =", 6], ["Angle", 36]], ["2y² = 72 → y = 6.", "6² = 36°."]);
    NS("3.1", W1, "Corresponding angles measure (3y²)° and (12y² − 144)°. Find y (positive) and the angle.", [["y =", 4], ["Angle", 48]], ["9y² = 144 → y = 4.", "3(16) = 48°."]);
    NS("3.1", W1, "Corresponding angles measure (2x²)° and (3x² − 64)°. Find x (positive) and the angle.", [["x =", 8], ["Angle", 128]], ["x² = 64 → x = 8.", "2(64) = 128°."]);
    NS("3.1", W1, "ABCD ≅ PQRS with BC = 6x + 5 and QR = 5x + 7. Find x and BC.", [["x =", 2], ["BC =", 17]], ["Corresponding sides: 6x + 5 = 5x + 7."]);
    NS("3.1", W1, "△JKL ≅ △MNP with m∠L = (x² + 10)° and m∠P = (2x² + 1)°. Find x (positive) and m∠L.", [["x =", 3], ["m∠L", 19]], ["x² + 10 = 2x² + 1 → x² = 9.", "9 + 10 = 19°."]);
    why("3.1", N1, "Two sides and the angle between them match in both triangles. Which shortcut proves them congruent?", "SAS", ["The angle is included between the two sides."]);
    why("3.1", N1, "All three pairs of sides match. Which shortcut?", "SSS", ["Three sides."]);
    why("3.1", N1, "Two angles and the side between them match. Which shortcut?", "ASA", ["The side is included between the angles."]);
    why("3.1", N1, "Two angles and a side NOT between them match. Which shortcut?", "AAS", ["The side is non-included."]);
    why("3.1", N1, "Two right triangles have congruent hypotenuses and one pair of congruent legs. Which shortcut?", "HL", ["Hypotenuse-Leg, only for right triangles."]);
    why("3.1", N1, "Two triangles have all three pairs of angles congruent, but no sides are marked. Which shortcut?", "Not enough information", ["AAA shows the same shape, not the same size."]);
    why("3.1", N1, "Two sides and a non-included angle match. Which shortcut?", "Not enough information", ["SSA isn't a congruence shortcut."]);
    why("3.1", W1, "Two triangles share a side, and the other two pairs of sides are marked congruent. Which shortcut?", "SSS", ["The shared side matches by the reflexive property."]);
    why("3.1", W1, "Two segments cross at their midpoints, forming two triangles. Which shortcut proves the triangles congruent?", "SAS", ["Midpoints give two pairs of sides; vertical angles give the included angle."]);
    CH("3.1", N1, "△ABC ≅ △DEF. Which angle corresponds to ∠B?", ["∠E", "∠D", "∠F", "∠C"], ["Letters match in order: A↔D, B↔E, C↔F."]);
    CH("3.1", N1, "If two angles of one triangle are congruent to two angles of another, what does the Third Angle Theorem say?", ["The third angles are congruent too", "The triangles are congruent", "The triangles are right triangles", "The sides are congruent"], ["The angle sum is always 180°."]);
    CH("3.1", W1, "Which pair of conditions does NOT prove two triangles congruent?", ["SSA", "SAS", "ASA", "AAS"], ["SSA can make two different triangles."]);

    /* ===== 3.2 ===== */
    N("3.2", N2, "An isosceles triangle has a 40° vertex angle. Find each base angle.", 70, ["(180 − 40) ÷ 2."], "Base angle");
    N("3.2", W2, "An isosceles triangle has 35° base angles. Find the vertex angle.", 110, ["180 − 2(35)."], "Vertex angle");
    NS("3.2", W2, "An equilateral triangle has sides 4x − 3 and 2x + 11. Find x and the perimeter.", [["x =", 7], ["Perimeter", 75]], ["4x − 3 = 2x + 11 → x = 7.", "Side 25 → perimeter 75."]);
    N("3.2", W2, "An equilateral triangle has a perimeter of 111. Find the length of one side.", 37, ["111 ÷ 3."], "Side");
    N("3.2", N2, "Each angle of an equilateral triangle measures", 60, ["Equilateral = equiangular: 180 ÷ 3."], "Degrees");
    N("3.2", W2, "An isosceles triangle has base angles (3x + 10)° and (5x − 20)°. Find x.", 15, ["Base angles are congruent: 3x + 10 = 5x − 20."], "x =");
    N("3.2", W2, "An isosceles triangle has a vertex angle of (2x)° and base angles of (x + 12)° each. Find x.", 39, ["2x + 2(x + 12) = 180 → 4x = 156."], "x =");
    CH("3.2", N2, "In △ABC, AB = 4, BC = 9, AC = 12. Which angle is largest?", ["∠B", "∠A", "∠C", "They're equal"], ["Largest angle is across from the longest side, AC."]);
    CH("3.2", N2, "In △ABC, AB = 4, BC = 9, AC = 12. Which angle is smallest?", ["∠C", "∠A", "∠B", "They're equal"], ["Smallest angle is across from the shortest side, AB."]);
    CH("3.2", W2, "In △ABC, AB = BC = 10 and AC = 12. Which angle is largest?", ["∠B", "∠A", "∠C", "∠A and ∠C"], ["AC = 12 is longest; it's across from ∠B."]);
    CH("3.2", W2, "Classify a triangle with sides 15, 15 and 18.", ["Isosceles", "Equilateral", "Scalene", "Right"], ["Two equal sides."]);
    CH("3.2", N2, "Is an equilateral triangle also isosceles?", ["Always", "Sometimes", "Never", "Only if it's a right triangle"], ["Isosceles means at least two congruent sides."]);
    CH("3.2", N2, "Can a base angle of an isosceles triangle be obtuse?", ["No, because two obtuse angles would add to more than 180°", "Yes, as long as the vertex angle is small enough", "Yes, because base angles can be any size", "Only when the triangle is also a right triangle"], ["Both base angles are equal, so both would be obtuse."]);
    CH("3.2", N2, "A right triangle is ___ isosceles.", ["sometimes", "always", "never", "only when acute"], ["A 45-45-90 triangle is; a 30-60-90 isn't."]);
    CH("3.2", W2, "In right △EDF with the right angle at D, is EF the longest side?", ["Yes, it's across from the 90° angle, the largest angle", "No, one of the legs is always the longest side", "Only if the triangle is also isosceles", "You can't tell without the side lengths"], ["The hypotenuse is always the longest side."]);

    /* ===== 3.3 ===== */
    const REASON = ["Given", "Reflexive property", "Vertical angles are congruent", "Alternate interior angles theorem", "Definition of midpoint", "Definition of angle bisector", "CPCTC", "All right angles are congruent"];
    const reason = (src, text, a, steps) => k.choice(["3.3"], src, text, REASON, a, [].concat(steps));
    reason(W3, "In a proof, BD ≅ DB is justified by", "Reflexive property", ["A segment is congruent to itself."]);
    reason(W3, "Two lines cross at E. ∠AEB ≅ ∠CED is justified by", "Vertical angles are congruent", ["They're across from each other at the crossing."]);
    reason(W3, "BA ∥ CD with transversal BD. ∠ABD ≅ ∠CDB is justified by", "Alternate interior angles theorem", ["Parallel lines make congruent alternate interior angles."]);
    reason(W3, "M is the midpoint of AB, so AM ≅ MB. The reason is", "Definition of midpoint", ["A midpoint splits a segment into two congruent parts."]);
    reason(W3, "DC bisects ∠BCA, so ∠BCD ≅ ∠ACD. The reason is", "Definition of angle bisector", ["A bisector splits an angle into two congruent angles."]);
    reason(W3, "After proving △ABC ≅ △EDC, the statement AB ≅ ED is justified by", "CPCTC", ["Corresponding parts of congruent triangles are congruent."]);
    reason(W3, "∠1 and ∠2 are both right angles, so ∠1 ≅ ∠2. The reason is", "All right angles are congruent", ["Every right angle is 90°."]);
    why("3.3", W3, "Given: BC ≅ DA and ∠CBD ≅ ∠ADB. Which shortcut proves △BCD ≅ △DAB?", "SAS", ["BD ≅ DB (reflexive) is the third part, and the angle is between the sides."]);
    why("3.3", W3, "Given: AD ≅ BC and AC ≅ BD, with DC shared. Which shortcut proves △ADC ≅ △BCD?", "SSS", ["DC ≅ CD by the reflexive property."]);
    why("3.3", W3, "Given: DC bisects ∠BCA and ∠BDC ≅ ∠ADC. Which shortcut proves △BDC ≅ △ADC?", "ASA", ["∠BCD ≅ ∠ACD (bisector), DC ≅ DC (reflexive) between the two angles."]);
    why("3.3", W3, "Given: WZ ∥ XY and ∠X ≅ ∠Z, with diagonal WY. Which shortcut proves △XYW ≅ △ZWY?", "AAS", ["∠ZWY ≅ ∠XYW (alternate interior), WY ≅ YW (reflexive), not between the angles."]);
    CH("3.3", W3, "△MPQ ≅ △EDF, ∠Q is a right angle and m∠P = 44°. Find m∠E.", ["46°", "44°", "90°", "136°"], ["E corresponds to M (letters in order), and m∠M = 90° − 44° = 46°."]);
    CH("3.3", N3, "When can you use CPCTC in a proof?", ["Only after the triangles are proven congruent", "As the very first step, right after the givens", "As the reason that the triangles are congruent", "Whenever two angles in the figure look equal"], ["It's a consequence of congruence, not a way to prove it."]);
    CH("3.3", N3, "What is the first statement of a two-column proof?", ["The given information", "The prove statement", "CPCTC", "The congruence shortcut"], ["Start with the givens, end with what you're proving."]);

    /* ===== 3.4 ===== */
    NS("3.4", N4, "A parallelogram has opposite angles (4t + 13)° and (8t − 23)°. Find t and the angle.", [["t =", 9], ["Angle", 49]], ["Opposite angles are congruent: 4t + 13 = 8t − 23 → t = 9.", "4(9) + 13 = 49°."]);
    NS("3.4", W4, "In a parallelogram, m∠B = (x² + 7x + 2)° and m∠D = (2x² + 3x + 2)° are opposite angles. Find x (x > 0) and m∠B.", [["x =", 4], ["m∠B", 46]], ["x² − 4x = 0 → x = 4.", "16 + 28 + 2 = 46°."]);
    NS("3.4", N4, "Parallelogram ABCD has AD = 10x² − 30x + 4 and BC = 2x² + 2x + 4. Find x (x > 0) and AD.", [["x =", 4], ["AD =", 44]], ["Opposite sides are congruent: 8x² − 32x = 0 → x = 4.", "160 − 120 + 4 = 44."]);
    k.ask(["3.4"], W4, "Isosceles trapezoid XYZW has base angles (a² + 15)° and (2a² − 65)°. Find a (positive, simplified radical).", [{l:"a =", t:"expr", a:"4sqrt(5)", rad:true, v:[]}], ["Base angles are congruent: a² = 80.", "a = √80 = 4√5."]);
    N("3.4", N4, "Consecutive angles of a parallelogram are (3x)° and (x + 20)°. Find x.", 40, ["Consecutive angles are supplementary: 4x + 20 = 180."], "x =");
    CH("3.4", N4, "Which quadrilateral always has perpendicular diagonals?", ["Rhombus", "Rectangle", "Parallelogram", "Isosceles trapezoid"], ["A rhombus's diagonals are perpendicular (and so are a square's)."]);
    CH("3.4", N4, "Which quadrilateral always has congruent diagonals?", ["Rectangle", "Rhombus", "Parallelogram", "Kite"], ["Rectangles (and squares, and isosceles trapezoids)."]);
    CH("3.4", N4, "Which has exactly one pair of parallel sides?", ["Trapezoid", "Parallelogram", "Rhombus", "Rectangle"], ["The rest have two pairs."]);
    CH("3.4", W4, "Every square is a rhombus.", ["True", "False, a square has right angles", "False, a rhombus has right angles", "Only sometimes"], ["A square has 4 congruent sides, so it's a rhombus (and a rectangle)."]);
    CH("3.4", W4, "Every rhombus is a square.", ["False", "True", "True only for rhombi with congruent diagonals", "True when its sides are equal"], ["A rhombus doesn't need right angles."]);
    CH("3.4", W4, "Diagonals bisect each other in which shapes?", ["All parallelograms, including rectangles and rhombi", "Only squares, since their sides are all equal", "Only trapezoids and isosceles trapezoids", "Only rectangles, since their angles are right"], ["That's a parallelogram property."]);
    CH("3.4", W4, "Consecutive angles are supplementary in a", ["parallelogram", "kite", "trapezoid only", "any quadrilateral"], ["Opposite sides are parallel, so same-side interior angles are supplementary."]);
    CH("3.4", N4, "On the quadrilateral Venn diagram, where does the square go?", ["Where rectangles and rhombi overlap", "Inside the trapezoids, with no overlap", "Inside the kites only, apart from the rest", "Outside the parallelograms circle"], ["A square is both a rectangle and a rhombus."]);
  },

  drills: {
    // isosceles and triangle-sum angle problems
    "3.2": k => {
      if (Math.random() < 0.5){
        const v = 2 * ri(10, 70), b = (180 - v) / 2;
        return {kind:"ask", text:`An isosceles triangle has a ${v}° vertex angle. Find each base angle.`, fields:[{l:"Base angle", t:"num", a:String(b)}], steps:[`(180 − ${v}) ÷ 2 = ${b}°.`]};
      }
      const x = ri(5, 30), a = ri(2, 4), c = ri(1, 30), d = 180 - (a * x + c) - x * 1 - 10;
      if (d <= 0) return {kind:"ask", text:"An equilateral triangle has sides 3x + 4 and 5x − 6. Find x.", fields:[{l:"x =", t:"num", a:"5"}], steps:["3x + 4 = 5x − 6 → x = 5."]};
      return {kind:"ask", text:`A triangle has angles (${a}x + ${c})°, (x + 10)° and ${d}°. Find x.`, fields:[{l:"x =", t:"num", a:String(x)}], steps:[`(${a}x + ${c}) + (x + 10) + ${d} = 180.`, `${a + 1}x + ${c + 10 + d} = 180 → x = ${x}.`]};
    }
  }
});
})();
