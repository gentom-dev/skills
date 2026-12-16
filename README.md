# Gentom for coding agents

Give your coding agent a complete design system to build with. This plugin connects Claude Code to your [Gentom](https://gentom.dev) design systems and teaches it to use them: find the right components, compose pages from them, ask Gentom for design options, request new components or fixes, and install the package.

## Install (Claude Code)

```sh
claude plugin marketplace add gentom-dev/skills
claude plugin install gentom@gentom
```

Then sign in once: in Claude Code run `/mcp`, choose **gentom**, then **Authenticate**, and sign in on gentom.dev.

Try: *"List my Gentom design systems"* or *"Build the settings page with my design system."*

## What's inside

| Part | What it does |
| --- | --- |
| `gentom` MCP server | `https://api.gentom.dev/mcp` — your design systems, components, tokens, Design.md, install instructions, and requests to Gentom. Sign-in is OAuth; no token is stored in this repo or your project. |
| `using-gentom` skill | Finds your design system and applies its rules before any UI is written. |
| `build-with-gentom` skill | Builds pages and flows from real components; asks Gentom for 2–3 design options when the layout is new. |
| `change-a-component` skill | Routes missing components, new props or looks, bugs and token changes to Gentom instead of local forks. |
| `install-a-package` skill | Sets up the private registry and installs or updates the package without committing a token. |

Reading your design systems is free. Design, component and fix requests use your Gentom credits and need a paid plan.

## Updates

Pin-free: run `claude plugin update gentom@gentom`, or turn on auto-update for this marketplace in `/plugin` → Marketplaces.

## Other agents

Codex CLI and other agents: see [gentom.dev/docs/mcp](https://gentom.dev/docs/mcp) to connect the MCP server directly. A Codex plugin is coming.

## License

MIT
