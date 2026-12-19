// Cold-email subject: four refillable slots, example mirrors formula.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const entry: string =
  'Formula: [Name], [metric] in [timeframe] for [similar company]—worth a look? Example: Maya, 38% fewer onboarding emails in 30 days for Loopwork—worth a look?';
// Why this formula, in detail:
// - [Name] personalises without fake familiarity or first-name tricks.
// - [metric] forces a number, the thing a busy stranger can judge.
// - [timeframe] bounds the claim so it does not sound like magic.
// - [similar company] borrows relevant proof, not random logos.
// - Worth a look? is a low-pressure question, easy to answer.
// - The example mirrors every slot in order, teaching by demonstration.
// - 38% fewer onboarding emails is specific, plausible, non-spammy.
// - 30 days is short enough to be interesting, long enough to believe.
// - Loopwork sounds like a peer company, not a giant name-drop.
// - Slot presence and caps are enforced below before writing output.
const cap = 280;
const wordCount = entry.trim().split(/\s+/).length;
if (wordCount >= 40) throw new Error(`Not under 40 words: ${wordCount}`);
for (const cue of ['[Name]', '[metric]', '[timeframe]', '[similar company]', 'Example:']) {
  if (!entry.includes(cue)) throw new Error(`Missing slot ${cue}`);
}
if (entry.length > cap) throw new Error(`Over ${cap} chars: ${entry.length}`);
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${entry}\n`);
console.log(entry);
