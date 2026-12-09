<h1 align="center">
  <img src="resources/build/icon.png" alt="Dorsal" width="64" valign="middle" /> Dorsal
</h1>

<p align="center">
  A personal fork of <a href="https://github.com/stablyai/orca">Orca</a>, the open-source agent IDE, with its own UI direction.
  <br />
  <img src="https://img.shields.io/badge/license-MIT-08C?style=flat" alt="License: MIT" />
</p>

## What it is

Dorsal tracks Orca's `main` and layers its own UI (starting with the sidebar) and features on top. It runs side by side with an installed Orca: its own app name, app id, data folder and `dorsal://` links, and no auto-updater that could swap it for official Orca.

Orca functionality, remote servers and the Orca mobile app keep working: the runtime protocol and RPC layer are left as upstream ships them.

## Run it

```bash
pnpm install
pnpm dev
```

Prerequisites, profiles, the upstream sync workflow and the list of fork-specific changes are in [DORSAL.md](DORSAL.md). Upstream development docs: [docs/development.md](docs/development.md).

## Credit

Built on [Orca](https://github.com/stablyai/orca) by Stably AI, under the MIT License ([LICENSE](LICENSE)). Dorsal is not affiliated with or endorsed by Stably AI.
