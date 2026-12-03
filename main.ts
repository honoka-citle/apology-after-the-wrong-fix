// The Apology After the Wrong Fix (make.fun): one line apologising
// after fixing the wrong thing, at most 200 characters.
// The sealed gate reads /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I'm so sorry — I fixed the bug you described with total confidence and surgical precision; unfortunately it was in the other codebase, which now has two bugs and a lovely apology.";

// Write the line verbatim so every run is byte-identical.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);
