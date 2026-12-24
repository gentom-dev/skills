---
name: inkwire-design-system
description: Use whenever the user asks to build, design, restyle or fix UI in this project (a page, dashboard, app, screen, layout, form, dialog, table or component), or wants to set up, install or update the "inkwire" design system. This design system is now called Jarbazen; this skill points to it. Free, no sign-up, no token, no MCP.
---

# This design system is now Jarbazen

It has a new name and its own plugin. Nothing in the user's project breaks, and nothing has to change today.

- **The project has `design-system/inkwire/`:** that is Jarbazen. Keep the folder and the `@inkwire` alias, and build with them: read `design-system/inkwire/README.md` and `https://gentom.dev/free/jarbazen/DESIGN.md` first, and use this folder and this alias wherever that file names `design-system/jarbazen/` and `@jarbazen`.
- **The project has `design-system/jarbazen/`:** it is set up under its new name. Follow `https://gentom.dev/free/jarbazen/DESIGN.md`.
- **Neither:** fetch `https://gentom.dev/free/jarbazen/DESIGN.md` (plain markdown, no sign-in) and follow it exactly. It sets Jarbazen up in `design-system/jarbazen/`.

If the `jarbazen-design-system` skill is available too, follow that one and ignore this one.

## Tell the user once

The plugin moved. To get its updates under the new name:

- Claude Code: `claude plugin install jarbazen@gentom --scope project`, then `claude plugin uninstall inkwire@gentom --scope project` (use the scope it was installed with).
- Codex: `codex plugin add jarbazen@gentom`, then `codex plugin remove inkwire@gentom`.
