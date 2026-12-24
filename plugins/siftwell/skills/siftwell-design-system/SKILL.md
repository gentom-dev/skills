---
name: siftwell-design-system
description: Use whenever the user asks to build, design, restyle or fix UI in this project (a page, dashboard, app, screen, layout, form, dialog, table or component), or wants to set up, install or update the "siftwell" design system. This design system is now called Kintoley; this skill points to it. Free, no sign-up, no token, no MCP.
---

# This design system is now Kintoley

It has a new name and its own plugin. Nothing in the user's project breaks, and nothing has to change today.

- **The project has `design-system/siftwell/`:** that is Kintoley. Keep the folder and the `@siftwell` alias, and build with them: read `design-system/siftwell/README.md` and `https://gentom.dev/free/kintoley/DESIGN.md` first, and use this folder and this alias wherever that file names `design-system/kintoley/` and `@kintoley`.
- **The project has `design-system/kintoley/`:** it is set up under its new name. Follow `https://gentom.dev/free/kintoley/DESIGN.md`.
- **Neither:** fetch `https://gentom.dev/free/kintoley/DESIGN.md` (plain markdown, no sign-in) and follow it exactly. It sets Kintoley up in `design-system/kintoley/`.

If the `kintoley-design-system` skill is available too, follow that one and ignore this one.

## Tell the user once

The plugin moved. To get its updates under the new name:

- Claude Code: `claude plugin install kintoley@gentom --scope project`, then `claude plugin uninstall siftwell@gentom --scope project` (use the scope it was installed with).
- Codex: `codex plugin add kintoley@gentom`, then `codex plugin remove siftwell@gentom`.
