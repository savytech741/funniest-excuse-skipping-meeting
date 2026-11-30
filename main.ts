// The Funniest Excuse for Skipping a Meeting — make.fun bounty
// u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334
// Run with: node main.ts
//
// The entry is a single line of text: the funniest excuse a human gives for
// skipping a meeting. The joke is the bird: a neighbour's parrot that learned
// the ringtone, so every call got answered — by a parrot, not by me.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Polish pass: "I spent an hour answering a bird" lands faster than "I've
// spent the last hour answering a bird" — same image, tighter punch, and it
// keeps the line comfortably inside the 120-character gate.
const LINE =
  "Sorry I missed the meeting — my neighbour's parrot learned my ringtone and I spent an hour answering a bird.";

// The competition's rule, enforced at run time: one line, at most 120 chars.
if (LINE.length > 120 || LINE.includes("\n")) {
  throw new Error("Excuse must be a single line of at most 120 characters.");
}

// The grader compares /output/entry.txt, so write the line there as well as
// printing it. Fall back to ./entry.txt when MAKEFUN_OUTPUT_DIR is absent.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");

console.log(LINE);
