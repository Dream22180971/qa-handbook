export type SkillLevelKey = 'junior' | 'mid' | 'senior' | 'expert';
export type SkillDimensionKey = 'basics' | 'functional' | 'automation' | 'specialized' | 'ai' | 'career';

export interface SkillLevel {
  key: SkillLevelKey;
  name: string;
  years: string;
  summary: string;
}

export interface SkillDimension {
  key: SkillDimensionKey;
  name: string;
  desc: string;
  chapters: number[];
  expectations: Record<SkillLevelKey, string[]>;
}

export const SKILL_LEVELS: SkillLevel[] = [
  {
    key: 'junior',
    name: '初级测试工程师',
    years: '0–2 年',
    summary: '在指导下完成明确的测试任务，把需求理解、用例执行与缺陷记录做扎实。',
  },
  {
    key: 'mid',
    name: '中级测试工程师',
    years: '2–5 年',
    summary: '独立负责模块或项目的测试，能设计方案、做接口测试并编写自动化脚本。',
  },
  {
    key: 'senior',
    name: '高级测试工程师',
    years: '5–8 年',
    summary: '制定测试策略，设计自动化与质量保障体系，推动跨团队的质量改进。',
  },
  {
    key: 'expert',
    name: '测试专家',
    years: '8 年以上',
    summary: '在某一领域形成方法论，解决复杂质量问题，并影响团队或行业实践。',
  },
];

export const SKILL_DIMENSIONS: SkillDimension[] = [
  {
    key: 'basics',
    name: '测试基础',
    desc: '测试理论、流程、文档与需求分析',
    chapters: [1, 2, 3, 4, 5],
    expectations: {
      junior: ['理解测试的目的与基本流程', '能读懂需求并写出简单用例', '按规范记录缺陷与测试结果'],
      mid: ['熟练选择测试策略与测试类型', '主持需求评审并识别风险', '编写清晰的测试计划与测试报告'],
      senior: ['依据项目特点制定测试策略', '建立团队级测试流程与文档规范', '用质量数据驱动流程改进'],
      expert: ['形成可复用的方法论与标准', '影响组织或行业的质量实践', '在复杂业务中权衡质量与成本'],
    },
  },
  {
    key: 'functional',
    name: '用例与功能测试',
    desc: '用例设计、功能测试、缺陷管理与探索式测试',
    chapters: [6, 7, 8, 9],
    expectations: {
      junior: ['掌握等价类、边界值等方法', '能按用例完成功能测试执行', '能提交可复现的缺陷报告'],
      mid: ['针对复杂业务设计高覆盖用例', '组织用例评审与回归范围分析', '独立负责模块的测试交付'],
      senior: ['设计跨系统的测试方案', '推动缺陷根因分析与质量复盘', '平衡探索式测试与脚本化测试'],
      expert: ['建立企业级测试设计与验收标准', '解决高复杂度业务的质量问题', '推动质量度量体系落地'],
    },
  },
  {
    key: 'automation',
    name: '自动化与工具',
    desc: 'Linux、SQL、接口、抓包、Python、Playwright 与 CI',
    chapters: [10, 11, 12, 13, 14, 15],
    expectations: {
      junior: ['会用命令行与 SQL 辅助验证', '能使用 Postman 发起接口请求', '看得懂抓包和日志'],
      mid: ['独立编写接口或 UI 自动化用例', '用 Pytest 组织并维护测试脚本', '把自动化接入 CI 流水线'],
      senior: ['设计自动化框架与分层策略', '解决稳定性、数据隔离与环境问题', '建设测试平台或公共测试能力'],
      expert: ['主导自动化架构演进', '沉淀可复用的测试基础设施', '在效率与覆盖之间做体系化取舍'],
    },
  },
  {
    key: 'specialized',
    name: '专项测试',
    desc: '性能测试与安全测试基础',
    chapters: [16, 17],
    expectations: {
      junior: ['理解响应时间、并发等基本指标', '能协助执行性能或安全检查', '遵守授权测试边界'],
      mid: ['独立完成接口压测与结果分析', '验证常见 Web 安全风险', '给出可执行的优化建议'],
      senior: ['设计全链路性能与安全方案', '定位瓶颈并推动治理', '制定专项测试规范'],
      expert: ['解决高并发或复杂安全场景问题', '建立专项测试能力与工具', '在架构评审阶段前置风险判断'],
    },
  },
  {
    key: 'ai',
    name: 'AI 辅助测试',
    desc: '用大模型辅助测试并识别其输出风险',
    chapters: [18],
    expectations: {
      junior: ['会用大模型辅助整理需求与草拟用例', '知道生成结果必须人工复核', '不向外部模型泄露敏感数据'],
      mid: ['把 AI 接入用例生成、数据构造等环节', '设计可复核的提示与检查流程', '评估 AI 输出的准确性与风险'],
      senior: ['设计团队级 AI 辅助测试流程', '建立生成内容的验证与审计机制', '衡量效率提升与质量成本'],
      expert: ['探索 AI 测试的新方法与工具', '推动智能质量工程落地', '把控 AI 引入的合规与安全边界'],
    },
  },
  {
    key: 'career',
    name: '求职与协作',
    desc: '沟通、推进、简历、面试与作品集',
    chapters: [19],
    expectations: {
      junior: ['能说清自己做过什么、怎么测的', '及时同步进度与风险', '准备一份真实的项目简历'],
      mid: ['推动跨团队问题闭环', '总结项目复盘与质量改进', '能独立完成面试项目讲解'],
      senior: ['推动多方达成质量共识', '培养新人并沉淀方法', '以作品和方法论体现影响力'],
      expert: ['带领团队攻坚关键质量问题', '对外分享与影响行业', '持续输出可复用的质量资产'],
    },
  },
];

