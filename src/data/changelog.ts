export interface ChangelogEntry {
  version: string;
  date: string;
  title: string;
  items: string[];
}

export const CHANGELOG: ChangelogEntry[] = [
  {
    version: 'v0.1',
    date: '2026-12-18',
    title: 'MVP：第 1–4 章、工具箱、资料库与术语表上线',
    items: [
      '发布第一卷前 4 章：软件与测试的角色、计算机/网络/数据库常识、看懂需求、测试基本概念与原则',
      '上线 10 个浏览器本地工具：测试数据、边界值用例、JSON 格式化、时间戳、编码转换、UUID、正则测试、文本 Diff、JWT 解析、缺陷报告',
      '上线 9 份资料：测试计划/测试用例/缺陷报告/测试报告模板（Markdown + Excel）、API 测试数据、用户测试数据、商品测试数据、GitHub Actions 配置、Dockerfile',
      '上线术语表、能力矩阵、全文搜索与知识地图（先看懂 / 学会做 / 再深入三档）',
      '接入 SEO 与 GEO：sitemap、JSON-LD、llms.txt、robots.txt、静态真实 URL',
      '全站配套图示：生命周期图、甘特图、测试左移/右移图、请求流程图、登录时序图、需求评审思维导图、状态转换图、错误—缺陷—失效链路图、测试级别金字塔、测试类型矩阵、转岗路线图与术语关系图',
      'SEO / GEO 完善：OG 封面图、面包屑与工具结构化数据、sitemap 权重与 lastmod、llms-full.txt 全文、AI 爬虫放行',
      '新增「联系与支持」页：技术博客入口、微信交流（drmr2022）与自愿赞助说明',
    ],
  },
];

export const ROADMAP = [
  { period: 'MVP · 已完成', label: '第 1–4 章，工具与资料配套' },
  { period: '下一步', label: '第 5–9 章：测试流程、用例设计、缺陷管理与功能测试' },
  { period: '之后', label: '第 10–15 章：Linux、SQL、接口测试、Python、Playwright 与 CI' },
  { period: '最后', label: '第 16–19 章：性能、安全、AI 辅助测试与求职' },
];
