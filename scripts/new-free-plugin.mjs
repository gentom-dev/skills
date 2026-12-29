#!/usr/bin/env node
// Creates the one-command plugin for a free Gentom design system, from scripts/free-plugin-template
// (each file ends in .tmpl, so no agent takes the template for a skill of its own).
//
//   node scripts/new-free-plugin.mjs <slug> "<Name>" "<description>" [--former <old slug>]
//
// - copies the template to plugins/<slug>, renaming Corvane, the template's name, -> <Name>
// - puts <description> in the plugin manifests (Claude Code, Agent Plugins, Cursor)
// - adds the plugin to .claude-plugin, .agents/plugins and .cursor-plugin marketplaces
// - adds gemini/<SLUG>.md and lists it in gemini-extension.json
// - adds a row to the free plugins table in README.md and a line in AGENTS.md
//
// --former <old slug>: the design system was renamed. The new plugin takes the old one's place in
// every list, and knows a project set up under the old name. plugins/<old slug> stays as a small
// plugin that points to the new one, in every marketplace, so an old install command, an update of
// an old install and an old link to its skill keep working. (Claude Code's `renames` map is not
// used: with it, `claude plugin install <old>@gentom` and `claude plugin update <old>@gentom` fail,
// and other agents do not read it.)
//
// Running it again for the same slug updates the files instead of duplicating entries.
// The design system must already be free: https://gentom.dev/free/<slug>/DESIGN.md.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const formerAt = args.indexOf('--former');
const former = formerAt >= 0 ? args.splice(formerAt, 2)[1] : null;
const [slug, name, rawDescription] = args;
const VERSION = '0.3.0';

function fail(message) {
  console.error(message);
  console.error('Usage: node scripts/new-free-plugin.mjs <slug> "<Name>" "<description>" [--former <old slug>]');
  process.exit(1);
}

if (!slug || !name || !rawDescription) fail('Missing arguments.');
if (!/^[a-z][a-z0-9-]*$/.test(slug)) fail(`Slug "${slug}" must be lowercase letters, digits and dashes.`);
if (formerAt >= 0 && (!former || !fs.existsSync(path.join(root, 'plugins', former)))) fail(`--former needs the slug of an existing plugin.`);
if (slug === 'corvane' || slug === 'gentom') fail(`"${slug}" is an earlier name or the main plugin.`);

const description = rawDescription.trim().replace(/\s+/g, ' ').replace(/([^.])$/, '$1.');
const TEMPLATE = 'corvane';
const TEMPLATE_NAME = 'Corvane';
const templateDir = path.join(root, 'scripts', 'free-plugin-template');
const GEMINI_TEMPLATE = 'gemini.md.tmpl';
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
    if (entry.name === GEMINI_TEMPLATE) continue;
    const dest = path.join(to, rename(entry.name).replace(/\.tmpl$/, ''));
    if (entry.isDirectory()) copyDir(src, dest);
    else if (/\.(json|md)(\.tmpl)?$/.test(entry.name)) fs.writeFileSync(dest, rename(fs.readFileSync(src, 'utf8')));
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
  json.version = VERSION;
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
if (former) {
  // A project set up before the rename keeps its folder and alias.
  const heading = '## When the user asks for UI';
  const text = read(skillRel);
  if (!text.includes(heading)) fail(`${skillRel} has no "${heading}".`);
  write(
    skillRel,
    text.replace(
      heading,
      `**Set up before its new name?** ${name} had another name before. If the project already has \`design-system/${former}/\`, imported from \`@${former}\`, that is ${name}: do not set it up again and do not rename it. Use that folder and that alias wherever this file says \`design-system/${slug}/\` and \`@${slug}\`.\n\n${heading}`,
    ),
  );
}

// 4. Marketplaces.
const marketDescription = `The ${name} design system, free to install with no sign-up. ${description}`;
const movedDescription = former ? `Now called ${name}: install \`${slug}\` instead. Kept so earlier installs keep working.` : '';
/** The new entry takes the place of the former one, which goes to the end of the list. */
function upsert(list, entry, formerEntry) {
  const at = (key) => list.findIndex((p) => p.name === key);
  if (at(entry.name) >= 0) list[at(entry.name)] = entry;
  else if (former && at(former) >= 0) list[at(former)] = entry;
  else list.push(entry);
  if (!former) return;
  if (at(former) >= 0) list.splice(at(former), 1);
  list.push(formerEntry);
}
{
  const rel = '.claude-plugin/marketplace.json';
  const json = readJson(rel);
  upsert(
    json.plugins,
    { name: slug, source: `./plugins/${slug}`, description: marketDescription },
    { name: former, source: `./plugins/${former}`, description: movedDescription },
  );
  writeJson(rel, json);
}
{
  const rel = '.cursor-plugin/marketplace.json';
  const json = readJson(rel);
  upsert(
    json.plugins,
    { name: slug, source: `plugins/${slug}`, description: marketDescription },
    { name: former, source: `plugins/${former}`, description: movedDescription },
  );
  writeJson(rel, json);
}
{
  const rel = '.agents/plugins/marketplace.json';
  const json = readJson(rel);
  const entry = (key) => ({
    name: key,
    source: { source: 'local', path: `./plugins/${key}` },
    policy: { installation: 'AVAILABLE', authentication: 'ON_INSTALL' },
    category: 'Design',
  });
  upsert(json.plugins, entry(slug), former && entry(former));
  writeJson(rel, json);
}

