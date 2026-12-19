export const SITE = {
  name: '软件测试入门手册',
  latin: 'QA HANDBOOK',
  title: '软件测试入门手册｜零基础到 AI 测试知识库（8 卷 41 章）',
  description:
    '面向零基础与转岗读者的软件测试知识库：8 卷 41 章系统教材，从测试概念、接口自动化讲到 AI 原生测试工程、AI 产品评测与安全、测试开发与客户端专项，配在线阅读资料、本地工具箱、模板、术语表、能力矩阵与脱敏实战案例。',
  url: 'https://qatest.seanwalter.cn',
  version: 'v2.1',
  updated: '2026-12-20',
  author: '肖恩',
  blogUrl: 'https://seanwalter.cn',
  repoUrl: 'https://github.com/Dream22180971/qa-handbook',
  feedbackIssuesUrl: 'https://github.com/Dream22180971/qa-handbook-feedback/issues',
  newFeedbackIssueUrl: 'https://github.com/Dream22180971/qa-handbook-feedback/issues/new',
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
