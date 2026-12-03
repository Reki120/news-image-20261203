// news-image-20261203 entry (Node 22, standard library only).
// Copies the bundled entry.png next to this file into the output directory
// (MAKEFUN_OUTPUT_DIR outside the grader, /output inside it).

import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const source = new URL('./entry.png', import.meta.url);
copyFileSync(source, join(outDir, 'entry.png'));

// Local guard: warn on stderr if the image ever drifts past the gate's byte cap.
const bytes = statSync(source).size;
if (bytes > 1048576) console.error(`entry.png is ${bytes} bytes, over the 1048576-byte cap`);
