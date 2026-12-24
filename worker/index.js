// 历史 KV 迁移时带入了 1024 的展示基线，D1 中保留原始值，
// 对外只返回扣除基线后的真实计数，避免把固定基线当成阅读量。
const BASELINE_VIEWS = 1024;
const BASELINE_LIKES = 1024;
const BACKUP_PREFIX = 'qa:backup:stats:';
const BACKUP_RETENTION_SECONDS = 90 * 24 * 60 * 60;
const SLUG_RE = /^[a-z0-9][a-z0-9-]{0,79}$/;
const VISITOR_RE = /^[a-zA-Z0-9-]{8,64}$/;
const ALLOWED_ORIGINS = new Set([
  'https://qatest.seanwalter.cn',
  'https://qa-handbook-site.seanwalter.workers.dev',
]);
const CHAPTER_SLUGS = new Set([
  '01-software-and-testing',
  '02-computer-network-database',
  '03-requirements-and-business',
  '04-testing-concepts-principles',
  '05-testing-process-documents',
  '06-test-case-design-methods',
  '07-test-case-writing-review',
  '08-defect-management',
  '09-web-app-functional-testing',
  '10-linux-test-environment',
  '11-database-sql-validation',
  '12-api-testing-postman',
  '13-packet-capture',
  '14-python-pytest',
  '15-playwright-git-ci',
  '16-performance-testing-basics',
  '17-security-testing-basics',
  '18-ai-assisted-testing',
  '19-resume-interview-portfolio',
  '20-ai-native-testing-foundations',
  '21-test-assets-traceability',
  '22-test-agent-building-blocks',
  '23-multi-agent-gates-evidence',
  '24-agent-evaluation-data-finops',
  '25-ai-qa-roadmap-portfolio',
  '26-llm-ai-product-testing-basics',
  '27-llm-rag-agent-evaluation',
  '28-agent-tools-multimodal-client-ai',
  '29-ai-security-testing',
  '30-ai-eval-engineering-portfolio',
  '31-backend-middleware-testing',
  '32-api-contract-mock-virtualization',
  '33-automation-framework-engineering',
  '34-container-test-environment-cloudnative',
  '35-observability-and-production-diagnosis',
  '36-performance-stability-engineering',
  '37-quality-metrics-test-platform',
  '38-native-app-desktop-client-testing',
  '39-multidevice-compatibility-cloud-testing',
  '40-privacy-compliance-data-security',
  '41-i18n-l10n-accessibility-testing',
]);
const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const RATE_LIMIT_MAX_POSTS = 30;

async function isRateLimited(db, request) {
  const ip = request.headers.get('cf-connecting-ip') || 'unknown';
  const windowStart = Math.floor(Date.now() / RATE_LIMIT_WINDOW_MS) * RATE_LIMIT_WINDOW_MS;
  const bucket = `${ip}:${windowStart}`;
  const row = await db.prepare('SELECT count FROM api_rate_limits WHERE bucket = ?1').bind(bucket).first();
  if (row && Number(row.count) >= RATE_LIMIT_MAX_POSTS) return true;
  await db
    .prepare(
      `INSERT INTO api_rate_limits (bucket, window_start, count)
       VALUES (?1, ?2, 1)
       ON CONFLICT(bucket) DO UPDATE SET count = count + 1`,
    )
    .bind(bucket, windowStart)
    .run();
  return false;
}

const STATS_SQL = `
  SELECT
    s.views,
    s.likes_base + (
      SELECT COUNT(*) FROM chapter_likes l WHERE l.slug = s.slug
    ) AS likes,
    EXISTS(
      SELECT 1 FROM chapter_likes l WHERE l.slug = s.slug AND l.visitor_id = ?2
    ) AS liked
  FROM chapter_stats s
  WHERE s.slug = ?1
`;

function corsHeaders(request) {
  const origin = request.headers.get('origin') || '';
  if (!origin || !ALLOWED_ORIGINS.has(origin)) return { vary: 'Origin' };
  return {
    'access-control-allow-origin': origin,
    'access-control-allow-methods': 'POST, OPTIONS',
    'access-control-allow-headers': 'content-type',
    'access-control-max-age': '86400',
    vary: 'Origin',
  };
}

function jsonResponse(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      'x-content-type-options': 'nosniff',
      ...extraHeaders,
    },
  });
}

async function readStats(db, slug, visitorId) {
  const row = await db.prepare(STATS_SQL).bind(slug, visitorId).first();
  if (!row) {
    return {
      slug,
      views: 0,
      likes: 0,
      liked: false,
    };
  }
  return {
    slug,
    views: Math.max(0, Number(row.views) - BASELINE_VIEWS),
    likes: Math.max(0, Number(row.likes) - BASELINE_LIKES),
    liked: Boolean(row.liked),
  };
}

