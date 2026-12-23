// Generate resume template Markdown files (public/resources/<id>.md) and a JSON
// manifest for scripts/build-resume-docx.py from src/data/resume-templates.ts.
// Usage: npm run build:resumes
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  RESUME_TEMPLATES,
  RESUME_SECTION_META,
  RESUME_LAYOUTS,
  RESUME_THEMES,
} from '../src/data/resume-templates.ts';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = path.join(REPO, 'public/resources');
const MANIFEST = path.join(REPO, 'scripts/.resume-templates.json');

const layoutLabel = (id) => RESUME_LAYOUTS.find((item) => item.id === id)?.label ?? id;
const themeLabel = (id) => RESUME_THEMES.find((item) => item.id === id)?.label ?? id;

function renderEntryList(entries) {
  const out = [];
  for (const entry of entries) {
    const title = [entry.time, entry.org, entry.role].filter(Boolean).join('　');
    out.push(`**${title}**`);
    const lines = String(entry.detail || '')
      .split('\n')
      .map((line) => line.replace(/^[-•·]\s*/, '').trim())
      .filter(Boolean);
    for (const line of lines) out.push(`- ${line}`);
    out.push('');
  }
  return out;
}

function renderSection(id, sample) {
  if (id === 'skills') return (sample.skills || []).map((line) => `- ${line}`);
  if (id === 'awards') return (sample.awards || []).map((line) => `- ${line}`);
  if (id === 'selfEval') return sample.selfEval ? [sample.selfEval] : [];
  return renderEntryList(sample[id] || []);
}

const SECTION_ORDINALS = ['一', '二', '三', '四', '五', '六', '七', '八'];

function renderSample(lines, template, sample, heading) {
  const b = sample.content.basic;
  lines.push(heading);
  lines.push('');
  lines.push('**基本信息**');
  lines.push('');
  lines.push(`**姓名**：${b.name}　｜　**求职意向**：${b.target}　｜　**状态**：${b.status}`);
  lines.push('');
  lines.push(`**电话**：${b.phone}　｜　**邮箱**：${b.email}　｜　**城市**：${b.city}　｜　**链接**：${b.links}`);
  lines.push('');
  for (const section of template.sections) {
    lines.push(`### ${section.label}`);
    lines.push('');
    const body = renderSection(section.id, sample.content);
    if (!body.length) {
      lines.push('_本示例没有这一栏；没有对应经历时删除该区块即可。_');
    } else {
      lines.push(...body);
    }
    lines.push('');
  }
}

function buildMarkdown(template) {
  const tpl = template;
  const samples = template.samples || [];
  const lines = [];
  lines.push(`# ${template.name}`);
  lines.push('');
  lines.push(`> **适用对象**：${template.audience} · ${template.stage}`);
  lines.push(`> **推荐版式**：${layoutLabel(template.layout)}，配色「${themeLabel(template.theme)}」；可在[在线编辑器](/resume/editor/?template=${template.id})里随时切换版式与配色。`);
  lines.push('> **使用说明**：把尖括号 `<...>` 或示例中的姓名、学校、公司、项目与数字替换为你的**真实信息**；没有的条目直接删除，不要编造。本页示例均为虚构教学数据，共 2 套不同经历的示例，可按自己最接近的情况参考。');
  lines.push('');
  let n = 0;
  for (const sample of samples) {
    renderSample(lines, tpl, sample, `## ${SECTION_ORDINALS[n]}、${sample.label}（虚构）：${sample.hint}`);
    n += 1;
  }
  lines.push(`## ${SECTION_ORDINALS[n]}、每个区块怎么写`);
  lines.push('');
  lines.push('| 区块 | 写法要点 | 避坑 |');
  lines.push('| --- | --- | --- |');
  for (const section of tpl.sections) {
    const meta = RESUME_SECTION_META[section.id];
    lines.push(`| ${section.label} | ${meta.guide} | ${meta.avoid} |`);
  }
  lines.push('');
  n += 1;
  lines.push(`## ${SECTION_ORDINALS[n]}、这一版的重点`);
  lines.push('');
  for (const tip of tpl.tips) lines.push(`- ${tip}`);
  lines.push('');
  n += 1;
  lines.push(`## ${SECTION_ORDINALS[n]}、投递前自查`);
  lines.push('');
  lines.push('- [ ] 所有学校、公司、时间、项目与数字真实可核对，没有把练习写成工作经历');
  lines.push('- [ ] 项目已脱敏：没有客户名、内网地址、账号、密钥和真实用户数据');
  for (const item of tpl.checks ?? []) lines.push(`- [ ] ${item}`);
  lines.push('');
  lines.push('> 通用写法与完整自查清单见[简历模板页的写作原则与投递前自查](/resume/#checklist-title)。');
  lines.push('');
  n += 1;
  lines.push(`## ${SECTION_ORDINALS[n]}、相关入口`);
  lines.push('');
  lines.push(`- [用这个模板在线编辑](/resume/editor/?template=${tpl.id})：实时预览，可切换版式与配色，打印 / 另存为 PDF，或导出 Markdown`);
  lines.push(`- [下载空白 Word 模板](/resources/${tpl.id}.docx)：占位符版本，适合在 Word 中填写后导出 PDF`);
  for (const link of tpl.related ?? []) {
    lines.push(`- [${link.label}](${link.href})：对口延伸阅读，补齐简历里容易被追问的知识点`);
  }
  lines.push('- [全部简历模板与写作建议](/resume/)');
  lines.push('- [第 19 章 简历、面试与作品集](/learn/19-resume-interview-portfolio/)');
  lines.push('');
  return lines.join('\n');
}