export interface CareerPath {
  name: string;
  desc: string;
  steps: { title: string; desc: string; chapters: number[] }[];
}

export const CAREER_PATHS: CareerPath[] = [
  {
    name: '基础路径',
    desc: '从功能测试起步，逐步补齐自动化与专项能力，走向高级测试或测试专家。',
    steps: [
      { title: '初级功能测试工程师', desc: '掌握测试概念、用例设计与缺陷管理，能把执行和记录做规范。', chapters: [1, 4, 6, 7, 8] },
      { title: '中级自动化测试工程师', desc: '能独立做接口测试，用 Python 与 Playwright 编写可维护的自动化。', chapters: [12, 14, 15] },
      { title: '高级测试工程师', desc: '能制定测试策略，覆盖性能、安全等专项，推动质量改进。', chapters: [16, 17] },
      { title: '测试专家', desc: '形成自己的方法论与领域深度，影响团队和行业实践。', chapters: [18, 19] },
    ],
  },
  {
    name: '技术路径',
    desc: '以自动化和工程能力为核心，向测试开发与测试架构方向发展。',
    steps: [
      { title: '自动化测试工程师', desc: '打好接口、Python、Playwright 与 CI 基础，保证脚本稳定可维护。', chapters: [12, 14, 15] },
      { title: '测试开发工程师', desc: '开发测试工具与平台，解决环境、数据、执行调度等共性问题。', chapters: [10, 11, 15] },
      { title: '测试架构师 / 技术专家', desc: '设计质量工程体系，在前端、服务与数据链路中前置质量能力。', chapters: [16, 18, 19] },
    ],
  },
  {
    name: '管理路径',
    desc: '从带好一个小项目开始，走向测试团队与质量管理。',
    steps: [
      { title: '测试工程师', desc: '先把一线测试工作做扎实，理解业务与研发协作方式。', chapters: [1, 4, 8] },
      { title: '测试组长', desc: '安排测试任务、评审用例、把关版本质量，并带好小团队。', chapters: [5, 7, 9] },
      { title: '测试经理', desc: '负责项目测试计划、资源协调、风险管理和跨团队沟通。', chapters: [5, 19] },
      { title: '质量负责人', desc: '制定团队质量标准与度量体系，推动研发流程持续改进。', chapters: [16, 18, 19] },
    ],
  },
];
