# Gentom: instructions for any coding agent

Use this file with an agent that has no Gentom plugin or extension: point the agent at it ("follow https://github.com/gentom-dev/skills/blob/main/AGENTS.md"), or copy the part you need into your project's own `AGENTS.md`. The skill files linked below are the single source of truth; read them, don't paraphrase them.

## A. Free Corvane design system (no account)

To set up Corvane in a project, fetch https://gentom.dev/free/corvane/DESIGN.md and follow it exactly. It copies the source into `design-system/corvane/`, adds the `@corvane` alias, imports its `tokens.css` and installs its public dependencies. No sign-in, no token, no MCP.

After setup, for any UI work in a project that has `design-system/corvane/`, follow [`plugins/corvane/skills/corvane-design-system/SKILL.md`](plugins/corvane/skills/corvane-design-system/SKILL.md).

Every free design system has the same setup and its own skill:

<!-- free-plugins:start -->
- Corvane: [`plugins/corvane/skills/corvane-design-system/SKILL.md`](plugins/corvane/skills/corvane-design-system/SKILL.md), set up from https://gentom.dev/free/corvane/DESIGN.md
- Tallyport: [`plugins/tallyport/skills/tallyport-design-system/SKILL.md`](plugins/tallyport/skills/tallyport-design-system/SKILL.md), set up from https://gentom.dev/free/tallyport/DESIGN.md
- Wrenfold: [`plugins/wrenfold/skills/wrenfold-design-system/SKILL.md`](plugins/wrenfold/skills/wrenfold-design-system/SKILL.md), set up from https://gentom.dev/free/wrenfold/DESIGN.md
- Inkwire: [`plugins/inkwire/skills/inkwire-design-system/SKILL.md`](plugins/inkwire/skills/inkwire-design-system/SKILL.md), set up from https://gentom.dev/free/inkwire/DESIGN.md
- Larchway: [`plugins/larchway/skills/larchway-design-system/SKILL.md`](plugins/larchway/skills/larchway-design-system/SKILL.md), set up from https://gentom.dev/free/larchway/DESIGN.md
- Ondelle: [`plugins/ondelle/skills/ondelle-design-system/SKILL.md`](plugins/ondelle/skills/ondelle-design-system/SKILL.md), set up from https://gentom.dev/free/ondelle/DESIGN.md
- Brisora: [`plugins/brisora/skills/brisora-design-system/SKILL.md`](plugins/brisora/skills/brisora-design-system/SKILL.md), set up from https://gentom.dev/free/brisora/DESIGN.md
- Cairnly: [`plugins/cairnly/skills/cairnly-design-system/SKILL.md`](plugins/cairnly/skills/cairnly-design-system/SKILL.md), set up from https://gentom.dev/free/cairnly/DESIGN.md
- Fellwick: [`plugins/fellwick/skills/fellwick-design-system/SKILL.md`](plugins/fellwick/skills/fellwick-design-system/SKILL.md), set up from https://gentom.dev/free/fellwick/DESIGN.md
<!-- free-plugins:end -->

To see which other design systems are free, follow [`skills/try-a-free-design-system/SKILL.md`](skills/try-a-free-design-system/SKILL.md).

## B. Gentom for signed-in users (MCP)

1. Connect the Gentom MCP server: `https://api.gentom.dev/mcp` (Streamable HTTP). Sign-in is OAuth in the browser; never put a token in the project. See the README of this repository for your agent's exact setup.
2. Then follow the skills in this order:
   - [`skills/using-gentom/SKILL.md`](skills/using-gentom/SKILL.md): first, for any UI work in an app that uses a Gentom design system.
   - [`skills/build-with-gentom/SKILL.md`](skills/build-with-gentom/SKILL.md): new pages, layouts and flows.
   - [`skills/change-a-component/SKILL.md`](skills/change-a-component/SKILL.md): missing components, new props or looks, bugs, token changes.
   - [`skills/install-a-package/SKILL.md`](skills/install-a-package/SKILL.md): installing or updating the package.

Raw URLs, for agents that fetch files: `https://raw.githubusercontent.com/gentom-dev/skills/main/<path>`.
