---
name: yelgarin-design-system
description: Use whenever the user asks to build, design, restyle or fix UI in this project (a page, dashboard, app, screen, layout, form, dialog, table or component) and it already has the Yelgarin design system (a design-system/yelgarin/ or design-system/brisora/ folder), or when the user asks to set up "yelgarin". Yelgarin left the free set of Gentom; a project that has its source keeps it.
---

# Yelgarin design system

Yelgarin (earlier name: Brisora) is no longer one of Gentom's free design systems. A project that already has its source keeps it, and nothing in it stops working.

## The project has `design-system/yelgarin/` or `design-system/brisora/`

That is Yelgarin. Build with that folder and its import alias (`@yelgarin` or `@brisora`):

1. Read its `README.md` and `gentom.json`, then the components you need.
2. Look for a component there before writing a new one. Use its tokens for colour, spacing, radius and type, never raw values.
3. Handle every state: loading, empty, error, phone and desktop.

Do not download it again and do not remove it.

## The project has neither folder

Do not set Yelgarin up: its free download is gone. Tell the user, and offer one of the design systems that are free now. The list is at https://gentom.dev/free, and `https://api.gentom.dev/v1/free/design-systems` answers with it as JSON. Set the chosen one up by following `https://gentom.dev/free/<slug>/DESIGN.md`.
