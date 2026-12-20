# Vision, evolution and engineering decisions

## Origin

Developer World began as an original GitHub Activity Studio concept, an alternative to generic statistics cards: a living overhead archipelago and side-view miniature settlement, preserving the familiar contribution chart. It should work for any GitHub account, with original shareable art, accurate source semantics, readable intensity, both palettes, still and animated output, no paid services or hosted application.

The standalone MIT repository superseded [Studio PR #2](https://github.com/AdityaSreevatsaK/GitHub-Activity-Studio/pull/2) in November 2026. Its historical branch/discussion remains reference material, not an integration target. Other Studio concepts and the personal profile are separate. This captures available retained design intent, not a verbatim archive of every brainstorming discussion.

## Milestones

| Date | Decision/change | Evidence |
| --- | --- | --- |
| Nov 2026 | Standalone migration: procedural SVG, local browser GIF, GraphQL calendar, partial REST decorations, fixtures, tests, daily refresh | Studio PR #2 |
| 18 Nov | Low/high silhouettes were too similar. Improve footprint, height, outline, density and brightness; owner accepted Classic tier baseline. | [Issue #1](https://github.com/AdityaSreevatsaK/Developer-World/issues/1), [PR #2](https://github.com/AdityaSreevatsaK/Developer-World/pull/2), [historical review](INTENSITY_REVIEW.md) |
| 18 Nov | Completed GIF scene reset after 450 ms; retain 450 ms growth frames and hold final scene 10 seconds. | [PR #4](https://github.com/AdityaSreevatsaK/Developer-World/pull/4) |
| 22–24 Nov | Refresh failed with valid GIFs of 8, 8 and 15 frames when REST annotations were sparse. 25 Nov recovered when annotations reached 21. | [Failed run](https://github.com/AdityaSreevatsaK/Developer-World/actions/runs/45011434328), [recovery](https://github.com/AdityaSreevatsaK/Developer-World/actions/runs/45606624757) |
| 9–20 Dec | Fix frame planning: 16 chronological official frames independent of REST, adaptive 8–16 event-only, capture stable source across awaits. Add empty/sparse/dense and reference tests. | [PR #5](https://github.com/AdityaSreevatsaK/Developer-World/pull/5), [CI](https://github.com/AdityaSreevatsaK/Developer-World/actions/runs/48266359932), [refresh](https://github.com/AdityaSreevatsaK/Developer-World/actions/runs/50600526649) |
| 20 Dec | Explore Atlas (map coastlines/urban elevations) and Storybook (softer islands/roof variation); refine high-tier contrast and actual-style legends after comparisons at 1120/560/360 px. Selector, fit/scroll, style-aware downloads; merged with Classic default unchanged. | [Issue #3](https://github.com/AdityaSreevatsaK/Developer-World/issues/3), [PR #6](https://github.com/AdityaSreevatsaK/Developer-World/pull/6), [CI](https://github.com/AdityaSreevatsaK/Developer-World/actions/runs/50601355152) |

## Lessons and trade-offs

- Green scheduled runs can reflect favourable inputs rather than a fixed defect. November failures were frame selection, not invalid official data or GIF encoder/Chromium. Test sparse/zero annotations independently of official contribution density; do not relax expected frames.
- GraphQL is authoritative; REST is partial. Unknown is not zero, official quartiles are not universal count thresholds, decorative art is not additional activity.
- Original deterministic geometry and no runtime dependency beat a hosted renderer for this scope. RGB332/LZW GIF quantises colours; SVG supports sharper art and metadata, but GitHub proxy CSS motion is not guaranteed.
- Compare identical real and clearly labelled synthetic inputs. Keep previous approved defaults during exploration; avoid redesigning collection to fix artwork.
- Offline CI and authenticated refresh have different trust boundaries. A source merge may publish real data automatically. No secrets or mock activity in public outputs.
- Current state needs live inspection, not stale summaries. [PROJECT_STATE](PROJECT_STATE.md) is dated evidence; [ROADMAP](ROADMAP.md) tracks outstanding work.
