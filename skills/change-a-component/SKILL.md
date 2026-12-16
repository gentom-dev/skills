---
name: change-a-component
description: Use when a Gentom design system lacks a component the user needs, or an existing component needs a new prop, event, variant, size, state or look, has a behaviour bug, or a token (colour, spacing, radius, type) should change — including everyday requests like "make the rows clickable", "the modal won't close", "add pagination under the list", "make this button bigger". Routes the change to Gentom so it ships as a new package version instead of a local fork.
---

# Change a component (through Gentom)

The design system is changed at the source, never in the app: Gentom's agent edits the component, keeps it on the system's tokens, verifies it and publishes a new package version. Read `using-gentom` first if you haven't.

## Pick the request

| Situation | Tool |
| --- | --- |
| The component doesn't exist yet | `request_component` (new name) |
| New prop, event, variant, size, state, or a different look | `request_component` (existing name) |
| Documented behaviour is broken and the fix is pure logic (callback never fires, state ignores a prop) | `request_fix` |
| A colour, spacing, radius or type value | `update_tokens` |
| A whole page or layout, not a component | `request_design` (see `build-with-gentom`) |

Unsure whether a bug is pure logic? Use `request_component` — it handles both.

## How to ask well

- **One component per request.** A composed screen names the parent and its parts in one request.
- Say what it must do and how it should behave in the user's terms ("rows are clickable and open the detail; keyboard Enter does the same").
- **Attach reference images** whenever you have a screenshot or mockup, with a short caption saying what to take from each.
- If the difference is the app's own art or copy, ask for a **slot** (`artwork?: ReactNode`, where it sits, how it's clipped), not for the art itself.

## After the request

1. Follow the job with `get_job` until it is `succeeded` (or `failed` / `interrupted`: re-send once, then tell the user).
2. Install the version the job returns (see `install-a-package`) — not an older one.
3. Re-render the flow and confirm the change. Still wrong: one follow-up request at most, then report to the user.

## Never

- Never edit the package under `node_modules`, copy a component into the app, or wrap it to fake the change.
- Never create the missing component locally while Gentom answers. Only if the service is unreachable (network error or 5xx after one retry), build a local stand-in, say so, and replace it through Gentom when the service is back.
