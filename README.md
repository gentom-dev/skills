# Gentom for coding agents

Give your coding agent a complete design system to build with. This plugin connects Claude Code to your [Gentom](https://gentom.dev) design systems and teaches it to use them: find the right components, compose pages from them, ask Gentom for design options, request new components or fixes, and install the package.

## Install (Claude Code)

```sh
claude plugin marketplace add gentom-dev/skills
claude plugin install gentom@gentom
```

Then sign in once: in Claude Code run `/mcp`, choose **gentom**, then **Authenticate**, and sign in on gentom.dev.

Try: *"List my Gentom design systems"* or *"Build the settings page with my design system."*

## Try free design systems without an account

A few Gentom design systems are free to install: no sign-up, no token, no MCP. The first one is **Corvane**. Its source is copied into `design-system/corvane/` in your project, and your agent can edit it like your own code.

Any agent, one line:

```text
Set up the Corvane design system in this project: follow https://gentom.dev/free/corvane/DESIGN.md
```

Claude Code:

```sh
claude plugin marketplace add gentom-dev/skills
claude plugin install corvane@gentom
```

Then ask: *"Set up Corvane in this project."* The `gentom` plugin also has a `try-a-free-design-system` skill that lists the free systems and sets one up, without signing in.

Codex CLI:

```sh
codex plugin marketplace add gentom-dev/skills
codex plugin add corvane@gentom
```

Start a new Codex session after installing.

**Free:** the design system's source, tokens and rules, to use and change in your own projects, including commercial ones. You may not resell or republish it as a design system, UI kit or template (see `LICENSE` in the downloaded folder).
**Needs an account:** new components, fixes and designs from Gentom. Sign up at [gentom.dev/signup](https://gentom.dev/signup), then use the `gentom` plugin and its MCP sign-in below.

## What's inside

| Part | What it does |
| --- | --- |
| `gentom` MCP server | `https://api.gentom.dev/mcp` — your design systems, components, tokens, Design.md, install instructions, and requests to Gentom. Sign-in is OAuth; no token is stored in this repo or your project. |
| `using-gentom` skill | Finds your design system and applies its rules before any UI is written. |
| `build-with-gentom` skill | Builds pages and flows from real components; asks Gentom for 2–3 design options when the layout is new. |
| `change-a-component` skill | Routes missing components, new props or looks, bugs and token changes to Gentom instead of local forks. |
| `install-a-package` skill | Sets up the private registry and installs or updates the package without committing a token. |
| `try-a-free-design-system` skill | Lists Gentom's free design systems and sets one up from its public DESIGN.md. No MCP or sign-in. |
| `corvane` plugin | A separate plugin (`plugins/corvane`) that sets up and builds with the free Corvane design system. No MCP or sign-in. |

Reading your design systems is free. Design, component and fix requests use your Gentom credits and need a paid plan.

## Updates

Pin-free: run `claude plugin update gentom@gentom`, or turn on auto-update for this marketplace in `/plugin` → Marketplaces.

## Other agents

Codex CLI and other agents: see [gentom.dev/docs/mcp](https://gentom.dev/docs/mcp) to connect the MCP server directly. The free `corvane` plugin is also published for Codex (`.agents/plugins/marketplace.json`, see above).

## License

MIT
