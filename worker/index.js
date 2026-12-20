const INITIAL_VIEWS = 1024;
const INITIAL_LIKES = 1024;
const BACKUP_PREFIX = 'qa:backup:stats:';
const BACKUP_RETENTION_SECONDS = 90 * 24 * 60 * 60;
const SLUG_RE = /^[a-z0-9][a-z0-9-]{0,79}$/;
const VISITOR_RE = /^[a-zA-Z0-9-]{8,64}$/;
const ALLOWED_ORIGINS = new Set([
  'https://qatest.seanwalter.cn',
  'https://qa-handbook-site.seanwalter.workers.dev',
]);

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
      ...extraHeaders,
    },
  });
}

async function readStats(db, slug, visitorId) {
  const row = await db.prepare(STATS_SQL).bind(slug, visitorId).first();
  if (!row) {
    return {
      slug,
      views: INITIAL_VIEWS,
      likes: INITIAL_LIKES,
      liked: false,
    };
  }
  return {
    slug,
    views: Number(row.views),
    likes: Number(row.likes),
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
  if (typeof slug !== 'string' || !SLUG_RE.test(slug)) {
    return jsonResponse({ error: 'invalid_slug' }, 400, cors);
  }
  if (action !== 'view' && action !== 'like' && action !== 'unlike') {
    return jsonResponse({ error: 'invalid_action' }, 400, cors);
  }
  const hasVisitor = typeof visitorId === 'string' && VISITOR_RE.test(visitorId);
  if ((action === 'like' || action === 'unlike') && !hasVisitor) {
    return jsonResponse({ error: 'invalid_visitor' }, 400, cors);
  }

  const db = env.DB;
  if (!db) return jsonResponse({ error: 'stats_unavailable' }, 503, cors);

  try {
    if (action === 'view') {
      await db
        .prepare(
          `INSERT INTO chapter_stats (slug, views, likes_base)
           VALUES (?1, ?2, ?3)
           ON CONFLICT(slug) DO UPDATE SET views = views + 1`,
        )
        .bind(slug, INITIAL_VIEWS + 1, INITIAL_LIKES)
        .run();
    } else if (action === 'like') {
      await db.batch([
        db
          .prepare(
            `INSERT INTO chapter_stats (slug, views, likes_base)
             VALUES (?1, ?2, ?3)
             ON CONFLICT(slug) DO NOTHING`,
          )
          .bind(slug, INITIAL_VIEWS, INITIAL_LIKES),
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

    const result = await readStats(db, slug, hasVisitor ? visitorId : '');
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
    baseline: { views: INITIAL_VIEWS, likes: INITIAL_LIKES },
    stats: stats.results || [],
    likes: likes.results || [],
  });

  if (!env.QA_HANDBOOK_KV) throw new Error('QA_HANDBOOK_KV binding missing');
  const day = scheduledAt.toISOString().slice(0, 10);
  await Promise.all([
    env.QA_HANDBOOK_KV.put(`${BACKUP_PREFIX}${day}`, snapshot, {
      expirationTtl: BACKUP_RETENTION_SECONDS,
    }),
    env.QA_HANDBOOK_KV.put(`${BACKUP_PREFIX}latest`, snapshot),
  ]);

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
    return env.ASSETS.fetch(request);
  },

  async scheduled(event, env) {
    await handleScheduled(event, env);
  },
};
