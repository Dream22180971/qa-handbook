-- Chapter engagement stats (Cloudflare D1)
-- Existing KV counts were imported with views/likes_base preserving the 1024 baseline.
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
