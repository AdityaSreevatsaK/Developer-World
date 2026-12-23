# Developer World

**Your GitHub contribution calendar, reimagined as a miniature living world.** Every day is a tile. Contributions grow islands, gardens, homes, workshops and landmarks without changing the familiar 53-week × 7-day shape.

[![Tests](https://github.com/AdityaSreevatsaK/Developer-World/actions/workflows/ci.yml/badge.svg)](https://github.com/AdityaSreevatsaK/Developer-World/actions/workflows/ci.yml)
[![Real contribution data refresh](https://github.com/AdityaSreevatsaK/Developer-World/actions/workflows/refresh.yml/badge.svg)](https://github.com/AdityaSreevatsaK/Developer-World/actions/workflows/refresh.yml)
![Licence: MIT](https://img.shields.io/badge/Licence-MIT-blue)

> **Status: public, early-access source project.** Both worlds, GitHub contribution collection, static SVG exports and a browser-generated GIF work. Classic has distinct contribution tiers; Atlas and Storybook are implemented local alternatives awaiting a production-default decision. There is no published npm package or production release.

## See the worlds

### The Isles of Code: archipelago

<!-- The missing space before "dark" is deliberate: GitHub is reported to rewrite the spaced form for fixed-theme readers and drop the motion condition. -->

<picture>
  <source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme:dark)" srcset="previews/real-archipelago-still.svg">
  <source media="(prefers-reduced-motion: reduce)" srcset="previews/real-archipelago-still.svg">
  <source media="(prefers-color-scheme: dark)" srcset="previews/real-archipelago-dark.svg">
  <img src="previews/real-archipelago-light.svg" width="100%" alt="The maintainer's real GitHub contributions building up in date order as miniature islands">
</picture>

[Dark](previews/real-archipelago-dark.svg) · [Light](previews/real-archipelago-light.svg) · [Motion-free](previews/real-archipelago-still.svg) · [GIF](previews/real-archipelago.gif)

### The Little Buildtown: village

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="previews/real-village-dark.svg">
  <img src="previews/real-village-light.svg" width="100%" alt="The maintainer's real GitHub contributions building up in date order as a miniature village">
</picture>

[Dark](previews/real-village-dark.svg) · [Light](previews/real-village-light.svg)

Each 16-second loop opens on the complete chart, rebuilds the maintainer's actual contributions in date order, then holds the finished chart. Boats, vehicles, water and clouds are decoration, not data. With reduced motion requested, the archipelago uses its still file and the village SVG switches off its own animation. Both are publicly visible snapshots of **the maintainer's account, AdityaSreevatsaK**, not data generated for visitors. **You can create a world from your own GitHub account** by following the instructions below. Generated statistics are truthful to the source's scope and collection date; they are never a live-updating page view.

## Run locally

Requires **Node.js 22+** and Git. The core application has **no third-party runtime dependencies**. A modern browser with Canvas/SVG support can export GIFs locally; Chromium is used for browser integration tests.

~~~powershell
git clone https://github.com/AdityaSreevatsaK/Developer-World.git
cd Developer-World
npm test
npm run preview
~~~

Open **http://127.0.0.1:8787/**. Select **Archipelago** or **Village**, switch themes, inspect days, replay the timeline, upload a compatible JSON snapshot, or download SVG and GIF exports.

### Render your actual GitHub contributions

The official contribution calendar requires a GitHub token for GraphQL. **Never paste tokens into source code or commit them.** Use an environment variable.

~~~powershell
$env:GITHUB_TOKEN = "YOUR_GITHUB_TOKEN"
node collect-github.cjs --login YOUR_GITHUB_USERNAME
node publish-real.cjs --login YOUR_GITHUB_USERNAME
npm run preview
~~~

The updated browser defaults to \`real-activity.json\` from your local checkout. To export static SVGs to \`exports/\`:

~~~powershell
node export.cjs --input real-activity.json
~~~

For the simplest automated experience, **fork this repository**, go to **Settings → Actions → General** to enable Actions and allow workflow writes as appropriate, optionally configure repository variable \`DEVELOPER_WORLD_USERNAME\` to another GitHub account, and run **Actions → Refresh real contribution previews → Run workflow**. This workflow can also refresh on its daily schedule on the default branch when enabled. In the fork, the default target is your repository owner. See [automation setup](docs/AUTOMATION.md).

**Security note:** The default GitHub Actions token can read public contribution information. It does not guarantee that private contributions appear. Workflows intentionally publish only GitHub-visible data and partial public event details. No secrets are added to generated files.

## How it works

- **Daily GitHub counts:** \`contributionsCollection.contributionCalendar\` is the authority for total and daily **visible contributions**.
- **Recent event decorations:** GitHub's public REST event feed supplies a partial list of named repositories and event types. It **must not** be added to the GraphQL contribution totals or presented as a full year's event history.
- **Two distinct worlds:** Archipelago and village use exactly the same dates and data.
- **Four visual growth tiers:** GitHub's NONE/FIRST/SECOND/THIRD/FOURTH_QUARTILE data determines intensity. Classic differentiates all five levels through shape, height and footprint; alternative styles offer further visual variation.
- **Timeline:** The animation reveals **real recorded calendar dates**, never invented activity.
- **Real vs demo:** Synthetic examples are always labelled. The default preview uses real data only when present. Missing real data is reported, never silently substituted with a demo.
- **Exports:** Published SVGs loop a date-ordered reveal using CSS only; downloads and `export.cjs` keep the quieter ambient motion. Some viewers suppress SVG animation, in which case the complete chart is shown; provide a still SVG for accessibility. The browser can generate a standards-compatible animated GIF locally. **The completed world stays visible for 10 seconds before each GIF loop restarts**, while build-up frames advance every 450 ms. Official-calendar GIFs use 16 chronological frames independently of recent REST event coverage; event-only snapshots retain 8–16 frames.
- **Privacy:** Publishing previews and \`real-activity.json\` makes the collected public account metadata visible in your repository. Inspect it before committing to a fork.

## Experimental art directions (issue #3)

The preview's Art direction selector compares Classic (approved), Atlas (map-like coastlines and street elevations) and Storybook (soft landscape silhouettes and varied roofs). The default and automated publication stay Classic until visual approval. Experimental legends show the actual tier artwork rather than Classic colour swatches. The selector applies to local SVG/GIF downloads. Uncheck **Fit full year to screen** to inspect a larger horizontally scrollable calendar without changing the exported 53×7 geometry.

Run `node tests/design-review.cjs` to generate offline side-by-side review pages under `exports/design-review/`; set `CHROME_BIN` to a Chromium executable to capture PNGs. CI includes the screenshots at 1120, 560 and 360 px using identical real and synthetic inputs.

## Quick commands

| Command | Purpose |
| --- | --- |
| \`npm test\` | Run deterministic offline unit and integration tests |
| \`npm run preview\` | Start local preview on port 8787 |
| \`npm run export\` | Export fixture-based SVG variants |
| \`npm run collect-real -- --login USERNAME\` | Fetch a GitHub account's visible calendar |
| \`npm run publish-real -- --login USERNAME\` | Create real-account SVG previews |
| \`npm run showcase\` | Print deterministic synthetic showcase JSON |

## Project map

| File or directory | Responsibility |
| --- | --- |
| \`renderer.js\` | Strict snapshot validation, calendar layout, miniature world SVG rendering |
| \`collect-github.cjs\` | Authenticated GraphQL calendar plus partial public REST events |
| \`publish-real.cjs\` | Deterministic real-account SVG exports with account validation |
| \`index.html\` / \`gif.js\` | Browser explorer and no-dependency GIF89a encoder |
| \`export.cjs\` | Offline CLI SVG export |
| \`server.cjs\` | Local-only HTTP preview with guarded file serving |
| \`fixtures/\` | Clearly synthetic reusable fixtures |
| \`real-activity.json\` | Maintainer account's last published public snapshot |
| \`previews/\` | GitHub-readable generated images |
| \`tests/\` | Node unit, CLI, HTTP and Chromium integration checks |
| \`AGENTS.md\` | Mandatory AI-agent maintenance instructions |
| \`docs/\` | Architecture, contracts, automation, security, testing and roadmap |

## Contributing

Issues and pull requests are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md), [AGENTS.md](AGENTS.md), [data contract](docs/DATA_CONTRACT.md) and [security guidance](SECURITY.md). CI uses offline fixtures, controlled mocks and the committed public reference snapshot, never a developer's token or live GitHub collection. Avoid adding mock activity to a real screenshot or implying that GitHub's recent public events are complete historical contributions.

**Licence:** [MIT](LICENSE). This repository is independently maintained, unaffiliated with GitHub, and uses original procedurally generated artwork.

## Roadmap

See [Actions housekeeping](docs/ACTIONS_HOUSEKEEPING.md), [roadmap](docs/ROADMAP.md), [verified project state](docs/PROJECT_STATE.md), [project history](docs/PROJECT_HISTORY.md) and [agent handover](docs/AGENT_HANDOVER.md). Classic remains the automated default; visual acceptance, static mobile readability, refresh safety, cross-account validation and release readiness are outstanding.

The original early prototype was developed in [GitHub Activity Studio](https://github.com/AdityaSreevatsaK/GitHub-Activity-Studio). **This standalone repository is now the canonical development home.** The Studio's other concepts remain independent.
