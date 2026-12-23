export const SITE = {
  name: '软件测试入门手册',
  latin: 'QA HANDBOOK',
  title: '软件测试入门手册｜零基础到 AI 测试知识库（8 卷 41 章）',
  description:
    '面向零基础与转岗读者的软件测试知识库：8 卷 41 章系统教材，配按任务找方法、按背景学习路线、章节过关自查、36 道场景面试题与 387 道面试题库、3 个业务场景专题、可运行开源实验项目、在线阅读资料、本地工具箱、术语表、能力矩阵与脱敏实战案例。',
  url: 'https://qatest.seanwalter.cn',
  version: 'v0.12',
  updated: '2026-12-24',
  author: '肖恩',
  blogUrl: 'https://seanwalter.cn',
  repoUrl: 'https://github.com/Dream22180971/qa-handbook',
  labRepoUrl: 'https://github.com/Dream22180971/mini-order-lab',
  feedbackIssuesUrl: 'https://github.com/Dream22180971/qa-handbook-feedback/issues',
  newFeedbackIssueUrl: 'https://github.com/Dream22180971/qa-handbook-feedback/issues/new',
} as const;

const umamiWebsiteId = (import.meta.env.PUBLIC_UMAMI_WEBSITE_ID || '').trim();
const umamiScriptUrl = (
  import.meta.env.PUBLIC_UMAMI_SCRIPT_URL || 'https://cloud.umami.is/script.js'
).trim();

export const ANALYTICS = {
  hasUmami: umamiWebsiteId.length > 0,
  umamiWebsiteId,
  umamiScriptUrl,
} as const;

export type Level = 'basic' | 'practice' | 'advanced';

export const LEVELS = {
  basic: {
    label: '先看懂',
    name: '入门',
    desc: '概念与常识，不要求基础',
  },
  practice: {
    label: '学会做',
    name: '实践',
    desc: '方法与操作，动手完成交付物',
  },
  advanced: {
    label: '再深入',
    name: '进阶',
    desc: '原理、标准与专项能力',
  },
} as const;
