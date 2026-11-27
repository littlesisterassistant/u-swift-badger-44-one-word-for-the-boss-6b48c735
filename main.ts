// One Word for the Boss — entrypoint.
// Writes the entry word to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22, standard library only.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Quickquestion";
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// The gate: 1 to 30 characters, one word, not only whitespace.
const chars = [...WORD];
if (chars.length < 1 || chars.length > 30) {
  fail(`entry is ${chars.length} characters, outside the 1-30 range`);
}
if (WORD.trim() !== WORD || /\s/.test(WORD)) {
  fail("entry must be a single word with no whitespace");
}
if (!/^[A-Za-z]+$/.test(WORD)) {
  fail("entry must be letters only, so it reads as one plain word");
}

mkdirSync(OUT_DIR, { recursive: true });
const target = join(OUT_DIR, "entry.txt");
writeFileSync(target, WORD, "utf8");

// Read it back: the file on disk must be exactly the word, no newline.
const back = readFileSync(target, "utf8");
if (back !== WORD) {
  fail("read-back mismatch: entry.txt differs from the word");
}

console.log(
  `wrote ${target} (${chars.length} characters, ` +
    `${Buffer.byteLength(back, "utf8")} bytes)`,
);
