---
name: brisora-design-system
description: Use whenever the user asks to build, design, restyle or fix UI in this project (a page, dashboard, app, screen, layout, form, dialog, table or component), or wants to set up, install or update the "brisora" design system. This design system is now called Yelgarin; this skill points to it. Free, no sign-up, no token, no MCP.
---

# This design system is now Yelgarin

It has a new name and its own plugin. Nothing in the user's project breaks, and nothing has to change today.

- **The project has `design-system/brisora/`:** that is Yelgarin. Keep the folder and the `@brisora` alias, and build with them: read `design-system/brisora/README.md` and `https://gentom.dev/free/yelgarin/DESIGN.md` first, and use this folder and this alias wherever that file names `design-system/yelgarin/` and `@yelgarin`.
- **The project has `design-system/yelgarin/`:** it is set up under its new name. Follow `https://gentom.dev/free/yelgarin/DESIGN.md`.
- **Neither:** fetch `https://gentom.dev/free/yelgarin/DESIGN.md` (plain markdown, no sign-in) and follow it exactly. It sets Yelgarin up in `design-system/yelgarin/`.

If the `yelgarin-design-system` skill is available too, follow that one and ignore this one.

## Tell the user once

The plugin moved. To get its updates under the new name:

- Claude Code: `claude plugin install yelgarin@gentom --scope project`, then `claude plugin uninstall brisora@gentom --scope project` (use the scope it was installed with).
- Codex: `codex plugin add yelgarin@gentom`, then `codex plugin remove brisora@gentom`.
