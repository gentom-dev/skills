---
name: tallyport-design-system
description: Use whenever the user asks to build, design, restyle or fix UI in this project (a page, dashboard, app, screen, layout, form, dialog, table or component), or wants to set up, install or update the "tallyport" design system. This design system is now called Temgadrey; this skill points to it. Free, no sign-up, no token, no MCP.
---

# This design system is now Temgadrey

It has a new name and its own plugin. Nothing in the user's project breaks, and nothing has to change today.

- **The project has `design-system/tallyport/`:** that is Temgadrey. Keep the folder and the `@tallyport` alias, and build with them: read `design-system/tallyport/README.md` and `https://gentom.dev/free/temgadrey/DESIGN.md` first, and use this folder and this alias wherever that file names `design-system/temgadrey/` and `@temgadrey`.
- **The project has `design-system/temgadrey/`:** it is set up under its new name. Follow `https://gentom.dev/free/temgadrey/DESIGN.md`.
- **Neither:** fetch `https://gentom.dev/free/temgadrey/DESIGN.md` (plain markdown, no sign-in) and follow it exactly. It sets Temgadrey up in `design-system/temgadrey/`.

If the `temgadrey-design-system` skill is available too, follow that one and ignore this one.

## Tell the user once

The plugin moved. To get its updates under the new name:

- Claude Code: `claude plugin install temgadrey@gentom --scope project`, then `claude plugin uninstall tallyport@gentom --scope project` (use the scope it was installed with).
- Codex: `codex plugin add temgadrey@gentom`, then `codex plugin remove tallyport@gentom`.
