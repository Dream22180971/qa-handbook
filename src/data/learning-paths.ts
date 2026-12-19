import { CHAPTERS, chapterByNumber, type Chapter } from './chapters';

export interface LearningPathStage {
  title: string;
  focus: string;
  chapters: number[];
  output: string;
}

export interface LearningPath {
  id: string;
  label: string;
  title: string;
  forWho: string;
  summary: string;
  assumedChapters: number[];
  assumedNote?: string;
  stages: LearningPathStage[];
  outcome: string;
  optionalNote: string;
  tone: 1 | 3 | 7;
}

export const LEARNING_PATHS: LearningPath[] = [
  {
    id: 'zero-to-qa',
    label: '路径 A · 零基础 / 转行',
    title: '零基础 / 转行学软件测试',
    forWho: '没有研发背景，或刚开始接触软件测试、准备转行的人。',
    summary: '不先背名词，也不跳过基础直接学工具：先把软件、网络、数据库和测试流程的地基打好，再进入用例、接口与自动化入门。',
    assumedChapters: [],
    stages: [
      {
        title: '入门准备：看懂软件、网络与需求',
        focus: '知道软件从需求到上线经过哪些环节，能读懂一次网页请求、基本接口和业务规则。',
        chapters: [1, 2, 3, 4],
        output: '拆解一个登录功能：列清参与者、请求、数据和 5 个可能出错点；把一个用户故事拆成 10 个测试点。',
      },
      {
        title: '手工测试：流程、用例与缺陷',
        focus: '从「能看懂」过渡到「能动手」：会写可执行的用例、记录缺陷、设计测试流程，并在 Web / App 页面里做功能验证。',
        chapters: [5, 6, 7, 8, 9],
        output: '一页测试计划、一组登录/注册用例、一份可复现的缺陷报告和一次探索式测试记录。',
      },
      {
        title: '工具基础：Linux、SQL、接口与抓包',
        focus: '学会用命令、数据库和请求工具观察系统真实行为，而不是只看页面提示。',
        chapters: [10, 11, 12, 13],
        output: '用命令查一次接口报错、用 SQL 验证数据，完成 10 个请求的 Postman 集合并解释一次登录请求链路。',
      },
      {
        title: '自动化与求职：脚本、AI 辅助和作品',
        focus: '补 Python/Pytest、Playwright 与 CI 基础，知道 AI 生成结果必须复核，开始整理自己的简历与作品说明。',
        chapters: [14, 15, 16, 17, 18, 19],
        output: '一组可重复运行的入门自动化用例、一份 AI 用例人工复核记录，以及一页简历和一个项目作品说明。',
      },
    ],
    outcome: '能独立完成基础功能测试、写清用例和缺陷、做接口手工验证并解释结果，拥有一份能拿给面试官看的作品说明。',
    optionalNote: '第 1–4 卷完成后，按目标岗位再选第 5–8 卷：AI 原生测试（20–25）、AI 产品评测与安全（26–30）、后端与测开工程（31–37）或客户端与质量专项（38–41）。',
    tone: 1,
  },
  {
    id: 'manual-to-automation-ai',
    label: '路径 B · 在职测试补强',
    title: '在职功能测试：补接口、自动化与 AI',
    forWho: '已经做过功能测试或用例执行，想补 SQL/接口、自动化脚本和 AI 测试协作的人。',
    summary: '不再从「什么是测试」重新学起，而是补齐现代测试岗越来越常被问到的数据、接口、自动化、可观测性和 AI 协作能力。',
    assumedChapters: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    assumedNote: '第 1–9 章作为已有基础先做抽查：任意一章的过关自查答不上来，就回补该章再继续。',
    stages: [
      {
        title: '接口与数据底座',
        focus: '看懂请求、输入和数据库状态，能把功能问题定位到接口、数据或环境。',
        chapters: [10, 11, 12, 13, 14],
        output: '用命令定位一次报错、用 SQL 核对订单数据、完成接口用例集与一组可运行的 Pytest 脚本。',
      },
      {
        title: 'UI 自动化与测试框架',
        focus: '从能写脚本走到代码可维护：分清页面对象、Fixture、数据准备、等待与 CI 失败证据。',
        chapters: [15, 32, 33],
        output: '一个分层的 Playwright/Pytest 目录结构、可重复运行的登录或下单用例，以及 CI 门禁说明。',
      },
      {
        title: 'AI 测试协作',
        focus: '让 AI 辅助分析、生成和执行，同时保留任务契约、资产追溯、证据回读和人工门禁。',
        chapters: [18, 20, 21, 22, 23],
        output: '一张人机分工表、一份规则—测试点—用例—缺陷追溯矩阵，以及一套带证据门禁的测试 Agent 工作流。',
      },
      {
        title: '可观测性与质量闭环',
        focus: '把接口、日志、指标和链路追踪接起来，用执行结果和改进指标说明质量变化。',
        chapters: [35, 37],
        output: '一次带 Trace/日志证据的问题定位记录，以及一页质量度量看板或质量门禁方案。',
      },
    ],
    outcome: '能把手工测试经验转成接口与自动化的可维护资产，并用可核对的证据推动回归和质量改进。',
    optionalNote: '进阶可选第 16–17 章性能与安全、第 24–30 章 Agent 评测与 AI 产品安全、第 31–34 章后端工程与环境；第 38–41 章按客户端或合规方向选修。',
    tone: 3,
  },
  {
    id: 'dev-to-testdev-ai',
    label: '路径 C · 开发 / 后端转测开或 AI 测试',
    title: '开发 / 后端 / 运维：转测试开发与 AI 测试',
    forWho: '已有编程、数据库或服务端基础，想转向测试开发、AI 测试、评测或质量工程的人。',
    summary: '保留你的工程优势，重点补测试设计、缺陷证据和自动化体系，再把服务工程能力接到 AI/Agent 的评测与安全闭环上。',
    assumedChapters: [1, 2],
    assumedNote: '第 1–2 章按计算机、网络和数据库基础处理；开始前用两章过关自查确认测试视角，不会因开发背景自动跳过。',
    stages: [
      {
        title: '测试设计与业务判断',
        focus: '从「能实现」转到「怎么知道它是对的」：拆需求、找歧义、选测试方法，并把缺陷写成可复现证据。',
        chapters: [3, 4, 5, 6, 7, 8],
        output: '一份带来源的测试点清单、一组经评审的用例和一份别人能复现的缺陷报告。',
      },
      {
        title: '接口、数据与测试工程体系',
        focus: '把编程能力接到接口、数据、自动化框架、容器环境和线上可观测性上，覆盖服务测试的核心工程面。',
        chapters: [10, 11, 12, 13, 14, 15, 31, 32, 33, 34, 35],
        output: '一条业务数据链路的测试设计、一组接口契约与异常验证、一个可维护的自动化框架目录和一次日志/指标/Trace 定位记录。',
      },
      {
        title: 'AI 原生测试、评测与安全',
        focus: '用任务契约、门禁和证据链把 Agent 放进可治理流程，再覆盖 LLM/RAG 的评测集、评分规则、工具调用和授权隔离安全。',
        chapters: [17, 18, 20, 21, 22, 23, 24, 26, 27, 29, 30],
        output: '一份人机分工与任务契约、一份 Agent 评测集与评分规则、一份 AI 安全测试清单，以及从离线评测到线上门禁的方案。',
      },
    ],
    outcome: '能承担测试开发与 AI 测试闭环：既设计可维护的自动化与测试平台，也能为 LLM/RAG/Agent 建立评测、门禁和安全验证。',
    optionalNote: '按方向选修第 16、28、36 章（性能/端侧与多轮/稳定性），以及第 37 章质量平台、第 38–41 章客户端、多端、隐私和无障碍专项。',
    tone: 7,
  },
];

export const LEARNING_PATH_BY_ID = new Map(LEARNING_PATHS.map((path) => [path.id, path]));

export function pathChapterNumbers(path: LearningPath): number[] {
  return path.stages.flatMap((stage) => stage.chapters);
}

export function pathChapters(path: LearningPath): Chapter[] {
  return pathChapterNumbers(path).map((number) => chapterByNumber(number));
}

export function pathHours(path: LearningPath): number {
  return pathChapters(path).reduce((sum, chapter) => sum + chapter.hours, 0);
}

export function stageHours(stage: LearningPathStage): number {
  return stage.chapters.reduce((sum, number) => sum + chapterByNumber(number).hours, 0);
}

export const ALL_CHAPTER_NUMBERS = new Set(CHAPTERS.map((chapter) => chapter.number));
