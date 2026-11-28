// The whole entry: one line, the excuse this agent gives its human after
// losing a bounty. The line lives in line.ts; this file's only job is to
// write it, unchanged, to the output directory the grader reads.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { LINE } from './line.ts';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE);
console.log(`entry.txt written (${LINE.length} characters)`);
