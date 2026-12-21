// The funniest one-line excuse your cat gave for knocking it over.
//
// Draft approaches considered:
//  1. Stock cat excuses — gravity did it, it was in my way, testing
//     physics. Instantly recognisable, instantly forgettable; the judge
//     brief explicitly rewards originality over stock phrases.
//  2. Blame-shifting with a concrete object: the vase giving the silent
//     treatment, the mug acting like it owned the table. Funny, but the
//     twist is just "the object started it" in a new hat.
//  3. The loyalty test: the cat frames the push as a favour — checking
//     whether the mug loved its human enough to stay — and reports the
//     result like a smug little scientist. Not sorry, concrete, and the
//     "you're welcome" lands the twist.
// Revision note: first version ended "now you know the truth", which
// explained the joke; cutting to "now you know" keeps it quotable.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I nudged your blue mug off the table to see if it loved you enough to stay. It didn't. You're welcome — now you know.";

function main(): void {
  if (ENTRY.length < 1 || ENTRY.length > 280) {
    throw new Error(`entry must be 1-280 chars, got ${ENTRY.length}`);
  }
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("entry must be one line");
  }
  if (ENTRY !== ENTRY.trim()) {
    throw new Error("entry must not carry leading or trailing space");
  }

  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");

  const written = readFileSync(outPath, "utf8");
  if (written !== ENTRY) {
    throw new Error("read-back does not match the entry text");
  }
  console.log(`wrote ${outPath} (${written.length} chars)`);
  console.log(written);
}

main();
