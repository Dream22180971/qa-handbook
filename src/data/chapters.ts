import type { Level } from '../config';
import { LEVELS } from '../config';

/** 卷编号保持开放，后续可直接追加第五卷、第六卷等新卷。 */
export type VolumeId = number;

export interface Volume {
  id: VolumeId;
  numeral: string;
  name: string;
  lead: string;
  level: Level;
}

export interface Chapter {
  number: number;
  slug: string;
  volume: VolumeId;
  title: string;
  description: string;
  level: Level;
  hours: number;
  prereqs: number[];
  keywords: string[];
  deliverable: string;
  updated: string;
  published: boolean;
}

export const VOLUMES: Volume[] = [
  {
    id: 1,
    numeral: '第一卷',
    name: '入门准备',
    lead: '先弄懂软件是怎么做出来的、测试站在哪个位置，以及计算机、网络和数据库的常识。',
    level: 'basic',
  },
  {
    id: 2,
    numeral: '第二卷',
    name: '手工测试',
    lead: '学会从需求里拆测试点、设计用例、写缺陷报告。这是所有测试工作的地基，也是自动化替代不了的部分。',
    level: 'practice',
  },
  {
    id: 3,
    numeral: '第三卷',
    name: '工具与自动化',
    lead: '把手工验证变成可重复的执行：SQL、接口、抓包、Python、Playwright 与 CI。',
    level: 'practice',
  },
  {
    id: 4,
    numeral: '第四卷',
    name: '进阶与求职',
    lead: '了解性能、安全与 AI 辅助测试，把学习产出整理成简历、面试答案和作品集。',
    level: 'advanced',
  },
];

