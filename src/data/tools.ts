export interface Tool {
  slug: string;
  name: string;
  group: string;
  desc: string;
  icon: string;
}

export const TOOL_GROUPS = ['测试数据', '测试设计', '格式与编码', '文本与正则', '接口与调试', '测试文档'] as const;

export const TOOLS: Tool[] = [
  {
    slug: 'test-data',
    name: '测试数据生成器',
    group: '测试数据',
    desc: '按规则生成姓名、手机号、身份证（含校验码）、银行卡（Luhn 校验）与统一社会信用代码，仅供测试环境使用。',
    icon: 'data',
  },
  {
    slug: 'boundary',
    name: '边界值用例生成器',
    group: '测试设计',
    desc: '输入数值或长度范围，一次生成上点、内点、离点及对应预期结果，可直接复制为 Markdown 表格。',
    icon: 'ruler',
  },
  {
    slug: 'json-format',
    name: 'JSON 格式化',
    group: '格式与编码',
    desc: '格式化、压缩并校验 JSON，出错时给出解析错误信息。',
    icon: 'braces',
  },
  {
    slug: 'timestamp',
    name: '时间戳转换',
    group: '格式与编码',
    desc: 'Unix 秒/毫秒时间戳与本地时间、UTC、ISO 8601 互转。',
    icon: 'clock',
  },
  {
    slug: 'encoding',
    name: '编码转换',
    group: '格式与编码',
    desc: 'UTF-8 安全的 Base64 与 URL 编码、解码。',
    icon: 'swap',
  },
  {
    slug: 'uuid',
    name: 'UUID 生成器',
    group: '格式与编码',
    desc: '批量生成 UUID v4，可切换大小写并一键复制。',
    icon: 'hash',
  },
  {
    slug: 'regex',
    name: '正则测试',
    group: '文本与正则',
    desc: '实时测试正则表达式：匹配列表、分组、高亮结果与替换预览。',
    icon: 'regex',
  },
  {
    slug: 'diff',
    name: '文本 Diff',
    group: '文本与正则',
    desc: '按行比较两段文本的差异，适合对比两份接口响应或日志。',
    icon: 'diff',
  },
  {
    slug: 'jwt',
    name: 'JWT 解析',
    group: '接口与调试',
    desc: '本地解码 JWT 的 Header 与 Payload，检查 exp 等时间字段。不验证签名。',
    icon: 'key',
  },
  {
    slug: 'bug-report',
    name: '缺陷报告生成器',
    group: '测试文档',
    desc: '按标准字段填写后生成 Markdown 缺陷报告，可粘贴到缺陷管理工具或文档中。',
    icon: 'bug',
  },
];

export function toolBySlug(slug: string): Tool | undefined {
  return TOOLS.find((t) => t.slug === slug);
}
