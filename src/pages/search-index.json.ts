import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { PUBLISHED_CHAPTERS, chapterHref } from '../data/chapters';
import { GLOSSARY } from '../data/glossary';
import { TOOLS } from '../data/tools';
import { RESOURCES } from '../data/resources';
import { SITE } from '../config';

function stripMdx(source: string): string {
  return source
    .replace(/^import .*$/gm, ' ')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#>*`|{}[\]]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export const GET: APIRoute = async () => {
  const entries = await getCollection('book');
  const byId = new Map(entries.map((entry) => [entry.id, entry]));
  const items: { type: string; title: string; url: string; text: string }[] = [];

  for (const chapter of PUBLISHED_CHAPTERS) {
    const entry = byId.get(chapter.slug);
    if (!entry) continue;
    const body = stripMdx(entry.body ?? '').slice(0, 8000);
    items.push({
      type: '章节',
      title: `第${chapter.number}章 ${chapter.title}`,
      url: chapterHref(chapter),
      text: `${chapter.description} 关键词：${chapter.keywords.join('、')}。${body}`,
    });
  }

  for (const term of GLOSSARY) {
    items.push({
      type: '术语',
      title: `${term.term} · ${term.en}`,
      url: `/glossary/#t-${term.id}`,
      text: term.def,
    });
  }

  for (const tool of TOOLS) {
    items.push({
      type: '工具',
      title: tool.name,
      url: `/tools/${tool.slug}/`,
      text: `${tool.group}：${tool.desc}`,
    });
  }

  for (const resource of RESOURCES) {
    items.push({
      type: '资料',
      title: resource.name,
      url: '/resources/',
      text: `${resource.category}：${resource.description}`,
    });
  }

  items.push(
    {
      type: '页面',
      title: '教材地图',
      url: '/learn/',
      text: '四卷十九章 学习路线 先看懂 学会做 再深入 先修 学时 常见问题',
    },
    {
      type: '页面',
      title: '岗位与转岗指南',
      url: '/career/',
      text: '软件测试岗位是做什么的 岗位方向 进阶路线 转岗 开发转测试 运维转测试 产品转测试 零基础 招聘信息怎么看',
    },
    {
      type: '页面',
      title: '能力矩阵',
      url: '/skills/',
      text: '初级 中级 高级 专家 测试基础 功能测试 自动化 专项测试 AI 辅助测试 职业路径',
    },
    {
      type: '页面',
      title: '示例库',
      url: '/examples/',
      text: '代码示例 Python SQL Gherkin 登录缺陷 订单查询 优惠券测试点 错误缺陷失效',
    },
  );

  const payload = JSON.stringify({
    site: SITE.name,
    generatedAt: new Date().toISOString(),
    items,
  });

  return new Response(payload, {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
