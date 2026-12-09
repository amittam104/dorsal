# Dorsal

Personal fork of [Orca](https://github.com/stablyai/orca) (MIT). Remotes: `origin` = amittam104/dorsal, `upstream` = stablyai/orca.

## Run

```bash
fnm use 24          # Node 24; pnpm and Bun versions: see docs/development.md
pnpm install
pnpm dev            # launches "Dorsal Dev"
# Slow GitHub downloads? Fetch Electron from a mirror (checksums still verified):
# ELECTRON_MIRROR=https://npmmirror.com/mirrors/electron/ pnpm dev
```

Profiles live in `~/Library/Application Support/dorsal-dev` (main checkout) or `dorsal-dev-wt/<worktree>` (linked worktrees). The official Orca app keeps `~/Library/Application Support/orca` and is untouched.

## Sync upstream

```bash
git fetch upstream
git rebase upstream/main     # or: git merge upstream/main
pnpm install
```

Conflicts, if any, are limited to the lines listed below. Locally, run `git config merge.ours.driver true` once so `README.md`/`DORSAL.md` keep the fork's version (see `.gitattributes`).

### Weekly automation

`.github/workflows/dorsal-upstream-sync.yml` runs Mondays 06:00 UTC (or manually from the Actions tab):

- clean merge → opens a `sync/upstream-<date>` PR into `main` (merge it with **Create a merge commit**, not squash);
- conflicts → opens an issue listing the conflicting files; resolve locally as above;
- disables every upstream workflow except `pr.yml` (PR Checks) and `node-server-tests.yml`, via the API, so no workflow files are deleted and merges stay clean. Edit the `keep` list in the workflow to change that.

Setup (done): Actions are enabled and `DORSAL_SYNC_TOKEN` holds the `gh` CLI token (repo + workflow scopes). To narrow it, replace it with a fine-grained PAT on amittam104/dorsal (Contents, Pull requests, Issues, Actions and Workflows write): `gh secret set DORSAL_SYNC_TOKEN -R amittam104/dorsal`. Re-running `gh auth login` or logging out revokes the stored token, so update the secret afterwards.

Rule of thumb when resolving: keep Dorsal's UI/branding lines, take upstream's logic everywhere else. Put new Dorsal features in new files where possible so syncs stay conflict-free.

## Fork-specific changes

| Where                                                                                                    | Change                                                                                                                                              |
| -------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/main/startup/profile-startup/dev-instance-identity.ts`                                              | App name `Dorsal` / `Dorsal Dev`, app user model id `com.amittam104.dorsal`                                                                         |
| `config/scripts/development/instance-isolation/dev-instance-isolation.mjs`                               | Dev profile dirs `dorsal-dev`, `dorsal-dev-wt`                                                                                                      |
| `src/main/startup/configure-process.ts`                                                                  | Fallback dev profile `dorsal-dev`                                                                                                                   |
| `src/main/updater/dorsal-fork.ts` + 4 gates in `src/main/updater/lifecycle/`                             | Auto-updater off (never installs official Orca). `DORSAL_ENABLE_UPDATES=1` re-enables once the fork publishes releases                              |
| `src/renderer/index.html`, `src/renderer/src/i18n/locales/en.json`, `src/main/menu/register-app-menu.ts` | App name in window title, titlebar, About/Hide menu, tray, restart prompts. Other languages and strings about Orca servers/accounts/CLI stay `Orca` |
| `README.md`, `.gitattributes`, `.github/workflows/dorsal-upstream-sync.yml`                              | Dorsal README (kept on merges), weekly upstream sync                                                                                                |
| `config/electron-builder.config.cjs`                                                                     | Packaged: appId `com.amittam104.dorsal`, productName `Dorsal`, `dorsal://` scheme, publish to amittam104/dorsal                                     |

Not changed on purpose: `src/shared/remote-runtime/protocol/` and RPC handlers (stay compatible with official Orca mobile/servers). In-app `orca://` links (connector returns, plugin/skill share links) still target the `orca` scheme, so in a packaged Dorsal they would open official Orca.
