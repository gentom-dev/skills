---
name: wrenfold-design-system
description: Use whenever the user asks to build, design, restyle or fix UI in this project (a page, dashboard, app, screen, layout, form, dialog, table or component), or wants to set up, install or update the "wrenfold" design system. This design system is now called Yomberley; this skill points to it. Free, no sign-up, no token, no MCP.
---

# This design system is now Yomberley

It has a new name and its own plugin. Nothing in the user's project breaks, and nothing has to change today.

- **The project has `design-system/wrenfold/`:** that is Yomberley. Keep the folder and the `@wrenfold` alias, and build with them: read `design-system/wrenfold/README.md` and `https://gentom.dev/free/yomberley/DESIGN.md` first, and use this folder and this alias wherever that file names `design-system/yomberley/` and `@yomberley`.
- **The project has `design-system/yomberley/`:** it is set up under its new name. Follow `https://gentom.dev/free/yomberley/DESIGN.md`.
- **Neither:** fetch `https://gentom.dev/free/yomberley/DESIGN.md` (plain markdown, no sign-in) and follow it exactly. It sets Yomberley up in `design-system/yomberley/`.

If the `yomberley-design-system` skill is available too, follow that one and ignore this one.

## Tell the user once

The plugin moved. To get its updates under the new name:

- Claude Code: `claude plugin install yomberley@gentom --scope project`, then `claude plugin uninstall wrenfold@gentom --scope project` (use the scope it was installed with).
- Codex: `codex plugin add yomberley@gentom`, then `codex plugin remove wrenfold@gentom`.