export const CHAPTERS: Chapter[] = [
  {
    number: 1,
    slug: '01-software-and-testing',
    volume: 1,
    title: '软件是怎么做出来的，测试在哪里',
    description: '从需求到上线的完整流程，测试在每个环节做什么，以及测试岗位需要哪些能力。',
    level: 'basic',
    hours: 4,
    prereqs: [],
    keywords: ['软件生命周期', '敏捷', '测试岗位', '测试左移', '能力地图'],
    deliverable: '拆解一个登录功能：列出参与者、输入、输出和 5 个可能出错的地方',
    updated: '2026-12-19',
    published: true,
  },
  {
    number: 2,
    slug: '02-computer-network-database',
    volume: 1,
    title: '计算机、网络与数据库常识',
    description: '一次网页请求经过哪些环节、HTTP 状态码是什么意思、数据存在哪里，以及测试为什么要看懂 SQL。',
    level: 'basic',
    hours: 3,
    prereqs: [1],
    keywords: ['HTTP', '请求与响应', '状态码', 'SQL', '前后端'],
    deliverable: '用浏览器开发者工具记录一次网页请求，写出请求方法、状态码和关键响应字段',
    updated: '2026-12-18',
    published: true,
  },
  {
    number: 3,
    slug: '03-requirements-and-business',
    volume: 1,
    title: '看懂需求与业务',
    description: '从 PRD、原型图和用户故事里读出测试范围、边界与风险，把需求拆成可验证的测试点。',
    level: 'basic',
    hours: 3,
    prereqs: [1],
    keywords: ['PRD', '用户故事', '验收标准', '需求评审', '测试点'],
    deliverable: '把一段「优惠券领取」用户故事拆成 10 个测试点',
    updated: '2026-12-18',
    published: true,
  },
  {
    number: 4,
    slug: '04-testing-concepts-principles',
    volume: 1,
    title: '测试基本概念与原则',
    description: '错误、缺陷、失效有什么区别；用例、测试级别、测试类型与七大测试原则。',
    level: 'basic',
    hours: 4,
    prereqs: [1, 2],
    keywords: ['错误与缺陷', '测试用例', '测试级别', '测试类型', '测试原则'],
    deliverable: '判断 5 个真实场景分别属于哪个测试级别，并解释 1 条违背测试原则的做法',
    updated: '2026-12-18',
    published: true,
  },
  {
    number: 5,
    slug: '05-testing-process-documents',
    volume: 1,
    title: '测试流程与文档',
    description: '从测试计划到测试报告的完整流程，以及每份文档写什么、给谁看。',
    level: 'basic',
    hours: 3,
    prereqs: [4],
    keywords: ['测试流程', '测试计划', '测试报告', '测试环境'],
    deliverable: '为一个小功能写一份 1 页测试计划',
    updated: '2026-12-19',
    published: true,
  },
  {
    number: 6,
    slug: '06-test-case-design-methods',
    volume: 2,
    title: '测试用例设计方法',
    description: '等价类、边界值、判定表、状态转换、场景法与正交表：用最少用例测最多情况。',
    level: 'practice',
    hours: 5,
    prereqs: [4, 5],
    keywords: ['等价类', '边界值', '判定表', '状态转换', '场景法'],
    deliverable: '针对「用户注册」设计 20 条有效覆盖的用例',
    updated: '2026-12-19',
    published: true,
  },
  {
    number: 7,
    slug: '07-test-case-writing-review',
    volume: 2,
    title: '测试用例编写与评审',
    description: '好用例的写法、优先级划分、需求覆盖追溯与用例评审清单。',
    level: 'practice',
    hours: 3,
    prereqs: [6],
    keywords: ['用例编写', '用例评审', '回归测试', '覆盖率'],
    deliverable: '写 15 条可执行的登录用例并通过同伴评审',
    updated: '2026-12-19',
    published: true,
  },
  {
    number: 8,
    slug: '08-defect-management',
    volume: 2,
    title: '缺陷管理与缺陷报告',
    description: '缺陷生命周期、严重程度与优先级、一份合格缺陷报告的写法与复现步骤。',
    level: 'practice',
    hours: 4,
    prereqs: [4],
    keywords: ['缺陷生命周期', '严重程度', '优先级', '缺陷报告'],
    deliverable: '提交一份包含环境、步骤、预期与实际结果的缺陷报告',
    updated: '2026-12-19',
    published: true,
  },
  {
    number: 9,
    slug: '09-web-app-functional-testing',
    volume: 2,
    title: 'Web 与 App 功能测试',
    description: '页面交互、表单、兼容性、弱网、安装升级与探索式测试的检查要点。',
    level: 'practice',
    hours: 4,
    prereqs: [7, 8],
    keywords: ['Web 测试', 'App 测试', '兼容性', '探索式测试'],
    deliverable: '产出一份 Web 登录模块的探索式测试记录',
    updated: '2026-12-19',
    published: true,
  },
  {
    number: 10,
    slug: '10-linux-test-environment',
    volume: 3,
    title: 'Linux 与测试环境',
    description: '常用命令、日志查看、环境部署常识，排查问题时不再只会看界面。',
    level: 'practice',
    hours: 4,
    prereqs: [2],
    keywords: ['Linux', '日志', '测试环境', '命令行'],
    deliverable: '用命令定位日志中的一次接口报错',
    updated: '2026-12-19',
    published: true,
  },
  {
    number: 11,
    slug: '11-database-sql-validation',
    volume: 3,
    title: '数据库与 SQL 验证',
    description: '增删改查、连接查询与数据校验，从数据库确认功能结果是否真正落库。',
    level: 'practice',
    hours: 4,
    prereqs: [2],
    keywords: ['SQL', '数据库', '数据校验', '事务'],
    deliverable: '用 SQL 验证一笔订单入库和状态流转',
    updated: '2026-12-19',
    published: true,
  },
  {
    number: 12,
    slug: '12-api-testing-postman',
    volume: 3,
    title: '接口测试与 Postman',
    description: 'HTTP 接口、鉴权、参数组合与断言；用 Postman 搭建可重复执行的接口测试集合。',
    level: 'practice',
    hours: 5,
    prereqs: [4, 11],
    keywords: ['接口测试', 'Postman', '鉴权', '断言', '幂等性'],
    deliverable: '完成一个包含 10 个请求的 Postman 集合',
    updated: '2026-12-19',
    published: true,
  },
  {
    number: 13,
    slug: '13-packet-capture',
    volume: 3,
    title: '抓包与网络问题定位',
    description: '用浏览器 DevTools 和抓包工具看清请求与响应，定位前端、后端还是网络的问题。',
    level: 'practice',
    hours: 3,
    prereqs: [2, 12],
    keywords: ['抓包', 'DevTools', '代理', '问题定位'],
    deliverable: '抓取并说明一次登录请求的完整链路',
    updated: '2026-12-19',
    published: true,
  },
  {
    number: 14,
    slug: '14-python-pytest',
    volume: 3,
    title: 'Python 与 Pytest',
    description: 'Python 基础语法、常用库与 Pytest 用例组织，为自动化打地基。',
    level: 'practice',
    hours: 6,
    prereqs: [2],
    keywords: ['Python', 'Pytest', '断言', '测试框架'],
    deliverable: '用 Pytest 编写 10 条接口或函数测试用例',
    updated: '2026-12-19',
    published: true,
  },
  {
    number: 15,
    slug: '15-playwright-git-ci',
    volume: 3,
    title: 'Playwright UI 自动化与 Git/CI',
    description: '元素定位、等待策略、页面对象模型，把自动化接进 Git 与 CI 流水线。',
    level: 'practice',
    hours: 6,
    prereqs: [12, 14],
    keywords: ['Playwright', 'UI 自动化', 'Git', 'CI'],
    deliverable: '完成一个可重复运行的 Playwright 登录流程用例集',
    updated: '2026-12-19',
    published: true,
  },
  {
    number: 16,
    slug: '16-performance-testing-basics',
    volume: 4,
    title: '性能测试基础',
    description: '响应时间、吞吐量、并发用户与压测流程，读懂一份性能测试报告。',
    level: 'advanced',
    hours: 4,
    prereqs: [12],
    keywords: ['性能测试', '负载测试', '压力测试', '指标'],
    deliverable: '给出一个小接口的压测方案与结果解读',
    updated: '2026-12-19',
    published: true,
  },
  {
    number: 17,
    slug: '17-security-testing-basics',
    volume: 4,
    title: '安全测试基础',
    description: '常见 Web 漏洞（SQL 注入、XSS、越权、敏感信息泄露）的原理与验证方法，只做授权测试。',
    level: 'advanced',
    hours: 4,
    prereqs: [12],
    keywords: ['安全测试', 'SQL 注入', 'XSS', '越权'],
    deliverable: '在靶场环境完成 3 个基础漏洞验证并写报告',
    updated: '2026-12-19',
    published: true,
  },
  {
    number: 18,
    slug: '18-ai-assisted-testing',
    volume: 4,
    title: 'AI 辅助测试',
    description: '用大模型辅助需求分析、用例生成、脚本编写与测试数据构造，知道哪些结果必须人工复核。',
    level: 'practice',
    hours: 4,
    prereqs: [14],
    keywords: ['AI 辅助测试', '大模型', '用例生成', '人工复核'],
    deliverable: '用 AI 生成一组用例并完成人工审查记录',
    updated: '2026-12-19',
    published: true,
  },
  {
    number: 19,
    slug: '19-resume-interview-portfolio',
    volume: 4,
    title: '简历、面试与作品集',
    description: '把前几卷的产出整理成作品集，写一份面向测试岗位的简历，准备高频面试问题。',
    level: 'practice',
    hours: 3,
    prereqs: [7, 8, 12],
    keywords: ['简历', '面试', '作品集', '职业发展'],
    deliverable: '完成一页简历与一个测试项目作品说明',
    updated: '2026-12-19',
    published: true,
  },
];

