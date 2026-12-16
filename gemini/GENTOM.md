# Gentom

This extension connects you to the user's Gentom design systems through the `gentom` MCP server (`https://api.gentom.dev/mcp`, OAuth sign-in) and ships the Gentom skills in its `skills/` folder.

- For any UI work in an app that uses a Gentom design system (a package named `@gentom/...` or `@designa8/...`, or the user mentions Gentom), activate the `using-gentom` skill first. It is the authority for how to work with Gentom; follow it and the skills it points to (`build-with-gentom`, `change-a-component`, `install-a-package`).
- If a `gentom` tool fails with an authentication error, tell the user to run `/mcp auth gentom` in Gemini CLI and sign in on gentom.dev, then continue. Do not invent component names while it is disconnected.
- To try a free design system without an account, use the `try-a-free-design-system` skill. It needs no MCP and no sign-in.
