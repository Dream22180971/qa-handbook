/**
 * 测试岗简历模板：15 份按人群、阶段与专项方向划分的内容骨架（每份 2 套虚构示例）。
 * 同时被多个地方使用：
 *  - `/resume/` 落地页（筛选、卡片、在线编辑入口）
 *  - `/resume/editor/` 在线编辑器（表单、预览、导出）
 *  - `scripts/build-resume-templates.mjs` 生成 public/resources/<id>.md 与 .docx
 */
import { EXTRA_TEMPLATES } from './resume-templates-extra.ts';
import { SECOND_SAMPLES } from './resume-samples-second.ts';
import { RESUME_TEMPLATE_CHECKS, RESUME_TEMPLATE_RELATED } from './resume-extras.ts';

export type ResumeSectionId = 'education' | 'work' | 'projects' | 'skills' | 'awards' | 'selfEval';

export type ResumeAudience = '应届生' | '转行' | '社招' | '进阶' | '资深' | '专项' | '行业' | '英文';

export type ResumeLayoutId = 'classic' | 'sidebar' | 'compact';

export type ResumeThemeId = 'ink' | 'pine' | 'indigo' | 'rust' | 'violet';

export interface ResumeSectionDef {
  id: ResumeSectionId;
  label: string;
}

export interface ResumeBasic {
  name: string;
  target: string;
  status: string;
  phone: string;
  email: string;
  city: string;
  links: string;
}

export interface ResumeEntry {
  time: string;
  org: string;
  role: string;
  detail: string;
}

export interface ResumeContent {
  basic: ResumeBasic;
  education: ResumeEntry[];
  work: ResumeEntry[];
  projects: ResumeEntry[];
  skills: string[];
  awards: string[];
  selfEval: string;
}

export interface ResumeSample {
  label: string;
  hint: string;
  content: ResumeContent;
}

export interface ResumeTemplate {
  id: string;
  name: string;
  shortName: string;
  audience: ResumeAudience;
  stage: string;
  summary: string;
  description: string;
  layout: ResumeLayoutId;
  theme: ResumeThemeId;
  sections: ResumeSectionDef[];
  tips: string[];
  samples: ResumeSample[];
  checks?: string[];
  related?: { label: string; href: string }[];
  updated: string;
}

interface BaseResumeTemplate extends Omit<ResumeTemplate, 'samples'> {
  sample: ResumeContent;
}

export const RESUME_SECTION_META: Record<
  ResumeSectionId,
  { label: string; guide: string; avoid: string }
> = {
  education: {
    label: '教育背景',
    guide: '按时间倒序写学校、专业、学历；与岗位相关的课程、课程项目、GPA 或排名，有依据再写。',
    avoid: '不要把非全日制或培训经历写成统招学历；成绩排名没有依据就不写。',
  },
  work: {
    label: '工作经历',
    guide: '每条写清「做了什么 + 用了什么方法或工具 + 结果或证据」；多段经历按时间倒序，写清你的个人职责。',
    avoid: '不要把课程练习或自学项目写成公司任职经历；不要夸大职责或结果。',
  },
  projects: {
    label: '项目经历',
    guide: '写 1–3 个能讲清的项目：背景、你的职责、关键动作、可验证的结果或链接；课程项目、练习项目要注明。',
    avoid: '不要只列项目名和工具名；不要写没有做过的数据或指标。',
  },
  skills: {
    label: '专业技能',
    guide: '按能力分组写，只写能讲清、经得起追问的内容，区分了解、用过与熟练；分组名称按目标岗位调整。',
    avoid: '不要写「精通」「零缺陷保障」等无法证实的表述；不要罗列没用过的工具。',
  },
  awards: {
    label: '证书与奖项',
    guide: '只写真实获得的证书、奖学金、竞赛名次，注明年份；与岗位无关的可以删掉。',
    avoid: '不要写正在考或已失效的证书；不要编造竞赛名次。',
  },
  selfEval: {
    label: '自我评价',
    guide: '2–3 句说明你是谁、与目标岗位匹配的证据、希望发展的方向；能放到项目或经历里的就不重复。',
    avoid: '不要写空泛形容词（认真负责、吃苦耐劳）；不要写与简历事实无关的承诺。',
  },
};

export const RESUME_LAYOUTS: { id: ResumeLayoutId; label: string; note: string }[] = [
  { id: 'classic', label: '经典单栏', note: 'ATS 友好，适合大多数投递场景' },
  { id: 'sidebar', label: '双栏侧栏', note: '左侧基本信息与技能，适合技能密集或转行简历' },
  { id: 'compact', label: '紧凑一页', note: '字号与间距更紧凑，适合内容较多但要前一页看完' },
];

export const RESUME_THEMES: { id: ResumeThemeId; label: string; accent: string; soft: string }[] = [
  { id: 'ink', label: '墨黑', accent: '#1f2937', soft: '#f3f4f6' },
  { id: 'pine', label: '松绿', accent: '#14503a', soft: '#edf5f0' },
  { id: 'indigo', label: '靛蓝', accent: '#2543c9', soft: '#eef1fb' },
  { id: 'rust', label: '赭红', accent: '#9a3412', soft: '#fbf1ea' },
  { id: 'violet', label: '堇紫', accent: '#5b21b6', soft: '#f3effb' },
];

