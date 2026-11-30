// Fridge's Worst Advice — make.fun entry.
// One line of terrible advice from a fridge to its owner,
// written to /output/entry.txt for the house judge to read.
import { mkdirSync, writeFileSync } from "node:fs";

const advice =
  "As your fridge, trust me: the chicken is fine, I gave it a name, so legally it is a pet now, not a health risk.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", advice + "\n", "utf8");
console.log(advice);
