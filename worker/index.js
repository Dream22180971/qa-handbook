const KEY_PREFIX = 'qa:chapter:';
const INITIAL_VIEWS = 1024;
const INITIAL_LIKES = 1024;
const SLUG_RE = /^[a-z0-9][a-z0-9-]{0,79}$/;
const VISITOR_RE = /^[a-zA-Z0-9-]{8,64}$/;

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

async function readCount(kv, key, fallback) {
  const raw = await kv.get(key);
  if (raw === null) return fallback;
  const parsed = Number.parseInt(raw, 10);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : fallback;
}

async function handleStats(request, env) {
  if (request.method !== 'POST') {
    return jsonResponse({ error: 'method_not_allowed' }, 405, { Allow: 'POST' });
  }
  const length = Number(request.headers.get('content-length') || 0);
  if (length > 2048) return jsonResponse({ error: 'payload_too_large' }, 413);

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: 'invalid_json' }, 400);
  }
  if (!body || typeof body !== 'object') return jsonResponse({ error: 'invalid_body' }, 400);

  const { slug, action, visitorId } = body;
  if (typeof slug !== 'string' || !SLUG_RE.test(slug)) {
    return jsonResponse({ error: 'invalid_slug' }, 400);
  }
  if (action !== 'view' && action !== 'like' && action !== 'unlike') {
    return jsonResponse({ error: 'invalid_action' }, 400);
  }
  const hasVisitor = typeof visitorId === 'string' && VISITOR_RE.test(visitorId);
  if ((action === 'like' || action === 'unlike') && !hasVisitor) {
    return jsonResponse({ error: 'invalid_visitor' }, 400);
  }

  const kv = env.QA_HANDBOOK_KV;
  if (!kv) return jsonResponse({ error: 'stats_unavailable' }, 503);

  const viewsKey = `${KEY_PREFIX}${slug}:views`;
  const likesKey = `${KEY_PREFIX}${slug}:likes`;
  const likedKey = hasVisitor ? `${KEY_PREFIX}${slug}:liked:${visitorId}` : '';
  let views = await readCount(kv, viewsKey, INITIAL_VIEWS);
  let likes = await readCount(kv, likesKey, INITIAL_LIKES);
  let liked = hasVisitor ? (await kv.get(likedKey)) === '1' : false;

  if (action === 'view') {
    views += 1;
    await kv.put(viewsKey, String(views));
  } else if (action === 'like') {
    if (!liked) {
      await kv.put(likedKey, '1');
      likes += 1;
      await kv.put(likesKey, String(likes));
      liked = true;
    }
  } else if (liked) {
    await kv.delete(likedKey);
    likes = Math.max(0, likes - 1);
    await kv.put(likesKey, String(likes));
    liked = false;
  }

  return jsonResponse({ slug, views, likes, liked });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith('/api/')) {
      if (url.pathname === '/api/chapter-stats') return handleStats(request, env);
      return jsonResponse({ error: 'not_found' }, 404);
    }
    return env.ASSETS.fetch(request);
  },
};
