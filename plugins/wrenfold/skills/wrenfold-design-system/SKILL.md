---
name: wrenfold-design-system
description: Use when the user wants to set up, add, install, try, use or build with the Wrenfold design system ("set up Wrenfold", "build this page with Wrenfold"). Also use for any UI work (a page, component, form, dialog, table, restyle) in a project that has a design-system/wrenfold/ folder. Free, no sign-up, no token, no MCP.
---

# Wrenfold design system

Wrenfold is a free Gentom design system. Bright, structured design system for product feedback and roadmap tools: insight inboxes, scored feature tables, roadmap boards and releases. It ships React + TypeScript + Tailwind v4 components with tokens and rules. Its source is copied into the user's project at `design-system/wrenfold/`. No account, no token and no MCP server are needed to set it up or use it.

## Set it up (once)

If `design-system/wrenfold/` does not exist in the project:

1. Fetch `https://gentom.dev/free/wrenfold/DESIGN.md` (plain markdown, no sign-in).
2. Follow it exactly. It tells you how to download the source into `design-system/wrenfold/`, add the `@wrenfold` import alias, import its `tokens.css` once in the root CSS (Tailwind v4), and install the public dependencies listed in `gentom.json`.
3. Check the app still builds or typechecks, then tell the user what was added.

If the fetch fails (network error or 5xx), try once more, then tell the user and stop. Do not invent the setup steps or the components.

## Build with it

Before you write or change UI in a project that has `design-system/wrenfold/`:

1. Read `design-system/wrenfold/README.md` and the DESIGN.md it points to (or fetch `https://gentom.dev/free/wrenfold/DESIGN.md`). It is the authority on components, tokens and rules.
2. Look for the component you need in `design-system/wrenfold/` before writing a new one. Import it through `@wrenfold`.
3. Use the system's tokens for colour, spacing, radius and type, never raw hex or px values.
4. Handle every state: loading, empty, error, phone and desktop.

The code in `design-system/wrenfold/` belongs to the user's project. You may edit it when the user asks for a change, keeping it on Wrenfold's tokens.

## Changes from Gentom

New components, fixes and designs made by Gentom need a Gentom account. When the user wants those, point them to https://gentom.dev/signup (and the `gentom` plugin or MCP server, see https://github.com/gentom-dev/skills). Do not pretend a request was sent.

## Licence

Free to use in your own projects, including commercial ones. Not allowed: reselling or republishing Wrenfold as a design system, UI kit or template. See `LICENSE` in `design-system/wrenfold/`.
