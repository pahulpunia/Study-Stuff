/* Honors Math 3 · Final Prep (Units 1–4)
   A short set for the fall final instead of all ~740 questions. It adds no new questions: it tags existing ones.
   - "Final review worksheets": every question from the Fall Final Review (U1–U2) and the U3/U4 Final Review.
   - "Units 1–2" / "Units 3–4": up to PER questions from every section, final-review ones first, then the unit
     reviews and Around the World, then the notes and HW, spread out so one section's picks aren't all alike.
   Load it after unit1–unit5. It moves itself to just after Unit 4. */
(() => {
const b = Study.problems.math3;
if (!b) return;
const PER = 4;
const FINAL = /Final Review/, REVIEW = /Review|Around the World|AP Calc Prep/;

Study.addUnit("math3", {
  id: "final",
  name: "Final Prep (Units 1–4)",
  short: "Final Prep",
  sections: [
    {id:"fr",  name:"Final review worksheets"},
    {id:"u12", name:"Units 1–2: every section"},
    {id:"u34", name:"Units 3–4: every section"}
  ],
  notes: {
    "fr": [
      {sum:["These are the questions from both final review worksheets (Units 1–2 and Units 3–4).", "Miss one? Tap Learn this to open the notes for its section.", "Then run Units 1–2 and Units 3–4 to cover the sections the worksheets skip."]}
    ],
    "u12": [
      {sum:["About 4 questions from each section of Units 1 and 2.", "1.1–1.5: domain/range, parent functions, piecewise, analyzing graphs, absolute value.", "2.1–2.4: absolute value equations/inequalities, composition, quadratics, imaginary numbers, cubes, the calculator."]}
    ],
    "u34": [
      {sum:["About 4 questions from each section of Units 3 and 4.", "3.1–3.8: end behavior, factoring, grouping, writing equations, division, rational roots, conjugate roots, inequalities.", "4.1–4.6: simplifying rational expressions, partial fractions, limits, asymptotes and holes, writing rational equations."]}
    ]
  }
});

// put Final Prep right after Unit 4, since it covers Units 1–4 (Unit 5 comes after the final)
const fu = b.units.pop(), at = b.units.findIndex(u => u.id === "u4") + 1;
b.units.splice(at || b.units.length, 0, fu);

const pick = (list, n) => {           // n items spread evenly through the list
  if (list.length <= n) return list.slice();
  return Array.from({length: n}, (_, i) => list[Math.floor((i + 0.5) * list.length / n)]);
};
const tag = (q, s) => { const id = "final:" + s; if (!q.secs.includes(id)) q.secs.push(id); };

b.items.forEach(q => { if (FINAL.test(q.src || "")) tag(q, "fr"); });

[["u1", "u12"], ["u2", "u12"], ["u3", "u34"], ["u4", "u34"]].forEach(([uid, s]) => {
  const u = b.units.find(x => x.id === uid); if (!u) return;
  u.sections.forEach(sec => {
    const home = uid + ":" + sec.id;
    const inSec = b.items.filter(q => q.unit === uid && q.secs[0] === home);
    const fin = inSec.filter(q => FINAL.test(q.src || "")), rev = inSec.filter(q => !FINAL.test(q.src || "") && REVIEW.test(q.src || "")),
          rest = inSec.filter(q => !REVIEW.test(q.src || ""));
    const chosen = pick(fin, Math.min(fin.length, 2));
    const left = PER - chosen.length;
    const r = pick(rev, Math.min(rev.length, Math.ceil(left / 2)));
    chosen.push(...r, ...pick(rest, PER - chosen.length - r.length));
    if (chosen.length < PER) chosen.push(...pick(rev.filter(q => !chosen.includes(q)), PER - chosen.length));
    chosen.forEach(q => tag(q, s));
  });
});
})();

/* Must Know picks where the automatic choice isn't the clearest example of the topic */
Study.mustKnow("math3", {
  "u1:1.1": "A = {3, 4, 5, 7}",
  "u2:2.3": "Factor completely: {{24x^3-375",
  "u3:3.5": "Divide {{2x^3-3x^2-98x-48",
  "u3:3.7": "Find all roots of q(x)"
});
