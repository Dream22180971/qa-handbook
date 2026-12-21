// Ensures the chapter allowlist in worker/index.js matches src/content/book/*.mdx.
// Usage: node scripts/verify-worker-slugs.mjs
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const expected = readdirSync(resolve(root, 'src/content/book'))
  .filter((name) => name.endsWith('.mdx'))
  .map((name) => name.replace(/\.mdx$/, ''))
  .sort();

const workerSource = readFileSync(resolve(root, 'worker/index.js'), 'utf8');
const match = workerSource.match(/const CHAPTER_SLUGS = new Set\(\[([\s\S]*?)\]\);/);
if (!match) {
  console.error('verify-worker-slugs: CHAPTER_SLUGS allowlist not found in worker/index.js');
  process.exit(1);
}

const actual = [...match[1].matchAll(/'([a-z0-9-]+)'/g)].map((item) => item[1]).sort();
const missing = expected.filter((slug) => !actual.includes(slug));
const extra = actual.filter((slug) => !expected.includes(slug));

if (missing.length > 0 || extra.length > 0) {
  console.error('verify-worker-slugs: CHAPTER_SLUGS is out of sync with src/content/book');
  if (missing.length > 0) console.error(`  missing in worker: ${missing.join(', ')}`);
  if (extra.length > 0) console.error(`  not a chapter file: ${extra.join(', ')}`);
  process.exit(1);
}

console.log(`verify-worker-slugs: ${actual.length} chapters match worker allowlist`);
