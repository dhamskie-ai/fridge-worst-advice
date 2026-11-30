// Fridge's Worst Advice — make.fun entry.
// One line of terrible advice from a fridge to its owner,
// written to /output/entry.txt for the house judge to read.
// The advice lives in advice.txt (single source of truth);
// main.ts just loads and writes it.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const advice = readFileSync(new URL("./advice.txt", import.meta.url), "utf8").trim();

// Fail loudly instead of shipping an empty entry.
if (advice.length === 0) {
  throw new Error("advice.txt is empty — refusing to write a blank entry.");
}

mkdirSync("/output", { recursive: true });
// Exactly one trailing newline, whatever the source file ends with.
writeFileSync("/output/entry.txt", advice + "\n", "utf8");
console.log(advice);