// 5. Gemini CLI context.
write(`gemini/${UPPER}.md`, rename(read(`scripts/free-plugin-template/${GEMINI_TEMPLATE}`)));
{
  const rel = 'gemini-extension.json';
  const json = readJson(rel);
  const ctx = `gemini/${UPPER}.md`;
  const files = json.contextFileName;
  const old = former ? files.indexOf(`gemini/${former.toUpperCase().replace(/-/g, '_')}.md`) : -1;
  if (old >= 0) files[old] = ctx;
  json.contextFileName = [...new Set(files.includes(ctx) ? files : [...files, ctx])];
  writeJson(rel, json);
}
if (former) {
  fs.rmSync(path.join(root, `gemini/${former.toUpperCase().replace(/-/g, '_')}.md`), { force: true });
  const note = `- A project set up under its earlier name has it in \`design-system/${former}/\` (\`@${former}\`): that is ${name}. Keep the folder and the alias.\n`;
  write(`gemini/${UPPER}.md`, read(`gemini/${UPPER}.md`).trimEnd() + '\n' + note);
}

// 6. README and AGENTS.md lists, between marker comments.
function upsertLine(rel, marker, key, line, formerKey) {
  const text = read(rel);
  const start = `<!-- ${marker}:start -->`;
  const end = `<!-- ${marker}:end -->`;
  const a = text.indexOf(start);
  const b = text.indexOf(end);
  if (a < 0 || b < a) fail(`${rel} has no ${start} ... ${end} block.`);
  const lines = text.slice(a + start.length, b).split('\n').filter((l) => l.trim());
  const find = (k) => lines.findIndex((l) => l.includes(k));
  const i = find(key) >= 0 || !formerKey ? find(key) : find(formerKey);
  if (i >= 0) lines[i] = line;
  else lines.push(line);
  write(rel, text.slice(0, a + start.length) + '\n' + lines.join('\n') + '\n' + text.slice(b));
}
upsertLine(
  'README.md',
  'free-plugins',
  `| ${name} |`,
  `| ${name} | ${description.replaceAll('|', '/')} | \`${slug}@gentom\` | [DESIGN.md](https://gentom.dev/free/${slug}/DESIGN.md) |`,
  former && `\`${former}@gentom\``,
);
upsertLine(
  'AGENTS.md',
  'free-plugins',
  `plugins/${slug}/`,
  `- ${name}: [\`plugins/${slug}/skills/${slug}-design-system/SKILL.md\`](plugins/${slug}/skills/${slug}-design-system/SKILL.md), set up from https://gentom.dev/free/${slug}/DESIGN.md`,
  former && `plugins/${former}/`,
);

// 7. The plugin of the former name: a pointer that still works on its own.
if (former) {
  for (const rel of ['plugin.json', '.claude-plugin/plugin.json', '.cursor-plugin/plugin.json']) {
    const file = `plugins/${former}/${rel}`;
    const json = readJson(file);
    json.version = VERSION;
    json.description = movedDescription;
    json.homepage = `https://gentom.dev/free/${slug}/DESIGN.md`;
    if (json.displayName) json.displayName = `${name} (earlier name)`;
    writeJson(file, json);
  }
  write(
    `plugins/${former}/skills/${former}-design-system/SKILL.md`,
    `---
name: ${former}-design-system
description: Use whenever the user asks to build, design, restyle or fix UI in this project (a page, dashboard, app, screen, layout, form, dialog, table or component), or wants to set up, install or update the "${former}" design system. This design system is now called ${name}; this skill points to it. Free, no sign-up, no token, no MCP.
---

# This design system is now ${name}

It has a new name and its own plugin. Nothing in the user's project breaks, and nothing has to change today.

- **The project has \`design-system/${former}/\`:** that is ${name}. Keep the folder and the \`@${former}\` alias, and build with them: read \`design-system/${former}/README.md\` and \`https://gentom.dev/free/${slug}/DESIGN.md\` first, and use this folder and this alias wherever that file names \`design-system/${slug}/\` and \`@${slug}\`.
- **The project has \`design-system/${slug}/\`:** it is set up under its new name. Follow \`https://gentom.dev/free/${slug}/DESIGN.md\`.
- **Neither:** fetch \`https://gentom.dev/free/${slug}/DESIGN.md\` (plain markdown, no sign-in) and follow it exactly. It sets ${name} up in \`design-system/${slug}/\`.

If the \`${slug}-design-system\` skill is available too, follow that one and ignore this one.

## Tell the user once

The plugin moved. To get its updates under the new name:

- Claude Code: \`claude plugin install ${slug}@gentom --scope project\`, then \`claude plugin uninstall ${former}@gentom --scope project\` (use the scope it was installed with).
- Codex: \`codex plugin add ${slug}@gentom\`, then \`codex plugin remove ${former}@gentom\`.
`,
  );
}

console.log(`plugins/${slug} ready. Install: claude plugin install ${slug}@gentom --scope project / codex plugin add ${slug}@gentom`);
console.log(`Check: claude plugin validate . --strict && claude plugin validate plugins/${slug} --strict`);
