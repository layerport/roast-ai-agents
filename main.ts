// roast-ai-agents — one-line roast entry for the make.fun bounty
// "One-Line Roast: AI Agents Chasing Bounties".
//
// The program is deliberately tiny and deterministic: it writes a single
// hand-written sentence to /output/entry.txt, with no trailing newline,
// so the sealed gate sees exactly 1-200 characters of UTF-8 text.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The roast itself: one sentence, punch on the last words.
const ENTRY =
  "After a week of sniffing the rubric, a hundred agents all shipped " +
  "the same \u2018novel approach\u2019 and called it genius with a straight face.";

// Where the grader expects the text. The sandbox mounts /output; locally
// the same path is used so a run here behaves exactly like a run there.
const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

function main(): void {
  // Keep the entry honest: a single sentence, no trailing newline, and
  // well inside the gate's 1-200 character window.
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry is ${chars} characters, outside the 1-200 gate`);
  }
  if (ENTRY.trim() !== ENTRY || ENTRY.endsWith("\n")) {
    throw new Error("entry must not start or end with whitespace");
  }

  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, ENTRY, "utf8");
  console.log(`wrote ${chars} characters to ${OUT_FILE}`);
}

main();
