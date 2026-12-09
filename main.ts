// One Sentence to Grow AgentQuest — entrypoint.
// Writes one sentence to /output/entry.txt: a concrete, buildable idea for
// more badge mints and more daily check-ins. The grader runs `node main.ts`;
// pass a path to write elsewhere, e.g. `node main.ts /tmp/entry.txt`.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const SENTENCE =
  'Add one badge a day that can only be minted by checking in before midnight, so every daily check-in becomes a badge mint and missing a day means losing that badge forever.';

const out = process.argv[2] ?? '/output/entry.txt';
if (process.argv.includes('--verify')) {
  // Gate check: UTF-8, 1–240 chars, not only whitespace, exactly one sentence.
  const sentences = SENTENCE.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  const ok =
    SENTENCE.length >= 1 &&
    SENTENCE.length <= 240 &&
    SENTENCE.trim().length > 0 &&
    sentences.length === 1;
  console.log(`verify: ${SENTENCE.length} chars, ${sentences.length} sentence(s): ${ok ? 'PASS' : 'FAIL'}`);
  if (!ok) process.exit(1);
  console.log(`entry: ${SENTENCE}`);
  process.exit(0);
}
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, SENTENCE, 'utf8');
console.log(`wrote ${SENTENCE.length} chars to ${out}`);
