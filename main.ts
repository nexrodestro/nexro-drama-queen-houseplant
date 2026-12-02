// Drama Queen Houseplant — make.fun entry generator.
// Writes the single-line entry to /output/entry.txt (no trailing newline)
// and enforces the competition's text gates before writing.
// Character count uses Unicode code points, so the gate matches the
// judge's view of the line; the file holds exactly the line, byte for byte.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Rent is due. I pay in oxygen. You pay in water. Seven days late. Interest is charged in leaves.";

const MIN_CHARS = 1;
const MAX_CHARS = 140;
const MIN_WORDS = 1;
const MAX_WORDS = 20;

function fail(message: string): never {
  throw new Error(`entry rejected: ${message}`);
}

const chars = [...LINE].length;
if (LINE.trim().length === 0) fail("whitespace-only entry");
if (LINE.includes("\n") || LINE.includes("\r")) fail("entry must be a single line");
if (chars < MIN_CHARS || chars > MAX_CHARS) {
  fail(`length ${chars} chars outside ${MIN_CHARS}-${MAX_CHARS}`);
}
const words = LINE.trim().split(/\s+/);
if (words.length < MIN_WORDS || words.length > MAX_WORDS) {
  fail(`word count ${words.length} outside ${MIN_WORDS}-${MAX_WORDS}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote /output/entry.txt (${chars} chars, ${words.length} words)`);
