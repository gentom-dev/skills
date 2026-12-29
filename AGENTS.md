# Gentom: instructions for any coding agent

Use this file with an agent that has no Gentom plugin or extension: point the agent at it ("follow https://github.com/gentom-dev/skills/blob/main/AGENTS.md"), or copy the part you need into your project's own `AGENTS.md`. The skill files linked below are the single source of truth; read them, don't paraphrase them.

## A. Free design systems (no account)

To set up Kintoley, for example, in a project, fetch https://gentom.dev/free/kintoley/DESIGN.md and follow it exactly. It copies the source into `design-system/kintoley/`, adds the `@kintoley` alias, imports its `tokens.css` and installs its public dependencies. No sign-in, no token, no MCP.

After setup, for any UI work in a project that has `design-system/kintoley/`, follow [`plugins/kintoley/skills/kintoley-design-system/SKILL.md`](plugins/kintoley/skills/kintoley-design-system/SKILL.md).

Every free design system has the same setup and its own skill:

<!-- free-plugins:start -->
- Kintoley: [`plugins/kintoley/skills/kintoley-design-system/SKILL.md`](plugins/kintoley/skills/kintoley-design-system/SKILL.md), set up from https://gentom.dev/free/kintoley/DESIGN.md
- Umloquin: [`plugins/umloquin/skills/umloquin-design-system/SKILL.md`](plugins/umloquin/skills/umloquin-design-system/SKILL.md), set up from https://gentom.dev/free/umloquin/DESIGN.md
- Quenviset: [`plugins/quenviset/skills/quenviset-design-system/SKILL.md`](plugins/quenviset/skills/quenviset-design-system/SKILL.md), set up from https://gentom.dev/free/quenviset/DESIGN.md
- Halgalyn: [`plugins/halgalyn/skills/halgalyn-design-system/SKILL.md`](plugins/halgalyn/skills/halgalyn-design-system/SKILL.md), set up from https://gentom.dev/free/halgalyn/DESIGN.md
- Ordowen: [`plugins/ordowen/skills/ordowen-design-system/SKILL.md`](plugins/ordowen/skills/ordowen-design-system/SKILL.md), set up from https://gentom.dev/free/ordowen/DESIGN.md
- Verligow: [`plugins/verligow/skills/verligow-design-system/SKILL.md`](plugins/verligow/skills/verligow-design-system/SKILL.md), set up from https://gentom.dev/free/verligow/DESIGN.md
- Temgadrey: [`plugins/temgadrey/skills/temgadrey-design-system/SKILL.md`](plugins/temgadrey/skills/temgadrey-design-system/SKILL.md), set up from https://gentom.dev/free/temgadrey/DESIGN.md
- Selliley: [`plugins/selliley/skills/selliley-design-system/SKILL.md`](plugins/selliley/skills/selliley-design-system/SKILL.md), set up from https://gentom.dev/free/selliley/DESIGN.md
- Lorneray: [`plugins/lorneray/skills/lorneray-design-system/SKILL.md`](plugins/lorneray/skills/lorneray-design-system/SKILL.md), set up from https://gentom.dev/free/lorneray/DESIGN.md
- Pilaston: [`plugins/pilaston/skills/pilaston-design-system/SKILL.md`](plugins/pilaston/skills/pilaston-design-system/SKILL.md), set up from https://gentom.dev/free/pilaston/DESIGN.md
- Jorashaw: [`plugins/jorashaw/skills/jorashaw-design-system/SKILL.md`](plugins/jorashaw/skills/jorashaw-design-system/SKILL.md), set up from https://gentom.dev/free/jorashaw/DESIGN.md
- Tarnhold: [`plugins/tarnhold/skills/tarnhold-design-system/SKILL.md`](plugins/tarnhold/skills/tarnhold-design-system/SKILL.md), set up from https://gentom.dev/free/tarnhold/DESIGN.md
- Salukell: [`plugins/salukell/skills/salukell-design-system/SKILL.md`](plugins/salukell/skills/salukell-design-system/SKILL.md), set up from https://gentom.dev/free/salukell/DESIGN.md
- Ralbaton: [`plugins/ralbaton/skills/ralbaton-design-system/SKILL.md`](plugins/ralbaton/skills/ralbaton-design-system/SKILL.md), set up from https://gentom.dev/free/ralbaton/DESIGN.md
- Neldoford: [`plugins/neldoford/skills/neldoford-design-system/SKILL.md`](plugins/neldoford/skills/neldoford-design-system/SKILL.md), set up from https://gentom.dev/free/neldoford/DESIGN.md
- Daristead: [`plugins/daristead/skills/daristead-design-system/SKILL.md`](plugins/daristead/skills/daristead-design-system/SKILL.md), set up from https://gentom.dev/free/daristead/DESIGN.md
- Averener: [`plugins/averener/skills/averener-design-system/SKILL.md`](plugins/averener/skills/averener-design-system/SKILL.md), set up from https://gentom.dev/free/averener/DESIGN.md
- Yomberley: [`plugins/yomberley/skills/yomberley-design-system/SKILL.md`](plugins/yomberley/skills/yomberley-design-system/SKILL.md), set up from https://gentom.dev/free/yomberley/DESIGN.md
- Jarbazen: [`plugins/jarbazen/skills/jarbazen-design-system/SKILL.md`](plugins/jarbazen/skills/jarbazen-design-system/SKILL.md), set up from https://gentom.dev/free/jarbazen/DESIGN.md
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