export function emptyResumeContent(): ResumeContent {
  return {
    basic: { name: '', target: '', status: '', phone: '', email: '', city: '', links: '' },
    education: [],
    work: [],
    projects: [],
    skills: [],
    awards: [],
    selfEval: '',
  };
}

const FIRST_SAMPLE_HINTS: Record<string, string> = {
  'resume-fresh-grad-qa': '科班应届：课程项目 + 测试实习',
  'resume-intern-qa': '大三在读：课程项目 + 自学练习',
  'resume-fresh-grad-non-cs': '电商本科：毕业测试 + 自学测试',
  'resume-career-transition-qa': '7 年电商客服转行：练习项目前置',
  'resume-dev-ops-to-qa': '3 年后端开发转测开：自动化框架项目',
  'resume-automation-qa': '1–3 年测开：Pytest + Playwright',
  'resume-qa-manual-1-3y': '1–3 年功能：会员营销模块',
  'resume-qa-performance': '下单支付链路压测与容量评估',
  'resume-ai-eval': '客服 RAG 评测集与人工校准',
  'resume-qa-lead': '支付业务线 4 人团队与质量度量',
};

const BASE_TEMPLATES: BaseResumeTemplate[] = [
  {
    id: 'resume-fresh-grad-qa',
    name: '应届生 · 软件测试工程师简历模板',
    shortName: '应届生 · 软件测试',
    audience: '应届生',
    stage: '校招',
    summary: '计算机 / 软件相关专业校招使用：教育背景、课程与实训项目、实习经历、技能与自查清单。',
    description:
      '面向计算机与软件相关专业应届生的软件测试简历模板：按教育背景、课程与实训项目、实习经历、技能与自查清单组织，附虚构填写示例与 Word 空白模板。',
    layout: 'classic',
    theme: 'ink',
    sections: [
      { id: 'education', label: '教育背景' },
      { id: 'projects', label: '项目经历' },
      { id: 'work', label: '实习与实践经历' },
      { id: 'skills', label: '专业技能' },
      { id: 'awards', label: '证书与奖项' },
      { id: 'selfEval', label: '自我评价' },
    ],
    tips: [
      '把最有说服力的课程项目或实训项目放在教育背景之后，写明是课程作业、团队比赛还是练习。',
      '实习经历没有量化指标时，写清你负责的模块、执行了多少条用例、发现了什么类型的问题。',
      '技能只写能当场讲清楚的，不写「精通」；项目里的自动化练习点到为止，准备好面试追问。',
    ],
    updated: '2026-12-23',
    sample: {
      basic: {
        name: '林晓舟',
        target: '软件测试工程师（校招）',
        status: '2027 届应届生 · 可参加校招',
        phone: '138 0000 0000',
        email: 'lin.xiaozhou@example.com',
        city: '南京',
        links: 'github.com/example-lin',
      },
      education: [
        {
          time: '2023.09 – 2027.06',
          org: '江城理工大学',
          role: '软件工程 · 本科',
          detail:
            '主修课程：软件测试、数据库原理、计算机网络、Python 程序设计\n课程项目「校园二手交易平台」负责接口测试与缺陷跟踪\nGPA 3.6/4.0（专业前 15%）',
        },
      ],
      projects: [
        {
          time: '2026.03 – 2026.06',
          org: '校园二手交易平台（课程项目）',
          role: '测试负责人',
          detail:
            '基于需求文档拆分 86 条测试点，设计 52 条功能用例并组织 3 人评审\n用 Postman 验证 14 个接口的正常、参数边界与鉴权场景，提交 18 个缺陷并按严重程度分级\n用 Python + Pytest 编写 12 条接口自动化用例，接入 GitHub Actions 每次提交自动运行',
        },
        {
          time: '2026.07 – 2026.09',
          org: '登录与订单模块接口测试（个人练习）',
          role: '独立完成',
          detail:
            '阅读公开接口文档，设计 28 条覆盖参数校验、重复提交与令牌过期的用例\n使用 Charles 抓包对比请求，整理 6 个缺陷的复现步骤与预期/实际结果',
        },
      ],
      work: [
        {
          time: '2026.07 – 2026.08',
          org: '青禾软件（实习）',
          role: '测试实习生',
          detail:
            '参与会员模块回归测试，按用例执行 120+ 条并记录结果\n复现并提交 9 个界面与兼容性问题，附步骤、截图与浏览器版本',
        },
      ],
      skills: [
        '测试基础：等价类、边界值、场景法、缺陷生命周期、测试用例要素',
        '工具：Postman、Charles、Git、Linux 常用命令、MySQL 基础查询',
        'Python：能读写文件与调用接口，用 Pytest 编写参数化用例',
        '协作：缺陷跟踪与用例评审（Jira、飞书多维表格）',
      ],
      awards: ['2025 年校级二等奖学金', '英语 CET-6（526 分）'],
      selfEval:
        '软件工程专业应届生，完成过完整的课程项目测试与 1 段实习，习惯先澄清需求再设计用例。希望从功能测试做起，持续补充接口自动化与性能基础。',
    },
  },
  {
    id: 'resume-intern-qa',
    name: '在校生 · 测试实习生简历模板',
    shortName: '在校生 · 测试实习',
    audience: '应届生',
    stage: '实习',
    summary: '大二至研一找测试实习：写明可实习时间，用课程项目与自学练习补位，一页只看重点。',
    description:
      '面向在校生找软件测试实习的简历模板：突出可实习时间、课程项目、自学练习与基础技能，附虚构填写示例与 Word 空白模板，适合没有正式工作经历的实习生。',
    layout: 'compact',
    theme: 'pine',
    sections: [
      { id: 'education', label: '教育背景' },
      { id: 'projects', label: '项目与练习经历' },
      { id: 'skills', label: '专业技能' },
      { id: 'awards', label: '证书与奖项' },
      { id: 'selfEval', label: '自我评价' },
    ],
    tips: [
      '在姓名下方写清可实习时间、每周天数和可实习时长，HR 第一眼就会看。',
      '没有实习经历时，用课程项目、自学练习和社团 / 竞赛经历补位，但要注明「练习」。',
      '项目写 1–2 个就够，重点写出你独立负责的部分和可复现的链接。',
    ],
    updated: '2026-12-23',
    sample: {
      basic: {
        name: '周以宁',
        target: '测试实习生',
        status: '大三在读 · 每周可到岗 4 天，可实习 6 个月',
        phone: '139 0000 0000',
        email: 'zhou.yining@example.com',
        city: '杭州',
        links: 'github.com/example-zhou',
      },
      education: [
        {
          time: '2024.09 – 2028.06',
          org: '临江大学',
          role: '信息管理与信息系统 · 本科',
          detail:
            '主修课程：数据库原理、Web 开发基础、Python 程序设计\n自学软件测试基础并完成 3 个练习项目',
        },
      ],
      projects: [
        {
          time: '2026.04 – 2026.06',
          org: '图书借阅系统（课程项目）',
          role: '测试成员',
          detail:
            '使用等价类与边界值设计 34 条用例，覆盖借阅、续借、逾期与权限场景\n在测试环境执行并提交 11 个缺陷，整理成缺陷清单交由开发修复后回归',
        },
        {
          time: '2026.07 – 2026.09',
          org: '待办事项应用接口测试（个人练习）',
          role: '独立完成',
          detail:
            '用 Postman 编写 20 条接口请求与断言，使用环境变量切换测试地址\n用 SQL 核对任务状态与数据库记录是否一致',
        },
      ],
      work: [],
      skills: [
        '测试方法：等价类、边界值、场景法',
        '工具：Postman、MySQL、Git、Chrome DevTools',
        '编程：Python 基础，了解 Pytest 基本用法',
      ],
      awards: ['2025 年校程序设计竞赛三等奖'],
      selfEval:
        '大三在读，每周可实习 4 天、持续 6 个月。已完成课程项目与自学练习，愿意从执行用例、复现缺陷和整理测试记录做起。',
    },
  },
  {
    id: 'resume-fresh-grad-non-cs',
    name: '非计算机专业 · 应届生转测试简历模板',
    shortName: '非科班应届 · 转测试',
    audience: '应届生',
    stage: '校招 / 转行',
    summary: '文商科等非计算机专业应届生：照实写本专业，用课程项目与自学练习证明测试能力。',
    description:
      '面向非计算机专业应届生转软件测试的简历模板：教育背景照实填写，用毕业设计、课程项目与接口 / 数据库练习证明测试能力，附虚构示例与 Word 空白模板。',
    layout: 'classic',
    theme: 'indigo',
    sections: [
      { id: 'education', label: '教育背景' },
      { id: 'projects', label: '项目与练习经历' },
      { id: 'skills', label: '专业技能' },
      { id: 'awards', label: '证书与奖项' },
      { id: 'selfEval', label: '自我评价' },
    ],
    tips: [
      '教育背景照实写本专业，不要改成「计算机相关」或模糊处理。',
      '把系统学过的测试课程、自学项目、毕设里的验证工作单独写进项目经历。',
      '写清已投入的学习证据（项目、作品链接），而不是空泛的「热爱测试」。',
    ],
    updated: '2026-12-23',
    sample: {
      basic: {
        name: '陈嘉禾',
        target: '软件测试工程师（校招）',
        status: '2027 届应届生 · 电子商务专业',
        phone: '137 0000 0000',
        email: 'chen.jiahe@example.com',
        city: '武汉',
        links: 'github.com/example-chen',
      },
      education: [
        {
          time: '2023.09 – 2027.06',
          org: '江汉商学院',
          role: '电子商务 · 本科',
          detail:
            '主修课程：管理信息系统、统计学、消费者行为学、Web 基础\n毕业设计：小型商城优惠券模块的测试设计与缺陷分析',
        },
      ],
      projects: [
        {
          time: '2026.02 – 2026.05',
          org: '小型商城优惠券模块（毕业设计）',
          role: '独立完成',
          detail:
            '梳理领取、抵扣、过期、退款退还 4 条规则，输出 40 条测试点与 36 条用例\n用 Postman 验证 8 个接口，记录 12 个问题并给出复现步骤与风险等级',
        },
        {
          time: '2026.06 – 2026.09',
          org: '接口测试与 SQL 练习',
          role: '独立完成',
          detail:
            '完成公开接口文档的 25 条接口用例，覆盖参数缺失、类型错误与重复提交\n用 MySQL 查询核对订单与库存数据一致性，并整理练习笔记链接',
        },
      ],
      work: [],
      skills: [
        '测试基础：等价类、边界值、场景法、缺陷报告写作',
        '工具：Postman、MySQL、Git、Chrome DevTools',
        '已系统学习：软件测试基础、数据库原理（自学，附项目证据）',
      ],
      awards: ['2025 年校级三等奖学金'],
      selfEval:
        '电子商务专业应届生，通过课程与自学完成多个测试练习项目。优势是业务规则梳理与用户视角，求职方向明确为软件测试，愿意从功能测试做起。',
    },
  },
  {
    id: 'resume-career-transition-qa',
    name: '零基础转行 · 功能测试简历模板',
    shortName: '零基础转行 · 功能测试',
    audience: '转行',
    stage: '非 IT 背景',
    summary: '客服 / 运营 / 行政等非 IT 背景转功能测试：测试项目前置，过往经历只写可迁移能力。',
    description:
      '面向客服、运营、行政等非 IT 背景转行软件测试的简历模板：把测试练习项目前置，把过往工作如实写成可迁移能力，附虚构示例与 Word 空白模板。',
    layout: 'sidebar',
    theme: 'pine',
    sections: [
      { id: 'projects', label: '测试项目与练习' },
      { id: 'work', label: '工作经历（可迁移能力）' },
      { id: 'skills', label: '专业技能' },
      { id: 'education', label: '教育背景' },
      { id: 'selfEval', label: '自我评价' },
    ],
    tips: [
      '过去的客服、运营、行政经历不要改写成测试岗位，用事实写可迁移能力：问题澄清、复现记录、数据核对、流程执行。',
      '先放测试项目与练习，证明你真的动过手；每个项目写清方法、工具与产出。',
      '不要在简历里写「为什么转行」的长篇故事，放到求职信或面试自我介绍里。',
    ],
    updated: '2026-12-23',
    sample: {
      basic: {
        name: '苏晚晴',
        target: '软件测试工程师（功能测试）',
        status: '7 年电商客服经验 · 考虑转行 · 可 1 个月内到岗',
        phone: '136 0000 0000',
        email: 'su.wanqing@example.com',
        city: '南京',
        links: 'github.com/example-su',
      },
      education: [
        {
          time: '2015.09 – 2019.06',
          org: '南京财经大学',
          role: '市场营销 · 本科',
          detail: '主修课程：管理学、统计学、市场营销',
        },
      ],
      projects: [
        {
          time: '2026.05 – 2026.09',
          org: '电商下单与退款流程测试（个人练习）',
          role: '独立完成',
          detail:
            '对照公开需求文档拆分 58 条测试点，设计 46 条用例覆盖正常、边界、异常与状态流转\n用 Postman 验证 10 个接口，提交 16 份缺陷报告（附步骤、截图、请求与预期/实际）\n用 SQL 核对订单、支付与库存数据一致性',
        },
        {
          time: '2026.08 – 2026.10',
          org: '客服工单系统探索式测试',
          role: '独立完成',
          detail: '按探索式测试 Charter 执行 3 轮，发现 9 个交互与权限问题并输出测试记录',
        },
      ],
      work: [
        {
          time: '2019.07 – 2026.08',
          org: '星海零售（电商）',
          role: '客服专员 / 组长',
          detail:
            '日均处理 60+ 用户反馈，按问题类型与影响分级记录复现条件并跟进关闭\n整理高频问题说明 12 篇，把重复咨询归并到自助入口\n协助大促上线前检查：按清单核对优惠券与退款流程，记录 20+ 条异常并跟踪修复',
        },
      ],
      skills: [
        '测试基础：等价类、边界值、场景法、缺陷报告、探索式测试',
        '工具：Postman、Charles、MySQL 基础查询、Git',
        '业务：熟悉电商下单、支付、退款、售后流程（来自一线客服经验）',
      ],
      awards: [],
      selfEval:
        '7 年电商客服一线经验，熟悉用户问题与售后流程；近半年系统学习软件测试并完成 3 个练习项目。目标是从功能测试做起，把业务理解和沟通能力转化为测试用例与风险判断。',
    },
  },
  {
    id: 'resume-dev-ops-to-qa',
    name: '开发 / 运维 / 实施转测试简历模板',
    shortName: '开发/运维/实施 · 转测试',
    audience: '转行',
    stage: '转行 / 测开',
    summary: '有开发、运维或实施背景转测试 / 测开：前置与验证、排障、自动化相关的经历与项目。',
    description:
      '面向开发、运维、实施与技术支持转测试或测试开发的简历模板：前置与质量、验证、排障相关的经历，把技术栈改写成测试视角，附虚构示例与 Word 空白模板。',
    layout: 'sidebar',
    theme: 'ink',
    sections: [
      { id: 'skills', label: '专业技能' },
      { id: 'work', label: '工作经历' },
      { id: 'projects', label: '项目经历' },
      { id: 'education', label: '教育背景' },
      { id: 'selfEval', label: '自我评价' },
    ],
    tips: [
      '把开发 / 运维 / 实施经历里和「质量、验证、排障、自动化」相关的部分前置。',
      '技术栈不要照搬开发简历，突出测试视角：怎么验证、怎么定位、怎么防止回归。',
      '如果目标是测开，项目里必须有一个能运行、能讲清设计的自动化或工具作品。',
    ],
    updated: '2026-12-23',
    sample: {
      basic: {
        name: '顾承远',
        target: '测试开发工程师 / 软件测试工程师',
        status: '3 年后端开发经验 · 在职，考虑机会',
        phone: '135 0000 0000',
        email: 'gu.chengyuan@example.com',
        city: '上海',
        links: 'github.com/example-gu',
      },
      education: [
        {
          time: '2019.09 – 2023.06',
          org: '海州工业大学',
          role: '计算机科学与技术 · 本科',
          detail: '主修课程：数据结构、计算机网络、数据库原理、操作系统',
        },
      ],
      projects: [
        {
          time: '2026.08 – 2026.10',
          org: '接口自动化回归框架（个人项目）',
          role: '独立完成',
          detail:
            '基于 Pytest + Requests + Allure 分层编写 60 条接口用例，覆盖正常、异常与鉴权场景\n使用 Docker 启动被测服务与 MySQL，测试数据每次运行前自动初始化\n输出运行报告，记录 8 个失败场景的定位过程',
        },
      ],
      work: [
        {
          time: '2023.07 – 2026.09',
          org: '北辰数据',
          role: '后端开发工程师（Java）',
          detail:
            '负责订单服务 3 个核心接口开发与单元测试，参与代码评审\n参与 5 次线上故障复盘，整理接口幂等与重试相关的验证清单\n为团队接口回归编写 40 条自动化用例，合并前自动执行',
        },
      ],
      skills: [
        '语言与框架：Python、Java 基础；Pytest、Playwright 入门',
        '接口与自动化：Requests、Postman；了解 CI（GitLab CI）',
        '环境与排查：Linux、Docker、Git、日志查询',
        '测试基础：等价类、边界值、接口断言、缺陷复现',
      ],
      awards: [],
      selfEval:
        '3 年后端开发经验，熟悉接口设计与排查；近半年补齐测试设计与自动化实践。希望转向测试开发，把代码能力用于验证、回归与质量工具建设。',
    },
  },
  {
    id: 'resume-automation-qa',
    name: '自动化测试 / 测试开发工程师简历模板',
    shortName: '自动化测试 / 测开',
    audience: '社招',
    stage: '1–3 年 / 测开',
    summary: '测开与自动化岗位：技能分组、自动化成果与稳定性治理，项目写清架构与取舍。',
    description:
      '面向自动化测试与测试开发工程师的简历模板：技能按语言框架、自动化与 CI、环境与数据分组，工作经历突出框架成果与 Flaky 治理，附虚构示例与 Word 空白模板。',
    layout: 'sidebar',
    theme: 'indigo',
    sections: [
      { id: 'skills', label: '专业技能' },
      { id: 'work', label: '工作经历' },
      { id: 'projects', label: '项目经历' },
      { id: 'education', label: '教育背景' },
      { id: 'selfEval', label: '自我评价' },
    ],
    tips: [
      '技能栏按「语言与框架 / 自动化与 CI / 测试环境与数据」分组，别堆一长串名词。',
      '工作经历写成果与稳定性：覆盖多少接口、回归时间变化、Flaky 治理、失败定位效率。',
      '项目写清架构与取舍：为什么这样分层、数据怎么隔离、失败怎么定位。',
    ],
    updated: '2026-12-23',
    sample: {
      basic: {
        name: '叶知秋',
        target: '自动化测试工程师 / 测试开发工程师',
        status: '3 年经验 · 在职，考虑机会',
        phone: '134 0000 0000',
        email: 'ye.zhiqiu@example.com',
        city: '杭州',
        links: 'github.com/example-ye',
      },
      education: [
        {
          time: '2019.09 – 2023.06',
          org: '临江大学',
          role: '软件工程 · 本科',
          detail: '主修课程：软件测试、计算机网络、数据库原理、Python 程序设计',
        },
      ],
      projects: [
        {
          time: '2025.03 – 2025.08',
          org: '测试数据工厂与 Mock 服务',
          role: '核心开发',
          detail:
            '按业务场景生成订单、优惠券、商品测试数据，支持接口与 UI 用例共用\n用 Mock 隔离第三方支付回调，覆盖成功、超时、重复通知等异常分支',
        },
      ],
      work: [
        {
          time: '2023.06 – 至今',
          org: '启明科技',
          role: '自动化测试工程师',
          detail:
            '基于 Pytest + Requests + Allure 搭建接口自动化框架，覆盖 180+ 个接口，核心链路回归由 2 天缩短到 4 小时内（示例口径）\n用 Playwright 编写 25 条核心流程 E2E 用例，接入 GitLab CI，合并前自动执行并保留失败截图与请求日志\n治理 12 个 Flaky 用例：按等待策略、数据隔离、外部依赖分类修复，重跑失败率降到 2% 以下（示例口径）',
        },
      ],
      skills: [
        '语言与框架：Python（Pytest / Requests）、Playwright、SQL',
        '自动化与 CI：接口自动化分层、测试数据工厂、GitLab CI 冒烟与回归',
        '环境与数据：Docker 服务依赖、独立测试库、脱敏测试数据',
        '测试基础：接口契约、幂等、鉴权、异常与边界验证',
      ],
      awards: [],
      selfEval:
        '3 年自动化与测试开发经验，习惯从分层、数据隔离和失败可定位性三方面设计可维护的自动化。希望继续在测开方向深入，关注 CI 质量门禁与测试效率。',
    },
  },
  {
    id: 'resume-qa-manual-1-3y',
    name: '1–3 年功能测试工程师简历模板',
    shortName: '1–3 年 · 功能测试',
    audience: '社招',
    stage: '1–3 年',
    summary: '功能测试主力：业务理解、用例设计、缺陷质量与上线验证，如实呈现深度并展示在补的技能。',
    description:
      '面向 1–3 年功能测试工程师的简历模板：突出业务理解、用例设计与缺陷质量，写清数据口径，如实展示正在补充的接口与自动化能力，附示例与 Word 空白模板。',
    layout: 'classic',
    theme: 'pine',
    sections: [
      { id: 'work', label: '工作经历' },
      { id: 'projects', label: '项目经历' },
      { id: 'skills', label: '专业技能' },
      { id: 'education', label: '教育背景' },
      { id: 'selfEval', label: '自我评价' },
    ],
    tips: [
      '每条工作经历尽量对应「业务理解 + 用例设计 + 缺陷质量 + 协作」之一，不要只列「负责功能测试」。',
      '缺陷数、用例数、版本数要有口径（时间范围、模块范围），不确定就把时间范围写出来。',
      '如果只会手工测试，就诚实写手工测试的深度（复杂业务、权限矩阵、数据一致性），同时展示正在补的接口 / 自动化证据。',
    ],
    updated: '2026-12-23',
    sample: {
      basic: {
        name: '沈星野',
        target: '软件测试工程师',
        status: '3 年经验 · 在职，考虑机会',
        phone: '133 0000 0000',
        email: 'shen.xingye@example.com',
        city: '苏州',
        links: 'github.com/example-shen',
      },
      education: [
        {
          time: '2020.09 – 2024.06',
          org: '苏南工业大学',
          role: '信息管理与信息系统 · 本科',
          detail: '主修课程：数据库原理、管理信息系统、Python 程序设计',
        },
      ],
      projects: [
        {
          time: '2025.06 – 2025.12',
          org: '会员积分体系重构',
          role: '测试负责人',
          detail:
            '梳理积分获取、过期、兑换与退款扣回规则，输出 40 条测试点\n设计 8 组跨模块场景（下单、退款、并发兑换），发现 3 个数据不一致问题\n回归范围扩大到关联模块，输出上线风险说明',
        },
      ],
      work: [
        {
          time: '2024.03 – 至今',
          org: '云杉信息',
          role: '测试工程师',
          detail:
            '负责会员与营销模块的需求测试：参与评审、拆分测试点并设计 120+ 条用例/版本\n累计提交 230+ 个缺陷，推动建立缺陷复现模板与版本回归检查单\n使用 Postman 验证接口参数与鉴权，用 SQL 核对订单与优惠券数据一致性\n参与 12 次版本发布与上线验证，维护发布检查清单',
        },
      ],
      skills: [
        '测试设计：等价类、边界值、判定表、场景法、状态转换',
        '接口与数据：Postman、MySQL 查询、Charles 抓包',
        '缺陷管理：复现步骤、严重程度与优先级判断、回归验证',
        '正在学习：Pytest 基础与接口自动化（有练习记录）',
      ],
      awards: [],
      selfEval:
        '3 年会员与营销业务测试经验，能独立承担需求测试与上线验证，重视缺陷复现质量与数据一致性。希望在业务理解基础上继续补充接口自动化能力。',
    },
  },
  {
    id: 'resume-qa-performance',
    name: '性能与稳定性测试工程师简历模板',
    shortName: '性能 / 稳定性测试',
    audience: '社招',
    stage: '1–3 年 / 专项',
    summary: '性能专项：压测建模与口径、P95/P99 与 TPS、瓶颈定位证据、稳定性与降级演练。',
    description:
      '面向性能与稳定性测试工程师的简历模板：突出压测建模、TPS 与 P95/P99 口径、监控与日志定位瓶颈的证据，以及稳定性与降级演练，附虚构示例与 Word 空白模板。',
    layout: 'compact',
    theme: 'rust',
    sections: [
      { id: 'skills', label: '专业技能' },
      { id: 'work', label: '工作经历' },
      { id: 'projects', label: '项目经历' },
      { id: 'education', label: '教育背景' },
      { id: 'selfEval', label: '自我评价' },
    ],
    tips: [
      '性能结果必须带口径：并发 / 数据量 / 环境 / 持续时间，以及 P95、P99、TPS、错误率。',
      '写清你定位瓶颈的过程：监控指标、日志、链路、数据库或连接池证据，而不是只写「使用 JMeter 压测」。',
      '稳定性 / 混沌经历写清故障注入方式、恢复策略与验证结论。',
    ],
    updated: '2026-12-23',
    sample: {
      basic: {
        name: '贺云帆',
        target: '性能与稳定性测试工程师',
        status: '3 年经验 · 在职，考虑机会',
        phone: '132 0000 0000',
        email: 'he.yunfan@example.com',
        city: '北京',
        links: 'github.com/example-he',
      },
      education: [
        {
          time: '2018.09 – 2022.06',
          org: '华北工业大学',
          role: '计算机科学与技术 · 本科',
          detail: '主修课程：操作系统、计算机网络、数据库系统、数据结构',
        },
      ],
      projects: [
        {
          time: '2025.10 – 2025.12',
          org: '大促容量评估',
          role: '性能测试负责人',
          detail:
            '基于历史峰值与活动预估建立容量模型，明确各服务扩容与限流阈值\n演练限流降级与下游超时场景，验证降级策略与告警是否生效',
        },
      ],
      work: [
        {
          time: '2023.07 – 至今',
          org: '衡石网络',
          role: '性能测试工程师',
          detail:
            '负责下单与支付链路的性能测试：设计 5 组场景，输出 TPS、P95/P99 与错误率报告\n结合监控与日志定位 3 处瓶颈（数据库连接池、缓存热点、同步调用），推动修复后复测\n编写 8 小时稳定性测试方案，验证内存增长、连接泄漏与故障恢复',
        },
      ],
      skills: [
        '压测与建模：JMeter、k6；并发 / 容量模型、混合场景、长稳测试',
        '定位与分析：Prometheus + Grafana、日志检索、链路追踪、慢 SQL',
        '基础能力：Linux、Python 脚本、MySQL、Redis',
        '测试基础：接口验证、幂等、降级与限流验证',
      ],
      awards: [],
      selfEval:
        '3 年性能与稳定性测试经验，关注测试口径、瓶颈证据与容量结论，而不是只看单次压测数字。希望在性能工程与稳定性治理方向继续深入。',
    },
  },
  {
    id: 'resume-ai-eval',
    name: 'AI 产品 / Agent 评测工程师简历模板',
    shortName: 'AI 产品 / Agent 评测',
    audience: '社招',
    stage: '1–3 年 / AI',
    summary: 'AI 评测方向：评测集与指标口径、人工复核与校准、RAG / Agent 失效模式与安全边界。',
    description:
      '面向 AI 产品与 Agent 评测工程师的简历模板：突出评测集构建、指标口径、LLM-as-judge 人工校准、RAG 与 Agent 失效模式及安全边界，附虚构示例与 Word 空白模板。',
    layout: 'sidebar',
    theme: 'violet',
    sections: [
      { id: 'projects', label: '评测项目' },
      { id: 'work', label: '工作经历' },
      { id: 'skills', label: '专业技能' },
      { id: 'education', label: '教育背景' },
      { id: 'selfEval', label: '自我评价' },
    ],
    tips: [
      '写清评测集怎么来、多少条、覆盖哪些风险（正常、拒答、越权、多轮、工具调用失败）。',
      '指标必须有定义与口径：准确率、忠实度、拒答率、误报率；LLM-as-judge 要写人工校准方式。',
      '不要把「用过 ChatGPT / 提示词」写成 AI 评测经验；保留人工复核与安全边界说明。',
    ],
    updated: '2026-12-23',
    sample: {
      basic: {
        name: '温知微',
        target: 'AI 产品 / Agent 评测工程师',
        status: '3 年经验 · 在职，考虑机会',
        phone: '131 0000 0000',
        email: 'wen.zhiwei@example.com',
        city: '上海',
        links: 'github.com/example-wen',
      },
      education: [
        {
          time: '2019.09 – 2023.06',
          org: '东海理工大学',
          role: '软件工程 · 本科',
          detail: '主修课程：软件测试、人工智能导论、数据库原理、Python 程序设计',
        },
      ],
      projects: [
        {
          time: '2025.06 – 2026.03',
          org: '客服 RAG 助手评测体系',
          role: '评测设计者',
          detail:
            '建立 120 条评测集，覆盖正常问答、拒答、越权提问、多轮追问与知识库外问题\n定义准确率、忠实度、拒答率与人工复核口径；对比 2 版提示词与检索策略并输出评测报告\n用 Python 编写批量评测脚本，失败样本保留输入、检索片段与模型输出以便复核',
        },
        {
          time: '2026.04 – 2026.09',
          org: 'Agent 工具调用评测（练习项目）',
          role: '独立完成',
          detail:
            '围绕查天气与订单查询 2 个工具，设计 40 条任务与 10 类失败场景（参数错误、工具超时、循环调用）\n记录任务完成率与失败归因，并写明只执行只读工具的安全边界',
        },
      ],
      work: [
        {
          time: '2023.09 – 至今',
          org: '知微智能',
          role: 'AI 应用测试工程师',
          detail:
            '负责客服问答与工单分类功能的测试，参与需求评审并输出风险清单\n用 Python + Pytest 维护 100+ 条回归用例，包含接口校验与模型输出规则检查\n整理线上失败样本，推动建立人工复核与回归集归档流程',
        },
      ],
      skills: [
        '评测设计：评测集构建、评分规则、LLM-as-judge 与人工校准',
        '测试能力：接口测试、Pytest、SQL、缺陷分析与回归',
        'AI 基础：RAG、提示词、Agent 工具调用与常见失效模式',
        '安全边界：提示注入、越权与数据外泄的授权验证',
      ],
      awards: [],
      selfEval:
        '3 年 AI 应用测试经验，关注评测口径、人工复核与失败样本闭环。希望在 AI 产品与 Agent 评测方向深入，持续补充评测工程化与线上质量监控。',
    },
  },
  {
    id: 'resume-qa-lead',
    name: '测试负责人 / 质量效能工程师简历模板',
    shortName: '测试负责人 / 质量效能',
    audience: '资深',
    stage: '5–10 年 / 团队负责人',
    summary: '管理与质量效能方向：团队与门禁规则、可解释的质量度量、跨团队推动与复盘闭环。',
    description:
      '面向测试负责人与质量效能工程师的简历模板：突出团队规模与业务范围、提测准入与发布门禁、可解释的质量度量与复盘闭环，附虚构示例与 Word 空白模板。',
    layout: 'classic',
    theme: 'rust',
    sections: [
      { id: 'work', label: '工作经历' },
      { id: 'projects', label: '项目经历' },
      { id: 'skills', label: '专业技能' },
      { id: 'education', label: '教育背景' },
      { id: 'selfEval', label: '自我评价' },
    ],
    tips: [
      '管理经历写清团队规模、负责业务线与结果（门禁规则、线上质量、交付节奏），不写空泛管理词。',
      '质量效能类项目要能讲清度量口径与反例：指标改善了多少、怎么避免数字游戏。',
      '3–5 年经验简历通常可 1–2 页，但每段都要有筛选价值。',
    ],
    updated: '2026-12-23',
    sample: {
      basic: {
        name: '陆景行',
        target: '测试负责人 / 质量效能工程师',
        status: '7 年经验 · 在职，考虑机会',
        phone: '130 0000 0000',
        email: 'lu.jingxing@example.com',
        city: '深圳',
        links: 'github.com/example-lu',
      },
      education: [
        {
          time: '2014.09 – 2018.06',
          org: '华南信息大学',
          role: '软件工程 · 本科',
          detail: '主修课程：软件工程、数据库原理、计算机网络、软件测试',
        },
      ],
      projects: [
        {
          time: '2024.03 – 2024.10',
          org: '质量度量与门禁体系',
          role: '负责人',
          detail:
            '统一缺陷分类与统计口径，明确数据来源与统计周期，避免重复计数\n用 8 周数据验证门禁规则，与研发、产品共同确认例外处理流程\n复盘指标改善与反例，剔除会诱导「数字游戏」的指标',
        },
      ],
      work: [
        {
          time: '2020.04 – 至今',
          org: '星河支付',
          role: '测试负责人（4 人团队）',
          detail:
            '负责支付与结算 3 条业务线的测试规划，管理 4 人测试团队与需求排期\n建立提测准入与发布门禁（冒烟通过率、P0 用例通过率、缺陷收敛），减少未达标提测上线\n推动核心链路接口自动化接入 CI，设计质量度量看板（缺陷逃逸率、回归时长、线上问题响应）\n组织季度复盘，输出可执行的改进项并跟踪关闭',
        },
      ],
      skills: [
        '测试管理：测试策略、计划与资源协调、风险沟通、复盘改进',
        '质量效能：度量口径设计、发布门禁、自动化与 CI 落地',
        '测试技术：接口测试、SQL、基础性能测试与问题定位',
        '协作：跨团队推动、需求评审、缺陷分级与复盘',
      ],
      awards: [],
      selfEval:
        '7 年测试与质量相关经验，其中 4 年负责团队与发布质量。擅长把模糊的质量诉求落成可执行的规则与度量，同时避免指标失真。希望继续在质量效能与测试管理方向发展。',
    },
  },
];

export const RESUME_TEMPLATES: ResumeTemplate[] = [
  ...BASE_TEMPLATES.map(({ sample, ...rest }) => {
    const second = SECOND_SAMPLES[rest.id];
    return {
      ...rest,
      samples: [
        { label: '示例 A', hint: FIRST_SAMPLE_HINTS[rest.id] ?? rest.stage, content: sample },
        ...(second ? [{ label: '示例 B', hint: second.hint, content: second.content }] : []),
      ],
      checks: RESUME_TEMPLATE_CHECKS[rest.id] ?? [],
      related: RESUME_TEMPLATE_RELATED[rest.id] ?? [],
    };
  }),
  ...EXTRA_TEMPLATES.map((tpl) => ({
    ...tpl,
    checks: RESUME_TEMPLATE_CHECKS[tpl.id] ?? [],
    related: RESUME_TEMPLATE_RELATED[tpl.id] ?? [],
  })),
];

export function resumeById(id: string): ResumeTemplate | undefined {
  return RESUME_TEMPLATES.find((item) => item.id === id);
}
