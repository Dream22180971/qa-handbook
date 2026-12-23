-- Chapter engagement stats (Cloudflare D1)
-- 历史 KV 计数导入时保留了 1024 的展示基线；Worker 对外返回的是扣除基线后的真实计数。
CREATE TABLE IF NOT EXISTS chapter_stats (
  slug TEXT PRIMARY KEY,
  views INTEGER NOT NULL DEFAULT 1024,
  likes_base INTEGER NOT NULL DEFAULT 1024
);

CREATE TABLE IF NOT EXISTS chapter_likes (
  slug TEXT NOT NULL,
  visitor_id TEXT NOT NULL,
  PRIMARY KEY (slug, visitor_id)
);

CREATE TABLE IF NOT EXISTS chapter_views_dedup (
  slug TEXT NOT NULL,
  visitor_id TEXT NOT NULL,
  day TEXT NOT NULL,
  PRIMARY KEY (slug, visitor_id, day)
);

CREATE TABLE IF NOT EXISTS api_rate_limits (
  bucket TEXT PRIMARY KEY,
  window_start INTEGER NOT NULL,
  count INTEGER NOT NULL
);
