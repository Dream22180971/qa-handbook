// Locate a usable Wrangler CLI entry point (env override -> npx cache -> local install).
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

export function findWranglerJs(repoRoot = process.cwd()) {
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

  const local = path.join(repoRoot, 'node_modules/wrangler/bin/wrangler.js');
  if (fs.existsSync(local)) return local;

  throw new Error(
    'Wrangler not found. Run "npm install wrangler@4.176.0 --prefix <temp-dir>" and set WRANGLER_JS=<temp-dir>/node_modules/wrangler/bin/wrangler.js.'
  );
}

export function runWrangler(args, { cwd = process.cwd(), env = {}, encoding = 'utf8' } = {}) {
  const result = spawnSync(process.execPath, [findWranglerJs(), ...args], {
    cwd,
    env: { ...process.env, WRANGLER_HIDE_BANNER: 'true', ...env },
    encoding,
    stdio: encoding ? ['ignore', 'pipe', 'pipe'] : 'inherit',
  });
  if (result.error) throw result.error;
  if (result.status !== 0) {
    const stderr = (result.stderr || '').toString().trim();
    throw new Error(`Wrangler failed (${result.status}): wrangler ${args.join(' ')}\n${stderr}`);
  }
  return result.stdout || '';
}
