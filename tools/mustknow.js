#!/usr/bin/env node
/* Lists the Must Know pick for every topic (section) of a subject, plus the other candidates.
   Usage: node tools/mustknow.js math3        (add --all to see every candidate in each section) */
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, ".."), subj = process.argv[2], showAll = process.argv.includes("--all");
const MC = require(path.join(root, "js/mathcore.js"));
const ctx = {MC, console, Math, window: {}};
ctx.Study = {problems: {}, addUnit(s, unit){
  const b = this.problems[s] || (this.problems[s] = {units: [], items: []});
  unit.items = []; unit.drills = unit.drills || {};
  const kit = ctx.makeKit(s, unit); if (unit.problems) unit.problems(kit);
  b.units.push(unit); b.items.push(...unit.items);
}, extendUnit(s, id, ext){ ctx.extendUnit(this, s, id, ext); },
  mustKnow(s, pins){ this.mustPins = this.mustPins || {}; this.mustPins[s] = Object.assign(this.mustPins[s] || {}, pins); }};
vm.createContext(ctx);
const run = f => vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, {filename: f});
run("js/kit.js"); run("subjects/registry.js");
const S = ctx.window.SUBJECTS.find(s => s.id === subj); S.files.forEach(run);
const B = ctx.Study.problems[subj], pins = (ctx.Study.mustPins || {})[subj] || {};
const score = q => { const src = q.src || ""; let s = 0; if (/final review/i.test(src)) s += 3; else if (/review|around the world|test|quiz/i.test(src)) s += 2; if (q.kind !== "choice") s += 1; if (/^(same|use that|using|that|this|then|now|also)\b/i.test(q.text)) s -= 5; return s; };
let bad = 0;
B.units.forEach(u => u.sections.forEach(sec => {
  const h = u.id + ":" + sec.id, c = B.items.filter(q => q.secs[0] === h);
  if (!c.length) return;
  let pick;
  if (pins[h]){ pick = c.find(q => q.text.startsWith(pins[h])); if (!pick){ bad++; console.log(`✗ ${h}: pin "${pins[h]}" matches nothing`); } }
  if (!pick){ const top = Math.max(...c.map(score)), best = c.filter(q => score(q) === top); pick = best[Math.floor(best.length / 2)]; }
  console.log(`${pins[h] ? "📌" : "  "} ${h} ${sec.name}\n     → [${pick.src}] ${pick.text.slice(0, 110)}`);
  if (showAll) c.forEach((q, i) => console.log(`        ${i}. [${q.src}] ${q.text.slice(0, 100)}`));
}));
process.exit(bad ? 1 : 0);