async function handleStats(request, env, cors) {
  if (request.method !== 'POST') {
    return jsonResponse({ error: 'method_not_allowed' }, 405, { ...cors, Allow: 'POST' });
  }
  const length = Number(request.headers.get('content-length') || 0);
  if (length > 2048) return jsonResponse({ error: 'payload_too_large' }, 413, cors);

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: 'invalid_json' }, 400, cors);
  }
  if (!body || typeof body !== 'object') return jsonResponse({ error: 'invalid_body' }, 400, cors);

  const { slug, action, visitorId } = body;
  if (typeof slug !== 'string' || !SLUG_RE.test(slug) || !CHAPTER_SLUGS.has(slug)) {
    return jsonResponse({ error: 'unknown_slug' }, 400, cors);
  }
  if (action !== 'view' && action !== 'like' && action !== 'unlike') {
    return jsonResponse({ error: 'invalid_action' }, 400, cors);
  }
  if (typeof visitorId !== 'string' || !VISITOR_RE.test(visitorId)) {
    return jsonResponse({ error: 'invalid_visitor' }, 400, cors);
  }

  const db = env.DB;
  if (!db) return jsonResponse({ error: 'stats_unavailable' }, 503, cors);

  try {
    if (await isRateLimited(db, request)) {
      return jsonResponse({ error: 'rate_limited' }, 429, { ...cors, 'Retry-After': '60' });
    }
    if (action === 'view') {
      const day = new Date().toISOString().slice(0, 10);
      const dedup = await db
        .prepare(
          `INSERT OR IGNORE INTO chapter_views_dedup (slug, visitor_id, day)
           VALUES (?1, ?2, ?3)`,
        )
        .bind(slug, visitorId, day)
        .run();
      if (dedup.meta && dedup.meta.changes > 0) {
        await db
          .prepare(
            `INSERT INTO chapter_stats (slug, views, likes_base)
             VALUES (?1, ?2, ?3)
             ON CONFLICT(slug) DO UPDATE SET views = views + 1`,
          )
          .bind(slug, BASELINE_VIEWS + 1, BASELINE_LIKES)
          .run();
      }
    } else if (action === 'like') {
      await db.batch([
        db
          .prepare(
            `INSERT INTO chapter_stats (slug, views, likes_base)
             VALUES (?1, ?2, ?3)
             ON CONFLICT(slug) DO NOTHING`,
          )
          .bind(slug, BASELINE_VIEWS, BASELINE_LIKES),
        db
          .prepare(`INSERT OR IGNORE INTO chapter_likes (slug, visitor_id) VALUES (?1, ?2)`)
          .bind(slug, visitorId),
      ]);
    } else {
      await db
        .prepare(`DELETE FROM chapter_likes WHERE slug = ?1 AND visitor_id = ?2`)
        .bind(slug, visitorId)
        .run();
    }

    const result = await readStats(db, slug, visitorId);
    return jsonResponse(result, 200, cors);
  } catch (error) {
    console.error('chapter-stats failed', error);
    return jsonResponse({ error: 'stats_unavailable' }, 503, cors);
  }
}

async function handleHealth(env, method) {
  try {
    if (!env.DB) throw new Error('DB binding missing');
    await env.DB.prepare('SELECT 1 AS ok').first();
    if (method === 'HEAD') {
      return new Response(null, { status: 200, headers: { 'cache-control': 'no-store' } });
    }
    return jsonResponse({ ok: true, db: 'ok', service: 'qa-handbook-stats' });
  } catch (error) {
    console.error('health check failed', error);
    return jsonResponse({ ok: false, db: 'unavailable' }, 503);
  }
}

async function handleScheduled(event, env) {
  if (!env.DB) throw new Error('DB binding missing');
  const [stats, likes] = await Promise.all([
    env.DB.prepare('SELECT slug, views, likes_base FROM chapter_stats ORDER BY slug').all(),
    env.DB.prepare('SELECT slug, visitor_id FROM chapter_likes ORDER BY slug, visitor_id').all(),
  ]);
  const scheduledAt = new Date(event.scheduledTime || Date.now());
  const snapshot = JSON.stringify({
    generatedAt: scheduledAt.toISOString(),
    baseline: { views: BASELINE_VIEWS, likes: BASELINE_LIKES },
    stats: stats.results || [],
    likes: likes.results || [],
  });

  if (!env.QA_HANDBOOK_KV) throw new Error('QA_HANDBOOK_KV binding missing');
  // 先写快照再清理旧数据：清理失败不影响备份本身。
  const day = scheduledAt.toISOString().slice(0, 10);
  await Promise.all([
    env.QA_HANDBOOK_KV.put(`${BACKUP_PREFIX}${day}`, snapshot, {
      expirationTtl: BACKUP_RETENTION_SECONDS,
    }),
    env.QA_HANDBOOK_KV.put(`${BACKUP_PREFIX}latest`, snapshot),
  ]);

  const cutoffDay = new Date(scheduledAt.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
  try {
    await env.DB.prepare('DELETE FROM chapter_views_dedup WHERE day < ?1').bind(cutoffDay).run();
    await env.DB.prepare('DELETE FROM api_rate_limits WHERE window_start < ?1')
      .bind(scheduledAt.getTime() - 60 * 60 * 1000)
      .run();
  } catch (error) {
    console.error('scheduled cleanup failed', error);
  }

  if (env.HEALTHCHECKS_PING_URL) {
    try {
      const response = await fetch(env.HEALTHCHECKS_PING_URL, { method: 'GET' });
      if (!response.ok) console.error(`healthchecks ping failed: HTTP ${response.status}`);
    } catch (error) {
      console.error('healthchecks ping failed', error);
    }
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith('/api/')) {
      const cors = corsHeaders(request);
      if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
      if (url.pathname === '/api/chapter-stats') return handleStats(request, env, cors);
      if (url.pathname === '/api/health') {
        if (request.method !== 'GET' && request.method !== 'HEAD') {
          return jsonResponse({ error: 'method_not_allowed' }, 405, { ...cors, Allow: 'GET, HEAD' });
        }
        return handleHealth(env, request.method);
      }
      return jsonResponse({ error: 'not_found' }, 404, cors);
    }
    const response = await env.ASSETS.fetch(request);
    if ((request.method === 'GET' || request.method === 'HEAD') && (response.status === 200 || response.status === 304)) {
      const contentType = response.headers.get('content-type') || '';
      if (contentType.includes('text/html')) {
        const headers = new Headers(response.headers);
        headers.set('Cache-Control', 'public, max-age=300, stale-while-revalidate=86400');
        return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
      }
    }
    return response;
  },

  async scheduled(event, env) {
    await handleScheduled(event, env);
  },
};
