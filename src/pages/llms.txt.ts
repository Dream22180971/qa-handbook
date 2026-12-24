import type { APIRoute } from 'astro';
import { SITE, LEVELS } from '../config';
import { VOLUMES, PUBLISHED_CHAPTERS, chapterHref, chaptersOfVolume } from '../data/chapters';
import { TOOLS } from '../data/tools';
import { RESOURCES, readerKindOf, resourceLink } from '../data/resources';
import { GLOSSARY } from '../data/glossary';
import { CASES } from '../data/cases';
import { TASKS } from '../data/tasks';
import { LEARNING_PATHS, pathHours, pathChapterNumbers } from '../data/learning-paths';
import { INTERVIEW_QUESTIONS, SELF_CHECK_IDS } from '../data/interview-questions';
import { BUSINESS_SCENARIOS } from '../data/business-scenarios';
import { BANK_SECTIONS, BANK_QUESTIONS } from '../data/interview-bank';

export const GET: APIRoute = () => {
  const lines: string[] = [];
  const abs = (path: string) => `${SITE.url}${path}`;

  lines.push(`# ${SITE.name}（${SITE.latin}）`);
  lines.push('');
  lines.push(`> ${SITE.description}`);
  lines.push('');
  lines.push(`版本：${SITE.version} ｜ 最近修订：${SITE.updated} ｜ 语言：zh-CN`);
  lines.push('');
  lines.push('本站是面向零基础与转岗读者的软件测试知识库与教材，全站静态公开、可索引。每章包含学习目标、正文、练习与参考答案、过关自查、对应示例与配套资源，并标注最近修订日期。');
  lines.push('');
  lines.push(`许可与署名：除特别注明外，本站内容为原创，采用 CC BY-NC-SA 4.0（署名-非商业性使用-相同方式共享）。引用、摘录或转载请注明来源「${SITE.name}」并附原文链接 ${SITE.url}；不得去除署名、洗稿或用于商业用途。完整说明：${abs('/license/')}`);
  lines.push('');
  lines.push('## 已发布章节');
  lines.push('');
  for (const chapter of PUBLISHED_CHAPTERS) {
    lines.push(`- [第${chapter.number}章 ${chapter.title}](${abs(chapterHref(chapter))})：${chapter.description}（${LEVELS[chapter.level].label}，约 ${chapter.hours} 学时，先修：${chapter.prereqs.length ? chapter.prereqs.map((n) => `第${n}章`).join('、') : '无'}）`);
  }
  lines.push('');
  const plannedVolumes = VOLUMES.map((volume) => ({
    volume,
    planned: chaptersOfVolume(volume.id).filter((c) => !c.published),
  })).filter((item) => item.planned.length > 0);
  if (plannedVolumes.length > 0) {
    lines.push('## 教材编写计划');
    lines.push('');
  }
  for (const { volume, planned } of plannedVolumes) {
    lines.push(`### ${volume.numeral} ${volume.name}`);
    lines.push('');
    lines.push(volume.lead);
    lines.push('');
    for (const c of planned) {
      lines.push(`- 第${c.number}章 ${c.title}：${c.description}`);
    }
    lines.push('');
  }
  lines.push('## 实战案例（脱敏项目复盘）');
  lines.push('');
  for (const item of CASES) {
    lines.push(`- [${item.title}](${abs(`/cases/${item.slug}/`)}): ${item.description}（${item.label}，约 ${item.readMinutes} 分钟；相关章节：${item.relatedChapters.map((n) => `第${n}章`).join('、')}）`);
  }
  lines.push('');
  lines.push('## 按任务找方法（Task Navigator）');
  lines.push('');
  for (const task of TASKS) {
    lines.push(`- [${task.title}](${abs(`/tasks/${task.slug}/`)})：${task.summary}（核心章节：${task.chapters.map((n) => `第${n}章`).join('、')}；${task.steps.length} 步；交付物：${task.deliverable}）`);
  }
  lines.push('');
  lines.push('## 按背景学习路线');
  lines.push('');
  for (const path of LEARNING_PATHS) {
    lines.push(`- ${path.label}：${path.title} — ${path.forWho}（约 ${pathHours(path)} 学时，${path.stages.length} 阶段，${pathChapterNumbers(path).length} 章：${path.stages.map((stage) => `${stage.title}（${stage.chapters.map((n) => `第${n}章`).join('、')}）`).join(' → ')}；入口：${abs('/learn/')}?path=${path.id}#learning-paths-title）`);
  }
  lines.push('');
  lines.push('## 实训中心');
  lines.push('');
  lines.push(`- [实训中心](${abs('/practice/')})：面试自测、业务场景专题与可运行实验项目三个实训入口。`);
  lines.push('');
  lines.push('## 场景面试题与本地自评');
  lines.push('');
  lines.push(`- [场景面试题与自评](${abs('/interview/')})：${INTERVIEW_QUESTIONS.length} 道场景题，覆盖需求与设计、接口与自动化、缺陷与质量、性能与稳定性、AI 与 Agent、业务与协作六类；每题含参考思路、追问、扣分点与教材章节；另有 ${SELF_CHECK_IDS.length} 题本地自评（结果只保存在当前浏览器）。`);
  for (const question of INTERVIEW_QUESTIONS) {
    lines.push(`- [${question.question}](${abs(`/interview/#q-${question.id}`)})：${question.category} · ${question.difficulty}；${question.answer[0]}（关联：${question.chapters.map((n) => `第${n}章`).join('、')}）`);
  }
  lines.push('');
  lines.push('## 面试题库（2026）');
  lines.push('');
  lines.push(`- [2026 软件测试面试题库](${abs('/interview/bank/')})：共 ${BANK_QUESTIONS.length} 道题，分 ${BANK_SECTIONS.length} 组；含测试基本功、进阶追问、AI 与大模型测试、Agent 专题；每题含考察点、完整参考答法，以及「会追问」与「别这样答」提示。分部分页面：基本功 ${abs('/interview/bank/')}、进阶 ${abs('/interview/bank/2/')}、AI 与大模型 ${abs('/interview/bank/3/')}、Agent ${abs('/interview/bank/4/')}。`);
  for (const section of BANK_SECTIONS) {
    lines.push(`- ${section.title}（${section.questions.length} 道）：${section.lead}`);
  }
  lines.push('');
  lines.push('## 业务场景测试专题');
  lines.push('');
  lines.push(`- [业务场景测试专题](${abs('/business/')})：按业务链路、风险地图、检查表与场景推演组织的高频业务测试专题。`);
  for (const scenario of BUSINESS_SCENARIOS) {
    const checkCount = scenario.checklist.reduce((sum, group) => sum + group.items.length, 0);
    lines.push(`- [${scenario.title}](${abs(`/business/${scenario.slug}/`)})：${scenario.description}（${scenario.chain.length} 段链路、${scenario.risks.length} 个风险点、${checkCount} 条检查项；关联：${scenario.chapters.map((n) => `第${n}章`).join('、')}）`);
  }
  lines.push('');
  lines.push('## 可运行开源实验项目');
  lines.push('');
  lines.push(`- [Mini Order Lab 实验说明](${abs('/lab/')})：一个可下载、可运行的教学实验项目，包含 Node.js 订单与支付接口服务、浏览器页面、9 条 node:test 接口测试、5 条 Playwright E2E（含网络中断后复用幂等键重试）与 12 条 AI 工单分诊评测样本（默认确定性 baseline，可接真实模型）。`);
  lines.push(`- [GitHub 仓库](https://github.com/Dream22180971/mini-order-lab)：MIT 许可源码；下载包：${abs('/resources/mini-order-lab.zip')}。`);
  lines.push('- 本地运行：`npm install` → `npm run test:api` → `npm run test:e2e` → `npm run eval`；手动体验：`npm start`（http://127.0.0.1:4173）。');
  lines.push('');
  lines.push('## 岗位与转岗');
  lines.push('');
  lines.push(`- [岗位与转岗指南](${abs('/career/')})：给圈外人的岗位说明，日常工作、岗位方向、三条进阶路径、开发/运维/产品/零基础转岗路线、招聘信息阅读方法与常见问题。`);
  lines.push(`- [能力矩阵](${abs('/skills/')})：4 个等级 × 6 个能力维度，以及基础、技术、管理三条发展路径。`);
  lines.push('');
  lines.push('## 工具箱（浏览器本地运行）');
  lines.push('');
  for (const tool of TOOLS) {
    lines.push(`- [${tool.name}](${abs(`/tools/${tool.slug}/`)})：${tool.desc}`);
  }
  lines.push('');
  lines.push('## 资料下载');
  lines.push('');
  for (const resource of RESOURCES) {
    const readable = readerKindOf(resource) !== null;
    const url = abs(resourceLink(resource));
    const suffix = readable ? '（可在线阅读、复制与切换）' : '';
    lines.push(`- [${resource.name}](${url})：${resource.description}${suffix}`);
  }
  lines.push('');
  lines.push('## 术语表');
  lines.push('');
  lines.push(`- [术语表](${abs('/glossary/')})：共 ${GLOSSARY.length} 条，含中文名、英文名、一句话定义、阅读层级与关联章节。`);
  lines.push('');
  lines.push('## 其他页面');
  lines.push('');
  lines.push(`- [完整教材文本 llms-full.txt](${abs('/llms-full.txt')})：已发布章节全文（图示省略）、术语表、工具、资料与示例清单，便于模型直接引用`);
  lines.push(`- [AI 教学提示词](${abs('/ai-tutor/')})：统一版本的互动工作台，可切换 4 种学习目标的教学提示词与 8 个测试流程阶段提示词，在线预览、复制或下载`);
  lines.push(`- [测试岗简历模板与在线制作](${abs('/resume/')})：33 份测试岗简历模板（应届生、转行、社招 1–3 年、进阶 3–5 年、资深 5–10 年、安全/数据专项、游戏/金融/支付/电商/直播/车载/医疗/物联网/ToB SaaS/物流/政企信创/在线教育/社交内容/通信/工业能源/航空航天 16 类行业、英文 QA/SDET），每份 2 套虚构示例（Markdown / Word 下载），可在线编辑、切换版式与配色、调整区块顺序、可选本机照片、实时预览与自查并打印导出 PDF`);
  lines.push(`- [测试流程通用 Skill](${abs('/resources/qa-workflow-skill/')})：在线阅读 SKILL.md 与 8 个阶段 references，支持复制单文件、整套复制和下载 ZIP`);
  lines.push(`- [教材地图](${abs('/learn/')})：含三条按背景学习路线、先修顺序与章节过关自查`);
  lines.push(`- [按任务找方法](${abs('/tasks/')})：${TASKS.length} 个测试任务入口，串联章节、AI 提示词、工具、模板与案例`);
  lines.push(`- [实训中心](${abs('/practice/')})：面试自测、业务场景专题与可运行实验项目`);
  lines.push(`- [2026 软件测试面试题库](${abs('/interview/bank/')})：${BANK_QUESTIONS.length} 道题，按基本功、进阶、AI 与大模型、Agent 四部分分页；含 AI 与大模型 ${BANK_QUESTIONS.length - BANK_SECTIONS.filter((s) => s.part <= 2).reduce((n, s) => n + s.questions.length, 0)} 道`);
  lines.push(`- [场景面试题与自评](${abs('/interview/')})：${INTERVIEW_QUESTIONS.length} 道场景题与 ${SELF_CHECK_IDS.length} 题本地自评`);
  lines.push(`- [业务场景测试专题](${abs('/business/')})：支付与订单、IM 与消息、SaaS 多租户`);
  lines.push(`- [Mini Order Lab 实验项目](${abs('/lab/')})：接口服务 + Playwright 自动化 + AI 评测集`);
  lines.push(`- [示例库](${abs('/examples/')})`);
  lines.push(`- [实战案例](${abs('/cases/')})`);
  lines.push(`- [更新记录](${abs('/changelog/')})`);
  lines.push(`- [关于这本手册与参考来源](${abs('/about/')})`);
  lines.push(`- [联系与支持](${abs('/support/')})`);
  lines.push(`- [站内搜索](${abs('/search/')})`);
  lines.push('');
  lines.push('## 相关');
  lines.push('');
  lines.push(`- [技术博客 seanwalter.cn](${SITE.blogUrl})：个人实践、观点与时效性专题，与这里分工互补。`);
  lines.push('');

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
