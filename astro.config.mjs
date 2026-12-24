import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import { SITE as SITE_INFO } from './src/config';
import { CHAPTERS } from './src/data/chapters';
import { RESOURCES } from './src/data/resources';
import { TASKS } from './src/data/tasks';
import { CASES } from './src/data/cases';
import { BUSINESS_SCENARIOS } from './src/data/business-scenarios';
import stripLeadingH1 from './src/lib/remark-strip-leading-h1.mjs';

const SITE = SITE_INFO.url;
const env = loadEnv(process.env.NODE_ENV || 'production', process.cwd(), '');
const ASSET_PREFIX = (env.PUBLIC_ASSET_PREFIX || process.env.PUBLIC_ASSET_PREFIX || '').trim().replace(/\/+$/, '');
const DEFAULT_LAST_UPDATED = `${SITE_INFO.updated}T00:00:00.000Z`;
const LAST_UPDATED_BY_URL = new Map(
  [
    ...CHAPTERS.map((chapter) => [`${SITE}/learn/${chapter.slug}/`, chapter.updated]),
    ...RESOURCES.map((resource) => [`${SITE}/resources/${resource.id}/`, resource.updated]),
    ...TASKS.map((task) => [`${SITE}/tasks/${task.slug}/`, task.updated]),
    ...CASES.map((item) => [`${SITE}/cases/${item.slug}/`, item.updated]),
    ...BUSINESS_SCENARIOS.map((item) => [`${SITE}/business/${item.slug}/`, item.updated]),
  ].map(([url, date]) => [url, `${date}T00:00:00.000Z`]),
);

const lastmodFor = (url) => LAST_UPDATED_BY_URL.get(url) ?? DEFAULT_LAST_UPDATED;

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  prefetch: true,
  build: ASSET_PREFIX ? { assetsPrefix: ASSET_PREFIX } : {},
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !page.includes('/search') && !page.includes('/resume/editor'),
      serialize(item) {
        const url = item.url;
        let priority = 0.6;
        let changefreq = 'monthly';
        if (url === `${SITE}/`) {
          priority = 1.0;
          changefreq = 'weekly';
        } else if (url === `${SITE}/learn/`) {
          priority = 0.9;
          changefreq = 'weekly';
        } else if (url.startsWith(`${SITE}/learn/`)) {
          priority = 0.8;
        } else if (
          ['/career/', '/skills/', '/tools/', '/resources/', '/glossary/', '/resume/'].some((p) => url === `${SITE}${p}`)
        ) {
          priority = 0.8;
        } else if (url.startsWith(`${SITE}/tools/`)) {
          priority = 0.6;
        } else if (url === `${SITE}/examples/`) {
          priority = 0.7;
        } else if (url === `${SITE}/interview/bank/`) {
          priority = 0.8;
          changefreq = 'monthly';
        } else if (url === `${SITE}/about/` || url === `${SITE}/license/` || url === `${SITE}/changelog/` || url === `${SITE}/support/`) {
          priority = 0.5;
        }
        return { ...item, lastmod: lastmodFor(url), changefreq, priority };
      },
    }),
  ],
  markdown: {
    processor: satteri({ mdastPlugins: [stripLeadingH1] }),
    shikiConfig: {
      theme: 'github-light',
      wrap: true,
    },
  },
});
