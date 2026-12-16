#!/usr/bin/env node
// Creates the one-command plugin for a free Gentom design system, from Corvane's.
//
//   node scripts/new-free-plugin.mjs <slug> "<Name>" "<description>"
//
// - copies plugins/corvane to plugins/<slug>, renaming Corvane -> <Name>
// - puts <description> in the plugin manifests (Claude Code, Agent Plugins, Cursor)
// - adds the plugin to .claude-plugin, .agents/plugins and .cursor-plugin marketplaces
// - adds gemini/<SLUG>.md and lists it in gemini-extension.json
// - adds a row to the free plugins table in README.md and a line in AGENTS.md
//
// Running it again for the same slug updates the files instead of duplicating entries.
// The design system must already be free: https://gentom.dev/free/<slug>/DESIGN.md.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const [slug, name, rawDescription] = process.argv.slice(2);

function fail(message) {
  console.error(message);
  console.error('Usage: node scripts/new-free-plugin.mjs <slug> "<Name>" "<description>"');
  process.exit(1);
}

if (!slug || !name || !rawDescription) fail('Missing arguments.');
if (!/^[a-z][a-z0-9-]*$/.test(slug)) fail(`Slug "${slug}" must be lowercase letters, digits and dashes.`);
if (slug === 'corvane' || slug === 'gentom') fail(`"${slug}" is the template or the main plugin.`);

const description = rawDescription.trim().replace(/\s+/g, ' ').replace(/([^.])$/, '$1.');
const TEMPLATE = 'corvane';
const TEMPLATE_NAME = 'Corvane';
const templateDir = path.join(root, 'plugins', TEMPLATE);
const pluginDir = path.join(root, 'plugins', slug);
const UPPER = slug.toUpperCase().replace(/-/g, '_');

const rename = (text) => text.replaceAll(TEMPLATE_NAME, name).replaceAll(TEMPLATE, slug);
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');
const write = (rel, text) => {
  fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
  fs.writeFileSync(path.join(root, rel), text);
};
const readJson = (rel) => JSON.parse(read(rel));
const writeJson = (rel, value) => write(rel, JSON.stringify(value, null, 2) + '\n');

// 1. Copy the template plugin, renaming paths and text.
function copyDir(from, to) {
  fs.mkdirSync(to, { recursive: true });
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    const src = path.join(from, entry.name);
    const dest = path.join(to, rename(entry.name));
    if (entry.isDirectory()) copyDir(src, dest);
    else if (/\.(json|md)$/.test(entry.name)) fs.writeFileSync(dest, rename(fs.readFileSync(src, 'utf8')));
    else fs.copyFileSync(src, dest);
  }
}
fs.rmSync(pluginDir, { recursive: true, force: true });
copyDir(templateDir, pluginDir);

// 2. Manifest descriptions: what the system is for, then how it installs.
const manifestDescription = `Set up and build with ${name}, a free Gentom design system. ${description} No sign-up, no token, no MCP: the source is copied into design-system/${slug}/ in your project.`;
for (const rel of ['plugin.json', '.claude-plugin/plugin.json', '.cursor-plugin/plugin.json']) {
  const file = `plugins/${slug}/${rel}`;
  const json = readJson(file);
  json.description = manifestDescription;
  writeJson(file, json);
}

// 3. Skill: say what the system is for, right under the title.
const skillRel = `plugins/${slug}/skills/${slug}-design-system/SKILL.md`;
write(
  skillRel,
  read(skillRel).replace(
    `${name} is a free Gentom design system:`,
    `${name} is a free Gentom design system. ${description} It ships`,
  ),
);

// 4. Marketplaces.
const marketDescription = `The ${name} design system, free to install with no sign-up. ${description}`;
function upsert(list, entry) {
  const i = list.findIndex((p) => p.name === entry.name);
  if (i >= 0) list[i] = entry;
  else list.push(entry);
}
{
  const rel = '.claude-plugin/marketplace.json';
  const json = readJson(rel);
  upsert(json.plugins, { name: slug, source: `./plugins/${slug}`, description: marketDescription });
  writeJson(rel, json);
}
{
  const rel = '.cursor-plugin/marketplace.json';
  const json = readJson(rel);
  upsert(json.plugins, { name: slug, source: `plugins/${slug}`, description: marketDescription });
  writeJson(rel, json);
}
{
  const rel = '.agents/plugins/marketplace.json';
  const json = readJson(rel);
  const template = json.plugins.find((p) => p.name === TEMPLATE);
  upsert(json.plugins, {
    ...structuredClone(template),
    name: slug,
    source: { source: 'local', path: `./plugins/${slug}` },
  });
  writeJson(rel, json);
}

// 5. Gemini CLI context.
write(`gemini/${UPPER}.md`, rename(read(`gemini/${TEMPLATE.toUpperCase()}.md`)));
{
  const rel = 'gemini-extension.json';
  const json = readJson(rel);
  const ctx = `gemini/${UPPER}.md`;
  if (!json.contextFileName.includes(ctx)) json.contextFileName.push(ctx);
  writeJson(rel, json);
}

// 6. README and AGENTS.md lists, between marker comments.
function upsertLine(rel, marker, key, line) {
  const text = read(rel);
  const start = `<!-- ${marker}:start -->`;
  const end = `<!-- ${marker}:end -->`;
  const a = text.indexOf(start);
  const b = text.indexOf(end);
  if (a < 0 || b < a) fail(`${rel} has no ${start} ... ${end} block.`);
  const lines = text.slice(a + start.length, b).split('\n').filter((l) => l.trim());
  const i = lines.findIndex((l) => l.includes(key));
  if (i >= 0) lines[i] = line;
  else lines.push(line);
  write(rel, text.slice(0, a + start.length) + '\n' + lines.join('\n') + '\n' + text.slice(b));
}
upsertLine(
  'README.md',
  'free-plugins',
  `| ${name} |`,
  `| ${name} | ${description.replaceAll('|', '/')} | \`${slug}@gentom\` | [DESIGN.md](https://gentom.dev/free/${slug}/DESIGN.md) |`,
);
upsertLine(
  'AGENTS.md',
  'free-plugins',
  `plugins/${slug}/`,
  `- ${name}: [\`plugins/${slug}/skills/${slug}-design-system/SKILL.md\`](plugins/${slug}/skills/${slug}-design-system/SKILL.md), set up from https://gentom.dev/free/${slug}/DESIGN.md`,
);

console.log(`plugins/${slug} ready. Install: claude plugin install ${slug}@gentom --scope project / codex plugin add ${slug}@gentom`);
console.log(`Check: claude plugin validate . --strict && claude plugin validate plugins/${slug} --strict`);
