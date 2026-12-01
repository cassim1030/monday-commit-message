// The Monday Morning Commit Message — make.fun program/v1 entry.
// Writes one sentence, at most 200 characters, to /output/entry.txt
// (the grader reads exactly that file; the gate refuses anything
// over 200 characters or only whitespace).
// Run locally: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE =
  'fix: production went down because the Friday deploy finally read its own calendar and realised it was Monday';

// Refuse to write an entry the gate would reject: the line must be
// non-blank and within the gate's 200-character limit.
if (LINE.trim().length === 0 || [...LINE].length > 200) {
  throw new Error('entry line fails the gate: blank or over 200 characters');
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE + '\n', 'utf8');
