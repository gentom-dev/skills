# Gentom for coding agents

Give your coding agent a complete design system to build with. This repository connects your agent to your [Gentom](https://gentom.dev) design systems and teaches it to use them: find the right components, compose pages from them, ask Gentom for design options, request new components or fixes, and install the package.

There are two ways in:

- **(A) Free Corvane, no account.** Corvane is a free Gentom design system. Its source is copied into `design-system/corvane/` in your project, and your agent can edit it like your own code. No sign-up, no token, no MCP.
- **(B) Gentom, signed in.** The MCP server `https://api.gentom.dev/mcp` (Streamable HTTP, OAuth sign-in on gentom.dev) plus the skills in `skills/`. Sign up at [gentom.dev/signup](https://gentom.dev/signup).

### Free design systems, one plugin each

Each free design system also has its own one-command plugin. In Claude Code, for the current project: `claude plugin marketplace add gentom-dev/skills --scope project && claude plugin install <plugin> --scope project` (use `--scope user` instead to install it for all your projects). In Codex: `codex plugin marketplace add gentom-dev/skills && codex plugin add <plugin>` (Codex installs plugins for your user, not per project).

| Design system | For | Plugin | Setup |
| --- | --- | --- | --- |
<!-- free-plugins:start -->
| Corvane | Crisp, monochrome design system for deploy and hosting dashboards: project cards, deployment logs, domains, DNS records and environment variables. | `corvane@gentom` | [DESIGN.md](https://gentom.dev/free/corvane/DESIGN.md) |
| Tallyport | Clean, data-dense design system for observability consoles: log tables, metric dashboards, monitors, incidents and on-call. | `tallyport@gentom` | [DESIGN.md](https://gentom.dev/free/tallyport/DESIGN.md) |
| Wrenfold | Bright, structured design system for product feedback and roadmap tools: insight inboxes, scored feature tables, roadmap boards and releases. | `wrenfold@gentom` | [DESIGN.md](https://gentom.dev/free/wrenfold/DESIGN.md) |
| Inkwire | Friendly, focused design system for customer support apps: shared inboxes, conversation threads, help-center articles and reports. | `inkwire@gentom` | [DESIGN.md](https://gentom.dev/free/inkwire/DESIGN.md) |
| Larchway | A calm, technical design system for learning and developer products: hairline surfaces, one confident green, and components for lessons, editors, progress and plans. | `larchway@gentom` | [DESIGN.md](https://gentom.dev/free/larchway/DESIGN.md) |
| Ondelle | Ondelle design system: React, TypeScript and Tailwind v4 components and tokens for an AI presentation maker. | `ondelle@gentom` | [DESIGN.md](https://gentom.dev/free/ondelle/DESIGN.md) |
| Brisora | Warm design system for email marketing and customer-facing SaaS: campaigns, an email editor, audiences and reports, with near-black pill buttons and lavender accents. | `brisora@gentom` | [DESIGN.md](https://gentom.dev/free/brisora/DESIGN.md) |
| Cairnly | Connected-workspace design system for docs, wikis and databases: pages, wiki and database views. | `cairnly@gentom` | [DESIGN.md](https://gentom.dev/free/cairnly/DESIGN.md) |
| Fellwick | Calm, data-dense design system for hiring tools: candidate pipelines, job openings, interviews and offers. | `fellwick@gentom` | [DESIGN.md](https://gentom.dev/free/fellwick/DESIGN.md) |
<!-- free-plugins:end -->

New ones are added with `node scripts/new-free-plugin.mjs <slug> "<Name>" "<description>"`.

Any agent can do (A) with one line:

```text
Set up the Corvane design system in this project: follow https://gentom.dev/free/corvane/DESIGN.md
```

## Install in your agent

### Claude Code

**(A)**

```sh
claude plugin marketplace add gentom-dev/skills --scope project
claude plugin install corvane@gentom --scope project
```

**(B)**

```sh
claude plugin marketplace add gentom-dev/skills --scope project
claude plugin install gentom@gentom --scope project
```

`--scope project` installs for the current project only and is written to its `.claude/settings.json`, so everyone on the repository gets it. Use `--scope user` (Claude Code's default) to install for all your projects, or `--scope local` for this project on your machine only.

Then sign in once: run `/mcp`, choose **gentom**, then **Authenticate**, and sign in on gentom.dev.

### Claude (claude.ai and Claude Desktop)

**(A)** Paste the one line above into a chat.

**(B)** Add Gentom as a custom connector: open [claude.ai/customize/connectors](https://claude.ai/customize/connectors), choose **+ Add** → **Add custom connector**, enter `https://api.gentom.dev/mcp`, keep **OAuth** as the sign-in method, then **Add** and sign in on gentom.dev. The connector is tied to your Claude account, so it also appears in Claude Desktop. On Team and Enterprise plans an Owner adds it under **Organization settings** → **Connectors** first; members then connect from their connectors page.

### Cursor

**(A)** Paste the one line above into the agent chat.

**(B)** One-click MCP install (opens Cursor, then sign in on gentom.dev when asked):

```text
cursor://anysphere.cursor-deeplink/mcp/install?name=gentom&config=eyJ1cmwiOiJodHRwczovL2FwaS5nZW50b20uZGV2L21jcCJ9
```

or add it to `.cursor/mcp.json` (project) or `~/.cursor/mcp.json` (everyone):

```json
{ "mcpServers": { "gentom": { "url": "https://api.gentom.dev/mcp" } } }
```

Skills and the plugin: this repository is also a Cursor plugin marketplace (`.cursor-plugin/marketplace.json` with the `gentom` plugin and one plugin per free design system). Teams can add it in the Cursor dashboard → **Plugins & MCPs** → **Team marketplaces** → **New marketplace** → **Import from a repository** → `https://github.com/gentom-dev/skills`. On your own, copy the skills with `npx skills add gentom-dev/skills -a cursor` (see "Skills only" below).

### Codex

**(A)**

```sh
codex plugin marketplace add gentom-dev/skills
codex plugin add corvane@gentom
```

**(B)**

```sh
codex plugin marketplace add gentom-dev/skills
codex plugin add gentom@gentom
codex mcp login gentom
```

Start a new Codex session after installing.

### VS Code (GitHub Copilot)

**(A)** Install the Corvane plugin (VS Code asks you to trust the marketplace first; agent plugins need `chat.plugins.enabled`):

```text
vscode://chat-plugin/install?source=gentom-dev%2Fskills&plugin=corvane
```

or paste the one line above into Copilot chat.

**(B)** Install the Gentom plugin (MCP server plus skills):

```text
vscode://chat-plugin/install?source=gentom-dev%2Fskills&plugin=gentom
```

or add only the MCP server from a terminal, then start it from **MCP: List Servers** and sign in on gentom.dev:

```sh
code --add-mcp '{"name":"gentom","type":"http","url":"https://api.gentom.dev/mcp"}'
```

You can also run **Chat: Install Plugin from Source** and paste `https://github.com/gentom-dev/skills`.

GitHub Copilot CLI:

```sh
copilot plugin marketplace add gentom-dev/skills
copilot plugin install corvane@gentom   # (A)
copilot plugin install gentom@gentom    # (B)
```

### Gemini CLI

One extension covers both: the Gentom skills, the `gentom` MCP server and the Corvane context.

```sh
gemini extensions install https://github.com/gentom-dev/skills
```

**(A)** Then ask: *"Set up Corvane in this project."* No sign-in is needed for Corvane.

**(B)** Sign in once inside Gemini CLI with `/mcp auth gentom`.

Antigravity CLI (Gemini CLI's successor) installs the same repository as a plugin: `agy plugin install https://github.com/gentom-dev/skills`, or imports an installed Gemini extension with `agy plugin import gemini`.

### Windsurf

**(A)** Paste the one line above into Cascade.

**(B)** Add the server to `~/.codeium/windsurf/mcp_config.json` (or **Windsurf Settings** → **Cascade** → **MCP Servers** → **Add Server**). Cascade opens the OAuth sign-in on first use.

```json
{ "mcpServers": { "gentom": { "serverUrl": "https://api.gentom.dev/mcp" } } }
```

Skills: `npx skills add gentom-dev/skills -a windsurf` (Cascade also reads `.agents/skills/`).

### Zed

**(A)** Paste the one line above into the agent panel.

**(B)** Add a remote MCP server in **Settings** → **AI** → **MCP Servers** → **Add Server** → **Add Remote Server**, or in `settings.json`. With no `Authorization` header, Zed runs the MCP OAuth sign-in.

```json
{ "context_servers": { "gentom": { "url": "https://api.gentom.dev/mcp" } } }
```

Skills: `npx skills add gentom-dev/skills -a zed` (Zed reads `.agents/skills/` and `~/.agents/skills/`).

### Other agents

**(A)** Paste the one line above.

**(B)** Connect any MCP client to `https://api.gentom.dev/mcp` (Streamable HTTP, OAuth with dynamic client registration). Then point the agent at [`AGENTS.md`](AGENTS.md), which links the skills in the order to follow. Agents that read Agent Skills can copy them with `npx skills add gentom-dev/skills`.

### Skills only

`npx skills add gentom-dev/skills` copies the skills into your project's agent folders (`.agents/skills/`, `.windsurf/skills/`, …). Add `-s corvane-design-system` for Corvane only, `-a <agent>` to pick the agent, `-g` for your user folder.

## What this repository ships

| File | For |
| --- | --- |
| `.claude-plugin/marketplace.json`, `.claude-plugin/plugin.json`, `.mcp.json` | Claude Code; also read by GitHub Copilot CLI and VS Code |
| `plugin.json`, `mcp.json` | The [Agent Plugins 1.0](https://agent-plugins.org) manifest for the `gentom` plugin at the repository root (Codex, Copilot, Cursor, Antigravity) |
| `.agents/plugins/marketplace.json` | Codex marketplace |
| `.cursor-plugin/marketplace.json`, `.cursor-plugin/plugin.json` | Cursor marketplace and plugin |
| `gemini-extension.json`, `gemini/GENTOM.md`, `gemini/<NAME>.md` | Gemini CLI extension and its context files |
| `plugins/<slug>/` | One free plugin per free design system, made from `plugins/corvane/` by `scripts/new-free-plugin.mjs` (Claude, Cursor and Agent Plugins manifests, one skill) |
| `AGENTS.md` | Plain instructions any agent can follow |

The skill text lives once, in `skills/*/SKILL.md` and `plugins/*/skills/*/SKILL.md`. Every manifest points at those files.

## What's inside

| Part | What it does |
| --- | --- |
| `gentom` MCP server | `https://api.gentom.dev/mcp` — your design systems, components, tokens, Design.md, install instructions, and requests to Gentom. Sign-in is OAuth; no token is stored in this repo or your project. |
| `using-gentom` skill | Finds your design system and applies its rules before any UI is written. |
| `build-with-gentom` skill | Builds pages and flows from real components; asks Gentom for 2–3 design options when the layout is new. |
| `change-a-component` skill | Routes missing components, new props or looks, bugs and token changes to Gentom instead of local forks. |
| `install-a-package` skill | Sets up the private registry and installs or updates the package without committing a token. |
| `try-a-free-design-system` skill | Lists Gentom's free design systems and sets one up from its public DESIGN.md. No MCP or sign-in. |
| Free design system plugins | One plugin per free design system (`plugins/<slug>`, see the table above) that sets it up and builds with it. No MCP or sign-in. |

Reading your design systems is free. Design, component and fix requests use your Gentom credits and need a paid plan.

**Free (Corvane):** the design system's source, tokens and rules, to use and change in your own projects, including commercial ones. You may not resell or republish it as a design system, UI kit or template (see `LICENSE` in the downloaded folder). New components, fixes and designs from Gentom need an account.

## Updates

Claude Code: `claude plugin update gentom@gentom`, or turn on auto-update for this marketplace in `/plugin` → Marketplaces. Codex: `codex plugin marketplace upgrade`. Gemini CLI: `gemini extensions update gentom`. Copilot CLI: `copilot plugin update gentom@gentom`.

## License

MIT
