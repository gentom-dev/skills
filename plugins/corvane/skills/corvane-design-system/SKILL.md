---
name: corvane-design-system
description: Use whenever the user asks to build, design, restyle or fix UI in this project (a page, dashboard, app, screen, layout, form, dialog, table or component), or wants to set up, install or update the "corvane" design system. This design system is now called Selliley; this skill points to it. Free, no sign-up, no token, no MCP.
---

# This design system is now Selliley

It has a new name and its own plugin. Nothing in the user's project breaks, and nothing has to change today.

- **The project has `design-system/corvane/`:** that is Selliley. Keep the folder and the `@corvane` alias, and build with them: read `design-system/corvane/README.md` and `https://gentom.dev/free/selliley/DESIGN.md` first, and use this folder and this alias wherever that file names `design-system/selliley/` and `@selliley`.
- **The project has `design-system/selliley/`:** it is set up under its new name. Follow `https://gentom.dev/free/selliley/DESIGN.md`.
- **Neither:** fetch `https://gentom.dev/free/selliley/DESIGN.md` (plain markdown, no sign-in) and follow it exactly. It sets Selliley up in `design-system/selliley/`.

If the `selliley-design-system` skill is available too, follow that one and ignore this one.

## Tell the user once

The plugin moved. To get its updates under the new name:

- Claude Code: `claude plugin install selliley@gentom --scope project`, then `claude plugin uninstall corvane@gentom --scope project` (use the scope it was installed with).
- Codex: `codex plugin add selliley@gentom`, then `codex plugin remove corvane@gentom`.
