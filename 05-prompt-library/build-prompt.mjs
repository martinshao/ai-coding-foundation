import { readFile, readdir } from 'node:fs/promises';

const library = new URL('./', import.meta.url);
const categories = [
  'standard',
  'development',
  'debugging',
  'testing',
  'review',
  'refactoring',
  'documentation',
];
const standardPath = 'standard/coding-task-template.md';
const usage = [
  'node 05-prompt-library/build-prompt.mjs --list',
  'node 05-prompt-library/build-prompt.mjs --fields <模板 ID>',
  'node 05-prompt-library/build-prompt.mjs <模板 ID> <参数 JSON 路径>',
].join('\n');

function getTextBlock(document, heading, path) {
  const section = document.split(`\n## ${heading}\n\n`)[1];
  const start = '```text\n';
  const end = '\n```';
  if (!section?.startsWith(start) || !section.includes(end)) {
    throw new Error(`${path} 缺少「${heading}」的 text 代码块。`);
  }
  return section.slice(start.length, section.indexOf(end));
}

function getFields(body) {
  return [...new Set(Array.from(body.matchAll(/\{\{([a-z][a-z0-9_]*)\}\}/g), ([, field]) => field))];
}

async function loadTemplates() {
  const templates = new Map();
  for (const category of categories) {
    const directory = new URL(`${category}/`, library);
    const files = await readdir(directory);
    for (const file of files.filter((name) => name.endsWith('.md')).sort()) {
      const path = `${category}/${file}`;
      const document = (await readFile(new URL(file, directory), 'utf8')).replaceAll('\r\n', '\n');
      const metadata = /^---\n([\s\S]*?)\n---(?:\n|$)/.exec(document)?.[1] ?? '';
      const id = /^id: ([\w-]+)$/m.exec(metadata)?.[1];
      const name = /^name: (.+)$/m.exec(metadata)?.[1];
      if (!id || !name || templates.has(id)) {
        throw new Error(`${path} 缺少有效的 ID 或名称，或 ID 已重复。`);
      }
      const body = getTextBlock(document, '可复制指令', path);
      templates.set(id, { name, path, body, fields: getFields(body) });
    }
  }
  return templates;
}

function render(template, values) {
  if (!values || typeof values !== 'object' || Array.isArray(values)) {
    throw new Error('输入 JSON 必须是由字段和字符串值组成的对象。');
  }
  const missing = template.fields.filter(
    (field) => !Object.hasOwn(values, field) || typeof values[field] !== 'string' || !values[field].trim(),
  );
  const unknown = Object.keys(values).filter((field) => !template.fields.includes(field));
  if (missing.length || unknown.length) {
    const problems = [];
    if (missing.length) problems.push(`缺少有效值的字段：${missing.join('、')}`);
    if (unknown.length) problems.push(`模板未定义的字段：${unknown.join('、')}`);
    throw new Error(problems.join('\n'));
  }
  return template.body.replace(/\{\{([a-z][a-z0-9_]*)\}\}/g, (_, field) => values[field].trim());
}

async function main([command, argument, ...rest]) {
  if (!command || command === '--help') {
    console.log(usage);
    return;
  }
  if (rest.length || (command === '--list' ? argument !== undefined : !argument)) {
    throw new Error(usage);
  }

  const templates = await loadTemplates();
  if (command === '--list') {
    for (const [id, { name, path }] of templates) console.log(`${id}\t${name}\t${path}`);
    return;
  }

  const id = command === '--fields' ? argument : command;
  const template = templates.get(id);
  if (!template) throw new Error(`找不到模板 ${id}。使用 --list 查看模板。`);
  if (command === '--fields') {
    console.log(JSON.stringify(Object.fromEntries(template.fields.map((field) => [field, ''])), null, 2));
    return;
  }

  const values = JSON.parse(await readFile(argument, 'utf8'));
  const task = render(template, values);
  const standard = (await readFile(new URL(standardPath, library), 'utf8')).replaceAll('\r\n', '\n');
  const common = getTextBlock(standard, '通用约定', standardPath);
  console.log(`# ${template.name}\n\n## 项目约定\n\n${common}\n\n## 任务指令\n\n${task}`);
}

try {
  await main(process.argv.slice(2));
} catch (error) {
  console.error(`生成 Prompt 失败：${error.message}`);
  process.exitCode = 1;
}
