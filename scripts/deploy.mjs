// One-command production release:
// check -> build -> Cloudflare Pages (with _worker.js + D1/KV bindings) -> backup Worker
// -> D1 stats snapshot to KV -> IndexNow.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { findWranglerJs } from './lib/wrangler.mjs';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PAGES_PROJECT = 'qatest-handbook';

function preparePagesStaging() {
  const staging = fs.mkdtempSync(path.join(os.tmpdir(), 'qa-pages-deploy-'));
  fs.mkdirSync(path.join(staging, 'dist'));
  fs.cpSync(path.join(REPO, 'dist'), path.join(staging, 'dist'), { recursive: true });
  fs.copyFileSync(path.join(REPO, 'worker/index.js'), path.join(staging, 'dist/_worker.js'));

  const workerConfig = JSON.parse(fs.readFileSync(path.join(REPO, 'wrangler.jsonc'), 'utf8'));
  const pagesConfig = {
    name: PAGES_PROJECT,
    compatibility_date: workerConfig.compatibility_date || '2026-12-19',
    pages_build_output_dir: './dist',
    kv_namespaces: workerConfig.kv_namespaces || [],
    d1_databases: workerConfig.d1_databases || [],
  };
  fs.writeFileSync(path.join(staging, 'wrangler.jsonc'), `${JSON.stringify(pagesConfig, null, 2)}\n`);
  return staging;
}

function run(command, args, options = {}) {
  const result = spawnSync(command, args, {
    cwd: REPO,
    stdio: 'inherit',
    ...options,
  });
  if (result.error) throw result.error;
  if (result.status !== 0) {
    throw new Error(`Command failed (${result.status}): ${command} ${args.join(' ')}`);
  }
}

function runNpmScript(script) {
  const npmCli = process.env.npm_execpath;
  if (npmCli && fs.existsSync(npmCli)) {
    run(process.execPath, [npmCli, 'run', script]);
    return;
  }
  const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
  run(npm, ['run', script], { shell: process.platform === 'win32' });
}

const wranglerJs = findWranglerJs(REPO);
// Pin Node's global fetch dispatcher to IPv4 for every wrangler child process.
// Without it, Cloudflare API calls intermittently fail with ECONNRESET (IPv6 path).
const ipv4Preload = path.join(REPO, 'scripts/lib/ipv4-fetch.mjs');
const nodeOptions = [process.env.NODE_OPTIONS, `--import=file:///${ipv4Preload.replace(/\\/g, '/')}`]
  .filter(Boolean)
  .join(' ');
const wranglerEnv = { ...process.env, WRANGLER_HIDE_BANNER: 'true', NODE_OPTIONS: nodeOptions };

console.log('\n[1/6] Checking site...');
runNpmScript('check');

console.log('\n[2/6] Building dist...');
runNpmScript('build');

console.log('\n[3/6] Deploying Cloudflare Pages production (with same-origin stats Function)...');
const pagesStaging = preparePagesStaging();
try {
  run(process.execPath, [
    wranglerJs,
    'pages',
    'deploy',
    '--branch',
    'master',
  ], { env: wranglerEnv, cwd: pagesStaging });
} finally {
  fs.rmSync(pagesStaging, { recursive: true, force: true });
}

console.log('\n[4/6] Deploying backup Worker...');
run(process.execPath, [wranglerJs, 'deploy'], { env: wranglerEnv });

let backupError = null;
console.log('\n[5/6] Snapshotting D1 stats into KV...');
try {
  run(process.execPath, [path.join(REPO, 'scripts/backup-stats.mjs')], {
    env: { ...wranglerEnv, WRANGLER_JS: wranglerJs },
  });
} catch (error) {
  backupError = error;
  console.error(`Stats snapshot failed (IndexNow still runs): ${error.message}`);
}

console.log('\n[6/6] Submitting sitemap URLs to IndexNow...');
run(process.execPath, [path.join(REPO, 'scripts/indexnow.mjs')]);

if (backupError) {
  console.error('\nDeploy finished with warnings: Pages and backup Worker are live, but the D1 snapshot failed. Run "npm run backup" to retry.');
  process.exitCode = 1;
} else {
  console.log('\nDeploy complete: Pages, backup Worker, D1 snapshot and IndexNow all finished.');
}
