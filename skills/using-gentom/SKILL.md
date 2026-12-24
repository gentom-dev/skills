---
name: using-gentom
description: Use whenever the user works on UI in an app that uses (or wants to use) a Gentom design system — adding a page, component, form, dialog, table or any visual element; changing how a component looks or behaves; or asking which components exist. Finds the right Gentom design system, checks its components before any UI is written, and routes changes to Gentom instead of editing package code. Also use when the user mentions Gentom, gentom.dev, a Design.md, or a package named @gentom/... or @designa8/... .
---

# Using Gentom

Gentom design systems are complete React + Tailwind v4 component libraries, installed as a private npm package (`@gentom/...` or `@designa8/...`), with tokens, rules and a live site. This plugin connects you to the user's systems through the `gentom` MCP server.

## First: is the gentom MCP server connected?

Call `get_account`. If it fails with an authentication error, ask the user to sign in, then continue: in Claude Code run `/mcp`, pick **gentom** and choose **Authenticate**; in Cursor open Settings → MCP and click **Connect** next to gentom. Do not invent component names while it is disconnected.

## Find the design system

1. `list_design_systems` — the user's own systems (and templates they bought).
2. If the app already depends on one (look in `package.json` for `@gentom/` or `@designa8/`), use that one. If there are several and nothing in the app decides it, ask the user which.
3. `get_design_md` for that system — its full contract: components, tokens, slots and rules. Read it before writing UI. It is the authority over this skill where they differ.

## The rules that always apply

- **Search before you write.** Name the visual piece the request needs (button, pagination, share dialog, empty state, card, picker, toolbar…). Look for it with `list_components` (use `query`) and read it with `get_component` before using it. Its real props, variants and states are in the source.
- **Import, never copy.** Use components from the package. Never copy a component's source into the app, never wrap it to fake a missing prop or look, never edit anything under `node_modules`.
- **Missing or not quite right? Ask Gentom, don't hand-roll it** — see the `change-a-component` skill. Creating `Pagination.tsx` in the app because the system has none is the mistake to avoid.
- **Tokens only.** Colours, spacing, radii and type come from the system's tokens (`get_tokens`), never raw hex or px values.
- **Your content goes through slots.** A one-off illustration, brand image or product copy is the app's content: pass it into a component's slot (`artwork`, `media`, `actions`, `children`…), never by restyling the component.
- **App code stays in the app:** routes, data fetching, state, submit handlers and copy.

## Which skill next

| The user wants… | Use |
| --- | --- |
| A new page, layout, flow, drawer or "how should this look?" | `build-with-gentom` |
| A component the system lacks, a new prop/variant/look, a bug in a component, a token change | `change-a-component` |
| To install or update the package, or `npm install` fails with E401/E404 | `install-a-package` |

## Costs

Reading is free. Requests that make Gentom work (`request_component`, `request_fix`, `request_design`) use the account's credits and need a paid plan; a Free account gets a clear `PAYMENT_REQUIRED` error with the plans link — pass it on, don't retry.
