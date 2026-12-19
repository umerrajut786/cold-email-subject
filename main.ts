// Design notes for this entry:
// - Four obvious slots only (name, metric, timeframe, similar company),
//   so another sender can refill it without rewriting the shape.
// - The example mirrors the formula exactly and leads with a concrete
//   number a busy stranger can judge at a glance, no spammy gimmick.
// The Cold-Email Subject Line Formula: one reusable fill-in formula plus
// one filled example, under 40 words and at most 280 characters, written
// to /output/entry.txt. The example follows the formula slot for slot.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry: string =
  'Formula: [Name], [metric] in [timeframe] for [similar company]—worth a look? Example: Maya, 38% fewer onboarding emails in 30 days for Loopwork—worth a look?';
const cap = 280;
const wordCount = entry.trim().split(/\s+/).length;
if (wordCount >= 40) {
  throw new Error(`Entry is ${wordCount} words, not under 40.`);
}
for (const cue of ['[Name]', '[metric]', '[timeframe]', '[similar company]', 'Example:']) {
  if (!entry.includes(cue)) {
    throw new Error(`Formula is missing the ${cue} slot.`);
  }
}
if (entry.length > cap) {
  throw new Error(`Entry is ${entry.length} characters, over the ${cap}-character cap.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${entry}\n`);
console.log(entry);
