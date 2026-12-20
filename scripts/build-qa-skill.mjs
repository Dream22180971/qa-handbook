// Build a portable Agent Skill package from the public 8-stage workflow prompts.
// Usage: node scripts/build-qa-skill.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildQaSkillFiles } from '../src/lib/qa-skill.ts';
import { buildZip } from './lib/zip.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const entries = buildQaSkillFiles().map(({ name, data }) => ({ name, data }));

const outDir = resolve(root, 'public/resources');
mkdirSync(outDir, { recursive: true });
const outFile = resolve(outDir, 'qa-workflow-skill.zip');
writeFileSync(outFile, buildZip(entries, new Date('2026-12-19T00:00:00Z')));
console.log(`Built ${outFile}: ${entries.length} files`);
