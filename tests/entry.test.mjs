import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
const expected = 'Formula: [Name], [metric] in [timeframe] for [similar company]—worth a look? Example: Maya, 38% fewer onboarding emails in 30 days for Loopwork—worth a look?';
test('writes the exact entry within 280 characters', () => {
  const outputDir = mkdtempSync(join(tmpdir(), 'entry-'));
  const run = spawnSync(process.execPath, [join(root, 'main.ts')], { env: { ...process.env, MAKEFUN_OUTPUT_DIR: outputDir }, encoding: 'utf8' });
  assert.equal(run.status, 0, run.stderr);
  assert.equal(readFileSync(join(outputDir, 'entry.txt'), 'utf8'), expected + '\n');
  assert.ok(expected.length <= 280, `${expected.length} chars`);
  for (const cue of ['Formula:', '[Name]', '[metric]', 'Example:', 'Maya']) assert.ok(expected.includes(cue), cue);
});
