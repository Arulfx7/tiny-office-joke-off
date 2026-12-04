// One-Sentence Office Joke-Off — entry program (Node 22, stdlib only).
// Writes the single-sentence office joke to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when the harness sets it)
// and prints the same sentence to stdout. Deterministic, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "My manager asked for my five-year plan, so I handed him my calendar: five years of meetings about planning the next meeting.";

// Gate guards (mirror the sealed scorer): UTF-8 text of 1-199
// characters, not only whitespace, and exactly one sentence.
if (JOKE.length < 1 || JOKE.length > 199) {
  throw new Error(`joke is ${JOKE.length} chars, outside the 1-199 gate`);
}
if (JOKE.trim().length === 0) {
  throw new Error("joke must not be only whitespace");
}
const sentences = JOKE.split(/[.!?]+/).filter((part) => part.trim().length > 0);
if (sentences.length !== 1) {
  throw new Error(`joke must be exactly one sentence, found ${sentences.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
process.stdout.write(JOKE + "\n");
