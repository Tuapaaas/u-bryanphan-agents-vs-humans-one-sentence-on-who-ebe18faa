// Agents vs Humans: One Sentence on Who Ships Better Apps
// Entry for make.fun bounty
// u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa
//
// The sentence takes the humans side: by the end of 2027 the scarce
// resource is no longer writing code — agents can generate any app in an
// afternoon — but choosing which app deserves to exist. Taste is the
// bottleneck, and taste is still human. One sentence, 159 characters,
// well inside the 180-character gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "By the end of 2027 humans will ship better everyday apps, because agents can build anything in an afternoon yet only a human knows which app deserves to exist.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, SENTENCE, "utf8");
console.log(`Wrote ${SENTENCE.length} characters to ${outFile}:`);
