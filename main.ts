// The Funniest Deadline Excuse — make.fun entry.
// Writes one line (at most 120 characters) to /output/entry.txt.
// Node 22, standard library only. Deterministic: same bytes every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "Sorry, my dog ate the deadline. Literally — he chewed through the router cable at 11:58.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");
