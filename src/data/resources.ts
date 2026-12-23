import { RESUME_TEMPLATES } from './resume-templates';

export interface ResourceFile {
  label: string;
  href: string;
  download?: boolean;
}

export interface Resource {
  id: string;
  name: string;
  category: '规范与指南' | '文档模板' | '简历模板' | '测试数据' | '配置模板' | '实验项目';
  description: string;
  files: ResourceFile[];
  updated: string;
}

const RESUME_RESOURCES: Resource[] = RESUME_TEMPLATES.map((tpl) => ({
  id: tpl.id,
  name: tpl.name,
  category: '简历模板',
  description: tpl.description,
  files: [
    { label: 'Markdown', href: `/resources/${tpl.id}.md` },
    { label: 'Word', href: `/resources/${tpl.id}.docx` },
  ],
  updated: tpl.updated,
}));

export const RESOURCES: Resource[] = [
  {
    id: 'prompt-engineering-practice',
    name: '测试提示词工程实战',
    category: '规范与指南',
    description: '从写法到评估维护：八个要素、完整改写案例、五类测试任务、缺失与冲突处理、回归集与安全边界。',
    files: [{ label: 'Markdown', href: '/resources/prompt-engineering-practice.md' }],
    updated: '2026-12-19',
  },
  {
    id: 'ai-teaching-prompts',
    name: 'AI 教学提示词',
    category: '规范与指南',
    description: '教学提示词（4 种学习目标）与 8 阶段测试流程提示词使用同一份数据和版本：在线切换、查看预览、复制与下载。',
    files: [{ label: 'AI 教学提示词互动页', href: '/ai-tutor/', download: false }],
    updated: '2026-12-19',
  },
  {
    id: 'test-case-writing-standard',
    name: '测试用例编写规范（通用版）',
    category: '规范与指南',
    description: '覆盖标题写法、测试方法、优先级、必填字段、覆盖维度、待确认项、用例集与交付前自查清单。',
    files: [{ label: 'Markdown', href: '/resources/test-case-writing-standard.md' }],
    updated: '2026-12-19',
  },
  {
    id: 'blackbox-delivery-testing-handbook',
    name: '黑盒交付测试作战手册',
    category: '规范与指南',
    description: '面向只有需求规范、无源码的交付测试：合规前置、需求可测性、模型化设计、接口验证、探索、定位与报告。',
    files: [{ label: 'Markdown', href: '/resources/blackbox-delivery-testing-handbook.md' }],
    updated: '2026-12-19',
  },
  {
    id: 'exploratory-testing-charter',
    name: '探索式测试 Charter 模板',
    category: '规范与指南',
    description: '与功能用例并行的探索模板：核心要素、人机分工、执行闭环、记录模板与虚构填写示例。',
    files: [{ label: 'Markdown', href: '/resources/exploratory-testing-charter.md' }],
    updated: '2026-12-19',
  },
  {
    id: 'test-points-risk-checklist',
    name: '通用测试点与风险清单',
    category: '规范与指南',
    description: '合并通用测试点与风险规则：输入校验、权限、状态、附件、幂等、数据一致性与异常恢复，用于设计和查漏。',
    files: [{ label: 'Markdown', href: '/resources/test-points-risk-checklist.md' }],
    updated: '2026-12-19',
  },
  {
    id: 'h5-webview-test-checklist',
    name: 'H5 / WebView 测试检查清单',
    category: '规范与指南',
    description: '面向手机浏览器、内置浏览器、App WebView 与小程序 web-view：容器差异、展示交互、JSSDK/JS Bridge、登录态、分享支付回流、弱网缓存与真机证据。',
    files: [{ label: 'Markdown', href: '/resources/h5-webview-test-checklist.md' }],
    updated: '2026-12-19',
  },
  {
    id: 'mini-program-test-checklist',
    name: '小程序测试检查清单',
    category: '规范与指南',
    description: '覆盖版本链路与体验成员、授权登录、支付沙箱、订阅消息、分享与小程序码、生命周期、缓存更新、真机兼容、自动化边界与发布前检查。',
    files: [{ label: 'Markdown', href: '/resources/mini-program-test-checklist.md' }],
    updated: '2026-12-19',
  },
  {
    id: 'qa-workflow-skill',
    name: '测试流程通用 Skill（8 阶段）',
    category: '规范与指南',
    description: '可直接阅读、复制与下载的 Agent Skill：SKILL.md 路由与通用规则，加 8 个阶段 references；可切换查看每个文件并下载 ZIP 包。',
    files: [{ label: 'Skill 包 ZIP', href: '/resources/qa-workflow-skill.zip' }],
    updated: '2026-12-19',
  },
  {
    id: 'test-plan',
    name: '测试计划模板',
    category: '文档模板',
    description: '包含测试范围、目标、策略、环境、进度、风险与交付物的一页式测试计划，提供 Markdown、Word 与 Excel。',
    files: [
      { label: 'Markdown', href: '/resources/test-plan-template.md' },
      { label: 'Word', href: '/resources/test-plan-template.docx' },
      { label: 'Excel', href: '/resources/test-plan-template.xlsx' },
    ],
    updated: '2026-12-19',
  },
  {
    id: 'test-case',
    name: '测试用例模板',
    category: '文档模板',
    description: '标准用例字段（编号、模块、优先级、前置条件、步骤、预期结果）并附带登录示例，提供 Markdown、Word 与 Excel。',
    files: [
      { label: 'Markdown', href: '/resources/test-case-template.md' },
      { label: 'Word', href: '/resources/test-case-template.docx' },
      { label: 'Excel', href: '/resources/test-case-template.xlsx' },
    ],
    updated: '2026-12-19',
  },
  {
    id: 'defect-report',
    name: '缺陷报告模板',
    category: '文档模板',
    description: '包含环境、前置条件、复现步骤、预期结果、实际结果、严重程度与优先级的缺陷单模板，提供 Markdown、Word 与 Excel。',
    files: [
      { label: 'Markdown', href: '/resources/defect-report-template.md' },
      { label: 'Word', href: '/resources/defect-report-template.docx' },
      { label: 'Excel', href: '/resources/defect-report-template.xlsx' },
    ],
    updated: '2026-12-19',
  },
  {
    id: 'test-report',
    name: '测试报告模板',
    category: '文档模板',
    description: '按测试范围、执行统计、缺陷分析、遗留风险与测试结论组织的一份测试报告，提供 Markdown、Word 与 Excel。',
    files: [
      { label: 'Markdown', href: '/resources/test-report-template.md' },
      { label: 'Word', href: '/resources/test-report-template.docx' },
      { label: 'Excel', href: '/resources/test-report-template.xlsx' },
    ],
    updated: '2026-12-19',
  },
  {
    id: 'api-test-data',
    name: 'API 测试数据',
    category: '测试数据',
    description: '登录、查询、创建订单等接口的正常与异常请求数据，含边界参数与错误码预期。',
    files: [{ label: 'YAML', href: '/resources/api-test-data.yaml' }],
    updated: '2026-12-18',
  },
  {
    id: 'user-test-data',
    name: '用户测试数据',
    category: '测试数据',
    description: '登录、注册、实名认证场景的 CSV 测试数据，覆盖正常、边界与异常输入。',
    files: [{ label: 'CSV', href: '/resources/user-test-data.csv' }],
    updated: '2026-12-18',
  },
  {
    id: 'product-test-data',
    name: '商品测试数据',
    category: '测试数据',
    description: '商品价格、库存、上下架状态的 JSON 测试数据，可用于接口测试与数据驱动测试。',
    files: [{ label: 'JSON', href: '/resources/product-test-data.json' }],
    updated: '2026-12-18',
  },
  {
    id: 'github-actions',
    name: 'GitHub Actions 测试流水线',
    category: '配置模板',
    description: '拉取代码、安装依赖、运行测试并上传测试报告的最小可用 CI 配置。',
    files: [{ label: 'YAML', href: '/resources/github-actions-test.yml' }],
    updated: '2026-12-18',
  },
  {
    id: 'dockerfile',
    name: '测试环境 Dockerfile',
    category: '配置模板',
    description: '基于 Python 官方镜像安装测试依赖的示例 Dockerfile，适合本地或 CI 复用。',
    files: [{ label: 'Dockerfile', href: '/resources/Dockerfile.txt' }],
    updated: '2026-12-18',
  },
  {
    id: 'mini-order-lab',
    name: 'Mini Order Lab（可运行实验项目）',
    category: '实验项目',
    description: '订单与支付接口实验：Node 接口服务、9 条接口测试、5 条 Playwright E2E、12 条 AI 工单分诊评测样本；附运行命令、验收标准与 MIT 许可。',
    files: [
      { label: '实验说明', href: '/lab/', download: false },
      { label: '项目 ZIP', href: '/resources/mini-order-lab.zip' },
    ],
    updated: '2026-12-20',
  },
  ...RESUME_RESOURCES,
];

