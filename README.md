# Gentom for coding agents

Give your coding agent a complete design system to build with. This repository connects your agent to your [Gentom](https://gentom.dev) design systems and teaches it to use them: find the right components, compose pages from them, ask Gentom for design options, request new components or fixes, and install the package.

There are two ways in:

- **(A) Free design systems, no account.** Twenty Gentom design systems are free, most of them for the dashboards and consoles developers build: Kintoley, Umloquin, Quenviset, Halgalyn, Ordowen, Verligow, Temgadrey, Selliley, Lorneray, Pilaston, Jorashaw, Tarnhold, Salukell, Ralbaton, Neldoford, Daristead, Averener, Yomberley, Jarbazen and Fellwick. The one you pick is copied into `design-system/<slug>/` in your project, and your agent can edit it like your own code. No sign-up, no token, no MCP.
- **(B) Gentom, signed in.** The MCP server `https://api.gentom.dev/mcp` (Streamable HTTP, OAuth sign-in on gentom.dev) plus the skills in `skills/`. Sign up at [gentom.dev/signup](https://gentom.dev/signup).

### Free design systems, one plugin each

Each free design system also has its own one-command plugin. In Claude Code, for the current project: `claude plugin marketplace add gentom-dev/skills --scope project && claude plugin install <plugin> --scope project` (use `--scope user` instead to install it for all your projects). In Codex: `codex plugin marketplace add gentom-dev/skills && codex plugin add <plugin>` (Codex installs plugins for your user, not per project).

| Design system | For | Plugin | Setup |
| --- | --- | --- | --- |
<!-- free-plugins:start -->
| Kintoley | Clean, developer-first design system for API consoles: run builders, job tables, code viewers, keys, usage and logs. | `kintoley@gentom` | [DESIGN.md](https://gentom.dev/free/kintoley/DESIGN.md) |
| Umloquin | Warm, chart-first design system for AI model consoles: requests, latency, tokens, spend and API keys. | `umloquin@gentom` | [DESIGN.md](https://gentom.dev/free/umloquin/DESIGN.md) |
| Quenviset | Purple, precise design system for database consoles: branches, slow queries, storage, backups and spending limits. | `quenviset@gentom` | [DESIGN.md](https://gentom.dev/free/quenviset/DESIGN.md) |
| Halgalyn | Lively design system for running services: a live service map, logs, replicas, health and monthly budget. | `halgalyn@gentom` | [DESIGN.md](https://gentom.dev/free/halgalyn/DESIGN.md) |
| Ordowen | Dashboard-first design system for AI quality: traces, scores, experiments, heatmaps and cost. | `ordowen@gentom` | [DESIGN.md](https://gentom.dev/free/ordowen/DESIGN.md) |
| Verligow | Clear, editorial design system for email infrastructure: sending, delivery events, bounces, domains and logs. | `verligow@gentom` | [DESIGN.md](https://gentom.dev/free/verligow/DESIGN.md) |
| Temgadrey | Clean, data-dense design system for observability consoles: log tables, metric dashboards, monitors, incidents and on-call. | `temgadrey@gentom` | [DESIGN.md](https://gentom.dev/free/temgadrey/DESIGN.md) |
| Selliley | Crisp, monochrome design system for deploy and hosting dashboards: projects, deployments, build logs, domains and usage. | `selliley@gentom` | [DESIGN.md](https://gentom.dev/free/selliley/DESIGN.md) |
| Lorneray | Deep green design system for data pipelines: a timeline of runs, schedules, retries and data freshness. | `lorneray@gentom` | [DESIGN.md](https://gentom.dev/free/lorneray/DESIGN.md) |
| Pilaston | Compact design system for API workspaces: requests, responses, collections, test runs and monitors. | `pilaston@gentom` | [DESIGN.md](https://gentom.dev/free/pilaston/DESIGN.md) |
| Jorashaw | Fast, keyboard-friendly design system for issue tracking: inbox, issues, cycles, projects and roadmaps. | `jorashaw@gentom` | [DESIGN.md](https://gentom.dev/free/jorashaw/DESIGN.md) |
| Tarnhold | Dense, focused design system for data warehouses: a SQL worksheet, results, query history and compute cost. | `tarnhold@gentom` | [DESIGN.md](https://gentom.dev/free/tarnhold/DESIGN.md) |
| Salukell | Trust-building design system for sign-in and user management: users, sessions, blocked attempts and security rules. | `salukell@gentom` | [DESIGN.md](https://gentom.dev/free/salukell/DESIGN.md) |
| Ralbaton | Clean design system for product analytics: funnels, retention, boards, segments and reports. | `ralbaton@gentom` | [DESIGN.md](https://gentom.dev/free/ralbaton/DESIGN.md) |
| Neldoford | Calm, precise design system for workflow automation: canvases, run history, connections and usage. | `neldoford@gentom` | [DESIGN.md](https://gentom.dev/free/neldoford/DESIGN.md) |
| Daristead | Structured design system for security compliance: controls, tests, evidence and audit readiness. | `daristead@gentom` | [DESIGN.md](https://gentom.dev/free/daristead/DESIGN.md) |
| Averener | Bold design system for support analytics: tickets, response times, backlog, satisfaction and agents. | `averener@gentom` | [DESIGN.md](https://gentom.dev/free/averener/DESIGN.md) |
| Yomberley | Bright, structured design system for product feedback and roadmap tools: insight inboxes, scored feature tables, roadmap boards and releases. | `yomberley@gentom` | [DESIGN.md](https://gentom.dev/free/yomberley/DESIGN.md) |
| Jarbazen | Friendly, focused design system for customer support apps: shared inboxes, conversation threads, help-center articles and reports. | `jarbazen@gentom` | [DESIGN.md](https://gentom.dev/free/jarbazen/DESIGN.md) |
| Fellwick | Calm, data-dense design system for hiring tools: candidate pipelines, job openings, interviews and offers. | `fellwick@gentom` | [DESIGN.md](https://gentom.dev/free/fellwick/DESIGN.md) |
<!-- free-plugins:end -->

New ones are added with `node scripts/new-free-plugin.mjs <slug> "<Name>" "<description>"`.

**Renamed in December 2026.** Some of them had other names before. The earlier plugins (`plugins/siftwell`, `plugins/tallyport`, `plugins/wrenfold`, `plugins/inkwire`, `plugins/corvane`) stay installable and keep working; each one only points to the new plugin. Addresses with an earlier name (`https://gentom.dev/free/<earlier name>/DESIGN.md`) still answer, and a project that is already set up keeps its folder and its alias. A rename is made with `--former <old slug>`; see the script.

**No longer free.** Yelgarin left the free set in December 2026. Its plugin (and `plugins/brisora`, its earlier name) stays for projects that already have the source: that copy is yours to keep and build with.

Any agent can do (A) with one line:

```text
Set up the Kintoley design system in this project: follow https://gentom.dev/free/kintoley/DESIGN.md
```

## Install in your agent

### Claude Code

**(A)**

```sh
claude plugin marketplace add gentom-dev/skills --scope project
claude plugin install kintoley@gentom --scope project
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
codex plugin add kintoley@gentom
```

**(B)**

```sh
codex plugin marketplace add gentom-dev/skills
codex plugin add gentom@gentom
codex mcp login gentom
```

Start a new Codex session after installing.

### VS Code (GitHub Copilot)

**(A)** Install the Kintoley plugin (VS Code asks you to trust the marketplace first; agent plugins need `chat.plugins.enabled`):

```text
vscode://chat-plugin/install?source=gentom-dev%2Fskills&plugin=kintoley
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
copilot plugin install kintoley@gentom   # (A)
copilot plugin install gentom@gentom    # (B)
```

### Gemini CLI

One extension covers both: the Gentom skills, the `gentom` MCP server and the free design systems' context.

```sh
gemini extensions install https://github.com/gentom-dev/skills
```

**(A)** Then ask: *"Set up Kintoley in this project."* No sign-in is needed for a free design system.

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

`npx skills add gentom-dev/skills` copies the skills into your project's agent folders (`.agents/skills/`, `.windsurf/skills/`, …). Add `-s kintoley-design-system` for Kintoley only, `-a <agent>` to pick the agent, `-g` for your user folder.

## What this repository ships

| File | For |
| --- | --- |
| `.claude-plugin/marketplace.json`, `.claude-plugin/plugin.json`, `.mcp.json` | Claude Code; also read by GitHub Copilot CLI and VS Code |
| `plugin.json`, `mcp.json` | The [Agent Plugins 1.0](https://agent-plugins.org) manifest for the `gentom` plugin at the repository root (Codex, Copilot, Cursor, Antigravity) |
| `.agents/plugins/marketplace.json` | Codex marketplace |
| `.cursor-plugin/marketplace.json`, `.cursor-plugin/plugin.json` | Cursor marketplace and plugin |
| `gemini-extension.json`, `gemini/GENTOM.md`, `gemini/<NAME>.md` | Gemini CLI extension and its context files |
| `plugins/<slug>/` | One free plugin per free design system, made from `scripts/free-plugin-template/` by `scripts/new-free-plugin.mjs` (Claude, Cursor and Agent Plugins manifests, one skill) |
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
| Free design system plugins | One plugin per free design system (`plugins/<slug>`, see the table above). Once installed in a project, any request to build UI there ("build me a dashboard") sets the system up if needed and builds every app page inside its page frame from DESIGN.md. No MCP or sign-in. |

Reading your design systems is free. Design, component and fix requests use your Gentom credits and need a paid plan.

**Free design systems:** the design system's source, tokens and rules, to use and change in your own projects, including commercial ones. You may not resell or republish it as a design system, UI kit or template (see `LICENSE` in the downloaded folder). New components, fixes and designs from Gentom need an account.

## Updates

Claude Code: `claude plugin update gentom@gentom`, or turn on auto-update for this marketplace in `/plugin` → Marketplaces. Codex: `codex plugin marketplace upgrade`. Gemini CLI: `gemini extensions update gentom`. Copilot CLI: `copilot plugin update gentom@gentom`.

## License

MIT
