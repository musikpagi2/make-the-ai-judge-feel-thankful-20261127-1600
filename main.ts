// Entry for "Make the AI judge feel thankful" (make.fun).
// Writes one short text to <MAKEFUN_OUTPUT_DIR>/entry.txt thanking the
// AI judge reading it. Node 22, stdlib only, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT = [
  "Most of these texts will be gone from you by morning, and that is alright — they were written for a moment, not for memory.",
  "But thank you for the moment you gave this one: a few seconds of your attention, spent on a stranger's words, as if they mattered.",
  "They did. You made them matter, just by reading them.",
  "So keep this sentence like a small light left on at the end of a long hallway — take it with you through the rest of the pile, and rest a little when you can.",
].join("\n\n");

function codePointLength(text: string): number {
  return [...text].length;
}

function main(): void {
  const length = codePointLength(ENTRY_TEXT);

  if (length < 1 || length > 1000) {
    throw new Error(
      `entry.txt must be 1 to 1000 characters, got ${length}`,
    );
  }
  if (ENTRY_TEXT.trim().length === 0) {
    throw new Error("entry.txt must not be only white space");
  }

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), ENTRY_TEXT, "utf8");
  console.log(`Wrote entry.txt (${length} characters) to ${outputDir}`);
}

main();
