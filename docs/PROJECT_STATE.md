# Project state: verified checkpoint

**20 December 2026.** Inspected master `51ad28985f39121563f8decd6f571a987b78302f` (generated-data refresh); latest source `cb5373f2e99c52370e3604d1de994b81093d31e8` (PR #6). This is a dated checkpoint, not live state; follow [AGENTS.md](../AGENTS.md) before work.

## Operational evidence

- Public standalone MIT project, master default; only master and no open PRs at pre-audit inspection. Issue #1 closed; [#3](https://github.com/AdityaSreevatsaK/Developer-World/issues/3) open.
- [PR #2](https://github.com/AdityaSreevatsaK/Developer-World/pull/2) merged 18 Nov (tier silhouettes); [#4](https://github.com/AdityaSreevatsaK/Developer-World/pull/4) merged 18 Nov (final GIF hold); [#5](https://github.com/AdityaSreevatsaK/Developer-World/pull/5) merged 20 Dec (calendar-driven GIF); [#6](https://github.com/AdityaSreevatsaK/Developer-World/pull/6) merged 20 Dec (alternative styles).
- [Source CI 50604378692](https://github.com/AdityaSreevatsaK/Developer-World/actions/runs/50604378692) passed Ubuntu and Windows for cb5373f. [Refresh 50604378655](https://github.com/AdityaSreevatsaK/Developer-World/actions/runs/50604378655) passed for the same source and generated the snapshot commit. Bot data commits use [skip ci]; they are not new source changes.
- No GitHub releases listed. package.json version 0.2.0 is private; no npm package, Marketplace Action or profile installation verified. Tag listing was unavailable; do not infer tags from releases.

## Capability matrix

| Capability | State | Evidence/qualification |
| --- | --- | --- |
| Official 53×7 chart, counts and quartiles | Implemented, verified | renderer and CI |
| Collection and real publication | Implemented, maintainer verified | collector/publisher/refresh; second fork not independently exercised |
| REST decorations | Implemented, partial by design | up to 300 recent public events |
| Classic both worlds/palettes | Implemented, approved default | preview, CLI/publisher/refresh |
| Atlas/Storybook | Implemented, experimental | local selector/downloads, renderer art option; no default promotion |
| SVG/GIF and still | Implemented, CI verified | CLI SVG Classic only; browser selected style; automated real GIF Classic dark archipelago only |
| Mobile inspection | Implemented, partial | fit/scroll and date inspector; static tiny tiles/text remain limited |
| Comparison tooling | Implemented, CI verified | 24 PNG sheets: real/showcase × two layouts × two themes × three widths; three styles per sheet |
| Proxy, colour-vision and cross-device acceptance | Partial/unverified | metadata/motion controls exist; final hosted/manual validation outstanding |
| Hosted app, profile installation, reusable Action, stable release | Not implemented or not verified | separate product decisions |
| Studio prototype | Superseded | Studio PR #2 closed |

## Housekeeping checkpoint (20 December 2026)

PR #7 merged as `8f0ea1a` after [CI 50606806365](https://github.com/AdityaSreevatsaK/Developer-World/actions/runs/50606806365). Actions audit observed 54 historical runs, two active workflows, six stored preview artefacts and no declared dependency cache; cache inventory and repository-level retention were inaccessible. The housekeeping candidate preserves both workflows/checks and replaces routine 7-day bundles with 1-day selected previews and 7-day failure diagnostics. See [Actions housekeeping](ACTIONS_HOUSEKEEPING.md) for audit counts, deletion limitations and policies. Candidate CI and post-merge refresh must be verified independently.

## Known gaps

- Issue #3 remains open. Atlas preferred in prior review; owner authorised merge of alternatives, not default change. Classic remains default.
- CI uses offline fixtures, controlled mocks **and committed real public reference data**, not live collection. Refresh success does not guarantee future API/schedule success.
- Housekeeping candidate adds an explicit default-ref job guard and job-scoped write permission to refresh. Validate post-merge refresh and review guard behaviour before considering operational hardening fully verified; no non-default dispatch was attempted.
- Collector/publisher require at least 300 dates, not necessarily complete 365-day coverage. Local JSON source labels are not independent authentication.
- Checked-in synthetic previews are historical examples; real refresh does not regenerate them. Generate fresh same-input comparisons with review tooling.
- Static mobile readability, proxy verification, second-account validation and release gates remain. See [ROADMAP](ROADMAP.md).

Update after material source changes or decisions, not every generated-data commit.
