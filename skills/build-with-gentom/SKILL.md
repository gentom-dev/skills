---
name: build-with-gentom
description: Use when the user wants a new page, screen, layout, flow, drawer, panel or feature UI built with their Gentom design system, or asks "how should this look?" / "design X for me" / "give me options". Composes from the system's real components, and asks Gentom for 2–3 design options when the layout is new to the app.
---

# Build with Gentom

Read the `using-gentom` skill first if you haven't in this session (it finds the design system and its rules).

## Known pattern → build it directly

If the request is a pattern this app already has (another settings form, another table page like its siblings), build it from the system's components:

1. `get_design_md` and `list_components` for the system; `get_component` for each component you'll use.
2. Compose the page in the app from those components, with layout boxes (`flex`, `grid`) using token utilities (`gap-lg`, `p-base`), never raw values.
3. Handle every state: loading, empty, error, no permission, phone vs desktop.
4. One primary action per view; labels on every input; text contrast at least 4.5:1.

## New layout or the user wants options → ask Gentom for a design

1. Write a short spec: who uses it, what they need to get done, what is on the page today.
2. For the product map, write a few lines from the app's own code: navigation, the sibling pages with the components each uses, conventions. It is text for this request, not a file.
3. **Screenshot of the user's current screen + "add something here":** attach the screenshot and say in the spec that it is the current screen to keep unchanged, captioned "current screen — keep unchanged".
4. Call `request_design` (spec, platform, product map excerpt, reference images). It returns a job; follow it with `get_job` (about 2–4 minutes).
5. **Show every option** — image, name, rationale — with the recommended one first and marked. Show every open question with the default Gentom assumed. If an option lists missing components, say what is missing and what you'll use meanwhile.
6. **Let the user choose. Never pick for them**, even the recommended one. Record their pick with `choose_design_option`.
7. If the user likes none of them, say they can ask for three different ones — and that it is another design request that uses credits. Only send it when they ask.
8. Build the chosen option: existing components with the props the recipe lists; compositions as local components in the app; placeholders filled with the app's own content. A missing component: ask the user, then use `change-a-component`.
9. Re-check every rule in the option's guidance after building (one primary action, labels, contrast, tokens only).

## Never

- Never send the codebase to Gentom — only the spec, the product-map lines and screenshots.
- Never leave working files in the app: screenshots, option images, crops and request JSON stay in the system's temporary folder. Never create a `gentom` folder.
- Never treat "recommended" as the user's choice.
