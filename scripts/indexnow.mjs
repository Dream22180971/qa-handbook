// Submit built site URLs to IndexNow (Bing, Yandex, Seznam, Naver and other participants).
// Usage:
//   npm run build && npm run indexnow
//   npm run indexnow -- --only=/learn/,/resources/  (submit a subset)
import fs from 'node:fs';
import path from 'node:path';

const SITE = 'https://qatest.seanwalter.cn';
const HOST = 'qatest.seanwalter.cn';
const KEY = 'eab26e34aa3358652808410a31c6a93f';
const KEY_LOCATION = `${SITE}/${KEY}.txt`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';

const args = process.argv.slice(2);
const onlyArg = args.find((arg) => arg.startsWith('--only='));
const only = onlyArg
  ? onlyArg
      .slice('--only='.length)
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean)
  : [];

const sitemapPath = path.resolve('dist/sitemap-0.xml');
if (!fs.existsSync(sitemapPath)) {
  console.error('Missing dist/sitemap-0.xml. Run "npm run build" first.');
  process.exit(1);
}

const xml = fs.readFileSync(sitemapPath, 'utf8');
let urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1].trim());
if (only.length > 0) {
  urls = urls.filter((url) => only.some((part) => url.includes(part)));
}
urls = [...new Set(urls)];

if (urls.length === 0) {
  console.error('No URLs matched.');
  process.exit(1);
}

const response = await fetch(ENDPOINT, {
  method: 'POST',
  headers: { 'content-type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList: urls }),
});

const body = await response.text();
console.log(`IndexNow submitted ${urls.length} URL(s): HTTP ${response.status} ${response.statusText}`);
if (body.trim()) console.log(body.trim());
if (response.status < 200 || response.status >= 300) process.exit(1);
