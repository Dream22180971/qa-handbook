// One-command production release:
// check -> build -> Cloudflare Pages (with _worker.js + D1/KV bindings) -> backup Worker -> IndexNow.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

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

function findWranglerJs() {
  if (process.env.WRANGLER_JS) {
    const configured = path.resolve(process.env.WRANGLER_JS);
    if (fs.existsSync(configured)) return configured;
    throw new Error(`WRANGLER_JS does not exist: ${configured}`);
  }

  const cacheRoots = [
    process.env.npm_config_cache,
    path.join(os.homedir(), '.npm'),
    path.join(os.homedir(), 'AppData/Local/npm-cache'),
    'C:/npm-cache',
  ].filter(Boolean);
  const cached = [];

  for (const root of new Set(cacheRoots)) {
    const npxDir = path.join(root, '_npx');
    if (!fs.existsSync(npxDir)) continue;
    for (const entry of fs.readdirSync(npxDir)) {
      const wranglerDir = path.join(npxDir, entry, 'node_modules/wrangler');
      const bin = path.join(wranglerDir, 'bin/wrangler.js');
      const pkg = path.join(wranglerDir, 'package.json');
      if (!fs.existsSync(bin)) continue;
      let version = '0.0.0';
      try {
        version = JSON.parse(fs.readFileSync(pkg, 'utf8')).version || version;
      } catch {}
      cached.push({ bin, version });
    }
  }

  const versionParts = (value) => value.split('.').map((part) => Number.parseInt(part, 10) || 0);
  cached.sort((a, b) => {
    const av = versionParts(a.version);
    const bv = versionParts(b.version);
    for (let i = 0; i < Math.max(av.length, bv.length); i++) {
      if ((av[i] || 0) !== (bv[i] || 0)) return (bv[i] || 0) - (av[i] || 0);
    }
    return 0;
  });
  if (cached.length > 0) return cached[0].bin;

  const local = path.join(REPO, 'node_modules/wrangler/bin/wrangler.js');
  if (fs.existsSync(local)) return local;

  throw new Error(
    'Wrangler not found. Run "npm install wrangler@4.176.0 --prefix <temp-dir>" and set WRANGLER_JS=<temp-dir>/node_modules/wrangler/bin/wrangler.js.'
  );
}

const wranglerJs = findWranglerJs();
const wranglerEnv = { ...process.env, WRANGLER_HIDE_BANNER: 'true' };

console.log('\n[1/5] Checking site...');
runNpmScript('check');

console.log('\n[2/5] Building dist...');
runNpmScript('build');

console.log('\n[3/5] Deploying Cloudflare Pages production (with same-origin stats Function)...');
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

console.log('\n[4/5] Deploying backup Worker...');
run(process.execPath, [wranglerJs, 'deploy'], { env: wranglerEnv });

console.log('\n[5/5] Submitting sitemap URLs to IndexNow...');
run(process.execPath, [path.join(REPO, 'scripts/indexnow.mjs')]);

console.log('\nDeploy complete: Pages, backup Worker and IndexNow all finished.');
