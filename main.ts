// Entry program for make.fun competition
// "Sorry, I Heard That Wrong" (u-kiencx-sorry-i-heard-that-wrong-1858c729).
//
// Writes one fixed line — the apology a smart speaker gives its owner after
// mishearing them — to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Deterministic: no clock, no randomness, no network, no file reads.
// Node 22, stdlib only. The output is byte-identical on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line: 74 characters, one line, well inside the 1-140 gate.
const ENTRY =
  "Sorry, I heard 'call Mom' as 'call the cops.' She's on her way. So is Mom.";

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

  // Self-check the gate before writing: 1 to 140 characters, not only
  // whitespace. Counted by code point so multi-byte characters count once.
  const length = [...ENTRY].length;
  if (length < 1 || length > 140) {
    throw new Error(`entry is ${length} characters, outside the 1-140 gate`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
}

main();
