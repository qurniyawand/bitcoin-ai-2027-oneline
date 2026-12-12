import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "In 2027 Bitcoin won't need believers; AI agents will use it as pocket money, and humans will argue about the receipts.";

// The gate requires 1-200 characters and a single line; fail loudly instead of writing an invalid entry.
if ([...LINE].length < 1 || [...LINE].length > 200) {
  throw new Error("line must be 1-200 characters");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(LINE);
