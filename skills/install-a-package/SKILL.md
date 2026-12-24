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

   Keep every other line of an existing `.npmrc`. Yarn 2+ reads `.yarnrc.yml` instead; the instructions give its `npmScopes` block.
3. **The token lives outside the repo** as `GENTOM_TOKEN`: in the user's shell profile on their machine, and as a secret in CI and hosting (GitHub Actions, Vercel, Netlify, Docker builds). The user copies it from gentom.dev → Settings → Package install token. Never write the raw token into any file in the repository, and never print it.
4. Install the exact version a Gentom job returned when you are picking up a change.
5. Check: `npm view <package> version` prints a version.

## Errors

- **E401:** `GENTOM_TOKEN` is missing or was replaced — the user copies the current one from Settings.
- **E404:** the token belongs to another design system or another Gentom account, often because it was copied from another project's `.env`. It is not a missing package. Ask the user for this design system's own token, or have them sign in with the command from `get_install_instructions`. Never copy the package's source into the app instead.
- **Network error or 5xx:** keep the installed version, try `npm install --prefer-offline`; never remove the package or replace it with local copies of its components.
