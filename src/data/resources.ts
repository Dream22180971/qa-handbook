export interface ResourceFile {
  label: string;
  href: string;
}

export interface Resource {
  id: string;
  name: string;
  category: '文档模板' | '测试数据' | '配置模板';
  description: string;
  files: ResourceFile[];
  updated: string;
}

export const RESOURCES: Resource[] = [
  {
    id: 'test-plan',
    name: '测试计划模板',
    category: '文档模板',
    description: '包含测试范围、目标、策略、环境、进度、风险与交付物的一页式测试计划。',
    files: [
      { label: 'Markdown', href: '/resources/test-plan-template.md' },
      { label: 'Excel', href: '/resources/test-plan-template.xlsx' },
    ],
    updated: '2026-12-18',
  },
  {
    id: 'test-case',
    name: '测试用例模板',
    category: '文档模板',
    description: '标准用例字段（编号、模块、优先级、前置条件、步骤、预期结果）并附带登录示例。',
    files: [
      { label: 'Markdown', href: '/resources/test-case-template.md' },
      { label: 'Excel', href: '/resources/test-case-template.xlsx' },
    ],
    updated: '2026-12-18',
  },
  {
    id: 'defect-report',
    name: '缺陷报告模板',
    category: '文档模板',
    description: '包含环境、前置条件、复现步骤、预期结果、实际结果、严重程度与优先级的缺陷单模板。',
    files: [
      { label: 'Markdown', href: '/resources/defect-report-template.md' },
      { label: 'Excel', href: '/resources/defect-report-template.xlsx' },
    ],
    updated: '2026-12-18',
  },
  {
    id: 'test-report',
    name: '测试报告模板',
    category: '文档模板',
    description: '按测试范围、执行统计、缺陷分析、遗留风险与测试结论组织的一份测试报告。',
    files: [
      { label: 'Markdown', href: '/resources/test-report-template.md' },
      { label: 'Excel', href: '/resources/test-report-template.xlsx' },
    ],
    updated: '2026-12-18',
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
];

export const RESOURCE_CATEGORIES = ['文档模板', '测试数据', '配置模板'] as const;
