// Build the downloadable Mini Order Lab archive from labs/mini-order-lab.
// Usage: node scripts/build-lab-zip.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildZip, collectDirectory } from './lib/zip.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const labDir = resolve(root, 'labs/mini-order-lab');
const excludes = new Set(['node_modules', 'test-results', 'playwright-report', '.DS_Store']);
const files = collectDirectory(labDir, 'mini-order-lab', excludes);

const outDir = resolve(root, 'public/resources');
mkdirSync(outDir, { recursive: true });
const outFile = resolve(outDir, 'mini-order-lab.zip');
writeFileSync(outFile, buildZip(files, new Date('2026-12-20T00:00:00Z')));
console.log(`Built ${outFile}: ${files.length} files`);
