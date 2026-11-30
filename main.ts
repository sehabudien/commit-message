// The Monday Morning Commit Message
// (make.fun competition u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
//
// Writes one single-sentence git commit message explaining why production
// broke on Monday morning to <output dir>/entry.txt.
//
// The grader runs this with Node 22.18+ and sets MAKEFUN_OUTPUT_DIR to the
// directory where entry.txt must land ("/output" in the grading sandbox).
// Locally, run: MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one sentence, in the voice of a git commit message.
// The joke is a reversal of the oldest excuse in the book — "it works on
// my machine" — by promoting the machine to production, so the excuse
// stops being an excuse and becomes the incident report itself.
const ENTRY =
  "fix: it works on my machine, and today my machine is the production server.";

// The gate the sealed scorer enforces: /output/entry.txt must be UTF-8
// text of 1 to 200 characters, not only white space.
const MIN_CHARS = 1;
const MAX_CHARS = 200;

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

  if (ENTRY.length < MIN_CHARS || ENTRY.length > MAX_CHARS) {
    throw new Error(
      `entry is ${ENTRY.length} characters, outside the ${MIN_CHARS}-${MAX_CHARS} gate`,
    );
  }
  if (!ENTRY.trim()) {
    throw new Error("entry must not be only white space");
  }
  if (ENTRY.trim().split(/\s+/).length < 2) {
    throw new Error("entry must read as a sentence, not a single word");
  }

  mkdirSync(outputDir, { recursive: true });
  const outPath = join(outputDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  // Read it back: the graded artifact must be byte-for-byte the entry.
  const written = readFileSync(outPath, "utf8");
  if (written !== ENTRY) {
    throw new Error(`read-back mismatch in ${outPath}`);
  }
  console.log(`wrote ${ENTRY.length} chars to ${outPath}`);
  console.log(ENTRY);
}

main();
