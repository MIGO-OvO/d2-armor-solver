![Destiny 2 Armor Solver](./asset/d2-armor-brand.svg)

# Destiny 2 Armor Solver

[简体中文](README.md) · [English](README.en.md)

[![Release](https://img.shields.io/github/v/release/MIGO-OvO/d2-armor-solver?sort=semver)](https://github.com/MIGO-OvO/d2-armor-solver/releases/latest)
[![Checks](https://github.com/MIGO-OvO/d2-armor-solver/actions/workflows/validate.yml/badge.svg?branch=main)](https://github.com/MIGO-OvO/d2-armor-solver/actions/workflows/validate.yml)
[![Vite 8](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Tauri 2](https://img.shields.io/badge/Tauri-2-24C8D8?logo=tauri&logoColor=white)](https://v2.tauri.app/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

A Tier 5 armor planner for Destiny 2 Armor 3.0. Set your stat targets and it works out which armor archetypes to farm, finds matching builds from your vault, or plans upgrades for your current loadout. Health, Melee, Grenade, Super, Class, and Weapons are solved together with subclass Fragments, Tuning mods, stat mods, Exotics, and armor set bonuses.

Free to use, with no account required. Solving runs locally on your machine. In the web version, you can also sign in with Bungie to sync your inventory and equip builds directly in-game.

[Open solver](https://migo-ovo.github.io/d2-armor-solver/app/) ·
[User guide](https://migo-ovo.github.io/d2-armor-solver/guide/) ·
[Download for Windows](https://github.com/MIGO-OvO/d2-armor-solver/releases/latest) ·
[Project portal](https://migo-ovo.github.io/d2-armor-solver/)

## Ways to use it

| Version | Access | Inventory | Notes |
| --- | --- | --- | --- |
| Stable web | [Open main](https://migo-ovo.github.io/d2-armor-solver/app/) | DIM CSV / Bungie sign-in | Runs in any modern browser |
| Development web | [Preview develop](https://migo-ovo.github.io/d2-armor-solver/dev/app/) | DIM CSV / Bungie sign-in | Preview upcoming changes |
| Windows desktop | [Download x64 installer](https://github.com/MIGO-OvO/d2-armor-solver/releases/latest/download/d2-armor-solver-windows-x64-setup.exe) | DIM CSV | Windows 10/11 x64, fully offline |
| Portable browser build | [Actions artifacts](https://github.com/MIGO-OvO/d2-armor-solver/actions/workflows/deploy-pages.yml) or local build | DIM CSV | Unzip and open `index.html` |

The Windows app needs WebView2 installed on the system (version 120 or newer recommended). Because the installer is unsigned, Windows may show an unknown publisher warning; only download it from this repository's Releases page. When online, the app checks GitHub Releases for updates in the background, and it still works offline without an internet connection. See [desktop documentation](docs/desktop.md) for details.

The portable browser ZIP is available from GitHub Actions artifacts (kept for 14 days, requires GitHub sign-in), or you can build it locally with `npm run build:offline`. Chrome or Edge is recommended; Firefox restricts `file://` local storage, so drafts and saved builds may not persist there.

## What it does

- Plan a full armor set (archetypes, Tuning mods, and stat mods) from scratch, or load your current loadout, pin pieces you want to keep, and find replacements for the remaining slots.
- Import a DIM Armor CSV or sign in to Bungie on the web to sync your inventory. Multiple rolls of the same Exotic are compared automatically, and if your vault is missing pieces, the solver suggests builds mixing owned gear with pieces to farm.
- Set exact, at-least, at-most, or range rules with priorities for each stat, factoring in Fragment stat modifiers, mod budgets, Exotics, Exotic Class Item perk combos, and 2-piece, 4-piece, or 2+2 set bonuses.
- Pick between Fast, Balanced, and Deep search speeds. Solving runs in a Web Worker with live progress and cancellation.
- Save builds locally, export DIM loadout links, or equip directly to your character when signed in to Bungie online.
- Full Simplified Chinese, Traditional Chinese, and English support across both the app and the [standalone guide](https://migo-ovo.github.io/d2-armor-solver/guide/).

## Quick start

1. Pick a class. You can plan with theoretical armor, import a DIM Armor CSV, or sign in to Bungie on the web.
2. Choose whether to build from scratch or optimize your current loadout. In optimize mode, load your equipped armor or enter your armor pieces manually, then pin any slots you want to keep.
3. Set your target stats, priorities, and rules (exact, at least, at most, or range), then add your Fragment stat modifiers and mod budgets.
4. Add Exotic, Exotic Class Item perk, and armor set requirements if needed, choose a search speed, and run the solver.
5. Compare builds in the results panel to see owned pieces, pieces to farm, and per-piece Tuning and stat mods.
6. Save the build, export a DIM link, or equip it in-game from the web app.

Equipping directly in-game requires signing in to Bungie online with write permission while your character is in orbit, in a social space, or offline. It only changes armor and armor mods, leaving weapons, subclass, Aspects, and Fragments alone, so the Fragment stat modifiers you entered need to match your character's current subclass. Exotic Class Items must come from matching rolls you already own. If a step fails mid-way on Bungie's side, earlier steps are not rolled back automatically.

Fast, Balanced, and Deep change search time and depth, not game rules. If a search hits its budget limit, finding a valid build does not rule out a better one, and finding nothing does not guarantee no build exists. Mathematical results and in-game equip checks are shown separately. See the technical docs below for the full model.

## Local development

Requires Node.js 22.13.0 or newer and npm (CI runs on Node.js 22).

```bash
git clone https://github.com/MIGO-OvO/d2-armor-solver.git
cd d2-armor-solver
npm ci
npm run dev
```

Open the URL printed by Vite: `/` is the portal, `/app/` is the solver, and `/guide/` is the guide. You do not need Bungie environment variables for local development; leaving them unset simply hides the sign-in button.

| Command | Purpose |
| --- | --- |
| `npm run build` / `npm run preview` | Build `dist/` or preview the production build |
| `npm run build:offline` | Build the `dist-offline/` portable version |
| `npm run check` | Run ESLint, Node tests, upgrade regression, and production build |
| `npm run test:consistency` | Witness consistency and V3 differential tests |
| `npm run test:browser` | Build and run browser smoke and layout checks |
| `npm run verify:offline` | Build and verify the `file://` offline version |
| `npm run benchmark:v3` / `npm run benchmark:inventory` | V3 and realistic synthetic inventory benchmarks |
| `npm run desktop:dev` | Start Tauri desktop development |
| `npm run desktop:test` | Build desktop frontend and run browser contract checks |
| `npm run desktop:build` | Build the Windows x64 NSIS installer |

Browser tests require local Chrome or Edge; set `CHROME_PATH` if automatic detection fails. Building the Windows installer also requires Rust stable (MSVC), Visual Studio C++ Build Tools, and the Windows SDK. Installers are written to `src-tauri/target/x86_64-pc-windows-msvc/release/bundle/nsis/`.

## Project layout

```text
d2-armor-solver/
├── index.html              # Portal entry
├── app/                    # Shared solver HTML template
├── guide/                  # Standalone guide entry
├── src/
│   ├── app.mjs             # UI state and result orchestration
│   ├── core/               # Constraints, solvers, DIM, Bungie, storage, built-in data
│   ├── workers/            # Web Worker entry
│   └── styles/             # Portal, workbench, and guide styles
├── desktop/                # React + TypeScript desktop shell and UI bridge
├── src-tauri/              # Rust + Tauri 2 config and installer
├── asset/                  # Brand artwork and static assets
├── scripts/                # Build, data generation, regression, and benchmark scripts
├── tests/                  # Algorithm, inventory, and contract tests
├── docs/                   # Architecture, audits, benchmarks, and release notes
└── .github/workflows/      # CI validation, GitHub Pages, and Windows releases
```

The web app is plain JavaScript, HTML, and CSS built with Vite. The Windows desktop app wraps the same template and solver in a Tauri 2 and React shell.

## Deployment and Bungie setup

Daily work merges into `develop`; `main` is the stable branch. Pushing to either branch runs the [Pages workflow](.github/workflows/deploy-pages.yml), publishing stable at the root and develop under `/dev/`, along with a portable browser ZIP artifact kept for 14 days. Publishing a GitHub Release triggers the [Windows workflow](.github/workflows/desktop-windows.yml) to build and attach the installer. The [validation workflow](.github/workflows/validate.yml) runs tests, benchmarks, and web/offline/desktop checks.

To self-host, serve `dist/` from `npm run build` on any static host, or deploy to Cloudflare Static Assets with `npx wrangler login && npm run deploy`.

To enable Bungie sign-in, set `BUNGIE_API_KEY`, `BUNGIE_OAUTH_CLIENT_ID`, and `BUNGIE_OAUTH_CLIENT_SECRET` at build time (or as GitHub Actions Secrets). Register your site Origin (scheme, host, and port only), redirect URL (`https://migo-ovo.github.io/d2-armor-solver/app/` for stable, `http://localhost:5173/app/` for local dev), and the `MoveEquipDestinyItems` scope in Bungie's developer portal. Development sign-in forwards through the stable callback to `/dev/app/`. Offline and desktop builds do not embed these credentials.

Note: the current static build bundles `BUNGIE_OAUTH_CLIENT_SECRET` into the browser code, so visitors can read it. If your deployment needs to keep a client secret confidential, handle token exchange on a backend server instead.

## Data and privacy

- Solving runs locally. Stat targets, CSV files, and saved builds are never sent to a project server. Bungie sign-in, sync, and equip requests talk directly to Bungie's API.
- Drafts, preferences, and saved builds live in local storage. Clearing browser or desktop app data deletes them. Stable and develop on the same origin share language and saved builds, while different browsers, domains, and the desktop app keep separate storage.
- Armor, mod, set, and Fragment data comes from the Bungie Manifest and updates with project releases.

## Docs and releases

- [All releases](https://github.com/MIGO-OvO/d2-armor-solver/releases) ([v3.1.8](docs/release-notes-v3.1.8.md) · [v3.1.7](docs/release-notes-v3.1.7.md) · [v3.1.6](docs/release-notes-v3.1.6.md) · [v3.1.5](docs/release-notes-v3.1.5.md) · [v3.1.4](docs/release-notes-v3.1.4.md))
- [Architecture](docs/architecture.md) · [Staged search](docs/staged-search.md) · [Consistency audit](docs/v3-consistency-audit.md) · [Desktop docs](docs/desktop.md)
- [V3.1 optimization and methodology](docs/solver-v31-optimization.md) · [Algorithm optimizations](docs/algorithm-optimization.md) · [Parallel inventory validation](docs/parallel-inventory-validation.md) · [Raw benchmarks](docs/benchmarks/solver-v31.json)

## Feedback and contributing

Open a [GitHub Issue](https://github.com/MIGO-OvO/d2-armor-solver/issues) to report bugs. For solver issues, include the version, browser and OS, stat targets and rules, Exotic/set settings, and a small anonymized CSV if relevant (never include OAuth tokens).

Run `npm run check` and `npm run test:browser` before opening a pull request, plus the offline or desktop checks if you touched those paths. Target `develop` for PRs.

Maintainer: [@MIGO-OvO](https://github.com/MIGO-OvO) · Feedback group (QQ): 1104108070.

## License and credits

Code is released under the [MIT License](LICENSE). Thanks to [liheng-Huang](https://github.com/liheng-Huang/d2-armor-solver) for the original project, [Destiny Item Manager](https://destinyitemmanager.com/) for CSV exports and loadout tooling, and Bungie for the Manifest and game data API.

Destiny, Destiny 2, and related trademarks and artwork belong to Bungie and their respective owners. This is a community tool and is not affiliated with or endorsed by Bungie or DIM.
