/* Honors Chemistry · Unit 4 extra practice for the two thinnest sections (4.3 lattices & Coulomb's law,
   4.9 bond strength & energy), following the Unit 4 Notes Guide. Bond energies are given in each question. */
(() => {
Study.extendUnit("hchem", "u4", {problems(k){
  const mc = (sec, src, text, opts, why) => k.choice([sec], src, text, opts, opts[0], [].concat(why), {shuffle:true});
  const num = (sec, src, text, ans, why, label) => k.ask([sec], src, text, [{l:label || "Answer", t:"num", a:String(ans), ph:"number"}], [].concat(why));
  const P3 = "4.3 Practice", P9 = "4.9 Practice";
  /* 4.3 */
  mc("4.3", P3, "Which has the stronger ionic bond?", ["[[MgS]]", "[[NaCl]]", "[[KBr]]", "[[LiF]]"], ["[[Mg^2+]] and [[S^2-]] have charges of 2, the rest only 1. Bigger charges win first."]);
  mc("4.3", P3, "Which has the stronger ionic bond?", ["[[NaF]]", "[[NaI]]", "[[NaBr]]", "[[NaCl]]"], ["Same charges, so compare size: [[F^-]] is the smallest anion, so the ions sit closest."]);
  mc("4.3", P3, "Which compound most likely has the highest melting point?", ["[[Al2O3]]", "[[NaCl]]", "[[KCl]]", "[[CaCl2]]"], ["[[Al^3+]] and [[O^2-]] have the biggest charges, so the strongest attraction and highest melting point."]);
  mc("4.3", P3, "Which compound is most likely the most soluble in water?", ["[[KI]]", "[[MgO]]", "[[CaO]]", "[[Al2O3]]"], ["Weaker ionic bonds (small charges, big ions) let water pull the ions apart more easily."]);
  mc("4.3", "4.3 Notes", "According to Coulomb's law, the force between two ions gets weaker when", ["the distance between them increases", "their charges increase", "the ions get smaller", "they are packed into a lattice"], ["Force grows with charge and shrinks with distance."]);
  mc("4.3", "4.3 Notes", "Why is an ionic crystal brittle?", ["A shift lines up like charges, which repel", "Its ions are held together by very weak forces", "Its electrons move freely through the crystal", "It contains no positive ions"], ["A small shift puts + next to + and − next to −; the repulsion cracks it."]);
  mc("4.3", P3, "Rank by ionic bond strength, strongest first: [[KCl]], [[CaO]], [[NaCl]]", ["[[CaO]] > [[NaCl]] > [[KCl]]", "[[KCl]] > [[NaCl]] > [[CaO]]", "[[NaCl]] > [[CaO]] > [[KCl]]", "[[CaO]] > [[KCl]] > [[NaCl]]"], ["[[CaO]] has 2+ and 2− charges.", "Between [[NaCl]] and [[KCl]], [[Na^+]] is smaller, so [[NaCl]] is stronger."]);
  /* 4.9 */
  mc("4.9", P9, "Which bond is the longest?", ["C–C", "C=C", "C≡C", "All three are the same length"], ["Single bonds are the weakest and longest."]);
  mc("4.9", P9, "Which molecule has the strongest bond between its two atoms?", ["[[N2]] (triple bond)", "[[O2]] (double bond)", "[[F2]] (single bond)", "[[Cl2]] (single bond)"], ["Triple bond = strongest."]);
  num("4.9", P9, "Breaking the bonds in the reactants takes 1,000 kJ. Forming the bonds in the products releases 1,200 kJ. What is the reaction energy, in kJ?", -200, ["Reaction energy ≈ energy to break − energy released forming.", "1,000 − 1,200 = −200 kJ."], "kJ");
  mc("4.9", P9, "Breaking the bonds in the reactants takes 1,000 kJ. Forming the bonds in the products releases 1,200 kJ. Is the reaction endothermic or exothermic?", ["Exothermic: more energy is released than absorbed", "Endothermic: more energy is absorbed than released", "Neither: the energies cancel out", "It can't be told from bond energies"], ["−200 kJ: energy comes out overall."]);
  num("4.9", P9, "Breaking reactant bonds takes 850 kJ, and forming product bonds releases 600 kJ. What is the reaction energy, in kJ?", 250, ["850 − 600 = +250 kJ (endothermic)."], "kJ");
  num("4.9", P9, "An H–H bond takes 436 kJ/mol to break and a Cl–Cl bond takes 243 kJ/mol. Forming one H–Cl bond releases 432 kJ/mol. Find the reaction energy for [[H2]] + [[Cl2]] → 2[[HCl]], in kJ.", -185, ["Break: 436 + 243 = 679 kJ.", "Form: 2 × 432 = 864 kJ.", "679 − 864 = −185 kJ."], "kJ");
  mc("4.9", "4.9 Notes", "Why are triple bonds shorter than single bonds?", ["More shared electrons pull the nuclei closer", "Triple bonds are always made of larger atoms", "Single bonds share more electrons overall", "Triple bonds have weaker attractions"], ["More shared pairs = more attraction pulling the nuclei in."]);
  mc("4.9", "4.9 Notes", "If a reaction's products have stronger bonds than its reactants, the reaction most likely", ["releases energy (exothermic)", "absorbs energy (endothermic)", "doesn't change energy at all", "can't happen at room temperature"], ["Forming strong bonds releases more energy than breaking the weaker ones takes."]);

  /* Unit 4 warm-ups (from the Unit 4 notes slides) */
  const WU = "Unit 4 Warm-ups";
  const form = (text, f, why) => k.ask(["4.2"], WU, text, [k.F.formula("Formula", f)], [].concat(why));
  form("Use Lewis dot diagrams to find the formula of potassium oxide.", "K2O", ["K gives away 1 electron; O needs 2.", "Two K atoms → [[K2O]]."]);
  form("Use Lewis dot diagrams to find the formula of calcium nitride.", "Ca3N2", ["Ca gives 2, N needs 3.", "3 Ca (6 electrons) for 2 N → [[Ca3N2]]."]);
  form("Use the criss-cross method to write the formula of aluminum sulfide.", "Al2S3", ["[[Al^3+]] and [[S^2-]]: criss-cross → [[Al2S3]]."]);
  form("Use the criss-cross method to write the formula of calcium oxide.", "CaO", ["[[Ca^2+]] and [[O^2-]] → [[Ca2O2]], which reduces to [[CaO]]."]);
  form("Use the criss-cross method to write the formula of lead(IV) oxide (lead is [[Pb^4+]]).", "PbO2", ["[[Pb^4+]] and [[O^2-]] → [[Pb2O4]], which reduces to [[PbO2]]."]);
  [["aluminum (Al)", 3, "3 valence electrons to lose → 3+."], ["sulfur (S)", -2, "6 valence electrons, needs 2 more → 2−."], ["potassium (K)", 1, "1 valence electron to lose → 1+."]].forEach(([el, q, why]) =>
    k.ask(["4.2"], WU, `What ion charge does ${el} need to satisfy the octet rule?`, [k.F.charge("Charge", q)], [why]));
  mc("4.1", WU, "Which is a good conductor of electricity when dissolved: [[MgF2]] or [[CO2]]?", ["[[MgF2]], because it's ionic (metal + nonmetal)", "[[CO2]], because it's covalent (two nonmetals)", "Both, because they're compounds", "Neither, because no compound conducts"], ["Dissolved ions can carry charge; covalent molecules can't."]);
  mc("4.1", WU, "Which describes salt but NOT sugar?", ["Made of a metal and a nonmetal; conducts when dissolved", "Dissolves in water and tastes sweet", "Made of nonmetals that share electrons", "Can be a solid, liquid or gas at room temperature"], ["Salt ([[NaCl]]) is ionic; sugar is covalent."]);
  mc("4.1", WU, "\"Electrons are transferred\" and \"conducts electricity when dissolved\" describe which kind of compound?", ["Ionic", "Covalent", "Metallic", "None of these"], ["Transfer makes ions; dissolved ions conduct."]);
  mc("4.1", WU, "\"Sea of electrons\" and \"always conducts electricity\" describe which kind of bonding?", ["Metallic", "Ionic", "Covalent", "Hydrogen"], ["Metals share a sea of free-moving electrons."]);
  mc("4.1", WU, "\"Nonmetals only\", \"electrons shared\" and \"never conducts electricity\" describe which kind of compound?", ["Covalent", "Ionic", "Metallic", "Alloy"], ["Shared electrons, no ions to carry charge."]);
}});
})();

/* Must Know picks where the automatic choice isn't the clearest example of the topic */
Study.mustKnow("hchem", {
  "u4:4.1": "Which is a good conductor of electricity when dissolved",
  "u4:4.3": "Rank by ionic bond strength"
});
