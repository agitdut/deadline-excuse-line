// The Funniest Deadline Excuse — make.fun entry.
// Writes one line (at most 120 characters) to /output/entry.txt.
// Node 22, standard library only. Deterministic: same bytes every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "Sorry, my dog ate the deadline. Literally — he chewed through the router cable at 11:58.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

// Gate guard: the entry must be 1-120 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 120 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1-120`);
}

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");