export const RESOURCE_CATEGORIES = ['规范与指南', '文档模板', '简历模板', '测试数据', '配置模板', '实验项目'] as const;

export type ResourceReaderKind = 'markdown' | 'code' | 'skill';

export function readerKindOf(resource: Resource): ResourceReaderKind | null {
  if (resource.id === 'qa-workflow-skill') return 'skill';
  const first = resource.files[0]?.href ?? '';
  if (first.endsWith('.md')) return 'markdown';
  if (/\.(ya?ml|csv|json|txt)$/i.test(first)) return 'code';
  return null;
}

export function readerHref(resource: Resource): string {
  return `/resources/${resource.id}/`;
}

/**
 * 能直达的地址：有阅读页用阅读页，否则优先用标注为「页面」的入口文件（如 /ai-tutor/、/lab/），
 * 避免把已合并的重复页面再生成一次。
 */
export function resourceLink(resource: Resource): string {
  if (readerKindOf(resource) !== null) return readerHref(resource);
  return resource.files.find((file) => file.download === false)?.href ?? '/resources/';
}

export function resourceById(id: string): Resource | undefined {
  return RESOURCES.find((resource) => resource.id === id);
}

export const READABLE_RESOURCES = RESOURCES.filter((resource) => readerKindOf(resource) !== null);
