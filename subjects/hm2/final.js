/* Honors Math 2 · Semester 1 Final Prep (Units 1–5)
   Adds no new questions: it tags existing ones. "Final review" = every question from Final Review #1 and the
   Unit 4 Review; "Every section" = up to PER questions from each section, review questions first, spread out. */
(() => {
const b = Study.problems.hm2;
if (!b) return;
const PER = 3, REVIEW = /Final Review|Review/;

Study.addUnit("hm2", {
  id: "final",
  name: "Final Prep (Units 1–5)",
  short: "Final Prep",
  sections: [
    {id:"fr",  name:"Final review questions"},
    {id:"all5", name:"Every section, 3 each"}
  ],
  notes: {
    "fr":   [{sum:["Questions from Final Review #1 and the Unit 4 Review.", "Miss one? Tap Learn this to open its section's notes."]}],
    "all5": [{sum:["About 3 questions from every section of Units 1–5, so nothing gets skipped.", "Review-sheet questions are picked first."]}]
  }
});

const pick = (list, n) => list.length <= n ? list.slice() : Array.from({length: n}, (_, i) => list[Math.floor((i + 0.5) * list.length / n)]);
const tag = (q, s) => { const id = "final:" + s; if (!q.secs.includes(id)) q.secs.push(id); };

b.items.forEach(q => { if (REVIEW.test(q.src || "")) tag(q, "fr"); });
["u1", "u2", "u3", "u4", "u5"].forEach(uid => {
  const u = b.units.find(x => x.id === uid); if (!u) return;
  u.sections.forEach(sec => {
    const inSec = b.items.filter(q => q.unit === uid && q.secs[0] === uid + ":" + sec.id);
    const rev = inSec.filter(q => REVIEW.test(q.src || "")), rest = inSec.filter(q => !REVIEW.test(q.src || ""));
    const chosen = pick(rev, Math.min(rev.length, 2));
    chosen.push(...pick(rest, PER - chosen.length));
    chosen.forEach(q => tag(q, "all5"));
  });
});
})();

/* Must Know picks where the automatic choice isn't the clearest example of the topic */
Study.mustKnow("hm2", {
  "u1:1.1": "Simplify (5f⁵g²)²",
  "u1:1.2": "Simplify √(18a³b²)",
  "u1:1.4": "Rationalize 5/(1 + √2)",
  "u1:1.5": "Solve 9^(x+1)",
  "u3:3.2": "An isosceles triangle has base angles (3x + 10)"
});
