import type { APIRoute } from 'astro';
import { SITE } from '../config';

export const GET: APIRoute = () => {
  const aiBots = [
    'GPTBot',
    'OAI-SearchBot',
    'ChatGPT-User',
    'ClaudeBot',
    'Claude-SearchBot',
    'Claude-User',
    'PerplexityBot',
    'Perplexity-User',
    'Google-Extended',
    'Applebot-Extended',
    'CCBot',
    'Bytespider',
    'meta-externalagent',
  ];
  const lines = ['User-agent: *', 'Allow: /', '', '# 允许主流 AI 搜索与问答爬虫抓取公开内容'];
  for (const bot of aiBots) {
    lines.push('', `User-agent: ${bot}`, 'Allow: /');
  }
  lines.push('', `Sitemap: ${SITE.url}/sitemap-index.xml`, '');
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
