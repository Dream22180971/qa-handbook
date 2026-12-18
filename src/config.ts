export const SITE = {
  name: '测试新人手册',
  latin: 'QA HANDBOOK',
  title: '测试新人手册 — 软件测试零基础教材与资料站',
  description:
    '面向零基础读者的软件测试教材与资料站：四卷十九章，从测试概念、用例设计到接口自动化与 AI 辅助测试，配可运行示例、本地工具箱、模板下载、术语表与能力矩阵。',
  url: 'https://qa.seanwalter.top',
  version: 'v0.1',
  updated: '2026-12-18',
  author: '肖恩',
  blogUrl: 'https://seanwalter.top',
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
