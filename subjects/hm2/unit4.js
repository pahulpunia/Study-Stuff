/* Honors Math 2 · Unit 4: Right Triangles & Trigonometry
   Sources: notes 4.1–4.5, Worksheets 4.0–4.5 (4.5 is printed "Worksheet 5.5 – Law of Cosines"), the Unit 4 Review
   Worksheet and Final Review #1 page 7–9. Decimal answers accept rounding or truncating at the asked place. */
(() => {
const pick = a => a[Math.floor(Math.random() * a.length)];
const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const D = Math.PI / 180, sin = x => Math.sin(x * D), cos = x => Math.cos(x * D), tan = x => Math.tan(x * D);
const r1 = x => Math.round(x * 10) / 10;

Study.addUnit("hm2", {
  id: "u4",
  name: "Unit 4: Right Triangles & Trig",
  short: "Unit 4",
  sections: [
    {id:"4.1", name:"4.1 Pythagorean Theorem & Polygons"},
    {id:"4.2", name:"4.2 Special Right Triangles & Regular Polygons"},
    {id:"4.3", name:"4.3 Right Triangle Trigonometry"},
    {id:"4.4", name:"4.4 Law of Sines & Triangle Area"},
    {id:"4.5", name:"4.5 Law of Cosines"}
  ],

  notes: {
    "4.1": [
      {sum:["Pythagorean Theorem: a² + b² = c² (c is the hypotenuse, across from the right angle).", "Common triples: 3-4-5, 5-12-13, 7-24-25, 8-15-17 (and their multiples).", "Classify by sides: compare a² + b² to c² (c longest). Equal → right, greater → acute, less → obtuse.", "Triangle Inequality: the two shorter sides must add to MORE than the longest.", "Interior angle sum of an n-gon: 180(n − 2). Each angle of a regular n-gon: 180(n − 2)/n."]},
      {ex:{q:"Classify a triangle with sides 4, 7, 9.", a:["4 + 7 > 9, so it's a triangle.", "16 + 49 = 65 < 81 → obtuse. All sides differ → scalene."]}},
      {ex:{q:"A regular polygon has a 135° interior angle. How many sides?", a:["Each exterior angle = 180 − 135 = 45°.", "360 ÷ 45 = 8 sides (octagon)."]}},
      {check:[{q:"Can 2.54, 5.62 and 8.00 be the sides of a triangle?", a:"Yes: 2.54 + 5.62 = 8.16 > 8.00. Then 6.45 + 31.58 = 38.0 < 64, so it's obtuse."}]}
    ],
    "4.2": [
      {sum:["45-45-90: legs x, x, hypotenuse x√2.", "30-60-90: short leg x (across from 30°), long leg x√3, hypotenuse 2x.", "Going from the long leg or hypotenuse back to a leg usually means dividing by √3 or √2, then rationalizing.", "Regular polygon: center, radius (center to vertex), apothem (center to midpoint of a side), central angle = 360/n.", "Area of a regular polygon = ½ · apothem · perimeter."]},
      {ex:{q:"A 30-60-90 triangle has a short leg of 15. Find the other sides.", a:["Hypotenuse = 2 · 15 = 30.", "Long leg = 15√3 ≈ 25.98."]}},
      {ex:{q:"Find the area of a regular hexagon with side 14 in.", a:["It's 6 equilateral triangles. Apothem = 7√3 (long leg of a 30-60-90 with short leg 7).", "Area = ½ · 7√3 · 84 = 294√3 ≈ 509.2 in²."]}},
      {check:[{q:"A square has a diagonal of 8. Find its side.", a:"8/√2 = 4√2."}]}
    ],
    "4.3": [
      {sum:["SOH-CAH-TOA: sin = opposite/hypotenuse, cos = adjacent/hypotenuse, tan = opposite/adjacent.", "Missing side: write the ratio with the angle, then solve (multiply, or divide if x is on the bottom).", "Missing angle: use the inverse: θ = sin⁻¹(opp/hyp) etc.", "Calculator in DEGREE mode.", "The sine of one acute angle equals the cosine of the other (complements)."]},
      {ex:{q:"Leon stands 60 ft from a pole and looks up 22° to the top. His eyes are 4.2 ft high. How tall is the pole?", a:["tan 22° = h/60 → h = 60 tan 22° ≈ 24.2 ft.", "Add his eye height: 24.2 + 4.2 ≈ 28.4 ft."]}},
      {p:"Angles of elevation (looking up) and depression (looking down) are both measured from a horizontal line. The angle of depression from the top equals the angle of elevation from the bottom (alternate interior angles)."},
      {check:[{q:"sin θ = 6/9. Find θ.", a:"θ = sin⁻¹(6/9) ≈ 42°."}]}
    ],
    "4.4": [
      {sum:["Law of Sines: sin A/a = sin B/b = sin C/c. Use it for AAS, ASA and SSA.", "SSA is the ambiguous case: there may be 0, 1 or 2 triangles. Compare a with h = b · sin A.", "A acute: a < h none; a = h one (right); h < a < b two; a ≥ b one.", "A obtuse: a ≤ b none; a > b one.", "Area of any triangle = ½ab · sin C (two sides and the INCLUDED angle)."]},
      {ex:{q:"A = 81°, B = 33°, a = 26. Solve the triangle.", a:["C = 180 − 81 − 33 = 66°.", "b = 26 sin 33°/sin 81° ≈ 14.3.", "c = 26 sin 66°/sin 81° ≈ 24.0."]}},
      {ex:{q:"A = 40°, a = 13, b = 16. How many triangles?", a:["h = 16 sin 40° ≈ 10.3. Since 10.3 < 13 < 16, there are two.", "B ≈ 52.3° or B ≈ 127.7°."]}},
      {check:[{q:"Find the area of a triangle with sides 15 and 13 and a 57° angle between them.", a:"½ · 15 · 13 · sin 57° ≈ 81.8."}]}
    ],
    "4.5": [
      {sum:["Law of Cosines: a² = b² + c² − 2bc · cos A. Use it for SAS and SSS.", "For an angle: cos A = (b² + c² − a²)/(2bc).", "Find the largest angle first with the Law of Cosines; that avoids the ambiguous case later.", "Which law? SAS, SSS → Cosines. AAS, ASA, SSA → Sines."]},
      {ex:{q:"A triangle has sides 7, 8 and 10. Find its largest angle.", a:["The largest angle is across from 10.", "cos θ = (49 + 64 − 100)/(2 · 7 · 8) = 13/112.", "θ ≈ 83.3°."]}},
      {check:[{q:"You know two sides and the angle between them. Which law?", a:"Law of Cosines (SAS)."}]}
    ]
  },

  problems(k){
    const N = (sec, src, text, a, steps, f = {}) => k.ask([sec], src, text, [Object.assign({l:f.l || "Answer", t:"num", a:String(a)}, f)], [].concat(steps));
    const T = (sec, src, text, a, steps, l) => N(sec, src, text, a, steps, {l, places:1});   // nearest tenth
    const DG = (sec, src, text, a, steps, l) => N(sec, src, text, a, steps, {l, places:0});  // nearest degree
    const R = (sec, src, text, a, steps, l) => k.ask([sec], src, text, [{l:l || "Answer", t:"expr", a, rad:true, v:[]}], [].concat(steps));
    const CH = (sec, src, text, opts, steps) => k.choice([sec], src, text, opts, opts[0], [].concat(steps), {shuffle:true});
    const W1 = "Worksheet 4.1", W2 = "Worksheet 4.2", W3 = "Worksheet 4.3", W4 = "Worksheet 4.4", W5 = "Worksheet 5.5", RV = "Unit 4 Review", FR = "Final Review #1", N1 = "4.1 Notes", N2 = "4.2 Notes", N3 = "4.3 Notes", N4 = "4.4 Notes", N5 = "4.5 Notes";
    const CLS = ["Acute", "Right", "Obtuse", "Not a triangle"];
    const cls = (src, sides, a, steps) => k.choice(["4.1"], src, `Can ${sides} be the sides of a triangle? If so, classify it.`, CLS, a, [].concat(steps));

    /* ===== 4.1 ===== */
    R("4.1", W1, "A right triangle has legs 6 and 4. Find the hypotenuse (exact).", "2sqrt(13)", ["√(36 + 16) = √52 = 2√13."]);
    R("4.1", W1, "A right triangle has hypotenuse 3 and a leg of 2. Find the other leg (exact).", "sqrt(5)", ["√(9 − 4) = √5."]);
    N("4.1", W1, "A right triangle has legs x − 1 and x and hypotenuse 5. Find x.", 4, ["(x − 1)² + x² = 25 → 2x² − 2x − 24 = 0 → x² − x − 12 = 0.", "(x − 4)(x + 3) = 0 → x = 4 (lengths are positive)."], {l:"x ="});
    N("4.1", W1, "A right triangle has legs x and 12 and hypotenuse x + 4. Find x.", 16, ["x² + 144 = x² + 8x + 16 → 8x = 128."], {l:"x ="});
    N("4.1", W1, "Randi's equation is 7² + x² = (x + 1)². Find x.", 24, ["49 + x² = x² + 2x + 1 → 2x = 48."], {l:"x ="});
    T("4.1", FR, "An IMAX screen is 62 ft tall and 82 ft wide. How long is its diagonal, to the nearest tenth of a foot?", 102.8, ["√(62² + 82²) = √10568 ≈ 102.8 ft."], "ft");
    cls(FR, "4, 7 and 9", "Obtuse", ["4 + 7 > 9 ✓. 16 + 49 = 65 < 81 → obtuse."]);
    cls(W1, "8, 11 and 13", "Acute", ["64 + 121 = 185 > 169 → acute."]);
    cls(W1, "√3, 2 and 4", "Not a triangle", ["√3 + 2 ≈ 3.73 < 4."]);
    cls(W1, "0.5, 1.2 and 1.3", "Right", ["0.25 + 1.44 = 1.69 = 1.3²."]);
    cls(W1, "2.54, 5.62 and 8.00", "Obtuse", ["2.54 + 5.62 = 8.16 > 8 ✓. 6.45 + 31.58 = 38.0 < 64 → obtuse."]);
    cls(RV, "20, 21 and 29", "Right", ["400 + 441 = 841 = 29²."]);
    cls(RV, "10, 11 and 14", "Acute", ["100 + 121 = 221 > 196."]);
    cls(RV, "12, 13 and 18", "Obtuse", ["144 + 169 = 313 < 324."]);
    N("4.1", N1, "What is the interior angle sum of a hexagon?", 720, ["180(6 − 2)."], {l:"Degrees"});
    N("4.1", W1, "What does each interior angle of a regular octagon measure?", 135, ["180(6)/8 = 135°."], {l:"Degrees"});
    N("4.1", W1, "A regular polygon has interior angles of 135°. How many sides does it have?", 8, ["Exterior angle 45° → 360/45 = 8."], {l:"Sides"});
    N("4.1", W4, "What does each interior angle of a regular 30-gon measure?", 168, ["180(28)/30 = 168°."], {l:"Degrees"});
    R("4.1", W1, "Find the area of an equilateral triangle with side 12 (exact).", "36sqrt(3)", ["Height = 6√3 (30-60-90).", "½ · 12 · 6√3 = 36√3."]);
    CH("4.1", N1, "Which set is a Pythagorean triple?", ["8, 15, 17", "5, 11, 13", "6, 9, 12", "7, 20, 25"], ["64 + 225 = 289 = 17²."]);

    /* ===== 4.2 ===== */
    k.ask(["4.2"], "Class Practice", "A 30-60-90 triangle has a short leg of 15. Find the long leg x and hypotenuse y.", [{l:"x =", t:"expr", a:"15sqrt(3)", rad:true, v:[]}, {l:"y =", t:"num", a:"30"}], ["Long leg = short leg · √3.", "Hypotenuse = 2 · short leg."]);
    R("4.2", W2, "A 45-45-90 triangle has legs of 7. Find the hypotenuse.", "7sqrt(2)", ["Leg · √2."]);
    R("4.2", W2, "A 45-45-90 triangle has a hypotenuse of 10. Find a leg.", "5sqrt(2)", ["10/√2 = 10√2/2 = 5√2."]);
    R("4.2", W2, "A 30-60-90 triangle has a hypotenuse of 12. Find the long leg.", "6sqrt(3)", ["Short leg = 6; long leg = 6√3."]);
    R("4.2", W2, "A 30-60-90 triangle has a long leg of 9. Find the short leg.", "3sqrt(3)", ["9/√3 = 9√3/3 = 3√3."]);
    R("4.2", W4, "A square has a diagonal of 6. Find its side.", "3sqrt(2)", ["6/√2 = 3√2."]);
    R("4.2", W1, "A square has a diagonal of 8. Find its area.", "32", ["Side 4√2; area (4√2)² = 32."]);
    R("4.2", W2, "Find the area of a regular hexagon with side 8 (exact).", "96sqrt(3)", ["Apothem 4√3, perimeter 48.", "½ · 4√3 · 48 = 96√3."]);
    T("4.2", FR, "Find the area of a regular hexagon with side 14 in, to the nearest tenth.", 509.2, ["Apothem 7√3; perimeter 84.", "½ · 7√3 · 84 = 294√3 ≈ 509.2 in²."], "in²");
    R("4.2", RV, "Find the apothem of a regular hexagon with 8 cm sides (exact).", "4sqrt(3)", ["Long leg of a 30-60-90 with short leg 4."]);
    N("4.2", N2, "What is the central angle of a regular pentagon?", 72, ["360 ÷ 5."], {l:"Degrees"});
    N("4.2", W2, "An equilateral triangle has a radius (center to vertex) of 20√3. How long is each side?", 60, ["The radius, apothem and half a side form a 30-60-90: radius 20√3 is the hypotenuse, so the apothem (short leg) is 10√3.", "Half-side = long leg = 10√3 · √3 = 30, so the side is 60. (Getting 30 means stopping at half a side.)"], {l:"Side"});
    CH("4.2", N2, "In a 30-60-90 triangle, the hypotenuse is", ["twice the short leg", "√3 times the short leg", "√2 times the short leg", "equal to the long leg"], ["Sides x, x√3, 2x."]);
    CH("4.2", N2, "In a 45-45-90 triangle with leg x, the hypotenuse is", ["x√2", "2x", "x√3", "x/√2"], ["Sides x, x, x√2."]);
    CH("4.2", RV, "A regular octagon has an apothem of 6 cm. Which is closest to its perimeter?", ["40 cm", "5 cm", "20 cm", "68 cm"], ["Each half-side = 6 tan 22.5° ≈ 2.49, so each side ≈ 4.97.", "8 × 4.97 ≈ 39.8 cm."]);

    /* ===== 4.3 ===== */
    T("4.3", W3, "sin 28° = x/19. Find x.", 8.9, ["x = 19 sin 28° ≈ 8.9."], "x");
    T("4.3", W3, "cos 61° = 18/x. Find x.", 37.1, ["x = 18/cos 61° ≈ 37.1."], "x");
    T("4.3", W3, "sin 25° = 6/x. Find x.", 14.2, ["x = 6/sin 25° ≈ 14.2."], "x");
    T("4.3", W3, "tan 42° = x/12. Find x.", 10.8, ["x = 12 tan 42° ≈ 10.8."], "x");
    T("4.3", W3, "tan 12° = 8/x. Find x.", 37.6, ["x = 8/tan 12° ≈ 37.6."], "x");
    DG("4.3", W3, "sin θ = 6/9. Find θ to the nearest degree.", 42, ["θ = sin⁻¹(6/9) ≈ 41.8°."], "θ");
    DG("4.3", W3, "cos α = 5/7. Find α to the nearest degree.", 44, ["α = cos⁻¹(5/7) ≈ 44.4°."], "α");
    DG("4.3", W3, "tan β = 7/9. Find β to the nearest degree.", 38, ["β = tan⁻¹(7/9) ≈ 37.9°."], "β");
    DG("4.3", W3, "A right triangle has legs 13 and 15. Find the angle across from the 15 side, to the nearest degree.", 49, ["tan x = 15/13 → x ≈ 49°."], "Angle");
    T("4.3", W3, "Leon stands 60 ft from a telephone pole and looks up at 22° to the top. His eyes are 4.2 ft off the ground. How tall is the pole, to the nearest tenth?", 28.4, ["tan 22° = h/60 → h ≈ 24.2.", "24.2 + 4.2 ≈ 28.4 ft."], "ft");
    T("4.3", W3, "A plane takes off at an 11° angle and must clear a 120-ft tower by 50 ft. How far from the tower must it leave the ground, to the nearest tenth?", 874.6, ["Height needed: 170 ft.", "tan 11° = 170/d → d ≈ 874.6 ft."], "ft");
    T("4.3", W3, "A kite has 600 ft of string out at a 40° angle with the ground. How high is the kite (ignore the person's height), to the nearest tenth?", 385.7, ["sin 40° = h/600 → h ≈ 385.7 ft."], "ft");
    T("4.3", FR, "From the top of a 120-ft tower, the angle of depression to a car is 19°. How far is the car from the base of the tower, to the nearest tenth?", 348.5, ["The angle of elevation from the car is also 19°.", "tan 19° = 120/d → d ≈ 348.5 ft."], "ft");
    DG("4.3", FR, "A ski run is 1000 yd long and drops 208 yd. Find its angle of depression to the nearest degree.", 12, ["sin θ = 208/1000 → θ ≈ 12.0°."], "θ");
    DG("4.3", W5, "An 8-ft ladder reaches 7 ft up a wall. What angle does it make with the ground, to the nearest degree?", 61, ["sin θ = 7/8 → θ ≈ 61.0°."], "θ");
    T("4.3", W4, "A 6-ft man stands 12 ft from a tree and looks up at 83° to the top. How tall is the tree (from his eye level up, plus his height), to the nearest tenth?", 103.7, ["tan 83° = h/12 → h ≈ 97.7.", "97.7 + 6 ≈ 103.7 ft."], "ft");
    T("4.3", W4, "A kite on a 100-ft string makes an 18° angle with the ground, and the string is held 4 ft up. How high is the kite, to the nearest tenth?", 34.9, ["100 sin 18° ≈ 30.9.", "30.9 + 4 ≈ 34.9 ft."], "ft");
    T("4.3", W4, "Alma is 125 ft from a tree and looks up at 32° to the top. How tall is the tree above her eye level, to the nearest tenth?", 78.1, ["125 tan 32° ≈ 78.1 ft."], "ft");
    CH("4.3", FR, "In a right triangle with legs 5 and 12 and hypotenuse 13, θ is across from the 5 side. Which equals cos θ?", ["12/13", "5/13", "5/12", "13/12"], ["cos = adjacent/hypotenuse."]);
    CH("4.3", W3, "In right △ABC with a right angle at C, sin A equals", ["cos B", "sin B", "tan B", "cos A"], ["A and B are complements: the side opposite A is adjacent to B."]);
    CH("4.3", FR, "A student wrote sin 85° = x/12 when 12 was the side next to the 85° angle (not the hypotenuse). What's the fix?", ["Use tan 85° = x/12 or cos 85° = 12/x, depending on which side x is", "Use sin 85° = 12/x instead, since 12 should be on the bottom", "Switch the calculator to radian mode before solving", "Nothing needs fixing, since sine works for any right triangle"], ["Sine needs the opposite side over the hypotenuse; match the ratio to the sides you have."]);
    CH("4.3", N3, "Angles of elevation and depression are measured from", ["a horizontal line", "a vertical line", "the hypotenuse", "the ground only"], ["Both are measured from the horizontal."]);

    /* ===== 4.4 ===== */
    const SOLVE = (src, text, fields, steps) => k.ask(["4.4"], src, text, fields.map(([l, a, p]) => ({l, t:"num", a:String(a), places:p})), [].concat(steps));
    SOLVE(W4, "A = 81°, B = 33°, a = 26. Find C, b and c (sides to the nearest tenth).", [["C (°)", 66, 0], ["b", 14.3, 1], ["c", 24.0, 1]], ["C = 180 − 81 − 33 = 66°.", "b = 26 sin 33°/sin 81°; c = 26 sin 66°/sin 81°."]);
    SOLVE(W4, "B = 85°, C = 47°, a = 34. Find A, b and c.", [["A (°)", 48, 0], ["b", 45.6, 1], ["c", 33.5, 1]], ["A = 48°.", "b = 34 sin 85°/sin 48°; c = 34 sin 47°/sin 48°."]);
    SOLVE(W4, "A = 26°, C = 35°, b = 13. Find B, a and c.", [["B (°)", 119, 0], ["a", 6.5, 1], ["c", 8.5, 1]], ["B = 119°.", "a = 13 sin 26°/sin 119°; c = 13 sin 35°/sin 119°."]);
    SOLVE(W4, "B = 102°, C = 43°, b = 21. Find A, a and c.", [["A (°)", 35, 0], ["a", 12.3, 1], ["c", 14.6, 1]], ["A = 35°.", "a = 21 sin 35°/sin 102°; c = 21 sin 43°/sin 102°."]);
    SOLVE(FR, "In △ABC, B = 67°, C = 44° and a = 18. Find b to the nearest tenth.", [["b", 17.7, 1]], ["A = 180 − 67 − 44 = 69°.", "b = 18 sin 67°/sin 69° ≈ 17.7."]);
    SOLVE(W4, "C = 104°, b = 16, c = 25 (SSA). Find B, A and a.", [["B (°)", 38, 0], ["A (°)", 38, 0], ["a", 15.7, 1]], ["sin B = 16 sin 104°/25 → B ≈ 38.4°.", "A ≈ 37.6°; a = 25 sin A/sin 104° ≈ 15.7."]);
    SOLVE(W4, "A = 114°, a = 15, b = 10. Find B, C and c.", [["B (°)", 38, 0], ["C (°)", 28, 0], ["c", 7.8, 1]], ["A is obtuse and a > b: one triangle.", "sin B = 10 sin 114°/15 → B ≈ 37.5°; C ≈ 28.5°; c ≈ 7.8."]);
    CH("4.4", W4, "A = 50°, a = 2.8, b = 4. How many triangles are possible?", ["None", "One", "Two", "Infinitely many"], ["h = 4 sin 50° ≈ 3.06 > 2.8: side a can't reach."]);
    CH("4.4", W4, "C = 98°, c = 29, a = 33. How many triangles are possible?", ["None", "One", "Two", "Infinitely many"], ["C is obtuse, so c must be the longest side, but 29 < 33."]);
    CH("4.4", W4, "A = 40°, a = 13, b = 16. How many triangles are possible?", ["Two", "One", "None", "Infinitely many"], ["h = 16 sin 40° ≈ 10.3 < 13 < 16."]);
    CH("4.4", RV, "A = 36°, a = 9, b = 12. How many triangles are possible?", ["Two", "One", "None", "Infinitely many"], ["h = 12 sin 36° ≈ 7.05 < 9 < 12."]);
    SOLVE(W4, "A = 40°, a = 13, b = 16. Find both possible values of angle B (nearest degree).", [["B (acute)", 52, 0], ["B (obtuse)", 128, 0]], ["sin B = 16 sin 40°/13 → B ≈ 52.3°.", "The other is 180 − 52.3 ≈ 127.7°."]);
    SOLVE(RV, "A = 36°, a = 9, b = 12. Find both possible values of side c (nearest tenth).", [["c (B acute)", 15.3, 1], ["c (B obtuse)", 4.1, 1]], ["B ≈ 51.6° → C ≈ 92.4°, c ≈ 15.3.", "B ≈ 128.4° → C ≈ 15.6°, c ≈ 4.1."]);
    DG("4.4", W4, "Error analysis: sin C/6 = sin 55°/5. Find the acute value of C to the nearest degree.", 79, ["sin C = 6 sin 55°/5 ≈ 0.983 → C ≈ 79.4°.", "(The obtuse 100.6° also works with 55°, so check for a second triangle.)"], "C (°)");
    T("4.4", W4, "Find the area of a triangle with sides 15 and 13 and a 57° included angle.", 81.8, ["½ · 15 · 13 · sin 57°."], "Area");
    T("4.4", W4, "Find the area of a triangle with sides 24 and 28 and an 83° included angle.", 333.5, ["½ · 24 · 28 · sin 83°."], "Area");
    T("4.4", W4, "Find the area of △ABC with B = 124°, a = 9, c = 11.", 41.0, ["½ · 9 · 11 · sin 124°."], "Area");
    T("4.4", W4, "Find the area of △ABC with A = 68°, b = 13, c = 7.", 42.2, ["½ · 13 · 7 · sin 68°."], "Area");
    T("4.4", W4, "Find the area of △ABC with A = 34°, b = 29, c = 36.", 291.9, ["½ · 29 · 36 · sin 34°."], "Area");
    T("4.4", W4, "Find the area of a triangle with sides 16 and 20 and a 66° included angle.", 146.2, ["½ · 16 · 20 · sin 66°."], "Area");
    CH("4.4", N4, "The Law of Sines works for which cases?", ["AAS, ASA and SSA", "SAS and SSS", "Only right triangles", "SSS only"], ["You need an angle with its opposite side."]);

    /* ===== 4.5 ===== */
    DG("4.5", W5, "A triangle has sides 7, 8 and 10. Find the angle across from the 10 side, to the nearest degree.", 83, ["cos θ = (49 + 64 − 100)/(2 · 7 · 8) = 13/112.", "θ ≈ 83.3°."], "θ");
    DG("4.5", W5, "A triangle has sides 7, 8 and 10. Find the angle across from the 7 side, to the nearest degree.", 44, ["cos θ = (64 + 100 − 49)/(2 · 8 · 10) = 115/160.", "θ ≈ 44.0°."], "θ");
    T("4.5", W5, "b = 10, c = 12 and A = 50°. Find a to the nearest tenth.", 9.5, ["a² = 100 + 144 − 240 cos 50° ≈ 89.73.", "a ≈ 9.5."], "a");
    T("4.5", W5, "a = 5, b = 8 and C = 120°. Find c to the nearest tenth.", 11.4, ["c² = 25 + 64 − 80 cos 120° = 89 + 40 = 129.", "c ≈ 11.4."], "c");
    DG("4.5", W5, "A triangle has sides 5, 6 and 9. Find its largest angle, to the nearest degree.", 109, ["cos θ = (25 + 36 − 81)/(2 · 5 · 6) = −1/3.", "θ ≈ 109.47° → 109°."], "θ");
    T("4.5", W5, "A guy wire 11.2 m long makes a 47° angle with the ground. How high up the pole does it attach, to the nearest tenth?", 8.2, ["sin 47° = h/11.2 → h ≈ 8.2 m."], "m");
    const LAW = ["Law of Sines", "Law of Cosines"];
    [["SSS", 1], ["SAS", 1], ["AAS", 0], ["ASA", 0], ["SSA", 0]].forEach(([c, i]) =>
      k.choice(["4.5"], W5, `You know ${c} for a triangle. Which law do you start with?`, LAW, LAW[i], [i ? "Two or three sides with the angle between them (or no angle) → Cosines." : "You know an angle and its opposite side (or can get one) → Sines."]));
    CH("4.5", N5, "Why find the largest angle first when solving SSS?", ["To avoid the ambiguous case when you switch to the Law of Sines", "Because the Law of Cosines only works for the largest angle", "Because the largest angle in an SSS triangle is always 90°", "Because it turns the triangle into a right triangle"], ["Then the other two angles must be acute."]);
  },

  drills: {
    // special right triangles
    "4.2": k => {
      const x = ri(2, 12), t = ri(0, 3);
      if (t === 0) return {kind:"ask", text:`A 45-45-90 triangle has legs of ${x}. Find the hypotenuse.`, fields:[{l:"Answer", t:"expr", a:`${x}sqrt(2)`, rad:true, v:[]}], steps:[`Leg · √2 = ${x}√2.`]};
      if (t === 1) return {kind:"ask", text:`A 30-60-90 triangle has a short leg of ${x}. Find the long leg.`, fields:[{l:"Answer", t:"expr", a:`${x}sqrt(3)`, rad:true, v:[]}], steps:[`Short leg · √3 = ${x}√3.`]};
      if (t === 2) return {kind:"ask", text:`A 30-60-90 triangle has a hypotenuse of ${2 * x}. Find the long leg.`, fields:[{l:"Answer", t:"expr", a:`${x}sqrt(3)`, rad:true, v:[]}], steps:[`Short leg = ${x}; long leg = ${x}√3.`]};
      return {kind:"ask", text:`A 45-45-90 triangle has a hypotenuse of ${2 * x}. Find a leg.`, fields:[{l:"Answer", t:"expr", a:`${x}sqrt(2)`, rad:true, v:[]}], steps:[`${2 * x}/√2 = ${2 * x}√2/2 = ${x}√2.`]};
    },
    // right-triangle trig: missing side
    "4.3": k => {
      const ang = ri(15, 75), s = ri(5, 40), t = pick(["sin", "cos", "tan"]), f = {sin, cos, tan}[t](ang), top = Math.random() < 0.5;
      const ans = r1(top ? s * f : s / f);
      return {kind:"ask", text:`${t} ${ang}° = ${top ? `x/${s}` : `${s}/x`}. Find x to the nearest tenth.`, fields:[{l:"x", t:"num", a:String(ans), places:1}],
        steps:[top ? `x = ${s} · ${t} ${ang}°` : `x = ${s} ÷ ${t} ${ang}°`, `≈ ${ans}.`]};
    },
    // area from SAS
    "4.4": k => {
      const a = ri(5, 30), b = ri(5, 30), C = ri(20, 150), A = r1(0.5 * a * b * sin(C));
      return {kind:"ask", text:`Find the area of a triangle with sides ${a} and ${b} and a ${C}° included angle, to the nearest tenth.`, fields:[{l:"Area", t:"num", a:String(A), places:1}], steps:[`½ · ${a} · ${b} · sin ${C}° ≈ ${A}.`]};
    },
    // law of cosines: third side
    "4.5": k => {
      const b = ri(4, 20), c = ri(4, 20), A = ri(25, 140), a = r1(Math.sqrt(b * b + c * c - 2 * b * c * cos(A)));
      return {kind:"ask", text:`b = ${b}, c = ${c} and A = ${A}°. Find a to the nearest tenth.`, fields:[{l:"a", t:"num", a:String(a), places:1}], steps:[`a² = ${b}² + ${c}² − 2(${b})(${c}) cos ${A}°.`, `a ≈ ${a}.`]};
    }
  }
});
})();
