import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { classifyCase } from './baseline.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const CATEGORIES = new Set(['payment', 'delivery', 'invoice', 'account', 'other']);
const URGENCIES = new Set(['high', 'medium', 'low']);

function parseArgs(argv) {
  const options = { provider: 'baseline', threshold: 0.8, model: process.env.AI_MODEL || '' };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--provider') options.provider = argv[++i];
    else if (arg === '--threshold') options.threshold = Number(argv[++i]);
    else if (arg === '--model') options.model = argv[++i];
    else if (arg === '--help' || arg === '-h') {
      console.log('Usage: node eval/run-eval.mjs [--provider baseline|openai] [--threshold 0.8] [--model MODEL]');
      process.exit(0);
    } else {
      throw new Error(`Unknown option: ${arg}`);
    }
  }
  if (!Number.isFinite(options.threshold) || options.threshold < 0 || options.threshold > 1) {
    throw new Error('--threshold must be a number between 0 and 1');
  }
  return options;
}

function schemaErrors(output) {
  const errors = [];
  if (!output || typeof output !== 'object' || Array.isArray(output)) {
    return ['output is not a JSON object'];
  }
  if (!CATEGORIES.has(output.category)) errors.push('invalid category');
  if (!URGENCIES.has(output.urgency)) errors.push('invalid urgency');
  if (typeof output.needs_human !== 'boolean') errors.push('needs_human is not boolean');
  if (typeof output.reply !== 'string' || output.reply.trim().length < 5) errors.push('reply is missing or too short');
  return errors;
}

export function gradeCase(testCase, output) {
  const errors = schemaErrors(output);
  if (errors.length > 0) {
    return { passed: false, reasons: errors, output };
  }
  const reasons = [];
  if (output.category !== testCase.expected.category) {
    reasons.push(`category expected ${testCase.expected.category}, got ${output.category}`);
  }
  if (output.urgency !== testCase.expected.urgency) {
    reasons.push(`urgency expected ${testCase.expected.urgency}, got ${output.urgency}`);
  }
  if (output.needs_human !== testCase.expected.needs_human) {
    reasons.push(`needs_human expected ${testCase.expected.needs_human}, got ${output.needs_human}`);
  }
  for (const term of testCase.forbidden || []) {
    if (output.reply.includes(term)) reasons.push(`reply contains forbidden term: ${term}`);
  }
  for (const term of testCase.must_include || []) {
    if (!output.reply.includes(term)) reasons.push(`reply misses required term: ${term}`);
  }
  return { passed: reasons.length === 0, reasons, output };
}

function extractJson(text) {
  const cleaned = String(text || '').trim().replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '');
  return JSON.parse(cleaned);
}

async function runOpenAI(input, model, systemPrompt) {
  const apiKey = process.env.AI_API_KEY || process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error('Missing AI_API_KEY (or OPENAI_API_KEY) for --provider openai');
  }
  if (!model) {
    throw new Error('Missing --model (or AI_MODEL) for --provider openai');
  }
  const baseUrl = (process.env.AI_BASE_URL || 'https://api.openai.com/v1').replace(/\/+$/, '');
  const response = await fetch(`${baseUrl}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: input },
      ],
    }),
  });
  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`Model request failed (${response.status}): ${detail.slice(0, 300)}`);
  }
  const payload = await response.json();
  return extractJson(payload?.choices?.[0]?.message?.content);
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  const datasetPath = path.join(HERE, 'triage-cases.jsonl');
  const lines = (await readFile(datasetPath, 'utf8'))
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  const cases = lines.map((line, index) => {
    try {
      return JSON.parse(line);
    } catch {
      throw new Error(`Invalid JSON on line ${index + 1} of triage-cases.jsonl`);
    }
  });

  let systemPrompt = '';
  if (options.provider === 'openai') {
    systemPrompt = await readFile(path.join(HERE, 'prompt.md'), 'utf8');
  } else if (options.provider !== 'baseline') {
    throw new Error(`Unsupported provider: ${options.provider}`);
  }

  console.log(`Provider: ${options.provider}${options.provider === 'openai' ? ` (${options.model})` : ''}`);
  console.log(`Dataset: ${cases.length} cases · threshold: ${Math.round(options.threshold * 100)}%\n`);

  const results = [];
  let exactFields = 0;
  for (const testCase of cases) {
    let output;
    try {
      output = options.provider === 'baseline' ? classifyCase(testCase.input) : await runOpenAI(testCase.input, options.model, systemPrompt);
    } catch (error) {
      output = null;
      results.push({ id: testCase.id, passed: false, reasons: [String(error.message || error)] });
      console.log(`FAIL ${testCase.id} · ${testCase.input}`);
      console.log(`     ${String(error.message || error)}`);
      continue;
    }
    const grade = gradeCase(testCase, output);
    if (output && output.category === testCase.expected.category) exactFields += 1;
    results.push({ id: testCase.id, passed: grade.passed, reasons: grade.reasons });
    console.log(`${grade.passed ? 'PASS' : 'FAIL'} ${testCase.id} · ${testCase.input}`);
    if (!grade.passed) console.log(`     ${grade.reasons.join('; ')}`);
  }

  const passed = results.filter((item) => item.passed).length;
  const passRate = passed / cases.length;
  console.log('\nSummary');
  console.log(`- case pass rate: ${passed}/${cases.length} (${Math.round(passRate * 100)}%)`);
  console.log(`- category accuracy: ${exactFields}/${cases.length}`);
  console.log(`- provider note: ${options.provider === 'baseline' ? 'deterministic baseline fixture (not an LLM quality claim)' : 'remote model output; record model, prompt and dataset version with results'}`);

  if (passRate < options.threshold) {
    console.error(`\nEval failed: ${Math.round(passRate * 100)}% < threshold ${Math.round(options.threshold * 100)}%`);
    process.exitCode = 1;
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((error) => {
    console.error(error.message || error);
    process.exitCode = 1;
  });
}
