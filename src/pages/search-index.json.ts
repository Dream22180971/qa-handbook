import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { VOLUMES, CHAPTERS, PUBLISHED_CHAPTERS, chapterHref } from '../data/chapters';
import { GLOSSARY } from '../data/glossary';
import { TOOLS } from '../data/tools';
import { RESOURCES, readerKindOf, resourceLink } from '../data/resources';
import { SITE } from '../config';
import { CASES } from '../data/cases';
import { TASKS } from '../data/tasks';
import { LEARNING_PATHS, pathHours, pathChapterNumbers } from '../data/learning-paths';
import { INTERVIEW_QUESTIONS } from '../data/interview-questions';
import { BUSINESS_SCENARIOS } from '../data/business-scenarios';
import { BANK_SECTIONS, BANK_QUESTIONS } from '../data/interview-bank';

const PATH_SEARCH_ALIASES: Record<string, string> = {
  'zero-to-qa': '零基础转行 零基础入门 转行学测试',
  'manual-to-automation-ai': '在职测试 功能测试转自动化 补接口自动化 AI测试',
  'dev-to-testdev-ai': '开发转测试开发 后端转测开 运维转测试 AI测试开发',
};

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
    const readable = readerKindOf(resource) !== null;
    items.push({
      type: '资料',
      title: resource.name,
      url: resourceLink(resource),
      text: `${resource.category}：${resource.description}${readable ? ' 在线阅读 复制 下载 切换' : ''}`,
    });
  }

  for (const item of CASES) {
    items.push({
      type: '实战案例',
      title: item.title,
      url: `/cases/${item.slug}/`,
      text: `${item.label} ${item.tags.join(' ')} ${item.description} ${item.metrics.map((metric) => `${metric.label} ${metric.value}`).join(' ')} ${item.takeaways.join(' ')}`,
    });
  }

  for (const task of TASKS) {
    items.push({
      type: '按任务找方法',
      title: task.title,
      url: `/tasks/${task.slug}/`,
      text: `按任务找方法 任务导航 ${task.summary} ${task.when.join(' ')} ${task.keywords.join(' ')} 第${task.chapters.join('、')}章 ${task.steps.map((step) => `${step.title} ${step.detail}`).join(' ')} ${task.deliverable} ${task.checklist.join(' ')}`,
    });
  }

  for (const path of LEARNING_PATHS) {
    items.push({
      type: '学习路线',
      title: path.title,
      url: `/learn/?path=${path.id}#learning-paths-title`,
      text: `学习路线 学习路径 ${PATH_SEARCH_ALIASES[path.id] ?? ''} ${path.label} ${path.forWho} ${path.summary} ${path.assumedNote ?? ''} ${path.stages.map((stage) => `${stage.title} 第${stage.chapters.join('、')}章 ${stage.focus} ${stage.output}`).join(' ')} ${path.outcome} ${pathChapterNumbers(path).length} 章 ${pathHours(path)} 学时`,
    });
  }

  for (const question of INTERVIEW_QUESTIONS) {
    items.push({
      type: '面试题',
      title: question.question,
      url: `/interview/#q-${question.id}`,
      text: `面试题 场景面试题 面试自测 ${question.category} ${question.difficulty} ${question.tags.join(' ')} ${question.answer.join(' ')} 追问：${question.followup} 容易扣分：${question.pitfall} 关联第${question.chapters.join('、')}章`,
    });
  }

  for (const section of BANK_SECTIONS) {
    for (const question of section.questions) {
      items.push({
        type: '面试题',
        title: question.question.replace('【2026】', '').trim(),
        url: `/interview/bank/#q-${question.id}`,
        text: `面试题 笔试题 八股 ${section.title} 考察点 ${question.focus} 参考答法 ${question.answer} 追问 ${question.followup} 扣分 ${question.pitfall}`,
      });
    }
  }

  for (const scenario of BUSINESS_SCENARIOS) {
    items.push({
      type: '业务场景',
      title: scenario.title,
      url: `/business/${scenario.slug}/`,
      text: `业务场景测试专题 ${scenario.keywords.join(' ')} ${scenario.description} ${scenario.chain.map((step) => `${step.stage} ${step.what} ${step.focus}`).join(' ')} 风险地图 ${scenario.risks.map((risk) => `${risk.risk} ${risk.trigger} ${risk.impact} ${risk.check}`).join(' ')} 检查表 ${scenario.checklist.map((group) => `${group.group} ${group.items.join(' ')}`).join(' ')} 场景推演 ${scenario.example.title} ${scenario.example.premise} ${scenario.example.walkthrough.join(' ')} ${scenario.example.verdict}`,
    });
  }

  items.push(
    {
      type: '页面',
      title: SITE.name,
      url: '/',
      text: `软件测试知识库 测试知识库 软件测试入门 零基础教材 转岗 ${VOLUMES.length} 卷 ${CHAPTERS.length} 章 工具箱 模板 术语表 能力矩阵`,
    },
    {
      type: '页面',
      title: '教材地图',
      url: '/learn/',
      text: `软件测试知识库 测试知识库 ${VOLUMES.length} 卷 ${CHAPTERS.length} 章 学习路线 零基础转行 在职补自动化与AI 开发转测试开发 先看懂 学会做 再深入 先修 学时 过关自查 常见问题`,
    },
    {
      type: '页面',
      title: '按任务找方法',
      url: '/tasks/',
      text: '按任务找方法 任务导航 测试任务 需求评审 测试点 用例设计 用例评审 接口自动化 缺陷复现 回归 提测 测试报告 Web App H5 小程序 AI评测 Agent评测 提示注入 性能压测 稳定性',
    },
    {
      type: '页面',
      title: '实训中心',
      url: '/practice/',
      text: '实训中心 面试自测 场景面试题 题库 本地自评 业务场景专题 支付 订单 IM 消息 SaaS 多租户 检查表 实验项目 Mini Order Lab 接口测试 Playwright AI 评测 开源',
    },
    {
      type: '页面',
      title: '2026 软件测试面试题库',
      url: '/interview/bank/',
      text: `面试题库 笔试题 软件测试面试题 测试基本功 用例设计 缺陷管理 接口测试 数据库 SQL Linux 自动化 性能 移动端 安全 测试报告 进阶 框架 可观测性 分布式 一致性 AI 大模型 提示词 评测集 LLM-as-judge RAG Agent 工具调用 记忆 越权 注入 MCP 共 ${BANK_QUESTIONS.length} 道`,
    },
    {
      type: '页面',
      title: '场景面试题与自评',
      url: '/interview/',
      text: '场景面试题 面试题库 10 题自评 本地自评 需求与设计 接口与自动化 缺陷与质量 性能与稳定性 AI 与 Agent 业务与协作 参考思路 追问 扣分点',
    },
    {
      type: '页面',
      title: '业务场景测试专题',
      url: '/business/',
      text: '业务场景测试专题 支付与订单 幂等 回调 对账 IM 与消息 时序 重复消费 离线消息 SaaS 多租户 权限 租户隔离 计费 风险地图 检查表',
    },
    {
      type: '页面',
      title: 'Mini Order Lab 可运行实验项目',
      url: '/lab/',
      text: 'Mini Order Lab 实验项目 开源 可运行 接口服务 Playwright 自动化 API 测试 node:test AI 评测集 工单分诊 幂等 重试 GitHub',
    },
    {
      type: '页面',
      title: '关于这本手册',
      url: '/about/',
      text: '软件测试知识库 测试知识库 内容依据 参考来源 工具本地运行 隐私 更新进度',
    },
    {
      type: '页面',
      title: 'AI 教学提示词',
      url: '/ai-tutor/',
      text: 'AI 教学提示词 软件测试知识库 教学辅助 提示词 Prompt 下载 Markdown 练习 复盘 测试流程 8 个阶段 需求分析 测试策略 用例设计 环境数据 执行取证 缺陷报告 回归发布 测试报告',
    },
    {
      type: '页面',
      title: '测试岗简历模板与在线制作',
      url: '/resume/',
      text: '软件测试简历模板 在线简历编辑器 应届生 转行 社招 1-3年 3-5年 5-10年 AI评测 游戏测试 安全测试 数据测试 测试管理 金融 支付 电商 直播 车载 医疗 物联网 SaaS 物流 政企信创 在线教育 社交 内容审核 通信 运营商 工业 能源 工控 航空航天 军工 英文简历 SDET 简历模板 2 套示例 版式 配色 区块排序 照片 实时预览 投递自查 打印 PDF 下载 Markdown Word 模板 写作原则',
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
    {
      type: '页面',
      title: '实战案例',
      url: '/cases/',
      text: '软件测试实战案例 脱敏项目复盘 单人全流程 需求追踪 第三方渠道 数据透传 假通过 QA Agent AI测试协作 检查表',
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
