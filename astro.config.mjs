import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

const LAST_UPDATED = '2026-12-19T00:00:00.000Z';
const SITE = 'https://qatest.seanwalter.cn';

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  prefetch: true,
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !page.includes('/search'),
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
          ['/career/', '/skills/', '/tools/', '/resources/', '/glossary/'].some((p) => url === `${SITE}${p}`)
        ) {
          priority = 0.8;
        } else if (url.startsWith(`${SITE}/tools/`)) {
          priority = 0.6;
        } else if (url === `${SITE}/examples/`) {
          priority = 0.7;
        } else if (url === `${SITE}/about/` || url === `${SITE}/changelog/` || url === `${SITE}/support/`) {
          priority = 0.5;
        }
        return { ...item, lastmod: LAST_UPDATED, changefreq, priority };
      },
    }),
  ],
  markdown: {
    shikiConfig: {
      theme: 'github-light',
      wrap: true,
    },
  },
});
