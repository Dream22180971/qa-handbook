import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE, LEVELS } from '../config';
import { PUBLISHED_CHAPTERS, chapterHref, volumeOf } from '../data/chapters';
import { GLOSSARY } from '../data/glossary';
import { TOOLS } from '../data/tools';
import { RESOURCES, readerKindOf, resourceLink } from '../data/resources';
import { EXAMPLES } from '../data/examples';
import { CASES } from '../data/cases';
import { TASKS } from '../data/tasks';
import { LEARNING_PATHS, pathHours, pathChapterNumbers } from '../data/learning-paths';
import { INTERVIEW_QUESTIONS, SELF_CHECK_IDS } from '../data/interview-questions';
import { BUSINESS_SCENARIOS } from '../data/business-scenarios';

function mdxToPlain(source: string): string {
  return source
    .replace(/^import .*$/gm, '')
    .replace(/<figure[\s\S]*?<\/figure>/g, '')
    .replace(/<Callout[^>]*title="([^"]+)"[^>]*>/g, '\n\n**$1**\n\n')
    .replace(/<Callout[^>]*>/g, '\n\n')
    .replace(/<\/Callout>/g, '\n\n')
    .replace(/<Problem[^>]*n="([^"]+)"[^>]*>/g, '\n\n**练习 $1**\n\n')
    .replace(/<\/Problem>/g, '\n\n')
    .replace(/<Answer[^>]*>/g, '\n\n*参考答案：*\n\n')
    .replace(/<\/Answer>/g, '\n\n')
    .replace(/<[^>]+>/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export const GET: APIRoute = async () => {
  const entries = await getCollection('book');
  const byId = new Map(entries.map((entry) => [entry.id, entry]));
  const abs = (path: string) => `${SITE.url}${path}`;
  const out: string[] = [];

  out.push(`# ${SITE.name}（${SITE.latin}）· 完整教材与知识库文本`);
  out.push('');
  out.push(`> ${SITE.description}`);
  out.push('');
  out.push(`站点：${SITE.url} ｜ 版本：${SITE.version} ｜ 最近修订：${SITE.updated} ｜ 语言：zh-CN`);
  out.push('');
  out.push('本站是面向零基础与转岗读者的软件测试知识库与教材。本文件打包已发布章节的完整正文（图示已省略）、术语表、工具、资料与示例清单，便于 AI 搜索、问答与教学引用。引用时请标注章节标题与站点 URL。内容采用 CC BY-NC-SA 4.0 许可，不得去除署名、洗稿或用于商业用途；完整说明见 ' + abs('/license/') + ' 。');
  out.push('');

  for (const chapter of PUBLISHED_CHAPTERS) {
    const entry = byId.get(chapter.slug);
    if (!entry) continue;
    const volume = volumeOf(chapter.volume);
    out.push('---');
    out.push('');
    out.push(`# 第${chapter.number}章 ${chapter.title}`);
    out.push('');
    out.push(`- 所属：${volume.numeral} ${volume.name}`);
    out.push(`- 阅读层级：${LEVELS[chapter.level].label}`);
    out.push(`- 预计学时：${chapter.hours} 学时`);
    out.push(`- 先修：${chapter.prereqs.length ? chapter.prereqs.map((n) => `第${n}章`).join('、') : '无'}`);
    out.push(`- 关键词：${chapter.keywords.join('、')}`);
    out.push(`- 本章产出：${chapter.deliverable}`);
    out.push(`- 最近修订：${chapter.updated}`);
    out.push(`- 原文链接：${abs(chapterHref(chapter))}`);
    out.push('');
    out.push(mdxToPlain(entry.body ?? ''));
    out.push('');
  }

  out.push('---');
  out.push('');
  out.push('# 附：术语表');
  out.push('');
  for (const term of GLOSSARY) {
    out.push(`- **${term.term}**（${term.en}）：${term.def}（关联第${term.chapter}章）`);
  }
  out.push('');
  out.push('---');
  out.push('');
  out.push('# 附：工具箱（浏览器本地运行）');
  out.push('');
  for (const tool of TOOLS) {
    out.push(`- **${tool.name}**（${abs(`/tools/${tool.slug}/`)}）：${tool.desc}`);
  }
  out.push('');
  out.push('---');
  out.push('');
  out.push('# 附：资料下载');
  out.push('');
  for (const resource of RESOURCES) {
    const files = resource.files.map((file) => `${file.label}：${abs(file.href)}`).join('，');
    const reader = readerKindOf(resource) ? `在线阅读：${abs(resourceLink(resource))}；` : '';
    out.push(`- **${resource.name}**（${resource.category}，${reader}${files}）：${resource.description}`);
  }
  out.push('');
  out.push('---');
  out.push('');
  out.push('# 附：示例库');
  out.push('');
  for (const example of EXAMPLES) {
    out.push(`- **第${example.chapter}章 · ${example.title}**（${example.language}，${abs('/examples/')}）：${example.description}`);
  }
  out.push('');
  out.push('---');
  out.push('');
  out.push('# 附：实战案例（脱敏项目复盘）');
  out.push('');
  for (const item of CASES) {
    out.push(`## ${item.title}`);
    out.push('');
    out.push(`- 案例定位：${item.label}`);
    out.push(`- 原文链接：${abs(`/cases/${item.slug}/`)}`);
    out.push(`- 摘要：${item.description}`);
    out.push(`- 关键数据：${item.metrics.map((metric) => `${metric.label} ${metric.value}`).join('；')}`);
    out.push(`- 相关章节：${item.relatedChapters.map((n) => `第${n}章`).join('、')}`);
    out.push(`- 适用边界：${item.boundary}`);
    out.push('');
  }
  out.push('---');
  out.push('');
  out.push('# 附：按任务找方法');
  out.push('');
  for (const task of TASKS) {
    out.push(`## ${task.title}`);
    out.push('');
    out.push(`- 原文链接：${abs(`/tasks/${task.slug}/`)}`);
    out.push(`- 适用场景：${task.when.join('；')}`);
    out.push(`- 核心章节：${task.chapters.map((n) => `第${n}章`).join('、')}`);
    out.push(`- 操作步骤：${task.steps.map((step, index) => `${index + 1}. ${step.title}：${step.detail}`).join(' ')}`);
    out.push(`- 交付物：${task.deliverable}`);
    out.push(`- 自查清单：${task.checklist.join('；')}`);
    out.push('');
  }
  out.push('---');
  out.push('');
  out.push('# 附：按背景学习路线');
  out.push('');
  for (const path of LEARNING_PATHS) {
    out.push(`## ${path.label}：${path.title}`);
    out.push('');
    out.push(`- 入口：${abs('/learn/')}?path=${path.id}#learning-paths-title`);
    out.push(`- 适合谁：${path.forWho}`);
    out.push(`- 说明：${path.summary}`);
    if (path.assumedChapters.length > 0) out.push(`- 已有基础先确认：${path.assumedNote}`);
    for (const stage of path.stages) {
      out.push(`- 阶段「${stage.title}」：${stage.chapters.map((n) => `第${n}章`).join('、')}；产出：${stage.output}`);
    }
    out.push(`- 路线规模：${pathChapterNumbers(path).length} 章、${pathHours(path)} 学时、${path.stages.length} 阶段`);
    out.push(`- 走完能做什么：${path.outcome}`);
    out.push('');
  }
  out.push('---');
  out.push('');
  out.push('# 附：场景面试题与本地自评');
  out.push('');
  out.push(`- 入口：${abs('/interview/')}`);
  out.push(`- 说明：${INTERVIEW_QUESTIONS.length} 道场景题，覆盖 6 类能力；另有 ${SELF_CHECK_IDS.length} 题本地自评（结果只保存在当前浏览器）。以下为题目、参考思路、追问、扣分点与关联章节。`);
  out.push('');
  for (const question of INTERVIEW_QUESTIONS) {
    out.push(`## ${question.question}`);
    out.push('');
    out.push(`- 题目 ID：${question.id}`);
    out.push(`- 分类与难度：${question.category} · ${question.difficulty}`);
    out.push(`- 原文链接：${abs(`/interview/#q-${question.id}`)}`);
    out.push(`- 标签：${question.tags.join('、')}`);
    out.push(`- 参考思路：${question.answer.map((line, index) => `${index + 1}. ${line}`).join(' ')}`);
    out.push(`- 面试官可能追问：${question.followup}`);
    out.push(`- 容易扣分：${question.pitfall}`);
    out.push(`- 关联章节：${question.chapters.map((n) => `第${n}章`).join('、')}`);
    out.push('');
  }
  out.push('---');
  out.push('');
  out.push('# 附：业务场景测试专题');
  out.push('');
  out.push(`- 入口：${abs('/business/')}`);
  out.push('');
  for (const scenario of BUSINESS_SCENARIOS) {
    out.push(`## ${scenario.title}`);
    out.push('');
    out.push(`- 原文链接：${abs(`/business/${scenario.slug}/`)}`);
    out.push(`- 关键词：${scenario.keywords.join('、')}`);
    out.push(`- 摘要：${scenario.description}`);
    out.push(`- 业务链路：${scenario.chain.map((step) => `${step.stage}：${step.what}（关注：${step.focus}）`).join(' ')}`);
    out.push(`- 风险地图：${scenario.risks.map((risk) => `${risk.risk}（触发：${risk.trigger}；影响：${risk.impact}；验证：${risk.check}）`).join(' ')}`);
    out.push(`- 检查表：${scenario.checklist.map((group) => `${group.group}：${group.items.join('；')}`).join(' ')}`);
    out.push(`- 场景推演：${scenario.example.title} 前提：${scenario.example.premise} 推演：${scenario.example.walkthrough.join(' ')} 判断：${scenario.example.verdict}`);
    out.push(`- 相关章节：${scenario.chapters.map((n) => `第${n}章`).join('、')}`);
    out.push(`- 适用边界：${scenario.boundary}`);
    out.push('');
  }
  out.push('---');
  out.push('');
  out.push('# 附：可运行实验项目 Mini Order Lab');
  out.push('');
  out.push(`- 实验说明：${abs('/lab/')}`);
  out.push('- 公开仓库：https://github.com/Dream22180971/mini-order-lab （MIT）');
  out.push(`- 下载包：${abs('/resources/mini-order-lab.zip')}`);
  out.push('- 内容：Node.js 订单与支付接口服务（内存存储）、浏览器页面、9 条 node:test 接口测试、5 条 Playwright E2E（含网络中断后复用同一幂等键重试）与 12 条 AI 工单分诊评测样本（默认确定性 baseline，可接 OpenAI 兼容接口）。');
  out.push('- 本地命令：npm install；npm run test:api；npm run test:e2e；npm run eval；npm start（http://127.0.0.1:4173）。');
  out.push('- 边界：教学实验，不接入真实支付渠道，不包含用户认证与生产级持久化；baseline 是确定性规则基线，不代表真实大模型质量。');
  out.push('');
  out.push('---');
  out.push('');
  out.push('# 附：站点栏目');
  out.push('');
  out.push(`- 教材地图：${abs('/learn/')}`);
  out.push(`- 按任务找方法：${abs('/tasks/')}`);
  out.push(`- 实训中心：${abs('/practice/')}`);
  out.push(`- 场景面试题与自评：${abs('/interview/')}`);
  out.push(`- 业务场景测试专题：${abs('/business/')}`);
  out.push(`- Mini Order Lab 实验项目：${abs('/lab/')}`);
  out.push(`- 岗位与转岗指南：${abs('/career/')}`);
  out.push(`- 能力矩阵：${abs('/skills/')}`);
  out.push(`- 术语表：${abs('/glossary/')}`);
  out.push(`- 工具箱：${abs('/tools/')}`);
  out.push(`- 资料下载：${abs('/resources/')}`);
  out.push(`- 示例库：${abs('/examples/')}`);
  out.push(`- 实战案例：${abs('/cases/')}`);
  out.push(`- 更新记录：${abs('/changelog/')}`);
  out.push(`- 关于这本手册与参考来源：${abs('/about/')}`);
  out.push(`- 联系与支持：${abs('/support/')}`);
  out.push(`- AI 教学提示词：${abs('/ai-tutor/')}`);
  out.push(`- 测试岗简历模板与在线制作：${abs('/resume/')}`);
  out.push('');

  return new Response(out.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
