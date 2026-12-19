// Build a portable Agent Skill package from the public 8-stage workflow prompts.
// Usage: node scripts/build-qa-skill.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { deflateRawSync, crc32 } from 'node:zlib';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dataUrl = new URL('../src/data/qa-workflow.ts', import.meta.url);
const { QA_WORKFLOW_COMMON, QA_WORKFLOW_ROUTER, QA_WORKFLOW_STAGES } = await import(dataUrl.href);

const refNames = {
  '01': '01-requirements.md',
  '02': '02-strategy.md',
  '03': '03-cases.md',
  '04': '04-env-data.md',
  '05': '05-execution.md',
  '06': '06-bug.md',
  '07': '07-regression.md',
  '08': '08-report.md',
};

const stageList = QA_WORKFLOW_STAGES.map(
  (stage) => `- \`references/${refNames[stage.id]}\` — ${stage.title}（${stage.tab}）`,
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

const entries = [{ name: 'qa-workflow/SKILL.md', data: skill }];
for (const stage of QA_WORKFLOW_STAGES) {
  const file = refNames[stage.id];
  if (!file) throw new Error(`Missing reference filename for stage ${stage.id}`);
  entries.push({ name: `qa-workflow/references/${file}`, data: `${stage.prompt}\n` });
}

function dosDateTime(d) {
  const time = (d.getUTCHours() << 11) | (d.getUTCMinutes() << 5) | Math.floor(d.getUTCSeconds() / 2);
  const date = ((d.getUTCFullYear() - 1980) << 9) | ((d.getUTCMonth() + 1) << 5) | d.getUTCDate();
  return { time, date };
}

function buildZip(files, when = new Date('2026-12-19T00:00:00Z')) {
  const { time, date } = dosDateTime(when);
  const locals = [];
  const centrals = [];
  let offset = 0;
  const flags = 0x0800; // UTF-8 file names

  for (const file of files) {
    const name = Buffer.from(file.name, 'utf8');
    const raw = Buffer.from(file.data, 'utf8');
    const compressed = deflateRawSync(raw);
    const crc = crc32(raw);

    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(flags, 6);
    local.writeUInt16LE(8, 8);
    local.writeUInt16LE(time, 10);
    local.writeUInt16LE(date, 12);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(compressed.length, 18);
    local.writeUInt32LE(raw.length, 22);
    local.writeUInt16LE(name.length, 26);
    local.writeUInt16LE(0, 28);
    locals.push(local, name, compressed);

    const central = Buffer.alloc(46);
    central.writeUInt32LE(0x02014b50, 0);
    central.writeUInt16LE(20, 4);
    central.writeUInt16LE(20, 6);
    central.writeUInt16LE(flags, 8);
    central.writeUInt16LE(8, 10);
    central.writeUInt16LE(time, 12);
    central.writeUInt16LE(date, 14);
    central.writeUInt32LE(crc, 16);
    central.writeUInt32LE(compressed.length, 20);
    central.writeUInt32LE(raw.length, 24);
    central.writeUInt16LE(name.length, 28);
    central.writeUInt16LE(0, 30);
    central.writeUInt16LE(0, 32);
    central.writeUInt16LE(0, 34);
    central.writeUInt16LE(0, 36);
    central.writeUInt32LE(0, 38);
    central.writeUInt32LE(offset, 42);
    centrals.push(central, name);

    offset += local.length + name.length + compressed.length;
  }

  const cd = Buffer.concat(centrals);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(files.length, 8);
  eocd.writeUInt16LE(files.length, 10);
  eocd.writeUInt32LE(cd.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);
  return Buffer.concat([...locals, cd, eocd]);
}

const outDir = resolve(root, 'public/resources');
mkdirSync(outDir, { recursive: true });
const outFile = resolve(outDir, 'qa-workflow-skill.zip');
writeFileSync(outFile, buildZip(entries));
console.log(`Built ${outFile}: ${entries.length} files`);
