/* Honors Math 2 · Unit 5: Similarity
   Sources: notes 5.2–5.3, Worksheets 5.1–5.3 (dilations, proportions, area/perimeter scaling, indirect
   measurement, AA~/SAS~/SSS~), and similarity problems worked in chat. */
(() => {
const pick = a => a[Math.floor(Math.random() * a.length)];
const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

Study.addUnit("hm2", {
  id: "u5",
  name: "Unit 5: Similarity",
  short: "Unit 5",
  sections: [
    {id:"5.1", name:"5.1 Dilations & Ratios"},
    {id:"5.2", name:"5.2 Proportions & Similar Figures"},
    {id:"5.3", name:"5.3 Similar Triangles (AA~, SAS~, SSS~)"}
  ],

  notes: {
    "5.1": [
      {sum:["A dilation by scale factor k from the origin: (x, y) → (kx, ky).", "k > 1 enlarges, 0 < k < 1 reduces.", "Similar figures: same shape, angles congruent, sides proportional.", "Scale factor = new length ÷ original length."]},
      {ex:{q:"Dilate A(0, 0), B(3, 4), C(3, 0) by a factor of 2.", a:["A′(0, 0), B′(6, 8), C′(6, 0).", "Sides double: 3-4-5 becomes 6-8-10."]}},
      {check:[{q:"Are all circles similar?", a:"Yes: any circle is a dilation of any other."}]}
    ],
    "5.2": [
      {sum:["A proportion sets two ratios equal; solve with cross products.", "Keep grouped expressions in parentheses when cross-multiplying: 4/(x + 2) = 3/x → 4x = 3(x + 2).", "If the scale factor is k, perimeters scale by k and areas by k².", "Indirect measurement: similar triangles from shadows or mirrors."]},
      {ex:{q:"△ABC ~ △DEF with BC = 4 and EF = 12. △ABC has perimeter 42 and area 96 mm². Find △DEF's perimeter and area.", a:["k = 12/4 = 3.", "Perimeter: 42 · 3 = 126.", "Area: 96 · 3² = 864 mm²."]}},
      {ex:{q:"A 6-ft man casts a 4-ft shadow when a tree casts a 10-ft shadow. How tall is the tree?", a:["6/4 = h/10.", "h = 15 ft."]}},
      {check:[{q:"Two similar polygons have areas 40 and 360. What's the ratio of their sides?", a:"√(40/360) = √(1/9) = 1/3, so 1:3."}]}
    ],
    "5.3": [
      {sum:["AA~: two pairs of congruent angles.", "SAS~: two pairs of proportional sides and the INCLUDED angles congruent.", "SSS~: all three pairs of sides in the same ratio.", "These aren't the congruence postulates: similarity only needs the same shape.", "Write the similarity statement with matching vertices in order."]},
      {ex:{q:"Sides 4, 6, 8 and 6, 9, 12. Similar?", a:["4/6 = 6/9 = 8/12 = 2/3.", "Similar by SSS~, scale factor 3/2 (smaller to larger)."]}},
      {ex:{q:"Two triangles share ∠N = 67°. One has angles 25°, 88°, 67°; the other 22°, 91°, 67°. Similar?", a:["Only one pair of angles matches.", "Not similar (AA~ fails)."]}},
      {check:[{q:"Two triangles share ∠L, with LX/LG = 1/4 and LY/LB = 3/8. Similar?", a:"No: the ratios differ, so SAS~ fails."}]}
    ]
  },

  problems(k){
    const N = (sec, src, text, a, steps, f = {}) => k.ask([sec], src, text, [Object.assign({l:f.l || "Answer", t:"num", a:String(a)}, f)], [].concat(steps));
    const NS = (sec, src, text, pairs, steps) => k.ask([sec], src, text, pairs.map(([l, a]) => ({l, t:"num", a:String(a)})), [].concat(steps));
    const SET = (sec, src, text, a, zero, steps) => k.ask([sec], src, text, [{l:"x =", t:"set", a, sol:true, zero}], [].concat(steps));
    const PT = (sec, src, text, pts, steps) => k.ask([sec], src, text, [{l:"Points", t:"pts", a:pts, ph:"(x, y), (x, y), …"}], [].concat(steps));
    const CH = (sec, src, text, opts, steps) => k.choice([sec], src, text, opts, opts[0], [].concat(steps), {shuffle:true});
    const W1 = "Worksheet 5.1", W2 = "Worksheet 5.2", W3 = "Worksheet 5.3", N2 = "5.2 Notes", N3 = "5.3 Notes", CW = "Class Practice", FR = "Final Review #1";
    const SIM = ["AA~", "SAS~", "SSS~", "Not similar"];
    const sim = (src, text, a, steps) => k.choice(["5.3"], src, text, SIM, a, [].concat(steps));

    /* ===== 5.1 ===== */
    PT("5.1", W1, "Dilate A(0, 0), B(3, 4), C(3, 0) by a scale factor of 2 from the origin.", [["0", "0"], ["6", "8"], ["6", "0"]], ["Multiply every coordinate by 2."]);
    NS("5.1", W1, "△ABC with A(0, 0), B(3, 4), C(3, 0) is dilated by 2. Find the new perimeter and area.", [["Perimeter", 24], ["Area", 24]], ["The new sides are 6, 8, 10: perimeter 24.", "Area ½ · 6 · 8 = 24 (the original area 6 times 2²)."]);
    PT("5.1", FR, "Dilate A(−1, −1), B(3, −1), C(−1, −2) by 3 from the origin.", [["-3", "-3"], ["9", "-3"], ["-3", "-6"]], ["Multiply every coordinate by 3."]);
    N("5.1", W1, "A shape is enlarged by 3 and then that image is reduced by ½. What single scale factor does that equal?", "3/2", ["3 · ½ = 3/2."], {l:"Scale factor"});
    CH("5.1", W1, "A rectangle 10 × 4 and a rectangle 8 × 3. Are they similar?", ["No, because 10/8 ≠ 4/3", "Yes, because all rectangles are similar", "Yes, scale factor 5/4", "Yes, because all their angles are 90°"], ["10/8 = 1.25 but 4/3 ≈ 1.33: sides aren't proportional."]);
    CH("5.1", W1, "All squares are similar.", ["Always", "Sometimes", "Never", "Only if they're congruent"], ["Every square has 90° angles and sides in ratio 1:1:1:1."]);
    CH("5.1", W1, "Two rectangles are similar.", ["Sometimes", "Always", "Never", "Only if they're squares"], ["Their angles always match, but their sides may not be proportional."]);
    CH("5.1", W1, "All circles are similar.", ["Always", "Sometimes", "Never", "Only with equal radii"], ["One circle is always a dilation of another."]);
    CH("5.1", W1, "A triangle with sides 6, 9, 12 is reduced to one with sides 4, 6, 8. Student A says the scale factor is 3/2, student B says 2/3. Who is right?", ["B, because new ÷ original = 4/6 = 2/3", "A, because original ÷ new = 6/4 = 3/2", "Both, because either order works", "Neither, because the sides aren't proportional"], ["Scale factor goes from the original to the image."]);

    /* ===== 5.2 ===== */
    SET("5.2", N2, "Solve 4/(x + 2) = 3/x.", ["6"], "4x-3(x+2)", ["Cross-multiply: 4x = 3(x + 2) → x = 6."]);
    SET("5.2", W2, "Solve x/20 = (x + 2)/24.", ["10"], "24x-20(x+2)", ["24x = 20x + 40 → x = 10."]);
    SET("5.2", W2, "Solve x/3 = 12/x.", ["6", "-6"], "x^2-36", ["x² = 36 → x = ±6 (two real solutions)."]);
    SET("5.2", W2, "Solve (x − 1)/4 = 5/(x + 1).", ["sqrt(21)", "-sqrt(21)"], "(x-1)(x+1)-20", ["x² − 1 = 20 → x² = 21.", "x = ±√21."]);
    SET("5.2", W2, "Solve 2/(x − 3) = 6/(x + 1).", ["5"], "2(x+1)-6(x-3)", ["2x + 2 = 6x − 18 → x = 5."]);
    NS("5.2", N2, "△ABC ~ △DEF with BC = 4 and EF = 12. △ABC has perimeter 42 and area 96 mm². Find △DEF's perimeter and area.", [["Perimeter", 126], ["Area (mm²)", 864]], ["k = 3.", "42 · 3 = 126; 96 · 9 = 864."]);
    N("5.2", W2, "Two FOR SALE signs are similar with a 5:3 ratio. The large sign's perimeter is 60 in. Find the small sign's perimeter.", 36, ["60 · 3/5 = 36 in."], {l:"in"});
    N("5.2", W2, "A figure with area 17 mm² is enlarged by a scale factor of 5. Find the new area.", 425, ["Areas scale by 5² = 25: 17 · 25."], {l:"mm²"});
    CH("5.2", W2, "Similar pentagons have areas 40 ft² and 360 ft². What's the ratio of their sides, small to large?", ["1:3", "1:9", "1:81", "3:1"], ["Area ratio 1:9 → side ratio √9 = 3."]);
    CH("5.2", W2, "Two similar figures have a side ratio of 3/4. What's the ratio of their areas?", ["9/16", "3/4", "6/8", "27/64"], ["Square the scale factor."]);
    N("5.2", W2, "A polygon is enlarged so its area becomes 900 cm². The scale factor was 3. What was the original area?", 100, ["900 ÷ 3² = 100."], {l:"cm²"});
    N("5.2", W2, "A 6-ft man casts a 4-ft shadow. At the same time a tree casts a 10-ft shadow. How tall is the tree?", 15, ["6/4 = h/10 → h = 15."], {l:"ft"});
    N("5.2", W2, "Victoria is 5 ft tall and casts a 12-ft shadow. A flagpole casts a 70-ft shadow. How tall is the flagpole, to the nearest tenth?", 29.2, ["5/12 = h/70 → h = 350/12 ≈ 29.2."], {l:"ft", places:1});
    N("5.2", W2, "Natasha's eyes are 5.5 ft high. She stands 4 ft from a mirror on the ground and sees the top of a tree that's 24 ft from the mirror. How tall is the tree?", 33, ["The angles at the mirror match, so the triangles are similar.", "5.5/4 = h/24 → h = 33."], {l:"ft"});
    NS("5.2", W2, "In a bowtie of similar triangles, sides 20 and 24 match sides x and x + 2 (20 ↔ x, 24 ↔ x + 2). Find x.", [["x =", 10]], ["20/24 = x/(x + 2) → 20x + 40 = 24x → x = 10."]);
    N("5.2", W2, "Two similar triangles have corresponding sides AC = 3 and DF = 5. The smaller triangle's perimeter is 18. Find the larger perimeter.", 30, ["18 · 5/3 = 30."], {l:"Perimeter"});

    /* ===== 5.3 ===== */
    sim(CW, "Triangle 1 has sides 4, 6, 8. Triangle 2 has sides 6, 9, 12. Similar? Which reason?", "SSS~", ["4/6 = 6/9 = 8/12 = 2/3."]);
    sim(CW, "Two triangles have congruent vertical angles at Q. The sides around them are 9 & 6 in one and 12 & 8 in the other. Similar? Which reason?", "SAS~", ["9/12 = 6/8 = 3/4, and the vertical angles are the included angles."]);
    sim(CW, "Two triangles share ∠L. LX/LG = 1/4 and LY/LB = 3/8. Similar? Which reason?", "Not similar", ["The ratios aren't equal, so SAS~ fails."]);
    sim(CW, "Triangle LMN has angles 25°, 88°, 67°. Triangle BCN has angles 22°, 91°, 67°. Similar? Which reason?", "Not similar", ["Only the 67° angle matches."]);
    sim(N3, "Two triangles each have a 40° angle and a 75° angle. Similar? Which reason?", "AA~", ["Two pairs of angles."]);
    sim(N3, "A segment parallel to one side of a triangle cuts off a smaller triangle. Similar? Which reason?", "AA~", ["Corresponding angles from the parallel lines, plus the shared angle."]);
    sim(CW, "In △JKL, the 70° angle is at K, and the sides given are KJ = 2 and JL = 3. The other triangle has 70° with sides 4 and 6. Similar? Which reason?", "Not similar", ["The 70° angle isn't between KJ and JL, so SAS~ doesn't apply."]);
    sim(W3, "Two right triangles have legs 5 & 12 and 10 & 24. Similar? Which reason?", "SAS~", ["5/10 = 12/24 = 1/2 with the right angles between them."]);
    N("5.3", CW, "Triangle 1 (sides 4, 6, 8) ~ triangle 2 (sides 6, 9, 12). What is the scale factor from smaller to larger?", "3/2", ["6/4 = 3/2."], {l:"Scale factor"});
    CH("5.3", N3, "Which is NOT a way to prove triangles similar?", ["ASA~", "AA~", "SAS~", "SSS~"], ["AA~ already covers any two angles; there's no ASA~."]);
    CH("5.3", W3, "Someone says ABCD ~ EFGH by AA~ because two pairs of angles match. What's wrong?", ["AA~ only works for triangles", "Nothing", "They need three pairs of angles", "They need SSS~ instead"], ["Quadrilaterals need all angles congruent AND all sides proportional."]);
    CH("5.3", W3, "△ABC has AB = 4 and AC = 5; △DEF has DE = 6. A student writes 4/6 = 5/x to find DF. When is that right?", ["When AB ↔ DE and AC ↔ DF are corresponding sides", "Always, as long as both triangles are labeled", "Never, because you have to use the perimeters", "Only when both triangles are right triangles"], ["Proportions must pair corresponding sides."]);
    k.ask(["5.3"], W3, "△ABC ~ △ADE (DE ∥ BC) with AD = 8, AB = 20, DE = 15. Find BC.", [{l:"BC =", t:"num", a:"75/2"}], ["8/20 = 15/BC → BC = 37.5."]);
    k.ask(["5.3"], W3, "In △QRS, TU ∥ QS with T on RQ and U on RS. RT = 6, TQ = 4 and RU = 9. Find US.", [{l:"US =", t:"num", a:"6"}], ["Triangle Proportionality: RT/TQ = RU/US.", "6/4 = 9/US → US = 6."]);
  },

  drills: {
    "5.2": k => {
      const a = ri(2, 9), b = ri(2, 9), m = ri(2, 6), c = a * m, x = b * m;
      if (Math.random() < 0.5)
        return {kind:"ask", text:`Solve ${a}/${b} = ${c}/x.`, fields:[{l:"x =", t:"num", a:String(x)}], steps:[`Cross-multiply: ${a}x = ${b * c}.`, `x = ${x}.`]};
      const k1 = ri(2, 5), P = ri(10, 40), A = ri(5, 30);
      return {kind:"ask", text:`Two similar figures have scale factor ${k1}. The smaller has perimeter ${P} and area ${A}. Find the larger's perimeter and area.`, fields:[{l:"Perimeter", t:"num", a:String(P * k1)}, {l:"Area", t:"num", a:String(A * k1 * k1)}],
        steps:[`Perimeter × ${k1} = ${P * k1}.`, `Area × ${k1}² = ${A * k1 * k1}.`]};
    }
  }
});
})();
