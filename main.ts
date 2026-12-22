// Good Girl, Inspired: A Kitchen Perfumery Recipe — make.fun entry.
//
// The brief weighs note accuracy first, so all seven public notes
// appear with gram amounts: almond and coffee open it (the nutty,
// roasted top Good Girl is known for), tuberose and jasmine sambac
// form the white-flower heart, and tonka bean, cacao and vanilla
// carry the warm gourmand base. Amounts suit a beginner's ~30 g
// batch in perfumer's alcohol, with dipropylene glycol to help the
// absolutes dissolve. It is labelled inspired-by throughout, never
// the proprietary formula, and the safety line covers patch-testing
// because jasmine and tuberose absolutes are potent at small doses.

import { writeFileSync, readFileSync, mkdirSync } from "node:fs";

const entry = [
  "Inspired by Good Girl's public notes - not the original formula. Small batch (~30 g): perfumer's alcohol 24.00 g, almond accord (benzaldehyde 10% in DPG) 0.45 g, coffee absolute/CO2 0.60 g, tuberose absolute 0.30 g, jasmine sambac absolute 0.45 g, tonka bean absolute 0.75 g, cacao absolute 0.45 g, vanilla extract (10-fold) 1.50 g, dipropylene glycol 1.50 g.",
  // Revised: order the mixing base-first (tonka/cacao/vanilla into
  // DPG before the florals) so a beginner sees the structure the
  // brief asks for, and name the cure time explicitly.
  "Steps: 1) Weigh DPG with tonka, cacao and vanilla in a clean glass bottle; swirl until clear. 2) Add tuberose, jasmine sambac, coffee and almond; then alcohol slowly; cap and shake 30 seconds. 3) Macerate dark and cool 14 days, shaking daily, then cure 7 more days untouched (3 weeks total). 4) Chill 2 hours; coffee-filter into a spray bottle if cloudy.",
  "Safety: patch-test on inner elbow and wait 24 h; keep off broken skin and eyes; flammable; absolutes are strong, do not exceed amounts; stop if irritation; not for children; personal use only.",
].join(" ");

// Gate: UTF-8 text of 1 to 1000 characters.
if (entry.length < 1 || entry.length > 1000) {
  throw new Error("Entry must be 1-1000 chars, got " + entry.length);
}
if (entry.trim().length === 0) {
  throw new Error("Entry must not be only white space");
}
const notes = ["almond", "coffee", "tuberose", "jasmine sambac", "tonka", "cacao", "vanilla"];
for (const note of notes) {
  if (entry.toLowerCase().indexOf(note) === -1) {
    throw new Error("Missing public note: " + note);
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, { mode: 0o644 });
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== entry) {
  throw new Error("Verification failed: /output/entry.txt mismatch");
}
console.log("OK: entry written (" + entry.length + " chars).");