// 内容统一以 2026.12 为年限基准：防止「N 年经验」与工作起始时间再次矛盾。
const SAMPLE_AS_OF = 2026 + 11 / 12;
function assertSampleConsistency(tpl) {
  if (!tpl.checks || tpl.checks.length < 2) {
    throw new Error(`${tpl.id}: 缺少至少 2 条岗位专属自查项`);
  }
  if (!tpl.related || tpl.related.length < 1) {
    throw new Error(`${tpl.id}: 缺少对口延伸阅读章节`);
  }
  for (const sample of tpl.samples) {
    const status = sample.content.basic.status || '';
    if (/应届|在读|届/.test(status)) continue;
    const statusYear = status.match(/(\d+)\s*年/) || status.match(/(\d+)\s*years?/i);
    if (!statusYear) {
      throw new Error(`${tpl.id} / ${sample.label}: status 缺少经验年限（${status}）`);
    }
    const starts = sample.content.work
      .map((w) => String(w.time || '').match(/^(\d{4})\.(\d{2})/))
      .filter(Boolean)
      .map((m) => Number(m[1]) + (Number(m[2]) - 1) / 12);
    if (!starts.length) continue;
    const actual = SAMPLE_AS_OF - Math.min(...starts);
    const stated = Number(statusYear[1]);
    if (Math.abs(actual - stated) > 0.6) {
      throw new Error(`${tpl.id} / ${sample.label}: 标注 ${stated} 年，实际 ${actual.toFixed(1)} 年`);
    }
    const selfHead = String(sample.content.selfEval || '').slice(0, 70);
    const selfYear = selfHead.match(/(\d+)\s*年/) || selfHead.match(/with\s+(\d+)\s+years/i);
    if (selfYear && Math.abs(actual - Number(selfYear[1])) > 0.6) {
      throw new Error(`${tpl.id} / ${sample.label}: 自我评价写 ${selfYear[1]} 年，实际 ${actual.toFixed(1)} 年`);
    }
  }
}

RESUME_TEMPLATES.forEach(assertSampleConsistency);

fs.mkdirSync(OUT_DIR, { recursive: true });
for (const tpl of RESUME_TEMPLATES) {
  const mdPath = path.join(OUT_DIR, `${tpl.id}.md`);
  fs.writeFileSync(mdPath, buildMarkdown(tpl), 'utf8');
}

const manifest = RESUME_TEMPLATES.map((tpl) => ({
  id: tpl.id,
  name: tpl.name,
  shortName: tpl.shortName,
  audience: tpl.audience,
  stage: tpl.stage,
  lang: tpl.audience === '英文' ? 'en' : 'zh',
  accent: RESUME_THEMES.find((item) => item.id === tpl.theme)?.accent ?? '#1f2937',
  layout: tpl.layout,
  sections: tpl.sections,
  tips: tpl.tips,
}));
fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2), 'utf8');

console.log(`Resume templates: wrote ${RESUME_TEMPLATES.length} Markdown files and manifest.`);
