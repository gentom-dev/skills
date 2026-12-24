---
name: try-a-free-design-system
description: Use when the user wants to try a free Gentom design system, asks which Gentom design systems are free, or wants to set one up without an account ("try a free design system", "set up Kintoley"). Needs no MCP connection, no sign-in and no token.
---

# Try a free design system

Some Gentom design systems are free to install with no sign-up. This skill does **not** use the `gentom` MCP server: do not call `get_account` or ask the user to authenticate in `/mcp`. Everything here is public HTTP.

1. **List the free systems.** `GET https://api.gentom.dev/v1/free/design-systems`. The answer is `{ "data": [ { "slug", "name", "freeUntil", "designMdUrl", "sourceUrl", "sourceJsonUrl" } ] }`.
2. **Pick one.**
   - The user named one: match it to `name` or `slug` (ignore case). No match: it may be an earlier name, so fetch `https://gentom.dev/free/<lowercased name>/DESIGN.md`, which still answers for one; tell the user the name it has now. A 404 there: say so and show the list.
   - The user named none: show the list (name, and the date in `freeUntil` if it is set) and ask which one. Wait for the answer.
3. **Fetch its `designMdUrl`** and follow it exactly. It downloads the source into `design-system/<slug>/` in the project, adds the `@<slug>` alias, imports its tokens.css once in the root CSS (Tailwind v4) and installs the public dependencies listed in `gentom.json`. Skip the setup if `design-system/<slug>/` already exists, or the folder of an earlier name that the DESIGN.md mentions.
4. **Then build with it**: read `design-system/<slug>/README.md` and the DESIGN.md before writing UI, and use its components and tokens.

If the list call fails (network error or 5xx), fall back to `https://gentom.dev/free/<lowercased name>/DESIGN.md`. A 404 there means that system is not free: tell the user and stop.

## What needs an account

The free system is the user's to use and edit in their project. New components, fixes and designs from Gentom need an account at https://gentom.dev/signup; after that, the other skills in this plugin (`using-gentom`, `change-a-component`) work over the MCP sign-in.

Licence: free use in your own projects, including commercial. No reselling or republishing it as a design system, UI kit or template. See `LICENSE` in the downloaded folder.