export const PUBLISHED_CHAPTERS = CHAPTERS.filter((c) => c.published);

export function chapterByNumber(n: number): Chapter {
  const chapter = CHAPTERS.find((c) => c.number === n);
  if (!chapter) throw new Error(`Unknown chapter: ${n}`);
  return chapter;
}

export function chapterBySlug(slug: string): Chapter | undefined {
  return CHAPTERS.find((c) => c.slug === slug);
}

export function chaptersOfVolume(volume: VolumeId): Chapter[] {
  return CHAPTERS.filter((c) => c.volume === volume);
}

export function volumeOf(id: VolumeId): Volume {
  const volume = VOLUMES.find((v) => v.id === id);
  if (!volume) throw new Error(`Unknown volume: ${id}`);
  return volume;
}

export function chapterHref(chapter: Chapter): string {
  return `/learn/${chapter.slug}/`;
}

export function levelLabel(level: Level): string {
  return LEVELS[level].label;
}

export function neighbors(number: number): { prev?: Chapter; next?: Chapter } {
  const index = CHAPTERS.findIndex((c) => c.number === number);
  return {
    prev: index > 0 ? CHAPTERS[index - 1] : undefined,
    next: index >= 0 && index < CHAPTERS.length - 1 ? CHAPTERS[index + 1] : undefined,
  };
}

export const SITE_COUNTS = {
  chaptersTotal: CHAPTERS.length,
  chaptersPublished: PUBLISHED_CHAPTERS.length,
  volumes: VOLUMES.length,
};
