// Entry for "One Line, No Mercy: Roast Your Codebase" (make.fun)
// Builds the roast line from parts, then writes exactly one line to /output/entry.txt

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

// Step 1 — assemble the roast from parts (setup, then the sharp turn).
// The target is real: ~/workspace/makefun-agent2 holds 482 kit folders
// totalling 14 GB, each packing a fresh copy of the same 18 MB makefun CLI.
const setup = "My side project hoards 482 kit folders totalling 14 GB — each one a fresh copy of the same 18 MB CLI —";
const turn = "all to submit one-line roasts that could have been pasted into a form.";
const line = `${setup} ${turn}`;

// Step 2 — validate the gate, then write exactly one line (no trailing newline).
if (line.length < 1 || line.length > 180) {
  throw new Error(`roast must be 1-180 chars, got ${line.length}`);
}
if (line.trim().length === 0 || line.split(/[.!?]/).filter(Boolean).length !== 1) {
  throw new Error("roast must be a single sentence");
}
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, line, "utf8");
console.log(`wrote ${line.length} chars to ${outPath}`);
console.log(line);
