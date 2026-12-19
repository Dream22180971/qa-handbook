import { QA_WORKFLOW_COMMON, QA_WORKFLOW_ROUTER, QA_WORKFLOW_STAGES } from '../data/qa-workflow.ts';

export interface QaSkillFile {
  name: string;
  label: string;
  data: string;
}

export const QA_SKILL_REF_NAMES: Record<string, string> = {
  '01': '01-requirements.md',
  '02': '02-strategy.md',
  '03': '03-cases.md',
  '04': '04-env-data.md',
  '05': '05-execution.md',
  '06': '06-bug.md',
  '07': '07-regression.md',
  '08': '08-report.md',
};

export function buildQaSkillFiles(): QaSkillFile[] {
  const stageList = QA_WORKFLOW_STAGES.map(
    (stage) => `- \`references/${QA_SKILL_REF_NAMES[stage.id]}\` — ${stage.title}（${stage.tab}）`,
  ).join('\n');

  const skill = `---
name: qa-workflow
description: 按软件测试流程分阶段处理需求分析、测试策略、用例设计、环境数据、执行取证、缺陷报告、回归验证和测试报告。当用户需要测试流程任一环节或完整流程时使用。
---

# 软件测试流程 Skill

本 Skill 把测试工作拆成 8 个阶段。只加载当前需要的阶段文件，不一次读取全部内容。

## 运行规则

${QA_WORKFLOW_ROUTER}

## 通用规则（所有阶段适用）

${QA_WORKFLOW_COMMON}

## 阶段文件

${stageList}

## 使用方式

1. 判断用户当前需要哪个阶段；只读取对应的 \`references/\` 文件。
2. 每次只执行一个阶段，先输出本阶段结论、待确认项和下一阶段输入，再停下等确认。
3. 缺少必需输入时，最多问 3 个阻塞问题；否则声明假设并继续。
4. 人工负责最终缺陷定级、发布决策和签字；AI 只给证据、建议和待决事项。
5. 不伪造执行结果、日志、接口、页面或标准；未执行就写未执行。
`;

  const files: QaSkillFile[] = [
    { name: 'qa-workflow/SKILL.md', label: 'SKILL.md · 入口与通用规则', data: skill },
  ];

  for (const stage of QA_WORKFLOW_STAGES) {
    const file = QA_SKILL_REF_NAMES[stage.id];
    if (!file) throw new Error(`Missing reference filename for stage ${stage.id}`);
    files.push({
      name: `qa-workflow/references/${file}`,
      label: `阶段 ${stage.id} · ${stage.tab}`,
      data: `${stage.prompt}\n`,
    });
  }

  return files;
}

export function buildQaSkillPackText(): string {
  const files = buildQaSkillFiles();
  const header = [
    '# 软件测试流程通用 Skill 包',
    '',
    '> 使用方式：把下面各文件按路径保存为 qa-workflow/SKILL.md 与 qa-workflow/references/*.md，或直接解压 Skill ZIP 包；放入所用 Agent 的 Skills 目录。',
    '> 在线阅读：本站资料中心。',
  ].join('\n');
  const body = files.map((file) => `## ${file.name}\n\n${file.data.replace(/\n$/, '')}`).join('\n\n---\n\n');
  return `${header}\n\n---\n\n${body}\n`;
}
