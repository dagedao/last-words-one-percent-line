// Last Words at 1 Percent — a phone's final words at 1% battery.
// Writes the one-line entry to entry.txt and exits immediately.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I carried your boarding passes, your passwords, and every 2 a.m. text you were too scared to send. At 1%, I just sent them all.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
// The gate requires 1–200 characters of UTF-8 text, one line, not only whitespace.
if (LINE.includes("\n") || LINE.length < 1 || LINE.length > 200) {
  console.error(`Invalid entry line: ${LINE.length} characters`);
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} characters to ${outPath}: ${LINE}`);
