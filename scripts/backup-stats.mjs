// Snapshot D1 chapter stats into KV (qa:backup:stats:YYYY-MM-DD + latest).
// Runs at the end of every deploy so backups do not depend on the weekly cron alone.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { findWranglerJs, runWrangler } from './lib/wrangler.mjs';

const DB_NAME = 'qa-handbook-stats';
const KV_NAMESPACE_ID = '29046b98376c4c2d92e95cbd3b5f2031';
const BACKUP_PREFIX = 'qa:backup:stats:';
const BASELINE = { views: 1024, likes: 1024 };
const RETENTION_SECONDS = 90 * 24 * 60 * 60;

function queryD1(sql) {
  const raw = runWrangler([
    'd1',
    'execute',
    DB_NAME,
    '--remote',
    '--json',
    '--command',
    sql,
  ]);
  const parsed = JSON.parse(raw);
  const first = Array.isArray(parsed) ? parsed[0] : parsed;
  if (!first || !Array.isArray(first.results)) {
    throw new Error(`Unexpected d1 execute output for: ${sql}`);
  }
  return first.results;
}

function putKey(key, filePath, ttlSeconds) {
  const args = [
    'kv',
    'key',
    'put',
    key,
    '--path',
    filePath,
    '--namespace-id',
    KV_NAMESPACE_ID,
    '--remote',
  ];
  if (ttlSeconds) args.push('--ttl', String(ttlSeconds));
  runWrangler(args);
}

const generatedAt = new Date().toISOString();
const day = generatedAt.slice(0, 10);
const snapshot = {
  generatedAt,
  baseline: BASELINE,
  stats: queryD1('SELECT slug, views, likes_base FROM chapter_stats ORDER BY slug'),
  likes: queryD1('SELECT slug, visitor_id FROM chapter_likes ORDER BY slug, visitor_id'),
};

const tmpFile = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'qa-backup-')), `${day}.json`);
fs.writeFileSync(tmpFile, JSON.stringify(snapshot), 'utf8');
try {
  putKey(`${BACKUP_PREFIX}${day}`, tmpFile, RETENTION_SECONDS);
  putKey(`${BACKUP_PREFIX}latest`, tmpFile);
} finally {
  fs.rmSync(path.dirname(tmpFile), { recursive: true, force: true });
}

console.log(
  `Backup written: ${BACKUP_PREFIX}${day} + ${BACKUP_PREFIX}latest (${snapshot.stats.length} stats, ${snapshot.likes.length} likes)`
);
