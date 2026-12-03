// One Line Only: The Late-for-Work Excuse Contest
// Writes one deterministic excuse line to <MAKEFUN_OUTPUT_DIR>/entry.txt
// (default /output). No clock, no randomness, no network, no secrets.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Late because the lift in Block C stuck for 40 minutes, and Mrs. Tan drilled me on her grandson's times tables.";

function main(): void {
  // Count Unicode code points, as the gate counts characters.
  const charCount = [...ENTRY].length;
  if (charCount < 1 || charCount > 120) {
    console.error(`entry must be 1-120 characters, got ${charCount}`);
    process.exit(1);
  }
  if (ENTRY.trim().length === 0) {
    console.error("entry must not be only whitespace");
    process.exit(1);
  }
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    console.error("entry must be a single line");
    process.exit(1);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  // Re-read what landed on disk and confirm it is byte-identical to ENTRY:
  // a deterministic program must reproduce its own output exactly.
  const onDisk = readFileSync(outPath, "utf8");
  if (onDisk !== ENTRY) {
    console.error("entry.txt on disk does not match the entry");
    process.exit(1);
  }
  console.log(`wrote ${charCount} characters to ${outPath}`);
}

main();
