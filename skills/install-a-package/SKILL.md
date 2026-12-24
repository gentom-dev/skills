---
name: install-a-package
description: Use when installing or updating a Gentom design-system package (@gentom/... or @designa8/...), setting up the Gentom npm registry, or when npm/pnpm/yarn/bun install fails with E401 or E404 for a Gentom package. Never writes a token into the repository.
---

# Install a Gentom package

Gentom packages are private and served by Gentom's registry, only to the account that owns them.

1. Call `get_install_instructions` with the design system's id and the app's package manager (`npm`, `pnpm`, `yarn` or `bun`; look at the lockfile). Follow what it returns — it never contains a secret.
2. **Project `.npmrc`** (safe to commit — it holds a variable name, not the token):

   ```ini
   @gentom:registry=https://api.gentom.dev/npm/
   //api.gentom.dev/npm/:_authToken=${GENTOM_TOKEN}
   ```

   Keep every other line of an existing `.npmrc`. Yarn 2+ reads `.yarnrc.yml` instead; the instructions give its lines (keep the `-` in `${GENTOM_TOKEN-}`, or every Yarn command fails where the token is not set) and Yarn's own commands for the checks.

   **pnpm** does not read a variable in a project's `.npmrc`. Run once per computer, and in CI before the install: `pnpm config set "//api.gentom.dev/npm/:_authToken" '${GENTOM_TOKEN}'` (single quotes: it stores the variable's name, not the token).
3. **The token is `GENTOM_TOKEN`**, in the app's `.env` (git must ignore it; add it to `.gitignore` if it is missing) and as a secret in CI and hosting (GitHub Actions, Vercel, Netlify, Docker builds). The user copies it from the design system on gentom.dev → Export → DESIGN.md → "Copy as .env", or makes one in Settings → Access tokens with "Install packages". npm does not read `.env` by itself: run `set -a; . ./.env; set +a` before every install. Never write the token into another file, and never print it.
   - **Two Gentom design systems in one app** need one token that opens both (Settings → Access tokens): npm uses one token per registry.
   - **Signing in instead:** first delete the `_authToken` line from the project's `.npmrc`, because npm prefers it to the sign-in, then run the sign-in command from `get_install_instructions`.
4. Install the exact version a Gentom job returned when you are picking up a change.
5. Check: `npm view <package> version` prints a version.

## Errors

- **E401:** `GENTOM_TOKEN` is missing or was replaced — the user copies the current one (Export → DESIGN.md → "Copy as .env"). With pnpm it usually means the `pnpm config set` step is missing. After a sign-in it means the `_authToken` line is still in the project's `.npmrc`.
- **E404:** the token belongs to another design system or another Gentom account, often because it was copied from another project's `.env`. It is not a missing package. If the app already installs another Gentom package, keep that token and ask for one that opens both. Otherwise ask the user for this design system's own token, or have them sign in with the command from `get_install_instructions`. Never copy the package's source into the app instead.
- **Network error or 5xx:** keep the installed version, try `npm install --prefer-offline`; never remove the package or replace it with local copies of its components.
